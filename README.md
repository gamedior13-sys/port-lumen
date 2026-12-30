# Port Lumen

App học nói tiếng Anh cho người Việt, chơi như game phiêu lưu. HTML, CSS và JavaScript thuần, không cần build.

- `data.js`: truyện, mẫu câu, vật phẩm, giao diện, trùm
- `app.js`: toàn bộ xử lý
- `index.html`: khung trang và kiểu dáng
- `sw.js`: mở nhanh và chạy khi mất mạng

## Chạy thử

    python3 -m http.server 8000

## AI

Vào Của tôi, Tiến bộ và cài đặt, dán khóa Google Gemini hoặc Claude API. Khóa chỉ lưu trong trình duyệt của người dùng.
**Không bao giờ ghi khóa API vào repo này.**

Khi sửa app, đổi số trong tên bộ nhớ đệm ở đầu `sw.js`.

## Thư viện

`confetti.js` là [canvas-confetti](https://github.com/catdad/canvas-confetti) 1.9.4, giấy phép ISC, bản quyền Kiril Vatev.
