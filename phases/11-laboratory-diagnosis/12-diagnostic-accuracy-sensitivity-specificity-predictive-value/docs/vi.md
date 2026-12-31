# Độ chính xác chẩn đoán: độ nhạy, độ đặc hiệu, giá trị tiên đoán

> Một xét nghiệm không có một độ chính xác cố định: ý nghĩa của nó thay đổi theo đối tượng được xét nghiệm.

**Giai đoạn:** 11 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 11-06
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một huyện bắt đầu sàng lọc toàn bộ công nhân nhà máy bằng một xét nghiệm "đặc hiệu 98%". Trong vòng một tháng, hàng chục công nhân khỏe mạnh được báo là mắc lao. Xét nghiệm không có lỗi gì. Nhóm đã quên rằng giá trị tiên đoán phụ thuộc vào tỷ lệ hiện mắc.

## Khái niệm

So sánh xét nghiệm với tiêu chuẩn tham chiếu (thường là nuôi cấy) trong bảng 2×2:

| | Tham chiếu dương tính | Tham chiếu âm tính |
| --- | --- | --- |
| Xét nghiệm dương tính | Dương tính thật (TP) | Dương tính giả (FP) |
| Xét nghiệm âm tính | Âm tính giả (FN) | Âm tính thật (TN) |

- **Độ nhạy** = TP / (TP + FN)
- **Độ đặc hiệu** = TN / (TN + FP)

- **Giá trị tiên đoán dương (PPV)** = TP / (TP + FP)
- **Giá trị tiên đoán âm (NPV)** = TN / (TN + FN)

- **Độ nhạy** và **độ đặc hiệu** mô tả xét nghiệm (trong một quần thể và loại bệnh phẩm nhất định).
- **Giá trị tiên đoán dương và âm** (PPV, NPV) mô tả ý nghĩa của kết quả với người bệnh trước mặt bạn, và chúng thay đổi theo **tỷ lệ hiện mắc**.

Thử nghiệm: đặt độ nhạy 90% và độ đặc hiệu 98%, rồi thay đổi tỷ lệ hiện mắc từ 20% (người có triệu chứng tại phòng khám chuyên khoa) xuống 0,5% (sàng lọc cộng đồng). Quan sát PPV và số dương tính giả.

```calc
accuracy
```

### Tính bằng số người, không bằng phần trăm

Cách ít nhầm nhất là hình dung 1.000 người được xét nghiệm. Bảng dưới dùng độ nhạy 90,7% và độ đặc hiệu 94,8% của Xpert Ultra (Horne và cộng sự, 2025):

| Trên 1.000 người | Tỷ lệ mắc lao 2,5% | Tỷ lệ mắc lao 10% | Tỷ lệ mắc lao 30% |
| --- | --- | --- | --- |
| Người mắc lao | 25 | 100 | 300 |
| Dương tính thật | 23 | 91 | 272 |
| Âm tính giả (bị bỏ sót) | 2 | 9 | 28 |
| Dương tính giả | 51 | 47 | 36 |
| Giá trị tiên đoán dương | 31% | 66% | 88% |
| Giá trị tiên đoán âm | 99,7% | 98,9% | 96,0% |

Cùng một xét nghiệm nhưng câu hỏi cần đặt ra lại khác. Khi sàng lọc cộng đồng, câu hỏi là trong số người dương tính, ai thật sự mắc lao. Ở phòng khám chuyên khoa, câu hỏi là trong số người âm tính, ai đã bị bỏ sót.

### Tỷ số khả dĩ: từ nghi ngờ ban đầu đến xác suất sau xét nghiệm

Tỷ số khả dĩ (likelihood ratio) cho biết kết quả xét nghiệm làm thay đổi mức nghi ngờ bao nhiêu:

- **Tỷ số khả dĩ dương** = độ nhạy / (1 − độ đặc hiệu). Với Xpert Ultra: 0,907 / 0,052 ≈ 17.
- **Tỷ số khả dĩ âm** = (1 − độ nhạy) / độ đặc hiệu. Với Xpert Ultra: 0,093 / 0,948 ≈ 0,1.

Ví dụ, bác sĩ ước tính người bệnh có 50% khả năng mắc lao trước xét nghiệm, tức là tỷ số chênh bằng 1. Kết quả Ultra âm tính đưa tỷ số chênh về 1 × 0,1 = 0,1, tương ứng xác suất khoảng 9%. Cứ khoảng 11 người như vậy thì vẫn còn 1 người mắc lao. Vì thế kết quả âm tính chưa đủ để dừng tìm bệnh khi nghi ngờ ban đầu cao.

### Kết hợp hai xét nghiệm

- **Nối tiếp:** chỉ người dương tính ở xét nghiệm thứ nhất mới làm xét nghiệm thứ hai. Cách này tăng độ đặc hiệu và giảm độ nhạy.
- **Song song:** làm cả hai, chỉ cần một xét nghiệm dương tính. Cách này tăng độ nhạy và giảm độ đặc hiệu.

Phép nhân đơn giản chỉ đúng khi hai xét nghiệm sai một cách độc lập. Thực tế thường không như vậy. Tổn thương do lao cũ có thể làm cả X-quang và Xpert cùng dương tính giả. Kendall và cộng sự (2025) minh họa bằng X-quang ngực có độ đặc hiệu 80%, sau đó làm Xpert có độ đặc hiệu 99%. Nếu hai xét nghiệm độc lập, có 2 kết quả dương tính giả trên 1.000 người. Nếu hai xét nghiệm có sai số tương quan, con số có thể lên 5 trên 1.000.

## Trong thực tế

```media
{"items": [{"kind": "image", "src": "media/cxr-miliary.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Lao kê", "note": "Các nốt nhỏ rải đều khắp hai phổi, do lan theo đường máu.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons", "w": 820, "h": 741}, {"kind": "image", "src": "media/cxr-tree-in-bud.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_and_CT_of_tree-in-bud_sign_post-primary_pulmonary_tuberculosis.jpg", "title": "Dấu hiệu nụ cây trên X-quang và CT", "note": "Lan theo lòng phế quản, nhìn thấy dưới dạng các nốt phân nhánh nhỏ. CT cho thấy rõ hơn phim thường rất nhiều.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons", "w": 309, "h": 267}]}
```

- Xpert MTB/RIF Ultra có độ nhạy cao ở lao AFB dương tính nhưng thấp hơn ở lao AFB âm tính, lao trẻ em và lao/HIV. Kết quả âm tính không loại trừ lao khi nghi ngờ lâm sàng cao.
- Sàng lọc ở nơi tỷ lệ thấp (ví dụ X-quang cộng đồng) tạo ra nhiều dương tính giả, nên kết quả dương tính cần xác nhận bằng xét nghiệm thứ hai có độ đặc hiệu cao.
- Ở nơi tỷ lệ rất thấp, kết quả kháng rifampicin có PPV thấp hơn, nên WHO đề nghị xét nghiệm xác nhận trong một số tình huống.
- Nghiên cứu độ chính xác chẩn đoán được báo cáo theo bảng kiểm **STARD**.

### Vì sao cùng một xét nghiệm có nhiều độ nhạy khác nhau

**Phổ bệnh.** Người đến khám vì triệu chứng thường có nhiều vi khuẩn hơn người được phát hiện khi sàng lọc. Xét nghiệm vì vậy dễ dương tính hơn ở người đến khám. Trong một ví dụ giả định của Kendall và cộng sự (2025), cùng một xét nghiệm phát hiện được 33% số ca nuôi cấy dương tính trong cộng đồng, 55% ở người có ho và 68% ở người đi khám. Độ nhạy đo ở bệnh viện không dùng được cho chương trình sàng lọc.

**Tiêu chuẩn tham chiếu.** Khi so với Xpert thay vì nuôi cấy, độ nhạy của xét nghiệm trong ví dụ trên tăng từ 68% lên 80%. Xét nghiệm không tốt lên. Tiêu chuẩn tham chiếu đã bỏ sót chính những ca khó nhất.

### Năm câu hỏi khi đọc một nghiên cứu về độ chính xác

Công cụ **QUADAS-2** đánh giá nguy cơ sai lệch qua bốn phần: chọn người bệnh, xét nghiệm cần đánh giá, tiêu chuẩn tham chiếu, trình tự và thời gian. Từ đó có thể đặt năm câu hỏi:

1. Người tham gia có giống người mà bạn định xét nghiệm không? Nghiên cứu so sánh người bệnh nặng với người khỏe mạnh thường cho độ chính xác cao hơn thực tế.
2. Tiêu chuẩn tham chiếu là gì, và có bỏ sót lao ít vi khuẩn không?
3. Người đọc xét nghiệm có biết trước kết quả tham chiếu không?
4. Mọi người tham gia có được làm cùng một tiêu chuẩn tham chiếu không, và kết quả không xác định được xử lý ra sao?
5. Khoảng tin cậy rộng bao nhiêu? Độ nhạy 90% tính trên 20 người bệnh có độ chắc chắn rất khác với 90% tính trên 2.000 người.

### Cỡ mẫu và khoảng tin cậy

Độ nhạy chỉ tính trên người có bệnh, nên số người có bệnh quyết định độ chắc chắn. Khoảng tin cậy 95% xấp xỉ bằng:

**p ± 1,96 × √(p × (1 − p) / n)**

Trong đó p là độ nhạy và n là số người có bệnh theo tiêu chuẩn tham chiếu. Ví dụ, xét nghiệm phát hiện 90 trên 97 người có bệnh. Độ nhạy là 92,8%, khoảng tin cậy từ 87,7% đến 97,9% (Banoo và cộng sự, 2006).

| Số người có bệnh | Sai số khi độ nhạy khoảng 80% | Sai số khi độ nhạy khoảng 90% |
| --- | --- | --- |
| 50 | ± 11,1 điểm phần trăm | ± 8,3 điểm phần trăm |
| 100 | ± 7,8 | ± 5,9 |
| 200 | ± 5,5 | ± 4,2 |
| 500 | ± 3,5 | ± 2,6 |
| 1.000 | ± 2,5 | ± 1,9 |

Tỷ lệ hiện mắc quyết định số người phải tuyển. Để ước tính độ nhạy 80% với sai số ± 6 điểm phần trăm, cần khoảng 170 người có bệnh. Nếu 10% số người đến khám mắc bệnh, phải tuyển khoảng 1.700 người.

### Khi không có tiêu chuẩn tham chiếu hoàn hảo

Nuôi cấy bỏ sót lao ở trẻ em và ở người có ít vi khuẩn. Khi đó có thể dùng tiêu chuẩn tham chiếu tổng hợp (composite reference standard), tức là kết hợp nhiều xét nghiệm hoặc thêm quyết định điều trị của bác sĩ. Quy tắc kết hợp phải được xác định trước:

- Dương tính khi **bất kỳ** xét nghiệm nào dương tính: ít bỏ sót, nhưng dễ tính nhầm người không bệnh.
- Dương tính khi **mọi** xét nghiệm đều dương tính: chắc chắn hơn, nhưng bỏ sót nhiều hơn.

Nếu không xây dựng được tiêu chuẩn tổng hợp, chỉ nên báo cáo mức độ phù hợp giữa hai xét nghiệm, không gọi đó là độ nhạy hay độ đặc hiệu.

### Ví dụ: chọn giữa hai xét nghiệm

Tổng quan Cochrane năm 2026 so sánh trực tiếp xét nghiệm gần nơi khám MiniDock với Xpert Ultra. Độ nhạy là 85,6% so với 93,1%, độ đặc hiệu là 97,6% so với 97,3%. Với 1.000 người có triệu chứng, trong đó 100 người mắc lao:

| | MiniDock | Xpert Ultra |
| --- | --- | --- |
| Người mắc lao bị bỏ sót | Khoảng 14 | Khoảng 7 |
| Dương tính giả | Khoảng 22 | Khoảng 24 |

*Tính từ các giá trị so sánh trực tiếp nêu trên.*

Nhìn vào bảng, Ultra tốt hơn. Nhưng bảng chỉ đúng khi cả 1.000 người đều được xét nghiệm. Nếu Ultra đặt ở xa và chỉ 80 trên 100 người mắc lao đến được, Ultra phát hiện khoảng 74 người. MiniDock đặt tại chỗ và xét nghiệm đủ 100 người thì phát hiện khoảng 86 người. Số 80 là giả định để minh họa. Điều cần so sánh là số người được chẩn đoán, không chỉ là độ nhạy. MiniDock cũng không cho biết tình trạng kháng rifampicin, nên cần có đường chuyển mẫu tiếp theo.

## Ý chính

- Độ nhạy và độ đặc hiệu mô tả xét nghiệm trong một quần thể nhất định. Giá trị tiên đoán mô tả ý nghĩa của kết quả ở nơi bạn làm việc.
- Khi tỷ lệ hiện mắc giảm, PPV giảm và dương tính giả tăng.
- Độ nhạy thay đổi theo phổ bệnh và tiêu chuẩn tham chiếu, nên cần xem nghiên cứu được thực hiện trên ai.
- Độ chắc chắn của độ nhạy phụ thuộc vào số người có bệnh trong nghiên cứu, không phải tổng số người tham gia.
- Xác nhận kết quả sàng lọc dương tính bằng xét nghiệm đặc hiệu.
- Xét nghiệm âm tính mà nghi ngờ lâm sàng cao vẫn cần đánh giá thêm.

## Tự kiểm tra

```quiz
[
 {"q": "Xét nghiệm độ nhạy 90%, độ đặc hiệu 98% được dùng ở nơi tỷ lệ hiện mắc 1%. PPV khoảng bao nhiêu?", "options": ["Khoảng 98%", "Khoảng 90%", "Khoảng 30%", "Khoảng 1%"], "answer": 2, "explain": "Trên 10.000 người: 90 dương tính thật và khoảng 198 dương tính giả, nên PPV ≈ 90/288 ≈ 31%."},
 {"q": "Chỉ số nào ít bị ảnh hưởng bởi tỷ lệ hiện mắc nhất?", "options": ["Giá trị tiên đoán dương", "Giá trị tiên đoán âm", "Độ đặc hiệu", "Số dương tính giả"], "answer": 2, "explain": "Độ đặc hiệu là đặc tính của xét nghiệm ở người không có bệnh."}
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
- Kendall EA và cộng sự. Whom tuberculosis tests detect and why it matters: implications for diagnostic algorithms. *Lancet Microbe* 2025. [PMID 41115442](https://pubmed.ncbi.nlm.nih.gov/41115442/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101237) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/)
- Horne DJ và cộng sự. Xpert MTB/RIF Ultra assay for pulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40728034](https://pubmed.ncbi.nlm.nih.gov/40728034/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12305759/)
- Whiting PF và cộng sự. QUADAS-2: a revised tool for the quality assessment of diagnostic accuracy studies. *Ann Intern Med* 2011. [DOI](https://doi.org/10.7326/0003-4819-155-8-201110180-00009) (mới đọc tóm tắt)
- Banoo S và cộng sự. Evaluation of diagnostic tests for infectious diseases: general principles. *Nat Rev Microbiol* 2006. [DOI](https://doi.org/10.1038/nrmicro1570)
- Horne DJ và cộng sự. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.CD016396)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Kendall EA. Novel near-point-of-care TB molecular tests: navigating the repercussions of sensitivity tradeoffs. *Int J Tuberc Lung Dis* 2026. [PMID 42538628](https://pubmed.ncbi.nlm.nih.gov/42538628/) · [DOI](https://doi.org/10.5588/ijtld.25.0793)
