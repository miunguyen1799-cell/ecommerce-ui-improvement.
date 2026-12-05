# AI_USAGE.md – Nhật ký sử dụng AI cho JavaScript Labs 08, 09, 10

## 1. Thông tin bài thực hành

- **Sinh viên:** Nguyễn Thị Xuân Mai
- **MSSV:** 882020349
- **Lớp học phần:** 26C3INF50902701
- **Học phần:** Phát triển ứng dụng thương mại điện tử
- **GitHub cá nhân:** https://github.com/miunguyen1799-cell
- **Mã nguồn bài thực hành:** [JavaScript-Labs](./JavaScript-Labs/)
- **Portfolio (GitHub Pages):** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./JavaScript-Labs/index.html

## 2. Công cụ AI và phạm vi hỗ trợ

Trong quá trình xây dựng, chỉnh sửa và trình bày các bài thực hành, em sử dụng **ChatGPT (OpenAI)** để hỗ trợ:

- Đọc yêu cầu của các Lab, đối chiếu ảnh minh họa/mã mẫu với kết quả.
- Giải thích cách hoạt động của JavaScript, DOM, Events, jQuery và AJAX.
- Đề xuất, chỉnh sửa mã HTML, CSS và JavaScript theo từng Exercise.
- Hỗ trợ tổ chức thư mục, rà soát tài nguyên bị trùng và kiểm tra đường dẫn trên GitHub.
- Hỗ trợ thiết kế trang portfolio `JavaScript-Labs/index.html` và viết lại phần tổng kết cho dễ hiểu.

**Phạm vi:** AI là công cụ hỗ trợ. Nội dung và kết quả bài nộp cần được sinh viên đọc hiểu, chạy thử và chịu trách nhiệm kiểm tra lại.

## 3. Yêu cầu và cách thực hiện trang chủ `JavaScript-Labs/index.html`

### 3.1. Thông tin cá nhân

Trang chủ có họ tên, mã số sinh viên, lớp học phần, ảnh đại diện ở phần đầu trang (hero) và liên kết đến GitHub cá nhân. Ảnh avatar hiện được tham chiếu từ một URL bên ngoài; khả năng hiển thị phụ thuộc nguồn ảnh và kết nối mạng.

### 3.2. Giới thiệu bài thực hành

Phần giới thiệu nêu mục tiêu tìm hiểu JavaScript qua ba bước: kiến thức nền tảng; thao tác với DOM và sự kiện; sử dụng jQuery và AJAX. JavaScript giúp trang web xử lý dữ liệu và phản hồi thao tác của người dùng, phù hợp với các tình huống trong thương mại điện tử.

### 3.3. Danh sách và liên kết các Lab

Trang chủ có các nhóm bài và liên kết trực tiếp đến Exercise:

| Lab | Nội dung | Đường dẫn trong repository |
| --- | --- | --- |
| **Lab 08** | JavaScript 1: Language Foundations | [Mở Lab 08](./JavaScript-Labs/Lab08/exercise.html) |
| **Lab 09** | JavaScript 2: DOM and Events | [Mở Lab 09](./JavaScript-Labs/Lab09/index.html) |
| **Lab 10** | JavaScript 3: jQuery | [Mở Lab 10](./JavaScript-Labs/Lab10/index.html) |

Ngoài các liên kết Lab, trang portfolio còn có danh sách các Exercise để truy cập kết quả riêng.

### 3.4. Kiến thức và kỹ năng đã học

**Lab 08 – JavaScript 1: Language Foundations:** Em làm quen với cách viết và nhúng JavaScript trong HTML, sử dụng biến, dữ liệu, điều kiện, vòng lặp và hàm. Em thực hành với String, Date, Array, Object, tạo nội dung động và dùng Browser Console để xem kết quả.

**Lab 09 – JavaScript 2: DOM and Events:** Em hiểu cách tìm phần tử HTML, đọc và thay đổi nội dung, thuộc tính, kiểu hiển thị; tạo, thêm và xóa phần tử. Em thực hành sự kiện chuột, biểu mẫu, kiểm tra đầu vào và sử dụng DevTools/Breakpoint để tìm lỗi.

**Lab 10 – JavaScript 3: jQuery:** Em thực hành cách chọn phần tử bằng jQuery, xử lý sự kiện, thao tác DOM và tạo hiệu ứng như fade, slide, animate. Với bài GET Requests và jqXHR, em tìm hiểu cách gửi yêu cầu bất đồng bộ, duyệt JSON, hiển thị loading và xử lý thành công/lỗi bằng `.done()`, `.fail()`, `.always()`.

### 3.5. Tự đánh giá sau khi hoàn thành

Sau khi hoàn thành Lab 08, 09 và 10, em hiểu rõ hơn cách JavaScript giúp trang web phản hồi thao tác của người dùng. Lab 08 giúp em nắm cách viết hàm, xử lý mảng và đối tượng. Lab 09 giúp em thay đổi nội dung HTML và kiểm tra biểu mẫu bằng DOM, sự kiện. Em thấy Lab 10 hữu ích nhưng cũng khó hơn vì phải làm quen với jQuery, hiệu ứng và việc tải dữ liệu bất đồng bộ. Những kỹ thuật này có thể áp dụng để cập nhật giỏ hàng, kiểm tra thông tin đặt hàng, xem trước ảnh sản phẩm hoặc tải danh sách tỉnh, thành phố. Sau các bài thực hành, em cần luyện thêm cách đọc lỗi trong DevTools, tổ chức mã rõ ràng và kiểm tra website trên nhiều trình duyệt.

### 3.6. Yêu cầu giao diện

Trang `JavaScript-Labs/index.html` được trình bày như một **portfolio học tập cá nhân**, không phải trang chỉ liệt kê đường dẫn:

- **Bố cục:** Thanh điều hướng, phần giới thiệu sinh viên và avatar, phần giới thiệu quá trình học, danh sách các Lab/Exercise, kiến thức và kỹ năng, mô phỏng thương mại điện tử và tự đánh giá.
- **Thiết kế:** HTML/CSS với tông màu tím nhạt, thẻ nội dung, khoảng trắng và nút điều hướng rõ ràng.
- **Tương thích màn hình:** Sử dụng CSS Grid, Flexbox và media queries để điều chỉnh bố cục trên máy tính và điện thoại.
- **Tương tác bổ sung:** Có phần mô phỏng giỏ hàng bằng JavaScript, cho phép thêm sản phẩm, cập nhật tổng tiền và xóa giỏ.
- **Liên kết học tập:** Có các liên kết mở Lab 08, Lab 09 và Lab 10, cùng danh sách truy cập từng Exercise.
- **Mục đích:** Giới thiệu thông tin sinh viên, quá trình thực hành và những kỹ năng thu được từ ba Lab.

## 4. Ví dụ yêu cầu đã dùng với AI

Một số yêu cầu đã trao đổi, được diễn đạt ngắn gọn:

1. Tạo và tổ chức `index.html` làm trang giới thiệu và điều hướng ba Lab, mở được qua GitHub Pages.
2. Giữ nguyên logic JavaScript trong mã bài học, đồng thời giúp Exercise hiển thị kết quả giống ảnh mẫu của giảng viên.
3. Sửa lỗi tương tác (chuột, nút Animate) và kiểm tra đường dẫn hình ảnh, thư viện jQuery.
4. Thực hiện các bài tải JSON với GET, duyệt danh sách bằng `$.each()`, xử lý loading và jqXHR.
5. Tìm file có nội dung trùng nhau trong repository và chỉ loại bỏ bản sao thừa, không làm thay đổi ba Lab đã hoàn thiện.
6. Viết lại phần kiến thức, kỹ thuật thực hành và khả năng ứng dụng vào thương mại điện tử theo cách dễ hiểu hơn.
7. Hoàn thiện portfolio theo các tiêu chí của mục 3.1–3.6.

## 5. Kiểm tra kết quả và giới hạn

- Đã đối chiếu cấu trúc mã nguồn trang chủ và các liên kết Lab/Exercise trong repository.
- Các tệp JavaScript/HTML cần tiếp tục được mở và thử trực tiếp trên trình duyệt để xác nhận thao tác.
- Một số hình ảnh được liên kết từ nguồn bên ngoài, nên có thể không tải được nếu nguồn chặn truy cập từ website khác.
- Dữ liệu JSON dự phòng cho Lab 10 được đặt trong repository nhằm hỗ trợ GET trên GitHub Pages; đây không phải dữ liệu được xác nhận trực tiếp từ dịch vụ bên ngoài.
- Sinh viên cần tự rà soát nội dung, kiểm thử kết quả và bảo đảm giải thích được các đoạn mã đã sử dụng.

## 6. Những phần em có thể giải thích

- Cách HTML, CSS và JavaScript phối hợp để xây dựng một trang web có giao diện và tương tác.
- Cách sử dụng biến, hàm, mảng, đối tượng để xử lý và hiển thị dữ liệu.
- Cách DOM cho phép truy xuất và cập nhật phần tử; sự kiện giúp phản hồi thao tác người dùng.
- Cách jQuery rút gọn thao tác chọn phần tử, xử lý sự kiện và hiệu ứng.
- Sự khác nhau giữa yêu cầu GET, kết quả thành công, lỗi và bước dọn dẹp luôn chạy của jqXHR.
- Vai trò của responsive CSS và đường dẫn GitHub Pages trong việc trình bày, kiểm tra bài thực hành.
