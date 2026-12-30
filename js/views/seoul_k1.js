// View: Bài giảng Seoul K1 (Nhúng trực tiếp Video Record & Slide PDF từ Google Sheet + Bài tập ôn tập theo từng buổi)

import { SEOUL_K1_LECTURES, SEOUL_K1_META } from '../seoul_k1_lectures.js';
import { store } from '../store.js';

let selectedId = SEOUL_K1_LECTURES[0].id;
let viewMode = 'video'; // 'video' | 'slide' | 'both' (lazy-loaded for fast mobile/desktop performance)
let showReviewPanel = true;
let reviewAnswers = {}; // { `${lecId}-${qIdx}`: pickedIdx }

function getReviewQuestions(lec) {
  if (lec.reviewQuiz && lec.reviewQuiz.length) return lec.reviewQuiz;
  return [
    {
      q: `Nội dung trọng tâm của ${lec.session} (${lec.title}) là gì?`,
      options: [lec.details.split('·')[0].trim(), 'Học chữ Hán cổ', 'Luyện thi viết luận 700 chữ', 'Không có nội dung trên'],
      answer: 0,
      explain: `Trọng tâm ${lec.session}: ${lec.details}`
    }
  ];
}

export function renderSeoulK1(container, ctx) {
  const lec = SEOUL_K1_LECTURES.find((x) => x.id === selectedId) || SEOUL_K1_LECTURES[0];
  const readyCount = SEOUL_K1_LECTURES.filter((x) => x.videoEmbed || x.slideEmbed).length;
  const quiz = getReviewQuestions(lec);

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left: 20-Session Roadmap List -->
      <div class="lg:col-span-4 hn-card p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[#15535e] uppercase">Khóa Tiếng Hàn K1 (Seoul)</div>
            <div class="text-[11px] text-[#607377]">Đã có Video & Slide: <strong>${readyCount}/${SEOUL_K1_LECTURES.length}</strong> buổi</div>
          </div>
          <a href="${SEOUL_K1_META.sheetUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-2.5 py-1 text-[11px]" title="Mở Google Sheet gốc">📊 Sheet gốc</a>
        </div>

        <div class="p-2.5 rounded-xl bg-[#f7ffe0]/80 border border-[#dce8b0] text-[11px] text-[#4c6b22]">
          🔄 <strong>Tự động cập nhật:</strong> Hệ thống GitHub Actions tự quét Sheet K1 mỗi ngày — khi lớp up thêm Buổi 11–20, Video & Slide tự xuất hiện tại đây!
        </div>

        <div class="space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
          ${SEOUL_K1_LECTURES.map((item) => {
            const active = item.id === lec.id;
            const hasMedia = Boolean(item.videoEmbed || item.slideEmbed);
            return `
              <button data-k1-id="${item.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
                active ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
              } ${!hasMedia ? 'opacity-70' : ''}">
                <div class="flex items-center justify-between gap-1.5">
                  <span class="text-xs font-extrabold text-[#15535e]">${item.session}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${hasMedia ? 'badge-sage' : 'badge-amber'}">
                    ${hasMedia ? '🎬 Video + Slide' : `⏳ ${item.date}`}
                  </span>
                </div>
                <div class="font-bold text-xs sm:text-sm text-[#172b30] mt-1">${item.title}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Right: Embedded Video Record + Embedded Slide + Instant Review Exercises -->
      <div class="lg:col-span-8 space-y-4">
        <div class="hn-card p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#e1ebea]">
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${lec.session} · ${lec.date}</span>
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-indigo">Giáo trình Seoul</span>
              </div>
              <h2 class="text-lg sm:text-xl font-extrabold text-[#172b30] mt-1.5">${lec.title}</h2>
              <p class="text-xs text-[#607377] mt-0.5">${lec.details}</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button id="k1-toggle-review" class="hn-btn-primary px-3.5 py-2 text-xs cursor-pointer">
                ${showReviewPanel ? '🙈 Ẩn bài tập ôn tập' : '📝 Bài tập ôn tập buổi này'}
              </button>
              <button id="k1-open-notebook" class="hn-btn-soft px-3 py-2 text-xs cursor-pointer">📓 Ghi vào Vở</button>
              ${lec.btvnUrl ? `<a href="${lec.btvnUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-3 py-2 text-xs">📎 BTVN lớp</a>` : ''}
            </div>
          </div>

          <!-- Embedded Media Mode Switcher -->
          ${(lec.videoEmbed || lec.slideEmbed) ? `
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex gap-1.5">
                <button data-k1-mode="both" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'both' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎬 Video + 📄 Slide</button>
                <button data-k1-mode="video" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'video' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎬 Chỉ Video Record</button>
                <button data-k1-mode="slide" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'slide' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">📄 Chỉ Slide PDF</button>
              </div>
              <div class="flex gap-2 text-[11px]">
                ${lec.videoUrl ? `<a href="${lec.videoUrl}" target="_blank" rel="noopener" class="text-[#15535e] font-semibold hover:underline">↗️ Mở Video Drive</a>` : ''}
                ${lec.slideUrl ? `<a href="${lec.slideUrl}" target="_blank" rel="noopener" class="text-[#15535e] font-semibold hover:underline">↗️ Mở Slide PDF</a>` : ''}
              </div>
            </div>

            <div class="space-y-4">
              ${(viewMode === 'both' || viewMode === 'video') && lec.videoEmbed ? `
                <div class="space-y-1.5">
                  <div class="text-xs font-bold text-[#15535e]">🎬 Video Record — ${lec.session}: ${lec.title}</div>
                  <div class="aspect-video rounded-2xl overflow-hidden border border-[#e1ebea] bg-black shadow-sm">
                    <iframe class="w-full h-full" loading="lazy" src="${lec.videoEmbed}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                  </div>
                </div>
              ` : ''}

              ${(viewMode === 'both' || viewMode === 'slide') && lec.slideEmbed ? `
                <div class="space-y-1.5">
                  <div class="text-xs font-bold text-[#15535e]">📄 Slide bài giảng — ${lec.session}</div>
                  <div class="h-[440px] rounded-2xl overflow-hidden border border-[#e1ebea] bg-[#fdfbf7] shadow-sm">
                    <iframe class="w-full h-full" loading="lazy" src="${lec.slideEmbed}" allow="autoplay"></iframe>
                  </div>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="p-6 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] text-center space-y-2">
              <div class="text-3xl">📅</div>
              <div class="font-bold text-sm text-[#172b30]">${lec.session} dự kiến diễn ra ngày ${lec.date}</div>
              <p class="text-xs text-[#607377]">Ngay khi giáo viên cập nhật Video Record & Slide vào Google Sheet K1, HangulNote sẽ tự động đồng bộ và hiển thị trực tiếp tại đây!</p>
            </div>
          `}
        </div>

        <!-- Instant Review Exercises for this Lecture -->
        ${showReviewPanel ? `
          <div class="hn-card p-5 space-y-4 border-2 border-[#15535e]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-sage">Ôn tập nhanh ngay sau bài giảng</span>
                <h3 class="font-extrabold text-base text-[#172b30] mt-1">📝 Bài tập ôn tập — ${lec.session}: ${lec.title}</h3>
              </div>
              <button id="k1-open-full-test" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">Mở Bài Test 3 kỹ năng →</button>
            </div>

            <div class="space-y-3">
              ${quiz.map((q, qi) => {
                const key = `${lec.id}-${qi}`;
                const picked = reviewAnswers[key];
                return `
                  <div class="p-4 rounded-xl border border-[#e1ebea] bg-[#f9fbfb] space-y-2">
                    <div class="font-bold text-sm kr text-[#172b30]">Câu ${qi + 1}: ${q.q}</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      ${q.options.map((opt, oi) => {
                        let cls = 'bg-white border-[#e1ebea]';
                        if (picked != null) {
                          if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                          else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                        }
                        return `<button data-k1-ans="${qi}:${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                      }).join('')}
                    </div>
                    ${picked != null ? `<div class="text-xs text-[#607377]">💡 ${q.explain}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-k1-id]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedId = b.dataset.k1Id;
      showReviewPanel = true; // Auto-open review exercises when clicking a lecture!
      renderSeoulK1(container, ctx);
    })
  );
  container.querySelectorAll('[data-k1-mode]').forEach((b) =>
    b.addEventListener('click', () => {
      viewMode = b.dataset.k1Mode;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-toggle-review')?.addEventListener('click', () => {
    showReviewPanel = !showReviewPanel;
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-open-notebook')?.addEventListener('click', () => ctx.toggleStudyDock?.(true));
  document.getElementById('k1-open-full-test')?.addEventListener('click', () => ctx.navigate('practice', { tab: 'lesson_test' }));
  container.querySelectorAll('[data-k1-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      const [qi, oi] = b.dataset.k1Ans.split(':').map(Number);
      const q = quiz[qi];
      reviewAnswers[`${lec.id}-${qi}`] = oi;
      if (oi !== q.answer) {
        store.logError({
          skill: 'Bài giảng Seoul K1',
          prompt: q.q,
          userAnswer: q.options[oi],
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: `${lec.session} · ${lec.title}`
        });
        ctx.showToast('Chưa đúng — đã tự lưu vào Kho lỗi sai!', 'error');
      } else {
        ctx.showToast('✓ Chính xác!', 'success');
      }
      renderSeoulK1(container, ctx);
    })
  );
}
