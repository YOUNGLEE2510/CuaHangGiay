# 2. PHÂN TÍCH HỆ THỐNG

## 2.1. Danh Sách Chức Năng Theo Vai Trò

### 2.1.1. Quản Trị Viên (Admin)

| Chức Năng | Mô Tả |
|-----------|-------|
| Quản lý sản phẩm | Thêm, sửa, xóa, xem danh sách sản phẩm |
| Quản lý đơn hàng | Xem, cập nhật trạng thái, xóa đơn hàng |
| Quản lý tồn kho | Xem tồn kho, nhập hàng, kiểm kê |
| Quản lý khách hàng | Xem, thêm, sửa, xóa thông tin khách hàng |
| Quản lý nhà cung cấp | Thêm, sửa, xóa nhà cung cấp |
| Quản lý người dùng | Thêm, sửa, xóa, phân quyền người dùng |
| Báo cáo thống kê | Xem báo cáo doanh thu, sản phẩm bán chạy, tồn kho |
| Cấu hình hệ thống | Cài đặt thông số hệ thống |

### 2.1.2. Nhân Viên Bán Hàng (Sales Staff)

| Chức Năng | Mô Tả |
|-----------|-------|
| Xem sản phẩm | Xem danh sách và chi tiết sản phẩm |
| Tạo đơn hàng | Tạo đơn hàng mới cho khách hàng |
| Cập nhật đơn hàng | Cập nhật trạng thái đơn hàng |
| Quản lý khách hàng | Thêm, xem thông tin khách hàng |
| Tìm kiếm sản phẩm | Tìm kiếm và lọc sản phẩm |

### 2.1.3. Nhân Viên Kho (Warehouse Staff)

| Chức Năng | Mô Tả |
|-----------|-------|
| Xem tồn kho | Xem danh sách sản phẩm và số lượng |
| Nhập hàng | Tạo phiếu nhập hàng từ nhà cung cấp |
| Cập nhật tồn kho | Cập nhật số lượng sản phẩm |
| Kiểm kê kho | Thực hiện kiểm kê và điều chỉnh |

### 2.1.4. Khách Hàng (Customer)

| Chức Năng | Mô Tả |
|-----------|-------|
| Xem sản phẩm | Xem danh sách và chi tiết sản phẩm |
| Tìm kiếm sản phẩm | Tìm kiếm và lọc sản phẩm |
| Quản lý giỏ hàng | Thêm, xóa, cập nhật số lượng sản phẩm |
| Đặt hàng | Tạo đơn hàng |
| Thanh toán | Thanh toán đơn hàng |
| Xem lịch sử | Xem lịch sử đơn hàng của mình |

## 2.2. Danh Sách Tác Nhân

| Tác Nhân | Mô Tả | Quyền Hạn |
|----------|-------|-----------|
| Admin | Quản trị viên hệ thống | Toàn quyền |
| Sales Staff | Nhân viên bán hàng | Quản lý đơn hàng, khách hàng |
| Warehouse Staff | Nhân viên kho | Quản lý kho, nhập hàng |
| Customer | Khách hàng | Xem sản phẩm, đặt hàng |
| Supplier | Nhà cung cấp | Cung cấp sản phẩm (bên ngoài) |

## 2.3. Danh Sách Use Case

### 2.3.1. Use Case Quản Lý Sản Phẩm

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-001 | Thêm sản phẩm | Admin | Thêm sản phẩm giày mới vào hệ thống |
| UC-002 | Sửa sản phẩm | Admin | Cập nhật thông tin sản phẩm |
| UC-003 | Xóa sản phẩm | Admin | Xóa sản phẩm khỏi hệ thống |
| UC-004 | Xem danh sách sản phẩm | Admin, Sales Staff, Customer | Xem danh sách tất cả sản phẩm |
| UC-005 | Xem chi tiết sản phẩm | Admin, Sales Staff, Customer | Xem thông tin chi tiết sản phẩm |

### 2.3.2. Use Case Quản Lý Đơn Hàng

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-006 | Tạo đơn hàng | Sales Staff, Customer | Tạo đơn hàng mới |
| UC-007 | Cập nhật đơn hàng | Admin, Sales Staff | Cập nhật thông tin đơn hàng |
| UC-008 | Xóa đơn hàng | Admin | Xóa đơn hàng |
| UC-009 | Xem danh sách đơn hàng | Admin, Sales Staff | Xem danh sách đơn hàng |
| UC-010 | Cập nhật trạng thái đơn hàng | Admin, Sales Staff | Thay đổi trạng thái đơn hàng |

### 2.3.3. Use Case Quản Lý Tồn Kho

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-011 | Xem tồn kho | Admin, Warehouse Staff | Xem số lượng tồn kho các sản phẩm |
| UC-012 | Nhập hàng | Admin, Warehouse Staff | Nhập hàng từ nhà cung cấp |
| UC-013 | Cập nhật tồn kho | Admin, Warehouse Staff | Cập nhật số lượng sản phẩm |
| UC-014 | Kiểm kê kho | Admin, Warehouse Staff | Thực hiện kiểm kê và điều chỉnh |

### 2.3.4. Use Case Thanh Toán

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-015 | Thanh toán đơn hàng | Customer, Sales Staff | Xử lý thanh toán cho đơn hàng |
| UC-016 | Xác nhận thanh toán | Admin, Sales Staff | Xác nhận đã thanh toán |

### 2.3.5. Use Case Tìm Kiếm & Lọc

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-017 | Tìm kiếm sản phẩm | Customer, Sales Staff | Tìm kiếm sản phẩm theo từ khóa |
| UC-018 | Lọc sản phẩm | Customer, Sales Staff | Lọc sản phẩm theo tiêu chí |

### 2.3.6. Use Case Quản Lý Khách Hàng

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-019 | Thêm khách hàng | Admin, Sales Staff | Thêm thông tin khách hàng mới |
| UC-020 | Sửa khách hàng | Admin, Sales Staff | Cập nhật thông tin khách hàng |
| UC-021 | Xóa khách hàng | Admin | Xóa khách hàng |
| UC-022 | Xem danh sách khách hàng | Admin, Sales Staff | Xem danh sách khách hàng |
| UC-023 | Xem lịch sử mua hàng | Admin, Sales Staff, Customer | Xem lịch sử đơn hàng của khách hàng |

### 2.3.7. Use Case Nhập Hàng Từ Nhà Cung Cấp

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-024 | Quản lý nhà cung cấp | Admin | Thêm, sửa, xóa nhà cung cấp |
| UC-025 | Tạo phiếu nhập hàng | Admin, Warehouse Staff | Tạo phiếu nhập hàng từ nhà cung cấp |
| UC-026 | Xác nhận nhập hàng | Admin, Warehouse Staff | Xác nhận và cập nhật tồn kho |

### 2.3.8. Use Case Báo Cáo - Thống Kê

| Use Case ID | Tên Use Case | Tác Nhân | Mô Tả |
|-------------|--------------|----------|-------|
| UC-027 | Xem báo cáo doanh thu | Admin | Xem báo cáo doanh thu theo thời gian |
| UC-028 | Xem sản phẩm bán chạy | Admin | Xem danh sách sản phẩm bán chạy |
| UC-029 | Xem báo cáo tồn kho | Admin | Xem báo cáo tồn kho |
| UC-030 | Xem thống kê khách hàng | Admin | Xem thống kê về khách hàng |

## 2.4. Sơ Đồ Use Case Tổng Quan

```
┌─────────────────────────────────────────────────────────────┐
│                    HỆ THỐNG QUẢN LÝ CỬA HÀNG GIÀY            │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐
│   Customer   │──┐
└──────────────┘  │
                  │
┌──────────────┐  │    ┌──────────────────────────────────────┐
│ Sales Staff  │──┼───▶│  UC-017: Tìm kiếm sản phẩm          │
└──────────────┘  │    │  UC-018: Lọc sản phẩm               │
                  │    │  UC-004: Xem danh sách sản phẩm     │
┌──────────────┐  │    │  UC-005: Xem chi tiết sản phẩm      │
│Warehouse Staff│─┼───▶│  UC-006: Tạo đơn hàng               │
└──────────────┘  │    │  UC-015: Thanh toán                 │
                  │    │  UC-011: Xem tồn kho                │
┌──────────────┐  │    │  UC-012: Nhập hàng                  │
│    Admin     │──┘    │  UC-001: Thêm sản phẩm              │
└──────────────┘       │  UC-002: Sửa sản phẩm               │
                       │  UC-003: Xóa sản phẩm               │
                       │  UC-007: Cập nhật đơn hàng           │
                       │  UC-019: Quản lý khách hàng          │
                       │  UC-024: Quản lý nhà cung cấp        │
                       │  UC-027: Báo cáo thống kê            │
                       └──────────────────────────────────────┘
```

## 2.5. Sơ Đồ Use Case Phân Rã

### 2.5.1. Use Case Quản Lý Sản Phẩm (Chi Tiết)

```
┌─────────────────────────────────────────────────┐
│         UC: Quản Lý Sản Phẩm Giày               │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌──────────────┐                               │
│  │    Admin     │                               │
│  └──────┬───────┘                               │
│         │                                        │
│         ├──▶ UC-001: Thêm sản phẩm              │
│         ├──▶ UC-002: Sửa sản phẩm               │
│         ├──▶ UC-003: Xóa sản phẩm               │
│         └──▶ UC-004: Xem danh sách sản phẩm     │
│                                                  │
│  ┌──────────────┐                               │
│  │ Sales Staff  │                               │
│  └──────┬───────┘                               │
│         │                                        │
│         ├──▶ UC-004: Xem danh sách sản phẩm     │
│         ├──▶ UC-005: Xem chi tiết sản phẩm      │
│         └──▶ UC-017: Tìm kiếm sản phẩm          │
│                                                  │
│  ┌──────────────┐                               │
│  │   Customer   │                               │
│  └──────┬───────┘                               │
│         │                                        │
│         ├──▶ UC-004: Xem danh sách sản phẩm     │
│         ├──▶ UC-005: Xem chi tiết sản phẩm      │
│         ├──▶ UC-017: Tìm kiếm sản phẩm          │
│         └──▶ UC-018: Lọc sản phẩm               │
│                                                  │
└─────────────────────────────────────────────────┘
```


