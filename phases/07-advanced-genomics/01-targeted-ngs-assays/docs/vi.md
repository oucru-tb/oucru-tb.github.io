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

## Trong thực tế

Một người bệnh có kháng rifampicin trên Xpert cần chọn phác đồ ngay. Giải trình tự có đích trên chính mẫu đờm đó trả về, trong vài ngày, một bộ kết quả gồm isoniazid, fluoroquinolone, bedaquiline, linezolid và clofazimine.

Kết quả về fluoroquinolone và isoniazid có thể dùng để quyết định với độ tin cậy cao. Một biến thể bedaquiline chưa rõ ý nghĩa thì không: cần báo cáo là chưa rõ, xây phác đồ trên những thuốc có kết quả diễn giải được, và yêu cầu kháng sinh đồ kiểu hình để khẳng định. Giải trình tự đã rút ngắn quyết định từ nhiều tuần xuống vài ngày cho phần lớn bộ thuốc, đó là mục đích của nó, mà không tỏ ra chắc chắn hơn mức nó có.

## Ý chính

- Giải trình tự có đích khuếch đại rồi giải trình tự sâu một bộ vùng gen kháng thuốc, và làm được trực tiếp trên đờm mà không cần nuôi cấy.
- WHO đặt kỹ thuật này sau xét nghiệm phân tử nhanh ban đầu, còn giải trình tự toàn bộ hệ gen và kháng sinh đồ kiểu hình dành cho bất đồng kết quả, khẳng định và giám sát.
- Độ nhạy gộp là 94,1% và độ đặc hiệu 98,1%, với độ chính xác tương đương giữa mẫu trực tiếp và chủng nuôi cấy.
- Hiệu năng theo từng thuốc chênh nhau nhiều, từ độ nhạy 99,1% với rifampicin xuống 76,5% với capreomycin, và dữ liệu còn hạn chế với bedaquiline, pretomanid và linezolid.
- Những yêu cầu khó nhất là tin sinh học, bảo đảm chất lượng, báo cáo theo mẫu thống nhất và thiết kế mạng lưới, không phải chiếc máy giải trình tự.

## Tự kiểm tra

```quiz
[
 {"q": "Hướng dẫn WHO năm 2025 đặt giải trình tự thế hệ mới có đích ở vị trí nào?", "options": ["Trước mọi xét nghiệm phân tử nhanh", "Sau xét nghiệm khuếch đại acid nucleic tự động ban đầu, còn giải trình tự toàn bộ hệ gen và kháng sinh đồ kiểu hình dành cho bất đồng kết quả và khẳng định", "Thay thế giải trình tự toàn bộ hệ gen trong giám sát", "Chỉ dùng cho nghiên cứu"], "answer": 1, "explain": "Nó thay thế khoảng chờ dài ở giữa, không thay thế xét nghiệm ở hai đầu."},
 {"q": "Độ nhạy gộp là 94,1% nhưng dao động từ 99,1% với rifampicin xuống 76,5% với capreomycin. Điều đó nghĩa là gì trong thực tế?", "options": ["Con số gộp mới là điều quan trọng", "Phải đánh giá hiệu năng theo từng thuốc; một con số chung che mất kết quả nào đáng tin", "Xét nghiệm này không đáng tin cậy", "Không bao giờ nên xét nghiệm capreomycin"], "answer": 1, "explain": "Dữ liệu cũng còn hạn chế với bedaquiline, pretomanid và linezolid, những thuốc mà phác đồ hiện nay dựa vào."},
 {"q": "Một biến thể bedaquiline được xếp loại chưa rõ ý nghĩa. Nên báo cáo thế nào?", "options": ["Là còn nhạy cảm", "Là kháng thuốc", "Là chưa rõ, xây phác đồ trên những thuốc có kết quả diễn giải được và yêu cầu kháng sinh đồ kiểu hình", "Nên bỏ khỏi phiếu kết quả"], "answer": 2, "explain": "Quy một biến thể chưa rõ ý nghĩa thành còn nhạy cảm hay kháng thuốc đều là sai sót lâm sàng."},
 {"q": "Yêu cầu nào là khó nhất khi thiết lập dịch vụ giải trình tự có đích?", "options": ["Mua máy giải trình tự", "Năng lực tin sinh học, bảo đảm chất lượng, báo cáo theo mẫu thống nhất và thiết kế mạng lưới", "Tìm người bệnh", "Chọn nhà sản xuất bộ panel"], "answer": 1, "explain": "Việc gộp mẻ cũng là đánh đổi giữa thời gian trả kết quả và chi phí trên mỗi mẫu, đó là quyết định về thiết kế mạng lưới."}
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
