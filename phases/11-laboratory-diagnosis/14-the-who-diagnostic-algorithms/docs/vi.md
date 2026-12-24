# Các thuật toán chẩn đoán của WHO

> Một xét nghiệm trả lời một câu hỏi. Một thuật toán quyết định nên hỏi câu gì tiếp theo.

**Giai đoạn:** 11 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 11-12
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mỗi bài trước trong giai đoạn này mô tả một xét nghiệm. Người bệnh không đến với một xét nghiệm; họ đến với một cơn ho, một cơn sốt, hay một hạch cổ. Thuật toán chính là thứ biến một thực đơn xét nghiệm thành một chuỗi quyết định, và đó cũng là nơi các xét nghiệm tốt hay bị lãng phí nhất: một bộ xét nghiệm đóng hộp dùng cho sai người, một nuôi cấy không bao giờ được gửi, một kết quả kháng thuốc về đến nơi sau khi phác đồ đã chốt.

## Khái niệm

### Một quy tắc đã thay đổi tất cả

**Một xét nghiệm phân tử nhanh, chứ không phải nhuộm soi, là xét nghiệm đầu tiên cho mọi người nghi lao.** WHO nêu điều này cho cả người lớn và trẻ em, cả lao phổi và ngoài phổi, có hay không nhiễm HIV. Mọi phần còn lại của thuật toán đều suy ra từ đó.

Lý do là phép tính số học. Nhuộm soi bỏ sót khoảng một nửa số ca lao phổi và toàn bộ tình trạng kháng thuốc. Test phân tử tìm được nhiều ca hơn và báo luôn rifampicin trong cùng một lần chạy.

### Chuỗi cốt lõi

1. **Nghi lao** → xét nghiệm phân tử nhanh (Xpert Ultra, Truenat, hoặc test được khuyến cáo khác) trên bệnh phẩm tốt nhất có được.
2. **Phát hiện lao** → hành động ngay theo kết quả rifampicin, và gửi làm xét nghiệm kháng thuốc tiếp theo: Xpert MTB/XDR, LPA, tNGS hoặc kháng sinh đồ dựa trên nuôi cấy.
3. **Phát hiện lao, phát hiện kháng rifampicin** → bắt đầu phác đồ phù hợp; khẳng định lại ở nơi xác suất tiền nghiệm thấp; xét nghiệm tình trạng fluoroquinolone khẩn trương.
4. **Không phát hiện lao, nhưng nghi ngờ lâm sàng vẫn còn** → đừng dừng lại. Làm lại trên bệnh phẩm tốt hơn, gửi nuôi cấy, cân nhắc loại bệnh phẩm khác, và cân nhắc điều trị theo lâm sàng ở người bệnh nặng.
5. **Nuôi cấy và kháng sinh đồ song song** cho mọi người nếu nguồn lực cho phép, và luôn luôn ở người đã từng điều trị và người thất bại điều trị.

### Những thay đổi gần đây trong lựa chọn xét nghiệm đầu tiên

Thuật toán không đổi về nguyên tắc, nhưng có thêm lựa chọn ở bước 1 ([Walzl 2026](https://doi.org/10.1016/j.lanmic.2026.101435), [Horne 2026](https://doi.org/10.1002/14651858.cd016396)).

| Tình huống | Lựa chọn |
| --- | --- |
| Tuyến huyện trở lên, có đờm | Xpert Ultra hoặc Truenat |
| Tuyến cơ sở, không có máy Xpert | Xét nghiệm phân tử gần nơi chăm sóc; độ nhạy thấp hơn Xpert Ultra khoảng 7,5 điểm phần trăm |
| Người lớn và trẻ vị thành niên không khạc được đờm | Mẫu phết lưỡi, theo khuyến cáo của WHO [tháng 3 năm 2026](https://www.who.int/news/item/24-03-2026-who-recommends-new-diagnostic-tools-to-help-end-tb) |
| Nguồn lực rất hạn chế | Gộp mẫu đờm |
| Người nhiễm HIV có triệu chứng hoặc bệnh nặng | Làm song song xét nghiệm phân tử và LF-LAM |

Xét nghiệm phân tử gần nơi chăm sóc không báo kháng rifampicin. Nếu chọn xét nghiệm này ở bước 1, kết quả dương tính phải được nối ngay với một xét nghiệm kháng thuốc ở bước 2.

### Thuật toán rẽ nhánh ở đâu

| Nhóm | Thay đổi trong chuỗi |
| --- | --- |
| Người nhiễm HIV, bệnh nặng hoặc CD4 thấp | Thêm LF-LAM nước tiểu; không chờ đờm; điều trị sớm |
| Trẻ em | Chấp nhận bệnh phẩm không phải đờm (phân, dịch dạ dày, dịch hút mũi họng); coi kết quả trace là dương tính; xét nghiệm âm tính không loại trừ lao |
| Nghi lao ngoài phổi | Xpert Ultra được khuyến cáo trên dịch não tủy, hạch và một số bệnh phẩm khác; gửi thể tích lớn nhất có thể; luôn gửi nuôi cấy và mô bệnh học khi có mô |
| Đã từng điều trị, tiếp xúc ca kháng thuốc, hoặc đang thất bại điều trị | Xét nghiệm kháng thuốc không phải tùy chọn; bắt đầu cùng lúc với chẩn đoán |
| Sàng lọc (ví dụ người tiếp xúc, trại giam, người nhiễm HIV) | Công cụ sàng lọc khác công cụ chẩn đoán: triệu chứng, X-quang ngực, phát hiện có hỗ trợ máy tính và CRP để phân loại trước, rồi mới đến xét nghiệm phân tử khẳng định |

### Ba thất bại lặp đi lặp lại của thuật toán

1. **Xét nghiệm không được gửi.** Bác sĩ dừng lại sau một kết quả Xpert âm tính trên bệnh phẩm kém. Thuật toán nói là phải làm lại và nuôi cấy.
2. **Kết quả về quá muộn để còn ý nghĩa.** Xét nghiệm kháng thuốc chỉ được làm sau khi đã thất bại điều trị. Xét nghiệm phản xạ trên cùng mẫu bệnh phẩm tránh được điều này.
3. **Coi một kết quả dương tính là kết thúc quá trình thăm dò.** Phát hiện lao mới là điểm bắt đầu: kháng thuốc, tình trạng HIV, mức lan rộng của bệnh và người tiếp xúc đều theo sau.

### Đọc một thuật toán dưới góc nhìn của người làm tin sinh học hay vi sinh

Một thuật toán mã hóa xác suất tiền nghiệm của từng bước. Cùng một kết quả Xpert mang ý nghĩa khác nhau ở bước 1 và bước 4, vì quần thể đi đến bước 4 đã khác. Đây chính là lập luận về giá trị tiên đoán, áp dụng theo chuỗi, và nó giải thích vì sao xét nghiệm khẳng định được viết vào một số nhánh chứ không phải mọi nhánh.

```media
{"items": [{"kind": "image", "src": "media/sensitivity-by-population.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/", "title": "Độ nhạy của cùng một xét nghiệm thay đổi theo người được xét nghiệm và tiêu chuẩn tham chiếu", "note": "Trong bảng, độ nhạy của Xpert so với nuôi cấy là 85% ở người tự đến khám, nhưng 73% ở người có ho được tìm thấy khi điều tra cộng đồng. Xét nghiệm \"Novel\" là một xét nghiệm giả định. Khi đọc một thuật toán, cần hỏi số liệu lấy từ quần thể nào.", "credit": "Kendall EA et al., Lancet Microbe 2025;6:101237, Figure 3. CC BY 4.0.", "w": 1400, "h": 568}]}
```

### Một thuật toán được đánh giá như một xét nghiệm

Thuật toán cũng có độ nhạy và độ đặc hiệu, và cũng cần được kiểm chứng ở nơi khác nơi nó được xây dựng. Hai thuật toán quyết định điều trị cho trẻ em của WHO là ví dụ rõ nhất, vì chúng đã được đánh giá lại trên một bộ dữ liệu độc lập gồm 1.886 trẻ ở 11 quốc gia ([Olbrich và cộng sự 2025](https://doi.org/10.1371/journal.pmed.1004610)).

Kết quả: độ nhạy 84,3% với thuật toán dùng X-quang ngực và 90,6% với thuật toán không dùng, nhưng độ đặc hiệu chỉ 50,6% và 30,8%. Cách đọc đúng con số này không phải "thuật toán kém", mà là "thuật toán được cố ý thiết kế lệch về phía bỏ sót ít, chấp nhận điều trị thừa".

Ba điều rút ra khi đọc bất kỳ thuật toán nào:

1. **Hỏi thuật toán được tối ưu cho sai sót nào.** Một thuật toán cho trẻ nhỏ ưu tiên không bỏ sót, vì bỏ sót dẫn đến tử vong. Một thuật toán sàng lọc cộng đồng lại ưu tiên không làm quá nhiều xét nghiệm khẳng định.
2. **Hỏi số liệu đến từ quần thể nào.** Trong nghiên cứu trên, độ đặc hiệu dao động từ 25,5% đến 73,2% giữa các nghiên cứu thành phần. Cùng một thuật toán, kết quả rất khác nhau tùy nơi thực hiện.
3. **Hỏi bước nào chưa được đánh giá.** Nghiên cứu trên không đánh giá được bước phân loại ban đầu, vì dữ liệu là hồi cứu. Phần chưa được đánh giá của một thuật toán thường là phần quyết định ai bước vào thuật toán.

### Thuật toán và người thực hiện

Mức đồng thuận giữa thuật toán và quyết định của bác sĩ tại chỗ là 85,4%. Phần không đồng thuận tập trung ở nhóm ít khả năng mắc lao. Nói cách khác, thuật toán và người có kinh nghiệm cho kết quả giống nhau ở ca dễ, và khác nhau ở ca khó, đúng chỗ mà quyết định thực sự có ý nghĩa.

Điều này dẫn tới một nguyên tắc dùng được cho mọi thuật toán, kể cả thuật toán chẩn đoán cho người lớn: thuật toán nâng sàn, không nâng trần. Nó giúp nơi ít kinh nghiệm không bỏ sót, nhưng không thay thế được việc suy nghĩ ở ca phức tạp.

### Khi nào nên lệch khỏi thuật toán

Một số tình huống cần được ghi nhận rõ trong hồ sơ khi đi khác với thuật toán:

- Người bệnh nặng và không thể chờ kết quả, nên điều trị theo kinh nghiệm được bắt đầu trước.
- Chẩn đoán khác có khả năng cao hơn và đang bị thuật toán che khuất, ví dụ bệnh phổi do NTM hay ung thư phổi.
- Kết quả xét nghiệm không phù hợp với toàn bộ bệnh cảnh, như một kết quả kháng rifampicin đơn độc ở nơi tỷ lệ kháng rất thấp, cần khẳng định lại trước khi chuyển phác đồ.
- Người bệnh đã từng điều trị lao, nên xác suất tiền nghiệm của kháng thuốc khác hẳn với người mới.

## Trong thực tế

```order
{"prompt": "Sắp xếp các bước chẩn đoán theo đúng thứ tự thuật toán của WHO.", "items": ["Xác định một người nghi lao", "Lấy bệnh phẩm tốt nhất có được", "Test phân tử nhanh làm xét nghiệm đầu tiên", "Hành động theo kết quả rifampicin và gửi xét nghiệm kháng thuốc tiếp theo", "Gửi nuôi cấy và kháng sinh đồ, nhất là khi xét nghiệm phân tử âm tính mà vẫn còn nghi ngờ"], "explain": "Bước hay bị bỏ qua nhất là bước cuối. Một xét nghiệm nhanh âm tính ở người bệnh mà bạn vẫn còn lo lắng không phải là điểm kết thúc."}
```

```case
{"title": "Vẫn ho sau khi xét nghiệm âm tính", "start": "s1", "steps": {
 "s1": {"text": "Phụ nữ 38 tuổi ho 6 tuần, sụt cân, X-quang ngực bất thường. Xpert Ultra trên một mẫu: không phát hiện MTB. Làm gì tiếp?", "choices": [
  {"label": "Làm lại trên một mẫu bệnh phẩm chất lượng tốt và gửi nuôi cấy", "next": "s2"},
  {"label": "Trấn an rằng đã loại trừ lao", "feedback": "Một xét nghiệm nhanh âm tính đơn lẻ không loại trừ lao, nhất là khi triệu chứng và hình ảnh đều phù hợp. Thuật toán vẫn tiếp tục.", "correct": false},
  {"label": "Bắt đầu điều trị lao ngay", "feedback": "Người bệnh không nặng và vẫn có thể làm thêm xét nghiệm. Điều trị theo kinh nghiệm dành cho người không thể chờ.", "correct": false}]},
 "s2": {"text": "Xpert làm lại cũng âm tính. Nuôi cấy đang chờ. Người bệnh không nặng. Giờ làm gì?", "choices": [
  {"label": "Thăm dò các chẩn đoán khác trong khi chờ nuôi cấy, và hẹn khám lại", "next": "s3"},
  {"label": "Kết luận không mắc lao và cho về", "feedback": "Nuôi cấy đang chờ và nó phát hiện thêm ca so với xét nghiệm phân tử. Khám lại là một phần của thuật toán.", "correct": false}]},
 "s3": {"text": "Nuôi cấy mọc M. tuberculosis sau 3 tuần; kháng sinh đồ cho thấy chủng nhạy cảm hoàn toàn.", "end": "Nuôi cấy tìm ra điều mà hai xét nghiệm phân tử đã bỏ sót. Đó đúng là lý do thuật toán vẫn giữ nó."}}}
```

```vn
{"en": "**Viet Nam has its own numbered algorithms, and two national twists worth knowing.** Decision 162/QĐ-BYT contains eight diagnostic algorithms (Sơ đồ 1 to 8) covering adults, children, people living with HIV, extrapulmonary disease and drug-resistant TB. They follow the WHO logic you have just learned, with the molecular test first.\n\nTwo details are specific to the national guideline. First, **software using artificial intelligence may be used to assist chest X-ray reading**, which the guideline states explicitly rather than leaving to local practice. Second, the three entry doors to investigation are written into the suspect definition: clinical symptoms, a risk condition, **or** an abnormal chest X-ray alone. A person with no symptoms at all enters the pathway on the film.\n\nWhen you apply an algorithm in Viet Nam, check it against the numbered sơ đồ rather than the WHO figure, because the two differ in the detail that decides the next test.", "vi": "**Việt Nam có hệ thống sơ đồ đánh số riêng, kèm hai điểm đặc thù đáng nhớ.** Quyết định 162/QĐ-BYT gồm tám sơ đồ chẩn đoán (Sơ đồ 1 đến 8) bao phủ người lớn, trẻ em, người nhiễm HIV, lao ngoài phổi và lao kháng thuốc. Các sơ đồ này theo đúng logic của WHO mà bạn vừa đọc, với xét nghiệm sinh học phân tử đứng đầu.\n\nHai chi tiết mang tính đặc thù quốc gia. Thứ nhất, **có thể sử dụng phần mềm trí tuệ nhân tạo hỗ trợ đọc phim Xquang ngực**, điều mà hướng dẫn nêu rõ chứ không để tuyến dưới tự quyết. Thứ hai, ba cửa vào quy trình chẩn đoán được viết thẳng vào định nghĩa người nghi mắc lao: triệu chứng lâm sàng, tình trạng bệnh lý hoặc yếu tố nguy cơ, **hoặc** chỉ riêng hình ảnh bất thường nghi lao trên Xquang ngực. Một người hoàn toàn không có triệu chứng vẫn vào quy trình nhờ phim chụp.\n\nKhi áp dụng một sơ đồ tại Việt Nam, hãy đối chiếu với sơ đồ đánh số trong hướng dẫn quốc gia thay vì hình trong tài liệu WHO, vì hai bên khác nhau đúng ở chi tiết quyết định xét nghiệm kế tiếp."}
```

## Ý chính

- Test phân tử nhanh là xét nghiệm chẩn đoán đầu tiên cho mọi người nghi lao.
- Xét nghiệm kháng thuốc nên được làm phản xạ, không phải là một chỉ định muộn sau khi đã thất bại.
- Test nhanh âm tính không loại trừ lao: làm lại, nuôi cấy, cân nhắc bệnh phẩm khác, và đánh giá lại.
- Thuật toán rẽ nhánh cho HIV, trẻ em, lao ngoài phổi và người đã từng điều trị.
- Sàng lọc và chẩn đoán là hai nhiệm vụ khác nhau với công cụ khác nhau.
- Thuật toán nâng sàn chứ không nâng trần: nó giúp nơi ít kinh nghiệm không bỏ sót, nhưng không thay thế việc suy nghĩ ở ca khó.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao WHO đặt xét nghiệm phân tử, chứ không phải nhuộm soi, ở vị trí đầu tiên?", "a": "Nhuộm soi bỏ sót khoảng một nửa số ca lao phổi và không nói gì về kháng thuốc. Test phân tử tìm được nhiều ca hơn và cho kết quả rifampicin trong cùng một lần chạy."},
 {"q": "Vì sao cùng một kết quả Xpert lại mang ý nghĩa khác nhau ở bước 1 và bước 4 của thuật toán?", "a": "Vì xác suất tiền nghiệm khác nhau. Quần thể đi đến bước 4 đã được lọc qua rồi, nên giá trị tiên đoán thay đổi."},
 {"q": "Thất bại thuật toán thường gặp nhất mà chính bạn có thể ngăn được là gì?", "a": "Dừng lại sau một xét nghiệm âm tính trên bệnh phẩm kém. Làm lại trên bệnh phẩm tốt và gửi nuôi cấy thường nằm trong tầm tay."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Thuật toán | Một sơ đồ hành chính | Cách mã hóa xác suất tiền nghiệm và trình tự các quyết định |
| Xét nghiệm đầu tiên | Xét nghiệm nào sẵn có trước | Xét nghiệm mà WHO khuyến cáo làm trước, tức là xét nghiệm phân tử nhanh |
| Xét nghiệm phản xạ | Xét nghiệm làm khi có chỉ định | Kết quả trước đó tự động kích hoạt xét nghiệm này |
| Nghi lao | Đã khẳng định lao | Người có triệu chứng, dấu hiệu hoặc yếu tố nguy cơ đủ để chỉ định xét nghiệm |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Sổ tay thực hành của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- Zifodya JS và cộng sự. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Kay AW và cộng sự. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4)
- Pai M và cộng sự. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
- Bộ Y tế. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024.
- Walzl G và cộng sự. Advances in tuberculosis diagnostics and biomarkers, 2020-26: scientific evidence, recommendations, gaps, and developmental priorities. *Lancet Microbe* 2026. [PMID 42526490](https://pubmed.ncbi.nlm.nih.gov/42526490/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101435)
- Horne DJ và cộng sự. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.cd016396)
- Olbrich L và cộng sự. Diagnostic accuracy of the WHO tuberculosis treatment decision algorithms for children with presumptive tuberculosis: An individual participant data meta-analysis. *PLoS Med* 2025. [PMID 41252347](https://pubmed.ncbi.nlm.nih.gov/41252347/) · [DOI](https://doi.org/10.1371/journal.pmed.1004610) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12626314/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Léveillé N và cộng sự. A review of tuberculosis diagnostic guidelines: identification of areas of consensus and divergence to support diagnostic access decision-making. *J Clin Microbiol* 2026. [PMID 43012554](https://pubmed.ncbi.nlm.nih.gov/43012554/) · [DOI](https://doi.org/10.1128/jcm.01206-25)
- Kendall EA và cộng sự. Whom tuberculosis tests detect and why it matters: implications for diagnostic algorithms. *Lancet Microbe* 2025. [PMID 41115442](https://pubmed.ncbi.nlm.nih.gov/41115442/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101237) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/)
