// View: TOPIK Reading Studio (3-Page GoodNotes Style inspired by Nguyễn Huyền + Read Aloud Pronunciation Grader)
// Trang 1: Bài đọc sạch giãn dòng rộng + Bút dạ quang vàng (Highlight từ mới) + Nghe & Đọc theo chấm âm
// Trang 2: 4 Câu hỏi đọc hiểu chuẩn TOPIK (100% tiếng Hàn A/B/C/D)
// Trang 3: Đáp án, Giải thích, Từ vựng trọng tâm & In/Xuất PDF 3 trang cho GoodNotes + AI tạo bài đọc mới!

import { READING_PASSAGES } from '../data_extra.js';
import { analyzePhonetics } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, generateTopikReadingLessonAI } from '../ai.js';
import { evaluateReadingSpeech, renderIntonationAndPhoneticsHTML, renderGrammarAndVocabAnalysisHTML } from '../reading_analyzer.js';
import { store } from '../store.js';

let customReadings = []; // AI-generated 3-page TOPIK readings in session
let selectedPassageId = READING_PASSAGES[0].id;
let activePage = 1; // 1 (Bài đọc) | 2 (Câu hỏi TOPIK) | 3 (Đáp án & Từ mới)
let toolMode = 'lookup'; // 'lookup' (Chạm tra từ) | 'highlight' (Bút dạ quang vàng kiểu GoodNotes)
let highlightedWords = new Set();
let showVi = false;
let showPh = false;
let readRate = 0.88;
let activeLineIdx = 0;
let gradeScope = 'sentence'; // 'sentence' (Chấm từng câu) | 'passage' (Chấm CẢ ĐOẠN)
let isListeningMic = false;
let activeMicHandle = null;
let liveInterim = '';
let lineResults = {};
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
  const line = passage.lines[activeLineIdx] || passage.lines[0];
  const targetSpeechText = gradeScope === 'passage' ? fullKr : line.kr;
  const resKey = gradeScope === 'passage' ? `${passage.id}-full` : `${passage.id}-${activeLineIdx}`;
  const currentRes = lineResults[resKey];

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left Sidebar: Graded Reading List + AI Generator -->
      <div class="lg:col-span-4 space-y-3">
        <!-- AI Generate New TOPIK Reading Lesson (GoodNotes 3-page style) -->
        <div class="hn-card p-4 space-y-2.5 bg-[#f7ffe0]/70 border-[#dce8b0]">
          <div class="text-xs font-extrabold text-[#4c6b22]">✨ AI Tạo bài luyện đọc TOPIK mới (3 trang)</div>
          <select id="rd-ai-level" class="w-full px-2.5 py-1.5 text-xs font-semibold border border-[#dce8b0] rounded-xl bg-white">
            <option value="TOPIK I (Cấp 1–2)" ${aiLevel === 'TOPIK I (Cấp 1–2)' ? 'selected' : ''}>TOPIK I (Cấp 1–2)</option>
            <option value="TOPIK II (Cấp 3–4)" ${aiLevel === 'TOPIK II (Cấp 3–4)' ? 'selected' : ''}>TOPIK II (Cấp 3–4)</option>
            <option value="TOPIK II (Cấp 5–6)" ${aiLevel === 'TOPIK II (Cấp 5–6)' ? 'selected' : ''}>TOPIK II (Cấp 5–6)</option>
          </select>
          <input id="rd-ai-topic" type="text" value="${aiTopic}" placeholder="Chủ đề (VD: Du lịch Jeju, Công sở, K-Food...)" class="w-full px-2.5 py-1.5 text-xs border border-[#dce8b0] rounded-xl bg-white" />
          <button id="rd-ai-gen-btn" class="w-full hn-btn-primary py-2 text-xs cursor-pointer ${aiGenLoading ? 'opacity-60' : ''}">
            ${aiGenLoading ? 'Gemini đang soạn bài đọc 3 trang...' : '✨ Tạo bài đọc TOPIK mới'}
          </button>
        </div>

        <div class="hn-card p-4 space-y-2">
          <div class="text-xs font-bold text-[#607377] uppercase">Kho bài luyện đọc TOPIK (${allPassages.length})</div>
          ${allPassages.map((p, i) => `
            <button data-rd-id="${p.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
              p.id === passage.id ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
            }">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-teal">${p.level}</span>
              <div class="font-bold text-xs sm:text-sm text-[#172b30] mt-1">Reading ${String(i + 1).padStart(2, '0')}: ${p.title}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Right 3-Page GoodNotes Reading Studio -->
      <div class="lg:col-span-8 hn-card p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#e1ebea]">
          <div>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">${passage.level}</span>
            <h2 class="text-lg font-extrabold text-[#172b30] mt-1">${passage.title}</h2>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button id="rd-play-full" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">🔊 Nghe cả bài</button>
            <button id="rd-print-pdf" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer" title="In hoặc lưu thành PDF 3 trang để chép vào GoodNotes">🖨️ Xuất PDF 3 trang</button>
          </div>
        </div>

        <!-- 3 GoodNotes Pages Tabs -->
        <div class="grid grid-cols-3 gap-2">
          ${[
            { num: 1, label: 'Trang 1 · Bài đọc & Highlight' },
            { num: 2, label: `Trang 2 · Đọc hiểu (${passage.questions.length} câu)` },
            { num: 3, label: 'Trang 3 · Đáp án & Từ mới' }
          ].map((t) => `
            <button data-rd-page="${t.num}" class="py-2 px-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              activePage === t.num ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
            }">${t.label}</button>
          `).join('')}
        </div>

        ${activePage === 1 ? `
          <!-- PAGE 1: Clean Wide-Line-Spacing Reading Sheet + Highlighter + Read Aloud -->
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-[#fdfbf7] border border-[#e1ebea] text-xs">
              <div class="flex items-center gap-1.5">
                <button id="rd-mode-lookup" class="px-2.5 py-1 rounded-lg font-bold cursor-pointer ${toolMode === 'lookup' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea]'}">🔍 Chạm tra từ</button>
                <button id="rd-mode-hl" class="px-2.5 py-1 rounded-lg font-bold cursor-pointer ${toolMode === 'highlight' ? 'bg-[#fff38a] text-[#2b1d23] border border-[#dce8b0]' : 'bg-white border border-[#e1ebea]'}">🖍️ Bút dạ quang (${highlightedWords.size})</button>
              </div>
              <div class="flex items-center gap-3">
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-ph" ${showPh ? 'checked' : ''} class="accent-[#15535e]" /> Biến âm</label>
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-vi" ${showVi ? 'checked' : ''} class="accent-[#15535e]" /> Dịch Việt</label>
              </div>
            </div>

            <!-- Wide-spaced GoodNotes Paper Reading Box -->
            <div class="p-6 rounded-2xl bg-white border-2 border-[#f0d7df] shadow-inner space-y-4">
              <div class="text-[11px] text-[#607377]">
                ${toolMode === 'highlight' ? '🖍️ Đang bật Bút dạ quang: chạm vào từ tiếng Hàn để tô vàng đánh dấu từ mới/manh mối.' : '🔍 Đang bật Tra từ: chạm vào bất kỳ từ tiếng Hàn nào để tra nghĩa & lưu SRS.'}
              </div>
              <div class="space-y-3">
                ${passage.lines.map((l, idx) => `
                  <div data-rd-pick="${idx}" class="p-2.5 rounded-xl transition ${idx === activeLineIdx ? 'bg-[#f7ffe0]/60' : 'hover:bg-[#fdfbf7]'}">
                    <div class="kr text-lg sm:text-xl font-medium text-[#172b30] leading-[2.3]">
                      <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#fdebf0] text-[#ca6180] text-[11px] font-bold mr-1.5 align-middle">${idx + 1}</span>
                      ${renderGoodNotesKoreanText(l.kr)}
                    </div>
                    ${showPh ? `<div class="kr text-xs text-[#15535e] mt-1 pl-7">[${analyzePhonetics(l.kr).phonetic}]</div>` : ''}
                    ${showVi ? `<div class="text-xs sm:text-sm text-[#607377] mt-1 pl-7">🇻🇳 ${l.vi}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Read Aloud & Pronunciation Grader (Sentence OR Full Passage + Intonation + Phonetics) -->
            <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-1.5">
                  <button data-rd-scope="sentence" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${gradeScope === 'sentence' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377]'}">Chấm từng câu (Câu ${activeLineIdx + 1})</button>
                  <button data-rd-scope="passage" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${gradeScope === 'passage' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377]'}">Chấm CẢ ĐOẠN (${passage.lines.length} câu)</button>
                </div>
                <div class="flex gap-1.5">
                  <button id="rd-listen-line" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">🔊 Nghe mẫu</button>
                  <button id="rd-mic-line" class="px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${isListeningMic ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-primary'}">
                    ${isListeningMic ? '⏹ Dừng thu âm' : '🎤 Đọc theo & Chấm điểm'}
                  </button>
                </div>
              </div>

              ${isListeningMic ? `<div class="p-2.5 rounded-xl bg-white border border-[#fcb7c7] text-xs text-[#ca6180] font-semibold">🎙️ Đang nghe giọng tiếng Hàn của bạn... ${liveInterim ? `<span class="kr text-[#2b1d23]">"${liveInterim}"</span>` : '(Hãy đọc rõ và bấm ⏹ Dừng khi xong)'}</div>` : ''}

              <!-- Fallback dictation box for iOS Safari / manual testing -->
              <div class="flex gap-1.5">
                <input id="rd-dictate-fallback" type="text" placeholder="Nếu dùng iPhone Safari: bấm micro trên bàn phím iPhone đọc vào đây rồi bấm Chấm..." class="flex-1 px-2.5 py-1.5 text-xs kr border border-[#e1ebea] rounded-xl bg-white" />
                <button id="rd-dictate-grade" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer shrink-0">Chấm đoạn này</button>
              </div>

              ${currentRes ? `
                <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] space-y-3 text-xs">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span>Bạn đã đọc: <strong class="kr text-[#172b30]">"${currentRes.spoken}"</strong></span>
                    <span class="px-2.5 py-0.5 rounded-full font-extrabold ${currentRes.score >= 80 ? 'badge-sage' : 'badge-rose'}">Điểm: ${currentRes.score}/100</span>
                  </div>
                  <div class="flex flex-wrap gap-1">${currentRes.syllables.slice(0, 60).map((s) => `<span class="px-1.5 py-0.5 rounded kr font-bold ${s.match ? 'badge-sage' : 'badge-rose'}">${s.char}</span>`).join('')}</div>
                  ${renderIntonationAndPhoneticsHTML(currentRes)}
                </div>
              ` : ''}
            </div>

            <!-- Applied Grammar & Learned Vocab Analysis for the Entire Passage -->
            ${renderGrammarAndVocabAnalysisHTML(fullKr)}
          </div>
        ` : activePage === 2 ? `
          <!-- PAGE 2: TOPIK Reading Comprehension Questions (Korean) -->
          <div class="space-y-3">
            <div class="text-xs text-[#607377]">Trả lời các câu hỏi đọc hiểu chuẩn TOPIK (bằng tiếng Hàn) rồi xem đối chiếu ở Trang 3.</div>
            ${passage.questions.map((q, qi) => {
              const picked = quizAnswers[`${passage.id}-${qi}`];
              return `
                <div class="p-4 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2.5">
                  <div class="font-bold text-sm kr text-[#172b30]">Câu ${qi + 1}. ${q.q}</div>
                  ${showVi && q.qVi ? `<div class="text-xs text-[#607377]">🇻🇳 ${q.qVi}</div>` : ''}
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
          <!-- PAGE 3: Answer Key, Highlighted Vocab Review & Full Translation -->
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
  });

  container.querySelectorAll('[data-rd-id]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedPassageId = b.dataset.rdId;
      activeLineIdx = 0;
      activePage = 1;
      renderReading(container, ctx);
    })
  );
  container.querySelectorAll('[data-rd-page]').forEach((b) =>
    b.addEventListener('click', () => {
      activePage = Number(b.dataset.rdPage);
      renderReading(container, ctx);
    })
  );
  document.getElementById('rd-mode-lookup')?.addEventListener('click', () => { toolMode = 'lookup'; renderReading(container, ctx); });
  document.getElementById('rd-mode-hl')?.addEventListener('click', () => { toolMode = 'highlight'; renderReading(container, ctx); });
  document.getElementById('rd-tog-ph')?.addEventListener('change', (e) => { showPh = e.target.checked; renderReading(container, ctx); });
  document.getElementById('rd-tog-vi')?.addEventListener('change', (e) => { showVi = e.target.checked; renderReading(container, ctx); });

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

  container.querySelectorAll('[data-rd-pick]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-rd-word]') || e.target.closest('.kr-token')) return;
      activeLineIdx = Number(el.dataset.rdPick);
      renderReading(container, ctx);
    })
  );
  container.querySelectorAll('[data-rd-scope]').forEach((b) =>
    b.addEventListener('click', () => {
      gradeScope = b.dataset.rdScope;
      renderReading(container, ctx);
    })
  );
  document.getElementById('rd-play-full')?.addEventListener('click', () => speakKorean(fullKr, readRate));
  document.getElementById('rd-listen-line')?.addEventListener('click', () => speakKorean(targetSpeechText, readRate));
  document.getElementById('rd-dictate-grade')?.addEventListener('click', () => {
    const val = document.getElementById('rd-dictate-fallback')?.value.trim();
    if (!val) return ctx.showToast('Hãy nhập hoặc dùng mic bàn phím điện thoại đọc câu tiếng Hàn vào ô.', 'error');
    lineResults[resKey] = evaluateReadingSpeech(targetSpeechText, val);
    renderReading(container, ctx);
  });
  document.getElementById('rd-mic-line')?.addEventListener('click', () => {
    if (isListeningMic) {
      activeMicHandle?.stop();
      isListeningMic = false;
      renderReading(container, ctx);
      return;
    }
    isListeningMic = true;
    liveInterim = '';
    renderReading(container, ctx);
    activeMicHandle = startKoreanRecognition({
      onInterim: (txt) => {
        liveInterim = txt;
        renderReading(container, ctx);
      },
      onResult: (spoken) => {
        const evaluated = evaluateReadingSpeech(targetSpeechText, spoken);
        lineResults[resKey] = evaluated;
        if (evaluated.score < 75) {
          store.logError({
            skill: 'Phát âm & Biến âm',
            prompt: `Đọc theo (${gradeScope === 'passage' ? 'Cả đoạn' : 'Câu ' + (activeLineIdx + 1)}): ${targetSpeechText.slice(0, 80)}`,
            userAnswer: spoken,
            correctAnswer: `[${evaluated.phonetic.slice(0, 80)}]`,
            explanation: evaluated.phoneticTip,
            source: passage.title
          });
        }
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: () => {
        isListeningMic = false;
        activeMicHandle = null;
        renderReading(container, ctx);
      }
    });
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

  // Print / Export 3-Page GoodNotes PDF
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
