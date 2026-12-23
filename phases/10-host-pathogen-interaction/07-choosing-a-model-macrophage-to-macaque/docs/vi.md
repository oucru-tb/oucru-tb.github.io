# Chọn mô hình: từ đại thực bào tới khỉ

> Một mô hình sai theo cách không liên quan tới câu hỏi của bạn vẫn là mô hình tốt.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 10-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mọi kết quả trong giai đoạn này đều đến từ một mô hình, và không mô hình nào là một người bệnh. Câu hỏi không bao giờ là "mô hình này có thực tế không" mà là "mô hình này có đủ cho câu hỏi này không". Một mô hình sai theo cách không liên quan tới câu hỏi của bạn vẫn là một mô hình tốt.

## Khái niệm

### Cái thang, và mỗi bậc phải trả giá gì

| Mô hình | Điểm mạnh | Không cho thấy được gì |
| --- | --- | --- |
| Dòng tế bào đại thực bào (THP-1, RAW) | Rẻ, mở rộng được, dễ thao tác di truyền; là nền cho sàng lọc CRISPR | Kiến trúc mô, miễn dịch thích ứng, khác biệt giữa người hiến |
| Đại thực bào người nguyên phát từ bạch cầu đơn nhân | Sinh học người, biến dị di truyền giữa người hiến | Chuẩn hóa, sàng lọc quy mô lớn |
| Đại thực bào biệt hóa từ iPSC | Của người, chỉnh sửa gen được, tái tạo được | Mức trưởng thành khác đại thực bào ở mô |
| Nuôi cấy 3D giống u hạt (granuloma) | Có phần cấu trúc, dùng tế bào người | Mạch máu, toàn bộ phổ miễn dịch |
| Ấu trùng cá ngựa vằn, *M. marinum* | Quan sát trực tiếp u hạt hình thành trong cơ thể sống; di truyền thuận | Không có phổi; miễn dịch thích ứng chưa trưởng thành ở giai đoạn ấu trùng |
| Chuột, C57BL/6 và tương tự | Trong cơ thể sống, rẻ, bộ công cụ di truyền khổng lồ | Không tạo u hạt hoại tử bã đậu, thiếu oxy |
| Chuột, C3HeB/FeJ | Tổn thương hoại tử, thiếu oxy, nên nghiên cứu được mức thấm thuốc | Vẫn là chuột; tổn thương biến thiên rất nhiều |
| Thỏ, chuột lang | Hoại tử bã đậu, tạo hang ở thỏ | Hạn chế về hóa chất và công cụ di truyền |
| Khỉ | Toàn bộ phổ bệnh của người: tiềm ẩn, tái hoạt, u hạt đa dạng | Chi phí, đạo đức, số lượng ít |

```media
{"items": [{"kind": "image", "src": "media/animal-model-share.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12256473/", "title": "Tỷ trọng các công bố về bệnh lao theo loài động vật thí nghiệm", "note": "Chuột nhắt chiếm gần một nửa, còn linh trưởng, mô hình gần người nhất, chỉ chiếm 1,5%. Mức phổ biến phản ánh chi phí và sự thuận tiện, không phản ánh mức độ giống bệnh ở người. Số liệu dựa trên tìm kiếm PubMed tháng 11 năm 2024.", "credit": "Schmidiger S and Portevin D, Front Cell Infect Microbiol 2025;15:1595076, Figure 1. CC BY 4.0.", "w": 781, "h": 562}]}
```

### Hai điểm cụ thể đáng biết

**Locus sst1.** Kramnik và cộng sự lập bản đồ một locus trên nhiễm sắc thể 1 của chuột điều khiển tính dễ mắc lao, khác với Nramp1 và tác động theo cách đặc hiệu cho phổi. Chuột dễ mắc có hoại tử lan rộng với vi khuẩn nhân lên ngoại bào không bị kìm hãm, còn chuột đề kháng tạo u hạt kẽ và kiểm soát được vi khuẩn. Đó là lý do **chuột C3HeB/FeJ tạo tổn thương hoại tử giống người** còn các dòng phòng thí nghiệm chuẩn thì không, và là lý do nghiên cứu thuốc trên hai dòng có thể cho kết quả trái nhau.

**Khỉ.** Scanga và Flynn trình bày vì sao linh trưởng không phải người đã trở thành mô hình tham chiếu: chúng tái hiện toàn bộ phổ kết cục nhiễm trùng và bệnh lý thấy ở người, kể cả tình trạng tiềm ẩn. Công trình u hạt đơn tế bào ở bài 09-04 phụ thuộc vào điều này: khả năng đếm vi khuẩn trong từng u hạt riêng lẻ trong cùng một con vật, và chụp hình chúng theo thời gian, không mô hình nào khác có.

### Cách chọn

Hãy hỏi ba câu, theo thứ tự:

1. **Tuyên bố là gì?** "Gene vi khuẩn này cần trong tổn thương hoại tử" là tuyên bố khác với "gen này cần trong đại thực bào".
2. **Mô hình nào có thể bác bỏ nó?** Không phải mô hình nào ủng hộ nó.
3. **Điểm không khớp đã biết là gì?** Hãy nêu trong phần hạn chế trước khi người phản biện nêu.

```order
{"prompt": "Sắp xếp các mô hình theo mức tương đồng cấu trúc tăng dần so với tổn thương lao ở người", "items": ["Dòng tế bào đại thực bào", "Đại thực bào người nguyên phát nuôi 2D", "U hạt ở ấu trùng cá ngựa vằn", "Phổi chuột C57BL/6", "Tổn thương hoại tử ở chuột C3HeB/FeJ", "U hạt ở khỉ"]}
```

## Trong thực tế

- **Báo cáo dòng vật, đường gây nhiễm, liều và thời điểm.** Gây nhiễm khí dung liều thấp và tiêm tĩnh mạch liều cao là hai bệnh khác nhau trên cùng một con vật.
- **Kết quả âm tính gắn với mô hình.** "Không có tác dụng" ở C57BL/6 không chuyển sang tổn thương hoại tử được.
- **Dùng mô hình rẻ để tạo giả thuyết và mô hình đắt để kiểm chứng.** Sàng lọc trên dòng tế bào, khẳng định trên tế bào nguyên phát, câu hỏi quyết định thì làm trên động vật.
- **Một kết quả in vitro có kèm kiểu gen người thường mạnh hơn một kết quả in vivo trên chuột cận huyết**, nếu câu hỏi là về biến dị ở người.

## Ý chính

- Câu hỏi là tính đầy đủ cho một tuyên bố cụ thể, không phải tính thực tế nói chung.
- Locus sst1 giải thích vì sao chuột C3HeB/FeJ tạo tổn thương hoại tử, thiếu oxy, giống người còn các dòng phòng thí nghiệm phổ biến thì không.
- Khỉ tái hiện toàn bộ phổ bệnh ở người, kể cả tiềm ẩn, nên các nghiên cứu theo từng u hạt được làm trên khỉ.
- Hãy chọn mô hình có thể bác bỏ được tuyên bố, và tự nêu ra điểm không khớp đã biết.
- Đường gây nhiễm, liều và thời điểm là một phần của mô hình và phải được báo cáo.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Mô hình (model) | Một thí nghiệm trên động vật | Một hệ thống xác định được chọn để trả lời một câu hỏi cụ thể, với các điểm không khớp đã biết và được nêu rõ |
| Hoại tử bã đậu (caseation) | Hoại tử | Một dạng hoại tử riêng trông như phô mai, đặc trưng của lao ở người và không có ở các dòng chuột phổ biến |
| Di truyền thuận (Forward genetics) | Chỉnh sửa gen | Đi từ kiểu hình để tìm ra gen chịu trách nhiệm, như trong việc lập bản đồ sst1 |

## Đọc thêm

- Scanga CA, Flynn JL. Modeling tuberculosis in nonhuman primates. *Cold Spring Harb Perspect Med* 2014. [PMID 25213189](https://pubmed.ncbi.nlm.nih.gov/25213189/) · [DOI](https://doi.org/10.1101/cshperspect.a018564)
- Kramnik I và cộng sự. Genetic control of resistance to experimental infection with virulent Mycobacterium tuberculosis. *Proc Natl Acad Sci U S A* 2000. [PMID 10890913](https://pubmed.ncbi.nlm.nih.gov/10890913/) · [DOI](https://doi.org/10.1073/pnas.150227197)
- Tobin DM và cộng sự. Host genotype-specific therapies can optimize the inflammatory response to mycobacterial infections. *Cell* 2012. [PMID 22304914](https://pubmed.ncbi.nlm.nih.gov/22304914/) · [DOI](https://doi.org/10.1016/j.cell.2011.12.023)
- Gideon HP và cộng sự. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Cooper AM, Pearl JE. The Mouse Model of Tuberculosis: Uses and Abuses. *Cold Spring Harb Perspect Med* 2026. [PMID 42045063](https://pubmed.ncbi.nlm.nih.gov/42045063/) · [DOI](https://doi.org/10.1101/cshperspect.a041820) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847528/)
- Nangpal P và cộng sự. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential and impediments. *Front Cell Infect Microbiol* 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/) · [DOI](https://doi.org/10.3389/fcimb.2025.1572547) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12095297/)
- Meade RK, Smith CM. Immunological roads diverged: mapping tuberculosis outcomes in mice. *Trends Microbiol* 2025. [PMID 39034171](https://pubmed.ncbi.nlm.nih.gov/39034171/) · [DOI](https://doi.org/10.1016/j.tim.2024.06.007) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13527666/)
