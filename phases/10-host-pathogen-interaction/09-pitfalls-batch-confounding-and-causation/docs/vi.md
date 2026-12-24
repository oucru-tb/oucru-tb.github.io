# Cạm bẫy: lô, gây nhiễu và nhân quả

> "Mtb cảm ứng đường phân" là một khẳng định nhân quả chỉ được chống đỡ bằng một tương quan.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-03
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

"Nhiễm Mtb cảm ứng đường phân ở đại thực bào." Một câu khẳng định nhân quả được chống đỡ bằng một mối tương quan. Vi khuẩn đã thúc đẩy sự chuyển đổi đó, hay đại thực bào chuyển đổi để chiến đấu, hay một yếu tố thứ ba làm cả hai cùng dịch chuyển? Thí nghiệm theo cách làm thông thường không trả lời được.

Đây là bài đáng mang theo nhất của cả giai đoạn, vì nó áp dụng cho mọi kết quả trong đó.

## Khái niệm

### Ba cách để một tương quan xuất hiện

| Mô thức | Ví dụ |
| --- | --- |
| A gây ra B | Mtb làm giảm SIRT3, từ đó tái lập trình chuyển hóa ty thể |
| B gây ra A | Trạng thái chuyển hóa của đại thực bào quyết định Mtb có nhân lên hay không |
| C gây ra cả hai | Liều gây nhiễm khác nhau giữa các giếng, kéo theo cả tải lượng vi khuẩn lẫn đáp ứng ký chủ |

Sinh học nhiễm trùng đặc biệt dễ rơi vào trường hợp thứ ba, vì gần như mọi thứ đều tỷ lệ với số vi khuẩn đã vào được tế bào.

### Điều gì nâng một tương quan lên thành nhân quả

1. **Can thiệp vào một phía.** Knockout gen ký chủ, xóa gen vi khuẩn, thêm chất ức chế. Công trình LpqN và CBL đã làm vậy; các sàng lọc VPS18 và MMGT1 cũng vậy.
2. **Quan hệ liều đáp ứng.** Một hiệu ứng tăng theo mức can thiệp thì khó giải thích đi hơn.
3. **Bổ trợ gen (rescue).** Khôi phục gen thì kiểu hình trở lại, điều này loại trừ tác dụng ngoài đích.
4. **Thứ tự thời gian.** Trong dual RNA-seq, transcriptome nào dịch chuyển trước.
5. **Một hệ thống thứ hai, độc lập.** Cùng kết quả trên tế bào nguyên phát và trên động vật.

Rescue là bước hay bị bỏ qua nhất và là bước người phản biện nên đòi hỏi.

### Những cái bẫy riêng của giai đoạn này

**Tỷ lệ gây nhiễm (multiplicity of infection).** Khác biệt giữa các điều kiện có thể chỉ đơn giản là khác biệt về số vi khuẩn đã vào. Hãy báo cáo nó, và khi có thể thì phân tích theo từng tế bào đã nhiễm.

**Thiên lệch người sống sót.** Những tế bào đã chết không có trong dữ liệu của bạn. Nếu một can thiệp giết những tế bào nhiễm nặng nhất thì nhóm sống sót trông khỏe hơn và ít nhiễm hơn, mà chẳng phép đo nào của bạn gây ra điều đó.

**Lại là lô.** Bài 09-03 áp dụng cho mọi lớp ở đây.

**Nhân quả ngược trong nghiên cứu trên người.** Một dấu ấn huyết tương đo lúc chẩn đoán có thể là hậu quả của bệnh chứ không phải nguyên nhân. Chỉ mẫu lấy trước chẩn đoán, như trong đoàn hệ metabolomics GC6-74, mới tách được hai khả năng đó.

**Chọn lọc do sort.** Đã bàn ở bài 10-02 và 10-04 và đáng nhắc lại: quần thể bạn phân tích là quần thể sống sót tới lúc được sort.

```case
{"title": "Có phải nhân quả không?", "steps": [{"text": "Đại thực bào đã nhiễm có biểu hiện gen đường phân cao hơn tế bào chưa nhiễm trong cùng một giếng. Lời giải thích thay thế đầu tiên cần loại trừ là gì?", "options": [{"label": "Rằng tế bào đã nhiễm và chưa nhiễm vốn đã khác nhau theo những cách không liên quan tới nhiễm trùng, kể cả việc tế bào nào đã nuốt vi khuẩn ngay từ đầu", "next": 1, "ok": true}, {"label": "Lỗi giải trình tự", "next": 2}, {"label": "Các gen đường phân bị chú giải sai", "next": 2}]}, {"text": "Đúng. Bạn lặp lại thí nghiệm với vi khuẩn đã bất hoạt bằng nhiệt và vẫn thấy sự chuyển đổi đó. Điều này nói lên gì?", "options": [{"label": "Sự chuyển đổi có thể do thành phần của vi khuẩn gây ra mà không cần nhiễm trùng sống, nên nó không phải do vi khuẩn nhân lên trong tế bào", "next": 3, "ok": true}, {"label": "Thí nghiệm thất bại", "next": 2}]}, {"text": "Đó là những lo ngại kỹ thuật, không phải yếu tố gây nhiễu chính ở đây. Những tế bào dễ thực bào vốn đã có thể khác với những tế bào không thực bào.", "options": [{"label": "Quay lại", "next": 0}]}, {"text": "Đúng, và đó là một bước thu hẹp hữu ích. Bước tiếp theo sẽ là dùng đột biến vi khuẩn thiếu thành phần liên quan, kèm bổ trợ gen để khôi phục.", "options": []}]}
```

### Hiệu ứng lô phát sinh từ đâu

[Yu và cộng sự 2024](https://doi.org/10.1186/s13059-024-03401-9) phân loại nguồn gốc hiệu ứng lô theo từng giai đoạn của nghiên cứu:

| Giai đoạn | Nguồn thường gặp |
| --- | --- |
| Thiết kế | Mẫu không được phân ngẫu nhiên vào các lô; chọn mẫu theo một đặc điểm như tuổi, giới hay kết cục |
| Lấy và bảo quản mẫu | Lực ly tâm, thời gian và nhiệt độ trước khi ly tâm, điều kiện bảo quản |
| Chuẩn bị mẫu | Lô hóa chất, người thao tác, quy trình làm giàu RNA |
| Đo đạc | Máy giải trình tự, độ sâu, chất lượng chạy, phòng thí nghiệm |

Hai điểm đáng nhớ từ bài này:

- Hiệu ứng lô càng nguy hiểm khi hiệu ứng sinh học cần tìm càng nhỏ. Một khác biệt lớn vẫn nổi lên qua nhiễu; một khác biệt nhỏ thì không.
- Dữ liệu đơn tế bào chịu hiệu ứng lô nặng hơn dữ liệu gộp, vì lượng RNA đầu vào ít, tỷ lệ giá trị bằng không cao và biến thiên giữa các tế bào lớn.

### Khi lô trùng hoàn toàn với nhóm so sánh

Trường hợp xấu nhất là mỗi lô chứa một nhóm. Khi đó, không thuật toán hiệu chỉnh nào tách được hiệu ứng lô khỏi hiệu ứng sinh học, vì hai thứ này đồng biến hoàn toàn. Yu và cộng sự nêu một giải pháp từ khâu thiết kế: đưa một mẫu tham chiếu vào mọi lô, rồi tính giá trị của mẫu nghiên cứu theo tỷ lệ so với mẫu tham chiếu đó.

Hai ví dụ trong bài cho thấy hậu quả thực tế:

- Trong một thử nghiệm lâm sàng, việc đổi dung dịch tách chiết RNA làm điểm số nguy cơ dựa trên biểu hiện gen bị lệch. Kết quả là 162 người bệnh bị phân loại sai, trong đó 28 người nhận phác đồ hóa trị không phù hợp hoặc không cần thiết.
- Một báo cáo cho rằng biểu hiện gen khác nhau giữa người và chuột nhiều hơn giữa các mô trong cùng một loài. Phân tích lại cho thấy dữ liệu của hai loài được tạo ra cách nhau ba năm với thiết kế khác nhau. Sau khi hiệu chỉnh lô, các mẫu nhóm lại theo mô chứ không theo loài.

### Cách tự kiểm tra dữ liệu của mình

1. Vẽ phân tích thành phần chính. Nếu mẫu tụ nhóm theo lô chứ không theo nhóm sinh học, hiệu ứng lô đang chi phối dữ liệu.
2. Vẽ biểu đồ biểu hiện log tương đối để thấy các mẫu lệch khỏi phần còn lại.
3. Kiểm tra tương quan giữa thành phần chính và các biến kỹ thuật như ngày chạy, người thao tác, lô hóa chất.
4. Chạy cùng một mẫu tham chiếu trong mọi lô và theo dõi mức trôi của nó.

Lưu ý rằng hiệu chỉnh lô cũng có thể lấy đi một phần tín hiệu sinh học. Khi nhóm so sánh phân bố không đều giữa các lô, hiệu chỉnh quá mức sẽ làm mất chính khác biệt cần tìm. Vì vậy, nên báo cáo kết quả trước và sau khi hiệu chỉnh.

### Thiết kế để tránh, thay vì hiệu chỉnh về sau

- Phân ngẫu nhiên mẫu vào các lô, và cân bằng các nhóm so sánh trong mỗi lô.
- Ghi lại ngày lấy mẫu, ngày xử lý, số lô hóa chất, người thao tác và máy đo. Không ghi thì sau này không kiểm tra được.
- Giữ nguyên quy trình trong suốt nghiên cứu, hoặc nếu phải đổi thì đổi ở giữa một lô và ghi lại.
- Với nghiên cứu theo dõi dọc, xử lý các mẫu của cùng một người trong cùng một lô, vì nếu không thì thời gian và lô sẽ trùng nhau.

### Lỗi tương tự khi đọc nghiên cứu dấu ấn sinh học

[Mann và cộng sự 2026](https://doi.org/10.1016/j.lanmic.2026.101580) đánh giá 46 tổng quan hệ thống về dấu ấn sinh học của lao, gồm 40 tổng quan về phát hiện bệnh, 7 về tiến triển và 6 về theo dõi điều trị. Kết luận chính là phần lớn nghiên cứu gốc có nguy cơ sai lệch chọn mẫu cao, và các ước tính độ chính xác dao động rất rộng.

Sai lệch chọn mẫu ở đây là một dạng gây nhiễu. Khi nhóm mắc bệnh và nhóm đối chứng được tuyển từ hai nơi khác nhau, dấu ấn có thể chỉ đang phân biệt hai nơi đó. Các tác giả đề nghị nghiên cứu so sánh trực tiếp nhiều dấu ấn trên cùng một quần thể đại diện.

Khi đọc một nghiên cứu dấu ấn sinh học, hãy hỏi:

1. Nhóm đối chứng được tuyển từ đâu, và có cùng quy trình lấy mẫu với nhóm bệnh không?
2. Mẫu của hai nhóm có được xử lý cùng lô không?
3. Ngưỡng cắt được chọn trên chính tập dữ liệu này hay được kiểm tra lại ở tập độc lập?
4. Kết quả có được báo cáo trên quần thể dự kiến sử dụng, chứ không chỉ trên nhóm bệnh rõ ràng?

## Trong thực tế

- **Viết tuyên bố nhân quả thành một câu có mũi tên.** Nếu không viết được thì bạn chưa có tuyên bố nhân quả nào.
- **Luôn báo cáo tỷ lệ gây nhiễm và tải lượng vi khuẩn trên mỗi tế bào.** Luôn luôn.
- **Hãy đòi hỏi bước rescue.** Trong công việc của chính bạn và khi phản biện người khác.
- **Dùng mẫu trước chẩn đoán cho các câu hỏi nhân quả ở người.** Dấu ấn cắt ngang lúc chẩn đoán không phân biệt được nguyên nhân với hậu quả.
- **Hãy nói "có liên quan với" khi đó là tất cả những gì bạn có.** Nó chẳng tốn gì và bảo vệ người đọc.

## Ý chính

- Một tương quan trong sinh học nhiễm trùng có ba cách giải thích, và cách thứ ba, một nguyên nhân chung như liều gây nhiễm, đặc biệt phổ biến.
- Can thiệp, liều đáp ứng, bổ trợ gen, thứ tự thời gian và một hệ thống thứ hai là những thứ nâng tương quan về phía nhân quả.
- Bổ trợ gen để khôi phục kiểu hình là đối chứng hay bị bỏ sót nhất.
- Thiên lệch người sống sót, chọn lọc do sort và nhân quả ngược là những cái bẫy riêng của nghiên cứu ký chủ và mầm bệnh.
- Dấu ấn ở người đo lúc chẩn đoán không tách được nguyên nhân khỏi hậu quả; chỉ lấy mẫu trước chẩn đoán mới làm được.
- Khi lô trùng hoàn toàn với nhóm so sánh, không thuật toán nào tách được hai thứ; chỉ thiết kế mới giải quyết được.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Tỷ lệ gây nhiễm (Multiplicity of infection) | Liều | Tỷ số vi khuẩn trên tế bào lúc bắt đầu, vốn kéo theo gần như mọi phép đo về sau |
| Rescue, bổ trợ gen (complementation) | Một đối chứng | Khôi phục gen đã xóa và chứng minh kiểu hình quay lại, loại trừ tác dụng ngoài đích |
| Nhân quả ngược (Reverse causation) | Một yếu tố gây nhiễu | Kết cục gây ra phơi nhiễm được đo, chứ không phải ngược lại |

## Đọc thêm

- Leek JT và cộng sự. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Smulan LJ và cộng sự. Sirtuin 3 downregulation in Mycobacterium tuberculosis-infected macrophages reprograms mitochondrial metabolism and promotes cell death. *mBio* 2021. [PMID 33531400](https://pubmed.ncbi.nlm.nih.gov/33531400/) · [DOI](https://doi.org/10.1128/mBio.03140-20)
- Penn BH và cộng sự. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Jani C và cộng sự. VPS18 contributes to phagosome membrane integrity in Mycobacterium tuberculosis-infected macrophages. *Sci Adv* 2025. [PMID 39888996](https://pubmed.ncbi.nlm.nih.gov/39888996/) · [DOI](https://doi.org/10.1126/sciadv.adr6166)
- Yu Y và cộng sự. Assessing and mitigating batch effects in large-scale omics studies. *Genome Biol* 2024. [PMID 39363244](https://pubmed.ncbi.nlm.nih.gov/39363244/) · [DOI](https://doi.org/10.1186/s13059-024-03401-9) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11447944/)
- Mann T và cộng sự. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
