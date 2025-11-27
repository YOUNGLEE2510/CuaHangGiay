# 13. CÔNG NGHỆ SỬ DỤNG

## 13.1. Tổng Quan

Hệ thống quản lý cửa hàng giày được xây dựng dựa trên kiến trúc web hiện đại, sử dụng các công nghệ phổ biến và mạnh mẽ để đảm bảo tính ổn định, bảo mật và khả năng mở rộng. Hệ thống được chia thành hai phần chính: phía Client (Frontend) và phía Server (Backend), giao tiếp với nhau thông qua RESTful API.

## 13.2. Công Nghệ Phía Client (Frontend)

### 13.2.1. HTML5

HTML5 đóng vai trò cốt lõi trong việc định hình cấu trúc và bố cục nội dung của các trang chức năng trong hệ thống. Các trang HTML được thiết kế với cấu trúc semantic, sử dụng các thẻ HTML5 như `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, và `<footer>` để tạo ra cấu trúc rõ ràng và dễ bảo trì.

**Các trang chính:**
- `login.html`: Trang đăng nhập và xác thực người dùng
- `register.html`: Trang đăng ký tài khoản khách hàng mới
- `admin-dashboard.html`: Dashboard dành cho quản trị viên
- `sales-dashboard.html`: Dashboard dành cho nhân viên bán hàng
- `warehouse-dashboard.html`: Dashboard dành cho nhân viên kho
- `customer-dashboard.html`: Dashboard dành cho khách hàng
- `admin-products.html`, `admin-users.html`: Các trang quản lý dành cho admin

### 13.2.2. CSS3

CSS3 được ứng dụng để thiết kế kiểu dáng, màu sắc và hiệu ứng trực quan cho toàn bộ hệ thống. Hệ thống sử dụng:

- **CSS Variables**: Để quản lý màu sắc và theme một cách nhất quán
- **Flexbox và Grid Layout**: Để tạo bố cục responsive và linh hoạt
- **Media Queries**: Để đảm bảo giao diện hiển thị tốt trên các thiết bị khác nhau
- **CSS Transitions và Animations**: Để tạo hiệu ứng mượt mà cho các tương tác người dùng

### 13.2.3. JavaScript (Vanilla JS)

JavaScript được sử dụng để xử lý toàn bộ logic phía client, bao gồm:

**Xử lý sự kiện và tương tác:**
- Validation dữ liệu nhập vào trước khi gửi lên server
- Xử lý các sự kiện click, submit form, và các tương tác khác
- Cập nhật giao diện động mà không cần tải lại trang

**Quản lý Authentication:**
- Lưu trữ JWT token trong `localStorage`
- Kiểm tra quyền truy cập và điều hướng người dùng
- Xử lý logout và làm mới token

**API Communication:**
- Sử dụng Fetch API để giao tiếp với RESTful API
- Tự động gửi token trong header `Authorization` cho các request được bảo vệ
- Xử lý lỗi và hiển thị thông báo phù hợp

**Các file JavaScript chính:**
- `auth.js`: Xử lý authentication, authorization, và API calls có xác thực
- `app.js`: Helper functions cho API calls và format dữ liệu
- `dashboard.js`: Logic cho dashboard và thống kê
- `products.js`, `orders.js`, `customers.js`: Logic cho các trang quản lý tương ứng

### 13.2.4. Kiến Trúc Frontend

Hệ thống sử dụng kiến trúc **Multi-Page Application (MPA)** với các trang HTML tĩnh được tải độc lập. Mỗi trang có thể load các file JavaScript riêng để xử lý logic cụ thể. Cách tiếp cận này:

- **Ưu điểm**: Đơn giản, dễ hiểu, không cần build process, SEO-friendly
- **Nhược điểm**: Cần tải lại trang khi chuyển đổi giữa các trang (nhưng được bù đắp bằng việc sử dụng localStorage để lưu trữ state)

## 13.3. Công Nghệ Phía Server (Backend)

### 13.3.1. Node.js

Node.js được lựa chọn làm nền tảng runtime cho phía server. Node.js là một môi trường thực thi JavaScript được xây dựng trên engine V8 của Google Chrome, cho phép chạy JavaScript phía server với các đặc điểm:

- **Event-driven và Non-blocking I/O**: Cho phép xử lý nhiều request đồng thời một cách hiệu quả
- **NPM Ecosystem**: Tận dụng hệ sinh thái package phong phú của Node.js
- **Single Language**: Sử dụng JavaScript cho cả frontend và backend, giảm thiểu context switching

### 13.3.2. Express.js Framework

Express.js là framework web nhẹ, linh hoạt và mạnh mẽ được xây dựng trên Node.js. Express.js cung cấp:

- **Routing**: Định nghĩa các endpoint API một cách rõ ràng và có tổ chức
- **Middleware**: Xử lý các tác vụ chung như authentication, CORS, parsing request body
- **Error Handling**: Xử lý lỗi tập trung và nhất quán

**Ví dụ cấu trúc route:**
```javascript
// routes/productRoutes.js
router.get('/', getAllProducts);           // GET /api/products
router.get('/:id', getProductById);       // GET /api/products/:id
router.post('/', authenticateToken, authorize('admin'), createProduct);
router.put('/:id', authenticateToken, authorize('admin'), updateProduct);
router.delete('/:id', authenticateToken, authorize('admin'), deleteProduct);
```

### 13.3.3. Kiến Trúc MVC (Model-View-Controller)

Hệ thống được tổ chức theo mô hình MVC để tách biệt rõ ràng các trách nhiệm:

**Model (models/):**
- Đóng gói logic truy cập dữ liệu
- Tương tác trực tiếp với cơ sở dữ liệu MySQL
- Chứa các phương thức CRUD và nghiệp vụ chuyên biệt

**View (public/):**
- Các file HTML, CSS, JavaScript
- Hiển thị dữ liệu và giao diện người dùng
- Giao tiếp với server qua RESTful API

**Controller (controllers/):**
- Xử lý logic nghiệp vụ
- Nhận request từ routes
- Gọi các phương thức của Model
- Trả về response cho client

**Routes (routes/):**
- Định nghĩa các endpoint API
- Áp dụng middleware (authentication, authorization)
- Kết nối request với controller tương ứng

### 13.3.4. MySQL Database

Hệ thống sử dụng MySQL làm hệ quản lý cơ sở dữ liệu quan hệ (RDBMS). MySQL được chọn vì:

- **Độ tin cậy cao**: Được sử dụng rộng rãi trong các ứng dụng enterprise
- **Hiệu năng tốt**: Xử lý tốt các truy vấn phức tạp và lượng dữ liệu lớn
- **ACID Compliance**: Đảm bảo tính nhất quán dữ liệu
- **Hỗ trợ Transactions**: Quan trọng cho các nghiệp vụ như tạo hóa đơn và nhập hàng

**Kết nối Database:**
- Sử dụng thư viện `mysql2` với Promise-based API
- Connection pooling để tối ưu hiệu năng
- Hỗ trợ transactions cho các thao tác phức tạp

### 13.3.5. Models Pattern

Thay vì sử dụng DAO (Data Access Object) như trong Java, hệ thống sử dụng **Models Pattern** với các lớp Model:

**Ví dụ Model:**
```javascript
// models/Product.js
class Product {
  static async findAll() {
    const sql = 'SELECT * FROM products ORDER BY created_at DESC';
    return await query(sql);
  }
  
  static async findById(id) {
    const sql = 'SELECT * FROM products WHERE product_id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }
  
  static async create(data) {
    const sql = `INSERT INTO products (...) VALUES (...)`;
    const result = await query(sql, [...]);
    return await this.findById(result.insertId);
  }
}
```

**Ưu điểm:**
- Tách biệt logic truy cập dữ liệu khỏi business logic
- Dễ dàng test và mock
- Tái sử dụng code
- Dễ bảo trì và mở rộng

## 13.4. Các Thư Viện và Công Nghệ Bổ Sung

### 13.4.1. Xác Thực và Bảo Mật

**JSON Web Token (JWT) - `jsonwebtoken`:**
- Tạo và xác thực token cho các phiên đăng nhập
- Stateless authentication, không cần lưu session trên server
- Token chứa thông tin user (id, username, role) và có thời hạn (7 ngày)

**bcryptjs:**
- Mã hóa mật khẩu sử dụng thuật toán bcrypt
- Hash password trước khi lưu vào database
- So sánh password khi đăng nhập bằng `bcrypt.compare()`

### 13.4.2. Xử Lý Dữ Liệu và Cấu Hình

**dotenv:**
- Quản lý biến môi trường từ file `.env`
- Bảo mật thông tin nhạy cảm (database credentials, JWT secret)
- Dễ dàng cấu hình cho các môi trường khác nhau (development, production)

**uuid:**
- Tạo định danh duy nhất (UUID) cho các thực thể
- Được sử dụng khi cần tạo ID trước khi insert vào database

### 13.4.3. Middleware và Tiện Ích

**CORS (Cross-Origin Resource Sharing):**
- Cho phép frontend giao tiếp với API từ các domain khác nhau
- Cấu hình trong Express để cho phép các origin cụ thể

**body-parser:**
- Phân tích và parse dữ liệu từ HTTP request body
- Hỗ trợ JSON, URL-encoded, và multipart/form-data
- Tự động parse JSON thành JavaScript object

## 13.5. Kiến Trúc RESTful API

### 13.5.1. Nguyên Tắc REST

Hệ thống được thiết kế theo chuẩn RESTful API với các nguyên tắc:

- **Resource-based URLs**: Mỗi resource có URL riêng (ví dụ: `/api/products`, `/api/invoices`)
- **HTTP Methods**: Sử dụng đúng phương thức HTTP cho từng hành động
- **Stateless**: Mỗi request chứa đầy đủ thông tin cần thiết, không phụ thuộc vào state của server
- **JSON Response**: Tất cả response trả về dưới dạng JSON

### 13.5.2. Các Phương Thức HTTP

**GET**: Lấy thông tin (Read)
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/:id` - Lấy thông tin sản phẩm theo ID
- `GET /api/invoices` - Lấy danh sách hóa đơn

**POST**: Tạo mới (Create)
- `POST /api/products` - Tạo sản phẩm mới
- `POST /api/invoices` - Tạo hóa đơn mới
- `POST /api/auth/login` - Đăng nhập

**PUT**: Cập nhật (Update)
- `PUT /api/products/:id` - Cập nhật sản phẩm
- `PUT /api/invoices/:id` - Cập nhật hóa đơn

**DELETE**: Xóa (Delete)
- `DELETE /api/products/:id` - Xóa sản phẩm
- `DELETE /api/invoices/:id` - Xóa hóa đơn

### 13.5.3. Authentication và Authorization

**Authentication (Xác thực):**
- Middleware `authenticateToken` kiểm tra JWT token trong header `Authorization`
- Format: `Authorization: Bearer <token>`
- Nếu không có token hoặc token không hợp lệ, trả về 401 Unauthorized

**Authorization (Phân quyền):**
- Middleware `authorize` kiểm tra role của user
- Mỗi endpoint có thể yêu cầu một hoặc nhiều role cụ thể
- Ví dụ: `authorize('admin', 'sale')` - chỉ admin và sale mới được truy cập

### 13.5.4. Ví Dụ API Endpoints

**Public Endpoints (Không cần authentication):**
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký
- `GET /api/products` - Xem danh sách sản phẩm
- `GET /api/categories` - Xem danh sách danh mục

**Protected Endpoints (Cần authentication):**
- `GET /api/users` - Lấy danh sách users (Admin only)
- `POST /api/products` - Tạo sản phẩm (Admin only)
- `GET /api/invoices` - Lấy danh sách hóa đơn (tất cả authenticated users)
- `POST /api/invoices` - Tạo hóa đơn (Admin, Sale, Customer)
- `GET /api/stats` - Lấy thống kê (Admin, Sale, Warehouse)

## 13.6. Luồng Xử Lý Request

```
1. Client gửi HTTP Request
   ↓
2. Express.js nhận request tại route handler
   ↓
3. Middleware authenticateToken kiểm tra JWT token
   ↓
4. Middleware authorize kiểm tra quyền truy cập
   ↓
5. Controller xử lý logic nghiệp vụ
   ↓
6. Controller gọi Model để truy cập database
   ↓
7. Model thực thi SQL query qua mysql2
   ↓
8. Database trả về kết quả
   ↓
9. Model trả về dữ liệu cho Controller
   ↓
10. Controller format và trả về JSON response
   ↓
11. Client nhận và xử lý response
```

## 13.7. Ưu Điểm Của Công Nghệ Stack

### 13.7.1. Node.js + Express.js

- **Hiệu năng cao**: Event-driven, non-blocking I/O
- **Phát triển nhanh**: JavaScript cho cả frontend và backend
- **Hệ sinh thái phong phú**: NPM với hàng triệu package
- **Dễ học và sử dụng**: Cú pháp đơn giản, tài liệu đầy đủ

### 13.7.2. MySQL

- **Độ tin cậy**: Được sử dụng rộng rãi, ổn định
- **Hiệu năng**: Xử lý tốt các truy vấn phức tạp
- **ACID**: Đảm bảo tính nhất quán dữ liệu
- **Hỗ trợ tốt**: Cộng đồng lớn, tài liệu phong phú

### 13.7.3. RESTful API

- **Chuẩn mở**: Dễ tích hợp với các hệ thống khác
- **Stateless**: Dễ scale và maintain
- **Rõ ràng**: URL và HTTP methods mô tả rõ ràng hành động
- **Hỗ trợ tốt**: Hầu hết các framework và tool đều hỗ trợ REST

## 13.8. Kết Luận

Stack công nghệ được lựa chọn phù hợp với yêu cầu của hệ thống quản lý cửa hàng giày:

- ✅ **Hiệu năng cao**: Node.js xử lý tốt nhiều request đồng thời
- ✅ **Bảo mật**: JWT authentication, bcrypt password hashing
- ✅ **Dễ bảo trì**: Kiến trúc MVC rõ ràng, code có tổ chức
- ✅ **Khả năng mở rộng**: Dễ dàng thêm tính năng mới
- ✅ **Tương thích**: RESTful API dễ tích hợp với các hệ thống khác
