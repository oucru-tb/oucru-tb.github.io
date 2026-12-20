# Cơ sở sinh học của TST và IGRA

> Cả hai xét nghiệm đều hỏi cùng một câu: tế bào T của bạn có nhớ vi khuẩn lao không?

**Giai đoạn:** 03 Vật chủ, lây truyền và miễn dịch
**Loại bài:** Kiến thức
**Bài cần học trước:** 03-06
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một sinh viên y đã tiêm BCG có phản ứng da 12 mm. Một người đàn ông nhiễm HIV bị miliary TB (lao kê) có IGRA âm tính. Cả hai kết quả đều hợp lý khi bạn biết xét nghiệm đo gì.

## Khái niệm

Cả hai xét nghiệm đều phát hiện **trí nhớ tế bào T** với antigen (kháng nguyên) vi khuẩn lao. Không xét nghiệm nào phát hiện vi khuẩn.

| | Phản ứng da tuberculin (TST) | Xét nghiệm giải phóng interferon-gamma (IGRA) |
| --- | --- | --- |
| Antigen | PPD: hỗn hợp thô hơn 200 protein vi khuẩn lao | ESAT-6 và CFP-10 (một số xét nghiệm có thêm TB7.7), mã hóa ở vùng RD1 |
| Thực hiện | Tiêm trong da; đọc vùng cứng sau 48 đến 72 giờ | Ủ máu với antigen trong phòng xét nghiệm; đo IFN-γ |
| Phản ứng chéo với BCG | Có, nhất là khi tiêm BCG sau sơ sinh hoặc tiêm nhắc | Không: RD1 đã mất ở mọi chủng BCG |
| Phản ứng chéo với phần lớn NTM | Có | Không, trừ *M. kansasii*, *M. marinum*, *M. szulgai* |
| Số lần đến khám | Hai | Một |

**RD1** (vùng khác biệt 1) có ở *M. tuberculosis* nhưng đã mất ở mọi chủng BCG trong quá trình tạo vắc-xin. Vì vậy IGRA đặc hiệu hơn ở người đã tiêm BCG.

Cả hai có thể **false negative (âm tính giả)** khi tế bào T bị suy giảm hoặc mất đáp ứng: HIV giai đoạn muộn, chính bệnh lao nặng, suy dinh dưỡng, corticoid, trẻ sơ sinh.

```reveal
[
 {"q": "Vì sao sinh viên đã tiêm BCG có thể có TST dương tính nhưng IGRA âm tính?", "a": "PPD có antigen chung với BCG, còn ESAT-6 và CFP-10 không có trong BCG. Phản ứng TST có thể do BCG, không phải do nhiễm lao."},
 {"q": "Vì sao IGRA có thể âm tính ở người bệnh miliary TB nhiễm HIV giai đoạn muộn?", "a": "Xét nghiệm cần tế bào T còn chức năng để giải phóng IFN-γ. Suy giảm miễn dịch nặng hoặc bệnh quá nặng làm giảm đáp ứng."}
]
```

## Trong thực tế

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Mantoux_test.jpg", "href": "https://commons.wikimedia.org/wiki/File:Mantoux_test.jpg", "title": "Đọc kết quả test Mantoux", "note": "Đo đường kính cục cứng ngang cẳng tay, không đo quầng đỏ.", "credit": "Public domain, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/IDR%2B.jpg", "href": "https://commons.wikimedia.org/wiki/File:IDR%2B.jpg", "title": "Test tuberculin dương tính, 15 mm", "note": "Cục cứng được đọc trong khoảng 48 đến 72 giờ.", "credit": "Grook Da Oger, CC BY-SA 3.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png", "href": "https://commons.wikimedia.org/wiki/File:Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png", "title": "IGRA hoạt động thế nào", "note": "Sơ đồ đã công bố về nguyên lý xét nghiệm: các peptide đặc hiệu MTBC kích thích tế bào T của người bệnh, và lượng IFN-γ giải phóng được đo lại.", "credit": "Chloé Albert-Vega,Dina M. Tawfik, Sophie Trouillet-Assant, L, CC BY-SA 4.0, Wikimedia Commons"}]}
```

- Không xét nghiệm nào phân biệt nhiễm lao với bệnh lao, và không dự đoán tốt ai sẽ tiến triển. Công dụng chính là tìm người nhiễm lao có thể hưởng lợi từ preventive treatment (điều trị dự phòng).
- Các xét nghiệm da mới dùng antigen ESAT-6 và CFP-10 (TBST) được WHO khuyến cáo như một lựa chọn thay thế TST và IGRA.
- Kết quả âm tính không bao giờ loại trừ lao hoạt động ở người đang ốm.

## Điều cần mang theo

- TST và IGRA đo trí nhớ tế bào T, không phải vi khuẩn.
- Antigen IGRA thuộc vùng RD1, không có trong BCG, nên IGRA tránh được phản ứng chéo với BCG.
- Cả hai có thể âm tính khi suy giảm miễn dịch nặng và khi đang bị lao hoạt động.
- Không xét nghiệm nào phân biệt nhiễm lao với bệnh lao.

## Tự kiểm tra

```quiz
[
 {"q": "IGRA dùng antigen nào?", "options": ["PPD", "ESAT-6 và CFP-10", "Lipoarabinomannan", "Acid mycolic"], "answer": 1, "explain": "ESAT-6 và CFP-10 được mã hóa ở vùng RD1."},
 {"q": "IGRA âm tính ở người ho, sốt và có hang trên X-quang nghĩa là…", "options": ["Loại trừ lao", "Vẫn có khả năng cao là lao; xét nghiệm đờm", "Người bệnh bị NTM", "BCG đã có tác dụng"], "answer": 1, "explain": "IGRA không phải xét nghiệm chẩn đoán lao hoạt động."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| IGRA | Xét nghiệm máu chẩn đoán bệnh lao | Xét nghiệm máu đo trí nhớ tế bào T với antigen lao |
| RD1 | Gen kháng thuốc | Vùng bộ gen có ở M. tuberculosis nhưng đã mất ở BCG |
| Mất đáp ứng (anergy) | Mệt mỏi | Tế bào T không đáp ứng với antigen lẽ ra phải nhận diện |

## Đọc thêm

- Pai M và cộng sự. Gamma interferon release assays for detection of Mycobacterium tuberculosis infection. *Clin Microbiol Rev* 2014. [PMID 24396134](https://pubmed.ncbi.nlm.nih.gov/24396134/) · [DOI](https://doi.org/10.1128/CMR.00034-13)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis, tests for TB infection. 2022. [WHO](https://www.who.int/publications/i/item/9789240056084)
