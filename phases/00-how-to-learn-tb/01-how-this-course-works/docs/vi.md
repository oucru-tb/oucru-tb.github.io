# Cách sử dụng kho tài liệu

> Đọc, thử, tự kiểm tra: mỗi bài yêu cầu bạn làm điều gì đó, không chỉ đọc.

**Giai đoạn:** 00 Cách đọc về bệnh lao
**Loại bài:** Kiến thức
**Thời gian:** ~20 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Chuyên gia tin sinh học, nhà vi sinh và bác sĩ lâm sàng bắt đầu từ những điểm rất khác nhau. Một tài liệu viết chung cho cả ba nhóm thường quá sơ lược với nhóm này và quá khó với nhóm kia. Tài liệu này có phần lõi chung cho mọi người, sau đó là lộ trình riêng, với các bài ngắn và phần tự kiểm tra tương tác giúp người đọc đánh giá mức độ tiếp thu.

## Khái niệm

**Cấu trúc.** 15 giai đoạn, 177 bài. Mọi người đọc Giai đoạn 00 đến 03, sau đó theo một lộ trình. Chọn lộ trình ở trang [Lộ trình](#/tracks).

**Loại bài.**

| Loại | Bạn làm gì |
| --- | --- |
| Kiến thức | Đọc khái niệm và tự kiểm tra |
| Xét nghiệm | Diễn giải kết quả xét nghiệm thật |
| Hệ gen | Diễn giải báo cáo hệ gen, không cần lập trình |
| Ca bệnh | Xử trí một người bệnh từng bước |

**Mọi bài đều có cùng các phần**: Đặt vấn đề, Khái niệm, Trong thực tế, Ý chính, Tự kiểm tra, Thuật ngữ chính và Đọc thêm. Thuật ngữ chính tự động trở thành thẻ ghi nhớ.

**Nhãn trạng thái.** Nhãn "AI soạn, chưa duyệt" nghĩa là bài do AI soạn và chưa được người có chuyên môn duyệt. Cần đọc các bài này một cách thận trọng và góp ý nếu phát hiện sai sót. Bài có nhãn "Đã duyệt" ghi rõ người duyệt và ngày duyệt ngay dưới tên bài.

## Trong thực tế

Hãy thử từng thành phần tương tác dưới đây. Chúng xuất hiện xuyên suốt kho tài liệu.

```quiz
[{"q": "Đây là một câu hỏi trắc nghiệm. Mỗi bài có những phiên bản ngôn ngữ nào?", "options": ["Bản tiếng Anh là chính", "Tiếng Anh và tiếng Việt", "Chỉ có bản tiếng Việt"], "answer": 1, "explain": "Chuyển ngôn ngữ bằng nút EN / VI ở góc trên bên phải."}]
```

```order
{"prompt": "Sắp xếp các phần của một bài đọc.", "items": ["Vấn đề", "Khái niệm", "Trong thực tế", "Ý chính", "Tự kiểm tra"]}
```

```match
{"prompt": "Ghép mỗi loại bài với việc bạn làm.", "pairs": [["Kiến thức", "Đọc và tự kiểm tra"], ["Xét nghiệm", "Diễn giải kết quả xét nghiệm"], ["Hệ gen", "Diễn giải báo cáo hệ gen"], ["Ca bệnh", "Xử trí người bệnh từng bước"]]}
```

```case
{"title": "Một tình huống nhỏ", "start": "s1", "steps": {
 "s1": {"text": "Trong ca bệnh, bạn chọn bước tiếp theo. Lựa chọn sai sẽ hiện phản hồi và cho bạn thử lại. Bạn sẽ làm gì đầu tiên trong tài liệu này?", "choices": [
  {"label": "Nhảy thẳng đến các giai đoạn lâm sàng", "feedback": "Các giai đoạn lâm sàng cần kiến thức phần lõi. Hãy bắt đầu với Giai đoạn 00 đến 03.", "correct": false},
  {"label": "Chọn lộ trình và bắt đầu Giai đoạn 01", "next": "s2"}]},
 "s2": {"text": "Tốt. Đánh dấu hoàn thành sau mỗi bài; tiến độ được lưu trong trình duyệt này.", "end": "Sẵn sàng bắt đầu."}}}
```

```flashcards
[{"front": "Thẻ ghi nhớ", "back": "Nhấn vào thẻ để lật. Dùng mũi tên để chuyển thẻ."}, {"front": "Tiến độ", "back": "Chỉ lưu trong trình duyệt của bạn, trên thiết bị này."}]
```

## Ý chính

- Phần lõi chung (00 đến 03), sau đó là lộ trình theo công việc.
- Bốn loại bài: Kiến thức, Xét nghiệm, Hệ gen, Ca bệnh.
- Dùng các phần kiểm tra tương tác; đánh dấu hoàn thành để theo dõi tiến độ.
- Bản nháp chưa được duyệt: đọc phản biện và báo lỗi.
- Kho tài liệu mang tính giáo dục, không thay thế hướng dẫn hay đánh giá lâm sàng.

## Tự kiểm tra

```reveal
[{"q": "Tiến độ của bạn được lưu ở đâu?", "a": "Trong bộ nhớ cục bộ của trình duyệt trên thiết bị này. Xóa dữ liệu trình duyệt sẽ đặt lại tiến độ."}]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Lộ trình | Một kho tài liệu riêng | Thứ tự giai đoạn khuyến nghị cho vai trò của bạn, bên cạnh phần lõi chung |
| AI soạn, chưa duyệt | Bài chưa hoàn chỉnh | Bài đã viết đầy đủ bằng AI, đang chờ người có chuyên môn duyệt |

## Đọc thêm

- [Thuật ngữ](#/glossary): thuật ngữ và những hiểu lầm thường gặp.
