# Giải trình tự nanopore trong bệnh lao

> Một máy giải trình tự nhỏ, rẻ, rất tốt cho một số câu hỏi và chưa đủ cho những câu hỏi khác.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 07-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Máy giải trình tự nanopore nhỏ gọn, giá mua rẻ, và cho dữ liệu ngay trong lúc chạy mẫu thay vì phải chờ hết mẻ. Điều đó khiến nó hấp dẫn với một phòng xét nghiệm lao quốc gia chưa đủ cơ sở để đầu tư một máy Illumina.

Câu hỏi là kỹ thuật này đủ tốt cho việc gì.

## Khái niệm

### Nanopore khác ở chỗ nào

Phân tử DNA đi qua một lỗ protein và thay đổi dòng ion được đọc thành trình tự. Có ba hệ quả:

| Đặc điểm | Hệ quả |
| --- | --- |
| Đoạn đọc dài | Vượt qua được vùng lặp và biến thể cấu trúc mà đoạn đọc ngắn không giải được |
| Dữ liệu ra theo thời gian thực | Có thể dừng mẻ chạy khi đã đủ độ phủ |
| Sai số trên mỗi base cao hơn | Ảnh hưởng nhiều nhất ở vùng đồng trùng hợp và với biến thể tần suất thấp |

Các thiết bị khác nhau về quy mô: MinION là loại xách tay, GridION đặt bàn, PromethION là nền tảng công suất cao, Flongle là ô chạy nhỏ dùng một lần.

```media
{"items": [{"kind": "image", "src": "media/nanopore-principle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13604371/", "title": "Nguyên lý giải trình tự nanopore", "note": "Protein động cơ tách ADN sợi kép và đưa một sợi qua lỗ nano. Mỗi nhóm nucleotide làm dòng điện thay đổi theo cách riêng, và phần mềm chuyển tín hiệu đó thành trình tự. Vì đọc trực tiếp phân tử, đoạn đọc có thể rất dài.", "credit": "Azamfirei L et al., Biomedicines 2026;14:1910, Figure 1. CC BY 4.0.", "w": 1400, "h": 883}]}
```

### Hai công dụng rất khác nhau

Một bài tổng quan về nanopore trong chẩn đoán mycobacteria, dựa trên 35 tài liệu với tìm kiếm cập nhật đến tháng 4 năm 2026, phân biệt rõ hai công dụng ([Wang 2026](https://doi.org/10.3390/diagnostics16121850)):

- **Giải trình tự hệ gen quần thể** đọc mọi thứ có trong mẫu. Công dụng rõ nhất là phát hiện tác nhân trên diện rộng và gỡ bí chẩn đoán trong những bệnh cảnh tại phổi và ngoài phổi chưa rõ, nhất là khi xét nghiệm hàng đầu âm tính, bất đồng kết quả, hiệu suất thấp, hoặc khi nghi đồng nhiễm.
- **Giải trình tự có đích** đọc một bộ panel đã xác định. Kỹ thuật này phù hợp hơn với quy trình khẳng định lao và xác định kháng thuốc đã định sẵn, vì các vùng cố định cho phép diễn giải thống nhất hơn.

Mức phù hợp với phương pháp tham chiếu **cao nhất ở các đích rifampicin và isoniazid**. Với mycobacteria không lao, bằng chứng mạnh hơn ở khâu phát hiện và định danh loài so với khâu quyết định vi khuẩn đó có đang gây bệnh hay không, mà đó mới là câu hỏi lâm sàng quan trọng trong tình huống này.

### Chính xác đến đâu, theo từng thiết bị

Một tổng quan hệ thống (systematic review) và phân tích gộp (meta-analysis) khác đưa vào 32 nghiên cứu: 13 chỉ về phát hiện, 15 chỉ về nhạy cảm thuốc, 4 về cả hai. Không nghiên cứu nào dùng Flongle hay PromethION. Các nghiên cứu về phát hiện đều dùng GridION, các nghiên cứu về nhạy cảm thuốc đều dùng MinION ([Carandang 2025](https://doi.org/10.1038/s41598-025-90089-x)).

| Chỉ số | GridION, phát hiện M. tuberculosis |
| --- | --- |
| Độ nhạy | 88,61% (KTC 95% 83,81 đến 92,12) |
| Độ đặc hiệu | 93,18% (85,32 đến 96,98) |
| Giá trị tiên đoán dương | 94,71% (89,99 đến 97,27) |
| Giá trị tiên đoán âm | 84,33% (72,02 đến 91,84) |
| Diện tích dưới đường cong | 0,932 |

Về nhạy cảm thuốc, MinION cho kết quả tốt với **pyrazinamide và rifampicin** và **kém hơn với isoniazid và ethambutol**. Nghiên cứu về bedaquiline, pretomanid và linezolid còn thiếu, cũng là khoảng trống chung của giải trình tự có đích.

Hai lưu ý của nhóm tác giả đáng mang theo: các phân tích phân nhóm và phân tích độ nhạy cần được diễn giải thận trọng vì số nghiên cứu ít và phân bố không đều, và giá trị tiên đoán âm 84% nghĩa là một kết quả nanopore âm tính không loại trừ được lao ở người bệnh có bệnh cảnh lâm sàng thuyết phục.

### Những hạn chế mà phòng xét nghiệm gặp phải

Bài tổng quan về chẩn đoán liệt kê những gì thực sự trục trặc khi triển khai: dao động ở khâu trước phân tích, kiểm soát ngoại nhiễm, nền DNA của người gây nhiễu tín hiệu, tin sinh học không thống nhất, và nhân lực hạn chế. Nền DNA của người là vấn đề riêng của hướng giải trình tự hệ gen quần thể trên đờm, nơi DNA người có thể nhiều hơn DNA vi khuẩn lao hàng nghìn lần.

### Chọn hướng nào

| Câu hỏi | Hướng xử lý |
| --- | --- |
| Có phải lao không, và có kháng thuốc không? | Có đích, báo cáo theo danh mục đột biến |
| Xét nghiệm hàng đầu âm tính, người bệnh vẫn nặng | Hệ gen quần thể, để gỡ bí chẩn đoán |
| Mycobacteria này là loài nào? | Cả hai đều được; bằng chứng tốt cho định danh |
| Mycobacteria không lao này có gây bệnh không? | Giải trình tự không trả lời được câu này |

### Nanopore so với Illumina, trên mẫu nuôi cấy thường quy

Một nghiên cứu thẩm định tại bệnh viện cho thấy nanopore hiện làm được gì và còn sai ở đâu, khi đi từ ống nuôi cấy MGIT dương tính ([Baker và cộng sự 2026](https://doi.org/10.1128/spectrum.01402-26)).

Nhóm nghiên cứu xử lý 264 ống MGIT dương tính, chủ yếu từ đờm, rồi giải trình tự song song bằng nanopore và Illumina. Vấn đề thực tế lớn nhất là lượng DNA: **66 phần trăm số mẫu không đạt ngưỡng DNA mà quy trình nanopore không dùng PCR đòi hỏi**, nên phải chuyển sang quy trình có khuếch đại PCR. Nồng độ DNA trung vị là 12,4 nanogram trên microlit, so với 0,5 ở quy trình tách chiết cũ.

Kết quả đối chiếu trên 240 mẫu có đủ dữ liệu hai nền tảng:

- **Định danh loài trùng khớp ở 98,3 phần trăm**, với 21 loài mycobacteria khác nhau được phát hiện. Những ca không trùng đều có thể giải thích bằng nhiễm nhiều loài cùng lúc.
- **Phân lineage trùng khớp hoàn toàn** trên 42 mẫu lao có chất lượng đủ, bao gồm cả bốn lineage chính và 20 phân nhóm.
- **Khoảng cách SNP giữa hai nền tảng trung bình là 0,3**, với 81 phần trăm số mẫu không khác SNP nào, và chênh lệch lớn nhất là 7 SNP.
- **Định danh loài tin cậy đạt được sau 6 giờ giải trình tự** ở 98,3 phần trăm số mẫu, trong khi dự đoán kháng thuốc cần chạy lâu hơn để đủ độ sâu.

Một kết quả sai đáng nhớ. Có **54,8 phần trăm số hệ gen đọc bằng nanopore bị xếp là kháng delamanid**, trong khi Illumina xếp là nhạy cảm. Nguyên nhân là một đoạn mất 62 base nằm ở vùng lặp nối tiếp phía sau gen *fbiC*, bắt đầu cách điểm kết thúc gen bảy base. Quy tắc trong danh mục đột biến của WHO coi mọi biến thể làm mất chức năng gen này là kháng thuốc, nên phần mềm trả về kết quả kháng, dù đoạn mất đó không ảnh hưởng tới phần mã hóa.

Đây là ví dụ cho một dạng sai không phải do giải trình tự sai, mà do **một đặc tính kỹ thuật của nền tảng gặp một quy tắc diễn giải tự động**. Các SNP khác biệt giữa hai nền tảng cũng không rải đều mà tập trung ở một số vùng nhất định, nên che vùng là cách khắc phục.

## Trong thực tế

Một phòng xét nghiệm mua MinION để thay thế kháng sinh đồ nuôi cấy cho mọi loại thuốc.

Như vậy là đi xa hơn những gì bằng chứng cho phép. Thiết bị cho kết quả tốt với rifampicin và pyrazinamide, kém hơn với isoniazid và ethambutol, và gần như chưa có dữ liệu với bedaquiline, pretomanid hay linezolid. Một kế hoạch có cơ sở là trả kết quả cho những thuốc có mức phù hợp tốt, đánh dấu phần còn lại là cần khẳng định, và giữ một đường kháng sinh đồ kiểu hình cho những thuốc mà phác đồ thực sự dựa vào.

## Ý chính

- Nanopore cho đoạn đọc dài và dữ liệu theo thời gian thực với giá mua thấp, đổi lại sai số trên mỗi base cao hơn các nền tảng đoạn đọc ngắn.
- Nanopore hệ gen quần thể dùng để gỡ bí chẩn đoán khi xét nghiệm hàng đầu thất bại; nanopore có đích dùng để khẳng định lao và xác định kháng thuốc, nơi vùng gen cố định cho phép diễn giải thống nhất.
- Mức phù hợp cao nhất ở các đích rifampicin và isoniazid; với mycobacteria không lao, kỹ thuật hỗ trợ định danh chứ không khẳng định được là có bệnh.
- GridION phát hiện M. tuberculosis với độ nhạy 88,61% và độ đặc hiệu 93,18%; MinION tốt với pyrazinamide và rifampicin, kém hơn với isoniazid và ethambutol.
- Việc triển khai thất bại ở khâu trước phân tích, ngoại nhiễm, nền DNA của người, tin sinh học không thống nhất và nhân lực, chứ không phải ở máy giải trình tự.
- Trên mẫu nuôi cấy MGIT, nanopore và Illumina trùng khớp 98,3 phần trăm về định danh loài và trung bình chỉ chênh 0,3 SNP.
- Một đoạn mất ở vùng lặp sau gen fbiC làm hơn một nửa số hệ gen đọc bằng nanopore bị xếp nhầm là kháng delamanid, do quy tắc diễn giải tự động.

## Tự kiểm tra

```quiz
[
 {"q": "Khi nào giải trình tự nanopore hệ gen quần thể hữu ích nhất trong phòng xét nghiệm lao?", "options": ["Khi cần trả kết quả kháng thuốc thường quy cho mọi ca", "Khi xét nghiệm hàng đầu âm tính, bất đồng hoặc nghi đồng nhiễm", "Khi cần so sánh các chủng trong một cụm lây truyền tại chỗ", "Khi cần khẳng định kháng rifampicin sau một kết quả Xpert"], "answer": 1, "explain": "Giải trình tự có đích mới là hướng phù hợp với quy trình khẳng định và xác định kháng thuốc đã định sẵn."},
 {"q": "Phát hiện M. tuberculosis bằng nanopore có giá trị tiên đoán âm 84,33%. Điều gì rút ra trên lâm sàng?", "options": ["Kết quả âm tính đủ để loại trừ lao và ngừng mọi xét nghiệm khác", "Kết quả âm tính không loại trừ được lao khi lâm sàng nghi ngờ", "Không nên dùng xét nghiệm này, vì kết quả dương thường sai", "Xét nghiệm có độ đặc hiệu thấp, nên cần nâng ngưỡng dương tính"], "answer": 1, "explain": "Trong các quần thể được nghiên cứu, khoảng một trong sáu kết quả âm tính sẽ sai."},
 {"q": "Trong phân tích gộp (meta-analysis), MinION cho kết quả kém hơn với những thuốc nào?", "options": ["Pyrazinamide và rifampicin", "Isoniazid và ethambutol", "Bedaquiline và linezolid", "Kém đều với mọi thuốc"], "answer": 1, "explain": "Bedaquiline, pretomanid và linezolid không phải là kém; đơn giản là còn thiếu nghiên cứu về chúng."},
 {"q": "Trở ngại riêng của giải trình tự nanopore hệ gen quần thể từ đờm là gì?", "options": ["Đoạn đọc quá ngắn để nhận ra loài", "DNA người lấn át tín hiệu vi khuẩn", "Giá ô chạy cao hơn máy đọc ngắn", "Chưa có danh mục đột biến kháng thuốc"], "answer": 1, "explain": "Dao động ở khâu trước phân tích, kiểm soát ngoại nhiễm, tin sinh học không thống nhất và nhân lực là những ràng buộc triển khai còn lại."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Giải trình tự nanopore", "back": "Đọc DNA từ thay đổi dòng ion khi phân tử đi qua một lỗ protein. Cho đoạn đọc dài và dữ liệu theo thời gian thực với sai số trên mỗi base cao hơn."},
 {"front": "Giải trình tự hệ gen quần thể", "back": "Giải trình tự mọi thứ có trong mẫu. Dùng để gỡ bí chẩn đoán khi xét nghiệm hàng đầu âm tính, bất đồng, hiệu suất thấp, hoặc khi nghi đồng nhiễm."},
 {"front": "Nền DNA của người", "back": "DNA người lấn át tín hiệu của tác nhân gây bệnh trong mẫu lâm sàng. Là trở ngại chính khi giải trình tự hệ gen quần thể từ đờm."},
 {"front": "Giá trị tiên đoán âm", "back": "Xác suất một kết quả âm tính là âm thật. Ở mức 84% với phát hiện bằng nanopore, kết quả âm không loại trừ được lao khi bệnh cảnh lâm sàng thuyết phục."},
 {"front": "Quy mô ô chạy", "back": "Flongle, MinION, GridION và PromethION khác nhau về công suất. Bằng chứng đã công bố về lao chỉ đến từ MinION và GridION."}
]
```

## Đọc thêm

- Wang M. Nanopore Sequencing in Mycobacterial Diagnostics: Clinical and Laboratory Roles of mNGS and tNGS. *Diagnostics (Basel)* 2026. [PMID 42351509](https://pubmed.ncbi.nlm.nih.gov/42351509/) · [DOI](https://doi.org/10.3390/diagnostics16121850)
- Carandang THDC và cộng sự. Diagnostic accuracy of nanopore sequencing for detecting Mycobacterium tuberculosis and drug-resistant strains: a systematic review and meta-analysis. *Sci Rep* 2025 (đính chính: Sci Rep. 2025 May 26;15(1):18418). [PMID 40185766](https://pubmed.ncbi.nlm.nih.gov/40185766/) · [DOI](https://doi.org/10.1038/s41598-025-90089-x)
- Baker CS và cộng sự. Validation of an optimized Oxford Nanopore sequencing workflow versus Illumina for mycobacteria from primary MGIT culture. *Microbiol Spectr* 2026. [PMID 42622428](https://pubmed.ncbi.nlm.nih.gov/42622428/) · [DOI](https://doi.org/10.1128/spectrum.01402-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13689354/)
