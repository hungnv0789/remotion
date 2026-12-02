# 0212 · Warren Buffett — cuộc đời và di sản

Dự án Remotion độc lập dựng theo `0212.mp3`: **1080 × 1920, 30 fps**, nền tím nhạt #F8F3FD, màu nhấn #8229e3, Financial News / Motion Graphics. Giữ nguyên giọng, tốc độ và phần kết MP3; không tạo TTS. Thời lượng tự lấy từ audio, cộng 0,2 giây mở và 0,8 giây giữ cuối.

## Chạy dự án

Yêu cầu Node.js 22+.

```bash
cd 0212
npm ci
npm run dev
npm run typecheck
npm test
npm run previews
npm run render
```

Composition: `FinancialNews0212`. `previews` xuất SRT, báo cáo timeline và ảnh đầu/cuối cảnh. `render` tạo `out/0212.mp4` H.264/yuv420p kèm AAC. Có thể đặt `REMOTION_BROWSER_EXECUTABLE` để dùng Chromium cục bộ; Remotion có thể tải trình duyệt khi chạy lần đầu.

## Nội dung và cấu trúc

6 cảnh, 15 bố cục nội dung, 22 cue phụ đề: mở đầu, thông báo Berkshire Hathaway, hành trình doanh nghiệp, triết lý đầu tư, thiện nguyện và di sản cho đi.

- `src/Root.tsx`: composition, fps/kích thước và metadata thời lượng MP3.
- `src/MainVideo.tsx`: Sequence, font Việt, phụ đề, chuyển cảnh và audio.
- `src/config.ts`: màu, nhạc, ảnh, lời ghi nguồn và props mặc định.
- `src/data/editorial.json`: headline, số liệu, nhãn hình và anchor chuyển nội dung theo lời.
- `src/data/script.json`: lời dẫn đã sửa chính tả ASR; `transcription.json`: nhận dạng gốc; `voiceover.json`: timestamp từng từ.
- `src/scenes/`: component của mỗi phân cảnh.
- `src/components/BuffettPortrait.tsx`: khung ảnh Buffett, pan/zoom nhẹ và ghi ảnh tư liệu.
- `src/components/NewsGraphics.tsx`: sơ đồ, thẻ số liệu và minh họa doanh nghiệp.
- `public/images/`: ảnh chân dung cục bộ và metadata nguồn/hash.
- `public/audio/0212/`: MP3 nguyên bản, nhạc tổng hợp và manifest.

Ảnh chân dung từ Wikimedia Commons có thông tin sử dụng trong `ASSETS.md` và `CREDITS.md`; trên hình ghi ảnh tư liệu 2015. Không dùng ảnh như hình hiện trường hoặc một phát ngôn mới. Nội dung theo lời đọc; không thêm năm vào mốc 1/12, không thêm ngày sinh hoặc trích dẫn. Giá trị hơn 1.000 tỷ USD được gắn với tập đoàn, hơn 76 tỷ USD là cổ phiếu được quyên góp.

## Tái tạo căn lời và nhạc

Tài nguyên đã có sẵn để chạy bằng npm. Python chỉ cần khi đổi audio, chỉnh lời hoặc tạo lại nhạc:

```bash
python3 -m venv .venv-align
.venv-align/bin/pip install -r scripts/requirements-align.txt
.venv-align/bin/python scripts/transcribe.py
# Rà chính tả/tên riêng trong src/data/script.json.
.venv-align/bin/python scripts/prepare-audio.py
.venv-align/bin/python scripts/calibrate-mix.py
npm run typecheck
npm test
npm run previews
.venv-align/bin/python scripts/preview-contact.py
npm run render
.venv-align/bin/python scripts/verify-media.py
.venv-align/bin/python scripts/review-render.py
.venv-align/bin/python scripts/package-source.py
```

ASR xử lý tại máy, tải model nếu chưa có. Khi thay audio phải nhận dạng, căn lời và rà lại các anchor. Pipeline kiểm tra hash MP3 và timestamp; không cắt hoặc thay tốc độ file để khớp caption.

## Sản phẩm và kiểm tra

`out/0212.mp4`, `out/0212.srt`, `out/0212-mix.mp3`, `out/0212-source.zip`. 9 test kiểm tra nguồn MP3, timeline, caption, thứ tự anchor, mức nền và ảnh Buffett cùng provenance. `verify-media.py` đo đồng bộ với giọng nguồn, mức nền mỗi cảnh, peak, codec, kích thước, fps và số frame trên MP4 thực tế.

Xem `PRODUCTION.md`, `out/timing-report-0212.json`, `out/audio-verification-0212.json` và `out/render-review.jpg`. Bản nguồn chứa ảnh/audio cục bộ; không cần truy cập lại liên kết ảnh khi render.
