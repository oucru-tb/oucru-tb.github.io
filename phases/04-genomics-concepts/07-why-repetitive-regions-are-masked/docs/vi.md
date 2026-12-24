# Vì sao các vùng lặp bị che

> Mọi pipeline đều lặng lẽ vứt đi một phần bộ gen. Hai phần ba trong đó lẽ ra không cần vứt.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-05
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mở bất kỳ pipeline phân tích *M. tuberculosis* nào, bạn sẽ thấy một file liệt kê các tọa độ bộ gen cần bỏ qua. Thường là 150 đến 300 kilobase, khoảng 3 đến 7% bộ gen, bị loại trước khi phân tích. Một số tổng quan ước tính tỷ lệ này lên đến khoảng 10% ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)).

Không ai giải thích điều này trong báo cáo. Bác sĩ chỉ thấy hồ sơ kháng thuốc; danh sách vùng bị che nằm sâu trong một file cấu hình. Hiểu trong đó có gì, và tại sao, là một phần của việc hiểu một báo cáo hệ gen nói được và không nói được điều gì.

## Khái niệm

### Cái gì bị che, và vì sao

| Vùng | Vì sao có vấn đề |
| --- | --- |
| **Họ gen PE và PPE** | khoảng 168 gen, chiếm khoảng 10% năng lực mã hóa, rất lặp và giàu GC; read gióng vào mập mờ |
| **IS*6110* và các trình tự chèn khác** | Có nhiều bản sao gần như giống hệt; một read từ bản này gióng tốt ngang nhau vào mọi bản |
| **Vùng lặp và vùng nhân đôi** | Cùng vấn đề, khác nguyên nhân |
| **Yếu tố có nguồn gốc phage và yếu tố di động** | Có hoặc không tùy chủng |

Điểm chung là **thiếu tính duy nhất**. Nếu một read 150 base khớp ngang nhau ở hai chỗ, aligner hoặc phải đoán, hoặc phải cho nó chất lượng gióng thấp. Cách nào thì biến thể gọi ở vùng đó cũng không đáng tin.

### Vì sao đây là một cái giá thật, không phải biện pháp đề phòng miễn phí

Việc che vùng trông có vẻ thận trọng, và theo một nghĩa thì đúng vậy. Nhưng thông tin bị vứt đi là thông tin mất đi, và một phần trong đó rất quan trọng.

- **Gene PE/PPE không phải rác.** Protein PE_PGRS và PPE lộ trên bề mặt, tương tác với hệ miễn dịch ký chủ, và một số là ứng viên vaccine. Che chúng nghĩa là không nghiên cứu hệ gen được trên chúng.
- **Một số vùng liên quan kháng thuốc nằm gần vùng lặp.** Gene ribosome *rrs* và *rrl* và vùng quanh *eis* là ví dụ mà một mặt nạ cẩu thả có thể xóa mất các vị trí liên quan.
- **Tín hiệu lây truyền yếu đi.** Ít vị trí thông tin hơn nghĩa là ít sức mạnh hơn để tách hai chủng rất gần nhau.

Marin và cộng sự đã đo cái giá đó chính xác. Che vùng lặp ở chất lượng gióng ≥ 40 cho độ nhạy 70,2% và độ chính xác 99,6%; **không** che, ở cùng ngưỡng, cho độ nhạy 85,8% và độ chính xác 99,1%.

Tức là mất khoảng 15 điểm phần trăm độ nhạy để đổi lấy nửa điểm độ chính xác.

### Phát hiện quan trọng: phần lớn vị trí bị che thật ra vẫn tốt

Cũng nghiên cứu đó cho thấy **68% số vị trí thường bị loại khỏi phân tích *M. tuberculosis* thật ra được short read Illumina gọi chính xác**, kể cả 52 trong 168 gen PE/PPE (34,5%).

Vậy nên các mặt nạ tiêu chuẩn thô hơn mức cần thiết rất nhiều. Chúng được vẽ một cách thận trọng, theo từng họ gen, chứ không phải theo từng vị trí dựa trên một bộ dữ liệu chuẩn. Marin và cộng sự đã công bố một danh sách tinh chỉnh các vùng thật sự kém tin cậy, trùng khớp với vùng biến thể cấu trúc, tính duy nhất thấp và độ phủ thấp.

```media
{"items": [{"kind": "image", "src": "media/pe-ppe-analyzable.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12542625/", "title": "Phần phân tích được bằng đoạn đọc ngắn trong 168 gen PE và PPE", "note": "Màu xanh (PE) và đỏ (PPE) là phần tin cậy, màu trắng là phần không tin cậy. Nhiều gen có màu gần như kín, vì vậy che toàn bộ họ gen này sẽ bỏ đi cả những vị trí đọc được. Biểu đồ B cho thấy tỷ lệ phân tích được của từng gen.", "credit": "Gan M et al., mSystems 2025;10:e0089825, Figure 1. CC BY 4.0.", "w": 766, "h": 752}]}
```

```match
{"prompt": "Ghép mục tiêu với chính sách che vùng hợp lý", "pairs": [["Phân tích cụm lây truyền, nơi một SNP giả làm đứt một mối liên hệ", "Che thận trọng; độ chính xác quan trọng nhất"], ["Tìm một cơ chế kháng thuốc mới", "Che tối thiểu; không thể tìm thấy thứ mình đã vứt đi"], ["Báo cáo kháng thuốc thường quy dùng danh mục cố định", "Che theo đúng định nghĩa của danh mục đó"], ["Nghiên cứu đa dạng kháng nguyên PE/PPE", "Không che; dùng long read"]]}
```

### Che vùng là một lựa chọn phải được công bố

Hai phòng xét nghiệm với cùng dữ liệu, cùng bộ gen tham chiếu và mặt nạ khác nhau sẽ cho ra số SNP khác nhau. Không bên nào sai. Nhưng một khoảng cách SNP (SNP distance) là vô nghĩa trừ khi cả hai bên dùng cùng mặt nạ, và đó là lý do WHO và các chuẩn đồng thuận yêu cầu pipeline phải công bố danh sách vùng che của mình.

Nếu bạn so chủng của mình với một bộ dữ liệu công khai, bạn phải áp cùng một mặt nạ cho cả hai, nếu không thì phép so sánh không còn là phép so sánh.

### Đo phần bị che bằng bộ gen hoàn chỉnh

Cách duy nhất để biết vùng bị che chứa những gì là giải trình tự lại chính các chủng đó bằng công nghệ đọc được vùng lặp. Một nghiên cứu đã làm đúng như vậy với 216 chủng lâm sàng thu thập năm 2016 tại vùng Valencia, Tây Ban Nha, lắp ráp mỗi chủng thành một bộ gen hoàn chỉnh từ dữ liệu đọc dài, và so với chính dữ liệu đọc ngắn của cùng chủng ([García-Marín và cộng sự 2026](https://doi.org/10.1038/s41467-026-73869-5)).

**Lượng thông tin bị mất là bao nhiêu.** So từng cặp chủng với nhau, bộ gen hoàn chỉnh cho thêm trung vị **312 vị trí khác biệt mỗi cặp** so với cách gióng đoạn đọc ngắn. Trong số các vị trí thêm đó, 88 phần trăm nằm trong vùng mà quy trình đoạn đọc ngắn đã loại bỏ. Tính trên toàn bộ dữ liệu, 20 phần trăm số vị trí đa hình nằm ở vùng không được đánh giá.

**Phần bị mất không phải nhiễu.** Nhóm tác giả tìm được 94 vùng có mức đa dạng cao, trong đó 60 phần trăm nằm trong đoạn bị che, và họ gen PE/PPE chiếm ưu thế. Khi ước tính tốc độ tiến hóa của dòng 4 từ bộ gen hoàn chỉnh, con số cao hơn **1,44 lần** so với ước tính từ đoạn đọc ngắn; sau khi loại riêng các sự kiện chuyển đổi gen (gene conversion) thì vẫn cao hơn 1,25 lần.

**Ở khoảng cách gần, ảnh hưởng không đồng đều.** Trong 52 cặp chủng cách nhau tối đa 20 vị trí theo dữ liệu đọc ngắn, 70 phần trăm số cặp có thêm biến thể khi dùng bộ gen hoàn chỉnh. Nhưng 12 trong 14 cặp có khoảng cách bằng 0 vẫn giữ nguyên khoảng cách 0. Nói cách khác, kết luận "hai chủng giống hệt nhau" từ dữ liệu đọc ngắn nhìn chung đáng tin; còn các khoảng cách ở mức 5 hay 10 vị trí thì dễ thay đổi, vì khoảng một nửa số cặp ở ngưỡng đó có thêm biến thể.

**Kết luận thực hành trùng với ý đã nêu ở trên.** Nhóm tác giả cho thấy việc che theo từng vị trí có giá trị hơn che cả vùng, và một bản tham chiếu gần với chủng đang phân tích làm giảm hẳn số kết quả giả. Danh sách vùng che theo họ gen là công cụ thô; nó an toàn cho báo cáo kháng thuốc nhưng làm mất độ phân giải ở đúng những câu hỏi cần độ phân giải nhất.

## Trong thực tế

- **Hãy tìm xem pipeline của bạn che những gì.** Đó là một file; hãy đọc nó. Nếu không tìm được, bạn không diễn giải được chính kết quả của mình.
- **Không bao giờ so khoảng cách SNP giữa các pipeline mà không kiểm tra mặt nạ có khớp không.** Đây là lỗi vô hình phổ biến nhất trong phân tích lây truyền.
- **Chọn mặt nạ hợp với câu hỏi.** Mặt nạ thận trọng cho lây truyền, mặt nạ tối thiểu cho khám phá.
- **Đừng coi một mặt nạ vẽ theo họ gen là chung cuộc.** Hai phần ba số vị trí thường bị loại vẫn gọi được; nếu câu hỏi của bạn phụ thuộc vào chúng, hãy dùng mặt nạ theo từng vị trí.
- **Dùng long read khi câu hỏi nằm trong vùng bị che.** Long read sinh ra để làm việc đó.

```reveal
{"prompt": "Một phản biện hỏi vì sao bài báo của bạn ghi 7 SNP giữa hai chủng trong khi một cơ sở dữ liệu công khai ghi 23 cho cùng cặp đó. Cả hai đều dùng H37Rv. Giải thích thế nào và bạn trả lời ra sao?", "answer": "Gần như chắc chắn là do danh sách vùng che khác nhau, và có thể cả ngưỡng chất lượng gióng khác nhau. Hãy chạy lại cả hai chủng qua một pipeline duy nhất với một mặt nạ được công bố, báo con số đó, và nêu rõ mặt nạ cùng ngưỡng trong phần phương pháp. Khoảng cách SNP chỉ so sánh được trong cùng một cấu hình pipeline."}
```

## Ý chính

- Các pipeline thường loại bỏ 3 đến 7% bộ gen, chủ yếu là họ PE/PPE, các bản sao IS*6110* và vùng lặp khác, vì read ở đó không đặt được vào một vị trí duy nhất.
- Che vùng mua độ chính xác với cái giá lớn về độ nhạy: 70,2% so với 85,8% độ nhạy trong dữ liệu chuẩn, đổi lấy 99,6% so với 99,1% độ chính xác.
- Khoảng 68% số vị trí thường bị loại, kể cả 52 trong 168 gen PE/PPE, thật ra được short read gọi chính xác.
- Khoảng cách SNP chỉ so sánh được giữa các phân tích dùng cùng mặt nạ và cùng ngưỡng chất lượng gióng.
- Hãy chọn mặt nạ theo câu hỏi: thận trọng cho lây truyền, tối thiểu cho khám phá, dùng long read khi câu trả lời nằm trong vùng bị che.
- Bộ gen hoàn chỉnh của 216 chủng cho thêm trung vị 312 vị trí khác biệt mỗi cặp, trong đó 88 phần trăm nằm trong vùng mà quy trình đoạn đọc ngắn đã loại bỏ.
- Khoảng cách bằng 0 từ dữ liệu đọc ngắn nhìn chung vẫn đúng, còn khoảng cách ở mức 5 hay 10 vị trí thì khoảng một nửa số cặp thay đổi khi dùng bộ gen hoàn chỉnh.

## Thuật ngữ chính

- **Che vùng (masking)** — loại các tọa độ bộ gen đã định ra khỏi phân tích trước khi gọi biến thể.
- **PE/PPE** — hai họ gen lớn, lặp nhiều, giàu GC, liên quan bề mặt, chỉ có ở mycobacteria.
- **Tính duy nhất của trình tự (Sequence uniqueness)** — một đoạn trình tự ngắn chỉ xuất hiện một lần trong bộ gen hay không.
- **Bộ dữ liệu chuẩn (Truth set)** — tập biến thể đã biết là đúng, dùng để đo độ chính xác của một phương pháp.

## Đọc thêm

- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Kohl TA và cộng sự. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Goig GA và cộng sự. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- García-Marín AM và cộng sự. Complete genomes reveal a refined map of Mycobacterium tuberculosis genetic diversity across evolutionary scales. *Nat Commun* 2026. [PMID 42251028](https://pubmed.ncbi.nlm.nih.gov/42251028/) · [DOI](https://doi.org/10.1038/s41467-026-73869-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13396471/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/)
- Zhang Z và cộng sự. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects for tuberculosis control. *Front Immunol* 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/) · [DOI](https://doi.org/10.3389/fimmu.2025.1606311) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209268/)
