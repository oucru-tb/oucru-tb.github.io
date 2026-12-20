# Tổng quan về lao kháng thuốc

> Phần lớn lao kháng thuốc hiện nay là bị lây, không phải tự sinh ra: nó lan từ người sang người.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Bài cần học trước:** 01-01
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Dòng "Phát hiện kháng rifampicin" trên phiếu Xpert làm thay đổi phác đồ, các xét nghiệm tiếp theo, việc quản lý người tiếp xúc và cuộc sống của người bệnh trong nhiều tháng. Cả nhóm cần dùng chung thuật ngữ và cùng một cách hiểu.

## Khái niệm

| Phân loại | Định nghĩa (WHO, 2021) |
| --- | --- |
| Lao kháng rifampicin (RR-TB) | Kháng rifampicin |
| Lao đa kháng (MDR-TB) | Kháng ít nhất isoniazid và rifampicin |
| Lao kháng isoniazid (Hr-TB) | Kháng isoniazid, nhạy rifampicin |
| Lao tiền siêu kháng (pre-XDR-TB) | Lao đa kháng/kháng rifampicin kèm kháng bất kỳ fluoroquinolone nào |
| Lao siêu kháng (XDR-TB) | Lao tiền siêu kháng kèm kháng bedaquiline hoặc linezolid (hoặc cả hai) |

```match
{"prompt": "Phân loại từng kiểu kháng thuốc.", "pairs": [["Kháng rifampicin và isoniazid, nhạy fluoroquinolone", "Lao đa kháng"], ["Chỉ kháng isoniazid", "Lao kháng isoniazid"], ["Lao đa kháng kèm kháng levofloxacin", "Lao tiền siêu kháng"], ["Lao đa kháng kèm kháng moxifloxacin và bedaquiline", "Lao siêu kháng"], ["Kháng rifampicin, chưa xét nghiệm isoniazid", "Lao kháng rifampicin"]]}
```

**Kháng thuốc xuất hiện thế nào.** *M. tuberculosis* không trao đổi gen kháng thuốc giữa các tế bào. Kháng thuốc đến từ đột biến nhiễm sắc thể xảy ra ngẫu nhiên. Trong một quần thể lớn (một hang có thể chứa 10⁸ đến 10⁹ vi khuẩn), luôn có sẵn chủng đột biến kháng với bất kỳ thuốc nào. Phối hợp thuốc hiệu quả sẽ tiêu diệt chúng; điều trị không đầy đủ sẽ chọn lọc chúng. Đó là kháng thuốc **mắc phải**. Khi người bệnh lao kháng thuốc lây cho người khác, đó là kháng thuốc **lây truyền** (nguyên phát), hiện là nguồn chính của lao đa kháng trên thế giới.

## Trong thực tế

- Năm 2025, WHO ước tính khoảng 370.000 người mắc lao kháng rifampicin và khoảng 140.000 người tử vong; chỉ 42% được điều trị ([WHO, 2026](https://cdn.who.int/media/docs/default-source/hq-tuberculosis/global-tb-report-2026_information-sheet.pdf)).
- Điều trị thay đổi rất nhanh: từ 18 đến 24 tháng có thuốc tiêm sang phác đồ uống 6 tháng như **BPaLM** và **BDLLfxC** (Giai đoạn 11).
- Sau kết quả kháng rifampicin, phòng xét nghiệm làm nhanh xét nghiệm kháng fluoroquinolone (Xpert MTB/XDR, LPA hoặc tNGS) và nuôi cấy làm kháng sinh đồ với bedaquiline và linezolid.

## Điều cần mang theo

- Lao kháng rifampicin được xử trí như lao đa kháng; kháng thêm fluoroquinolone là "tiền siêu kháng".
- Kháng thuốc đến từ đột biến nhiễm sắc thể được chọn lọc khi điều trị không đầy đủ, sau đó lan qua lây truyền.
- Phần lớn người bệnh kháng rifampicin vẫn chưa được điều trị.
- Phác đồ uống ngắn hạn hiện là tiêu chuẩn cho lao đa kháng/kháng rifampicin.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao vi khuẩn lao không 'nhận' gen kháng thuốc từ vi khuẩn khác như E. coli?", "a": "M. tuberculosis không có plasmid và hầu như không chuyển gen ngang. Kháng thuốc đến từ đột biến trên nhiễm sắc thể của chính nó."},
 {"q": "Một người chưa từng điều trị lao bị lao đa kháng. Họ mắc bằng cách nào?", "a": "Khả năng cao là kháng thuốc lây truyền: họ bị nhiễm một chủng đã kháng sẵn."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Kháng thuốc mắc phải | Do người bệnh không uống thuốc | Kháng thuốc được chọn lọc trong khi điều trị, thường do lỗi hệ thống như sai phác đồ hay thiếu thuốc |
| Kháng thuốc lây truyền | Hiếm gặp | Nhiễm chủng đã kháng sẵn; con đường chính hiện nay |
| Lao siêu kháng | Kháng tất cả các thuốc | Tiền siêu kháng kèm kháng bedaquiline hoặc linezolid (định nghĩa 2021) |

## Đọc thêm

- WHO. Meeting report on the definition of extensively drug-resistant TB. 2021. [WHO](https://www.who.int/publications/i/item/9789240018662)
- Kendall EA và cộng sự. Burden of transmitted MDR-TB. *Lancet Respir Med* 2015. [PMID 26597127](https://pubmed.ncbi.nlm.nih.gov/26597127/) · [DOI](https://doi.org/10.1016/S2213-2600(15)00458-0)
