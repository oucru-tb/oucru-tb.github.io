# Giải trình tự có đích so với giải trình tự toàn bộ hệ gen

> Hai công nghệ, hai câu hỏi khác nhau. Chọn sai sẽ cho một câu trả lời chắc chắn cho câu hỏi không ai đặt ra.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-01
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phòng xét nghiệm tham chiếu chỉ có kinh phí cho một hệ thống giải trình tự. Các bác sĩ lâm sàng cần kết quả kháng sinh đồ trong vài ngày thay vì vài tuần. Nhóm giám sát dịch tễ cần phát hiện các cụm lây truyền. Đây là hai yêu cầu khác nhau, và không dẫn đến cùng một lựa chọn công nghệ.

## Khái niệm

Cả hai phương pháp đều đọc ADN. Khác biệt nằm ở phần hệ gen được đọc, và do đó ở loại câu hỏi mà mỗi phương pháp trả lời được.

| | **Giải trình tự có đích (tNGS)** | **Giải trình tự toàn bộ hệ gen (WGS)** |
| --- | --- | --- |
| Phần được đọc | vài chục vị trí được chọn, khuếch đại trước | toàn bộ nhiễm sắc thể 4,4 Mb |
| Nguyên liệu đầu vào | ADN từ nuôi cấy, hoặc bệnh phẩm trực tiếp đã được thẩm định | thường từ nuôi cấy; làm trực tiếp từ đờm cần tải lượng vi khuẩn cao |
| Thời gian trả kết quả | gần như trong ngày | vài ngày, cộng thời gian nuôi cấy nếu cần nuôi cấy |
| Trả lời về kháng thuốc | có, với các thuốc nằm trong bộ đích | có, với mọi vị trí đã biết |
| Trả lời về dòng và lây truyền | một phần | có, ở độ phân giải đầy đủ |
| Phát hiện cơ chế mới | không, chỉ thấy phần bộ đích bao phủ | có |
| Chi phí mỗi mẫu | thấp hơn | cao hơn |
| Yêu cầu tin sinh học | trung bình | cao |

### Một bộ đích gồm những gì

Bộ đích được thiết kế đi ngược từ phác đồ điều trị. Thành phần điển hình gồm: *rpoB* cho nhóm rifamycin; *katG* và vùng khởi động *inhA* cho isoniazid và ethionamide; toàn bộ gen *pncA* cho pyrazinamide; *embB* cho ethambutol; vùng quyết định kháng quinolone của *gyrA* và *gyrB*; *rrs* và vùng khởi động *eis* cho amikacin và kanamycin; *rplC* và *rrl* cho linezolid; *ddn*, *fgd1* và nhóm gen *fbi* cho các thuốc nhóm nitroimidazole; và *Rv0678*, *atpE*, *pepQ* cho bedaquiline và clofazimine ([Jung 2026](https://doi.org/10.3390/biomedicines14010093)).

Hai nguyên tắc thiết kế cần lưu ý. Với các gen mà đột biến kháng thuốc rải rác khắp gen chứ không tập trung ở một điểm nóng, như *pncA* và *Rv0678*, bộ đích phải bao phủ toàn bộ gen. Và vị trí gắn mồi phải tránh các đa hình đơn nucleotide đặc trưng cho dòng, nếu không phản ứng khuếch đại sẽ thất bại ở dòng này nhưng thành công ở dòng khác, tạo ra kết quả không đọc được cho một số thuốc, trông như một sự cố phòng xét nghiệm trong khi thực chất là lỗi thiết kế.

```media
{"items": [{"kind": "image", "src": "media/deeplex-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8174722/", "title": "Kết quả giải trình tự có đích của một mẫu đờm: mỗi ô là một thuốc và các gen đích tương ứng", "note": "Màu đỏ là có đột biến liên quan kháng thuốc, màu xanh lá là không phát hiện đột biến, màu xanh dương là có đột biến chưa rõ ý nghĩa. Vùng màu cam là nơi độ sâu đọc thấp nên khó phát hiện quần thể kháng thuốc chiếm tỷ lệ nhỏ. Chủng này kháng nhiều thuốc hàng một.", "credit": "Jouet A et al., Eur Respir J 2021;57:2002338, Figure 1. CC BY 4.0.", "w": 600, "h": 639}]}
```

### Giải trình tự có đích chính xác đến mức nào

Một tổng quan hệ thống (systematic review) và phân tích gộp (meta-analysis) từ 24 nghiên cứu độ chính xác, phần lớn so với xét nghiệm kiểu hình, cho con số gộp trên tất cả các thuốc là **độ nhạy 94,1%** (khoảng tin cậy 90,9–96,3) và **độ đặc hiệu 98,1%** (97,0–98,9) ([Schwab 2024](https://doi.org/10.1016/S1473-3099%2824%2900263-9)).

Theo từng thuốc, độ nhạy dao động từ 76,5% với capreomycin đến 99,1% với rifampicin, và độ đặc hiệu đạt ít nhất 93% với mọi thuốc được phân tích. Độ chính xác tương đương giữa bệnh phẩm trực tiếp và chủng nuôi cấy đối với rifampicin, isoniazid, ethambutol, streptomycin và nhóm fluoroquinolone.

Khoảng trống quan trọng: **dữ liệu còn hạn chế với bedaquiline, pretomanid và linezolid**, trong khi đây chính là các thuốc nền tảng của các phác đồ hiện hành.

### Vị trí của mỗi phương pháp trong quy trình chẩn đoán

Hướng dẫn hợp nhất của WHO năm 2025 xếp hai phương pháp theo trình tự chứ không đặt chúng cạnh tranh nhau:

1. Xét nghiệm khuếch đại acid nucleic tự động trước tiên, để khẳng định lao và sàng lọc kháng thuốc chỉ điểm.
2. Giải trình tự có đích tiếp theo, để có hồ sơ kháng thuốc rộng, gắn với danh mục đột biến.
3. Giải trình tự toàn bộ hệ gen hoặc xét nghiệm kiểu hình sau đó, để giải quyết các kết quả không phù hợp hoặc không xác định, và để giám sát dịch tễ.

Xét nghiệm kiểu hình thường kéo dài thêm từ hai tuần trở lên, nên cách sắp xếp này đặt tốc độ ở nơi ra quyết định điều trị, và giữ chức năng khẳng định cùng chức năng y tế công cộng ở phía sau.

### Một phép so sánh trực tiếp trên cùng bộ mẫu

Một nghiên cứu đã chạy song song hai cách tiếp cận không cần nuôi cấy trên cùng 96 mẫu đờm dương tính, lấy từ một thử nghiệm vắc-xin, với tải lượng vi khuẩn trải rộng từ dưới 10 đến trên 1.000 bản sao hệ gen mỗi microlit ([Iannucci và cộng sự 2026](https://doi.org/10.1186/s13073-026-01726-7)). Một bên là giải trình tự đích thế hệ mới, một bên là giải trình tự toàn hệ gen trực tiếp từ bệnh phẩm nhờ bước làm giàu. Cả hai được đối chiếu với giải trình tự toàn hệ gen từ chủng nuôi cấy.

| | Giải trình tự đích | Toàn hệ gen trực tiếp từ bệnh phẩm |
| --- | --- | --- |
| Tỷ lệ mẫu cho hồ sơ kháng thuốc diễn giải được | 96,6% | 75% |
| Ngưỡng phát hiện | khoảng 10 bản sao hệ gen | khoảng 100 bản sao hệ gen |
| Phân tích lây truyền | không | được ở 65% số mẫu |

**Khác biệt chính nằm ở lượng DNA cần có.** Giải trình tự đích chỉ khuếch đại vài chục vùng, nên chạy được ở mức tải lượng thấp hơn mười lần. Giải trình tự toàn hệ gen cần nhiều DNA hơn, nhưng đổi lại cho dữ liệu trên toàn bộ hệ gen, nghĩa là dùng được cho phân tích lây truyền và cho việc tìm các vị trí kháng thuốc chưa nằm trong bảng đích.

**Các lỗi gặp phải đáng chú ý hơn các con số.** Một ca kháng fluoroquinolone bị bỏ sót vì biến thể nằm dưới ngưỡng tần suất mà quy trình đặt ra. Một ca bị xếp sai về delamanid và một ca về clofazimine, nguyên nhân là quy tắc diễn giải chứ không phải dữ liệu. Nói cách khác, ở mức tải lượng đủ, phần hạn chế không còn nằm ở hóa học mà nằm ở ngưỡng và quy tắc đọc kết quả.

Nhóm tác giả đề xuất phối hợp hai cách theo tải lượng vi khuẩn, và nêu rõ giới hạn của chính nghiên cứu: nhóm mẫu này phần lớn là chủng còn nhạy cảm thuốc, nên khả năng phát hiện kháng thuốc chưa được thử thách đầy đủ, và cần nghiên cứu lớn hơn để khẳng định giá trị dự báo trên lâm sàng và trong dịch tễ.

## Trong thực tế

- **Chọn công nghệ theo câu hỏi.** Nếu câu hỏi là "dùng phác đồ nào cho người bệnh này, trong tuần này", giải trình tự có đích trả lời được. Nếu câu hỏi là "sáu ca này có phải một ổ dịch không", chỉ giải trình tự toàn bộ hệ gen trả lời được.
- **Bộ đích không thể phát hiện điều nó không bao phủ.** Một cơ chế kháng thuốc mới, hoặc kháng thuốc qua một gen không có trong bộ đích, sẽ cho kết quả còn nhạy cảm. Đây là giới hạn của thiết kế, không phải của lần chạy.
- **Kết quả không xác định nghĩa là phải làm tiếp, không phải bỏ qua.** Một biến thể mà danh mục không diễn giải được, hoặc một vị trí có quá ít đoạn đọc, cần dẫn đến xét nghiệm kiểu hình hoặc giải trình tự toàn bộ hệ gen, chứ không dẫn đến một phác đồ theo kinh nghiệm.
- **Trả kết quả theo từng thuốc, kèm mức độ bằng chứng.** Một phiếu kết quả ghi dự đoán còn nhạy với fluoroquinolone và không có dấu hiệu kháng bedaquiline có thể giữ được chỉ định phác đồ ngắn hoàn toàn đường uống, nếu chính sách chương trình cho phép. Cũng phiếu đó nhưng không ghi mức độ bằng chứng thì không thể dùng để ra quyết định an toàn.
- **Chi phí giảm theo quy mô.** Chi phí mỗi lần xét nghiệm, việc gộp mẫu theo lô và hạ tầng phòng xét nghiệm sẵn có quyết định hiệu quả kinh tế nhiều hơn bản thân nền tảng công nghệ.

## Ý chính

- Giải trình tự có đích đọc các vị trí được chọn, nhanh và chi phí thấp; giải trình tự toàn bộ hệ gen đọc toàn bộ và trả lời được những câu hỏi mà bộ đích không trả lời được.
- Độ chính xác gộp của giải trình tự có đích trên các thuốc là khoảng 94% độ nhạy và 98% độ đặc hiệu, nhưng dữ liệu với bedaquiline, pretomanid và linezolid còn ít.
- Quy trình của WHO năm 2025 đi theo thứ tự: xét nghiệm khuếch đại nhanh, rồi giải trình tự có đích, rồi giải trình tự toàn bộ hệ gen hoặc xét nghiệm kiểu hình khi kết quả không phù hợp và khi cần giám sát.
- Thiết kế bộ đích quyết định những gì xét nghiệm nhìn thấy được: bao phủ toàn bộ gen ở nơi đột biến rải rác, và vị trí gắn mồi tránh các vị trí đặc trưng cho dòng.
- Trên cùng 96 mẫu đờm, giải trình tự đích cho hồ sơ kháng thuốc diễn giải được ở 96,6 phần trăm số mẫu, còn giải trình tự toàn hệ gen trực tiếp đạt 75 phần trăm.
- Giải trình tự đích chạy được ở tải lượng vi khuẩn thấp hơn khoảng mười lần, nhưng không dùng được cho phân tích lây truyền.
- Các sai sót gặp phải đến từ ngưỡng tần suất biến thể và quy tắc diễn giải, không phải từ chất lượng dữ liệu.

## Tự kiểm tra

```quiz
[
 {"q": "Một bộ đích trả kết quả còn nhạy cảm với bedaquiline. Thực chất kết quả này cho biết điều gì?", "options": ["Chủng nhạy với bedaquiline ở mọi nồng độ điều trị", "Không có biến thể kháng ở các vị trí bộ đích phủ", "Lần chạy thất bại nên cần lấy mẫu và làm lại", "Không cần làm thêm xét nghiệm kiểu hình nữa"], "answer": 1, "explain": "Bộ đích chỉ trả lời về phần nó bao phủ. Kháng thuốc qua một gen không có trong bộ đích hoặc qua cơ chế chưa biết sẽ hiện ra là còn nhạy cảm. Đây là lý do kết quả với bedaquiline vẫn cần được khẳng định."},
 {"q": "Sáu ca lao trong một huyện nghi ngờ là một ổ dịch. Phương pháp nào trả lời được câu hỏi này?", "options": ["Giải trình tự có đích", "Giải trình tự toàn bộ hệ gen", "Xpert MTB/XDR cho cả sáu ca", "Kháng sinh đồ kiểu hình"], "answer": 1, "explain": "Xác định các chủng có liên quan với nhau hay không cần biến thể trên toàn hệ gen. Một bộ đích chỉ gồm các vị trí kháng thuốc không đủ thông tin để đo mức độ gần gũi di truyền."},
 {"q": "Vì sao bộ đích phải bao phủ toàn bộ gen pncA thay vì chỉ một điểm nóng?", "options": ["Gene pncA dài bất thường so với các gene kháng khác", "Đột biến kháng pyrazinamide nằm rải rác khắp gene", "Gene pncA có nhiều đoạn lặp nên khó chọn vị trí", "Vùng nóng của pncA thay đổi theo từng lineage"], "answer": 1, "explain": "Khác với rpoB, nơi đột biến tập trung trong một đoạn ngắn, đột biến của pncA xuất hiện khắp gen, nên nếu chỉ bao phủ điểm nóng sẽ bỏ sót phần lớn."},
 {"q": "Giải trình tự có đích nằm ở đâu trong quy trình của WHO năm 2025?", "options": ["Trước mọi xét nghiệm khác, kể cả xét nghiệm phân tử nhanh", "Sau xét nghiệm khuếch đại nhanh, trước giải trình tự toàn bộ", "Chỉ dùng trong giám sát dịch tễ, không dùng cho người bệnh", "Thay thế hoàn toàn xét nghiệm kiểu hình ở mọi trường hợp"], "answer": 1, "explain": "Quy trình được sắp theo bậc: xét nghiệm khuếch đại nhanh, rồi giải trình tự có đích để có hồ sơ kháng thuốc rộng, rồi giải trình tự toàn bộ hệ gen hoặc xét nghiệm kiểu hình để xử lý kết quả không phù hợp, để khẳng định và để giám sát."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Giải trình tự có đích (tNGS)", "back": "Giải trình tự một bộ các vị trí liên quan kháng thuốc đã được chọn và khuếch đại trước. Nhanh và dùng được trực tiếp trên bệnh phẩm, nhưng không thấy được những gì nằm ngoài bộ đích."},
 {"front": "Thiết kế bộ đích", "back": "Việc chọn các vị trí và mức độ bao phủ từng gen. Cần bao phủ toàn bộ gen ở nơi đột biến rải rác, như pncA và Rv0678."},
 {"front": "Mất khuếch đại do mồi", "back": "Phản ứng khuếch đại thất bại khi vị trí gắn mồi trùng với một biến thể đặc trưng cho dòng, tạo ra kết quả không đọc được cho một số thuốc và chỉ ở một số dòng."},
 {"front": "Xét nghiệm phản xạ", "back": "Chuyển một kết quả không phù hợp hoặc không xác định sang xét nghiệm kiểu hình hoặc giải trình tự toàn bộ hệ gen, thay vì coi đó là kết quả cuối cùng."},
 {"front": "Quy trình chẩn đoán WHO 2025", "back": "Xét nghiệm khuếch đại nhanh, rồi giải trình tự có đích để có kháng sinh đồ phân tử rộng, rồi giải trình tự toàn bộ hệ gen hoặc xét nghiệm kiểu hình khi kết quả không phù hợp và khi cần giám sát."}
]
```

## Đọc thêm

- Schwab TC và cộng sự. Targeted next-generation sequencing to diagnose drug-resistant tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2024. [PMID 38795712](https://pubmed.ncbi.nlm.nih.gov/38795712/) · [DOI](https://doi.org/10.1016/S1473-3099%2824%2900263-9)
- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093)
- Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567)
- Iannucci I và cộng sự. Towards culture-free sequencing of Mycobacterium tuberculosis: evaluating new targeted and whole-genome approaches for genotyping and drug resistance profiling. *Genome Med* 2026. [PMID 42482138](https://pubmed.ncbi.nlm.nih.gov/42482138/) · [DOI](https://doi.org/10.1186/s13073-026-01726-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13670635/)
