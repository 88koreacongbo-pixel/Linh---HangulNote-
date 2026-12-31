// HangulNote — Persistent Floating Study Companion:
// - Sticky YouTube Video Player (ANY channel: watch, shorts, live, playlist) + Lined Notebook IMMEDIATELY underneath
// - 1-click Layout Switch: Vertical (Video trên · Vở dưới) OR Side-by-Side (Video trái · Vở phải)
// - Always-visible Floating Action Bar (📺 Video & Vở ghi + ⌨️ Phím Hàn) across EVERY tab!

import { store } from './store.js';
import { toggleKoreanKeyboard } from './korean_keyboard.js';

const YOUTUBE_CURATED = [
  {
    channel: 'Hàn Quốc Sarang (Sách Tiếng Hàn Tổng hợp)',
    badge: 'badge-teal',
    links: [
      { title: 'Sơ cấp 1 · Bài 1: Giới thiệu', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 1 Bài 1' },
      { title: 'Sơ cấp 1 · Bài 2: Trường học', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 1 Bài 2' },
      { title: 'Sơ cấp 1 · Bài 3: Sinh hoạt hằng ngày', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 1 Bài 3' },
      { title: 'Sơ cấp 2 · Bài 1: Gặp gỡ (만남)', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 2 Bài 1' }
    ]
  },
  {
    channel: 'Học nữa TOPIK (Ngữ pháp sâu & Luyện thi)',
    badge: 'badge-indigo',
    links: [
      { title: 'Phân biệt 은/는 và 이/가', query: 'Học nữa TOPIK phân biệt 은는 이가' },
      { title: 'Tổng hợp Bất quy tắc tiếng Hàn', query: 'Học nữa TOPIK bất quy tắc tiếng Hàn' },
      { title: 'Tổng hợp Ngữ pháp TOPIK I & II', query: 'Học nữa TOPIK ngữ pháp TOPIK' }
    ]
  }
];

let dockOpen = false;
let layoutMode = 'stack'; // 'stack' (Video trên · Vở dưới) | 'split' (Video trái · Vở phải)
let embedInfo = null; // { type: 'video' | 'playlist', id, label }
let recentVideos = []; // [{ type, id, label }]
let activeNoteId = null;
let navigateRef = null;
let toastRef = null;

function parseAnyYouTubeUrl(raw) {
  const s = (raw || '').trim();
  if (!s) return null;

  // 1. Try URL API parsing for maximum reliability (handles m.youtube.com, music.youtube.com, &si=, etc.)
  try {
    const u = new URL(s.startsWith('http') ? s : `https://${s}`);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    const listId = u.searchParams.get('list') || '';

    if (host.includes('youtube.com') || host.includes('youtu.be') || host.includes('youtube-nocookie.com')) {
      let vid = u.searchParams.get('v') || '';
      if (!vid && host === 'youtu.be') vid = u.pathname.replace(/^\//, '').split('/')[0];
      if (!vid) {
        const m = u.pathname.match(/\/(?:shorts|live|embed|v)\/([A-Za-z0-9_-]{11})/);
        if (m) vid = m[1];
      }
      if (vid && vid.length >= 11) {
        vid = vid.slice(0, 11);
        return { type: 'youtube', id: vid, listId, rawUrl: s, label: `YouTube (${vid.slice(0, 6)}...)` };
      }
      if (listId) {
        return { type: 'playlist', id: listId, listId, rawUrl: s, label: `Playlist (${listId.slice(0, 6)}...)` };
      }
    }

    // 2. Google Drive video link
    if (host.includes('drive.google.com')) {
      const dm = u.pathname.match(/\/d\/([A-Za-z0-9_-]+)/);
      if (dm) {
        return { type: 'gdrive', id: dm[1], rawUrl: s, label: 'Google Drive Video' };
      }
    }

    // 3. Facebook / TikTok / other video URL (fallback with external open button)
    if (host.includes('facebook.com') || host.includes('fb.watch') || host.includes('tiktok.com')) {
      return { type: 'external', id: s, rawUrl: s, label: host.includes('tiktok') ? 'TikTok Video' : 'Facebook Video' };
    }
  } catch {}

  // 4. Bare 11-char YouTube Video ID
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) {
    return { type: 'youtube', id: s, listId: '', rawUrl: `https://www.youtube.com/watch?v=${s}`, label: `YouTube (${s.slice(0, 6)}...)` };
  }
  return null;
}

function getEmbedSrc(info) {
  if (!info) return '';
  if (info.type === 'playlist') {
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(info.id)}`;
  }
  if (info.type === 'gdrive') {
    return `https://drive.google.com/file/d/${encodeURIComponent(info.id)}/preview`;
  }
  if (info.type === 'youtube') {
    const listParam = info.listId ? `?list=${encodeURIComponent(info.listId)}` : '';
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(info.id)}${listParam}`;
  }
  return '';
}

export function initStudyDock({ navigate, showToast }) {
  navigateRef = navigate;
  toastRef = showToast;

  if (!document.getElementById('global-study-fab')) {
    let fabCollapsed = false;
    const fab = document.createElement('div');
    fab.id = 'global-study-fab';
    fab.className = 'fixed bottom-20 lg:bottom-5 right-3 z-40 flex items-center gap-1.5 transition-all';
    fab.innerHTML = `
      <div id="fab-actions-group" class="flex items-center gap-1.5">
        <button id="fab-study-dock" class="hn-btn-primary px-3 py-2 text-xs shadow-md flex items-center gap-1.5 cursor-pointer" title="Mở Video YouTube + Vở ghi bài">
          <span>📺</span><span class="hidden sm:inline">Video & Vở</span>
        </button>
        <button id="fab-kr-kb" class="hn-btn-soft px-3 py-2 text-xs shadow-md flex items-center gap-1.5 cursor-pointer" title="Mở bàn phím tiếng Hàn Online">
          <span>⌨️</span><span class="hidden sm:inline">Phím Hàn</span>
        </button>
      </div>
      <button id="fab-collapse-toggle" class="bg-white/95 border border-[#e1ebea] text-[#607377] hover:text-[#15535e] w-8 h-8 rounded-full shadow-md flex items-center justify-center text-xs font-bold cursor-pointer" title="Thu gọn thanh nổi để không che bài giảng">⌄</button>
    `;
    document.body.appendChild(fab);
    document.getElementById('fab-study-dock').addEventListener('click', () => toggleStudyDock());
    document.getElementById('fab-kr-kb').addEventListener('click', () => toggleKoreanKeyboard());
    document.getElementById('fab-collapse-toggle').addEventListener('click', () => {
      fabCollapsed = !fabCollapsed;
      const grp = document.getElementById('fab-actions-group');
      const btn = document.getElementById('fab-collapse-toggle');
      if (grp) grp.classList.toggle('hidden', fabCollapsed);
      if (btn) {
        btn.textContent = fabCollapsed ? '⌃' : '⌄';
        btn.title = fabCollapsed ? 'Mở lại nút Video & Phím Hàn' : 'Thu gọn thanh nổi để không che bài giảng';
      }
    });
  }

  if (!document.getElementById('study-companion-panel')) {
    const panel = document.createElement('aside');
    panel.id = 'study-companion-panel';
    panel.className = 'hidden fixed top-14 right-0 bottom-0 w-full sm:w-[420px] bg-white/98 backdrop-blur border-l-2 border-[#fcb7c7] shadow-2xl flex flex-col transition-all duration-200';
    panel.style.zIndex = '38';
    document.body.appendChild(panel);
  }
}

export function toggleStudyDock(forceState = null) {
  dockOpen = forceState !== null ? forceState : !dockOpen;
  const panel = document.getElementById('study-companion-panel');
  const fab = document.getElementById('global-study-fab');
  if (!panel) return;
  if (dockOpen) {
    panel.classList.remove('hidden');
    fab?.classList.add('hidden');
    document.body.classList.add('study-dock-open');
    renderStudyDock();
  } else {
    panel.classList.add('hidden');
    fab?.classList.remove('hidden');
    document.body.classList.remove('study-dock-open');
    document.body.classList.remove('study-dock-wide');
  }
}

function renderStudyDock() {
  const panel = document.getElementById('study-companion-panel');
  if (!panel) return;

  // Adjust panel width for Stack (Video trên · Vở dưới) vs Split (Video trái · Vở phải)
  if (layoutMode === 'split') {
    panel.classList.remove('sm:w-[420px]');
    panel.classList.add('sm:w-[760px]', 'max-w-full');
    document.body.classList.add('study-dock-wide');
  } else {
    panel.classList.remove('sm:w-[760px]');
    panel.classList.add('sm:w-[420px]');
    document.body.classList.remove('study-dock-wide');
  }

  const notes = store.state.notes || [];
  if (!activeNoteId || !notes.some((n) => n.id === activeNoteId)) {
    activeNoteId = notes[0]?.id || null;
  }
  const currentNote = notes.find((n) => n.id === activeNoteId);

  const videoBlock = `
    <div class="space-y-2 flex flex-col">
      <!-- Universal YouTube URL Input (Any channel, video, shorts, live, playlist) -->
      <div class="flex gap-1.5">
        <input id="sd-yt-url" type="text" placeholder="Dán link YouTube BẤT KỲ kênh nào (Video, Shorts, Playlist)..." class="flex-1 px-2.5 py-1.5 text-xs border border-[#f0d7df] rounded-xl bg-white focus:outline-none focus:border-[#ca6180]" />
        <button id="sd-yt-play" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer shrink-0">▶ Phát</button>
      </div>

      ${embedInfo ? (embedInfo.type === 'external' ? `
        <div class="p-3 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs space-y-2">
          <div class="font-bold text-[#ca6180]">🎬 ${embedInfo.label}</div>
          <div class="text-[#6e5a63]">Facebook / TikTok chặn nhúng trực tiếp vào khung web. Bấm nút bên dưới để mở video ở cửa sổ nổi (Picture-in-Picture) rồi ghi chú ngay vào vở bên dưới nhé!</div>
          <a href="${embedInfo.rawUrl}" target="_blank" rel="noopener" class="inline-block hn-btn-primary px-3 py-1.5 text-xs">↗️ Mở video ngay</a>
        </div>
      ` : `
        <div class="space-y-1">
          <div class="aspect-video rounded-xl overflow-hidden border border-[#f0d7df] bg-black shadow-sm shrink-0">
            <iframe class="w-full h-full" src="${getEmbedSrc(embedInfo)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="flex items-center justify-between text-[10px] text-[#6e5a63]">
            <span>Nếu kênh tắt phát nhúng, bấm mở tab ngoài:</span>
            <a href="${embedInfo.rawUrl}" target="_blank" rel="noopener" class="text-[#ca6180] font-bold hover:underline">↗️ Mở YouTube</a>
          </div>
        </div>
      `) : `
        <div class="p-3 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-[11px] text-[#276874] space-y-1">
          <div class="font-bold">📺 Dán link YouTube (bất kỳ kênh nào), Shorts, Playlist hoặc Google Drive!</div>
          <div>Hỗ trợ: <strong>Hàn Quốc Sarang</strong>, <strong>Học nữa TOPIK</strong>, <strong>Running Man</strong>, vlog, shorts, playlist. Dán link rồi nhấn <strong>Enter</strong> hoặc bấm <strong>▶ Phát</strong>.</div>
        </div>
      `}

      ${recentVideos.length ? `
        <div class="flex flex-wrap items-center gap-1 text-[10px]">
          <span class="text-[#6e5a63] font-semibold">Gần đây:</span>
          ${recentVideos.slice(0, 4).map((rv, i) => `
            <button data-rv-idx="${i}" class="px-2 py-0.5 rounded-lg bg-[#fdebf0] text-[#ca6180] font-semibold cursor-pointer hover:bg-[#fbd9e3]">▶ ${rv.label}</button>
          `).join('')}
        </div>
      ` : ''}

      <!-- Collapsible Curated Channel Suggestions (doesn't push notebook off screen!) -->
      <details class="rounded-xl border border-[#f0d7df] bg-[#fdfbf7] text-xs">
        <summary class="px-3 py-1.5 font-bold text-[#ca6180] cursor-pointer select-none">📚 Gợi ý bài giảng (Hàn Quốc Sarang · Học nữa TOPIK)</summary>
        <div class="px-3 pb-2.5 pt-1 space-y-2 max-h-40 overflow-y-auto border-t border-[#f0d7df]">
          ${YOUTUBE_CURATED.map((ch) => `
            <div class="space-y-1">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ch.badge}">${ch.channel}</span>
              ${ch.links.map((l) => `
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.query)}" target="_blank" rel="noopener" class="block text-[11px] text-[#2b1d23] hover:text-[#ca6180] hover:underline truncate">▶ ${l.title}</a>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </details>
    </div>
  `;

  const notebookBlock = `
    <div class="flex-1 flex flex-col min-h-0 space-y-2">
      <div class="flex items-center justify-between gap-2 shrink-0">
        <span class="text-xs font-extrabold text-[#ca6180]">📓 Vở ghi bài (Vừa xem vừa ghi)</span>
        <button id="sd-save-note" class="hn-btn-primary px-2.5 py-1 text-[11px] cursor-pointer">Lưu vở</button>
      </div>

      <!-- Create Named Notebook Page -->
      <div class="flex gap-1.5 shrink-0">
        <input id="sd-new-page-name" type="text" placeholder="Đặt tên trang vở mới (VD: Bài 1 - Ngữ pháp 은/는)..." class="flex-1 px-2.5 py-1 text-xs border border-[#f0d7df] rounded-lg bg-white focus:outline-none focus:border-[#ca6180]" />
        <button id="sd-new-page" class="hn-btn-soft px-2.5 py-1 text-[11px] cursor-pointer shrink-0">+ Tạo vở</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 shrink-0">
        <select id="sd-note-select" class="w-full px-2 py-1 text-xs font-semibold border border-[#f0d7df] rounded-lg bg-white">
          ${notes.map((n) => `<option value="${n.id}" ${n.id === activeNoteId ? 'selected' : ''}>📄 ${n.title}</option>`).join('')}
        </select>
        ${currentNote ? `<input id="sd-note-title" type="text" value="${currentNote.title}" placeholder="Đổi tên trang vở đang mở..." class="w-full px-2.5 py-1 text-xs font-bold border border-[#f0d7df] rounded-lg bg-white focus:outline-none focus:border-[#ca6180]" />` : ''}
      </div>

      ${currentNote ? `
        <textarea id="sd-note-body" class="flex-1 min-h-[180px] w-full p-3 text-xs sm:text-sm kr border border-[#f0d7df] rounded-xl focus:outline-none focus:border-[#ca6180] resize-none" placeholder="Ghi chép bài giảng ngay dưới video như ghi vào vở giấy (bấm ⌨️ Phím Hàn để gõ tiếng Hàn)..." style="background-color:#fdfbf7; background-image: repeating-linear-gradient(transparent, transparent 27px, #f0d7df 28px); line-height: 28px;">${currentNote.content}</textarea>
      ` : ''}
    </div>
  `;

  panel.innerHTML = `
    <!-- Header -->
    <div class="px-3.5 py-2.5 border-b border-[#f0d7df] bg-[#f7ffe0]/85 flex items-center justify-between gap-2 shrink-0">
      <div class="font-extrabold text-xs sm:text-sm text-[#2b1d23] truncate">📺 Video & 📓 Vở ghi bài</div>
      <div class="flex items-center gap-1 shrink-0">
        <button id="sd-toggle-layout" class="hn-btn-outline px-2 py-1 text-[11px] font-bold cursor-pointer" title="Chuyển giữa Video trên·Vở dưới và Song song Trái·Phải">
          ${layoutMode === 'split' ? '↕️ Trên·Dưới' : '↔️ Song song'}
        </button>
        <button id="sd-kb-btn" class="hn-btn-soft px-2 py-1 text-[11px] cursor-pointer">⌨️ Phím Hàn</button>
        <button id="sd-close" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer">✕</button>
      </div>
    </div>

    <!-- Quick Nav Shortcuts -->
    <div class="px-3 py-1.5 border-b border-[#f0d7df] bg-white flex items-center gap-1.5 overflow-x-auto shrink-0 text-[11px]">
      <span class="text-[#6e5a63] font-semibold shrink-0">Mở song song:</span>
      <button data-sd-nav="curriculum" class="px-2 py-0.5 rounded-lg bg-[#fdebf0] text-[#ca6180] font-bold cursor-pointer shrink-0">Giáo trình</button>
      <button data-sd-nav="vocab" class="px-2 py-0.5 rounded-lg bg-[#e9f6f8] text-[#276874] font-bold cursor-pointer shrink-0">Từ vựng</button>
      <button data-sd-nav="grammar" class="px-2 py-0.5 rounded-lg bg-[#f7ffe0] text-[#4c6b22] font-bold cursor-pointer shrink-0">Ngữ pháp</button>
      <button data-sd-nav="practice" class="px-2 py-0.5 rounded-lg bg-[#fdebf0] text-[#ca6180] font-bold cursor-pointer shrink-0">Bài tập</button>
    </div>

    <!-- Main Body: Video & Notebook ALWAYS visible together! -->
    <div class="flex-1 min-h-0 overflow-y-auto p-3 ${layoutMode === 'split' ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch' : 'flex flex-col gap-3'}">
      ${videoBlock}
      ${notebookBlock}
    </div>
  `;

  panel.querySelector('#sd-close')?.addEventListener('click', () => toggleStudyDock(false));
  panel.querySelector('#sd-kb-btn')?.addEventListener('click', () => toggleKoreanKeyboard(true));
  panel.querySelector('#sd-toggle-layout')?.addEventListener('click', () => {
    layoutMode = layoutMode === 'split' ? 'stack' : 'split';
    renderStudyDock();
  });
  panel.querySelectorAll('[data-sd-nav]').forEach((b) =>
    b.addEventListener('click', () => navigateRef?.(b.dataset.sdNav))
  );
  const playFromInput = () => {
    const raw = panel.querySelector('#sd-yt-url').value.trim();
    const parsed = parseAnyYouTubeUrl(raw);
    if (!parsed) return toastRef?.('Không nhận diện được link video! Hãy dán link YouTube, Shorts, Playlist hoặc Google Drive.', 'error');
    embedInfo = parsed;
    if (!recentVideos.some((r) => r.id === parsed.id)) {
      recentVideos.unshift(parsed);
    }
    toastRef?.('Đã tải video thành công!', 'success');
    renderStudyDock();
  };
  panel.querySelector('#sd-yt-play')?.addEventListener('click', playFromInput);
  panel.querySelector('#sd-yt-url')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); playFromInput(); }
  });
  panel.querySelectorAll('[data-rv-idx]').forEach((b) =>
    b.addEventListener('click', () => {
      embedInfo = recentVideos[Number(b.dataset.rvIdx)];
      renderStudyDock();
    })
  );
  panel.querySelector('#sd-note-select')?.addEventListener('change', (e) => {
    activeNoteId = e.target.value;
    renderStudyDock();
  });
  const createNamedPage = () => {
    const nameInp = panel.querySelector('#sd-new-page-name');
    const customTitle = nameInp?.value.trim() || `Vở ghi bài (${new Date().toISOString().slice(0, 10)})`;
    store.addNote({
      title: customTitle,
      content: '• Từ mới:\n• Ngữ pháp:\n• Câu ví dụ:\n',
      tag: 'Vở ghi bài'
    });
    activeNoteId = store.state.notes[0].id;
    toastRef?.(`Đã tạo trang vở "${customTitle}"!`, 'success');
    renderStudyDock();
  };
  panel.querySelector('#sd-new-page')?.addEventListener('click', createNamedPage);
  panel.querySelector('#sd-new-page-name')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); createNamedPage(); }
  });

  // Live rename title & auto-save on blur
  panel.querySelector('#sd-note-title')?.addEventListener('input', (e) => {
    const n = store.state.notes.find((x) => x.id === activeNoteId);
    if (!n) return;
    n.title = e.target.value || 'Trang vở chưa đặt tên';
    const opt = panel.querySelector(`#sd-note-select option[value="${activeNoteId}"]`);
    if (opt) opt.textContent = `📄 ${n.title}`;
    store.save();
  });

  // Auto-save on blur & explicit Save button
  const saveCurrentNote = (silent = false) => {
    const n = store.state.notes.find((x) => x.id === activeNoteId);
    if (!n) return;
    const tInp = panel.querySelector('#sd-note-title');
    const bInp = panel.querySelector('#sd-note-body');
    if (tInp) n.title = tInp.value.trim() || n.title;
    if (bInp) n.content = bInp.value;
    store.save();
    if (!silent) toastRef?.('Đã lưu trang vở!', 'success');
  };
  panel.querySelector('#sd-save-note')?.addEventListener('click', () => {
    saveCurrentNote(false);
    renderStudyDock();
  });
  panel.querySelector('#sd-note-body')?.addEventListener('blur', () => saveCurrentNote(true));
}
