# Hành trình chăm sóc của người bệnh

> Mỗi tuần bị mất giữa lần ho đầu tiên và liều thuốc đầu tiên là một tuần lây truyền và tổn thương.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 01-05
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Chuyên gia tin sinh học thiết kế xét nghiệm kháng thuốc nhanh hơn. Bác sĩ chỉ gặp người bệnh khi họ được chuyển đến. Nhà vi sinh chỉ thấy bệnh phẩm. Mỗi vai trò nhìn thấy một phần của hành trình. Phần lớn số tử vong và lây truyền lại xảy ra ở những đoạn không ai theo dõi: trước khi chẩn đoán, và sau khi người bệnh bỏ điều trị.

## Khái niệm

```order
{"prompt": "Sắp xếp các bước của chuỗi chăm sóc.", "items": ["Có triệu chứng hoặc sàng lọc dương tính", "Đi khám, thường đầu tiên ở nhà thuốc hoặc phòng khám tư", "Được làm xét nghiệm phân tử nhanh", "Chẩn đoán được báo cáo cho chương trình", "Bắt đầu điều trị", "Hoàn thành điều trị và được theo dõi", "Ghi nhận kết quả (khỏi, hoàn thành, thất bại, tử vong, bỏ điều trị)"], "explain": "Người bệnh bị mất dấu ở mọi bước. Thời gian chậm trễ trước chẩn đoán thường kéo dài từ vài tuần đến vài tháng."}
```

**Chậm trễ** được chia thành *chậm trễ do người bệnh* (từ khi có triệu chứng đến lần khám đầu) và *chậm trễ do hệ thống y tế* (từ lần khám đầu đến khi điều trị). Người bệnh thường đi khám nhiều lần ở những cơ sở không làm xét nghiệm lao.

**Kết quả điều trị theo WHO** (định nghĩa sửa đổi năm 2021):

| Kết quả | Ý nghĩa, rút gọn |
| --- | --- |
| Khỏi | Lao có bằng chứng vi khuẩn học, hoàn thành điều trị, có bằng chứng đáp ứng |
| Hoàn thành điều trị | Hoàn thành nhưng không đủ bằng chứng để kết luận khỏi |
| Thất bại | Phải ngừng hoặc đổi phác đồ do không đáp ứng điều trị hoặc do tác dụng không mong muốn, theo đúng định nghĩa |
| Tử vong | Tử vong do bất kỳ nguyên nhân nào trước hoặc trong khi điều trị |
| Bỏ điều trị | Không bắt đầu, hoặc ngừng điều trị liên tục từ 2 tháng trở lên |
| Không đánh giá | Không có kết quả, ví dụ chuyển đi |

Điều trị thành công = khỏi + hoàn thành điều trị.

```media
{"items": [{"kind": "image", "src": "media/india-care-cascade.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5079571/", "title": "Chuỗi chăm sóc bệnh lao tại Ấn Độ năm 2013: từ 2,70 triệu người mắc lao còn 1,05 triệu người khỏi bệnh và không tái phát", "note": "Mỗi cột là số người còn lại sau một bước. Chỉ 39% số người mắc lao đi hết chuỗi. Bước mất nhiều người nhất là bước đầu tiên: người bệnh chưa đến được cơ sở có xét nghiệm lao.", "credit": "Subbaraman R et al., PLoS Med 2016;13:e1002149, Figure 7. CC BY 4.0.", "w": 1400, "h": 789}]}
```

### Điều gì thật sự làm người bệnh đi khám muộn

Một phân tích gộp (meta-analysis) năm 2026 trên 42 nghiên cứu với **492.448 người bệnh** đã lượng hóa các yếu tố liên quan đến việc người bệnh đi khám muộn, tức khoảng thời gian từ khi xuất hiện triệu chứng đến lần tiếp xúc đầu tiên với cơ sở y tế.

**Các yếu tố liên quan đến đi khám muộn:**

| Yếu tố | Tỷ số chênh (odds ratio) (khoảng tin cậy 95%) |
| --- | --- |
| Hiểu biết kém về bệnh lao | 2,09 (1,61 đến 2,71) |
| Kỳ thị | 1,87 (1,48 đến 2,36) |
| Nơi cư trú | 1,66 (1,44 đến 1,92) |
| Sử dụng rượu bia | 1,43 (1,29 đến 1,59) |
| Trình độ học vấn | 1,37 (1,007 đến 1,76) |
| Thời điểm đến cơ sở y tế | 1,34 (1,03 đến 1,74) |
| Phân loại bệnh lao | 1,31 (1,15 đến 1,49) |
| Nghề nghiệp | 1,20 (1,10 đến 1,30) |

**Các yếu tố không liên quan đến đi khám muộn:** tuổi, giới, tình trạng hôn nhân, chỉ số khối cơ thể, tình trạng bảo hiểm, hút thuốc, có người quen mắc lao, và **khoảng cách đến cơ sở y tế**.

Hai kết quả đáng chú ý vì trái với giả định thường gặp.

Thứ nhất, **khoảng cách không dự đoán được việc đi khám muộn**, và bảo hiểm cũng vậy. Nhiều chương trình vẫn coi khả năng tiếp cận về mặt địa lý là rào cản chính. Theo bằng chứng này thì không phải. Hai yếu tố dự đoán mạnh nhất là hiểu biết kém và kỳ thị, cả hai đều thuộc về nhận thức của người bệnh chứ không phải khả năng tiếp cận.

Thứ hai, **đái tháo đường (tỷ số chênh 0,62) và nhiễm HIV (tỷ số chênh 0,80) lại liên quan đến việc đi khám sớm hơn**, chứ không muộn hơn. Cách giải thích hợp lý nhất là những người bệnh này vốn đã tiếp xúc thường xuyên với cơ sở y tế, nên triệu chứng được phát hiện sớm hơn.

Kết luận của nhóm tác giả đi thẳng từ các kết quả trên: muốn giảm tình trạng đi khám muộn thì cần truyền thông giáo dục sức khỏe, một hệ thống dịch vụ vận hành thông suốt và sàng lọc sớm, chứ không phải đưa cơ sở y tế đến gần hơn.

*Nguồn: Liu Y và cộng sự. Factors associated with tuberculosis patient delay: a meta-analysis. 2026. [PMID 42523815](https://pubmed.ncbi.nlm.nih.gov/42523815/)*

### Chuỗi chăm sóc giúp xác định đúng khâu cần can thiệp

Chuỗi chăm sóc biểu thị số người còn lại sau mỗi bước, từ khi mắc bệnh đến khi sống không tái phát. Đa số chương trình chống lao chỉ ghi nhận thường quy hai bước là bắt đầu điều trị và hoàn thành điều trị. Các bước trước đó phải ước tính từ nguồn số liệu khác ([Faust 2023](https://doi.org/10.1016/S1473-3099%2823%2900375-4)).

Hai ví dụ cho thấy khâu mất dấu nhiều nhất khác nhau giữa các quốc gia ([Faust 2023](https://doi.org/10.1016/S1473-3099%2823%2900375-4)):

- **Zambia, năm 2018:** 73,1% tổng số mất mát xảy ra trước khi người bệnh được làm xét nghiệm. Ưu tiên là phát hiện ca bệnh chủ động và mở rộng nơi lấy mẫu.
- **Madagascar, năm 2017:** 47,5% tổng số mất mát xảy ra sau khi người bệnh đã đến cơ sở y tế nhưng chưa được chẩn đoán. Ưu tiên là xét nghiệm nhạy hơn và quy trình chẩn đoán đầy đủ hơn.

Ba nguyên nhân thường gặp làm người bệnh mất dấu giữa chẩn đoán và điều trị là chuyển cơ sở nhưng không có mã định danh thống nhất, thông tin liên lạc không đọc được và sổ sách trên giấy. Đây là những khâu mà nhân viên phòng xét nghiệm và phòng khám có thể cải thiện trực tiếp. Bài 14-02 trình bày chi tiết cách xây dựng và đọc chuỗi chăm sóc.

### Chậm trễ chẩn đoán gắn với kết cục điều trị như thế nào

Chuỗi chăm sóc không chỉ là sơ đồ mô tả. Một nghiên cứu thuần tập tiến cứu đa quốc gia đã đo trực tiếp mối liên hệ giữa độ dài của hành trình người bệnh và kết cục. Nghiên cứu thu nhận 1.438 người từ 15 tuổi trở lên mắc lao phổi, bắt đầu điều trị từ tháng 9 năm 2022 đến tháng 4 năm 2024 tại năm phòng khám lao và HIV ở Malawi, Mozambique, Nam Phi, Zambia và Zimbabwe ([Wüthrich và cộng sự 2026](https://doi.org/10.1186/s40249-026-01517-7)).

Thời gian trung vị từ khi có triệu chứng đầu tiên đến khi được chẩn đoán là 41 ngày, khoảng tứ phân vị từ 19 đến 80 ngày. Khoảng một nửa số người bệnh, 684 người tức 48 phần trăm, không đi khám ở đâu trước khi được chẩn đoán; số còn lại thường đến trạm y tế ban đầu hoặc bệnh viện công trước.

Các mối liên quan với kết cục được đo bằng con số. Mỗi 41 ngày chậm trễ thêm đi kèm tỷ số chênh tử vong 1,06 (khoảng tin cậy 95% từ 1,03 đến 1,08) và tỷ số chênh bỏ theo dõi 1,08 (từ 1,06 đến 1,10). Đáng chú ý hơn, mỗi lần đi khám trước khi được chẩn đoán đi kèm tỷ số chênh tử vong 1,49 (từ 1,20 đến 1,85). Thời gian chậm trễ dài hơn cũng đi kèm chất lượng cuộc sống thấp hơn.

Con số về số lần đi khám đáng để dừng lại. Một người bệnh đã đến cơ sở y tế nhiều lần mà vẫn chưa được chẩn đoán không chỉ mất thời gian: mỗi lần bỏ lỡ cơ hội chẩn đoán là một dấu hiệu cho thấy bệnh đã nặng hơn hoặc biểu hiện không điển hình. Đây là nghiên cứu quan sát, nên các con số mô tả mối liên quan chứ không chứng minh quan hệ nhân quả.

## Trong thực tế

```case
{"title": "Thời gian bị mất ở đâu?", "start": "s1", "steps": {
 "s1": {"text": "Người bệnh nam 45 tuổi, làm nghề đánh cá, ho 3 tuần. Người bệnh tự mua siro ho và kháng sinh ở nhà thuốc. Sau 2 tuần, người bệnh đến phòng khám tư và được kê thêm một loại kháng sinh khác. Lẽ ra ở lần khám đó cần làm gì?", "choices": [
  {"label": "Thêm một tuần kháng sinh rồi khám lại", "feedback": "Dùng kháng sinh nhiều đợt là nguyên nhân chậm trễ thường gặp. Riêng fluoroquinolone còn có thể che lấp triệu chứng lao và chọn lọc chủng kháng thuốc.", "correct": false},
  {"label": "Lấy đờm làm xét nghiệm phân tử nhanh, hoặc chuyển đến nơi có xét nghiệm", "next": "s2"}]},
 "s2": {"text": "Xpert phát hiện MTB, không phát hiện kháng rifampicin. Người bệnh bắt đầu điều trị. Đến tháng thứ 2, người bệnh thấy khỏe nên đi biển 10 tuần và không mang theo thuốc. Nếu người bệnh không quay lại, kết quả điều trị được ghi nhận thế nào?", "choices": [
  {"label": "Thất bại điều trị", "feedback": "Thất bại điều trị là tình trạng không đáp ứng với phác đồ. Ngừng thuốc từ 2 tháng trở lên thuộc một nhóm kết quả khác.", "correct": false},
  {"label": "Bỏ điều trị", "next": "s3"}]},
 "s3": {"text": "Đúng. Nhân viên y tế cộng đồng có thể cấp thuốc mang theo cho chuyến đi hoặc hỗ trợ điều trị qua video. Hỗ trợ lấy người bệnh làm trung tâm giúp giảm tỷ lệ bỏ điều trị.", "end": "Chậm trễ và bỏ điều trị là vấn đề của hệ thống, không chỉ là lựa chọn của người bệnh."}}}
```

```vn
{"en": "**Viet Nam has already made the change that many countries are still debating.** Decision 162/QĐ-BYT instructs laboratories to **use a rapid molecular test (Xpert MTB/RIF, Xpert Ultra, Truenat or a moderate-complexity NAAT) in place of direct smear microscopy as the initial test**, following WHO and the National TB Programme. Smear is kept, but mainly for monitoring treatment.\n\nTwo other rules shape the journey here. A person counts as a TB suspect through any one of three doors, not only symptoms: clinical symptoms, a risk condition, or an abnormal chest X-ray. And **treatment must be directly observed, daily, for every patient**, not only for selected ones. When you map a patient's path through care in Viet Nam, those are the fixed points.", "vi": "**Việt Nam đã thực hiện thay đổi mà nhiều nước còn đang tranh luận.** Quyết định 162/QĐ-BYT hướng dẫn **ưu tiên dùng xét nghiệm sinh học phân tử phát hiện lao nhanh (Xpert MTB/RIF, Xpert Ultra, Truenat hoặc NAAT độ phức tạp vừa) thay cho nhuộm soi trực tiếp làm xét nghiệm ban đầu**, theo định hướng của WHO và Chương trình Chống lao quốc gia. Nhuộm soi vẫn được giữ, nhưng chủ yếu để theo dõi điều trị.\n\nHai quy định khác định hình hành trình người bệnh tại Việt Nam. Một người được coi là nghi mắc lao qua bất kỳ cửa nào trong ba cửa, không chỉ triệu chứng: triệu chứng lâm sàng, tình trạng bệnh lý hoặc yếu tố nguy cơ, hoặc hình ảnh bất thường nghi lao trên Xquang ngực. Và **điều trị phải được kiểm soát trực tiếp, hằng ngày, với mọi người bệnh lao**, chứ không chỉ với một số đối tượng chọn lọc. Khi mô tả hành trình chăm sóc người bệnh tại Việt Nam, đó là những mốc cố định."}
```

## Ý chính

- Người bệnh bị mất dấu ở ba đoạn: trước chẩn đoán, giữa chẩn đoán và điều trị, và trong quá trình điều trị.
- Dùng nhiều đợt kháng sinh không đặc hiệu là nguyên nhân chậm trễ thường gặp.
- Cần nắm vững định nghĩa kết quả điều trị của WHO, vì đó là cách chương trình đo lường thành công.
- Hình thức hỗ trợ phù hợp với điều kiện sống của người bệnh giúp ngăn tình trạng bỏ điều trị.
- Khâu làm mất dấu nhiều người bệnh nhất khác nhau giữa các địa phương, nên cần xem số liệu tại chỗ trước khi chọn can thiệp.
- Mỗi lần đi khám trước khi được chẩn đoán đi kèm tỷ số chênh tử vong 1,49, nên số lần tiếp xúc bị bỏ lỡ là một chỉ số đáng theo dõi.

## Tự kiểm tra

```reveal
[
 {"q": "Khác biệt giữa chậm trễ do người bệnh và chậm trễ do hệ thống y tế là gì?", "a": "Chậm trễ do người bệnh: từ khi có triệu chứng đến lần tiếp xúc đầu với bất kỳ cơ sở y tế nào. Chậm trễ do hệ thống: từ lần tiếp xúc đầu đến khi bắt đầu điều trị."},
 {"q": "Hai kết quả nào tạo nên điều trị thành công?", "a": "Khỏi và hoàn thành điều trị."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Chuỗi chăm sóc | Giai đoạn điều trị | Toàn bộ các bước từ khi mắc bệnh đến khi có kết quả điều trị thành công. Ở mỗi bước đều có người bệnh bị mất dấu |
| Bỏ điều trị | Người bệnh từ chối | Không bắt đầu hoặc ngừng điều trị từ 2 tháng trở lên, vì bất kỳ lý do gì |
| Điều trị thành công | Khỏi bệnh | Tổng của nhóm khỏi và nhóm hoàn thành điều trị |

## Đọc thêm

- WHO. Definitions and reporting framework for tuberculosis. Bản cập nhật 2021. [WHO](https://www.who.int/publications/i/item/9789241505345)
- Subbaraman R và cộng sự. The tuberculosis cascade of care in India's public sector. *PLoS Med* 2016. [PMID 27780217](https://pubmed.ncbi.nlm.nih.gov/27780217/) · [DOI](https://doi.org/10.1371/journal.pmed.1002149)
- Bộ Y tế. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024.
- Faust L và cộng sự. Improving measurement of tuberculosis care cascades to enhance people-centred care. *Lancet Infect Dis* 2023. [PMID 37652066](https://pubmed.ncbi.nlm.nih.gov/37652066/) · [DOI](https://doi.org/10.1016/S1473-3099%2823%2900375-4)
- Wüthrich L và cộng sự. Diagnostic delays and patient journeys through the tuberculosis care cascade and associations with treatment outcomes. *Infect Dis Poverty* 2026. [PMID 43229348](https://pubmed.ncbi.nlm.nih.gov/43229348/) · [DOI](https://doi.org/10.1186/s40249-026-01517-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13894586/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Liu Y và cộng sự. Factors associated with tuberculosis patient delay: a meta-analysis. *Front Public Health* 2026. [PMID 42523815](https://pubmed.ncbi.nlm.nih.gov/42523815/) · [DOI](https://doi.org/10.3389/fpubh.2026.1832410) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13407767/)
