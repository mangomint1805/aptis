# Aptis · Luyện thi cùng Minto English

Web luyện thi **Aptis General** (Hội đồng Anh) cho học viên: đủ 5 phần Grammar & Vocabulary, Reading, Listening, Writing, Speaking.

**Trang chủ:** https://mangomint1805.github.io/aptis/

## Học viên dùng được gì
- **10 đề luyện** tự soạn theo đúng cấu trúc Aptis (không phải đề chính thức của British Council); t4–t10 bám chủ đề thí sinh hay gặp năm 2026.
- **Luyện từng Part** (`luyen-part.html`): mở riêng một Part bằng `test.html?t=tN&s=<kỹ năng>&p=<g|v|r1–r4|l1–l4|w1–w4|s1–s4>`.
- **Đề trọng điểm 2026** (`de-2026.html`, dữ liệu `data/de-2026.js`): chủ đề Reading/Listening hay ra + 24 đề Writing theo câu lạc bộ (`tests/w01.js`–`w24.js`, chỉ có phần `writing`, mở bằng `test.html?t=wNN&s=writing`).
- **Tra từ & flashcard**: `shared/lookup.js` (bản sao từ web TOEIC); từ điển `dict.js` tải từ web TOEIC, thẻ lưu chung khoá `vocab.cards` với IELTS/TOEIC.
- **Luyện tập**: không giới hạn giờ, nghe lại thoải mái, chỉnh tốc độ audio 0.75x / 1x / 1.25x.
- **Thi thử**: đếm ngược đúng giờ thi (Core 25′, Reading 35′, Listening 40′, Writing 50′), hết giờ tự nộp; mỗi đoạn Listening nghe tối đa 2 lần.
- **Chấm ngay** phần trắc nghiệm: điểm thang 0–50, bậc CEFR ước tính, đáp án + giải thích tiếng Việt từng câu, lời thoại Listening.
- **Writing**: đếm từ theo yêu cầu từng phần, bài mẫu, nút gửi bài cho thầy.
- **Speaking**: máy đọc câu hỏi, đếm giờ chuẩn bị, tự ghi âm đúng thời lượng thi thật, nghe lại và so với câu trả lời mẫu (bản ghi chỉ nằm trên máy học viên).
- Bài làm tự lưu trên máy; lịch sử điểm ở trang chủ.
- **Đăng nhập Google** (nút ở thanh menu, dùng chung tài khoản với web IELTS/TOEIC): bài làm, điểm, lịch sử tự đồng bộ lên tài khoản; ngày luyện Aptis được tính vào chuỗi ngày học và điểm tuần.

## Tài khoản & theo dõi của thầy
- `shared/tai-khoan.js` (gắn ở mọi trang, ngay sau `skin.js`):
  - tải `acc.js` chung ở trang chủ `mangomint1805.github.io/acc.js` (đăng nhập Google + đồng bộ Firestore `users/{uid}`; acc.js đồng bộ các khoá `aptis.*`), vẽ nút tài khoản cạnh nút Phong cách;
  - đếm ngày học vào `mt.act` mỗi khi `aptis.hist`, `aptis.spk.*`, `vocab.cards` đổi (như ui.js của TOEIC/IELTS);
  - khối "đang online / lịch sử xem trang" chép từ cuối `ui.js` của web TOEIC, ghi vào Realtime Database `online/aptis`, `who/aptis`, `log/aptis`. Firebase cần luật cho 3 nhánh này: xem `firebase/them-luat-aptis.txt` ở repo `mangomint1805.github.io`.
  - Trang làm bài (`test.html`) đặt `window.MEXAM` để acc.js không tự tải lại trang giữa lúc làm bài.
- Đã đăng nhập thì kết quả gửi Google Sheet kèm `email`, để `gv.html` nối bài với tài khoản.
- Thầy xem ở `mangomint1805.github.io/gv.html`: bộ lọc Web có Aptis (tab Kết quả & bài làm), cột Aptis R / L trong bảng Tiến độ (đọc `aptis.hist` qua `progress.js`), tab 🧩 Aptis ở Truy cập web.

## Kết quả gửi về Google Sheet
Dùng chung Apps Script với web IELTS (`cam/apps-script/Code.gs`, `kind: 'cam20'`): bài trắc nghiệm vào tab kết quả với tên đề `Aptis · Practice Test N`, bài Writing vào tab Writing. Link ở `shared/config.js` (để trống thì không gửi). Họ tên dùng chung với web IELTS (`cam20.name`) nếu học viên chưa nhập.

## Cấu trúc thư mục
```
index.html             trang chủ: nhập tên, chọn chế độ, chọn đề / kỹ năng, lịch sử
test.html              trang làm bài: test.html?t=t1&s=core|reading|listening|writing|speaking[&thi=1]
huong-dan.html         cấu trúc đề & mẹo từng phần
luyen-part.html        luyện riêng từng Part (cách làm + nút vào Part đó của từng đề)
de-2026.html           đề trọng điểm 2026 (chủ đề hay ra + Writing theo câu lạc bộ)
tai-lieu.html          tài liệu ôn thi (chỉ dẫn link, dữ liệu ở data/tai-lieu.js)
cap-nhat.html/.js      trang "Có gì mới" (thêm mục mới vào ĐẦU cap-nhat.js)
shared/aptis.js, .css  phần chạy + giao diện dùng chung
shared/tai-khoan.js    đăng nhập Google (acc.js chung), đếm ngày học, đang online / lịch sử xem trang
shared/config.js       link Apps Script
shared/credits.js      nguồn ảnh Speaking (Openverse, giấy phép CC)
tests/tN.js            dữ liệu đề (định dạng: tests/SCHEMA.md; kiểm tra: node tests/check.js tests/tN.js)
tests/list.js          danh sách đề ở trang chủ
audio/tN/              l1-01..13, l2-1..4, l3, l4-1..2 (Listening), s1-1..s4-1 (câu hỏi Speaking)
img/tN/                ảnh Speaking s2, s3a, s3b, s4 (.webp 800×600)
tools/make_audio.py    tạo audio bằng Kokoro TTS (chỉ tạo lại đoạn có lời thoại đổi)
tools/find_img.py      tìm ảnh CC qua Openverse, lưu webp và ghi nguồn
tools/check-files.js   kiểm tra đủ audio / ảnh (chạy trong GitHub Actions)
```

## Thêm đề mới
1. Viết `tests/t4.js` theo `tests/SCHEMA.md`, chạy `node tests/check.js tests/t4.js` tới khi OK.
2. `python3 tools/make_audio.py <thư_mục_model_kokoro> t11` (cần `kokoro-v1.0.onnx`, `voices-v1.0.bin`, ffmpeg).
3. Ảnh: `python3 tools/find_img.py search "<từ khoá>" <thư_mục_tạm>` → xem `sheet.jpg` → `python3 tools/find_img.py pick <thư_mục_tạm> <số> t4/s2` (tương tự s3a, s3b, s4).
4. Thêm một dòng vào `tests/list.js`, thêm mục vào `cap-nhat.js`.

GitHub Pages: Settings → Pages → Branch `main`, folder `/ (root)`.
