# Các gen kháng thuốc chính

> [Danh mục mutation (đột biến) của WHO, ấn bản 3 (2026)](https://www.who.int/publications/i/item/9789240124653) là tài liệu tham chiếu để phân loại từng mutation. Bảng này chỉ liệt kê các gen chính.

| Thuốc | Gen chính | Mutation điển hình | Ghi chú |
| --- | --- | --- | --- |
| Rifampicin | *rpoB* | S450L, H445Y, D435V (vùng RRDR 81 bp) | Một số mutation "ranh giới" (ví dụ L430P, H445N) gây kháng mức thấp, MGIT có thể bỏ sót |
| Isoniazid | *katG*, vùng khởi động *inhA*, *fabG1* | *katG* S315T; *inhA* c.-777C>T (c.-15C>T) | Mutation *inhA* gây kháng chéo ethionamide |
| Ethambutol | *embB* | M306V/I, G406, Q497 | Drug susceptibility testing (kháng sinh đồ) kiểu hình với ethambutol kém tin cậy |
| Pyrazinamide | *pncA* | Nhiều, rải rác khắp gen | Mutation mất chức năng ở bất kỳ vị trí nào của *pncA* |
| Fluoroquinolone | *gyrA*, *gyrB* | *gyrA* A90V, S91P, D94G/N/Y | D94G gây kháng moxifloxacin mức cao |
| Bedaquiline | *Rv0678* (*mmpR5*), *atpE*, *pepQ* | Nhiều kiểu chèn, mất đoạn ở *Rv0678* | Đồng thời làm tăng MIC của clofazimine |
| Linezolid | *rplC*, *rrl* | *rplC* C154R | Hiếm nhưng đang tăng |
| Delamanid, pretomanid | *ddn*, *fgd1*, *fbiA-D* | Đa dạng | Bằng chứng trong danh mục còn hạn chế |
| Aminoglycoside | *rrs*, vùng khởi động *eis* | *rrs* A1401G | *eis* gây kháng kanamycin, không phải amikacin |

```match
{"prompt": "Ghép mỗi mutation với thuốc bị ảnh hưởng.", "pairs": [["rpoB S450L", "Rifampicin"], ["katG S315T", "Isoniazid"], ["gyrA D94G", "Fluoroquinolone"], ["Rv0678 lệch khung", "Bedaquiline"], ["rrs A1401G", "Amikacin"]]}
```

## Nguồn tham khảo

- Phelan JE và cộng sự. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019. [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
