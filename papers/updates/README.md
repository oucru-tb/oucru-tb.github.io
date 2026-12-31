# Cập nhật từ bài báo mới

Mỗi tệp `NĂM-THÁNG-NGÀY.md` trong thư mục này là một đợt cập nhật. Mỗi mục hiện ở cuối bài đọc tương ứng, trong phần "Cập nhật từ bài báo mới". Nội dung chính của bài đọc không thay đổi.

Mẫu của một mục:

```
## 43256358 | 11-15, 12-03
vi: Tóm tắt bằng tiếng Việt, viết trên một dòng.
en: Summary in English, on one line.
```

- Số đầu tiên là PMID, phải có trong `papers/archive.jsonl`. Sau dấu `|` là mã các bài đọc.
- Không muốn dùng mục nào thì xóa cả mục đó. Có thể sửa câu chữ tùy ý.
- Bài báo có trong tệp này được tự động gắn nhãn "Đã gộp" ở trang Bài báo mới, không cần ghi thêm vào `papers/merged.txt`.
- Viết sai mẫu thì trang web giữ nguyên bản cũ, và GitHub báo dòng cần sửa ở mục Actions.
- Bản tóm tắt do Claude soạn, chỉ dựa trên tóm tắt (abstract) của bài báo.
