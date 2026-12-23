# Thiết kế một nghiên cứu đáp ứng ký chủ

> Giải trình tự không sửa được thiết kế. Phần lớn thất bại xảy ra trước khi chạy mẫu đầu tiên.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-02
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Phần lớn nghiên cứu đáp ứng ký chủ thất bại là thất bại từ trước khi chạy mẫu đầu tiên. Chúng hỏng ở khâu thiết kế: nhóm bệnh lấy ở một phòng khám còn nhóm chứng lấy ở nơi khác, mẫu để trên bàn những khoảng thời gian khác nhau, hoặc nhóm so sánh là người tình nguyện khỏe mạnh trong khi câu hỏi lâm sàng là về người đang ho.

Giải trình tự không sửa được thiết kế. Bài này nói về những lựa chọn trước khi phòng xét nghiệm bắt đầu.

## Khái niệm

### Chọn nhóm so sánh mà phòng khám thực sự có

| Câu hỏi nghiên cứu | Nhóm so sánh đúng | Nhóm so sánh sai |
| --- | --- | --- |
| Xét nghiệm này có phân loại được người ho không? | Người cũng ho nhưng không mắc lao | Người tình nguyện khỏe mạnh |
| Nó có dự báo được tiến triển không? | Người đã phơi nhiễm, đã nhiễm nhưng không tiến triển | Người chưa nhiễm |
| Nó có theo dõi được đáp ứng điều trị không? | Chính những người đó theo thời gian | Những người khác nhau ở các giai đoạn khác nhau |

Dòng thứ ba hàm chứa một lựa chọn thiết kế: với đáp ứng điều trị, **theo dõi dọc tốt hơn cắt ngang**, vì mỗi người tự làm chứng cho chính mình và biến thiên giữa các cá thể biến mất.

```media
{"items": [{"kind": "image", "src": "media/signature-comparator-heatmap.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3734176/", "title": "Vì sao nhóm so sánh quyết định kết luận", "note": "Thanh màu dưới cùng cho biết chẩn đoán của từng người. Máy xếp nhóm theo biểu hiện gen, không biết chẩn đoán. Phần lớn người khỏe (xanh lam) nằm bên trái đường đứt; người mắc lao (xanh lục) nằm bên phải, xen với sarcoidosis (xám). Chỉ so với người khỏe thì chữ ký có vẻ rất tốt; so với bệnh phổi khác thì khó hơn nhiều.", "credit": "Bloom CI et al., PLoS One 2013;8:e70630, Figure 1. CC BY 4.0.", "w": 1400, "h": 614}]}
```

### Bốn nguồn biến thiên bắt buộc phải kiểm soát

1. **Thời điểm trong ngày.** Biểu hiện gen miễn dịch theo nhịp sinh học ngày đêm. Lấy máu nhóm bệnh và nhóm chứng vào giờ tương đương nhau.
2. **Thời gian tới khi ổn định mẫu.** RNA trong máu toàn phần thay đổi trong vài phút. Khoảng cách từ lúc chọc tĩnh mạch tới lúc vào ống ổn định phải ngắn và phải ghi lại.
3. **Thành phần tế bào.** Phần lớn chữ ký máu toàn phần phản ánh có những tế bào nào, chứ không phải mỗi tế bào đang làm gì. Hãy làm công thức máu trên cùng mẫu đó.
4. **Lô (batch).** Lô hóa chất, ngày tách chiết, lần chạy giải trình tự và cả kỹ thuật viên đều để lại dấu vân tay.

### Vấn đề lô

Leek và cộng sự cho thấy hiệu ứng lô (batch effect) rất phổ biến trong dữ liệu thông lượng cao và có thể lớn tới mức tạo ra phát hiện hoàn toàn giả khi lô tương quan với kết cục. Kiểu hỏng rất đơn giản: chạy toàn bộ nhóm bệnh vào tháng Ba và toàn bộ nhóm chứng vào tháng Sáu, thì "chữ ký bệnh" một phần chính là chữ ký của tháng Ba.

Các lớp phòng vệ, theo thứ tự mạnh dần:

1. **Phân bổ ngẫu nhiên mẫu vào các lô.** Mỗi lô đều có cả nhóm bệnh lẫn nhóm chứng.
2. **Ghi lô cho từng mẫu** như một biến số, để còn đưa vào mô hình.
3. **Đưa mẫu cầu nối (bridging sample)**, cùng một vật liệu chứng trong mọi lần chạy.
4. Chỉ sau đó mới dùng hiệu chỉnh bằng tính toán (ComBat, surrogate variable analysis, hoặc đưa lô làm biến hiệp).

Hiệu chỉnh bằng tính toán không lấy lại được thông tin mà nhiễu gây nhiễu (confounding) đã phá hủy. Nếu lô và bệnh tương quan hoàn toàn, không thuật toán nào tách chúng ra được.

### Cỡ mẫu

Lực thống kê cho nghiên cứu transcriptomics phụ thuộc vào cỡ hiệu ứng và số lượng phép kiểm, chứ không phụ thuộc cảm giác "bao nhiêu người bệnh là đủ". Để khám phá, vài chục mẫu mỗi nhóm có thể tìm ra hiệu ứng interferon lớn; để có mô hình dự báo khái quát hóa được thì cần hàng trăm mẫu, ở hơn một điểm nghiên cứu. Mọi chữ ký thất bại khi thẩm định ngoại đều từng có thẩm định nội trông rất ổn.

```match
{"prompt": "Ghép lỗi thiết kế với hậu quả của nó", "pairs": [["Nhóm bệnh và nhóm chứng xử lý ở các tháng khác nhau", "Hiệu ứng lô bị hiểu nhầm thành tín hiệu bệnh"], ["Lấy người khỏe làm nhóm so sánh", "Độ chính xác sụp đổ ở phòng khám thật"], ["Không ghi công thức máu", "Không phân biệt được thành phần tế bào với hoạt hóa tế bào"], ["Chỉ xây dựng từ một điểm nghiên cứu", "Mô hình thất bại khi thẩm định ngoại"]]}
```

## Trong thực tế

- **Viết kế hoạch phân tích trước mẫu đầu tiên.** So sánh nào, biến hiệp nào, quy tắc ngưỡng nào. Đăng ký trước bảo vệ bạn khỏi cám dỗ chọn nhóm nhỏ có kết quả đẹp hơn.
- **Giữ sổ mẫu có ghi giờ, không chỉ ghi ngày.** Giờ chọc tĩnh mạch, giờ ổn định mẫu, giờ vào tủ đông.
- **Coi điểm nghiên cứu là một biến số, không phải phiền toái.** Nhiều điểm là cách duy nhất chứng minh khả năng khái quát hóa, nên hãy lên kế hoạch cho nó thay vì phải biện minh về sau.
- **Lưu mẫu chia nhỏ.** Nền tảng mà bạn sẽ cần trong ba năm nữa hiện còn chưa tồn tại.
- **Báo cáo theo kiểu STARD.** Chuẩn báo cáo dùng cho độ chính xác chẩn đoán ở bài 11-12 cũng áp dụng ở đây.

```reveal
[
 {"q": "Vì sao công thức máu lại thuộc về một nghiên cứu transcriptomics?", "a": "Vì biểu hiện ở máu toàn phần là trung bình có trọng số trên các tế bào đang có mặt. Một gen của bạch cầu trung tính tăng lên có thể nghĩa là có nhiều bạch cầu trung tính hơn chứ không phải chúng hoạt động mạnh hơn, và chỉ đếm tế bào mới phân biệt được hai khả năng đó."},
 {"q": "Nếu đã trót chạy nhóm bệnh và nhóm chứng ở các lô riêng, ComBat có cứu được không?", "a": "Không. Khi lô và kết cục gây nhiễu hoàn toàn cho nhau, loại bỏ hiệu ứng lô cũng loại bỏ luôn hiệu ứng bệnh. Dữ liệu có thể mô tả vấn đề nhưng không trả lời được câu hỏi."}
]
```

## Ý chính

- Nhóm so sánh phải là chẩn đoán phân biệt, không phải người tình nguyện khỏe mạnh.
- Kiểm soát thời điểm trong ngày, thời gian tới khi ổn định RNA, thành phần tế bào và lô, và ghi lại cả bốn.
- Phân bổ ngẫu nhiên mẫu vào các lô trước; hiệu chỉnh bằng tính toán là lớp phòng vệ cuối cùng, không phải đầu tiên.
- Thiết kế theo dõi dọc mạnh hơn cắt ngang khi đánh giá đáp ứng điều trị.
- Xây dựng ở một điểm kèm thẩm định nội vẫn thường xuyên thất bại khi thẩm định ngoại.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Hiệu ứng lô (Batch effect) | Nhiễu | Khác biệt hệ thống, không do sinh học, giữa các nhóm mẫu được xử lý cùng nhau |
| Gây nhiễu (confounding) | Một sai lệch | Một biến liên quan tới cả phơi nhiễm lẫn kết cục, khiến không tách được hai thứ đó |
| Thẩm định ngoại (External validation) | Kiểm tra lại | Kiểm tra mô hình đã cố định, không thay đổi, trên dữ liệu từ điểm nghiên cứu và quần thể khác |

## Đọc thêm

- Leek JT và cộng sự. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Gupta RK, Turner CT và cộng sự. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Zak DE và cộng sự. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Mann T và cộng sự. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Gillespie SH và cộng sự. Developing biomarker assays to accelerate tuberculosis drug development: defining target product profiles. *Lancet Microbe* 2024. [PMID 38735303](https://pubmed.ncbi.nlm.nih.gov/38735303/) · [DOI](https://doi.org/10.1016/S2666-5247%2824%2900085-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482786/)
- Yu Y và cộng sự. Assessing and mitigating batch effects in large-scale omics studies. *Genome Biol* 2024. [PMID 39363244](https://pubmed.ncbi.nlm.nih.gov/39363244/) · [DOI](https://doi.org/10.1186/s13059-024-03401-9) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11447944/)
