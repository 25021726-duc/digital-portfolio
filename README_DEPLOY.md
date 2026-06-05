# README_DEPLOY.md

## Cách mở website

Mở file sau bằng trình duyệt:

```txt
output-site/index.html
```

Các trang chính:

- `output-site/index.html`: Trang Giới thiệu
- `output-site/projects.html`: Trang Dự án
- `output-site/reflection.html`: Trang Tổng kết

## Trạng thái asset hiện tại

Website đã có sẵn:

- 17 ảnh minh chứng render từ PDF trong `output-site/assets/images/evidence/`
- 6 PDF đầy đủ trong `output-site/assets/documents/`
- Các nút "Xem PDF đầy đủ" trên `projects.html` trỏ tới PDF nội bộ trong `assets/documents/`

## Cách render ảnh minh chứng từ PDF

Chỉ cần chạy lại các lệnh sau nếu muốn render lại ảnh từ PDF gốc:

```powershell
py -m pip install pymupdf
py tools/render_evidence.py
```

Script sẽ:

- đọc `EVIDENCE_SELECTION.md`
- tự tìm PDF trong `Bài_1` đến `Bài_6`
- hỗ trợ cả thư mục `san-pham/` và `san_pham/`
- render ảnh vào `output-site/assets/images/evidence/bai-1` đến `bai-6`
- đặt tên ảnh theo dạng `bai-1-page-5.png`
- copy PDF đầy đủ vào `output-site/assets/documents/`
- không sửa hoặc xóa file gốc

Sau khi chạy script, mở lại:

```txt
output-site/index.html
```

## PDF đầy đủ

Các PDF đã được copy vào:

```txt
output-site/assets/documents/bai-1.pdf
output-site/assets/documents/bai-2.pdf
output-site/assets/documents/bai-3.pdf
output-site/assets/documents/bai-4.pdf
output-site/assets/documents/bai-5.pdf
output-site/assets/documents/bai-6.pdf
```

## Cách nộp/deploy website

Nếu nộp dạng folder hoặc file nén, nộp toàn bộ thư mục `output-site/` để giữ đủ HTML, CSS, JS, ảnh minh chứng và PDF.

Nếu cần nộp URL, có thể upload toàn bộ `output-site/` lên một dịch vụ static hosting như GitHub Pages, Netlify hoặc Vercel, rồi nộp đường dẫn tới `index.html`/trang chủ.
