# Phác đồ sáu tháng cho lao nhạy thuốc

> Điều trị thành công nhất trong bệnh nhiễm trùng, và điểm yếu duy nhất của nó.

**Giai đoạn:** 11 Điều trị và chăm sóc
**Loại bài:** Kiến thức
**Bài cần học trước:** 11-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Phác đồ sáu tháng là điều trị thành công nhất trong lĩnh vực bệnh nhiễm trùng. Nó chữa khỏi đại đa số lao nhạy thuốc, chi phí thấp, và được dùng ở khắp nơi.

Nó cũng có một điểm yếu chẳng liên quan gì tới thuốc: **sáu tháng là khoảng thời gian rất dài để uống bốn viên mỗi ngày khi mà sau ba tuần bạn đã thấy khỏe.**

## Khái niệm

### Cấu trúc

Phác đồ chuẩn cho lao phổi nhạy thuốc có hai giai đoạn:

| Giai đoạn | Thời gian | Thuốc | Nhiệm vụ |
| --- | --- | --- | --- |
| Tấn công | 2 tháng | Isoniazid, rifampicin, pyrazinamide, ethambutol | Diệt quần thể lớn đang chia nhanh; bảo vệ các thuốc đi kèm |
| Duy trì | 4 tháng | Isoniazid, rifampicin | Tiệt khuẩn quần thể chia chậm và chia từng đợt |

Phác đồ này thường được viết là **2HRZE / 4HR**. Con số là số tháng, các chữ cái là tên thuốc.

Liều tính theo cân nặng và không được nêu ở đây. Hãy dùng bảng liều quốc gia hoặc của WHO hiện hành.

### Vì sao từng thuốc có mặt trong đó

- **Isoniazid (H)**: thuốc diệt khuẩn sớm mạnh nhất. Chính nó làm người bệnh nhanh chóng hết khả năng lây.
- **Rifampicin (R)**: xương sống của khả năng tiệt khuẩn. Mất rifampicin thì phác đồ thay đổi hoàn toàn, và đó là lý do kháng rifampicin định nghĩa MDR-TB (lao đa kháng) và lao kháng rifampicin.
- **Pyrazinamide (Z)**: hoạt động trong môi trường acid nội bào, và việc rút ngắn điều trị từ chín tháng xuống sáu tháng phụ thuộc vào nó.
- **Ethambutol (E)**: thuốc đi kèm. Nhiệm vụ chính là bảo vệ các thuốc kia trước tình trạng kháng isoniazid chưa được phát hiện.

### Viên phối hợp liều cố định

Phần lớn chương trình dùng viên phối hợp liều cố định. Lý do không phải là sự tiện lợi. **Người bệnh không thể bỏ riêng một thuốc** nếu cả bốn thuốc nằm trong một viên, và điều đó loại bỏ một con đường dẫn tới kháng thuốc mắc phải.

### Cần làm gì trước khi bắt đầu

1. Khẳng định bằng vi sinh ở nơi làm được, với một xét nghiệm phân tử nhanh có trả lời cả rifampicin.
2. Ghi cân nặng nền và cân ở mỗi lần khám: liều tính theo cân nặng.
3. Kiểm tra tình trạng HIV.
4. Kiểm tra đái tháo đường, thai kỳ, bệnh gan, bệnh thận, và các thuốc khác người bệnh đang dùng.
5. Ghi lại đánh giá triệu chứng nền và, khi có chỉ định, xét nghiệm nền, để sau này còn diễn giải được các thay đổi.

### Theo dõi trong quá trình điều trị

- Soi hoặc nuôi cấy đờm vào cuối giai đoạn tấn công, và các mốc sau theo quy định của chương trình quốc gia.
- Cân nặng ở mỗi lần khám. Tăng cân là một trong những dấu hiệu đơn giản tốt nhất cho thấy đáp ứng.
- Hỏi về tác dụng không mong muốn ở mỗi lần khám, cụ thể là: buồn nôn, vàng da, phát ban, thay đổi thị lực, đau khớp, tê bì bàn chân.
- Hỗ trợ tuân thủ xuyên suốt, chứ không chỉ lúc mới bắt đầu.

### Sáu tháng đó đổi lại được gì

Phác đồ này thành công vì nó cân bằng được ba thứ: hiệu lực, khả năng dung nạp và tái phát. Các bản rút ngắn với cùng bộ thuốc thì tái phát nhiều hơn. Đó là lý do các phác đồ thay thế, bàn ở bài 11-03, phải thay thuốc chứ không chỉ cắt bớt thời gian.

## Trong thực tế

```order
{"prompt": "Sắp xếp các bước bắt đầu phác đồ sáu tháng cho người bệnh theo thứ tự.", "items": ["Khẳng định bằng vi sinh với một xét nghiệm nhanh có trả lời cả rifampicin", "Kiểm tra HIV và các bệnh kèm, ghi cân nặng nền", "Bắt đầu 2HRZE theo cân nặng kèm hỗ trợ tuân thủ", "Kiểm tra đờm và cân nặng vào cuối giai đoạn tấn công", "Tiếp tục 4HR và hoàn thành sáu tháng"], "explain": "Mỗi bước tồn tại để ngăn một thất bại cụ thể: bỏ sót kháng thuốc, sai liều, mất dấu sớm, hoặc không nhận ra việc không đáp ứng."}
```

```case
{"title": "\"Tôi khỏe rồi, ngừng thuốc được không?\"", "start": "s1", "steps": {
 "s1": {"text": "Ở tuần thứ 6, một người đàn ông nói anh thấy hoàn toàn khỏe và muốn ngừng thuốc. Bạn nói gì với anh?", "choices": [
  {"label": "Giải thích rằng thấy khỏe là do đã diệt được vi khuẩn chia nhanh, còn những vi khuẩn chia chậm còn lại sẽ gây tái phát nếu ngừng điều trị", "next": "s2"},
  {"label": "Đồng ý, vì anh không còn khả năng lây nữa", "feedback": "Hết khả năng lây không phải là đã khỏi. Ngừng lúc này để lại quần thể chia chậm, và đó chính là nơi tái phát sinh ra.", "correct": false},
  {"label": "Bảo anh phải tiếp tục, không giải thích gì thêm", "feedback": "Ra lệnh mà không giải thích là hình thức hỗ trợ tuân thủ yếu nhất. Anh vẫn sẽ ngừng, chỉ là không nói với bạn.", "correct": false}]},
 "s2": {"text": "Anh hỏi nếu ngừng thì thực sự chuyện gì sẽ xảy ra. Câu trả lời trung thực là gì?", "choices": [
  {"label": "Có nguy cơ tái phát thật sự, và nếu tái phát thì bệnh có thể quay lại ở dạng kháng thuốc, nghĩa là điều trị dài hơn và khó hơn", "next": "s3"},
  {"label": "Chắc là không sao đâu", "feedback": "Câu này vừa sai sự thật vừa vô ích: nó lấy đi lý do để anh tiếp tục.", "correct": false}]},
 "s3": {"text": "Anh hoàn thành sáu tháng và khỏi bệnh.", "end": "Cuộc trò chuyện ở tuần thứ 6 là một phần của điều trị, chứ không phải sự gián đoạn điều trị."}}}
```

## Điều cần mang theo

- Phác đồ chuẩn là 2HRZE / 4HR, liều theo cân nặng.
- Isoniazid diệt khuẩn nhanh nhất; rifampicin và pyrazinamide làm công việc tiệt khuẩn vốn quyết định thời gian điều trị.
- Nhiệm vụ của ethambutol là bảo vệ các thuốc kia trước tình trạng kháng isoniazid chưa phát hiện.
- Viên phối hợp liều cố định tồn tại để ngăn việc bỏ riêng một thuốc.
- Cân nặng ở mỗi lần khám vừa là yêu cầu để tính liều vừa là dấu hiệu tốt cho thấy đáp ứng.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao mất rifampicin lại nghiêm trọng đến vậy?", "a": "Rifampicin là xương sống của khả năng tiệt khuẩn. Không có nó thì phác đồ không thể ngắn được, và đó là lý do kháng rifampicin định nghĩa một nhóm bệnh khác với cách điều trị khác."},
 {"q": "Ethambutol thực ra để làm gì?", "a": "Nó là thuốc đi kèm. Vai trò chính là bảo vệ phác đồ nếu có kháng isoniazid mà chưa phát hiện được."},
 {"q": "Vì sao viên phối hợp liều cố định được ưu tiên?", "a": "Chúng khiến người bệnh không thể uống thuốc này mà bỏ thuốc kia, loại bỏ một con đường dẫn tới kháng thuốc mắc phải, và cũng làm việc dùng thuốc đơn giản hơn."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Hiểu lầm thường gặp | Ý nghĩa thật |
| --- | --- | --- |
| 2HRZE / 4HR | Một tên thương mại | Số tháng và chữ cái đầu của thuốc cho hai giai đoạn |
| Thuốc đi kèm | Thuốc độn | Thuốc được đưa vào chủ yếu để bảo vệ các thuốc khác khỏi bị kháng |
| Viên phối hợp liều cố định | Chuyện tiện lợi | Một biện pháp phòng ngừa việc tuân thủ nửa vời |
| Chuyển âm sputum smear microscopy (soi đờm) | Khỏi bệnh | Một mốc đáp ứng, không phải là kết thúc điều trị |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 4: điều trị. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240107243)
- Sổ tay thực hành của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- Mitchison DA. The action of antituberculosis drugs in short-course chemotherapy. *Tubercle* 1985. [PMID 3931319](https://pubmed.ncbi.nlm.nih.gov/3931319/) · [DOI](https://doi.org/10.1016/0041-3879(85)90040-6)
- Dorman SE và cộng sự. Four-month rifapentine regimens with or without moxifloxacin for tuberculosis (Study 31/A5349). *N Engl J Med* 2021. [PMID 33951360](https://pubmed.ncbi.nlm.nih.gov/33951360/) · [DOI](https://doi.org/10.1056/NEJMoa2033400)
