# Xét nghiệm giải trình tự thế hệ mới có đích

> Mười loại thuốc từ mẫu đờm đã có sẵn trong phòng xét nghiệm, trong vài ngày thay vì vài tuần.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-11
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Xpert kiểm tra vài vị trí trong một gen. Giải trình tự toàn bộ hệ gen đọc được mọi thứ nhưng cần nuôi cấy, cần thời gian và cần một phòng xét nghiệm đủ năng lực. Giữa hai thứ đó là một khoảng trống: một người bệnh cần kết quả nhạy cảm thuốc cho mười loại thuốc, ngay tuần này, từ mẫu đờm đã có sẵn trong phòng xét nghiệm.

Giải trình tự thế hệ mới có đích lấp khoảng trống đó.

## Khái niệm

### Đây là gì

Giải trình tự thế hệ mới có đích khuếch đại một bộ vùng gen liên quan kháng thuốc đã xác định từ mẫu bệnh phẩm, rồi giải trình tự sâu các sản phẩm khuếch đại đó. Nó đọc ít hơn giải trình tự toàn bộ hệ gen và nhiều hơn hẳn một xét nghiệm phân tử nhanh, và vì có khuếch đại nên có thể làm **trực tiếp trên đờm mà không cần nuôi cấy**.

Hướng dẫn hợp nhất năm 2025 của WHO và sổ tay vận hành đặt kỹ thuật này ở một vị trí cụ thể: **sau** xét nghiệm khuếch đại acid nucleic tự động ban đầu, để cung cấp kháng sinh đồ phân tử gắn với danh mục đột biến cho một bộ thuốc rộng, còn giải trình tự toàn bộ hệ gen và kháng sinh đồ kiểu hình được dành cho việc giải quyết bất đồng kết quả, khẳng định và giám sát ([Jung 2026](https://doi.org/10.3390/biomedicines14010093)).

Đó là câu cần nhớ. Giải trình tự có đích không thay thế Xpert ở đầu vào, và không thay thế giải trình tự toàn bộ hệ gen ở đầu ra. Nó thay thế khoảng chờ dài ở giữa.

```media
{"items": [{"kind": "image", "src": "media/tngs-specimen-to-report.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12839338/", "title": "Quy trình giải trình tự có đích từ bệnh phẩm đến phiếu kết quả", "note": "Quy trình bắt đầu sau khi xét nghiệm phân tử ban đầu đã xác nhận lao. Lưu ý hai nhánh bên phải: chuyển sang ADN từ nuôi cấy khi tải lượng vi khuẩn trong bệnh phẩm quá thấp, và làm thêm xét nghiệm khi kết quả không rõ ràng.", "credit": "Jung S, Biomedicines 2026;14:93, Figure 1. CC BY 4.0.", "w": 758, "h": 1335}]}
```

### Kỹ thuật này chính xác đến đâu

Một tổng quan hệ thống (systematic review) và phân tích gộp (meta-analysis) về độ chính xác chẩn đoán (PROSPERO CRD42022368707) đã sàng 2.920 báo cáo, chọn 124 bài cho tổng quan và đưa 24 nghiên cứu độ chính xác vào phân tích gộp, phần lớn so với kháng sinh đồ kiểu hình ([Schwab 2024](https://doi.org/10.1016/S1473-3099%2824%2900263-9)):

| Chỉ số | Giá trị (khoảng tin cậy 95%) |
| --- | --- |
| Độ nhạy, tất cả các thuốc | 94,1% (90,9 đến 96,3) |
| Độ đặc hiệu, tất cả các thuốc | 98,1% (97,0 đến 98,9) |
| Độ nhạy với rifampicin | 99,1% (98,3 đến 99,7) |
| Độ nhạy với capreomycin | 76,5% (52,5 đến 92,3) |

Độ đặc hiệu đạt ít nhất 93% với mọi thuốc được phân tích. Độ chính xác **tương đương giữa mẫu bệnh phẩm trực tiếp và chủng nuôi cấy** khi xét chung, và đây chính là kết quả khiến việc dùng không qua nuôi cấy có cơ sở; các con số vẫn giữ nguyên sau khi loại các nghiên cứu nguy cơ sai lệch cao (độ nhạy 95,2%, độ đặc hiệu 98,6%).

Khoảng cách giữa rifampicin và capreomycin mới là điểm thực tiễn: một con số chung che mất việc kỹ thuật này rất tốt với thuốc này và chưa chắc chắn với thuốc khác. Tổng quan nêu rõ rằng **dữ liệu còn hạn chế với bedaquiline, pretomanid và linezolid**, mà đó đúng là những thuốc các phác đồ hiện nay dựa vào (bài 13-05).

### Diễn giải phụ thuộc vào danh mục đột biến

Một bộ panel có đích trả về các biến thể; danh mục đột biến mới biến các biến thể đó thành một phiếu kết quả nhạy cảm thuốc. Việc diễn giải dựa trên danh mục đột biến WHO năm 2023, và bài tổng quan về hướng dẫn của WHO nhấn mạnh kháng bedaquiline và clofazimine cùng việc xử trí các biến thể chưa rõ ý nghĩa là những chỗ cần thận trọng nhất ([Jung 2026](https://doi.org/10.3390/biomedicines14010093)). Một biến thể được xếp loại "chưa rõ ý nghĩa" không phải bằng chứng còn nhạy cảm và cũng không phải bằng chứng kháng thuốc; báo cáo nó theo một trong hai hướng đều là sai sót lâm sàng.

### Một chương trình cần chuẩn bị những gì

Cũng tổng quan đó liệt kê các yêu cầu thực tế, và không yêu cầu nào là chiếc máy giải trình tự:

- **Năng lực tin sinh học**, gồm một quy trình phân tích tái lập được và người vận hành được nó.
- **Bảo đảm chất lượng và ngoại kiểm.**
- **Báo cáo theo mẫu thống nhất**, để bác sĩ luôn nhận được cùng một định dạng.
- **Thiết kế mạng lưới**: công suất, cách gộp mẻ và luồng vận chuyển mẫu, vì gộp mẻ là đánh đổi giữa thời gian trả kết quả và chi phí trên mỗi mẫu.

Cả hai nền tảng đều đang được dùng. Quy trình trên Illumina và trên Nanopore khác nhau về thời gian trả kết quả và về hiệu năng khi làm trực tiếp từ mẫu, đây là nội dung của bài 07-02.

### Một bộ panel tự thiết kế, với số liệu đầy đủ

Các bộ kit thương mại được WHO công nhận chỉ bao phủ sáu tới mười thuốc. Một phòng xét nghiệm tham chiếu quốc gia đã tự thiết kế bộ panel rộng hơn và công bố toàn bộ số liệu thẩm định, nên đây là ví dụ tốt để hiểu phương pháp này làm được gì ([Rosendal và cộng sự 2026](https://doi.org/10.1080/22221751.2026.2627072)).

Bộ panel gồm **30 đoạn khuếch đại, nhắm 19 vùng hệ gen, liên quan tới kháng 20 thuốc**, chạy trực tiếp trên 71 mẫu lâm sàng soi đờm dương tính, chủ yếu là đờm, rồi giải trình tự trên máy MinION.

Kết quả đối chiếu:

| So với | Mức trùng khớp, tính cả kết quả không xác định | Trùng khớp, bỏ kết quả không xác định |
| --- | --- | --- |
| Kháng sinh đồ kiểu hình, thuốc hàng một | 88 phần trăm | 97 phần trăm |
| Giải trình tự toàn hệ gen, mọi thuốc | 92 phần trăm | 99,5 phần trăm |

Khoảng 10 phần trăm số kết quả rơi vào nhóm **không xác định**, nghĩa là có ít nhất một vị trí quan trọng không đủ độ sâu 10 lần đọc. Đây là điểm cần nhớ khi đọc một báo cáo tNGS: tỷ lệ trùng khớp cao thường được tính sau khi đã loại nhóm này ra, nên phải xem cả tỷ lệ kết quả không xác định.

Lợi thế về thời gian và chi phí rất rõ. Toàn bộ quy trình, từ nhận mẫu tới kết quả cho 20 thuốc, mất **năm ngày**, so với 2 tới 15 tuần của kháng sinh đồ kiểu hình hoặc giải trình tự toàn hệ gen phải chờ nuôi cấy. Chi phí ước tính 40 tới 100 euro mỗi mẫu, so với khoảng 250 euro cho giải trình tự toàn hệ gen.

Một hạn chế cốt lõi của mọi panel có đích lộ ra trong chính nghiên cứu này. Một mẫu kháng ethambutol trên kiểu hình bị bộ panel xếp là nhạy cảm, vì đột biến chính nằm ở gen *embA*, một gen **không có trong panel**. Giải trình tự toàn hệ gen thấy đột biến đó. Nói cách khác, panel chỉ thấy được thứ nó được thiết kế để nhìn, và mọi cơ chế kháng thuốc nằm ngoài danh sách đích đều vô hình.

Nghiên cứu cũng không có mẫu soi đờm âm tính, nên chưa trả lời được câu hỏi quan trọng nhất trên thực địa là phương pháp này chạy được tới mức tải lượng vi khuẩn thấp đến đâu.

## Trong thực tế

Một người bệnh có kháng rifampicin trên Xpert cần chọn phác đồ ngay. Giải trình tự có đích trên chính mẫu đờm đó trả về, trong vài ngày, một bộ kết quả gồm isoniazid, fluoroquinolone, bedaquiline, linezolid và clofazimine.

Kết quả về fluoroquinolone và isoniazid có thể dùng để quyết định với độ tin cậy cao. Một biến thể bedaquiline chưa rõ ý nghĩa thì không: cần báo cáo là chưa rõ, xây phác đồ trên những thuốc có kết quả diễn giải được, và yêu cầu kháng sinh đồ kiểu hình để khẳng định. Giải trình tự đã rút ngắn quyết định từ nhiều tuần xuống vài ngày cho phần lớn bộ thuốc, đó là mục đích của nó, mà không tỏ ra chắc chắn hơn mức nó có.

## Ý chính

- Giải trình tự có đích khuếch đại rồi giải trình tự sâu một bộ vùng gen kháng thuốc, và làm được trực tiếp trên đờm mà không cần nuôi cấy.
- WHO đặt kỹ thuật này sau xét nghiệm phân tử nhanh ban đầu, còn giải trình tự toàn bộ hệ gen và kháng sinh đồ kiểu hình dành cho bất đồng kết quả, khẳng định và giám sát.
- Độ nhạy gộp là 94,1% và độ đặc hiệu 98,1%, với độ chính xác tương đương giữa mẫu trực tiếp và chủng nuôi cấy.
- Hiệu năng theo từng thuốc chênh nhau nhiều, từ độ nhạy 99,1% với rifampicin xuống 76,5% với capreomycin, và dữ liệu còn hạn chế với bedaquiline, pretomanid và linezolid.
- Những yêu cầu khó nhất là tin sinh học, bảo đảm chất lượng, báo cáo theo mẫu thống nhất và thiết kế mạng lưới, không phải chiếc máy giải trình tự.
- Một bộ panel 30 đoạn khuếch đại nhắm 20 thuốc trùng khớp 97 phần trăm với kháng sinh đồ kiểu hình cho thuốc hàng một, trong năm ngày thay vì nhiều tuần.
- Tỷ lệ trùng khớp cao thường được tính sau khi loại nhóm kết quả không xác định, nên phải đọc cả tỷ lệ đó.
- Panel chỉ thấy được gen mà nó nhắm tới: một mẫu kháng ethambutol bị bỏ sót vì đột biến nằm ở gen không có trong panel.

## Tự kiểm tra

```quiz
[
 {"q": "Hướng dẫn WHO năm 2025 đặt giải trình tự thế hệ mới có đích ở vị trí nào?", "options": ["Trước mọi xét nghiệm phân tử nhanh, cho tất cả người nghi lao", "Sau xét nghiệm khuếch đại nhanh, trước giải trình tự toàn bộ", "Thay cho giải trình tự toàn bộ hệ gen trong mọi hoạt động giám sát", "Chỉ dùng trong nghiên cứu, chưa được dùng cho người bệnh"], "answer": 1, "explain": "Nó thay thế khoảng chờ dài ở giữa, không thay thế xét nghiệm ở hai đầu. Giải trình tự toàn bộ hệ gen và kháng sinh đồ kiểu hình dành cho kết quả bất đồng và để khẳng định."},
 {"q": "Độ nhạy gộp là 94,1% nhưng dao động từ 99,1% với rifampicin xuống 76,5% với capreomycin. Điều đó nghĩa là gì trong thực tế?", "options": ["Chỉ cần con số gộp, vì nó đại diện cho mọi thuốc", "Phải đánh giá riêng từng thuốc, vì hiệu năng rất khác nhau", "Xét nghiệm này không đáng tin cậy với bất kỳ thuốc nào", "Nên bỏ capreomycin khỏi mọi xét nghiệm và mọi phác đồ"], "answer": 1, "explain": "Dữ liệu cũng còn hạn chế với bedaquiline, pretomanid và linezolid, những thuốc mà phác đồ hiện nay dựa vào."},
 {"q": "Một biến thể bedaquiline được xếp loại chưa rõ ý nghĩa. Nên báo cáo thế nào?", "options": ["Là còn nhạy cảm, và giữ bedaquiline trong phác đồ", "Là kháng thuốc, và loại bedaquiline khỏi phác đồ", "Là chưa rõ, và yêu cầu làm kháng sinh đồ kiểu hình", "Bỏ khỏi phiếu kết quả để tránh gây hiểu nhầm"], "answer": 2, "explain": "Quy một biến thể chưa rõ ý nghĩa thành còn nhạy cảm hay kháng thuốc đều là sai sót lâm sàng. Trong khi chờ, phác đồ nên dựa trên những thuốc có kết quả rõ ràng."},
 {"q": "Yêu cầu nào là khó nhất khi thiết lập dịch vụ giải trình tự có đích?", "options": ["Mua máy giải trình tự và trả chi phí bảo trì hằng năm", "Năng lực tin sinh học, bảo đảm chất lượng và mạng lưới", "Tìm đủ người bệnh lao kháng thuốc để gửi mẫu", "Chọn được nhà sản xuất bộ panel có giá thấp nhất"], "answer": 1, "explain": "Việc gộp mẻ cũng là đánh đổi giữa thời gian trả kết quả và chi phí trên mỗi mẫu, đó là quyết định về thiết kế mạng lưới."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Giải trình tự thế hệ mới có đích", "back": "Giải trình tự sâu một bộ vùng gen liên quan kháng thuốc đã được khuếch đại. Đọc ít hơn giải trình tự toàn bộ hệ gen, làm được trực tiếp trên đờm, và bao phủ nhiều thuốc cùng lúc."},
 {"front": "Báo cáo gắn với danh mục đột biến", "back": "Diễn giải các biến thể của bộ panel dựa trên danh mục đột biến của WHO để ra phiếu kết quả nhạy cảm thuốc, thay vì chỉ liệt kê biến thể thô."},
 {"front": "Biến thể chưa rõ ý nghĩa", "back": "Đột biến mà danh mục không xếp là kháng thuốc cũng không xếp là còn nhạy cảm. Phải báo cáo là chưa rõ, không được quy về một trong hai hướng."},
 {"front": "Làm trực tiếp từ mẫu bệnh phẩm", "back": "Chạy xét nghiệm trên đờm mà không nuôi cấy. Độ chính xác xét chung tương đương chủng nuôi cấy, và đó là cơ sở để chấp nhận cách làm này."},
 {"front": "Ngoại kiểm", "back": "Kiểm tra độc lập kết quả của một phòng xét nghiệm so với chuẩn tham chiếu. Là yêu cầu bắt buộc với mọi chương trình trả kết quả nhạy cảm thuốc dựa trên giải trình tự cho lâm sàng."}
]
```

## Đọc thêm

- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093)
- Schwab TC và cộng sự. Targeted next-generation sequencing to diagnose drug-resistant tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2024. [PMID 38795712](https://pubmed.ncbi.nlm.nih.gov/38795712/) · [DOI](https://doi.org/10.1016/S1473-3099%2824%2900263-9)
- Rosendal E và cộng sự. Rapid drug resistance prediction in positive Mycobacterium tuberculosis clinical samples using an extensive targeted next-generation sequencing panel. *Emerg Microbes Infect* 2026. [PMID 41631669](https://pubmed.ncbi.nlm.nih.gov/41631669/) · [DOI](https://doi.org/10.1080/22221751.2026.2627072) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12903939/)
