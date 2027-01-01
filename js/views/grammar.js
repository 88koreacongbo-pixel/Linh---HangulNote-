// View 3: Ngữ pháp 4 thẻ (1. Công thức -> 2. Mẹo & Bẫy + Politeness Slider -> 3. Ví dụ -> 4. Luyện tập + Hỏi AI)

import { GRAMMAR_LIST } from '../data.js';
import { GRAMMAR_SOCIAL_TIPS, GRAMMAR_COMPARE_TABLES } from '../data_extra.js';
import { store } from '../store.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, researchGrammarSocialTips } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML } from '../reading_analyzer.js';

let selectedGrammarId = GRAMMAR_LIST[0].id;
let activeStep = 1; // 1..4
let politenessLevel = 1; // 0: casual, 1: polite, 2: formal
let exerciseAnswers = {}; // { `${gId}-${idx}`: { picked, correct } }
let aiGrammarResearch = {}; // { [gId]: result }
let aiResearchLoading = false;
let gramMicTarget = null;
let gramMicHandle = null;
let gramSpeechEval = {}; // { [tag]: evalObj }

function stopGramMic() {
  if (gramMicHandle) {
    try { gramMicHandle.stop(); } catch {}
    gramMicHandle = null;
  }
  gramMicTarget = null;
}

function toggleGrammarMic({ tag, expectedKr, interimId, container, ctx }) {
  if (gramMicTarget === tag) {
    stopGramMic();
    renderGrammar(container, ctx);
    return;
  }
  stopGramMic();
  gramMicTarget = tag;
  renderGrammar(container, ctx);
  let capturedUrl = null;
  let handled = false;
  gramMicHandle = startKoreanRecognition({
    continuous: false,
    onInterim: (txt) => {
      const el = document.getElementById(interimId);
      if (el) el.textContent = `"${txt}"`;
    },
    onAudioReady: (url) => { capturedUrl = url; },
    onResult: (t, url) => {
      handled = true;
      gramSpeechEval[tag] = evaluateReadingSpeech(expectedKr || t, t, url || capturedUrl);
    },
    onError: (m) => ctx.showToast(m, 'error'),
    onEnd: (url) => {
      if (!handled) gramSpeechEval[tag] = evaluateReadingSpeech(expectedKr, '', url || capturedUrl);
      gramMicTarget = null;
      gramMicHandle = null;
      renderGrammar(container, ctx);
    }
  });
}

export function renderGrammar(container, ctx) {
  const g = GRAMMAR_LIST.find((x) => x.id === selectedGrammarId) || GRAMMAR_LIST[0];

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Grammar Sidebar -->
      <div class="lg:col-span-4 hn-card p-3.5 space-y-2">
        <div class="text-xs font-bold text-[#607377] uppercase tracking-wide px-1">Cấu trúc ngữ pháp (${GRAMMAR_LIST.length})</div>
        <div class="space-y-1.5">
          ${GRAMMAR_LIST.map((item) => {
            const active = item.id === g.id;
            return `
              <button data-select-grammar="${item.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
                active ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
              }">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-sm kr text-[#172b30]">${item.title}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-indigo shrink-0">TOPIK ${item.topikLevel}</span>
                </div>
                <div class="text-xs text-[#607377] mt-0.5">${item.subtitle}</div>
                <div class="text-[11px] text-[#15535e] mt-1 font-medium">${item.lesson}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Right 4-Card Learning Area -->
      <div id="grammar-workspace" class="lg:col-span-8 hn-card p-5 space-y-5 scroll-mt-20">
        <div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#e1ebea]">
          <div>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-teal">${g.lesson}</span>
            <h2 class="text-2xl font-extrabold kr text-[#172b30] mt-1.5">${g.title}</h2>
            <p class="text-sm text-[#607377]">${g.subtitle}</p>
          </div>
          <button id="gram-ask-ai" class="hn-btn-soft px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Hỏi Gia sư AI về cấu trúc này
          </button>
        </div>

        <!-- 4 Step Tabs -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          ${[
            { step: 1, label: '1. Công thức' },
            { step: 2, label: '2. Mẹo & Bẫy' },
            { step: 3, label: '3. Ví dụ' },
            { step: 4, label: '4. Luyện tập' }
          ].map((t) => `
            <button data-gstep="${t.step}" class="py-2.5 px-3 rounded-xl text-xs font-bold cursor-pointer transition ${
              activeStep === t.step ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377] hover:text-[#172b30]'
            }">${t.label}</button>
          `).join('')}
        </div>

        <!-- Step Body -->
        <div id="grammar-step-body"></div>

        <!-- Step Footer Nav -->
        <div class="flex items-center justify-between pt-3 border-t border-[#e1ebea]">
          <button id="g-prev" class="hn-btn-outline px-3.5 py-2 text-xs cursor-pointer ${activeStep === 1 ? 'opacity-40 pointer-events-none' : ''}">← Bước trước</button>
          <span class="text-xs text-[#607377]">Thẻ ${activeStep} / 4</span>
          <button id="g-next" class="hn-btn-primary px-3.5 py-2 text-xs cursor-pointer ${activeStep === 4 ? 'opacity-40 pointer-events-none' : ''}">Bước tiếp theo →</button>
        </div>
      </div>
    </div>
  `;

  const bodyEl = document.getElementById('grammar-step-body');
  if (activeStep === 1) renderStep1(bodyEl, g);
  else if (activeStep === 2) renderStep2(bodyEl, g, container, ctx);
  else if (activeStep === 3) renderStep3(bodyEl, g, container, ctx);
  else renderStep4(bodyEl, g, container, ctx);

  container.querySelectorAll('[data-select-grammar]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedGrammarId = b.dataset.selectGrammar;
      activeStep = 1;
      renderGrammar(container, ctx);
      ctx.scrollToWorkspace?.('grammar-workspace');
    })
  );
  container.querySelectorAll('[data-gstep]').forEach((b) =>
    b.addEventListener('click', () => {
      activeStep = Number(b.dataset.gstep);
      renderGrammar(container, ctx);
      ctx.scrollToWorkspace?.('grammar-workspace');
    })
  );
  document.getElementById('g-prev')?.addEventListener('click', () => {
    if (activeStep > 1) { activeStep -= 1; renderGrammar(container, ctx); }
  });
  document.getElementById('g-next')?.addEventListener('click', () => {
    if (activeStep < 4) { activeStep += 1; renderGrammar(container, ctx); }
  });
  document.getElementById('gram-ask-ai')?.addEventListener('click', () =>
    ctx.openTutorWithPrompt(`Giải thích thêm cách phân biệt và cho ví dụ thực tế về cấu trúc "${g.title}"`, `Ngữ pháp: ${g.title}`)
  );
}

function renderStep1(el, g) {
  el.innerHTML = `
    <div class="space-y-3">
      <div class="p-4 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] space-y-2">
        <div class="text-xs font-bold text-[#15535e] uppercase">Công thức & Cách chia</div>
        ${g.formula.map((f) => `<div class="text-sm text-[#172b30] flex items-start gap-2"><span class="text-[#15535e] font-bold">•</span><span class="kr">${f}</span></div>`).join('')}
      </div>
      ${g.irregularNote ? `
        <div class="p-3.5 rounded-xl bg-[#fdf7e6] border border-[#f0dfa8] text-xs text-[#8c6209]">
          <strong>⚠️ Ngoại lệ / Lưu ý quan trọng:</strong> ${g.irregularNote}
        </div>
      ` : ''}
    </div>
  `;
}

function renderStep2(el, g, container, ctx) {
  const ps = g.politenessSlider;
  const social = GRAMMAR_SOCIAL_TIPS[g.id];
  const cmpTable = GRAMMAR_COMPARE_TABLES[g.id];
  const aiExtra = aiGrammarResearch[g.id];
  const levels = [
    { key: 'casual', label: 'Thân mật (반말)', data: ps.casual, badge: 'badge-amber' },
    { key: 'polite', label: 'Lịch sự (-아/어요)', data: ps.polite, badge: 'badge-teal' },
    { key: 'formal', label: 'Trang trọng (-습니다)', data: ps.formal, badge: 'badge-indigo' }
  ];
  const current = levels[politenessLevel];
  const ph = analyzePhonetics(current.data.kr);
  const qEnc = encodeURIComponent(social?.searchQuery || `ngữ pháp tiếng Hàn ${g.title}`);

  el.innerHTML = `
    <div class="space-y-4">
      ${social?.goldenRule ? `
        <div class="p-3.5 rounded-xl bg-[#e7f2f3] border border-[#15535e]/30">
          <div class="text-[11px] font-bold text-[#15535e] uppercase">⭐ Quy tắc vàng phân biệt nhanh</div>
          <div class="text-sm font-extrabold text-[#172b30] mt-1">${social.goldenRule}</div>
        </div>
      ` : ''}

      ${cmpTable ? `
        <div class="rounded-2xl border border-[#e1ebea] overflow-hidden bg-white shadow-sm">
          <div class="px-4 py-2.5 bg-[#15535e] text-white font-bold text-xs sm:text-sm flex items-center justify-between">
            <span>📊 ${cmpTable.title}</span>
            <span class="text-[11px] opacity-90">(O) Đúng · (X) Sai</span>
          </div>
          <div class="grid grid-cols-2 bg-[#f4f7f7] border-b border-[#e1ebea] text-center font-extrabold text-sm kr text-[#15535e]">
            <div class="py-2 border-r border-[#e1ebea]">${cmpTable.leftHeader}</div>
            <div class="py-2">${cmpTable.rightHeader}</div>
          </div>
          <div class="divide-y divide-[#e1ebea]">
            ${cmpTable.rows.map((r) => `
              <div class="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#e1ebea] text-xs">
                <div class="p-3 space-y-1">
                  <div class="font-bold text-[#172b30]">${r.leftTitle}</div>
                  <div class="text-[#607377] whitespace-pre-line leading-relaxed kr">${makeInteractiveKorean(r.leftBody)}</div>
                </div>
                <div class="p-3 space-y-1 bg-[#fdfbf7]/70">
                  <div class="font-bold text-[#172b30]">${r.rightTitle}</div>
                  <div class="text-[#607377] whitespace-pre-line leading-relaxed kr">${makeInteractiveKorean(r.rightBody)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="space-y-2">
        <div class="font-bold text-sm text-[#172b30]">${g.trapCompare.title}</div>
        <div class="space-y-2">
          ${g.trapCompare.rows.map((r) => `
            <div class="p-3 rounded-xl border border-[#e1ebea] bg-white">
              <div class="text-xs font-bold text-[#15535e]">${r.item}</div>
              <div class="text-sm kr font-semibold text-[#172b30] mt-1">${makeInteractiveKorean(r.a)}</div>
              <div class="text-xs text-[#607377] mt-0.5">${r.b}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Social Media Community Tips & Deep Search (TikTok / YouTube / Facebook + Gemini) -->
      <div class="p-4 rounded-2xl bg-[#eff1fd]/60 border border-[#d5dbf7] space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-[#3a4699] uppercase">🔍 Mẹo phân biệt thực chiến từ TikTok / Facebook / YouTube</div>
            <div class="text-[11px] text-[#607377]">Tổng hợp các cách nhớ & sắc thái hay chia sẻ trên mạng xã hội</div>
          </div>
          <button id="btn-ai-research-grammar" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer ${aiResearchLoading ? 'opacity-60' : ''}">
            ${aiResearchLoading ? 'Gemini đang tổng hợp...' : '✨ Gemini tổng hợp hết cách dùng'}
          </button>
        </div>

        ${social?.communityTips?.length ? `
          <div class="space-y-2">
            ${social.communityTips.map((t) => `
              <div class="p-3 rounded-xl bg-white border border-[#d5dbf7] text-xs space-y-1">
                <div class="flex items-center justify-between">
                  <strong class="text-[#172b30]">${t.title}</strong>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-indigo">${t.platform}</span>
                </div>
                <div class="text-[#607377] whitespace-pre-line leading-relaxed kr">${t.body}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${aiExtra ? `
          <div class="p-3 rounded-xl bg-white border border-[#15535e]/30 text-xs space-y-2">
            <div class="font-bold text-[#15535e]">✨ Tổng hợp mở rộng từ Gemini:</div>
            <div class="font-semibold text-[#172b30]">${aiExtra.coreRule}</div>
            ${(aiExtra.usages || []).map((u) => `
              <div class="p-2 rounded-lg bg-[#f4f7f7]">
                <div class="font-bold text-[#15535e]">${u.case}</div>
                <div class="kr font-semibold">${u.kr}</div>
                <div class="text-[#607377]">${u.vi} ${u.note ? `— ${u.note}` : ''}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="flex flex-wrap gap-2 pt-1">
          <a href="https://www.tiktok.com/search?q=${qEnc}" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1.5 text-xs flex items-center gap-1">🎵 Tìm video TikTok</a>
          <a href="https://www.youtube.com/results?search_query=${qEnc}" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1.5 text-xs flex items-center gap-1">▶️ Tìm video YouTube</a>
          <a href="https://www.facebook.com/search/top/?q=${qEnc}" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1.5 text-xs flex items-center gap-1">📘 Tìm bài Facebook</a>
        </div>
      </div>

      <!-- Politeness Slider -->
      <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <div class="text-xs font-bold text-[#15535e] uppercase">Thanh trượt Kính ngữ (Politeness Slider)</div>
            <div class="text-xs text-[#607377]">Nghĩa: "${ps.meaning}"</div>
          </div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${current.badge}">${current.label}</span>
        </div>

        <input id="politeness-range" type="range" min="0" max="2" step="1" value="${politenessLevel}" class="w-full accent-[#15535e] cursor-pointer" />
        <div class="flex justify-between text-[11px] font-medium text-[#607377]">
          <span>Thân mật (반말)</span>
          <span>Lịch sự (-아/어요)</span>
          <span>Trang trọng (-습니다)</span>
        </div>

        <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] space-y-2">
          <div class="flex items-center justify-between gap-3">
            <div>
              <div class="text-lg font-extrabold kr text-[#172b30]">${makeInteractiveKorean(current.data.kr)}</div>
              <div class="text-xs kr text-[#15535e]">[${ph.phonetic}]</div>
              <div class="text-xs text-[#607377] mt-1">${current.data.note}</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button id="ps-speak-btn" class="hn-btn-soft p-2.5 cursor-pointer" title="Nghe mẫu"><i data-lucide="volume-2" class="w-4 h-4"></i></button>
              <button id="ps-mic-btn" class="px-2.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${gramMicTarget === `ps-${g.id}-${current.key}` ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-primary'}">${gramMicTarget === `ps-${g.id}-${current.key}` ? '⏹ Dừng' : '🎤 Đọc thử'}</button>
            </div>
          </div>
          ${gramMicTarget === `ps-${g.id}-${current.key}` ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe bạn đọc... <span id="ps-mic-interim" class="kr text-[#2b1d23]"></span></div>` : ''}
          ${gramSpeechEval[`ps-${g.id}-${current.key}`] ? renderSpeechEvalCardHTML(gramSpeechEval[`ps-${g.id}-${current.key}`], { compact: true }) : ''}
        </div>
      </div>
    </div>
  `;

  document.getElementById('politeness-range')?.addEventListener('input', (e) => {
    politenessLevel = Number(e.target.value);
    renderGrammar(container, ctx);
  });
  document.getElementById('ps-speak-btn')?.addEventListener('click', () => speakKorean(current.data.kr));
  document.getElementById('ps-mic-btn')?.addEventListener('click', () => {
    toggleGrammarMic({
      tag: `ps-${g.id}-${current.key}`,
      expectedKr: current.data.kr,
      interimId: 'ps-mic-interim',
      container,
      ctx
    });
  });
  el.querySelectorAll('[data-speak-word]').forEach((b) => b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78)));
  document.getElementById('btn-ai-research-grammar')?.addEventListener('click', async () => {
    aiResearchLoading = true;
    renderGrammar(container, ctx);
    aiGrammarResearch[g.id] = await researchGrammarSocialTips(g.title);
    aiResearchLoading = false;
    renderGrammar(container, ctx);
  });
}

function renderStep3(el, g, container, ctx) {
  el.innerHTML = `
    <div class="space-y-2.5">
      <div class="text-xs text-[#607377]">Chạm vào bất kỳ từ tiếng Hàn nào để tra từ điển, hoặc bấm <strong>🎤 Nói câu này</strong> để luyện phát âm thay vì viết.</div>
      ${g.examples.map((ex, idx) => {
        const ph = analyzePhonetics(ex.kr);
        const tag = `g3-${g.id}-${idx}`;
        const isMic = gramMicTarget === tag;
        const ev = gramSpeechEval[tag];
        return `
          <div class="p-4 rounded-xl border border-[#e1ebea] bg-white space-y-2">
            <div class="flex items-start justify-between gap-3">
              <div class="space-y-1">
                <div class="text-base font-bold kr text-[#172b30]">${makeInteractiveKorean(ex.kr)}</div>
                <div class="text-xs kr text-[#15535e]">[${ph.phonetic}]</div>
                <div class="text-sm text-[#607377]">${ex.vi}</div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button data-g-speak="${ex.kr}" class="hn-btn-outline p-2 cursor-pointer" title="Nghe mẫu"><i data-lucide="volume-2" class="w-4 h-4 text-[#15535e]"></i></button>
                <button data-g3-mic="${idx}" class="px-2.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${isMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-primary'}">${isMic ? '⏹ Dừng & Chấm' : '🎤 Nói câu này'}</button>
              </div>
            </div>
            ${isMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe câu ví dụ ${idx + 1}... <span id="g3-interim-${idx}" class="kr text-[#2b1d23]"></span></div>` : ''}
            ${ev ? renderSpeechEvalCardHTML(ev, { compact: true }) : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
  el.querySelectorAll('[data-g-speak]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.gSpeak))
  );
  el.querySelectorAll('[data-speak-word]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
  );
  el.querySelectorAll('[data-g3-mic]').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.g3Mic);
      const ex = g.examples[idx];
      if (!ex) return;
      toggleGrammarMic({
        tag: `g3-${g.id}-${idx}`,
        expectedKr: ex.kr,
        interimId: `g3-interim-${idx}`,
        container,
        ctx
      });
    })
  );
}

function renderStep4(el, g, container, ctx) {
  el.innerHTML = `
    <div class="space-y-4">
      <div class="text-xs text-[#607377]">Chọn đáp án để chấm ngay. Nếu trả lời sai, câu hỏi sẽ tự động lưu vào <strong>Kho ghi chú & Lỗi sai</strong> để ôn lại.</div>
      ${g.exercises.map((ex, idx) => {
        const key = `${g.id}-${idx}`;
        const ans = exerciseAnswers[key];
        return `
          <div class="p-4 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-3">
            <div class="font-bold text-sm kr text-[#172b30]">Câu ${idx + 1}: ${ex.q}</div>
            <div class="grid grid-cols-2 gap-2">
              ${ex.options.map((opt, oi) => {
                let cls = 'bg-white border-[#e1ebea] text-[#172b30] hover:border-[#15535e]';
                if (ans) {
                  if (oi === ex.answer) cls = 'bg-[#edf7f1] border-[#1c6b45] text-[#1c6b45] font-bold';
                  else if (oi === ans.picked && oi !== ex.answer) cls = 'bg-[#fdf0ee] border-[#b43c32] text-[#b43c32]';
                }
                return `<button data-g-ans="${idx}:${oi}" class="p-2.5 rounded-xl border text-sm kr text-left cursor-pointer transition ${cls}">${opt}</button>`;
              }).join('')}
            </div>
            ${ans ? `
              <div class="p-3 rounded-xl text-xs ${ans.correct ? 'badge-sage' : 'badge-rose'}">
                <strong>${ans.correct ? '✓ Chính xác!' : '✗ Chưa đúng (đã lưu vào Kho lỗi sai):'}</strong> ${ex.explain}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;

  el.querySelectorAll('[data-g-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      const [idxStr, oiStr] = b.dataset.gAns.split(':');
      const idx = Number(idxStr);
      const oi = Number(oiStr);
      const ex = g.exercises[idx];
      const correct = oi === ex.answer;
      exerciseAnswers[`${g.id}-${idx}`] = { picked: oi, correct };
      if (!correct) {
        store.logError({
          skill: 'Ngữ pháp',
          prompt: ex.q,
          userAnswer: ex.options[oi],
          correctAnswer: ex.options[ex.answer],
          explanation: ex.explain,
          source: `Ngữ pháp · ${g.title}`
        });
        ctx.showToast('Đã tự động lưu câu sai vào Kho ghi chú & Lỗi sai!', 'error');
      } else {
        ctx.showToast('Chính xác!', 'success');
      }
      renderGrammar(container, ctx);
    })
  );
}
