# Giọng đọc và bản phối

VieNeu-TTS 3.8.4 / v3 Turbo, ONNX CPU fp32, preset Ngọc Huyền (nữ miền Bắc), alias female_north. Số được viết thành chữ khi sinh tiếng; tên/mã dùng phiên âm từ `src/data/pronunciation.json`. Phụ đề giữ Warren Buffett, ROE, P/E và các mã nguyên dạng.

Các đoạn cùng giọng được ghép thành một voice 48 kHz, MP3 160 kbps; peak từng đoạn 0,87, khoảng nối 0,14 giây. Tempo 1,08 áp dụng khi tạo; Remotion phát 1×, gain 0,82. TTS manifest lưu thông số và hash.

Nhạc Financial News Cinematic/electronic 108 BPM được tổng hợp từ bass, pad, arpeggio, kick/hi-hat; không dùng sample thương mại. Nền có fade đầu/cuối và ducking theo lời. `calibrate-mix.py` căn theo RMS lời nói; `verify-media.py` đo trên MP4 thực tế ở từng cảnh. Kết quả tại `out/audio-verification-0212-1.json`.

Phiên âm bản v3 đã duyệt: Warren Buffett = “Wa Ren Búp Phét”; ROE = “Rờ o e”; VNM = “Vê Nờ Mờ”. Lần render cập nhật sử dụng nguyên file MP3 đã duyệt, không chạy lại bước sinh tiếng.
