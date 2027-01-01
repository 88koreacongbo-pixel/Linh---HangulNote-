// HangulNote — Deep Teacher Lecture Summaries (Buổi 1–10) & Reading + Writing Review Exercises for Seoul K1

export const SEOUL_K1_DEEP_DATA = {
  'k1-b1': {
    summary: {
      takeaways: [
        'Nguyên lý cấu tạo chữ Hangeul: mô phỏng 3 yếu tố Trời (•), Đất (ㅡ), Người (ㅣ).',
        '10 nguyên âm cơ bản: ㅏ(a), ㅑ(ya), ㅓ(ơ), ㅕ(yơ), ㅗ(ô), ㅛ(yô), ㅜ(u), ㅠ(yu), ㅡ(ư), ㅣ(i).',
        '11 nguyên âm mở rộng: ㅐ(e), ㅔ(ê), ㅒ(ye), ㅖ(yê), ㅘ(oa), ㅙ(oe), ㅚ(uê), ㅝ(uơ), ㅞ(uê), ㅟ(uy), ㅢ(ưi).'
      ],
      formulas: [
        'Nguyên âm ĐỨNG (ㅏ ㅑ ㅓ ㅕ ㅣ ㅐ ㅔ) luôn ghép bên PHẢI phụ âm (가, 나, 다).',
        'Nguyên âm NẰM (ㅗ ㅛ ㅜ ㅠ ㅡ) luôn ghép bên DƯỚI phụ âm (고, 노, 두).',
        'Nguyên âm mở rộng ghép từ 2 nét: ㅗ+ㅏ=ㅘ, ㅜ+ㅓ=ㅝ, ㅡ+ㅣ=ㅢ.'
      ],
      teacherNotes: [
        'Cô giáo lưu ý thứ tự viết nét chuẩn: LUÔN viết từ TRÁI sang PHẢI, từ TRÊN xuống DƯỚI để nét chữ đều và đẹp.',
        'Nguyên âm đứng một mình KHÔNG bao giờ viết trơ trọi — bắt buộc gắn phụ âm câm ㅇ đứng trước (VD: 아, 어, 오, 우).',
        'Khẩu hình ㅓ vs ㅗ: đọc ㅓ hàm dưới hạ dọc tự nhiên (không chu môi); đọc ㅗ phải chu tròn môi rõ ngay từ đầu.',
        '3 nguyên âm ㅙ, ㅚ, ㅞ người Hàn hiện đại phát âm rất giống nhau (~"uê"), cần nhớ chính tả theo từng từ vựng cụ thể.'
      ],
      goldExamples: ['아이 (trẻ em)', '우유 (sữa)', '오이 (dưa chuột)', '여우 (con cáo)', '왜 (tại sao)', '위 (phía trên)'],
      traps: 'Tránh nhầm cặp ㅓ/ㅗ (커피 cà phê vs 코피 chảy máu cam) và cặp ㅐ/ㅔ (개 con chó vs 게 con cua).'
    },
    reading: {
      kr: '아이 · 오이 · 우유 · 여우 · 이유 · 여유 · 야구 · 예의',
      vi: 'Trẻ em · Dưa chuột · Sữa · Con cáo · Lý do · Thong thả · Bóng chày · Lễ nghi',
      q: 'Từ nào sau đây có nghĩa là "sữa"?',
      options: ['오이', '우유', '아이', '여우'],
      answer: 1,
      explain: '우(u) + 유(yu) = 우유 (sữa).'
    },
    writing: {
      translateVi: 'Hãy gõ bằng tiếng Hàn 3 từ: "trẻ em (a-i)", "sữa (u-yu)", "dưa chuột (ô-i)" (cách nhau bằng dấu cách):',
      expectedKr: '아이 우유 오이',
      promptFree: 'Dùng Bàn phím Hàn gõ thử 5 nguyên âm đôi: ㅘ ㅝ ㅚ ㅟ ㅢ và đọc to theo âm thanh!'
    }
  },
  'k1-b2': {
    summary: {
      takeaways: [
        '14 phụ âm thường: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ.',
        '5 phụ âm căng (đôi): ㄲ ㄸ ㅃ ㅆ ㅉ — căng dây thanh, dứt khoát, không bật hơi.',
        '4 phụ âm bật hơi: ㅋ(kh), ㅌ(th), ㅍ(ph), ㅊ(ch bật) — đẩy luồng hơi mạnh.'
      ],
      formulas: [
        'Bộ 3 tương ứng: ㄱ–ㄲ–ㅋ | ㄷ–ㄸ–ㅌ | ㅂ–ㅃ–ㅍ | ㅈ–ㅉ–ㅊ | ㅅ–ㅆ.',
        'ㅇ đứng ĐẦU âm tiết là âm câm; đứng CUỐI mới đọc là "ng".'
      ],
      teacherNotes: [
        'Cô giáo nhấn mạnh: ㄱ, ㄷ, ㅂ, ㅈ khi đứng ĐẦU từ sẽ hơi bật nhẹ (가다 nghe gần "kha-đa"), nhưng khi đứng GIỮA 2 nguyên âm sẽ mềm ra thành g, d, b, j (가구 ≈ kha-gu).',
        'Mẹo kiểm tra bật hơi (ㅋ ㅌ ㅍ ㅊ): đặt tờ giấy mỏng trước miệng, đọc âm bật hơi giấy phải bay mạnh; đọc âm căng (ㄲ ㄸ ㅃ ㅉ) giấy đứng yên.',
        'Phụ âm ㄹ đầu từ đọc nhẹ giữa r và l (라디오), không rung lưỡi mạnh như tiếng Nga.'
      ],
      goldExamples: ['가다 (đi) · 까다 (bóc) · 카메라 (máy ảnh)', '바지 (quần) · 빠르다 (nhanh) · 파도 (sóng)', '자다 (ngủ) · 짜다 (mặn) · 차 (trà/xe)'],
      traps: 'Không đọc âm căng ㄲ/ㄸ/ㅃ giống âm thường — âm căng cao giọng hơn và dứt khoát hơn.'
    },
    reading: {
      kr: '가수 · 구두 · 나무 · 라디오 · 바지 · 사자 · 어머니 · 커피 · 토마토 · 포도',
      vi: 'Ca sĩ · Giày da · Cây · Radio · Quần · Sư tử · Mẹ · Cà phê · Cà chua · Nho',
      q: 'Trong danh sách trên, từ nào chứa phụ âm BẬT HƠI?',
      options: ['나무 · 바지', '커피 · 토마토 · 포도', '가수 · 구두', '어머니 · 사자'],
      answer: 1,
      explain: '커(ㅋ), 피(ㅍ), 토(ㅌ), 포(ㅍ) đều là phụ âm bật hơi.'
    },
    writing: {
      translateVi: 'Gõ bằng tiếng Hàn 3 từ: "cà phê (커피)", "nho (포도)", "quần (바지)":',
      expectedKr: '커피 포도 바지',
      promptFree: 'Gõ lại bộ 3 phụ âm dễ nhầm: 가 까 카 · 바 빠 파 · 자 짜 차.'
    }
  },
  'k1-b3': {
    summary: {
      takeaways: [
        'Phụ âm cuối (받침 — Batchim) luôn đứng ở dưới cùng của khối âm tiết.',
        'Tất cả các phụ âm cuối khi đứng độc lập đều quy về đúng 7 âm đại diện: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ.',
        'Phụ âm cuối kép (겹받침) có 11 tổ hợp (ㄳ, ㄵ, ㄶ, ㄺ, ㄻ, ㄼ, ㄽ, ㄾ, ㄿ, ㅀ, ㅄ).'
      ],
      formulas: [
        'Nhóm ㄱ: ㄱ, ㄲ, ㅋ → [ㄱ] (부엌 → [부억])',
        'Nhóm ㄷ: ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ → [ㄷ] (꽃 → [꼳], 옷 → [옫])',
        'Nhóm ㅂ: ㅂ, ㅍ → [ㅂ] (앞 → [압])',
        'Nhóm còn lại giữ nguyên: ㄴ, ㄹ, ㅁ, ㅇ (방 = bang).'
      ],
      teacherNotes: [
        'Cô giáo lưu ý: âm cuối tiếng Hàn là ÂM ĐÓNG (giống tiếng Việt), tuyệt đối không xì hơi ở cuối chữ như tiếng Anh (옷 đọc [옫], không đọc "ốt-xì").',
        'Quy tắc nhớ nhanh phụ âm cuối kép: 8 tổ hợp đọc chữ TRƯỚC (ㄳ, ㄵ, ㄶ, ㄼ, ㄽ, ㄾ, ㅀ, ㅄ — VD: 값 [갑], 앉다 [안따]); chỉ 3 tổ hợp đọc chữ SAU (ㄺ, ㄻ, ㄿ — VD: 닭 [닥], 삶 [삼]).',
        'Ngoại lệ cực hay thi: 밟다 (giẫm) đọc [밥따], 읽고 (đọc và) đọc [일꼬]!'
      ],
      goldExamples: ['한국 [한국]', '꽃 [꼳]', '부엌 [부억]', '앞 [압]', '책상 [책쌍]', '삶 [삼]'],
      traps: 'Khi gặp nguyên âm ㅇ phía sau, phụ âm cuối kép KHÔNG bị mất mà tách ra: chữ trước ở lại, chữ sau nối sang (앉아요 → [안자요], 읽어요 → [일거요]).'
    },
    reading: {
      kr: '한국 · 학생 · 책상 · 교실 · 식당 · 도서관 · 부엌 · 꽃 · 옷 · 가방',
      vi: 'Hàn Quốc · Học sinh · Bàn học · Phòng học · Nhà hàng · Thư viện · Nhà bếp · Hoa · Quần áo · Cặp sách',
      q: 'Cặp từ nào có cùng âm cuối đại diện [ㄷ]?',
      options: ['꽃 · 옷', '한국 · 부엌', '학생 · 가방', '교실 · 도서관'],
      answer: 0,
      explain: '꽃(ㅊ) và 옷(ㅅ) đều quy về âm cuối đại diện [ㄷ] → [꼳], [옫].'
    },
    writing: {
      translateVi: 'Gõ bằng tiếng Hàn 3 từ có patchim: "Hàn Quốc", "hoa", "cặp sách":',
      expectedKr: '한국 꽃 가방',
      promptFree: 'Thử viết 3 từ tiếng Hàn có phụ âm cuối ㅇ (ng), VD: 방, 가방, 학생.'
    }
  },
  'k1-b4': {
    summary: {
      takeaways: [
        'Nắm chắc 6 quy tắc biến âm chuẩn Seoul giúp nghe và nói tự nhiên như người bản xứ.',
        'Nối âm (연음), Mũi hoá (비음화), Căng hoá (경음화), Bật hơi hoá (격음화), Lỏng hoá (유음화), Vòm hoá (구개음화).'
      ],
      formulas: [
        'Nối âm: Patchim + ㅇ → nối sang (한국어 → [한구거], 발음이 → [바르미])',
        'Mũi hoá: ㄱ/ㄷ/ㅂ + ㄴ/ㅁ → ㅇ/ㄴ/ㅁ (한국말 → [한궁말], 밥 먹어 → [밤 머거])',
        'Căng hoá: ㄱ/ㄷ/ㅂ + ㄱ/ㄷ/ㅂ/ㅅ/ㅈ → căng (학교 → [학꾜], 식당 → [식땅])',
        'Bật hơi hoá: ㅎ + ㄱ/ㄷ/ㅂ/ㅈ (hoặc ngược lại) → ㅋ/ㅌ/ㅍ/ㅊ (좋다 → [조타])',
        'Vòm hoá: ㄷ/ㅌ + 이/히 → ㅈ/ㅊ (같이 → [가치]) · Lỏng hoá: ㄴ+ㄹ / ㄹ+ㄴ → ㄹ+ㄹ (연락 → [열락])'
      ],
      teacherNotes: [
        'Cô giáo nhấn mạnh: phụ âm cuối ㅇ KHÔNG BAO GIỜ nối âm sang âm tiết sau (영어 vẫn đọc [영어], không đọc [영거]).',
        'Phụ âm cuối ㅎ khi gặp nguyên âm ㅇ phía sau sẽ bị CÂM hoàn toàn: 좋아요 → [조아요], 많아요 → [마나요], 싫어요 → [시러요]!',
        'Luôn viết đúng chính tả gốc (VD: 같이), chỉ áp dụng biến âm khi ĐỌC và NGHE ([가치]).'
      ],
      goldExamples: ['한국어 [한구거]', '한국말 [한궁말]', '같이 [가치]', '좋아요 [조아요]', '학교 [학꾜]', '설날 [설랄]'],
      traps: 'Rất nhiều bạn mới đọc tách rời từng chữ [한-국-어] hoặc đọc [가티] thay vì [가치]. Hãy luyện đọc nối trơn ngay từ đầu!'
    },
    reading: {
      kr: '한국어 발음이 정말 좋아요. 주말에 친구와 같이 학교 앞 식당에서 밥을 먹어요.',
      vi: 'Phát âm tiếng Hàn thật sự rất tốt. Cuối tuần tôi cùng bạn ăn cơm ở quán ăn trước cổng trường.',
      q: 'Trong câu trên, từ "같이" và "식당" được phát âm chuẩn là:',
      options: ['[가티] · [식당]', '[가치] · [식땅]', '[가지] · [싱당]', '[가시] · [식땅]'],
      answer: 1,
      explain: '같이 → [가치] (Vòm hoá), 식당 → [식땅] (Căng hoá).'
    },
    writing: {
      translateVi: 'Viết lại ĐÚNG CHÍNH TẢ câu sau (không viết theo phiên âm [한구거 바르미 조아요]):',
      expectedKr: '한국어 발음이 좋아요.',
      promptFree: 'Gõ 3 từ có biến âm mà bạn dễ nhầm nhất và vào mục Phát âm để kiểm tra lại.'
    }
  },
  'k1-b5': {
    summary: {
      takeaways: [
        'Từ vựng quốc gia (한국, 베트남, 미국, 일본, 중국, 호주) & nghề nghiệp (학생, 선생님, 회사원, 의사, 은행원, 공무원).',
        'Câu khẳng định: N + 입니다 (trang trọng) / N + 이에요·예요 (lịch sự).',
        'Câu phủ định: N + 이/가 아닙니다 / N + 이/가 아니에요 (Không phải là N).'
      ],
      formulas: [
        'Có patchim + 은 / 이 / 이에요 / 이 아니에요 (학생은, 학생이에요, 학생이 아니에요)',
        'Không patchim + 는 / 가 / 예요 / 가 아니에요 (저는, 의사예요, 의사가 아니에요)'
      ],
      teacherNotes: [
        'Cô giáo lưu ý cực kỳ quan trọng về "씨": chỉ gắn sau Tên hoặc Họ+Tên của NGƯỜI KHÁC (민수 씨 ✓, 김민수 씨 ✓). TUYỆT ĐỐI không gắn sau Họ đơn (김 씨 ✗) và không tự gắn cho chính mình (저는 린 씨예요 ✗)!',
        'Khi lần đầu gặp người lớn tuổi/cấp trên, dùng đuôi trang trọng "-입니다 / 처음 뵙겠습니다 / 만나서 반갑습니다".',
        'Nhớ quy tắc vàng: 은/는 nhấn mạnh THÔNG TIN ĐẰNG SAU (vị ngữ / so sánh), 이/가 nhấn mạnh CHỦ NGỮ đằng trước.'
      ],
      goldExamples: ['안녕하세요? 저는 베트남 사람이에요.', '저는 학생이 아니에요. 회사원이에요.', '민수 씨는 한국 사람입니까?'],
      traps: 'Hay quên tiểu từ 이/가 trước 아니에요 (viết sai: 학생 아니에요 → phải viết: 학생이 아니에요).'
    },
    reading: {
      kr: '안녕하세요? 제 이름은 린입니다. 저는 베트남 사람이에요. 학생이 아니에요. 한국 회사에서 일하는 회사원이에요. 만나서 반갑습니다!',
      vi: 'Xin chào? Tên tôi là Linh. Tôi là người Việt Nam. Tôi không phải là học sinh. Tôi là nhân viên công ty làm việc ở công ty Hàn Quốc. Rất vui được gặp bạn!',
      q: '린 씨는 학생입니까?',
      options: ['네, 학생입니다.', '아니요, 회사원입니다.', '아니요, 의사입니다.', '아니요, 선생님입니다.'],
      answer: 1,
      explain: 'Đoạn văn nói rõ: "학생이 아니에요. 회사원이에요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn (đuôi lịch sự): "Tôi không phải là học sinh. Tôi là nhân viên công ty."',
      expectedKr: '저는 학생이 아니에요. 회사원이에요.',
      promptFree: 'Viết 3 câu tự giới thiệu tên, quốc tịch và nghề nghiệp của chính bạn bằng tiếng Hàn!'
    }
  },
  'k1-b6': {
    summary: {
      takeaways: [
        'Từ vựng lớp học & phòng ở: 교실, 도서관, 화장실, 책상, 의자, 칠판, 컴퓨터, 시계, 가방, 침대.',
        'Đại từ chỉ định: 이것/그것/저것 (đồ vật) & 여기/거기/저기 (địa điểm).',
        'Mẫu câu mô tả tồn tại: Địa điểm + 에 + N + 이/가 있어요 / 없어요.'
      ],
      formulas: [
        '이것은 무엇입니까? — N입니다. (Cái này là gì?)',
        '여기는 어디입니까? — N입니다. (Đây là đâu?)',
        'N1(địa điểm) + 에 + N2 + 이/가 있어요/없어요.'
      ],
      teacherNotes: [
        'Cô giáo lưu ý phân biệt 3 khoảng cách: 이 (gần người nói), 그 (gần người nghe), 저 (xa cả 2 người).',
        'Từ chỉ phương hướng vị trí luôn đứng SAU danh từ: 책상 위 (trên bàn), 의자 아래/밑 (dưới ghế), 가방 안 (trong cặp), 학교 앞 (trước trường), 도서관 옆 (cạnh thư viện).',
        'Với 있다 / 없다 (có / ở đâu), LUÔN dùng tiểu từ 에 và tiểu từ chủ ngữ 이/가!'
      ],
      goldExamples: ['여기는 한국어 교실이에요.', '책상 위에 컴퓨터가 있어요.', '화장실이 어디에 있어요?'],
      traps: 'Tránh nhầm "이것" (cái này — dùng cho vật) với "여기" (ở đây — dùng cho nơi chốn).'
    },
    reading: {
      kr: '여기는 제 방입니다. 방 안에 침대와 책상이 있습니다. 책상 위에 컴퓨터와 한국어 책이 있습니다. 하지만 텔레비전은 없습니다.',
      vi: 'Đây là phòng của tôi. Trong phòng có giường và bàn học. Trên bàn có máy tính và sách tiếng Hàn. Nhưng không có TV.',
      q: '이 방에 무엇이 없습니까?',
      options: ['침대', '컴퓨터', '텔레비전', '한국어 책'],
      answer: 2,
      explain: '"하지만 텔레비전은 없습니다." = Nhưng không có TV.'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Trên bàn học có sách tiếng Hàn."',
      expectedKr: '책상 위에 한국어 책이 있어요.',
      promptFree: 'Viết 2–3 câu miêu tả trên bàn học của bạn hiện đang có gì và không có gì.'
    }
  },
  'k1-b7': {
    summary: {
      takeaways: [
        'Từ vựng cửa hàng, hoa quả, đồ uống & số đếm.',
        'Phân biệt 2 hệ thống số đếm: Số thuần Hàn (하나, 둘, 셋, 넷, 다섯...) và Số Hán-Hàn (일, 이, 삼, 사, 오...).',
        'Mẫu câu yêu cầu / mua hàng: N + 주세요 (Hãy cho tôi N).'
      ],
      formulas: [
        'Rút gọn số thuần Hàn trước danh từ đơn vị: 하나→한, 둘→두, 셋→세, 넷→네, 스물→스무.',
        'N + (số thuần Hàn + đơn vị) + 주세요. / 얼마예요? (Bao nhiêu tiền?)'
      ],
      teacherNotes: [
        'Cô giáo nhấn mạnh mẹo nhớ 2 bảng số không bao giờ nhầm: Đếm SỐ LƯỢNG (cái, người, ly, chai, tuổi, giờ) → Thuần Hàn; Nói GIÁ TIỀN, ngày tháng, phút, số điện thoại → Hán-Hàn!',
        'Nói giá tiền: 1.000 won = 천 원 (không nói 일천 원), 10.000 won = 만 원 (không nói 일만 원).'
      ],
      goldExamples: ['사과 두 개 주세요.', '오렌지 주스 한 병 주세요.', '모두 오천 원이에요.'],
      traps: 'Hay viết sai "사과 둘 개" hoặc "사과 이 개" → chuẩn phải là "사과 두 개"!'
    },
    reading: {
      kr: '손님: 어서 오세요? 사과하고 딸기가 있어요?\n주인: 네, 있어요. 사과가 아주 맛있어요.\n손님: 그럼 사과 세 개하고 물 두 병 주세요. 모두 얼마예요?\n주인: 모두 칠천 원이에요.',
      vi: 'Khách: Có táo và dâu tây không ạ? / Chủ: Có ạ, táo ngon lắm. / Khách: Vậy cho tôi 3 quả táo và 2 chai nước. Tổng cộng bao nhiêu ạ? / Chủ: Tổng 7.000 won ạ.',
      q: '손님은 무엇을 샀습니까?',
      options: ['사과 두 개와 딸기', '사과 세 개와 물 두 병', '딸기 세 개와 주스', '물 세 병'],
      answer: 1,
      explain: '"사과 세 개하고 물 두 병 주세요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Cho tôi 2 quả táo và 1 chai nước."',
      expectedKr: '사과 두 개하고 물 한 병 주세요.',
      promptFree: 'Thử viết 1 đoạn gọi mua 2 món đồ bất kỳ kèm hỏi giá tiền.'
    }
  },
  'k1-b8': {
    summary: {
      takeaways: [
        'Động từ sinh hoạt hằng ngày: 가다, 오다, 먹다, 마시다, 공부하다, 일하다, 읽다, 보다, 만나다, 운동하다.',
        'Chia đuôi lịch sự thân mật -아/어요 (dùng nhiều nhất trong giao tiếp hằng ngày).',
        'Phân biệt tiểu từ địa điểm 에 (đích đến) vs 에서 (nơi diễn ra hành động) & tiểu từ tân ngữ 을/를.'
      ],
      formulas: [
        'Gốc có nguyên âm ㅏ, ㅗ → + 아요 (가다→가요, 보다→봐요, 앉다→앉아요).',
        'Gốc có nguyên âm khác → + 어요 (먹다→먹어요, 마시다→마셔요, 배우다→배워요).',
        'Động từ -하다 → 해요 (공부하다→공부해요).'
      ],
      teacherNotes: [
        'Cô giáo lưu ý 4 quy tắc rút gọn nguyên âm khi chia -아/어요: ㅏ+ㅏ→ㅏ (가요), ㅗ+ㅏ→ㅘ (봐요), ㅜ+ㅓ→ㅝ (배워요), ㅣ+ㅓ→ㅕ (마셔요).',
        'Nhớ phân biệt: 학교에 가요 (đi ĐẾN trường — dùng 에) vs 학교에서 공부해요 (học TẠI trường — dùng 에서).',
        'Với động từ 하다 tách được (공부하다 = 공부를 하다), tiểu từ tân ngữ 을/를 gắn vào danh từ (한국어를 공부해요).'
      ],
      goldExamples: ['도서관에서 한국어를 공부해요.', '카페에서 친구를 만나고 커피를 마셔요.', '아침 8시에 학교에 가요.'],
      traps: 'Rất hay nhầm viết "도서관에 공부해요" (X) thay vì "도서관에서 공부해요" (O)!'
    },
    reading: {
      kr: '저는 매일 아침 7시에 일어나요. 집에서 밥을 먹고 8시에 회사에 가요. 회사에서 열심히 일해요. 저녁에는 학원에서 한국어를 공부해요.',
      vi: 'Mỗi sáng tôi dậy lúc 7 giờ. Ăn cơm ở nhà rồi 8 giờ đi làm. Tôi làm việc chăm chỉ ở công ty. Buổi tối tôi học tiếng Hàn ở trung tâm.',
      q: '이 사람은 저녁에 어디에서 한국어를 공부해요?',
      options: ['집에서', '회사에서', '학원에서', '카페에서'],
      answer: 2,
      explain: '"저녁에는 학원에서 한국어를 공부해요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Tôi uống cà phê ở quán cà phê."',
      expectedKr: '카페에서 커피를 마셔요.',
      promptFree: 'Viết 3 câu kể hoạt động sáng / chiều / tối của bạn dùng đuôi -아/어요 và 에서.'
    }
  },
  'k1-b9': {
    summary: {
      takeaways: [
        'Từ vựng nhà hàng & món ăn Hàn Quốc (김치찌개, 비빔밥, 불고기, 냉면, 떡볶이) & vị giác (맛있다, 맵다, 달다, 짜다, 싱겁다).',
        'Bộ danh từ chỉ đơn vị bắt buộc nhớ: 잔 (ly/cốc), 병 (chai), 그릇 (bát/tô), 인분 (phần ăn), 명/분 (người), 개 (cái).'
      ],
      formulas: [
        'Món ăn + Số thuần Hàn + 잔 / 병 / 그릇 / 인분 + 주세요.',
        'Danh từ 1 + 하고 / 와·과 + Danh từ 2 (Và / Cùng với).'
      ],
      teacherNotes: [
        'Cô giáo lưu ý văn hoá nhà hàng Hàn Quốc: gọi nhân viên nói lịch sự "여기요!" hoặc "저기요!" (không vẫy tay kiểu ra lệnh).',
        'Chú ý đơn vị "인분" (phần ăn cho bao nhiêu người) đi với SỐ HÁN-HÀN: 일인분 (1 phần), 이인분 (2 phần), 삼인분 (3 phần)!',
        'Phát âm chuẩn: 맛있다 đọc [마싣따], 맛있어요 đọc nối âm [마시써요]; 맛없다 đọc [마덥따].'
      ],
      goldExamples: ['불고기 이인분하고 공깃밥 두 그릇 주세요.', '아이스 아메리카노 한 잔 주세요.', '김치찌개가 조금 맵지만 맛있어요.'],
      traps: 'Rất dễ nhầm: 그릇/잔/병 dùng số THUẦN HÀN (한 잔, 두 병), nhưng 인분 dùng số HÁN-HÀN (이인분, 삼인분)!'
    },
    reading: {
      kr: '오늘 점심에 친구와 같이 한국 식당에 갔어요. 우리는 비빔밥 두 그릇하고 콜라 두 병을 시켰어요. 비빔밥이 정말 맛있었어요.',
      vi: 'Trưa nay tôi cùng bạn đến nhà hàng Hàn Quốc. Chúng tôi gọi 2 tô cơm trộn và 2 chai Coca. Cơm trộn thật sự rất ngon.',
      q: '두 사람은 식당에서 무엇을 시켰어요?',
      options: ['김치찌개와 물', '비빔밥 두 그릇과 콜라 두 병', '불고기 이인분', '냉면 한 그릇'],
      answer: 1,
      explain: '"비빔밥 두 그릇하고 콜라 두 병을 시켰어요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Cho tôi 2 ly Americano đá."',
      expectedKr: '아이스 아메리카노 두 잔 주세요.',
      promptFree: 'Viết 2 câu gọi món Hàn bạn thích nhất và miêu tả hương vị của nó.'
    }
  },
  'k1-b10': {
    summary: {
      takeaways: [
        'Ngày tháng & thứ theo thứ tự giảm dần (lớn → nhỏ): 년 (năm) → 월 (tháng) → 일 (ngày) → 요일 (thứ). VD: 2026년 12월 29일 화요일.',
        '7 thứ (Hán-Việt dễ nhớ): 월(Nguyệt·T2), 화(Hoả·T3), 수(Thuỷ·T4), 목(Mộc·T5), 금(Kim·T6), 토(Thổ·T7), 일(Nhật·CN) + 평일 (ngày thường) / 주말 (cuối tuần).',
        '4 ngữ pháp trọng tâm trên Slide Vườn Ươm Buổi 10: (1) N(thời gian)+에 (vào/lúc), (2) N+도 (cũng, cả), (3) N+만 (chỉ, mỗi), (4) V-(으)ㄹ 거예요 (sẽ làm gì).'
      ],
      formulas: [
        '1. N(thời gian) + 에 (Vào/lúc): 토요일에 친구를 만나요. Hỏi: 몇 월이에요? [며둴] · 며칠이에요? · 무슨 요일이에요? · 언제 ~?',
        '2. N + 도 (Cũng, cả): Thay thế 은/는, 이/가, 을/를 (바나나도 먹어요); dùng CÙNG 에/에서 → 에도, 에서도 (금요일에도 배워요).',
        '3. N + 만 (Chỉ, mỗi): Thay thế 은/는, 이/가, 을/를 (저만 고기를 먹어요 / 고기만 먹어요); dùng CÙNG 에/에서 → 에만, 에서만 (화요일에만 배워요).',
        '4. V-(으)ㄹ 거예요 (Thì tương lai - sẽ): Có patchim + 을 거예요 (먹을 거예요, 읽을 거예요); không patchim / patchim ㄹ + ㄹ 거예요 (갈 거예요, 쉴 거예요, 배울 거예요).'
      ],
      teacherNotes: [
        '2 ngoại lệ tháng BẮT BUỘC nhớ: 6월 đọc [유월] (không phải 육월), 10월 đọc [시월] (không phải 십월); 몇 월 đọc nối âm [며둴].',
        'KHÔNG dùng 에 với: 오늘 (hôm nay), 내일 (ngày mai), 어제 (hôm qua), 지금 (bây giờ), 언제 (khi nào).',
        'Các từ 아침, 점심, 저녁 ngoài chỉ buổi còn dùng chỉ 3 bữa ăn chính trong ngày: 아침을 먹어요 (ăn sáng).',
        'Phát âm -(으)ㄹ 거예요: 거예요 đọc căng thành [꺼예요] (갈 거예요 → [갈 꺼예요]).',
        'Phân biệt vị trí 만: 저만 고기를 먹어요 (Chỉ mình tôi ăn thịt) vs 저는 고기만 먹어요 (Tôi chỉ ăn mỗi thịt)!'
      ],
      goldExamples: [
        '오늘은 2026년 12월 29일 화요일이에요.',
        '화요일에 배워요. 금요일에도 배워요.',
        '제 친구는 일요일에만 청소해요.',
        '내일 중국어를 배울 거예요. / 새해에 차를 살 거예요.'
      ],
      traps: 'Bẫy hay sai trên Slide Vườn Ươm: (1) Dùng 오늘에 (X) → 오늘 (O); (2) Viết cả 은/는/을/를 chung với 도/만 như 바나나를도 (X) → 바나나도 (O), nhưng 에/에서 thì GIỮ nguyên thành 에도, 에서도, 에만, 에서만!'
    },
    reading: {
      kr: '이번 주 금요일은 제 생일이에요. 그래서 토요일에 친구들과 같이 식당에서 저녁을 먹을 거예요. 일요일에는 집에서 푹 쉴 거예요.',
      vi: 'Thứ Sáu tuần này là sinh nhật tôi. Vì vậy thứ Bảy tôi sẽ ăn tối cùng bạn bè ở nhà hàng. Chủ nhật tôi sẽ nghỉ ngơi thoải mái ở nhà.',
      q: '이 사람은 토요일에 무엇을 할 거예요?',
      options: ['집에서 푹 쉴 거예요.', '친구들과 식당에서 저녁을 먹을 거예요.', '학교에서 시험을 볼 거예요.', '여행을 갈 거예요.'],
      answer: 1,
      explain: '"토요일에 친구들과 같이 식당에서 저녁을 먹을 거예요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Ngày mai tôi sẽ học tiếng Trung."',
      expectedKr: '내일 중국어를 배울 거예요.',
      promptFree: 'Viết 2–3 câu kể kế hoạch cuối tuần này dùng N+에, N+도 / N+만 và thì tương lai -(으)ㄹ 거예요.'
    }
  },
  'k1-b11': {
    summary: {
      takeaways: [
        'Cách đọc giờ & phút: Giờ dùng số THUẦN HÀN (한 시, 두 시, 세 시, 네 시...), Phút dùng số HÁN-HÀN (오 분, 십 분, 삼십 분 = 반).',
        'Thì quá khứ cơ bản: V/A + -았/었어요 (Đã làm / đã như thế nào).',
        'Biểu hiện khoảng thời gian: Từ A đến B dùng A부터 B까지 (VD: 9시부터 6시까지).'
      ],
      formulas: [
        'Nguyên âm gốc là ㅏ/ㅗ → + 았어요 (가다→갔어요, 오다→왔어요, 보다→봤어요).',
        'Nguyên âm gốc khác ㅏ/ㅗ → + 었어요 (먹다→먹었어요, 마시다→마셨어요, 읽다→읽었어요).',
        'Động từ kết thúc bằng 하다 → 했어요 (공부하다→공부했어요, 운동하다→운동했어요).'
      ],
      teacherNotes: [
        'Rất dễ nhầm: "Giờ" dùng số Thuần Hàn (1~12: 한/두/세/네/다섯/여섯/일곱/여덟/아홉/열/열한/열두 시), còn "Phút" dùng số Hán-Hàn (1~59: 일/이/삼... 분).',
        '30 phút có thể nói là 삼십 분 hoặc 반 (rưỡi): 7시 30분 = 일곱 시 반.',
        'Thời gian bắt đầu~kết thúc BẮT BUỘC dùng 부터~까지 (không dùng 에서~까지 như địa điểm).'
      ],
      goldExamples: ['보통 아침 일곱 시 반에 일어나요.', '어제 한강공원에서 친구를 만났어요.', '오전 9시부터 오후 6시까지 일해요.'],
      traps: 'Lỗi hay gặp: đọc nhầm 8 giờ thành 팔 시 (X) → phải là 여덟 시 (O); chia nhầm 가다 quá khứ thành 가았어요 (X) → rút gọn thành 갔어요 (O).'
    },
    reading: {
      kr: '저는 보통 아침 일곱 시에 일어나요. 어제는 일요일이어서 아홉 시에 일어났어요. 오후에는 한강공원에 가서 자전거를 탔어요.',
      vi: 'Tôi thường thức dậy lúc 7 giờ sáng. Hôm qua là Chủ nhật nên tôi dậy lúc 9 giờ. Buổi chiều tôi đã ra công viên sông Hàn đạp xe.',
      q: '이 사람은 어제 몇 시에 일어났어요?',
      options: ['아침 일곱 시', '아침 아홉 시', '오후 두 시', '저녁 여섯 시'],
      answer: 1,
      explain: '"어제는 일요일이어서 아홉 시에 일어났어요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Hôm qua tôi đã đi công viên sông Hàn."',
      expectedKr: '어제 한강공원에 갔어요.',
      promptFree: 'Viết 2–3 câu kể lịch sinh hoạt hôm qua của bạn (mấy giờ dậy, đã làm gì).'
    }
  },
  'k1-b12': {
    summary: {
      takeaways: [
        '4 mùa (봄·여름·가을·겨울) và các tính từ miêu tả thời tiết (덥다, 춥다, 따뜻하다, 시원하다, 맑다, 흐리다).',
        'Bất quy tắc ㅂ (ㅂ 불규칙): 덥다→더워요, 춥다→추워요, 아름답다→아름다워요.',
        'Cấu trúc đề nghị rủ rê nhẹ nhàng: V + -(으)ㄹ까요? (Chúng mình cùng làm V nhé?).'
      ],
      formulas: [
        'Bất quy tắc ㅂ: Bỏ ㅂ → thêm 우 + 어요 = 워요 (덥다→더워요, 춥다→추워요, 맵다→매워요).',
        'Rủ rê -(으)ㄹ까요?: Không patchim + ㄹ까요? (보다→볼까요?), Có patchim + 을까요? (먹다→먹을까요?).',
        'Nối 2 vế song song "và": A/V + -고 (비가 오고 추워요 = trời mưa và lạnh).'
      ],
      teacherNotes: [
        'Ngoại lệ của bất quy tắc ㅂ cần nhớ: 돕다 (giúp) → 도와요, 곱다 (đẹp) → 고와요 (cộng 와요 thay vì 워요).',
        'Đáp lại lời rủ -(으)ㄹ까요? tự nhiên: "네, 좋아요! 같이 ~아/어요." (Đồng ý) hoặc "미안해요, 오늘은 좀 바빠요." (Từ chối khéo).',
        'Phân biệt: 맑다 (trời quang đãng) đọc là [막따] khi đứng trước phụ âm, nhưng chia 맑아요 đọc nối âm [말가요].'
      ],
      goldExamples: ['오늘 날씨가 어때요?', '토요일에는 비가 오고 조금 추워요.', '주말에 같이 영화 볼까요?'],
      traps: 'Rất hay chia nhầm 덥다 → 덥어요 (X), 춥다 → 춥어요 (X)! Phải đổi ㅂ thành 워요: 더워요, 추워요.'
    },
    reading: {
      kr: '한국은 봄, 여름, 가을, 겨울 사계절이 있어요. 여름에는 아주 덥고 비가 많이 와요. 저는 시원하고 단풍이 예쁜 가을을 제일 좋아해요.',
      vi: 'Hàn Quốc có 4 mùa xuân, hạ, thu, đông. Mùa hè rất nóng và mưa nhiều. Tôi thích nhất mùa thu mát mẻ và lá đỏ đẹp.',
      q: '이 사람은 어느 계절을 제일 좋아해요?',
      options: ['봄', '여름', '가을', '겨울'],
      answer: 2,
      explain: '"저는 시원하고 단풍이 예쁜 가을을 제일 좋아해요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Thứ bảy trời mưa và hơi lạnh."',
      expectedKr: '토요일에는 비가 오고 조금 추워요.',
      promptFree: 'Viết 2 câu miêu tả thời tiết hôm nay và rủ bạn cùng làm gì đó cuối tuần.'
    }
  },
  'k1-b13': {
    summary: {
      takeaways: [
        'Từ vựng bệnh viện & triệu chứng sức khoẻ: 감기에 걸리다 (bị cảm), 열이 나다 (sốt), 기침을 하다 (ho), 머리가/배가 아프다.',
        'Diễn đạt mong muốn: V + -고 싶어요 (Muốn làm V).',
        'Lời khuyên & cấm đoán lịch sự: V + -(으)세요 (Hãy làm V) / V + -지 마세요 (Xin đừng làm V).'
      ],
      formulas: [
        'Bất quy tắc ㅡ: Bỏ ㅡ, nhìn nguyên âm ngay trước đó (ㅏ/ㅗ → 아요; còn lại → 어요). VD: 아프다→아파요, 바쁘다→바빠요, 예쁘다→예뻐요.',
        'Mong muốn: V + 고 싶다 (쉬다 → 쉬고 싶어요 = muốn nghỉ ngơi).',
        'Khuyên/Yêu cầu: Không patchim/ㄹ + 세요 (쉬세요, 만드세요); Có patchim + 으세요 (먹으세요, 읽으세요). Phủ định: V + 지 마세요.'
      ],
      teacherNotes: [
        'Chú ý chủ ngữ của -고 싶다: Dùng cho ngôi thứ nhất/hai (저는 쉬고 싶어요). Nói về NGƯỜI THỨ BA (anh ấy/bạn ấy muốn...) phải dùng -고 싶어해요!',
        'Khi khuyên người bị ốm: "약을 먹고 푹 쉬세요" (Hãy uống thuốc và nghỉ ngơi cho khoẻ), "찬 물을 마시지 마세요" (Đừng uống nước lạnh).',
        'Không dùng -지 마세요 với tính từ (예쁘지 마세요 ✗), chỉ dùng với ĐỘNG TỪ.'
      ],
      goldExamples: ['감기에 걸려서 집에서 쉬고 싶어요.', '약을 먹고 푹 쉬세요.', '목이 아프니까 찬 물을 마시지 마세요.'],
      traps: 'Lỗi kinh điển: chia 아프다 thành 아프어요 (X) → phải là 아파요 (O); dùng -고 싶다 cho ngôi thứ ba (민수 씨가 가고 싶어요 X → 가고 싶어해요 O).'
    },
    reading: {
      kr: '어제부터 목이 아프고 열이 많이 났어요. 그래서 오늘 병원에 갔어요. 의사 선생님께서 약을 먹고 푹 쉬라고 하셨어요.',
      vi: 'Từ hôm qua tôi bị đau họng và sốt cao. Vì vậy hôm nay tôi đã đi bệnh viện. Bác sĩ bảo tôi uống thuốc và nghỉ ngơi cho khoẻ.',
      q: '이 사람은 왜 병원에 갔어요?',
      options: ['배가 고파서', '목이 아프고 열이 나서', '친구를 만나러', '약국에서 일해서'],
      answer: 1,
      explain: '"어제부터 목이 아프고 열이 많이 났어요. 그래서 오늘 병원에 갔어요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Tôi muốn nghỉ ngơi ở nhà."',
      expectedKr: '집에서 쉬고 싶어요.',
      promptFree: 'Viết 2 câu nói triệu chứng khi bị cảm và lời khuyên dùng -(으)세요 / -지 마세요.'
    }
  },
  'k1-b14': {
    summary: {
      takeaways: [
        'Từ vựng cuộc sống Hàn Quốc, mốc thời gian (작년, 올해, 내년, 지난주, 다음 주) và phó từ tần suất (항상, 자주, 가끔, 거의 안).',
        'Đuôi câu trang trọng lịch sự: -습니다 / -ㅂ니다 (Trần thuật), -습니까? / -ㅂ니까? (Nghi vấn).',
        'Kể về trải nghiệm đã từng làm: V + -(으)ㄴ 적이 있다/없다.'
      ],
      formulas: [
        'Trang trọng: Có patchim + 습니다 (먹습니다, 읽습니다, 왔습니다); Không patchim/patchim ㄹ + ㅂ니다 (갑니다, 좋아합니다, 삽니다).',
        'Trải nghiệm: Không patchim + ㄴ 적이 있어요 (가 본 적이 있어요); Có patchim + 은 적이 있어요 (먹은 적이 있어요).',
        'Bất quy tắc ㄹ trước ㅂ니다: Bỏ ㄹ rồi gắn ㅂ니다 (살다→삽니다, 만들다→만듭니다).'
      ],
      teacherNotes: [
        'Quy tắc phát âm BIẾN ÂM MŨI bắt buộc: -습니다 luôn đọc là [슴니다], -ㅂ니다 đọc là [ㅁ니다] (VD: 좋아합니다 [조아함니다], 왔습니다 [왇씀니다]).',
        'Đuôi -습니다/ㅂ니다 dùng trong thuyết trình, tin tức, phỏng vấn, giao tiếp công sở trang trọng — không trộn lẫn với -아/어요 trong cùng 1 đoạn văn.',
        'Thứ tự tần suất giảm dần: 항상 (100% luôn luôn) > 자주 (thường xuyên) > 가끔 (thỉnh thoảng) > 별로/거의 안 (hầu như không).'
      ],
      goldExamples: ['저는 한국 문화를 좋아합니다.', '저는 작년 가을에 한국에 왔습니다.', '한국에서 한복을 입어 본 적이 있습니다.'],
      traps: 'Hay viết sai patchim ㄹ: 살다 → 살습니다 (X) → phải bỏ ㄹ thành 삽니다 (O); đọc sai ㅂ thành âm "p" thay vì mũi hoá [ㅁ].'
    },
    reading: {
      kr: '저는 작년 가을에 한국에 왔습니다. 한국 음식과 문화를 아주 좋아합니다. 주말에는 자주 친구들과 한국 박물관에 갑니다.',
      vi: 'Tôi đã đến Hàn Quốc vào mùa thu năm ngoái. Tôi rất thích ẩm thực và văn hoá Hàn Quốc. Cuối tuần tôi thường đi bảo tàng cùng bạn bè.',
      q: '이 사람은 언제 한국에 왔습니까?',
      options: ['올해 봄', '작년 가을', '내년 겨울', '지난주'],
      answer: 1,
      explain: '"저는 작년 가을에 한국에 왔습니다."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Tôi thích văn hoá Hàn Quốc." (đuôi trang trọng)',
      expectedKr: '저는 한국 문화를 좋아합니다.',
      promptFree: 'Viết 2–3 câu bằng đuôi trang trọng -습니다/ㅂ니다 kể về thói quen học tiếng Hàn của bạn.'
    }
  },
  'k1-b15': {
    summary: {
      takeaways: [
        'Từ vựng phương tiện giao thông: 지하철 (tàu điện ngầm), 버스 (xe buýt), 택시 (taxi), 기차 (tàu hoả), 비행기 (máy bay), 걸어서 (đi bộ).',
        'Tiểu từ phương tiện/hướng đi: N + -(으)로 (bằng phương tiện gì).',
        'Diễn đạt dự định: V + -(으)려고 해요 & Thời gian di chuyển: A에서 B까지 ~분쯤 걸려요.'
      ],
      formulas: [
        'Phương tiện -(으)로: Không patchim HOẶC patchim ㄹ → + 로 (버스로, 지하철로!); Patchim khác ㄹ → + 으로 (기차로, 배로, 비행기로).',
        'Dự định -(으)려고 하다: Không patchim/ㄹ + 려고 해요 (가려고 해요, 만들려고 해요); Có patchim + 으려고 해요 (먹으려고 해요).',
        'Khoảng cách/thời gian: [Điểm đi]에서 [Điểm đến]까지 [Phương tiện]으로 [Thời gian]쯤 걸립니다.'
      ],
      teacherNotes: [
        'BẪY SỐ 1 bài này: 지하철 kết thúc bằng patchim ㄹ nên KHÔNG dùng 으로 mà phải dùng 로 → 지하철로 (O), 지하철으로 (X)!',
        'Đi bộ không dùng 발로 mà dùng cụm cố định "걸어서 가요" (đi bằng cách bước bộ).',
        'Không dùng -(으)려고 해요 với câu mệnh lệnh/rủ rê; câu chia chủ ngữ là người có ý định làm hành động đó.'
      ],
      goldExamples: ['방학에 부산에 가려고 해요.', '서울역에서 여기까지 지하철로 10분쯤 걸립니다.', '집에서 회사까지 걸어서 15분 걸려요.'],
      traps: 'Lỗi phổ biến nhất: viết "지하철으로" (X) → sửa ngay thành "지하철로" (O); nhầm 에서~까지 (địa điểm) với 부터~까지 (thời gian).'
    },
    reading: {
      kr: '이번 방학에 친구하고 부산에 가려고 해요. 서울역에서 부산역까지 KTX 기차로 2시간 30분쯤 걸립니다. 부산에서 맛있는 해산물을 많이 먹을 거예요.',
      vi: 'Kỳ nghỉ này tôi định đi Busan cùng bạn. Từ ga Seoul đến ga Busan bằng tàu KTX mất khoảng 2 tiếng 30 phút. Ở Busan tôi sẽ ăn nhiều hải sản ngon.',
      q: '서울역에서 부산역까지 기차로 얼마나 걸립니까?',
      options: ['1시간', '2시간 30분쯤', '5시간', '30분'],
      answer: 1,
      explain: '"KTX 기차로 2시간 30분쯤 걸립니다."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Kỳ nghỉ tôi định đi Busan."',
      expectedKr: '방학에 부산에 가려고 해요.',
      promptFree: 'Viết 2 câu kể bạn đi làm/đi học bằng phương tiện gì và mất bao lâu.'
    }
  },
  'k1-b16': {
    summary: {
      takeaways: [
        'Từ vựng điện thoại & nhắn tin: 전화번호 (số ĐT), 문자 메시지 (tin nhắn), 통화 중이다 (đang bận máy), 전화를 걸다/받다/끊다.',
        'Đuôi xác nhận thân thiện: A/V + -지요? (...phải không? / ...chứ?).',
        'Giải thích lý do: A/V + -아/어서 & Hứa hẹn: V + -(으)ㄹ게요 & Không thể: 못 + V.'
      ],
      formulas: [
        'Xác nhận: A/V + 지요? (요즘 잘 지내지요? / 오늘 춥지요?), Danh từ: N + (이)지요? (민수 씨지요?).',
        'Lý do -아/어서: 약속이 있어서 못 갔어요 (Vì có hẹn nên đã không thể đi).',
        'Hứa hẹn -(으)ㄹ게요: 이따가 다시 전화할게요 (Chút nữa tôi sẽ gọi lại nhé).'
      ],
      teacherNotes: [
        'QUY TẮC VÀNG của -아/어서: Trước -아/어서 TUYỆT ĐỐI KHÔNG chia thì quá khứ 았/었 (약속이 있었어서 ✗ → 약속이 있어서 ✓) và vế sau không dùng đuôi mệnh lệnh/rủ rê (-세요, -ㄹ까요?).',
        'Cách đọc số điện thoại Hàn: Dùng số Hán-Hàn, số 0 đọc là 공, dấu gạch ngang "-" đọc là 에 (VD: 010-1234-5678 → 공일공 에 일이삼사 에 오육칠팔).',
        'Phân biệt 안 + V (chủ động không làm) vs 못 + V (muốn làm nhưng không thể làm do lý do khách quan).'
      ],
      goldExamples: ['여보세요? 요즘 잘 지내지요?', '약속이 있어서 어제 모임에 못 갔어요.', '이따가 저녁에 다시 전화할게요.'],
      traps: 'Lỗi mất điểm nhiều nhất: chia quá khứ trước -아/어서 (바빴어서 못 갔어요 X → 바빠서 못 갔어요 O).'
    },
    reading: {
      kr: '여보세요? 민수 씨지요? 어제 전화했는데 통화 중이었어요. 어제는 갑자기 약속이 있어서 모임에 못 갔어요. 정말 미안해요. 오늘 저녁에 다시 전화할게요.',
      vi: 'Alo? Minsu phải không? Hôm qua mình gọi nhưng máy bận. Hôm qua đột nhiên có hẹn nên mình không thể đến buổi họp mặt. Thật xin lỗi nhé. Tối nay mình sẽ gọi lại.',
      q: '이 사람은 왜 어제 모임에 못 갔어요?',
      options: ['감기에 걸려서', '약속이 있어서', '비가 많이 와서', '길이 막혀서'],
      answer: 1,
      explain: '"어제는 갑자기 약속이 있어서 모임에 못 갔어요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Vì có hẹn nên tôi đã không thể đi."',
      expectedKr: '약속이 있어서 못 갔어요.',
      promptFree: 'Viết 2 câu xin lỗi vì không đi được một buổi hẹn và hứa sẽ gọi lại sau.'
    }
  },
  'k1-b17': {
    summary: {
      takeaways: [
        'Từ vựng trang phục, màu sắc & ngoại hình: 바지 (quần), 치마 (váy), 셔츠 (áo sơ mi), 구두/운동화 (giày), 안경 (kính), 모자 (mũ), 키가 크다/작다.',
        'Động từ mặc/đi/đội phân theo bộ phận cơ thể: 입다 (quần áo), 신다 (giày/tất), 쓰다 (mũ/kính), 매다 (ba lô/cà vạt), 끼다 (nhẫn/găng tay).',
        'Định ngữ bổ nghĩa cho danh từ: Tính từ + -(으)ㄴ + N · Động từ hiện tại + -는 + N.'
      ],
      formulas: [
        'Định ngữ Tính từ: Không patchim + ㄴ (예쁜 옷, 큰 가방); Có patchim + 은 (작은 방, 좋은 사람); Bất quy tắc ㄹ bỏ ㄹ + ㄴ (길다→긴 바지).',
        'Định ngữ Động từ (hiện tại): V + 는 + N (지금 책을 읽는 사람, 안경을 쓰는 학생).',
        'Bất quy tắc ㅎ (màu sắc): 하얗다→하얀, 빨갛다→빨간, 파랗다→파란, 까맣다→까만.'
      ],
      teacherNotes: [
        'Tuyệt đối không dùng 입다 cho tất cả đồ mặc! Quần áo = 입다, giày/tất = 신다, mũ/kính/ô = 쓰다.',
        'Chú ý 2 tính từ đặc biệt 있다/없다 (và 맛있/재미있/멋있) khi làm định ngữ KHÔNG cộng 은 mà cộng 는: 맛있는 음식 (O), 맛은 음식 (X)!',
        'Trạng thái "đang mặc trên người": dùng -고 있다 (지금 하얀 셔츠를 입고 있는 사람 = người đang mặc áo sơ mi trắng).'
      ],
      goldExamples: ['이 가게는 싸고 예쁜 옷이 많아요.', '저는 긴 바지를 자주 입어요.', '저기 안경을 쓰고 있는 사람이 민수 씨예요.'],
      traps: 'Hay nhầm định ngữ của 맛있다 thành 맛있는 (O) vs 맛있은 (X), và 길다 thành 길은 (X) → phải bỏ ㄹ thành 긴 바지 (O).'
    },
    reading: {
      kr: '제 친구 유진 씨는 키가 크고 머리가 길어요. 보통 편하고 예쁜 옷을 좋아해서 청바지와 운동화를 자주 신어요. 오늘은 노란 원피스를 입었어요.',
      vi: 'Bạn tôi Yujin cao và tóc dài. Bình thường bạn ấy thích quần áo thoải mái và đẹp nên hay mặc quần jean và đi giày thể thao. Hôm nay bạn ấy mặc váy liền màu vàng.',
      q: '유진 씨는 오늘 무슨 옷을 입었어요?',
      options: ['청바지', '노란 원피스', '긴 치마', '하얀 셔츠'],
      answer: 1,
      explain: '"오늘은 노란 원피스를 입었어요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Tôi thường mặc quần dài."',
      expectedKr: '긴 바지를 자주 입어요.',
      promptFree: 'Viết 2 câu miêu tả trang phục hôm nay bạn đang mặc (dùng định ngữ -(으)ㄴ và đúng động từ 입다/신다/쓰다).'
    }
  },
  'k1-b18': {
    summary: {
      takeaways: [
        'Từ vựng lời mời, tiệc tân gia (집들이) & sắp xếp cuộc hẹn: 초대하다 (mời), 약속을 잡다 (đặt hẹn), 준비하다 (chuẩn bị), 선물 (quà).',
        'Chỉ mục đích di chuyển: V + -(으)러 가다/오다 (Đi/đến để làm V).',
        'Hai hành động xảy ra ĐỒNG THỜI: V1 + -(으)면서 + V2 (Vừa V1 vừa V2) & Điều kiện: -(으)면 (Nếu...).'
      ],
      formulas: [
        'Mục đích -(으)러: Không patchim/ㄹ + 러 (보러 오세요, 놀러 가요); Có patchim + 으러 (먹으러 가요).',
        'Đồng thời -(으)면서: Không patchim/ㄹ + 면서 (마시면서, 살면서); Có patchim + 으면서 (먹으면서, 들으면서 — ㄷ→ㄹ!).',
        'Điều kiện -(으)면: 시간이 있으면 꼭 오세요 (Nếu có thời gian hãy nhất định đến nhé).'
      ],
      teacherNotes: [
        'Vế sau của -(으)러 BẮT BUỘC là động từ di chuyển (가다, 오다, 다니다...). Không dùng với các động từ khác!',
        'Vế trước và vế sau của -(으)면서 PHẢI CÙNG 1 CHỦ NGỮ (Tôi vừa uống nước vừa đợi ✓; Tôi uống nước trong khi bạn đợi ✗).',
        'Văn hoá tân gia Hàn Quốc (집들이): Hay tặng giấy vệ sinh (휴지 — mong mọi việc mở ra suôn sẻ) hoặc bột giặt (세제 — mong tài lộc nở rộ như bọt xà phòng).'
      ],
      goldExamples: ['우리 집에 축구 보러 오세요.', '주스를 마시면서 친구를 기다리고 있어요.', '시간이 있으면 집들이에 꼭 오세요.'],
      traps: 'Hay nhầm bất quy tắc ㄷ của 듣다: 듣으면서 (X) → phải đổi ㄷ thành ㄹ là 들으면서 (O)!'
    },
    reading: {
      kr: '이번 토요일에 제 새 집에서 집들이를 할 거예요. 친구들이 저녁을 먹으러 우리 집에 올 거예요. 저는 지금 음악을 들으면서 열심히 음식을 준비하고 있어요.',
      vi: 'Thứ Bảy này tôi sẽ làm tiệc tân gia ở nhà mới. Bạn bè sẽ đến nhà tôi ăn tối. Bây giờ tôi đang vừa nghe nhạc vừa chăm chỉ chuẩn bị đồ ăn.',
      q: '이 사람은 지금 무엇을 하고 있어요?',
      options: ['영화를 보고 있어요.', '음악을 들으면서 음식을 준비하고 있어요.', '친구를 기다리고 있어요.', '선물을 사고 있어요.'],
      answer: 1,
      explain: '"지금 음악을 들으면서 열심히 음식을 준비하고 있어요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Tôi đang vừa uống nước ép vừa đợi."',
      expectedKr: '주스를 마시면서 기다리고 있어요.',
      promptFree: 'Viết 2 câu mời bạn đến nhà chơi và kể 2 việc bạn hay làm cùng lúc bằng -(으)면서.'
    }
  },
  'k1-b19': {
    summary: {
      takeaways: [
        'Từ vựng gia đình & cách xưng hô theo giới tính người nói: 오빠/언니 (nữ gọi) vs 형/누나 (nam gọi), 할아버지, 할머니, 부모님, 동생.',
        'Kính ngữ chủ ngữ: N + 께서 (thay cho 이/가), N + 께서는 (thay cho 은/는) & Đuôi kính ngữ -(으)시다.',
        'Hệ thống từ vựng kính ngữ đặc biệt (BẮT BUỘC THUỘC): 먹다→드시다, 자다→주무시다, 있다→계시다, 말하다→말씀하시다.'
      ],
      formulas: [
        'Đuôi kính ngữ -(으)시다: Không patchim/ㄹ + 시다 → 세요 (가다→가세요, 살다→사세요); Có patchim + 으시다 → 으세요 (읽다→읽으세요).',
        'Tương lai kính ngữ: -(으)실 거예요 (부모님이 한국에 오실 거예요). Quá khứ kính ngữ: -(으)셨어요 (가셨어요).',
        'Danh từ kính ngữ: 나이→연세 (tuổi), 이름→성함 (tên), 집→댁 (nhà), 생일→생신 (sinh nhật), 밥→진지 (cơm).'
      ],
      teacherNotes: [
        'TUYỆT ĐỐI KHÔNG tự dùng kính ngữ -(으)시다 cho bản thân mình! Chỉ dùng khi nói về ông bà, bố mẹ, thầy cô, cấp trên.',
        'Phân biệt 계시다 vs 있으시다: Khi nói NGƯỜI lớn tuổi đang ở đâu → 계세요 (할머니께서 방에 계세요). Khi nói người lớn CÓ đồ vật/thời gian → 있으세요 (아버지께서 시간이 있으세요).',
        'Khi giới thiệu gia đình với người Hàn, người Hàn hay dùng "우리 가족 / 우리 어머니" (gia đình chúng ta / mẹ chúng ta) thay vì "제 어머니" để tạo cảm giác gần gũi.'
      ],
      goldExamples: ['아버지는 주말에 산에 자주 가세요.', '다음 달에 부모님이 한국에 오실 거예요.', '할머니께서는 지금 거실에 계세요.'],
      traps: 'Lỗi rất hay gặp: chia kính ngữ 먹다 thành 먹으세요 (hơi thô) → nên dùng 드세요; 자다 thành 자세요 (X) → phải là 주무세요 (O)!'
    },
    reading: {
      kr: '우리 가족은 모두 네 명이에요. 아버지, 어머니, 언니 그리고 저예요. 아버지는 회사원이시고 주말에 산에 자주 가세요. 다음 달에 부모님이 한국에 오실 거예요.',
      vi: 'Gia đình tôi có tất cả 4 người: bố, mẹ, chị gái và tôi. Bố tôi là nhân viên công ty và cuối tuần hay đi leo núi. Tháng sau bố mẹ sẽ đến Hàn Quốc.',
      q: '이 사람의 가족은 모두 몇 명이에요?',
      options: ['세 명', '네 명', '다섯 명', '여섯 명'],
      answer: 1,
      explain: '"우리 가족은 모두 네 명이에요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Bố tôi thường xuyên đi leo núi." (kính ngữ)',
      expectedKr: '아버지는 산에 자주 가세요.',
      promptFree: 'Viết 2–3 câu giới thiệu gia đình bạn, dùng đúng kính ngữ -(으)세요 cho bố mẹ/ông bà.'
    }
  },
  'k1-b20': {
    summary: {
      takeaways: [
        'Từ vựng du lịch & địa danh Hàn Quốc: 제주도 (đảo Jeju), 경주 (Gyeongju), 예약하다 (đặt chỗ), 호텔 (khách sạn), 사진을 찍다 (chụp ảnh), 기념품 (quà lưu niệm).',
        'Nhờ vả lịch sự: V + -아/어 주세요 (Xin hãy làm V giúp tôi).',
        'Khuyên/gợi ý trải nghiệm thử: V + -아/어 보세요 (Hãy thử làm V xem sao).'
      ],
      formulas: [
        'Nhờ giúp đỡ -아/어 주세요: 찍다→찍어 주세요 (chụp giúp), 열다→열어 주세요 (mở giúp), 가르치다→가르쳐 주세요 (dạy giúp).',
        'Khuyên thử -아/어 보세요: 가다→가 보세요 (hãy thử đi), 먹다→먹어 보세요 (hãy ăn thử), 입다→입어 보세요 (hãy mặc thử).',
        'Kết hợp điều kiện + gợi ý: 시간이 있으면 여기에 꼭 가 보세요 (Nếu có thời gian hãy nhất định ghé thử đây nhé).'
      ],
      teacherNotes: [
        'Thêm từ "좀" trước động từ nhờ vả (사진 좀 찍어 주세요 / 창문 좀 열어 주세요) giúp câu nói mềm mại, lịch sự hơn rất nhiều trong giao tiếp thực tế!',
        'Phân biệt: -아/어 주세요 (nhờ người khác làm cho mình) vs -아/어 보세요 (khuyên người khác tự thử trải nghiệm vì điều đó hay/ngon/đẹp).',
        'Tổng kết Sơ cấp 1 (Hoàn thành Seoul+ 1A & 1B): Đủ nền tảng từ vựng (~800 từ) & ngữ pháp cốt lõi để tự tin ôn thi TOPIK I (Cấp 1–2)!'
      ],
      goldExamples: ['실례지만 여기에서 사진 좀 찍어 주세요.', '시간이 있으면 제주도에 꼭 가 보세요.', '이 한국 음식이 아주 맛있어요. 한 번 먹어 보세요.'],
      traps: 'Hay nhầm giữa "가 주세요" (nhờ đi hộ tôi) và "가 보세요" (khuyên bạn thử đến đó xem). Giới thiệu điểm du lịch phải dùng 가 보세요!'
    },
    reading: {
      kr: '한국에서 여행을 하고 싶으면 제주도에 꼭 가 보세요. 제주도는 바다가 아주 아름답고 맛있는 음식도 많아요. 사진 찍기 좋은 곳도 정말 많아서 인기가 있어요.',
      vi: 'Nếu muốn du lịch ở Hàn Quốc, hãy nhất định thử đi đảo Jeju nhé. Đảo Jeju có biển rất đẹp và nhiều món ăn ngon. Cũng có rất nhiều nơi chụp ảnh đẹp nên rất nổi tiếng.',
      q: '이 글에서 추천하는 여행지는 어디예요?',
      options: ['서울', '제주도', '대구', '인천'],
      answer: 1,
      explain: '"제주도에 꼭 가 보세요."'
    },
    writing: {
      translateVi: 'Dịch sang tiếng Hàn: "Làm ơn chụp giúp tôi bức ảnh ở đây."',
      expectedKr: '여기에서 사진을 좀 찍어 주세요.',
      promptFree: 'Viết 2 câu giới thiệu một địa điểm du lịch bạn thích và khuyên bạn bè nên đến thử (dùng -아/어 보세요).'
    }
  }
};

// Full core vocabulary list for ALL 20 sessions (Buổi 1 -> Buổi 20)
export const SEOUL_K1_VOCAB = {
  'k1-b1': [
    { kr: '아이', vi: 'Em bé', cat: 'Ghép nguyên âm' },
    { kr: '우유', vi: 'Sữa tươi', cat: 'Ghép nguyên âm' },
    { kr: '오이', vi: 'Dưa chuột', cat: 'Ghép nguyên âm' },
    { kr: '여우', vi: 'Con cáo', cat: 'Ghép nguyên âm' },
    { kr: '이유', vi: 'Lý do', cat: 'Ghép nguyên âm' },
    { kr: '의사', vi: 'Bác sĩ', cat: 'Nguyên âm mở rộng' },
    { kr: '과자', vi: 'Bánh quy', cat: 'Nguyên âm mở rộng' },
    { kr: '예쁘다', vi: 'Đẹp / Xinh', cat: 'Nguyên âm mở rộng' }
  ],
  'k1-b2': [
    { kr: '고기', vi: 'Thịt', cat: 'Phụ âm thường' },
    { kr: '나무', vi: 'Cây cối', cat: 'Phụ âm thường' },
    { kr: '바다', vi: 'Biển', cat: 'Phụ âm thường' },
    { kr: '커피', vi: 'Cà phê', cat: 'Phụ âm bật hơi' },
    { kr: '포도', vi: 'Quả nho', cat: 'Phụ âm bật hơi' },
    { kr: '토마토', vi: 'Cà chua', cat: 'Phụ âm bật hơi' },
    { kr: '아빠', vi: 'Bố', cat: 'Phụ âm căng' },
    { kr: '짜다', vi: 'Mặn', cat: 'Phụ âm căng' }
  ],
  'k1-b3': [
    { kr: '수박', vi: 'Dưa hấu', cat: 'Patchim ㄱ' },
    { kr: '산', vi: 'Núi', cat: 'Patchim ㄴ' },
    { kr: '꽃', vi: 'Hoa [꼳]', cat: 'Patchim ㄷ' },
    { kr: '물', vi: 'Nước', cat: 'Patchim ㄹ' },
    { kr: '가방', vi: 'Cặp sách', cat: 'Patchim ㅇ' },
    { kr: '닭', vi: 'Con gà [닥]', cat: 'Patchim kép' },
    { kr: '읽다', vi: 'Đọc [익따]', cat: 'Patchim kép' },
    { kr: '없다', vi: 'Không có [업따]', cat: 'Patchim kép' }
  ],
  'k1-b4': [
    { kr: '한국어', vi: 'Tiếng Hàn [한구거]', cat: 'Nối âm' },
    { kr: '음악', vi: 'Âm nhạc [으막]', cat: 'Nối âm' },
    { kr: '축하하다', vi: 'Chúc mừng [추카하다]', cat: 'Bật hơi hoá' },
    { kr: '좋다', vi: 'Tốt [조타]', cat: 'Bật hơi hoá' },
    { kr: '학교', vi: 'Trường học [학꾜]', cat: 'Căng hoá' },
    { kr: '국물', vi: 'Nước canh [궁물]', cat: 'Biến âm mũi' },
    { kr: '감사합니다', vi: 'Cảm ơn [감사함니다]', cat: 'Biến âm mũi' },
    { kr: '안녕하세요', vi: 'Xin chào', cat: 'Chào hỏi' }
  ],
  'k1-b5': [
    { kr: '한국', vi: 'Hàn Quốc', cat: 'Quốc gia' },
    { kr: '베트남', vi: 'Việt Nam', cat: 'Quốc gia' },
    { kr: '미국', vi: 'Mỹ', cat: 'Quốc gia' },
    { kr: '학생', vi: 'Học sinh / Sinh viên', cat: 'Nghề nghiệp' },
    { kr: '회사원', vi: 'Nhân viên công ty', cat: 'Nghề nghiệp' },
    { kr: '선생님', vi: 'Giáo viên', cat: 'Nghề nghiệp' },
    { kr: '의사', vi: 'Bác sĩ', cat: 'Nghề nghiệp' },
    { kr: '만나서 반갑습니다', vi: 'Rất vui được gặp bạn', cat: 'Chào hỏi' }
  ],
  'k1-b6': [
    { kr: '교실', vi: 'Phòng học', cat: 'Địa điểm' },
    { kr: '책상', vi: 'Bàn học', cat: 'Đồ dùng' },
    { kr: '의자', vi: 'Cái ghế', cat: 'Đồ dùng' },
    { kr: '시계', vi: 'Đồng hồ', cat: 'Đồ dùng' },
    { kr: '가방', vi: 'Túi / Cặp sách', cat: 'Đồ dùng' },
    { kr: '공책', vi: 'Vở ghi chép', cat: 'Đồ dùng' },
    { kr: '위 / 아래', vi: 'Trên / Dưới', cat: 'Vị trí' },
    { kr: '앞 / 뒤 / 옆', vi: 'Trước / Sau / Cạnh', cat: 'Vị trí' }
  ],
  'k1-b7': [
    { kr: '빵', vi: 'Bánh mì', cat: 'Đồ ăn' },
    { kr: '사과', vi: 'Quả táo', cat: 'Hoa quả' },
    { kr: '오렌지 주스', vi: 'Nước ép cam', cat: 'Đồ uống' },
    { kr: '우유', vi: 'Sữa tươi', cat: 'Đồ uống' },
    { kr: '편의점', vi: 'Cửa hàng tiện lợi', cat: 'Cửa hàng' },
    { kr: '약국', vi: 'Hiệu thuốc', cat: 'Địa điểm' },
    { kr: '개 / 병', vi: 'Cái / Chai', cat: 'Đơn vị đếm' },
    { kr: '주세요', vi: 'Làm ơn cho tôi', cat: 'Yêu cầu' }
  ],
  'k1-b8': [
    { kr: '공부하다', vi: 'Học bài', cat: 'Động từ' },
    { kr: '일하다', vi: 'Làm việc', cat: 'Động từ' },
    { kr: '운동하다', vi: 'Tập thể dục', cat: 'Động từ' },
    { kr: '책을 읽다', vi: 'Đọc sách', cat: 'Động từ' },
    { kr: '커피를 마시다', vi: 'Uống cà phê', cat: 'Động từ' },
    { kr: '도서관', vi: 'Thư viện', cat: 'Địa điểm' },
    { kr: '회사', vi: 'Công ty', cat: 'Địa điểm' },
    { kr: '공원', vi: 'Công viên', cat: 'Địa điểm' }
  ],
  'k1-b9': [
    { kr: '비빔밥', vi: 'Cơm trộn', cat: 'Món ăn' },
    { kr: '불고기', vi: 'Thịt bò nướng', cat: 'Món ăn' },
    { kr: '김치찌개', vi: 'Canh kim chi', cat: 'Món ăn' },
    { kr: '맛있다', vi: 'Ngon', cat: 'Tính từ' },
    { kr: '맵다', vi: 'Cay (매워요)', cat: 'Tính từ' },
    { kr: '비싸다 / 싸다', vi: 'Đắt / Rẻ', cat: 'Tính từ' },
    { kr: '잔 / 그릇 / 인분', vi: 'Ly / Tô / Suất', cat: 'Đơn vị đếm' },
    { kr: '얼마예요?', vi: 'Bao nhiêu tiền?', cat: 'Hỏi giá' }
  ],
  'k1-b10': [
    { kr: '월·화·수·목·금·토·일', vi: 'Thứ 2 → Chủ nhật (Nguyệt·Hoả·Thuỷ·Mộc·Kim·Thổ·Nhật)', cat: 'Thứ' },
    { kr: '유월(6월) / 시월(10월)', vi: 'Tháng 6 / Tháng 10 (Ngoại lệ)', cat: 'Ngoại lệ tháng' },
    { kr: '평일 / 주말', vi: 'Ngày thường / Cuối tuần', cat: 'Thời gian' },
    { kr: '지난주 / 이번 주 / 다음 주', vi: 'Tuần trước / Tuần này / Tuần sau', cat: 'Thời gian' },
    { kr: '어제 / 오늘 / 내일', vi: 'Hôm qua / Hôm nay / Ngày mai', cat: 'Thời gian' },
    { kr: '아침 / 점심 / 오후 / 저녁', vi: 'Sáng / Trưa / Chiều / Tối (cũng là bữa ăn)', cat: 'Buổi & Bữa ăn' },
    { kr: '언제 / 새해', vi: 'Khi nào / Năm mới', cat: 'Thời gian' },
    { kr: '산책하다', vi: 'Đi dạo', cat: 'Hoạt động cuối tuần' },
    { kr: '등산하다', vi: 'Leo núi', cat: 'Hoạt động cuối tuần' },
    { kr: '청소하다', vi: 'Dọn dẹp', cat: 'Hoạt động cuối tuần' },
    { kr: '빨래하다', vi: 'Giặt quần áo', cat: 'Hoạt động cuối tuần' },
    { kr: '노래방에 가다', vi: 'Đi karaoke', cat: 'Hoạt động cuối tuần' },
    { kr: '쇼핑하다', vi: 'Mua sắm', cat: 'Hoạt động cuối tuần' },
    { kr: '사진을 찍다', vi: 'Chụp ảnh', cat: 'Hoạt động cuối tuần' },
    { kr: '약속 (약속이 있다)', vi: 'Cuộc hẹn (có hẹn)', cat: 'Slide Vườn Ươm' },
    { kr: '모두 / 항상 / 보통 / 같이', vi: 'Tất cả / Luôn luôn / Thường / Cùng nhau', cat: 'Slide Vườn Ươm' },
    { kr: '그리고 / 그런데', vi: 'Và / Nhưng mà', cat: 'Liên từ' },
    { kr: '고향 / 제주도 / 바다', vi: 'Quê hương / Đảo Jeju / Biển', cat: 'Slide Vườn Ươm' },
    { kr: '중국어 / 차를 사다', vi: 'Tiếng Trung / Mua xe', cat: 'Slide Vườn Ươm' }
  ],
  'k1-b11': [
    { kr: '일어나다', vi: 'Thức dậy', cat: 'Động từ' },
    { kr: '자다', vi: 'Ngủ', cat: 'Động từ' },
    { kr: '아침 / 점심 / 저녁', vi: 'Sáng / Trưa / Tối', cat: 'Buổi' },
    { kr: '오전 / 오후', vi: 'Sáng (AM) / Chiều (PM)', cat: 'Thời gian' },
    { kr: '보통', vi: 'Thông thường', cat: 'Phó từ' },
    { kr: '한강공원', vi: 'Công viên sông Hàn', cat: 'Địa điểm' },
    { kr: '자전거를 타다', vi: 'Đạp xe đạp', cat: 'Hoạt động' },
    { kr: '몇 시', vi: 'Mấy giờ', cat: 'Hỏi giờ' }
  ],
  'k1-b12': [
    { kr: '봄 / 여름 / 가을 / 겨울', vi: 'Xuân / Hạ / Thu / Đông', cat: '4 mùa' },
    { kr: '덥다 (더워요)', vi: 'Nóng', cat: 'Thời tiết' },
    { kr: '춥다 (추워요)', vi: 'Lạnh', cat: 'Thời tiết' },
    { kr: '따뜻하다', vi: 'Ấm áp', cat: 'Thời tiết' },
    { kr: '시원하다', vi: 'Mát mẻ', cat: 'Thời tiết' },
    { kr: '비가 오다', vi: 'Trời mưa', cat: 'Thời tiết' },
    { kr: '눈이 오다', vi: 'Tuyết rơi', cat: 'Thời tiết' },
    { kr: '맑다 / 흐리다', vi: 'Quang đãng / Nhiều mây', cat: 'Thời tiết' }
  ],
  'k1-b13': [
    { kr: '병원', vi: 'Bệnh viện', cat: 'Địa điểm' },
    { kr: '감기에 걸리다', vi: 'Bị cảm cúm', cat: 'Triệu chứng' },
    { kr: '열이 나다', vi: 'Bị sốt', cat: 'Triệu chứng' },
    { kr: '기침을 하다', vi: 'Ho', cat: 'Triệu chứng' },
    { kr: '머리가 아프다', vi: 'Đau đầu', cat: 'Triệu chứng' },
    { kr: '목이 아프다', vi: 'Đau họng', cat: 'Triệu chứng' },
    { kr: '약을 먹다', vi: 'Uống thuốc', cat: 'Chăm sóc' },
    { kr: '푹 쉬다', vi: 'Nghỉ ngơi thật khoẻ', cat: 'Chăm sóc' }
  ],
  'k1-b14': [
    { kr: '한국 문화', vi: 'Văn hoá Hàn Quốc', cat: 'Đời sống' },
    { kr: '작년 / 올해 / 내년', vi: 'Năm ngoái / Nay / Sau', cat: 'Thời gian' },
    { kr: '항상', vi: 'Luôn luôn', cat: 'Tần suất' },
    { kr: '자주', vi: 'Thường xuyên', cat: 'Tần suất' },
    { kr: '가끔', vi: 'Thỉnh thoảng', cat: 'Tần suất' },
    { kr: '한복', vi: 'Trang phục Hanbok', cat: 'Văn hoá' },
    { kr: '박물관', vi: 'Bảo tàng', cat: 'Địa điểm' },
    { kr: '경험', vi: 'Trải nghiệm / Kinh nghiệm', cat: 'Danh từ' }
  ],
  'k1-b15': [
    { kr: '지하철', vi: 'Tàu điện ngầm', cat: 'Giao thông' },
    { kr: '버스', vi: 'Xe buýt', cat: 'Giao thông' },
    { kr: '택시', vi: 'Taxi', cat: 'Giao thông' },
    { kr: '기차 / KTX', vi: 'Tàu hoả / Tàu cao tốc', cat: 'Giao thông' },
    { kr: '비행기', vi: 'Máy bay', cat: 'Giao thông' },
    { kr: '걸어서 가다', vi: 'Đi bộ', cat: 'Di chuyển' },
    { kr: '갈아타다', vi: 'Chuyển tuyến / Đổi xe', cat: 'Di chuyển' },
    { kr: '시간이 걸리다', vi: 'Mất thời gian', cat: 'Thời lượng' }
  ],
  'k1-b16': [
    { kr: '여보세요?', vi: 'Alo?', cat: 'Gọi điện' },
    { kr: '전화번호', vi: 'Số điện thoại', cat: 'Liên lạc' },
    { kr: '문자 메시지', vi: 'Tin nhắn SMS', cat: 'Liên lạc' },
    { kr: '전화를 걸다 / 받다', vi: 'Gọi / Nghe điện thoại', cat: 'Động từ' },
    { kr: '통화 중이다', vi: 'Đang bận máy', cat: 'Trạng thái' },
    { kr: '약속', vi: 'Cuộc hẹn', cat: 'Lý do' },
    { kr: '이따가', vi: 'Một lát nữa', cat: 'Thời gian' },
    { kr: '잘 지내다', vi: 'Sống tốt / Khoẻ', cat: 'Hỏi thăm' }
  ],
  'k1-b17': [
    { kr: '바지 / 청바지', vi: 'Quần / Quần jean', cat: 'Trang phục' },
    { kr: '치마 / 원피스', vi: 'Chân váy / Váy liền', cat: 'Trang phục' },
    { kr: '셔츠 / 티셔츠', vi: 'Áo sơ mi / Áo phông', cat: 'Trang phục' },
    { kr: '운동화 / 구두', vi: 'Giày thể thao / Giày da', cat: 'Giày dép' },
    { kr: '안경 / 모자', vi: 'Kính mắt / Mũ', cat: 'Phụ kiện' },
    { kr: '입다 / 신다 / 쓰다', vi: 'Mặc / Đi giày / Đội-đeo', cat: 'Động từ' },
    { kr: '길다 (긴) / 짧다', vi: 'Dài / Ngắn', cat: 'Miêu tả' },
    { kr: '하얗다 (하얀) / 까맣다', vi: 'Trắng / Đen', cat: 'Màu sắc' }
  ],
  'k1-b18': [
    { kr: '집들이', vi: 'Tiệc tân gia', cat: 'Sự kiện' },
    { kr: '초대하다', vi: 'Mời', cat: 'Động từ' },
    { kr: '약속을 잡다', vi: 'Đặt lịch hẹn', cat: 'Động từ' },
    { kr: '준비하다', vi: 'Chuẩn bị', cat: 'Động từ' },
    { kr: '기다리다', vi: 'Chờ đợi', cat: 'Động từ' },
    { kr: '휴지 / 세제', vi: 'Giấy vệ sinh / Bột giặt', cat: 'Quà tân gia' },
    { kr: '선물', vi: 'Quà tặng', cat: 'Danh từ' },
    { kr: '꼭', vi: 'Nhất định', cat: 'Phó từ' }
  ],
  'k1-b19': [
    { kr: '가족 / 부모님', vi: 'Gia đình / Bố mẹ', cat: 'Gia đình' },
    { kr: '할아버지 / 할머니', vi: 'Ông / Bà', cat: 'Gia đình' },
    { kr: '아버지 / 어머니', vi: 'Bố / Mẹ', cat: 'Gia đình' },
    { kr: '오빠·언니 / 형·누나', vi: 'Anh·Chị (nữ / nam gọi)', cat: 'Xưng hô' },
    { kr: '드시다 (먹다)', vi: 'Dùng bữa (kính ngữ)', cat: 'Kính ngữ' },
    { kr: '주무시다 (자다)', vi: 'Ngủ (kính ngữ)', cat: 'Kính ngữ' },
    { kr: '계시다 (있다)', vi: 'Ở / Có mặt (kính ngữ)', cat: 'Kính ngữ' },
    { kr: '연세 / 성함 / 댁', vi: 'Tuổi / Tên / Nhà (kính ngữ)', cat: 'Kính ngữ' }
  ],
  'k1-b20': [
    { kr: '여행', vi: 'Du lịch', cat: 'Chủ đề' },
    { kr: '제주도', vi: 'Đảo Jeju', cat: 'Địa danh' },
    { kr: '경주', vi: 'Cố đô Gyeongju', cat: 'Địa danh' },
    { kr: '예약하다', vi: 'Đặt trước (phòng/vé)', cat: 'Động từ' },
    { kr: '사진을 찍다', vi: 'Chụp ảnh', cat: 'Động từ' },
    { kr: '기념품', vi: 'Quà lưu niệm', cat: 'Danh từ' },
    { kr: '아름답다 (아름다워요)', vi: 'Xinh đẹp / Hùng vĩ', cat: 'Tính từ' },
    { kr: '인기가 있다', vi: 'Nổi tiếng / Được yêu thích', cat: 'Biểu hiện' }
  ]
};

