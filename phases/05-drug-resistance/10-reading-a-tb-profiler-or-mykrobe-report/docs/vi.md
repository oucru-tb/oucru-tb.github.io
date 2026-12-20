# Đọc báo cáo TB-Profiler hoặc Mykrobe

> Đọc chất lượng dữ liệu trước, mức độ tin cậy sau, và danh sách thuốc sau cùng.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần học trước:** 05-09
**Thời gian:** ~75 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Báo cáo WGS đang đến với giường bệnh. Một báo cáo ghi "Pre-XDR-TB (lao tiền siêu kháng)" sẽ làm thay đổi phác đồ của người bệnh. Nhưng chính báo cáo đó có thể dựa trên độ phủ thấp, đồng nhiễm nhiều chủng, hoặc một mutation (đột biến) chưa rõ ý nghĩa. Cần đọc nó như một kết quả xét nghiệm, không phải một phán quyết.

## Khái niệm

Các công cụ như **TB-Profiler** và **Mykrobe** lấy đoạn đọc sequencing (giải trình tự), so với bộ gen tham chiếu H37Rv và tra cứu các mutation kháng thuốc đã biết. Hầu hết hiện phân loại mutation theo [danh mục mutation của WHO](https://www.who.int/publications/i/item/9789240124653). Một báo cáo gồm bốn phần:

| Phần | Cần kiểm tra | Dấu hiệu cảnh báo |
| --- | --- | --- |
| Kiểm soát chất lượng | Độ phủ trung vị, % đoạn đọc gióng vào MTBC, % bộ gen được phủ | Độ phủ dưới khoảng 20x, nhiều đoạn đọc không gióng được (ngoại nhiễm hoặc NTM), thiếu dữ liệu ở gen quan trọng |
| Dòng | Dòng chính và phụ, ví dụ lineage 2.2.1 (Bắc Kinh) | Có hơn một dòng gợi ý đồng nhiễm |
| Mutation kháng thuốc | Thuốc, gen, thay đổi, tần suất ước tính, mức WHO | Tần suất từ khoảng 10% đến 90% (kháng dị thể); mức "chưa rõ ý nghĩa" |
| Phân loại tổng hợp | Nhạy, kháng rifampicin, đa kháng, tiền siêu kháng, siêu kháng | Phân loại tổng có thể che giấu một kết quả độ tin cậy thấp |

Các mức trong danh mục WHO, rút gọn:

1. Liên quan đến kháng thuốc
2. Liên quan đến kháng thuốc, tạm thời
3. Chưa rõ ý nghĩa
4. Không liên quan đến kháng thuốc, tạm thời
5. Không liên quan đến kháng thuốc

Thường chỉ mức 1 và 2 được báo cáo là kháng thuốc.

```vn
{"en": "Vietnamese cohorts have shown that the strain matters for what happens after treatment ends. In a prospective cohort in southern Viet Nam, **relapse was strongly associated with the Beijing genotype** and with isoniazid resistance, after adjustment. A separate cohort in Hanoi found the modern Beijing sublineage associated with recurrence within 16 months.\n\nWhen you read a resistance report here, the lineage line is not decoration. It belongs in the conversation about follow-up.", "vi": "Các đoàn hệ ở Việt Nam đã cho thấy chủng vi khuẩn có ý nghĩa với những gì xảy ra sau khi kết thúc điều trị. Trong một đoàn hệ tiến cứu ở miền Nam Việt Nam, **tái phát gắn chặt với genotype Beijing** và với kháng isoniazid, sau khi đã hiệu chỉnh. Một đoàn hệ khác ở Hà Nội tìm thấy phân dòng Beijing hiện đại liên quan với tái phát trong vòng 16 tháng.\n\nKhi bạn đọc một phiếu kết quả kháng thuốc ở đây, dòng ghi lineage không phải để trang trí. Nó thuộc về cuộc trao đổi về việc theo dõi sau điều trị."}
```

## Trong thực tế

Báo cáo ví dụ (giả định):

| Mục | Giá trị |
| --- | --- |
| Độ phủ trung vị | 74x |
| Đoạn đọc gióng vào MTBC | 98,2% |
| Dòng | lineage2.2.1 (Bắc Kinh) |
| Phân loại kháng thuốc | Pre-XDR-TB |

| Thuốc | Gen | Thay đổi | Tần suất | Mức WHO |
| --- | --- | --- | --- | --- |
| Rifampicin | *rpoB* | p.Ser450Leu | 1,00 | 1 |
| Isoniazid | *katG* | p.Ser315Thr | 1,00 | 1 |
| Ethambutol | *embB* | p.Met306Val | 1,00 | 1 |
| Fluoroquinolone | *gyrA* | p.Asp94Gly | 0,35 | 1 |
| Bedaquiline | *Rv0678* | c.138_139insG | 0,12 | 3 |

```case
{"title": "Diễn giải báo cáo", "start": "s1", "steps": {
 "s1": {"text": "Trước tiên xem chất lượng. Độ phủ 74x, 98% gióng được. Báo cáo có dùng được không?", "choices": [
  {"label": "Có, chất lượng đạt", "next": "s2"},
  {"label": "Không, độ phủ phải trên 200x", "feedback": "Với WGS từ mẫu nuôi cấy, độ phủ khoảng 20x đến 30x trở lên thường được coi là đủ để xác định biến thể. 74x là tốt.", "correct": false}]},
 "s2": {"text": "Mutation gyrA D94G có tần suất 0,35. Điều này nhiều khả năng có nghĩa là gì?", "choices": [
  {"label": "Lỗi sequencing, bỏ qua", "feedback": "Một mutation mức 1 ở tần suất 35% với độ phủ tốt khó có thể là nhiễu.", "correct": false},
  {"label": "Kháng dị thể: hỗn hợp vi khuẩn nhạy và kháng fluoroquinolone", "next": "s3"}]},
 "s3": {"text": "Kháng dị thể có thể trở thành kháng hoàn toàn khi điều trị, nên được xử trí như kháng. Còn đoạn chèn Rv0678 ở 12%, mức 3 thì sao?", "choices": [
  {"label": "Báo cáo là kháng bedaquiline đã xác nhận", "feedback": "Mức 3 là chưa rõ ý nghĩa, và 12% là quần thể thiểu số. Cần ghi chú, không kết luận kháng.", "correct": false},
  {"label": "Ghi chú là chưa chắc chắn và đề nghị drug susceptibility testing (kháng sinh đồ) kiểu hình với bedaquiline", "next": "s4"}]},
 "s4": {"text": "Tóm tắt cho bác sĩ: pre-XDR-TB (kháng rifampicin, isoniazid và fluoroquinolone, kháng fluoroquinolone ở dạng quần thể hỗn hợp). Có một thay đổi liên quan đến bedaquiline chưa rõ ý nghĩa; đã đề nghị drug susceptibility testing kiểu hình. Dòng 2 (Bắc Kinh).", "end": "Chất lượng → dòng → mutation có phân loại → tần suất → tóm tắt kèm độ tin cậy."}}}
```

## Điều cần mang theo

- Kiểm tra chất lượng trước khi tin bất kỳ kết quả nào.
- Dùng phân loại WHO: chỉ các mức "liên quan đến kháng thuốc" mới được báo cáo là kháng.
- Tần suất từ khoảng 10% đến 90% gợi ý kháng dị thể hoặc đồng nhiễm.
- Rv0678 và các gen của thuốc mới thường có biến thể chưa rõ ý nghĩa: cần xác nhận bằng drug susceptibility testing kiểu hình.
- Chuyển kết quả thành việc bác sĩ nên làm và mức độ chắc chắn.

## Tự kiểm tra

```quiz
[
 {"q": "Nhiều đoạn đọc không gióng vào MTBC. Nguyên nhân có thể là gì?", "options": ["Kháng thuốc mức cao", "Ngoại nhiễm hoặc NTM", "Dòng 4", "Độ phủ quá cao"], "answer": 1, "explain": "Đoạn đọc không gióng được thường đến từ vi sinh vật ngoại nhiễm, ADN người hoặc NTM."},
 {"q": "Một mẫu được xác định có hai dòng khác nhau. Điều này gợi ý…", "options": ["Một dòng mới", "Đồng nhiễm hoặc ngoại nhiễm", "Kháng thuốc", "Không có gì quan trọng"], "answer": 1, "explain": "Một người có thể mang hai chủng, hoặc đã xảy ra ngoại nhiễm chéo trong phòng xét nghiệm."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Độ phủ | Chất lượng ADN | Số đoạn đọc trung bình phủ lên mỗi vị trí |
| Kháng dị thể | Lỗi xét nghiệm | Hỗn hợp vi khuẩn kháng và nhạy trong cùng một mẫu |
| Mức phân loại WHO | Sự thật tuyệt đối | Mức độ bằng chứng liên kết mutation với kháng thuốc, được cập nhật mỗi ấn bản |

## Đọc thêm

- [Danh mục đột biến của WHO, ấn bản 3 (2026)](https://www.who.int/publications/i/item/9789240124653)
- Phelan JE và cộng sự. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019 (TB-Profiler). [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Hunt M và cộng sự. Antibiotic resistance prediction for Mycobacterium tuberculosis from genome sequence data with Mykrobe. *Wellcome Open Res* 2019. [PMID 32055708](https://pubmed.ncbi.nlm.nih.gov/32055708/) · [DOI](https://doi.org/10.12688/wellcomeopenres.15603.1)
- Huyen MNT và cộng sự. Tuberculosis relapse in Vietnam is significantly associated with Mycobacterium tuberculosis Beijing genotype infections. *J Infect Dis* 2013. [PMID 23408848](https://pubmed.ncbi.nlm.nih.gov/23408848/) · [DOI](https://doi.org/10.1093/infdis/jit048)
- Hang NTL và cộng sự. Sublineages of Mycobacterium tuberculosis Beijing genotype strains and unfavorable outcomes of anti-tuberculosis treatment. *Tuberculosis (Edinb)* 2015. [PMID 25732626](https://pubmed.ncbi.nlm.nih.gov/25732626/) · [DOI](https://doi.org/10.1016/j.tube.2015.02.040)
