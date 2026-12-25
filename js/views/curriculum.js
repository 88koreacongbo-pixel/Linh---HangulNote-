// View 1: Giáo trình (Khởi động Hangul, Tiếng Hàn Tổng hợp 1–6, Nguồn ngoài Seoul SNU, Checkpoint & K-Culture)

import { store } from '../store.js';
import { HANGUL_STARTER, KCULTURE_BITES } from '../data.js';
import { speakKorean } from '../ai.js';
import { PHONETIC_RULES } from '../phonetics.js';

let activeTab = '1'; // 'starter' | '1' | '2' | '3-6' | 'external'
let cultureIdx = 0;

export function renderCurriculum(container, ctx) {
  const lessons = store.getAllLessons();
  const dueCount = store.getDueSRSItems().length;
  const unresolvedErrors = store.state.errors.filter((e) => !e.resolved).length;
  const masteredCount = store.state.vocab.filter((v) => v.status === 'mastered').length;
  const bite = KCULTURE_BITES[cultureIdx % KCULTURE_BITES.length];

  const tabs = [
    { id: 'starter', label: 'Khởi động (Hangul)' },
    { id: '1', label: 'Quyển 1' },
    { id: '2', label: 'Quyển 2' },
    { id: '3-6', label: 'Quyển 3–6' },
    { id: 'external', label: 'Nguồn ngoài (Seoul SNU)' }
  ];

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Top Summary & Quick Actions -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="hn-card p-4 lg:col-span-2 flex flex-col justify-between gap-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div class="text-xs font-semibold text-[#15535e] uppercase tracking-wide">Lộ trình đề xuất</div>
              <h2 class="text-lg font-extrabold text-[#172b30] mt-0.5">Tiếng Hàn Tổng hợp (xương sống) + Seoul SNU (bổ trợ)</h2>
              <p class="text-xs text-[#607377] mt-1">Học chắc ngữ pháp bằng tiếng Việt qua Quyển 1–6, kết hợp hội thoại tự nhiên từ Giáo trình Seoul & vượt Checkpoint ≥80% để mở khoá chặng mới.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="cur-srs-btn" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="layers" class="w-3.5 h-3.5"></i> Ôn tập SRS (${dueCount})
              </button>
              <button id="cur-import-btn" class="hn-btn-soft px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i> Nhập nguồn ngoài
              </button>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#e1ebea]">
            <div class="p-2.5 rounded-xl bg-[#f4f7f7]">
              <div class="text-[11px] text-[#607377]">Bài hoàn thành</div>
              <div class="text-lg font-extrabold text-[#15535e]">${store.state.completedLessons.length}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-[#edf7f1]">
              <div class="text-[11px] text-[#1c6b45]">Từ đã thuộc</div>
              <div class="text-lg font-extrabold text-[#1c6b45]">${masteredCount}/${store.state.vocab.length}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-[#fdf0ee] cursor-pointer" id="cur-go-errors">
              <div class="text-[11px] text-[#b43c32]">Lỗi cần vá</div>
              <div class="text-lg font-extrabold text-[#b43c32]">${unresolvedErrors}</div>
            </div>
          </div>
        </div>

        <!-- K-Culture Bite -->
        <div class="hn-card p-4 bg-[#fdf7e6]/60 border-[#f0dfa8] flex flex-col justify-between gap-2">
          <div>
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full badge-amber">K-Culture Bite · 30s</span>
              <button id="next-culture-btn" class="text-xs font-semibold text-[#8c6209] hover:underline cursor-pointer">Thẻ khác →</button>
            </div>
            <div class="font-bold text-sm text-[#172b30] mt-2">${bite.title}</div>
            <p class="text-xs text-[#607377] mt-1 leading-relaxed">${bite.body}</p>
          </div>
          <div class="text-[11px] text-[#8c6209] font-medium">#${bite.tag}</div>
        </div>
      </div>

      <!-- Book Tabs -->
      <div class="flex flex-wrap gap-2">
        ${tabs.map((t) => `
          <button data-book-tab="${t.id}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition ${
            activeTab === t.id ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377] hover:text-[#172b30]'
          }">${t.label}</button>
        `).join('')}
      </div>

      <!-- Tab Content -->
      <div id="curriculum-content"></div>
    </div>

    <!-- Import External Lesson Modal -->
    <div id="import-lesson-modal" class="hidden fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl border border-[#e1ebea] p-5 space-y-3 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm text-[#172b30]">+ Nhập bài học nguồn ngoài (Seoul SNU / Ghi chú)</h3>
          <button id="close-import-lesson" class="p-1 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <input id="ext-title" type="text" placeholder="Tên bài (VD: Seoul 1B - Bài 4 Mua sắm)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <input id="ext-source" type="text" placeholder="Nguồn (VD: Giáo trình Seoul 1B / YouTube)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <textarea id="ext-topics" rows="3" placeholder="Các mục chính (mỗi dòng 1 mục)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl"></textarea>
        <button id="save-ext-lesson" class="w-full hn-btn-primary py-2.5 text-sm cursor-pointer">Lưu vào Nguồn ngoài</button>
      </div>
    </div>
  `;

  const contentEl = document.getElementById('curriculum-content');
  if (activeTab === 'starter') {
    renderStarterTab(contentEl);
  } else {
    const filtered = lessons.filter((l) => {
      if (activeTab === '3-6') return ['3', '4', '5', '6'].includes(l.book);
      return l.book === activeTab;
    });
    renderLessonsGrid(contentEl, filtered, ctx);
  }

  document.getElementById('cur-srs-btn')?.addEventListener('click', ctx.openSRSModal);
  document.getElementById('cur-go-errors')?.addEventListener('click', () => ctx.navigate('notes'));
  document.getElementById('next-culture-btn')?.addEventListener('click', () => {
    cultureIdx += 1;
    renderCurriculum(container, ctx);
  });
  container.querySelectorAll('[data-book-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      activeTab = b.dataset.bookTab;
      renderCurriculum(container, ctx);
    });
  });

  const modal = document.getElementById('import-lesson-modal');
  document.getElementById('cur-import-btn')?.addEventListener('click', () => modal.classList.remove('hidden'));
  document.getElementById('close-import-lesson')?.addEventListener('click', () => modal.classList.add('hidden'));
  document.getElementById('save-ext-lesson')?.addEventListener('click', () => {
    const title = document.getElementById('ext-title').value.trim();
    const source = document.getElementById('ext-source').value.trim() || 'Nguồn ngoài';
    const topics = document.getElementById('ext-topics').value.split('\n').map((s) => s.trim()).filter(Boolean);
    if (!title) return ctx.showToast('Vui lòng nhập tên bài học.', 'error');
    store.addCustomLesson({ title, source, group: 1, num: 99, topics: topics.length ? topics : ['Tự nhập'], topik: 'Bổ trợ' });
    modal.classList.add('hidden');
    activeTab = 'external';
    ctx.showToast('Đã thêm bài học vào Nguồn ngoài!', 'success');
    renderCurriculum(container, ctx);
  });
}

function renderStarterTab(el) {
  el.innerHTML = `
    <div class="space-y-4">
      <div class="hn-card p-5 space-y-3">
        <div class="font-bold text-base text-[#172b30]">Nguyên âm cốt lõi (Chạm để nghe phát âm chuẩn)</div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          ${HANGUL_STARTER.vowels.map((v) => `
            <button data-speak-ch="${v.ch}" class="p-3 rounded-xl border border-[#e1ebea] bg-[#f4f7f7] hover:bg-[#e7f2f3] text-left cursor-pointer transition">
              <div class="flex items-center justify-between">
                <span class="text-2xl font-extrabold kr text-[#15535e]">${v.ch}</span>
                <span class="text-xs font-mono text-[#607377]">[${v.rom}]</span>
              </div>
              <div class="text-[11px] text-[#607377] mt-1">${v.tip}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="hn-card p-5 space-y-3">
        <div class="font-bold text-base text-[#172b30]">Phân biệt các cặp âm dễ nhầm cho người Việt</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${HANGUL_STARTER.confusingPairs.map((p) => `
            <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white space-y-1.5">
              <div class="font-extrabold text-[#15535e] kr">${p.pair}</div>
              <div class="text-xs font-semibold kr text-[#172b30]">${p.words.join(' · ')}</div>
              <p class="text-xs text-[#607377]">${p.tip}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="hn-card p-5 space-y-3">
        <div class="font-bold text-base text-[#172b30]">6 Quy tắc Biến âm + Nối âm tích hợp trong HangulNote</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${Object.values(PHONETIC_RULES).map((r) => `
            <div class="p-3 rounded-xl border border-[#e1ebea] bg-white space-y-1">
              <span class="inline-block text-xs font-bold px-2 py-0.5 rounded-full ${r.cssClass}">${r.name}</span>
              <p class="text-xs text-[#607377] mt-1">${r.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  el.querySelectorAll('[data-speak-ch]').forEach((btn) =>
    btn.addEventListener('click', () => speakKorean(btn.dataset.speakCh, 0.8))
  );
}

function renderLessonsGrid(el, lessons, ctx) {
  const unlocked = store.state.unlockedCheckpoints || [1];
  const completed = store.state.completedLessons || [];

  el.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${lessons.map((l) => {
        const isDone = completed.includes(l.id);
        const isLocked = l.book !== 'external' && l.group > 1 && !unlocked.includes(l.group);
        return `
          <div class="hn-card p-4 flex flex-col justify-between gap-3 ${isLocked ? 'opacity-75 bg-[#f9fbfb]' : ''}">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${l.book === 'external' ? 'badge-indigo' : 'badge-teal'}">${l.topik}</span>
                ${isDone
                  ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full badge-sage">✓ Đã học</span>'
                  : isLocked
                    ? '<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full badge-amber">🔒 Cần Checkpoint ≥80%</span>'
                    : '<span class="text-[11px] text-[#607377]">Đang mở</span>'
                }
              </div>
              <h3 class="font-bold text-sm text-[#172b30] mt-2">${l.title}</h3>
              <div class="text-[11px] text-[#607377] mt-0.5">${l.source}</div>
              <ul class="mt-2.5 space-y-1 text-xs text-[#607377]">
                ${(l.topics || []).map((t) => `<li class="flex items-start gap-1.5"><span class="text-[#15535e]">•</span><span>${t}</span></li>`).join('')}
              </ul>
            </div>

            <div class="flex gap-1.5 pt-2 border-t border-[#e1ebea]">
              ${isLocked ? `
                <button data-go-checkpoint="${l.group}" class="w-full hn-btn-soft py-2 text-xs cursor-pointer">Làm Checkpoint mở khoá →</button>
              ` : `
                <button data-study-vocab="${l.id}" class="flex-1 hn-btn-primary py-2 text-xs cursor-pointer">Học bài</button>
                <button data-lesson-test="${l.id}" class="hn-btn-soft px-2.5 py-2 text-xs cursor-pointer" title="Làm bài test tổng hợp bài này">📝 Test bài</button>
                <button data-mark-done="${l.id}" class="hn-btn-outline px-2 py-2 text-xs cursor-pointer" title="Đánh dấu hoàn thành">${isDone ? '✓' : 'Xong'}</button>
              `}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  el.querySelectorAll('[data-study-vocab]').forEach((btn) =>
    btn.addEventListener('click', () => ctx.navigate('vocab', { lessonId: btn.dataset.studyVocab }))
  );
  el.querySelectorAll('[data-lesson-test]').forEach((btn) =>
    btn.addEventListener('click', () => ctx.navigate('practice', { tab: 'lesson_test', lessonId: btn.dataset.lessonTest }))
  );
  el.querySelectorAll('[data-mark-done]').forEach((btn) =>
    btn.addEventListener('click', () => {
      store.completeLesson(btn.dataset.markDone);
      ctx.showToast('Đã đánh dấu hoàn thành bài học!', 'success');
      renderCurriculum(el.closest('#app-main'), ctx);
    })
  );
  el.querySelectorAll('[data-go-checkpoint]').forEach((btn) =>
    btn.addEventListener('click', () => ctx.navigate('practice', { tab: 'checkpoint', group: Number(btn.dataset.goCheckpoint) }))
  );
}
