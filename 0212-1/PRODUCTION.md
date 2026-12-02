# Báo cáo sản xuất 0212-1

## Quy cách

- Lọc cổ phiếu theo phong cách Warren Buffett, 5 tiêu chí và danh sách tham khảo theo kịch bản.
- 1080 × 1920, 30 fps, 2042 frame = 68.067 giây; 8 cảnh, 21 bố cục, 26 cue phụ đề, 247 từ/tokens.
- Nền tím nhạt #F8F3FD, accent #8229e3; zoom/flash/blur ngắn, highlight theo lời, chuyển động nhịp khoảng 3 giây.

## Voice và căn lời

Ngọc Huyền / female_north, VieNeu-TTS 3.8.4 / v3 Turbo, ONNX CPU fp32. Giọng nữ miền Bắc được kiểm tra qua metadata preset; tempo 1,08, playback Remotion 1×. Voice 66.646729 giây; intro 0,2 giây, giữ cuối 1,2 giây để đọc lưu ý đầu tư.

SHA-256: `75a6e0c97db65db0a1f0a4615ea242cb4e9ee3ea65465a9f8044357ec161e620`. Root MP3 và MP3 phát trong video giống hệt byte. ROE, P/E, Warren Buffett và mã dùng phiên âm riêng; VNM đã đổi thành “vê nờ mờ” để rõ chữ N. ASR local large-v3-turbo nhận dạng đủ 8 mã sau điều chỉnh; tỷ lệ khớp từ 96.39%. Dữ liệu gốc và timestamp giữ trong `src/data/`.

| Đoạn voice | Offset | Thời lượng |
| --- | --- | --- |
| hook | 0.000s | 4.750s |
| roe | 4.890s | 6.826s |
| debt | 11.856s | 6.233s |
| profit | 18.229s | 6.380s |
| cashflow | 24.749s | 9.642s |
| valuation | 34.531s | 4.826s |
| candidates | 39.497s | 17.134s |
| closing | 56.771s | 9.876s |

## Nội dung hiển thị

1. ROE > 15%.
2. Nợ vay / vốn chủ sở hữu < 0,5 lần.
3. Có lãi ≥ 5 năm liên tiếp.
4. CFO / LNST ≥ 0,8.
5. P/E < 15.

8 mã được giữ đúng nhóm: VNM/SAB; HAH; DCM; NT2/QTP/TV1/TV2. Không truy vấn hoặc xác nhận dữ liệu tài chính hiện tại của các mã. Bảng ngành có nhãn sàng lọc sơ bộ/cần kiểm chứng; phần kết giữ lưu ý đầu tư đầy đủ và câu hỏi phân tích mã. Không thêm thông tin giá, hiệu suất hay chỉ số thực tế.

Các đường/pie/5 năm có lãi chỉ minh họa điều kiện, không phải số liệu doanh nghiệp cụ thể. Ảnh Buffett là tư liệu 2015 có provenance, không thể hiện ông khuyến nghị danh sách mã này. Các ảnh liên kết trong kịch bản không được sao chép.

## Timeline

| Cảnh | Thời gian | Frame (bao gồm) |
| --- | --- | --- |
| 01 · hook | 0.00–4.77s | 0–142 |
| 02 · roe | 4.77–11.73s | 143–351 |
| 03 · debt | 11.73–18.17s | 352–544 |
| 04 · profit | 18.17–24.43s | 545–732 |
| 05 · cashflow | 24.43–34.27s | 733–1027 |
| 06 · valuation | 34.27–39.23s | 1028–1176 |
| 07 · candidates | 39.23–56.67s | 1177–1699 |
| 08 · closing | 56.67–68.07s | 1700–2041 |

## Validation

TypeScript và 12 test đã đạt: hash voice, toàn bộ từ caption, timeline, thứ tự anchor, preset Ngọc Huyền, dấu điều kiện, nhóm mã, nhãn sơ bộ và ảnh Buffett. Đã rà cỡ chữ, toàn bộ 5 tiêu chí, bảng 8 mã và lưu ý; tăng cỡ chữ thẻ lưu ý trước render.

Báo cáo MP4 thực tế ở `out/audio-verification-0212-1.json`; ảnh trích ở `out/render-review.jpg`. README có lệnh tái tạo TTS, căn lời, render và đóng gói. Bản nguồn gồm ảnh/audio cục bộ, không gồm cache, model, node_modules hoặc video.

## Kết quả kiểm tra MP4

H.264/yuv420p, 1080 × 1920, 30 fps, 2.042 frame; video 68,067 giây, AAC 68,075 giây. Cả 8 cửa sổ âm thanh đạt; nền/residual thấp hơn voice khoảng 24.6–29.3 dB, tương quan nguồn tối thiểu 0.998275. Peak 0.489594, không có mẫu chạm giới hạn số.

Đã kiểm tra ảnh trích MP4: danh sách đủ 8 mã, highlight nhóm điện, cỡ chữ và toàn bộ lưu ý đầu tư ở khung cuối. Không có chữ phiên âm trong caption, không cắt mặt ảnh Buffett hoặc chữ ở bảng ngành.
