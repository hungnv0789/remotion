# Báo cáo sản xuất 2911

## Quy cách

- Chủ đề: VN-Index giảm 3,42%, nhịp hồi 1,49%, thuế quan và câu hỏi bắt đáy.
- Video 1080 × 1920, 30 fps, 2751 frame = 91.700 giây; 8 cảnh, 23 bố cục, 35 cue phụ đề, 333 từ/tokens.
- Nền tím nhạt #F8F3FD, accent #8229e3; số giảm màu đỏ, số hồi phục xanh teal. Chuyển cảnh zoom/flash/blur ngắn, motion theo nhịp khoảng 3 giây.

## Voice-over

Tạo mới bằng VieNeu-TTS 3.8.4 / v3 Turbo, ONNX CPU fp32, preset **Ngọc Huyền**, **Nữ · Bắc · Giọng đọc tự nhiên**, alias **female_north**. Tempo 1,08; Remotion playbackRate 1×. Voice đầy đủ 90.671813 giây, MP3 160 kbps, 48 kHz; intro 0,2 giây, giữ cuối 0,8 giây.

SHA-256: `883dee28b7077d205ce41d7eb99d4abf20cc624e4d5f48f9a554608faae2380a`. Root `2911.mp3` và file phát trong composition giống hệt byte. `speech` phiên âm VN-Index thành “vi en in đếch”, viết số thành chữ; `text` và caption giữ cách viết chuẩn. Script được giữ đầy đủ, gồm CTA và mốc tháng 4/2025.

| Đoạn TTS | Offset voice | Thời lượng |
| --- | --- | --- |
| hook | 0.000s | 11.285s |
| tariffs | 11.425s | 10.240s |
| selloff | 21.805s | 10.015s |
| rebound | 31.960s | 18.613s |
| experience | 50.713s | 8.232s |
| taxscope | 59.085s | 10.605s |
| support | 69.829s | 11.202s |
| closing | 81.171s | 9.500s |

## Căn lời và hình ảnh

ASR local large-v3-turbo, timestamp từng từ; tỷ lệ khớp sau chuẩn hóa 94.69%. Đã rà nhận dạng các giá trị 3,42%, 1,49%, 35%, 20%, 1.600, Mục 301, ngày 22/7 và tháng 4/2025. Dữ liệu gốc tại `transcription.json`, caption chuẩn tại `voiceover.json`.

Đồ thị là minh họa, có nhãn nhận diện; không tạo chuỗi giá/khối lượng giao dịch thực tế hoặc mã cổ phiếu giả. 1.600 điểm là vùng kỳ vọng, không thể hiện mức sàn chắc chắn. 35% → 20% gắn điều kiện đạt thỏa thuận; phần “bao gồm/cộng thêm” giữ ngôn ngữ có thể. Không cộng số giảm/tăng ở hai phiên để tính lợi nhuận ròng. Cảnh cuối nhắc không vội bắt đáy chỉ vì một phiên hồi và đặt câu hỏi bình luận.

## Timeline

| Cảnh | Thời gian | Frame (bao gồm) |
| --- | --- | --- |
| 01 · hook | 0.00–11.23s | 0–336 |
| 02 · tariffs | 11.23–21.57s | 337–646 |
| 03 · selloff | 21.57–31.60s | 647–947 |
| 04 · rebound | 31.60–50.37s | 948–1510 |
| 05 · experience | 50.37–58.80s | 1511–1763 |
| 06 · taxscope | 58.80–69.53s | 1764–2085 |
| 07 · support | 69.53–81.03s | 2086–2430 |
| 08 · closing | 81.03–91.70s | 2431–2750 |

## Validation

TypeScript và 9 test đã đạt: hash/audio, timeline, toàn bộ từ caption, thứ tự anchor, music level và preset Ngọc Huyền nữ miền Bắc. Đã xem các khung đầu/cuối, diacritics, số lớn và vùng an toàn TikTok. Nhạc 108 BPM tự tổng hợp, không sample bên thứ ba.

Báo cáo MP4 thực tế tại `out/audio-verification-2911.json`; các khung trích tại `out/render-review.jpg`. README có lệnh dựng lại, tạo TTS, căn lời và đóng gói. `out/2911-source.zip` chứa mã nguồn và assets đầy đủ.

## Kết quả kiểm tra MP4

H.264/yuv420p, 1080 × 1920, 30 fps, 2.751 frame; thời lượng hình 91,700 giây, AAC 91,712 giây. Cả 8 cửa sổ âm thanh đạt: nền/residual thấp hơn giọng khoảng 23.6–29.3 dB, tương quan với voice gốc tối thiểu 0.997812. Peak 0.481842; không có mẫu chạm giới hạn số.

Đã rà các khung trích từ MP4, gồm −3,42% màu đỏ cạnh +1,49% xanh teal, điều kiện 35% → 20%, vùng kỳ vọng 1.600 và câu hỏi kết. Các caption vẫn ghi VN-Index, không ghi phiên âm TTS.
