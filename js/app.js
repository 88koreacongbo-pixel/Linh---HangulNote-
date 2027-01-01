// HangulNote — Main Application Shell, Router, Global Dictionary Popup, SRS & AI Tutor

import { store } from './store.js';
import { SRS_RATINGS } from './srs.js';
import { lookupAndEnrichWord, askTutorAI, hasGeminiKey, speakKorean, testGeminiConnection } from './ai.js';
import { initCloudSync, signInWithGoogle, signOutGoogle, getCloudUser, onCloudAuthChange, forceSyncNow } from './cloud.js';
import { initKoreanKeyboard, toggleKoreanKeyboard } from './korean_keyboard.js';
import { initStudyDock, toggleStudyDock } from './study_dock.js';
import { analyzePhonetics } from './phonetics.js';
import { renderCurriculum } from './views/curriculum.js';
import { renderSeoulK1 } from './views/seoul_k1.js';
import { renderVocab } from './views/vocab.js';
import { renderGrammar } from './views/grammar.js';
import { renderPronunciation } from './views/pronunciation.js';
import { renderReading } from './views/reading.js';
import { renderShadowing } from './views/shadowing.js';
import { renderPractice } from './views/practice.js';
import { renderWriting } from './views/writing.js';
import { renderNotes } from './views/notes.js';

export const NAV_ITEMS = [
  { id: 'curriculum', label: 'Giáo trình', short: 'Giáo trình', icon: 'book-open', subtitle: 'Lộ trình Tiếng Hàn Tổng hợp (1–6) & Giáo trình Seoul (SNU)' },
  { id: 'seoul_k1', label: 'Bài giảng Seoul K1', short: 'Seoul K1', icon: 'graduation-cap', subtitle: 'Video Record & Slide nhúng trực tiếp (tự động đồng bộ Sheet K1) + Bài tập ôn tập' },
  { id: 'vocab', label: 'Từ vựng & Hán-Hàn', short: 'Từ vựng', icon: 'languages', subtitle: 'Hình ảnh minh họa, Cầu nối Hán-Việt, biến âm & lưu SRS' },
  { id: 'grammar', label: 'Ngữ pháp', short: 'Ngữ pháp', icon: 'git-branch', subtitle: '4 bước + Mẹo phân biệt từ TikTok / Facebook / YouTube' },
  { id: 'pronunciation', label: 'Phát âm & Biến âm', short: 'Phát âm', icon: 'audio-waveform', subtitle: 'Giải mã 6 quy tắc biến âm, thanh điệu & Voice câu dài' },
  { id: 'reading', label: 'Đọc bài & Chấm âm', short: 'Đọc bài', icon: 'book-audio', subtitle: 'Nghe đọc mẫu → Đọc theo → Chấm điểm phân tích lỗi phát âm' },
  { id: 'shadowing', label: 'Shadowing Phim & Show', short: 'Shadowing', icon: 'clapperboard', subtitle: 'Running Man, Phim Hàn song ngữ, gắn YouTube/MP4 & lặp A–B' },
  { id: 'practice', label: 'Luyện tập & TOPIK', short: 'Luyện tập', icon: 'trophy', subtitle: 'Test sau mỗi bài, Trắc nghiệm mới, Đặt câu AI, Role-play & TOPIK' },
  { id: 'writing', label: 'Luyện viết', short: 'Viết', icon: 'pen-tool', subtitle: 'Chấm 띄어쓰기, đuôi câu & gợi ý viết tự nhiên' },
  { id: 'notes', label: 'Kho ghi chú & Lỗi sai', short: 'Lỗi sai', icon: 'notebook-pen', subtitle: 'Tự động gom lỗi sai & ôn tập đến khi khắc phục' }
];

let currentView = 'curriculum';
let viewParams = {};
let tutorHistory = [
  { role: 'ai', text: 'Chào bạn! Mình là **Gia sư AI HangulNote**. Bạn có thể hỏi bất kỳ cấu trúc ngữ pháp, quy tắc biến âm, hoặc nhờ mình sửa một câu tiếng Hàn nhé!' }
];
let deferredInstallPrompt = null;

export function showToast(msg, type = 'teal') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  const bg = type === 'error' ? 'bg-[#b43c32]' : type === 'success' ? 'bg-[#1c6b45]' : 'bg-[#15535e]';
  el.className = `${bg} text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg pointer-events-auto transition-opacity`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 250);
  }, 2800);
}

export function navigate(viewId, params = {}) {
  currentView = viewId;
  viewParams = params;
  renderNav();
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function openTutorWithPrompt(initialQuestion = '', contextHint = '') {
  const drawer = document.getElementById('tutor-drawer');
  drawer.classList.remove('hidden');
  updateTutorBadge();
  renderTutorMessages();
  if (initialQuestion) {
    handleTutorSubmit(initialQuestion, contextHint);
  }
}

function renderNav() {
  const desktopNav = document.getElementById('desktop-nav');
  const mobileNav = document.getElementById('mobile-nav');
  const unresolvedErrors = store.state.errors.filter((e) => !e.resolved).length;

  desktopNav.innerHTML = NAV_ITEMS.map((item) => {
    const active = item.id === currentView ? 'active' : '';
    const badge = item.id === 'notes' && unresolvedErrors > 0
      ? `<span class="ml-auto text-[11px] px-1.5 py-0.5 rounded-full badge-rose font-bold">${unresolvedErrors}</span>`
      : '';
    return `<button class="nav-item ${active}" data-nav="${item.id}">
      <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
      <span class="truncate">${item.label}</span>
      ${badge}
    </button>`;
  }).join('');

  // Mobile bottom bar: 5 primary + quick switcher for remaining
  const mobilePrimary = ['curriculum', 'vocab', 'grammar', 'pronunciation', 'practice'];
  const isMoreActive = !mobilePrimary.includes(currentView);
  mobileNav.innerHTML = mobilePrimary.map((id) => {
    const item = NAV_ITEMS.find((n) => n.id === id);
    const active = id === currentView;
    return `<button class="flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg ${active ? 'text-[#15535e] font-bold' : 'text-[#607377]'}" data-nav="${id}">
      <i data-lucide="${item.icon}" class="w-5 h-5"></i>
      <span class="text-[10px]">${item.short}</span>
    </button>`;
  }).join('') + `
    <button id="mobile-more-btn" class="flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg ${isMoreActive ? 'text-[#15535e] font-bold' : 'text-[#607377]'}">
      <i data-lucide="layout-grid" class="w-5 h-5"></i>
      <span class="text-[10px]">Thêm</span>
    </button>
  `;

  desktopNav.querySelectorAll('[data-nav]').forEach((b) =>
    b.addEventListener('click', () => navigate(b.dataset.nav))
  );
  mobileNav.querySelectorAll('[data-nav]').forEach((b) =>
    b.addEventListener('click', () => navigate(b.dataset.nav))
  );

  const moreBtn = document.getElementById('mobile-more-btn');
  moreBtn?.addEventListener('click', openMobileMoreMenu);

  const currentMeta = NAV_ITEMS.find((n) => n.id === currentView) || NAV_ITEMS[0];
  document.getElementById('page-title').textContent = currentMeta.label;
  document.getElementById('page-subtitle').textContent = currentMeta.subtitle;

  updateHeaderStats();
  lucide.createIcons();
}

function openMobileMoreMenu() {
  const existing = document.getElementById('mobile-more-sheet');
  if (existing) { existing.remove(); return; }
  const extras = NAV_ITEMS.filter((n) => ['seoul_k1', 'reading', 'shadowing', 'writing', 'notes'].includes(n.id));
  const sheet = document.createElement('div');
  sheet.id = 'mobile-more-sheet';
  sheet.className = 'lg:hidden fixed inset-0 z-40 bg-black/35 flex items-end';
  sheet.innerHTML = `
    <div class="bg-white w-full rounded-t-2xl p-4 space-y-2 border-t border-[#e1ebea]">
      <div class="flex items-center justify-between pb-2 border-b border-[#e1ebea]">
        <span class="font-bold text-sm">Phân khu khác</span>
        <button id="close-more-sheet" class="p-1"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      ${extras.map((e) => `
        <button class="w-full nav-item ${e.id === currentView ? 'active' : ''}" data-more-nav="${e.id}">
          <i data-lucide="${e.icon}" class="w-4 h-4"></i>
          <div>
            <div class="font-semibold text-sm">${e.label}</div>
            <div class="text-[11px] text-[#607377]">${e.subtitle}</div>
          </div>
        </button>
      `).join('')}
    </div>
  `;
  document.body.appendChild(sheet);
  lucide.createIcons();
  sheet.addEventListener('click', (ev) => {
    if (ev.target === sheet || ev.target.closest('#close-more-sheet')) sheet.remove();
  });
  sheet.querySelectorAll('[data-more-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sheet.remove();
      navigate(btn.dataset.moreNav);
    });
  });
}

function updateHeaderStats() {
  const due = store.getDueSRSItems().length;
  const sideEl = document.getElementById('srs-count-side');
  const topEl = document.getElementById('srs-count-top');
  const streakEl = document.getElementById('streak-val');
  if (sideEl) sideEl.textContent = due;
  if (topEl) topEl.textContent = due;
  if (streakEl) streakEl.textContent = store.state.streak || 1;

  const gLabel = document.getElementById('header-google-label');
  const cloudUser = getCloudUser();
  if (gLabel) {
    gLabel.textContent = cloudUser ? `✓ ${cloudUser.displayName.split(' ')[0]}` : 'Đồng bộ Google';
  }
}

export function scrollToWorkspace(idOrEl) {
  requestAnimationFrame(() => {
    const el = typeof idOrEl === 'string' ? document.getElementById(idOrEl) : idOrEl;
    if (!el) return;
    const header = document.getElementById('app-header');
    const offset = header && !header.classList.contains('hidden') ? header.offsetHeight + 12 : 14;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  });
}

function renderCurrentView() {
  const container = document.getElementById('app-main');
  const ctx = {
    navigate,
    scrollToWorkspace,
    openLookupPopup,
    openSRSModal,
    openTutorWithPrompt,
    toggleKoreanKeyboard,
    toggleStudyDock,
    showToast,
    params: viewParams
  };

  switch (currentView) {
    case 'curriculum': renderCurriculum(container, ctx); break;
    case 'seoul_k1': renderSeoulK1(container, ctx); break;
    case 'vocab': renderVocab(container, ctx); break;
    case 'grammar': renderGrammar(container, ctx); break;
    case 'pronunciation': renderPronunciation(container, ctx); break;
    case 'reading': renderReading(container, ctx); break;
    case 'shadowing': renderShadowing(container, ctx); break;
    case 'practice': renderPractice(container, ctx); break;
    case 'writing': renderWriting(container, ctx); break;
    case 'notes': renderNotes(container, ctx); break;
    default: renderCurriculum(container, ctx);
  }
  lucide.createIcons();
}

// ===== GLOBAL HIGHLIGHT / TAP DICTIONARY POPUP =====
export async function openLookupPopup(word) {
  const clean = (word || '').trim();
  if (!clean) return;
  const modal = document.getElementById('dict-modal');
  const body = document.getElementById('dict-body');
  modal.classList.remove('hidden');
  body.innerHTML = `<div class="py-8 text-center text-sm text-[#607377]">Đang phân tích từ <strong class="kr text-[#15535e]">${clean}</strong>...</div>`;

  const info = await lookupAndEnrichWord(clean);
  const naverUrl = `https://dict.naver.com/vikodict/#/search?query=${encodeURIComponent(info.root || clean)}`;
  const papagoUrl = `https://papago.naver.com/?sk=ko&tk=vi&st=${encodeURIComponent(clean)}`;

  body.innerHTML = `
    <div class="flex items-start justify-between gap-3">
      <div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-2xl font-extrabold kr text-[#172b30]">${info.korean}</span>
          <span class="text-xs px-2 py-0.5 rounded-full badge-teal font-semibold">${info.partOfSpeech}</span>
          ${info.source === 'gemini' ? '<span class="text-[11px] px-2 py-0.5 rounded-full badge-indigo font-semibold">Gemini AI</span>' : ''}
        </div>
        <div class="mt-1 flex items-center gap-2 text-sm">
          <span class="kr font-semibold text-[#15535e]">[${info.phonetic}]</span>
          ${info.suffix ? `<span class="text-xs text-[#607377]">(tách đuôi: -${info.suffix})</span>` : ''}
        </div>
      </div>
      <div class="flex gap-1.5">
        <button id="dict-speak-slow" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer" title="Nghe chậm 0.7x">🐢 0.7x</button>
        <button id="dict-speak-norm" class="hn-btn-soft px-2.5 py-1.5 text-xs flex items-center gap-1 cursor-pointer"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe</button>
      </div>
    </div>

    ${info.rulesApplied.length ? `
      <div class="flex flex-wrap gap-1.5">
        ${info.rulesApplied.map((r) => `<span class="text-[11px] px-2 py-0.5 rounded-full font-medium ${r.cssClass}">${r.name}: ${r.examples[0] || ''}</span>`).join('')}
      </div>
    ` : ''}

    <div class="p-3.5 rounded-xl bg-[#f4f7f7] border border-[#e1ebea]">
      <div class="text-xs font-semibold text-[#607377] uppercase tracking-wide">Nghĩa tiếng Việt</div>
      <div class="text-base font-bold text-[#172b30] mt-1">${info.meaning}</div>
      ${info.tip ? `<div class="text-xs text-[#8c6209] bg-[#fdf7e6] border border-[#f0dfa8] rounded-lg px-2.5 py-1.5 mt-2">💡 ${info.tip}</div>` : ''}
    </div>

    ${info.hanja && info.hanja.length ? `
      <div>
        <div class="text-xs font-bold text-[#607377] uppercase tracking-wide mb-2">Cầu nối Hán-Việt (Hanja Bridge)</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${info.hanja.map((h) => `
            <div class="p-2.5 rounded-xl border border-[#e1ebea] bg-white">
              <div class="flex items-center gap-2">
                <span class="w-8 h-8 rounded-lg bg-[#e7f2f3] text-[#15535e] font-bold flex items-center justify-center kr">${h.char}</span>
                <div>
                  <div class="font-bold text-sm text-[#172b30]">${h.hanViet} <span class="text-xs text-[#607377]">(${h.hanja})</span></div>
                  <div class="text-[11px] text-[#607377]">${h.meaning}</div>
                </div>
              </div>
              ${h.related?.length ? `<div class="mt-2 text-[11px] text-[#15535e] kr">${h.related.slice(0, 3).join(' · ')}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${info.examples?.length ? `
      <div class="space-y-1.5">
        <div class="text-xs font-bold text-[#607377] uppercase tracking-wide">Ví dụ</div>
        ${info.examples.slice(0, 2).map((ex) => `
          <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] text-sm">
            <div class="kr font-medium text-[#172b30]">${ex.kr}</div>
            <div class="text-xs text-[#607377] mt-0.5">${ex.vi}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="flex flex-wrap gap-2">
      <a href="${naverUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-3 py-1.5 text-xs flex items-center gap-1.5 text-[#1c6b45]">
        <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Naver Dictionary
      </a>
      <a href="${papagoUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-3 py-1.5 text-xs flex items-center gap-1.5 text-[#3a4699]">
        <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Papago Dịch
      </a>
    </div>

    <div class="pt-2 border-t border-[#e1ebea] space-y-2">
      <input id="dict-quick-note" type="text" placeholder="Thêm ghi chú nhanh (tuỳ chọn)..." class="w-full px-3 py-2 text-xs border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" />
      <button id="dict-save-srs" class="w-full hn-btn-primary py-2.5 text-sm flex items-center justify-center gap-2 cursor-pointer">
        <i data-lucide="bookmark-plus" class="w-4 h-4"></i> Lưu vào Kho Từ vựng & Hàng đợi SRS
      </button>
    </div>
  `;

  lucide.createIcons();
  document.getElementById('dict-speak-norm')?.addEventListener('click', () => speakKorean(info.korean, 0.95));
  document.getElementById('dict-speak-slow')?.addEventListener('click', () => speakKorean(info.korean, 0.68));
  document.getElementById('dict-save-srs')?.addEventListener('click', () => {
    const note = document.getElementById('dict-quick-note')?.value.trim();
    const res = store.addOrUpdateVocab({
      korean: info.korean,
      meaning: info.meaning,
      partOfSpeech: info.partOfSpeech,
      hanja: info.hanja || [],
      examples: info.examples || [],
      tip: note || info.tip || '',
      status: 'learning'
    });
    if (note) {
      store.addNote({ title: `Từ vựng: ${info.korean}`, content: `${info.meaning}\nGhi chú: ${note}`, tag: 'Từ vựng' });
    }
    showToast(res.created ? `Đã lưu "${info.korean}" vào Kho Từ vựng & SRS!` : `Đã cập nhật "${info.korean}" trong kho!`, 'success');
    modal.classList.add('hidden');
    updateHeaderStats();
    if (currentView === 'vocab') renderCurrentView();
  });
}

// ===== GLOBAL SRS REVIEW MODAL =====
export function openSRSModal() {
  const modal = document.getElementById('srs-modal');
  modal.classList.remove('hidden');
  renderSRSCard();
}

function renderSRSCard(showBack = false) {
  const body = document.getElementById('srs-body');
  const dueList = store.getDueSRSItems();
  if (!dueList.length) {
    body.innerHTML = `
      <div class="text-center py-6 space-y-3">
        <div class="text-4xl">🎉</div>
        <div class="font-bold text-base text-[#172b30]">Bạn đã hoàn thành toàn bộ thẻ SRS hôm nay!</div>
        <p class="text-xs text-[#607377]">Hãy tiếp tục học bài mới hoặc bôi đen từ vựng để nạp thêm vào hàng đợi ôn tập.</p>
        <button id="srs-done-btn" class="hn-btn-primary px-5 py-2 text-sm cursor-pointer">Đóng</button>
      </div>
    `;
    document.getElementById('srs-done-btn')?.addEventListener('click', () => {
      document.getElementById('srs-modal').classList.add('hidden');
    });
    return;
  }

  const card = dueList[0];
  const ph = analyzePhonetics(card.korean);
  body.innerHTML = `
    <div class="flex items-center justify-between text-xs text-[#607377] mb-3">
      <span>Còn <strong class="text-[#15535e]">${dueList.length}</strong> thẻ cần ôn</span>
      <span class="px-2 py-0.5 rounded-full badge-teal">${card.book || 'SRS'}</span>
    </div>
    <div class="p-6 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] text-center space-y-2">
      <div class="text-3xl">${card.emoji || '🇰🇷'}</div>
      <div class="text-3xl font-extrabold kr text-[#172b30]">${card.korean}</div>
      <div class="text-sm font-semibold kr text-[#15535e]">[${ph.phonetic}]</div>
      <button id="srs-speak" class="hn-btn-outline px-3 py-1 text-xs inline-flex items-center gap-1 mt-1 cursor-pointer">
        <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe phát âm
      </button>
    </div>

    ${!showBack ? `
      <button id="srs-flip" class="w-full hn-btn-primary py-3 text-sm mt-4 cursor-pointer">Hiện đáp án & Giải nghĩa</button>
    ` : `
      <div class="mt-4 p-4 rounded-xl bg-white border border-[#e1ebea] space-y-2">
        <div class="text-lg font-bold text-[#172b30]">${card.meaning}</div>
        ${card.hanja?.length ? `<div class="text-xs text-[#15535e] font-medium">Hán-Việt: ${card.hanja.map((h) => `${h.char}(${h.hanViet})`).join(' + ')}</div>` : ''}
        ${card.examples?.[0] ? `
          <div class="text-xs bg-[#f4f7f7] p-2.5 rounded-lg">
            <div class="kr font-medium">${card.examples[0].kr}</div>
            <div class="text-[#607377] mt-0.5">${card.examples[0].vi}</div>
          </div>
        ` : ''}
      </div>
      <div class="grid grid-cols-4 gap-2 mt-4">
        ${SRS_RATINGS.map((r) => `
          <button data-srs-rate="${r.quality}" class="p-2 rounded-xl text-center cursor-pointer ${r.cls} hover:opacity-90">
            <div class="font-bold text-xs">${r.label}</div>
            <div class="text-[10px] opacity-80">${r.hint}</div>
          </button>
        `).join('')}
      </div>
    `}
  `;
  lucide.createIcons();
  document.getElementById('srs-speak')?.addEventListener('click', () => speakKorean(card.korean));
  document.getElementById('srs-flip')?.addEventListener('click', () => renderSRSCard(true));
  body.querySelectorAll('[data-srs-rate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.reviewSRS(card.id, Number(btn.dataset.srsRate));
      updateHeaderStats();
      renderSRSCard(false);
    });
  });
}

// ===== GLOBAL AI TUTOR DRAWER =====
function updateTutorBadge() {
  const el = document.getElementById('tutor-status-badge');
  if (!el) return;
  el.textContent = hasGeminiKey()
    ? `Đang kết nối Gemini AI (${store.state.settings.geminiModel})`
    : 'Chế độ Offline thông minh (Gắn Gemini API Key trong Cài đặt để dùng AI trực tuyến)';
}

function renderTutorMessages() {
  const box = document.getElementById('tutor-messages');
  box.innerHTML = tutorHistory.map((m) => `
    <div class="flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}">
      <div class="max-w-[88%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
        m.role === 'user'
          ? 'bg-[#15535e] text-white rounded-br-sm'
          : 'bg-white border border-[#e1ebea] text-[#172b30] rounded-bl-sm'
      }">${m.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
    </div>
  `).join('');
  box.scrollTop = box.scrollHeight;
}

async function handleTutorSubmit(question, contextHint = '') {
  const q = question.trim();
  if (!q) return;
  tutorHistory.push({ role: 'user', text: q });
  const historySnapshot = tutorHistory.slice();
  tutorHistory.push({ role: 'ai', text: 'Đang suy nghĩ...' });
  renderTutorMessages();

  const reply = await askTutorAI(q, contextHint || `Màn hình hiện tại: ${currentView}`, historySnapshot);
  tutorHistory[tutorHistory.length - 1] = { role: 'ai', text: reply };
  renderTutorMessages();
}

// ===== SETTINGS & JSON BACKUP MODAL =====
function openSettingsModal() {
  const modal = document.getElementById('settings-modal');
  const body = document.getElementById('settings-body');
  const s = store.state.settings;
  const cloudUser = getCloudUser();
  const connected = hasGeminiKey();
  modal.classList.remove('hidden');

  body.innerHTML = `
    <div class="space-y-3">
      <div class="flex items-center justify-between gap-2">
        <div class="font-bold text-sm text-[#172b30]">1. Kết nối Gemini AI (Hỏi đáp chuyên sâu & Tạo đề)</div>
        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${connected ? 'badge-sage' : 'badge-amber'}">
          ${connected ? '● Đã gắn Key' : '○ Chưa gắn Key'}
        </span>
      </div>

      <div class="p-3 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] text-xs text-[#607377] space-y-1.5">
        <div class="font-bold text-[#172b30]">Hướng dẫn lấy Gemini API Key miễn phí (30 giây):</div>
        <div>1. Bấm <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="text-[#15535e] font-bold underline">mở Google AI Studio (aistudio.google.com/apikey) ↗</a></div>
        <div>2. Đăng nhập Google → bấm <strong>Create API key</strong> → copy đoạn mã bắt đầu bằng <code>AIza...</code></div>
        <div>3. Dán vào ô bên dưới và bấm <strong>Lưu & Kiểm tra kết nối</strong>. (Key chỉ lưu cục bộ trên trình duyệt của bạn).</div>
      </div>

      <div class="space-y-1.5">
        <label class="block text-xs font-semibold text-[#172b30]">Gemini API Key</label>
        <div class="flex gap-1.5">
          <input id="set-api-key" type="password" value="${s.geminiApiKey || ''}" placeholder="Dán mã AIzaSy... vào đây" class="flex-1 px-3 py-2 text-sm border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" />
          <button id="toggle-key-vis" type="button" class="hn-btn-outline px-3 py-2 text-xs cursor-pointer" title="Hiện / Ẩn API Key">👁️</button>
          ${s.geminiApiKey ? `<button id="clear-api-key" type="button" class="hn-btn-outline px-2.5 py-2 text-xs text-[#a83d5d] cursor-pointer" title="Xoá Key">Xoá</button>` : ''}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-[#172b30] mb-1">Model ưu tiên</label>
          <select id="set-model" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl bg-white">
            <option value="gemini-2.5-flash" ${s.geminiModel === 'gemini-2.5-flash' ? 'selected' : ''}>gemini-2.5-flash (Nhanh · Khuyên dùng)</option>
            <option value="gemini-2.5-pro" ${s.geminiModel === 'gemini-2.5-pro' ? 'selected' : ''}>gemini-2.5-pro (Giải thích rất sâu)</option>
            <option value="gemini-2.5-flash-lite" ${s.geminiModel === 'gemini-2.5-flash-lite' ? 'selected' : ''}>gemini-2.5-flash-lite (Siêu nhẹ)</option>
            <option value="gemini-2.0-flash" ${s.geminiModel === 'gemini-2.0-flash' ? 'selected' : ''}>gemini-2.0-flash</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-[#172b30] mb-1">Tốc độ đọc TTS: <span id="tts-val">${s.ttsRate}x</span></label>
          <input id="set-tts-rate" type="range" min="0.6" max="1.3" step="0.05" value="${s.ttsRate}" class="w-full accent-[#15535e] mt-2" />
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button id="save-and-test-btn" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer">Lưu & Kiểm tra kết nối</button>
        <button id="save-settings-btn" class="hn-btn-soft px-3.5 py-2 text-xs cursor-pointer">Chỉ lưu cài đặt</button>
      </div>
      <div id="gemini-test-status" class="hidden p-2.5 rounded-xl text-xs font-semibold"></div>
    </div>

    <div class="pt-4 border-t border-[#e1ebea] space-y-3">
      <div class="font-bold text-sm text-[#172b30]">2. Đăng nhập Google & Đồng bộ Laptop ↔ Điện thoại (Firebase Cloud)</div>
      ${cloudUser ? `
        <div class="p-3 rounded-xl bg-[#edf7f1] border border-[#c7e6d4] flex items-center justify-between gap-2">
          <div class="text-xs">
            <div class="font-bold text-[#1c6b45]">✓ Đã đăng nhập: ${cloudUser.displayName}</div>
            <div class="text-[#607377]">${cloudUser.email} — Tự động đồng bộ Cloud</div>
          </div>
          <div class="flex gap-1.5">
            <button id="btn-sync-now" class="hn-btn-soft px-2.5 py-1.5 text-xs cursor-pointer">Đồng bộ ngay</button>
            <button id="btn-google-logout" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">Đăng xuất</button>
          </div>
        </div>
      ` : `
        <p class="text-xs text-[#607377]">Dán cấu hình Firebase Web App (miễn phí tại console.firebase.google.com → Bật Authentication Google & Firestore) rồi bấm Đăng nhập bằng Google để đồng bộ tự động giữa Laptop và Điện thoại:</p>
        <textarea id="set-fb-config" rows="3" placeholder='{"apiKey":"...","authDomain":"...firebaseapp.com","projectId":"..."}' class="w-full px-3 py-2 text-xs font-mono border border-[#e1ebea] rounded-xl">${s.firebaseConfig ? JSON.stringify(s.firebaseConfig) : ''}</textarea>
        <div class="flex flex-wrap gap-2">
          <button id="btn-save-fb" class="hn-btn-outline px-3 py-2 text-xs cursor-pointer">Lưu Firebase Config</button>
          <button id="btn-google-login" class="hn-btn-primary px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer">🔐 Đăng nhập bằng Google</button>
        </div>
      `}
    </div>

    <div class="pt-4 border-t border-[#e1ebea] space-y-3">
      <div class="font-bold text-sm text-[#172b30]">3. Cập nhật App điện thoại (PWA) & Sao lưu JSON</div>
      <div class="flex flex-wrap gap-2">
        <button id="btn-force-pwa-update" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Cập nhật App bản mới nhất
        </button>
        <button id="btn-export-json" class="hn-btn-soft px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> Tải file Sao lưu JSON
        </button>
        <label class="hn-btn-outline px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="upload" class="w-3.5 h-3.5"></i> Khôi phục từ JSON
          <input id="input-import-json" type="file" accept=".json" class="hidden" />
        </label>
      </div>
      <div class="text-[11px] text-[#607377]">Bấm <strong>Cập nhật App bản mới nhất</strong> sẽ làm mới giao diện & tính năng mà <strong>không làm mất</strong> dữ liệu học tập đã lưu.</div>
    </div>
  `;
  lucide.createIcons();

  document.getElementById('set-tts-rate')?.addEventListener('input', (e) => {
    document.getElementById('tts-val').textContent = `${e.target.value}x`;
  });
  document.getElementById('toggle-key-vis')?.addEventListener('click', () => {
    const inp = document.getElementById('set-api-key');
    if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('clear-api-key')?.addEventListener('click', () => {
    store.updateSettings({ geminiApiKey: '' });
    updateTutorBadge();
    showToast('Đã xoá Gemini API Key.');
    openSettingsModal();
  });
  const saveOnly = () => {
    store.updateSettings({
      geminiApiKey: document.getElementById('set-api-key').value.trim(),
      geminiModel: document.getElementById('set-model').value,
      ttsRate: Number(document.getElementById('set-tts-rate').value)
    });
    updateTutorBadge();
  };
  document.getElementById('save-settings-btn')?.addEventListener('click', () => {
    saveOnly();
    showToast('Đã lưu cài đặt thành công!', 'success');
    openSettingsModal();
  });
  document.getElementById('save-and-test-btn')?.addEventListener('click', async () => {
    saveOnly();
    const box = document.getElementById('gemini-test-status');
    if (box) {
      box.className = 'p-2.5 rounded-xl text-xs font-semibold badge-amber';
      box.textContent = 'Đang kiểm tra kết nối Gemini...';
    }
    try {
      const msg = await testGeminiConnection();
      if (box) {
        box.className = 'p-2.5 rounded-xl text-xs font-semibold badge-sage';
        box.textContent = `✓ ${msg}`;
      }
      showToast('✓ Kết nối Gemini AI thành công!', 'success');
    } catch (err) {
      if (box) {
        box.className = 'p-2.5 rounded-xl text-xs font-semibold badge-rose';
        box.textContent = `✗ ${err.message}`;
      }
      showToast(err.message, 'error');
    }
  });
  document.getElementById('btn-save-fb')?.addEventListener('click', async () => {
    const raw = document.getElementById('set-fb-config').value.trim();
    try {
      const cfg = raw ? JSON.parse(raw) : null;
      store.updateSettings({ firebaseConfig: cfg });
      await initCloudSync();
      showToast('Đã lưu Firebase Config!', 'success');
    } catch {
      showToast('Firebase Config phải là JSON hợp lệ.', 'error');
    }
  });
  document.getElementById('btn-google-login')?.addEventListener('click', async () => {
    try {
      await signInWithGoogle();
      showToast('Đăng nhập Google & bật đồng bộ Cloud thành công!', 'success');
      openSettingsModal();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
  document.getElementById('btn-google-logout')?.addEventListener('click', async () => {
    await signOutGoogle();
    showToast('Đã đăng xuất Google.');
    openSettingsModal();
  });
  document.getElementById('btn-sync-now')?.addEventListener('click', async () => {
    try {
      await forceSyncNow();
      showToast('Đã đồng bộ dữ liệu lên Cloud!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
  document.getElementById('btn-force-pwa-update')?.addEventListener('click', async () => {
    showToast('Đang tải bản HangulNote mới nhất...');
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {}
    window.location.href = `${window.location.pathname}?v=${Date.now()}`;
  });
  document.getElementById('btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hangulnote-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('Đã tải file sao lưu JSON!', 'success');
  });
  document.getElementById('input-import-json')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        store.importJSON(reader.result);
        showToast('Khôi phục dữ liệu JSON thành công!', 'success');
        modal.classList.add('hidden');
        renderNav();
        renderCurrentView();
      } catch (err) {
        showToast(err.message, 'error');
      }
    };
    reader.readAsText(file);
  });
}

// ===== GLOBAL EVENT BINDINGS =====
function initGlobalEvents() {
  // Click any interactive Korean token to open Dictionary popup
  document.addEventListener('click', (e) => {
    const token = e.target.closest('.kr-token');
    if (token && token.dataset.krWord) {
      openLookupPopup(token.dataset.krWord);
    }
  });

  // Highlight any Korean text -> show floating "Tra & Lưu vào kho" button
  const floatBtn = document.getElementById('floating-lookup-btn');
  let selectedKr = '';

  const checkSelection = () => {
    const sel = window.getSelection();
    const text = sel ? sel.toString().trim() : '';
    if (text && /[\uAC00-\uD7A3]/.test(text) && text.length <= 30) {
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width > 0) {
        selectedKr = text;
        floatBtn.style.top = `${Math.max(12, rect.top - 42)}px`;
        floatBtn.style.left = `${Math.min(window.innerWidth - 170, Math.max(12, rect.left))}px`;
        floatBtn.classList.remove('hidden');
        return;
      }
    }
    floatBtn.classList.add('hidden');
  };

  document.addEventListener('mouseup', () => setTimeout(checkSelection, 10));
  document.addEventListener('touchend', () => setTimeout(checkSelection, 50));

  floatBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    floatBtn.classList.add('hidden');
    if (selectedKr) openLookupPopup(selectedKr);
  });

  // Collapsible Top Header & Mobile Bottom Taskbar (prevents covering lecture content)
  const appHeader = document.getElementById('app-header');
  const expandHeaderBtn = document.getElementById('btn-expand-header');
  document.getElementById('btn-collapse-header')?.addEventListener('click', () => {
    appHeader?.classList.add('hidden');
    expandHeaderBtn?.classList.remove('hidden');
    expandHeaderBtn?.classList.add('flex');
  });
  expandHeaderBtn?.addEventListener('click', () => {
    appHeader?.classList.remove('hidden');
    expandHeaderBtn?.classList.add('hidden');
    expandHeaderBtn?.classList.remove('flex');
  });

  const mobileWrap = document.getElementById('mobile-nav-wrap');
  document.getElementById('btn-toggle-mobile-nav')?.addEventListener('click', () => {
    const collapsed = mobileWrap?.classList.toggle('taskbar-collapsed');
    const icon = document.getElementById('mobile-nav-toggle-icon');
    const label = document.getElementById('mobile-nav-toggle-label');
    if (icon) icon.textContent = collapsed ? '⌃' : '⌄';
    if (label) label.textContent = collapsed ? 'Mở thanh chọn' : 'Gạt xuống';
  });

  // Modal close handlers
  document.getElementById('dict-close').addEventListener('click', () => document.getElementById('dict-modal').classList.add('hidden'));
  document.getElementById('dict-modal').addEventListener('click', (e) => {
    if (e.target.id === 'dict-modal') e.target.classList.add('hidden');
  });

  document.getElementById('srs-close').addEventListener('click', () => document.getElementById('srs-modal').classList.add('hidden'));
  document.getElementById('srs-modal').addEventListener('click', (e) => {
    if (e.target.id === 'srs-modal') e.target.classList.add('hidden');
  });

  document.getElementById('settings-close').addEventListener('click', () => document.getElementById('settings-modal').classList.add('hidden'));
  document.getElementById('settings-modal').addEventListener('click', (e) => {
    if (e.target.id === 'settings-modal') e.target.classList.add('hidden');
  });

  document.getElementById('tutor-close').addEventListener('click', () => document.getElementById('tutor-drawer').classList.add('hidden'));
  document.getElementById('tutor-drawer').addEventListener('click', (e) => {
    if (e.target.id === 'tutor-drawer') e.target.classList.add('hidden');
  });
  document.getElementById('tutor-open-settings')?.addEventListener('click', () => {
    document.getElementById('tutor-drawer').classList.add('hidden');
    openSettingsModal();
  });
  document.getElementById('tutor-clear-chat')?.addEventListener('click', () => {
    tutorHistory = [
      { role: 'ai', text: 'Đã làm mới cuộc trò chuyện! Bạn muốn hỏi sâu về ngữ pháp, phát âm hay câu tiếng Hàn nào?' }
    ];
    renderTutorMessages();
  });
  document.querySelectorAll('[data-tutor-chip]').forEach((chip) =>
    chip.addEventListener('click', () => {
      const promptText = chip.dataset.tutorChip;
      if (promptText.endsWith(':')) {
        const inp = document.getElementById('tutor-input');
        if (inp) { inp.value = promptText + ' '; inp.focus(); }
      } else {
        handleTutorSubmit(promptText);
      }
    })
  );

  document.getElementById('btn-open-srs-side').addEventListener('click', openSRSModal);
  document.getElementById('btn-open-srs-top').addEventListener('click', openSRSModal);
  document.getElementById('btn-open-notebook-top')?.addEventListener('click', () => toggleStudyDock(null, 'notebook'));
  document.getElementById('btn-open-tutor').addEventListener('click', () => openTutorWithPrompt());
  document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-toggle-kb')?.addEventListener('click', () => toggleKoreanKeyboard());
  document.getElementById('btn-header-google')?.addEventListener('click', async () => {
    if (getCloudUser()) {
      openSettingsModal();
      return;
    }
    try {
      await signInWithGoogle();
      showToast('Đăng nhập Google & bật đồng bộ Cloud thành công!', 'success');
      updateHeaderStats();
    } catch (err) {
      showToast(err.message, 'error');
      openSettingsModal();
    }
  });

  document.getElementById('tutor-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('tutor-input');
    const val = input.value;
    input.value = '';
    handleTutorSubmit(val);
  });

  // PWA Service Worker Auto-Update (ensures installed phone app updates immediately) & Install Prompt
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return;
      swReloaded = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('./sw.js?v=35', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
        // Periodically check for updates when user returns to installed PWA app
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
      })
      .catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('btn-install-pwa');
    btn.classList.remove('hidden');
    btn.classList.add('flex');
  });
  document.getElementById('btn-install-pwa').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('btn-install-pwa').classList.add('hidden');
  });
}

// Boot
initGlobalEvents();
initKoreanKeyboard();
initStudyDock({ navigate, showToast });
initCloudSync();
onCloudAuthChange(() => {
  renderNav();
});
renderNav();
renderCurrentView();
