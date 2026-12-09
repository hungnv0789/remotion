# Làm sao biết một cổ phiếu đang đắt hay rẻ?

Dự án `0912`, video TikTok dự kiến 60–75 giây, 1080 × 1920, 30 fps. Phong cách Financial News / Motion Graphics, nền tím nhạt với màu chủ đạo `#8229e3`.

## Trạng thái

Đã tạo MP3 giọng Ngọc Huyền dài 64,88 giây để nghe duyệt theo yêu cầu duyệt giọng trước đây. Bản nghe: `out/0912-voice-review-v1.mp3`. Chưa render MP4; phần Remotion, phụ đề căn theo audio và nhạc nền sẽ được hoàn thiện sau khi giọng đọc được duyệt.

## Nội dung

- `Kichban.md`: lời dẫn rút gọn theo tám cảnh và ghi chú hình ảnh.
- `voiceover.txt`: lời dẫn chuẩn để hiển thị.
- `voiceover-tts.txt`: lời dẫn có phiên âm cho TTS.
- `src/data/script.json`: văn bản từng cảnh, câu dùng để tạo âm thanh.
- `src/data/pronunciation.json`: P/E → “Pê trên E”, EPS → “E pê ét”, ROE → “Rờ o e”.
- `src/data/visual-plan.json`: kế hoạch dựng cảnh, số liệu minh họa và các giới hạn cần hiển thị.
- `src/data/voice-review-status.json`: trạng thái duyệt MP3.
- `scripts/generate-speech.py`: tạo giọng Ngọc Huyền bằng VieNeu-TTS v3 Turbo, lưu cache từng cảnh.

Lời dẫn được rút gọn để giữ nhịp mục tiêu, giữ trọng tâm so sánh giá với lợi nhuận, tăng trưởng, chất lượng doanh nghiệp và biên an toàn. Ví dụ giá 40.000 / EPS 5.000 = P/E 8 và giá 60.000 / EPS 3.000 = P/E 20 sẽ được thể hiện bằng đồ họa; đây là số liệu giả định.

Nhạc nền dự kiến được tổng hợp nguyên gốc, không dùng sample của bên thứ ba và đặt nhỏ hơn giọng đọc. Không tạo biểu đồ như thể là dữ liệu thị trường thực tế.

## Tạo lại lời đọc

Dùng môi trường Python riêng với `scripts/requirements-voice.txt`. Cài dependencies Node bằng `npm ci` để có FFmpeg đi kèm Remotion, rồi chạy:

```sh
python scripts/generate-speech.py --voice 'Ngọc Huyền' --tempo 1.08 --threads 3
```

Kiểm tra MP3 trước khi căn phụ đề và render video. Thời gian từng cảnh sẽ theo lời đọc thực tế, không ép cứng theo mốc thời gian tham khảo trong kịch bản.
