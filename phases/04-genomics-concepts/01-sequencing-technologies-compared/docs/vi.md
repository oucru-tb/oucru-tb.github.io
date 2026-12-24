# So sánh các công nghệ giải trình tự

> Hai hóa học hỏng ở những chỗ khác nhau, nên phòng xét nghiệm thường dùng cả hai.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 02-03
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phòng xét nghiệm tham chiếu được cấp kinh phí mua một máy giải trình tự. Catalogue có những máy chênh nhau một trăm lần về giá, một nghìn lần về sản lượng, và mười lần về tỷ lệ lỗi. Tất cả đều ghi "whole genome giải trình tự". Chúng không nói về cùng một thứ.

Chọn sai thì tốn kém và khó sửa, vì máy sai sẽ hỏng một cách lặng lẽ: dữ liệu vẫn ra, pipeline vẫn chạy, và kết quả sai một cách tinh vi.

## Khái niệm

### Hai hóa học, hai kiểu hỏng

| | **Short read** (đọc ngắn, Illumina và tương tự) | **Long read** (đọc dài, Oxford Nanopore, PacBio) |
| --- | --- | --- |
| Chiều dài read | 100 đến 300 base | 10.000 đến trên 100.000 base |
| Tỷ lệ lỗi mỗi base | rất thấp (~0,1%) | cao hơn, tập trung ở homopolymer |
| Kiểu lỗi | chủ yếu thay thế base | chủ yếu thêm hoặc mất base |
| Chi phí mỗi bộ gen | thấp khi chạy theo lô | thấp mỗi lần chạy, nhưng mỗi lần chạy ít mẫu |
| Thời gian ra kết quả | vài giờ đến vài ngày, theo lô | vài phút đến vài giờ, từng mẫu một |
| Điểm yếu | vùng lặp dài hơn read | độ chính xác từng base ở đoạn homopolymer |

Điểm mấu chốt là hai công nghệ **hỏng ở những chỗ khác nhau**, nên chúng bổ sung cho nhau chứ không thay thế nhau.

### Vì sao chiều dài read quan trọng với *M. tuberculosis*

Bộ gen dài 4,4 Mb và khoảng 10% là vùng lặp: họ gen PE/PPE, các bản sao IS*6110*, và nhiều đoạn nhân đôi. Một read 150 base nằm trọn trong vùng lặp thì không thể xác định được vị trí. Một read 20.000 base bắc qua vùng lặp và chạm vào trình tự duy nhất ở cả hai đầu thì xác định được.

Đó là lý do pipeline short read che (mask) các vùng lặp (xem bài 04-07), còn pipeline long read thì không cần.

```media
{"items": [{"kind": "image", "src": "media/short-vs-long-read-coverage.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9932330/", "title": "Phần bộ gen M. tuberculosis được bao phủ khi giải trình tự bằng đoạn đọc ngắn, đoạn đọc dài và phối hợp cả hai", "note": "Màu vàng là đoạn đọc ngắn, màu xanh là đoạn đọc dài, màu đỏ là phối hợp. Trong biểu đồ tròn B, vạch đen là nơi thiếu độ phủ. Vòng đoạn đọc ngắn có nhiều vạch nhất, phần lớn nằm ở các gen PE/PPE (chữ đỏ).", "credit": "Di Marco F et al., Front Microbiol 2023;14:1104456, Figure 2. CC BY 4.0.", "w": 1400, "h": 827}]}
```

### Vì sao kiểu lỗi quan trọng

Dự đoán kháng thuốc dựa trên từng base. Một lỗi thay thế base tạo ra đột biến *rpoB* giả sẽ cho báo cáo "kháng rifampicin" sai. Một lỗi thêm/mất base trong đoạn homopolymer của *katG* tạo ra dịch khung giả, và cũng được đọc thành kháng thuốc.

Short read ít mắc lỗi thay thế hơn nhiều, nên vẫn là chuẩn cho dự đoán kháng thuốc. Hóa học nanopore hiện nay đã thu hẹp khoảng cách đáng kể, nhưng kiểu lỗi vẫn khác.

### Độ sâu, không chỉ chiều dài

**Độ sâu bao phủ (Depth of coverage)** là trung bình có bao nhiêu read phủ lên mỗi base. Với *M. tuberculosis*, hầu hết các nhóm nhắm tối thiểu 30 đến 50 lần, và không có đoạn dài nào dưới khoảng 10 lần. Thấp hơn thì không phân biệt được biến thể thiểu số thật với lỗi giải trình tự.

Một lần chạy long read với độ sâu 15 lần kém hơn một lần chạy short read với độ sâu 60 lần khi gọi kháng thuốc, dù chiều dài read trông ấn tượng đến đâu.

```match
{"prompt": "Ghép công nghệ với việc nó phù hợp nhất", "pairs": [["Dự đoán kháng thuốc thường quy từ nuôi cấy", "Short read"], ["Xác định vị trí chèn của IS6110", "Long read"], ["Một bộ gen tham chiếu hoàn chỉnh, khép kín", "Long read"], ["Phát hiện quần thể kháng chiếm 5%", "Short read ở độ sâu cao"]]}
```

### Có nuôi cấy hay không

Trục thứ ba, mà catalogue không quảng cáo, là máy có làm việc được với lượng DNA *M. tuberculosis* rất nhỏ trong bệnh phẩm hay không. Votintseva và cộng sự tách DNA trực tiếp từ 40 bệnh phẩm hô hấp soi dương tính và thu được đủ dữ liệu để dự đoán kháng thuốc ở 24 mẫu (62%), mọi dự đoán đều khớp với kiểu hình của phòng xét nghiệm tham chiếu. Trên MinION, họ báo cáo định danh và gọi được kháng pyrazinamide trong 7,5 giờ.

Đó là kết quả thật, và cũng là lời cảnh báo: 62% không phải 100%, và cả 40 mẫu đều soi dương tính. Bài 04-02 bàn kỹ chuyện này.

### Hai công nghệ cho cùng một câu trả lời đến mức nào

Một nghiên cứu thẩm định tại bệnh viện đã chạy song song hai công nghệ trên cùng các ống nuôi cấy MGIT dương tính, tổng cộng 264 ống, trong đó 240 ống có dữ liệu của cả hai bên ([Baker và cộng sự 2026](https://doi.org/10.1128/spectrum.01402-26)).

Ở mức kết luận, hai công nghệ gần như trùng nhau. Định danh loài khớp ở 98,3 phần trăm số mẫu, trên 21 loài khác nhau. Trên 42 hệ gen vi khuẩn lao, kết quả gán dòng khớp hoàn toàn. Khoảng cách SNP tính chéo giữa hai nền tảng trung bình là 0,3, với 81 phần trăm số mẫu cho kết quả giống hệt nhau, và mức chênh lớn nhất là 7 vị trí.

Nói cách khác, với câu hỏi "đây là loài gì, dòng nào, có gần chủng kia không", việc chọn công nghệ gần như không làm thay đổi câu trả lời.

**Khác biệt nằm ở những chỗ khác.** Nghiên cứu đó cũng cho thấy một sai sót hệ thống ở phía nanopore, được bàn trong bài 07-02, và một khác biệt thực hành quan trọng hơn: lượng DNA thu được. Với quy trình tách chiết cũ, 66 phần trăm số mẫu không đạt mức DNA cần cho phương pháp chuẩn bị thư viện không dùng PCR; quy trình tối ưu nâng nồng độ trung vị từ khoảng 0,5 lên 12,4 nanogram mỗi microlit.

**Điểm cần rút ra khi chọn mua máy.** Phần quyết định được hay không thường không phải là hóa học giải trình tự, mà là các bước trước đó: tách chiết DNA, lượng DNA thu được, và thời gian từ lúc ống nuôi cấy dương tính đến lúc có kết quả. Trong nghiên cứu này, định danh loài có được sau 6 giờ ở 98,3 phần trăm số mẫu, và chính con số đó mới là thứ thay đổi cách làm việc của phòng xét nghiệm.

### Trục thứ tư: lượng DNA đích mà phương pháp cần có

Khi làm việc trực tiếp trên bệnh phẩm, thông số quyết định không phải chiều dài đoạn đọc mà là lượng DNA vi khuẩn lao tối thiểu cần có. Một nghiên cứu chạy song song hai cách tiếp cận trên cùng 96 mẫu đờm đo được hai ngưỡng khác nhau rõ rệt: giải trình tự đích hoạt động từ khoảng 10 bản sao hệ gen, còn giải trình tự toàn hệ gen trực tiếp cần khoảng 100 bản sao ([Iannucci và cộng sự 2026](https://doi.org/10.1186/s13073-026-01726-7)). Chênh lệch mười lần này quyết định bao nhiêu phần trăm số người bệnh có thể được làm xét nghiệm, và nó không xuất hiện trong bất kỳ bảng thông số kỹ thuật nào của máy. Bài 04-11 bàn kỹ phép đánh đổi này.

## Trong thực tế

- **Hỏi xem phòng xét nghiệm sẽ giải trình tự cái gì.** Chỉ chủng nuôi cấy, hay cả bệnh phẩm trực tiếp? Câu trả lời này thu hẹp lựa chọn hơn mọi thông số kỹ thuật.
- **Tính theo lô, không tính theo giá niêm yết.** Một lần chạy short read chỉ rẻ khi lấp đầy được. Phòng xét nghiệm làm bốn chủng một tuần sẽ mất một tháng mới đầy flow cell, hoặc phải trả tiền cho lần chạy gần như trống.
- **Hỏi về dịch vụ, không chỉ hóa học.** Ở nhiều nơi, ràng buộc thật sự là nhập khẩu hóa chất, dây chuyền lạnh và kỹ thuật viên sửa được máy, chứ không phải độ chính xác base-calling.
- **Luôn đọc độ sâu.** Báo cáo không ghi độ sâu trung bình và tỷ lệ bộ gen được bao phủ thì không diễn giải được.
- **Đừng hiểu "long read" là "tốt hơn".** Để xác định kháng thuốc từ nuôi cấy, tính đến năm 2026, short read ở độ sâu đủ vẫn là lựa chọn chủ lực.

```reveal
{"prompt": "Một đồng nghiệp nói lần chạy nanopore mới cho read trung bình 98 kb và lắp ráp sạch, nên phòng xét nghiệm hãy bỏ Illumina cho báo cáo kháng thuốc thường quy. Bạn hỏi gì trước?", "answer": "Độ sâu bao phủ trung bình là bao nhiêu, và tỷ lệ lỗi thêm/mất base ở homopolymer của hóa học và base-caller này là bao nhiêu? Lắp ráp liền mạch không nói gì về độ chính xác từng base, trong khi dự đoán kháng thuốc phụ thuộc vào từng base. Cũng nên hỏi đã chạy bao nhiêu chủng và kết quả kháng thuốc có được so với kiểu hình chưa."}
```

## Ý chính

- Short read và long read hỏng ở những chỗ khác nhau: short read không bắc qua được vùng lặp, long read mắc nhiều lỗi thêm/mất base ở homopolymer.
- Khoảng 10% bộ gen *M. tuberculosis* là vùng lặp, nên pipeline short read phải che những vùng mà long read giải quyết được.
- Độ sâu bao phủ, thường từ 30 đến 50 lần trở lên, quan trọng ngang chiều dài read khi gọi kháng thuốc.
- Giải trình tự trực tiếp từ bệnh phẩm là khả thi nhưng chưa trọn vẹn: trong nghiên cứu Oxford, 24 trên 40 mẫu soi dương tính (62%) cho dự đoán kháng thuốc đầy đủ.
- Máy phù hợp phụ thuộc vào số mẫu, chuỗi cung ứng và bảo trì ít nhất ngang với hóa học.
- Trên 240 ống nuôi cấy có dữ liệu của cả hai công nghệ, định danh loài khớp 98,3 phần trăm và khoảng cách SNP tính chéo trung bình là 0,3.
- Yếu tố quyết định thường là bước tách chiết DNA và thời gian trả kết quả, chứ không phải hóa học giải trình tự.

## Thuật ngữ chính

- **Read** — một đoạn trình tự liên tục do máy tạo ra.
- **Độ sâu bao phủ (Depth of coverage)** — bao nhiêu read phủ lên một base.
- **Homopolymer** — chuỗi lặp cùng một base, ví dụ GGGGGG, khó đo đúng chiều dài.
- **Base-caller** — phần mềm chuyển tín hiệu thô thành chữ cái; trên nanopore nó được cập nhật thường xuyên và làm thay đổi độ chính xác.

## Đọc thêm

- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Votintseva AA và cộng sự. Same-day diagnostic and surveillance data for tuberculosis via whole-genome sequencing of direct respiratory samples. *J Clin Microbiol* 2017. [PMID 28275074](https://pubmed.ncbi.nlm.nih.gov/28275074/) · [DOI](https://doi.org/10.1128/JCM.02483-16)
- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Phelan JE và cộng sự. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019. [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Baker CS và cộng sự. Validation of an optimized Oxford Nanopore sequencing workflow versus Illumina for mycobacteria from primary MGIT culture. *Microbiol Spectr* 2026. [PMID 42622428](https://pubmed.ncbi.nlm.nih.gov/42622428/) · [DOI](https://doi.org/10.1128/spectrum.01402-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13689354/)
- Iannucci I và cộng sự. Towards culture-free sequencing of Mycobacterium tuberculosis: evaluating new targeted and whole-genome approaches for genotyping and drug resistance profiling. *Genome Med* 2026. [PMID 42482138](https://pubmed.ncbi.nlm.nih.gov/42482138/) · [DOI](https://doi.org/10.1186/s13073-026-01726-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13670635/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Wang M. Nanopore Sequencing in Mycobacterial Diagnostics: Clinical and Laboratory Roles of mNGS and tNGS. *Diagnostics (Basel)* 2026. [PMID 42351509](https://pubmed.ncbi.nlm.nih.gov/42351509/) · [DOI](https://doi.org/10.3390/diagnostics16121850)
- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093)
