# Backend API Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin về trung tâm đào tạo tin học và danh sách các khóa học.

## Cấu trúc thư mục

```text
├── data/
│   ├── center.js           # Thông tin trung tâm
│   └── courses.js          # Danh sách dữ liệu khóa học
├── index.js                # Khởi tạo Express server và các API endpoint
├── package.json            # Cấu hình dự án và scripts
├── postman_collection.json # Collection để import vào Postman kiểm thử
├── .gitignore              # Loại trừ node_modules và file tạm khi đẩy lên GitHub
└── README.md               # Hướng dẫn cài đặt và triển khai
```

## Chuẩn bị công cụ & tài khoản

- **Node.js** (>= 18) và **npm**
- **Git**
- **Postman** (Desktop hoặc Web) để kiểm thử API
- Tài khoản **GitHub** để lưu trữ mã nguồn
- Tài khoản **Render** (`https://render.com`) để triển khai Backend lên Internet

## Hướng dẫn chạy trên máy (Local)

1. Cài đặt các thư viện cần thiết:
   ```bash
   npm install
   ```
   *(Trên Windows PowerShell nếu gặp lỗi ExecutionPolicy với `npm`, hãy chạy `npm.cmd install`.)*

2. Khởi chạy server:
   ```bash
   npm start
   ```
   *(Hoặc chạy trực tiếp `node index.js`.)*

3. Server mặc định chạy tại: `http://localhost:3000`

## Danh sách các API Endpoint

| Chức năng | Method | Endpoint | Mô tả |
| :--- | :--- | :--- | :--- |
| Kiểm tra trạng thái Server | `GET` | `/health` | Trả về JSON xác nhận server đang hoạt động |
| Lấy thông tin trung tâm | `GET` | `/api/center` | Trả về tên, địa chỉ, số điện thoại, email |
| Hiển thị danh sách khóa học | `GET` | `/api/courses` | Trả về toàn bộ khóa học; thêm `?status=true` để lọc khóa học đang mở (`?status=false` để lọc khóa tạm đóng) |
| Tìm kiếm khóa học | `GET` | `/api/courses/search?name=React` | Tìm kiếm theo `courseName`, không phân biệt chữ hoa/thường |
| Xem chi tiết khóa học | `GET` | `/api/courses/:id` | Trả về chi tiết 1 khóa học theo `id`, trả về `404` nếu không tồn tại |

## Kiểm thử bằng Postman

1. Mở Postman, chọn **Import**.
2. Chọn file `postman_collection.json` trong thư mục dự án.
3. Collection sử dụng sẵn biến `baseUrl = http://localhost:3000` để test local.
4. Sau khi deploy lên Render, vào tab **Variables** của Collection và đổi `baseUrl` thành URL Render của bạn (ví dụ `https://ten-app.onrender.com`) rồi gửi lại các request để kiểm tra trên Internet.

## Đưa mã nguồn lên GitHub

1. Tạo một repository mới (trống) trên GitHub.
2. Liên kết remote và đẩy code lên nhánh `main`:
   ```bash
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```

## Triển khai Backend lên Render

1. Đăng nhập [Render](https://render.com) (có thể đăng nhập nhanh bằng tài khoản GitHub).
2. Chọn **New +** -> **Web Service**.
3. Chọn repository GitHub vừa tạo ở bước trên.
4. Điền thông tin cấu hình:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
5. Nhấn **Create Web Service** và chờ Render build hoàn tất.
6. Khi trạng thái chuyển sang **Live**, truy cập thử `<URL-Render>/health` và `<URL-Render>/api/courses` hoặc test lại bằng Postman.
