// HangulNote — Comprehensive Seoul K1 Exercise Bank (Buổi 1–20)
// Tightly aligned with Khóa Tiếng Hàn Sơ Cấp K1 (Giáo trình Seoul 1A–1B)
// Includes: Quiz (Trắc nghiệm đa dạng), Reading (Từng câu + Đọc hiểu nhiều câu), Writing (Dịch/Điền từ/Sắp xếp + Viết tự do có tiêu chí chấm chi tiết)

export const SEOUL_K1_EXERCISES = {
  'k1-b1': {
    quiz: [
      {
        type: 'Nguyên lý Hangeul',
        q: 'Chữ cái nguyên âm Hangeul được tạo ra dựa trên 3 yếu tố cơ bản nào?',
        options: ['Trời (•), Đất (ㅡ), Người (ㅣ)', 'Núi, Sông, Biển', 'Mặt trời, Mặt trăng, Sao', 'Đông, Tây, Nam'],
        answer: 0,
        explain: 'Vua Sejong sáng tạo nguyên âm Hangeul dựa trên triết lý Thiên (•) – Địa (ㅡ) – Nhân (ㅣ).'
      },
      {
        type: 'Nguyên âm cơ bản',
        q: 'Nguyên âm nào sau đây đọc là "ơ" (hàm dưới hạ dọc tự nhiên, KHÔNG chu môi)?',
        options: ['ㅗ', 'ㅓ', 'ㅜ', 'ㅡ'],
        answer: 1,
        explain: 'ㅓ đọc là "ơ" (mở dọc tự nhiên, không chu môi), còn ㅗ đọc là "ô" (phải chu tròn môi).'
      },
      {
        type: 'Quy tắc ghép chữ',
        q: 'Nhóm nguyên âm nào luôn ghép ở BÊN PHẢI phụ âm (nguyên âm đứng)?',
        options: ['ㅗ, ㅛ, ㅜ, ㅠ, ㅡ', 'ㅏ, ㅑ, ㅓ, ㅕ, ㅣ', 'ㅗ, ㅏ, ㅜ, ㅡ', 'ㅛ, ㅠ, ㅡ, ㅗ'],
        answer: 1,
        explain: 'Các nguyên âm có nét dọc chính (ㅏ, ㅑ, ㅓ, ㅕ, ㅣ, ㅐ, ㅔ) là nguyên âm đứng → luôn ghép bên PHẢI phụ âm (VD: 가, 너, 미).'
      },
      {
        type: 'Quy tắc ghép chữ',
        q: 'Khi nguyên âm đứng một mình tạo thành âm tiết (VD: "a", "ô", "u"), bắt buộc phải viết như thế nào?',
        options: ['Viết mỗi nguyên âm: ㅏ, ㅗ, ㅜ', 'Gắn phụ âm câm ㅇ đứng trước/trên: 아, 오, 우', 'Gắn chữ ㅎ đứng trước: 하, 호, 후', 'Gắn chữ ㄴ đứng trước: 나, 노, 누'],
        answer: 1,
        explain: 'Nguyên âm tiếng Hàn không bao giờ đứng trơ trọi một mình — phải mượn phụ âm câm ㅇ đứng đầu/trên (아, 오, 우).'
      },
      {
        type: 'Nguyên âm mở rộng',
        q: 'Nguyên âm mở rộng ㅘ được ghép từ 2 nguyên âm cơ bản nào?',
        options: ['ㅜ + ㅓ', 'ㅗ + ㅏ', 'ㅡ + ㅣ', 'ㅗ + ㅣ'],
        answer: 1,
        explain: 'ㅗ(ô) + ㅏ(a) = ㅘ(oa). VD: 와요 (đến), 사과 (quả táo).'
      },
      {
        type: 'Nguyên âm mở rộng',
        q: 'Nguyên âm mở rộng ㅝ (uơ) được ghép từ 2 nguyên âm nào?',
        options: ['ㅗ + ㅏ', 'ㅜ + ㅓ', 'ㅜ + ㅣ', 'ㅡ + ㅣ'],
        answer: 1,
        explain: 'ㅜ(u) + ㅓ(ơ) = ㅝ(uơ). VD: 뭐 (cái gì), 추워요 (lạnh).'
      },
      {
        type: 'Phân biệt âm dễ nhầm',
        q: 'Cặp từ nào mang nghĩa "con chó" và "con cua" (dễ nhầm giữa ㅐ và ㅔ)?',
        options: ['개 (con chó) – 게 (con cua)', '커피 (cà phê) – 코피 (chảy máu cam)', '아이 (trẻ em) – 오이 (dưa chuột)', '여우 (cáo) – 우유 (sữa)'],
        answer: 0,
        explain: '개 (ㅐ) = con chó; 게 (ㅔ) = con cua. Người Hàn hiện đại đọc ㅐ/ㅔ khá giống nhau nên bắt buộc nhớ mặt chữ.'
      },
      {
        type: 'Từ vựng Buổi 1',
        q: 'Từ "여우" có nghĩa tiếng Việt là gì?',
        options: ['Sữa', 'Dưa chuột', 'Con cáo', 'Trẻ em'],
        answer: 2,
        explain: '여(yơ) + 우(u) = 여우 (con cáo). 우유 là sữa, 오이 là dưa chuột, 아이 là trẻ em.'
      },
      {
        type: 'Đúng / Sai (O-X)',
        q: 'Nhận định sau ĐÚNG hay SAI: "Khi viết chữ Hangeul, luôn viết theo thứ tự từ TRÁI sang PHẢI, từ TRÊN xuống DƯỚI."',
        options: ['Đúng (O)', 'Sai (X)'],
        answer: 0,
        explain: 'Đúng! Quy tắc viết nét chuẩn của Hangeul là từ trái sang phải, từ trên xuống dưới để khối chữ cân đối.'
      },
      {
        type: 'Nguyên âm mở rộng',
        q: '3 nguyên âm mở rộng nào có cách phát âm gần giống nhau (~"uê") trong tiếng Hàn hiện đại?',
        options: ['ㅘ, ㅝ, ㅟ', 'ㅙ, ㅚ, ㅞ', 'ㅐ, ㅔ, ㅖ', 'ㅑ, ㅕ, ㅛ'],
        answer: 1,
        explain: 'ㅙ, ㅚ, ㅞ hiện nay đều đọc gần giống "uê", nên cần nhớ chính tả theo từng từ (VD: 왜 tại sao, 회사 công ty, 웨딩 đám cưới).'
      }
    ],
    reading: {
      kr: '아이 · 오이 · 우유 · 여우 · 이유 · 여유 · 야구 · 예의',
      vi: 'Trẻ em · Dưa chuột · Sữa · Con cáo · Lý do · Thong thả · Bóng chày · Lễ nghi',
      sentences: [
        { kr: '아이 · 오이 · 우유', vi: 'Trẻ em · Dưa chuột · Sữa' },
        { kr: '여우 · 이유 · 여유', vi: 'Con cáo · Lý do · Thong thả (dư dả)' },
        { kr: '야구 · 예의 · 왜 · 위', vi: 'Bóng chày · Lễ nghi · Tại sao · Phía trên' }
      ],
      questions: [
        {
          q: 'Từ nào sau đây có nghĩa là "sữa"?',
          options: ['오이', '우유', '아이', '여우'],
          answer: 1,
          explain: '우(u) + 유(yu) = 우유 (sữa).'
        },
        {
          q: 'Từ nào chứa nguyên âm mở rộng ㅖ và ㅢ?',
          options: ['야구', '여유', '예의', '이유'],
          answer: 2,
          explain: '예(ㅖ) + 의(ㅢ) = 예의 (lễ nghi).'
        },
        {
          q: 'Cặp từ "이유" và "여유" có nghĩa lần lượt là gì?',
          options: ['Lý do – Thong thả', 'Trẻ em – Dưa chuột', 'Con cáo – Sữa', 'Bóng chày – Lễ nghi'],
          answer: 0,
          explain: '이유 = lý do; 여유 = sự thong thả, dư dả.'
        },
        {
          q: 'Trong các từ trên, từ nào KHÔNG chỉ có phụ âm câm ㅇ ở đầu mỗi âm tiết?',
          options: ['아이', '우유', '야구', '오이'],
          answer: 2,
          explain: '야구 (bóng chày) có chữ 구 bắt đầu bằng phụ âm ㄱ, còn lại đều dùng phụ âm câm ㅇ.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 3 từ: "trẻ em (a-i)", "sữa (u-yu)", "dưa chuột (ô-i)" (cách nhau bằng dấu cách):',
          hint: '아+이 / 우+유 / 오+이',
          expected: ['아이 우유 오이'],
          explain: '아이 (trẻ em), 우유 (sữa), 오이 (dưa chuột) — đều dùng phụ âm câm ㅇ ở đầu.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 2 từ: "con cáo (yơ-u)" và "lý do (i-yu)":',
          hint: '여+우 / 이+유',
          expected: ['여우 이유'],
          explain: '여우 = con cáo; 이유 = lý do.'
        },
        {
          tag: 'Nguyên âm mở rộng',
          prompt: 'Gõ 2 từ có nguyên âm đôi: "tại sao (oê/uê)" và "phía trên (uy)":',
          hint: '왜 / 위',
          expected: ['왜 위'],
          explain: '왜 (ㅇ+ㅙ) = tại sao; 위 (ㅇ+ㅟ) = phía trên.'
        },
        {
          tag: 'Ghép âm tiết',
          prompt: 'Ghép phụ âm câm ㅇ với các nguyên âm ㅖ và ㅢ để tạo thành từ "lễ nghi":',
          hint: '예 + 의',
          expected: ['예의'],
          explain: '예의 = lễ nghi (lễ phép).'
        },
        {
          tag: 'Phân biệt ㅓ và ㅗ',
          prompt: 'Gõ từ "số 5 (ô)" và từ "trẻ em (a-i)":',
          hint: '오 / 아이',
          expected: ['오 아이'],
          explain: '오 (ㅗ chu môi) = số 5; 아이 = trẻ em.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Gõ 5 nguyên âm đôi kèm phụ âm câm ㅇ: 와 워 외 위 의 (cách nhau bằng dấu cách).',
          keywords: ['와', '워', '외', '위', '의'],
          sample: '와 워 외 위 의'
        },
        {
          prompt: 'Tự gõ lại 4 từ vựng Buổi 1 mà bạn nhớ nhất (VD: 아이, 오이, 우유, 여우, 이유, 예의).',
          keywords: ['아이', '우유'],
          sample: '아이 오이 우유 여우'
        }
      ]
    }
  },

  'k1-b2': {
    quiz: [
      {
        type: 'Hệ thống phụ âm',
        q: 'Tiếng Hàn có tổng cộng bao nhiêu phụ âm (14 thường + 5 căng)?',
        options: ['14 phụ âm', '19 phụ âm', '21 phụ âm', '24 phụ âm'],
        answer: 1,
        explain: 'Tiếng Hàn có 19 phụ âm: 14 phụ âm đơn (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ) và 5 phụ âm căng/đôi (ㄲ ㄸ ㅃ ㅆ ㅉ).'
      },
      {
        type: 'Phụ âm bật hơi',
        q: 'Nhóm nào sau đây gồm toàn phụ âm BẬT HƠI (đặt tờ giấy trước miệng sẽ bay mạnh)?',
        options: ['ㄲ, ㄸ, ㅃ, ㅉ', 'ㅋ, ㅌ, ㅍ, ㅊ', 'ㄱ, ㄷ, ㅂ, ㅈ', 'ㄴ, ㄹ, ㅁ, ㅇ'],
        answer: 1,
        explain: '4 phụ âm bật hơi mạnh là ㅋ(kh), ㅌ(th), ㅍ(ph), ㅊ(ch bật).'
      },
      {
        type: 'Phụ âm căng',
        q: 'Phụ âm căng (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) phát âm khác phụ âm bật hơi như thế nào?',
        options: ['Đẩy luồng hơi rất mạnh', 'Căng dây thanh, dứt khoát, KHÔNG bật hơi (giấy đứng yên)', 'Đọc dài và trầm hơn', 'Đọc giống hệt âm thường'],
        answer: 1,
        explain: 'Phụ âm căng không đẩy luồng hơi ra ngoài; cao độ thường cao hơn và dứt khoát hơn.'
      },
      {
        type: 'Quy tắc phát âm',
        q: 'Phụ âm ㄱ trong từ "가구" (đồ nội thất) phát âm thế nào?',
        options: ['Cả hai đều đọc mạnh như "kh"', 'Âm đầu hơi bật nhẹ (kha-), âm giữa 2 nguyên âm mềm ra (-gu)', 'Cả hai đều câm', 'Đọc là "n-gu"'],
        answer: 1,
        explain: 'ㄱ, ㄷ, ㅂ, ㅈ đứng đầu từ hơi bật nhẹ (voiceless), nhưng đứng giữa 2 nguyên âm sẽ hữu thanh hoá mềm ra (g, d, b, j).'
      },
      {
        type: 'Phân biệt bộ 3',
        q: 'Bộ 3 phụ âm tương ứng (Thường – Căng – Bật hơi) nào sau đây ĐÚNG?',
        options: ['ㅂ – ㅃ – ㅍ', 'ㅂ – ㅍ – ㅃ', 'ㄱ – ㅋ – ㄲ', 'ㄷ – ㅌ – ㄸ'],
        answer: 0,
        explain: 'Thứ tự chuẩn Thường – Căng – Bật hơi: ㄱ–ㄲ–ㅋ | ㄷ–ㄸ–ㅌ | ㅂ–ㅃ–ㅍ | ㅈ–ㅉ–ㅊ.'
      },
      {
        type: 'Từ vựng Buổi 2',
        q: 'Từ nào có nghĩa là "quần"?',
        options: ['파도', '바지', '구두', '포도'],
        answer: 1,
        explain: '바지 = quần; 구두 = giày da; 포도 = quả nho; 파도 = sóng biển.'
      },
      {
        type: 'Từ vựng Buổi 2',
        q: 'Cặp từ "자다 – 짜다 – 차" có nghĩa lần lượt là gì?',
        options: ['Ngủ – Mặn – Trà/Xe', 'Đi – Bóc – Máy ảnh', 'Ăn – Ngon – Sóng', 'Mẹ – Ca sĩ – Sư tử'],
        answer: 0,
        explain: '자다 (ngủ), 짜다 (mặn), 차 (trà hoặc xe cộ).'
      },
      {
        type: 'Phụ âm ㅇ',
        q: 'Phụ âm ㅇ đứng ĐẦU âm tiết và đứng CUỐI âm tiết khác nhau thế nào?',
        options: ['Đều đọc là "ng"', 'Đầu âm tiết là âm CÂM; cuối âm tiết đọc là "ng"', 'Đầu âm tiết đọc là "h", cuối âm tiết là âm câm', 'Không có sự khác biệt'],
        answer: 1,
        explain: 'ㅇ đầu âm tiết là âm câm (VD: 아 = a), còn đứng làm patchim ở cuối mới đọc là "ng" (VD: 방 = bang).'
      },
      {
        type: 'Phân biệt từ',
        q: 'Từ "커피" (cà phê) và "코피" (chảy máu cam) khác nhau ở chữ cái nào?',
        options: ['Phụ âm đầu', 'Nguyên âm ở âm tiết đầu (ㅓ vs ㅗ)', 'Phụ âm cuối', 'Nguyên âm ở âm tiết hai'],
        answer: 1,
        explain: '커 dùng nguyên âm ㅓ(ơ), còn 코 dùng nguyên âm ㅗ(ô).'
      },
      {
        type: 'Đúng / Sai (O-X)',
        q: 'Nhận định: "Phụ âm ㄹ đứng đầu từ (VD: 라디오) đọc nhẹ giữa r và l, không rung lưỡi quá mạnh."',
        options: ['Đúng (O)', 'Sai (X)'],
        answer: 0,
        explain: 'Đúng! ㄹ tiếng Hàn là âm vỗ đầu lưỡi nhẹ (flap), nằm giữa r và l.'
      }
    ],
    reading: {
      kr: '가수 · 구두 · 나무 · 라디오 · 바지 · 사자 · 어머니 · 커피 · 토마토 · 포도',
      vi: 'Ca sĩ · Giày da · Cây · Radio · Quần · Sư tử · Mẹ · Cà phê · Cà chua · Nho',
      sentences: [
        { kr: '가수 · 구두 · 나무 · 라디오', vi: 'Ca sĩ · Giày da · Cây · Radio' },
        { kr: '바지 · 사자 · 어머니', vi: 'Quần · Sư tử · Mẹ' },
        { kr: '커피 · 토마토 · 포도', vi: 'Cà phê · Cà chua · Nho' }
      ],
      questions: [
        {
          q: 'Trong danh sách trên, nhóm từ nào chứa toàn phụ âm BẬT HƠI?',
          options: ['나무 · 바지', '커피 · 토마토 · 포도', '가수 · 구두', '어머니 · 사자'],
          answer: 1,
          explain: '커(ㅋ), 피(ㅍ), 토(ㅌ), 포(ㅍ) đều chứa phụ âm bật hơi.'
        },
        {
          q: 'Từ "구두" có nghĩa là gì?',
          options: ['Quần', 'Giày da', 'Cây', 'Ca sĩ'],
          answer: 1,
          explain: '구두 = giày da; 가수 = ca sĩ; 나무 = cây; 바지 = quần.'
        },
        {
          q: 'Từ nào chỉ người thân trong gia đình?',
          options: ['사자', '어머니', '가수', '포도'],
          answer: 1,
          explain: '어머니 = mẹ.'
        },
        {
          q: 'Chữ "라" trong "라디오" sử dụng phụ âm đầu nào?',
          options: ['ㄴ', 'ㄹ', 'ㅁ', 'ㄷ'],
          answer: 1,
          explain: '라디오 (radio) bắt đầu bằng phụ âm ㄹ.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 3 từ: "cà phê", "nho", "quần" (cách nhau bằng dấu cách):',
          hint: '커피 / 포도 / 바지',
          expected: ['커피 포도 바지'],
          explain: '커피 (cà phê), 포도 (nho), 바지 (quần).'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 3 từ: "ca sĩ", "cây", "mẹ":',
          hint: '가수 / 나무 / 어머니',
          expected: ['가수 나무 어머니'],
          explain: '가수 (ca sĩ), 나무 (cây), 어머니 (mẹ).'
        },
        {
          tag: 'Bộ 3 phụ âm',
          prompt: 'Gõ bộ 3 âm tiết (Thường – Căng – Bật hơi) của nhóm ㅂ ghép với nguyên âm ㅏ:',
          hint: '바 빠 파',
          expected: ['바 빠 파'],
          explain: 'ㅂ(바) – ㅃ(빠) – ㅍ(파).'
        },
        {
          tag: 'Bộ 3 phụ âm',
          prompt: 'Gõ 3 động từ/tính từ: "ngủ (자다)", "mặn (짜다)", "đi (가다)":',
          hint: '자다 짜다 가다',
          expected: ['자다 짜다 가다'],
          explain: '자다 (ngủ), 짜다 (mặn), 가다 (đi).'
        },
        {
          tag: 'Phụ âm bật hơi',
          prompt: 'Gõ 2 từ mượn tiếng Anh: "cà chua" và "máy ảnh":',
          hint: '토마토 / 카메라',
          expected: ['토마토 카메라'],
          explain: '토마토 (tomato), 카메라 (camera).'
        }
      ],
      freePrompts: [
        {
          prompt: 'Gõ lại 3 bộ phụ âm dễ nhầm: 가 까 카 / 바 빠 파 / 자 짜 차.',
          keywords: ['가', '까', '카', '바', '빠', '파'],
          sample: '가 까 카 바 빠 파 자 짜 차'
        },
        {
          prompt: 'Gõ 4 từ vựng bất kỳ có chứa phụ âm bật hơi (ㅋ, ㅌ, ㅍ, ㅊ) đã học.',
          keywords: ['커피', '포도'],
          sample: '커피 토마토 포도 카메라'
        }
      ]
    }
  },

  'k1-b3': {
    quiz: [
      {
        type: '7 âm đại diện',
        q: 'Tất cả phụ âm cuối (받침) khi đứng độc lập đều quy về đúng mấy âm đại diện?',
        options: ['5 âm', '7 âm (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ)', '10 âm', '14 âm'],
        answer: 1,
        explain: 'Mọi patchim đơn khi kết thúc âm tiết đều chỉ phát âm theo 7 âm đại diện: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ.'
      },
      {
        type: 'Nhóm đại diện [ㄷ]',
        q: 'Các phụ âm cuối nào sau đây đều quy về âm đại diện [ㄷ]?',
        options: ['ㄱ, ㄲ, ㅋ', 'ㅂ, ㅍ', 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ', 'ㄴ, ㄹ, ㅁ, ㅇ'],
        answer: 2,
        explain: '7 phụ âm ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ khi làm patchim đều đóng miệng ở đầu lưỡi thành [ㄷ]. VD: 꽃[꼳], 옷[옫], 낮[낟].'
      },
      {
        type: 'Phát âm Patchim',
        q: 'Từ "부엌" (nhà bếp) khi đọc độc lập có phát âm chuẩn là gì?',
        options: ['[부어]', '[부억]', '[부엍]', '[부업]'],
        answer: 1,
        explain: 'Patchim ㅋ thuộc nhóm đại diện [ㄱ] → 부엌 đọc là [부억].'
      },
      {
        type: 'Phát âm Patchim',
        q: 'Từ "앞" (phía trước) khi đọc độc lập phát âm là gì?',
        options: ['[압]', '[앋]', '[악]', '[암]'],
        answer: 0,
        explain: 'Patchim ㅍ thuộc nhóm đại diện [ㅂ] → 앞 đọc là [압].'
      },
      {
        type: 'Patchim kép',
        q: 'Trong 11 phụ âm cuối kép, 3 tổ hợp nào thường đọc theo chữ SAU?',
        options: ['ㄳ, ㄵ, ㅄ', 'ㄺ, ㄻ, ㄿ', 'ㄶ, ㅀ, ㄼ', 'ㄽ, ㄾ, ㄳ'],
        answer: 1,
        explain: 'Mẹo nhớ: chỉ có 3 tổ hợp ㄺ, ㄻ, ㄿ đọc chữ SAU (VD: 닭[닥], 삶[삼], 읊다[읍따]); 8 tổ hợp còn lại đọc chữ TRƯỚC.'
      },
      {
        type: 'Ngoại lệ hay thi',
        q: 'Từ "읽고" (đọc và...) là ngoại lệ của ㄺ — phát âm đúng là gì?',
        options: ['[익꼬]', '[일꼬]', '[일고]', '[익고]'],
        answer: 1,
        explain: 'Động từ có ㄺ khi gặp ㄱ phía sau sẽ đọc là ㄹ và căng hoá ㄱ → 읽고 đọc là [일꼬]!'
      },
      {
        type: 'Ngoại lệ hay thi',
        q: 'Từ "밟다" (giẫm lên) là ngoại lệ của ㄼ — phát âm đúng là gì?',
        options: ['[발따]', '[밥따]', '[밤따]', '[발다]'],
        answer: 1,
        explain: 'ㄼ thường đọc ㄹ (넓다[널따]), nhưng riêng 밟다 đọc theo ㅂ → [밥따].'
      },
      {
        type: 'Patchim kép + Nguyên âm',
        q: 'Khi "앉아요" (ngồi) có nguyên âm ㅇ đứng ngay sau patchim kép ㄵ, cách đọc đúng là gì?',
        options: ['[안아요]', '[안자요]', '[아자요]', '[안차요]'],
        answer: 1,
        explain: 'Patchim kép gặp nguyên âm ㅇ sẽ tách ra: chữ trước (ㄴ) ở lại, chữ sau (ㅈ) nối sang → [안자요].'
      },
      {
        type: 'Âm đóng tiếng Hàn',
        q: 'Từ "옷" (quần áo) đọc đúng là gì?',
        options: ['[옷-xì] (xì hơi cuối chữ)', '[옫] (âm đóng dứt khoát như -t)', '[오]', '[옹]'],
        answer: 1,
        explain: 'Patchim tiếng Hàn là âm đóng (không bật/xì hơi ở cuối). ㅅ quy về [ㄷ] → [옫].'
      },
      {
        type: 'Từ vựng Buổi 3',
        q: 'Từ nào có nghĩa là "thư viện"?',
        options: ['식당', '교실', '도서관', '책상'],
        answer: 2,
        explain: '도서관 = thư viện; 교실 = phòng học; 식당 = nhà hàng; 책상 = bàn học.'
      }
    ],
    reading: {
      kr: '한국 · 학생 · 책상 · 교실 · 식당 · 도서관 · 부엌 · 꽃 · 옷 · 가방',
      vi: 'Hàn Quốc · Học sinh · Bàn học · Phòng học · Nhà hàng · Thư viện · Nhà bếp · Hoa · Quần áo · Cặp sách',
      sentences: [
        { kr: '한국 · 학생 · 책상 · 교실', vi: 'Hàn Quốc · Học sinh · Bàn học · Phòng học' },
        { kr: '식당 · 도서관 · 가방', vi: 'Nhà hàng · Thư viện · Cặp sách' },
        { kr: '부엌 · 꽃 · 옷 · 앞 · 삶', vi: 'Nhà bếp · Hoa · Quần áo · Phía trước · Cuộc sống' }
      ],
      questions: [
        {
          q: 'Cặp từ nào có cùng âm cuối đại diện [ㄷ]?',
          options: ['꽃 · 옷', '한국 · 부엌', '학생 · 가방', '교실 · 도서관'],
          answer: 0,
          explain: '꽃(ㅊ) và 옷(ㅅ) đều quy về âm cuối đại diện [ㄷ] → [꼳], [옫].'
        },
        {
          q: 'Cặp từ nào có cùng âm cuối đại diện [ㄱ]?',
          options: ['책상 · 교실', '한국 · 부엌', '식당 · 가방', '꽃 · 옷'],
          answer: 1,
          explain: '국(ㄱ) và 엌(ㅋ) đều đọc âm cuối [ㄱ].'
        },
        {
          q: 'Trong từ "책상" (bàn học), âm cuối của chữ "책" và chữ "상" lần lượt là gì?',
          options: ['ㄱ và ㅇ', 'ㄴ và ㅁ', 'ㄷ và ㄹ', 'ㅂ và ㅇ'],
          answer: 0,
          explain: '책 có patchim ㄱ, 상 có patchim ㅇ (ng).'
        },
        {
          q: 'Từ "삶" (cuộc sống) có patchim kép ㄻ, đọc là gì?',
          options: ['[살]', '[삼]', '[삽]', '[삭]'],
          answer: 1,
          explain: 'ㄻ thuộc nhóm 3 patchim kép đọc chữ SAU (ㅁ) → 삶 [삼].'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 3 từ có patchim: "Hàn Quốc", "hoa", "cặp sách":',
          hint: '한국 / 꽃 / 가방',
          expected: ['한국 꽃 가방'],
          explain: '한국 (Hàn Quốc), 꽃 (hoa — patchim ㅊ), 가방 (cặp sách — patchim ㅇ).'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 3 từ địa điểm: "phòng học", "nhà hàng", "thư viện":',
          hint: '교실 / 식당 / 도서관',
          expected: ['교실 식당 도서관'],
          explain: '교실 (phòng học), 식당 (nhà hàng), 도서관 (thư viện).'
        },
        {
          tag: 'Chính tả Patchim',
          prompt: 'Gõ đúng chính tả 2 từ: "nhà bếp [부억]" và "quần áo [옫]":',
          hint: '부엌 (ㅋ) / 옷 (ㅅ)',
          expected: ['부엌 옷'],
          explain: '부엌 viết bằng patchim ㅋ, 옷 viết bằng patchim ㅅ.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Gõ 2 từ: "học sinh" và "bàn học":',
          hint: '학생 / 책상',
          expected: ['학생 책상'],
          explain: '학생 (học sinh), 책상 (bàn học).'
        },
        {
          tag: 'Patchim kép',
          prompt: 'Gõ động từ "ngồi" (chia đuôi lịch sự: ngồi xuống → 앉아요):',
          hint: '앉아요 (patchim kép ㄵ)',
          expected: ['앉아요'],
          explain: '앉다 (ngồi) chia -아요 → 앉아요 (đọc nối âm [안자요]).'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 4 từ tiếng Hàn có phụ âm cuối ㅇ (ng), VD: 방, 가방, 학생, 식당, 책상.',
          keywords: ['방', '학생'],
          sample: '방 가방 학생 식당 책상'
        },
        {
          prompt: 'Viết 3 từ có âm cuối đại diện [ㄷ] (chứa ㅅ, ㅈ, ㅊ, ㄷ, ㅌ), VD: 옷, 꽃, 낮.',
          keywords: ['옷', '꽃'],
          sample: '옷 꽃 낮'
        }
      ]
    }
  },

  'k1-b4': {
    quiz: [
      {
        type: 'Nối âm (연음)',
        q: 'Cách phát âm chuẩn của "한국어" (tiếng Hàn) theo quy tắc nối âm là gì?',
        options: ['[한국어]', '[한구거]', '[한궁어]', '[한쿠거]'],
        answer: 1,
        explain: 'Patchim ㄱ gặp nguyên âm 어(ㅇ) phía sau sẽ nối sang → [한구거].'
      },
      {
        type: 'Mũi hoá (비음화)',
        q: 'Từ "한국말" (tiếng Hàn nói) áp dụng quy tắc mũi hoá đọc thành gì?',
        options: ['[한국말]', '[한구말]', '[한궁말]', '[한군말]'],
        answer: 2,
        explain: 'Patchim ㄱ gặp ㅁ sẽ bị mũi hoá thành ㅇ → [한궁말].'
      },
      {
        type: 'Mũi hoá (비음화)',
        q: 'Cụm "밥 먹어요" (ăn cơm) khi nói tự nhiên có phát âm chuẩn là gì?',
        options: ['[밥 먹어요]', '[밤 머거요]', '[밥 머거요]', '[방 머거요]'],
        answer: 1,
        explain: '밥(ㅂ) + 먹(ㅁ) → mũi hoá thành [밤]; 먹 + 어 → nối âm thành [머거요] ⇒ [밤 머거요].'
      },
      {
        type: 'Căng hoá (경음화)',
        q: 'Cặp từ "학교" (trường học) và "식당" (nhà hàng) đọc đúng theo căng hoá là:',
        options: ['[학교] · [식당]', '[학꾜] · [식땅]', '[하꾜] · [시땅]', '[항교] · [싱당]'],
        answer: 1,
        explain: 'Patchim ㄱ đứng trước ㄱ/ㄷ làm âm sau căng lên → [학꾜], [식땅].'
      },
      {
        type: 'Bật hơi hoá (격음화)',
        q: 'Từ "좋다" (tốt/thích) và "축하" (chúc mừng) đọc chuẩn là gì?',
        options: ['[조다] · [추가]', '[조타] · [추카]', '[졷다] · [축하]', '[조따] · [추까]'],
        answer: 1,
        explain: 'ㅎ + ㄷ → ㅌ ([조타]); ㄱ + ㅎ → ㅋ ([추카]).'
      },
      {
        type: 'Âm câm ㅎ',
        q: 'Khi patchim ㅎ gặp nguyên âm ㅇ phía sau (VD: 좋아요, 많아요), chữ ㅎ đọc thế nào?',
        options: ['Đọc thành [ㅌ]', 'Bị CÂM hoàn toàn → [조아요], [마나요]', 'Đọc thành [ㅎ] rõ ràng', 'Đọc thành [ㄷ]'],
        answer: 1,
        explain: 'Patchim ㅎ + nguyên âm ㅇ thì ㅎ rụng/câm hoàn toàn: 좋아요 [조아요], 많아요 [마나요].'
      },
      {
        type: 'Vòm hoá (구개음화)',
        q: 'Từ "같이" (cùng nhau) đọc chuẩn là gì?',
        options: ['[가티]', '[가치]', '[가지]', '[갓이]'],
        answer: 1,
        explain: 'Patchim ㅌ gặp 이 → vòm hoá thành ㅊ ⇒ [가치].'
      },
      {
        type: 'Lỏng hoá (유음화)',
        q: 'Từ "연락" (liên lạc) và "설날" (Tết Âm lịch) đọc chuẩn là gì?',
        options: ['[연락] · [설날]', '[열락] · [설랄]', '[연낙] · [선날]', '[열낙] · [설날]'],
        answer: 1,
        explain: 'ㄴ + ㄹ hoặc ㄹ + ㄴ đều biến thành ㄹ + ㄹ → [열락], [설랄].'
      },
      {
        type: 'Ngoại lệ nối âm',
        q: 'Nhận định sau ĐÚNG hay SAI: "Từ 영어 (tiếng Anh) nối âm thành [영거]."',
        options: ['Đúng (O)', 'Sai (X) — Patchim ㅇ KHÔNG BAO GIỜ nối âm'],
        answer: 1,
        explain: 'Sai! Patchim ㅇ là âm mũi duy nhất không nối sang nguyên âm sau. 영어 vẫn đọc [영어].'
      },
      {
        type: 'Tổng hợp biến âm',
        q: 'Từ "작년" (năm ngoái) áp dụng quy tắc nào và đọc là gì?',
        options: ['Nối âm → [자년]', 'Mũi hoá → [장년]', 'Căng hoá → [작년]', 'Lỏng hoá → [잘년]'],
        answer: 1,
        explain: 'ㄱ + ㄴ → mũi hoá thành ㅇ + ㄴ → [장년].'
      }
    ],
    reading: {
      kr: '한국어 발음이 정말 좋아요. 주말에 친구와 같이 학교 앞 식당에서 밥을 먹어요.',
      vi: 'Phát âm tiếng Hàn thật sự rất tốt. Cuối tuần tôi cùng bạn ăn cơm ở quán ăn trước cổng trường.',
      sentences: [
        { kr: '한국어 발음이 정말 좋아요.', vi: 'Phát âm tiếng Hàn thật sự rất tốt.' },
        { kr: '주말에 친구와 같이 학교 앞 식당에서 밥을 먹어요.', vi: 'Cuối tuần tôi cùng bạn ăn cơm ở quán ăn trước cổng trường.' }
      ],
      questions: [
        {
          q: 'Trong câu trên, "같이" và "식당" được phát âm chuẩn là:',
          options: ['[가티] · [식당]', '[가치] · [식땅]', '[가지] · [싱당]', '[가시] · [식땅]'],
          answer: 1,
          explain: '같이 → [가치] (Vòm hoá), 식당 → [식땅] (Căng hoá).'
        },
        {
          q: 'Cụm "발음이 좋아요" phát âm chuẩn là gì?',
          options: ['[발음이 좋아요]', '[바르미 조아요]', '[발으미 조타요]', '[바름이 조아요]'],
          answer: 1,
          explain: '발음이 nối âm thành [바르미]; 좋아요 rụng ㅎ thành [조아요].'
        },
        {
          q: 'Cụm "밥을 먹어요" áp dụng quy tắc biến âm nào?',
          options: ['Mũi hoá', 'Nối âm (연음) → [바블 머거요]', 'Lỏng hoá', 'Vòm hoá'],
          answer: 1,
          explain: 'ㅂ+을 → [바블], ㄱ+어 → [머거요] — đều là quy tắc nối âm.'
        },
        {
          q: 'Hai người trong đoạn văn ăn cơm ở đâu?',
          options: ['Ở nhà', 'Ở quán ăn trước cổng trường', 'Ở thư viện', 'Ở quán cà phê'],
          answer: 1,
          explain: '"학교 앞 식당에서" = ở quán ăn trước cổng trường.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Viết đúng chính tả',
          prompt: 'Viết lại ĐÚNG CHÍNH TẢ câu có phiên âm [한구거 바르미 조아요]:',
          hint: '한국어 + 발음이 + 좋아요.',
          expected: ['한국어 발음이 좋아요.', '한국어 발음이 좋아요'],
          explain: 'Luôn viết theo chính tả gốc: 한국어 발음이 좋아요 (chỉ biến âm khi đọc).'
        },
        {
          tag: 'Viết đúng chính tả',
          prompt: 'Viết đúng chính tả 3 từ có phiên âm [가치], [학꾜], [한궁말]:',
          hint: '같이 / 학교 / 한국말',
          expected: ['같이 학교 한국말'],
          explain: '같이[가치], 학교[학꾜], 한국말[한궁말].'
        },
        {
          tag: 'Viết đúng chính tả',
          prompt: 'Viết đúng chính tả câu: [주마레 친그와 가치 바블 머거요] → "Cuối tuần ăn cơm cùng bạn":',
          hint: '주말에 친구와 같이 밥을 먹어요.',
          expected: ['주말에 친구와 같이 밥을 먹어요.', '주말에 친구와 같이 밥을 먹어요'],
          explain: '주말에(cuối tuần) 친구와 같이(cùng bạn) 밥을 먹어요(ăn cơm).'
        },
        {
          tag: 'Viết đúng chính tả',
          prompt: 'Viết đúng chính tả 2 từ có lỏng hoá [열락] (liên lạc) và [설랄] (Tết):',
          hint: '연락 / 설날',
          expected: ['연락 설날'],
          explain: '연락 (ㄴ+ㄹ → [열락]), 설날 (ㄹ+ㄴ → [설랄]).'
        },
        {
          tag: 'Viết đúng chính tả',
          prompt: 'Viết đúng chính tả câu: "Có nhiều lắm" (phiên âm [마나요]):',
          hint: '많아요 (patchim kép ㄶ)',
          expected: ['많아요.', '많아요'],
          explain: '많다 chia -아요 → 많아요 (ㅎ bị câm nên đọc [마나요]).'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2 câu có chứa ít nhất 3 từ biến âm (VD: 한국어, 같이, 좋아요, 학교, 식당, 연락).',
          keywords: ['한국어', '같이', '좋아요'],
          sample: '한국어 공부가 정말 좋아요. 친구와 같이 학교 식당에 가요.'
        },
        {
          prompt: 'Liệt kê 4 từ biến âm bạn dễ đọc nhầm nhất (bằng chữ Hàn đúng chính tả).',
          keywords: ['한국말', '같이'],
          sample: '한국말 같이 좋아요 연락'
        }
      ]
    }
  },

  'k1-b5': {
    quiz: [
      {
        type: 'Ngữ pháp 이에요/예요',
        q: 'Chọn câu ĐÚNG khi giới thiệu nghề nghiệp "bác sĩ (의사)":',
        options: ['저는 의사이에요.', '저는 의사예요.', '저는 의사가 예요.', '저는 의사입니다요.'],
        answer: 1,
        explain: '"의사" KHÔNG có patchim → gắn 예요 ⇒ 저는 의사예요.'
      },
      {
        type: 'Ngữ pháp 이/가 아니에요',
        q: 'Chọn câu phủ định ĐÚNG: "Tôi không phải là học sinh."',
        options: ['저는 학생 아니에요.', '저는 학생이 아니에요.', '저는 학생가 아니에요.', '저는 학생은 아니에요.'],
        answer: 1,
        explain: 'Cấu trúc bắt buộc: N + 이/가 아니에요. "학생" có patchim → 이 ⇒ 학생이 아니에요.'
      },
      {
        type: 'Văn hoá dùng 씨',
        q: 'Cách dùng từ "씨" nào sau đây là ĐÚNG theo quy tắc lịch sự Hàn Quốc?',
        options: ['저는 린 씨예요.', '김 씨, 안녕하세요?', '민수 씨, 안녕하세요?', '선생님 씨, 안녕하세요?'],
        answer: 2,
        explain: '"씨" chỉ gắn sau Tên hoặc Họ+Tên của NGƯỜI KHÁC (민수 씨 ✓). Không tự gắn cho mình, không gắn sau Họ đơn (김 씨 ✗), không gắn sau chức danh (선생님 씨 ✗).'
      },
      {
        type: 'Đuôi trang trọng',
        q: 'Câu hỏi trang trọng "Bạn có phải là người Hàn Quốc không?" viết đúng là:',
        options: ['한국 사람입니다?', '한국 사람입니까?', '한국 사람입니가?', '한국 사람이 입니까?'],
        answer: 1,
        explain: 'Câu hỏi trang trọng dùng đuôi -입니까? (không phải -입니다?).'
      },
      {
        type: 'Tiểu từ 은/는',
        q: 'Điền tiểu từ đúng: "제 이름(   ) 린입니다."',
        options: ['는', '은', '가', '를'],
        answer: 1,
        explain: '"이름" có patchim ㅁ → dùng 은 ⇒ 제 이름은 린입니다.'
      },
      {
        type: 'Từ vựng nghề nghiệp',
        q: 'Từ "회사원" và "은행원" có nghĩa lần lượt là gì?',
        options: ['Bác sĩ – Y tá', 'Nhân viên công ty – Nhân viên ngân hàng', 'Giáo viên – Học sinh', 'Công chức – Ca sĩ'],
        answer: 1,
        explain: '회사원 = nhân viên công ty; 은행원 = nhân viên ngân hàng.'
      },
      {
        type: 'Từ vựng quốc gia',
        q: 'Quốc gia nào sau đây viết ĐÚNG tiếng Hàn?',
        options: ['호주 (Úc)', '베트남 (Nhật Bản)', '일본 (Trung Quốc)', '미국 (Hàn Quốc)'],
        answer: 0,
        explain: '호주 = Úc; 베트남 = Việt Nam; 일본 = Nhật Bản; 미국 = Mỹ.'
      },
      {
        type: 'Câu phủ định',
        q: 'Điền từ đúng: "민수 씨는 일본 사람(   ) 아닙니다."',
        options: ['가', '이', '는', '을'],
        answer: 1,
        explain: '"사람" có patchim ㅁ → dùng 이 ⇒ 일본 사람이 아닙니다.'
      },
      {
        type: 'Hội thoại chào hỏi',
        q: 'Lần đầu gặp đối tác Hàn Quốc, câu chào trang trọng phù hợp nhất là:',
        options: ['안녕!', '처음 뵙겠습니다. 만나서 반갑습니다.', '잘 가요.', '밥 먹었어?'],
        answer: 1,
        explain: '처음 뵙겠습니다 (Lần đầu được diện kiến) + 만나서 반갑습니다 (Rất hân hạnh được gặp).'
      },
      {
        type: 'Sửa lỗi sai',
        q: 'Câu nào sau đây bị SAI ngữ pháp?',
        options: ['저는 베트남 사람이에요.', '저는 선생님이에요.', '저는 의사가 아니에요.', '저는 학생예요.'],
        answer: 3,
        explain: '"학생" có patchim ㅇ → phải dùng 이에요 (학생이에요), không dùng 예요!'
      }
    ],
    reading: {
      kr: '안녕하세요? 제 이름은 린입니다. 저는 베트남 사람이에요. 학생이 아니에요. 한국 회사에서 일하는 회사원이에요. 만나서 반갑습니다!',
      vi: 'Xin chào? Tên tôi là Linh. Tôi là người Việt Nam. Tôi không phải là học sinh. Tôi là nhân viên công ty làm việc ở công ty Hàn Quốc. Rất vui được gặp bạn!',
      sentences: [
        { kr: '안녕하세요? 제 이름은 린입니다.', vi: 'Xin chào? Tên tôi là Linh.' },
        { kr: '저는 베트남 사람이에요.', vi: 'Tôi là người Việt Nam.' },
        { kr: '학생이 아니에요. 한국 회사에서 일하는 회사원이에요.', vi: 'Tôi không phải là học sinh. Tôi là nhân viên công ty làm việc ở công ty Hàn Quốc.' },
        { kr: '만나서 반갑습니다!', vi: 'Rất vui được gặp bạn!' }
      ],
      questions: [
        {
          q: '린 씨는 학생입니까?',
          options: ['네, 학생입니다.', '아니요, 회사원입니다.', '아니요, 의사입니다.', '아니요, 선생님입니다.'],
          answer: 1,
          explain: 'Đoạn văn nói rõ: "학생이 아니에요. 회사원이에요."'
        },
        {
          q: '린 씨는 어느 나라 사람이에요?',
          options: ['한국 사람', '베트남 사람', '일본 사람', '미국 사람'],
          answer: 1,
          explain: '"저는 베트남 사람이에요." (Người Việt Nam).'
        },
        {
          q: '린 씨는 어디에서 일해요?',
          options: ['한국 회사', '학교', '병원', '은행'],
          answer: 0,
          explain: '"한국 회사에서 일하는 회사원이에요." (Làm việc ở công ty Hàn Quốc).'
        },
        {
          q: 'Tại sao câu trên viết "학생이 아니에요" mà không viết "학생가 아니에요"?',
          options: ['Vì 학생 có patchim ㅇ', 'Vì 학생 không có patchim', 'Vì đứng đầu câu', 'Vì là câu hỏi'],
          answer: 0,
          explain: 'Danh từ có patchim + 이 아니에요; không patchim + 가 아니에요.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch (đuôi lịch sự): "Tôi không phải là học sinh. Tôi là nhân viên công ty."',
          hint: '저는 학생이 아니에요. 회사원이에요.',
          expected: ['저는 학생이 아니에요. 회사원이에요.', '저는 학생이 아니에요. 저는 회사원이에요.'],
          explain: '학생 + 이 아니에요; 회사원 + 이에요.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch (đuôi lịch sự): "Tôi là người Việt Nam."',
          hint: '저는 베트남 사람이에요.',
          expected: ['저는 베트남 사람이에요.', '저는 베트남 사람입니다.'],
          explain: '베트남 사람 (người Việt Nam) có patchim ㅁ → 이에요 / 입니다.'
        },
        {
          tag: 'Đặt câu hỏi',
          prompt: 'Dịch: "Bạn Minsu có phải là bác sĩ không?" (đuôi lịch sự -예요?)',
          hint: '민수 씨는 의사예요?',
          expected: ['민수 씨는 의사예요?', '민수 씨는 의사입니까?'],
          explain: '민수 씨 + 는 (không patchim); 의사 + 예요 (không patchim).'
        },
        {
          tag: 'Câu phủ định',
          prompt: 'Viết câu phủ định: "Tôi không phải là bác sĩ."',
          hint: '저는 의사가 아니에요.',
          expected: ['저는 의사가 아니에요.', '저는 의사가 아닙니다.'],
          explain: '"의사" không patchim → 가 아니에요.'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa lại câu sai sau cho đúng: "제 이름는 민수이에요."',
          hint: '이름 có patchim → 은; 민수 không patchim → 예요',
          expected: ['제 이름은 민수예요.', '제 이름은 민수예요'],
          explain: '이름(patchim ㅁ) + 은; 민수(không patchim) + 예요.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu tự giới thiệu: tên, quốc tịch và nghề nghiệp của bạn (dùng 저는, 이에요/예요, 아니에요).',
          keywords: ['저는', '사람이에요'],
          sample: '안녕하세요? 제 이름은 린이에요. 저는 베트남 사람이에요. 저는 학생이 아니에요, 회사원이에요.'
        },
        {
          prompt: 'Viết 2 câu giới thiệu 1 người bạn (tên + quốc tịch hoặc nghề nghiệp, dùng đúng "씨").',
          keywords: ['씨', '예요'],
          sample: '민수 씨는 한국 사람이에요. 민수 씨는 선생님이에요.'
        }
      ]
    }
  },

  'k1-b6': {
    quiz: [
      {
        type: 'Đại từ chỉ định',
        q: 'Khi vật ở GẦN người nghe (xa người nói), dùng đại từ chỉ định nào?',
        options: ['이것 (cái này)', '그것 (cái đó)', '저것 (cái kia)', '여기 (ở đây)'],
        answer: 1,
        explain: '이 = gần người nói; 그 = gần người nghe; 저 = xa cả hai.'
      },
      {
        type: 'Vật vs Địa điểm',
        q: 'Điền từ đúng: "(   )은/는 한국어 교실이에요." (Đây là phòng học tiếng Hàn)',
        options: ['이것', '여기', '무엇', '누구'],
        answer: 1,
        explain: 'Phòng học là ĐỊA ĐIỂM → phải dùng 여기 (ở đây), không dùng 이것 (cái này).'
      },
      {
        type: 'Mẫu câu 있다/없다',
        q: 'Điền cặp tiểu từ đúng: "책상 위(   ) 컴퓨터(   ) 있어요."',
        options: ['에서 / 를', '에 / 가', '에 / 이', '은 / 가'],
        answer: 1,
        explain: 'Với 있다/없다 luôn dùng Địa điểm + 에 + N + 이/가. "컴퓨터" không patchim → 가.'
      },
      {
        type: 'Từ chỉ vị trí',
        q: 'Cụm "bên dưới cái ghế" trong tiếng Hàn viết theo trật tự nào?',
        options: ['아래 의자', '의자 아래', '의자 위', '앞 의자'],
        answer: 1,
        explain: 'Từ chỉ vị trí (위, 아래/밑, 앞, 뒤, 옆, 안) LUÔN đứng SAU danh từ: 의자 아래.'
      },
      {
        type: 'Từ vựng Buổi 6',
        q: 'Cặp từ "칠판" và "시계" có nghĩa lần lượt là gì?',
        options: ['Bảng đen – Đồng hồ', 'Giường – Bàn học', 'Cặp sách – Ghế', 'Thư viện – Nhà vệ sinh'],
        answer: 0,
        explain: '칠판 = bảng; 시계 = đồng hồ.'
      },
      {
        type: 'Hỏi vị trí',
        q: 'Hỏi "Nhà vệ sinh ở đâu ạ?" bằng tiếng Hàn chuẩn là:',
        options: ['화장실이 무엇이에요?', '화장실이 어디에 있어요?', '화장실에 어디가 있어요?', '여기가 화장실이에요?'],
        answer: 1,
        explain: 'N + 이/가 어디에 있어요? = N ở đâu?'
      },
      {
        type: 'Phủ định 없다',
        q: 'Chọn câu ĐÚNG: "Trong cặp không có từ điển (사전)."',
        options: ['가방 안에 사전이 없어요.', '가방 안에서 사전이 없어요.', '가방 안에 사전을 없어요.', '가방 안에 사전가 없어요.'],
        answer: 0,
        explain: '없어요 đi với 에 và 이/가. "사전" có patchim ㄴ → 사전이 없어요.'
      },
      {
        type: 'Từ chỉ vị trí',
        q: '"Đằng sau thư viện" tiếng Hàn là gì?',
        options: ['도서관 앞', '도서관 옆', '도서관 뒤', '도서관 안'],
        answer: 2,
        explain: '앞 = trước, 뒤 = sau, 옆 = bên cạnh, 안 = bên trong.'
      },
      {
        type: 'Sửa lỗi sai',
        q: 'Câu nào sau đây SAI?',
        options: ['교실에 책상이 있어요.', '여기는 도서관이에요.', '이것은 시계예요.', '방에서 침대가 있어요.'],
        answer: 3,
        explain: 'Với động từ tồn tại 있다 (có/ở), KHÔNG dùng 에서 mà phải dùng 에 → 방에 침대가 있어요.'
      },
      {
        type: 'Tiểu từ nối 와/과',
        q: 'Điền tiểu từ "và": "책상 위에 책(   ) 공책이 있어요."',
        options: ['와', '과', '를', '에'],
        answer: 1,
        explain: '"책" có patchim ㄱ → dùng 과 (không patchim mới dùng 와).'
      }
    ],
    reading: {
      kr: '여기는 제 방입니다. 방 안에 침대와 책상이 있습니다. 책상 위에 컴퓨터와 한국어 책이 있습니다. 하지만 텔레비전은 없습니다.',
      vi: 'Đây là phòng của tôi. Trong phòng có giường và bàn học. Trên bàn có máy tính và sách tiếng Hàn. Nhưng không có TV.',
      sentences: [
        { kr: '여기는 제 방입니다.', vi: 'Đây là phòng của tôi.' },
        { kr: '방 안에 침대와 책상이 있습니다.', vi: 'Trong phòng có giường và bàn học.' },
        { kr: '책상 위에 컴퓨터와 한국어 책이 있습니다.', vi: 'Trên bàn có máy tính và sách tiếng Hàn.' },
        { kr: '하지만 텔레비전은 없습니다.', vi: 'Nhưng không có TV.' }
      ],
      questions: [
        {
          q: '이 방에 무엇이 없습니까?',
          options: ['침대', '컴퓨터', '텔레비전', '한국어 책'],
          answer: 2,
          explain: '"하지만 텔레비전은 없습니다." = Nhưng không có TV.'
        },
        {
          q: '컴퓨터는 어디에 있습니까?',
          options: ['침대 위에', '책상 위에', '책상 아래에', '가방 안에'],
          answer: 1,
          explain: '"책상 위에 컴퓨터와 한국어 책이 있습니다."'
        },
        {
          q: '방 안에 침대와 무엇이 있습니까?',
          options: ['책상', '텔레비전', '칠판', '식당'],
          answer: 0,
          explain: '"방 안에 침대와 책상이 있습니다."'
        },
        {
          q: 'Tại sao dùng "침대와" (와) chứ không dùng "침대과"?',
          options: ['Vì 침대 không có patchim', 'Vì 침대 có patchim', 'Vì đứng ở cuối câu', 'Vì là đồ vật'],
          answer: 0,
          explain: 'Không patchim + 와 (침대와, 컴퓨터와); có patchim + 과 (책과).'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Trên bàn học có sách tiếng Hàn."',
          hint: '책상 위에 한국어 책이 있어요.',
          expected: ['책상 위에 한국어 책이 있어요.', '책상 위에 한국어 책이 있습니다.'],
          explain: '책상 위에 (trên bàn) + 한국어 책이 (sách tiếng Hàn) + 있어요 (có).'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Nhà vệ sinh ở đâu ạ?"',
          hint: '화장실이 어디에 있어요?',
          expected: ['화장실이 어디에 있어요?', '화장실은 어디에 있어요?', '화장실이 어디에 있습니까?'],
          explain: '화장실이 어디에 있어요?'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Trong cặp không có đồng hồ."',
          hint: '가방 안에 시계가 없어요.',
          expected: ['가방 안에 시계가 없어요.', '가방 안에 시계가 없습니다.'],
          explain: '가방 안에 (trong cặp) + 시계가 (đồng hồ, không patchim → 가) + 없어요.'
        },
        {
          tag: 'Sắp xếp câu',
          prompt: 'Sắp xếp thành câu đúng: [있어요 / 옆에 / 도서관이 / 학교]',
          hint: '학교 옆에 도서관이 있어요.',
          expected: ['학교 옆에 도서관이 있어요.', '학교 옆에 도서관이 있어요'],
          explain: '학교 옆에 (bên cạnh trường) + 도서관이 있어요 (có thư viện).'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa lỗi sai trong câu: "교실에서 칠판을 있어요."',
          hint: 'Đổi 에서 → 에, 을 → 이',
          expected: ['교실에 칠판이 있어요.', '교실에 칠판이 있어요'],
          explain: 'Với 있다 luôn dùng 에 + 이/가 ⇒ 교실에 칠판이 있어요.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu miêu tả trên bàn học hoặc trong phòng của bạn có gì và không có gì (dùng 에, 이/가 있어요/없어요).',
          keywords: ['위에', '있어요', '없어요'],
          sample: '여기는 제 방이에요. 책상 위에 컴퓨터와 책이 있어요. 하지만 텔레비전은 없어요.'
        },
        {
          prompt: 'Viết 2 câu chỉ vị trí đồ vật dùng ít nhất 2 từ vị trí (앞, 뒤, 옆, 안, 아래).',
          keywords: ['안에', '옆에'],
          sample: '가방 안에 한국어 책이 있어요. 책상 옆에 의자가 있어요.'
        }
      ]
    }
  },

  'k1-b7': {
    quiz: [
      {
        type: 'Số thuần Hàn',
        q: 'Khi đứng trước danh từ đơn vị (개, 병, 명...), 4 số 하나, 둘, 셋, 넷 rút gọn thành gì?',
        options: ['일, 이, 삼, 사', '한, 두, 세, 네', '하나, 두, 세, 네', '한, 둘, 셋, 네'],
        answer: 1,
        explain: 'Quy tắc bắt buộc: 하나→한, 둘→두, 셋→세, 넷→네 (và 스물→스무).'
      },
      {
        type: 'Đếm số lượng',
        q: 'Cách nói "Cho tôi 3 quả táo" ĐÚNG là:',
        options: ['사과 삼 개 주세요.', '사과 셋 개 주세요.', '사과 세 개 주세요.', '사과 세 병 주세요.'],
        answer: 2,
        explain: 'Đếm quả dùng đơn vị 개 + số thuần Hàn rút gọn → 사과 세 개 주세요.'
      },
      {
        type: 'Giá tiền (Hán-Hàn)',
        q: 'Giá tiền "15.000 won" đọc đúng bằng tiếng Hàn là gì?',
        options: ['일만 오천 원', '만 오천 원', '열다섯 천 원', '천 오백 원'],
        answer: 1,
        explain: 'Số 1 đứng trước 천/만 KHÔNG đọc 일 → 15.000 won = 만 오천 원 (không nói 일만).'
      },
      {
        type: 'Phân biệt 2 bảng số',
        q: 'Trường hợp nào sau đây dùng SỐ HÁN-HÀN (일, 이, 삼...)?',
        options: ['Đếm số quả táo (개)', 'Đếm số chai nước (병)', 'Nói giá tiền (원) và số điện thoại', 'Đếm số người (명)'],
        answer: 2,
        explain: 'Giá tiền (원), ngày tháng, phút, số điện thoại dùng số Hán-Hàn; đếm cái/chai/người/giờ dùng số thuần Hàn.'
      },
      {
        type: 'Đơn vị đếm',
        q: 'Để đếm "chai nước" (물) ta dùng danh từ đơn vị nào?',
        options: ['개', '병', '권', '마리'],
        answer: 1,
        explain: '병 = chai/lọ (물 두 병 = 2 chai nước); 권 = quyển sách; 마리 = con vật.'
      },
      {
        type: 'Hỏi giá tiền',
        q: 'Câu "Tổng cộng bao nhiêu tiền ạ?" tiếng Hàn là:',
        options: ['어디에 있어요?', '모두 얼마예요?', '몇 개 있어요?', '무엇을 주세요?'],
        answer: 1,
        explain: '모두 (tổng cộng/tất cả) + 얼마예요? (bao nhiêu tiền?).'
      },
      {
        type: 'Số thuần Hàn',
        q: 'Số "7" và "8" trong hệ thống số THUẦN HÀN là:',
        options: ['다섯 · 여섯', '일곱 · 여덟', '아홉 · 열', '칠 · 팔'],
        answer: 1,
        explain: '하나(1) 둘(2) 셋(3) 넷(4) 다섯(5) 여섯(6) 일곱(7) 여덟(8) 아홉(9) 열(10).'
      },
      {
        type: 'Từ vựng cửa hàng',
        q: 'Từ "딸기" và "수박" lần lượt là loại quả nào?',
        options: ['Táo – Cam', 'Dâu tây – Dưa hấu', 'Chuối – Nho', 'Lê – Đào'],
        answer: 1,
        explain: '딸기 = dâu tây; 수박 = dưa hấu; 사과 = táo; 오렌지 = cam.'
      },
      {
        type: 'Sửa lỗi sai',
        q: 'Câu nào sau đây SAI?',
        options: ['오렌지 주스 한 병 주세요.', '빵 다섯 개 주세요.', '사과 둘 개 주세요.', '모두 삼천 원이에요.'],
        answer: 2,
        explain: '"둘" trước 개 phải rút gọn thành "두" → 사과 두 개 주세요.'
      },
      {
        type: 'Giá tiền',
        q: '2.500 won đọc là gì?',
        options: ['이천 오백 원', '이백 오십 원', '두천 다섯백 원', '이만 오천 원'],
        answer: 0,
        explain: '2.000 (이천) + 500 (오백) = 이천 오백 원.'
      }
    ],
    reading: {
      kr: '손님: 어서 오세요? 사과하고 딸기가 있어요?\n주인: 네, 있어요. 사과가 아주 맛있어요.\n손님: 그럼 사과 세 개하고 물 두 병 주세요. 모두 얼마예요?\n주인: 모두 칠천 원이에요.',
      vi: 'Khách: Có táo và dâu tây không ạ? / Chủ: Có ạ, táo ngon lắm. / Khách: Vậy cho tôi 3 quả táo và 2 chai nước. Tổng cộng bao nhiêu ạ? / Chủ: Tổng 7.000 won ạ.',
      sentences: [
        { kr: '사과하고 딸기가 있어요?', vi: 'Có táo và dâu tây không ạ?' },
        { kr: '네, 있어요. 사과가 아주 맛있어요.', vi: 'Vâng, có ạ. Táo rất ngon.' },
        { kr: '그럼 사과 세 개하고 물 두 병 주세요. 모두 얼마예요?', vi: 'Vậy cho tôi 3 quả táo và 2 chai nước. Tổng cộng bao nhiêu tiền ạ?' },
        { kr: '모두 칠천 원이에요.', vi: 'Tổng cộng 7.000 won ạ.' }
      ],
      questions: [
        {
          q: '손님은 무엇을 샀습니까?',
          options: ['사과 두 개와 딸기', '사과 세 개와 물 두 병', '딸기 세 개와 주스', '물 세 병'],
          answer: 1,
          explain: '"사과 세 개하고 물 두 병 주세요."'
        },
        {
          q: '모두 얼마예요?',
          options: ['5.000 won', '6.000 won', '7.000 won (칠천 원)', '8.000 won'],
          answer: 2,
          explain: '"모두 칠천 원이에요." = 7.000 won.'
        },
        {
          q: 'Chủ quán khen loại quả nào rất ngon?',
          options: ['딸기 (Dâu tây)', '사과 (Táo)', '포도 (Nho)', '바나나 (Chuối)'],
          answer: 1,
          explain: '"사과가 아주 맛있어요." = Táo rất ngon.'
        },
        {
          q: 'Từ "하고" trong "사과 세 개하고 물 두 병" có nghĩa là gì?',
          options: ['Hoặc', 'Và', 'Nhưng', 'Ở tại'],
          answer: 1,
          explain: 'N1 + 하고 + N2 = N1 và N2 (dùng rất nhiều trong văn nói).'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Cho tôi 2 quả táo và 1 chai nước."',
          hint: '사과 두 개하고 물 한 병 주세요.',
          expected: ['사과 두 개하고 물 한 병 주세요.', '사과 두 개와 물 한 병 주세요.'],
          explain: '2 quả = 두 개, 1 chai = 한 병, 주세요 = hãy cho tôi.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tổng cộng bao nhiêu tiền ạ?"',
          hint: '모두 얼마예요?',
          expected: ['모두 얼마예요?', '다 얼마예요?'],
          explain: '모두 얼마예요?'
        },
        {
          tag: 'Viết giá tiền',
          prompt: 'Viết bằng chữ Hàn: "Tổng cộng 5.000 won ạ."',
          hint: '모두 오천 원이에요.',
          expected: ['모두 오천 원이에요.', '모두 오천원이에요.'],
          explain: '5.000 = 오천, won = 원.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Cho tôi 4 cái bánh mì (빵)."',
          hint: '빵 네 개 주세요.',
          expected: ['빵 네 개 주세요.', '빵 네 개 주세요'],
          explain: '넷 rút gọn thành 네 trước 개 → 빵 네 개 주세요.'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa lỗi sai: "오렌지 주스 하나 병 주세요."',
          hint: '하나 → 한',
          expected: ['오렌지 주스 한 병 주세요.', '오렌지 주스 한 병 주세요'],
          explain: '하나 đứng trước đơn vị 병 bắt buộc rút gọn thành 한.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2–3 câu hội thoại ngắn mua 2 món đồ ở cửa hàng kèm hỏi giá tiền (dùng 주세요, 얼마예요).',
          keywords: ['주세요', '얼마예요'],
          sample: '사과 세 개하고 오렌지 주스 한 병 주세요. 모두 얼마예요?'
        },
        {
          prompt: 'Viết 2 câu nói giá tiền của 2 món đồ bạn hay mua (dùng số Hán-Hàn + 원이에요).',
          keywords: ['원이에요'],
          sample: '커피는 사천 원이에요. 빵은 삼천 원이에요.'
        }
      ]
    }
  },

  'k1-b8': {
    quiz: [
      {
        type: 'Chia đuôi -아/어요',
        q: 'Động từ "보다" (xem) chia đuôi lịch sự -아/어요 đúng là:',
        options: ['보아요', '봐요', '보어요', '뵈요'],
        answer: 1,
        explain: 'Gốc 보 có nguyên âm ㅗ → + 아요 → rút gọn ㅗ+ㅏ thành ㅘ ⇒ 봐요.'
      },
      {
        type: 'Chia đuôi -아/어요',
        q: 'Động từ "마시다" (uống) chia đuôi -아/어요 đúng là:',
        options: ['마시어요', '마셔요', '마사요', '마시아요'],
        answer: 1,
        explain: 'Gốc 마시 có nguyên âm ㅣ → + 어요 → rút gọn ㅣ+ㅓ thành ㅕ ⇒ 마셔요.'
      },
      {
        type: 'Chia đuôi -아/어요',
        q: 'Động từ "배우다" (học) chia đuôi -아/어요 đúng là:',
        options: ['배우어요', '배워요', '배와요', '배어요'],
        answer: 1,
        explain: 'Gốc 배우 có nguyên âm ㅜ → + 어요 → rút gọn ㅜ+ㅓ thành ㅝ ⇒ 배워요.'
      },
      {
        type: 'Phân biệt 에 vs 에서',
        q: 'Chọn câu ĐÚNG: "Tôi học tiếng Hàn ở thư viện."',
        options: ['도서관에 한국어를 공부해요.', '도서관에서 한국어를 공부해요.', '도서관으로 한국어를 공부해요.', '도서관이 한국어를 공부해요.'],
        answer: 1,
        explain: '공부해요 là hành động diễn ra TẠI địa điểm → bắt buộc dùng 에서.'
      },
      {
        type: 'Phân biệt 에 vs 에서',
        q: 'Chọn tiểu từ đúng: "아침 8시에 학교(   ) 가요."',
        options: ['에서', '에', '을', '는'],
        answer: 1,
        explain: '가다/오다 chỉ hướng ĐÍCH ĐẾN → dùng 에 (학교에 가요).'
      },
      {
        type: 'Tiểu từ tân ngữ 을/를',
        q: 'Điền tiểu từ đúng: "친구를 만나고 밥(   ) 먹어요."',
        options: ['를', '을', '이', '에'],
        answer: 1,
        explain: '"밥" có patchim ㅂ → dùng 을 (밥을 먹어요).'
      },
      {
        type: 'Động từ -하다',
        q: 'Các động từ 공부하다, 일하다, 운동하다 khi chia đuôi -아/어요 biến thành:',
        options: ['공부하어요 / 일하어요', '공부해요 / 일해요 / 운동해요', '공부하요 / 일하요', '공부했요'],
        answer: 1,
        explain: 'Mọi động/tính từ đuôi -하다 đều chia thành -해요.'
      },
      {
        type: 'Chia đuôi -아/어요',
        q: 'Động từ "읽다" (đọc) chia đuôi -아/어요 đúng là:',
        options: ['읽아요', '읽어요', '읽해요', '일어요'],
        answer: 1,
        explain: 'Gốc 읽 có nguyên âm ㅣ (không phải ㅏ/ㅗ) → + 어요 ⇒ 읽어요 (đọc nối [일거요]).'
      },
      {
        type: 'Sửa lỗi sai',
        q: 'Câu nào sau đây SAI ngữ pháp?',
        options: ['카페에서 커피를 마셔요.', '집에서 책을 읽어요.', '회사에 열심히 일해요.', '학교에 가요.'],
        answer: 2,
        explain: '일해요 (làm việc) là hành động tại công ty → phải dùng 회사에서 열심히 일해요!'
      },
      {
        type: 'Từ vựng Buổi 8',
        q: 'Từ "일어나다" và "만나다" có nghĩa lần lượt là:',
        options: ['Thức dậy – Gặp gỡ', 'Đi ngủ – Mua sắm', 'Tập thể dục – Làm việc', 'Đọc sách – Uống'],
        answer: 0,
        explain: '일어나다 = thức dậy (chia: 일어나요); 만나다 = gặp gỡ (chia: 만나요).'
      }
    ],
    reading: {
      kr: '저는 매일 아침 7시에 일어나요. 집에서 밥을 먹고 8시에 회사에 가요. 회사에서 열심히 일해요. 저녁에는 학원에서 한국어를 공부해요.',
      vi: 'Mỗi sáng tôi dậy lúc 7 giờ. Ăn cơm ở nhà rồi 8 giờ đi làm. Tôi làm việc chăm chỉ ở công ty. Buổi tối tôi học tiếng Hàn ở trung tâm.',
      sentences: [
        { kr: '저는 매일 아침 7시에 일어나요.', vi: 'Mỗi sáng tôi thức dậy lúc 7 giờ.' },
        { kr: '집에서 밥을 먹고 8시에 회사에 가요.', vi: 'Tôi ăn cơm ở nhà rồi 8 giờ đi đến công ty.' },
        { kr: '회사에서 열심히 일해요.', vi: 'Tôi làm việc chăm chỉ ở công ty.' },
        { kr: '저녁에는 학원에서 한국어를 공부해요.', vi: 'Buổi tối tôi học tiếng Hàn ở trung tâm.' }
      ],
      questions: [
        {
          q: '이 사람은 저녁에 어디에서 한국어를 공부해요?',
          options: ['집에서', '회사에서', '학원에서', '카페에서'],
          answer: 2,
          explain: '"저녁에는 학원에서 한국어를 공부해요."'
        },
        {
          q: '이 사람은 아침 몇 시에 일어나요?',
          options: ['6시', '7시', '8시', '9시'],
          answer: 1,
          explain: '"매일 아침 7시에 일어나요." = 7 giờ sáng.'
        },
        {
          q: 'Tại sao cùng chữ "회사" nhưng câu 2 dùng "회사에" còn câu 3 dùng "회사에서"?',
          options: ['Câu 2 đi với 가요 (đích đến → 에), câu 3 đi với 일해요 (hành động tại chỗ → 에서)', 'Hai cách dùng giống hệt nhau', 'Do câu 2 là buổi sáng', 'Do câu 3 có 열심히'],
          answer: 0,
          explain: '가다 dùng 에 (đến công ty); 일하다 dùng 에서 (làm việc tại công ty).'
        },
        {
          q: '이 사람은 집에서 무엇을 해요?',
          options: ['밥을 먹어요', '한국어를 공부해요', '영화를 봐요', '운동해요'],
          answer: 0,
          explain: '"집에서 밥을 먹고" = ăn cơm ở nhà.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tôi uống cà phê ở quán cà phê."',
          hint: '카페에서 커피를 마셔요.',
          expected: ['카페에서 커피를 마셔요.', '저는 카페에서 커피를 마셔요.'],
          explain: '카페에서 (tại quán cà phê) + 커피를 (cà phê) + 마셔요 (uống).'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tôi học tiếng Hàn ở thư viện."',
          hint: '도서관에서 한국어를 공부해요.',
          expected: ['도서관에서 한국어를 공부해요.', '저는 도서관에서 한국어를 공부해요.'],
          explain: '도서관에서 + 한국어를 + 공부해요.'
        },
        {
          tag: 'Chia đuôi -아/어요',
          prompt: 'Chia 3 động từ sau sang đuôi -아/어요 (cách nhau bằng dấu cách): 보다, 마시다, 배우다',
          hint: '봐요 마셔요 배워요',
          expected: ['봐요 마셔요 배워요'],
          explain: '보다→봐요, 마시다→마셔요, 배우다→배워요.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tôi đi đến trường lúc 8 giờ sáng." (viết 8시에)',
          hint: '아침 8시에 학교에 가요.',
          expected: ['아침 8시에 학교에 가요.', '저는 아침 8시에 학교에 가요.'],
          explain: 'Thời gian + 에 (8시에), đích đến + 에 (학교에 가요).'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa 2 lỗi trong câu: "식당에 밥를 먹어요."',
          hint: '식당에서 / 밥을',
          expected: ['식당에서 밥을 먹어요.', '식당에서 밥을 먹어요'],
          explain: 'Ăn tại quán → 식당에서; 밥 có patchim → 밥을.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu kể hoạt động sáng / chiều / tối của bạn dùng đuôi -아/어요 và tiểu từ 에 / 에서.',
          keywords: ['에서', '어요'],
          sample: '아침에 집에서 밥을 먹어요. 오후에 회사에서 일해요. 저녁에 공원에서 운동해요.'
        },
        {
          prompt: 'Viết 2 câu kể hôm nay bạn gặp ai và làm gì ở đâu (dùng 만나요, 에서).',
          keywords: ['친구를', '에서'],
          sample: '오늘 카페에서 친구를 만나요. 같이 커피를 마셔요.'
        }
      ]
    }
  },

  'k1-b9': {
    quiz: [
      {
        type: 'Bẫy đơn vị 인분',
        q: 'Gọi "2 phần thịt nướng Bulgogi" (불고기) nói ĐÚNG là:',
        options: ['불고기 두 인분 주세요.', '불고기 이인분 주세요.', '불고기 이 그릇 주세요.', '불고기 두 잔 주세요.'],
        answer: 1,
        explain: 'Đơn vị 인분 (phần ăn) BẮT BUỘC đi với SỐ HÁN-HÀN: 일인분, 이인분, 삼인분!'
      },
      {
        type: 'Đơn vị đồ uống',
        q: 'Gọi "1 ly Americano đá" dùng đơn vị nào và số nào?',
        options: ['일 잔', '한 잔', '한 그릇', '하나 잔'],
        answer: 1,
        explain: '잔 (ly/cốc) dùng số thuần Hàn rút gọn → 한 잔.'
      },
      {
        type: 'Đơn vị món ăn',
        q: 'Để đếm bát/tô (cơm trộn 비빔밥, mì lạnh 냉면, cơm trắng 공깃밥) dùng đơn vị nào?',
        options: ['병', '잔', '그릇', '권'],
        answer: 2,
        explain: '그릇 = bát/tô (비빔밥 두 그릇 = 2 tô cơm trộn).'
      },
      {
        type: 'Phát âm 맛있다',
        q: 'Cách phát âm chuẩn của "맛있어요" (ngon) là gì?',
        options: ['[맛있어요]', '[마시써요]', '[마디써요]', '[마싣어요]'],
        answer: 1,
        explain: '맛있어요 đọc nối âm phổ biến là [마시써요] (còn 맛없다 đọc là [마덥따]).'
      },
      {
        type: 'Từ vựng vị giác',
        q: 'Cặp tính từ "짜다" và "싱겁다" có nghĩa là:',
        options: ['Cay – Ngọt', 'Mặn – Nhạt', 'Ngon – Dở', 'Nóng – Lạnh'],
        answer: 1,
        explain: '짜다 = mặn; 싱겁다 = nhạt; 맵다 = cay; 달다 = ngọt.'
      },
      {
        type: 'Bất quy tắc ㅂ',
        q: 'Tính từ "맵다" (cay) khi chia đuôi -아/어요 biến thành:',
        options: ['맵어요', '매워요', '매와요', '맵아요'],
        answer: 1,
        explain: 'Bất quy tắc ㅂ: ㅂ rụng biến thành 우 + 어요 → 매워요!'
      },
      {
        type: 'Văn hoá nhà hàng',
        q: 'Khi muốn gọi nhân viên phục vụ ở nhà hàng Hàn Quốc, nên nói thế nào cho lịch sự?',
        options: ['야!', '저기요! / 여기요!', '빨리 오세요!', '안녕!'],
        answer: 1,
        explain: 'Ở Hàn Quốc, gọi nhân viên rất lịch sự và tự nhiên bằng "저기요!" hoặc "여기요!".'
      },
      {
        type: 'Ngữ pháp -지만',
        q: 'Điền liên từ đúng: "김치찌개가 조금 맵(   ) 맛있어요." (Canh kimchi hơi cay NHƯNG ngon)',
        options: ['고', '지만', '아서', '니까'],
        answer: 1,
        explain: '-지만 gắn trực tiếp sau gốc động/tính từ để nối 2 vế tương phản (nhưng).'
      },
      {
        type: 'Đếm người',
        q: 'Khi hỏi "Có mấy người ạ?" hoặc nói "3 người", dùng đơn vị nào?',
        options: ['세 개', '세 명 (lịch sự: 세 분)', '삼 명', '셋 명'],
        answer: 1,
        explain: 'Đếm người dùng 명 (kính ngữ: 분) + số thuần Hàn rút gọn → 세 명 / 세 분.'
      },
      {
        type: 'Sửa lỗi sai',
        q: 'Câu gọi món nào sau đây SAI?',
        options: ['비빔밥 한 그릇 주세요.', '콜라 두 병 주세요.', '불고기 삼인분 주세요.', '아이스 아메리카노 이 잔 주세요.'],
        answer: 3,
        explain: '잔 đi với số THUẦN HÀN (두 잔), không dùng số Hán-Hàn (이 잔 ✗)!'
      }
    ],
    reading: {
      kr: '오늘 점심에 친구와 같이 한국 식당에 갔어요. 우리는 비빔밥 두 그릇하고 콜라 두 병을 시켰어요. 비빔밥이 정말 맛있었어요.',
      vi: 'Trưa nay tôi cùng bạn đến nhà hàng Hàn Quốc. Chúng tôi gọi 2 tô cơm trộn và 2 chai Coca. Cơm trộn thật sự rất ngon.',
      sentences: [
        { kr: '오늘 점심에 친구와 같이 한국 식당에 갔어요.', vi: 'Trưa nay tôi cùng bạn đã đến nhà hàng Hàn Quốc.' },
        { kr: '우리는 비빔밥 두 그릇하고 콜라 두 병을 시켰어요.', vi: 'Chúng tôi đã gọi 2 tô cơm trộn và 2 chai Coca.' },
        { kr: '비빔밥이 정말 맛있었어요.', vi: 'Cơm trộn thật sự đã rất ngon.' }
      ],
      questions: [
        {
          q: '두 사람은 식당에서 무엇을 시켰어요?',
          options: ['김치찌개와 물', '비빔밥 두 그릇과 콜라 두 병', '불고기 이인분', '냉면 한 그릇'],
          answer: 1,
          explain: '"비빔밥 두 그릇하고 콜라 두 병을 시켰어요."'
        },
        {
          q: '두 사람은 언제 한국 식당에 갔어요?',
          options: ['오늘 아침', '오늘 점심', '오늘 저녁', '어제 저녁'],
          answer: 1,
          explain: '"오늘 점심에" = trưa hôm nay.'
        },
        {
          q: 'Động từ "시켰어요" (gốc: 시키다) trong ngữ cảnh nhà hàng nghĩa là gì?',
          options: ['Nấu ăn', 'Gọi món / Đặt món', 'Thanh toán', 'Rửa bát'],
          answer: 1,
          explain: '음식을 시키다 = gọi món ăn (đồng nghĩa với 주문하다).'
        },
        {
          q: 'Vị của món 비빔밥 thế nào?',
          options: ['Rất cay', 'Rất mặn', 'Thật sự rất ngon', 'Hơi nhạt'],
          answer: 2,
          explain: '"비빔밥이 정말 맛있었어요."'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Cho tôi 2 ly Americano đá."',
          hint: '아이스 아메리카노 두 잔 주세요.',
          expected: ['아이스 아메리카노 두 잔 주세요.', '아이스 아메리카노 두 잔 주세요'],
          explain: '2 ly = 두 잔 (số thuần Hàn rút gọn).'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Cho tôi 2 phần Bulgogi và 2 bát cơm trắng (공깃밥)."',
          hint: '불고기 이인분하고 공깃밥 두 그릇 주세요.',
          expected: ['불고기 이인분하고 공깃밥 두 그릇 주세요.', '불고기 이인분과 공깃밥 두 그릇 주세요.'],
          explain: '인분 dùng Hán-Hàn (이인분), 그릇 dùng thuần Hàn (두 그릇).'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Canh kimchi hơi cay nhưng ngon."',
          hint: '김치찌개가 조금 맵지만 맛있어요.',
          expected: ['김치찌개가 조금 맵지만 맛있어요.', '김치찌개는 조금 맵지만 맛있어요.'],
          explain: '조금 = hơi/một chút; 맵지만 = cay nhưng.'
        },
        {
          tag: 'Đếm số lượng',
          prompt: 'Dịch: "Cho tôi 1 tô mì lạnh (냉면) và 3 chai nước."',
          hint: '냉면 한 그릇하고 물 세 병 주세요.',
          expected: ['냉면 한 그릇하고 물 세 병 주세요.', '냉면 한 그릇과 물 세 병 주세요.'],
          explain: '한 그릇 (1 tô), 세 병 (3 chai).'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa lỗi trong câu: "삼겹살 두 인분하고 콜라 이 병 주세요."',
          hint: '이인분 / 두 병',
          expected: ['삼겹살 이인분하고 콜라 두 병 주세요.', '삼겹살 이인분하고 콜라 두 병 주세요'],
          explain: '인분 dùng Hán-Hàn (이인분), 병 dùng thuần Hàn (두 병).'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2 câu gọi món Hàn bạn thích nhất (có số lượng + đơn vị) và nhận xét hương vị của nó.',
          keywords: ['주세요', '맛있어요'],
          sample: '저기요, 떡볶이 일인분하고 김밥 한 줄 주세요. 조금 맵지만 아주 맛있어요.'
        },
        {
          prompt: 'Viết 2 câu kể về bữa trưa gần nhất bạn đi ăn cùng bạn bè.',
          keywords: ['식당', '먹었어요'],
          sample: '오늘 점심에 친구와 같이 식당에서 비빔밥을 먹었어요. 정말 맛있었어요.'
        }
      ]
    }
  },

  'k1-b10': {
    quiz: [
      {
        type: 'Ngoại lệ tháng',
        q: 'Hai tháng nào trong tiếng Hàn có cách đọc ngoại lệ BẮT BUỘC nhớ?',
        options: ['1월 và 2월', '6월 [유월] và 10월 [시월]', '3월 và 4월', '11월 và 12월'],
        answer: 1,
        explain: '6월 đọc [유월] (không đọc 육월), 10월 đọc [시월] (không đọc 십월)!'
      },
      {
        type: 'Bẫy tiểu từ 에',
        q: 'Từ chỉ thời gian nào sau đây KHÔNG BAO GIỜ gắn tiểu từ 에?',
        options: ['토요일 (thứ Bảy)', '5월 5일 (ngày 5/5)', '오늘 / 내일 / 어제 / 지금', '저녁 (buổi tối)'],
        answer: 2,
        explain: 'Các từ thời gian tương đối 어제, 오늘, 내일, 모레, 지금, 언제 tuyệt đối KHÔNG gắn 에!'
      },
      {
        type: 'Thì tương lai',
        q: 'Động từ "먹다" (ăn) chia thì tương lai -(으)ㄹ 거예요 đúng là:',
        options: ['먹ㄹ 거예요', '먹을 거예요', '먹는 거예요', '먹었어요'],
        answer: 1,
        explain: '"먹다" có patchim ㄱ → gắn 을 거예요 ⇒ 먹을 거예요 (đọc căng [머글 꺼예요]).'
      },
      {
        type: 'Thì tương lai (patchim ㄹ)',
        q: 'Động từ "만들다" (làm/chế biến) có patchim ㄹ — chia thì tương lai đúng là:',
        options: ['만들을 거예요', '만들 거예요', '만드을 거예요', '만들어요'],
        answer: 1,
        explain: 'Gốc đã có sẵn patchim ㄹ thì chỉ thêm 거예요 (không thêm 을) ⇒ 만들 거예요!'
      },
      {
        type: 'Thứ trong tuần',
        q: 'Thứ Tư và Thứ Năm trong tiếng Hàn lần lượt là:',
        options: ['월요일 · 화요일', '수요일 · 목요일', '금요일 · 토요일', '화요일 · 수요일'],
        answer: 1,
        explain: '월(T2) 화(T3) 수(T4) 목(T5) 금(T6) 토(T7) 일(CN).'
      },
      {
        type: 'Nói ngày tháng',
        q: 'Ngày "15 tháng 6" đọc và viết đúng là:',
        options: ['육월 십오일', '유월 십오일 (6월 15일)', '여섯월 열다섯일', '유월 열다섯일'],
        answer: 1,
        explain: 'Ngày tháng dùng số Hán-Hàn và nhớ ngoại lệ 6월 = 유월 → 유월 십오일.'
      },
      {
        type: 'Sửa lỗi sai TOPIK',
        q: 'Câu nào sau đây SAI ngữ pháp?',
        options: ['토요일에 영화를 볼 거예요.', '내일 친구를 만날 거예요.', '오늘에 도서관에 갈 거예요.', '5월 1일에 여행을 갈 거예요.'],
        answer: 2,
        explain: '오늘 không bao giờ đi với 에! Đúng phải là: 오늘 도서관에 갈 거예요.'
      },
      {
        type: 'Thì tương lai',
        q: 'Động từ "쉬다" (nghỉ ngơi) chia thì tương lai là:',
        options: ['쉬을 거예요', '쉴 거예요', '쉬할 거예요', '쉬었어요'],
        answer: 1,
        explain: '"쉬" không có patchim → gắn ㄹ 거예요 ⇒ 쉴 거예요.'
      },
      {
        type: 'Hỏi ngày / thứ',
        q: 'Hỏi "Hôm nay là thứ mấy?" tiếng Hàn là:',
        options: ['오늘이 몇 월 며칠이에요?', '오늘이 무슨 요일이에요?', '오늘 몇 시예요?', '언제예요?'],
        answer: 1,
        explain: '무슨 요일이에요? = Thứ mấy?; 몇 월 며칠이에요? = Ngày mấy tháng mấy?'
      },
      {
        type: 'Phát âm -(으)ㄹ 거예요',
        q: 'Cụm "갈 거예요" (sẽ đi) người Hàn thường phát âm căng là:',
        options: ['[갈 거예요]', '[갈 꺼예요]', '[가 거예요]', '[간 꺼예요]'],
        answer: 1,
        explain: 'Sau định ngữ -(으)ㄹ, chữ 거 thường căng hoá thành [꺼] → [갈 꺼예요].'
      },
      {
        type: 'Trợ từ N + 도 (Slide Vườn Ươm)',
        q: 'Chọn câu ĐÚNG khi nói "Tôi học vào Thứ Ba. Thứ Sáu cũng học":',
        options: ['금요일를도 배워요.', '금요일에도 배워요.', '금요일은도 배워요.', '금요일이도 배워요.'],
        answer: 1,
        explain: '도 thay thế 은/는, 이/가, 을/를 nhưng DÙNG CÙNG ĐƯỢC với 에, 에서 → 에도 (vào thứ Sáu cũng...).'
      },
      {
        type: 'Trợ từ N + 만 (Slide Vườn Ươm)',
        q: 'Câu "저만 고기를 먹어요." khác với "저는 고기만 먹어요." ở điểm nào?',
        options: [
          '"저만..." = Chỉ mình tôi ăn thịt; "고기만..." = Tôi chỉ ăn mỗi thịt',
          'Hai câu hoàn toàn giống nghĩa nhau',
          '"저만..." sai ngữ pháp vì thiếu 는',
          '"고기만..." nghĩa là tôi không ăn thịt'
        ],
        answer: 0,
        explain: '만 gắn sau danh từ nào thì giới hạn danh từ đó: 저만 (chỉ mình tôi) vs 고기만 (chỉ mỗi thịt).'
      },
      {
        type: 'Trợ từ N + 에만 (Slide Vườn Ươm)',
        q: 'Hoàn thành câu "Bạn tôi chỉ dọn dẹp vào Chủ nhật": 제 친구는 일요일____ 청소해요.',
        options: ['에', '에만', '을만', '는만'],
        answer: 1,
        explain: '만 kết hợp trực tiếp sau 에 thành 에만 (chỉ vào...).'
      },
      {
        type: 'Từ vựng hoạt động cuối tuần (Slide)',
        q: 'Cặp từ nào sau đây có nghĩa là "đi dạo" và "leo núi"?',
        options: ['청소하다 · 빨래하다', '산책하다 · 등산하다', '쇼핑하다 · 사진을 찍다', '노래방에 가다 · 약속이 있다'],
        answer: 1,
        explain: '산책하다 = đi dạo, 등산하다 = leo núi (Slide 11 Vườn Ươm Buổi 10).'
      }
    ],
    reading: {
      kr: '이번 주 금요일은 제 생일이에요. 그래서 토요일에 친구들과 같이 식당에서 저녁을 먹을 거예요. 일요일에는 집에서 푹 쉴 거예요.',
      vi: 'Thứ Sáu tuần này là sinh nhật tôi. Vì vậy thứ Bảy tôi sẽ ăn tối cùng bạn bè ở nhà hàng. Chủ nhật tôi sẽ nghỉ ngơi thoải mái ở nhà.',
      sentences: [
        { kr: '이번 주 금요일은 제 생일이에요.', vi: 'Thứ Sáu tuần này là sinh nhật của tôi.' },
        { kr: '그래서 토요일에 친구들과 같이 식당에서 저녁을 먹을 거예요.', vi: 'Vì vậy thứ Bảy tôi sẽ ăn tối cùng bạn bè ở nhà hàng.' },
        { kr: '일요일에는 집에서 푹 쉴 거예요.', vi: 'Vào Chủ nhật tôi sẽ nghỉ ngơi thoải mái ở nhà.' }
      ],
      questions: [
        {
          q: '이 사람은 토요일에 무엇을 할 거예요?',
          options: ['집에서 푹 쉴 거예요.', '친구들과 식당에서 저녁을 먹을 거예요.', '학교에서 시험을 볼 거예요.', '여행을 갈 거예요.'],
          answer: 1,
          explain: '"토요일에 친구들과 같이 식당에서 저녁을 먹을 거예요."'
        },
        {
          q: '이 사람의 생일은 무슨 요일이에요?',
          options: ['금요일 (Thứ Sáu)', '토요일 (Thứ Bảy)', '일요일 (Chủ nhật)', '월요일 (Thứ Hai)'],
          answer: 0,
          explain: '"이번 주 금요일은 제 생일이에요."'
        },
        {
          q: '이 사람은 일요일에 어디에 있을 거예요?',
          options: ['식당', '학교', '집', '카페'],
          answer: 2,
          explain: '"일요일에는 집에서 푹 쉴 거예요."'
        },
        {
          q: 'Từ "그래서" ở đầu câu 2 có nghĩa là gì?',
          options: ['Nhưng mà', 'Vì vậy / Cho nên', 'Và', 'Tuy nhiên'],
          answer: 1,
          explain: '그래서 = vì vậy, cho nên.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Ngày mai tôi sẽ học tiếng Hàn ở thư viện."',
          hint: '내일 도서관에서 한국어를 공부할 거예요.',
          expected: ['내일 도서관에서 한국어를 공부할 거예요.', '저는 내일 도서관에서 한국어를 공부할 거예요.'],
          explain: '내일 KHÔNG dùng 에; 공부하다 → 공부할 거예요.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Thứ Bảy tôi sẽ xem phim cùng bạn."',
          hint: '토요일에 친구와 영화를 볼 거예요.',
          expected: ['토요일에 친구와 영화를 볼 거예요.', '토요일에 친구하고 영화를 볼 거예요.', '토요일에 친구와 같이 영화를 볼 거예요.'],
          explain: '토요일 + 에; 보다 → 볼 거예요.'
        },
        {
          tag: 'Chia thì tương lai',
          prompt: 'Chia 3 động từ sau sang thì tương lai -(으)ㄹ 거예요: 가다, 먹다, 만들다',
          hint: '갈 거예요 / 먹을 거예요 / 만들 거예요',
          expected: ['갈 거예요 먹을 거예요 만들 거예요'],
          explain: '가다→갈 거예요, 먹다→먹을 거예요, 만들다(patchim ㄹ)→만들 거예요.'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa lỗi trong câu: "오늘에 집에서 푹 쉬을 거예요."',
          hint: 'Bỏ 에 sau 오늘; 쉬다 → 쉴 거예요',
          expected: ['오늘 집에서 푹 쉴 거예요.', '오늘 집에서 푹 쉴 거예요'],
          explain: '오늘 không đi với 에; 쉬 không patchim → 쉴 거예요.'
        },
        {
          tag: 'Hỏi ngày sinh nhật',
          prompt: 'Dịch: "Sinh nhật của bạn là ngày mấy tháng mấy?"',
          hint: '생일이 몇 월 며칠이에요?',
          expected: ['생일이 몇 월 며칠이에요?', '생일은 몇 월 며칠이에요?'],
          explain: '몇 월 며칠이에요? = Ngày mấy tháng mấy?'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu kể kế hoạch cuối tuần này của bạn (dùng 토요일에, 일요일에 và -(으)ㄹ 거예요).',
          keywords: ['토요일에', '거예요'],
          sample: '토요일에 친구와 같이 카페에 갈 거예요. 저녁에 맛있는 음식을 먹을 거예요. 일요일에는 집에서 쉴 거예요.'
        },
        {
          prompt: 'Viết 2 câu nói ngày sinh nhật của bạn và dự định ngày hôm đó.',
          keywords: ['생일', '거예요'],
          sample: '제 생일은 6월 15일이에요. 생일에 가족들과 같이 저녁을 먹을 거예요.'
        }
      ]
    }
  },

  // Buổi 11 – Buổi 20 (Seoul 1B — Rich curated sets for every upcoming session)
  'k1-b11': {
    quiz: [
      {
        type: 'Thì quá khứ -았/었어요',
        q: 'Động từ "가다" (đi) và "오다" (đến) chia thì quá khứ đúng là:',
        options: ['가았어요 · 오았어요', '갔어요 · 왔어요', '가었어요 · 오었어요', '갔아요 · 왔아요'],
        answer: 1,
        explain: '가+았어요 → 갔어요; 오+았어요 → 왔어요.'
      },
      {
        type: 'Thì quá khứ',
        q: 'Động từ "공부하다" chia thì quá khứ lịch sự là:',
        options: ['공부하었어요', '공부했어요', '공부하였요', '공부했아요'],
        answer: 1,
        explain: 'Mọi động từ -하다 chia quá khứ thành -했어요.'
      },
      {
        type: 'Giờ & Phút',
        q: 'Cách nói "8 giờ 30 phút" (kết hợp Thuần Hàn cho giờ + Hán-Hàn cho phút) ĐÚNG là:',
        options: ['팔 시 삼십 분', '여덟 시 삼십 분', '여덟 시 서른 분', '팔 시 반'],
        answer: 1,
        explain: 'Giờ (시) dùng số thuần Hàn (여덟 시), phút (분) dùng số Hán-Hàn (삼십 분 hoặc 반).'
      },
      {
        type: 'Tiểu từ 부터 ~ 까지',
        q: 'Điền cặp tiểu từ thời gian: "오전 9시(   ) 오후 6시(   ) 일해요." (Từ 9h sáng đến 6h chiều)',
        options: ['에서 / 까지', '부터 / 까지', '에 / 부터', '까지 / 부터'],
        answer: 1,
        explain: 'Mốc thời gian dùng 부터 (từ) ~ 까지 (đến); địa điểm thường dùng 에서 ~ 까지.'
      },
      {
        type: 'Thì quá khứ',
        q: 'Động từ "마시다" (uống) chia quá khứ là:',
        options: ['마시었어요', '마셨어요', '마샀어요', '마시았어요'],
        answer: 1,
        explain: '마시 + 었어요 → rút gọn ㅣ+ㅓ thành ㅕ ⇒ 마셨어요.'
      },
      {
        type: 'Từ vựng thời gian',
        q: '"어제 밤" và "지난주" có nghĩa là:',
        options: ['Tối qua – Tuần trước', 'Tối nay – Tuần này', 'Tối mai – Tuần sau', 'Sáng qua – Tháng trước'],
        answer: 0,
        explain: '어제 밤 = tối hôm qua; 지난주 = tuần trước.'
      }
    ],
    reading: {
      kr: '어제 저는 오전 아홉 시부터 오후 다섯 시까지 회사에서 일했어요. 퇴근 후에 친구를 만나서 같이 저녁을 먹었어요. 밤 열한 시에 잤어요.',
      vi: 'Hôm qua tôi đã làm việc ở công ty từ 9 giờ sáng đến 5 giờ chiều. Sau khi tan làm tôi gặp bạn và cùng ăn tối. 11 giờ đêm tôi đi ngủ.',
      sentences: [
        { kr: '어제 저는 오전 아홉 시부터 오후 다섯 시까지 회사에서 일했어요.', vi: 'Hôm qua tôi làm việc ở công ty từ 9 giờ sáng đến 5 giờ chiều.' },
        { kr: '퇴근 후에 친구를 만나서 같이 저녁을 먹었어요.', vi: 'Sau khi tan làm tôi gặp bạn và cùng ăn tối.' },
        { kr: '밤 열한 시에 잤어요.', vi: 'Tôi đã đi ngủ lúc 11 giờ đêm.' }
      ],
      questions: [
        {
          q: '이 사람은 어제 몇 시까지 일했어요?',
          options: ['오후 4시', '오후 5시', '오후 6시', '밤 11시'],
          answer: 1,
          explain: '"오후 다섯 시까지 회사에서 일했어요." = đến 5 giờ chiều.'
        },
        {
          q: '이 사람은 퇴근 후에 무엇을 했어요?',
          options: ['집에서 잤어요', '친구를 만나서 저녁을 먹었어요', '학교에 갔어요', '운동했어요'],
          answer: 1,
          explain: '"친구를 만나서 같이 저녁을 먹었어요."'
        },
        {
          q: 'Động từ gốc của "잤어요" là gì?',
          options: ['자다 (ngủ)', '잡다 (bắt)', '잘하다 (làm giỏi)', '작다 (nhỏ)'],
          answer: 0,
          explain: '자다 + 았어요 → 잤어요.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Hôm qua tôi đã xem phim ở nhà."',
          hint: '어제 집에서 영화를 봤어요.',
          expected: ['어제 집에서 영화를 봤어요.', '저는 어제 집에서 영화를 봤어요.'],
          explain: '보다 → 봤어요; 어제 không dùng 에.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tôi học tiếng Hàn từ 7 giờ đến 9 giờ." (viết 7시부터 9시까지)',
          hint: '7시부터 9시까지 한국어를 공부해요.',
          expected: ['7시부터 9시까지 한국어를 공부해요.', '일곱 시부터 아홉 시까지 한국어를 공부해요.'],
          explain: 'Dùng cặp 부터 ~ 까지 cho mốc thời gian.'
        },
        {
          tag: 'Chia quá khứ',
          prompt: 'Chia 3 động từ sang quá khứ: 먹다, 마시다, 공부하다',
          hint: '먹었어요 마셨어요 공부했어요',
          expected: ['먹었어요 마셨어요 공부했어요'],
          explain: '먹었어요, 마셨어요, 공부했어요.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu kể lại hôm qua bạn đã làm gì (dùng thì quá khứ -았/었어요 và giờ giấc).',
          keywords: ['어제', '었어요'],
          sample: '어제 아침 8시에 일어났어요. 회사에서 일하고 저녁에 한국어를 공부했어요.'
        }
      ]
    }
  },

  'k1-b12': {
    quiz: [
      {
        type: 'Bất quy tắc ㅂ (Thời tiết)',
        q: 'Hai tính từ "덥다" (nóng) và "춥다" (lạnh) chia đuôi -아/어요 đúng là:',
        options: ['덥어요 · 춥어요', '더워요 · 추워요', '더와요 · 추와요', '덥아요 · 춥아요'],
        answer: 1,
        explain: 'Bất quy tắc ㅂ: 덥다→더워요, 춥다→추워요.'
      },
      {
        type: 'Ngữ pháp rủ rê -(으)ㄹ까요?',
        q: 'Rủ bạn "Chiều nay chúng ta cùng uống cà phê nhé?" nói là:',
        options: ['오늘 오후에 같이 커피를 마실까요?', '오늘 오후에 같이 커피를 마셨어요?', '오늘 오후에 같이 커피를 마세요.', '오늘 오후에 커피를 마시지만?'],
        answer: 0,
        explain: 'V + -(으)ㄹ까요? = Chúng ta cùng làm V nhé?'
      },
      {
        type: 'Từ vựng 4 mùa',
        q: '4 mùa Xuân – Hạ – Thu – Đông trong tiếng Hàn là:',
        options: ['봄 · 여름 · 가을 · 겨울', '여름 · 봄 · 겨울 · 가을', '가을 · 겨울 · 봄 · 여름', '봄 · 가을 · 여름 · 겨울'],
        answer: 0,
        explain: '봄(Xuân) · 여름(Hạ) · 가을(Thu) · 겨울(Đông).'
      },
      {
        type: 'Thời tiết',
        q: '"Trời mưa" và "Trời có tuyết rơi" nói đúng là:',
        options: ['비가 와요 · 눈이 와요', '비가 가요 · 눈이 가요', '바람이 먹어요', '날씨가 봐요'],
        answer: 0,
        explain: 'Mưa/tuyết rơi dùng động từ 오다 → 비가 와요, 눈이 와요.'
      },
      {
        type: 'Ngữ pháp rủ rê',
        q: 'Khi bạn rủ "같이 영화를 볼까요?", cách đồng ý lịch sự tự nhiên là:',
        options: ['네, 좋아요. 같이 봐요!', '아니요, 봤어요.', '네, 볼까요.', '네, 추워요.'],
        answer: 0,
        explain: 'Đồng ý lời rủ rê: "네, 좋아요. 같이 ~아/어요!"'
      },
      {
        type: 'Từ vựng thời tiết',
        q: '"따뜻하다" và "시원하다" có nghĩa là:',
        options: ['Ấm áp – Mát mẻ', 'Nóng bức – Lạnh giá', 'U ám – Trong xanh', 'Gió to – Mưa to'],
        answer: 0,
        explain: '따뜻하다 (ấm áp — mùa xuân), 시원하다 (mát mẻ — mùa thu).'
      }
    ],
    reading: {
      kr: '한국은 사계절이 있어요. 봄에는 따뜻하고 꽃이 많이 펴요. 여름에는 덥고 비가 자주 와요. 가을은 시원해서 여행하기 좋아요. 이번 주말에 같이 단풍을 보러 갈까요?',
      vi: 'Hàn Quốc có 4 mùa. Mùa xuân ấm áp và hoa nở nhiều. Mùa hè nóng và hay mưa. Mùa thu mát mẻ nên rất thích hợp đi du lịch. Cuối tuần này chúng ta cùng đi ngắm lá đỏ nhé?',
      sentences: [
        { kr: '한국은 사계절이 있어요.', vi: 'Hàn Quốc có 4 mùa.' },
        { kr: '봄에는 따뜻하고 꽃이 많이 펴요.', vi: 'Mùa xuân ấm áp và hoa nở nhiều.' },
        { kr: '가을은 시원해서 여행하기 좋아요.', vi: 'Mùa thu mát mẻ nên rất thích hợp đi du lịch.' },
        { kr: '이번 주말에 같이 단풍을 보러 갈까요?', vi: 'Cuối tuần này chúng ta cùng đi ngắm lá đỏ nhé?' }
      ],
      questions: [
        {
          q: '한국의 가을 날씨는 어때요?',
          options: ['더워요', '추워요', '시원해요', '눈이 와요'],
          answer: 2,
          explain: '"가을은 시원해서" = Mùa thu mát mẻ.'
        },
        {
          q: '이 사람은 주말에 무엇을 하자고 제안해요?',
          options: ['수영하러 갈까요?', '단풍을 보러 갈까요?', '집에서 쉴까요?', '공부할까요?'],
          answer: 1,
          explain: '"같이 단풍을 보러 갈까요?" = Cùng đi ngắm lá đỏ nhé?'
        },
        {
          q: 'Mùa nào hoa nở nhiều (꽃이 많이 펴요)?',
          options: ['봄 (Xuân)', '여름 (Hạ)', '가을 (Thu)', '겨울 (Đông)'],
          answer: 0,
          explain: '"봄에는 따뜻하고 꽃이 많이 펴요."'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Hôm nay thời tiết rất ấm áp."',
          hint: '오늘 날씨가 아주 따뜻해요.',
          expected: ['오늘 날씨가 아주 따뜻해요.', '오늘 날씨가 정말 따뜻해요.', '오늘 날씨가 너무 따뜻해요.'],
          explain: '날씨가 따뜻해요 (thời tiết ấm áp).'
        },
        {
          tag: 'Rủ rê -(으)ㄹ까요?',
          prompt: 'Dịch: "Cuối tuần này chúng ta cùng đi công viên nhé?"',
          hint: '이번 주말에 같이 공원에 갈까요?',
          expected: ['이번 주말에 같이 공원에 갈까요?', '주말에 같이 공원에 갈까요?'],
          explain: '가다 + ㄹ까요? → 갈까요?'
        },
        {
          tag: 'Bất quy tắc ㅂ',
          prompt: 'Chia 2 tính từ sang -아/어요: 덥다, 춥다',
          hint: '더워요 추워요',
          expected: ['더워요 추워요'],
          explain: '덥다→더워요, 춥다→추워요.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2–3 câu về mùa bạn thích nhất và rủ bạn cùng làm gì vào mùa đó (dùng -(으)ㄹ까요?).',
          keywords: ['좋아해요', '까요'],
          sample: '저는 가을을 제일 좋아해요. 날씨가 아주 시원해요. 이번 주말에 같이 산책할까요?'
        }
      ]
    }
  },

  'k1-b13': {
    quiz: [
      {
        type: 'Mong muốn -고 싶다',
        q: 'Chọn câu ĐÚNG cho ngôi thứ nhất ("Tôi muốn nghỉ ngơi ở nhà"):',
        options: ['저는 집에서 쉬고 싶어요.', '저는 집에서 쉬고 싶어해요.', '저는 집에서 쉬세요.', '저는 집에서 쉬지 마세요.'],
        answer: 0,
        explain: 'Ngôi thứ nhất (저는) dùng V + -고 싶어요; ngôi thứ 3 mới dùng -고 싶어해요.'
      },
      {
        type: 'Lời khuyên -(으)세요',
        q: 'Bác sĩ khuyên: "Hãy uống thuốc và nghỉ ngơi nhiều nhé" — chọn câu đúng:',
        options: ['약을 먹고 푹 쉬세요.', '약을 먹고 푹 쉬지 마세요.', '약을 먹고 푹 쉬고 싶어요.', '약을 먹었어요.'],
        answer: 0,
        explain: 'V + -(으)세요 dùng để khuyên bảo / yêu cầu lịch sự.'
      },
      {
        type: 'Khuyên ngăn -지 마세요',
        q: '"Hôm nay đừng uống nước lạnh nhé!" tiếng Hàn là:',
        options: ['오늘 찬 물을 마시세요.', '오늘 찬 물을 마시지 마세요.', '오늘 찬 물을 마시고 싶어요.', '오늘 찬 물을 마실까요?'],
        answer: 1,
        explain: 'V + -지 마세요 = Đừng làm V.'
      },
      {
        type: 'Từ vựng triệu chứng',
        q: '"감기에 걸렸어요" và "열이 나요" có nghĩa là gì?',
        options: ['Bị cảm cúm – Bị sốt', 'Đau bụng – Đau đầu', 'Đau răng – Ho', 'Khỏe mạnh – Buồn ngủ'],
        answer: 0,
        explain: '감기에 걸리다 = bị cảm; 열이 나다 = bị sốt.'
      },
      {
        type: 'Triệu chứng',
        q: '"Đau đầu" và "Đau họng" nói đúng là:',
        options: ['머리가 아파요 · 목이 아파요', '배가 아파요 · 눈이 아파요', '다리가 아파요 · 손이 아파요', '이가 아파요 · 귀가 아파요'],
        answer: 0,
        explain: '머리 = đầu, 목 = cổ họng; 아프다 chia -아요 → 아파요 (bất quy tắc ㅡ).'
      },
      {
        type: 'Bẫy -아/어서 vs -(으)니까',
        q: 'Điền đúng: "감기에 걸렸(   ) 약을 꼭 드세요." (Vì bị cảm nên hãy nhớ uống thuốc)',
        options: ['어서', '으니까', '지만', '고'],
        answer: 1,
        explain: 'Vế sau là câu khuyên bảo/mệnh lệnh (-(으)세요) → CẤM dùng -아서, phải dùng -(으)니까!'
      }
    ],
    reading: {
      kr: '어제부터 목이 아프고 기침이 나요. 오늘 아침에 병원에 갔어요. 의사 선생님께서 따뜻한 물을 많이 마시고 무리하지 말라고 하셨어요. 오늘은 집에서 푹 쉬고 싶어요.',
      vi: 'Từ hôm qua tôi bị đau họng và ho. Sáng nay tôi đã đến bệnh viện. Bác sĩ dặn hãy uống nhiều nước ấm và đừng gắng sức. Hôm nay tôi muốn nghỉ ngơi thật khoẻ ở nhà.',
      sentences: [
        { kr: '어제부터 목이 아프고 기침이 나요.', vi: 'Từ hôm qua tôi bị đau họng và ho.' },
        { kr: '오늘 아침에 병원에 갔어요.', vi: 'Sáng nay tôi đã đến bệnh viện.' },
        { kr: '의사 선생님께서 따뜻한 물을 많이 마시고 무리하지 말라고 하셨어요.', vi: 'Bác sĩ dặn hãy uống nhiều nước ấm và đừng làm việc quá sức.' },
        { kr: '오늘은 집에서 푹 쉬고 싶어요.', vi: 'Hôm nay tôi muốn nghỉ ngơi thật khoẻ ở nhà.' }
      ],
      questions: [
        {
          q: '이 사람은 어디가 아파요?',
          options: ['배가 아파요', '목이 아프고 기침이 나요', '다리가 아파요', '눈이 아파요'],
          answer: 1,
          explain: '"목이 아프고 기침이 나요." (Đau họng và ho).'
        },
        {
          q: '의사 선생님은 무엇을 많이 마시라고 했어요?',
          options: ['찬 물', '커피', '따뜻한 물', '주스'],
          answer: 2,
          explain: '"따뜻한 물을 많이 마시고" = uống nhiều nước ấm.'
        },
        {
          q: '이 사람은 오늘 무엇을 하고 싶어요?',
          options: ['집에서 푹 쉬고 싶어요', '여행을 가고 싶어요', '운동하고 싶어요', '영화를 보고 싶어요'],
          answer: 0,
          explain: '"오늘은 집에서 푹 쉬고 싶어요."'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Hãy uống nhiều nước ấm nhé."',
          hint: '따뜻한 물을 많이 마시세요.',
          expected: ['따뜻한 물을 많이 마시세요.', '따뜻한 물을 많이 드세요.'],
          explain: '마시다 + 세요 → 마시세요 (hoặc kính ngữ 드세요).'
        },
        {
          tag: 'Khuyên ngăn -지 마세요',
          prompt: 'Dịch: "Đừng uống cà phê nhé."',
          hint: '커피를 마시지 마세요.',
          expected: ['커피를 마시지 마세요.', '커피를 마시지 마세요'],
          explain: 'V + -지 마세요.'
        },
        {
          tag: 'Mong muốn -고 싶다',
          prompt: 'Dịch: "Hôm nay tôi muốn nghỉ ngơi ở nhà."',
          hint: '오늘 집에서 쉬고 싶어요.',
          expected: ['오늘 집에서 쉬고 싶어요.', '오늘은 집에서 쉬고 싶어요.'],
          explain: '쉬다 + -고 싶어요 → 쉬고 싶어요.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2–3 câu nói triệu chứng khi bị cảm và lời khuyên cho bạn bè (dùng 아파요, -(으)세요, -지 마세요).',
          keywords: ['아파요', '세요'],
          sample: '머리가 아프고 열이 나요. 병원에 빨리 가세요. 그리고 찬 물을 마시지 마세요.'
        }
      ]
    }
  },

  'k1-b14': {
    quiz: [
      {
        type: 'Đuôi trang trọng',
        q: 'Động từ "배우다" (học) và "읽다" (đọc) chia đuôi trang trọng -습니다/ㅂ니다 là:',
        options: ['배웁니다 · 읽습니다', '배우습니다 · 읽ㅂ니다', '배워습니다 · 읽어습니다', '배웁니까 · 읽습니까'],
        answer: 0,
        explain: 'Không patchim + -ㅂ니다 (배웁니다); có patchim + -습니다 (읽습니다).'
      },
      {
        type: 'Trải nghiệm -(으)ㄴ 적이 있다',
        q: '"Tôi đã từng đi du lịch đảo Jeju" nói là:',
        options: ['제주도에 여행을 간 적이 있어요.', '제주도에 여행을 갈 적이 있어요.', '제주도에 여행을 가는 적이 있어요.', '제주도에 여행을 가고 있어요.'],
        answer: 0,
        explain: 'V + -(으)ㄴ 적이 있다/없다 = Đã từng / Chưa từng làm gì.'
      },
      {
        type: 'Dự định -(으)려고 하다',
        q: 'Động từ "살다" (sống — patchim ㄹ) chia với -(으)려고 하다 đúng là:',
        options: ['살으려고 해요', '살려고 해요', '사려고 해요', '살고 해요'],
        answer: 1,
        explain: 'Gốc có patchim ㄹ gắn trực tiếp -려고 해요 ⇒ 살려고 해요.'
      },
      {
        type: 'Phó từ tần suất',
        q: 'Thứ tự tăng dần tần suất ĐÚNG là:',
        options: ['전혀 안 → 가끔 → 자주 → 항상', '항상 → 자주 → 가끔 → 전혀 안', '가끔 → 전혀 안 → 항상 → 자주', '자주 → 가끔 → 항상'],
        answer: 0,
        explain: '전혀 안 (hoàn toàn không) < 가끔 (thỉnh thoảng) < 자주 (thường xuyên) < 항상 (luôn luôn).'
      },
      {
        type: 'Từ vựng cuộc sống Hàn',
        q: '"기숙사" và "하숙집" có nghĩa là:',
        options: ['Ký túc xá – Nhà trọ có bữa ăn', 'Bệnh viện – Hiệu thuốc', 'Siêu thị – Chợ', 'Ngân hàng – Bưu điện'],
        answer: 0,
        explain: '기숙사 = ký túc xá; 하숙집 = nhà trọ kiểu Hàn.'
      },
      {
        type: 'Quá khứ trang trọng',
        q: '"Tôi đã đến Hàn Quốc vào tháng trước" (đuôi trang trọng):',
        options: ['지난달에 한국에 왔습니다.', '지난달에 한국에 옵니다.', '지난달에 한국에 올 겁니다.', '지난달에 한국에 와요.'],
        answer: 0,
        explain: '오다 quá khứ trang trọng → 왔습니다.'
      }
    ],
    reading: {
      kr: '저는 작년 구월에 한국에 왔습니다. 처음에는 한국 생활이 조금 힘들었지만 지금은 아주 재미있습니다. 주말마다 친구들과 자주 여행을 다닙니다. 올해는 부산에도 가 보려고 합니다.',
      vi: 'Tôi đã đến Hàn Quốc vào tháng 9 năm ngoái. Ban đầu cuộc sống ở Hàn hơi vất vả nhưng bây giờ rất thú vị. Mỗi cuối tuần tôi thường xuyên đi du lịch cùng bạn bè. Năm nay tôi dự định sẽ đi thử Busan nữa.',
      sentences: [
        { kr: '저는 작년 구월에 한국에 왔습니다.', vi: 'Tôi đã đến Hàn Quốc vào tháng 9 năm ngoái.' },
        { kr: '처음에는 한국 생활이 조금 힘들었지만 지금은 아주 재미있습니다.', vi: 'Ban đầu cuộc sống ở Hàn hơi vất vả nhưng bây giờ rất thú vị.' },
        { kr: '올해는 부산에도 가 보려고 합니다.', vi: 'Năm nay tôi dự định sẽ đi thử Busan nữa.' }
      ],
      questions: [
        {
          q: '이 사람은 언제 한국에 왔습니까?',
          options: ['작년 9월', '올해 9월', '지난주', '어제'],
          answer: 0,
          explain: '"작년 구월에 한국에 왔습니다." = Tháng 9 năm ngoái.'
        },
        {
          q: '지금 이 사람의 한국 생활은 어떻습니까?',
          options: ['아주 재미있습니다', '너무 힘듭니다', '지루합니다', '모릅니다'],
          answer: 0,
          explain: '"지금은 아주 재미있습니다."'
        },
        {
          q: '올해 이 사람의 계획은 무엇입니까?',
          options: ['부산에 가 보려고 합니다', '베트남에 돌아갑니다', '이사합니다', '일을 그만둡니다'],
          answer: 0,
          explain: '"올해는 부산에도 가 보려고 합니다."'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch (đuôi trang trọng): "Cuộc sống ở Hàn Quốc rất thú vị."',
          hint: '한국 생활이 아주 재미있습니다.',
          expected: ['한국 생활이 아주 재미있습니다.', '한국 생활은 아주 재미있습니다.', '한국 생활이 정말 재미있습니다.'],
          explain: '재미있다 → 재미있습니다.'
        },
        {
          tag: 'Dự định -(으)려고 하다',
          prompt: 'Dịch: "Năm nay tôi dự định học tiếng Hàn chăm chỉ."',
          hint: '올해 한국어를 열심히 공부하려고 해요.',
          expected: ['올해 한국어를 열심히 공부하려고 해요.', '올해 한국어를 열심히 공부하려고 합니다.'],
          explain: '공부하다 + -려고 해요.'
        },
        {
          tag: 'Chia đuôi trang trọng',
          prompt: 'Chia 2 động từ sang đuôi -습니다/ㅂ니다: 가다, 먹다',
          hint: '갑니다 먹습니다',
          expected: ['갑니다 먹습니다'],
          explain: '가다→갑니다, 먹다→먹습니다.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2–3 câu kể 1 trải nghiệm quá khứ và 1 dự định sắp tới bằng đuôi trang trọng -습니다/ㅂ니다.',
          keywords: ['습니다', '려고 합니다'],
          sample: '작년에 서울에 갔습니다. 올해는 제주도에 여행을 가려고 합니다.'
        }
      ]
    }
  },

  'k1-b15': {
    quiz: [
      {
        type: 'Phương tiện (으)로',
        q: 'Điền tiểu từ chỉ phương tiện: "지하철(   ) 학교에 가요." (Đi học bằng tàu điện ngầm)',
        options: ['으로', '로', '에서', '를'],
        answer: 1,
        explain: '지하철 kết thúc bằng patchim ㄹ → dùng 로 (không dùng 으로)! VD: 지하철로, 버스로.'
      },
      {
        type: 'Thời gian di chuyển',
        q: '"Từ nhà đến công ty mất khoảng 30 phút" dùng động từ nào?',
        options: ['가다', '걸리다 (걸려요)', '타다', '내리다'],
        answer: 1,
        explain: 'Mất bao nhiêu thời gian dùng động từ 걸리다 → 30분쯤 걸려요.'
      },
      {
        type: 'Lên / Xuống xe',
        q: 'Cặp động từ "lên xe buýt" và "xuống xe buýt" là:',
        options: ['버스를 타다 · 버스에서 내리다', '버스를 내리다 · 버스를 타다', '버스에 가다 · 버스에 오다', '버스를 갈아타다 · 버스를 기다리다'],
        answer: 0,
        explain: '타다 (lên xe, dùng 을/를), 내리다 (xuống xe, dùng 에서), 갈아타다 (chuyển tuyến).'
      },
      {
        type: 'Khả năng -(으)ㄹ 수 있다',
        q: '"Nếu đi tàu KTX thì có thể đến Busan nhanh" — chọn đúng:',
        options: ['KTX를 타면 부산에 빨리 갈 수 있어요.', 'KTX를 타면 부산에 빨리 가고 싶어요.', 'KTX를 타면 부산에 빨리 갔어요.', 'KTX를 타면 부산에 빨리 갈까요?'],
        answer: 0,
        explain: 'V + -(으)ㄹ 수 있다 = có thể làm V.'
      },
      {
        type: 'Từ vựng giao thông',
        q: '"갈아타다" và "걸어가다" có nghĩa là:',
        options: ['Chuyển tuyến – Đi bộ đến', 'Đi máy bay – Đi taxi', 'Đỗ xe – Lái xe', 'Tắc đường – Rẽ phải'],
        answer: 0,
        explain: '갈아타다 = chuyển tàu/xe (환승); 걸어가다 = đi bộ đến.'
      },
      {
        type: 'Khoảng cách 에서 ~ 까지',
        q: 'Điền đúng: "집(   ) 서울역(   ) 얼마나 걸려요?"',
        options: ['부터 / 까지', '에서 / 까지', '에 / 로', '으로 / 까지'],
        answer: 1,
        explain: 'Với ĐỊA ĐIỂM dùng cặp 에서 ~ 까지 (từ nhà đến ga Seoul).'
      }
    ],
    reading: {
      kr: '우리 집에서 서울역까지 지하철로 20분쯤 걸려요. 서울역에서 KTX를 타면 부산까지 2시간 반이면 갈 수 있어요. 길이 안 막혀서 정말 편해요.',
      vi: 'Từ nhà tôi đến ga Seoul đi tàu điện ngầm mất khoảng 20 phút. Nếu đi KTX từ ga Seoul thì chỉ 2 tiếng rưỡi là có thể đến Busan. Không bị tắc đường nên rất tiện lợi.',
      sentences: [
        { kr: '우리 집에서 서울역까지 지하철로 20분쯤 걸려요.', vi: 'Từ nhà tôi đến ga Seoul đi tàu điện ngầm mất khoảng 20 phút.' },
        { kr: '서울역에서 KTX를 타면 부산까지 2시간 반이면 갈 수 있어요.', vi: 'Nếu đi KTX từ ga Seoul thì mất 2 tiếng rưỡi là có thể đến Busan.' },
        { kr: '길이 안 막혀서 정말 편해요.', vi: 'Đường không bị tắc nên thật sự rất tiện.' }
      ],
      questions: [
        {
          q: '집에서 서울역까지 무엇을 타고 가요?',
          options: ['버스', '지하철', '택시', '비행기'],
          answer: 1,
          explain: '"지하철로 20분쯤 걸려요." = bằng tàu điện ngầm.'
        },
        {
          q: '서울역에서 부산까지 KTX로 얼마나 걸려요?',
          options: ['20분', '1시간', '2시간 반', '5시간'],
          answer: 2,
          explain: '"2시간 반이면 갈 수 있어요." = 2 tiếng rưỡi.'
        },
        {
          q: '"길이 안 막혀요" có nghĩa là gì?',
          options: ['Đường không bị tắc', 'Đường rất xa', 'Đường rất đẹp', 'Đường trơn trượt'],
          answer: 0,
          explain: '길이 막히다 = tắc đường; 안 막히다 = không tắc đường.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tôi đi đến công ty bằng xe buýt."',
          hint: '버스로 회사에 가요.',
          expected: ['버스로 회사에 가요.', '저는 버스로 회사에 가요.'],
          explain: '버스 không patchim → 버스로.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Từ nhà đến trường mất khoảng 15 phút." (viết 15분쯤)',
          hint: '집에서 학교까지 15분쯤 걸려요.',
          expected: ['집에서 학교까지 15분쯤 걸려요.', '우리 집에서 학교까지 15분쯤 걸려요.'],
          explain: '집에서 학교까지 + 15분쯤 걸려요.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Đi tàu điện ngầm thì có thể đến nhanh."',
          hint: '지하철을 타면 빨리 갈 수 있어요.',
          expected: ['지하철을 타면 빨리 갈 수 있어요.', '지하철로 가면 빨리 갈 수 있어요.'],
          explain: '-(으)면 (nếu) + -(으)ㄹ 수 있어요 (có thể).'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2–3 câu mô tả bạn đi làm/đi học bằng phương tiện gì và mất bao lâu.',
          keywords: ['로', '걸려요'],
          sample: '집에서 회사까지 버스로 30분쯤 걸려요. 아침에는 길이 조금 막혀요.'
        }
      ]
    }
  },

  'k1-b16': {
    quiz: [
      {
        type: 'Nghe điện thoại',
        q: 'Câu "Alo?" khi nhấc máy điện thoại trong tiếng Hàn là:',
        options: ['안녕하세요?', '여보세요?', '실례합니다?', '어디세요?'],
        answer: 1,
        explain: '여보세요? chỉ dùng khi nghe điện thoại (hoặc gọi với từ xa).'
      },
      {
        type: 'Giải thích lý do -아/어서',
        q: '"Vì bận nên tôi không thể nghe điện thoại" — chọn câu đúng:',
        options: ['바빠서 전화를 못 받았어요.', '바빴어서 전화를 못 받았어요.', '바쁘지만 전화를 못 받았어요.', '바쁘고 전화를 못 받았어요.'],
        answer: 0,
        explain: 'KHÔNG chia quá khứ trước -아/어서! 바쁘다 + 아서 → 바빠서.'
      },
      {
        type: 'Từ vựng điện thoại',
        q: 'Cặp động từ "gọi điện" và "nhắn tin" là:',
        options: ['전화를 걸다 · 문자를 보내다', '전화를 끄다 · 편지를 읽다', '전화를 받다 · 이메일을 지우다', '전화를 바꾸다 · 사진을 찍다'],
        answer: 0,
        explain: '전화를 걸다/하다 = gọi điện; 문자를 보내다 = gửi tin nhắn.'
      },
      {
        type: 'Hội thoại điện thoại',
        q: 'Khi muốn nói "Xin vui lòng đợi một chút, tôi sẽ chuyển máy cho ạ":',
        options: ['잠깐만 기다려 주세요. 바꿔 드릴게요.', '전화 잘못 거셨어요.', '지금 통화 중이에요.', '나중에 다시 걸게요.'],
        answer: 0,
        explain: '바꿔 드리다 = chuyển máy điện thoại cho ai đó.'
      },
      {
        type: 'Từ vựng điện thoại',
        q: '"전화번호" và "통화 중이다" có nghĩa là:',
        options: ['Số điện thoại – Đang bận máy (đang nói chuyện)', 'Tin nhắn – Tắt máy', 'Danh bạ – Gọi nhầm số', 'Pin điện thoại – Mất sóng'],
        answer: 0,
        explain: '전화번호 = số điện thoại; 통화 중이다 = đường dây đang bận.'
      },
      {
        type: 'Cách đọc số điện thoại',
        q: 'Dấu gạch ngang "-" trong số điện thoại (VD: 010-1234-5678) người Hàn đọc là gì?',
        options: ['에 (e)', '의 (e)', '하고 (hago)', '는 (neun)'],
        answer: 0,
        explain: 'Dấu "-" trong số điện thoại đọc là "에": 공일공 에 일이삼사 에 오육칠팔.'
      }
    ],
    reading: {
      kr: '여보세요? 민수 씨 휴대폰이지요? 저 린이에요. 아까 전화했는데 회의 중이어서 못 받았어요. 죄송해요. 이따가 여섯 시에 다시 전화할게요.',
      vi: 'Alo? Có phải điện thoại của anh Minsu không ạ? Em là Linh đây. Lúc nãy anh gọi nhưng em đang họp nên không nghe máy được. Em xin lỗi ạ. Lát nữa 6 giờ em sẽ gọi lại nhé.',
      sentences: [
        { kr: '여보세요? 민수 씨 휴대폰이지요? 저 린이에요.', vi: 'Alo? Điện thoại của anh Minsu đúng không ạ? Em là Linh đây.' },
        { kr: '아까 전화했는데 회의 중이어서 못 받았어요.', vi: 'Lúc nãy anh gọi nhưng vì đang họp nên em không nghe máy được.' },
        { kr: '이따가 여섯 시에 다시 전화할게요.', vi: 'Lát nữa 6 giờ em sẽ gọi lại nhé.' }
      ],
      questions: [
        {
          q: '린 씨는 왜 아까 전화를 못 받았어요?',
          options: ['자고 있어서', '회의 중이어서', '영화를 보고 있어서', '운전하고 있어서'],
          answer: 1,
          explain: '"회의 중이어서 못 받았어요." = Vì đang họp.'
        },
        {
          q: '린 씨는 언제 다시 전화할 거예요?',
          options: ['내일 아침', '이따가 6시', '지금 바로', '주말에'],
          answer: 1,
          explain: '"이따가 여섯 시에 다시 전화할게요."'
        },
        {
          q: 'Đuôi "-(으)ㄹ게요" trong "전화할게요" thể hiện sắc thái gì?',
          options: ['Lời hứa / cam kết của người nói với người nghe', 'Câu hỏi', 'Thì quá khứ', 'Mệnh lệnh'],
          answer: 0,
          explain: 'V + -(으)ㄹ게요 = Tôi sẽ làm V (lời hứa với người nghe).'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Xin lỗi, vì đang họp nên tôi không nghe máy được."',
          hint: '죄송해요, 회의 중이어서 전화를 못 받았어요.',
          expected: ['죄송해요, 회의 중이어서 전화를 못 받았어요.', '죄송해요. 회의 중이어서 전화를 못 받았어요.'],
          explain: '회의 중이다 (đang họp) + 어서 + 못 받았어요.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Lát nữa tôi sẽ nhắn tin cho bạn nhé."',
          hint: '이따가 문자를 보낼게요.',
          expected: ['이따가 문자를 보낼게요.', '나중에 문자를 보낼게요.'],
          explain: '문자를 보내다 + ㄹ게요.'
        },
        {
          tag: 'Sửa lỗi sai',
          prompt: 'Sửa lỗi sai trong câu: "어제 바빴어서 연락을 못 했어요."',
          hint: 'Bỏ quá khứ trước -아서 → 바빠서',
          expected: ['어제 바빠서 연락을 못 했어요.', '어제 바빠서 연락을 못 했어요'],
          explain: 'Trước -아/어서 không chia quá khứ → 바빠서.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 1 tin nhắn ngắn (2–3 câu) xin lỗi bạn vì lỡ cuộc gọi và hẹn gọi lại sau.',
          keywords: ['전화', '할게요'],
          sample: '민수 씨, 아까 수업 중이어서 전화를 못 받았어요. 미안해요. 5시에 다시 전화할게요!'
        }
      ]
    }
  },

  'k1-b17': {
    quiz: [
      {
        type: 'Động từ mặc/đeo/đi',
        q: 'Nhóm kết hợp ĐÚNG giữa trang phục và động từ mặc/đeo/đi là:',
        options: ['옷을 입다 · 신발을 신다 · 모자를 쓰다', '옷을 쓰다 · 신발을 입다 · 모자를 신다', '안경을 입다 · 가방을 신다', '바지를 끼다 · 구두를 쓰다'],
        answer: 0,
        explain: '입다 (áo/quần/váy), 신다 (giày/tất), 쓰다 (mũ/kính), 끼다 (găng tay/nhẫn), 매다 (cà vạt/đeo balo).'
      },
      {
        type: 'Định ngữ tính từ -(으)ㄴ',
        q: '"Cái váy đẹp (예쁘다)" dùng định ngữ tính từ viết đúng là:',
        options: ['예쁜 치마', '예쁘는 치마', '예쁠 치마', '예뻐 치마'],
        answer: 0,
        explain: 'Tính từ không patchim + ㄴ + N → 예쁜 치마; có patchim + 은 + N (작은 옷).'
      },
      {
        type: 'Định ngữ động từ -는',
        q: '"Người đang mặc áo trắng" viết đúng là:',
        options: ['하얀 옷을 입은 사람 / 입고 있는 사람', '하얀 옷을 입는 사람 (hiện tại)', '하얀 옷을 입을 사람', '하얀 옷을 입어요 사람'],
        answer: 1,
        explain: 'Định ngữ động từ hiện tại dùng V + -는 + N (và trạng thái đang mặc dùng -고 있는 / -(으)ㄴ).'
      },
      {
        type: 'Miêu tả ngoại hình',
        q: '"Cao" và "tóc dài" trong tiếng Hàn là:',
        options: ['키가 크다 · 머리가 길다', '키가 길다 · 머리가 크다', '키가 높다 · 머리가 작다', '키가 많다 · 머리가 짧다'],
        answer: 0,
        explain: 'Chiều cao dùng 키가 크다/작다 (không dùng 높다!); tóc dài dùng 머리가 길다.'
      },
      {
        type: 'Từ vựng màu sắc',
        q: 'Cặp màu "하얀색" và "검은색" là:',
        options: ['Màu trắng – Màu đen', 'Màu đỏ – Màu xanh', 'Màu vàng – Màu hồng', 'Màu tím – Màu nâu'],
        answer: 0,
        explain: '하얀색(흰색) = trắng; 검은색(까만색) = đen; 빨간색 = đỏ; 파란색 = xanh dương.'
      },
      {
        type: 'Bất quy tắc ㄹ định ngữ',
        q: 'Tính từ "길다" (dài) chuyển sang định ngữ bổ nghĩa cho "치마" (váy) là:',
        options: ['길은 치마', '긴 치마', '길는 치마', '길ㄴ 치마'],
        answer: 1,
        explain: 'Bất quy tắc ㄹ: ㄹ rụng trước ㄴ → 긴 치마 (váy dài).'
      }
    ],
    reading: {
      kr: '저기 안경을 쓰고 검은색 바지를 입은 사람이 제 친구 지수예요. 지수 씨는 키가 크고 머리가 길어요. 평소에는 편한 티셔츠와 청바지를 자주 입어요.',
      vi: 'Người đeo kính và mặc quần đen đằng kia là bạn Jisoo của tôi. Jisoo cao và tóc dài. Ngày thường bạn ấy hay mặc áo thun thoải mái và quần jean.',
      sentences: [
        { kr: '저기 안경을 쓰고 검은색 바지를 입은 사람이 제 친구 지수예요.', vi: 'Người đeo kính và mặc quần đen đằng kia là bạn Jisoo của tôi.' },
        { kr: '지수 씨는 키가 크고 머리가 길어요.', vi: 'Jisoo cao và tóc dài.' },
        { kr: '평소에는 편한 티셔츠와 청바지를 자주 입어요.', vi: 'Ngày thường bạn ấy hay mặc áo thun thoải mái và quần jean.' }
      ],
      questions: [
        {
          q: '지수 씨는 오늘 무슨 색 바지를 입었어요?',
          options: ['하얀색', '검은색', '빨간색', '파란색'],
          answer: 1,
          explain: '"검은색 바지를 입은 사람" = mặc quần màu đen.'
        },
        {
          q: '지수 씨의 외모 특징으로 맞는 것은?',
          options: ['키가 작아요', '머리가 짧아요', '키가 크고 머리가 길어요', '안경을 안 써요'],
          answer: 2,
          explain: '"키가 크고 머리가 길어요."'
        },
        {
          q: 'Cụm "편한 티셔츠" sử dụng loại định ngữ nào?',
          options: ['Định ngữ tính từ -(으)ㄴ (편하다 → 편한)', 'Định ngữ tương lai', 'Định ngữ quá khứ', 'Kính ngữ'],
          answer: 0,
          explain: '편하다 (tính từ, không patchim) + ㄴ → 편한.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Bạn tôi cao và tóc dài."',
          hint: '제 친구는 키가 크고 머리가 길어요.',
          expected: ['제 친구는 키가 크고 머리가 길어요.', '친구는 키가 크고 머리가 길어요.'],
          explain: '키가 크다 (cao) + 고 + 머리가 길다 (tóc dài).'
        },
        {
          tag: 'Định ngữ tính từ',
          prompt: 'Dịch cụm: "chiếc váy dài màu trắng" (하얀 / 긴 / 치마)',
          hint: '하얀 긴 치마',
          expected: ['하얀 긴 치마', '하얀색 긴 치마'],
          explain: '하얗다→하얀, 길다→긴.'
        },
        {
          tag: 'Động từ trang phục',
          prompt: 'Dịch: "Hôm nay tôi mặc quần jean và đi giày thể thao (운동화)."',
          hint: '오늘 청바지를 입고 운동화를 신었어요.',
          expected: ['오늘 청바지를 입고 운동화를 신었어요.', '오늘 청바지를 입고 운동화를 신어요.'],
          explain: '청바지 → 입다; 운동화 → 신다.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 2–3 câu miêu tả trang phục hôm nay của bạn hoặc ngoại hình 1 người bạn (dùng 입다, 신다, định ngữ -(으)ㄴ).',
          keywords: ['입었어요', '키가'],
          sample: '오늘 저는 하얀 티셔츠와 편한 청바지를 입었어요. 그리고 운동화를 신었어요.'
        }
      ]
    }
  },

  'k1-b18': {
    quiz: [
      {
        type: 'Hành động đồng thời -(으)면서',
        q: '"Tôi vừa nghe nhạc vừa học tiếng Hàn" nói đúng là:',
        options: ['음악을 들으면서 한국어를 공부해요.', '음악을 듣고 한국어를 공부해요.', '음악을 들어서 한국어를 공부해요.', '음악을 들지만 한국어를 공부해요.'],
        answer: 0,
        explain: 'V1 + -(으)면서 + V2 = Vừa làm V1 vừa làm V2 (bất quy tắc ㄷ: 듣다 → 들으면서).'
      },
      {
        type: 'Chủ ngữ của -(으)면서',
        q: 'Điều kiện bắt buộc khi dùng ngữ pháp -(으)면서 là gì?',
        options: ['Hai vế PHẢI có cùng 1 chủ ngữ', 'Hai vế phải khác chủ ngữ', 'Chỉ dùng ở thì quá khứ', 'Chỉ dùng với tính từ'],
        answer: 0,
        explain: '-(으)면서 chỉ diễn tả 1 người/chủ ngữ làm 2 việc cùng lúc!'
      },
      {
        type: 'Từ vựng lời mời',
        q: '"집들이" (tiệc tân gia) — người Hàn thường tặng món quà gì mang ý nghĩa may mắn?',
        options: ['Giấy vệ sinh (휴지) hoặc bột giặt (세제)', 'Dao kéo', 'Giày dép', 'Đồng hồ'],
        answer: 0,
        explain: '휴지 (giấy cuộn rút trơn tru → công việc suôn sẻ) và 세제 (bọt nở nhiều → tiền bạc dồi dào).'
      },
      {
        type: 'Từ chối lịch sự',
        q: 'Khi không thể đến buổi hẹn, câu từ chối lịch sự nhất là:',
        options: ['안 가요!', '가고 싶지만 약속이 있어서 못 가요. 죄송해요.', '싫어요.', '바빠요, 끊어요.'],
        answer: 1,
        explain: 'Người Hàn luôn nói khéo "Muốn đi lắm nhưng có việc bận nên không đi được, xin lỗi nhé".'
      },
      {
        type: 'Chia -(으)면서',
        q: 'Động từ "먹다" và "보다" chia với -(으)면서 là:',
        options: ['먹으면서 · 보면서', '먹면서 · 보으면서', '먹아서 · 봐서', '먹고 · 보고'],
        answer: 0,
        explain: 'Có patchim + 으면서 (먹으면서); không patchim + 면서 (보면서).'
      },
      {
        type: 'Từ vựng cuộc hẹn',
        q: '"약속을 지키다" và "약속에 늦다" có nghĩa là:',
        options: ['Giữ lời hẹn – Đến trễ hẹn', 'Hủy hẹn – Đổi hẹn', 'Đặt lịch – Quên lịch', 'Mời tiệc – Tặng quà'],
        answer: 0,
        explain: '지키다 = giữ (lời hứa/hẹn); 늦다 = trễ.'
      }
    ],
    reading: {
      kr: '이번 주 토요일에 저희 집에서 집들이를 할 거예요. 시간 있으면 꼭 오세요! 같이 맛있는 음식을 먹으면서 이야기도 많이 해요.',
      vi: 'Thứ Bảy tuần này nhà tôi sẽ tổ chức tiệc tân gia. Nếu có thời gian nhất định hãy đến nhé! Chúng ta vừa ăn món ngon vừa trò chuyện thật nhiều.',
      sentences: [
        { kr: '이번 주 토요일에 저희 집에서 집들이를 할 거예요.', vi: 'Thứ Bảy tuần này nhà tôi sẽ tổ chức tiệc tân gia.' },
        { kr: '시간 있으면 꼭 오세요!', vi: 'Nếu có thời gian nhất định hãy đến nhé!' },
        { kr: '같이 맛있는 음식을 먹으면서 이야기도 많이 해요.', vi: 'Chúng ta vừa ăn món ngon vừa trò chuyện thật nhiều nhé.' }
      ],
      questions: [
        {
          q: '토요일에 무슨 행사가 있어요?',
          options: ['생일 파티', '집들이 (Tiệc tân gia)', '졸업식', '결혼식'],
          answer: 1,
          explain: '"저희 집에서 집들이를 할 거예요."'
        },
        {
          q: '두 사람은 집들이에서 무엇을 할 거예요?',
          options: ['음식을 먹으면서 이야기해요', '영화를 보면서 자요', '운동을 하면서 노래해요', '공부해요'],
          answer: 0,
          explain: '"맛있는 음식을 먹으면서 이야기도 많이 해요."'
        },
        {
          q: 'Tại sao dùng "먹으면서" mà không dùng "먹면서"?',
          options: ['Vì 먹 có patchim ㄱ', 'Vì 먹 không có patchim', 'Vì là kính ngữ', 'Vì ở thì tương lai'],
          answer: 0,
          explain: 'Có patchim (trừ ㄹ) + 으면서 → 먹으면서.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Tôi vừa uống cà phê vừa đọc sách."',
          hint: '커피를 마시면서 책을 읽어요.',
          expected: ['커피를 마시면서 책을 읽어요.', '저는 커피를 마시면서 책을 읽어요.'],
          explain: '마시다 + 면서 → 마시면서.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Nếu có thời gian nhất định hãy đến nhé."',
          hint: '시간 있으면 꼭 오세요.',
          expected: ['시간 있으면 꼭 오세요.', '시간이 있으면 꼭 오세요.'],
          explain: '시간(이) 있으면 + 꼭 오세요.'
        },
        {
          tag: 'Chia -(으)면서',
          prompt: 'Chia 2 động từ với -(으)면서: 듣다 (bất quy tắc ㄷ), 걷다 (bất quy tắc ㄷ)',
          hint: '들으면서 걸으면서',
          expected: ['들으면서 걸으면서'],
          explain: 'ㄷ → ㄹ trước nguyên âm: 듣다→들으면서, 걷다→걸으면서.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 1 lời mời ngắn (2–3 câu) mời bạn đến nhà ăn cơm hoặc dự sinh nhật (dùng -(으)면서, -(으)세요).',
          keywords: ['면서', '오세요'],
          sample: '이번 일요일에 제 생일 파티를 할 거예요. 시간 있으면 꼭 오세요! 같이 케이크를 먹으면서 재미있게 놀아요.'
        }
      ]
    }
  },

  'k1-b19': {
    quiz: [
      {
        type: 'Kính ngữ chủ ngữ',
        q: 'Tiểu từ chủ ngữ kính ngữ thay cho 이/가 và 은/는 khi nói về ông bà/bố mẹ là:',
        options: ['께서 / 께서는', '한테 / 에게', '에서 / 까지', '하고 / 와'],
        answer: 0,
        explain: '이/가 → 께서; 은/는 → 께서는 (VD: 할아버지께서, 어머니께서는).'
      },
      {
        type: 'Động từ kính ngữ đặc biệt',
        q: 'Cặp động từ kính ngữ ĐÚNG của 먹다 (ăn) và 자다 (ngủ) là:',
        options: ['드시다 · 주무시다', '먹으시다 · 자시다', '계시다 · 말씀하시다', '드리다 · 뵙다'],
        answer: 0,
        explain: '먹다/마시다 → 드시다 (잡수시다); 자다 → 주무시다; 있다 → 계시다; 말하다 → 말씀하시다.'
      },
      {
        type: 'Kính ngữ 있다',
        q: '"Bà tôi đang ở nhà" nói theo kính ngữ chuẩn là:',
        options: ['할머니가 집에 있어요.', '할머니께서 집에 계세요.', '할머니께서 집에 있으세요.', '할머니는 집에 주무세요.'],
        answer: 1,
        explain: 'Khi chỉ sự tồn tại (ở đâu) của người bề trên, dùng 계시다 → 계세요!'
      },
      {
        type: 'Danh từ kính ngữ',
        q: 'Dạng kính ngữ của 나이 (tuổi), 이름 (tên), 집 (nhà) lần lượt là:',
        options: ['연세 · 성함 · 댁', '성함 · 연세 · 댁', '연세 · 댁 · 성함', '생신 · 진지 · 말씀'],
        answer: 0,
        explain: '나이→연세, 이름→성함, 집→댁, 생일→생신, 밥→진지.'
      },
      {
        type: 'Từ vựng gia đình',
        q: 'Cách gọi "anh trai" và "chị gái" của CON GÁI (nữ giới) là:',
        options: ['형 · 누나', '오빠 · 언니', '오빠 · 누나', '형 · 언니'],
        answer: 1,
        explain: 'Nữ gọi: 오빠 (anh), 언니 (chị); Nam gọi: 형 (anh), 누나 (chị).'
      },
      {
        type: 'Chia kính ngữ -(으)시다',
        q: '"Bố tôi làm việc ở công ty" (일하다 → kính ngữ):',
        options: ['아버지께서 회사에서 일하세요.', '아버지께서 회사에서 일해요.', '아버지가 회사에서 일으세요.', '아버지께서 회사에서 계세요.'],
        answer: 0,
        explain: '일하다 + 시다 + 어요 → 일하세요.'
      }
    ],
    reading: {
      kr: '우리 가족은 모두 네 명이에요. 아버지, 어머니, 오빠 그리고 저예요. 아버지께서는 회사에서 일하시고, 어머니께서는 요리를 아주 잘하세요. 주말마다 가족들이 다 같이 저녁을 먹어요.',
      vi: 'Gia đình tôi có tất cả 4 người: bố, mẹ, anh trai và tôi. Bố tôi làm việc ở công ty, còn mẹ tôi nấu ăn rất giỏi. Mỗi cuối tuần cả nhà đều cùng nhau ăn tối.',
      sentences: [
        { kr: '우리 가족은 모두 네 명이에요.', vi: 'Gia đình tôi có tất cả 4 người.' },
        { kr: '아버지께서는 회사에서 일하시고, 어머니께서는 요리를 아주 잘하세요.', vi: 'Bố tôi làm việc ở công ty, còn mẹ tôi nấu ăn rất giỏi.' },
        { kr: '주말마다 가족들이 다 같이 저녁을 먹어요.', vi: 'Mỗi cuối tuần cả gia đình cùng nhau ăn tối.' }
      ],
      questions: [
        {
          q: '이 사람의 가족은 모두 몇 명이에요?',
          options: ['세 명', '네 명', '다섯 명', '여섯 명'],
          answer: 1,
          explain: '"모두 네 명이에요." = 4 người.'
        },
        {
          q: 'Người viết đoạn văn này là nam hay nữ?',
          options: ['Nữ (vì gọi anh trai là 오빠)', 'Nam (vì gọi anh trai là 형)', 'Không biết', 'Là trẻ em'],
          answer: 0,
          explain: 'Gọi anh trai là "오빠" → người nói là nữ giới!'
        },
        {
          q: '어머니께서는 무엇을 잘하세요?',
          options: ['운전', '요리 (Nấu ăn)', '노래', '운동'],
          answer: 1,
          explain: '"어머니께서는 요리를 아주 잘하세요."'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Kính ngữ',
          prompt: 'Chuyển sang kính ngữ: "할머니가 집에서 밥을 먹어요."',
          hint: '할머니께서 댁에서 진지를 드세요. (hoặc 집에서 식사하세요)',
          expected: ['할머니께서 집에서 진지를 드세요.', '할머니께서 댁에서 진지를 드세요.', '할머니께서 집에서 식사하세요.'],
          explain: '가→께서, 밥→진지, 먹어요→드세요.'
        },
        {
          tag: 'Dịch Việt → Hàn',
          prompt: 'Dịch: "Gia đình tôi có tất cả 4 người."',
          hint: '우리 가족은 모두 네 명이에요.',
          expected: ['우리 가족은 모두 네 명이에요.', '저희 가족은 모두 네 명이에요.'],
          explain: '네 명 (4 người — số thuần Hàn rút gọn).'
        },
        {
          tag: 'Kính ngữ',
          prompt: 'Dịch: "Ông tôi đang ngủ trong phòng."',
          hint: '할아버지께서 방에서 주무세요.',
          expected: ['할아버지께서 방에서 주무세요.', '할아버지께서 방에서 주무시고 계세요.'],
          explain: '자다 (kính ngữ) → 주무시다 → 주무세요.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu giới thiệu gia đình bạn (số thành viên + công việc/sở thích của bố mẹ dùng kính ngữ 께서, -(으)세요).',
          keywords: ['가족', '께서', '세요'],
          sample: '우리 가족은 모두 네 명이에요. 아버지께서는 회사에서 일하세요. 어머니께서는 집에서 요리를 잘하세요.'
        }
      ]
    }
  },

  'k1-b20': {
    quiz: [
      {
        type: 'Nhờ giúp đỡ -아/어 주다',
        q: '"Làm ơn chụp giúp tôi một tấm ảnh nhé!" nói đúng là:',
        options: ['사진 좀 찍어 주세요.', '사진 좀 찍고 주세요.', '사진 좀 찍을 주세요.', '사진 좀 찍지 마세요.'],
        answer: 0,
        explain: 'V + -아/어 주세요 = Hãy làm V giúp tôi (찍다 → 찍어 주세요).'
      },
      {
        type: 'Liệt kê lý do -고',
        q: '"Đảo Jeju phong cảnh đẹp VÀ hải sản ngon" — nối 2 tính từ bằng:',
        options: ['경치가 아름답고 해산물이 맛있어요.', '경치가 아름답지만 해산물이 맛있어요.', '경치가 아름다워서 해산물이 맛있어요.', '경치가 아름답거나 해산물이 맛있어요.'],
        answer: 0,
        explain: 'Liệt kê 2 ưu điểm cùng chiều dùng -고.'
      },
      {
        type: 'Giới thiệu địa điểm',
        q: '"Nếu đến Hàn Quốc thì nhất định hãy thử đi đảo Jeju nhé!" dùng mẫu câu nào?',
        options: ['한국에 오면 제주도에 꼭 가 보세요.', '한국에 오면 제주도에 갔어요.', '한국에 오면 제주도에 가지 마세요.', '한국에 오면 제주도에 갈까요?'],
        answer: 0,
        explain: 'V + -아/어 보세요 = Hãy thử làm V xem sao!'
      },
      {
        type: 'Từ vựng du lịch',
        q: 'Cặp từ "여권" và "숙소" có nghĩa là:',
        options: ['Hộ chiếu – Chỗ ở (khách sạn/homestay)', 'Vé máy bay – Hành lý', 'Bản đồ – Máy ảnh', 'Quà lưu niệm – Biển'],
        answer: 0,
        explain: '여권 = hộ chiếu; 숙소 = nơi lưu trú; 비행기 표 = vé máy bay; 기념품 = quà lưu niệm.'
      },
      {
        type: 'Chia -아/어 주세요',
        q: 'Động từ "알려주다" (cho biết/chỉ đường) và "도와주다" (giúp đỡ) khi nhờ vả nói là:',
        options: ['알려 주세요 · 도와주세요', '알아 주세요 · 돕아 주세요', '알려 주어요 · 도와주어요', '알려 마세요'],
        answer: 0,
        explain: '도와주세요 (bất quy tắc ㅂ: 돕다 → 도와 + 주세요); 알려 주세요 (cho tôi biết với).'
      },
      {
        type: 'Tổng hợp du lịch',
        q: 'Muốn hỏi "Ở đây có địa điểm du lịch nào nổi tiếng không?":',
        options: ['여기에 유명한 관광지가 있어요?', '여기에 관광지가 얼마예요?', '여기가 누구예요?', '관광지가 어디에 먹어요?'],
        answer: 0,
        explain: '유명한 관광지 = địa điểm du lịch nổi tiếng.'
      }
    ],
    reading: {
      kr: '베트남에 여행을 오면 다낭에 꼭 가 보세요. 다낭은 바다가 아주 아름답고 맛있는 음식도 많아요. 사진 찍기 좋은 곳도 정말 많아서 가족 여행에 딱 좋아요.',
      vi: 'Nếu đến Việt Nam du lịch nhất định hãy thử đi Đà Nẵng nhé. Đà Nẵng có biển rất đẹp và cũng nhiều món ăn ngon. Nơi chụp ảnh đẹp cũng rất nhiều nên cực kỳ hợp cho du lịch gia đình.',
      sentences: [
        { kr: '베트남에 여행을 오면 다낭에 꼭 가 보세요.', vi: 'Nếu đến Việt Nam du lịch nhất định hãy thử đi Đà Nẵng nhé.' },
        { kr: '다낭은 바다가 아주 아름답고 맛있는 음식도 많아요.', vi: 'Đà Nẵng có biển rất đẹp và cũng có nhiều món ăn ngon.' },
        { kr: '사진 찍기 좋은 곳도 정말 많아서 가족 여행에 딱 좋아요.', vi: 'Nơi chụp ảnh đẹp cũng rất nhiều nên cực hợp cho du lịch gia đình.' }
      ],
      questions: [
        {
          q: '이 사람은 베트남의 어느 도시를 추천해요?',
          options: ['하노이', '다낭', '호찌민', '나트랑'],
          answer: 1,
          explain: '"다낭에 꼭 가 보세요." = Đà Nẵng.'
        },
        {
          q: '다낭의 장점이 아닌 것은?',
          options: ['바다가 아름다워요', '맛있는 음식이 많아요', '사진 찍기 좋은 곳이 많아요', '눈이 많이 와요'],
          answer: 3,
          explain: 'Đoạn văn không nói có tuyết rơi (눈이 많이 와요).'
        },
        {
          q: 'Cụm "꼭 가 보세요" có nghĩa là gì?',
          options: ['Nhất định hãy thử đi nhé', 'Đừng đi nhé', 'Đã từng đi rồi', 'Không thể đi'],
          answer: 0,
          explain: 'V + -아/어 보세요 = Hãy thử làm V.'
        }
      ]
    },
    writing: {
      drills: [
        {
          tag: 'Nhờ giúp đỡ',
          prompt: 'Dịch: "Làm ơn chụp giúp tôi một tấm ảnh nhé."',
          hint: '사진 좀 찍어 주세요.',
          expected: ['사진 좀 찍어 주세요.', '사진을 좀 찍어 주세요.', '사진 한 장 찍어 주세요.'],
          explain: '찍다 + 어 주세요 → 찍어 주세요.'
        },
        {
          tag: 'Giới thiệu địa điểm',
          prompt: 'Dịch: "Nếu đến Hàn Quốc nhất định hãy thử đi đảo Jeju nhé."',
          hint: '한국에 오면 제주도에 꼭 가 보세요.',
          expected: ['한국에 오면 제주도에 꼭 가 보세요.', '한국에 가면 제주도에 꼭 가 보세요.'],
          explain: '-(으)면 (nếu) + -아/어 보세요 (hãy thử).'
        },
        {
          tag: 'Nhờ giúp đỡ',
          prompt: 'Dịch: "Làm ơn chỉ giúp tôi đường đến ga Seoul."',
          hint: '서울역 가는 길 좀 알려 주세요.',
          expected: ['서울역 가는 길 좀 알려 주세요.', '서울역 가는 길을 알려 주세요.'],
          explain: '알려 주세요 = hãy chỉ/cho tôi biết với.'
        }
      ],
      freePrompts: [
        {
          prompt: 'Viết 3 câu giới thiệu 1 địa điểm du lịch nổi tiếng ở Việt Nam hoặc Hàn Quốc cho bạn bè (dùng -고, -아/어 보세요).',
          keywords: ['여행', '보세요'],
          sample: '한국에 가면 부산에 꼭 가 보세요. 부산은 바다가 아름답고 해산물이 아주 맛있어요.'
        }
      ]
    }
  }
};
