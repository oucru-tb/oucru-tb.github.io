# Ai làm gì: phòng khám, phòng xét nghiệm và chương trình

> Một kết quả xét nghiệm lao chỉ có giá trị khi người tiếp theo trong chuỗi hiểu được nó.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 01-06
**Thời gian:** ~40 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phiếu kết quả giải trình tự toàn bộ hệ gen ghi "*Rv0678* lệch khung, tần suất 23%". Chuyên gia tin sinh học hiểu ý nghĩa của dòng này. Bác sĩ không rõ có nên đổi phác đồ hay không. Chương trình chống lao không rõ có phải báo cáo hay không. Nhóm liên ngành thường thất bại đúng ở những điểm bàn giao như vậy.

## Khái niệm

| Vai trò | Câu hỏi chính | Sản phẩm điển hình |
| --- | --- | --- |
| Bác sĩ lâm sàng | Người bệnh có mắc lao không? Dùng phác đồ nào? Người bệnh có đáp ứng không? Có tác dụng không mong muốn nào? | Chẩn đoán, phác đồ, kế hoạch theo dõi, kết quả |
| Nhà vi sinh | Bệnh phẩm có đạt yêu cầu không? Có MTBC không? Thuốc nào còn tác dụng? Kết quả có đáng tin cậy không? | Kết quả soi, nuôi cấy, kháng sinh đồ phân tử và kiểu hình, hồ sơ chất lượng |
| Chuyên gia tin sinh học | Hệ gen cho biết gì về kháng thuốc, dòng vi khuẩn và mức độ liên quan giữa các chủng? Mức độ tin cậy ra sao? | Dự đoán kháng thuốc kèm độ tin cậy, dòng, khoảng cách SNP (SNP distance), chỉ số chất lượng |
| Chương trình chống lao | Có bao nhiêu người bệnh, ở địa bàn nào, kết quả điều trị ra sao? Thuốc và xét nghiệm có đủ không? | Số báo cáo, kết quả theo nhóm, dự báo, chính sách |
| Cộng đồng và người bệnh | Người bệnh có được xét nghiệm và hoàn thành điều trị mà không mất thu nhập hay không? | Hỗ trợ tuân thủ, phản hồi, vận động |

```match
{"prompt": "Ai thường trả lời mỗi câu hỏi trước tiên?", "pairs": [["Đột biến này có liên quan đến kháng thuốc trong danh mục WHO không?", "Chuyên gia tin sinh học"], ["Mẫu nuôi cấy có bị ngoại nhiễm không?", "Nhà vi sinh"], ["Có nên đổi phác đồ vì buồn nôn và kéo dài QT không?", "Bác sĩ lâm sàng"], ["Quý này bao nhiêu người bệnh kháng rifampicin được điều trị?", "Chương trình chống lao"], ["Tôi có thể uống thuốc khi đi làm trên tàu không?", "Người bệnh, với hỗ trợ của cộng đồng"]]}
```

## Trong thực tế

Bàn giao tốt có ba thói quen:

1. **Nêu hành động cần làm, không chỉ nêu kết quả.** Cách ghi "Phát hiện kháng rifampicin: bắt đầu phác đồ lao đa kháng (MDR-TB) và gửi xét nghiệm kháng fluoroquinolone" tốt hơn cách ghi "rpoB S450L".
2. **Nêu rõ mức độ tin cậy.** Độ phủ thấp, đồng nhiễm nhiều chủng hoặc đột biến chưa rõ ý nghĩa đều cần được ghi chú bằng câu chữ mà bác sĩ lâm sàng sử dụng được.
3. **Khép kín vòng phản hồi.** Phòng xét nghiệm cần biết kết quả điều trị để đánh giá chất lượng xét nghiệm. Chương trình chống lao cần số liệu xét nghiệm để lập kế hoạch.

### Thông tin tối thiểu ở mỗi lần bàn giao

| Bàn giao | Thông tin cần có | Hậu quả khi thiếu |
| --- | --- | --- |
| Từ khoa lâm sàng đến phòng xét nghiệm | Loại bệnh phẩm, ngày lấy, mục đích là chẩn đoán hay theo dõi, tiền sử điều trị lao, tình trạng HIV | Phòng xét nghiệm chọn sai xét nghiệm hoặc không diễn giải được kết quả vi khuẩn ở mức rất thấp |
| Từ phòng xét nghiệm đến bác sĩ | Kết luận, mức độ tin cậy, xét nghiệm nào còn chờ, người liên hệ | Bác sĩ chờ một kết quả đã có, hoặc hành động theo một kết quả chưa chắc chắn |
| Từ nhóm giải trình tự đến bác sĩ | Thuốc bị ảnh hưởng, mức bằng chứng theo WHO, tỷ lệ quần thể vi khuẩn mang đột biến, việc cần làm tiếp | Đột biến được liệt kê nhưng không ai thay đổi quyết định điều trị |
| Từ cơ sở này đến cơ sở khác | Phác đồ, ngày bắt đầu, số liều đã dùng, kết quả còn chờ, xác nhận người bệnh đã đến nơi | Người bệnh gián đoạn điều trị mà cả hai nơi đều không biết |
| Từ cơ sở điều trị đến chương trình chống lao | Ca bệnh, kết quả kháng thuốc, phác đồ, kết quả điều trị | Số liệu thiếu hoặc trùng, dự trù thuốc sai |

### Viết lại một phiếu kết quả

Phiếu ở đầu bài chỉ ghi "*Rv0678* lệch khung, tần suất 23%". Cùng dữ liệu đó có thể viết thành:

| Mục | Nội dung |
| --- | --- |
| Kết luận | Có dấu hiệu kháng bedaquiline và clofazimine ở một phần quần thể vi khuẩn, khoảng 23% số đoạn đọc |
| Mức bằng chứng | Đột biến làm mất chức năng *Rv0678* được WHO xếp vào nhóm liên quan đến kháng thuốc, tạm thời |
| Điều chưa chắc chắn | Quần thể mang đột biến là thiểu số. Cần xem thêm gen *mmpL5*, vì khi gen này cũng mất chức năng thì đột biến *Rv0678* không gây kháng |
| Đề nghị | Làm kháng sinh đồ kiểu hình với bedaquiline. Trao đổi với nhóm chuyên gia về lao kháng thuốc trước khi dựa vào bedaquiline trong phác đồ |
| Liên hệ | Tên và số điện thoại của người ký phiếu |

Phiếu mới không thêm dữ liệu. Phiếu mới chỉ trả lời ba câu hỏi của bác sĩ: thuốc nào bị ảnh hưởng, chắc chắn đến đâu và cần làm gì.

Một nghiên cứu thiết kế phiếu kết quả giải trình tự lao đã thu thập ý kiến của 78 người tham gia thuộc nhiều vai trò. Một bác sĩ trong nghiên cứu cho biết thời gian xem phiếu thường chỉ khoảng 10 giây, và một phút đã là nhiều. Nhóm nghiên cứu đề nghị đặt thông tin dẫn đến hành động ở trang đầu, viết câu kết luận tóm tắt, sắp xếp theo trình tự chẩn đoán, điều trị rồi giám sát, và không viết tắt tên thuốc (Crisan và cộng sự, 2018).

### Khi không ai quyết định được một mình

Lao kháng thuốc thường cần một nhóm chuyên gia cùng xem xét. Tại Pháp, nhóm tư vấn quốc gia gồm nhiều chuyên khoa đã xem xét 786 ca trong giai đoạn 2005 đến 2016 (Guglielmetti và cộng sự, 2019). Để buổi hội chẩn có ích, hồ sơ cần có đủ bốn phần: diễn biến lâm sàng và hình ảnh, toàn bộ kết quả kháng thuốc kèm phương pháp, các thuốc đã dùng kèm thời gian, và câu hỏi cụ thể cần trả lời.

### Số liệu phục vụ ai

Tại Việt Nam, hệ thống VITIMES ghi nhận từng ca lao trên nền tảng web. Hệ thống bắt đầu từ năm 2009 và đến tuyến huyện trên toàn quốc vào năm 2015. Theo một đánh giá về giám sát lao bằng công nghệ số, lao kháng thuốc khi đó được quản lý trong một hệ thống riêng, và số liệu còn tình trạng thiếu hoặc trùng bản ghi. Vì vậy cần đối chiếu định kỳ ba nguồn: sổ xét nghiệm, sổ điều trị và báo cáo của chương trình. Người có kết quả dương tính nhưng không có tên trong sổ điều trị là người cần được tìm lại trước tiên.

```case
{"title": "Kết quả về chiều thứ Sáu", "start": "s1", "steps": {
 "s1": {"text": "Chiều thứ Sáu, phòng xét nghiệm có kết quả Xpert: phát hiện vi khuẩn lao, phát hiện kháng rifampicin. Người bệnh khám ngoại trú và đã về nhà. Phòng xét nghiệm nên làm gì?", "choices": [
  {"label": "Trả phiếu theo quy trình thường ngày vào sáng thứ Hai", "feedback": "Kết quả này làm thay đổi phác đồ. Chờ qua cuối tuần làm chậm điều trị và kéo dài thời gian lây.", "correct": false},
  {"label": "Báo ngay cho người chịu trách nhiệm điều trị, ghi lại người nhận và giờ báo", "next": "s2"}]},
 "s2": {"text": "Bác sĩ trực nhận điện thoại nhưng chưa từng gặp người bệnh. Thông tin nào giúp bác sĩ hành động nhanh nhất?", "choices": [
  {"label": "Tên đột biến và giá trị chu kỳ ngưỡng của từng đầu dò", "feedback": "Dữ liệu này cần được lưu, nhưng không cho bác sĩ biết phải làm gì.", "correct": false},
  {"label": "Kết luận, mức độ tin cậy, mẫu cần gửi thêm và cách liên lạc với người bệnh", "next": "s3"}]},
 "s3": {"text": "Người bệnh được gọi lại và chuyển đến cơ sở điều trị lao kháng thuốc. Khi nào việc bàn giao kết thúc?", "choices": [
  {"label": "Khi giấy chuyển đã được ký", "feedback": "Giấy chuyển chỉ cho biết người bệnh đã rời đi.", "correct": false},
  {"label": "Khi nơi nhận xác nhận người bệnh đã đến và bắt đầu điều trị", "next": "s4"}]},
 "s4": {"text": "Nơi nhận xác nhận người bệnh đã bắt đầu điều trị và ca bệnh đã được ghi nhận vào chương trình.", "end": "Bàn giao chỉ hoàn thành khi bên nhận xác nhận, không phải khi bên gửi đã gửi."}}}
```

### Người bệnh rời khỏi hệ thống ở bước nào

Chuỗi chăm sóc (care cascade) đếm số người còn lại sau mỗi bước, từ lúc mắc bệnh đến lúc khỏi bền vững. Ví dụ dưới đây là chuỗi chăm sóc của Zambia năm 2018, tính cho mọi thể lao (Faust và cộng sự, 2023):

| Bước | Số người (ước tính) | Tỷ lệ so với bước đầu |
| --- | --- | --- |
| Mắc lao trong cộng đồng | 72.495 | 100% |
| Tiếp cận được xét nghiệm | 43.387 | 60% |
| Được chẩn đoán | 40.176 | 55% |
| Được ghi nhận và bắt đầu điều trị | 36.341 | 50% |
| Hoàn thành điều trị | 32.700 | 45% |

Khoảng mất lớn nhất nằm trước khi người bệnh được xét nghiệm, không phải trong lúc điều trị. Với lao kháng rifampicin tại cùng nước, chỉ khoảng 23% số người mắc bệnh hoàn thành điều trị. Ở mọi quốc gia được tổng hợp, các khoảng mất lớn nhất đều xảy ra trước giai đoạn điều trị.

Mỗi khoảng mất gắn với một điểm bàn giao:

- **Trước xét nghiệm:** người có triệu chứng không đến cơ sở y tế, hoặc đến mà không được chỉ định xét nghiệm.
- **Giữa xét nghiệm và chẩn đoán:** kết quả âm tính giả, hoặc kết quả không đến được bác sĩ.
- **Giữa chẩn đoán và điều trị:** người bệnh chuyển cơ sở, thông tin liên lạc sai hoặc không đọc được, không có mã định danh thống nhất.
- **Sau điều trị:** ít chương trình theo dõi đủ một năm, dù phần lớn trường hợp tái phát xảy ra trong năm đầu.

Phần lớn chương trình chỉ ghi nhận thường quy hai bước: bắt đầu điều trị và hoàn thành điều trị. Người mất dấu trước điều trị vì vậy thường không có trong báo cáo. Muốn tìm ra họ, phải đối chiếu sổ xét nghiệm với sổ điều trị.

## Ý chính

- Mỗi vai trò chỉ nhìn thấy một phần hành trình của người bệnh. Kết quả cuối cùng phụ thuộc vào chất lượng của các điểm bàn giao.
- Phiếu kết quả cần nêu rõ cần làm gì tiếp theo và mức độ tin cậy của kết luận.
- Phần lớn người bệnh bị mất dấu trước khi bắt đầu điều trị, nên cần đối chiếu sổ xét nghiệm với sổ điều trị.
- Bàn giao hoàn thành khi bên nhận xác nhận, không phải khi bên gửi đã gửi.
- Tài liệu này giúp mỗi nhóm chuyên môn hiểu đủ ngôn ngữ của các nhóm còn lại để phối hợp được với nhau.

## Tự kiểm tra

```reveal
[
 {"q": "Viết lại 'phát hiện katG S315T' cho bác sĩ lâm sàng.", "a": "Kết quả dự đoán kháng isoniazid mức độ cao. Không nên dựa vào isoniazid trong phác đồ, cần xem lại phác đồ theo hướng dẫn."},
 {"q": "Vì sao phòng xét nghiệm cần biết kết quả điều trị?", "a": "Để kiểm tra xem kết quả xét nghiệm có dự đoán đúng đáp ứng điều trị hay không, và để phát hiện các vấn đề như nhạy cảm giả."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Chương trình Chống lao quốc gia | Bệnh viện lao của nhà nước | Hệ thống xây dựng chính sách, mua sắm thuốc và sinh phẩm xét nghiệm, ghi nhận ca bệnh và kết quả điều trị |
| Bàn giao | Việc gửi phiếu kết quả | Thời điểm trách nhiệm và thông tin chuyển từ vai trò này sang vai trò khác |
| Kết quả có thể hành động | Bất kỳ kết quả dương tính nào | Kết quả dẫn đến một quyết định chuyên môn rõ ràng |

## Đọc thêm

- WHO operational handbook on tuberculosis, Module 3: diagnosis. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- [Nền tảng chia sẻ kiến thức về lao của WHO](https://tbksp.who.int/en/node/2972)
- Crisan A và cộng sự. Evidence-based design and evaluation of a whole genome sequencing clinical report for the reference microbiology laboratory. *PeerJ* 2018. [DOI](https://doi.org/10.7717/peerj.4218) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5767084/)
- Guglielmetti L và cộng sự. Multidisciplinary advisory teams to manage multidrug-resistant tuberculosis: the example of the French Consilium. *Int J Tuberc Lung Dis* 2019. [DOI](https://doi.org/10.5588/ijtld.18.0779) (mới đọc tóm tắt)
- Đánh giá giám sát lao bằng công nghệ số tại Việt Nam. [Stop TB Partnership](https://tbassessment.stoptb.org/vietnam.html)
- Faust L và cộng sự. Improving measurement of tuberculosis care cascades to enhance people-centred care. *Lancet Infect Dis* 2023. [PMID 37652066](https://pubmed.ncbi.nlm.nih.gov/37652066/) · [DOI](https://doi.org/10.1016/S1473-3099%2823%2900375-4)
