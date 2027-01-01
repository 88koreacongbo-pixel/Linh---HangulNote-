// HangulNote — Bài tập Sách bài tập chính thức 서울대 한국어+ Workbook 1A & 1B (Đủ 16 bài + Link PDF sách gốc tích hợp sẵn)
// Nguồn: Lộ trình 20 buổi Sơ cấp 1 (Seoul Plus 1A & 1B) + SNU Korean+ Student's Book & Workbook 1A/1B

export const SEOUL_OFFICIAL_PDFS = {
  sb1a: 'https://drive.google.com/file/d/18zvVJTokxo_U_Z4JZnN7m50vRWSfphvY/preview',
  wb1a: 'https://drive.google.com/file/d/1SfKgdprDZXJ5I-uFgZgDWKCo-PcmgdMf/preview',
  sb1b: 'https://drive.google.com/file/d/1bnfb9LOErkQApMuJKJpprfrnG5ZFWRcx/preview',
  wb1b: 'https://drive.google.com/file/d/11X9FvT2kbAjzr0DJJx3XQwhdm_6V6efP/preview'
};

export const SEOUL_WORKBOOK_EXERCISES = {
  // ==================== SEOUL PLUS 1A (BÀI 1–8) ====================
  'seoul-1a-1': {
    unitLabel: 'Unit 1 · 인사 (Chào hỏi)',
    subLessons: ['1-1. 저는 이유진이에요', '1-2. 유진 씨는 학생이에요?'],
    wbPages: 'Workbook 1A · Trang 14–27',
    sbPdf: 'https://drive.google.com/file/d/1EIdyiqfCraYiAlbPtSuIn7uu9gBLwAk-/preview',
    wbPdf: 'https://drive.google.com/file/d/1DpYRt0ekEtLapkWXoHNFS-Labsevbi--/preview',
    wbVocabMCQ: [
      { q: 'Từ nào chỉ nghề nghiệp "Nhân viên công ty"?', options: ['학생', '회사원', '선생님', '의사'], answer: 1, explain: '회사원 (Hội xã viên) = nhân viên công ty.' },
      { q: 'Cách đọc đúng (biến âm nối âm) của "한국 사람이에요" là gì?', options: ['[한구 사라미에요]', '[한국 사라미에요]', '[한궁 사라미에요]', '[한국 사람에요]'], answer: 1, explain: '사람 + 이에요 nối patchim ㅁ sang 이 → [사라미에요].' },
      { q: 'Chọn từ khác nhóm với các từ còn lại:', options: ['한국', '베트남', '미국', '선생님'], answer: 3, explain: '선생님 là nghề nghiệp; 3 từ còn lại là tên quốc gia.' }
    ],
    workbook: [
      { type: 'fill', before: '저는 베트남 사람', after: '.', answer: '이에요', hint: '사람 có patchim ㅁ', explain: 'Danh từ có patchim + 이에요.' },
      { type: 'fill', before: '이유진 씨는 의사', after: '.', answer: '예요', hint: '의사 không có patchim', explain: 'Danh từ không patchim + 예요.' },
      { type: 'fill', before: '저는 학생', after: ' 아니에요. 회사원이에요.', answer: '이', hint: '학생 có patchim ㅇ', explain: 'N + 이/가 아니에요 → 학생이 아니에요.' },
      { type: 'fill', before: '민수 씨는 가수', after: ' 아니에요.', answer: '가', hint: '가수 không có patchim', explain: '가수 không patchim + 가 아니에요.' },
      { type: 'fill', before: '저', after: ' 한국어 선생님이에요.', answer: '는', hint: 'Tiểu từ chủ đề (không patchim)', explain: '저 không patchim + 는 → 저는.' }
    ],
    wbDialogues: [
      { a: 'A: 안녕하세요? 유진 씨는 어느 나라 사람이에요?', bBefore: 'B: 저는 한국 ', bAfter: '.', answer: '사람이에요', explain: 'Trả lời quốc tịch: [Quốc gia] + 사람이에요.' },
      { a: 'A: 민수 씨는 학생이에요?', bBefore: 'B: 아니요, 학생이 ', bAfter: '. 회사원이에요.', answer: '아니에요', explain: 'Phủ định danh từ: N + 이/가 아니에요.' }
    ],
    wbTranslate: [
      { vi: 'Tôi là người Việt Nam.', answer: '저는 베트남 사람이에요.' },
      { vi: 'Tôi không phải là học sinh.', answer: '저는 학생이 아니에요.' }
    ]
  },

  'seoul-1a-2': {
    unitLabel: 'Unit 2 · 교실과 방 (Lớp học & Phòng ở)',
    subLessons: ['2-1. 이거는 시계예요', '2-2. 이 가방은 나나 씨 가방이에요'],
    wbPages: 'Workbook 1A · Trang 28–39 (Ôn tập 1: tr.40)',
    sbPdf: 'https://drive.google.com/file/d/1H7caLijTRzNo5VXiIYqKiluiIvkIuQ1K/preview',
    wbPdf: 'https://drive.google.com/file/d/1XiZ6SYV_nzmll_nA7C8ejBmKcv4EHTZj/preview',
    wbVocabMCQ: [
      { q: 'Đồ vật nào thường có trên bàn học?', options: ['침대', '냉장고', '공책', '세탁기'], answer: 2, explain: '공책 = vở ghi chép.' },
      { q: '"저거는 뭐예요?" dùng để hỏi vật ở vị trí nào?', options: ['Gần người nói', 'Gần người nghe', 'Xa cả hai người', 'Trong túi người nói'], answer: 2, explain: '저거 (저것) = cái kia, xa cả hai người.' },
      { q: 'Từ chỉ vị trí "Ở bên cạnh" trong tiếng Hàn là:', options: ['위', '아래', '앞', '옆'], answer: 3, explain: '옆 = bên cạnh (위: trên, 아래: dưới, 앞: trước).' }
    ],
    workbook: [
      { type: 'fill', before: '이거는 시계', after: '.', answer: '예요', hint: '시계 không có patchim', explain: '시계 + 예요.' },
      { type: 'fill', before: '교실에 책상', after: ' 의자가 있어요.', answer: '하고', hint: 'Liên từ "và" trong văn nói', explain: 'N1 + 하고 + N2 = N1 và N2.' },
      { type: 'fill', before: '가방이 책상 위', after: ' 있어요.', answer: '에', hint: 'Tiểu từ chỉ vị trí tồn tại', explain: 'N + 에 있어요 (ở tại vị trí nào).' },
      { type: 'fill', before: '여기는 제 방', after: '.', answer: '이에요', hint: '방 có patchim ㅇ', explain: '방 + 이에요.' }
    ],
    wbDialogues: [
      { a: 'A: 이거는 뭐예요?', bBefore: 'B: 그거는 ', bAfter: '예요. (cái đồng hồ)', answer: '시계', explain: 'Đổi 이거 (gần A) thành 그거 (gần A, xa B) khi B trả lời.' },
      { a: 'A: 교실에 컴퓨터가 있어요?', bBefore: 'B: 아니요, 컴퓨터가 ', bAfter: '.', answer: '없어요', explain: 'Phủ định của 있어요 là 없어요 (không có).' }
    ],
    wbTranslate: [
      { vi: 'Cái này là đồng hồ.', answer: '이거는 시계예요.' },
      { vi: 'Cái túi ở trên bàn.', answer: '가방이 책상 위에 있어요.' }
    ]
  },

  'seoul-1a-3': {
    unitLabel: 'Unit 3 · 일상생활 / 가게 (Sinh hoạt & Cửa hàng)',
    subLessons: ['4-1. 저는 한국어를 공부해요', '4-2. 오늘 회사에 가요'],
    wbPages: 'Workbook 1A · Trang 70–81 (Ôn tập 2: tr.82)',
    sbPdf: 'https://drive.google.com/file/d/1q1LrUTY_TFtbpupzIBgIxDKpNwnBIh1J/preview',
    wbPdf: 'https://drive.google.com/file/d/1a86RfBCFo-_biC2lcOaPhX3ZK6mYpo-M/preview',
    wbVocabMCQ: [
      { q: 'Động từ nào đi với "책을 ___" (đọc sách)?', options: ['마셔요', '읽어요', '입어요', '만나요'], answer: 1, explain: '책을 읽어요 = đọc sách.' },
      { q: 'Địa điểm nào là "Thư viện"?', options: ['도서관', '식당', '은행', '공원'], answer: 0, explain: '도서관 (Đồ thư quán) = thư viện.' },
      { q: 'Khi diễn tả hành động XẢY RA TẠI địa điểm (ăn ở nhà hàng), dùng tiểu từ nào?', options: ['에', '에서', '은', '도'], answer: 1, explain: 'Hành động động (먹다, 공부하다, 운동하다) tại địa điểm dùng 에서.' }
    ],
    workbook: [
      { type: 'fill', before: '저는 한국어', after: ' 공부해요.', answer: '를', hint: '한국어 không patchim (tân ngữ)', explain: 'Tân ngữ không patchim + 를.' },
      { type: 'fill', before: '도서관', after: ' 책을 읽어요.', answer: '에서', hint: 'Hành động diễn ra tại thư viện', explain: 'Địa điểm + 에서 + động từ hành động.' },
      { type: 'fill', before: '오늘 친구가 회사', after: ' 가요.', answer: '에', hint: 'Đích đến của 가다', explain: 'Địa điểm + 에 + 가다/오다.' },
      { type: 'fill', before: '카페에서 커피를 ', after: '. (마시다)', answer: '마셔요', hint: 'Chia đuôi -아/어요 của 마시다', explain: '마시 + 어요 → 마셔요.' }
    ],
    wbDialogues: [
      { a: 'A: 지금 어디에 가요?', bBefore: 'B: 학교', bAfter: ' 가요.', answer: '에', explain: 'Đi đến đâu dùng 에 가요.' },
      { a: 'A: 도서관에서 뭐 해요?', bBefore: 'B: 한국어를 ', bAfter: '.', answer: '공부해요', explain: '공부하다 → 공부해요.' }
    ],
    wbTranslate: [
      { vi: 'Tôi học tiếng Hàn ở thư viện.', answer: '저는 도서관에서 한국어를 공부해요.' },
      { vi: 'Hôm nay tôi đi đến công ty.', answer: '오늘 회사에 가요.' }
    ]
  },

  'seoul-1a-4': {
    unitLabel: 'Unit 4 · 가게 (Cửa hàng & Số đếm)',
    subLessons: ['3-1. 이 빵 하나 주세요', '3-2. 집 앞에 편의점이 있어요'],
    wbPages: 'Workbook 1A · Trang 56–69',
    sbPdf: 'https://drive.google.com/file/d/13Oxw1umEEXO5iy81cixxGqI7kBRyeyHx/preview',
    wbPdf: 'https://drive.google.com/file/d/1Oef_7JyXN8IvJsNC9w1Gr6t1VrrrtSz2/preview',
    wbVocabMCQ: [
      { q: 'Khi đứng trước danh từ chỉ đơn vị (개, 병), số "하나, 둘, 셋, 넷" rút gọn thành gì?', options: ['한, 두, 세, 네', '일, 이, 삼, 사', '하, 두, 세, 네', '한, 둘, 셋, 네'], answer: 0, explain: 'Quy tắc bắt buộc: 한 개, 두 병, 세 잔, 네 명.' },
      { q: 'Đơn vị đếm "chai nước / chai nước ép" là gì?', options: ['개', '병', '명', '권'], answer: 1, explain: '병 (bình) = chai.' },
      { q: '"편의점" có nghĩa là gì?', options: ['Hiệu thuốc', 'Cửa hàng tiện lợi', 'Bưu điện', 'Rạp chiếu phim'], answer: 1, explain: '편의점 (Tiện nghi điếm) = cửa hàng tiện lợi.' }
    ],
    workbook: [
      { type: 'fill', before: '사과 ', after: ' 개 주세요. (2 quả)', answer: '두', hint: 'Rút gọn của 둘 trước 개', explain: '둘 + 개 → 두 개.' },
      { type: 'fill', before: '이 빵 하나 ', after: '. (Làm ơn cho tôi)', answer: '주세요', hint: 'Mẫu câu yêu cầu mua hàng', explain: 'N + 주세요 = Làm ơn cho tôi N.' },
      { type: 'fill', before: '집 앞', after: ' 편의점이 있어요.', answer: '에', hint: 'Chỉ vị trí phía trước nhà', explain: '집 앞에 = ở phía trước nhà.' },
      { type: 'fill', before: '우유 ', after: ' 병하고 빵 한 개 주세요. (3 chai)', answer: '세', hint: 'Rút gọn của 셋 trước 병', explain: '셋 + 병 → 세 병.' }
    ],
    wbDialogues: [
      { a: 'A: 어서 오세요. 뭐 드릴까요?', bBefore: 'B: 오렌지 주스 한 병 ', bAfter: '.', answer: '주세요', explain: 'Gọi/mua đồ dùng N + 주세요.' },
      { a: 'A: 집 근처에 약국이 있어요?', bBefore: 'B: 네, 은행 옆에 약국이 ', bAfter: '.', answer: '있어요', explain: 'Khẳng định có: 있어요.' }
    ],
    wbTranslate: [
      { vi: 'Làm ơn cho tôi 1 cái bánh mì này.', answer: '이 빵 하나 주세요.' },
      { vi: 'Trước nhà có cửa hàng tiện lợi.', answer: '집 앞에 편의점이 있어요.' }
    ]
  },

  'seoul-1a-5': {
    unitLabel: 'Unit 5 · 날짜와 요일 (Ngày tháng, Thứ & Kế hoạch)',
    subLessons: ['6-1. 토요일에 친구를 만나요', '6-2. 친구들하고 밥을 먹을 거예요'],
    wbPages: 'Workbook 1A · Trang 112–123 (Ôn tập 3: tr.124)',
    sbPdf: 'https://drive.google.com/file/d/12uii6pmUS3t5Bf2ni6POy9rvGIfXcSlB/preview',
    wbPdf: 'https://drive.google.com/file/d/1AqdzHTYGnNX2nh-T8csfVEuYr7PykcWj/preview',
    wbVocabMCQ: [
      { q: 'Cách viết ĐÚNG của "Tháng 6" và "Tháng 10" trong tiếng Hàn là:', options: ['육월 / 십월', '유월 / 시월', '여섯월 / 열월', '유월 / 십월'], answer: 1, explain: 'Ngoại lệ bắt buộc: 6월 = 유월, 10월 = 시월 (bỏ patchim ㄱ và ㅂ).' },
      { q: 'Từ chỉ thời gian nào KHÔNG gắn tiểu từ "에"?', options: ['토요일', '주말', '내일', '오전 9시'], answer: 2, explain: '오늘, 내일, 어제, 모레, 지금 không gắn 에.' },
      { q: '"수요일" là thứ mấy trong tuần?', options: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5'], answer: 2, explain: '월(2) 화(3) 수(4) 목(5) 금(6) 토(7) 일(CN).' }
    ],
    workbook: [
      { type: 'fill', before: '토요일', after: ' 친구를 만나요.', answer: '에', hint: 'Tiểu từ chỉ thời gian', explain: 'Thứ trong tuần + 에.' },
      { type: 'fill', before: '내일 친구들하고 밥을 ', after: '. (먹다 · tương lai)', answer: '먹을 거예요', hint: '먹다 có patchim + 을 거예요', explain: 'V + (으)ㄹ 거예요 → 먹을 거예요.' },
      { type: 'fill', before: '주말에 영화를 ', after: '. (보다 · tương lai)', answer: '볼 거예요', hint: '보다 không patchim + ㄹ 거예요', explain: '보다 → 볼 거예요.' },
      { type: 'fill', before: '어제 도서관에서 공부', after: '. (하다 · quá khứ)', answer: '했어요', hint: 'Thì quá khứ của 하다', explain: '하다 → 했어요.' }
    ],
    wbDialogues: [
      { a: 'A: 이번 주말에 뭐 할 거예요?', bBefore: 'B: 집에서 푹 ', bAfter: '. (쉬다)', answer: '쉴 거예요', explain: '쉬다 (không patchim) + ㄹ 거예요 → 쉴 거예요.' },
      { a: 'A: 생일이 몇 월 며칠이에요?', bBefore: 'B: 6월 10일', bAfter: '.', answer: '이에요', explain: '일 có patchim → 이에요.' }
    ],
    wbTranslate: [
      { vi: 'Thứ bảy tôi gặp bạn.', answer: '토요일에 친구를 만나요.' },
      { vi: 'Tôi sẽ ăn cơm cùng các bạn.', answer: '친구들하고 밥을 먹을 거예요.' }
    ]
  },

  'seoul-1a-6': {
    unitLabel: 'Unit 6 · 식당 (Nhà hàng & Giá cả)',
    subLessons: ['5-1. 비빔밥하고 불고기가 맛있어요', '5-2. 주스 세 병에 오천 원이에요'],
    wbPages: 'Workbook 1A · Trang 98–111',
    sbPdf: 'https://drive.google.com/file/d/1NZi99mcNT2cnPiJjl5YCmGVScB9tK3oz/preview',
    wbPdf: 'https://drive.google.com/file/d/1yTWdsvndvFzXFxsp-YO4RyhcoCzInZ-s/preview',
    wbVocabMCQ: [
      { q: 'Đơn vị đếm "suất ăn" (như thịt nướng 불고기) là gì?', options: ['그릇', '인분', '잔', '병'], answer: 1, explain: '인분 (Nhân phần) = suất ăn (đi với số Hán-Hàn: 일/이/삼 인분).' },
      { q: 'Tính từ "맵다" (cay) khi chia đuôi -아/어요 thành gì?', options: ['맵아요', '맵어요', '매워요', '매와요'], answer: 2, explain: 'Bất quy tắc ㅂ: 맵다 → 매 + 우 + 어요 → 매워요.' },
      { q: 'Giá tiền "5.000 won" đọc đúng là:', options: ['오백 원', '오천 원', '오만 원', '다섯천 원'], answer: 1, explain: 'Giá tiền luôn dùng số Hán-Hàn: 오천 원 (5.000 won).' }
    ],
    workbook: [
      { type: 'fill', before: '비빔밥', after: ' 불고기가 맛있어요.', answer: '하고', hint: 'Liên từ "và"', explain: 'N1 + 하고 + N2.' },
      { type: 'fill', before: '김치찌개가 조금 ', after: '. (맵다)', answer: '매워요', hint: 'Bất quy tắc ㅂ của 맵다', explain: '맵다 → 매워요.' },
      { type: 'fill', before: '주스 세 병에 오천 원', after: '.', answer: '이에요', hint: '원 có patchim ㄴ', explain: '오천 원 + 이에요.' },
      { type: 'fill', before: '불고기는 맛있', after: ' 조금 비싸요.', answer: '지만', hint: 'Liên từ "nhưng"', explain: 'A/V + 지만 = nhưng.' }
    ],
    wbDialogues: [
      { a: 'A: 이 커피 한 잔에 얼마예요?', bBefore: 'B: 사천 원', bAfter: '.', answer: '이에요', explain: 'Trả lời giá tiền: [Số tiền] + 원이에요.' },
      { a: 'A: 김치찌개가 어때요?', bBefore: 'B: 조금 맵지만 아주 ', bAfter: '.', answer: '맛있어요', explain: '맛있다 → 맛있어요.' }
    ],
    wbTranslate: [
      { vi: 'Cơm trộn và thịt bò nướng rất ngon.', answer: '비빔밥하고 불고기가 맛있어요.' },
      { vi: 'Ba chai nước ép giá 5.000 won.', answer: '주스 세 병에 오천 원이에요.' }
    ]
  },

  'seoul-1a-7': {
    unitLabel: 'Unit 7 · 시간 & 날씨 (Thời gian, Quá khứ & Thời tiết)',
    subLessons: ['7-1. 보통 몇 시에 일어나요?', '7-2. 어제 한강공원에 갔어요'],
    wbPages: 'Workbook 1A · Trang 140–153',
    sbPdf: 'https://drive.google.com/file/d/1jsmHPa5W_E1GOqDfAjQHJ-XVQBDFrqcf/preview',
    wbPdf: 'https://drive.google.com/file/d/1vUb3CbrrACBGI1gxWTfA7ntXgBDov8hi/preview',
    wbVocabMCQ: [
      { q: 'Cách đọc giờ + phút "8 giờ 30 phút" chuẩn nhất là:', options: ['팔 시 삼십 분', '여덟 시 삼십 분', '여덟 시 서른 분', '팔 시 서른 분'], answer: 1, explain: 'Giờ dùng số Thuần Hàn (여덟 시), phút dùng số Hán-Hàn (삼십 분 / 반).' },
      { q: 'Bất quy tắc ㅂ: "춥다" (lạnh) chia đuôi -아/어요 thành:', options: ['춥어요', '추워요', '추와요', '춥아요'], answer: 1, explain: '춥다 → 추 + 우 + 어요 → 추워요.' },
      { q: '"Từ 9 giờ đến 6 giờ" nói là:', options: ['아홉 시에서 여섯 시까지', '아홉 시부터 여섯 시까지', '아홉 시하고 여섯 시', '아홉 시에 여섯 시'], answer: 1, explain: 'Thời gian dùng 부터 ~ 까지 (không dùng 에서 ~ 까지).' }
    ],
    workbook: [
      { type: 'fill', before: '보통 아침 7시', after: ' 일어나요.', answer: '에', hint: 'Tiểu từ chỉ mốc thời gian', explain: 'Giờ + 에.' },
      { type: 'fill', before: '어제 한강공원에 ', after: '. (가다 · quá khứ)', answer: '갔어요', hint: 'Quá khứ của 가다', explain: '가 + 았어요 → 갔어요.' },
      { type: 'fill', before: '여름에는 날씨가 아주 ', after: '. (덥다)', answer: '더워요', hint: 'Bất quy tắc ㅂ của 덥다', explain: '덥다 → 더워요.' },
      { type: 'fill', before: '오전 9시', after: ' 오후 6시까지 일해요.', answer: '부터', hint: '"Từ..." cho thời gian', explain: 'Thời gian bắt đầu + 부터.' }
    ],
    wbDialogues: [
      { a: 'A: 어제 저녁에 뭐 했어요?', bBefore: 'B: 집에서 한국 드라마를 ', bAfter: '. (보다)', answer: '봤어요', explain: '보다 + 았어요 → 봤어요.' },
      { a: 'A: 오늘 날씨가 어때요?', bBefore: 'B: 비가 오고 조금 ', bAfter: '. (춥다)', answer: '추워요', explain: '춥다 → 추워요.' }
    ],
    wbTranslate: [
      { vi: 'Hôm qua tôi đã đi công viên sông Hàn.', answer: '어제 한강공원에 갔어요.' },
      { vi: 'Thường bạn thức dậy lúc mấy giờ?', answer: '보통 몇 시에 일어나요?' }
    ]
  },

  'seoul-1a-8': {
    unitLabel: 'Unit 8 · 날씨 & 주말 (Thời tiết & Đề nghị cuối tuần)',
    subLessons: ['8-1. 오늘 날씨가 어때요?', '8-2. 토요일에는 비가 오고 조금 추워요'],
    wbPages: 'Workbook 1A · Trang 154–179 (Ôn tập 4: tr.166)',
    sbPdf: 'https://drive.google.com/file/d/1ij9DeSrukmjFNuZPbjZS1ZcgVtHGFWkF/preview',
    wbPdf: 'https://drive.google.com/file/d/1ObdZAUMDdiAWutWvWNpwjYXPzPLeufTs/preview',
    wbVocabMCQ: [
      { q: 'Mẫu câu rủ rê, đề nghị nhẹ nhàng "Chúng mình cùng xem phim nhé?" là:', options: ['영화 봤어요?', '영화 볼까요?', '영화 봐요.', '영화 보고 싶어요.'], answer: 1, explain: 'V + (으)ㄹ까요? = Chúng ta cùng làm V nhé?' },
      { q: 'Mùa nào là "Mùa thu" trong tiếng Hàn?', options: ['봄', '여름', '가을', '겨울'], answer: 2, explain: '봄(xuân) - 여름(hè) - 가을(thu) - 겨울(đông).' },
      { q: 'Đáp lại lời rủ "우리 같이 커피 마실까요?" thật tự nhiên:', options: ['네, 좋아요! 같이 마셔요.', '아니요, 커피가 없어요.', '네, 마셨어요.', '네, 커피예요.'], answer: 0, explain: 'Đồng ý lời rủ dùng "네, 좋아요! 같이 ~아/어요."' }
    ],
    workbook: [
      { type: 'fill', before: '주말에 같이 영화 ', after: '? (보다 · rủ rê)', answer: '볼까요', hint: '보다 + ㄹ까요?', explain: 'Không patchim + ㄹ까요? → 볼까요?' },
      { type: 'fill', before: '점심에 비빔밥을 ', after: '? (먹다 · rủ rê)', answer: '먹을까요', hint: '먹다 có patchim + 을까요?', explain: 'Có patchim + 을까요? → 먹을까요?' },
      { type: 'fill', before: '토요일에는 비가 오', after: ' 조금 추워요.', answer: '고', hint: 'Liên từ liệt kê "và"', explain: 'A/V + 고 nối hai vế song song.' },
      { type: 'fill', before: '가을은 시원하', after: ' 단풍이 예뻐요.', answer: '고', hint: 'Mùa thu mát mẻ và lá đỏ đẹp', explain: '시원하다 + 고 → 시원하고.' }
    ],
    wbDialogues: [
      { a: 'A: 토요일에 같이 등산할까요?', bBefore: 'B: 네, 좋아요! 몇 시에 ', bAfter: '? (만나다)', answer: '만날까요', explain: 'Hỏi đề xuất giờ hẹn: 몇 시에 만날까요?' },
      { a: 'A: 어느 계절을 제일 좋아해요?', bBefore: 'B: 저는 가을을 제일 ', bAfter: '.', answer: '좋아해요', explain: '좋아하다 → 좋아해요.' }
    ],
    wbTranslate: [
      { vi: 'Thứ bảy trời mưa và hơi lạnh.', answer: '토요일에는 비가 오고 조금 추워요.' },
      { vi: 'Cuối tuần chúng ta cùng xem phim nhé?', answer: '주말에 같이 영화 볼까요?' }
    ]
  },

  // ==================== SEOUL PLUS 1B (BÀI 9–16) ====================
  'seoul-1b-9': {
    unitLabel: 'Unit 9 · 병원 (Bệnh viện & Sức khoẻ)',
    subLessons: ['9-1. 집에서 쉬고 싶어요', '9-2. 약을 먹고 푹 쉬세요'],
    wbPages: 'Workbook 1B · Trang 14–27',
    sbPdf: 'https://drive.google.com/file/d/1aBOMTyJ7O9GHRuyHsp_BDtFt_ro3ykLT/preview',
    wbPdf: 'https://drive.google.com/file/d/1InpG2U1mI7CMzP4iAgrkOEwmc_rZc6yd/preview',
    wbVocabMCQ: [
      { q: '"감기에 걸렸어요" có nghĩa là gì?', options: ['Bị đau bụng', 'Bị cảm cúm', 'Bị sốt', 'Bị đau đầu'], answer: 1, explain: '감기에 걸리다 = bị cảm cúm.' },
      { q: 'Bất quy tắc ㅡ: "아프다" (đau) chia đuôi -아/어요 thành:', options: ['아프어요', '아파요', '아퍼요', '아프아요'], answer: 1, explain: 'Bỏ ㅡ, nguyên âm trước là ㅏ → 아파요.' },
      { q: 'Lời khuyên "Đừng uống nước lạnh" là:', options: ['찬 물을 마시세요.', '찬 물을 마시지 마세요.', '찬 물을 마시고 싶어요.', '찬 물을 마셨어요.'], answer: 1, explain: 'V + 지 마세요 = Xin đừng làm V.' }
    ],
    workbook: [
      { type: 'fill', before: '오늘은 피곤해서 집에서 ', after: '. (쉬다 · muốn)', answer: '쉬고 싶어요', hint: 'V + 고 싶다', explain: '쉬다 + 고 싶어요 → 쉬고 싶어요.' },
      { type: 'fill', before: '약을 먹고 푹 ', after: '. (쉬다 · khuyên)', answer: '쉬세요', hint: 'V + (으)세요', explain: '쉬다 không patchim + 세요 → 쉬세요.' },
      { type: 'fill', before: '감기에 걸렸으니까 찬 물을 마시', after: '.', answer: '지 마세요', hint: 'Khuyên đừng làm gì', explain: '마시다 + 지 마세요 → 마시지 마세요.' },
      { type: 'fill', before: '어제부터 머리가 많이 ', after: '. (아프다)', answer: '아파요', hint: 'Bất quy tắc ㅡ', explain: '아프다 → 아파요.' }
    ],
    wbDialogues: [
      { a: 'A: 어디가 아프세요?', bBefore: 'B: 목이 아프고 열이 ', bAfter: '.', answer: '나요', explain: '열이 나다 = bị sốt → 열이 나요.' },
      { a: 'A: 오늘 병원에 갈 거예요?', bBefore: 'B: 네, 약을 먹고 집에서 ', bAfter: '. (muốn nghỉ)', answer: '쉬고 싶어요', explain: '쉬고 싶어요 = muốn nghỉ ngơi.' }
    ],
    wbTranslate: [
      { vi: 'Tôi muốn nghỉ ngơi ở nhà.', answer: '집에서 쉬고 싶어요.' },
      { vi: 'Hãy uống thuốc và nghỉ ngơi cho khoẻ.', answer: '약을 먹고 푹 쉬세요.' }
    ]
  },

  'seoul-1b-10': {
    unitLabel: 'Unit 10 · 한국 생활 (Cuộc sống tại Hàn Quốc)',
    subLessons: ['10-1. 저는 한국 문화를 좋아합니다', '10-2. 저는 작년 가을에 한국에 왔습니다'],
    wbPages: 'Workbook 1B · Trang 28–39 (Ôn tập 5: tr.40)',
    sbPdf: 'https://drive.google.com/file/d/1uqpcloPsHbNZpP6EEAwK1U-XiQIUXO7x/preview',
    wbPdf: 'https://drive.google.com/file/d/1nMBaiIEag5fFTDLq9d_up2uceG6FiNEF/preview',
    wbVocabMCQ: [
      { q: 'Đuôi câu trang trọng (-습니다 / -ㅂ니다) của động từ "가다" là:', options: ['가습니다', '갑니다', '가ㅂ니다', '갔어요'], answer: 1, explain: 'Không có patchim + ㅂ니다 → 갑니다.' },
      { q: 'Đuôi câu trang trọng của "먹다" là:', options: ['먹ㅂ니다', '먹습니다', '먹어요', '먹었습니다'], answer: 1, explain: 'Có patchim + 습니다 → 먹습니다.' },
      { q: '"가끔" có nghĩa là gì?', options: ['Luôn luôn', 'Thường xuyên', 'Thỉnh thoảng', 'Hiếm khi'], answer: 2, explain: '항상(luôn luôn) > 자주(thường xuyên) > 가끔(thỉnh thoảng).' }
    ],
    workbook: [
      { type: 'fill', before: '저는 한국 문화를 ', after: '. (좋아하다 · trang trọng)', answer: '좋아합니다', hint: '좋아하 + ㅂ니다', explain: 'Đuôi trang trọng: 좋아합니다.' },
      { type: 'fill', before: '저는 작년 가을에 한국에 ', after: '. (오다 · quá khứ trang trọng)', answer: '왔습니다', hint: '왔 + 습니다', explain: '오다 quá khứ trang trọng → 왔습니다.' },
      { type: 'fill', before: '한국에서 한복을 입어 본 ', after: ' 있어요.', answer: '적이', hint: 'Diễn đạt trải nghiệm đã từng', explain: 'V + (으)ㄴ 적이 있어요 = đã từng làm V.' },
      { type: 'fill', before: '매일 아침 운동을 ', after: '. (하다 · trang trọng)', answer: '합니다', hint: '하다 → 합니다', explain: '하다 + ㅂ니다 → 합니다.' }
    ],
    wbDialogues: [
      { a: 'A: 한국 음식을 자주 드십니까?', bBefore: 'B: 네, 김치찌개를 자주 ', bAfter: '. (먹다 · trang trọng)', answer: '먹습니다', explain: 'Trả lời trang trọng: 먹습니다.' },
      { a: 'A: 언제 한국에 오셨습니까?', bBefore: 'B: 작년 가을에 한국에 ', bAfter: '.', answer: '왔습니다', explain: '오다 quá khứ trang trọng → 왔습니다.' }
    ],
    wbTranslate: [
      { vi: 'Tôi thích văn hoá Hàn Quốc.', answer: '저는 한국 문화를 좋아합니다.' },
      { vi: 'Tôi đã đến Hàn Quốc vào mùa thu năm ngoái.', answer: '저는 작년 가을에 한국에 왔습니다.' }
    ]
  },

  'seoul-1b-11': {
    unitLabel: 'Unit 11 · 교통 (Giao thông & Kế hoạch)',
    subLessons: ['11-1. 방학에 부산에 가려고 해요', '11-2. 서울역에서 여기까지 10분쯤 걸립니다'],
    wbPages: 'Workbook 1B · Trang 56–69',
    sbPdf: 'https://drive.google.com/file/d/1AakZPZYAAdAu0Es1yxHy93iQnClTTL7d/preview',
    wbPdf: 'https://drive.google.com/file/d/1sb4aVg8mHhGqaOlchkK0yKA7pXlgjc1-/preview',
    wbVocabMCQ: [
      { q: 'Tiểu từ chỉ phương tiện di chuyển "bằng tàu điện ngầm" là:', options: ['지하철으로', '지하철로', '지하철에', '지하철에서'], answer: 1, explain: 'Danh từ kết thúc bằng patchim ㄹ + 로 → 지하철로!' },
      { q: 'Cấu trúc "định làm gì / dự định làm gì" là:', options: ['-(으)려고 해요', '-고 싶어요', '-(으)세요', '-지 마세요'], answer: 0, explain: 'V + (으)려고 해요 = dự định làm V.' },
      { q: 'Động từ diễn tả "mất (bao nhiêu thời gian)" là:', options: ['타요', '내려요', '걸려요', '갈아타요'], answer: 2, explain: '시간이 걸리다 = mất thời gian (걸려요 / 걸립니다).' }
    ],
    workbook: [
      { type: 'fill', before: '방학에 부산에 ', after: '. (가다 · dự định)', answer: '가려고 해요', hint: '가다 + 려고 해요', explain: 'Không patchim + 려고 해요.' },
      { type: 'fill', before: '서울역', after: ' 여기까지 10분쯤 걸립니다.', answer: '에서', hint: 'Từ địa điểm A đến B', explain: 'Địa điểm dùng 에서 ~ 까지.' },
      { type: 'fill', before: '회사에 지하철', after: ' 가요.', answer: '로', hint: '지하철 có patchim ㄹ', explain: 'Patchim ㄹ + 로 → 지하철로.' },
      { type: 'fill', before: '버스로 30분쯤 ', after: '. (걸리다)', answer: '걸려요', hint: 'Chia đuôi -아/어요 của 걸리다', explain: '걸리 + 어요 → 걸려요.' }
    ],
    wbDialogues: [
      { a: 'A: 여기에서 명동까지 얼마나 걸려요?', bBefore: 'B: 지하철로 15분쯤 ', bAfter: '.', answer: '걸려요', explain: 'Mất khoảng 15 phút: 15분쯤 걸려요.' },
      { a: 'A: 이번 방학에 뭐 할 거예요?', bBefore: 'B: 제주도에 여행을 ', bAfter: '. (가다 · dự định)', answer: '가려고 해요', explain: '가려고 해요 = định đi.' }
    ],
    wbTranslate: [
      { vi: 'Kỳ nghỉ tôi định đi Busan.', answer: '방학에 부산에 가려고 해요.' },
      { vi: 'Từ ga Seoul đến đây mất khoảng 10 phút.', answer: '서울역에서 여기까지 10분쯤 걸립니다.' }
    ]
  },

  'seoul-1b-12': {
    unitLabel: 'Unit 12 · 전화 (Điện thoại & Tin nhắn)',
    subLessons: ['12-1. 요즘 잘 지내지요?', '12-2. 약속이 있어서 못 갔어요'],
    wbPages: 'Workbook 1B · Trang 70–81 (Ôn tập 6: tr.82)',
    sbPdf: 'https://drive.google.com/file/d/1TrEsHiuys9af6sY6QsAHfdi3KvLa8FOy/preview',
    wbPdf: 'https://drive.google.com/file/d/155JnnLgoBhFNgFWsh7zUlVrx0WZgGqcS/preview',
    wbVocabMCQ: [
      { q: 'Khi gọi điện thoại, người Hàn mở lời bằng câu nào?', options: ['안녕히 가세요?', '여보세요?', '어서 오세요?', '수고하세요?'], answer: 1, explain: '여보세요? = Alo?' },
      { q: 'Cấu trúc "-아/어서" biểu thị lý do có đặc điểm gì?', options: ['Gắn được với thì quá khứ 았/었', 'KHÔNG gắn với 았/었 và không dùng đuôi mệnh lệnh', 'Chỉ dùng cho danh từ', 'Nghĩa là "nhưng"'], answer: 1, explain: 'Trước -아/어서 KHÔNG chia quá khứ (약속이 있어서 ✓, 있었어서 ✗).' },
      { q: 'Dấu gạch ngang "-" trong số điện thoại (010-1234-5678) đọc là gì?', options: ['의', '에', '하고', '와'], answer: 1, explain: 'Đọc là 에: 공일공 에 일이삼사 에 오육칠팔.' }
    ],
    workbook: [
      { type: 'fill', before: '요즘 잘 지내', after: '?', answer: '지요', hint: 'Đuôi xác nhận "...phải không?"', explain: 'A/V + 지요? = ...đúng không?' },
      { type: 'fill', before: '약속이 ', after: ' 못 갔어요. (있다 · vì)', answer: '있어서', hint: '있다 + 어서 (không chia quá khứ)', explain: '약속이 있어서 = vì có hẹn.' },
      { type: 'fill', before: '이따가 다시 전화', after: '. (하다 · hứa sẽ làm)', answer: '할게요', hint: 'V + (으)ㄹ게요', explain: '전화하다 + ㄹ게요 → 전화할게요.' },
      { type: 'fill', before: '배가 아파서 학교에 ', after: ' 갔어요. (không thể)', answer: '못', hint: 'Phó từ phủ định khả năng', explain: '못 + V = không thể làm V.' }
    ],
    wbDialogues: [
      { a: 'A: 여보세요? 거기 민수 씨 댁이지요?', bBefore: 'B: 네, 맞습니다. 실례지만 누구', bAfter: '?', answer: '세요', explain: 'Hỏi lịch sự "Ai đấy ạ?": 누구세요?' },
      { a: 'A: 어제 모임에 왜 못 왔어요?', bBefore: 'B: 감기에 걸', bAfter: ' 못 갔어요.', answer: '려서', explain: '걸리다 + 어서 → 걸려서 (vì bị cảm).' }
    ],
    wbTranslate: [
      { vi: 'Dạo này bạn vẫn khoẻ chứ?', answer: '요즘 잘 지내지요?' },
      { vi: 'Vì có hẹn nên tôi đã không thể đi.', answer: '약속이 있어서 못 갔어요.' }
    ]
  },

  'seoul-1b-13': {
    unitLabel: 'Unit 13 · 옷과 외모 (Trang phục & Ngoại hình)',
    subLessons: ['13-1. 싸고 예쁜 옷이 많아요', '13-2. 긴 바지를 자주 입어요'],
    wbPages: 'Workbook 1B · Trang 98–111',
    sbPdf: 'https://drive.google.com/file/d/1qweD2CBQjRxHnRl8F6PraVQ6cbMuH0x3/preview',
    wbPdf: 'https://drive.google.com/file/d/1j_rkmpbSUGjh2kXiM6msZtnRWjUa9oUJ/preview',
    wbVocabMCQ: [
      { q: 'Động từ nào dùng cho "đi giày / đi tất" (신발, 양말)?', options: ['입다', '신다', '쓰다', '끼다'], answer: 1, explain: '입다(quần áo), 신다(giày/tất), 쓰다(mũ/kính), 매다(cà vạt/ba lô).' },
      { q: 'Định ngữ của tính từ "길다" (dài — bất quy tắc ㄹ) trước danh từ 바지 là:', options: ['길은 바지', '긴 바지', '길는 바지', '길 바지'], answer: 1, explain: 'Bất quy tắc ㄹ: bỏ ㄹ rồi gắn ㄴ → 긴 바지.' },
      { q: 'Định ngữ của "예쁘다" trước 옷 là:', options: ['예쁜 옷', '예쁘는 옷', '예뻐 옷', '예쁠 옷'], answer: 0, explain: 'Tính từ không patchim + ㄴ → 예쁜 옷.' }
    ],
    workbook: [
      { type: 'fill', before: '싸고 ', after: ' 옷이 많아요. (예쁘다 · định ngữ)', answer: '예쁜', hint: 'Tính từ + (으)ㄴ + N', explain: '예쁘다 + ㄴ → 예쁜.' },
      { type: 'fill', before: '저는 ', after: ' 바지를 자주 입어요. (길다 · định ngữ)', answer: '긴', hint: 'Bất quy tắc ㄹ của 길다', explain: '길다 → 긴.' },
      { type: 'fill', before: '지금 안경을 ', after: ' 사람이 민수 씨예요. (쓰다 · định ngữ động từ)', answer: '쓰는', hint: 'Động từ hiện tại + 는', explain: 'V + 는 + N → 쓰는 사람.' },
      { type: 'fill', before: '하얀 운동화를 ', after: '. (신다)', answer: '신어요', hint: 'Đi giày dùng 신다', explain: '신다 → 신어요.' }
    ],
    wbDialogues: [
      { a: 'A: 어떤 옷을 좋아해요?', bBefore: 'B: 편하고 ', bAfter: ' 옷을 좋아해요. (예쁘다)', answer: '예쁜', explain: 'Định ngữ tính từ: 예쁜 옷.' },
      { a: 'A: 민수 씨가 어느 분이에요?', bBefore: 'B: 저기 모자를 ', bAfter: ' 분이 민수 씨예요. (쓰다 · đang đội)', answer: '쓰고 있는', explain: 'Đang mặc/đội: -고 있는 + N.' }
    ],
    wbTranslate: [
      { vi: 'Có nhiều quần áo rẻ và đẹp.', answer: '싸고 예쁜 옷이 많아요.' },
      { vi: 'Tôi thường mặc quần dài.', answer: '긴 바지를 자주 입어요.' }
    ]
  },

  'seoul-1b-14': {
    unitLabel: 'Unit 14 · 초대와 약속 (Lời mời & Cuộc hẹn)',
    subLessons: ['14-1. 우리 집에 축구 보러 오세요', '14-2. 주스를 마시면서 기다리고 있어요'],
    wbPages: 'Workbook 1B · Trang 112–123 (Ôn tập 7: tr.124)',
    sbPdf: 'https://drive.google.com/file/d/1h2zwRx93wtPqSwkQ8TfB2zvhCkb0P2M-/preview',
    wbPdf: 'https://drive.google.com/file/d/14pwBc94nq3t2JTmaNrd31QzRQxaa3xB4/preview',
    wbVocabMCQ: [
      { q: 'Mẫu câu "đến nhà tôi để xem bóng đá" dùng cấu trúc mục đích nào?', options: ['-(으)러 오세요', '-(으)면서 오세요', '-(으)면 오세요', '-고 싶어요'], answer: 0, explain: 'V + (으)러 가다/오다 = đi/đến để làm V.' },
      { q: 'Mẫu câu diễn đạt hai hành động làm CÙNG LÚC (vừa uống nước ép vừa đợi) là:', options: ['-(으)면서', '-(으)려고', '-아/어서', '-지만'], answer: 0, explain: 'V1 + (으)면서 + V2 = vừa V1 vừa V2.' },
      { q: 'Quà tặng tân gia (집들이) truyền thống mang ý nghĩa "mọi việc suôn sẻ" ở Hàn là:', options: ['휴지 (giấy vệ sinh) & 세제 (bột giặt)', '신발 (giày)', '우산 (ô)', '시계 (đồng hồ)'], answer: 0, explain: 'Giấy cuộn mở ra suôn sẻ, bột giặt nổi bọt tượng trưng cho tài lộc.' }
    ],
    workbook: [
      { type: 'fill', before: '우리 집에 축구 ', after: ' 오세요. (보다 · để xem)', answer: '보러', hint: 'V + (으)러 오다', explain: '보다 không patchim + 러 → 보러.' },
      { type: 'fill', before: '주스를 마시', after: ' 기다리고 있어요.', answer: '면서', hint: 'Vừa uống vừa đợi', explain: '마시다 không patchim + 면서.' },
      { type: 'fill', before: '음악을 ', after: ' 공부해요. (듣다 · vừa nghe vừa học)', answer: '들으면서', hint: 'Bất quy tắc ㄷ: 듣다 → 들으면서', explain: '듣다 đổi ㄷ thành ㄹ + 으면서 → 들으면서.' },
      { type: 'fill', before: '시간이 있', after: ' 집들이에 꼭 오세요.', answer: '으면', hint: 'Điều kiện "nếu có thời gian"', explain: '있다 có patchim + 으면 → 있으면.' }
    ],
    wbDialogues: [
      { a: 'A: 토요일에 뭐 해요?', bBefore: 'B: 친구 집에 집들이하', bAfter: ' 가요.', answer: '러', explain: '집들이하다 + 러 가요.' },
      { a: 'A: 지금 어디에서 뭐 하고 있어요?', bBefore: 'B: 카페에서 커피를 마시', bAfter: ' 친구를 기다려요.', answer: '면서', explain: '마시면서 = vừa uống vừa...' }
    ],
    wbTranslate: [
      { vi: 'Hãy đến nhà tôi xem bóng đá nhé.', answer: '우리 집에 축구 보러 오세요.' },
      { vi: 'Tôi đang vừa uống nước ép vừa đợi.', answer: '주스를 마시면서 기다리고 있어요.' }
    ]
  },

  'seoul-1b-15': {
    unitLabel: 'Unit 15 · 가족 (Gia đình & Kính ngữ)',
    subLessons: ['15-1. 아버지는 산에 자주 가세요', '15-2. 부모님이 한국에 오실 거예요'],
    wbPages: 'Workbook 1B · Trang 140–153',
    sbPdf: 'https://drive.google.com/file/d/1KLHcMRbRIzBYXUvCV8DZe__OV4MJMtAR/preview',
    wbPdf: 'https://drive.google.com/file/d/1BcHVN5patoEG5MdJs1hARuO2A3-lKNr5/preview',
    wbVocabMCQ: [
      { q: 'Kính ngữ của động từ "먹다" (ăn) và "자다" (ngủ) là:', options: ['먹으세요 / 자세요', '드세요 / 주무세요', '계세요 / 말씀하세요', '보세요 / 가세요'], answer: 1, explain: 'Kính ngữ đặc biệt: 먹다→드시다(드세요), 자다→주무시다(주무세요), 있다→계시다(계세요).' },
      { q: 'Kính ngữ của danh từ "나이" (tuổi) và "이름" (tên) là:', options: ['연세 / 성함', '댁 / 진지', '생신 / 말씀', '분 / 께서'], answer: 0, explain: '나이→연세, 이름→성함, 집→댁, 생일→생신.' },
      { q: 'Tiểu từ chủ ngữ kính ngữ thay cho "이/가" là:', options: ['께서', '에게', '부터', '처럼'], answer: 0, explain: '할아버지께서 = Ông (kính ngữ chủ ngữ).' }
    ],
    workbook: [
      { type: 'fill', before: '아버지는 산에 자주 ', after: '. (가다 · kính ngữ)', answer: '가세요', hint: '가다 + 세요', explain: '가시다 → 가세요.' },
      { type: 'fill', before: '부모님이 다음 달에 한국에 ', after: '. (오다 · tương lai kính ngữ)', answer: '오실 거예요', hint: '오시 + ㄹ 거예요', explain: '오시다 + ㄹ 거예요 → 오실 거예요.' },
      { type: 'fill', before: '할머니께서 거실에 ', after: '. (있다 · kính ngữ)', answer: '계세요', hint: 'Kính ngữ của 있다', explain: '있다 → 계시다 → 계세요.' },
      { type: 'fill', before: '어머니께서 아침을 ', after: '. (먹다 · kính ngữ)', answer: '드세요', hint: 'Kính ngữ của 먹다', explain: '먹다 → 드시다 → 드세요.' }
    ],
    wbDialogues: [
      { a: 'A: 할아버지께서는 연세가 어떻게 되세요?', bBefore: 'B: 올해 일흔 살이', bAfter: '.', answer: '세요', explain: 'Kính ngữ của 이에요 là (이)세요.' },
      { a: 'A: 아버지는 지금 어디에 계세요?', bBefore: 'B: 방에서 ', bAfter: '. (자다 · kính ngữ)', answer: '주무세요', explain: '자다 → 주무세요.' }
    ],
    wbTranslate: [
      { vi: 'Bố tôi thường xuyên đi leo núi.', answer: '아버지는 산에 자주 가세요.' },
      { vi: 'Bố mẹ tôi sẽ đến Hàn Quốc.', answer: '부모님이 한국에 오실 거예요.' }
    ]
  },

  'seoul-1b-16': {
    unitLabel: 'Unit 16 · 여행 (Du lịch Hàn Quốc)',
    subLessons: ['16-1. 여기에서 사진을 좀 찍어 주세요', '16-2. 시간이 있으면 여기에 꼭 가 보세요'],
    wbPages: 'Workbook 1B · Trang 154–179 (Ôn tập 8: tr.166)',
    sbPdf: 'https://drive.google.com/file/d/1aFdupK73mC2FgNbSS8liwzE_5C1ceCaM/preview',
    wbPdf: 'https://drive.google.com/file/d/1PRWtyjB5ZU0NONn7zGs7-E99s86nPtuz/preview',
    wbVocabMCQ: [
      { q: 'Mẫu câu nhờ vả lịch sự "Làm ơn chụp giúp tôi bức ảnh ở đây" là:', options: ['사진을 찍어 보세요.', '사진을 찍어 주세요.', '사진을 찍고 싶어요.', '사진을 찍지 마세요.'], answer: 1, explain: 'V + 아/어 주세요 = Xin hãy làm V giúp tôi.' },
      { q: 'Mẫu câu khuyên trải nghiệm thử "Hãy nhất định thử đi đến đây nhé" là:', options: ['여기에 꼭 가 보세요.', '여기에 꼭 가 주세요.', '여기에 가지 마세요.', '여기에 갔어요.'], answer: 0, explain: 'V + 아/어 보세요 = Hãy thử làm V xem.' },
      { q: 'Hòn đảo du lịch nổi tiếng nhất phía nam Hàn Quốc là:', options: ['제주도', '경주', '강릉', '전주'], answer: 0, explain: '제주도 (Đảo Jeju).' }
    ],
    workbook: [
      { type: 'fill', before: '여기에서 사진을 좀 ', after: '. (찍다 · nhờ chụp giúp)', answer: '찍어 주세요', hint: '찍다 + 어 주세요', explain: 'V + 아/어 주세요 → 찍어 주세요.' },
      { type: 'fill', before: '시간이 있으면 제주도에 꼭 ', after: '. (가다 · thử đi)', answer: '가 보세요', hint: '가다 + 아 보세요', explain: '가 + 아 보세요 → 가 보세요.' },
      { type: 'fill', before: '이 한국 음식을 한 번 ', after: '. (먹다 · thử ăn)', answer: '먹어 보세요', hint: '먹다 + 어 보세요', explain: '먹어 보세요 = hãy ăn thử xem.' },
      { type: 'fill', before: '창문을 좀 ', after: '. (열다 · nhờ mở giúp)', answer: '열어 주세요', hint: '열다 + 어 주세요', explain: '열어 주세요 = làm ơn mở giúp.' }
    ],
    wbDialogues: [
      { a: 'A: 실례지만 여기에서 사진 좀 찍어 주시겠어요?', bBefore: 'B: 네, 좋아요! 하나, 둘, 셋! 찍', bAfter: '.', answer: '을게요', explain: 'Đáp lời sẽ làm: 찍을게요 (tôi chụp đây).' },
      { a: 'A: 한국에서 어디가 제일 좋아요?', bBefore: 'B: 제주도가 아주 아름다워요. 꼭 가 ', bAfter: '.', answer: '보세요', explain: 'Gợi ý đi thử: 꼭 가 보세요.' }
    ],
    wbTranslate: [
      { vi: 'Làm ơn chụp giúp tôi bức ảnh ở đây.', answer: '여기에서 사진을 좀 찍어 주세요.' },
      { vi: 'Nếu có thời gian hãy nhất định đến đây thử nhé.', answer: '시간이 있으면 여기에 꼭 가 보세요.' }
    ]
  }
};
