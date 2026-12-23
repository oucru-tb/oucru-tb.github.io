# Bedaquiline và Rv0678

> Một gen dự đoán kém, cho loại thuốc mà phác đồ ít có khả năng mất nhất.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-01
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Bedaquiline có mặt trong mọi phác đồ điều trị lao đa kháng (MDR-TB) và là thuốc nòng cốt của các phác đồ sáu tháng hoàn toàn đường uống. Tình trạng kháng thuốc này đang tăng. Và khác với rifampicin, giải trình tự không cho biết một cách đáng tin cậy liệu chủng có kháng thuốc hay không.

Bài này nói về một gen dự đoán kém, và về cách xử trí khi xét nghiệm đang có là chưa đủ tốt.

## Khái niệm

### Bedaquiline tác động thế nào và kháng thuốc phát sinh ra sao

Bedaquiline ức chế **tiểu đơn vị c của enzyme ATP synthase ở vi khuẩn lao**, do gen ***atpE*** mã hóa, khiến tế bào không tạo được ATP. Kháng thuốc đi theo hai con đường rất khác nhau:

| Con đường | Gen | Cơ chế | Tần suất |
| --- | --- | --- | --- |
| Đích tác động | *atpE* | thuốc không còn gắn được | hiếm gặp ở chủng lâm sàng |
| Điều hòa bơm đẩy | ***Rv0678*** (còn gọi là *mmpR5*) | mất một protein ức chế, nên bơm đẩy MmpS5-MmpL5 được biểu hiện quá mức và thuốc bị đẩy ra ngoài | chiếm đại đa số |

Đột biến *pepQ* đóng góp phần nhỏ hơn. Một tổng quan hệ thống (systematic review) trên 40 nghiên cứu với 25.234 mẫu từ người bệnh lao đa kháng và lao siêu kháng (XDR-TB) cho thấy các đột biến liên quan kháng thuốc theo thứ tự nằm ở **Rv0678, atpE và pepQ** ([Sakhi 2026](https://doi.org/10.1186/s12879-026-13171-3)).

Vì Rv0678 là protein ức chế, kháng thuốc phát sinh do **mất chức năng**, giống hệt như với *pncA*: lệch khung, chèn, mất đoạn và codon dừng ở bất kỳ vị trí nào của gen đều gây kháng thuốc. Đó là lý do không bộ đầu dò ngắn nào bao phủ được gen này.

### Kháng chéo với clofazimine

Bơm đẩy MmpS5-MmpL5 cũng đẩy **clofazimine** ra ngoài. Vì vậy, một đột biến mất chức năng ở Rv0678 làm giảm hiệu lực của cả hai thuốc cùng lúc ([Islam 2023](https://doi.org/10.3389/fmed.2023.1304857)). Đây là một trong những kháng chéo có hậu quả nặng nhất trong các phác đồ hiện hành, vì clofazimine là thuốc phối hợp thường dùng trong phác đồ dài điều trị lao đa kháng.

### Vì sao giải trình tự là chưa đủ trong trường hợp này

Một tổng quan hệ thống kèm phân tích gộp (meta-analysis) theo từng chủng đã tập hợp 18 nghiên cứu với 975 chủng mang ít nhất một đột biến ứng viên ở *mmpR5* (Rv0678), *atpE*, *atpB* hoặc *pepQ*; trong đó 201 chủng, tức 20,6%, kháng thuốc trên kiểu hình ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)). Kết quả rất đáng lưu tâm:

- **84 trong 285 chủng kháng thuốc trên kiểu hình, tức 29,5%, hoàn toàn không mang đột biến ứng viên nào.** Gần một phần ba trường hợp kháng thuốc không nhìn thấy được qua các gen này.
- Nếu coi **mọi đột biến** là kháng thuốc thì **độ nhạy đạt 69%** và **giá trị dự báo dương tính chỉ 14%**. Phần lớn đột biến tìm thấy không liên quan đến kháng thuốc.
- **13 đột biến, tất cả đều ở mmpR5, có liên quan có ý nghĩa** với nồng độ ức chế tối thiểu (minimum inhibitory concentration) ở mức kháng thuốc.
- Các mô hình phân loại học máy tăng cường gradient chỉ đạt chỉ số c là **0,73 (KTC 95% 0,70 đến 0,76)**.
- Về cấu trúc, các đột biến lệch khung tập trung ở vùng gắn ADN của chuỗi xoắn α1, còn các thay thế nằm ở vùng bản lề giữa chuỗi xoắn α2 và α3 và ở vùng gắn của chuỗi xoắn α4.

Kết luận của nhóm tác giả nêu rõ vị thế thực tiễn: giải trình tự các gen ứng viên không đủ nhạy để chẩn đoán kháng bedaquiline trên lâm sàng, nhưng khi xác định được các đột biến cụ thể thì một số đột biến cần được coi là chỉ dấu kháng thuốc, và công cụ hệ gen nhiều khả năng chỉ hiệu quả khi kết hợp với xét nghiệm kiểu hình nhanh ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)). Nghiên cứu có hạn chế do lấy mẫu có chọn lọc và do chỉ xét từng locus đơn lẻ là nguyên nhân gây kháng thuốc.

### Kháng thuốc phân bố không đồng đều

Tổng quan toàn cầu ghi nhận khác biệt rõ theo vùng: cao nhất ở khu vực Đông Địa Trung Hải và thấp nhất ở khu vực Tây Thái Bình Dương; xét theo châu lục thì cao nhất ở châu Phi và thấp nhất ở châu Mỹ ([Sakhi 2026](https://doi.org/10.1186/s12879-026-13171-3)). Trong các nước được phân tích, tỷ lệ báo cáo cao hơn ở Iran, Moldova và Armenia, thấp hơn ở Ý và Philippines, dù cỡ mẫu giữa các nước chênh lệch nhiều.

## Trong thực tế

Một người bệnh đang dùng phác đồ có bedaquiline nhưng không chuyển âm. Giải trình tự tìm thấy một đột biến lệch khung ở Rv0678.

Kết luận cần rút ra: lệch khung trong một gen mã hóa protein ức chế là thay đổi gây mất chức năng, và các đột biến lệch khung ở gen này tập trung tại vùng gắn ADN, nên đây thuộc nhóm đột biến cần hành động theo. Cần giả định clofazimine cũng bị ảnh hưởng. Nên đề nghị làm kháng sinh đồ kiểu hình kèm nồng độ ức chế tối thiểu, vì chỉ riêng kiểu gen là chưa đủ bằng chứng, và đây đúng là cách kết hợp mà bằng chứng ủng hộ.

Tình huống ngược lại: một người bệnh thất bại với phác đồ có bedaquiline nhưng **không** có đột biến ở bất kỳ gen ứng viên nào. Gần một phần ba số chủng kháng thuốc có dạng như vậy. Kết quả giải trình tự sạch không loại trừ được kháng thuốc, và vẫn cần xét nghiệm kiểu hình.

## Ý chính

- Bedaquiline ức chế ATP synthase; phần lớn kháng thuốc trên lâm sàng không đến từ gen đích *atpE* mà từ việc mất protein ức chế Rv0678, khiến một bơm đẩy thuốc được bật lên.
- Chính bơm đẩy đó cũng đưa clofazimine ra ngoài, nên đột biến Rv0678 làm giảm hiệu lực của cả hai thuốc.
- Giải trình tự chỉ đạt độ nhạy khoảng 69% và giá trị dự báo dương tính 14% khi coi mọi đột biến là kháng thuốc, và 29,5% chủng kháng thuốc không mang đột biến ứng viên nào.
- Mười ba đột biến cụ thể ở mmpR5 có liên quan có ý nghĩa với kháng thuốc; đây là nhóm cần hành động theo.
- Với bedaquiline, kiểu gen và kiểu hình phải được kết hợp. Kiểu gen sạch không phải là bằng chứng yên tâm.

## Tự kiểm tra

```quiz
[
 {"q": "Phần lớn kháng bedaquiline trên lâm sàng phát sinh ở đâu?", "options": ["Ở atpE, gen mã hóa đích tác động", "Ở Rv0678, gen mã hóa protein ức chế mà khi mất chức năng sẽ bật bơm đẩy thuốc", "Ở rpoB", "Ở pncA"], "answer": 1, "explain": "Đột biến ở gen đích atpE hiếm gặp ở chủng lâm sàng; cơ chế điều hòa bơm đẩy chiếm ưu thế."},
 {"q": "Đột biến Rv0678 còn làm giảm hiệu lực của thuốc nào?", "options": ["Linezolid", "Clofazimine", "Levofloxacin", "Pyrazinamide"], "answer": 1, "explain": "Bơm đẩy MmpS5-MmpL5 đưa cả bedaquiline và clofazimine ra ngoài."},
 {"q": "Một người bệnh thất bại với phác đồ có bedaquiline và giải trình tự không tìm thấy đột biến ở gen ứng viên nào. Điều này có nghĩa gì?", "options": ["Đã loại trừ kháng bedaquiline", "Vẫn có thể kháng thuốc: 29,5% chủng kháng thuốc trên kiểu hình không mang đột biến ứng viên nào", "Việc giải trình tự đã thất bại", "Người bệnh không tuân thủ điều trị"], "answer": 1, "explain": "Đây là lý do xét nghiệm kiểu hình vẫn cần thiết với bedaquiline, theo cách không cần thiết với rifampicin."},
 {"q": "Coi mọi đột biến ứng viên là kháng thuốc cho giá trị dự báo dương tính khoảng 14%. Điều gì rút ra từ đó?", "options": ["Không nên giải trình tự", "Phần lớn đột biến tìm thấy không liên quan đến kháng thuốc, nên phải đối chiếu đột biến cụ thể với danh mục", "Xét nghiệm bị lỗi", "Mọi đột biến đều phải dẫn đến đổi phác đồ"], "answer": 1, "explain": "Mười ba đột biến cụ thể ở mmpR5 có liên quan có ý nghĩa với kháng thuốc. Các đột biến còn lại thì không."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "atpE", "back": "Gen mã hóa tiểu đơn vị c của ATP synthase, đích tác động của bedaquiline. Đột biến ở gen này gây kháng thuốc nhưng hiếm gặp ở chủng lâm sàng."},
 {"front": "Rv0678 (mmpR5)", "back": "Protein ức chế phiên mã của bơm đẩy MmpS5-MmpL5. Mất chức năng gen này làm bơm được bật lên và là con đường kháng bedaquiline phổ biến nhất."},
 {"front": "MmpS5-MmpL5", "back": "Bơm đẩy đưa cả bedaquiline và clofazimine ra khỏi tế bào, nên đột biến Rv0678 làm giảm hiệu lực của cả hai thuốc."},
 {"front": "Giá trị dự báo dương tính", "back": "Tỷ lệ kết quả dương tính là đúng. Với cách coi mọi đột biến là kháng bedaquiline, giá trị này chỉ khoảng 14%, nên phần lớn đột biến tìm thấy không đồng nghĩa với kháng thuốc."},
 {"front": "Gen ứng viên", "back": "Gen đã biết liên quan đến kháng thuốc nên được giải trình tự. Với bedaquiline đó là mmpR5, atpE, atpB và pepQ, và cả bốn gen này bỏ sót gần một phần ba trường hợp kháng thuốc."}
]
```

## Đọc thêm

- Sakhi H và cộng sự. Global mapping of bedaquiline-resistant Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 42104268](https://pubmed.ncbi.nlm.nih.gov/42104268/) · [DOI](https://doi.org/10.1186/s12879-026-13171-3)
- Nimmo C và cộng sự. Opportunities and limitations of genomics for diagnosing bedaquiline-resistant tuberculosis: a systematic review and individual isolate meta-analysis. *Lancet Microbe* 2024. [PMID 38215766](https://pubmed.ncbi.nlm.nih.gov/38215766/) · [DOI](https://doi.org/10.1016/S2666-5247(23)00317-8)
- Islam MM và cộng sự. Molecular mechanisms of resistance and treatment efficacy of clofazimine and bedaquiline against Mycobacterium tuberculosis. *Front Med (Lausanne)* 2023. [PMID 38274444](https://pubmed.ncbi.nlm.nih.gov/38274444/) · [DOI](https://doi.org/10.3389/fmed.2023.1304857)
