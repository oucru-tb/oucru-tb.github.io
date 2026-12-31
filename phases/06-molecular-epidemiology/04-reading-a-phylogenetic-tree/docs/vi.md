# Đọc cây phát sinh chủng loại

> Cây phát sinh chủng loại là một giả thuyết được vẽ thành hình. Phần lớn các thành phần của nó rất dễ bị đọc sai.

**Giai đoạn:** 06 Dịch tễ học phân tử và lây truyền
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 06-03
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một bài báo trình bày cây phát sinh chủng loại có các chủng của nước bạn trong đó. Mọi người gật đầu. Ít người đọc nói được chiều dài nhánh nghĩa là gì, các con số ở nút là gì, hay vì sao cây sẽ trông khác đi nếu tác giả đặt gốc ở chỗ khác.

Cây phát sinh chủng loại là một giả thuyết được vẽ thành hình. Bài này nói về cách đọc nó như một giả thuyết.

## Khái niệm

### Các thành phần của cây

- **Ngọn** là các chủng đã được giải trình tự.
- **Nút trong** là tổ tiên chung được suy ra. Không ai giải trình tự chúng.
- **Chiều dài nhánh** thường là **khoảng cách di truyền**, tức số thay thế trên mỗi vị trí, trừ khi trục được ghi là thời gian.
- **Gốc** là nơi cây được neo, thường dùng nhóm ngoài như *M. canettii* hoặc một dòng xa.
- **Hình thái phân nhánh** là thứ tự phân nhánh, và đây chính là phần mang nhận định tiến hóa.

```media
{"items": [{"kind": "image", "src": "media/hcmc-rr-phylogeny.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13312105/", "title": "Cây phát sinh loài của các chủng lao kháng rifampicin tại Thành phố Hồ Chí Minh", "note": "Hãy đọc từ trong ra ngoài: gốc ở giữa, các nút trong là tổ tiên chung, mỗi ngọn là một chủng. Màu nhánh là dòng 1, 2 và 4. Vòng ngoài là mức kháng thuốc. Thước tỷ lệ phía trên cho biết chiều dài nhánh là khoảng cách di truyền, không phải thời gian.", "credit": "Spies R et al., Lancet Reg Health West Pac 2026;71:101906, Figure 3. CC BY 4.0.", "w": 785, "h": 785}]}
```

### Bốn quy tắc khi đọc cây

**1. Trục dọc không có ý nghĩa.** Các ngọn có thể xoay quanh bất kỳ nút nào mà cây không đổi. Hai chủng vẽ cạnh nhau có thể rất xa nhau; chỉ đường đi dọc theo các nhánh mới có ý nghĩa.

**2. Chiều dài nhánh không phải thời gian, trừ khi cây ghi rõ.** Một cây phát sinh chủng loại thông thường thể hiện số thay thế. **Cây theo thang thời gian**, tạo ra bằng một loại phân tích khác, thể hiện thời gian, và khác biệt này làm thay đổi mọi cách diễn giải.

**3. Giá trị hỗ trợ không phải độ tin cậy của cả cây.** Giá trị bootstrap hoặc xác suất hậu nghiệm tại một nút cho biết tần suất phân tách đó xuất hiện khi dữ liệu được lấy mẫu lại. Giá trị 95 tại một nút không nói gì về nút khác, và giá trị hỗ trợ thấp nghĩa là thứ tự phân nhánh ở đó chưa được giải quyết.

**4. Cây chỉ tốt bằng cách lấy mẫu của nó.** Một nhánh trông như ổ dịch có thể chỉ đơn giản là phần quần thể đã được giải trình tự. Tỷ lệ lấy mẫu là điều đầu tiên cần kiểm tra, và việc lấy mẫu ở vùng gánh nặng cao không đồng đều.

### Vì sao cây của vi khuẩn lao có tính chất thuận lợi

Hai đặc điểm khiến *M. tuberculosis* dễ phân tích một cách bất thường:

- **Không tái tổ hợp.** Ở các loài có tái tổ hợp, các gen khác nhau cho ra cây khác nhau. Ở đây, toàn bộ hệ gen kể cùng một câu chuyện.
- **Đồng hồ phân tử chậm và khá đều.** Các thay thế tích lũy với tốc độ thấp, nên các nhánh nông ngắn và dễ diễn giải.

Đó là lý do một cây duy nhất có thể đồng thời mang thông tin về dòng vi khuẩn, cấu trúc ổ dịch và quá trình tiến hóa kháng thuốc ([Sweeney 2025](https://doi.org/10.1371/journal.ppat.1012956)).

### Giải trình tự quy mô lớn đã bổ sung điều gì

Giải trình tự hệ gen quy mô lớn đã bổ sung các dòng phát sinh chủng loại mới trong phức hợp, hiểu biết sâu hơn về tính hướng vật chủ của các dòng thích nghi với động vật, và bức tranh rõ hơn về động học tiến hóa của kháng thuốc và lây truyền ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Một cây vẽ cách đây mười năm có thể thiếu những nhánh nay đã được mô tả.

### Cây dựng từ cái gì

Cùng một bộ chủng sẽ cho ra những cây khác nhau tùy theo thứ được đem so sánh:

| Dữ liệu đầu vào | Thể hiện |
| --- | --- |
| SNP của hệ gen lõi | lựa chọn chuẩn: các vị trí có mặt ở mọi chủng, đã che vùng lặp |
| Toàn bộ hệ gen kể cả vùng phụ trợ | nhiều dữ liệu hơn, nhiều sai lệch khi gióng trình tự hơn |
| Một gen đơn lẻ | thường quá ít tín hiệu, và dễ bị ảnh hưởng bởi chọn lọc |

**Cần loại các gen kháng thuốc khỏi bộ trình tự dùng để dựng cây lây truyền.** Những gen này chịu chọn lọc mạnh, nên sự giống nhau ở các vị trí đó phản ánh áp lực thuốc chung chứ không phải tổ tiên chung, và việc giữ chúng lại sẽ kéo các chủng kháng thuốc không liên quan xích lại gần nhau.

### Từ hình dạng cây đến tốc độ lây truyền

Có ba cách rút ra thông tin lây truyền từ dữ liệu hệ gen ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)).

| Phương pháp | Đo gì | Hạn chế |
| --- | --- | --- |
| Phân cụm theo ngưỡng SNP | Tỷ lệ chủng nằm trong cụm | Thay đổi theo đồng hồ phân tử và mật độ lấy mẫu |
| Chiều dài nhánh tận | Thời gian từ lần lây truyền quan sát được gần nhất đến khi lấy mẫu | Cùng hạn chế như trên |
| Mô hình động học phát sinh loài (phylodynamics) | Tốc độ lây truyền và số lây nhiễm hiệu quả | Cần giả định rõ về tiến hóa, lấy mẫu và lây truyền |

Hai phương pháp đầu dễ thực hiện nhưng không nên dùng để so sánh trực tiếp giữa các dòng hoặc giữa các địa bàn. Một địa bàn giải trình tự 80% số ca sẽ có tỷ lệ phân cụm cao hơn địa bàn chỉ giải trình tự 10%, ngay cả khi mức lây truyền như nhau.

### Quy tắc thứ năm: chiều dài nhánh phụ thuộc vào những vị trí đã bị loại bỏ

Bốn quy tắc trên đều giả định rằng khoảng cách di truyền vẽ trên cây là khoảng cách thật. Thực ra, khoảng cách đó chỉ tính trên những vị trí mà quy trình phân tích giữ lại.

Một nghiên cứu giải trình tự hoàn chỉnh 216 hệ gen rồi so sánh với cách phân tích thông thường cho thấy mỗi cặp chủng còn trung bình 312 điểm đa hình bị bỏ sót, và 88 phần trăm số điểm này nằm trong các vùng mà quy trình chuẩn loại đi ([García-Marín và cộng sự 2026](https://doi.org/10.1038/s41467-026-73869-5)). Khi tính tốc độ tiến hóa trên dữ liệu hoàn chỉnh, giá trị thu được cao gấp 1,44 lần so với cách phân tích thông thường. Nói cách khác, cùng một bộ chủng có thể cho ra những nhánh dài ngắn khác nhau, chỉ vì bộ lọc khác nhau.

Việc chọn hệ gen tham chiếu cũng tác động tương tự. Khi phân tích 3.359 chủng dòng 2 của Trung Quốc bằng một hệ gen tham chiếu cùng dòng thay vì H37Rv, tỷ lệ gióng trình tự tăng từ 98,72 phần trăm lên 99,52 phần trăm, và số cụm ở ngưỡng 5 điểm đa hình giảm từ 285 xuống 273 ([Chen và cộng sự 2026](https://doi.org/10.1099/mgen.0.001688)). Cấu trúc cụm thay đổi mặc dù không có chủng nào mới được thêm vào.

Vì vậy, khi đọc một cây, cần tìm trong phần phương pháp ba thông tin: hệ gen tham chiếu, danh sách vùng đã che, và ngưỡng chất lượng. Hai cây dựng từ cùng một bộ chủng nhưng khác ba lựa chọn này không so sánh trực tiếp được với nhau.

## Trong thực tế

Một bản thảo trình bày cây trong đó 12 chủng từ một huyện tạo thành một nhánh với giá trị bootstrap 100%, và kết luận rằng đang có một ổ dịch.

Những câu hỏi cần đặt trước khi chấp nhận kết luận đó. Bao nhiêu phần trăm ca bệnh của huyện đã được giải trình tự; một nhánh 12 chủng trong số 20 chủng được giải trình tự từ 400 ca có ý nghĩa khác với 12 trong 400. Khoảng cách SNP (SNP distance) từng cặp trong nhánh là bao nhiêu; giá trị hỗ trợ cao cho một nhánh nghĩa là cách nhóm đó vững chắc, không có nghĩa là các chủng có quan hệ gần. Các gen kháng thuốc đã được che chưa. Và cây có theo thang thời gian không; nếu không thì không có gì trong cây xác định được thời điểm lây truyền.

## Ý chính

- Cây phát sinh chủng loại là một giả thuyết: ngọn là các chủng, nút trong là tổ tiên được suy ra, hình thái phân nhánh mang nhận định.
- Vị trí theo chiều dọc và thứ tự các ngọn không có ý nghĩa; chỉ đường đi dọc theo nhánh mới có.
- Chiều dài nhánh là số thay thế, trừ khi cây được ghi rõ là theo thang thời gian.
- Giá trị hỗ trợ áp dụng cho từng nút một và không nói gì về mức độ quan hệ gần gũi.
- Loại các gen kháng thuốc khỏi cây lây truyền, và luôn hỏi bao nhiêu phần trăm ca bệnh đã được lấy mẫu.
- Tỷ lệ phân cụm và chiều dài nhánh tận phụ thuộc vào mật độ lấy mẫu, nên không so sánh trực tiếp được giữa các địa bàn.
- Chiều dài nhánh và cấu trúc cụm thay đổi theo hệ gen tham chiếu, vùng được che và ngưỡng chất lượng; cần đọc ba thông tin này trong phần phương pháp.

## Tự kiểm tra

```quiz
[
 {"q": "Hai chủng được vẽ cạnh nhau ở phần ngọn của cây. Điều đó cho biết gì?", "options": ["Hai chủng có quan hệ gần nhất với nhau trên toàn bộ cây", "Tự nó không nói lên gì; chỉ đường đi dọc nhánh mới có nghĩa", "Hai chủng được lấy từ cùng một người bệnh ở hai thời điểm", "Hai chủng cùng mang một đột biến kháng thuốc giống nhau"], "answer": 1, "explain": "Vị trí theo chiều dọc không mang thông tin nào trong cây phát sinh chủng loại. Các ngọn cây có thể xoay quanh bất kỳ nút nào mà không đổi ý nghĩa."},
 {"q": "Vì sao cần loại các gen kháng thuốc khi dựng cây lây truyền?", "options": ["Chúng khó giải trình tự nên chứa rất nhiều lỗi đọc", "Chúng giống nhau do áp lực thuốc, không do chung tổ tiên", "Chúng quá ngắn nên không chứa đủ thông tin để dựng cây", "Chúng nằm ở vùng lặp nên read không map được duy nhất"], "answer": 1, "explain": "Giữ chúng lại sẽ kéo các chủng kháng thuốc không liên quan xích lại gần nhau và tạo ra các cụm giả."},
 {"q": "Một nút có giá trị bootstrap 100%. Điều đó nghĩa là gì?", "options": ["Các chủng nằm dưới nút đó chỉ cách nhau tối đa vài SNP", "Nhóm đó xuất hiện trong mọi lần lấy mẫu lại dữ liệu", "Toàn bộ cây chính xác, kể cả các nút còn lại", "Cây đã được dựng theo thang thời gian thực"], "answer": 1, "explain": "Giá trị hỗ trợ nói về độ vững chắc của cách nhóm, không nói về khoảng cách di truyền. Khoảng cách SNP (SNP distance) từng cặp mới trả lời câu hỏi về quan hệ gần gũi."},
 {"q": "Điều gì khiến cây phát sinh chủng loại của M. tuberculosis đáng tin cậy một cách bất thường?", "options": ["Hệ gen nhỏ nên máy tính xử lý được toàn bộ dữ liệu", "Không có tái tổ hợp, và đồng hồ phân tử khá đều", "Có nhiều plasmid nên có thêm nhiều dấu ấn để so sánh", "Đột biến rất nhanh nên các chủng dễ phân biệt với nhau"], "answer": 1, "explain": "Ở các loài có tái tổ hợp, các gen khác nhau cho ra cây khác nhau; vấn đề đó không xảy ra ở đây."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Hình thái phân nhánh", "back": "Thứ tự phân nhánh của cây. Đây là phần mang nhận định tiến hóa; xoay các ngọn quanh một nút không làm thay đổi gì."},
 {"front": "Chiều dài nhánh", "back": "Thường là khoảng cách di truyền tính bằng số thay thế trên mỗi vị trí. Chỉ có nghĩa là thời gian khi cây được ghi rõ là theo thang thời gian."},
 {"front": "Giá trị bootstrap", "back": "Tần suất một phân tách cụ thể xuất hiện khi dữ liệu được lấy mẫu lại. Giá trị này áp dụng cho một nút và không đo mức độ quan hệ gần gũi."},
 {"front": "Hệ gen lõi", "back": "Các vị trí có mặt ở mọi chủng được so sánh, đã che vùng lặp. Đây là dữ liệu đầu vào chuẩn cho cây phát sinh chủng loại của vi khuẩn lao."},
 {"front": "Tỷ lệ lấy mẫu", "back": "Tỷ lệ ca bệnh trong một quần thể đã được giải trình tự. Chỉ có thể diễn giải một nhánh khi đối chiếu với tỷ lệ này."}
]
```

## Đọc thêm

- Goig GA và cộng sự. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Sweeney MI và cộng sự. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. *PLoS Pathog* 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/) · [DOI](https://doi.org/10.1371/journal.ppat.1012956)
- García-Marín AM và cộng sự. Complete genomes reveal hidden diversity and recombination in the Mycobacterium tuberculosis complex. *Nat Commun* 2026. [PMID 42251028](https://pubmed.ncbi.nlm.nih.gov/42251028/) · [DOI](https://doi.org/10.1038/s41467-026-73869-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13396471/)
- Chen H và cộng sự. Hybrid sequencing reveals incompleteness of the H37Rv reference genome and highlights lineage-specific genomic variation. *Microb Genom* 2026. [PMID 42224013](https://pubmed.ncbi.nlm.nih.gov/42224013/) · [DOI](https://doi.org/10.1099/mgen.0.001688) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225438/)
