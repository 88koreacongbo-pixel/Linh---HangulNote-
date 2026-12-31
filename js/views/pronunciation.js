// View 4: Phát âm & Biến âm (Live 6-Rule Phonetic Decoder, Pitch Contour, Mic Syllable Grader, Long-Sentence Voice -> Translate)

import { analyzePhonetics, PHONETIC_RULES } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, translateKoreanSentence } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML } from '../reading_analyzer.js';
import { store } from '../store.js';

let inputSentence = '한국어 발음이 정말 좋아요. 같이 학교 식당에 갈까요?';
let isRecordingPractice = false;
let practiceMicHandle = null;
let practiceResult = null;
let isRecordingLong = false;
let longMicHandle = null;
let longVoiceResult = null;

const SAMPLE_SENTENCES = [
  '한국어 발음이 정말 좋아요.',
  '같이 학교 식당에서 밥 먹어요.',
  '한국말을 열심히 연습하고 있어요.',
  '도착하면 바로 연락해 주세요.',
  '축하합니다! 한국 요리가 맛있어요.'
];

export function renderPronunciation(container, ctx) {
  const analysis = analyzePhonetics(inputSentence);

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Live Phonetic Decoder -->
      <div class="hn-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-[#15535e] uppercase">Bộ giải mã biến âm tự động (Client-side tức thì)</div>
            <h2 class="text-lg font-extrabold text-[#172b30]">Nhập câu tiếng Hàn để xem cách đọc thực tế & thanh điệu</h2>
          </div>
          <div class="flex gap-1.5">
            <button id="pr-speak-slow" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">🐢 Chậm 0.7x</button>
            <button id="pr-speak-norm" class="hn-btn-primary px-3 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer">
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe chuẩn 1.0x
            </button>
          </div>
        </div>

        <textarea id="pr-input" rows="2" class="w-full p-3.5 text-base kr font-medium border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" placeholder="Nhập từ hoặc câu tiếng Hàn...">${inputSentence}</textarea>

        <div class="flex flex-wrap gap-1.5">
          ${SAMPLE_SENTENCES.map((s) => `
            <button data-pr-sample="${s}" class="text-xs kr px-2.5 py-1 rounded-lg bg-[#f4f7f7] hover:bg-[#e7f2f3] text-[#172b30] cursor-pointer">${s}</button>
          `).join('')}
        </div>

        <!-- Phonetic Output Box -->
        <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] space-y-3">
          <div class="text-xs font-bold text-[#607377] uppercase">Cách đọc thực tế (Biến âm)</div>
          <div class="text-2xl font-extrabold kr text-[#15535e] tracking-wide">[${analysis.phonetic || '...'}]</div>

          ${analysis.rulesApplied.length ? `
            <div class="space-y-2 pt-2 border-t border-[#e1ebea]">
              <div class="text-xs font-semibold text-[#607377]">Quy tắc biến âm đang kích hoạt (${analysis.rulesApplied.length}):</div>
              <div class="flex flex-wrap gap-2">
                ${analysis.rulesApplied.map((r) => `
                  <div class="px-3 py-1.5 rounded-xl text-xs ${r.cssClass}">
                    <div class="font-bold">${r.name}</div>
                    <div class="kr text-[11px] opacity-90">${r.examples.join(' · ')}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `<div class="text-xs text-[#607377]">Không phát hiện quy tắc biến âm đặc biệt — đọc chuẩn theo từng âm tiết.</div>`}
        </div>

        <!-- Pitch Contour Visualization -->
        ${analysis.pitchContour.length ? renderPitchSVG(analysis.pitchContour) : ''}
      </div>

      <!-- Two Columns: Syllable Pronunciation Grader & Long-Sentence Voice Translate -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Practice Speaking & Syllable Check -->
        <div class="hn-card p-5 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-bold text-[#15535e] uppercase">Tự phát âm & Chấm từng âm tiết</div>
              <h3 class="font-bold text-sm text-[#172b30] mt-0.5">Đọc to câu ở trên để kiểm tra & nghe lại giọng</h3>
            </div>
            <button id="btn-mic-practice" class="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 ${
              isRecordingPractice ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-primary'
            }">
              <i data-lucide="mic" class="w-4 h-4"></i> ${isRecordingPractice ? '⏹ Dừng & Chấm' : '🎤 Bấm để đọc'}
            </button>
          </div>
          ${isRecordingPractice ? `<div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a83d5d] font-semibold">🎙️ Đang nghe... <span id="pr-live-interim" class="kr text-[#2b1d23]">(Đọc rõ rồi bấm ⏹ Dừng & Chấm)</span></div>` : `<p class="text-xs text-[#607377]">Nhận diện giọng tiếng Hàn (<code>ko-KR</code>), chỉ ra lỗi phát âm từng từ và ghi âm để bạn nghe lại (tốt nhất trên Chrome/Edge).</p>`}

          ${practiceResult ? renderSpeechEvalCardHTML(practiceResult, { compact: true }) : ''}
        </div>

        <!-- Long Sentence Voice -> Translate -->
        <div class="hn-card p-5 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-bold text-[#3a4699] uppercase">Voice nói câu dài → Dịch nghĩa</div>
              <h3 class="font-bold text-sm text-[#172b30] mt-0.5">Nói tự do cả câu tiếng Hàn để nhận diện & dịch</h3>
            </div>
            <button id="btn-mic-long" class="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 ${
              isRecordingLong ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-soft'
            }">
              <i data-lucide="mic" class="w-4 h-4"></i> ${isRecordingLong ? '⏹ Dừng & Dịch' : '🎤 Nói câu dài'}
            </button>
          </div>

          ${isRecordingLong ? `<div class="p-2.5 rounded-xl bg-[#eff1fd] border border-[#d5dbf7] text-xs text-[#3a4699] font-semibold">🎙️ Đang nghe câu dài... <span id="pr-long-interim" class="kr text-[#2b1d23]">(Nói xong bấm ⏹ Dừng)</span></div>` : ''}

          ${longVoiceResult ? `
            <div class="p-3.5 rounded-xl bg-[#eff1fd]/60 border border-[#d5dbf7] space-y-2">
              <div class="text-xs font-bold text-[#3a4699]">${longVoiceResult.level}</div>
              <div class="kr font-bold text-base text-[#172b30]">${longVoiceResult.kr}</div>
              <div class="kr text-xs text-[#15535e]">[${longVoiceResult.phonetic}]</div>
              ${longVoiceResult.audioUrl ? `<audio controls src="${longVoiceResult.audioUrl}" class="h-8 w-full"></audio>` : ''}
              <div class="text-sm font-semibold text-[#172b30] pt-1 border-t border-[#d5dbf7]">→ ${longVoiceResult.vi}</div>
              <div class="text-xs text-[#607377]">${longVoiceResult.note}</div>
              <a href="https://papago.naver.com/?sk=ko&tk=vi&st=${encodeURIComponent(longVoiceResult.kr)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-xs font-semibold text-[#3a4699] hover:underline">
                Mở câu này trên Papago <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            </div>
          ` : `<div class="p-4 rounded-xl bg-[#f4f7f7] text-xs text-[#607377]">Bấm <strong>"Nói câu dài"</strong> và nói bất kỳ câu tiếng Hàn nào (VD: <em>오늘 날씨가 좋아서 친구와 같이 카페에 가고 싶어요</em>) để xem phiên âm biến âm và bản dịch.</div>`}
        </div>
      </div>

      <!-- 6 Rules Quick Reference -->
      <div class="hn-card p-4">
        <div class="text-xs font-bold text-[#607377] uppercase mb-2.5">Bảng tra nhanh 6 quy tắc biến âm</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          ${Object.values(PHONETIC_RULES).map((r) => `
            <div class="p-2.5 rounded-xl border border-[#e1ebea] bg-white">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${r.cssClass}">${r.name}</span>
              <p class="text-xs text-[#607377] mt-1">${r.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('pr-input')?.addEventListener('input', (e) => {
    inputSentence = e.target.value;
    renderPronunciation(container, ctx);
    const ta = document.getElementById('pr-input');
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  });
  container.querySelectorAll('[data-pr-sample]').forEach((b) =>
    b.addEventListener('click', () => {
      inputSentence = b.dataset.prSample;
      practiceResult = null;
      renderPronunciation(container, ctx);
    })
  );
  container.querySelectorAll('[data-speak-word]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
  );
  document.getElementById('pr-speak-norm')?.addEventListener('click', () => speakKorean(inputSentence, 0.95));
  document.getElementById('pr-speak-slow')?.addEventListener('click', () => speakKorean(inputSentence, 0.68));

  document.getElementById('btn-mic-practice')?.addEventListener('click', () => {
    if (isRecordingPractice) {
      practiceMicHandle?.stop();
      isRecordingPractice = false;
      return;
    }
    isRecordingPractice = true;
    renderPronunciation(container, ctx);
    let capturedUrl = null;
    practiceMicHandle = startKoreanRecognition({
      continuous: true,
      onInterim: (txt) => {
        const el = document.getElementById('pr-live-interim');
        if (el) el.textContent = `"${txt}"`;
      },
      onAudioReady: (url) => { capturedUrl = url; },
      onResult: (spoken, audioUrl) => {
        practiceResult = evaluateReadingSpeech(inputSentence, spoken, audioUrl || capturedUrl);
        if (practiceResult.score < 75) {
          store.logError({
            skill: 'Biến âm',
            prompt: `Luyện phát âm: ${inputSentence}`,
            userAnswer: spoken,
            correctAnswer: `[${analysis.phonetic}]`,
            explanation: `Độ khớp ${practiceResult.score}%. ${practiceResult.phoneticTip}`,
            source: 'Phát âm & Biến âm'
          });
        }
      },
      onError: (msg) => ctx.showToast(msg, 'error'),
      onEnd: (url) => {
        if (url && !practiceResult) practiceResult = evaluateReadingSpeech(inputSentence, '', url);
        isRecordingPractice = false;
        practiceMicHandle = null;
        renderPronunciation(container, ctx);
      }
    });
  });

  document.getElementById('btn-mic-long')?.addEventListener('click', () => {
    if (isRecordingLong) {
      longMicHandle?.stop();
      isRecordingLong = false;
      return;
    }
    isRecordingLong = true;
    renderPronunciation(container, ctx);
    let capturedUrl = null;
    longMicHandle = startKoreanRecognition({
      continuous: true,
      onInterim: (txt) => {
        const el = document.getElementById('pr-long-interim');
        if (el) el.textContent = `"${txt}"`;
      },
      onAudioReady: (url) => { capturedUrl = url; },
      onResult: async (spoken, audioUrl) => {
        const res = await translateKoreanSentence(spoken);
        longVoiceResult = { kr: spoken, audioUrl: audioUrl || capturedUrl, ...res };
        renderPronunciation(container, ctx);
      },
      onError: (msg) => ctx.showToast(msg, 'error'),
      onEnd: () => {
        isRecordingLong = false;
        longMicHandle = null;
        renderPronunciation(container, ctx);
      }
    });
  });
}

function renderPitchSVG(contour) {
  const slice = contour.slice(0, 18);
  const w = Math.max(320, slice.length * 42);
  const h = 84;
  const stepX = w / (slice.length + 1);
  const points = slice.map((p, i) => ({
    x: Math.round((i + 1) * stepX),
    y: Math.round(h - 24 - (p.level / 100) * 48),
    char: p.char
  }));
  const poly = points.map((p) => `${p.x},${p.y}`).join(' ');

  return `
    <div class="pt-1 overflow-x-auto">
      <div class="text-xs font-bold text-[#607377] uppercase mb-1.5">Biểu đồ thanh điệu & Ngữ điệu Seoul (Pitch Contour)</div>
      <svg viewBox="0 0 ${w} ${h}" class="w-full min-w-[320px] h-24 bg-white rounded-xl border border-[#e1ebea]">
        <polyline fill="none" stroke="#ca6180" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}" />
        ${points.map((p) => `
          <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#ca6180" stroke="#f7ffe0" stroke-width="1.5" />
          <text x="${p.x}" y="${h - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#2b1d23" class="kr">${p.char}</text>
        `).join('')}
      </svg>
    </div>
  `;
}
