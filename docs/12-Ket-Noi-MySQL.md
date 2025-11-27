# 12. KẾT NỐI MYSQL

## 12.1. Tổng Quan

Hệ thống đã được chuyển đổi từ lưu trữ JSON files sang MySQL database. Tất cả dữ liệu hiện được lưu trữ trong MySQL với connection pool để tối ưu hiệu suất.

## 12.2. Cấu Hình Database

**File:** `config/database.js`

**Thông tin kết nối:**
- Host: 127.0.0.1
- Port: 3306
- User: root
- Password: ldda25102004
- Database: shoe_store_db

**Connection Pool:**
- Connection Limit: 10
- Queue Limit: 0 (unlimited)
- Keep Alive: enabled

## 12.3. Models (Data Access Layer)

Tất cả các models được tạo trong thư mục `models/`:

### 12.3.1. Category Model
- `findAll()` - Lấy tất cả danh mục
- `findById(id)` - Lấy danh mục theo ID
- `create(data)` - Tạo danh mục mới
- `update(id, data)` - Cập nhật danh mục
- `delete(id)` - Xóa danh mục
- `checkProductsUsingCategory(categoryId)` - Kiểm tra sản phẩm đang dùng

### 12.3.2. Product Model
- `findAll()` - Lấy tất cả sản phẩm (có JOIN với Category)
- `findById(id)` - Lấy sản phẩm theo ID
- `create(data)` - Tạo sản phẩm mới
- `update(id, data)` - Cập nhật sản phẩm
- `delete(id)` - Xóa sản phẩm
- `updateQuantity(id, quantity, connection)` - Cập nhật số lượng (hỗ trợ transaction)

### 12.3.3. Supplier Model
- `findAll()` - Lấy tất cả nhà cung cấp
- `findById(id)` - Lấy nhà cung cấp theo ID
- `create(data)` - Tạo nhà cung cấp mới
- `update(id, data)` - Cập nhật nhà cung cấp
- `delete(id)` - Xóa nhà cung cấp
- `checkImportReceiptsUsingSupplier(supplierId)` - Kiểm tra phiếu nhập đang dùng

### 12.3.4. Customer Model
- `findAll()` - Lấy tất cả khách hàng
- `findById(id)` - Lấy khách hàng theo ID
- `findByUserId(userId)` - Lấy khách hàng theo userId
- `create(data)` - Tạo khách hàng mới
- `update(id, data)` - Cập nhật khách hàng
- `delete(id)` - Xóa khách hàng

### 12.3.5. User Model
- `findAll()` - Lấy tất cả users (không có password)
- `findById(id)` - Lấy user theo ID
- `findByUsername(username)` - Lấy user theo username (có password)
- `create(data)` - Tạo user mới (tự động hash password)
- `update(id, data)` - Cập nhật user
- `delete(id)` - Xóa user

### 12.3.6. Employee Model
- `findAll()` - Lấy tất cả nhân viên (có JOIN với User)
- `findById(id)` - Lấy nhân viên theo ID
- `findByUserId(userId)` - Lấy nhân viên theo userId
- `create(data)` - Tạo nhân viên mới
- `update(id, data)` - Cập nhật nhân viên
- `delete(id)` - Xóa nhân viên

### 12.3.7. ImportReceipt Model
- `findAll()` - Lấy tất cả phiếu nhập (có JOIN với Supplier và Details)
- `findById(id)` - Lấy phiếu nhập theo ID
- `create(data)` - Tạo phiếu nhập mới (sử dụng transaction)
  - Tự động tạo mã phiếu nhập
  - Tự động cập nhật tồn kho
  - Tự động tạo StockHistory
- `update(id, data)` - Cập nhật phiếu nhập
- `delete(id)` - Xóa phiếu nhập

### 12.3.8. ImportReceiptDetail Model
- `findByReceiptId(receiptId)` - Lấy chi tiết theo receiptId
- `create(data, receiptId, connection)` - Tạo chi tiết (hỗ trợ transaction)

### 12.3.9. Invoice Model
- `findAll(userRole, userId)` - Lấy tất cả hóa đơn (có phân quyền)
- `findById(id)` - Lấy hóa đơn theo ID
- `create(data)` - Tạo hóa đơn mới (sử dụng transaction)
  - Validate tồn kho
  - Tự động tạo mã hóa đơn
  - Tự động cập nhật tồn kho
  - Tự động tạo StockHistory
- `update(id, data)` - Cập nhật hóa đơn
- `delete(id)` - Xóa hóa đơn

### 12.3.10. InvoiceDetail Model
- `findByInvoiceId(invoiceId)` - Lấy chi tiết theo invoiceId
- `create(data, invoiceId, connection)` - Tạo chi tiết (hỗ trợ transaction)

### 12.3.11. StockHistory Model
- `findAll(productId)` - Lấy tất cả lịch sử (có thể filter theo productId)
- `findByProductId(productId)` - Lấy lịch sử theo sản phẩm
- `create(data, connection)` - Tạo lịch sử (hỗ trợ transaction)

## 12.4. Transaction Support

Các operations quan trọng sử dụng transaction để đảm bảo tính nhất quán:

1. **ImportReceipt.create()** - Tạo phiếu nhập và cập nhật tồn kho
2. **Invoice.create()** - Tạo hóa đơn và cập nhật tồn kho

Nếu có lỗi xảy ra, tất cả thay đổi sẽ được rollback.

## 12.5. Mapping Tên Cột

MySQL sử dụng snake_case, nhưng JavaScript sử dụng camelCase. Models tự động xử lý mapping:

**Ví dụ:**
- Database: `full_name` → Model: `fullName`
- Database: `created_at` → Model: `createdAt`
- Database: `category_id` → Model: `categoryId`

## 12.6. Controllers Đã Cập Nhật

Tất cả controllers đã được cập nhật để sử dụng Models thay vì JSON files:

- ✅ `authController.js` - Sử dụng User và Customer models
- ✅ `userController.js` - Sử dụng User model
- ✅ `productController.js` - Sử dụng Product và Category models
- ✅ `categoryController.js` - Sử dụng Category model
- ✅ `supplierController.js` - Sử dụng Supplier model
- ✅ `customerController.js` - Sử dụng Customer model
- ✅ `employeeController.js` - Sử dụng Employee và User models
- ✅ `importReceiptController.js` - Sử dụng ImportReceipt model
- ✅ `invoiceController.js` - Sử dụng Invoice và Customer models
- ✅ `stockHistoryController.js` - Sử dụng StockHistory model
- ✅ `orderController.js` - Backward compatibility, redirects to Invoice
- ✅ `statsController.js` - Sử dụng SQL queries trực tiếp

## 12.7. Cấu Trúc Bảng Database

Hệ thống yêu cầu các bảng sau trong MySQL:

1. **users** - Người dùng
2. **categories** - Danh mục
3. **products** - Sản phẩm
4. **suppliers** - Nhà cung cấp
5. **customers** - Khách hàng
6. **employees** - Nhân viên
7. **import_receipts** - Phiếu nhập hàng
8. **import_receipt_details** - Chi tiết phiếu nhập
9. **invoices** - Hóa đơn bán hàng
10. **invoice_details** - Chi tiết hóa đơn
11. **stock_history** - Lịch sử tồn kho

## 12.8. Cách Sử Dụng

1. **Đảm bảo MySQL đang chạy** và database `shoe_store_db` đã được tạo

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Khởi động server:**
```bash
npm start
```

4. **Kiểm tra kết nối:**
- Server sẽ tự động test connection khi khởi động
- Nếu thành công, sẽ hiển thị: "✅ Kết nối MySQL thành công!"
- Nếu thất bại, sẽ hiển thị lỗi và server vẫn chạy (nhưng API sẽ lỗi)

## 12.9. Lưu Ý

1. **Tên cột trong database phải đúng:**
   - Sử dụng snake_case (ví dụ: `created_at`, `user_id`)
   - Models sẽ tự động map sang camelCase trong JavaScript

2. **ID phải là VARCHAR hoặc CHAR:**
   - Hệ thống sử dụng UUID (string)
   - Đảm bảo cột `id` là VARCHAR(36) hoặc CHAR(36)

3. **Timestamps:**
   - Models sử dụng `NOW()` của MySQL
   - Đảm bảo các cột `created_at` và `updated_at` là TIMESTAMP hoặc DATETIME

4. **Foreign Keys:**
   - Đảm bảo các foreign key constraints đã được thiết lập
   - Hoặc ít nhất các cột foreign key phải tồn tại

## 12.10. Error Handling

- Tất cả database errors được catch và trả về HTTP 500
- Transaction errors sẽ tự động rollback
- Connection errors được log ra console

## 12.11. Performance

- Sử dụng connection pool để tái sử dụng connections
- Prepared statements để tránh SQL injection
- JOIN queries để giảm số lượng queries

## 12.12. Kết Luận

Hệ thống đã được chuyển đổi hoàn toàn sang MySQL:
- ✅ Tất cả models đã được tạo
- ✅ Tất cả controllers đã được cập nhật
- ✅ Transaction support cho các operations quan trọng
- ✅ Error handling đầy đủ
- ✅ Backward compatibility với API cũ

Hệ thống sẵn sàng sử dụng với MySQL!


