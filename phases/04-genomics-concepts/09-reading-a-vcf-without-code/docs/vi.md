# Đọc tệp VCF mà không cần lập trình

> Tệp VCF không ghi chữ "kháng thuốc". Nó ghi mẫu khác hệ gen tham chiếu ở đâu, và quy trình phân tích tin kết quả đó đến mức nào.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-06
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một đồng nghiệp gửi tệp `isolate_4471.vcf` và hỏi chủng này có kháng thuốc hay không. Mở tệp ra thấy phần đầu gồm bốn mươi dòng bắt đầu bằng `##`, tiếp theo là một bảng với các cột CHROM, POS, ID, REF, ALT, QUAL, FILTER, INFO, FORMAT.

Trong tệp không có chỗ nào ghi "kháng thuốc". Nhưng mọi thông tin cần để trả lời câu hỏi đều nằm trong đó, và có thể đọc được mà không cần viết một dòng lệnh nào.

## Khái niệm

Tệp VCF (Variant Call Format, định dạng ghi biến thể) liệt kê các vị trí mà mẫu khác với hệ gen tham chiếu, và chỉ liệt kê những vị trí đó. Các vị trí giống hệ gen tham chiếu không xuất hiện trong tệp. Một tệp VCF của một chủng *M. tuberculosis* thường có từ 500 đến 2.000 dòng.

```media
{"items": [{"kind": "image", "src": "media/vcf-example.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3137218/", "title": "Ví dụ một tệp VCF: phần đầu tệp, phần dữ liệu và cách ghi từng loại biến thể", "note": "Phần a chỉ ra ranh giới giữa phần đầu tệp (bắt đầu bằng ##) và phần dữ liệu. Các phần b đến f đặt trình tự gióng cạnh cách ghi tương ứng trong tệp. Ví dụ dùng bộ gen người và hai mẫu lưỡng bội; tệp của M. tuberculosis có cùng cấu trúc.", "credit": "Danecek P et al., Bioinformatics 2011;27:2156-2158, Figure 1. CC BY-NC 2.5.", "w": 642, "h": 554}]}
```

### Phần đầu tệp

Mọi dòng bắt đầu bằng `##` là siêu dữ liệu. Ba dòng cần chú ý:

- `##reference=` cho biết hệ gen tham chiếu. Với *M. tuberculosis*, giá trị này phải là H37Rv, mã số NC_000962.3. Nếu là hệ gen khác, các tọa độ sẽ không khớp với danh mục đột biến đã công bố và toàn bộ phân tích phía sau không còn đáng tin.
- `##contig=<ID=...,length=4411532>` xác nhận nhiễm sắc thể và chiều dài. Hệ gen H37Rv dài 4.411.532 cặp base.
- Các dòng `##FILTER=<ID=...>` định nghĩa các nhãn lọc được dùng trong bảng bên dưới.

Dòng duy nhất bắt đầu bằng `#CHROM` là dòng tiêu đề cột của bảng.

### Tám cột cố định

| Cột | Nội dung | Điều cần kiểm tra |
| --- | --- | --- |
| CHROM | tên nhiễm sắc thể | với lao chỉ có một giá trị |
| POS | vị trí trên hệ gen tham chiếu, đánh số từ 1 | đối chiếu với danh mục đột biến |
| ID | mã định danh, thường là `.` | bỏ qua |
| REF | base hoặc chuỗi base trong hệ gen tham chiếu | |
| ALT | base hoặc chuỗi base trong mẫu này | |
| QUAL | mức tin cậy rằng có biến thể tại vị trí này | giá trị càng cao càng tốt |
| FILTER | `PASS`, hoặc tên bộ lọc mà vị trí này không đạt | mọi giá trị khác `PASS` đều cần tìm nguyên nhân |
| INFO | các cặp khóa=giá trị mô tả vị trí | độ sâu và tỷ lệ alen nằm ở đây |

Sau các cột này là cột FORMAT và một cột cho mỗi mẫu, chứa kiểu gen và độ sâu của từng mẫu.

### Ba trường trả lời phần lớn câu hỏi

- **DP, độ sâu.** Số đoạn đọc bao phủ vị trí này. Dưới khoảng 10 thì kết quả gọi biến thể không đáng tin; giải trình tự lao thông thường cho 50 đến 100.
- **AF hoặc AD, tỷ lệ alen hoặc độ sâu từng alen.** Tỷ lệ các đoạn đọc mang base thay thế. Giá trị gần 1,0 nghĩa là toàn bộ quần thể mang biến thể đó. Giá trị khoảng 0,3 nghĩa là quần thể hỗn hợp, và đây chính là nơi kháng thuốc dị hợp và nhiễm hỗn hợp xuất hiện (bài 04-08).
- **FILTER.** Một kết quả gọi biến thể mang nhãn khác `PASS` đã bị quy trình phân tích đánh dấu. Các nhãn thường gặp là độ sâu thấp, chất lượng thấp, lệch mạch, hoặc vị trí nằm trong vùng lặp bị che (bài 04-07).

### Đọc một dòng cụ thể

```
NC_000962.3  761155  .  C  T  4821  PASS  DP=87;AF=1.00
```

Vị trí 761.155, hệ gen tham chiếu là C, mẫu này là T, có 87 đoạn đọc và tất cả đều mang T, đạt mọi bộ lọc. Vị trí 761.155 nằm trong gen *rpoB*, và thay đổi này chính là đột biến tại codon 450 liên quan đến kháng rifampicin. Câu kết luận mà TB-Profiler hiển thị chính là được tạo ra từ dòng này.

Một dòng khác:

```
NC_000962.3  2155168  .  C  G  310  PASS  DP=64;AF=0.28
```

Vị trí 2.155.168 nằm trong gen *katG*. 28% trong số 64 đoạn đọc mang base thay thế. Đây là một quần thể kháng thuốc thiểu số, và xét nghiệm kiểu hình trên một khuẩn lạc đơn lẻ rất có thể vẫn báo còn nhạy cảm.

### Vì sao cùng một mẫu cho hai tệp VCF khác nhau

Cột FILTER không có nghĩa cố định. Nó mang nghĩa mà quy trình phân tích tạo ra tệp đó đặt cho nó, và các quy trình đặt ngưỡng khác nhau. Một nghiên cứu kiểm chuẩn đã ghi lại rõ các ngưỡng mà ba quy trình thông dụng dùng ([Le Meur và cộng sự 2026](https://doi.org/10.1099/mgen.0.001829)):

| Quy trình | Yêu cầu để giữ một biến thể |
| --- | --- |
| MTBseq | ít nhất 75 phần trăm số đoạn đọc mang biến thể, và ít nhất 4 đoạn đọc mỗi chiều |
| TB-Profiler | ít nhất 90 phần trăm số đoạn đọc mang biến thể, và ít nhất 3 đoạn đọc mỗi chiều |
| Genotube | ít nhất 80 phần trăm số đoạn đọc mang biến thể, tối thiểu 5 đoạn đọc, chất lượng trên 30 |

Hãy đọc lại cột AF trong ví dụ ở trên dưới ánh sáng của bảng này. Một biến thể có tỷ lệ alen 0,85 sẽ được MTBseq và Genotube giữ lại nhưng bị TB-Profiler loại, vì ngưỡng của TB-Profiler là 0,90. Cùng một mẫu, cùng một dữ liệu đọc, hai kết luận khác nhau, và không bên nào sai về mặt kỹ thuật.

Điều này giải thích ba hiện tượng mà người đọc tệp VCF hay gặp:

- **Một biến thể có trong tệp này mà không có trong tệp kia.** Nguyên nhân thường là ngưỡng tỷ lệ alen, không phải lỗi giải trình tự.
- **Số biến thể tổng cộng chênh nhau.** Ngưỡng chặt hơn cho ít biến thể hơn và ít kết quả giả hơn, kèm theo bỏ sót nhiều hơn, đúng như đánh đổi đã nêu ở bài 04-07.
- **Một biến thể kháng thuốc tần suất trung gian biến mất khi đổi quy trình.** Đây là trường hợp nguy hiểm nhất, vì nó liên quan trực tiếp tới kháng thuốc dị thể ở bài 04-08.

Vì vậy, khi đọc một tệp VCF, phần đầu tệp và tên quy trình phân tích quan trọng ngang phần dữ liệu. Nếu định so hai tệp với nhau, hãy kiểm tra hai tệp đó được tạo ra bằng cùng một quy trình và cùng một bộ ngưỡng, hoặc chấp nhận rằng khác biệt tìm thấy có thể chỉ phản ánh cấu hình phần mềm.

### Một tệp VCF đẹp vẫn có thể đến từ một mẫu hỏng

Có một giới hạn mà bản thân tệp VCF không bộc lộ: tệp chỉ cho biết quy trình phân tích đã kết luận gì, không cho biết dữ liệu đọc ban đầu chứa những gì. Trong một nghiên cứu giải trình tự trực tiếp từ đờm, các mẫu bị vi khuẩn môi trường lấn át vẫn có tỷ lệ đoạn đọc gióng được vào hệ gen vi khuẩn lao khoảng 95 phần trăm sau bước lọc theo phân loại học ([Walter và cộng sự 2026](https://doi.org/10.1099/mgen.0.001806)). Nghĩa là chỉ số kiểm soát chất lượng thường được in kèm báo cáo vẫn đẹp, trong khi phần lớn dữ liệu gốc đến từ loài khác.

Vì vậy, khi một kết quả bất thường cần được kiểm chứng, hãy hỏi thêm thành phần phân loại học của toàn bộ dữ liệu đọc, chứ không chỉ hỏi tệp VCF và tỷ lệ gióng.

## Trong thực tế

- **Luôn kiểm tra hệ gen tham chiếu trước tiên.** Một tệp VCF dựng trên hệ gen tham chiếu khác, hoặc trên một phiên bản H37Rv khác, cho ra các vị trí trông vẫn hợp lý nhưng sai. Đây là lỗi âm thầm thường gặp nhất.
- **Cột ALT trống nghĩa là không có biến thể.** Một tệp VCF có rất ít dòng thường phản ánh một lần chạy thất bại hoặc lọc quá chặt, chứ không phải một mẫu giống hệt H37Rv.
- **Không đọc biến thể thêm hoặc mất base theo cách đọc biến thể thay thế base.** Với biến thể thêm hoặc mất base, base đứng trước được viết kèm trong cả REF và ALT, nên vị trí ghi trong tệp đứng trước vị trí thay đổi thực sự một base.
- **Một biến thể không có trong tệp không đồng nghĩa với vị trí đó giống hệ gen tham chiếu.** Đó cũng có thể là vị trí không có đoạn đọc nào bao phủ. Độ bao phủ được báo cáo riêng, và một vùng có độ sâu bằng không sẽ không tạo ra dòng nào trong tệp.

## Ý chính

- Tệp VCF chỉ liệt kê các khác biệt so với hệ gen tham chiếu, nên những gì không xuất hiện trong tệp tự nó không mang thông tin.
- Kiểm tra dòng `##reference=` trước mọi việc khác; các vị trí trong danh mục đột biến đều dựa trên H37Rv NC_000962.3.
- DP cho biết lượng bằng chứng, tỷ lệ alen cho biết phần quần thể mang biến thể, và FILTER cho biết quy trình phân tích có tin kết quả này hay không.
- Tỷ lệ alen thấp hơn hẳn 1,0 tại một vị trí kháng thuốc là một phát hiện cần xử trí, không phải nhiễu kỹ thuật.
- Ngưỡng tỷ lệ alen khác nhau giữa các quy trình, từ 75 đến 90 phần trăm, nên cùng một dữ liệu có thể cho hai tệp VCF khác nhau.
- Một biến thể ở tỷ lệ alen 0,85 được quy trình này giữ lại và bị quy trình khác loại bỏ, mà không bên nào sai về kỹ thuật.

## Tự kiểm tra

```quiz
[
 {"q": "Một tệp VCF của một chủng lao chỉ có 12 dòng. Giải thích nào khả dĩ nhất?", "options": ["Chủng này gần giống hệt H37Rv", "Lần chạy thất bại hoặc lọc quá chặt", "Chủng này nhạy cảm thuốc", "Tệp này thuộc định dạng khác"], "answer": 1, "explain": "Một chủng lao điển hình khác H37Rv ở 500 đến 2.000 vị trí, ngay cả khi cùng dòng. Chỉ 12 dòng là dấu hiệu của sự cố kỹ thuật."},
 {"q": "Một biến thể trong gen rpoB có DP=92, AF=0,31 và FILTER=PASS. Điều này có nghĩa gì?", "options": ["Lỗi giải trình tự", "Khoảng một phần ba quần thể vi khuẩn mang đột biến này", "Kết quả gọi biến thể không đạt kiểm soát chất lượng", "Mẫu bị tạp nhiễm vi khuẩn lao không điển hình (nontuberculous mycobacteria)"], "answer": 1, "explain": "Độ sâu cao và kết quả đạt mọi bộ lọc, nên tỷ lệ alen trung gian ở đây là hiện tượng sinh học: một quần thể kháng thuốc thiểu số."},
 {"q": "Vì sao dòng ##reference= quan trọng hơn mọi dòng khác ở phần đầu tệp?", "options": ["Nó xác định phiên bản tệp", "Các vị trí trong danh mục đột biến đều dựa trên H37Rv, nên một hệ gen tham chiếu khác sẽ làm lệch toàn bộ tọa độ một cách âm thầm", "Nó cho biết nền tảng giải trình tự", "Nó quyết định các bộ lọc được áp dụng"], "answer": 1, "explain": "Các vị trí trong danh mục của WHO là tọa độ trên H37Rv NC_000962.3. Trên một hệ gen tham chiếu khác, cùng một đột biến sẽ nằm ở số khác, hoặc một vị trí không liên quan lại trùng khớp một cách ngẫu nhiên."},
 {"q": "Một vị trí trong gen katG hoàn toàn không xuất hiện dòng nào trong tệp VCF. Có thể kết luận gì?", "options": ["Vị trí đó giống hệ gen tham chiếu", "Hoặc vị trí đó giống hệ gen tham chiếu, hoặc không có đoạn đọc nào bao phủ", "Vị trí đó bị che", "Biến thể tại đó đã bị lọc bỏ"], "answer": 1, "explain": "Việc một vị trí không có trong tệp VCF là thông tin không rõ ràng. Cần kiểm tra độ bao phủ riêng trước khi kết luận vị trí đó mang kiểu gen hoang dại."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "VCF", "back": "Variant Call Format, định dạng ghi biến thể: tệp văn bản liệt kê các vị trí mà mẫu khác với hệ gen tham chiếu, kèm bằng chứng cho từng vị trí."},
 {"front": "DP", "back": "Độ sâu: số đoạn đọc bao phủ một vị trí. Dưới khoảng 10, kết quả gọi biến thể không đáng tin."},
 {"front": "Tỷ lệ alen", "back": "Tỷ lệ các đoạn đọc tại một vị trí mang alen thay thế. Gần 1,0 nghĩa là toàn bộ quần thể; giá trị trung gian nghĩa là quần thể hỗn hợp."},
 {"front": "Cột FILTER", "back": "Giá trị PASS, hoặc tên bộ lọc mà vị trí đó không đạt. Kết quả khác PASS đã bị quy trình phân tích đánh dấu và cần tìm nguyên nhân trước khi sử dụng."},
 {"front": "NC_000962.3", "back": "Mã số của hệ gen tham chiếu H37Rv, dài 4.411.532 cặp base. Các vị trí trong danh mục đột biến đều dựa trên hệ gen này."}
]
```

## Đọc thêm

- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Kohl TA và cộng sự. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Le Meur A và cộng sự. Maketube: improving the benchmark of variant calling in clonal bacteria using realistic in silico genomes, the case of Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 43152855](https://pubmed.ncbi.nlm.nih.gov/43152855/) · [DOI](https://doi.org/10.1099/mgen.0.001829) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847011/)
- Walter KS và cộng sự. Optimizing culture-free approaches to recover high-quality Mycobacterium tuberculosis genomic variation. *Microb Genom* 2026. [PMID 42611044](https://pubmed.ncbi.nlm.nih.gov/42611044/) · [DOI](https://doi.org/10.1099/mgen.0.001806) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13485273/)
