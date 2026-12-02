# Assets và nguồn sử dụng

- `0212.mp3`: âm thanh người dùng cung cấp; sao chép nguyên byte vào `public/audio/0212/0212.mp3`. SHA-256 trong production manifest.
- `public/images/warren-buffett.jpg`: ảnh Warren Buffett tại SelectUSA Investment Summit 2015, tác giả USA International Trade Administration; Wikimedia Commons ghi Public domain / PD-USGov. [Trang nguồn và quyền sử dụng](https://commons.wikimedia.org/wiki/File:Warren_Buffett_at_the_2015_SelectUSA_Investment_Summit_%28cropped%29.jpg). Metadata, URL tải và hash tại `public/images/photo-credit.json`.
- `BuffettPortrait.tsx`: hiển thị ảnh tư liệu với object-fit và pan/zoom; không sửa nội dung hoặc tạo ảnh mới của Buffett.
- `NewsGraphics.tsx`: đồ họa doanh nghiệp, thẻ và sơ đồ SVG/React tự dựng; không sử dụng video stock.
- `public/audio/0212/finance-news.wav`: nhạc news tension/electronic 108 BPM tự tổng hợp từ mã nguồn, không có sample hoặc bản ghi bên thứ ba.
- `public/audio/0212/news-sting.wav`: hiệu ứng mở đầu tổng hợp bằng bộ dao động.
- Be Vietnam Pro: `@fontsource/be-vietnam-pro`, giấy phép SIL OFL giữ trong gói npm.

`assets-manifest.json` lưu kích thước và SHA-256 của tài nguyên. Ảnh đóng gói cục bộ; ghi ảnh tư liệu trên hình và nguồn đầy đủ trong dự án.
