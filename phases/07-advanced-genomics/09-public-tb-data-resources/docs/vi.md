# Các nguồn dữ liệu lao công khai

> Cơ sở dữ liệu nào trả lời câu hỏi nào, và mỗi nguồn âm thầm bỏ sót điều gì.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 06-10
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Những câu hỏi như "dòng này đã được ghi nhận ở Việt Nam chưa?" hay "biến thể *katG* này đã được mô tả là kháng thuốc chưa?" thường đã có lời giải trong một cơ sở dữ liệu công khai. Biết cơ sở dữ liệu nào chứa loại câu trả lời nào giúp tiết kiệm nhiều tuần.

## Khái niệm

### Loại nguồn dữ liệu nào trả lời câu hỏi nào

| Loại nguồn | Trả lời |
| --- | --- |
| Kho lưu trữ trình tự | Cho tôi dữ liệu đọc thô của nghiên cứu đã công bố đó |
| Cơ sở dữ liệu chủng và định type | Kiểu spoligotype hoặc dòng này đã gặp chưa, và ở đâu |
| Danh mục và công cụ kháng thuốc | Biến thể này có gây kháng thuốc không |
| Nền tảng dữ liệu lâm sàng | Kết nối hệ gen với điều trị và kết cục |

### Cơ sở dữ liệu chủng và định type

Một bài tổng quan về các phương pháp định type phân tử, cơ sở dữ liệu và phần mềm mô tả bộ SpolDB và SITVIT phát triển lâu năm tại Viện Pasteur Guadeloupe, nay chứa dữ liệu của **hơn 128.000 chủng thuộc phức hợp *M. tuberculosis* từ 160 quốc gia**, với SITVITEXTEND và SITVITGeno đang được xây dựng ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)). Những nguồn dữ liệu loại này trả lời được câu hỏi mà một nghiên cứu đơn lẻ không trả lời nổi: thứ bạn đang nhìn là mới ở địa phương hay phổ biến trên toàn cầu.

Cũng bài tổng quan đó liệt kê các phần mềm đi kèm, và danh sách này là bản đồ của cả lĩnh vực:

- **SpolPred và SpolPred2**, dự đoán kiểu spoligotype từ trình tự; SpolPred2 đã được tích hợp vào TB-Profiler.
- **SpoTyping**, định type spoligo trên máy tính từ dữ liệu đọc; **Galru**, định type spoligo từ đoạn đọc dài; **Miru-Hero** cho các đơn vị lặp.
- **TBDB**, kho chứa các mã lệnh và dữ liệu nền của TB-Profiler.
- **TB-Annotator**, để tái dựng lịch sử bệnh lao toàn cầu.
- **tbvar**, nguồn dữ liệu về toàn bộ biến thể.
- **TB Portals**, nền tảng chia sẻ và phân tích dữ liệu lao kháng thuốc toàn cầu.

TB Portals đáng được nhắc riêng vì nền tảng này kết nối hệ gen với dữ liệu lâm sàng, điều mà phần lớn kho lưu trữ trình tự không làm.

### Kho lưu trữ trình tự

Dữ liệu đọc thô của các nghiên cứu đã công bố được nộp vào các kho lưu trữ công khai, và một bài báo không nêu mã truy cập là bài báo mà không ai lặp lại được phân tích. Kiểm tra mã truy cập là một phần của việc đọc bài báo hệ gen học (bài 07-10).

Dữ liệu trong kho lưu trữ có một lưu ý đáng nêu: bộ sưu tập do một phòng xét nghiệm tuyến cuối nộp lên sẽ giàu chủng kháng thuốc và chủng bất thường, và đó chính là vấn đề lấy mẫu chọn lọc của bài 07-05. Dùng lại dữ liệu công khai là thừa hưởng luôn sai lệch vốn có trong bộ sưu tập gốc.

### Điều còn thiếu

Bài tổng quan ủng hộ đầu tư vào giám sát hệ gen nhận định rằng việc đưa giải trình tự vào giám sát **thường quy** vẫn còn hạn chế, ngay cả ở nơi đã có năng lực ([Mboowa 2025](https://doi.org/10.3390/pathogens14100975)). Khoảng trống không nằm ở chỗ thiếu cơ sở dữ liệu; nó nằm ở chỗ phần lớn việc giải trình tự diễn ra trong khuôn khổ dự án, và dữ liệu dự án đến các kho công khai muộn, theo từng đợt, không kèm bối cảnh lâm sàng.

Với một chương trình, điều đó gợi ý hai thói quen: nộp dữ liệu sớm, và ghi lại phần siêu dữ liệu làm cho trình tự dùng được, nghĩa là tối thiểu gồm năm, nguồn gốc địa lý, loại bệnh phẩm và người bệnh đã từng điều trị hay chưa.

### Dùng một nguồn dữ liệu công khai cho đúng

- **Kiểm tra bộ sưu tập đó là gì.** Giám sát, tuyến cuối, vụ dịch hay nghiên cứu, vì mỗi loại có khung lấy mẫu khác nhau.
- **Kiểm tra phiên bản.** Danh mục và định nghĩa dòng được cập nhật; kết quả từ phiên bản cũ có thể không lặp lại được.
- **Trích dẫn nguồn**, cả cơ sở dữ liệu lẫn bài báo mô tả nó.
- **Đừng cho rằng không thấy nghĩa là không có.** Một biến thể không có trong cơ sở dữ liệu có thể chỉ đơn giản là chưa từng được giải trình tự ở nơi đó.

### Một nguồn dữ liệu tự cập nhật trông như thế nào

Nextstrain là ví dụ cụ thể cho thấy một nguồn dữ liệu mở vận hành ra sao khi được tự động hóa ([Andrews và cộng sự 2026](https://doi.org/10.1093/bioinformatics/btag705)). Nền tảng này duy trì phân tích phát sinh chủng loài cho 22 tác nhân gây bệnh, trong đó *M. tuberculosis* là vi khuẩn duy nhất, còn lại là virus. Phân tích về bệnh lao được cập nhật hàng tuần, dựng một cây duy nhất từ khoảng 1.100 mẫu, và lấy dữ liệu từ kho lưu trữ dữ liệu đọc thô.

Quy trình cho bệnh lao khác với quy trình cho virus ở chỗ nó bắt đầu từ dữ liệu đọc thô chứ không phải từ trình tự hệ gen đã lắp ráp. Các bước lần lượt là: tải siêu dữ liệu của toàn bộ mẫu *M. tuberculosis* có dữ liệu Illumina trong kho lưu trữ, hiện khoảng 170.000 mẫu; chọn ra khoảng 1.000 mẫu đại diện; chỉ tải dữ liệu đọc của riêng nhóm đó; gióng hàng với hệ gen tham chiếu; che các vị trí đã biết là khó định kiểu gen ở *M. tuberculosis* (bài 04-07); dựng cây hợp lý cực đại; và chạy TB-Profiler để gán dòng cùng dự đoán kháng thuốc cho từng mẫu.

**Hai điểm trong quy trình này đáng ghi nhớ khi dùng bất kỳ nguồn dữ liệu công khai nào.**

Thứ nhất, **thứ hiển thị trên trang là một mẫu chọn ra, không phải toàn bộ dữ liệu**. Khoảng 1.000 mẫu trên khoảng 170.000 mẫu sẵn có là một tỷ lệ nhỏ, và nhóm tác giả nêu rõ lý do kỹ thuật: số lượng đột biến ở vi khuẩn lớn hơn nhiều so với virus, nên hiển thị hàng nghìn mẫu sẽ rất chậm. Cách chọn mẫu quyết định bức tranh mà người xem nhìn thấy, đúng như nguyên tắc về khung lấy mẫu ở trên.

Thứ hai, **cách một cơ sở dữ liệu cho phép truy cập quyết định nó có dùng được cho việc tự động hóa hay không**. Nhóm tác giả nói thẳng rằng họ dựa vào các kho lưu trữ công khai có giao diện lập trình ứng dụng, vì cơ sở dữ liệu cần đăng nhập hoặc chỉ cho tải thủ công qua giao diện đồ họa thì mỗi lần cập nhật đều phải có người thao tác. Đó là khác biệt giữa một nguồn dữ liệu tra cứu được và một nguồn dữ liệu giám sát được.

Nền tảng này cũng gắn tên người nộp dữ liệu vào siêu dữ liệu và hiển thị trên giao diện, kèm điều kiện sử dụng với những dữ liệu có giới hạn chia sẻ. Ghi công người tạo ra dữ liệu là một phần của việc dùng lại dữ liệu, không phải phép lịch sự thêm vào.

## Trong thực tế

Một chủng mới mang biến thể không có trong bất kỳ danh mục kháng thuốc nào.

Việc cần kiểm tra đầu tiên là biến thể đó có xuất hiện trong một cơ sở dữ liệu chủng hay dữ liệu biến thể nào không, vì điều này cho biết nó thực sự hiếm hay chỉ là chưa được biên soạn. Nếu biến thể đã gặp nhiều lần mà chưa có kiểu hình đi kèm thì nghĩa là chưa ai làm phần xét nghiệm kiểu hình; nếu chưa từng gặp thì có thể là mới ở nơi này hoặc có thể là sai sót của quy trình phân tích. Dù theo hướng nào, phiếu kết quả vẫn ghi là chưa rõ, và bước tiếp theo là một xét nghiệm kiểu hình chứ không phải đi tìm một cơ sở dữ liệu khác cho câu trả lời dễ chịu hơn.

## Ý chính

- Mỗi loại nguồn dữ liệu trả lời một loại câu hỏi: kho lưu trữ trình tự, cơ sở dữ liệu định type, danh mục kháng thuốc và nền tảng dữ liệu lâm sàng.
- Bộ SpolDB và SITVIT chứa dữ liệu của hơn 128.000 chủng từ 160 quốc gia, trả lời được một kiểu là mới ở địa phương hay phổ biến toàn cầu.
- Hệ sinh thái phần mềm đi kèm gồm SpolPred2, SpoTyping, Galru, TBDB, TB-Annotator, tbvar và TB Portals.
- Dữ liệu công khai mang theo sai lệch lấy mẫu của bộ sưu tập gốc, nên phải kiểm tra bộ sưu tập đó là gì trước khi dùng lại.
- Việc đưa giải trình tự vào giám sát thường quy vẫn còn hạn chế, và nộp dữ liệu sớm kèm siêu dữ liệu dùng được là điều làm thay đổi tình hình đó.
- Phân tích lao tự cập nhật của Nextstrain chỉ dựng cây từ khoảng 1.000 trong số khoảng 170.000 mẫu có dữ liệu đọc, nên thứ hiển thị là một mẫu chọn ra.
- Cơ sở dữ liệu có giao diện lập trình ứng dụng thì tự động hóa được; cơ sở dữ liệu chỉ cho tải thủ công thì mỗi lần cập nhật đều cần người thao tác.

## Tự kiểm tra

```quiz
[
 {"q": "Nguồn dữ liệu nào kết nối hệ gen với thông tin lâm sàng?", "options": ["SITVIT2", "TB Portals", "SpoTyping", "Sequence Read Archive"], "answer": 1, "explain": "Phần lớn kho lưu trữ trình tự chỉ chứa dữ liệu đọc mà không có dữ liệu điều trị hay kết cục."},
 {"q": "Một cơ sở dữ liệu chủng với 128.000 chủng từ 160 quốc gia cho phép trả lời điều gì?", "options": ["Người bệnh này có đang lây cho người khác hay không", "Kiểu chủng này hiếm hay phổ biến trên toàn cầu", "Thuốc nào nên được chọn cho người bệnh này", "Người bệnh này sẽ khỏi hay thất bại điều trị"], "answer": 1, "explain": "Đó là câu hỏi mà một nghiên cứu đơn lẻ không trả lời được từ dữ liệu của chính nó."},
 {"q": "Vì sao phải kiểm tra một bộ sưu tập công khai là gì trước khi dùng lại?", "options": ["Để trích dẫn đúng tên và năm công bố của bộ sưu tập", "Vì cách lấy mẫu của nó tạo ra sai lệch cho kết quả mới", "Vì phần lớn bộ dữ liệu công khai bị giữ bản quyền", "Vì tệp tải về từ kho công khai thường bị hỏng"], "answer": 1, "explain": "Bộ sưu tập từ giám sát, tuyến cuối, vụ dịch và nghiên cứu có khung lấy mẫu khác nhau. Ví dụ, bộ sưu tập của phòng xét nghiệm tuyến cuối thường giàu chủng kháng thuốc."},
 {"q": "Một biến thể không có trong bất kỳ danh mục kháng thuốc nào. Điều đó nghĩa là gì?", "options": ["Chủng nhạy cảm; phiếu kết quả ghi là không có kháng thuốc", "Ý nghĩa chưa rõ; ghi như vậy và làm xét nghiệm kiểu hình", "Chủng kháng thuốc; phiếu kết quả khuyến cáo đổi phác đồ", "Danh mục sai; phiếu kết quả nên dựa vào danh mục khác"], "answer": 1, "explain": "Không có trong cơ sở dữ liệu không có nghĩa là không tồn tại; có thể nó chưa từng được giải trình tự ở nơi đó. Biến thể có thể thực sự hiếm, chưa được biên soạn, hoặc là sai sót kỹ thuật."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "SITVIT", "back": "Bộ cơ sở dữ liệu chủng và định type phát triển lâu năm tại Viện Pasteur Guadeloupe, chứa dữ liệu hơn 128.000 chủng thuộc phức hợp M. tuberculosis từ 160 quốc gia."},
 {"front": "TBDB", "back": "Kho chứa các mã lệnh và dữ liệu dùng để tạo ra những tệp mà TB-Profiler vận hành trên đó."},
 {"front": "TB Portals", "back": "Nền tảng chia sẻ và phân tích dữ liệu lao kháng thuốc toàn cầu, có kết nối hệ gen với thông tin lâm sàng."},
 {"front": "Mã truy cập", "back": "Mã định danh dùng để nộp dữ liệu đọc thô vào kho lưu trữ công khai. Bài báo không có mã này thì không lặp lại được."},
 {"front": "Khung lấy mẫu của một bộ sưu tập", "back": "Bộ sưu tập được nộp đến từ giám sát, tuyến cuối, vụ dịch hay nghiên cứu. Dùng lại dữ liệu công khai là thừa hưởng luôn sai lệch của bộ sưu tập gốc."}
]
```

## Đọc thêm

- Couvin D và cộng sự. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017)
- Mboowa G. Reimagining Tuberculosis Control in the Era of Genomics: The Case for Global Investment in Mycobacterium tuberculosis Genomic Surveillance. *Pathogens* 2025. [PMID 41156587](https://pubmed.ncbi.nlm.nih.gov/41156587/) · [DOI](https://doi.org/10.3390/pathogens14100975)
- Andrews KR và cộng sự. Nextstrain automates real-time phylogenetic analysis of open data for endemic and emerging pathogens. *Bioinformatics* 2026. [PMID 42788655](https://pubmed.ncbi.nlm.nih.gov/42788655/) · [DOI](https://doi.org/10.1093/bioinformatics/btag705) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13661271/)
