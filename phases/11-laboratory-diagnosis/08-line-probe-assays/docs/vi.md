# Line probe assay: cách đọc thanh xét nghiệm

> Trên LPA, vạch bị thiếu nói cho bạn nhiều hơn những vạch đang có.

**Giai đoạn:** 11 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 11-07
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Trước thời Xpert, một phòng xét nghiệm tham chiếu muốn có kết quả kháng thuốc trong vài ngày thay vì vài tháng chỉ có một lựa chọn thực tế: xét nghiệm lai đầu dò trên thanh (line probe assay, LPA). Nhiều phòng xét nghiệm vẫn còn dùng, và có lý do chính đáng. Một LPA báo cáo nhiều gen cùng lúc trên một thanh bạn nhìn thấy được, bao phủ cả isoniazid và rifampicin, còn bộ hàng hai bao phủ fluoroquinolone và thuốc tiêm. Nhưng LPA cũng là test hay bị đọc sai nhất, vì câu trả lời là một kiểu hình các vạch và việc đọc một phần dựa vào mắt.

## Khái niệm

### LPA hoạt động thế nào

1. Tách ADN từ bệnh phẩm nhuộm soi dương tính hoặc từ chủng đã nuôi cấy.
2. PCR đa mồi khuếch đại các vùng đích, với mồi gắn biotin.
3. Sản phẩm khuếch đại được lai với một thanh nitrocellulose mang các đầu dò (probe) cố định.
4. Phản ứng tạo màu biến các probe đã gắn thành những vạch nhìn thấy được.

Mỗi thanh có hai loại probe:

- **Đầu dò hoang dại (WT)**, bao phủ trình tự bình thường theo các đoạn chồng lên nhau.
- **Đầu dò đột biến (MUT)**, khớp với các đột biến thường gặp cụ thể.

### Đọc thanh: hai kiểu hình nghĩa là kháng thuốc

| Kiểu hình | Cách hiểu |
| --- | --- |
| Đủ các vạch WT, không có vạch MUT | Không phát hiện đột biến kháng thuốc ở vùng đó |
| **Thiếu** một vạch WT, không có vạch MUT | Suy ra có kháng: trình tự khác với hoang dại, nhưng thay đổi cụ thể không nằm trong các probe MUT |
| Thiếu một vạch WT **và** có một vạch MUT | Kháng thuốc, kèm xác định được đột biến cụ thể |
| Có vạch MUT trong khi vẫn đủ các vạch WT | Thường là kháng thuốc dị thể (heteroresistance), hoặc là nhiễu: nên làm lại |

Dòng thứ hai là dòng người ta hay đọc sai. **Một vạch bị thiếu là một phát hiện dương tính.** Vạch thiếu nghĩa là đầu dò không gắn được vì trình tự đã thay đổi. Người mới làm thường đọc vạch thiếu thành "không có gì".

```media
{"items": [{"kind": "image", "src": "media/lpa-strip-patterns.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6169422/", "title": "Hai thanh GenoType MTBDRplus: chủng kháng rifampicin và isoniazid (A), chủng nhạy cảm (B)", "note": "Trước hết kiểm tra các vạch chứng ở phía trên. Ở thanh A, vạch rpoB WT8 mất và vạch rpoB MUT3 xuất hiện; vạch katG WT mất và vạch katG MUT2 xuất hiện. Ở thanh B có đủ các vạch WT và không có vạch MUT nào.", "credit": "Javed H et al., Front Microbiol 2018;9:2265, Figure 1. CC BY 4.0.", "w": 714, "h": 575}]}
```

### Các bộ xét nghiệm chính

| Bộ xét nghiệm | Bao phủ | Bệnh phẩm |
| --- | --- | --- |
| LPA hàng một (ví dụ GenoType MTBDRplus, Nipro NTM+MDRTB) | *rpoB* (rifampicin), *katG* và *inhA* (isoniazid) | Đờm nhuộm soi dương hoặc nuôi cấy |
| LPA hàng hai (GenoType MTBDRsl) | *gyrA*, *gyrB* (fluoroquinolone), *rrs*, *eis* (thuốc tiêm) | Đờm nhuộm soi dương hoặc nuôi cấy |

Phân tích gộp (meta-analysis) cho thấy LPA hàng một rất chính xác với rifampicin và kém nhạy hơn một chút với isoniazid, còn tổng quan Cochrane về MTBDRsl cho thấy độ chính xác tốt với kháng fluoroquinolone và độ nhạy thấp hơn với thuốc tiêm.

### LPA vẫn giữ chỗ đứng ở đâu

- **Hạn chế ở bệnh phẩm nhuộm soi âm.** LPA được thẩm định trên bệnh phẩm nhuộm soi dương và trên nuôi cấy. Xpert làm được cả trên bệnh phẩm nhuộm soi âm.
- **Độ rộng trong mỗi lần chạy**: một thanh cho kết quả nhiều gen, và kháng isoniazid được báo cáo trực tiếp, điều mà một bộ xét nghiệm đóng hộp chỉ xét rifampicin không làm được.
- **Chạy theo lô**: với phòng xét nghiệm tham chiếu xử lý nhiều ca MDR mỗi tuần, chạy LPA theo lô rất hiệu quả.
- **Hạ tầng**: LPA cần các phòng riêng cho tách chiết, khuếch đại và lai để tránh nhiễm sản phẩm khuếch đại, cùng với người đọc được đào tạo. Đây mới là chi phí thực.

Trong phần lớn thuật toán quốc gia, LPA đã lùi từ tuyến đầu về phòng xét nghiệm tham chiếu, với Xpert MTB/RIF Ultra và Xpert MTB/XDR làm phần việc nhanh ở tuyến ngoại vi, còn giải trình tự ngày càng đảm nhận vai trò bao phủ rộng.

## Trong thực tế

```match
{"prompt": "Ghép mỗi kiểu vạch trên thanh LPA hàng một với cách hiểu đúng.", "pairs": [["Đủ các vạch WT của rpoB, không có vạch MUT", "Không phát hiện đột biến kháng rifampicin"], ["Thiếu vạch WT8 của rpoB, có vạch MUT3 (S531L)", "Kháng rifampicin kèm xác định được đột biến"], ["Thiếu vạch WT của katG, không có vạch MUT", "Suy ra kháng isoniazid; đột biến cụ thể không có trên thanh"], ["Có vạch MUT trong khi vẫn đủ các vạch WT", "Có thể là quần thể hỗn hợp hoặc nhiễu: làm lại xét nghiệm"], ["Thiếu vạch chứng cộng hợp", "Thanh không hợp lệ: bước tạo màu đã hỏng"]]}
```

```case
{"title": "Một vạch bị thiếu", "start": "s1", "steps": {
 "s1": {"text": "Một kỹ thuật viên báo thanh MTBDRplus là 'không phát hiện kháng thuốc'. Khi xem lại, thiếu một vạch WT của katG và không có vạch MUT nào. Cách hiểu đúng là gì?", "choices": [
  {"label": "Suy ra có kháng isoniazid từ vạch hoang dại bị thiếu", "next": "s2"},
  {"label": "Không kháng, vì không có vạch đột biến nào xuất hiện", "feedback": "Vạch WT bị thiếu chính là phát hiện kháng thuốc. Nó nghĩa là trình tự đã khác hoang dại, dù thay đổi đó không nằm trong các probe MUT.", "correct": false}]},
 "s2": {"text": "Nên báo cáo cho bác sĩ lâm sàng thế nào?", "choices": [
  {"label": "Phát hiện kháng isoniazid, chưa xác định được đột biến; cân nhắc giải trình tự", "next": "s3"},
  {"label": "Kháng toàn bộ thuốc hàng một", "feedback": "Chỉ vùng isoniazid có thay đổi. Kết quả rifampicin được đọc riêng.", "correct": false}]},
 "s3": {"text": "Giải trình tự sau đó cho thấy một đột biến katG hiếm gặp.", "end": "Vạch bị thiếu rất quan trọng. Thanh xét nghiệm đã nói đúng sự thật; lần đọc đầu tiên thì không."}}}
```

```vn
{"en": "**In Viet Nam the LPA isoniazid result changes the regimen, not just the record.** Decision 162/QĐ-BYT makes the pattern of isoniazid resistance an explicit criterion for the shorter MDR regimens. Where the strain carries mutations in **both** *inhA* and *katG*, the shorter all-oral regimens C1a and C2a are **excluded**, because high-level isoniazid resistance and likely ethionamide cross-resistance undermine two of their drugs at once.\n\nThat single line is why a Vietnamese laboratory reporting a first-line LPA should always state **which** gene carries the mutation, not simply \"isoniazid resistance detected\". A report that stops at the drug name withholds the information the clinician needs to pick the regimen.", "vi": "**Tại Việt Nam, kết quả LPA về isoniazid làm thay đổi phác đồ, chứ không chỉ để ghi hồ sơ.** Quyết định 162/QĐ-BYT đưa kiểu đột biến kháng isoniazid thành tiêu chuẩn rõ ràng khi chọn phác đồ MDR ngắn hạn. Nếu chủng mang đột biến ở **cả hai** gene *inhA* và *katG* thì **không dùng** phác đồ ngắn hạn toàn đường uống C1a và C2a, vì kháng isoniazid mức độ cao kèm nhiều khả năng kháng chéo với ethionamide sẽ làm suy yếu đồng thời hai thuốc trong phác đồ.\n\nChính một dòng đó là lý do phòng xét nghiệm tại Việt Nam khi trả kết quả LPA hàng một luôn phải ghi rõ đột biến nằm ở **gene nào**, chứ không chỉ ghi \"phát hiện kháng isoniazid\". Một phiếu kết quả dừng ở tên thuốc là đã giữ lại đúng thông tin mà bác sĩ cần để chọn phác đồ."}
```

## Ý chính

- LPA đọc một kiểu hình gồm các vạch hoang dại và vạch đột biến, không phải một câu trả lời đơn lẻ.
- **Vạch hoang dại bị thiếu là một phát hiện kháng thuốc dương tính**, chỉ là chưa xác định được đột biến.
- LPA hàng một bao phủ rifampicin và isoniazid; MTBDRsl bao phủ fluoroquinolone và thuốc tiêm.
- LPA được thẩm định trên bệnh phẩm nhuộm soi dương và nuôi cấy, đó là hạn chế chính so với Xpert.
- Chi phí thực là hạ tầng: phòng tách biệt, quy trình nghiêm ngặt, người đọc được đào tạo.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao LPA có thể báo kháng thuốc mà không nêu tên đột biến?", "a": "Vì probe hoang dại không gắn được, cho thấy trình tự đã thay đổi, trong khi không probe đột biến nào khớp với thay đổi cụ thể đang có."},
 {"q": "Vì sao công việc LPA phải chia ra nhiều phòng riêng?", "a": "Để tránh nhiễm sản phẩm khuếch đại. Hàng tỷ bản sao ADN đích được tạo ra, và nếu lọt sang khu tách chiết sẽ gây dương tính giả có hệ thống."},
 {"q": "Vì sao LPA đã lùi từ tuyến đầu về phòng xét nghiệm tham chiếu?", "a": "Xpert làm được trên bệnh phẩm nhuộm soi âm, cần ít hạ tầng hơn nhiều và cho câu trả lời nhanh hơn ở tuyến ngoại vi. LPA vẫn giữ vai trò cho các đợt xét nghiệm kháng thuốc rộng chạy theo lô."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Vạch WT bị thiếu | Không tìm thấy gì | Là phát hiện kháng thuốc dương tính: trình tự khác với hoang dại |
| Vạch MUT | Bất kỳ đột biến nào | Một đột biến cụ thể mà thanh được thiết kế để phát hiện |
| Heteroresistance | Xét nghiệm hỏng | Quần thể vi khuẩn hỗn hợp gồm cả chủng nhạy và chủng kháng |
| Nhiễm sản phẩm khuếch đại | Bàn làm việc bẩn | Sản phẩm PCR lọt sang nơi khác gây dương tính giả có hệ thống |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Sổ tay thực hành của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- Nathavitharana RR và cộng sự. Accuracy of line probe assays for the diagnosis of pulmonary and multidrug-resistant tuberculosis: a systematic review and meta-analysis. *Eur Respir J* 2017. [PMID 28100546](https://pubmed.ncbi.nlm.nih.gov/28100546/) · [DOI](https://doi.org/10.1183/13993003.01075-2016)
- Theron G và cộng sự. GenoType MTBDRsl assay for resistance to second-line anti-tuberculosis drugs. *Cochrane Database Syst Rev* 2016. [PMID 27605387](https://pubmed.ncbi.nlm.nih.gov/27605387/) · [DOI](https://doi.org/10.1002/14651858.CD010705.pub3)
- Bộ Y tế. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024.

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Nguyen TM và cộng sự. Molecular diagnostic tests for isoniazid-resistant tuberculosis: a scoping review. *Lancet Microbe* 2026. [PMID 41871590](https://pubmed.ncbi.nlm.nih.gov/41871590/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101362)
- Lin M và cộng sự. Systematic evaluation of line probe assays for the diagnosis of tuberculosis and drug-resistant tuberculosis. *Clin Chim Acta* 2022. [PMID 35792161](https://pubmed.ncbi.nlm.nih.gov/35792161/) · [DOI](https://doi.org/10.1016/j.cca.2022.06.020)
