# HangulNote — Ứng dụng học tiếng Hàn thông minh (Web & Mobile PWA)

Ứng dụng học tiếng Hàn toàn diện dành cho người Việt, kết hợp lộ trình **Tiếng Hàn Tổng hợp (Quyển 1–6)** và **Giáo trình Seoul+ (SNU 1A & 1B)**, hỗ trợ chạy trực tiếp trên web laptop và cài đặt làm app trên điện thoại Android / iOS (PWA).

## Tính năng nổi bật
- **Giáo trình & Checkpoint:** Khởi động Hangul, Quyển 1–6, Nguồn ngoài (Seoul+ 1A–1B), K-Culture Bite và bài Test 3 kỹ năng sau mỗi bài học.
- **Từ vựng & Cầu nối Hán-Hàn:** Hình ảnh minh họa, phát âm biến âm tự động, phân tích Hán-Việt + mạng từ cùng gốc, Naver Dictionary / Papago, SRS (SM-2).
- **Ngữ pháp 4 bước:** Công thức → Mẹo & Bẫy (Thanh trượt Kính ngữ + Tổng hợp mẹo TikTok/Facebook/YouTube) → Ví dụ → Luyện tập chấm ngay.
- **Phát âm & Đọc bài:** Bộ giải mã 6 quy tắc biến âm tức thì, biểu đồ thanh điệu Seoul, đọc bài theo mẫu & chấm từng âm tiết, Voice nói câu dài → dịch nghĩa.
- **Shadowing Phim & Show:** *Running Man (런닝맨)*, K-Drama song ngữ, gắn link YouTube hoặc video MP4 trực tiếp, tốc độ `0.5x–1.5x`, lặp A–B.
- **Luyện tập & TOPIK:** Trắc nghiệm sinh đề mới, Đặt câu cùng AI, Role-play nhập vai, 4 bộ đề TOPIK I & II + Gemini sinh thêm câu hỏi.
- **Đồng bộ đám mây:** Đăng nhập Google + Cloud Firestore (kèm `firestore.rules` bảo mật) và sao lưu JSON.

## Tự động cập nhật Web & App Điện thoại (GitHub Pages)
1. Đẩy thư mục này lên nhánh `main` của repository GitHub của bạn.
2. Vào **Settings → Pages → Source** chọn **GitHub Actions** (workflow `.github/workflows/deploy-pages.yml` đã có sẵn).
3. Mỗi khi sửa code và `git push`, cả website lẫn app PWA cài trên điện thoại tự động cập nhật!
