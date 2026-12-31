# Đánh giá một công cụ hay một bài báo mới

> Sáu câu hỏi giải quyết được phần lớn các khẳng định, rút ra từ những gì chín bài trước liên tục gặp phải.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 07-08
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một nhân viên bán hàng, một báo cáo hội nghị và một bản thảo tiền công bố đều khẳng định một công cụ mới vượt trội hơn thứ bạn đang dùng. Khẳng định đó có thể đúng. Nhưng để quyết định thì cần một phương pháp, không phải một ý kiến.

Bài này chính là phương pháp đó, tập hợp từ những điều mà chín bài trước liên tục gặp lại.

## Khái niệm

### Bắt đầu từ tình huống sử dụng

Mọi con số hiệu năng đều là con số cho một mục đích. Hãy hỏi công cụ tuyên bố làm việc nào trong số sau, rồi kiểm tra phần thẩm định có khớp không:

| Tình huống sử dụng | Mốc chuẩn phù hợp |
| --- | --- |
| Sàng lọc phân loại | Độ nhạy 90%, độ đặc hiệu 70% |
| Chẩn đoán không dùng đờm | Độ nhạy 80%, độ đặc hiệu 98% |
| Loại trừ kháng thuốc | Độ nhạy cao với thuốc đang xét |
| Phân tầng ban đầu hoặc dự đoán kết cục | Dữ liệu kết cục tiến cứu, không phải độ chính xác cắt ngang |

Lấy con số của sàng lọc phân loại rồi trình bày như một khẳng định chẩn đoán là kiểu nói quá phổ biến nhất trong lĩnh vực này.

### Ngưỡng của WHO khác nhau theo mục đích sử dụng

Cùng một cặp độ nhạy và độ đặc hiệu có thể đạt yêu cầu ở mục đích này và không đạt ở mục đích khác. [Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580) và [McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306) dẫn các ngưỡng tối thiểu sau từ hồ sơ đặc tính sản phẩm mục tiêu của WHO:

| Mục đích | Độ nhạy tối thiểu | Độ đặc hiệu tối thiểu |
| --- | --- | --- |
| Sàng lọc, xét nghiệm ưu tiên độ nhạy | 90% | 60% |
| Dự đoán tiến triển từ nhiễm lao sang bệnh lao | 75% | 75% |
| Phân tầng trước điều trị | 90% | 70% |
| Theo dõi trong điều trị | 75% | 80% |
| Xác nhận khỏi bệnh khi kết thúc điều trị | Mann: 80%; McClean: 75% | Mann: 90%; McClean: 80% |

Ở dòng cuối, hai bài tổng quan dẫn hai cặp số khác nhau. Khi cần dùng ngưỡng này, cần tra trực tiếp tài liệu gốc của WHO.

### Sau đó hỏi về quần thể

Ba câu hỏi, mỗi câu đều từng làm đổ một con số đã công bố trong các bài trên:

- **Có phải thiết kế bệnh chứng không?** Ca bệnh rõ ràng đối chiếu với người khỏe mạnh sẽ làm đẹp cho mọi dấu ấn và mọi mô hình. Tổng quan bao trùm ghi nhận phần lớn nghiên cứu gốc có nguy cơ sai lệch chọn mẫu cao, với các ước tính độ chính xác dao động rộng ([Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580)).
- **Bộ dữ liệu có bị làm giàu không?** Bộ dữ liệu của nhà sản xuất công cụ chẩn đoán hình ảnh chứa nhiều ca bệnh rõ trên phim hơn; bộ sưu tập tuyến cuối chứa nhiều chủng kháng thuốc hơn.
- **Tỷ lệ mắc là bao nhiêu?** Tỷ lệ kháng rifampicin là yếu tố dự báo chính của việc giảm độ đặc hiệu ở các công cụ dự đoán từ hệ gen ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)). Cùng một phần mềm cho độ đặc hiệu khác nhau ở những nơi khác nhau.

### Sau đó hỏi về thẩm định

- **Nội bộ hay bên ngoài?** Phần tách ra từ dữ liệu huấn luyện không phải là thẩm định ngoại.
- **Có độc lập với nhà phát triển không?** Đánh giá độc lập trên dữ liệu thực tế tránh được thiên lệch của bộ dữ liệu do nhà sản xuất xây dựng.
- **Có so sánh trực tiếp không?** Đối chiếu các con số đã công bố là so sánh quần thể không kém gì so sánh công cụ.
- **Có tiến cứu không?** Độ chính xác hồi cứu trên mẫu lưu trữ là một khẳng định yếu hơn hiệu năng tại phòng khám.

### Cỡ mẫu có đủ không?

[Banoo 2006](https://doi.org/10.1038/nrmicro1570) đưa ra cách kiểm tra nhanh. Để ước tính độ nhạy khoảng 80% với sai số 6 điểm phần trăm, cần khoảng 170 người **thực sự mắc bệnh**. Nếu tỷ lệ mắc trong quần thể nghiên cứu là 10%, phải tuyển khoảng 1.700 người. Nhiều bài báo có tổng cỡ mẫu lớn nhưng chỉ có vài chục ca bệnh, nên khoảng tin cậy của độ nhạy rất rộng.

Mẫu lưu trữ giúp nghiên cứu nhanh hơn, nhưng thường chỉ gồm ca bệnh rất nặng và người chứng rất khỏe. Độ chính xác khi đó dễ bị ước tính cao hơn thực tế.

### Sau đó hỏi đối chứng là gì

Một công cụ vượt trội so với không gì cả thì chưa chứng minh được gì. Đối chứng hữu ích là xét nghiệm đang dùng: Xpert, kháng sinh đồ kiểu hình, người đọc phim X quang, TBProfiler hay Mykrobe. Nếu bài báo không nêu đối chứng, chính sự vắng mặt đó là kết quả cần ghi nhận.

### Sau đó tìm phần không chắc chắn

Khoảng tin cậy, chỉ số không đồng nhất, khoảng dự đoán. Một ước tính gộp với I² trên 90% nghĩa là các nghiên cứu không thống nhất với nhau, và nêu con số điểm mà bỏ phần đó là một bản tóm tắt gây hiểu sai chứ không phải một kết quả.

### Cuối cùng, hỏi điều gì sẽ thay đổi

Giả sử khẳng định đó hoàn toàn đúng. Chương trình của bạn sẽ làm khác đi điều gì? Một công cụ chính xác hơn nhưng không làm thay đổi quyết định nào, hoặc trả kết quả sau khi quyết định đã được đưa ra, thì không có giá trị lâm sàng dù con số có đẹp đến đâu (bài 06-10).

### Bảng kiểm

1. Tình huống sử dụng nào, và phần thẩm định có khớp không?
2. Quần thể nào, và có phải thiết kế bệnh chứng không?
3. Thẩm định nội bộ hay bên ngoài, và có độc lập với nhà phát triển không?
4. Đối chứng là gì?
5. Khoảng tin cậy và mức không đồng nhất ra sao?
6. Quyết định nào sẽ thay đổi?

### Một bài báo tốt trông thế nào

Để đối chiếu, hãy xem những bài báo tốt hơn trong giai đoạn này đã làm gì: đăng ký trước trên PROSPERO, báo cáo theo PRISMA, đánh giá nguy cơ sai lệch chính thức bằng QUADAS-2 hoặc AMSTAR-2, hồi quy gộp để xác định nguồn gây dao động, và nêu rõ những gì dữ liệu không đủ để khẳng định. Chính kết luận của tổng quan bao trùm, rằng không dấu ấn sinh học nào đạt ổn định ngưỡng của WHO, là một ví dụ về bài báo trình bày rõ ràng một kết quả âm tính.

### Thử bảng kiểm trên một bài báo thật

Lấy một đánh giá triển khai phần mềm đọc phim X quang ở Tanzania làm ví dụ ([Mzurikwao và cộng sự 2026](https://doi.org/10.1186/s12879-026-13460-x)). Bài báo phân tích dữ liệu sàng lọc của 11.923 người tại các xe lưu động, đối chiếu điểm số phần mềm, kết quả đọc phim của kỹ thuật viên và kết quả xét nghiệm phân tử.

Chạy qua bảng kiểm, câu trả lời lần lượt như sau. **Tình huống sử dụng** là sàng lọc tại cộng đồng, và phần thẩm định đúng là ở bối cảnh đó. **Quần thể** là người đến sàng lọc thực tế, không phải nhóm bệnh chứng, đây là điểm mạnh. **Đối chứng** có đủ: vừa có người đọc phim, vừa có xét nghiệm phân tử. Nhưng đến câu hỏi về thiết kế thì xuất hiện vấn đề quyết định: xét nghiệm khẳng định **không được làm theo cùng một quy tắc cho mọi người**, có nơi chỉ làm cho ca nghi ngờ, có nơi làm cho tất cả. Vì vậy không tính được độ nhạy hay độ đặc hiệu, dù bài báo có đủ số liệu thô. Tổng số ca khẳng định dương chỉ là 47, nên theo phép tính cỡ mẫu ở trên, mọi ước tính độ nhạy đều có khoảng tin cậy rất rộng.

Điều đáng chú ý là chính nhóm tác giả đã nêu tất cả những điểm này, tự xếp bài báo vào loại đánh giá triển khai chứ không phải nghiên cứu độ chính xác, và nói rõ rằng mức điểm 30 mà họ quan sát thấy không phải là ngưỡng đề xuất cho chương trình quốc gia.

Đó là hình mẫu của một bài báo trung thực. Rủi ro không nằm ở bài báo mà nằm ở cách trích dẫn nó: con số 91,5 phần trăm trong bài rất dễ bị trích lại như thể là độ nhạy đã thẩm định. **Khi đọc, hãy tách điều bài báo đo được khỏi điều người khác sẽ nói rằng bài báo đã chứng minh.**

## Trong thực tế

Một đồng nghiệp chuyển cho bạn một bản thảo tiền công bố: mô hình mới dự đoán kháng bedaquiline với độ chính xác 96%.

Hãy chạy bảng kiểm. Tình huống sử dụng: đây là dự đoán kháng thuốc, nên câu hỏi liên quan là độ nhạy để loại trừ. Quần thể: kháng bedaquiline hiếm, vậy có bao nhiêu chủng kháng, và bộ dữ liệu có bị làm giàu không? Thẩm định: tách từ dữ liệu huấn luyện hay trên một bộ sưu tập độc lập? Đối chứng: có so với danh mục của WHO trên cùng các chủng không? Độ không chắc chắn: khoảng tin cậy quanh con số 96% là bao nhiêu khi nhóm kháng thuốc nhỏ? Và cuối cùng, bạn có dám hành động theo nó không, khi một kết quả dự đoán kháng sẽ loại một thuốc khỏi phác đồ vốn dựa vào thuốc đó.

## Ý chính

- Mọi con số hiệu năng đều thuộc về một tình huống sử dụng; lấy con số sàng lọc phân loại trình bày như khẳng định chẩn đoán là kiểu nói quá phổ biến nhất.
- Thiết kế bệnh chứng và bộ dữ liệu làm giàu đều làm đẹp cho mọi công cụ, và phần lớn nghiên cứu gốc về dấu ấn sinh học có nguy cơ sai lệch chọn mẫu cao.
- Tỷ lệ kháng thuốc chi phối độ đặc hiệu, nên độ chính xác đã công bố không chuyển sang bối cảnh khác được.
- Công cụ không nêu đối chứng thì chưa chứng minh được gì; đối chứng phải là xét nghiệm đang được dùng.
- Câu hỏi cuối cùng là quyết định nào sẽ thay đổi, vì độ chính xác không làm thay đổi quyết định nào thì không có giá trị lâm sàng.
- Một nghiên cứu có thể có đủ số liệu thô mà vẫn không tính được độ nhạy, nếu xét nghiệm khẳng định không được làm theo cùng một quy tắc cho mọi người.
- Khi đọc, hãy tách điều bài báo đo được khỏi điều người khác sẽ nói rằng bài báo đã chứng minh.

## Tự kiểm tra

```quiz
[
 {"q": "Kiểu nói quá phổ biến nhất trong lĩnh vực này là gì?", "options": ["Nêu khoảng tin cậy quá rộng cho mỗi ước tính", "Trình bày kết quả phân loại như kết quả chẩn đoán", "So sánh công cụ mới với xét nghiệm đang dùng", "Đăng ký đề cương trước khi bắt đầu nghiên cứu"], "answer": 1, "explain": "Sàng lọc phân loại cần độ nhạy 90% và độ đặc hiệu 70%; chẩn đoán không dùng đờm cần 80% và 98%."},
 {"q": "Một bài báo báo cáo độ chính xác mà không nêu đối chứng. Điều đó cho bạn biết gì?", "options": ["Công cụ tốt tới mức không cần so sánh với gì khác", "Chưa chứng minh được công cụ có hơn cách hiện dùng", "Đối chứng đã được ngầm hiểu là nuôi cấy vi khuẩn", "Độ chính xác tự nó đã đủ để quyết định áp dụng"], "answer": 1, "explain": "Đối chứng hữu ích là xét nghiệm đang dùng: Xpert, kháng sinh đồ kiểu hình, người đọc phim, TBProfiler hay Mykrobe."},
 {"q": "Vì sao một ước tính gộp với I² trên 90% cần được xử lý thận trọng?", "options": ["Vì I² cao chứng tỏ cỡ mẫu chung của các nghiên cứu quá nhỏ để kết luận", "Vì các nghiên cứu khác nhau nhiều, một con số dễ gây hiểu sai", "Vì phân tích gộp có I² trên 90% là không hợp lệ", "Vì I² cao chứng tỏ công cụ được đánh giá là kém"], "answer": 1, "explain": "Khoảng tin cậy, chỉ số không đồng nhất và khoảng dự đoán đều phải nằm trong bản tóm tắt."},
 {"q": "Câu hỏi cuối cùng trong bảng kiểm là gì?", "options": ["Công cụ này có giá bao nhiêu cho mỗi lần xét nghiệm?", "Nếu khẳng định đó đúng, quyết định nào sẽ thay đổi?", "Ai công bố kết quả này và họ làm ở cơ quan nào?", "Cỡ mẫu bao nhiêu và lấy từ bao nhiêu trung tâm?"], "answer": 1, "explain": "Một công cụ chính xác hơn nhưng không làm thay đổi quyết định nào, hoặc trả kết quả sau khi đã quyết định, thì không có giá trị lâm sàng."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Đối chiếu tình huống sử dụng", "back": "Kiểm tra phần thẩm định của một công cụ có khớp với mục đích mà nó được chào bán hay không. Mốc chuẩn cho sàng lọc phân loại và cho chẩn đoán là khác nhau."},
 {"front": "Thiết kế bệnh chứng", "back": "So sánh ca bệnh rõ ràng với người chứng khỏe mạnh. Làm đẹp cho mọi dấu ấn và mô hình, và không phản ánh cách xét nghiệm sẽ được dùng."},
 {"front": "Thẩm định ngoại", "back": "Kiểm tra trên dữ liệu từ nguồn khác với bộ huấn luyện, tốt nhất là do bên khác ngoài nhà phát triển thực hiện."},
 {"front": "Đối chứng", "back": "Xét nghiệm đang được dùng, là cái mà công cụ mới phải được đo so với nó. Bài báo không có đối chứng thì chưa cho thấy điều gì hữu ích."},
 {"front": "Tính liên quan đến quyết định", "back": "Kết quả có làm thay đổi việc phải làm hay không. Độ chính xác không làm thay đổi quyết định nào, hoặc đến sau khi đã quyết định, thì không có giá trị lâm sàng."}
]
```

## Đọc thêm

- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Mann T và cộng sự. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Banoo S và cộng sự. Evaluation of diagnostic tests for infectious diseases: general principles. *Nat Rev Microbiol* 2006. [PMID 17366684](https://pubmed.ncbi.nlm.nih.gov/17366684/) · [DOI](https://doi.org/10.1038/nrmicro1570)
- Mzurikwao D và cộng sự. Artificial intelligence on chest X-ray for tuberculosis screening in Tanzania: a multicentre evaluation. *BMC Infect Dis* 2026. [PMID 42070033](https://pubmed.ncbi.nlm.nih.gov/42070033/) · [DOI](https://doi.org/10.1186/s12879-026-13460-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13289455/)
