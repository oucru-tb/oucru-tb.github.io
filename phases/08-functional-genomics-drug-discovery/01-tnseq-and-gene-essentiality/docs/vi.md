# Tn-seq và tính thiết yếu của gen

> Chủ động phá từng gen để tìm ra gen nào vi khuẩn không thể thiếu.

**Giai đoạn:** 08 Hệ gen chức năng và phát triển thuốc
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 02-03
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Hệ gen của *M. tuberculosis* được công bố cách đây hơn hai thập kỷ, và **nhiều gen trong đó đến nay vẫn chưa rõ chức năng** ([Winkler 2023](https://doi.org/10.1111/mmi.15103)). Giải trình tự tạo ra danh sách gen nhanh hơn nhiều so với tốc độ thí nghiệm khẳng định các gen đó làm gì, và chính khoảng cách này là lý do không thể đọc thẳng một đích tác dụng của thuốc từ hệ gen.

Hệ gen học chức năng thu hẹp khoảng cách bằng cách chủ động phá gen rồi xem điều gì xảy ra.

## Khái niệm

### Vì sao mycobacteria khó nghiên cứu

Hai đặc tính đã kìm hãm lĩnh vực này ([Stamilla 2025](https://doi.org/10.1002/mbo3.70206)): **tốc độ nhân lên chậm**, khiến mỗi thí nghiệm kéo dài nhiều tuần thay vì vài giờ, và **vỏ tế bào khó thấm**, làm hạn chế hiệu quả đưa DNA vào tế bào. Những kỹ thuật thường quy ở *E. coli* phải được xây dựng lại cho vi khuẩn này.

### Giải trình tự vị trí chèn transposon

Một transposon tự chèn vào các vị trí ngẫu nhiên trong hệ gen, phá hỏng gen mà nó rơi vào. Tạo một thư viện hàng trăm nghìn thể đột biến như vậy, nuôi chung dưới một điều kiện đã chọn, rồi giải trình tự qua các vị trí chèn và đếm xem mỗi vị trí xuất hiện bao nhiêu lần.

Logic ở đây mang tính so sánh ([Nolan 2025](https://doi.org/10.1016/j.jbc.2025.110231)): **độ phong phú của mỗi thể đột biến, so với thư viện ban đầu, ước tính mức đóng góp của gen đó vào khả năng sinh tồn trong điều kiện đang xét.**

| Quan sát | Diễn giải |
| --- | --- |
| Không thu được thể chèn nào trong một gen | Gen thiết yếu trong điều kiện này |
| Số thể chèn giảm | Gen đóng góp vào khả năng sinh tồn |
| Số thể chèn không đổi | Gen không cần thiết ở đây |
| Số thể chèn tăng | Phá gen này lại có lợi ở đây |

Bốn biến thể của kỹ thuật được công bố năm 2009, gọi là TraDIS, Tn-seq, INSeq và HITS. Chúng chỉ khác nhau ở loại transposon sử dụng và cách chuẩn bị thư viện giải trình tự; ý tưởng nền tảng thì giống nhau ([Nolan 2025](https://doi.org/10.1016/j.jbc.2025.110231)).

Cách tiếp cận này đã làm thay đổi hiểu biết về cơ chế gây bệnh, hình thành màng sinh học, tương tác giữa nhiều loài vi sinh và kháng kháng sinh trên nhiều loại vi khuẩn.

```media
{"items": [{"kind": "image", "src": "media/tnseq-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12173739/", "title": "Các bước giải trình tự vị trí chèn transposon", "note": "Mỗi vi khuẩn trong thư viện mang một transposon (màu đỏ) chèn ngẫu nhiên vào hệ gen. ADN được cắt nhỏ, khuếch đại phần chứa transposon, giải trình tự rồi đối chiếu về hệ gen tham chiếu. Vùng không có vị trí chèn nào trên vòng hệ gen là nơi có thể chứa gen thiết yếu.", "credit": "Nolan LM et al., J Biol Chem 2025;301:110231, Figure 1. CC BY 4.0.", "w": 748, "h": 276}]}
```

### "Thiết yếu" luôn gắn với điều kiện

Đây là điểm hay bị bỏ qua nhất. Một gen được gọi là thiết yếu thì thiết yếu **trong điều kiện đã thử nghiệm**. Một gen không cần thiết trong môi trường giàu dinh dưỡng có thể lại cần thiết trong đại thực bào, trong chuột, hoặc dưới áp lực acid hay thiếu oxy. Ngược lại, một gen thiết yếu trong phòng xét nghiệm có thể lại không cần thiết trong cơ thể vật chủ, nơi có sẵn những chất chuyển hóa mà môi trường nuôi cấy không cung cấp.

Hệ quả thực tiễn cho nghiên cứu thuốc: danh sách đích rút ra từ điều kiện nuôi cấy tiêu chuẩn là điểm khởi đầu, không phải kết luận, và thí nghiệm đáng chú ý thường là phép so sánh giữa các điều kiện.

### Bộ công cụ di truyền đi kèm

Bài tổng quan về công cụ di truyền mô tả tiến trình phát triển ([Stamilla 2025](https://doi.org/10.1002/mbo3.70206)):

- **Các cách dựa trên tái tổ hợp tương đồng**, gồm trao đổi allele và tải nạp chuyên biệt, đã đặt nền cho gây đột biến có đích nhưng hiệu suất thấp.
- **Tái tổ hợp từ thực khuẩn thể**, như hệ Che9c RecET, cải thiện đáng kể độ chính xác và công suất.
- **Các hệ lai như ORBIT**, kết hợp tái tổ hợp qua oligonucleotide với enzyme tích hợp Bxb1, cho phép chỉnh sửa hệ gen nhanh và linh hoạt trên nhiều loài mycobacteria.
- **Các hệ biểu hiện có điều kiện**, như promoter dựa trên TetR và Pip, cho phép giảm biểu hiện một gen thiết yếu thay vì xóa hẳn, nhờ đó đánh giá được chức năng của gen và giá trị của nó như một đích tác dụng.
- **Công nghệ CRISPR-Cas**, nội dung của bài 08-02.

Biểu hiện có điều kiện đáng được nhấn mạnh. Một gen thiết yếu thì không thể xóa, nên suốt một thời gian dài các gen thiết yếu, vốn đúng là những đích tác dụng đáng quan tâm nhất, lại là nhóm khó nghiên cứu nhất. Giảm biểu hiện thay vì tắt hẳn đã giải quyết được điều đó.

### Thư viện sắp xếp theo ô

Thư viện gộp đo khả năng sinh tồn trong cạnh tranh. **Thư viện sắp xếp theo ô**, trong đó mỗi thể đột biến nằm riêng trong một giếng, cho phép đo riêng từng kiểu hình, kể cả những kiểu hình không thấy được trong cạnh tranh gộp như thay đổi hình thái hay thay đổi mức nhạy cảm thuốc ([Winkler 2023](https://doi.org/10.1111/mmi.15103)).

### Khi tất cả các sàng lọc được gộp vào một chỗ

Hàng chục sàng lọc transposon đã được công bố, mỗi nghiên cứu dùng một cách phân tích riêng, nên gần như không so sánh được với nhau. Một nhóm nghiên cứu đã gom chúng lại thành một cơ sở dữ liệu duy nhất, **MtbTnDB** ([Jinich và cộng sự 2025](https://doi.org/10.1111/mmi.15370)).

Cơ sở dữ liệu này gồm 158 phép so sánh giữa một điều kiện thí nghiệm và một điều kiện đối chứng, lấy từ 21 công bố và từ cơ sở dữ liệu FLUTE. Trong đó có 47 sàng lọc trong môi trường nuôi cấy, trải trên nhiều nguồn carbon, nhiều điều kiện áp lực gồm kháng sinh, thiếu oxy, pH toan, áp lực nitơ, thiếu sắt và thiếu acid amin; 109 sàng lọc trong cơ thể chuột; và hai sàng lọc trên đại thực bào và tế bào đuôi gai. Toàn bộ dữ liệu thô được phân tích lại bằng cùng một phương pháp thống kê là phép lấy mẫu hoán vị trong công cụ TRANSIT, để mọi sàng lọc đều so sánh được với nhau.

Việc chuẩn hóa này cho thấy ba điều mà người đọc từng sàng lọc riêng lẻ không thấy được.

**Phân tích lại cho kết quả khác.** So với kết luận trong bài báo gốc, khoảng 2 phần trăm số kết luận về tính thiết yếu theo điều kiện thay đổi, một nửa theo chiều này và một nửa theo chiều kia. Một sàng lọc trên chuột có tới 403 gen được gọi là thiết yếu trong bài báo gốc nhưng không còn được gọi như vậy sau khi phân tích lại.

**Hiệu ứng lô có thật và nhìn thấy được.** Khi giảm chiều dữ liệu, các sàng lọc tách thành hai cụm. Một cụm gần như chỉ gồm các sàng lọc của một nghiên cứu, kể cả phần làm trên chuột C57BL/6 là dòng chuột cũng có mặt trong các nghiên cứu khác. So sánh cho thấy tải lượng vi khuẩn ở cùng thời điểm sau gây nhiễm chênh nhau gần mười lần giữa hai nghiên cứu dùng cùng thư viện và cùng dòng chuột mua từ cùng một nơi.

**Tính thiết yếu theo điều kiện phân bố rất lệch.** Có 2.285 gen không được gọi là thiết yếu theo điều kiện trong bất kỳ sàng lọc nào. Ở đầu kia, các gen tổng hợp PDIM xuất hiện trong ít nhất 76 sàng lọc, nhưng chính nhóm tác giả cảnh báo đây nhiều khả năng là dương tính giả, vì mất gen tổng hợp PDIM lại là lợi thế trong môi trường nuôi cấy nên các gen này dễ bị mất khỏi thư viện.

Cơ sở dữ liệu còn có chế độ tra cứu theo tính thiết yếu đồng hành, tức là tìm các cặp gen có hồ sơ giống nhau trên toàn bộ sàng lọc. Gen cùng nằm trong một vùng hệ gen thường có hồ sơ giống nhau, và các cụm gen có hồ sơ giống nhau thường thuộc cùng nhóm chức năng, nên đây là một cách đoán chức năng cho các gen còn chưa rõ chức năng.

## Trong thực tế

Một sàng lọc transposon trong môi trường lỏng tiêu chuẩn báo cáo 600 gen thiết yếu. Một đồng nghiệp đề xuất lấy cả 600 gen làm đích tác dụng của thuốc.

Thiết yếu trong môi trường lỏng không giống thiết yếu trong cơ thể người bệnh, và tính thiết yếu cũng không đồng nghĩa với khả năng tác động bằng thuốc. Các bước tiếp theo hợp lý là lặp lại sàng lọc trong những điều kiện gần với vật chủ, so sánh các nhóm gen, rồi hỏi trong số còn lại gen nào có cấu trúc mà một phân tử nhỏ có thể gắn vào (bài 08-05). Sàng lọc đã thu hẹp 4.000 gen xuống 600, và đó chính là công dụng của nó.

## Ý chính

- Nhiều gen của *M. tuberculosis* đến nay vẫn chưa rõ chức năng, và hệ gen học chức năng thu hẹp khoảng cách giữa trình tự và chức năng.
- Nhân lên chậm và vỏ tế bào khó thấm làm di truyền học mycobacteria khó hơn so với các sinh vật mô hình.
- Giải trình tự vị trí chèn transposon ước tính mức đóng góp của từng gen vào khả năng sinh tồn bằng cách so sánh độ phong phú của thể đột biến trước và sau chọn lọc.
- TraDIS, Tn-seq, INSeq và HITS cùng chung một ý tưởng và chỉ khác nhau ở transposon và cách chuẩn bị thư viện.
- Tính thiết yếu luôn gắn với điều kiện, và các hệ biểu hiện có điều kiện cuối cùng đã giúp nghiên cứu được các gen thiết yếu, nhóm đích tác dụng đáng quan tâm nhất.
- Cơ sở dữ liệu MtbTnDB gộp 158 phép so sánh từ các sàng lọc transposon và phân tích lại bằng cùng một phương pháp, nhờ đó so sánh được giữa các điều kiện.
- Phân tích lại làm đổi khoảng 2 phần trăm kết luận về tính thiết yếu, và hiệu ứng lô giữa các nghiên cứu lớn tới mức nhìn thấy được khi giảm chiều dữ liệu.

## Tự kiểm tra

```quiz
[
 {"q": "Trong một sàng lọc transposon, không thu được thể chèn nào trong một gen nghĩa là gì?", "options": ["Gen đó không tồn tại ở chủng đã thử nghiệm", "Gen đó thiết yếu trong điều kiện thử nghiệm", "Transposon không bao giờ chèn vào vùng đó", "Vi khuẩn không cần gen đó để phát triển"], "answer": 1, "explain": "Thể đột biến mất gen thiết yếu không mọc được, nên vắng mặt trong quần thể sau chọn lọc."},
 {"q": "Vì sao danh sách gen thiết yếu rút ra từ môi trường lỏng tiêu chuẩn chỉ là điểm khởi đầu cho nghiên cứu thuốc?", "options": ["Thí nghiệm trong môi trường lỏng luôn cho kết quả sai", "Gen thiết yếu trong môi trường lỏng có thể không cần ở vật chủ", "Transposon chèn ngẫu nhiên nên danh sách mỗi lần một khác", "Hệ gen quá lớn nên mỗi lần chỉ sàng lọc được vài gen"], "answer": 1, "explain": "Tính thiết yếu cũng không đồng nghĩa với khả năng tác động bằng thuốc, đó là một câu hỏi riêng."},
 {"q": "Các hệ biểu hiện có điều kiện như promoter dựa trên TetR giải quyết vấn đề gì?", "options": ["Chúng giúp vi khuẩn mọc nhanh, rút ngắn thời gian thí nghiệm", "Chúng cho phép nghiên cứu gen thiết yếu mà không cần xóa gen", "Chúng cải thiện độ chính xác khi giải trình tự vùng promoter", "Chúng giúp transposon chèn được vào các gen thiết yếu"], "answer": 1, "explain": "Gen thiết yếu đúng là nhóm đích tác dụng đáng quan tâm nhất, và suốt một thời gian dài lại là nhóm khó nghiên cứu nhất."},
 {"q": "Thư viện sắp xếp theo ô đo được điều gì mà thư viện gộp không đo được?", "options": ["Khả năng cạnh tranh của mọi thể đột biến trong cùng một chai", "Kiểu hình riêng của từng thể đột biến, như hình thái tế bào", "Tính thiết yếu của mọi gen trong một điều kiện nuôi cấy", "Vị trí chèn chính xác của transposon trên nhiễm sắc thể"], "answer": 1, "explain": "Mỗi thể đột biến nằm riêng một giếng, nên có thể đo riêng bất kỳ kiểu hình nào."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Giải trình tự vị trí chèn transposon", "back": "Tạo thư viện thể đột biến transposon ngẫu nhiên, nuôi dưới một điều kiện, rồi giải trình tự qua các vị trí chèn để ước tính mức đóng góp của từng gen vào khả năng sinh tồn."},
 {"front": "Tính thiết yếu theo điều kiện", "back": "Một gen chỉ thiết yếu trong điều kiện đã thử nghiệm. Gen không cần thiết trong môi trường lỏng có thể lại cần trong đại thực bào, và ngược lại."},
 {"front": "ORBIT", "back": "Hệ chỉnh sửa hệ gen lai, kết hợp tái tổ hợp qua oligonucleotide với enzyme tích hợp Bxb1, cho phép làm việc nhanh trên nhiều loài mycobacteria."},
 {"front": "Hệ biểu hiện có điều kiện", "back": "Promoter, như loại dựa trên TetR hoặc Pip, cho phép giảm biểu hiện một gen thiết yếu thay vì xóa hẳn, nhờ đó đánh giá được chức năng và giá trị đích tác dụng của gen."},
 {"front": "Thư viện sắp xếp theo ô", "back": "Thư viện thể đột biến mà mỗi thể nằm riêng một giếng, nhờ đó đo được những kiểu hình không thấy được khi nuôi cạnh tranh gộp."}
]
```

## Đọc thêm

- Stamilla A và cộng sự. Uncovering Insights Into the Biology of Mycobacterium tuberculosis Using Genetic Tools. *Microbiologyopen* 2025. [PMID 41423823](https://pubmed.ncbi.nlm.nih.gov/41423823/) · [DOI](https://doi.org/10.1002/mbo3.70206)
- Nolan LM và cộng sự. Throwing a spotlight on genomic dark matter: The power and potential of transposon-insertion sequencing. *J Biol Chem* 2025. [PMID 40378959](https://pubmed.ncbi.nlm.nih.gov/40378959/) · [DOI](https://doi.org/10.1016/j.jbc.2025.110231)
- Winkler KR và cộng sự. High-throughput functional genomics: A (myco)bacterial perspective. *Mol Microbiol* 2023. [PMID 37278255](https://pubmed.ncbi.nlm.nih.gov/37278255/) · [DOI](https://doi.org/10.1111/mmi.15103)
- Jinich A và cộng sự. The Mycobacterium tuberculosis transposon sequencing database (MtbTnDB): a large-scale guide to genetic conditional essentiality. *Mol Microbiol* 2025. [PMID 40527579](https://pubmed.ncbi.nlm.nih.gov/40527579/) · [DOI](https://doi.org/10.1111/mmi.15370) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12242109/)
