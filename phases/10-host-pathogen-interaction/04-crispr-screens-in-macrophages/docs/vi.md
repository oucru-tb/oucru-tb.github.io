# Sàng lọc CRISPR trên đại thực bào

> Sàng lọc chỉ tốt bằng phép chọn lọc của nó. Thư viện mới là phần dễ.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 10-03
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

TnSeq hỏi gen nào của vi khuẩn là quan trọng. Câu hỏi đối xứng là gen nào của **ký chủ** quan trọng, và cho tới gần đây vẫn chưa có công cụ tương đương. Bạn có thể knockout một gen ở chuột rồi chờ một năm, hoặc kiểm chứng từng ứng viên một trên tế bào.

Sàng lọc CRISPR làm với hệ gen ký chủ đúng điều TnSeq làm với hệ gen vi khuẩn.

## Khái niệm

### Một sàng lọc gộp hoạt động thế nào

Một thư viện RNA dẫn đường (guide RNA), thường vài guide cho mỗi gen trên toàn hệ gen, được đưa vào đại thực bào có biểu hiện Cas9. Mỗi tế bào mất một gen. Cả quần thể được gây nhiễm, một phép chọn lọc được áp dụng, rồi guide trong các tế bào sống sót hoặc được sort sẽ được giải trình tự. Guide tăng lên hoặc giảm đi chỉ ra gen ký chủ giúp hoặc cản trở vi khuẩn.

Phần khó không phải thư viện. Phần khó là **phép chọn lọc**: bạn phải biến thứ sinh học bạn quan tâm thành một thứ tách được tế bào về mặt vật lý.

| Phép chọn lọc | Tìm ra cái gì |
| --- | --- |
| Tế bào sống sót sau nhiễm | Gene ký chủ điều khiển chết tế bào do nhiễm trùng |
| Sort theo vi khuẩn mang chỉ thị huỳnh quang | Gene ảnh hưởng tải lượng vi khuẩn trên mỗi tế bào |
| Sort theo chỉ thị tổn thương phagosome, như tập trung galectin | Gene duy trì hoặc sửa chữa toàn vẹn màng |
| Sort theo chỉ thị stress của vi khuẩn | Gene áp đặt một loại stress nhất định lên Mtb |

```media
{"items": [{"kind": "image", "src": "media/crispr-macrophage-screen.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11784855/", "title": "Một sàng lọc CRISPR trên toàn hệ gen ở đại thực bào nhiễm M. tuberculosis", "note": "Đọc từ trái sang phải: đưa thư viện ARN dẫn đường vào tế bào THP-1, biệt hóa thành đại thực bào, gây nhiễm, nhuộm chỉ thị rồi tách tế bào theo tín hiệu. Bước cuối là phép chọn lọc. Nhóm tế bào màu xanh được giải trình tự và so với nhóm màu cam.", "credit": "Jani C et al., Sci Adv 2025;11:eadr6166, Figure 2. CC BY-NC 4.0. Đã cắt, chỉ lấy phần A.", "w": 785, "h": 157}]}
```

### Hai kết quả đáng biết

**Toàn vẹn màng phagosome.** Jani và cộng sự dùng sàng lọc CRISPR toàn hệ gen để tìm yếu tố ký chủ cần cho sửa chữa màng phagosome bị Mtb làm tổn thương. **VPS18**, một thành phần của phức hợp vận chuyển HOPS và CORVET, nằm trong nhóm kết quả hàng đầu. VPS18 đồng định vị với Mtb ngay sau khi nhiễm; đại thực bào knockout VPS18 có nhiều tổn thương phagosome hơn mà không bị suy giảm tự thực (autophagy); Mtb mọc tốt hơn trong các tế bào đó; và đáng chú ý, **pyrazinamide kém hiệu quả hơn** ở những tế bào này. Một gen ký chủ làm thay đổi mức hiệu quả của thuốc hàng một là cây cầu trực tiếp từ sinh học tế bào sang điều trị.

**Một sàng lọc đọc trạng thái vi khuẩn chứ không đọc số lượng.** Kalam và cộng sự tạo ra chủng Mtb đa huỳnh quang báo hiệu trạng thái sống sót, nhân lên chủ động, và không nhân lên do stress, rồi chạy sàng lọc CRISPR toàn hệ gen tìm yếu tố ký chủ làm Mtb chuyển giữa các kiểu hình đó. Ưu tiên **MMGT1**, họ thấy đại thực bào thiếu MMGT1 đẩy Mtb sang trạng thái dai dẳng, tăng biểu hiện các gen chuyển hóa lipid và tích tụ **giọt lipid**. Chặn tổng hợp triacylglycerol làm giảm cả việc tạo giọt lẫn trạng thái dai dẳng, và một thụ thể bắt cặp protein G mồ côi, **GPR156**, là yếu tố thúc đẩy tích tụ giọt lipid trong tế bào knockout.

Hãy để ý lựa chọn thiết kế: sàng lọc chọn theo **kiểu hình** của vi khuẩn, không theo số lượng vi khuẩn. Đó là cách tìm ra những gen làm thay đổi việc vi khuẩn đang làm gì chứ không phải có bao nhiêu vi khuẩn, và nó nối thẳng với sinh học ngủ đông và dai dẳng ở bài 02-08.

```match
{"prompt": "Ghép phép chọn lọc với câu hỏi nó trả lời", "pairs": [["Sort theo tập trung galectin", "Gene ký chủ nào duy trì toàn vẹn màng phagosome"], ["Sort theo chỉ thị nhân lên trong Mtb", "Gene ký chủ nào đẩy Mtb sang trạng thái dai dẳng"], ["Chọn tế bào sống sót", "Gene ký chủ nào điều khiển chết tế bào do nhiễm trùng"], ["Sort theo tổng huỳnh quang của vi khuẩn", "Gene ký chủ nào làm đổi tải lượng vi khuẩn mỗi tế bào"]]}
```

### Khi phép chọn lọc là một cytokine, không phải sự sống chết

Ba ví dụ ở trên chọn tế bào theo tình trạng vi khuẩn. Một sàng lọc gần đây chọn theo **đáp ứng viêm của chính đại thực bào**, và cho thấy phép chọn lọc quyết định câu hỏi nào được trả lời ([Roberts và cộng sự 2026](https://doi.org/10.1016/j.isci.2026.118353)).

Nhóm nghiên cứu đưa thư viện knockout toàn hệ gen nhắm khoảng 20.000 gen vào đại thực bào chuột có biểu hiện Cas9, gây nhiễm Mtb, rồi 24 giờ sau nhuộm nội bào hai phân tử trung tâm của đáp ứng sớm: TNF và iNOS. Tế bào được sort thành hai nhóm, TNF dương iNOS âm và TNF dương iNOS dương, bất kể tế bào đó có nhiễm hay không.

Kết quả là 295 gen làm thay đổi tỷ lệ vào nhóm thứ nhất và 184 gen vào nhóm thứ hai. Trong danh sách có các thành phần đã biết của con đường thụ thể Toll-like, NOD2 và chính gen *Tnf*, nghĩa là phương pháp bắt được đúng thứ nó phải bắt được. Nhóm gen được làm giàu mạnh nhất lại bất ngờ: 19 gen mã hóa thành phần của phức hợp I trong chuỗi hô hấp ty thể, gợi ý rằng chức năng ty thể cần cho việc sản xuất đủ TNF khi nhiễm Mtb.

Phát hiện chính về cơ chế đi ngược trực giác quen thuộc. Tín hiệu interferon type 1 từ lâu được xem là bất lợi trong lao, nhưng ở giai đoạn sớm này, mất *Ifnar1* hoặc *Ifnar2* làm giảm sản xuất TNF, tức là tín hiệu interferon type 1 **làm tăng** đáp ứng kháng khuẩn sớm. Yếu tố phiên mã IRF2 làm điều ngược lại: nó kìm hãm các đáp ứng này.

Có hai điều cần rút ra về phương pháp.

Thứ nhất, **phép chọn lọc quyết định câu hỏi**. Sàng lọc theo sống sót trả lời câu hỏi về chết tế bào; sàng lọc theo cytokine trả lời câu hỏi về điều hòa viêm. Không sàng lọc nào trả lời thay cho sàng lọc kia.

Thứ hai, chính nhóm tác giả nêu một giới hạn mà người đọc dễ bỏ qua: hai nhóm sort không độc lập với nhau. Một gen kìm hãm iNOS mà không ảnh hưởng TNF sẽ làm tế bào giàu lên ở nhóm TNF dương iNOS dương, và vì thế nghèo đi ở nhóm TNF dương iNOS âm, dù nó không phải gen điều hòa TNF. Vì vậy phải đọc hai danh sách cùng nhau, và mỗi hit vẫn cần thẩm định riêng. So sánh với một sàng lọc trước đó trên tế bào đuôi gai kích thích bằng LPS cũng cho thấy phần lớn gen không trùng nhau, do khác loại tế bào và khác tác nhân kích thích.

## Trong thực tế

- **Sàng lọc chỉ tốt bằng phép chọn lọc của nó.** Phần lớn sàng lọc thất bại là do phép chọn lọc không tách dứt được kiểu hình.
- **Phải thẩm định riêng từng kết quả.** Một "hit" chỉ là sự tăng lên của guide. Bằng chứng là một knockout độc lập, lý tưởng là có bổ trợ gen (complementation).
- **Coi chừng gen thiết yếu.** Tế bào mất gen cần cho chính sự sống của nó sẽ rụng đi bất kể nhiễm trùng, tạo ra kết quả dương tính giả.
- **Là dòng tế bào, không phải người bệnh.** Sàng lọc thường làm trên đại thực bào bất tử hóa hoặc biệt hóa từ iPSC, hành vi khác tế bào người nguyên phát, chưa nói tới khác một tổn thương thật.
- **Hãy hỏi liệu hit đó có làm đổi tác dụng thuốc không.** Kết quả VPS18 cho thấy đây là câu hỏi đáng đặt ra với mọi yếu tố ký chủ tìm được.

## Ý chính

- Sàng lọc CRISPR làm với hệ gen ký chủ điều TnSeq làm với hệ gen vi khuẩn, kiểm chứng mọi gen trong một thí nghiệm gộp.
- Bước chọn lọc, chứ không phải thư viện, quyết định một sàng lọc tìm được gì.
- VPS18 được xác định là cần cho sửa chữa màng phagosome bị Mtb làm tổn thương, và mất nó khiến pyrazinamide kém hiệu quả hơn.
- Sàng lọc theo kiểu hình vi khuẩn thay vì số lượng đã tìm ra MMGT1, mà mất nó làm tích tụ giọt lipid qua GPR156 và đẩy Mtb sang trạng thái dai dẳng.
- Mọi hit đều cần thẩm định riêng, và gen thiết yếu của ký chủ là nguồn giả tạo thường gặp.
- Một sàng lọc sort theo TNF và iNOS cho thấy tín hiệu interferon type 1 làm tăng đáp ứng kháng khuẩn ở giai đoạn sớm, còn IRF2 kìm hãm đáp ứng đó.
- Khi sort theo hai chỉ thị cùng lúc, hai danh sách kết quả không độc lập với nhau nên phải đọc cùng nhau.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Sàng lọc gộp (Pooled screen) | Kiểm chứng mọi gen | Một quần thể trộn lẫn trong đó mỗi tế bào thiếu một gen khác nhau, đọc ra bằng giải trình tự guide |
| Chọn lọc (selection) | Thí nghiệm | Bước tách tế bào về mặt vật lý theo kiểu hình; chính nó định nghĩa sàng lọc phát hiện được gì |
| Hit | Một gen quan trọng | Một guide tăng hoặc giảm vượt ngưỡng thống kê, và vẫn cần được thẩm định |

## Đọc thêm

- Jani C và cộng sự. VPS18 contributes to phagosome membrane integrity in Mycobacterium tuberculosis-infected macrophages. *Sci Adv* 2025. [PMID 39888996](https://pubmed.ncbi.nlm.nih.gov/39888996/) · [DOI](https://doi.org/10.1126/sciadv.adr6166)
- Kalam H và cộng sự. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Sassetti CM, Rubin EJ. Genetic requirements for mycobacterial survival during infection. *Proc Natl Acad Sci U S A* 2003. [PMID 14569030](https://pubmed.ncbi.nlm.nih.gov/14569030/) · [DOI](https://doi.org/10.1073/pnas.2134250100)
- Roberts AW và cộng sự. Genome-wide screen in Mycobacterium tuberculosis infected macrophages reveals innate regulation of antibacterial mediators by IRF2. *iScience* 2026. [PMID 43225500](https://pubmed.ncbi.nlm.nih.gov/43225500/) · [DOI](https://doi.org/10.1016/j.isci.2026.118353) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13890525/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Srivastava K, Pandit B. Genome-wide CRISPR screens and their applications in infectious disease. *Front Genome Ed* 2023. [PMID 37794981](https://pubmed.ncbi.nlm.nih.gov/37794981/) · [DOI](https://doi.org/10.3389/fgeed.2023.1243731) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10546192/)
- Li J và cộng sự. Host-directed therapeutic targets in macrophages and their ligands against mycobacteria tuberculosis. *Infect Immun* 2025. [PMID 40853278](https://pubmed.ncbi.nlm.nih.gov/40853278/) · [DOI](https://doi.org/10.1128/iai.00063-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12519779/)
