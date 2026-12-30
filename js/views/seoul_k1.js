// View: Bài giảng Seoul K1 (Nhúng trực tiếp Video Record & Slide PDF từ Google Sheet + Bài tập ôn tập theo từng buổi)

import { SEOUL_K1_LECTURES, SEOUL_K1_META } from '../seoul_k1_lectures.js';
import { generateVideoSegmentDrillAI } from '../ai.js';
import { store } from '../store.js';

let selectedId = SEOUL_K1_LECTURES[0].id;
let viewMode = 'video'; // 'video' | 'slide' | 'both' (lazy-loaded for fast mobile/desktop performance)
let showReviewPanel = true;
let reviewAnswers = {}; // { `${lecId}-${qIdx}`: pickedIdx }

// Video-Segment Mastery Drill state ("Luyện đoạn video này đến lúc thành thạo")
let segTimestamp = '';
let segTopic = '';
let segCount = 10;
let segDrillLoading = false;
let activeDrill = null; // { segmentTitle, questions: [], answers: {}, round: 1, mastered: false }
let masteredSegments = []; // string[]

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

        <!-- Video-Segment Mastery Drill Generator ("Ở đoạn này của video, cho tôi thật nhiều bài tập đến lúc thành thạo") -->
        <div class="hn-card p-5 space-y-4 border-2 border-[#ca6180] bg-[#fdfbf7]">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">🎯 Luyện đoạn video đến lúc THÀNH THẠO (100%)</span>
              <h3 class="font-extrabold text-base text-[#172b30] mt-1">Đang xem đoạn nào trong video thấy khó? Tạo ngay 10–15 bài tập khoan sâu!</h3>
              <p class="text-xs text-[#607377]">Nhập phút trong video + nội dung đoạn đó (hoặc bấm chọn nhanh chủ điểm bên dưới) → làm lặp lại các câu sai cho tới khi đạt <strong>100% thành thạo</strong>.</p>
            </div>
            ${masteredSegments.length ? `<span class="text-xs font-bold px-2.5 py-1 rounded-full badge-sage">🏆 Đã thành thạo: ${masteredSegments.length} đoạn</span>` : ''}
          </div>

          <!-- Quick Topic Chips from this Lecture -->
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-bold text-[#607377]">Chọn nhanh đoạn của ${lec.session}:</span>
            ${lec.details.split('·').map((ch) => ch.trim()).filter(Boolean).map((ch) => `
              <button data-seg-chip="${ch}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                segTopic === ch ? 'bg-[#ca6180] text-white' : 'bg-white border border-[#f0d7df] text-[#2b1d23] hover:bg-[#fdebf0]'
              }">${ch}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input id="seg-time" type="text" value="${segTimestamp}" placeholder="Phút (VD: 24:15)" class="sm:col-span-3 px-3 py-2 text-xs border border-[#f0d7df] rounded-xl bg-white" />
            <input id="seg-topic" type="text" value="${segTopic}" placeholder="Nội dung đoạn video (VD: cách dùng 이/가 아니에요, số đếm...)" class="sm:col-span-6 px-3 py-2 text-xs border border-[#f0d7df] rounded-xl bg-white" />
            <select id="seg-count" class="sm:col-span-3 px-2.5 py-2 text-xs font-bold border border-[#f0d7df] rounded-xl bg-white">
              <option value="5" ${segCount === 5 ? 'selected' : ''}>5 câu nhanh</option>
              <option value="10" ${segCount === 10 ? 'selected' : ''}>10 câu (Chuẩn)</option>
              <option value="15" ${segCount === 15 ? 'selected' : ''}>15 câu (Luyện sâu)</option>
            </select>
          </div>

          <button id="seg-generate-btn" class="w-full hn-btn-primary py-2.5 text-xs sm:text-sm cursor-pointer ${segDrillLoading ? 'opacity-60' : ''}">
            ${segDrillLoading ? 'Đang tạo bộ bài tập luyện thành thạo...' : `🎯 Tạo ${segCount} bài tập ôn tập cho đoạn này (Luyện đến thành thạo)`}
          </button>

          ${activeDrill ? renderMasteryDrillHTML(activeDrill) : ''}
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
      showReviewPanel = true;
      segTopic = '';
      segTimestamp = '';
      activeDrill = null;
      renderSeoulK1(container, ctx);
    })
  );
  container.querySelectorAll('[data-seg-chip]').forEach((b) =>
    b.addEventListener('click', () => {
      segTopic = b.dataset.segChip;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('seg-time')?.addEventListener('input', (e) => { segTimestamp = e.target.value; });
  document.getElementById('seg-topic')?.addEventListener('input', (e) => { segTopic = e.target.value; });
  document.getElementById('seg-count')?.addEventListener('change', (e) => { segCount = Number(e.target.value); renderSeoulK1(container, ctx); });

  const startNewDrill = async () => {
    const topic = segTopic.trim() || lec.title;
    segDrillLoading = true;
    renderSeoulK1(container, ctx);
    try {
      const res = await generateVideoSegmentDrillAI(`${lec.session}: ${lec.title}`, segTimestamp.trim(), topic, segCount);
      activeDrill = {
        segmentTitle: res.segmentTitle,
        source: res.source,
        questions: res.questions,
        answers: {},
        round: (activeDrill?.round || 0) + 1
      };
      ctx.showToast(`Đã tạo ${res.questions.length} bài tập cho đoạn "${topic}"!`, 'success');
    } catch (err) {
      ctx.showToast(err.message, 'error');
    }
    segDrillLoading = false;
    renderSeoulK1(container, ctx);
  };

  document.getElementById('seg-generate-btn')?.addEventListener('click', startNewDrill);

  container.querySelectorAll('[data-md-ans]').forEach((b) =>
    b.addEventListener('click', () => {
      if (!activeDrill) return;
      const [qi, oi] = b.dataset.mdAns.split(':').map(Number);
      if (activeDrill.answers[qi] != null) return;
      activeDrill.answers[qi] = oi;
      const q = activeDrill.questions[qi];
      if (oi !== q.answer) {
        store.logError({
          skill: `Đoạn video (${lec.session})`,
          prompt: q.q,
          userAnswer: q.options[oi],
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          source: activeDrill.segmentTitle
        });
      }
      // Check if round finished with 100%
      const total = activeDrill.questions.length;
      const answered = Object.keys(activeDrill.answers).length;
      const correct = activeDrill.questions.filter((x, i) => activeDrill.answers[i] === x.answer).length;
      if (answered === total && correct === total && !masteredSegments.includes(activeDrill.segmentTitle)) {
        masteredSegments.push(activeDrill.segmentTitle);
        ctx.showToast(`🏆 Xuất sắc! Bạn đã THÀNH THẠO 100% đoạn "${activeDrill.segmentTitle}"!`, 'success');
      }
      renderSeoulK1(container, ctx);
    })
  );

  document.getElementById('md-retry-wrong')?.addEventListener('click', () => {
    if (!activeDrill) return;
    const wrongQs = activeDrill.questions.filter((q, i) => activeDrill.answers[i] !== q.answer);
    if (!wrongQs.length) return;
    activeDrill = {
      ...activeDrill,
      questions: wrongQs,
      answers: {},
      round: activeDrill.round + 1
    };
    ctx.showToast(`Luyện lại ${wrongQs.length} câu vừa sai cho đến khi đúng 100%!`);
    renderSeoulK1(container, ctx);
  });

  document.getElementById('md-gen-more')?.addEventListener('click', startNewDrill);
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

function renderMasteryDrillHTML(drill) {
  const total = drill.questions.length;
  const answered = Object.keys(drill.answers).length;
  const correct = drill.questions.filter((q, i) => drill.answers[i] === q.answer).length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const finished = answered === total;
  const wrongCount = total - correct;

  return `
    <div class="pt-3 border-t-2 border-dashed border-[#fcb7c7] space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-xs font-extrabold text-[#ca6180]">Vòng ${drill.round} · ${drill.segmentTitle} ${drill.source === 'gemini' ? '(Gemini AI)' : '(Kho bài thông minh)'}</div>
          <div class="text-[11px] text-[#607377]">Tiến độ: ${answered}/${total} câu · Đúng <strong>${correct}/${total} (${pct}%)</strong></div>
        </div>
        ${finished ? (wrongCount === 0
          ? `<span class="px-3 py-1 rounded-full badge-sage text-xs font-extrabold">🏆 THÀNH THẠO 100%!</span>`
          : `<span class="px-3 py-1 rounded-full badge-rose text-xs font-bold">Còn ${wrongCount} câu chưa chắc</span>`
        ) : ''}
      </div>

      <!-- Mastery Progress Bar -->
      <div class="w-full h-2.5 rounded-full bg-white border border-[#f0d7df] overflow-hidden">
        <div class="h-full ${pct === 100 ? 'bg-[#4c6b22]' : 'bg-[#ca6180]'} transition-all duration-300" style="width:${pct}%"></div>
      </div>

      <div class="space-y-2.5">
        ${drill.questions.map((q, qi) => {
          const picked = drill.answers[qi];
          return `
            <div class="p-3.5 rounded-xl border border-[#e1ebea] bg-white space-y-2">
              <div class="font-bold text-sm kr text-[#172b30]">Câu ${qi + 1}: ${q.q}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                ${q.options.map((opt, oi) => {
                  let cls = 'bg-[#fdfbf7] border-[#e1ebea] hover:border-[#ca6180]';
                  if (picked != null) {
                    if (oi === q.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                    else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                  }
                  return `<button data-md-ans="${qi}:${oi}" class="p-2 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                }).join('')}
              </div>
              ${picked != null ? `<div class="text-xs text-[#607377]">💡 ${q.explain}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>

      ${finished ? `
        <div class="flex flex-wrap gap-2 pt-1">
          ${wrongCount > 0 ? `<button id="md-retry-wrong" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer">🔁 Luyện lại ngay ${wrongCount} câu vừa sai (đến khi đúng 100%)</button>` : ''}
          <button id="md-gen-more" class="hn-btn-soft px-4 py-2 text-xs cursor-pointer">⚡ Tạo thêm bộ bài tập MỚI cho đoạn này</button>
        </div>
      ` : ''}
    </div>
  `;
}
