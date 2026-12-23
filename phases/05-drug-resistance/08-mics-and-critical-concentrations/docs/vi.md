# Nồng độ ức chế tối thiểu và nồng độ tới hạn

> Kháng thuốc là phép so sánh giữa hai con số, mà phiếu kết quả thường không ghi con số nào.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 05-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phòng xét nghiệm trả kết quả "kháng rifampicin", phòng khác trả "nồng độ ức chế tối thiểu (minimum inhibitory concentration) 0,5 µg/mL". Kết quả thứ hai cung cấp nhiều thông tin hơn, trong khi cả hai đến từ cùng một vi khuẩn.

Kháng thuốc không phải là một đặc tính mà vi khuẩn có hoặc không có. Đó là phép so sánh giữa lượng thuốc cần để ức chế vi khuẩn và lượng thuốc người bệnh có thể dùng an toàn. Bài này nói về những con số đứng sau phép so sánh đó.

## Khái niệm

### Nồng độ ức chế tối thiểu

**Nồng độ ức chế tối thiểu (MIC)** là nồng độ thuốc thấp nhất ngăn được sự phát triển nhìn thấy được trong điều kiện xác định. Đây là một phép đo liên tục, thường báo cáo theo dãy pha loãng gấp đôi: 0,125; 0,25; 0,5; 1; 2; 4 µg/mL.

Dãy pha loãng gấp đôi dẫn đến hai hệ quả. Không có giá trị MIC nào là 0,3 µg/mL; giá trị báo cáo là nồng độ được thử đầu tiên ngăn được sự phát triển. Và chênh lệch một bậc giữa hai lần xét nghiệm nằm trong dao động đo lường bình thường, nên một giá trị MIC đơn lẻ cần được đọc thận trọng.

### Ba ngưỡng thường bị nhầm lẫn

| Thuật ngữ | Dựa trên | Trả lời câu hỏi gì |
| --- | --- | --- |
| **Ngưỡng dịch tễ học (ECOFF)** | phân bố MIC của các chủng hoang dại | chủng này còn là hoang dại hay đã thay đổi? |
| **Nồng độ tới hạn (critical concentration)** | nồng độ dùng trong xét nghiệm chuẩn để phân định nhạy và kháng | xét nghiệm thường quy xếp chủng này vào nhóm nào? |
| **Ngưỡng phân định lâm sàng** | giá trị MIC mà trên đó điều trị ở liều thông thường nhiều khả năng thất bại | thuốc này có tác dụng trên người bệnh này không? |

Ba ngưỡng này có thể trùng nhau, và thường trùng, nhưng chúng trả lời những câu hỏi khác nhau. Một chủng chỉ nhỉnh hơn ECOFF là chủng đã thực sự thay đổi so với hoang dại, điều này có thể có hoặc không có ý nghĩa lâm sàng. **Kháng mức ranh giới** nghĩa đúng là như vậy: cao hơn hoang dại, nhưng thấp hơn hoặc quanh nồng độ tới hạn.

Với các thuốc mới, thường chỉ có ECOFF, vì chưa đủ số người bệnh được điều trị để xác định ngưỡng phân định lâm sàng.

```media
{"items": [{"kind": "image", "src": "media/pretomanid-mic-distribution.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13811102/", "title": "Phân bố MIC của pretomanid trên 335 chủng lâm sàng tại Trung Quốc", "note": "Phần lớn chủng nằm ở 0,06 và 0,125 mg/L. Mũi tên đỏ chỉ 0,25 mg/L, là bách phân vị thứ 99 theo nhóm tác giả. Một nhóm nhỏ ở mức từ 16 mg/L tách hẳn ra. Ngưỡng này từ một phòng xét nghiệm, chưa đủ điều kiện để gọi là ECOFF chính thức.", "credit": "Zheng H et al., Ann Clin Microbiol Antimicrob 2026;25:46, Figure 3. CC BY 4.0. Đã cắt, chỉ lấy phần A.", "w": 752, "h": 439}]}
```

### Vì sao báo cáo theo phân loại làm mất thông tin

Chữ "kháng" nén một phép đo liên tục thành một trong hai nhãn. Ba điều bị mất:

- **Cao hơn ngưỡng bao nhiêu.** MIC cao hơn một bậc pha loãng khác hẳn MIC cao hơn tám bậc.
- **Liệu liều cao hơn có tác dụng không.** Isoniazid liều cao với chủng đột biến vùng khởi động *inhA*, và moxifloxacin liều cao với các thay thế *gyrA* gây kháng mức thấp, đều phụ thuộc vào việc biết giá trị MIC.
- **Xu hướng trên cùng một người bệnh.** MIC tăng từ 0,25 lên 2 µg/mL trong vài tháng là một tín hiệu, dù cả hai giá trị đều được xếp là nhạy thuốc.

### Các phương pháp đo MIC hoạt động tốt đến đâu

Một phân tích gộp (meta-analysis) về độ chính xác chẩn đoán của phiến Sensititre MYCOTB, loại đo MIC cho nhiều thuốc cùng lúc, đã gộp 14 nghiên cứu với 1.728 chủng ([Daniel Raj 2026](https://doi.org/10.1128/jcm.00813-26)):

| Thuốc | Độ nhạy | Độ đặc hiệu |
| --- | --- | --- |
| Rifampicin | 0,976 (KTC 95% 0,94 đến 0,99) | 0,958 (KTC 95% 0,84 đến 0,98) |
| Isoniazid | 0,977 (KTC 95% 0,95 đến 0,99) | 0,957 (KTC 95% 0,83 đến 0,99) |

Amikacin, kanamycin và ofloxacin cho độ chính xác tốt với độ đặc hiệu trên 0,98. Ethambutol, streptomycin, ethionamide và rifabutin ở mức trung bình. **Cycloserine, moxifloxacin và acid para-aminosalicylic cho kết quả không ổn định** dù độ đặc hiệu rất cao, trên 0,97; sau phân tích độ nhạy, độ nhạy gộp là 0,801 với moxifloxacin và 0,76 với acid para-aminosalicylic, trong khi **cycloserine chỉ đạt 0,436** (KTC 95% 0,190 đến 0,725). Mức không đồng nhất vẫn tồn tại.

Cần đọc kỹ dòng cuối. Một xét nghiệm phát hiện chưa tới một nửa số chủng thực sự kháng thuốc thì không thể dựa vào để loại trừ kháng cycloserine.

### Vì sao thuốc mới chưa có xét nghiệm

Trong lịch sử, kháng sinh đồ thường được xây dựng nhiều năm sau khi thuốc đã đến tay người bệnh. Một bài báo đề xuất khung làm việc trong đó kháng sinh đồ được phát triển ngay trong quá trình phát triển thuốc, với việc lập hồ sơ kháng thuốc từ giai đoạn sớm và xác định ECOFF trước khi triển khai rộng, cùng với hợp tác có cấu trúc giữa nhà phát triển thuốc, nhà sản xuất xét nghiệm, cơ quan quản lý, nhà tài trợ và nhà hoạch định chính sách ([Saluzzo 2026](https://doi.org/10.1016/S1473-3099%2825%2900547-X)). Khoảng trống cần lấp chính là tình huống đã xảy ra với bedaquiline: kháng thuốc xuất hiện trong chương trình trước khi có bất kỳ xét nghiệm thường quy nào để phát hiện.

## Trong thực tế

Hai chủng đều được báo "kháng moxifloxacin" bằng phương pháp nồng độ tới hạn. Giải trình tự cho thấy một chủng mang *gyrA* A90V, chủng kia mang D94G. Đo MIC cho kết quả 1 µg/mL và 8 µg/mL.

Chủng thứ nhất vẫn có thể đáp ứng với moxifloxacin liều cao; chủng thứ hai thì không. Báo cáo theo phân loại làm hai chủng trông giống hệt nhau. Đây là lý do thực tiễn để báo cáo con số bên cạnh nhãn phân loại, và để đọc độ nhạy gộp 0,801 của moxifloxacin trên phiến MIC như một lý do thận trọng khi diễn giải kết quả nhạy thuốc từ phương pháp này.

## Ý chính

- MIC là phép đo liên tục trên dãy pha loãng gấp đôi; chênh lệch một bậc nằm trong dao động bình thường.
- ECOFF, nồng độ tới hạn và ngưỡng phân định lâm sàng trả lời những câu hỏi khác nhau và không nên dùng thay cho nhau.
- Kháng mức ranh giới nghĩa là cao hơn hoang dại nhưng gần nồng độ tới hạn, và đây là vùng mà kết quả kiểu hình và kiểu gen bất đồng nhiều nhất.
- Phiến Sensititre MYCOTB hoạt động tốt với rifampicin và isoniazid (độ nhạy khoảng 0,98) nhưng kém với cycloserine (độ nhạy gộp 0,436).
- Thuốc mới đến tay người bệnh trước khi có kháng sinh đồ; giải pháp được đề xuất là xây dựng xét nghiệm ngay trong quá trình phát triển thuốc.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao không có giá trị MIC nào được báo cáo là 0,3 µg/mL?", "options": ["Vì phòng xét nghiệm làm tròn số", "Vì MIC được đo trên dãy pha loãng gấp đôi, nên giá trị là một trong các nồng độ đã thử", "Vì 0,3 nằm dưới ngưỡng phát hiện", "Vì chỉ dùng số nguyên"], "answer": 1, "explain": "0,125; 0,25; 0,5; 1; 2; 4 và tiếp tục như vậy. Chênh lệch một bậc giữa các lần xét nghiệm là dao động bình thường."},
 {"q": "ECOFF cho biết điều gì?", "options": ["Điều trị có thất bại hay không", "Chủng đã thay đổi so với hoang dại hay chưa", "Liều an toàn cho người bệnh", "Nồng độ tới hạn (critical concentration) của xét nghiệm"], "answer": 1, "explain": "Ngưỡng này chỉ dựa trên phân bố MIC của chủng hoang dại. Ngưỡng phân định lâm sàng cần dữ liệu kết cục điều trị."},
 {"q": "Phiến Sensititre MYCOTB có độ nhạy gộp 0,436 với cycloserine. Điều này dẫn đến gì trong thực hành?", "options": ["Kháng cycloserine hiếm gặp", "Kết quả nhạy cycloserine trên phiến này không loại trừ được kháng thuốc", "Hoàn toàn không nên dùng phiến này", "Luôn luôn nên dùng cycloserine"], "answer": 1, "explain": "Chưa tới một nửa số chủng thực sự kháng thuốc được phát hiện. Độ đặc hiệu rất cao, nên kết quả kháng thuốc đáng tin; kết quả nhạy thuốc thì không."},
 {"q": "Hai chủng đều 'kháng moxifloxacin' nhưng MIC là 1 và 8 µg/mL. Vì sao khác biệt này quan trọng?", "options": ["Không quan trọng; cả hai đều kháng thuốc", "Chủng thứ nhất có thể đáp ứng với liều cao hơn, chủng thứ hai thì không", "Chủng thứ hai là lỗi xét nghiệm", "Chỉ chủng thứ nhất cần đổi phác đồ"], "answer": 1, "explain": "Đây chính là thông tin mà báo cáo theo phân loại làm mất, và là lý do cần ghi con số bên cạnh nhãn phân loại."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Nồng độ ức chế tối thiểu", "back": "Nồng độ thuốc thấp nhất ngăn được sự phát triển nhìn thấy được trong điều kiện xác định. Đo trên dãy pha loãng gấp đôi, nên chênh lệch một bậc nằm trong dao động bình thường."},
 {"front": "ECOFF", "back": "Ngưỡng dịch tễ học: giới hạn trên của phân bố MIC ở chủng hoang dại. Ngưỡng này cho biết chủng đã thay đổi so với hoang dại hay chưa, không cho biết điều trị có thất bại hay không."},
 {"front": "Nồng độ tới hạn", "back": "Nồng độ thuốc duy nhất dùng trong xét nghiệm kháng sinh đồ chuẩn để phân định chủng nhạy và chủng kháng."},
 {"front": "Ngưỡng phân định lâm sàng", "back": "Giá trị MIC mà trên đó điều trị ở liều thông thường nhiều khả năng thất bại. Cần dữ liệu kết cục điều trị, điều mà thuốc mới chưa có."},
 {"front": "Kháng mức ranh giới", "back": "Giá trị MIC cao hơn chủng hoang dại nhưng bằng hoặc gần nồng độ tới hạn. Đây là vùng mà kết quả kiểu hình và kiểu gen bất đồng nhiều nhất."}
]
```

## Đọc thêm

- D DR và cộng sự. MIC-based tuberculosis drug susceptibility testing using Sensititre MYCOTB: a diagnostic accuracy meta-analysis. *J Clin Microbiol* 2026. [PMID 42623427](https://pubmed.ncbi.nlm.nih.gov/42623427/) · [DOI](https://doi.org/10.1128/jcm.00813-26)
- Saluzzo F và cộng sự. Future-proofing tuberculosis therapy: framework for concurrent drug and resistance testing development. *Lancet Infect Dis* 2026. [PMID 42223242](https://pubmed.ncbi.nlm.nih.gov/42223242/) · [DOI](https://doi.org/10.1016/S1473-3099%2825%2900547-X)
