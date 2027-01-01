// View 2: Từ vựng & Cầu nối Hán-Hàn — Chia theo từng bài để ôn (Lesson Grouping + Per-Lesson Flashcard Review + Biến âm + SRS)

import { store } from '../store.js';
import { VOCAB_IMAGES } from '../data_extra.js';
import { SEOUL_LESSON_LIST, SEOUL_FULL_TEXTBOOK } from '../seoul_textbook_full.js';
import { EXTRA_LESSON_VOCAB } from '../textbook_vocab_supplement.js';
import { SEOUL_K1_VOCAB } from '../seoul_k1_summary.js';
import { SEOUL_K1_LECTURES } from '../seoul_k1_lectures.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, lookupAndEnrichWord } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML } from '../reading_analyzer.js';

let selectedVocabId = null;
let filterBookType = 'all'; // 'all' | 'tonghop' | 'seoul' | 'k1' | 'custom'
let filterLessonId = 'all'; // 'all' | lessonId | 'custom'
let filterStatus = 'all';
let searchQuery = '';
let hideViTranslation = false;

// Per-Lesson Flashcard Review Mode (AOI Voice-First style)
let reviewMode = false;
let reviewQueue = [];
let reviewIdx = 0;
let reviewFlipped = false;
let extraVocabStatuses = {}; // { [id]: 'new'|'learning'|'mastered' }

// Voice / Mic pronunciation state
let vocabMicTarget = null;
let vocabMicHandle = null;
let vocabDetailSpeechEval = {}; // { [tag]: evalObj }

function stopVocabMic() {
  if (vocabMicHandle) {
    try { vocabMicHandle.stop(); } catch {}
    vocabMicHandle = null;
  }
  vocabMicTarget = null;
}

function toggleVocabMic({ tag, expectedKr, interimId, container, ctx }) {
  if (vocabMicTarget === tag) {
    stopVocabMic();
    renderVocab(container, ctx);
    return;
  }
  stopVocabMic();
  vocabMicTarget = tag;
  renderVocab(container, ctx);
  let capturedUrl = null;
  let handled = false;
  vocabMicHandle = startKoreanRecognition({
    continuous: false,
    onInterim: (txt) => {
      const el = document.getElementById(interimId);
      if (el) el.textContent = `"${txt}"`;
    },
    onAudioReady: (url) => { capturedUrl = url; },
    onResult: (t, url) => {
      handled = true;
      vocabDetailSpeechEval[tag] = evaluateReadingSpeech(expectedKr || t, t, url || capturedUrl);
    },
    onError: (m) => ctx.showToast(m, 'error'),
    onEnd: (url) => {
      if (!handled) vocabDetailSpeechEval[tag] = evaluateReadingSpeech(expectedKr, '', url || capturedUrl);
      vocabMicTarget = null;
      vocabMicHandle = null;
      renderVocab(container, ctx);
    }
  });
}

function getAllBookVocab() {
  const tonghop = (store.state.vocab || []).map((v) => ({
    ...v,
    bookType: v.lessonId ? 'tonghop' : 'custom'
  }));
  const seenTonghop = new Set(tonghop.map((v) => v.korean));
  const tonghopExtra = [];
  (store.getAllLessons() || []).forEach((l) => {
    (EXTRA_LESSON_VOCAB[l.id] || []).forEach((v, idx) => {
      if (seenTonghop.has(v.kr)) return;
      seenTonghop.add(v.kr);
      const id = `thv-${l.id}-${idx}`;
      tonghopExtra.push({
        id,
        korean: v.kr,
        meaning: v.vi,
        partOfSpeech: v.cat || 'Từ vựng',
        topikLevel: Number(l.book) || 1,
        book: l.source || 'Tiếng Hàn Tổng hợp',
        bookType: 'tonghop',
        lessonId: l.id,
        status: extraVocabStatuses[id] || 'new',
        hanja: v.hanViet ? [{ char: v.kr[0] || '', hanViet: v.hanViet, hanja: '', meaning: v.vi }] : [],
        examples: []
      });
    });
  });
  const seoulItems = [];
  SEOUL_LESSON_LIST.forEach((l) => {
    const full = SEOUL_FULL_TEXTBOOK[l.id];
    const seen = new Set();
    const combined = [...(full?.vocab || []), ...(EXTRA_LESSON_VOCAB[l.id] || [])].filter((v) => {
      if (seen.has(v.kr)) return false;
      seen.add(v.kr);
      return true;
    });
    combined.forEach((v, idx) => {
      const id = `sv-${l.id}-${idx}`;
      seoulItems.push({
        id,
        korean: v.kr,
        meaning: v.vi,
        partOfSpeech: v.cat || 'Từ vựng',
        topikLevel: 1,
        book: l.source,
        bookType: 'seoul',
        lessonId: l.id,
        status: extraVocabStatuses[id] || 'new',
        hanja: v.hanViet ? [{ char: v.kr[0] || '', hanViet: v.hanViet, hanja: '', meaning: v.vi }] : [],
        examples: (full?.copySentences || []).filter((s) => s.kr.includes(v.kr.replace(/다$/, ''))).slice(0, 2)
      });
    });
  });
  const k1Items = [];
  SEOUL_K1_LECTURES.forEach((lec) => {
    (SEOUL_K1_VOCAB[lec.id] || []).forEach((v, idx) => {
      const id = `k1v-${lec.id}-${idx}`;
      k1Items.push({
        id,
        korean: v.kr,
        meaning: v.vi,
        partOfSpeech: v.cat || 'Bài giảng K1',
        topikLevel: 1,
        book: `Khóa K1 · ${lec.session}`,
        bookType: 'k1',
        lessonId: lec.id,
        status: extraVocabStatuses[id] || 'new',
        hanja: [],
        examples: []
      });
    });
  });
  return [...tonghop, ...tonghopExtra, ...seoulItems, ...k1Items];
}

function getLessonMetaMap() {
  const map = {};
  (store.getAllLessons() || []).forEach((l) => {
    map[l.id] = l;
  });
  SEOUL_LESSON_LIST.forEach((l) => {
    map[l.id] = l;
  });
  SEOUL_K1_LECTURES.forEach((lec) => {
    map[lec.id] = { id: lec.id, title: `${lec.session}: ${lec.title}` };
  });
  return map;
}

function getLessonGroupKey(v) {
  return v.lessonId || 'custom';
}

function getLessonGroupLabel(key, lessonMap) {
  if (key === 'custom') return 'Từ đã lưu & Tự thêm';
  const l = lessonMap[key];
  if (l) return l.title;
  return key;
}

export function renderVocab(container, ctx) {
  const allVocab = getAllBookVocab();
  const lessonMap = getLessonMetaMap();

  const bookScopedVocab = filterBookType === 'all'
    ? allVocab
    : allVocab.filter((v) => v.bookType === filterBookType);

  const bookCounts = {
    all: allVocab.length,
    tonghop: allVocab.filter((v) => v.bookType === 'tonghop').length,
    seoul: allVocab.filter((v) => v.bookType === 'seoul').length,
    k1: allVocab.filter((v) => v.bookType === 'k1').length,
    custom: allVocab.filter((v) => v.bookType === 'custom').length
  };

  // Build ordered list of lessons that actually have vocab in the selected Book Type
  const groupCounts = {};
  bookScopedVocab.forEach((v) => {
    const k = getLessonGroupKey(v);
    groupCounts[k] = (groupCounts[k] || 0) + 1;
  });
  const allOrderedIds = [
    ...SEOUL_LESSON_LIST.map((l) => l.id),
    ...(store.getAllLessons() || []).map((l) => l.id),
    ...SEOUL_K1_LECTURES.map((l) => l.id)
  ];
  const orderedLessonKeys = [
    ...allOrderedIds.filter((id) => groupCounts[id] > 0),
    ...Object.keys(groupCounts).filter((k) => k !== 'custom' && !allOrderedIds.includes(k)),
    ...(groupCounts.custom ? ['custom'] : [])
  ];
  if (filterLessonId !== 'all' && !groupCounts[filterLessonId]) {
    filterLessonId = 'all';
  }

  const filtered = bookScopedVocab.filter((v) => {
    const matchLesson = filterLessonId === 'all' || getLessonGroupKey(v) === filterLessonId;
    const matchStatus = filterStatus === 'all' || v.status === filterStatus;
    const q = searchQuery.toLowerCase().trim();
    const matchQ = !q || v.korean.includes(q) || v.meaning.toLowerCase().includes(q) || (v.book || '').toLowerCase().includes(q);
    return matchLesson && matchStatus && matchQ;
  });

  if (!selectedVocabId || !filtered.some((v) => v.id === selectedVocabId)) {
    selectedVocabId = filtered[0]?.id || bookScopedVocab[0]?.id || allVocab[0]?.id || null;
  }
  const active = allVocab.find((v) => v.id === selectedVocabId);

  // Group filtered vocab by lesson for clean visual study
  const grouped = {};
  filtered.forEach((v) => {
    const k = getLessonGroupKey(v);
    if (!grouped[k]) grouped[k] = [];
    grouped[k].push(v);
  });
  const visibleGroupKeys = orderedLessonKeys.filter((k) => grouped[k]?.length);

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Top Book Type & Lesson Selector Bar ("Chia theo loại sách -> từng bài") -->
      <div class="hn-card p-3.5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[#15535e] uppercase">📚 Kho Từ vựng chia theo Loại sách & Từng bài</div>
            <div class="text-[11px] text-[#607377]">Chọn loại sách → chọn bài cụ thể rồi bấm <strong>⚡ Ôn Flashcard (kèm 🎤 Nói kiểu AOI)</strong>.</div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button id="btn-start-lesson-flashcard" class="hn-btn-primary px-3.5 py-1.5 text-xs cursor-pointer">
              ${reviewMode ? '← Quay lại danh sách' : `⚡ Ôn Flashcard (${filtered.length} từ)`}
            </button>
            <button id="btn-add-vocab" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">+ Thêm từ</button>
          </div>
        </div>

        <!-- Book Type Tabs -->
        <div class="flex flex-wrap gap-1.5">
          ${[
            { id: 'all', label: `Tất cả sách (${bookCounts.all})` },
            { id: 'seoul', label: `🏛️ Giáo trình Seoul 1A–1B (${bookCounts.seoul})` },
            { id: 'tonghop', label: `📘 Tiếng Hàn Tổng hợp (${bookCounts.tonghop})` },
            { id: 'k1', label: `🎬 Bài giảng K1 (${bookCounts.k1})` },
            { id: 'custom', label: `📝 Từ tự thêm (${bookCounts.custom})` }
          ].map((bt) => `
            <button data-vbook="${bt.id}" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
              filterBookType === bt.id ? 'bg-[#a43d5d] text-white' : 'bg-[#f4f7f7] text-[#607377] hover:text-[#172b30]'
            }">${bt.label}</button>
          `).join('')}
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <select id="vocab-lesson-select" class="flex-1 min-w-[210px] px-3 py-2 text-xs font-bold border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]">
            <option value="all" ${filterLessonId === 'all' ? 'selected' : ''}>Tất cả các bài trong mục này (${bookScopedVocab.length} từ · ${orderedLessonKeys.length} bài)</option>
            ${orderedLessonKeys.map((k) => `
              <option value="${k}" ${filterLessonId === k ? 'selected' : ''}>${getLessonGroupLabel(k, lessonMap)} (${groupCounts[k]} từ)</option>
            `).join('')}
          </select>
          <input id="vocab-search" type="text" value="${searchQuery}" placeholder="Tìm từ Hàn hoặc nghĩa Việt..." class="flex-1 min-w-[180px] px-3 py-2 text-xs border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]" />
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${[
            { id: 'all', label: `Tất cả (${filtered.length})` },
            { id: 'new', label: 'Mới' },
            { id: 'learning', label: 'Đang học' },
            { id: 'mastered', label: 'Đã thuộc' }
          ].map((f) => `
            <button data-vfilter="${f.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              filterStatus === f.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
            }">${f.label}</button>
          `).join('')}
        </div>
      </div>

      ${reviewMode ? renderLessonFlashcardHTML() : `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <!-- Left List Grouped by Lesson -->
          <div class="lg:col-span-5 hn-card p-4 space-y-3">
            <div class="space-y-3 max-h-[65vh] overflow-y-auto pr-1">
              ${visibleGroupKeys.length === 0
                ? `<div class="text-xs text-[#607377] py-6 text-center">Không tìm thấy từ phù hợp trong bài này.</div>`
                : visibleGroupKeys.map((gKey) => {
                  const items = grouped[gKey];
                  const masteredInGroup = items.filter((x) => x.status === 'mastered').length;
                  return `
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-[#f6f4f0] border border-[#e1ebea]">
                        <div class="min-w-0">
                          <div class="text-xs font-extrabold text-[#15535e] truncate">📘 ${getLessonGroupLabel(gKey, lessonMap)}</div>
                          <div class="text-[10px] text-[#607377]">Đã thuộc ${masteredInGroup}/${items.length} từ</div>
                        </div>
                        <button data-review-group="${gKey}" class="hn-btn-soft px-2.5 py-1 text-[11px] shrink-0 cursor-pointer">⚡ Ôn bài này</button>
                      </div>
                      ${items.map((v) => {
                        const ph = analyzePhonetics(v.korean);
                        const isSel = v.id === selectedVocabId;
                        const statusCls = v.status === 'mastered' ? 'badge-sage' : v.status === 'learning' ? 'badge-amber' : 'badge-teal';
                        const statusLabel = v.status === 'mastered' ? 'Đã thuộc' : v.status === 'learning' ? 'Đang học' : 'Mới';
                        return `
                          <button data-select-vocab="${v.id}" class="w-full text-left p-3 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                            isSel ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
                          }">
                            <div class="flex items-center gap-2.5 min-w-0">
                              <span class="text-xl shrink-0">${v.emoji || '🇰🇷'}</span>
                              <div class="min-w-0">
                                <div class="flex items-center gap-1.5">
                                  <span class="font-bold text-sm kr text-[#172b30]">${v.korean}</span>
                                  <span class="text-[11px] kr text-[#15535e]">[${ph.phonetic}]</span>
                                </div>
                                <div class="text-xs text-[#607377] truncate">${v.meaning}</div>
                              </div>
                            </div>
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${statusCls}">${statusLabel}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  `;
                }).join('')}
            </div>
          </div>

          <!-- Right Detail Panel -->
          <div class="lg:col-span-7 hn-card p-5 space-y-5 scroll-mt-20" id="vocab-detail-panel">
            ${active ? renderVocabDetailHTML(active, lessonMap) : '<div class="text-sm text-[#607377] py-10 text-center">Chọn một từ bên trái để xem chi tiết.</div>'}
          </div>
        </div>
      `}
    </div>

    <!-- Add Word Modal -->
    <div id="add-vocab-modal" class="hidden fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl border border-[#e1ebea] p-5 space-y-3 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm text-[#172b30]">Thêm từ vựng mới (AI tự điền biến âm & Hán-Hàn)</h3>
          <button id="close-add-vocab" class="p-1 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <div class="flex gap-2">
          <input id="new-v-kr" type="text" placeholder="Nhập từ tiếng Hàn (VD: 도서관, 약속...)" class="flex-1 px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl" />
          <button id="btn-ai-autofill-vocab" class="hn-btn-soft px-3 py-2 text-xs shrink-0 cursor-pointer">✨ AI tự điền</button>
        </div>
        <input id="new-v-vi" type="text" placeholder="Nghĩa tiếng Việt" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <select id="new-v-lesson" class="w-full px-3 py-2 text-xs border border-[#e1ebea] rounded-xl bg-white">
          <option value="">Thuộc nhóm: Tự thêm</option>
          ${(store.getAllLessons() || []).map((l) => `<option value="${l.id}" ${filterLessonId === l.id ? 'selected' : ''}>${l.title}</option>`).join('')}
        </select>
        <input id="new-v-img" type="text" placeholder="Link ảnh minh họa (tuỳ chọn - dán URL ảnh)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <input id="new-v-ex-kr" type="text" placeholder="Ví dụ tiếng Hàn (tuỳ chọn)" class="w-full px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl" />
        <input id="new-v-ex-vi" type="text" placeholder="Dịch ví dụ tiếng Việt (tuỳ chọn)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <button id="save-new-vocab" class="w-full hn-btn-primary py-2.5 text-sm cursor-pointer">Lưu vào Kho Từ vựng</button>
      </div>
    </div>
  `;

  // Bindings
  document.getElementById('vocab-lesson-select')?.addEventListener('change', (e) => {
    filterLessonId = e.target.value;
    reviewMode = false;
    renderVocab(container, ctx);
  });
  document.getElementById('vocab-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderVocab(container, ctx);
    const inp = document.getElementById('vocab-search');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  });
  container.querySelectorAll('[data-vbook]').forEach((b) =>
    b.addEventListener('click', () => {
      filterBookType = b.dataset.vbook;
      filterLessonId = 'all';
      reviewMode = false;
      renderVocab(container, ctx);
    })
  );
  container.querySelectorAll('[data-vfilter]').forEach((b) =>
    b.addEventListener('click', () => {
      filterStatus = b.dataset.vfilter;
      renderVocab(container, ctx);
    })
  );
  container.querySelectorAll('[data-select-vocab]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedVocabId = b.dataset.selectVocab;
      renderVocab(container, ctx);
      ctx.scrollToWorkspace?.('vocab-detail-panel');
    })
  );

  // Start Flashcard Review for filtered lesson or specific group
  const startFlashcards = (list) => {
    if (!list.length) return ctx.showToast('Không có từ nào trong bài này để ôn.', 'error');
    reviewQueue = list.map((v) => v.id);
    reviewIdx = 0;
    reviewFlipped = false;
    reviewMode = true;
    renderVocab(container, ctx);
  };
  document.getElementById('btn-start-lesson-flashcard')?.addEventListener('click', () => {
    if (reviewMode) {
      reviewMode = false;
      renderVocab(container, ctx);
    } else {
      startFlashcards(filtered);
    }
  });
  container.querySelectorAll('[data-review-group]').forEach((b) =>
    b.addEventListener('click', () => {
      const gKey = b.dataset.reviewGroup;
      filterLessonId = gKey;
      startFlashcards(grouped[gKey] || []);
    })
  );

  const setAnyVocabStatus = (vObj, st) => {
    if (!vObj) return;
    if (vObj.bookType === 'seoul' || vObj.bookType === 'k1') {
      extraVocabStatuses[vObj.id] = st;
    } else {
      store.setVocabStatus(vObj.id, st);
    }
  };

  // Flashcard controls (AOI Voice-First style)
  if (reviewMode) {
    const curCard = allVocab.find((v) => v.id === reviewQueue[reviewIdx]);
    document.getElementById('fc-speak')?.addEventListener('click', () => curCard && speakKorean(curCard.korean, 0.92));
    document.getElementById('fc-speak-slow')?.addEventListener('click', () => curCard && speakKorean(curCard.korean, 0.68));
    document.getElementById('fc-mic')?.addEventListener('click', () => {
      if (!curCard) return;
      toggleVocabMic({
        tag: `fc-${curCard.id}`,
        expectedKr: curCard.korean,
        interimId: 'fc-mic-interim',
        container,
        ctx
      });
    });
    document.getElementById('fc-flip')?.addEventListener('click', () => { reviewFlipped = !reviewFlipped; renderVocab(container, ctx); });
    document.getElementById('fc-mark-hard')?.addEventListener('click', () => {
      setAnyVocabStatus(curCard, 'learning');
      reviewIdx += 1;
      reviewFlipped = false;
      renderVocab(container, ctx);
    });
    document.getElementById('fc-mark-easy')?.addEventListener('click', () => {
      setAnyVocabStatus(curCard, 'mastered');
      reviewIdx += 1;
      reviewFlipped = false;
      renderVocab(container, ctx);
    });
    document.getElementById('fc-restart')?.addEventListener('click', () => {
      reviewIdx = 0;
      reviewFlipped = false;
      renderVocab(container, ctx);
    });
    document.getElementById('fc-exit')?.addEventListener('click', () => {
      reviewMode = false;
      renderVocab(container, ctx);
    });
  }

  // Detail bindings
  if (active && !reviewMode) {
    document.getElementById('vd-speak-norm')?.addEventListener('click', () => speakKorean(active.korean, 0.95));
    document.getElementById('vd-speak-slow')?.addEventListener('click', () => speakKorean(active.korean, 0.65));
    document.getElementById('vd-mic-word')?.addEventListener('click', () => {
      toggleVocabMic({
        tag: `vw-${active.id}`,
        expectedKr: active.korean,
        interimId: 'vd-mic-word-interim',
        container,
        ctx
      });
    });
    document.getElementById('vd-toggle-vi')?.addEventListener('click', () => {
      hideViTranslation = !hideViTranslation;
      renderVocab(container, ctx);
    });
    document.querySelectorAll('[data-set-vstatus]').forEach((b) =>
      b.addEventListener('click', () => {
        setAnyVocabStatus(active, b.dataset.setVstatus);
        ctx.showToast('Đã cập nhật trạng thái từ vựng!', 'success');
        renderVocab(container, ctx);
      })
    );
    document.querySelectorAll('[data-speak-ex]').forEach((b) =>
      b.addEventListener('click', () => speakKorean(b.dataset.speakEx, 0.9))
    );
    document.querySelectorAll('[data-speak-word]').forEach((b) =>
      b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
    );
    document.querySelectorAll('[data-mic-ex]').forEach((b) =>
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.micEx);
        const ex = active.examples?.[idx];
        if (!ex) return;
        toggleVocabMic({
          tag: `vex-${active.id}-${idx}`,
          expectedKr: ex.kr,
          interimId: `vd-mic-ex-interim-${idx}`,
          container,
          ctx
        });
      })
    );
    document.getElementById('vd-practice-sentence')?.addEventListener('click', () =>
      ctx.navigate('practice', { tab: 'sentence', vocabId: active.id })
    );
  }

  // Add vocab modal
  const addModal = document.getElementById('add-vocab-modal');
  document.getElementById('btn-add-vocab')?.addEventListener('click', () => addModal.classList.remove('hidden'));
  document.getElementById('close-add-vocab')?.addEventListener('click', () => addModal.classList.add('hidden'));
  let lastAutoEnriched = null;

  document.getElementById('btn-ai-autofill-vocab')?.addEventListener('click', async () => {
    const kr = document.getElementById('new-v-kr').value.trim();
    if (!kr) return ctx.showToast('Hãy nhập từ tiếng Hàn trước.', 'error');
    ctx.showToast('Đang phân tích biến âm & Hán-Hàn...');
    const info = await lookupAndEnrichWord(kr);
    lastAutoEnriched = info;
    document.getElementById('new-v-vi').value = info.meaning || '';
    if (info.examples?.[0]) {
      document.getElementById('new-v-ex-kr').value = info.examples[0].kr || '';
      document.getElementById('new-v-ex-vi').value = info.examples[0].vi || '';
    }
    ctx.showToast('Đã tự động điền thông tin từ!', 'success');
  });

  document.getElementById('save-new-vocab')?.addEventListener('click', () => {
    const kr = document.getElementById('new-v-kr').value.trim();
    const vi = document.getElementById('new-v-vi').value.trim();
    const lessonId = document.getElementById('new-v-lesson')?.value || '';
    const imgUrl = document.getElementById('new-v-img')?.value.trim() || '';
    const exKr = document.getElementById('new-v-ex-kr').value.trim();
    const exVi = document.getElementById('new-v-ex-vi').value.trim();
    if (!kr || !vi) return ctx.showToast('Cần nhập từ tiếng Hàn và nghĩa tiếng Việt.', 'error');
    const res = store.addOrUpdateVocab({
      korean: kr,
      meaning: vi,
      lessonId: lessonId || undefined,
      imageUrl: imgUrl,
      hanja: lastAutoEnriched?.hanja || [],
      tip: lastAutoEnriched?.tip || '',
      examples: exKr ? [{ kr: exKr, vi: exVi }] : (lastAutoEnriched?.examples || []),
      status: 'new'
    });
    selectedVocabId = res.item.id;
    addModal.classList.add('hidden');
    ctx.showToast(`Đã lưu "${kr}" vào Kho Từ vựng!`, 'success');
    renderVocab(container, ctx);
  });
}

function renderLessonFlashcardHTML() {
  const allVocab = getAllBookVocab();
  if (reviewIdx >= reviewQueue.length) {
    return `
      <div class="hn-card p-8 text-center space-y-4 max-w-lg mx-auto">
        <div class="text-4xl">🎉</div>
        <h3 class="text-lg font-extrabold text-[#172b30]">Hoàn thành bộ Flashcard (${reviewQueue.length} từ)!</h3>
        <p class="text-xs text-[#607377]">Bạn có thể ôn lại thêm vòng nữa hoặc quay về danh sách chọn bài tiếp theo.</p>
        <div class="flex justify-center gap-2">
          <button id="fc-restart" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer">🔁 Ôn lại bài này</button>
          <button id="fc-exit" class="hn-btn-outline px-4 py-2 text-xs cursor-pointer">← Chọn bài khác</button>
        </div>
      </div>
    `;
  }
  const card = allVocab.find((v) => v.id === reviewQueue[reviewIdx]);
  if (!card) return '';
  const ph = analyzePhonetics(card.korean);
  const pct = Math.round(((reviewIdx + 1) / reviewQueue.length) * 100);
  const fcTag = `fc-${card.id}`;
  const isFcMic = vocabMicTarget === fcTag;
  const fcEv = vocabDetailSpeechEval[fcTag];

  return `
    <div class="hn-card p-6 max-w-lg mx-auto space-y-4">
      <div class="flex items-center justify-between text-xs text-[#607377]">
        <span>Thẻ <strong>${reviewIdx + 1} / ${reviewQueue.length}</strong> · ${card.book || 'Từ vựng'}</span>
        <span class="tabular-nums">${pct}%</span>
      </div>
      <div class="w-full h-2 rounded-full bg-[#f4f7f7] overflow-hidden">
        <div class="h-full bg-[#15535e] transition-all" style="width:${pct}%"></div>
      </div>

      <div class="p-6 rounded-2xl bg-[#fbfaf8] border border-[#e1ebea] text-center space-y-3">
        <div class="text-3xl font-extrabold kr text-[#172b30]">${card.korean}</div>
        <div class="text-sm font-bold kr text-[#15535e]">[${ph.phonetic}]</div>
        <div class="flex flex-wrap justify-center gap-2">
          <button id="fc-speak" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">🔊 Nghe chuẩn</button>
          <button id="fc-speak-slow" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">🐢 Chậm 0.7x</button>
          <button id="fc-mic" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${isFcMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-primary'}">${isFcMic ? '⏹ Dừng & Chấm' : '🎤 Đọc to kiểu AOI'}</button>
        </div>
        ${isFcMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a43d5d] font-semibold">🎙️ Đang nghe bạn đọc "${card.korean}"... <span id="fc-mic-interim" class="kr text-[#2b1d23]"></span></div>` : ''}
        ${fcEv ? `<div class="text-left">${renderSpeechEvalCardHTML(fcEv, { compact: true })}</div>` : ''}
      </div>

      ${!reviewFlipped ? `
        <button id="fc-flip" class="w-full hn-btn-primary py-3 text-sm cursor-pointer">Lật xem nghĩa & Ví dụ</button>
      ` : `
        <div class="p-4 rounded-xl bg-white border border-[#e1ebea] space-y-2">
          <div class="text-lg font-extrabold text-[#172b30]">${card.meaning}</div>
          ${card.hanja?.length ? `<div class="text-xs font-semibold text-[#15535e]">Hán-Việt: ${card.hanja.map((h) => `${h.char}(${h.hanViet})`).join(' + ')}</div>` : ''}
          ${card.examples?.[0] ? `
            <div class="p-2.5 rounded-lg bg-[#f6f4f0] text-xs">
              <div class="kr font-bold text-[#172b30]">${card.examples[0].kr}</div>
              <div class="text-[#607377] mt-0.5">${card.examples[0].vi}</div>
            </div>
          ` : ''}
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <button id="fc-mark-hard" class="py-2.5 rounded-xl text-xs font-bold badge-amber cursor-pointer">🔁 Chưa chắc (Đang học)</button>
          <button id="fc-mark-easy" class="py-2.5 rounded-xl text-xs font-bold badge-sage cursor-pointer">✓ Đã thuộc!</button>
        </div>
      `}
    </div>
  `;
}

function renderVocabDetailHTML(v, lessonMap) {
  const ph = analyzePhonetics(v.korean);
  const imgUrl = v.imageUrl || VOCAB_IMAGES[v.korean] || '';
  const naverUrl = `https://dict.naver.com/vikodict/#/search?query=${encodeURIComponent(v.korean)}`;
  const papagoUrl = `https://papago.naver.com/?sk=ko&tk=vi&st=${encodeURIComponent(v.korean)}`;
  const lessonLabel = getLessonGroupLabel(getLessonGroupKey(v), lessonMap);

  return `
    <!-- Header card with real illustration photo -->
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#e1ebea]">
      <div class="flex items-start gap-4">
        ${imgUrl
          ? `<img src="${imgUrl}" alt="${v.meaning}" loading="lazy" onerror="this.style.display='none'" class="w-24 h-24 rounded-2xl object-cover border border-[#e1ebea] shrink-0 shadow-sm bg-[#e7f2f3]" />`
          : `<div class="w-20 h-20 rounded-2xl bg-[#e7f2f3] flex items-center justify-center text-3xl shrink-0">${v.emoji || '🇰🇷'}</div>`
        }
        <div>
          <div class="text-[11px] font-bold text-[#607377] mb-1">📘 ${lessonLabel}</div>
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="text-3xl font-extrabold kr text-[#172b30]">${v.korean}</h2>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-teal">${v.partOfSpeech || 'Từ vựng'}</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-indigo">TOPIK ${v.topikLevel || 1}</span>
          </div>
          <div class="mt-1 flex items-center gap-2 flex-wrap">
            <span class="text-base font-bold kr text-[#15535e]">[${ph.phonetic}]</span>
            ${ph.rulesApplied.map((r) => `<span class="text-[11px] px-2 py-0.5 rounded-full font-medium ${r.cssClass}">${r.name}</span>`).join('')}
          </div>
          <div class="text-lg font-bold text-[#172b30] mt-2">${v.meaning}</div>
        </div>
      </div>

      <div class="flex sm:flex-col gap-1.5 shrink-0">
        <button id="vd-speak-norm" class="hn-btn-primary px-3 py-1.5 text-xs flex items-center justify-center gap-1.5 cursor-pointer">
          <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe chuẩn
        </button>
        <button id="vd-speak-slow" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">🐢 Chậm 0.65x</button>
        <button id="vd-mic-word" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${vocabMicTarget === `vw-${v.id}` ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-soft'}">${vocabMicTarget === `vw-${v.id}` ? '⏹ Dừng & Chấm' : '🎤 Đọc thử'}</button>
      </div>
    </div>

    ${vocabMicTarget === `vw-${v.id}` ? `<div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a43d5d] font-semibold">🎙️ Đang nghe bạn đọc "${v.korean}"... <span id="vd-mic-word-interim" class="kr text-[#2b1d23]"></span></div>` : ''}
    ${vocabDetailSpeechEval[`vw-${v.id}`] ? renderSpeechEvalCardHTML(vocabDetailSpeechEval[`vw-${v.id}`], { compact: true }) : ''}

    <!-- Status Switcher + External Dictionaries -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-1.5">
        <span class="text-xs text-[#607377] mr-1">Trạng thái:</span>
        ${[
          { id: 'new', label: 'Mới' },
          { id: 'learning', label: 'Đang học' },
          { id: 'mastered', label: 'Đã thuộc' }
        ].map((st) => `
          <button data-set-vstatus="${st.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
            v.status === st.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
          }">${st.label}</button>
        `).join('')}
      </div>

      <div class="flex flex-wrap gap-1.5">
        <a href="${naverUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1 text-xs text-[#1c6b45] flex items-center gap-1">
          Naver Dict <i data-lucide="external-link" class="w-3 h-3"></i>
        </a>
        <a href="${papagoUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1 text-xs text-[#3a4699] flex items-center gap-1">
          Papago <i data-lucide="external-link" class="w-3 h-3"></i>
        </a>
        <button id="vd-practice-sentence" class="hn-btn-soft px-2.5 py-1 text-xs cursor-pointer">✨ Đặt câu AI</button>
      </div>
    </div>

    <!-- Tip / Pronunciation note -->
    ${v.tip ? `
      <div class="p-3 rounded-xl bg-[#fdf7e6] border border-[#f0dfa8] text-xs text-[#6e5210]">
        💡 <strong>Mẹo nhớ & Phát âm:</strong> ${v.tip}
      </div>
    ` : ''}

    <!-- Hanja Bridge -->
    ${v.hanja && v.hanja.length ? `
      <div class="space-y-2">
        <div class="text-xs font-bold text-[#607377] uppercase tracking-wider">Cầu nối Hán-Hàn (Hanja Bridge)</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${v.hanja.map((h) => `
            <div class="p-3 rounded-xl border border-[#e1ebea] bg-[#fbfaf8] space-y-1.5">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-lg bg-[#e7f2f3] text-[#15535e] font-extrabold text-base flex items-center justify-center kr">${h.char}</span>
                <div>
                  <div class="font-bold text-sm text-[#172b30]">${h.hanViet} <span class="text-xs text-[#607377]">(${h.hanja})</span></div>
                  <div class="text-[11px] text-[#607377]">${h.meaning}</div>
                </div>
              </div>
              ${h.related?.length ? `<div class="text-[11px] text-[#15535e] kr">Cùng gốc: ${h.related.join(' · ')}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    <!-- Contextual Examples -->
    ${v.examples && v.examples.length ? `
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <div class="text-xs font-bold text-[#607377] uppercase tracking-wider">Ví dụ ngữ cảnh (Chạm từ để tra · Bấm 🎤 để nói)</div>
          <button id="vd-toggle-vi" class="text-xs font-semibold text-[#15535e] hover:underline cursor-pointer">${hideViTranslation ? 'Hiện dịch Việt' : 'Ẩn dịch Việt để tự dịch'}</button>
        </div>
        <div class="space-y-2">
          ${v.examples.map((ex, idx) => {
            const exTag = `vex-${v.id}-${idx}`;
            const isExMic = vocabMicTarget === exTag;
            const exEv = vocabDetailSpeechEval[exTag];
            return `
              <div class="p-3 rounded-xl bg-[#fbfaf8] border border-[#e1ebea] space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="kr text-sm font-bold text-[#172b30]">${makeInteractiveKorean(ex.kr)}</div>
                    <div class="kr text-xs text-[#15535e] mt-0.5">[${analyzePhonetics(ex.kr).phonetic}]</div>
                    ${!hideViTranslation ? `<div class="text-xs text-[#607377] mt-1">${ex.vi}</div>` : ''}
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button data-speak-ex="${ex.kr}" class="hn-btn-outline p-1.5 cursor-pointer" title="Nghe mẫu"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i></button>
                    <button data-mic-ex="${idx}" class="px-2 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${isExMic ? 'bg-[#a43d5d] text-white recording-pulse' : 'hn-btn-soft'}">${isExMic ? '⏹ Dừng' : '🎤 Nói'}</button>
                  </div>
                </div>
                ${isExMic ? `<div class="p-2 rounded-lg bg-[#fdebf0] border border-[#fcb7c7] text-[11px] text-[#a43d5d] font-semibold">🎙️ Đang nghe câu ví dụ... <span id="vd-mic-ex-interim-${idx}" class="kr text-[#2b1d23]"></span></div>` : ''}
                ${exEv ? renderSpeechEvalCardHTML(exEv, { compact: true }) : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : ''}
  `;
}
