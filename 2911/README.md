# 2911 · VN-Index lao dốc 3,42%

Dự án Remotion **1080 × 1920, 30 fps**, Financial News / Motion Graphics, nền tím nhạt #F8F3FD và màu nhấn #8229e3. Có 8 cảnh, 23 bố cục nội dung, 35 cue phụ đề. Video 1 phút 31,7 giây được căn theo voice-over thực tế.

Giọng **Ngọc Huyền**, nữ miền Bắc (`female_north`), được tạo bằng **VieNeu-TTS v3 Turbo / ONNX CPU**. Nhạc Financial News Cinematic/electronic tự tổng hợp, nhỏ hơn giọng, không sử dụng sample bên thứ ba.

## Chạy và render

Yêu cầu Node.js 22+. Các tài nguyên và timestamp đã có sẵn, không cần chạy TTS để xem hoặc render lại.

```bash
cd 2911
npm ci
npm run dev
npm run typecheck
npm test
npm run previews
npm run render
```

Composition: `VNIndex2911`. `previews` xuất SRT, timeline và ảnh đầu/cuối mỗi cảnh. `render` xuất `out/2911.mp4` H.264/yuv420p, AAC. Có thể đặt `REMOTION_BROWSER_EXECUTABLE` để chọn Chromium cục bộ; Remotion có thể tải trình duyệt khi chạy lần đầu.

## Cấu trúc và tùy chỉnh

- `src/Root.tsx`: composition, kích thước/fps và thời lượng tự tính từ MP3.
- `src/MainVideo.tsx`: Sequence, caption, font, chuyển cảnh và audio.
- `src/scenes/`: hook, tin thuế quan, bán tháo, phục hồi, kinh nghiệm, cách hiểu thuế, vùng hỗ trợ và CTA.
- `src/config.ts`: màu, âm lượng, nhịp motion và props mặc định.
- `src/data/editorial.json`: headline, số liệu, nhãn đồ họa và anchor chuyển hình.
- `src/data/script.json`: `text` giữ tên/số để hiển thị; `speech` và `speechParts` dùng cho TTS.
- `src/data/pronunciation.json`: VN-Index → `vi en in đếch`; caption vẫn ghi VN-Index.
- `src/data/transcription.json`, `voiceover.json`: ASR và timestamp từng từ.
- `public/audio/2911/`: voice, nhạc, sting và các manifest.

Đường giá là minh họa có nhãn, không phải dữ liệu giao dịch. Vùng 1.600 điểm được ghi là kỳ vọng; 35% → 20% có điều kiện thỏa thuận. Không tính lợi nhuận ròng bằng cách cộng hai tỷ lệ giảm/tăng ở các phiên khác nhau. Nội dung theo kịch bản được cung cấp, không thêm năm cho các mốc ngày 25/11, 26/11, 22/7; giữ mốc tháng 4/2025.

## Tạo lại voice và phụ đề

Dùng hai môi trường Python để tách TTS và ASR. Lần đầu cần tải model VieNeu/Whisper; xử lý giọng và căn lời tại máy.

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

Chỉnh lời hiển thị và lời đọc tương ứng trong `script.json`; số trong TTS được viết thành chữ. Sau khi thay lời/giọng phải tạo lại voice, nhận dạng, căn thời gian và rà anchor. TTS tạo các đoạn cùng preset, ghép thành một voice-over đầy đủ; cache và plan nằm trong `out/tts-cache/`. Khi thay engine/settings, xóa cache liên quan để tạo mới.

## Sản phẩm và kiểm tra

- `2911.mp3`: giọng đọc Ngọc Huyền đầy đủ, chưa trộn nhạc.
- `out/2911.mp4`, `out/2911.srt`: video và phụ đề.
- `out/2911-mix.mp3`: âm thanh trộn từ MP4.
- `out/2911-source.zip`: mã nguồn và tài nguyên, không gồm node_modules/model/cache/render.

9 test kiểm tra hash voice, timing, phụ đề, thứ tự anchor, mức nhạc và preset nữ miền Bắc. `verify-media.py` kiểm tra MP4 thực tế, độ khớp với voice gốc, mức nền mỗi cảnh và peak. Xem `PRODUCTION.md`, `out/audio-verification-2911.json`, `out/render-review.jpg` và `out/timing-report-2911.json`.
