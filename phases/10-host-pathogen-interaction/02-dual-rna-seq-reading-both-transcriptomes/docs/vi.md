# Dual RNA-seq: đọc cả hai transcriptome

> Hơn 99% số read là của người. Vi khuẩn chỉ là sai số làm tròn, cho tới khi bạn buộc nó không còn như vậy.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 10-01
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Gây nhiễm một đại thực bào, tách RNA, giải trình tự. Hơn 99% số read là của người. Vi khuẩn, chính thứ bạn dùng để gây nhiễm, chỉ là sai số làm tròn trong dữ liệu. Suốt nhiều năm, phép tính đó nghĩa là bạn nghiên cứu được transcriptome của ký chủ hoặc của vi khuẩn, chứ không được cả hai từ cùng một mẫu.

Dual RNA-seq là tập hợp những mẹo khiến đọc được cả hai cùng lúc.

## Khái niệm

### Vì sao tỷ lệ lại tệ đến thế

Một đại thực bào chứa lượng RNA lớn hơn rất nhiều so với một vi khuẩn, và một ca nhiễm điển hình chỉ có vài vi khuẩn mỗi tế bào. Nhân hai yếu tố đó lại, read của vi khuẩn có thể thấp hơn 1% thư viện. Tệ hơn, phần lớn RNA vi khuẩn bắt được lại là RNA ribosome, không phải những bản tin bạn cần.

```media
{"items": [{"kind": "image", "src": "media/dual-rnaseq-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5313147/", "title": "Quy trình đọc đồng thời hệ phiên mã của ký chủ và vi khuẩn, ví dụ trên Salmonella", "note": "Hai bước giữa quy trình xử lý đúng vấn đề tỷ lệ: bước 4 chỉ giữ lại tế bào thật sự có vi khuẩn, bước 5 loại RNA ribosome của cả hai bên. Đây là thí nghiệm trên Salmonella; M. tuberculosis khó hơn vì thành tế bào khó phá vỡ.", "credit": "Westermann AJ et al., PLoS Pathog 2017;13:e1006033, Figure 2. CC BY 4.0.", "w": 1400, "h": 843}]}
```

### Các mẹo

| Bước | Mục đích |
| --- | --- |
| Cố định RNA từ sớm | Chặn cả hai transcriptome khỏi thay đổi trong lúc bạn thao tác |
| Làm giàu tế bào đã nhiễm, thường bằng sort | Loại bỏ tế bào chưa nhiễm, vốn chỉ đóng góp read của ký chủ |
| Loại bỏ RNA ribosome hai lần | Loại rRNA của người và của vi khuẩn riêng, vì đầu dò khác nhau |
| Giải trình tự sâu | Kể cả sau khi làm giàu, độ phủ của vi khuẩn vẫn cần độ sâu |
| Ánh xạ vào bộ tham chiếu gộp | Read được gán cho hệ gen người hoặc vi khuẩn trong một lần chạy |

Bài tổng quan của Westermann, Barquist và Vogel đưa ra hướng dẫn cả về thực nghiệm lẫn tính toán, và nêu một điểm đáng nhớ: dual RNA-seq đã bộc lộ **kiểu hình phân tử của các RNA nhỏ không mã hóa liên quan độc lực, vốn vô hình trong các xét nghiệm nhiễm trùng thông thường**. Phương pháp này không chỉ làm công việc cũ tiện hơn; nó tìm ra sinh học mà các thiết kế khác không nhìn thấy được.

### Bạn được gì mà hai thí nghiệm riêng rẽ không cho

**Thời gian.** Cả hai transcriptome trên cùng một đồng hồ, trong cùng những tế bào, nên hỏi được thay đổi nào đến trước.

**Ghép cặp.** Biến thiên giữa các giếng, các người hiến hay các thời điểm ảnh hưởng tới cả hai bên cùng lúc, nên tương quan giữa một gen vi khuẩn và một gen ký chủ mới có ý nghĩa.

**Ngữ cảnh.** Một gen vi khuẩn được cảm ứng trong canh thang pH thấp chưa chắc được cảm ứng bên trong đại thực bào. Dual RNA-seq trả lời thẳng câu đó.

### Những hạn chế cần nói thẳng

- **Độ phủ vi khuẩn thấp nghĩa là lực thống kê thấp.** Các gen vi khuẩn biểu hiện yếu có thể không phát hiện được, nên việc "không thấy thay đổi" là bằng chứng yếu.
- **Sort là một phép chọn lọc.** Tế bào nhiễm nặng sort khác tế bào nhiễm nhẹ, còn những tế bào đã chết thì hoàn toàn không có trong dữ liệu.
- **Dual RNA-seq dạng bulk lấy trung bình trên các tế bào.** Tế bào có hai mươi vi khuẩn và tế bào có một vi khuẩn bị gộp trung bình với nhau, đúng vấn đề mà bài 09-04 đã mô tả.

```reveal
[
 {"q": "Vì sao RNA-seq thông thường trên nuôi cấy đại thực bào đã nhiễm gần như không cho tín hiệu vi khuẩn?", "a": "Vì đại thực bào chứa lượng RNA lớn hơn nhiều so với vài vi khuẩn bên trong nó, và phần lớn RNA vi khuẩn bắt được là RNA ribosome. Không làm giàu và loại rRNA hai lần thì bản tin của vi khuẩn chiếm dưới 1% số read."},
 {"q": "Vì sao tương quan giữa một gen ký chủ và một gen vi khuẩn có ý nghĩa hơn trong dual RNA-seq so với hai thí nghiệm riêng?", "a": "Vì cả hai phép đo đến từ cùng một mẫu tại cùng một thời điểm, nên biến thiên chung là sinh học chứ không phải khác biệt về thao tác, thời gian hay lô."}
]
```

### Cần giải trình tự sâu bao nhiêu

[Westermann, Barquist và Vogel 2017](https://doi.org/10.1371/journal.ppat.1006033) đưa ra các mốc thực hành:

| Vế | Số lượt đọc không phải RNA ribosome |
| --- | --- |
| Ký chủ | Khoảng 10 đến 20 triệu là đủ cho phần lớn phân tích; định lượng bản tin hiếm cần trên 80 triệu |
| Vi khuẩn | Khoảng 3 đến 5 triệu cho phân tích đầy đủ |
| Tổng cộng cho một mẫu trộn | Khoảng 25 triệu lượt đọc thường đã cho dữ liệu dùng được |

Ở mức thấp hơn, dữ liệu vẫn có giá trị hạn chế. Trong nghiên cứu trên Salmonella, các gen độc lực chính đã nhận ra được với 40.000 đến 60.000 lượt đọc của vi khuẩn. Những thay đổi tinh tế hơn, như chuyển hóa của vi khuẩn trong tế bào, cần độ sâu lớn hơn nhiều.

Trước khi chạy cả mẻ, nên ước lượng tỷ lệ RNA vi khuẩn trên RNA ký chủ bằng một phản ứng PCR định lượng. Con số này quyết định cần giải trình tự sâu đến đâu, hoặc có cần làm giàu thêm không.

### Cách làm giàu RNA vi khuẩn bằng tách chiết

[Pisu và cộng sự 2020](https://doi.org/10.1016/j.celrep.2019.12.033) làm dual RNA-seq trên đại thực bào phổi chuột đã nhiễm, không phải trên tế bào nuôi cấy. Quy trình tách chiết của họ dựa trên một điểm đơn giản: màng tế bào ký chủ vỡ dễ hơn thành tế bào vi khuẩn lao.

1. Ủ tế bào đã phân lập trong dung dịch ly giải ở nhiệt độ phòng. Tế bào ký chủ vỡ, vi khuẩn còn nguyên.
2. Ly tâm. Vi khuẩn và mảnh vỡ tế bào ký chủ lắng xuống đáy.
3. Lấy ra phần lớn dịch nổi chứa RNA của ký chủ, giữ lại một phần nhỏ để không làm xáo trộn cặn.
4. Thêm hạt zirconia và dung dịch ly giải mới, phá vỡ vi khuẩn bằng lực cơ học.
5. Trộn lại một phần RNA ký chủ đã lấy ra, đủ để làm thư viện giải trình tự.

Bước thứ ba là bước làm giàu. Lấy ra càng nhiều RNA ký chủ thì tỷ lệ lượt đọc của vi khuẩn càng cao. Dù vậy, trong thí nghiệm trên động vật, tỷ lệ lượt đọc của vi khuẩn chỉ đạt từ 0,3% đến 2%.

### Kết quả cho thấy môi trường quyết định kiểu hình

Pisu và cộng sự so sánh hai nhóm đại thực bào trong phổi chuột và tìm ra một chữ ký gồm 180 gen của vi khuẩn chỉ biểu hiện trong cơ thể sống, không biểu hiện trong canh thang hay trong đại thực bào nuôi cấy ngắn hạn. Các con đường chuyển hóa liên quan gồm chuyển hóa cholesterol, đồng hóa nitơ, khử độc oxit nitric và vận chuyển protein, lipid.

Hai nhóm tế bào ký chủ cũng khác nhau:

- **Đại thực bào phế nang** cho phép vi khuẩn nhân lên, và biểu hiện mạnh các con đường chuyển hóa sắt và acid béo.
- **Đại thực bào kẽ**, có nguồn gốc từ bạch cầu đơn nhân trong máu, hạn chế vi khuẩn, giữ sắt và tạo nhiều oxit nitric hơn.

Nói cách khác, cùng một chủng vi khuẩn trong cùng một lá phổi có kiểu hình khác nhau tùy vào loại tế bào mà nó nằm trong đó. Đây là lý do mạnh nhất để không coi kết quả nuôi cấy tế bào là đại diện cho bệnh.

### Giới hạn ở mức đơn tế bào

Theo [Redondo và cộng sự 2026](https://doi.org/10.1128/msystems.01804-25), dual RNA-seq ở mức đơn tế bào còn khó hơn nhiều. Mỗi tế bào cho khoảng 10.000 lượt đọc của ký chủ nhưng chỉ phát hiện được khoảng 100 đến 300 gen của vi khuẩn. Ngoài ra, các phương pháp bắt RNA bằng đuôi poly-A bỏ sót phần lớn RNA của vi khuẩn, vì RNA vi khuẩn không có đuôi này.

Hệ quả thực hành là phần vi khuẩn trong dữ liệu đơn tế bào chỉ cho biết các gen biểu hiện mạnh nhất. Khi đọc một bài báo loại này, hãy xem số gen vi khuẩn phát hiện được trên mỗi tế bào trước khi tin vào kết luận về sự khác biệt giữa các tế bào.

### Ánh xạ và chuẩn hóa

- Ánh xạ vào một bộ tham chiếu gộp gồm cả hai hệ gen trong một lần chạy, rồi loại các lượt đọc khớp với cả hai.
- Chuẩn hóa riêng cho từng bên. Phần ký chủ và phần vi khuẩn có độ sâu và phân bố khác nhau, nên một hệ số chuẩn hóa chung sẽ làm sai lệch cả hai.
- Các phương pháp chuẩn hóa thông dụng giả định phần lớn gen không thay đổi biểu hiện. Giả định này có thể sai với vi khuẩn khi chúng chuyển từ pha nhân lên sang pha ổn định.

## Trong thực tế

- **Hãy báo cáo tỷ lệ read của vi khuẩn.** Nó quyết định nghiên cứu đó có khả năng phát hiện được gì, và người phản biện nên đòi con số này.
- **Cố định sớm và ghi lại khoảng thời gian.** Cả hai transcriptome đều phản ứng với thao tác trong vài phút.
- **Dùng bộ tham chiếu gộp và kiểm tra ánh xạ chéo.** Một số read ánh xạ mập mờ, đặc biệt ở vùng lặp và giàu GC, mà ở Mtb nghĩa là họ PE và PPE trong bài 02-05.
- **Thận trọng khi diễn giải "không thay đổi" ở vi khuẩn.** Với 1% số read, lực thống kê rất thấp.

## Ý chính

- Trong một đại thực bào đã nhiễm, hơn 99% RNA là của ký chủ, nên bản tin của vi khuẩn bị mất nếu không xử lý đặc biệt.
- Dual RNA-seq kết hợp cố định sớm, làm giàu tế bào đã nhiễm, loại RNA ribosome hai lần và giải trình tự sâu để đọc cả hai transcriptome cùng lúc.
- Nó đã bộc lộ kiểu hình của các RNA nhỏ không mã hóa liên quan độc lực, vốn vô hình trong xét nghiệm thông thường.
- Điểm mạnh là cùng mốc thời gian và ghép cặp trong một mẫu; điểm yếu là lực thống kê thấp ở phía vi khuẩn, chọn lọc do sort, và lấy trung bình trên các tế bào có tải lượng vi khuẩn khác nhau.
- Tỷ lệ lượt đọc của vi khuẩn phải được báo cáo, vì nó quyết định nghiên cứu phát hiện được gì.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Dual RNA-seq | Giải trình tự cả hai | Đo đồng thời transcriptome của ký chủ và mầm bệnh từ cùng một mẫu |
| loại rRNA (rRNA depletion) | Làm sạch thư viện | Loại bỏ RNA ribosome vốn chiếm ưu thế; rRNA người và vi khuẩn cần đầu dò khác nhau |
| Ánh xạ chéo (Cross-mapping) | Một lỗi ánh xạ | Những read khớp với cả hai hệ gen, cần xử lý tường minh chứ không gán ngầm |

## Đọc thêm

- Westermann AJ, Barquist L, Vogel J. Resolving host-pathogen interactions by dual RNA-seq. *PLoS Pathog* 2017. [PMID 28207848](https://pubmed.ncbi.nlm.nih.gov/28207848/) · [DOI](https://doi.org/10.1371/journal.ppat.1006033)
- Penn BH và cộng sự. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Kalam H và cộng sự. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Pisu D và cộng sự. Dual RNA-Seq of Mtb-Infected Macrophages In Vivo Reveals Ontologically Distinct Host-Pathogen Interactions. *Cell Rep* 2020. [PMID 31940480](https://pubmed.ncbi.nlm.nih.gov/31940480/) · [DOI](https://doi.org/10.1016/j.celrep.2019.12.033)
- Redondo JA và cộng sự. Heterogeneity of bacterial host-pathogen interactions across biological scales. *mSystems* 2026. [PMID 41914736](https://pubmed.ncbi.nlm.nih.gov/41914736/) · [DOI](https://doi.org/10.1128/msystems.01804-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13098198/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Nesakumar M và cộng sự. Next-Gen Dual Transcriptomics for Adult Extrapulmonary Tuberculosis Biomarkers and Host-Pathogen Interplay in Human Cells: A Strategic Review. *Indian J Microbiol* 2024. [PMID 38468742](https://pubmed.ncbi.nlm.nih.gov/38468742/) · [DOI](https://doi.org/10.1007/s12088-023-01143-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10924812/)
