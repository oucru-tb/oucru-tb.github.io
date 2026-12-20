# Flow và mass cytometry: đếm tế bào bằng protein

> Transcriptomics tìm ra tế bào bạn không ngờ tới. Cytometry đếm những tế bào bạn đã biết.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần học trước:** 09-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Transcriptomics cho biết RNA nào đang có. Nó không cho biết protein có được tạo ra không, nằm ở đâu trên tế bào, hay tế bào đó có phải loại bạn phân lập ra để nghiên cứu được không. Với miễn dịch học, đó thường là toàn bộ câu hỏi: không phải gene nào thay đổi, mà tế bào nào đang làm gì.

Cytometry (đo dòng tế bào) trả lời điều đó, từng tế bào một, bằng protein.

## Khái niệm

### Hai loại máy, một ý tưởng

| | Flow cytometry | Mass cytometry (CyTOF) |
| --- | --- | --- |
| Nhãn đánh dấu | Antibody (kháng thể) gắn huỳnh quang | Antibody gắn đồng vị kim loại hiếm |
| Cách đọc | Ánh sáng ở các bước sóng khác nhau | Khối phổ thời gian bay |
| Giới hạn thực tế | Khoảng 10 đến 28 thông số | Khoảng 40 đến 50 thông số |
| Tốc độ | Hàng nghìn tế bào mỗi giây | Hàng trăm mỗi giây |
| Thu lại được tế bào không? | Có, sort (phân lập) được | Không, tế bào bị bốc hơi |
| Chi phí và khả năng tiếp cận | Phổ biến | Rất ít trung tâm |

Hạn chế của flow cytometry là **chồng phổ**: các chất huỳnh quang phát xạ trên những dải rộng chồng lên nhau, nên càng thêm màu thì compensation (bù trừ) càng khó. Đồng vị kim loại không chồng nhau, nên mass cytometry mang được nhiều dấu ấn đến vậy. Cái giá là mất tế bào và mất tốc độ.

### Một panel cho lao thường hỏi gì

1. **Có những tế bào nào.** Dấu ấn dòng tế bào: CD3, CD4, CD8, CD14, CD19, CD56.
2. **Chúng đang ở trạng thái nào.** Hoạt hóa: HLA-DR, CD38, CD69. Biệt hóa: CCR7, CD45RA, CD27. Kiệt sức hoặc điều hòa: PD-1, CTLA-4, PD-L1.
3. **Chúng tạo ra cái gì.** Nhuộm cytokine nội bào sau khi kích thích ngắn bằng antigen (kháng nguyên) Mtb: IFN-gamma, TNF, IL-2, IL-17.

Mục thứ ba là nền tảng của **xét nghiệm T cell đặc hiệu antigen**, họ hàng chi tiết hơn của IGRA. IGRA (bài 03-07) cho một con số, tổng lượng IFN-gamma. Flow cytometry cho thấy T cell nào tạo ra nó, và còn tạo ra gì khác cùng lúc. Kiểu đồng sản xuất này nhiều lần được đề xuất để phân biệt các trạng thái nhiễm, và cũng nhiều lần tỏ ra kém lặp lại giữa các đoàn hệ hơn kỳ vọng.

### Hạn chế cần nói thẳng

Panel antibody là hướng giả thuyết. Bạn chỉ nhìn thấy những dấu ấn bạn đã chọn. Sequencing (giải trình tự) RNA đơn tế bào tìm ra loại tế bào bạn không ngờ tới; cytometry định lượng loại bạn đã biết. Hai cách bổ sung cho nhau, và ngày càng được kết hợp, bằng cách đọc thẻ gắn antibody song song với RNA trong cùng một giọt.

```match
{"prompt": "Ghép câu hỏi với công cụ phù hợp hơn", "pairs": [["Trong granuloma này có quần thể tế bào mới nào không ngờ tới không?", "Sequencing RNA đơn tế bào"], ["Bao nhiêu phần trăm CD4 T cell tạo IFN-gamma và TNF sau khi kích thích bằng ESAT-6?", "Flow cytometry kèm nhuộm nội bào"], ["Tôi cần 40 dấu ấn protein trên cùng một tế bào", "Mass cytometry"], ["Tôi cần phân lập các tế bào này ra để nuôi cấy", "Flow cytometry có sort"]]}
```

## Trong thực tế

- **Gating là một phán đoán, nên hãy làm cho nó lặp lại được.** Lưu lại chiến lược gating, dùng chứng fluorescence-minus-one, và khi có thể thì dùng phân cụm tự động để kết quả không phụ thuộc vào người vẽ khung.
- **Điều kiện kích thích quyết định câu trả lời.** Thời gian kích thích, antigen, và chất ức chế vận chuyển protein đều làm thay đổi kết quả cytokine. Hai phòng xét nghiệm báo cáo khác nhau thường là khác ở chỗ này, không phải khác về sinh học.
- **Hiệu ứng lô cũng áp dụng ở đây.** Lô antibody trôi theo thời gian. Hãy chạy một mẫu tham chiếu, cùng một ống PBMC đông lạnh, trong mọi lô.
- **PBMC đông lạnh mất bạch cầu hạt.** Nếu neutrophil quan trọng với câu hỏi của bạn thì phải dùng máu toàn phần tươi.

## Ý chính

- Cytometry đo protein trên từng tế bào; flow cytometry cho phép sort và phổ biến, mass cytometry mang nhiều dấu ấn hơn nhưng phá hủy tế bào.
- Một panel cho lao thường hỏi có tế bào nào, chúng ở trạng thái nào, và tạo ra cytokine gì sau kích thích antigen.
- Phân tích cytokine đặc hiệu antigen là bản chi tiết của IGRA, và các chữ ký đề xuất từ đó thường không lặp lại được giữa các đoàn hệ.
- Panel chỉ nhìn thấy dấu ấn bạn đã chọn, nên cytometry định lượng quần thể đã biết còn sequencing RNA đơn tế bào khám phá quần thể chưa biết.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Gating | Chọn tế bào | Một chuỗi ranh giới do người vẽ để định nghĩa từng quần thể; là nguồn biến thiên lớn giữa các phòng xét nghiệm |
| Polyfunctional T cell | T cell tốt hơn | Tế bào tạo đồng thời từ hai cytokine trở lên; ý nghĩa bảo vệ của nó trong lao vẫn chưa ngã ngũ |
| Compensation (bù trừ) | Một phép hiệu chỉnh | Trừ bằng toán học phần tín hiệu mà một chất huỳnh quang đóng góp vào đầu dò khác |

## Đọc thêm

- Esaulova E và cộng sự. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Nemes E và cộng sự. Prevention of M. tuberculosis infection with H4:IC31 vaccine or BCG revaccination. *N Engl J Med* 2018. [PMID 29996082](https://pubmed.ncbi.nlm.nih.gov/29996082/) · [DOI](https://doi.org/10.1056/NEJMoa1714021)
- Gideon HP và cộng sự. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)
