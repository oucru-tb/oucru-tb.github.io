# Đột biến bù trừ và khả năng sinh tồn

> Kháng thuốc khiến vi khuẩn phải trả giá, cho đến khi một đột biến thứ hai trả thay.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-03
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Đột biến kháng thuốc thường làm hỏng một thứ gì đó mà vi khuẩn cần. Đột biến *rpoB* S450L nằm trong enzyme RNA polymerase, enzyme phiên mã mọi gen. Một chủng mang đột biến này lẽ ra phải phát triển chậm hơn và lây truyền kém hơn các chủng nhạy thuốc bên cạnh.

Đã có lúc người ta hy vọng như vậy: lao kháng thuốc sẽ tự giới hạn, vì kháng thuốc phải trả giá bằng khả năng sinh tồn. Thực tế đã không diễn ra như thế, và lý do là nội dung của bài này.

## Khái niệm

### Cái giá về khả năng sinh tồn, và cách nó được bù lại

**Cái giá về khả năng sinh tồn** là mức giảm tốc độ phát triển, khả năng sống sót hoặc khả năng lây truyền mà một đột biến gây ra. Các nghiên cứu ban đầu cho thấy đột biến kháng thuốc ở *M. tuberculosis* thực sự phải trả giá như vậy ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)).

**Đột biến bù trừ** là đột biến thứ hai, ở vị trí khác trong hệ gen, khôi phục chức năng mà không làm mất tính kháng thuốc. Cặp đột biến kinh điển:

| Đột biến | Vị trí | Tác dụng |
| --- | --- | --- |
| *rpoB* S450L | tiểu đơn vị beta của RNA polymerase | kháng rifampicin, phiên mã bị suy giảm |
| Thay thế ở *rpoC* hoặc *rpoA* | các tiểu đơn vị khác của cùng enzyme | khôi phục chức năng polymerase, tính kháng thuốc không đổi |

Khi đó chủng kháng thuốc gần như có khả năng sinh tồn ngang chủng nhạy thuốc, và bất lợi chọn lọc vốn được kỳ vọng kiềm chế nó biến mất. Bù trừ là một dạng **tương tác gen (epistasis)**: tác dụng của đột biến thứ hai hoàn toàn phụ thuộc vào sự có mặt của đột biến thứ nhất.

### Vì sao điều này quan trọng với lây truyền

Các chủng kháng thuốc đã được bù trừ vẫn lây truyền. Việc xuất hiện đột biến bù trừ sau các đột biến gây kháng thuốc như *rpoB* S450L đã được liên hệ với tỷ lệ lây truyền cao hơn, và các đột biến bù trừ được cho là tác động thông qua thay đổi cấu trúc của phức hợp polymerase ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)).

Có hai hệ quả về cách lao kháng thuốc vận hành như một dịch bệnh:

- **Kháng thuốc tiên phát, chứ không phải kháng thuốc mắc phải, chiếm ưu thế ở nơi bù trừ phổ biến.** Phần lớn người bệnh lao đa kháng (MDR-TB) ở vùng gánh nặng cao đã nhiễm sẵn chủng kháng thuốc; họ không tạo ra kháng thuốc trong quá trình điều trị của chính mình.
- **Kiểm soát lao kháng thuốc là vấn đề kiểm soát nhiễm khuẩn không kém gì vấn đề tuân thủ điều trị.** Quy kháng thuốc cho việc tuân thủ kém là đọc sai dịch tễ học ở nơi có các chủng đã được bù trừ lưu hành.

Các đột biến *rpoC* Lys71Asn và Glu49Gly có mặt ở những chủng dòng Beijing cho kết quả bất đồng mô tả trong bài 05-11, bên cạnh các đột biến kháng thuốc trên *rpoB* của chúng ([Chen 2026](https://doi.org/10.1128/spectrum.03261-25)). Bù trừ nhìn thấy được trong dữ liệu giải trình tự thường quy, nếu quy trình phân tích có báo cáo.

```media
{"items": [{"kind": "image", "src": "media/compensatory-mutation-positions.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13055236/", "title": "Vị trí các đột biến được cho là bù trừ ở rpoA, rpoB và rpoC trên 206 chủng lao kháng rifampicin tại Hồ Nam, Trung Quốc", "note": "Số chủng mang đột biến ở rpoC (44) nhiều hơn hẳn rpoB (11) và rpoA (8). Trong nghiên cứu này, chủng có đột biến bù trừ không tạo cụm lây truyền nhiều hơn (21,7% so với 32,8%, P = 0,113). Bằng chứng về lây truyền vì vậy chưa thống nhất.", "credit": "He W et al., Microbiol Spectr 2026;14:e0259725, Figure 2. CC BY 4.0.", "w": 787, "h": 460}]}
```

### Dòng 2 và câu hỏi về khả năng sinh tồn

Dòng 2, tức dòng Đông Á hay Beijing, liên quan đến độc lực cao, khả năng lây truyền tăng và sự lan rộng của các chủng lao đa kháng ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)). Việc dòng 2 có dễ thu nhận đột biến bù trừ hơn hay chỉ đơn giản có nhiều cơ hội hơn vì lưu hành ở nơi kháng thuốc phổ biến thì vẫn chưa ngã ngũ. Mối liên quan trong dữ liệu quan sát không tách bạch được hai khả năng này, và việc lấy mẫu ở vùng gánh nặng cao không đồng đều.

Bức tranh tiến hóa rộng hơn cho thấy khác biệt giữa các dòng trong phức hợp *M. tuberculosis* phản ánh lịch sử sinh thái và nhân khẩu lâu dài không kém gì bất kỳ đặc tính di truyền đơn lẻ nào ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Nên hiểu câu "dòng 2 lây truyền mạnh hơn" là một mối liên quan thống kê được ghi nhận ở nhiều bối cảnh, không phải một cơ chế đã được khẳng định cho từng chủng cụ thể.

### Xử trí thế nào khi phiếu kết quả có đột biến bù trừ

Đột biến bù trừ không làm thay đổi phác đồ. Nó làm thay đổi cách diễn giải:

- Nó cho thấy tình trạng kháng thuốc đã **hình thành ổn định**, không phải sai lệch mới phát sinh trong phòng xét nghiệm.
- Nó làm tăng khả năng chủng này là **chủng lây truyền chứ không phải mắc phải**, khiến việc điều tra người tiếp xúc quan trọng hơn.
- Nó phản bác kỳ vọng rằng quần thể kháng thuốc sẽ bị lấn át nếu bỏ áp lực thuốc.

### Bù trừ ngoài *rpoA* và *rpoC*

Đột biến S450L khiến RNA polymerase tạm dừng và kết thúc phiên mã quá mức. Đột biến ở **NusG** làm giảm tạm dừng và khôi phục tốc độ phát triển của vi khuẩn mang S450L; các đột biến này đang được chọn lọc dương trên chủng lâm sàng ([Eckartt 2024](https://doi.org/10.1038/s41586-024-07206-5)). Phát hiện này cung cấp cơ chế cho khái niệm "thiệt hại về khả năng sinh tồn", vốn trước đây chủ yếu được đo bằng tốc độ mọc.

Với isoniazid, một nghiên cứu nhỏ gợi ý đột biến ở vùng 5' của *sodA* có thể bù cho *katG* S315T ([Bastolla 2025](https://doi.org/10.1093/gbe/evaf120)); xem bài 05-02.

### Dữ liệu tại Việt Nam

Trên 173 chủng kháng rifampicin hoặc isoniazid thu thập năm 2009, trong đó 123 chủng đa kháng ([Nguyen 2025](https://doi.org/10.1111/tmi.14104)):

- **19,5%** chủng đa kháng mang đột biến bù trừ ở *rpoA*, *rpoB* hoặc *rpoC*.
- Tỷ lệ này là **21,1%** ở kiểu gen Bắc Kinh so với **3,3%** ở kiểu gen Đông Phi - Ấn Độ (tỷ số chênh 7,7; KTC 95% 1,0 đến 61,2). Khoảng tin cậy rất rộng.
- Chủng mang S450L có đột biến *rpoA* hoặc *rpoC* nhiều hơn chủng mang đột biến *rpoB* khác (tỷ số chênh 5,4; KTC 95% 1,4 đến 21,1).

Các chủng được thu thập từ năm 2009 và được chọn theo kiểu kháng thuốc, nên không dùng các con số này làm tỷ lệ hiện hành. Một phân tích hệ gen khác tại Việt Nam cũng ghi nhận dòng Bắc Kinh là động lực chính của tiến hóa và lây truyền kháng thuốc, và các dòng khác nhau đi theo những con đường đột biến đặc trưng ([Silcocks 2023](https://doi.org/10.1128/spectrum.02562-23)).

### Miễn dịch của người bệnh là một phần của phép tính

Khả năng sinh tồn luôn gắn với một môi trường cụ thể. Các đột biến *rpoB* kém thích nghi gặp nhiều hơn ở người nhiễm HIV giai đoạn tiến triển, có thể vì áp lực miễn dịch đã yếu đi ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). Quan hệ nhân quả chưa được chứng minh, và một nghiên cứu tại Uganda không thấy khác biệt này; số liệu cụ thể có ở bài 05-03. Một đột biến "thua" trong ống nghiệm vẫn có thể gây bệnh ở người suy giảm miễn dịch.

### Nền di truyền của chủng quyết định cái giá của kháng thuốc

Cùng một đột biến kháng thuốc có thể có cái giá khác nhau tùy dòng vi khuẩn. Tổng quan của Goig dẫn một nghiên cứu tại Georgia ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)):

- Ở **dòng 2**, một số kiểu gen lao đa kháng lây truyền ngang với chủng nhạy thuốc cùng dòng. Các kiểu gen này mang S450L và có đột biến bù trừ ở RNA polymerase.
- Ở **dòng 4**, lao đa kháng luôn đi kèm giảm khả năng lây truyền.

Đột biến bù trừ còn đi kèm số lượng đột biến kháng thuốc nhiều hơn. Các tác giả cho rằng bù trừ giúp vi khuẩn nhân lên tốt hơn ngay trong cơ thể người bệnh, nhờ đó có thêm cơ hội tích lũy kháng thuốc ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Một giả thuyết khác là dòng 2 có tốc độ đột biến cao hơn, nhưng các thí nghiệm kiểm tra cho kết quả trái ngược nhau.

Về thứ tự, kháng isoniazid thường xuất hiện trước kháng rifampicin. Với các thuốc khác, thứ tự khó dự đoán hơn ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)).

### Kiểu gen Bắc Kinh và tái phát tại Hà Nội

Một nghiên cứu theo dõi 430 người bệnh lao phổi mới tại Hà Nội, thu nhận từ 2007 đến 2009 ([Hang 2015](https://doi.org/10.1016/j.tube.2015.02.040)):

| Kiểu gen | Tái phát trong thời gian theo dõi |
| --- | --- |
| Bắc Kinh hiện đại | 9 trong 80 (11,3%) |
| Bắc Kinh cổ | 13 trong 143 (9,1%) |
| Không phải Bắc Kinh | 6 trong 165 (3,6%) |

Sau khi hiệu chỉnh theo kháng thuốc, kiểu gen Bắc Kinh hiện đại vẫn liên quan đến tái phát (tỷ số nguy cơ 3,29; KTC 95% 1,17 đến 9,27). Kháng rifampicin liên quan đến **thất bại điều trị** (tỷ số chênh hiệu chỉnh 6,64; KTC 95% 1,48 đến 29,73).

Cần đọc các số liệu này thận trọng. Số ca tái phát ít, nên khoảng tin cậy rộng. Nghiên cứu không phân biệt tái phát do vi khuẩn cũ với nhiễm chủng mới. Phác đồ khi đó dài 8 tháng và chỉ có rifampicin trong 2 tháng đầu, khác với phác đồ hiện nay.

## Trong thực tế

Một phiếu kết quả giải trình tự trên người bệnh mới, chưa từng điều trị, cho thấy *rpoB* S450L kèm *rpoC* G594E, dòng 2.

Cách đọc như sau. Người bệnh mắc lao đa kháng tiên phát: họ đã nhiễm một chủng kháng thuốc chứ không tự tạo ra nó. Đột biến bù trừ cho thấy chủng này có khả năng sinh tồn tốt và lây truyền được, nên điều tra người tiếp xúc là ưu tiên và không nên trì hoãn. Và không phần nào trong kết quả này được đọc như là người bệnh tuân thủ điều trị kém, vì họ còn chưa được điều trị.

## Ý chính

- Đột biến kháng thuốc thường phải trả giá về khả năng sinh tồn, điều lẽ ra giới hạn sự lan rộng của các chủng kháng thuốc.
- Đột biến bù trừ, thường ở *rpoC* hoặc *rpoA* đối với kháng thuốc do *rpoB*, khôi phục chức năng mà không làm mất tính kháng thuốc.
- Các chủng đã được bù trừ vẫn lây truyền, nên kháng thuốc tiên phát chiếm ưu thế ở nơi bù trừ phổ biến.
- Bù trừ là tương tác gen: tác dụng của đột biến thứ hai phụ thuộc vào đột biến thứ nhất, đó là lý do danh mục xếp loại từng đột biến không nắm bắt được hiện tượng này.
- Đột biến bù trừ không làm thay đổi phác đồ; nó làm thay đổi mức ưu tiên dành cho điều tra người tiếp xúc.
- Đột biến ở NusG cũng bù trừ cho kháng rifampicin; chỉ xét *rpoA* và *rpoC* là chưa đủ.
- Trong một bộ chủng tại Việt Nam năm 2009, 19,5% chủng đa kháng mang đột biến bù trừ, nhiều hơn ở kiểu gen Bắc Kinh.
- Cái giá của kháng thuốc phụ thuộc vào dòng vi khuẩn: tại Georgia, một số chủng đa kháng dòng 2 lây truyền ngang chủng nhạy, còn dòng 4 thì giảm.

## Tự kiểm tra

```quiz
[
 {"q": "Đột biến bù trừ làm gì?", "options": ["Đảo ngược đột biến kháng thuốc, làm chủng trở lại nhạy", "Bù lại chức năng bị hỏng mà vẫn giữ tính kháng thuốc", "Gây kháng thêm một thuốc thứ hai cùng nhóm với thuốc cũ", "Sửa chữa ADN bị thuốc làm hỏng để vi khuẩn sống sót"], "answer": 1, "explain": "Với kháng thuốc do rpoB, đột biến bù trừ thường nằm ở rpoC hoặc rpoA, các tiểu đơn vị khác của cùng enzyme polymerase."},
 {"q": "Vì sao bù trừ làm thay đổi cách lao kháng thuốc lan rộng?", "options": ["Vì làm vi khuẩn kháng thêm nhiều thuốc khác cùng lúc", "Vì giúp chủng kháng lây truyền tốt như chủng nhạy", "Vì làm bệnh nhẹ hơn nên người bệnh không đi khám", "Vì rút ngắn thời gian từ lúc nhiễm tới lúc phát bệnh"], "answer": 1, "explain": "Khi đó kháng thuốc tiên phát chiếm ưu thế: phần lớn người bệnh nhiễm sẵn chủng kháng thuốc chứ không tự tạo ra nó. Đột biến bù trừ xóa bỏ bất lợi về khả năng sinh tồn của chủng kháng."},
 {"q": "Một người bệnh chưa từng điều trị có rpoB S450L kèm rpoC G594E. Điều gì rút ra?", "options": ["Tuân thủ điều trị kém gây ra kháng thuốc; cần giám sát uống thuốc", "Đây là kháng thuốc tiên phát; cần ưu tiên điều tra tiếp xúc", "Kết quả là lỗi xét nghiệm; cần lấy mẫu mới và làm lại", "Đột biến rpoC khôi phục tính nhạy; vẫn dùng được rifampicin"], "answer": 1, "explain": "Người bệnh chưa từng được điều trị, nên kháng thuốc không thể mắc phải trong quá trình điều trị của chính họ."},
 {"q": "Vì sao danh mục xếp loại từng đột biến không nắm bắt được hiện tượng bù trừ?", "options": ["Vì đột biến bù trừ quá hiếm nên không đủ số liệu", "Vì tác dụng của nó phụ thuộc vào đột biến đi trước", "Vì đột biến bù trừ luôn nằm ngoài vùng mã hóa", "Vì giải trình tự không phát hiện được loại này"], "answer": 1, "explain": "Một thay thế ở rpoC đứng riêng thì ít ý nghĩa; đi cùng rpoB S450L thì có nghĩa là một chủng kháng thuốc có khả năng sinh tồn tốt và lây truyền được. Hiện tượng này gọi là tương tác gen (epistasis)."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Cái giá về khả năng sinh tồn", "back": "Mức giảm khả năng phát triển, sống sót hoặc lây truyền mà một đột biến gây ra. Phần lớn đột biến kháng thuốc đều phải trả giá này."},
 {"front": "Đột biến bù trừ", "back": "Đột biến thứ hai ở vị trí khác trong hệ gen, khôi phục chức năng mà không làm mất tính kháng thuốc. Với kháng thuốc do rpoB, đột biến bù trừ thường nằm ở rpoC hoặc rpoA."},
 {"front": "Tương tác gen (epistasis)", "back": "Tác dụng của một đột biến phụ thuộc vào sự có mặt của đột biến khác. Bù trừ là ví dụ rõ nhất trong bệnh lao, và nằm ngoài phạm vi của danh mục xếp loại từng đột biến."},
 {"front": "Kháng thuốc tiên phát", "back": "Tình trạng kháng thuốc đã có sẵn ở chủng gây bệnh cho người bệnh, khác với kháng thuốc mắc phải trong quá trình điều trị của chính người đó."},
 {"front": "Dòng 2", "back": "Dòng Đông Á hay Beijing, ở nhiều bối cảnh có liên quan đến khả năng lây truyền cao hơn và sự lan rộng của các chủng lao đa kháng."},
 {"front": "NusG", "back": "Yếu tố phiên mã. Đột biến tại mặt tiếp xúc với RNA polymerase làm giảm tạm dừng và bù trừ cho S450L."}
]
```

## Đọc thêm

- Atavliyeva S và cộng sự. Genetic diversity, evolution and drug resistance of Mycobacterium tuberculosis lineage 2. *Front Microbiol* 2024. [PMID 38827149](https://pubmed.ncbi.nlm.nih.gov/38827149/) · [DOI](https://doi.org/10.3389/fmicb.2024.1384791)
- Chen Y-L và cộng sự. Phenotypic discordance in rifampicin resistance detection among Mycobacterium tuberculosis isolates from China: insights from whole-genome sequencing and a structured literature review. *Microbiol Spectr* 2026. [PMID 42405793](https://pubmed.ncbi.nlm.nih.gov/42405793/) · [DOI](https://doi.org/10.1128/spectrum.03261-25)
- Goig GA và cộng sự. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Eckartt KA và cộng sự. Compensatory evolution in NusG improves fitness of drug-resistant M. tuberculosis. *Nature* 2024. [PMID 38509362](https://pubmed.ncbi.nlm.nih.gov/38509362/) · [DOI](https://doi.org/10.1038/s41586-024-07206-5)
- Bastolla U và cộng sự. Fitness Effect of the Isoniazid Resistance Mutation S315T of the Catalase-Peroxidase Enzyme KatG of Mycobacterium tuberculosis. *Genome Biol Evol* 2025. [PMID 40580943](https://pubmed.ncbi.nlm.nih.gov/40580943/) · [DOI](https://doi.org/10.1093/gbe/evaf120)
- Nguyen QH và cộng sự. Multi-drug resistance and compensatory mutations in Mycobacterium tuberculosis in Vietnam. *Trop Med Int Health* 2025. [PMID 40078052](https://pubmed.ncbi.nlm.nih.gov/40078052/) · [DOI](https://doi.org/10.1111/tmi.14104)
- Silcocks M và cộng sự. Evolution and transmission of antibiotic resistance is driven by Beijing lineage *Mycobacterium tuberculosis* in Vietnam. *Microbiol Spectr* 2023. [PMID 37971428](https://pubmed.ncbi.nlm.nih.gov/37971428/) · [DOI](https://doi.org/10.1128/spectrum.02562-23)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812)
- Hang NTL và cộng sự. Sublineages of Mycobacterium tuberculosis Beijing genotype strains and unfavorable outcomes of anti-tuberculosis treatment. *Tuberculosis (Edinb)* 2015. [PMID 25732626](https://pubmed.ncbi.nlm.nih.gov/25732626/) · [DOI](https://doi.org/10.1016/j.tube.2015.02.040)
