# Đọc báo cáo TB-Profiler hoặc Mykrobe

> Đọc chất lượng dữ liệu trước, mức độ tin cậy sau, và danh sách thuốc sau cùng.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-09
**Thời gian:** ~75 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Báo cáo WGS đang đến với giường bệnh. Một báo cáo ghi "Lao tiền siêu kháng (pre-XDR-TB)" sẽ làm thay đổi phác đồ của người bệnh. Nhưng chính báo cáo đó có thể dựa trên độ phủ thấp, đồng nhiễm nhiều chủng, hoặc một đột biến chưa rõ ý nghĩa. Cần đọc nó như một kết quả xét nghiệm, không phải một phán quyết.

## Khái niệm

Các công cụ như **TB-Profiler** và **Mykrobe** lấy đoạn đọc giải trình tự, so với bộ gen tham chiếu H37Rv và tra cứu các đột biến kháng thuốc đã biết. Hầu hết hiện phân loại đột biến theo [danh mục đột biến của WHO](https://www.who.int/publications/i/item/9789240124653). Một báo cáo gồm bốn phần:

| Phần | Cần kiểm tra | Dấu hiệu cảnh báo |
| --- | --- | --- |
| Kiểm soát chất lượng | Độ phủ trung vị, % đoạn đọc gióng vào MTBC, % bộ gen được phủ | Độ phủ dưới khoảng 20x, nhiều đoạn đọc không gióng được (ngoại nhiễm hoặc NTM), thiếu dữ liệu ở gen quan trọng |
| Dòng | Dòng chính và phụ, ví dụ lineage 2.2.1 (Bắc Kinh) | Có hơn một dòng gợi ý đồng nhiễm |
| Đột biến kháng thuốc | Thuốc, gen, thay đổi, tần suất ước tính, mức WHO | Tần suất từ khoảng 10% đến 90% (kháng dị thể); mức "chưa rõ ý nghĩa" |
| Phân loại tổng hợp | Nhạy, kháng rifampicin, đa kháng, tiền siêu kháng, siêu kháng | Phân loại tổng có thể che giấu một kết quả độ tin cậy thấp |

Các mức trong danh mục WHO, rút gọn:

1. Liên quan đến kháng thuốc
2. Liên quan đến kháng thuốc, tạm thời
3. Chưa rõ ý nghĩa
4. Không liên quan đến kháng thuốc, tạm thời
5. Không liên quan đến kháng thuốc

Thường chỉ mức 1 và 2 được báo cáo là kháng thuốc.

### Quy tắc bổ sung: khi đột biến không có trong bảng

Danh mục của WHO không chỉ là một bảng tra. Danh mục còn có các quy tắc bổ sung, áp dụng cho cả đột biến chưa từng được liệt kê. Theo ấn bản 2, các đột biến sau được xếp mức 2:

- Mọi đột biến làm thay đổi protein trong vùng xác định kháng rifampicin của *rpoB* (codon 426 đến 452).
- Đột biến làm mất chức năng, ví dụ lệch khung hoặc tạo mã kết thúc sớm, ở *katG* (isoniazid), *pncA* (pyrazinamide), *Rv0678* và *pepQ* (bedaquiline và clofazimine), các gen hoạt hóa delamanid và pretomanid, *ethA* (ethionamide), *gid* (streptomycin) và *tlyA* (capreomycin).

Có một ngoại lệ quan trọng. *Rv0678* điều hòa bơm đẩy thuốc mà gen *mmpL5* mã hóa một phần. Khi *mmpL5* cũng mất chức năng, bơm không hoạt động và đột biến *Rv0678* không gây kháng. Hiện tượng một gen che lấp tác động của gen khác gọi là tương tác át chế gen (epistasis).

Bỏ qua các quy tắc này sẽ bỏ sót kháng thuốc. Laurent và cộng sự (2025) nhấn mạnh rằng mọi phần của danh mục đều phải được áp dụng khi đánh giá công cụ dự đoán. Vì vậy cần xem báo cáo ghi rõ ấn bản danh mục và phiên bản phần mềm nào. Ấn bản 3 (2026) cũng yêu cầu dùng kèm các quy tắc bổ sung.

### Không phát hiện đột biến có nghĩa là gì

Độ nhạy của dự đoán khác nhau nhiều giữa các thuốc:

| Thuốc | Độ nhạy khi dùng danh mục WHO ấn bản 2 | Nguồn |
| --- | --- | --- |
| Rifampicin | 99% | Laurent và cộng sự, 2025: TB-Profiler 6.3.0, dữ liệu từ Trung Quốc |
| Levofloxacin | 95% | Như trên |
| Isoniazid | 89% | Như trên |
| Pyrazinamide | 81% | Như trên |
| Bedaquiline | 49,4% (độ đặc hiệu 98,7%) | Adlard và cộng sự, 2025 |

Với rifampicin, không phát hiện đột biến là bằng chứng mạnh rằng thuốc còn tác dụng. Với bedaquiline, khoảng một nửa số chủng kháng không được phát hiện trong nghiên cứu nêu trên. Phiếu kết quả nên viết "không phát hiện đột biến liên quan đến kháng bedaquiline", không viết "nhạy với bedaquiline".

### Ngưỡng tần suất làm thay đổi kết quả

Các đột biến trong ấn bản 2 được phân mức dựa trên biến thể chiếm từ 75% số đoạn đọc trở lên. Khi Adlard và cộng sự hạ ngưỡng này xuống 25%, độ nhạy với bedaquiline tăng thêm 10,2 điểm phần trăm. Như vậy một phần kháng bedaquiline nằm ở quần thể thiểu số và có thể bị phần mềm lọc bỏ. Khi người bệnh đáp ứng kém mà báo cáo không ghi đột biến, hãy hỏi nhóm tin sinh học về ngưỡng tần suất đã dùng và độ phủ tại các gen của thuốc mới.

```vn
{"en": "Vietnamese cohorts have shown that the strain matters for what happens after treatment ends. In a prospective cohort in southern Viet Nam, **relapse was strongly associated with the Beijing genotype** and with isoniazid resistance, after adjustment. A separate cohort in Hanoi found the modern Beijing sublineage associated with recurrence within 16 months.\n\nWhen you read a resistance report here, the lineage line is not decoration. It belongs in the conversation about follow-up.", "vi": "Các đoàn hệ ở Việt Nam đã cho thấy chủng vi khuẩn có ý nghĩa với những gì xảy ra sau khi kết thúc điều trị. Trong một đoàn hệ tiến cứu ở miền Nam Việt Nam, **tái phát gắn chặt với genotype Beijing** và với kháng isoniazid, sau khi đã hiệu chỉnh. Một đoàn hệ khác ở Hà Nội theo dõi 430 người bệnh mới. Trong 16 tháng sau điều trị, tái phát gặp ở 11,3% người nhiễm phân dòng Beijing hiện đại, 9,1% ở phân dòng Beijing cổ và 3,6% ở các chủng khác. Sau hiệu chỉnh, nguy cơ tái phát ở phân dòng hiện đại cao gấp 3,29 lần so với chủng không phải Beijing (khoảng tin cậy 95% từ 1,17 đến 9,27). Các người bệnh này dùng phác đồ 8 tháng trước đây, nên con số có thể khác với phác đồ hiện nay.\n\nKhi bạn đọc một phiếu kết quả kháng thuốc ở đây, dòng ghi lineage không phải để trang trí. Nó thuộc về cuộc trao đổi về việc theo dõi sau điều trị."}
```

### Cùng là mất chức năng *Rv0678*, kết quả kiểu hình có thể khác nhau

Đột biến làm mất chức năng *Rv0678* không phải lúc nào cũng cho kết quả kháng trên kháng sinh đồ. Roberts và cộng sự (2024) phân tích 505 chủng tại Nam Phi và đối chiếu với một bộ dữ liệu lớn có nồng độ ức chế tối thiểu:

- Trong 32 chủng kháng bedaquiline, 21 chủng (66%) có gen *Rv0678* bị cắt ngắn hoặc bị gián đoạn ở vùng khởi động.
- Ở bộ dữ liệu đối chiếu, 51 trên 77 chủng có gen bị cắt ngắn (66%) được xếp là kháng. Số còn lại (34%) được xếp là nhạy.
- Nồng độ ức chế tối thiểu trung vị là 0,25 mg/L ở chủng có gen bị gián đoạn và 0,06 mg/L ở chủng có gen nguyên vẹn.

Giá trị 0,25 mg/L trùng đúng điểm cắt phân biệt nhạy và kháng. Vì vậy một thay đổi nhỏ khi làm xét nghiệm cũng đủ chuyển kết quả từ "kháng" sang "nhạy". Khi báo cáo gen và kháng sinh đồ không khớp nhau, hãy hỏi giá trị nồng độ ức chế tối thiểu, không chỉ hỏi kết luận nhạy hay kháng.

Nghiên cứu này còn cho thấy một điểm mù của phần mềm. Một số chủng mất chức năng *Rv0678* do đoạn chèn IS6110. Quy trình tìm biến thể thông thường có thể bỏ sót loại thay đổi này. Các chủng có *mmpL5* bị cắt ngắn đều nhạy với bedaquiline, phù hợp với ngoại lệ đã nêu ở trên.

### Những nguồn sai khác cần hỏi nhóm tin sinh học

- **Đoạn đọc ngoại nhiễm.** ADN của vi khuẩn khác có thể tạo ra biến thể giả và làm thay đổi tần suất. Đoạn đọc không thuộc MTBC cần được lọc trước khi tìm biến thể.
- **Đặc điểm riêng của chủng tham chiếu.** H37Rv thuộc dòng 4 và mang một số biến thể riêng. *gyrA* S95T là ví dụ thường gặp: thay đổi này có ở hầu hết các chủng khác và không gây kháng fluoroquinolone.
- **Giới hạn phát hiện quần thể thiểu số.** Các quy trình đặt ngưỡng rất khác nhau, từ 10% đến 75%. Mẫu nuôi cấy cũng có thể không đại diện cho toàn bộ quần thể vi khuẩn trong đờm.

Ba điểm này được nêu trong tổng quan của Meehan và cộng sự (2019).

## Trong thực tế

Báo cáo ví dụ (giả định):

| Mục | Giá trị |
| --- | --- |
| Độ phủ trung vị | 74x |
| Đoạn đọc gióng vào MTBC | 98,2% |
| Dòng | lineage2.2.1 (Bắc Kinh) |
| Phân loại kháng thuốc | Lao tiền siêu kháng (pre-XDR-TB) |

| Thuốc | Gen | Thay đổi | Tần suất | Mức WHO |
| --- | --- | --- | --- | --- |
| Rifampicin | *rpoB* | p.Ser450Leu | 1,00 | 1 |
| Isoniazid | *katG* | p.Ser315Thr | 1,00 | 1 |
| Ethambutol | *embB* | p.Met306Val | 1,00 | 1 |
| Fluoroquinolone | *gyrA* | p.Asp94Gly | 0,35 | 1 |
| Bedaquiline | *Rv0678* | c.138_139insG | 0,12 | 2, theo quy tắc bổ sung |

```case
{"title": "Diễn giải báo cáo", "start": "s1", "steps": {
 "s1": {"text": "Trước tiên xem chất lượng. Độ phủ 74x, 98% gióng được. Báo cáo có dùng được không?", "choices": [
  {"label": "Có, chất lượng đạt", "next": "s2"},
  {"label": "Không, độ phủ phải trên 200x", "feedback": "Với WGS từ mẫu nuôi cấy, độ phủ khoảng 20x đến 30x trở lên thường được coi là đủ để xác định biến thể. 74x là tốt.", "correct": false}]},
 "s2": {"text": "Đột biến gyrA D94G có tần suất 0,35. Điều này nhiều khả năng có nghĩa là gì?", "choices": [
  {"label": "Lỗi giải trình tự, bỏ qua", "feedback": "Một đột biến mức 1 ở tần suất 35% với độ phủ tốt khó có thể là nhiễu.", "correct": false},
  {"label": "Kháng dị thể: hỗn hợp vi khuẩn nhạy và kháng fluoroquinolone", "next": "s3"}]},
 "s3": {"text": "Kháng dị thể có thể trở thành kháng hoàn toàn khi điều trị, nên được xử trí như kháng. Còn đoạn chèn gây lệch khung Rv0678 ở tần suất 12% thì sao?", "choices": [
  {"label": "Bỏ qua, vì đột biến này không có tên trong bảng tra", "feedback": "Danh mục WHO có quy tắc bổ sung: đột biến làm mất chức năng Rv0678 được xếp mức 2, dù từng đột biến riêng lẻ không có trong bảng.", "correct": false},
  {"label": "Báo cáo là kháng bedaquiline đã xác nhận", "feedback": "Mức 2 là bằng chứng tạm thời, và 12% là quần thể thiểu số. Cần báo cáo kèm mức độ chắc chắn và xác nhận bằng kháng sinh đồ kiểu hình.", "correct": false},
  {"label": "Báo cáo là liên quan đến kháng bedaquiline, mức tạm thời, ở quần thể thiểu số; kiểm tra gen mmpL5 và đề nghị kháng sinh đồ kiểu hình", "next": "s4"}]},
 "s4": {"text": "Tóm tắt cho bác sĩ: lao tiền siêu kháng (kháng rifampicin, isoniazid và fluoroquinolone, kháng fluoroquinolone ở dạng quần thể hỗn hợp). Có đột biến lệch khung Rv0678 ở khoảng 12% quần thể, liên quan đến kháng bedaquiline và clofazimine ở mức bằng chứng tạm thời; đã đề nghị kháng sinh đồ kiểu hình. Dòng 2 (Bắc Kinh).", "end": "Chất lượng → dòng → đột biến có phân loại → tần suất → tóm tắt kèm độ tin cậy."}}}
```

## Ý chính

- Kiểm tra chất lượng trước khi tin bất kỳ kết quả nào.
- Dùng phân loại WHO: chỉ các mức "liên quan đến kháng thuốc" mới được báo cáo là kháng.
- Tần suất từ khoảng 10% đến 90% gợi ý kháng dị thể hoặc đồng nhiễm.
- Đột biến làm mất chức năng *Rv0678* được xếp mức 2 theo quy tắc bổ sung của WHO. Nhiều biến thể khác ở gen của thuốc mới vẫn chưa rõ ý nghĩa. Cả hai trường hợp đều cần kháng sinh đồ kiểu hình.
- Mất chức năng *Rv0678* thường đưa nồng độ ức chế tối thiểu lên sát điểm cắt, nên kết quả gen và kiểu hình có thể không khớp.
- Không phát hiện đột biến không đồng nghĩa với còn nhạy, nhất là với bedaquiline.
- Chuyển kết quả thành việc bác sĩ nên làm và mức độ chắc chắn.

## Tự kiểm tra

```quiz
[
 {"q": "Nhiều đoạn đọc không gióng vào MTBC. Nguyên nhân có thể là gì?", "options": ["Kháng thuốc mức cao", "Ngoại nhiễm hoặc NTM", "Dòng 4", "Độ phủ quá cao"], "answer": 1, "explain": "Đoạn đọc không gióng được thường đến từ vi sinh vật ngoại nhiễm, ADN người hoặc NTM."},
 {"q": "Một mẫu được xác định có hai dòng khác nhau. Điều này gợi ý…", "options": ["Một dòng mới của vi khuẩn lao", "Đồng nhiễm hoặc nhiễm tạp mẫu", "Chủng kháng nhiều loại thuốc", "Tái tổ hợp giữa hai dòng"], "answer": 1, "explain": "Một người có thể mang hai chủng, hoặc đã xảy ra ngoại nhiễm chéo trong phòng xét nghiệm."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Độ phủ | Chất lượng ADN | Số đoạn đọc trung bình phủ lên mỗi vị trí |
| Kháng dị thể | Lỗi xét nghiệm | Hỗn hợp vi khuẩn kháng và nhạy trong cùng một mẫu |
| Mức phân loại WHO | Sự thật tuyệt đối | Mức độ bằng chứng liên kết đột biến với kháng thuốc, được cập nhật mỗi ấn bản |

## Đọc thêm

- [Danh mục đột biến của WHO, ấn bản 3 (2026)](https://www.who.int/publications/i/item/9789240124653)
- Phelan JE và cộng sự. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019 (TB-Profiler). [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Hunt M và cộng sự. Antibiotic resistance prediction for Mycobacterium tuberculosis from genome sequence data with Mykrobe. *Wellcome Open Res* 2019. [PMID 32055708](https://pubmed.ncbi.nlm.nih.gov/32055708/) · [DOI](https://doi.org/10.12688/wellcomeopenres.15603.1)
- Huyen MNT và cộng sự. Tuberculosis relapse in Vietnam is significantly associated with Mycobacterium tuberculosis Beijing genotype infections. *J Infect Dis* 2013. [PMID 23408848](https://pubmed.ncbi.nlm.nih.gov/23408848/) · [DOI](https://doi.org/10.1093/infdis/jit048)
- Hang NTL và cộng sự. Sublineages of Mycobacterium tuberculosis Beijing genotype strains and unfavorable outcomes of anti-tuberculosis treatment. *Tuberculosis (Edinb)* 2015. [PMID 25732626](https://pubmed.ncbi.nlm.nih.gov/25732626/) · [DOI](https://doi.org/10.1016/j.tube.2015.02.040)
- Adlard D và cộng sự. An improved catalogue for whole-genome sequencing prediction of bedaquiline resistance in Mycobacterium tuberculosis using a reproducible algorithmic approach. *Microb Genom* 2025. [DOI](https://doi.org/10.1099/mgen.0.001429) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12177157/)
- Laurent S và cộng sự. All parts of the WHO Mycobacterium tuberculosis mutation catalog need to be applied when evaluating its performance. *Microbiol Spectr* 2025. [DOI](https://doi.org/10.1128/spectrum.02157-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12054046/)
- Roberts LW và cộng sự. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [DOI](https://doi.org/10.1016/S2666-5247%2824%2900053-3)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Areeya HB và cộng sự. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y)
- Peng B và cộng sự. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824)
