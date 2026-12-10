# Vốn ngoại và áp lực lãi suất Mỹ

Video TikTok theo `1012.mp3`, 1080 × 1920, 30 fps, Financial News / Motion Graphics. Nền tím nhạt, màu chủ đạo `#8229e3`. Thời lượng theo toàn bộ âm thanh, khoảng 59,33 giây gồm 0,2 giây mở đầu và 0,8 giây giữ hình cuối.

## Nội dung và nguồn

Bảy cảnh: vốn ngoại rút ròng; Fed và lãi suất; sức hút tài sản USD; xu hướng tại châu Á; tác động tới Việt Nam; cân bằng lạm phát/tăng trưởng; câu hỏi chính sách cuối video. Đồ họa nhấn các mốc gần 5 tỷ USD, 0,25 điểm phần trăm và 2027, đồng thời giữ cách diễn đạt có điều kiện.

MP3 gốc được sao chép nguyên byte vào `public/audio/1012/1012.mp3`, phát tốc độ 1. Không tạo TTS. Nhận dạng giọng nói chạy cục bộ; chỉ chỉnh lỗi chính tả, tên Fed và thuật ngữ khi làm phụ đề. Không xác minh lại thông tin bên ngoài.

Sơ đồ dòng tiền, biểu tượng ngân hàng và đồ họa khu vực được tạo bằng SVG/React, có ghi rõ tính minh họa. Không sử dụng ảnh như thể là dữ liệu thị trường thật. Nhạc nền được tổng hợp nguyên gốc bằng mã, không dùng bản ghi hoặc sample bên thứ ba; có fade và giảm âm khi có lời đọc.

## Cấu trúc

- `src/Root.tsx`: composition `Finance1012`, 1080 × 1920, 30 fps.
- `src/MainVideo.tsx`: timeline, chuyển cảnh, chữ, phụ đề và phối âm.
- `src/components/Scene.tsx`, `Graphics.tsx`: spring/zoom, sơ đồ, biểu tượng và các bảng thông tin.
- `src/config.ts`: màu sắc, thương hiệu và đường dẫn âm thanh.
- `src/data/editorial.json`: nội dung và câu đánh dấu đổi hình của từng cảnh.
- `src/data/transcription.json`: nhận dạng gốc, timestamp từng từ và văn bản đã sửa lỗi nhận dạng.
- `src/data/production.json`: timeline và phụ đề căn theo âm thanh.
- `src/data/source-audio.json`: hash MP3 nguồn.
- `Kichban.md`, `voiceover.txt`: nội dung lời dẫn.
- `public/audio/1012/`: audio, nhạc nền, manifest phối âm.
- `scripts/`: nhận dạng, chuẩn bị timeline, render, kiểm tra và đóng gói.
- `tests/production.test.ts`: kiểm tra nguồn, thời lượng, caption và căn cảnh.
- `out/`: MP4 H.264, SRT, khung hình và báo cáo QA.

## Chạy dự án

Yêu cầu Node.js 22 trở lên. Từ thư mục `1012`:

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run previews
npm run render
```

Các gói Remotion cùng phiên bản `4.0.541`. Script render sử dụng Chrome Headless Shell hiện có hoặc để Remotion tải trình duyệt; có thể đặt `REMOTION_BROWSER_EXECUTABLE` nếu cần. Bản xuất chính: `out/1012.mp4`, phụ đề riêng: `out/1012.srt`.

## Khi sửa nội dung hoặc đổi MP3

Dùng môi trường Python riêng theo `scripts/requirements-align.txt`. Giữ văn bản hiển thị trùng lời đọc. `reviewedText` chỉ dùng sửa lỗi nhận dạng; các câu và giá trị phải bám âm thanh. Sau khi nhận dạng, phân cảnh và đặt anchor trong `editorial.json`, chạy:

```sh
python scripts/transcribe.py
# Sửa lỗi nhận dạng và phân cảnh dựa trên lời đọc thực tế.
python scripts/prepare.py
npm run typecheck
npm test
npm run previews
npm run render
python scripts/verify-media.py
python scripts/review.py --encoded
python scripts/package-source.py
```

Khi thay MP3, cập nhật có chủ đích hash trong `source-audio.json`, nhận dạng lại và căn lại toàn bộ timeline. `prepare.py` từ chối dùng timestamp có hash khác nguồn. Không kéo giãn phụ đề cũ để khớp bản thu mới.

## Kiểm tra bản xuất

Đã xuất H.264, 1080 × 1920, 30 fps, 1.780 frame (59,33 giây), 7 cảnh, 14 nhịp hình và 20 đoạn phụ đề. TypeScript và 6 kiểm tra tự động đạt. Đã xem khung hình trích từ MP4 ở từng nhịp dựng và khung hình cuối. Nhạc nền trong các cửa sổ kiểm tra thấp hơn giọng đọc khoảng 24–27 dB; không có mẫu âm thanh bị clipping. Câu cuối được đối chiếu thêm bằng mô hình nhận dạng thứ hai để kiểm tra nhịp kết thúc. Báo cáo: `src/data/validation.json` và `out/audio-verification-1012.json`.
