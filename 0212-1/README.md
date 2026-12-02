# 0212-1 · Lọc cổ phiếu theo phong cách Warren Buffett

Remotion độc lập, **1080 × 1920, 30 fps**, Financial News / Motion Graphics, nền tím nhạt #F8F3FD và accent #8229e3. Có 8 cảnh, 21 bố cục nội dung, 24 cue phụ đề; thời lượng theo voice-over thực tế.

Giọng **Ngọc Huyền**, nữ miền Bắc (`female_north`), tạo bằng **VieNeu-TTS v3 Turbo / ONNX CPU**. Nhạc Financial News Cinematic/electronic tự tổng hợp, nhỏ hơn giọng, không dùng sample bên thứ ba.

## Chạy và render

Yêu cầu Node.js 22+. Tài nguyên và timestamp đã có sẵn; không cần sinh TTS lại để xem/render.

```bash
cd 0212-1
npm ci
npm run dev
npm run typecheck
npm test
npm run previews
npm run render
```

Composition `BuffettScreen0212`. `previews` xuất SRT, timeline và ảnh đầu/cuối cảnh. `render` tạo `out/0212-1.mp4` H.264/yuv420p, AAC. Có thể đặt `REMOTION_BROWSER_EXECUTABLE` để chọn Chromium cục bộ; Remotion có thể tải trình duyệt khi chạy lần đầu.

## Nội dung và cấu trúc

- `src/Root.tsx`: composition, fps/kích thước và `calculateMetadata` đọc thời lượng audio.
- `src/MainVideo.tsx`: Sequence, captions, font Việt, chuyển cảnh và audio.
- `src/scenes/`: hook, ROE, nợ vay, lợi nhuận, dòng tiền, P/E, danh sách mã và kết thúc.
- `src/config.ts`: theme, âm lượng, 5 điều kiện, nhóm mã, notice và props mặc định.
- `src/data/editorial.json`: headline, nhãn đồ họa, anchor chuyển nội dung và nhóm mã được highlight.
- `src/data/script.json`: `text` dùng hiển thị; `speech`/`speechParts` dành cho TTS.
- `src/data/pronunciation.json`: phiên âm Warren Buffett, ROE, P/E và 8 mã. Caption giữ cách viết chuẩn.
- `src/data/transcription.json`, `voiceover.json`: ASR gốc và timestamp từng từ.
- `src/components/ScreeningPanels.tsx`: checklist 5 điều kiện, bảng ngành và lưu ý đầu tư.
- `public/audio/0212-1/`, `public/images/`: voice, nhạc, ảnh và manifest.

Các dấu điều kiện được giữ đúng: ROE > 15%; nợ vay/vốn chủ < 0,5 lần; có lãi ≥ 5 năm; CFO/LNST ≥ 0,8; P/E < 15. Không biến tỷ lệ nợ 0,5 lần thành phần trăm.

8 mã giữ theo danh sách người dùng cung cấp: VNM/SAB, HAH, DCM, NT2/QTP/TV1/TV2. **Không truy vấn dữ liệu tài chính hoặc chạy lại screener để xác nhận các mã hiện đáp ứng điều kiện.** Bảng ghi sàng lọc sơ bộ/cần kiểm chứng dữ liệu, phần kết có nguyên văn lưu ý đầu tư. Không gán ROE, P/E, lợi nhuận, giá hoặc dòng tiền giả cho từng mã.

## Tạo lại TTS và phụ đề

Lần đầu cần tải mô hình; giọng và ASR xử lý tại máy. Dùng môi trường riêng:

```bash
python3 -m venv .venv-voice
.venv-voice/bin/pip install -r scripts/requirements-voice.txt
.venv-voice/bin/python scripts/generate-speech.py --voice 'Ngọc Huyền' --tempo 1.08 --threads 3
python3 -m venv .venv-align
.venv-align/bin/pip install -r scripts/requirements-align.txt
.venv-align/bin/python scripts/transcribe.py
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

Đổi lời/giọng cần tạo voice, nhận dạng và căn lại, sau đó rà anchor. Cache TTS tại `out/tts-cache/`; xóa đoạn tương ứng khi thay engine/settings. Các đoạn cùng preset ghép thành một MP3, phát 1× trong Remotion. Phiên âm đã duyệt: Warren Buffett → “Wa Ren Búp Phét”, ROE → “Rờ o e”, VNM → “Vê Nờ Mờ”.

## Sản phẩm và kiểm tra

`0212-1.mp3`: voice đầy đủ chưa trộn nhạc. `out/0212-1.mp4`, `out/0212-1.srt`, `out/0212-1-mix.mp3`, `out/0212-1-source.zip`.

13 test kiểm tra hash voice, timeline, toàn bộ từ caption, anchor, mức nhạc, preset nữ miền Bắc, dấu điều kiện, nhóm mã và ảnh. `verify-media.py` kiểm tra codec, kích thước, fps, số frame, đồng bộ nguồn, mức nền từng cảnh và peak trên MP4. Xem `PRODUCTION.md`, `out/audio-verification-0212-1.json`, `out/timing-report-0212-1.json`, `out/render-review.jpg`.

## Bản giọng đã duyệt pronunciation-v3

Video cập nhật dùng đúng MP3 đã duyệt `out/0212-1-pronunciation-v3.mp3`; hash nguồn và phiên âm lưu trong `src/data/approved-voice.json`. File MP3 gốc ở thư mục dự án và bản trong `public/audio/0212-1/` được đối chiếu byte. Dựng lại từ assets hiện tại không cần chạy TTS. Khi chủ động tạo giọng khác, cần duyệt lại, cập nhật dữ liệu chấp thuận rồi căn lời lại trước khi render.
