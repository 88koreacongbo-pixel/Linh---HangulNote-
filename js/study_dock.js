// HangulNote — Global Notebook (All Saved Pages) & Video Companion available across EVERY tab!
// - Accessible from Top Header ("📓 Vở") AND Floating Action Bar ("📓 Vở ghi") on mobile & desktop
// - Shows ALL saved notebook pages ("Các trang vở đã lưu") with search, preview, create, rename, delete
// - Mobile-friendly Half-Screen Bottom Sheet ("⬓ Nửa màn hình") so you can watch video on top & write below!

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
let dockTab = 'notebook'; // 'notebook' | 'video'
let halfSheetMode = false; // Mobile-friendly bottom half sheet so video stays visible above
let layoutMode = 'stack'; // 'stack' | 'split'
let showSavedList = false;
let noteSearch = '';
let embedInfo = null;
let recentVideos = [];
let activeNoteId = null; // null = ✨ Trang mới; string = đang mở & bổ sung trang đã lưu
let draftTitle = '';
let draftBody = '';
let navigateRef = null;
let toastRef = null;

function parseAnyYouTubeUrl(raw) {
  const s = (raw || '').trim();
  if (!s) return null;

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

    if (host.includes('drive.google.com')) {
      const dm = u.pathname.match(/\/d\/([A-Za-z0-9_-]+)/);
      if (dm) {
        return { type: 'gdrive', id: dm[1], rawUrl: s, label: 'Google Drive Video' };
      }
    }

    if (host.includes('facebook.com') || host.includes('fb.watch') || host.includes('tiktok.com')) {
      return { type: 'external', id: s, rawUrl: s, label: host.includes('tiktok') ? 'TikTok Video' : 'Facebook Video' };
    }
  } catch {}

  if (/^[A-Za-z0-9_-]{11}$/.test(s)) {
    return { type: 'youtube', id: s, listId: '', rawUrl: `https://www.youtube.com/watch?v=${s}`, label: `YouTube (${s.slice(0, 6)}...)` };
  }
  return null;
}

function getEmbedSrc(info) {
  if (!info) return '';
  if (info.type === 'playlist') return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(info.id)}`;
  if (info.type === 'gdrive') return `https://drive.google.com/file/d/${encodeURIComponent(info.id)}/preview`;
  if (info.type === 'youtube') {
    const listParam = info.listId ? `?list=${encodeURIComponent(info.listId)}` : '';
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(info.id)}${listParam}`;
  }
  return '';
}

function escapeHtml(str) {
  return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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
        <button id="fab-study-dock" class="hn-btn-primary px-3 py-2 text-xs shadow-md flex items-center gap-1.5 cursor-pointer" title="Mở Vở ghi bài (tất cả trang vở đã lưu) & Video song song">
          <span>📓</span><span>Vở ghi</span>
        </button>
        <button id="fab-kr-kb" class="hn-btn-soft px-3 py-2 text-xs shadow-md flex items-center gap-1.5 cursor-pointer" title="Mở bàn phím tiếng Hàn Online">
          <span>⌨️</span><span class="hidden sm:inline">Phím Hàn</span>
        </button>
      </div>
      <button id="fab-collapse-toggle" class="bg-white/95 border border-[#e1ebea] text-[#607377] hover:text-[#15535e] w-8 h-8 rounded-full shadow-md flex items-center justify-center text-xs font-bold cursor-pointer" title="Thu gọn thanh nổi để không che bài giảng">⌄</button>
    `;
    document.body.appendChild(fab);
    document.getElementById('fab-study-dock').addEventListener('click', () => toggleStudyDock(null, 'notebook'));
    document.getElementById('fab-kr-kb').addEventListener('click', () => toggleKoreanKeyboard());
    document.getElementById('fab-collapse-toggle').addEventListener('click', () => {
      fabCollapsed = !fabCollapsed;
      const grp = document.getElementById('fab-actions-group');
      const btn = document.getElementById('fab-collapse-toggle');
      if (grp) grp.classList.toggle('hidden', fabCollapsed);
      if (btn) {
        btn.textContent = fabCollapsed ? '⌃' : '⌄';
        btn.title = fabCollapsed ? 'Mở lại nút Vở ghi & Phím Hàn' : 'Thu gọn thanh nổi để không che bài giảng';
      }
    });
  }

  if (!document.getElementById('study-companion-panel')) {
    const panel = document.createElement('aside');
    panel.id = 'study-companion-panel';
    panel.className = 'hidden fixed bg-white/98 backdrop-blur border-l border-t border-[#e1ebea] shadow-2xl flex flex-col transition-all duration-200';
    panel.style.zIndex = '45';
    document.body.appendChild(panel);
  }
}

export function toggleStudyDock(forceState = null, tab = null) {
  const wasOpen = dockOpen;
  if (tab) dockTab = tab;
  dockOpen = forceState !== null ? forceState : !dockOpen;
  const panel = document.getElementById('study-companion-panel');
  const fab = document.getElementById('global-study-fab');
  if (!panel) return;
  if (dockOpen) {
    // Khi mở Vở ghi từ trạng thái đóng -> luôn mở ra Trang mới sạch sẽ (vẫn chọn lại trang đã lưu để bổ sung ngay bên trên)
    if (!wasOpen) {
      activeNoteId = null;
      draftTitle = '';
      draftBody = '';
      showSavedList = false;
    }
    if (window.innerWidth < 640 && forceState === true) {
      halfSheetMode = true;
    }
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

function applyPanelPosition(panel) {
  panel.classList.remove(
    'top-14', 'top-0', 'inset-x-0', 'right-0', 'bottom-0',
    'h-[54vh]', 'h-full', 'rounded-t-2xl', 'border-t-2',
    'w-full', 'sm:w-[440px]', 'sm:w-[760px]', 'max-w-full'
  );
  if (halfSheetMode) {
    panel.classList.add('inset-x-0', 'bottom-0', 'h-[54vh]', 'rounded-t-2xl', 'border-t-2', 'border-[#b84a6b]');
    document.body.classList.remove('study-dock-wide');
  } else if (dockTab === 'video' && layoutMode === 'split') {
    panel.classList.add('top-0', 'right-0', 'bottom-0', 'w-full', 'sm:w-[760px]', 'max-w-full');
    document.body.classList.add('study-dock-wide');
  } else {
    panel.classList.add('top-0', 'right-0', 'bottom-0', 'w-full', 'sm:w-[440px]');
    document.body.classList.remove('study-dock-wide');
  }
}

function renderStudyDock() {
  const panel = document.getElementById('study-companion-panel');
  if (!panel) return;
  applyPanelPosition(panel);

  const allNotes = store.state.notes || [];
  if (activeNoteId && !allNotes.some((n) => n.id === activeNoteId)) {
    activeNoteId = null;
  }
  const currentNote = activeNoteId ? allNotes.find((n) => n.id === activeNoteId) : null;
  const isNewPage = !currentNote;
  const q = noteSearch.trim().toLowerCase();
  const filteredNotes = q
    ? allNotes.filter((n) => (n.title || '').toLowerCase().includes(q) || (n.content || '').toLowerCase().includes(q) || (n.tag || '').toLowerCase().includes(q))
    : allNotes;

  const savedPagesBlock = `
    <div class="rounded-xl border border-[#e1ebea] bg-[#fbfaf8] overflow-hidden shrink-0">
      <div class="px-3 py-2 flex items-center justify-between gap-2 bg-[#f6f4f0] border-b border-[#e1ebea]">
        <button id="sd-toggle-list" class="text-xs font-extrabold text-[#15535e] flex items-center gap-1.5 cursor-pointer">
          <span>${showSavedList ? '▾' : '▸'}</span>
          <span>📚 Danh sách trang đã lưu (${allNotes.length})</span>
        </button>
        <input id="sd-note-search" type="text" value="${escapeHtml(noteSearch)}" placeholder="Tìm trang vở..." class="w-32 sm:w-40 px-2 py-0.5 text-[11px] border border-[#e1ebea] rounded-lg bg-white focus:outline-none focus:border-[#15535e]" />
      </div>
      ${showSavedList ? `
        <div class="max-h-40 overflow-y-auto divide-y divide-[#e1ebea]">
          ${filteredNotes.length ? filteredNotes.map((n) => {
            const isAct = n.id === activeNoteId;
            const preview = (n.content || '').replace(/\s+/g, ' ').trim().slice(0, 65);
            return `
              <div data-sd-open-note="${n.id}" class="px-3 py-2 flex items-start justify-between gap-2 cursor-pointer transition ${
                isAct ? 'bg-[#f9edf1]' : 'bg-white hover:bg-[#fbfaf8]'
              }">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-bold ${isAct ? 'text-[#a43d5d]' : 'text-[#172b30]'} truncate">${isAct ? '✏️ ' : ''}${escapeHtml(n.title)}</span>
                  </div>
                  <div class="text-[10px] text-[#607377] truncate mt-0.5">${escapeHtml(n.tag || 'Vở ghi')} · ${n.createdAt || ''} ${preview ? `— ${escapeHtml(preview)}` : ''}</div>
                </div>
                <button data-sd-del-note="${n.id}" class="text-[11px] text-[#a43d5d] hover:underline px-1.5 py-0.5 shrink-0 cursor-pointer" title="Xoá trang vở này">✕</button>
              </div>
            `;
          }).join('') : `<div class="p-3 text-xs text-center text-[#607377]">Không tìm thấy trang vở phù hợp.</div>`}
        </div>
      ` : ''}
    </div>
  `;

  const notebookBlock = `
    <div class="flex-1 flex flex-col min-h-0 space-y-2.5">
      <!-- Quick Selector: New Page OR Pick Any Saved Page to Edit/Append -->
      <div class="flex items-center gap-1.5 shrink-0">
        <select id="sd-page-select" class="flex-1 min-w-0 px-2.5 py-1.5 text-xs font-bold border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]">
          <option value="__new__" ${isNewPage ? 'selected' : ''}>✨ Trang mới (Viết ghi chú mới)</option>
          ${allNotes.map((n) => `
            <option value="${n.id}" ${n.id === activeNoteId ? 'selected' : ''}>📄 ${escapeHtml(n.title)} (${n.createdAt || ''})</option>
          `).join('')}
        </select>
        <button id="sd-new-page" class="hn-btn-soft px-2.5 py-1.5 text-xs font-bold cursor-pointer shrink-0" title="Mở một trang trắng mới">+ Trang mới</button>
      </div>

      <!-- Saved Pages Gallery/List (Collapsible) -->
      ${savedPagesBlock}

      <!-- Status Pill + Title + Save -->
      <div class="flex items-center justify-between gap-2 shrink-0">
        <input id="sd-note-title" type="text" value="${escapeHtml(isNewPage ? draftTitle : currentNote.title)}" placeholder="${isNewPage ? 'Đặt tên trang mới (VD: Seoul 1A - Bài 5)...' : 'Tiêu đề trang đang bổ sung...'}" class="flex-1 px-2.5 py-1.5 text-xs font-bold border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]" />
        <button id="sd-save-note" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer shrink-0">${isNewPage ? '💾 Lưu trang mới' : '💾 Lưu bổ sung'}</button>
      </div>
      <div class="text-[11px] flex items-center justify-between px-1 shrink-0">
        <span class="font-semibold ${isNewPage ? 'text-[#15535e]' : 'text-[#a43d5d]'}">
          ${isNewPage ? '✨ Đang viết Trang mới — nhập nội dung rồi bấm Lưu trang mới' : `✏️ Đang mở & bổ sung trực tiếp trang "${escapeHtml(currentNote.title)}"`}
        </span>
      </div>

      <!-- Active Lined Notebook Editor -->
      <textarea id="sd-note-body" class="flex-1 min-h-[170px] w-full p-3 text-xs sm:text-sm kr border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e] resize-none" placeholder="${isNewPage ? 'Bắt đầu ghi bài trang mới tại đây...' : 'Viết bổ sung thêm vào trang vở đã lưu này (tự động lưu)...'}" style="background-color:#fdfbf7; background-image: repeating-linear-gradient(transparent, transparent 27px, #efe6e1 28px); line-height: 28px;">${escapeHtml(isNewPage ? draftBody : currentNote.content)}</textarea>
    </div>
  `;

  const videoBlock = `
    <div class="space-y-2 flex flex-col">
      <div class="flex gap-1.5">
        <input id="sd-yt-url" type="text" placeholder="Dán link YouTube / Shorts / Playlist / Drive..." class="flex-1 px-2.5 py-1.5 text-xs border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]" />
        <button id="sd-yt-play" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer shrink-0">▶ Phát</button>
      </div>

      ${embedInfo ? (embedInfo.type === 'external' ? `
        <div class="p-3 rounded-xl bg-[#f9edf1] border border-[#e9bcc8] text-xs space-y-2">
          <div class="font-bold text-[#15535e]">🎬 ${embedInfo.label}</div>
          <a href="${embedInfo.rawUrl}" target="_blank" rel="noopener" class="inline-block hn-btn-primary px-3 py-1.5 text-xs">↗️ Mở video ngay</a>
        </div>
      ` : `
        <div class="aspect-video rounded-xl overflow-hidden border border-[#e1ebea] bg-black shadow-sm shrink-0">
          <iframe class="w-full h-full" src="${getEmbedSrc(embedInfo)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
      `) : `
        <div class="p-3 rounded-xl bg-[#eef5f7] border border-[#c5dde3] text-[11px] text-[#225864]">
          📺 Dán link YouTube (bất kỳ kênh nào), Shorts, Playlist hoặc Google Drive rồi nhấn <strong>Enter</strong> để vừa xem vừa ghi vào vở bên dưới.
        </div>
      `}

      ${recentVideos.length ? `
        <div class="flex flex-wrap items-center gap-1 text-[10px]">
          <span class="text-[#607377] font-semibold">Gần đây:</span>
          ${recentVideos.slice(0, 4).map((rv, i) => `
            <button data-rv-idx="${i}" class="px-2 py-0.5 rounded-lg bg-[#f9edf1] text-[#15535e] font-semibold cursor-pointer">▶ ${rv.label}</button>
          `).join('')}
        </div>
      ` : ''}

      <details class="rounded-xl border border-[#e1ebea] bg-[#fbfaf8] text-xs">
        <summary class="px-3 py-1.5 font-bold text-[#15535e] cursor-pointer select-none">📚 Gợi ý kênh bài giảng (Hàn Quốc Sarang · Học nữa TOPIK)</summary>
        <div class="px-3 pb-2.5 pt-1 space-y-2 max-h-36 overflow-y-auto border-t border-[#e1ebea]">
          ${YOUTUBE_CURATED.map((ch) => `
            <div class="space-y-1">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ch.badge}">${ch.channel}</span>
              ${ch.links.map((l) => `
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.query)}" target="_blank" rel="noopener" class="block text-[11px] text-[#172b30] hover:text-[#15535e] hover:underline truncate">▶ ${l.title}</a>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </details>
    </div>
  `;

  panel.innerHTML = `
    <!-- Header -->
    <div class="px-3.5 py-2.5 border-b border-[#e1ebea] bg-[#fbfaf8] flex items-center justify-between gap-2 shrink-0">
      <div class="flex items-center gap-1.5">
        <button id="sd-tab-nb" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${dockTab === 'notebook' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377]'}">📓 Vở ghi (${allNotes.length})</button>
        <button id="sd-tab-vid" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${dockTab === 'video' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377]'}">📺 Video + Vở</button>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button id="sd-toggle-half" class="hn-btn-outline px-2 py-1 text-[11px] font-bold cursor-pointer" title="Chuyển giữa Nửa màn hình dưới (vừa xem bài giảng bên trên vừa ghi) và Toàn màn hình">
          ${halfSheetMode ? '⬜ Mở rộng' : '⬓ Nửa dưới'}
        </button>
        ${dockTab === 'video' && !halfSheetMode ? `
          <button id="sd-toggle-layout" class="hidden sm:inline-block hn-btn-outline px-2 py-1 text-[11px] font-bold cursor-pointer">${layoutMode === 'split' ? '↕️ Trên·Dưới' : '↔️ Trái·Phải'}</button>
        ` : ''}
        <button id="sd-kb-btn" class="hn-btn-soft px-2 py-1 text-[11px] cursor-pointer" title="Bàn phím Hàn">⌨️</button>
        <button id="sd-close" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer">✕</button>
      </div>
    </div>

    <!-- Main Body -->
    <div class="flex-1 min-h-0 overflow-y-auto p-3 ${dockTab === 'video' && layoutMode === 'split' && !halfSheetMode ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch' : 'flex flex-col gap-3'}">
      ${dockTab === 'video' ? videoBlock : ''}
      ${notebookBlock}
    </div>
  `;

  // Bindings
  panel.querySelector('#sd-close')?.addEventListener('click', () => toggleStudyDock(false));
  panel.querySelector('#sd-kb-btn')?.addEventListener('click', () => toggleKoreanKeyboard(true));
  panel.querySelector('#sd-tab-nb')?.addEventListener('click', () => { dockTab = 'notebook'; renderStudyDock(); });
  panel.querySelector('#sd-tab-vid')?.addEventListener('click', () => { dockTab = 'video'; renderStudyDock(); });
  panel.querySelector('#sd-toggle-half')?.addEventListener('click', () => { halfSheetMode = !halfSheetMode; renderStudyDock(); });
  panel.querySelector('#sd-toggle-layout')?.addEventListener('click', () => { layoutMode = layoutMode === 'split' ? 'stack' : 'split'; renderStudyDock(); });
  panel.querySelector('#sd-toggle-list')?.addEventListener('click', () => { showSavedList = !showSavedList; renderStudyDock(); });
  panel.querySelector('#sd-note-search')?.addEventListener('input', (e) => {
    noteSearch = e.target.value;
    showSavedList = true;
    renderStudyDock();
    const inp = panel.querySelector('#sd-note-search');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  });

  panel.querySelector('#sd-page-select')?.addEventListener('change', (e) => {
    saveCurrentNote(true);
    const val = e.target.value;
    if (val === '__new__') {
      activeNoteId = null;
      draftTitle = '';
      draftBody = '';
    } else {
      activeNoteId = val;
    }
    renderStudyDock();
  });

  panel.querySelectorAll('[data-sd-open-note]').forEach((row) =>
    row.addEventListener('click', (e) => {
      if (e.target.closest('[data-sd-del-note]')) return;
      saveCurrentNote(true);
      activeNoteId = row.dataset.sdOpenNote;
      showSavedList = false;
      renderStudyDock();
    })
  );
  panel.querySelectorAll('[data-sd-del-note]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.sdDelNote;
      store.deleteNote(id);
      if (activeNoteId === id) {
        activeNoteId = null;
        draftTitle = '';
        draftBody = '';
      }
      toastRef?.('Đã xoá trang vở.');
      renderStudyDock();
    })
  );

  const playFromInput = () => {
    const raw = panel.querySelector('#sd-yt-url')?.value.trim();
    const parsed = parseAnyYouTubeUrl(raw);
    if (!parsed) return toastRef?.('Không nhận diện được link video! Hãy dán link YouTube, Shorts, Playlist hoặc Google Drive.', 'error');
    embedInfo = parsed;
    if (!recentVideos.some((r) => r.id === parsed.id)) recentVideos.unshift(parsed);
    toastRef?.('Đã tải video thành công!', 'success');
    renderStudyDock();
  };
  panel.querySelector('#sd-yt-play')?.addEventListener('click', playFromInput);
  panel.querySelector('#sd-yt-url')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); playFromInput(); }
  });
  panel.querySelectorAll('[data-rv-idx]').forEach((b) =>
    b.addEventListener('click', () => { embedInfo = recentVideos[Number(b.dataset.rvIdx)]; renderStudyDock(); })
  );

  panel.querySelector('#sd-new-page')?.addEventListener('click', () => {
    saveCurrentNote(true);
    activeNoteId = null;
    draftTitle = '';
    draftBody = '';
    renderStudyDock();
    panel.querySelector('#sd-note-title')?.focus();
  });

  const saveCurrentNote = (silent = false) => {
    const tInp = panel.querySelector('#sd-note-title');
    const bInp = panel.querySelector('#sd-note-body');
    const titleVal = (tInp?.value || '').trim();
    const bodyVal = bInp?.value || '';

    if (!activeNoteId) {
      // Đang ở Trang mới: chỉ lưu nếu người dùng đã gõ nội dung hoặc tiêu đề
      if (!titleVal && !bodyVal.trim()) {
        if (!silent) toastRef?.('Hãy viết nội dung hoặc đặt tên trang trước khi lưu nhé.', 'error');
        return;
      }
      const finalTitle = titleVal || `Vở ghi (${new Date().toISOString().slice(0, 10)})`;
      store.addNote({
        title: finalTitle,
        content: bodyVal,
        tag: 'Vở ghi bài'
      });
      activeNoteId = store.state.notes[0].id;
      draftTitle = '';
      draftBody = '';
      if (!silent) toastRef?.(`💾 Đã lưu trang mới "${finalTitle}"!`, 'success');
      return;
    }

    const n = store.state.notes.find((x) => x.id === activeNoteId);
    if (!n) return;
    if (tInp) n.title = titleVal || n.title;
    if (bInp) n.content = bodyVal;
    store.save();
    if (!silent) toastRef?.(`💾 Đã lưu bổ sung vào trang "${n.title}"!`, 'success');
  };

  panel.querySelector('#sd-note-title')?.addEventListener('input', (e) => {
    if (!activeNoteId) {
      draftTitle = e.target.value;
      return;
    }
    const n = store.state.notes.find((x) => x.id === activeNoteId);
    if (!n) return;
    n.title = e.target.value || 'Trang vở chưa đặt tên';
    store.save();
  });
  panel.querySelector('#sd-note-body')?.addEventListener('input', (e) => {
    if (!activeNoteId) {
      draftBody = e.target.value;
      return;
    }
    const n = store.state.notes.find((x) => x.id === activeNoteId);
    if (!n) return;
    n.content = e.target.value;
    store.save();
  });
  panel.querySelector('#sd-save-note')?.addEventListener('click', () => {
    saveCurrentNote(false);
    renderStudyDock();
  });
  panel.querySelector('#sd-note-body')?.addEventListener('blur', () => {
    if (activeNoteId) saveCurrentNote(true);
  });
}
