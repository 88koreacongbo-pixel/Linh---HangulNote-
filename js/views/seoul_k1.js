// View: Bài giảng Seoul K1 (Nhúng trực tiếp Video Record & Slide PDF từ Google Sheet + Bài tập ôn tập theo từng buổi)

import { SEOUL_K1_LECTURES, SEOUL_K1_META } from '../seoul_k1_lectures.js';
import { SEOUL_K1_DEEP_DATA, SEOUL_K1_VOCAB } from '../seoul_k1_summary.js';
import { SEOUL_K1_EXERCISES } from '../seoul_k1_exercises.js';
import { generateVideoSegmentDrillAI, speakKorean, startKoreanRecognition, startAudioRecorderOnly, gradeSentenceAI } from '../ai.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML, renderGrammarAndVocabAnalysisHTML } from '../reading_analyzer.js';
import { store } from '../store.js';

const VUONUOM_COURSE_URL = 'https://vuonuomkhupho.com/learn/66';

let selectedId = SEOUL_K1_LECTURES[0].id;
let viewMode = 'vuonuom_slide'; // 'vuonuom_slide' | 'vuonuom' | 'video' | 'slide' | 'both'
let pinVideoTop = false; // Sticky video on top for mobile while scrolling Slide/Notebook
let videoSize = 'md'; // 'sm' (170px) | 'md' (240px / compact) | 'lg' (full 16:9)
let showInlineNotebook = true; // Inline Notebook right inside Seoul K1!
let k1ActiveNoteId = null;
let showReviewPanel = true;
let showSummaryPanel = true;
let reviewAnswers = {}; // { [`${lecId}-${qi}`]: optionIdx }
let reviewTab = 'quiz'; // 'quiz' | 'reading' | 'writing'
let readShowVi = false;
let readLineShowVi = {}; // { [`${lecId}-${li}`]: bool }
let readPicked = {}; // { [`${lecId}-${qi}`]: optionIdx }
let readSpeechEval = null; // full passage eval
let readLineSpeechEval = {}; // { [`${lecId}-${li}`]: evalObj }
let readLineAudioUrl = {}; // { [`${lecId}-${li}`]: blobUrl }
let readFullAudioUrl = null;
let k1MicTarget = null; // null | 'full' | `line-${li}`
let k1MicHandle = null;
let k1RecTarget = null; // null | 'full' | `line-${li}`
let k1RecHandle = null;
let writeDrillVals = {}; // { [`${lecId}-${di}`]: string }
let writeDrillEvals = {}; // { [`${lecId}-${di}`]: detailedEval }
let writeDrillShowHint = {}; // { [`${lecId}-${di}`]: bool }
let writeFreeVals = {}; // { [`${lecId}-${fi}`]: string }
let writeFreeEvals = {}; // { [`${lecId}-${fi}`]: evalObj }
let writeFreeLoading = {}; // { [`${lecId}-${fi}`]: bool }
let writeFreeShowSample = {}; // { [`${lecId}-${fi}`]: bool }
let showGradeReport = {}; // { [lecId]: bool }
let personalSummaryNotes = {}; // { [lecId]: string }
let sessionLocalVideo = {}; // { [lecId]: blobUrl }
let sessionLocalSlide = {}; // { [lecId]: blobUrl }

function esc(s) {
  return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toEmbedVideoUrl(raw) {
  const s = (raw || '').trim();
  if (!s) return '';
  try {
    const u = new URL(s.startsWith('http') ? s : `https://${s}`);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      let vid = u.searchParams.get('v') || (host === 'youtu.be' ? u.pathname.slice(1).split('/')[0] : '');
      if (!vid) {
        const m = u.pathname.match(/\/(?:shorts|live|embed)\/([A-Za-z0-9_-]{11})/);
        if (m) vid = m[1];
      }
      if (vid) return `https://www.youtube-nocookie.com/embed/${vid}?rel=0`;
    }
    if (host.includes('drive.google.com')) {
      const m = u.pathname.match(/\/d\/([A-Za-z0-9_-]+)/);
      if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
    }
    return s;
  } catch {
    return s;
  }
}

function getSessionDeep(lec) {
  if (SEOUL_K1_DEEP_DATA[lec.id]) return SEOUL_K1_DEEP_DATA[lec.id];
  const bullets = lec.details.split('·').map((s) => s.trim()).filter(Boolean);
  return {
    summary: {
      takeaways: bullets.length ? bullets : [lec.title],
      formulas: [`Ghi chú công thức chính từ Slide PDF ${lec.session}.`],
      teacherNotes: [`Ghi lại các lưu ý đặc biệt cô giáo nhấn mạnh khi xem video ${lec.session}.`],
      goldExamples: [`Luyện nói 3 câu mẫu thuộc chủ đề "${lec.title}".`],
      traps: 'Chú ý tiểu từ, biến âm và khoảng trắng (띄어쓰기) khi luyện viết.'
    },
    reading: {
      kr: '저는 매일 한국어를 열심히 공부합니다. 수업이 끝난 후에 꼭 복습합니다.',
      vi: 'Mỗi ngày tôi chăm chỉ học tiếng Hàn. Sau khi tan học tôi nhất định ôn tập lại.',
      q: '이 사람은 수업이 끝난 후에 무엇을 합니까?',
      options: ['복습합니다.', '여행을 갑니다.', '영화를 봅니다.', '잠을 잡니다.'],
      answer: 0,
      explain: '"수업이 끝난 후에 꼭 복습합니다." (Nhất định ôn tập sau giờ học).'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Mỗi ngày tôi đều học tiếng Hàn."',
      expectedKr: '저는 매일 한국어를 공부해요.',
      promptFree: `Tự viết 2 câu tiếng Hàn vận dụng kiến thức của ${lec.session}: ${lec.title}.`
    }
  };
}

function getSessionExercises(lec, deep) {
  const bank = SEOUL_K1_EXERCISES[lec.id];
  if (bank) return bank;
  return {
    quiz: getReviewQuestions(lec),
    reading: {
      kr: deep.reading.kr,
      vi: deep.reading.vi,
      sentences: [{ kr: deep.reading.kr, vi: deep.reading.vi }],
      questions: [
        {
          q: deep.reading.q,
          options: deep.reading.options,
          answer: deep.reading.answer,
          explain: deep.reading.explain
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: deep.writing.translateVi,
          hint: deep.writing.expectedKr,
          expected: [deep.writing.expectedKr],
          explain: `Đáp án chuẩn: ${deep.writing.expectedKr}`
        }
      ],
      freePrompts: [
        {
          prompt: deep.writing.promptFree,
          keywords: [],
          sample: deep.writing.expectedKr
        }
      ]
    }
  };
}

function normalizeKr(s) {
  return (s || '').trim().replace(/[.?!,~·]+$/g, '').replace(/\s+/g, ' ').trim();
}

function stripSpacesAndPunct(s) {
  return (s || '').replace(/[\s.?!,~·]/g, '');
}

// Detailed token-by-token + spacing + character-level grader for structured Korean writing drills
function gradeKoreanDrill(userRaw, drill) {
  const user = (userRaw || '').trim();
  const candidates = drill.expected || [];
  const primary = candidates[0] || '';
  if (!user) {
    return {
      status: 'empty',
      score: 0,
      verdict: 'Chưa điền đáp án',
      spacingIssue: false,
      wordChecks: [],
      modelAnswer: primary,
      explain: drill.explain
    };
  }

  const normUser = normalizeKr(user);
  const compactUser = stripSpacesAndPunct(user);

  // Pick closest candidate
  let bestCand = primary;
  let exactMatch = false;
  let spacingOnlyIssue = false;

  for (const c of candidates) {
    if (normalizeKr(c) === normUser) {
      bestCand = c;
      exactMatch = true;
      break;
    }
    if (stripSpacesAndPunct(c) === compactUser) {
      bestCand = c;
      spacingOnlyIssue = true;
    }
  }

  if (exactMatch) {
    return {
      status: 'correct',
      score: 100,
      verdict: 'Chính xác tuyệt đối! (Đúng chính tả & khoảng trắng)',
      spacingIssue: false,
      wordChecks: normalizeKr(bestCand).split(' ').map((w) => ({ word: w, ok: true })),
      modelAnswer: bestCand,
      explain: drill.explain
    };
  }

  if (spacingOnlyIssue) {
    return {
      status: 'partial',
      score: 88,
      verdict: 'Đúng chữ nhưng sai khoảng trắng (띄어쓰기)!',
      spacingIssue: true,
      wordChecks: normalizeKr(bestCand).split(' ').map((w) => ({
        word: w,
        ok: normUser.split(' ').includes(w)
      })),
      modelAnswer: bestCand,
      explain: drill.explain
    };
  }

  // Word-level & character-level LCS similarity against primary candidate
  const expWords = normalizeKr(bestCand).split(' ').filter(Boolean);
  const usrWords = normUser.split(' ').filter(Boolean);
  const wordChecks = expWords.map((ew, idx) => {
    const exactHere = usrWords[idx] === ew || usrWords.includes(ew);
    return { word: ew, ok: exactHere, got: usrWords[idx] || '' };
  });

  const expChars = Array.from(stripSpacesAndPunct(bestCand));
  const usrChars = Array.from(compactUser);
  let matched = 0;
  const used = new Set();
  for (const ch of expChars) {
    const pos = usrChars.findIndex((uc, idx) => uc === ch && !used.has(idx));
    if (pos >= 0) {
      used.add(pos);
      matched++;
    }
  }
  const sim = expChars.length ? Math.round((matched / Math.max(expChars.length, usrChars.length)) * 100) : 0;
  const missingWords = wordChecks.filter((w) => !w.ok).map((w) => w.word);

  return {
    status: sim >= 75 ? 'partial' : 'wrong',
    score: sim,
    verdict: sim >= 75
      ? `Gần đúng (${sim}%) — kiểm tra lại: ${missingWords.join(', ')}`
      : `Chưa đúng (${sim}%) — đối chiếu từng từ với đáp án chuẩn bên dưới`,
    spacingIssue: false,
    wordChecks,
    missingWords,
    modelAnswer: bestCand,
    explain: drill.explain
  };
}

function computeSessionGradeReport(lec, ex) {
  // 1. Quiz
  const qTotal = ex.quiz.length;
  let qAnswered = 0;
  let qCorrect = 0;
  const qWrongs = [];
  ex.quiz.forEach((q, qi) => {
    const picked = reviewAnswers[`${lec.id}-${qi}`];
    if (picked != null) {
      qAnswered++;
      if (picked === q.answer) qCorrect++;
      else {
        qWrongs.push({
          idx: qi,
          label: `Trắc nghiệm · Câu ${qi + 1} (${q.type || 'Ôn tập'})`,
          prompt: q.q,
          yours: q.options[picked],
          correct: q.options[q.answer],
          explain: q.explain
        });
      }
    }
  });

  // 2. Reading Comprehension + Pronunciation
  const rQs = ex.reading.questions || [];
  let rAnswered = 0;
  let rCorrect = 0;
  const rWrongs = [];
  rQs.forEach((rq, ri) => {
    const picked = readPicked[`${lec.id}-${ri}`];
    if (picked != null) {
      rAnswered++;
      if (picked === rq.answer) rCorrect++;
      else {
        rWrongs.push({
          idx: ri,
          label: `Đọc hiểu · Câu ${ri + 1}`,
          prompt: rq.q,
          yours: rq.options[picked],
          correct: rq.options[rq.answer],
          explain: rq.explain
        });
      }
    }
  });

  const lineScores = (ex.reading.sentences || [])
    .map((_, li) => readLineSpeechEval[`${lec.id}-${li}`]?.score)
    .filter((s) => typeof s === 'number');
  const speechScore = readSpeechEval?.score ?? (lineScores.length ? Math.round(lineScores.reduce((a, b) => a + b, 0) / lineScores.length) : null);

  // 3. Writing Drills + Free Writing
  const wDrills = ex.writing.drills || [];
  let wAnswered = 0;
  let wScoreSum = 0;
  const wWrongs = [];
  wDrills.forEach((d, di) => {
    const ev = writeDrillEvals[`${lec.id}-${di}`];
    if (ev && ev.status !== 'empty') {
      wAnswered++;
      wScoreSum += ev.score;
      if (ev.score < 100) {
        wWrongs.push({
          idx: di,
          label: `Luyện viết · Bài ${di + 1} (${d.tag})`,
          prompt: d.prompt,
          yours: writeDrillVals[`${lec.id}-${di}`] || '(trống)',
          correct: ev.modelAnswer,
          explain: `${ev.verdict}. ${ev.explain}`
        });
      }
    }
  });

  const freeScores = (ex.writing.freePrompts || [])
    .map((_, fi) => writeFreeEvals[`${lec.id}-${fi}`]?.score)
    .filter((s) => typeof s === 'number');
  const freeAvg = freeScores.length ? Math.round(freeScores.reduce((a, b) => a + b, 0) / freeScores.length) : null;

  const qPct = qTotal ? Math.round((qCorrect / qTotal) * 100) : 0;
  const rPct = rQs.length ? Math.round((rCorrect / rQs.length) * 100) : 0;
  const wPct = wDrills.length ? Math.round(wScoreSum / wDrills.length) : 0;

  // Weighted overall score across completed + total items
  const totalItems = qTotal + rQs.length + wDrills.length;
  const doneItems = qAnswered + rAnswered + wAnswered;
  const earnedWeighted = qCorrect * 100 + rCorrect * 100 + wScoreSum;
  const overallScore = totalItems ? Math.round(earnedWeighted / totalItems) : 0;
  const rank = overallScore >= 90 ? 'Xuất sắc 🏆' : overallScore >= 75 ? 'Giỏi 🌟' : overallScore >= 55 ? 'Khá 👍' : 'Cần ôn thêm 📌';

  return {
    qTotal, qAnswered, qCorrect, qPct, qWrongs,
    rTotal: rQs.length, rAnswered, rCorrect, rPct, rWrongs, speechScore,
    wTotal: wDrills.length, wAnswered, wPct, wWrongs, freeAvg,
    totalItems, doneItems, overallScore, rank,
    allWrongs: [...qWrongs, ...rWrongs, ...wWrongs]
  };
}

// Video-Segment Mastery Drill state ("Luyện đoạn video này đến lúc thành thạo")
let segTimestamp = '';
let segTopic = '';
let segCount = 10;
let segDrillLoading = false;
let activeDrill = null; // { segmentTitle, questions: [], answers: {}, round: 1, mastered: false }
let masteredSegments = []; // string[]

function getReviewQuestions(lec) {
  if (lec.reviewQuiz && lec.reviewQuiz.length) return lec.reviewQuiz;
  if (SEOUL_K1_EXERCISES[lec.id]?.quiz?.length) return SEOUL_K1_EXERCISES[lec.id].quiz;
  return [
    {
      q: `Nội dung trọng tâm của ${lec.session} (${lec.title}) là gì?`,
      options: [lec.details.split('·')[0].trim(), 'Học chữ Hán cổ', 'Luyện thi viết luận 700 chữ', 'Không có nội dung trên'],
      answer: 0,
      explain: `Trọng tâm ${lec.session}: ${lec.details}`
    }
  ];
}

export function renderSeoulK1(container, ctx) {
  const lec = SEOUL_K1_LECTURES.find((x) => x.id === selectedId) || SEOUL_K1_LECTURES[0];
  const deep = getSessionDeep(lec);
  const ex = getSessionExercises(lec, deep);
  const quiz = ex.quiz;
  const reading = ex.reading;
  const writing = ex.writing;
  const report = computeSessionGradeReport(lec, ex);
  const customMap = store.state.settings.seoulCustomVideos || {};
  const customRawUrl = customMap[lec.id] || '';
  const customEmbed = customRawUrl ? toEmbedVideoUrl(customRawUrl) : '';
  const localBlob = sessionLocalVideo[lec.id] || '';
  const customSlideMap = store.state.settings.seoulCustomSlides || {};
  const customSlideRawUrl = customSlideMap[lec.id] || '';
  const customSlideEmbed = customSlideRawUrl ? toEmbedVideoUrl(customSlideRawUrl) : '';
  const localSlideBlob = sessionLocalSlide[lec.id] || '';
  const effectiveSlideEmbed = localSlideBlob || customSlideEmbed || lec.slideEmbed || '';
  const readyCount = SEOUL_K1_LECTURES.filter((x) => x.slideEmbed || customSlideMap[x.id] || sessionLocalSlide[x.id]).length;
  const allNotes = store.state.notes || [];
  if (!k1ActiveNoteId || !allNotes.some((n) => n.id === k1ActiveNoteId)) {
    k1ActiveNoteId = allNotes[0]?.id || null;
  }
  const activeNote = allNotes.find((n) => n.id === k1ActiveNoteId);

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left: 20-Session Roadmap List -->
      <div class="lg:col-span-4 hn-card p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[#15535e] uppercase">Khóa Tiếng Hàn K1 (Seoul)</div>
            <div class="text-[11px] text-[#607377]">Slide Vườn Ươm: <strong>${readyCount}/${SEOUL_K1_LECTURES.length}</strong> buổi</div>
          </div>
          <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="hn-btn-primary px-2.5 py-1 text-[11px]" title="Mở khoá học trên Vườn Ươm Khu Phố">🎓 Vườn Ươm</a>
        </div>

        <div class="p-2.5 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-[11px] text-[#165363] space-y-1">
          <div class="font-bold">🎓 Nguồn video & slide: Vườn Ươm Khu Phố (Khóa 66)</div>
          <div>Tách rõ <strong>📄 Slide Vườn Ươm</strong> và <strong>📘 Sách Seoul theo bài</strong>, kèm <strong>Vở ghi</strong> và nút <strong>📌 Ghim video</strong>!</div>
        </div>

        <div class="space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
          ${SEOUL_K1_LECTURES.map((item) => {
            const active = item.id === lec.id;
            const hasSlide = Boolean(item.slideEmbed || customSlideMap[item.id] || sessionLocalSlide[item.id]);
            const hasBook = Boolean(item.bookEmbed);
            return `
              <button data-k1-id="${item.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
                active ? 'bg-[#e7f2f3] border-[#15535e] shadow-xs' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
              }">
                <div class="flex items-center justify-between gap-1.5">
                  <span class="text-xs font-extrabold text-[#15535e]">${item.session}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${hasSlide ? 'badge-sage' : hasBook ? 'badge-teal' : 'badge-amber'}">
                    ${hasSlide ? '📄 Slide Vườn Ươm' : hasBook ? '📘 Sách + Tóm tắt' : `⏳ ${item.date}`}
                  </span>
                </div>
                <div class="font-bold text-xs sm:text-sm text-[#172b30] mt-1">${item.title}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Right: Embedded Video Record + Vườn Ươm Portal + Slide + Inline Notebook + Instant Review Exercises -->
      <div id="k1-workspace" class="lg:col-span-8 space-y-4 scroll-mt-20">
        <div class="hn-card p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#e1ebea]">
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${lec.session} · ${lec.date}</span>
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">Giáo trình Seoul</span>
              </div>
              <h2 class="text-lg sm:text-xl font-extrabold text-[#172b30] mt-1.5">${lec.title}</h2>
              <p class="text-xs text-[#607377] mt-0.5">${lec.details}</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button id="k1-toggle-inline-nb" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${showInlineNotebook ? 'bg-[#15535e] text-white' : 'hn-btn-soft'}">
                📓 ${showInlineNotebook ? 'Đang hiện Vở ghi' : 'Mở Vở ghi ngay dưới'}
              </button>
              <button id="k1-toggle-summary" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">
                ${showSummaryPanel ? '🙈 Ẩn tóm tắt' : '📋 Tóm tắt buổi học'}
              </button>
              <button id="k1-toggle-review" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">
                ${showReviewPanel ? '🙈 Ẩn ôn tập' : '📝 Ôn tập 3 kỹ năng'}
              </button>
              ${lec.btvnUrl ? `<a href="${lec.btvnUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-3 py-1.5 text-xs">📎 BTVN</a>` : ''}
            </div>
          </div>

          <!-- Media Source Mode Switcher -->
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              <button data-k1-mode="vuonuom_slide" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'vuonuom_slide' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎓 Vườn Ươm + 📄 Slide</button>
              <button data-k1-mode="slide" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'slide' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">📄 Slide Vườn Ươm</button>
              ${lec.bookEmbed ? `<button data-k1-mode="book" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'book' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">📘 Sách Seoul (theo bài)</button>` : ''}
              <button data-k1-mode="vuonuom" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'vuonuom' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎓 Chỉ Vườn Ươm</button>
              <button data-k1-mode="both" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'both' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎬 Video riêng + 📄 Slide</button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
              <div class="inline-flex items-center rounded-lg border border-[#e1ebea] bg-white overflow-hidden">
                ${[
                  { id: 'sm', label: 'Nhỏ' },
                  { id: 'md', label: 'Vừa' },
                  { id: 'lg', label: 'To' }
                ].map((sz) => `
                  <button data-k1-vsize="${sz.id}" class="px-2 py-1 font-bold cursor-pointer ${videoSize === sz.id ? 'bg-[#15535e] text-white' : 'text-[#607377] hover:bg-[#f6f4f0]'}">${sz.label}</button>
                `).join('')}
              </div>
              <button id="k1-pin-video" class="px-2.5 py-1 rounded-lg font-bold cursor-pointer ${pinVideoTop ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}" title="Ghim khung video trên cùng khi cuộn xem Slide hoặc ghi Vở trên điện thoại">
                📌 ${pinVideoTop ? 'Đang ghim' : 'Ghim Video'}
              </button>
              <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="text-[#15535e] font-bold hover:underline">↗️ Vườn Ươm</a>
            </div>
          </div>

          <div class="space-y-4">
            ${(viewMode === 'vuonuom' || viewMode === 'vuonuom_slide') ? `
              <div class="${pinVideoTop ? 'sticky top-2 z-20 shadow-lg' : ''} p-3 rounded-2xl bg-white border border-[#e1ebea] space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-xs font-extrabold text-[#15535e]">🎓 Vườn Ươm Khu Phố — Khóa 66</div>
                  <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="hn-btn-primary px-3 py-1 text-[11px] shrink-0">↗️ Mở tab ngoài (Đăng nhập Google)</a>
                </div>
                <div class="${videoSize === 'sm' ? 'h-[175px]' : videoSize === 'md' ? 'h-[250px] sm:h-[310px]' : 'aspect-video'} rounded-xl overflow-hidden border border-[#e1ebea] bg-black transition-all">
                  <iframe class="w-full h-full" src="${VUONUOM_COURSE_URL}" title="Vườn Ươm Khu Phố - Khóa 66" allow="autoplay; fullscreen" allowfullscreen></iframe>
                </div>
              </div>
            ` : ''}

            ${(viewMode === 'both' || viewMode === 'video') ? (
              localBlob ? `
                <div class="${pinVideoTop ? 'sticky top-2 z-20 bg-white p-2 rounded-2xl shadow-lg border border-[#e1ebea]' : ''} space-y-1.5">
                  <div class="text-xs font-bold text-[#15535e]">🎬 Video từ máy — ${lec.session}: ${lec.title}</div>
                  <div class="${videoSize === 'sm' ? 'h-[175px]' : videoSize === 'md' ? 'h-[250px] sm:h-[310px]' : 'aspect-video'} rounded-xl overflow-hidden border border-[#e1ebea] bg-black shadow-sm transition-all">
                    <video src="${localBlob}" controls class="w-full h-full"></video>
                  </div>
                </div>
              ` : (customEmbed || lec.videoEmbed) ? `
                <div class="${pinVideoTop ? 'sticky top-2 z-20 bg-white p-2 rounded-2xl shadow-lg border border-[#e1ebea]' : ''} space-y-1.5">
                  <div class="text-xs font-bold text-[#15535e]">🎬 Video — ${lec.session}: ${lec.title} ${customEmbed ? '(Link riêng)' : '(Drive)'}</div>
                  <div class="${videoSize === 'sm' ? 'h-[175px]' : videoSize === 'md' ? 'h-[250px] sm:h-[310px]' : 'aspect-video'} rounded-xl overflow-hidden border border-[#e1ebea] bg-black shadow-sm transition-all">
                    <iframe class="w-full h-full" loading="lazy" src="${customEmbed || lec.videoEmbed}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                  </div>
                </div>
              ` : `
                <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] text-center space-y-2">
                  <div class="font-bold text-sm text-[#172b30]">${lec.session} chưa có link video trực tiếp</div>
                  <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="inline-block hn-btn-primary px-4 py-2 text-xs">🎓 Xem trên Vườn Ươm Khu Phố (Khóa 66)</a>
                </div>
              `
            ) : ''}

            ${(viewMode === 'vuonuom_slide' || viewMode === 'both' || viewMode === 'slide') ? (
              effectiveSlideEmbed ? `
                <div class="space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="text-xs font-bold text-[#15535e]">📄 Slide bài giảng Vườn Ươm — ${lec.session}</div>
                    <div class="flex items-center gap-2">
                      ${lec.bookEmbed ? `<button id="k1-switch-to-book" class="text-[11px] text-[#15535e] font-semibold hover:underline cursor-pointer">📘 Xem Sách Seoul bài này</button>` : ''}
                      <a href="${localSlideBlob || customSlideRawUrl || lec.slideUrl || effectiveSlideEmbed}" target="_blank" rel="noopener" class="text-[11px] text-[#607377] font-semibold hover:underline">↗️ Mở Slide toàn màn hình</a>
                    </div>
                  </div>
                  <div class="h-[400px] sm:h-[480px] rounded-2xl overflow-hidden border border-[#e1ebea] bg-[#fdfbf7] shadow-sm">
                    <iframe class="w-full h-full" loading="lazy" src="${effectiveSlideEmbed}" allow="autoplay"></iframe>
                  </div>
                </div>
              ` : `
                <div class="p-4 rounded-2xl bg-[#fdfbf7] border border-dashed border-[#c7d6d5] space-y-3">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div class="text-xs font-extrabold text-[#15535e]">📄 Slide bài giảng Vườn Ươm — ${lec.session}</div>
                      <p class="text-xs text-[#607377] mt-1">Slide Vườn Ươm của <strong>${lec.session}</strong> nằm trong cổng Vườn Ươm (chưa có file PDF tách sẵn). Bạn có thể tải PDF từ Vườn Ươm rồi mở ngay tại đây, hoặc dán link Drive Slide Vườn Ươm:</p>
                    </div>
                    ${lec.bookEmbed ? `<button id="k1-switch-to-book" class="hn-btn-soft px-3 py-1.5 text-xs font-bold cursor-pointer shrink-0">📘 Xem Sách Seoul bài này</button>` : ''}
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <label class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">
                      📁 Chọn PDF Slide Vườn Ươm từ máy
                      <input id="k1-local-slide" type="file" accept="application/pdf" class="hidden" />
                    </label>
                    <input id="k1-custom-slide-url" type="text" value="${esc(customSlideRawUrl)}" placeholder="Hoặc dán link Drive Slide Vườn Ươm của ${lec.session}..." class="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-[#e1ebea] rounded-xl bg-white" />
                    <button id="k1-save-custom-slide" class="hn-btn-outline px-3 py-1.5 text-xs font-bold cursor-pointer">Lưu link Slide</button>
                  </div>
                </div>
              `
            ) : ''}

            ${viewMode === 'book' && lec.bookEmbed ? `
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-xs font-bold text-[#15535e]">📘 Sách Giáo trình Seoul+ (Cắt riêng theo bài) — ${lec.title}</div>
                  <a href="${lec.bookEmbed.replace('/preview', '/view')}" target="_blank" rel="noopener" class="text-[11px] text-[#607377] font-semibold hover:underline">↗️ Mở Sách toàn màn hình</a>
                </div>
                <div class="h-[420px] sm:h-[500px] rounded-2xl overflow-hidden border border-[#e1ebea] bg-[#fdfbf7] shadow-sm">
                  <iframe class="w-full h-full" loading="lazy" src="${lec.bookEmbed}" allow="autoplay"></iframe>
                </div>
              </div>
            ` : ''}

            <!-- Inline Notebook right under Video & Slide (Shows all saved pages!) -->
            ${showInlineNotebook ? `
              <div class="p-4 rounded-2xl bg-[#fbfaf8] border-2 border-[#e9bcc8] space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="text-xs font-extrabold text-[#15535e]">📓 Vở ghi bài ngay trong buổi học (Tự lưu & Đồng bộ)</div>
                    <div class="text-[11px] text-[#607377]">Chọn 1 trong ${allNotes.length} trang vở đã lưu bên dưới hoặc tạo trang mới cho ${lec.session}.</div>
                  </div>
                  <div class="flex gap-1.5">
                    <button id="k1-nb-new-session" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">+ Trang ${lec.session}</button>
                    <button id="k1-open-notebook" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">⬓ Mở vở nổi</button>
                  </div>
                </div>

                <!-- Saved Notebook Pages Pills -->
                <div class="space-y-1">
                  <div class="text-[11px] font-bold text-[#607377]">📚 Các trang vở đã lưu (${allNotes.length}):</div>
                  <div class="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    ${allNotes.map((n) => `
                      <button data-k1-pick-note="${n.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition border ${
                        n.id === k1ActiveNoteId ? 'bg-[#15535e] text-white border-[#15535e]' : 'bg-white text-[#172b30] border-[#e1ebea] hover:bg-[#f9edf1]'
                      }">📄 ${esc(n.title)}</button>
                    `).join('')}
                  </div>
                </div>

                ${activeNote ? `
                  <div class="space-y-2">
                    <div class="flex gap-1.5">
                      <input id="k1-nb-title" type="text" value="${esc(activeNote.title)}" class="flex-1 px-3 py-1.5 text-xs font-bold border border-[#e1ebea] rounded-xl bg-white" />
                      <button id="k1-nb-kb" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">⌨️ Phím Hàn</button>
                      <button id="k1-nb-save" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">💾 Lưu vở</button>
                    </div>
                    <textarea id="k1-nb-body" rows="6" placeholder="Ghi bài giảng ${lec.session} tại đây..." class="w-full p-3 text-sm kr border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" style="background-color:#ffffff; background-image: repeating-linear-gradient(transparent, transparent 27px, #efe6e1 28px); line-height: 28px;">${esc(activeNote.content)}</textarea>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <!-- Custom Video / MP4 Override for this Session -->
            <details class="rounded-xl border border-[#e1ebea] bg-[#fdfbf7] text-xs">
              <summary class="px-3 py-2 font-semibold text-[#607377] cursor-pointer select-none">🔗 Gắn link video riêng (YouTube không công khai / Drive mở / File MP4 tải sẵn trên điện thoại) cho ${lec.session}</summary>
              <div class="p-3 pt-2 border-t border-[#e1ebea] flex flex-wrap items-center gap-2">
                <input id="k1-custom-vid-url" type="text" value="${customRawUrl}" placeholder="Dán link video (YouTube, Drive mới, MP4...) cho ${lec.session}..." class="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-[#e1ebea] rounded-xl bg-white" />
                <button id="k1-save-custom-vid" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">Lưu video</button>
                <label class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">
                  📁 Chọn MP4 trên máy
                  <input id="k1-local-vid" type="file" accept="video/*" class="hidden" />
                </label>
              </div>
            </details>
          </div>

          <!-- Post-Video Structured Lesson Summary & 1-Click Save to Notes Bank -->
          ${showSummaryPanel ? renderSummaryBoxHTML(lec, deep.summary, personalSummaryNotes[lec.id] || '') : ''}
        </div>

        <!-- Video-Segment Mastery Drill Generator ("Ở đoạn này của video, cho tôi thật nhiều bài tập đến lúc thành thạo") -->
        <div class="hn-card p-5 space-y-4 border-2 border-[#ca6180] bg-[#fdfbf7]">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">🎯 Luyện đoạn video đến lúc THÀNH THẠO (100%)</span>
              <h3 class="font-extrabold text-base text-[#172b30] mt-1">Đang xem đoạn nào trong video thấy khó? Tạo ngay 10–15 bài tập khoan sâu!</h3>
              <p class="text-xs text-[#607377]">Nhập phút trong video + nội dung đoạn đó (hoặc bấm chọn nhanh chủ điểm bên dưới) → làm lặp lại các câu sai cho tới khi đạt <strong>100% thành thạo</strong>.</p>
            </div>
            ${masteredSegments.length ? `<span class="text-xs font-bold px-2.5 py-1 rounded-full badge-sage">🏆 Đã thành thạo: ${masteredSegments.length} đoạn</span>` : ''}
          </div>

          <!-- Quick Topic Chips from this Lecture -->
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-bold text-[#607377]">Chọn nhanh đoạn của ${lec.session}:</span>
            ${lec.details.split('·').map((ch) => ch.trim()).filter(Boolean).map((ch) => `
              <button data-seg-chip="${ch}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                segTopic === ch ? 'bg-[#ca6180] text-white' : 'bg-white border border-[#f0d7df] text-[#2b1d23] hover:bg-[#fdebf0]'
              }">${ch}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input id="seg-time" type="text" value="${segTimestamp}" placeholder="Phút (VD: 24:15)" class="sm:col-span-3 px-3 py-2 text-xs border border-[#f0d7df] rounded-xl bg-white" />
            <input id="seg-topic" type="text" value="${segTopic}" placeholder="Nội dung đoạn video (VD: cách dùng 이/가 아니에요, số đếm...)" class="sm:col-span-6 px-3 py-2 text-xs border border-[#f0d7df] rounded-xl bg-white" />
            <select id="seg-count" class="sm:col-span-3 px-2.5 py-2 text-xs font-bold border border-[#f0d7df] rounded-xl bg-white">
              <option value="5" ${segCount === 5 ? 'selected' : ''}>5 câu nhanh</option>
              <option value="10" ${segCount === 10 ? 'selected' : ''}>10 câu (Chuẩn)</option>
              <option value="15" ${segCount === 15 ? 'selected' : ''}>15 câu (Luyện sâu)</option>
            </select>
          </div>

          <button id="seg-generate-btn" class="w-full hn-btn-primary py-2.5 text-xs sm:text-sm cursor-pointer ${segDrillLoading ? 'opacity-60' : ''}">
            ${segDrillLoading ? 'Đang tạo bộ bài tập luyện thành thạo...' : `🎯 Tạo ${segCount} bài tập ôn tập cho đoạn này (Luyện đến thành thạo)`}
          </button>

          ${activeDrill ? renderMasteryDrillHTML(activeDrill) : ''}
        </div>

        <!-- Complete 3-Part Review Suite (Trắc nghiệm + Luyện Đọc + Luyện Viết + Chấm điểm chi tiết) -->
        ${showReviewPanel ? `
          <div class="hn-card p-4 sm:p-5 space-y-4 border-2 border-[#15535e]">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-sage">Bộ bài tập bám sát ${lec.session} (${report.totalItems} bài + Viết tự do)</span>
                  <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${report.overallScore >= 75 ? 'badge-sage' : report.doneItems > 0 ? 'badge-amber' : 'badge-teal'}">
                    ${report.doneItems}/${report.totalItems} đã làm · ${report.overallScore}/100
                  </span>
                </div>
                <h3 class="font-extrabold text-base text-[#172b30] mt-1">📝 Bài tập ôn tập & Chấm chi tiết — ${lec.session}: ${lec.title}</h3>
              </div>
              <div class="flex flex-wrap gap-1.5">
                <button id="k1-rev-kb" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">⌨️ Phím Hàn</button>
                <button id="k1-grade-all-btn" class="hn-btn-primary px-3 py-1.5 text-xs font-bold cursor-pointer">✅ Chấm điểm chi tiết</button>
              </div>
            </div>

            <!-- Unified Live Scoreboard Strip -->
            <div class="grid grid-cols-3 gap-2 text-center text-xs">
              <div class="p-2.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea]">
                <div class="text-[10px] font-bold text-[#607377] uppercase">1. Trắc nghiệm</div>
                <div class="font-extrabold text-sm text-[#172b30] mt-0.5">${report.qCorrect}/${report.qTotal} đúng</div>
                <div class="text-[10px] text-[#607377]">Đã làm ${report.qAnswered}/${report.qTotal}</div>
              </div>
              <div class="p-2.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea]">
                <div class="text-[10px] font-bold text-[#607377] uppercase">2. Đọc hiểu & Đọc</div>
                <div class="font-extrabold text-sm text-[#172b30] mt-0.5">${report.rCorrect}/${report.rTotal} câu</div>
                <div class="text-[10px] text-[#607377]">${report.speechScore != null ? `Phát âm: ${report.speechScore}/100` : 'Chưa chấm đọc'}</div>
              </div>
              <div class="p-2.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea]">
                <div class="text-[10px] font-bold text-[#607377] uppercase">3. Luyện viết</div>
                <div class="font-extrabold text-sm text-[#172b30] mt-0.5">${report.wAnswered}/${report.wTotal} bài</div>
                <div class="text-[10px] text-[#607377]">TB: ${report.wPct}/100${report.freeAvg != null ? ` · Tự do ${report.freeAvg}` : ''}</div>
              </div>
            </div>

            <!-- Detailed Grading Report Panel (Phiếu chấm điểm chi tiết) -->
            ${showGradeReport[lec.id] ? renderGradeReportHTML(lec, report) : ''}

            <!-- 3 Skill Tabs: Trắc nghiệm | Luyện Đọc | Luyện Viết -->
            <div class="grid grid-cols-3 gap-2">
              ${[
                { id: 'quiz', label: `1. Trắc nghiệm (${quiz.length})` },
                { id: 'reading', label: `2. Luyện Đọc (${reading.questions.length})` },
                { id: 'writing', label: `3. Luyện Viết (${writing.drills.length + writing.freePrompts.length})` }
              ].map((t) => `
                <button data-k1-rtab="${t.id}" class="py-2 px-2 rounded-xl text-xs font-bold cursor-pointer ${
                  reviewTab === t.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
                }">${t.label}</button>
              `).join('')}
            </div>

            ${reviewTab === 'quiz' ? `
              <div class="space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span class="text-[#607377]">Tổng cộng <strong>${quiz.length} câu</strong> bám sát ${lec.session} · Bấm chọn đáp án để chấm ngay & xem giải thích chi tiết.</span>
                  ${report.qWrongs.length ? `<button id="k1-retry-quiz-wrong" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">🔁 Làm lại ${report.qWrongs.length} câu sai</button>` : ''}
                </div>
                ${quiz.map((q, qi) => {
                  const key = `${lec.id}-${qi}`;
                  const picked = reviewAnswers[key];
                  const isCorrect = picked != null && picked === q.answer;
                  return `
                    <div class="p-4 rounded-xl border ${picked != null ? (isCorrect ? 'border-[#b9d999] bg-[#f7ffe0]/40' : 'border-[#f0bccb] bg-[#fdebf0]/40') : 'border-[#e1ebea] bg-[#f9fbfb]'} space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-1.5">
                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full badge-teal">${q.type || 'Ôn tập'}</span>
                        ${picked != null ? `<span class="text-[11px] font-extrabold ${isCorrect ? 'text-[#4c6b22]' : 'text-[#a83d5d]'}">${isCorrect ? '✓ Chính xác' : '✗ Chưa đúng'}</span>` : ''}
                      </div>
                      <div class="font-bold text-sm kr text-[#172b30]">Câu ${qi + 1}: ${q.q}</div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${q.options.map((opt, oi) => {
                          let cls = 'bg-white border-[#e1ebea] hover:border-[#15535e]';
                          if (picked != null) {
                            if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                            else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                          }
                          return `<button data-k1-ans="${qi}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                        }).join('')}
                      </div>
                      ${picked != null ? `
                        <div class="p-2.5 rounded-lg bg-white/90 border border-[#e1ebea] text-xs text-[#2b1d23] leading-relaxed">
                          <strong>💡 Giải thích chi tiết:</strong> ${q.explain}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : reviewTab === 'reading' ? `
              <div class="space-y-4">
                <!-- Per-Sentence Reading Practice & Grading -->
                <div class="space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-[#15535e] uppercase">A. Luyện đọc & Chấm từng câu (${(reading.sentences || []).length} câu · Chạm từ để tra)</span>
                    <button id="k1-read-vi" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">${readShowVi ? '🙈 Ẩn tất cả dịch' : '🇻🇳 Hiện tất cả dịch'}</button>
                  </div>
                  ${(reading.sentences || []).map((s, li) => {
                    const lKey = `${lec.id}-${li}`;
                    const lPh = analyzePhonetics(s.kr);
                    const lEval = readLineSpeechEval[lKey];
                    const lAudio = readLineAudioUrl[lKey];
                    const isMic = k1MicTarget === `line-${li}`;
                    const isRec = k1RecTarget === `line-${li}`;
                    const showViLine = readShowVi || readLineShowVi[lKey];
                    return `
                      <div class="p-3.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] space-y-2">
                        <div class="flex items-start justify-between gap-2">
                          <div class="space-y-0.5 flex-1">
                            <div class="kr text-base font-bold text-[#172b30] leading-relaxed">${makeInteractiveKorean(s.kr)}</div>
                            <div class="kr text-xs text-[#15535e]">[${lPh.phonetic}]</div>
                            ${showViLine ? `<div class="text-xs text-[#607377] pt-1">🇻🇳 ${s.vi}</div>` : ''}
                          </div>
                          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-[#e1ebea] text-[#607377] shrink-0">Câu ${li + 1}</span>
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                          <button data-k1-line-play="${li}" class="hn-btn-soft px-2.5 py-1 text-[11px] cursor-pointer">🔊 Mẫu</button>
                          <button data-k1-line-vi="${li}" class="hn-btn-outline px-2.5 py-1 text-[11px] cursor-pointer">🇻🇳 Dịch</button>
                          <button data-k1-line-rec="${li}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${isRec ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-outline'}">${isRec ? '⏹ Dừng thu' : '🎙️ Thu nghe lại'}</button>
                          <button data-k1-line-mic="${li}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${isMic ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-primary'}">${isMic ? '⏹ Dừng & Chấm' : '🎤 Chấm đọc'}</button>
                        </div>
                        ${isMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a83d5d] font-semibold">🎙️ Đang nghe câu ${li + 1}... <span id="k1-line-interim-${li}" class="kr text-[#2b1d23]">(Đọc rõ rồi dừng)</span></div>` : ''}
                        ${lAudio && !lEval?.audioUrl ? `
                          <div class="p-2 rounded-lg bg-white border border-[#e1ebea] flex flex-wrap items-center gap-2 text-xs">
                            <span class="font-bold text-[#15535e]">🎧 Giọng bạn:</span>
                            <audio controls src="${lAudio}" class="h-7 flex-1 min-w-[180px]"></audio>
                          </div>
                        ` : ''}
                        ${lEval ? renderSpeechEvalCardHTML(lEval, { compact: true }) : ''}
                      </div>
                    `;
                  }).join('')}
                </div>

                <!-- Full Passage Reading & Grading -->
                <div class="p-4 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-[#15535e] uppercase">B. Chấm đọc cả đoạn văn</span>
                    <div class="flex flex-wrap gap-1.5">
                      <button id="k1-read-play" class="hn-btn-soft px-3 py-1 text-xs cursor-pointer">🔊 Nghe cả đoạn</button>
                      <button id="k1-read-rec" class="px-3 py-1 rounded-xl text-xs font-semibold cursor-pointer ${k1RecTarget === 'full' ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-outline'}">${k1RecTarget === 'full' ? '⏹ Dừng thu' : '🎙️ Thu nghe lại'}</button>
                      <button id="k1-read-mic" class="px-3 py-1 rounded-xl text-xs font-bold cursor-pointer ${k1MicTarget === 'full' ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-primary'}">${k1MicTarget === 'full' ? '⏹ Dừng & Chấm' : '🎤 Chấm cả đoạn'}</button>
                    </div>
                  </div>
                  ${k1MicTarget === 'full' ? `<div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a83d5d] font-semibold">🎙️ Đang nghe bạn đọc cả đoạn... <span id="k1-live-interim" class="kr text-[#2b1d23]">(Đọc rõ rồi bấm ⏹ Dừng & Chấm)</span></div>` : ''}
                  ${readFullAudioUrl && !readSpeechEval?.audioUrl ? `
                    <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] flex flex-wrap items-center gap-2 text-xs">
                      <span class="font-bold text-[#15535e]">🎧 Nghe lại bản thu cả đoạn:</span>
                      <audio controls src="${readFullAudioUrl}" class="h-8 flex-1 min-w-[200px]"></audio>
                    </div>
                  ` : ''}
                  ${readSpeechEval ? renderSpeechEvalCardHTML(readSpeechEval, { compact: false }) : ''}
                </div>

                ${renderGrammarAndVocabAnalysisHTML(reading.kr)}

                <!-- Multi-Question Reading Comprehension -->
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold text-[#15535e] uppercase">C. Câu hỏi đọc hiểu (${report.rCorrect}/${report.rTotal} đúng)</span>
                  </div>
                  ${reading.questions.map((rq, ri) => {
                    const rKey = `${lec.id}-${ri}`;
                    const picked = readPicked[rKey];
                    const isCorrect = picked != null && picked === rq.answer;
                    return `
                      <div class="p-4 rounded-xl border ${picked != null ? (isCorrect ? 'border-[#b9d999] bg-[#f7ffe0]/40' : 'border-[#f0bccb] bg-[#fdebf0]/40') : 'border-[#e1ebea] bg-white'} space-y-2">
                        <div class="flex items-center justify-between gap-2">
                          <div class="font-bold text-sm kr text-[#172b30]">Câu đọc hiểu ${ri + 1}: ${rq.q}</div>
                          ${picked != null ? `<span class="text-[11px] font-extrabold shrink-0 ${isCorrect ? 'text-[#4c6b22]' : 'text-[#a83d5d]'}">${isCorrect ? '✓ Đúng' : '✗ Sai'}</span>` : ''}
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          ${rq.options.map((opt, oi) => {
                            let cls = 'bg-[#f9fbfb] border-[#e1ebea] hover:border-[#15535e]';
                            if (picked != null) {
                              if (oi === rq.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                              else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                            }
                            return `<button data-k1-rans="${ri}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                          }).join('')}
                        </div>
                        ${picked != null ? `<div class="text-xs text-[#2b1d23] p-2 rounded-lg bg-white/90 border border-[#e1ebea]"><strong>💡 Giải thích:</strong> ${rq.explain}</div>` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : `
              <div class="space-y-4">
                <!-- Structured Writing Drills with Detailed Grading -->
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="text-xs font-extrabold text-[#15535e] uppercase">A. Bài tập viết có chấm chi tiết từng từ & khoảng trắng (${writing.drills.length} bài)</div>
                    <div class="text-[11px] text-[#607377]">Gõ tiếng Hàn rồi bấm <strong>✓ Chấm câu</strong> hoặc <strong>✅ Chấm tất cả bài viết</strong> để xem phân tích lỗi.</div>
                  </div>
                  <button id="k1-w-check-all" class="hn-btn-primary px-3.5 py-1.5 text-xs font-bold cursor-pointer">✅ Chấm tất cả bài viết</button>
                </div>

                ${writing.drills.map((d, di) => {
                  const dKey = `${lec.id}-${di}`;
                  const val = writeDrillVals[dKey] || '';
                  const ev = writeDrillEvals[dKey];
                  const showHint = writeDrillShowHint[dKey];
                  return `
                    <div class="p-4 rounded-xl border ${ev ? (ev.status === 'correct' ? 'border-[#b9d999] bg-[#f7ffe0]/40' : ev.status === 'partial' ? 'border-[#f0d399] bg-[#fff8e7]/60' : 'border-[#f0bccb] bg-[#fdebf0]/40') : 'border-[#e1ebea] bg-[#fdfbf7]'} space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-1.5">
                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full badge-teal">Bài ${di + 1} · ${d.tag}</span>
                        ${ev ? `<span class="text-xs font-extrabold ${ev.score === 100 ? 'text-[#4c6b22]' : ev.score >= 75 ? 'text-[#9a6300]' : 'text-[#a83d5d]'}">Điểm: ${ev.score}/100</span>` : ''}
                      </div>
                      <div class="text-sm font-bold text-[#172b30]">${d.prompt}</div>
                      <input data-k1-w-input="${di}" type="text" value="${esc(val)}" placeholder="Gõ đáp án tiếng Hàn (bấm ⌨️ Phím Hàn nếu cần)..." class="w-full px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]" />
                      <div class="flex flex-wrap items-center gap-2">
                        <button data-k1-w-check="${di}" class="hn-btn-soft px-3 py-1.5 text-xs font-bold cursor-pointer">✓ Chấm câu này</button>
                        <button data-k1-w-hint="${di}" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">${showHint ? '🙈 Ẩn gợi ý' : '💡 Gợi ý'}</button>
                        ${showHint ? `<span class="text-xs kr text-[#15535e] font-semibold">Gợi ý: ${d.hint}</span>` : ''}
                      </div>
                      ${ev ? `
                        <div class="p-3 rounded-xl bg-white border border-[#e1ebea] text-xs space-y-2">
                          <div class="font-extrabold ${ev.score === 100 ? 'text-[#4c6b22]' : ev.score >= 75 ? 'text-[#9a6300]' : 'text-[#a83d5d]'}">
                            ${ev.score === 100 ? '✅' : ev.score >= 75 ? '⚠️' : '❌'} ${ev.verdict}
                          </div>
                          ${ev.wordChecks?.length ? `
                            <div class="flex flex-wrap items-center gap-1">
                              <span class="text-[11px] text-[#607377] mr-1">Đối chiếu từng từ:</span>
                              ${ev.wordChecks.map((w) => `
                                <span class="px-2 py-0.5 rounded-md kr font-bold ${w.ok ? 'badge-sage' : 'badge-rose'}">${w.ok ? '✓' : '✗'} ${w.word}</span>
                              `).join('')}
                            </div>
                          ` : ''}
                          <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#f0f0f0]">
                            <div>🎯 Đáp án chuẩn: <strong class="kr text-sm text-[#15535e]">${ev.modelAnswer}</strong></div>
                            <button data-speak-word="${ev.modelAnswer}" class="hn-btn-soft px-2 py-0.5 text-[11px] cursor-pointer">🔊 Nghe chuẩn</button>
                          </div>
                          <div class="text-[#607377]">💡 <strong>Giải thích:</strong> ${ev.explain}</div>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}

                <!-- Guided Free Writing Prompts with Inline Detailed Grading -->
                <div class="space-y-3 pt-2 border-t border-[#e1ebea]">
                  <div class="text-xs font-extrabold text-[#15535e] uppercase">B. Tự viết câu vận dụng & Chấm sửa tự nhiên (${writing.freePrompts.length} đề)</div>
                  ${writing.freePrompts.map((fp, fi) => {
                    const fKey = `${lec.id}-${fi}`;
                    const fVal = writeFreeVals[fKey] || '';
                    const fEval = writeFreeEvals[fKey];
                    const fLoad = writeFreeLoading[fKey];
                    const fSample = writeFreeShowSample[fKey];
                    return `
                      <div class="p-4 rounded-xl border border-[#e1ebea] bg-white space-y-2.5">
                        <div class="font-bold text-xs sm:text-sm text-[#172b30]">Đề tự viết ${fi + 1}: ${fp.prompt}</div>
                        ${fp.keywords?.length ? `
                          <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span class="text-[#607377] font-semibold">Từ khóa gợi ý:</span>
                            ${fp.keywords.map((kw) => {
                              const used = fVal.includes(kw);
                              return `<span class="px-2 py-0.5 rounded-full kr font-bold ${used ? 'badge-sage' : 'bg-[#f4f7f7] text-[#607377]'}">${used ? '✓' : '○'} ${kw}</span>`;
                            }).join('')}
                          </div>
                        ` : ''}
                        <textarea data-k1-w-free="${fi}" rows="3" placeholder="Viết câu tiếng Hàn của bạn tại đây..." class="w-full p-3 text-sm kr border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]">${esc(fVal)}</textarea>
                        <div class="flex flex-wrap gap-2">
                          <button data-k1-w-grade="${fi}" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer ${fLoad ? 'opacity-60' : ''}">
                            ${fLoad ? 'Đang chấm chi tiết...' : '✨ Chấm chi tiết & Sửa tự nhiên'}
                          </button>
                          <button data-k1-w-sample="${fi}" class="hn-btn-outline px-3 py-2 text-xs cursor-pointer">${fSample ? '🙈 Ẩn bài mẫu' : '👁️ Xem bài mẫu'}</button>
                        </div>
                        ${fSample ? `
                          <div class="p-2.5 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-xs flex flex-wrap items-center justify-between gap-2">
                            <div><strong>📖 Bài mẫu tham khảo:</strong> <span class="kr font-bold text-[#15535e]">${fp.sample}</span></div>
                            <button data-speak-word="${fp.sample}" class="hn-btn-soft px-2 py-0.5 text-[11px] cursor-pointer">🔊 Nghe</button>
                          </div>
                        ` : ''}
                        ${fEval ? `
                          <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] text-xs space-y-2.5">
                            <div class="p-2.5 rounded-lg border ${
                              fEval.is_correct === 'correct'
                                ? 'bg-[#edf7f1] border-[#b6dfc6] text-[#1c6b45]'
                                : fEval.is_correct === 'almost'
                                  ? 'bg-[#fdf7e6] border-[#f0dfa8] text-[#7a5508]'
                                  : 'bg-[#fdebf0] border-[#f3b6c6] text-[#a43d5d]'
                            } space-y-1">
                              <div class="flex items-center justify-between gap-2">
                                <span class="font-extrabold text-xs sm:text-sm">Bước 1 · ${fEval.verdict_title || `Điểm bài viết: ${fEval.score}/100`}</span>
                                <span class="px-2 py-0.5 rounded-full bg-white/80 text-[#172b30] font-bold tabular-nums">${fEval.score}/100</span>
                              </div>
                              <div class="leading-relaxed">${fEval.verdict_detail || fEval.comment || ''}</div>
                            </div>
                            ${(fEval.grammar_fixes || []).length ? `
                              <div class="space-y-1">
                                ${fEval.grammar_fixes.map((gf) => `
                                  <div class="p-2 rounded-lg badge-rose">
                                    <strong>${gf.issue}</strong> → <span class="kr font-bold">${gf.fix}</span>
                                    <div class="opacity-85 mt-0.5">${gf.reason}</div>
                                  </div>
                                `).join('')}
                              </div>
                            ` : ''}
                            <div class="p-2.5 rounded-lg bg-[#edf7f1] border border-[#c7e6d4] space-y-1">
                              <div class="font-bold text-[#1c6b45] uppercase text-[10px]">💡 Bước 2 · Gợi ý nên viết gì / Cách viết tự nhiên hơn</div>
                              ${fEval.suggestion_guide ? `<div class="text-[#172b30]">${fEval.suggestion_guide}</div>` : ''}
                              ${fEval.natural_version ? `<div class="kr font-bold text-[#15535e]">${fEval.natural_version}</div>` : ''}
                              ${fEval.natural_vi ? `<div class="text-[11px] text-[#607377]">🇻🇳 ${fEval.natural_vi}</div>` : ''}
                            </div>
                          </div>
                        ` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `}
          </div>
        ` : ''}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-k1-id]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedId = b.dataset.k1Id;
      showReviewPanel = true;
      segTopic = '';
      segTimestamp = '';
      activeDrill = null;
      readSpeechEval = null;
      renderSeoulK1(container, ctx);
      ctx.scrollToWorkspace?.('k1-workspace');
    })
  );
  document.getElementById('k1-toggle-inline-nb')?.addEventListener('click', () => {
    showInlineNotebook = !showInlineNotebook;
    renderSeoulK1(container, ctx);
  });
  container.querySelectorAll('[data-k1-vsize]').forEach((b) =>
    b.addEventListener('click', () => {
      videoSize = b.dataset.k1Vsize;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-pin-video')?.addEventListener('click', () => {
    pinVideoTop = !pinVideoTop;
    ctx.showToast(pinVideoTop ? '📌 Đã ghim khung Video trên cùng — bạn có thể cuộn xem Slide & ghi Vở bên dưới!' : 'Đã bỏ ghim khung Video.');
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-nb-new-session')?.addEventListener('click', () => {
    store.addNote({
      title: `Seoul K1 · ${lec.session}: ${lec.title}`,
      content: `• Từ mới:\n• Ngữ pháp:\n• Ví dụ:\n`,
      tag: 'Vở ghi Seoul K1'
    });
    k1ActiveNoteId = store.state.notes[0].id;
    ctx.showToast(`Đã tạo trang vở mới cho ${lec.session}!`, 'success');
    renderSeoulK1(container, ctx);
  });
  const saveK1InlineNote = (silent = false) => {
    const n = store.state.notes.find((x) => x.id === k1ActiveNoteId);
    if (!n) return;
    const tEl = document.getElementById('k1-nb-title');
    const bEl = document.getElementById('k1-nb-body');
    if (tEl) n.title = tEl.value.trim() || n.title;
    if (bEl) n.content = bEl.value;
    store.save();
    if (!silent) ctx.showToast('💾 Đã lưu trang vở!', 'success');
  };
  container.querySelectorAll('[data-k1-pick-note]').forEach((b) =>
    b.addEventListener('click', () => {
      saveK1InlineNote(true);
      k1ActiveNoteId = b.dataset.k1PickNote;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-nb-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));
  document.getElementById('k1-nb-save')?.addEventListener('click', () => {
    saveK1InlineNote(false);
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-nb-body')?.addEventListener('blur', () => saveK1InlineNote(true));
  document.getElementById('k1-save-custom-vid')?.addEventListener('click', () => {
    const val = document.getElementById('k1-custom-vid-url')?.value.trim() || '';
    const map = { ...(store.state.settings.seoulCustomVideos || {}) };
    if (val) map[lec.id] = val;
    else delete map[lec.id];
    store.updateSettings({ seoulCustomVideos: map });
    viewMode = 'video';
    ctx.showToast(val ? `Đã lưu link video riêng cho ${lec.session}!` : `Đã xoá link video riêng của ${lec.session}.`, 'success');
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-local-vid')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    sessionLocalVideo[lec.id] = URL.createObjectURL(file);
    viewMode = 'video';
    ctx.showToast(`Đã tải video "${file.name}" cho ${lec.session}!`, 'success');
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-switch-to-book')?.addEventListener('click', () => {
    viewMode = 'book';
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-save-custom-slide')?.addEventListener('click', () => {
    const val = document.getElementById('k1-custom-slide-url')?.value.trim() || '';
    const map = { ...(store.state.settings.seoulCustomSlides || {}) };
    if (val) map[lec.id] = val;
    else delete map[lec.id];
    store.updateSettings({ seoulCustomSlides: map });
    ctx.showToast(val ? `Đã lưu link Slide Vườn Ươm cho ${lec.session}!` : `Đã xoá link Slide riêng của ${lec.session}.`, 'success');
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-local-slide')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    sessionLocalSlide[lec.id] = URL.createObjectURL(file);
    ctx.showToast(`Đã mở Slide Vườn Ươm "${file.name}" cho ${lec.session}!`, 'success');
    renderSeoulK1(container, ctx);
  });
  container.querySelectorAll('[data-speak-word]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
  );
  container.querySelectorAll('[data-seg-chip]').forEach((b) =>
    b.addEventListener('click', () => {
      segTopic = b.dataset.segChip;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('seg-time')?.addEventListener('input', (e) => { segTimestamp = e.target.value; });
  document.getElementById('seg-topic')?.addEventListener('input', (e) => { segTopic = e.target.value; });
  document.getElementById('seg-count')?.addEventListener('change', (e) => { segCount = Number(e.target.value); renderSeoulK1(container, ctx); });

  const startNewDrill = async () => {
    const topic = segTopic.trim() || lec.title;
    segDrillLoading = true;
    renderSeoulK1(container, ctx);
    try {
      const res = await generateVideoSegmentDrillAI(`${lec.session}: ${lec.title}`, segTimestamp.trim(), topic, segCount);
      activeDrill = {
        segmentTitle: res.segmentTitle,
        source: res.source,
        questions: res.questions,
        answers: {},
        round: (activeDrill?.round || 0) + 1
      };
      ctx.showToast(`Đã tạo ${res.questions.length} bài tập cho đoạn "${topic}"!`, 'success');
    } catch (err) {
      ctx.showToast(err.message, 'error');
    }
    segDrillLoading = false;
    renderSeoulK1(container, ctx);
  };

  document.getElementById('seg-generate-btn')?.addEventListener('click', startNewDrill);

  container.querySelectorAll('[data-md-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      if (!activeDrill) return;
      const [qi, oi] = b.dataset.mdAns.split(':').map(Number);
      if (activeDrill.answers[qi] != null) return;
      activeDrill.answers[qi] = oi;
      const q = activeDrill.questions[qi];
      if (oi !== q.answer) {
        store.logError({
          skill: `Đoạn video (${lec.session})`,
          prompt: q.q,
          userAnswer: q.options[oi],
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: activeDrill.segmentTitle
        });
      }
      // Check if round finished with 100%
      const total = activeDrill.questions.length;
      const answered = Object.keys(activeDrill.answers).length;
      const correct = activeDrill.questions.filter((x, i) => activeDrill.answers[i] === x.answer).length;
      if (answered === total && correct === total && !masteredSegments.includes(activeDrill.segmentTitle)) {
        masteredSegments.push(activeDrill.segmentTitle);
        ctx.showToast(`🏆 Xuất sắc! Bạn đã THÀNH THẠO 100% đoạn "${activeDrill.segmentTitle}"!`, 'success');
      }
      renderSeoulK1(container, ctx);
    })
  );

  document.getElementById('md-retry-wrong')?.addEventListener('click', () => {
    if (!activeDrill) return;
    const wrongQs = activeDrill.questions.filter((q, i) => activeDrill.answers[i] !== q.answer);
    if (!wrongQs.length) return;
    activeDrill = {
      ...activeDrill,
      questions: wrongQs,
      answers: {},
      round: activeDrill.round + 1
    };
    ctx.showToast(`Luyện lại ${wrongQs.length} câu vừa sai cho đến khi đúng 100%!`);
    renderSeoulK1(container, ctx);
  });

  document.getElementById('md-gen-more')?.addEventListener('click', startNewDrill);
  container.querySelectorAll('[data-k1-mode]').forEach((b) =>
    b.addEventListener('click', () => {
      viewMode = b.dataset.k1Mode;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-toggle-summary')?.addEventListener('click', () => {
    showSummaryPanel = !showSummaryPanel;
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-personal-note')?.addEventListener('input', (e) => {
    personalSummaryNotes[lec.id] = e.target.value;
  });
  document.getElementById('k1-save-summary-note')?.addEventListener('click', () => {
    const sum = deep.summary;
    const vocabList = SEOUL_K1_VOCAB[lec.id] || [];
    const extra = (personalSummaryNotes[lec.id] || '').trim();
    const content = [
      `📌 ${lec.session}: ${lec.title} (${lec.date})`,
      '',
      ...(vocabList.length ? [
        '📚 1. TỪ VỰNG TRỌNG TÂM:',
        ...vocabList.map((v) => `• ${v.kr}: ${v.vi} (${v.cat})`),
        ''
      ] : []),
      '📐 2. NGỮ PHÁP & CÔNG THỨC CHI TIẾT:',
      ...sum.takeaways.map((t) => `• ${t}`),
      ...sum.formulas.map((f) => `• ${f}`),
      '',
      '💬 MẪU CÂU VÀNG:',
      ...sum.goldExamples.map((e) => `• ${e}`),
      '',
      '⚠️ 3. CÁC PHẦN CẦN CHÚ Ý (CÔ GIÁO NHẤN MẠNH & BẪY HAY SAI):',
      ...(sum.teacherNotes || []).map((n) => `★ ${n}`),
      `⚠️ Lỗi hay mắc phải: ${sum.traps}`,
      ...(extra ? ['', '✍️ GHI CHÚ RIÊNG CỦA BẠN:', extra] : [])
    ].join('\n');
    store.addNote({
      title: `Tóm tắt Seoul K1 · ${lec.session}: ${lec.title}`,
      content,
      tag: 'Tóm tắt bài giảng'
    });
    ctx.showToast(`💾 Đã lưu trọn bộ (Từ vựng + Ngữ pháp + Chú ý) ${lec.session} vào Kho ghi chú!`, 'success');
  });
  container.querySelectorAll('[data-k1-ex-spk]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.k1ExSpk.replace(/\(.*?\)|\[.*?\]/g, ''), 0.88))
  );
  container.querySelectorAll('[data-k1-rtab]').forEach((b) =>
    b.addEventListener('click', () => { reviewTab = b.dataset.k1Rtab; renderSeoulK1(container, ctx); })
  );
  document.getElementById('k1-rev-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));

  // Grade ALL button (grades any typed writing drills + toggles Detailed Grade Report)
  document.getElementById('k1-grade-all-btn')?.addEventListener('click', () => {
    writing.drills.forEach((d, di) => {
      const key = `${lec.id}-${di}`;
      const val = (writeDrillVals[key] || '').trim();
      if (val) {
        writeDrillEvals[key] = gradeKoreanDrill(val, d);
      }
    });
    showGradeReport[lec.id] = !showGradeReport[lec.id];
    renderSeoulK1(container, ctx);
  });

  document.getElementById('k1-close-report')?.addEventListener('click', () => {
    showGradeReport[lec.id] = false;
    renderSeoulK1(container, ctx);
  });

  const retryWrongItems = (scope = 'all') => {
    if (scope === 'all' || scope === 'quiz') {
      quiz.forEach((q, qi) => {
        const key = `${lec.id}-${qi}`;
        if (reviewAnswers[key] != null && reviewAnswers[key] !== q.answer) delete reviewAnswers[key];
      });
    }
    if (scope === 'all') {
      reading.questions.forEach((rq, ri) => {
        const key = `${lec.id}-${ri}`;
        if (readPicked[key] != null && readPicked[key] !== rq.answer) delete readPicked[key];
      });
      writing.drills.forEach((d, di) => {
        const key = `${lec.id}-${di}`;
        if (writeDrillEvals[key] && writeDrillEvals[key].score < 100) delete writeDrillEvals[key];
      });
      showGradeReport[lec.id] = false;
    }
    ctx.showToast('🔁 Đã mở lại các câu sai để bạn làm lại cho tới khi đạt 100%!', 'success');
    renderSeoulK1(container, ctx);
  };

  document.getElementById('k1-retry-all-wrong')?.addEventListener('click', () => retryWrongItems('all'));
  document.getElementById('k1-retry-quiz-wrong')?.addEventListener('click', () => retryWrongItems('quiz'));

  document.getElementById('k1-save-report-note')?.addEventListener('click', () => {
    const lines = [
      `📊 PHIẾU CHẤM ĐIỂM — ${lec.session}: ${lec.title}`,
      `Tổng điểm: ${report.overallScore}/100 (${report.rank}) · Hoàn thành: ${report.doneItems}/${report.totalItems}`,
      `• Trắc nghiệm: ${report.qCorrect}/${report.qTotal} (${report.qPct}%)`,
      `• Đọc hiểu: ${report.rCorrect}/${report.rTotal} (${report.rPct}%)${report.speechScore != null ? ` · Phát âm: ${report.speechScore}/100` : ''}`,
      `• Luyện viết: ${report.wPct}/100 (${report.wAnswered}/${report.wTotal} bài)`,
      ''
    ];
    if (report.allWrongs.length) {
      lines.push('❌ CÁC CÂU CẦN ÔN LẠI:');
      report.allWrongs.forEach((w, idx) => {
        lines.push(`${idx + 1}. [${w.label}] ${w.prompt}`);
        lines.push(`   - Bạn làm: ${w.yours}`);
        lines.push(`   - Đáp án chuẩn: ${w.correct}`);
        lines.push(`   - Giải thích: ${w.explain}`);
      });
    } else {
      lines.push('🏆 Xuất sắc! Không có câu sai nào trong phần đã làm.');
    }
    store.addNote({
      title: `Phiếu chấm ${lec.session} (${report.overallScore}/100)`,
      content: lines.join('\n'),
      tag: 'Phiếu chấm điểm'
    });
    ctx.showToast(`💾 Đã lưu phiếu chấm điểm ${lec.session} vào Vở ghi!`, 'success');
  });

  // Per-sentence Reading actions
  container.querySelectorAll('[data-k1-line-play]').forEach((b) =>
    b.addEventListener('click', () => {
      const li = Number(b.dataset.k1LinePlay);
      const s = (reading.sentences || [])[li];
      if (s) speakKorean(s.kr, 0.88);
    })
  );
  container.querySelectorAll('[data-k1-line-vi]').forEach((b) =>
    b.addEventListener('click', () => {
      const li = Number(b.dataset.k1LineVi);
      const key = `${lec.id}-${li}`;
      readLineShowVi[key] = !readLineShowVi[key];
      renderSeoulK1(container, ctx);
    })
  );
  container.querySelectorAll('[data-k1-line-rec]').forEach((b) =>
    b.addEventListener('click', () => {
      const li = Number(b.dataset.k1LineRec);
      const tag = `line-${li}`;
      if (k1RecTarget === tag) {
        k1RecHandle?.stop();
        return;
      }
      if (k1MicHandle) { k1MicHandle.stop(); k1MicTarget = null; }
      if (k1RecHandle) { k1RecHandle.stop(); }
      k1RecTarget = tag;
      renderSeoulK1(container, ctx);
      k1RecHandle = startAudioRecorderOnly({
        onStop: (url) => {
          if (url) readLineAudioUrl[`${lec.id}-${li}`] = url;
          k1RecTarget = null;
          k1RecHandle = null;
          renderSeoulK1(container, ctx);
        },
        onError: (m) => {
          ctx.showToast(m, 'error');
          k1RecTarget = null;
          k1RecHandle = null;
          renderSeoulK1(container, ctx);
        }
      });
    })
  );
  container.querySelectorAll('[data-k1-line-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const li = Number(b.dataset.k1LineMic);
      const tag = `line-${li}`;
      const s = (reading.sentences || [])[li];
      if (!s) return;
      if (k1MicTarget === tag) {
        k1MicHandle?.stop();
        k1MicTarget = null;
        return;
      }
      if (k1RecHandle) { k1RecHandle.stop(); k1RecTarget = null; }
      if (k1MicHandle) { k1MicHandle.stop(); }
      k1MicTarget = tag;
      renderSeoulK1(container, ctx);
      let capturedUrl = null;
      const key = `${lec.id}-${li}`;
      k1MicHandle = startKoreanRecognition({
        continuous: false,
        onInterim: (txt) => {
          const el = document.getElementById(`k1-line-interim-${li}`);
          if (el) el.textContent = `"${txt}"`;
        },
        onAudioReady: (url) => { capturedUrl = url; },
        onResult: (t, url) => {
          readLineSpeechEval[key] = evaluateReadingSpeech(s.kr, t, url || capturedUrl || readLineAudioUrl[key]);
        },
        onError: (m) => ctx.showToast(m, 'error'),
        onEnd: (url) => {
          if (!readLineSpeechEval[key]) {
            readLineSpeechEval[key] = evaluateReadingSpeech(s.kr, '', url || readLineAudioUrl[key]);
          }
          k1MicTarget = null;
          k1MicHandle = null;
          renderSeoulK1(container, ctx);
        }
      });
    })
  );

  // Full passage reading actions
  document.getElementById('k1-read-play')?.addEventListener('click', () => speakKorean(reading.kr, 0.88));
  document.getElementById('k1-read-vi')?.addEventListener('click', () => { readShowVi = !readShowVi; renderSeoulK1(container, ctx); });
  document.getElementById('k1-read-rec')?.addEventListener('click', () => {
    if (k1RecTarget === 'full') {
      k1RecHandle?.stop();
      return;
    }
    if (k1MicHandle) { k1MicHandle.stop(); k1MicTarget = null; }
    if (k1RecHandle) { k1RecHandle.stop(); }
    k1RecTarget = 'full';
    renderSeoulK1(container, ctx);
    k1RecHandle = startAudioRecorderOnly({
      onStop: (url) => {
        if (url) readFullAudioUrl = url;
        k1RecTarget = null;
        k1RecHandle = null;
        renderSeoulK1(container, ctx);
      },
      onError: (m) => {
        ctx.showToast(m, 'error');
        k1RecTarget = null;
        k1RecHandle = null;
        renderSeoulK1(container, ctx);
      }
    });
  });
  document.getElementById('k1-read-mic')?.addEventListener('click', () => {
    if (k1MicTarget === 'full') {
      k1MicHandle?.stop();
      k1MicTarget = null;
      return;
    }
    if (k1RecHandle) { k1RecHandle.stop(); k1RecTarget = null; }
    if (k1MicHandle) { k1MicHandle.stop(); }
    k1MicTarget = 'full';
    renderSeoulK1(container, ctx);
    let capturedUrl = null;
    k1MicHandle = startKoreanRecognition({
      continuous: true,
      onInterim: (txt) => {
        const el = document.getElementById('k1-live-interim');
        if (el) el.textContent = `"${txt}"`;
      },
      onAudioReady: (url) => { capturedUrl = url; },
      onResult: (t, url) => {
        readSpeechEval = evaluateReadingSpeech(reading.kr.replace(/\n/g, ' '), t, url || capturedUrl || readFullAudioUrl);
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: (url) => {
        if (!readSpeechEval) readSpeechEval = evaluateReadingSpeech(reading.kr.replace(/\n/g, ' '), '', url || readFullAudioUrl);
        k1MicTarget = null;
        k1MicHandle = null;
        renderSeoulK1(container, ctx);
      }
    });
  });

  // Reading comprehension answers
  container.querySelectorAll('[data-k1-rans]').forEach((b) =>
    b.addEventListener('click', () => {
      const [ri, oi] = b.dataset.k1Rans.split(':').map(Number);
      const rq = reading.questions[ri];
      if (!rq) return;
      readPicked[`${lec.id}-${ri}`] = oi;
      if (oi !== rq.answer) {
        store.logError({
          skill: `Đọc hiểu (${lec.session})`,
          prompt: rq.q,
          userAnswer: rq.options[oi],
          correctAnswer: rq.options[rq.answer],
          explanation: rq.explain,
          source: `${lec.session} · ${lec.title}`
        });
        ctx.showToast('Chưa đúng — xem giải thích bên dưới!', 'error');
      } else {
        ctx.showToast('✓ Chính xác!', 'success');
      }
      renderSeoulK1(container, ctx);
    })
  );

  // Structured Writing Drills listeners
  container.querySelectorAll('[data-k1-w-input]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      writeDrillVals[`${lec.id}-${inp.dataset.k1WInput}`] = e.target.value;
    })
  );
  container.querySelectorAll('[data-k1-w-hint]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = `${lec.id}-${b.dataset.k1WHint}`;
      writeDrillShowHint[key] = !writeDrillShowHint[key];
      renderSeoulK1(container, ctx);
    })
  );
  container.querySelectorAll('[data-k1-w-check]').forEach((b) =>
    b.addEventListener('click', () => {
      const di = Number(b.dataset.k1WCheck);
      const d = writing.drills[di];
      const key = `${lec.id}-${di}`;
      const val = writeDrillVals[key] || '';
      const ev = gradeKoreanDrill(val, d);
      writeDrillEvals[key] = ev;
      if (ev.score < 100 && ev.status !== 'empty') {
        store.logError({
          skill: `Luyện viết (${lec.session})`,
          prompt: d.prompt,
          userAnswer: val,
          correctAnswer: ev.modelAnswer,
          explanation: `${ev.verdict}. ${ev.explain}`,
          source: `${lec.session} · ${lec.title}`
        });
      }
      ctx.showToast(ev.score === 100 ? '✓ Chính xác 100%!' : `Điểm bài ${di + 1}: ${ev.score}/100 — xem phân tích chi tiết!`, ev.score === 100 ? 'success' : 'info');
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-w-check-all')?.addEventListener('click', () => {
    let graded = 0;
    writing.drills.forEach((d, di) => {
      const key = `${lec.id}-${di}`;
      const val = writeDrillVals[key] || '';
      writeDrillEvals[key] = gradeKoreanDrill(val, d);
      graded++;
    });
    ctx.showToast(`✅ Đã chấm chi tiết toàn bộ ${graded} bài tập viết!`, 'success');
    renderSeoulK1(container, ctx);
  });

  // Free Writing Prompts listeners
  container.querySelectorAll('[data-k1-w-free]').forEach((ta) =>
    ta.addEventListener('input', (e) => {
      writeFreeVals[`${lec.id}-${ta.dataset.k1WFree}`] = e.target.value;
    })
  );
  container.querySelectorAll('[data-k1-w-sample]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = `${lec.id}-${b.dataset.k1WSample}`;
      writeFreeShowSample[key] = !writeFreeShowSample[key];
      renderSeoulK1(container, ctx);
    })
  );
  container.querySelectorAll('[data-k1-w-grade]').forEach((b) =>
    b.addEventListener('click', async () => {
      const fi = Number(b.dataset.k1WGrade);
      const fp = writing.freePrompts[fi];
      const key = `${lec.id}-${fi}`;
      const val = (writeFreeVals[key] || '').trim();
      if (!val) return ctx.showToast('Hãy viết ít nhất 1 câu tiếng Hàn trước khi chấm.', 'error');
      writeFreeLoading[key] = true;
      renderSeoulK1(container, ctx);
      const res = await gradeSentenceAI({ korean: fp.sample || '', meaning: `${lec.title} — ${fp.prompt}` }, val);
      // Augment comment with keyword usage check
      if (fp.keywords?.length) {
        const missingKw = fp.keywords.filter((kw) => !val.includes(kw));
        if (missingKw.length) {
          res.comment = `${res.comment || ''} (Gợi ý bổ sung từ khóa bài học: ${missingKw.join(', ')})`;
        } else {
          res.comment = `✓ Đã vận dụng đủ từ khóa bài học! ${res.comment || ''}`;
        }
      }
      writeFreeEvals[key] = res;
      writeFreeLoading[key] = false;
      renderSeoulK1(container, ctx);
    })
  );

  document.getElementById('k1-toggle-review')?.addEventListener('click', () => {
    showReviewPanel = !showReviewPanel;
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-open-notebook')?.addEventListener('click', () => ctx.toggleStudyDock?.(true));
  container.querySelectorAll('[data-k1-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      const [qi, oi] = b.dataset.k1Ans.split(':').map(Number);
      const q = quiz[qi];
      reviewAnswers[`${lec.id}-${qi}`] = oi;
      if (oi !== q.answer) {
        store.logError({
          skill: `Trắc nghiệm (${lec.session})`,
          prompt: q.q,
          userAnswer: q.options[oi],
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: `${lec.session} · ${lec.title}`
        });
        ctx.showToast('Chưa đúng — đã tự lưu vào Kho lỗi sai!', 'error');
      } else {
        ctx.showToast('✓ Chính xác!', 'success');
      }
      renderSeoulK1(container, ctx);
    })
  );
}

function renderGradeReportHTML(lec, report) {
  const badgeCls = report.overallScore >= 85 ? 'badge-sage' : report.overallScore >= 60 ? 'badge-amber' : 'badge-rose';
  return `
    <div class="p-4 rounded-2xl bg-[#fdfbf7] border-2 border-[#15535e] space-y-3 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#e1ebea]">
        <div>
          <div class="text-[11px] font-extrabold text-[#15535e] uppercase">📋 Phiếu chấm điểm chi tiết — ${lec.session}</div>
          <div class="text-sm font-extrabold text-[#172b30] mt-0.5">
            Tổng điểm: <span class="text-[#15535e]">${report.overallScore}/100</span> · Xếp loại: ${report.rank}
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <span class="px-2.5 py-1 rounded-full font-extrabold ${badgeCls}">Hoàn thành ${report.doneItems}/${report.totalItems}</span>
          <button id="k1-close-report" class="hn-btn-outline px-2 py-1 text-[11px] cursor-pointer">✕ Thu gọn</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea]">
          <div class="font-bold text-[#607377]">1. Trắc nghiệm</div>
          <div class="font-extrabold text-sm text-[#172b30]">${report.qCorrect}/${report.qTotal} (${report.qPct}%)</div>
        </div>
        <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea]">
          <div class="font-bold text-[#607377]">2. Đọc hiểu & Phát âm</div>
          <div class="font-extrabold text-sm text-[#172b30]">${report.rCorrect}/${report.rTotal} (${report.rPct}%)${report.speechScore != null ? ` · Đọc ${report.speechScore}` : ''}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea]">
          <div class="font-bold text-[#607377]">3. Luyện viết</div>
          <div class="font-extrabold text-sm text-[#172b30]">${report.wPct}/100 (${report.wAnswered}/${report.wTotal} bài)</div>
        </div>
      </div>

      ${report.allWrongs.length ? `
        <div class="space-y-2">
          <div class="font-extrabold text-[#a83d5d]">🔍 Chi tiết ${report.allWrongs.length} câu cần sửa / ôn kỹ:</div>
          <div class="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            ${report.allWrongs.map((w) => `
              <div class="p-2.5 rounded-xl bg-white border border-[#f0bccb] space-y-1">
                <div class="font-bold text-[#15535e]">${w.label}</div>
                <div class="kr text-[#172b30] font-semibold">${w.prompt}</div>
                <div class="flex flex-wrap gap-3 text-[11px]">
                  <span class="text-[#a83d5d]">✗ Bạn làm: <strong class="kr">${esc(w.yours)}</strong></span>
                  <span class="text-[#4c6b22]">✓ Chuẩn: <strong class="kr">${esc(w.correct)}</strong></span>
                </div>
                <div class="text-[11px] text-[#607377]">💡 ${w.explain}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="p-3 rounded-xl bg-[#f7ffe0] border border-[#dce8b0] text-[#4c6b22] font-bold">
          ${report.doneItems === 0 ? '📌 Bạn chưa làm câu nào trong buổi này — hãy chọn đáp án hoặc gõ bài viết rồi bấm Chấm lại nhé!' : '🏆 Quá đỉnh! Tất cả các câu bạn đã làm đều chính xác 100%!'}
        </div>
      `}

      <div class="flex flex-wrap gap-2 pt-1">
        ${report.allWrongs.length ? `<button id="k1-retry-all-wrong" class="hn-btn-primary px-3.5 py-1.5 text-xs cursor-pointer">🔁 Làm lại ${report.allWrongs.length} câu sai</button>` : ''}
        <button id="k1-save-report-note" class="hn-btn-soft px-3.5 py-1.5 text-xs cursor-pointer">💾 Lưu phiếu chấm vào Vở</button>
      </div>
    </div>
  `;
}

function renderSummaryBoxHTML(lec, sum, personalNote = '') {
  const vocabList = SEOUL_K1_VOCAB[lec.id] || [];
  return `
    <div class="p-4 rounded-2xl bg-[#f7ffe0]/85 border-2 border-[#dce8b0] space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-sage">📋 Tóm tắt đầy đủ 3 phần: Từ vựng · Ngữ pháp · Các phần cần chú ý</span>
          <h3 class="font-extrabold text-sm sm:text-base text-[#172b30] mt-1">${lec.session}: ${lec.title}</h3>
        </div>
        <button id="k1-save-summary-note" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          💾 Lưu trọn bộ vào Kho ghi chú
        </button>
      </div>

      <!-- 1. TỪ VỰNG TRỌNG TÂM -->
      ${vocabList.length ? `
        <div class="p-3.5 rounded-xl bg-white border border-[#dce8b0] space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs font-extrabold text-[#15535e]">1. 📚 Từ vựng trọng tâm của buổi học (${vocabList.length} từ · Chạm 🔊 để nghe)</div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${vocabList.map((v) => `
              <button data-k1-ex-spk="${v.kr.split('/')[0].trim()}" class="p-2 rounded-lg bg-[#f9fbfb] hover:bg-[#e9f6f8] border border-[#e1ebea] text-left cursor-pointer transition space-y-0.5">
                <div class="flex items-center justify-between gap-1">
                  <span class="kr font-bold text-xs sm:text-sm text-[#172b30]">${v.kr}</span>
                  <span class="text-[10px] text-[#15535e]">🔊</span>
                </div>
                <div class="text-[11px] text-[#607377]">${v.vi}</div>
                <div class="text-[10px] font-semibold text-[#15535e]/80">${v.cat}</div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- 2. NGỮ PHÁP & CÔNG THỨC CHI TIẾT -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3.5 rounded-xl bg-white border border-[#dce8b0] space-y-1.5">
          <div class="font-extrabold text-[#4c6b22]">2A. 🎯 Trọng tâm ngữ pháp & kiến thức</div>
          ${sum.takeaways.map((t) => `<div class="text-[#2b1d23] leading-relaxed">• ${t}</div>`).join('')}
        </div>
        <div class="p-3.5 rounded-xl bg-white border border-[#dce8b0] space-y-1.5">
          <div class="font-extrabold text-[#a43d5d]">2B. 📐 Công thức & Cách chia chi tiết</div>
          ${sum.formulas.map((f) => `<div class="kr text-[#2b1d23] leading-relaxed">• ${f}</div>`).join('')}
        </div>
      </div>

      <div class="p-3 rounded-xl bg-white border border-[#dce8b0] text-xs space-y-1.5">
        <div class="font-extrabold text-[#15535e]">💬 Mẫu câu vàng áp dụng ngữ pháp (Chạm để nghe 🔊)</div>
        <div class="flex flex-wrap gap-1.5">
          ${sum.goldExamples.map((ex) => `<button data-k1-ex-spk="${ex}" class="px-2.5 py-1 rounded-lg bg-[#e9f6f8] hover:bg-[#d7eff3] text-[#15535e] kr font-semibold cursor-pointer">🔊 ${ex}</button>`).join('')}
        </div>
      </div>

      <!-- 3. CÁC PHẦN CẦN CHÚ Ý -->
      <div class="p-3.5 rounded-xl bg-[#fdf7e6] border border-[#f0dfa8] text-xs space-y-2">
        <div class="font-extrabold text-[#7a5508]">3. ⚠️ Các phần cần chú ý (Cô giáo nhấn mạnh & Bẫy hay sai)</div>
        ${sum.teacherNotes?.length ? `
          <div class="space-y-1">
            ${sum.teacherNotes.map((n) => `<div class="text-[#172b30] leading-relaxed">★ ${n}</div>`).join('')}
          </div>
        ` : ''}
        <div class="p-2.5 rounded-lg bg-[#fdebf0] border border-[#f3b6c6] text-[#9e2c51]">
          <strong>🚨 Lỗi hay mắc phải cần tránh:</strong> ${sum.traps}
        </div>
      </div>

      <div class="space-y-1">
        <label class="text-[11px] font-bold text-[#4c6b22]">✍️ Ghi chú bổ sung thêm lời cô dặn trong video (sẽ lưu kèm khi bấm Lưu):</label>
        <textarea id="k1-personal-note" rows="2" placeholder="Ghi thêm ví dụ hoặc lời cô nhắc trong video..." class="w-full p-2.5 text-xs kr border border-[#dce8b0] rounded-xl bg-white">${personalNote}</textarea>
      </div>
    </div>
  `;
}

function renderMasteryDrillHTML(drill) {
  const total = drill.questions.length;
  const answered = Object.keys(drill.answers).length;
  const correct = drill.questions.filter((q, i) => drill.answers[i] === q.answer).length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const finished = answered === total;
  const wrongCount = total - correct;

  return `
    <div class="pt-3 border-t-2 border-dashed border-[#fcb7c7] space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-xs font-extrabold text-[#ca6180]">Vòng ${drill.round} · ${drill.segmentTitle} ${drill.source === 'gemini' ? '(Gemini AI)' : '(Kho bài thông minh)'}</div>
          <div class="text-[11px] text-[#607377]">Tiến độ: ${answered}/${total} câu · Đúng <strong>${correct}/${total} (${pct}%)</strong></div>
        </div>
        ${finished ? (wrongCount === 0
          ? `<span class="px-3 py-1 rounded-full badge-sage text-xs font-extrabold">🏆 THÀNH THẠO 100%!</span>`
          : `<span class="px-3 py-1 rounded-full badge-rose text-xs font-bold">Còn ${wrongCount} câu chưa chắc</span>`
        ) : ''}
      </div>

      <!-- Mastery Progress Bar -->
      <div class="w-full h-2.5 rounded-full bg-white border border-[#f0d7df] overflow-hidden">
        <div class="h-full ${pct === 100 ? 'bg-[#4c6b22]' : 'bg-[#ca6180]'} transition-all duration-300" style="width:${pct}%"></div>
      </div>

      <div class="space-y-2.5">
        ${drill.questions.map((q, qi) => {
          const picked = drill.answers[qi];
          return `
            <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white space-y-2">
              <div class="font-bold text-sm kr text-[#172b30]">Câu ${qi + 1}: ${q.q}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                ${q.options.map((opt, oi) => {
                  let cls = 'bg-[#fdfbf7] border-[#e1ebea] hover:border-[#ca6180]';
                  if (picked != null) {
                    if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                    else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                  }
                  return `<button data-md-ans="${qi}:${oi}" class="p-2 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                }).join('')}
              </div>
              ${picked != null ? `<div class="text-xs text-[#607377]">💡 ${q.explain}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>

      ${finished ? `
        <div class="flex flex-wrap gap-2 pt-1">
          ${wrongCount > 0 ? `<button id="md-retry-wrong" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer">🔁 Luyện lại ngay ${wrongCount} câu vừa sai (đến khi đúng 100%)</button>` : ''}
          <button id="md-gen-more" class="hn-btn-soft px-4 py-2 text-xs cursor-pointer">⚡ Tạo thêm bộ bài tập MỚI cho đoạn này</button>
        </div>
      ` : ''}
    </div>
  `;
}
