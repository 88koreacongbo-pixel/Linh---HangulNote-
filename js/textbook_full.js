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
        title: '듣기 1 (Làm quen · tr.39): Nghe giới thiệu nghề nghiệp và chọn nghề đúng',
        audio: '안녕하세요? 저는 의사입니다. 병원에서 일합니다.',
        scriptVi: 'Xin chào? Tôi là bác sĩ. Tôi làm việc ở bệnh viện.',
        q: '이 사람의 직업은 무엇입니까?',
        options: ['의사입니다.', '선생님입니다.', '회사원입니다.', '은행원입니다.'],
        answer: 0,
        explain: 'Audio: "저는 의사입니다." = Tôi là bác sĩ.'
      },
      {
        title: '듣기 2 (Luyện nghe O–X · tr.40 câu 1): Nghe hội thoại và chọn Đúng (O) hay Sai (X)',
        audio: '남 씨는 학생입니까? 네, 저는 한국대학교 학생입니다.',
        scriptVi: 'Nam có phải là sinh viên không? Vâng, tôi là sinh viên Đại học Hàn Quốc.',
        q: '남 씨는 학생입니다.',
        options: ['O (맞습니다 — Đúng)', 'X (틀립니다 — Sai)'],
        answer: 0,
        explain: 'Đúng (O): "네, 저는 한국대학교 학생입니다."'
      },
      {
        title: '듣기 3 (Luyện nghe O–X · tr.40 câu 2): Nghe hội thoại và chọn Đúng (O) hay Sai (X)',
        audio: '이지훈 씨는 회사원입니까? 아니요, 회사원이 아닙니다. 은행원입니다.',
        scriptVi: 'Lee Jihun là nhân viên công ty phải không? Không, không phải. Là nhân viên ngân hàng.',
        q: '이지훈 씨는 회사원입니다.',
        options: ['O (맞습니다 — Đúng)', 'X (틀립니다 — Sai)'],
        answer: 1,
        explain: 'Sai (X): 이지훈 씨는 은행원입니다 (nhân viên ngân hàng).'
      },
      {
        title: '듣기 4 (Luyện nghe O–X · tr.40 câu 3): Nghe hội thoại và chọn Đúng (O) hay Sai (X)',
        audio: '조현우 씨는 공무원입니까? 네, 공무원입니다.',
        scriptVi: 'Jo Hyeonwoo là công chức phải không? Vâng, là công chức.',
        q: '조현우 씨는 공무원입니다.',
        options: ['O (맞습니다 — Đúng)', 'X (틀립니다 — Sai)'],
        answer: 0,
        explain: 'Đúng (O): "네, 공무원입니다."'
      },
      {
        title: '듣기 5 (Nâng cao · tr.41 hội thoại 1): Nghe hội thoại giữa 수빈 và 화',
        audio: '안녕하세요? 박수빈입니다. 안녕하세요? 화입니다. 반갑습니다. 화 씨는 의사입니까? 네, 의사입니다. 박수빈 씨는 선생님입니까? 네, 한국어 선생님입니다.',
        scriptVi: 'Xin chào? Tôi là Park Subin. Xin chào? Tôi là Hoa. Hoa là bác sĩ phải không? Vâng, tôi là bác sĩ. Park Subin là giáo viên phải không? Vâng, tôi là giáo viên tiếng Hàn.',
        q: '박수빈 씨의 직업은 무엇입니까?',
        options: ['의사입니다.', '한국어 선생님입니다.', '학생입니다.', '회사원입니다.'],
        answer: 1,
        explain: 'Trong hội thoại: "네, 한국어 선생님입니다."'
      },
      {
        title: '듣기 6 (Nâng cao · tr.41 hội thoại 2): Nghe hội thoại giữa 지훈, 히엔 và 준영',
        audio: '히엔 씨, 이 사람은 박준영 씨입니다. 안녕하세요? 박준영입니다. 안녕하세요? 제 이름은 히엔입니다. 히엔 씨는 학생입니까? 네, 학생입니다. 박준영 씨는 회사원입니까? 아니요, 학생입니다.',
        scriptVi: 'Hiền ơi, đây là Park Junyoung. Hiền là sinh viên phải không? Vâng. Park Junyoung là nhân viên công ty phải không? Không, là sinh viên.',
        q: '박준영 씨는 회사원입니까?',
        options: ['네, 회사원입니다.', '아니요, 학생입니다.', '아니요, 의사입니다.', '아니요, 선생님입니다.'],
        answer: 1,
        explain: '준영 trả lời: "아니요, 학생입니다."'
      },
      {
        title: '듣기 7 (Nâng cao · tr.41 bài 2): Nghe hội thoại của 남 씨',
        audio: '실례지만 이지훈 씨입니까? 아니요, 저는 박준영입니다. 이지훈 씨는 저기 있습니다. 아, 죄송합니다. 저는 베트남 학생 남입니다.',
        scriptVi: 'Xin lỗi anh có phải Lee Jihun không? Không, tôi là Park Junyoung. Lee Jihun ở đằng kia. À xin lỗi, tôi là Nam sinh viên Việt Nam.',
        q: '남 씨는 누구를 찾고 있습니까? 그리고 남 씨의 직업은 무엇입니까?',
        options: ['박준영 씨 · 의사', '이지훈 씨 · 학생', '최정우 씨 · 회사원', '박준영 씨 · 학생'],
        answer: 1,
        explain: 'Nam tìm 이지훈 씨 ("이지훈 씨입니까?") và tự giới thiệu là 학생 ("베트남 학생 남입니다").'
      }
    ],
    readingPassage: {
      kr: '안녕하세요? 제 이름은 리양입니다. 중국 사람입니다. 저는 공무원입니다.\n\n[학생증] 이름: 박준영 · 학교: 한국대학교 국어국문학과\n[명함] KB 국민은행 · 조현우',
      vi: 'Xin chào? Tên tôi là Liyang. Tôi là người Trung Quốc. Tôi là công chức.\n[Thẻ sinh viên] Tên: Park Junyoung · Trường: ĐH Hàn Quốc khoa Ngôn ngữ & Văn học Hàn.\n[Danh thiếp] Ngân hàng KB Kookmin · Jo Hyeonwoo.',
      questions: [
        { q: '이 사람은 리양입니까?', qVi: 'Người này là Liyang phải không?', options: ['네, 리양입니다.', '아니요, 박준영입니다.'], answer: 0, explain: '"제 이름은 리양입니다."' },
        { q: '리양 씨는 중국 학생입니까?', qVi: 'Liyang là học sinh Trung Quốc phải không?', options: ['네, 중국 학생입니다.', '아니요, 중국 공무원입니다.'], answer: 1, explain: '"중국 사람입니다. 저는 공무원입니다."' },
        { q: '[학생증] 박준영 씨는 학생입니까?', qVi: 'Theo thẻ sinh viên, Park Junyoung là học sinh phải không?', options: ['O (네, 학생입니다.)', 'X (아니요, 회사원입니다.)'], answer: 0, explain: 'Thẻ ghi rõ 학생증 — 한국대학교.' },
        { q: '[명함] 조현우 씨는 한국어 선생님입니까?', qVi: 'Theo danh thiếp, Jo Hyeonwoo là giáo viên tiếng Hàn phải không?', options: ['O (네, 선생님입니다.)', 'X (아니요, 은행원입니다.)'], answer: 1, explain: 'Danh thiếp ghi KB 국민은행 (Ngân hàng KB) → nhân viên ngân hàng (은행원).' }
      ],
      writingTask: '쓰기 (Luyện viết · tr.43): 자기소개를 써 보세요. (Hãy viết 3–4 câu tự giới thiệu tên, quốc tịch, nghề nghiệp bằng tiếng Hàn).'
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
    wbVocabMCQ: [
      { q: '(SBT tr.18) A: 뚜안 씨는 학생입니까? — B: ___', options: ['네, 뚜안입니다.', '네, 학생입니다.'], answer: 1, explain: 'Hỏi nghề nghiệp (학생입니까?) → trả lời 네, 학생입니다.' },
      { q: '(SBT tr.18) A: 이 사람은 루이엔 씨입니까? — B: ___', options: ['네, 저는 학생입니다.', '아니요, 흐엉 씨입니다.'], answer: 1, explain: 'Phủ định và đính chính đúng tên: 아니요, 흐엉 씨입니다.' },
      { q: '(SBT tr.18) A: 안녕하세요? 저는 최정우입니다. — B: ___', options: ['안녕하세요? 저는 이유나 씨입니다.', '반갑습니다. 제 이름은 히엔입니다.'], answer: 1, explain: 'Không bao giờ gắn "씨" sau tên của chính bản thân mình!' },
      { q: '(SBT tr.18) A: 마이클 씨는 미국 사람입니까? — B: ___', options: ['네, 미국 사람입니까.', '아니요, 호주 사람입니다.'], answer: 1, explain: 'Câu trả lời phải dùng đuôi trần thuật 입니다, không dùng 입니까.' }
    ],
    wbDialogues: [
      { a: '(SBT tr.19) A: ___ / B: 반갑습니다.', bBefore: 'A: ', bAfter: '', answer: '처음 뵙겠습니다.', explain: 'Câu chào gặp lần đầu tương ứng với 반갑습니다.' },
      { a: '(SBT tr.19) A: 이 사람은 흐엉 씨입니까?', bBefore: 'B: 네, 흐엉 씨', bAfter: '.', answer: '입니다', explain: 'Trả lời khẳng định trang trọng.' },
      { a: '(SBT tr.19) A: 회사원입니까?', bBefore: 'B: 아니요, 선생님', bAfter: '.', answer: '입니다', explain: 'Đính chính nghề nghiệp: 아니요, 선생님입니다.' },
      { a: '(SBT tr.19) A: 일본 사람입니까?', bBefore: 'B: 아니요, 중국 사람', bAfter: '.', answer: '입니다', explain: 'Đính chính quốc tịch: 아니요, 중국 사람입니다.' },
      { a: '(SBT tr.19) A: 안녕히 가세요.', bBefore: 'B: 안녕히 ', bAfter: '.', answer: '계세요', explain: 'Người ở lại nói 안녕히 가세요, người ra về đáp 안녕히 계세요.' }
    ],
    wbTranslate: [
      { vi: 'Tôi là người Việt Nam. (Đuôi -입니다)', answer: '저는 베트남 사람입니다.' },
      { vi: 'Tôi là học sinh. (Đuôi -이에요)', answer: '저는 학생이에요.' },
      { vi: 'Rất vui được gặp bạn.', answer: '만나서 반갑습니다.' }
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
        title: '듣기 1 (Bài 2): Nghe mô tả phòng học và chọn đồ vật KHÔNG CÓ',
        audio: '우리 교실에 책상하고 의자가 있어요. 컴퓨터도 있어요. 하지만 텔레비전은 없어요.',
        scriptVi: 'Trong lớp học có bàn, ghế và máy tính. Nhưng không có TV.',
        q: '우리 교실에 무엇이 없습니까?',
        options: ['책상', '컴퓨터', '텔레비전', '의자'],
        answer: 2,
        explain: '"하지만 텔레비전은 없어요."'
      },
      {
        title: '듣기 2 (Bài 2): Nghe hỏi đường trong trường',
        audio: '실례지만 화장실이 어디에 있어요? 저기 도서관 일 층에 있어요.',
        scriptVi: 'Xin lỗi nhà vệ sinh ở đâu ạ? Ở tầng 1 thư viện đằng kia ạ.',
        q: '화장실이 어디에 있습니까?',
        options: ['도서관 1층', '교실 안', '학교 앞', '식당 2층'],
        answer: 0,
        explain: '"저기 도서관 일 층에 있어요."'
      },
      {
        title: '듣기 3 (Bài 2): Nghe hội thoại hỏi đồ vật',
        audio: '이것은 무엇입니까? 공책입니다. 저것은 무엇입니까? 저것은 한국어 사전입니다.',
        scriptVi: 'Cái này là gì? Là quyển vở. Cái kia là gì? Là từ điển tiếng Hàn.',
        q: '저것은 무엇입니까?',
        options: ['공책입니다.', '한국어 사전입니다.', '시계입니다.', '가방입니다.'],
        answer: 1,
        explain: '"저것은 한국어 사전입니다."'
      },
      {
        title: '듣기 4 (Bài 2 O–X): Nghe giới thiệu trường học',
        audio: '여기는 한국대학교입니다. 학교 안에 도서관과 학생 식당이 있습니다. 하지만 은행은 없습니다.',
        scriptVi: 'Đây là Đại học Hàn Quốc. Trong trường có thư viện và căn tin sinh viên. Nhưng không có ngân hàng.',
        q: '학교 안에 은행이 있습니다.',
        options: ['O (맞습니다 — Đúng)', 'X (틀립니다 — Sai)'],
        answer: 1,
        explain: 'Sai (X): "하지만 은행은 없습니다."'
      }
    ],
    readingPassage: {
      kr: '여기는 한국 대학교입니다. 학교 안에 도서관, 식당, 그리고 편의점이 있습니다. 제 교실은 2층에 있습니다. 교실 안에 책상, 의자, 칠판, 그리고 컴퓨터가 있습니다. 학생들이 지금 교실에 있습니다.',
      vi: 'Đây là Đại học Hàn Quốc. Trong trường có thư viện, căn tin và cửa hàng tiện lợi. Lớp học của tôi ở tầng 2. Trong lớp có bàn, ghế, bảng đen và máy tính. Các học sinh hiện đang ở trong lớp.',
      questions: [
        { q: '제 교실은 몇 층에 있습니까?', qVi: 'Lớp học của tôi ở tầng mấy?', options: ['1층에 있습니다.', '2층에 있습니다.', '3층에 있습니다.', '지하에 있습니다.'], answer: 1, explain: '"제 교실은 2층에 있습니다."' },
        { q: '학교 안에 무엇이 있습니까?', qVi: 'Trong trường có những địa điểm nào?', options: ['병원과 은행', '도서관, 식당, 편의점', '영화관과 공원', '우체국과 서점'], answer: 1, explain: '"도서관, 식당, 그리고 편의점이 있습니다."' }
      ],
      writingTask: '쓰기 (Luyện viết): 여러분의 교실이나 방을 소개해 보세요. (Hãy viết 3–4 câu miêu tả phòng học/phòng của bạn bằng tiếng Hàn).'
    },
    workbook: [
      { type: 'fill', before: '(SBT tr.22) ', after: '는 어디입니까? — 도서관입니다. (여기/어디/무엇/이것)', answer: '여기', hint: 'Chọn từ trong: 무엇, 어디, 여기, 이것', explain: '여기는 어디입니까? (Đây là đâu?).' },
      { type: 'fill', before: '(SBT tr.22) 저기는 ', after: '입니까? — 교실입니다.', answer: '어디', hint: 'Hỏi địa điểm → 어디', explain: '저기는 어디입니까?.' },
      { type: 'fill', before: '(SBT tr.22) 그것은 ', after: '입니까? — 책입니다.', answer: '무엇', hint: 'Hỏi đồ vật → 무엇', explain: '그것은 무엇입니까? (Cái đó là cái gì?).' },
      { type: 'fill', before: '(SBT tr.22) ', after: '은 시계입니까? — 네, 시계입니다.', answer: '이것', hint: 'Cái này → 이것', explain: '이것은 시계입니까?.' },
      { type: 'fill', before: '(SBT tr.25) 창문', after: ' 있습니다. (이/가)', answer: '이', hint: '창문 có patchim ㄴ', explain: 'Có patchim + 이.' },
      { type: 'fill', before: '(SBT tr.25) 가게', after: ' 있습니다. (이/가)', answer: '가', hint: '가게 không patchim', explain: 'Không patchim + 가.' },
      { type: 'fill', before: '(SBT tr.25) 컴퓨터', after: ' 없습니다. (이/가)', answer: '가', hint: '컴퓨터 không patchim', explain: 'Không patchim + 가.' },
      { type: 'fill', before: '(SBT tr.25) 은행', after: ' 없습니다. (이/가)', answer: '이', hint: '은행 có patchim ㅇ', explain: 'Có patchim + 이.' },
      { type: 'fill', before: '(SBT tr.25) 의자', after: ' 없습니다. (이/가)', answer: '가', hint: '의자 không patchim', explain: 'Không patchim + 가.' }
    ],
    wbVocabMCQ: [
      { q: '(SBT tr.21) Chọn từ KHÔNG CÙNG NHÓM: 책상 · 일본 · 칠판 · 시계', options: ['책상', '일본', '칠판', '시계'], answer: 1, explain: '일본 (Nhật Bản) là tên quốc gia; 3 từ còn lại là đồ vật trong lớp học.' },
      { q: '(SBT tr.21) Chọn từ KHÔNG CÙNG NHÓM: 주부 · 컴퓨터 · 라디오 · 텔레비전', options: ['주부', '컴퓨터', '라디오', '텔레비전'], answer: 0, explain: '주부 (nội trợ) là nghề nghiệp; 3 từ còn lại là đồ điện tử.' },
      { q: '(SBT tr.21) Chọn từ KHÔNG CÙNG NHÓM: 교실 · 백화점 · 강의실 · 베트남', options: ['교실', '백화점', '강의실', '베트남'], answer: 3, explain: '베트남 là quốc gia; 3 từ còn lại là địa điểm/phòng ốc.' },
      { q: '(SBT tr.21) Chọn từ KHÔNG CÙNG NHÓM: 사전 · 화장실 · 은행 · 학교', options: ['사전', '화장실', '은행', '학교'], answer: 0, explain: '사전 (từ điển) là đồ vật; 3 từ còn lại là địa điểm.' }
    ],
    wbDialogues: [
      { a: 'A: 여기가 어디예요?', bBefore: 'B: 여기는 한국어 교실', bAfter: '.', answer: '이에요', explain: '교실 có patchim ㄹ → 이에요.' },
      { a: 'A: 교실에 컴퓨터가 있어요?', bBefore: 'B: 네, 컴퓨터', bAfter: ' 있어요.', answer: '가', explain: '컴퓨터 không patchim → 가.' }
    ],
    wbTranslate: [
      { vi: 'Đây là thư viện.', answer: '여기는 도서관이에요.' },
      { vi: 'Trong lớp học có bàn học.', answer: '교실에 책상이 있어요.' },
      { vi: 'Nhà vệ sinh ở đâu ạ?', answer: '화장실이 어디에 있어요?' }
    ],
    culture: {
      title: 'Văn hoá Hàn Quốc (문화) — Đời sống sinh viên đại học Hàn Quốc (캠퍼스 생활)',
      body: 'Khuôn viên các trường đại học Hàn Quốc (như SNU, Yonsei, Korea Univ) rất rộng, tích hợp đủ thư viện mở cửa 24h mùa thi, căn tin giá rẻ (학식), quán cà phê và cửa hàng tiện lợi ngay trong trường. Mùa thu và mùa xuân còn có lễ hội đại học (대학교 축제) rất sôi động!'
    }
  },

  'b1-3': {
    lessonTitle: 'Bài 3: Sinh hoạt hằng ngày (일상생활)',
    bookRef: 'Tiếng Hàn Tổng hợp 1 · Bài 3 + Sách bài tập Workbook',
    vocab: [
      { kr: '가다', vi: 'Đi', hanViet: '', cat: 'Động từ' },
      { kr: '오다', vi: 'Đến', hanViet: '', cat: 'Động từ' },
      { kr: '먹다', vi: 'Ăn', hanViet: '', cat: 'Động từ' },
      { kr: '마시다', vi: 'Uống', hanViet: '', cat: 'Động từ' },
      { kr: '공부하다', vi: 'Học bài', hanViet: 'Công Phu', cat: 'Động từ' },
      { kr: '일하다', vi: 'Làm việc', hanViet: '', cat: 'Động từ' },
      { kr: '읽다', vi: 'Đọc', hanViet: '', cat: 'Động từ' },
      { kr: '보다', vi: 'Xem / Nhìn', hanViet: '', cat: 'Động từ' },
      { kr: '만나다', vi: 'Gặp gỡ', hanViet: '', cat: 'Động từ' },
      { kr: '운동하다', vi: 'Tập thể dục', hanViet: 'Vận Động', cat: 'Động từ' }
    ],
    grammars: [
      {
        title: '1. V + -습니다 / -ㅂ니다 (Đuôi động từ trang trọng)',
        desc: 'Gốc động từ có patchim + 습니다 (먹습니다), không patchim + ㅂ니다 (갑니다).',
        examples: [
          { kr: '저는 학교에 갑니다.', vi: 'Tôi đi đến trường.' },
          { kr: '식당에서 밥을 먹습니다.', vi: 'Tôi ăn cơm ở nhà hàng.' }
        ]
      },
      {
        title: '2. N + 을/를 (Tiểu từ tân ngữ)',
        desc: 'Gắn sau danh từ chịu tác động của động từ. Có patchim + 을 (책을), không patchim + 를 (커피를).',
        examples: [
          { kr: '도서관에서 책을 읽어요.', vi: 'Tôi đọc sách ở thư viện.' },
          { kr: '카페에서 커피를 마셔요.', vi: 'Tôi uống cà phê ở quán.' }
        ]
      },
      {
        title: '3. Địa điểm + 에서 (Tại nơi diễn ra hành động)',
        desc: 'Khác với 에 (vị trí tĩnh), 에서 dùng với mọi động từ hành động (ăn, học, gặp, làm việc...).',
        examples: [
          { kr: '집에서 한국어를 공부해요.', vi: 'Tôi học tiếng Hàn ở nhà.' },
          { kr: '공원에서 운동해요.', vi: 'Tôi tập thể dục ở công viên.' }
        ]
      }
    ],
    copySentences: [
      { kr: '저는 매일 도서관에서 한국어를 공부해요.', vi: 'Mỗi ngày tôi học tiếng Hàn ở thư viện.' },
      { kr: '카페에서 친구를 만나고 커피를 마셔요.', vi: 'Tôi gặp bạn và uống cà phê ở quán cà phê.' },
      { kr: '저녁에 공원에서 운동합니다.', vi: 'Buổi tối tôi tập thể dục ở công viên.' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại 1 (말하기 1) — Hỏi lịch sinh hoạt hôm nay',
        lines: [
          { speaker: '수진', kr: '남 씨, 오늘 오후에 뭐 해요?', vi: 'Nam ơi, chiều nay bạn làm gì thế?' },
          { speaker: '남', kr: '도서관에서 한국어를 공부해요. 수진 씨는요?', vi: 'Mình học tiếng Hàn ở thư viện. Còn Sujin?' },
          { speaker: '수진', kr: '저는 친구를 만나서 영화를 봐요.', vi: 'Mình gặp bạn rồi đi xem phim.' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: 'Nghe 1 (듣기 1): Nghe và chọn việc bạn Minh (민 씨) làm vào buổi chiều',
        audio: '저는 오전에 학교에서 수업을 들어요. 오후에는 도서관에서 책을 읽고 운동해요.',
        scriptVi: 'Buổi sáng tôi nghe giảng ở trường. Buổi chiều tôi đọc sách ở thư viện và tập thể dục.',
        q: 'Buổi chiều bạn Minh làm gì?',
        options: ['Đọc sách ở thư viện và tập thể dục', 'Đi xem phim', 'Ngủ ở nhà', 'Đi mua sắm'],
        answer: 0,
        explain: '"오후에는 도서관에서 책을 읽고 운동해요."'
      }
    ],
    readingPassage: {
      kr: '저는 매일 아침 7시에 일어납니다. 아침에 집에서 빵을 먹고 우유를 마십니다. 오전에는 회사에서 일합니다. 저녁에는 한국어 학원에서 한국어를 공부합니다. 주말에는 친구와 같이 영화를 봅니다.',
      vi: 'Mỗi sáng tôi thức dậy lúc 7 giờ. Buổi sáng tôi ăn bánh mì và uống sữa ở nhà. Buổi sáng tôi làm việc ở công ty. Buổi tối tôi học tiếng Hàn ở trung tâm. Cuối tuần tôi xem phim cùng bạn.',
      questions: [
        { q: 'Buổi tối người viết làm gì?', options: ['Làm việc ở công ty', 'Học tiếng Hàn ở trung tâm', 'Xem phim cùng bạn', 'Ăn bánh mì'], answer: 1, explain: '"저녁에는 한국어 학원에서 한국어를 공부합니다."' }
      ],
      writingTask: 'Luyện viết: Hãy viết 3–4 câu kể lại lịch sinh hoạt một ngày của bạn (dùng 에서 và 을/를).'
    },
    workbook: [
      { type: 'fill', before: '저는 책', after: ' 읽습니다.', answer: '을', hint: '책 có patchim ㄱ → 을', explain: 'Tân ngữ có patchim + 을.' },
      { type: 'fill', before: '카페에서 커피', after: ' 마셔요.', answer: '를', hint: '커피 không patchim → 를', explain: 'Tân ngữ không patchim + 를.' },
      { type: 'fill', before: '도서관', after: ' 한국어를 공부해요.', answer: '에서', hint: 'Nơi diễn ra hành động học', explain: 'Hành động 공부하다 đi với 에서.' },
      { type: 'fill', before: '식당에서 밥을 먹', after: '. (Đuôi trang trọng)', answer: '습니다', hint: '먹다 có patchim → 습니다', explain: 'Có patchim + 습니다.' },
      { type: 'fill', before: '오후에 친구를 만나', after: '. (Đuôi lịch sự)', answer: '요', hint: '만나다 → 만나요', explain: 'Chia đuôi -아요 của 만나다 là 만나요.' },
      { type: 'fill', before: '집에서 영화를 ', after: '. (Đuôi lịch sự của 보다)', answer: '봐요', hint: '보 + 아요 → 봐요', explain: 'ㅗ + ㅏ rút gọn thành ㅘ → 봐요.' }
    ],
    wbVocabMCQ: [
      { q: 'Động từ "마시다" nghĩa là gì?', options: ['Ăn', 'Uống', 'Đọc', 'Gặp'], answer: 1, explain: '마시다 = Uống.' },
      { q: 'Động từ "운동하다" có âm Hán-Việt là:', options: ['Công Phu', 'Vận Động', 'Học Tập', 'Sinh Hoạt'], answer: 1, explain: '운동 = Vận Động (tập thể dục).' },
      { q: 'Chọn động từ đi đúng với "영화를 ___":', options: ['먹어요', '봐요', '마셔요', '읽어요'], answer: 1, explain: '영화를 보다 = Xem phim.' }
    ],
    wbDialogues: [
      { a: 'A: 어디에서 밥을 먹어요?', bBefore: 'B: 한국 식당', bAfter: ' 먹어요.', answer: '에서', explain: 'Nơi diễn ra hành động ăn → 에서.' },
      { a: 'A: 지금 뭐 해요?', bBefore: 'B: 한국어를 공부', bAfter: '.', answer: '해요', explain: '공부하다 → 공부해요.' }
    ],
    wbTranslate: [
      { vi: 'Tôi uống cà phê ở quán cà phê.', answer: '카페에서 커피를 마셔요.' },
      { vi: 'Tôi đọc sách ở thư viện.', answer: '도서관에서 책을 읽어요.' }
    ],
    culture: {
      title: 'Văn hoá Hàn Quốc (문화) — Văn hoá quán ăn & Học bài ở Café (카공족)',
      body: 'Ở Hàn Quốc có từ "카공족" (Ka-gong-jok: hội học bài ở quán cà phê). Sinh viên và người đi làm rất thích mang laptop ra quán cà phê học tiếng hoặc làm việc vì không gian đẹp, Wi-Fi mạnh và có ổ cắm ở mọi bàn.'
    }
  },

  'b2-1': {
    lessonTitle: 'Quyển 2 · Bài 01: 만남 (Gặp gỡ)',
    bookRef: 'Tiếng Hàn Tổng hợp Sơ cấp 2 · tr.17–36 (Trích từ PDF Google Drive)',
    vocab: [
      { kr: '남편', vi: 'Chồng', hanViet: 'Nam Phiên', cat: 'Mối quan hệ' },
      { kr: '아내', vi: 'Vợ', hanViet: '', cat: 'Mối quan hệ' },
      { kr: '선배', vi: 'Tiền bối (người lớp trước)', hanViet: 'Tiên Bối', cat: 'Mối quan hệ' },
      { kr: '후배', vi: 'Hậu bối (người lớp sau)', hanViet: 'Hậu Bối', cat: 'Mối quan hệ' },
      { kr: '주인', vi: 'Chủ nhân / Chủ nhà', hanViet: 'Chủ Nhân', cat: 'Mối quan hệ' },
      { kr: '손님', vi: 'Khách', hanViet: '', cat: 'Mối quan hệ' },
      { kr: '상사', vi: 'Thượng cấp (cấp trên)', hanViet: 'Thượng Ty', cat: 'Mối quan hệ' },
      { kr: '부하', vi: 'Nhân viên (cấp dưới)', hanViet: 'Bộ Hạ', cat: 'Mối quan hệ' },
      { kr: '초대하다', vi: 'Mời', hanViet: 'Chiêu Đãi', cat: 'Thăm hỏi' },
      { kr: '초대를 받다', vi: 'Nhận lời mời', hanViet: '', cat: 'Thăm hỏi' },
      { kr: '방문하다', vi: 'Thăm hỏi / Đến thăm', hanViet: 'Phóng Vấn', cat: 'Thăm hỏi' },
      { kr: '소개하다', vi: 'Giới thiệu', hanViet: 'Giới Thiệu', cat: 'Thăm hỏi' },
      { kr: '인사하다', vi: 'Chào hỏi', hanViet: 'Nhân Sự', cat: 'Thăm hỏi' },
      { kr: '잘 먹겠습니다', vi: 'Tôi sẽ ăn rất ngon (trước khi ăn)', hanViet: '', cat: 'Lời chào' },
      { kr: '잘 먹었습니다', vi: 'Tôi đã ăn rất ngon (sau khi ăn)', hanViet: '', cat: 'Lời chào' },
      { kr: '실례하겠습니다', vi: 'Xin lỗi... / Xin phép', hanViet: 'Thất Lễ', cat: 'Lời chào' },
      { kr: '실례했습니다', vi: 'Xin lỗi đã làm phiền', hanViet: 'Thất Lễ', cat: 'Lời chào' }
    ],
    grammars: [
      {
        title: '1. N + 의 (Của)',
        desc: 'Thể hiện sự sở hữu/phụ thuộc (nghĩa là "của"). Lưu ý rút gọn: 저의 → 제, 나의 → 내. Khi phát âm tiểu từ sở hữu 의 có thể đọc là [에].',
        examples: [
          { kr: '오늘은 친구의 생일입니다.', vi: 'Hôm nay là sinh nhật của bạn tôi.' },
          { kr: '김 선생님의 가방이 책상 위에 있어요.', vi: 'Cặp của thầy Kim ở trên bàn.' },
          { kr: '제 가족을 소개하겠습니다.', vi: 'Tôi sẽ giới thiệu gia đình tôi.' }
        ]
      },
      {
        title: '2. V/A + -(으)ㄹ 때 (Khi...)',
        desc: 'Biểu hiện thời điểm xảy ra sự việc. Có patchim + 을 때 (먹을 때), không patchim hoặc patchim ㄹ + ㄹ 때 (아플 때, 살 때).',
        examples: [
          { kr: '아플 때 이 약을 드세요.', vi: 'Lúc (bạn) bị đau thì hãy uống thuốc này nhé.' },
          { kr: '밥을 먹을 때 전화가 왔어요.', vi: 'Khi (tôi) đang ăn cơm thì điện thoại đến.' },
          { kr: '한국에서 살 때 태권도를 배웠어요.', vi: 'Tôi đã học Taekwondo khi sống ở Hàn Quốc.' }
        ]
      },
      {
        title: '3. V + -아/어 주다 (Làm gì cho ai) · Kính ngữ: -아/어 드리다',
        desc: 'Biểu hiện thực hiện một hành động nào đó cho người khác. Nếu người nhận hành động lớn tuổi/cấp trên thì dùng -아/어 드리다.',
        examples: [
          { kr: '창문을 좀 닫아 주세요.', vi: 'Xin hãy đóng cửa sổ giúp cho.' },
          { kr: '초대해 주셔서 감사합니다.', vi: 'Xin cảm ơn vì (đã) mời.' },
          { kr: '제가 사진을 찍어 드릴까요?', vi: 'Tôi chụp ảnh cho anh/chị nhé?' }
        ]
      }
    ],
    copySentences: [
      { kr: '오늘은 친구의 생일입니다.', vi: 'Hôm nay là sinh nhật của bạn tôi.' },
      { kr: '밥을 먹을 때 전화가 왔어요.', vi: 'Khi đang ăn cơm thì điện thoại đến.' },
      { kr: '초대해 주셔서 감사합니다.', vi: 'Xin cảm ơn vì đã mời.' },
      { kr: '제가 사진을 찍어 드릴까요?', vi: 'Tôi chụp ảnh giúp anh/chị nhé?' }
    ],
    speakingDialogues: [
      {
        title: 'Hội thoại mẫu Bài 01 (말하기) — Thăm nhà & Giới thiệu người quen',
        lines: [
          { speaker: '흐엉', kr: '실례하겠습니다. 초대해 주셔서 정말 감사합니다.', vi: 'Xin phép (vào nhà). Cảm ơn anh/chị rất nhiều vì đã mời.' },
          { speaker: '준영', kr: '어서 오세요! 이쪽은 제 아내예요. 여보, 이분은 회사 후배 흐엉 씨예요.', vi: 'Mời vào! Đây là vợ tôi. Em ơi, đây là Hương — hậu bối cùng công ty anh.' },
          { speaker: '흐엉', kr: '안녕하세요? 처음 뵙겠습니다. 음식이 정말 맛있어 보여요. 잘 먹겠습니다!', vi: 'Xin chào chị? Rất hân hạnh được gặp chị lần đầu. Đồ ăn trông ngon quá. Em xin phép ăn ngon miệng ạ!' }
        ]
      }
    ],
    listeningExercises: [
      {
        title: 'Nghe 1 (듣기 1): Nghe câu và chọn thời điểm xảy ra sự việc',
        audio: '언제 태권도를 배웠어요? 한국에서 살 때 태권도를 배웠어요.',
        scriptVi: 'Bạn đã học Taekwondo khi nào vậy? Tôi đã học Taekwondo khi sống ở Hàn Quốc.',
        q: 'Người nói đã học Taekwondo vào lúc nào?',
        options: ['Khi còn học tiểu học ở Việt Nam', 'Khi sống ở Hàn Quốc', 'Khi đi du lịch Nhật Bản', 'Tuần trước'],
        answer: 1,
        explain: '"한국에서 살 때 태권도를 배웠어요."'
      },
      {
        title: 'Nghe 2 (듣기 2): Nghe hội thoại và chọn lời đề nghị giúp đỡ',
        audio: '가방이 아주 무거워 보이네요. 제가 들어 드릴까요? 네, 감사합니다.',
        scriptVi: 'Cái túi trông nặng quá. Để tôi xách giúp anh/chị nhé? Vâng, cảm ơn bạn.',
        q: 'Người nói đề nghị giúp việc gì?',
        options: ['Chụp ảnh hộ', 'Đóng cửa sổ hộ', 'Xách túi nặng hộ', 'Cho mượn cục tẩy'],
        answer: 2,
        explain: '"제가 들어 드릴까요?" = Để tôi xách giúp nhé?'
      }
    ],
    readingPassage: {
      kr: '토요일에 선배의 집에 초대를 받아서 방문했습니다. 한국에서는 다른 사람의 집을 방문할 때 작은 선물을 준비해서 갑니다. 선배의 아내께서 맛있는 한국 음식을 많이 만들어 주셨습니다. 밥을 먹기 전에 "잘 먹겠습니다"라고 인사했습니다.',
      vi: 'Thứ Bảy tôi nhận được lời mời đến thăm nhà tiền bối. Ở Hàn Quốc khi đến thăm nhà người khác thường chuẩn bị một món quà nhỏ mang theo. Vợ của tiền bối đã nấu cho rất nhiều món Hàn ngon. Trước khi ăn cơm tôi đã chào "Tôi sẽ ăn thật ngon ạ".',
      questions: [
        { q: 'Người viết đã đến thăm nhà ai vào thứ Bảy?', options: ['Nhà cấp dưới (부하)', 'Nhà tiền bối (선배)', 'Nhà bác sĩ', 'Nhà bạn tiểu học'], answer: 1, explain: '"선배의 집에 초대를 받아서 방문했습니다."' },
        { q: 'Trước khi ăn cơm, người viết đã nói câu gì?', options: ['실례했습니다', '잘 먹겠습니다', '잘 먹었습니다', '안녕히 가세요'], answer: 1, explain: '"밥을 먹기 전에 잘 먹겠습니다라고 인사했습니다."' }
      ],
      writingTask: 'Luyện viết: Viết 3 câu kể về lần bạn được mời đến nhà bạn bè/người quen (dùng 의, -(으)ㄹ 때 và -아/어 주다).'
    },
    workbook: [
      { type: 'fill', before: '오늘은 친구', after: ' 생일입니다. (Của bạn)', answer: '의', hint: 'Tiểu từ sở hữu "của"', explain: '친구 + 의 = của bạn.' },
      { type: 'fill', before: '밥을 먹', after: ' 전화가 왔어요. (Khi đang ăn)', answer: '을 때', hint: '먹다 có patchim → 을 때', explain: 'Có patchim + 을 때.' },
      { type: 'fill', before: '아', after: ' 이 약을 드세요. (Khi bị đau - 아프다)', answer: '플 때', hint: '아프다 không patchim → 아플 때', explain: '아프 + ㄹ 때 → 아플 때.' },
      { type: 'fill', before: '날씨가 더', after: ' 수영장에 가요. (Bất quy tắc ㅂ của 덥다)', answer: '울 때', hint: '덥다 → 더우 + ㄹ 때', explain: 'ㅂ biến thành 우 → 더울 때.' },
      { type: 'fill', before: '창문을 좀 닫아 ', after: '. (Xin đóng giúp)', answer: '주세요', hint: '-아/어 주세요', explain: 'Nhờ vả lịch sự: 닫아 주세요.' },
      { type: 'fill', before: '초대해 ', after: ' 감사합니다. (Cảm ơn vì đã mời)', answer: '주셔서', hint: '주다 + 시 + 어서 → 주셔서', explain: 'Cụm cảm ơn chuẩn: 초대해 주셔서 감사합니다.' }
    ],
    wbVocabMCQ: [
      { q: 'Từ "선배" (Tiên Bối) đối nghĩa với từ nào?', options: ['상사', '후배', '손님', '주인'], answer: 1, explain: '선배 (tiền bối) ↔ 후배 (hậu bối).' },
      { q: 'Câu nói sau khi ăn xong bữa cơm tại nhà người Hàn là:', options: ['잘 먹겠습니다', '잘 먹었습니다', '실례하겠습니다', '초대합니다'], answer: 1, explain: 'Trước khi ăn: 잘 먹겠습니다 · Sau khi ăn xong: 잘 먹었습니다.' },
      { q: 'Từ "상사" nghĩa là gì?', options: ['Khách hàng', 'Cấp trên (thượng cấp)', 'Cấp dưới', 'Chủ nhà'], answer: 1, explain: '상사 = cấp trên ↔ 부하 = cấp dưới.' },
      { q: 'Động từ "방문하다" nghĩa là gì?', options: ['Mời', 'Giới thiệu', 'Đến thăm / Thăm hỏi', 'Chào hỏi'], answer: 2, explain: '방문하다 (Phóng Vấn) = đến thăm.' }
    ],
    wbDialogues: [
      { a: 'A: 제가 사진을 찍어 드릴까요?', bBefore: 'B: 네, ', bAfter: '. (Vâng, nhờ anh chụp hộ)', answer: '부탁합니다', explain: 'Đáp lại lời đề nghị giúp đỡ: 네, 부탁합니다.' },
      { a: 'A: 지우개 좀 빌려 주시겠어요?', bBefore: 'B: 네, 여기 ', bAfter: '. (Vâng, đây ạ)', answer: '있어요', explain: 'Khi đưa đồ cho ai: 네, 여기 있어요.' }
    ],
    wbTranslate: [
      { vi: 'Hôm nay là sinh nhật của bạn tôi.', answer: '오늘은 친구의 생일입니다.' },
      { vi: 'Xin hãy đóng cửa sổ giúp cho.', answer: '창문을 좀 닫아 주세요.' },
      { vi: 'Cảm ơn vì đã mời.', answer: '초대해 주셔서 감사합니다.' }
    ],
    culture: {
      title: 'Văn hoá Hàn Quốc (문화) — Phép tắc thăm viếng nhà người Hàn (한국의 방문 예절)',
      body: 'Khi được mời đến nhà người Hàn Quốc (đặc biệt là tân gia 집들이), bạn nên mang theo một món quà nhỏ như trái cây, bánh ngọt, cà phê hoặc giấy vệ sinh/bột giặt (mang ý nghĩa chúc mọi việc suôn sẻ, nở rộ). Khi vào nhà nhớ cởi giày xếp gọn gàng hướng mũi ra ngoài, nói "실례하겠습니다" khi bước vào và "잘 먹었습니다" sau bữa ăn.'
    }
  }
};
