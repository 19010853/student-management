# Ứng Dụng Quản Lý Học Sinh - Bài 1

Ứng dụng web quản lý học sinh được xây dựng với MERN stack (MongoDB, Express, React, Node.js).

**Bài 1: Thiết lập Dự án & Hiển thị Danh sách Học sinh**

## Cấu trúc dự án

```
student-management/
├── backend/          # Express.js API server
│   ├── index.js     # Server chính
│   ├── Student.js   # Mongoose model
│   └── docker-compose.yml
└── frontend/         # React application
    └── src/
        ├── App.js    # Component chính
        └── ...
```

## Cài đặt và chạy

### Bước 1: Cài đặt Backend

```bash
cd backend
npm install
```

### Bước 2: Khởi động MongoDB với Docker

```bash
cd backend
docker-compose up -d
```

**Lưu ý:** Đảm bảo Docker Desktop đang chạy trên máy của bạn. Nếu chưa có Docker, bạn cần cài đặt Docker Desktop trước.

### Bước 3: Chạy Backend Server

```bash
cd backend
npm start
```

Server sẽ chạy tại http://localhost:5000

Kiểm tra kết nối MongoDB: Nếu thấy thông báo "Đã kết nối MongoDB thành công" trong console, nghĩa là kết nối thành công.

### Bước 4: Cài đặt Frontend

Mở terminal mới:

```bash
cd frontend
npm install
```

### Bước 5: Chạy Frontend

```bash
npm start
```

Ứng dụng sẽ tự động mở tại http://localhost:3000

## Tính năng (Bài 1)

- ✅ Kết nối đến cơ sở dữ liệu MongoDB
- ✅ Hiển thị danh sách học sinh (danh sách có thể trống lúc đầu)
- ✅ Hiển thị thông báo "Chưa có học sinh nào" khi chưa có dữ liệu

## API Endpoints (Bài 1)

- `GET /api/students` - Lấy danh sách tất cả học sinh

**Ví dụ response:**
```json
[]
```
(Nếu chưa có dữ liệu, API sẽ trả về mảng rỗng)

## Kiểm tra

1. **Kiểm tra Backend API:**
   - Mở trình duyệt và truy cập: http://localhost:5000/api/students
   - Kết quả mong đợi: Trả về mảng JSON rỗng `[]` (vì chưa có dữ liệu)

2. **Kiểm tra Frontend:**
   - Mở http://localhost:3000
   - Kết quả mong đợi: 
     - Hiển thị tiêu đề "Danh sách học sinh"
     - Hiển thị bảng với 3 cột: Họ tên, Tuổi, Lớp
     - Hiển thị thông báo "Chưa có học sinh nào" (vì chưa có dữ liệu)

## Kết quả

Khi ứng dụng chạy thành công, bạn sẽ thấy giao diện hiển thị danh sách học sinh như sau:

![Kết quả hiển thị danh sách học sinh](スクリーンショット%202025-12-06%20095552.png)

**Mô tả:**
- Ứng dụng hiển thị tại http://localhost:3000
- Tiêu đề "Danh sách học sinh" được hiển thị ở đầu trang
- Bảng danh sách với header màu xanh lá, gồm 3 cột: **Họ tên**, **Tuổi**, **Lớp**
- Dữ liệu học sinh được hiển thị trong các hàng của bảng
- Giao diện sạch sẽ, dễ đọc

## Cấu trúc dữ liệu Student

Mỗi học sinh có các trường:
- `name` (String, required): Họ tên
- `age` (Number, required): Tuổi
- `class` (String, required): Lớp

## Yêu cầu hệ thống

- Node.js (v14 trở lên)
- npm hoặc yarn
- Docker Desktop (để chạy MongoDB)
