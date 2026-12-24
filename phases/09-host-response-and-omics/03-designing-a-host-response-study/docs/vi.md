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

### Hiệu ứng lô gây hại tới mức nào

Hai ví dụ cho thấy hậu quả không chỉ nằm trong bài báo ([Yu và cộng sự 2024](https://doi.org/10.1186/s13059-024-03401-9)).

Trong một thử nghiệm lâm sàng, dung dịch tách RNA được đổi giữa chừng. Thay đổi kỹ thuật đó làm dịch chuyển điểm số nguy cơ tính từ biểu hiện gen, khiến **162 người bệnh bị phân loại sai, trong đó 28 người nhận phác đồ hóa trị không đúng hoặc không cần thiết**.

Ví dụ thứ hai là một kết luận sinh học từng được công bố rộng rãi: khác biệt giữa người và chuột lớn hơn khác biệt giữa các mô trong cùng một loài. Phân tích lại cho thấy dữ liệu người và dữ liệu chuột được tạo ra cách nhau ba năm, theo thiết kế khác nhau. Sau khi hiệu chỉnh hiệu ứng lô, các mẫu xếp nhóm theo mô chứ không theo loài. Kết luận ban đầu là một hiệu ứng lô được đọc thành sinh học.

### Hiệu ứng lô vào dữ liệu ở đâu

| Giai đoạn | Nguồn thường gặp |
| --- | --- |
| Thiết kế nghiên cứu | Mẫu không được phân bổ ngẫu nhiên; hiệu ứng sinh học cần tìm vốn nhỏ nên dễ bị lấn át |
| Lấy và bảo quản mẫu | Lực ly tâm, thời gian và nhiệt độ trước khi ly tâm, loại ống và chất chống đông, số lần đông rã |
| Chạy thí nghiệm | Giao thức làm giàu RNA, máy và phòng xét nghiệm, trôi tín hiệu theo thời gian và thứ tự chạy mẫu trên hệ khối phổ |
| Phân tích dữ liệu | Quy trình tính toán và tham số, cơ sở dữ liệu tham chiếu, cách xử lý giá trị thiếu |

Hai mục đáng chú ý với nghiên cứu lao. Thời gian và nhiệt độ trước khi ly tâm làm thay đổi đáng kể nồng độ protein và chất chuyển hóa trong huyết tương, nên nếp làm việc khác nhau giữa các phòng khám đủ để tạo ra hiệu ứng lô. Trên hệ sắc ký lỏng ghép khối phổ, tín hiệu trôi dần theo thời gian chạy, nên **thứ tự chạy mẫu cũng là một biến số cần phân bổ ngẫu nhiên**, không chỉ ngày chạy.

### Thứ tự các lớp phòng vệ

Nhóm tác giả xếp các giải pháp theo đúng thứ tự nên làm, và nhấn mạnh rằng phân bổ ngẫu nhiên hoàn hảo gần như không khả thi trong nghiên cứu nhiều điểm hoặc theo dõi dọc. Vì vậy:

1. Phân bổ ngẫu nhiên trong khả năng cho phép, và khi không thể thì **ghi lại càng nhiều yếu tố kỹ thuật càng tốt**, vì biến không được ghi thì không thể đưa vào mô hình.
2. Thiết lập quy trình thao tác chuẩn ngay từ đầu, cho cả phòng xét nghiệm ướt lẫn phân tích dữ liệu, và dùng cùng một phiên bản phần mềm với cùng tham số.
3. Đưa mẫu lặp hoặc mẫu tham chiếu vào từng lô chạy.
4. Chỉ sau đó mới dùng thuật toán hiệu chỉnh, và phải đánh giá mức độ hiệu ứng lô cả trước lẫn sau khi hiệu chỉnh.

Bước cuối có một rủi ro ít được nói tới: **hiệu chỉnh quá tay**. Thuật toán hiệu chỉnh phải vừa mô tả được hiệu ứng lô vừa giữ lại tín hiệu sinh học, nên nó có thể khớp quá mức và làm mất cả lực thống kê lẫn khả năng khái quát hóa sang dữ liệu mới.

Một hướng đi khác cũng được nêu. Dự án Quartet cho thấy phần lớn khác biệt giữa các phòng xét nghiệm là do yếu tố kỹ thuật chứ không do sinh học, và đề xuất chuyển từ báo cáo giá trị tuyệt đối sang **báo cáo tỷ số so với một mẫu tham chiếu chung chạy cùng lô**. Dữ liệu dạng tỷ số chịu ảnh hưởng của hiệu ứng lô ít hơn nhiều.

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
- Một lần đổi dung dịch tách RNA giữa chừng đã làm 162 người bệnh bị phân loại sai và 28 người nhận hóa trị không đúng, nên hiệu ứng lô là vấn đề an toàn chứ không chỉ là nhiễu.
- Thứ tự chạy mẫu trên hệ khối phổ cũng cần phân bổ ngẫu nhiên, và hiệu chỉnh bằng thuật toán có thể làm quá tay, mất tín hiệu sinh học.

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
- Yu Y và cộng sự. Assessing and mitigating batch effects in large-scale omics studies. *Genome Biol* 2024. [PMID 39363244](https://pubmed.ncbi.nlm.nih.gov/39363244/) · [DOI](https://doi.org/10.1186/s13059-024-03401-9) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11447944/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Mann T và cộng sự. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Gillespie SH và cộng sự. Developing biomarker assays to accelerate tuberculosis drug development: defining target product profiles. *Lancet Microbe* 2024. [PMID 38735303](https://pubmed.ncbi.nlm.nih.gov/38735303/) · [DOI](https://doi.org/10.1016/S2666-5247%2824%2900085-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482786/)
