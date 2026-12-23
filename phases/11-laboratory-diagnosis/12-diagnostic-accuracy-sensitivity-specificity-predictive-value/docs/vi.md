# Độ chính xác chẩn đoán: độ nhạy, độ đặc hiệu, giá trị tiên đoán

> Một xét nghiệm không có một độ chính xác cố định: ý nghĩa của nó thay đổi theo đối tượng được xét nghiệm.

**Giai đoạn:** 11 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần học trước:** 11-06
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một huyện bắt đầu sàng lọc toàn bộ công nhân nhà máy bằng một xét nghiệm "đặc hiệu 98%". Trong vòng một tháng, hàng chục công nhân khỏe mạnh được báo là mắc lao. Xét nghiệm không có lỗi gì. Nhóm đã quên rằng giá trị tiên đoán phụ thuộc vào tỷ lệ hiện mắc.

## Khái niệm

So sánh xét nghiệm với tiêu chuẩn tham chiếu (thường là nuôi cấy) trong bảng 2×2:

| | Tham chiếu dương tính | Tham chiếu âm tính |
| --- | --- | --- |
| Xét nghiệm dương tính | Dương tính thật (TP) | dương tính giả (FP) |
| Xét nghiệm âm tính | âm tính giả (FN) | Âm tính thật (TN) |

- **Độ nhạy** = TP / (TP + FN)
- **Độ đặc hiệu** = TN / (TN + FP)

- **PPV** = TP / (TP + FP)
- **NPV** = TN / (TN + FN)

- **Độ nhạy** và **độ đặc hiệu** mô tả xét nghiệm (trong một quần thể và loại bệnh phẩm nhất định).
- **Giá trị tiên đoán dương và âm** (PPV, NPV) mô tả ý nghĩa của kết quả với người bệnh trước mặt bạn, và chúng thay đổi theo **tỷ lệ hiện mắc**.

Thử nghiệm: đặt độ nhạy 90% và độ đặc hiệu 98%, rồi thay đổi tỷ lệ hiện mắc từ 20% (người có triệu chứng tại phòng khám chuyên khoa) xuống 0,5% (sàng lọc cộng đồng). Quan sát PPV và số dương tính giả.

```calc
accuracy
```

## Trong thực tế

```media
{"items": [{"kind": "image", "src": "media/cxr-miliary.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Lao kê", "note": "Các nốt nhỏ rải đều khắp hai phổi, do lan theo đường máu.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons", "w": 820, "h": 741}, {"kind": "image", "src": "media/cxr-tree-in-bud.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_and_CT_of_tree-in-bud_sign_post-primary_pulmonary_tuberculosis.jpg", "title": "Dấu hiệu nụ cây trên X-quang và CT", "note": "Lan theo lòng phế quản, nhìn thấy dưới dạng các nốt phân nhánh nhỏ. CT cho thấy rõ hơn phim thường rất nhiều.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons", "w": 309, "h": 267}]}
```

- Xpert MTB/RIF Ultra có độ nhạy cao ở lao AFB dương tính nhưng thấp hơn ở lao AFB âm tính, lao trẻ em và lao/HIV. Kết quả âm tính không loại trừ lao khi nghi ngờ lâm sàng cao.
- Sàng lọc ở nơi tỷ lệ thấp (ví dụ X-quang cộng đồng) tạo ra nhiều dương tính giả, nên kết quả dương tính cần xác nhận bằng xét nghiệm thứ hai có độ đặc hiệu cao.
- Ở nơi tỷ lệ rất thấp, kết quả kháng rifampicin có PPV thấp hơn, nên WHO đề nghị xét nghiệm xác nhận trong một số tình huống.
- Nghiên cứu độ chính xác chẩn đoán được báo cáo theo bảng kiểm **STARD** (dự án tổng hợp Giai đoạn 13).

## Ý chính

- Độ nhạy và độ đặc hiệu thuộc về xét nghiệm; PPV và NPV thuộc về bối cảnh.
- Khi tỷ lệ hiện mắc giảm, PPV giảm và dương tính giả tăng.
- Xác nhận kết quả sàng lọc dương tính bằng xét nghiệm đặc hiệu.
- Xét nghiệm âm tính mà nghi ngờ lâm sàng cao vẫn cần đánh giá thêm.

## Tự kiểm tra

```quiz
[
 {"q": "Xét nghiệm độ nhạy 90%, độ đặc hiệu 98% được dùng ở nơi tỷ lệ hiện mắc 1%. PPV khoảng bao nhiêu?", "options": ["Khoảng 98%", "Khoảng 90%", "Khoảng 30%", "Khoảng 1%"], "answer": 2, "explain": "Trên 10.000 người: 90 dương tính thật và khoảng 198 dương tính giả, nên PPV ≈ 90/288 ≈ 31%."},
 {"q": "Chỉ số nào ít bị ảnh hưởng bởi tỷ lệ hiện mắc nhất?", "options": ["PPV", "NPV", "Độ đặc hiệu", "Số dương tính giả"], "answer": 2, "explain": "Độ đặc hiệu là đặc tính của xét nghiệm ở người không có bệnh."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Độ nhạy | Khả năng kết quả dương tính là đúng | Tỷ lệ người có bệnh cho kết quả dương tính |
| Độ đặc hiệu | Khả năng kết quả âm tính là đúng | Tỷ lệ người không có bệnh cho kết quả âm tính |
| PPV | Giống độ đặc hiệu | Tỷ lệ kết quả dương tính là thật; phụ thuộc tỷ lệ hiện mắc |
| Tiêu chuẩn tham chiếu | Sự thật hoàn hảo | Xét nghiệm so sánh tốt nhất hiện có, thường là nuôi cấy, vốn cũng bỏ sót một số ca lao |

## Đọc thêm

- Bossuyt PM và cộng sự. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. *BMJ* 2015. [PMID 26511519](https://pubmed.ncbi.nlm.nih.gov/26511519/) · [DOI](https://doi.org/10.1136/bmj.h5527)
- Zifodya JS và cộng sự. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Kendall EA và cộng sự. Whom tuberculosis tests detect and why it matters: implications for diagnostic algorithms. *Lancet Microbe* 2025. [PMID 41115442](https://pubmed.ncbi.nlm.nih.gov/41115442/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101237) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/)
- Kendall EA. Novel near-point-of-care TB molecular tests: navigating the repercussions of sensitivity tradeoffs. *Int J Tuberc Lung Dis* 2026. [PMID 42538628](https://pubmed.ncbi.nlm.nih.gov/42538628/) · [DOI](https://doi.org/10.5588/ijtld.25.0793)
