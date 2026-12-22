# Kháng thuốc hình thành thế nào ở một người bệnh

> Những thể đột biến kháng thuốc vốn đã ở đó. Điều trị chỉ quyết định thể nào sống sót.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần học trước:** 02-10
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một người đàn ông bắt đầu phác đồ chuẩn cho lao nhạy cảm thuốc. Ba năm rưỡi sau, ông mắc XDR-TB (lao siêu kháng) thuốc. Không ai lây cho ông lần thứ hai. Bạn có thể xem toàn bộ quá trình đó diễn ra trong dữ liệu giải trình tự của ông, và thứ bạn thấy không phải một bước đơn lẻ mà là cả một đám đông các clone cạnh tranh nhau.

## Khái niệm

### Số học của kháng thuốc

Một hang lao có thể chứa khoảng 10^8 đến 10^9 trực khuẩn. Xác suất xuất hiện đột biến tự phát gây kháng tại một locus bất kỳ vào khoảng 10^-6 đến 10^-8 mỗi lần phân chia tế bào, tùy thuốc. Nhân hai con số đó lại và ta có một kết luận khó chịu: **trong một tổn thương hang lớn, trực khuẩn kháng bất kỳ một thuốc đơn lẻ nào gần như chắc chắn đã tồn tại trước cả liều thuốc đầu tiên.**

Đây chính là toàn bộ logic của điều trị phối hợp. Xác suất một tế bào kháng đồng thời hai thuốc có cơ chế độc lập là tích hai xác suất, khoảng 10^-12 đến 10^-16, vượt xa quy mô quần thể vi khuẩn. Vì vậy:

- **Điều trị phối hợp hiệu quả sẽ ngăn kháng thuốc.**
- **Thêm một thuốc vào phác đồ đang thất bại thì tạo ra kháng thuốc.** Thuốc mới gặp một quần thể vốn đã kháng các thuốc kia, và chọn lọc ra chủng kháng chính nó. Đó là lý do "không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại" là quy tắc lâu đời nhất trong điều trị lao.

```calc
pre-test-probability
```

### Xem nó diễn ra

Chín chủng phân lập liên tiếp từ một người bệnh trong 3,5 năm cho thấy sự thay thế dữ dội của các dòng cạnh tranh bên trong người đó. Với phần lớn thuốc, kháng cùng một thuốc **xuất hiện độc lập ở nhiều clone khác nhau**, và cuối cùng chỉ một clone thắng thế, đẩy các clone kia ra. Gần như toàn bộ đột biến tìm thấy đều hoặc là đột biến kháng thuốc, hoặc là đột biến "đi nhờ" nằm trong nền di truyền của một đột biến kháng thuốc. Thêm vào đó, operon *iniBAC* liên quan đến bơm đẩy thuốc tăng biểu hiện dần theo thời gian, tức là một sự tăng độ khỏe từ từ dưới áp lực thuốc mà không phải do đột biến nào cả.

Hai bài học rút ra. Thứ nhất, tính đa dạng trong cùng một người bệnh là có thật: một khuẩn lạc nhặt từ đĩa có thể không đại diện cho cả quần thể. Thứ hai, sự thay thế liên tục của các đột biến và đột biến đi nhờ làm phức tạp việc suy luận lây truyền mỗi khi kháng thuốc đang tiến hóa ngay trong chuỗi lây.

### Vì sao một số chủng tới đích nhanh hơn

Chủng lineage 2 thu nhận kháng thuốc nhanh hơn chủng lineage 4 trong ống nghiệm, nhờ tốc độ đột biến cao hơn, và thứ tự tương tự cũng thấy ở người bệnh. Một mô hình ngẫu nhiên dự đoán rằng người nhiễm chủng lineage 2 còn nhạy cảm thuốc có khả năng cao hơn đáng kể đã mang sẵn vi khuẩn đa kháng ngay tại thời điểm chẩn đoán.

```order
{"prompt": "Sắp xếp các sự kiện theo thứ tự thường gặp khi kháng thuốc hình thành ở một người bệnh.", "items": ["Quần thể vi khuẩn lớn, chứa sẵn những thể đột biến kháng thuốc hiếm", "Phơi nhiễm thuốc không đều, ví dụ do tuân thủ kém hoặc thuốc thấm kém", "Quần thể con kháng thuốc sống sót do chọn lọc", "Các clone kháng thuốc cạnh tranh, cuối cùng một clone thắng thế", "Đột biến bù trừ khôi phục độ khỏe, cho phép lây tiếp sang người khác"]}
```

## Trong thực tế

- **Đơn trị liệu không chỉ là kê một thuốc.** Đơn trị liệu về mặt chức năng xảy ra khi phác đồ chỉ còn một thuốc mà chủng vẫn nhạy cảm, hoặc khi chỉ một thuốc tới được tổn thương.
- **Một khuẩn lạc không đại diện cho người bệnh.** Với câu hỏi về kháng thuốc, hãy xét nghiệm trên nhiều khuẩn lạc hoặc một mảng quét, hoặc dùng phương pháp đọc được cả quần thể.
- **Tín hiệu lẫn lộn khi giải trình tự.** Heteroresistance (kháng thuốc hỗn hợp), khi một đột biến chỉ hiện diện ở một phần số read, không phải nhiễu. Đó là quần thể đang ở giữa cuộc cạnh tranh.
- **Hành động theo kết quả đang có.** Kết quả kiểu hình hay kiểu gen báo kháng là kết quả cần hành động; kết quả báo nhạy cảm ở giai đoạn sớm của một đợt điều trị đang thất bại thì đáng làm lại.

## Ý chính

- Thể đột biến kháng thuốc đã có sẵn trong tổn thương lớn; điều trị phối hợp tồn tại để chúng không bị chọn lọc.
- Không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại.
- Trong cùng một người bệnh, kháng cùng một thuốc có thể xuất hiện ở nhiều clone cạnh tranh trước khi một clone thắng.
- Chủng lineage 2 thu nhận kháng thuốc nhanh hơn, do tốc độ đột biến đo được cao hơn.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao thêm một thuốc mới đơn lẻ vào phác đồ bốn thuốc đang thất bại lại gây kháng chính thuốc mới đó?", "a": "Vì quần thể đã kháng ba thuốc kia. Thuốc mới do đó trở thành đơn trị liệu về mặt chức năng, và những thể đột biến hiếm kháng nó sẽ được chọn lọc."},
 {"q": "Phiếu giải trình tự cho thấy katG S315T ở 23% số read. Điều đó nghĩa là gì?", "a": "Heteroresistance: một quần thể con kháng thuốc đã có mặt nhưng chưa chiếm ưu thế. Hãy xử trí như kháng thuốc, và dự kiến tỷ lệ đó sẽ tăng nếu áp lực thuốc tiếp tục."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| Acquired resistance (kháng thuốc mắc phải) | Người bệnh thất bại điều trị | Kháng thuốc được chọn lọc trong quá trình điều trị từ các thể đột biến có sẵn hoặc mới xuất hiện |
| Functional monotherapy (đơn trị liệu chức năng) | Chỉ cho một thuốc | Trong phác đồ chỉ còn một thuốc thực sự còn tác dụng với chủng này |
| Heteroresistance | Lỗi phòng xét nghiệm | Hỗn hợp trực khuẩn kháng và nhạy cảm trong cùng một người bệnh |

## Đọc thêm

- WHO. Danh mục đột biến ở phức hợp Mycobacterium tuberculosis và liên quan với kháng thuốc. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Eldholm V và cộng sự. Evolution of extensively drug-resistant Mycobacterium tuberculosis from a susceptible ancestor in a single patient. *Genome Biol* 2014. [PMID 25418686](https://pubmed.ncbi.nlm.nih.gov/25418686/) · [DOI](https://doi.org/10.1186/s13059-014-0490-3)
- Ford CB và cộng sự. Mycobacterium tuberculosis mutation rate estimates from different lineages predict substantial differences in the emergence of drug-resistant tuberculosis. *Nat Genet* 2013. [PMID 23749189](https://pubmed.ncbi.nlm.nih.gov/23749189/) · [DOI](https://doi.org/10.1038/ng.2656)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Gopalaswamy R, Subbian S. The power of resistance: mechanisms of antimicrobial resistance in Mycobacterium tuberculosis and its impact on tuberculosis management. *Clin Microbiol Rev* 2026 (đính chính: Clin Microbiol Rev. 2026 Jun 11;39(2):e0009326). [PMID 41498549](https://pubmed.ncbi.nlm.nih.gov/41498549/) · [DOI](https://doi.org/10.1128/cmr.00194-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12981108/)
- Zhang H và cộng sự. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
- Liu S và cộng sự. Heteroresistance in Mycobacterium tuberculosis: from molecular mechanisms and advanced detection to clinical implications. *Front Cell Infect Microbiol* 2026. [PMID 42558156](https://pubmed.ncbi.nlm.nih.gov/42558156/) · [DOI](https://doi.org/10.3389/fcimb.2026.1894646) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13437350/)
