// HangulNote — Korean Phonetic & Biến âm Engine (6 Rules + Liaison + Root Extractor)

const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

export const PHONETIC_RULES = {
  liaison: {
    key: 'liaison',
    name: 'Nối âm (연음)',
    cssClass: 'rule-liaison',
    desc: 'Phụ âm cuối (받침) gặp âm tiết sau bắt đầu bằng ㅇ sẽ nối sang làm phụ âm đầu của âm tiết sau.'
  },
  nasal: {
    key: 'nasal',
    name: 'Mũi hoá (비음화)',
    cssClass: 'rule-nasal',
    desc: 'Âm tắc (ㄱ, ㄷ, ㅂ) đứng trước âm mũi (ㄴ, ㅁ) bị đồng hoá thành âm mũi (ㅇ, ㄴ, ㅁ).'
  },
  tensify: {
    key: 'tensify',
    name: 'Căng hoá (경음화)',
    cssClass: 'rule-tensify',
    desc: 'Âm cuối nhóm ㄱ, ㄷ, ㅂ gặp ㄱ, ㄷ, ㅂ, ㅅ, ㅈ phía sau sẽ đọc căng thành ㄲ, ㄸ, ㅃ, ㅆ, ㅉ.'
  },
  aspirate: {
    key: 'aspirate',
    name: 'Bật hơi hoá (격음화)',
    cssClass: 'rule-aspirate',
    desc: 'ㅎ kết hợp với ㄱ, ㄷ, ㅂ, ㅈ (trước hoặc sau) sẽ gộp thành âm bật hơi ㅋ, ㅌ, ㅍ, ㅊ.'
  },
  liquid: {
    key: 'liquid',
    name: 'Lỏng hoá (유음화)',
    cssClass: 'rule-liquid',
    desc: 'ㄴ gặp ㄹ (hoặc ㄹ gặp ㄴ) đều đọc trơn thành hai âm ㄹ (ㄹ + ㄹ).'
  },
  palatal: {
    key: 'palatal',
    name: 'Vòm hoá (구개음화)',
    cssClass: 'rule-palatal',
    desc: 'Âm cuối ㄷ, ㅌ gặp nguyên âm 이/히 sẽ biến thành ㅈ, ㅊ.'
  },
  n_insert: {
    key: 'n_insert',
    name: 'Thêm âm ㄴ (ㄴ 첨가)',
    cssClass: 'rule-n-insert',
    desc: 'Trong từ ghép có phụ âm cuối gặp 이, 야, 여, 요, 유 sẽ chèn thêm âm ㄴ (sau đó có thể tiếp tục mũi hoá).'
  }
};

export function isHangulSyllable(ch) {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return code >= 0xAC00 && code <= 0xD7A3;
}

export function decompose(ch) {
  const code = ch.charCodeAt(0) - 0xAC00;
  const cho = Math.floor(code / 588);
  const jung = Math.floor((code % 588) / 28);
  const jong = code % 28;
  return { cho: CHO[cho], jung: JUNG[jung], jong: JONG[jong] };
}

export function compose(cho, jung, jong = '') {
  const ci = CHO.indexOf(cho);
  const ji = JUNG.indexOf(jung);
  const fi = JONG.indexOf(jong);
  if (ci < 0 || ji < 0 || fi < 0) return '';
  return String.fromCharCode(0xAC00 + (ci * 21 + ji) * 28 + fi);
}

// Neutralize batchim to 7 representative coda sounds
function codaRep(jong) {
  if (!jong) return '';
  if (['ㄱ','ㄲ','ㅋ','ㄳ','ㄺ'].includes(jong)) return 'ㄱ';
  if (['ㄴ','ㄵ','ㄶ'].includes(jong)) return 'ㄴ';
  if (['ㄷ','ㅌ','ㅅ','ㅆ','ㅈ','ㅊ','ㅎ'].includes(jong)) return 'ㄷ';
  if (['ㄹ','ㄼ','ㄽ','ㄾ','ㅀ'].includes(jong)) return 'ㄹ';
  if (['ㅁ','ㄻ'].includes(jong)) return 'ㅁ';
  if (['ㅂ','ㅍ','ㅄ','ㄿ'].includes(jong)) return 'ㅂ';
  if (jong === 'ㅇ') return 'ㅇ';
  return jong;
}

const DOUBLE_JONG_SPLIT = {
  'ㄳ': ['ㄱ', 'ㅆ'],
  'ㄵ': ['ㄴ', 'ㅈ'],
  'ㄶ': ['ㄴ', 'ㅎ'],
  'ㄺ': ['ㄹ', 'ㄱ'],
  'ㄻ': ['ㄹ', 'ㅁ'],
  'ㄼ': ['ㄹ', 'ㅂ'],
  'ㄽ': ['ㄹ', 'ㅆ'],
  'ㄾ': ['ㄹ', 'ㅌ'],
  'ㄿ': ['ㄹ', 'ㅍ'],
  'ㅀ': ['ㄹ', 'ㅎ'],
  'ㅄ': ['ㅂ', 'ㅆ']
};

const ASPIRATE_MAP = { 'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ', 'ㅈ': 'ㅊ' };
const TENSIFY_MAP = { 'ㄱ': 'ㄲ', 'ㄷ': 'ㄸ', 'ㅂ': 'ㅃ', 'ㅅ': 'ㅆ', 'ㅈ': 'ㅉ' };
const NASAL_MAP = { 'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ' };

const N_INSERT_WORDS = [
  ['색연필', '생년필', '색연필 → [생년필]'],
  ['한국요리', '한궁뇨리', '한국요리 → [한궁뇨리]'],
  ['한국 요리', '한궁 뇨리', '한국 요리 → [한궁 뇨리]'],
  ['한여름', '한녀름', '한여름 → [한녀름]'],
  ['꽃잎', '꼰닙', '꽃잎 → [꼰닙]'],
  ['식용유', '시굥뉴', '식용유 → [시굥뉴]'],
  ['영업용', '영엄뇽', '영업용 → [영엄뇽]'],
  ['무슨 일', '무슨 닐', '무슨 일 → [무슨 닐]'],
  ['서울역', '서울력', '서울역 → [서울력]']
];

export function analyzePhonetics(text) {
  if (!text || !text.trim()) {
    return { original: text || '', phonetic: '', rulesApplied: [], pitchContour: [] };
  }

  const rulesMap = new Map();
  const addRule = (key, example) => {
    if (!rulesMap.has(key)) {
      rulesMap.set(key, { ...PHONETIC_RULES[key], examples: [] });
    }
    const entry = rulesMap.get(key);
    if (example && !entry.examples.includes(example)) {
      entry.examples.push(example);
    }
  };

  let working = text;

  // 0. Known N-insertion compounds
  for (const [src, target, ex] of N_INSERT_WORDS) {
    if (working.includes(src)) {
      working = working.split(src).join(target);
      addRule('n_insert', ex);
    }
  }

  const chars = Array.from(working);
  const units = chars.map((ch) =>
    isHangulSyllable(ch) ? { isKr: true, ...decompose(ch), raw: ch } : { isKr: false, raw: ch }
  );

  // Helper to get next Hangul index (crossing single space for common phrase assimilation like 밥 먹어)
  const nextKrIndex = (i) => {
    if (i + 1 < units.length && units[i + 1].isKr) return { idx: i + 1, acrossSpace: false };
    if (i + 2 < units.length && units[i + 1].raw === ' ' && units[i + 2].isKr) {
      return { idx: i + 2, acrossSpace: true };
    }
    return null;
  };

  for (let i = 0; i < units.length; i++) {
    const a = units[i];
    if (!a.isKr || !a.jong) continue;
    const nxt = nextKrIndex(i);
    if (!nxt) continue;
    const b = units[nxt.idx];
    const acrossSpace = nxt.acrossSpace;
    const pairBefore = a.raw + (acrossSpace ? ' ' : '') + b.raw;
    const prevRaw = i > 0 && units[i - 1].isKr ? units[i - 1].raw : '';
    const formatEx = (newA, newB) => {
      const lhs = prevRaw + pairBefore;
      const rhs = (prevRaw ? compose(units[i - 1].cho, units[i - 1].jung, units[i - 1].jong) : '') + newA + (acrossSpace ? ' ' : '') + newB;
      return `${lhs} → [${rhs}]`;
    };

    // 1. Palatalization (구개음화): ㄷ/ㅌ + 이/히 -> ㅈ/ㅊ
    if (!acrossSpace && (a.jong === 'ㄷ' || a.jong === 'ㅌ') && b.jung === 'ㅣ' && (b.cho === 'ㅇ' || b.cho === 'ㅎ')) {
      const newCho = a.jong === 'ㄷ' ? (b.cho === 'ㅎ' ? 'ㅊ' : 'ㅈ') : 'ㅊ';
      a.jong = '';
      b.cho = newCho;
      addRule('palatal', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
      continue;
    }

    // 2. Aspiration (격음화): ㅎ + ㄱ/ㄷ/ㅂ/ㅈ or ㄱ/ㄷ/ㅂ/ㅈ + ㅎ or ㄶ/ㅀ + ㄱ/ㄷ/ㅈ
    if (!acrossSpace) {
      if (a.jong === 'ㅎ' && ASPIRATE_MAP[b.cho]) {
        a.jong = '';
        b.cho = ASPIRATE_MAP[b.cho];
        addRule('aspirate', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
        continue;
      }
      if ((a.jong === 'ㄶ' || a.jong === 'ㅀ') && ASPIRATE_MAP[b.cho]) {
        a.jong = a.jong === 'ㄶ' ? 'ㄴ' : 'ㄹ';
        b.cho = ASPIRATE_MAP[b.cho];
        addRule('aspirate', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
        continue;
      }
      const repA = codaRep(a.jong);
      if (b.cho === 'ㅎ' && ASPIRATE_MAP[repA] && !['ㄴ','ㄹ','ㅁ','ㅇ'].includes(repA)) {
        a.jong = '';
        b.cho = ASPIRATE_MAP[repA];
        addRule('aspirate', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
        continue;
      }
    }

    // 3. Liaison (연음): batchim + ㅇ (within same word)
    if (!acrossSpace && b.cho === 'ㅇ') {
      if (a.jong === 'ㅇ') continue; // ㅇ doesn't liaise
      if (a.jong === 'ㅎ') {
        a.jong = '';
        addRule('liaison', formatEx(compose(a.cho, a.jung, a.jong), compose(b.cho, b.jung, b.jong)));
        continue;
      }
      if (DOUBLE_JONG_SPLIT[a.jong]) {
        const [stay, move] = DOUBLE_JONG_SPLIT[a.jong];
        a.jong = stay;
        if (move !== 'ㅎ') b.cho = move;
        addRule('liaison', formatEx(compose(a.cho, a.jung, a.jong), compose(b.cho, b.jung, b.jong)));
        continue;
      }
      const moved = a.jong;
      a.jong = '';
      b.cho = moved;
      addRule('liaison', formatEx(compose(a.cho, a.jung, a.jong), compose(b.cho, b.jung, b.jong)));
      continue;
    }

    // 4. Liquidization (유음화): ㄴ+ㄹ or ㄹ+ㄴ -> ㄹ+ㄹ
    const rep = codaRep(a.jong);
    if (!acrossSpace && ((rep === 'ㄴ' && b.cho === 'ㄹ') || (rep === 'ㄹ' && b.cho === 'ㄴ'))) {
      a.jong = 'ㄹ';
      b.cho = 'ㄹ';
      addRule('liquid', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
      continue;
    }

    // 5. Nasalization (비음화): ㄱ/ㄷ/ㅂ + ㄴ/ㅁ -> ㅇ/ㄴ/ㅁ; or ㅁ/ㅇ + ㄹ -> ㅁ/ㅇ + ㄴ
    if (NASAL_MAP[rep] && (b.cho === 'ㄴ' || b.cho === 'ㅁ')) {
      a.jong = NASAL_MAP[rep];
      addRule('nasal', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${acrossSpace ? ' ' : ''}${compose(b.cho, b.jung, b.jong)}]`);
      continue;
    }
    if (!acrossSpace && (rep === 'ㅁ' || rep === 'ㅇ') && b.cho === 'ㄹ') {
      b.cho = 'ㄴ';
      addRule('nasal', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
      continue;
    }
    if (!acrossSpace && NASAL_MAP[rep] && b.cho === 'ㄹ') {
      a.jong = NASAL_MAP[rep];
      b.cho = 'ㄴ';
      addRule('nasal', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
      continue;
    }

    // 6. Tensification (경음화): ㄱ/ㄷ/ㅂ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ -> tense
    if (!acrossSpace && ['ㄱ', 'ㄷ', 'ㅂ'].includes(rep) && TENSIFY_MAP[b.cho]) {
      a.jong = rep;
      b.cho = TENSIFY_MAP[b.cho];
      addRule('tensify', `${pairBefore} → [${compose(a.cho, a.jung, a.jong)}${compose(b.cho, b.jung, b.jong)}]`);
      continue;
    }
  }

  // Final coda neutralization for unlinked complex batchim
  const phonetic = units
    .map((u) => {
      if (!u.isKr) return u.raw;
      const cleanJong = u.jong ? codaRep(u.jong) : '';
      return compose(u.cho, u.jung, cleanJong);
    })
    .join('');

  // Generate Seoul Korean pitch contour (0..100 height) for visual intonation guide
  const krSyllables = Array.from(phonetic).filter(isHangulSyllable);
  const HIGH_ONSETS = new Set(['ㅋ','ㅌ','ㅍ','ㅊ','ㅅ','ㅆ','ㅎ','ㄲ','ㄸ','ㅃ','ㅉ']);
  const pitchContour = krSyllables.map((ch, idx) => {
    const d = decompose(ch);
    let level = 55;
    if (idx === 0) {
      level = HIGH_ONSETS.has(d.cho) ? 78 : 38;
    } else if (idx === 1) {
      level = 76;
    } else if (idx === krSyllables.length - 1) {
      level = text.trim().endsWith('?') ? 86 : 32;
    } else {
      level = HIGH_ONSETS.has(d.cho) ? 70 : 52 + ((idx % 2) * 8);
    }
    return { char: ch, level };
  });

  return {
    original: text,
    phonetic,
    rulesApplied: Array.from(rulesMap.values()),
    pitchContour
  };
}

// Strip common Korean particles & verb endings to find dictionary root
export function extractKoreanRoot(rawWord) {
  const clean = (rawWord || '').replace(/[^\uAC00-\uD7A3]/g, '').trim();
  if (!clean) return { clean: '', root: '', suffix: '' };

  const suffixes = [
    '고 싶었어요', '고 싶어요', '고 싶다', '었습니다', '았습니다', '했습니다',
    '습니다', 'ㅂ니다', '했어요', '었어요', '았어요', '하세요', '으세요', '세요',
    '해요', '어요', '아요', '에서', '에게', '부터', '까지', '으로', '하고',
    '은', '는', '이', '가', '을', '를', '에', '의', '도', '로', '와', '과', '요'
  ];

  for (const suf of suffixes) {
    if (clean.length > suf.length + 1 && clean.endsWith(suf)) {
      const stem = clean.slice(0, -suf.length);
      const isVerbEnding = ['습니다','했어요','었어요','았어요','하세요','으세요','세요','해요','어요','아요','고 싶어요','고 싶었어요'].includes(suf);
      return {
        clean,
        root: isVerbEnding ? (suf.startsWith('해') ? `${stem}하다` : `${stem}다`) : stem,
        suffix: suf
      };
    }
  }
  return { clean, root: clean, suffix: '' };
}

// Wrap Korean words in clickable spans for tap-to-lookup
export function makeInteractiveKorean(text) {
  if (!text) return '';
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(/([\uAC00-\uD7A3]{2,})/g, '<span class="kr-token" data-kr-word="$1">$1</span>');
}
