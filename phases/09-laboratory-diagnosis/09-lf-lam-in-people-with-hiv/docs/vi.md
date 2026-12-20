# LF-LAM: xét nghiệm nước tiểu cứu được mạng sống

> Hãy đánh giá một xét nghiệm bằng điều gì xảy ra khi không có nó, chứ không chỉ bằng sensitivity (độ nhạy).

**Giai đoạn:** 09 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần học trước:** 03-16
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một người đàn ông nhiễm HIV giai đoạn tiến triển nhập viện trong tình trạng khó thở, suy kiệt, CD4 là 40. Ông không khạc được đờm. X-quang ngực không đặc hiệu. Ông rất có thể tử vong trong vài ngày nếu không được điều trị lao, và cũng rất có thể tử vong nếu điều trị bị trì hoãn để chờ một mẫu bệnh phẩm mà ông không thể cho.

Đây chính là tình huống lâm sàng mà LF-LAM được tạo ra để giải quyết. Nó không phải là test lao tốt hơn Xpert. Nó là test hoạt động được khi người bệnh không thể cho bạn thứ mà Xpert cần.

## Khái niệm

### LF-LAM phát hiện cái gì

Lipoarabinomannan là một lipoglycan của vách tế bào mycobacteria. Trong lao hoạt động, nó được giải phóng và lọc vào nước tiểu. Test sắc ký miễn dịch dòng chảy bên (Alere Determine TB LAM Ag) là một thanh nhúng vào nước tiểu chưa xử lý, đọc bằng mắt sau 25 phút theo thẻ tham chiếu. Không cần máy, không cần điện, không cần phòng xét nghiệm.

### Độ chính xác của nó thấp, và đó không phải là vấn đề

Ở người nhiễm HIV, sensitivity (độ nhạy) gộp khoảng 40% nói chung, tăng lên khi CD4 giảm, còn specificity (độ đặc hiệu) khoảng 90%. Ở người không nhiễm HIV, hiệu năng kém đến mức không được khuyến cáo.

Một test có sensitivity 40% trông có vẻ vô dụng, cho đến khi bạn hỏi nó đang cạnh tranh với cái gì. Với người bệnh không khạc được đờm, lựa chọn thay thế không phải là Xpert, mà là **không có xét nghiệm vi sinh nào cả**. LF-LAM biến một phần những người bệnh đó thành người được chẩn đoán và điều trị ngay trong ngày nhập viện.

### Bằng chứng quan trọng là về tử vong, không phải về độ chính xác

Hai thử nghiệm ngẫu nhiên đã đặt đúng câu hỏi cần thiết.

- Thử nghiệm **LAM-RCT** phân ngẫu nhiên người bệnh nội trú nhiễm HIV vào nhóm có hoặc không dùng LF-LAM để định hướng điều trị, và thấy giảm tử vong ở tuần thứ 8.
- Thử nghiệm **STAMP** phân ngẫu nhiên người bệnh nội trú nhiễm HIV vào nhóm được sàng lọc bằng nước tiểu (LF-LAM kèm Xpert nước tiểu) bổ sung cho xét nghiệm đờm, và thấy giảm tử vong, với lợi ích tập trung ở nhóm bệnh nặng, CD4 thấp hoặc thiếu máu.

Điều này là bất thường trong chẩn đoán lao: phần lớn xét nghiệm được đánh giá bằng độ chính xác, còn test này giành được chỗ đứng vì làm thay đổi khả năng sống còn.

### Theo WHO, ai nên được làm xét nghiệm

LF-LAM được khuyến cáo cho người nhiễm HIV có:

- Dấu hiệu hoặc triệu chứng lao (phổi hoặc ngoài phổi), hoặc
- HIV giai đoạn tiến triển, hoặc đang bệnh nặng, hoặc
- CD4 từ 200 tế bào/mm³ trở xuống nếu là người bệnh nội trú, và từ 100 tế bào/mm³ trở xuống nếu là ngoại trú, bất kể có triệu chứng hay không.

### Đọc thanh xét nghiệm

Từ mức 1 trở lên trên thẻ tham chiếu hiện hành được tính là dương tính. Hai lưu ý:

1. **Vạch mờ** là nguồn bất đồng thường gặp nhất; cần hai người đọc và ánh sáng tốt.
2. Kết quả dương tính là chỉ định **bắt đầu điều trị và tiếp tục tìm** bằng chứng vi sinh, không phải là lý do ngừng xét nghiệm. Specificity (độ đặc hiệu) khoảng 90%, nên vẫn có false positive (dương tính giả).

## Trong thực tế

```case
{"title": "Nhập viện và khó thở", "start": "s1", "steps": {
 "s1": {"text": "Người đàn ông nhiễm HIV, CD4 40, nhập viện trong tình trạng nặng và không khạc được đờm. Bước vi sinh đầu tiên của bạn là gì?", "choices": [
  {"label": "Gửi nước tiểu làm LF-LAM ngay, đồng thời tiếp tục tìm mẫu để làm Xpert", "next": "s2"},
  {"label": "Chờ đến khi ông khạc được đờm", "feedback": "Chờ đợi là quyết định có tỷ lệ tử vong cao nhất. LF-LAM chỉ cần nước tiểu và đọc trong 25 phút.", "correct": false},
  {"label": "Điều trị theo kinh nghiệm mà không làm xét nghiệm nào", "feedback": "Có thể vẫn cần điều trị theo kinh nghiệm, nhưng một xét nghiệm mất 25 phút và chỉ cần nước tiểu thì nên làm trước hoặc làm song song.", "correct": false}]},
 "s2": {"text": "LF-LAM dương tính mức 2. Bạn làm gì?", "choices": [
  {"label": "Bắt đầu điều trị lao hôm nay và tiếp tục tìm bằng chứng vi sinh", "next": "s3"},
  {"label": "Bắt đầu điều trị và dừng mọi xét nghiệm khác", "feedback": "Specificity khoảng 90%, và bạn vẫn cần thông tin về kháng thuốc. Công việc khẳng định vẫn tiếp tục.", "correct": false}]},
 "s3": {"text": "Đờm cảm ứng hai ngày sau dương tính với Xpert, nhạy rifampicin.", "end": "LF-LAM đã mua được hai ngày điều trị. Ở HIV giai đoạn tiến triển, chính hai ngày đó là can thiệp."}}}
```

```match
{"prompt": "Ghép mỗi người bệnh với việc WHO có khuyến cáo dùng LF-LAM hay không.", "pairs": [["Người bệnh nội trú nhiễm HIV, CD4 80, bệnh nặng", "Có khuyến cáo"], ["Người bệnh ngoại trú nhiễm HIV, CD4 60, không triệu chứng", "Có khuyến cáo"], ["Người bệnh ngoại trú nhiễm HIV, CD4 500, không triệu chứng", "Không khuyến cáo"], ["Người lớn không nhiễm HIV, ho kéo dài", "Không khuyến cáo"], ["Người bệnh nội trú nhiễm HIV, CD4 180, có triệu chứng lao", "Có khuyến cáo"]]}
```

## Điều cần mang theo

- LF-LAM phát hiện một lipoglycan của vách tế bào mycobacteria trong nước tiểu chưa xử lý, đọc bằng mắt sau 25 phút.
- Sensitivity khoảng 40% ở người nhiễm HIV và tăng lên khi CD4 giảm; không được khuyến cáo ở người không nhiễm HIV.
- Hai thử nghiệm ngẫu nhiên, LAM-RCT và STAMP, cho thấy giảm tử vong, vì vậy nó được khuyến cáo dù độ chính xác chỉ ở mức vừa phải.
- Kết quả dương tính nghĩa là bắt đầu điều trị và tiếp tục tìm bằng chứng khẳng định, không phải ngừng xét nghiệm.
- Giá trị của nó nằm ở chỗ không cần đờm, không cần máy và không cần phòng xét nghiệm.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao một xét nghiệm có sensitivity 40% lại được WHO khuyến cáo?", "a": "Vì ở nhóm đích của nó, thứ để so sánh thường là không có xét nghiệm vi sinh nào cả, và các thử nghiệm ngẫu nhiên cho thấy dùng nó làm giảm tử vong."},
 {"q": "Vì sao LF-LAM hoạt động tốt hơn khi CD4 giảm?", "a": "Bệnh lan tỏa nhiều hơn, lượng vi khuẩn cao hơn và tổn thương thận đều làm tăng lượng LAM thải vào nước tiểu."},
 {"q": "Một người nhiễm HIV, CD4 500, bị ho. Có nên chỉ định LF-LAM không?", "a": "Không. Hiệu năng ở người ít suy giảm miễn dịch rất kém. Hãy dùng test phân tử nhanh trên đờm."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| LAM | Một antigen (kháng nguyên) lao trong máu | Một lipoglycan vách tế bào được phát hiện trong nước tiểu |
| Test dòng chảy bên | Một xét nghiệm của phòng xét nghiệm | Một que thử đọc bằng mắt, không cần máy |
| Mức 1 | Ranh giới, bỏ qua | Là dương tính theo thẻ tham chiếu hiện hành |
| Sensitivity thấp | Xét nghiệm vô dụng | Chỉ vô dụng nếu thực sự làm được một xét nghiệm tốt hơn cho người bệnh này |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Sổ tay thực hành của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- Peter JG và cộng sự. Effect on mortality of point-of-care, urine-based lipoarabinomannan testing to guide tuberculosis treatment initiation in HIV-positive hospital inpatients. *Lancet* 2016. [PMID 26970721](https://pubmed.ncbi.nlm.nih.gov/26970721/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01092-2)
- Gupta-Wright A và cộng sự. Rapid urine-based screening for tuberculosis in HIV-positive patients admitted to hospital in Africa (STAMP). *Lancet* 2018. [PMID 30032978](https://pubmed.ncbi.nlm.nih.gov/30032978/) · [DOI](https://doi.org/10.1016/S0140-6736(18)31267-4)
- Bjerrum S và cộng sự. Lateral flow urine lipoarabinomannan assay for detecting active tuberculosis in people living with HIV. *Cochrane Database Syst Rev* 2019. [PMID 31633805](https://pubmed.ncbi.nlm.nih.gov/31633805/) · [DOI](https://doi.org/10.1002/14651858.CD011420.pub3)
