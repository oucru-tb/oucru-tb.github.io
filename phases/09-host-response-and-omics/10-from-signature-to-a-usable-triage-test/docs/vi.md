# Từ chữ ký đến một xét nghiệm phân loại dùng được

> Hàng trăm dấu ấn ứng viên, không xét nghiệm lao dựa trên ký chủ nào ở bệnh viện tuyến huyện. Khoảng cách nằm ở đặc tả.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-02
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mười lăm năm nghiên cứu đáp ứng ký chủ đã cho ra hàng trăm dấu ấn ứng viên và không có xét nghiệm lao dựa trên ký chủ nào được dùng thường quy ở bệnh viện tuyến huyện. Khoảng cách giữa một chữ ký trong bài báo và một cartridge ở phòng khám là nơi phần lớn công việc này dừng lại.

Bài này nói về khoảng cách đó, vốn là vấn đề về đặc tả chứ không phải về sinh học.

## Khái niệm

### Bắt đầu từ hồ sơ sản phẩm mục tiêu, không phải từ dữ liệu

WHO công bố các hồ sơ sản phẩm mục tiêu nêu rõ một xét nghiệm phải đạt gì thì mới đáng triển khai. Với **xét nghiệm phân loại (triage)**, dùng trước xét nghiệm khẳng định, ưu tiên là độ nhạy cao và độ đặc hiệu chấp nhận được ở người có triệu chứng. Với **xét nghiệm lao incipient (sắp phát bệnh)**, câu hỏi là dự báo tiến triển. Đó là hai xét nghiệm khác nhau cho hai nhóm người khác nhau, và chữ ký tối ưu cho cái này thường thất bại ở cái kia.

Phân tích gộp (meta-analysis) của Gupta và Turner đo trực tiếp các chữ ký hiện có so với mốc cho lao incipient và thấy không chữ ký nào đạt mốc trong hai năm, trong khi một số tiệm cận được trong cửa sổ 3 đến 6 tháng. Đó là kết quả về đặc tả, không phải về sinh học: nó cho biết tình huống sử dụng nào là trong tầm với.

### Bốn bước, và mỗi bước hỏng ở đâu

| Bước | Kiểu hỏng thường gặp |
| --- | --- |
| 1. Khám phá | Nhóm so sánh là người khỏe mạnh, không phải chẩn đoán phân biệt |
| 2. Rút gọn thành chữ ký nhỏ | Thu gọn danh sách gen trong khi vẫn khớp lại ngưỡng trên chính dữ liệu đó |
| 3. Chuyển nền tảng, từ RNA-seq sang cartridge PCR | Điểm số thay đổi khi công nghệ đo thay đổi; phải xác định lại ngưỡng |
| 4. Đánh giá tiến cứu tại thực địa | Hiệu năng tụt xuống vì tỷ lệ lưu hành, nhóm so sánh và cách xử lý mẫu đều khác |

Bước 3 đáng nhấn mạnh. Một chữ ký rút ra từ dữ liệu microarray hoặc RNA-seq không chuyển nguyên vẹn sang một cartridge đo vài transcript bằng PCR định lượng. Phải thiết lập lại quan hệ giữa hai thang đo, và đặt lại ngưỡng trên nền tảng mới.

### Phép số học quyết định việc triển khai

Với xác suất tiền nghiệm 2% và giá trị tiên đoán dương 8%, cứ mười hai người được điều tra thì có một người thật sự mắc, hoặc sẽ mắc, lao. Chấp nhận được hay không phụ thuộc vào chi phí điều tra và hậu quả của việc bỏ sót một ca. Đó là quyết định của chương trình, không phải của phòng xét nghiệm.

Hai cách cải thiện phép số học này mà không cần xét nghiệm tốt hơn:

1. **Nâng xác suất tiền nghiệm.** Xét nghiệm người tiếp xúc trong hộ gia đình, người nhiễm HIV, hoặc người đến khám có triệu chứng, thay vì dân số chung.
2. **Xét nghiệm lặp lại.** Vì chữ ký đo nguy cơ ngắn hạn, xét nghiệm mỗi sáu tháng sẽ bắt được người nằm trong cửa sổ đó.

```media
{"items": [{"kind": "image", "src": "media/triage-decision-curve.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7619260/", "title": "Lợi ích ròng của các cách phân loại người cần xét nghiệm khẳng định lao", "note": "Trục ngang là ngưỡng xác suất mà cơ sở y tế chọn để chỉ định xét nghiệm khẳng định. Đường cao nhất tại một ngưỡng là cách làm có lợi nhất tại đó. Khi ngưỡng thấp, xét nghiệm cho tất cả là tốt nhất; khi ngưỡng cao hơn, chữ ký RNA Roe3 vượt CRP. Lựa chọn phụ thuộc vào ngưỡng, không chỉ vào xét nghiệm.", "credit": "Mann T et al., Lancet Microbe 2025;6:101153, Figure 3. CC BY 4.0.", "w": 800, "h": 612}]}
```

```calc
pre-test-probability
```

### Tình hình đến năm 2026

Tổng quan của [Walzl 2026](https://doi.org/10.1016/j.lanmic.2026.101435) cho thấy mức độ sẵn sàng khác nhau giữa các tình huống sử dụng.

| Tình huống sử dụng | Kết quả hiện có |
| --- | --- |
| Dự đoán phát bệnh trong 6 đến 9 tháng | Các chữ ký như RISK11 và Sweeney3 đạt yêu cầu của WHO trong nghiên cứu tiến cứu trên người tiếp xúc hộ gia đình |
| Dự đoán phát bệnh dài hạn | Không chữ ký nào đạt yêu cầu |
| Phân loại người có triệu chứng bằng máu toàn phần | Diện tích dưới đường cong từ 0,80 đến 0,95 tùy đoàn hệ; đa số chữ ký không đạt ngưỡng cũ của WHO khi đo bằng PCR định lượng vi lưu |
| Phân loại bằng que thử máu đầu ngón tay | Que thử ba protein (C-reactive protein, IP-10, serum amyloid A) đạt ngưỡng tối thiểu ở người lớn có triệu chứng tại châu Phi và châu Á |

Ba điểm bổ sung cho bốn bước ở trên:

- **Chữ ký nhiều gen không nhất thiết tốt hơn một gen.** Trong phân tích gộp dữ liệu cá thể, một số bản phiên mã đơn lẻ như *BATF2*, *FCGR1A/B*, *GBP2* và *SERPING1* dự đoán tiến triển trong 12 tháng tương đương chữ ký nhiều gen.
- **Hộp xét nghiệm ba gen Xpert MTB Host Response** đã đạt hiệu năng phân loại ở giai đoạn nguyên mẫu. Độ đặc hiệu thay đổi theo địa phương, dữ liệu ở trẻ em và người nhiễm HIV còn ít, và hiệu năng ở hai nhóm này có vẻ thấp hơn.
- **WHO đã sửa hồ sơ đặc tính sản phẩm mục tiêu cho sàng lọc vào năm 2025.** Hồ sơ mới phân biệt sàng lọc một bước và nhiều bước. Trong quy trình nhiều bước, từng xét nghiệm được phép có ngưỡng thấp hơn, miễn là cả quy trình đạt mục tiêu. Một dấu ấn từng bị loại theo tiêu chuẩn cũ vì vậy có thể được đánh giá lại.

Đến nay WHO chưa khuyến cáo chữ ký phiên mã nào.

### Xpert MTB Host Response trên thực địa, có cả Việt Nam

Hộp xét nghiệm ba gen nói trên nay đã có dữ liệu tiến cứu đa quốc gia, và kết quả cho thấy rõ khoảng cách giữa chữ ký và xét nghiệm dùng được ([FEND-TB, Alkabab và cộng sự 2025](https://doi.org/10.5588/ijtldopen.25.0380)). Nghiên cứu nhận 813 người lớn có triệu chứng nghi lao phổi tại Peru, Nam Phi, Uganda và Việt Nam. Mẫu là máu mao mạch đầu ngón tay, kết quả có trong vòng một giờ, điểm số được tính từ ngưỡng chu kỳ của ba gen GBP5, DUSP3 và TBP. Tiêu chuẩn đối chiếu là nuôi cấy và Xpert MTB/RIF Ultra trên hai mẫu đờm.

Ngưỡng được chọn để đạt ít nhất 90% độ nhạy và tối đa hóa độ đặc hiệu. Kết quả chung là **độ nhạy 91% và độ đặc hiệu 45%**, với diện tích dưới đường cong 0,85. Độ đặc hiệu đó thấp hơn nhiều so với mức tối thiểu 70% của hồ sơ sản phẩm mục tiêu cho xét nghiệm phân loại.

Phần quan trọng với Việt Nam nằm ở phân tích theo nước.

| Nước | Diện tích dưới đường cong | Độ nhạy | Độ đặc hiệu | Giá trị tiên đoán âm |
| --- | --- | --- | --- | --- |
| Peru | 0,94 | 97% | 54% | 98% |
| Uganda | 0,87 | 89% | 38% | 92% |
| Nam Phi | 0,83 | 90% | 45% | 96% |
| Việt Nam | 0,61 | 83% | 27% | 68% |

Việt Nam là ngoại lệ rõ rệt, và không phải do HIV vì không người tham gia nào ở Việt Nam nhiễm HIV. Nhóm tác giả nêu hai cách giải thích. Thứ nhất, người bệnh ở Việt Nam có tải lượng vi khuẩn thấp hơn và ít triệu chứng toàn thân hơn, mà điểm số của xét nghiệm này lại phản ánh mức độ nặng của bệnh: điểm số tương quan nghịch với kết quả soi đờm. Thứ hai, các chữ ký phiên mã hiện có phần lớn được xây dựng từ dữ liệu ở châu Phi, nên ngưỡng có thể phải hiệu chỉnh riêng cho từng quần thể.

Ba kết quả khác đáng ghi nhớ:

- **Ở người nhiễm HIV**, độ nhạy vẫn 93% nhưng độ đặc hiệu chỉ 18%, có thể vì HIV tự nó hoạt hóa đáp ứng interferon type 1 là nền của các chữ ký này.
- **Ở người soi đờm âm tính**, độ nhạy giảm còn 75% và diện tích dưới đường cong chỉ 0,63, trong khi ở người soi đờm dương tính độ nhạy là 98%. Đây đúng là nhóm mà xét nghiệm không dựa vào đờm lẽ ra phải giúp được nhiều nhất.
- **Riêng gen GBP5 cho diện tích dưới đường cong 0,85**, không khác ba gen cộng lại, nên một xét nghiệm đơn giản hơn và rẻ hơn là khả thi.

Một chi tiết kỹ thuật cũng là điều cần nhớ khi chuyển nền tảng: ngưỡng tối ưu cho máu mao mạch không dùng được cho máu tĩnh mạch, vì giá trị của gen TBP khác nhau giữa hai loại bệnh phẩm.

Cần đọc kết quả này trong giới hạn của nó. Nghiên cứu chỉ nhận người khạc được đờm, không nhận lao ngoài phổi, và không theo dõi dọc những người âm tính ban đầu, nên không đánh giá được vai trò của xét nghiệm ở nhóm không lấy được đờm, vốn là lý do ban đầu người ta cần xét nghiệm dựa vào ký chủ.

## Trong thực tế

- **Nêu tình huống sử dụng trong một câu, trước mọi thứ khác.** "Xét nghiệm phân loại cho người lớn bị ho đến khám tại phòng khám tuyến huyện, dùng trước Xpert." Mọi thứ còn lại suy ra từ câu đó.
- **Khóa mô hình, rồi mới thẩm định.** Một mô hình bị chỉnh trong lúc thẩm định thì chưa được thẩm định.
- **Tính tới nền tảng từ sớm.** Nếu đích đến là cartridge với bốn đích đo, thì khám phá ra chữ ký 25 gen không phải là tiến bộ.
- **Báo cáo theo STARD.** Chuẩn báo cáo ở bài 11-12 cũng áp dụng, và người phản biện sẽ đòi.
- **So với CRP và với sàng lọc triệu chứng.** Một xét nghiệm mới phải vượt được thứ phòng khám đang có, chứ không phải thứ họ có hồi 1990.

```order
{"prompt": "Sắp xếp các bước phát triển theo thứ tự", "items": ["Viết hồ sơ sản phẩm mục tiêu và tình huống sử dụng", "Khám phá trên đúng nhóm so sánh", "Rút gọn thành chữ ký nhỏ và khóa mô hình", "Chuyển sang nền tảng triển khai được và xác định lại ngưỡng", "Đánh giá tiến cứu trên quần thể dự kiến", "Quyết định của chương trình về chi phí và hậu quả"]}
```

## Ý chính

- Khoảng cách giữa chữ ký đã công bố và xét nghiệm dùng được là vấn đề đặc tả: triage và lao incipient là hai xét nghiệm khác nhau cho hai nhóm người khác nhau.
- Không chữ ký hiện có nào đạt mốc WHO cho lao incipient trong hai năm; một số tiệm cận được trong 3 đến 6 tháng.
- Chuyển từ giải trình tự sang cartridge PCR làm đổi điểm số, nên phải xác định lại ngưỡng chứ không bê nguyên sang.
- Với xác suất tiền nghiệm 2% và PPV 8%, khoảng mười hai người được điều tra cho mỗi ca thật, và đó là quyết định của chương trình.
- Hai đòn bẩy cải thiện điều này mà không cần xét nghiệm tốt hơn là chọn quần thể nguy cơ cao hơn và xét nghiệm lặp lại.
- Trong nghiên cứu tiến cứu bốn nước, Xpert MTB Host Response đạt độ nhạy 91% nhưng độ đặc hiệu chỉ 45%, không đạt hồ sơ sản phẩm mục tiêu cho xét nghiệm phân loại.
- Hiệu năng ở Việt Nam thấp hơn hẳn các nước khác, phù hợp với tải lượng vi khuẩn thấp hơn và với việc chữ ký được xây dựng chủ yếu trên dữ liệu châu Phi.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Xét nghiệm phân loại (Triage test) | Xét nghiệm sàng lọc | Xét nghiệm dùng trước xét nghiệm khẳng định để quyết định ai cần làm tiếp, ưu tiên độ nhạy |
| Khóa mô hình (Model lock) | Chốt phần phân tích | Cố định mọi tham số và ngưỡng trước khi nhìn thấy dữ liệu thẩm định |
| Chuyển nền tảng (Platform transfer) | Chạy trên máy mới | Thiết lập lại thang đo và ngưỡng trên công nghệ sẽ triển khai |

## Đọc thêm

- WHO. Hồ sơ sản phẩm mục tiêu cho xét nghiệm dự báo tiến triển thành lao (incipient TB). 2024. [WHO](https://www.who.int/publications/i/item/9789240092013)
- WHO. Hồ sơ sản phẩm mục tiêu ưu tiên cao cho các xét nghiệm chẩn đoán lao mới. 2014. [WHO](https://www.who.int/publications/i/item/WHO-HTM-TB-2014.18)
- Gupta RK, Turner CT và cộng sự. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Sweeney TE và cộng sự. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Zak DE và cộng sự. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Walzl G và cộng sự. Advances in tuberculosis diagnostics and biomarkers, 2020-26: scientific evidence, recommendations, gaps, and developmental priorities. *Lancet Microbe* 2026. [PMID 42526490](https://pubmed.ncbi.nlm.nih.gov/42526490/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101435)
- Alkabab Y và cộng sự. Diagnostic accuracy of the Cepheid MTB host response assay for the detection of pulmonary TB. *IJTLD Open* 2025. [PMID 41246462](https://pubmed.ncbi.nlm.nih.gov/41246462/) · [DOI](https://doi.org/10.5588/ijtldopen.25.0380) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12617089/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Gillespie SH và cộng sự. Developing biomarker assays to accelerate tuberculosis drug development: defining target product profiles. *Lancet Microbe* 2024. [PMID 38735303](https://pubmed.ncbi.nlm.nih.gov/38735303/) · [DOI](https://doi.org/10.1016/S2666-5247%2824%2900085-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482786/)
- Quispe-Vicuña C và cộng sự. Diagnostic Accuracy of the Three-Gene Host-Response Test in Blood for Tuberculosis: A Systematic Review. *Int J Microbiol* 2026. [PMID 42999489](https://pubmed.ncbi.nlm.nih.gov/42999489/) · [DOI](https://doi.org/10.1155/ijm/3402245) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13743860/)
