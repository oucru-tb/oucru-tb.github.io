# Hành trình chăm sóc của người bệnh

> Mỗi tuần bị mất giữa lần ho đầu tiên và liều thuốc đầu tiên là một tuần lây truyền và tổn thương.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Bài cần học trước:** 01-05
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Chuyên gia tin sinh học thiết kế xét nghiệm kháng thuốc nhanh hơn; bác sĩ chỉ gặp người bệnh khi được chuyển đến; nhà vi sinh chỉ thấy bệnh phẩm. Mỗi người chỉ thấy một phần của hành trình. Phần lớn tử vong và lây truyền xảy ra ở những đoạn không ai theo dõi: trước chẩn đoán, và sau khi người bệnh bỏ điều trị.

## Khái niệm

```order
{"prompt": "Sắp xếp các bước của chuỗi chăm sóc.", "items": ["Có triệu chứng hoặc sàng lọc dương tính", "Đi khám, thường đầu tiên ở nhà thuốc hoặc phòng khám tư", "Được làm xét nghiệm phân tử nhanh", "Chẩn đoán được báo cáo cho chương trình", "Bắt đầu điều trị", "Hoàn thành điều trị và được theo dõi", "Ghi nhận kết quả (khỏi, hoàn thành, thất bại, tử vong, bỏ điều trị)"], "explain": "Người bệnh bị mất ở mọi bước. Chậm trễ trước chẩn đoán thường kéo dài vài tuần đến vài tháng."}
```

**Chậm trễ** được chia thành *chậm trễ do người bệnh* (từ khi có triệu chứng đến lần khám đầu) và *chậm trễ do hệ thống y tế* (từ lần khám đầu đến khi điều trị). Việc khám nhiều lần ở nơi không xét nghiệm lao là phổ biến.

**Kết quả điều trị theo WHO** (định nghĩa sửa đổi năm 2021):

| Kết quả | Ý nghĩa, rút gọn |
| --- | --- |
| Khỏi | Lao có bằng chứng vi khuẩn học, hoàn thành điều trị, có bằng chứng đáp ứng |
| Hoàn thành điều trị | Hoàn thành nhưng không đủ bằng chứng để kết luận khỏi |
| Thất bại | Phải dừng hoặc đổi phác đồ do không đáp ứng hoặc tác dụng phụ, theo định nghĩa |
| Tử vong | Tử vong do bất kỳ nguyên nhân nào trước hoặc trong khi điều trị |
| Bỏ điều trị | Không bắt đầu, hoặc ngừng điều trị liên tục từ 2 tháng trở lên |
| Không đánh giá | Không có kết quả, ví dụ chuyển đi |

Điều trị thành công = khỏi + hoàn thành điều trị.

## Trong thực tế

```case
{"title": "Thời gian bị mất ở đâu?", "start": "s1", "steps": {
 "s1": {"text": "Anh A, 45 tuổi, ngư dân, ho 3 tuần. Anh mua siro ho và kháng sinh ở nhà thuốc. Sau 2 tuần nữa anh đến bác sĩ tư, được kê thêm một loại kháng sinh khác. Lẽ ra ở lần khám tư nên làm gì?", "choices": [
  {"label": "Thêm một tuần kháng sinh rồi khám lại", "feedback": "Dùng kháng sinh nhiều đợt là nguyên nhân chậm trễ thường gặp. Fluoroquinolone còn có thể che lấp lao và chọn lọc kháng thuốc.", "correct": false},
  {"label": "Lấy đờm làm xét nghiệm phân tử nhanh, hoặc chuyển đến nơi có xét nghiệm", "next": "s2"}]},
 "s2": {"text": "Xpert phát hiện MTB, không phát hiện kháng rifampicin. Anh bắt đầu điều trị. Đến tháng thứ 2 anh thấy khỏe và đi biển 10 tuần không mang theo thuốc. Nếu anh không quay lại, kết quả được ghi nhận thế nào?", "choices": [
  {"label": "Thất bại điều trị", "feedback": "Thất bại liên quan đến việc không đáp ứng. Ngừng thuốc từ 2 tháng trở lên là một kết quả khác.", "correct": false},
  {"label": "Bỏ điều trị", "next": "s3"}]},
 "s3": {"text": "Đúng. Nhân viên y tế cộng đồng lẽ ra có thể cấp thuốc cho chuyến đi hoặc hỗ trợ điều trị qua video. Hỗ trợ lấy người bệnh làm trung tâm giúp giảm bỏ điều trị.", "end": "Chậm trễ và bỏ điều trị là vấn đề của hệ thống, không chỉ là lựa chọn của người bệnh."}}}
```

```vn
{"en": "**Viet Nam has already made the change that many countries are still debating.** Decision 162/QĐ-BYT instructs laboratories to **use a rapid molecular test (Xpert MTB/RIF, Xpert Ultra, Truenat or a moderate-complexity NAAT) in place of direct smear microscopy as the initial test**, following WHO and the National TB Programme. Smear is kept, but mainly for monitoring treatment.\n\nTwo other rules shape the journey here. A person counts as a TB suspect through any one of three doors, not only symptoms: clinical symptoms, a risk condition, or an abnormal chest X-ray. And **treatment must be directly observed, daily, for every patient**, not only for selected ones. When you map a patient's path through care in Viet Nam, those are the fixed points.", "vi": "**Việt Nam đã thực hiện thay đổi mà nhiều nước còn đang tranh luận.** Quyết định 162/QĐ-BYT hướng dẫn **ưu tiên dùng xét nghiệm sinh học phân tử phát hiện lao nhanh (Xpert MTB/RIF, Xpert Ultra, Truenat hoặc NAAT độ phức tạp vừa) thay cho nhuộm soi trực tiếp làm xét nghiệm ban đầu**, theo định hướng của WHO và Chương trình Chống lao quốc gia. Nhuộm soi vẫn được giữ, nhưng chủ yếu để theo dõi điều trị.\n\nHai quy định khác định hình hành trình người bệnh tại Việt Nam. Một người được coi là nghi mắc lao qua bất kỳ cửa nào trong ba cửa, không chỉ triệu chứng: triệu chứng lâm sàng, tình trạng bệnh lý hoặc yếu tố nguy cơ, hoặc hình ảnh bất thường nghi lao trên Xquang ngực. Và **điều trị phải được kiểm soát trực tiếp, hằng ngày, với mọi người bệnh lao**, chứ không chỉ với một số đối tượng chọn lọc. Khi vẽ lại hành trình chăm sóc của người bệnh tại Việt Nam, đó là những mốc cố định."}
```

## Ý chính

- Người bệnh bị mất trước chẩn đoán, giữa chẩn đoán và điều trị, và trong khi điều trị.
- Dùng kháng sinh không đặc hiệu nhiều đợt là nguyên nhân chậm trễ thường gặp.
- Nắm vững định nghĩa kết quả điều trị của WHO: đó là cách chương trình đo lường thành công.
- Hỗ trợ phù hợp với cuộc sống của người bệnh giúp ngăn bỏ điều trị.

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
| Chuỗi chăm sóc | Giai đoạn điều trị | Mọi bước từ khi mắc bệnh đến kết quả thành công, có thất thoát ở mỗi bước |
| Bỏ điều trị | Người bệnh từ chối | Không bắt đầu hoặc ngừng điều trị từ 2 tháng trở lên, vì bất kỳ lý do gì |
| Điều trị thành công | Khỏi bệnh | Khỏi cộng hoàn thành điều trị |

## Đọc thêm

- WHO. Definitions and reporting framework for tuberculosis. Bản cập nhật 2021. [WHO](https://www.who.int/publications/i/item/9789241505345)
- Subbaraman R và cộng sự. The tuberculosis cascade of care in India's public sector. *PLoS Med* 2016. [PMID 27780217](https://pubmed.ncbi.nlm.nih.gov/27780217/) · [DOI](https://doi.org/10.1371/journal.pmed.1002149)
- Bộ Y tế. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024.

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Liu Y và cộng sự. Factors associated with tuberculosis patient delay: a meta-analysis. *Front Public Health* 2026. [PMID 42523815](https://pubmed.ncbi.nlm.nih.gov/42523815/) · [DOI](https://doi.org/10.3389/fpubh.2026.1832410) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13407767/)
- Faust L và cộng sự. Improving measurement of tuberculosis care cascades to enhance people-centred care. *Lancet Infect Dis* 2023. [PMID 37652066](https://pubmed.ncbi.nlm.nih.gov/37652066/) · [DOI](https://doi.org/10.1016/S1473-3099%2823%2900375-4)
