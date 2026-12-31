# Chia sẻ dữ liệu, đạo đức và mã truy cập

> Hai bài báo, cùng chi phí. Một bài có thể xây tiếp lên trên, bài còn lại thì không.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một bài báo công bố 340 hệ gen *M. tuberculosis* từ một điều tra quốc gia. Bạn muốn so sánh 60 chủng của đơn vị mình với dữ liệu đó. Phần phương pháp có ghi mã dự án. Bạn tải dữ liệu đọc về, và phân tích của bạn bắt đầu từ chỗ họ kết thúc.

Một bài báo khác cùng năm công bố 280 hệ gen và không ghi mã nào. Kết luận của bài đó không kiểm chứng được và dữ liệu không dùng lại được. Chi phí tạo ra hai bài báo này gần như nhau.

## Khái niệm

### Mã truy cập và ý nghĩa của từng loại

Dữ liệu giải trình tự được nộp vào một trong hai kho dữ liệu đối ứng với nhau: **European Nucleotide Archive (ENA)** ở châu Âu, hoặc **Sequence Read Archive (SRA)** của NCBI. Nộp vào một kho thì dữ liệu cũng truy cập được qua kho kia.

Các mã lồng vào nhau theo cấp:

| Tiền tố | Cấp | Nội dung |
| --- | --- | --- |
| PRJEB / PRJNA | Dự án (BioProject) | toàn bộ nghiên cứu |
| SAMEA / SAMN | Mẫu (BioSample) | một chủng, kèm siêu dữ liệu |
| ERX / SRX | Thí nghiệm | một lần chuẩn bị thư viện |
| ERR / SRR | Lần chạy | một bộ dữ liệu đọc, chính là tệp tải về được |

Một bài báo chỉ ghi mã dự án thì vẫn dùng được. Một bài ghi mã lần chạy cho từng chủng thì tốt hơn, vì nó nối mỗi hệ gen với đúng chủng đã tạo ra nó.

### Siêu dữ liệu là thứ làm cho dữ liệu dùng lại được

Dữ liệu đọc không kèm bối cảnh thì gần như không trả lời được câu hỏi nào. Siêu dữ liệu tối thiểu cần có cho một hệ gen lao: quốc gia và, nếu không làm lộ danh tính ai, khu vực; năm thu thập; chủng lấy từ ca mới hay ca điều trị lại; kết quả kháng sinh đồ nếu có; và nền tảng giải trình tự cùng cách chuẩn bị thư viện.

Dữ liệu giải trình tự của một chủng vi khuẩn **không phải** dữ liệu hệ gen người, vốn là lý do thông thường khiến một bộ dữ liệu bị hạn chế truy cập. Tuy vậy, siêu dữ liệu vẫn có thể làm lộ danh tính người bệnh: một kiểu kháng thuốc hiếm gặp, một địa điểm cụ thể và một mốc thời gian, khi đi cùng nhau, có thể chỉ đích danh một người bệnh trong một huyện. Đây là lý do địa điểm thường chỉ được báo cáo ở mức tỉnh hoặc quốc gia, không chi tiết hơn.

### Nguyên tắc FAIR, mỗi nguyên tắc một dòng

- **Tìm được (Findable):** dữ liệu có mã định danh bền vững và được lập chỉ mục.
- **Truy cập được (Accessible):** lấy về được bằng một giao thức mở và miễn phí.
- **Liên thông được (Interoperable):** dùng định dạng và hệ thuật ngữ mà người khác đang dùng.
- **Dùng lại được (Reusable):** kèm đủ siêu dữ liệu và một giấy phép rõ ràng để người khác sử dụng.

Nộp dữ liệu đọc vào ENA kèm siêu dữ liệu BioSample đầy đủ là đáp ứng cả bốn nguyên tắc mà không cần làm thêm việc gì. Thất bại thường gặp nằm ở nguyên tắc cuối: dữ liệu đã nộp nhưng siêu dữ liệu quá sơ sài nên không ai dùng được.

### Ai được lợi, và ai lâu nay không được lợi

Một tổng quan về thực hành chia sẻ dữ liệu trong nghiên cứu hệ gen người hợp tác tại các nước thu nhập thấp và trung bình đã sàng lọc 2.061 bài và đưa vào 11 bài ([Ekusai-Sebatta 2026](https://doi.org/10.1371/journal.pone.0354471)). Nghiên cứu này bàn về dữ liệu hệ gen người chứ không phải dữ liệu vi khuẩn, nên các vấn đề về đồng thuận không chuyển trực tiếp sang. Điều chuyển được là kiểu các mối lo mà bài này ghi nhận:

- **Về đạo đức:** đồng thuận sau khi được thông tin, sử dụng dữ liệu sai mục đích, thiếu tin tưởng.
- **Về xã hội:** kỳ thị và phân biệt đối xử.
- **Về pháp lý:** quyền sở hữu dữ liệu và bảo vệ dữ liệu.
- **Rào cản:** thiếu tin tưởng và thiếu công bằng trong hợp tác, cùng với quy định quá mức.

"Thiếu công bằng trong hợp tác" là vấn đề hay gặp nhất trong hệ gen học bệnh lao. Mẫu được thu thập ở một nước gánh nặng cao, giải trình tự ở nơi khác, phân tích ở nơi khác, rồi công bố với đơn vị thu thập mẫu nằm giữa danh sách tác giả. Dữ liệu thì được chia sẻ, còn năng lực thì không.

```media
{"items": [{"kind": "image", "src": "media/data-provenance-pathway.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13817699/", "title": "Bốn bước chia sẻ dữ liệu hệ gen của tác nhân gây bệnh mà vẫn ghi nhận nơi tạo ra dữ liệu", "note": "Các bước gồm mô tả nguồn gốc dữ liệu, gắn mã định danh và điều kiện sử dụng, chia sẻ khi dữ liệu vẫn nằm tại cơ sở gốc, rồi kiểm tra và ghi công. Theo các tác giả, hai bước đầu có thể làm ngay bằng công cụ sẵn có.", "credit": "Uberoi D et al., Bull World Health Organ 2026;104:827-835, Figure 1. CC BY 3.0 IGO.", "w": 1400, "h": 608}]}
```

### Cơ hội đã có sẵn

Đại dịch COVID-19 đã mở rộng năng lực giải trình tự tại nhiều nước thu nhập thấp và trung bình: các viện y tế công cộng được trang bị máy móc và nhân lực tại chỗ học được cách giám sát tác nhân gây bệnh theo thời gian thực ([Mboowa 2026](https://doi.org/10.3390/pathogens14100975)). Năng lực đó hiện đã có và đang được dùng chưa đủ cho bệnh lao. Ở những nơi đã sử dụng, hệ gen học hỗ trợ phát hiện nhanh các chủng kháng thuốc và lập bản đồ lây truyền ở độ phân giải cao.

Các rào cản được nêu rất cụ thể: chi phí giải trình tự, hạ tầng phòng xét nghiệm, thiếu nhân lực tin sinh học, và khung chính sách quản trị dữ liệu rời rạc hoặc chưa có.

Bằng chứng kinh tế hiện khả quan hơn trước. Một phân tích đa quốc gia về giải trình tự có đích để phát hiện kháng thuốc cho thấy phương pháp này vừa tiết kiệm chi phí vừa cải thiện sức khỏe ở Ấn Độ; đạt hiệu quả chi phí ở Nam Phi với tỷ số chi phí hiệu quả gia tăng khoảng 15.619 đô la Mỹ cho mỗi năm sống hiệu chỉnh theo mức độ tàn tật tránh được, so với ngưỡng sẵn sàng chi trả 21.165 đô la Mỹ; và kém thuận lợi hơn ở Gruzia trong điều kiện nghiên cứu. Khi giảm một nửa chi phí mỗi lần xét nghiệm, phương pháp này đạt hiệu quả chi phí ở cả ba nước.

### Chia sẻ dữ liệu công bằng, và vì sao chuyện này chưa xong

Nộp dữ liệu vào kho lưu trữ công khai là việc đúng nên làm, nhưng ai được lợi từ dữ liệu đó lại là một câu hỏi chưa có lời giải trọn vẹn. Một bài phân tích chính sách của nhóm công tác về chia sẻ dữ liệu tác nhân gây bệnh thuộc Global Alliance for Genomics and Health trình bày hiện trạng ([Uberoi và cộng sự 2026](https://doi.org/10.2471/BLT.25.295479)).

**Vấn đề.** Nhà khoa học ở các nước thu nhập thấp và trung bình tạo ra dữ liệu quan trọng cho giám sát, cho phát triển vắc-xin và xét nghiệm, nhưng thường có rất ít quyền kiểm soát việc dữ liệu đó được dùng ra sao và nhận được rất ít lợi ích. Khác với mẫu vật, vốn được chuyển giao giữa hai bên xác định được, dữ liệu trình tự tải lên kho công khai có thể được bất kỳ ai tải xuống ngay lập tức. Ví dụ bài báo nêu: các nước châu Phi chia sẻ dữ liệu hệ gen SARS-CoV-2 ngay từ năm 2020, nhưng đến tháng 4 năm 2021 mới nhận được chưa tới 2 phần trăm tổng số liều vắc-xin toàn cầu.

**Các khung quốc tế hiện có đều hở.** Nghị định thư Nagoya được thiết kế cho mẫu vật thật, theo cơ chế thỏa thuận song phương, nên không phù hợp với dữ liệu số có thể sao chép tức thì. Khung chuẩn bị ứng phó cúm đại dịch của WHO chỉ áp dụng cho cúm và có kẽ hở cho phép nhà sản xuất lấy dữ liệu trình tự từ kho khác để tránh nghĩa vụ chia sẻ lợi ích. Quỹ Cali đặt mức đóng góp 0,1 phần trăm doanh thu hoặc 1 phần trăm lợi nhuận với người dùng thương mại, nhưng miễn trừ cơ sở nghiên cứu và kho dữ liệu công, nên phần đóng góp của chính người tạo ra dữ liệu không được bù đắp. Hệ thống tiếp cận và chia sẻ lợi ích cho tác nhân gây bệnh của WHO vẫn đang đàm phán, với thời hạn đã lùi tới tháng 5 năm 2027.

**Hệ quả thấy được.** Khi không có bảo đảm nào, một số nước giữ lại dữ liệu để thương lượng, và việc đó làm chậm ứng phó dịch. Bài báo dẫn hai trường hợp: Indonesia từ chối chia sẻ mẫu H5N1 năm 2006 và Brazil hạn chế chia sẻ mẫu sinh học trong dịch Zika năm 2016.

**Đề xuất của nhóm tác giả là hành động ở cấp cơ sở, không chờ hiệp định.** Năm hướng được nêu: lập cơ chế quản trị việc chia sẻ lợi ích; đưa điều khoản công bằng vào hợp đồng; theo dõi nguồn gốc và việc sử dụng dữ liệu; giám sát tuân thủ; và bảo đảm ghi công cùng ghi nhận đóng góp.

Hướng cuối cùng liên quan trực tiếp tới nội dung bài này: mã truy cập và siêu dữ liệu không chỉ để người khác lặp lại được phân tích, mà còn là cách duy nhất để lần ngược một bộ dữ liệu về nơi đã tạo ra nó.

## Trong thực tế

- **Đăng ký dự án trước khi giải trình tự.** Lấy mã truy cập ngay khi nộp dữ liệu, chứ không phải khi viết bản thảo, thì các mã này đã có trong bài từ bản nháp đầu tiên.
- **Nộp dữ liệu đọc thô, không chỉ nộp trình tự đồng thuận hoặc danh sách biến thể.** Dữ liệu đọc có thể phân tích lại khi danh mục đột biến thay đổi (bài 04-10); tệp VCF thì không.
- **Điền đầy đủ các trường của BioSample.** Quốc gia, năm, ca mới hay điều trị lại, và kết quả kháng sinh đồ, ở mức chi tiết không làm lộ danh tính người bệnh.
- **Thống nhất quyền tác giả và quyền sử dụng dữ liệu ngay từ đầu hợp tác**, không phải khi đã viết bản thảo. Đây là bước thực tế duy nhất giải quyết được vấn đề thiếu công bằng mà bài tổng quan mô tả.
- **Kiểm tra quy định quốc gia.** Một số nước yêu cầu phê duyệt trước khi chuyển dữ liệu trình tự tác nhân gây bệnh ra ngoài, dù dữ liệu đó không chứa hệ gen người.

## Ý chính

- ENA và SRA đối ứng với nhau; các mã truy cập lồng theo cấp từ dự án đến mẫu, đến thí nghiệm, đến lần chạy, và mã lần chạy là mã hữu ích nhất để báo cáo.
- Trình tự vi khuẩn không phải dữ liệu hệ gen người, nhưng siêu dữ liệu quá chi tiết vẫn có thể làm lộ danh tính người bệnh.
- Nguyên tắc FAIR thường được đáp ứng khi nộp dữ liệu đọc kèm siêu dữ liệu BioSample đầy đủ; thất bại thường gặp là siêu dữ liệu sơ sài.
- Các rào cản được ghi nhận với giám sát hệ gen là chi phí, hạ tầng, nhân lực tin sinh học và thiếu chính sách quản trị dữ liệu, chứ không phải bản thân công nghệ.
- Năng lực giải trình tự xây dựng trong đại dịch COVID-19 đã có ở nhiều nước gánh nặng cao và đang được dùng chưa đủ cho bệnh lao.
- Các nước châu Phi chia sẻ dữ liệu hệ gen SARS-CoV-2 từ năm 2020 nhưng đến tháng 4 năm 2021 mới nhận chưa tới 2 phần trăm tổng số liều vắc-xin toàn cầu.
- Các khung quốc tế hiện có được thiết kế cho mẫu vật chứ không cho dữ liệu trình tự, và hệ thống chia sẻ lợi ích của WHO vẫn đang đàm phán.
- Ghi công và theo dõi nguồn gốc dữ liệu là việc cơ sở làm được ngay, không cần chờ hiệp định.

## Tự kiểm tra

```quiz
[
 {"q": "Một bài báo công bố 280 hệ gen lao mà không ghi mã truy cập nào. Điều gì bị mất?", "options": ["Không mất gì, vì kết luận trong bài vẫn giữ nguyên", "Không ai kiểm chứng hay dùng lại được dữ liệu", "Chỉ mất khả năng trích dẫn bài báo ở nơi khác", "Các chủng vi khuẩn gốc cũng coi như đã mất"], "answer": 1, "explain": "Không có mã truy cập thì không ai phân tích lại được dữ liệu hoặc gộp với dữ liệu của mình. Các chủng vẫn còn, nhưng các hệ gen đã công bố thì trên thực tế không dùng được."},
 {"q": "Vì sao nên nộp dữ liệu đọc thô thay vì chỉ nộp danh sách biến thể?", "options": ["Dữ liệu đọc thô chiếm ít dung lượng lưu trữ hơn", "Dữ liệu đọc thô có thể phân tích lại về sau", "Dữ liệu đọc thô không cần kiểm tra chất lượng", "Danh sách biến thể không được phép công bố"], "answer": 1, "explain": "Tệp VCF là sản phẩm của một phiên bản quy trình phân tích với một phiên bản danh mục đột biến. Dữ liệu đọc có thể chạy lại với phiên bản sau; tệp VCF thì cố định. Nhờ vậy có thể cập nhật kết quả khi pipeline hoặc danh mục đột biến thay đổi."},
 {"q": "Trình tự vi khuẩn không chứa hệ gen người. Vì sao siêu dữ liệu vẫn là mối lo về quyền riêng tư?", "options": ["Không cần lo, vì vi khuẩn không có thông tin của người", "Kiểu kháng hiếm kèm nơi và ngày có thể chỉ ra một người", "Từ trình tự vi khuẩn có thể suy ra ADN của người bệnh", "Các kho dữ liệu luôn công bố kèm họ tên người bệnh"], "answer": 1, "explain": "Khả năng nhận diện đến từ sự kết hợp các thông tin, không đến từ bản thân trình tự. Đây là lý do địa điểm thường chỉ được báo cáo ở mức tỉnh hoặc quốc gia."},
 {"q": "Với mỗi chủng trong một bài báo, loại mã truy cập nào hữu ích nhất để báo cáo?", "options": ["Mã dự án (PRJEB/PRJNA)", "Mã lần chạy (ERR/SRR)", "Mã thí nghiệm (ERX/SRX)", "Tên kho dữ liệu là đủ"], "answer": 1, "explain": "Mã lần chạy trỏ đến đúng tệp dữ liệu đọc và nối mỗi hệ gen với chủng đã tạo ra nó. Nếu chỉ có mã dự án, người đọc phải tự xác định bộ dữ liệu nào thuộc chủng nào."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "ENA và SRA", "back": "European Nucleotide Archive và Sequence Read Archive của NCBI. Hai kho đối ứng với nhau, nên dữ liệu nộp vào kho này lấy được từ kho kia."},
 {"front": "Mã lần chạy (ERR/SRR)", "back": "Mã định danh của một bộ dữ liệu đọc, tức tệp thực sự tải về được. Đây là mã hữu ích nhất cần báo cáo cho từng chủng."},
 {"front": "BioSample", "back": "Bản ghi mô tả một chủng và siêu dữ liệu của nó: quốc gia, năm, tiền sử điều trị, kháng sinh đồ, nền tảng giải trình tự. Đây là thứ làm cho dữ liệu đã nộp dùng lại được."},
 {"front": "Nguyên tắc FAIR", "back": "Tìm được, truy cập được, liên thông được, dùng lại được. Nộp dữ liệu đọc kèm siêu dữ liệu đầy đủ là đáp ứng cả bốn."},
 {"front": "Thiếu công bằng trong hợp tác", "back": "Một rào cản đã được ghi nhận với việc chia sẻ dữ liệu: mẫu thu thập ở một nước, giải trình tự, phân tích và công bố ở nơi khác, nên dữ liệu thì dịch chuyển còn năng lực thì không."}
]
```

## Đọc thêm

- Mboowa G. Reimagining Tuberculosis Control in the Era of Genomics: The Case for Global Investment in Mycobacterium tuberculosis Genomic Surveillance. *Pathogens* 2025. [PMID 41156587](https://pubmed.ncbi.nlm.nih.gov/41156587/) · [DOI](https://doi.org/10.3390/pathogens14100975)
- Ekusai-Sebatta D và cộng sự. Context of data sharing practices in collaborative human genomic research in low and middle income countries: A systematic review. *PLoS One* 2026. [PMID 42566494](https://pubmed.ncbi.nlm.nih.gov/42566494/) · [DOI](https://doi.org/10.1371/journal.pone.0354471)
- European Nucleotide Archive. Hướng dẫn nộp dữ liệu đọc thô. [link](https://ena-docs.readthedocs.io/en/latest/submit/reads.html)
- NCBI Sequence Read Archive. Hướng dẫn nộp dữ liệu. [link](https://www.ncbi.nlm.nih.gov/sra/docs/submit/)
- Wilkinson MD và cs. Nguyên tắc FAIR trong quản lý dữ liệu khoa học. *Sci Data* 2016. DOI 10.1038/sdata.2016.18. [link](https://doi.org/10.1038/sdata.2016.18)
- Uberoi D và cộng sự. Operationalizing equity in pathogen genomic data sharing. *Bull World Health Organ* 2026. [PMID 43115521](https://pubmed.ncbi.nlm.nih.gov/43115521/) · [DOI](https://doi.org/10.2471/BLT.25.295479) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13817699/)
