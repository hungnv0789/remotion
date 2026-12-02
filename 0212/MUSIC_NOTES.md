# Âm thanh và nhạc nền

Giọng, tốc độ 1× và phần kết của MP3 nguồn được giữ nguyên; gain phát 0,82. Không tạo TTS.

Nhạc electronic/news tension tự tổng hợp bằng bass, pad, arpeggio, kick và hi-hat; không dùng sample, bản ghi hoặc giai điệu có sẵn của bên thứ ba. Nền nhỏ hơn lời, fade đầu/cuối và ducking khi có lời; effect mở cũng được tổng hợp.

`calibrate-mix.py` căn nền theo RMS lời đang nói. `verify-media.py` đối chiếu âm thanh MP4 với nguồn, đo nền/residual ở từng cảnh và đỉnh tín hiệu. Kết quả tại `out/audio-verification-0212.json`.
