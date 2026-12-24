# Proteomics huyết tương và dấu ấn sinh học protein

> RNA là bản kế hoạch. Protein mới là thứ que thử đọc được.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

RNA là bản kế hoạch. Protein mới là thứ hành động, thứ lưu hành trong máu, và thứ mà một xét nghiệm rẻ tiền có thể đo ngay tại giường bệnh. Que thử sắc ký (lateral flow) đọc protein. Chưa ai làm được que thử đọc cả một transcriptome.

Nếu mục tiêu là một xét nghiệm chạy được ở bệnh viện tuyến huyện thì cuối cùng lĩnh vực này phải đi đến protein.

## Khái niệm

### Hai cách đo proteome huyết tương

| Hướng tiếp cận | Cách làm | Phạm vi |
| --- | --- | --- |
| Khối phổ (mass spectrometry) | Protein được cắt thành peptide, tách ra, định danh theo khối lượng | Khám phá không định kiến; từ hàng trăm tới vài nghìn protein |
| Nền tảng ái lực (Olink, SomaScan) | Chất gắn, kháng thể hoặc aptamer, đọc kết quả qua acid nucleic | Hàng nghìn protein đã chọn trước, rất nhạy |

### Vấn đề dải động

Nồng độ protein huyết tương trải khoảng mười bậc độ lớn. Albumin và globulin miễn dịch chiếm phần lớn khối lượng; các cytokine và protein rò rỉ từ mô mang tín hiệu bệnh thì nằm thấp hơn rất nhiều. Khối phổ có xu hướng nhìn thấy protein dồi dào và bỏ sót protein thú vị, nên các bước loại bỏ hoặc làm giàu, cùng với nền tảng ái lực, được dùng rất rộng rãi.

Hệ quả thực tế khi đọc một bài proteomics là: **những protein được báo cáo là những protein mà phương pháp đó nhìn thấy được**. Vắng mặt trong danh sách không phải bằng chứng là nó vắng mặt trong huyết tương.

### Đã tìm thấy gì trong lao

Các protein huyết tương ứng viên cho lao hoạt động và cho tiến triển lặp lại qua nhiều nghiên cứu: protein pha cấp như C-reactive protein và serum amyloid A, các thành phần bổ thể, protein cảm ứng interferon như IP-10 (CXCL10), và dấu ấn tái cấu trúc mô như matrix metalloproteinase.

Hai nhận xét thẳng thắn:

- **C-reactive protein rẻ, sẵn có, và đã có ích.** WHO khuyến cáo dùng CRP với ngưỡng 5 mg/L làm công cụ sàng lọc lao ở người nhiễm HIV. Chỉ số này không đặc hiệu, nhưng là một dấu ấn ký chủ dựa trên protein có thật, đã triển khai, và các ứng viên cầu kỳ hơn phải vượt được nó.
- **Nhiều panel nhiều protein không vượt CRP đủ nhiều để bù lại chi phí.** Đó là mốc so sánh cần hỏi khi đọc một panel mới.

```media
{"items": [{"kind": "image", "src": "media/crp-saa-children.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12276249/", "title": "CRP và serum amyloid A trong huyết tương trẻ em, theo mức chắc chắn của chẩn đoán lao", "note": "Ba nhóm bên trái đều có triệu chứng: lao đã khẳng định, lao chưa khẳng định và ít khả năng lao. Cả ba cao hơn nhóm trẻ khỏe mạnh nhưng chồng lấn nhau nhiều. Những protein này báo hiệu tình trạng viêm và không đủ để phân biệt lao với bệnh hô hấp khác.", "credit": "Fossati A et al., Nat Commun 2025;16:6657, Figure 3. CC BY 4.0. Đã cắt, chỉ lấy phần a.", "w": 460, "h": 275}]}
```

### Protein và RNA không khớp nhau

Tương quan giữa mức transcript và protein tương ứng trong huyết tương chỉ ở mức vừa phải. Lý do là sinh học chứ không phải kỹ thuật: dịch mã được điều hòa, protein có thời gian bán hủy khác nhau, và một protein huyết tương có thể do một mô tiết ra mà mô đó chưa bao giờ được lấy mẫu RNA. Vì vậy một chữ ký transcriptomics không chuyển thẳng thành xét nghiệm protein; bản protein phải được khám phá riêng.

```calc
pre-test-probability
```

### C-reactive protein: độ chính xác thay đổi theo quần thể

Theo [Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580), độ nhạy gộp của C-reactive protein là 74 đến 86% và độ đặc hiệu là 67 đến 68%. Ở người nhiễm HIV, một tổng quan ghi nhận độ nhạy 93% nhưng độ đặc hiệu chỉ 59%. Đây là dấu ấn protein duy nhất đã có thiết bị đo tại chỗ bằng máu mao mạch đầu ngón tay.

Phần lớn các protein khác và các bộ nhiều protein còn ở giai đoạn sớm hơn. Hiệu năng của chúng thường thấp hơn khi chuyển từ thiết kế bệnh chứng sang nghiên cứu trên một nhóm người bệnh liên tiếp, và cũng thấp hơn ở trẻ em. Khi theo dõi điều trị, nhiều protein giảm dần, nhưng bằng chứng về khả năng dự đoán kết cục dài hạn còn ít và không nhất quán.

### Bằng chứng thật sự có những gì

Một tổng quan hệ thống đã rà toàn bộ y văn về dấu ấn protein trong máu cho sàng lọc lao và cho thấy bức tranh đầy đủ ([Gaeddert và cộng sự 2024](https://doi.org/10.1128/jcm.00786-24)). Nhóm tác giả sàng 4.651 bài, chọn 65 nghiên cứu với 16.010 người tham gia ở 17 nước, đánh giá tổng cộng 156 protein của ký chủ.

Con số đáng nhớ nhất không phải là độ nhạy của protein nào, mà là mức độ mỏng của bằng chứng. Trong 102 protein đơn lẻ được đánh giá ở người lớn mắc lao phổi, **72% chỉ có duy nhất một nghiên cứu**. Một nửa số nghiên cứu dùng thiết kế bệnh chứng, và chỉ 19 trên 47 nghiên cứu lấy nhóm so sánh là người mắc bệnh hô hấp khác, tức nhóm thật sự gặp ở phòng khám. Phần lớn nghiên cứu chọn ngưỡng sau khi đã xem kết quả, nên hiệu năng báo cáo là hiệu năng tốt nhất có thể đạt được trên chính bộ dữ liệu đó.

Vì mức độ không đồng nhất quá cao, chỉ C-reactive protein có đủ dữ liệu để gộp. Ở ngưỡng 10 mg/L, độ nhạy gộp là 86% với khoảng tin cậy 95% từ 80 đến 95%, độ đặc hiệu gộp là 67% với khoảng tin cậy từ 54 đến 79%. Riêng ở người nhiễm HIV, độ nhạy gộp là 93% từ 90 đến 95%, còn độ đặc hiệu chỉ 59% từ 40 đến 78%. Không con số nào trong đó đạt yêu cầu độ đặc hiệu tối thiểu 70% của hồ sơ sản phẩm mục tiêu.

Khi chỉ giữ lại các nghiên cứu có nguy cơ sai lệch thấp, bốn protein đơn lẻ còn đứng vững ở người lớn mắc lao phổi là **C-reactive protein, IP-10, NCAM-1 và serum amyloid A**. Ở trẻ em, chỉ năm nghiên cứu được đưa vào, và các dấu ấn đạt tiêu chuẩn phần lớn không trùng với dấu ấn ở người lớn.

Hai nhận định của nhóm tác giả đáng ghi nhớ cho người đọc bài báo mới. Thứ nhất, hiệu năng của các bộ nhiều protein dường như **chững lại quanh diện tích dưới đường cong 0,90**, nên thêm dấu ấn vào một bộ đã tốt thường không làm tăng độ chính xác. Thứ hai, phần lớn nghiên cứu dùng huyết thanh hoặc huyết tương đông lạnh, trong khi xét nghiệm tại chỗ cần máu mao mạch đầu ngón tay tươi, và chênh lệch giữa hai loại bệnh phẩm này chưa được thẩm định đầy đủ.

## Trong thực tế

- **Lại hỏi nhóm so sánh là ai.** Protein pha cấp tăng trong mọi tình trạng viêm, nên một panel thẩm định so với người khỏe thì nói được rất ít.
- **Hỏi nó có vượt CRP không.** Cả khi đứng riêng lẫn khi kết hợp với triệu chứng.
- **Chú ý khâu trước phân tích.** Huyết thanh hay huyết tương, loại ống, thời gian tới khi ly tâm và số lần đông rã đều làm thay đổi nồng độ đo được, thường nhiều hơn cả ảnh hưởng của bệnh.
- **Dấu ấn protein có thể thành que thử.** Đó là ưu thế của nó so với RNA, và là lý do lĩnh vực này vẫn đầu tư dù hiệu năng khám phá kém hơn.

```reveal
[
 {"q": "Vì sao một chữ ký transcript mạnh không bảo đảm sẽ có xét nghiệm protein dùng được?", "a": "Vì mức transcript và mức protein chỉ tương quan vừa phải. Dịch mã, thời gian bán hủy của protein và mô nguồn gốc đều xen vào, nên ứng viên protein phải được khám phá và thẩm định độc lập."},
 {"q": "Vì sao CRP là mốc so sánh chứ không phải chuyện xưa cũ?", "a": "Vì nó rẻ, làm được tại chỗ, và đã được WHO khuyến cáo sàng lọc lao ở người nhiễm HIV với ngưỡng 5 mg/L. Một panel mới không vượt rõ nó sẽ không được áp dụng."}
]
```

## Ý chính

- Protein là thứ mà xét nghiệm rẻ tại giường đo được, nên công việc dấu ấn ký chủ cuối cùng vẫn nhắm tới protein.
- Khối phổ cho khám phá không định kiến; nền tảng ái lực cho độ nhạy trên đích đã chọn trước. Mỗi cách nhìn thấy một lát cắt khác của proteome.
- Huyết tương trải mười bậc độ lớn về nồng độ, nên những gì một nghiên cứu báo cáo một phần là đặc tính của phương pháp.
- Các ứng viên lặp lại trong lao gồm CRP, serum amyloid A, bổ thể, IP-10 và matrix metalloproteinase, và CRP ngưỡng 5 mg/L đã được WHO khuyến cáo sàng lọc ở người nhiễm HIV.
- Transcript và protein chỉ tương quan vừa phải, nên xét nghiệm protein phải được phát triển bằng bằng chứng của riêng nó.
- Trong tổng quan hệ thống 65 nghiên cứu với 156 protein, 72% protein chỉ có một nghiên cứu duy nhất, và chỉ C-reactive protein đủ dữ liệu để phân tích gộp.
- Các protein đứng vững trong nghiên cứu ít sai lệch là C-reactive protein, IP-10, NCAM-1 và serum amyloid A, còn hiệu năng của bộ nhiều protein chững lại quanh AUC 0,90.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Dải động (Dynamic range) | Độ nhạy | Tỷ số giữa nồng độ cao nhất và thấp nhất mà một phương pháp đo được trong cùng một lần chạy |
| Protein pha cấp (Acute-phase protein) | Dấu ấn lao | Protein có nồng độ thay đổi trong mọi tình trạng viêm toàn thân, không riêng gì lao |
| Loại bỏ (depletion) | Làm sạch mẫu | Loại bỏ các protein dồi dào nhất để protein hiếm hơn trở nên phát hiện được |

## Đọc thêm

- WHO. Hồ sơ sản phẩm mục tiêu ưu tiên cao cho các xét nghiệm chẩn đoán lao mới. 2014. [WHO](https://www.who.int/publications/i/item/WHO-HTM-TB-2014.18)
- Weiner J và cộng sự. Metabolite changes in blood predict the onset of tuberculosis. *Nat Commun* 2018. [PMID 30523338](https://pubmed.ncbi.nlm.nih.gov/30523338/) · [DOI](https://doi.org/10.1038/s41467-018-07635-7)
- Sweeney TE và cộng sự. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Gupta RK, Turner CT và cộng sự. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Mann T và cộng sự. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Gaeddert M và cộng sự. Host blood protein biomarkers to screen for tuberculosis disease: a systematic review and meta-analysis. *J Clin Microbiol* 2024. [PMID 39445833](https://pubmed.ncbi.nlm.nih.gov/39445833/) · [DOI](https://doi.org/10.1128/jcm.00786-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11559064/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Alfarafisa NM và cộng sự. Systemic Host Proteomic Signatures as Dynamic Markers for Monitoring Pulmonary Tuberculosis Treatment Response. *Infect Drug Resist* 2026. [PMID 42631269](https://pubmed.ncbi.nlm.nih.gov/42631269/) · [DOI](https://doi.org/10.2147/IDR.S627174) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13496254/)
- Pandey D, Ghosh D. Proteomics-based host-specific biomarkers for tuberculosis: The future of TB diagnosis. *J Proteomics* 2024. [PMID 38942234](https://pubmed.ncbi.nlm.nih.gov/38942234/) · [DOI](https://doi.org/10.1016/j.jprot.2024.105245)
