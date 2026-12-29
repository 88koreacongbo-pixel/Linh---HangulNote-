// HangulNote — Persistent Floating Study Companion:
// 1. Pinned YouTube Video Lecture Player (Hàn Quốc Sarang & Học nữa TOPIK + custom URL)
// 2. Lined Study Notebook ("📓 Vở ghi bài") synced with store.state.notes
// 3. Always-visible Floating Action Bar (📺 Video + 📓 Vở + ⌨️ Bàn phím Hàn) across EVERY tab!

import { store } from './store.js';
import { toggleKoreanKeyboard } from './korean_keyboard.js';

const YOUTUBE_CURATED = [
  {
    channel: 'Hàn Quốc Sarang (Khuyên dùng cho Sách Tổng hợp)',
    badge: 'badge-teal',
    desc: 'Giải thích siêu chi tiết từng bài Tiếng Hàn Tổng hợp 1–6, đọc rõ phát âm & giao tiếp thực tế.',
    links: [
      { title: 'Tiếng Hàn Tổng hợp 1 · Bài 1: Giới thiệu (Hàn Quốc Sarang)', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 1 Bài 1' },
      { title: 'Tiếng Hàn Tổng hợp 1 · Bài 2: Trường học (Hàn Quốc Sarang)', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 1 Bài 2' },
      { title: 'Tiếng Hàn Tổng hợp 1 · Bài 3: Sinh hoạt hằng ngày', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 1 Bài 3' },
      { title: 'Tiếng Hàn Tổng hợp 2 · Bài 1: Gặp gỡ (만남)', query: 'Hàn Quốc Sarang Tiếng Hàn Tổng hợp 2 Bài 1' }
    ]
  },
  {
    channel: 'Học nữa TOPIK (Khuyên dùng cho Ngữ pháp sâu & Luyện thi)',
    badge: 'badge-indigo',
    desc: 'Hệ thống hoá ngữ pháp dễ nhầm, bất quy tắc, định ngữ và chữa đề TOPIK cực logic.',
    links: [
      { title: 'Phân biệt 은/는 và 이/가 (Học nữa TOPIK)', query: 'Học nữa TOPIK phân biệt 은는 이가' },
      { title: 'Tổng hợp Bất quy tắc tiếng Hàn (Học nữa TOPIK)', query: 'Học nữa TOPIK bất quy tắc tiếng Hàn' },
      { title: 'Tổng hợp Ngữ pháp TOPIK I & II (Học nữa TOPIK)', query: 'Học nữa TOPIK ngữ pháp TOPIK' }
    ]
  }
];

let dockOpen = false;
let dockTab = 'both'; // 'both' | 'video' | 'notebook'
let pinnedYtId = '';
let activeNoteId = null;
let navigateRef = null;
let toastRef = null;

export function initStudyDock({ navigate, showToast }) {
  navigateRef = navigate;
  toastRef = showToast;

  // 1. Always-visible Floating Action Pills (bottom-right) across ALL screens
  if (!document.getElementById('global-study-fab')) {
    const fab = document.createElement('div');
    fab.id = 'global-study-fab';
    fab.className = 'fixed bottom-20 lg:bottom-5 right-4 z-40 flex items-center gap-2';
    fab.innerHTML = `
      <button id="fab-study-dock" class="hn-btn-primary px-3.5 py-2.5 text-xs shadow-lg flex items-center gap-1.5 cursor-pointer" title="Mở Video YouTube + Vở ghi bài (dùng song song khi học)">
        <span>📺</span><span class="hidden sm:inline">Video & Vở ghi</span>
      </button>
      <button id="fab-kr-kb" class="hn-btn-soft px-3.5 py-2.5 text-xs shadow-lg flex items-center gap-1.5 cursor-pointer border border-[#fcb7c7]" title="Mở bàn phím tiếng Hàn Online ở mọi màn hình">
        <span>⌨️</span><span class="hidden sm:inline">Phím Hàn</span>
      </button>
    `;
    document.body.appendChild(fab);
    document.getElementById('fab-study-dock').addEventListener('click', () => toggleStudyDock());
    document.getElementById('fab-kr-kb').addEventListener('click', () => toggleKoreanKeyboard());
  }

  // 2. Dockable Non-Blocking Side Panel (stays open while interacting with main app!)
  if (!document.getElementById('study-companion-panel')) {
    const panel = document.createElement('aside');
    panel.id = 'study-companion-panel';
    panel.className = 'hidden fixed top-14 right-0 bottom-0 w-full sm:w-[400px] z-35 bg-white/98 backdrop-blur border-l-2 border-[#fcb7c7] shadow-2xl flex flex-col';
    panel.style.zIndex = '38';
    document.body.appendChild(panel);
  }
}

export function toggleStudyDock(forceState = null, tab = null) {
  dockOpen = forceState !== null ? forceState : !dockOpen;
  if (tab) dockTab = tab;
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
  }
}

function renderStudyDock() {
  const panel = document.getElementById('study-companion-panel');
  if (!panel) return;

  const notes = store.state.notes || [];
  if (!activeNoteId || !notes.some((n) => n.id === activeNoteId)) {
    activeNoteId = notes[0]?.id || null;
  }
  const currentNote = notes.find((n) => n.id === activeNoteId);

  panel.innerHTML = `
    <!-- Header -->
    <div class="px-4 py-3 border-b border-[#f0d7df] bg-[#f7ffe0]/80 flex items-center justify-between gap-2 shrink-0">
      <div class="font-extrabold text-sm text-[#2b1d23]">📺 Video YouTube & 📓 Vở ghi bài</div>
      <div class="flex items-center gap-1">
        <button id="sd-kb-btn" class="hn-btn-soft px-2 py-1 text-[11px] cursor-pointer">⌨️ Phím Hàn</button>
        <button id="sd-close" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer">✕</button>
      </div>
    </div>

    <!-- Quick Nav Shortcuts (so user can jump to Vocab/Grammar/Practice while video & notebook stay open!) -->
    <div class="px-3 py-2 border-b border-[#f0d7df] bg-white flex items-center gap-1.5 overflow-x-auto shrink-0 text-[11px]">
      <span class="text-[#6e5a63] font-semibold shrink-0">Mở song song:</span>
      <button data-sd-nav="curriculum" class="px-2 py-1 rounded-lg bg-[#fdebf0] text-[#ca6180] font-bold cursor-pointer shrink-0">Giáo trình</button>
      <button data-sd-nav="vocab" class="px-2 py-1 rounded-lg bg-[#e9f6f8] text-[#276874] font-bold cursor-pointer shrink-0">Từ vựng</button>
      <button data-sd-nav="grammar" class="px-2 py-1 rounded-lg bg-[#f7ffe0] text-[#4c6b22] font-bold cursor-pointer shrink-0">Ngữ pháp</button>
      <button data-sd-nav="practice" class="px-2 py-1 rounded-lg bg-[#fdebf0] text-[#ca6180] font-bold cursor-pointer shrink-0">Bài tập</button>
    </div>

    <!-- Mode Tabs -->
    <div class="px-3 pt-2.5 flex gap-1.5 shrink-0">
      ${[
        { id: 'both', label: '📺+📓 Cả hai' },
        { id: 'video', label: '📺 Video YouTube' },
        { id: 'notebook', label: '📓 Vở ghi chép' }
      ].map((t) => `
        <button data-sd-tab="${t.id}" class="flex-1 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
          dockTab === t.id ? 'bg-[#ca6180] text-white' : 'bg-[#fdfbf7] border border-[#f0d7df] text-[#6e5a63]'
        }">${t.label}</button>
      `).join('')}
    </div>

    <!-- Body -->
    <div class="flex-1 overflow-y-auto p-3.5 space-y-4">
      ${(dockTab === 'both' || dockTab === 'video') ? `
        <div class="space-y-2.5">
          <div class="flex gap-1.5">
            <input id="sd-yt-url" type="text" placeholder="Dán link YouTube Hàn Quốc Sarang / Học nữa TOPIK..." class="flex-1 px-2.5 py-1.5 text-xs border border-[#f0d7df] rounded-xl bg-white" />
            <button id="sd-yt-play" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer shrink-0">▶ Phát</button>
          </div>

          ${pinnedYtId ? `
            <div class="aspect-video rounded-xl overflow-hidden border border-[#f0d7df] bg-black shadow-sm">
              <iframe class="w-full h-full" src="https://www.youtube.com/embed/${pinnedYtId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          ` : `
            <div class="p-3 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-[11px] text-[#276874] space-y-1">
              <div class="font-bold">💡 Gợi ý chọn kênh YouTube:</div>
              <div>• <strong>Hàn Quốc Sarang:</strong> Chi tiết từng bài sách <em>Tiếng Hàn Tổng hợp</em> & giao tiếp.</div>
              <div>• <strong>Học nữa TOPIK:</strong> Hệ thống ngữ pháp sâu, bất quy tắc & luyện thi TOPIK.</div>
              <div>Bấm link bên dưới để tìm bài, copy link YouTube dán vào ô trên là xem ngay song song tại đây!</div>
            </div>
          `}

          <div class="space-y-2">
            ${YOUTUBE_CURATED.map((ch) => `
              <div class="p-2.5 rounded-xl border border-[#f0d7df] bg-[#fdfbf7] space-y-1.5">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ch.badge}">${ch.channel}</span>
                <div class="space-y-1">
                  ${ch.links.map((l) => `
                    <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.query)}" target="_blank" rel="noopener" class="block text-xs text-[#2b1d23] hover:text-[#ca6180] hover:underline truncate">▶ ${l.title}</a>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${(dockTab === 'both' || dockTab === 'notebook') ? `
        <div class="space-y-2.5 pt-2 ${dockTab === 'both' ? 'border-t-2 border-dashed border-[#fcb7c7]' : ''}">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-[#ca6180]">📓 Vở ghi bài của bạn (Tự lưu)</span>
            <button id="sd-new-page" class="hn-btn-soft px-2.5 py-1 text-[11px] cursor-pointer">+ Trang vở mới</button>
          </div>

          <select id="sd-note-select" class="w-full px-2.5 py-1.5 text-xs font-semibold border border-[#f0d7df] rounded-xl bg-white">
            ${notes.map((n) => `<option value="${n.id}" ${n.id === activeNoteId ? 'selected' : ''}>📄 ${n.title} (${n.createdAt})</option>`).join('')}
          </select>

          ${currentNote ? `
            <input id="sd-note-title" type="text" value="${currentNote.title}" placeholder="Tiêu đề trang vở (VD: Bài 1 - Ghi chú từ video)..." class="w-full px-3 py-1.5 text-xs font-bold border border-[#f0d7df] rounded-xl bg-white" />
            <textarea id="sd-note-body" rows="8" placeholder="Ghi chép bài giảng như ghi vào vở giấy (hỗ trợ gõ bằng Bàn phím Hàn)..." class="w-full p-3 text-xs sm:text-sm kr leading-7 border border-[#f0d7df] rounded-xl focus:outline-none focus:border-[#ca6180]" style="background-color:#fdfbf7; background-image: repeating-linear-gradient(transparent, transparent 27px, #f0d7df 28px); line-height: 28px;">${currentNote.content}</textarea>
            <div class="flex items-center justify-between text-[11px] text-[#6e5a63]">
              <span>✓ Tự động đồng bộ với Kho ghi chú</span>
              <button id="sd-save-note" class="hn-btn-primary px-3 py-1 text-xs cursor-pointer">Lưu trang vở</button>
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;

  panel.querySelector('#sd-close')?.addEventListener('click', () => toggleStudyDock(false));
  panel.querySelector('#sd-kb-btn')?.addEventListener('click', () => toggleKoreanKeyboard(true));
  panel.querySelectorAll('[data-sd-nav]').forEach((b) =>
    b.addEventListener('click', () => navigateRef?.(b.dataset.sdNav))
  );
  panel.querySelectorAll('[data-sd-tab]').forEach((b) =>
    b.addEventListener('click', () => { dockTab = b.dataset.sdTab; renderStudyDock(); })
  );
  panel.querySelector('#sd-yt-play')?.addEventListener('click', () => {
    const raw = panel.querySelector('#sd-yt-url').value.trim();
    const m = raw.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    const id = m ? m[1] : (raw.length === 11 ? raw : '');
    if (!id) return toastRef?.('Hãy dán link YouTube hợp lệ (VD: youtube.com/watch?v=...)', 'error');
    pinnedYtId = id;
    toastRef?.('Đã phát video bài giảng song song!', 'success');
    renderStudyDock();
  });
  panel.querySelector('#sd-note-select')?.addEventListener('change', (e) => {
    activeNoteId = e.target.value;
    renderStudyDock();
  });
  panel.querySelector('#sd-new-page')?.addEventListener('click', () => {
    store.addNote({
      title: `Vở ghi bài (${new Date().toISOString().slice(0, 10)})`,
      content: '• Từ mới:\n• Ngữ pháp cần nhớ:\n• Câu ví dụ:\n',
      tag: 'Vở ghi bài'
    });
    activeNoteId = store.state.notes[0].id;
    toastRef?.('Đã tạo trang vở mới!', 'success');
    renderStudyDock();
  });
  panel.querySelector('#sd-save-note')?.addEventListener('click', () => {
    const n = store.state.notes.find((x) => x.id === activeNoteId);
    if (!n) return;
    n.title = panel.querySelector('#sd-note-title').value.trim() || n.title;
    n.content = panel.querySelector('#sd-note-body').value;
    store.save();
    toastRef?.('Đã lưu trang vở ghi bài!', 'success');
    renderStudyDock();
  });
}
