# Kháng sinh đồ kiểu hình: hỏi thẳng vi khuẩn

> Critical concentration (nồng độ tới hạn) phân tách chủng hoang dại khỏi chủng mutation (đột biến). Nó không dự đoán điều gì xảy ra trong cơ thể người bệnh.

**Giai đoạn:** 09 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần học trước:** 09-04
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một báo cáo sequencing (giải trình tự) cho biết chủng mang *rpoB* L430P. Danh mục của WHO xếp nó là có liên quan với kháng thuốc, nhưng chỉ ở mức tin cậy thấp. Kết quả MGIT lại báo nhạy cảm. Bạn tin cái nào, và bạn cho người bệnh dùng gì?

Những câu hỏi như vậy là lý do drug susceptibility testing (kháng sinh đồ) kiểu hình vẫn tồn tại. Đó là phương pháp duy nhất hỏi trực tiếp vi khuẩn xem nó có mọc được khi có mặt thuốc hay không. Nó cũng chậm, thay đổi giữa các phòng xét nghiệm, và với vài thuốc quan trọng thì gần như chưa được chuẩn hóa.

## Khái niệm

### Critical concentration

Drug susceptibility testing (kháng sinh đồ) kiểu hình không đo mức độ kháng của một chủng. Nó áp dụng **một nồng độ thuốc cố định**, gọi là **critical concentration (critical concentration, CC)**, rồi hỏi xem vi khuẩn có mọc hay không.

Critical concentration được chọn để tách các chủng hoang dại, vốn chưa từng tiếp xúc với thuốc, khỏi các chủng mang mutation (đột biến) kháng thuốc. Nó được đặt dựa trên phân bố MIC trong quần thể hoang dại, không dựa trên nồng độ thuốc trong máu người bệnh. Vì vậy kết quả "kháng" nghĩa là "mọc được trên nồng độ phân tách nó khỏi hoang dại", chứ không phải "thuốc này sẽ thất bại".

Báo cáo kỹ thuật của WHO về critical concentration đặt ra các giá trị này cho từng thuốc và từng môi trường, và chúng được sửa đổi khi có thêm dữ liệu. Dùng sai nồng độ, hoặc dùng đúng nồng độ nhưng sai môi trường, sẽ làm kết quả mất giá trị.

### Các phương pháp

| Phương pháp | Nguyên lý | Ghi chú |
| --- | --- | --- |
| Phương pháp tỷ lệ trên môi trường đặc (LJ, 7H10/7H11) | Kháng nếu ≥1% quần thể mọc được ở critical concentration | Mốc tham chiếu lịch sử; mất 3 đến 4 tuần sau khi có culture (nuôi cấy) |
| Drug susceptibility testing lỏng MGIT 960 | So sánh mọc trong ống có thuốc với ống chứng pha loãng 1:100 | 1 đến 2 tuần; là phương pháp thường quy |
| MIC vi pha loãng trong canh thang (phương pháp tham chiếu EUCAST) | Xác định MIC đầy đủ trong canh thang 7H9 | Cho toàn bộ phân bố MIC thay vì câu trả lời nhị phân; là phương pháp tham chiếu của EUCAST cho MTBC |

Tiểu ban EUCAST đã xác lập vi pha loãng trong canh thang Middlebrook 7H9 làm phương pháp tham chiếu để xác định MIC ở MTBC, và đây là cơ sở để đặt giá trị ngưỡng dịch tễ và điểm gãy lâm sàng.

### Drug susceptibility testing kiểu hình đáng tin ở đâu, và không đáng tin ở đâu

| Thuốc | Drug susceptibility testing kiểu hình |
| --- | --- |
| Rifampicin, isoniazid | Đáng tin và lặp lại tốt |
| Fluoroquinolone | Đáng tin |
| Bedaquiline, linezolid, clofazimine | Làm được nhưng ít chuẩn hóa hơn; critical concentration nằm sát phân bố MIC hoang dại nên khả năng lặp lại thấp hơn |
| Pyrazinamide | Nổi tiếng là khó: chỉ tác dụng ở pH acid, mà pH đó cũng ức chế vi khuẩn mọc; tỷ lệ kháng giả cao |
| Ethambutol | Khả năng lặp lại ở mức ranh giới |

Pyrazinamide là ví dụ kinh điển cho một thuốc mà kết quả phân tử trên *pncA* thường đáng tin hơn kiểu hình.

### Các mutation "gây tranh cãi": khi kiểu gen đúng hơn kiểu hình

Một số mutation *rpoB* (511Pro, 516Tyr, 526Asn, 526Leu, 533Pro, 572Phe) chỉ làm tăng MIC ở mức vừa phải, nên chúng thường cho kết quả **nhạy cảm** ở critical concentration. Van Deun và cộng sự đã chứng minh rằng người bệnh mang những chủng này có kết cục điều trị lại dựa trên rifampicin kém không khác gì người mang mutation kinh điển. Kiểu gen đã đúng và kiểu hình đã sai.

Bài học thực tiễn không phải là "phân tử tốt hơn", mà là: **kết quả không khớp nhau là một thông tin, không phải một lỗi.** Hãy đọc nó cùng với thuốc, mutation và người bệnh, và khi một thuốc cốt lõi đang bị đặt dấu hỏi, hãy chọn kết quả nghiêng về phía an toàn cho người bệnh.

## Trong thực tế

```match
{"prompt": "Ghép mỗi thuốc với lưu ý chính về drug susceptibility testing kiểu hình của nó.", "pairs": [["Rifampicin", "Đáng tin, nhưng các mutation rpoB gây tranh cãi có thể cho kết quả nhạy cảm"], ["Pyrazinamide", "Cần pH acid, mà pH đó lại ức chế vi khuẩn mọc; hay có kháng giả"], ["Bedaquiline", "Critical concentration sát phân bố MIC hoang dại; khả năng lặp lại thấp hơn"], ["Isoniazid", "Đáng tin và lặp lại tốt ở critical concentration"], ["Ethambutol", "Khả năng lặp lại ở mức ranh giới giữa các phòng xét nghiệm"]]}
```

```case
{"title": "Kiểu gen nói kháng, kiểu hình nói nhạy", "start": "s1", "steps": {
 "s1": {"text": "Một người bệnh đã từng điều trị có Xpert: phát hiện kháng rifampicin. Drug susceptibility testing MGIT báo nhạy rifampicin. Sequencing cho thấy rpoB L511P. Giải thích nào hợp lý nhất?", "choices": [
  {"label": "Một mutation gây tranh cãi chỉ làm tăng MIC ở mức vừa phải, nên cho kết quả nhạy ở critical concentration", "next": "s2"},
  {"label": "Kết quả Xpert là false positive (dương tính giả)", "feedback": "Về nguyên tắc có thể, nhưng sequencing đã khẳng định có mutation rpoB thật. Đây đúng là kiểu hình kinh điển của mutation gây tranh cãi.", "correct": false},
  {"label": "Ống MGIT bị nhiễm bẩn trong phòng xét nghiệm", "feedback": "Nhiễm bẩn sẽ không tạo ra một kết quả nhạy cảm rõ ràng, trái ngược với hai xét nghiệm phân tử theo đúng một kiểu đã được mô tả kỹ.", "correct": false}]},
 "s2": {"text": "Nên xử trí người bệnh này thế nào?", "choices": [
  {"label": "Điều trị như lao kháng rifampicin", "next": "s3"},
  {"label": "Điều trị như lao nhạy rifampicin, vì kiểu hình là tiêu chuẩn tham chiếu", "feedback": "Người bệnh mang các mutation này có kết cục điều trị lại dựa trên rifampicin kém không khác gì người mang mutation kinh điển. Ở đây kiểu hình mới là kết quả kém tin cậy hơn.", "correct": false}]},
 "s3": {"text": "Người bệnh bắt đầu phác đồ MDR và đáp ứng tốt.", "end": "Tiêu chuẩn tham chiếu không phải lúc nào cũng đúng. Hãy biết những mutation nào gây tranh cãi và vì sao."}}}
```

## Điều cần mang theo

- Drug susceptibility testing kiểu hình là một xét nghiệm nhị phân ở một critical concentration duy nhất, không đo mức độ kháng của chủng.
- Critical concentration được suy ra từ phân bố MIC của chủng hoang dại, không từ nồng độ thuốc trong máu.
- Nó đáng tin với rifampicin, isoniazid và fluoroquinolone; kém hơn nhiều với pyrazinamide, ethambutol và các thuốc mới.
- Các mutation *rpoB* gây tranh cãi cho kết quả nhạy cảm nhưng trên lâm sàng là kháng.
- Không khớp giữa kiểu gen và kiểu hình là một thông tin. Hãy quyết định với thuốc, mutation và người bệnh trong tầm nhìn.

## Tự kiểm tra

```reveal
[
 {"q": "'Kháng ở critical concentration' thực sự nghĩa là gì?", "a": "Nghĩa là chủng mọc được ở một nồng độ được chọn để tách quần thể hoang dại khỏi quần thể mutation. Đó là phát biểu về phân bố MIC, không phải dự đoán về nồng độ thuốc trong máu."},
 {"q": "Vì sao drug susceptibility testing pyrazinamide lại kém tin cậy đến vậy?", "a": "Thuốc chỉ có tác dụng ở pH acid, mà chính pH acid đó lại ức chế mycobacteria mọc, nên xét nghiệm chạy sát ranh giới sống còn của vi khuẩn. Xét nghiệm phân tử pncA thường được ưu tiên hơn."},
 {"q": "Vì sao mutation rpoB gây tranh cãi lại quan trọng trên lâm sàng?", "a": "Nó chỉ làm tăng MIC ở mức vừa phải nên drug susceptibility testing kiểu hình gọi là nhạy, trong khi người bệnh thất bại với điều trị dựa trên rifampicin với tỷ lệ tương đương người mang mutation kinh điển."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Critical concentration | Nồng độ đạt được trong máu | Nồng độ phân tách quần thể hoang dại khỏi quần thể mutation |
| Phương pháp tỷ lệ | Tỷ lệ phần trăm kháng thuốc | Kháng nếu ít nhất 1% quần thể mọc được ở critical concentration |
| Mutation gây tranh cãi | Một phát hiện đáng ngờ | Một mutation kháng thuốc thật mà xét nghiệm kiểu hình thường bỏ sót |
| Không khớp kết quả | Lỗi phòng xét nghiệm | Một kết quả cần được diễn giải, thường nghiêng về phía kết quả phân tử trên lâm sàng |

## Đọc thêm

- WHO. Báo cáo kỹ thuật về nồng độ tới hạn cho kháng sinh đồ các thuốc điều trị lao kháng thuốc. 2018. [WHO](https://www.who.int/publications-detail-redirect/WHO-CDS-TB-2018.5)
- WHO. Sổ tay kỹ thuật kháng sinh đồ các thuốc điều trị lao. 2018. [WHO](https://www.who.int/publications-detail-redirect/9789241514842)
- WHO. Danh mục đột biến ở phức hợp Mycobacterium tuberculosis và liên quan với kháng thuốc. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Van Deun A và cộng sự. Rifampin drug resistance tests for tuberculosis: challenging the gold standard. *J Clin Microbiol* 2013. [PMID 23761144](https://pubmed.ncbi.nlm.nih.gov/23761144/) · [DOI](https://doi.org/10.1128/JCM.00553-13)
- Schön T và cộng sự. Antimicrobial susceptibility testing of Mycobacterium tuberculosis complex isolates: the EUCAST broth microdilution reference method for MIC determination. *Clin Microbiol Infect* 2020. [PMID 32750539](https://pubmed.ncbi.nlm.nih.gov/32750539/) · [DOI](https://doi.org/10.1016/j.cmi.2020.07.036)
