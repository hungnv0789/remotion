# Giọng đọc và bản phối

Voice được tạo hoàn toàn bằng VieNeu-TTS v3 Turbo, preset Ngọc Huyền, nữ miền Bắc. Chuỗi VN-Index dùng phiên âm `vi en in đếch` khi sinh tiếng; chữ trên hình và phụ đề vẫn dùng VN-Index. Số và ngày trong `speech` được viết thành chữ để kiểm soát cách đọc.

Các câu cùng preset được ghép thành một file 48 kHz, peak từng cảnh chuẩn hóa 0,87, khoảng giữa cảnh 0,14 giây. Tempo 1,08 áp dụng một lần khi tạo voice; Remotion phát ở 1×, gain 0,82. Có WAV và MP3 đầy đủ. `tts-manifest.json` lưu preset, phiên âm, engine, tempo và hash.

Nhạc Financial News Cinematic/electronic tự tổng hợp từ bass, pad, arpeggio, kick và hi-hat; không dùng sample bên thứ ba. Có fade mở/kết và ducking khi có lời. `calibrate-mix.py` đặt nền thấp hơn RMS lời đang nói, có khoảng dự phòng mã hóa. Kết quả đối chiếu trên MP4 tại `out/audio-verification-2911.json`.
