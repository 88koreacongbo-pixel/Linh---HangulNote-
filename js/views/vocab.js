// View 2: Từ vựng & Cầu nối Hán-Hàn (Split-pane, Biến âm, Naver/Papago, Ẩn dịch, SRS status)

import { store } from '../store.js';
import { VOCAB_IMAGES } from '../data_extra.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { speakKorean, lookupAndEnrichWord } from '../ai.js';

let selectedVocabId = null;
let filterStatus = 'all';
let searchQuery = '';
let hideViTranslation = false;

export function renderVocab(container, ctx) {
  const allVocab = store.state.vocab;
  const filtered = allVocab.filter((v) => {
    const matchStatus = filterStatus === 'all' || v.status === filterStatus;
    const q = searchQuery.toLowerCase().trim();
    const matchQ = !q || v.korean.includes(q) || v.meaning.toLowerCase().includes(q) || (v.book || '').toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  if (!selectedVocabId || !filtered.some((v) => v.id === selectedVocabId)) {
    selectedVocabId = filtered[0]?.id || allVocab[0]?.id || null;
  }
  const active = allVocab.find((v) => v.id === selectedVocabId);

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left List -->
      <div class="lg:col-span-5 hn-card p-4 space-y-3">
        <div class="flex items-center gap-2">
          <div class="relative flex-1">
            <input id="vocab-search" type="text" value="${searchQuery}" placeholder="Tìm từ tiếng Hàn hoặc nghĩa Việt..." class="w-full pl-3 pr-3 py-2 text-sm border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" />
          </div>
          <button id="btn-add-vocab" class="hn-btn-primary px-3 py-2 text-xs shrink-0 cursor-pointer">+ Thêm từ</button>
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${[
            { id: 'all', label: `Tất cả (${allVocab.length})` },
            { id: 'new', label: 'Mới' },
            { id: 'learning', label: 'Đang học' },
            { id: 'mastered', label: 'Đã thuộc' }
          ].map((f) => `
            <button data-vfilter="${f.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              filterStatus === f.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
            }">${f.label}</button>
          `).join('')}
        </div>

        <div class="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
          ${filtered.length === 0 ? `<div class="text-xs text-[#607377] py-6 text-center">Không tìm thấy từ phù hợp.</div>` : filtered.map((v) => {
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
      </div>

      <!-- Right Detail Panel -->
      <div class="lg:col-span-7 hn-card p-5 space-y-5" id="vocab-detail-panel">
        ${active ? renderVocabDetailHTML(active) : '<div class="text-sm text-[#607377] py-10 text-center">Chọn một từ bên trái để xem chi tiết.</div>'}
      </div>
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
        <input id="new-v-img" type="text" placeholder="Link ảnh minh họa (tuỳ chọn - dán URL ảnh)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <input id="new-v-ex-kr" type="text" placeholder="Ví dụ tiếng Hàn (tuỳ chọn)" class="w-full px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl" />
        <input id="new-v-ex-vi" type="text" placeholder="Dịch ví dụ tiếng Việt (tuỳ chọn)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <button id="save-new-vocab" class="w-full hn-btn-primary py-2.5 text-sm cursor-pointer">Lưu vào Kho Từ vựng</button>
      </div>
    </div>
  `;

  document.getElementById('vocab-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderVocab(container, ctx);
  });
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
    })
  );

  // Detail bindings
  if (active) {
    document.getElementById('vd-speak-norm')?.addEventListener('click', () => speakKorean(active.korean, 0.95));
    document.getElementById('vd-speak-slow')?.addEventListener('click', () => speakKorean(active.korean, 0.65));
    document.getElementById('vd-toggle-vi')?.addEventListener('click', () => {
      hideViTranslation = !hideViTranslation;
      renderVocab(container, ctx);
    });
    document.querySelectorAll('[data-set-vstatus]').forEach((b) =>
      b.addEventListener('click', () => {
        store.setVocabStatus(active.id, b.dataset.setVstatus);
        ctx.showToast('Đã cập nhật trạng thái từ vựng!', 'success');
        renderVocab(container, ctx);
      })
    );
    document.querySelectorAll('[data-speak-ex]').forEach((b) =>
      b.addEventListener('click', () => speakKorean(b.dataset.speakEx, 0.9))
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
    const imgUrl = document.getElementById('new-v-img')?.value.trim() || '';
    const exKr = document.getElementById('new-v-ex-kr').value.trim();
    const exVi = document.getElementById('new-v-ex-vi').value.trim();
    if (!kr || !vi) return ctx.showToast('Cần nhập từ tiếng Hàn và nghĩa tiếng Việt.', 'error');
    const res = store.addOrUpdateVocab({
      korean: kr,
      meaning: vi,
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

function renderVocabDetailHTML(v) {
  const ph = analyzePhonetics(v.korean);
  const imgUrl = v.imageUrl || VOCAB_IMAGES[v.korean] || '';
  const naverUrl = `https://dict.naver.com/vikodict/#/search?query=${encodeURIComponent(v.korean)}`;
  const papagoUrl = `https://papago.naver.com/?sk=ko&tk=vi&st=${encodeURIComponent(v.korean)}`;

  return `
    <!-- Header card with real illustration photo -->
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#e1ebea]">
      <div class="flex items-start gap-4">
        ${imgUrl
          ? `<img src="${imgUrl}" alt="${v.meaning}" loading="lazy" onerror="this.style.display='none'" class="w-24 h-24 rounded-2xl object-cover border border-[#e1ebea] shrink-0 shadow-sm bg-[#e7f2f3]" />`
          : `<div class="w-20 h-20 rounded-2xl bg-[#e7f2f3] flex items-center justify-center text-3xl shrink-0">${v.emoji || '🇰🇷'}</div>`
        }
        <div>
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
      </div>
    </div>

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
      <div class="p-3 rounded-xl bg-[#fdf7e6] border border-[#f0dfa8] text-xs text-[#8c6209]">
        <strong>💡 Ghi chú phát âm & cách dùng:</strong> ${v.tip}
      </div>
    ` : ''}

    <!-- Hanja-Viet Bridge -->
    <div>
      <div class="text-xs font-bold text-[#607377] uppercase tracking-wide mb-2">Phân tích Hán-Hàn (Cầu nối Hán-Việt)</div>
      ${v.hanja && v.hanja.length ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${v.hanja.map((h) => `
            <div class="p-3 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-1.5">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-[#15535e] text-white font-extrabold flex items-center justify-center kr text-base">${h.char}</div>
                <div>
                  <div class="font-bold text-sm text-[#172b30]">${h.hanViet} <span class="text-xs font-normal text-[#607377]">(${h.hanja})</span></div>
                  <div class="text-xs text-[#607377]">${h.meaning}</div>
                </div>
              </div>
              ${h.related?.length ? `
                <div class="text-[11px] text-[#15535e] pt-1 border-t border-[#e1ebea] kr">
                  Mạng từ cùng gốc: ${h.related.map((r) => `<span class="inline-block mr-1.5">${makeInteractiveKorean(r)}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      ` : `<div class="text-xs text-[#607377] p-3 rounded-xl bg-[#f4f7f7]">Đây là từ thuần Hàn (고유어), không có gốc Hán-Việt.</div>`}
    </div>

    <!-- Bilingual Examples with Hide Translation -->
    <div class="space-y-2">
      <div class="flex items-center justify-between">
        <div class="text-xs font-bold text-[#607377] uppercase tracking-wide">Ví dụ song ngữ (Chạm từ bất kỳ để tra)</div>
        <button id="vd-toggle-vi" class="text-xs font-semibold text-[#15535e] hover:underline cursor-pointer">
          ${hideViTranslation ? 'Hiện nghĩa tiếng Việt' : 'Ẩn dịch để tự luyện'}
        </button>
      </div>
      ${(v.examples || []).map((ex) => {
        const exPh = analyzePhonetics(ex.kr);
        return `
          <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white flex items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="kr font-semibold text-sm text-[#172b30]">${makeInteractiveKorean(ex.kr)}</div>
              <div class="kr text-xs text-[#15535e]">[${exPh.phonetic}]</div>
              ${!hideViTranslation ? `<div class="text-xs text-[#607377]">${ex.vi}</div>` : `<div class="text-xs italic text-[#aac4c5]">Đã ẩn dịch tiếng Việt</div>`}
            </div>
            <button data-speak-ex="${ex.kr}" class="hn-btn-outline p-2 shrink-0 cursor-pointer" title="Nghe ví dụ">
              <i data-lucide="volume-2" class="w-3.5 h-3.5 text-[#15535e]"></i>
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
