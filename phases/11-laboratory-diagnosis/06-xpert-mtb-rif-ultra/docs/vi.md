# Xpert MTB/RIF Ultra

> Đọc cả hai dòng kết quả: có MTB hay không, và rifampicin có còn tác dụng không.

**Giai đoạn:** 11 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 11-02
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Xpert MTB/RIF Ultra thường là xét nghiệm lao đầu tiên và duy nhất mà người bệnh được làm. Màn hình kết quả có nhiều mức, bao gồm "trace" và "không xác định", thường bị đọc sai. Đọc sai có thể dẫn đến bỏ sót lao, điều trị không cần thiết, hoặc bỏ sót kháng rifampicin.

## Khái niệm

Xpert là xét nghiệm PCR thời gian thực tự động dạng hộp. Bệnh phẩm (thường là đờm) được trộn với thuốc thử, cho vào hộp, máy tự tách chiết ADN, khuếch đại đích MTBC và phát hiện đột biến ở vùng xác định kháng rifampicin (RRDR) 81 bp của gen *rpoB*. Kết quả có trong chưa đến 2 giờ. Ultra bổ sung đích nhiều bản sao (IS6110 và IS1081) để tăng độ nhạy.

| Dòng kết quả | Các mức | Ý nghĩa |
| --- | --- | --- |
| MTB | Không phát hiện; phát hiện trace, rất thấp, thấp, trung bình, cao | Lượng vi khuẩn bán định lượng |
| Kháng rifampicin | Không phát hiện; phát hiện; không xác định | Có hay không đột biến RRDR |

**Trace** nghĩa là chỉ phát hiện được các đích nhiều bản sao. Khi đó kết quả rifampicin luôn là "không xác định".

```media
{"items": [{"kind": "image", "src": "media/xpert-ultra-lod.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5574709/", "title": "Giới hạn phát hiện của Xpert (hàng trên) và Ultra (hàng dưới)", "note": "Hai biểu đồ bên trái là phát hiện vi khuẩn lao: Ultra cần khoảng 16 CFU/mL, Xpert cần khoảng 113 CFU/mL. Hai biểu đồ bên phải là xác định kháng rifampicin: hai xét nghiệm gần như bằng nhau. Khoảng cách này giải thích vì sao có kết quả trace kèm rifampicin không xác định.", "credit": "Chakravorty S et al., mBio 2017;8:e00812-17, Figure 1. CC BY 4.0.", "w": 696, "h": 468}]}
```

```media
{"items": [{"kind": "image", "src": "media/xpert-ultra-melt.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5574709/", "title": "Ultra nhận biết đột biến rpoB bằng nhiệt độ nóng chảy của đầu dò", "note": "Khung A là chủng hoang dại: bốn đỉnh màu nằm ở vị trí chuẩn. Ở các khung B đến G, mũi tên chỉ đỉnh đã lệch khỏi vị trí đó vì đầu dò gắn với trình tự có đột biến. Vị trí đỉnh lệch gợi ý vùng có đột biến.", "credit": "Chakravorty S et al., mBio 2017;8:e00812-17, Figure 2. CC BY 4.0.", "w": 760, "h": 402}]}
```

### Ultra phát hiện tốt đến đâu

Tổng quan Cochrane năm 2025 so sánh Ultra trên đờm với nuôi cấy ở người lớn và vị thành niên:

| Nhóm người bệnh | Độ nhạy | Độ đặc hiệu |
| --- | --- | --- |
| Tất cả | 90,7% (88,2 đến 92,7) | 94,8% (92,8 đến 96,3) |
| Người nhiễm HIV | 87,7% | 95,3% |
| Soi đờm âm tính, nuôi cấy dương tính | 80,7% | 94,0% |
| Có tiền sử mắc lao | 84,8% (78,2 đến 89,7) | 86,2% (78,9 đến 91,3) |
| Phát hiện kháng rifampicin | 95,8% (93,2 đến 97,4) | 98,3% (97,0 đến 99,0) |

*Số trong ngoặc là khoảng tin cậy 95%.*

Bảng này dẫn đến hai kết luận thực hành. Thứ nhất, ở người soi đờm âm tính, cứ 5 người mắc lao thì Ultra bỏ sót khoảng 1 người. Kết quả âm tính không loại trừ lao khi nghi ngờ lâm sàng còn cao. Thứ hai, độ đặc hiệu giảm rõ ở người từng mắc lao. Ở nhóm này, kết quả dương tính có thể đến từ ADN của vi khuẩn đã chết.

### Vì sao không dùng Ultra để theo dõi điều trị

Ultra phát hiện ADN của cả vi khuẩn sống và vi khuẩn đã chết. Kết quả có thể còn dương tính dù điều trị đang có hiệu quả. Theo dõi đáp ứng điều trị cần dựa vào soi đờm và nuôi cấy.

## Trong thực tế

```match
{"prompt": "Ghép mỗi kết quả Xpert Ultra với bước tiếp theo thông thường (rút gọn từ hướng dẫn WHO).", "pairs": [["Phát hiện MTB mức trung bình, không phát hiện kháng rifampicin", "Điều trị lao nhạy cảm và xét nghiệm kháng isoniazid nếu có thể"], ["Phát hiện MTB mức thấp, phát hiện kháng rifampicin", "Bắt đầu phác đồ lao đa kháng (MDR-TB) và gửi xét nghiệm kháng fluoroquinolone"], ["Phát hiện MTB trace, người lớn nhiễm HIV", "Xử trí như lao có bằng chứng vi khuẩn học"], ["Phát hiện MTB trace, người lớn không nhiễm HIV, đã điều trị lao 2 năm trước", "Đánh giá lâm sàng và xét nghiệm thêm; có thể là ADN cũ"], ["Lỗi hoặc không hợp lệ", "Làm lại xét nghiệm trên cùng mẫu hoặc mẫu mới"]]}
```

```case
{"title": "Một kết quả trace", "start": "s1", "steps": {
 "s1": {"text": "Trẻ 6 tuổi sốt, sụt cân 4 tuần và có người nhà mắc lao. Xpert Ultra dịch dạ dày: phát hiện MTB trace, rifampicin không xác định. Bạn làm gì?", "choices": [
  {"label": "Điều trị lao: ở trẻ em, kết quả trace được coi là dương tính", "next": "s2"},
  {"label": "Làm lại Xpert trước khi quyết định", "feedback": "Hướng dẫn WHO coi trace là dương tính ở trẻ em, người nhiễm HIV và bệnh phẩm ngoài phổi, vì đây là bệnh ít vi khuẩn và nguy cơ bỏ sót lao cao.", "correct": false}]},
 "s2": {"text": "Kết quả rifampicin không xác định. Làm sao biết nên dùng phác đồ nào?", "choices": [
  {"label": "Bắt đầu điều trị lao nhạy cảm, và tìm thông tin kháng thuốc (nuôi cấy làm kháng sinh đồ, hoặc xét nghiệm lại), nhất là nếu nguồn lây bị lao kháng thuốc", "next": "s3"},
  {"label": "Bắt đầu ngay phác đồ lao đa kháng", "feedback": "Khi không có bằng chứng kháng thuốc, kháng sinh đồ của nguồn lây hay yếu tố nguy cơ khác, phác đồ lao nhạy cảm là tiêu chuẩn.", "correct": false}]},
 "s3": {"text": "Nguồn lây mắc lao nhạy cảm. Trẻ bắt đầu phác đồ 4 tháng cho lao không nặng nếu đủ tiêu chuẩn.", "end": "Trace được coi là dương tính ở trẻ em; tìm thông tin kháng thuốc từ nguồn lây."}}}
```

### Xử trí kết quả "trace"

Trong tổng quan Cochrane năm 2025, chỉ 38,8% kết quả "trace" là dương tính thật khi đối chiếu với tiêu chuẩn vi sinh. Nuôi cấy cũng bỏ sót lao ở người có ít vi khuẩn, nên con số này không có nghĩa là hơn 60% kết quả "trace" là sai. Con số này cho thấy cần đọc "trace" cùng với đối tượng và bối cảnh.

| Đối tượng | Cách hiểu theo Quyết định 162/QĐ-BYT |
| --- | --- |
| Trẻ em, người nhiễm HIV, bệnh phẩm ngoài phổi | Coi là có bằng chứng vi khuẩn học |
| Người lớn khác | Làm lại Ultra trên mẫu mới, kết hợp lâm sàng và X-quang |
| Người đã điều trị lao trong 5 năm gần đây | Thận trọng: cả hai lần đều có thể là "trace" do ADN của vi khuẩn đã chết |

Ở mọi nhóm, "trace" không cho biết tình trạng kháng rifampicin. Cần tìm thông tin này bằng mẫu khác, nuôi cấy hoặc kháng sinh đồ của nguồn lây.

### Khi nào nghi ngờ kết quả kháng rifampicin

Với độ nhạy 95,8% và độ đặc hiệu 98,3%, giá trị của kết quả "phát hiện kháng rifampicin" phụ thuộc vào tỷ lệ kháng trong nhóm được xét nghiệm:

| Tỷ lệ kháng rifampicin trong nhóm | Xác suất kết quả "kháng" là đúng |
| --- | --- |
| 2% | Khoảng 54% |
| 10% | Khoảng 86% |
| 15% | Khoảng 91% |

*Tính từ độ nhạy và độ đặc hiệu của tổng quan Cochrane.*

Vì vậy, ở người chưa từng điều trị lao và không có yếu tố nguy cơ kháng thuốc, kết quả kháng nên được xác nhận trên mẫu thứ hai. Trong khi chờ, không trì hoãn điều trị ở người bệnh nặng. Với người từng điều trị lao hoặc tiếp xúc với người mắc lao kháng thuốc, kết quả kháng đáng tin cậy hơn nhiều.

### Đột biến ranh giới ở *rpoB*: khi Xpert và nuôi cấy trái ngược nhau

Một số đột biến *rpoB* chỉ làm nồng độ ức chế tối thiểu của rifampicin tăng đến sát điểm cắt. Các ví dụ thường gặp là L430P, D435Y, H445L và L452P. Xpert phát hiện được đột biến, nhưng kháng sinh đồ kiểu hình có thể trả lời "nhạy" (Mukhtar và Aspatwar, 2026).

Tổng quan này trích dẫn các số liệu sau:

- Tại Nam Phi, L430P gặp ở 32 trên 230 chủng chỉ kháng rifampicin (13,9%), nhưng chỉ ở 10 trên 889 chủng đa kháng (1,1%). Trong 10 chủng L430P được làm kháng sinh đồ, 7 chủng cho kết quả nhạy.
- Tại California, 16 trên 3.330 chủng có kết quả trái ngược giữa hai phương pháp. Năm người bệnh đã thất bại điều trị hoặc tái phát.

Vì vậy kết quả "Xpert kháng, nuôi cấy nhạy" không có nghĩa là Xpert sai. Bước tiếp theo là giải trình tự *rpoB* để biết đột biến cụ thể, rồi hội chẩn về phác đồ.

### "Trace" khi xét nghiệm người không có triệu chứng

Giá trị của "trace" giảm mạnh khi xét nghiệm mở rộng cho cả người không có triệu chứng. Trong một nghiên cứu tại Nam Phi, xét nghiệm được làm cho mọi người thuộc nhóm nguy cơ, và 71% người tham gia nhiễm HIV. Khoảng 90% kết quả "trace" là dương tính giả. Các tác giả tổng quan khuyên xác nhận bằng nuôi cấy trong bối cảnh này (Meintjes và Maartens, 2024).

### Ultra và xét nghiệm gần nơi khám

Từ năm 2024, WHO định nghĩa thêm nhóm xét nghiệm khuếch đại axit nucleic gần nơi chăm sóc (near point-of-care). Thiết bị chạy bằng pin và không đòi hỏi hạ tầng đặc biệt. Tổng quan Cochrane năm 2026 tìm được 5 nghiên cứu với 3.291 người, đều về một sản phẩm là MiniDock:

| Tiêu chí | MiniDock | Xpert Ultra |
| --- | --- | --- |
| Độ nhạy khi so sánh trực tiếp | 85,6% | 93,1% |
| Độ đặc hiệu khi so sánh trực tiếp | 97,6% | 97,3% |
| Phát hiện kháng rifampicin | Không | Có |

Độ nhạy của MiniDock còn 79,2% ở người nhiễm HIV và 66,7% ở người soi đờm âm tính. So với soi đờm, MiniDock phát hiện nhiều hơn 22 điểm phần trăm. Xét nghiệm này phù hợp để thay soi đờm ở nơi chưa có Ultra. Người có kết quả dương tính vẫn cần được xét nghiệm kháng rifampicin. Bằng chứng còn hạn chế, vì phần lớn nghiên cứu được làm trong phòng xét nghiệm và chưa có số liệu cho trẻ em (Horne và cộng sự, 2026).

### Những lỗi trước khi máy chạy

Phần lớn chất lượng của kết quả được quyết định trước khi hộp xét nghiệm vào máy:

- Bệnh phẩm là nước bọt chứa ít vi khuẩn. Hãy hướng dẫn người bệnh khạc sâu và kiểm tra bệnh phẩm khi nhận.
- Thuốc thử xử lý mẫu cần đủ thời gian để hóa lỏng đờm và làm giảm khả năng sống của vi khuẩn. Quy trình là 15 phút ở nhiệt độ phòng, sau đó chuyển 2 mL vào hộp.
- Kết quả lỗi hoặc không hợp lệ không phải kết quả âm tính. Cần làm lại xét nghiệm.
- Nhãn phải khớp giữa ống bệnh phẩm, hộp xét nghiệm và phiếu yêu cầu.

Lưu ý thực hành:

- Kết quả kháng rifampicin với MTB mức **rất thấp** có thể cần xác nhận ở nơi tỷ lệ thấp, vì có thể có kết quả kháng giả.
- Một số đột biến *rpoB* "tranh cãi" hoặc ranh giới được Xpert phát hiện nhưng MGIT kiểu hình bỏ sót; Xpert thường đúng.
- Xpert không xét nghiệm isoniazid. Bài sau (Xpert MTB/XDR) xét nghiệm isoniazid, fluoroquinolone, ethionamide và amikacin.

```vn
{"en": "**In Viet Nam, Xpert is not a follow-on test. It is the first test.** Decision 162/QĐ-BYT puts rapid molecular testing (Xpert MTB/RIF, Xpert Ultra, Truenat, moderate-complexity NAAT) ahead of smear as the initial test for anyone being investigated for TB, and sets out national algorithms (Sơ đồ 1 to 8) built around that choice.\n\nThe guideline also settles the question that Ultra's extra sensitivity created. A **\"trace\"** result counts as bacteriological confirmation of TB in **children, people living with HIV, and extrapulmonary specimens**. In other adults a trace result is interpreted in context and repeated on a fresh specimen. That is the rule to apply when a clinician telephones the laboratory asking what trace means for their patient.\n\nOne more national rule worth knowing: TB-LAMP and TRC Ready are recognised, but they detect *M. tuberculosis* only and give **no information about rifampicin resistance**, so they cannot replace Xpert where resistance matters.", "vi": "**Tại Việt Nam, Xpert không phải xét nghiệm bổ sung. Đó là xét nghiệm đầu tay.** Quyết định 162/QĐ-BYT đặt xét nghiệm sinh học phân tử nhanh (Xpert MTB/RIF, Xpert Ultra, Truenat, NAAT độ phức tạp vừa) lên trước nhuộm soi, làm xét nghiệm ban đầu cho mọi người được khám phát hiện lao, và xây dựng các sơ đồ chẩn đoán quốc gia (Sơ đồ 1 đến 8) quanh lựa chọn đó.\n\nHướng dẫn cũng giải quyết vấn đề nảy sinh từ độ nhạy cao hơn của Ultra. Kết quả **\"trace\"** (vết) được tính là bằng chứng vi khuẩn khẳng định lao ở **trẻ em, người nhiễm HIV và bệnh phẩm ngoài phổi**. Ở người lớn khác, kết quả trace được diễn giải theo bối cảnh lâm sàng và làm lại trên mẫu bệnh phẩm mới. Đó là quy tắc cần áp dụng khi bác sĩ gọi điện xuống phòng xét nghiệm hỏi trace nghĩa là gì với người bệnh của họ.\n\nMột quy định quốc gia nữa cần nhớ: TB-LAMP và TRC Ready được công nhận, nhưng chỉ phát hiện *M. tuberculosis* và **không cho thông tin về kháng rifampicin**, nên không thay thế được Xpert khi cần biết tình trạng kháng thuốc."}
```

## Ý chính

- Hai dòng kết quả: phát hiện MTB kèm mức độ, và kháng rifampicin.
- Trace = phát hiện MTB ở mức rất thấp; rifampicin luôn không xác định.
- Trace được coi là dương tính ở trẻ em, người nhiễm HIV và bệnh phẩm ngoài phổi; cần thận trọng ở người từng mắc lao.
- Kết quả âm tính không loại trừ lao, nhất là khi soi đờm âm tính. Ultra bỏ sót khoảng 1 trên 5 người bệnh ở nhóm này.
- Không dùng Ultra để theo dõi điều trị, vì xét nghiệm phát hiện cả ADN của vi khuẩn đã chết.
- Khi Xpert báo kháng mà nuôi cấy báo nhạy, hãy nghĩ đến đột biến *rpoB* ranh giới và giải trình tự.
- Kháng rifampicin nghĩa là bắt đầu phác đồ lao đa kháng và gửi xét nghiệm thêm.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao Ultra có thể dương tính ở người đã khỏi lao nhiều năm trước?", "a": "Xét nghiệm phát hiện ADN, có thể tồn tại từ vi khuẩn chết. Vì vậy kết quả trace ở người từng mắc lao cần đánh giá lâm sàng."},
 {"q": "Xpert kiểm tra vùng nào của rpoB?", "a": "Vùng xác định kháng rifampicin (RRDR) 81 bp, nơi tập trung phần lớn đột biến kháng rifampicin."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Trace | Kết quả âm tính hoặc yếu | Phát hiện MTB ở mức thấp nhất nhờ đích nhiều bản sao |
| RRDR | Toàn bộ gen rpoB | Vùng điểm nóng 81 bp chứa phần lớn đột biến kháng rifampicin |
| Không xác định | Xét nghiệm hỏng | Phát hiện MTB nhưng tín hiệu quá ít để đánh giá kháng rifampicin |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất, trên Nền tảng chia sẻ kiến thức về lao. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Zifodya JS và cộng sự. Xpert Ultra versus Xpert MTB/RIF. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Bộ Y tế. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024.
- Horne DJ và cộng sự. Xpert MTB/RIF Ultra assay for pulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40728034](https://pubmed.ncbi.nlm.nih.gov/40728034/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12305759/)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [DOI](https://doi.org/10.1016/j.tube.2026.102812)
- Meintjes G, Maartens G. HIV-associated tuberculosis. *N Engl J Med* 2024. [PMID 39047241](https://pubmed.ncbi.nlm.nih.gov/39047241/) · [DOI](https://doi.org/10.1056/NEJMra2308181)
- Horne DJ và cộng sự. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.CD016396)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Kay AW và cộng sự. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12548016/)
- Kohli M và cộng sự. Low-complexity automated nucleic acid amplification tests for extrapulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40757508](https://pubmed.ncbi.nlm.nih.gov/40757508/) · [DOI](https://doi.org/10.1002/14651858.CD012768.pub4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12320217/)
