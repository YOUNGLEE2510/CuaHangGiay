# 6. THIẾT KẾ CƠ SỞ DỮ LIỆU

## 6.1. Danh Sách Bảng

| STT | Tên Bảng | Mô Tả |
|-----|----------|-------|
| 1 | users | Quản lý người dùng hệ thống |
| 2 | products | Quản lý sản phẩm giày |
| 3 | customers | Quản lý khách hàng |
| 4 | suppliers | Quản lý nhà cung cấp |
| 5 | orders | Quản lý đơn hàng |
| 6 | order_items | Chi tiết sản phẩm trong đơn hàng |
| 7 | import_receipts | Phiếu nhập hàng |
| 8 | import_receipt_items | Chi tiết phiếu nhập hàng |
| 9 | inventory_logs | Nhật ký thay đổi tồn kho |
| 10 | cart_items | Giỏ hàng (session-based) |

## 6.2. Mô Tả Chi Tiết Các Bảng

### 6.2.1. Bảng users (Người dùng)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID người dùng (UUID) |
| username | VARCHAR(50) | UNIQUE, NOT NULL | Tên đăng nhập |
| password | VARCHAR(255) | NOT NULL | Mật khẩu (hashed) |
| full_name | VARCHAR(100) | NOT NULL | Họ và tên |
| email | VARCHAR(100) | UNIQUE | Email |
| phone | VARCHAR(20) | | Số điện thoại |
| role | ENUM | NOT NULL | Vai trò: admin, sales_staff, warehouse_staff |
| status | BOOLEAN | DEFAULT TRUE | Trạng thái (active/inactive) |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Index:**
- INDEX idx_username (username)
- INDEX idx_email (email)
- INDEX idx_role (role)

---

### 6.2.2. Bảng products (Sản phẩm)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID sản phẩm (UUID) |
| name | VARCHAR(200) | NOT NULL | Tên sản phẩm |
| brand | VARCHAR(100) | NOT NULL | Thương hiệu |
| price | DECIMAL(12,2) | NOT NULL | Giá bán |
| import_price | DECIMAL(12,2) | | Giá nhập |
| size | VARCHAR(20) | NOT NULL | Kích cỡ |
| color | VARCHAR(50) | NOT NULL | Màu sắc |
| quantity | INT | DEFAULT 0 | Số lượng tồn kho |
| category | VARCHAR(50) | | Danh mục (Nam, Nữ, Trẻ em, Thể thao) |
| description | TEXT | | Mô tả sản phẩm |
| image | VARCHAR(500) | | URL hình ảnh |
| sku | VARCHAR(50) | UNIQUE | Mã SKU sản phẩm |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Index:**
- INDEX idx_name (name)
- INDEX idx_brand (brand)
- INDEX idx_category (category)
- INDEX idx_sku (sku)
- INDEX idx_quantity (quantity)

---

### 6.2.3. Bảng customers (Khách hàng)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID khách hàng (UUID) |
| name | VARCHAR(100) | NOT NULL | Tên khách hàng |
| phone | VARCHAR(20) | UNIQUE, NOT NULL | Số điện thoại |
| email | VARCHAR(100) | | Email |
| address | TEXT | | Địa chỉ |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Index:**
- INDEX idx_phone (phone)
- INDEX idx_email (email)
- INDEX idx_name (name)

---

### 6.2.4. Bảng suppliers (Nhà cung cấp)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID nhà cung cấp (UUID) |
| name | VARCHAR(200) | NOT NULL | Tên nhà cung cấp |
| phone | VARCHAR(20) | | Số điện thoại |
| email | VARCHAR(100) | | Email |
| address | TEXT | | Địa chỉ |
| notes | TEXT | | Ghi chú |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Index:**
- INDEX idx_name (name)

---

### 6.2.5. Bảng orders (Đơn hàng)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID đơn hàng (UUID) |
| order_number | VARCHAR(50) | UNIQUE, NOT NULL | Mã đơn hàng |
| customer_id | VARCHAR(36) | FOREIGN KEY | ID khách hàng |
| user_id | VARCHAR(36) | FOREIGN KEY | ID người tạo đơn |
| total_amount | DECIMAL(12,2) | NOT NULL | Tổng tiền |
| status | ENUM | DEFAULT 'pending' | Trạng thái: pending, processing, completed, cancelled |
| payment_method | ENUM | | Phương thức: cash, bank, card |
| payment_status | ENUM | DEFAULT 'unpaid' | Trạng thái thanh toán: unpaid, paid |
| shipping_address | TEXT | | Địa chỉ giao hàng |
| notes | TEXT | | Ghi chú |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Foreign Keys:**
- FOREIGN KEY (customer_id) REFERENCES customers(id)
- FOREIGN KEY (user_id) REFERENCES users(id)

**Index:**
- INDEX idx_order_number (order_number)
- INDEX idx_customer_id (customer_id)
- INDEX idx_status (status)
- INDEX idx_created_at (created_at)

---

### 6.2.6. Bảng order_items (Chi tiết đơn hàng)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID chi tiết (UUID) |
| order_id | VARCHAR(36) | FOREIGN KEY | ID đơn hàng |
| product_id | VARCHAR(36) | FOREIGN KEY | ID sản phẩm |
| quantity | INT | NOT NULL | Số lượng |
| price | DECIMAL(12,2) | NOT NULL | Giá tại thời điểm bán |
| subtotal | DECIMAL(12,2) | NOT NULL | Thành tiền |

**Foreign Keys:**
- FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
- FOREIGN KEY (product_id) REFERENCES products(id)

**Index:**
- INDEX idx_order_id (order_id)
- INDEX idx_product_id (product_id)

---

### 6.2.7. Bảng import_receipts (Phiếu nhập hàng)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID phiếu nhập (UUID) |
| receipt_number | VARCHAR(50) | UNIQUE, NOT NULL | Mã phiếu nhập |
| supplier_id | VARCHAR(36) | FOREIGN KEY | ID nhà cung cấp |
| user_id | VARCHAR(36) | FOREIGN KEY | ID người tạo |
| total_amount | DECIMAL(12,2) | NOT NULL | Tổng tiền |
| import_date | DATE | NOT NULL | Ngày nhập |
| notes | TEXT | | Ghi chú |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Foreign Keys:**
- FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
- FOREIGN KEY (user_id) REFERENCES users(id)

**Index:**
- INDEX idx_receipt_number (receipt_number)
- INDEX idx_supplier_id (supplier_id)
- INDEX idx_import_date (import_date)

---

### 6.2.8. Bảng import_receipt_items (Chi tiết phiếu nhập)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID chi tiết (UUID) |
| receipt_id | VARCHAR(36) | FOREIGN KEY | ID phiếu nhập |
| product_id | VARCHAR(36) | FOREIGN KEY | ID sản phẩm |
| quantity | INT | NOT NULL | Số lượng |
| import_price | DECIMAL(12,2) | NOT NULL | Giá nhập |
| subtotal | DECIMAL(12,2) | NOT NULL | Thành tiền |

**Foreign Keys:**
- FOREIGN KEY (receipt_id) REFERENCES import_receipts(id) ON DELETE CASCADE
- FOREIGN KEY (product_id) REFERENCES products(id)

**Index:**
- INDEX idx_receipt_id (receipt_id)
- INDEX idx_product_id (product_id)

---

### 6.2.9. Bảng inventory_logs (Nhật ký kho)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID log (UUID) |
| product_id | VARCHAR(36) | FOREIGN KEY | ID sản phẩm |
| type | ENUM | NOT NULL | Loại: IN, OUT, ADJUST |
| quantity | INT | NOT NULL | Số lượng thay đổi |
| quantity_before | INT | NOT NULL | Số lượng trước |
| quantity_after | INT | NOT NULL | Số lượng sau |
| reason | VARCHAR(500) | | Lý do thay đổi |
| reference_id | VARCHAR(36) | | ID tham chiếu (order_id, receipt_id) |
| user_id | VARCHAR(36) | FOREIGN KEY | ID người thực hiện |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |

**Foreign Keys:**
- FOREIGN KEY (product_id) REFERENCES products(id)
- FOREIGN KEY (user_id) REFERENCES users(id)

**Index:**
- INDEX idx_product_id (product_id)
- INDEX idx_type (type)
- INDEX idx_created_at (created_at)
- INDEX idx_reference_id (reference_id)

---

### 6.2.10. Bảng cart_items (Giỏ hàng)

| Tên Cột | Kiểu Dữ Liệu | Ràng Buộc | Mô Tả |
|---------|--------------|-----------|-------|
| id | VARCHAR(36) | PRIMARY KEY | ID item (UUID) |
| session_id | VARCHAR(100) | NOT NULL | Session ID hoặc user_id |
| product_id | VARCHAR(36) | FOREIGN KEY | ID sản phẩm |
| quantity | INT | NOT NULL | Số lượng |
| created_at | TIMESTAMP | DEFAULT NOW() | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT NOW() | Ngày cập nhật |

**Foreign Keys:**
- FOREIGN KEY (product_id) REFERENCES products(id)

**Index:**
- INDEX idx_session_id (session_id)
- INDEX idx_product_id (product_id)

---

## 6.3. Sơ Đồ Cơ Sở Dữ Liệu (ERD)

```
┌──────────────┐         ┌──────────────┐
│    users     │         │  suppliers   │
├──────────────┤         ├──────────────┤
│ id (PK)      │         │ id (PK)      │
│ username     │         │ name         │
│ password     │         │ phone        │
│ full_name    │         │ email        │
│ email        │         │ address      │
│ phone        │         └──────┬───────┘
│ role         │                │
│ status       │                │ 1
└──────┬───────┘                │
       │                        │ *
       │ 1                      │
       │ *                      │
       │                        │
┌──────▼──────────┐    ┌────────▼──────────┐
│    orders       │    │ import_receipts   │
├─────────────────┤    ├───────────────────┤
│ id (PK)         │    │ id (PK)           │
│ order_number    │    │ receipt_number    │
│ customer_id (FK)│    │ supplier_id (FK)  │
│ user_id (FK)    │    │ user_id (FK)      │
│ total_amount    │    │ total_amount      │
│ status          │    │ import_date       │
│ payment_method  │    └────────┬──────────┘
│ payment_status  │             │
└──────┬──────────┘             │ 1
       │                        │
       │ 1                      │ *
       │ *                      │
       │                        │
┌──────▼──────────┐    ┌────────▼──────────────┐
│  order_items    │    │ import_receipt_items  │
├─────────────────┤    ├───────────────────────┤
│ id (PK)         │    │ id (PK)               │
│ order_id (FK)   │    │ receipt_id (FK)       │
│ product_id (FK) │    │ product_id (FK)       │
│ quantity        │    │ quantity              │
│ price           │    │ import_price          │
│ subtotal        │    │ subtotal              │
└──────┬──────────┘    └───────────┬───────────┘
       │                          │
       │ *                        │ *
       │                          │
       │                          │
       │                          │
       │ 1                        │ 1
       │                          │
┌──────▼──────────────────────────▼──────────┐
│              products                       │
├─────────────────────────────────────────────┤
│ id (PK)                                     │
│ name                                        │
│ brand                                       │
│ price                                       │
│ import_price                                │
│ size                                        │
│ color                                       │
│ quantity                                    │
│ category                                    │
│ description                                 │
│ image                                       │
│ sku                                         │
└──────┬──────────────────────────────────────┘
       │
       │ 1
       │
       │ *
┌──────▼──────────┐    ┌──────────────┐
│ inventory_logs  │    │ cart_items   │
├─────────────────┤    ├──────────────┤
│ id (PK)         │    │ id (PK)      │
│ product_id (FK) │    │ session_id   │
│ type            │    │ product_id   │
│ quantity        │    │ quantity     │
│ quantity_before │    └──────────────┘
│ quantity_after  │
│ reason          │
│ reference_id    │
│ user_id (FK)    │
└─────────────────┘

┌──────────────┐
│  customers   │
├──────────────┤
│ id (PK)      │
│ name         │
│ phone        │
│ email        │
│ address      │
└──────────────┘
```

---

## 6.4. Ràng Buộc và Quy Tắc Nghiệp Vụ

### 6.4.1. Ràng Buộc Dữ Liệu

1. **users:**
   - username phải duy nhất
   - email phải duy nhất (nếu có)
   - role phải là một trong: admin, sales_staff, warehouse_staff

2. **products:**
   - price và import_price phải >= 0
   - quantity phải >= 0
   - sku phải duy nhất

3. **orders:**
   - total_amount phải >= 0
   - status phải là một trong: pending, processing, completed, cancelled
   - payment_method phải là một trong: cash, bank, card

4. **order_items:**
   - quantity phải > 0
   - price phải >= 0

5. **inventory_logs:**
   - quantity_after = quantity_before + quantity (nếu type = IN)
   - quantity_after = quantity_before - quantity (nếu type = OUT)

### 6.4.2. Trigger và Stored Procedures

**Trigger: Cập nhật tồn kho khi tạo đơn hàng**
```sql
CREATE TRIGGER update_inventory_on_order
AFTER INSERT ON order_items
FOR EACH ROW
BEGIN
    UPDATE products 
    SET quantity = quantity - NEW.quantity
    WHERE id = NEW.product_id;
    
    INSERT INTO inventory_logs 
    (product_id, type, quantity, quantity_before, quantity_after, reason, reference_id)
    VALUES 
    (NEW.product_id, 'OUT', NEW.quantity, 
     (SELECT quantity FROM products WHERE id = NEW.product_id) + NEW.quantity,
     (SELECT quantity FROM products WHERE id = NEW.product_id),
     'Bán hàng', NEW.order_id);
END;
```

**Trigger: Cập nhật tồn kho khi nhập hàng**
```sql
CREATE TRIGGER update_inventory_on_import
AFTER INSERT ON import_receipt_items
FOR EACH ROW
BEGIN
    UPDATE products 
    SET quantity = quantity + NEW.quantity,
        import_price = NEW.import_price
    WHERE id = NEW.product_id;
    
    INSERT INTO inventory_logs 
    (product_id, type, quantity, quantity_before, quantity_after, reason, reference_id)
    VALUES 
    (NEW.product_id, 'IN', NEW.quantity,
     (SELECT quantity FROM products WHERE id = NEW.product_id) - NEW.quantity,
     (SELECT quantity FROM products WHERE id = NEW.product_id),
     'Nhập hàng', NEW.receipt_id);
END;
```

---

## 6.5. Quan Hệ Giữa Các Bảng

| Bảng 1 | Quan Hệ | Bảng 2 | Mô Tả |
|--------|---------|--------|-------|
| users | 1:N | orders | Một user có thể tạo nhiều đơn hàng |
| customers | 1:N | orders | Một khách hàng có thể có nhiều đơn hàng |
| orders | 1:N | order_items | Một đơn hàng có nhiều sản phẩm |
| products | 1:N | order_items | Một sản phẩm có thể trong nhiều đơn hàng |
| suppliers | 1:N | import_receipts | Một nhà cung cấp có nhiều phiếu nhập |
| import_receipts | 1:N | import_receipt_items | Một phiếu nhập có nhiều sản phẩm |
| products | 1:N | import_receipt_items | Một sản phẩm có thể nhập nhiều lần |
| products | 1:N | inventory_logs | Một sản phẩm có nhiều log thay đổi |
| products | 1:N | cart_items | Một sản phẩm có thể trong nhiều giỏ hàng |


