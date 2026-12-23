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
4. **Ý chính**: 3 đến 6 ý chính.
5. **Tự kiểm tra**: khối `reveal` với câu hỏi và đáp án ẩn.
6. **Thuật ngữ chính**: bảng `Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng`. Trang web tự tạo thẻ ghi nhớ.
7. **Đọc thêm**: 2 đến 5 nguồn, ưu tiên tài liệu WHO.

## Khối tương tác

Dùng khối mã có tên `quiz`, `reveal`, `flashcards`, `order`, `match`, `case` hoặc `calc`, nội dung JSON như trong [bản tiếng Anh](LESSON_TEMPLATE.md#interactive-blocks). Văn bản bên trong viết bằng ngôn ngữ của tệp.

## Quy tắc

- Tài liệu tổng hợp kiến thức: không có bài tập lập trình.
- Bài lâm sàng ghi rõ phiên bản hướng dẫn và không đưa liều thuốc nếu không có nguồn.
- Ca bệnh là giả định hoặc từ ca đã công bố có giấy phép mở. Không dùng hồ sơ thật.
- Chạy `python scripts/build_site.py` sau khi chỉnh sửa để cập nhật trang web.

## Quy tắc thuật ngữ cho phần tiếng Việt

Bản tiếng Việt viết **tiếng Việt trước**. Chỉ thêm tiếng Anh trong ngoặc khi thuật ngữ khó hoặc người học sẽ gặp lại nó trong y văn tiếng Anh.

- Thuật ngữ quen thuộc chỉ viết tiếng Việt: `đột biến`, `nuôi cấy`, `độ nhạy`, `độ đặc hiệu`, `kháng sinh đồ`, `đại thực bào`, `lao màng não`.
- Thuật ngữ khó, lần đầu xuất hiện trong bài: `lao đa kháng (MDR-TB)`, `u hạt (granuloma)`, `miễn dịch huấn luyện (trained immunity)`, `thử nghiệm không thua kém (non-inferiority trial)`. Các lần sau chỉ viết tiếng Việt.
- Nếu chưa có thuật ngữ tiếng Việt được chấp nhận, viết tiếng Anh, ví dụ `phagosome`, `cytokine`.
- Tên thuốc, tên phác đồ và tên tổ chức giữ nguyên: rifampicin, BPaLM, WHO.
- Ưu tiên thuật ngữ đã có trong hướng dẫn của Bộ Y tế, Chương trình Chống lao quốc gia hoặc giáo trình đại học y.
- Câu hỏi trắc nghiệm theo cùng quy tắc.

## Hình minh họa

Không tự vẽ sơ đồ. Hãy dùng hình đã công bố: chỉ lấy từ bài báo truy cập mở có giấy phép CC BY hoặc CC BY-NC, lưu file vào `site/media/`, rồi hiển thị bằng khối `media` có tiêu đề hình, phần ghi chú theo ngôn ngữ của bài, dòng `credit` (tác giả, tạp chí, năm, số hình, giấy phép, và ghi "cropped" nếu có cắt) và `href` trỏ tới bài báo. Hình từ tạp chí không truy cập mở chỉ được dẫn link, tuyệt đối không sao chép vào tài liệu tổng hợp.
