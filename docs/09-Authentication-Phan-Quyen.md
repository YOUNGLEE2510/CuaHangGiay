# 9. HỆ THỐNG ĐĂNG NHẬP, ĐĂNG KÝ VÀ PHÂN QUYỀN

## 9.1. Tổng Quan

Hệ thống đã được bổ sung đầy đủ tính năng đăng nhập, đăng ký, đăng xuất và phân quyền theo vai trò. Mỗi vai trò có các trang riêng với chức năng phù hợp.

## 9.2. Các Vai Trò và Quyền Hạn

### 9.2.1. Quản Trị Viên (Admin)
**Quyền hạn:**
- Toàn quyền quản lý hệ thống
- Quản lý sản phẩm (thêm, sửa, xóa)
- Quản lý đơn hàng (xem tất cả, cập nhật, xóa)
- Quản lý khách hàng (xem, thêm, sửa, xóa)
- Quản lý kho (xem, nhập hàng, cập nhật)
- Quản lý người dùng (thêm, sửa, xóa, phân quyền)
- Xem báo cáo thống kê

**Trang chính:**
- `admin-dashboard.html` - Dashboard tổng quan
- `admin-products.html` - Quản lý sản phẩm
- `admin-orders.html` - Quản lý đơn hàng
- `admin-customers.html` - Quản lý khách hàng
- `admin-warehouse.html` - Quản lý kho
- `admin-users.html` - Quản lý người dùng
- `admin-reports.html` - Báo cáo thống kê

### 9.2.2. Nhân Viên Bán Hàng (Sales Staff)
**Quyền hạn:**
- Xem danh sách sản phẩm
- Tạo đơn hàng mới
- Cập nhật trạng thái đơn hàng
- Quản lý khách hàng (thêm, xem, sửa)
- Xem thống kê bán hàng

**Trang chính:**
- `sales-dashboard.html` - Dashboard bán hàng
- `sales-products.html` - Xem sản phẩm
- `sales-orders.html` - Tạo và quản lý đơn hàng
- `sales-customers.html` - Quản lý khách hàng

### 9.2.3. Nhân Viên Kho (Warehouse Staff)
**Quyền hạn:**
- Xem tồn kho
- Nhập hàng từ nhà cung cấp
- Cập nhật số lượng tồn kho
- Kiểm kê kho

**Trang chính:**
- `warehouse-dashboard.html` - Dashboard kho
- `warehouse-inventory.html` - Xem và quản lý tồn kho
- `warehouse-import.html` - Nhập hàng

### 9.2.4. Khách Hàng (Customer)
**Quyền hạn:**
- Xem danh sách sản phẩm
- Tìm kiếm và lọc sản phẩm
- Thêm sản phẩm vào giỏ hàng
- Đặt hàng
- Xem lịch sử đơn hàng của mình

**Trang chính:**
- `customer-dashboard.html` - Trang chủ khách hàng
- `customer-products.html` - Xem và mua sản phẩm
- `customer-cart.html` - Giỏ hàng
- `customer-orders.html` - Đơn hàng của tôi

## 9.3. Authentication API

### 9.3.1. Đăng Ký (Register)
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "username": "string",
  "password": "string",
  "fullName": "string",
  "phone": "string",
  "email": "string (optional)",
  "address": "string (optional)"
}
```

**Response:**
```json
{
  "token": "jwt_token",
  "user": {
    "id": "uuid",
    "username": "string",
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "role": "customer"
  }
}
```

### 9.3.2. Đăng Nhập (Login)
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "jwt_token",
  "user": {
    "id": "uuid",
    "username": "string",
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "role": "admin|sales_staff|warehouse_staff|customer"
  }
}
```

### 9.3.3. Lấy Thông Tin Người Dùng Hiện Tại
**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": "uuid",
  "username": "string",
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "role": "string"
}
```

### 9.3.4. Đăng Xuất (Logout)
Logout được xử lý ở client-side bằng cách xóa token khỏi localStorage.

## 9.4. Phân Quyền API

Tất cả các API (trừ `/api/auth/login`, `/api/auth/register`, và `GET /api/products`) đều yêu cầu authentication.

### 9.4.1. Middleware Authentication
- Tất cả request phải có header: `Authorization: Bearer {token}`
- Token được lưu trong localStorage sau khi đăng nhập
- Token có thời hạn 7 ngày

### 9.4.2. Phân Quyền Theo Vai Trò

| API Endpoint | Admin | Sales Staff | Warehouse Staff | Customer |
|--------------|-------|-------------|-----------------|----------|
| GET /api/products | ✅ | ✅ | ✅ | ✅ |
| POST /api/products | ✅ | ❌ | ❌ | ❌ |
| PUT /api/products | ✅ | ❌ | ❌ | ❌ |
| DELETE /api/products | ✅ | ❌ | ❌ | ❌ |
| GET /api/orders | ✅ | ✅ | ✅ | ✅ (chỉ đơn của mình) |
| POST /api/orders | ✅ | ✅ | ❌ | ✅ |
| PUT /api/orders | ✅ | ✅ | ❌ | ❌ |
| DELETE /api/orders | ✅ | ❌ | ❌ | ❌ |
| GET /api/customers | ✅ | ✅ | ❌ | ❌ |
| POST /api/customers | ✅ | ✅ | ❌ | ❌ |
| PUT /api/customers | ✅ | ✅ | ❌ | ❌ |
| DELETE /api/customers | ✅ | ❌ | ❌ | ❌ |
| GET /api/stats | ✅ | ✅ | ✅ | ❌ |
| GET /api/users | ✅ | ❌ | ❌ | ❌ |
| POST /api/users | ✅ | ❌ | ❌ | ❌ |

## 9.5. Tài Khoản Mặc Định

**Quản Trị Viên:**
- Username: `admin`
- Password: `admin123`

## 9.6. Bảo Mật

### 6.1. Mật Khẩu
- Mật khẩu được hash bằng bcrypt với salt rounds = 10
- Không lưu mật khẩu dạng plain text

### 6.2. JWT Token
- Token được ký bằng secret key
- Thời hạn token: 7 ngày
- Token được lưu trong localStorage (có thể nâng cấp lên httpOnly cookie)

### 6.3. Authorization
- Mỗi request đều kiểm tra token
- Kiểm tra quyền truy cập theo vai trò
- Tự động redirect về login nếu token hết hạn hoặc không hợp lệ

## 9.7. Flow Đăng Nhập

```
1. User truy cập trang web
   ↓
2. Kiểm tra token trong localStorage
   ↓
3. Nếu có token → Kiểm tra tính hợp lệ
   ├─ Hợp lệ → Redirect đến dashboard theo role
   └─ Không hợp lệ → Hiển thị trang login
   ↓
4. User nhập username/password
   ↓
5. Gửi request đến /api/auth/login
   ↓
6. Server kiểm tra và trả về token
   ↓
7. Lưu token vào localStorage
   ↓
8. Redirect đến dashboard theo role
```

## 9.8. Flow Đăng Ký (Khách Hàng)

```
1. User truy cập trang đăng ký
   ↓
2. Điền thông tin (username, password, fullName, phone, ...)
   ↓
3. Gửi request đến /api/auth/register
   ↓
4. Server kiểm tra:
   - Username chưa tồn tại
   - Phone chưa được đăng ký
   ↓
5. Hash password và tạo user với role = "customer"
   ↓
6. Tạo customer record liên kết với user
   ↓
7. Trả về token và thông tin user
   ↓
8. Lưu token và redirect đến customer dashboard
```

## 9.9. Cấu Trúc File

```
public/
├── login.html              # Trang đăng nhập
├── register.html           # Trang đăng ký
├── auth.js                 # Helper functions cho authentication
│
├── admin-dashboard.html    # Dashboard Admin
├── admin-products.html     # Quản lý sản phẩm (Admin)
├── admin-orders.html       # Quản lý đơn hàng (Admin)
├── admin-customers.html    # Quản lý khách hàng (Admin)
├── admin-warehouse.html   # Quản lý kho (Admin)
├── admin-users.html        # Quản lý người dùng (Admin)
├── admin-reports.html      # Báo cáo (Admin)
│
├── sales-dashboard.html   # Dashboard Nhân viên bán hàng
├── sales-products.html     # Xem sản phẩm (Sales)
├── sales-orders.html       # Tạo đơn hàng (Sales)
├── sales-customers.html    # Quản lý khách hàng (Sales)
│
├── warehouse-dashboard.html    # Dashboard Nhân viên kho
├── warehouse-inventory.html     # Tồn kho (Warehouse)
├── warehouse-import.html        # Nhập hàng (Warehouse)
│
├── customer-dashboard.html      # Dashboard Khách hàng
├── customer-products.html       # Xem sản phẩm (Customer)
├── customer-cart.html           # Giỏ hàng (Customer)
└── customer-orders.html         # Đơn hàng của tôi (Customer)
```

## 9.10. Cập Nhật Database

Thêm bảng `users` để lưu thông tin người dùng:

```json
{
  "id": "uuid",
  "username": "string (unique)",
  "password": "string (hashed)",
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "role": "admin|sales_staff|warehouse_staff|customer",
  "status": "boolean",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

Bảng `customers` được cập nhật thêm trường `userId` để liên kết với user:

```json
{
  "id": "uuid",
  "userId": "uuid (foreign key to users)",
  "name": "string",
  "phone": "string",
  "email": "string",
  "address": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## 9.11. Kết Luận

Hệ thống đã được bổ sung đầy đủ:
- ✅ Đăng nhập, đăng ký, đăng xuất
- ✅ Phân quyền theo vai trò
- ✅ Các trang riêng cho từng vai trò
- ✅ Bảo mật với JWT và bcrypt
- ✅ Middleware kiểm tra quyền truy cập

Hệ thống sẵn sàng để triển khai và sử dụng!


