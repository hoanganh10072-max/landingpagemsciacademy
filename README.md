# M-SCI Academy | Unreal Engine

Website giới thiệu và tuyển sinh khóa học lập trình game với Unreal Engine. Thiết kế responsive, màu sắc navy/cyan/xanh dương/tím, logo từ poster M-SCI và hình concept được tạo mới riêng cho website.

## 1. Chạy local

Yêu cầu Node.js 18 trở lên để dùng máy chủ local. Project không có thư viện npm bên ngoài; không cần cài dependency.

```bash
npm start
```

Mở **http://localhost:4173/** trong trình duyệt. Giữ cửa sổ terminal mở; nhấn Ctrl+C để dừng.

Nếu không có Node.js, có thể mở trực tiếp `index.html`. Hoặc mở Live Server trên VS Code.

Nếu cổng 4173 đã được sử dụng, PowerShell: `$env:PORT=8000; npm start`, rồi mở http://localhost:8000/.

Kiểm tra code: `npm run check`.

## 2. Cấu trúc

```
msci-academy/
├── index.html           # Nội dung và cấu trúc trang
├── styles.css           # Design system và responsive layout
├── app.js               # Roadmap, modal dự án, form minh họa
├── assets/              # Logo, favicon, ảnh mới và font nội bộ
│   └── licenses/        # Giấy phép các font phân phối
├── scripts/
│   ├── serve.mjs        # HTTP server local (Node.js thuần)
│   └── check.mjs        # Kiểm tra tĩnh
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 3. Đẩy lên Git/GitHub

Tạo một repository trống trên GitHub hoặc GitLab. Sau đó mở terminal tại thư mục project đã giải nén:

```bash
git init
git add .
git commit -m "Initial M-SCI Academy website"
git branch -M main
git remote add origin https://github.com/TEN_TAI_KHOAN/TEN_REPO.git
git push -u origin main
```

Thay URL bằng địa chỉ repository thật. Nếu Git yêu cầu thiết lập tên/email, cấu hình Git theo tài khoản của bạn. Nếu repo đã có lịch sử, clone trước và đưa các file vào working tree; không dùng force push.

## 4. Hosting tĩnh

Đường dẫn tài nguyên dạng tương đối nên có thể triển khai dưới tên miền hoặc đường dẫn project. Với GitHub Pages, dùng nguồn branch `main`, thư mục root; bản build tĩnh không cần bước cài dependency.

## 5. Trạng thái nội dung

- Mục Lộ trình trình bày chương trình Unreal Engine 5 Cơ bản và Nâng cao, mỗi khóa 28 buổi. Ba dự án ở mục Dự án là concept minh họa.
- Form tư vấn kiểm tra dữ liệu local, cho tải bản nháp và không gửi dữ liệu tới máy chủ hay CRM.
- Thông tin học phí và ngày khai giảng đang được cập nhật. Form tư vấn cần kết nối hệ thống tiếp nhận lead trước khi sử dụng cho tuyển sinh.
- Hình ảnh concept không phải dự án của học viên. Logo do M-SCI cung cấp qua poster; các font đi kèm giấy phép OFL trong `assets/licenses/`.
- Không chứa khóa API, thông tin đăng nhập, Git credentials hoặc cấu hình hosting riêng của ChatGPT.

## Chạy bằng nút F5 trong Visual Studio Code

1. Giải nén và chọn **File > Open Folder**; mở thư mục `msci-academy` (nơi có `package.json`).
2. Đảm bảo Node.js 18+ đã cài trên Windows: mở Terminal và chạy `node --version`.
3. Nhấn **F5**; nếu cần chọn cấu hình **M-SCI Academy — Run Local**.
4. VS Code khởi chạy server tại http://localhost:4173/ và mở trình duyệt khi server sẵn sàng.
5. Nhấn Shift+F5 để dừng.

Nếu F5 không mở trình duyệt, kiểm tra Debug Console xem server đã sẵn sàng chưa rồi mở URL bằng tay. Nếu cổng đã bị sử dụng, dừng phiên server cũ hoặc đổi PORT trong `.vscode/launch.json`. Nếu chưa có Node.js, mở trực tiếp index.html hoặc cài Node.js từ nodejs.org.
