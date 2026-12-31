// View: TOPIK Reading Studio (Per-Sentence Translation + Per-Sentence Pronunciation Grading + Full-Passage Grader + Audio Playback)

import { READING_PASSAGES } from '../data_extra.js';
import { analyzePhonetics } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, startAudioRecorderOnly, generateTopikReadingLessonAI } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML, renderGrammarAndVocabAnalysisHTML } from '../reading_analyzer.js';
import { store } from '../store.js';

let customReadings = [];
let selectedPassageId = READING_PASSAGES[0].id;
let activePage = 1; // 1 (Bài đọc) | 2 (Câu hỏi TOPIK) | 3 (Đáp án & Từ mới)
let toolMode = 'lookup'; // 'lookup' | 'highlight'
let highlightedWords = new Set();
let showAllVi = false;
let lineViOpen = {}; // { [key]: boolean }
let showPh = true;
let readRate = 0.88;
let recordingKey = null; // null | `${passageId}-${idx}` | `${passageId}-full`
let activeMicHandle = null;
let replayRecKey = null;
let replayRecHandle = null;
let replayAudioMap = {}; // { [key]: blobUrl }
let lineResults = {}; // { [key]: evalResult }
let quizAnswers = {};
let aiGenLoading = false;
let aiLevel = 'TOPIK I (Cấp 1–2)';
let aiTopic = '';

function enrichPassage(p) {
  if (p.questions && p.questions.length) return p;
  return {
    ...p,
    questions: [
      {
        q: '이 글의 중심 내용은 무엇입니까?',
        qVi: 'Nội dung trọng tâm của bài đọc này là gì?',
        options: [p.title, '한국의 역사 이야기', '학교 시험 일정 안내', '새로운 스마트폰 소개'],
        answer: 0,
        explain: `Bài đọc xoay quanh chủ đề "${p.title}".`
      },
      {
        q: '글의 내용과 같은 것을 고르십시오.',
        qVi: 'Hãy chọn ý ĐÚNG với nội dung bài đọc.',
        options: [p.lines[0]?.kr || '맞는 내용입니다.', '글에 나오지 않은 내용입니다.', '주인공은 한국어를 싫어합니다.', '매일 밤새워서 일합니다.'],
        answer: 0,
        explain: `Câu mở đầu bài đọc nêu rõ: "${p.lines[0]?.kr}" (${p.lines[0]?.vi}).`
      }
    ],
    keyVocab: p.keyVocab || [
      { kr: '공부하다', vi: 'học tập' },
      { kr: '도서관', vi: 'thư viện' },
      { kr: '약속', vi: 'cuộc hẹn' }
    ]
  };
}

function renderGoodNotesKoreanText(text) {
  const escaped = (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return escaped.replace(/([\uAC00-\uD7A3]{2,})/g, (w) => {
    const isHl = highlightedWords.has(w);
    const hlCls = isHl ? 'bg-[#fff38a] text-[#2b1d23] px-1 rounded-md shadow-xs' : '';
    return `<span class="${toolMode === 'highlight' ? 'cursor-pointer rounded px-0.5 hover:bg-[#fff38a]/70' : 'kr-token'} ${hlCls}" data-rd-word="${w}" ${toolMode === 'lookup' ? `data-kr-word="${w}"` : ''}>${w}</span>`;
  });
}

export function renderReading(container, ctx) {
  const allPassages = [...customReadings, ...READING_PASSAGES].map(enrichPassage);
  const passage = allPassages.find((p) => p.id === selectedPassageId) || allPassages[0];
  const fullKr = passage.lines.map((l) => l.kr).join(' ');
  const fullKey = `${passage.id}-full`;
  const fullRes = lineResults[fullKey];
  const isFullRec = recordingKey === fullKey;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left Sidebar: Graded Reading List + AI Generator -->
      <div class="lg:col-span-4 space-y-3.5">
        <div class="hn-card p-4 space-y-2.5 bg-[#f7ffe0]/65 border-[#dce8b0]">
          <div class="text-xs font-extrabold text-[#4c6b22]">AI Tạo bài luyện đọc TOPIK mới (3 trang)</div>
          <select id="rd-ai-level" class="w-full px-2.5 py-1.5 text-xs font-semibold border border-[#dce8b0] rounded-xl bg-white">
            <option value="TOPIK I (Cấp 1–2)" ${aiLevel === 'TOPIK I (Cấp 1–2)' ? 'selected' : ''}>TOPIK I (Cấp 1–2)</option>
            <option value="TOPIK II (Cấp 3–4)" ${aiLevel === 'TOPIK II (Cấp 3–4)' ? 'selected' : ''}>TOPIK II (Cấp 3–4)</option>
            <option value="TOPIK II (Cấp 5–6)" ${aiLevel === 'TOPIK II (Cấp 5–6)' ? 'selected' : ''}>TOPIK II (Cấp 5–6)</option>
          </select>
          <input id="rd-ai-topic" type="text" value="${aiTopic}" placeholder="Chủ đề (VD: Du lịch Jeju, Công sở, K-Food...)" class="w-full px-2.5 py-1.5 text-xs border border-[#dce8b0] rounded-xl bg-white" />
          <button id="rd-ai-gen-btn" class="w-full hn-btn-primary py-2 text-xs cursor-pointer ${aiGenLoading ? 'opacity-60' : ''}">
            ${aiGenLoading ? 'Gemini đang soạn bài đọc...' : 'Tạo bài đọc TOPIK mới'}
          </button>
        </div>

        <div class="hn-card p-4 space-y-2">
          <div class="text-xs font-bold text-[#607377] uppercase tracking-wider">Kho bài luyện đọc (${allPassages.length})</div>
          <div class="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
            ${allPassages.map((p, i) => `
              <button data-rd-id="${p.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
                p.id === passage.id ? 'bg-[#e7f2f3] border-[#15535e] shadow-xs' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
              }">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-teal">${p.level}</span>
                <div class="font-bold text-xs sm:text-sm text-[#172b30] mt-1">Reading ${String(i + 1).padStart(2, '0')}: ${p.title}</div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Right 3-Page Reading Studio -->
      <div id="reading-workspace" class="lg:col-span-8 hn-card p-5 space-y-4 scroll-mt-20">
        <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#e1ebea]">
          <div>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">${passage.level}</span>
            <h2 class="text-lg font-extrabold text-[#172b30] mt-1">${passage.title}</h2>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button id="rd-play-full" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">🔊 Nghe cả bài</button>
            <button id="rd-print-pdf" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer" title="In hoặc lưu thành PDF 3 trang">🖨️ Xuất PDF 3 trang</button>
          </div>
        </div>

        <!-- 3 Pages Tabs -->
        <div class="grid grid-cols-3 gap-2">
          ${[
            { num: 1, label: 'Trang 1 · Đọc & Chấm âm' },
            { num: 2, label: `Trang 2 · Câu hỏi (${passage.questions.length})` },
            { num: 3, label: 'Trang 3 · Đáp án & Từ mới' }
          ].map((t) => `
            <button data-rd-page="${t.num}" class="py-2 px-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              activePage === t.num ? 'bg-[#15535e] text-white shadow-xs' : 'bg-[#f4f7f7] text-[#607377] hover:text-[#172b30]'
            }">${t.label}</button>
          `).join('')}
        </div>

        ${activePage === 1 ? `
          <!-- PAGE 1: Per-Sentence Translation + Per-Sentence Grading + Full-Passage Grading -->
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-[#fdfbf7] border border-[#e1ebea] text-xs">
              <div class="flex items-center gap-1.5">
                <button id="rd-mode-lookup" class="px-2.5 py-1 rounded-lg font-bold cursor-pointer ${toolMode === 'lookup' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea]'}">🔍 Chạm tra từ</button>
                <button id="rd-mode-hl" class="px-2.5 py-1 rounded-lg font-bold cursor-pointer ${toolMode === 'highlight' ? 'bg-[#fff38a] text-[#2b1d23] border border-[#dce8b0]' : 'bg-white border border-[#e1ebea]'}">🖍️ Dạ quang (${highlightedWords.size})</button>
              </div>
              <div class="flex items-center gap-3">
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-ph" ${showPh ? 'checked' : ''} class="accent-[#15535e]" /> Biến âm</label>
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-vi" ${showAllVi ? 'checked' : ''} class="accent-[#15535e]" /> Hiện tất cả dịch</label>
              </div>
            </div>

            <!-- Per-Sentence Studio Cards -->
            <div class="space-y-3">
              ${passage.lines.map((l, idx) => {
                const key = `${passage.id}-${idx}`;
                const isRec = recordingKey === key;
                const isReplayRec = replayRecKey === key;
                const res = lineResults[key];
                const replayUrl = replayAudioMap[key];
                const viVisible = showAllVi || Boolean(lineViOpen[key]);
                const ph = analyzePhonetics(l.kr);
                return `
                  <div class="p-4 rounded-2xl bg-white border ${isRec || isReplayRec ? 'border-[#ca6180] ring-2 ring-[#fcb7c7]/50' : 'border-[#e1ebea]'} space-y-2.5 transition">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#fdebf0] text-[#ca6180] text-xs font-extrabold">${idx + 1}</span>
                        <span class="text-[11px] font-bold text-[#607377]">Câu ${idx + 1} / ${passage.lines.length}</span>
                        ${res ? `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full ${res.score >= 80 ? 'badge-sage' : 'badge-rose'}">${res.score}/100</span>` : ''}
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5">
                        <button data-line-play="${idx}" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer" title="Nghe mẫu câu ${idx + 1}">🔊 Mẫu</button>
                        <button data-line-vi="${key}" class="px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer ${viVisible ? 'badge-indigo' : 'hn-btn-outline'}">🇻🇳 ${viVisible ? 'Ẩn dịch' : 'Dịch'}</button>
                        <button data-line-replay="${key}" class="px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer ${isReplayRec ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-outline'}" title="Thu âm giọng bạn để nghe lại trên điện thoại">
                          ${isReplayRec ? '⏹ Dừng thu' : '🎙️ Thu nghe lại'}
                        </button>
                        <button data-line-mic="${idx}" class="px-3 py-1 rounded-xl text-xs font-bold cursor-pointer ${isRec ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-primary'}">
                          ${isRec ? '⏹ Dừng & Chấm' : '🎤 Chấm đọc'}
                        </button>
                      </div>
                    </div>

                    <div class="kr text-lg sm:text-xl font-medium text-[#172b30] leading-[2.0] pt-0.5">
                      ${renderGoodNotesKoreanText(l.kr)}
                    </div>

                    ${showPh ? `<div class="kr text-xs text-[#15535e] font-medium">[${ph.phonetic}]</div>` : ''}
                    ${viVisible ? `<div class="text-xs sm:text-sm text-[#2b1d23] bg-[#f7ffe0]/70 border border-[#dce8b0] px-3 py-2 rounded-xl">🇻🇳 ${l.vi}</div>` : ''}

                    ${isRec ? `
                      <div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a83d5d] font-semibold">
                        🎙️ Đang chấm đọc Câu ${idx + 1}... <span id="rd-live-interim-${key}" class="kr text-[#2b1d23] font-bold">(Hãy đọc to, rõ câu tiếng Hàn)</span>
                      </div>
                    ` : ''}

                    ${isReplayRec ? `
                      <div class="p-2.5 rounded-xl bg-[#eef5f7] border border-[#c5dde3] text-xs text-[#225864] font-semibold">
                        🎙️ Đang thu âm giọng bạn cho Câu ${idx + 1}... Bấm <strong>⏹ Dừng thu</strong> để nghe lại!
                      </div>
                    ` : ''}

                    ${replayUrl && !res?.audioUrl ? `
                      <div class="p-2 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] flex flex-wrap items-center gap-2 text-xs">
                        <span class="font-bold text-[#15535e] shrink-0">🎧 Nghe lại giọng bạn:</span>
                        <audio controls src="${replayUrl}" class="h-8 flex-1 min-w-[180px]"></audio>
                      </div>
                    ` : ''}

                    ${res ? renderSpeechEvalCardHTML(res, { compact: true }) : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <!-- FULL PASSAGE GRADER (Chấm CẢ ĐOẠN bên dưới) -->
            <div class="p-5 rounded-2xl bg-[#f4f7f7] border-2 border-[#ca6180]/40 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-teal">Tổng kết phát âm cả bài</span>
                  <h3 class="text-sm sm:text-base font-extrabold text-[#172b30] mt-1">🎤 Đọc & Chấm điểm CẢ ĐOẠN (${passage.lines.length} câu)</h3>
                  <p class="text-xs text-[#607377]">Đọc liền mạch toàn bộ đoạn văn trên → máy sẽ chỉ lỗi sai phát âm từng từ và vẽ biểu đồ âm điệu.</p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <button id="rd-full-listen" class="hn-btn-outline px-3 py-2 text-xs cursor-pointer">🔊 Nghe mẫu</button>
                  <button data-line-replay="${fullKey}" class="px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${replayRecKey === fullKey ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-outline'}">
                    ${replayRecKey === fullKey ? '⏹ Dừng thu' : '🎙️ Thu nghe lại'}
                  </button>
                  <button id="rd-full-mic" class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${isFullRec ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-primary'}">
                    ${isFullRec ? '⏹ Dừng & Chấm cả đoạn' : '🎤 Đọc cả đoạn & Chấm điểm'}
                  </button>
                </div>
              </div>

              ${isFullRec ? `
                <div class="p-3 rounded-xl bg-white border border-[#fcb7c7] text-xs text-[#ca6180] font-semibold">
                  🎙️ Đang nghe cả đoạn... <span id="rd-live-interim-${fullKey}" class="kr text-[#2b1d23] font-bold">(Đọc hết đoạn văn rồi bấm ⏹ Dừng & Chấm)</span>
                </div>
              ` : ''}

              ${replayAudioMap[fullKey] && !fullRes?.audioUrl ? `
                <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] flex flex-wrap items-center gap-2 text-xs">
                  <span class="font-bold text-[#15535e] shrink-0">🎧 Nghe lại giọng đọc cả đoạn:</span>
                  <audio controls src="${replayAudioMap[fullKey]}" class="h-8 flex-1 min-w-[200px]"></audio>
                </div>
              ` : ''}

              <!-- Fallback dictation box for iPhone Safari / manual testing -->
              <div class="flex gap-1.5">
                <input id="rd-dictate-fallback" type="text" placeholder="Dự phòng (iPhone Safari): dùng mic bàn phím nhập đoạn vừa đọc rồi bấm Chấm..." class="flex-1 px-3 py-2 text-xs kr border border-[#e1ebea] rounded-xl bg-white" />
                <button id="rd-dictate-grade" class="hn-btn-soft px-3.5 py-2 text-xs cursor-pointer shrink-0">Chấm đoạn này</button>
              </div>

              ${fullRes ? renderSpeechEvalCardHTML(fullRes, { compact: false }) : ''}
            </div>

            <!-- Applied Grammar & Learned Vocab Analysis -->
            ${renderGrammarAndVocabAnalysisHTML(fullKr)}
          </div>
        ` : activePage === 2 ? `
          <!-- PAGE 2: TOPIK Reading Comprehension Questions -->
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <div class="text-xs text-[#607377]">Trả lời các câu hỏi đọc hiểu chuẩn TOPIK rồi đối chiếu đáp án ở Trang 3.</div>
              <label class="text-xs flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-vi-q" ${showAllVi ? 'checked' : ''} class="accent-[#15535e]" /> Hiện dịch câu hỏi</label>
            </div>
            ${passage.questions.map((q, qi) => {
              const picked = quizAnswers[`${passage.id}-${qi}`];
              return `
                <div class="p-4 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2.5">
                  <div class="font-bold text-sm kr text-[#172b30]">Câu ${qi + 1}. ${q.q}</div>
                  ${showAllVi && q.qVi ? `<div class="text-xs text-[#607377]">🇻🇳 ${q.qVi}</div>` : ''}
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${q.options.map((opt, oi) => {
                      let cls = 'bg-white border-[#e1ebea]';
                      if (picked != null) {
                        if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                        else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                      }
                      return `<button data-rd-q="${qi}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${['①','②','③','④'][oi] || ''} ${opt}</button>`;
                    }).join('')}
                  </div>
                  ${picked != null ? `<div class="text-xs text-[#607377]">💡 ${q.explain}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <!-- PAGE 3: Answer Key, Highlighted Vocab & Full Translation -->
          <div class="space-y-4">
            <div class="p-4 rounded-xl bg-[#f7ffe0]/80 border border-[#dce8b0] space-y-2">
              <div class="text-xs font-extrabold text-[#4c6b22] uppercase">🇻🇳 Bản dịch đầy đủ bài đọc</div>
              ${passage.lines.map((l, i) => `<div class="text-xs sm:text-sm text-[#172b30]"><strong>${i + 1}.</strong> ${l.vi}</div>`).join('')}
            </div>

            <div class="p-4 rounded-xl bg-white border border-[#e1ebea] space-y-2">
              <div class="text-xs font-extrabold text-[#15535e] uppercase">🖍️ Từ bạn đã tô dạ quang (${highlightedWords.size}) & Từ vựng trọng tâm</div>
              <div class="flex flex-wrap gap-1.5">
                ${Array.from(highlightedWords).map((w) => `<button class="kr-token px-2.5 py-1 rounded-lg bg-[#fff38a] text-xs font-bold kr" data-kr-word="${w}">${w} (Tra & Lưu)</button>`).join('')}
                ${(passage.keyVocab || []).map((v) => `<span class="px-2.5 py-1 rounded-lg badge-teal text-xs kr font-semibold">${v.kr}: ${v.vi}</span>`).join('')}
              </div>
            </div>
          </div>
        `}
      </div>
    </div>
  `;

  // Helper to start/stop mic for any sentence (continuous=false) or full passage (continuous=true)
  const toggleSpeechCapture = (key, targetText, labelForLog, isPassage = false) => {
    if (recordingKey === key) {
      activeMicHandle?.stop();
      recordingKey = null;
      return;
    }
    if (activeMicHandle) { activeMicHandle.stop(); activeMicHandle = null; }
    if (replayRecHandle) { replayRecHandle.stop(); replayRecHandle = null; replayRecKey = null; }
    recordingKey = key;
    renderReading(container, ctx);

    let capturedAudioUrl = replayAudioMap[key] || null;
    activeMicHandle = startKoreanRecognition({
      continuous: isPassage,
      onInterim: (txt) => {
        const liveEl = document.getElementById(`rd-live-interim-${key}`);
        if (liveEl) liveEl.textContent = `"${txt}"`;
      },
      onAudioReady: (url) => {
        capturedAudioUrl = url;
        replayAudioMap[key] = url;
        if (lineResults[key] && !lineResults[key].audioUrl) {
          lineResults[key].audioUrl = url;
          renderReading(container, ctx);
        }
      },
      onResult: (spoken, audioUrl) => {
        const finalUrl = audioUrl || capturedAudioUrl || replayAudioMap[key] || null;
        if (finalUrl) replayAudioMap[key] = finalUrl;
        const evaluated = evaluateReadingSpeech(targetText, spoken, finalUrl);
        lineResults[key] = evaluated;
        if (evaluated.score < 75) {
          store.logError({
            skill: 'Phát âm & Biến âm',
            prompt: `Đọc theo (${labelForLog}): ${targetText.slice(0, 80)}`,
            userAnswer: spoken,
            correctAnswer: `[${evaluated.phonetic.slice(0, 80)}]`,
            explanation: evaluated.wrongWords?.length
              ? `Lỗi phát âm: ${evaluated.wrongWords.slice(0, 3).map((w) => `${w.word} [${w.phonetic}]`).join(', ')}`
              : evaluated.phoneticTip,
            source: passage.title
          });
        }
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: () => {
        recordingKey = null;
        activeMicHandle = null;
        renderReading(container, ctx);
      }
    });
  };

  // Bindings
  document.getElementById('rd-ai-level')?.addEventListener('change', (e) => { aiLevel = e.target.value; });
  document.getElementById('rd-ai-topic')?.addEventListener('input', (e) => { aiTopic = e.target.value; });
  document.getElementById('rd-ai-gen-btn')?.addEventListener('click', async () => {
    if (aiGenLoading) return;
    aiGenLoading = true;
    renderReading(container, ctx);
    try {
      const lesson = await generateTopikReadingLessonAI(aiLevel, aiTopic.trim() || 'Đời sống hằng ngày ở Hàn Quốc');
      const newObj = { id: 'ai-rd-' + Date.now(), ...lesson };
      customReadings.unshift(newObj);
      selectedPassageId = newObj.id;
      activePage = 1;
      ctx.showToast('✨ Gemini đã tạo bài luyện đọc TOPIK 3 trang mới!', 'success');
    } catch (err) {
      ctx.showToast(err.message, 'error');
    }
    aiGenLoading = false;
    renderReading(container, ctx);
    ctx.scrollToWorkspace?.('reading-workspace');
  });

  container.querySelectorAll('[data-rd-id]').forEach((b) =>
    b.addEventListener('click', () => {
      if (activeMicHandle) { activeMicHandle.stop(); activeMicHandle = null; recordingKey = null; }
      selectedPassageId = b.dataset.rdId;
      activePage = 1;
      renderReading(container, ctx);
      ctx.scrollToWorkspace?.('reading-workspace');
    })
  );
  container.querySelectorAll('[data-rd-page]').forEach((b) =>
    b.addEventListener('click', () => {
      activePage = Number(b.dataset.rdPage);
      renderReading(container, ctx);
      ctx.scrollToWorkspace?.('reading-workspace');
    })
  );

  document.getElementById('rd-mode-lookup')?.addEventListener('click', () => { toolMode = 'lookup'; renderReading(container, ctx); });
  document.getElementById('rd-mode-hl')?.addEventListener('click', () => { toolMode = 'highlight'; renderReading(container, ctx); });
  document.getElementById('rd-tog-ph')?.addEventListener('change', (e) => { showPh = e.target.checked; renderReading(container, ctx); });
  document.getElementById('rd-tog-vi')?.addEventListener('change', (e) => { showAllVi = e.target.checked; renderReading(container, ctx); });
  document.getElementById('rd-tog-vi-q')?.addEventListener('change', (e) => { showAllVi = e.target.checked; renderReading(container, ctx); });

  if (toolMode === 'highlight') {
    container.querySelectorAll('[data-rd-word]').forEach((sp) =>
      sp.addEventListener('click', (e) => {
        e.stopPropagation();
        const w = sp.dataset.rdWord;
        if (highlightedWords.has(w)) highlightedWords.delete(w);
        else highlightedWords.add(w);
        renderReading(container, ctx);
      })
    );
  }

  // Per-sentence buttons
  container.querySelectorAll('[data-line-play]').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.linePlay);
      speakKorean(passage.lines[idx].kr, readRate);
    })
  );
  container.querySelectorAll('[data-line-vi]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.dataset.lineVi;
      lineViOpen[key] = !lineViOpen[key];
      renderReading(container, ctx);
    })
  );
  container.querySelectorAll('[data-line-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.lineMic);
      toggleSpeechCapture(`${passage.id}-${idx}`, passage.lines[idx].kr, `Câu ${idx + 1}`, false);
    })
  );
  container.querySelectorAll('[data-line-replay]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.dataset.lineReplay;
      if (replayRecKey === key) {
        replayRecHandle?.stop();
        replayRecKey = null;
        return;
      }
      if (activeMicHandle) { activeMicHandle.stop(); activeMicHandle = null; recordingKey = null; }
      if (replayRecHandle) { replayRecHandle.stop(); replayRecHandle = null; }
      replayRecKey = key;
      renderReading(container, ctx);
      replayRecHandle = startAudioRecorderOnly({
        onAudioReady: (url) => {
          replayAudioMap[key] = url;
          if (lineResults[key]) lineResults[key].audioUrl = url;
        },
        onError: (m) => ctx.showToast(m, 'error'),
        onEnd: () => {
          replayRecKey = null;
          replayRecHandle = null;
          renderReading(container, ctx);
        }
      });
    })
  );

  // Speak wrong word buttons inside evaluation cards
  container.querySelectorAll('[data-speak-word]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
  );

  // Full passage controls
  document.getElementById('rd-play-full')?.addEventListener('click', () => speakKorean(fullKr, readRate));
  document.getElementById('rd-full-listen')?.addEventListener('click', () => speakKorean(fullKr, readRate));
  document.getElementById('rd-full-mic')?.addEventListener('click', () => {
    toggleSpeechCapture(fullKey, fullKr, 'Cả đoạn', true);
  });
  document.getElementById('rd-dictate-grade')?.addEventListener('click', () => {
    const val = document.getElementById('rd-dictate-fallback')?.value.trim();
    if (!val) return ctx.showToast('Hãy nhập hoặc dùng mic bàn phím điện thoại đọc đoạn tiếng Hàn vào ô.', 'error');
    lineResults[fullKey] = evaluateReadingSpeech(fullKr, val, lineResults[fullKey]?.audioUrl || null);
    renderReading(container, ctx);
  });

  container.querySelectorAll('[data-rd-q]').forEach((b) =>
    b.addEventListener('click', () => {
      const [qi, oi] = b.dataset.rdQ.split(':').map(Number);
      quizAnswers[`${passage.id}-${qi}`] = oi;
      const q = passage.questions[qi];
      if (oi !== q.answer) {
        store.logError({
          skill: 'Đọc hiểu TOPIK',
          prompt: q.q,
          userAnswer: q.options[oi],
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: passage.title
        });
      }
      renderReading(container, ctx);
    })
  );

  // Print / Export 3-Page PDF
  document.getElementById('rd-print-pdf')?.addEventListener('click', () => {
    const win = window.open('', '_blank');
    if (!win) return ctx.showToast('Trình duyệt đang chặn popup in PDF.', 'error');
    win.document.write(`
      <!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>${passage.title}</title>
      <style>
        body{font-family:'Noto Sans KR',sans-serif;padding:36px;color:#222;max-width:740px;margin:auto}
        .page{page-break-after:always;padding-bottom:24px}
        h1{font-size:20px;color:#ca6180;border-bottom:2px solid #fcb7c7;padding-bottom:8px}
        .passage{font-size:20px;line-height:2.8;margin-top:20px}
        .q{margin:16px 0;font-size:15px}
      </style></head><body>
      <div class="page"><h1>Page 1 · ${passage.level} — ${passage.title}</h1>
        <div class="passage">${passage.lines.map((l, i) => `<p>(${i + 1}) ${l.kr}</p>`).join('')}</div>
      </div>
      <div class="page"><h1>Page 2 · 읽기 이해 (Đọc hiểu TOPIK)</h1>
        ${passage.questions.map((q, i) => `<div class="q"><strong>${i + 1}. ${q.q}</strong><br/>${q.options.map((o, oi) => `<div>${['①','②','③','④'][oi]} ${o}</div>`).join('')}</div>`).join('')}
      </div>
      <div class="page"><h1>Page 3 · Đáp án, Dịch nghĩa & Từ vựng</h1>
        ${passage.questions.map((q, i) => `<p><strong>Câu ${i + 1}:</strong> ${q.options[q.answer]} — ${q.explain}</p>`).join('')}
        <hr/><h3>Bản dịch tiếng Việt</h3>${passage.lines.map((l, i) => `<p>${i + 1}. ${l.vi}</p>`).join('')}
      </div></body></html>
    `);
    win.document.close();
    win.print();
  });
}
