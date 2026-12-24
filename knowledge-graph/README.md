# Đồ thị kiến thức

Một đồ thị chung cho phase 01 đến 14. Mỗi khái niệm chỉ có một nút, dù xuất hiện
ở nhiều phase. Trang web lọc theo phase dựa vào mã bài đọc của từng quan hệ.

## Các tệp

| Tệp | Nội dung |
| --- | --- |
| `nodes.json` | Chủ đề và màu, loại nút, loại quan hệ, danh sách nút dùng chung |
| `phase-01.json` đến `phase-14.json` | Quan hệ, mỗi dòng một quan hệ |
| `refs.json` | Tài liệu tham khảo |
| `bien-ban-do-thi-chung.md` | Cách làm, giới hạn, các điểm cần duyệt và câu trích của quan hệ mới |
| `bien-ban-phase-03.md`, `bien-ban-doi-chieu-phase-05.md` | Biên bản của hai phase làm trước |
| `../scripts/build_graph.py` | Kiểm tra dữ liệu, tính vị trí chấm, ghi `site/assets/graph-data.js` |

## Một quan hệ

| Trường | Ý nghĩa |
| --- | --- |
| `source`, `rel`, `target` | Mã nút đầu, loại quan hệ, mã nút cuối |
| `lessons` | Mã các bài đọc nói đến ý này |
| `note`, `evidence` | Nội dung quan hệ; bằng chứng đến từ đâu |
| `taken_from` | `bai-bao`: trích từ bài báo; `bai-doc`: trích từ bài đọc rồi đối chiếu |
| `cites` | Khóa tài liệu trong `refs.json` |
| `check` | Câu trích nguyên văn, tài liệu chứa câu đó, lấy từ toàn văn hay tóm tắt |
| `checked_against_source`, `checked_by` | Đã đối chiếu với bài báo chưa, do ai làm |
| `more` | Các nguồn khác cho cùng quan hệ |
| `see_also` | Quan hệ trái chiều giữa cùng hai nút |
| `second_read: false` | Chưa được đọc lại lần hai |
| `term_check: true` | Có thuật ngữ cần người duyệt xác nhận |

## Sửa hoặc thêm quan hệ

1. Tìm nút trong `nodes.json` trước. Chỉ thêm nút khi chưa có khái niệm đó.
2. Thêm quan hệ vào tệp của phase tương ứng, kèm câu trích trong `check`.
3. Chạy `python scripts/build_graph.py` từ thư mục gốc của repo. Lệnh dừng và báo
   rõ chỗ sai nếu có mã trùng, nút lạ, nút không có quan hệ hoặc thiếu tài liệu.
4. Mở mục Đồ thị trên trang web để xem lại.

Người duyệt xác nhận một quan hệ thì sửa `checked_against_source` và `checked_by`.

## Những điểm cần ghi nhớ

- Dữ liệu do mô hình trích và chưa có người chuyên môn duyệt.
- Không đưa toàn văn bài báo có bản quyền vào repo.
