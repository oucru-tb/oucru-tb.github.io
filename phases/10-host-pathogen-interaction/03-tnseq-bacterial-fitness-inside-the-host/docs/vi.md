# TnSeq: đo độ khỏe của vi khuẩn bên trong ký chủ

> "Cần cho độc lực" là vô nghĩa nếu không nêu mô hình và thời điểm.

**Giai đoạn:** 10 Tương tác ký chủ và mầm bệnh
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 10-01
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một gen vi khuẩn chỉ "cần cho độc lực" trong một bối cảnh cụ thể. Cần trong canh thang, cần trong đại thực bào, và cần trong phổi chuột là ba tuyên bố khác nhau, và tuyên bố thứ ba mới là điều có ý nghĩa với bệnh. Kiểm chứng từng gen một thì mất cả sự nghiệp.

Giải trình tự transposon kiểm chứng tất cả cùng một lúc.

## Khái niệm

### Cách làm

Một transposon chèn ngẫu nhiên vào hệ gen, tạo ra thư viện đột biến mà gộp lại thì gần như mọi gen không thiết yếu đều bị phá hỏng ở một vi khuẩn nào đó. Gây nhiễm bằng cả thư viện, chờ, thu lại vi khuẩn, rồi giải trình tự các vị trí chèn. Gene nào mà đột biến của nó biến mất là gen cần cho sống sót trong bối cảnh đó. Gene nào mà đột biến của nó tăng lên là gen gây bất lợi.

Điểm tinh tế là kết quả đọc ra là **độ dồi dào tương đối**, nên mọi đột biến cạnh tranh với nhau trong cùng một con vật, loại bỏ được biến thiên giữa các con vật.

```media
{"items": [{"kind": "image", "src": "media/tnseq-fitness-input-output.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11237515/", "title": "Cách TnSeq đo mức thích nghi của từng đột biến", "note": "Nhìn hai biểu đồ ở cột 4. Gen B và C có nhiều đột biến lúc đầu nhưng gần như biến mất sau khi chọn lọc, nên cần cho sống sót trong điều kiện đó. Đột biến ở gen D tăng lên, nên mất gen này lại có lợi.", "credit": "Torres M et al., mBio 2024;15:e0039024, Figure 2. CC BY 4.0. Đã cắt, chỉ lấy phần A.", "w": 747, "h": 376}]}
```

### Nó đã tìm ra gì

Sassetti và Rubin gây đột biến gần như mọi gen không thiết yếu của *M. tuberculosis* và đo ảnh hưởng của từng phá hỏng lên tăng trưởng trong quá trình nhiễm. Họ xác định **194 gen cần riêng cho tăng trưởng trong cơ thể sống**. Hành vi của các đột biến đó vẽ nên bức tranh về môi trường thay đổi mà vi khuẩn gặp phải khi nhiễm trùng tiến triển, và một tỷ lệ lớn đáng ngạc nhiên trong số đó chỉ có ở mycobacteria và các loài họ hàng gần.

Điểm cuối này có cạnh thực tế: những gen không có đối ứng ở vi khuẩn khác là đích thuốc hấp dẫn, vì ức chế chúng ít có khả năng làm xáo trộn hệ vi sinh.

### Thư viện bão hòa và một hiệu chỉnh phương pháp

DeJesus và cộng sự dựng một thư viện bão hòa hoàn toàn ở *M. tuberculosis* và khi phân tích đã phát hiện một điều mà cả lĩnh vực vẫn mặc định bỏ qua. Người ta vẫn tin transposon Himar1 chèn vào mọi dinucleotide TA với xác suất như nhau. Thực ra không: một thiên lệch trình tự chưa từng biết khiến khoảng **9% vị trí TA tiềm năng ít cho phép chèn hơn**.

Khi tính đến thiên lệch này bằng mô hình Markov ẩn, họ đánh giá được cả những đặc trưng chỉ có **2 vị trí TA**, cho ra danh mục tính thiết yếu bao gồm cả khung đọc mở nhỏ, RNA không mã hóa, vị trí methyl hóa và promoter, và xác định được những vùng thiết yếu không ứng với đặc trưng đã biết nào.

Đây là ví dụ tốt cho một điều rút ra chung: một giả định cài sẵn trong phương pháp sẽ trở nên vô hình, và hiệu chỉnh nó làm thay đổi kết luận về mọi đặc trưng nhỏ trước đây bị gọi là thiết yếu chỉ vì không có chèn.

```media
{"items": [{"kind": "image", "src": "media/tnseq-saturation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5241402/", "title": "Gộp nhiều thư viện giúp tiến gần đến bão hòa", "note": "Cột xám là tỷ lệ vị trí TA có vị trí chèn trong từng bộ dữ liệu, đường đen là tỷ lệ cộng dồn. Sau khoảng mười hai bộ, đường cong gần như đi ngang ở mức hơn 0,8. Phần còn lại gồm vùng thiết yếu và những vị trí ít cho phép chèn.", "credit": "DeJesus MA et al., mBio 2017;8:e02133-16, Figure 1. CC BY 4.0.", "w": 566, "h": 640}]}
```

```case
{"title": "Diễn giải một kết quả TnSeq", "steps": [{"text": "Đột biến của một gen bị suy giảm mạnh trong phổi chuột ở tuần 4 nhưng không suy giảm trong canh thang. Bạn có thể kết luận gì?", "options": [{"label": "Gene này cần trong cơ thể sống nhưng không cần cho tăng trưởng in vitro", "next": 1, "ok": true}, {"label": "Gene này là thiết yếu", "next": 2}, {"label": "Gene này là một đích thuốc", "next": 2}]}, {"text": "Đúng. Giờ cũng những đột biến đó bị suy giảm ở tuần 4 nhưng vẫn còn ở tuần 1. Điều đó bổ sung gì?", "options": [{"label": "Nhu cầu với gen này xuất hiện khi môi trường thay đổi, có lẽ khi miễn dịch thích ứng khởi động", "next": 3, "ok": true}, {"label": "Các đột biến đã mọc trở lại", "next": 2}]}, {"text": "Quá mạnh. 'Thiết yếu' theo quy ước nghĩa là cần cho tăng trưởng trong môi trường chuẩn, còn một đích thuốc thì cần nhiều bằng chứng hơn hẳn một khiếm khuyết về độ khỏe.", "options": [{"label": "Quay lại", "next": 0}]}, {"text": "Đúng. Theo dõi theo thời gian là phần giàu thông tin nhất của một thí nghiệm TnSeq, vì nó lập bản đồ thời điểm từng áp lực được đặt lên.", "options": []}]}
```

### Thư viện bão hòa đến mức nào

[DeJesus và cộng sự 2017](https://doi.org/10.1128/mBio.02133-16) gộp 14 thư viện độc lập của chủng H37Rv, tổng cộng 35.314.576 lần chèn. Hệ gen *M. tuberculosis* có 74.602 vị trí TA, và sau khi gộp, 84,3% số vị trí này có ít nhất một lần chèn. Mức bão hòa của từng thư viện riêng lẻ chỉ đạt 42 đến 64%.

Các nghiên cứu trước đó dùng thư viện bão hòa khoảng 50 đến 60%. Ở mức đó, một vùng không thiết yếu có thể hoàn toàn không có lần chèn nào chỉ do ngẫu nhiên. Hệ quả là 538 khung đọc mở nhỏ, chiếm khoảng 13% số gen, có từ 5 vị trí TA trở xuống và trên thực tế bị loại khỏi phân tích.

Khi loại riêng các vùng thiết yếu đã xác định, mức bão hòa của phần còn lại đạt 92,5%. Phần 7,5% vị trí vẫn trống cho thấy còn nhiều đặc trưng thiết yếu nhỏ, chỉ chứa từ 1 đến 4 vị trí TA.

### Nút thắt cổ chai: cách phát hiện và cách giảm

[Torres và cộng sự 2024](https://doi.org/10.1128/mbio.00390-24) trình bày vấn đề này chi tiết. Nút thắt cổ chai xảy ra khi chỉ một phần nhỏ của thư viện thiết lập được nhiễm trùng. Khi đó, đột biến biến mất vì ngẫu nhiên, không phải vì kém thích nghi.

Mức độ mất mát ở một số mô hình rất lớn. Ví dụ, hơn 99,9% liều gây nhiễm *Vibrio cholerae* bị mất trong mô hình thỏ, và hơn 99,9% *Listeria monocytogenes* không sống sót khi đưa qua đường miệng vào dạ dày chuột.

Dấu hiệu gợi ý có nút thắt cổ chai:

- Tỷ lệ gen được gọi là cần cho sự cư trú quá cao. Torres và cộng sự loại các nghiên cứu báo cáo trên 20% số gen, vì con số đó khó tin về mặt sinh học.
- Kết quả khác nhau nhiều giữa các con vật trong cùng một nhóm.

Để tham chiếu, trong các nghiên cứu được chọn, trung bình 5,7% hệ gen mang lại lợi thế cho việc cư trú trong ký chủ, khoảng 7,2% ở ký chủ động vật.

Cách giảm nút thắt cổ chai:

1. Chia thư viện thành các nhóm nhỏ hơn, mỗi nhóm ít đột biến hơn, rồi gây nhiễm riêng từng nhóm.
2. Tăng số con vật, và phân tích mỗi con như một lần lặp.
3. So sánh thành phần thư viện đầu vào với đầu ra ở thời điểm sớm để đo mức mất mát.
4. Báo cáo kích thước nút thắt ước tính trong bài báo.

### Những yếu tố khác làm sai lệch kết quả

- **Điều kiện tạo thư viện.** Thư viện được nuôi trong môi trường nào thì các gen cần cho môi trường đó sẽ không có đột biến ngay từ đầu. Chẳng hạn, nếu môi trường nuôi thiếu tryptophan thì các gen tổng hợp tryptophan sẽ bị gọi nhầm là thiết yếu trong mọi điều kiện sau đó.
- **Hiệu ứng lan sang gen kế tiếp.** Một lần chèn có thể ảnh hưởng đến các gen cùng operon. Trong nhiều vi khuẩn, ảnh hưởng này nhỏ, nhưng vẫn cần kiểm tra khi kết luận về một gen đơn lẻ.
- **Thư viện bảo quản lâu.** Một số đột biến giảm dần trong quá trình đông lạnh và hồi phục.

### Dư thừa chức năng che giấu nhu cầu thật

[Silva và cộng sự 2025](https://doi.org/10.1371/journal.ppat.1013749) phân tích tính dư thừa trong chuyển hóa năng lượng của *M. tuberculosis*. Ví dụ rõ nhất là hai enzyme cuối chuỗi hô hấp: phức hợp cytochrome bc1-aa3 và cytochrome bd oxidase. Bất hoạt riêng cytochrome bd oxidase không ảnh hưởng đến vi khuẩn. Bất hoạt đồng thời cả hai mới làm vi khuẩn mất khả năng sống.

TnSeq tắt từng gen một, nên hệ thống dư thừa kiểu này trông như không cần thiết. Muốn thấy nhu cầu ở mức con đường chuyển hóa, cần tắt đồng thời nhiều gen, bằng chủng knockout kép hoặc bằng ức chế phiên mã dựa trên CRISPR.

Silva và cộng sự cũng nêu một điểm khác: tập hợp gen cần thiết trong cơ thể sống phụ thuộc vào nền di truyền của chính ký chủ. Khi thí nghiệm được mở rộng sang nhiều dòng chuột khác nhau, danh sách gen cần cho sự sống sót cũng thay đổi.

## Trong thực tế

- **Phải nói rõ điều kiện nào.** "Cần cho độc lực" mà không nêu mô hình và thời điểm thì chưa phải một kết quả.
- **Khiếm khuyết về độ khỏe không phải là đích thuốc.** Nó là điểm khởi đầu. Giai đoạn 08 nói về những gì một đích thuốc còn cần thêm.
- **Nút thắt cổ chai phá hủy thông tin.** Nếu chỉ vài trăm vi khuẩn thiết lập được nhiễm trùng thì thư viện bị lấy mẫu ngẫu nhiên, và suy giảm biểu kiến có thể chỉ là hiệu ứng sáng lập. Hãy báo cáo kích thước nút thắt.
- **Dư thừa che giấu gen.** Hai gen làm cùng một việc thì khi tắt riêng từng cái đều trông như không cần. TnSeq tìm ra nhu cầu ở mức một gen, không tìm ra ở mức con đường chuyển hóa.

## Ý chính

- TnSeq phá hỏng gần như mọi gen không thiết yếu cùng một lúc và đọc ra đột biến nào biến mất trong một điều kiện cho trước.
- Sassetti và Rubin tìm ra 194 gen cần riêng cho tăng trưởng của mycobacteria trong cơ thể sống, nhiều gen không có đối ứng ở vi khuẩn khác.
- DeJesus và cộng sự cho thấy transposon Himar1 có thiên lệch trình tự khiến khoảng 9% vị trí TA ít cho phép chèn hơn, và hiệu chỉnh bằng mô hình Markov ẩn.
- Phân tích sau hiệu chỉnh mở rộng được kết luận thiết yếu sang gen nhỏ, RNA không mã hóa, vị trí methyl hóa và promoter.
- Kết quả gắn với điều kiện cụ thể, nhạy với nút thắt cổ chai, và mù trước sự dư thừa chức năng.
- Thư viện gộp của DeJesus và cộng sự đạt 84,3% số vị trí TA, so với 50 đến 60% ở các nghiên cứu trước.
- Dư thừa chức năng khiến TnSeq bỏ sót nhu cầu ở mức con đường chuyển hóa.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Gene thiết yếu (Essential gen) | Gene mà vi khuẩn cần | Gene cần cho tăng trưởng trong một điều kiện xác định, mặc định là môi trường chuẩn nếu không nói khác |
| Khiếm khuyết độ khỏe (Fitness defect) | Đột biến bị yếu | Độ dồi dào tương đối của một đột biến giảm so với phần còn lại của thư viện trong điều kiện đó |
| Nút thắt cổ chai (bottleneck) | Ít vi khuẩn | Sự thu hẹp kích thước quần thể làm mất ngẫu nhiên các thành viên thư viện, trông giống như chọn lọc |

## Đọc thêm

- Sassetti CM, Rubin EJ. Genetic requirements for mycobacterial survival during infection. *Proc Natl Acad Sci U S A* 2003. [PMID 14569030](https://pubmed.ncbi.nlm.nih.gov/14569030/) · [DOI](https://doi.org/10.1073/pnas.2134250100)
- DeJesus MA và cộng sự. Comprehensive essentiality analysis of the Mycobacterium tuberculosis genome via saturating transposon mutagenesis. *mBio* 2017. [PMID 28096490](https://pubmed.ncbi.nlm.nih.gov/28096490/) · [DOI](https://doi.org/10.1128/mBio.02133-16)
- Kalam H và cộng sự. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Torres M và cộng sự. Shedding light on bacteria-host interactions with the aid of TnSeq approaches. *mBio* 2024. [PMID 38722161](https://pubmed.ncbi.nlm.nih.gov/38722161/) · [DOI](https://doi.org/10.1128/mbio.00390-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11237515/)
- Silva M và cộng sự. Essential redundancies fuel Mycobacterium tuberculosis adaptation to the host. *PLoS Pathog* 2025. [PMID 41348814](https://pubmed.ncbi.nlm.nih.gov/41348814/) · [DOI](https://doi.org/10.1371/journal.ppat.1013749) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12680188/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Nolan LM và cộng sự. Throwing a spotlight on genomic dark matter: The power and potential of transposon-insertion sequencing. *J Biol Chem* 2025. [PMID 40378959](https://pubmed.ncbi.nlm.nih.gov/40378959/) · [DOI](https://doi.org/10.1016/j.jbc.2025.110231) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12173739/)
