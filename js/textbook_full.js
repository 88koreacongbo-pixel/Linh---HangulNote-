// HangulNote — Full Tiếng Hàn Tổng Hợp (Quyển 1) 7-Section Textbook + Workbook Content
// Cấu trúc chuẩn từng bài: 1. Từ vựng cơ bản -> 2. Ngữ pháp & Viết câu -> 3. Luyện nói (말하기) -> 4. Luyện nghe (듣기) -> 5. Luyện đọc & Viết (읽기·쓰기) -> 6. Sách bài tập (Workbook) -> 7. Văn hoá (문화)

export const FULL_TEXTBOOK_LESSONS = {
  'b1-1': {
    lessonTitle: 'Bài 1: Giới thiệu (소개)',
    bookRef: 'Tiếng Hàn Tổng hợp 1 · Bài 1 + Sách bài tập Workbook',
    vocab: [
      { kr: '한국', vi: 'Hàn Quốc', hanViet: 'Hàn Quốc', cat: 'Quốc gia' },
      { kr: '베트남', vi: 'Việt Nam', hanViet: '', cat: 'Quốc gia' },
      { kr: '미국', vi: 'Mỹ', hanViet: 'Mỹ Quốc', cat: 'Quốc gia' },
      { kr: '일본', vi: 'Nhật Bản', hanViet: 'Nhật Bản', cat: 'Quốc gia' },
      { kr: '중국', vi: 'Trung Quốc', hanViet: 'Trung Quốc', cat: 'Quốc gia' },
      { kr: '학생', vi: 'Học sinh / Sinh viên', hanViet: 'Học Sinh', cat: 'Nghề nghiệp' },
      { kr: '선생님', vi: 'Giáo viên', hanViet: 'Tiên Sinh', cat: 'Nghề nghiệp' },
      { kr: '회사원', vi: 'Nhân viên công ty', hanViet: 'Hội Xã Viên', cat: 'Nghề nghiệp' },
      { kr: '의사', vi: 'Bác sĩ', hanViet: 'Y Sư', cat: 'Nghề nghiệp' },
      { kr: '은행원', vi: 'Nhân viên ngân hàng', hanViet: 'Ngân Hàng Viên', cat: 'Nghề nghiệp' },
      { kr: '안녕하세요', vi: 'Xin chào', hanViet: '', cat: 'Chào hỏi' },
      { kr: '만나서 반갑습니다', vi: 'Rất vui được gặp bạn', hanViet: '', cat: 'Chào hỏi' }
    ],
    grammars: [
      {
        title: '1. N + 입니다 / 입니까?',
        desc: 'Đuôi câu trần thuật & nghi vấn trang trọng nghĩa là "Là N / Có phải là N không?". Không phân biệt có hay không có patchim.',
        examples: [
          { kr: '저는 베트남 사람입니다.', vi: 'Tôi là người Việt Nam.' },
          { kr: '민수 씨는 학생입니까?', vi: 'Minsu có phải là học sinh không?' },
          { kr: '네, 저는 대학교 학생입니다.', vi: 'Vâng, tôi là sinh viên đại học.' }
        ]
      },
      {
        title: '2. N + 은/는',
        desc: 'Tiểu từ chủ đề gắn sau danh từ. Có patchim + 은 (선생님은), không patchim + 는 (저는). Nhấn mạnh thông tin mô tả ĐẰNG SAU.',
        examples: [
          { kr: '저는 란입니다.', vi: 'Tôi là Lan.' },
          { kr: '김민수 씨는 한국 사람입니다.', vi: 'Kim Minsu là người Hàn Quốc.' }
        ]
      },
      {
        title: '3. N + 이에요 / 예요',
        desc: 'Đuôi câu lịch sự thân mật dùng hằng ngày. Có patchim + 이에요 (학생이에요), không patchim + 예요 (의사예요).',
        examples: [
          { kr: '제 친구는 의사예요.', vi: 'Bạn tôi là bác sĩ.' },
          { kr: '여기는 한국어 교실이에요.', vi: 'Đây là lớp học tiếng Hàn.' }
        ]
      }
    ],
    copySentences: [
      { kr: '안녕하세요? 저는 베트남 사람입니다.', vi: 'Xin chào? Tôi là người Việt Nam.' },
      { kr: '만나서 반갑습니다.', vi: 'Rất vui được gặp bạn.' },
      { kr: '민수 씨는 회사원입니까?', vi: 'Minsu là nhân viên công ty phải không?' },
      { kr: '아니요, 저는 대학교 학생이에요.', vi: 'Không, tôi là sinh viên đại học.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại 1 (말하기 1) — Chào hỏi lần đầu',
        lines: [
          { speaker: '남', kr: '안녕하세요? 저는 남입니다.', vi: 'Xin chào? Tôi là Nam.' },
          { speaker: '유진', kr: '안녕하세요? 저는 김유진입니다. 만나서 반갑습니다.', vi: 'Xin chào? Tôi là Kim Yujin. Rất vui được gặp bạn.' },
          { speaker: '남', kr: '유진 씨는 한국 사람입니까?', vi: 'Yujin là người Hàn Quốc phải không?' },
          { speaker: '유진', kr: '네, 한국 사람입니다. 남 씨는 베트남 사람입니까?', vi: 'Vâng, tôi là người Hàn. Nam là người Việt Nam phải không?' }
        ]
      },
      {
        title: 'Hội thoại 2 (말하기 2) — Hỏi nghề nghiệp',
        lines: [
          { speaker: '린', kr: '민준 씨는 학생이에요?', vi: 'Minjun là học sinh phải không?' },
          { speaker: '민준', kr: '아니요, 저는 회사원이에요. 린 씨는요?', vi: 'Không, tôi là nhân viên công ty. Còn Linh thì sao?' },
          { speaker: '린', kr: '저는 한국어 선생님이에요.', vi: 'Tôi là giáo viên tiếng Hàn.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: 'Nghe 1 (듣기 1): Nghe câu giới thiệu và chọn quốc tịch đúng',
        audio: '안녕하세요? 저는 지훈입니다. 한국 사람입니다. 대학교 학생입니다.',
        scriptVi: 'Xin chào? Tôi là Jihun. Tôi là người Hàn Quốc. Tôi là sinh viên đại học.',
        q: 'Bạn Jihun (지훈) là người nước nào và làm nghề gì?',
        options: ['Người Việt Nam · Nhân viên công ty', 'Người Hàn Quốc · Sinh viên đại học', 'Người Nhật Bản · Bác sĩ', 'Người Mỹ · Giáo viên'],
        answer: 1,
        explain: 'Trong audio nói rõ: "한국 사람입니다. 대학교 학생입니다."'
      },
      {
        title: 'Nghe 2 (듣기 2): Nghe hội thoại và chọn nghề nghiệp của bạn Hoa (화 씨)',
        audio: '화 씨는 선생님입니까? 아니요, 저는 선생님이 아닙니다. 은행원입니다.',
        scriptVi: 'Hoa có phải là giáo viên không? Không, tôi không phải giáo viên. Tôi là nhân viên ngân hàng.',
        q: 'Nghề nghiệp thật của bạn Hoa là gì?',
        options: ['Giáo viên (선생님)', 'Bác sĩ (의사)', 'Nhân viên ngân hàng (은행원)', 'Sinh viên (학생)'],
        answer: 2,
        explain: '"선생님이 아닙니다. 은행원입니다." = Không phải giáo viên, là nhân viên ngân hàng.'
      },
      {
        title: 'Nghe 3 (듣기 3 — Đúng/Sai O–X): Nghe và xác định nhận định sau Đúng hay Sai',
        audio: '제 이름은 민아입니다. 저는 베트남에 사는 한국어 선생님입니다. 만나서 반갑습니다.',
        scriptVi: 'Tên tôi là Mina. Tôi là giáo viên tiếng Hàn sống tại Việt Nam. Rất vui được gặp bạn.',
        q: 'Nhận định: "Mina là nhân viên công ty sống ở Mỹ." — Đúng (O) hay Sai (X)?',
        options: ['O (Đúng)', 'X (Sai)'],
        answer: 1,
        explain: 'Sai (X) vì Mina là giáo viên tiếng Hàn sống tại Việt Nam (베트남에 사는 한국어 선생님).'
      }
    ],
    readingPassage: {
      kr: '안녕하세요? 제 이름은 린입니다. 저는 베트남 사람입니다. 하노이 대학교 학생입니다. 제 친구 민수 씨는 한국 사람입니다. 민수 씨는 한국 회사원입니다. 우리는 만나서 정말 반갑습니다.',
      vi: 'Xin chào? Tên tôi là Linh. Tôi là người Việt Nam. Tôi là sinh viên Đại học Hà Nội. Bạn tôi Minsu là người Hàn Quốc. Minsu là nhân viên công ty Hàn Quốc. Chúng tôi gặp nhau thật sự rất vui.',
      questions: [
        { q: 'Bạn Linh (린) hiện là gì?', options: ['Bác sĩ', 'Sinh viên Đại học Hà Nội', 'Nhân viên ngân hàng', 'Giáo viên'], answer: 1, explain: '"하노이 대학교 학생입니다."' },
        { q: 'Bạn Minsu (민수) làm nghề gì?', options: ['Sinh viên', 'Bác sĩ', 'Nhân viên công ty', 'Giáo viên'], answer: 2, explain: '"민수 씨는 한국 회사원입니다."' }
      ],
      writingTask: 'Luyện viết (쓰기): Hãy tự viết 3 câu giới thiệu tên, quốc tịch và nghề nghiệp của bạn bằng đuôi -입니다 hoặc -이에요/예요.'
    },
    workbook: [
      { type: 'fill', before: '저', after: ' 베트남 사람입니다.', answer: '는', hint: 'Tiểu từ chủ đề (không patchim)', explain: '저 không patchim + 는.' },
      { type: 'fill', before: '민수 씨', after: ' 한국 사람입니다.', answer: '는', hint: '씨 không patchim', explain: '씨 không patchim + 는.' },
      { type: 'fill', before: '선생님', after: ' 한국 사람이에요.', answer: '은', hint: '선생님 có patchim ㅁ', explain: 'Có patchim + 은.' },
      { type: 'fill', before: '저는 대학교 학생', after: '. (Đuôi trang trọng)', answer: '입니다', hint: 'N + 입니다', explain: 'Trần thuật trang trọng dùng 입니다.' },
      { type: 'fill', before: '유진 씨는 의사', after: '? (Đuôi nghi vấn trang trọng)', answer: '입니까', hint: 'N + 입니까?', explain: 'Câu hỏi trang trọng dùng 입니까?.' },
      { type: 'fill', before: '저는 회사원', after: '. (Đuôi lịch sự -이에요/예요)', answer: '이에요', hint: '회사원 có patchim ㄴ', explain: 'Có patchim + 이에요.' },
      { type: 'fill', before: '제 친구는 의사', after: '. (Đuôi lịch sự -이에요/예요)', answer: '예요', hint: '의사 không patchim', explain: 'Không patchim + 예요.' },
      { type: 'fill', before: '만나서 ', after: '. (Rất vui được gặp bạn)', answer: '반갑습니다', hint: 'Cụm chào hỏi quen thuộc', explain: '만나서 반갑습니다 [만나서 반갑씀니다].' }
    ],
    culture: {
      title: 'Văn hoá Hàn Quốc (문화) — Nghi thức chào hỏi & Cúi đầu (인사 예절)',
      body: 'Người Hàn Quốc rất coi trọng lễ nghi chào hỏi. Khi gặp người lớn tuổi, cấp trên hoặc gặp lần đầu, họ thường cúi đầu góc 30–45 độ và nói "안녕하세요?" hoặc "처음 뵙겠습니다". Khi trao danh thiếp hoặc bắt tay với người lớn tuổi, luôn dùng hai tay (hoặc tay trái đỡ khuỷu tay phải) để thể hiện sự tôn trọng.'
    }
  },

  'b1-2': {
    lessonTitle: 'Bài 2: Trường học (학교)',
    bookRef: 'Tiếng Hàn Tổng hợp 1 · Bài 2 + Sách bài tập Workbook',
    vocab: [
      { kr: '학교', vi: 'Trường học', hanViet: 'Học Hiệu', cat: 'Địa điểm' },
      { kr: '도서관', vi: 'Thư viện', hanViet: 'Đồ Thư Quán', cat: 'Địa điểm' },
      { kr: '교실', vi: 'Phòng học', hanViet: 'Giáo Thất', cat: 'Địa điểm' },
      { kr: '식당', vi: 'Nhà hàng / Căn tin', hanViet: 'Thực Đường', cat: 'Địa điểm' },
      { kr: '화장실', vi: 'Nhà vệ sinh', hanViet: 'Hoá Trang Thất', cat: 'Địa điểm' },
      { kr: '책상', vi: 'Bàn học', hanViet: 'Sách Sàng', cat: 'Đồ vật' },
      { kr: '의자', vi: 'Cái ghế', hanViet: 'Ỷ Tử', cat: 'Đồ vật' },
      { kr: '책', vi: 'Quyển sách', hanViet: 'Sách', cat: 'Đồ vật' },
      { kr: '공책', vi: 'Quyển vở', hanViet: 'Không Sách', cat: 'Đồ vật' },
      { kr: '컴퓨터', vi: 'Máy tính', hanViet: '', cat: 'Đồ vật' },
      { kr: '여기', vi: 'Ở đây', hanViet: '', cat: 'Chỉ định' },
      { kr: '저기', vi: 'Ở đằng kia', hanViet: '', cat: 'Chỉ định' }
    ],
    grammars: [
      {
        title: '1. 여기 / 거기 / 저기 + 은/는 ... 입니다',
        desc: 'Chỉ vị trí: 여기 (gần người nói), 거기 (gần người nghe), 저기 (xa cả hai).',
        examples: [
          { kr: '여기는 도서관입니다.', vi: 'Đây là thư viện.' },
          { kr: '저기는 학생 식당이에요.', vi: 'Đằng kia là căn tin sinh viên.' }
        ]
      },
      {
        title: '2. N + 이/가 있습니다 / 없습니다',
        desc: 'Diễn tả có / không có ai hoặc vật gì. Có patchim + 이, không patchim + 가.',
        examples: [
          { kr: '교실에 책상이 있습니다.', vi: 'Trong phòng học có bàn học.' },
          { kr: '가방에 공책이 없어요.', vi: 'Trong cặp không có vở.' }
        ]
      },
      {
        title: '3. Địa điểm + 에 있습니다',
        desc: 'Chỉ vị trí tồn tại tĩnh của người hoặc đồ vật (Ở tại...).',
        examples: [
          { kr: '선생님이 교실에 계세요.', vi: 'Giáo viên đang ở trong lớp học.' },
          { kr: '화장실이 어디에 있어요?', vi: 'Nhà vệ sinh ở đâu ạ?' }
        ]
      }
    ],
    copySentences: [
      { kr: '여기는 우리 학교 도서관이에요.', vi: 'Đây là thư viện trường của chúng tôi.' },
      { kr: '교실에 책상과 의자가 있어요.', vi: 'Trong lớp học có bàn và ghế.' },
      { kr: '화장실이 어디에 있습니까?', vi: 'Nhà vệ sinh ở đâu ạ?' },
      { kr: '책상 위에 한국어 책이 있어요.', vi: 'Trên bàn học có sách tiếng Hàn.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại 1 (말하기 1) — Giới thiệu khuôn viên trường',
        lines: [
          { speaker: '지훈', kr: '여기가 우리 학교입니다.', vi: 'Đây là trường học của chúng tôi.' },
          { speaker: '란', kr: '학교가 정말 크네요! 도서관은 어디에 있어요?', vi: 'Trường to thật đấy! Thư viện ở đâu vậy?' },
          { speaker: '지훈', kr: '저기 학생 식당 옆에 있어요.', vi: 'Ở ngay bên cạnh căn tin sinh viên đằng kia.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: 'Nghe 1 (듣기 1): Nghe mô tả phòng học và chọn đồ vật KHÔNG CÓ',
        audio: '우리 교실에 책상하고 의자가 있어요. 컴퓨터도 있어요. 하지만 텔레비전은 없어요.',
        scriptVi: 'Trong lớp học của chúng tôi có bàn và ghế. Có cả máy tính nữa. Nhưng không có TV.',
        q: 'Đồ vật nào KHÔNG CÓ trong phòng học?',
        options: ['Bàn học (책상)', 'Máy tính (컴퓨터)', 'TV (텔레비전)', 'Ghế (의자)'],
        answer: 2,
        explain: '"하지만 텔레비전은 없어요." = Nhưng không có TV.'
      },
      {
        title: 'Nghe 2 (듣기 2): Nghe hỏi đường trong trường',
        audio: '실례지만 화장실이 어디에 있어요? 저기 도서관 일 층에 있어요.',
        scriptVi: 'Xin lỗi cho hỏi nhà vệ sinh ở đâu ạ? Ở tầng 1 thư viện đằng kia ạ.',
        q: 'Nhà vệ sinh nằm ở đâu?',
        options: ['Tầng 1 thư viện', 'Bên trong phòng học', 'Trước cổng trường', 'Tầng 2 căn tin'],
        answer: 0,
        explain: '"저기 도서관 일 층에 있어요." = Ở tầng 1 thư viện đằng kia.'
      }
    ],
    readingPassage: {
      kr: '여기는 한국 대학교입니다. 학교 안에 도서관, 식당, 그리고 편의점이 있습니다. 제 교실은 2층에 있습니다. 교실 안에 책상, 의자, 칠판, 그리고 컴퓨터가 있습니다. 학생들이 지금 교실에 있습니다.',
      vi: 'Đây là Đại học Hàn Quốc. Trong trường có thư viện, căn tin và cửa hàng tiện lợi. Lớp học của tôi ở tầng 2. Trong lớp có bàn, ghế, bảng đen và máy tính. Các học sinh hiện đang ở trong lớp.',
      questions: [
        { q: 'Lớp học của người viết ở tầng mấy?', options: ['Tầng 1', 'Tầng 2', 'Tầng 3', 'Tầng hầm'], answer: 1, explain: '"제 교실은 2층에 있습니다."' },
        { q: 'Địa điểm nào được nhắc tới nằm trong trường?', options: ['Bệnh viện', 'Thư viện, căn tin, cửa hàng tiện lợi', 'Rạp chiếu phim', 'Ngân hàng'], answer: 1, explain: '"도서관, 식당, 그리고 편의점이 있습니다."' }
      ],
      writingTask: 'Luyện viết (쓰기): Hãy viết 3–4 câu miêu tả căn phòng hoặc góc học tập của bạn (dùng 에 있어요 / 없어요).'
    },
    workbook: [
      { type: 'fill', before: '여기', after: ' 우리 학교입니다.', answer: '는', hint: '여기 không patchim', explain: '여기 + 는.' },
      { type: 'fill', before: '교실에 책상', after: ' 있어요.', answer: '이', hint: '책상 có patchim ㅇ', explain: 'Có patchim + 이.' },
      { type: 'fill', before: '가방에 의자', after: ' 없어요.', answer: '가', hint: '의자 không patchim', explain: 'Không patchim + 가.' },
      { type: 'fill', before: '지금 도서관', after: ' 있어요. (Chỉ vị trí tĩnh)', answer: '에', hint: 'Đi với 있다 dùng 에', explain: 'Địa điểm + 에 + 있다.' },
      { type: 'fill', before: '책상 위', after: ' 컴퓨터가 있어요.', answer: '에', hint: 'Trên bàn', explain: 'Vị trí "trên bàn" = 책상 위에.' },
      { type: 'fill', before: '화장실이 어디에 ', after: '? (Đuôi lịch sự)', answer: '있어요', hint: '있다 → 있어요', explain: 'Chia đuôi lịch sự của 있다 là 있어요.' }
    ],
    culture: {
      title: 'Văn hoá Hàn Quốc (문화) — Đời sống sinh viên đại học Hàn Quốc (캠퍼스 생활)',
      body: 'Khuôn viên các trường đại học Hàn Quốc (như SNU, Yonsei, Korea Univ) rất rộng, tích hợp đủ thư viện mở cửa 24h mùa thi, căn tin giá rẻ (학식), quán cà phê và cửa hàng tiện lợi ngay trong trường. Mùa thu và mùa xuân còn có lễ hội đại học (대학교 축제) rất sôi động!'
    }
  }
};
