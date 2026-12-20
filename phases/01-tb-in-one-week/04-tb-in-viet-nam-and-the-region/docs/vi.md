# Bệnh lao tại Việt Nam và khu vực

> Việt Nam đã chứng minh rằng tìm ra người bệnh trước khi họ thấy mệt có thể giảm lao trong cộng đồng.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Số liệu toàn cầu che khuất đặc điểm tại chỗ. Dòng vi khuẩn nào lưu hành, bao nhiêu người không có triệu chứng, hệ thống chăm sóc tổ chức thế nào và những thử nghiệm nào đã thực hiện ở đây đều ảnh hưởng đến những gì bạn gặp trong thực tế tại Việt Nam và khu vực Tây Thái Bình Dương.

## Khái niệm

Các đặc điểm chính của bệnh lao tại Việt Nam (xem [hồ sơ quốc gia của WHO](https://www.who.int/teams/global-tuberculosis-programme/tb-reports/global-tuberculosis-report-2025) mới nhất để có số liệu hiện hành):

- **Gánh nặng cao.** Việt Nam nằm trong danh sách các nước có gánh nặng cao của WHO về cả lao và MDR-TB (lao đa kháng)/kháng rifampicin.
- **Nhiều người không có triệu chứng.** Các điều tra prevalence (tỷ lệ hiện mắc) quốc gia (2006 đến 2007 và 2017 đến 2018) cho thấy một tỷ lệ lớn người có lao được xác nhận vi khuẩn học không báo cáo triệu chứng điển hình như ho trên hai tuần. Sàng lọc chỉ dựa vào triệu chứng sẽ bỏ sót họ.
- **Phân bố dòng vi khuẩn.** Dòng 2 (họ Bắc Kinh) rất phổ biến và liên quan đến kháng thuốc trong nhiều nghiên cứu; Dòng 1 (Đông Phi - Ấn Độ) cũng thường gặp, đặc biệt ở miền Nam.
- **Chương trình có tổ chức.** Chương trình Chống lao Quốc gia vận hành mạng lưới từ trung ương đến xã, với các bệnh viện phổi và phòng xét nghiệm tuyến tỉnh.

## Trong thực tế

**Thử nghiệm ACT3** tại tỉnh Cà Mau đánh giá sàng lọc toàn cộng đồng: mọi người lớn được đề nghị xét nghiệm đờm bằng Xpert, bất kể triệu chứng, mỗi năm trong 3 năm. Sau 4 năm, prevalence lao ở cộng đồng can thiệp thấp hơn khoảng 44% so với cộng đồng đối chứng (Marks và cộng sự, *NEJM* 2021). Thử nghiệm này đã ảnh hưởng đến hướng dẫn của WHO về sàng lọc hệ thống.

```case
{"title": "Lập kế hoạch sàng lọc tại một xã", "start": "s1", "steps": {
 "s1": {"text": "Bạn hỗ trợ một huyện lập kế hoạch sàng lọc lao tại một xã có 10.000 người lớn. Số liệu điều tra cho thấy nhiều người bệnh lao không báo cáo ho. Cách sàng lọc ban đầu nào phát hiện được nhiều người nhất?", "choices": [
  {"label": "Chỉ hỏi về ho từ 2 tuần trở lên", "feedback": "Cách này bỏ sót người bệnh subclinical TB (lao cận lâm sàng), vốn chiếm tỷ lệ lớn trong các điều tra tại Việt Nam.", "correct": false},
  {"label": "Chụp X-quang ngực cho mọi người, dù có hay không có triệu chứng", "next": "s2"},
  {"label": "Chờ người dân tự đến phòng khám", "feedback": "Phát hiện thụ động là lý do phần lớn ca bệnh bị bỏ sót hiện nay.", "correct": false}]},
 "s2": {"text": "X-quang ngực, đọc bằng phần mềm hỗ trợ (CAD), đánh dấu 6% số người. Bước tiếp theo là gì?", "choices": [
  {"label": "Điều trị lao cho tất cả người được đánh dấu", "feedback": "X-quang là xét nghiệm sàng lọc. Nhiều X-quang bất thường không phải do lao.", "correct": false},
  {"label": "Lấy đờm làm xét nghiệm phân tử nhanh cho người được đánh dấu", "next": "s3"}]},
 "s3": {"text": "Xpert xác nhận lao ở 1 trong 10 người được xét nghiệm. Họ được điều trị, và người tiếp xúc trong gia đình được khám và preventive treatment (điều trị dự phòng).", "end": "Sàng lọc rộng, xác nhận bằng xét nghiệm nhanh, rồi điều trị và bảo vệ người tiếp xúc."}}}
```

## Điều cần mang theo

- Việt Nam là nước có gánh nặng cao về lao và MDR-TB/kháng rifampicin.
- Nhiều người bệnh lao ở đây không báo cáo triệu chứng, nên sàng lọc bằng X-quang và xét nghiệm phân tử rất quan trọng.
- Dòng 2 (Bắc Kinh) và Dòng 1 đều phổ biến.
- ACT3 cho thấy sàng lọc Xpert toàn cộng đồng có thể giảm prevalence.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao sàng lọc bằng triệu chứng bỏ sót nhiều người ở Việt Nam?", "a": "Điều tra cho thấy một tỷ lệ lớn người có lao được xác nhận không có hoặc chỉ có triệu chứng nhẹ (subclinical TB). Họ vẫn có thể lây bệnh."},
 {"q": "ACT3 đánh giá gì và kết quả ra sao?", "a": "Xét nghiệm Xpert đờm hằng năm cho người lớn toàn cộng đồng, bất kể triệu chứng. Sau 4 năm, prevalence giảm khoảng 44% so với vùng đối chứng."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Điều tra prevalence | Đếm số ca được báo cáo | Điều tra sàng lọc và xét nghiệm một mẫu ngẫu nhiên để đo số người mắc lao tại một thời điểm |
| Subclinical TB | Không phải lao thật | Lao được xác nhận vi khuẩn học nhưng không báo cáo triệu chứng |
| Active case finding (phát hiện ca bệnh chủ động) | Điều trị hàng loạt | Chủ động tìm người bệnh lao thay vì chờ họ đến khám |

## Đọc thêm

- Marks GB và cộng sự. Community-wide screening for tuberculosis in a high-prevalence setting. *N Engl J Med* 2019. [PMID 31577876](https://pubmed.ncbi.nlm.nih.gov/31577876/) · [DOI](https://doi.org/10.1056/NEJMoa1902129)
- Nguyen HV và cộng sự. The second national tuberculosis prevalence survey in Vietnam. *PLoS One* 2020. [PMID 32324806](https://pubmed.ncbi.nlm.nih.gov/32324806/) · [DOI](https://doi.org/10.1371/journal.pone.0232142)
