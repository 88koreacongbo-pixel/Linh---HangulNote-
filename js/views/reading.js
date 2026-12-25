// View: Đọc bài & Luyện đọc theo (Nghe đọc mẫu lần 1 -> Tự đọc theo -> Chấm điểm & Phân tích lỗi phát âm + Dịch tiếng Việt)

import { READING_PASSAGES } from '../data_extra.js';
import { analyzePhonetics, makeInteractiveKorean, isHangulSyllable } from '../phonetics.js';
import { speakKorean, startKoreanRecognition } from '../ai.js';
import { store } from '../store.js';

let selectedPassageId = READING_PASSAGES[0].id;
let activeLineIdx = 0;
let showVi = true;
let showPh = true;
let readRate = 0.88;
let isListeningMic = false;
let lineResults = {}; // { `${passageId}-${lineIdx}`: { spoken, score, syllables, phoneticTips } }

export function renderReading(container, ctx) {
  const passage = READING_PASSAGES.find((p) => p.id === selectedPassageId) || READING_PASSAGES[0];
  const line = passage.lines[activeLineIdx] || passage.lines[0];
  const ph = analyzePhonetics(line.kr);
  const resKey = `${passage.id}-${activeLineIdx}`;
  const currentRes = lineResults[resKey];

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left Passage Selector -->
      <div class="lg:col-span-4 hn-card p-4 space-y-2.5">
        <div class="text-xs font-bold text-[#607377] uppercase">Kho bài đọc luyện phát âm (${READING_PASSAGES.length})</div>
        ${READING_PASSAGES.map((p) => `
          <button data-rd-id="${p.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
            p.id === passage.id ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
          }">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-teal">${p.level}</span>
            <div class="font-bold text-sm text-[#172b30] mt-1">${p.title}</div>
            <div class="text-[11px] text-[#607377] mt-0.5">${p.source} · ${p.lines.length} câu</div>
          </button>
        `).join('')}
      </div>

      <!-- Right Reading Stage -->
      <div class="lg:col-span-8 space-y-4">
        <div class="hn-card p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#e1ebea]">
            <div>
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">${passage.level}</span>
              <h2 class="text-lg font-extrabold text-[#172b30] mt-1">${passage.title}</h2>
              <p class="text-xs text-[#607377]">Bước 1: Nghe đọc mẫu lần 1 → Bước 2: Bấm mic đọc theo từng câu → Bước 3: Xem điểm & phân tích lỗi âm tiết.</p>
            </div>
            <button id="rd-play-full" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer shrink-0">
              <i data-lucide="volume-2" class="w-4 h-4"></i> Nghe đọc mẫu cả bài
            </button>
          </div>

          <!-- Controls -->
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-1.5">
              <span class="font-semibold text-[#607377]">Tốc độ:</span>
              ${[0.7, 0.88, 1.0, 1.15].map((r) => `
                <button data-rd-rate="${r}" class="px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                  readRate === r ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
                }">${r}x</button>
              `).join('')}
            </div>
            <div class="flex items-center gap-3">
              <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-ph" ${showPh ? 'checked' : ''} class="accent-[#15535e]" /> Biến âm</label>
              <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="rd-tog-vi" ${showVi ? 'checked' : ''} class="accent-[#15535e]" /> Dịch tiếng Việt</label>
            </div>
          </div>

          <!-- Active Sentence Practice Box -->
          <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] space-y-3">
            <div class="flex items-center justify-between text-xs text-[#607377]">
              <span class="font-bold text-[#15535e]">Đang luyện Câu ${activeLineIdx + 1} / ${passage.lines.length}</span>
              <div class="flex gap-1.5">
                <button id="rd-prev-line" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">← Câu trước</button>
                <button id="rd-next-line" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">Câu sau →</button>
              </div>
            </div>

            <div class="text-xl font-extrabold kr text-[#172b30] leading-relaxed">${makeInteractiveKorean(line.kr)}</div>
            ${showPh ? `<div class="text-sm kr font-semibold text-[#15535e]">[${ph.phonetic}]</div>` : ''}
            ${showVi ? `<div class="text-sm text-[#607377]">🇻🇳 ${line.vi}</div>` : ''}

            ${ph.rulesApplied.length ? `
              <div class="flex flex-wrap gap-1.5">
                ${ph.rulesApplied.map((r) => `<span class="text-[11px] px-2 py-0.5 rounded-full font-semibold ${r.cssClass}">${r.name}: ${r.examples[0] || ''}</span>`).join('')}
              </div>
            ` : ''}

            <div class="flex flex-wrap gap-2 pt-2">
              <button id="rd-listen-line" class="hn-btn-soft px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
                <i data-lucide="play" class="w-3.5 h-3.5"></i> 1. Nghe câu mẫu
              </button>
              <button id="rd-mic-line" class="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                isListeningMic ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-primary'
              }">
                <i data-lucide="mic" class="w-3.5 h-3.5"></i> ${isListeningMic ? 'Đang nghe bạn đọc...' : '2. Tôi đọc theo & Chấm điểm'}
              </button>
            </div>

            ${currentRes ? `
              <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-[#172b30]">Phân tích phát âm câu ${activeLineIdx + 1}:</span>
                  <span class="text-sm font-extrabold px-2.5 py-0.5 rounded-full ${currentRes.score >= 80 ? 'badge-sage' : 'badge-rose'}">Điểm: ${currentRes.score}/100</span>
                </div>
                <div class="text-xs text-[#607377]">Máy nghe được bạn đọc: <strong class="kr text-[#172b30]">"${currentRes.spoken}"</strong></div>
                <div class="flex flex-wrap gap-1">
                  ${currentRes.syllables.map((s) => `
                    <span class="px-2 py-0.5 rounded-lg text-sm kr font-bold ${s.match ? 'badge-sage' : 'badge-rose'}" title="${s.match ? 'Đọc chuẩn' : 'Cần đọc rõ hơn'}">${s.char}</span>
                  `).join('')}
                </div>
                <div class="text-xs text-[#8c6209] bg-[#fdf7e6] border border-[#f0dfa8] rounded-lg p-2.5">
                  ${currentRes.feedback}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Full Passage Overview -->
          <div class="space-y-1.5">
            <div class="text-xs font-bold text-[#607377] uppercase">Toàn bộ bài đọc (Bấm vào câu để luyện · Chạm từ để tra từ điển)</div>
            ${passage.lines.map((l, idx) => {
              const r = lineResults[`${passage.id}-${idx}`];
              return `
                <div data-rd-pick="${idx}" class="p-3 rounded-xl border cursor-pointer transition flex items-start justify-between gap-2 ${
                  idx === activeLineIdx ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
                }">
                  <div>
                    <div class="kr text-sm font-bold text-[#172b30]">${idx + 1}. ${makeInteractiveKorean(l.kr)}</div>
                    ${showVi ? `<div class="text-xs text-[#607377] mt-0.5">${l.vi}</div>` : ''}
                  </div>
                  ${r ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${r.score >= 80 ? 'badge-sage' : 'badge-amber'}">${r.score}%</span>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-rd-id]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedPassageId = b.dataset.rdId;
      activeLineIdx = 0;
      renderReading(container, ctx);
    })
  );
  container.querySelectorAll('[data-rd-rate]').forEach((b) =>
    b.addEventListener('click', () => {
      readRate = Number(b.dataset.rdRate);
      renderReading(container, ctx);
    })
  );
  document.getElementById('rd-tog-ph')?.addEventListener('change', (e) => { showPh = e.target.checked; renderReading(container, ctx); });
  document.getElementById('rd-tog-vi')?.addEventListener('change', (e) => { showVi = e.target.checked; renderReading(container, ctx); });
  document.getElementById('rd-play-full')?.addEventListener('click', () => {
    speakKorean(passage.lines.map((l) => l.kr).join(' '), readRate);
  });
  document.getElementById('rd-listen-line')?.addEventListener('click', () => speakKorean(line.kr, readRate));
  document.getElementById('rd-prev-line')?.addEventListener('click', () => {
    activeLineIdx = Math.max(0, activeLineIdx - 1);
    renderReading(container, ctx);
  });
  document.getElementById('rd-next-line')?.addEventListener('click', () => {
    activeLineIdx = Math.min(passage.lines.length - 1, activeLineIdx + 1);
    renderReading(container, ctx);
  });
  container.querySelectorAll('[data-rd-pick]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target.closest('.kr-token')) return;
      activeLineIdx = Number(el.dataset.rdPick);
      renderReading(container, ctx);
    })
  );

  document.getElementById('rd-mic-line')?.addEventListener('click', () => {
    if (isListeningMic) return;
    isListeningMic = true;
    renderReading(container, ctx);
    startKoreanRecognition({
      onResult: (spoken) => {
        const targetChars = Array.from(line.kr).filter(isHangulSyllable);
        const spokenChars = Array.from(spoken).filter(isHangulSyllable);
        const spokenSet = new Set(spokenChars);
        let hits = 0;
        const missed = [];
        const syllables = targetChars.map((ch, idx) => {
          const match = spokenChars[idx] === ch || spokenSet.has(ch);
          if (match) hits += 1;
          else missed.push(ch);
          return { char: ch, match };
        });
        const score = targetChars.length ? Math.round((hits / targetChars.length) * 100) : 0;
        const feedback = score >= 85
          ? '🎉 Phát âm rất rõ ràng và tự nhiên! Bạn có thể chuyển sang câu tiếp theo.'
          : `⚠️ Các âm tiết màu đỏ (${missed.slice(0, 5).join(', ')}) cần đọc rõ khẩu hình hơn. Hãy nghe lại ở tốc độ 0.7x và chú ý biến âm [${ph.phonetic}].`;
        lineResults[resKey] = { spoken, score, syllables, feedback };
        if (score < 75) {
          store.logError({
            skill: 'Phát âm đọc bài',
            prompt: `Đọc bài: ${line.kr}`,
            userAnswer: spoken,
            correctAnswer: `[${ph.phonetic}]`,
            explanation: feedback,
            source: passage.title
          });
        }
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: () => {
        isListeningMic = false;
        renderReading(container, ctx);
      }
    });
  });
}
