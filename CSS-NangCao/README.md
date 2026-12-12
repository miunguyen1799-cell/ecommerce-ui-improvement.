# LAB 07 – CSS Nâng cao (Advanced CSS)

## 1. Thông tin sinh viên

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Nguyễn Thị Xuân Mai |
| MSSV | 882020349 |
| Lớp học phần | 26C3INF50902701 |
| Học phần | Phát triển ứng dụng TMĐT |
| Giảng viên | TS. Nguyễn Mạnh Tuấn |

**Repository:** [ecommerce-ui-improvement.](https://github.com/miunguyen1799-cell/ecommerce-ui-improvement.)

**GitHub Pages:**
- [Trang chủ CSS Nâng cao](https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/)
- [Danh sách Exercise Lab 07](https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/index.html)

## 2. Mục tiêu thực hiện Lab 07

Trong Lab 07, em thực hành các kỹ thuật CSS nâng cao để xây dựng bố cục website, sắp xếp và định vị phần tử, thiết kế giao diện responsive cho nhiều kích thước màn hình và bổ sung hiệu ứng tương tác. Em tìm hiểu cách sử dụng Position, Float, Media Queries, Viewport, Transform, Transition, Filter, Animation và hệ thống lưới Bootstrap; từ đó vận dụng vào thiết kế website thương mại điện tử như danh mục sản phẩm, trang chi tiết sản phẩm, menu điều hướng và banner.

## 3. Cấu trúc thư mục

```text
CSS-NangCao/
├── README.md                  # Thông tin và hướng dẫn Lab 07
├── index.html                 # Trang chủ CSS Nâng cao
├── style.css                  # CSS trang chủ
└── Lab07/
    ├── index.html             # Trang danh sách 19 Exercise
    ├── exercises/
    │   ├── exercise01.html
    │   ├── exercise02.html
    │   ├── ...
    │   └── exercise19.html
    ├── css/
    │   ├── common.css         # Tệp dùng chung khi cần
    │   ├── exercise01.css
    │   ├── ...
    │   ├── exercise12-desktop.css
    │   ├── exercise12-mobile.css
    │   ├── exercise13.css
    │   ├── ...
    │   ├── exercise19.css
    │   ├── desktop.css
    │   └── mobile.css
    ├── images/
    │   ├── tiny/              # Ảnh kích thước nhỏ
    │   ├── travel/            # Ảnh du lịch
    │   └── ...                # Các ảnh minh họa khác
    └── teacher-source/        # File HTML/CSS gốc để tham khảo
```

**Lưu ý:** Một số Exercise kế thừa cấu trúc hoặc CSS từ bài trước. Riêng Exercise 7.12 có hai tệp CSS cho desktop và mobile. Exercise 7.19 sử dụng Bootstrap 3.4.1 qua CDN.

## 4. Nội dung các nhóm Exercise

| Nhóm | Nội dung thực hành |
|---|---|
| **7.1–7.4** | Luồng tài liệu (Document Flow), định vị Relative/Absolute và xếp lớp với Z-index. |
| **7.5–7.9** | Float, bố trí phần tử trong container, Clear và Positioning. |
| **7.10–7.11** | Thiết kế giao diện hai cột và ba cột. |
| **7.12–7.13** | Media Queries, Responsive Design, Viewport và menu phù hợp thiết bị. |
| **7.14–7.18** | Transform, Transition, Filter, Animation và hiệu ứng hover. |
| **7.19** | Bootstrap: hệ lưới 12 cột, Navbar, Panel, Jumbotron và Nested Columns. |

## 5. Đường dẫn truy cập

- **Trang chủ Lab 07:** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/index.html
- **Exercise 7.1:** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/exercises/exercise01.html
- **Exercise 7.12:** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/exercises/exercise12.html
- **Exercise 7.13:** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/exercises/exercise13.html
- **Exercise 7.18:** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/exercises/exercise18.html
- **Exercise 7.19:** https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/exercises/exercise19.html

Các bài khác dùng cùng cấu trúc đường dẫn: `.../Lab07/exercises/exerciseNN.html` (từ `01` đến `19`).

## 6. Hướng dẫn kiểm tra các bài thực hành

1. Truy cập **[danh sách 19 Exercise](https://miunguyen1799-cell.github.io/ecommerce-ui-improvement./CSS-NangCao/Lab07/index.html)**.
2. Chọn thẻ Exercise cần kiểm tra để mở trang HTML tương ứng.
3. Kiểm tra các bài **7.12–7.13** bằng cách thay đổi chiều rộng trình duyệt hoặc bật chế độ thiết bị trong DevTools (`F12` → `Ctrl + Shift + M`).
4. Với các bài **7.15–7.17**, đưa chuột lên nút hoặc hình ảnh để xem hiệu ứng hover và bộ lọc.
5. Với bài **7.18**, tải lại trang để quan sát animation; hiệu ứng chạy theo số lần lặp được thiết lập.
6. Với bài **7.19**, thu nhỏ trình duyệt để xem bố cục Bootstrap tự động sắp xếp lại các cột.
7. Để xem mã nguồn, mở thư mục [`Lab07/exercises/`](https://github.com/miunguyen1799-cell/ecommerce-ui-improvement./tree/main/CSS-NangCao/Lab07/exercises) (HTML) và [`Lab07/css/`](https://github.com/miunguyen1799-cell/ecommerce-ui-improvement./tree/main/CSS-NangCao/Lab07/css) (CSS).

> Nếu GitHub Pages đang cập nhật, có thể cần tải lại trang bằng `Ctrl + Shift + R` sau khi quá trình triển khai hoàn tất.
