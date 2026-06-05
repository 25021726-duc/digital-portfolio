# FINAL_CHECKLIST.md

Checklist audit cuối cho website Digital Portfolio trong `output-site/`.

## Kết quả đạt được

- Đã có đủ 3 trang chính:
  - `index.html`: Trang Giới thiệu
  - `projects.html`: Trang Dự án
  - `reflection.html`: Trang Tổng kết
- `projects.html` đã có đủ 6 bài:
  - Bài 1: Quản lý tệp và thư mục
  - Bài 2: Tìm kiếm và đánh giá thông tin
  - Bài 3: Viết Prompt hiệu quả
  - Bài 4: Hợp tác trực tuyến
  - Bài 5: Sáng tạo nội dung với AI
  - Bài 6: AI có trách nhiệm
- Mỗi bài đã có đủ:
  - mục tiêu bài tập
  - quá trình thực hiện
  - sản phẩm cuối cùng
  - ảnh minh chứng render từ PDF
  - kỹ năng đã học
  - nút "Xem PDF đầy đủ"
- Đã render đủ 17 ảnh PNG từ PDF:
  - Bài 1: 3 ảnh
  - Bài 2: 3 ảnh
  - Bài 3: 3 ảnh
  - Bài 4: 2 ảnh
  - Bài 5: 3 ảnh
  - Bài 6: 3 ảnh
- Ảnh minh chứng nằm trong `output-site/assets/images/evidence/`.
- Đã copy đủ 6 PDF vào `output-site/assets/documents/`.
- Các nút "Xem PDF đầy đủ" trỏ tới PDF nội bộ trong `assets/documents/`.
- Navigation giữa `index.html`, `projects.html` và `reflection.html` hoạt động ở mức kiểm tra đường dẫn file.
- Không phát hiện mẫu placeholder, ghi chú việc cần làm hoặc nội dung fallback cũ.
- Nội dung website được đối chiếu với `personal-info.md`, `notes.md` của 6 bài và yêu cầu trong `Portfolio.pdf`; không phát hiện nội dung sản phẩm hoặc minh chứng bị bịa.
- Responsive cơ bản đã có:
  - breakpoint `max-width: 980px`
  - breakpoint `max-width: 640px`
  - menu mobile dùng nút toggle trong `assets/js/main.js`
  - grid bài tập, timeline và ảnh minh chứng chuyển cột theo màn hình nhỏ
- Phần minh bạch AI đã được cập nhật: ảnh được render từ PDF thật, không tạo ảnh giả.

## Còn thiếu hoặc có thể bổ sung

- Không còn thiếu dữ liệu bắt buộc để nộp website theo yêu cầu chính.
- Có thể bổ sung thêm nếu muốn portfolio cá nhân hơn:
  - ảnh đại diện thật
  - email
  - GitHub
  - link mạng xã hội học tập
  - URL website sau khi deploy

## Cách mở website

Mở file sau bằng trình duyệt:

```txt
output-site/index.html
```

Các trang chính:

```txt
output-site/index.html
output-site/projects.html
output-site/reflection.html
```

## Cách nộp/deploy website

Nếu nộp dạng file/folder:

1. Nộp hoặc nén toàn bộ thư mục `output-site/`.
2. Không chỉ nộp riêng file HTML, vì website cần kèm `assets/css/`, `assets/js/`, `assets/images/` và `assets/documents/`.

Nếu nộp bằng URL:

1. Upload toàn bộ thư mục `output-site/` lên dịch vụ static hosting như GitHub Pages, Netlify hoặc Vercel.
2. Kiểm tra trang chủ mở được từ URL public.
3. Nộp URL trang chủ của portfolio.

## Lệnh kiểm tra đã chạy

Đã kiểm tra tự động:

- tồn tại đủ 3 file HTML chính
- tồn tại đủ 6 section bài tập trong `projects.html`
- mỗi bài có đủ mục tiêu, quá trình, sản phẩm, kỹ năng, ảnh và PDF
- tồn tại 17 ảnh PNG
- tồn tại 6 PDF
- tất cả `href`/`src` nội bộ trong 3 trang HTML trỏ tới file có thật
- CSS có breakpoint responsive cơ bản
