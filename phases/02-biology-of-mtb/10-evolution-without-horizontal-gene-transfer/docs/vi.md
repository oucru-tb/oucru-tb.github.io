# Tiến hóa không có chuyển gen ngang

> Nó không vay được kháng thuốc, nên phải tự phát minh, ở mọi người bệnh, mọi lần.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 02-04
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

*Staphylococcus aureus* nhận một gen kháng thuốc từ loài khác và trở thành MRSA. *Klebsiella* trao đổi gen carbapenemase qua plasmid. *M. tuberculosis* không có các cơ chế này, nhưng lao siêu kháng thuốc (XDR-TB) vẫn tồn tại. Bài đọc này giải thích vì sao một vi khuẩn không nhận gen từ bên ngoài vẫn có thể kháng gần như mọi thuốc.

## Khái niệm

MTBC là **dòng vô tính (clonal)**. Không có chuyển gen ngang đáng kể giữa các chủng: không plasmid tiếp hợp mang gen kháng thuốc, không biến nạp, không tải nạp nào có ý nghĩa thực tế. Bộ gen của mỗi chủng là bản sao trực tiếp của chủng mẹ, cộng thêm các đột biến phát sinh trong quá trình nhân lên.

Từ đặc điểm này có ba hệ quả, và cả ba chi phối toàn bộ lĩnh vực hệ gen học bệnh lao.

**1. Cây phả hệ phản ánh quan hệ có thật.** Vì các nhánh không bao giờ nhập lại, cây phát sinh loài của MTBC là một gia phả thật sự, không phải một mạng lưới. Vì vậy việc gán dòng (lineage) cho kết quả ổn định và khoảng cách SNP (SNP distance) có ý nghĩa sinh học: hai chủng cách nhau bốn khác biệt thực sự có chung một tổ tiên gần.

**2. Kháng thuốc phát sinh lại từ đầu ở từng người bệnh.** Không có nguồn gen kháng thuốc nào từ bên ngoài. Mọi đột biến kháng thuốc đều xuất hiện ngẫu nhiên trong quần thể vi khuẩn bên trong một người, rồi được thuốc chọn lọc. Đó là lý do kháng thuốc gắn chặt với tiền sử điều trị, mức phơi nhiễm thuốc và tải lượng vi khuẩn, và vì sao kháng thuốc "nguyên phát" có nghĩa là người bệnh nhiễm một chủng đã kháng thuốc sẵn từ người khác.

**3. Mất đoạn là dấu ấn vĩnh viễn.** Một vùng gen đã mất không thể được phục hồi từ chủng khác. Vì vậy các vùng khác biệt (region of difference) đánh dấu được quan hệ phả hệ, và kỹ thuật spoligotyping hoạt động được.

```media
{"items": [{"kind": "image", "src": "media/clonal-vs-canettii.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10906988/", "title": "Phức hợp M. tuberculosis là một cụm rất chặt so với M. canettii", "note": "Các dòng của phức hợp M. tuberculosis tập trung sát nhau vì chỉ khác nhau rất ít. Các chủng M. canettii cách xa nhau và có những đường nối đan chéo ở phần gốc, là dấu hiệu của trao đổi gen giữa các chủng.", "credit": "Orgeur M et al., FEMS Microbiol Rev 2024;48:fuae006, Figure 3. CC BY 4.0. Đã cắt, chỉ lấy phần A.", "w": 699, "h": 363}]}
```

```reveal
[
 {"q": "Vì sao mất đoạn dùng được làm dấu ấn phát sinh loài còn đột biến điểm tại vị trí kháng thuốc thì không?", "a": "Mất đoạn về cơ bản không đảo ngược và gần như không thể tái diễn y hệt, nên nó đánh dấu một sự kiện tổ tiên duy nhất. Đột biến kháng thuốc tại các điểm nóng như codon 450 của rpoB xuất hiện lặp đi lặp lại một cách độc lập, nên không nói gì về quan hệ tổ tiên."}
]
```

### Nhưng tiến hóa vẫn còn chỗ xoay xở

Tính clonal không có nghĩa là đứng yên. Có ba lực tác động:

- **Đột biến.** Tốc độ thấp, khoảng một SNP trên toàn bộ gen mỗi một đến hai năm trong cơ thể, nhưng một tổn thương có thể chứa cực kỳ nhiều trực khuẩn.
- **Chọn lọc thanh lọc yếu.** MTBC loại bỏ các đột biến hơi có hại một cách yếu bất thường. Kết hợp với nút thắt quần thể khi lây truyền, điều này nghĩa là trôi dạt di truyền gánh phần lớn sự đa dạng, và không ít trong đó có hệ quả về chức năng. Đa dạng không phải lúc nào cũng là thích nghi.
- **Tiến hóa bù trừ.** Một đột biến kháng thuốc thường phải trả giá bằng độ khỏe. Các đột biến thứ hai ở nơi khác, ví dụ ở *rpoA* hay *rpoC* sau khi có *rpoB*, khôi phục lại độ khỏe đó. Chúng không phải đột biến kháng thuốc nhưng quyết định chủng kháng thuốc có lan được hay không.

```match
{"prompt": "Ghép mỗi quan sát với cơ chế giải thích nó.", "pairs": [["Việc gán dòng ổn định và không mơ hồ", "Không tái tổ hợp, nên các nhánh không bao giờ nhập lại"], ["Lao siêu kháng thuốc hình thành ở một người bệnh trong vài tháng", "Đột biến từng bước dưới áp lực chọn lọc của thuốc"], ["Nhiều khác biệt giữa các chủng có ảnh hưởng chức năng", "Chọn lọc thanh lọc yếu cộng với trôi dạt di truyền"], ["Một chủng kháng thuốc bắt đầu lây lan tốt", "Đột biến bù trừ khôi phục độ khỏe"], ["Một vùng khác biệt đã mất không bao giờ quay lại", "Không có chuyển gen ngang để khôi phục nó"]]}
```

### Vi khuẩn thật sự thay đổi những gì trên một người bệnh

Một phân tích gộp (meta-analysis) năm 2026 cho đến nay là bức tranh rõ nhất về tiến hóa trong vật chủ. Nhóm tác giả tập hợp **5.882 bộ gen chất lượng cao từ 1.044 người bệnh**, mỗi người có nhiều hơn một chủng phân lập được giải trình tự, rồi tìm các gen bị đột biến với tần suất cao hơn nhiều so với mức ngẫu nhiên, lặp lại ở những người bệnh không liên quan với nhau. Kiểu tiến hóa hội tụ như vậy là bằng chứng mạnh của chọn lọc, không phải của trôi dạt di truyền.

Nhóm nghiên cứu xác định được **21 gen, 25 operon và 27 vùng khởi động** có mật độ đột biến cao bất thường. Danh sách này chia thành hai nhóm:

- **Kháng thuốc**, gồm các locus liên quan đến thuốc hàng một, hàng hai và các thuốc cuối cùng còn lại, cùng những gen nghi ngờ liên quan đến dung nạp thuốc như *prpR*, *fadD11*, *ndhA*, *fadE5* và operon *mce1*.
- **Độc lực**, cụ thể là các gen điều hòa (*phoR*, *whiB6*, *mycP1*) và các gen hiệu ứng (*espK*, *eccE1*) của locus ESX-1. Như vậy, vi khuẩn không chỉ né tránh thuốc mà còn điều chỉnh cách tương tác với hệ miễn dịch ngay trong một lần nhiễm.

Một kết quả có ý nghĩa lâm sàng trực tiếp: **kháng fluoroquinolone được thu nhận trong quá trình điều trị thường xuyên hơn kháng các thuốc khác**. Nhóm tác giả nêu hai cách giải thích, cả hai đều phù hợp với bối cảnh Việt Nam. Thứ nhất, fluoroquinolone được dùng theo kinh nghiệm cho nhiễm khuẩn cộng đồng, nên vi khuẩn thường tiếp xúc với thuốc trước khi có ai nghĩ đến bệnh lao. Thứ hai, tình trạng kháng thuốc dị thể với fluoroquinolone phổ biến hơn, tạo sẵn một quần thể nhỏ mang đột biến kháng để chọn lọc tác động lên.

Nghiên cứu chỉ tính các biến thể đã cố định và loại các biến thể dị hợp, nên những đột biến còn đang trên đường cố định không được đưa vào. Vì vậy, mức độ thích nghi thực tế có thể cao hơn con số đã báo cáo.

*Nguồn: Zhang H và cộng sự. In-host mutational adaptation of Mycobacterium tuberculosis complex strains during tuberculosis. 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/)*

### Vì sao dòng 2 thường xuất hiện trong các ổ dịch lao đa kháng thuốc (MDR-TB)

Tính dòng vô tính giải thích cơ chế phát sinh kháng thuốc, nhưng không giải thích vì sao một số kiểu gen lan rộng hơn các kiểu gen khác ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)).

- **Quy mô vấn đề khác nhau theo vùng.** Trên toàn cầu, khoảng 3% ca lao mới là lao đa kháng thuốc. Tuy nhiên tại một số vùng của Đông Âu và Trung Á, tỷ lệ này lên tới 40% ở ca mới chẩn đoán và 60% ở ca điều trị lại.
- **Yếu tố chính vẫn là chất lượng chương trình chống lao**, nhưng yếu tố vi khuẩn cũng góp phần. Dòng L2 nhiều lần được ghi nhận liên quan đến lao đa kháng thuốc. Một giả thuyết cho rằng L2 có tốc độ đột biến cao hơn, nhưng các nghiên cứu thực nghiệm cho kết quả trái ngược nhau. [Ford 2013](https://doi.org/10.1038/ng.2656) ghi nhận tốc độ ở dòng 2 cao hơn dòng 4, còn [Werngren và Hoffner 2003](https://doi.org/10.1128/JCM.41.4.1520-1524.2003) và [Castro 2020](https://doi.org/10.1093/molbev/msz214) không thấy chủng Beijing có tốc độ cao hơn. Một giả thuyết khác, không loại trừ giả thuyết trên, cho rằng chi phí thích nghi của đột biến kháng thuốc ở L2 thấp hơn các kiểu gen khác, nên các chủng L2 kháng thuốc vẫn duy trì được khả năng lây truyền.
- **Một số kiểu gen được đặt tên riêng vì khả năng lan rộng.** Kiểu gen W148 (L2.2.1) phân bố khắp Đông Âu và Trung Á. Các kiểu gen khác gồm chủng Central Asia Outbreak, chủng W thuộc họ Beijing trong ổ dịch lao đa kháng thuốc đầu tiên được báo cáo, kiểu gen Ural (L4.3.3) và LAM4/KZN (L4.3.3). Hiện chưa có định nghĩa chính thức cho khái niệm "kiểu gen đa kháng thuốc chiếm ưu thế", nên đây là một mô tả quan sát chứ không phải một phân loại.
- **Đo lường lây truyền có những hạn chế riêng.** Cả phương pháp phân cụm theo SNP lẫn phương pháp chiều dài nhánh tận đều phụ thuộc vào tốc độ đồng hồ phân tử và mật độ lấy mẫu của từng bối cảnh. Vì vậy, so sánh tỷ lệ phân cụm giữa các dòng hoặc giữa các nghiên cứu khác nhau cần hết sức thận trọng.
- **Một người bệnh có thể mang nhiều hơn một kiểu gen.** Đa dạng trong cùng một ký chủ bắt nguồn từ vi tiến hóa của một chủng duy nhất và từ nhiễm đa dòng, xảy ra đồng thời hoặc do bội nhiễm sau đó. Cả hai đều tạo ra tín hiệu hỗn hợp trên dữ liệu giải trình tự, nhưng cần được diễn giải lâm sàng theo hai hướng khác nhau.

### Thay đổi cấu trúc hệ gen: phần mà phân tích SNP không thấy

Không có chuyển gen ngang không có nghĩa là các chủng chỉ khác nhau ở từng nucleotide. Một phân tích hệ gen hoàn chỉnh của 151 chủng tìm thấy 2.601 vùng biến đổi, tổng cộng 1,3 triệu cặp base. Trong đó, trình tự chèn IS6110 chiếm 455.000 cặp base ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Trong điều kiện nuôi cấy tạo màng sinh học, vi khuẩn còn chọn lọc được các đoạn lặp lớn khoảng 120.000 cặp base.

Giải trình tự đoạn đọc ngắn thường bỏ qua các vùng này vì không gióng được chính xác. Vì vậy, hai chủng "cách nhau 0 SNP" vẫn có thể khác nhau về cấu trúc hệ gen.

### Đột biến kháng thuốc phụ thuộc vào nền di truyền

Tác động của một đột biến kháng thuốc lên khả năng lây truyền thay đổi theo nền di truyền của chủng. Hiện tượng này gọi là tương tác át chế gen (epistasis). Nghiên cứu tại Georgia, trước đây là điểm nóng của lao đa kháng thuốc, cho thấy ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)):

- Ở dòng 2, một số kiểu gen đa kháng thuốc lây truyền **tương đương** các chủng dòng 2 nhạy cảm.
- Ở dòng 4, đa kháng thuốc luôn đi kèm **giảm** khả năng lây truyền.
- Các kiểu gen lây truyền tốt thường mang đột biến *rpoB* S450L, vốn ít làm giảm khả năng sinh trưởng trong phòng thí nghiệm, cùng với đột biến bù trừ ở RNA polymerase.

Ở Ấn Độ, phần lớn ca lao do dòng 1 và dòng 3 gây ra, nhưng phần lớn ca lao đa kháng thuốc lại gắn với dòng 2. Hiện chưa rõ dòng 2 và dòng 4 có đặc tính sinh học thuận lợi cho đa kháng thuốc hay chỉ do hoàn cảnh lịch sử và giám sát chưa đầy đủ ở nơi khác.

### Tiến hóa trong một người bệnh diễn ra theo từng vùng

Các ổ vi khuẩn trong phổi ít trộn lẫn với nhau. Trên khỉ được gây nhiễm bằng các chủng có gắn mã vạch, mỗi u hạt (granuloma) phát triển gần như độc lập. Vì vậy, trôi dạt di truyền có vai trò lớn trong từng ổ, và một mẫu đờm chỉ phản ánh những tổn thương thông với đường thở. Lao ngoài phổi, kể cả lao màng não, không lây sang người khác nên được xem là ngõ cụt tiến hóa.

## Trong thực tế

- **Điều tra ổ dịch.** Khoảng cách SNP quy đổi được thành thời gian kể từ tổ tiên chung chính vì không có tái tổ hợp. Ngược lại, ở *Streptococcus pneumoniae*, tái tổ hợp làm cho phép tính tương tự không còn tin cậy.
- **Dự đoán kháng thuốc.** Giải trình tự dự đoán được kháng thuốc chỉ từ đột biến trên nhiễm sắc thể. Không có plasmid nào để bỏ sót.
- **Kiểm soát nhiễm khuẩn.** Kháng thuốc không lan ngang giữa các loài hay các chủng trong một khoa. Kháng thuốc lan theo con đường chậm hơn: người bệnh lây cho người khác một chủng vốn đã kháng thuốc.
- **Khi đọc cây phát sinh loài.** Nếu một chủng nằm ở vị trí bất thường trên cây, cần nghĩ đến tạp nhiễm hoặc nhiễm hỗn hợp trước khi nghĩ đến tái tổ hợp.

## Ý chính

- MTBC không có chuyển gen ngang đáng kể, nên hoàn toàn là dòng vô tính.
- Cây phát sinh loài là gia phả thật, nhờ đó khoảng cách SNP và việc gán dòng mới diễn giải được.
- Kháng thuốc phải xuất hiện mới ở từng người bệnh bằng đột biến, rồi được thuốc chọn lọc.
- Trôi dạt và chọn lọc thanh lọc yếu, chứ không chỉ thích nghi, định hình phần lớn sự đa dạng giữa các chủng.
- Cùng một đột biến kháng thuốc có thể làm giảm khả năng lây truyền ở dòng này nhưng không làm giảm ở dòng khác.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| Dòng vô tính (clonal) | Giống hệt nhau cả | Di truyền theo dòng, không tái tổ hợp, nên các nhánh không nhập lại |
| Chọn lọc thanh lọc (Purifying selection) | Chọn lọc tự nhiên | Việc loại bỏ đột biến có hại; yếu bất thường ở MTBC |
| Đột biến bù trừ | Đột biến kháng thuốc thứ hai | Đột biến khôi phục độ khỏe đã mất vì đột biến kháng thuốc |

## Đọc thêm

- Hershberg R và cộng sự. High functional diversity in Mycobacterium tuberculosis driven by genetic drift and human demography. *PLoS Biol* 2008. [PMID 19090620](https://pubmed.ncbi.nlm.nih.gov/19090620/) · [DOI](https://doi.org/10.1371/journal.pbio.0060311)
- Comas I và cộng sự. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)
- Eldholm V và cộng sự. Evolution of extensively drug-resistant Mycobacterium tuberculosis from a susceptible ancestor in a single patient. *Genome Biol* 2014. [PMID 25418686](https://pubmed.ncbi.nlm.nih.gov/25418686/) · [DOI](https://doi.org/10.1186/s13059-014-0490-3)
- Ford CB và cộng sự. Mycobacterium tuberculosis mutation rate estimates from different lineages predict substantial differences in the emergence of drug-resistant tuberculosis. *Nat Genet* 2013. [PMID 23749189](https://pubmed.ncbi.nlm.nih.gov/23749189/) · [DOI](https://doi.org/10.1038/ng.2656)
- Werngren J, Hoffner SE. Drug-susceptible Mycobacterium tuberculosis Beijing genotype does not develop mutation-conferred resistance to rifampin at an elevated rate. *J Clin Microbiol* 2003. [PMID 12682139](https://pubmed.ncbi.nlm.nih.gov/12682139/) · [DOI](https://doi.org/10.1128/JCM.41.4.1520-1524.2003)
- Castro RAD và cộng sự. The Genetic Background Modulates the Evolution of Fluoroquinolone-Resistance in Mycobacterium tuberculosis. *Mol Biol Evol* 2020. [PMID 31532481](https://pubmed.ncbi.nlm.nih.gov/31532481/) · [DOI](https://doi.org/10.1093/molbev/msz214)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Goig GA và cộng sự. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Zhang H và cộng sự. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
