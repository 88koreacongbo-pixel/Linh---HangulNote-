// HangulNote — Full Shadowing Channel & Playlist Library
// Channels: 1. Easy Korean! (@easykorean-k9b) · 2. TeukiTeuki 한국어 (@teukiteuki_korean) · 3. K-Drama & Show
// Each video includes: Channel, Playlist, Difficulty (1=Dễ, 2=Trung bình, 3=Khó), Timestamped Lines, Key Vocab, Applied Grammars, and Fill-in/Rewrite Exercises!

export const SHADOWING_CHANNELS = [
  { id: 'all', name: 'Tất cả', icon: '📚' },
  { id: 'easykorean', name: 'Easy Korean!', icon: '🌱', handle: '@easykorean-k9b', url: 'https://www.youtube.com/@easykorean-k9b' },
  { id: 'teukiteuki', name: 'TeukiTeuki 한국어', icon: '📻', handle: '@teukiteuki_korean', url: 'https://www.youtube.com/@teukiteuki_korean' },
  { id: 'kdrama', name: 'K-Drama & Vlog', icon: '🎬', handle: 'K-Drama / TTMIK / SBS', url: '' }
];

export const SHADOWING_LIBRARY = [
  // =========================================================================
  // KÊNH 1: EASY KOREAN! (@easykorean-k9b) — 10 VIDEOS CHIA THEO 3 PLAYLIST
  // =========================================================================
  {
    id: 'ek-then-now',
    channelId: 'easykorean',
    playlist: 'Hội thoại Sơ cấp 1 (TOPIK I)',
    difficulty: 1,
    diffLabel: '🟢 Dễ · TOPIK I',
    title: '12 Easy Korean Conversations: My Life Then & Now (Ngày xưa & Bây giờ)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I (Khớp đủ 12 chương)',
    youtubeId: 'ORBBIb9S88s',
    backdrop: '🌱',
    cultureNote: '12 hội thoại so sánh thói quen ngày xưa (-았/었는데) và hiện tại (지금은 / 요즘은), khớp đúng 12 mốc giây trên video (0:00 → 25:12).',
    lines: [
      { start: 0, end: 137, kr: '예전에는 컵라면을 자주 먹었는데 지금은 김치찌개를 직접 끓여 먹어요.', vi: '① (0:00) Trước đây tôi hay ăn mì ly nhưng bây giờ tôi tự nấu canh kimchi ăn.' },
      { start: 137, end: 274, kr: '어렸을 때 할머니와 같이 시장에 자주 갔어요.', vi: '② (2:17) Hồi nhỏ tôi thường cùng bà đi chợ.' },
      { start: 274, end: 403, kr: '전에는 한 시간 걸렸는데 지금은 십 분밖에 안 걸려요.', vi: '③ (4:34) Trước kia mất 1 tiếng nhưng giờ chỉ mất có 10 phút thôi.' },
      { start: 403, end: 534, kr: '조용했던 골목이 지금은 예쁜 카페 거리로 바뀌었어요.', vi: '④ (6:43) Con hẻm từng yên tĩnh giờ đã biến thành phố cà phê xinh đẹp.' },
      { start: 534, end: 672, kr: '예전에는 달리기를 싫어했는데 요즘은 매일 아침 뛰어요.', vi: '⑤ (8:54) Trước đây tôi ghét chạy bộ nhưng dạo này sáng nào cũng chạy.' },
      { start: 672, end: 814, kr: '엄마, 걱정하지 마세요. 저 이제 정말 괜찮아요.', vi: '⑥ (11:12) Mẹ ơi đừng lo lắng nhé. Bây giờ con thật sự ổn rồi.' },
      { start: 814, end: 952, kr: '오랜만에 동창회에 갔는데 친구들이 많이 변했어요.', vi: '⑦ (13:34) Lâu rồi tôi mới đi họp lớp mà bạn bè thay đổi nhiều quá.' },
      { start: 952, end: 1094, kr: '전에는 달콤한 라떼를 마셨는데 요즘은 아이스 아메리카노만 마셔요.', vi: '⑧ (15:52) Trước tôi uống Latte ngọt nhưng giờ chỉ uống Americano đá thôi.' },
      { start: 1094, end: 1239, kr: '할아버지께서 처음으로 카카오톡 메시지를 보내셨어요.', vi: '⑨ (18:14) Ông tôi lần đầu tiên tự gửi tin nhắn KakaoTalk.' },
      { start: 1239, end: 1369, kr: '이 사진 속에 있는 아기가 바로 저예요.', vi: '⑩ (20:39) Em bé ở trong tấm ảnh này chính là tôi đấy.' },
      { start: 1369, end: 1512, kr: '처음 한국에 왔을 때는 메뉴판을 못 읽었어요.', vi: '⑪ (22:49) Lúc mới sang Hàn tôi đã không đọc được thực đơn.' },
      { start: 1512, end: 1650, kr: '도시락이랑 커피 주세요. 카드로요. 또 올게요!', vi: '⑫ (25:12) Cho tôi hộp cơm với cà phê. Trả bằng thẻ ạ. Tôi sẽ quay lại nữa!' }
    ],
    vocab: [
      { kr: '예전 / 전에는', vi: 'Trước đây / Ngày xưa', hanViet: '' },
      { kr: '직접 끓이다', vi: 'Tự nấu (canh/mì)', hanViet: 'Trực Tiếp' },
      { kr: '바뀌다', vi: 'Thay đổi / Biến thành', hanViet: '' },
      { kr: '동창회', vi: 'Buổi họp lớp', hanViet: 'Đồng Song Hội' },
      { kr: '도시락', vi: 'Cơm hộp', hanViet: '' },
      { kr: '메뉴판', vi: 'Thực đơn (menu)', hanViet: '' }
    ],
    grammars: [
      { title: 'V/A + -았/었는데 (Đã từng... nhưng giờ...)', desc: 'Dùng để đối chiếu trạng thái quá khứ với hiện tại một cách tự nhiên.', example: '전에는 라떼를 마셨는데 요즘은 아메리카노만 마셔요.' },
      { title: 'N + 밖에 + phủ định (Chỉ có... thôi)', desc: 'Luôn đi kèm với 안 / 없어요 ở cuối câu.', example: '지금은 십 분밖에 안 걸려요.' }
    ],
    exercises: {
      fills: [
        { before: '전에는 한 시간 걸렸', after: ' 지금은 십 분밖에 안 걸려요.', answer: '는데', hint: 'Đối chiếu quá khứ - hiện tại', explain: '걸렸다 + 는데 → 걸렸는데.' },
        { before: '지금은 십 분', after: ' 안 걸려요.', answer: '밖에', hint: 'Chỉ có 10 phút thôi', explain: 'N + 밖에 + 안/없어요.' },
        { before: '엄마, 걱정하', after: '. 저 이제 괜찮아요.', answer: '지 마세요', hint: 'Đừng lo lắng', explain: 'V + -지 마세요 (đừng làm gì).' }
      ],
      rewrites: [
        { prompt: 'Viết lại bằng tiếng Hàn: "Trước đây tôi ghét chạy bộ nhưng dạo này mỗi sáng đều chạy."', expected: ['예전에는 달리기를 싫어했는데 요즘은 매일 아침 뛰어요.', '전에는 달리기를 싫어했는데 요즘은 매일 아침 뛰어요.'], explain: '예전에는 (trước đây) ... 싫어했는데 (ghét nhưng) 요즘은 매일 아침 뛰어요.' },
        { prompt: 'Viết lại: "Cho tôi hộp cơm và cà phê. Tôi trả bằng thẻ."', expected: ['도시락이랑 커피 주세요. 카드로요.', '도시락하고 커피 주세요. 카드로 계산할게요.'], explain: '도시락이랑 커피 주세요. 카드로요.' }
      ]
    }
  },
  {
    id: 'ek-food-shop',
    channelId: 'easykorean',
    playlist: 'Hội thoại Sơ cấp 1 (TOPIK I)',
    difficulty: 1,
    diffLabel: '🟢 Dễ · TOPIK I',
    title: '15 Easy Korean Conversations: Food & Shopping (Đặt bàn, Ăn uống & Mua sắm)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I · Ăn uống & Mua sắm',
    youtubeId: 'pUztqYwLLHM',
    backdrop: '🍜',
    cultureNote: 'Các hội thoại thật khi đặt bàn nhà hàng, hỏi chỗ đỗ xe miễn phí (식사하면 무료예요), gọi đồ ăn và mua sắm.',
    lines: [
      { start: 0, end: 110, kr: '여보세요? 오늘 저녁 일곱 시 반에 예약할 수 있어요?', vi: 'Alo? Tối nay lúc 7 giờ rưỡi tôi có thể đặt bàn được không ạ?' },
      { start: 110, end: 220, kr: '네, 일곱 시 반으로 바꿀게요. 감사합니다.', vi: 'Vâng, tôi sẽ đổi sang 7 giờ rưỡi cho bạn ạ. Cảm ơn bạn.' },
      { start: 220, end: 330, kr: '그리고 주차는 돼요? — 네, 식당 앞에 주차장이 있어요.', vi: 'Và có chỗ đỗ xe không ạ? — Có ạ, có bãi đỗ xe trước nhà hàng.' },
      { start: 330, end: 440, kr: '주차는 무료예요? — 네, 식사하면 무료예요.', vi: 'Đỗ xe có miễn phí không ạ? — Vâng, nếu ăn tại quán thì miễn phí ạ.' },
      { start: 440, end: 550, kr: '와, 좋네요! 정말 감사합니다. 일곱 시 반에 만나요.', vi: 'Oa, tuyệt quá! Thật sự cảm ơn ạ. Hẹn gặp lúc 7 giờ rưỡi nhé.' }
    ],
    vocab: [
      { kr: '예약하다', vi: 'Đặt trước / Đặt bàn', hanViet: 'Dự Ước' },
      { kr: '주차장', vi: 'Bãi đỗ xe', hanViet: 'Trú Xa Trường' },
      { kr: '무료 / 유료', vi: 'Miễn phí / Có phí', hanViet: 'Vô Liệu / Hữu Liệu' },
      { kr: '바꾸다', vi: 'Đổi / Thay đổi', hanViet: '' },
      { kr: '식사하다', vi: 'Dùng bữa', hanViet: 'Thực Sự' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ 수 있어요? (Có thể... không?)', desc: 'Hỏi khả năng hoặc xin phép lịch sự.', example: '7시 반에 갈 수 있어요?' },
      { title: 'V + -(으)면 (Nếu...)', desc: 'Nêu điều kiện để có kết quả ở vế sau.', example: '식사하면 주차는 무료예요.' }
    ],
    exercises: {
      fills: [
        { before: '식사하', after: ' 주차는 무료예요.', answer: '면', hint: 'Nếu ăn tại quán', explain: '식사하다 + 면 → 식사하면.' },
        { before: '7시 반으로 바꿀', after: '. (lời hứa)', answer: '게요', hint: '-(으)ㄹ게요', explain: '바꾸다 + ㄹ게요 → 바꿀게요.' },
        { before: '식당 앞에 주차장', after: ' 있어요.', answer: '이', hint: '주차장 có patchim', explain: '주차장 + 이 있어요.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "7 giờ rưỡi tôi có thể đến được."', expected: ['7시 반에 갈 수 있어요.', '일곱 시 반에 갈 수 있어요.'], explain: '7시 반에 + 갈 수 있어요.' },
        { prompt: 'Viết lại: "Đỗ xe có miễn phí không ạ?"', expected: ['주차는 무료예요?', '주차가 무료예요?'], explain: '주차는 무료예요?' }
      ]
    }
  },
  {
    id: 'ek-must-know-12',
    channelId: 'easykorean',
    playlist: 'Hội thoại Sơ cấp 1 (TOPIK I)',
    difficulty: 1,
    diffLabel: '🟢 Dễ · TOPIK I',
    title: '12 Easy Korean Conversations You Should Know (12 Hội thoại cần biết)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I · Giao tiếp cơ bản',
    youtubeId: '5gb9qTzjc4Y',
    backdrop: '💬',
    cultureNote: '12 mẫu hội thoại nền tảng nhất cho người mới: đặt lịch, hỏi đường, gọi đồ uống, mua vé và cảm ơn.',
    lines: [
      { start: 0, end: 110, kr: '실례지만 지하철역이 어디에 있어요?', vi: 'Xin lỗi cho hỏi ga tàu điện ngầm ở đâu ạ?' },
      { start: 110, end: 220, kr: '이 길로 쭉 가면 오른쪽에 있어요.', vi: 'Cứ đi thẳng con đường này sẽ thấy ở bên phải ạ.' },
      { start: 220, end: 330, kr: '따뜻한 아메리카노 한 잔하고 치즈케이크 하나 주세요.', vi: 'Cho tôi 1 ly Americano nóng và 1 miếng bánh phô mai ạ.' },
      { start: 330, end: 440, kr: '포장해 드릴까요, 여기서 드시고 가세요?', vi: 'Tôi gói mang về cho bạn hay bạn dùng tại quán ạ?' }
    ],
    vocab: [
      { kr: '실례지만', vi: 'Xin lỗi cho tôi hỏi...', hanViet: 'Thất Lễ' },
      { kr: '쭉 가다', vi: 'Đi thẳng một mạch', hanViet: '' },
      { kr: '오른쪽 / 왼쪽', vi: 'Bên phải / Bên trái', hanViet: '' },
      { kr: '포장하다', vi: 'Gói mang về', hanViet: 'Bao Trang' }
    ],
    grammars: [
      { title: 'V + -아/어 드릴까요? (Để tôi làm giúp bạn nhé?)', desc: 'Đề nghị giúp đỡ lịch sự (kính ngữ của 주다).', example: '포장해 드릴까요?' }
    ],
    exercises: {
      fills: [
        { before: '이 길로 쭉 가', after: ' 오른쪽에 있어요.', answer: '면', hint: 'Nếu đi thẳng', explain: '가다 + 면 → 가면.' },
        { before: '포장해 ', after: '? (giúp bạn nhé)', answer: '드릴까요', hint: '-아/어 드릴까요?', explain: '포장해 드릴까요?' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Xin lỗi, ga tàu điện ngầm ở đâu ạ?"', expected: ['실례지만 지하철역이 어디에 있어요?', '실례지만 지하철역은 어디에 있어요?'], explain: '실례지만 + 지하철역이 어디에 있어요?' }
      ]
    }
  },
  {
    id: 'ek-greetings-10',
    channelId: 'easykorean',
    playlist: 'Hội thoại Sơ cấp 1 (TOPIK I)',
    difficulty: 1,
    diffLabel: '🟢 Dễ · TOPIK I',
    title: 'Greetings & Introductions | 10 Short Dialogues (Chào hỏi & Tự giới thiệu)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I · Chào hỏi & Từ vựng',
    youtubeId: 'vh9kEmXq7Ko',
    backdrop: '👋',
    cultureNote: '10 đoạn chào hỏi kèm phần phân tích từ vựng thật ở cuối mỗi hội thoại: 자원봉사, 참여하다, 이름표, 교수, 운영하다.',
    lines: [
      { start: 0, end: 110, kr: '안녕하세요? 오늘 봉사 활동 잘 부탁드립니다.', vi: 'Xin chào? Hoạt động tình nguyện hôm nay xin nhờ mọi người giúp đỡ ạ.' },
      { start: 110, end: 220, kr: '네, 저도 잘 부탁드립니다. 열심히 할게요!', vi: 'Vâng, tôi cũng mong được giúp đỡ. Tôi sẽ cố gắng hết sức!' },
      { start: 220, end: 330, kr: '주말마다 고아원에서 자원봉사를 해요.', vi: 'Mỗi cuối tuần tôi đều làm tình nguyện ở trại trẻ mồ côi.' },
      { start: 330, end: 440, kr: '가슴에 이름표를 붙이세요. 이번 행사에 많은 사람들이 참여했습니다.', vi: 'Hãy dán bảng tên lên ngực nhé. Rất nhiều người đã tham gia sự kiện này.' },
      { start: 440, end: 550, kr: '어머니는 작은 식당을 운영하십니다.', vi: 'Mẹ tôi điều hành một nhà hàng nhỏ.' }
    ],
    vocab: [
      { kr: '자원봉사', vi: 'Hoạt động tình nguyện', hanViet: 'Tự Nguyện Phụng Sự' },
      { kr: '참여하다', vi: 'Tham gia / Tham dự', hanViet: 'Tham Dự' },
      { kr: '이름표', vi: 'Bảng tên', hanViet: '' },
      { kr: '교수', vi: 'Giáo sư', hanViet: 'Giáo Thụ' },
      { kr: '운영하다', vi: 'Vận hành / Điều hành', hanViet: 'Vận Doanh' }
    ],
    grammars: [
      { title: 'N + 마다 (Mỗi... / Cứ mỗi...)', desc: 'Chỉ sự lặp lại đều đặn (주말마다 = mỗi cuối tuần, 매일마다).', example: '주말마다 자원봉사를 해요.' },
      { title: '잘 부탁드립니다 (Mong được giúp đỡ)', desc: 'Câu chào lịch sự kinh điển khi mới làm quen hoặc bắt đầu công việc chung.', example: '오늘 잘 부탁드립니다.' }
    ],
    exercises: {
      fills: [
        { before: '주말', after: ' 자원봉사를 해요. (mỗi cuối tuần)', answer: '마다', hint: 'Mỗi...', explain: '주말마다 = mỗi cuối tuần.' },
        { before: '가슴에 이름표를 붙이', after: '. (hãy dán)', answer: '세요', hint: '-(으)세요', explain: '붙이다 + 세요 → 붙이세요.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Hôm nay xin mong được giúp đỡ ạ."', expected: ['오늘 잘 부탁드립니다.', '오늘 잘 부탁드려요.'], explain: '잘 부탁드립니다.' }
      ]
    }
  },
  {
    id: 'ek-listening-15',
    channelId: 'easykorean',
    playlist: 'Hội thoại Sơ cấp 1 (TOPIK I)',
    difficulty: 1,
    diffLabel: '🟢 Dễ · TOPIK I',
    title: '15 Easy Korean Conversations for Beginners | Listening Practice',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I · Luyện nghe phản xạ',
    youtubeId: 'R70G768VzzU',
    backdrop: '🎧',
    cultureNote: '15 đoạn hội thoại ngắn luyện nghe phản xạ nhanh ở trình độ TOPIK I.',
    lines: [
      { start: 0, end: 120, kr: '주말에 뭐 했어요? — 집에서 친구랑 영화를 봤어요.', vi: 'Cuối tuần bạn đã làm gì? — Tôi xem phim cùng bạn ở nhà.' },
      { start: 120, end: 240, kr: '한국 음식을 자주 먹어요? — 네, 비빔밥을 제일 좋아해요.', vi: 'Bạn có hay ăn món Hàn không? — Có, tôi thích cơm trộn nhất.' },
      { start: 240, end: 360, kr: '내일 시간이 있으면 같이 커피 한잔할까요?', vi: 'Ngày mai nếu có thời gian chúng ta cùng uống một ly cà phê nhé?' }
    ],
    vocab: [
      { kr: '제일', vi: 'Nhất / Hơn cả', hanViet: 'Đệ Nhất' },
      { kr: '커피 한잔하다', vi: 'Đi uống một ly cà phê', hanViet: '' },
      { kr: '자주', vi: 'Thường xuyên', hanViet: '' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ까요? (Cùng làm... nhé?)', desc: 'Rủ rê lịch sự.', example: '같이 커피 한잔할까요?' }
    ],
    exercises: {
      fills: [
        { before: '비빔밥을 ', after: ' 좋아해요. (thích nhất)', answer: '제일', hint: 'Nhất', explain: '제일 좋아해요 = thích nhất.' },
        { before: '같이 영화를 볼', after: '?', answer: '까요', hint: 'Rủ rê', explain: '보다 + ㄹ까요? → 볼까요?' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Cuối tuần bạn đã làm gì?"', expected: ['주말에 뭐 했어요?', '주말에 무엇을 했어요?'], explain: '주말에 뭐 했어요?' }
      ]
    }
  },

  // --- PLAYLIST 2: DU LỊCH & CUỘC SỐNG TẠI HÀN QUỐC ---
  {
    id: 'ek-travel-10',
    channelId: 'easykorean',
    playlist: 'Du lịch & Cuộc sống tại Hàn Quốc',
    difficulty: 1,
    diffLabel: '🟢 Dễ · Du lịch',
    title: '10 Useful Korean Conversations for Travel (10 Hội thoại Du lịch Hàn Quốc)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I (Khớp đủ 10 chương)',
    youtubeId: '6J-C2ZvRWbA',
    backdrop: '✈️',
    cultureNote: 'Cẩm nang sinh tồn du lịch Hàn Quốc khớp đủ 10 mốc giây (0:00 → 21:10): Myeongdong, T-money, Hongdae, Hanok Jeonju, BBQ Mapo, Taxi Busan, Olive Young, Hiệu thuốc Jongno!',
    lines: [
      { start: 0, end: 145, kr: '이 떡볶이 일인분 주세요. 덜 맵게 해 주실 수 있어요?', vi: '① (0:00 Myeongdong) Cho tôi 1 phần bánh gạo cay. Làm ít cay giúp tôi được không ạ?' },
      { start: 145, end: 270, kr: '티머니 카드 하나 사고 만 원 충전해 주세요.', vi: '② (2:25 Tiện lợi) Cho tôi mua 1 thẻ T-money và nạp giúp tôi 10.000 won ạ.' },
      { start: 270, end: 419, kr: '홍대입구역 9번 출구로 나가려면 어느 쪽으로 가야 해요?', vi: '③ (4:30 Ga Hongdae) Muốn ra cửa số 9 ga Hongdae thì phải đi phía nào ạ?' },
      { start: 419, end: 565, kr: '안녕하세요, 한옥 게스트하우스 체크인하려고 해요.', vi: '④ (6:59 Jeonju) Xin chào, tôi muốn làm thủ tục nhận phòng ở nhà khách Hanok ạ.' },
      { start: 565, end: 707, kr: '저기요, 저희가 시킨 삼겹살이 아직 안 나왔어요.', vi: '⑤ (9:25 Mapo BBQ) Cho hỏi, thịt ba chỉ nướng chúng tôi gọi vẫn chưa ra ạ.' },
      { start: 707, end: 844, kr: '기사님, 이 주소로 가 주세요. 해운대 해수욕장 근처예요.', vi: '⑥ (11:47 Taxi Busan) Bác tài ơi chở cháu đến địa chỉ này ạ. Gần bãi biển Haeundae ạ.' },
      { start: 844, end: 993, kr: '올리브영에서 제일 인기 있는 선크림 추천해 주세요.', vi: '⑦ (14:04 Olive Young) Hãy giới thiệu giúp tôi loại kem chống nắng bán chạy nhất ở Olive Young ạ.' },
      { start: 993, end: 1131, kr: '부산 가는 고속버스 표 한 장 주세요.', vi: '⑧ (16:33 Bến xe) Cho tôi 1 vé xe buýt cao tốc đi Busan ạ.' },
      { start: 1131, end: 1270, kr: '약사님, 어제부터 머리가 아프고 열이 나요. 약 좀 주세요.', vi: '⑨ (18:51 Hiệu thuốc Jongno) Dược sĩ ơi, từ hôm qua tôi đau đầu và sốt. Cho tôi thuốc với ạ.' },
      { start: 1270, end: 1410, kr: '성수동 카페가 정말 예쁘네요! 다음 주에 또 같이 와요.', vi: '⑩ (21:10 Seongsu) Quán cà phê ở Seongsu đẹp thật đấy! Tuần sau lại đi cùng nhau nhé.' }
    ],
    vocab: [
      { kr: '충전하다', vi: 'Nạp tiền (thẻ) / Sạc pin', hanViet: 'Sung Điện' },
      { kr: '출구', vi: 'Cửa ra (tàu điện ngầm)', hanViet: 'Xuất Khẩu' },
      { kr: '체크인', vi: 'Nhận phòng (Check-in)', hanViet: '' },
      { kr: '추천하다', vi: 'Giới thiệu / Đề xuất', hanViet: 'Thôi Tiến' },
      { kr: '고속버스', vi: 'Xe buýt cao tốc', hanViet: 'Cao Tốc' }
    ],
    grammars: [
      { title: 'V + -(으)려면 (Nếu muốn làm V thì...)', desc: 'Nêu mục đích trước khi hỏi cách làm ở vế sau.', example: '9번 출구로 나가려면 어느 쪽으로 가야 해요?' },
      { title: 'V + -아/어 주실 수 있어요? (Làm giúp tôi được không?)', desc: 'Nhờ vả cực kỳ lịch sự khi đi du lịch.', example: '덜 맵게 해 주실 수 있어요?' }
    ],
    exercises: {
      fills: [
        { before: '티머니 카드 만 원 ', after: ' 주세요. (nạp tiền)', answer: '충전해', hint: '충전하다 + 해', explain: '충전해 주세요 = nạp tiền giúp tôi.' },
        { before: '9번 출구로 나가', after: ' 어디로 가야 해요?', answer: '려면', hint: 'Nếu muốn ra...', explain: '나가다 + 려면 → 나가려면.' },
        { before: '인기 있는 선크림 ', after: ' 주세요. (giới thiệu)', answer: '추천해', hint: '추천하다 + 해', explain: '추천해 주세요.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Bác tài ơi, làm ơn chở cháu đến địa chỉ này ạ."', expected: ['기사님, 이 주소로 가 주세요.', '이 주소로 가 주세요.'], explain: '이 주소로 가 주세요.' },
        { prompt: 'Viết lại: "Cho tôi 1 vé xe buýt đi Busan ạ."', expected: ['부산 가는 버스 표 한 장 주세요.', '부산 가는 고속버스 표 한 장 주세요.'], explain: '부산 가는 (고속)버스 표 한 장 주세요.' }
      ]
    }
  },
  {
    id: 'ek-tmoney',
    channelId: 'easykorean',
    playlist: 'Du lịch & Cuộc sống tại Hàn Quốc',
    difficulty: 1,
    diffLabel: '🟢 Dễ · Giao thông',
    title: 'T-Money Card Dialogues | 25 Min Easy Korean TOPIK 1',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I · Đi tàu & Thẻ T-money',
    youtubeId: 'cTsfl6yRjkc',
    backdrop: '🚇',
    cultureNote: 'Chuyên đề mua thẻ T-money, nạp tiền, quẹt thẻ chuyển tuyến và hỏi đường tại ga tàu điện ngầm.',
    lines: [
      { start: 0, end: 130, kr: '티머니 카드는 편의점에서 살 수 있어요.', vi: 'Thẻ T-money có thể mua ở cửa hàng tiện lợi.' },
      { start: 130, end: 260, kr: '버스를 탈 때와 내릴 때 꼭 카드를 찍으세요.', vi: 'Khi lên xe buýt và khi xuống xe nhớ quẹt thẻ nhé.' },
      { start: 260, end: 390, kr: '잔액이 부족해서 지금 충전해야 해요.', vi: 'Vì số dư không đủ nên bây giờ tôi phải nạp thêm tiền.' }
    ],
    vocab: [
      { kr: '카드를 찍다', vi: 'Quẹt thẻ', hanViet: '' },
      { kr: '잔액', vi: 'Số dư (trong thẻ)', hanViet: 'Tàn Ngạch' },
      { kr: '부족하다', vi: 'Thiếu / Không đủ', hanViet: 'Bất Túc' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ 때 (Khi làm V)', desc: 'Chỉ thời điểm diễn ra hành động.', example: '버스를 탈 때 카드를 찍으세요.' }
    ],
    exercises: {
      fills: [
        { before: '버스를 탈 ', after: ' 카드를 찍으세요.', answer: '때', hint: 'Khi...', explain: '탈 때 = khi lên xe.' },
        { before: '잔액이 부족해서 지금 충전', after: '. (phải nạp)', answer: '해야 해요', hint: '-아/어야 해요', explain: '충전해야 해요.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Thẻ T-money có thể mua ở cửa hàng tiện lợi."', expected: ['티머니 카드는 편의점에서 살 수 있어요.', '티머니 카드를 편의점에서 살 수 있어요.'], explain: '편의점에서 살 수 있어요.' }
      ]
    }
  },
  {
    id: 'ek-new-life',
    channelId: 'easykorean',
    playlist: 'Du lịch & Cuộc sống tại Hàn Quốc',
    difficulty: 2,
    diffLabel: '🟡 Vừa · Công việc',
    title: 'New Life & Work in Korea | 12 Real Korean Conversations (TOPIK 1)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'Sơ cấp 2 · Công sở & Cuộc sống Hàn',
    youtubeId: '99etMgdEhp8',
    backdrop: '🏢',
    cultureNote: '12 tình huống thực tế khi mới sang Hàn đi làm: chào hỏi đồng nghiệp, đi ăn trưa công ty, xin nghỉ phép và thuê nhà.',
    lines: [
      { start: 0, end: 130, kr: '오늘 처음 출근했습니다. 앞으로 잘 부탁드립니다!', vi: 'Hôm nay tôi đi làm buổi đầu tiên. Sau này mong được mọi người giúp đỡ ạ!' },
      { start: 130, end: 260, kr: '점심시간에 같이 구내식당에 갈까요?', vi: 'Giờ nghỉ trưa chúng ta cùng xuống nhà ăn công ty nhé?' },
      { start: 260, end: 390, kr: '이 서류는 오늘 오후 다섯 시까지 제출해야 해요.', vi: 'Tài liệu này phải nộp trước 5 giờ chiều hôm nay.' }
    ],
    vocab: [
      { kr: '출근하다 / 퇴근하다', vi: 'Đi làm / Tan làm', hanViet: 'Xuất Cần / Thoái Cần' },
      { kr: '구내식당', vi: 'Nhà ăn nội bộ công ty', hanViet: 'Khu Nội Thực Đường' },
      { kr: '서류', vi: 'Tài liệu / Hồ sơ', hanViet: 'Thư Loại' },
      { kr: '제출하다', vi: 'Nộp (bài / hồ sơ)', hanViet: 'Đề Xuất' }
    ],
    grammars: [
      { title: 'V + -아/어야 해요 (Phải làm V)', desc: 'Diễn tả nghĩa vụ, quy định bắt buộc.', example: '5시까지 제출해야 해요.' }
    ],
    exercises: {
      fills: [
        { before: '오늘 처음 ', after: '했습니다. (đi làm)', answer: '출근', hint: 'Xuất cần', explain: '출근하다 = đi làm.' },
        { before: '오후 5시까지 제출', after: '. (phải nộp)', answer: '해야 해요', hint: '-아/어야 해요', explain: '제출해야 해요.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Tài liệu này phải nộp trước 5 giờ chiều."', expected: ['이 서류는 오후 5시까지 제출해야 해요.', '이 서류는 오후 다섯 시까지 제출해야 해요.'], explain: '오후 5시까지 제출해야 해요.' }
      ]
    }
  },

  // --- PLAYLIST 3: GIA ĐÌNH & SINH HOẠT HẰNG NGÀY ---
  {
    id: 'ek-home-family',
    channelId: 'easykorean',
    playlist: 'Gia đình & Sinh hoạt hằng ngày',
    difficulty: 1,
    diffLabel: '🟢 Dễ · Gia đình',
    title: '10 Korean Conversations: Home and Family (Gia đình & Đời sống trong nhà)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I (Khớp đủ 10 chương)',
    youtubeId: 'iH04VqxllzE',
    backdrop: '🏠',
    cultureNote: '10 tình huống siêu dễ thương trong gia đình Hàn Quốc khớp đủ 10 mốc giây (0:00 → 26:25): Quà của bà, Dép đi trong nhà, Sàn sưởi Ondol, Tranh nhà tắm buổi sáng, Nhóm chat gia đình, Trung thu Chuseok!',
    lines: [
      { start: 0, end: 156, kr: '할머니께서 보내신 택배가 방금 도착했어요!', vi: '① (0:00 Quà của bà) Bưu kiện bà gửi vừa mới tới rồi!' },
      { start: 156, end: 327, kr: '집 안에서는 꼭 실내화를 신어야 해요.', vi: '② (2:36 Dép trong nhà) Ở trong nhà nhất định phải đi dép đi trong nhà.' },
      { start: 327, end: 479, kr: '보일러를 너무 세게 틀어서 바닥이 아주 뜨거워요.', vi: '③ (5:27 Sàn sưởi nóng) Bật lò sưởi mạnh quá nên sàn nhà nóng rực luôn.' },
      { start: 479, end: 648, kr: '오빠, 빨리 나와! 나 학교에 지각하겠어!', vi: '④ (7:59 Cuộc chiến nhà tắm) Anh ơi mau ra đi! Em sắp muộn học rồi!' },
      { start: 648, end: 817, kr: '밤에는 아래층 이웃을 위해서 조용히 걸어야 해요.', vi: '⑤ (10:48 Hàng xóm tầng dưới) Buổi tối phải đi nhẹ nhàng vì hàng xóm tầng dưới.' },
      { start: 817, end: 988, kr: '텔레비전 리모컨 어디에 뒀어요? 같이 드라마 봐요.', vi: '⑥ (13:37 Điều khiển TV) Để điều khiển TV ở đâu rồi? Cùng xem phim truyền hình nhé.' },
      { start: 988, end: 1188, kr: '가족 단톡방에 오늘 찍은 사진을 올렸어요.', vi: '⑦ (16:28 Nhóm chat gia đình) Tôi đã đăng ảnh chụp hôm nay lên nhóm chat gia đình.' },
      { start: 1188, end: 1372, kr: '추석 선물로 과일 세트를 사려고 해요.', vi: '⑧ (19:48 Mua sắm Chuseok) Tôi dự định mua giỏ hoa quả làm quà Trung thu.' },
      { start: 1372, end: 1585, kr: '어버이날이라서 부모님께 감사 전화를 드렸어요.', vi: '⑨ (22:52 Ngày Cha Mẹ) Vì là Ngày Cha Mẹ nên tôi gọi điện cảm ơn bố mẹ.' },
      { start: 1585, end: 1740, kr: '새 강아지를 데려왔으니까 산책은 매일 교대로 해요.', vi: '⑩ (26:25 Nuôi cún mới) Vì đón cún mới về rồi nên mỗi ngày thay phiên nhau dắt đi dạo nhé.' }
    ],
    vocab: [
      { kr: '택배', vi: 'Bưu kiện / Giao hàng tận nhà', hanViet: 'Trạch Phối' },
      { kr: '실내화', vi: 'Dép đi trong nhà', hanViet: 'Thất Nội Hoà' },
      { kr: '이웃', vi: 'Hàng xóm', hanViet: '' },
      { kr: '단톡방', vi: 'Nhóm chat (KakaoTalk)', hanViet: '' },
      { kr: '추석 / 어버이날', vi: 'Tết Trung thu / Ngày Cha Mẹ (8/5)', hanViet: 'Thu Tịch' }
    ],
    grammars: [
      { title: 'N + 을/를 위해서 (Vì... / Để cho...)', desc: 'Chỉ mục đích hoặc đối tượng hưởng lợi.', example: '아래층 이웃을 위해서 조용히 걸어야 해요.' },
      { title: 'N + (이)라서 (Vì là N nên...)', desc: 'Giải thích lý do với danh từ.', example: '어버이날이라서 부모님께 전화를 드렸어요.' }
    ],
    exercises: {
      fills: [
        { before: '할머니께서 보내신 ', after: '가 방금 도착했어요. (bưu kiện)', answer: '택배', hint: 'Giao hàng', explain: '택배 = bưu kiện.' },
        { before: '이웃을 ', after: ' 조용히 걸어야 해요. (vì hàng xóm)', answer: '위해서', hint: 'Để cho / Vì', explain: 'N + 을/를 위해서.' },
        { before: '부모님께 전화를 ', after: '. (gọi điện · kính ngữ)', answer: '드렸어요', hint: '드리다 quá khứ', explain: '전화를 드리다 (kính ngữ của 주다).' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Vì là Ngày Cha Mẹ nên tôi đã gọi điện cho bố mẹ."', expected: ['어버이날이라서 부모님께 전화를 드렸어요.', '어버이날이라서 부모님께 감사 전화를 드렸어요.'], explain: '어버이날이라서 + 부모님께 전화를 드렸어요.' }
      ]
    }
  },
  {
    id: 'ek-talk-family',
    channelId: 'easykorean',
    playlist: 'Gia đình & Sinh hoạt hằng ngày',
    difficulty: 1,
    diffLabel: '🟢 Dễ · Gia đình',
    title: 'Talking About Family (Kể về các thành viên gia đình · TOPIK 1)',
    source: 'Easy Korean! (@easykorean-k9b)',
    level: 'TOPIK I · Gia đình & Kính ngữ',
    youtubeId: 'CGqDATACgvg',
    backdrop: '👨‍👩‍👧‍👦',
    cultureNote: 'Luyện cách hỏi số thành viên gia đình, nghề nghiệp và dùng kính ngữ đúng khi nói về bố mẹ.',
    lines: [
      { start: 0, end: 120, kr: '가족이 모두 몇 명이에요? — 부모님하고 남동생하고 저, 네 명이에요.', vi: 'Gia đình bạn có mấy người? — Bố mẹ, em trai và tôi, 4 người ạ.' },
      { start: 120, end: 240, kr: '부모님은 어디에 사세요? — 고향에서 같이 살고 계세요.', vi: 'Bố mẹ bạn sống ở đâu? — Bố mẹ đang sống cùng nhau ở quê ạ.' },
      { start: 240, end: 360, kr: '주말마다 부모님께 꼭 영상 통화를 해요.', vi: 'Cuối tuần nào tôi cũng nhất định gọi video cho bố mẹ.' }
    ],
    vocab: [
      { kr: '고향', vi: 'Quê hương', hanViet: 'Cố Hương' },
      { kr: '영상 통화', vi: 'Gọi điện video', hanViet: 'Ảnh Tượng Thông Thoại' },
      { kr: '계시다', vi: 'Ở / Đang (Kính ngữ của 있다)', hanViet: '' }
    ],
    grammars: [
      { title: 'V + -고 계세요 (Đang làm V — kính ngữ)', desc: 'Thể tiếp diễn kính ngữ cho người bề trên.', example: '고향에서 살고 계세요.' }
    ],
    exercises: {
      fills: [
        { before: '부모님은 고향에서 살고 ', after: '. (kính ngữ)', answer: '계세요', hint: '계시다', explain: '살고 계세요.' },
        { before: '주말마다 부모님', after: ' 전화를 해요. (cho bố mẹ)', answer: '께', hint: 'Kính ngữ của 에게', explain: '부모님께.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Cuối tuần nào tôi cũng gọi video cho bố mẹ."', expected: ['주말마다 부모님께 영상 통화를 해요.', '주말마다 부모님께 꼭 영상 통화를 해요.'], explain: '주말마다 부모님께 영상 통화를 해요.' }
      ]
    }
  },

  // =========================================================================
  // KÊNH 2: TEUKITEUKI 한국어 (@teukiteuki_korean) — 6 VIDEOS CHIA 2 PLAYLIST
  // =========================================================================
  {
    id: 'tt-morning-thanks',
    channelId: 'teukiteuki',
    playlist: 'Radio Tiếng Hàn Chữa Lành & Biết Ơn',
    difficulty: 2,
    diffLabel: '🟡 Vừa · Radio',
    title: '[Radio Giọng nữ]: "오늘도 아침에 시작할 수 있어서 감사하다."',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean)',
    level: 'Sơ – Trung cấp (Giọng Radio êm, rõ chữ)',
    youtubeId: 'WCx18lyfKUU',
    backdrop: '📻',
    cultureNote: 'Bài Radio buổi sáng nổi tiếng nhất kênh TeukiTeuki: giọng đọc chậm rãi, truyền cảm, luyện ngữ điệu hạ giọng êm và mẫu câu biết ơn.',
    lines: [
      { start: 0, end: 22, kr: '오늘도 아침에 시작할 수 있어서 감사하다.', vi: 'Thật biết ơn vì hôm nay mình lại có thể bắt đầu một buổi sáng mới.' },
      { start: 22, end: 45, kr: '오늘도 감사한 일이 가득한 하루를 시작한다.', vi: 'Hôm nay mình lại bắt đầu một ngày tràn ngập những điều đáng biết ơn.' },
      { start: 45, end: 70, kr: '눈을 뜨고 숨을 쉴 수 있다는 것이 얼마나 소중한 일인지 모른다.', vi: 'Không biết việc mở mắt ra và được hít thở là điều quý giá nhường nào.' },
      { start: 70, end: 98, kr: '작은 일에도 고맙다고 말할 수 있는 마음이 나를 행복하게 만든다.', vi: 'Tấm lòng biết nói lời cảm ơn ngay cả với những điều nhỏ bé làm mình trở nên hạnh phúc.' },
      { start: 98, end: 128, kr: '오늘 만나는 모든 사람들에게 따뜻한 미소를 건네고 싶다.', vi: 'Mình muốn trao một nụ cười ấm áp đến tất cả những người mình gặp hôm nay.' },
      { start: 128, end: 165, kr: '지금 이 순간을 소중히 여기며 행복한 하루를 보내자.', vi: 'Hãy trân trọng khoảnh khắc ngay lúc này và trải qua một ngày thật hạnh phúc nhé.' }
    ],
    vocab: [
      { kr: '감사하다', vi: 'Biết ơn / Cảm ơn', hanViet: 'Cảm Tạ' },
      { kr: '가득하다', vi: 'Tràn ngập / Đầy ắp', hanViet: '' },
      { kr: '소중하다', vi: 'Quý giá / Trân quý', hanViet: 'Sở Trọng' },
      { kr: '미소를 건네다', vi: 'Trao một nụ cười', hanViet: 'Vi Tiếu' },
      { kr: '순간', vi: 'Khoảnh khắc', hanViet: 'Thuấn Gian' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ 수 있어서 감사하다 (Biết ơn vì có thể...)', desc: 'Kết hợp khả năng -(으)ㄹ 수 있다 + nguyên nhân -어서.', example: '오늘도 아침에 시작할 수 있어서 감사하다.' },
      { title: 'A + -게 만들다 (Làm cho trở nên...)', desc: 'Diễn tả tác nhân khiến ai đó thay đổi cảm xúc/trạng thái.', example: '고맙다고 말하는 마음이 나를 행복하게 만든다.' }
    ],
    exercises: {
      fills: [
        { before: '오늘도 아침에 시작할 수 있', after: ' 감사하다.', answer: '어서', hint: 'Vì... nên...', explain: '있어서 감사하다.' },
        { before: '감사한 마음이 나를 행복하', after: ' 만든다.', answer: '게', hint: 'Làm cho trở nên hạnh phúc', explain: '행복하게 만든다.' },
        { before: '지금 이 ', after: '을 소중히 여기자. (khoảnh khắc)', answer: '순간', hint: 'Thuấn gian', explain: '순간 = khoảnh khắc.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Thật biết ơn vì hôm nay có thể bắt đầu buổi sáng."', expected: ['오늘도 아침에 시작할 수 있어서 감사하다.', '오늘도 아침에 시작할 수 있어서 감사해요.'], explain: '시작할 수 있어서 감사하다.' },
        { prompt: 'Viết lại: "Tôi muốn trao nụ cười ấm áp đến mọi người."', expected: ['모든 사람들에게 따뜻한 미소를 건네고 싶다.', '모든 사람들에게 따뜻한 미소를 건네고 싶어요.'], explain: '따뜻한 미소를 건네고 싶다.' }
      ]
    }
  },
  {
    id: 'tt-good-habit',
    channelId: 'teukiteuki',
    playlist: 'Radio Tiếng Hàn Chữa Lành & Biết Ơn',
    difficulty: 2,
    diffLabel: '🟡 Vừa · Radio',
    title: '[RADIO]: "좋은 습관을 위해서 좋은 환경을 선택한다!" (Thói quen & Môi trường)',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean)',
    level: 'Trung cấp · Phát triển bản thân',
    youtubeId: 'enX0MVE7Dx4',
    backdrop: '🌿',
    cultureNote: 'Radio về tâm lý học thói quen: thay vì ép bản thân bằng ý chí, hãy thiết kế môi trường tốt để duy trì thói quen bền vững.',
    lines: [
      { start: 0, end: 35, kr: '좋은 습관을 만들기 위해서는 먼저 좋은 환경을 선택해야 한다.', vi: 'Để tạo nên thói quen tốt, trước tiên cần phải lựa chọn một môi trường tốt.' },
      { start: 35, end: 75, kr: '의지만으로는 매일 같은 일을 계속하기가 쉽지 않다.', vi: 'Chỉ bằng ý chí thôi thì không dễ duy trì một việc giống nhau mỗi ngày.' },
      { start: 75, end: 115, kr: '작은 습관이 쌓이면 결국 큰 변화를 만들어 낸다.', vi: 'Khi những thói quen nhỏ tích tụ lại, cuối cùng sẽ tạo nên thay đổi lớn.' },
      { start: 115, end: 155, kr: '오늘부터 책상 위를 정리하고 공부할 수 있는 공간을 만들어 보자.', vi: 'Từ hôm nay hãy dọn dẹp bàn học và thử tạo một không gian có thể tập trung học nhé.' }
    ],
    vocab: [
      { kr: '습관', vi: 'Thói quen', hanViet: 'Tập Quán' },
      { kr: '환경', vi: 'Môi trường', hanViet: 'Hoàn Cảnh' },
      { kr: '의지', vi: 'Ý chí', hanViet: 'Ý Chí' },
      { kr: '쌓이다', vi: 'Tích tụ / Chất chồng', hanViet: '' },
      { kr: '변화', vi: 'Sự thay đổi', hanViet: 'Biến Hoá' }
    ],
    grammars: [
      { title: 'V + -기 위해서는 (Để làm V thì...)', desc: 'Nêu mục đích trang trọng, hay dùng trong bài viết TOPIK II.', example: '좋은 습관을 만들기 위해서는 환경을 선택해야 한다.' },
      { title: 'N + 만으로는 (Chỉ riêng N thôi thì...)', desc: 'Nhấn mạnh một yếu tố là chưa đủ.', example: '의지만으로는 계속하기가 쉽지 않다.' }
    ],
    exercises: {
      fills: [
        { before: '좋은 습관을 만들', after: ' 좋은 환경을 선택해야 한다.', answer: '기 위해서는', hint: 'Để tạo nên...', explain: '-기 위해서는.' },
        { before: '작은 습관이 쌓이', after: ' 큰 변화를 만든다.', answer: '면', hint: 'Nếu tích tụ...', explain: '쌓이면.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Vì thói quen tốt, tôi lựa chọn môi trường tốt."', expected: ['좋은 습관을 위해서 좋은 환경을 선택한다.', '좋은 습관을 위해서 좋은 환경을 선택해요.'], explain: '좋은 습관을 위해서 좋은 환경을 선택한다.' }
      ]
    }
  },
  {
    id: 'tt-rest-time',
    channelId: 'teukiteuki',
    playlist: 'Radio Tiếng Hàn Chữa Lành & Biết Ơn',
    difficulty: 2,
    diffLabel: '🟡 Vừa · Radio',
    title: '[RADIO]: "Đôi lúc, chúng ta cần có cho mình những khoảng lặng..."',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean)',
    level: 'Trung cấp · Chữa lành tâm hồn',
    youtubeId: 'NaGGg6TA9Io',
    backdrop: '🌙',
    cultureNote: 'Bài nghe Radio dịu nhẹ giúp luyện cảm thụ văn viết tiếng Hàn và từ vựng cảm xúc.',
    lines: [
      { start: 0, end: 40, kr: '가끔은 아무것도 하지 않고 나만의 시간을 가질 필요가 있다.', vi: 'Đôi lúc chúng ta cần không làm gì cả và có thời gian cho riêng mình.' },
      { start: 40, end: 85, kr: '바쁘게 달려오다 보면 정작 중요한 것을 놓치기 쉽다.', vi: 'Mải miết chạy theo nhịp sống bận rộn, ta rất dễ bỏ lỡ điều thực sự quan trọng.' },
      { start: 85, end: 130, kr: '잠시 멈춰 서서 내 마음의 소리에 귀를 기울여 보자.', vi: 'Hãy dừng bước một chút và thử lắng nghe tiếng nói từ trái tim mình nhé.' }
    ],
    vocab: [
      { kr: '나만의 시간', vi: 'Thời gian của riêng mình', hanViet: '' },
      { kr: '놓치다', vi: 'Bỏ lỡ', hanViet: '' },
      { kr: '귀를 기울이다', vi: 'Lắng nghe chăm chú (nghiêng tai nghe)', hanViet: '' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ 필요가 있다 (Cần phải làm V)', desc: 'Diễn tả sự cần thiết.', example: '나만의 시간을 가질 필요가 있다.' },
      { title: 'V + -기 쉽다 (Dễ bị / Dễ làm V)', desc: 'Diễn tả xu hướng dễ xảy ra.', example: '중요한 것을 놓치기 쉽다.' }
    ],
    exercises: {
      fills: [
        { before: '나만의 시간을 가질 ', after: '가 있다. (cần thiết)', answer: '필요', hint: 'Tất yếu', explain: '필요가 있다.' },
        { before: '중요한 것을 놓치기 ', after: '. (dễ bỏ lỡ)', answer: '쉽다', hint: 'Dễ', explain: '-기 쉽다.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Đôi lúc cần có thời gian của riêng mình."', expected: ['가끔은 나만의 시간을 가질 필요가 있다.', '가끔은 나만의 시간을 가질 필요가 있어요.'], explain: '나만의 시간을 가질 필요가 있다.' }
      ]
    }
  },
  {
    id: 'tt-strengths',
    channelId: 'teukiteuki',
    playlist: 'Podcast & Truyện Cổ Tích Hàn Quốc',
    difficulty: 3,
    diffLabel: '🔴 Khó · Podcast',
    title: '[Podcast]: "나 자신의 강점에 대해 알아보기" (Khám phá điểm mạnh bản thân)',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean)',
    level: 'Trung – Cao cấp (TOPIK II)',
    youtubeId: 'zxNiPrKefgk',
    backdrop: '🎙️',
    cultureNote: 'Podcast tiếng Hàn về kỹ năng tự nhận thức điểm mạnh (강점) và vượt qua tự ti — rất giàu từ vựng học thuật TOPIK II.',
    lines: [
      { start: 0, end: 40, kr: '우리는 흔히 자신의 단점에만 집중하는 경향이 있다.', vi: 'Chúng ta thường có xu hướng chỉ tập trung vào khuyết điểm của bản thân.' },
      { start: 40, end: 85, kr: '하지만 남들과 비교하기보다 나만의 강점을 찾는 것이 훨씬 중요하다.', vi: 'Nhưng thay vì so sánh với người khác, tìm ra điểm mạnh của riêng mình quan trọng hơn nhiều.' },
      { start: 85, end: 130, kr: '내가 즐거워하고 잘할 수 있는 일을 기록해 보면 강점이 자연스럽게 보인다.', vi: 'Nếu thử ghi chép lại những việc mình thích thú và làm tốt, điểm mạnh sẽ tự nhiên hiện ra.' }
    ],
    vocab: [
      { kr: '강점 / 단점', vi: 'Điểm mạnh / Khuyết điểm', hanViet: 'Cường Điểm / Đoản Điểm' },
      { kr: '경향', vi: 'Xu hướng', hanViet: 'Khuynh Hướng' },
      { kr: '비교하다', vi: 'So sánh', hanViet: 'Tỷ Giảo' },
      { kr: '집중하다', vi: 'Tập trung', hanViet: 'Tập Trung' }
    ],
    grammars: [
      { title: 'V + -는 경향이 있다 (Có xu hướng...)', desc: 'Mẫu câu kinh điển cho bài viết luận TOPIK II.', example: '단점에만 집중하는 경향이 있다.' },
      { title: 'V + -기보다 (Thay vì làm V thì...)', desc: 'So sánh lựa chọn tốt hơn.', example: '비교하기보다 강점을 찾는 것이 중요하다.' }
    ],
    exercises: {
      fills: [
        { before: '단점에만 집중하는 ', after: '이 있다. (xu hướng)', answer: '경향', hint: 'Khuynh hướng', explain: '-는 경향이 있다.' },
        { before: '남들과 비교하', after: ' 나만의 강점을 찾자. (thay vì)', answer: '기보다', hint: '-기보다', explain: '비교하기보다.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Tìm ra điểm mạnh của riêng mình quan trọng hơn."', expected: ['나만의 강점을 찾는 것이 더 중요하다.', '나만의 강점을 찾는 것이 더 중요해요.'], explain: '나만의 강점을 찾는 것이 더 중요하다.' }
      ]
    }
  },
  {
    id: 'tt-ondal-story',
    channelId: 'teukiteuki',
    playlist: 'Podcast & Truyện Cổ Tích Hàn Quốc',
    difficulty: 2,
    diffLabel: '🟡 Vừa · Truyện cổ',
    title: '[Truyện Cổ Tích Hàn]: "바보 온달과 평강 공주" (Chàng ngốc Ondal & Công chúa Pyeonggang)',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean)',
    level: 'Sơ – Trung cấp · Kể chuyện văn hoá',
    youtubeId: 'jpjWvjDEVTI',
    backdrop: '📖',
    cultureNote: 'Câu chuyện cổ tích nổi tiếng nhất lịch sử Goguryeo với giọng kể truyền cảm (đuôi -습니다/-었습니다), cực tốt để luyện nghe kể chuyện!',
    lines: [
      { start: 0, end: 40, kr: '옛날 고구려에 온달이라는 가난하지만 마음씨 착한 청년이 살았습니다.', vi: 'Ngày xưa ở vương quốc Goguryeo có chàng thanh niên tên Ondal nghèo khó nhưng tốt bụng.' },
      { start: 40, end: 85, kr: '평강 공주는 온달과 결혼해서 글을 가르치고 말을 타는 법을 알려 주었습니다.', vi: 'Công chúa Pyeonggang kết hôn với Ondal, dạy chàng đọc chữ và cách cưỡi ngựa.' },
      { start: 85, end: 130, kr: '온달은 바보라고 놀림 받았지만 공주의 남편이 되었고 가장 용감한 장군이 되었습니다.', vi: 'Ondal từng bị trêu là chàng ngốc nhưng đã trở thành phò mã và vị tướng dũng cảm nhất.' }
    ],
    vocab: [
      { kr: '공주', vi: 'Công chúa', hanViet: 'Công Chúa' },
      { kr: '용감하다', vi: 'Dũng cảm', hanViet: 'Dũng Cảm' },
      { kr: '장군', vi: 'Tướng quân', hanViet: 'Tướng Quân' },
      { kr: '놀림 받다', vi: 'Bị trêu chọc', hanViet: '' }
    ],
    grammars: [
      { title: 'N + 이/가 되다 (Trở thành N)', desc: 'Diễn tả sự biến đổi thành một vai trò/trạng thái mới.', example: '가장 용감한 장군이 되었습니다.' }
    ],
    exercises: {
      fills: [
        { before: '온달은 가장 용감한 장군', after: ' 되었습니다.', answer: '이', hint: '장군 có patchim', explain: '장군이 되다.' },
        { before: '온달은 바보라고 놀림 받았', after: ' 용감한 장군이 되었습니다.', answer: '지만', hint: 'Nhưng mà', explain: '받았지만.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Ondal đã trở thành vị tướng dũng cảm nhất."', expected: ['온달은 가장 용감한 장군이 되었습니다.', '온달은 가장 용감한 장군이 됐어요.'], explain: '가장 용감한 장군이 되었습니다.' }
      ]
    }
  },
  {
    id: 'tt-short-urinara',
    channelId: 'teukiteuki',
    playlist: 'Podcast & Truyện Cổ Tích Hàn Quốc',
    difficulty: 1,
    diffLabel: '🟢 Dễ · Mẹo hay',
    title: '[Shorts Thú vị]: Khác biệt giữa "우리나라" và "우리 나라"',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean)',
    level: 'Sơ cấp · Chính tả 띄어쓰기',
    youtubeId: 'Z62RCfhjYKo',
    backdrop: '✨',
    cultureNote: 'Mẹo chính tả cực hay từ TeukiTeuki: khi nào viết liền "우리나라" (Đất nước chúng ta — danh từ ghép) và khi nào viết cách "우리 나라".',
    lines: [
      { start: 0, end: 25, kr: '우리나라는 사계절이 뚜렷하고 아름다운 나라입니다.', vi: 'Đất nước chúng ta là đất nước xinh đẹp có 4 mùa rõ rệt.' },
      { start: 25, end: 50, kr: '띄어쓰기 하나만 달라도 문장의 느낌이 달라질 수 있어요.', vi: 'Chỉ cần khác nhau một khoảng trắng thôi, sắc thái câu cũng có thể thay đổi.' }
    ],
    vocab: [
      { kr: '우리나라', vi: 'Đất nước chúng ta (viết liền)', hanViet: '' },
      { kr: '띄어쓰기', vi: 'Quy tắc viết cách chữ (khoảng trắng)', hanViet: '' },
      { kr: '뚜렷하다', vi: 'Rõ rệt / Rõ nét', hanViet: '' }
    ],
    grammars: [
      { title: 'N + 하나만 달라도 (Chỉ khác mỗi một N thôi thì...)', desc: 'Nhấn mạnh sự thay đổi dù rất nhỏ.', example: '띄어쓰기 하나만 달라도 느낌이 달라요.' }
    ],
    exercises: {
      fills: [
        { before: '한국은 사계절이 뚜렷하고 아름다운 ', after: '입니다. (đất nước)', answer: '나라', hint: 'Đất nước', explain: '나라 = đất nước.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Đất nước chúng ta có bốn mùa."', expected: ['우리나라는 사계절이 있어요.', '우리나라는 사계절이 있습니다.'], explain: '우리나라는 사계절이 있어요.' }
      ]
    }
  },

  // =========================================================================
  // KÊNH 3: K-DRAMA, VLOG & SHOW HÀN (4 VIDEOS BỔ TRỢ)
  // =========================================================================
  {
    id: 'scene-kdrama-20',
    channelId: 'kdrama',
    playlist: 'Phim Hàn & Đời sống thực tế',
    difficulty: 2,
    diffLabel: '🟡 Vừa · K-Drama',
    title: 'K-Drama & Phim Hàn: 20 câu nói cửa miệng (Khớp đúng từng giây!)',
    source: 'Tingssam · K-Drama Real Scenes (20 tập)',
    level: 'Sơ – Trung cấp (Khớp 20 chương)',
    youtubeId: 'NRwh9w5S2_c',
    backdrop: '🎬',
    cultureNote: 'Mỗi câu khớp ĐÚNG CHƯƠNG & GIÂY trên video K-Drama (0:00 → 10:35).',
    lines: [
      { start: 0, end: 37, kr: '밥 먹었어요?', vi: 'DAY 1 (0:00): Bạn đã ăn cơm chưa?' },
      { start: 37, end: 79, kr: '잘 지냈어요?', vi: 'DAY 2 (0:37): Dạo này bạn có khỏe không?' },
      { start: 79, end: 109, kr: '뭐 해요?', vi: 'DAY 3 (1:19): Bạn đang làm gì đấy?' },
      { start: 109, end: 134, kr: '어디예요?', vi: 'DAY 4 (1:49): Bạn đang ở đâu thế?' },
      { start: 134, end: 165, kr: '뭐 먹고 싶어요?', vi: 'DAY 5 (2:14): Bạn muốn ăn gì?' },
      { start: 165, end: 195, kr: '제가 살게요.', vi: 'DAY 6 (2:45): Để tôi mời / Tôi trả cho.' },
      { start: 195, end: 227, kr: '같이 가요.', vi: 'DAY 7 (3:15): Đi cùng nhau nhé!' },
      { start: 227, end: 254, kr: '조심히 들어가세요.', vi: 'DAY 8 (3:47): Về nhà cẩn thận nhé!' },
      { start: 254, end: 293, kr: '연락해요.', vi: 'DAY 9 (4:14): Giữ liên lạc nhé!' },
      { start: 293, end: 321, kr: '언제 한번 봐요.', vi: 'DAY 10 (4:53): Hôm nào gặp nhau một bữa nhé!' },
      { start: 321, end: 357, kr: '그러니까요.', vi: 'DAY 11 (5:21): Thì đó / Chính xác là vậy đó!' },
      { start: 357, end: 393, kr: '맞아요.', vi: 'DAY 12 (5:57): Đúng rồi!' },
      { start: 393, end: 422, kr: '그렇죠?', vi: 'DAY 13 (6:33): Đúng không nào?' },
      { start: 422, end: 443, kr: '진짜요? 정말요?', vi: 'DAY 14 (7:02): Thật sao? Thật á?' },
      { start: 443, end: 469, kr: '글쎄요.', vi: 'DAY 15 (7:23): Để xem đã / Không chắc nữa.' },
      { start: 469, end: 498, kr: '아무거나 괜찮아요.', vi: 'DAY 16 (7:49): Cái gì cũng được.' },
      { start: 498, end: 533, kr: '알아서 해요.', vi: 'DAY 17 (8:18): Tự lo liệu / Tự quyết đi.' },
      { start: 533, end: 556, kr: '당연하죠.', vi: 'DAY 18 (8:53): Đương nhiên rồi!' },
      { start: 556, end: 598, kr: '어쩐지 오늘은 이상하게 전화기가 조용합니다.', vi: 'DAY 19 (9:16): Hèn gì hôm nay điện thoại yên ắng lạ thường.' },
      { start: 598, end: 635, kr: '잘한 짓은 아니지만 그럴 수도 있지.', vi: 'DAY 20 (9:58): Dù không hay ho gì nhưng cũng có thể thế mà.' }
    ],
    vocab: [
      { kr: '어쩐지', vi: 'Hèn gì / Thảo nào', hanViet: '' },
      { kr: '아무거나', vi: 'Bất cứ cái gì cũng được', hanViet: '' },
      { kr: '당연하다', vi: 'Đương nhiên', hanViet: 'Đương Nhiên' },
      { kr: '조심히 들어가다', vi: 'Về nhà cẩn thận', hanViet: '' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ 수도 있다 (Cũng có thể...)', desc: 'Thể hiện sự cảm thông hoặc khả năng xảy ra.', example: '그럴 수도 있지.' }
    ],
    exercises: {
      fills: [
        { before: '조심히 ', after: '. (về nhà cẩn thận)', answer: '들어가세요', hint: '들어가다 + 세요', explain: '조심히 들어가세요.' },
        { before: '오늘은 제가 ', after: '. (để tôi mời)', answer: '살게요', hint: '사다 + ㄹ게요', explain: '제가 살게요.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Hôm nào gặp nhau một bữa nhé!"', expected: ['언제 한번 봐요.', '언제 한번 봐요'], explain: '언제 한번 봐요.' }
      ]
    }
  },
  {
    id: 'scene-ttmik-vlog',
    channelId: 'kdrama',
    playlist: 'Phim Hàn & Đời sống thực tế',
    difficulty: 2,
    diffLabel: '🟡 Vừa · Vlog',
    title: 'Vlog Seoul: Đi Taxi, Quán cà phê & Cửa hàng tiện lợi (TTMIK)',
    source: 'Talk To Me In Korean · Real Vlog',
    level: 'Sơ cấp 1B–2 (Khớp mốc ngữ pháp)',
    youtubeId: '_7fhtMzAfOM',
    backdrop: '🚕',
    cultureNote: 'Khớp đúng mốc giây điểm ngữ pháp của TTMIK: -(으)ㄹ 거예요 (0:49), -겠- (1:15), -잖아요 (2:29), -지요 (4:28), -네요 (4:41).',
    lines: [
      { start: 0, end: 49, kr: '안녕하세요, 서울역으로 가 주세요.', vi: '(0:00) Xin chào, làm ơn chở tôi đến ga Seoul.' },
      { start: 49, end: 75, kr: '오늘 카페에 가서 커피를 마실 거예요.', vi: '(0:49) Hôm nay tôi sẽ đi quán cà phê uống cà phê.' },
      { start: 75, end: 149, kr: '아이스 아메리카노 한 잔 주세요. 맛있겠어요!', vi: '(1:15) Cho tôi 1 ly Americano đá. Trông ngon quá!' },
      { start: 149, end: 268, kr: '편의점이 진짜 편하잖아요.', vi: '(2:29) Cửa hàng tiện lợi thật sự rất tiện mà, đúng không?' },
      { start: 268, end: 281, kr: '여기가 정말 좋지요?', vi: '(4:28) Ở đây thật sự rất tuyệt đúng không nào?' },
      { start: 281, end: 320, kr: '와, 날씨가 정말 좋네요!', vi: '(4:41) Oa, thời tiết thật sự đẹp quá đi!' }
    ],
    vocab: [
      { kr: '서울역', vi: 'Ga Seoul [서울력]', hanViet: '' },
      { kr: '편의점', vi: 'Cửa hàng tiện lợi', hanViet: 'Tiện Nghi Điếm' },
      { kr: '맛있겠다', vi: 'Trông ngon quá!', hanViet: '' }
    ],
    grammars: [
      { title: 'A/V + -잖아요 (Chẳng phải là... sao / ...mà)', desc: 'Nhắc lại điều người nghe cũng biết.', example: '편의점이 진짜 편하잖아요.' },
      { title: 'A + -네요 (Ồ... thật đấy!)', desc: 'Cảm thán khi trực tiếp nhìn thấy/cảm nhận.', example: '날씨가 정말 좋네요!' }
    ],
    exercises: {
      fills: [
        { before: '와, 날씨가 정말 좋', after: '! (cảm thán)', answer: '네요', hint: '-네요', explain: '좋네요!' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Làm ơn chở tôi đến ga Seoul ạ."', expected: ['서울역으로 가 주세요.', '안녕하세요, 서울역으로 가 주세요.'], explain: '서울역으로 가 주세요.' }
      ]
    }
  },
  {
    id: 'scene-daily-10',
    channelId: 'kdrama',
    playlist: 'Phim Hàn & Đời sống thực tế',
    difficulty: 3,
    diffLabel: '🔴 Khó · Trung cấp',
    title: '10 Tình huống đời sống Hàn Quốc (Khớp đủ 10 chương)',
    source: 'Everyday Korean · 10 Daily Conversations',
    level: 'Trung cấp (0:00 → 14:47)',
    youtubeId: 'vEHcNGEsVDo',
    backdrop: '☕',
    cultureNote: '10 tình huống rắc rối đời thực: Ngủ quên, Hết pin, Rớt Wi-Fi, Giao nhầm hàng, Trễ hẹn, Rơi ví...',
    lines: [
      { start: 0, end: 88, kr: '늦잠 자서 회사에 지각했어요.', vi: '① (0:00) Vì ngủ quên nên tôi đã đi làm muộn.' },
      { start: 88, end: 179, kr: '갑자기 휴대폰 배터리가 다 나갔어요.', vi: '② (1:28) Đột nhiên điện thoại tôi hết sạch pin.' },
      { start: 179, end: 268, kr: '와이파이가 자꾸 끊겨요.', vi: '③ (2:59) Mạng Wi-Fi cứ bị rớt liên tục.' },
      { start: 268, end: 357, kr: '택배가 다른 주소로 잘못 배송됐어요.', vi: '④ (4:28) Bưu kiện bị giao nhầm sang địa chỉ khác rồi.' },
      { start: 357, end: 449, kr: '현관 비밀번호를 깜빡 잊어버렸어요.', vi: '⑤ (5:57) Tôi lỡ quên mất mật khẩu khoá cửa rồi.' },
      { start: 449, end: 532, kr: '죄송해요, 약속 시간에 조금 늦을 것 같아요.', vi: '⑥ (7:29) Xin lỗi, chắc tôi sẽ đến trễ giờ hẹn một chút.' },
      { start: 532, end: 617, kr: '저기요, 주문한 음식이 잘못 나왔어요.', vi: '⑦ (8:52) Cho hỏi, món ăn tôi gọi bị mang nhầm rồi ạ.' },
      { start: 617, end: 706, kr: '지갑을 잃어버려서 찾고 있어요.', vi: '⑧ (10:17) Tôi bị mất ví nên đang đi tìm.' },
      { start: 706, end: 795, kr: '세탁기가 갑자기 멈췄어요.', vi: '⑨ (11:46) Máy giặt đột nhiên dừng lại.' },
      { start: 795, end: 887, kr: '점심에는 커피까지 쏟고 퇴근할 때는 버스까지 놓쳤어요.', vi: '⑩ (13:15) Trưa làm đổ cà phê, tan làm lại lỡ cả xe buýt.' }
    ],
    vocab: [
      { kr: '늦잠 자다', vi: 'Ngủ quên', hanViet: '' },
      { kr: '지각하다', vi: 'Đi muộn', hanViet: 'Trì Khắc' },
      { kr: '끊기다', vi: 'Bị ngắt (mạng/cuộc gọi)', hanViet: '' },
      { kr: '깜빡 잊어버리다', vi: 'Lỡ quên béng mất', hanViet: '' }
    ],
    grammars: [
      { title: 'V + -(으)ㄹ 것 같아요 (Có vẻ như sẽ...)', desc: 'Dự đoán lịch sự.', example: '약속 시간에 조금 늦을 것 같아요.' }
    ],
    exercises: {
      fills: [
        { before: '늦잠 자서 회사에 ', after: '했어요. (đi muộn)', answer: '지각', hint: 'Trì khắc', explain: '지각하다 = đi muộn.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Xin lỗi, chắc tôi sẽ đến trễ giờ hẹn một chút."', expected: ['죄송해요, 약속 시간에 조금 늦을 것 같아요.', '약속 시간에 조금 늦을 것 같아요.'], explain: '약속 시간에 조금 늦을 것 같아요.' }
      ]
    }
  },
  {
    id: 'scene-rm-2',
    channelId: 'kdrama',
    playlist: 'Phim Hàn & Đời sống thực tế',
    difficulty: 3,
    diffLabel: '🔴 Khó · Bản xứ nhanh',
    title: 'Running Man EP403 — Kwang Soo gọi U-IE mua cà phê & Xé bảng tên',
    source: 'SBS Running Man · Clip kinh điển',
    level: 'Trung cấp (Tốc độ bản xứ)',
    youtubeId: 'RHGuuMCKZpo',
    backdrop: '🏃‍♂️',
    cultureNote: 'Clip Running Man EP403: Lee Kwang Soo gọi điện nhờ U-IE đến gấp nhưng giải thích qua loa, U-IE vẫn chu đáo mua cà phê mang tới!',
    lines: [
      { start: 0, end: 25, kr: '뭐야, 빨리 와요! 빨리 와 봐요!', vi: '(0:00) Cái gì thế, mau tới đây! Mau tới đây xem đi!' },
      { start: 25, end: 65, kr: '자세한 설명을 안 했어요. 커피 한 잔만 있으면 좋겠어.', vi: '(0:25) Anh ấy không giải thích chi tiết gì cả. Giá mà có một ly cà phê thì tốt biết mấy.' },
      { start: 65, end: 115, kr: '우와, 진짜 커피를 다 사 가지고 왔어요!', vi: '(1:05) Ôi trời, U-IE mua hết cà phê mang tới thật luôn kìa!' },
      { start: 115, end: 170, kr: '일단 사진 찍고 가자! 우리 이름표 떼기 해야 돼!', vi: '(1:55) Trước mắt chụp ảnh rồi đi nào! Chúng ta phải chơi xé bảng tên!' }
    ],
    vocab: [
      { kr: '자세하다', vi: 'Chi tiết / Cặn kẽ', hanViet: 'Tử Tế' },
      { kr: '사 가지고 오다', vi: 'Mua mang tới', hanViet: '' },
      { kr: '이름표 떼기', vi: 'Trò xé bảng tên', hanViet: '' }
    ],
    grammars: [
      { title: 'V + -(으)면 좋겠어요 (Giá mà... thì tốt biết mấy)', desc: 'Thể hiện mong ước.', example: '커피 한 잔만 있으면 좋겠어.' }
    ],
    exercises: {
      fills: [
        { before: '커피 한 잔만 있으', after: ' 좋겠어.', answer: '면', hint: 'Giá mà có...', explain: '있으면 좋겠어.' }
      ],
      rewrites: [
        { prompt: 'Viết lại: "Giá mà có một ly cà phê thì tốt biết mấy."', expected: ['커피 한 잔만 있으면 좋겠어요.', '커피 한 잔만 있으면 좋겠어.'], explain: '커피 한 잔만 있으면 좋겠어요.' }
      ]
    }
  }
];
