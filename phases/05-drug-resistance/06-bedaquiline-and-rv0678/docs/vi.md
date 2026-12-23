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

```media
{"items": [{"kind": "image", "src": "media/rv0678-variant-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11072239/", "title": "Các thay thế acid amin liên quan đến kháng bedaquiline trên protein MmpR5, do gen Rv0678 mã hóa", "note": "Các vị trí màu tím nằm rải trên nhiều đoạn của protein, phần lớn ở vùng gắn ADN. Không có một điểm nóng duy nhất như ở rpoB, nên khó xây dựng xét nghiệm nhanh dựa trên vài đột biến.", "credit": "Nimmo C et al., Lancet Microbe 2024;5:e164-e172, Figure 3. CC BY 4.0.", "w": 1400, "h": 704}]}
```

### Kháng thuốc phân bố không đồng đều

Tổng quan toàn cầu ghi nhận khác biệt rõ theo vùng: cao nhất ở khu vực Đông Địa Trung Hải và thấp nhất ở khu vực Tây Thái Bình Dương; xét theo châu lục thì cao nhất ở châu Phi và thấp nhất ở châu Mỹ ([Sakhi 2026](https://doi.org/10.1186/s12879-026-13171-3)). Trong các nước được phân tích, tỷ lệ báo cáo cao hơn ở Iran, Moldova và Armenia, thấp hơn ở Ý và Philippines, dù cỡ mẫu giữa các nước chênh lệch nhiều.

### Thuốc gắn vào ATP synthase như thế nào

Cấu trúc ATP synthase của *M. smegmatis* cho thấy bedaquiline gắn chặt vào các túi nằm ở **mặt tiếp giáp giữa tiểu đơn vị a và c**, và làm enzyme thay đổi hình dạng đáng kể ([Guo 2021](https://doi.org/10.1038/s41586-020-3004-3)). Vị trí gắn này phù hợp với việc đột biến gây kháng ở mức đích tập trung tại *atpE*, gen mã hóa tiểu đơn vị c.

### Vi khuẩn chống đỡ bằng cách đổi đường hô hấp

Bedaquiline không diệt vi khuẩn ngay. Khi ATP synthase bị ức chế, vi khuẩn tăng hô hấp và chuyển qua lại giữa hai enzyme oxidase cuối chuỗi để giữ mức ATP. Sự linh hoạt này lại tạo cơ hội phối hợp thuốc: khi chuỗi vận chuyển điện tử hoạt động mạnh hơn, clofazimine tạo ra nhiều gốc oxy hoạt động hơn và diệt vi khuẩn nhanh hơn, cả trong ống nghiệm lẫn trong đại thực bào ([Lamprecht 2016](https://doi.org/10.1038/ncomms12393)).

Sau khi tiếp xúc với bedaquiline, vi khuẩn còn kích thích tổng hợp ATP và hoạt hóa hai yếu tố phiên mã Rv0324 và Rv0880, góp phần vào dung nạp thuốc ([Goossens 2020](https://doi.org/10.1128/cmr.00141-20)).

```media
{"items": [{"kind": "image", "src": "media/electron-transport-drug-targets.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12069392/", "title": "Chuỗi vận chuyển điện tử của vi khuẩn lao và vị trí tác động của thuốc", "note": "Hai enzyme cuối chuỗi là cytochrome bcc/aa₃ và cytochrome bd; vi khuẩn chuyển qua lại giữa hai nhánh này khi bedaquiline ức chế ATP synthase ở bên phải. Clofazimine tác động ở đầu chuỗi, tại NDH-2.", "credit": "Kufa M et al., Acta Pharm Sin B 2025;15:1311-1332, Figure 10. CC BY 4.0.", "w": 790, "h": 399}]}
```

### Bên trong bơm đẩy MmpS5-MmpL5

Bơm này được tạo thành từ **ba phân tử MmpL5** xếp thành vòng, xen kẽ với MmpS5, và có một cuống dài khoảng 130 Å vươn ra ngoài màng ([Xiong 2025](https://doi.org/10.1038/s41467-025-60365-5)). Chức năng vốn có của bơm là đưa siderophore, chất thu nhận sắt, ra ngoài tế bào. Hiểu cấu trúc này mở đường cho việc tìm chất ức chế bơm.

### Khi một đột biến xóa tác dụng của đột biến khác

Mất Rv0678 chỉ gây kháng thuốc nếu bơm còn hoạt động. Nếu chủng vi khuẩn đồng thời mất chức năng *mmpL5* hoặc *mmpS5*, đột biến Rv0678 có thể **không còn ý nghĩa**, và chủng này thậm chí có thể nhạy hơn bình thường. Phân tích hơn 31.000 hệ gen nêu khả năng này, dù chưa đo trực tiếp nồng độ ức chế tối thiểu ở các chủng mang cả hai đột biến ([Vargas 2021](https://doi.org/10.1128/aac.01164-21)).

Phát hiện này đáng chú ý với Việt Nam. Trong bộ dữ liệu trên, hơn một nửa số chủng thuộc phân dòng 1.1.1.1 mang đột biến làm mất chức năng *mmpL5* ([Vargas 2021](https://doi.org/10.1128/aac.01164-21)), và một nghiên cứu trong nước xác định phân dòng 1.1.1.1 là phân dòng lưu hành đặc hữu tại Việt Nam ([Nguyen 2025](https://doi.org/10.1111/tmi.14104)). Khi đọc một đột biến Rv0678, cần xem luôn *mmpL5* và *mmpS5*.

### Kháng bedaquiline thường là dịch chuyển vừa phải

Tại Nam Phi, trung vị nồng độ ức chế tối thiểu là 0,25 mg/L ở chủng có protein MmpR5 bị gián đoạn, so với 0,06 mg/L ở chủng hoang dại, và hai phân bố chồng lên nhau. Protein bị cắt cụt gặp ở 66% chủng kháng bedaquiline ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)). Các tác giả đề nghị báo cáo giá trị nồng độ ức chế tối thiểu thay vì chỉ ghi "nhạy" hoặc "kháng".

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
- Đột biến Rv0678 cần được đọc cùng *mmpL5* và *mmpS5*: khi bơm đã hỏng, đột biến này có thể không gây kháng thuốc.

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
- Guo H và cộng sự. Structure of mycobacterial ATP synthase bound to the tuberculosis drug bedaquiline. *Nature* 2021. [PMID 33299175](https://pubmed.ncbi.nlm.nih.gov/33299175/) · [DOI](https://doi.org/10.1038/s41586-020-3004-3) (mới đọc phần tóm tắt)
- Lamprecht DA và cộng sự. Turning the respiratory flexibility of Mycobacterium tuberculosis against itself. *Nat Commun* 2016. [PMID 27506290](https://pubmed.ncbi.nlm.nih.gov/27506290/) · [DOI](https://doi.org/10.1038/ncomms12393)
- Goossens SN và cộng sự. Mechanisms of Drug-Induced Tolerance in Mycobacterium tuberculosis. *Clin Microbiol Rev* 2020. [PMID 33055230](https://pubmed.ncbi.nlm.nih.gov/33055230/) · [DOI](https://doi.org/10.1128/cmr.00141-20)
- Xiong Z và cộng sự. Structure and assembly of the MmpL5/MmpS5 efflux transporter from Mycobacterium tuberculosis. *Nat Commun* 2025. [PMID 40442140](https://pubmed.ncbi.nlm.nih.gov/40442140/) · [DOI](https://doi.org/10.1038/s41467-025-60365-5)
- Vargas R và cộng sự. Role of Epistasis in Amikacin, Kanamycin, Bedaquiline, and Clofazimine Resistance in Mycobacterium tuberculosis Complex. *Antimicrob Agents Chemother* 2021. [PMID 34460306](https://pubmed.ncbi.nlm.nih.gov/34460306/) · [DOI](https://doi.org/10.1128/aac.01164-21)
- Nguyen QH và cộng sự. Multi-drug resistance and compensatory mutations in Mycobacterium tuberculosis in Vietnam. *Trop Med Int Health* 2025. [PMID 40078052](https://pubmed.ncbi.nlm.nih.gov/40078052/) · [DOI](https://doi.org/10.1111/tmi.14104)
- Roberts LW và cộng sự. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3) (mới đọc phần tóm tắt)
