# Từ spoligotyping và MIRU-VNTR đến giải trình tự toàn bộ hệ gen

> Mỗi phương pháp khảo sát một phần khác nhau của hệ gen, và mỗi phương pháp có một trần độ phân giải tính được.

**Giai đoạn:** 06 Dịch tễ học phân tử và lây truyền
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Hai người bệnh khám ở cùng một phòng khám. Hai ca này có cùng một chủng vi khuẩn không? Hai mươi lăm năm dịch tễ học phân tử là những nỗ lực trả lời câu hỏi đó với độ phân giải ngày càng tốt hơn, và các phương pháp cũ vẫn còn trong y văn bạn sẽ đọc và trong các cơ sở dữ liệu bạn sẽ tra cứu.

## Khái niệm

```media
{"items": [{"kind": "image", "src": "media/four-genotyping-methods.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13806609/", "title": "Bốn phương pháp định kiểu gen M. tuberculosis và phần bộ gen mà mỗi phương pháp đọc", "note": "(a) IS6110 RFLP đọc số lượng và vị trí IS6110. (b) MIRU-VNTR đếm số lần lặp. (c) Spoligotyping đọc các spacer. (d) Giải trình tự toàn bộ hệ gen so từng vị trí với bộ gen tham chiếu. Ba phương pháp đầu chỉ đọc một phần rất nhỏ của bộ gen.", "credit": "Valencia-Trujillo D et al., Pathogens 2026;15:1168, Figure 2. CC BY 4.0.", "w": 1400, "h": 917}]}
```

### Đa hình chiều dài đoạn cắt giới hạn IS6110

Phương pháp đầu tiên được dùng rộng rãi. *IS6110* là một trình tự chèn có số bản sao thay đổi, thường từ 1 đến 25 bản, ở các vị trí khác nhau trong hệ gen. Cắt ADN hệ gen bằng enzyme giới hạn rồi lai với đầu dò *IS6110* sẽ cho một kiểu vạch đặc trưng.

- **Điểm mạnh:** phân biệt tốt với các chủng có nhiều bản sao.
- **Điểm yếu:** cần lượng ADN lớn từ mẫu nuôi cấy thuần, mất nhiều tuần, kiểu vạch được đọc bằng mắt nên khó so sánh giữa các phòng xét nghiệm, và các chủng có ít bản sao *IS6110* thì phân biệt kém.

### Spoligotyping

Viết tắt của phương pháp định type bằng oligonucleotide ở vùng đệm. **Vùng lặp trực tiếp (DR)** chứa các đoạn lặp giống nhau xen kẽ với các đoạn đệm riêng biệt. Spoligotyping ghi nhận trong số 43 đoạn đệm đã biết, đoạn nào có mặt và đoạn nào vắng mặt, cho ra một chuỗi 43 bit dễ ghi chép, chia sẻ và so sánh.

- **Điểm mạnh:** nhanh, rẻ, làm được trên mẫu không còn vi khuẩn sống, và mã nhị phân rất dễ chuyển giữa các phòng xét nghiệm.
- **Điểm yếu:** độ phân giải thấp. Nhiều chủng không liên quan có cùng spoligotype, nên phương pháp này xác định họ chủng chứ không xác định mối liên hệ lây truyền. Beijing trước hết là tên một họ spoligotype.

### MIRU-VNTR

Các đơn vị lặp xen kẽ của vi khuẩn lao, đoạn lặp nối tiếp có số bản thay đổi. Phương pháp đếm số đoạn lặp tại một bộ locus, thường là 24 locus. Kết quả là một chuỗi chữ số, nên cũng dễ chuyển giao.

- **Điểm mạnh:** độ phân giải tốt hơn spoligotyping, và đã được chuẩn hóa quốc tế.
- **Điểm yếu:** vẫn chưa đủ để khẳng định một ổ dịch. Có hiện tượng hội tụ, khi các chủng không liên quan tình cờ có cùng số đoạn lặp.

Spoligotyping và MIRU-VNTR cho khả năng phân biệt và tính lặp lại tương đối tốt, đó là lý do hai phương pháp này trở nên phổ biến, nhưng giải trình tự toàn bộ hệ gen cho độ phân giải và chiều sâu phân tích mà các phương pháp trước không đạt được ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)).

### Giải trình tự toàn bộ hệ gen

Đọc toàn bộ hệ gen và so sánh các chủng bằng cách đếm số khác biệt nucleotide đơn. Độ phân giải cao tới mức dữ liệu cho phép. Phương pháp này cho phép dựng cây phát sinh chủng loại vững chắc và điều tra ổ dịch chi tiết, đồng thời cho kết quả dự đoán kháng thuốc và xác định dòng vi khuẩn từ cùng một bộ dữ liệu.

| Phương pháp | Kết quả | Độ phân giải | Mã dễ chuyển giao |
| --- | --- | --- | --- |
| IS6110 RFLP | kiểu vạch | cao với chủng nhiều bản sao | không |
| Spoligotyping | chuỗi 43 bit | thấp, ở mức họ chủng | có |
| MIRU-VNTR | 24 chữ số | trung bình | có |
| Giải trình tự toàn bộ hệ gen | khoảng cách SNP (SNP distance) | cao nhất | có, dưới dạng trình tự |

### Vì sao các phương pháp cũ vẫn quan trọng

- **Dữ liệu lịch sử.** Nhiều thập niên giám sát chỉ tồn tại dưới dạng spoligotype và kiểu MIRU. So sánh một ổ dịch hiện tại với quá khứ thường buộc phải làm việc với những dữ liệu này.
- **Cách đặt tên.** Nhiều thuật ngữ đang dùng, gồm Beijing, Haarlem và họ LAM, xuất phát từ cơ sở dữ liệu spoligotype chứ không từ hệ gen học phát sinh chủng loại. Các tên này vẫn tồn tại ngay cả khi cách phân loại theo hệ gen khác đi.
- **Cơ sở dữ liệu.** Các nguồn như SITVIT, được xây dựng suốt hai thập niên tại Viện Pasteur Guadeloupe, lập chỉ mục một lượng lớn hồ sơ spoligotype và MIRU và vẫn là cách đặt một chủng cũ vào bối cảnh toàn cầu ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)).

## Trong thực tế

Một bài báo năm 2011 mô tả một ổ dịch được xác định bằng kiểu MIRU-VNTR giống hệt nhau ở 14 người bệnh. Bạn được hỏi liệu đây có thực sự là một ổ dịch hay không.

Câu trả lời trung thực: kết quả phù hợp với một ổ dịch nhưng không chứng minh được điều đó. Trùng khớp MIRU ở 24 locus vừa phù hợp với lây truyền, vừa phù hợp với các chủng không liên quan thuộc cùng một họ đang lưu hành. Giải trình tự các chủng đã lưu sẽ giải quyết được; nếu không có mẫu lưu, phát hiện này chỉ là một giả thuyết, và đó đúng là cách bài 06-06 sẽ đặt vấn đề hệ gen học chứng minh được gì và không chứng minh được gì.

## Ý chính

- IS6110 RFLP, spoligotyping và MIRU-VNTR đều chỉ khảo sát một phần nhỏ của hệ gen, nên mỗi phương pháp đều có trần về độ phân giải.
- Spoligotyping xác định họ chủng chứ không xác định mối liên hệ lây truyền, và đã sinh ra những tên như Beijing vẫn còn dùng đến nay.
- MIRU-VNTR cải thiện hơn và đã được chuẩn hóa, nhưng hiện tượng hội tụ khiến kiểu giống hệt nhau không chứng minh được lây truyền.
- Giải trình tự toàn bộ hệ gen so sánh cả hệ gen và cho cả dòng vi khuẩn lẫn kháng thuốc từ cùng một lần chạy.
- Dữ liệu cũ và tên gọi cũ vẫn tồn tại, nên đọc y văn lịch sử đòi hỏi biết mỗi phương pháp phân biệt được gì và không phân biệt được gì.

## Tự kiểm tra

```quiz
[
 {"q": "Spoligotyping đo điều gì?", "options": ["Số bản sao của IS6110", "Sự có mặt hay vắng mặt của 43 đoạn đệm trong vùng lặp trực tiếp", "Số đoạn lặp tại 24 locus", "SNP trên toàn bộ hệ gen"], "answer": 1, "explain": "Kết quả là một chuỗi 43 bit, dễ chia sẻ nhưng độ phân giải thấp: chỉ xác định các họ chủng như Beijing."},
 {"q": "Mười bốn người bệnh có cùng kiểu MIRU-VNTR ở 24 locus. Có thể kết luận gì?", "options": ["Điều này chứng minh có một ổ dịch", "Kết quả phù hợp với một ổ dịch nhưng hiện tượng hội tụ khiến nó không phải bằng chứng", "Các chủng chắc chắn không liên quan", "Việc định type đã thất bại"], "answer": 1, "explain": "Giải trình tự các chủng đã lưu sẽ giải quyết được. Nếu không, phát hiện này chỉ là một giả thuyết."},
 {"q": "Vì sao IS6110 RFLP hiện ít được dùng?", "options": ["Vì quá nhạy", "Vì cần nhiều ADN từ mẫu nuôi cấy thuần, mất nhiều tuần, và kiểu vạch khó so sánh giữa các phòng xét nghiệm", "Vì không phân biệt được các dòng", "Vì đòi hỏi phải giải trình tự"], "answer": 1, "explain": "Phương pháp này cũng phân biệt kém giữa các chủng có ít bản sao IS6110."},
 {"q": "Vì sao những tên như Beijing và Haarlem vẫn tồn tại?", "options": ["Vì đó là tên các dòng theo hệ gen", "Vì chúng đến từ cơ sở dữ liệu spoligotype và vẫn được dùng kể cả khi cách phân loại theo hệ gen khác đi", "Vì chúng mô tả kiểu kháng thuốc", "Vì đó là tên gọi do WHO quy định"], "answer": 1, "explain": "Beijing trước hết là tên một họ spoligotype. Việc đối chiếu nó với dòng 2 là một bước riêng, xuất hiện sau."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "IS6110", "back": "Trình tự chèn có số bản sao thay đổi trong hệ gen M. tuberculosis. Kiểu vạch cắt giới hạn của nó là phương pháp định type đầu tiên được dùng rộng rãi."},
 {"front": "Spoligotyping", "back": "Định type theo sự có mặt hay vắng mặt của 43 đoạn đệm trong vùng lặp trực tiếp. Nhanh và dễ chuyển giao nhưng độ phân giải thấp: chỉ xác định họ chủng, không xác định mối liên hệ lây truyền."},
 {"front": "MIRU-VNTR", "back": "Định type theo số đoạn lặp tại 24 locus đã chuẩn hóa. Độ phân giải trung bình; kiểu giống hệt nhau có thể xuất hiện do hội tụ ở các chủng không liên quan."},
 {"front": "Hội tụ", "back": "Các chủng không liên quan độc lập đi đến cùng một kiểu định type, khiến sự trùng khớp phù hợp với lây truyền nhưng không chứng minh được lây truyền."},
 {"front": "SITVIT", "back": "Cơ sở dữ liệu lâu năm về hồ sơ spoligotype và MIRU-VNTR, dùng để đặt các chủng trong quá khứ vào bối cảnh toàn cầu."}
]
```

## Đọc thêm

- Couvin D và cộng sự. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017)
