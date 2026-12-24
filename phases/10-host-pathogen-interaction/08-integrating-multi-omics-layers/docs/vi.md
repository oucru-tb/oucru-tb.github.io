# Tích hợp các lớp đa omics

> Phần giao giữa các danh sách nhiễu phần lớn chỉ là số học. Tích hợp phải đặt được điều gì đó vào thế rủi ro.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 10-02
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một nghiên cứu ngày nay thường cho ra transcriptome ký chủ, transcriptome vi khuẩn, proteome, metabolome và một sàng lọc CRISPR. Cám dỗ là đặt tất cả vào một hình rồi gọi phần giao nhau là kết quả. Phần giao nhau giữa các danh sách nhiễu phần lớn chỉ là số học.

Tích hợp là một tập kỹ thuật cụ thể cho những câu hỏi cụ thể, không phải một cử chỉ.

## Khái niệm

### Quyết định tích hợp để làm gì

| Mục đích | Cách tiếp cận | Đầu ra |
| --- | --- | --- |
| Dự báo | Ghép đặc trưng, hoặc gộp mô hình của từng lớp | Bộ phân loại tốt hơn, không có cơ chế |
| Tìm cấu trúc chung | Phân tích nhân tố đa omics, tương quan chính tắc | Các nhân tố ẩn biến thiên cùng nhau giữa các lớp |
| Cơ chế | Nối có định hướng, dẫn dắt bởi giả thuyết, giữa các phân tử cụ thể | Một chuỗi kiểm chứng được |
| Ưu tiên hóa | Giao các lớp để xếp hạng ứng viên | Một danh sách ngắn để làm thí nghiệm |

Mục thứ tư là cách dùng trung thực hằng ngày: một gen xuất hiện trong sàng lọc CRISPR, có transcript thay đổi trong dual RNA-seq, và có protein trong interactome là ứng viên tốt hơn một gen chỉ có một lớp ủng hộ. Nhưng nó vẫn chỉ là ứng viên.

### Ba kiểu hỏng cần tránh

**Coi phần giao là suy luận.** Hai danh sách 500 gen rút từ 20.000 gen giao nhau khoảng 12 gen chỉ do ngẫu nhiên. Phần giao cần một mô hình null trước khi nó có ý nghĩa gì.

**Lệch thang đo.** Một transcript được đo trên mẫu gồm hàng triệu tế bào; một hit CRISPR được định nghĩa bằng phép chọn lọc trên từng tế bào; một protein huyết tương có thể đến từ một mô không ai lấy mẫu. Các lớp đo ở thang khác nhau không tự khớp lại chỉ vì được vẽ chung một hình.

**Nhiễu chung.** Lô, thời điểm trong ngày và thành phần tế bào ảnh hưởng tới nhiều lớp cùng lúc, nên tương quan giữa các lớp có thể hoàn toàn đến từ một yếu tố kỹ thuật chung. Các lớp phòng vệ ở bài 09-03 áp dụng cho từng lớp riêng, rồi mới tới việc khớp chúng với nhau.

### Tích hợp tốt trông thế nào

Kết quả LpqN ở bài 10-01 là một khuôn mẫu: interactome cho ra một cặp ứng viên, một đột biến vi khuẩn cho ra kiểu hình, một knockout ký chủ đảo ngược kiểu hình đó, và một nguyên lý rộng hơn được rút ra. Mỗi lớp làm một việc khác nhau, và chuỗi đó có thể bị phá vỡ ở bất kỳ mắt xích nào bằng một thí nghiệm mới.

So sánh với một hình cho thấy 37 gen được chia sẻ giữa danh sách proteomics và danh sách transcriptomics. Hình thứ hai gần như không nói gì, vì chẳng có gì bị đặt vào thế rủi ro.

```media
{"items": [{"kind": "image", "src": "media/multiomics-framework.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13783125/", "title": "Khung tích hợp nhiều lớp dữ liệu, từ thiết kế nghiên cứu đến ứng dụng lâm sàng", "note": "Cột giữa cho thấy tích hợp chỉ là một bước. Trước bước này phải kiểm soát chất lượng từng lớp dữ liệu; sau đó phải kiểm định trên quần thể độc lập. Cột phải bắt đầu bằng thí nghiệm chức năng, là nơi một giả thuyết có thể bị bác bỏ.", "credit": "Zhang L et al., Front Microbiol 2026;17:1963558, Figure 1. CC BY 4.0.", "w": 1400, "h": 737}]}
```

### Một quy tắc thực hành

Trước khi tích hợp, hãy viết ra câu kết luận bạn mong muốn. Nếu câu đó là "lớp A và lớp B đồng thuận", hãy dừng lại: đó là một phép kiểm tra chất lượng, không phải một phát hiện. Nếu câu đó là "X tác động qua Y để làm đổi Z", thì việc tích hợp có đích đến và có cách để sai.

```match
{"prompt": "Ghép mục đích tích hợp với phương pháp phù hợp", "pairs": [["Xây bộ phân loại tốt nhất từ RNA và protein", "Gộp mô hình từng lớp và thẩm định ngoại"], ["Tìm cấu trúc biến thiên trên mọi lớp", "Phân tích nhân tố đa omics"], ["Xếp hạng 20 ứng viên để làm thí nghiệm knockout", "Giao các lớp rồi kiểm chứng"], ["Chứng minh X tác động qua Y", "Thí nghiệm có định hướng, không phải chỉ tích hợp"]]}
```

### Một ví dụ có số liệu

Lý thuyết ở trên dễ nghe. Một nghiên cứu gần đây cho thấy nó hoạt động ra sao khi áp vào dữ liệu thật ([Mousavian và cộng sự 2026](https://doi.org/10.1186/s12014-026-09614-3)).

Nhóm nghiên cứu lấy proteomics và metabolomics huyết tương của 237 trẻ được đánh giá vì nghi lao tại bốn nước có gánh nặng cao, gồm 80 trẻ lao khẳng định bằng vi sinh và 157 trẻ ít khả năng mắc lao. Nhóm chứng ở đây là trẻ mắc bệnh hô hấp khác, đúng như nguyên tắc chọn nhóm so sánh ở bài 09-03. Dữ liệu gồm 859 protein và 105 chất chuyển hóa trên cùng những người bệnh, nên đây là tích hợp khớp theo mẫu chứ không phải so hai nghiên cứu khác nhau.

Hai mục đích được tách riêng, và kết quả đi theo hai hướng khác nhau.

**Về cơ chế, tích hợp có thêm giá trị.** Trong 2.799 con đường tín hiệu được xét, proteomics riêng cho 115 con đường, metabolomics riêng cho 74, còn phân tích gộp cho 42 con đường có ý nghĩa, trong đó bốn con đường chỉ xuất hiện khi gộp hai lớp. Tuy vậy, sau khi hiệu chỉnh cho kiểm định nhiều lần, không con đường nào còn giữ ý nghĩa thống kê, và nhóm tác giả nói rõ điều đó.

**Về dự báo, tích hợp gần như không thêm gì.** Mô hình chỉ dùng protein đạt diện tích dưới đường cong 0,73 đến 0,75; mô hình chỉ dùng chất chuyển hóa đạt 0,56 đến 0,61; mô hình gộp đạt 0,73 đến 0,76. Nói cách khác, phần lớn tín hiệu dự báo nằm ở lớp protein, và thêm lớp chất chuyển hóa chỉ dịch chuyển con số trong khoảng dao động của khoảng tin cậy. Không mô hình nào đạt hồ sơ sản phẩm mục tiêu cho xét nghiệm phân loại, vốn đòi độ nhạy trên 90% ở độ đặc hiệu tối thiểu 70%.

Đây là một kết quả âm tính hữu ích, và nó minh họa quy tắc thực hành ở trên. Nếu câu hỏi là "hiểu bệnh sinh", tích hợp mở ra những con đường mà từng lớp riêng không thấy. Nếu câu hỏi là "làm xét nghiệm tốt hơn", phải hỏi trước lớp nào mang tín hiệu, vì thêm một lớp yếu vào một lớp mạnh thường không cải thiện gì mà lại làm xét nghiệm đắt hơn.

Một chi tiết trong cùng nghiên cứu cho thấy giá trị của việc gộp lớp. Chất chuyển hóa nicotinamide tăng ở nhóm lao khẳng định và chính nó kéo theo phần lớn các con đường chuyển hóa được làm giàu, trong khi phân tích riêng lớp protein không nêu được điều này. Nhóm tác giả cũng nêu một hạn chế thường gặp mà người đọc hay bỏ qua: tỷ lệ protein và chất chuyển hóa thật sự đo được trong mỗi con đường tín hiệu còn thấp, nên kết quả làm giàu con đường phụ thuộc vào phạm vi đo của từng nền tảng.

## Trong thực tế

- **Khớp theo mẫu, không phải theo nghiên cứu.** Tích hợp mạnh nhất khi các lớp đến từ cùng những bệnh phẩm; so transcriptome của bạn với proteome của người khác từ một đoàn hệ khác thì chỉ là so sánh y văn kèm thêm vài bước.
- **Hãy dựng mô hình null.** Hoán vị cho biết phần giao kỳ vọng; hãy báo cáo quan sát so với kỳ vọng.
- **Giữ nguyên các hạn chế của từng lớp.** Lực thống kê thấp ở phía vi khuẩn trong dual RNA-seq, chọn lọc trong sàng lọc có sort, dải động trong proteomics. Những thứ đó không biến mất khi tích hợp.
- **Ưu tiên chuỗi hơn biểu đồ Venn.** Một cơ chế được kiểm chứng qua ba lớp hơn hẳn ba danh sách giao nhau.

## Ý chính

- Tích hợp gồm nhiều kỹ thuật khác nhau cho các mục đích khác nhau: dự báo, cấu trúc chung, cơ chế, hoặc ưu tiên hóa.
- Phần giao giữa các danh sách cần mô hình null; chỉ do ngẫu nhiên, hai danh sách 500 gen rút từ 20.000 đã chung khoảng 12 gen.
- Các lớp đo ở thang khác nhau, và cùng chịu nhiễu kỹ thuật chung, không tự khớp chỉ vì được phân tích cùng nhau.
- Mô thức mạnh là một chuỗi thí nghiệm trong đó mỗi lớp làm một việc riêng và mắt xích nào cũng có thể bị bác bỏ.
- Hãy viết kết luận dự kiến trước khi tích hợp; "các lớp đồng thuận" là kiểm tra chất lượng, không phải kết quả.
- Trong một nghiên cứu trên 237 trẻ, gộp proteomics với metabolomics mở thêm bốn con đường tín hiệu nhưng gần như không cải thiện độ chính xác chẩn đoán so với chỉ dùng protein.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Tích hợp đa omics (Multi-omics integration) | Gộp dữ liệu | Một tập phương pháp riêng biệt được chọn theo mục đích, mỗi phương pháp có giả định riêng |
| Nhân tố ẩn (Latent factor) | Một mô thức ẩn | Một biến ít chiều được suy ra để giải thích phần biến thiên tương quan giữa các lớp |
| Mô hình null (Null model) | Một đối chứng | Mô hình tường minh về việc kết quả sẽ trông thế nào nếu không có hiệu ứng thật, dùng để đánh giá phần giao |

## Đọc thêm

- Penn BH và cộng sự. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Westermann AJ, Barquist L, Vogel J. Resolving host-pathogen interactions by dual RNA-seq. *PLoS Pathog* 2017. [PMID 28207848](https://pubmed.ncbi.nlm.nih.gov/28207848/) · [DOI](https://doi.org/10.1371/journal.ppat.1006033)
- Leek JT và cộng sự. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Kalam H và cộng sự. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Mousavian Z và cộng sự. A multi-omics study reveals pathway-level insights and predictive biomarkers in pediatric TB. *Clin Proteomics* 2026. [PMID 42260364](https://pubmed.ncbi.nlm.nih.gov/42260364/) · [DOI](https://doi.org/10.1186/s12014-026-09614-3) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13277094/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Zhang L và cộng sự. Multi-omics integration for precision tuberculosis medicine: from molecular atlases to clinical translation. *Front Microbiol* 2026. [PMID 43060891](https://pubmed.ncbi.nlm.nih.gov/43060891/) · [DOI](https://doi.org/10.3389/fmicb.2026.1963558) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13783125/)
- Reichmann MT và cộng sự. A co-evolutionary perspective on humans and Mycobacterium tuberculosis in the era of systems biology. *Elife* 2026. [PMID 41499279](https://pubmed.ncbi.nlm.nih.gov/41499279/) · [DOI](https://doi.org/10.7554/eLife.108175) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12779266/)
