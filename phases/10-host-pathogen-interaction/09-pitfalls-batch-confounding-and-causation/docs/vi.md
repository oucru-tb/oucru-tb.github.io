# Cạm bẫy: lô, gây nhiễu và nhân quả

> "Mtb cảm ứng đường phân" là một khẳng định nhân quả chỉ được chống đỡ bằng một tương quan.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Kiến thức
**Bài cần học trước:** 09-03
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

1. **Can thiệp vào một phía.** Knockout gene ký chủ, xóa gene vi khuẩn, thêm chất ức chế. Công trình LpqN và CBL đã làm vậy; các sàng lọc VPS18 và MMGT1 cũng vậy.
2. **Quan hệ liều đáp ứng.** Một hiệu ứng tăng theo mức can thiệp thì khó giải thích đi hơn.
3. **Bổ trợ gene (rescue).** Khôi phục gene thì kiểu hình trở lại, điều này loại trừ tác dụng ngoài đích.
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
{"title": "Có phải nhân quả không?", "steps": [{"text": "Đại thực bào đã nhiễm có biểu hiện gene đường phân cao hơn tế bào chưa nhiễm trong cùng một giếng. Lời giải thích thay thế đầu tiên cần loại trừ là gì?", "options": [{"label": "Rằng tế bào đã nhiễm và chưa nhiễm vốn đã khác nhau theo những cách không liên quan tới nhiễm trùng, kể cả việc tế bào nào đã nuốt vi khuẩn ngay từ đầu", "next": 1, "ok": true}, {"label": "Lỗi giải trình tự", "next": 2}, {"label": "Các gene đường phân bị chú giải sai", "next": 2}]}, {"text": "Đúng. Bạn lặp lại thí nghiệm với vi khuẩn đã bất hoạt bằng nhiệt và vẫn thấy sự chuyển đổi đó. Điều này nói lên gì?", "options": [{"label": "Sự chuyển đổi có thể do thành phần của vi khuẩn gây ra mà không cần nhiễm trùng sống, nên nó không phải do vi khuẩn nhân lên trong tế bào", "next": 3, "ok": true}, {"label": "Thí nghiệm thất bại", "next": 2}]}, {"text": "Đó là những lo ngại kỹ thuật, không phải yếu tố gây nhiễu chính ở đây. Những tế bào dễ thực bào vốn đã có thể khác với những tế bào không thực bào.", "options": [{"label": "Quay lại", "next": 0}]}, {"text": "Đúng, và đó là một bước thu hẹp hữu ích. Bước tiếp theo sẽ là dùng đột biến vi khuẩn thiếu thành phần liên quan, kèm bổ trợ gene để khôi phục.", "options": []}]}
```

## Trong thực tế

- **Viết tuyên bố nhân quả thành một câu có mũi tên.** Nếu không viết được thì bạn chưa có tuyên bố nhân quả nào.
- **Luôn báo cáo tỷ lệ gây nhiễm và tải lượng vi khuẩn trên mỗi tế bào.** Luôn luôn.
- **Hãy đòi hỏi bước rescue.** Trong công việc của chính bạn và khi phản biện người khác.
- **Dùng mẫu trước chẩn đoán cho các câu hỏi nhân quả ở người.** Dấu ấn cắt ngang lúc chẩn đoán không phân biệt được nguyên nhân với hậu quả.
- **Hãy nói "có liên quan với" khi đó là tất cả những gì bạn có.** Nó chẳng tốn gì và bảo vệ người đọc.

## Ý chính

- Một tương quan trong sinh học nhiễm trùng có ba cách giải thích, và cách thứ ba, một nguyên nhân chung như liều gây nhiễm, đặc biệt phổ biến.
- Can thiệp, liều đáp ứng, bổ trợ gene, thứ tự thời gian và một hệ thống thứ hai là những thứ nâng tương quan về phía nhân quả.
- Bổ trợ gene để khôi phục kiểu hình là đối chứng hay bị bỏ sót nhất.
- Thiên lệch người sống sót, chọn lọc do sort và nhân quả ngược là những cái bẫy riêng của nghiên cứu ký chủ và mầm bệnh.
- Dấu ấn ở người đo lúc chẩn đoán không tách được nguyên nhân khỏi hậu quả; chỉ lấy mẫu trước chẩn đoán mới làm được.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Tỷ lệ gây nhiễm (Multiplicity of infection) | Liều | Tỷ số vi khuẩn trên tế bào lúc bắt đầu, vốn kéo theo gần như mọi phép đo về sau |
| Rescue, bổ trợ gene (complementation) | Một đối chứng | Khôi phục gene đã xóa và chứng minh kiểu hình quay lại, loại trừ tác dụng ngoài đích |
| Nhân quả ngược (Reverse causation) | Một yếu tố gây nhiễu | Kết cục gây ra phơi nhiễm được đo, chứ không phải ngược lại |

## Đọc thêm

- Leek JT và cộng sự. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Smulan LJ và cộng sự. Sirtuin 3 downregulation in Mycobacterium tuberculosis-infected macrophages reprograms mitochondrial metabolism and promotes cell death. *mBio* 2021. [PMID 33531400](https://pubmed.ncbi.nlm.nih.gov/33531400/) · [DOI](https://doi.org/10.1128/mBio.03140-20)
- Penn BH và cộng sự. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Jani C và cộng sự. VPS18 contributes to phagosome membrane integrity in Mycobacterium tuberculosis-infected macrophages. *Sci Adv* 2025. [PMID 39888996](https://pubmed.ncbi.nlm.nih.gov/39888996/) · [DOI](https://doi.org/10.1126/sciadv.adr6166)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Yu Y và cộng sự. Assessing and mitigating batch effects in large-scale omics studies. *Genome Biol* 2024. [PMID 39363244](https://pubmed.ncbi.nlm.nih.gov/39363244/) · [DOI](https://doi.org/10.1186/s13059-024-03401-9) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11447944/)
- Mann T và cộng sự. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
