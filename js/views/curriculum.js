// View 1: Giáo trình — Trình học liền mạch 7 Slide chuẩn sách Tiếng Hàn Tổng Hợp + Sách bài tập Workbook
// Slide 1: Từ vựng cơ bản (Nghe + Viết lại từ) -> Slide 2: Ngữ pháp & Viết câu mẫu (Nghe + Chép câu)
// -> Slide 3: Luyện nói (말하기 · Nghe & Nói theo) -> Slide 4: Luyện nghe (듣기 · Audio & Chấm ngay)
// -> Slide 5: Luyện đọc & Viết (읽기·쓰기) -> Slide 6: Sách bài tập (Workbook điền trống đầy đủ) -> Slide 7: Văn hoá (문화) & Test

import { store } from '../store.js';
import { HANGUL_STARTER, KCULTURE_BITES, GRAMMAR_LIST } from '../data.js';
import { TEXTBOOK_SLIDES, VOCAB_IMAGES } from '../data_extra.js';
import { FULL_TEXTBOOK_LESSONS } from '../textbook_full.js';
import { SEOUL_LESSON_LIST, SEOUL_FULL_TEXTBOOK } from '../seoul_textbook_full.js';
import { SEOUL_OFFICIAL_PDFS, SEOUL_WORKBOOK_EXERCISES } from '../seoul_workbook_exercises.js';
import { EXTRA_LESSON_VOCAB } from '../textbook_vocab_supplement.js';
import { SEOUL_K1_LECTURES } from '../seoul_k1_lectures.js';
import { speakKorean, startKoreanRecognition, gradeWritingAI } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML } from '../reading_analyzer.js';
import { PHONETIC_RULES, analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';

function mergeLessonVocab(baseVocab, lessonId) {
  const extra = EXTRA_LESSON_VOCAB[lessonId] || [];
  if (!extra.length) return baseVocab || [];
  const seen = new Set((baseVocab || []).map((v) => v.kr));
  return [...(baseVocab || []), ...extra.filter((v) => !seen.has(v.kr))];
}

let textbookTrack = 'tonghop'; // 'tonghop' | 'seoul'
let activeTab = '1';
let cultureIdx = 0;
let showBookPage = false; // Show textbook page / PDF alongside the 7 slides!
let bookPageMode = 'ebook'; // 'ebook' | 'pdf' | 'wbpdf'
let bookPageSize = 'md'; // 'sm' | 'md' | 'lg'
let localBookPdfUrls = {}; // { [bookKey]: blobUrl }

// 7-Slide Textbook Player state
let activeLessonId = null;
let currentSlide = 1; // 1..7
let vocabTyped = {};
let sentenceTyped = {};
let listeningAnswers = {};
let readingAnswers = {};
let showReadingVi = false;
let s5WritingText = '';
let s5WritingEval = null;
let s5WritingLoading = false;
let workbookTyped = {};
let wbMcqAnswers = {};
let wbDialogueTyped = {};
let wbTranslateTyped = {};
let workbookChecked = false;
let s1DrillChecked = false;
let s2DrillChecked = false;
let s3DrillChecked = false;
let speakingFeedback = '';
let s3SpeechEval = null;
let curMicTarget = null; // e.g. 'v-0', 'gex-0-1', 's2c-0', 's3-0-1', 's3-all', 'wbtr-0'
let curMicHandle = null;
let vocabSpeechEval = {}; // { [idx]: evalObj }
let grammarExSpeechEval = {}; // { ['gi-ei']: evalObj }
let copySpeechEval = {}; // { [idx]: evalObj }
let s3LineSpeechEval = {}; // { ['di-li']: evalObj }

function stopCurMic() {
  if (curMicHandle) {
    try { curMicHandle.stop(); } catch {}
    curMicHandle = null;
  }
  curMicTarget = null;
}

function toggleCurriculumMic({ tag, expectedKr, interimId, continuous = false, onEvaluated, container, ctx }) {
  if (curMicTarget === tag) {
    stopCurMic();
    renderCurriculum(container, ctx);
    return;
  }
  stopCurMic();
  curMicTarget = tag;
  renderCurriculum(container, ctx);
  let capturedUrl = null;
  let handled = false;
  curMicHandle = startKoreanRecognition({
    continuous,
    onInterim: (txt) => {
      const el = document.getElementById(interimId);
      if (el) el.textContent = `"${txt}"`;
    },
    onAudioReady: (url) => { capturedUrl = url; },
    onResult: (t, url) => {
      handled = true;
      const ev = evaluateReadingSpeech(expectedKr || t, t, url || capturedUrl);
      onEvaluated(t, ev);
    },
    onError: (m) => ctx.showToast(m, 'error'),
    onEnd: (url) => {
      if (!handled) {
        const ev = evaluateReadingSpeech(expectedKr, '', url || capturedUrl);
        onEvaluated('', ev);
      }
      curMicTarget = null;
      curMicHandle = null;
      renderCurriculum(container, ctx);
    }
  });
}

function getAllCombinedLessons() {
  return [...store.getAllLessons(), ...SEOUL_LESSON_LIST];
}

function getFullTextbookLesson(lesson) {
  if (SEOUL_FULL_TEXTBOOK[lesson.id]) {
    const base = SEOUL_FULL_TEXTBOOK[lesson.id];
    const wbExtra = SEOUL_WORKBOOK_EXERCISES[lesson.id];
    const mergedVocab = mergeLessonVocab(base.vocab, lesson.id);
    if (!wbExtra) return { ...base, vocab: mergedVocab };
    return {
      ...base,
      vocab: mergedVocab,
      unitLabel: wbExtra.unitLabel,
      subLessons: wbExtra.subLessons,
      wbPages: wbExtra.wbPages,
      sbPdf: wbExtra.sbPdf,
      wbPdf: wbExtra.wbPdf,
      wbVocabMCQ: wbExtra.wbVocabMCQ?.length ? wbExtra.wbVocabMCQ : (base.wbVocabMCQ || []),
      workbook: wbExtra.workbook?.length ? wbExtra.workbook : (base.workbook || []),
      wbDialogues: wbExtra.wbDialogues?.length ? wbExtra.wbDialogues : (base.wbDialogues || []),
      wbTranslate: wbExtra.wbTranslate?.length ? wbExtra.wbTranslate : (base.wbTranslate || [])
    };
  }
  if (FULL_TEXTBOOK_LESSONS[lesson.id]) {
    const base = FULL_TEXTBOOK_LESSONS[lesson.id];
    const mergedVocab = mergeLessonVocab(base.vocab, lesson.id);
    const autoMcq = (base.wbVocabMCQ && base.wbVocabMCQ.length)
      ? base.wbVocabMCQ
      : mergedVocab.slice(0, 3).map((v, i) => {
          const others = mergedVocab.filter((o) => o.kr !== v.kr).slice(i, i + 3);
          const opts = [v.vi, ...others.map((o) => o.vi)].slice(0, 4);
          return {
            q: `Nghĩa tiếng Việt đúng của từ "${v.kr}" là gì?`,
            options: opts,
            answer: 0,
            explain: `${v.kr} = ${v.vi}${v.hanViet ? ` (${v.hanViet})` : ''}.`
          };
        });
    return { ...base, vocab: mergedVocab, wbVocabMCQ: autoMcq };
  }
  const preset = TEXTBOOK_SLIDES[lesson.id];
  const allVocab = store.state.vocab;
  const lessonVocab = preset?.vocabIds
    ? preset.vocabIds.map((id) => allVocab.find((v) => v.id === id)).filter(Boolean)
    : allVocab.filter((v) => v.lessonId === lesson.id);
  const vList = lessonVocab.length ? lessonVocab : allVocab.slice(0, 6);
  const g = GRAMMAR_LIST.find((x) => x.id === preset?.grammarId) || GRAMMAR_LIST[0];

  return {
    lessonTitle: lesson.title,
    bookRef: `${lesson.source} + Bài tập thực hành`,
    vocab: vList.map((v) => ({
      kr: v.korean,
      vi: v.meaning,
      hanViet: v.hanja?.length ? v.hanja.map((h) => h.hanViet).join(' ') : '',
      cat: v.partOfSpeech || 'Từ vựng'
    })),
    grammars: [{ title: g.title, desc: g.subtitle + ' — ' + g.formula.join(' / '), examples: g.examples }],
    copySentences: preset?.copySentences || vList.flatMap((v) => (v.examples || []).slice(0, 1)).slice(0, 4),
    speakingDialogues: [{
      title: 'Hội thoại thực hành (말하기)',
      lines: preset?.warmupDialogue || [
        { speaker: 'A', kr: '안녕하세요? 오늘 한국어를 같이 공부할까요?', vi: 'Xin chào? Hôm nay chúng ta cùng học tiếng Hàn nhé?' },
        { speaker: 'B', kr: '네, 좋아요! 열심히 연습해 봅시다.', vi: 'Vâng, được đấy! Cùng chăm chỉ luyện tập nào.' }
      ]
    }],
    listeningExercises: [{
      title: 'Nghe 1 (듣기): Nghe câu mẫu của bài và chọn nghĩa đúng',
      audio: vList[0]?.examples?.[0]?.kr || '안녕하세요? 만나서 반갑습니다.',
      scriptVi: vList[0]?.examples?.[0]?.vi || 'Xin chào? Rất vui được gặp bạn.',
      q: 'Nội dung câu bạn vừa nghe là gì?',
      options: [vList[0]?.examples?.[0]?.vi || 'Xin chào? Rất vui được gặp bạn.', 'Tôi đang đi ngủ.', 'Trời hôm nay có tuyết.', 'Cái này giá 10.000 won.'],
      answer: 0,
      explain: `Audio đọc: "${vList[0]?.examples?.[0]?.kr || '안녕하세요? 만나서 반갑습니다.'}"`
    }],
    readingPassage: {
      kr: (preset?.copySentences || []).map((s) => s.kr).join(' ') || '저는 매일 한국어를 공부합니다. 단어를 외우고 문법을 연습합니다.',
      vi: (preset?.copySentences || []).map((s) => s.vi).join(' ') || 'Mỗi ngày tôi đều học tiếng Hàn. Tôi học thuộc từ vựng và luyện ngữ pháp.',
      questions: [{ q: 'Người viết học gì mỗi ngày?', options: ['Tiếng Hàn', 'Tiếng Pháp', 'Toán học', 'Âm nhạc'], answer: 0, explain: 'Đoạn văn nói về việc học tiếng Hàn theo chủ đề bài học.' }],
      writingTask: 'Luyện viết (쓰기): Viết 3 câu vận dụng từ vựng và ngữ pháp của bài này.'
    },
    workbook: preset?.workbookBlanks || [
      { type: 'fill', before: '저는 매일 ', after: ' 공부해요.', answer: vList[0]?.korean || '한국어', hint: `Điền từ: ${vList[0]?.meaning}`, explain: `Từ vựng bài học: ${vList[0]?.korean}.` },
      { type: 'fill', before: '도서관', after: ' 책을 읽어요.', answer: '에서', hint: 'Địa điểm hành động', explain: 'Đọc sách tại thư viện dùng 에서.' }
    ],
    culture: {
      title: 'Văn hoá Hàn Quốc (문화)',
      body: 'Khi học theo bộ Tiếng Hàn Tổng hợp kết hợp Seoul+ SNU, hãy luôn nghe audio trước, sau đó đọc to theo ngữ điệu và hoàn thành hết bài tập Workbook để nhớ chắc mặt chữ.'
    }
  };
}

export function renderCurriculum(container, ctx) {
  const allLessons = getAllCombinedLessons();
  if (activeLessonId) {
    const lesson = allLessons.find((l) => l.id === activeLessonId);
    if (lesson) {
      renderTextbook7SlidePlayer(container, lesson, ctx);
      return;
    }
    activeLessonId = null;
  }

  const dueCount = store.getDueSRSItems().length;
  const unresolvedErrors = store.state.errors.filter((e) => !e.resolved).length;
  const masteredCount = store.state.vocab.filter((v) => v.status === 'mastered').length;
  const bite = KCULTURE_BITES[cultureIdx % KCULTURE_BITES.length];

  const tabs = textbookTrack === 'seoul'
    ? [
        { id: 'starter', label: 'Khởi động (Hangul)' },
        { id: 'seoul-1a', label: 'Seoul 1A (Bài 1–8)' },
        { id: 'seoul-1b', label: 'Seoul 1B (Bài 9–16)' }
      ]
    : [
        { id: 'starter', label: 'Khởi động (Hangul)' },
        { id: '1', label: 'Quyển 1' },
        { id: '2', label: 'Quyển 2' },
        { id: '3-6', label: 'Quyển 3–6' },
        { id: 'external', label: 'Nguồn ngoài' }
      ];

  if (!tabs.some((t) => t.id === activeTab)) {
    activeTab = textbookTrack === 'seoul' ? 'seoul-1a' : '1';
  }

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Textbook Track Selector: Tiếng Hàn Tổng Hợp vs Giáo trình Seoul -->
      <div class="hn-card p-3.5 bg-[#fbfaf8] border-2 border-[#15535e]/30 flex flex-wrap items-center justify-between gap-3">
        <div class="space-y-0.5">
          <div class="text-[11px] font-extrabold text-[#15535e] uppercase tracking-wide">📚 Chọn bộ giáo trình bạn muốn học</div>
          <div class="text-xs text-[#607377]">Cả 2 bộ đều có đủ <strong>7 Slide học như sách giấy + Sách bài tập Workbook + Nghe/Nói/Chấm viết</strong>.</div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button data-track="tonghop" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition ${
            textbookTrack === 'tonghop' ? 'bg-[#15535e] text-white shadow-sm' : 'bg-white border border-[#e1ebea] text-[#172b30] hover:bg-[#f4f7f7]'
          }">📘 Tiếng Hàn Tổng hợp (Q1–6)</button>
          <button data-track="seoul" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition ${
            textbookTrack === 'seoul' ? 'bg-[#15535e] text-white shadow-sm' : 'bg-white border border-[#e1ebea] text-[#172b30] hover:bg-[#f4f7f7]'
          }">🏛️ Giáo trình Seoul (1A–1B · 16 bài)</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="hn-card p-4 lg:col-span-2 flex flex-col justify-between gap-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div class="text-xs font-semibold text-[#15535e] uppercase tracking-wide">
                ${textbookTrack === 'seoul' ? 'Giáo trình Seoul (서울대 한국어 1A–1B) · Chuẩn 7 phần + Workbook' : 'Trình bày chuẩn 7 phần sách Tiếng Hàn Tổng hợp + Workbook'}
              </div>
              <h2 class="text-lg font-extrabold text-[#172b30] mt-0.5">
                ${textbookTrack === 'seoul' ? 'Giáo trình Seoul (서울대 한국어 1A & 1B — Đủ 16 bài)' : 'Tiếng Hàn Tổng hợp (Quyển 1 → Quyển 6)'}
              </h2>
              <p class="text-xs text-[#607377] mt-1">Bấm <strong>"📖 Học theo Slide"</strong> để học đủ 7 mục như sách giấy (kèm 🔊 Nghe ở mọi mục): Từ vựng & Viết từ → Ngữ pháp & Viết câu → Nói → Nghe → Đọc & Viết → Workbook → Văn hoá.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${textbookTrack === 'seoul' ? `<button id="cur-go-seoul-k1" class="hn-btn-soft px-3 py-2 text-xs font-bold cursor-pointer">🎬 Video & Slide K1</button>` : ''}
              <button id="cur-srs-btn" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="layers" class="w-3.5 h-3.5"></i> Ôn tập SRS (${dueCount})
              </button>
              <button id="cur-import-btn" class="hn-btn-outline px-3 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i> Nhập bài ngoài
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

      <div class="flex flex-wrap gap-2">
        ${tabs.map((t) => `
          <button data-book-tab="${t.id}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition ${
            activeTab === t.id ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377] hover:text-[#172b30]'
          }">${t.label}</button>
        `).join('')}
      </div>

      <div id="curriculum-content"></div>
    </div>

    <div id="import-lesson-modal" class="hidden fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl border border-[#e1ebea] p-5 space-y-3 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm text-[#172b30]">+ Nhập bài học nguồn ngoài</h3>
          <button id="close-import-lesson" class="p-1 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <input id="ext-title" type="text" placeholder="Tên bài (VD: Seoul 1B - Bài 13 Quần áo)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <input id="ext-source" type="text" placeholder="Nguồn (VD: Giáo trình Seoul 1B)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <textarea id="ext-topics" rows="3" placeholder="Các mục chính (mỗi dòng 1 mục)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl"></textarea>
        <button id="save-ext-lesson" class="w-full hn-btn-primary py-2.5 text-sm cursor-pointer">Lưu vào Nguồn ngoài</button>
      </div>
    </div>
  `;

  const contentEl = document.getElementById('curriculum-content');
  if (activeTab === 'starter') renderStarterTab(contentEl);
  else {
    const filtered = allLessons.filter((l) => (activeTab === '3-6' ? ['3', '4', '5', '6'].includes(l.book) : l.book === activeTab));
    renderLessonsGrid(contentEl, filtered, ctx);
  }

  container.querySelectorAll('[data-track]').forEach((b) =>
    b.addEventListener('click', () => {
      textbookTrack = b.dataset.track;
      activeTab = textbookTrack === 'seoul' ? 'seoul-1a' : '1';
      renderCurriculum(container, ctx);
      ctx.scrollToWorkspace?.('curriculum-content');
    })
  );
  document.getElementById('cur-go-seoul-k1')?.addEventListener('click', () => ctx.navigate('seoul_k1'));
  document.getElementById('cur-srs-btn')?.addEventListener('click', ctx.openSRSModal);
  document.getElementById('cur-go-errors')?.addEventListener('click', () => ctx.navigate('notes'));
  document.getElementById('next-culture-btn')?.addEventListener('click', () => { cultureIdx += 1; renderCurriculum(container, ctx); });
  container.querySelectorAll('[data-book-tab]').forEach((b) =>
    b.addEventListener('click', () => {
      activeTab = b.dataset.bookTab;
      renderCurriculum(container, ctx);
      ctx.scrollToWorkspace?.('curriculum-content');
    })
  );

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
    textbookTrack = 'tonghop';
    activeTab = 'external';
    ctx.showToast('Đã thêm bài học vào Nguồn ngoài!', 'success');
    renderCurriculum(container, ctx);
  });
}

function toDrivePdfEmbed(raw) {
  const s = (raw || '').trim();
  if (!s) return '';
  const m = s.match(/\/d\/([A-Za-z0-9_-]+)/);
  if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return s;
}

function renderBookPagePanelHTML(lesson, data) {
  const bookKey = lesson.book || lesson.id;
  const savedMap = store.state.settings.textbookPdfs || {};
  const customRaw = savedMap[lesson.id] || savedMap[bookKey] || '';
  const isSeoul1A = lesson.book === 'seoul-1a' || lesson.id?.startsWith('seoul-1a');
  const isSeoul1B = lesson.book === 'seoul-1b' || lesson.id?.startsWith('seoul-1b');
  const defaultSbPdf = data.sbPdf || (isSeoul1A ? SEOUL_OFFICIAL_PDFS.sb1a : isSeoul1B ? SEOUL_OFFICIAL_PDFS.sb1b : '');
  const defaultWbPdf = data.wbPdf || (isSeoul1A ? SEOUL_OFFICIAL_PDFS.wb1a : isSeoul1B ? SEOUL_OFFICIAL_PDFS.wb1b : '');
  const localPdf = localBookPdfUrls[lesson.id] || localBookPdfUrls[bookKey] || '';
  const activeSbEmbed = localPdf || (customRaw ? toDrivePdfEmbed(customRaw) : defaultSbPdf);
  const activeWbEmbed = defaultWbPdf || activeSbEmbed;
  const frameH = bookPageSize === 'sm' ? 'h-[280px]' : bookPageSize === 'md' ? 'h-[400px] sm:h-[460px]' : 'h-[580px]';

  return `
    <div class="hn-card p-4 border-2 border-[#15535e]/40 bg-[#fdfbf7] space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#e8dfd1]">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs font-extrabold text-[#15535e]">📖 Trang sách — ${data.bookRef}</span>
          <div class="inline-flex flex-wrap rounded-lg border border-[#e1ebea] bg-white overflow-hidden text-[11px]">
            <button data-bp-mode="ebook" class="px-2.5 py-1 font-bold cursor-pointer ${bookPageMode === 'ebook' ? 'bg-[#15535e] text-white' : 'text-[#607377]'}">📄 Sách điện tử</button>
            <button data-bp-mode="pdf" class="px-2.5 py-1 font-bold cursor-pointer ${bookPageMode === 'pdf' ? 'bg-[#15535e] text-white' : 'text-[#607377]'}">📖 PDF Giáo trình ${activeSbEmbed ? '✓' : ''}</button>
            ${defaultWbPdf ? `<button data-bp-mode="wbpdf" class="px-2.5 py-1 font-bold cursor-pointer ${bookPageMode === 'wbpdf' ? 'bg-[#a43d5d] text-white' : 'text-[#607377]'}">📘 PDF Sách bài tập ✓</button>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-1.5 text-[11px]">
          <div class="inline-flex rounded-lg border border-[#e1ebea] bg-white overflow-hidden">
            ${[{ id: 'sm', label: 'Nhỏ' }, { id: 'md', label: 'Vừa' }, { id: 'lg', label: 'To' }].map((sz) => `
              <button data-bp-size="${sz.id}" class="px-2 py-1 font-bold cursor-pointer ${bookPageSize === sz.id ? 'bg-[#15535e] text-white' : 'text-[#607377]'}">${sz.label}</button>
            `).join('')}
          </div>
          <button id="tb-close-book" class="hn-btn-outline px-2 py-1 text-[11px] cursor-pointer">✕ Ẩn sách</button>
        </div>
      </div>

      ${data.subLessons?.length || data.wbPages ? `
        <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#f4f7f7] border border-[#e1ebea] text-[11px]">
          <div class="text-[#172b30] kr"><strong>Mục lục sách:</strong> ${(data.subLessons || []).join(' · ')}</div>
          ${data.wbPages ? `<span class="font-bold text-[#a43d5d]">📍 ${data.wbPages}</span>` : ''}
        </div>
      ` : ''}

      ${bookPageMode === 'ebook' ? `
        <div class="${frameH} overflow-y-auto pr-1 space-y-3 rounded-xl bg-[#fffef9] border border-[#e8dfd1] p-4 shadow-inner">
          <div class="flex items-center justify-between border-b border-[#e8dfd1] pb-2">
            <div class="font-extrabold text-sm sm:text-base text-[#172b30]">${data.lessonTitle}</div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-amber">Chạm bất kỳ từ tiếng Hàn để tra</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="space-y-1.5">
              <div class="font-extrabold text-[#15535e] uppercase">1. 어휘 (Từ vựng trong bài)</div>
              <div class="grid grid-cols-2 gap-1.5">
                ${(data.vocab || []).map((v) => `
                  <div class="p-1.5 rounded-lg bg-[#f9f6ef] border border-[#ece4d6]">
                    <div class="kr font-bold text-[#172b30]">${makeInteractiveKorean(v.kr)}</div>
                    <div class="text-[11px] text-[#607377]">${v.vi}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="space-y-2">
              <div class="font-extrabold text-[#15535e] uppercase">2. 문법 (Ngữ pháp trọng tâm)</div>
              ${(data.grammars || []).map((g) => `
                <div class="p-2 rounded-lg bg-[#f9f6ef] border border-[#ece4d6] space-y-1">
                  <div class="font-extrabold kr text-[#15535e]">${g.title}</div>
                  <div class="text-[11px] text-[#2b1d23]">${g.desc}</div>
                  ${(g.examples || []).map((ex) => `
                    <div class="text-[11px] kr text-[#172b30]">• ${makeInteractiveKorean(ex.kr)} <span class="text-[#607377]">(${ex.vi})</span></div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          </div>

          ${(data.speakingDialogues || []).length ? `
            <div class="space-y-1.5 pt-2 border-t border-[#e8dfd1] text-xs">
              <div class="font-extrabold text-[#15535e] uppercase">3. 대화 (Hội thoại trong sách)</div>
              ${data.speakingDialogues.map((d) => `
                <div class="p-2.5 rounded-lg bg-[#f4f7f7] border border-[#e1ebea] space-y-1">
                  <div class="font-bold text-[#172b30]">${d.title}</div>
                  ${d.lines.map((ln) => `
                    <div class="kr text-[#172b30]"><strong>${ln.speaker}:</strong> ${makeInteractiveKorean(ln.kr)} <span class="text-[#607377] text-[11px]">— ${ln.vi}</span></div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${data.readingPassage ? `
            <div class="space-y-1 pt-2 border-t border-[#e8dfd1] text-xs">
              <div class="font-extrabold text-[#15535e] uppercase">4. 읽기 (Bài đọc trong sách)</div>
              <div class="p-2.5 rounded-lg bg-[#f9f6ef] border border-[#ece4d6] kr text-sm font-semibold leading-relaxed text-[#172b30]">${makeInteractiveKorean(data.readingPassage.kr)}</div>
              <div class="text-[11px] text-[#607377]">🇻🇳 ${data.readingPassage.vi}</div>
            </div>
          ` : ''}
        </div>
      ` : `
        <div class="space-y-2.5">
          ${(bookPageMode === 'wbpdf' ? activeWbEmbed : activeSbEmbed) ? `
            <div class="${frameH} rounded-xl overflow-hidden border border-[#e1ebea] bg-white">
              <iframe src="${bookPageMode === 'wbpdf' ? activeWbEmbed : activeSbEmbed}" class="w-full h-full" allow="autoplay"></iframe>
            </div>
          ` : `
            <div class="p-4 rounded-xl bg-white border border-dashed border-[#c7d7d9] text-center text-xs text-[#607377] space-y-1.5">
              <div class="font-bold text-[#172b30]">Bộ sách Tiếng Hàn Tổng hợp đang dùng chế độ Sách điện tử tích hợp sẵn</div>
              <div>Bạn có thể chuyển sang tab <strong>📄 Sách điện tử</strong> ở trên để xem ngay toàn bộ bài học, hoặc mở file <code>.pdf</code> của riêng bạn bên dưới nếu muốn.</div>
            </div>
          `}
          <details class="text-xs text-[#607377]">
            <summary class="cursor-pointer font-semibold text-[#15535e]">⚙️ Tuỳ chọn: Mở file PDF khác từ máy hoặc Drive</summary>
            <div class="flex flex-wrap items-center gap-2 mt-2">
              <input id="tb-pdf-url" type="text" value="${customRaw}" placeholder="Dán link Google Drive PDF khác (tuỳ chọn)..." class="flex-1 min-w-[180px] px-3 py-1.5 border border-[#e1ebea] rounded-xl bg-white" />
              <button id="tb-save-pdf-url" class="hn-btn-primary px-3 py-1.5 cursor-pointer">Lưu</button>
              <label class="hn-btn-outline px-3 py-1.5 cursor-pointer">
                📁 Mở PDF từ máy
                <input id="tb-local-pdf" type="file" accept="application/pdf" class="hidden" />
              </label>
            </div>
          </details>
        </div>
      `}
    </div>
  `;
}

// ===== 7-SLIDE FULL TEXTBOOK + WORKBOOK PLAYER =====
function renderTextbook7SlidePlayer(container, lesson, ctx) {
  const data = getFullTextbookLesson(lesson);
  const slides = [
    { num: 1, label: '1. Từ vựng' },
    { num: 2, label: '2. Ngữ pháp' },
    { num: 3, label: '3. Luyện nói' },
    { num: 4, label: '4. Luyện nghe' },
    { num: 5, label: '5. Đọc & Viết' },
    { num: 6, label: '6. Workbook' },
    { num: 7, label: '7. Văn hoá' }
  ];

  container.innerHTML = `
    <div class="space-y-4">
      <div class="hn-card p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <button id="tb-back" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">← Quay lại Giáo trình</button>
          <div class="flex flex-wrap items-center gap-1.5">
            <button id="tb-toggle-book" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${showBookPage ? 'bg-[#15535e] text-white' : 'hn-btn-soft'}">
              📖 ${showBookPage ? 'Đang mở trang sách' : 'Hiện trang sách song song'}
            </button>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${data.bookRef}</span>
            <span class="text-xs font-bold text-[#15535e]">Phần ${currentSlide} / 7</span>
          </div>
        </div>
        <div>
          <h2 class="text-lg sm:text-xl font-extrabold text-[#172b30]">${data.lessonTitle}</h2>
          <div class="w-full h-2 rounded-full bg-[#f4f7f7] mt-2 overflow-hidden border border-[#e1ebea]">
            <div class="h-full bg-[#15535e] transition-all duration-300" style="width:${Math.round((currentSlide / 7) * 100)}%"></div>
          </div>
        </div>
        <div class="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
          ${slides.map((s) => `
            <button data-tb-slide="${s.num}" class="py-1.5 px-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition ${
              currentSlide === s.num ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377] hover:text-[#172b30]'
            }">${s.label}</button>
          `).join('')}
        </div>
      </div>

      ${showBookPage ? renderBookPagePanelHTML(lesson, data) : ''}

      <div class="hn-card p-5 space-y-4" id="tb-slide-canvas"></div>

      <div class="flex items-center justify-between">
        <button id="tb-prev" class="hn-btn-outline px-4 py-2.5 text-xs sm:text-sm cursor-pointer ${currentSlide === 1 ? 'opacity-40 pointer-events-none' : ''}">← Phần trước</button>
        <button id="tb-next" class="hn-btn-primary px-5 py-2.5 text-xs sm:text-sm cursor-pointer ${currentSlide === 7 ? 'hidden' : ''}">Phần tiếp theo →</button>
      </div>
    </div>
  `;

  const canvas = document.getElementById('tb-slide-canvas');
  if (currentSlide === 1) renderS1Vocab(canvas, data, container, ctx);
  else if (currentSlide === 2) renderS2GrammarCopy(canvas, data, container, ctx);
  else if (currentSlide === 3) renderS3Speaking(canvas, data, container, ctx);
  else if (currentSlide === 4) renderS4Listening(canvas, data, container, ctx);
  else if (currentSlide === 5) renderS5ReadWrite(canvas, data, container, ctx);
  else if (currentSlide === 6) renderS6Workbook(canvas, lesson, data, container, ctx);
  else renderS7CultureFinish(canvas, lesson, data, ctx);

  document.getElementById('tb-back')?.addEventListener('click', () => { stopCurMic(); activeLessonId = null; renderCurriculum(container, ctx); });
  document.getElementById('tb-toggle-book')?.addEventListener('click', () => { showBookPage = !showBookPage; renderCurriculum(container, ctx); });
  document.getElementById('tb-close-book')?.addEventListener('click', () => { showBookPage = false; renderCurriculum(container, ctx); });
  container.querySelectorAll('[data-bp-mode]').forEach((b) =>
    b.addEventListener('click', () => { bookPageMode = b.dataset.bpMode; renderCurriculum(container, ctx); })
  );
  container.querySelectorAll('[data-bp-size]').forEach((b) =>
    b.addEventListener('click', () => { bookPageSize = b.dataset.bpSize; renderCurriculum(container, ctx); })
  );
  document.getElementById('tb-save-pdf-url')?.addEventListener('click', () => {
    const val = document.getElementById('tb-pdf-url')?.value.trim() || '';
    const map = { ...(store.state.settings.textbookPdfs || {}) };
    const bookKey = lesson.book || lesson.id;
    if (val) map[bookKey] = val;
    else delete map[bookKey];
    store.updateSettings({ textbookPdfs: map });
    ctx.showToast(val ? 'Đã lưu link PDF sách gốc cho bộ sách này!' : 'Đã xoá link PDF.', 'success');
    renderCurriculum(container, ctx);
  });
  document.getElementById('tb-local-pdf')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const bookKey = lesson.book || lesson.id;
    localBookPdfUrls[bookKey] = URL.createObjectURL(file);
    bookPageMode = 'pdf';
    ctx.showToast(`Đã mở file PDF "${file.name}"!`, 'success');
    renderCurriculum(container, ctx);
  });
  container.querySelectorAll('[data-tb-slide]').forEach((b) =>
    b.addEventListener('click', () => { stopCurMic(); currentSlide = Number(b.dataset.tbSlide); renderCurriculum(container, ctx); })
  );
  document.getElementById('tb-prev')?.addEventListener('click', () => { if (currentSlide > 1) { stopCurMic(); currentSlide -= 1; renderCurriculum(container, ctx); } });
  document.getElementById('tb-next')?.addEventListener('click', () => { if (currentSlide < 7) { stopCurMic(); currentSlide += 1; renderCurriculum(container, ctx); } });
  lucide.createIcons();
}

function renderS1Vocab(el, data, container, ctx) {
  const isWordDone = (v, i) => (vocabTyped[i] || '').trim() === v.kr || (vocabSpeechEval[i]?.score || 0) >= 70;
  const done = data.vocab.filter((v, i) => isWordDone(v, i)).length;
  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">Phần 1 · Từ vựng cơ bản (기본 어휘)</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Nghe phát âm, Gõ viết hoặc 🎤 Đọc to (${data.vocab.length} từ)</h3>
        </div>
        <div class="flex gap-2">
          <button id="s1-listen-all" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">🔊 Nghe toàn bộ từ mới</button>
          <span class="text-xs font-bold px-3 py-1.5 rounded-full ${done === data.vocab.length ? 'badge-sage' : 'badge-amber'}">Đã luyện chuẩn: ${done}/${data.vocab.length}</span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${data.vocab.map((v, i) => {
          const ph = analyzePhonetics(v.kr);
          const img = VOCAB_IMAGES[v.kr] || '';
          const typed = vocabTyped[i] || '';
          const ev = vocabSpeechEval[i];
          const ok = isWordDone(v, i);
          const tag = `v-${i}`;
          const isMic = curMicTarget === tag;
          return `
            <div class="p-3.5 rounded-2xl border ${ok ? 'border-[#4c6b22] bg-[#f7ffe0]/60' : 'border-[#e1ebea] bg-white'} space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  ${img ? `<img src="${img}" alt="${v.vi}" class="w-12 h-12 rounded-xl object-cover border border-[#e1ebea] shrink-0" />` : ''}
                  <div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-lg font-extrabold kr text-[#172b30]">${v.kr}</span>
                      <span class="text-xs kr text-[#15535e] font-semibold">[${ph.phonetic}]</span>
                    </div>
                    <div class="text-xs font-bold text-[#172b30]">${v.vi} ${v.hanViet ? `<span class="text-[#607377] font-normal">(${v.hanViet})</span>` : ''}</div>
                  </div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <button data-v-spk="${v.kr}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe phát âm">🔊</button>
                  <button data-v-mic="${i}" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${isMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-soft'}" title="Bấm mic đọc thay vì viết">${isMic ? '⏹ Dừng' : '🎤 Đọc'}</button>
                </div>
              </div>
              <input data-v-inp="${i}" type="text" value="${typed}" placeholder="Gõ lại hoặc bấm 🎤 Đọc: ${v.kr}" class="w-full px-3 py-1.5 text-sm kr border rounded-xl focus:outline-none ${ok ? 'border-[#4c6b22] font-bold text-[#4c6b22]' : 'border-[#e1ebea] focus:border-[#15535e]'}" />
              ${isMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe bạn đọc "${v.kr}"... <span id="cur-v-interim-${i}" class="kr text-[#2b1d23]"></span></div>` : ''}
              ${ev ? renderSpeechEvalCardHTML(ev, { compact: true }) : ''}
            </div>
          `;
        }).join('')}
      </div>

      ${(data.wbVocabMCQ || []).length ? `
        <div class="pt-4 border-t border-[#e1ebea] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-amber">📝 Bài tập Sách bài tập (Workbook) · Từ vựng</span>
              <div class="text-xs text-[#607377] mt-1">Làm nhanh ${data.wbVocabMCQ.length} câu trích từ Sách bài tập ngay sau khi học từ vựng ${data.wbPages ? `(${data.wbPages})` : ''}</div>
            </div>
            <button id="s1-wb-check" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">${s1DrillChecked ? '✓ Đã chấm' : 'Chấm bài tập Từ vựng'}</button>
          </div>
          <div class="space-y-2.5">
            ${data.wbVocabMCQ.map((m, idx) => `
              <div class="p-3 rounded-xl border border-[#e1ebea] bg-[#fbfaf8] space-y-2">
                <div class="font-bold text-xs sm:text-sm text-[#172b30]">${idx + 1}. ${m.q}</div>
                <div class="grid grid-cols-2 gap-2">
                  ${m.options.map((opt, oi) => {
                    const picked = wbMcqAnswers[idx] === oi;
                    let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-white border-[#e1ebea]';
                    if (s1DrillChecked || workbookChecked) {
                      if (oi === m.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                      else if (picked) cls = 'bg-[#fde8ee] border-[#a43d5d] text-[#a43d5d]';
                    }
                    return `<button data-s1-wbmcq="${idx}:${oi}" class="p-2 rounded-lg border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                  }).join('')}
                </div>
                ${(s1DrillChecked || workbookChecked) ? `<div class="text-xs text-[#607377]">💡 ${m.explain}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
  document.getElementById('s1-listen-all')?.addEventListener('click', () => speakKorean(data.vocab.map((v) => v.kr).join(', '), 0.85));
  el.querySelectorAll('[data-v-spk]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.vSpk, 0.88)));
  el.querySelectorAll('[data-speak-word]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78)));
  el.querySelectorAll('[data-v-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.vMic);
      const v = data.vocab[idx];
      if (!v) return;
      toggleCurriculumMic({
        tag: `v-${idx}`,
        expectedKr: v.kr,
        interimId: `cur-v-interim-${idx}`,
        continuous: false,
        onEvaluated: (t, ev) => {
          vocabSpeechEval[idx] = ev;
          if (t && (!vocabTyped[idx] || ev.score >= 70)) vocabTyped[idx] = ev.score >= 70 ? v.kr : t;
          if (ev.score >= 70) ctx.showToast(`✓ Phát âm "${v.kr}" đạt ${ev.score}%!`, 'success');
        },
        container,
        ctx
      });
    })
  );
  el.querySelectorAll('[data-v-inp]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      const idx = Number(inp.dataset.vInp);
      vocabTyped[idx] = e.target.value;
      if (e.target.value.trim() === data.vocab[idx].kr) {
        ctx.showToast(`✓ Đã gõ chuẩn "${data.vocab[idx].kr}"!`, 'success');
        renderCurriculum(container, ctx);
      }
    })
  );
  el.querySelectorAll('[data-s1-wbmcq]').forEach((b) =>
    b.addEventListener('click', () => {
      const [i, oi] = b.dataset.s1Wbmcq.split(':').map(Number);
      wbMcqAnswers[i] = oi;
      renderCurriculum(container, ctx);
    })
  );
  document.getElementById('s1-wb-check')?.addEventListener('click', () => {
    s1DrillChecked = true;
    const okCnt = (data.wbVocabMCQ || []).filter((m, i) => wbMcqAnswers[i] === m.answer).length;
    ctx.showToast(`Bài tập Từ vựng: Đúng ${okCnt}/${(data.wbVocabMCQ || []).length} câu!`, okCnt === (data.wbVocabMCQ || []).length ? 'success' : 'info');
    renderCurriculum(container, ctx);
  });
}

function renderS2GrammarCopy(el, data, container, ctx) {
  const norm = (s) => (s || '').trim().replace(/\s+/g, ' ');
  el.innerHTML = `
    <div class="space-y-5">
      <div class="space-y-3">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">Phần 2 · Ngữ pháp cơ bản (기본 문법)</span>
        ${data.grammars.map((g, gi) => `
          <div class="p-4 rounded-2xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2">
            <div class="font-extrabold text-base kr text-[#15535e]">${g.title}</div>
            <p class="text-xs text-[#607377]">${g.desc}</p>
            <div class="space-y-2 pt-1">
              ${g.examples.map((ex, ei) => {
                const key = `${gi}-${ei}`;
                const tag = `gex-${key}`;
                const isMic = curMicTarget === tag;
                const ev = grammarExSpeechEval[key];
                return `
                  <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] space-y-2">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <div class="kr text-sm font-bold text-[#172b30]">${makeInteractiveKorean(ex.kr)} <span class="text-xs font-normal text-[#15535e]">[${analyzePhonetics(ex.kr).phonetic}]</span></div>
                        <div class="text-xs text-[#607377]">${ex.vi}</div>
                      </div>
                      <div class="flex items-center gap-1 shrink-0">
                        <button data-gex-spk="${ex.kr}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe câu mẫu">🔊</button>
                        <button data-gex-mic="${key}" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${isMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-soft'}" title="Đọc thử câu ví dụ">${isMic ? '⏹ Dừng' : '🎤 Nói'}</button>
                      </div>
                    </div>
                    ${isMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe câu ví dụ... <span id="cur-gex-interim-${key}" class="kr text-[#2b1d23]"></span></div>` : ''}
                    ${ev ? renderSpeechEvalCardHTML(ev, { compact: true }) : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="space-y-2.5 pt-3 border-t border-[#e1ebea]">
        <div class="font-extrabold text-sm text-[#172b30]">✍️ Hoặc 🎤 Luyện câu ví dụ chuẩn (Gõ phím hoặc Bấm mic nói thay vì viết)</div>
        ${data.copySentences.map((s, idx) => {
          const val = sentenceTyped[idx] || '';
          const ev = copySpeechEval[idx];
          const ok = norm(val) === norm(s.kr) || (ev?.score || 0) >= 75;
          const tag = `s2c-${idx}`;
          const isMic = curMicTarget === tag;
          return `
            <div class="p-3.5 rounded-xl border ${ok ? 'border-[#4c6b22] bg-[#f7ffe0]/50' : 'border-[#e1ebea] bg-white'} space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="kr text-sm font-bold text-[#172b30]">${s.kr}</div>
                  <div class="text-xs text-[#607377]">${s.vi}</div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <button data-gex-spk="${s.kr}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe câu mẫu">🔊</button>
                  <button data-s2c-mic="${idx}" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${isMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-primary'}" title="Bấm mic nói thay vì viết">${isMic ? '⏹ Dừng & Chấm' : '🎤 Nói câu này'}</button>
                </div>
              </div>
              <input data-s2-copy="${idx}" type="text" value="${val}" placeholder="Gõ lại hoặc bấm 🎤 Nói câu này thay vì viết..." class="w-full px-3 py-1.5 text-sm kr border rounded-xl ${ok ? 'border-[#4c6b22] font-bold text-[#4c6b22]' : 'border-[#e1ebea]'}" />
              ${isMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe bạn nói câu này... <span id="cur-s2c-interim-${idx}" class="kr text-[#2b1d23]"></span></div>` : ''}
              ${ev ? renderSpeechEvalCardHTML(ev, { compact: true }) : ''}
            </div>
          `;
        }).join('')}
      </div>

      ${(data.workbook || []).length ? `
        <div class="pt-4 border-t border-[#e1ebea] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-amber">📝 Bài tập Sách bài tập (Workbook) · Ngữ pháp (${data.workbook.length} câu)</span>
              <div class="text-xs text-[#607377] mt-1">Áp dụng ngữ pháp vừa học ngay bằng bài điền tiểu từ & chia đuôi từ Sách bài tập ${data.wbPages ? `(${data.wbPages})` : ''}</div>
            </div>
            <div class="flex items-center gap-1.5">
              <button id="s2-open-kb" class="hn-btn-soft px-2.5 py-1.5 text-xs cursor-pointer">⌨️ Bàn phím Hàn</button>
              <button id="s2-wb-check" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">${s2DrillChecked ? '✓ Đã chấm' : 'Chấm bài tập Ngữ pháp'}</button>
            </div>
          </div>
          <div class="space-y-2">
            ${data.workbook.map((b, idx) => {
              const val = workbookTyped[idx] || '';
              const ok = val.trim() === b.answer;
              const checked = s2DrillChecked || workbookChecked;
              return `
                <div class="p-3 rounded-xl border border-[#e1ebea] bg-[#fbfaf8] space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="text-sm kr font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                      <span>${idx + 1}. ${b.before}</span>
                      <input data-s2-wbinp="${idx}" type="text" value="${val}" placeholder="..." class="w-28 px-2 py-1 text-center text-sm kr border-2 rounded-lg focus:outline-none ${
                        checked
                          ? (ok ? 'border-[#4c6b22] bg-[#f7ffe0] text-[#4c6b22]' : 'border-[#a43d5d] bg-[#fde8ee] text-[#a43d5d]')
                          : 'border-[#15535e] bg-white'
                      }" />
                      <span>${b.after}</span>
                    </div>
                    <button data-gex-spk="${b.before}${b.answer}${b.after}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe câu chuẩn">🔊</button>
                  </div>
                  <div class="text-xs text-[#607377]">💡 Gợi ý: ${b.hint}</div>
                  ${checked ? `<div class="text-xs p-2 rounded-lg ${ok ? 'badge-sage' : 'badge-rose'}">${ok ? '✓ Chính xác!' : `✗ Đáp án: <strong class="kr">${b.answer}</strong>.`} ${b.explain}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
  el.querySelectorAll('[data-gex-spk]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.gexSpk, 0.88)));
  el.querySelectorAll('[data-speak-word]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78)));
  el.querySelectorAll('[data-gex-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.dataset.gexMic;
      const [gi, ei] = key.split('-').map(Number);
      const ex = data.grammars?.[gi]?.examples?.[ei];
      if (!ex) return;
      toggleCurriculumMic({
        tag: `gex-${key}`,
        expectedKr: ex.kr,
        interimId: `cur-gex-interim-${key}`,
        continuous: false,
        onEvaluated: (_t, ev) => {
          grammarExSpeechEval[key] = ev;
        },
        container,
        ctx
      });
    })
  );
  el.querySelectorAll('[data-s2c-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.s2cMic);
      const s = data.copySentences[idx];
      if (!s) return;
      toggleCurriculumMic({
        tag: `s2c-${idx}`,
        expectedKr: s.kr,
        interimId: `cur-s2c-interim-${idx}`,
        continuous: false,
        onEvaluated: (t, ev) => {
          copySpeechEval[idx] = ev;
          if (t) sentenceTyped[idx] = t;
          if (ev.score >= 75) ctx.showToast(`✓ Đọc chuẩn câu ngữ pháp (${ev.score}%)!`, 'success');
        },
        container,
        ctx
      });
    })
  );
  el.querySelectorAll('[data-s2-copy]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      const idx = Number(inp.dataset.s2Copy);
      sentenceTyped[idx] = e.target.value;
      if (norm(e.target.value) === norm(data.copySentences[idx].kr)) {
        ctx.showToast('✓ Chép câu chuẩn xác!', 'success');
        renderCurriculum(container, ctx);
      }
    })
  );
  el.querySelectorAll('[data-s2-wbinp]').forEach((inp) =>
    inp.addEventListener('input', (e) => { workbookTyped[Number(inp.dataset.s2Wbinp)] = e.target.value; })
  );
  document.getElementById('s2-open-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard(true));
  document.getElementById('s2-wb-check')?.addEventListener('click', () => {
    s2DrillChecked = true;
    const okCnt = (data.workbook || []).filter((b, i) => (workbookTyped[i] || '').trim() === b.answer).length;
    ctx.showToast(`Bài tập Ngữ pháp: Đúng ${okCnt}/${(data.workbook || []).length} câu!`, okCnt === (data.workbook || []).length ? 'success' : 'info');
    renderCurriculum(container, ctx);
  });
}

function renderS3Speaking(el, data, container, ctx) {
  const fullDlgKr = (data.speakingDialogues?.[0]?.lines || []).map((l) => l.kr).join(' ');
  const totalLines = (data.speakingDialogues || []).reduce((acc, d) => acc + (d.lines?.length || 0), 0);
  const doneLines = Object.values(s3LineSpeechEval).filter((ev) => (ev?.score || 0) >= 60).length;
  const isAllMic = curMicTarget === 's3-all';

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">Phần 3 · Luyện nói (말하기)</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Nghe & Bấm mic chấm phát âm từng câu (${doneLines}/${totalLines} câu đạt)</h3>
        </div>
        <button id="s3-mic-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${isAllMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-primary'}">
          ${isAllMic ? '⏹ Dừng & Chấm cả đoạn' : '🎤 Chấm cả hội thoại'}
        </button>
      </div>
      ${isAllMic ? `<div class="p-3 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a43d5d] font-semibold">🎙️ Đang nghe cả hội thoại... <span id="s3-live-interim" class="kr text-[#2b1d23]">(Đọc các câu hội thoại rồi bấm ⏹ Dừng)</span></div>` : ''}
      ${s3SpeechEval ? renderSpeechEvalCardHTML(s3SpeechEval, { compact: true }) : (speakingFeedback ? `<div class="p-3 rounded-xl badge-sage text-xs">🎤 Máy nghe được bạn nói: <strong class="kr">${speakingFeedback}</strong></div>` : '')}
      ${data.speakingDialogues.map((d, di) => `
        <div class="p-4 rounded-2xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-sm text-[#15535e]">${d.title}</span>
            <button data-sp-all="${di}" class="hn-btn-soft px-3 py-1 text-xs cursor-pointer">🔊 Nghe cả hội thoại</button>
          </div>
          ${d.lines.map((l, li) => {
            const key = `${di}-${li}`;
            const tag = `s3-${key}`;
            const isLineMic = curMicTarget === tag;
            const ev = s3LineSpeechEval[key];
            const passed = (ev?.score || 0) >= 60;
            return `
              <div class="p-3 rounded-xl bg-white border ${passed ? 'border-[#4c6b22] bg-[#f7ffe0]/40' : 'border-[#e1ebea]'} space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-full badge-teal">${l.speaker}</span>
                      ${ev ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${passed ? 'badge-sage' : 'badge-amber'}">${ev.score}%</span>` : ''}
                    </div>
                    <div class="kr text-sm font-bold text-[#172b30] mt-1">${makeInteractiveKorean(l.kr)}</div>
                    <div class="kr text-xs text-[#15535e]">[${analyzePhonetics(l.kr).phonetic}]</div>
                    <div class="text-xs text-[#607377]">${l.vi}</div>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button data-sp-line="${l.kr}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe câu mẫu">🔊</button>
                    <button data-sp-line-mic="${key}" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${isLineMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-primary'}" title="Bấm mic nói & chấm từng câu">${isLineMic ? '⏹ Dừng & Chấm' : '🎤 Nói câu này'}</button>
                  </div>
                </div>
                ${isLineMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe câu của ${l.speaker}... <span id="s3-line-interim-${key}" class="kr text-[#2b1d23]"></span></div>` : ''}
                ${ev ? renderSpeechEvalCardHTML(ev, { compact: true }) : ''}
              </div>
            `;
          }).join('')}
        </div>
      `).join('')}

      ${(data.wbDialogues || []).length ? `
        <div class="pt-4 border-t border-[#e1ebea] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-amber">📝 Bài tập Sách bài tập (Workbook) · Hoàn thành hội thoại (${data.wbDialogues.length} đoạn)</span>
              <div class="text-xs text-[#607377] mt-1">Hoàn thành nhanh hội thoại từ Sách bài tập ngay sau khi luyện nói ${data.wbPages ? `(${data.wbPages})` : ''}</div>
            </div>
            <button id="s3-wb-check" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">${s3DrillChecked ? '✓ Đã chấm' : 'Chấm hội thoại'}</button>
          </div>
          <div class="space-y-2">
            ${data.wbDialogues.map((d, idx) => {
              const val = wbDialogueTyped[idx] || '';
              const ok = val.trim() === d.answer;
              const checked = s3DrillChecked || workbookChecked;
              return `
                <div class="p-3 rounded-xl border border-[#e1ebea] bg-[#fbfaf8] space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <div class="kr text-sm font-semibold text-[#607377]">${d.a}</div>
                    <button data-sp-line="${d.a.replace(/^A:\s*/, '')}" class="hn-btn-outline px-2 py-0.5 text-xs cursor-pointer">🔊</button>
                  </div>
                  <div class="kr text-sm font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                    <span>${d.bBefore}</span>
                    <input data-s3-wbdlg="${idx}" type="text" value="${val}" placeholder="..." class="w-28 px-2 py-1 text-center text-sm kr border-2 rounded-lg ${
                      checked ? (ok ? 'border-[#4c6b22] bg-[#f7ffe0]' : 'border-[#a43d5d] bg-[#fde8ee]') : 'border-[#15535e] bg-white'
                    }" />
                    <span>${d.bAfter}</span>
                  </div>
                  ${checked ? `<div class="text-xs ${ok ? 'text-[#4c6b22]' : 'text-[#a43d5d]'}">${ok ? '✓ Chuẩn xác!' : `✗ Đáp án: <strong class="kr">${d.answer}</strong>`} — ${d.explain}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
  el.querySelectorAll('[data-sp-all]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(data.speakingDialogues[Number(b.dataset.spAll)].lines.map((x) => x.kr).join(' '), 0.88))
  );
  el.querySelectorAll('[data-sp-line]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.spLine, 0.88)));
  el.querySelectorAll('[data-speak-word]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78)));
  el.querySelectorAll('[data-s3-wbdlg]').forEach((inp) =>
    inp.addEventListener('input', (e) => { wbDialogueTyped[Number(inp.dataset.s3Wbdlg)] = e.target.value; })
  );
  document.getElementById('s3-wb-check')?.addEventListener('click', () => {
    s3DrillChecked = true;
    const okCnt = (data.wbDialogues || []).filter((d, i) => (wbDialogueTyped[i] || '').trim() === d.answer).length;
    ctx.showToast(`Bài tập Hội thoại: Đúng ${okCnt}/${(data.wbDialogues || []).length} đoạn!`, okCnt === (data.wbDialogues || []).length ? 'success' : 'info');
    renderCurriculum(container, ctx);
  });
  el.querySelectorAll('[data-sp-line-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.dataset.spLineMic;
      const [di, li] = key.split('-').map(Number);
      const line = data.speakingDialogues?.[di]?.lines?.[li];
      if (!line) return;
      toggleCurriculumMic({
        tag: `s3-${key}`,
        expectedKr: line.kr,
        interimId: `s3-line-interim-${key}`,
        continuous: false,
        onEvaluated: (_t, ev) => {
          s3LineSpeechEval[key] = ev;
        },
        container,
        ctx
      });
    })
  );
  document.getElementById('s3-mic-btn')?.addEventListener('click', () => {
    toggleCurriculumMic({
      tag: 's3-all',
      expectedKr: fullDlgKr,
      interimId: 's3-live-interim',
      continuous: true,
      onEvaluated: (t, ev) => {
        if (t) speakingFeedback = t;
        s3SpeechEval = ev;
      },
      container,
      ctx
    });
  });
}

function renderS4Listening(el, data, container, ctx) {
  el.innerHTML = `
    <div class="space-y-4">
      <div>
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">Phần 4 · Luyện nghe (듣기)</span>
        <h3 class="font-extrabold text-base text-[#172b30] mt-1">Nghe audio chuẩn sách Tiếng Hàn Tổng hợp & Chọn đáp án</h3>
      </div>
      ${data.listeningExercises.map((ex, idx) => {
        const picked = listeningAnswers[idx];
        return `
          <div class="p-4 rounded-2xl border border-[#e1ebea] bg-[#f9fbfb] space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-bold text-sm text-[#172b30]">${ex.title}</div>
              <div class="flex gap-1.5">
                <button data-l-play="${idx}:0.75" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">🐢 Nghe chậm 0.75x</button>
                <button data-l-play="${idx}:0.95" class="hn-btn-primary px-3 py-1 text-xs cursor-pointer">🔊 Phát bài nghe</button>
              </div>
            </div>
            <div class="text-sm font-semibold text-[#172b30]">${ex.q}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${ex.options.map((opt, oi) => {
                let cls = 'bg-white border-[#e1ebea]';
                if (picked != null) {
                  if (oi === ex.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                  else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                }
                return `<button data-l-ans="${idx}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm cursor-pointer ${cls}">${opt}</button>`;
              }).join('')}
            </div>
            ${picked != null ? `
              <div class="p-3 rounded-xl bg-white border border-[#e1ebea] text-xs space-y-1">
                <div class="kr font-bold text-[#15535e]">Script: ${ex.audio}</div>
                <div class="text-[#607377]">Dịch: ${ex.scriptVi}</div>
                <div class="font-semibold text-[#172b30]">💡 ${ex.explain}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
  el.querySelectorAll('[data-l-play]').forEach((b) =>
    b.addEventListener('click', () => {
      const [i, r] = b.dataset.lPlay.split(':');
      speakKorean(data.listeningExercises[Number(i)].audio, Number(r));
    })
  );
  el.querySelectorAll('[data-l-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      const [i, oi] = b.dataset.lAns.split(':').map(Number);
      listeningAnswers[i] = oi;
      renderCurriculum(container, ctx);
    })
  );
}

function renderS5ReadWrite(el, data, container, ctx) {
  const rp = data.readingPassage;
  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">Phần 5 · Luyện đọc & Luyện viết</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Đọc đoạn văn tiếng Hàn, bật/tắt dịch tiếng Việt & Trả lời câu hỏi</h3>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button id="s5-toggle-vi" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">${showReadingVi ? '🙈 Ẩn dịch đoạn văn' : '🇻🇳 Dịch đoạn văn sang tiếng Việt'}</button>
          <button id="s5-read-audio" class="hn-btn-soft px-3.5 py-1.5 text-xs cursor-pointer">🔊 Nghe đọc đoạn văn</button>
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] space-y-2">
        <div class="text-[11px] font-semibold text-[#607377]">Đoạn văn tiếng Hàn (Chạm vào từ bất kỳ để tra nghĩa):</div>
        <div class="kr text-base font-bold text-[#172b30] leading-relaxed">${makeInteractiveKorean(rp.kr)}</div>
        ${showReadingVi ? `<div class="text-xs sm:text-sm text-[#172b30] pt-2 border-t border-[#e1ebea] bg-white/80 p-3 rounded-xl"><strong>🇻🇳 Bản dịch tiếng Việt:</strong> ${rp.vi}</div>` : `<div class="text-xs italic text-[#607377]">Bấm nút "🇻🇳 Dịch đoạn văn sang tiếng Việt" ở góc trên nếu bạn cần xem bản dịch.</div>`}
      </div>

      <div class="space-y-2.5">
        <div class="text-xs font-bold text-[#15535e] uppercase">읽기 질문 — Câu hỏi & Đáp án tiếng Hàn (Chạm từ để tra)</div>
        ${rp.questions.map((q, idx) => {
          const picked = readingAnswers[idx];
          return `
            <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white space-y-2">
              <div class="font-bold text-sm kr text-[#172b30]">Câu ${idx + 1}: ${makeInteractiveKorean(q.q)}</div>
              ${showReadingVi && q.qVi ? `<div class="text-xs text-[#607377]">🇻🇳 ${q.qVi}</div>` : ''}
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${q.options.map((opt, oi) => {
                  let cls = 'bg-[#f9fbfb] border-[#e1ebea]';
                  if (picked != null) {
                    if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                    else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                  }
                  return `<button data-r-ans="${idx}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                }).join('')}
              </div>
              ${picked != null && q.explain ? `<div class="text-xs text-[#607377]">💡 ${q.explain}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <!-- Inline Writing Practice & Instant Grader (No redirect needed!) -->
      <div class="p-4 rounded-2xl bg-[#fdfbf7] border border-[#e1ebea] space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-[#15535e]">✍️ ${rp.writingTask}</div>
          <button id="s5-open-kb" class="hn-btn-soft px-3 py-1 text-xs cursor-pointer">⌨️ Mở bàn phím tiếng Hàn</button>
        </div>
        <textarea id="s5-write-input" rows="4" placeholder="Viết đoạn văn tiếng Hàn của bạn tại đây rồi bấm Chấm bài ngay bên dưới..." class="w-full p-3 text-sm kr border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]">${s5WritingText}</textarea>
        <div class="flex flex-wrap items-center gap-2">
          <button id="s5-grade-writing" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer ${s5WritingLoading ? 'opacity-60' : ''}">
            ${s5WritingLoading ? 'Đang chấm bài viết...' : '✓ Chấm bài viết ngay tại đây'}
          </button>
          <span class="text-[11px] text-[#607377]">Chấm trực tiếp khoảng trắng (띄어쓰기), tiểu từ & đuôi câu ngay trong bài học.</span>
        </div>

        ${s5WritingEval ? `
          <div class="p-4 rounded-xl bg-white border border-[#e1ebea] space-y-3 text-xs">
            <!-- Bước 1: Chấm đúng bài bạn vừa viết -->
            <div class="p-3 rounded-xl border ${
              s5WritingEval.is_correct === 'correct'
                ? 'bg-[#edf7f1] border-[#b6dfc6] text-[#1c6b45]'
                : s5WritingEval.is_correct === 'almost'
                  ? 'bg-[#fdf7e6] border-[#f0dfa8] text-[#7a5508]'
                  : 'bg-[#fdebf0] border-[#f3b6c6] text-[#a43d5d]'
            } space-y-1">
              <div class="flex items-center justify-between gap-2">
                <div class="font-extrabold text-sm">Bước 1 · ${s5WritingEval.verdict_title || `Điểm bài viết: ${s5WritingEval.score}/100`}</div>
                <span class="px-2.5 py-0.5 rounded-full font-bold bg-white/80 text-[#172b30] tabular-nums">${s5WritingEval.score} / 100</span>
              </div>
              ${s5WritingEval.verdict_detail ? `<div class="text-xs opacity-95">${s5WritingEval.verdict_detail}</div>` : ''}
            </div>

            ${(s5WritingEval.sentence_checks || []).length ? `
              <div class="space-y-1.5">
                <div class="font-bold text-[#172b30] uppercase text-[10px]">Chấm chi tiết từng câu bạn viết</div>
                ${s5WritingEval.sentence_checks.map((sc, i) => `
                  <div class="p-2.5 rounded-lg border ${sc.ok ? 'bg-[#f7ffe0]/50 border-[#cde0a8]' : 'bg-[#fdebf0]/60 border-[#f3b6c6]'}">
                    <div class="kr font-bold text-[#172b30]">${sc.ok ? '✓' : '✗'} Câu ${i + 1}: ${sc.sentence}</div>
                    <div class="text-[11px] ${sc.ok ? 'text-[#4c6b22]' : 'text-[#a43d5d]'} mt-0.5">${sc.feedback}</div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div class="p-2.5 rounded-lg bg-[#f9fbfb] border border-[#e1ebea]">
                <div class="font-bold text-[#172b30]">📏 Khoảng trắng (띄어쓰기)</div>
                <div class="text-[#607377] mt-0.5">${s5WritingEval.spacing_notes}</div>
              </div>
              <div class="p-2.5 rounded-lg bg-[#f9fbfb] border border-[#e1ebea]">
                <div class="font-bold text-[#172b30]">🎯 Nhất quán đuôi câu</div>
                <div class="text-[#607377] mt-0.5">${s5WritingEval.ending_consistency}</div>
              </div>
            </div>

            ${s5WritingEval.grammar_fixes?.length ? `
              <div class="space-y-1.5">
                ${s5WritingEval.grammar_fixes.map((f) => `
                  <div class="p-2.5 rounded-lg badge-rose">
                    <strong>${f.issue}</strong> → ${f.fix}
                    <div class="opacity-85 mt-0.5">${f.reason}</div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- Bước 2: Sau khi chấm mới gợi ý nên viết gì -->
            <div class="p-3 rounded-lg bg-[#edf7f1] border border-[#c7e6d4] space-y-1.5">
              <div class="font-bold text-[#1c6b45] uppercase text-[10px]">💡 Bước 2 · Gợi ý nên viết gì / Cách viết tự nhiên hơn</div>
              ${s5WritingEval.suggestion_guide ? `<div class="text-xs text-[#172b30]">${s5WritingEval.suggestion_guide}</div>` : ''}
              ${s5WritingEval.natural_version && s5WritingEval.natural_version !== s5WritingText.trim() ? `
                <div class="p-2 rounded-lg bg-white border border-[#c7e6d4] kr text-sm font-semibold text-[#172b30]">${s5WritingEval.natural_version}</div>
              ` : ''}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
  document.getElementById('s5-toggle-vi')?.addEventListener('click', () => { showReadingVi = !showReadingVi; renderCurriculum(container, ctx); });
  document.getElementById('s5-read-audio')?.addEventListener('click', () => speakKorean(rp.kr, 0.88));
  document.getElementById('s5-open-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard(true));
  document.getElementById('s5-write-input')?.addEventListener('input', (e) => { s5WritingText = e.target.value; });
  document.getElementById('s5-grade-writing')?.addEventListener('click', async () => {
    if (s5WritingText.trim().length < 5) return ctx.showToast('Hãy viết ít nhất 1 câu tiếng Hàn trước khi chấm nhé.', 'error');
    s5WritingLoading = true;
    renderCurriculum(container, ctx);
    s5WritingEval = await gradeWritingAI({
      title: data.lessonTitle,
      level: data.bookRef,
      guide: rp.writingTask,
      keywords: (data.vocab || []).slice(0, 4).map((v) => v.kr),
      sampleAnswer: rp.kr
    }, s5WritingText);
    s5WritingLoading = false;
    renderCurriculum(container, ctx);
  });
  el.querySelectorAll('[data-r-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      const [i, oi] = b.dataset.rAns.split(':').map(Number);
      readingAnswers[i] = oi;
      renderCurriculum(container, ctx);
    })
  );
}

function renderS6Workbook(el, lesson, data, container, ctx) {
  const mcqList = data.wbVocabMCQ || [];
  const dlgList = data.wbDialogues || [];
  const trList = data.wbTranslate || [];
  const totalExercises = mcqList.length + data.workbook.length + dlgList.length + trList.length;

  let totalCorrect = 0;
  if (workbookChecked) {
    mcqList.forEach((m, i) => { if (wbMcqAnswers[i] === m.answer) totalCorrect += 1; });
    data.workbook.forEach((b, i) => { if ((workbookTyped[i] || '').trim() === b.answer) totalCorrect += 1; });
    dlgList.forEach((d, i) => { if ((wbDialogueTyped[i] || '').trim() === d.answer) totalCorrect += 1; });
    trList.forEach((t, i) => { if ((wbTranslateTyped[i] || '').trim().replace(/\s+/g, ' ') === t.answer) totalCorrect += 1; });
  }

  el.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-amber">Phần 6 · Sách bài tập đầy đủ (Workbook · ${totalExercises} bài tập)</span>
          <h3 class="font-extrabold text-base text-[#172b30] mt-1">Gồm đủ 4 dạng trong sách bài tập${data.wbPages ? ` (${data.wbPages})` : ''}: Từ vựng · Ngữ pháp · Hội thoại · Dịch câu</h3>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${data.wbPdf ? `<button id="wb-open-pdf" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">📘 Mở PDF Sách bài tập gốc</button>` : ''}
          <button id="wb-open-kb" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">⌨️ Bàn phím Hàn</button>
          ${workbookChecked ? `<span class="text-xs font-bold px-3 py-1.5 rounded-full ${totalCorrect / totalExercises >= 0.8 ? 'badge-sage' : 'badge-rose'}">Đúng ${totalCorrect}/${totalExercises} câu</span>` : ''}
        </div>
      </div>

      ${mcqList.length ? `
        <div class="space-y-2.5">
          <div class="text-xs font-extrabold text-[#15535e] uppercase">Bài 1: Trắc nghiệm Từ vựng & Biến âm (${mcqList.length} câu)</div>
          ${mcqList.map((m, idx) => `
            <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white space-y-2">
              <div class="font-bold text-sm text-[#172b30]">${idx + 1}. ${m.q}</div>
              <div class="grid grid-cols-2 gap-2">
                ${m.options.map((opt, oi) => {
                  const picked = wbMcqAnswers[idx] === oi;
                  let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-[#f9fbfb] border-[#e1ebea]';
                  if (workbookChecked) {
                    if (oi === m.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                    else if (picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                  }
                  return `<button data-wbmcq="${idx}:${oi}" class="p-2 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                }).join('')}
              </div>
              ${workbookChecked ? `<div class="text-xs text-[#607377]">💡 ${m.explain}</div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="space-y-2.5">
        <div class="text-xs font-extrabold text-[#15535e] uppercase">Bài 2: Điền tiểu từ & Chia đuôi ngữ pháp (${data.workbook.length} câu)</div>
        ${data.workbook.map((b, idx) => {
          const val = workbookTyped[idx] || '';
          const ok = val.trim() === b.answer;
          return `
            <div class="p-3.5 rounded-2xl border border-[#e1ebea] bg-[#f9fbfb] space-y-1.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-sm sm:text-base kr font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                  <span>${idx + 1}. ${b.before}</span>
                  <input data-wb-inp="${idx}" type="text" value="${val}" placeholder="..." class="w-28 px-2.5 py-1 text-center text-sm kr border-2 rounded-xl focus:outline-none ${
                    workbookChecked
                      ? (ok ? 'border-[#4c6b22] bg-[#f7ffe0] text-[#4c6b22]' : 'border-[#a83d5d] bg-[#fde8ee] text-[#a83d5d]')
                      : 'border-[#15535e] bg-white'
                  }" />
                  <span>${b.after}</span>
                </div>
                <button data-wb-spk="${b.before}${b.answer}${b.after}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe câu hoàn chỉnh">🔊</button>
              </div>
              <div class="text-xs text-[#607377]">💡 Gợi ý: ${b.hint}</div>
              ${workbookChecked ? `<div class="text-xs p-2 rounded-xl ${ok ? 'badge-sage' : 'badge-rose'}">${ok ? '✓ Chính xác!' : `✗ Đáp án: <strong class="kr">${b.answer}</strong>.`} ${b.explain}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>

      ${dlgList.length ? `
        <div class="space-y-2.5">
          <div class="text-xs font-extrabold text-[#15535e] uppercase">Bài 3: Hoàn thành hội thoại sách bài tập (${dlgList.length} đoạn)</div>
          ${dlgList.map((d, idx) => {
            const val = wbDialogueTyped[idx] || '';
            const ok = val.trim() === d.answer;
            return `
              <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="kr text-sm font-semibold text-[#607377]">${d.a}</div>
                  <button data-wb-spk="${d.a.replace(/^A:\s*/, '')}" class="hn-btn-outline px-2 py-0.5 text-xs cursor-pointer">🔊</button>
                </div>
                <div class="kr text-sm font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                  <span>${d.bBefore}</span>
                  <input data-wbdlg="${idx}" type="text" value="${val}" placeholder="..." class="w-28 px-2 py-1 text-center text-sm kr border-2 rounded-xl ${
                    workbookChecked ? (ok ? 'border-[#4c6b22] bg-[#f7ffe0]' : 'border-[#a83d5d] bg-[#fde8ee]') : 'border-[#15535e]'
                  }" />
                  <span>${d.bAfter}</span>
                </div>
                ${workbookChecked ? `<div class="text-xs ${ok ? 'text-[#4c6b22]' : 'text-[#a83d5d]'}">${ok ? '✓ Chuẩn xác!' : `✗ Đáp án: ${d.answer}`} — ${d.explain}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      ${trList.length ? `
        <div class="space-y-2.5">
          <div class="text-xs font-extrabold text-[#15535e] uppercase">Bài 4: Dịch câu Việt → Hàn (Gõ phím hoặc 🎤 Nói câu dịch · ${trList.length} câu)</div>
          ${trList.map((t, idx) => {
            const val = wbTranslateTyped[idx] || '';
            const ok = val.trim().replace(/\s+/g, ' ') === t.answer;
            const isMic = curMicTarget === `wbtr-${idx}`;
            return `
              <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-[#fdfbf7] space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-sm font-bold text-[#172b30]">${idx + 1}. 🇻🇳 ${t.vi}</div>
                  <button data-wbtr-mic="${idx}" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer shrink-0 ${isMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-soft'}">${isMic ? '⏹ Dừng' : '🎤 Nói câu dịch'}</button>
                </div>
                <input data-wbtr="${idx}" type="text" value="${val}" placeholder="Gõ câu dịch hoặc bấm 🎤 Nói câu dịch..." class="w-full px-3 py-2 text-sm kr border rounded-xl bg-white ${
                  workbookChecked ? (ok ? 'border-[#4c6b22] font-bold text-[#4c6b22]' : 'border-[#a83d5d]') : 'border-[#e1ebea]'
                }" />
                ${isMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe câu dịch... <span id="wbtr-interim-${idx}" class="kr text-[#2b1d23]"></span></div>` : ''}
                ${workbookChecked ? `<div class="text-xs flex items-center justify-between gap-2 ${ok ? 'text-[#4c6b22]' : 'text-[#15535e]'}"><span>Đáp án chuẩn: <strong class="kr">${t.answer}</strong></span><button data-wb-spk="${t.answer}" class="hn-btn-outline px-2 py-0.5 text-xs cursor-pointer">🔊 Nghe</button></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <div class="flex gap-2">
        <button id="wb-check" class="hn-btn-primary px-5 py-2.5 text-sm cursor-pointer">Chấm toàn bộ Sách bài tập (${totalExercises} câu)</button>
        ${workbookChecked ? `<button id="wb-retry" class="hn-btn-outline px-4 py-2.5 text-xs cursor-pointer">Làm lại</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('wb-open-pdf')?.addEventListener('click', () => {
    showBookPage = true;
    bookPageMode = 'wbpdf';
    renderCurriculum(container, ctx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.getElementById('wb-open-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard(true));
  el.querySelectorAll('[data-wbtr-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.wbtrMic);
      const tItem = trList[idx];
      if (!tItem) return;
      toggleCurriculumMic({
        tag: `wbtr-${idx}`,
        expectedKr: tItem.answer,
        interimId: `wbtr-interim-${idx}`,
        continuous: false,
        onEvaluated: (spoken) => {
          if (spoken) wbTranslateTyped[idx] = spoken;
        },
        container,
        ctx
      });
    })
  );
  el.querySelectorAll('[data-wbmcq]').forEach((b) =>
    b.addEventListener('click', () => {
      if (workbookChecked) return;
      const [i, oi] = b.dataset.wbmcq.split(':').map(Number);
      wbMcqAnswers[i] = oi;
      renderCurriculum(container, ctx);
    })
  );
  el.querySelectorAll('[data-wb-inp]').forEach((inp) =>
    inp.addEventListener('input', (e) => { workbookTyped[Number(inp.dataset.wbInp)] = e.target.value; })
  );
  el.querySelectorAll('[data-wbdlg]').forEach((inp) =>
    inp.addEventListener('input', (e) => { wbDialogueTyped[Number(inp.dataset.wbdlg)] = e.target.value; })
  );
  el.querySelectorAll('[data-wbtr]').forEach((inp) =>
    inp.addEventListener('input', (e) => { wbTranslateTyped[Number(inp.dataset.wbtr)] = e.target.value; })
  );
  el.querySelectorAll('[data-wb-spk]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.wbSpk.replace(/\(.*?\)/g, ''), 0.88))
  );
  document.getElementById('wb-check')?.addEventListener('click', () => {
    workbookChecked = true;
    let wrong = 0;
    data.workbook.forEach((b, i) => {
      if ((workbookTyped[i] || '').trim() !== b.answer) {
        wrong += 1;
        store.logError({
          skill: 'Workbook Giáo trình',
          prompt: `${b.before} ___ ${b.after}`,
          userAnswer: (workbookTyped[i] || '').trim() || '(Trống)',
          correctAnswer: b.answer,
          explanation: b.explain,
          source: lesson.title
        });
      }
    });
    ctx.showToast(wrong === 0 ? 'Xuất sắc! Bạn làm Workbook rất tốt!' : `Đã chấm xong & lưu ${wrong} câu sai vào Kho lỗi sai.`, wrong === 0 ? 'success' : 'error');
    renderCurriculum(container, ctx);
  });
  document.getElementById('wb-retry')?.addEventListener('click', () => {
    workbookTyped = {};
    wbMcqAnswers = {};
    wbDialogueTyped = {};
    wbTranslateTyped = {};
    workbookChecked = false;
    renderCurriculum(container, ctx);
  });
}

function renderS7CultureFinish(el, lesson, data, ctx) {
  el.innerHTML = `
    <div class="space-y-4">
      <div class="p-5 rounded-2xl bg-[#f7ffe0]/80 border border-[#dce8b0] space-y-2">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-amber">Phần 7 · Văn hoá Hàn Quốc (문화)</span>
        <h3 class="text-lg font-extrabold text-[#172b30]">${data.culture.title}</h3>
        <p class="text-sm text-[#172b30] leading-relaxed">${data.culture.body}</p>
      </div>
      <div class="text-center py-3 space-y-3">
        <div class="font-bold text-base text-[#172b30]">🎉 Bạn đã hoàn tất toàn bộ 7 phần sách giáo khoa & Workbook của ${lesson.title}!</div>
        <div class="flex flex-wrap justify-center gap-2.5">
          <button id="s7-complete" class="hn-btn-soft px-5 py-2.5 text-sm cursor-pointer">✓ Đánh dấu hoàn thành bài</button>
          <button id="s7-go-test" class="hn-btn-primary px-5 py-2.5 text-sm cursor-pointer">📝 Làm Bài Test 3 kỹ năng của bài này →</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('s7-complete')?.addEventListener('click', () => {
    store.completeLesson(lesson.id);
    ctx.showToast(`Đã hoàn thành "${lesson.title}"!`, 'success');
  });
  document.getElementById('s7-go-test')?.addEventListener('click', () => {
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
                ${isDone ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full badge-sage">✓ Đã học</span>' : isLocked ? '<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full badge-amber">🔒 Cần Checkpoint ≥80%</span>' : '<span class="text-[11px] text-[#607377]">Đang mở</span>'}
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
                <button data-open-slides="${l.id}" class="flex-1 hn-btn-primary py-2 text-xs cursor-pointer">📖 Học 7 phần sách</button>
                ${(() => {
                  const rec = store.getLessonTestRecord(l.id);
                  return `<button data-lesson-test="${l.id}" class="${rec?.submitted ? 'badge-sage font-bold' : 'hn-btn-soft'} px-2.5 py-2 rounded-xl text-xs cursor-pointer">${rec?.submitted ? `📝 ✓ ${rec.score}/${rec.total}` : '📝 Test'}</button>`;
                })()}
                <button data-mark-done="${l.id}" class="hn-btn-outline px-2 py-2 text-xs cursor-pointer">${isDone ? '✓' : 'Xong'}</button>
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
      listeningAnswers = {};
      readingAnswers = {};
      workbookTyped = {};
      wbMcqAnswers = {};
      wbDialogueTyped = {};
      wbTranslateTyped = {};
      workbookChecked = false;
      s1DrillChecked = false;
      s2DrillChecked = false;
      s3DrillChecked = false;
      speakingFeedback = '';
      s3SpeechEval = null;
      vocabSpeechEval = {};
      grammarExSpeechEval = {};
      copySpeechEval = {};
      s3LineSpeechEval = {};
      stopCurMic();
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
