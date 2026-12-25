// HangulNote — Comprehensive Vietnamese-Korean Curriculum & Knowledge Base

export const HANGUL_STARTER = {
  vowels: [
    { ch: 'ㅏ', rom: 'a', tip: 'Mở miệng tự nhiên như chữ "a" tiếng Việt' },
    { ch: 'ㅓ', rom: 'eo', tip: 'Mở miệng dọc, thả lỏng môi (khác ㅗ tròn môi)' },
    { ch: 'ㅗ', rom: 'o', tip: 'Chu tròn môi rõ về phía trước như "ô" nhẹ' },
    { ch: 'ㅜ', rom: 'u', tip: 'Chu môi nhỏ như chữ "u"' },
    { ch: 'ㅡ', rom: 'eu', tip: 'Kéo khoé miệng sang hai bên, đọc "ư" gọn' },
    { ch: 'ㅣ', rom: 'i', tip: 'Căng khoé miệng như chữ "i"' },
    { ch: 'ㅐ', rom: 'ae', tip: 'Mở miệng rộng hơn ㅔ một chút (gần giống "e")' },
    { ch: 'ㅔ', rom: 'e', tip: 'Khẩu hình hẹp hơn ㅐ (gần giống "ê" mở)' }
  ],
  confusingPairs: [
    {
      pair: 'ㅓ vs ㅗ',
      words: ['커피 (cà phê)', '코피 (chảy máu cam)'],
      tip: 'ㅓ mở hàm dọc không chu môi; ㅗ phải chu môi tròn ngay từ đầu.'
    },
    {
      pair: 'ㄱ vs ㄲ vs ㅋ',
      words: ['가다 (đi)', '까다 (bóc)', '카메라 (máy ảnh)'],
      tip: 'ㄱ nhẹ không bật hơi · ㄲ căng dây thanh, dứt khoát · ㅋ bật luồng hơi mạnh (đặt tờ giấy trước miệng sẽ bay).'
    },
    {
      pair: 'ㅐ vs ㅔ',
      words: ['개 (con chó)', '게 (con cua)'],
      tip: 'Người Hàn hiện đại phát âm khá gần nhau, nhưng cần phân biệt kỹ khi viết chính tả.'
    }
  ]
};

export const HANJA_DB = {
  '학': { hanja: '學', hanViet: 'Học', meaning: 'học tập', related: ['학생 (học sinh)', '학교 (trường học)', '학원 (học viện)', '대학 (đại học)'] },
  '교': { hanja: '校', hanViet: 'Hiệu / Giáo', meaning: 'trường học, dạy học', related: ['학교 (trường học)', '교실 (lớp học)', '교수 (giáo sư)', '교육 (giáo dục)'] },
  '생': { hanja: '生', hanViet: 'Sinh', meaning: 'sinh ra, học trò', related: ['학생 (học sinh)', '선생님 (giáo viên)', '생일 (sinh nhật)', '생활 (sinh hoạt)'] },
  '한': { hanja: '韓', hanViet: 'Hàn', meaning: 'Hàn Quốc', related: ['한국 (Hàn Quốc)', '한국어 (tiếng Hàn)', '한식 (ẩm thực Hàn)', '한복 (Hanbok)'] },
  '국': { hanja: '國', hanViet: 'Quốc', meaning: 'đất nước', related: ['한국 (Hàn Quốc)', '외국 (nước ngoài)', '국제 (quốc tế)', '국적 (quốc tịch)'] },
  '어': { hanja: '語', hanViet: 'Ngữ', meaning: 'ngôn ngữ', related: ['한국어 (tiếng Hàn)', '외국어 (ngoại ngữ)', '단어 (từ vựng)', '언어 (ngôn ngữ)'] },
  '인': { hanja: '人', hanViet: 'Nhân', meaning: 'con người', related: ['한국인 (người Hàn)', '외국인 (người nước ngoài)', '인간 (nhân loại)', '인기 (nhân khí/nổi tiếng)'] },
  '식': { hanja: '食', hanViet: 'Thực', meaning: 'ăn uống, thức ăn', related: ['식당 (nhà hàng)', '음식 (ẩm thực)', '한식 (món Hàn)', '식사 (bữa ăn)'] },
  '당': { hanja: '堂', hanViet: 'Đường', meaning: 'nhà, sảnh', related: ['식당 (nhà hàng)', '강당 (giảng đường)', '성당 (nhà thờ)'] },
  '도': { hanja: '圖', hanViet: 'Đồ', meaning: 'sách vở, bản đồ', related: ['도서관 (thư viện)', '지도 (bản đồ)', '도서 (sách báo)'] },
  '서': { hanja: '書', hanViet: 'Thư', meaning: 'sách, viết', related: ['도서관 (thư viện)', '서점 (hiệu sách)', '독서 (đọc sách)', '교과서 (sách giáo khoa)'] },
  '관': { hanja: '館', hanViet: 'Quán', meaning: 'toà nhà, viện', related: ['도서관 (thư viện)', '박물관 (bảo tàng)', '미술관 (viện mỹ thuật)', '영화관 (rạp phim)'] },
  '회': { hanja: '會', hanViet: 'Hội', meaning: 'tụ họp, công ty', related: ['회사 (công ty)', '회의 (hội nghị)', '회식 (liên hoan)', '기회 (cơ hội)'] },
  '사': { hanja: '社', hanViet: 'Xã / Sự', meaning: 'tổ chức, công việc', related: ['회사 (công ty)', '회사원 (nhân viên công ty)', '사회 (xã hội)', '식사 (bữa ăn)'] },
  '원': { hanja: '員 / 院', hanViet: 'Viên / Viện', meaning: 'thành viên / học viện', related: ['회사원 (nhân viên)', '병원 (bệnh viện)', '학원 (học viện)', '공원 (công viên)'] },
  '병': { hanja: '病', hanViet: 'Bệnh', meaning: 'ốm đau', related: ['병원 (bệnh viện)', '질병 (bệnh tật)', '병실 (phòng bệnh)'] },
  '시': { hanja: '時', hanViet: 'Thời / Thị', meaning: 'thời gian / thành phố', related: ['시간 (thời gian)', '시계 (đồng hồ)', '도시 (đô thị)', '시장 (chợ)'] },
  '간': { hanja: '間', hanViet: 'Gian', meaning: 'khoảng không/thời gian', related: ['시간 (thời gian)', '공간 (không gian)', '인간 (con người)', '기간 (kỳ hạn)'] },
  '가': { hanja: '家', hanViet: 'Gia', meaning: 'gia đình, nhà', related: ['가족 (gia đình)', '가정 (gia đình)', '작가 (tác giả)', '전문가 (chuyên gia)'] },
  '족': { hanja: '族', hanViet: 'Tộc', meaning: 'họ hàng, nhóm', related: ['가족 (gia đình)', '민족 (dân tộc)', '만족 (mãn nguyện)'] },
  '전': { hanja: '電', hanViet: 'Điện', meaning: 'điện năng', related: ['전화 (điện thoại)', '지하철 (tàu điện ngầm)', '전자 (điện tử)'] },
  '화': { hanja: '話 / 化', hanViet: 'Thoại / Hoá', meaning: 'lời nói / văn hoá', related: ['전화 (điện thoại)', '대화 (đối thoại)', '문화 (văn hoá)', '영화 (điện ảnh)'] },
  '문': { hanja: '文', hanViet: 'Văn', meaning: 'chữ viết, văn hoá', related: ['문화 (văn hoá)', '문법 (ngữ pháp)', '질문 (câu hỏi)', '문학 (văn học)'] },
  '영': { hanja: '映', hanViet: 'Ảnh', meaning: 'chiếu hình', related: ['영화 (phim ảnh)', '영화관 (rạp phim)', '촬영 (quay phim)'] },
  '약': { hanja: '約 / 藥', hanViet: 'Ước / Dược', meaning: 'hẹn ước / thuốc', related: ['약속 (cuộc hẹn)', '예약 (đặt trước)', '약국 (hiệu thuốc)'] },
  '속': { hanja: '束', hanViet: 'Thúc', meaning: 'ràng buộc, giao ước', related: ['약속 (lời hứa/hẹn)', '고속 (cao tốc)'] },
  '연': { hanja: '練 / 聯', hanViet: 'Luyện / Liên', meaning: 'luyện tập / liên kết', related: ['연습 (luyện tập)', '연락 (liên lạc)', '연결 (liên kết)'] },
  '습': { hanja: '習', hanViet: 'Tập', meaning: 'ôn luyện', related: ['연습 (luyện tập)', '복습 (ôn tập)', '예습 (chuẩn bị bài)', '습관 (thói quen)'] },
  '준': { hanja: '準', hanViet: 'Chuẩn', meaning: 'chuẩn bị, tiêu chuẩn', related: ['준비 (chuẩn bị)', '기준 (tiêu chuẩn)', '수준 (trình độ)'] },
  '비': { hanja: '備', hanViet: 'Bị', meaning: 'trang bị, sẵn sàng', related: ['준비 (chuẩn bị)', '장비 (trang bị)', '경비 (kinh phí)'] },
  '경': { hanja: '經', hanViet: 'Kinh', meaning: 'trải qua, kinh tế', related: ['경험 (kinh nghiệm)', '경제 (kinh tế)', '경영 (kinh doanh)'] },
  '험': { hanja: '驗', hanViet: 'Nghiệm', meaning: 'kiểm chứng, trải nghiệm', related: ['경험 (kinh nghiệm)', '시험 (kỳ thi)', '실험 (thí nghiệm)'] }
};

export const INITIAL_LESSONS = [
  // Tiếng Hàn Tổng hợp Quyển 1
  { id: 'b1-1', book: '1', group: 1, num: 1, title: 'Bài 1: Giới thiệu (소개)', source: 'Tiếng Hàn Tổng hợp 1', topics: ['Quốc tịch & Nghề nghiệp', '은/는, 이에요/예요', 'Chào hỏi cơ bản'], topik: 'TOPIK I' },
  { id: 'b1-2', book: '1', group: 1, num: 2, title: 'Bài 2: Trường học (학교)', source: 'Tiếng Hàn Tổng hợp 1', topics: ['Đồ vật lớp học', '이/가, 있다/없다, 에', 'Căng hoá 학교 [학꾜]'], topik: 'TOPIK I' },
  { id: 'b1-3', book: '1', group: 1, num: 3, title: 'Bài 3: Sinh hoạt hằng ngày (일상생활)', source: 'Tiếng Hàn Tổng hợp 1', topics: ['Động từ sinh hoạt', '-습니다/-아/어요, 에서', 'Nối âm 한국어 [한구거]'], topik: 'TOPIK I' },
  { id: 'b1-4', book: '1', group: 2, num: 4, title: 'Bài 4: Ngày và thứ (날짜와 요일)', source: 'Tiếng Hàn Tổng hợp 1', topics: ['Số Hán-Hàn, ngày tháng', '에 (thời gian), 하고', 'Mũi hoá 작년 [장년]'], topik: 'TOPIK I' },
  { id: 'b1-5', book: '1', group: 2, num: 5, title: 'Bài 5: Công việc trong ngày (하루 일과)', source: 'Tiếng Hàn Tổng hợp 1', topics: ['Giờ giấc, số thuần Hàn', '부터~까지, -았/었-', 'Bật hơi hoá 좋다 [조타]'], topik: 'TOPIK I' },
  { id: 'b1-6', book: '1', group: 2, num: 6, title: 'Bài 6: Cuối tuần (주말)', source: 'Tiếng Hàn Tổng hợp 1', topics: ['Giải trí & sở thích', '-고 싶다, -(으)세요', 'Vòm hoá 같이 [가치]'], topik: 'TOPIK I' },
  // Tiếng Hàn Tổng hợp Quyển 2 (Đủ 15 bài chuẩn theo PDF Google Drive của bạn)
  { id: 'b2-1', book: '2', group: 1, num: 1, title: 'Bài 01: 만남 (Gặp gỡ)', source: 'Tiếng Hàn Tổng hợp 2 · tr.17', topics: ['Từ vựng mối quan hệ & thăm viếng (18 từ)', 'Ngữ pháp: 의, -(으)ㄹ 때, -아/어 주다', 'Văn hoá: Phép tắc thăm viếng nhà người Hàn'], topik: 'TOPIK I-II' },
  { id: 'b2-2', book: '2', group: 1, num: 2, title: 'Bài 02: 약속 (Hẹn gặp)', source: 'Tiếng Hàn Tổng hợp 2 · tr.37', topics: ['Lịch hẹn & thay đổi cuộc hẹn', 'Ngữ pháp: -(으)ㄹ 수 있다, -아/어서, -(으)니까', 'Văn hoá giữ đúng giờ hẹn'], topik: 'TOPIK I-II' },
  { id: 'b2-3', book: '2', group: 1, num: 3, title: 'Bài 03: 물건 사기 (2) (Mua sắm 2)', source: 'Tiếng Hàn Tổng hợp 2 · tr.57', topics: ['Đổi trả hàng & so sánh giá', 'Ngữ pháp: -아/어 보다, -(으)ㄴ/는 것 같다', 'Mua sắm tại Hàn Quốc'], topik: 'TOPIK I-II' },
  { id: 'b2-4', book: '2', group: 2, num: 4, title: 'Bài 04: 병원 (Bệnh viện)', source: 'Tiếng Hàn Tổng hợp 2 · tr.77', topics: ['Triệu chứng bệnh & khám bệnh', 'Ngữ pháp: -(으)면 안 되다, -아/어야 되다', 'Hệ thống y tế Hàn Quốc'], topik: 'TOPIK I-II' },
  { id: 'b2-5', book: '2', group: 2, num: 5, title: 'Bài 05: 편지 (Thư tín)', source: 'Tiếng Hàn Tổng hợp 2 · tr.97', topics: ['Viết thư & gửi bưu điện', 'Ngữ pháp: -기 때문에, -(으)ㄴ 후에', 'Văn hoá viết thư & thiệp'], topik: 'TOPIK I-II' },
  { id: 'b2-6', book: '2', group: 2, num: 6, title: 'Bài 06: 교통 (2) (Giao thông 2)', source: 'Tiếng Hàn Tổng hợp 2 · tr.117', topics: ['Hỏi đường & chuyển tuyến tàu điện', 'Ngữ pháp: -(으)로, -(으)려면', 'Giao thông công cộng Seoul'], topik: 'TOPIK II' },
  { id: 'b2-7', book: '2', group: 3, num: 7, title: 'Bài 07: 전화 (2) (Điện thoại 2)', source: 'Tiếng Hàn Tổng hợp 2 · tr.137', topics: ['Để lại lời nhắn & gọi công việc', 'Ngữ pháp: -(으)ㄹ게요, -는데', 'Phép lịch sự khi gọi điện'], topik: 'TOPIK II' },
  { id: 'b2-8', book: '2', group: 3, num: 8, title: 'Bài 08: 영화 (Phim ảnh)', source: 'Tiếng Hàn Tổng hợp 2 · tr.157', topics: ['Thể loại phim & cảm nhận', 'Ngữ pháp: -(으)ㄴ/는/(으)ㄹ định ngữ', 'Điện ảnh Hàn Quốc'], topik: 'TOPIK II' },
  { id: 'b2-9', book: '2', group: 3, num: 9, title: 'Bài 09: 휴일 (Ngày nghỉ)', source: 'Tiếng Hàn Tổng hợp 2 · tr.177', topics: ['Kế hoạch ngày lễ & giải trí', 'Ngữ pháp: -(으)려고 하다, -거나', 'Các ngày lễ lớn ở Hàn Quốc'], topik: 'TOPIK II' },
  { id: 'b2-10', book: '2', group: 3, num: 10, title: 'Bài 10: 외모 (Ngoại hình)', source: 'Tiếng Hàn Tổng hợp 2 · tr.197', topics: ['Miêu tả ngoại hình & trang phục', 'Ngữ pháp: -고 있다, -(으)ㄴ 편이다', 'Phong cách thời trang Hàn'], topik: 'TOPIK II' },
  { id: 'b2-11', book: '2', group: 4, num: 11, title: 'Bài 11: 여행 (Du lịch)', source: 'Tiếng Hàn Tổng hợp 2 · tr.217', topics: ['Đặt phòng & địa điểm nổi tiếng', 'Ngữ pháp: -(으)ㄴ 적이 있다, -기 전에', 'Du lịch Jeju & Busan'], topik: 'TOPIK II' },
  { id: 'b2-12', book: '2', group: 4, num: 12, title: 'Bài 12: 공공장소 (Nơi công cộng)', source: 'Tiếng Hàn Tổng hợp 2 · tr.237', topics: ['Nội quy & quy định công cộng', 'Ngữ pháp: -(으)면, -지 말다', 'Ý thức nơi công cộng'], topik: 'TOPIK II' },
  { id: 'b2-13', book: '2', group: 4, num: 13, title: 'Bài 13: 도시 (Đô thị)', source: 'Tiếng Hàn Tổng hợp 2 · tr.257', topics: ['So sánh thành phố & quê hương', 'Ngữ pháp: 보다, -아/어지다', 'Các thành phố lớn Hàn Quốc'], topik: 'TOPIK II' },
  { id: 'b2-14', book: '2', group: 4, num: 14, title: 'Bài 14: 계획 (Kế hoạch)', source: 'Tiếng Hàn Tổng hợp 2 · tr.277', topics: ['Dự định tương lai & ước mơ', 'Ngữ pháp: -(으)ㄹ 계획이다, -기로 하다', 'Lập kế hoạch học tập'], topik: 'TOPIK II' },
  { id: 'b2-15', book: '2', group: 4, num: 15, title: 'Bài 15: 한국 생활 (Cuộc sống tại Hàn Quốc)', source: 'Tiếng Hàn Tổng hợp 2 · tr.297', topics: ['Thích nghi đời sống & văn hoá', 'Ngữ pháp: -(으)ㄴ 지 되다, -게 되다', 'Kinh nghiệm sống tại Hàn'], topik: 'TOPIK II' },
  // Roadmap Quyển 3-6
  { id: 'b3-1', book: '3', group: 4, num: 1, title: 'Quyển 3: Giao tiếp trung cấp & Công việc', source: 'Tiếng Hàn Tổng hợp 3', topics: ['Phỏng vấn, thuyết trình', 'Gián tiếp -다고 하다', 'Đọc báo & viết đoạn'], topik: 'TOPIK II (Cấp 3)' },
  { id: 'b4-1', book: '4', group: 4, num: 1, title: 'Quyển 4: Văn hoá xã hội & Nghị luận', source: 'Tiếng Hàn Tổng hợp 4', topics: ['Biểu đồ TOPIK câu 53', 'Văn viết -는다/다', 'Thành ngữ Hán-Hàn'], topik: 'TOPIK II (Cấp 4)' },
  { id: 'b5-1', book: '5', group: 5, num: 1, title: 'Quyển 5–6: Học thuật & Cao cấp', source: 'Tiếng Hàn Tổng hợp 5–6', topics: ['Bài luận TOPIK câu 54', 'Bản tin & chuyên ngành', 'Sắc thái tinh tế'], topik: 'TOPIK II (Cấp 5–6)' },
  // Nguồn ngoài — Giáo trình Seoul+ (SNU 1A & 1B) bổ trợ trích từ PDF gốc
  { id: 'snu-1a', book: 'external', group: 1, num: 1, title: 'Seoul+ 1A — Quán cà phê, Tự giới thiệu & Sinh hoạt', source: '서울대 한국어+ 1A (Units 1–8)', topics: ['Phản xạ nghe tự nhiên', 'Đặt đồ uống chuẩn Seoul', 'Nối âm tốc độ thật'], topik: 'SNU 1A' },
  { id: 'snu-9', book: 'external', group: 1, num: 9, title: 'Seoul+ 1B (9단원): 병원 — Bệnh viện & Sức khoẻ', source: '서울대 한국어+ 1B · tr.22', topics: ['9-1. 집에서 쉬고 싶어요 (-고 싶다, bất quy tắc ㅡ)', '9-2. 약을 먹고 푹 쉬세요 (-(으)세요, -지 마세요)', 'Phát âm: Căng hoá (경음화 3)'], topik: 'SNU 1B' },
  { id: 'snu-10', book: 'external', group: 1, num: 10, title: 'Seoul+ 1B (10단원): 한국 생활 — Cuộc sống Hàn Quốc', source: '서울대 한국어+ 1B · tr.38', topics: ['10-1. 저는 한국 문화를 좋아합니다 (-ㅂ/습니다)', '10-2. 저는 작년 가을에 한국에 왔습니다', 'Phát âm: Mũi hoá (비음화 1)'], topik: 'SNU 1B' },
  { id: 'snu-11', book: 'external', group: 1, num: 11, title: 'Seoul+ 1B (11단원): 교통 — Giao thông & Kế hoạch', source: '서울대 한국어+ 1B · tr.54', topics: ['11-1. 방학에 부산에 가려고 해요 (-(으)려고 하다)', '11-2. 서울역에서 여기까지 10분쯤 걸립니다', 'Phát âm: 서울역 [서울력]'], topik: 'SNU 1B' },
  { id: 'snu-12', book: 'external', group: 1, num: 12, title: 'Seoul+ 1B (12단원): 전화 — Gọi điện & Hẹn gặp', source: '서울대 한국어+ 1B · tr.70', topics: ['12-1. 요즘 잘 지내지요? (-지요?, -지만)', '12-2. 약속이 있어서 못 갔어요 (-아서/어서)', 'Phát âm: Căng hoá (경음화 4)'], topik: 'SNU 1B' },
  { id: 'snu-16', book: 'external', group: 1, num: 16, title: 'Seoul+ 1B (16단원): 여행 — Du lịch Hàn Quốc', source: '서울대 한국어+ 1B · tr.134', topics: ['16-1. 여기에서 사진을 좀 찍어 주세요', '16-2. 시간이 있으면 여기에 꼭 가 보세요', 'Kính ngữ nhờ vả & gợi ý địa điểm'], topik: 'SNU 1B' }
];

export const INITIAL_VOCAB = [
  {
    id: 'v1', korean: '한국어', meaning: 'Tiếng Hàn Quốc', lessonId: 'b1-1', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🇰🇷', status: 'learning',
    hanja: [
      { char: '한', ...HANJA_DB['한'] },
      { char: '국', ...HANJA_DB['국'] },
      { char: '어', ...HANJA_DB['어'] }
    ],
    examples: [
      { kr: '저는 매일 한국어를 공부해요.', vi: 'Mỗi ngày tôi đều học tiếng Hàn.' },
      { kr: '한국어 발음이 정말 재미있어요.', vi: 'Phát âm tiếng Hàn thật sự rất thú vị.' }
    ],
    tip: 'Lưu ý nối âm ㄱ sang 어: đọc là [한구거], không đọc tách rời [한국-어].'
  },
  {
    id: 'v2', korean: '학생', meaning: 'Học sinh / Sinh viên', lessonId: 'b1-1', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🎓', status: 'mastered',
    hanja: [
      { char: '학', ...HANJA_DB['학'] },
      { char: '생', ...HANJA_DB['생'] }
    ],
    examples: [
      { kr: '민수 씨는 대학교 학생이에요.', vi: 'Minsu là sinh viên đại học.' },
      { kr: '교실에 학생들이 많아요.', vi: 'Trong lớp học có rất nhiều học sinh.' }
    ],
    tip: 'Căng hoá: ㄱ gặp ㅅ nên đọc căng thành [학쌩].'
  },
  {
    id: 'v3', korean: '학교', meaning: 'Trường học', lessonId: 'b1-2', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🏫', status: 'learning',
    hanja: [
      { char: '학', ...HANJA_DB['학'] },
      { char: '교', ...HANJA_DB['교'] }
    ],
    examples: [
      { kr: '아침 8시에 학교에 가요.', vi: 'Tôi đến trường lúc 8 giờ sáng.' },
      { kr: '우리 학교는 집에서 가까워요.', vi: 'Trường của chúng tôi gần nhà.' }
    ],
    tip: 'Quy tắc căng hoá kinh điển: 학교 → [학꾜].'
  },
  {
    id: 'v4', korean: '도서관', meaning: 'Thư viện (Đồ Thư Quán)', lessonId: 'b1-2', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '📚', status: 'learning',
    hanja: [
      { char: '도', ...HANJA_DB['도'] },
      { char: '서', ...HANJA_DB['서'] },
      { char: '관', ...HANJA_DB['관'] }
    ],
    examples: [
      { kr: '오후에 도서관에서 책을 읽어요.', vi: 'Buổi chiều tôi đọc sách ở thư viện.' },
      { kr: '도서관은 아주 조용해요.', vi: 'Thư viện rất yên tĩnh.' }
    ],
    tip: 'Nhớ gốc 관 (Quán = toà nhà lớn): 영화관 (rạp phim), 박물관 (bảo tàng).'
  },
  {
    id: 'v5', korean: '식당', meaning: 'Nhà hàng / Quán ăn (Thực Đường)', lessonId: 'b1-3', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🍜', status: 'new',
    hanja: [
      { char: '식', ...HANJA_DB['식'] },
      { char: '당', ...HANJA_DB['당'] }
    ],
    examples: [
      { kr: '이 한국 식당은 김치찌개가 맛있어요.', vi: 'Quán ăn Hàn Quốc này có canh kim chi rất ngon.' },
      { kr: '점심시간에 식당에 사람이 많아요.', vi: 'Vào giờ ăn trưa quán ăn có rất đông người.' }
    ],
    tip: 'Căng hoá: ㄱ gặp ㄷ đọc thành [식땅].'
  },
  {
    id: 'v6', korean: '회사원', meaning: 'Nhân viên công ty (Hội Xã Viên)', lessonId: 'b1-1', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '💼', status: 'new',
    hanja: [
      { char: '회', ...HANJA_DB['회'] },
      { char: '사', ...HANJA_DB['사'] },
      { char: '원', ...HANJA_DB['원'] }
    ],
    examples: [
      { kr: '제 언니는 서울에서 일하는 회사원이에요.', vi: 'Chị gái tôi là nhân viên công ty làm việc ở Seoul.' }
    ],
    tip: 'Gốc 원 (Viên) chỉ thành viên/nhân sự: 점원 (nhân viên cửa hàng), 공무원 (công chức).'
  },
  {
    id: 'v7', korean: '같이', meaning: 'Cùng nhau', lessonId: 'b1-6', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Phó từ', emoji: '🤝', status: 'learning',
    hanja: [],
    examples: [
      { kr: '주말에 같이 영화 보러 갈까요?', vi: 'Cuối tuần chúng ta cùng đi xem phim nhé?' },
      { kr: '친구와 같이 밥을 먹었어요.', vi: 'Tôi đã ăn cơm cùng với bạn.' }
    ],
    tip: 'Vòm hoá (구개음화): ㅌ gặp 이 biến đổi hoàn toàn thành [가치]!'
  },
  {
    id: 'v8', korean: '한국말', meaning: 'Tiếng Hàn (lời nói tiếng Hàn)', lessonId: 'b1-3', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🗣️', status: 'new',
    hanja: [
      { char: '한', ...HANJA_DB['한'] },
      { char: '국', ...HANJA_DB['국'] }
    ],
    examples: [
      { kr: '한국말을 정말 잘하시네요!', vi: 'Bạn nói tiếng Hàn giỏi thật đấy!' }
    ],
    tip: 'Mũi hoá (비음화): ㄱ đứng trước ㅁ biến thành ㅇ → [한궁말].'
  },
  {
    id: 'v9', korean: '좋다', meaning: 'Tốt, thích', lessonId: 'b1-5', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Tính từ', emoji: '✨', status: 'learning',
    hanja: [],
    examples: [
      { kr: '오늘 날씨가 정말 좋아요.', vi: 'Thời tiết hôm nay thật sự rất đẹp.' },
      { kr: '이 카페 분위기가 좋다.', vi: 'Không khí quán cà phê này thật tuyệt.' }
    ],
    tip: 'Bật hơi hoá: ㅎ gặp ㄷ thành ㅌ → 좋다 [조타]; còn gặp nguyên âm 좋아요 → ㅎ câm đọc [조아요].'
  },
  {
    id: 'v10', korean: '약속', meaning: 'Cuộc hẹn / Lời hứa (Ước Thúc)', lessonId: 'b1-6', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '📅', status: 'new',
    hanja: [
      { char: '약', ...HANJA_DB['약'] },
      { char: '속', ...HANJA_DB['속'] }
    ],
    examples: [
      { kr: '내일 저녁에 친구와 약속이 있어요.', vi: 'Tối mai tôi có hẹn với bạn.' },
      { kr: '약속 시간을 꼭 지켜야 해요.', vi: 'Nhất định phải giữ đúng giờ hẹn.' }
    ],
    tip: 'Căng hoá: ㄱ gặp ㅅ → [약쏙]. Cụm hay dùng: 약속을 지키다 (giữ lời hứa).'
  },
  {
    id: 'v11', korean: '연락', meaning: 'Liên lạc', lessonId: 'b2-1', book: 'Quyển 2', topikLevel: 2,
    partOfSpeech: 'Danh từ', emoji: '📱', status: 'new',
    hanja: [
      { char: '연', ...HANJA_DB['연'] }
    ],
    examples: [
      { kr: '도착하면 바로 연락해 주세요.', vi: 'Khi nào đến nơi hãy liên lạc ngay cho tôi nhé.' }
    ],
    tip: 'Lỏng hoá (유음화): ㄴ gặp ㄹ biến thành ㄹ+ㄹ → [열락]!'
  },
  {
    id: 'v12', korean: '준비', meaning: 'Sự chuẩn bị', lessonId: 'b2-2', book: 'Quyển 2', topikLevel: 2,
    partOfSpeech: 'Danh từ', emoji: '🎒', status: 'learning',
    hanja: [
      { char: '준', ...HANJA_DB['준'] },
      { char: '비', ...HANJA_DB['비'] }
    ],
    examples: [
      { kr: '토픽 시험을 열심히 준비하고 있어요.', vi: 'Tôi đang chăm chỉ chuẩn bị cho kỳ thi TOPIK.' }
    ],
    tip: 'Rất hay đi với 하다 (준비하다) trong ngữ cảnh thi cử, du lịch, phỏng vấn.'
  },
  {
    id: 'v13', korean: '경험', meaning: 'Kinh nghiệm / Trải nghiệm', lessonId: 'b2-2', book: 'Quyển 2', topikLevel: 2,
    partOfSpeech: 'Danh từ', emoji: '🌏', status: 'new',
    hanja: [
      { char: '경', ...HANJA_DB['경'] },
      { char: '험', ...HANJA_DB['험'] }
    ],
    examples: [
      { kr: '한국에서 일한 경험이 있어요.', vi: 'Tôi có kinh nghiệm làm việc ở Hàn Quốc.' }
    ],
    tip: 'Từ đắt giá cho bài phỏng vấn & bài viết TOPIK II.'
  },
  {
    id: 'v14', korean: '문화', meaning: 'Văn hoá', lessonId: 'b2-3', book: 'Quyển 2', topikLevel: 2,
    partOfSpeech: 'Danh từ', emoji: '🏮', status: 'new',
    hanja: [
      { char: '문', ...HANJA_DB['문'] },
      { char: '화', ...HANJA_DB['화'] }
    ],
    examples: [
      { kr: '한국 문화에 관심이 많아서 한국어를 배워요.', vi: 'Vì rất quan tâm đến văn hoá Hàn Quốc nên tôi học tiếng Hàn.' }
    ],
    tip: 'Cụm tự nhiên: 문화 차이 (khác biệt văn hoá), 문화 체험 (trải nghiệm văn hoá).'
  },
  {
    id: 'v15', korean: '시간', meaning: 'Thời gian', lessonId: 'b1-5', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '⏰', status: 'mastered',
    hanja: [
      { char: '시', ...HANJA_DB['시'] },
      { char: '간', ...HANJA_DB['간'] }
    ],
    examples: [
      { kr: '오늘 오후에 시간 있어요?', vi: 'Chiều nay bạn có thời gian không?' },
      { kr: '시간이 정말 빨리 지나가요.', vi: 'Thời gian trôi qua thật nhanh.' }
    ],
    tip: 'Phân biệt: 2시 (2 giờ đúng) vs 2시간 (khoảng thời gian 2 tiếng).'
  },
  {
    id: 'v16', korean: '영화', meaning: 'Phim ảnh (Điện Ảnh)', lessonId: 'b1-6', book: 'Quyển 1', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🎬', status: 'learning',
    hanja: [
      { char: '영', ...HANJA_DB['영'] },
      { char: '화', ...HANJA_DB['화'] }
    ],
    examples: [
      { kr: '어제 한국 영화를 보면서 쉐도잉했어요.', vi: 'Hôm qua tôi vừa xem phim Hàn vừa luyện shadowing.' }
    ],
    tip: 'Ghép với 관 → 영화관 (rạp chiếu phim).'
  },
  {
    id: 'v17', korean: '병원', meaning: 'Bệnh viện (Bệnh Viện)', lessonId: 'snu-9', book: 'Seoul+ 1B', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🏥', status: 'new',
    hanja: [
      { char: '병', ...HANJA_DB['병'] },
      { char: '원', ...HANJA_DB['원'] }
    ],
    examples: [
      { kr: '머리가 많이 아파서 병원에 갔어요.', vi: 'Vì đau đầu quá nên tôi đã đến bệnh viện.' },
      { kr: '약을 먹고 집에서 푹 쉬세요.', vi: 'Hãy uống thuốc và nghỉ ngơi thật khoẻ ở nhà nhé.' }
    ],
    tip: 'Trích từ SNU Korean+ 1B · 9단원 (병원). Nhớ cặp từ 병원 (bệnh viện) — 약국 (hiệu thuốc).'
  },
  {
    id: 'v18', korean: '서울역', meaning: 'Ga Seoul (Seoul Dịch)', lessonId: 'snu-11', book: 'Seoul+ 1B', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '🚆', status: 'new',
    hanja: [],
    examples: [
      { kr: '서울역에서 여기까지 10분쯤 걸립니다.', vi: 'Từ ga Seoul đến đây mất khoảng 10 phút.' }
    ],
    tip: 'Trích từ SNU Korean+ 1B · 11단원 (교통). Lưu ý phát âm đặc biệt của 역: 서울역 → [서울력] (thêm âm ㄴ + lỏng hoá)!'
  },
  {
    id: 'v19', korean: '전화', meaning: 'Điện thoại / Cuộc gọi (Điện Thoại)', lessonId: 'snu-12', book: 'Seoul+ 1B', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '📞', status: 'new',
    hanja: [
      { char: '전', ...HANJA_DB['전'] },
      { char: '화', ...HANJA_DB['화'] }
    ],
    examples: [
      { kr: '약속이 있어서 전화를 못 받았어요.', vi: 'Vì có hẹn nên tôi đã không nghe điện thoại được.' }
    ],
    tip: 'Trích từ SNU Korean+ 1B · 12단원 (전화). Cụm hay dùng: 전화를 걸다 (gọi), 전화를 받다 (nghe máy).'
  },
  {
    id: 'v20', korean: '여행', meaning: 'Du lịch (Lữ Hành)', lessonId: 'snu-16', book: 'Seoul+ 1B', topikLevel: 1,
    partOfSpeech: 'Danh từ', emoji: '✈️', status: 'new',
    hanja: [],
    examples: [
      { kr: '방학에 부산으로 여행을 가려고 해요.', vi: 'Kỳ nghỉ tôi dự định đi du lịch Busan.' },
      { kr: '시간이 있으면 여기에 꼭 가 보세요.', vi: 'Nếu có thời gian nhất định hãy thử ghé nơi này nhé.' }
    ],
    tip: 'Trích từ SNU Korean+ 1B · 16단원 (여행).'
  }
];

export const GRAMMAR_LIST = [
  {
    id: 'g1',
    title: 'N + 은/는 vs N + 이/가',
    subtitle: 'Tiểu từ chủ đề vs Tiểu từ chủ ngữ',
    lesson: 'Quyển 1 · Bài 1–2',
    topikLevel: 1,
    formula: [
      'Danh từ có patchim + 은 / 이 (VD: 학생은, 책이)',
      'Danh từ không có patchim + 는 / 가 (VD: 저는, 사과가)',
      'Chú ý ngoại lệ: 저 + 가 → 제가, 나 + 가 → 내가, 누구 + 가 → 누가'
    ],
    irregularNote: 'Không dùng "저가" hay "나가" — bắt buộc biến đổi thành 제가 / 내가.',
    trapCompare: {
      title: 'Bẫy hay nhầm nhất của người Việt: Khi nào dùng 은/는, khi nào dùng 이/가?',
      rows: [
        { item: 'Giới thiệu bản thân / Chủ đề chung', a: '저는 베트남 사람이에요. (Dùng 은/는)', b: 'Tránh dùng 제가 nếu không nhấn mạnh "chính tôi".' },
        { item: 'So sánh, đối chiếu 2 vế', a: '커피는 좋아하지만 차는 안 좋아해요.', b: 'Bắt buộc dùng 은/는 để tạo sắc thái tương phản.' },
        { item: 'Trả lời "Ai / Cái gì?" (Thông tin mới)', a: '누가 왔어요? → 민수 씨가 왔어요.', b: 'Dùng 이/가 để chỉ đích danh chủ thể.' },
        { item: 'Đi với 있다 / 없다 / 아니다 / 되다', a: '시간이 있어요. / 학생이 아니에요.', b: 'Ưu tiên dùng 이/가.' }
      ]
    },
    politenessSlider: {
      meaning: 'Tôi là người Việt Nam.',
      formal: { kr: '저는 베트남 사람입니다.', note: 'Trang trọng (-입니다) — dùng khi phỏng vấn, thuyết trình, gặp sếp lần đầu.' },
      polite: { kr: '저는 베트남 사람이에요.', note: 'Lịch sự thông dụng (-이에요/예요) — dùng hằng ngày với người lớn, đồng nghiệp, người lạ.' },
      casual: { kr: '나는 베트남 사람이야.', note: 'Thân mật (반말) — chỉ dùng với bạn bè bằng tuổi hoặc người nhỏ tuổi hơn thân thiết.' }
    },
    examples: [
      { kr: '저는 한국어를 공부하는 학생이에요.', vi: 'Tôi là học sinh đang học tiếng Hàn.' },
      { kr: '오늘 날씨가 정말 좋아요.', vi: 'Thời tiết hôm nay thật sự rất đẹp.' },
      { kr: '사과는 싸지만 딸기는 비싸요.', vi: 'Táo thì rẻ nhưng dâu tây thì đắt.' }
    ],
    exercises: [
      {
        q: '누가 한국 음식을 만들었어요? — 민수 씨___ 만들었어요.',
        options: ['은', '는', '이', '가'],
        answer: 3,
        explain: 'Trả lời câu hỏi "Ai (누가)?" cần tiểu từ chủ ngữ 이/가. "씨" không có patchim nên chọn 가.'
      },
      {
        q: '저는 커피___ 마시지만 녹차___ 안 마셔요.',
        options: ['이 / 가', '는 / 는', '가 / 는', '을 / 이'],
        answer: 1,
        explain: 'So sánh đối chiếu giữa cà phê và trà xanh → dùng cặp tiểu từ chủ đề 는 / 는.'
      },
      {
        q: '교실에 학생___ 많아요.',
        options: ['은', '는', '이', '가'],
        answer: 2,
        explain: 'Mô tả sự tồn tại/số lượng tại địa điểm dùng 이/가. "학생" có patchim ㅇ nên chọn 이.'
      }
    ]
  },
  {
    id: 'g2',
    title: 'N + 에 vs N + 에서',
    subtitle: 'Địa điểm tĩnh / đích đến vs Địa điểm hành động',
    lesson: 'Quyển 1 · Bài 2–3',
    topikLevel: 1,
    formula: [
      'Địa điểm + 에 + 있다 / 없다 / 살다 / 가다 / 오다 / 도착하다',
      'Địa điểm + 에서 + Động từ hành động (먹다, 공부하다, 일하다, 만나다...)',
      'Địa điểm + 에서 = "từ đâu" (VD: 베트남에서 왔어요)'
    ],
    irregularNote: 'Với 살다 (sống) có thể dùng cả 에 và 에서, nhưng ở sơ cấp TOPIK hay dùng 에 (서울에 살아요).',
    trapCompare: {
      title: 'So sánh tránh bẫy dịch word-by-word chữ "ở" trong tiếng Việt',
      rows: [
        { item: 'Ở thư viện (chỉ trạng thái đang ở đó)', a: '도서관에 있어요.', b: 'Không dùng 도서관에서 있어요.' },
        { item: 'Học bài ở thư viện (có hành động)', a: '도서관에서 공부해요.', b: 'Không dùng 도서관에 공부해요.' },
        { item: 'Đi đến trường (hướng di chuyển)', a: '학교에 가요.', b: 'Không dùng 학교에서 가요 (trừ khi nghĩa là "đi từ trường").' }
      ]
    },
    politenessSlider: {
      meaning: 'Tôi học tiếng Hàn ở thư viện.',
      formal: { kr: '도서관에서 한국어를 공부합니다.', note: 'Trang trọng (-합니다) — báo cáo, phát biểu.' },
      polite: { kr: '도서관에서 한국어를 공부해요.', note: 'Lịch sự thông dụng (-해요) — giao tiếp tự nhiên hằng ngày.' },
      casual: { kr: '도서관에서 한국어 공부해.', note: 'Thân mật (반말) — nói với bạn thân.' }
    },
    examples: [
      { kr: '저는 매일 아침 회사에 가요.', vi: 'Mỗi sáng tôi đều đi đến công ty.' },
      { kr: '친구와 식당에서 비빔밥을 먹었어요.', vi: 'Tôi đã ăn cơm trộn cùng bạn ở nhà hàng.' }
    ],
    exercises: [
      {
        q: '어제 카페___ 친구를 만났어요.',
        options: ['에', '에서', '을', '으로'],
        answer: 1,
        explain: '"Gặp bạn (만나다)" là hành động diễn ra tại quán cà phê → dùng 에서.'
      },
      {
        q: '지금 집___ 있어요.',
        options: ['에', '에서', '를', '하고'],
        answer: 0,
        explain: 'Đi với động từ trạng thái 있다 (ở đâu) luôn dùng 에.'
      }
    ]
  },
  {
    id: 'g3',
    title: 'V + 고 싶다',
    subtitle: 'Muốn làm gì đó',
    lesson: 'Quyển 1 · Bài 6',
    topikLevel: 1,
    formula: [
      'Ngôi thứ 1 (tôi) / Câu hỏi ngôi thứ 2 (bạn): V + 고 싶어요',
      'Ngôi thứ 3 (anh ấy / cô ấy): V + 고 싶어해요 (BẮT BUỘC thêm 어하다!)',
      'Phủ định: V + 고 싶지 않아요 / 안 + V + 고 싶어요'
    ],
    irregularNote: 'Tuyệt đối không dùng "-고 싶다" trực tiếp cho ngôi thứ 3! Phải dùng "-고 싶어해요".',
    trapCompare: {
      title: 'Bẫy ngôi thứ 3 & Cách nói lịch sự hơn',
      rows: [
        { item: 'Tôi muốn đi Hàn Quốc', a: '한국에 가고 싶어요.', b: 'Đúng — chủ ngữ ngôi thứ 1.' },
        { item: 'Em tôi muốn đi Hàn Quốc', a: '동생은 한국에 가고 싶어해요.', b: 'Sai nếu viết 동생은 가고 싶어요.' },
        { item: 'Quá khứ "đã từng muốn"', a: '한국 영화를 보고 싶었어요.', b: 'Chia quá khứ ở 싶다 → 싶었어요.' }
      ]
    },
    politenessSlider: {
      meaning: 'Tôi muốn ăn món Hàn Quốc.',
      formal: { kr: '한국 음식을 먹고 싶습니다.', note: 'Trang trọng (-습니다).' },
      polite: { kr: '한국 음식을 먹고 싶어요.', note: 'Lịch sự thông dụng (-어요).' },
      casual: { kr: '한국 음식 먹고 싶어.', note: 'Thân mật (반말).' }
    },
    examples: [
      { kr: '주말에 집에서 푹 쉬고 싶어요.', vi: 'Cuối tuần tôi muốn nghỉ ngơi thoải mái ở nhà.' },
      { kr: '민수 씨도 같이 가고 싶어해요.', vi: 'Minsu cũng muốn đi cùng nữa.' }
    ],
    exercises: [
      {
        q: '제 동생은 한국에서 유학하___ .',
        options: ['고 싶어요', '고 싶어해요', '고 싶습니다', '고 싶었어요'],
        answer: 1,
        explain: 'Chủ ngữ là ngôi thứ 3 ("제 동생" — em tôi) nên phải dùng -고 싶어해요.'
      }
    ]
  },
  {
    id: 'g4',
    title: '-아/어서 vs -(으)니까',
    subtitle: 'Vì... nên... (Phân biệt bẫy kinh điển TOPIK)',
    lesson: 'Quyển 2 · Bài 2',
    topikLevel: 2,
    formula: [
      '-아/어서: Nguyên nhân khách quan / trình tự thời gian. KHÔNG chia quá khứ trước -아서, KHÔNG đi với câu mệnh lệnh/rủ rê.',
      '-(으)니까: Nguyên nhân chủ quan / lý do rõ rệt. ĐƯỢC chia quá khứ (-았/었으니까) và ĐƯỢC đi với -(으)세요, -(으)ㄹ까요, -ㅂ시다!'
    ],
    irregularNote: 'Với câu cảm ơn/xin lỗi (감사합니다, 미안해요, 반갑습니다) LUÔN dùng -아/어서 (VD: 도와주셔서 감사합니다).',
    trapCompare: {
      title: 'Phân biệt -아/어서 và -(으)니까 trong 5 giây',
      rows: [
        { item: 'Vế sau là câu rủ rê / mệnh lệnh (-(으)세요, -자, -(으)ㄹ까요)', a: '날씨가 추우니까 옷을 따뜻하게 입으세요.', b: 'SAI nếu dùng 추워서 입으세요!' },
        { item: 'Lời cảm ơn / xin lỗi', a: '늦어서 정말 죄송합니다.', b: 'Không dùng 늦으니까 죄송합니다.' },
        { item: 'Chia thì quá khứ ở vế nguyên nhân', a: '밥을 많이 먹었으니까 배불러요.', b: 'Không viết 먹었어서!' }
      ]
    },
    politenessSlider: {
      meaning: 'Vì trời lạnh nên hãy mặc áo ấm nhé.',
      formal: { kr: '날씨가 추우니까 따뜻한 옷을 입으십시오.', note: 'Rất trang trọng.' },
      polite: { kr: '날씨가 추우니까 옷을 따뜻하게 입으세요.', note: 'Lịch sự, tự nhiên nhất.' },
      casual: { kr: '날씨 추우니까 옷 따뜻하게 입어.', note: 'Thân mật với bạn bè/người nhà.' }
    },
    examples: [
      { kr: '머리가 아파서 약을 먹었어요.', vi: 'Vì đau đầu nên tôi đã uống thuốc.' },
      { kr: '시간이 없으니까 택시를 탑시다.', vi: 'Vì không có thời gian nên chúng ta đi taxi đi.' }
    ],
    exercises: [
      {
        q: '오늘 비가 많이 오___ 우산을 꼭 가져가세요.',
        options: ['아서', '어서', '니까', '으니까'],
        answer: 2,
        explain: 'Vế sau là câu mệnh lệnh (-세요) nên bắt buộc dùng -(으)니까. "오다" không patchim → 오니까.'
      },
      {
        q: '늦___ 정말 미안해요.',
        options: ['어서', '으니까', '었어서', '았으니까'],
        answer: 0,
        explain: 'Câu xin lỗi (미안해요) luôn đi với -아/어서 và không chia quá khứ trước -어서 → 늦어서.'
      }
    ]
  },
  {
    id: 'g5',
    title: 'V + (으)ㄹ 수 있다 / 없다',
    subtitle: 'Có thể / Không thể làm gì',
    lesson: 'Quyển 2 · Bài 1',
    topikLevel: 2,
    formula: [
      'Gốc động từ có patchim + 을 수 있다/없다 (VD: 먹을 수 있어요)',
      'Gốc động từ không patchim hoặc patchim ㄹ + ㄹ 수 있다/없다 (VD: 갈 수 있어요, 만들 수 있어요)',
      'Lưu ý khoảng trắng (띄어쓰기): ㄹ + [cách] + 수 + [cách] + 있어요!'
    ],
    irregularNote: 'Căng hoá tự động: -ㄹ 수 đọc căng là [-ㄹ 쑤] (VD: 할 수 있어요 → [할 쑤 이써요]).',
    trapCompare: {
      title: 'Lỗi khoảng trắng (띄어쓰기) hay mất điểm ở TOPIK',
      rows: [
        { item: 'Viết đúng chuẩn 띄어쓰기', a: '한국어를 말할 수 있어요.', b: 'Phải có khoảng trắng trước và sau "수".' },
        { item: 'Phân biệt với 못 (không thể)', a: '시간이 없어서 갈 수 없어요 = 못 가요.', b: '못 ngắn gọn hơn trong văn nói hằng ngày.' }
      ]
    },
    politenessSlider: {
      meaning: 'Tôi có thể nói một chút tiếng Hàn.',
      formal: { kr: '한국어를 조금 말할 수 있습니다.', note: 'Trang trọng — dùng khi phỏng vấn.' },
      polite: { kr: '한국어를 조금 말할 수 있어요.', note: 'Lịch sự thông dụng.' },
      casual: { kr: '한국어 조금 말할 수 있어.', note: 'Thân mật.' }
    },
    examples: [
      { kr: '매운 음식을 잘 먹을 수 있어요?', vi: 'Bạn có thể ăn tốt đồ ăn cay không?' },
      { kr: '내일은 회의가 있어서 만날 수 없어요.', vi: 'Ngày mai tôi có cuộc họp nên không thể gặp được.' }
    ],
    exercises: [
      {
        q: '저는 김치찌개를 만들___ .',
        options: ['을 수 있어요', '수 있어요', 'ㄹ 수 있어요', '는 수 있어요'],
        answer: 2,
        explain: 'Gốc động từ có patchim ㄹ (만들다) giữ nguyên ㄹ và cộng 수 있어요 → 만들 수 있어요.'
      }
    ]
  }
];

export const INITIAL_SCENES = [
  {
    id: 'scene-goblin',
    title: '도깨비 (Goblin) — Lời thoại kinh điển ngày mưa',
    source: 'K-Drama · Kinh điển',
    level: 'Sơ - Trung cấp',
    youtubeId: '',
    backdrop: '🌧️',
    cultureNote: 'Cấu trúc "-아서 좋았다" tạo cảm giác hoài niệm sâu lắng, cực kỳ phổ biến trong phim Hàn.',
    lines: [
      { start: 0, end: 4, kr: '너와 함께한 시간 모두 눈부셨다.', vi: 'Tất cả khoảng thời gian ở bên em đều thật rực rỡ.' },
      { start: 4, end: 8, kr: '날이 좋아서, 날이 좋지 않아서,', vi: 'Vì ngày nắng đẹp, vì ngày chẳng đẹp trời,' },
      { start: 8, end: 12, kr: '날이 적당해서 모든 날이 좋았다.', vi: 'Vì ngày vừa vặn dịu êm, mọi ngày đều thật tuyệt vời.' }
    ]
  },
  {
    id: 'scene-cafe',
    title: 'Seoul Café Vlog — Đặt đồ uống như người bản xứ',
    source: 'Hội thoại đời sống · SNU 1A bổ trợ',
    level: 'Sơ cấp (TOPIK I)',
    youtubeId: '',
    backdrop: '☕',
    cultureNote: 'Ở Hàn Quốc, câu hỏi đầu tiên của nhân viên quán cà phê luôn là "드시고 가세요?" (Uống tại quán hay mang đi?).',
    lines: [
      { start: 0, end: 4, kr: '어서 오세요! 주문 도와드릴까요?', vi: 'Xin chào quý khách! Tôi có thể giúp bạn gọi món không?' },
      { start: 4, end: 8, kr: '아이스 아메리카노 한 잔 주세요.', vi: 'Cho tôi một ly Americano đá nhé.' },
      { start: 8, end: 12, kr: '매장에서 드시고 가시나요, 아니면 포장해 드릴까요?', vi: 'Quý khách dùng tại quán hay để tôi gói mang đi ạ?' },
      { start: 12, end: 16, kr: '여기서 마실게요. 영수증은 괜찮아요.', vi: 'Tôi sẽ uống ở đây. Hoá đơn thì không cần đâu ạ.' }
    ]
  },
  {
    id: 'scene-office',
    title: 'Itaewon / Công sở Hàn — Chào hỏi & Hẹn ăn trưa',
    source: 'K-Drama · Giao tiếp công sở',
    level: 'Trung cấp',
    youtubeId: '',
    backdrop: '🏢',
    cultureNote: 'Câu "점심 같이 드실래요?" là cách mời đồng nghiệp/cấp trên ăn trưa lịch sự và rất tự nhiên.',
    lines: [
      { start: 0, end: 4, kr: '팀장님, 오늘 점심 같이 드실래요?', vi: 'Trưởng nhóm ơi, trưa nay anh/chị ăn trưa cùng không ạ?' },
      { start: 4, end: 8, kr: '좋아요! 회사 앞에 새로 생긴 한국 식당에 가 볼까요?', vi: 'Được đấy! Chúng ta thử đến quán ăn Hàn mới mở trước công ty nhé?' },
      { start: 8, end: 12, kr: '네, 거기 김치찌개가 정말 맛있다고 들었어요.', vi: 'Vâng, em nghe nói canh kim chi ở đó ngon lắm ạ.' }
    ]
  }
];

export const ROLEPLAY_SCENARIOS = [
  {
    id: 'rp-cafe',
    title: 'Gọi đồ tại quán cà phê Seoul',
    emoji: '☕',
    level: 'Sơ cấp',
    aiRole: 'Nhân viên quán cà phê (바리스타)',
    setting: 'Bạn bước vào một quán cà phê nhỏ ở Hongdae để gọi đồ uống và hỏi mật khẩu Wi-Fi.',
    targetWords: ['시간', '같이', '좋다'],
    opening: { kr: '어서 오세요! 오늘 어떤 음료로 준비해 드릴까요?', vi: 'Xin chào quý khách! Hôm nay bạn muốn gọi đồ uống nào ạ?' },
    sampleBestLine: '아이스 라떼 한 잔 주세요. 친구와 같이 여기서 잠깐 시간 보낼게요.',
    fallbackReplies: [
      { kr: '네, 알겠습니다! 여기서 드시고 가시나요?', vi: 'Vâng, tôi rõ rồi! Bạn dùng tại quán ạ?' },
      { kr: '좋아요! 창가 자리가 분위기가 아주 좋아요. 더 필요한 게 있으세요?', vi: 'Tuyệt lắm! Chỗ gần cửa sổ không khí rất đẹp. Bạn có cần thêm gì không?' },
      { kr: '와이파이 비밀번호는 영수증 아래에 있어요. 즐거운 시간 보내세요!', vi: 'Mật khẩu Wi-Fi ở dưới hoá đơn nhé. Chúc bạn có thời gian vui vẻ!' }
    ]
  },
  {
    id: 'rp-interview',
    title: 'Phỏng vấn công ty Hàn Quốc',
    emoji: '💼',
    level: 'Trung cấp',
    aiRole: 'Trưởng phòng nhân sự (인사팀장)',
    setting: 'Bạn đang giới thiệu bản thân, kinh nghiệm và lý do học tiếng Hàn với nhà tuyển dụng.',
    targetWords: ['한국어', '준비', '경험', '회사원'],
    opening: { kr: '안녕하세요. 먼저 간단하게 자기소개 부탁드립니다.', vi: 'Xin chào. Trước tiên mời bạn giới thiệu ngắn gọn về bản thân.' },
    sampleBestLine: '저는 한국어를 열심히 준비해 왔고, 한국 회사에서 일한 경험이 있습니다.',
    fallbackReplies: [
      { kr: '한국어를 정말 잘하시네요! 우리 회사에 지원한 이유가 무엇인가요?', vi: 'Bạn nói tiếng Hàn giỏi thật đấy! Lý do bạn ứng tuyển công ty chúng tôi là gì?' },
      { kr: '좋은 경험이네요. 입사 후 어떤 일을 가장 해 보고 싶으세요?', vi: 'Kinh nghiệm rất tốt. Sau khi vào làm bạn muốn thử công việc nào nhất?' },
      { kr: '답변 감사합니다. 좋은 결과로 곧 다시 연락드리겠습니다.', vi: 'Cảm ơn câu trả lời của bạn. Chúng tôi sẽ sớm liên lạc lại với kết quả tốt.' }
    ]
  },
  {
    id: 'rp-friend',
    title: 'Hẹn bạn Hàn đi ăn & xem phim cuối tuần',
    emoji: '🎬',
    level: 'Sơ - Trung cấp',
    aiRole: 'Bạn thân người Hàn (지수)',
    setting: 'Bạn nhắn tin rủ Jisu cuối tuần đi ăn quán Hàn rồi xem phim cùng nhau.',
    targetWords: ['약속', '식당', '영화', '연락'],
    opening: { kr: '안녕! 이번 주말에 특별한 약속 있어?', vi: 'Chào cậu! Cuối tuần này cậu có hẹn gì đặc biệt không?' },
    sampleBestLine: '주말에 시간 있어요! 같이 맛있는 식당에 가서 밥 먹고 영화 볼까요?',
    fallbackReplies: [
      { kr: '오, 너무 좋다! 몇 시쯤 만날까? 무슨 영화 보고 싶어?', vi: 'Ồ, hay quá! Mấy giờ gặp nhau nhỉ? Cậu muốn xem phim gì?' },
      { kr: '완전 찬성! 그럼 토요일 오후에 도착하면 바로 연락해 줘!', vi: 'Hoàn toàn đồng ý! Vậy chiều thứ Bảy tới nơi thì liên lạc ngay cho tớ nhé!' }
    ]
  }
];

export const WRITING_PROMPTS = [
  {
    id: 'w1',
    title: 'Giới thiệu thói quen học tiếng Hàn của tôi',
    level: 'Sơ cấp (TOPIK I)',
    guide: 'Viết 4–6 câu bằng đuôi lịch sự (-아/어요). Nêu lý do học tiếng Hàn, thời gian học mỗi ngày và mục tiêu của bạn.',
    keywords: ['한국어', '매일', '공부하다', '문화'],
    sampleAnswer: '저는 한국 문화에 관심이 많아서 한국어를 공부해요. 매일 아침 30분씩 단어를 외우고 발음을 연습해요. 주말에는 한국 영화를 보면서 쉐도잉도 해요. 앞으로 한국 친구들과 자연스럽게 이야기하고 싶어요.'
  },
  {
    id: 'w2',
    title: 'TOPIK II (Câu 53) — Biểu đồ mục đích học tiếng Hàn của sinh viên',
    level: 'TOPIK II (Cấp 3–4)',
    guide: 'Viết đoạn ngắn 150–250 ký tự bằng văn viết (-는다/다). Số liệu: 1. Tìm việc làm (48%), 2. Du lịch & Văn hoá (32%), 3. Du học (20%). Chú ý khoảng trắng (띄어쓰기) và liên từ.',
    keywords: ['조사 결과', '가장 높게 나타났다', '그 다음으로', '비해'],
    sampleAnswer: '대학생들의 한국어 학습 목적을 조사한 결과, 취업을 위해 공부한다는 응답이 48%로 가장 높게 나타났다. 그 다음으로 여행과 문화 체험이 32%를 차지했으며, 유학은 20%로 나타났다. 이를 통해 실용적인 목적의 학습자가 많음을 알 수 있다.'
  },
  {
    id: 'w3',
    title: 'Kế hoạch cuối tuần cùng bạn bè',
    level: 'Sơ cấp',
    guide: 'Viết đoạn văn 4–5 câu kể về cuộc hẹn cuối tuần của bạn (dùng -고 싶다, 에서, 같이).',
    keywords: ['주말', '약속', '식당', '영화'],
    sampleAnswer: '이번 주말에 친구와 약속이 있어요. 토요일 오후에 시내 식당에서 같이 한국 음식을 먹을 거예요. 밥을 먹은 후에 영화관에서 재미있는 영화를 보고 싶어요. 정말 기대돼요.'
  }
];

export const TOPIK_EXAMS = {
  topik1: {
    id: 'topik1',
    title: 'Đề thi thử TOPIK I (Cấp 1–2) — Rút gọn chuẩn cấu trúc',
    durationMinutes: 15,
    questions: [
      {
        id: 't1-q1', skill: 'Nghe (듣기)', audioText: '여기가 도서관이에요?',
        prompt: 'Nghe câu hỏi và chọn câu trả lời phù hợp nhất:',
        options: ['네, 도서관이에요.', '아니요, 학교에 가요.', '네, 책을 좋아해요.', '아니요, 학생이 많아요.'],
        answer: 0,
        explain: 'Câu hỏi: "여기가 도서관이에요?" (Đây là thư viện phải không?) → Trả lời đúng: "네, 도서관이에요." (Vâng, là thư viện ạ.)'
      },
      {
        id: 't1-q2', skill: 'Nghe (듣기)', audioText: '내일 오후에 시간이 있어요? 같이 영화 볼까요?',
        prompt: 'Người nói đang đề nghị làm gì vào chiều mai?',
        options: ['Đi học ở thư viện', 'Cùng đi xem phim', 'Đi ăn ở nhà hàng', 'Gặp nhân viên công ty'],
        answer: 1,
        explain: '"내일 오후에 시간이 있어요? 같이 영화 볼까요?" = Chiều mai bạn có thời gian không? Cùng xem phim nhé?'
      },
      {
        id: 't1-q3', skill: 'Đọc (읽기 · Ngữ pháp)',
        prompt: 'Chọn tiểu từ đúng điền vào chỗ trống: 저는 매일 도서관(   ) 한국어를 공부해요.',
        options: ['에', '에서', '으로', '하고'],
        answer: 1,
        explain: 'Địa điểm diễn ra hành động học (공부해요) bắt buộc dùng 에서.'
      },
      {
        id: 't1-q4', skill: 'Đọc (읽기 · Biến âm)',
        prompt: 'Cách phát âm đúng của từ "한국말" là gì?',
        options: ['[한국말]', '[한구말]', '[한궁말]', '[한군말]'],
        answer: 2,
        explain: 'Quy tắc mũi hoá (비음화): patchim ㄱ gặp phụ âm mũi ㅁ biến thành ㅇ → [한궁말].'
      },
      {
        id: 't1-q5', skill: 'Đọc (읽기 · Hiểu đoạn ngắn)',
        prompt: 'Đọc đoạn sau và chọn ý đúng: "저는 베트남 사람입니다. 한국 문화가 좋아서 한국어를 배웁니다. 매일 1시간씩 연습합니다."',
        options: ['Người viết sống ở Hàn Quốc 1 năm.', 'Người viết học tiếng Hàn vì thích văn hoá Hàn.', 'Người viết không thích luyện tập mỗi ngày.', 'Người viết là giáo viên tiếng Hàn.'],
        answer: 1,
        explain: '"한국 문화가 좋아서 한국어를 배웁니다" = Vì thích văn hoá Hàn Quốc nên tôi học tiếng Hàn.'
      }
    ]
  },
  topik2: {
    id: 'topik2',
    title: 'Đề thi thử TOPIK II (Cấp 3–4) — Đọc hiểu & Ngữ pháp + Viết 51',
    durationMinutes: 20,
    questions: [
      {
        id: 't2-q1', skill: 'Đọc (Ngữ pháp trung cấp)',
        prompt: '날씨가 많이 추워졌(   ) 따뜻한 옷을 꼭 챙겨 입으세요.',
        options: ['어서', '으니까', '지만', '도록'],
        answer: 1,
        explain: 'Vế sau là câu mệnh lệnh (-세요) và vế trước chia quá khứ (추워졌-) → bắt buộc dùng -(으)니까.'
      },
      {
        id: 't2-q2', skill: 'Đọc (Từ vựng Hán-Hàn)',
        prompt: 'Điền từ thích hợp: 새로운 회사에 지원하기 전에 면접을 철저히 (   ) 해야 한다.',
        options: ['약속', '준비', '도서관', '시간'],
        answer: 1,
        explain: '"면접을 철저히 준비해야 한다" = Trước khi ứng tuyển công ty mới cần chuẩn bị phỏng vấn thật kỹ.'
      },
      {
        id: 't2-q3', skill: 'Đọc (Chính tả & Biến âm)',
        prompt: 'Cặp từ nào áp dụng quy tắc Vòm hoá (구개음화)?',
        options: ['학교 → [학꾜]', '설날 → [설랄]', '같이 → [가치]', '국물 → [궁물]'],
        answer: 2,
        explain: '같이 → [가치] là vòm hoá (ㅌ + 이 → 치). 학교 là căng hoá, 설날 là lỏng hoá, 국물 là mũi hoá.'
      },
      {
        id: 't2-q4', skill: 'Viết (Câu 51 điền cụm trang trọng)',
        prompt: 'Hoàn thành thông báo: "이번 주 금요일에 한국어 말하기 대회가 열립니다. 참가를 원하는 학생은 수요일까지 (   ). (đăng ký / 신청하다)"',
        options: ['신청해', '신청하시기 바랍니다', '신청하고 싶어', '신청했어서'],
        answer: 1,
        explain: 'Trong thông báo câu 51 TOPIK II, mẫu trang trọng chuẩn nhất để đề nghị là "-시기 바랍니다".'
      }
    ]
  }
};

export const KCULTURE_BITES = [
  {
    tag: 'Văn hoá giao tiếp',
    title: 'Đừng dịch "Bạn" thành 당신!',
    body: 'Trong tiếng Hàn, gọi người lạ là "당신" rất dễ bị hiểu là khiêu khích hoặc chỉ dùng giữa vợ chồng. Hãy dùng "Tên + 씨" hoặc chức danh (선생님, 팀장님)!'
  },
  {
    tag: 'Từ lóng giới trẻ (신조어)',
    title: '꿀팁 (Kkul-tip) = Mẹo cực xịn',
    body: '꿀 (mật ong = cực ngon/xịn) + 팁 (tip). Người Hàn hay nói "한국어 공부 꿀팁!" (Mẹo học tiếng Hàn cực đỉnh!).'
  },
  {
    tag: 'Văn hoá công sở',
    title: '수고하셨습니다 — Câu cửa miệng khi tan làm',
    body: 'Khi kết thúc công việc hoặc buổi học, người Hàn nói "수고하셨습니다" (Bạn đã vất vả rồi). Nhưng lưu ý: chỉ dùng với đồng nghiệp/cấp dưới, với sếp lớn hãy dùng "고생 많으셨습니다" hoặc "먼저 들어가겠습니다".'
  }
];

export const INITIAL_NOTES = [
  {
    id: 'n1',
    title: 'Mẹo nhớ 3 quy tắc biến âm hay gặp nhất',
    content: '1. Nối âm: 한국어 → [한구거]\n2. Mũi hoá: 한국말 → [한궁말]\n3. Căng hoá: 학교 → [학꾜], 식당 → [식땅]',
    tag: 'Phát âm',
    createdAt: '2026-12-25'
  }
];

export const INITIAL_ERRORS = [
  {
    id: 'err-init-1',
    skill: 'Ngữ pháp',
    prompt: '어제 카페___ 친구를 만났어요.',
    userAnswer: '에',
    correctAnswer: '에서',
    explanation: 'Hành động "gặp bạn (만나다)" diễn ra tại địa điểm phải dùng 에서, không dùng 에.',
    source: 'Ngữ pháp · Bài 3',
    count: 1,
    resolved: false,
    createdAt: '2026-12-25'
  },
  {
    id: 'err-init-2',
    skill: 'Biến âm',
    prompt: 'Phát âm chuẩn của từ "같이"',
    userAnswer: '[가티]',
    correctAnswer: '[가치]',
    explanation: 'Quy tắc Vòm hoá (구개음화): patchim ㅌ gặp 이 biến đổi thành ㅊ → [가치].',
    source: 'Phát âm & Biến âm',
    count: 1,
    resolved: false,
    createdAt: '2026-12-25'
  }
];
