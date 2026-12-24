# Lịch sử ngắn từ Koch đến BPaLM

> Mỗi công cụ chống lao hiện nay đều ra đời để khắc phục thất bại của công cụ trước đó.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Nhân viên mới thường xem điều trị bệnh lao là một bộ quy định cố định: bốn thuốc, sáu tháng, xét nghiệm đờm. Nếu không nắm được lịch sử, người đọc khó hiểu cơ sở của các quy định này, lý do một số quy định đang thay đổi nhanh và vì sao tình trạng kháng thuốc luôn xuất hiện sau mỗi thuốc mới. Tìm hiểu lịch sử là cách nhanh nhất để hiểu các hướng dẫn hiện hành.

## Khái niệm

```order
{"prompt": "Sắp xếp các mốc sau theo thời gian.", "items": ["Koch xác định trực khuẩn lao (1882)", "Lần đầu sử dụng vắc-xin BCG (1921)", "Streptomycin được thử trong thử nghiệm ngẫu nhiên có đối chứng đầu tiên (1948)", "Isoniazid được đưa vào sử dụng (1952)", "Điều trị ngắn hạn dựa trên rifampicin được chứng minh qua thử nghiệm (thập niên 1970)", "WHO tuyên bố lao là tình trạng khẩn cấp toàn cầu (1993)", "WHO khuyến cáo Xpert MTB/RIF (2010)", "WHO khuyến cáo phác đồ BPaLM 6 tháng cho lao đa kháng (MDR-TB) (2022)"], "explain": "Quy luật cần chú ý: mỗi thuốc mới khi dùng đơn độc đều dẫn đến kháng thuốc. Từ đó hình thành nguyên tắc điều trị phối hợp."}
```

| Thời kỳ | Thay đổi chính | Điều rút ra hôm nay |
| --- | --- | --- |
| Trước thập niên 1940 | Viện điều dưỡng, nghỉ ngơi, liệu pháp xẹp phổi | Cách ly và dinh dưỡng có ích, nhưng khoảng một nửa số người mắc lao hoạt động vẫn tử vong |
| 1944 đến 1952 | Streptomycin, PAS, isoniazid | Dùng thuốc đơn độc chọn lọc chủng kháng thuốc trong vài tháng. Phối hợp thuốc ngăn được hiện tượng này |
| 1960 đến 1980 | Rifampicin và pyrazinamide cho phép điều trị 6 tháng | Rifampicin là thuốc nền tảng. Khi vi khuẩn kháng rifampicin, toàn bộ hướng điều trị thay đổi |
| Thập niên 1990 | Chiến lược DOTS, đại dịch HIV, các ổ dịch lao đa kháng | Kết quả điều trị do chương trình chống lao quyết định, không chỉ do thuốc |
| Thập niên 2010 | Xpert, bedaquiline, delamanid | Chẩn đoán phân tử nhanh và các thuốc lao mới đầu tiên sau 40 năm |
| Thập niên 2020 | BPaLM, phác đồ 4 tháng, BDLLfxC (2025), kháng sinh đồ kiểu gen | Thời gian điều trị lao kháng thuốc giảm từ khoảng 2 năm xuống còn 6 tháng |

Ngày **24/3/1882**, Robert Koch công bố phát hiện trực khuẩn lao. Ngày này được kỷ niệm hằng năm là Ngày Thế giới phòng chống lao.

```media
{"items": [{"kind": "image", "src": "media/drug-timeline.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8154215/", "title": "Các mốc phát hiện thuốc lao (phía trên) và các mốc xuất hiện kháng thuốc (phía dưới)", "note": "Phần lớn thuốc lao ra đời trong giai đoạn từ thập niên 1940 đến đầu thập niên 1960, sau đó là một khoảng trống kéo dài nhiều thập niên. Năm ghi trong hình là năm công bố hoặc năm phê duyệt, nên có thể khác vài năm so với thời điểm thuốc được dùng rộng rãi.", "credit": "Singh V et al., Acc Chem Res 2021;54:2361-2376, Figure 1. CC BY 4.0.", "w": 697, "h": 220}]}
```

### Vì sao phác đồ điều trị vẫn chưa ngắn lại được bao nhiêu

Một bài tổng quan năm 2026 về quá trình phát triển điều trị lao mô tả lịch sử này như một nghịch lý. Hóa trị liệu lao từng là thành tựu lớn của y học hiện đại. Tuy nhiên, **phác đồ hàng một hiện nay về cơ bản không khác phác đồ được đưa vào sử dụng cách đây hơn năm mươi năm**, và vẫn cần tối thiểu sáu tháng điều trị phối hợp nhiều thuốc để đạt khỏi bệnh bền vững. Các thuốc mới có hiệu lực trên lao kháng thuốc đang xuất hiện, nhưng **việc đưa chúng vào những phác đồ ngắn hơn và hiệu quả hơn vẫn rất khó khăn**.

Lập luận trung tâm của bài tổng quan giải thích nguyên nhân. Hóa trị liệu phối hợp được xây dựng theo kinh nghiệm, với hai mục tiêu: ngăn thất bại điều trị do kháng thuốc và giữ độc tính ở mức chấp nhận được. Quá trình theo đuổi hai mục tiêu đó đã phát hiện ra một điều mà những người xây dựng phác đồ ban đầu không nhắm tới. **Yếu tố quyết định thời gian điều trị không phải chỉ là hiệu lực diệt khuẩn.** Các đặc tính khác của thuốc cũng quan trọng: thuốc phân bố vào tổn thương như thế nào, sinh lý của tổn thương tác động lên thuốc ra sao, và các quần thể vi khuẩn tại đó đang nhân lên hay đang ở trạng thái tồn lưu.

Điều này đặt lại một câu hỏi xuyên suốt kho tài liệu. Câu hỏi "vì sao phải sáu tháng?" không được trả lời bằng khả năng diệt khuẩn của thuốc trong ống nghiệm, mà bằng việc thuốc đi tới đâu, vi khuẩn đang ở trạng thái nào khi thuốc tới, và quần thể nào còn sống sót.

Điều này cũng giải thích vì sao một thuốc mới có hoạt tính rất tốt trong phòng thí nghiệm không tự động rút ngắn được thời gian điều trị, và vì sao chỉ có thử nghiệm trên cả phác đồ, chứ không phải thử nghiệm từng thuốc riêng lẻ, mới trả lời được câu hỏi đó.

*Nguồn: Waller NJE, Rhee KY. From Empirical Discovery to Targeted Therapy: The Evolution of Tuberculosis Treatment. Cold Spring Harb Perspect Med 2026. [PMID 42045064](https://pubmed.ncbi.nlm.nih.gov/42045064/)*

### Thời kỳ điều trị ngoại khoa và lý do cần nhớ giai đoạn này

Từ khi Koch phát hiện vi khuẩn năm 1882 đến khi có streptomycin năm 1944, không có thuốc nào điều trị được bệnh lao, và điều trị lao chủ yếu bằng biện pháp cơ học ([Mousavi-Sagharchi 2025](https://doi.org/10.1016/j.jiph.2024.102649)).

- **Viện điều dưỡng.** Hermann Brehmer, bản thân mắc lao, đề xuất mô hình viện điều dưỡng dựa trên nghỉ ngơi, độ cao và vận động tăng dần từ năm 1854, trước khi vi khuẩn được phát hiện.
- **Liệu pháp làm xẹp phổi.** Carlo Forlanini đề xuất gây tràn khí màng phổi nhân tạo năm 1882, cùng năm Koch phát hiện trực khuẩn: chủ động làm xẹp phổi bệnh để đóng các hang lao. Phẫu thuật tạo hình lồng ngực ra đời năm 1885, phẫu thuật bóc tách đỉnh phổi năm 1891, phẫu thuật tạo hình lồng ngực cạnh cột sống năm 1912. Các kỹ thuật chèn ép khoang màng phổi và mở hang lao cũng dựa trên cùng nguyên lý.
- **Vì sao làm xẹp phổi có cơ sở.** Hang lao giàu oxy và là nơi vi khuẩn nhân lên nhanh. Đóng hang là loại bỏ môi trường đó. Lập luận này hợp lý ngay cả khi chưa có thuốc, nhưng cái giá phải trả là một phẫu thuật xâm lấn, bệnh phổi hạn chế suốt đời và tỷ lệ tử vong của chính thủ thuật.

Hai điểm còn giá trị đến nay. Thứ nhất, những người bệnh được điều trị trong giai đoạn này là lý do bệnh phổi sau lao được mô tả từ rất lâu trước khi có tên gọi chính thức. Thứ hai, lập luận rằng hang lao là nơi trú ẩn thuận lợi cho vi khuẩn chính là lập luận đang được dùng khi bàn về khả năng thấm của thuốc vào thành hang.

### Giai đoạn sau BPaLM đang được chuẩn bị như thế nào

Lịch sử này chưa dừng lại ở BPaLM. Một tổng quan năm 2026 điểm lại các thuốc chống lao đang được phát triển trong giai đoạn 2020 đến 2025 ([Pan 2026](https://doi.org/10.1186/s43556-026-00610-5)). Nhiều thuốc trong số đó là thế hệ sau của chính những thuốc đang dùng. TBAJ-876 là diarylquinoline thế hệ mới, cùng nhóm với bedaquiline, có hoạt tính mạnh hơn trên mycobacteria và có thể an toàn hơn; thử nghiệm giai đoạn I trên người khỏe mạnh cho thấy đặc tính dược động học thuận lợi. Sudapyridine cũng là dẫn xuất của bedaquiline, tác động lên ATP synthase và đã vào giai đoạn thử nghiệm muộn. TBI-166 là chất tương tự cấu trúc của clofazimine, được thiết kế để giữ hoạt tính nhưng giảm tác dụng phụ đổi màu da.

Một nhóm khác nhắm vào đích mới. Các thuốc ức chế enzyme DprE1 như BTZ043, PBTZ169, TBA-7371 và OPC-167832 có hoạt tính tốt trên cả chủng nhạy cảm và chủng đa kháng; BTZ043 đang ở thử nghiệm giai đoạn II. Ganfeborole, thuộc nhóm benzoxaborole, ức chế enzyme leucyl-tRNA synthetase của vi khuẩn lao và cho hoạt tính diệt khuẩn sớm rõ rệt trong thử nghiệm giai đoạn IIa trên người bệnh lao nhạy cảm rifampicin chưa điều trị.

Tổng quan cũng nêu rõ các rào cản làm chậm quá trình này: đầu tư của ngành công nghiệp còn hạn chế, bào chế phức tạp và tốn kém, và tuyển người bệnh vào thử nghiệm khó khăn. Thử nghiệm giai đoạn 2a của PBTZ169 đã phải dừng vì tuyển bệnh quá chậm. Như vậy, khoảng trống bốn mươi năm giữa rifampicin và bedaquiline không chỉ do thiếu hiểu biết khoa học.

## Trong thực tế

- Quy tắc "không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại" có từ thời streptomycin.
- Thử nghiệm streptomycin năm 1948 của Hội đồng Nghiên cứu Y khoa Anh thường được coi là thử nghiệm ngẫu nhiên có đối chứng hiện đại đầu tiên. Nghiên cứu về bệnh lao đến nay vẫn định hình cách thiết kế và tiến hành thử nghiệm lâm sàng.
- Các phác đồ rút ngắn hiện nay dựa trên hàng chục năm thử nghiệm lâm sàng, phần lớn theo thiết kế không thua kém (Giai đoạn 12).

## Ý chính

- Đơn trị liệu gây kháng thuốc. Phối hợp thuốc là nguyên tắc cốt lõi của điều trị bệnh lao.
- Rifampicin làm cho phác đồ 6 tháng trở thành hiện thực. Tình trạng kháng rifampicin quyết định hướng xử trí lao kháng thuốc.
- Hoạt động của chương trình chống lao, gồm phát hiện ca bệnh, hỗ trợ tuân thủ điều trị và cung ứng thuốc, quan trọng ngang với bản thân thuốc.
- Trong 15 năm qua, chẩn đoán và điều trị lao kháng thuốc thay đổi nhiều hơn 40 năm trước đó.
- Thế hệ thuốc tiếp theo đang ở thử nghiệm lâm sàng, gồm dẫn xuất của bedaquiline và clofazimine cùng các thuốc nhắm đích mới như DprE1 và leucyl-tRNA synthetase.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao điều trị chỉ bằng streptomycin thường thất bại sau khi cải thiện ban đầu?", "a": "Trong quần thể vi khuẩn lớn luôn có sẵn những đột biến kháng thuốc phát sinh ngẫu nhiên. Streptomycin dùng đơn độc chọn lọc các chủng này, và sau vài tháng chúng thay thế vi khuẩn nhạy cảm."},
 {"q": "Điều gì giúp điều trị 6 tháng trở thành hiện thực?", "a": "Việc bổ sung rifampicin và pyrazinamide vào phác đồ có isoniazid. Hai thuốc này diệt được vi khuẩn nhân lên chậm và vi khuẩn ở trạng thái bán ngủ."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Đơn trị liệu | Dùng trong thời gian ngắn thì không sao | Điều trị chỉ bằng một thuốc có hiệu lực. Cách điều trị này chọn lọc các chủng vi khuẩn mang đột biến kháng thuốc |
| DOTS | Việc giám sát người bệnh uống thuốc | Chiến lược 5 thành phần của WHO từ thập niên 1990 (cam kết, chẩn đoán, thuốc, điều trị có giám sát, theo dõi) |
| Điều trị ngắn hạn | Bất kỳ phác đồ nào có thời gian ngắn | Phác đồ 6 tháng dựa trên rifampicin cho lao nhạy cảm, nay có thêm lựa chọn 4 tháng |

## Đọc thêm

- Daniel TM. The history of tuberculosis. *Respir Med* 2006. [PMID 16949809](https://pubmed.ncbi.nlm.nih.gov/16949809/) · [DOI](https://doi.org/10.1016/j.rmed.2006.08.006)
- Medical Research Council. Streptomycin treatment of pulmonary tuberculosis. *BMJ* 1948. [PMID 18890300](https://pubmed.ncbi.nlm.nih.gov/18890300/)
- Pan Z và cộng sự. Recent advances in antituberculosis drugs and therapeutics: from mechanistic breakthroughs to clinical translation. *Mol Biomed* 2026. [PMID 42859361](https://pubmed.ncbi.nlm.nih.gov/42859361/) · [DOI](https://doi.org/10.1186/s43556-026-00610-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13653915/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Waller NJE, Rhee KY. From Empirical Discovery to Targeted Therapy: The Evolution of Tuberculosis Treatment. *Cold Spring Harb Perspect Med* 2026. [PMID 42045064](https://pubmed.ncbi.nlm.nih.gov/42045064/) · [DOI](https://doi.org/10.1101/cshperspect.a041821) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13224853/)
- Mousavi-Sagharchi SMA và cộng sự. Historical examination of tuberculosis; from ancient affliction to modern challenges. *J Infect Public Health* 2025. [PMID 39826381](https://pubmed.ncbi.nlm.nih.gov/39826381/) · [DOI](https://doi.org/10.1016/j.jiph.2024.102649)
