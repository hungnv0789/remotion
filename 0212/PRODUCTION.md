# Báo cáo sản xuất 0212

- Chủ đề: Warren Buffett, Berkshire Hathaway, đầu tư giá trị và thiện nguyện.
- Audio `0212.mp3`, 53.590208 giây sau giải mã; giữ nguyên file, tốc độ và phần kết.
- SHA-256: `d082ab63d36d6143e9c6808313f90b5b3710305fbb66e519225e075e2ab80d0f`.
- Video 1080 × 1920, 30 fps, 1638 frame = 54.600 giây. Đệm mở 0,2 giây, giữ cuối 0,8 giây.
- 6 cảnh, 15 bố cục nội dung, 22 cue phụ đề, 216 từ/tokens.
- Tông tím nhạt #F8F3FD, accent #8229e3. Ảnh chân dung, thẻ số liệu, sơ đồ doanh nghiệp và cổ phiếu quyên góp; motion theo nhịp khoảng 3 giây.

## Căn lời và tài nguyên

ASR local CPU int8 bằng large-v3-turbo; tỷ lệ khớp từ 97.00%. Chuẩn hóa lỗi nhận dạng: giới tài chính, tượng đài, kiệt xuất, tiên tri xứ Omaha, triết lý đầu tư. Giữ Warren Buffett/Berkshire Hathaway và các mốc 96 tuổi, hơn 1.000 tỷ USD, gần 200 doanh nghiệp, hơn 76 tỷ USD theo lời dẫn. Không thêm thông tin ngoài lời đọc hoặc năm cho ngày 1/12.

Ảnh chân dung được tải từ Wikimedia Commons, tác giả USA International Trade Administration; dùng như ảnh tư liệu với pan/zoom và ghi nguồn. Link, quyền sử dụng và SHA-256 giữ trong `public/images/photo-credit.json`, ASSETS và CREDITS. Không tạo ảnh AI hoặc mô tả ảnh là sự kiện mới. Ảnh nằm trong bản nguồn để render offline.

Nhạc 108 BPM tự tổng hợp, không sample bên thứ ba. Bảng/sơ đồ phân biệt giá trị tập đoàn với tài sản cá nhân và giá trị cổ phiếu quyên góp; không thêm giá cổ phiếu hoặc ngày tháng không có trong lời.

## Timeline

| Cảnh | Thời gian | Frame (bao gồm) |
| --- | --- | --- |
| 01 · hook | 0.00–8.57s | 0–256 |
| 02 · announcement | 8.57–17.03s | 257–510 |
| 03 · berkshire | 17.03–26.17s | 511–784 |
| 04 · philosophy | 26.17–34.67s | 785–1039 |
| 05 · philanthropy | 34.67–45.67s | 1040–1369 |
| 06 · legacy | 45.67–54.60s | 1370–1637 |

## Validation

TypeScript và 9 test đã đạt: MP3 nguyên vẹn, timestamp, liên tục cảnh, caption không lặp/chồng, thứ tự anchor, mức nền và hash/provenance ảnh Buffett. Đã xem khung đầu/cuối để kiểm tra ảnh không cắt mặt, cỡ chữ, dấu tiếng Việt và vùng caption.

Báo cáo MP4 thực tế: `out/audio-verification-0212.json`. Khung trích từ MP4: `out/render-review.jpg`. README có lệnh tái tạo; mã nguồn, ảnh và audio nằm trong `out/0212-source.zip`.

## Kết quả kiểm tra MP4

H.264/yuv420p, 1080 × 1920, 30 fps, 1.638 frame; video 54,600 giây, AAC 54,613 giây. Cả 6 cửa sổ âm thanh đạt: nền/residual thấp hơn giọng khoảng 23.9–27.2 dB, tương quan với nguồn tối thiểu 0.997982. Peak 0.524414, không có mẫu chạm giới hạn số.

Đã rà ảnh trích từ MP4, gồm mặt Buffett không bị cắt, cỡ chữ, sơ đồ cổ phiếu quyên góp hơn 76 tỷ USD và khung kết rõ nét. Ảnh cục bộ khớp SHA-256 provenance.
