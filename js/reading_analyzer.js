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

// True LCS syllable alignment + word-level pronunciation error diagnostics + audio playback support
export function evaluateReadingSpeech(targetText, spokenText, audioUrl = null) {
  const ph = analyzePhonetics(targetText);
  const targetChars = Array.from(targetText).filter(isHangulSyllable);
  const spokenChars = Array.from(spokenText || '').filter(isHangulSyllable);
  const phoneticChars = Array.from(ph.phonetic || '').filter(isHangulSyllable);

  // LCS alignment (matches orthographic OR phonetic syllables without desyncing when 1 word is skipped)
  const n = targetChars.length;
  const m = spokenChars.length;
  const matchedIndices = new Set();

  if (n > 0 && m > 0) {
    const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      const tCh = targetChars[i];
      const pCh = phoneticChars[i] || tCh;
      for (let j = m - 1; j >= 0; j--) {
        if (spokenChars[j] === tCh || spokenChars[j] === pCh) {
          dp[i][j] = dp[i + 1][j + 1] + 1;
        } else {
          dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }
    }
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      const tCh = targetChars[i];
      const pCh = phoneticChars[i] || tCh;
      if (spokenChars[j] === tCh || spokenChars[j] === pCh) {
        matchedIndices.add(i);
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }
  }

  let hits = 0;
  const syllables = targetChars.map((ch, idx) => {
    const phCh = phoneticChars[idx] || ch;
    const match = matchedIndices.has(idx);
    if (match) hits += 1;
    return { char: ch, phoneticChar: phCh, match };
  });

  // Word-level pronunciation mistake breakdown
  const targetWords = (targetText || '').split(/\s+/).filter((w) => /[\uAC00-\uD7A3]/.test(w));
  const spokenWords = (spokenText || '').split(/\s+/).filter((w) => /[\uAC00-\uD7A3]/.test(w));
  const spokenJoined = spokenChars.join('');
  const wrongWords = [];

  targetWords.forEach((rawWord, wi) => {
    const cleanWord = rawWord.replace(/[^가-힣]/g, '');
    if (!cleanWord) return;
    const wPh = analyzePhonetics(cleanWord);
    const cleanPh = wPh.phonetic.replace(/[^가-힣]/g, '');
    const exactHit = spokenJoined.includes(cleanWord) || (cleanPh && spokenJoined.includes(cleanPh));
    if (!exactHit) {
      const approx = spokenWords[wi] || '';
      const ruleNote = wPh.rulesApplied.length
        ? `Cần áp dụng ${wPh.rulesApplied.map((r) => r.name).join(', ')} → đọc là [${wPh.phonetic}]`
        : `Đọc rõ từng âm tiết: [${wPh.phonetic}]`;
      wrongWords.push({
        word: cleanWord,
        phonetic: wPh.phonetic,
        spokenApprox: approx,
        tip: ruleNote
      });
    }
  });

  const score = targetChars.length ? Math.round((hits / targetChars.length) * 100) : 0;
  const isQuestion = targetText.trim().endsWith('?');
  const intonationTip = isQuestion
    ? 'Câu hỏi (?): Nhớ LÊN GIỌNG nhẹ ở âm tiết cuối cùng để tự nhiên như người Seoul.'
    : 'Câu trần thuật (.): Bắt đầu thấp–cao ở 2 âm đầu, sau đó HẠ GIỌNG êm ở cuối câu.';

  const phoneticTip = ph.rulesApplied.length
    ? `Chú ý ${ph.rulesApplied.length} chỗ biến âm/nối âm: ${ph.rulesApplied.map((r) => `${r.name} (${r.examples[0] || ''})`).join(' · ')}.`
    : 'Đoạn này không có biến âm phức tạp — chú ý giữ nhịp đều và đọc rõ nguyên âm/patchim.';

  return {
    score,
    spoken: spokenText || '',
    audioUrl: audioUrl || null,
    phonetic: ph.phonetic,
    rulesApplied: ph.rulesApplied,
    pitchContour: ph.pitchContour,
    syllables,
    wrongWords,
    missedCount: syllables.filter((s) => !s.match).length,
    intonationTip,
    phoneticTip
  };
}

// Render complete Speech Evaluation Card (Score + Wrong Word Diagnostics + Audio Playback + Pitch Contour)
export function renderSpeechEvalCardHTML(analysis, { compact = false } = {}) {
  if (!analysis) return '';
  const scoreBadge = analysis.score >= 85 ? 'badge-sage' : analysis.score >= 65 ? 'badge-amber' : 'badge-rose';
  const verdict = analysis.score >= 85 ? 'Xuất sắc! Phát âm rất chuẩn' : analysis.score >= 65 ? 'Khá tốt — sửa vài âm nữa là chuẩn' : 'Cần luyện thêm các âm tô đỏ bên dưới';

  return `
    <div class="p-3.5 rounded-2xl bg-white border border-[#e1ebea] space-y-3 text-xs shadow-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="space-y-0.5">
          <div class="text-[11px] font-semibold text-[#607377]">Máy nghe được bạn đọc:</div>
          <div class="kr text-sm font-bold text-[#172b30]">"${analysis.spoken || '(Chưa nhận diện được chữ — nghe lại bản thu bên dưới)'}"</div>
        </div>
        <div class="text-right">
          <span class="px-2.5 py-1 rounded-full font-extrabold text-xs ${scoreBadge}">Điểm: ${analysis.score}/100</span>
          <div class="text-[10px] text-[#607377] mt-0.5">${verdict}</div>
        </div>
      </div>

      ${analysis.audioUrl ? `
        <div class="p-2.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] flex flex-wrap items-center gap-2">
          <span class="font-bold text-[#15535e] shrink-0">🎧 Nghe lại giọng bạn:</span>
          <audio controls src="${analysis.audioUrl}" class="h-8 flex-1 min-w-[200px]"></audio>
        </div>
      ` : ''}

      <div class="space-y-1">
        <div class="text-[11px] font-semibold text-[#607377]">Đối chiếu từng âm tiết (Xanh = Đúng · Đỏ = Đọc lệch/thiếu):</div>
        <div class="flex flex-wrap gap-1">
          ${analysis.syllables.slice(0, compact ? 45 : 90).map((s) => `
            <span class="px-1.5 py-0.5 rounded-md kr font-bold ${s.match ? 'badge-sage' : 'badge-rose'}" title="${s.match ? 'Đọc đúng' : `Cần đọc là [${s.phoneticChar}]`}">${s.char}</span>
          `).join('')}
        </div>
      </div>

      ${analysis.wrongWords?.length ? `
        <div class="p-3 rounded-xl bg-[#fdebf0]/70 border border-[#fcb7c7] space-y-2">
          <div class="font-extrabold text-[#9e2c51]">🔍 Chỉ ra lỗi sai phát âm (${analysis.wrongWords.length} từ cần sửa):</div>
          <div class="space-y-1.5">
            ${analysis.wrongWords.slice(0, 6).map((w) => `
              <div class="flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg bg-white border border-[#f0d7df]">
                <div class="space-y-0.5">
                  <div>
                    <span class="kr font-extrabold text-[#a83d5d]">${w.word}</span>
                    <span class="kr text-[#15535e] font-bold ml-1">→ [${w.phonetic}]</span>
                    ${w.spokenApprox ? `<span class="text-[11px] text-[#607377] ml-1">(bạn đọc gần giống: <span class="kr">"${w.spokenApprox}"</span>)</span>` : ''}
                  </div>
                  <div class="text-[11px] text-[#607377]">${w.tip}</div>
                </div>
                <button data-speak-word="${w.word}" class="hn-btn-soft px-2.5 py-1 text-[11px] cursor-pointer shrink-0">🔊 Nghe chuẩn</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="p-2.5 rounded-xl bg-[#f7ffe0] border border-[#dce8b0] text-[#4c6b22] font-bold">
          ✓ Không phát hiện từ nào bị đọc sai hoặc bỏ sót!
        </div>
      `}

      ${!compact ? renderIntonationAndPhoneticsHTML(analysis) : ''}
    </div>
  `;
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
  const isVocabList = (text.match(/·/g) || []).length >= 2 && !/[.?!요다]/.test(text);
  const cleanedForGrammar = text.replace(/\b(아이|오이|고양이|어린이|이야기|가수|고기)(?=\s|$|·)/g, '');
  const detectedGrammars = isVocabList
    ? []
    : GRAMMAR_PATTERNS.filter((g) => g.regex.test(cleanedForGrammar));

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
