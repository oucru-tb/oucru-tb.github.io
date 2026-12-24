# Nhiễm tạp và NTM trong dữ liệu giải trình tự

> Read nhiễm tạp không hỏng một cách lặng lẽ. Chúng gióng sai và bịa ra biến thể.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-03
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một lần chạy giải trình tự chứa mọi thứ có trong ống: sinh vật bạn cần, bất cứ thứ gì khác trong bệnh phẩm, bất cứ thứ gì trong hóa chất, và bất cứ thứ gì trôi sang từ giếng bên cạnh trên flow cell. Pipeline không biết phân biệt. Nó gióng những gì được đưa cho.

Read từ sinh vật khác không đơn giản là không gióng được. Một số sẽ gióng, một cách không hoàn hảo, vào phần nào đó của bộ gen tham chiếu *M. tuberculosis* mà chúng giống nhất, và trình gọi biến thể trung thực báo những chỗ lệch đó là SNP.

## Khái niệm

### Tệ đến mức nào

Goig và cộng sự lọc read nhiễm tạp từ hơn 4.000 mẫu vi khuẩn thuộc 20 nghiên cứu. Kết luận rất thẳng: nhiễm tạp là phổ biến, và chỉ nhiễm nhẹ cũng đủ đưa vào **hàng trăm SNP dương tính giả và âm tính giả**. Âm tính giả cũng xuất hiện, vì read nhiễm tạp chồng lên một vị trí biến thể thật sẽ pha loãng tỷ lệ allele thay thế xuống dưới ngưỡng gọi.

Với *M. tuberculosis*, điều này quan trọng ở ba chỗ:

- **Gọi kháng thuốc.** Một SNP giả trong gen kháng thuốc tạo ra báo cáo kháng thuốc sai. Một SNP thật bị pha loãng tạo ra báo cáo nhạy cảm sai.
- **Phân tích lây truyền.** Hàng trăm SNP giả đẩy một cặp thật sự có liên hệ vượt qua mọi ngưỡng hợp lý, và ổ dịch biến mất.
- **Gọi lineage.** Lineage được gán từ các SNP đặc trưng, và SNP giả có thể đặt chủng lên nhánh sai.

### Bốn nguồn, bốn dấu hiệu

| Nguồn | Dấu hiệu điển hình trong dữ liệu |
| --- | --- |
| **Mycobacteria không lao (NTM)** trong bệnh phẩm | Gióng một phần với nhiều điểm lệch; nguy hiểm nhất, vì NTM thật sự là họ hàng |
| **Vi hệ khoang miệng và hô hấp** | Tỷ lệ gióng chung thấp; phần lớn read không phân loại được hoặc rõ ràng thuộc chi khác |
| **Nhiễm tạp từ hóa chất ("kitome")** | Cùng một sinh vật xuất hiện ở mức thấp đều đặn trên cả lô, kể cả mẫu chứng âm |
| **Index hopping / nhiễu chéo** giữa các mẫu trên cùng flow cell | Một lượng nhỏ read khớp với mẫu *M. tuberculosis* khác trong cùng lần chạy; trông giống heteroresistance |

Nguồn cuối cùng đáng được nhấn mạnh. Index hopping tạo ra read thật sự là *M. tuberculosis*, nên không bộ lọc phân loại học nào loại được. Đây là nguyên nhân phổ biến nhất của một biến thể tần suất thấp bí ẩn mà không lặp lại được.

### Vì sao NTM là trường hợp khó nhất

*Mycobacterium abscessus*, *M. avium* và các loài khác chia sẻ lượng trình tự đáng kể với *M. tuberculosis*. Một read từ NTM có thể gióng vào bộ gen tham chiếu MTBC với độ tương đồng 90%, tức là kém, nhưng chưa đủ kém để bị một aligner dễ dãi loại bỏ.

Chuyện này thường gặp trên lâm sàng. Một người bệnh giãn phế quản có thể bị NTM cư trú đồng thời mắc lao. Chủng nuôi cấy có thể chứa cả hai. Trình tự khi đó cũng chứa cả hai.

```media
{"items": [{"kind": "image", "src": "media/contaminant-false-variants.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053099/", "title": "Đoạn đọc của vi khuẩn khác gióng nhầm vào bộ gen M. tuberculosis (a) và số biến thể sai do nhiễm tạp gây ra (b)", "note": "Hình a: đoạn đọc của các loài mycobacteria khác (trái) phủ gần khắp bộ gen tham chiếu, trong khi các vi khuẩn không thuộc chi này (phải) chỉ phủ một số ít vùng. Hình b: cột đỏ là biến thể dương tính giả, trục tung theo thang logarit. Lọc theo phân loại loài (hàng trên) giảm phần lớn lỗi này.", "credit": "Goig GA et al., BMC Biol 2020;18:24, Figure 4. CC BY 4.0.", "w": 772, "h": 700}]}
```

```match
{"prompt": "Ghép quan sát với nguyên nhân khả dĩ nhất", "pairs": [["Tỷ lệ gióng 55%, phần lớn read không gióng được là Streptococcus và Prevotella", "Vi hệ khoang miệng trong mẫu đờm trực tiếp"], ["Cùng một sinh vật ở mức thấp trong mọi mẫu của lần chạy, kể cả mẫu trắng", "Nhiễm tạp từ hóa chất"], ["Một biến thể chiếm 3% trùng với mẫu ở giếng bên cạnh", "Index hopping"], ["Gióng loang lổ với các điểm lệch cụm lại ở gen bảo tồn", "Mycobacteria không lao"]]}
```

### Một pipeline biết đề phòng nhiễm tạp làm gì

1. **Phân loại read theo phân loại học** trước khi gióng, dùng công cụ so từng read với một cơ sở dữ liệu nhiều bộ gen thay vì một bộ gen tham chiếu.
2. **Chỉ giữ read được gán cho MTBC** (hoặc cả read chưa phân loại, tùy chính sách, và chính sách đó phải được nêu rõ).
3. **Ghi lại tỷ lệ bị loại.** Mẫu bị loại 40% read là một loại mẫu khác hẳn so với mẫu chỉ bị loại 2%.
4. **Đánh trượt mẫu** nếu còn lại quá ít, thay vì phân tích phần sót lại.
5. **Chạy mẫu chứng âm trên mọi lô** và giải trình tự chúng. Mẫu trắng mà cho ra read sẽ cho bạn biết hóa chất của mình chứa gì.

Goig và cộng sự cho thấy việc loại read nhiễm tạp bằng công cụ phân loại học giúp gọi biến thể chính xác hơn, trên cả dữ liệu thật lẫn mô phỏng. Đây nay là thực hành chuẩn, và một pipeline không có bước này nên được coi là chưa thẩm định.

```calc
mono
```

### Một ví dụ gần đây, và một chỉ số dễ gây nhầm

Một nghiên cứu về giải trình tự trực tiếp từ đờm cho thấy nhiễm tạp xảy ra như thế nào trong thực tế ([Walter và cộng sự 2026](https://doi.org/10.1099/mgen.0.001806)). Nhóm tác giả xử lý bảy cặp mẫu gồm đờm và chủng nuôi cấy của cùng người bệnh. Ở mẫu nuôi cấy, trung bình 92 phần trăm số đoạn đọc thuộc về vi khuẩn lao. Ở mẫu đờm sau bắt giữ lai, tỷ lệ đó chỉ còn 48 phần trăm, và **bốn trong bảy mẫu có hơn một phần tư số đoạn đọc thuộc chi *Pseudomonas***, chủ yếu là *Pseudomonas fluorescens*, một vi khuẩn môi trường thường gặp.

Hậu quả đo được rất rõ: độ bao phủ trung bình của bốn mẫu bị nhiễm tạp nặng là 120 lần, so với 1.980 lần ở các mẫu còn lại. Khi lượng DNA đích ít, vi khuẩn khác cạnh tranh ngay ở bước làm giàu.

**Phát hiện quan trọng nhất là về cách phát hiện nhiễm tạp.** Sau bước lọc theo phân loại học, tỷ lệ đoạn đọc gióng được vào hệ gen vi khuẩn lao vẫn cao ở cả những mẫu nhiễm tạp nặng, khoảng 95 phần trăm. Nói cách khác, **tỷ lệ gióng được không phải là chỉ số phát hiện nhiễm tạp**. Một mẫu hỏng vẫn có thể cho ra con số kiểm soát chất lượng đẹp. Cần một bộ lọc ở mức mẫu, dựa trên thành phần phân loại học của toàn bộ dữ liệu đọc, chứ không dựa vào tỷ lệ gióng.

**Phần nhiễu còn sót lại đi đâu.** Ở các mẫu nhiễm tạp, biến thể tần suất thấp còn lại sau khi lọc tập trung ở gen *rrs*, tức gen 16S, vốn được bảo tồn giữa vi khuẩn lao và *Pseudomonas*. Đoạn đọc từ vi khuẩn khác gióng được vào chính gen này, và trình gọi biến thể báo các điểm lệch đó là biến thể thật. Nhóm tác giả đề nghị loại các gen bảo tồn giữa các loài, như *rrs*, khỏi bước nhận biến thể khi làm giải trình tự không qua nuôi cấy.

Điểm này đáng ghi nhớ vì *rrs* cũng là gen liên quan kháng aminoglycoside. Một kết quả bất thường ở *rrs* trong mẫu không qua nuôi cấy cần được kiểm tra xem có phải do nhiễm tạp hay không, trước khi được đọc là kháng thuốc.

## Trong thực tế

- **Hãy giải trình tự cả mẫu trắng.** Nó chỉ tốn một phần nhỏ flow cell và là cách duy nhất để mô tả nền nhiễm tạp hóa chất của chính bạn.
- **Báo tỷ lệ nhiễm tạp cùng mọi kết quả.** Nó thuộc về cùng chỗ với chỉ số độ sâu và độ rộng.
- **Coi tín hiệu NTM bất ngờ là một phát hiện lâm sàng, không chỉ là vấn đề kỹ thuật.** Nó có thể chính là chẩn đoán.
- **Hãy nghi ngờ biến thể tần suất thấp khớp với mẫu bên cạnh trên flow cell.** Trước khi gọi heteroresistance, hãy xem lần chạy đó còn những mẫu nào.
- **Đừng nâng ngưỡng để nhiễm tạp biến mất.** Nâng ngưỡng gọi biến thể sẽ giấu đi cả dương tính giả lẫn biến thể thiểu số thật.

```reveal
{"prompt": "Một chủng trong điều tra ổ dịch khác phần còn lại của cụm 180 SNP. Phòng xét nghiệm tin chắc mối liên hệ dịch tễ là có thật. Bạn kiểm tra gì trước?", "answer": "Tỷ lệ nhiễm tạp và các chỉ số gióng của riêng mẫu đó. Hàng trăm SNP giả là dấu hiệu kinh điển của nhiễm tạp, và 180 nằm ngoài xa khoảng đa dạng thật trong một ổ dịch, vốn thường dưới 12 SNP. Hãy cho mẫu chạy lại qua bộ lọc phân loại học và gọi lại biến thể trước khi kết luận mối liên hệ dịch tễ là sai."}
```

## Ý chính

- Read nhiễm tạp không chỉ đơn giản là không gióng được; chúng gióng một cách tồi và sinh ra biến thể giả.
- Chỉ nhiễm tạp nhẹ cũng có thể đưa vào hàng trăm SNP dương tính giả và âm tính giả.
- Bốn nguồn là NTM, vi hệ khoang miệng, nền hóa chất và index hopping; chỉ ba nguồn đầu bị bộ lọc phân loại học loại bỏ.
- Index hopping tạo ra read *M. tuberculosis* thật từ một mẫu khác và giả dạng heteroresistance.
- Pipeline không có bước lọc phân loại học, không ghi tỷ lệ nhiễm tạp và không giải trình tự mẫu chứng âm nên được coi là chưa thẩm định.
- Trong bảy mẫu đờm giải trình tự trực tiếp, bốn mẫu có hơn một phần tư số đoạn đọc thuộc Pseudomonas, và độ bao phủ giảm từ khoảng 1.980 lần xuống 120 lần.
- Tỷ lệ đoạn đọc gióng được vẫn cao ở mẫu nhiễm tạp nặng, nên không dùng được làm chỉ số phát hiện nhiễm tạp.
- Nhiễu còn sót lại tập trung ở gen rrs, vốn được bảo tồn giữa các loài và cũng là gen liên quan kháng aminoglycoside.

## Thuật ngữ chính

- **Bộ phân loại học (Taxonomic classifier)** — phần mềm gán mỗi read cho một sinh vật bằng cách so với nhiều bộ gen tham chiếu.
- **Kitome** — nền DNA vi sinh vật có sẵn trong hóa chất tách chiết và dựng thư viện.
- **Index hopping** — read bị gán nhầm cho mẫu khác do lỗi ở mã vạch mẫu.
- **Tỷ lệ allele thay thế (Alternate allele fraction)** — tỷ lệ read tại một vị trí mang base khác bộ gen tham chiếu.

## Đọc thêm

- Goig GA và cộng sự. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Kohl TA và cộng sự. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Walter KS và cộng sự. Optimizing culture-free approaches to recover high-quality Mycobacterium tuberculosis genomic variation. *Microb Genom* 2026. [PMID 42611044](https://pubmed.ncbi.nlm.nih.gov/42611044/) · [DOI](https://doi.org/10.1099/mgen.0.001806) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13485273/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Murthy MK và cộng sự. Diagnosis of nontuberculous mycobacterial infections using genomics and artificial intelligence-machine learning approaches: scope, progress and challenges. *Front Microbiol* 2025. [PMID 40969435](https://pubmed.ncbi.nlm.nih.gov/40969435/) · [DOI](https://doi.org/10.3389/fmicb.2025.1665685)
- Alshehri AA. Interpreting antimicrobial resistance from bacterial whole-genome sequencing: prediction tools, database fragmentation, analytical trade-offs, and harmonized reporting. *Front Microbiol* 2026. [PMID 42807760](https://pubmed.ncbi.nlm.nih.gov/42807760/) · [DOI](https://doi.org/10.3389/fmicb.2026.1849165)
