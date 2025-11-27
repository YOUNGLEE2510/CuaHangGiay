# TÀI LIỆU PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG QUẢN LÝ CỬA HÀNG GIÀY

## Mục Lục

1. [Khảo Sát Yêu Cầu Hệ Thống](./01-Khao-Sat-Yeu-Cau-He-Thong.md)
   - Khảo sát nghiệp vụ hiện tại
   - Các tác nhân tham gia hệ thống
   - Mục tiêu và phạm vi chức năng
   - Quy trình nghiệp vụ tổng quát

2. [Phân Tích Hệ Thống](./02-Phan-Tich-He-Thong.md)
   - Danh sách chức năng theo vai trò
   - Danh sách tác nhân
   - Danh sách Use Case
   - Sơ đồ Use Case tổng quan
   - Sơ đồ Use Case phân rã

3. [Mô Tả Chi Tiết Từng Use Case](./03-Mo-Ta-Chi-Tiet-Use-Case.md)
   - UC Quản Lý Sản Phẩm Giày
   - UC Quản Lý Đơn Hàng
   - UC Quản Lý Tồn Kho
   - UC Thanh Toán
   - UC Tìm Kiếm & Lọc Sản Phẩm
   - UC Quản Lý Khách Hàng
   - UC Nhập Hàng Từ Nhà Cung Cấp
   - UC Báo Cáo – Thống Kê

4. [Xây Dựng Kịch Bản](./04-Kich-Ban.md)
   - Kịch bản xem và tìm kiếm sản phẩm
   - Kịch bản thêm sản phẩm vào giỏ hàng
   - Kịch bản xử lý đơn hàng
   - Kịch bản quản lý kho
   - Kịch bản quản lý nhà cung cấp
   - Kịch bản quản lý người dùng

5. [Biểu Đồ Phân Tích Hệ Thống](./05-Bieu-Do-Phan-Tich.md)
   - Biểu đồ lớp thực thể
   - Biểu đồ tuần tự
   - Biểu đồ hoạt động
   - Biểu đồ trạng thái
   - Biểu đồ Use Case mở rộng

6. [Thiết Kế Cơ Sở Dữ Liệu](./06-Thiet-Ke-Co-So-Du-Lieu.md)
   - Danh sách bảng
   - Mô tả chi tiết các bảng
   - Sơ đồ cơ sở dữ liệu (ERD)
   - Ràng buộc và quy tắc nghiệp vụ
   - Quan hệ giữa các bảng

7. [Thiết Kế Giao Diện Người Dùng](./07-Thiet-Ke-Giao-Dien.md)
   - Nguyên tắc thiết kế
   - Giao diện trang sản phẩm
   - Giao diện giỏ hàng
   - Giao diện quản lý kho
   - Giao diện quản lý đơn hàng
   - Giao diện quản trị hệ thống
   - Responsive design
   - Component library

8. [Kết Luận](./08-Ket-Luan.md)
   - Tổng kết dự án
   - Điểm mạnh của hệ thống
   - Hạn chế và hướng phát triển
   - Công nghệ đề xuất
   - Kế hoạch triển khai
   - Rủi ro và giải pháp

9. [Authentication & Phân Quyền](./09-Authentication-Phan-Quyen.md)
   - Hệ thống xác thực JWT
   - Phân quyền theo vai trò
   - Middleware authentication
   - Bảo mật API endpoints

10. [Cấu Trúc Module](./10-Cau-Truc-Module.md)
    - Tổng quan cấu trúc
    - Chi tiết các module
    - Luồng xử lý request
    - Best practices

11. [Các Chức Năng Mới](./11-Cac-Chuc-Nang-Moi.md)
    - Danh sách chức năng đã thêm
    - Mô tả chi tiết
    - Hướng dẫn sử dụng

12. [Kết Nối MySQL](./12-Ket-Noi-MySQL.md)
    - Cấu hình database
    - Migration từ JSON
    - Models và queries
    - Transactions

13. [Công Nghệ Sử Dụng](./13-Cong-Nghe-Su-Dung.md)
    - Công nghệ phía Client
    - Công nghệ phía Server
    - Thư viện và framework
    - Kiến trúc RESTful API

## Cách Sử Dụng Tài Liệu

Tài liệu này được tổ chức theo thứ tự logic từ khảo sát yêu cầu đến thiết kế chi tiết. Bạn có thể:

1. **Đọc tuần tự**: Bắt đầu từ tài liệu 1 và đọc lần lượt
2. **Tham khảo theo chủ đề**: Tìm tài liệu liên quan đến chủ đề bạn quan tâm
3. **Sử dụng làm tài liệu tham khảo**: Tra cứu khi cần thông tin cụ thể

## Lưu Ý

- Tất cả các biểu đồ được mô tả bằng text/ASCII art. Trong thực tế, nên sử dụng công cụ vẽ biểu đồ chuyên nghiệp như:
  - UML tools: Enterprise Architect, Visual Paradigm, Draw.io
  - Database design: MySQL Workbench, pgAdmin, DBeaver
  - UI/UX: Figma, Adobe XD, Sketch

- Các mô tả Use Case và kịch bản có thể được điều chỉnh theo yêu cầu thực tế của dự án

- Thiết kế cơ sở dữ liệu có thể được tối ưu hóa dựa trên workload và yêu cầu performance

## Liên Hệ

Nếu có câu hỏi hoặc cần làm rõ thêm về bất kỳ phần nào trong tài liệu, vui lòng liên hệ với nhóm phát triển.

---

**Phiên bản:** 1.0  
**Cập nhật lần cuối:** [Ngày]

