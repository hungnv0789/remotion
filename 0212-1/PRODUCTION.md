# Báo cáo sản xuất 0212-1 · pronunciation-v3

## Bản giọng đã duyệt

Video cập nhật sử dụng nguyên file `out/0212-1-pronunciation-v3.mp3` đã được người dùng duyệt. Không chạy lại TTS trong lần render này. MP3 tại thư mục gốc và bản trong public giống byte với file đã duyệt.

- Warren Buffett → **Wa Ren Búp Phét**.
- ROE → **Rờ o e**.
- VNM → **Vê Nờ Mờ**.
- Preset nguồn: Ngọc Huyền / female_north, VieNeu-TTS v3 Turbo, ONNX CPU; tempo tạo giọng 1,08, phát trong Remotion 1×.
- SHA-256 bản duyệt: `a1989caf21559c869c671f705e98a0c41b605adddf335c5c90bb279800d93c51`.
- Thời lượng nguồn duyệt 66.504125 giây; sau giải mã 66.504979 giây. Intro 0,2 giây, giữ cuối 1,2 giây.
- Chữ trên hình và caption giữ Warren Buffett, ROE và VNM, không thay bằng phiên âm.

## Quy cách và nội dung

1080 × 1920, 30 fps, 2038 frame = 67.933 giây. 8 cảnh, 21 bố cục nội dung, 24 cue phụ đề, 247 từ/tokens. Tông tím nhạt #F8F3FD, accent #8229e3, zoom/flash/blur ngắn và highlight theo lời.

Năm điều kiện giữ nguyên: ROE > 15%; nợ vay/vốn chủ < 0,5 lần; có lãi ≥ 5 năm; CFO/LNST ≥ 0,8; P/E < 15. Tám mã giữ đúng nhóm: VNM/SAB; HAH; DCM; NT2/QTP/TV1/TV2. Danh sách theo kịch bản, không truy vấn hoặc xác nhận dữ liệu tài chính hiện tại. Bảng và thẻ kết giữ lưu ý sàng lọc sơ bộ, cần kiểm chứng dữ liệu và phân tích thêm; không tạo giá hoặc chỉ số giả.

Ảnh Buffett là tư liệu 2015, có provenance/hash trong public/images; không gán phát ngôn chọn mã cho Buffett. Nhạc 108 BPM tự tổng hợp, không sample bên thứ ba.

## Đồng bộ

Đã nhận dạng lại âm thanh v3 tại máy bằng faster-whisper large-v3-turbo; tỷ lệ khớp văn bản 98.39%. Tạo lại timestamps, phụ đề và timeline theo đúng âm thanh đã duyệt. Hash nguồn được kiểm tra trước và sau căn lời.

| Cảnh | Thời gian | Frame (bao gồm) |
| --- | --- | --- |
| 01 · hook | 0.00–4.77s | 0–142 |
| 02 · roe | 4.77–11.77s | 143–352 |
| 03 · debt | 11.77–18.17s | 353–544 |
| 04 · profit | 18.17–24.67s | 545–739 |
| 05 · cashflow | 24.67–34.27s | 740–1027 |
| 06 · valuation | 34.27–39.23s | 1028–1176 |
| 07 · candidates | 39.23–56.37s | 1177–1690 |
| 08 · closing | 56.37–67.93s | 1691–2037 |

## Validation

TypeScript và 13 test đã đạt: nội dung audio/voice hash, toàn bộ từ caption, timestamps, thứ tự anchor, preset Ngọc Huyền, các phiên âm đã duyệt, dấu điều kiện, nhóm mã, notice, ảnh Buffett và hash nguồn trùng chính xác pronunciation-v3.

Kết quả kiểm tra MP4 sau render nằm trong `out/audio-verification-0212-1.json`; khung hình thực tế tại `out/render-review.jpg`. README có lệnh dựng lại từ assets. Phiên bản MP4/SRT riêng có hậu tố `pronunciation-v3` để phân biệt với video cũ. Bản trước cập nhật giữ tại thư mục `out/pronunciation-before-*`.

## Kết quả MP4 v3

H.264/yuv420p, 1080 × 1920, 30 fps, 2.038 frame; video 67,933 giây, AAC 67,947 giây. Cả 8 cửa sổ âm thanh đạt, tương quan với MP3 v3 tối thiểu 0.998399; nền/residual thấp hơn giọng 24.9–29.3 dB. Peak 0.482971, không có mẫu chạm giới hạn số.

Đã xem khung hình trích MP4: nội dung, bảng 8 mã, phụ đề mới và khung cuối rõ nét. Kiểm tra lại hash của file được duyệt, MP3 gốc dự án và bản phát trong public đều trùng nhau.
