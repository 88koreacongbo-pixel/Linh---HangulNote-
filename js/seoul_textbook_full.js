// HangulNote — Full Giáo trình Seoul (서울대 한국어 1A & 1B — 16 Bài đầy đủ 7 Slide chuẩn như Tiếng Hàn Tổng Hợp)
// Slide 1: Từ vựng -> Slide 2: Ngữ pháp & Viết câu -> Slide 3: Luyện nói -> Slide 4: Luyện nghe -> Slide 5: Đọc & Viết -> Slide 6: Workbook -> Slide 7: Văn hoá

export const SEOUL_LESSON_LIST = [
  // 서울대 한국어 1A (8 bài)
  { id: 'seoul-1a-1', book: 'seoul-1a', group: 1, num: 1, title: 'Bài 1: 안녕하세요? (Chào hỏi · 인사)', source: '서울대 한국어 1A · Unit 1', topics: ['Quốc gia & Nghề nghiệp', 'N + 은/는, 이에요/예요, 이/가 아니에요', 'Văn hoá dùng "씨" & cúi chào'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-2', book: 'seoul-1a', group: 1, num: 2, title: 'Bài 2: 이거는 뭐예요? (Lớp học & Phòng ở · 교실과 방)', source: '서울대 한국어 1A · Unit 2', topics: ['Đồ dùng lớp học & phòng ở', '이것/그것/저것, 여기/거기/저기, 에 있어요', 'Từ chỉ vị trí 위/아래/앞/뒤/옆'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-3', book: 'seoul-1a', group: 1, num: 3, title: 'Bài 3: 한국어를 공부해요 (Sinh hoạt hằng ngày · 일상생활)', source: '서울대 한국어 1A · Unit 3', topics: ['Động từ sinh hoạt hằng ngày', 'Chia đuôi -아/어요, 을/를, 에서 vs 에', 'Nối âm 한국어 [한구거]'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-4', book: 'seoul-1a', group: 1, num: 4, title: 'Bài 4: 어디에 있어요? (Cửa hàng & Số đếm · 가게)', source: '서울대 한국어 1A · Unit 4', topics: ['Hoa quả, đồ uống & cửa hàng', 'Số thuần Hàn + đơn vị (개, 병), 주세요', 'Rút gọn 한/두/세/네'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-5', book: 'seoul-1a', group: 2, num: 5, title: 'Bài 5: 주말에 친구를 만났어요 (Ngày tháng & Quá khứ · 날짜와 요일)', source: '서울대 한국어 1A · Unit 5', topics: ['Thứ trong tuần, ngày tháng (6월/10월)', 'Thì quá khứ -았/었어요, -(으)ㄹ 거예요', 'Thời gian không gắn 에 (오늘/내일/어제)'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-6', book: 'seoul-1a', group: 2, num: 6, title: 'Bài 6: 얼마예요? (Nhà hàng & Giá cả · 식당)', source: '서울대 한국어 1A · Unit 6', topics: ['Món ăn Hàn & vị giác (맵다, 맛있다)', 'Đơn vị 잔/그릇/인분 (Hán-Hàn vs Thuần Hàn)', 'Nói giá tiền 천/만 원 & -지만'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-7', book: 'seoul-1a', group: 2, num: 7, title: 'Bài 7: 날씨가 어때요? (Thời tiết & 4 mùa · 날씨)', source: '서울대 한국어 1A · Unit 7', topics: ['4 mùa & tính từ thời tiết', 'Bất quy tắc ㅂ (덥다→더워요, 춥다→추워요)', 'Liên từ -고 & -아/어서'], topik: 'Seoul 1A' },
  { id: 'seoul-1a-8', book: 'seoul-1a', group: 2, num: 8, title: 'Bài 8: 영화 볼까요? (Cuối tuần & Đề nghị · 주말)', source: '서울대 한국어 1A · Unit 8', topics: ['Hoạt động giải trí & sở thích', 'Đề nghị rủ rê -(으)ㄹ까요?, 같이 ~아요/어요', 'Sắp xếp thời gian 부터~까지'], topik: 'Seoul 1A' },

  // 서울대 한국어 1B (8 bài)
  { id: 'seoul-1b-9', book: 'seoul-1b', group: 3, num: 9, title: 'Bài 9: 집에서 쉬고 싶어요 (Bệnh viện & Sức khoẻ · 병원)', source: '서울대 한국어 1B · Unit 9', topics: ['Triệu chứng bệnh & khám bệnh', 'V + -고 싶다, -(으)세요, -지 마세요', 'Bất quy tắc ㅡ (아프다→아파요)'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-10', book: 'seoul-1b', group: 3, num: 10, title: 'Bài 10: 저는 한국 문화를 좋아합니다 (Cuộc sống Hàn Quốc · 한국 생활)', source: '서울대 한국어 1B · Unit 10', topics: ['Đời sống & văn hoá Hàn Quốc', 'Đuôi trang trọng -습니다/ㅂ니다, -(으)ㄴ 적이 있다', 'Phó từ tần suất (항상/자주/가끔)'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-11', book: 'seoul-1b', group: 3, num: 11, title: 'Bài 11: 부산에 가려고 해요 (Giao thông & Kế hoạch · 교통)', source: '서울대 한국어 1B · Unit 11', topics: ['Phương tiện & di chuyển', '-(으)로, -(으)려고 하다, 에서~까지 걸리다', 'Khả năng -(으)ㄹ 수 있다/없다'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-12', book: 'seoul-1b', group: 3, num: 12, title: 'Bài 12: 요즘 잘 지내지요? (Điện thoại & Tin nhắn · 전화)', source: '서울대 한국어 1B · Unit 12', topics: ['Gọi điện, nhắn tin, số điện thoại', '-지요?, -(으)ㄹ게요, -아/어서 (lý do)', 'Cách đọc số điện thoại dấu "-" = 에'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-13', book: 'seoul-1b', group: 4, num: 13, title: 'Bài 13: 하얀 셔츠를 입었어요 (Trang phục & Ngoại hình · 옷과 외모)', source: '서울대 한국어 1B · Unit 13', topics: ['Quần áo, màu sắc & ngoại hình', 'Động từ 입다/신다/쓰다, Định ngữ -(으)ㄴ & -는', 'Bất quy tắc ㄹ (길다→긴)'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-14', book: 'seoul-1b', group: 4, num: 14, title: 'Bài 14: 집들이에 꼭 오세요 (Lời mời & Cuộc hẹn · 초대와 약속)', source: '서울대 한국어 1B · Unit 14', topics: ['Tiệc tân gia, lời mời & từ chối khéo', 'Hành động đồng thời -(으)면서, -(으)면', 'Văn hoá tặng quà 집들이 (휴지, 세제)'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-15', book: 'seoul-1b', group: 4, num: 15, title: 'Bài 15: 우리 가족은 네 명이에요 (Gia đình & Kính ngữ · 가족)', source: '서울대 한국어 1B · Unit 15', topics: ['Thành viên gia đình & xưng hô', 'Kính ngữ 께서, -(으)시다, 드시다/주무시다/계시다', 'Danh từ kính ngữ 연세/성함/댁'], topik: 'Seoul 1B' },
  { id: 'seoul-1b-16', book: 'seoul-1b', group: 4, num: 16, title: 'Bài 16: 제주도에 꼭 가 보세요 (Du lịch Hàn Quốc · 여행)', source: '서울대 한국어 1B · Unit 16', topics: ['Du lịch, đặt phòng & địa điểm nổi tiếng', 'Nhờ giúp đỡ -아/어 주다, Gợi ý -아/어 보다', 'Giới thiệu cảnh đẹp & ẩm thực'], topik: 'Seoul 1B' }
];

export const SEOUL_FULL_TEXTBOOK = {
  'seoul-1a-1': {
    lessonTitle: 'Bài 1: 안녕하세요? (Chào hỏi & Giới thiệu)',
    bookRef: '서울대 한국어 1A · Unit 1 + Workbook',
    vocab: [
      { kr: '한국', vi: 'Hàn Quốc', hanViet: 'Hàn Quốc', cat: 'Quốc gia' },
      { kr: '베트남', vi: 'Việt Nam', hanViet: '', cat: 'Quốc gia' },
      { kr: '호주', vi: 'Úc', hanViet: 'Úc Châu', cat: 'Quốc gia' },
      { kr: '미국', vi: 'Mỹ', hanViet: 'Mỹ Quốc', cat: 'Quốc gia' },
      { kr: '학생', vi: 'Học sinh / Sinh viên', hanViet: 'Học Sinh', cat: 'Nghề nghiệp' },
      { kr: '회사원', vi: 'Nhân viên công ty', hanViet: 'Hội Xã Viên', cat: 'Nghề nghiệp' },
      { kr: '선생님', vi: 'Giáo viên', hanViet: 'Tiên Sinh', cat: 'Nghề nghiệp' },
      { kr: '의사', vi: 'Bác sĩ', hanViet: 'Y Sư', cat: 'Nghề nghiệp' },
      { kr: '공무원', vi: 'Công chức', hanViet: 'Công Vụ Viên', cat: 'Nghề nghiệp' },
      { kr: '만나서 반갑습니다', vi: 'Rất vui được gặp bạn', hanViet: '', cat: 'Chào hỏi' }
    ],
    grammars: [
      {
        title: '1. N + 이에요 / 예요 (Là N)',
        desc: 'Đuôi câu lịch sự hằng ngày. Có patchim + 이에요 (학생이에요), không patchim + 예요 (의사예요). Trang trọng dùng 입니다 / 입니까?',
        examples: [
          { kr: '저는 베트남 사람이에요.', vi: 'Tôi là người Việt Nam.' },
          { kr: '민수 씨는 의사예요.', vi: 'Minsu là bác sĩ.' }
        ]
      },
      {
        title: '2. N + 이/가 아니에요 (Không phải là N)',
        desc: 'Câu phủ định danh từ. BẮT BUỘC có tiểu từ 이/가 trước 아니에요! Có patchim + 이 아니에요, không patchim + 가 아니에요.',
        examples: [
          { kr: '저는 학생이 아니에요. 회사원이에요.', vi: 'Tôi không phải là học sinh. Tôi là nhân viên công ty.' },
          { kr: '유진 씨는 의사가 아니에요.', vi: 'Yujin không phải là bác sĩ.' }
        ]
      }
    ],
    copySentences: [
      { kr: '안녕하세요? 제 이름은 린이에요.', vi: 'Xin chào? Tên tôi là Linh.' },
      { kr: '저는 베트남 사람이에요.', vi: 'Tôi là người Việt Nam.' },
      { kr: '저는 학생이 아니에요. 회사원이에요.', vi: 'Tôi không phải là học sinh. Tôi là nhân viên công ty.' },
      { kr: '만나서 반갑습니다!', vi: 'Rất vui được gặp bạn!' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại 1 (말하기) — Tự giới thiệu ở lớp tiếng Hàn Seoul',
        lines: [
          { speaker: '린', kr: '안녕하세요? 저는 린이에요. 베트남 사람이에요.', vi: 'Xin chào? Tôi là Linh. Tôi là người Việt Nam.' },
          { speaker: '민수', kr: '안녕하세요? 저는 김민수예요. 만나서 반갑습니다.', vi: 'Xin chào? Tôi là Kim Minsu. Rất vui được gặp bạn.' },
          { speaker: '린', kr: '민수 씨는 학생이에요?', vi: 'Minsu là học sinh phải không?' },
          { speaker: '민수', kr: '아니요, 학생이 아니에요. 회사원이에요.', vi: 'Không, tôi không phải học sinh. Tôi là nhân viên công ty.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe và chọn nghề nghiệp của người nói',
        audio: '안녕하세요? 저는 린이에요. 학생이 아니에요. 한국 회사에서 일하는 회사원이에요.',
        scriptVi: 'Xin chào? Tôi là Linh. Tôi không phải học sinh. Tôi là nhân viên công ty làm ở công ty Hàn.',
        q: '린 씨의 직업은 무엇이에요?',
        options: ['회사원', '학생', '의사', '선생님'],
        answer: 0,
        explain: 'Audio nói rõ: "학생이 아니에요. 회사원이에요."'
      },
      {
        title: '듣기 2: Nghe và chọn Đúng (O) hay Sai (X)',
        audio: '민수 씨는 일본 사람이에요? 아니요, 저는 한국 사람이에요.',
        scriptVi: 'Minsu là người Nhật phải không? Không, tôi là người Hàn Quốc.',
        q: '민수 씨는 일본 사람이에요.',
        options: ['O (Đúng)', 'X (Sai)'],
        answer: 1,
        explain: 'Sai (X) — Minsu là người Hàn Quốc (한국 사람이에요).'
      }
    ],
    readingPassage: {
      kr: '안녕하세요? 제 이름은 린입니다. 저는 베트남 사람이에요. 학생이 아니에요. 한국 회사에서 일하는 회사원이에요. 만나서 반갑습니다!',
      vi: 'Xin chào? Tên tôi là Linh. Tôi là người Việt Nam. Tôi không phải học sinh. Tôi là nhân viên công ty làm việc ở công ty Hàn Quốc. Rất vui được gặp bạn!',
      questions: [
        { q: '린 씨는 학생입니까?', options: ['네, 학생입니다.', '아니요, 회사원입니다.', '아니요, 의사입니다.', '아니요, 선생님입니다.'], answer: 1, explain: '"학생이 아니에요. 회사원이에요."' }
      ],
      writingTask: 'Viết 3 câu tự giới thiệu tên, quốc tịch và nghề nghiệp của bạn (dùng 이에요/예요 và 이/가 아니에요).'
    },
    workbook: [
      { type: 'fill', before: '저는 베트남 사람', after: '.', answer: '이에요', hint: '사람 có patchim', explain: 'Có patchim + 이에요.' },
      { type: 'fill', before: '저는 학생', after: ' 아니에요.', answer: '이', hint: '학생 có patchim', explain: 'N + 이/가 아니에요 → 학생이 아니에요.' },
      { type: 'fill', before: '민수 씨는 의사', after: '.', answer: '예요', hint: '의사 không patchim', explain: 'Không patchim + 예요.' }
    ],
    culture: {
      title: 'Văn hoá dùng "씨" & Cúi chào ở Hàn Quốc',
      body: 'Từ "씨" chỉ gắn sau Tên hoặc Họ+Tên của NGƯỜI KHÁC (민수 씨 ✓). Tuyệt đối không tự gắn cho bản thân (저는 린 씨예요 ✗) và không gắn sau họ đơn (김 씨 ✗).'
    }
  },

  'seoul-1a-2': {
    lessonTitle: 'Bài 2: 이거는 뭐예요? (Lớp học & Phòng ở)',
    bookRef: '서울대 한국어 1A · Unit 2 + Workbook',
    vocab: [
      { kr: '교실', vi: 'Phòng học', hanViet: 'Giáo Thất', cat: 'Địa điểm' },
      { kr: '도서관', vi: 'Thư viện', hanViet: 'Đồ Thư Quán', cat: 'Địa điểm' },
      { kr: '화장실', vi: 'Nhà vệ sinh', hanViet: 'Hoá Trang Thất', cat: 'Địa điểm' },
      { kr: '책상', vi: 'Bàn học', hanViet: 'Sách Sàng', cat: 'Đồ vật' },
      { kr: '의자', vi: 'Cái ghế', hanViet: 'Ỷ Tử', cat: 'Đồ vật' },
      { kr: '칠판', vi: 'Bảng đen', hanViet: 'Thất Bản', cat: 'Đồ vật' },
      { kr: '시계', vi: 'Đồng hồ', hanViet: 'Thời Kế', cat: 'Đồ vật' },
      { kr: '컴퓨터', vi: 'Máy tính', hanViet: '', cat: 'Đồ vật' },
      { kr: '가방', vi: 'Cặp sách / Túi', hanViet: '', cat: 'Đồ vật' },
      { kr: '침대', vi: 'Giường ngủ', hanViet: 'Tẩm Đài', cat: 'Đồ vật' }
    ],
    grammars: [
      {
        title: '1. 이것 / 그것 / 저것 & 여기 / 거기 / 저기',
        desc: '이 (gần người nói), 그 (gần người nghe), 저 (xa cả 2). Dùng -것 cho ĐỒ VẬT, dùng 여기/거기/저기 cho ĐỊA ĐIỂM.',
        examples: [
          { kr: '이것은 한국어 사전이에요.', vi: 'Cái này là từ điển tiếng Hàn.' },
          { kr: '여기는 도서관이에요.', vi: 'Đây là thư viện.' }
        ]
      },
      {
        title: '2. Địa điểm + 에 + N + 이/가 있어요 / 없어요',
        desc: 'Diễn tả có/không có gì ở đâu. Từ chỉ vị trí (위, 아래, 앞, 뒤, 옆, 안) luôn đứng SAU danh từ.',
        examples: [
          { kr: '책상 위에 컴퓨터가 있어요.', vi: 'Trên bàn học có máy tính.' },
          { kr: '방 안에 텔레비전이 없어요.', vi: 'Trong phòng không có TV.' }
        ]
      }
    ],
    copySentences: [
      { kr: '여기는 한국어 교실이에요.', vi: 'Đây là phòng học tiếng Hàn.' },
      { kr: '책상 위에 한국어 책이 있어요.', vi: 'Trên bàn có sách tiếng Hàn.' },
      { kr: '화장실이 어디에 있어요?', vi: 'Nhà vệ sinh ở đâu ạ?' },
      { kr: '교실 옆에 화장실이 있어요.', vi: 'Bên cạnh phòng học có nhà vệ sinh.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Hỏi đường & đồ vật trong lớp',
        lines: [
          { speaker: '린', kr: '저기요, 화장실이 어디에 있어요?', vi: 'Cho hỏi, nhà vệ sinh ở đâu ạ?' },
          { speaker: '직원', kr: '도서관 옆에 있어요.', vi: 'Ở bên cạnh thư viện ạ.' },
          { speaker: '린', kr: '감사합니다! 교실 안에 컴퓨터도 있어요?', vi: 'Cảm ơn! Trong lớp học có máy tính không ạ?' },
          { speaker: '직원', kr: '네, 책상 위에 컴퓨터가 있어요.', vi: 'Vâng, trên bàn có máy tính ạ.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe miêu tả căn phòng và chọn đồ vật KHÔNG CÓ',
        audio: '제 방에 침대와 책상이 있어요. 책상 위에 컴퓨터가 있어요. 하지만 텔레비전은 없어요.',
        scriptVi: 'Trong phòng tôi có giường và bàn học. Trên bàn có máy tính. Nhưng không có TV.',
        q: '방에 무엇이 없어요?',
        options: ['텔레비전', '침대', '책상', '컴퓨터'],
        answer: 0,
        explain: '"하지만 텔레비전은 없어요."'
      }
    ],
    readingPassage: {
      kr: '여기는 제 방입니다. 방 안에 침대와 책상이 있습니다. 책상 위에 컴퓨터와 한국어 책이 있습니다. 하지만 텔레비전은 없습니다.',
      vi: 'Đây là phòng của tôi. Trong phòng có giường và bàn học. Trên bàn có máy tính và sách tiếng Hàn. Nhưng không có TV.',
      questions: [
        { q: '컴퓨터는 어디에 있습니까?', options: ['책상 위에', '침대 위에', '가방 안에', '의자 아래에'], answer: 0, explain: '"책상 위에 컴퓨터와 한국어 책이 있습니다."' }
      ],
      writingTask: 'Viết 3 câu miêu tả trên bàn học hoặc trong phòng bạn có gì và không có gì.'
    },
    workbook: [
      { type: 'fill', before: '책상 위', after: ' 시계가 있어요.', answer: '에', hint: 'Tiểu từ đi với 있어요', explain: 'Với 있다/없다 luôn dùng 에.' },
      { type: 'fill', before: '가방 안에 사전', after: ' 없어요.', answer: '이', hint: '사전 có patchim', explain: '사전 + 이 없어요.' },
      { type: 'fill', before: '', after: '는 한국어 교실이에요.', answer: '여기', hint: 'Ở đây (địa điểm)', explain: 'Địa điểm dùng 여기, không dùng 이것.' }
    ],
    culture: {
      title: 'Phòng trọ 원룸 (One-room) & 고시원 ở Seoul',
      body: 'Sinh viên ở Seoul thường sống trong ký túc xá (기숙사) hoặc phòng đơn 원룸 đầy đủ 침대, 책상, 냉장고, 세탁기 rất gọn gàng.'
    }
  },

  'seoul-1a-3': {
    lessonTitle: 'Bài 3: 한국어를 공부해요 (Sinh hoạt hằng ngày)',
    bookRef: '서울대 한국어 1A · Unit 3 + Workbook',
    vocab: [
      { kr: '가다', vi: 'Đi', hanViet: '', cat: 'Động từ' },
      { kr: '오다', vi: 'Đến', hanViet: '', cat: 'Động từ' },
      { kr: '먹다', vi: 'Ăn', hanViet: '', cat: 'Động từ' },
      { kr: '마시다', vi: 'Uống', hanViet: '', cat: 'Động từ' },
      { kr: '공부하다', vi: 'Học tập', hanViet: 'Công Phu', cat: 'Động từ' },
      { kr: '일하다', vi: 'Làm việc', hanViet: '', cat: 'Động từ' },
      { kr: '읽다', vi: 'Đọc', hanViet: '', cat: 'Động từ' },
      { kr: '보다', vi: 'Xem / Nhìn', hanViet: '', cat: 'Động từ' },
      { kr: '만나다', vi: 'Gặp gỡ', hanViet: '', cat: 'Động từ' },
      { kr: '운동하다', vi: 'Tập thể dục', hanViet: 'Vận Động', cat: 'Động từ' }
    ],
    grammars: [
      {
        title: '1. Chia đuôi lịch sự -아/어요',
        desc: 'Gốc nguyên âm ㅏ/ㅗ → +아요 (가요, 봐요). Nguyên âm khác → +어요 (먹어요, 마셔요, 배워요). Đuôi -하다 → 해요 (공부해요).',
        examples: [
          { kr: '카페에서 커피를 마셔요.', vi: 'Tôi uống cà phê ở quán cà phê.' },
          { kr: '도서관에서 책을 읽어요.', vi: 'Tôi đọc sách ở thư viện.' }
        ]
      },
      {
        title: '2. Phân biệt 에 (Đích đến) vs 에서 (Nơi diễn ra hành động)',
        desc: 'Đi đến đâu (가다/오다) dùng 에; làm hành động gì TẠI đâu (먹다/공부하다/일하다) dùng 에서.',
        examples: [
          { kr: '아침 8시에 학교에 가요.', vi: '8 giờ sáng tôi đến trường.' },
          { kr: '학교에서 한국어를 공부해요.', vi: 'Tôi học tiếng Hàn ở trường.' }
        ]
      }
    ],
    copySentences: [
      { kr: '도서관에서 한국어를 공부해요.', vi: 'Tôi học tiếng Hàn ở thư viện.' },
      { kr: '카페에서 친구를 만나고 커피를 마셔요.', vi: 'Tôi gặp bạn và uống cà phê ở quán cà phê.' },
      { kr: '집에서 밥을 먹고 회사에 가요.', vi: 'Tôi ăn cơm ở nhà rồi đi làm.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Hôm nay bạn làm gì?',
        lines: [
          { speaker: '유진', kr: '린 씨, 오늘 어디에 가요?', vi: 'Linh ơi, hôm nay bạn đi đâu thế?' },
          { speaker: '린', kr: '도서관에 가요. 도서관에서 한국어를 공부해요.', vi: 'Tôi đi thư viện. Tôi học tiếng Hàn ở thư viện.' },
          { speaker: '유진', kr: '저녁에는 뭐 해요?', vi: 'Buổi tối bạn làm gì?' },
          { speaker: '린', kr: '식당에서 친구를 만나고 밥을 먹어요.', vi: 'Tôi gặp bạn và ăn cơm ở quán ăn.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe và chọn nơi người nói học tiếng Hàn',
        audio: '저는 회사에서 열심히 일해요. 저녁에는 학원에서 한국어를 공부해요.',
        scriptVi: 'Tôi làm việc chăm chỉ ở công ty. Buổi tối tôi học tiếng Hàn ở trung tâm.',
        q: '이 사람은 저녁에 어디에서 한국어를 공부해요?',
        options: ['학원에서', '집에서', '회사에서', '카페에서'],
        answer: 0,
        explain: '"저녁에는 학원에서 한국어를 공부해요."'
      }
    ],
    readingPassage: {
      kr: '저는 매일 아침 7시에 일어나요. 집에서 밥을 먹고 8시에 회사에 가요. 회사에서 열심히 일해요. 저녁에는 학원에서 한국어를 공부해요.',
      vi: 'Mỗi sáng tôi dậy lúc 7 giờ. Ăn cơm ở nhà rồi 8 giờ đi làm. Tôi làm việc chăm chỉ ở công ty. Buổi tối tôi học tiếng Hàn ở trung tâm.',
      questions: [
        { q: '이 사람은 아침 몇 시에 회사에 가요?', options: ['7시', '8시', '9시', '10시'], answer: 1, explain: '"8시에 회사에 가요."' }
      ],
      writingTask: 'Viết 3 câu kể hoạt động sáng / chiều / tối của bạn dùng -아/어요 và 에 / 에서.'
    },
    workbook: [
      { type: 'fill', before: '카페', after: ' 커피를 마셔요.', answer: '에서', hint: 'Hành động uống tại quán', explain: 'Hành động tại địa điểm → 에서.' },
      { type: 'fill', before: '아침 8시에 학교', after: ' 가요.', answer: '에', hint: 'Đích đến với 가다', explain: '가다 dùng 에.' },
      { type: 'fill', before: '집에서 영화를 ', after: '. (보다)', answer: '봐요', hint: '보다 chia -아요', explain: '보+아요 → 봐요.' }
    ],
    culture: {
      title: 'Văn hoá học bài ở 카페 (카공족)',
      body: 'Ở Hàn Quốc, rất nhiều sinh viên và người đi làm thích ra quán cà phê học bài hoặc làm việc gọi là 카공족 (카페에서 공부하는 사람들).'
    }
  },

  'seoul-1a-4': {
    lessonTitle: 'Bài 4: 어디에 있어요? (Cửa hàng & Số đếm)',
    bookRef: '서울대 한국어 1A · Unit 4 + Workbook',
    vocab: [
      { kr: '사과', vi: 'Quả táo', hanViet: 'Sa Quả', cat: 'Hoa quả' },
      { kr: '딸기', vi: 'Dâu tây', hanViet: '', cat: 'Hoa quả' },
      { kr: '오렌지 주스', vi: 'Nước cam', hanViet: '', cat: 'Đồ uống' },
      { kr: '물', vi: 'Nước lọc', hanViet: '', cat: 'Đồ uống' },
      { kr: '빵', vi: 'Bánh mì', hanViet: '', cat: 'Đồ ăn' },
      { kr: '하나 / 한', vi: '1 (Thuần Hàn)', hanViet: '', cat: 'Số đếm' },
      { kr: '둘 / 두', vi: '2 (Thuần Hàn)', hanViet: '', cat: 'Số đếm' },
      { kr: '셋 / 세', vi: '3 (Thuần Hàn)', hanViet: '', cat: 'Số đếm' },
      { kr: '넷 / 네', vi: '4 (Thuần Hàn)', hanViet: '', cat: 'Số đếm' },
      { kr: '주세요', vi: 'Hãy cho tôi...', hanViet: '', cat: 'Mua sắm' }
    ],
    grammars: [
      {
        title: '1. Số thuần Hàn rút gọn + Danh từ đơn vị + 주세요',
        desc: 'Trước đơn vị (개, 병, 명, 잔...), 하나→한, 둘→두, 셋→세, 넷→네, 스물→스무.',
        examples: [
          { kr: '사과 두 개 주세요.', vi: 'Cho tôi 2 quả táo.' },
          { kr: '물 한 병 주세요.', vi: 'Cho tôi 1 chai nước.' }
        ]
      },
      {
        title: '2. N1 + 하고 + N2 (Và)',
        desc: 'Nối 2 danh từ trong văn nói (không phân biệt patchim).',
        examples: [
          { kr: '사과 세 개하고 물 두 병 주세요.', vi: 'Cho tôi 3 quả táo và 2 chai nước.' }
        ]
      }
    ],
    copySentences: [
      { kr: '사과 두 개하고 물 한 병 주세요.', vi: 'Cho tôi 2 quả táo và 1 chai nước.' },
      { kr: '모두 얼마예요?', vi: 'Tổng cộng bao nhiêu tiền ạ?' },
      { kr: '모두 오천 원이에요.', vi: 'Tổng cộng 5.000 won ạ.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Mua hoa quả ở cửa hàng',
        lines: [
          { speaker: '손님', kr: '사과하고 딸기가 있어요?', vi: 'Có táo và dâu tây không ạ?' },
          { speaker: '주인', kr: '네, 있어요. 사과가 아주 맛있어요.', vi: 'Vâng, có ạ. Táo rất ngon.' },
          { speaker: '손님', kr: '그럼 사과 세 개하고 물 두 병 주세요. 모두 얼마예요?', vi: 'Vậy cho tôi 3 quả táo và 2 chai nước. Tổng bao nhiêu ạ?' },
          { speaker: '주인', kr: '모두 칠천 원이에요.', vi: 'Tổng cộng 7.000 won ạ.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe khách mua gì',
        audio: '사과 세 개하고 물 두 병 주세요. 모두 칠천 원이에요.',
        scriptVi: 'Cho tôi 3 quả táo và 2 chai nước. Tổng 7.000 won.',
        q: '손님은 무엇을 샀어요?',
        options: ['사과 세 개와 물 두 병', '사과 두 개와 딸기', '물 세 병', '빵 네 개'],
        answer: 0,
        explain: '"사과 세 개하고 물 두 병 주세요."'
      }
    ],
    readingPassage: {
      kr: '손님: 사과하고 딸기가 있어요?\n주인: 네, 있어요. 사과가 아주 맛있어요.\n손님: 그럼 사과 세 개하고 물 두 병 주세요. 모두 얼마예요?\n주인: 모두 칠천 원이에요.',
      vi: 'Khách: Có táo và dâu tây không? Chủ: Có ạ, táo rất ngon. Khách: Vậy cho 3 quả táo và 2 chai nước. Tổng bao nhiêu? Chủ: Tổng 7.000 won.',
      questions: [
        { q: '모두 얼마예요?', options: ['오천 원', '육천 원', '칠천 원', '팔천 원'], answer: 2, explain: '"모두 칠천 원이에요."' }
      ],
      writingTask: 'Viết 2 câu gọi mua 2 món đồ ở cửa hàng kèm hỏi tổng giá tiền.'
    },
    workbook: [
      { type: 'fill', before: '사과 ', after: ' 개 주세요. (2)', answer: '두', hint: 'Rút gọn của 둘', explain: '둘 → 두 trước 개.' },
      { type: 'fill', before: '물 ', after: ' 병 주세요. (1)', answer: '한', hint: 'Rút gọn của 하나', explain: '하나 → 한 trước 병.' },
      { type: 'fill', before: '모두 ', after: '예요?', answer: '얼마', hint: 'Bao nhiêu tiền', explain: '모두 얼마예요?' }
    ],
    culture: {
      title: 'Tiện lợi ở Cửa hàng tiện lợi (편의점)',
      body: 'Cửa hàng tiện lợi (CU, GS25, 7-Eleven) mở 24/7 khắp mọi ngóc ngách Hàn Quốc, thường có chương trình khuyến mãi 1+1 (원플러스원) và 2+1.'
    }
  },

  'seoul-1a-5': {
    lessonTitle: 'Bài 5: 주말에 친구를 만났어요 (Ngày tháng, Thứ & Quá khứ/Tương lai)',
    bookRef: '서울대 한국어 1A · Unit 5 + Workbook',
    vocab: [
      { kr: '월요일 / 화요일', vi: 'Thứ Hai / Thứ Ba', hanViet: 'Nguyệt / Hoả', cat: 'Thứ' },
      { kr: '수요일 / 목요일', vi: 'Thứ Tư / Thứ Năm', hanViet: 'Thuỷ / Mộc', cat: 'Thứ' },
      { kr: '금요일 / 토요일', vi: 'Thứ Sáu / Thứ Bảy', hanViet: 'Kim / Thổ', cat: 'Thứ' },
      { kr: '일요일', vi: 'Chủ nhật', hanViet: 'Nhật', cat: 'Thứ' },
      { kr: '유월(6월) / 시월(10월)', vi: 'Tháng 6 / Tháng 10 (Ngoại lệ)', hanViet: '', cat: 'Ngày tháng' },
      { kr: '어제 / 오늘 / 내일', vi: 'Hôm qua / Hôm nay / Ngày mai', hanViet: '', cat: 'Thời gian' },
      { kr: '생일', vi: 'Sinh nhật', hanViet: 'Sinh Nhật', cat: 'Sự kiện' },
      { kr: '쉬다', vi: 'Nghỉ ngơi', hanViet: '', cat: 'Động từ' }
    ],
    grammars: [
      {
        title: '1. Thì quá khứ -았/었어요 & Thì tương lai -(으)ㄹ 거예요',
        desc: 'Quá khứ: 가다→갔어요, 먹다→먹었어요, 공부하다→공부했어요. Tương lai: 가다→갈 거예요, 먹다→먹을 거예요, 만들다→만들 거예요.',
        examples: [
          { kr: '어제 친구를 만났어요.', vi: 'Hôm qua tôi đã gặp bạn.' },
          { kr: '토요일에 영화를 볼 거예요.', vi: 'Thứ Bảy tôi sẽ xem phim.' }
        ]
      },
      {
        title: '2. Tiểu từ thời gian 에 (Ngoại lệ không dùng 에)',
        desc: 'Gắn 에 sau thứ/ngày/giờ (토요일에, 5월 5일에). TUYỆT ĐỐI KHÔNG gắn 에 sau 어제, 오늘, 내일, 지금, 언제!',
        examples: [
          { kr: '내일 도서관에서 공부할 거예요.', vi: 'Ngày mai tôi sẽ học ở thư viện.' },
          { kr: '화요일하고 금요일에 한국어를 배워요.', vi: 'Tôi học tiếng Hàn vào Thứ Ba và Thứ Sáu.' }
        ]
      },
      {
        title: '3. Trợ từ N + 도 (Cũng, cả) & N + 만 (Chỉ, mỗi) — Slide Vườn Ươm',
        desc: '도 (cũng) và 만 (chỉ) THAY THẾ 은/는, 이/가, 을/를 (không dùng chung), nhưng DÙNG CÙNG ĐƯỢC với 에, 에서 → 에도, 에서도, 에만, 에서만.',
        examples: [
          { kr: '저는 사과를 먹어요. 바나나도 먹어요.', vi: 'Tôi ăn táo. Cũng ăn cả chuối nữa.' },
          { kr: '화요일에 배워요. 금요일에도 배워요.', vi: 'Tôi học vào Thứ Ba. Thứ Sáu cũng học.' },
          { kr: '제 친구는 일요일에만 청소해요.', vi: 'Bạn tôi chỉ dọn dẹp vào Chủ nhật.' }
        ]
      }
    ],
    copySentences: [
      { kr: '이번 주 금요일은 제 생일이에요.', vi: 'Thứ Sáu tuần này là sinh nhật tôi.' },
      { kr: '토요일에 친구들과 같이 저녁을 먹을 거예요.', vi: 'Thứ Bảy tôi sẽ ăn tối cùng bạn bè.' },
      { kr: '어제 집에서 푹 쉬었어요.', vi: 'Hôm qua tôi đã nghỉ ngơi thoải mái ở nhà.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Kế hoạch sinh nhật cuối tuần',
        lines: [
          { speaker: '민수', kr: '린 씨, 생일이 몇 월 며칠이에요?', vi: 'Linh ơi, sinh nhật bạn ngày mấy tháng mấy?' },
          { speaker: '린', kr: '유월 십오일이에요. 이번 주 금요일이에요.', vi: 'Ngày 15 tháng 6. Là thứ Sáu tuần này đấy.' },
          { speaker: '민수', kr: '토요일에 무엇을 할 거예요?', vi: 'Thứ Bảy bạn sẽ làm gì?' },
          { speaker: '린', kr: '친구들과 같이 식당에서 저녁을 먹을 거예요.', vi: 'Tôi sẽ ăn tối cùng bạn bè ở nhà hàng.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe và chọn hoạt động ngày thứ Bảy',
        audio: '이번 주 금요일은 제 생일이에요. 그래서 토요일에 친구들과 식당에서 저녁을 먹을 거예요.',
        scriptVi: 'Thứ Sáu tuần này là sinh nhật tôi. Vì vậy thứ Bảy tôi sẽ ăn tối cùng bạn ở nhà hàng.',
        q: '이 사람은 토요일에 무엇을 할 거예요?',
        options: ['친구들과 식당에서 저녁을 먹을 거예요.', '집에서 푹 쉴 거예요.', '여행을 갈 거예요.', '시험을 볼 거예요.'],
        answer: 0,
        explain: '"토요일에 친구들과 식당에서 저녁을 먹을 거예요."'
      }
    ],
    readingPassage: {
      kr: '이번 주 금요일은 제 생일이에요. 그래서 토요일에 친구들과 같이 식당에서 저녁을 먹을 거예요. 일요일에는 집에서 푹 쉴 거예요.',
      vi: 'Thứ Sáu tuần này là sinh nhật tôi. Vì vậy thứ Bảy tôi sẽ ăn tối cùng bạn bè ở nhà hàng. Chủ nhật tôi sẽ nghỉ ngơi thoải mái ở nhà.',
      questions: [
        { q: '이 사람의 생일은 무슨 요일이에요?', options: ['금요일', '토요일', '일요일', '월요일'], answer: 0, explain: '"이번 주 금요일은 제 생일이에요."' }
      ],
      writingTask: 'Viết 3 câu kể hôm qua bạn đã làm gì và cuối tuần này bạn sẽ làm gì.'
    },
    workbook: [
      { type: 'fill', before: '토요일', after: ' 영화를 볼 거예요.', answer: '에', hint: 'Thứ trong tuần + tiểu từ', explain: 'Thứ + 에 → 토요일에.' },
      { type: 'fill', before: '내일 친구를 ', after: '. (만나다 · tương lai)', answer: '만날 거예요', hint: '만나다 + ㄹ 거예요', explain: '만나다 → 만날 거예요.' },
      { type: 'fill', before: '어제 한국어를 ', after: '. (공부하다 · quá khứ)', answer: '공부했어요', hint: '공부하다 → quá khứ', explain: '공부하다 → 공부했어요.' }
    ],
    culture: {
      title: 'Canh rong biển (미역국) ngày sinh nhật',
      body: 'Vào ngày sinh nhật, người Hàn thường ăn canh rong biển (미역국) để tưởng nhớ công ơn sinh thành của mẹ.'
    }
  },

  'seoul-1a-6': {
    lessonTitle: 'Bài 6: 얼마예요? (Nhà hàng & Gọi món)',
    bookRef: '서울대 한국어 1A · Unit 6 + Workbook',
    vocab: [
      { kr: '김치찌개', vi: 'Canh kimchi', hanViet: '', cat: 'Món ăn' },
      { kr: '비빔밥', vi: 'Cơm trộn', hanViet: '', cat: 'Món ăn' },
      { kr: '불고기', vi: 'Thịt bò nướng Bulgogi', hanViet: '', cat: 'Món ăn' },
      { kr: '냉면', vi: 'Mì lạnh', hanViet: 'Lãnh Miến', cat: 'Món ăn' },
      { kr: '떡볶이', vi: 'Bánh gạo cay', hanViet: '', cat: 'Món ăn' },
      { kr: '맛있다 / 맵다', vi: 'Ngon / Cay', hanViet: '', cat: 'Vị giác' },
      { kr: '잔 / 그릇', vi: 'Ly / Bát-Tô (Thuần Hàn)', hanViet: '', cat: 'Đơn vị' },
      { kr: '인분', vi: 'Phần ăn (Hán-Hàn: 일/이/삼인분)', hanViet: 'Nhân Phần', cat: 'Đơn vị' }
    ],
    grammars: [
      {
        title: '1. Đơn vị gọi món: 잔·병·그릇 (Thuần Hàn) vs 인분 (Hán-Hàn)',
        desc: 'Cực hay nhầm: 한 잔 (1 ly), 두 그릇 (2 tô), nhưng phần ăn bắt buộc dùng Hán-Hàn: 이인분 (2 phần), 삼인분 (3 phần)!',
        examples: [
          { kr: '불고기 이인분하고 공깃밥 두 그릇 주세요.', vi: 'Cho tôi 2 phần Bulgogi và 2 bát cơm trắng.' },
          { kr: '아이스 아메리카노 두 잔 주세요.', vi: 'Cho tôi 2 ly Americano đá.' }
        ]
      },
      {
        title: '2. A/V + -지만 (Nhưng mà)',
        desc: 'Gắn trực tiếp vào gốc động/tính từ nối 2 vế tương phản.',
        examples: [
          { kr: '김치찌개가 조금 맵지만 맛있어요.', vi: 'Canh kimchi hơi cay nhưng ngon.' }
        ]
      }
    ],
    copySentences: [
      { kr: '저기요, 비빔밥 두 그릇 주세요.', vi: 'Cho gọi món, cho tôi 2 tô cơm trộn ạ.' },
      { kr: '불고기 이인분하고 콜라 두 병 주세요.', vi: 'Cho tôi 2 phần Bulgogi và 2 chai Coca.' },
      { kr: '김치찌개가 조금 맵지만 정말 맛있어요.', vi: 'Canh kimchi hơi cay nhưng thật sự rất ngon.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Gọi món tại nhà hàng Hàn Quốc',
        lines: [
          { speaker: '린', kr: '저기요! 비빔밥 두 그릇하고 불고기 이인분 주세요.', vi: 'Cho gọi món ạ! Cho tôi 2 tô cơm trộn và 2 phần Bulgogi.' },
          { speaker: '직원', kr: '음료수는 뭐 드릴까요?', vi: 'Đồ uống quý khách dùng gì ạ?' },
          { speaker: '린', kr: '콜라 두 병 주세요.', vi: 'Cho tôi 2 chai Coca ạ.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe và chọn món đã gọi',
        audio: '우리는 비빔밥 두 그릇하고 콜라 두 병을 시켰어요. 비빔밥이 정말 맛있었어요.',
        scriptVi: 'Chúng tôi gọi 2 tô cơm trộn và 2 chai Coca. Cơm trộn thật sự rất ngon.',
        q: '두 사람은 무엇을 시켰어요?',
        options: ['비빔밥 두 그릇과 콜라 두 병', '김치찌개와 물', '불고기 삼인분', '냉면 한 그릇'],
        answer: 0,
        explain: '"비빔밥 두 그릇하고 콜라 두 병을 시켰어요."'
      }
    ],
    readingPassage: {
      kr: '오늘 점심에 친구와 같이 한국 식당에 갔어요. 우리는 비빔밥 두 그릇하고 콜라 두 병을 시켰어요. 비빔밥이 조금 매웠지만 정말 맛있었어요.',
      vi: 'Trưa nay tôi cùng bạn đến nhà hàng Hàn Quốc. Chúng tôi gọi 2 tô cơm trộn và 2 chai Coca. Cơm trộn hơi cay nhưng thật sự rất ngon.',
      questions: [
        { q: '비빔밥 맛이 어땠어요?', options: ['조금 매웠지만 맛있었어요', '너무 짰어요', '맛없었어요', '싱거웠어요'], answer: 0, explain: '"조금 매웠지만 정말 맛있었어요."' }
      ],
      writingTask: 'Viết 2 câu gọi món Hàn yêu thích kèm số lượng đơn vị và nhận xét hương vị.'
    },
    workbook: [
      { type: 'fill', before: '불고기 ', after: '인분 주세요. (2 phần)', answer: '이', hint: '인분 dùng Hán-Hàn', explain: '2 phần = 이인분.' },
      { type: 'fill', before: '아이스 아메리카노 ', after: ' 잔 주세요. (2 ly)', answer: '두', hint: '잔 dùng Thuần Hàn', explain: '2 ly = 두 잔.' },
      { type: 'fill', before: '떡볶이가 맵', after: ' 맛있어요.', answer: '지만', hint: 'Nhưng mà', explain: '맵다 + 지만 → 맵지만.' }
    ],
    culture: {
      title: 'Gọi nhân viên & Nước lọc miễn phí ở quán ăn Hàn',
      body: 'Ở quán ăn Hàn, bạn gọi phục vụ bằng "저기요!" hoặc bấm chuông trên bàn (벨). Nước lọc và các món ăn kèm (반찬) hầu hết miễn phí và có thể xin thêm!'
    }
  },

  'seoul-1a-7': {
    lessonTitle: 'Bài 7: 날씨가 어때요? (Thời tiết & Bốn mùa)',
    bookRef: '서울대 한국어 1A · Unit 7 + Workbook',
    vocab: [
      { kr: '봄 / 여름', vi: 'Mùa xuân / Mùa hè', hanViet: '', cat: '4 mùa' },
      { kr: '가을 / 겨울', vi: 'Mùa thu / Mùa đông', hanViet: '', cat: '4 mùa' },
      { kr: '따뜻하다', vi: 'Ấm áp', hanViet: '', cat: 'Tính từ' },
      { kr: '시원하다', vi: 'Mát mẻ', hanViet: '', cat: 'Tính từ' },
      { kr: '덥다 → 더워요', vi: 'Nóng (bất quy tắc ㅂ)', hanViet: '', cat: 'Tính từ' },
      { kr: '춥다 → 추워요', vi: 'Lạnh (bất quy tắc ㅂ)', hanViet: '', cat: 'Tính từ' },
      { kr: '비가 오다', vi: 'Trời mưa', hanViet: '', cat: 'Thời tiết' },
      { kr: '눈이 오다', vi: 'Tuyết rơi', hanViet: '', cat: 'Thời tiết' }
    ],
    grammars: [
      {
        title: '1. Bất quy tắc ㅂ (덥다, 춥다, 맵다, 아름답다)',
        desc: 'Khi gặp nguyên âm -아/어요, ㅂ biến thành 우 rồi ghép 어요 → 워요 (덥다→더워요, 춥다→추워요).',
        examples: [
          { kr: '여름에는 아주 더워요.', vi: 'Mùa hè rất nóng.' },
          { kr: '겨울에는 춥고 눈이 와요.', vi: 'Mùa đông lạnh và có tuyết rơi.' }
        ]
      },
      {
        title: '2. A/V + -아/어서 (Vì... nên...)',
        desc: 'Diễn tả nguyên nhân khách quan. Không chia quá khứ trước -아/어서 và không đi với câu mệnh lệnh/rủ rê.',
        examples: [
          { kr: '가을은 시원해서 여행하기 좋아요.', vi: 'Mùa thu mát mẻ nên rất thích hợp đi du lịch.' }
        ]
      }
    ],
    copySentences: [
      { kr: '한국은 사계절이 있어요.', vi: 'Hàn Quốc có 4 mùa.' },
      { kr: '봄에는 따뜻하고 꽃이 많이 펴요.', vi: 'Mùa xuân ấm áp và hoa nở nhiều.' },
      { kr: '가을은 시원해서 여행하기 좋아요.', vi: 'Mùa thu mát mẻ nên thích hợp đi du lịch.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Hỏi về thời tiết & mùa yêu thích',
        lines: [
          { speaker: '민수', kr: '린 씨, 오늘 날씨가 어때요?', vi: 'Linh ơi, hôm nay thời tiết thế nào?' },
          { speaker: '린', kr: '하늘이 맑고 아주 시원해요.', vi: 'Trời trong xanh và rất mát mẻ.' },
          { speaker: '민수', kr: '린 씨는 어느 계절을 제일 좋아해요?', vi: 'Linh thích mùa nào nhất?' },
          { speaker: '린', kr: '저는 가을을 제일 좋아해요. 단풍이 정말 아름다워요.', vi: 'Tôi thích mùa thu nhất. Lá đỏ thật sự rất đẹp.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe về mùa thu Hàn Quốc',
        audio: '한국의 가을은 날씨가 시원하고 단풍이 아름다워요. 그래서 여행하기 좋아요.',
        scriptVi: 'Mùa thu Hàn Quốc thời tiết mát mẻ và lá đỏ đẹp. Vì vậy rất thích hợp đi du lịch.',
        q: '한국의 가을 날씨는 어때요?',
        options: ['시원해요', '더워요', '추워요', '눈이 와요'],
        answer: 0,
        explain: '"날씨가 시원하고" = Thời tiết mát mẻ.'
      }
    ],
    readingPassage: {
      kr: '한국은 사계절이 있어요. 봄에는 따뜻하고 꽃이 많이 펴요. 여름에는 덥고 비가 자주 와요. 가을은 시원해서 여행하기 좋아요. 겨울에는 춥지만 눈이 와서 예뻐요.',
      vi: 'Hàn Quốc có 4 mùa. Mùa xuân ấm áp và hoa nở nhiều. Mùa hè nóng và hay mưa. Mùa thu mát mẻ nên thích hợp đi du lịch. Mùa đông tuy lạnh nhưng có tuyết rơi nên đẹp.',
      questions: [
        { q: '여름 날씨는 어때요?', options: ['덥고 비가 자주 와요', '따뜻하고 꽃이 펴요', '시원해요', '눈이 와요'], answer: 0, explain: '"여름에는 덥고 비가 자주 와요."' }
      ],
      writingTask: 'Viết 3 câu miêu tả mùa bạn thích nhất ở Việt Nam hoặc Hàn Quốc.'
    },
    workbook: [
      { type: 'fill', before: '오늘 날씨가 아주 ', after: '. (덥다)', answer: '더워요', hint: 'Bất quy tắc ㅂ', explain: '덥다 → 더워요.' },
      { type: 'fill', before: '겨울에는 너무 ', after: '. (춥다)', answer: '추워요', hint: 'Bất quy tắc ㅂ', explain: '춥다 → 추워요.' },
      { type: 'fill', before: '날씨가 시원', after: ' 기분이 좋아요.', answer: '해서', hint: '시원하다 + 아/어서', explain: '시원하다 → 시원해서.' }
    ],
    culture: {
      title: 'Ngắm hoa anh đào (벚꽃) & Lá đỏ (단풍)',
      body: 'Người Hàn rất thích đi ngắm hoa anh đào tháng 4 ở Yeouido và ngắm lá phong đỏ tháng 10–11 ở núi Seoraksan hoặc đảo Nami.'
    }
  },

  'seoul-1a-8': {
    lessonTitle: 'Bài 8: 영화 볼까요? (Cuối tuần & Đề nghị rủ rê)',
    bookRef: '서울대 한국어 1A · Unit 8 + Workbook',
    vocab: [
      { kr: '주말', vi: 'Cuối tuần', hanViet: 'Chu Mạt', cat: 'Thời gian' },
      { kr: '영화관', vi: 'Rạp chiếu phim', hanViet: 'Ảnh Hoạ Quán', cat: 'Địa điểm' },
      { kr: '공원', vi: 'Công viên', hanViet: 'Công Viên', cat: 'Địa điểm' },
      { kr: '산책하다', vi: 'Đi dạo', hanViet: 'Tản Sách', cat: 'Hoạt động' },
      { kr: '등산하다', vi: 'Leo núi', hanViet: 'Đăng Sơn', cat: 'Hoạt động' },
      { kr: '쇼핑하다', vi: 'Mua sắm', hanViet: '', cat: 'Hoạt động' },
      { kr: '같이', vi: 'Cùng nhau [가치]', hanViet: '', cat: 'Phó từ' },
      { kr: '부터 ~ 까지', vi: 'Từ ... đến ... (thời gian)', hanViet: '', cat: 'Tiểu từ' }
    ],
    grammars: [
      {
        title: '1. V + -(으)ㄹ까요? (Chúng ta cùng làm V nhé?)',
        desc: 'Dùng để rủ rê / đề nghị ý kiến nhẹ nhàng. Có patchim + 을까요? (먹을까요?), không patchim/ㄹ + ㄹ까요? (볼까요?).',
        examples: [
          { kr: '이번 주말에 같이 영화를 볼까요?', vi: 'Cuối tuần này chúng ta cùng xem phim nhé?' },
          { kr: '네, 좋아요! 같이 봐요.', vi: 'Vâng, được đấy! Cùng xem nhé.' }
        ]
      },
      {
        title: '2. Thời gian 1 + 부터 + Thời gian 2 + 까지',
        desc: 'Chỉ khoảng thời gian từ mốc 1 đến mốc 2.',
        examples: [
          { kr: '오후 2시부터 4시까지 영화를 봐요.', vi: 'Tôi xem phim từ 2 giờ đến 4 giờ chiều.' }
        ]
      }
    ],
    copySentences: [
      { kr: '이번 주말에 같이 영화를 볼까요?', vi: 'Cuối tuần này chúng ta cùng xem phim nhé?' },
      { kr: '네, 좋아요! 몇 시에 만날까요?', vi: 'Vâng, được đấy! Mấy giờ chúng ta gặp nhau nhé?' },
      { kr: '오후 세 시에 영화관 앞에서 만나요.', vi: 'Gặp nhau lúc 3 giờ chiều trước rạp chiếu phim nhé.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Rủ bạn đi chơi cuối tuần',
        lines: [
          { speaker: '유진', kr: '린 씨, 이번 토요일에 시간이 있어요?', vi: 'Linh ơi, thứ Bảy này bạn có thời gian không?' },
          { speaker: '린', kr: '네, 있어요. 왜요?', vi: 'Có ạ. Sao thế?' },
          { speaker: '유진', kr: '날씨가 좋으니까 같이 공원에서 산책할까요?', vi: 'Vì thời tiết đẹp nên chúng ta cùng đi dạo ở công viên nhé?' },
          { speaker: '린', kr: '네, 좋아요! 오후 두 시에 만나요.', vi: 'Vâng, tuyệt quá! Gặp nhau lúc 2 giờ chiều nhé.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe và chọn việc hai người sẽ làm',
        audio: '내일 오후에 시간이 있어요? 같이 재미있는 한국 영화를 볼까요?',
        scriptVi: 'Chiều mai bạn có rảnh không? Cùng xem một bộ phim Hàn thú vị nhé?',
        q: '두 사람은 내일 오후에 무엇을 할까요?',
        options: ['한국 영화를 봐요', '등산을 해요', '도서관에 가요', '쇼핑해요'],
        answer: 0,
        explain: '"같이 재미있는 한국 영화를 볼까요?"'
      }
    ],
    readingPassage: {
      kr: '이번 주말에 친한 친구와 약속이 있어요. 날씨가 정말 좋으니까 공원에서 같이 산책할 거예요. 오후 3시부터 5시까지 영화관에서 재미있는 한국 영화를 볼 거예요.',
      vi: 'Cuối tuần này tôi có hẹn với bạn thân. Vì thời tiết thật sự rất đẹp nên tôi sẽ cùng đi dạo ở công viên. Từ 3 giờ đến 5 giờ chiều tôi sẽ xem phim Hàn ở rạp.',
      questions: [
        { q: '오후 3시부터 5시까지 어디에 갈 거예요?', options: ['영화관', '병원', '회사', '학교'], answer: 0, explain: '"오후 3시부터 5시까지 영화관에서..."' }
      ],
      writingTask: 'Viết 2–3 câu rủ bạn đi chơi cuối tuần này dùng -(으)ㄹ까요? và giờ gặp.'
    },
    workbook: [
      { type: 'fill', before: '같이 커피를 ', after: '? (마시다 · rủ rê)', answer: '마실까요', hint: '마시다 + ㄹ까요', explain: '마시다 → 마실까요?' },
      { type: 'fill', before: '점심에 무엇을 ', after: '? (먹다 · rủ rê)', answer: '먹을까요', hint: '먹다 + 을까요', explain: '먹다 → 먹을까요?' },
      { type: 'fill', before: '오전 9시', after: ' 오후 6시까지 일해요.', answer: '부터', hint: 'Từ... (thời gian)', explain: 'Thời gian dùng 부터 ~ 까지.' }
    ],
    culture: {
      title: 'Hẹn hò cuối tuần & Rạp phim ở Hàn',
      body: 'Đi xem phim (영화 보기) rồi ăn tối và ghé quán cà phê đẹp (카페 투어) là combo cuối tuần quen thuộc nhất của giới trẻ Seoul.'
    }
  },

  'seoul-1b-9': {
    lessonTitle: 'Bài 9: 집에서 쉬고 싶어요 (Bệnh viện & Sức khoẻ)',
    bookRef: '서울대 한국어 1B · Unit 9 + Workbook',
    vocab: [
      { kr: '병원 / 약국', vi: 'Bệnh viện / Hiệu thuốc', hanViet: 'Bệnh Viện / Dược Cục', cat: 'Địa điểm' },
      { kr: '감기에 걸리다', vi: 'Bị cảm cúm', hanViet: '', cat: 'Triệu chứng' },
      { kr: '열이 나다', vi: 'Bị sốt', hanViet: '', cat: 'Triệu chứng' },
      { kr: '기침이 나다', vi: 'Bị ho', hanViet: '', cat: 'Triệu chứng' },
      { kr: '목이 아프다', vi: 'Đau họng', hanViet: '', cat: 'Triệu chứng' },
      { kr: '머리가 아프다', vi: 'Đau đầu', hanViet: '', cat: 'Triệu chứng' },
      { kr: '약을 먹다', vi: 'Uống thuốc', hanViet: '', cat: 'Điều trị' },
      { kr: '푹 쉬다', vi: 'Nghỉ ngơi thật khoẻ', hanViet: '', cat: 'Điều trị' }
    ],
    grammars: [
      {
        title: '1. V + -고 싶다 (Muốn làm V)',
        desc: 'Ngôi thứ 1 dùng -고 싶어요; ngôi thứ 3 BẮT BUỘC đổi thành -고 싶어해요.',
        examples: [
          { kr: '오늘은 집에서 푹 쉬고 싶어요.', vi: 'Hôm nay tôi muốn nghỉ ngơi thoải mái ở nhà.' }
        ]
      },
      {
        title: '2. V + -(으)세요 (Hãy làm) & -지 마세요 (Đừng làm)',
        desc: 'Dùng khi khuyên bảo, yêu cầu lịch sự.',
        examples: [
          { kr: '따뜻한 물을 많이 마시세요.', vi: 'Hãy uống nhiều nước ấm nhé.' },
          { kr: '오늘은 무리하지 마세요.', vi: 'Hôm nay đừng gắng sức nhé.' }
        ]
      }
    ],
    copySentences: [
      { kr: '어제부터 목이 아프고 열이 나요.', vi: 'Từ hôm qua tôi bị đau họng và sốt.' },
      { kr: '약을 먹고 집에서 푹 쉬세요.', vi: 'Hãy uống thuốc và nghỉ ngơi ở nhà nhé.' },
      { kr: '찬 물을 마시지 마세요.', vi: 'Đừng uống nước lạnh nhé.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Khám bệnh ở phòng khám',
        lines: [
          { speaker: '의사', kr: '어디가 아프세요?', vi: 'Bạn bị đau ở đâu ạ?' },
          { speaker: '린', kr: '어제부터 목이 아프고 기침이 나요.', vi: 'Từ hôm qua tôi bị đau họng và ho ạ.' },
          { speaker: '의사', kr: '감기에 걸렸어요. 약을 드시고 따뜻한 물을 많이 마시세요.', vi: 'Bạn bị cảm rồi. Hãy uống thuốc và uống nhiều nước ấm nhé.' },
          { speaker: '린', kr: '네, 알겠습니다. 감사합니다.', vi: 'Vâng, tôi hiểu rồi. Cảm ơn bác sĩ.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe bác sĩ dặn dò',
        audio: '감기에 걸렸으니까 약을 꼭 드세요. 그리고 찬 물을 마시지 마세요.',
        scriptVi: 'Vì bị cảm nên nhớ uống thuốc nhé. Và đừng uống nước lạnh.',
        q: '의사 선생님은 무엇을 하지 말라고 했어요?',
        options: ['찬 물을 마시지 마세요', '약을 먹지 마세요', '쉬지 마세요', '병원에 오지 마세요'],
        answer: 0,
        explain: '"찬 물을 마시지 마세요."'
      }
    ],
    readingPassage: {
      kr: '어제 저녁부터 목이 아프고 열이 조금 났어요. 오늘 아침에 병원에 갔어요. 의사 선생님께서 약을 먹고 집에서 푹 쉬라고 하셨어요. 오늘은 무리하지 않고 집에서 쉬고 싶어요.',
      vi: 'Từ tối qua tôi đau họng và hơi sốt. Sáng nay tôi đi bệnh viện. Bác sĩ dặn uống thuốc và nghỉ ngơi ở nhà. Hôm nay tôi không gắng sức mà muốn nghỉ ở nhà.',
      questions: [
        { q: '이 사람은 오늘 아침에 어디에 갔어요?', options: ['병원', '학교', '회사', '공원'], answer: 0, explain: '"오늘 아침에 병원에 갔어요."' }
      ],
      writingTask: 'Viết 3 câu kể triệu chứng khi bị cảm và lời khuyên dùng -(으)세요 và -지 마세요.'
    },
    workbook: [
      { type: 'fill', before: '집에서 푹 쉬', after: '. (muốn)', answer: '고 싶어요', hint: '-고 싶어요', explain: '쉬다 + -고 싶어요.' },
      { type: 'fill', before: '찬 물을 마시', after: '. (đừng)', answer: '지 마세요', hint: '-지 마세요', explain: '마시다 + -지 마세요.' },
      { type: 'fill', before: '어제부터 머리가 ', after: '. (아프다)', answer: '아파요', hint: 'Bất quy tắc ㅡ', explain: '아프다 → 아파요.' }
    ],
    culture: {
      title: 'Khám bệnh & Mua thuốc tại Hàn Quốc (병원 & 약국)',
      body: 'Ở Hàn Quốc, bạn khám ở bệnh viện/phòng khám (병원/의원) lấy đơn thuốc (처방전) rồi mang sang hiệu thuốc (약국) gần đó để mua.'
    }
  },

  'seoul-1b-10': {
    lessonTitle: 'Bài 10: 저는 한국 문화를 좋아합니다 (Cuộc sống tại Hàn Quốc)',
    bookRef: '서울대 한국어 1B · Unit 10 + Workbook',
    vocab: [
      { kr: '한국 생활', vi: 'Cuộc sống tại Hàn Quốc', hanViet: 'Hàn Quốc Sinh Hoạt', cat: 'Đời sống' },
      { kr: '문화', vi: 'Văn hoá', hanViet: 'Văn Hoá', cat: 'Đời sống' },
      { kr: '기숙사', vi: 'Ký túc xá', hanViet: 'Ký Túc Xá', cat: 'Nơi ở' },
      { kr: '경험', vi: 'Kinh nghiệm / Trải nghiệm', hanViet: 'Kinh Nghiệm', cat: 'Danh từ' },
      { kr: '항상 / 자주', vi: 'Luôn luôn / Thường xuyên', hanViet: '', cat: 'Phó từ' },
      { kr: '가끔 / 전혀', vi: 'Thỉnh thoảng / Hoàn toàn không', hanViet: '', cat: 'Phó từ' },
      { kr: '익숙하다', vi: 'Quen thuộc', hanViet: '', cat: 'Tính từ' },
      { kr: '적응하다', vi: 'Thích nghi', hanViet: 'Thích Ứng', cat: 'Động từ' }
    ],
    grammars: [
      {
        title: '1. Đuôi câu trang trọng -습니다 / -ㅂ니다',
        desc: 'Dùng trong thuyết trình, phỏng vấn, báo cáo. Có patchim + 습니다 (먹습니다), không patchim/ㄹ + ㅂ니다 (갑니다, 삽니다).',
        examples: [
          { kr: '저는 한국 문화를 좋아합니다.', vi: 'Tôi thích văn hoá Hàn Quốc.' },
          { kr: '작년 가을에 한국에 왔습니다.', vi: 'Tôi đã đến Hàn Quốc vào mùa thu năm ngoái.' }
        ]
      },
      {
        title: '2. V + -(으)ㄴ 적이 있다 / 없다 (Đã từng / Chưa từng)',
        desc: 'Kể về trải nghiệm trong quá khứ.',
        examples: [
          { kr: '제주도에 여행을 간 적이 있습니다.', vi: 'Tôi đã từng đi du lịch đảo Jeju.' }
        ]
      }
    ],
    copySentences: [
      { kr: '저는 작년 구월에 한국에 왔습니다.', vi: 'Tôi đã đến Hàn Quốc vào tháng 9 năm ngoái.' },
      { kr: '처음에는 힘들었지만 지금은 아주 재미있습니다.', vi: 'Ban đầu vất vả nhưng bây giờ rất thú vị.' },
      { kr: '저는 한복을 입어 본 적이 있습니다.', vi: 'Tôi đã từng mặc thử Hanbok.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Phỏng vấn về cuộc sống ở Hàn',
        lines: [
          { speaker: '선생님', kr: '린 씨는 언제 한국에 왔습니까?', vi: 'Linh đã đến Hàn Quốc khi nào?' },
          { speaker: '린', kr: '작년 구월에 왔습니다. 지금 기숙사에 살고 있습니다.', vi: 'Em đến vào tháng 9 năm ngoái. Hiện em đang sống ở ký túc xá.' },
          { speaker: '선생님', kr: '한국 생활이 어떻습니까?', vi: 'Cuộc sống ở Hàn thế nào?' },
          { speaker: '린', kr: '처음에는 조금 힘들었지만 지금은 아주 재미있습니다.', vi: 'Ban đầu hơi vất vả nhưng bây giờ rất thú vị ạ.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe về trải nghiệm sống ở Hàn',
        audio: '저는 작년 가을에 한국에 왔습니다. 주말마다 친구들과 자주 여행을 다닙니다.',
        scriptVi: 'Tôi đến Hàn mùa thu năm ngoái. Mỗi cuối tuần tôi thường đi du lịch cùng bạn.',
        q: '이 사람은 언제 한국에 왔습니까?',
        options: ['작년 가을', '올해 봄', '지난주', '어제'],
        answer: 0,
        explain: '"작년 가을에 한국에 왔습니다."'
      }
    ],
    readingPassage: {
      kr: '저는 작년 구월에 한국에 왔습니다. 처음에는 한국 생활이 조금 힘들었지만 지금은 아주 재미있습니다. 주말마다 친구들과 자주 여행을 다닙니다. 제주도에 가 본 적이 있습니다.',
      vi: 'Tôi đến Hàn tháng 9 năm ngoái. Ban đầu cuộc sống ở Hàn hơi vất vả nhưng giờ rất thú vị. Cuối tuần nào tôi cũng hay đi du lịch với bạn. Tôi đã từng đến đảo Jeju.',
      questions: [
        { q: '이 사람은 어디에 가 본 적이 있습니까?', options: ['제주도', '미국', '일본', '호주'], answer: 0, explain: '"제주도에 가 본 적이 있습니다."' }
      ],
      writingTask: 'Viết 3 câu giới thiệu trải nghiệm học tiếng Hàn của bạn bằng đuôi trang trọng -습니다/ㅂ니다.'
    },
    workbook: [
      { type: 'fill', before: '저는 한국어를 열심히 배우', after: '. (trang trọng)', answer: 'ㅂ니다', hint: '배웁니다', explain: '배우다 không patchim → 배웁니다.' },
      { type: 'fill', before: '부산에 가 ', after: ' 적이 있어요. (보다)', answer: '본', hint: '보다 + ㄴ', explain: '가 본 적이 있어요 (đã từng đi thử).' },
      { type: 'fill', before: '주말에 ', after: ' 운동해요. (thường xuyên)', answer: '자주', hint: 'Thường xuyên', explain: '자주 = thường xuyên.' }
    ],
    culture: {
      title: 'Phân loại rác (분리수거) khi sống tại Hàn Quốc',
      body: 'Khi sống tại Hàn, bạn bắt buộc phải phân loại rác tái chế (nhựa, giấy, lon) và dùng túi rác quy định của từng quận (종량제 봉투).'
    }
  },

  'seoul-1b-11': {
    lessonTitle: 'Bài 11: 부산에 가려고 해요 (Giao thông & Kế hoạch)',
    bookRef: '서울대 한국어 1B · Unit 11 + Workbook',
    vocab: [
      { kr: '지하철', vi: 'Tàu điện ngầm', hanViet: 'Địa Hạ Thiết', cat: 'Phương tiện' },
      { kr: '버스 / 택시', vi: 'Xe buýt / Taxi', hanViet: '', cat: 'Phương tiện' },
      { kr: '기차 / KTX', vi: 'Tàu hoả / Tàu cao tốc KTX', hanViet: '', cat: 'Phương tiện' },
      { kr: '비행기', vi: 'Máy bay', hanViet: 'Phi Hành Cơ', cat: 'Phương tiện' },
      { kr: '갈아타다', vi: 'Chuyển tuyến (tàu/xe)', hanViet: '', cat: 'Động từ' },
      { kr: '걸리다', vi: 'Mất (bao nhiêu thời gian)', hanViet: '', cat: 'Động từ' },
      { kr: '길이 막히다', vi: 'Tắc đường', hanViet: '', cat: 'Giao thông' },
      { kr: '서울역', vi: 'Ga Seoul [서울력]', hanViet: '', cat: 'Địa điểm' }
    ],
    grammars: [
      {
        title: '1. N + (으)로 (Bằng phương tiện) & 에서 ~ 까지 걸리다',
        desc: 'Phương tiện không patchim hoặc patchim ㄹ + 로 (버스로, 지하철로). Thời gian di chuyển dùng 걸리다.',
        examples: [
          { kr: '집에서 서울역까지 지하철로 20분쯤 걸려요.', vi: 'Từ nhà đến ga Seoul đi tàu điện ngầm mất khoảng 20 phút.' }
        ]
      },
      {
        title: '2. V + -(으)려고 하다 (Dự định làm gì)',
        desc: 'Diễn tả ý định/kế hoạch trong đầu người nói.',
        examples: [
          { kr: '이번 방학에 부산에 가려고 해요.', vi: 'Kỳ nghỉ này tôi dự định đi Busan.' }
        ]
      }
    ],
    copySentences: [
      { kr: '이번 방학에 부산에 가려고 해요.', vi: 'Kỳ nghỉ này tôi dự định đi Busan.' },
      { kr: '서울역에서 KTX를 타면 빨리 갈 수 있어요.', vi: 'Nếu đi KTX từ ga Seoul thì có thể đến nhanh.' },
      { kr: '지하철로 20분쯤 걸립니다.', vi: 'Đi tàu điện ngầm mất khoảng 20 phút.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Hỏi đường & phương tiện đi Busan',
        lines: [
          { speaker: '민수', kr: '방학에 어디에 가려고 해요?', vi: 'Kỳ nghỉ này bạn dự định đi đâu?' },
          { speaker: '린', kr: '부산에 여행을 가려고 해요.', vi: 'Tôi dự định đi du lịch Busan.' },
          { speaker: '민수', kr: '서울역에서 무엇을 타고 갈 거예요?', vi: 'Bạn sẽ đi phương tiện gì từ ga Seoul?' },
          { speaker: '린', kr: 'KTX를 타면 2시간 반쯤 걸려서 편해요.', vi: 'Đi KTX mất khoảng 2 tiếng rưỡi nên tiện lắm.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe thời gian đi tàu điện ngầm',
        audio: '우리 집에서 서울역까지 지하철로 10분쯤 걸립니다.',
        scriptVi: 'Từ nhà tôi đến ga Seoul đi tàu điện ngầm mất khoảng 10 phút.',
        q: '집에서 서울역까지 얼마나 걸립니까?',
        options: ['10분쯤', '30분쯤', '1시간쯤', '2시간쯤'],
        answer: 0,
        explain: '"지하철로 10분쯤 걸립니다."'
      }
    ],
    readingPassage: {
      kr: '이번 방학에 친구와 같이 부산에 여행을 가려고 합니다. 우리 집에서 서울역까지 지하철로 20분쯤 걸립니다. 서울역에서 KTX를 타면 부산까지 빠르고 편하게 갈 수 있습니다.',
      vi: 'Kỳ nghỉ này tôi dự định đi du lịch Busan cùng bạn. Từ nhà tôi đến ga Seoul đi tàu điện ngầm mất khoảng 20 phút. Đi KTX từ ga Seoul có thể đến Busan nhanh và thoải mái.',
      questions: [
        { q: '이 사람은 부산에 무엇을 타고 갈 거예요?', options: ['KTX', '버스', '택시', '자전거'], answer: 0, explain: '"서울역에서 KTX를 타면..."' }
      ],
      writingTask: 'Viết 2–3 câu kể bạn đi làm/đi học bằng phương tiện gì và mất bao lâu.'
    },
    workbook: [
      { type: 'fill', before: '지하철', after: ' 학교에 가요.', answer: '로', hint: '지하철 patchim ㄹ → 로', explain: 'Patchim ㄹ dùng 로 (không dùng 으로).' },
      { type: 'fill', before: '집에서 회사까지 30분쯤 ', after: '. (걸리다)', answer: '걸려요', hint: '걸리다 + 어요', explain: '걸리다 → 걸려요.' },
      { type: 'fill', before: '올해 한국에 가', after: '. (dự định)', answer: '려고 해요', hint: '-(으)려고 해요', explain: '가다 → 가려고 해요.' }
    ],
    culture: {
      title: 'Thẻ giao thông T-money & Hệ thống chuyển tuyến (환승)',
      body: 'Dùng thẻ T-money ở Hàn, khi chuyển từ tàu điện ngầm sang xe buýt trong vòng 30 phút bạn được miễn phí/giảm giá chuyển tuyến (환승 할인)!'
    }
  },

  'seoul-1b-12': {
    lessonTitle: 'Bài 12: 요즘 잘 지내지요? (Điện thoại & Liên lạc)',
    bookRef: '서울대 한국어 1B · Unit 12 + Workbook',
    vocab: [
      { kr: '여보세요?', vi: 'Alo? (khi nghe điện thoại)', hanViet: '', cat: 'Điện thoại' },
      { kr: '전화를 걸다', vi: 'Gọi điện thoại', hanViet: '', cat: 'Điện thoại' },
      { kr: '전화를 받다', vi: 'Nghe điện thoại', hanViet: '', cat: 'Điện thoại' },
      { kr: '문자를 보내다', vi: 'Gửi tin nhắn', hanViet: '', cat: 'Điện thoại' },
      { kr: '통화 중이다', vi: 'Đang bận máy', hanViet: 'Thông Thoại', cat: 'Điện thoại' },
      { kr: '바꿔 주다', vi: 'Chuyển máy cho ai', hanViet: '', cat: 'Điện thoại' },
      { kr: '전화번호', vi: 'Số điện thoại', hanViet: 'Điện Thoại Phiên Hiệu', cat: 'Danh từ' },
      { kr: '이따가', vi: 'Lát nữa', hanViet: '', cat: 'Phó từ' }
    ],
    grammars: [
      {
        title: '1. A/V + -지요? (Đúng không nào? / Phải không?)',
        desc: 'Dùng để xác nhận lại điều cả người nói và người nghe cùng biết.',
        examples: [
          { kr: '요즘 잘 지내지요?', vi: 'Dạo này bạn vẫn khỏe đúng không?' },
          { kr: '민수 씨 휴대폰이지요?', vi: 'Đây là điện thoại của anh Minsu đúng không ạ?' }
        ]
      },
      {
        title: '2. V + -(으)ㄹ게요 (Tôi sẽ... — lời hứa)',
        desc: 'Cam kết của người nói với người nghe (chỉ dùng cho ngôi thứ nhất).',
        examples: [
          { kr: '이따가 여섯 시에 다시 전화할게요.', vi: 'Lát nữa 6 giờ tôi sẽ gọi lại nhé.' }
        ]
      }
    ],
    copySentences: [
      { kr: '여보세요? 민수 씨 휴대폰이지요?', vi: 'Alo? Điện thoại của anh Minsu đúng không ạ?' },
      { kr: '회의 중이어서 전화를 못 받았어요.', vi: 'Vì đang họp nên tôi không nghe máy được.' },
      { kr: '이따가 다시 전화할게요.', vi: 'Lát nữa tôi sẽ gọi lại nhé.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Gọi điện hỏi thăm & hẹn gọi lại',
        lines: [
          { speaker: '린', kr: '여보세요? 민수 씨, 저 린이에요. 요즘 잘 지내지요?', vi: 'Alo? Anh Minsu à, em Linh đây. Dạo này anh vẫn khỏe chứ?' },
          { speaker: '민수', kr: '아, 린 씨! 아까 회의 중이어서 전화를 못 받았어요. 미안해요.', vi: 'À, Linh à! Lúc nãy anh đang họp nên không nghe máy được. Xin lỗi nhé.' },
          { speaker: '린', kr: '괜찮아요. 이따가 문자를 보낼게요.', vi: 'Không sao ạ. Lát nữa em sẽ nhắn tin nhé.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe lý do không nghe điện thoại',
        audio: '아까 전화했는데 회의 중이어서 못 받았어요. 이따가 여섯 시에 다시 전화할게요.',
        scriptVi: 'Lúc nãy bạn gọi nhưng tôi đang họp nên không nghe được. Lát nữa 6 giờ tôi gọi lại nhé.',
        q: '왜 전화를 못 받았어요?',
        options: ['회의 중이어서', '자고 있어서', '운전해서', '영화를 봐서'],
        answer: 0,
        explain: '"회의 중이어서 못 받았어요."'
      }
    ],
    readingPassage: {
      kr: '여보세요? 민수 씨 휴대폰이지요? 저 린이에요. 아까 전화했는데 회의 중이어서 못 받았어요. 죄송해요. 이따가 여섯 시에 다시 전화할게요.',
      vi: 'Alo? Điện thoại anh Minsu đúng không ạ? Em là Linh. Lúc nãy anh gọi nhưng em đang họp nên không nghe được. Em xin lỗi. Lát nữa 6 giờ em sẽ gọi lại nhé.',
      questions: [
        { q: '린 씨는 언제 다시 전화할 거예요?', options: ['이따가 여섯 시에', '내일 아침에', '지금 바로', '다음 주에'], answer: 0, explain: '"이따가 여섯 시에 다시 전화할게요."' }
      ],
      writingTask: 'Viết 1 tin nhắn ngắn xin lỗi vì lỡ cuộc gọi và hứa sẽ gọi lại sau (dùng -아/어서 và -(으)ㄹ게요).'
    },
    workbook: [
      { type: 'fill', before: '이따가 문자를 ', after: '. (보내다 · lời hứa)', answer: '보낼게요', hint: '보내다 + ㄹ게요', explain: '보내다 → 보낼게요.' },
      { type: 'fill', before: '바', after: ' 전화를 못 받았어요. (바쁘다)', answer: '빠서', hint: '바쁘다 + 아서', explain: '바쁘다 → 바빠서.' },
      { type: 'fill', before: '요즘 잘 지내', after: '?', answer: '지요', hint: 'Xác nhận -지요?', explain: '잘 지내지요?' }
    ],
    culture: {
      title: 'Cách đọc số điện thoại & KakaoTalk ở Hàn Quốc',
      body: 'Số điện thoại di động Hàn luôn bắt đầu bằng 010 (공일공), dấu gạch ngang "-" đọc là "에". Ứng dụng nhắn tin quốc dân là KakaoTalk (카톡).'
    }
  },

  'seoul-1b-13': {
    lessonTitle: 'Bài 13: 하얀 셔츠를 입었어요 (Trang phục & Ngoại hình)',
    bookRef: '서울대 한국어 1B · Unit 13 + Workbook',
    vocab: [
      { kr: '입다 / 신다 / 쓰다', vi: 'Mặc (áo quần) / Đi (giày) / Đeo-Đội (kính, mũ)', hanViet: '', cat: 'Động từ' },
      { kr: '치마 / 바지 / 청바지', vi: 'Váy / Quần / Quần jean', hanViet: '', cat: 'Trang phục' },
      { kr: '티셔츠 / 운동화', vi: 'Áo thun / Giày thể thao', hanViet: '', cat: 'Trang phục' },
      { kr: '안경 / 모자', vi: 'Kính mắt / Mũ', hanViet: 'Nhãn Kính / Mạo Tử', cat: 'Phụ kiện' },
      { kr: '키가 크다 / 작다', vi: 'Cao / Thấp', hanViet: '', cat: 'Ngoại hình' },
      { kr: '머리가 길다 / 짧다', vi: 'Tóc dài / Tóc ngắn', hanViet: '', cat: 'Ngoại hình' },
      { kr: '하얀색 / 검은색', vi: 'Màu trắng / Màu đen', hanViet: '', cat: 'Màu sắc' }
    ],
    grammars: [
      {
        title: '1. Định ngữ tính từ A + -(으)ㄴ + N',
        desc: 'Đưa tính từ lên trước bổ nghĩa cho danh từ: 예쁘다→예쁜 치마, 편하다→편한 옷, 길다→긴 치마 (bất quy tắc ㄹ).',
        examples: [
          { kr: '편한 청바지를 자주 입어요.', vi: 'Tôi hay mặc quần jean thoải mái.' },
          { kr: '긴 치마가 정말 예뻐요.', vi: 'Chiếc váy dài thật sự rất đẹp.' }
        ]
      },
      {
        title: '2. Động từ mặc/đi/đeo phân loại theo bộ phận cơ thể',
        desc: 'Áo/quần/váy: 입다 · Giày/tất: 신다 · Kính/mũ: 쓰다 · Nhẫn/găng tay: 끼다.',
        examples: [
          { kr: '안경을 쓰고 운동화를 신었어요.', vi: 'Đeo kính và đi giày thể thao.' }
        ]
      }
    ],
    copySentences: [
      { kr: '지수 씨는 키가 크고 머리가 길어요.', vi: 'Jisoo cao và tóc dài.' },
      { kr: '오늘 하얀 티셔츠와 청바지를 입었어요.', vi: 'Hôm nay tôi mặc áo thun trắng và quần jean.' },
      { kr: '안경을 쓴 사람이 제 친구예요.', vi: 'Người đeo kính là bạn tôi.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Tìm bạn qua ngoại hình & trang phục',
        lines: [
          { speaker: '민수', kr: '지수 씨가 어느 분이에요?', vi: 'Bạn Jisoo là người nào thế?' },
          { speaker: '린', kr: '저기 안경을 쓰고 검은색 바지를 입은 사람이에요.', vi: 'Là người đeo kính và mặc quần đen đằng kia đấy.' },
          { speaker: '민수', kr: '아, 키가 크고 머리가 긴 분이군요!', vi: 'À, là người cao và tóc dài kia phải không!' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe miêu tả ngoại hình Jisoo',
        audio: '지수 씨는 키가 크고 머리가 길어요. 오늘 검은색 바지를 입었어요.',
        scriptVi: 'Jisoo cao và tóc dài. Hôm nay bạn ấy mặc quần đen.',
        q: '지수 씨는 오늘 무슨 색 바지를 입었어요?',
        options: ['검은색', '하얀색', '빨간색', '파란색'],
        answer: 0,
        explain: '"오늘 검은색 바지를 입었어요."'
      }
    ],
    readingPassage: {
      kr: '저기 안경을 쓰고 검은색 바지를 입은 사람이 제 친구 지수예요. 지수 씨는 키가 크고 머리가 길어요. 평소에는 편한 티셔츠와 청바지를 자주 입어요.',
      vi: 'Người đeo kính mặc quần đen đằng kia là bạn Jisoo của tôi. Jisoo cao và tóc dài. Ngày thường bạn ấy hay mặc áo thun thoải mái và quần jean.',
      questions: [
        { q: '지수 씨는 평소 어떤 옷을 자주 입어요?', options: ['편한 티셔츠와 청바지', '한복', '정장', '코트'], answer: 0, explain: '"평소에는 편한 티셔츠와 청바지를 자주 입어요."' }
      ],
      writingTask: 'Viết 2–3 câu miêu tả trang phục hôm nay của bạn hoặc ngoại hình 1 người bạn thân.'
    },
    workbook: [
      { type: 'fill', before: '운동화를 ', after: '. (đi giày · quá khứ)', answer: '신었어요', hint: '신다 quá khứ', explain: 'Giày dùng 신다 → 신었어요.' },
      { type: 'fill', before: '머리가 ', after: ' 사람 (길다 · định ngữ)', answer: '긴', hint: 'Bất quy tắc ㄹ', explain: '길다 + ㄴ → 긴.' },
      { type: 'fill', before: '제 친구는 키가 ', after: '. (cao)', answer: '커요', hint: '크다 → 커요', explain: 'Chiều cao dùng 키가 크다.' }
    ],
    culture: {
      title: 'Phong cách thời trang Hàn Quốc (꾸안꾸)',
      body: 'Giới trẻ Hàn rất chuộng phong cách "꾸안꾸" (꾸민 듯 안 꾸민 듯 — ăn mặc trông tự nhiên thoải mái nhưng vẫn rất tinh tế).'
    }
  },

  'seoul-1b-14': {
    lessonTitle: 'Bài 14: 집들이에 꼭 오세요 (Lời mời & Cuộc hẹn)',
    bookRef: '서울대 한국어 1B · Unit 14 + Workbook',
    vocab: [
      { kr: '초대하다', vi: 'Mời', hanViet: 'Chiêu Đãi', cat: 'Động từ' },
      { kr: '집들이', vi: 'Tiệc tân gia', hanViet: '', cat: 'Sự kiện' },
      { kr: '약속을 지키다', vi: 'Giữ lời hẹn', hanViet: '', cat: 'Cuộc hẹn' },
      { kr: '약속에 늦다', vi: 'Đến trễ hẹn', hanViet: '', cat: 'Cuộc hẹn' },
      { kr: '휴지 / 세제', vi: 'Giấy vệ sinh / Bột giặt (quà tân gia)', hanViet: '', cat: 'Quà tặng' },
      { kr: '이야기하다', vi: 'Trò chuyện', hanViet: '', cat: 'Động từ' }
    ],
    grammars: [
      {
        title: '1. V1 + -(으)면서 + V2 (Vừa làm V1 vừa làm V2)',
        desc: 'Hai hành động xảy ra ĐỒNG THỜI bởi CÙNG 1 chủ ngữ. Không patchim/ㄹ + 면서 (보면서), có patchim + 으면서 (먹으면서).',
        examples: [
          { kr: '음악을 들으면서 한국어를 공부해요.', vi: 'Tôi vừa nghe nhạc vừa học tiếng Hàn.' },
          { kr: '음식을 먹으면서 이야기해요.', vi: 'Chúng ta vừa ăn vừa trò chuyện.' }
        ]
      },
      {
        title: '2. V/A + -(으)면 (Nếu...)',
        desc: 'Diễn tả điều kiện/giả định.',
        examples: [
          { kr: '시간 있으면 꼭 오세요!', vi: 'Nếu có thời gian nhất định hãy đến nhé!' }
        ]
      }
    ],
    copySentences: [
      { kr: '이번 토요일에 집들이를 할 거예요.', vi: 'Thứ Bảy này tôi sẽ tổ chức tiệc tân gia.' },
      { kr: '시간 있으면 꼭 오세요!', vi: 'Nếu có thời gian nhất định hãy đến nhé!' },
      { kr: '맛있는 음식을 먹으면서 이야기해요.', vi: 'Cùng vừa ăn ngon vừa trò chuyện nhé.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Mời bạn dự tiệc tân gia',
        lines: [
          { speaker: '린', kr: '민수 씨, 이번 토요일에 저희 집에서 집들이를 할 거예요. 꼭 오세요!', vi: 'Anh Minsu, thứ Bảy này nhà em làm tiệc tân gia. Nhất định đến nhé!' },
          { speaker: '민수', kr: '와, 초대해 줘서 고마워요! 무슨 선물을 살까요?', vi: 'Oa, cảm ơn em đã mời! Anh nên mua quà gì nhỉ?' },
          { speaker: '린', kr: '선물은 괜찮아요. 그냥 편하게 오세요!', vi: 'Quà cáp không cần đâu ạ. Anh cứ đến thoải mái nhé!' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe lời mời cuối tuần',
        audio: '이번 주 토요일에 집들이를 할 거예요. 같이 음식을 먹으면서 이야기도 많이 해요.',
        scriptVi: 'Thứ Bảy tuần này tôi làm tiệc tân gia. Cùng vừa ăn vừa trò chuyện thật nhiều nhé.',
        q: '토요일에 무슨 행사가 있어요?',
        options: ['집들이', '졸업식', '결혼식', '시험'],
        answer: 0,
        explain: '"집들이를 할 거예요."'
      }
    ],
    readingPassage: {
      kr: '이번 주 토요일에 저희 집에서 집들이를 할 거예요. 시간 있으면 꼭 오세요! 같이 맛있는 음식을 먹으면서 이야기도 많이 해요.',
      vi: 'Thứ Bảy tuần này nhà tôi sẽ làm tiệc tân gia. Nếu có thời gian nhất định hãy đến nhé! Cùng vừa ăn món ngon vừa trò chuyện thật nhiều.',
      questions: [
        { q: '두 사람은 집들이에서 무엇을 할 거예요?', options: ['음식을 먹으면서 이야기해요', '영화를 봐요', '운동해요', '공부해요'], answer: 0, explain: '"음식을 먹으면서 이야기도 많이 해요."' }
      ],
      writingTask: 'Viết 1 lời mời ngắn (2–3 câu) mời bạn đến nhà ăn cơm hoặc dự sinh nhật dùng -(으)면서.'
    },
    workbook: [
      { type: 'fill', before: '커피를 마시', after: ' 책을 읽어요.', answer: '면서', hint: '마시다 không patchim', explain: '마시다 + 면서 → 마시면서.' },
      { type: 'fill', before: '음악을 들', after: ' 공부해요. (듣다)', answer: '으면서', hint: 'Bất quy tắc ㄷ', explain: '듣다 → 들으면서.' },
      { type: 'fill', before: '시간 있으', after: ' 꼭 오세요.', answer: '면', hint: 'Nếu...', explain: '있으면 = nếu có.' }
    ],
    culture: {
      title: 'Quà tân gia (집들이 선물) ở Hàn Quốc',
      body: 'Khi dự tiệc tân gia ở Hàn, khách hay tặng giấy cuộn (휴지 — mong mọi việc trơn tru) hoặc bột giặt/nước rửa chén (세제 — mong tiền bạc nở rộ như bọt).'
    }
  },

  'seoul-1b-15': {
    lessonTitle: 'Bài 15: 우리 가족은 네 명이에요 (Gia đình & Kính ngữ)',
    bookRef: '서울대 한국어 1B · Unit 15 + Workbook',
    vocab: [
      { kr: '할아버지 / 할머니', vi: 'Ông / Bà', hanViet: '', cat: 'Gia đình' },
      { kr: '아버지 / 어머니', vi: 'Bố / Mẹ', hanViet: '', cat: 'Gia đình' },
      { kr: '오빠 / 언니', vi: 'Anh trai / Chị gái (Nữ gọi)', hanViet: '', cat: 'Gia đình' },
      { kr: '형 / 누나', vi: 'Anh trai / Chị gái (Nam gọi)', hanViet: '', cat: 'Gia đình' },
      { kr: '동생', vi: 'Em (남동생 / 여동생)', hanViet: 'Đồng Sinh', cat: 'Gia đình' },
      { kr: '드시다 / 주무시다 / 계시다', vi: 'Ăn / Ngủ / Ở (Kính ngữ)', hanViet: '', cat: 'Kính ngữ' },
      { kr: '연세 / 성함 / 댁', vi: 'Tuổi / Tên / Nhà (Kính ngữ)', hanViet: '', cat: 'Kính ngữ' }
    ],
    grammars: [
      {
        title: '1. Kính ngữ chủ ngữ 께서 & Đuôi -(으)시다',
        desc: 'Khi nói về ông bà/bố mẹ/giáo viên: 이/가→께서, 은/는→께서는, và gắn -(으)세요 vào động/tính từ.',
        examples: [
          { kr: '아버지께서는 회사에서 일하세요.', vi: 'Bố tôi làm việc ở công ty.' },
          { kr: '할머니께서 집에 계세요.', vi: 'Bà tôi đang ở nhà.' }
        ]
      },
      {
        title: '2. Động từ kính ngữ đặc biệt',
        desc: '먹다→드시다, 자다→주무시다, 있다→계시다, 말하다→말씀하시다.',
        examples: [
          { kr: '할아버지께서 방에서 주무세요.', vi: 'Ông tôi đang ngủ trong phòng.' }
        ]
      }
    ],
    copySentences: [
      { kr: '우리 가족은 모두 네 명이에요.', vi: 'Gia đình tôi có tất cả 4 người.' },
      { kr: '아버지께서는 회사에서 일하세요.', vi: 'Bố tôi làm việc ở công ty.' },
      { kr: '어머니께서는 요리를 아주 잘하세요.', vi: 'Mẹ tôi nấu ăn rất giỏi.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Giới thiệu gia đình',
        lines: [
          { speaker: '유진', kr: '린 씨, 가족이 모두 몇 명이에요?', vi: 'Linh ơi, gia đình bạn có tất cả mấy người?' },
          { speaker: '린', kr: '모두 네 명이에요. 아버지, 어머니, 오빠 그리고 저예요.', vi: 'Có tất cả 4 người: bố, mẹ, anh trai và tôi.' },
          { speaker: '유진', kr: '아버지께서는 무슨 일을 하세요?', vi: 'Bố bạn làm nghề gì ạ?' },
          { speaker: '린', kr: '회사에서 일하세요.', vi: 'Bố tôi làm việc ở công ty.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe giới thiệu gia đình',
        audio: '우리 가족은 모두 네 명이에요. 어머니께서는 요리를 아주 잘하세요.',
        scriptVi: 'Gia đình tôi có 4 người. Mẹ tôi nấu ăn rất giỏi.',
        q: '어머니께서는 무엇을 잘하세요?',
        options: ['요리', '운전', '노래', '등산'],
        answer: 0,
        explain: '"어머니께서는 요리를 아주 잘하세요."'
      }
    ],
    readingPassage: {
      kr: '우리 가족은 모두 네 명이에요. 아버지, 어머니, 오빠 그리고 저예요. 아버지께서는 회사에서 일하시고, 어머니께서는 요리를 아주 잘하세요. 주말마다 가족들이 다 같이 저녁을 먹어요.',
      vi: 'Gia đình tôi có tất cả 4 người: bố, mẹ, anh trai và tôi. Bố làm việc ở công ty, còn mẹ nấu ăn rất giỏi. Cuối tuần nào cả nhà cũng cùng ăn tối.',
      questions: [
        { q: '이 사람의 가족은 모두 몇 명이에요?', options: ['세 명', '네 명', '다섯 명', '여섯 명'], answer: 1, explain: '"모두 네 명이에요."' }
      ],
      writingTask: 'Viết 3 câu giới thiệu gia đình bạn dùng kính ngữ 께서 và -(으)세요.'
    },
    workbook: [
      { type: 'fill', before: '할머니', after: ' 집에 계세요.', answer: '께서', hint: 'Tiểu từ chủ ngữ kính ngữ', explain: '이/가 kính ngữ → 께서.' },
      { type: 'fill', before: '할아버지께서 방에서 ', after: '. (자다 · kính ngữ)', answer: '주무세요', hint: '주무시다', explain: '자다 kính ngữ → 주무세요.' },
      { type: 'fill', before: '우리 가족은 모두 ', after: ' 명이에요. (4)', answer: '네', hint: 'Rút gọn của 넷', explain: '넷 → 네 명.' }
    ],
    culture: {
      title: 'Kính ngữ (존댓말) — Nét văn hoá cốt lõi của Hàn Quốc',
      body: 'Khi nói về bố mẹ, ông bà hoặc thầy cô, người Hàn luôn dùng kính ngữ (께서, -(으)시다) để thể hiện sự tôn kính dù nói chuyện với bạn bè.'
    }
  },

  'seoul-1b-16': {
    lessonTitle: 'Bài 16: 제주도에 꼭 가 보세요 (Du lịch Hàn Quốc)',
    bookRef: '서울대 한국어 1B · Unit 16 + Workbook',
    vocab: [
      { kr: '여행 / 관광지', vi: 'Du lịch / Địa điểm du lịch', hanViet: 'Lữ Hành / Quan Quang Địa', cat: 'Du lịch' },
      { kr: '여권 / 비행기 표', vi: 'Hộ chiếu / Vé máy bay', hanViet: '', cat: 'Chuẩn bị' },
      { kr: '숙소 / 호텔', vi: 'Chỗ ở / Khách sạn', hanViet: 'Túc Sở', cat: 'Lưu trú' },
      { kr: '경치가 아름답다', vi: 'Phong cảnh đẹp', hanViet: '', cat: 'Miêu tả' },
      { kr: '사진을 찍다', vi: 'Chụp ảnh', hanViet: '', cat: 'Hoạt động' },
      { kr: '기념품', vi: 'Quà lưu niệm', hanViet: 'Kỷ Niệm Phẩm', cat: 'Mua sắm' }
    ],
    grammars: [
      {
        title: '1. V + -아/어 주세요 (Làm ơn làm V giúp tôi)',
        desc: 'Dùng khi nhờ người khác giúp đỡ một cách lịch sự.',
        examples: [
          { kr: '여기에서 사진 좀 찍어 주세요.', vi: 'Làm ơn chụp giúp tôi tấm ảnh ở đây nhé.' },
          { kr: '서울역 가는 길 좀 알려 주세요.', vi: 'Làm ơn chỉ giúp tôi đường đến ga Seoul.' }
        ]
      },
      {
        title: '2. V + -아/어 보세요 (Hãy thử làm V xem sao)',
        desc: 'Dùng để gợi ý, giới thiệu địa điểm/món ăn nên thử.',
        examples: [
          { kr: '한국에 오면 제주도에 꼭 가 보세요.', vi: 'Nếu đến Hàn nhất định hãy thử đi đảo Jeju nhé.' }
        ]
      }
    ],
    copySentences: [
      { kr: '사진 좀 찍어 주세요.', vi: 'Làm ơn chụp giúp tôi một tấm ảnh nhé.' },
      { kr: '베트남에 가면 다낭에 꼭 가 보세요.', vi: 'Nếu đến Việt Nam nhất định hãy thử đi Đà Nẵng nhé.' },
      { kr: '바다가 아름답고 맛있는 음식도 많아요.', vi: 'Biển đẹp và cũng nhiều món ăn ngon.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại (말하기) — Nhờ chụp ảnh & giới thiệu du lịch',
        lines: [
          { speaker: '린', kr: '저기요, 죄송하지만 사진 좀 찍어 주세요.', vi: 'Xin lỗi, làm ơn chụp giúp tôi một tấm ảnh được không ạ?' },
          { speaker: '행인', kr: '네, 알겠습니다. 하나, 둘, 셋! 찍었어요.', vi: 'Vâng, được chứ. Một, hai, ba! Chụp xong rồi ạ.' },
          { speaker: '린', kr: '정말 감사합니다!', vi: 'Cảm ơn bạn rất nhiều!' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: '듣기 1: Nghe giới thiệu địa điểm du lịch',
        audio: '베트남에 여행을 오면 다낭에 꼭 가 보세요. 바다가 아름답고 맛있는 음식도 많아요.',
        scriptVi: 'Nếu đến Việt Nam du lịch nhất định hãy thử đi Đà Nẵng nhé. Biển đẹp và nhiều món ngon.',
        q: '이 사람은 어느 도시를 추천해요?',
        options: ['다낭', '서울', '부산', '도쿄'],
        answer: 0,
        explain: '"다낭에 꼭 가 보세요."'
      }
    ],
    readingPassage: {
      kr: '베트남에 여행을 오면 다낭에 꼭 가 보세요. 다낭은 바다가 아주 아름답고 맛있는 음식도 많아요. 사진 찍기 좋은 곳도 정말 많아서 가족 여행에 딱 좋아요.',
      vi: 'Nếu đến Việt Nam du lịch nhất định hãy thử đi Đà Nẵng nhé. Đà Nẵng có biển rất đẹp và nhiều món ngon. Nhiều nơi chụp ảnh đẹp nên rất hợp cho du lịch gia đình.',
      questions: [
        { q: '다낭이 좋은 이유가 아닌 것은?', options: ['바다가 아름다워요', '맛있는 음식이 많아요', '사진 찍기 좋아요', '눈이 많이 와요'], answer: 3, explain: 'Đoạn văn không nhắc đến tuyết rơi.' }
      ],
      writingTask: 'Viết 3 câu giới thiệu 1 địa điểm du lịch nổi tiếng ở Việt Nam hoặc Hàn Quốc dùng -고 và -아/어 보세요.'
    },
    workbook: [
      { type: 'fill', before: '사진 좀 ', after: ' 주세요. (찍다)', answer: '찍어', hint: '찍다 + 어 주세요', explain: '찍어 주세요.' },
      { type: 'fill', before: '제주도에 꼭 가 ', after: '. (thử đi)', answer: '보세요', hint: '-아/어 보세요', explain: '가 보세요.' },
      { type: 'fill', before: '길 좀 ', after: ' 주세요. (chỉ giúp)', answer: '알려', hint: '알려주다', explain: '알려 주세요.' }
    ],
    culture: {
      title: 'Tốp điểm du lịch Hàn Quốc (서울 · 부산 · 제주도)',
      body: 'Ngoài Seoul (cung Gyeongbokgung, tháp Namsan, Myeongdong), đảo Jeju (제주도) nổi tiếng với thiên nhiên núi lửa và Busan (부산) nổi tiếng với biển Haeundae & hải sản tươi.'
    }
  }
};
