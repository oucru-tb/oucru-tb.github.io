# Độ chính xác chẩn đoán: độ nhạy, độ đặc hiệu, giá trị tiên đoán

> Một xét nghiệm không có một độ chính xác cố định: ý nghĩa của nó thay đổi theo đối tượng được xét nghiệm.

**Giai đoạn:** 09 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần học trước:** 09-06
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một huyện bắt đầu sàng lọc toàn bộ công nhân nhà máy bằng một xét nghiệm "đặc hiệu 98%". Trong vòng một tháng, hàng chục công nhân khỏe mạnh được báo là mắc lao. Xét nghiệm không có lỗi gì. Nhóm đã quên rằng giá trị tiên đoán phụ thuộc vào prevalence (tỷ lệ hiện mắc).

## Khái niệm

So sánh xét nghiệm với tiêu chuẩn tham chiếu (thường là nuôi cấy) trong bảng 2×2:

| | Tham chiếu dương tính | Tham chiếu âm tính |
| --- | --- | --- |
| Xét nghiệm dương tính | Dương tính thật (TP) | False positive (dương tính giả) (FP) |
| Xét nghiệm âm tính | False negative (âm tính giả) (FN) | Âm tính thật (TN) |

- **Sensitivity (độ nhạy)** = TP / (TP + FN)
- **Specificity (độ đặc hiệu)** = TN / (TN + FP)

- **PPV** = TP / (TP + FP)
- **NPV** = TN / (TN + FN)

- **Sensitivity** và **specificity** mô tả xét nghiệm (trong một quần thể và loại bệnh phẩm nhất định).
- **Positive predictive value (giá trị tiên đoán dương) và âm** (PPV, NPV) mô tả ý nghĩa của kết quả với người bệnh trước mặt bạn, và chúng thay đổi theo **prevalence**.

Thử nghiệm: đặt sensitivity 90% và specificity 98%, rồi thay đổi prevalence từ 20% (người có triệu chứng tại phòng khám chuyên khoa) xuống 0,5% (sàng lọc cộng đồng). Quan sát PPV và số false positive.

```calc
accuracy
```

## Trong thực tế

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Chest_radiograph_of_miliary_tuberculosis_1.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Lao kê", "note": "Các nốt nhỏ rải đều khắp hai phổi, do lan theo đường máu.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Chest_X-ray_and_CT_of_tree-in-bud_sign_post-primary_pulmonary_tuberculosis.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_and_CT_of_tree-in-bud_sign_post-primary_pulmonary_tuberculosis.jpg", "title": "Dấu hiệu nụ cây trên X-quang và CT", "note": "Lan theo lòng phế quản, nhìn thấy dưới dạng các nốt phân nhánh nhỏ. CT cho thấy rõ hơn phim thường rất nhiều.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons"}]}
```

- Xpert MTB/RIF Ultra có sensitivity cao ở lao AFB dương tính nhưng thấp hơn ở lao AFB âm tính, lao trẻ em và lao/HIV. Kết quả âm tính không loại trừ lao khi nghi ngờ lâm sàng cao.
- Sàng lọc ở nơi tỷ lệ thấp (ví dụ X-quang cộng đồng) tạo ra nhiều false positive, nên kết quả dương tính cần xác nhận bằng xét nghiệm thứ hai có specificity cao.
- Ở nơi tỷ lệ rất thấp, kết quả kháng rifampicin có PPV thấp hơn, nên WHO đề nghị xét nghiệm xác nhận trong một số tình huống.
- Nghiên cứu độ chính xác chẩn đoán được báo cáo theo bảng kiểm **STARD** (dự án tổng hợp Giai đoạn 13).

## Điều cần mang theo

- Sensitivity và specificity thuộc về xét nghiệm; PPV và NPV thuộc về bối cảnh.
- Khi prevalence giảm, PPV giảm và false positive tăng.
- Xác nhận kết quả sàng lọc dương tính bằng xét nghiệm đặc hiệu.
- Xét nghiệm âm tính mà nghi ngờ lâm sàng cao vẫn cần đánh giá thêm.

## Tự kiểm tra

```quiz
[
 {"q": "Xét nghiệm sensitivity 90%, specificity 98% được dùng ở nơi prevalence 1%. PPV khoảng bao nhiêu?", "options": ["Khoảng 98%", "Khoảng 90%", "Khoảng 30%", "Khoảng 1%"], "answer": 2, "explain": "Trên 10.000 người: 90 dương tính thật và khoảng 198 false positive, nên PPV ≈ 90/288 ≈ 31%."},
 {"q": "Chỉ số nào ít bị ảnh hưởng bởi prevalence nhất?", "options": ["PPV", "NPV", "Specificity", "Số false positive"], "answer": 2, "explain": "Specificity là đặc tính của xét nghiệm ở người không có bệnh."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Sensitivity | Khả năng kết quả dương tính là đúng | Tỷ lệ người có bệnh cho kết quả dương tính |
| Specificity | Khả năng kết quả âm tính là đúng | Tỷ lệ người không có bệnh cho kết quả âm tính |
| PPV | Giống specificity | Tỷ lệ kết quả dương tính là thật; phụ thuộc prevalence |
| Tiêu chuẩn tham chiếu | Sự thật hoàn hảo | Xét nghiệm so sánh tốt nhất hiện có, thường là nuôi cấy, vốn cũng bỏ sót một số ca lao |

## Đọc thêm

- Bossuyt PM và cộng sự. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. *BMJ* 2015. [PMID 26511519](https://pubmed.ncbi.nlm.nih.gov/26511519/) · [DOI](https://doi.org/10.1136/bmj.h5527)
- Zifodya JS và cộng sự. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
