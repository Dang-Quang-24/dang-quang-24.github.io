# Website học thuật cá nhân — Dang Quang Bui

Bộ mã nguồn website tĩnh dành cho giảng viên/nhà nghiên cứu. Website dùng HTML, CSS và JavaScript thuần, không cần cài phần mềm, không cần framework và có thể xuất bản miễn phí bằng GitHub Pages.

## A. Cách xuất bản bằng repository hiện tại

Tài khoản GitHub: `Dang-Quang-24`

Repository hiện tại: `dangquang`

Nếu giữ nguyên tên repository, sau khi bật Pages, địa chỉ website Project Site sẽ là:

`https://dang-quang-24.github.io/dangquang/`

Các bước:

1. Mở repository `https://github.com/Dang-Quang-24/dangquang`.
2. Chọn **Settings** → **Pages**.
3. Trong **Build and deployment**, chọn **Deploy from a branch**.
4. Chọn Branch **main** và Folder **/(root)**, sau đó nhấn **Save**.
5. Chờ GitHub Actions hoàn tất việc xuất bản. Lần đầu có thể mất vài phút.
6. Mở `https://dang-quang-24.github.io/dangquang/`.

## B. Cách xuất bản với địa chỉ ngắn ở trang chủ (khuyến nghị)

Nếu muốn website ở `https://dang-quang-24.github.io/` (không có `/dangquang/`):

1. Sao lưu nội dung repository hiện tại nếu cần.
2. Trong repository, vào **Settings** → **General**.
3. Ở phần **Repository name**, đổi tên thành chính xác `dang-quang-24.github.io` rồi nhấn **Rename**.
4. Vào **Settings** → **Pages**.
5. Chọn **Deploy from a branch** → Branch **main** → Folder **/(root)** → **Save**.
6. Mở `https://dang-quang-24.github.io/` sau khi workflow xuất bản thành công.

## C. Đưa website vào GitHub bằng giao diện web

1. Giải nén file ZIP.
2. Mở repository GitHub của bạn, bảo đảm đang ở nhánh **main**.
3. Chọn **Add file** → **Upload files**.
4. Mở thư mục vừa giải nén trên máy tính; kéo toàn bộ NỘI DUNG bên trong thư mục đó vào vùng upload GitHub. Không tải riêng cả thư mục bao ngoài lên.
5. Chờ upload xong, kéo xuống cuối trang, nhập ghi chú như `Add academic homepage`.
6. Chọn **Commit changes**.
7. Nếu GitHub hỏi có ghi đè `index.html` hiện tại hay không, chọn ghi đè để dùng giao diện mới.

Sau khi upload, ở trang đầu repository phải nhìn thấy `index.html`, thư mục `assets` và `.nojekyll` ngay tại cấp cao nhất.

## D. Cá nhân hoá website

Mở `index.html` trên GitHub, nhấn biểu tượng bút chì để sửa. Tìm các nội dung trong dấu ngoặc vuông `[...]` và thay bằng thông tin thật của bạn:

- Chức danh, trường/viện, khoa/bộ môn.
- Giới thiệu cá nhân và lĩnh vực nghiên cứu.
- Bài báo/công bố: tiêu đề, tác giả, tạp chí/hội nghị, năm, DOI hoặc liên kết bài báo.
- Môn học, bài giảng, hướng dẫn sinh viên.
- Hội thảo, giải thưởng và hoạt động chuyên môn.
- Email và liên kết Google Scholar, ORCID, LinkedIn, GitHub.

Không giữ lại các nội dung mẫu trong ngoặc vuông khi website chính thức được công bố.

### Thay ảnh đại diện

1. Chuẩn bị ảnh chân dung JPG/PNG, đặt tên `profile.jpg`.
2. Tải ảnh lên thư mục `assets/images/` trong repository.
3. Trong `index.html`, tìm `assets/images/profile-placeholder.svg` và đổi thành `assets/images/profile.jpg`.

### Thêm CV PDF

1. Đặt CV PDF tên `cv.pdf` và tải vào thư mục `assets/`.
2. Có thể đổi nút `Request my CV` trong `index.html` thành liên kết `assets/cv.pdf`.

## E. Nếu website vẫn báo 404

- Kiểm tra địa chỉ URL: nếu repository tên `dangquang`, URL là `https://dang-quang-24.github.io/dangquang/`; nếu repository tên `dang-quang-24.github.io`, URL là `https://dang-quang-24.github.io/`.
- Trong repository, `index.html` phải nằm ở thư mục gốc, cùng cấp với thư mục `assets`.
- Trong Settings → Pages, phải chọn đúng branch `main` và folder `/(root)`.
- Mở tab **Actions** và kiểm tra workflow Pages có dấu tích xanh hay không. Nếu có lỗi màu đỏ, mở workflow để xem bước nào lỗi.
- Sau khi cập nhật, đợi vài phút rồi tải lại trang bằng Ctrl+F5 (Windows) hoặc Cmd+Shift+R (Mac).

## Cấu trúc tệp

```text
.
├── index.html
├── .nojekyll
├── README-VI.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── favicon.svg
        └── profile-placeholder.svg
```
