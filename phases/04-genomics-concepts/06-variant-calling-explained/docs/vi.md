# Giải thích việc gọi biến thể

> Hàng triệu quyết định trong điều kiện không chắc chắn, mỗi quyết định là một đánh đổi giữa bỏ sót và bịa ra.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-05
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Trình gọi biến thể nhìn vào một cột base và quyết định xem chủng này có khác bộ gen tham chiếu ở vị trí đó không. Đó là một quyết định trong điều kiện không chắc chắn, lặp lại hàng triệu lần, không có ai xem từng trường hợp cụ thể.

Mọi thiết lập trong quyết định đó đều là đánh đổi giữa bỏ sót đột biến thật và bịa ra đột biến không có. Không có thiết lập nào tránh được cả hai.

## Khái niệm

### Trình gọi biến thể nhìn thấy gì

Tại mỗi vị trí, nó có: base của bộ gen tham chiếu, các base quan sát được ở từng read, chất lượng base của từng read, chất lượng gióng của từng read, và có bao nhiêu read.

```
Vị trí 761.155    Tham chiếu: C
Read:  C C C C C C C C C C C C C C C C C C C C      → không có biến thể
Read:  T T T T T T T T T T T T T T T T T T T T      → biến thể cố định, C→T
Read:  C C C C C T T C C C T C C C C C T C C C      → 25% là T; phải phán đoán
```

Hai trường hợp đầu thì dễ. Mọi chuyện thú vị nằm ở trường hợp thứ ba.

### Ba con số quyết định một lần gọi

| Con số | Là gì | Yêu cầu điển hình |
| --- | --- | --- |
| **Độ sâu** | số read phủ lên vị trí đó | ít nhất 10, thường là 20 |
| **Tỷ lệ allele thay thế (Alternate allele fraction)** | tỷ lệ read mang base khác tham chiếu | ≥ 75% để gọi là cố định; 10 đến 75% thì đánh dấu là hỗn hợp |
| **Chất lượng base và chất lượng gióng** | mức tin cậy vào chữ cái và vào vị trí | chất lượng base ≥ 20 đến 30, chất lượng gióng ≥ 30 đến 40 |

Một trình gọi báo biến thể ở độ sâu 5 lần đang đưa ra khẳng định mà nó không chống đỡ nổi: năm read, một read sai, đã cho tỷ lệ allele thay thế 20% chỉ do lỗi giải trình tự.

### Thay thế, thêm và mất base không đáng tin như nhau

- **Đa hình đơn nucleotide (SNP)** là loại gọi đáng tin nhất từ short read.
- **Indel nhỏ (thêm hoặc mất base)** khó hơn, vì aligner phải quyết định đặt khoảng trống ở đâu, và hai aligner đều đúng vẫn có thể đặt khác nhau.
- **Mất đoạn lớn** thường được phát hiện qua việc mất độ phủ chứ không phải qua trình gọi biến thể.
- **Biến thể cấu trúc** (đảo đoạn, nhân đôi, chèn lớn như một bản sao IS*6110* mới) gần như vô hình với mapping short read.

Sự bất đối xứng này quan trọng về mặt lâm sàng. Kháng thuốc do *katG* thường phát sinh qua dịch khung hoặc mất đoạn, mà đó đúng là loại biến thể short read gọi kém tin cậy nhất.

```media
{"items": [{"kind": "image", "src": "media/variant-callers-depth.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10446864/", "title": "Độ nhạy (xanh) và độ chính xác của kết quả dương tính (cam) của tám công cụ gọi biến thể theo độ sâu, trên dữ liệu M. tuberculosis mô phỏng", "note": "Hàng a là đa hình đơn nucleotide, hàng b là chèn, hàng c là mất đoạn. Với đa hình đơn nucleotide, các công cụ gần như đều đạt tối đa khi độ sâu đủ lớn. Với chèn và mất đoạn, một số công cụ vẫn bỏ sót nhiều dù tăng độ sâu.", "credit": "Seah YM et al., J Clin Microbiol 2023;61:e0184222, Figure 4. CC BY 4.0.", "w": 768, "h": 364}]}
```

### Cố định, hỗn hợp, và vùng xám

Biến thể **cố định (fixed)** là biến thể có ở gần như toàn bộ vi khuẩn được giải trình tự. Một lần gọi **hỗn hợp (mixed)** nghĩa là một phần mang, một phần không: hoặc đa dạng sinh học thật, hoặc nhiễm tạp, hoặc index hopping, hoặc lỗi gióng. Bài 04-08 bàn cách phân biệt.

Các ngưỡng là quy ước, không phải sự thật tự nhiên. Một phòng xét nghiệm gọi cố định ở ≥ 90% và một phòng gọi ở ≥ 75% sẽ bất đồng về cùng một mẫu thật, và cả hai đều có thể đúng với dữ liệu.

### Thật ra chính xác đến đâu

Đo lại bằng dữ liệu long read trên 36 chủng lâm sàng, gọi biến thể bằng short read đạt tối đa **89,0% độ nhạy và tối thiểu 98,5% độ chính xác** trên các tham số đã thử. Đặt chất lượng gióng ≥ 40 cho 85,8% độ nhạy ở 99,1% độ chính xác.

Nghĩa là khoảng một trên bảy đến tám biến thể thật bị bỏ sót, kể cả khi làm cẩn thận. Với dự đoán kháng thuốc thì chấp nhận được, vì đột biến kháng thuốc tập trung ở những gen gióng tốt; với việc truy tìm toàn diện trên cả bộ gen thì không.

```calc
snp
```

### Các quy trình phân tích khác nhau ở những bước nào

Chưa có một quy trình phân tích nào được công nhận là tiêu chuẩn vàng cho phức hợp *M. tuberculosis* ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)). Ngoài ngưỡng độ sâu và tỷ lệ alen, các quy trình còn khác nhau ở những bước ít được nhắc đến:

- **Loại đoạn đọc trùng lặp (duplicate removal).** Bước này có thể ảnh hưởng lớn đến danh sách biến thể và tỷ lệ alen.
- **Gióng lại quanh vị trí thêm hoặc mất base (local realignment).** Bước này làm giảm số đa hình đơn nucleotide dương tính giả do gióng sai, nhưng ít được dùng trong các quy trình cho vi khuẩn lao.
- **Giới hạn phát hiện quần thể thiểu số.** Giới hạn được đề xuất dao động từ 10% đến 75% và phụ thuộc nhiều vào độ sâu.

Hệ gen vi khuẩn lao ít đa dạng và tích lũy đột biến chậm. Vì vậy chỉ vài đa hình đơn nucleotide gọi sai cũng có thể làm thay đổi kết luận về lây truyền, hoặc khiến một trường hợp tái phát nội sinh bị xếp nhầm thành tái nhiễm.

### Quy trình gọi biến thể bỏ sót bao nhiêu

Các con số độ chính xác công bố cho một quy trình phân tích phụ thuộc vào cách người ta dựng bộ dữ liệu để kiểm tra nó. Một nghiên cứu gần đây cho thấy sự phụ thuộc đó lớn đến mức nào ([Le Meur và cộng sự 2026](https://doi.org/10.1099/mgen.0.001829)).

**Cách kiểm tra cũ quá dễ.** Cách thông dụng là lấy bộ gen tham chiếu, chèn vào đó vài trăm vị trí thay thế base và vài chục biến thể thêm hoặc mất base, rồi tạo dữ liệu đọc giả từ bộ gen đó. Bộ gen nhân tạo kiểu này gióng khớp hoàn toàn với bộ gen tham chiếu, vì nó không có biến thể cấu trúc nào. Chạy ba quy trình phổ biến trên dữ liệu như vậy, độ chính xác trung bình bằng 1,0 và độ nhạy từ 96,8 đến 99,5 phần trăm.

**Chủng thật không giống như vậy.** Nhóm tác giả viết một công cụ tạo bộ gen nhân tạo có thêm các biến thể cấu trúc thật sự gặp ở chủng lâm sàng: dịch chuyển các phần tử IS*6110*, ba đoạn mất, các đoạn trình tự có ở chủng tổ tiên nhưng không có trong bộ gen tham chiếu, và một đoạn nhân đôi dài 150 kilobase. Khoảng cách trung bình giữa bộ gen nhân tạo và bộ gen tham chiếu khi đó là 0,56 phần trăm, gần bằng mức 0,5 phần trăm đo được ở các bộ gen tự nhiên.

**Chạy lại cùng ba quy trình trên bộ gen nhân tạo thực tế hơn, độ nhạy giảm rõ.** Độ nhạy trung bình của cả ba là 90,1 phần trăm, cụ thể là 89,8 phần trăm với TB-Profiler, 91,3 phần trăm với MTBseq và 91,9 phần trăm với Genotube. Nói cách khác, có tới khoảng một phần mười số biến thể thật không được báo cáo. Độ chính xác thì vẫn rất cao: khoảng 3 kết quả dương tính giả trên 600 biến thể thật.

**Các biến thể bị bỏ sót không rải đều.** Chúng tập trung ở vùng nhân đôi và ở hai bên những đoạn trình tự có trong mẫu nhưng không có trong bộ gen tham chiếu. Đây chính là cơ chế đã mô tả ở bài 04-05: khi đoạn đọc mang trình tự mà bộ gen tham chiếu không có, phần mềm gióng chúng lệch chỗ, và trình gọi biến thể không nhìn thấy những gì lẽ ra phải thấy.

Nghiên cứu còn một kết quả đáng chú ý về chính các nghiên cứu kiểm chuẩn: ngay cả công cụ gióng hai bộ gen hoàn chỉnh với nhau, vốn được dùng để định nghĩa "đâu là biến thể thật" trong nhiều bài kiểm chuẩn khác, cũng bỏ sót tới 7,5 phần trăm số biến thể.

Điều cần rút ra cho người đọc một bài báo kiểm chuẩn: hãy hỏi bộ dữ liệu chuẩn được dựng bằng cách nào, trước khi tin vào con số độ nhạy.

## Trong thực tế

- **Hãy đọc độ sâu và tỷ lệ allele, không chỉ đọc tên biến thể.** "Phát hiện *rpoB* S450L" mang ý nghĩa khác nhau khi 60 read và 95% so với khi 11 read và 38%.
- **Hãy đặc biệt thận trọng với indel trong gen kháng thuốc,** và xác nhận bằng phương pháp độc lập với những indel quan trọng làm thay đổi điều trị.
- **Cố định ngưỡng từ trước và ghi lại.** Chọn ngưỡng sau khi đã thấy kết quả là cách phòng xét nghiệm tạo ra những phát hiện không lặp lại được.
- **Biến thể vắng mặt vì không có độ phủ không phải là biến thể vắng mặt.** Báo cáo phải phân biệt "kiểu hoang dại" với "không đánh giá được".
- **Khi hai pipeline bất đồng, hãy so pile-up, đừng so danh sách biến thể.** Bất đồng hầu như luôn là chuyện ngưỡng, không phải chuyện sinh học.

```case
{"title": "Diễn giải một lần gọi biến thể", "start": "s1", "steps": {"s1": {"text": "Một báo cáo ghi rpoB S450L. Trang chi tiết cho thấy độ sâu 14, tỷ lệ allele thay thế 36%, độ sâu trung bình cả bộ gen 55 lần. Người bệnh chưa từng điều trị lao.", "choices": [{"label": "Báo kháng rifampicin", "next": "s2"}, {"label": "Báo là lần gọi hỗn hợp có thể xảy ra và yêu cầu xác nhận", "next": "s3"}, {"label": "Bỏ qua; tỷ lệ dưới 50%", "next": "s4"}]}, "s2": {"text": "Quá tự tin. Độ sâu 14 ở một vị trí mà cả bộ gen trung bình 55 lần tự nó đã là dấu hiệu cảnh báo, và 36% nằm đúng giữa vùng xám nơi nhiễm tạp và index hopping trú ngụ.", "choices": [{"label": "Xem lại", "next": "s3"}]}, "s3": {"text": "Đúng. Kiểm tra xem lần chạy đó có những mẫu nào, kiểm tra tỷ lệ nhiễm tạp, và xác nhận bằng kháng sinh đồ kiểu hình hoặc một xét nghiệm đích. Nếu đó là heteroresistance thật thì nó quan trọng về lâm sàng và không được bỏ qua.", "end": true}, "s4": {"text": "Nguy hiểm. Một quần thể kháng thiểu số thật chính là cách kháng rifampicin xuất hiện, và việc gạt bỏ nó vì chiếm chưa tới một nửa số read là cách biến một ca chữa được thành một ca đa kháng.", "choices": [{"label": "Xem lại", "next": "s3"}]}}}
```

## Ý chính

- Gọi biến thể là một quyết định trong điều kiện không chắc chắn, chi phối bởi độ sâu, tỷ lệ allele thay thế, chất lượng base và chất lượng gióng.
- SNP được gọi đáng tin; indel kém hơn; biến thể cấu trúc gần như không gọi được bằng short read.
- Kháng thuốc do *katG* thường phát sinh qua dịch khung hoặc mất đoạn, vốn là loại biến thể khó nhất với short read.
- Gọi biến thể bằng short read đạt tối đa khoảng 89% độ nhạy với trên 98,5% độ chính xác, nên khoảng một trên bảy đến tám biến thể thật bị bỏ sót.
- "Không phát hiện biến thể" và "không đánh giá được vị trí" là hai phát biểu khác nhau và phải được báo khác nhau.
- Trên bộ gen nhân tạo chỉ có thay thế base, ba quy trình phổ biến đạt độ nhạy 96,8 đến 99,5 phần trăm; trên bộ gen nhân tạo có cả biến thể cấu trúc, độ nhạy trung bình còn 90,1 phần trăm.
- Các biến thể bị bỏ sót tập trung ở vùng nhân đôi và hai bên những đoạn trình tự không có trong bộ gen tham chiếu, chứ không rải đều.

## Thuật ngữ chính

- **Trình gọi biến thể (Variant caller)** — phần mềm quyết định, theo từng vị trí, mẫu có khác bộ gen tham chiếu hay không.
- **Tỷ lệ allele thay thế (Alternate allele fraction)** — tỷ lệ read mang base khác tham chiếu.
- **Fixed và mixed (cố định và hỗn hợp)** — biến thể có ở gần như toàn bộ vi khuẩn, hay chỉ ở một phần.
- **Indel** — một đoạn thêm hoặc mất nhỏ.

## Đọc thêm

- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Walker TM và cộng sự. Whole-genome sequencing for prediction of Mycobacterium tuberculosis drug susceptibility and resistance: a retrospective cohort study. *Lancet Infect Dis* 2015 (correction *Lancet Infect Dis* 2018;18:21). [PMID 26116186](https://pubmed.ncbi.nlm.nih.gov/26116186/) · [DOI](https://doi.org/10.1016/S1473-3099(15)00062-6)
- Nimmo C và cộng sự. Dynamics of within-host Mycobacterium tuberculosis diversity and heteroresistance during treatment. *EBioMedicine* 2020 (correction *EBioMedicine* 2021;66:103295). [PMID 32361247](https://pubmed.ncbi.nlm.nih.gov/32361247/) · [DOI](https://doi.org/10.1016/j.ebiom.2020.102747)
- Le Meur A và cộng sự. Maketube: improving the benchmark of variant calling in clonal bacteria using realistic in silico genomes, the case of Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 43152855](https://pubmed.ncbi.nlm.nih.gov/43152855/) · [DOI](https://doi.org/10.1099/mgen.0.001829) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847011/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Alshehri AA. Interpreting antimicrobial resistance from bacterial whole-genome sequencing: prediction tools, database fragmentation, analytical trade-offs, and harmonized reporting. *Front Microbiol* 2026. [PMID 42807760](https://pubmed.ncbi.nlm.nih.gov/42807760/) · [DOI](https://doi.org/10.3389/fmicb.2026.1849165) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13617433/)
- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13463831/)
