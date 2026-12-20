# Tổng quan về lao kháng thuốc

> Phần lớn drug-resistant TB (lao kháng thuốc) hiện nay là bị lây, không phải tự sinh ra: nó lan từ người sang người.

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
| MDR-TB (lao đa kháng) | Kháng ít nhất isoniazid và rifampicin |
| Lao kháng isoniazid (Hr-TB) | Kháng isoniazid, nhạy rifampicin |
| Pre-XDR-TB (lao tiền siêu kháng) | MDR-TB/kháng rifampicin kèm kháng bất kỳ fluoroquinolone nào |
| XDR-TB (lao siêu kháng) | Pre-XDR-TB kèm kháng bedaquiline hoặc linezolid (hoặc cả hai) |

```match
{"prompt": "Phân loại từng kiểu kháng thuốc.", "pairs": [["Kháng rifampicin và isoniazid, nhạy fluoroquinolone", "MDR-TB"], ["Chỉ kháng isoniazid", "Lao kháng isoniazid"], ["MDR-TB kèm kháng levofloxacin", "Pre-XDR-TB"], ["MDR-TB kèm kháng moxifloxacin và bedaquiline", "XDR-TB"], ["Kháng rifampicin, chưa xét nghiệm isoniazid", "Lao kháng rifampicin"]]}
```

**Kháng thuốc xuất hiện thế nào.** *M. tuberculosis* không trao đổi gen kháng thuốc giữa các tế bào. Kháng thuốc đến từ mutation (đột biến) nhiễm sắc thể xảy ra ngẫu nhiên. Trong một quần thể lớn (một hang có thể chứa 10⁸ đến 10⁹ vi khuẩn), luôn có sẵn chủng mutation kháng với bất kỳ thuốc nào. Phối hợp thuốc hiệu quả sẽ tiêu diệt chúng; điều trị không đầy đủ sẽ chọn lọc chúng. Đó là kháng thuốc **mắc phải**. Khi người bệnh drug-resistant TB lây cho người khác, đó là kháng thuốc **lây truyền** (nguyên phát), hiện là nguồn chính của MDR-TB trên thế giới.

## Trong thực tế

- Năm 2025, WHO ước tính khoảng 370.000 người mắc lao kháng rifampicin và khoảng 140.000 người tử vong; chỉ 42% được điều trị ([WHO, 2026](https://cdn.who.int/media/docs/default-source/hq-tuberculosis/global-tb-report-2026_information-sheet.pdf)).
- Điều trị thay đổi rất nhanh: từ 18 đến 24 tháng có thuốc tiêm sang phác đồ uống 6 tháng như **BPaLM** và **BDLLfxC** (Giai đoạn 11).
- Sau kết quả kháng rifampicin, phòng xét nghiệm làm nhanh xét nghiệm kháng fluoroquinolone (Xpert MTB/XDR, LPA hoặc tNGS) và nuôi cấy làm drug susceptibility testing (kháng sinh đồ) với bedaquiline và linezolid.

## Điều cần mang theo

- Lao kháng rifampicin được xử trí như MDR-TB; kháng thêm fluoroquinolone là "tiền siêu kháng".
- Kháng thuốc đến từ mutation nhiễm sắc thể được chọn lọc khi điều trị không đầy đủ, sau đó lan qua lây truyền.
- Phần lớn người bệnh kháng rifampicin vẫn chưa được điều trị.
- Phác đồ uống ngắn hạn hiện là tiêu chuẩn cho MDR-TB/kháng rifampicin.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao vi khuẩn lao không 'nhận' gen kháng thuốc từ vi khuẩn khác như E. coli?", "a": "M. tuberculosis không có plasmid và hầu như không chuyển gen ngang. Kháng thuốc đến từ mutation trên nhiễm sắc thể của chính nó."},
 {"q": "Một người chưa từng điều trị lao bị MDR-TB. Họ mắc bằng cách nào?", "a": "Khả năng cao là kháng thuốc lây truyền: họ bị nhiễm một chủng đã kháng sẵn."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Kháng thuốc mắc phải | Do người bệnh không uống thuốc | Kháng thuốc được chọn lọc trong khi điều trị, thường do lỗi hệ thống như sai phác đồ hay thiếu thuốc |
| Kháng thuốc lây truyền | Hiếm gặp | Nhiễm chủng đã kháng sẵn; con đường chính hiện nay |
| XDR-TB | Kháng tất cả các thuốc | Tiền siêu kháng kèm kháng bedaquiline hoặc linezolid (định nghĩa 2021) |

## Đọc thêm

- WHO. Meeting report on the definition of extensively drug-resistant TB. 2021. [WHO](https://www.who.int/publications/i/item/9789240018662)
- Kendall EA và cộng sự. Burden of transmitted MDR-TB. *Lancet Respir Med* 2015. [PMID 26597127](https://pubmed.ncbi.nlm.nih.gov/26597127/) · [DOI](https://doi.org/10.1016/S2213-2600(15)00458-0)
