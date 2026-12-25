// View 1: Giáo trình — Danh sách bài học + Trình học liền mạch 6 Slide như sách giáo khoa
// (Slide 1: Khởi động & Hội thoại -> Slide 2: Viết lại từ vựng -> Slide 3: Viết lại câu ví dụ -> Slide 4: Ngữ pháp bài -> Slide 5: Bài tập điền Workbook -> Slide 6: Tổng kết & Test)

import { store } from '../store.js';
import { HANGUL_STARTER, KCULTURE_BITES, GRAMMAR_LIST } from '../data.js';
import { TEXTBOOK_SLIDES, VOCAB_IMAGES, GRAMMAR_SOCIAL_TIPS } from '../data_extra.js';
import { speakKorean } from '../ai.js';
import { PHONETIC_RULES, analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';

let activeTab = '1'; // 'starter' | '1' | '2' | '3-6' | 'external'
let cultureIdx = 0;

// Textbook Slide Player state
let activeLessonId = null;
let currentSlide = 1; // 1..6
let vocabTyped = {}; // { [vocabId]: string }
let sentenceTyped = {}; // { [idx]: string }
let workbookTyped = {}; // { [idx]: string }
let workbookChecked = false;

function getLessonSlideData(lesson) {
  const preset = TEXTBOOK_SLIDES[lesson.id];
  const allVocab = store.state.vocab;
  const lessonVocab = preset?.vocabIds
    ? preset.vocabIds.map((id) => allVocab.find((v) => v.id === id)).filter(Boolean)
    : allVocab.filter((v) => v.lessonId === lesson.id);
  const vocabList = lessonVocab.length ? lessonVocab : allVocab.slice(0, 3);

  const copySentences = preset?.copySentences || vocabList
    .flatMap((v) => (v.examples || []).slice(0, 1))
    .slice(0, 3);

  const grammar = GRAMMAR_LIST.find((g) => g.id === preset?.grammarId) || GRAMMAR_LIST[0];

  const warmupDialogue = preset?.warmupDialogue || [
    { speaker: 'A', kr: copySentences[0]?.kr || '안녕하세요! 오늘 같이 공부할까요?', vi: copySentences[0]?.vi || 'Xin chào! Hôm nay chúng ta cùng học nhé?' },
    { speaker: 'B', kr: copySentences[1]?.kr || '네, 좋아요! 열심히 연습해 봅시다.', vi: copySentences[1]?.vi || 'Vâng, được đấy! Chúng ta cùng chăm chỉ luyện tập nào.' }
  ];

  const workbookBlanks = preset?.workbookBlanks || [
    { before: '저는 매일 ', after: ' 공부해요.', answer: vocabList[0]?.korean || '한국어', hint: `Điền từ: ${vocabList[0]?.meaning || 'tiếng Hàn'}`, explain: `Từ vựng trọng tâm của bài: ${vocabList[0]?.korean}.` },
    { before: '오늘 도서관', after: ' 책을 읽어요.', answer: '에서', hint: 'Địa điểm diễn ra hành động', explain: 'Hành động đọc sách tại thư viện dùng 에서.' }
  ];

  return { warmupDialogue, vocabList, copySentences, grammar, workbookBlanks };
}

export function renderCurriculum(container, ctx) {
  // If a lesson is open, render the seamless 6-Slide Textbook Player
  if (activeLessonId) {
    const lesson = store.getAllLessons().find((l) => l.id === activeLessonId);
    if (lesson) {
      renderTextbookSlidePlayer(container, lesson, ctx);
      return;
    }
    activeLessonId = null;
  }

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
              <div class="text-xs font-semibold text-[#15535e] uppercase tracking-wide">Học liền mạch theo Slide như sách giáo khoa</div>
              <h2 class="text-lg font-extrabold text-[#172b30] mt-0.5">Tiếng Hàn Tổng hợp (xương sống) + Seoul+ SNU (bổ trợ)</h2>
              <p class="text-xs text-[#607377] mt-1">Bấm <strong>"📖 Học theo Slide"</strong> ở bất kỳ bài nào để học liền mạch 6 bước: Hội thoại → Viết lại từ vựng → Viết lại câu ví dụ → Ngữ pháp → Điền bài tập Workbook → Bài Test.</p>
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
        <div class="hn-card p-4 bg-[#f7ffe0]/80 border-[#dce8b0] flex flex-col justify-between gap-2">
          <div>
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full badge-amber">K-Culture Bite · 30s</span>
              <button id="next-culture-btn" class="text-xs font-semibold text-[#5b6d1f] hover:underline cursor-pointer">Thẻ khác →</button>
            </div>
            <div class="font-bold text-sm text-[#172b30] mt-2">${bite.title}</div>
            <p class="text-xs text-[#607377] mt-1 leading-relaxed">${bite.body}</p>
          </div>
          <div class="text-[11px] text-[#5b6d1f] font-medium">#${bite.tag}</div>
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
        <input id="ext-title" type="text" placeholder="Tên bài (VD: Seoul 1B - Bài 13 Quần áo)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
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

// ===== SEAMLESS 6-SLIDE TEXTBOOK LESSON PLAYER =====
function renderTextbookSlidePlayer(container, lesson, ctx) {
  const data = getLessonSlideData(lesson);
  const slidesMeta = [
    { num: 1, label: '1. Hội thoại' },
    { num: 2, label: '2. Viết từ vựng' },
    { num: 3, label: '3. Viết lại câu' },
    { num: 4, label: '4. Ngữ pháp' },
    { num: 5, label: '5. Điền Workbook' },
    { num: 6, label: '6. Tổng kết' }
  ];

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Top Lesson Header & Progress Bar -->
      <div class="hn-card p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <button id="tb-back" class="hn-btn-outline px-3 py-1.5 text-xs flex items-center gap-1 cursor-pointer">
            ← Quay lại Giáo trình
          </button>
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${lesson.source}</span>
            <span class="text-xs font-bold text-[#15535e]">Slide ${currentSlide} / 6</span>
          </div>
        </div>

        <div>
          <h2 class="text-lg sm:text-xl font-extrabold text-[#172b30]">${lesson.title}</h2>
          <div class="w-full h-2 rounded-full bg-[#f4f7f7] mt-2 overflow-hidden border border-[#e1ebea]">
            <div class="h-full bg-[#15535e] transition-all duration-300" style="width:${Math.round((currentSlide / 6) * 100)}%"></div>
          </div>
        </div>

        <!-- Slide Pills -->
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
          ${slidesMeta.map((s) => `
            <button data-tb-slide="${s.num}" class="py-1.5 px-2 rounded-xl text-[11px] font-bold cursor-pointer transition ${
              currentSlide === s.num ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377] hover:text-[#172b30]'
            }">${s.label}</button>
          `).join('')}
        </div>
      </div>

      <!-- Active Slide Canvas -->
      <div class="hn-card p-5 space-y-4" id="tb-slide-canvas"></div>

      <!-- Prev / Next Navigation -->
      <div class="flex items-center justify-between">
        <button id="tb-prev" class="hn-btn-outline px-4 py-2.5 text-xs sm:text-sm cursor-pointer ${currentSlide === 1 ? 'opacity-40 pointer-events-none' : ''}">← Slide trước</button>
        <button id="tb-next" class="hn-btn-primary px-5 py-2.5 text-xs sm:text-sm cursor-pointer ${currentSlide === 6 ? 'hidden' : ''}">Slide tiếp theo →</button>
      </div>
    </div>
  `;

  const canvas = document.getElementById('tb-slide-canvas');
  if (currentSlide === 1) renderSlide1Warmup(canvas, lesson, data);
  else if (currentSlide === 2) renderSlide2VocabCopy(canvas, data, container, ctx);
  else if (currentSlide === 3) renderSlide3SentenceCopy(canvas, data, container, ctx);
  else if (currentSlide === 4) renderSlide4Grammar(canvas, data, ctx);
  else if (currentSlide === 5) renderSlide5Workbook(canvas, lesson, data, container, ctx);
  else renderSlide6Summary(canvas, lesson, data, ctx);

  document.getElementById('tb-back')?.addEventListener('click', () => {
    activeLessonId = null;
    renderCurriculum(container, ctx);
  });
  container.querySelectorAll('[data-tb-slide]').forEach((b) =>
    b.addEventListener('click', () => {
      currentSlide = Number(b.dataset.tbSlide);
      renderCurriculum(container, ctx);
    })
  );
  document.getElementById('tb-prev')?.addEventListener('click', () => {
    if (currentSlide > 1) { currentSlide -= 1; renderCurriculum(container, ctx); }
  });
  document.getElementById('tb-next')?.addEventListener('click', () => {
    if (currentSlide < 6) { currentSlide += 1; renderCurriculum(container, ctx); }
  });
  lucide.createIcons();
}

function renderSlide1Warmup(el, lesson, data) {
  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">Slide 1 · Trang mở đầu bài học</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Mục tiêu & Hội thoại khởi động</h3>
        </div>
        <button id="s1-play-all" class="hn-btn-soft px-3.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="volume-2" class="w-4 h-4"></i> Nghe cả đoạn hội thoại
        </button>
      </div>

      <div class="p-3.5 rounded-xl bg-[#f4f7f7] border border-[#e1ebea]">
        <div class="text-xs font-bold text-[#15535e] uppercase mb-1.5">Nội dung chính trong bài</div>
        <ul class="space-y-1 text-xs text-[#172b30]">
          ${(lesson.topics || []).map((t) => `<li>• ${t}</li>`).join('')}
        </ul>
      </div>

      <div class="space-y-2.5">
        <div class="text-xs font-bold text-[#607377] uppercase">Hội thoại mẫu (Chạm từ bất kỳ để tra từ điển)</div>
        ${data.warmupDialogue.map((d, idx) => {
          const ph = analyzePhonetics(d.kr);
          return `
            <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white flex items-start justify-between gap-3">
              <div class="space-y-0.5">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full badge-teal">${d.speaker}</span>
                <div class="kr text-base font-bold text-[#172b30] mt-1">${makeInteractiveKorean(d.kr)}</div>
                <div class="kr text-xs text-[#15535e]">[${ph.phonetic}]</div>
                <div class="text-xs text-[#607377]">${d.vi}</div>
              </div>
              <button data-s1-speak="${idx}" class="hn-btn-outline p-2 shrink-0 cursor-pointer"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  document.getElementById('s1-play-all')?.addEventListener('click', () =>
    speakKorean(data.warmupDialogue.map((d) => d.kr).join(' '), 0.9)
  );
  el.querySelectorAll('[data-s1-speak]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(data.warmupDialogue[Number(b.dataset.s1Speak)].kr, 0.9))
  );
}

function renderSlide2VocabCopy(el, data, container, ctx) {
  const doneCount = data.vocabList.filter((v) => (vocabTyped[v.id] || '').trim() === v.korean).length;

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">Slide 2 · Từ vựng bài học</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Nghe, xem ảnh & Gõ viết lại từ vựng tiếng Hàn</h3>
        </div>
        <span class="text-xs font-bold px-3 py-1 rounded-full ${doneCount === data.vocabList.length ? 'badge-sage' : 'badge-amber'}">
          Đã gõ đúng: ${doneCount} / ${data.vocabList.length} từ
        </span>
      </div>

      <div class="space-y-3">
        ${data.vocabList.map((v) => {
          const ph = analyzePhonetics(v.korean);
          const img = v.imageUrl || VOCAB_IMAGES[v.korean] || '';
          const typed = vocabTyped[v.id] || '';
          const isCorrect = typed.trim() === v.korean;
          return `
            <div class="p-4 rounded-2xl border ${isCorrect ? 'border-[#4c6b22] bg-[#f7ffe0]/50' : 'border-[#e1ebea] bg-white'} flex flex-col sm:flex-row gap-3.5 items-start sm:items-center">
              ${img ? `<img src="${img}" alt="${v.meaning}" class="w-16 h-16 rounded-xl object-cover border border-[#e1ebea] shrink-0" />` : `<div class="w-14 h-14 rounded-xl bg-[#e7f2f3] flex items-center justify-center text-2xl shrink-0">${v.emoji || '🇰🇷'}</div>`}
              <div class="flex-1 min-w-0 space-y-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-xl font-extrabold kr text-[#172b30]">${v.korean}</span>
                  <span class="text-xs kr font-bold text-[#15535e]">[${ph.phonetic}]</span>
                  <button data-s2-speak="${v.korean}" class="hn-btn-outline px-2 py-0.5 text-xs cursor-pointer">🔊 Nghe</button>
                </div>
                <div class="text-sm font-semibold text-[#172b30]">${v.meaning}</div>
                ${v.hanja?.length ? `<div class="text-[11px] text-[#607377]">Hán-Việt: ${v.hanja.map((h) => `${h.char}(${h.hanViet})`).join(' + ')}</div>` : ''}
              </div>
              <div class="w-full sm:w-52 space-y-1">
                <input data-s2-input="${v.id}" type="text" value="${typed}" placeholder="Gõ lại: ${v.korean}" class="w-full px-3 py-2 text-sm kr border rounded-xl focus:outline-none ${
                  isCorrect ? 'border-[#4c6b22] bg-white font-bold text-[#4c6b22]' : 'border-[#e1ebea] focus:border-[#15535e]'
                }" />
                <div class="text-[11px] ${isCorrect ? 'text-[#4c6b22] font-bold' : 'text-[#607377]'}">
                  ${isCorrect ? '✓ Chuẩn xác! Đã nhớ mặt chữ' : 'Gõ chính xác từ tiếng Hàn để kiểm tra'}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-s2-speak]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.s2Speak, 0.9))
  );
  el.querySelectorAll('[data-s2-input]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      vocabTyped[inp.dataset.s2Input] = e.target.value;
      const target = data.vocabList.find((v) => v.id === inp.dataset.s2Input);
      if (target && e.target.value.trim() === target.korean) {
        ctx.showToast(`✓ Đã gõ chuẩn từ "${target.korean}"!`, 'success');
        renderCurriculum(container, ctx);
      }
    })
  );
}

function renderSlide3SentenceCopy(el, data, container, ctx) {
  const norm = (s) => (s || '').trim().replace(/\s+/g, ' ');
  const doneCount = data.copySentences.filter((s, i) => norm(sentenceTyped[i]) === norm(s.kr)).length;

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">Slide 3 · Luyện viết lại câu mẫu</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Chép lại câu ví dụ chuẩn (luyện gõ phím Hàn & 띄어쓰기)</h3>
        </div>
        <span class="text-xs font-bold px-3 py-1 rounded-full ${doneCount === data.copySentences.length ? 'badge-sage' : 'badge-amber'}">
          Hoàn thành: ${doneCount} / ${data.copySentences.length} câu
        </span>
      </div>

      <div class="space-y-3">
        ${data.copySentences.map((s, idx) => {
          const ph = analyzePhonetics(s.kr);
          const typed = sentenceTyped[idx] || '';
          const ok = norm(typed) === norm(s.kr);
          return `
            <div class="p-4 rounded-2xl border ${ok ? 'border-[#4c6b22] bg-[#f7ffe0]/50' : 'border-[#e1ebea] bg-white'} space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="kr text-base font-extrabold text-[#172b30]">${makeInteractiveKorean(s.kr)}</div>
                  <div class="kr text-xs text-[#15535e]">[${ph.phonetic}]</div>
                  <div class="text-xs text-[#607377] mt-0.5">🇻🇳 ${s.vi}</div>
                </div>
                <button data-s3-speak="${idx}" class="hn-btn-outline p-2 shrink-0 cursor-pointer"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
              </div>
              <input data-s3-input="${idx}" type="text" value="${typed}" placeholder="Gõ lại nguyên câu tiếng Hàn ở trên (chú ý dấu cách)..." class="w-full px-3.5 py-2.5 text-sm kr border rounded-xl focus:outline-none ${
                ok ? 'border-[#4c6b22] bg-white font-bold text-[#4c6b22]' : 'border-[#e1ebea] focus:border-[#15535e]'
              }" />
              <div class="text-[11px] ${ok ? 'text-[#4c6b22] font-bold' : 'text-[#607377]'}">
                ${ok ? '✓ Tuyệt vời! Chính xác từng chữ và khoảng trắng (띄어쓰기).' : 'Mẹo: Bật bộ gõ tiếng Hàn (2-Set Korean) và gõ theo câu mẫu.'}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-s3-speak]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(data.copySentences[Number(b.dataset.s3Speak)].kr, 0.88))
  );
  el.querySelectorAll('[data-s3-input]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      const idx = Number(inp.dataset.s3Input);
      sentenceTyped[idx] = e.target.value;
      if (norm(e.target.value) === norm(data.copySentences[idx].kr)) {
        ctx.showToast('✓ Chép câu hoàn hảo!', 'success');
        renderCurriculum(container, ctx);
      }
    })
  );
}

function renderSlide4Grammar(el, data, ctx) {
  const g = data.grammar;
  const social = GRAMMAR_SOCIAL_TIPS[g.id];

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">Slide 4 · Ngữ pháp trọng tâm của bài</span>
          <h3 class="text-xl font-extrabold kr text-[#172b30] mt-1">${g.title}</h3>
          <p class="text-xs text-[#607377]">${g.subtitle}</p>
        </div>
        <div class="flex gap-2">
          <button id="s4-ask-ai" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">✨ Hỏi Gia sư AI</button>
          <button id="s4-open-full" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">Mở mục Ngữ pháp riêng →</button>
        </div>
      </div>

      ${social?.goldenRule ? `
        <div class="p-3.5 rounded-xl bg-[#e7f2f3] border border-[#15535e]/30">
          <div class="text-[11px] font-bold text-[#15535e] uppercase">⭐ Quy tắc vàng</div>
          <div class="text-sm font-extrabold text-[#172b30] mt-1">${social.goldenRule}</div>
        </div>
      ` : ''}

      <div class="p-4 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] space-y-1.5">
        <div class="text-xs font-bold text-[#15535e] uppercase">Công thức</div>
        ${g.formula.map((f) => `<div class="text-sm kr text-[#172b30]">• ${f}</div>`).join('')}
      </div>

      <div class="space-y-2">
        <div class="text-xs font-bold text-[#607377] uppercase">Ví dụ chuẩn trong bài</div>
        ${g.examples.map((ex) => `
          <div class="p-3 rounded-xl border border-[#e1ebea] bg-white flex items-center justify-between gap-2">
            <div>
              <div class="kr font-bold text-sm text-[#172b30]">${makeInteractiveKorean(ex.kr)}</div>
              <div class="text-xs text-[#607377]">${ex.vi}</div>
            </div>
            <button data-s4-speak="${ex.kr}" class="hn-btn-outline p-1.5 cursor-pointer"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  document.getElementById('s4-ask-ai')?.addEventListener('click', () =>
    ctx.openTutorWithPrompt(`Giải thích ngắn gọn cấu trúc "${g.title}" và cho thêm ví dụ đời sống`, `Slide ngữ pháp: ${g.title}`)
  );
  document.getElementById('s4-open-full')?.addEventListener('click', () => ctx.navigate('grammar'));
  el.querySelectorAll('[data-s4-speak]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.s4Speak, 0.9))
  );
}

function renderSlide5Workbook(el, lesson, data, container, ctx) {
  const correctCount = workbookChecked
    ? data.workbookBlanks.filter((b, i) => (workbookTyped[i] || '').trim() === b.answer).length
    : 0;

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-amber">Slide 5 · Sách bài tập (Workbook)</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Điền từ / chia ngữ pháp vào chỗ trống như trong sách</h3>
        </div>
        ${workbookChecked ? `<span class="text-xs font-bold px-3 py-1 rounded-full ${correctCount === data.workbookBlanks.length ? 'badge-sage' : 'badge-rose'}">Đúng ${correctCount}/${data.workbookBlanks.length} câu</span>` : ''}
      </div>

      <div class="space-y-3">
        ${data.workbookBlanks.map((b, idx) => {
          const val = workbookTyped[idx] || '';
          const ok = val.trim() === b.answer;
          return `
            <div class="p-4 rounded-2xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2">
              <div class="text-sm sm:text-base kr font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                <span>${idx + 1}. ${b.before}</span>
                <input data-s5-input="${idx}" type="text" value="${val}" placeholder="..." class="w-28 px-2.5 py-1 text-center text-sm kr border-2 rounded-xl focus:outline-none ${
                  workbookChecked
                    ? (ok ? 'border-[#4c6b22] bg-[#f7ffe0] text-[#4c6b22]' : 'border-[#a83d5d] bg-[#fde8ee] text-[#a83d5d]')
                    : 'border-[#15535e] bg-white'
                }" />
                <span>${b.after}</span>
              </div>
              <div class="text-xs text-[#607377]">💡 Gợi ý: ${b.hint}</div>
              ${workbookChecked ? `
                <div class="text-xs p-2.5 rounded-xl ${ok ? 'badge-sage' : 'badge-rose'}">
                  ${ok ? `✓ Chính xác!` : `✗ Đáp án chuẩn: <strong class="kr">${b.answer}</strong>.`} ${b.explain}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="flex gap-2">
        <button id="s5-check" class="hn-btn-primary px-5 py-2.5 text-sm cursor-pointer">Chấm bài tập Workbook</button>
        ${workbookChecked ? `<button id="s5-retry" class="hn-btn-outline px-4 py-2.5 text-xs cursor-pointer">Làm lại</button>` : ''}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-s5-input]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      workbookTyped[Number(inp.dataset.s5Input)] = e.target.value;
    })
  );
  document.getElementById('s5-check')?.addEventListener('click', () => {
    workbookChecked = true;
    let wrong = 0;
    data.workbookBlanks.forEach((b, i) => {
      const val = (workbookTyped[i] || '').trim();
      if (val !== b.answer) {
        wrong += 1;
        store.logError({
          skill: 'Workbook Giáo trình',
          prompt: `${b.before} ___ ${b.after}`,
          userAnswer: val || '(Bỏ trống)',
          correctAnswer: b.answer,
          explanation: b.explain,
          source: lesson.title
        });
      }
    });
    ctx.showToast(wrong === 0 ? 'Xuất sắc! Bạn đúng hết bài tập Workbook!' : `Đã lưu ${wrong} câu sai vào Kho lỗi sai để ôn lại.`, wrong === 0 ? 'success' : 'error');
    renderCurriculum(container, ctx);
  });
  document.getElementById('s5-retry')?.addEventListener('click', () => {
    workbookTyped = {};
    workbookChecked = false;
    renderCurriculum(container, ctx);
  });
}

function renderSlide6Summary(el, lesson, data, ctx) {
  const vDone = data.vocabList.filter((v) => (vocabTyped[v.id] || '').trim() === v.korean).length;
  const norm = (s) => (s || '').trim().replace(/\s+/g, ' ');
  const sDone = data.copySentences.filter((s, i) => norm(sentenceTyped[i]) === norm(s.kr)).length;

  el.innerHTML = `
    <div class="text-center py-4 space-y-4">
      <div class="text-5xl">🎉</div>
      <div>
        <span class="text-xs font-bold px-3 py-1 rounded-full badge-sage">Slide 6 · Hoàn thành bài học</span>
        <h3 class="text-xl font-extrabold text-[#172b30] mt-2">${lesson.title}</h3>
        <p class="text-xs text-[#607377] mt-1">Bạn đã đi qua trọn bộ mạch sách giáo khoa: Hội thoại → Viết từ vựng → Viết câu mẫu → Ngữ pháp → Workbook.</p>
      </div>

      <div class="grid grid-cols-2 gap-3 max-w-sm mx-auto">
        <div class="p-3 rounded-xl bg-[#f4f7f7] border border-[#e1ebea]">
          <div class="text-xs text-[#607377]">Từ vựng đã viết chuẩn</div>
          <div class="text-lg font-extrabold text-[#15535e]">${vDone}/${data.vocabList.length}</div>
        </div>
        <div class="p-3 rounded-xl bg-[#f4f7f7] border border-[#e1ebea]">
          <div class="text-xs text-[#607377]">Câu mẫu đã chép chuẩn</div>
          <div class="text-lg font-extrabold text-[#15535e]">${sDone}/${data.copySentences.length}</div>
        </div>
      </div>

      <div class="flex flex-wrap justify-center gap-2.5 pt-2">
        <button id="s6-complete" class="hn-btn-soft px-5 py-2.5 text-sm cursor-pointer">✓ Đánh dấu đã học xong</button>
        <button id="s6-go-test" class="hn-btn-primary px-5 py-2.5 text-sm cursor-pointer">📝 Làm Bài Test 3 kỹ năng của bài này →</button>
      </div>
    </div>
  `;

  document.getElementById('s6-complete')?.addEventListener('click', () => {
    store.completeLesson(lesson.id);
    ctx.showToast(`Đã đánh dấu hoàn thành "${lesson.title}"!`, 'success');
  });
  document.getElementById('s6-go-test')?.addEventListener('click', () => {
    store.completeLesson(lesson.id);
    activeLessonId = null;
    ctx.navigate('practice', { tab: 'lesson_test', lessonId: lesson.id });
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
                <button data-open-slides="${l.id}" class="flex-1 hn-btn-primary py-2 text-xs cursor-pointer">📖 Học theo Slide</button>
                <button data-lesson-test="${l.id}" class="hn-btn-soft px-2.5 py-2 text-xs cursor-pointer" title="Làm bài test tổng hợp bài này">📝 Test</button>
                <button data-mark-done="${l.id}" class="hn-btn-outline px-2 py-2 text-xs cursor-pointer" title="Đánh dấu hoàn thành">${isDone ? '✓' : 'Xong'}</button>
              `}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  el.querySelectorAll('[data-open-slides]').forEach((btn) =>
    btn.addEventListener('click', () => {
      activeLessonId = btn.dataset.openSlides;
      currentSlide = 1;
      vocabTyped = {};
      sentenceTyped = {};
      workbookTyped = {};
      workbookChecked = false;
      renderCurriculum(el.closest('#app-main'), ctx);
    })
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
