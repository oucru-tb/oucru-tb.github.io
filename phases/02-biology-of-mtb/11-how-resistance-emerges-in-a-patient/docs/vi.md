# Kháng thuốc hình thành thế nào ở một người bệnh

> Những thể đột biến kháng thuốc vốn đã ở đó. Điều trị chỉ quyết định thể nào sống sót.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 02-10
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một người đàn ông bắt đầu phác đồ chuẩn cho lao nhạy cảm thuốc. Ba năm rưỡi sau, ông mắc lao siêu kháng (XDR-TB). Người bệnh không bị lây nhiễm lần thứ hai. Toàn bộ quá trình này quan sát được trên dữ liệu giải trình tự của chính người bệnh, và nó không diễn ra theo một bước đơn lẻ mà là sự cạnh tranh giữa nhiều dòng vô tính.

## Khái niệm

```media
{"items": [{"kind": "image", "src": "media/treatment-kinetics.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8154215/", "title": "Ba diễn biến của quần thể vi khuẩn sau khi bắt đầu điều trị", "note": "Vi khuẩn nhạy cảm (xanh lá) giảm nhanh. Vi khuẩn tồn lưu (tím) giảm chậm, nên điều trị phải kéo dài. Nếu phác đồ không đủ hiệu lực, vi khuẩn kháng thuốc (đỏ) được chọn lọc và chiếm ưu thế. Đây là sơ đồ minh họa, không phải số liệu đo được.", "credit": "Singh V et al., Acc Chem Res 2021;54:2361-2376, Figure 3. CC BY 4.0.", "w": 780, "h": 454}]}
```

### Số học của kháng thuốc

Một hang lao có thể chứa khoảng 10^8 đến 10^9 trực khuẩn. Xác suất xuất hiện đột biến tự phát gây kháng tại một locus bất kỳ vào khoảng 10^-6 đến 10^-8 mỗi lần phân chia tế bào, tùy thuốc. Nhân hai con số đó với nhau sẽ ra một kết luận quan trọng: **trong một tổn thương hang lớn, trực khuẩn kháng bất kỳ một thuốc đơn lẻ nào gần như chắc chắn đã tồn tại trước cả liều thuốc đầu tiên.**

Đây chính là toàn bộ logic của điều trị phối hợp. Xác suất một tế bào kháng đồng thời hai thuốc có cơ chế độc lập là tích hai xác suất, khoảng 10^-12 đến 10^-16, vượt xa quy mô quần thể vi khuẩn. Vì vậy:

- **Điều trị phối hợp hiệu quả sẽ ngăn kháng thuốc.**
- **Thêm một thuốc vào phác đồ đang thất bại thì tạo ra kháng thuốc.** Thuốc mới gặp một quần thể vốn đã kháng các thuốc kia, và chọn lọc ra chủng kháng chính nó. Đó là lý do "không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại" là quy tắc lâu đời nhất trong điều trị lao.

```calc
pre-test-probability
```

### Xem nó diễn ra

Chín chủng phân lập liên tiếp từ một người bệnh trong 3,5 năm cho thấy sự thay thế liên tục giữa các dòng vô tính cạnh tranh bên trong người đó. Với phần lớn thuốc, kháng cùng một thuốc **xuất hiện độc lập ở nhiều clone khác nhau**, và cuối cùng chỉ một clone thắng thế, đẩy các clone kia ra. Gần như toàn bộ đột biến tìm thấy đều hoặc là đột biến kháng thuốc, hoặc là đột biến "đi nhờ" nằm trong nền di truyền của một đột biến kháng thuốc. Thêm vào đó, operon *iniBAC* liên quan đến bơm đẩy thuốc tăng biểu hiện dần theo thời gian, tức là một sự tăng độ khỏe từ từ dưới áp lực thuốc mà không phải do đột biến nào cả.

Hai điều rút ra. Thứ nhất, tính đa dạng trong cùng một người bệnh là có thật: một khuẩn lạc nhặt từ đĩa có thể không đại diện cho cả quần thể. Thứ hai, sự thay thế liên tục của các đột biến và đột biến đi nhờ làm phức tạp việc suy luận lây truyền mỗi khi kháng thuốc đang tiến hóa ngay trong chuỗi lây.

```media
{"items": [{"kind": "image", "src": "media/within-patient-resistance.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4223161/", "title": "Các đợt điều trị và thời điểm xuất hiện đột biến kháng thuốc ở một người bệnh", "note": "Thanh ngang là thời gian dùng từng thuốc. Đường đứt nét là thời điểm có chủng phân lập. Đột biến trong khung đen là đột biến cuối cùng chiếm ưu thế; đột biến không có khung chỉ xuất hiện tạm thời.", "credit": "Eldholm V et al., Genome Biol 2014;15:490, Figure 1. CC BY 4.0.", "w": 778, "h": 253}]}
```

### Vì sao một số chủng tới đích nhanh hơn

Kiểu gen của vi khuẩn có thể có vai trò, nhưng bằng chứng chưa thống nhất. Trong [Ford 2013](https://doi.org/10.1038/ng.2656), chủng dòng 2 thu nhận kháng thuốc nhanh hơn chủng dòng 4 trong phòng thí nghiệm, và các tác giả cho rằng nguyên nhân là tốc độ đột biến cao hơn. Mô hình ngẫu nhiên của nghiên cứu này dự đoán rằng người nhiễm chủng dòng 2 còn nhạy cảm với thuốc có khả năng cao hơn đáng kể đã mang sẵn vi khuẩn đa kháng thuốc tại thời điểm chẩn đoán. Các nghiên cứu thực nghiệm khác không thấy tốc độ cao hơn ở chủng Beijing, dòng phụ chính của dòng 2 ([Werngren và Hoffner 2003](https://doi.org/10.1128/JCM.41.4.1520-1524.2003); [Castro 2020](https://doi.org/10.1093/molbev/msz214)).

```order
{"prompt": "Sắp xếp các sự kiện theo thứ tự thường gặp khi kháng thuốc hình thành ở một người bệnh.", "items": ["Quần thể vi khuẩn lớn, chứa sẵn những thể đột biến kháng thuốc hiếm", "Phơi nhiễm thuốc không đều, ví dụ do tuân thủ kém hoặc thuốc thấm kém", "Quần thể con kháng thuốc sống sót do chọn lọc", "Các clone kháng thuốc cạnh tranh, cuối cùng một clone thắng thế", "Đột biến bù trừ khôi phục độ khỏe, cho phép lây tiếp sang người khác"]}
```

### Kháng thuốc hỗn hợp là giai đoạn trước khi kháng thuốc hoàn toàn

Một bài tổng quan năm 2026 cho rằng kháng thuốc dị thể cần được xem là một giai đoạn riêng biệt, chứ không phải một hiện tượng bất thường trong phòng xét nghiệm. **Kháng thuốc hỗn hợp nghĩa là quần thể vi khuẩn nhạy cảm và quần thể kháng thuốc cùng tồn tại trong một quần thể vi khuẩn trên một người bệnh.**

Đặc tính quan trọng về mặt lâm sàng đi thẳng từ định nghĩa này. Vì quần thể kháng thuốc chỉ chiếm một tỷ lệ nhỏ, nó **rất dễ bị bỏ sót trong chẩn đoán thường quy**. Kháng sinh đồ kiểu hình phản ánh hành vi của quần thể chiếm đa số. Xét nghiệm phân tử chỉ phát hiện được biến thể khi tỷ lệ của nó vượt ngưỡng phát hiện của chính xét nghiệm đó. Cả hai đều có thể trả về kết quả "nhạy cảm" trong khi một quần thể kháng thuốc thiểu số đã hiện diện.

Bài tổng quan trình bày cả cơ chế di truyền lẫn cơ chế kiểu hình, nghĩa là một quần thể hỗn hợp có thể hình thành do đột biến dưới áp lực chọn lọc, và cũng có thể hình thành do khác biệt về trạng thái sinh lý mà không có đột biến nào. Hai con đường này có hệ quả khác nhau: con đường thứ nhất mang tính di truyền và sẽ cố định nếu áp lực chọn lọc tiếp tục, con đường thứ hai có thể đảo ngược.

Vì sao nội dung này thuộc về bài đọc này. Kháng thuốc hỗn hợp chính là khoảnh khắc nằm giữa một quần thể còn nhạy cảm hoàn toàn và một quần thể đã kháng thuốc hoàn toàn. Đây là giai đoạn tiền đề của thất bại điều trị và tái phát, đồng thời là thời điểm mà việc điều chỉnh phác đồ vẫn còn ngăn được quần thể kháng thuốc chiếm ưu thế. Khi đột biến đã cố định thì cơ hội đó không còn.

Câu hỏi thực hành đối với phòng xét nghiệm là phương pháp của mình phát hiện được tỷ lệ bao nhiêu, bởi mọi kết quả "nhạy cảm" thực chất đều có nghĩa là "không có quần thể kháng thuốc nào vượt ngưỡng phát hiện của chúng tôi".

*Nguồn: Liu S và cộng sự. Heteroresistance in Mycobacterium tuberculosis: from molecular mechanisms to advanced detection. 2026. [PMID 42558156](https://pubmed.ncbi.nlm.nih.gov/42558156/)*

### Người bệnh nhiễm HIV và các đột biến có chi phí thích nghi cao

Đột biến ở *rpoB* không giống nhau về chi phí thích nghi (fitness cost). S450L ít ảnh hưởng đến khả năng sinh trưởng nên chiếm ưu thế trong các chủng lây lan. Nhiều đột biến khác làm vi khuẩn sinh trưởng kém hơn. Một tổng quan hệ thống năm 2026 gồm 21 nghiên cứu đặt câu hỏi: ở người bệnh suy giảm miễn dịch, các đột biến kém thích nghi này có dễ tồn tại hơn không ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812))?

| Nghiên cứu | Nhiễm HIV | Không nhiễm HIV | Nhận xét |
| --- | --- | --- | --- |
| 312 hệ gen từ 9 quốc gia | 72,3% mang đột biến *rpoB* kém thích nghi | 51,4% | Tỷ số chênh hiệu chỉnh 4,58 (khoảng tin cậy 95% từ 1,69 đến 12,44) |
| Ethiopia | 80,0% | 14,3% | p = 0,041; cỡ mẫu nhỏ |
| Uganda | | | Không có khác biệt có ý nghĩa thống kê |

Kết quả gợi ý rằng khi miễn dịch suy giảm, áp lực loại bỏ các chủng kém thích nghi cũng giảm. Bằng chứng còn ít và chưa thống nhất, nên chưa thể coi đây là quy luật.

**Ý nghĩa đối với xét nghiệm.** Một số đột biến trong nhóm này là đột biến ranh giới (borderline mutation), chỉ làm tăng nhẹ nồng độ ức chế tối thiểu của rifampicin. Ví dụ, đột biến L430P gặp ở 13,9% số chủng chỉ kháng rifampicin nhưng chỉ ở 1,1% số chủng đa kháng thuốc. Trong 10 chủng mang L430P được thử, 7 chủng cho kết quả nhạy cảm ở nồng độ 0,5 µg/ml. Kháng sinh đồ kiểu hình "nhạy cảm" vì vậy không loại trừ được đột biến có ý nghĩa. Các đột biến này cũng không hẳn là ngõ cụt: tại Bangladesh, tỷ lệ nằm trong cụm lây truyền là 35,6% ở chủng mang đột biến ranh giới và 34,5% ở chủng mang đột biến thường gặp.

## Trong thực tế

- **Đơn trị liệu không chỉ là kê một thuốc.** Đơn trị liệu về mặt chức năng xảy ra khi phác đồ chỉ còn một thuốc mà chủng vẫn nhạy cảm, hoặc khi chỉ một thuốc đạt được nồng độ đủ tại tổn thương.
- **Một khuẩn lạc không đại diện cho toàn bộ quần thể vi khuẩn ở người bệnh.** Khi cần trả lời câu hỏi về kháng thuốc, nên xét nghiệm trên nhiều khuẩn lạc, trên một mảng quét, hoặc dùng phương pháp đánh giá được cả quần thể.
- **Tín hiệu hỗn hợp khi giải trình tự.** Hiện tượng kháng thuốc dị thể, khi một đột biến chỉ xuất hiện ở một phần số đoạn đọc, không phải là nhiễu kỹ thuật. Đó là dấu hiệu của một quần thể đang trong quá trình chọn lọc.
- **Xử trí theo kết quả hiện có.** Kết quả kiểu hình hoặc kiểu gen cho thấy kháng thuốc là kết quả cần hành động ngay. Kết quả cho thấy còn nhạy cảm, lấy ở giai đoạn sớm của một đợt điều trị đang thất bại, cần được làm lại.

## Ý chính

- Thể đột biến kháng thuốc đã có sẵn trong tổn thương lớn; điều trị phối hợp tồn tại để chúng không bị chọn lọc.
- Không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại.
- Trong cùng một người bệnh, kháng cùng một thuốc có thể xuất hiện ở nhiều dòng vô tính cạnh tranh trước khi một dòng thắng.
- Trong một nghiên cứu thực nghiệm, chủng dòng 2 thu nhận kháng thuốc nhanh hơn, nhưng các nghiên cứu khác không xác nhận tốc độ đột biến cao hơn.
- Ở người bệnh nhiễm HIV, đột biến *rpoB* có chi phí thích nghi cao có thể gặp nhiều hơn, nhưng các nghiên cứu chưa thống nhất.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao thêm một thuốc mới đơn lẻ vào phác đồ bốn thuốc đang thất bại lại gây kháng chính thuốc mới đó?", "a": "Vì quần thể đã kháng ba thuốc kia. Thuốc mới do đó trở thành đơn trị liệu về mặt chức năng, và những thể đột biến hiếm kháng nó sẽ được chọn lọc."},
 {"q": "Phiếu giải trình tự cho thấy katG S315T ở 23% số đoạn đọc. Điều đó nghĩa là gì?", "a": "Đây là kháng thuốc dị thể: một quần thể con kháng thuốc đã có mặt nhưng chưa chiếm ưu thế. Hãy xử trí như kháng thuốc, và dự kiến tỷ lệ đó sẽ tăng nếu áp lực thuốc tiếp tục."},
 {"q": "Kháng sinh đồ kiểu hình nhạy cảm với rifampicin nhưng giải trình tự thấy rpoB L430P. Có thể bỏ qua đột biến này không?", "a": "Không. L430P là đột biến ranh giới, chỉ làm tăng nhẹ nồng độ ức chế tối thiểu. Trong một nghiên cứu, 7 trên 10 chủng mang đột biến này cho kết quả nhạy cảm ở nồng độ 0,5 µg/ml. Cần đối chiếu với danh mục đột biến của WHO và hội chẩn trước khi quyết định phác đồ."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| Kháng thuốc mắc phải (Acquired resistance) | Người bệnh thất bại điều trị | Kháng thuốc được chọn lọc trong quá trình điều trị từ các thể đột biến có sẵn hoặc mới xuất hiện |
| Đơn trị liệu chức năng (Functional monotherapy) | Chỉ cho một thuốc | Trong phác đồ chỉ còn một thuốc thực sự còn tác dụng với chủng này |
| Heteroresistance | Lỗi phòng xét nghiệm | Hỗn hợp trực khuẩn kháng và nhạy cảm trong cùng một người bệnh |

## Đọc thêm

- WHO. Danh mục đột biến ở phức hợp Mycobacterium tuberculosis và liên quan với kháng thuốc. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Eldholm V và cộng sự. Evolution of extensively drug-resistant Mycobacterium tuberculosis from a susceptible ancestor in a single patient. *Genome Biol* 2014. [PMID 25418686](https://pubmed.ncbi.nlm.nih.gov/25418686/) · [DOI](https://doi.org/10.1186/s13059-014-0490-3)
- Ford CB và cộng sự. Mycobacterium tuberculosis mutation rate estimates from different lineages predict substantial differences in the emergence of drug-resistant tuberculosis. *Nat Genet* 2013. [PMID 23749189](https://pubmed.ncbi.nlm.nih.gov/23749189/) · [DOI](https://doi.org/10.1038/ng.2656)
- Werngren J, Hoffner SE. Drug-susceptible Mycobacterium tuberculosis Beijing genotype does not develop mutation-conferred resistance to rifampin at an elevated rate. *J Clin Microbiol* 2003. [PMID 12682139](https://pubmed.ncbi.nlm.nih.gov/12682139/) · [DOI](https://doi.org/10.1128/JCM.41.4.1520-1524.2003)
- Castro RAD và cộng sự. The Genetic Background Modulates the Evolution of Fluoroquinolone-Resistance in Mycobacterium tuberculosis. *Mol Biol Evol* 2020. [PMID 31532481](https://pubmed.ncbi.nlm.nih.gov/31532481/) · [DOI](https://doi.org/10.1093/molbev/msz214)
- Mukhtar M và cộng sự. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Zhang H và cộng sự. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
- Liu S và cộng sự. Heteroresistance in Mycobacterium tuberculosis: from molecular mechanisms and advanced detection to clinical implications. *Front Cell Infect Microbiol* 2026. [PMID 42558156](https://pubmed.ncbi.nlm.nih.gov/42558156/) · [DOI](https://doi.org/10.3389/fcimb.2026.1894646) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13437350/)
