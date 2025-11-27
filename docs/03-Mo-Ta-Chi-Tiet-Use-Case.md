# 3. MÔ TẢ CHI TIẾT TỪNG USE CASE

## 3.1. UC Quản Lý Sản Phẩm Giày

### UC-001: Thêm Sản Phẩm

**Tác nhân chính:** Admin

**Mô tả:** Admin thêm sản phẩm giày mới vào hệ thống với đầy đủ thông tin.

**Điều kiện tiên quyết:** Admin đã đăng nhập vào hệ thống

**Luồng sự kiện chính:**
1. Admin chọn menu "Quản lý Sản phẩm"
2. Hệ thống hiển thị danh sách sản phẩm
3. Admin nhấn nút "Thêm sản phẩm"
4. Hệ thống hiển thị form thêm sản phẩm
5. Admin nhập thông tin:
   - Tên sản phẩm (bắt buộc)
   - Thương hiệu (bắt buộc)
   - Giá bán (bắt buộc)
   - Size (bắt buộc)
   - Màu sắc (bắt buộc)
   - Số lượng (bắt buộc)
   - Danh mục (tùy chọn)
   - Mô tả (tùy chọn)
   - Hình ảnh (tùy chọn)
6. Admin nhấn nút "Lưu"
7. Hệ thống kiểm tra thông tin hợp lệ
8. Hệ thống lưu sản phẩm vào database
9. Hệ thống hiển thị thông báo "Thêm sản phẩm thành công"
10. Hệ thống cập nhật danh sách sản phẩm

**Luồng sự kiện phụ:**
- 7a. Nếu thông tin không hợp lệ:
  - 7a.1. Hệ thống hiển thị lỗi
  - 7a.2. Quay lại bước 5

**Điều kiện sau:** Sản phẩm mới đã được thêm vào hệ thống

---

### UC-002: Sửa Sản Phẩm

**Tác nhân chính:** Admin

**Mô tả:** Admin cập nhật thông tin sản phẩm đã có trong hệ thống.

**Điều kiện tiên quyết:** Admin đã đăng nhập, sản phẩm tồn tại

**Luồng sự kiện chính:**
1. Admin chọn menu "Quản lý Sản phẩm"
2. Hệ thống hiển thị danh sách sản phẩm
3. Admin chọn sản phẩm cần sửa
4. Admin nhấn nút "Sửa"
5. Hệ thống hiển thị form với thông tin hiện tại
6. Admin chỉnh sửa thông tin cần thiết
7. Admin nhấn nút "Lưu"
8. Hệ thống kiểm tra thông tin hợp lệ
9. Hệ thống cập nhật thông tin sản phẩm
10. Hệ thống hiển thị thông báo "Cập nhật thành công"

**Điều kiện sau:** Thông tin sản phẩm đã được cập nhật

---

### UC-003: Xóa Sản Phẩm

**Tác nhân chính:** Admin

**Mô tả:** Admin xóa sản phẩm khỏi hệ thống.

**Điều kiện tiên quyết:** Admin đã đăng nhập, sản phẩm tồn tại

**Luồng sự kiện chính:**
1. Admin chọn menu "Quản lý Sản phẩm"
2. Hệ thống hiển thị danh sách sản phẩm
3. Admin chọn sản phẩm cần xóa
4. Admin nhấn nút "Xóa"
5. Hệ thống hiển thị hộp thoại xác nhận
6. Admin xác nhận xóa
7. Hệ thống kiểm tra sản phẩm có trong đơn hàng chưa hoàn thành không
8. Hệ thống xóa sản phẩm
9. Hệ thống hiển thị thông báo "Xóa thành công"

**Luồng sự kiện phụ:**
- 7a. Nếu sản phẩm có trong đơn hàng chưa hoàn thành:
  - 7a.1. Hệ thống hiển thị cảnh báo
  - 7a.2. Không cho phép xóa hoặc yêu cầu xác nhận đặc biệt

**Điều kiện sau:** Sản phẩm đã được xóa khỏi hệ thống

---

## 3.2. UC Quản Lý Đơn Hàng

### UC-006: Tạo Đơn Hàng

**Tác nhân chính:** Sales Staff, Customer

**Mô tả:** Tạo đơn hàng mới với các sản phẩm đã chọn.

**Điều kiện tiên quyết:** Đã đăng nhập, có sản phẩm trong giỏ hàng

**Luồng sự kiện chính:**
1. Người dùng xem giỏ hàng
2. Người dùng nhấn nút "Đặt hàng"
3. Hệ thống hiển thị form thông tin đơn hàng
4. Người dùng nhập/chọn thông tin:
   - Thông tin khách hàng (nếu chưa có)
   - Địa chỉ giao hàng
   - Phương thức thanh toán
   - Ghi chú (nếu có)
5. Hệ thống tính tổng tiền
6. Người dùng xác nhận đơn hàng
7. Hệ thống kiểm tra tồn kho
8. Hệ thống tạo đơn hàng
9. Hệ thống cập nhật tồn kho
10. Hệ thống hiển thị thông báo "Đặt hàng thành công"

**Luồng sự kiện phụ:**
- 7a. Nếu sản phẩm không đủ tồn kho:
  - 7a.1. Hệ thống hiển thị cảnh báo
  - 7a.2. Người dùng có thể điều chỉnh số lượng hoặc hủy

**Điều kiện sau:** Đơn hàng đã được tạo, tồn kho đã được cập nhật

---

### UC-010: Cập Nhật Trạng Thái Đơn Hàng

**Tác nhân chính:** Admin, Sales Staff

**Mô tả:** Cập nhật trạng thái đơn hàng (Chờ xử lý → Đang xử lý → Hoàn thành/Hủy).

**Điều kiện tiên quyết:** Đã đăng nhập, đơn hàng tồn tại

**Luồng sự kiện chính:**
1. Người dùng chọn menu "Quản lý Đơn hàng"
2. Hệ thống hiển thị danh sách đơn hàng
3. Người dùng chọn đơn hàng cần cập nhật
4. Người dùng nhấn nút "Sửa"
5. Hệ thống hiển thị form cập nhật
6. Người dùng chọn trạng thái mới
7. Người dùng nhấn nút "Lưu"
8. Hệ thống cập nhật trạng thái đơn hàng
9. Hệ thống gửi thông báo (nếu cần)
10. Hệ thống hiển thị thông báo "Cập nhật thành công"

**Điều kiện sau:** Trạng thái đơn hàng đã được cập nhật

---

## 3.3. UC Quản Lý Tồn Kho

### UC-012: Nhập Hàng

**Tác nhân chính:** Admin, Warehouse Staff

**Mô tả:** Nhập hàng từ nhà cung cấp vào kho.

**Điều kiện tiên quyết:** Đã đăng nhập, có quyền quản lý kho

**Luồng sự kiện chính:**
1. Người dùng chọn menu "Quản lý Kho"
2. Người dùng chọn "Nhập hàng"
3. Hệ thống hiển thị form tạo phiếu nhập
4. Người dùng chọn nhà cung cấp
5. Người dùng thêm sản phẩm và số lượng
6. Hệ thống tính tổng tiền nhập
7. Người dùng nhấn nút "Xác nhận nhập hàng"
8. Hệ thống kiểm tra thông tin
9. Hệ thống tạo phiếu nhập
10. Hệ thống cập nhật tồn kho
11. Hệ thống hiển thị thông báo "Nhập hàng thành công"

**Điều kiện sau:** Hàng đã được nhập, tồn kho đã được cập nhật

---

### UC-013: Cập Nhật Tồn Kho

**Tác nhân chính:** Admin, Warehouse Staff

**Mô tả:** Cập nhật số lượng tồn kho của sản phẩm.

**Điều kiện tiên quyết:** Đã đăng nhập, có quyền quản lý kho

**Luồng sự kiện chính:**
1. Người dùng chọn menu "Quản lý Kho"
2. Hệ thống hiển thị danh sách sản phẩm và tồn kho
3. Người dùng chọn sản phẩm cần cập nhật
4. Người dùng nhấn nút "Cập nhật"
5. Hệ thống hiển thị form cập nhật
6. Người dùng nhập số lượng mới
7. Người dùng nhập lý do điều chỉnh
8. Người dùng nhấn nút "Lưu"
9. Hệ thống cập nhật tồn kho
10. Hệ thống ghi log thay đổi
11. Hệ thống hiển thị thông báo "Cập nhật thành công"

**Điều kiện sau:** Tồn kho đã được cập nhật

---

## 3.4. UC Thanh Toán

### UC-015: Thanh Toán Đơn Hàng

**Tác nhân chính:** Customer, Sales Staff

**Mô tả:** Xử lý thanh toán cho đơn hàng.

**Điều kiện tiên quyết:** Đã tạo đơn hàng, đơn hàng ở trạng thái "Chờ thanh toán"

**Luồng sự kiện chính:**
1. Người dùng xem đơn hàng
2. Người dùng chọn phương thức thanh toán:
   - Tiền mặt
   - Chuyển khoản
   - Thẻ
3. Người dùng nhấn nút "Thanh toán"
4. Hệ thống xử lý thanh toán
5. Hệ thống cập nhật trạng thái đơn hàng thành "Đã thanh toán"
6. Hệ thống tạo hóa đơn
7. Hệ thống hiển thị thông báo "Thanh toán thành công"
8. Hệ thống hiển thị hóa đơn

**Luồng sự kiện phụ:**
- 4a. Nếu thanh toán thất bại:
  - 4a.1. Hệ thống hiển thị lỗi
  - 4a.2. Đơn hàng vẫn ở trạng thái "Chờ thanh toán"

**Điều kiện sau:** Đơn hàng đã được thanh toán, hóa đơn đã được tạo

---

## 3.5. UC Tìm Kiếm & Lọc Sản Phẩm

### UC-017: Tìm Kiếm Sản Phẩm

**Tác nhân chính:** Customer, Sales Staff

**Mô tả:** Tìm kiếm sản phẩm theo từ khóa.

**Điều kiện tiên quyết:** Đã đăng nhập hoặc truy cập trang sản phẩm

**Luồng sự kiện chính:**
1. Người dùng nhập từ khóa vào ô tìm kiếm
2. Người dùng nhấn nút "Tìm kiếm" hoặc Enter
3. Hệ thống tìm kiếm trong:
   - Tên sản phẩm
   - Thương hiệu
   - Mô tả
4. Hệ thống hiển thị kết quả tìm kiếm
5. Người dùng có thể xem chi tiết sản phẩm

**Điều kiện sau:** Kết quả tìm kiếm được hiển thị

---

### UC-018: Lọc Sản Phẩm

**Tác nhân chính:** Customer, Sales Staff

**Mô tả:** Lọc sản phẩm theo các tiêu chí.

**Điều kiện tiên quyết:** Đang xem danh sách sản phẩm

**Luồng sự kiện chính:**
1. Người dùng chọn tiêu chí lọc:
   - Danh mục (Nam, Nữ, Trẻ em, Thể thao)
   - Thương hiệu
   - Khoảng giá
   - Size
   - Màu sắc
2. Hệ thống áp dụng bộ lọc
3. Hệ thống hiển thị kết quả đã lọc
4. Người dùng có thể kết hợp nhiều bộ lọc

**Điều kiện sau:** Danh sách sản phẩm đã được lọc

---

## 3.6. UC Quản Lý Khách Hàng

### UC-019: Thêm Khách Hàng

**Tác nhân chính:** Admin, Sales Staff

**Mô tả:** Thêm thông tin khách hàng mới vào hệ thống.

**Điều kiện tiên quyết:** Đã đăng nhập

**Luồng sự kiện chính:**
1. Người dùng chọn menu "Quản lý Khách hàng"
2. Người dùng nhấn nút "Thêm khách hàng"
3. Hệ thống hiển thị form thêm khách hàng
4. Người dùng nhập thông tin:
   - Tên (bắt buộc)
   - Số điện thoại (bắt buộc)
   - Email (tùy chọn)
   - Địa chỉ (tùy chọn)
5. Người dùng nhấn nút "Lưu"
6. Hệ thống kiểm tra thông tin hợp lệ
7. Hệ thống kiểm tra trùng số điện thoại
8. Hệ thống lưu thông tin khách hàng
9. Hệ thống hiển thị thông báo "Thêm thành công"

**Luồng sự kiện phụ:**
- 7a. Nếu số điện thoại đã tồn tại:
  - 7a.1. Hệ thống hiển thị cảnh báo
  - 7a.2. Người dùng có thể cập nhật thông tin khách hàng hiện có

**Điều kiện sau:** Khách hàng mới đã được thêm vào hệ thống

---

## 3.7. UC Nhập Hàng Từ Nhà Cung Cấp

### UC-024: Quản Lý Nhà Cung Cấp

**Tác nhân chính:** Admin

**Mô tả:** Quản lý thông tin nhà cung cấp.

**Điều kiện tiên quyết:** Admin đã đăng nhập

**Luồng sự kiện chính:**
1. Admin chọn menu "Quản lý Nhà cung cấp"
2. Hệ thống hiển thị danh sách nhà cung cấp
3. Admin có thể:
   - Thêm nhà cung cấp mới
   - Sửa thông tin nhà cung cấp
   - Xóa nhà cung cấp
   - Xem chi tiết nhà cung cấp

**Thông tin nhà cung cấp:**
- Tên nhà cung cấp
- Số điện thoại
- Email
- Địa chỉ
- Ghi chú

**Điều kiện sau:** Thông tin nhà cung cấp đã được cập nhật

---

### UC-025: Tạo Phiếu Nhập Hàng

**Tác nhân chính:** Admin, Warehouse Staff

**Mô tả:** Tạo phiếu nhập hàng từ nhà cung cấp.

**Điều kiện tiên quyết:** Đã đăng nhập, có quyền quản lý kho

**Luồng sự kiện chính:**
1. Người dùng chọn menu "Nhập hàng"
2. Người dùng nhấn nút "Tạo phiếu nhập"
3. Hệ thống hiển thị form tạo phiếu nhập
4. Người dùng chọn nhà cung cấp
5. Người dùng thêm sản phẩm:
   - Chọn sản phẩm (hoặc thêm mới)
   - Nhập số lượng
   - Nhập giá nhập
6. Hệ thống tính tổng tiền
7. Người dùng nhấn nút "Xác nhận"
8. Hệ thống tạo phiếu nhập
9. Hệ thống cập nhật tồn kho
10. Hệ thống hiển thị thông báo "Tạo phiếu nhập thành công"

**Điều kiện sau:** Phiếu nhập đã được tạo, tồn kho đã được cập nhật

---

## 3.8. UC Báo Cáo – Thống Kê

### UC-027: Xem Báo Cáo Doanh Thu

**Tác nhân chính:** Admin

**Mô tả:** Xem báo cáo doanh thu theo thời gian.

**Điều kiện tiên quyết:** Admin đã đăng nhập

**Luồng sự kiện chính:**
1. Admin chọn menu "Báo cáo"
2. Admin chọn "Báo cáo Doanh thu"
3. Admin chọn khoảng thời gian:
   - Hôm nay
   - Tuần này
   - Tháng này
   - Tùy chọn
4. Hệ thống hiển thị báo cáo:
   - Tổng doanh thu
   - Số đơn hàng
   - Biểu đồ doanh thu theo ngày/tuần/tháng
   - So sánh với kỳ trước
5. Admin có thể xuất báo cáo (PDF/Excel)

**Điều kiện sau:** Báo cáo doanh thu được hiển thị

---

### UC-028: Xem Sản Phẩm Bán Chạy

**Tác nhân chính:** Admin

**Mô tả:** Xem danh sách sản phẩm bán chạy nhất.

**Điều kiện tiên quyết:** Admin đã đăng nhập

**Luồng sự kiện chính:**
1. Admin chọn menu "Báo cáo"
2. Admin chọn "Sản phẩm Bán chạy"
3. Admin chọn khoảng thời gian
4. Hệ thống hiển thị danh sách sản phẩm:
   - Sắp xếp theo số lượng bán
   - Hiển thị: Tên sản phẩm, Số lượng bán, Doanh thu
5. Hệ thống hiển thị biểu đồ top 10 sản phẩm

**Điều kiện sau:** Danh sách sản phẩm bán chạy được hiển thị


