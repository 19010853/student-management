# Ứng Dụng Quản Lý Học Sinh

Ứng dụng web quản lý học sinh được xây dựng với MERN stack (MongoDB, Express, React, Node.js).

**Bài 1: Thiết lập Dự án & Hiển thị Danh sách Học sinh**  
**Bài 2: Thêm Chức năng Thêm Học sinh Mới**  
**Bài 3: Thêm Chức năng Chỉnh Sửa Thông Tin Học sinh**  
**Bài 4: Thêm Chức năng Xóa Học sinh**  
**Bài 5: Tìm Kiếm Học sinh theo Tên**  
**Bài 6: Sắp Xếp Danh Sách Học sinh theo Tên**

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

## Tính năng

### Bài 1: Thiết lập Dự án & Hiển thị Danh sách Học sinh
- ✅ Kết nối đến cơ sở dữ liệu MongoDB
- ✅ Hiển thị danh sách học sinh (danh sách có thể trống lúc đầu)
- ✅ Hiển thị thông báo "Chưa có học sinh nào" khi chưa có dữ liệu

### Bài 2: Thêm Chức năng Thêm Học sinh Mới
- ✅ Form nhập liệu để thêm học sinh mới (Họ tên, Tuổi, Lớp)
- ✅ API POST để tạo học sinh mới trong database
- ✅ Tự động cập nhật danh sách sau khi thêm thành công
- ✅ Xóa trắng form sau khi thêm thành công

### Bài 3: Thêm Chức năng Chỉnh Sửa Thông Tin Học sinh
- ✅ Nút "Sửa" cho mỗi học sinh trong bảng danh sách
- ✅ Pop-up modal để chỉnh sửa thông tin (không cần chuyển trang)
- ✅ Form trong modal tự động điền sẵn thông tin hiện tại của học sinh
- ✅ API GET /api/students/:id để lấy thông tin một học sinh
- ✅ API PUT /api/students/:id để cập nhật thông tin học sinh
- ✅ Modal tự động đóng và cập nhật danh sách sau khi cập nhật thành công
- ✅ Có thể đóng modal bằng nút "Hủy" hoặc click ra ngoài
- ✅ Animation fade-in mượt mà cho modal

### Bài 4: Thêm Chức năng Xóa Học sinh
- ✅ Nút "Xóa" cho mỗi học sinh trong bảng danh sách (cạnh nút "Sửa")
- ✅ API DELETE /api/students/:id để xóa học sinh khỏi database
- ✅ Hộp thoại xác nhận (confirm dialog) trước khi xóa để tránh xóa nhầm
- ✅ Tự động cập nhật danh sách sau khi xóa thành công (học sinh bị xóa sẽ biến mất ngay)
- ✅ Xử lý lỗi khi xóa không thành công

### Bài 5: Tìm Kiếm Học sinh theo Tên
- ✅ Ô input tìm kiếm hiển thị phía trên bảng danh sách
- ✅ Tìm kiếm theo thời gian thực (real-time search) khi người dùng nhập
- ✅ Lọc danh sách học sinh dựa trên từ khóa tìm kiếm (không phân biệt hoa thường)
- ✅ Hiển thị thông báo khi không tìm thấy kết quả
- ✅ Tìm kiếm chỉ ảnh hưởng đến hiển thị, không thay đổi dữ liệu gốc
- ✅ Xóa nội dung ô tìm kiếm để hiển thị lại toàn bộ danh sách

### Bài 6: Sắp Xếp Danh Sách Học sinh theo Tên
- ✅ Nút toggle sắp xếp hiển thị cạnh ô tìm kiếm
- ✅ Sắp xếp theo tên: A → Z (tăng dần) hoặc Z → A (giảm dần)
- ✅ Kết hợp với tìm kiếm: Sắp xếp danh sách đã lọc
- ✅ So sánh không phân biệt hoa thường để đảm bảo thứ tự chính xác
- ✅ Hiển thị trạng thái sắp xếp hiện tại trên nút (↑ A → Z hoặc ↓ Z → A)
- ✅ Sắp xếp chỉ ảnh hưởng đến hiển thị, không thay đổi dữ liệu gốc
- ✅ Có thể bấm nhiều lần để đảo qua lại giữa A→Z và Z→A

## API Endpoints

### Bài 1
- `GET /api/students` - Lấy danh sách tất cả học sinh

**Ví dụ response:**
```json
[]
```
(Nếu chưa có dữ liệu, API sẽ trả về mảng rỗng)

### Bài 2
- `POST /api/students` - Tạo học sinh mới

**Request body:**
```json
{
  "name": "Nguyễn Văn A",
  "age": 18,
  "class": "12A1"
}
```

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Nguyễn Văn A",
  "age": 18,
  "class": "12A1",
  "__v": 0
}
```

### Bài 3
- `GET /api/students/:id` - Lấy thông tin một học sinh theo ID

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Nguyễn Văn A",
  "age": 18,
  "class": "12A1",
  "__v": 0
}
```

- `PUT /api/students/:id` - Cập nhật thông tin học sinh

**Request body:**
```json
{
  "name": "Nguyễn Văn B",
  "age": 19,
  "class": "12A2"
}
```

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Nguyễn Văn B",
  "age": 19,
  "class": "12A2",
  "__v": 0
}
```

### Bài 4
- `DELETE /api/students/:id` - Xóa học sinh khỏi database

**Response (200 OK):**
```json
{
  "message": "Đã xóa học sinh",
  "id": "507f1f77bcf86cd799439011"
}
```

**Lưu ý:** Nếu không tìm thấy học sinh, API sẽ trả về status 404 với error message.

## Kiểm tra

### Bài 1
1. **Kiểm tra Backend API:**
   - Mở trình duyệt và truy cập: http://localhost:5000/api/students
   - Kết quả mong đợi: Trả về mảng JSON rỗng `[]` (vì chưa có dữ liệu)

2. **Kiểm tra Frontend:**
   - Mở http://localhost:3000
   - Kết quả mong đợi: 
     - Hiển thị tiêu đề "Danh sách học sinh"
     - Hiển thị bảng với 3 cột: Họ tên, Tuổi, Lớp
     - Hiển thị thông báo "Chưa có học sinh nào" (vì chưa có dữ liệu)

### Bài 2
1. **Kiểm tra Form thêm học sinh:**
   - Mở http://localhost:3000
   - Bạn sẽ thấy form "Thêm học sinh mới" với 3 trường: Họ tên, Tuổi, Lớp
   - Nhập thông tin và bấm nút "Thêm học sinh"

2. **Kiểm tra API POST:**
   - Sau khi submit form, kiểm tra Network tab trong DevTools
   - Request POST đến `/api/students` với status 201
   - Response chứa thông tin học sinh vừa tạo (bao gồm `_id`)

3. **Kiểm tra cập nhật danh sách:**
   - Sau khi thêm thành công, học sinh mới sẽ xuất hiện ngay trong bảng
   - Form sẽ được xóa trắng để sẵn sàng cho lần nhập tiếp theo
   - Kiểm tra MongoDB để xác nhận dữ liệu đã được lưu

### Bài 3
1. **Kiểm tra nút Sửa:**
   - Mở http://localhost:3000
   - Trong bảng danh sách, mỗi hàng học sinh sẽ có cột "Thao tác" với nút "Sửa"
   - Bấm nút "Sửa" của một học sinh bất kỳ

2. **Kiểm tra Modal chỉnh sửa:**
   - Sau khi bấm "Sửa", một pop-up modal sẽ xuất hiện ở giữa màn hình
   - Modal có overlay tối phía sau để làm nổi bật form
   - Form trong modal sẽ tự động điền sẵn thông tin hiện tại của học sinh
   - Có nút đóng (×) ở góc trên bên phải của modal
   - Thay đổi một vài thông tin trong form

3. **Kiểm tra API PUT:**
   - Bấm nút "Cập nhật" để submit form
   - Kiểm tra Network tab trong DevTools
   - Request PUT đến `/api/students/:id` với status 200
   - Response chứa thông tin học sinh đã được cập nhật

4. **Kiểm tra cập nhật thành công:**
   - Sau khi cập nhật, modal sẽ tự động đóng
   - Thông tin học sinh trong bảng sẽ hiển thị giá trị mới ngay lập tức
   - Có thể bấm "Hủy" hoặc click ra ngoài modal để đóng mà không lưu thay đổi
   - Kiểm tra MongoDB để xác nhận dữ liệu đã được cập nhật

### Bài 4
1. **Kiểm tra nút Xóa:**
   - Mở http://localhost:3000
   - Trong bảng danh sách, mỗi hàng học sinh sẽ có nút "Xóa" (màu đỏ) cạnh nút "Sửa"
   - Bấm nút "Xóa" của một học sinh bất kỳ

2. **Kiểm tra hộp thoại xác nhận:**
   - Sau khi bấm "Xóa", một hộp thoại xác nhận sẽ xuất hiện: "Bạn có chắc muốn xóa học sinh này?"
   - Nếu bấm "Hủy" hoặc "Cancel", học sinh sẽ không bị xóa
   - Nếu bấm "OK" hoặc "Xác nhận", quá trình xóa sẽ tiếp tục

3. **Kiểm tra API DELETE:**
   - Sau khi xác nhận xóa, kiểm tra Network tab trong DevTools
   - Request DELETE đến `/api/students/:id` với status 200
   - Response chứa message "Đã xóa học sinh" và ID của học sinh đã xóa

4. **Kiểm tra xóa thành công:**
   - Sau khi xóa thành công, học sinh sẽ biến mất ngay khỏi bảng danh sách
   - Danh sách được cập nhật tự động mà không cần reload trang
   - Kiểm tra MongoDB để xác nhận học sinh đã bị xóa khỏi database
   - Thử xóa nhiều học sinh liên tiếp để đảm bảo không có lỗi

### Bài 5
1. **Kiểm tra ô tìm kiếm:**
   - Mở http://localhost:3000
   - Ô tìm kiếm sẽ xuất hiện phía trên bảng danh sách (chỉ hiển thị khi có học sinh)
   - Placeholder: "Tìm kiếm theo tên..."

2. **Kiểm tra tìm kiếm theo thời gian thực:**
   - Nhập một phần tên học sinh vào ô tìm kiếm (ví dụ: "An")
   - Danh sách sẽ tự động lọc ngay khi bạn gõ, chỉ hiển thị các học sinh có tên chứa "An"
   - Tìm kiếm không phân biệt hoa thường (ví dụ: "an", "An", "AN" đều cho kết quả giống nhau)

3. **Kiểm tra các trường hợp tìm kiếm:**
   - Nhập tên đầy đủ của một học sinh → Chỉ hiển thị học sinh đó
   - Nhập một phần tên → Hiển thị tất cả học sinh có tên chứa phần đó
   - Nhập từ khóa không tồn tại → Hiển thị thông báo "Không tìm thấy học sinh nào với từ khóa..."
   - Xóa nội dung ô tìm kiếm → Danh sách trở về đầy đủ tất cả học sinh

4. **Kiểm tra dữ liệu gốc không bị thay đổi:**
   - Tìm kiếm và lọc danh sách
   - Xóa nội dung ô tìm kiếm
   - Đảm bảo tất cả học sinh vẫn còn trong danh sách (dữ liệu gốc không bị ảnh hưởng)

### Bài 6
1. **Kiểm tra nút sắp xếp:**
   - Mở http://localhost:3000
   - Nút sắp xếp sẽ xuất hiện cạnh ô tìm kiếm (chỉ hiển thị khi có học sinh)
   - Nút hiển thị trạng thái hiện tại: "↑ A → Z" hoặc "↓ Z → A"

2. **Kiểm tra sắp xếp A → Z:**
   - Bấm nút sắp xếp để chuyển sang chế độ "↑ A → Z"
   - Danh sách sẽ được sắp xếp theo tên từ A đến Z
   - Kiểm tra thứ tự: Tên bắt đầu bằng chữ cái nhỏ hơn sẽ đứng trước

3. **Kiểm tra sắp xếp Z → A:**
   - Bấm nút sắp xếp để chuyển sang chế độ "↓ Z → A"
   - Danh sách sẽ được sắp xếp theo tên từ Z đến A
   - Kiểm tra thứ tự: Tên bắt đầu bằng chữ cái lớn hơn sẽ đứng trước

4. **Kiểm tra kết hợp với tìm kiếm:**
   - Nhập từ khóa tìm kiếm (ví dụ: "An")
   - Danh sách sẽ lọc trước, sau đó sắp xếp
   - Chỉ các học sinh khớp với từ khóa sẽ được hiển thị và sắp xếp

5. **Kiểm tra toggle sắp xếp:**
   - Bấm nút sắp xếp nhiều lần
   - Đảm bảo có thể đảo qua lại giữa A→Z và Z→A
   - Mỗi lần bấm, thứ tự danh sách sẽ thay đổi

6. **Kiểm tra không phân biệt hoa thường:**
   - Đảm bảo sắp xếp không bị ảnh hưởng bởi chữ hoa/chữ thường
   - Ví dụ: "An" và "an" sẽ được sắp xếp cùng nhau

7. **Kiểm tra dữ liệu gốc không bị thay đổi:**
   - Sắp xếp danh sách
   - Đảm bảo dữ liệu gốc trong state không bị thay đổi (chỉ hiển thị thay đổi)

## Kết quả

### Bài 1: Hiển thị danh sách học sinh

Khi ứng dụng chạy thành công, bạn sẽ thấy giao diện hiển thị danh sách học sinh như sau:

![Kết quả Bài 1 - Hiển thị danh sách học sinh](スクリーンショット%202025-12-06%20095552.png)

**Mô tả:**
- Ứng dụng hiển thị tại http://localhost:3000
- Tiêu đề "Danh sách học sinh" được hiển thị ở đầu trang
- Bảng danh sách với header màu xanh lá, gồm 3 cột: **Họ tên**, **Tuổi**, **Lớp**
- Dữ liệu học sinh được hiển thị trong các hàng của bảng
- Giao diện sạch sẽ, dễ đọc

### Bài 2: Form thêm học sinh mới

Sau khi hoàn thành Bài 2, giao diện sẽ có thêm form để thêm học sinh mới:

![Kết quả Bài 2 - Form thêm học sinh mới](スクリーンショット%202025-12-06%20100353.png)

**Mô tả:**
- **Form "Thêm học sinh mới"** được hiển thị ở phía trên bảng danh sách
- Form gồm 3 trường nhập liệu:
  - **Họ tên**: Text input với placeholder
  - **Tuổi**: Number input
  - **Lớp**: Text input với placeholder
- Nút **"Thêm học sinh"** màu xanh lá để submit form
- Sau khi thêm thành công, học sinh mới sẽ xuất hiện ngay trong bảng danh sách bên dưới
- Form sẽ tự động xóa trắng sau khi thêm thành công
- Giao diện có 2 phần rõ ràng: Form thêm mới ở trên và Bảng danh sách ở dưới

### Bài 3: Modal chỉnh sửa thông tin học sinh

Sau khi hoàn thành Bài 3, khi bấm nút "Sửa", một pop-up modal sẽ xuất hiện:

![Kết quả Bài 3 - Modal chỉnh sửa học sinh](スクリーンショット%202025-12-06%20101712.png)

**Mô tả Modal:**
- **Modal pop-up** xuất hiện ở giữa màn hình với overlay tối phía sau
- Tiêu đề **"Chỉnh sửa thông tin học sinh"** ở đầu modal
- Nút đóng (×) ở góc trên bên phải để đóng modal
- Form trong modal có 3 trường đã điền sẵn thông tin hiện tại:
  - **Họ tên**: Đã điền sẵn tên học sinh
  - **Tuổi**: Đã điền sẵn tuổi
  - **Lớp**: Đã điền sẵn lớp
- Hai nút ở cuối form:
  - **"Cập nhật"** (màu xanh lá) để lưu thay đổi
  - **"Hủy"** (màu xám) để đóng modal mà không lưu
- Modal có animation fade-in mượt mà khi mở

Sau khi cập nhật thành công, modal sẽ đóng và danh sách được cập nhật:

![Kết quả Bài 3 - Danh sách sau khi cập nhật](スクリーンショット%202025-12-06%20101752.png)

**Mô tả sau khi cập nhật:**
- Modal tự động đóng sau khi cập nhật thành công
- Thông tin học sinh trong bảng được cập nhật ngay lập tức
- Không cần reload trang hay chuyển trang
- Giao diện vẫn ở trang danh sách, không bị gián đoạn

### Bài 4: Chức năng xóa học sinh

Sau khi hoàn thành Bài 4, khi bấm nút "Xóa", một hộp thoại xác nhận sẽ xuất hiện với tên học sinh cụ thể:

![Kết quả Bài 4 - Hộp thoại xác nhận xóa](スクリーンショット%202025-12-06%20102438.png)

**Mô tả hộp thoại xác nhận:**
- **Hộp thoại xác nhận** xuất hiện khi bấm nút "Xóa"
- Hiển thị thông báo: **"Bạn có chắc muốn xóa học sinh [Tên học sinh] này?"**
- Ví dụ: "Bạn có chắc muốn xóa học sinh Minh Khôi này?"
- Hai nút để lựa chọn:
  - **"OK"** (màu tím nhạt) để xác nhận xóa
  - **"Cancel"** (màu tím đậm) để hủy bỏ thao tác xóa
- Giúp người dùng xác nhận đúng học sinh cần xóa, tránh xóa nhầm

Sau khi xác nhận xóa thành công, học sinh sẽ biến mất khỏi danh sách:

![Kết quả Bài 4 - Danh sách sau khi xóa](スクリーンショット%202025-12-06%20102445.png)

**Mô tả sau khi xóa:**
- Học sinh đã xóa sẽ biến mất ngay khỏi bảng danh sách
- Danh sách được cập nhật tự động mà không cần reload trang
- Các học sinh còn lại vẫn hiển thị đầy đủ thông tin
- Giao diện vẫn ở trang danh sách, không bị gián đoạn
- Trong ví dụ: Học sinh "Minh Khôi" đã bị xóa, chỉ còn 4 học sinh trong danh sách

### Bài 5: Chức năng tìm kiếm học sinh theo tên

Sau khi hoàn thành Bài 5, giao diện sẽ có ô tìm kiếm với icon và hiển thị kết quả:

![Kết quả Bài 5 - Tìm kiếm học sinh](スクリーンショット%202025-12-06%20102957.png)

**Mô tả chức năng tìm kiếm:**
- **Ô tìm kiếm** được đặt phía trên bảng danh sách, căn giữa với max-width 500px
- **Icon tìm kiếm (🔍)** ở bên trái ô input để dễ nhận biết
- **Nút xóa (×)** xuất hiện ở bên phải khi có nội dung trong ô tìm kiếm
- **Hiển thị số kết quả** phía dưới ô tìm kiếm: "Tìm thấy X học sinh" hoặc "Không tìm thấy học sinh nào"
- Trong ví dụ: Tìm kiếm với từ khóa "repellendus" → Tìm thấy 1 học sinh
- **Tìm kiếm theo thời gian thực**: Danh sách tự động lọc ngay khi người dùng gõ
- **Không phân biệt hoa thường**: "repellendus", "Repellendus", "REPELLENDUS" đều cho kết quả giống nhau
- **Giao diện đẹp mắt**: Border và shadow khi focus, transitions mượt mà
- Chỉ hiển thị các học sinh có tên chứa từ khóa tìm kiếm trong bảng

**Ưu điểm:**
- Tìm kiếm nhanh chóng, không cần bấm nút
- Hiển thị số lượng kết quả giúp người dùng biết có bao nhiêu học sinh khớp
- Nút xóa giúp xóa nhanh từ khóa để xem lại toàn bộ danh sách
- Giao diện hiện đại, dễ sử dụng

### Bài 6: Chức năng sắp xếp danh sách học sinh theo tên

Sau khi hoàn thành Bài 6, giao diện sẽ có nút sắp xếp cạnh ô tìm kiếm:

![Kết quả Bài 6 - Sắp xếp A → Z](スクリーンショット%202025-12-06%20103518.png)

**Mô tả sắp xếp A → Z:**
- **Nút sắp xếp** (màu xanh dương) được đặt cạnh ô tìm kiếm
- Hiển thị **"↑ A → Z"** khi sắp xếp tăng dần (từ A đến Z)
- Danh sách học sinh được sắp xếp theo thứ tự bảng chữ cái
- Trong ví dụ: Danh sách 8 học sinh được sắp xếp từ "Adipisci vel animi" đến "Vero et laboriosam"
- Học sinh có tên bắt đầu bằng chữ cái nhỏ hơn sẽ đứng trước

Khi bấm nút sắp xếp, thứ tự sẽ đảo ngược:

![Kết quả Bài 6 - Sắp xếp Z → A](スクリーンショット%202025-12-06%20103524.png)

**Mô tả sắp xếp Z → A:**
- Nút sắp xếp hiển thị **"↓ Z → A"** khi sắp xếp giảm dần (từ Z đến A)
- Danh sách học sinh được sắp xếp ngược lại theo thứ tự bảng chữ cái
- Trong ví dụ: Danh sách 8 học sinh được sắp xếp từ "Vero et laboriosam" đến "Adipisci vel animi"
- Học sinh có tên bắt đầu bằng chữ cái lớn hơn sẽ đứng trước
- Có thể bấm nút nhiều lần để đảo qua lại giữa A→Z và Z→A

**Tính năng:**
- **Toggle đơn giản**: Một nút để chuyển đổi giữa hai chế độ sắp xếp
- **Kết hợp với tìm kiếm**: Sắp xếp áp dụng cho danh sách đã lọc
- **Không phân biệt hoa thường**: So sánh tên không bị ảnh hưởng bởi chữ hoa/chữ thường
- **Hiển thị trạng thái rõ ràng**: Nút hiển thị mũi tên và hướng sắp xếp hiện tại
- **Giao diện đẹp**: Nút có shadow, hover effects và transitions mượt mà
- **Không ảnh hưởng dữ liệu gốc**: Chỉ thay đổi cách hiển thị, không thay đổi dữ liệu trong database

**Ưu điểm:**
- Dễ sử dụng: Chỉ cần một cú click để thay đổi thứ tự
- Hiển thị trạng thái rõ ràng giúp người dùng biết đang ở chế độ nào
- Kết hợp tốt với tìm kiếm để quản lý danh sách hiệu quả
- Giao diện hiện đại, phù hợp với thiết kế tổng thể

## Cấu trúc dữ liệu Student

Mỗi học sinh có các trường:
- `name` (String, required): Họ tên
- `age` (Number, required): Tuổi
- `class` (String, required): Lớp

## Yêu cầu hệ thống

- Node.js (v14 trở lên)
- npm hoặc yarn
- Docker Desktop (để chạy MongoDB)
