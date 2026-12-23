# Flow và mass cytometry: đếm tế bào bằng protein

> Transcriptomics tìm ra tế bào bạn không ngờ tới. Cytometry đếm những tế bào bạn đã biết.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Transcriptomics cho biết RNA nào đang có. Phép đo đó không cho biết protein có được tạo ra không, nằm ở đâu trên tế bào, hay tế bào đó có phải loại bạn phân lập ra để nghiên cứu được không. Với miễn dịch học, đó thường là toàn bộ câu hỏi: không phải gen nào thay đổi, mà tế bào nào đang làm gì.

Đo dòng tế bào (cytometry) trả lời điều đó, từng tế bào một, bằng protein.

## Khái niệm

### Hai loại máy, một ý tưởng

| | Flow cytometry | Mass cytometry (CyTOF) |
| --- | --- | --- |
| Nhãn đánh dấu | Kháng thể gắn huỳnh quang | Kháng thể gắn đồng vị kim loại hiếm |
| Cách đọc | Ánh sáng ở các bước sóng khác nhau | Khối phổ thời gian bay |
| Giới hạn thực tế | Khoảng 10 đến 28 thông số | Khoảng 40 đến 50 thông số |
| Tốc độ | Hàng nghìn tế bào mỗi giây | Hàng trăm mỗi giây |
| Thu lại được tế bào không? | Có, phân lập (sort) được | Không, tế bào bị bốc hơi |
| Chi phí và khả năng tiếp cận | Phổ biến | Rất ít trung tâm |

Hạn chế của flow cytometry là **chồng phổ**: các chất huỳnh quang phát xạ trên những dải rộng chồng lên nhau, nên càng thêm màu thì bù trừ (compensation) càng khó. Đồng vị kim loại không chồng nhau, nên mass cytometry mang được nhiều dấu ấn đến vậy. Cái giá là mất tế bào và mất tốc độ.

```media
{"items": [{"kind": "image", "src": "media/spectral-flow-principle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13746239/", "title": "Đo tế bào dòng chảy thông thường và đo tế bào dòng chảy toàn phổ", "note": "Phần A: mỗi chất huỳnh quang có một kênh riêng, phổ chồng lấn nhau nên phải bù trừ tín hiệu. Phần B: máy ghi toàn bộ phổ rồi dùng phần mềm tách từng chất. Máy đo khối phổ tế bào giải quyết cùng vấn đề chồng lấn theo cách khác, bằng nhãn kim loại; hình này không vẽ loại máy đó.", "credit": "Zhu Y et al., Front Immunol 2026;17:2005073, Figure 1. CC BY 4.0.", "w": 1400, "h": 1046}]}
```

### Một panel cho lao thường hỏi gì

1. **Có những tế bào nào.** Dấu ấn dòng tế bào: CD3, CD4, CD8, CD14, CD19, CD56.
2. **Chúng đang ở trạng thái nào.** Hoạt hóa: HLA-DR, CD38, CD69. Biệt hóa: CCR7, CD45RA, CD27. Kiệt sức hoặc điều hòa: PD-1, CTLA-4, PD-L1.
3. **Chúng tạo ra cái gì.** Nhuộm cytokine nội bào sau khi kích thích ngắn bằng kháng nguyên Mtb: IFN-gamma, TNF, IL-2, IL-17.

Mục thứ ba là nền tảng của **xét nghiệm T cell đặc hiệu kháng nguyên**, họ hàng chi tiết hơn của IGRA. IGRA (bài 03-07) cho một con số, tổng lượng IFN-gamma. Flow cytometry cho thấy T cell nào tạo ra nó, và còn tạo ra gì khác cùng lúc. Kiểu đồng sản xuất này nhiều lần được đề xuất để phân biệt các trạng thái nhiễm, và cũng nhiều lần tỏ ra kém lặp lại giữa các đoàn hệ hơn kỳ vọng.

### Hạn chế cần nói thẳng

Panel kháng thể là hướng giả thuyết. Bạn chỉ nhìn thấy những dấu ấn bạn đã chọn. Giải trình tự RNA đơn tế bào tìm ra loại tế bào bạn không ngờ tới; cytometry định lượng loại bạn đã biết. Hai cách bổ sung cho nhau, và ngày càng được kết hợp, bằng cách đọc thẻ gắn kháng thể song song với RNA trong cùng một giọt.

```match
{"prompt": "Ghép câu hỏi với công cụ phù hợp hơn", "pairs": [["Trong u hạt (granuloma) này có quần thể tế bào mới nào không ngờ tới không?", "Giải trình tự RNA đơn tế bào"], ["Bao nhiêu phần trăm CD4 T cell tạo IFN-gamma và TNF sau khi kích thích bằng ESAT-6?", "Flow cytometry kèm nhuộm nội bào"], ["Tôi cần 40 dấu ấn protein trên cùng một tế bào", "Mass cytometry"], ["Tôi cần phân lập các tế bào này ra để nuôi cấy", "Flow cytometry có sort"]]}
```

## Trong thực tế

- **Gating là một phán đoán, nên hãy làm cho nó lặp lại được.** Lưu lại chiến lược gating, dùng chứng fluorescence-minus-one, và khi có thể thì dùng phân cụm tự động để kết quả không phụ thuộc vào người vẽ khung.
- **Điều kiện kích thích quyết định câu trả lời.** Thời gian kích thích, kháng nguyên, và chất ức chế vận chuyển protein đều làm thay đổi kết quả cytokine. Hai phòng xét nghiệm báo cáo khác nhau thường là khác ở chỗ này, không phải khác về sinh học.
- **Hiệu ứng lô cũng áp dụng ở đây.** Lô kháng thể trôi theo thời gian. Hãy chạy một mẫu tham chiếu, cùng một ống PBMC đông lạnh, trong mọi lô.
- **PBMC đông lạnh mất bạch cầu hạt.** Nếu bạch cầu trung tính quan trọng với câu hỏi của bạn thì phải dùng máu toàn phần tươi.

## Ý chính

- Cytometry đo protein trên từng tế bào; flow cytometry cho phép sort và phổ biến, mass cytometry mang nhiều dấu ấn hơn nhưng phá hủy tế bào.
- Một panel cho lao thường hỏi có tế bào nào, chúng ở trạng thái nào, và tạo ra cytokine gì sau kích thích kháng nguyên.
- Phân tích cytokine đặc hiệu kháng nguyên là bản chi tiết của IGRA, và các chữ ký đề xuất từ đó thường không lặp lại được giữa các đoàn hệ.
- Panel chỉ nhìn thấy dấu ấn bạn đã chọn, nên cytometry định lượng quần thể đã biết còn giải trình tự RNA đơn tế bào khám phá quần thể chưa biết.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Gating | Chọn tế bào | Một chuỗi ranh giới do người vẽ để định nghĩa từng quần thể; là nguồn biến thiên lớn giữa các phòng xét nghiệm |
| Polyfunctional T cell | T cell tốt hơn | Tế bào tạo đồng thời từ hai cytokine trở lên; ý nghĩa bảo vệ của nó trong lao vẫn chưa ngã ngũ |
| Bù trừ (compensation) | Một phép hiệu chỉnh | Trừ bằng toán học phần tín hiệu mà một chất huỳnh quang đóng góp vào đầu dò khác |

## Đọc thêm

- Esaulova E và cộng sự. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Nemes E và cộng sự. Prevention of M. tuberculosis infection with H4:IC31 vaccine or BCG revaccination. *N Engl J Med* 2018. [PMID 29996082](https://pubmed.ncbi.nlm.nih.gov/29996082/) · [DOI](https://doi.org/10.1056/NEJMoa1714021)
- Gideon HP và cộng sự. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Nasir Goronyo N và cộng sự. CD137 in tuberculosis: a scoping review of an emerging immune checkpoint at the crossroads of diagnosis, prognosis, and therapy. *Front Immunol* 2025. [PMID 41256867](https://pubmed.ncbi.nlm.nih.gov/41256867/) · [DOI](https://doi.org/10.3389/fimmu.2025.1682269) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12620493/)
- Zhu Y và cộng sự. Spectral flow cytometry for high-dimensional immune profiling: from technological advances to multimodal precision immunology. *Front Immunol* 2026. [PMID 43005481](https://pubmed.ncbi.nlm.nih.gov/43005481/) · [DOI](https://doi.org/10.3389/fimmu.2026.2005073) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13746239/)
