# 11. CÁC CHỨC NĂNG MỚI ĐÃ BỔ SUNG

## 11.1. Tổng Quan

Hệ thống đã được bổ sung đầy đủ các chức năng và thực thể theo yêu cầu:

### Chức Năng:
1. ✅ Quản lý sản phẩm (giày) - Đã có, đã cập nhật
2. ✅ Quản lý danh mục - MỚI
3. ✅ Quản lý kho & tồn kho - Đã có, đã cải thiện
4. ✅ Quản lý khách hàng - Đã có
5. ✅ Quản lý hóa đơn bán hàng - MỚI (Invoice thay cho Order)
6. ✅ Quản lý nhân viên - MỚI
7. ✅ Quản lý nhà cung cấp - MỚI
8. ✅ Nhập hàng (purchase order) - MỚI
9. ✅ Thống kê – báo cáo - Đã có, đã mở rộng

### Thực Thể:
1. ✅ Category – Danh mục giày
2. ✅ Product – Sản phẩm (giày) - Đã cập nhật để liên kết với Category
3. ✅ Supplier – Nhà cung cấp
4. ✅ ImportReceipt – Phiếu nhập hàng
5. ✅ ImportReceiptDetail – Chi tiết phiếu nhập
6. ✅ Customer – Khách hàng
7. ✅ Employee – Nhân viên
8. ✅ Invoice – Hóa đơn bán hàng
9. ✅ InvoiceDetail – Chi tiết hóa đơn
10. ✅ StockHistory – Lịch sử cập nhật số lượng

## 11.2. Chi Tiết Các Chức Năng Mới

### 11.2.1. Quản Lý Danh Mục (Category)

**Controller:** `controllers/categoryController.js`  
**Routes:** `routes/categoryRoutes.js`

**API Endpoints:**
- `GET /api/categories` - Lấy danh sách danh mục (public)
- `GET /api/categories/:id` - Lấy danh mục theo ID (public)
- `POST /api/categories` - Tạo danh mục mới (Admin)
- `PUT /api/categories/:id` - Cập nhật danh mục (Admin)
- `DELETE /api/categories/:id` - Xóa danh mục (Admin)

**Cấu trúc dữ liệu:**
```json
{
  "id": "uuid",
  "name": "string",
  "description": "string",
  "status": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

**Tính năng:**
- Không cho phép xóa danh mục đang được sử dụng bởi sản phẩm
- Kiểm tra trùng tên danh mục

### 11.2.2. Quản Lý Nhà Cung Cấp (Supplier)

**Controller:** `controllers/supplierController.js`  
**Routes:** `routes/supplierRoutes.js`

**API Endpoints:**
- `GET /api/suppliers` - Lấy danh sách nhà cung cấp (Admin, Warehouse Staff)
- `GET /api/suppliers/:id` - Lấy nhà cung cấp theo ID (Admin, Warehouse Staff)
- `POST /api/suppliers` - Tạo nhà cung cấp mới (Admin)
- `PUT /api/suppliers/:id` - Cập nhật nhà cung cấp (Admin)
- `DELETE /api/suppliers/:id` - Xóa nhà cung cấp (Admin)

**Cấu trúc dữ liệu:**
```json
{
  "id": "uuid",
  "name": "string",
  "phone": "string",
  "email": "string",
  "address": "string",
  "contactPerson": "string",
  "notes": "string",
  "status": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

**Tính năng:**
- Không cho phép xóa nhà cung cấp đang có phiếu nhập

### 11.2.3. Nhập Hàng (ImportReceipt)

**Controller:** `controllers/importReceiptController.js`  
**Routes:** `routes/importReceiptRoutes.js`

**API Endpoints:**
- `GET /api/import-receipts` - Lấy danh sách phiếu nhập (Admin, Warehouse Staff)
- `GET /api/import-receipts/:id` - Lấy phiếu nhập theo ID (Admin, Warehouse Staff)
- `POST /api/import-receipts` - Tạo phiếu nhập mới (Admin, Warehouse Staff)
- `PUT /api/import-receipts/:id` - Cập nhật phiếu nhập (Admin)
- `DELETE /api/import-receipts/:id` - Xóa phiếu nhập (Admin)

**Cấu trúc dữ liệu:**

**ImportReceipt:**
```json
{
  "id": "uuid",
  "receiptNumber": "string",
  "supplierId": "uuid",
  "userId": "uuid",
  "totalAmount": "decimal",
  "notes": "string",
  "status": "string",
  "importDate": "date",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

**ImportReceiptDetail:**
```json
{
  "id": "uuid",
  "receiptId": "uuid",
  "productId": "uuid",
  "quantity": "integer",
  "importPrice": "decimal",
  "subtotal": "decimal"
}
```

**Tính năng:**
- Tự động tạo mã phiếu nhập (PN-{timestamp})
- Tự động cập nhật số lượng tồn kho khi nhập hàng
- Tự động tạo StockHistory entry
- Tính tổng tiền tự động

### 11.2.4. Quản Lý Nhân Viên (Employee)

**Controller:** `controllers/employeeController.js`  
**Routes:** `routes/employeeRoutes.js`

**API Endpoints:**
- `GET /api/employees` - Lấy danh sách nhân viên (Admin)
- `GET /api/employees/:id` - Lấy nhân viên theo ID (Admin)
- `POST /api/employees` - Tạo nhân viên mới (Admin)
- `PUT /api/employees/:id` - Cập nhật nhân viên (Admin)
- `DELETE /api/employees/:id` - Xóa nhân viên (Admin)

**Cấu trúc dữ liệu:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "employeeCode": "string",
  "position": "string",
  "department": "string",
  "salary": "decimal",
  "hireDate": "date",
  "status": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

**Tính năng:**
- Liên kết với User (userId)
- Mã nhân viên phải duy nhất
- Một user chỉ có một employee record

### 11.2.5. Hóa Đơn Bán Hàng (Invoice)

**Controller:** `controllers/invoiceController.js`  
**Routes:** `routes/invoiceRoutes.js`

**API Endpoints:**
- `GET /api/invoices` - Lấy danh sách hóa đơn (có phân quyền)
- `GET /api/invoices/:id` - Lấy hóa đơn theo ID
- `POST /api/invoices` - Tạo hóa đơn mới (Admin, Sales Staff, Customer)
- `PUT /api/invoices/:id` - Cập nhật hóa đơn (Admin, Sales Staff)
- `DELETE /api/invoices/:id` - Xóa hóa đơn (Admin)

**Cấu trúc dữ liệu:**

**Invoice:**
```json
{
  "id": "uuid",
  "invoiceNumber": "string",
  "customerId": "uuid",
  "employeeId": "uuid",
  "totalAmount": "decimal",
  "status": "string",
  "paymentMethod": "string",
  "paymentStatus": "string",
  "notes": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

**InvoiceDetail:**
```json
{
  "id": "uuid",
  "invoiceId": "uuid",
  "productId": "uuid",
  "quantity": "integer",
  "price": "decimal",
  "subtotal": "decimal"
}
```

**Tính năng:**
- Tự động tạo mã hóa đơn (HD-{timestamp})
- Kiểm tra tồn kho trước khi tạo hóa đơn
- Tự động cập nhật số lượng tồn kho khi bán
- Tự động tạo StockHistory entry
- Customer chỉ xem được hóa đơn của mình

### 11.2.6. Lịch Sử Tồn Kho (StockHistory)

**Controller:** `controllers/stockHistoryController.js`  
**Routes:** `routes/stockHistoryRoutes.js`

**API Endpoints:**
- `GET /api/stock-history` - Lấy tất cả lịch sử (Admin, Warehouse Staff, Sales Staff)
- `GET /api/stock-history/product/:productId` - Lấy lịch sử theo sản phẩm

**Cấu trúc dữ liệu:**
```json
{
  "id": "uuid",
  "productId": "uuid",
  "type": "IN|OUT|ADJUST",
  "quantity": "integer",
  "quantityBefore": "integer",
  "quantityAfter": "integer",
  "reason": "string",
  "referenceId": "uuid",
  "userId": "uuid",
  "createdAt": "timestamp"
}
```

**Tính năng:**
- Tự động ghi log mọi thay đổi tồn kho
- Type: IN (nhập), OUT (xuất), ADJUST (điều chỉnh)
- Lưu số lượng trước và sau thay đổi
- Liên kết với phiếu nhập/hóa đơn qua referenceId

## 11.3. Cập Nhật Product

**Thay đổi:**
- Thêm trường `categoryId` để liên kết với Category
- Thêm trường `sku` (Mã SKU sản phẩm)
- Validate categoryId khi tạo/cập nhật

**Cấu trúc dữ liệu mới:**
```json
{
  "id": "uuid",
  "name": "string",
  "brand": "string",
  "price": "decimal",
  "size": "string",
  "color": "string",
  "quantity": "integer",
  "description": "string",
  "categoryId": "uuid",
  "sku": "string",
  "image": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## 11.4. Cập Nhật Thống Kê

**StatsController** đã được mở rộng với:
- `totalCategories` - Tổng số danh mục
- `totalSuppliers` - Tổng số nhà cung cấp
- `totalEmployees` - Tổng số nhân viên
- `totalInvoices` - Tổng số hóa đơn
- `pendingInvoices` - Số hóa đơn chờ xử lý
- `lowStockProducts` - Số sản phẩm sắp hết
- `outOfStockProducts` - Số sản phẩm hết hàng
- `totalImportValue` - Tổng giá trị nhập hàng

## 11.5. Quan Hệ Giữa Các Thực Thể

```
Category (1) ──< (N) Product
Supplier (1) ──< (N) ImportReceipt
ImportReceipt (1) ──< (N) ImportReceiptDetail
ImportReceiptDetail (N) ──> (1) Product
Customer (1) ──< (N) Invoice
Employee (1) ──< (N) Invoice
Invoice (1) ──< (N) InvoiceDetail
InvoiceDetail (N) ──> (1) Product
Product (1) ──< (N) StockHistory
User (1) ──> (1) Employee
```

## 11.6. File Dữ Liệu Mới

Các file JSON mới được tạo:
- `data/categories.json`
- `data/suppliers.json`
- `data/importReceipts.json`
- `data/importReceiptDetails.json`
- `data/employees.json`
- `data/invoices.json`
- `data/invoiceDetails.json`
- `data/stockHistory.json`

## 11.7. Backward Compatibility

- API `/api/orders` vẫn hoạt động để tương thích với code cũ
- Có thể sử dụng cả Order và Invoice song song
- Thống kê tính cả Order và Invoice

## 11.8. Kết Luận

Hệ thống đã được bổ sung đầy đủ:
- ✅ 9 chức năng chính
- ✅ 10 thực thể với đầy đủ CRUD operations
- ✅ Quan hệ giữa các thực thể
- ✅ Tự động cập nhật tồn kho và lịch sử
- ✅ Phân quyền đầy đủ
- ✅ Validation và error handling

Hệ thống sẵn sàng để sử dụng với đầy đủ tính năng quản lý cửa hàng giày!


