# 1. KHẢO SÁT YÊU CẦU HỆ THỐNG

## 1.1. Khảo Sát Nghiệp Vụ Hiện Tại

### 1.1.1. Tổng Quan Về Cửa Hàng Giày

Cửa hàng giày là một hệ thống bán lẻ chuyên về các sản phẩm giày dép với các đặc điểm:

- **Sản phẩm đa dạng**: Giày nam, nữ, trẻ em, thể thao với nhiều thương hiệu, kích cỡ, màu sắc
- **Quy trình bán hàng**: Khách hàng xem sản phẩm → Chọn sản phẩm → Thanh toán → Giao hàng
- **Quản lý kho**: Theo dõi số lượng tồn kho, nhập hàng từ nhà cung cấp
- **Quản lý khách hàng**: Lưu trữ thông tin, lịch sử mua hàng
- **Báo cáo thống kê**: Doanh thu, sản phẩm bán chạy, tồn kho

### 1.1.2. Vấn Đề Hiện Tại

- Quản lý sản phẩm thủ công, dễ sai sót
- Khó theo dõi tồn kho chính xác
- Xử lý đơn hàng chậm, thiếu tự động hóa
- Không có hệ thống báo cáo thống kê tự động
- Quản lý khách hàng phân tán, không tập trung

## 1.2. Các Tác Nhân Tham Gia Hệ Thống

### 1.2.1. Quản Trị Viên (Admin)
- Quyền cao nhất trong hệ thống
- Quản lý toàn bộ chức năng: sản phẩm, đơn hàng, kho, nhà cung cấp, người dùng
- Xem báo cáo thống kê chi tiết
- Cấu hình hệ thống

### 1.2.2. Nhân Viên Bán Hàng (Sales Staff)
- Xem danh sách sản phẩm
- Tạo đơn hàng cho khách hàng
- Cập nhật trạng thái đơn hàng
- Quản lý thông tin khách hàng cơ bản

### 1.2.3. Nhân Viên Kho (Warehouse Staff)
- Quản lý tồn kho sản phẩm
- Nhập hàng từ nhà cung cấp
- Kiểm kê kho
- Cập nhật số lượng sản phẩm

### 1.2.4. Khách Hàng (Customer)
- Xem danh sách sản phẩm
- Tìm kiếm và lọc sản phẩm
- Thêm sản phẩm vào giỏ hàng
- Đặt hàng và thanh toán
- Xem lịch sử đơn hàng

### 1.2.5. Nhà Cung Cấp (Supplier)
- Cung cấp sản phẩm cho cửa hàng
- Cung cấp thông tin sản phẩm, giá cả

## 1.3. Mục Tiêu và Phạm Vi Chức Năng

### 1.3.1. Mục Tiêu

1. **Tự động hóa quy trình bán hàng**: Giảm thời gian xử lý đơn hàng, tăng hiệu quả
2. **Quản lý kho chính xác**: Theo dõi tồn kho real-time, tránh hết hàng
3. **Nâng cao trải nghiệm khách hàng**: Tìm kiếm dễ dàng, đặt hàng nhanh chóng
4. **Báo cáo thống kê**: Cung cấp insights để ra quyết định kinh doanh
5. **Quản lý tập trung**: Tất cả dữ liệu được lưu trữ và quản lý tại một nơi

### 1.3.2. Phạm Vi Chức Năng

**Chức năng chính:**
- Quản lý sản phẩm giày (CRUD)
- Quản lý đơn hàng
- Quản lý tồn kho
- Quản lý khách hàng
- Quản lý nhà cung cấp
- Thanh toán
- Tìm kiếm & lọc sản phẩm
- Báo cáo thống kê
- Quản lý người dùng và phân quyền

**Ngoài phạm vi (tương lai):**
- Tích hợp thanh toán online
- Ứng dụng mobile
- Tích hợp vận chuyển
- Marketing automation

## 1.4. Quy Trình Nghiệp Vụ Tổng Quát

### 1.4.1. Quy Trình Bán Hàng

```
1. Khách hàng xem danh sách sản phẩm
2. Tìm kiếm/lọc sản phẩm theo tiêu chí
3. Xem chi tiết sản phẩm
4. Thêm sản phẩm vào giỏ hàng
5. Xem giỏ hàng và chỉnh sửa
6. Đặt hàng (nhập thông tin khách hàng)
7. Thanh toán
8. Xác nhận đơn hàng
9. Cập nhật tồn kho
10. Giao hàng (nếu có)
```

### 1.4.2. Quy Trình Nhập Hàng

```
1. Nhân viên kho tạo phiếu nhập hàng
2. Chọn nhà cung cấp
3. Thêm sản phẩm và số lượng
4. Xác nhận phiếu nhập
5. Cập nhật tồn kho
6. Cập nhật giá nhập (nếu có)
```

### 1.4.3. Quy Trình Quản Lý Kho

```
1. Kiểm tra tồn kho hiện tại
2. Xác định sản phẩm cần nhập
3. Tạo đơn đặt hàng với nhà cung cấp
4. Nhận hàng và kiểm tra
5. Nhập hàng vào hệ thống
6. Cập nhật số lượng tồn kho
```


