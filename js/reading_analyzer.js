// HangulNote — Deep Reading Speech Grader + Intonation/Phonetics + Applied Grammar & Learned Vocab Analyzer

import { analyzePhonetics, isHangulSyllable } from './phonetics.js';
import { store } from './store.js';

const GRAMMAR_PATTERNS = [
  { regex: /에서\b|에서\s/, name: 'N + 에서', meaning: 'Tại địa điểm diễn ra hành động (hoặc "từ đâu")' },
  { regex: /[가-힣]+에\s|[가-힣]+에는/, name: 'N + 에', meaning: 'Địa điểm tĩnh (있다/없다), đích đến (가다/오다) hoặc mốc thời gian' },
  { regex: /[가-힣]+(은|는)\s/, name: 'N + 은/는', meaning: 'Tiểu từ chủ đề (nhấn mạnh vị ngữ đằng sau / đối chiếu)' },
  { regex: /[가-힣]+(이|가)\s/, name: 'N + 이/가', meaning: 'Tiểu từ chủ ngữ (nhấn mạnh chủ ngữ đằng trước / đi với 있다·없다)' },
  { regex: /[가-힣]+(을|를)\s/, name: 'N + 을/를', meaning: 'Tiểu từ tân ngữ (đối tượng chịu tác động của động từ)' },
  { regex: /(습니다|ㅂ니다|습니까|ㅂ니까)/, name: '-습니다 / -ㅂ니다', meaning: 'Đuôi câu trần thuật / nghi vấn trang trọng' },
  { regex: /(아요|어요|해요|이에요|예요)/, name: '-아/어요 · 이에요/예요', meaning: 'Đuôi câu lịch sự thông dụng hằng ngày' },
  { regex: /(았어요|었어요|했어요|았습니다|었습니다|했습니다)/, name: '-았/었- (Thì quá khứ)', meaning: 'Diễn tả hành động / trạng thái đã xảy ra trong quá khứ' },
  { regex: /(ㄹ 거예요|을 거예요|ㄹ 겁니다|을 겁니다)/, name: '-(으)ㄹ 거예요', meaning: 'Thì tương lai / dự định sẽ làm gì' },
  { regex: /(고 싶어요|고 싶습니다|고 싶어해요|고 싶다)/, name: 'V + -고 싶다', meaning: 'Diễn tả mong muốn làm gì' },
  { regex: /(아서|어서|해서|셔서)/, name: '-아/어서', meaning: 'Nguyên nhân khách quan (vì... nên...) hoặc trình tự A rồi B' },
  { regex: /(니까|으니까)/, name: '-(으)니까', meaning: 'Vì... nên... (dùng được với câu mệnh lệnh, rủ rê)' },
  { regex: /(ㄹ 수 있|을 수 있|ㄹ 수 없|을 수 없)/, name: '-(으)ㄹ 수 있다/없다', meaning: 'Có thể / Không thể làm gì' },
  { regex: /(세요|으세요)/, name: '-(으)세요', meaning: 'Lời khuyên, yêu cầu lịch sự hoặc kính ngữ' },
  { regex: /(지 마세요|지 마십시오)/, name: '-지 마세요', meaning: 'Khuyên ngăn lịch sự: Đừng làm gì' },
  { regex: /(려고 해요|으려고 해요|려고 합니다|으려고 합니다)/, name: '-(으)려고 하다', meaning: 'Dự định làm gì đó' },
  { regex: /(지만\b|지만\s)/, name: '-지만', meaning: 'Nhưng mà... (nối 2 vế tương phản)' },
  { regex: /(하고\s|와\s|과\s)/, name: 'N + 하고 / 와·과', meaning: 'Và / Cùng với' }
];

// Grade spoken Korean against target (works for single sentence OR entire passage)
export function evaluateReadingSpeech(targetText, spokenText) {
  const ph = analyzePhonetics(targetText);
  const targetChars = Array.from(targetText).filter(isHangulSyllable);
  const spokenChars = Array.from(spokenText || '').filter(isHangulSyllable);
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
  const isQuestion = targetText.trim().endsWith('?');
  const intonationTip = isQuestion
    ? 'Câu hỏi (?): Nhớ LÊN GIỌNG nhẹ ở âm tiết cuối cùng để tự nhiên như người Seoul.'
    : 'Câu trần thuật (.): Bắt đầu thấp–cao ở 2 âm đầu, sau đó HẠ GIỌNG êm ở cuối câu.';

  const phoneticTip = ph.rulesApplied.length
    ? `Chú ý ${ph.rulesApplied.length} chỗ biến âm/nối âm: ${ph.rulesApplied.map((r) => `${r.name} (${r.examples[0] || ''})`).join(' · ')}.`
    : 'Đoạn này không có biến âm phức tạp — chú ý giữ nhịp đều và đọc rõ nguyên âm.';

  return {
    score,
    spoken: spokenText,
    phonetic: ph.phonetic,
    rulesApplied: ph.rulesApplied,
    pitchContour: ph.pitchContour,
    syllables,
    missedCount: missed.length,
    intonationTip,
    phoneticTip
  };
}

// Render compact Pitch Contour SVG + Phonetic Analysis
export function renderIntonationAndPhoneticsHTML(analysis) {
  const slice = (analysis.pitchContour || []).slice(0, 18);
  const w = Math.max(300, slice.length * 36);
  const h = 72;
  const stepX = w / (slice.length + 1);
  const pts = slice.map((p, i) => ({
    x: Math.round((i + 1) * stepX),
    y: Math.round(h - 20 - (p.level / 100) * 40),
    char: p.char
  }));
  const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');

  return `
    <div class="space-y-2.5 text-xs">
      <div class="p-2.5 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-[#165363]">
        <strong>🎵 Phân tích âm điệu:</strong> ${analysis.intonationTip}
      </div>
      <div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-[#9e2c51]">
        <strong>🔗 Phân tích nối âm & biến âm:</strong> ${analysis.phoneticTip}
      </div>
      ${analysis.rulesApplied.length ? `
        <div class="flex flex-wrap gap-1.5">
          ${analysis.rulesApplied.map((r) => `<span class="text-[11px] px-2 py-0.5 rounded-full font-bold ${r.cssClass}">${r.name}: ${r.examples[0] || ''}</span>`).join('')}
        </div>
      ` : ''}
      ${slice.length ? `
        <div class="overflow-x-auto">
          <svg viewBox="0 0 ${w} ${h}" class="w-full min-w-[280px] h-20 bg-white rounded-xl border border-[#f0d7df]">
            <polyline fill="none" stroke="#ca6180" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}" />
            ${pts.map((p) => `
              <circle cx="${p.x}" cy="${p.y}" r="4" fill="#ca6180" stroke="#f7ffe0" stroke-width="1.5" />
              <text x="${p.x}" y="${h - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#2b1d23" class="kr">${p.char}</text>
            `).join('')}
          </svg>
        </div>
      ` : ''}
    </div>
  `;
}

// Detect all applied grammar patterns + learned vocabulary words inside any passage
export function analyzePassageGrammarAndVocab(fullText) {
  const text = fullText || '';
  const detectedGrammars = GRAMMAR_PATTERNS.filter((g) => g.regex.test(text));

  const learnedVocab = (store.state.vocab || []).filter((v) => {
    if (!v.korean || v.korean.length < 2) return false;
    const stem = v.korean.replace(/다$/, '');
    return text.includes(v.korean) || (stem.length >= 2 && text.includes(stem));
  });

  return { detectedGrammars, learnedVocab };
}

export function renderGrammarAndVocabAnalysisHTML(fullText) {
  const { detectedGrammars, learnedVocab } = analyzePassageGrammarAndVocab(fullText);
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      <div class="p-3.5 rounded-2xl bg-white border border-[#e1ebea] space-y-2">
        <div class="font-extrabold text-[#15535e] uppercase">📐 Ngữ pháp đã áp dụng trong bài (${detectedGrammars.length})</div>
        ${detectedGrammars.length ? detectedGrammars.map((g) => `
          <div class="p-2 rounded-xl bg-[#fdfbf7] border border-[#f0d7df]">
            <div class="font-bold kr text-[#ca6180]">${g.name}</div>
            <div class="text-[#607377] mt-0.5">${g.meaning}</div>
          </div>
        `).join('') : '<div class="text-[#607377]">Chưa phát hiện cấu trúc ngữ pháp đặc biệt.</div>'}
      </div>

      <div class="p-3.5 rounded-2xl bg-white border border-[#e1ebea] space-y-2">
        <div class="font-extrabold text-[#4c6b22] uppercase">📚 Từ vựng đã học xuất hiện trong bài (${learnedVocab.length})</div>
        ${learnedVocab.length ? `
          <div class="flex flex-wrap gap-1.5">
            ${learnedVocab.map((v) => {
              const stCls = v.status === 'mastered' ? 'badge-sage' : v.status === 'learning' ? 'badge-amber' : 'badge-teal';
              return `<button class="kr-token px-2.5 py-1 rounded-xl text-left border ${stCls}" data-kr-word="${v.korean}">
                <span class="font-extrabold kr">${v.korean}</span>
                <span class="opacity-80"> · ${v.meaning}</span>
              </button>`;
            }).join('')}
          </div>
        ` : '<div class="text-[#607377]">Chạm vào bất kỳ từ tiếng Hàn nào trong bài để tra và lưu vào Kho từ vựng!</div>'}
      </div>
    </div>
  `;
}
