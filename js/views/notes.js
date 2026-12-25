// View 8: Kho ghi chú & Lỗi sai (Auto-collected errors by skill, Drill mode until resolved, Manual Notes)

import { store } from '../store.js';

let filterSkill = 'all';
let drillMode = false;
let drillIdx = 0;
let drillReveal = false;

export function renderNotes(container, ctx) {
  const allErrors = store.state.errors || [];
  const unresolved = allErrors.filter((e) => !e.resolved);
  const skills = ['all', ...new Set(allErrors.map((e) => e.skill))];
  const filteredErrors = allErrors.filter((e) => filterSkill === 'all' || e.skill === filterSkill);

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Error Drill Banner -->
      <div class="hn-card p-5 flex flex-wrap items-center justify-between gap-3 bg-[#fdf0ee]/50 border-[#f3d0ca]">
        <div>
          <div class="text-xs font-bold text-[#b43c32] uppercase">Vá lỗ hổng cá nhân</div>
          <h2 class="font-extrabold text-base text-[#172b30] mt-0.5">Bạn đang có ${unresolved.length} lỗi sai chưa khắc phục</h2>
          <p class="text-xs text-[#607377]">Mọi câu làm sai ở Ngữ pháp, Biến âm, Trắc nghiệm, Viết & TOPIK đều tự động gom về đây.</p>
        </div>
        <button id="btn-start-drill" class="hn-btn-primary px-4 py-2.5 text-xs sm:text-sm cursor-pointer ${unresolved.length === 0 ? 'opacity-40 pointer-events-none' : ''}">
          ${drillMode ? 'Đóng chế độ ôn lỗi' : `🎯 Làm bài ôn tập lỗi sai (${unresolved.length})`}
        </button>
      </div>

      <!-- Interactive Error Drill Card -->
      ${drillMode && unresolved.length > 0 ? renderDrillCard(unresolved) : ''}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <!-- Error Bank List -->
        <div class="lg:col-span-7 hn-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-bold text-sm text-[#172b30]">Kho lỗi sai tự động (${filteredErrors.length})</div>
            <div class="flex flex-wrap gap-1.5">
              ${skills.map((sk) => `
                <button data-eskill="${sk}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  filterSkill === sk ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
                }">${sk === 'all' ? 'Tất cả' : sk}</button>
              `).join('')}
            </div>
          </div>

          <div class="space-y-2.5">
            ${filteredErrors.length === 0 ? `<div class="text-xs text-[#607377] py-6 text-center">Chưa có lỗi sai nào trong mục này!</div>` : filteredErrors.map((e) => `
              <div class="p-3.5 rounded-xl border ${e.resolved ? 'bg-[#f9fbfb] border-[#e1ebea] opacity-70' : 'bg-white border-[#f3d0ca]'} space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${e.resolved ? 'badge-sage' : 'badge-rose'}">${e.skill}</span>
                    <span class="text-[11px] text-[#607377]">${e.source}</span>
                  </div>
                  <button data-toggle-err="${e.id}" class="text-xs font-semibold cursor-pointer ${e.resolved ? 'text-[#1c6b45]' : 'text-[#15535e] hover:underline'}">
                    ${e.resolved ? '✓ Đã khắc phục' : 'Đánh dấu đã sửa'}
                  </button>
                </div>
                <div class="text-sm font-bold kr text-[#172b30]">${e.prompt}</div>
                <div class="text-xs flex flex-wrap gap-3">
                  <span class="text-[#b43c32]">Bạn chọn: <strong class="kr">${e.userAnswer}</strong></span>
                  <span class="text-[#1c6b45]">Đáp án chuẩn: <strong class="kr">${e.correctAnswer}</strong></span>
                </div>
                <div class="text-xs text-[#607377]">💡 ${e.explanation}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Personal Notes -->
        <div class="lg:col-span-5 hn-card p-4 space-y-3">
          <div class="font-bold text-sm text-[#172b30]">Sổ ghi chú cá nhân</div>
          <form id="note-form" class="space-y-2">
            <input id="note-title" type="text" placeholder="Tiêu đề ghi chú..." class="w-full px-3 py-2 text-xs border border-[#e1ebea] rounded-xl" />
            <textarea id="note-content" rows="3" placeholder="Nội dung ghi chú ngữ pháp, từ vựng, mẹo nhớ..." class="w-full px-3 py-2 text-xs kr border border-[#e1ebea] rounded-xl"></textarea>
            <button type="submit" class="w-full hn-btn-soft py-2 text-xs cursor-pointer">+ Lưu ghi chú</button>
          </form>

          <div class="space-y-2 pt-2 border-t border-[#e1ebea]">
            ${(store.state.notes || []).map((n) => `
              <div class="p-3 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-xs text-[#172b30]">${n.title}</span>
                  <button data-del-note="${n.id}" class="text-[11px] text-[#b43c32] hover:underline cursor-pointer">Xoá</button>
                </div>
                <div class="text-xs text-[#607377] whitespace-pre-line kr">${n.content}</div>
                <div class="text-[10px] text-[#607377]">${n.tag} · ${n.createdAt}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-start-drill')?.addEventListener('click', () => {
    drillMode = !drillMode;
    drillIdx = 0;
    drillReveal = false;
    renderNotes(container, ctx);
  });

  document.getElementById('drill-reveal')?.addEventListener('click', () => {
    drillReveal = true;
    renderNotes(container, ctx);
  });
  document.getElementById('drill-mastered')?.addEventListener('click', () => {
    const item = unresolved[drillIdx % unresolved.length];
    if (item) store.toggleErrorResolved(item.id);
    drillReveal = false;
    ctx.showToast('Đã đánh dấu khắc phục lỗi này!', 'success');
    renderNotes(container, ctx);
  });
  document.getElementById('drill-next')?.addEventListener('click', () => {
    drillIdx = (drillIdx + 1) % Math.max(1, unresolved.length);
    drillReveal = false;
    renderNotes(container, ctx);
  });

  container.querySelectorAll('[data-eskill]').forEach((b) =>
    b.addEventListener('click', () => {
      filterSkill = b.dataset.eskill;
      renderNotes(container, ctx);
    })
  );
  container.querySelectorAll('[data-toggle-err]').forEach((b) =>
    b.addEventListener('click', () => {
      store.toggleErrorResolved(b.dataset.toggleErr);
      renderNotes(container, ctx);
    })
  );
  document.getElementById('note-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('note-title').value.trim();
    const content = document.getElementById('note-content').value.trim();
    if (!title || !content) return ctx.showToast('Nhập đủ tiêu đề và nội dung ghi chú.', 'error');
    store.addNote({ title, content });
    ctx.showToast('Đã lưu ghi chú!', 'success');
    renderNotes(container, ctx);
  });
  container.querySelectorAll('[data-del-note]').forEach((b) =>
    b.addEventListener('click', () => {
      store.deleteNote(b.dataset.delNote);
      renderNotes(container, ctx);
    })
  );
}

function renderDrillCard(unresolved) {
  const item = unresolved[drillIdx % unresolved.length];
  return `
    <div class="hn-card p-5 border-2 border-[#15535e] space-y-3">
      <div class="flex items-center justify-between text-xs text-[#607377]">
        <span class="font-bold text-[#15535e]">Ôn lỗi sai ${(drillIdx % unresolved.length) + 1} / ${unresolved.length} · ${item.skill}</span>
        <span>Lỗi từng chọn: <strong class="text-[#b43c32] kr">${item.userAnswer}</strong></span>
      </div>
      <div class="text-lg font-extrabold kr text-[#172b30]">${item.prompt}</div>
      ${!drillReveal ? `
        <button id="drill-reveal" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer">Xem đáp án chuẩn & Giải thích</button>
      ` : `
        <div class="p-3.5 rounded-xl bg-[#edf7f1] border border-[#c7e6d4] space-y-1">
          <div class="font-bold text-sm text-[#1c6b45] kr">Đáp án chuẩn: ${item.correctAnswer}</div>
          <div class="text-xs text-[#172b30]">💡 ${item.explanation}</div>
        </div>
        <div class="flex gap-2">
          <button id="drill-mastered" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer">✓ Đã nhớ kỹ (Khắc phục xong)</button>
          <button id="drill-next" class="hn-btn-outline px-4 py-2 text-xs cursor-pointer">Chưa chắc, ôn lại sau →</button>
        </div>
      `}
    </div>
  `;
}
