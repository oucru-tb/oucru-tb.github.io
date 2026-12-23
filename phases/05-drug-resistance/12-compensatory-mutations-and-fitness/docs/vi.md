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

### Dòng 2 và câu hỏi về khả năng sinh tồn

Dòng 2, tức dòng Đông Á hay Beijing, liên quan đến độc lực cao, khả năng lây truyền tăng và sự lan rộng của các chủng lao đa kháng ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)). Việc dòng 2 có dễ thu nhận đột biến bù trừ hơn hay chỉ đơn giản có nhiều cơ hội hơn vì lưu hành ở nơi kháng thuốc phổ biến thì vẫn chưa ngã ngũ. Mối liên quan trong dữ liệu quan sát không tách bạch được hai khả năng này, và việc lấy mẫu ở vùng gánh nặng cao không đồng đều.

Bức tranh tiến hóa rộng hơn cho thấy khác biệt giữa các dòng trong phức hợp *M. tuberculosis* phản ánh lịch sử sinh thái và nhân khẩu lâu dài không kém gì bất kỳ đặc tính di truyền đơn lẻ nào ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Nên hiểu câu "dòng 2 lây truyền mạnh hơn" là một mối liên quan thống kê được ghi nhận ở nhiều bối cảnh, không phải một cơ chế đã được khẳng định cho từng chủng cụ thể.

### Xử trí thế nào khi phiếu kết quả có đột biến bù trừ

Đột biến bù trừ không làm thay đổi phác đồ. Nó làm thay đổi cách diễn giải:

- Nó cho thấy tình trạng kháng thuốc đã **hình thành ổn định**, không phải sai lệch mới phát sinh trong phòng xét nghiệm.
- Nó làm tăng khả năng chủng này là **chủng lây truyền chứ không phải mắc phải**, khiến việc điều tra người tiếp xúc quan trọng hơn.
- Nó phản bác kỳ vọng rằng quần thể kháng thuốc sẽ bị lấn át nếu bỏ áp lực thuốc.

## Trong thực tế

Một phiếu kết quả giải trình tự trên người bệnh mới, chưa từng điều trị, cho thấy *rpoB* S450L kèm *rpoC* G594E, dòng 2.

Cách đọc như sau. Người bệnh mắc lao đa kháng tiên phát: họ đã nhiễm một chủng kháng thuốc chứ không tự tạo ra nó. Đột biến bù trừ cho thấy chủng này có khả năng sinh tồn tốt và lây truyền được, nên điều tra người tiếp xúc là ưu tiên và không nên trì hoãn. Và không phần nào trong kết quả này được đọc như là người bệnh tuân thủ điều trị kém, vì họ còn chưa được điều trị.

## Ý chính

- Đột biến kháng thuốc thường phải trả giá về khả năng sinh tồn, điều lẽ ra giới hạn sự lan rộng của các chủng kháng thuốc.
- Đột biến bù trừ, thường ở *rpoC* hoặc *rpoA* đối với kháng thuốc do *rpoB*, khôi phục chức năng mà không làm mất tính kháng thuốc.
- Các chủng đã được bù trừ vẫn lây truyền, nên kháng thuốc tiên phát chiếm ưu thế ở nơi bù trừ phổ biến.
- Bù trừ là tương tác gen: tác dụng của đột biến thứ hai phụ thuộc vào đột biến thứ nhất, đó là lý do danh mục xếp loại từng đột biến không nắm bắt được hiện tượng này.
- Đột biến bù trừ không làm thay đổi phác đồ; nó làm thay đổi mức ưu tiên dành cho điều tra người tiếp xúc.

## Tự kiểm tra

```quiz
[
 {"q": "Đột biến bù trừ làm gì?", "options": ["Đảo ngược đột biến kháng thuốc", "Khôi phục chức năng bị đột biến kháng thuốc làm hỏng trong khi vẫn giữ tính kháng thuốc", "Gây kháng thêm một thuốc thứ hai", "Sửa chữa ADN"], "answer": 1, "explain": "Với kháng thuốc do rpoB, đột biến bù trừ thường nằm ở rpoC hoặc rpoA, các tiểu đơn vị khác của cùng enzyme polymerase."},
 {"q": "Vì sao bù trừ làm thay đổi cách lao kháng thuốc lan rộng?", "options": ["Vì làm vi khuẩn kháng thêm nhiều thuốc", "Vì loại bỏ bất lợi về khả năng sinh tồn, nên chủng kháng thuốc lây truyền tốt như chủng nhạy thuốc", "Vì làm bệnh nhẹ hơn", "Vì rút ngắn thời gian ủ bệnh"], "answer": 1, "explain": "Khi đó kháng thuốc tiên phát chiếm ưu thế: phần lớn người bệnh nhiễm sẵn chủng kháng thuốc chứ không tự tạo ra nó."},
 {"q": "Một người bệnh chưa từng điều trị có rpoB S450L kèm rpoC G594E. Điều gì rút ra?", "options": ["Tuân thủ điều trị kém đã gây ra kháng thuốc", "Đây là kháng thuốc tiên phát ở một chủng có khả năng sinh tồn tốt và lây truyền được, nên điều tra người tiếp xúc là ưu tiên", "Kết quả là lỗi xét nghiệm", "Phác đồ nên có rifampicin"], "answer": 1, "explain": "Người bệnh chưa từng được điều trị, nên kháng thuốc không thể mắc phải trong quá trình điều trị của chính họ."},
 {"q": "Vì sao danh mục xếp loại từng đột biến không nắm bắt được hiện tượng bù trừ?", "options": ["Vì đột biến bù trừ quá hiếm", "Vì tác dụng của đột biến thứ hai phụ thuộc vào đột biến thứ nhất, tức là tương tác gen", "Vì chúng nằm ngoài vùng mã hóa", "Vì giải trình tự không phát hiện được chúng"], "answer": 1, "explain": "Một thay thế ở rpoC đứng riêng thì ít ý nghĩa; đi cùng rpoB S450L thì có nghĩa là một chủng kháng thuốc có khả năng sinh tồn tốt và lây truyền được."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Cái giá về khả năng sinh tồn", "back": "Mức giảm khả năng phát triển, sống sót hoặc lây truyền mà một đột biến gây ra. Phần lớn đột biến kháng thuốc đều phải trả giá này."},
 {"front": "Đột biến bù trừ", "back": "Đột biến thứ hai ở vị trí khác trong hệ gen, khôi phục chức năng mà không làm mất tính kháng thuốc. Với kháng thuốc do rpoB, đột biến bù trừ thường nằm ở rpoC hoặc rpoA."},
 {"front": "Tương tác gen (epistasis)", "back": "Tác dụng của một đột biến phụ thuộc vào sự có mặt của đột biến khác. Bù trừ là ví dụ rõ nhất trong bệnh lao, và nằm ngoài phạm vi của danh mục xếp loại từng đột biến."},
 {"front": "Kháng thuốc tiên phát", "back": "Tình trạng kháng thuốc đã có sẵn ở chủng gây bệnh cho người bệnh, khác với kháng thuốc mắc phải trong quá trình điều trị của chính người đó."},
 {"front": "Dòng 2", "back": "Dòng Đông Á hay Beijing, ở nhiều bối cảnh có liên quan đến khả năng lây truyền cao hơn và sự lan rộng của các chủng lao đa kháng."}
]
```

## Đọc thêm

- Atavliyeva S và cộng sự. Genetic diversity, evolution and drug resistance of Mycobacterium tuberculosis lineage 2. *Front Microbiol* 2024. [PMID 38827149](https://pubmed.ncbi.nlm.nih.gov/38827149/) · [DOI](https://doi.org/10.3389/fmicb.2024.1384791)
- Chen Y-L và cộng sự. Phenotypic discordance in rifampicin resistance detection among Mycobacterium tuberculosis isolates from China: insights from whole-genome sequencing and a structured literature review. *Microbiol Spectr* 2026. [PMID 42405793](https://pubmed.ncbi.nlm.nih.gov/42405793/) · [DOI](https://doi.org/10.1128/spectrum.03261-25)
- Goig GA và cộng sự. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
