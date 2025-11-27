# 👟 Trang Web Quản Lý Cửa Hàng Giày

Hệ thống quản lý cửa hàng giày đầy đủ với các tính năng quản lý sản phẩm, đơn hàng, khách hàng, nhân viên, nhà cung cấp và dashboard thống kê. Hệ thống được xây dựng với kiến trúc MVC, sử dụng Node.js/Express.js cho backend và HTML5/CSS3/JavaScript cho frontend.

## ✨ Tính Năng

- **Authentication & Authorization**: Đăng nhập, đăng ký với JWT token, phân quyền theo vai trò
- **Dashboard**: Hiển thị thống kê tổng quan về cửa hàng cho từng vai trò
- **Quản lý Sản Phẩm**: Thêm, sửa, xóa sản phẩm giày với variants (size, color, stock)
- **Quản lý Hóa Đơn**: Tạo và quản lý hóa đơn bán hàng
- **Quản lý Nhập Hàng**: Quản lý phiếu nhập hàng từ nhà cung cấp
- **Quản lý Khách Hàng**: Quản lý thông tin khách hàng
- **Quản lý Nhân Viên**: Quản lý thông tin nhân viên
- **Quản lý Nhà Cung Cấp**: Quản lý thông tin nhà cung cấp
- **Quản lý Danh Mục**: Quản lý danh mục sản phẩm
- **Lịch Sử Tồn Kho**: Theo dõi lịch sử thay đổi số lượng tồn kho
- **Tìm kiếm & Lọc**: Tìm kiếm và lọc dữ liệu theo nhiều tiêu chí
- **Responsive Design**: Giao diện thân thiện, hỗ trợ mobile

## 🚀 Cài Đặt

### Yêu Cầu Hệ Thống

- Node.js (v14 trở lên)
- MySQL (v5.7 trở lên hoặc v8.0+)
- npm hoặc yarn

### Các Bước Cài Đặt

1. **Clone repository hoặc tải source code**

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Cấu hình database:**
   - Tạo file `.env` trong thư mục gốc (hoặc sử dụng cấu hình mặc định trong `config/database.js`)
   - Cấu hình thông tin kết nối MySQL:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shoe_store_db
JWT_SECRET=your-secret-key-change-in-production
PORT=3000
```

4. **Tạo database và tables:**
   - Đảm bảo MySQL đang chạy
   - Tạo database `shoe_store_db` (hoặc tên database bạn đã cấu hình)
   - Import các bảng từ file SQL (nếu có) hoặc để hệ thống tự tạo

5. **Chạy server:**
```bash
npm start
```

Hoặc chạy ở chế độ development (tự động reload):
```bash
npm run dev
```

6. **Mở trình duyệt và truy cập:**
```
http://localhost:3000
```

## 📁 Cấu Trúc Dự Án

```
CuaHangGiay/
├── server.js                 # Backend server (Express.js) - Entry point
├── package.json              # Dependencies và scripts
├── .env                      # Biến môi trường (tạo file này)
│
├── config/                   # Cấu hình
│   ├── database.js          # Cấu hình kết nối MySQL
│   └── initData.js          # Khởi tạo dữ liệu ban đầu
│
├── middleware/              # Middleware
│   └── auth.js              # Authentication & Authorization middleware
│
├── models/                  # Data Models (tương tác với database)
│   ├── User.js
│   ├── Product.js
│   ├── ProductVariant.js
│   ├── Category.js
│   ├── Customer.js
│   ├── Employee.js
│   ├── Supplier.js
│   ├── Invoice.js
│   ├── InvoiceDetail.js
│   ├── ImportReceipt.js
│   ├── ImportReceiptDetail.js
│   └── StockHistory.js
│
├── controllers/             # Business Logic Controllers
│   ├── authController.js
│   ├── userController.js
│   ├── productController.js
│   ├── categoryController.js
│   ├── customerController.js
│   ├── employeeController.js
│   ├── supplierController.js
│   ├── invoiceController.js
│   ├── importReceiptController.js
│   ├── stockHistoryController.js
│   └── statsController.js
│
├── routes/                  # API Routes
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   ├── customerRoutes.js
│   ├── employeeRoutes.js
│   ├── supplierRoutes.js
│   ├── invoiceRoutes.js
│   ├── importReceiptRoutes.js
│   ├── stockHistoryRoutes.js
│   └── statsRoutes.js
│
├── public/                  # Frontend files (Static)
│   ├── login.html           # Trang đăng nhập
│   ├── register.html        # Trang đăng ký
│   ├── admin-dashboard.html # Dashboard admin
│   ├── sales-dashboard.html # Dashboard nhân viên bán hàng
│   ├── warehouse-dashboard.html # Dashboard nhân viên kho
│   ├── customer-dashboard.html  # Dashboard khách hàng
│   ├── admin-products.html  # Quản lý sản phẩm
│   ├── admin-users.html     # Quản lý người dùng
│   ├── products.html        # Xem sản phẩm
│   ├── orders.html          # Quản lý đơn hàng
│   ├── customers.html       # Quản lý khách hàng
│   ├── styles.css           # CSS styling
│   ├── auth.js              # Authentication helpers
│   ├── app.js               # Shared JavaScript utilities
│   ├── dashboard.js         # Dashboard logic
│   ├── products.js          # Products logic
│   ├── orders.js            # Orders logic
│   └── customers.js         # Customers logic
│
├── scripts/                 # Utility scripts
│   └── hash-passwords.js    # Script hash passwords
│
└── docs/                    # Tài liệu
    ├── README.md
    ├── 01-Khao-Sat-Yeu-Cau-He-Thong.md
    ├── 02-Phan-Tich-He-Thong.md
    ├── 10-Cau-Truc-Module.md
    ├── 12-Ket-Noi-MySQL.md
    └── 13-Cong-Nghe-Su-Dung.md
```

## 🛠️ Công Nghệ Sử Dụng

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MySQL**: Relational database (sử dụng `mysql2` với Promise-based API)
- **JWT (jsonwebtoken)**: Authentication
- **bcryptjs**: Password hashing
- **dotenv**: Environment variables management
- **CORS**: Cross-Origin Resource Sharing
- **body-parser**: Request body parsing

### Frontend
- **HTML5**: Semantic markup với các thẻ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **CSS3**: 
  - CSS Variables cho theme management
  - Flexbox và Grid Layout cho responsive design
  - Media Queries cho mobile support
  - CSS Transitions và Animations
- **JavaScript (Vanilla JS)**: 
  - Fetch API cho API calls
  - localStorage cho token storage
  - Event handling và DOM manipulation

### Kiến Trúc
- **MVC Pattern**: Model-View-Controller
- **RESTful API**: Resource-based URLs, HTTP methods chuẩn
- **Multi-Page Application (MPA)**: Các trang HTML tĩnh được tải độc lập

## 👥 Vai Trò Người Dùng

### Admin (Quản Trị Viên)
- Toàn quyền quản lý hệ thống
- Quản lý người dùng, sản phẩm, đơn hàng, khách hàng, nhân viên, nhà cung cấp
- Xem tất cả báo cáo và thống kê

### Sale (Nhân Viên Bán Hàng)
- Tạo và quản lý hóa đơn bán hàng
- Xem sản phẩm, khách hàng
- Xem thống kê bán hàng

### Warehouse (Nhân Viên Kho)
- Quản lý phiếu nhập hàng
- Quản lý tồn kho
- Xem lịch sử tồn kho

### Customer (Khách Hàng)
- Xem sản phẩm
- Tạo đơn hàng
- Xem lịch sử đơn hàng của mình

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Products
- `GET /api/products` - Lấy danh sách sản phẩm (public)
- `GET /api/products/:id` - Lấy sản phẩm theo ID
- `POST /api/products` - Tạo sản phẩm mới (Admin only)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin only)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin only)
- `GET /api/products/variants` - Lấy danh sách variants
- `GET /api/products/variants/:id` - Lấy variant theo ID
- `POST /api/products/variants` - Tạo variant mới (Admin only)
- `PUT /api/products/variants/:id` - Cập nhật variant (Admin only)
- `DELETE /api/products/variants/:id` - Xóa variant (Admin only)

### Categories
- `GET /api/categories` - Lấy danh sách danh mục (public)
- `GET /api/categories/:id` - Lấy danh mục theo ID
- `POST /api/categories` - Tạo danh mục mới (Admin only)
- `PUT /api/categories/:id` - Cập nhật danh mục (Admin only)
- `DELETE /api/categories/:id` - Xóa danh mục (Admin only)

### Invoices (Hóa Đơn)
- `GET /api/invoices` - Lấy danh sách hóa đơn
- `GET /api/invoices/:id` - Lấy hóa đơn theo ID
- `POST /api/invoices` - Tạo hóa đơn mới (Admin, Sale, Customer)
- `PUT /api/invoices/:id` - Cập nhật hóa đơn
- `DELETE /api/invoices/:id` - Xóa hóa đơn (Admin only)

### Import Receipts (Phiếu Nhập)
- `GET /api/import-receipts` - Lấy danh sách phiếu nhập
- `GET /api/import-receipts/:id` - Lấy phiếu nhập theo ID
- `POST /api/import-receipts` - Tạo phiếu nhập mới (Admin, Warehouse)
- `PUT /api/import-receipts/:id` - Cập nhật phiếu nhập
- `DELETE /api/import-receipts/:id` - Xóa phiếu nhập (Admin only)

### Customers
- `GET /api/customers` - Lấy danh sách khách hàng
- `GET /api/customers/:id` - Lấy khách hàng theo ID
- `POST /api/customers` - Tạo khách hàng mới
- `PUT /api/customers/:id` - Cập nhật khách hàng
- `DELETE /api/customers/:id` - Xóa khách hàng (Admin only)

### Employees
- `GET /api/employees` - Lấy danh sách nhân viên
- `GET /api/employees/:id` - Lấy nhân viên theo ID
- `POST /api/employees` - Tạo nhân viên mới (Admin only)
- `PUT /api/employees/:id` - Cập nhật nhân viên (Admin only)
- `DELETE /api/employees/:id` - Xóa nhân viên (Admin only)

### Suppliers
- `GET /api/suppliers` - Lấy danh sách nhà cung cấp
- `GET /api/suppliers/:id` - Lấy nhà cung cấp theo ID
- `POST /api/suppliers` - Tạo nhà cung cấp mới (Admin, Warehouse)
- `PUT /api/suppliers/:id` - Cập nhật nhà cung cấp
- `DELETE /api/suppliers/:id` - Xóa nhà cung cấp (Admin only)

### Stock History
- `GET /api/stock-history` - Lấy lịch sử tồn kho
- `GET /api/stock-history/variant/:variantId` - Lấy lịch sử theo variant

### Statistics
- `GET /api/stats` - Lấy thống kê tổng quan (Admin, Sale, Warehouse)

### Users
- `GET /api/users` - Lấy danh sách users (Admin only)
- `GET /api/users/:id` - Lấy user theo ID (Admin only)
- `POST /api/users` - Tạo user mới (Admin only)
- `PUT /api/users/:id` - Cập nhật user (Admin only)
- `DELETE /api/users/:id` - Xóa user (Admin only)

## 🔐 Authentication

Hệ thống sử dụng JWT (JSON Web Token) cho authentication:

1. **Đăng nhập**: Gửi `POST /api/auth/login` với `username` và `password`
2. **Nhận token**: Server trả về JWT token
3. **Lưu token**: Frontend lưu token vào `localStorage`
4. **Gửi token**: Mỗi request được bảo vệ cần gửi token trong header:
   ```
   Authorization: Bearer <token>
   ```
5. **Token expiry**: Token có thời hạn 7 ngày

## 📖 Hướng Dẫn Sử Dụng

### Đăng Nhập
1. Truy cập `http://localhost:3000`
2. Nhập username và password
3. Hệ thống sẽ tự động điều hướng đến dashboard phù hợp với vai trò

### Tài Khoản Mặc Định
Sau khi khởi động server lần đầu, hệ thống sẽ tự động tạo các tài khoản mặc định:
- **Admin**: username: `admin`, password: `admin123`
- **Sale**: username: `sale`, password: `sale123`
- **Warehouse**: username: `warehouse`, password: `warehouse123`
- **Customer**: username: `customer`, password: `customer123`

⚠️ **Lưu ý**: Đổi mật khẩu ngay sau khi đăng nhập lần đầu!

## 🔄 Nâng Cấp Trong Tương Lai

- [ ] Upload hình ảnh sản phẩm
- [ ] Xuất báo cáo PDF/Excel
- [ ] Hệ thống thông báo real-time
- [ ] Tìm kiếm nâng cao với filters
- [ ] Pagination cho danh sách dài
- [ ] Cache layer cho hiệu năng tốt hơn
- [ ] Unit tests và Integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 📄 License

MIT

## 📚 Tài Liệu

Xem thêm chi tiết trong thư mục `docs/`:
- `docs/13-Cong-Nghe-Su-Dung.md`: Chi tiết về công nghệ sử dụng
- `docs/10-Cau-Truc-Module.md`: Cấu trúc module hệ thống
- `docs/12-Ket-Noi-MySQL.md`: Hướng dẫn kết nối MySQL
