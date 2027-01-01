// View 6: Luyện tập, Kiểm tra & TOPIK
// 5 Sub-tabs: Trắc nghiệm sinh đề mới | Đặt câu cùng AI | Role-play nhập vai | Checkpoint Test | Đề thi thử TOPIK

import { store } from '../store.js';
import { GRAMMAR_LIST, ROLEPLAY_SCENARIOS } from '../data.js';
import { LESSON_READING_TESTS } from '../data_extra.js';
import { FULL_TEXTBOOK_LESSONS } from '../textbook_full.js';
import { SEOUL_LESSON_LIST, SEOUL_FULL_TEXTBOOK } from '../seoul_textbook_full.js';
import { SEOUL_WORKBOOK_EXERCISES } from '../seoul_workbook_exercises.js';
import { FULL_TOPIK_EXAMS } from '../topik_full.js';
import { analyzePhonetics } from '../phonetics.js';
import { gradeSentenceAI, roleplayReplyAI, evaluateRoleplayAI, generateTopikQuestionAI, speakKorean, startKoreanRecognition } from '../ai.js';

let activeTab = 'lesson_test'; // 'lesson_test' | 'quiz' | 'sentence' | 'roleplay' | 'checkpoint' | 'topik'

// State: Per-Lesson 4-Part Exam (Bám sát Workbook + Slide từng bài)
let selectedTestLessonId = 'seoul-1a-1';
let lessonQuiz = null;
let lessonQuizAnswers = {};
let lessonFillItems = [];
let lessonFillAnswers = {};
let lessonReadPick = null;
let lessonRewriteText = '';
let lessonRewriteEval = null;
let lessonTestSubmitted = false;
let lessonRewriteLoading = false;
let lessonMicActive = false;
let lessonMicHandle = null;

// State: Dynamic Quiz
let currentQuiz = null;
let quizAnswers = {};
let quizSubmitted = false;

// State: Sentence Builder AI
let targetVocabId = null;
let sentenceInput = '';
let sentenceResult = null;
let sentenceLoading = false;

// State: Role-play
let rpScenarioId = ROLEPLAY_SCENARIOS[0].id;
let rpHistory = [];
let rpLoading = false;
let rpEval = null;

// State: Checkpoint
let checkpointGroup = 2;
let cpQuestions = null;
let cpAnswers = {};
let cpSubmitted = false;

// State: TOPIK (Full 70-question TOPIK I + TOPIK II Kỳ 102)
let topikKey = 'topik1_full70';
let topikFilterSection = 'all'; // 'all' | 'listening' | 'reading'
let topikAnswers = {};
let topikSubmitted = false;
let topikSecondsLeft = 6000;
let topikTimerId = null;
let topikExtraQuestions = {};
let topikGenLoading = false;

export function renderPractice(container, ctx) {
  if (ctx.params?.tab) {
    activeTab = ctx.params.tab;
    if (ctx.params.vocabId) targetVocabId = ctx.params.vocabId;
    if (ctx.params.group) checkpointGroup = ctx.params.group;
    if (ctx.params.lessonId) {
      selectedTestLessonId = ctx.params.lessonId;
      lessonQuiz = null;
      lessonTestSubmitted = false;
      lessonRewriteEval = null;
    }
    ctx.params.tab = null;
  }

  const tabs = [
    { id: 'lesson_test', label: 'Test sau bài học', icon: 'file-check-2' },
    { id: 'quiz', label: 'Trắc nghiệm mới', icon: 'shuffle' },
    { id: 'sentence', label: 'Đặt câu cùng AI', icon: 'sparkles' },
    { id: 'roleplay', label: 'Role-play nhập vai', icon: 'messages-square' },
    { id: 'checkpoint', label: 'Checkpoint Test', icon: 'shield-check' },
    { id: 'topik', label: 'Đề thi thử TOPIK', icon: 'award' }
  ];

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap gap-2">
        ${tabs.map((t) => `
          <button data-ptab="${t.id}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer transition ${
            activeTab === t.id ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377] hover:text-[#172b30]'
          }">
            <i data-lucide="${t.icon}" class="w-4 h-4"></i> ${t.label}
          </button>
        `).join('')}
      </div>
      <div id="practice-body"></div>
    </div>
  `;

  container.querySelectorAll('[data-ptab]').forEach((b) =>
    b.addEventListener('click', () => {
      activeTab = b.dataset.ptab;
      renderPractice(container, ctx);
      ctx.scrollToWorkspace?.('practice-body');
    })
  );

  const body = document.getElementById('practice-body');
  if (activeTab === 'lesson_test') renderLessonTestTab(body, container, ctx);
  else if (activeTab === 'quiz') renderQuizTab(body, container, ctx);
  else if (activeTab === 'sentence') renderSentenceTab(body, container, ctx);
  else if (activeTab === 'roleplay') renderRoleplayTab(body, container, ctx);
  else if (activeTab === 'checkpoint') renderCheckpointTab(body, container, ctx);
  else renderTopikTab(body, container, ctx);
}

// ===== 0. PER-LESSON 4-PART EXAM (Bám sát Workbook & Slide của ĐÚNG từng bài — Tổng hợp + Seoul 1A–1B) =====
function getAllTestLessons() {
  return [...store.getAllLessons(), ...SEOUL_LESSON_LIST];
}

function getLessonExamSource(lesson) {
  const seoulBase = SEOUL_FULL_TEXTBOOK[lesson.id];
  const seoulWb = SEOUL_WORKBOOK_EXERCISES[lesson.id];
  if (seoulBase) {
    return {
      ...seoulBase,
      wbPages: seoulWb?.wbPages || '',
      wbVocabMCQ: seoulWb?.wbVocabMCQ || seoulBase.wbVocabMCQ || [],
      workbook: seoulWb?.workbook || seoulBase.workbook || [],
      wbDialogues: seoulWb?.wbDialogues || seoulBase.wbDialogues || [],
      wbTranslate: seoulWb?.wbTranslate || seoulBase.wbTranslate || []
    };
  }
  if (FULL_TEXTBOOK_LESSONS[lesson.id]) {
    return FULL_TEXTBOOK_LESSONS[lesson.id];
  }
  return null;
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildLessonSpecificTest(lesson) {
  const src = getLessonExamSource(lesson);
  const mcqs = [];
  const fills = [];

  if (src) {
    // 1. All Workbook Vocab/Grammar MCQs for this EXACT lesson
    (src.wbVocabMCQ || []).forEach((m) => {
      mcqs.push({
        skill: 'Workbook Từ vựng & Ngữ pháp',
        prompt: m.q,
        options: m.options,
        answer: m.answer,
        explain: m.explain
      });
    });

    // 2. Vocab Korean -> Vietnamese & Vietnamese -> Korean from this lesson's vocab
    const vocabList = src.vocab || [];
    const allBookVocab = Object.values(lesson.id.startsWith('seoul-') ? SEOUL_FULL_TEXTBOOK : FULL_TEXTBOOK_LESSONS)
      .flatMap((x) => x.vocab || []);
    const pickedVocab = shuffleArr(vocabList).slice(0, 5);
    pickedVocab.forEach((v, idx) => {
      const distractors = shuffleArr(
        allBookVocab.filter((o) => o.kr !== v.kr && o.vi !== v.vi)
      ).slice(0, 3);
      if (distractors.length < 3) return;
      if (idx % 2 === 0) {
        const opts = shuffleArr([v.vi, ...distractors.map((d) => d.vi)]);
        mcqs.push({
          skill: 'Từ vựng trong bài',
          prompt: `Nghĩa tiếng Việt của từ "${v.kr}" [${analyzePhonetics(v.kr).phonetic}] là gì?`,
          options: opts,
          answer: opts.indexOf(v.vi),
          explain: `${v.kr} [${analyzePhonetics(v.kr).phonetic}] = ${v.vi}${v.hanViet ? ` (Hán-Hàn: ${v.hanViet})` : ''}.`
        });
      } else {
        const opts = shuffleArr([v.kr, ...distractors.map((d) => d.kr)]);
        mcqs.push({
          skill: 'Từ vựng trong bài',
          prompt: `Từ tiếng Hàn nào có nghĩa là "${v.vi}"?`,
          options: opts,
          answer: opts.indexOf(v.kr),
          explain: `"${v.vi}" trong tiếng Hàn là ${v.kr}.`
        });
      }
    });

    // 3. Listening exercise from this lesson's slide as MCQ
    (src.listeningExercises || []).slice(0, 2).forEach((lx) => {
      mcqs.push({
        skill: 'Nghe hiểu trong bài',
        prompt: `🎧 ${lx.q}`,
        audioKr: lx.audio,
        options: lx.options,
        answer: lx.answer,
        explain: lx.explain || `Audio: "${lx.audio}" (${lx.scriptVi || ''})`
      });
    });

    // 4. Part 2 Fill-in-the-blank & Dialogue completion straight from this lesson's Workbook
    (src.workbook || []).forEach((b) => {
      fills.push({
        kind: 'grammar',
        before: b.before,
        after: b.after,
        answer: b.answer,
        hint: b.hint,
        explain: b.explain,
        audioKr: `${b.before}${b.answer}${b.after}`
      });
    });
    (src.wbDialogues || []).forEach((d) => {
      fills.push({
        kind: 'dialogue',
        a: d.a,
        before: d.bBefore,
        after: d.bAfter,
        answer: d.answer,
        hint: 'Hoàn thành lời thoại B theo ngữ cảnh',
        explain: d.explain,
        audioKr: `${d.a.replace(/^A:\s*/, '')} ${d.bBefore}${d.answer}${d.bAfter}`
      });
    });
  }

  // Ensure at least 8 MCQs even for custom/external lessons
  if (mcqs.length < 8) {
    const extra = buildFreshQuiz(8 - mcqs.length);
    extra.forEach((q) => mcqs.push(q));
  }

  // Part 3 Reading from THIS lesson (never fallback to Lesson 1 unless truly missing!)
  let reading = LESSON_READING_TESTS[lesson.id];
  if (src?.readingPassage) {
    const rp = src.readingPassage;
    const rq = rp.questions?.[0] || {
      q: 'Nội dung chính của đoạn văn trên nói về chủ đề nào?',
      options: [lesson.title, 'Thời tiết mùa đông', 'Đặt vé máy bay', 'Đi khám răng'],
      answer: 0,
      explain: `Đoạn văn bám sát chủ đề ${lesson.title}.`
    };
    const tr0 = src.wbTranslate?.[0];
    reading = {
      passageKr: rp.kr,
      passageVi: rp.vi,
      question: rq.q,
      options: rq.options,
      answer: rq.answer,
      explain: rq.explain || 'Xem lại câu tương ứng trong đoạn văn phía trên.',
      rewritePrompt: tr0
        ? `Dịch sang tiếng Hàn (chuẩn Workbook): "${tr0.vi}"`
        : (rp.writingTask || `Viết 1–2 câu tiếng Hàn vận dụng ngữ pháp của ${lesson.title}.`),
      rewriteSource: tr0
        ? `Gợi ý từ vựng trong bài: ${(src.vocab || []).slice(0, 5).map((v) => `${v.kr} (${v.vi})`).join(' · ')}`
        : (src.copySentences?.[0] ? `Câu mẫu tham khảo: ${src.copySentences[0].kr}` : ''),
      rewriteTargetWord: {
        korean: tr0?.answer || src.vocab?.[0]?.kr || '',
        meaning: tr0?.vi || src.vocab?.[0]?.vi || lesson.title,
        examples: tr0 ? [{ kr: tr0.answer, vi: tr0.vi }] : (src.copySentences || []).slice(0, 1)
      }
    };
  } else if (!reading) {
    reading = LESSON_READING_TESTS.default;
  }

  return { mcqs: mcqs.slice(0, 10), fills, reading, wbPages: src?.wbPages || '' };
}

function renderLessonTestTab(el, container, ctx) {
  const tonghopLessons = store.getAllLessons();
  const allLessons = getAllTestLessons();
  const lesson = allLessons.find((l) => l.id === selectedTestLessonId) || SEOUL_LESSON_LIST[0] || allLessons[0];
  selectedTestLessonId = lesson.id;

  if (!lessonQuiz || lessonQuiz._lessonId !== lesson.id) {
    const built = buildLessonSpecificTest(lesson);
    lessonQuiz = built.mcqs;
    lessonQuiz._lessonId = lesson.id;
    lessonQuiz._reading = built.reading;
    lessonQuiz._wbPages = built.wbPages;
    lessonFillItems = built.fills;
    lessonQuizAnswers = {};
    lessonFillAnswers = {};
    lessonReadPick = null;
    lessonTestSubmitted = false;
    lessonRewriteEval = null;
  }
  const reading = lessonQuiz._reading || LESSON_READING_TESTS[lesson.id] || LESSON_READING_TESTS.default;
  const totalAutoGradable = lessonQuiz.length + lessonFillItems.length + 1;

  let correctCount = 0;
  if (lessonTestSubmitted) {
    lessonQuiz.forEach((q, i) => { if (lessonQuizAnswers[i] === q.answer) correctCount += 1; });
    lessonFillItems.forEach((f, i) => { if ((lessonFillAnswers[i] || '').trim() === f.answer) correctCount += 1; });
    if (lessonReadPick === reading.answer) correctCount += 1;
  }

  el.innerHTML = `
    <div class="hn-card p-5 space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#e1ebea]">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">Đề kiểm tra cuối bài · 4 phần (${totalAutoGradable + 1} câu bám sát Slide & Workbook)</span>
          <h2 class="font-extrabold text-base text-[#172b30] mt-1">${lesson.title}</h2>
          <p class="text-xs text-[#607377]">
            ${lesson.source}${lessonQuiz._wbPages ? ` · ${lessonQuiz._wbPages}` : ''} — Gồm: 1. Trắc nghiệm (${lessonQuiz.length} câu) · 2. Điền Workbook & Hội thoại (${lessonFillItems.length} câu) · 3. Đọc hiểu · 4. Tự viết/Nói.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <select id="lt-select-lesson" class="px-3 py-1.5 text-xs font-semibold border border-[#e1ebea] rounded-xl bg-white max-w-[260px]">
            <optgroup label="🏛️ Giáo trình Seoul (1A–1B · 16 bài)">
              ${SEOUL_LESSON_LIST.map((l) => `<option value="${l.id}" ${l.id === lesson.id ? 'selected' : ''}>${l.title}</option>`).join('')}
            </optgroup>
            <optgroup label="📘 Tiếng Hàn Tổng hợp (Q1–Q6)">
              ${tonghopLessons.map((l) => `<option value="${l.id}" ${l.id === lesson.id ? 'selected' : ''}>${l.title}</option>`).join('')}
            </optgroup>
          </select>
          <button id="lt-new-btn" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">🔄 Xáo lại đề</button>
        </div>
      </div>

      ${lessonTestSubmitted ? `
        <div class="p-4 rounded-xl border-2 ${correctCount / totalAutoGradable >= 0.8 ? 'bg-[#edf7f1] border-[#b6dfc6] text-[#1c6b45]' : 'bg-[#fdf7e6] border-[#f0dfa8] text-[#7a5508]'} flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="font-extrabold text-sm sm:text-base">📊 Kết quả bài test: Đúng ${correctCount} / ${totalAutoGradable} câu (${Math.round((correctCount / totalAutoGradable) * 100)}%)</div>
            <div class="text-xs opacity-90">Các câu làm sai đã tự động lưu vào <strong>Kho ghi chú & Lỗi sai</strong> để ôn lại.</div>
          </div>
          ${lessonRewriteEval ? `<span class="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#15535e]">Điểm viết: ${lessonRewriteEval.score}/100</span>` : ''}
        </div>
      ` : ''}

      <!-- Part 1: Trắc nghiệm bám sát bài học -->
      <div class="space-y-3">
        <div class="text-xs font-bold text-[#15535e] uppercase">Phần 1: Trắc nghiệm Từ vựng, Ngữ pháp, Nghe hiểu (${lessonQuiz.length} câu)</div>
        ${lessonQuiz.map((q, idx) => `
          <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="font-bold text-sm kr">${idx + 1}. ${q.prompt}</div>
              ${q.audioKr ? `<button data-lt-spk="${q.audioKr}" class="hn-btn-primary px-2.5 py-1 text-xs shrink-0 cursor-pointer">🔊 Nghe</button>` : ''}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${q.options.map((opt, oi) => {
                const picked = lessonQuizAnswers[idx] === oi;
                let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-white border-[#e1ebea]';
                if (lessonTestSubmitted) {
                  if (oi === q.answer) cls = 'bg-[#edf7f1] border-[#1c6b45] text-[#1c6b45] font-bold';
                  else if (picked) cls = 'bg-[#fdf0ee] border-[#b43c32] text-[#b43c32]';
                }
                return `<button data-ltpick="${idx}:${oi}" class="p-2 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
              }).join('')}
            </div>
            ${lessonTestSubmitted ? `<div class="text-xs text-[#607377]">💡 ${q.explain}</div>` : ''}
          </div>
        `).join('')}
      </div>

      <!-- Part 2: Điền tiểu từ & Hoàn thành hội thoại chuẩn Workbook -->
      ${lessonFillItems.length ? `
        <div class="space-y-3 pt-2 border-t border-[#e1ebea]">
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs font-bold text-[#15535e] uppercase">Phần 2: Điền tiểu từ, Chia đuôi & Hội thoại chuẩn Workbook (${lessonFillItems.length} câu)</div>
            <button id="lt-open-kb" class="hn-btn-soft px-2.5 py-1 text-xs cursor-pointer">⌨️ Phím Hàn</button>
          </div>
          ${lessonFillItems.map((f, idx) => {
            const val = lessonFillAnswers[idx] || '';
            const ok = val.trim() === f.answer;
            return `
              <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-1.5">
                ${f.a ? `<div class="kr text-xs sm:text-sm font-semibold text-[#607377]">${f.a}</div>` : ''}
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-sm kr font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                    <span>${idx + 1}. ${f.before}</span>
                    <input data-lt-fill="${idx}" type="text" value="${val}" placeholder="..." class="w-28 px-2.5 py-1 text-center text-sm kr border-2 rounded-lg focus:outline-none ${
                      lessonTestSubmitted
                        ? (ok ? 'border-[#1c6b45] bg-[#edf7f1] text-[#1c6b45]' : 'border-[#b43c32] bg-[#fdf0ee] text-[#b43c32]')
                        : 'border-[#15535e] bg-white'
                    }" />
                    <span>${f.after}</span>
                  </div>
                  <button data-lt-spk="${f.audioKr}" class="hn-btn-outline px-2 py-1 text-xs cursor-pointer" title="Nghe câu chuẩn">🔊</button>
                </div>
                <div class="text-[11px] text-[#607377]">💡 Gợi ý: ${f.hint}</div>
                ${lessonTestSubmitted ? `<div class="text-xs p-2 rounded-lg ${ok ? 'badge-sage' : 'badge-rose'}">${ok ? '✓ Chính xác!' : `✗ Đáp án chuẩn: <strong class="kr">${f.answer}</strong>.`} ${f.explain}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <!-- Part 3: Đọc hiểu đoạn văn của chính bài này -->
      <div class="space-y-3 pt-2 border-t border-[#e1ebea]">
        <div class="flex items-center justify-between">
          <div class="text-xs font-bold text-[#15535e] uppercase">Phần 3: Đọc hiểu đoạn văn trong bài</div>
          <button id="lt-read-audio" class="hn-btn-outline px-2.5 py-1 text-xs flex items-center gap-1 cursor-pointer"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe đoạn văn</button>
        </div>
        <div class="p-4 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] space-y-1.5">
          <div class="kr text-sm sm:text-base font-bold text-[#172b30] leading-relaxed">${reading.passageKr}</div>
          ${lessonTestSubmitted ? `<div class="text-xs text-[#607377] pt-1 border-t border-[#e1ebea]">🇻🇳 ${reading.passageVi}</div>` : ''}
        </div>
        <div class="font-bold text-sm text-[#172b30]">Câu hỏi: ${reading.question}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${reading.options.map((opt, oi) => {
            const picked = lessonReadPick === oi;
            let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-white border-[#e1ebea]';
            if (lessonTestSubmitted) {
              if (oi === reading.answer) cls = 'bg-[#edf7f1] border-[#1c6b45] text-[#1c6b45] font-bold';
              else if (picked) cls = 'bg-[#fdf0ee] border-[#b43c32] text-[#b43c32]';
            }
            return `<button data-lreadpick="${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
          }).join('')}
        </div>
        ${lessonTestSubmitted ? `<div class="text-xs text-[#607377]">💡 ${reading.explain}</div>` : ''}
      </div>

      <!-- Part 4: Tự viết / Dịch câu (2 bước chấm đúng/sai trước rồi gợi ý + Mic nói thay vì viết) -->
      <div class="space-y-2.5 pt-2 border-t border-[#e1ebea]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-[#15535e] uppercase">Phần 4: Tự viết / Dịch câu (Chấm đúng bài bạn viết trước → Gợi ý sau)</div>
          <button id="lt-rewrite-mic" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${lessonMicActive ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-soft'}">${lessonMicActive ? '⏹ Dừng thu' : '🎤 Nói thay vì gõ'}</button>
        </div>
        <div class="text-xs font-semibold text-[#172b30]">${reading.rewritePrompt}</div>
        ${reading.rewriteSource ? `<div class="text-xs kr text-[#607377] bg-[#fdf7e6] border border-[#f0dfa8] p-2.5 rounded-xl">${reading.rewriteSource}</div>` : ''}
        <textarea id="lt-rewrite-input" rows="2" class="w-full p-3 text-sm kr border border-[#e1ebea] rounded-xl" placeholder="Nhập câu tiếng Hàn của bạn hoặc bấm 🎤 Nói thay vì gõ...">${lessonRewriteText}</textarea>
        ${lessonMicActive ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe câu trả lời của bạn... <span id="lt-mic-interim" class="kr text-[#2b1d23]"></span></div>` : ''}
        ${lessonRewriteEval ? `
          <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] text-xs space-y-2">
            <div class="p-2.5 rounded-lg border ${
              lessonRewriteEval.is_correct === 'correct'
                ? 'bg-[#edf7f1] border-[#b6dfc6] text-[#1c6b45]'
                : lessonRewriteEval.is_correct === 'almost'
                  ? 'bg-[#fdf7e6] border-[#f0dfa8] text-[#7a5508]'
                  : 'bg-[#fdebf0] border-[#f3b6c6] text-[#a43d5d]'
            }">
              <div class="font-extrabold">Bước 1 · ${lessonRewriteEval.verdict_title || `Điểm viết câu: ${lessonRewriteEval.score}/100`}</div>
              <div class="mt-0.5">${lessonRewriteEval.verdict_detail || lessonRewriteEval.comment}</div>
            </div>
            ${(lessonRewriteEval.grammar_fixes || []).length ? `
              <div class="space-y-1">
                ${lessonRewriteEval.grammar_fixes.map((gf) => `<div class="p-2 rounded-lg badge-rose"><strong>${gf.issue}</strong> → <span class="kr font-bold">${gf.fix}</span> (${gf.reason})</div>`).join('')}
              </div>
            ` : ''}
            <div class="p-2.5 rounded-lg bg-[#edf7f1] border border-[#c7e6d4] space-y-1">
              <div class="font-bold text-[#1c6b45] uppercase text-[10px]">💡 Bước 2 · Gợi ý nên viết gì / Câu tự nhiên</div>
              ${lessonRewriteEval.suggestion_guide ? `<div>${lessonRewriteEval.suggestion_guide}</div>` : ''}
              <div class="kr font-bold text-[#172b30]">${lessonRewriteEval.natural_version}</div>
            </div>
          </div>
        ` : ''}
      </div>

      <button id="lt-submit-all" class="w-full hn-btn-primary py-3 text-sm cursor-pointer ${lessonRewriteLoading ? 'opacity-60' : ''}">
        ${lessonRewriteLoading ? 'Đang chấm toàn bộ bài test...' : (lessonTestSubmitted ? 'Làm lại & Xáo lại đề mới' : `Nộp toàn bộ bài test (${totalAutoGradable + 1} câu)`)}
      </button>
    </div>
  `;

  document.getElementById('lt-select-lesson')?.addEventListener('change', (e) => {
    selectedTestLessonId = e.target.value;
    lessonQuiz = null;
    lessonRewriteText = '';
    lessonRewriteEval = null;
    renderPractice(container, ctx);
  });
  document.getElementById('lt-new-btn')?.addEventListener('click', () => {
    lessonQuiz = null;
    lessonRewriteText = '';
    lessonRewriteEval = null;
    ctx.showToast('Đã xáo lại bộ đề mới bám sát bài học!', 'success');
    renderPractice(container, ctx);
  });
  document.getElementById('lt-open-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));
  document.getElementById('lt-read-audio')?.addEventListener('click', () => speakKorean(reading.passageKr, 0.88));
  el.querySelectorAll('[data-lt-spk]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.ltSpk, 0.88))
  );
  el.querySelectorAll('[data-ltpick]').forEach((b) =>
    b.addEventListener('click', () => {
      if (lessonTestSubmitted) return;
      const [qi, oi] = b.dataset.ltpick.split(':').map(Number);
      lessonQuizAnswers[qi] = oi;
      renderPractice(container, ctx);
    })
  );
  el.querySelectorAll('[data-lt-fill]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      lessonFillAnswers[Number(inp.dataset.ltFill)] = e.target.value;
    })
  );
  el.querySelectorAll('[data-lreadpick]').forEach((b) =>
    b.addEventListener('click', () => {
      if (lessonTestSubmitted) return;
      lessonReadPick = Number(b.dataset.lreadpick);
      renderPractice(container, ctx);
    })
  );
  document.getElementById('lt-rewrite-input')?.addEventListener('input', (e) => { lessonRewriteText = e.target.value; });
  document.getElementById('lt-rewrite-mic')?.addEventListener('click', () => {
    if (lessonMicActive) {
      lessonMicHandle?.stop();
      lessonMicActive = false;
      renderPractice(container, ctx);
      return;
    }
    lessonMicActive = true;
    renderPractice(container, ctx);
    lessonMicHandle = startKoreanRecognition({
      continuous: false,
      onInterim: (txt) => {
        const iEl = document.getElementById('lt-mic-interim');
        if (iEl) iEl.textContent = `"${txt}"`;
      },
      onResult: (spoken) => {
        if (spoken) lessonRewriteText = spoken;
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: () => {
        lessonMicActive = false;
        lessonMicHandle = null;
        renderPractice(container, ctx);
      }
    });
  });
  document.getElementById('lt-submit-all')?.addEventListener('click', async () => {
    if (lessonTestSubmitted) {
      lessonQuiz = null;
      lessonRewriteText = '';
      lessonRewriteEval = null;
      renderPractice(container, ctx);
      return;
    }
    lessonTestSubmitted = true;
    lessonQuiz.forEach((q, i) => {
      if (lessonQuizAnswers[i] !== q.answer) {
        store.logError({
          skill: q.skill,
          prompt: q.prompt,
          userAnswer: lessonQuizAnswers[i] != null ? q.options[lessonQuizAnswers[i]] : '(Trống)',
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: `Test ${lesson.title}`
        });
      }
    });
    lessonFillItems.forEach((f, i) => {
      if ((lessonFillAnswers[i] || '').trim() !== f.answer) {
        store.logError({
          skill: 'Workbook Ngữ pháp',
          prompt: `${f.before} ___ ${f.after}`,
          userAnswer: (lessonFillAnswers[i] || '').trim() || '(Trống)',
          correctAnswer: f.answer,
          explanation: f.explain,
          source: `Test ${lesson.title}`
        });
      }
    });
    if (lessonReadPick !== reading.answer) {
      store.logError({
        skill: 'Đọc hiểu',
        prompt: reading.question,
        userAnswer: lessonReadPick != null ? reading.options[lessonReadPick] : '(Trống)',
        correctAnswer: reading.options[reading.answer],
        explanation: reading.explain,
        source: `Test ${lesson.title}`
      });
    }
    if (lessonRewriteText.trim()) {
      lessonRewriteLoading = true;
      renderPractice(container, ctx);
      lessonRewriteEval = await gradeSentenceAI(reading.rewriteTargetWord, lessonRewriteText);
      lessonRewriteLoading = false;
    }
    ctx.showToast('Đã chấm xong bài test 4 phần!', 'success');
    renderPractice(container, ctx);
  });
}

// ===== 1. DYNAMIC NON-REPEATING QUIZ =====
function buildFreshQuiz(count = 6) {
  const tested = new Set(store.state.testedHashes || []);
  const pool = [];

  // Vocab meaning questions
  const vocab = store.state.vocab;
  vocab.forEach((v) => {
    const distractors = vocab.filter((x) => x.id !== v.id).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.meaning);
    const opts = [v.meaning, ...distractors].sort(() => Math.random() - 0.5);
    pool.push({
      hash: `vm-${v.id}`,
      skill: 'Từ vựng',
      prompt: `Nghĩa tiếng Việt của từ "${v.korean}" là gì?`,
      options: opts,
      answer: opts.indexOf(v.meaning),
      explain: `${v.korean} [${analyzePhonetics(v.korean).phonetic}] = ${v.meaning}. ${v.tip || ''}`
    });
  });

  // Phonetic rule questions
  vocab.forEach((v) => {
    const ph = analyzePhonetics(v.korean);
    if (ph.phonetic !== v.korean) {
      const opts = [ `[${ph.phonetic}]`, `[${v.korean}]`, `[${v.korean.slice(0, -1)}어]`, `[${ph.phonetic}요]` ]
        .filter((x, i, a) => a.indexOf(x) === i)
        .sort(() => Math.random() - 0.5);
      pool.push({
        hash: `ph-${v.id}`,
        skill: 'Biến âm',
        prompt: `Cách phát âm chuẩn (biến âm) của từ "${v.korean}" là gì?`,
        options: opts,
        answer: opts.indexOf(`[${ph.phonetic}]`),
        explain: `${v.korean} → [${ph.phonetic}] (${ph.rulesApplied.map((r) => r.name).join(', ')})`
      });
    }
  });

  // Grammar questions
  GRAMMAR_LIST.forEach((g) => {
    g.exercises.forEach((ex, i) => {
      pool.push({
        hash: `gr-${g.id}-${i}`,
        skill: 'Ngữ pháp',
        prompt: ex.q,
        options: ex.options,
        answer: ex.answer,
        explain: ex.explain
      });
    });
  });

  // Prioritize untested items
  const fresh = pool.filter((q) => !tested.has(q.hash)).sort(() => Math.random() - 0.5);
  const older = pool.filter((q) => tested.has(q.hash)).sort(() => Math.random() - 0.5);
  const selected = [...fresh, ...older].slice(0, count);
  store.recordTestedHashes(selected.map((q) => q.hash));
  return selected;
}

function renderQuizTab(el, container, ctx) {
  if (!currentQuiz) {
    currentQuiz = buildFreshQuiz(6);
    quizAnswers = {};
    quizSubmitted = false;
  }

  const score = quizSubmitted
    ? currentQuiz.filter((q, i) => quizAnswers[i] === q.answer).length
    : 0;

  el.innerHTML = `
    <div class="hn-card p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-extrabold text-base text-[#172b30]">Trắc nghiệm tổng hợp (Tự động sinh đề mới không trùng)</h2>
          <p class="text-xs text-[#607377]">Trộn Từ vựng, Ngữ pháp dễ nhầm & Biến âm. Câu sai tự động đẩy vào Kho lỗi sai.</p>
        </div>
        <button id="btn-new-quiz" class="hn-btn-soft px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="shuffle" class="w-3.5 h-3.5"></i> Tạo đề mới
        </button>
      </div>

      ${quizSubmitted ? `
        <div class="p-4 rounded-xl ${score / currentQuiz.length >= 0.8 ? 'badge-sage' : 'badge-amber'} flex items-center justify-between">
          <div class="font-bold text-sm">Kết quả: ${score} / ${currentQuiz.length} câu đúng (${Math.round((score / currentQuiz.length) * 100)}%)</div>
          <button id="btn-retry-new-quiz" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">Sinh đề mới ngay</button>
        </div>
      ` : ''}

      <div class="space-y-3">
        ${currentQuiz.map((q, idx) => `
          <div class="p-4 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-sm kr text-[#172b30]">Câu ${idx + 1}: ${q.prompt}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-teal shrink-0">${q.skill}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${q.options.map((opt, oi) => {
                const picked = quizAnswers[idx] === oi;
                let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-white border-[#e1ebea] hover:border-[#15535e]';
                if (quizSubmitted) {
                  if (oi === q.answer) cls = 'bg-[#edf7f1] border-[#1c6b45] text-[#1c6b45] font-bold';
                  else if (picked && oi !== q.answer) cls = 'bg-[#fdf0ee] border-[#b43c32] text-[#b43c32]';
                }
                return `<button data-qpick="${idx}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
              }).join('')}
            </div>
            ${quizSubmitted ? `<div class="text-xs text-[#607377] pt-1">💡 ${q.explain}</div>` : ''}
          </div>
        `).join('')}
      </div>

      ${!quizSubmitted ? `
        <button id="btn-submit-quiz" class="w-full hn-btn-primary py-3 text-sm cursor-pointer">Nộp bài & Chấm điểm ngay</button>
      ` : ''}
    </div>
  `;

  const resetQuiz = () => {
    currentQuiz = buildFreshQuiz(6);
    quizAnswers = {};
    quizSubmitted = false;
    ctx.showToast('Đã sinh bộ đề trắc nghiệm mới!', 'success');
    renderPractice(container, ctx);
  };

  document.getElementById('btn-new-quiz')?.addEventListener('click', resetQuiz);
  document.getElementById('btn-retry-new-quiz')?.addEventListener('click', resetQuiz);
  el.querySelectorAll('[data-qpick]').forEach((b) =>
    b.addEventListener('click', () => {
      if (quizSubmitted) return;
      const [qi, oi] = b.dataset.qpick.split(':').map(Number);
      quizAnswers[qi] = oi;
      renderPractice(container, ctx);
    })
  );
  document.getElementById('btn-submit-quiz')?.addEventListener('click', () => {
    quizSubmitted = true;
    let wrong = 0;
    currentQuiz.forEach((q, i) => {
      if (quizAnswers[i] !== q.answer) {
        wrong += 1;
        store.logError({
          skill: q.skill,
          prompt: q.prompt,
          userAnswer: quizAnswers[i] != null ? q.options[quizAnswers[i]] : '(Bỏ trống)',
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: 'Trắc nghiệm tổng hợp'
        });
      }
    });
    if (wrong > 0) ctx.showToast(`Đã lưu ${wrong} câu sai vào Kho ghi chú & Lỗi sai!`, 'error');
    else ctx.showToast('Xuất sắc! Bạn đúng 100%!', 'success');
    renderPractice(container, ctx);
  });
}

// ===== 2. SENTENCE BUILDER WITH AI =====
function renderSentenceTab(el, container, ctx) {
  const candidates = store.state.vocab.filter((v) => v.status !== 'mastered');
  const pool = candidates.length ? candidates : store.state.vocab;
  const target = pool.find((v) => v.id === targetVocabId) || pool[0];
  targetVocabId = target.id;
  const ph = analyzePhonetics(target.korean);

  el.innerHTML = `
    <div class="hn-card p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-xs font-bold text-[#15535e] uppercase">Đặt câu cùng AI (Rubric chuẩn bản xứ)</div>
          <h2 class="font-extrabold text-base text-[#172b30]">Tự đặt 1 câu hoàn chỉnh với từ vựng bạn đang học</h2>
        </div>
        <button id="btn-next-target-word" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">Đổi từ khác →</button>
      </div>

      <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <span class="text-3xl">${target.emoji || '🇰🇷'}</span>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-2xl font-extrabold kr text-[#172b30]">${target.korean}</span>
              <span class="text-sm kr text-[#15535e] font-semibold">[${ph.phonetic}]</span>
            </div>
            <div class="text-sm font-semibold text-[#607377]">${target.meaning}</div>
          </div>
        </div>
        <button id="st-speak-word" class="hn-btn-outline p-2 cursor-pointer"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <label class="text-xs font-bold text-[#172b30]">Câu tiếng Hàn của bạn:</label>
          <button id="st-voice-btn" class="text-xs font-semibold text-[#15535e] flex items-center gap-1 cursor-pointer">
            <i data-lucide="mic" class="w-3.5 h-3.5"></i> Nhập bằng giọng nói
          </button>
        </div>
        <textarea id="st-input" rows="2" class="w-full p-3 text-base kr border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" placeholder="VD: 저는 매일 한국어를 열심히 공부해요.">${sentenceInput}</textarea>
        <button id="st-grade-btn" class="hn-btn-primary px-5 py-2.5 text-sm cursor-pointer ${sentenceLoading ? 'opacity-60' : ''}">
          ${sentenceLoading ? 'AI đang chấm điểm...' : '✨ Chấm điểm & Sửa tự nhiên như người Hàn'}
        </button>
      </div>

      ${sentenceResult ? `
        <div class="p-4 rounded-2xl border border-[#e1ebea] bg-white space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-extrabold text-base text-[#15535e]">Điểm tổng: ${sentenceResult.score} / 100</div>
            <div class="flex gap-2 text-xs">
              <span class="px-2 py-0.5 rounded-full badge-teal">Ngữ pháp: ${sentenceResult.criteria?.grammar ?? '-'}</span>
              <span class="px-2 py-0.5 rounded-full badge-indigo">Ngữ cảnh: ${sentenceResult.criteria?.context ?? '-'}</span>
              <span class="px-2 py-0.5 rounded-full badge-sage">Tự nhiên: ${sentenceResult.criteria?.naturalness ?? '-'}</span>
            </div>
          </div>
          <p class="text-xs text-[#607377]">${sentenceResult.comment || ''}</p>

          ${sentenceResult.grammar_fixes?.length ? `
            <div class="space-y-1.5">
              ${sentenceResult.grammar_fixes.map((f) => `
                <div class="p-2.5 rounded-xl badge-rose text-xs">
                  <strong>Lỗi:</strong> ${f.issue} → <strong>Sửa:</strong> ${f.fix}
                  <div class="opacity-85 mt-0.5">${f.reason}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div class="p-3 rounded-xl bg-[#fdf7e6] border border-[#f0dfa8]">
              <div class="text-[11px] font-bold text-[#8c6209] uppercase">1. Sửa tối thiểu cho đúng</div>
              <div class="kr font-bold text-sm text-[#172b30] mt-1">${sentenceResult.minimal_fix}</div>
            </div>
            <div class="p-3 rounded-xl bg-[#edf7f1] border border-[#c7e6d4]">
              <div class="text-[11px] font-bold text-[#1c6b45] uppercase">2. Cách người Hàn nói tự nhiên</div>
              <div class="kr font-bold text-sm text-[#172b30] mt-1">${sentenceResult.natural_version}</div>
              ${sentenceResult.natural_vi ? `<div class="text-xs text-[#1c6b45] mt-0.5">${sentenceResult.natural_vi}</div>` : ''}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  document.getElementById('st-speak-word')?.addEventListener('click', () => speakKorean(target.korean));
  document.getElementById('btn-next-target-word')?.addEventListener('click', () => {
    const idx = pool.findIndex((v) => v.id === target.id);
    targetVocabId = pool[(idx + 1) % pool.length].id;
    sentenceInput = '';
    sentenceResult = null;
    renderPractice(container, ctx);
  });
  document.getElementById('st-input')?.addEventListener('input', (e) => { sentenceInput = e.target.value; });
  document.getElementById('st-voice-btn')?.addEventListener('click', () => {
    startKoreanRecognition({
      onResult: (t) => { sentenceInput = t; renderPractice(container, ctx); },
      onError: (m) => ctx.showToast(m, 'error')
    });
  });
  document.getElementById('st-grade-btn')?.addEventListener('click', async () => {
    if (!sentenceInput.trim()) return ctx.showToast('Hãy nhập câu tiếng Hàn trước.', 'error');
    sentenceLoading = true;
    renderPractice(container, ctx);
    sentenceResult = await gradeSentenceAI(target, sentenceInput);
    sentenceLoading = false;
    if (sentenceResult.grammar_fixes?.length) {
      store.logError({
        skill: sentenceResult.error_category || 'Ngữ pháp',
        prompt: `Đặt câu với "${target.korean}": ${sentenceInput}`,
        userAnswer: sentenceInput,
        correctAnswer: sentenceResult.natural_version,
        explanation: sentenceResult.grammar_fixes[0].reason,
        source: 'Đặt câu cùng AI'
      });
    }
    renderPractice(container, ctx);
  });
}

// ===== 3. ROLE-PLAY NHẬP VAI =====
function renderRoleplayTab(el, container, ctx) {
  const scenario = ROLEPLAY_SCENARIOS.find((s) => s.id === rpScenarioId) || ROLEPLAY_SCENARIOS[0];
  if (!rpHistory.length || rpHistory[0]?.scenarioId !== scenario.id) {
    rpHistory = [{ scenarioId: scenario.id, role: 'ai', kr: scenario.opening.kr, vi: scenario.opening.vi }];
    rpEval = null;
  }

  const allUserText = rpHistory.filter((m) => m.role === 'user').map((m) => m.kr).join(' ');

  el.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div class="lg:col-span-4 hn-card p-4 space-y-2.5">
        <div class="text-xs font-bold text-[#607377] uppercase">Chọn tình huống nhập vai</div>
        ${ROLEPLAY_SCENARIOS.map((sc) => `
          <button data-rp-sc="${sc.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
            sc.id === scenario.id ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
          }">
            <div class="font-bold text-sm text-[#172b30]">${sc.emoji} ${sc.title}</div>
            <div class="text-[11px] text-[#607377] mt-0.5">${sc.aiRole} · ${sc.level}</div>
          </button>
        `).join('')}

        <div class="p-3 rounded-xl bg-[#fdf7e6] border border-[#f0dfa8] space-y-1.5 mt-2">
          <div class="text-[11px] font-bold text-[#8c6209] uppercase">Nhiệm vụ: Vận dụng từ đã học</div>
          <div class="flex flex-wrap gap-1.5">
            ${scenario.targetWords.map((w) => {
              const used = allUserText.includes(w) || allUserText.includes(w.replace(/다$/, ''));
              return `<span class="text-xs kr font-bold px-2 py-0.5 rounded-full ${used ? 'badge-sage' : 'bg-white border border-[#f0dfa8] text-[#8c6209]'}">${used ? '✓ ' : ''}${w}</span>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="lg:col-span-8 hn-card p-4 flex flex-col gap-3">
        <div class="flex items-center justify-between pb-2.5 border-b border-[#e1ebea]">
          <div>
            <div class="font-bold text-sm text-[#172b30]">${scenario.emoji} ${scenario.title}</div>
            <div class="text-xs text-[#607377]">${scenario.setting}</div>
          </div>
          <button id="rp-finish-btn" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">Kết thúc & Chấm điểm</button>
        </div>

        <div class="space-y-2.5 max-h-[45vh] overflow-y-auto p-1">
          ${rpHistory.map((m) => `
            <div class="flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}">
              <div class="max-w-[85%] p-3 rounded-2xl text-sm ${
                m.role === 'user' ? 'bg-[#15535e] text-white rounded-br-sm' : 'bg-[#f4f7f7] border border-[#e1ebea] text-[#172b30] rounded-bl-sm'
              }">
                <div class="kr font-semibold">${m.kr}</div>
                ${m.vi ? `<div class="text-xs opacity-75 mt-0.5">${m.vi}</div>` : ''}
                ${m.quick_tip ? `<div class="text-[11px] mt-1.5 pt-1.5 border-t border-white/20 text-[#f0dfa8]">💡 ${m.quick_tip}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        <form id="rp-form" class="flex gap-2 pt-2 border-t border-[#e1ebea]">
          <button type="button" id="rp-mic-btn" class="hn-btn-outline px-3 py-2 cursor-pointer" title="Nói tiếng Hàn"><i data-lucide="mic" class="w-4 h-4"></i></button>
          <input id="rp-input" type="text" placeholder="Trả lời bằng tiếng Hàn (lồng ghép từ mục tiêu)..." class="flex-1 px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" />
          <button type="submit" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer ${rpLoading ? 'opacity-50' : ''}">${rpLoading ? '...' : 'Gửi'}</button>
        </form>

        ${rpEval ? `
          <div class="p-4 rounded-xl bg-[#edf7f1] border border-[#c7e6d4] space-y-2 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-sm text-[#1c6b45]">Tổng kết Role-play: ${rpEval.score}/100</span>
              <span class="font-semibold text-[#1c6b45]">Từ mục tiêu: ${rpEval.used_target_words.length}/${scenario.targetWords.length}</span>
            </div>
            <p class="text-[#172b30]">${rpEval.summary}</p>
            <div class="p-2.5 rounded-lg bg-white border border-[#c7e6d4]">
              <span class="font-bold text-[#15535e]">Câu mẫu đắt giá chuẩn bản xứ:</span>
              <div class="kr font-bold text-sm mt-0.5">${rpEval.natural_version}</div>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-rp-sc]').forEach((b) =>
    b.addEventListener('click', () => {
      rpScenarioId = b.dataset.rpSc;
      rpHistory = [];
      rpEval = null;
      renderPractice(container, ctx);
    })
  );
  document.getElementById('rp-mic-btn')?.addEventListener('click', () => {
    startKoreanRecognition({
      onResult: (t) => { document.getElementById('rp-input').value = t; },
      onError: (m) => ctx.showToast(m, 'error')
    });
  });
  document.getElementById('rp-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = document.getElementById('rp-input').value.trim();
    if (!val || rpLoading) return;
    rpHistory.push({ scenarioId: scenario.id, role: 'user', kr: val });
    rpLoading = true;
    renderPractice(container, ctx);

    const res = await roleplayReplyAI(scenario, rpHistory, val);
    rpHistory[rpHistory.length - 1].quick_tip = res.quick_tip;
    rpHistory.push({ scenarioId: scenario.id, role: 'ai', kr: res.ai_kr, vi: res.ai_vi });
    rpLoading = false;
    speakKorean(res.ai_kr, 0.95);
    renderPractice(container, ctx);
  });
  document.getElementById('rp-finish-btn')?.addEventListener('click', async () => {
    rpEval = await evaluateRoleplayAI(scenario, rpHistory);
    renderPractice(container, ctx);
  });
}

// ===== 4. CHECKPOINT TEST (≥80% UNLOCKS NEXT GROUP) =====
function renderCheckpointTab(el, container, ctx) {
  if (!cpQuestions) {
    cpQuestions = buildFreshQuiz(5);
    cpAnswers = {};
    cpSubmitted = false;
  }
  const correctCount = cpSubmitted ? cpQuestions.filter((q, i) => cpAnswers[i] === q.answer).length : 0;
  const pct = Math.round((correctCount / cpQuestions.length) * 100);

  el.innerHTML = `
    <div class="hn-card p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-amber">Checkpoint Chặng ${checkpointGroup}</span>
          <h2 class="font-extrabold text-base text-[#172b30] mt-1">Bài kiểm tra mở khoá cụm bài tiếp theo (Yêu cầu ≥ 80%)</h2>
        </div>
        <button id="cp-reset" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">Đề Checkpoint khác</button>
      </div>

      ${cpSubmitted ? `
        <div class="p-4 rounded-xl ${pct >= 80 ? 'badge-sage' : 'badge-rose'} space-y-1">
          <div class="font-extrabold text-sm">${pct >= 80 ? `🎉 Đạt ${pct}% — Đã mở khoá Chặng ${checkpointGroup} trong Giáo trình!` : `Chưa đạt (${pct}% < 80%) — Các câu sai đã chuyển vào Kho lỗi sai để bạn ôn lại.`}</div>
        </div>
      ` : ''}

      <div class="space-y-3">
        ${cpQuestions.map((q, idx) => `
          <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2">
            <div class="font-bold text-sm kr">${idx + 1}. ${q.prompt}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${q.options.map((opt, oi) => {
                const picked = cpAnswers[idx] === oi;
                let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-white border-[#e1ebea]';
                if (cpSubmitted) {
                  if (oi === q.answer) cls = 'bg-[#edf7f1] border-[#1c6b45] text-[#1c6b45] font-bold';
                  else if (picked) cls = 'bg-[#fdf0ee] border-[#b43c32] text-[#b43c32]';
                }
                return `<button data-cppick="${idx}:${oi}" class="p-2 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      ${!cpSubmitted ? `<button id="cp-submit" class="w-full hn-btn-primary py-3 text-sm cursor-pointer">Nộp bài Checkpoint</button>` : ''}
    </div>
  `;

  el.querySelectorAll('[data-cppick]').forEach((b) =>
    b.addEventListener('click', () => {
      if (cpSubmitted) return;
      const [qi, oi] = b.dataset.cppick.split(':').map(Number);
      cpAnswers[qi] = oi;
      renderPractice(container, ctx);
    })
  );
  document.getElementById('cp-reset')?.addEventListener('click', () => {
    cpQuestions = buildFreshQuiz(5);
    cpAnswers = {};
    cpSubmitted = false;
    renderPractice(container, ctx);
  });
  document.getElementById('cp-submit')?.addEventListener('click', () => {
    cpSubmitted = true;
    const ok = cpQuestions.filter((q, i) => cpAnswers[i] === q.answer).length;
    const rate = Math.round((ok / cpQuestions.length) * 100);
    if (rate >= 80) {
      store.unlockCheckpoint(checkpointGroup);
      ctx.showToast(`Tuyệt vời! Đã mở khoá Chặng ${checkpointGroup}!`, 'success');
    } else {
      cpQuestions.forEach((q, i) => {
        if (cpAnswers[i] !== q.answer) {
          store.logError({
            skill: q.skill,
            prompt: q.prompt,
            userAnswer: cpAnswers[i] != null ? q.options[cpAnswers[i]] : '(Trống)',
            correctAnswer: q.options[q.answer],
            explanation: q.explain,
            source: `Checkpoint ${checkpointGroup}`
          });
        }
      });
      ctx.showToast('Chưa đạt 80%, hãy ôn lại các câu sai nhé!', 'error');
    }
    renderPractice(container, ctx);
  });
}

// ===== 5. FULL-LENGTH TOPIK I (70 CÂU) & TOPIK II KỲ 102 (OMR NAVIGATOR + 200Đ) =====
function renderTopikTab(el, container, ctx) {
  const baseExam = FULL_TOPIK_EXAMS[topikKey] || FULL_TOPIK_EXAMS.topik1_full70;
  const extraQs = topikExtraQuestions[topikKey] || [];
  const allQuestions = [...baseExam.questions, ...extraQs];
  const mins = String(Math.floor(topikSecondsLeft / 60)).padStart(2, '0');
  const secs = String(topikSecondsLeft % 60).padStart(2, '0');

  if (!topikTimerId && !topikSubmitted) {
    topikTimerId = setInterval(() => {
      if (topikSecondsLeft > 0) topikSecondsLeft -= 1;
      const tEl = document.getElementById('topik-clock');
      if (tEl) tEl.textContent = `${String(Math.floor(topikSecondsLeft / 60)).padStart(2, '0')}:${String(topikSecondsLeft % 60).padStart(2, '0')}`;
    }, 1000);
  }

  const visibleQuestions = allQuestions
    .map((q, origIdx) => ({ q, origIdx }))
    .filter(({ q }) => {
      if (topikFilterSection === 'listening') return Boolean(q.audio);
      if (topikFilterSection === 'reading') return !q.audio;
      return true;
    });

  const correctCount = topikSubmitted ? allQuestions.filter((q, i) => topikAnswers[i] === q.answer).length : 0;
  const scaledScore = Math.round((correctCount / allQuestions.length) * (baseExam.maxScore || 200));
  const topikGrade = baseExam.id === 'topik1_full70'
    ? (scaledScore >= 140 ? '🏆 Đạt TOPIK I — Cấp 2 (≥140/200đ)' : scaledScore >= 80 ? '🎖️ Đạt TOPIK I — Cấp 1 (≥80/200đ)' : 'Cần ôn thêm để đạt Cấp 1 (≥80đ)')
    : `Điểm quy đổi tham khảo: ${scaledScore}/${baseExam.maxScore}`;

  el.innerHTML = `
    <div class="hn-card p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e1ebea]">
        <div class="flex flex-wrap gap-1.5">
          ${Object.values(FULL_TOPIK_EXAMS).map((ex) => `
            <button data-topik-lv="${ex.id}" class="px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              topikKey === ex.id ? 'bg-[#15535e] text-white' : 'hn-btn-outline'
            }">${ex.badge}</button>
          `).join('')}
        </div>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1.5 rounded-xl badge-amber text-xs font-mono font-bold">⏱ <span id="topik-clock">${mins}:${secs}</span></span>
          <button id="topik-restart" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">Làm lại</button>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-extrabold text-base text-[#172b30]">${baseExam.title}</h2>
          <p class="text-xs text-[#607377]">Đã làm: <strong>${Object.keys(topikAnswers).length}/${allQuestions.length}</strong> câu · Bấm số câu trên phiếu OMR bên dưới để nhảy nhanh.</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button id="btn-topik-gen-ai" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer ${topikGenLoading ? 'opacity-60' : ''}">
            ${topikGenLoading ? 'Gemini đang tạo câu...' : '✨ Gemini tạo thêm câu TOPIK'}
          </button>
          <a href="https://onthitopik.com/tai-full-de-thi-va-dap-an-topik-102-moi-nhat-2026/" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1.5 text-xs">📥 Đề TOPIK 102 (onthitopik)</a>
          <a href="https://www.topikguide.com/previous-papers/" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1.5 text-xs">🌐 Kho PDF TOPIK Guide</a>
        </div>
      </div>

      <!-- Section Filter + OMR Answer Sheet Grid -->
      <div class="p-3.5 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex gap-1.5">
            <button data-tsec="all" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${topikFilterSection === 'all' ? 'bg-[#15535e] text-white' : 'bg-white text-[#607377]'}">Tất cả (${allQuestions.length})</button>
            <button data-tsec="listening" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${topikFilterSection === 'listening' ? 'bg-[#15535e] text-white' : 'bg-white text-[#607377]'}">🔊 Nghe (듣기)</button>
            <button data-tsec="reading" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${topikFilterSection === 'reading' ? 'bg-[#15535e] text-white' : 'bg-white text-[#607377]'}">📖 Đọc & Viết (읽기·쓰기)</button>
          </div>
          <span class="text-[11px] text-[#607377]">Phiếu OMR: Xanh = Đã chọn · Đỏ = Sai</span>
        </div>
        <div class="flex flex-wrap gap-1">
          ${allQuestions.map((q, idx) => {
            const answered = topikAnswers[idx] != null;
            let cls = answered ? 'bg-[#15535e] text-white' : 'bg-white text-[#607377] border border-[#e1ebea]';
            if (topikSubmitted) {
              cls = topikAnswers[idx] === q.answer ? 'bg-[#4c6b22] text-white' : 'bg-[#a83d5d] text-white';
            }
            return `<a href="#tq-${idx}" class="w-7 h-7 rounded-lg text-[11px] font-bold flex items-center justify-center ${cls}">${idx + 1}</a>`;
          }).join('')}
        </div>
      </div>

      ${topikSubmitted ? `
        <div class="p-4 rounded-2xl bg-[#f7ffe0] border border-[#dce8b0] space-y-1">
          <div class="font-extrabold text-base text-[#172b30]">Kết quả: ${correctCount}/${allQuestions.length} câu đúng · ${scaledScore}/${baseExam.maxScore} điểm</div>
          <div class="text-sm font-bold text-[#4c6b22]">${topikGrade}</div>
        </div>
      ` : ''}

      <div class="space-y-3">
        ${visibleQuestions.map(({ q, origIdx }) => `
          <div id="tq-${origIdx}" class="p-4 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2.5 scroll-mt-20">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">${q.part || q.skill || 'TOPIK'}</span>
              ${q.audio ? `
                <div class="flex gap-1.5">
                  <button data-topik-audio="${q.audio}|0.78" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">🐢 0.78x</button>
                  <button data-topik-audio="${q.audio}|0.95" class="hn-btn-soft px-3 py-1 text-xs flex items-center gap-1 cursor-pointer">🔊 Nghe câu ${origIdx + 1}</button>
                </div>
              ` : ''}
            </div>
            <div class="font-bold text-sm kr text-[#172b30]">Câu ${origIdx + 1}: ${q.prompt}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${q.options.map((opt, oi) => {
                const picked = topikAnswers[origIdx] === oi;
                let cls = picked ? 'bg-[#e7f2f3] border-[#15535e] font-bold' : 'bg-white border-[#e1ebea]';
                if (topikSubmitted) {
                  if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                  else if (picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                }
                return `<button data-tpick="${origIdx}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${oi + 1}. ${opt}</button>`;
              }).join('')}
            </div>
            ${topikSubmitted ? `
              <div class="text-xs text-[#607377] pt-1 space-y-0.5">
                ${q.audio ? `<div class="kr text-[#15535e] font-semibold">Script: ${q.audio}</div>` : ''}
                <div>📘 Giải thích: ${q.explain}</div>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>

      ${!topikSubmitted ? `<button id="topik-submit" class="w-full hn-btn-primary py-3 text-sm cursor-pointer">Nộp bài thi thử TOPIK (${allQuestions.length} câu) & Chấm thang điểm ${baseExam.maxScore}</button>` : ''}
    </div>
  `;

  el.querySelectorAll('[data-topik-lv]').forEach((b) =>
    b.addEventListener('click', () => {
      topikKey = b.dataset.topikLv;
      topikFilterSection = 'all';
      topikAnswers = {};
      topikSubmitted = false;
      topikSecondsLeft = FULL_TOPIK_EXAMS[topikKey].durationMinutes * 60;
      renderPractice(container, ctx);
    })
  );
  el.querySelectorAll('[data-tsec]').forEach((b) =>
    b.addEventListener('click', () => {
      topikFilterSection = b.dataset.tsec;
      renderPractice(container, ctx);
    })
  );
  document.getElementById('btn-topik-gen-ai')?.addEventListener('click', async () => {
    if (topikGenLoading) return;
    topikGenLoading = true;
    renderPractice(container, ctx);
    try {
      const q = await generateTopikQuestionAI(topikKey.startsWith('topik2') ? 'topik2' : 'topik1');
      if (!topikExtraQuestions[topikKey]) topikExtraQuestions[topikKey] = [];
      topikExtraQuestions[topikKey].push(q);
      ctx.showToast('Gemini đã sinh thêm 1 câu hỏi TOPIK mới vào cuối đề!', 'success');
    } catch (err) {
      ctx.showToast(err.message, 'error');
    }
    topikGenLoading = false;
    renderPractice(container, ctx);
  });
  el.querySelectorAll('[data-topik-audio]').forEach((b) =>
    b.addEventListener('click', () => {
      const [txt, rate] = b.dataset.topikAudio.split('|');
      speakKorean(txt, Number(rate) || 0.92);
    })
  );
  el.querySelectorAll('[data-tpick]').forEach((b) =>
    b.addEventListener('click', () => {
      if (topikSubmitted) return;
      const [qi, oi] = b.dataset.tpick.split(':').map(Number);
      topikAnswers[qi] = oi;
      renderPractice(container, ctx);
    })
  );
  document.getElementById('topik-restart')?.addEventListener('click', () => {
    topikAnswers = {};
    topikSubmitted = false;
    topikSecondsLeft = baseExam.durationMinutes * 60;
    renderPractice(container, ctx);
  });
  document.getElementById('topik-submit')?.addEventListener('click', () => {
    topikSubmitted = true;
    if (topikTimerId) { clearInterval(topikTimerId); topikTimerId = null; }
    const ok = allQuestions.filter((q, i) => topikAnswers[i] === q.answer).length;
    store.recordTopikResult({ exam: topikKey, score: ok, total: allQuestions.length });
    allQuestions.forEach((q, i) => {
      if (topikAnswers[i] !== q.answer) {
        store.logError({
          skill: q.part || q.skill || 'TOPIK',
          prompt: q.prompt,
          userAnswer: topikAnswers[i] != null ? q.options[topikAnswers[i]] : '(Trống)',
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: baseExam.title
        });
      }
    });
    ctx.showToast(`Hoàn thành đề TOPIK! Đạt ${ok}/${allQuestions.length} câu.`, 'success');
    renderPractice(container, ctx);
  });
}
