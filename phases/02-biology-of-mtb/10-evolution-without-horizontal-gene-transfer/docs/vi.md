# Tiến hóa không có chuyển gene ngang

> Nó không vay được kháng thuốc, nên phải tự phát minh, ở mọi người bệnh, mọi lần.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần học trước:** 02-04
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

*Staphylococcus aureus* nhặt một gene kháng thuốc từ hàng xóm và thành MRSA chỉ sau một đêm. *Klebsiella* trao đổi carbapenemase qua plasmid. *M. tuberculosis* không làm gì trong số đó, vậy mà XDR-TB (lao siêu kháng) thuốc vẫn tồn tại. Làm sao một vi khuẩn không vay mượn được lại kháng được mọi thứ?

## Khái niệm

MTBC là **clonal (dòng vô tính)**. Không có chuyển gene ngang đáng kể giữa các chủng: không plasmid tiếp hợp mang gene kháng thuốc, không biến nạp, không tải nạp nào có ý nghĩa thực tế. Bộ gen của mỗi chủng là bản sao trực tiếp của chủng mẹ, cộng thêm các đột biến xảy ra trong khoảng giữa.

Ba hệ quả đi theo, và chúng xuyên suốt mọi thứ khác trong genomics bệnh lao.

**1. Cái cây là có thật.** Vì các nhánh không bao giờ nhập lại, cây phát sinh loài của MTBC là một gia phả thật sự, không phải một mạng lưới. Đó là lý do việc gán lineage ổn định và SNP distance (khoảng cách SNP) có ý nghĩa: hai chủng cách nhau bốn khác biệt thật sự có chung một tổ tiên gần.

**2. Kháng thuốc phải được phát minh lại mỗi lần, ở từng người bệnh.** Không có gene kháng thuốc nào để vay. Mọi đột biến kháng thuốc đều xuất hiện ngẫu nhiên trong quần thể vi khuẩn bên trong một người, rồi được thuốc chọn lọc. Đó là lý do kháng thuốc gắn chặt với tiền sử điều trị, mức phơi nhiễm thuốc và tải lượng vi khuẩn, và vì sao kháng thuốc "nguyên phát" nghĩa là vi khuẩn của người khác đã phát minh sẵn rồi.

**3. Mất đoạn là dấu ấn vĩnh viễn.** Một vùng đã mất không thể xin lại từ hàng xóm. Đó là lý do các region of difference hoạt động như một cây phả hệ, và vì sao spoligotyping làm việc được.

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
{"prompt": "Ghép mỗi quan sát với cơ chế giải thích nó.", "pairs": [["Gán lineage ổn định và không mơ hồ", "Không tái tổ hợp, nên các nhánh không bao giờ nhập lại"], ["XDR-TB thuốc hình thành ở một người bệnh trong vài tháng", "Đột biến từng bước dưới áp lực chọn lọc của thuốc"], ["Nhiều khác biệt giữa các chủng có ảnh hưởng chức năng", "Chọn lọc thanh lọc yếu cộng với trôi dạt di truyền"], ["Một chủng kháng thuốc bắt đầu lây lan tốt", "Đột biến bù trừ khôi phục độ khỏe"], ["Một vùng khác biệt đã mất không bao giờ quay lại", "Không có chuyển gene ngang để khôi phục nó"]]}
```

## Trong thực tế

- **Điều tra ổ dịch.** SNP distance diễn giải được thành thời gian kể từ tổ tiên chung chính vì không có tái tổ hợp. Ngược lại, ở *Streptococcus pneumoniae*, tái tổ hợp làm phép tính tương tự trở nên không an toàn.
- **Dự đoán kháng thuốc.** Giải trình tự dự đoán được kháng thuốc chỉ từ đột biến trên nhiễm sắc thể. Không có plasmid nào để bỏ sót.
- **Kiểm soát nhiễm khuẩn.** Kháng thuốc không lan ngang giữa các loài hay các chủng trong một khoa. Nó lan theo cách chậm: người này lây cho người kia một chủng vốn đã kháng.
- **Khi đọc cây phát sinh loài.** Nếu một chủng nằm ở vị trí lạ trên cây, hãy nghi tạp nhiễm hoặc nhiễm hỗn hợp trước khi nghi tái tổ hợp.

## Ý chính

- MTBC không có chuyển gene ngang đáng kể, nên hoàn toàn là dòng vô tính.
- Cây phát sinh loài là gia phả thật, nhờ đó SNP distance và việc gán lineage mới diễn giải được.
- Kháng thuốc phải xuất hiện mới ở từng người bệnh bằng đột biến, rồi được thuốc chọn lọc.
- Trôi dạt và chọn lọc thanh lọc yếu, chứ không chỉ thích nghi, định hình phần lớn sự đa dạng giữa các chủng.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| Clonal (dòng vô tính) | Giống hệt nhau cả | Di truyền theo dòng, không tái tổ hợp, nên các nhánh không nhập lại |
| Purifying selection (chọn lọc thanh lọc) | Chọn lọc tự nhiên | Việc loại bỏ đột biến có hại; yếu bất thường ở MTBC |
| Đột biến bù trừ | Đột biến kháng thuốc thứ hai | Đột biến khôi phục độ khỏe đã mất vì đột biến kháng thuốc |

## Đọc thêm

- Hershberg R và cộng sự. High functional diversity in Mycobacterium tuberculosis driven by genetic drift and human demography. *PLoS Biol* 2008. [PMID 19090620](https://pubmed.ncbi.nlm.nih.gov/19090620/) · [DOI](https://doi.org/10.1371/journal.pbio.0060311)
- Comas I và cộng sự. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)
- Eldholm V và cộng sự. Evolution of extensively drug-resistant Mycobacterium tuberculosis from a susceptible ancestor in a single patient. *Genome Biol* 2014. [PMID 25418686](https://pubmed.ncbi.nlm.nih.gov/25418686/) · [DOI](https://doi.org/10.1186/s13059-014-0490-3)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Goig GA và cộng sự. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Zhang H và cộng sự. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
