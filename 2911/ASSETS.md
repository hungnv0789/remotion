# Assets và nguồn sử dụng

- `2911.mp3` và `public/audio/2911/2911.mp3`: voice-over Ngọc Huyền, `female_north`, VieNeu-TTS v3 Turbo. Các bản MP3 được giữ đồng nhất byte; thông số tạo giọng và SHA-256 ở `tts-manifest.json` và `production-manifest.json`.
- `src/components/NewsGraphics.tsx`: SVG/React tự dựng, gồm đồ thị xu hướng, thẻ phần trăm, sơ đồ thuế/đàm phán, timeline và vùng hỗ trợ 1.600 điểm. Không có ảnh/video stock hoặc bảng điện giả với mã cổ phiếu cụ thể.
- `public/audio/2911/finance-news.wav`: nhạc cinematic/electronic 108 BPM tự tổng hợp từ mã nguồn; không sample hay bản ghi nhạc bên thứ ba.
- `public/audio/2911/news-sting.wav`: impact bass và hiệu ứng mở tổng hợp bằng bộ dao động.
- Be Vietnam Pro: `@fontsource/be-vietnam-pro`, giấy phép SIL OFL giữ trong gói npm.

Đồ thị có chú thích minh họa; không đóng vai trò dữ liệu giá giao dịch. Vùng hỗ trợ là kỳ vọng, kết quả đàm phán còn điều kiện. `assets-manifest.json` lưu hash và kích thước tài nguyên.
