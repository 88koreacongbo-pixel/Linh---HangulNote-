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
        '7 thứ trong tuần: 월요일(T2), 화요일(T3), 수요일(T4), 목요일(T5), 금요일(T6), 토요일(T7), 일요일(CN).',
        'Ngày tháng dùng số Hán-Hàn: ~년 (năm) · ~월 (tháng) · ~일 (ngày).',
        'Thì tương lai / dự định: V + -(으)ㄹ 거예요 (Sẽ làm gì đó).'
      ],
      formulas: [
        'Gốc không patchim hoặc patchim ㄹ → + ㄹ 거예요 (가다→갈 거예요, 만들다→만들 거예요).',
        'Gốc có patchim → + 을 거예요 (먹다→먹을 거예요, 읽다→읽을 거예요).',
        'Mốc thời gian + 에 (토요일에, 5월 5일에).'
      ],
      teacherNotes: [
        'Cô giáo nhắc đi nhắc lại 2 ngoại lệ tháng BẮT BUỘC nhớ: 6월 đọc [유월] (không đọc 육월), 10월 đọc [시월] (không đọc 십월)!',
        'Các từ chỉ thời gian tương đối KHÔNG BAO GIỜ gắn 에: 어제 (hôm qua), 오늘 (hôm nay), 내일 (ngày mai), 모레 (ngày kia), 지금 (bây giờ), 언제 (khi nào).',
        'Phát âm căng hoá của -(으)ㄹ 거예요: thường đọc căng là [-ㄹ 꺼예요] (갈 거예요 → [갈 꺼예요]).'
      ],
      goldExamples: ['토요일에 친구와 영화를 볼 거예요.', '내일 도서관에서 한국어를 공부할 거예요.', '제 생일은 유월(6월) 십오일이에요.'],
      traps: 'Lỗi kinh điển hay mất điểm TOPIK: viết "오늘에 친구를 만날 거예요" (X) → bỏ 에 thành "오늘 친구를 만날 거예요" (O)!'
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
      translateVi: 'Dịch sang tiếng Hàn: "Ngày mai tôi sẽ học tiếng Hàn ở thư viện."',
      expectedKr: '내일 도서관에서 한국어를 공부할 거예요.',
      promptFree: 'Viết 2–3 câu kể kế hoạch cuối tuần này của bạn dùng thì tương lai -(으)ㄹ 거예요.'
    }
  }
};
