# Đích tác dụng của thuốc và cấu trúc của chúng

> Trong số các protein thiết yếu, protein nào có túi mà một phân tử thực sự gắn được vào.

**Giai đoạn:** 08 Hệ gen chức năng và phát triển thuốc
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 08-02
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Bài 08-01 thu hẹp bốn nghìn gen xuống vài trăm gen thiết yếu. Bài 08-02 xếp thứ tự theo mức dễ tổn thương, và bài 08-03 cảnh báo rằng dự phòng chức năng có thể làm một chất ức chế hoàn hảo trở nên vô dụng.

Còn lại một câu hỏi về cấu trúc: trong số các gen vượt qua những bộ lọc đó, gen nào mã hóa một protein mà một phân tử nhỏ thực sự gắn được vào?

## Khái niệm

### Điều gì khiến một protein có thể tác động bằng thuốc

Một thuốc phải đến được đích và gắn đủ chặt để có tác dụng. Trong thực tế điều đó có nghĩa là:

- **Có một túi gắn xác định**, thường là vị trí hoạt động của enzyme hoặc vị trí gắn đồng yếu tố, chứ không phải một bề mặt protein phẳng.
- **Đích mà hợp chất tiếp cận được**, mà ở vi khuẩn này nghĩa là phải vượt qua một lớp vỏ nổi tiếng khó thấm, trừ khi đích nằm ngoài bào tương.
- **Không có protein tương đồng gần ở người**, hoặc ít nhất có túi gắn đủ khác để không ức chế protein tương ứng của người.
- **Không có dự phòng chức năng** đảm nhiệm cùng bước đó.

Điểm về lớp vỏ giải thích một hiện tượng lặp đi lặp lại trong nghiên cứu thuốc lao. Một đích như **DprE1** hấp dẫn một phần vì các thuốc tác động lên nó **phá vỡ tính toàn vẹn của vách tế bào mà không cần vào bào tương** ([Zhang 2025](https://doi.org/10.3389/fmicb.2025.1637254)). Né được hàng rào thấm chính là một lợi thế thiết kế.

### Các thuốc hiện có gắn vào đâu

Biết vị trí gắn sẽ giải thích trực tiếp các đột biến kháng thuốc ở giai đoạn 05 ([Zhang 2025](https://doi.org/10.3389/fmicb.2025.1637254)):

| Thuốc | Đích tác dụng | Vị trí gắn | Acid amin chính |
| --- | --- | --- | --- |
| Isoniazid | InhA | Vị trí gắn NADH và phức hợp cộng với isoniazid | Ser94, Tyr158, Ile21 |
| Rifampicin | RpoB | Túi gắn rifampicin trong RNA polymerase | Ser531, His526, Asp516 |
| Ethambutol | EmbB | Vị trí hoạt động của enzyme arabinosyl transferase | Met306 |
| Fluoroquinolone | GyrA | Vùng quyết định kháng quinolone | — |

Các acid amin của RpoB là những vị trí mà phiếu kết quả TB-Profiler nêu tên nhiều nhất (bài 05-10). Chúng không phải vị trí ngẫu nhiên: chúng tạo thành thành túi mà thuốc nằm vào, nên thay đổi chúng sẽ làm mất khả năng gắn thuốc trong khi enzyme vẫn hoạt động.

### Các con đường đích chính

Các bài tổng quan xếp những đích hiện có và đang nổi vào một số ít quá trình ([Zhang 2025](https://doi.org/10.3389/fmicb.2025.1637254), [Zhang 2024](https://doi.org/10.3389/fmed.2024.1455715)):

| Con đường | Ví dụ |
| --- | --- |
| Tổng hợp vách tế bào | DprE1, MmpL3, InhA, KasA, EmbB |
| Sao chép và phiên mã acid nucleic | RNA polymerase, DNA gyrase, thymidylate kinase |
| Chuyển hóa năng lượng | ATP synthase, phức hợp cytochrome bc1/aa3 |
| Khác | Chorismate mutase, HGPRT, và các protein liên quan đến chết tế bào do sắt |

**MmpL3** là protein vận chuyển xuyên màng đưa tiền chất acid mycolic từ bào tương ra vách tế bào; mất chức năng của nó làm rối loạn tổng hợp vách và ngừng sự phát triển.

**Chuyển hóa năng lượng** là con đường mà bedaquiline khai thác, bằng cách ức chế ATP synthase (bài 05-06). Việc thuốc này có tác dụng đã trả lời một câu hỏi mà lập luận về dự phòng chức năng đặt ra: bước này không có dự phòng.

Biến đổi peptidoglycan là một hướng mới hơn, và các bài tổng quan cho rằng ức chế các enzyme phụ trách có thể góp phần **rút ngắn thời gian điều trị**, mục tiêu quan trọng nhất.

```media
{"items": [{"kind": "image", "src": "media/cell-wall-drug-targets.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11533868/", "title": "Các đích tác dụng trên con đường tổng hợp vách tế bào và những chất ức chế tương ứng", "note": "Tên đích in đen, tên chất ức chế in đỏ. Hãy tìm InhA, MmpL3 và DprE1 trong bảng ở trên. Isoniazid và ethambutol là thuốc hàng một; nhiều chất còn lại vẫn đang ở giai đoạn nghiên cứu.", "credit": "Zhang X et al., Front Med (Lausanne) 2024;11:1455715, Figure 1. CC BY 4.0.", "w": 767, "h": 535}]}
```

### Ngoài các phân tử nhỏ thông thường

Cũng các bài tổng quan đó đề cập ba chiến lược khác: **peptide kháng khuẩn**, **điều trị hướng vật chủ (host-directed therapy)** (bài 08-10), và **đưa thuốc bằng hạt nano**. Khâu đưa thuốc đáng được xem là vấn đề riêng, tách khỏi việc chọn đích. Một hợp chất gắn đích hoàn hảo nhưng không đến được vi khuẩn bên trong u hạt (granuloma) thì chưa giải quyết được vấn đề lâm sàng.

### Đọc một bài báo về đích tác dụng

1. Thuộc con đường nào, và đã có thuốc tác động vào đó chưa? Một chất ức chế mới của đích đã được xác lập là chuyện khác hẳn một đích mới.
2. Đích đó có thiết yếu không, và trong điều kiện nào (bài 08-01)?
3. Đích đó có nhạy với ức chế một phần không (bài 08-02)?
4. Đích đó có dự phòng chức năng không (bài 08-03)?
5. Đã có cấu trúc chưa, và có túi gắn không?
6. Hợp chất có đến được đích không?

### Một túi gắn thật sự trông như thế nào

Câu "có túi gắn hay không" nghe đơn giản, nhưng cấu trúc thật thì phức tạp hơn. Một phân tích gộp 21 cấu trúc tinh thể của họ enzyme **cytochrome P450 CYP125** cho thấy điều đó ([Masinga và cộng sự 2025](https://doi.org/10.3390/ijms26178531)). CYP125A1 tham gia chuyển hóa cholesterol của Mtb, và cholesterol là nguồn carbon quan trọng của vi khuẩn trong đại thực bào, nên enzyme này từ lâu được coi là đích tác dụng.

Trong 21 cấu trúc, 71 phần trăm ở dạng đóng, tức có gắn phối tử cùng với nhân heme, phần còn lại ở dạng mở chỉ có heme.

**Hình dạng của khoang quyết định chất nào là cơ chất.** Khoang hoạt động của CYP125A1 có dạng như một khe thư, được lót bằng các acid amin kỵ nước, rồi thu hẹp dần thành hình phễu khi tiến về phía nhân heme. Vì hình dạng đó, cholesterol và cholest-4-en-3-one là cơ chất, nhờ có chuỗi alkyl bên dài luồn xuống phần phễu hẹp và chạm tới nguyên tử sắt của heme, còn androstenedione thì không, vì thiếu chuỗi đó.

**Khoang co lại khi có phối tử gắn vào.** Diện tích bề mặt trung bình giảm khoảng 69 angstrom vuông và thể tích giảm khoảng 82 angstrom khối khi chuyển từ dạng mở sang dạng đóng. Điều này ngược với các enzyme P450 chuyển hóa thuốc ở người: CYP3A4 nở rộng rất nhiều khi gắn ketoconazole hoặc erythromycin. Khác biệt đó chính là cơ sở để thiết kế chất ức chế gắn được vào enzyme của vi khuẩn mà không gắn vào enzyme tương ứng của người.

**Độ linh động cũng là một thông số.** Sai khác bình phương trung bình giữa 19 cấu trúc CYP125A1 chỉ khoảng 0,6 angstrom, nên enzyme này khá cứng so với một số P450 khác như CYP102A1 với 4,4 angstrom. Một đích cứng dễ thiết kế thuốc hơn một đích đổi hình dạng mạnh theo từng phối tử.

Điều cần rút ra cho người đọc một bài báo về đích tác dụng: câu hỏi không dừng ở "đã có cấu trúc chưa", mà là cấu trúc đó cho biết gì về hình dạng khoang, mức co giãn khi gắn phối tử, và mức khác biệt so với protein tương ứng ở người.

## Trong thực tế

Một bài báo đề xuất một enzyme mới làm đích tác dụng vì xóa gen đó làm chết vi khuẩn trong môi trường nuôi cấy.

Điều đó chỉ xác lập tính thiết yếu trong một điều kiện, không hơn. Các câu hỏi còn lại là ức chế một phần có đủ không, có con đường song song trong điều kiện vật chủ không, protein có túi gắn được không, và một hợp chất có vượt được lớp vỏ để đến đích không. Chết khi xóa gen là bộ lọc đầu tiên trong sáu bộ lọc, không phải một kết luận.

## Ý chính

- Khả năng tác động bằng thuốc đòi hỏi một túi gắn xác định, tiếp cận được, không có protein tương đồng gần ở người, và không có con đường dự phòng.
- DprE1 hấp dẫn một phần vì thuốc tác động lên nó có hiệu lực mà không cần vào bào tương, nhờ đó né được hàng rào thấm.
- Các đột biến kháng thuốc ở giai đoạn 05 nằm đúng ở những vị trí tạo thành túi gắn thuốc: Ser531, His526 và Asp516 ở RpoB, Ser94 và Tyr158 ở InhA, Met306 ở EmbB.
- Các đích hiện nay tập trung ở tổng hợp vách tế bào, sao chép và phiên mã acid nucleic, và chuyển hóa năng lượng.
- Peptide kháng khuẩn, điều trị hướng vật chủ và đưa thuốc bằng hạt nano là những chiến lược chính ngoài phân tử nhỏ thông thường.
- Hình dạng khoang hoạt động quyết định chất nào là cơ chất: khoang hình khe thư thu hẹp thành phễu của CYP125A1 chỉ nhận phân tử có chuỗi bên dài.
- Khoang của CYP125A1 co lại khi gắn phối tử, ngược với enzyme P450 chuyển hóa thuốc ở người, và đó là cơ sở để thiết kế chất ức chế chọn lọc.

## Tự kiểm tra

```quiz
[
 {"q": "Ngoài tính thiết yếu, vì sao DprE1 hấp dẫn khi làm đích tác dụng?", "options": ["Nó không có protein tương đồng ở người nên thuốc không độc", "Thuốc tác động lên nó mà không cần vào tới bào tương", "Nó là protein có nhiều nhất nên thuốc dễ gắn vào", "Nó nằm bên ngoài vi khuẩn, tự do trong mô bị nhiễm"], "answer": 1, "explain": "Lớp vỏ khó thấm là trở ngại lặp đi lặp lại trong nghiên cứu thuốc lao."},
 {"q": "Vì sao Ser531, His526 và Asp516 là những vị trí kháng rifampicin thường gặp?", "options": ["Đó là các điểm nóng đột biến hình thành do ngẫu nhiên", "Đó là nơi rifampicin gắn vào, và enzyme vẫn hoạt động", "Đó là các vị trí nằm ngoài gen nên không gây hại", "Đó là nơi điều khiển bơm đẩy rifampicin khỏi tế bào"], "answer": 1, "explain": "Một đột biến làm mất chức năng enzyme sẽ giết vi khuẩn, nên các đột biến tồn tại được là những đột biến giữ nguyên chức năng."},
 {"q": "Bedaquiline khai thác con đường nào, và thành công của nó cho thấy điều gì?", "options": ["Tổng hợp vách tế bào; cho thấy thuốc xuyên được lớp vỏ", "Chuyển hóa năng lượng; cho thấy bước này không có dự phòng", "Sao chép acid nucleic; cho thấy gyrase là enzyme thiết yếu", "Tổng hợp protein; cho thấy ribosome dễ bị thuốc tấn công"], "answer": 1, "explain": "Dự phòng chức năng là lý do nhiều đích bị ức chế hoàn toàn mà không có tác dụng, nên một thuốc có hiệu lực cho thấy bước đó không có đường thay thế. Bedaquiline ức chế ATP synthase."},
 {"q": "Xóa gen làm chết vi khuẩn trong môi trường nuôi cấy. Điều này đã xác lập được gì?", "options": ["Rằng protein đó là đích tác dụng tốt cho thuốc mới", "Rằng gen đó thiết yếu trong một điều kiện nhất định", "Rằng vi khuẩn không thể kháng thuốc nhắm vào đích đó", "Rằng hợp chất ức chế nó sẽ có hiệu lực ở người bệnh"], "answer": 1, "explain": "Chết khi xóa gen là bộ lọc đầu tiên trong sáu bộ lọc, không phải một kết luận. Mức dễ tổn thương, dự phòng chức năng, túi gắn và khả năng tiếp cận vẫn phải kiểm tra."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Khả năng tác động bằng thuốc", "back": "Protein có túi mà một phân tử nhỏ gắn được không, phân tử đó có tiếp cận được không, có protein tương đồng gần ở người không, và có con đường dự phòng không."},
 {"front": "DprE1", "back": "Enzyme trong tổng hợp tiền chất arabinogalactan. Hấp dẫn làm đích một phần vì thuốc tác động lên nó không cần vào bào tương."},
 {"front": "MmpL3", "back": "Protein vận chuyển xuyên màng đưa tiền chất acid mycolic ra vách tế bào. Mất chức năng làm rối loạn tổng hợp vách và ngừng sự phát triển."},
 {"front": "Acid amin của túi gắn", "back": "Các acid amin tạo thành vị trí mà thuốc nằm vào. Thay đổi chúng làm mất khả năng gắn thuốc trong khi enzyme vẫn hoạt động, nên đây là những vị trí kháng thuốc thường gặp."},
 {"front": "Khâu đưa thuốc", "back": "Việc đưa hợp chất đến được vi khuẩn, kể cả bên trong u hạt. Là vấn đề riêng tách khỏi việc chọn đích, được xử lý bằng các cách như dùng hạt nano mang thuốc."}
]
```

## Đọc thêm

- Zhang Y và cộng sự. Progress of anti-tuberculosis drug targets and novel therapeutic strategies. *Front Microbiol* 2025. [PMID 40980328](https://pubmed.ncbi.nlm.nih.gov/40980328/) · [DOI](https://doi.org/10.3389/fmicb.2025.1637254)
- Zhang X và cộng sự. The progress of Mycobacterium tuberculosis drug targets. *Front Med (Lausanne)* 2024. [PMID 39497852](https://pubmed.ncbi.nlm.nih.gov/39497852/) · [DOI](https://doi.org/10.3389/fmed.2024.1455715)
- Masinga N, Nelson DR, Syed K. Structure-function analysis of Mycobacterium tuberculosis drug target cytochrome P450 125 (CYP125) enzyme family. *Int J Mol Sci* 2025. [PMID 40943450](https://pubmed.ncbi.nlm.nih.gov/40943450/) · [DOI](https://doi.org/10.3390/ijms26178531) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12429392/)
