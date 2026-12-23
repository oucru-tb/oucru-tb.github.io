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

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Horne DJ và cộng sự. Xpert MTB/RIF Ultra assay for pulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40728034](https://pubmed.ncbi.nlm.nih.gov/40728034/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12305759/)
- Kay AW và cộng sự. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12548016/)
- Kohli M và cộng sự. Low-complexity automated nucleic acid amplification tests for extrapulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40757508](https://pubmed.ncbi.nlm.nih.gov/40757508/) · [DOI](https://doi.org/10.1002/14651858.CD012768.pub4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12320217/)
