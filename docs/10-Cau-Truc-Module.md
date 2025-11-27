# 10. CẤU TRÚC MODULE HỆ THỐNG

## 10.1. Tổng Quan

Hệ thống đã được tách thành các module riêng biệt để dễ bảo trì, mở rộng và quản lý code. Mỗi chức năng được tổ chức trong các thư mục riêng.

## 10.2. Cấu Trúc Thư Mục

```
CuaHangGiay/
├── server.js                 # File chính, khởi động server
├── package.json
├── config/
│   └── initData.js          # Khởi tạo dữ liệu ban đầu
├── middleware/
│   └── auth.js              # Middleware authentication & authorization
├── controllers/
│   ├── authController.js     # Xử lý đăng nhập, đăng ký
│   ├── userController.js     # Xử lý quản lý người dùng
│   ├── productController.js  # Xử lý quản lý sản phẩm
│   ├── orderController.js   # Xử lý quản lý đơn hàng
│   ├── customerController.js # Xử lý quản lý khách hàng
│   └── statsController.js    # Xử lý thống kê
├── routes/
│   ├── authRoutes.js         # Routes cho authentication
│   ├── userRoutes.js         # Routes cho users
│   ├── productRoutes.js      # Routes cho products
│   ├── orderRoutes.js        # Routes cho orders
│   ├── customerRoutes.js     # Routes cho customers
│   └── statsRoutes.js        # Routes cho stats
├── models/                   # Data models (tương tác với database)
│   ├── User.js
│   ├── Product.js
│   ├── ProductVariant.js
│   ├── Category.js
│   ├── Invoice.js
│   └── ...
├── config/
│   ├── database.js          # Cấu hình kết nối MySQL
│   └── initData.js          # Khởi tạo dữ liệu ban đầu
└── public/                   # Frontend files
    ├── login.html
    ├── register.html
    └── ...
```

## 10.3. Chi Tiết Các Module

### 10.3.1. Config (`config/`)

**initData.js**
- Khởi tạo các file JSON nếu chưa tồn tại
- Tạo tài khoản admin mặc định nếu chưa có user nào

### 10.3.2. Middleware (`middleware/`)

**auth.js**
- `authenticateToken`: Kiểm tra JWT token
- `authorize`: Kiểm tra quyền truy cập theo vai trò
- Export `JWT_SECRET` để sử dụng trong controllers

### 10.3.3. Controllers (`controllers/`)

Mỗi controller chứa các hàm xử lý logic nghiệp vụ:

**authController.js**
- `register`: Đăng ký tài khoản khách hàng mới
- `login`: Đăng nhập
- `getMe`: Lấy thông tin người dùng hiện tại

**userController.js**
- `getAllUsers`: Lấy danh sách tất cả người dùng
- `getUserById`: Lấy thông tin người dùng theo ID
- `createUser`: Tạo người dùng mới (Admin)
- `updateUser`: Cập nhật thông tin người dùng
- `deleteUser`: Xóa người dùng

**productController.js**
- `getAllProducts`: Lấy danh sách sản phẩm
- `getProductById`: Lấy thông tin sản phẩm theo ID
- `createProduct`: Tạo sản phẩm mới (Admin)
- `updateProduct`: Cập nhật sản phẩm (Admin)
- `deleteProduct`: Xóa sản phẩm (Admin)

**orderController.js**
- `getAllOrders`: Lấy danh sách đơn hàng (có phân quyền)
- `getOrderById`: Lấy thông tin đơn hàng theo ID
- `createOrder`: Tạo đơn hàng mới
- `updateOrder`: Cập nhật đơn hàng
- `deleteOrder`: Xóa đơn hàng (Admin)

**customerController.js**
- `getAllCustomers`: Lấy danh sách khách hàng
- `getCustomerById`: Lấy thông tin khách hàng theo ID
- `createCustomer`: Tạo khách hàng mới
- `updateCustomer`: Cập nhật thông tin khách hàng
- `deleteCustomer`: Xóa khách hàng (Admin)

**statsController.js**
- `getStats`: Lấy thống kê tổng quan

### 10.3.4. Routes (`routes/`)

Mỗi route file định nghĩa các endpoint và middleware tương ứng:

**authRoutes.js**
- `POST /api/auth/register` - Đăng ký (public)
- `POST /api/auth/login` - Đăng nhập (public)
- `GET /api/auth/me` - Lấy thông tin user hiện tại (protected)

**userRoutes.js**
- Tất cả routes yêu cầu Admin role
- `GET /api/users` - Lấy danh sách users
- `GET /api/users/:id` - Lấy user theo ID
- `POST /api/users` - Tạo user mới
- `PUT /api/users/:id` - Cập nhật user
- `DELETE /api/users/:id` - Xóa user

**productRoutes.js**
- `GET /api/products` - Lấy danh sách (public)
- `GET /api/products/:id` - Lấy theo ID (public)
- `POST /api/products` - Tạo mới (Admin)
- `PUT /api/products/:id` - Cập nhật (Admin)
- `DELETE /api/products/:id` - Xóa (Admin)

**orderRoutes.js**
- Tất cả routes yêu cầu authentication
- `GET /api/orders` - Lấy danh sách (có phân quyền)
- `GET /api/orders/:id` - Lấy theo ID
- `POST /api/orders` - Tạo mới (Sales Staff, Customer)
- `PUT /api/orders/:id` - Cập nhật (Admin, Sales Staff)
- `DELETE /api/orders/:id` - Xóa (Admin)

**customerRoutes.js**
- Tất cả routes yêu cầu authentication
- `GET /api/customers` - Lấy danh sách (Admin, Sales Staff)
- `GET /api/customers/:id` - Lấy theo ID (Admin, Sales Staff)
- `POST /api/customers` - Tạo mới (Admin, Sales Staff)
- `PUT /api/customers/:id` - Cập nhật (Admin, Sales Staff)
- `DELETE /api/customers/:id` - Xóa (Admin)

**statsRoutes.js**
- `GET /api/stats` - Lấy thống kê (Admin, Sales Staff, Warehouse Staff)

### 10.3.5. Models (`models/`)

Các lớp Model đóng gói các thao tác với cơ sở dữ liệu MySQL:

**User.js**
- `findAll()`: Lấy danh sách tất cả users
- `findById()`: Tìm user theo ID
- `findByUsername()`: Tìm user theo username
- `create()`: Tạo user mới (tự động hash password)
- `update()`: Cập nhật thông tin user
- `delete()`: Xóa user

**Product.js**
- `findAll()`: Lấy danh sách sản phẩm
- `findById()`: Tìm sản phẩm theo ID
- `create()`: Tạo sản phẩm mới
- `update()`: Cập nhật sản phẩm
- `delete()`: Xóa sản phẩm

**ProductVariant.js**
- `findAll()`: Lấy danh sách variants
- `findById()`: Tìm variant theo ID
- `findByProductId()`: Lấy tất cả variants của một product
- `create()`: Tạo variant mới
- `updateStock()`: Cập nhật số lượng tồn kho

**Invoice.js, ImportReceipt.js, ...**
- Tương tự các model khác với các phương thức CRUD và nghiệp vụ chuyên biệt

### 10.3.6. Config (`config/`)

**database.js**
- `query()`: Thực thi SQL query
- `transaction()`: Xử lý transaction
- `pool`: Connection pool cho MySQL
- `testConnection()`: Kiểm tra kết nối database

**initData.js**
- `initializeData()`: Khởi tạo dữ liệu ban đầu (tạo admin user nếu chưa có)

## 10.4. Luồng Xử Lý Request

```
Client Request
    ↓
server.js (Express app)
    ↓
Route Handler (routes/*.js)
    ↓
Middleware (authenticateToken, authorize)
    ↓
Controller (controllers/*.js)
    ↓
Model (models/*.js)
    ↓
Database (MySQL via mysql2)
    ↓
Response (JSON)
```

## 10.5. Lợi Ích Của Cấu Trúc Mới

### 10.5.1. Dễ Bảo Trì
- Mỗi chức năng trong file riêng
- Dễ tìm và sửa lỗi
- Code rõ ràng, dễ đọc

### 10.5.2. Dễ Mở Rộng
- Thêm chức năng mới: tạo controller và route mới
- Không ảnh hưởng đến code cũ
- Có thể tái sử dụng middleware và utils

### 10.5.3. Tách Biệt Trách Nhiệm
- Routes: Định nghĩa endpoints
- Controllers: Xử lý logic nghiệp vụ
- Middleware: Xử lý authentication/authorization
- Utils: Helper functions

### 10.5.4. Dễ Test
- Có thể test từng module riêng biệt
- Mock dependencies dễ dàng
- Unit test và integration test

### 10.5.5. Team Collaboration
- Nhiều người có thể làm việc song song
- Giảm conflict khi merge code
- Code review dễ dàng hơn

## 10.6. Cách Thêm Chức Năng Mới

Ví dụ: Thêm chức năng quản lý nhà cung cấp (Suppliers)

### Bước 1: Tạo Model
```javascript
// models/Supplier.js
const { query } = require('../config/database');

class Supplier {
  static async findAll() {
    const sql = 'SELECT * FROM suppliers ORDER BY created_at DESC';
    return await query(sql);
  }
  // ... implement CRUD operations
}
```

### Bước 2: Tạo Controller
```javascript
// controllers/supplierController.js
const Supplier = require('../models/Supplier');
// ... implement business logic
```

### Bước 3: Tạo Routes
```javascript
// routes/supplierRoutes.js
const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const supplierController = require('../controllers/supplierController');

router.use(authenticateToken);
router.get('/', authorize('admin'), supplierController.getAllSuppliers);
// ... other routes
```

### Bước 4: Đăng Ký Routes trong server.js
```javascript
const supplierRoutes = require('./routes/supplierRoutes');
app.use('/api/suppliers', supplierRoutes);
```

## 10.7. Best Practices

1. **Naming Convention**
   - Controllers: `*Controller.js`
   - Routes: `*Routes.js`
   - Middleware: `*.js` hoặc `*Middleware.js`

2. **Error Handling**
   - Sử dụng try-catch trong controllers
   - Trả về status code phù hợp
   - Error message rõ ràng

3. **Code Organization**
   - Mỗi file chỉ làm một việc
   - Functions ngắn gọn, dễ hiểu
   - Comment khi cần thiết

4. **Security**
   - Luôn validate input
   - Sử dụng middleware authentication
   - Kiểm tra quyền truy cập

## 10.8. Kết Luận

Cấu trúc module mới giúp code:
- ✅ Dễ đọc và hiểu
- ✅ Dễ bảo trì và mở rộng
- ✅ Dễ test
- ✅ Tuân thủ nguyên tắc SOLID
- ✅ Phù hợp với best practices của Node.js/Express

