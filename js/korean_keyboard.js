// HangulNote — Virtual 2-Set Korean Keyboard (Bàn phím tiếng Hàn Online)
// Displays Hangul Jamo + Vietnamese phonetic guide + QWERTY key, with real Hangul syllable composition!

const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

const COMPOUND_VOWELS = {
  'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ',
  'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ',
  'ㅡㅣ': 'ㅢ'
};

const COMPOUND_JONG = {
  'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ',
  'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ',
  'ㅂㅅ': 'ㅄ'
};

const SPLIT_JONG = Object.fromEntries(Object.entries(COMPOUND_JONG).map(([k, v]) => [v, [k[0], k[1]]]));

const KEY_ROWS = [
  [
    { q: 'Q', kr: 'ㅂ', shift: 'ㅃ', vi: 'b / p', shiftVi: 'pp căng' },
    { q: 'W', kr: 'ㅈ', shift: 'ㅉ', vi: 'ch / j', shiftVi: 'tch căng' },
    { q: 'E', kr: 'ㄷ', shift: 'ㄸ', vi: 't / đ', shiftVi: 'tt căng' },
    { q: 'R', kr: 'ㄱ', shift: 'ㄲ', vi: 'k / g', shiftVi: 'kk căng' },
    { q: 'T', kr: 'ㅅ', shift: 'ㅆ', vi: 's / x', shiftVi: 'ss căng' },
    { q: 'Y', kr: 'ㅛ', shift: 'ㅛ', vi: 'yô', shiftVi: 'yô' },
    { q: 'U', kr: 'ㅕ', shift: 'ㅕ', vi: 'yơ', shiftVi: 'yơ' },
    { q: 'I', kr: 'ㅑ', shift: 'ㅑ', vi: 'ya', shiftVi: 'ya' },
    { q: 'O', kr: 'ㅐ', shift: 'ㅒ', vi: 'e', shiftVi: 'ye' },
    { q: 'P', kr: 'ㅔ', shift: 'ㅖ', vi: 'ê', shiftVi: 'yê' }
  ],
  [
    { q: 'A', kr: 'ㅁ', shift: 'ㅁ', vi: 'm', shiftVi: 'm' },
    { q: 'S', kr: 'ㄴ', shift: 'ㄴ', vi: 'n', shiftVi: 'n' },
    { q: 'D', kr: 'ㅇ', shift: 'ㅇ', vi: 'câm / ng', shiftVi: 'câm / ng' },
    { q: 'F', kr: 'ㄹ', shift: 'ㄹ', vi: 'r / l', shiftVi: 'r / l' },
    { q: 'G', kr: 'ㅎ', shift: 'ㅎ', vi: 'h', shiftVi: 'h' },
    { q: 'H', kr: 'ㅗ', shift: 'ㅗ', vi: 'ô', shiftVi: 'ô' },
    { q: 'J', kr: 'ㅓ', shift: 'ㅓ', vi: 'ơ', shiftVi: 'ơ' },
    { q: 'K', kr: 'ㅏ', shift: 'ㅏ', vi: 'a', shiftVi: 'a' },
    { q: 'L', kr: 'ㅣ', shift: 'ㅣ', vi: 'i', shiftVi: 'i' }
  ],
  [
    { q: 'Z', kr: 'ㅋ', shift: 'ㅋ', vi: 'kh bật', shiftVi: 'kh bật' },
    { q: 'X', kr: 'ㅌ', shift: 'ㅌ', vi: 'th bật', shiftVi: 'th bật' },
    { q: 'C', kr: 'ㅊ', shift: 'ㅊ', vi: 'ch bật', shiftVi: 'ch bật' },
    { q: 'V', kr: 'ㅍ', shift: 'ㅍ', vi: 'ph bật', shiftVi: 'ph bật' },
    { q: 'B', kr: 'ㅠ', shift: 'ㅠ', vi: 'yu', shiftVi: 'yu' },
    { q: 'N', kr: 'ㅜ', shift: 'ㅜ', vi: 'u', shiftVi: 'u' },
    { q: 'M', kr: 'ㅡ', shift: 'ㅡ', vi: 'ư', shiftVi: 'ư' }
  ]
];

function isVowel(j) { return JUNG.includes(j); }
function isConsonant(j) { return CHO.includes(j); }

function composeSyllable(cho, jung, jong = '') {
  const ci = CHO.indexOf(cho);
  const ji = JUNG.indexOf(jung);
  const fi = JONG.indexOf(jong);
  if (ci < 0 || ji < 0 || fi < 0) return '';
  return String.fromCharCode(0xAC00 + (ci * 21 + ji) * 28 + fi);
}

function decomposeSyllable(ch) {
  const code = ch.charCodeAt(0);
  if (code < 0xAC00 || code > 0xD7A3) return null;
  const idx = code - 0xAC00;
  return {
    cho: CHO[Math.floor(idx / 588)],
    jung: JUNG[Math.floor((idx % 588) / 28)],
    jong: JONG[idx % 28]
  };
}

// Append a Hangul Jamo to existing string with real 2-set composition
export function appendHangulJamo(text, jamo) {
  if (!text) return jamo;
  const last = text[text.length - 1];
  const prefix = text.slice(0, -1);

  // Case 1: Last char is standalone consonant + new jamo is vowel -> compose syllable
  if (isConsonant(last) && isVowel(jamo)) {
    return prefix + composeSyllable(last, jamo, '');
  }

  // Case 2: Last char is composed Hangul syllable
  const dec = decomposeSyllable(last);
  if (dec) {
    // 2a. No batchim yet
    if (!dec.jong) {
      if (isVowel(jamo) && COMPOUND_VOWELS[dec.jung + jamo]) {
        return prefix + composeSyllable(dec.cho, COMPOUND_VOWELS[dec.jung + jamo], '');
      }
      if (isConsonant(jamo) && JONG.includes(jamo)) {
        return prefix + composeSyllable(dec.cho, dec.jung, jamo);
      }
      return text + jamo;
    }
    // 2b. Has batchim
    if (isVowel(jamo)) {
      if (SPLIT_JONG[dec.jong]) {
        const [stay, move] = SPLIT_JONG[dec.jong];
        return prefix + composeSyllable(dec.cho, dec.jung, stay) + composeSyllable(move, jamo, '');
      }
      if (CHO.includes(dec.jong)) {
        return prefix + composeSyllable(dec.cho, dec.jung, '') + composeSyllable(dec.jong, jamo, '');
      }
      return text + jamo;
    }
    if (isConsonant(jamo) && COMPOUND_JONG[dec.jong + jamo]) {
      return prefix + composeSyllable(dec.cho, dec.jung, COMPOUND_JONG[dec.jong + jamo]);
    }
    return text + jamo;
  }

  // Case 3: Standalone vowel + vowel -> compound vowel
  if (isVowel(last) && isVowel(jamo) && COMPOUND_VOWELS[last + jamo]) {
    return prefix + COMPOUND_VOWELS[last + jamo];
  }

  return text + jamo;
}

export function backspaceHangul(text) {
  if (!text) return '';
  const last = text[text.length - 1];
  const prefix = text.slice(0, -1);
  const dec = decomposeSyllable(last);
  if (!dec) return prefix;

  if (dec.jong) {
    if (SPLIT_JONG[dec.jong]) {
      return prefix + composeSyllable(dec.cho, dec.jung, SPLIT_JONG[dec.jong][0]);
    }
    return prefix + composeSyllable(dec.cho, dec.jung, '');
  }
  return prefix + dec.cho;
}

// ===== VIRTUAL KEYBOARD FLOATING UI =====
let activeTargetInput = null;
let shiftOn = false;
let kbVisible = false;
let kbPos = null; // { left, top } when dragged freely
let kbSnap = 'left'; // 'left' | 'center' | 'right'

export function initKoreanKeyboard() {
  // Track last focused text input or textarea across the whole app
  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (
      (el.tagName === 'INPUT' && (!el.type || ['text', 'search'].includes(el.type))) ||
      el.tagName === 'TEXTAREA'
    ) {
      activeTargetInput = el;
    }
  });

  if (!document.getElementById('kr-keyboard-dock')) {
    const dock = document.createElement('div');
    dock.id = 'kr-keyboard-dock';
    dock.className = 'hidden fixed z-50 w-[96vw] max-w-[680px] bg-white/98 backdrop-blur border-2 border-[#fcb7c7] rounded-2xl shadow-2xl px-2.5 sm:px-3.5 py-2.5';
    document.body.appendChild(dock);
  }
}

function applyKeyboardPosition(dock) {
  if (!dock) return;
  if (kbPos) {
    dock.style.left = `${kbPos.left}px`;
    dock.style.top = `${kbPos.top}px`;
    dock.style.bottom = 'auto';
    dock.style.right = 'auto';
    dock.style.transform = 'none';
    return;
  }
  dock.style.top = 'auto';
  dock.style.bottom = '12px';
  if (kbSnap === 'left') {
    dock.style.left = '12px';
    dock.style.right = 'auto';
    dock.style.transform = 'none';
  } else if (kbSnap === 'right') {
    dock.style.left = 'auto';
    dock.style.right = '12px';
    dock.style.transform = 'none';
  } else {
    dock.style.left = '50%';
    dock.style.right = 'auto';
    dock.style.transform = 'translateX(-50%)';
  }
}

export function toggleKoreanKeyboard(forceState = null) {
  kbVisible = forceState !== null ? forceState : !kbVisible;
  const dock = document.getElementById('kr-keyboard-dock');
  if (!dock) return;
  if (kbVisible) {
    // Auto-snap left if right Study Dock is open so it never covers the Notebook!
    if (!kbPos && document.body.classList.contains('study-dock-open')) {
      kbSnap = 'left';
    }
    dock.classList.remove('hidden');
    applyKeyboardPosition(dock);
    renderKeyboardUI();
  } else {
    dock.classList.add('hidden');
  }
}

function getTargetOrFallback() {
  if (activeTargetInput && document.body.contains(activeTargetInput)) return activeTargetInput;
  const firstVisible = document.querySelector('#app-main input[type="text"], #app-main textarea, #tutor-input');
  if (firstVisible) {
    activeTargetInput = firstVisible;
    return firstVisible;
  }
  return document.getElementById('kb-scratch-input');
}

function applyToTarget(transformFn) {
  const target = getTargetOrFallback();
  if (!target) return;
  const start = target.selectionStart ?? target.value.length;
  const end = target.selectionEnd ?? target.value.length;
  const before = target.value.slice(0, start);
  const after = target.value.slice(end);
  const nextBefore = transformFn(before);
  target.value = nextBefore + after;
  const caret = nextBefore.length;
  target.focus();
  try { target.setSelectionRange(caret, caret); } catch {}
  target.dispatchEvent(new Event('input', { bubbles: true }));
}

function renderKeyboardUI() {
  const dock = document.getElementById('kr-keyboard-dock');
  if (!dock) return;

  dock.innerHTML = `
    <div class="space-y-2">
      <!-- Draggable Header Handle + Quick Position Snap Buttons -->
      <div id="kb-drag-handle" class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#f0d7df] cursor-move select-none" title="Giữ và kéo thanh này để di chuyển bàn phím tới bất kỳ vị trí nào">
        <div class="flex items-center gap-1.5">
          <span class="text-xs font-extrabold text-[#ca6180]">⠿ ⌨️ Bàn phím Hàn</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded-md bg-[#f7ffe0] text-[#4c6b22] font-semibold">Kéo để di chuyển</span>
        </div>
        <div class="flex items-center gap-1">
          <button data-kb-snap="left" class="px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${!kbPos && kbSnap === 'left' ? 'bg-[#ca6180] text-white border-[#ca6180]' : 'bg-white border-[#f0d7df] text-[#6e5a63]'}" title="Đặt bên trái (không che Vở ghi)">⬅️ Trái</button>
          <button data-kb-snap="center" class="px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${!kbPos && kbSnap === 'center' ? 'bg-[#ca6180] text-white border-[#ca6180]' : 'bg-white border-[#f0d7df] text-[#6e5a63]'}" title="Đặt ở giữa">⬇️ Giữa</button>
          <button data-kb-snap="right" class="px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${!kbPos && kbSnap === 'right' ? 'bg-[#ca6180] text-white border-[#ca6180]' : 'bg-white border-[#f0d7df] text-[#6e5a63]'}" title="Đặt bên phải">➡️ Phải</button>
          <input id="kb-scratch-input" type="text" placeholder="Gõ thử..." class="px-2 py-0.5 text-xs kr border border-[#f0d7df] rounded-lg w-24 sm:w-32 bg-[#fdfbf7]" />
          <button id="kb-close-btn" class="hn-btn-outline px-2 py-0.5 text-xs cursor-pointer">✕</button>
        </div>
      </div>

      <div class="text-[11px] text-[#276874] bg-[#e9f6f8] border border-[#9ed3dc] rounded-xl px-3 py-1 flex flex-wrap gap-x-3 gap-y-0.5">
        <strong>Ghép nguyên âm đôi:</strong>
        <span><strong class="kr">ㅘ</strong>(oa)=ㅗ+ㅏ</span>
        <span><strong class="kr">ㅝ</strong>(uơ)=ㅜ+ㅓ</span>
        <span><strong class="kr">ㅚ</strong>(uê)=ㅗ+ㅣ</span>
        <span><strong class="kr">ㅟ</strong>(uy)=ㅜ+ㅣ</span>
        <span><strong class="kr">ㅢ</strong>(ưi)=ㅡ+ㅣ</span>
        <span><strong class="kr">ㅙ</strong>(oe)=ㅗ+ㅐ</span>
      </div>

      <div class="space-y-1.5 select-none">
        ${KEY_ROWS.map((row, ri) => `
          <div class="flex justify-center gap-1">
            ${ri === 2 ? `<button data-kb-act="shift" class="px-2.5 sm:px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${shiftOn ? 'bg-[#ca6180] text-white border-[#ca6180]' : 'bg-[#fdebf0] text-[#ca6180] border-[#fcb7c7]'}">⇧ Shift<div class="text-[9px] font-normal">Âm căng</div></button>` : ''}
            ${row.map((k) => {
              const ch = shiftOn ? k.shift : k.kr;
              const vi = shiftOn ? k.shiftVi : k.vi;
              const isV = isVowel(ch);
              return `
                <button data-kb-jamo="${ch}" class="flex-1 max-w-[82px] min-w-[34px] py-1.5 px-1 rounded-xl border transition active:scale-95 cursor-pointer flex flex-col items-center justify-center leading-tight shadow-xs ${
                  isV ? 'bg-[#e9f6f8] border-[#9ed3dc] hover:bg-[#d7eff3]' : 'bg-white border-[#f0d7df] hover:bg-[#fdebf0]'
                }">
                  <span class="text-[10px] text-[#6e5a63] font-mono self-end pr-0.5 leading-none">${k.q}</span>
                  <span class="text-base sm:text-lg font-extrabold kr text-[#2b1d23] leading-tight">${ch}</span>
                  <span class="text-xs sm:text-[13px] font-extrabold mt-0.5 px-1.5 py-0.5 rounded-md ${isV ? 'text-[#165363] bg-white/85' : 'text-[#9e2c51] bg-[#fdebf0]'}">${vi}</span>
                </button>
              `;
            }).join('')}
            ${ri === 2 ? `<button data-kb-act="bksp" class="px-2.5 sm:px-3.5 py-2 rounded-xl text-xs font-bold bg-[#fde8ee] text-[#a83d5d] border border-[#fcb7c7] cursor-pointer">⌫ Xoá</button>` : ''}
          </div>
        `).join('')}

        <div class="flex justify-center gap-1.5 pt-0.5">
          <button data-kb-char="." class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#f0d7df] cursor-pointer">.</button>
          <button data-kb-char="?" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#f0d7df] cursor-pointer">?</button>
          <button data-kb-char="," class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#f0d7df] cursor-pointer">,</button>
          <button data-kb-char=" " class="flex-1 max-w-xs py-1.5 rounded-xl text-xs font-bold bg-[#f7ffe0] text-[#4c6b22] border border-[#dce8b0] cursor-pointer">Khoảng trắng (띄어쓰기)</button>
          <button data-kb-char="!" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#f0d7df] cursor-pointer">!</button>
        </div>
      </div>
    </div>
  `;

  dock.querySelector('#kb-close-btn')?.addEventListener('click', () => toggleKoreanKeyboard(false));
  dock.querySelectorAll('[data-kb-snap]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      kbPos = null;
      kbSnap = b.dataset.kbSnap;
      applyKeyboardPosition(dock);
      renderKeyboardUI();
    })
  );

  // Free Drag-and-Drop (Mouse + Touch) on the header handle
  const handle = dock.querySelector('#kb-drag-handle');
  if (handle) {
    const startDrag = (clientX, clientY) => {
      const rect = dock.getBoundingClientRect();
      const offsetX = clientX - rect.left;
      const offsetY = clientY - rect.top;
      const onMove = (mx, my) => {
        const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
        const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
        kbPos = {
          left: Math.min(maxLeft, Math.max(8, mx - offsetX)),
          top: Math.min(maxTop, Math.max(8, my - offsetY))
        };
        applyKeyboardPosition(dock);
      };
      const mouseMove = (ev) => onMove(ev.clientX, ev.clientY);
      const touchMove = (ev) => {
        if (ev.touches[0]) onMove(ev.touches[0].clientX, ev.touches[0].clientY);
      };
      const endDrag = () => {
        window.removeEventListener('mousemove', mouseMove);
        window.removeEventListener('mouseup', endDrag);
        window.removeEventListener('touchmove', touchMove);
        window.removeEventListener('touchend', endDrag);
      };
      window.addEventListener('mousemove', mouseMove);
      window.addEventListener('mouseup', endDrag);
      window.addEventListener('touchmove', touchMove, { passive: true });
      window.addEventListener('touchend', endDrag);
    };

    handle.addEventListener('mousedown', (e) => {
      if (e.target.closest('button, input')) return;
      e.preventDefault();
      startDrag(e.clientX, e.clientY);
    });
    handle.addEventListener('touchstart', (e) => {
      if (e.target.closest('button, input')) return;
      if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  }
  dock.querySelectorAll('[data-kb-jamo]').forEach((b) =>
    b.addEventListener('mousedown', (e) => {
      e.preventDefault();
      applyToTarget((before) => appendHangulJamo(before, b.dataset.kbJamo));
      if (shiftOn) { shiftOn = false; renderKeyboardUI(); }
    })
  );
  dock.querySelectorAll('[data-kb-char]').forEach((b) =>
    b.addEventListener('mousedown', (e) => {
      e.preventDefault();
      applyToTarget((before) => before + b.dataset.kbChar);
    })
  );
  dock.querySelector('[data-kb-act="shift"]')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
    shiftOn = !shiftOn;
    renderKeyboardUI();
  });
  dock.querySelector('[data-kb-act="bksp"]')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
    applyToTarget((before) => backspaceHangul(before));
  });
}
