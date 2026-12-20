# Xpert MTB/XDR và các test phân tử khác

> Một hộp test cho bạn biết về rifampicin. Nhưng phác đồ cần nhiều hơn một thuốc.

**Giai đoạn:** 09 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần học trước:** 09-06
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Xpert MTB/RIF Ultra xét nghiệm một thuốc: rifampicin. Với người bệnh được phát hiện lao kháng rifampicin, các câu hỏi tiếp theo đến ngay lập tức. Isoniazid có kháng không? Fluoroquinolone còn dùng được không, khi đó là xương sống của mọi phác đồ hiện đại? Nếu chờ drug susceptibility testing (kháng sinh đồ) kiểu hình trên culture (nuôi cấy), câu trả lời đến sau sáu đến mười tuần, và người bệnh đã dùng một phác đồ chọn trong mù mờ.

Còn một vấn đề âm thầm hơn. **Lao kháng isoniazid nhưng còn nhạy rifampicin** phổ biến trên toàn cầu hơn cả MDR-TB (lao đa kháng), và một test chỉ xét rifampicin thì hoàn toàn không thấy nó.

## Khái niệm

### Xpert MTB/XDR

Một hộp test thứ hai dùng cho cùng máy. Từ mẫu đờm, trong khoảng 90 phút, nó báo cáo tình trạng kháng với:

| Thuốc đích | Gen được xét |
| --- | --- |
| Isoniazid | *katG*, vùng promoter *inhA*, *fabG1*, *oxyR-ahpC* |
| Fluoroquinolone | *gyrA*, *gyrB* |
| Ethionamide | Vùng promoter *inhA* |
| Amikacin (và các thuốc tiêm khác) | *rrs*, promoter *eis* |

Một tổng quan Cochrane về Xpert MTB/XDR cho thấy sensitivity (độ nhạy) và specificity (độ đặc hiệu) cao với kháng isoniazid và fluoroquinolone, còn sensitivity (độ nhạy) thấp hơn với ethionamide và amikacin. WHO khuyến cáo dùng nó làm test đầu tiên để phát hiện kháng thuốc ở người đã khẳng định lao về vi khuẩn học.

Hãy chú ý sự ghép đôi trong bảng: vùng promoter *inhA* xuất hiện hai lần. Một mutation (đột biến) ở đó làm tăng MIC isoniazid ở mức vừa **và đồng thời** gây kháng chéo ethionamide, vì cả hai thuốc đều cần InhA. Ngược lại, mutation *katG* S315T gây kháng isoniazid mức cao mà không ảnh hưởng ethionamide. Vì vậy một kết quả xét nghiệm mang hai thông tin cho việc chọn phác đồ.

### Vị trí của nó trong chuỗi xét nghiệm

1. Xpert Ultra (hoặc test nhanh khác) cho mọi người nghi lao: có phải lao không, và rifampicin có kháng không?
2. Xpert MTB/XDR, tốt nhất là làm phản xạ tự động, khi đã khẳng định lao: tình trạng isoniazid và fluoroquinolone.
3. Culture kèm drug susceptibility testing (kháng sinh đồ) kiểu hình hoặc sequencing (giải trình tự) cho các thuốc mà hộp test chưa bao phủ, nhất là bedaquiline, linezolid và clofazimine.

Khoảng trống ở bước 3 là giới hạn hiện nay. Chưa có hộp test nào bao phủ bedaquiline, thuốc mà các phác đồ hiện tại phụ thuộc vào.

### Các test phân tử khác bạn sẽ gặp

- **Truenat MTB, MTB Plus và MTB-RIF Dx** (Molbio): PCR trên chip chạy bằng pin, thiết kế cho phòng xét nghiệm tuyến ngoại vi nơi điện không ổn định. WHO khuyến cáo Truenat làm xét nghiệm chẩn đoán đầu tiên, với độ chính xác tương đương Xpert.
- **Khuếch đại đẳng nhiệt vòng lặp (TB-LAMP)**: không cần máy luân nhiệt và đọc bằng mắt. WHO xếp nó vào vị trí có thể thay thế soi smear (tiêu bản nhuộm), không phải là test kháng thuốc.
- **NAAT tự động mức phức tạp trung bình** (ví dụ Abbott RealTime MTB RIF/INH, Roche cobas MTB-RIF/INH, Hain FluoroType): máy công suất lớn cho phòng xét nghiệm tham chiếu, phát hiện kháng rifampicin và isoniazid.

### Đọc kết quả kháng thuốc phân tử một cách cẩn thận

Ba thói quen ngăn được hầu hết sai lầm:

1. **Phát hiện được mutation là một dự đoán, không phải một phép đo.** Mức độ tin cậy tùy theo từng mutation, và danh mục của WHO có phân hạng chúng.
2. **Không phát hiện mutation không đồng nghĩa với nhạy cảm.** Test chỉ bao phủ những vùng mà nó nhắm tới. Kháng thuốc do gen ngoài bảng xét là vô hình.
3. **Luôn đọc kết quả cùng với bệnh cảnh.** Kết quả kháng rifampicin ở nơi tỷ lệ kháng thấp và người bệnh không có yếu tố nguy cơ nào xứng đáng được làm test khẳng định trên mẫu thứ hai, vì ngay cả test rất đặc hiệu cũng cho false positive (dương tính giả) khi xác suất tiền nghiệm thấp.

## Trong thực tế

```match
{"prompt": "Ghép mỗi kết quả phân tử với ý nghĩa của nó đối với phác đồ.", "pairs": [["Mutation promoter inhA, không có mutation katG", "Kháng isoniazid mức thấp và nhiều khả năng kháng chéo ethionamide"], ["katG S315T, không có mutation inhA", "Kháng isoniazid mức cao; ethionamide nhiều khả năng còn tác dụng"], ["Phát hiện gyrA D94G", "Kháng fluoroquinolone: mất một thuốc cốt lõi của phác đồ hiện đại"], ["Không phát hiện mutation nào trong bảng xét", "Không tìm thấy kháng thuốc ở các vùng đã xét; không phải bằng chứng nhạy cảm"], ["Xpert báo kháng rpoB, không có yếu tố nguy cơ, vùng tỷ lệ kháng thấp", "Khẳng định lại trên mẫu thứ hai trước khi quyết định điều trị MDR"]]}
```

```case
{"title": "Xét nghiệm phản xạ làm đổi phác đồ", "start": "s1", "steps": {
 "s1": {"text": "Phụ nữ 29 tuổi có Xpert Ultra: phát hiện MTB mức trung bình; phát hiện kháng rifampicin. Chưa từng điều trị lao. Vùng có tỷ lệ MDR trung bình. Bạn chỉ định gì tiếp theo?", "choices": [
  {"label": "Xpert MTB/XDR trên cùng mẫu hoặc mẫu mới, kèm culture và drug susceptibility testing", "next": "s2"},
  {"label": "Bắt đầu phác đồ hàng một chuẩn trong lúc chờ", "feedback": "Kháng rifampicin đã được ghi nhận. Bắt đầu phác đồ hàng một lúc này là điều trị với nhiều nhất hai thuốc còn tác dụng.", "correct": false}]},
 "s2": {"text": "Xpert MTB/XDR: phát hiện kháng isoniazid (katG); không phát hiện kháng fluoroquinolone. Điều này cho phép gì?", "choices": [
  {"label": "Có thể cân nhắc phác đồ ngắn có chứa fluoroquinolone", "next": "s3"},
  {"label": "Không cho phép gì: vẫn phải chờ drug susceptibility testing kiểu hình rồi mới quyết định", "feedback": "Drug susceptibility testing kiểu hình vẫn được gửi, nhưng chờ 6 đến 10 tuần mới bắt đầu điều trị là không chấp nhận được. Kết quả nhanh định hướng phác đồ ban đầu.", "correct": false}]},
 "s3": {"text": "Culture và drug susceptibility testing kiểu hình sau đó khẳng định kiểu kháng và cho thêm thông tin nhạy cảm với bedaquiline và linezolid.", "end": "Test nhanh chọn phác đồ khởi đầu; xét nghiệm dựa trên nuôi cấy khẳng định lại và bao phủ những thuốc mà hộp test không với tới."}}}
```

## Điều cần mang theo

- Xpert MTB/XDR bổ sung isoniazid, fluoroquinolone, ethionamide và amikacin trong khoảng 90 phút.
- Promoter *inhA* nối isoniazid với ethionamide; *katG* S315T thì không. Một kết quả, hai hàm ý cho phác đồ.
- Lao kháng isoniazid còn nhạy rifampicin rất phổ biến và vô hình với test chỉ xét rifampicin.
- Truenat, TB-LAMP và NAAT mức phức tạp trung bình phục vụ các vai trò khác nhau; chỉ một số báo cáo kháng thuốc.
- Chưa hộp test nào bao phủ bedaquiline. Vẫn cần phương pháp dựa trên nuôi cấy hoặc sequencing.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao mutation ở promoter inhA cũng dự đoán kháng ethionamide?", "a": "Cả isoniazid và ethionamide đều tác động qua InhA. Tăng biểu hiện của đích làm tăng MIC của cả hai thuốc."},
 {"q": "'Không phát hiện mutation' trên một test kháng thuốc phân tử nghĩa là gì?", "a": "Nghĩa là không tìm thấy mutation kháng thuốc ở những vùng mà test bao phủ. Kháng thuốc do gen ngoài bảng xét sẽ không được nhìn thấy."},
 {"q": "Vì sao Truenat đặc biệt hữu ích ở phòng xét nghiệm tuyến ngoại vi?", "a": "Nó chạy bằng pin và dùng chip, nên hoạt động được ở nơi điện không ổn định, với độ chính xác tương đương Xpert."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Xpert MTB/XDR | Test xác định có phải XDR-TB hay không | Hộp test báo cáo kháng isoniazid, fluoroquinolone, ethionamide và amikacin |
| Xét nghiệm phản xạ | Một xét nghiệm chỉ định thêm sau đó | Xét nghiệm được kích hoạt tự động bởi kết quả đầu tiên, không cần chỉ định lần hai |
| Kháng chéo | Kháng cả một nhóm thuốc | Kháng một thuốc khác có chung đích tác động hoặc chung con đường hoạt hóa |
| Không phát hiện mutation | Nhạy cảm | Không tìm thấy mutation trong bảng xét; bảng xét có giới hạn |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Sổ tay thực hành của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất. [WHO](https://www.who.int/publications/b/72768)
- WHO. Danh mục đột biến ở phức hợp Mycobacterium tuberculosis và liên quan với kháng thuốc. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Pillay S và cộng sự. Xpert MTB/XDR for detection of pulmonary tuberculosis and resistance to isoniazid, fluoroquinolones, ethionamide, and amikacin. *Cochrane Database Syst Rev* 2022. [PMID 35583175](https://pubmed.ncbi.nlm.nih.gov/35583175/) · [DOI](https://doi.org/10.1002/14651858.CD014841.pub2)
- Zifodya JS và cộng sự. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
