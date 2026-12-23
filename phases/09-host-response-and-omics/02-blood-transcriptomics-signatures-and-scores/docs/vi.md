# Transcriptomics máu: từ chữ ký đến điểm số

> Mười bảy chữ ký, một phân tích gộp (meta-analysis), và một câu trả lời tỉnh táo về thứ chúng thật sự đo.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-01
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một chữ ký (signature) là một danh sách gen cộng với một quy tắc. Đã có hàng chục chữ ký được công bố. Chúng khác nhau về kích thước, về gen, và tác giả nào cũng báo cáo hiệu năng rất tốt. Một bác sĩ đọc y văn này sẽ hỏi rất hợp lý: nên dùng cái nào, và có cái nào đủ tốt chưa?

Câu trả lời trung thực đến từ một phân tích gộp, chứ không từ bài báo riêng lẻ nào.

## Khái niệm

### Từ danh sách dài thành một điểm số ngắn

393 transcript của Berry là một phát hiện, không phải một sản phẩm. Muốn làm ra xét nghiệm dùng được thì phải rút gọn danh sách và biến nó thành một con số.

| Chữ ký | Kích thước | Được xây để làm gì |
| --- | --- | --- |
| Berry 393 / 86 | 393, rồi 86 | Phát hiện; lao hoạt động so với bệnh khác |
| Sweeney 3 | 3 gen: GBP5, DUSP3, KLF2 | Chẩn đoán lao phổi hoạt động, từ 14 bộ dữ liệu ở 10 nước |
| RISK11, RISK6, RISK4 | 11, 6, 4 | Nguy cơ tiến triển |
| Zak 16 (ACS COR) | 16 | Dự báo tiến triển ở thanh thiếu niên |

**Điểm số** thường là hiệu giữa biểu hiện trung bình của nhóm gen tăng và nhóm gen giảm, sau khi chuẩn hóa. Một con số, một ngưỡng.

```media
{"items": [{"kind": "image", "src": "media/signature-genes-network.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7113839/", "title": "Các gen trong tám chữ ký phiên mã và những yếu tố điều hòa chung", "note": "Phần A: mỗi cột là một chữ ký, ô màu là gen có trong chữ ký đó. Các chữ ký có ít gen trùng nhau. Phần B: phần lớn các gen vẫn nối về IFNG và STAT1, nên những danh sách khác nhau đang đo cùng một đáp ứng interferon.", "credit": "Gupta RK et al., Lancet Respir Med 2020;8:395-406, Figure 1. CC BY 4.0.", "w": 758, "h": 628}]}
```

### Ba gen của Sweeney

Một phân tích đa đoàn hệ trên 14 bộ dữ liệu, 2.572 mẫu, cả người lớn và trẻ em, ở 10 nước, rút ra ba gen từ ba bộ dữ liệu khám phá rồi thẩm định trên mười một bộ còn lại. Diện tích dưới đường cong ROC là 0,90 so với người khỏe, 0,88 so với nhiễm lao tiềm ẩn và 0,84 so với bệnh khác. Điểm số không bị nhiễu bởi tình trạng HIV, kháng thuốc hay tiêm BCG, và nó giảm dần trong quá trình điều trị.

### Phân tích gộp đã đặt lại kỳ vọng

Gupta, Turner và cộng sự lấy 17 chữ ký đã công bố và so trực tiếp với nhau trên dữ liệu gộp của từng người tham gia từ bốn đoàn hệ tiến cứu: 1.126 mẫu, trong đó 183 mẫu từ 127 người về sau phát bệnh lao, ở Nam Phi, Ethiopia, Gambia và Anh.

Những điểm chính còn quan trọng hơn bất kỳ chữ ký riêng lẻ nào:

- **Tám chữ ký cho hiệu năng tương đương.** Diện tích dưới đường cong cho lao sắp phát bệnh (incipient TB) trong hai năm dao động 0,70 đến 0,77. Kích thước chữ ký, từ 1 đến 25 transcript, không tạo khác biệt.
- **Hiệu năng gần như phụ thuộc hoàn toàn vào việc người đó sắp phát bệnh đến mức nào.** Với ngưỡng ưu tiên độ đặc hiệu, độ nhạy trong 24 tháng là 25% đến 40%; trong 3 tháng cuối trước chẩn đoán là 47% đến 81%.
- **Giá trị tiên đoán dương thấp.** Với xác suất tiền nghiệm 2%, PPV là 7% đến 9% trong 24 tháng và 11% đến 14% trong 3 tháng.
- **Không chữ ký nào đạt hồ sơ sản phẩm mục tiêu của WHO trong hai năm.** Chúng chỉ tiệm cận mốc đó khi áp dụng trong cửa sổ 3 đến 6 tháng.

Kết luận không phải là chữ ký thất bại. Mà là chúng đo **nguy cơ ngắn hạn**, nên muốn dùng thì phải xét nghiệm lặp lại trên nhóm nguy cơ cao đã chọn lọc.

```media
{"items": [{"kind": "image", "src": "media/signature-roc-by-time.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7113839/", "title": "Độ chính xác của tám chữ ký theo khoảng thời gian từ lúc lấy mẫu đến khi phát bệnh", "note": "Đường cong càng gần góc trên bên trái thì xét nghiệm càng tốt. So sánh khung 0 đến 24 tháng với khung 0 đến 3 tháng: chữ ký dự báo tốt hơn khi bệnh sắp xuất hiện. Tám đường gần như chồng lên nhau, nghĩa là không chữ ký nào vượt trội rõ rệt.", "credit": "Gupta RK et al., Lancet Respir Med 2020;8:395-406, Figure 3. CC BY 4.0.", "w": 716, "h": 728}]}
```

```calc
pre-test-probability
```

## Trong thực tế

- **Đọc mọi bài báo chữ ký mới qua ba câu hỏi.** Nhóm so sánh là ai? Cửa sổ thời gian tới lúc phát bệnh là bao lâu? Xác suất tiền nghiệm ở bối cảnh đó là bao nhiêu?
- **Đừng ấn tượng với số lượng gen.** Phân tích gộp cho thấy một transcript có thể làm tốt ngang hai mươi lăm. Chữ ký nhỏ hơn thì dễ đưa vào cartridge hơn, chứ không chính xác hơn.
- **PPV thấp không phải khiếm khuyết, mà là số học.** Với xác suất tiền nghiệm 2%, ngay cả xét nghiệm rất đặc hiệu cũng cho nhiều dương tính giả hơn dương tính thật. Cách xử lý là nâng xác suất tiền nghiệm lên bằng cách chọn đúng người để xét nghiệm.
- **Xét nghiệm lặp lại làm thay đổi câu hỏi.** Xét nghiệm người tiếp xúc trong hộ gia đình mỗi sáu tháng là chuyện khác với xét nghiệm một lần, và bằng chứng ủng hộ cách thứ nhất.

```order
{"prompt": "Sắp xếp theo thứ tự lĩnh vực này đã đi qua", "items": ["Berry 2010: chữ ký khám phá 393 transcript", "Sweeney 2016: chữ ký 3 gen thẩm định trên 14 bộ dữ liệu", "Zak 2016: dự báo tiến triển tiến cứu ở thanh thiếu niên", "Gupta và Turner 2020: phân tích gộp so trực tiếp, đặt lại kỳ vọng thực tế", "Hồ sơ sản phẩm mục tiêu của WHO cho xét nghiệm lao incipient"]}
```

## Ý chính

- Chữ ký là một danh sách gen cộng quy tắc tạo ra một điểm số duy nhất.
- Ba gen của Sweeney (GBP5, DUSP3, KLF2) đạt AUC 0,84 đến 0,90 trên 14 bộ dữ liệu và không bị nhiễu bởi HIV, kháng thuốc hay BCG.
- Trong phân tích gộp so trực tiếp 17 chữ ký, tám chữ ký tương đương nhau, AUC 0,70 đến 0,77 cho lao incipient trong hai năm, bất kể kích thước.
- Chữ ký đo nguy cơ ngắn hạn: độ nhạy tăng mạnh trong vòng 3 tháng trước chẩn đoán, và không chữ ký nào đạt mốc WHO trong trọn hai năm.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Lao sắp phát bệnh (Incipient TB) | Lao sớm | Nhiễm trùng sẽ tiến triển thành bệnh, trước khi có triệu chứng hay xét nghiệm vi khuẩn dương |
| Điểm chữ ký (Signature score) | Kết quả xét nghiệm | Một con số duy nhất tính từ các transcript đã chọn theo công thức cố định |
| Hồ sơ sản phẩm mục tiêu (Target product profile) | Một danh sách mong muốn | Tài liệu của WHO nêu độ chính xác tối thiểu và tối ưu mà một xét nghiệm phải đạt để có ích |

## Đọc thêm

- WHO. Hồ sơ sản phẩm mục tiêu cho xét nghiệm dự báo tiến triển thành lao (incipient TB). 2024. [WHO](https://www.who.int/publications/i/item/9789240092013)
- Sweeney TE và cộng sự. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Gupta RK, Turner CT và cộng sự. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Zak DE và cộng sự. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Berry MPR và cộng sự. An interferon-inducible neutrophil-driven blood transcriptional signature in human tuberculosis. *Nature* 2010. [PMID 20725040](https://pubmed.ncbi.nlm.nih.gov/20725040/) · [DOI](https://doi.org/10.1038/nature09247)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Zhang X và cộng sự. A narrative review of transcriptomic biomarkers for non-sputum tuberculosis diagnosis and triage: From bench to bedside. *J Infect Public Health* 2026. [PMID 42585900](https://pubmed.ncbi.nlm.nih.gov/42585900/) · [DOI](https://doi.org/10.1016/j.jiph.2026.103329)
- Yan N và cộng sự. Host-response biomarkers for precision tuberculosis: from immune transcriptomic signatures to clinical risk stratification. *Front Cell Dev Biol* 2026. [PMID 42707592](https://pubmed.ncbi.nlm.nih.gov/42707592/) · [DOI](https://doi.org/10.3389/fcell.2026.1916291) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13547665/)
- Greenan-Barrett J và cộng sự. Single-gen transcripts for subclinical tuberculosis: an individual participant data meta-analysis. *Lancet Microbe* 2025. [PMID 41046860](https://pubmed.ncbi.nlm.nih.gov/41046860/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101186)
