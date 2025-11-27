# Công Nghệ Sử Dụng

## Công Nghệ Phía Client

Để xây dựng giao diện người dùng (User Interface) thân thiện, trực quan và đảm bảo hiệu năng xử lý tốt cho hệ thống quản lý cửa hàng giày, đề tài lựa chọn sử dụng bộ ba công nghệ nền tảng của phát triển web bao gồm HTML, CSS và JavaScript. Trong đó, HTML5 đóng vai trò cốt lõi trong việc định hình cấu trúc và bố cục nội dung của các trang chức năng như trang đăng nhập, trang quản lý sản phẩm, trang quản lý hóa đơn hay giao diện dashboard cho từng vai trò người dùng. Kết hợp chặt chẽ với HTML, CSS3 được ứng dụng để thiết kế kiểu dáng, màu sắc và hiệu ứng trực quan, đảm bảo tính thẩm mỹ và sự đồng nhất thương hiệu trên toàn bộ ứng dụng web.

Bên cạnh các yếu tố tĩnh, tính tương tác của hệ thống được thực hiện thông qua ngôn ngữ lập trình JavaScript. Công nghệ này chịu trách nhiệm xử lý các sự kiện phía người dùng ngay trên trình duyệt, chẳng hạn như kiểm tra tính hợp lệ của dữ liệu nhập vào (validation) đối với các trường thông tin về giá tiền, số lượng giày hay thông tin khách hàng trước khi gửi yêu cầu về máy chủ. Việc xử lý tiền kiểm tại phía client giúp giảm tải đáng kể cho hệ thống máy chủ và mang lại trải nghiệm mượt mà hơn cho nhân viên trong quá trình thao tác nghiệp vụ.

Đặc biệt, hệ thống sử dụng kiến trúc Single Page Application (SPA) với các trang HTML tĩnh được tải động thông qua JavaScript. Các file HTML như `login.html`, `admin-dashboard.html`, `sales-dashboard.html`, `warehouse-dashboard.html` và `customer-dashboard.html` được xây dựng để tạo ra giao diện người dùng linh hoạt. JavaScript được sử dụng để thực hiện các API calls đến server thông qua Fetch API, xử lý authentication với JWT tokens được lưu trữ trong localStorage, và cập nhật nội dung trang web một cách động mà không cần tải lại toàn bộ trang. Cách tiếp cận này giúp tách biệt tương đối giữa phần hiển thị và phần xử lý logic nghiệp vụ, tạo thuận lợi cho việc bảo trì và nâng cấp hệ thống trong tương lai.

## Công Nghệ Phía Server

Để đảm bảo tính ổn định, bảo mật và khả năng xử lý các nghiệp vụ phức tạp của một hệ thống quản lý bán hàng, nền tảng Node.js được lựa chọn làm công nghệ chủ đạo cho phía máy chủ (Server-side). Node.js là một môi trường runtime JavaScript chạy trên engine V8 của Google Chrome, cho phép thực thi mã JavaScript phía server với hiệu năng cao và khả năng xử lý đồng thời nhiều kết nối nhờ mô hình event-driven và non-blocking I/O. Kiến trúc tổng thể của ứng dụng được xây dựng tuân thủ nghiêm ngặt theo mô hình thiết kế MVC (Model - View - Controller). Mô hình này giúp phân tách rõ ràng hệ thống thành ba thành phần riêng biệt: thành phần xử lý dữ liệu (Model), thành phần giao diện hiển thị (View) và thành phần điều khiển logic (Controller), qua đó tạo điều kiện thuận lợi cho việc phát triển đồng thời, dễ dàng bảo trì và mở rộng quy mô chức năng trong tương lai.

Trong kiến trúc này, framework Express.js đóng vai trò là thành phần điều khiển (Controller) trung tâm. Express.js là một framework web nhẹ, linh hoạt và mạnh mẽ được xây dựng trên nền tảng Node.js, cung cấp các tính năng cần thiết để xây dựng các ứng dụng web và API RESTful. Các route handlers trong Express.js chịu trách nhiệm tiếp nhận mọi yêu cầu HTTP (Request) từ trình duyệt của người dùng, chẳng hạn như các yêu cầu đăng nhập, tìm kiếm sản phẩm giày, thêm hàng vào giỏ hay xác nhận thanh toán. Sau khi tiếp nhận yêu cầu, route handler sẽ gọi các controller tương ứng để thực hiện các bước kiểm tra tính hợp lệ, xử lý nghiệp vụ và cuối cùng là trả về kết quả dưới dạng JSON cho client. Ví dụ, khi nhân viên tìm kiếm một mẫu giày, route `/api/products` sẽ nhận yêu cầu, gọi `productController.getAllProducts()` và trả về danh sách sản phẩm dưới dạng JSON cho client xử lý và hiển thị.

Về phương thức thao tác với dữ liệu, hệ thống sử dụng thư viện `mysql2` kết hợp với mẫu thiết kế Model. Thư viện `mysql2` cung cấp giao diện lập trình để kết nối và tương tác với hệ quản lý cơ sở dữ liệu MySQL một cách hiệu quả, hỗ trợ Promise-based API và connection pooling để tối ưu hiệu năng. Các lớp Model (như `Product`, `Category`, `Invoice`, `User`) được xây dựng nhằm mục đích đóng gói toàn bộ các thao tác truy xuất trực tiếp với cơ sở dữ liệu. Mỗi Model chứa các phương thức tĩnh để thực hiện các thao tác CRUD (Create, Read, Update, Delete) cơ bản, cũng như các phương thức nghiệp vụ chuyên biệt như `updateStock()`, `findBySku()`, hay `countProductsInCategory()`. Nhờ đó, mã lệnh SQL được tách biệt hoàn toàn khỏi phần logic nghiệp vụ chính của ứng dụng. Cách tiếp cận này không chỉ giúp mã nguồn trở nên rõ ràng, dễ quản lý mà còn tăng cường tính tái sử dụng khi thực hiện các tác vụ cơ bản như thêm mới (Create), đọc (Read), cập nhật (Update) và xóa (Delete) thông tin sản phẩm hoặc đơn hàng.

### Các Thư Viện và Công Nghệ Bổ Sung

**Xác thực và Bảo mật:**
- **JSON Web Token (JWT)**: Sử dụng thư viện `jsonwebtoken` để tạo và xác thực token cho các phiên đăng nhập. JWT cho phép hệ thống xác thực người dùng một cách stateless, không cần lưu trữ session trên server.
- **bcryptjs**: Thư viện mã hóa mật khẩu sử dụng thuật toán bcrypt để hash mật khẩu trước khi lưu trữ trong cơ sở dữ liệu, đảm bảo tính bảo mật cao.

**Xử lý Dữ liệu:**
- **dotenv**: Quản lý các biến môi trường như thông tin kết nối database, JWT secret key, giúp bảo mật thông tin nhạy cảm và dễ dàng cấu hình cho các môi trường khác nhau.
- **uuid**: Tạo các định danh duy nhất (UUID) cho các thực thể trong hệ thống khi cần thiết.

**Middleware và Tiện ích:**
- **CORS (Cross-Origin Resource Sharing)**: Cho phép ứng dụng web giao tiếp với API server từ các domain khác nhau.
- **body-parser**: Phân tích và xử lý dữ liệu JSON từ các HTTP request body.

### Kiến Trúc RESTful API

Hệ thống được thiết kế theo chuẩn RESTful API, với các endpoint được tổ chức theo resource và sử dụng các phương thức HTTP chuẩn:
- **GET**: Lấy thông tin (ví dụ: `GET /api/products` để lấy danh sách sản phẩm)
- **POST**: Tạo mới (ví dụ: `POST /api/products` để thêm sản phẩm mới)
- **PUT**: Cập nhật (ví dụ: `PUT /api/products/:id` để cập nhật sản phẩm)
- **DELETE**: Xóa (ví dụ: `DELETE /api/products/:id` để xóa sản phẩm)

Mỗi endpoint được bảo vệ bởi middleware xác thực (authentication) và phân quyền (authorization) để đảm bảo chỉ những người dùng có quyền mới có thể truy cập các tài nguyên tương ứng.


