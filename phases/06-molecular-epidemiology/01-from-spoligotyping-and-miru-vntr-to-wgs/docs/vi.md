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

### Mỗi phương pháp mất bao nhiêu độ phân giải

Nói rằng phương pháp cũ có độ phân giải thấp hơn thì đúng nhưng chưa đủ. Một bài tổng quan tập hợp các con số cụ thể, và chính các con số này quyết định cách đọc một bài báo cũ ([Valencia-Trujillo và cộng sự 2026](https://doi.org/10.3390/pathogens15111168)).

Với spoligotyping, mức tương ứng với cây phát sinh chủng loại giảm dần theo độ sâu phân loại. Trong phân tích 24.661 hệ gen công bố công khai, 408 trong 415 kiểu spoligotype 43 đoạn đệm, tức 98,3 phần trăm, chỉ thuộc về một dòng chính duy nhất. Nhưng ở cấp dòng phụ thứ hai, thứ ba và thứ tư, tỷ lệ tương ứng hoàn toàn chỉ còn 72,3 phần trăm, 69,4 phần trăm và 65,3 phần trăm. Dùng 68 đoạn đệm thay vì 43 thì các tỷ lệ này tăng lên 88,0 phần trăm, 86,3 phần trăm và 84,2 phần trăm, nhưng vẫn không đạt mức tương ứng hoàn toàn.

Với MIRU-VNTR, con số đáng nhớ nhất đến từ một so sánh trực tiếp với giải trình tự trên 245 chủng. Lấy khoảng cách dưới 10 SNP tới chủng gần nhất làm tiêu chuẩn cho lây truyền gần đây, kiểu MIRU 24 locus đạt độ nhạy 95 phần trăm nhưng độ đặc hiệu chỉ 47 phần trăm, và 48 trong 149 ca thứ phát suy ra từ phân cụm MIRU, tức 32 phần trăm, là dương tính giả so với tiêu chuẩn dựa trên hệ gen. Khả năng phân biệt cũng không đồng đều giữa các dòng: với 535 chủng Beijing, thêm bốn locus siêu biến vào bộ 24 locus chuẩn làm tăng số kiểu phân biệt được từ 223 lên 340 và giảm tỷ lệ phân cụm từ 58,3 phần trăm xuống 36,6 phần trăm.

Với IS6110, giới hạn nằm ở tốc độ biến đổi. Phân tích các mẫu lấy nối tiếp cho thấy thời gian trung bình giữa hai lần chuyển vị của IS6110 là từ 0,5 đến 5 năm, nên dấu vân tay IS6110 có thể thay đổi ngay trong một chuỗi lây truyền, hoặc ngược lại không thay đổi suốt nhiều năm.

## Trong thực tế

Một bài báo năm 2011 mô tả một ổ dịch được xác định bằng kiểu MIRU-VNTR giống hệt nhau ở 14 người bệnh. Bạn được hỏi liệu đây có thực sự là một ổ dịch hay không.

Câu trả lời trung thực: kết quả phù hợp với một ổ dịch nhưng không chứng minh được điều đó. Trùng khớp MIRU ở 24 locus vừa phù hợp với lây truyền, vừa phù hợp với các chủng không liên quan thuộc cùng một họ đang lưu hành. Giải trình tự các chủng đã lưu sẽ giải quyết được; nếu không có mẫu lưu, phát hiện này chỉ là một giả thuyết, và đó đúng là cách bài 06-06 sẽ đặt vấn đề hệ gen học chứng minh được gì và không chứng minh được gì.

## Ý chính

- IS6110 RFLP, spoligotyping và MIRU-VNTR đều chỉ khảo sát một phần nhỏ của hệ gen, nên mỗi phương pháp đều có trần về độ phân giải.
- Spoligotyping xác định họ chủng chứ không xác định mối liên hệ lây truyền, và đã sinh ra những tên như Beijing vẫn còn dùng đến nay.
- MIRU-VNTR cải thiện hơn và đã được chuẩn hóa, nhưng hiện tượng hội tụ khiến kiểu giống hệt nhau không chứng minh được lây truyền.
- Giải trình tự toàn bộ hệ gen so sánh cả hệ gen và cho cả dòng vi khuẩn lẫn kháng thuốc từ cùng một lần chạy.
- Dữ liệu cũ và tên gọi cũ vẫn tồn tại, nên đọc y văn lịch sử đòi hỏi biết mỗi phương pháp phân biệt được gì và không phân biệt được gì.
- Kiểu MIRU 24 locus đạt độ nhạy 95 phần trăm nhưng độ đặc hiệu chỉ 47 phần trăm so với tiêu chuẩn dưới 10 SNP, nên một cụm MIRU là giả thuyết chứ không phải kết luận. Mức tương ứng giữa spoligotype và cây phát sinh chủng loại cũng giảm còn khoảng hai phần ba ở cấp dòng phụ.

## Tự kiểm tra

```quiz
[
 {"q": "Spoligotyping đo điều gì?", "options": ["Số bản sao của IS6110 trong toàn bộ bộ gen", "Sự có mặt của 43 đoạn đệm trong vùng lặp trực tiếp", "Số lần lặp tại 24 locus nằm rải rác trong bộ gen", "Số SNP khác biệt giữa hai chủng trên toàn bộ hệ gen"], "answer": 1, "explain": "Kết quả là một chuỗi 43 bit, dễ chia sẻ nhưng độ phân giải thấp: chỉ xác định các họ chủng như Beijing."},
 {"q": "Mười bốn người bệnh có cùng kiểu MIRU-VNTR ở 24 locus. Có thể kết luận gì?", "options": ["Đã chứng minh có ổ dịch, vì kiểu 24 locus luôn là duy nhất", "Phù hợp với ổ dịch, nhưng có thể do hội tụ nên chưa chứng minh", "Các chủng chắc chắn không liên quan, vì trùng kiểu là ngẫu nhiên", "Việc định type đã thất bại, vì mỗi người bệnh phải có một kiểu riêng"], "answer": 1, "explain": "Giải trình tự các chủng đã lưu sẽ giải quyết được. Nếu không, phát hiện này chỉ là một giả thuyết."},
 {"q": "Vì sao IS6110 RFLP hiện ít được dùng?", "options": ["Nó quá nhạy nên mọi chủng đều cho kiểu vạch khác nhau", "Nó cần nhiều ADN, mất nhiều tuần và khó so sánh", "Nó chỉ dùng được cho chủng kháng thuốc đã nuôi cấy", "Nó đòi hỏi phải giải trình tự toàn bộ hệ gen trước"], "answer": 1, "explain": "Phương pháp này cũng phân biệt kém giữa các chủng có ít bản sao IS6110."},
 {"q": "Vì sao những tên như Beijing và Haarlem vẫn tồn tại?", "options": ["Đó là tên chính thức của các dòng theo phân loại hệ gen", "Chúng có từ cơ sở dữ liệu spoligotype và vẫn quen dùng", "Chúng mô tả kiểu kháng thuốc đặc trưng của mỗi chủng", "Đó là tên do WHO quy định dùng trong mọi báo cáo"], "answer": 1, "explain": "Beijing trước hết là tên một họ spoligotype. Việc đối chiếu nó với dòng 2 là một bước riêng, xuất hiện sau."}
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
- Valencia-Trujillo D và cộng sự. Lineage Diversity in the Mycobacterium tuberculosis Complex: Implications for Transmission, Drug Resistance, Diagnostics and Genomic Surveillance. *Pathogens* 2026. [PMID 43093074](https://pubmed.ncbi.nlm.nih.gov/43093074/) · [DOI](https://doi.org/10.3390/pathogens15111168) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13806609/)
