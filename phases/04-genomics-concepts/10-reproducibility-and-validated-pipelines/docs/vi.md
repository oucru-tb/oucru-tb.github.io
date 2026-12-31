# Tính tái lập và quy trình phân tích đã thẩm định

> Máy giải trình tự không phải là toàn bộ phân tích. Bốn thành phần có phiên bản quyết định nội dung phiếu kết quả.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-06
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Hai phòng xét nghiệm giải trình tự cùng một chủng và trả hai dự đoán kháng thuốc khác nhau. Không bên nào làm sai thao tác. Một bên dùng phiên bản phần mềm từ mười tám tháng trước, bên kia che một tập hợp vùng lặp khác, và danh mục đột biến thì đã được cập nhật từ đó đến nay.

Một kết quả giải trình tự không phải do máy tạo ra. Nó do máy và quy trình phân tích cùng tạo ra, và chỉ một trong hai là dễ kiểm tra lại.

## Khái niệm

### Quy trình phân tích có phiên bản, và mọi thành phần nó dùng cũng vậy

Bốn thành phần quyết định kết quả, và cả bốn đều thay đổi theo thời gian:

1. **Hệ gen tham chiếu và phiên bản.** H37Rv NC_000962.3.
2. **Sơ đồ che vùng lặp.** Những vùng lặp nào bị loại khỏi phân tích (bài 04-07).
3. **Tham số gọi biến thể.** Độ sâu tối thiểu, tỷ lệ alen tối thiểu, ngưỡng chất lượng.
4. **Danh mục đột biến.** Danh mục của WHO được cập nhật định kỳ; một biến thể xếp loại chưa rõ ở phiên bản này có thể được xếp là liên quan kháng thuốc ở phiên bản sau.

Một kết quả chỉ tái lập được khi cả bốn thành phần được ghi kèm. Một phiếu kết quả ghi "TB-Profiler" mà không ghi số phiên bản thì không tái lập được, và không bảo vệ được nếu sau này quyết định điều trị bị đặt câu hỏi.

```media
{"items": [{"kind": "image", "src": "media/mtbseq-pipeline.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12734750/", "title": "Các bước nối tiếp của quy trình MTBseq", "note": "Kết quả của mỗi bước là đầu vào của bước sau: gióng trình tự, tinh chỉnh, xếp chồng đoạn đọc, liệt kê vị trí, gọi biến thể, thống kê và xác định dòng. Vì vậy, thay đổi phiên bản hoặc tham số ở một bước có thể làm thay đổi kết quả cuối cùng.", "credit": "Sharma A et al., Microorganisms 2025;13:2685, Figure 1. CC BY 4.0.", "w": 761, "h": 738}]}
```

### Các công cụ khác nhau đến mức nào

Một tổng quan hệ thống (systematic review) và phân tích gộp (meta-analysis) trên 39 nghiên cứu với 144.623 hệ gen đã so sánh sáu công cụ dự đoán mã nguồn mở đang được duy trì: TB-Profiler, Mykrobe, PhyResSE, MTBseq, GenTB và SAM-TB ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)).

Với hai công cụ được thẩm định nhiều nhất là TB-Profiler và Mykrobe:

| Thuốc | Độ nhạy TB-Profiler | Độ nhạy Mykrobe |
| --- | --- | --- |
| Rifampicin | 95,4% (93,5–96,7) | 93,7% (92,0–95,1) |
| Isoniazid | 92,0% (90,4–93,3) | 88,2% (85,5–90,4) |

Độ đặc hiệu của cả hai công cụ với hai thuốc này đều khoảng 97%. Ba phát hiện sau quan trọng hơn các con số chính:

- **Độ đặc hiệu với ethambutol dao động giữa các công cụ từ 86,5% đến 95,4%**, và **độ nhạy với pyrazinamide từ 49,9% đến 80,6%**. Với hai thuốc này, việc chọn công cụ nào làm thay đổi kết quả.
- **Với các thuốc mới, dữ liệu quá ít để đánh giá.**
- **Yếu tố dự báo chính của độ đặc hiệu giảm là tỷ lệ kháng rifampicin trong quần thể nghiên cứu**, chứ không phải thành phần dòng vi khuẩn. Một công cụ được thẩm định ở nơi có tỷ lệ kháng thuốc cao sẽ không giữ nguyên độ đặc hiệu khi dùng ở nơi tỷ lệ kháng thuốc thấp.

Các tác giả nêu rõ các hạn chế về phương pháp: sai lệch theo dòng vi khuẩn, rò rỉ dữ liệu giữa tập huấn luyện và tập kiểm định, và lấy mẫu có chọn lọc. Cả ba đều giới hạn khả năng khái quát hóa của các kết quả này.

### Thẩm định không đồng nghĩa với triển khai

Một tổng quan phạm vi về việc sử dụng hệ gen học cho lao đa kháng thuốc (MDR-TB) tại mười ba nước Trung và Đông Âu đã xếp loại từng nước theo thang trưởng thành năm bậc ([Baiceanu 2026](https://doi.org/10.3390/diseases14050172)). Trong 28 nghiên cứu, giải trình tự toàn bộ hệ gen được dùng ở 23 nghiên cứu, chủ yếu để dự đoán kháng thuốc; phân tích lây truyền xuất hiện ở 19 nghiên cứu, với ngưỡng SNP và phương pháp phân cụm không thống nhất giữa các nghiên cứu.

**Không nước nào đạt bậc cao nhất, tức giám sát hệ gen được tích hợp chính thức.** Bốn nước đạt bậc 3 và chín nước đạt bậc 2. Khoảng cách không nằm ở việc tiếp nhận công nghệ, mà ở chỗ kết quả chưa có một vị trí xác định trong chương trình chống lao quốc gia.

### Một chương trình trưởng thành trông như thế nào

Tám vùng có tỷ lệ mắc lao thấp đang giải trình tự thường quy theo thời gian thực đã được khảo sát ([Denholm 2026](https://doi.org/10.1186/s12889-026-26979-0)). Cả tám đều dùng kết quả cho cả kháng sinh đồ kiểu gen lẫn đánh giá lây truyền. Các đặc điểm chung:

- Một **nhóm đa chuyên ngành** diễn giải kết quả, thay vì phòng xét nghiệm trả kết quả một mình.
- Có hệ thống xác định để **chia sẻ dữ liệu giữa các vùng**.
- Kết quả được dùng cho quyết định lâm sàng, xử lý ổ dịch, phát hiện ca bệnh chủ động có trọng tâm, quản lý người tiếp xúc, **phát hiện tạp nhiễm chéo trong phòng xét nghiệm**, và theo dõi xu hướng dài hạn.
- Việc đánh giá chủ yếu **dựa trên quy trình**: các chương trình đo xem quy trình có chạy hay không, chứ chưa đo được hiệu quả y tế công cộng. Các chỉ số đo hiệu quả vẫn đang được đề xuất.

### Ba tầng thẩm định

[Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5) đề xuất thẩm định giải trình tự toàn hệ gen theo ba tầng. Mỗi tầng trả lời một câu hỏi khác nhau.

| Tầng | Câu hỏi | Cách làm |
| --- | --- | --- |
| Thẩm định kỹ thuật | Quy trình có gọi đúng biến thể không? | Chạy quy trình trên các chủng đã có hệ gen hoàn chỉnh, tính tỷ lệ dương tính giả và âm tính giả |
| Ngoại kiểm chất lượng | Các phòng xét nghiệm có cho cùng kết quả không? | Gửi cùng một bộ mẫu DNA đến nhiều phòng xét nghiệm, ví dụ chương trình hằng năm của Viện Y tế Công cộng và Môi trường Quốc gia Hà Lan |
| Thẩm định theo mục đích sử dụng | Kết quả có đúng cho câu hỏi đặt ra không? | Dự đoán kháng thuốc: so với kháng sinh đồ kiểu hình. Lây truyền: so với các cặp người bệnh đã biết liên hệ dịch tễ |

Một quy trình đạt yêu cầu cho mục đích này chưa chắc đạt cho mục đích khác. Dự đoán kháng thuốc chỉ cần đúng tại một số vị trí đã biết, còn phân tích lây truyền cần đúng trên toàn hệ gen.

Trong dữ liệu của liên minh CRyPTIC trên hơn 10.000 chủng, dự đoán còn nhạy cảm đạt độ nhạy 99% với rifampicin và isoniazid, và từ 93 đến 96% với ethambutol và pyrazinamide. Dự đoán kém chắc chắn hơn khi gặp đột biến hiếm hoặc mới, nhất là với các thuốc có đột biến kháng nằm rải rác khắp gen như *pncA* (pyrazinamide) và *ethA* (ethionamide).

### Phiếu kết quả cho người không chuyên về hệ gen

Các nghiên cứu về thiết kế phiếu kết quả khuyến nghị tránh viết tắt, làm nổi bật thông tin quan trọng và đặt câu kết luận tóm tắt ở vị trí dễ thấy. Tiêu chuẩn ISO 15189:2012 yêu cầu ghi thông tin định danh người bệnh, chi tiết xét nghiệm và tên phòng xét nghiệm.

## Trong thực tế

- **Ghi bốn thông tin kèm mọi kết quả:** tên và phiên bản quy trình phân tích, mã số hệ gen tham chiếu, sơ đồ che vùng lặp, và phiên bản danh mục đột biến. Thiếu các thông tin này thì kết quả không tái lập được.
- **Phân tích lại, không giải trình tự lại.** Khi danh mục đột biến được cập nhật, dữ liệu đọc đã lưu có thể chạy lại với phiên bản mới. Đây là một trong những lý do mạnh nhất để giữ dữ liệu thô (bài 04-12).
- **Thận trọng hơn với dự đoán pyrazinamide và ethambutol** so với rifampicin và isoniazid, vì đây là hai thuốc mà các công cụ bất đồng nhiều nhất.
- **Thẩm định tại chỗ.** Độ đặc hiệu công bố của một công cụ đến từ một quần thể có tỷ lệ kháng thuốc nhất định. Cần đối chiếu với kết quả kiểu hình tại chỗ trước khi tin dùng trên mẫu của đơn vị mình.
- **Quy định trước kết quả sẽ dẫn đến hành động gì.** Một quy trình phân tích không gắn với hành động cụ thể nào chỉ là một cách tốn kém để tạo ra tệp dữ liệu.

## Ý chính

- Bốn thành phần có phiên bản quyết định một kết quả giải trình tự: hệ gen tham chiếu, sơ đồ che vùng lặp, tham số gọi biến thể và danh mục đột biến. Cả bốn đều cần có trong phiếu kết quả.
- Độ nhạy gộp với rifampicin và isoniazid khoảng 88 đến 95% tùy công cụ, nhưng các công cụ bất đồng đáng kể về pyrazinamide và ethambutol, và còn quá ít dữ liệu với các thuốc mới.
- Độ đặc hiệu giảm khi tỷ lệ kháng thuốc của quần thể thẩm định tăng, nên các con số công bố không chuyển nguyên vẹn sang một bối cảnh khác.
- Tiếp nhận công nghệ giải trình tự không đồng nghĩa với tích hợp; trong một tổng quan khu vực, không nước nào đã tích hợp chính thức giám sát hệ gen vào chương trình quốc gia.
- Thẩm định gồm ba tầng: kỹ thuật, ngoại kiểm chất lượng và theo mục đích sử dụng. Đạt ở tầng này không bảo đảm đạt ở tầng khác.

## Tự kiểm tra

```quiz
[
 {"q": "Hai phòng xét nghiệm trả hai dự đoán kháng thuốc khác nhau cho cùng một chủng. Giải thích nào khả dĩ nhất?", "options": ["Một phòng xét nghiệm đã làm nhiễm tạp mẫu khi chiết tách", "Hai bên dùng phiên bản pipeline hoặc danh mục khác nhau", "Một bên dùng máy có chiều dài read ngắn hơn nhiều", "Chủng vi khuẩn đã đột biến giữa hai lần xét nghiệm"], "answer": 1, "explain": "Cùng một bộ dữ liệu đọc, nếu phân tích bằng các thành phần phiên bản khác nhau, sẽ cho kết quả khác nhau. Đây là lý do cả bốn thành phần cần có trong phiếu kết quả."},
 {"q": "Một công cụ được thẩm định ở nơi có tỷ lệ kháng rifampicin cao. Khi dùng ở nơi kháng thuốc hiếm gặp, cần dự kiến điều gì?", "options": ["Hiệu năng y hệt, vì công cụ và danh mục không đổi", "Độ đặc hiệu thấp hơn, nhiều kết quả kháng giả hơn", "Độ nhạy cao hơn, vì ít chủng kháng thuốc hơn", "Công cụ không chạy được với các chủng nhạy cảm"], "answer": 1, "explain": "Tỷ lệ kháng thuốc của quần thể dùng để thẩm định là yếu tố dự báo chính của độ đặc hiệu, nên các con số công bố không chuyển nguyên vẹn giữa các bối cảnh."},
 {"q": "Danh mục đột biến của WHO được cập nhật. Cách xử lý đúng với các chủng đã giải trình tự là gì?", "options": ["Nuôi cấy và giải trình tự lại toàn bộ các chủng", "Phân tích lại các read đã lưu với danh mục mới", "Giữ nguyên, vì kết quả cũ không bao giờ thay đổi", "Hủy các kết quả cũ và báo là chưa xét nghiệm"], "answer": 1, "explain": "Dữ liệu đọc đã lưu có thể chạy lại với chi phí không đáng kể. Đây là một trong những lý do thực tiễn chính để giữ dữ liệu giải trình tự thô thay vì chỉ giữ phiếu kết quả cuối."},
 {"q": "Trong tổng quan về Trung và Đông Âu, khoảng trống chính được xác định là gì?", "options": ["Thiếu máy giải trình tự ở phần lớn các phòng xét nghiệm", "Giải trình tự chưa được đưa vào hệ thống giám sát quốc gia", "Thiếu nhân lực phòng xét nghiệm được đào tạo bài bản", "Thiếu bộ gen tham chiếu cho các chủng lưu hành tại chỗ"], "answer": 1, "explain": "Giải trình tự được dùng ở 23 trong 28 nghiên cứu, nhưng không nước nào đạt mức giám sát hệ gen tích hợp chính thức. Rào cản nằm ở khâu chương trình, không phải ở kỹ thuật."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Phiên bản quy trình phân tích", "back": "Phiên bản được ghi lại của mọi thành phần tạo ra kết quả: phần mềm, hệ gen tham chiếu, sơ đồ che vùng lặp, tham số gọi biến thể và danh mục đột biến."},
 {"front": "Phân tích lại", "back": "Chạy lại dữ liệu đọc đã lưu với danh mục hoặc quy trình phân tích phiên bản mới, nhờ đó có kết quả cập nhật mà không phải giải trình tự lại chủng."},
 {"front": "Thẩm định tại chỗ", "back": "Đối chiếu một công cụ dự đoán với kết quả kiểu hình tại chỗ trước khi sử dụng, vì độ chính xác công bố phụ thuộc vào tỷ lệ kháng thuốc của quần thể dùng để thẩm định."},
 {"front": "Mức độ trưởng thành khi triển khai", "back": "Mức độ kết quả hệ gen được gắn vào chương trình quốc gia, từ sử dụng rời rạc trong nghiên cứu đến giám sát tích hợp chính thức với hành động xác định cho mỗi kết quả."},
 {"front": "Đánh giá theo quy trình", "back": "Đo xem hệ thống có chạy đúng thiết kế hay không, thay vì đo xem hệ thống có cải thiện kết cục hay không. Phần lớn chương trình giải trình tự hiện vẫn được đánh giá theo cách này."}
]
```

## Đọc thêm

- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Denholm JT và cộng sự. Whole genome sequencing for Mycobacterium tuberculosis in public health responses: a review of current practice and enablers in select low-incidence jurisdictions. *BMC Public Health* 2026. [PMID 41840620](https://pubmed.ncbi.nlm.nih.gov/41840620/) · [DOI](https://doi.org/10.1186/s12889-026-26979-0)
- Baiceanu D và cộng sự. Multidrug-Resistant Tuberculosis in Central and Eastern Europe: Implementation and Maturity of Whole-Genome Sequencing for Surveillance. *Diseases* 2026. [PMID 42187884](https://pubmed.ncbi.nlm.nih.gov/42187884/) · [DOI](https://doi.org/10.3390/diseases14050172)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
