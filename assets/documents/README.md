# PDF documents

Thư mục này chứa bản copy PDF đầy đủ để website có thể chạy độc lập bên trong `output-site/`.

Các nút "Xem PDF đầy đủ" trên `projects.html` trỏ tới:

- `assets/documents/bai-1.pdf`
- `assets/documents/bai-2.pdf`
- `assets/documents/bai-3.pdf`
- `assets/documents/bai-4.pdf`
- `assets/documents/bai-5.pdf`
- `assets/documents/bai-6.pdf`

Khi chạy:

```powershell
py tools/render_evidence.py
```

script sẽ copy lại PDF từ `Bài_1` đến `Bài_6` vào thư mục này với cùng quy tắc đặt tên.

Không sửa hoặc xóa file PDF gốc.
