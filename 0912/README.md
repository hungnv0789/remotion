# Làm sao biết một cổ phiếu đang đắt hay rẻ?

Dự án Remotion độc lập, 1080 × 1920, 30 fps, khoảng 65,9 giây. Phong cách Financial News / Motion Graphics, nền tím nhạt và màu chủ đạo `#8229e3`.

## Nội dung

Tám cảnh giải thích vì sao giá thấp chưa chắc rẻ, công thức P/E, tác động của triển vọng lợi nhuận, so sánh ngành/lịch sử/tăng trưởng, chất lượng doanh nghiệp và biên an toàn. Bản lời dẫn được rút gọn để phù hợp mục tiêu 60–75 giây.

Ví dụ A: giá 40.000 đồng, EPS 5.000 đồng, P/E 8. Ví dụ B: giá 60.000 đồng, EPS 3.000 đồng, P/E 20. Đây là hai doanh nghiệp giả định, không phải kết quả sàng lọc cổ phiếu thực tế. Các đồ thị tăng/giảm chỉ minh họa kịch bản. P/E không được diễn giải như số năm chắc chắn hoàn vốn.

Giọng Ngọc Huyền, nữ miền Bắc, VieNeu-TTS v3 Turbo. Video dùng nguyên MP3 đã được duyệt, tốc độ phát 1; hash lưu ở `src/data/approved-voice.json`. TTS đọc theo phiên âm, phụ đề giữ P/E, EPS và ROE. Không tạo lại giọng khi chỉ render hình ảnh.

Nhạc nền 108 BPM, sting và whoosh được tổng hợp bằng mã, không sử dụng bản ghi hay sample của bên thứ ba. Nhạc được giảm dưới giọng đọc, có ducking và fade. Đồ họa SVG/React được tạo riêng cho nội dung này.

## Cấu trúc

- `src/Root.tsx`: composition `StockValuation0912`, thời lượng theo audio.
- `src/MainVideo.tsx`: bố cục, chuyển cảnh, phụ đề và phối âm.
- `src/scenes/`: tám component cảnh riêng.
- `src/components/`: đồ họa P/E, ví dụ, biểu đồ, cân giá trị và UI.
- `src/config.ts`, `src/data/editorial.json`: theme, chữ, âm thanh, điểm đổi hình theo lời đọc.
- `src/data/script.json`: lời dẫn chuẩn, phiên âm và câu dùng cho TTS.
- `src/data/voiceover.json`: timestamp từng từ theo MP3 đã duyệt.
- `public/audio/0912/`: audio và manifest nguồn, hash, phối âm.
- `scripts/`: tạo giọng, nhận dạng/căn lời, render, kiểm tra và đóng gói.
- `tests/production.test.ts`: nguồn MP3, timeline, phụ đề, ví dụ định giá và nội dung cần giữ.
- `out/`: MP4 H.264, SRT, ảnh xem trước và báo cáo kiểm tra.

## Chạy dự án

Dùng Node.js 22 trở lên. Trong thư mục `0912`:

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run previews
npm run render
```

Video chính: `out/0912.mp4`. Phụ đề riêng: `out/0912.srt`. Các gói Remotion cùng phiên bản `4.0.541`. Nếu cần, đặt `REMOTION_BROWSER_EXECUTABLE` tới Chrome Headless Shell; nếu không có, Remotion có thể tải trình duyệt.

## Khi thay đổi âm thanh

Dùng môi trường Python riêng theo hai tệp `scripts/requirements-*.txt`. Chỉnh `script.json`, `voiceover.txt` và `voiceover-tts.txt` đồng bộ. Quy trình tạo mới:

```sh
python scripts/generate-speech.py --voice 'Ngọc Huyền' --tempo 1.08 --threads 3
# Nghe duyệt MP3 và ghi nhận hash của bản được duyệt trước khi tiếp tục.
python scripts/transcribe.py
python scripts/prepare-audio.py
python scripts/calibrate-mix.py
npm run typecheck
npm test
npm run previews
npm run render
python scripts/verify-media.py
python scripts/review-render.py
python scripts/package-source.py
```

`prepare-audio.py` kiểm tra MP3 trùng hash đã duyệt và timestamp thuộc đúng nguồn. Không dùng timestamp cũ cho âm thanh mới. Nhạc nền và phụ đề được tạo lại theo thời lượng audio; không ép cứng 60 giây.

## Kiểm tra bản xuất

Đã render H.264 1080 × 1920, 30 fps, 1.977 frame (65,9 giây), 25 đoạn phụ đề. TypeScript và 12 kiểm tra tự động đạt. Đã xem khung hình trích từ MP4 cho từng nhịp dựng. Nhạc nền trong các cửa sổ kiểm tra thấp hơn lời đọc khoảng 25–29 dB, không có mẫu âm thanh bị clipping. MP3 dùng trong video giữ nguyên hash của bản nghe đã duyệt. Báo cáo: `src/data/validation.json`, `out/audio-verification-0912.json`.
