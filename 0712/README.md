# VN-Index tháng 12/2026

Video TikTok dự kiến 75–90 giây, 1080 × 1920, 30 fps, đồ họa tài chính với màu chủ đạo `#8229e3`.

## Trạng thái sản xuất

Đang thực hiện bước duyệt giọng đọc. MP3 dùng VieNeu-TTS, giọng Ngọc Huyền (nữ miền Bắc). Chưa render MP4: theo yêu cầu trước đó của người dùng, cần duyệt MP3 trước khi tiếp tục.

- `Kichban.md`: lời dẫn rút gọn theo tám cảnh, giữ số liệu và các điều kiện trong kịch bản.
- `voiceover.txt`: lời dẫn dùng cho nội dung hiển thị.
- `voiceover-tts.txt`: lời dẫn có phiên âm VN-Index, Fed và LDR.
- `src/data/script.json`: nội dung từng cảnh và các câu dùng để tạo TTS.
- `src/data/voice-review-status.json`: trạng thái duyệt giọng.
- `scripts/generate-speech.py`: tạo MP3, lưu cache theo nội dung, không dùng giọng thay thế tự động.

Lời dẫn có câu: “Đây là quan điểm cá nhân, không phải khuyến nghị đầu tư.”

## Sau khi MP3 được duyệt

Căn phụ đề theo âm thanh được duyệt; hoàn thiện đồ họa thống kê, hoán đổi ngoại tệ, vùng hỗ trợ/kháng cự và hai kịch bản rủi ro. Nhạc nền sẽ được tạo bằng âm thanh tổng hợp nguyên gốc, đặt nhỏ hơn giọng đọc. Sau đó kiểm tra TypeScript, khung hình, đồng bộ âm thanh và render MP4 H.264.

Mã Remotion và các tiện ích trong thư mục là bản khởi tạo, đang chờ hoàn thiện nội dung và thời gian từ MP3 được duyệt; chưa phải bản dựng cuối cùng.
