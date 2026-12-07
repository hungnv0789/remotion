# VN-Index tháng 12/2026 – Cơ hội đảo chiều?

Dự án Remotion độc lập: 1080 × 1920, 30 fps, Financial News / Motion Graphics, nền tím nhạt với màu chủ đạo `#8229e3`. Thời lượng tự tính từ MP3, khoảng 83,83 giây với phiên bản hiện tại.

## Nội dung và âm thanh

Tám cảnh trình bày thống kê tháng 12, dòng tiền, Fed, thanh khoản NHNN, các vùng chỉ số và chiến lược có điều kiện. Lời dẫn được rút gọn để giữ nhịp dưới 90 giây. Đã bổ sung câu: “LDR là tỷ lệ dư nợ cho vay trên tổng tiền gửi của ngân hàng.” và “Đây là quan điểm cá nhân, không phải khuyến nghị đầu tư.”

Giọng Ngọc Huyền, nữ miền Bắc, VieNeu-TTS v3 Turbo. `0712.mp3` được sao chép nguyên byte vào `public/audio/0712/`; video phát tốc độ 1. Phụ đề giữ cách viết VN-Index, Fed, LDR, còn văn bản TTS sử dụng phiên âm tiếng Việt.

Nhạc nền 108 BPM, news sting và whoosh được tổng hợp bằng mã, không dùng bản ghi hoặc sample của bên thứ ba. Nhạc được giảm dưới giọng đọc, có ducking và fade. Các sơ đồ và biểu đồ SVG là minh họa; không phải dữ liệu giá thực tế. Hình tòa nhà là biểu tượng ngân hàng, không phải ảnh trụ sở.

## Cấu trúc

- `src/Root.tsx`: composition `VNIndexDecember2026` và thời lượng theo MP3.
- `src/MainVideo.tsx`: bố cục dọc, chuyển cảnh, phụ đề và phối âm.
- `src/scenes/`: tám component cảnh.
- `src/components/`: đồ họa, counter và UI dùng chung.
- `src/config.ts`, `src/data/editorial.json`: màu, chữ, tài nguyên và điểm đổi hình theo lời nói.
- `src/data/script.json`, `voiceover.txt`, `voiceover-tts.txt`: lời dẫn gốc hiển thị và phiên âm TTS.
- `src/data/voiceover.json`: timestamp từng từ, căn từ MP3 hiện tại.
- `tests/production.test.ts`: kiểm tra nguồn âm thanh, timeline, phụ đề và nội dung quan trọng.
- `public/audio/0712/`: audio và manifest nguồn, hash, thông số phối âm.
- `out/`: video H.264, SRT, khung hình xem trước và báo cáo kiểm tra.

## Chạy dự án

Yêu cầu Node.js 22 trở lên. Trong thư mục `0712`:

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run previews
npm run render
```

Bản render chính ở `out/0712.mp4`; phụ đề riêng ở `out/0712.srt`. Nếu trình duyệt không được tìm thấy, đặt `REMOTION_BROWSER_EXECUTABLE` hoặc để Remotion tải Chrome Headless Shell. Các gói Remotion cùng phiên bản `4.0.541`.

## Tạo lại giọng đọc và căn lời

Tạo môi trường Python riêng cho VieNeu-TTS và ASR theo hai tệp requirements trong `scripts/`. Không chạy lại TTS khi chỉ muốn render lại hình ảnh. Khi sửa lời đọc, chạy tuần tự:

```sh
python scripts/generate-speech.py --voice 'Ngọc Huyền' --tempo 1.08 --threads 3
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

`generate-speech.py` lưu cache theo nội dung và giọng đọc. Sửa cả `text`, `speech`, `speechParts` trong script JSON và cập nhật `voiceover.txt`/`voiceover-tts.txt` khi thay đổi lời dẫn. `prepare-audio.py` từ chối dùng timestamp của MP3 có hash khác; không tự kéo giãn phụ đề cũ cho âm thanh mới.

## Kiểm tra bản xuất hiện tại

Đã render MP4 H.264 1080 × 1920, 30 fps, 2.515 frame (83,83 giây), 30 đoạn phụ đề. TypeScript và 11 kiểm tra tự động đạt. Đã xem khung hình trích từ MP4, gồm định nghĩa LDR và lời lưu ý đầu tư. Âm thanh nền trong các cửa sổ kiểm tra thấp hơn giọng đọc khoảng 25–30 dB; không có mẫu âm thanh bị clipping. Báo cáo chi tiết ở `out/audio-verification-0712.json` và `src/data/validation.json`.
