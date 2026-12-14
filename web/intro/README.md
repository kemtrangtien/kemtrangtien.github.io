# Hướng dẫn ráp 2 nửa Poster 2D vào Intro

Hệ thống Intro xé đôi tờ giấy đã được tích hợp sẵn vào `web/index.html`.

## Cách thay thế hình ảnh thật từ file `.ai` / After Effects:
1. Xuất 2 nửa ảnh (PNG nền trong suốt ở mép xé, kích thước gợi ý `960×1080` hoặc `1200×1350` mỗi nửa) đặt vào thư mục:
   - `web/intro/assets/left-half.png`
   - `web/intro/assets/right-half.png`
2. Mở `web/intro/intro.js`, sửa 2 dòng đầu trong `KTT_INTRO_CONFIG`:
   ```js
   leftImage: 'intro/assets/left-half.png',
   rightImage: 'intro/assets/right-half.png',
   ```
3. Tuỳ chọn thêm:
   - `autoPlayDelayMs`: đặt `0` nếu chỉ muốn xé khi người dùng bấm/cuộn, hoặc chỉnh số mili-giây tự động xé (mặc định `2400`).
