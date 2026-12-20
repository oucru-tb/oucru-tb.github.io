# Mẫu bài học

[English](LESSON_TEMPLATE.md)

Sao chép một thư mục bài học và điền nội dung. Mỗi bài phải có **cả tiếng Anh và tiếng Việt**.

## Thư mục

| Đường dẫn | Nội dung |
| --- | --- |
| `docs/en.md` | Bài học bằng tiếng Anh |
| `docs/vi.md` | Bài học bằng tiếng Việt (bắt buộc) |
| `cases/` | Ca bệnh, ca xét nghiệm hoặc báo cáo hệ gen dài kèm đáp án mẫu |
| `quiz.json` | 3 đến 6 câu hỏi: 1 `pre`, 1 đến 4 `check`, 1 `post`, mỗi câu có tiếng Anh và tiếng Việt |
| `takeaways/` | Tóm tắt một trang, bảng kiểm hoặc công cụ ra quyết định |

## Phần đầu bài

```markdown
# Tên bài

> Một câu ý chính dễ nhớ

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Kiến thức | Xét nghiệm | Hệ gen | Ca bệnh
**Bài cần học trước:** 02-01
**Thời gian:** ~60 phút
**Phiên bản hướng dẫn:** Hướng dẫn hợp nhất của WHO, Mô-đun 4, 2025 (chỉ bài lâm sàng)
**Trạng thái:** Đang lên kế hoạch | Bản nháp | Đã duyệt
**Người duyệt:** tên, sau khi duyệt
```

## Các phần theo thứ tự

1. **Vấn đề**: một tình huống cụ thể, nơi thiếu kiến thức này gây hại.
2. **Khái niệm**: cơ chế, kèm sơ đồ hoặc bảng.
3. **Trong thực tế**: phòng xét nghiệm, lâm sàng hay hướng dẫn của WHO xử lý thế nào.
4. **Điều cần mang theo**: 3 đến 6 ý chính.
5. **Tự kiểm tra**: khối `reveal` với câu hỏi và đáp án ẩn.
6. **Thuật ngữ chính**: bảng `Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng`. Trang web tự tạo thẻ ghi nhớ.
7. **Đọc thêm**: 2 đến 5 nguồn, ưu tiên tài liệu WHO.

## Khối tương tác

Dùng khối mã có tên `quiz`, `reveal`, `flashcards`, `order`, `match`, `case` hoặc `calc`, nội dung JSON như trong [bản tiếng Anh](LESSON_TEMPLATE.md#interactive-blocks). Văn bản bên trong viết bằng ngôn ngữ của tệp.

## Quy tắc

- Khóa học kiến thức: không có bài tập lập trình.
- Bài lâm sàng ghi rõ phiên bản hướng dẫn và không đưa liều thuốc nếu không có nguồn.
- Ca bệnh là giả định hoặc từ ca đã công bố có giấy phép mở. Không dùng hồ sơ thật.
- Chạy `python scripts/build_site.py` sau khi chỉnh sửa để cập nhật trang web.

## Quy tắc thuật ngữ cho phần tiếng Việt

Trong bản tiếng Việt, các thuật ngữ khoa học quan trọng luôn giữ bằng **tiếng Anh**, kèm thuật ngữ tiếng Việt trong ngoặc nếu có.

- Lần đầu xuất hiện trong bài: `granuloma (u hạt)`, `alveolar macrophage (đại thực bào phế nang)`, `sensitivity (độ nhạy)`.
- Các lần sau: chỉ dùng tiếng Anh, ví dụ `granuloma`.
- Nếu chưa có thuật ngữ tiếng Việt được chấp nhận, chỉ viết tiếng Anh, ví dụ `phagosome`, `cytokine`.
- Từ viết tắt giữ nguyên: IGRA, MDR-TB, WGS.
- Từ thông dụng giữ tiếng Việt (bệnh lao, phổi, người bệnh).
- Câu hỏi trắc nghiệm theo cùng quy tắc, để người học gặp thuật ngữ tiếng Anh ngay cả trước khi đọc bài.

## Hình minh họa

Không tự vẽ sơ đồ. Hãy dùng hình đã công bố: chỉ lấy từ bài báo truy cập mở có giấy phép CC BY hoặc CC BY-NC, lưu file vào `site/media/`, rồi hiển thị bằng khối `media` có tiêu đề hình, phần ghi chú theo ngôn ngữ của bài, dòng `credit` (tác giả, tạp chí, năm, số hình, giấy phép, và ghi "cropped" nếu có cắt) và `href` trỏ tới bài báo. Hình từ tạp chí không truy cập mở chỉ được dẫn link, tuyệt đối không sao chép vào khóa học.
