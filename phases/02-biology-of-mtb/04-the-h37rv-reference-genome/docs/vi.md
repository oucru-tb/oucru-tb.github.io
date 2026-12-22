# Bộ gen tham chiếu H37Rv

> Mọi đột biến bạn đọc được đều là một địa chỉ trong một chủng có tuổi đời một thế kỷ.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần học trước:** 02-01
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Mọi đột biến mà bạn từng đọc trong lĩnh vực lao đều được viết theo một thước đo duy nhất: `katG S315T`, `rpoB S450L`, vị trí 2155168. Những tọa độ đó vô nghĩa nếu không có bản tham chiếu. Nếu không biết H37Rv là gì và không phải là gì, các con số trên phiếu chỉ là những chữ số.

## Khái niệm

**H37Rv** là một chủng *M. tuberculosis* dùng trong phòng thí nghiệm, phân lập từ một người bệnh năm 1905 và được giữ ở trạng thái còn độc lực ("Rv" là virulent, tức có độc lực; chủng anh em H37Ra đã giảm độc lực). Bộ gen của nó công bố năm 1998: **4.411.529 cặp base**, khoảng 4.000 gene, hàm lượng guanine và cytosine cao, một nhiễm sắc thể vòng duy nhất, không plasmid.

Ba điều khiến nó thành bản tham chiếu:

1. **Nó có trước,** nên toàn bộ y văn một phần tư thế kỷ qua viết theo tọa độ của nó.
2. **Đó là một trình tự khép kín, chất lượng cao,** không phải bản ráp nháp.
3. **Mọi người đồng ý tiếp tục dùng nó,** điều này quan trọng hơn bất cứ đặc tính nào của bản thân chủng.

Tên gene theo mẫu **Rv** cộng một con số xếp dọc nhiễm sắc thể: `Rv0667` là *rpoB*, `Rv1908c` là *katG*. Chữ **c** ở cuối nghĩa là gene nằm trên mạch bổ sung.

```calc
snp-distance
```

### H37Rv không phải là gì

- **Không phải chủng lâm sàng điển hình.** Nó thuộc lineage 4 và đã được cấy chuyển trong phòng thí nghiệm suốt một thế kỷ. Chủng lâm sàng mang những gene nó không có, và thiếu những gene nó có.
- **Không phải tổ tiên.** Gốc của cây MTBC nằm ở chỗ khác; H37Rv chỉ là một chiếc lá tình cờ được mô tả kỹ.
- **Không đầy đủ như bản đồ bộ gen vi khuẩn của người bệnh.** Nhiều pipeline loại bỏ các read không map được vào H37Rv, nên phần trình tự riêng của chủng có thể biến mất lặng lẽ.

Điểm cuối này quan trọng khi làm xét nghiệm. Một mất đoạn ở chủng lâm sàng hiện ra thành vùng không có coverage (độ phủ). Còn một đoạn chèn thêm mà H37Rv không có thì chẳng hiện ra gì cả, trừ khi pipeline có bước ráp các read không map được.

## Trong thực tế

- Khi phiếu ghi "vị trí 761155, C thành T", vị trí đó là tọa độ H37Rv. Tham chiếu khác thì con số khác.
- Danh mục đột biến của WHO viết theo tọa độ và tên gene H37Rv. TB-Profiler, Mykrobe và hầu hết công cụ dự đoán kháng thuốc cũng vậy.
- Nếu một phòng xét nghiệm chuyển sang tham chiếu mới hoặc một bản ráp hoàn chỉnh từ chủng lâm sàng, mọi tọa độ đã lưu phải được quy đổi, nếu không kết quả cũ và mới sẽ không khớp nhau nữa.

```match
{"prompt": "Ghép mỗi ký hiệu với thứ nó chỉ tới.", "pairs": [["Rv1908c", "katG, nằm trên mạch bổ sung"], ["Rv0667", "rpoB, tiểu đơn vị beta của RNA polymerase"], ["H37Ra", "Chủng anh em đã giảm độc lực của H37Rv"], ["4.411.529 bp", "Chiều dài nhiễm sắc thể H37Rv"], ["Read không map được", "Phần trình tự có ở chủng lâm sàng nhưng không có ở bản tham chiếu"]]}
```

## Ý chính

- H37Rv là chủng phòng thí nghiệm thuộc lineage 4, bộ gen công bố năm 1998 trở thành thước đo chung.
- Mọi tọa độ đột biến và tên gene chuẩn trong lĩnh vực lao đều là tọa độ H37Rv.
- Số Rv chạy dọc nhiễm sắc thể; chữ c ở cuối nghĩa là mạch bổ sung.
- Bản tham chiếu che giấu những gì chủng lâm sàng có mà nó không có: luôn hỏi xem các read không map được đã đi đâu.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao hai phòng xét nghiệm có thể báo vị trí khác nhau cho cùng một đột biến?", "a": "Họ có thể dùng bản tham chiếu khác nhau, hoặc cách đánh số khác nhau ở mức gene (codon so với tọa độ trên bộ gen). Luôn ghi rõ dùng tham chiếu nào và con số là codon hay vị trí nucleotide."},
 {"q": "Pipeline báo 97% read map được vào H37Rv. Vậy 3% còn lại là nhiễu phải không?", "a": "Không hẳn. Có thể là tạp nhiễm, nhưng cũng có thể là trình tự riêng có thật của chủng mà bản tham chiếu không có. Ráp thử các read không map được sẽ trả lời câu hỏi này."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| H37Rv | Bộ gen của vi khuẩn lao | Một chủng phòng thí nghiệm thuộc lineage 4, dùng làm hệ tọa độ chung |
| Số Rv | Tên gene | Một ký hiệu vị trí dọc theo nhiễm sắc thể H37Rv |
| Reference bias (lệch do tham chiếu) | Lỗi giải trình tự | Mất thông tin vì các read không khớp bản tham chiếu bị loại bỏ |

## Đọc thêm

- WHO. Danh mục đột biến ở phức hợp Mycobacterium tuberculosis và liên quan với kháng thuốc. Ấn bản mới nhất. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Cole ST và cộng sự. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)
- Comas I và cộng sự. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/)
- Sweeney MI và cộng sự. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. *PLoS Pathog* 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/) · [DOI](https://doi.org/10.1371/journal.ppat.1012956) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11870338/)
