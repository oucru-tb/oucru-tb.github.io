# Đảm bảo chất lượng và EQA

> Một kết quả sai trông y hệt một kết quả đúng. Vì vậy mới cần EQA.

**Giai đoạn:** 11 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 11-10
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phòng xét nghiệm tuyến huyện báo tỷ lệ nhuộm soi dương tính là 2%, trong khi các huyện tương đương báo 8%. Không ai phàn nàn. Kính hiển vi vẫn chạy, nhân viên vẫn có mặt, sổ sách vẫn đầy đủ. Ở đâu đó trong phòng xét nghiệm đó, những ca dương tính thật đang bị đọc thành âm tính, và chỉ nhìn vào kết quả thì không ai phát hiện ra.

Đảm bảo chất lượng tồn tại vì **một phòng xét nghiệm không thể tự kiểm toán mình bằng chính kết quả của mình.** Một kết quả sai trông y hệt một kết quả đúng.

## Khái niệm

Đảm bảo chất lượng có ba phần, và chương trình nào nhầm lẫn chúng thì thường có đủ giấy tờ mà không có chút bảo vệ nào.

| Phần | Câu hỏi | Ví dụ |
| --- | --- | --- |
| Kiểm soát chất lượng (QC) | Lần chạy hôm nay có giá trị không? | Tiêu bản chứng dương và chứng âm nhuộm cùng mỗi lô; chạy chủng chứng cùng mỗi lô kháng sinh đồ |
| Đánh giá chất lượng từ bên ngoài (EQA) | Phòng xét nghiệm này có thống nhất với các nơi khác không? | Đọc lại mù các tiêu bản, bộ mẫu kiểm tra năng lực, giám sát tại chỗ |
| Cải tiến chất lượng | Chúng ta sẽ thay đổi điều gì? | Đào tạo lại sau khi trượt EQA; thay lô hóa chất; sửa đèn kính hiển vi |

### EQA cho nhuộm soi

Ba phương pháp, thường kết hợp:

1. **Đọc lại mù.** Một mẫu các tiêu bản đã được phòng xét nghiệm đọc sẽ được người kiểm tra đọc lại mà không biết kết quả ban đầu. Tiêu bản được lấy theo một sơ đồ xác định về thống kê (dựa trên lấy mẫu đảm bảo chất lượng theo lô), không phải chỉ "lấy hai mươi cái gần nhất".
2. **Kiểm tra bằng bộ mẫu.** Phòng xét nghiệm đọc một bộ tiêu bản đã biết trước nội dung, do tuyến trên chuẩn bị. Cách này kiểm tra việc đọc, nhưng không kiểm tra việc làm tiêu bản hay nhuộm.
3. **Giám sát tại chỗ.** Có người quan sát công việc thực tế: tiêu bản được làm thế nào, đọc trong bao lâu, kính hiển vi được bảo dưỡng ra sao.

Mỗi phương pháp trả lời một câu hỏi khác nhau, và chỉ dùng bộ mẫu là yếu nhất, vì nó bỏ qua toàn bộ những gì xảy ra trước khi đọc. Các nghiên cứu về kiểm tra năng lực bằng bộ mẫu và đọc lại mù trong mạng lưới quốc gia đã cho thấy cả hai đều phát hiện được sai sót thật và rằng sai sót tập trung ở một thiểu số cơ sở.

```media
{"items": [{"kind": "image", "src": "media/eqa-blinded-rechecking.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5661208/", "title": "Quy trình đọc lại mù tiêu bản qua ba tuyến phòng xét nghiệm, ví dụ ở Tajikistan", "note": "Tiêu bản đi từ tuyến cơ sở lên tuyến trung gian để đọc lại mù, rồi kết quả được tổng hợp ở tuyến quốc gia. Mũi tên phản hồi ở phía trên là phần hay bị bỏ quên: nếu kết quả không quay về nơi đọc ban đầu, sai sót sẽ không được sửa.", "credit": "Chang E et al., Cent Asian J Glob Health 2015;4:230, Figure 1. CC BY 4.0.", "w": 704, "h": 338}]}
```

### Sai sót đều có tên gọi

| Sai sót | Điều đã xảy ra | Nguyên nhân thường gặp |
| --- | --- | --- |
| âm tính giả mức cao | Một tiêu bản dương bị đọc thành âm | Đọc quá ít vi trường, nhuộm kém, ánh sáng xấu, mệt mỏi, quá tải |
| Âm tính giả mức thấp | Rải rác bị đọc thành âm | Sai sót thường gặp nhất và dễ thông cảm nhất; vẫn có ý nghĩa |
| dương tính giả mức cao | Một tiêu bản âm bị đọc thành dương | Lây nhiễm qua dầu soi, giả ảnh do nhuộm, tiêu bản xước, tâm lý muốn tìm ra điều gì đó |
| Sai mức độ | Kết luận đúng, phân độ sai | Thường lành tính, nhưng sai lặp lại là dấu hiệu kỹ thuật đang lệch dần |

Tỷ lệ dương tính giả cao được xem xét đặc biệt nghiêm túc. Hệ quả là người không mắc lao có thể bị điều trị.

### Ngoài soi kính

- **Nuôi cấy**: tỷ lệ nhiễm tạp (theo cả hai chiều), thời gian phát hiện, và tỷ lệ chủng dương tính được định danh đúng.
- **Test phân tử**: tỷ lệ lỗi và không hợp lệ theo từng mô-đun, chứng dương ngoại kiểm, theo dõi mô-đun hỏng.
- **Kháng sinh đồ**: chạy một chủng tham chiếu (ví dụ *M. tuberculosis* H37Rv) trong mỗi lô, tham gia chương trình kiểm tra năng lực quốc tế.
- **Giải trình tự**: ngưỡng độ bao phủ xác định cho từng đích, và chứng âm chạy qua toàn bộ quy trình để phát hiện nhảy chỉ mục và nhiễm bẩn.

### Tính lặp lại: khái niệm nối kiểm soát chất lượng với độ chính xác

**Tính lặp lại (reproducibility)** cho biết xét nghiệm có cho cùng kết quả khi làm lại trên cùng mẫu hay không. [Banoo 2006](https://doi.org/10.1038/nrmicro1570) khuyến nghị đánh giá tính lặp lại giữa các lần làm của cùng một người, giữa những người làm khác nhau và giữa các lô thuốc thử. Với xét nghiệm đọc bằng mắt như LF-LAM hoặc soi đờm, cần đo thêm mức đồng thuận giữa hai người đọc độc lập.

Tính lặp lại cao không có nghĩa là kết quả đúng. Một phòng xét nghiệm có thể đọc sai theo cùng một cách trong mọi lần. Vì vậy ngoại kiểm vẫn cần thiết dù nội kiểm luôn đạt.

### Những chỉ số đáng theo dõi

Một bộ chỉ số ngắn, xem lại hằng tháng, bắt được phần lớn vấn đề: tỷ lệ nhuộm soi dương tính, tỷ lệ nhiễm tạp nuôi cấy, tỷ lệ nuôi cấy dương tính, tỷ lệ lỗi hoặc không hợp lệ của Xpert, tỷ lệ kháng rifampicin, và thời gian trả kết quả. Mỗi chỉ số là một con số mà *sự thay đổi* của nó quan trọng hơn giá trị tuyệt đối.

### Khoảng cách giữa quy định và thực tế

Một khảo sát tại 34 cơ sở chạy Xpert và 9 phòng nuôi cấy ở Ethiopia cho thấy việc đảm bảo chất lượng thường được làm một phần ([Abebaw và cộng sự 2022](https://doi.org/10.1371/journal.pone.0269601)).

| Hoạt động | Tỷ lệ cơ sở thực hiện |
| --- | --- |
| Nội kiểm cho nhuộm soi | 50% |
| Kiểm tra thuốc nhuộm khi đổi lô | 67,6% |
| Kiểm tra bộ xét nghiệm Xpert khi đổi lô | 8,8% |
| Thẩm định phương pháp cho Xpert | 20,6% |
| Chứng âm trong nuôi cấy | 100% phòng nuôi cấy |
| Kiểm tra khi đổi lô cho MGIT | 88,9% |

Tham gia kiểm tra năng lực tốt hơn: 79,4% cho nhuộm soi, 100% cho Xpert và 88,9% cho nuôi cấy. Hai vấn đề hay gặp nhất là bộ mẫu kiểm tra nhuộm soi đến chậm, ở 40,7% cơ sở, và không nhận được phản hồi ngoại kiểm cho Xpert, ở 38,2% cơ sở.

Đáng chú ý, 79,4% cơ sở Xpert và 77,8% phòng nuôi cấy đã tham gia chương trình từng bước hướng tới công nhận, nhưng chỉ 1 trong 27 cơ sở và 1 trong 7 phòng nuôi cấy đạt công nhận.

Ba bài học rút ra từ số liệu này:

1. **Khâu yếu nhất thường là xét nghiệm phân tử**, không phải nhuộm soi. Nhiều nơi coi bộ xét nghiệm đóng hộp là tự kiểm soát chất lượng, nên bỏ qua việc kiểm tra lô và thẩm định phương pháp.
2. **Phản hồi là một phần của ngoại kiểm.** Gửi mẫu đi mà không nhận lại kết quả thì không phải ngoại kiểm, mà chỉ là một việc hành chính.
3. **Tham gia chương trình không đồng nghĩa với đạt chuẩn.** Khoảng cách giữa tham gia và công nhận cho thấy phần khó nằm ở việc duy trì, không phải việc bắt đầu.

### Những việc kiểm soát chất lượng cho xét nghiệm phân tử

Vì đây là khâu hay bị bỏ sót nhất, nên nêu cụ thể:

- Kiểm tra mỗi lô bộ xét nghiệm mới bằng một mẫu dương tính đã biết và một mẫu âm tính trước khi dùng cho người bệnh.
- Theo dõi tỷ lệ lỗi và tỷ lệ kết quả không hợp lệ **theo từng mô-đun**, vì một mô-đun hỏng sẽ bị che lấp trong số liệu chung của máy.
- Hiệu chuẩn máy theo lịch của nhà sản xuất và lưu hồ sơ hiệu chuẩn.
- Theo dõi nhiệt độ bảo quản bộ xét nghiệm, vì bộ xét nghiệm để quá nóng cho tỷ lệ lỗi cao hơn.
- Tách riêng khu vực chuẩn bị mẫu và khu vực chạy máy để giảm nguy cơ nhiễm chéo.

## Trong thực tế

```match
{"prompt": "Ghép mỗi quan sát với vấn đề chất lượng mà nó có khả năng báo hiệu nhất.", "pairs": [["Tỷ lệ nhuộm soi dương giảm từ 8% xuống 2% trong một quý", "Vấn đề khi đọc hoặc nhuộm: nhiều âm tính giả"], ["Tỷ lệ nhiễm tạp nuôi cấy giảm còn 0,2%", "Khử tạp quá mạnh; các ca dương thật đang bị giết"], ["Tỷ lệ kháng rifampicin tăng gấp đôi ở huyện có tỷ lệ kháng thấp", "Có thể nhiễm chéo hoặc lỗi bộ xét nghiệm đóng hộp/mô-đun: cần kiểm chứng"], ["Tỷ lệ lỗi Xpert tăng chỉ ở một mô-đun", "Một mô-đun đang hỏng, không phải vấn đề bệnh phẩm"], ["Khi đọc lại, phân độ khác nhau nhưng kết luận dương/âm thì giống", "Sai mức độ: kỹ thuật lệch dần, mức ưu tiên thấp hơn"]]}
```

```case
{"title": "Phòng xét nghiệm im ắng", "start": "s1", "steps": {
 "s1": {"text": "Một phòng xét nghiệm huyện không báo cáo tiêu bản dương tính nào trong hai tháng. Sổ sách đầy đủ và nhân viên vẫn có mặt. Bạn làm gì trước tiên?", "choices": [
  {"label": "Tổ chức đọc lại mù các tiêu bản gần đây và đi giám sát tại chỗ", "next": "s2"},
  {"label": "Gửi thư khen vì gánh nặng lao thấp", "feedback": "Tỷ lệ dương tính giảm đột ngột là một tín hiệu chất lượng, không phải một phát hiện dịch tễ, cho đến khi chứng minh được điều ngược lại.", "correct": false},
  {"label": "Thay toàn bộ nhân viên", "feedback": "Bạn còn chưa biết khâu nào hỏng: làm tiêu bản, nhuộm, đọc hay chính cái kính hiển vi.", "correct": false}]},
 "s2": {"text": "Đọc lại phát hiện nhiều âm tính giả mức cao. Chuyến giám sát cho thấy đèn kính hiển vi mờ và mỗi tiêu bản chỉ được đọc khoảng một phút. Giải pháp là gì?", "choices": [
  {"label": "Sửa đèn, đào tạo lại về số vi trường và thời gian đọc, rồi đọc lại lần nữa", "next": "s3"},
  {"label": "Ra văn bản nhắc nhở", "feedback": "Nguyên nhân là thiết bị cộng với kỹ thuật. Một văn bản nhắc nhở không thay đổi điều nào trong hai thứ đó.", "correct": false}]},
 "s3": {"text": "Ba tháng sau, tỷ lệ dương tính là 7% và kết quả đọc lại không còn sai sót.", "end": "EQA tìm ra điều mà chính các kết quả không bao giờ cho thấy, và giải pháp thì rất cụ thể."}}}
```

## Ý chính

- QC xác nhận một lần chạy, EQA so sánh giữa các phòng xét nghiệm, còn cải tiến chất lượng thì thay đổi một điều gì đó.
- Đọc lại mù, kiểm tra bằng bộ mẫu và giám sát tại chỗ, mỗi cách trả lời một câu hỏi khác nhau; chỉ dùng bộ mẫu là yếu nhất.
- Tỷ lệ dương tính giả cao là sai sót nghiêm trọng nhất, vì người không mắc lao bị điều trị.
- Hãy theo dõi một bộ chỉ số ngắn hằng tháng, và nhìn vào chiều thay đổi.
- Thay đổi đột ngột của tỷ lệ dương tính, tỷ lệ nhiễm tạp hay tỷ lệ kháng thuốc là tín hiệu chất lượng, cho đến khi chứng minh được điều ngược lại.
- Khâu đảm bảo chất lượng hay bị bỏ sót nhất là xét nghiệm phân tử, vì bộ xét nghiệm đóng hộp dễ bị coi là tự kiểm soát.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao chỉ kiểm tra bằng bộ mẫu là một hình thức EQA chưa đầy đủ?", "a": "Nó chỉ kiểm tra việc đọc. Mọi thứ trước khi đọc, tức là chất lượng bệnh phẩm, cách làm tiêu bản và nhuộm, đều không được đánh giá."},
 {"q": "Vì sao tỷ lệ kháng rifampicin tăng đột ngột ở huyện có tỷ lệ kháng thấp lại cần kiểm chứng?", "a": "Vì khi xác suất tiền nghiệm thấp, ngay cả xét nghiệm đặc hiệu cũng cho dương tính giả, và vì nhiễm chéo hay lỗi mô-đun có thể tạo ra cả cụm kết quả sai."},
 {"q": "Tiêu bản của một phòng xét nghiệm khi đọc lại thường lệch một mức phân độ, không bỏ sót ca dương nào. Mức nghiêm trọng ra sao?", "a": "Ưu tiên thấp: đó là sai mức độ. Vẫn nên chỉnh vì kỹ thuật đang lệch dần, nhưng không người bệnh nào bị chẩn đoán sai."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| QC | Giống như EQA | Các kiểm tra nội bộ xác nhận giá trị của một lần chạy hoặc một lô |
| EQA | Một cuộc thanh tra | Một so sánh từ bên ngoài, phát hiện sai sót mà chính kết quả của phòng xét nghiệm không thể cho thấy |
| Đọc lại mù | Đọc lại bất kỳ tiêu bản nào | Đọc lại một bộ được lấy mẫu theo thống kê mà không biết kết quả ban đầu |
| Dương tính giả mức cao | Một sai sót nhỏ | Nhóm sai sót nghiêm trọng nhất: người không mắc lao bị điều trị |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Sổ tay thực hành của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- Dave PV và cộng sự. Proficiency panel testing: a reliable tool in external quality assessment of nhuộm soi đờm microscopy services in Gujarat, India. *Indian J Tuberc* 2011. [PMID 21941950](https://pubmed.ncbi.nlm.nih.gov/21941950/)
- Chang E và cộng sự. External quality assessment of nhuộm soi đờm microscopy in tuberculosis laboratories in Sughd, Tajikistan. *Cent Asian J Glob Health* 2015. [PMID 29138725](https://pubmed.ncbi.nlm.nih.gov/29138725/) · [DOI](https://doi.org/10.5195/cajgh.2015.230)
- Banoo S và cộng sự. Evaluation of diagnostic tests for infectious diseases: general principles. *Nat Rev Microbiol* 2006. [PMID 17366684](https://pubmed.ncbi.nlm.nih.gov/17366684/) · [DOI](https://doi.org/10.1038/nrmicro1570)

- Abebaw Y và cộng sự. Quality assurance practices in tuberculosis diagnostic health facilities in Ethiopia. *PLoS One* 2022. P35679308 · [DOI](https://doi.org/10.1371/journal.pone.0269601)
### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Mesganaw B và cộng sự. Quality of tuberculosis diagnostic laboratories in Ethiopia assessed through External Quality Assessment components: a systematic review. *BMC Infect Dis* 2026. [PMID 41965557](https://pubmed.ncbi.nlm.nih.gov/41965557/) · [DOI](https://doi.org/10.1186/s12879-026-13309-3) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13195991/)
- MacLean EL và cộng sự. Progress in tuberculosis diagnosis and laboratory services in the Western Pacific Region: a situational analysis of seven high tuberculosis burden countries. *Trop Med Health* 2026. [PMID 42152159](https://pubmed.ncbi.nlm.nih.gov/42152159/) · [DOI](https://doi.org/10.1186/s41182-025-00898-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13182110/)
