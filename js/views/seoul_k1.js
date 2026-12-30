// View: Bài giảng Seoul K1 (Nhúng trực tiếp Video Record & Slide PDF từ Google Sheet + Bài tập ôn tập theo từng buổi)

import { SEOUL_K1_LECTURES, SEOUL_K1_META } from '../seoul_k1_lectures.js';
import { generateVideoSegmentDrillAI } from '../ai.js';
import { store } from '../store.js';

let selectedId = SEOUL_K1_LECTURES[0].id;
let viewMode = 'video'; // 'video' | 'slide' | 'both' (lazy-loaded for fast mobile/desktop performance)
let showReviewPanel = true;
let showSummaryPanel = false;
let reviewAnswers = {}; // { `${lecId}-${qIdx}`: pickedIdx }

const SESSION_SUMMARIES = {
  'k1-b1': {
    takeaways: [
      'Hiểu nguyên lý tạo chữ Hangeul (trời •, đất ㅡ, người ㅣ) và cách ghép khối âm tiết trái-phải / trên-dưới.',
      '10 nguyên âm cơ bản: ㅏ(a), ㅑ(ya), ㅓ(ơ), ㅕ(yơ), ㅗ(ô), ㅛ(yô), ㅜ(u), ㅠ(yu), ㅡ(ư), ㅣ(i).',
      '11 nguyên âm mở rộng: ㅐ(e), ㅔ(ê), ㅘ(oa), ㅝ(uơ), ㅚ(uê), ㅟ(uy), ㅢ(ưi)...'
    ],
    formulas: ['Nguyên âm đứng (ㅏ ㅓ ㅣ ㅐ ㅔ) ghép bên PHẢI phụ âm (가, 나).', 'Nguyên âm nằm (ㅗ ㅜ ㅡ) ghép bên DƯỚI phụ âm (고, 누).'],
    goldExamples: ['아이 (trẻ em)', '우유 (sữa)', '오이 (dưa chuột)', '여우 (con cáo)'],
    traps: 'Phân biệt rõ khẩu hình ㅓ (mở hàm dọc, không chu môi) vs ㅗ (chu tròn môi rõ).'
  },
  'k1-b2': {
    takeaways: [
      '14 phụ âm thường: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ.',
      '5 phụ âm căng: ㄲ ㄸ ㅃ ㅆ ㅉ (căng dây thanh, không bật hơi).',
      '4 phụ âm bật hơi: ㅋ(kh), ㅌ(th), ㅍ(ph), ㅊ(ch bật) — luồng hơi bật mạnh ra ngoài.'
    ],
    formulas: ['ㅇ đứng ĐẦU âm tiết là âm câm (아 = a).', 'Phụ âm thường ở đầu từ đọc nhẹ hơn một chút so với giữa từ (가다 ≈ k/g).'],
    goldExamples: ['가다 (đi) · 까다 (bóc) · 카메라 (máy ảnh)', '바지 (quần) · 빠르다 (nhanh) · 파도 (sóng)'],
    traps: 'Đừng đọc nhầm âm căng (ㄲ ㄸ ㅃ) thành âm bật hơi (ㅋ ㅌ ㅍ) — thử đặt giấy trước miệng: bật hơi giấy bay mạnh, âm căng giấy đứng yên.'
  },
  'k1-b3': {
    takeaways: [
      'Mọi phụ âm cuối (받침) dù viết khác nhau đều quy về đúng 7 âm đại diện: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ.',
      'Nhóm quy về ㄷ nhiều nhất: ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ (VD: 꽃 → [꼳], 옷 → [옫]).',
      'Làm quen phụ âm cuối kép (ㄳ, ㄵ, ㄶ, ㄺ, ㄻ, ㄼ, ㅄ) và cách tra từ điển Naver.'
    ],
    formulas: ['ㄱ/ㅋ/ㄲ → [ㄱ]', 'ㄷ/ㅌ/ㅅ/ㅆ/ㅈ/ㅊ/ㅎ → [ㄷ]', 'ㅂ/ㅍ → [ㅂ]', 'ㅇ ở cuối đọc là "ng" (방 = bang).'],
    goldExamples: ['부엌 → [부억]', '꽃 → [꼳]', '앞 → [압]', '한국 → [한국]'],
    traps: 'Phụ âm cuối tiếng Hàn là âm đóng (không bật hơi ra ngoài như tiếng Anh).'
  },
  'k1-b4': {
    takeaways: [
      'Nắm 6 quy tắc biến âm cốt lõi giúp nghe hiểu người Hàn nói tự nhiên.',
      'Nối âm (연음): Patchim gặp ㅇ nối thẳng sang làm phụ âm đầu âm sau (한국어 → [한구거]).',
      'Mũi hoá (비음화): ㄱ/ㄷ/ㅂ gặp ㄴ/ㅁ biến thành ㅇ/ㄴ/ㅁ (한국말 → [한궁말]).'
    ],
    formulas: ['Căng hoá: 학교 [학꾜], 식당 [식땅]', 'Bật hơi hoá: 좋다 [조타], 축하 [추카]', 'Vòm hoá: 같이 [가치]', 'Lỏng hoá: 연락 [열락]'],
    goldExamples: ['발음이 좋아요 → [바르미 조아요]', '밥 먹어요 → [밤 머거요]'],
    traps: 'Luôn tách biệt giữa CHÍNH TẢ khi viết (한국어) và BIẾN ÂM khi nói ([한구거]).'
  },
  'k1-b5': {
    takeaways: [
      'Từ vựng quốc gia (한국, 베트남, 미국, 일본, 중국) & nghề nghiệp (학생, 선생님, 회사원, 의사, 은행원).',
      'Giới thiệu bản thân: 저는 [Tên/Quốc tịch/Nghề] + 이에요/예요 (lịch sự) hoặc 입니다 (trang trọng).',
      'Phủ định danh từ: N + 이/가 아니에요 (Không phải là N).'
    ],
    formulas: ['Có patchim + 은 / 이에요 / 이 아니에요', 'Không patchim + 는 / 예요 / 가 아니에요'],
    goldExamples: ['안녕하세요? 저는 베트남 사람이에요.', '민수 씨는 학생이 아니에요. 회사원이에요.'],
    traps: 'Không bao giờ gắn "씨" sau tên của chính bản thân mình (저는 린이에요 ✓, 저는 린 씨예요 ✗).'
  },
  'k1-b6': {
    takeaways: [
      'Từ vựng đồ vật lớp học (책상, 의자, 칠판, 컴퓨터, 시계, 가방) & địa điểm (교실, 도서관, 화장실).',
      'Đại từ chỉ định: 이것/여기 (gần mình), 그것/거기 (gần người nghe), 저것/저기 (xa cả hai).',
      'Mô tả tồn tại: Địa điểm + 에 + N + 이/가 있어요 / 없어요.'
    ],
    formulas: ['여기는 N이에요/예요.', '책상 위에 책이 있어요. (Trên bàn có sách)'],
    goldExamples: ['이것은 무엇입니까? — 한국어 사전입니다.', '화장실이 어디에 있어요?'],
    traps: 'Đi với 있다 / 없다 luôn dùng tiểu từ chủ ngữ 이/가 và tiểu từ vị trí 에 (không dùng 에서).'
  },
  'k1-b7': {
    takeaways: [
      'Từ vựng cửa hàng, đồ ăn, trái cây & vị trí.',
      'Số thuần Hàn (하나, 둘, 셋, 넷, 다섯...) rút gọn trước danh từ đơn vị: 한, 두, 세, 네, 스무.',
      'Mẫu câu mua hàng chuẩn: N + (số lượng + đơn vị) + 주세요.'
    ],
    formulas: ['N + 주세요 (Hãy cho tôi N)', '얼마예요? (Bao nhiêu tiền?)'],
    goldExamples: ['사과 두 개 주세요.', '오렌지 주스 한 병 주세요.'],
    traps: 'Đếm số lượng đồ vật dùng số thuần Hàn (한 개, 두 개), còn nói GIÁ TIỀN dùng số Hán-Hàn (오천 원).'
  },
  'k1-b8': {
    takeaways: [
      'Động từ sinh hoạt cơ bản: 가다, 오다, 먹다, 마시다, 공부하다, 일하다, 만나다, 보다, 읽다.',
      'Cách chia đuôi lịch sự -아/어요 (nguyên âm ㅏ/ㅗ + 아요; còn lại + 어요; 하다 → 해요).',
      'Phân biệt sắc nét 에 (đích đến: 학교에 가요) vs 에서 (nơi diễn ra hành động: 도서관에서 공부해요).'
    ],
    formulas: ['Địa điểm + 에 가다/오다', 'Địa điểm + 에서 + V hành động', 'N + 을/를 + V'],
    goldExamples: ['오늘 카페에서 친구를 만나요.', '도서관에서 한국어를 공부해요.'],
    traps: 'Đừng dịch chữ "ở" luôn thành 에 — cứ có hành động (ăn, học, gặp, uống) thì bắt buộc dùng 에서!'
  },
  'k1-b9': {
    takeaways: [
      'Từ vựng nhà hàng, món ăn Hàn (비빔밥, 김치찌개, 불고기) & tính từ miêu tả (맛있다, 맵다, 짜다, 달다).',
      'Danh từ chỉ đơn vị quan trọng: 잔 (ly/cốc), 병 (chai), 그릇 (bát/tô), 인분 (phần ăn), 명 (người).',
      'Luyện gọi món, hỏi số lượng và thanh toán tự nhiên tại quán ăn Hàn.'
    ],
    formulas: ['Món ăn + Số thuần Hàn + 잔/병/그릇/인분 + 주세요'],
    goldExamples: ['아이스 아메리카노 두 잔 주세요.', '김치찌개 일인분하고 공깃밥 하나 주세요.'],
    traps: 'Lưu ý biến âm nối âm của 맛있다 → [마싣따], 맛있어요 → [마시써요].'
  },
  'k1-b10': {
    takeaways: [
      '7 thứ trong tuần: 월(T2), 화(T3), 수(T4), 목(T5), 금(T6), 토(T7), 일(CN) + 요일.',
      'Ngày tháng dùng số Hán-Hàn (1월~12월, 1일~31일). Ngoại lệ đọc đặc biệt: 6월 [유월], 10월 [시월].',
      'Thì tương lai / dự định: V + -(으)ㄹ 거예요 (Sẽ làm gì).'
    ],
    formulas: ['Mốc thời gian + 에 (토요일에, 5월 5일에)', 'Không patchim/patchim ㄹ + ㄹ 거예요 · Có patchim + 을 거예요'],
    goldExamples: ['주말에 친구와 영화를 볼 거예요.', '내일 한국어를 공부할 거예요.'],
    traps: 'Tuyệt đối KHÔNG gắn tiểu từ 에 sau 어제 (hôm qua), 오늘 (hôm nay), 내일 (ngày mai), 언제 (khi nào)!'
  }
};

function getSessionSummary(lec) {
  if (SESSION_SUMMARIES[lec.id]) return SESSION_SUMMARIES[lec.id];
  const bullets = lec.details.split('·').map((s) => s.trim()).filter(Boolean);
  return {
    takeaways: bullets.length ? bullets : [lec.title],
    formulas: [`Xem kỹ Slide PDF của ${lec.session} và ghi chú công thức chính vào vở.`],
    goldExamples: [`Áp dụng từ vựng & ngữ pháp chủ đề "${lec.title}" vào 3 câu tự đặt.`],
    traps: 'Ôn lại mục Bài tập ôn tập & Kho lỗi sai sau khi học xong để nhớ lâu.'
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
              <button id="k1-toggle-summary" class="hn-btn-primary px-3.5 py-2 text-xs cursor-pointer">
                ${showSummaryPanel ? '🙈 Ẩn tóm tắt buổi học' : '📋 Tóm tắt sau video'}
              </button>
              <button id="k1-toggle-review" class="hn-btn-soft px-3.5 py-2 text-xs cursor-pointer">
                ${showReviewPanel ? '🙈 Ẩn ôn tập nhanh' : '📝 Ôn tập nhanh'}
              </button>
              <button id="k1-open-notebook" class="hn-btn-outline px-3 py-2 text-xs cursor-pointer">📓 Ghi vào Vở</button>
              ${lec.btvnUrl ? `<a href="${lec.btvnUrl}" target="_blank" rel="noopener" class="hn-btn-outline px-3 py-2 text-xs">📎 BTVN lớp</a>` : ''}
            </div>
          </div>

          <!-- Post-Video Structured Lesson Summary & 1-Click Save to Notes Bank -->
          ${showSummaryPanel ? renderSummaryBoxHTML(lec, getSessionSummary(lec)) : ''}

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
  document.getElementById('k1-toggle-summary')?.addEventListener('click', () => {
    showSummaryPanel = !showSummaryPanel;
    renderSeoulK1(container, ctx);
  });
  document.getElementById('k1-save-summary-note')?.addEventListener('click', () => {
    const sum = getSessionSummary(lec);
    const content = [
      `📌 ${lec.session}: ${lec.title} (${lec.date})`,
      '',
      '🎯 TRỌNG TÂM CẦN NHỚ:',
      ...sum.takeaways.map((t) => `• ${t}`),
      '',
      '📐 CÔNG THỨC & QUY TẮC:',
      ...sum.formulas.map((f) => `• ${f}`),
      '',
      '💬 VÍ DỤ VÀNG:',
      ...sum.goldExamples.map((e) => `• ${e}`),
      '',
      `⚠️ LƯU Ý TRÁNH SAI: ${sum.traps}`
    ].join('\n');
    store.addNote({
      title: `Tóm tắt Seoul K1 · ${lec.session}: ${lec.title}`,
      content,
      tag: 'Tóm tắt bài giảng'
    });
    ctx.showToast(`💾 Đã lưu tóm tắt ${lec.session} vào Kho ghi chú & Vở ghi bài!`, 'success');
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

function renderSummaryBoxHTML(lec, sum) {
  return `
    <div class="p-4 rounded-2xl bg-[#f7ffe0]/85 border-2 border-[#dce8b0] space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-sage">📋 Bản tóm tắt xem lại không cần mở Video</span>
          <h3 class="font-extrabold text-sm sm:text-base text-[#172b30] mt-1">Tóm tắt nội dung chính — ${lec.session}: ${lec.title}</h3>
        </div>
        <button id="k1-save-summary-note" class="hn-btn-primary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer">
          💾 Lưu vào Kho ghi chú
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3 rounded-xl bg-white border border-[#dce8b0] space-y-1">
          <div class="font-extrabold text-[#4c6b22]">🎯 Trọng tâm cần nhớ</div>
          ${sum.takeaways.map((t) => `<div class="text-[#2b1d23]">• ${t}</div>`).join('')}
        </div>
        <div class="p-3 rounded-xl bg-white border border-[#dce8b0] space-y-1">
          <div class="font-extrabold text-[#ca6180]">📐 Công thức & Quy tắc cốt lõi</div>
          ${sum.formulas.map((f) => `<div class="kr text-[#2b1d23]">• ${f}</div>`).join('')}
        </div>
      </div>

      <div class="p-3 rounded-xl bg-white border border-[#dce8b0] text-xs space-y-1">
        <div class="font-extrabold text-[#276874]">💬 Mẫu câu & Từ vựng vàng của buổi</div>
        <div class="flex flex-wrap gap-1.5 pt-0.5">
          ${sum.goldExamples.map((ex) => `<span class="px-2.5 py-1 rounded-lg bg-[#e9f6f8] text-[#276874] kr font-semibold">${ex}</span>`).join('')}
        </div>
      </div>

      <div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#9e2c51]">
        <strong>⚠️ Lỗi hay mắc phải cần tránh:</strong> ${sum.traps}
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
