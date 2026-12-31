// HangulNote — Extended Knowledge Base: Vocab Images, Social Grammar Tips, Reading Aloud, Running Man & Full TOPIK Sets

export const VOCAB_IMAGES = {
  '한국어': 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=480&auto=format&fit=crop&q=75',
  '학생': 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=480&auto=format&fit=crop&q=75',
  '학교': 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=480&auto=format&fit=crop&q=75',
  '도서관': 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=480&auto=format&fit=crop&q=75',
  '식당': 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=480&auto=format&fit=crop&q=75',
  '회사원': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=480&auto=format&fit=crop&q=75',
  '같이': 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=480&auto=format&fit=crop&q=75',
  '한국말': 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=480&auto=format&fit=crop&q=75',
  '좋다': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=480&auto=format&fit=crop&q=75',
  '약속': 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=480&auto=format&fit=crop&q=75',
  '연락': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=480&auto=format&fit=crop&q=75',
  '준비': 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=480&auto=format&fit=crop&q=75',
  '경험': 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=480&auto=format&fit=crop&q=75',
  '문화': 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=480&auto=format&fit=crop&q=75',
  '시간': 'https://images.unsplash.com/photo-1508962914676-12e889407f52?w=480&auto=format&fit=crop&q=75',
  '영화': 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=480&auto=format&fit=crop&q=75',
  '병원': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=480&auto=format&fit=crop&q=75',
  '서울역': 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=480&auto=format&fit=crop&q=75',
  '전화': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=480&auto=format&fit=crop&q=75',
  '여행': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=480&auto=format&fit=crop&q=75'
};

export const GRAMMAR_SOCIAL_TIPS = {
  g1: {
    goldenRule: 'N + 은/는 nhấn mạnh THÔNG TIN ĐẰNG SAU (vị ngữ / mô tả / so sánh), còn N + 이/가 nhấn mạnh CHÍNH CHỦ NGỮ đằng trước (AI / CÁI GÌ)!',
    searchQuery: 'phân biệt 은는 và 이가 tiếng Hàn',
    communityTips: [
      {
        platform: 'TikTok / YouTube',
        title: 'Quy tắc mũi tên trọng tâm (Focus Arrow)',
        body: '• "저는 학생이에요" → Trọng tâm đổ về ĐẰNG SAU ("là học sinh").\n• "제가 학생이에요" → Trọng tâm đổ vào CHỦ NGỮ ("CHÍNH TÔI mới là học sinh, không phải người khác").'
      },
      {
        platform: 'Facebook Cộng đồng tiếng Hàn',
        title: 'Mẹo "Kể chuyện cổ tích" cực dễ nhớ',
        body: 'Lần đầu nhắc tới nhân vật mới luôn dùng 이/가 ("옛날에 한 남자가 살았어요"). Từ câu thứ 2 trở đi, nhân vật đã biết rồi nên chuyển sang 은/는 ("그 남자는 착했어요").'
      },
      {
        platform: 'Video luyện nghe bản xứ',
        title: 'Sắc thái "nhưng mà..." ngầm của 은/는',
        body: 'Khi nói "맛은 있어요" (Vị thì ngon đấy...), người Hàn nghe là biết đằng sau bạn sắp chê thứ khác (giá đắt hoặc phục vụ chậm)!'
      }
    ]
  },
  g2: {
    goldenRule: 'N + 에 là "chấm tọa độ tĩnh / đích đến", còn N + 에서 là "sân khấu diễn ra hành động"!',
    searchQuery: 'phân biệt 에 và 에서 tiếng Hàn',
    communityTips: [
      {
        platform: 'TikTok',
        title: 'Mẹo tưởng tượng máy ảnh',
        body: 'Chụp ảnh tĩnh (ở đâu, đến đâu: 있다/없다/가다/오다) → dùng 에. Quay video có chuyển động hành động (ăn, học, gặp, mua) → dùng 에서.'
      },
      {
        platform: 'YouTube',
        title: 'Bẫy hay nhầm với 살다 & 일하다',
        body: '일하다 (làm việc) là hành động nên dùng 회사에서 일해요. Còn 있다 (ở công ty) chỉ vị trí nên dùng 회사에 있어요.'
      }
    ]
  },
  g3: {
    goldenRule: 'Mình muốn dùng "-고 싶다", người thứ 3 muốn BẮT BUỘC đổi thành "-고 싶어하다"!',
    searchQuery: 'cách dùng 고 싶다 và 고 싶어하다 tiếng Hàn',
    communityTips: [
      {
        platform: 'Facebook / TikTok',
        title: 'Vì sao không nói "민수 씨는 가고 싶어요"?',
        body: 'Người Hàn quan niệm bạn không thể chui vào đầu người khác để biết 100% cảm xúc bên trong họ, nên ngôi thứ 3 phải thêm "-어하다" (có vẻ/biểu hiện là muốn).'
      }
    ]
  },
  g4: {
    goldenRule: 'Vế sau có rủ rê/mệnh lệnh (-(으)세요, -자, -ㄹ까요) → CẤM dùng -아/어서, BẮT BUỘC dùng -(으)니까!',
    searchQuery: 'phân biệt 아어서 và 으니까 tiếng Hàn TOPIK',
    communityTips: [
      {
        platform: 'YouTube Luyện thi TOPIK',
        title: '3 KHÔNG của -아/어서',
        body: '1. KHÔNG chia quá khứ (았/었) trước -아서.\n2. KHÔNG đi với câu mệnh lệnh/rủ rê.\n3. LUÔN dùng -아/어서 với 감사합니다 / 미안해요 / 반갑습니다.'
      }
    ]
  },
  g5: {
    goldenRule: 'Nhớ cách chữ trước và sau "수" (갈 수 있어요) và đọc căng [-ㄹ 쑤]!',
    searchQuery: 'ngữ pháp 을 수 있다 cách dùng và biến âm',
    communityTips: [
      {
        platform: 'TikTok',
        title: 'Mẹo nói tự nhiên như người Hàn',
        body: 'Văn viết/TOPIK dùng "-(으)ㄹ 수 없어요", nhưng nói chuyện hằng ngày người Hàn chuộng "못 + V" cho nhanh gọn (VD: 오늘 못 가요!).'
      }
    ]
  }
};

export const READING_PASSAGES = [
  {
    id: 'read-1',
    title: 'Bài đọc 1: Một ngày của sinh viên ở Seoul (서울 대학생의 하루)',
    level: 'Sơ cấp 1 (TOPIK I)',
    source: 'Tiếng Hàn Tổng hợp 1 · Mở rộng',
    lines: [
      { kr: '저는 서울에서 한국어를 공부하는 베트남 학생입니다.', vi: 'Tôi là sinh viên Việt Nam đang học tiếng Hàn tại Seoul.' },
      { kr: '매일 아침 여덟 시에 학교에 갑니다.', vi: 'Mỗi sáng tôi đến trường lúc 8 giờ.' },
      { kr: '오전에는 교실에서 한국말을 배우고, 오후에는 도서관에서 책을 읽습니다.', vi: 'Buổi sáng tôi học tiếng Hàn ở lớp, còn buổi chiều tôi đọc sách ở thư viện.' },
      { kr: '저녁에는 친구와 같이 학교 앞 식당에서 밥을 먹습니다.', vi: 'Buổi tối tôi ăn cơm cùng bạn ở quán ăn trước cổng trường.' }
    ]
  },
  {
    id: 'read-2',
    title: 'Bài đọc 2: Kế hoạch cuối tuần cùng bạn thân (주말 약속)',
    level: 'Sơ cấp 1B (Giáo trình Seoul)',
    source: 'Giáo trình Seoul 1B · Bổ trợ',
    lines: [
      { kr: '이번 주말에 친한 친구와 약속이 있어요.', vi: 'Cuối tuần này tôi có hẹn với người bạn thân.' },
      { kr: '날씨가 정말 좋으니까 공원에서 같이 산책하고 싶어요.', vi: 'Vì thời tiết thật sự rất đẹp nên tôi muốn cùng đi dạo ở công viên.' },
      { kr: '오후에는 영화관에서 재미있는 한국 영화를 볼 거예요.', vi: 'Buổi chiều chúng tôi sẽ xem một bộ phim Hàn Quốc thú vị ở rạp chiếu phim.' },
      { kr: '도착하면 바로 연락하기로 했어요.', vi: 'Chúng tôi đã hẹn là khi nào tới nơi sẽ liên lạc ngay.' }
    ]
  },
  {
    id: 'read-3',
    title: 'Bài đọc 3: Văn hoá quán cà phê Hàn Quốc (한국의 카페 문화)',
    level: 'Trung cấp (TOPIK II)',
    source: 'Đọc hiểu TOPIK II · Đời sống',
    lines: [
      { kr: '한국 사람들은 식사 후에 카페에 가서 커피를 마시는 것을 좋아합니다.', vi: 'Người Hàn Quốc rất thích đến quán cà phê uống cà phê sau bữa ăn.' },
      { kr: '특히 겨울에도 차가운 아이스 아메리카노를 마시는 사람이 많습니다.', vi: 'Đặc biệt ngay cả mùa đông cũng có rất nhiều người uống Americano đá lạnh.' },
      { kr: '요즘은 카페에서 공부하거나 일하는 사람들도 쉽게 볼 수 있습니다.', vi: 'Gần đây cũng có thể dễ dàng nhìn thấy nhiều người học bài hoặc làm việc tại quán cà phê.' }
    ]
  },
  {
    id: 'read-4',
    title: 'Bài đọc 4 (SNU 1B · 9단원): Đi bệnh viện & Nghỉ ngơi (병원)',
    level: 'Sơ cấp 1B (서울대 한국어+)',
    source: 'SNU Korean+ 1B · Unit 9',
    lines: [
      { kr: '어제 저녁부터 목이 아프고 열이 조금 났습니다.', vi: 'Từ tối hôm qua cổ họng tôi bị đau và hơi sốt nhẹ.' },
      { kr: '오늘 아침에 학교 앞 병원에 가서 진찰을 받았습니다.', vi: 'Sáng nay tôi đã đến bệnh viện trước cổng trường để khám bệnh.' },
      { kr: '의사 선생님께서 약을 먹고 집에서 푹 쉬라고 하셨습니다.', vi: 'Bác sĩ dặn tôi hãy uống thuốc và nghỉ ngơi thật khoẻ ở nhà.' },
      { kr: '오늘은 무리하지 말고 따뜻한 물을 많이 마셔야 합니다.', vi: 'Hôm nay tôi không được gắng sức mà phải uống nhiều nước ấm.' }
    ]
  },
  {
    id: 'read-5',
    title: 'Bài đọc 5 (SNU 1B · 11단원): Kế hoạch đi Busan từ ga Seoul (교통)',
    level: 'Sơ cấp 1B (서울대 한국어+)',
    source: 'SNU Korean+ 1B · Unit 11',
    lines: [
      { kr: '이번 방학에 친구와 같이 부산에 여행을 가려고 합니다.', vi: 'Kỳ nghỉ này tôi dự định đi du lịch Busan cùng với bạn.' },
      { kr: '우리 집에서 서울역까지 지하철로 10분쯤 걸립니다.', vi: 'Từ nhà tôi đến ga Seoul đi tàu điện ngầm mất khoảng 10 phút.' },
      { kr: '서울역에서 KTX를 타면 부산까지 빠르고 편하게 갈 수 있습니다.', vi: 'Nếu bắt tàu KTX từ ga Seoul thì có thể đến Busan nhanh chóng và thoải mái.' }
    ]
  }
];

export const RUNNING_MAN_SCENES = [
  // ===== CẤP ĐỘ 1: DỄ (SƠ CẤP 1 · TOPIK I) =====
  {
    id: 'scene-easykorean-12',
    difficulty: 1,
    diffLabel: '🟢 Dễ · TOPIK I',
    title: 'Easy Korean! — 12 Hội thoại dễ cho người mới (Ngày xưa & Bây giờ)',
    source: 'Easy Korean! (@easykorean-k9b) · TOPIK I',
    level: 'Sơ cấp 1 (Khớp đủ 12 chương)',
    youtubeId: 'ORBBIb9S88s',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=ORBBIb9S88s',
    backdrop: '🌱',
    cultureNote: '12 hội thoại chậm, cực rõ chữ cho người mới luyện thì Quá khứ vs Hiện tại, khớp đúng 12 mốc giây trên video (0:00 → 25:12)!',
    lines: [
      { start: 0, end: 137, kr: '예전에는 컵라면을 자주 먹었는데 지금은 김치찌개를 직접 끓여 먹어요.', vi: '① (0:00) Từ mì ly sang canh kimchi: Trước đây tôi hay ăn mì ly nhưng bây giờ tôi tự nấu canh kimchi ăn.' },
      { start: 137, end: 274, kr: '어렸을 때 할머니와 같이 시장에 자주 갔어요.', vi: '② (2:17) Quầy hàng của bà ở chợ: Hồi nhỏ tôi thường cùng bà đi chợ.' },
      { start: 274, end: 403, kr: '전에는 한 시간 걸렸는데 지금은 십 분밖에 안 걸려요.', vi: '③ (4:34) Từ 1 tiếng còn 10 phút: Trước kia mất 1 tiếng nhưng giờ chỉ mất có 10 phút thôi.' },
      { start: 403, end: 534, kr: '조용했던 골목이 지금은 예쁜 카페 거리로 바뀌었어요.', vi: '④ (6:43) Con hẻm yên tĩnh xưa: Con hẻm từng yên tĩnh giờ đã biến thành phố cà phê xinh đẹp.' },
      { start: 534, end: 672, kr: '예전에는 달리기를 싫어했는데 요즘은 매일 아침 뛰어요.', vi: '⑤ (8:54) Người từng ghét chạy bộ: Trước đây tôi ghét chạy bộ nhưng dạo này sáng nào cũng chạy.' },
      { start: 672, end: 814, kr: '엄마, 걱정하지 마세요. 저 이제 정말 괜찮아요.', vi: '⑥ (11:12) Mẹ ơi con ổn rồi: Mẹ ơi đừng lo lắng nhé. Bây giờ con thật sự ổn rồi.' },
      { start: 814, end: 952, kr: '오랜만에 동창회에 갔는데 친구들이 많이 변했어요.', vi: '⑦ (13:34) Họp lớp bất ngờ: Lâu rồi tôi mới đi họp lớp mà bạn bè thay đổi nhiều quá.' },
      { start: 952, end: 1094, kr: '전에는 달콤한 라떼를 마셨는데 요즘은 아이스 아메리카노만 마셔요.', vi: '⑧ (15:52) Từ Latte ngọt sang Americano đá: Trước tôi uống Latte ngọt nhưng giờ chỉ uống Americano đá thôi.' },
      { start: 1094, end: 1239, kr: '할아버지께서 처음으로 카카오톡 메시지를 보내셨어요.', vi: '⑨ (18:14) Tin nhắn KakaoTalk đầu tiên của ông: Ông tôi lần đầu tiên tự gửi tin nhắn KakaoTalk.' },
      { start: 1239, end: 1369, kr: '이 사진 속에 있는 아기가 바로 저예요.', vi: '⑩ (20:39) Em bé trong tấm ảnh này: Em bé ở trong tấm ảnh này chính là tôi đấy.' },
      { start: 1369, end: 1512, kr: '처음 한국에 왔을 때는 메뉴판을 못 읽었어요.', vi: '⑪ (22:49) Không đọc được thực đơn: Lúc mới sang Hàn tôi đã không đọc được thực đơn.' },
      { start: 1512, end: 1650, kr: '모퉁이에 있던 작은 편의점이 아직도 거기에 있어요.', vi: '⑫ (25:12) Cửa hàng tiện lợi ở góc phố: Cửa hàng tiện lợi nhỏ ở góc phố vẫn còn ở đó.' }
    ]
  },
  {
    id: 'scene-cafe-beg',
    difficulty: 1,
    diffLabel: '🟢 Dễ · Sơ cấp 1',
    title: 'Shadowing cho người mới: Hội thoại Quán cà phê tốc độ chậm',
    source: 'Korean with Ina · Beginner Cafe Dialogue',
    level: 'Sơ cấp 1 (A1–A2 · Tốc độ chậm)',
    youtubeId: '70xrjnXJmng',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=70xrjnXJmng',
    backdrop: '🎧',
    cultureNote: 'Video thiết kế chuyên cho người mới luyện Shadowing gọi đồ uống tại quán cà phê Hàn Quốc. Bật phụ đề CC tiếng Hàn ngay trên video để nhại theo từng nhịp!',
    lines: [
      { start: 0, end: 35, kr: '어서 오세요! 무엇을 도와드릴까요?', vi: 'Xin chào quý khách! Tôi có thể giúp gì cho bạn ạ?' },
      { start: 35, end: 75, kr: '따뜻한 카페라떼 한 잔 주세요.', vi: 'Cho tôi một ly Cafe Latte nóng ạ.' },
      { start: 75, end: 115, kr: '여기서 드시고 가세요, 아니면 가져가세요?', vi: 'Bạn dùng tại quán hay mang đi ạ?' },
      { start: 115, end: 155, kr: '잠시만 기다려 주세요. 금방 준비해 드릴게요.', vi: 'Vui lòng đợi một chút ạ. Tôi sẽ chuẩn bị ngay cho bạn.' }
    ]
  },

  // ===== CẤP ĐỘ 2: TRUNG BÌNH (SƠ – TRUNG CẤP) =====
  {
    id: 'scene-teukiteuki-radio',
    difficulty: 2,
    diffLabel: '🟡 Trung bình · Radio',
    title: 'Radio Tiếng Hàn (TeukiTeuki): "오늘도 아침에 시작할 수 있어서 감사하다."',
    source: 'TeukiTeuki 한국어 (@teukiteuki_korean) · Giọng nữ',
    level: 'Sơ – Trung cấp (Giọng Radio êm, rõ phát âm)',
    youtubeId: 'WCx18lyfKUU',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=WCx18lyfKUU',
    backdrop: '📻',
    cultureNote: 'Radio luyện nghe & shadowing buổi sáng giọng nữ chậm rãi, truyền cảm: luyện ngữ điệu hạ giọng êm ái, nối âm mượt và mẫu câu biết ơn -(아/어)서 감사하다.',
    lines: [
      { start: 0, end: 22, kr: '오늘도 아침에 시작할 수 있어서 감사하다.', vi: 'Thật biết ơn vì hôm nay mình lại có thể bắt đầu một buổi sáng mới.' },
      { start: 22, end: 45, kr: '오늘도 감사한 일이 가득한 하루를 시작한다.', vi: 'Hôm nay mình lại bắt đầu một ngày tràn ngập những điều đáng biết ơn.' },
      { start: 45, end: 70, kr: '눈을 뜨고 숨을 쉴 수 있다는 것이 얼마나 소중한 일인지 모른다.', vi: 'Không biết việc mở mắt ra và được hít thở là điều quý giá nhường nào.' },
      { start: 70, end: 98, kr: '작은 일에도 고맙다고 말할 수 있는 마음이 나를 행복하게 만든다.', vi: 'Tấm lòng biết nói lời cảm ơn ngay cả với những điều nhỏ bé làm mình trở nên hạnh phúc.' },
      { start: 98, end: 128, kr: '오늘 만나는 모든 사람들에게 따뜻한 미소를 건네고 싶다.', vi: 'Mình muốn trao một nụ cười ấm áp đến tất cả những người mình gặp hôm nay.' },
      { start: 128, end: 165, kr: '지금 이 순간을 소중히 여기며 행복한 하루를 보내자.', vi: 'Hãy trân trọng khoảnh khắc ngay lúc này và trải qua một ngày thật hạnh phúc nhé.' }
    ]
  },
  {
    id: 'scene-kdrama-20',
    difficulty: 2,
    diffLabel: '🟡 Trung bình · K-Drama',
    title: 'K-Drama & Phim Hàn: 20 câu nói cửa miệng (Khớp đúng từng giây!)',
    source: 'Tingssam · K-Drama Real Scenes (20 tập)',
    level: 'Sơ - Trung cấp (Khớp 100% video)',
    youtubeId: 'NRwh9w5S2_c',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=NRwh9w5S2_c',
    backdrop: '🎬',
    cultureNote: 'Mỗi câu dưới đây khớp ĐÚNG CHƯƠNG & GIÂY trên video K-Drama (từ 0:00 đến 10:35). Bấm ▶ Phát câu này để nhảy đúng đoạn phim có câu đó!',
    lines: [
      { start: 0, end: 37, kr: '밥 먹었어요?', vi: 'DAY 1 (0:00): Bạn đã ăn cơm chưa? (Câu chào thân mật phổ biến nhất ở Hàn)' },
      { start: 37, end: 79, kr: '잘 지냈어요?', vi: 'DAY 2 (0:37): Dạo này bạn có khỏe không? / Bạn vẫn ổn chứ?' },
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
      { start: 393, end: 422, kr: '그렇죠?', vi: 'DAY 13 (6:33): Đúng không nào? (I know, right?)' },
      { start: 422, end: 443, kr: '진짜요? 정말요?', vi: 'DAY 14 (7:02): Thật sao? Thật á?' },
      { start: 443, end: 469, kr: '글쎄요.', vi: 'DAY 15 (7:23): Để xem đã / Tôi cũng không chắc nữa.' },
      { start: 469, end: 498, kr: '아무거나 괜찮아요.', vi: 'DAY 16 (7:49): Cái gì cũng được.' },
      { start: 498, end: 533, kr: '알아서 해요.', vi: 'DAY 17 (8:18): Tự lo liệu / Tự quyết đi.' },
      { start: 533, end: 556, kr: '당연하죠.', vi: 'DAY 18 (8:53): Đương nhiên rồi!' },
      { start: 556, end: 598, kr: '어쩐지 오늘은 이상하게 전화기가 조용합니다.', vi: 'DAY 19 (9:16): Hèn gì hôm nay điện thoại yên ắng lạ thường.' },
      { start: 598, end: 635, kr: '잘한 짓은 아니지만 그럴 수도 있지.', vi: 'DAY 20 (9:58): Dù không hay ho gì nhưng cũng có thể xảy ra như vậy mà.' }
    ]
  },
  {
    id: 'scene-ttmik-vlog',
    difficulty: 2,
    diffLabel: '🟡 Trung bình · Vlog',
    title: 'Vlog Seoul: Đi Taxi, Quán cà phê & Cửa hàng tiện lợi (TTMIK)',
    source: 'Talk To Me In Korean · Real Vlog (Khớp mốc ngữ pháp)',
    level: 'Sơ cấp 1B–2 (Du lịch & Đời sống)',
    youtubeId: '_7fhtMzAfOM',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=_7fhtMzAfOM',
    backdrop: '🚕',
    cultureNote: 'Mỗi câu khớp ĐÚNG MỐC GIÂY điểm ngữ pháp cốt lõi được TTMIK gắn trong video: -(으)ㄹ 거예요 (0:49), -겠- (1:15), -잖아요 (2:29), -지요 (4:28), -네요 (4:41).',
    lines: [
      { start: 0, end: 49, kr: '안녕하세요, 서울역으로 가 주세요.', vi: '(0:00) Bắt đầu Vlog đi Taxi ở Seoul: Xin chào, làm ơn chở tôi đến ga Seoul.' },
      { start: 49, end: 75, kr: '오늘 카페에 가서 커피를 마실 거예요.', vi: '(0:49) Điểm ngữ pháp -(으)ㄹ 거예요: Hôm nay tôi sẽ đi quán cà phê uống cà phê.' },
      { start: 75, end: 149, kr: '아이스 아메리카노 한 잔 주세요. 맛있겠어요!', vi: '(1:15) Điểm ngữ pháp -겠-: Cho tôi 1 ly Americano đá. Trông ngon quá!' },
      { start: 149, end: 268, kr: '편의점이 진짜 편하잖아요.', vi: '(2:29) Điểm ngữ pháp -잖아요: Cửa hàng tiện lợi thật sự rất tiện mà, đúng không?' },
      { start: 268, end: 281, kr: '여기가 정말 좋지요?', vi: '(4:28) Điểm ngữ pháp -지요?: Ở đây thật sự rất tuyệt đúng không nào?' },
      { start: 281, end: 320, kr: '와, 날씨가 정말 좋네요!', vi: '(4:41) Điểm ngữ pháp -네요: Oa, thời tiết thật sự đẹp quá đi!' }
    ]
  },

  // ===== CẤP ĐỘ 3: KHÓ (TRUNG CẤP · TỐC ĐỘ BẢN XỨ) =====
  {
    id: 'scene-daily-10',
    difficulty: 3,
    diffLabel: '🔴 Khó · Trung cấp',
    title: '10 Tình huống đời sống Hàn Quốc (Khớp đúng từng chương)',
    source: 'Everyday Korean · 10 Daily Conversations',
    level: 'Sơ cấp 2 – Trung cấp (Khớp 100% chương)',
    youtubeId: 'vEHcNGEsVDo',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=vEHcNGEsVDo',
    backdrop: '☕',
    cultureNote: '10 tình huống thực tế khớp ĐÚNG MỐC GIÂY trên video (0:00 đến 14:47): Ngủ quên, Hết pin, Mất Wi-Fi, Giao nhầm hàng, Trễ hẹn, Rơi ví...',
    lines: [
      { start: 0, end: 88, kr: '늦잠 자서 회사에 지각했어요.', vi: '① (0:00) Ngủ quên & Đi làm muộn: Vì ngủ quên nên tôi đã đi làm muộn.' },
      { start: 88, end: 179, kr: '갑자기 휴대폰 배터리가 다 나갔어요.', vi: '② (1:28) Điện thoại hết pin đột ngột: Đột nhiên điện thoại tôi hết sạch pin.' },
      { start: 179, end: 268, kr: '와이파이가 자꾸 끊겨요.', vi: '③ (2:59) Wi-Fi cứ bị ngắt: Mạng Wi-Fi cứ bị rớt liên tục.' },
      { start: 268, end: 357, kr: '택배가 다른 주소로 잘못 배송됐어요.', vi: '④ (4:28) Giao nhầm địa chỉ: Bưu kiện bị giao nhầm sang địa chỉ khác rồi.' },
      { start: 357, end: 449, kr: '현관 비밀번호를 깜빡 잊어버렸어요.', vi: '⑤ (5:57) Quên mật khẩu cửa: Tôi lỡ quên mất mật khẩu khoá cửa rồi.' },
      { start: 449, end: 532, kr: '죄송해요, 약속 시간에 조금 늦을 것 같아요.', vi: '⑥ (7:29) Trễ giờ hẹn: Xin lỗi, chắc tôi sẽ đến trễ giờ hẹn một chút.' },
      { start: 532, end: 617, kr: '저기요, 주문한 음식이 잘못 나왔어요.', vi: '⑦ (8:52) Giao nhầm món ăn: Cho hỏi, món ăn tôi gọi bị mang nhầm rồi ạ.' },
      { start: 617, end: 706, kr: '지갑을 잃어버려서 찾고 있어요.', vi: '⑧ (10:17) Tìm ví bị mất: Tôi bị mất ví nên đang đi tìm.' },
      { start: 706, end: 795, kr: '세탁기가 갑자기 멈췄어요.', vi: '⑨ (11:46) Máy giặt ngừng chạy: Máy giặt đột nhiên dừng lại không chạy nữa.' },
      { start: 795, end: 887, kr: '점심에는 커피까지 쏟고 퇴근할 때는 버스까지 놓쳤어요.', vi: '⑩ (13:15) Ngày xui xẻo: Trưa thì làm đổ cà phê, tan làm lại lỡ cả xe buýt.' }
    ]
  },
  {
    id: 'scene-rm-2',
    difficulty: 3,
    diffLabel: '🔴 Khó · Bản xứ nhanh',
    title: 'Running Man EP403 — Kwang Soo gọi U-IE mua cà phê & Xé bảng tên',
    source: 'SBS Running Man · Clip kinh điển',
    level: 'Trung cấp (Tốc độ bản xứ)',
    youtubeId: 'RHGuuMCKZpo',
    youtubeSearchUrl: 'https://www.youtube.com/watch?v=RHGuuMCKZpo',
    backdrop: '🏃‍♂️',
    cultureNote: 'Bối cảnh thật của clip EP403: Lee Kwang Soo gọi điện nhờ U-IE đến gấp nhưng giải thích qua loa, U-IE vẫn chu đáo mua cà phê mang tới khiến cả đoàn bất ngờ!',
    lines: [
      { start: 0, end: 25, kr: '뭐야, 빨리 와요! 빨리 와 봐요!', vi: '(0:00) Cái gì thế, mau tới đây! Mau tới đây xem đi!' },
      { start: 25, end: 65, kr: '자세한 설명을 안 했어요. 커피 한 잔만 있으면 좋겠어.', vi: '(0:25) Anh ấy không giải thích chi tiết gì cả. Giá mà có một ly cà phê thì tốt biết mấy.' },
      { start: 65, end: 115, kr: '우와, 진짜 커피를 다 사 가지고 왔어요!', vi: '(1:05) Ôi trời, U-IE mua hết cà phê mang tới thật luôn kìa!' },
      { start: 115, end: 170, kr: '일단 사진 찍고 가자! 우리 이름표 떼기 해야 돼!', vi: '(1:55) Trước mắt chụp ảnh rồi đi nào! Chúng ta phải chơi xé bảng tên!' }
    ]
  }
];

export const EXPANDED_TOPIK_SETS = {
  topik1_83: {
    id: 'topik1_83',
    badge: 'TOPIK I · Kỳ 83',
    title: 'Đề thi thử TOPIK I (Tổng hợp chuẩn Kỳ 83 — Nghe & Đọc)',
    durationMinutes: 25,
    questions: [
      { id: '83-1', skill: 'Nghe (듣기)', audioText: '여기가 도서관이에요?', prompt: 'Nghe câu hỏi và chọn câu trả lời đúng nhất:', options: ['네, 도서관이에요.', '아니요, 학교에 가요.', '네, 책을 좋아해요.', '아니요, 학생이 많아요.'], answer: 0, explain: '"여기가 도서관이에요?" (Đây là thư viện phải không?) → "네, 도서관이에요."' },
      { id: '83-2', skill: 'Nghe (듣기)', audioText: '내일 오후에 시간이 있어요? 같이 영화 볼까요?', prompt: 'Người nói rủ làm gì vào chiều mai?', options: ['Đi thư viện đọc sách', 'Cùng đi xem phim', 'Đi ăn cơm ở nhà hàng', 'Gặp giáo viên'], answer: 1, explain: '"같이 영화 볼까요?" = Chúng ta cùng xem phim nhé?' },
      { id: '83-3', skill: 'Nghe (듣기)', audioText: '아이스 아메리카노 한 잔 주세요. 여기서 마실게요.', prompt: 'Cuộc hội thoại này diễn ra ở đâu?', options: ['병원 (Bệnh viện)', '도서관 (Thư viện)', '카페 (Quán cà phê)', '은행 (Ngân hàng)'], answer: 2, explain: 'Gọi "아이스 아메리카노 한 잔" (1 ly Americano đá) → ở quán cà phê.' },
      { id: '83-4', skill: 'Nghe (듣기)', audioText: '주말에 뭐 했어요? 집에서 푹 쉬었어요.', prompt: 'Cuối tuần người nói đã làm gì?', options: ['Đi du lịch Seoul', 'Nghỉ ngơi thoải mái ở nhà', 'Đi mua sắm cùng bạn', 'Học bài ở trường'], answer: 1, explain: '"집에서 푹 쉬었어요" = Đã nghỉ ngơi thoải mái ở nhà.' },
      { id: '83-5', skill: 'Đọc (Tiểu từ)', prompt: '저는 매일 도서관(   ) 한국어를 공부해요.', options: ['에', '에서', '으로', '하고'], answer: 1, explain: 'Hành động học (공부해요) diễn ra tại thư viện → dùng 에서.' },
      { id: '83-6', skill: 'Đọc (Tiểu từ)', prompt: '누가 이 음식을 만들었어요? — 제 동생(   ) 만들었어요.', options: ['은', '는', '이', '가'], answer: 2, explain: 'Trả lời "Ai (누가)?" nhấn mạnh chủ ngữ → dùng 이/가. "동생" có patchim → 이.' },
      { id: '83-7', skill: 'Đọc (Biến âm)', prompt: 'Cách phát âm đúng của từ "한국말" là gì?', options: ['[한국말]', '[한구말]', '[한궁말]', '[한군말]'], answer: 2, explain: 'Mũi hoá (비음화): ㄱ + ㅁ → ㅇ + ㅁ → [한궁말].' },
      { id: '83-8', skill: 'Đọc (Từ vựng)', prompt: 'Chọn từ trái nghĩa với "크다" (to/lớn):', options: ['많다', '작다', '좋다', '멀다'], answer: 1, explain: '크다 (to) ↔ 작다 (nhỏ).' },
      { id: '83-9', skill: 'Đọc (Ngữ pháp)', prompt: '제 친구는 한국에 여행을 가(   ).', options: ['고 싶어요', '고 싶어해요', '고 싶습니다', '고 싶었어요'], answer: 1, explain: 'Chủ ngữ ngôi thứ 3 ("제 친구") dùng -고 싶어해요.' },
      { id: '83-10', skill: 'Đọc (Hiểu đoạn văn)', prompt: 'Đọc đoạn sau: "저는 베트남 사람입니다. 한국 문화가 좋아서 한국어를 배웁니다. 매일 1시간씩 연습합니다." Ý nào ĐÚNG?', options: ['Người viết sống ở Hàn Quốc.', 'Người viết học tiếng Hàn vì thích văn hoá Hàn.', 'Người viết chỉ học vào cuối tuần.', 'Người viết là giáo viên.'], answer: 1, explain: '"한국 문화가 좋아서 한국어를 배웁니다" = Học tiếng Hàn vì thích văn hoá Hàn.' }
    ]
  },
  topik1_91: {
    id: 'topik1_91',
    badge: 'TOPIK I · Kỳ 91',
    title: 'Đề thi thử TOPIK I (Tổng hợp chuẩn Kỳ 91 — Phản xạ & Đọc)',
    durationMinutes: 20,
    questions: [
      { id: '91-1', skill: 'Nghe (듣기)', audioText: '실례지만 화장실이 어디에 있어요? 저기 엘리베이터 옆에 있어요.', prompt: 'Nhà vệ sinh ở đâu?', options: ['Bên cạnh thang máy', 'Trước cổng trường', 'Trong nhà hàng', 'Ở tầng 1'], answer: 0, explain: '"엘리베이터 옆에 있어요" = Ở bên cạnh thang máy.' },
      { id: '91-2', skill: 'Nghe (듣기)', audioText: '비가 많이 오니까 우산을 꼭 챙기세요.', prompt: 'Vì sao người nói dặn mang ô?', options: ['Vì trời nắng gắt', 'Vì trời mưa nhiều', 'Vì gió thổi mạnh', 'Vì tuyết rơi'], answer: 1, explain: '"비가 많이 오니까" = Vì trời mưa nhiều.' },
      { id: '91-3', skill: 'Đọc (Ngữ pháp)', prompt: '오늘 저녁에 시간이 없(   ) 내일 만납시다.', options: ['어서', '으니까', '지만', '고'], answer: 1, explain: 'Vế sau là câu rủ rê (-ㅂ시다) → bắt buộc dùng -(으)니까 → 없으니까.' },
      { id: '91-4', skill: 'Đọc (Biến âm)', prompt: 'Từ nào phát âm theo quy tắc Lỏng hoá (유음화)?', options: ['학교 [학꾜]', '같이 [가치]', '연락 [열락]', '국물 [궁물]'], answer: 2, explain: '연락 (ㄴ + ㄹ → ㄹ + ㄹ) → [열락] là lỏng hoá.' },
      { id: '91-5', skill: 'Đọc (Từ vựng)', prompt: '아침에 일어나서 세수를 하고 옷을 (   ).', options: ['먹어요', '입어요', '마셔요', '신어요'], answer: 1, explain: '옷을 입다 = mặc quần áo.' },
      { id: '91-6', skill: 'Đọc (Hiểu thông báo)', prompt: 'Thông báo: "도서관에서는 음식을 먹을 수 없습니다. 휴대전화는 진동으로 해 주세요." Điều nào ĐÚNG?', options: ['Có thể ăn nhẹ trong thư viện.', 'Không được ăn uống trong thư viện.', 'Phải tắt nguồn điện thoại hoàn toàn.', 'Thư viện đóng cửa vào Chủ nhật.'], answer: 1, explain: '"음식을 먹을 수 없습니다" = Không thể ăn thức ăn trong thư viện.' },
      { id: '91-7', skill: 'Đọc (Ngữ pháp)', prompt: '어제 너무 피곤(   ) 일찍 잤어요.', options: ['해서', '하니까', '했어서', '하지만'], answer: 0, explain: 'Nguyên nhân khách quan ở quá khứ không chia thì trước -아서/어서 → 피곤해서.' },
      { id: '91-8', skill: 'Đọc (Hán-Hàn)', prompt: 'Từ "회사원" (Hội Xã Viên) có nghĩa là gì?', options: ['Giáo viên', 'Nhân viên công ty', 'Bác sĩ bệnh viện', 'Chủ quán ăn'], answer: 1, explain: '회사 (công ty) + 원 (viên) = Nhân viên công ty.' }
    ]
  },
  topik2_83: {
    id: 'topik2_83',
    badge: 'TOPIK II · Kỳ 83',
    title: 'Đề thi thử TOPIK II (Cấp 3–4 — Ngữ pháp, Đọc hiểu & Viết 51–52)',
    durationMinutes: 25,
    questions: [
      { id: '283-1', skill: 'Ngữ pháp trung cấp', prompt: '날씨가 많이 추워졌(   ) 따뜻한 옷을 꼭 챙겨 입으세요.', options: ['어서', '으니까', '지만', '도록'], answer: 1, explain: 'Trước có quá khứ 졌- và sau là mệnh lệnh -세요 → dùng -(으)니까.' },
      { id: '283-2', skill: 'Từ vựng Hán-Hàn', prompt: '새로운 회사에 지원하기 전에 면접을 철저히 (   ) 해야 한다.', options: ['약속', '준비', '도서관', '시간'], answer: 1, explain: '면접을 준비하다 = chuẩn bị phỏng vấn.' },
      { id: '283-3', skill: 'Biến âm & Chính tả', prompt: 'Cặp từ nào áp dụng quy tắc Vòm hoá (구개음화)?', options: ['학교 → [학꾜]', '설날 → [설랄]', '같이 → [가치]', '국물 → [궁물]'], answer: 2, explain: '같이 → [가치] (ㅌ + 이 → 치).' },
      { id: '283-4', skill: 'Ngữ pháp trung cấp', prompt: '한국에 온 지 벌써 1년이 (   ).', options: ['되었어요', '갔어요', '했어요', '왔어요'], answer: 0, explain: 'Cấu trúc "-(으)ㄴ 지 + thời gian + 되다" = Đã được bao lâu kể từ khi...' },
      { id: '283-5', skill: 'Viết (Câu 51)', prompt: 'Hoàn thành thông báo: "한국어 말하기 대회 참가를 원하는 학생은 수요일까지 (   ). (đăng ký / 신청하다)"', options: ['신청해', '신청하시기 바랍니다', '신청하고 싶어', '신청했어서'], answer: 1, explain: 'Thông báo trang trọng câu 51 TOPIK II dùng "-(으)시기 바랍니다".' },
      { id: '283-6', skill: 'Viết (Câu 52)', prompt: 'Điền văn viết (-는다/다): "스마트폰은 편리하지만 너무 오래 사용하면 눈에 좋지 (   )."', options: ['않아요', '않는다', '않습니다', '않아서'], answer: 1, explain: 'Câu 52 TOPIK II bắt buộc dùng văn viết thể thông thường: 좋지 않다 → 좋지 않는다 / 않다 (với tính từ 좋지 않다).' },
      { id: '283-7', skill: 'Đọc hiểu', prompt: 'Đọc đoạn sau: "최근 1인 가구가 증가하면서 소포장 식품의 판매량이 크게 늘고 있다." Lý do thực phẩm đóng gói nhỏ tăng mạnh là gì?', options: ['Do giá thực phẩm giảm', 'Do số hộ gia đình 1 người tăng lên', 'Do người dân ít nấu ăn', 'Do siêu thị mở rộng'], answer: 1, explain: '"1인 가구가 증가하면서" = Cùng với việc hộ gia đình 1 người gia tăng.' },
      { id: '283-8', skill: 'Ngữ pháp dễ nhầm', prompt: 'Sự khác biệt sắc thái của "저는 커피는 마셔요" (dùng 는) là gì?', options: ['Nhấn mạnh chính tôi uống', 'Hàm ý so sánh: cà phê thì uống (nhưng đồ uống khác có thể không)', 'Chỉ hành động đã kết thúc', 'Không có nghĩa khác biệt'], answer: 1, explain: 'Dùng 은/는 ở tân ngữ (커피는) tạo sắc thái đối chiếu/nhấn mạnh vế tương phản.' }
    ]
  },
  topik2_91: {
    id: 'topik2_91',
    badge: 'TOPIK II · Kỳ 91',
    title: 'Đề thi thử TOPIK II (Cấp 4–5 — Đọc báo & Viết học thuật)',
    durationMinutes: 25,
    questions: [
      { id: '291-1', skill: 'Ngữ pháp cao cấp', prompt: '아무리 바쁘(   ) 아침 식사는 거르지 않는 것이 좋다.', options: ['더라도', '느라고', '자마자', '기 때문에'], answer: 0, explain: '"아무리 ~더라도" = Dù có ... đến mấy đi nữa.' },
      { id: '291-2', skill: 'Ngữ pháp trung cấp', prompt: '어제 밤늦게까지 시험 공부를 하(   ) 오늘 아침에 늦잠을 잤다.', options: ['느라고', '려고', '도록', '거든'], answer: 0, explain: '"-느라고" chỉ nguyên nhân gây ra kết quả tiêu cực phía sau (vì mải làm A nên bị B).' },
      { id: '291-3', skill: 'Từ vựng học thuật', prompt: 'Chọn từ đồng nghĩa với "늘다" (tăng lên) trong bài viết biểu đồ câu 53:', options: ['감소하다', '증가하다', '유지하다', '중단하다'], answer: 1, explain: '늘다 = 증가하다 (tăng lên) ↔ 감소하다 (giảm xuống).' },
      { id: '291-4', skill: 'Đọc hiểu', prompt: '"독서는 지식을 쌓을 뿐만 아니라 타인의 감정을 이해하는 공감 능력도 키워 준다." Đọc sách giúp ích điều gì?', options: ['Chỉ giúp tăng kiến thức', 'Vừa tích luỹ kiến thức vừa nuôi dưỡng khả năng đồng cảm', 'Giúp ngủ ngon hơn', 'Thay thế giao tiếp xã hội'], answer: 1, explain: '"-ㄹ 뿐만 아니라 ... -도" = Không chỉ ... mà còn ...' },
      { id: '291-5', skill: 'Viết (Câu 53 biểu đồ)', prompt: 'Mẫu câu chuẩn để mở đầu bài phân tích biểu đồ TOPIK câu 53 là:', options: ['조사한 결과 다음과 같이 나타났다.', '조사해서 진짜 놀랐어요.', '조사하니까 재미있어요.', '조사하고 싶어요.'], answer: 0, explain: '"~을/를 조사한 결과 다음과 같이 나타났다" là câu mở bài chuẩn điểm cao câu 53.' },
      { id: '291-6', skill: 'Ngữ pháp', prompt: '집에 도착하(   ) 손을 깨끗이 씻어야 한다.', options: ['자마자', '는 바람에', '는 대신에', '을 뻔했다'], answer: 0, explain: '"-자마자" = Ngay sau khi (vừa về tới nhà là phải rửa tay ngay).' }
    ]
  }
};

export const LESSON_READING_TESTS = {
  default: {
    passageKr: '저는 매일 한국어를 공부합니다. 아침에는 단어를 외우고, 저녁에는 도서관에서 문법을 연습합니다. 주말에는 친구와 같이 한국 영화를 보면서 발음을 따라 말합니다.',
    passageVi: 'Mỗi ngày tôi đều học tiếng Hàn. Buổi sáng tôi thuộc từ vựng, buổi tối tôi luyện ngữ pháp ở thư viện. Cuối tuần tôi vừa xem phim Hàn cùng bạn vừa nói theo phát âm.',
    question: 'Buổi tối người viết làm gì?',
    options: ['Thuộc từ vựng ở nhà', 'Luyện ngữ pháp ở thư viện', 'Xem phim Hàn ở rạp', 'Đi ăn cùng bạn'],
    answer: 1,
    explain: '"저녁에는 도서관에서 문법을 연습합니다" = Buổi tối luyện ngữ pháp ở thư viện.',
    rewritePrompt: 'Hãy tự viết lại câu sau sang dạng lịch sự (-아/어요) hoặc đặt 1 câu tương tự bằng từ vựng bài học:',
    rewriteSource: '저는 학교에 갑니다. (Đổi sang đuôi -아/어요 hoặc viết 1 câu nói bạn đi đâu hôm nay)',
    rewriteTargetWord: { korean: '학교', meaning: 'trường học', examples: [{ kr: '저는 오늘 학교에 가요.', vi: 'Hôm nay tôi đến trường.' }] }
  },
  'b1-1': {
    passageKr: '안녕하세요! 저는 민수입니다. 한국 사람이고 대학교 학생입니다. 제 친구 란 씨는 베트남 사람이고 회사원입니다. 우리는 같이 한국어를 공부합니다.',
    passageVi: 'Xin chào! Tôi là Minsu. Tôi là người Hàn Quốc và là sinh viên đại học. Bạn tôi Lan là người Việt Nam và là nhân viên công ty. Chúng tôi cùng học tiếng Hàn.',
    question: 'Nghề nghiệp của bạn Lan (란 씨) là gì?',
    options: ['Sinh viên đại học', 'Giáo viên', 'Nhân viên công ty', 'Bác sĩ'],
    answer: 2,
    explain: '"란 씨는 베트남 사람이고 회사원입니다" = Lan là nhân viên công ty.',
    rewritePrompt: 'Tự giới thiệu tên, quốc tịch và nghề nghiệp của bạn bằng tiếng Hàn (dùng 은/는 và 이에요/예요):',
    rewriteSource: 'Mẫu gợi ý: 저는 [Tên]이에요/예요. 베트남 사람이에요.',
    rewriteTargetWord: { korean: '학생', meaning: 'học sinh/sinh viên', examples: [{ kr: '저는 베트남 사람이고 학생이에요.', vi: 'Tôi là người Việt Nam và là sinh viên.' }] }
  },
  'b1-2': {
    passageKr: '우리 학교는 집에서 아주 가깝습니다. 학교 안에 큰 도서관과 식당이 있습니다. 학생들은 도서관에서 조용히 책을 읽습니다.',
    passageVi: 'Trường chúng tôi rất gần nhà. Bên trong trường có thư viện lớn và nhà hàng. Học sinh đọc sách yên tĩnh ở thư viện.',
    question: 'Bên trong trường có những địa điểm nào?',
    options: ['Bệnh viện và công viên', 'Thư viện và nhà hàng', 'Rạp phim và quán cà phê', 'Ngân hàng và hiệu sách'],
    answer: 1,
    explain: '"학교 안에 큰 도서관과 식당이 있습니다" = Có thư viện lớn và nhà hàng.',
    rewritePrompt: 'Viết 1 câu mô tả nơi bạn đang học/làm việc dùng tiểu từ 에 hoặc 에서:',
    rewriteSource: 'Gợi ý: 도서관에서 책을 읽어요 / 학교에 있어요.',
    rewriteTargetWord: { korean: '도서관', meaning: 'thư viện', examples: [{ kr: '저는 도서관에서 한국어를 공부해요.', vi: 'Tôi học tiếng Hàn ở thư viện.' }] }
  },
  'snu-9': {
    passageKr: '어제부터 감기에 걸려서 머리가 아프고 기침이 납니다. 그래서 오늘 아침에 병원에 갔습니다. 의사 선생님께서 약을 먹고 집에서 푹 쉬라고 하셨습니다.',
    passageVi: 'Từ hôm qua tôi bị cảm nên đau đầu và ho. Vì vậy sáng nay tôi đã đến bệnh viện. Bác sĩ dặn tôi uống thuốc và nghỉ ngơi khoẻ ở nhà.',
    question: 'Bác sĩ đã khuyên người viết làm gì?',
    options: ['Đi học đầy đủ', 'Uống thuốc và nghỉ ngơi ở nhà', 'Đi du lịch Busan', 'Uống cà phê đá'],
    answer: 1,
    explain: '"약을 먹고 집에서 푹 쉬라고 하셨습니다" = Dặn uống thuốc và nghỉ ngơi ở nhà.',
    rewritePrompt: 'Viết 1 câu khuyên bạn bè khi bị ốm (dùng -(으)세요 hoặc -지 마세요):',
    rewriteSource: 'Gợi ý: 약을 먹고 푹 쉬세요. / 찬 물을 마시지 마세요.',
    rewriteTargetWord: { korean: '병원', meaning: 'bệnh viện', examples: [{ kr: '많이 아프면 꼭 병원에 가세요.', vi: 'Nếu đau nhiều nhất định hãy đến bệnh viện nhé.' }] }
  },
  'snu-11': {
    passageKr: '이번 방학에 친구와 부산에 가려고 합니다. 서울역에서 KTX를 타면 2시간 반쯤 걸립니다. 부산에서 맛있는 해산물도 먹고 바다도 보고 싶습니다.',
    passageVi: 'Kỳ nghỉ này tôi định đi Busan cùng bạn. Nếu đi KTX từ ga Seoul thì mất khoảng 2 tiếng rưỡi. Ở Busan tôi muốn ăn hải sản ngon và ngắm biển.',
    question: 'Người viết định đi Busan bằng phương tiện gì?',
    options: ['Xe buýt', 'Tàu KTX từ ga Seoul', 'Xe đạp', 'Đi bộ'],
    answer: 1,
    explain: '"서울역에서 KTX를 타면" = Đi tàu cao tốc KTX từ ga Seoul.',
    rewritePrompt: 'Viết 1 câu nói dự định du lịch hoặc cách di chuyển của bạn (dùng -(으)려고 해요 hoặc -(으)로):',
    rewriteSource: 'Gợi ý: 방학에 제주도에 가려고 해요. / 서울역에서 지하철로 10분 걸려요.',
    rewriteTargetWord: { korean: '서울역', meaning: 'ga Seoul', examples: [{ kr: '서울역에서 여기까지 10분쯤 걸립니다.', vi: 'Từ ga Seoul đến đây mất khoảng 10 phút.' }] }
  }
};

// Structured 6-Slide Textbook Content (Học liền mạch như sách giáo khoa)
export const TEXTBOOK_SLIDES = {
  'b1-1': {
    warmupDialogue: [
      { speaker: '민수', kr: '안녕하세요! 저는 민수입니다. 베트남 사람입니까?', vi: 'Xin chào! Tôi là Minsu. Bạn là người Việt Nam phải không?' },
      { speaker: '란', kr: '네, 저는 란이에요. 베트남 사람이고 회사원이에요.', vi: 'Vâng, tôi là Lan. Tôi là người Việt Nam và là nhân viên công ty.' }
    ],
    vocabIds: ['v1', 'v2', 'v6'],
    copySentences: [
      { kr: '저는 베트남 사람이에요.', vi: 'Tôi là người Việt Nam.' },
      { kr: '저는 매일 한국어를 공부해요.', vi: 'Mỗi ngày tôi đều học tiếng Hàn.' },
      { kr: '제 언니는 회사원이에요.', vi: 'Chị gái tôi là nhân viên công ty.' }
    ],
    grammarId: 'g1',
    workbookBlanks: [
      { before: '저', after: ' 베트남 사람이에요. (Tiểu từ chủ đề)', answer: '는', hint: 'Không có patchim → dùng 는', explain: 'Chữ "저" không có patchim nên cộng 는.' },
      { before: '민수 씨는 학생', after: '. (Đuôi lịch sự "là")', answer: '이에요', hint: '학생 có patchim ㅇ → 이에요', explain: 'Danh từ có patchim + 이에요.' },
      { before: '누가 왔어요? — 제 친구', after: ' 왔어요.', answer: '가', hint: 'Nhấn mạnh chủ ngữ trả lời "Ai?"', explain: '친구 không patchim + 가.' }
    ]
  },
  'b1-2': {
    warmupDialogue: [
      { speaker: '지훈', kr: '여기가 우리 학교 도서관이에요.', vi: 'Đây là thư viện trường của chúng tôi.' },
      { speaker: '린', kr: '와, 도서관에 책이 정말 많아요!', vi: 'Oa, trong thư viện có nhiều sách thật đấy!' }
    ],
    vocabIds: ['v3', 'v4', 'v2'],
    copySentences: [
      { kr: '아침 8시에 학교에 가요.', vi: 'Tôi đến trường lúc 8 giờ sáng.' },
      { kr: '오후에 도서관에서 책을 읽어요.', vi: 'Buổi chiều tôi đọc sách ở thư viện.' },
      { kr: '도서관은 아주 조용해요.', vi: 'Thư viện rất yên tĩnh.' }
    ],
    grammarId: 'g2',
    workbookBlanks: [
      { before: '지금 학교', after: ' 있어요. (Chỉ vị trí tĩnh)', answer: '에', hint: 'Đi với 있다 dùng 에', explain: 'Địa điểm tĩnh + 에 + 있다.' },
      { before: '도서관', after: ' 책을 읽어요. (Nơi diễn ra hành động)', answer: '에서', hint: 'Đọc sách là hành động → 에서', explain: 'Địa điểm hành động + 에서.' },
      { before: '교실에 학생', after: ' 많아요.', answer: '이', hint: '학생 có patchim → 이', explain: 'Đi với 많다 dùng tiểu từ chủ ngữ 이/가.' }
    ]
  },
  'b1-3': {
    warmupDialogue: [
      { speaker: '수진', kr: '점심에 어디에서 밥을 먹어요?', vi: 'Buổi trưa bạn ăn cơm ở đâu?' },
      { speaker: '남', kr: '학교 앞 한국 식당에서 먹어요. 김치찌개가 맛있어요.', vi: 'Tôi ăn ở quán ăn Hàn trước cổng trường. Canh kim chi rất ngon.' }
    ],
    vocabIds: ['v5', 'v8', 'v1'],
    copySentences: [
      { kr: '이 한국 식당은 김치찌개가 맛있어요.', vi: 'Quán ăn Hàn này canh kim chi rất ngon.' },
      { kr: '한국말을 정말 잘하시네요!', vi: 'Bạn nói tiếng Hàn giỏi thật đấy!' }
    ],
    grammarId: 'g2',
    workbookBlanks: [
      { before: '식당', after: ' 비빔밥을 먹어요.', answer: '에서', hint: 'Hành động ăn uống tại quán', explain: '먹다 là động từ hành động nên dùng 에서.' },
      { before: '저는 매일 한국어', after: ' 공부해요.', answer: '를', hint: '한국어 không patchim → 를', explain: 'Tiểu từ tân ngữ không patchim + 를.' }
    ]
  },
  'snu-9': {
    warmupDialogue: [
      { speaker: '의사', kr: '어디가 아프세요?', vi: 'Bạn bị đau ở đâu ạ?' },
      { speaker: '유진', kr: '어제부터 목이 아프고 열이 나요. 집에서 쉬고 싶어요.', vi: 'Từ hôm qua em bị đau họng và sốt. Em muốn nghỉ ở nhà ạ.' },
      { speaker: '의사', kr: '약을 먹고 집에서 푹 쉬세요. 찬 물은 마시지 마세요.', vi: 'Hãy uống thuốc và nghỉ thật khoẻ ở nhà. Đừng uống nước lạnh nhé.' }
    ],
    vocabIds: ['v17', 'v9', 'v15'],
    copySentences: [
      { kr: '머리가 많이 아파서 병원에 갔어요.', vi: 'Vì đau đầu quá nên tôi đã đến bệnh viện.' },
      { kr: '약을 먹고 집에서 푹 쉬세요.', vi: 'Hãy uống thuốc và nghỉ ngơi thật khoẻ ở nhà nhé.' }
    ],
    grammarId: 'g3',
    workbookBlanks: [
      { before: '오늘은 집에서 푹 쉬', after: '. (Muốn nghỉ ngơi)', answer: '고 싶어요', hint: 'V + 고 싶어요', explain: 'Diễn tả mong muốn của bản thân dùng -고 싶어요.' },
      { before: '약을 먹고 푹 쉬', after: '. (Lời khuyên lịch sự)', answer: '세요', hint: '쉬다 không patchim → 세요', explain: 'Câu đề nghị/khuyên lịch sự dùng -(으)세요.' },
      { before: '차가운 물은 마시', after: '. (Đừng uống)', answer: '지 마세요', hint: 'Cấm đoán lịch sự: V + 지 마세요', explain: 'Cấu trúc "Đừng làm gì" = V + 지 마세요.' }
    ]
  },
  'snu-11': {
    warmupDialogue: [
      { speaker: '민호', kr: '방학에 어디에 가려고 해요?', vi: 'Kỳ nghỉ bạn định đi đâu?' },
      { speaker: '린', kr: '부산에 가려고 해요. 서울역에서 KTX를 탈 거예요.', vi: 'Mình định đi Busan. Mình sẽ đi tàu KTX từ ga Seoul.' }
    ],
    vocabIds: ['v18', 'v20', 'v12'],
    copySentences: [
      { kr: '방학에 부산에 가려고 해요.', vi: 'Kỳ nghỉ tôi dự định đi Busan.' },
      { kr: '서울역에서 여기까지 10분쯤 걸립니다.', vi: 'Từ ga Seoul đến đây mất khoảng 10 phút.' }
    ],
    grammarId: 'g5',
    workbookBlanks: [
      { before: '서울역에서 여기', after: ' 10분쯤 걸립니다. (Từ... đến...)', answer: '까지', hint: '에서 ~ 까지 (từ đâu đến đâu)', explain: 'Cặp tiểu từ khoảng cách: A에서 B까지.' },
      { before: 'KTX를 타면 빨리 갈 ', after: '. (Có thể đi)', answer: '수 있어요', hint: 'Nhớ khoảng trắng trước "수"', explain: '-(으)ㄹ 수 있어요 = có thể làm gì.' }
    ]
  }
};

// Detailed 2-Column Side-by-Side Comparison Tables for Confusing Grammar Pairs
export const GRAMMAR_COMPARE_TABLES = {
  g1: {
    title: 'Bảng so sánh chi tiết 은/는 và 이/가 (Chuẩn 7 tiêu chí)',
    leftHeader: '은/는',
    rightHeader: '이/가',
    rows: [
      {
        leftTitle: 'Tiểu từ bổ trợ',
        leftBody: 'Có nhiều chức năng (xác định chủ đề/chủ thể, bổ sung ý nghĩa, sắc thái hoặc nhấn mạnh thông tin...).',
        rightTitle: 'Tiểu từ chủ ngữ',
        rightBody: 'Xác định danh từ là chủ thể / chủ ngữ của câu.'
      },
      {
        leftTitle: 'Kết hợp với danh từ hoặc tiểu từ khác',
        leftBody: '리사는 미국 사람이에요. (O)\n냉장고에는 사과가 있어요. (O)',
        rightTitle: 'Chỉ kết hợp được với danh từ',
        rightBody: '리사가 미국 사람이에요. (O)\n냉장고에가 사과가 있어요. (X)'
      },
      {
        leftTitle: 'Nhấn mạnh vị ngữ (thông tin đằng sau)',
        leftBody: '리사는 학생이에요. (Lisa thì là học sinh)\n→ Trả lời câu hỏi "리사는 누구예요?" (Lisa LÀ AI?)',
        rightTitle: 'Nhấn mạnh chủ ngữ (đằng trước)',
        rightBody: '리사가 학생이에요. (Chính Lisa là học sinh)\n→ Trả lời câu hỏi "누가 학생이에요?" (AI là học sinh?)'
      },
      {
        leftTitle: 'Dùng khi so sánh, đối chiếu',
        leftBody: '사과는 싸요. 포도는 비싸요.\n→ Táo thì rẻ (so với nho), còn nho thì đắt (so với táo).',
        rightTitle: 'Dùng trong câu miêu tả thông thường',
        rightBody: '사과가 싸요.\n→ Táo rẻ (theo cảm nhận thực tế, không so sánh với quả khác).'
      },
      {
        leftTitle: 'Đối tượng đã được đề cập trước đó',
        leftBody: '리사가 제 친구예요. 리사는 학생이에요.\n→ Lisa (người vừa được giới thiệu) là học sinh.',
        rightTitle: 'Đối tượng xuất hiện lần đầu',
        rightBody: '리사가 학생이에요.\n→ Nhắc tới Lisa lần đầu tiên, chưa có thông tin trước đó.'
      },
      {
        leftTitle: 'Trong câu ghép / mệnh đề định ngữ: đứng sau chủ ngữ LỚN',
        leftBody: '리사가 좋아하는 음식은 비빔밥이에요. (O)\n리사는 좋아하는 음식은 비빔밥이에요. (X)',
        rightTitle: 'Đứng sau chủ ngữ NHỎ (mệnh đề định ngữ) hoặc chủ ngữ LỚN',
        rightBody: '리사가 좋아하는 음식은 비빔밥이에요. (O)\n리사가 좋아하는 음식이 비빔밥이에요. (O)'
      },
      {
        leftTitle: 'Giải thích, giới thiệu thông tin, sự thật chung / triết lý',
        leftBody: '저는 학생이에요. 저는 베트남 사람이에요.\n인간은 사회적 존재예요. (Con người là một thực thể xã hội)',
        rightTitle: 'Dùng với 있다, 없다, 되다, 아니다, 필요하다 & tính từ miêu tả',
        rightBody: '가방에 책이 있어요.\n비빔밥이 맛있어요.'
      }
    ]
  },
  g2: {
    title: 'Bảng so sánh chi tiết 에 và 에서',
    leftHeader: '에',
    rightHeader: '에서',
    rows: [
      {
        leftTitle: 'Chỉ địa điểm TĨNH (trạng thái tồn tại)',
        leftBody: '도서관에 있어요. (O) — Đang ở thư viện.\n도서관에 책을 읽어요. (X)',
        rightTitle: 'Chỉ địa điểm diễn ra HÀNH ĐỘNG',
        rightBody: '도서관에서 책을 읽어요. (O) — Đọc sách ở thư viện.\n도서관에서 있어요. (X)'
      },
      {
        leftTitle: 'Chỉ hướng / đích đến (đến đâu)',
        leftBody: '학교에 가요. (Đi đến trường)\n한국에 도착했어요. (Đến Hàn Quốc)',
        rightTitle: 'Chỉ điểm xuất phát (từ đâu đến)',
        rightBody: '베트남에서 왔어요. (Đến từ Việt Nam)\n서울역에서 출발해요. (Xuất phát từ ga Seoul)'
      },
      {
        leftTitle: 'Kết hợp được với danh từ THỜI GIAN',
        leftBody: '8시에 만나요. (O)\n주말에 쉬어요. (O)',
        rightTitle: 'KHÔNG kết hợp với mốc thời gian đơn lẻ',
        rightBody: '8시에서 만나요. (X)\n(Chỉ dùng khoảng: 8시에서 9시까지)'
      },
      {
        leftTitle: 'Động từ đặc trưng đi kèm',
        leftBody: '있다, 없다, 가다, 오다, 다니다, 도착하다, 앉다, 넣다.',
        rightTitle: 'Động từ đặc trưng đi kèm',
        rightBody: '먹다, 마시다, 공부하다, 일하다, 만나다, 사다, 운동하다.'
      }
    ]
  },
  g3: {
    title: 'Bảng so sánh chi tiết -고 싶다 và -고 싶어하다',
    leftHeader: '-고 싶다',
    rightHeader: '-고 싶어하다',
    rows: [
      {
        leftTitle: 'Chủ ngữ NGÔI THỨ 1 (tôi) & Câu hỏi NGÔI THỨ 2 (bạn)',
        leftBody: '저는 한국에 가고 싶어요. (O)\n뭐 먹고 싶어요? (O)',
        rightTitle: 'Chủ ngữ NGÔI THỨ 3 (anh ấy, cô ấy, em tôi...)',
        rightBody: '동생은 한국에 가고 싶어해요. (O)\n동생은 한국에 가고 싶어요. (X)'
      },
      {
        leftTitle: 'Bản chất từ loại: Tính từ tâm lý (형용사)',
        leftBody: 'Không chia dạng hiện tại tiếp diễn -고 싶고 있어요 (X).',
        rightTitle: 'Bản chất từ loại: Động từ biểu hiện (동사)',
        rightBody: 'Chia đuôi động từ bình thường: 가고 싶어해요 / 가고 싶어합니다.'
      },
      {
        leftTitle: 'Thì quá khứ (Đã từng muốn)',
        leftBody: '어제 영화를 보고 싶었어요.',
        rightTitle: 'Thì quá khứ ngôi thứ 3',
        rightBody: '민수 씨도 같이 가고 싶어했어요.'
      }
    ]
  },
  g4: {
    title: 'Bảng so sánh chi tiết -아/어서 và -(으)니까 (Bẫy TOPIK)',
    leftHeader: '-아/어서',
    rightHeader: '-(으)니까',
    rows: [
      {
        leftTitle: 'KHÔNG đi với câu mệnh lệnh / rủ rê (-(으)세요, -ㅂ시다, -자)',
        leftBody: '비가 와서 우산을 쓰세요. (X)\n시간이 없어서 택시를 탑시다. (X)',
        rightTitle: 'BẮT BUỘC dùng với câu mệnh lệnh / rủ rê',
        rightBody: '비가 오니까 우산을 쓰세요. (O)\n시간이 없으니까 택시를 탑시다. (O)'
      },
      {
        leftTitle: 'KHÔNG chia quá khứ (았/었) ở vế trước',
        leftBody: '많이 먹었어서 배불러요. (X)\n많이 먹어서 배불러요. (O)',
        rightTitle: 'ĐƯỢC chia quá khứ (았/었) ở vế trước',
        rightBody: '많이 먹었으니까 배불러요. (O)\n날씨가 추워졌으니까 따뜻하게 입으세요. (O)'
      },
      {
        leftTitle: 'LUÔN dùng với câu cảm ơn, xin lỗi, chúc mừng',
        leftBody: '초대해 주셔서 감사합니다. (O)\n늦어서 미안해요. (O)',
        rightTitle: 'KHÔNG dùng với lời cảm ơn, xin lỗi',
        rightBody: '초대해 주시니까 감사합니다. (X)\n늦으니까 미안해요. (X)'
      },
      {
        leftTitle: 'Nguyên nhân khách quan & trình tự hành động A rồi B',
        leftBody: '카페에 가서 커피를 마셨어요. (Đến quán rồi uống cà phê)',
        rightTitle: 'Lý do chủ quan / căn cứ hiển nhiên với người nghe',
        rightBody: '오늘 일요일이니까 길이 안 막힐 거예요.'
      }
    ]
  },
  g5: {
    title: 'Bảng so sánh chi tiết -(으)ㄹ 수 없다 · 못 · 안',
    leftHeader: '-(으)ㄹ 수 없다 / 못 (Không thể)',
    rightHeader: '안 / -지 않다 (Không làm)',
    rows: [
      {
        leftTitle: 'Do KHÔNG CÓ KHẢ NĂNG hoặc hoàn cảnh không cho phép',
        leftBody: '수영할 수 없어요 / 수영을 못 해요. (Không biết bơi)\n바빠서 못 갔어요. (Bận nên không đi được)',
        rightTitle: 'Do CHỦ Ý của bản thân không muốn làm',
        rightBody: '수영을 안 해요. (Biết bơi nhưng không thích bơi)\n그냥 집에 안 갔어요. (Cố ý không về)'
      },
      {
        leftTitle: 'Văn phong: -(으)ㄹ 수 없다 trang trọng/TOPIK · 못 dùng văn nói',
        leftBody: '도서관에서는 음식을 먹을 수 없습니다. (Thông báo chuẩn)',
        rightTitle: 'Vị trí đứng của 안 / 못 với động từ 하다',
        rightBody: '공부 안 해요 (O) · 안 공부해요 (X)\n공부 못 해요 (O) · 못 공부해요 (X)'
      }
    ]
  }
};
