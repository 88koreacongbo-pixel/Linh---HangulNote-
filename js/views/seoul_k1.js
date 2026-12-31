// View: Bài giảng Seoul K1 (Nhúng trực tiếp Video Record & Slide PDF từ Google Sheet + Bài tập ôn tập theo từng buổi)

import { SEOUL_K1_LECTURES, SEOUL_K1_META } from '../seoul_k1_lectures.js';
import { SEOUL_K1_DEEP_DATA } from '../seoul_k1_summary.js';
import { generateVideoSegmentDrillAI, speakKorean, startKoreanRecognition, gradeSentenceAI } from '../ai.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML, renderGrammarAndVocabAnalysisHTML } from '../reading_analyzer.js';
import { store } from '../store.js';

const VUONUOM_COURSE_URL = 'https://vuonuomkhupho.com/learn/66';

let selectedId = SEOUL_K1_LECTURES[0].id;
let viewMode = 'vuonuom_slide'; // 'vuonuom_slide' | 'vuonuom' | 'video' | 'slide' | 'both'
let pinVideoTop = false; // Sticky video on top for mobile while scrolling Slide/Notebook
let videoSize = 'md'; // 'sm' (170px) | 'md' (240px / compact) | 'lg' (full 16:9)
let showInlineNotebook = true; // Inline Notebook right inside Seoul K1!
let k1ActiveNoteId = null;
let showReviewPanel = true;
let showSummaryPanel = true;
let reviewAnswers = {};
let reviewTab = 'quiz'; // 'quiz' | 'reading' | 'writing'
let readShowVi = false;
let readPicked = {};
let readSpeechEval = null;
let k1MicActive = false;
let k1MicHandle = null;
let writeTransVal = '';
let writeTransChecked = false;
let writeFreeVal = '';
let writeFreeEval = null;
let writeFreeLoading = false;
let personalSummaryNotes = {}; // { [lecId]: string }
let sessionLocalVideo = {}; // { [lecId]: blobUrl }

function esc(s) {
  return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toEmbedVideoUrl(raw) {
  const s = (raw || '').trim();
  if (!s) return '';
  try {
    const u = new URL(s.startsWith('http') ? s : `https://${s}`);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      let vid = u.searchParams.get('v') || (host === 'youtu.be' ? u.pathname.slice(1).split('/')[0] : '');
      if (!vid) {
        const m = u.pathname.match(/\/(?:shorts|live|embed)\/([A-Za-z0-9_-]{11})/);
        if (m) vid = m[1];
      }
      if (vid) return `https://www.youtube-nocookie.com/embed/${vid}?rel=0`;
    }
    if (host.includes('drive.google.com')) {
      const m = u.pathname.match(/\/d\/([A-Za-z0-9_-]+)/);
      if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
    }
    return s;
  } catch {
    return s;
  }
}

function getSessionDeep(lec) {
  if (SEOUL_K1_DEEP_DATA[lec.id]) return SEOUL_K1_DEEP_DATA[lec.id];
  const bullets = lec.details.split('·').map((s) => s.trim()).filter(Boolean);
  return {
    summary: {
      takeaways: bullets.length ? bullets : [lec.title],
      formulas: [`Ghi chú công thức chính từ Slide PDF ${lec.session}.`],
      teacherNotes: [`Ghi lại các lưu ý đặc biệt cô giáo nhấn mạnh khi xem video ${lec.session}.`],
      goldExamples: [`Luyện nói 3 câu mẫu thuộc chủ đề "${lec.title}".`],
      traps: 'Chú ý tiểu từ, biến âm và khoảng trắng (띄어쓰기) khi luyện viết.'
    },
    reading: {
      kr: '저는 매일 한국어를 열심히 공부합니다. 수업이 끝난 후에 꼭 복습합니다.',
      vi: 'Mỗi ngày tôi chăm chỉ học tiếng Hàn. Sau khi tan học tôi nhất định ôn tập lại.',
      q: '이 사람은 수업이 끝난 후에 무엇을 합니까?',
      options: ['복습합니다.', '여행을 갑니다.', '영화를 봅니다.', '잠을 잡니다.'],
      answer: 0,
      explain: '"수업이 끝난 후에 꼭 복습합니다." (Nhất định ôn tập sau giờ học).'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Mỗi ngày tôi đều học tiếng Hàn."',
      expectedKr: '저는 매일 한국어를 공부해요.',
      promptFree: `Tự viết 2 câu tiếng Hàn vận dụng kiến thức của ${lec.session}: ${lec.title}.`
    }
  };
}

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
  const deep = getSessionDeep(lec);
  const readyCount = SEOUL_K1_LECTURES.filter((x) => x.videoEmbed || x.slideEmbed).length;
  const quiz = getReviewQuestions(lec);
  const customMap = store.state.settings.seoulCustomVideos || {};
  const customRawUrl = customMap[lec.id] || '';
  const customEmbed = customRawUrl ? toEmbedVideoUrl(customRawUrl) : '';
  const localBlob = sessionLocalVideo[lec.id] || '';
  const allNotes = store.state.notes || [];
  if (!k1ActiveNoteId || !allNotes.some((n) => n.id === k1ActiveNoteId)) {
    k1ActiveNoteId = allNotes[0]?.id || null;
  }
  const activeNote = allNotes.find((n) => n.id === k1ActiveNoteId);

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left: 20-Session Roadmap List -->
      <div class="lg:col-span-4 hn-card p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[#15535e] uppercase">Khóa Tiếng Hàn K1 (Seoul)</div>
            <div class="text-[11px] text-[#607377]">Đã có dữ liệu: <strong>${readyCount}/${SEOUL_K1_LECTURES.length}</strong> buổi</div>
          </div>
          <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="hn-btn-primary px-2.5 py-1 text-[11px]" title="Mở khoá học trên Vườn Ươm Khu Phố">🎓 Vườn Ươm</a>
        </div>

        <div class="p-2.5 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-[11px] text-[#165363] space-y-1">
          <div class="font-bold">🎓 Nguồn video chính thức: Vườn Ươm Khu Phố (Khóa 66)</div>
          <div>Hỗ trợ xem <strong>Vườn Ươm + Slide PDF + Vở ghi</strong> ngay trong cùng 1 màn hình, kèm nút <strong>📌 Ghim video</strong> tiện học trên điện thoại!</div>
        </div>

        <div class="space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
          ${SEOUL_K1_LECTURES.map((item) => {
            const active = item.id === lec.id;
            const hasMedia = Boolean(item.videoEmbed || item.slideEmbed || customMap[item.id]);
            return `
              <button data-k1-id="${item.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
                active ? 'bg-[#e7f2f3] border-[#15535e] shadow-xs' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
              } ${!hasMedia ? 'opacity-75' : ''}">
                <div class="flex items-center justify-between gap-1.5">
                  <span class="text-xs font-extrabold text-[#15535e]">${item.session}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${hasMedia ? 'badge-sage' : 'badge-amber'}">
                    ${customMap[item.id] ? '✓ Video riêng' : hasMedia ? '🎬 Video + Slide' : `⏳ ${item.date}`}
                  </span>
                </div>
                <div class="font-bold text-xs sm:text-sm text-[#172b30] mt-1">${item.title}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Right: Embedded Video Record + Vườn Ươm Portal + Slide + Inline Notebook + Instant Review Exercises -->
      <div id="k1-workspace" class="lg:col-span-8 space-y-4 scroll-mt-20">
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
              <button id="k1-toggle-inline-nb" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${showInlineNotebook ? 'bg-[#15535e] text-white' : 'hn-btn-soft'}">
                📓 ${showInlineNotebook ? 'Đang hiện Vở ghi' : 'Mở Vở ghi ngay dưới'}
              </button>
              <button id="k1-toggle-summary" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">
                ${showSummaryPanel ? '🙈 Ẩn tóm tắt' : '📋 Tóm tắt buổi học'}
              </button>
              <button id="k1-toggle-review" class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">
                ${showReviewPanel ? '🙈 Ẩn ôn tập' : '📝 Ôn tập 3 kỹ năng'}
              </button>
              ${lec.btvnUrl ? `<a href="${lec.btvnUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-3 py-1.5 text-xs">📎 BTVN</a>` : ''}
            </div>
          </div>

          <!-- Media Source Mode Switcher -->
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              <button data-k1-mode="vuonuom_slide" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'vuonuom_slide' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎓 Vườn Ươm + 📄 Slide</button>
              <button data-k1-mode="vuonuom" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'vuonuom' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎓 Chỉ Vườn Ươm</button>
              <button data-k1-mode="both" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'both' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🎬 Video riêng + 📄 Slide</button>
              <button data-k1-mode="slide" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${viewMode === 'slide' ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">📄 Chỉ Slide</button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
              <div class="inline-flex items-center rounded-lg border border-[#e1ebea] bg-white overflow-hidden">
                ${[
                  { id: 'sm', label: 'Nhỏ' },
                  { id: 'md', label: 'Vừa' },
                  { id: 'lg', label: 'To' }
                ].map((sz) => `
                  <button data-k1-vsize="${sz.id}" class="px-2 py-1 font-bold cursor-pointer ${videoSize === sz.id ? 'bg-[#15535e] text-white' : 'text-[#607377] hover:bg-[#f6f4f0]'}">${sz.label}</button>
                `).join('')}
              </div>
              <button id="k1-pin-video" class="px-2.5 py-1 rounded-lg font-bold cursor-pointer ${pinVideoTop ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}" title="Ghim khung video trên cùng khi cuộn xem Slide hoặc ghi Vở trên điện thoại">
                📌 ${pinVideoTop ? 'Đang ghim' : 'Ghim Video'}
              </button>
              <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="text-[#15535e] font-bold hover:underline">↗️ Vườn Ươm</a>
            </div>
          </div>

          <div class="space-y-4">
            ${(viewMode === 'vuonuom' || viewMode === 'vuonuom_slide') ? `
              <div class="${pinVideoTop ? 'sticky top-2 z-20 shadow-lg' : ''} p-3 rounded-2xl bg-white border border-[#e1ebea] space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-xs font-extrabold text-[#15535e]">🎓 Vườn Ươm Khu Phố — Khóa 66</div>
                  <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="hn-btn-primary px-3 py-1 text-[11px] shrink-0">↗️ Mở tab ngoài (Đăng nhập Google)</a>
                </div>
                <div class="${videoSize === 'sm' ? 'h-[175px]' : videoSize === 'md' ? 'h-[250px] sm:h-[310px]' : 'aspect-video'} rounded-xl overflow-hidden border border-[#e1ebea] bg-black transition-all">
                  <iframe class="w-full h-full" src="${VUONUOM_COURSE_URL}" title="Vườn Ươm Khu Phố - Khóa 66" allow="autoplay; fullscreen" allowfullscreen></iframe>
                </div>
              </div>
            ` : ''}

            ${(viewMode === 'both' || viewMode === 'video') ? (
              localBlob ? `
                <div class="${pinVideoTop ? 'sticky top-2 z-20 bg-white p-2 rounded-2xl shadow-lg border border-[#e1ebea]' : ''} space-y-1.5">
                  <div class="text-xs font-bold text-[#15535e]">🎬 Video từ máy — ${lec.session}: ${lec.title}</div>
                  <div class="${videoSize === 'sm' ? 'h-[175px]' : videoSize === 'md' ? 'h-[250px] sm:h-[310px]' : 'aspect-video'} rounded-xl overflow-hidden border border-[#e1ebea] bg-black shadow-sm transition-all">
                    <video src="${localBlob}" controls class="w-full h-full"></video>
                  </div>
                </div>
              ` : (customEmbed || lec.videoEmbed) ? `
                <div class="${pinVideoTop ? 'sticky top-2 z-20 bg-white p-2 rounded-2xl shadow-lg border border-[#e1ebea]' : ''} space-y-1.5">
                  <div class="text-xs font-bold text-[#15535e]">🎬 Video — ${lec.session}: ${lec.title} ${customEmbed ? '(Link riêng)' : '(Drive)'}</div>
                  <div class="${videoSize === 'sm' ? 'h-[175px]' : videoSize === 'md' ? 'h-[250px] sm:h-[310px]' : 'aspect-video'} rounded-xl overflow-hidden border border-[#e1ebea] bg-black shadow-sm transition-all">
                    <iframe class="w-full h-full" loading="lazy" src="${customEmbed || lec.videoEmbed}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                  </div>
                </div>
              ` : `
                <div class="p-4 rounded-2xl bg-[#f4f7f7] border border-[#e1ebea] text-center space-y-2">
                  <div class="font-bold text-sm text-[#172b30]">${lec.session} chưa có link video trực tiếp</div>
                  <a href="${VUONUOM_COURSE_URL}" target="_blank" rel="noopener" class="inline-block hn-btn-primary px-4 py-2 text-xs">🎓 Xem trên Vườn Ươm Khu Phố (Khóa 66)</a>
                </div>
              `
            ) : ''}

            ${(viewMode === 'vuonuom_slide' || viewMode === 'both' || viewMode === 'slide') && lec.slideEmbed ? `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <div class="text-xs font-bold text-[#15535e]">📄 Slide bài giảng — ${lec.session}</div>
                  ${lec.slideUrl ? `<a href="${lec.slideUrl}" target="_blank" rel="noopener" class="text-[11px] text-[#607377] font-semibold hover:underline">↗️ Mở Slide toàn màn hình</a>` : ''}
                </div>
                <div class="h-[380px] sm:h-[440px] rounded-2xl overflow-hidden border border-[#e1ebea] bg-[#fdfbf7] shadow-sm">
                  <iframe class="w-full h-full" loading="lazy" src="${lec.slideEmbed}" allow="autoplay"></iframe>
                </div>
              </div>
            ` : ''}

            <!-- Inline Notebook right under Video & Slide (Shows all saved pages!) -->
            ${showInlineNotebook ? `
              <div class="p-4 rounded-2xl bg-[#fbfaf8] border-2 border-[#e9bcc8] space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="text-xs font-extrabold text-[#15535e]">📓 Vở ghi bài ngay trong buổi học (Tự lưu & Đồng bộ)</div>
                    <div class="text-[11px] text-[#607377]">Chọn 1 trong ${allNotes.length} trang vở đã lưu bên dưới hoặc tạo trang mới cho ${lec.session}.</div>
                  </div>
                  <div class="flex gap-1.5">
                    <button id="k1-nb-new-session" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">+ Trang ${lec.session}</button>
                    <button id="k1-open-notebook" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">⬓ Mở vở nổi</button>
                  </div>
                </div>

                <!-- Saved Notebook Pages Pills -->
                <div class="space-y-1">
                  <div class="text-[11px] font-bold text-[#607377]">📚 Các trang vở đã lưu (${allNotes.length}):</div>
                  <div class="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    ${allNotes.map((n) => `
                      <button data-k1-pick-note="${n.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition border ${
                        n.id === k1ActiveNoteId ? 'bg-[#15535e] text-white border-[#15535e]' : 'bg-white text-[#172b30] border-[#e1ebea] hover:bg-[#f9edf1]'
                      }">📄 ${esc(n.title)}</button>
                    `).join('')}
                  </div>
                </div>

                ${activeNote ? `
                  <div class="space-y-2">
                    <div class="flex gap-1.5">
                      <input id="k1-nb-title" type="text" value="${esc(activeNote.title)}" class="flex-1 px-3 py-1.5 text-xs font-bold border border-[#e1ebea] rounded-xl bg-white" />
                      <button id="k1-nb-kb" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">⌨️ Phím Hàn</button>
                      <button id="k1-nb-save" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">💾 Lưu vở</button>
                    </div>
                    <textarea id="k1-nb-body" rows="6" placeholder="Ghi bài giảng ${lec.session} tại đây..." class="w-full p-3 text-sm kr border border-[#e1ebea] rounded-xl focus:outline-none focus:border-[#15535e]" style="background-color:#ffffff; background-image: repeating-linear-gradient(transparent, transparent 27px, #efe6e1 28px); line-height: 28px;">${esc(activeNote.content)}</textarea>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <!-- Custom Video / MP4 Override for this Session -->
            <details class="rounded-xl border border-[#e1ebea] bg-[#fdfbf7] text-xs">
              <summary class="px-3 py-2 font-semibold text-[#607377] cursor-pointer select-none">🔗 Gắn link video riêng (YouTube không công khai / Drive mở / File MP4 tải sẵn trên điện thoại) cho ${lec.session}</summary>
              <div class="p-3 pt-2 border-t border-[#e1ebea] flex flex-wrap items-center gap-2">
                <input id="k1-custom-vid-url" type="text" value="${customRawUrl}" placeholder="Dán link video (YouTube, Drive mới, MP4...) cho ${lec.session}..." class="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-[#e1ebea] rounded-xl bg-white" />
                <button id="k1-save-custom-vid" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">Lưu video</button>
                <label class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">
                  📁 Chọn MP4 trên máy
                  <input id="k1-local-vid" type="file" accept="video/*" class="hidden" />
                </label>
              </div>
            </details>
          </div>

          <!-- Post-Video Structured Lesson Summary & 1-Click Save to Notes Bank -->
          ${showSummaryPanel ? renderSummaryBoxHTML(lec, deep.summary, personalSummaryNotes[lec.id] || '') : ''}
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

        <!-- Complete 3-Part Review Suite (Trắc nghiệm + Luyện Đọc + Luyện Viết) -->
        ${showReviewPanel ? `
          <div class="hn-card p-5 space-y-4 border-2 border-[#15535e]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-sage">Ôn tập đủ 3 kỹ năng ngay sau bài giảng</span>
                <h3 class="font-extrabold text-base text-[#172b30] mt-1">📝 Bài tập ôn tập — ${lec.session}: ${lec.title}</h3>
              </div>
              <div class="flex gap-1.5">
                <button id="k1-rev-kb" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">⌨️ Phím Hàn</button>
                <button id="k1-open-full-test" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">Test đầy đủ →</button>
              </div>
            </div>

            <!-- 3 Skill Tabs: Trắc nghiệm | Luyện Đọc | Luyện Viết -->
            <div class="grid grid-cols-3 gap-2">
              ${[
                { id: 'quiz', label: '1. Trắc nghiệm' },
                { id: 'reading', label: '2. Luyện Đọc (읽기)' },
                { id: 'writing', label: '3. Luyện Viết (쓰기)' }
              ].map((t) => `
                <button data-k1-rtab="${t.id}" class="py-2 px-2 rounded-xl text-xs font-bold cursor-pointer ${
                  reviewTab === t.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
                }">${t.label}</button>
              `).join('')}
            </div>

            ${reviewTab === 'quiz' ? `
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
            ` : reviewTab === 'reading' ? `
              <div class="space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-bold text-[#15535e]">📖 Đoạn đọc ôn tập ${lec.session} (Chạm từ để tra)</span>
                  <div class="flex gap-1.5">
                    <button id="k1-read-play" class="hn-btn-soft px-3 py-1 text-xs cursor-pointer">🔊 Nghe đọc mẫu</button>
                    <button id="k1-read-mic" class="px-3 py-1 rounded-xl text-xs font-bold cursor-pointer ${k1MicActive ? 'bg-[#a83d5d] text-white recording-pulse' : 'hn-btn-primary'}">${k1MicActive ? '⏹ Dừng thu' : '🎤 Đọc cả đoạn & Chấm điểm'}</button>
                    <button id="k1-read-vi" class="hn-btn-outline px-2.5 py-1 text-xs cursor-pointer">${readShowVi ? '🙈 Ẩn dịch' : '🇻🇳 Dịch Việt'}</button>
                  </div>
                </div>
                <div class="p-4 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] space-y-1.5">
                  <div class="kr text-base font-bold text-[#172b30] whitespace-pre-line leading-relaxed">${makeInteractiveKorean(deep.reading.kr)}</div>
                  <div class="kr text-xs text-[#15535e]">[${analyzePhonetics(deep.reading.kr.replace(/\n/g, ' ')).phonetic}]</div>
                  ${readShowVi ? `<div class="text-xs text-[#607377] pt-1 border-t border-[#e1ebea]">🇻🇳 ${deep.reading.vi}</div>` : ''}
                </div>
                ${k1MicActive ? `<div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a83d5d] font-semibold">🎙️ Đang nghe bạn đọc... <span id="k1-live-interim" class="kr text-[#2b1d23]">(Đọc rõ rồi bấm ⏹ Dừng thu)</span></div>` : ''}
                ${readSpeechEval ? renderSpeechEvalCardHTML(readSpeechEval, { compact: false }) : ''}
                ${renderGrammarAndVocabAnalysisHTML(deep.reading.kr)}
                <div class="p-4 rounded-xl border border-[#e1ebea] bg-white space-y-2">
                  <div class="font-bold text-sm kr text-[#172b30]">Câu hỏi đọc hiểu: ${deep.reading.q}</div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${deep.reading.options.map((opt, oi) => {
                      const picked = readPicked[lec.id];
                      let cls = 'bg-[#f9fbfb] border-[#e1ebea]';
                      if (picked != null) {
                        if (oi === deep.reading.answer) cls = 'bg-[#f7ffe0] border-[#4c6b22] text-[#4c6b22] font-bold';
                        else if (oi === picked) cls = 'bg-[#fde8ee] border-[#a83d5d] text-[#a83d5d]';
                      }
                      return `<button data-k1-rans="${oi}" class="p-2.5 rounded-xl border text-left text-xs sm:text-sm kr cursor-pointer ${cls}">${opt}</button>`;
                    }).join('')}
                  </div>
                  ${readPicked[lec.id] != null ? `<div class="text-xs text-[#607377]">💡 ${deep.reading.explain}</div>` : ''}
                </div>
              </div>
            ` : `
              <div class="space-y-4">
                <!-- Writing Exercise 1: Translate Vi -> Kr -->
                <div class="p-4 rounded-xl border border-[#e1ebea] bg-[#fdfbf7] space-y-2">
                  <div class="text-xs font-extrabold text-[#15535e] uppercase">Bài viết 1: Dịch Việt → Hàn</div>
                  <div class="text-sm font-bold text-[#172b30]">${deep.writing.translateVi}</div>
                  <input id="k1-w-trans" type="text" value="${writeTransVal}" placeholder="Gõ câu tiếng Hàn (dùng ⌨️ Phím Hàn)..." class="w-full px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl bg-white" />
                  <div class="flex items-center gap-2">
                    <button id="k1-w-check" class="hn-btn-soft px-3.5 py-1.5 text-xs cursor-pointer">Kiểm tra đáp án</button>
                    ${writeTransChecked ? `<span class="text-xs font-bold ${writeTransVal.trim().replace(/\s+/g,' ') === deep.writing.expectedKr ? 'text-[#4c6b22]' : 'text-[#a83d5d]'}">Đáp án chuẩn: <strong class="kr">${deep.writing.expectedKr}</strong></span>` : ''}
                  </div>
                </div>

                <!-- Writing Exercise 2: Free sentence graded by AI -->
                <div class="p-4 rounded-xl border border-[#e1ebea] bg-white space-y-2">
                  <div class="text-xs font-extrabold text-[#15535e] uppercase">Bài viết 2: Tự viết câu vận dụng (AI chấm điểm & sửa tự nhiên)</div>
                  <div class="text-xs text-[#607377]">${deep.writing.promptFree}</div>
                  <textarea id="k1-w-free" rows="3" placeholder="Viết câu tiếng Hàn của bạn tại đây..." class="w-full p-3 text-sm kr border border-[#e1ebea] rounded-xl">${writeFreeVal}</textarea>
                  <button id="k1-w-grade" class="hn-btn-primary px-4 py-2 text-xs cursor-pointer ${writeFreeLoading ? 'opacity-60' : ''}">
                    ${writeFreeLoading ? 'AI đang chấm bài viết...' : '✨ Chấm câu viết & Sửa tự nhiên như người Hàn'}
                  </button>
                  ${writeFreeEval ? `
                    <div class="p-3 rounded-xl bg-[#f7ffe0]/80 border border-[#dce8b0] text-xs space-y-1">
                      <div class="font-extrabold text-[#4c6b22]">Điểm: ${writeFreeEval.score}/100</div>
                      <div>${writeFreeEval.comment || ''}</div>
                      <div class="kr font-bold text-[#172b30]">Gợi ý tự nhiên: ${writeFreeEval.natural_version}</div>
                    </div>
                  ` : ''}
                </div>
              </div>
            `}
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
      readSpeechEval = null;
      renderSeoulK1(container, ctx);
      ctx.scrollToWorkspace?.('k1-workspace');
    })
  );
  document.getElementById('k1-toggle-inline-nb')?.addEventListener('click', () => {
    showInlineNotebook = !showInlineNotebook;
    renderSeoulK1(container, ctx);
  });
  container.querySelectorAll('[data-k1-vsize]').forEach((b) =>
    b.addEventListener('click', () => {
      videoSize = b.dataset.k1Vsize;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-pin-video')?.addEventListener('click', () => {
    pinVideoTop = !pinVideoTop;
    ctx.showToast(pinVideoTop ? '📌 Đã ghim khung Video trên cùng — bạn có thể cuộn xem Slide & ghi Vở bên dưới!' : 'Đã bỏ ghim khung Video.');
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-nb-new-session')?.addEventListener('click', () => {
    store.addNote({
      title: `Seoul K1 · ${lec.session}: ${lec.title}`,
      content: `• Từ mới:\n• Ngữ pháp:\n• Ví dụ:\n`,
      tag: 'Vở ghi Seoul K1'
    });
    k1ActiveNoteId = store.state.notes[0].id;
    ctx.showToast(`Đã tạo trang vở mới cho ${lec.session}!`, 'success');
    renderSeoulK1(container, ctx);
  });
  const saveK1InlineNote = (silent = false) => {
    const n = store.state.notes.find((x) => x.id === k1ActiveNoteId);
    if (!n) return;
    const tEl = document.getElementById('k1-nb-title');
    const bEl = document.getElementById('k1-nb-body');
    if (tEl) n.title = tEl.value.trim() || n.title;
    if (bEl) n.content = bEl.value;
    store.save();
    if (!silent) ctx.showToast('💾 Đã lưu trang vở!', 'success');
  };
  container.querySelectorAll('[data-k1-pick-note]').forEach((b) =>
    b.addEventListener('click', () => {
      saveK1InlineNote(true);
      k1ActiveNoteId = b.dataset.k1PickNote;
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-nb-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));
  document.getElementById('k1-nb-save')?.addEventListener('click', () => {
    saveK1InlineNote(false);
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-nb-body')?.addEventListener('blur', () => saveK1InlineNote(true));
  document.getElementById('k1-save-custom-vid')?.addEventListener('click', () => {
    const val = document.getElementById('k1-custom-vid-url')?.value.trim() || '';
    const map = { ...(store.state.settings.seoulCustomVideos || {}) };
    if (val) map[lec.id] = val;
    else delete map[lec.id];
    store.updateSettings({ seoulCustomVideos: map });
    viewMode = 'video';
    ctx.showToast(val ? `Đã lưu link video riêng cho ${lec.session}!` : `Đã xoá link video riêng của ${lec.session}.`, 'success');
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-local-vid')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    sessionLocalVideo[lec.id] = URL.createObjectURL(file);
    viewMode = 'video';
    ctx.showToast(`Đã tải video "${file.name}" cho ${lec.session}!`, 'success');
    renderSeoulK1(container, ctx);
  });
  container.querySelectorAll('[data-speak-word]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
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
  document.getElementById('k1-toggle-summary')?.addEventListener('click', () => {
    showSummaryPanel = !showSummaryPanel;
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-personal-note')?.addEventListener('input', (e) => {
    personalSummaryNotes[lec.id] = e.target.value;
  });
  document.getElementById('k1-save-summary-note')?.addEventListener('click', () => {
    const sum = deep.summary;
    const extra = (personalSummaryNotes[lec.id] || '').trim();
    const content = [
      `📌 ${lec.session}: ${lec.title} (${lec.date})`,
      '',
      '🎯 TRỌNG TÂM CẦN NHỚ:',
      ...sum.takeaways.map((t) => `• ${t}`),
      '',
      '📐 CÔNG THỨC & QUY TẮC:',
      ...sum.formulas.map((f) => `• ${f}`),
      '',
      '👩‍🏫 ĐIỂM CHÚ Ý CÔ GIÁO NHẤN MẠNH:',
      ...(sum.teacherNotes || []).map((n) => `• ${n}`),
      '',
      '💬 VÍ DỤ VÀNG:',
      ...sum.goldExamples.map((e) => `• ${e}`),
      '',
      `⚠️ LƯU Ý TRÁNH SAI: ${sum.traps}`,
      ...(extra ? ['', '✍️ GHI CHÚ RIÊNG CỦA BẠN:', extra] : [])
    ].join('\n');
    store.addNote({
      title: `Tóm tắt Seoul K1 · ${lec.session}: ${lec.title}`,
      content,
      tag: 'Tóm tắt bài giảng'
    });
    ctx.showToast(`💾 Đã lưu trọn bộ tóm tắt ${lec.session} vào Kho ghi chú & Vở ghi bài!`, 'success');
  });
  container.querySelectorAll('[data-k1-ex-spk]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.k1ExSpk.replace(/\(.*?\)|\[.*?\]/g, ''), 0.88))
  );
  container.querySelectorAll('[data-k1-rtab]').forEach((b) =>
    b.addEventListener('click', () => { reviewTab = b.dataset.k1Rtab; renderSeoulK1(container, ctx); })
  );
  document.getElementById('k1-rev-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));
  document.getElementById('k1-read-play')?.addEventListener('click', () => speakKorean(deep.reading.kr, 0.88));
  document.getElementById('k1-read-vi')?.addEventListener('click', () => { readShowVi = !readShowVi; renderSeoulK1(container, ctx); });
  document.getElementById('k1-read-mic')?.addEventListener('click', () => {
    if (k1MicActive) {
      k1MicHandle?.stop();
      k1MicActive = false;
      return;
    }
    k1MicActive = true;
    renderSeoulK1(container, ctx);
    let capturedUrl = null;
    k1MicHandle = startKoreanRecognition({
      continuous: true,
      onInterim: (txt) => {
        const el = document.getElementById('k1-live-interim');
        if (el) el.textContent = `"${txt}"`;
      },
      onAudioReady: (url) => { capturedUrl = url; },
      onResult: (t, url) => {
        readSpeechEval = evaluateReadingSpeech(deep.reading.kr.replace(/\n/g, ' '), t, url || capturedUrl);
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: (url) => {
        if (url && !readSpeechEval) readSpeechEval = evaluateReadingSpeech(deep.reading.kr.replace(/\n/g, ' '), '', url);
        k1MicActive = false;
        k1MicHandle = null;
        renderSeoulK1(container, ctx);
      }
    });
  });
  container.querySelectorAll('[data-k1-rans]').forEach((b) =>
    b.addEventListener('click', () => {
      readPicked[lec.id] = Number(b.dataset.k1Rans);
      renderSeoulK1(container, ctx);
    })
  );
  document.getElementById('k1-w-trans')?.addEventListener('input', (e) => { writeTransVal = e.target.value; });
  document.getElementById('k1-w-check')?.addEventListener('click', () => { writeTransChecked = true; renderSeoulK1(container, ctx); });
  document.getElementById('k1-w-free')?.addEventListener('input', (e) => { writeFreeVal = e.target.value; });
  document.getElementById('k1-w-grade')?.addEventListener('click', async () => {
    if (!writeFreeVal.trim()) return ctx.showToast('Hãy viết ít nhất 1 câu tiếng Hàn trước.', 'error');
    writeFreeLoading = true;
    renderSeoulK1(container, ctx);
    writeFreeEval = await gradeSentenceAI({ korean: '', meaning: lec.title }, writeFreeVal);
    writeFreeLoading = false;
    renderSeoulK1(container, ctx);
  });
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

function renderSummaryBoxHTML(lec, sum, personalNote = '') {
  return `
    <div class="p-4 rounded-2xl bg-[#f7ffe0]/85 border-2 border-[#dce8b0] space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-sage">📋 Tóm tắt đầy đủ + Điểm chú ý cô giáo dạy (Xem lại không cần Video)</span>
          <h3 class="font-extrabold text-sm sm:text-base text-[#172b30] mt-1">${lec.session}: ${lec.title}</h3>
        </div>
        <button id="k1-save-summary-note" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          💾 Lưu trọn bộ vào Kho ghi chú
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3 rounded-xl bg-white border border-[#dce8b0] space-y-1">
          <div class="font-extrabold text-[#4c6b22]">🎯 Trọng tâm kiến thức</div>
          ${sum.takeaways.map((t) => `<div class="text-[#2b1d23]">• ${t}</div>`).join('')}
        </div>
        <div class="p-3 rounded-xl bg-white border border-[#dce8b0] space-y-1">
          <div class="font-extrabold text-[#ca6180]">📐 Công thức & Cách chia chi tiết</div>
          ${sum.formulas.map((f) => `<div class="kr text-[#2b1d23]">• ${f}</div>`).join('')}
        </div>
      </div>

      ${sum.teacherNotes?.length ? `
        <div class="p-3.5 rounded-xl bg-[#e9f6f8] border border-[#9ed3dc] text-xs space-y-1.5">
          <div class="font-extrabold text-[#165363]">👩‍🏫 Cách dùng & Điểm chú ý cô giáo nhấn mạnh trên lớp</div>
          ${sum.teacherNotes.map((n) => `<div class="text-[#172b30] leading-relaxed">★ ${n}</div>`).join('')}
        </div>
      ` : ''}

      <div class="p-3 rounded-xl bg-white border border-[#dce8b0] text-xs space-y-1.5">
        <div class="font-extrabold text-[#276874]">💬 Mẫu câu & Từ vựng vàng (Chạm để nghe 🔊)</div>
        <div class="flex flex-wrap gap-1.5">
          ${sum.goldExamples.map((ex) => `<button data-k1-ex-spk="${ex}" class="px-2.5 py-1 rounded-lg bg-[#e9f6f8] hover:bg-[#d7eff3] text-[#276874] kr font-semibold cursor-pointer">🔊 ${ex}</button>`).join('')}
        </div>
      </div>

      <div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#9e2c51]">
        <strong>⚠️ Lỗi hay mắc phải cần tránh:</strong> ${sum.traps}
      </div>

      <div class="space-y-1">
        <label class="text-[11px] font-bold text-[#4c6b22]">✍️ Ghi chú bổ sung thêm lời cô dặn trong video (sẽ lưu kèm khi bấm Lưu):</label>
        <textarea id="k1-personal-note" rows="2" placeholder="Ghi thêm ví dụ hoặc lời cô nhắc trong video..." class="w-full p-2.5 text-xs kr border border-[#dce8b0] rounded-xl bg-white">${personalNote}</textarea>
      </div>
    </div>
  `;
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
