# 5. BIỂU ĐỒ PHÂN TÍCH HỆ THỐNG

## 5.1. Biểu Đồ Lớp Thực Thể (Entity Class Diagram)

```
┌─────────────────────────────────────────────────────────────────┐
│                    HỆ THỐNG QUẢN LÝ CỬA HÀNG GIÀY                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────┐
│      User           │
├─────────────────────┤
│ + id: String        │
│ + username: String  │
│ + password: String  │
│ + fullName: String  │
│ + email: String     │
│ + phone: String     │
│ + role: Enum        │
│ + status: Boolean   │
│ + createdAt: Date   │
│ + updatedAt: Date   │
└─────────────────────┘
         │
         │ 1
         │
         │ *
┌─────────────────────┐
│      Product        │
├─────────────────────┤
│ + id: String        │
│ + name: String      │
│ + brand: String     │
│ + price: Decimal    │
│ + size: String      │
│ + color: String     │
│ + quantity: Int     │
│ + category: String  │
│ + description: Text │
│ + image: String     │
│ + importPrice: Decimal│
│ + createdAt: Date   │
│ + updatedAt: Date   │
└─────────────────────┘
         │
         │ *
         │
         │ *
┌─────────────────────┐
│    OrderItem        │
├─────────────────────┤
│ + id: String        │
│ + orderId: String   │
│ + productId: String │
│ + quantity: Int     │
│ + price: Decimal    │
│ + subtotal: Decimal │
└─────────────────────┘
         │
         │ *
         │
         │ 1
┌─────────────────────┐
│       Order         │
├─────────────────────┤
│ + id: String        │
│ + customerId: String│
│ + userId: String    │
│ + orderNumber: String│
│ + totalAmount: Decimal│
│ + status: Enum      │
│ + paymentMethod: Enum│
│ + paymentStatus: Enum│
│ + notes: Text       │
│ + shippingAddress: String│
│ + createdAt: Date   │
│ + updatedAt: Date   │
└─────────────────────┘
         │
         │ *
         │
         │ 1
┌─────────────────────┐
│      Customer       │
├─────────────────────┤
│ + id: String        │
│ + name: String      │
│ + phone: String     │
│ + email: String     │
│ + address: String   │
│ + createdAt: Date   │
│ + updatedAt: Date   │
└─────────────────────┘

┌─────────────────────┐
│     Supplier        │
├─────────────────────┤
│ + id: String        │
│ + name: String      │
│ + phone: String     │
│ + email: String     │
│ + address: String   │
│ + notes: Text       │
│ + createdAt: Date   │
│ + updatedAt: Date   │
└─────────────────────┘
         │
         │ 1
         │
         │ *
┌─────────────────────┐
│   ImportReceipt     │
├─────────────────────┤
│ + id: String        │
│ + supplierId: String│
│ + receiptNumber: String│
│ + totalAmount: Decimal│
│ + importDate: Date  │
│ + notes: Text       │
│ + createdAt: Date   │
│ + updatedAt: Date   │
└─────────────────────┘
         │
         │ 1
         │
         │ *
┌─────────────────────┐
│  ImportReceiptItem  │
├─────────────────────┤
│ + id: String        │
│ + receiptId: String │
│ + productId: String │
│ + quantity: Int     │
│ + importPrice: Decimal│
│ + subtotal: Decimal │
└─────────────────────┘

┌─────────────────────┐
│   InventoryLog      │
├─────────────────────┤
│ + id: String        │
│ + productId: String │
│ + type: Enum        │
│ + quantity: Int     │
│ + reason: String    │
│ + userId: String    │
│ + createdAt: Date   │
└─────────────────────┘
```

### Mô Tả Các Lớp:

**User (Người dùng)**
- Quản lý thông tin người dùng hệ thống
- Phân quyền theo role (Admin, Sales Staff, Warehouse Staff)

**Product (Sản phẩm)**
- Thông tin sản phẩm giày
- Bao gồm giá bán và giá nhập

**Order (Đơn hàng)**
- Thông tin đơn hàng
- Liên kết với Customer và User (người tạo đơn)

**OrderItem (Chi tiết đơn hàng)**
- Chi tiết sản phẩm trong đơn hàng
- Lưu giá tại thời điểm bán

**Customer (Khách hàng)**
- Thông tin khách hàng

**Supplier (Nhà cung cấp)**
- Thông tin nhà cung cấp

**ImportReceipt (Phiếu nhập hàng)**
- Phiếu nhập hàng từ nhà cung cấp

**ImportReceiptItem (Chi tiết phiếu nhập)**
- Chi tiết sản phẩm trong phiếu nhập

**InventoryLog (Nhật ký kho)**
- Ghi lại mọi thay đổi tồn kho
- Type: IN (nhập), OUT (xuất), ADJUST (điều chỉnh)

---

## 5.2. Biểu Đồ Tuần Tự (Sequence Diagram)

### 5.2.1. Sequence Thêm Sản Phẩm Vào Giỏ Hàng

```
Customer          ProductService      CartService      Product
    │                   │                  │              │
    │  Xem danh sách    │                  │              │
    │──────────────────▶│                  │              │
    │                   │  Lấy danh sách  │              │
    │                   │─────────────────▶              │
    │                   │                  │              │
    │                   │                  │  Trả về      │
    │                   │◀─────────────────              │
    │                   │                  │              │
    │  Danh sách SP     │                  │              │
    │◀──────────────────│                  │              │
    │                   │                  │              │
    │  Thêm vào giỏ     │                  │              │
    │──────────────────▶│                  │              │
    │                   │  Kiểm tra tồn kho│              │
    │                   │──────────────────┼─────────────▶│
    │                   │                  │              │
    │                   │                  │  Tồn kho    │
    │                   │◀─────────────────┼──────────────│
    │                   │                  │              │
    │                   │  Thêm vào giỏ    │              │
    │                   │──────────────────▶              │
    │                   │                  │              │
    │                   │  Cập nhật giỏ    │              │
    │                   │◀──────────────────              │
    │                   │                  │              │
    │  Thành công       │                  │              │
    │◀──────────────────│                  │              │
```

### 5.2.2. Sequence Thanh Toán

```
Customer          OrderService      PaymentService    InventoryService
    │                   │                  │                  │
    │  Đặt hàng         │                  │                  │
    │──────────────────▶│                  │                  │
    │                   │  Kiểm tra tồn kho│                  │
    │                   │─────────────────────────────────────▶│
    │                   │                  │                  │
    │                   │  Tồn kho OK      │                  │
    │                   │◀─────────────────────────────────────│
    │                   │                  │                  │
    │                   │  Tạo đơn hàng    │                  │
    │                   │──────────────────▶                  │
    │                   │                  │                  │
    │                   │  Xử lý thanh toán│                  │
    │                   │──────────────────▶                  │
    │                   │                  │                  │
    │                   │  Thanh toán OK   │                  │
    │                   │◀──────────────────                  │
    │                   │                  │                  │
    │                   │  Cập nhật tồn kho│                  │
    │                   │─────────────────────────────────────▶│
    │                   │                  │                  │
    │                   │  Đã cập nhật     │                  │
    │                   │◀─────────────────────────────────────│
    │                   │                  │                  │
    │  Đặt hàng thành công│                  │                  │
    │◀──────────────────│                  │                  │
```

### 5.2.3. Sequence Nhập Hàng

```
Warehouse Staff   ImportService     SupplierService   InventoryService
    │                   │                  │                  │
    │  Tạo phiếu nhập    │                  │                  │
    │──────────────────▶│                  │                  │
    │                   │  Lấy thông tin NCC│                  │
    │                   │──────────────────▶                  │
    │                   │                  │                  │
    │                   │  Thông tin NCC   │                  │
    │                   │◀──────────────────                  │
    │                   │                  │                  │
    │  Nhập sản phẩm    │                  │                  │
    │──────────────────▶│                  │                  │
    │                   │  Tạo phiếu nhập  │                  │
    │                   │──────────────────┼─────────────────▶│
    │                   │                  │                  │
    │                   │                  │  Cập nhật tồn kho│
    │                   │                  │─────────────────▶│
    │                   │                  │                  │
    │                   │                  │  Đã cập nhật     │
    │                   │                  │◀─────────────────│
    │                   │                  │                  │
    │                   │  Tạo log         │                  │
    │                   │──────────────────┼─────────────────▶│
    │                   │                  │                  │
    │  Nhập hàng thành công│                  │                  │
    │◀──────────────────│                  │                  │
```

### 5.2.4. Sequence Cập Nhật Sản Phẩm

```
Admin            ProductService    ValidationService   Database
    │                   │                  │                  │
    │  Sửa sản phẩm     │                  │                  │
    │──────────────────▶│                  │                  │
    │                   │  Validate dữ liệu│                  │
    │                   │──────────────────▶                  │
    │                   │                  │                  │
    │                   │  Dữ liệu hợp lệ  │                  │
    │                   │◀──────────────────                  │
    │                   │                  │                  │
    │                   │  Cập nhật DB     │                  │
    │                   │─────────────────────────────────────▶│
    │                   │                  │                  │
    │                   │                  │  Đã cập nhật     │
    │                   │◀─────────────────────────────────────│
    │                   │                  │                  │
    │  Cập nhật thành công│                  │                  │
    │◀──────────────────│                  │                  │
```

### 5.2.5. Sequence Quản Lý Khách Hàng

```
Sales Staff      CustomerService   OrderService      Database
    │                   │                  │                  │
    │  Tìm khách hàng   │                  │                  │
    │──────────────────▶│                  │                  │
    │                   │  Tìm trong DB   │                  │
    │                   │─────────────────────────────────────▶│
    │                   │                  │                  │
    │                   │  Kết quả tìm    │                  │
    │                   │◀─────────────────────────────────────│
    │                   │                  │                  │
    │  Không tìm thấy   │                  │                  │
    │◀──────────────────│                  │                  │
    │                   │                  │                  │
    │  Thêm khách hàng  │                  │                  │
    │──────────────────▶│                  │                  │
    │                   │  Validate        │                  │
    │                   │──────────────────▶                  │
    │                   │                  │                  │
    │                   │  Lưu vào DB      │                  │
    │                   │─────────────────────────────────────▶│
    │                   │                  │                  │
    │                   │                  │  Đã lưu          │
    │                   │◀─────────────────────────────────────│
    │                   │                  │                  │
    │  Thêm thành công  │                  │                  │
    │◀──────────────────│                  │                  │
    │                   │                  │                  │
    │  Tạo đơn hàng     │                  │                  │
    │───────────────────┼──────────────────▶                  │
    │                   │                  │                  │
    │                   │  Tạo đơn hàng    │                  │
    │                   │─────────────────────────────────────▶│
    │                   │                  │                  │
    │  Đơn hàng đã tạo  │                  │                  │
    │◀──────────────────┼──────────────────                  │
```

---

## 5.3. Biểu Đồ Hoạt Động (Activity Diagram)

### 5.3.1. Quy Trình Đặt Hàng

```
[Start] → [Xem sản phẩm] → [Thêm vào giỏ hàng]
    ↓
[Kiểm tra tồn kho]
    ↓
{Tồn kho đủ?}
    ├─ Yes → [Điền thông tin đơn hàng]
    └─ No → [Thông báo hết hàng] → [End]
    ↓
[Xác nhận đơn hàng]
    ↓
[Tạo đơn hàng]
    ↓
[Cập nhật tồn kho]
    ↓
[Gửi xác nhận]
    ↓
[End]
```

### 5.3.2. Quy Trình Nhập Hàng

```
[Start] → [Chọn nhà cung cấp]
    ↓
[Thêm sản phẩm vào phiếu nhập]
    ↓
[Nhập số lượng và giá]
    ↓
{Còn sản phẩm khác?}
    ├─ Yes → [Thêm sản phẩm vào phiếu nhập]
    └─ No → [Xác nhận phiếu nhập]
    ↓
[Tạo phiếu nhập]
    ↓
[Cập nhật tồn kho]
    ↓
[Ghi log]
    ↓
[End]
```

---

## 5.4. Biểu Đồ Trạng Thái (State Diagram)

### 5.4.1. Trạng Thái Đơn Hàng

```
[Pending] ──Xác nhận──▶ [Processing] ──Hoàn thành──▶ [Completed]
    │                        │                           │
    │                        │                           │
    └──Hủy───────────────────┴──Hủy──────────────────────┘
                              │
                              ▼
                         [Cancelled]
```

**Mô tả:**
- **Pending**: Đơn hàng mới tạo, chờ xử lý
- **Processing**: Đơn hàng đang được xử lý (đóng gói, chuẩn bị)
- **Completed**: Đơn hàng đã hoàn thành
- **Cancelled**: Đơn hàng đã bị hủy

### 5.4.2. Trạng Thái Thanh Toán

```
[Unpaid] ──Thanh toán──▶ [Paid]
    │                        │
    │                        │
    └──Hủy───────────────────┘
         │
         ▼
    [Cancelled]
```

---

## 5.5. Biểu Đồ Use Case Mở Rộng

### 5.5.1. Use Case "Tạo Đơn Hàng" (Chi Tiết)

```
┌─────────────────────────────────────────────┐
│         UC-006: Tạo Đơn Hàng                 │
├─────────────────────────────────────────────┤
│                                             │
│  <<include>>                                │
│  ┌──────────────────────┐                   │
│  │ Kiểm tra tồn kho    │                   │
│  └──────────────────────┘                   │
│                                             │
│  <<extend>>                                 │
│  ┌──────────────────────┐                   │
│  │ Hết hàng            │                   │
│  └──────────────────────┘                   │
│                                             │
│  <<include>>                                │
│  ┌──────────────────────┐                   │
│  │ Tính tổng tiền      │                   │
│  └──────────────────────┘                   │
│                                             │
│  <<include>>                                │
│  ┌──────────────────────┐                   │
│  │ Cập nhật tồn kho    │                   │
│  └──────────────────────┘                   │
│                                             │
└─────────────────────────────────────────────┘
```


