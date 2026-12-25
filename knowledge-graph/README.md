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
| `../scripts/build_who_catalogue.py` | Chuyển danh mục đột biến của WHO thành `site/assets/who-cat-data.js` |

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
| `second_read`, `second_read_by` | Đã được đọc lại lần hai chưa, do ai làm |
| `human_check` | Người duyệt cần xem lại nút đầu hoặc nút cuối của quan hệ; nội dung ghi rõ lý do |
| `term_check: true` | Có thuật ngữ cần người duyệt xác nhận |

## Sửa hoặc thêm quan hệ

1. Tìm nút trong `nodes.json` trước. Chỉ thêm nút khi chưa có khái niệm đó.
2. Thêm quan hệ vào tệp của phase tương ứng, kèm câu trích trong `check`.
3. Chạy `python scripts/build_graph.py` từ thư mục gốc của repo. Lệnh dừng và báo
   rõ chỗ sai nếu có mã trùng, nút lạ, nút không có quan hệ hoặc thiếu tài liệu.
4. Mở mục Đồ thị trên trang web để xem lại.

Người duyệt xác nhận một quan hệ thì sửa `checked_against_source` và `checked_by`.

## Danh mục đột biến của WHO

Mục Đột biến trên trang web (`site/assets/who-cat.js`) tra cứu danh mục đột biến
của WHO, ấn bản 3, năm 2026, Web Annex C (Simplified Graded Mutation List).

- Tải tệp Excel của Web Annex C tại <https://iris.who.int/handle/10665/387952>.
- Chạy `python scripts/build_who_catalogue.py duong-dan/annexC.xlsx`, lệnh này ghi
  `site/assets/who-cat-data.js`. Cần thư viện `openpyxl`.
- Tệp sinh ra chỉ giữ đột biến nhóm 1, nhóm 2 và nhóm 5 theo cột
  `FINAL CONFIDENCE GRADING`. Nhóm 3 và nhóm 4 bị bỏ để trang không nặng.
- Dữ liệu giữ nguyên như WHO công bố, không sửa cách xếp nhóm.
- Giấy phép: CC BY-NC-SA 3.0 IGO. Chỉ dùng cho mục đích phi thương mại, phải ghi
  nguồn và giữ nguyên giấy phép khi chia sẻ lại. Tệp Excel gốc không đưa vào repo.

## Những điểm cần ghi nhớ

- Dữ liệu do mô hình trích và chưa có người chuyên môn duyệt.
- Không đưa toàn văn bài báo có bản quyền vào repo.
