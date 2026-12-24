# Bộ gen tham chiếu H37Rv

> Mọi đột biến bạn đọc được đều là một địa chỉ trong một chủng có tuổi đời một thế kỷ.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 02-01
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mọi đột biến trong lĩnh vực lao đều được ghi theo một hệ tọa độ duy nhất: `katG S315T`, `rpoB S450L`, vị trí 2155168. Các tọa độ này không có nghĩa nếu tách khỏi bản tham chiếu. Vì vậy, muốn đọc được con số trên phiếu kết quả, cần biết H37Rv là gì và không phải là gì.

## Khái niệm

**H37Rv** là một chủng *M. tuberculosis* dùng trong phòng thí nghiệm, phân lập từ một người bệnh năm 1905 và được duy trì ở trạng thái còn độc lực. Chữ "Rv" viết tắt của virulent, nghĩa là có độc lực; chủng cùng nguồn gốc H37Ra đã giảm độc lực. Bộ gen H37Rv được công bố năm 1998. Trình tự tham chiếu hiện hành, NC_000962.3, dài **4.411.532 cặp base**; bài báo năm 1998 ghi 4.411.529. Bộ gen có khoảng 4.000 gen, hàm lượng guanine và cytosine cao, một nhiễm sắc thể vòng duy nhất và không có plasmid.

Ba điều khiến nó thành bản tham chiếu:

1. **Bộ gen này được công bố sớm nhất,** nên toàn bộ y văn một phần tư thế kỷ qua ghi theo tọa độ của nó.
2. **Đây là trình tự khép kín, chất lượng cao,** không phải một bản lắp ráp sơ bộ.
3. **Cộng đồng chuyên môn thống nhất tiếp tục sử dụng bản tham chiếu này.** Sự thống nhất đó quan trọng hơn bất kỳ đặc tính nào của bản thân chủng vi khuẩn.

Tên gen được đặt theo mẫu **Rv** kèm một con số, đánh thứ tự dọc theo nhiễm sắc thể: `Rv0667` là *rpoB*, `Rv1908c` là *katG*. Chữ **c** ở cuối cho biết gen nằm trên mạch bổ sung.

```calc
snp-distance
```

### H37Rv không phải là gì

- **Không phải một chủng lâm sàng điển hình.** H37Rv thuộc dòng 4 và đã được cấy chuyển trong phòng thí nghiệm suốt một thế kỷ. Các chủng lâm sàng vừa mang những gen mà H37Rv không có, vừa thiếu một số gen mà H37Rv có.
- **Không phải chủng tổ tiên.** Gốc của cây phả hệ MTBC nằm ở vị trí khác. H37Rv chỉ là một nhánh ngọn tình cờ được mô tả kỹ.
- **Không phản ánh đầy đủ bộ gen của chủng gây bệnh trên người bệnh.** Nhiều quy trình phân tích loại bỏ các đoạn đọc không gióng được vào H37Rv, nên phần trình tự riêng của chủng có thể bị mất mà không ai nhận ra.

Điểm cuối này có ý nghĩa thực hành. Một đoạn mất ở chủng lâm sàng hiện ra thành vùng không có độ phủ (coverage). Ngược lại, một đoạn chèn thêm mà H37Rv không có sẽ không hiện ra ở đâu cả, trừ khi quy trình phân tích có bước lắp ráp các đoạn đọc không gióng được.

```media
{"items": [{"kind": "image", "src": "media/h37rv-new-reference.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9673877/", "title": "Mười vùng khác nhau giữa trình tự tham chiếu H37Rv và trình tự mới giải lại của chính chủng này", "note": "Các tác giả giải trình tự lại H37Rv bằng công nghệ đoạn đọc dài và tìm thấy mười vùng khác với trình tự tham chiếu đang dùng. Ngay cả bộ gen tham chiếu cũng có thể thiếu trình tự.", "credit": "Chitale P et al., Nat Commun 2022;13:7068, Figure 2. CC BY 4.0.", "w": 742, "h": 1020}]}
```

### Vượt ra ngoài một bản tham chiếu: hệ gen toàn phần

Nếu H37Rv là một bộ gen đơn lẻ, thì **hệ gen toàn phần (pangenome)** là toàn bộ vốn gen của tất cả các chủng đã được giải trình tự trong loài. Một bài tổng quan năm 2025 trình bày những điều đã biết và cả những điều còn tranh luận.

Hệ gen lõi, tức tập hợp các gen có mặt ở gần như mọi chủng, được ước tính trong khoảng **từ 1.166 đến 3.767 gen**. Đây là khoảng dao động gấp ba lần cho cùng một loài vi khuẩn. Bài tổng quan cho thấy khoảng dao động này không phản ánh khác biệt sinh học mà phản ánh khác biệt về phương pháp: các quy trình phân tích khác nhau (Roary, BPGA, Panaroo), các ngưỡng khác nhau để xếp một gen vào hệ gen lõi (có mặt ở 95% hay ở 100% số chủng), và các bộ chủng khác nhau.

Cũng chính khác biệt phương pháp này tạo ra tranh luận về việc hệ gen toàn phần là mở, tức là vẫn xuất hiện thêm gen mới khi giải trình tự thêm chủng, hay đã đóng. Vì vậy, một con số về hệ gen lõi trong y văn cần được hiểu là đặc điểm của một quy trình phân tích và một bộ dữ liệu, không phải đặc tính của loài *M. tuberculosis*.

Ý nghĩa thực hành: một quy trình gióng toàn bộ dữ liệu vào H37Rv rồi loại bỏ phần còn lại chỉ có thể nhìn thấy phần bộ gen mà chủng lâm sàng chia sẻ với H37Rv. Các phương pháp hệ gen toàn phần chính là cách làm có hệ thống cho nguyên tắc đã nêu ở trên: phải biết các đoạn đọc không gióng được đã đi đâu.

*Nguồn: Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/)*

### Giải lại chính chủng H37Rv cho thấy điều gì

Một nhóm nghiên cứu đã nuôi lại chủng H37Rv lưu giữ trong phòng thí nghiệm ở Trung Quốc, giải trình tự bằng cả đoạn đọc ngắn và đoạn đọc dài, rồi lắp ráp thành một nhiễm sắc thể vòng hoàn chỉnh và so với chính trình tự tham chiếu ([Chen và cộng sự 2026](https://doi.org/10.1099/mgen.0.001688)).

Kết quả: bản lắp ráp mới dài 4.415.456 cặp base, khác trình tự tham chiếu ở **145 vị trí thay thế base, 49 biến thể thêm hoặc mất base và 14 biến thể cấu trúc**, trong đó 84 vị trí thay thế làm đổi acid amin. Mười bốn biến thể cấu trúc nằm rải ở chín vùng, phần lớn thuộc họ gen PE_PGRS và PPE, cùng một bản sao nhân đôi của phần tử IS*6110*. Một vùng chứa bản sao PPE38 nguyên vẹn, một bản sao PPE38 bị cắt ngắn và hai gen *esx* chưa có trong trình tự tham chiếu.

**Phần lớn những khác biệt này không phải là tiến hóa của chủng.** Nhóm tác giả lập luận rằng chúng phản ánh giới hạn của công nghệ giải trình tự năm 1998. Bằng chứng ủng hộ là khi so với một nhóm khác đã giải trình tự lại H37Rv bằng đoạn đọc dài trước đó, hai bản lắp ráp chỉ khác nhau 16 vị trí. Nói cách khác, hai phòng thí nghiệm độc lập dùng công nghệ mới cho ra kết quả gần như trùng nhau, và cả hai đều khác bản năm 1998 ở những chỗ giống nhau.

Vì khoảng 10 phần trăm bộ gen là vùng lặp, công nghệ cũ dễ bỏ sót đúng những phần tử nằm trong vùng lặp, kể cả gen liên quan độc lực. Nhóm tác giả đề nghị cập nhật trình tự tham chiếu bằng phương pháp phối hợp hai công nghệ, và nên làm từ chủng gốc được lưu giữ ở ngân hàng chủng.

Điều này không làm hỏng công việc hằng ngày: các đột biến kháng thuốc nằm trong các gen lõi được bảo tồn, nơi trình tự tham chiếu chính xác. Nhưng nó nhắc lại ý đã nêu ở trên theo cách cụ thể: **bản tham chiếu là một sản phẩm kỹ thuật của thời điểm nó được tạo ra, không phải một hằng số của tự nhiên.**

## Trong thực tế

- Khi phiếu ghi "vị trí 761155, C thành T", đó là tọa độ trên bộ gen H37Rv. Dùng bản tham chiếu khác thì con số sẽ khác.
- Danh mục đột biến của WHO ghi theo tọa độ và tên gen H37Rv. TB-Profiler, Mykrobe và hầu hết công cụ dự đoán kháng thuốc cũng dùng hệ tọa độ này.
- Nếu phòng xét nghiệm chuyển sang bản tham chiếu mới hoặc một bản lắp ráp hoàn chỉnh từ chủng lâm sàng, toàn bộ tọa độ đã lưu phải được quy đổi. Nếu không, kết quả cũ và kết quả mới sẽ không khớp nhau.

```match
{"prompt": "Ghép mỗi ký hiệu với thứ nó chỉ tới.", "pairs": [["Rv1908c", "katG, nằm trên mạch bổ sung"], ["Rv0667", "rpoB, tiểu đơn vị beta của RNA polymerase"], ["H37Ra", "Chủng anh em đã giảm độc lực của H37Rv"], ["4.411.532 bp", "Chiều dài nhiễm sắc thể H37Rv theo NC_000962.3"], ["Đoạn đọc không gióng được", "Phần trình tự có ở chủng lâm sàng nhưng không có ở bản tham chiếu"]]}
```

## Ý chính

- H37Rv là chủng phòng thí nghiệm thuộc dòng 4; bộ gen công bố năm 1998 đã trở thành hệ tọa độ chung.
- Mọi tọa độ đột biến và tên gen chuẩn trong lĩnh vực lao đều là tọa độ H37Rv.
- Số Rv được đánh dọc theo nhiễm sắc thể; chữ c ở cuối cho biết gen nằm trên mạch bổ sung.
- Bản tham chiếu không thể hiện những phần mà chủng lâm sàng có nhưng H37Rv không có. Vì vậy luôn cần hỏi quy trình phân tích đã xử lý các đoạn đọc không gióng được như thế nào.
- Giải lại chính chủng H37Rv bằng công nghệ hiện nay cho ra 145 vị trí thay thế base, 49 biến thể thêm hoặc mất base và 14 biến thể cấu trúc khác với trình tự tham chiếu năm 1998.
- Phần lớn khác biệt đó phản ánh giới hạn của công nghệ năm 1998, chứ không phải chủng đã tiến hóa; hai phòng thí nghiệm giải lại độc lập chỉ khác nhau 16 vị trí.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao hai phòng xét nghiệm có thể báo vị trí khác nhau cho cùng một đột biến?", "a": "Hai phòng xét nghiệm có thể dùng hai bản tham chiếu khác nhau, hoặc đánh số theo hai cách khác nhau ở mức gen, tức theo codon hoặc theo tọa độ trên bộ gen. Phiếu kết quả cần ghi rõ bản tham chiếu được dùng và con số là codon hay vị trí nucleotide."},
 {"q": "Quy trình phân tích báo 97% đoạn đọc gióng được vào H37Rv. Vậy 3% còn lại có phải là nhiễu không?", "a": "Không hẳn. Phần này có thể là tạp nhiễm, nhưng cũng có thể là trình tự riêng có thật của chủng mà bản tham chiếu không có. Lắp ráp các đoạn đọc không gióng được sẽ trả lời câu hỏi này."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| H37Rv | Bộ gen chung của vi khuẩn lao | Một chủng phòng thí nghiệm thuộc dòng 4, được dùng làm hệ tọa độ chung |
| Số Rv | Tên gen | Ký hiệu vị trí của gen dọc theo nhiễm sắc thể H37Rv |
| Thiên lệch tham chiếu (reference bias) | Lỗi của máy giải trình tự | Mất thông tin do các đoạn đọc không khớp bản tham chiếu bị loại bỏ |

## Đọc thêm

- WHO. Danh mục đột biến ở phức hợp Mycobacterium tuberculosis và liên quan với kháng thuốc. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Cole ST và cộng sự. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)
- Comas I và cộng sự. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)
- Chen H và cộng sự. Hybrid sequencing reveals incompleteness of the H37Rv reference genome and highlights lineage-specific genomic divergence in Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 42224013](https://pubmed.ncbi.nlm.nih.gov/42224013/) · [DOI](https://doi.org/10.1099/mgen.0.001688) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225438/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/)
- Sweeney MI và cộng sự. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. *PLoS Pathog* 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/) · [DOI](https://doi.org/10.1371/journal.ppat.1012956) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11870338/)
