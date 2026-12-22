# Ngủ đông và quần thể dai dẳng

> Không chết, không phân chia, và không hiện ra trên đĩa nuôi cấy của bạn.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Kiến thức
**Bài cần học trước:** 02-07
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một người bệnh hoàn thành sáu tháng điều trị có giám sát đầy đủ, nuôi cấy âm tính từ tháng thứ hai. Hai năm sau bệnh tái phát, và giải trình tự cho thấy vẫn là chủng cũ. Không ai làm sai. Một thứ gì đó đã sống sót. Suốt thời gian ấy nó làm gì?

## Khái niệm

"Dormancy (ngủ đông)" là một chữ dùng cho nhiều trạng thái khác nhau, và sự khác biệt đó rất quan trọng.

| Trạng thái | Nghĩa là gì | Phát hiện bằng cách nào |
| --- | --- | --- |
| Đang nhân lên tích cực | Phân chia, hoạt động chuyển hóa cao | Mọc trên nuôi cấy, bị isoniazid diệt |
| Nhân lên chậm | Thỉnh thoảng mới phân chia | Mọc trên nuôi cấy, cần phơi nhiễm thuốc lâu hơn |
| Không nhân lên nhưng còn hoạt động chuyển hóa | Không phân chia, vẫn tạo RNA và ATP | Có thể cần yếu tố hồi sinh; dung nạp nhiều thuốc |
| Ngủ sâu hoặc không nuôi cấy được | Im lìm sâu | Hoàn toàn không thấy trên nuôi cấy thường quy |

**Mô hình Wayne** là hệ thống kinh điển trong phòng thí nghiệm. Giảm oxy từ từ trong môi trường khuấy nhẹ đưa trực khuẩn qua hai giai đoạn tồn tại không nhân lên khác nhau rõ rệt: giai đoạn vi hiếu khí, độ đục tăng mà không có đơn vị tạo khuẩn lạc mới, và giai đoạn kỵ khí dưới khoảng 0,06% oxy hòa tan, nơi cả điều đó cũng dừng lại. Mức nhạy cảm với thuốc khác nhau giữa hai giai đoạn, và đó chính là điểm mấu chốt: cùng một vi khuẩn trở thành một đích thuốc khác tùy theo nó đang làm gì.

**Regulon DosR.** Nitric oxide ở nồng độ thấp không độc cùng với oxy hạn chế sẽ bật một regulon gồm 48 gene và tắt hô hấp hiếu khí cùng sự tăng trưởng một cách có thể đảo ngược. Oxy và nitric oxide cạnh tranh nhau tại thứ nhiều khả năng là một oxidase tận cùng chứa heme, cảm nhận cả hai và truyền tín hiệu tới regulon. Đây là một mối nối sinh lý trực tiếp giữa đáp ứng miễn dịch và trạng thái im lìm của vi khuẩn: chính nitric oxide của đại thực bào góp phần ru vi khuẩn ngủ thay vì diệt nó.

**Tính không đồng nhất, không phải một công tắc.** Soi kính time-lapse từng tế bào cho thấy tốc độ nhân lên và hoạt động ribosome khác nhau giữa các trực khuẩn ngay cả khi nuôi cấy bình thường, và stress khuếch đại điều đó. Trong phổi chuột nhiễm mạn tính có một quần thể con **không mọc nhưng vẫn hoạt động chuyển hóa**. Quần thể con đó không có ở chuột thiếu interferon-gamma và trở nên nổi bật sau khi điều trị isoniazid, chỉ thẳng vào hiện tượng tái phát sau điều trị.

**Vô hình với nuôi cấy.** Trong đờm của người bệnh chưa điều trị, 80 đến 99,99% số trực khuẩn có thể mọc được **chỉ** phát hiện được khi thêm resuscitation-promoting factor (yếu tố thúc đẩy hồi sinh). Những tế bào này vô hình với phép đếm khuẩn lạc thường quy, và tỷ lệ của chúng tăng lên trong quá trình hóa trị liệu.

```order
{"prompt": "Sắp xếp theo thứ tự từ quần thể dễ diệt nhất đến khó diệt nhất bằng isoniazid.", "items": ["Trực khuẩn đang nhân lên tích cực", "Trực khuẩn nhân lên chậm", "Trực khuẩn không nhân lên nhưng còn hoạt động chuyển hóa", "Trực khuẩn im lìm sâu, phụ thuộc yếu tố hồi sinh"]}
```

## Trong thực tế

- **Nuôi cấy âm tính không có nghĩa là hết vi khuẩn.** Nuôi cấy âm ở tháng thứ hai là chỉ dấu tiên lượng tốt, không phải bằng chứng đã tiệt khuẩn.
- **Dung nạp thuốc không phải kháng thuốc.** Quần thể dung nạp không mang đột biến kháng thuốc; nó sống sót nhờ trạng thái sinh lý. Giải trình tự sẽ không thấy được.
- **Vì sao phác đồ dùng nhiều thuốc.** Rifampicin và pyrazinamide vẫn tác dụng lên quần thể nhân lên chậm và quần thể ở môi trường acid mà isoniazid không với tới.
- **Vì sao bedaquiline quan trọng.** Nhắm vào ATP synthase là đánh trúng những trực khuẩn vẫn cần năng lượng nhưng không phân chia.

```reveal
[
 {"q": "Một người bệnh tái phát với chủng giống hệt về di truyền. Đây có phải kháng thuốc không?", "a": "Không hẳn. Tái phát với chủng nhạy cảm giống hệt thường phản ánh sự tồn tại dai dẳng của một quần thể con dung nạp thuốc, không phải kháng thuốc. Vẫn nên làm kháng sinh đồ, nhưng đừng mặc định là người bệnh không tuân thủ."},
 {"q": "Vì sao đếm khuẩn lạc trong đờm có thể ước tính thấp tải lượng vi khuẩn?", "a": "Vì một phần lớn trực khuẩn còn sống cần yếu tố thúc đẩy hồi sinh mới mọc được và không tạo khuẩn lạc trên môi trường thường quy."}
]
```

## Ý chính

- Ngủ đông bao gồm nhiều trạng thái, từ nhân lên chậm đến im lìm không nuôi cấy được.
- Mô hình Wayne cho thấy hai giai đoạn không nhân lên khác biệt, với mức nhạy cảm thuốc khác nhau.
- Nitric oxide và thiếu oxy cùng nhau cảm ứng regulon DosR và dừng tăng trưởng một cách đảo ngược được.
- Phần lớn quần thể còn sống trong đờm vô hình với nuôi cấy thường quy và chỉ mọc khi có yếu tố hồi sinh.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| Dormancy (ngủ đông) | Vi khuẩn đã chết | Một nhóm trạng thái không nhân lên, một số vẫn hoạt động chuyển hóa |
| Tolerance (dung nạp) | Kháng thuốc | Sống sót nhờ trạng thái sinh lý, không có đột biến kháng thuốc |
| Rpf | Một loại môi trường nuôi cấy | Resuscitation-promoting factor, protein tiết ra giúp trực khuẩn im lìm mọc trở lại |

## Đọc thêm

- Wayne LG, Hayes LG. An in vitro model for sequential study of shiftdown of Mycobacterium tuberculosis through two stages of nonreplicating persistence. *Infect Immun* 1996. [PMID 8675308](https://pubmed.ncbi.nlm.nih.gov/8675308/) · [DOI](https://doi.org/10.1128/iai.64.6.2062-2069.1996)
- Voskuil MI và cộng sự. Inhibition of respiration by nitric oxide induces a Mycobacterium tuberculosis dormancy program. *J Exp Med* 2003. [PMID 12953092](https://pubmed.ncbi.nlm.nih.gov/12953092/) · [DOI](https://doi.org/10.1084/jem.20030205)
- Manina G, Dhar N, McKinney JD. Stress and host immunity amplify Mycobacterium tuberculosis phenotypic heterogeneity and induce nongrowing metabolically active forms. *Cell Host Microbe* 2015. [PMID 25543231](https://pubmed.ncbi.nlm.nih.gov/25543231/) · [DOI](https://doi.org/10.1016/j.chom.2014.11.016)
- Mukamolova GV và cộng sự. Resuscitation-promoting factors reveal an occult population of tubercle bacilli in sputum. *Am J Respir Crit Care Med* 2010. [PMID 19875686](https://pubmed.ncbi.nlm.nih.gov/19875686/) · [DOI](https://doi.org/10.1164/rccm.200905-0661OC)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Datta D và cộng sự. Actionable mechanisms of drug tolerance and resistance in Mycobacterium tuberculosis. *FEBS J* 2024. [PMID 38676952](https://pubmed.ncbi.nlm.nih.gov/38676952/) · [DOI](https://doi.org/10.1111/febs.17142)
- Garcia LS và cộng sự. Biofilm Associated Persistence and Drug Tolerance in Mycobacteria Within Host Microenvironments. *APMIS* 2026. [PMID 41806111](https://pubmed.ncbi.nlm.nih.gov/41806111/) · [DOI](https://doi.org/10.1111/apm.70166) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12974664/)
- Zhang L và cộng sự. From Bacterial Persistence to Granuloma Failure: Mechanisms of LTBI Reactivation as a Framework for Tuberculosis Prevention and Treatment. *Antibiotics (Basel)* 2026. [PMID 43090087](https://pubmed.ncbi.nlm.nih.gov/43090087/) · [DOI](https://doi.org/10.3390/antibiotics15111048) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13799164/)
