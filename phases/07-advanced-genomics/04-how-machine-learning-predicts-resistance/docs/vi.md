# Học máy dự đoán kháng thuốc như thế nào

> Học quy tắc từ dữ liệu thay vì từ người biên soạn, và liệu điều đó có thực sự tốt hơn.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-09
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Danh mục đột biến là một bảng tra: biến thể này nghĩa là kháng thuốc, biến thể kia thì không, và mọi thứ không có trong bảng đều là chưa rõ. Nó hoạt động được vì có người biên soạn, và nó thất bại đúng ở chỗ công việc biên soạn chưa vươn tới, tức là các biến thể hiếm, các tổ hợp biến thể, và những thuốc có ít dữ liệu kiểu hình.

Học máy là nỗ lực học mối liên hệ từ kiểu gen sang kiểu hình từ dữ liệu thay vì từ người biên soạn.

## Khái niệm

### Các mô hình làm gì

Một mô hình được huấn luyện trên các hệ gen có kèm kết quả nhạy cảm thuốc kiểu hình, học xem mẫu hình nào dự đoán kháng thuốc, rồi áp dụng cho hệ gen mới. Có hai nhóm chiếm ưu thế:

| Nhóm | Cách hoạt động |
| --- | --- |
| Tăng cường độ dốc (như XGBoost) | Dựng nhiều cây quyết định nhỏ nối tiếp nhau, cây sau sửa lỗi của cây trước |
| Mạng nơ ron dựa trên cơ chế chú ý | Học xem phần nào của dữ liệu đầu vào quan trọng cho từng dự đoán, và có thể chia sẻ thông tin giữa các thuốc |

Một tổng quan hệ thống (systematic review) trên 15 nghiên cứu bao gồm 20 mô hình khác nhau ghi nhận cả hai nhóm đều cho kết quả tốt ([Areeya 2026](https://doi.org/10.1186/s12879-026-14318-y)):

- **Isoniazid**: 13 trong 18 mô hình có báo cáo độ nhạy đạt từ 90% trở lên.
- **Rifampicin**: 16 trong 17 mô hình đạt từ 90% trở lên.
- Một mạng chú ý phân cấp có chuyển giao nhiệm vụ đạt diện tích dưới đường cong **97,9% với isoniazid và 99,1% với rifampicin**.
- **Pyrazinamide** là thuốc khó nhất, với độ nhạy dao động từ **56% đến 98%** giữa các mô hình; một phương pháp tăng cường độ dốc trên toàn hệ gen đạt độ nhạy 95% và độ đặc hiệu 99% trên một bộ dữ liệu.

```media
{"items": [{"kind": "image", "src": "media/ml-mic-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11326700/", "title": "Quy trình học máy dự đoán nồng độ ức chế tối thiểu và mức nhạy cảm với 13 thuốc từ dữ liệu giải trình tự", "note": "Đầu vào là các đoạn trình tự ngắn lấy từ đoạn đọc, không phải danh sách đột biến đã biết. Mỗi thuốc có một mô hình riêng. Đầu ra gồm nồng độ ức chế tối thiểu dự đoán và kết luận kháng (R) hoặc nhạy (S).", "credit": "CRyPTIC consortium, PLoS Comput Biol 2024;20:e1012260, Figure 1. CC BY 4.0.", "w": 1400, "h": 441}]}
```

### Học máy có hơn danh mục đột biến không?

Chưa rõ ràng, và đây mới là kết quả quan trọng nhất. Một tổng quan hệ thống và phân tích gộp (meta-analysis) về hiệu năng các công cụ (PROSPERO CRD420261342739) tổng hợp 28 đánh giá theo từng thuốc từ bảy công cụ và so sánh các cách tiếp cận ([Peng 2026](https://doi.org/10.3390/microorganisms14081824)):

| Cách tiếp cận | Độ nhạy gộp |
| --- | --- |
| Công cụ dựa trên quy tắc | 0,920 |
| Công cụ học máy | 0,899 |
| Công cụ lai | 0,951 |

Độ nhạy gộp chung là 0,930 (KTC 95% 0,907 đến 0,948) và độ đặc hiệu 0,962 (0,929 đến 0,981), với độ nhạy cao nhất ở rifampicin (0,960) và isoniazid (0,933), thấp nhất ở pyrazinamide (0,860). Nhóm tác giả lưu ý các so sánh ở cấp công cụ này chỉ dựa trên bảy phân tích, nên thứ hạng mang tính thăm dò chứ chưa phải kết luận.

Tóm lại một cách trung thực: **học máy chưa rõ ràng vượt qua được các quy tắc biên soạn với thuốc hàng một, và cách tiếp cận lai, dùng cả hai, có vẻ hứa hẹn nhất.**

### Hiệu năng thực sự thay đổi ở đâu

Một phân tích gộp thứ ba, trên 39 nghiên cứu và 144.623 hệ gen qua sáu công cụ mã nguồn mở đang được duy trì, đặt câu hỏi điều gì gây ra sự dao động ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)). Hồi quy gộp của nghiên cứu này cho thấy **tỷ lệ kháng rifampicin là yếu tố dự báo chính của việc giảm độ đặc hiệu** trên các thuốc hàng một (β từ −1,5 đến −3,6 trên thang logit, tỷ lệ phát hiện sai q < 0,05).

Đó là nhận định về nơi công cụ được dùng, không phải về bản thân công cụ. Cùng một phần mềm sẽ cho kết quả khác nhau ở một cơ sở tuyến cuối có tỷ lệ kháng thuốc cao và ở một cơ sở cộng đồng có tỷ lệ thấp, và đó là lý do không thể mặc định rằng một con số độ chính xác đã công bố sẽ chuyển sang được.

### Các tổng quan đòi hỏi gì trước khi dùng trên lâm sàng

Bài tổng quan về học máy nói rõ những gì còn thiếu, và danh sách này là bảng kiểm để đánh giá bất kỳ bài báo cùng loại nào:

- **Đánh giá nguy cơ sai lệch chính thức**, mà phần lớn nghiên cứu không thực hiện.
- **Đề cương được đăng ký trước.**
- **Thẩm định ngoại**, trên dữ liệu từ nguồn khác với bộ huấn luyện.
- **So sánh đối chiếu** với các công cụ lâm sàng đang dùng.
- **Thẩm định lâm sàng tiến cứu** trước khi triển khai.

Một mô hình báo cáo độ chính xác xuất sắc trên phần dữ liệu tách ra từ chính bộ huấn luyện của nó gần như chưa chứng minh được gì về khả năng dùng trên lâm sàng.

### Tổng quan hệ thống về các mô hình đã công bố

Một tổng quan hệ thống đã rà soát các mô hình học máy dự đoán kháng thuốc từ dữ liệu giải trình tự toàn hệ gen, gồm 15 nghiên cứu với 20 mô hình khác nhau ([Areeya và cộng sự 2026](https://doi.org/10.1186/s12879-026-14318-y)). Bức tranh rút ra giúp người đọc biết cần chờ đợi điều gì.

**Với isoniazid và rifampicin, gần như mô hình nào cũng tốt.** Trong số các mô hình có báo cáo độ nhạy, 13 trên 18 mô hình đạt độ nhạy từ 90 phần trăm trở lên với isoniazid, và 16 trên 17 mô hình đạt mức đó với rifampicin. Mô hình tốt nhất đạt diện tích dưới đường cong 97,9 phần trăm với isoniazid và 99,1 phần trăm với rifampicin. Điều này hợp lý, vì cơ chế kháng hai thuốc này tập trung ở ít gen và đã được mô tả kỹ.

**Với pyrazinamide thì khoảng cách giữa các mô hình mở rộng ra.** Độ nhạy báo cáo thấp nhất chỉ 56 phần trăm. Các mô hình đơn giản hoặc tuyến tính kém hẳn so với mô hình tăng cường gradient chạy trên toàn hệ gen và mô hình học sâu có cơ chế chú ý. Nguyên nhân nằm ở sinh học: đột biến kháng pyrazinamide rải rác khắp gen *pncA*, không tập trung thành điểm nóng.

**Mô hình đơn giản vẫn có chỗ đứng.** Hồi quy logistic vẫn cạnh tranh được với mạng học sâu ở nhiều thuốc, với ưu thế lớn về khả năng diễn giải, và là lựa chọn hợp lý khi dữ liệu vừa phải hoặc khi không có năng lực tính toán.

Nhóm tác giả nêu một điểm thực hành quan trọng: **hai loại sai không tương đương nhau**. Bỏ sót kháng thuốc dẫn tới điều trị bằng phác đồ không hiệu quả, thất bại điều trị và lan truyền tiếp. Gọi nhầm nhạy cảm thành kháng dẫn tới dùng thuốc hàng hai, vốn độc hơn, đắt hơn và thường kém hiệu lực hơn. Vì vậy ngưỡng quyết định nên được tối ưu riêng cho từng thuốc, chứ không mặc định lấy mốc xác suất 0,5.

Tổng quan này cũng có giới hạn, và chính nhóm tác giả nêu rõ: các mô hình được huấn luyện trên những bộ dữ liệu khác nhau, với phân bố lineage khác nhau và cách thẩm định khác nhau, nên **không xếp hạng trực tiếp được giữa các mô hình**. Nhóm tác giả cũng không đánh giá nguy cơ sai lệch của từng nghiên cứu, và việc chọn lọc nghiên cứu do một người thực hiện.

## Trong thực tế

Một mô hình mới báo cáo độ chính xác 99% khi dự đoán kháng pyrazinamide.

Ba câu hỏi quyết định điều này có ý nghĩa hay không. Mô hình được thẩm định trên bộ dữ liệu độc lập từ một bối cảnh khác, hay trên phần tách ra từ dữ liệu huấn luyện? Mô hình có được so sánh với TBProfiler hay Mykrobe trên cùng các mẫu không? Và tỷ lệ kháng thuốc trong bộ thẩm định là bao nhiêu, khi mà tỷ lệ này chi phối độ đặc hiệu? Nếu không có câu trả lời, 99% là con số về một bộ dữ liệu, không phải về pyrazinamide.

## Ý chính

- Học máy học mối liên hệ từ kiểu gen sang kiểu hình từ dữ liệu thay vì từ danh mục biên soạn, và mạnh nhất ở đúng chỗ danh mục yếu nhất.
- Tăng cường độ dốc và mạng chú ý đều cho kết quả tốt; một mô hình chú ý đạt diện tích dưới đường cong 97,9% với isoniazid và 99,1% với rifampicin.
- Pyrazinamide vẫn là thuốc khó nhất, với độ nhạy dao động từ 56% đến 98% giữa các mô hình.
- Độ nhạy gộp là 0,920 với công cụ dựa trên quy tắc, 0,899 với công cụ học máy và 0,951 với công cụ lai, nên học máy chưa rõ ràng vượt qua quy tắc biên soạn.
- Tỷ lệ kháng rifampicin là yếu tố dự báo chính của việc giảm độ đặc hiệu, nên độ chính xác đã công bố không chuyển sang bối cảnh khác được.
- Với isoniazid và rifampicin, gần như mô hình nào cũng đạt độ nhạy từ 90 phần trăm trở lên; với pyrazinamide, độ nhạy báo cáo có khi chỉ 56 phần trăm.
- Bỏ sót kháng thuốc và gọi nhầm thành kháng gây hậu quả khác nhau, nên ngưỡng quyết định phải tối ưu riêng cho từng thuốc.
- Các mô hình được huấn luyện và thẩm định trên những bộ dữ liệu khác nhau nên không xếp hạng trực tiếp được với nhau.

## Tự kiểm tra

```quiz
[
 {"q": "Độ nhạy gộp là 0,920 với công cụ dựa trên quy tắc, 0,899 với học máy và 0,951 với công cụ lai. Điều gì rút ra?", "options": ["Học máy vượt trội rõ ràng so với danh mục ở mọi thuốc đã xét", "Học máy chưa hơn rõ rệt; công cụ lai có vẻ hứa hẹn nhất", "Nên bỏ hẳn công cụ dựa trên quy tắc vì đã lỗi thời", "Đã chứng minh dứt khoát rằng công cụ lai là tốt nhất"], "answer": 1, "explain": "So sánh chỉ dựa trên bảy phân tích ở cấp công cụ, nên mang tính thăm dò chứ chưa phải kết luận."},
 {"q": "Thuốc nào vẫn khó dự đoán nhất từ hệ gen?", "options": ["Rifampicin", "Isoniazid", "Pyrazinamide", "Ethambutol"], "answer": 2, "explain": "Độ nhạy gộp cho pyrazinamide qua các công cụ cũng thấp nhất, ở mức 0,860. Độ nhạy với pyrazinamide dao động từ 56% đến 98% giữa các mô hình."},
 {"q": "Hồi quy gộp cho thấy tỷ lệ kháng rifampicin là yếu tố dự báo chính của việc giảm độ đặc hiệu. Điều đó nghĩa là gì?", "options": ["Các công cụ bị lỗi và cần được viết lại từ đầu", "Cùng một công cụ cho kết quả khác nhau tùy bối cảnh", "Không nên xét nghiệm rifampicin ở nơi có nhiều kháng thuốc", "Độ đặc hiệu không quan trọng bằng độ nhạy của công cụ"], "answer": 1, "explain": "Một cơ sở tuyến cuối có tỷ lệ kháng thuốc cao và một cơ sở cộng đồng tỷ lệ thấp không phải cùng một môi trường thẩm định. Vì vậy độ chính xác đã công bố không tự động áp dụng được cho nơi khác."},
 {"q": "Một mô hình báo cáo độ chính xác 99% trên phần dữ liệu tách ra từ chính bộ huấn luyện của nó. Nó đã chứng minh được gì về khả năng dùng trên lâm sàng?", "options": ["Mô hình đã sẵn sàng để triển khai trong thực hành lâm sàng", "Gần như chưa chứng minh được gì; vẫn cần thẩm định ngoại", "Danh mục đột biến đã lỗi thời và có thể được thay thế", "Kháng thuốc này dễ dự đoán ở mọi quần thể người bệnh"], "answer": 1, "explain": "Bài tổng quan còn yêu cầu đánh giá nguy cơ sai lệch chính thức và đề cương đăng ký trước, mà phần lớn nghiên cứu không có."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Tăng cường độ dốc", "back": "Phương pháp tổ hợp dựng nhiều cây quyết định nhỏ nối tiếp nhau, cây sau sửa lỗi của cây trước. Một trong hai nhóm mạnh nhất cho dự đoán kháng thuốc."},
 {"front": "Mạng nơ ron dựa trên cơ chế chú ý", "back": "Mô hình học xem phần nào của dữ liệu đầu vào quan trọng cho từng dự đoán và có thể chia sẻ thông tin giữa các thuốc. Một mô hình đạt diện tích dưới đường cong 99,1% với rifampicin."},
 {"front": "Công cụ lai", "back": "Công cụ kết hợp quy tắc biên soạn với mô hình học được. Độ nhạy gộp 0,951, cao nhất trong ba cách tiếp cận ở một so sánh thăm dò."},
 {"front": "Thẩm định ngoại", "back": "Kiểm tra mô hình trên dữ liệu từ nguồn khác với bộ huấn luyện. Phần tách ra từ chính bộ huấn luyện không phải là thẩm định ngoại."},
 {"front": "Ảnh hưởng của tỷ lệ kháng thuốc lên độ đặc hiệu", "back": "Tỷ lệ kháng rifampicin là yếu tố dự báo chính của việc giảm độ đặc hiệu, nên cùng một công cụ cho kết quả khác nhau ở tuyến cuối và ở cơ sở cộng đồng."}
]
```

## Đọc thêm

- Areeya HB và cộng sự. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y)
- Peng B và cộng sự. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824)
- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Areeya HB và cộng sự. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13846143/)
