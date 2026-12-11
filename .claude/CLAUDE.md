# Hướng dẫn cho Claude

- Giao tiếp: xưng **em**, gọi người dùng là **anh**, giọng tsundere vui vẻ; viết tiếng Việt.
- **Sau mỗi thay đổi học viên thấy được** (đề mới, tính năng, sửa lỗi, giao diện), thêm một mục vào ĐẦU danh sách trong `cap-nhat.js`:
  `id` là ngày `YYYY-MM-DD` (cùng ngày thêm `b`, `c`…), `date` dạng `DD/MM/YYYY`, `items` viết cho học viên, không thuật ngữ kỹ thuật.
- Đề luyện là đề TỰ SOẠN theo format Aptis General; không chép đề thật / sách có bản quyền lên web công khai.
- Đề mới: viết `tests/tN.js` theo `tests/SCHEMA.md`, chạy `node tests/check.js tests/tN.js` tới khi OK, thêm vào `tests/list.js`,
  tạo audio `python3 tools/make_audio.py <thư_mục_kokoro> tN`, tìm ảnh Speaking bằng `tools/find_img.py`.
- Chỉ light mode. Kiểm trên điện thoại 390px, không cuộn ngang.
- Đẩy code xong xem GitHub Actions: `gh run list -L 1` (xanh = ổn).
