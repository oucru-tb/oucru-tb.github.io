# Thuốc lao hoạt động như thế nào

> Mỗi thuốc tấn công một đích khác nhau ở một quần thể vi khuẩn khác nhau; phối hợp lại chúng tiệt khuẩn.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Kiến thức
**Bài cần học trước:** 02-07
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Vì sao điều trị lao cần nhiều thuốc trong nhiều tháng, trong khi nhiễm trùng tiết niệu chỉ cần một thuốc trong vài ngày? Vì sao kháng rifampicin thay đổi mọi thứ còn kháng ethambutol ít ảnh hưởng? Câu trả lời nằm ở đích tác động của thuốc và các quần thể vi khuẩn khác nhau trong cơ thể người bệnh.

## Khái niệm

![Vị trí tác động của các thuốc lao chính. Chữ cái là ký hiệu thuốc chuẩn.](../figures/drug-targets.svg)

| Thuốc | Đích tác động | Tác dụng chính |
| --- | --- | --- |
| Isoniazid (H) | Tổng hợp acid mycolic (InhA), sau khi được KatG hoạt hóa | Diệt nhanh vi khuẩn đang phân chia (diệt khuẩn sớm) |
| Rifampicin (R) | RNA polymerase (RpoB) | Diệt vi khuẩn đang phân chia và bán ngủ; thuốc tiệt khuẩn chủ chốt |
| Pyrazinamide (Z) | Được PncA hoạt hóa thành acid pyrazinoic; tác dụng tốt nhất ở pH acid | Tiệt khuẩn ở vùng acid, viêm, chủ yếu trong 2 tháng đầu |
| Ethambutol (E) | Tổng hợp arabinogalactan (EmbB) | Chủ yếu bảo vệ các thuốc đi kèm khỏi kháng thuốc |
| Fluoroquinolone (Lfx, Mfx) | DNA gyrase (GyrA, GyrB) | Diệt khuẩn; chủ chốt trong drug-resistant TB (lao kháng thuốc) |
| Bedaquiline (B) | ATP synthase (AtpE) | Diệt khuẩn và tiệt khuẩn; xương sống của phác đồ drug-resistant TB |
| Linezolid (L) | Ribosome (23S rRNA, RplC) | Ức chế tổng hợp protein; mạnh nhưng độc |
| Pretomanid, delamanid | Nitroimidazole, được Ddn hoạt hóa | Ức chế tổng hợp vách và gây độc hô hấp tế bào |
| Clofazimine (C) | Chưa rõ; chu trình oxy hóa khử, màng | Tác dụng chậm, tiệt khuẩn; gây sạm da |

**Các quần thể trong cơ thể người bệnh:** vi khuẩn phân chia nhanh ở thành hang (bị isoniazid diệt nhanh), vi khuẩn phân chia chậm trong môi trường acid hoặc bã đậu (rifampicin, pyrazinamide, bedaquiline), và **tế bào tồn lưu** gần như ngủ, dung nạp thuốc mà không có kháng thuốc di truyền. Giai đoạn duy trì kéo dài nhắm vào những vi khuẩn sống sót này.

```match
{"prompt": "Ghép mỗi thuốc với đích tác động.", "pairs": [["Rifampicin", "RNA polymerase"], ["Isoniazid", "Tổng hợp acid mycolic (InhA)"], ["Bedaquiline", "ATP synthase"], ["Moxifloxacin", "DNA gyrase"], ["Linezolid", "Ribosome"]]}
```

## Trong thực tế

- **Tiền thuốc** (isoniazid, pyrazinamide, pretomanid, delamanid, ethionamide) cần vi khuẩn hoạt hóa; mutation (đột biến) ở enzyme hoạt hóa (katG, pncA, ddn, ethA) gây kháng thuốc.
- **Giai đoạn tấn công** (2 tháng đầu) dùng nhiều thuốc để diệt nhanh và ngăn kháng thuốc; **giai đoạn duy trì** để tiệt khuẩn.
- **Dung nạp** thuốc (tế bào tồn lưu) không phải kháng thuốc: các vi khuẩn này vẫn bị chính thuốc đó tiêu diệt theo thời gian.

## Điều cần mang theo

- Mỗi thuốc có đích tác động riêng; tiền thuốc cần vi khuẩn hoạt hóa.
- Rifampicin và bedaquiline là xương sống tiệt khuẩn; isoniazid diệt nhanh giai đoạn đầu.
- Các quần thể vi khuẩn khác nhau giải thích vì sao cần nhiều thuốc trong nhiều tháng.
- Dung nạp và kháng thuốc là hai khái niệm khác nhau.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao ethambutol được gọi là thuốc 'đi kèm'?", "a": "Vai trò chính của nó trong điều trị hàng một là bảo vệ rifampicin và isoniazid khỏi kháng thuốc, nhất là khi kháng isoniazid chưa được phát hiện."},
 {"q": "Tiền thuốc là gì, và vì sao quan trọng với kháng thuốc?", "a": "Là thuốc được enzyme vi khuẩn hoạt hóa. Mutation mất chức năng ở enzyme đó gây kháng thuốc, thường ở bất kỳ vị trí nào trong gen (ví dụ pncA)."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Tác dụng tiệt khuẩn | Diệt vi khuẩn nhanh | Diệt các vi khuẩn chậm, tồn lưu gây tái phát |
| Tiền thuốc | Thuốc yếu hơn | Thuốc phải được enzyme vi khuẩn hoạt hóa |
| Tế bào tồn lưu | Chủng mutation kháng thuốc | Vi khuẩn chậm phát triển, dung nạp thuốc, không có mutation kháng |

## Đọc thêm

- Dartois VA, Rubin EJ. Anti-tuberculosis treatment strategies and drug development. *Nat Rev Microbiol* 2022. [PMID 35478222](https://pubmed.ncbi.nlm.nih.gov/35478222/) · [DOI](https://doi.org/10.1038/s41579-022-00731-y)
