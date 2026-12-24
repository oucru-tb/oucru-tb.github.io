# Chất lượng trình tự trông như thế nào

> Pipeline không bao giờ từ chối trả lời. Kiểm soát chất lượng là khâu duy nhất làm được điều đó.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một lần chạy giải trình tự luôn cho ra file. File lúc nào trông cũng hợp lý. Pipeline lúc nào cũng chạy đến hết và lúc nào cũng in ra hồ sơ kháng thuốc và lineage. Không có khâu nào trong chuỗi đó dừng lại khi đầu vào xấu.

Kiểm soát chất lượng là khâu duy nhất làm được việc đó. Nó cũng là khâu hay bị bỏ qua nhất, vì không tạo ra con số nào hấp dẫn về lâm sàng và lại mất thời gian.

## Khái niệm

### Năm con số quyết định có tin lần chạy này hay không

| Chỉ số | Đo cái gì | Giá trị dùng được với *M. tuberculosis* |
| --- | --- | --- |
| **Độ sâu trung bình (Mean depth)** | trung bình số read trên mỗi base | từ 30 đến 50 lần trở lên |
| **Độ rộng bao phủ (Breadth of coverage)** | tỷ lệ bộ gen được phủ ở một ngưỡng | trên 95% bộ gen ở mức ≥10 lần |
| **Tỷ lệ gióng (Mapping rate)** | tỷ lệ read gióng được vào bộ gen tham chiếu | cao; tỷ lệ thấp nghĩa là nhiễm tạp hoặc sai loài |
| **Tỷ lệ đúng loài** | tỷ lệ read được phân loại là MTBC | trên 90%, càng cao càng tốt |
| **Tỷ lệ trùng lặp (Duplicate rate)** | số read là bản sao của cùng một đoạn gốc | thấp; cao nghĩa là thư viện bị khuếch đại quá mức |

Không chỉ số nào có ngưỡng phổ quát. Mỗi phòng xét nghiệm tự đặt ngưỡng và thẩm định, nhưng một báo cáo không có chỉ số nào thì không diễn giải được.

### Vì sao độ rộng quan trọng hơn độ sâu trung bình

Độ sâu trung bình là một con số trung bình, mà trung bình thì che giấu lỗ hổng. Một lần chạy có thể đạt độ sâu trung bình 80 lần nhưng *pncA* chỉ được phủ 4 lần, vì một đoạn giàu GC hoặc một lỗi gióng. Pipeline khi đó sẽ gọi yếu, hoặc không gọi, đúng ở gen quyết định pyrazinamide.

Câu hỏi đúng không bao giờ chỉ là "độ sâu trung bình bao nhiêu" mà là "bao nhiêu phần của các gen kháng thuốc được phủ ở độ sâu đủ". Một báo cáo tốt trả lời theo từng gen.

### Bao phủ không đều có nguyên nhân, không chỉ có hậu quả

- **Hàm lượng GC.** Các bước khuếch đại sao chép vùng GC cực đoan kém hiệu quả, nên các vùng đó bị nông. Bộ gen *M. tuberculosis* có 65% GC nói chung, và có những vùng cao hơn nhiều.
- **Vùng lặp.** Read từ vùng lặp hoặc gióng vào khắp nơi, hoặc không gióng vào đâu cả.
- **DNA đầu vào ít.** Càng ít phân tử gốc thì việc lấy mẫu càng không đều, và tỷ lệ trùng lặp càng cao.

Marin và cộng sự, dùng 36 chủng lâm sàng được giải trình tự bằng cả Illumina và PacBio, thấy gọi biến thể từ short read đạt tối đa 89,0% độ nhạy, và cho thấy các vị trí bao phủ kém trùng khớp mạnh với vùng có tính duy nhất thấp, biến thể cấu trúc và độ phủ thấp. Cũng nghiên cứu đó thấy 68% vị trí thường bị loại khỏi phân tích thật ra lại được short read gọi chính xác, kể cả 52 trong 168 gen PE/PPE.

### Chất lượng ở mức read: bước trước khi gióng

Trước khi gióng, read thô mang theo điểm chất lượng của riêng mình, mỗi base một điểm. Việc cắt tỉa (trimming) tiêu chuẩn loại bỏ trình tự adapter và phần đuôi chất lượng thấp. Cắt tỉa quá tay cũng là một kiểu hỏng: cắt mạnh làm read ngắn lại, khiến chúng khó gióng vào một vị trí duy nhất hơn.

```media
{"items": [{"kind": "image", "src": "media/fastqc-quality-gc.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10686480/", "title": "Báo cáo chất lượng của 79 mẫu nuôi cấy: điểm chất lượng theo vị trí trên đoạn đọc (A) và phân bố tỷ lệ GC (B)", "note": "Biểu đồ A: các đường nằm trong vùng xanh là đạt chất lượng. Biểu đồ B: đỉnh chính ở khoảng 65% ứng với M. tuberculosis. Đỉnh nhỏ ở khoảng 40 đến 50% gợi ý có ADN của sinh vật khác, dù điểm chất lượng ở biểu đồ A vẫn tốt.", "credit": "Heupink TH et al., PLoS Comput Biol 2023;19:e1011648, Figure 1. CC BY 4.0.", "w": 1400, "h": 1031}]}
```

```order
{"prompt": "Sắp xếp các bước kiểm soát chất lượng theo đúng thứ tự", "items": ["Kiểm tra điểm chất lượng read thô và hàm lượng adapter", "Cắt adapter và phần đuôi chất lượng kém", "Phân loại read theo phân loại học và loại bỏ read không phải MTBC", "Gióng vào bộ gen tham chiếu", "Kiểm tra độ sâu trung bình, độ rộng và độ phủ từng gen", "Gọi biến thể"]}
```

### Lần chạy trông ổn mà không ổn

Có ba kiểu đáng gọi tên:

- **Lần chạy mỏng.** Độ sâu trung bình 12 lần. Cái gì cũng được gọi, không cái gì chắc chắn. Biến thể thiểu số thì vô hình, còn lỗi giải trình tự thì đội lốt biến thể thật.
- **Lần chạy lẫn.** Tỷ lệ gióng 94%, nhưng 20% read được phân loại là thứ khác, không phải MTBC. Những read đó vẫn gióng vào đâu đó, và tạo ra SNP không có thật.
- **Lần chạy trùng lặp.** Độ sâu thô 200 lần, độ sâu sau khi loại trùng chỉ còn 15 lần. Thư viện có rất ít phân tử gốc và bị khuếch đại mạnh. Con số ấn tượng chỉ là ảo giác.

### Chỉ số nào dự báo được kết quả, và chỉ số nào không

Một nghiên cứu so sánh 14 cách tách chiết DNA từ ống nuôi cấy lỏng của chủng lâm sàng, rồi theo dõi từng mẫu qua suốt quy trình cho tới dữ liệu giải trình tự ([Conceição và cộng sự 2026](https://doi.org/10.1186/s12864-026-12812-w)). Thiết kế này cho phép trả lời một câu hỏi thực tế: đo gì ở đầu vào thì biết được kết quả đầu ra.

**Tỷ số độ tinh sạch đo bằng quang phổ dự báo kém.** Nhiều mẫu có tỷ số A260/A230 thấp hơn ngưỡng 2,0 thường được khuyến cáo, do các chất như polysaccharide từ vách tế bào vi khuẩn lao đi kèm trong dịch chiết. Dù vậy, chính những mẫu đó vẫn tạo được thư viện tốt, với kích thước đoạn phù hợp, tỷ lệ gióng và độ bao phủ đạt yêu cầu, sau khi làm sạch bằng hạt từ. Nhóm tác giả kết luận rằng với loại bệnh phẩm này, tỷ số quang phổ cần được diễn giải thận trọng, và nêu rõ giới hạn của chính nghiên cứu: chỉ ba mẫu mỗi phương pháp được giải trình tự, nên không đủ lực thống kê để khẳng định mối liên hệ.

**Những chỉ số thật sự nói lên chất lượng** là nồng độ thư viện, kích thước đoạn, tỷ lệ đoạn đọc gióng được và độ bao phủ trung vị. Trong nghiên cứu, các phương pháp tốt nhất cho tỷ lệ gióng trên 80 phần trăm và độ bao phủ khoảng 110 lần.

**Thời gian và chi phí cũng là một phần của chất lượng xét trên quy mô chương trình.** Phương pháp cổ điển bằng CTAB cho DNA tốt nhưng mất hơn 8 giờ, trong khi một bộ kit thương mại hoàn tất trong 1 giờ 20 phút. Chi phí mỗi mẫu dao động từ 0,90 đến 6,46 euro theo tính toán của nhóm tác giả. Một phương pháp chậm và đắt sẽ không được dùng đều đặn, và một quy trình không chạy đều thì không tạo ra dữ liệu giám sát.

Điều cần rút ra: đừng loại một mẫu chỉ vì tỷ số quang phổ xấu, và đừng yên tâm chỉ vì tỷ số đó đẹp. Hãy xem các chỉ số sau giải trình tự.

## Trong thực tế

- **Đưa chỉ số chất lượng vào báo cáo, không để ở phụ lục.** Bác sĩ không cần chúng, nhưng người ký duyệt báo cáo thì cần.
- **Đặt ngưỡng thất bại và tuân thủ.** Lần chạy thất bại thì làm lại hoặc chuyển sang nuôi cấy. Lần chạy thất bại mà vẫn trả kết quả còn tệ hơn không chạy.
- **Xem độ phủ từng gen với những gen quan trọng.** *rpoB*, *katG*, *inhA*, *pncA*, *gyrA*, *rrs*, *rv0678*. Số trung bình có thể che giấu một lỗ hổng ở bất kỳ gen nào.
- **Loại trùng lặp trước khi đánh giá độ sâu.** Nếu không, một thư viện khuếch đại nhiều sẽ trông rất sâu.
- **Lưu chỉ số chất lượng cùng với dữ liệu.** Khi một kết quả bị chất vấn vài tháng sau, chỉ số là cách duy nhất để dựng lại xem nó có đáng tin không.

```reveal
{"prompt": "Một báo cáo ghi: độ sâu trung bình 85 lần, 99,1% bộ gen ở mức ≥10 lần, 97% read là MTBC, tỷ lệ trùng lặp 6%. Độ phủ pncA không được ghi và kết quả pyrazinamide là 'không phát hiện đột biến'. Bạn làm gì?", "answer": "Hỏi độ phủ riêng của pncA trước khi chấp nhận 'không phát hiện đột biến' là 'nhạy cảm'. Các con số tổng thể đều tốt, nhưng pncA là gen nhỏ mà kháng thuốc phát sinh qua nhiều đột biến mất chức năng rải rác, nên một lỗ hổng độ phủ cục bộ sẽ cho ra đúng kết quả này. Nếu pncA được phủ tốt thì báo cáo là đáng tin."}
```

## Ý chính

- Pipeline lúc nào cũng cho ra kết quả; chỉ có kiểm soát chất lượng mới quyết định kết quả đó có nghĩa hay không.
- Độ sâu trung bình, độ rộng bao phủ, tỷ lệ gióng, tỷ lệ đúng loài và tỷ lệ trùng lặp là năm con số cần tìm.
- Độ rộng quan trọng hơn độ sâu trung bình, vì số trung bình che giấu lỗ hổng độ phủ đúng ở những gen quyết định điều trị.
- Gọi biến thể từ short read đạt tối đa 89,0% độ nhạy trong một so sánh cẩn thận với long read, với lỗi tập trung ở vùng có tính duy nhất thấp.
- Hãy trả chỉ số chất lượng cùng kết quả, và định nghĩa trước thế nào là một lần chạy thất bại.
- Tỷ số độ tinh sạch đo bằng quang phổ dự báo kém kết quả giải trình tự của DNA tách từ ống nuôi cấy lỏng.
- Các chỉ số nói lên chất lượng là nồng độ thư viện, kích thước đoạn, tỷ lệ gióng và độ bao phủ trung vị.
- Thời gian và chi phí tách chiết quyết định quy trình có chạy đều được hay không, nên cũng là một phần của chất lượng.

## Thuật ngữ chính

- **Độ rộng bao phủ (Breadth of coverage)** — tỷ lệ bộ gen được phủ ở hoặc trên một độ sâu đã chọn.
- **Tỷ lệ gióng (Mapping rate)** — tỷ lệ read gióng được vào bộ gen tham chiếu.
- **Read trùng lặp** — nhiều bản sao của cùng một đoạn DNA gốc, do khuếch đại tạo ra.
- **Cắt tỉa (trimming)** — loại bỏ trình tự adapter và base chất lượng kém ở đầu read.

## Đọc thêm

- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Goig GA và cộng sự. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- Kohl TA và cộng sự. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Conceição EC và cộng sự. Evaluation of DNA extraction methods from clinical Mycobacterium tuberculosis primary liquid culture for whole-genome sequencing. *BMC Genomics* 2026. [PMID 42157084](https://pubmed.ncbi.nlm.nih.gov/42157084/) · [DOI](https://doi.org/10.1186/s12864-026-12812-w) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13352775/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Alshehri AA. Interpreting antimicrobial resistance from bacterial whole-genome sequencing: prediction tools, database fragmentation, analytical trade-offs, and harmonized reporting. *Front Microbiol* 2026. [PMID 42807760](https://pubmed.ncbi.nlm.nih.gov/42807760/) · [DOI](https://doi.org/10.3389/fmicb.2026.1849165)
