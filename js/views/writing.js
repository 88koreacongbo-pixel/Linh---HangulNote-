// View 7: Luyện viết đoạn văn tiếng Hàn (띄어쓰기, tiểu từ, nhất quán đuôi câu & gợi ý viết tự nhiên)

import { WRITING_PROMPTS } from '../data.js';
import { gradeWritingAI } from '../ai.js';
import { store } from '../store.js';

let selectedPromptId = WRITING_PROMPTS[0].id;
let draftText = '';
let result = null;
let loading = false;

export function renderWriting(container, ctx) {
  const prompt = WRITING_PROMPTS.find((p) => p.id === selectedPromptId) || WRITING_PROMPTS[0];
  const charCount = draftText.length;
  const wordCount = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Prompt List -->
      <div class="lg:col-span-4 hn-card p-4 space-y-2.5">
        <div class="text-xs font-bold text-[#607377] uppercase">Đề bài luyện viết</div>
        ${WRITING_PROMPTS.map((p) => `
          <button data-wp-id="${p.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
            p.id === prompt.id ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
          }">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-indigo">${p.level}</span>
            <div class="font-bold text-sm text-[#172b30] mt-1">${p.title}</div>
          </button>
        `).join('')}
      </div>

      <!-- Editor & Grading -->
      <div id="writing-workspace" class="lg:col-span-8 hn-card p-5 space-y-4 scroll-mt-20">
        <div class="space-y-1.5 pb-3 border-b border-[#e1ebea]">
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${prompt.level}</span>
          <h2 class="text-lg font-extrabold text-[#172b30]">${prompt.title}</h2>
          <p class="text-xs text-[#607377]">${prompt.guide}</p>
          <div class="flex flex-wrap gap-1.5 pt-1">
            <span class="text-[11px] text-[#607377]">Từ khoá gợi ý:</span>
            ${prompt.keywords.map((k) => `<span class="text-[11px] kr font-bold px-2 py-0.5 rounded-lg bg-[#f4f7f7] text-[#15535e]">${k}</span>`).join('')}
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs text-[#607377]">
            <span>Bài viết của bạn</span>
            <span><strong>${charCount}</strong> ký tự · <strong>${wordCount}</strong> từ</span>
          </div>
          <textarea id="wr-editor" rows="6" class="w-full p-3.5 text-sm sm:text-base kr leading-relaxed border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" placeholder="Viết đoạn văn tiếng Hàn tại đây...">${draftText}</textarea>
          <div class="flex flex-wrap gap-2">
            <button id="wr-grade-btn" class="hn-btn-primary px-5 py-2.5 text-sm cursor-pointer ${loading ? 'opacity-60' : ''}">
              ${loading ? 'Đang chấm bài...' : '✓ Chấm bài ngay (띄어쓰기 · Đuôi câu · Sửa lỗi)'}
            </button>
            <button id="wr-fill-sample" class="hn-btn-outline px-3.5 py-2.5 text-xs cursor-pointer">Xem bài mẫu tham khảo</button>
          </div>
        </div>

        ${result ? `
          <div class="p-4 rounded-2xl border border-[#e1ebea] bg-[#f9fbfb] space-y-3">
            <!-- Bước 1: Chấm đúng bài bạn vừa viết -->
            <div class="p-3.5 rounded-xl border ${
              result.is_correct === 'correct'
                ? 'bg-[#edf7f1] border-[#b6dfc6] text-[#1c6b45]'
                : result.is_correct === 'almost'
                  ? 'bg-[#fdf7e6] border-[#f0dfa8] text-[#7a5508]'
                  : 'bg-[#fdebf0] border-[#f3b6c6] text-[#a43d5d]'
            } space-y-1">
              <div class="flex items-center justify-between gap-2">
                <div class="font-extrabold text-sm sm:text-base">Bước 1 · ${result.verdict_title || `Điểm bài viết: ${result.score} / 100`}</div>
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/80 text-[#172b30] tabular-nums">${result.score} / 100</span>
              </div>
              ${result.verdict_detail ? `<div class="text-xs opacity-95">${result.verdict_detail}</div>` : ''}
            </div>

            ${(result.sentence_checks || []).length ? `
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-[#172b30] uppercase">Chấm chi tiết từng câu bạn viết</div>
                ${result.sentence_checks.map((sc, i) => `
                  <div class="p-2.5 rounded-xl border text-xs ${sc.ok ? 'bg-[#f7ffe0]/50 border-[#cde0a8]' : 'bg-[#fdebf0]/60 border-[#f3b6c6]'}">
                    <div class="kr font-bold text-[#172b30]">${sc.ok ? '✓' : '✗'} Câu ${i + 1}: ${sc.sentence}</div>
                    <div class="${sc.ok ? 'text-[#4c6b22]' : 'text-[#a43d5d]'} mt-0.5">${sc.feedback}</div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div class="p-3 rounded-xl bg-white border border-[#e1ebea]">
                <div class="font-bold text-[#172b30] mb-1">📏 Khoảng trắng (띄어쓰기)</div>
                <div class="text-[#607377]">${result.spacing_notes}</div>
              </div>
              <div class="p-3 rounded-xl bg-white border border-[#e1ebea]">
                <div class="font-bold text-[#172b30] mb-1">🎯 Nhất quán đuôi câu</div>
                <div class="text-[#607377]">${result.ending_consistency}</div>
              </div>
            </div>

            ${result.grammar_fixes?.length ? `
              <div class="space-y-1.5">
                ${result.grammar_fixes.map((f) => `
                  <div class="p-2.5 rounded-xl badge-rose text-xs">
                    <strong>${f.issue}</strong> → ${f.fix}
                    <div class="opacity-85 mt-0.5">${f.reason}</div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- Bước 2: Gợi ý nên viết gì / Cách viết tự nhiên hơn -->
            <div class="p-3.5 rounded-xl bg-[#edf7f1] border border-[#c7e6d4] space-y-1.5">
              <div class="text-xs font-bold text-[#1c6b45] uppercase">💡 Bước 2 · Gợi ý nên viết gì / Cách viết tự nhiên hơn</div>
              ${result.suggestion_guide ? `<div class="text-xs text-[#172b30]">${result.suggestion_guide}</div>` : ''}
              <div class="p-2.5 rounded-lg bg-white border border-[#c7e6d4] kr text-sm text-[#172b30] leading-relaxed">${result.natural_version}</div>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  elHandlers(container, ctx, prompt);
}

function elHandlers(container, ctx, prompt) {
  container.querySelectorAll('[data-wp-id]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedPromptId = b.dataset.wpId;
      draftText = '';
      result = null;
      renderWriting(container, ctx);
      ctx.scrollToWorkspace?.('writing-workspace');
    })
  );
  document.getElementById('wr-editor')?.addEventListener('input', (e) => {
    draftText = e.target.value;
  });
  document.getElementById('wr-fill-sample')?.addEventListener('click', () => {
    draftText = prompt.sampleAnswer;
    renderWriting(container, ctx);
  });
  document.getElementById('wr-grade-btn')?.addEventListener('click', async () => {
    if (draftText.trim().length < 6) return ctx.showToast('Hãy viết ít nhất 1 câu tiếng Hàn nhé.', 'error');
    loading = true;
    renderWriting(container, ctx);
    result = await gradeWritingAI(prompt, draftText);
    loading = false;
    if (result.grammar_fixes?.length) {
      store.logError({
        skill: result.error_category || '띄어쓰기',
        prompt: `Luyện viết: ${prompt.title}`,
        userAnswer: draftText.slice(0, 120),
        correctAnswer: result.natural_version.slice(0, 120),
        explanation: result.grammar_fixes[0].reason,
        source: 'Luyện viết đoạn văn'
      });
    }
    renderWriting(container, ctx);
  });
}
