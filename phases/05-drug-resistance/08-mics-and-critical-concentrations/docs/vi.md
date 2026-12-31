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

### Hai ví dụ cho thấy ngưỡng quyết định kết quả

**Bedaquiline.** Trong 1.961 chủng của bộ dữ liệu CRyPTIC, trung vị nồng độ ức chế tối thiểu là 0,06 mg/L ở chủng không có protein bị cắt cụt và 0,25 mg/L ở chủng có MmpR5 bị cắt cụt. Ngưỡng dịch tễ học cũng là 0,25 mg/L. Vì vậy 34% số chủng có MmpR5 bị cắt cụt được xếp là nhạy, dù nồng độ ức chế đã tăng ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)).

**Ethambutol.** Một nghiên cứu tại Trung Quốc đo 159 chủng lao đa kháng bằng phiến Sensititre. Trong 50 chủng có giá trị 4 µg/mL, 47 chủng mang đột biến ở các gen liên quan. Nếu lấy ngưỡng 4 µg/mL, các chủng này được xếp là nhạy; nếu lấy ngưỡng 2 µg/mL, chúng được xếp là kháng và kết quả khớp với kiểu gen hơn ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)).

Cả hai ví dụ dẫn đến cùng một cách đọc: khi giá trị đo nằm tại ngưỡng hoặc cách ngưỡng một bậc, cần ghi kèm giá trị đo và tên đột biến.

### Nồng độ ức chế tối thiểu chỉ là một nửa của phép so sánh

Nửa còn lại là nồng độ thuốc trong cơ thể người bệnh. Với cùng một liều isoniazid, diện tích dưới đường cong ở người acetyl hóa nhanh chỉ bằng khoảng một nửa ở người acetyl hóa chậm (19,5 so với 40,4 µg·giờ/mL) ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)). Như vậy, một giá trị nồng độ ức chế tối thiểu ở mức ranh giới có ý nghĩa khác nhau giữa hai người bệnh. Bài 05-02 trình bày về gen NAT2 và bài 13-10 trình bày về đo nồng độ thuốc.

### Ngưỡng dịch tễ học có thể khác nhau giữa các nơi

Ngưỡng dịch tễ học được tính từ phân bố nồng độ ức chế tối thiểu của các chủng hoang dại, nên bản thân nó phụ thuộc vào bộ chủng đã được đo. Một nhóm nghiên cứu tại Chennai đo bảy thuốc hàng hai trên các chủng hoang dại và các chủng kháng thuốc hàng một bằng phương pháp pha loãng trong môi trường lỏng, rồi so ngưỡng quan sát được với ngưỡng mà WHO khuyến cáo ([Dusthackeer và cộng sự 2026](https://doi.org/10.3389/fmicb.2026.1739149)).

Năm thuốc cho kết quả lệch. Bedaquiline lệch cao hơn một bậc pha loãng và clofazimine cao hơn hai bậc; delamanid và levofloxacin thấp hơn một bậc; moxifloxacin lệch không đáng kể. Linezolid và pretomanid trùng với khuyến cáo của WHO.

Bước kiểm chứng của nghiên cứu đáng chú ý. Nhóm tác giả giải trình tự toàn bộ hệ gen 28 chủng hoang dại có nồng độ ức chế tối thiểu nằm trên ngưỡng của WHO nhưng dưới ngưỡng họ quan sát được, rồi đối chiếu với danh mục đột biến của WHO. Không chủng nào mang đột biến kháng thuốc đã biết. Như vậy, nếu áp dụng ngưỡng của WHO cho bộ chủng này thì 28 chủng hoang dại sẽ bị xếp nhầm là kháng thuốc.

## Trong thực tế

Hai chủng đều được báo "kháng moxifloxacin" bằng phương pháp nồng độ tới hạn. Giải trình tự cho thấy một chủng mang *gyrA* A90V, chủng kia mang D94G. Đo MIC cho kết quả 1 µg/mL và 8 µg/mL.

Chủng thứ nhất vẫn có thể đáp ứng với moxifloxacin liều cao; chủng thứ hai thì không. Báo cáo theo phân loại làm hai chủng trông giống hệt nhau. Đây là lý do thực tiễn để báo cáo con số bên cạnh nhãn phân loại, và để đọc độ nhạy gộp 0,801 của moxifloxacin trên phiến MIC như một lý do thận trọng khi diễn giải kết quả nhạy thuốc từ phương pháp này.

## Ý chính

- MIC là phép đo liên tục trên dãy pha loãng gấp đôi; chênh lệch một bậc nằm trong dao động bình thường.
- ECOFF, nồng độ tới hạn và ngưỡng phân định lâm sàng trả lời những câu hỏi khác nhau và không nên dùng thay cho nhau.
- Kháng mức ranh giới nghĩa là cao hơn hoang dại nhưng gần nồng độ tới hạn, và đây là vùng mà kết quả kiểu hình và kiểu gen bất đồng nhiều nhất.
- Phiến Sensititre MYCOTB hoạt động tốt với rifampicin và isoniazid (độ nhạy khoảng 0,98) nhưng kém với cycloserine (độ nhạy gộp 0,436).
- Thuốc mới đến tay người bệnh trước khi có kháng sinh đồ; giải pháp được đề xuất là xây dựng xét nghiệm ngay trong quá trình phát triển thuốc.
- Khi giá trị đo nằm tại ngưỡng, đổi ngưỡng một bậc có thể đổi cả kết luận; bedaquiline và ethambutol là hai ví dụ.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao không có giá trị MIC nào được báo cáo là 0,3 µg/mL?", "options": ["Phòng xét nghiệm luôn làm tròn kết quả tới số nguyên gần nhất", "MIC đo trên dãy pha loãng gấp đôi, không có nồng độ 0,3", "Giá trị 0,3 nằm dưới ngưỡng phát hiện của mọi xét nghiệm", "Nồng độ 0,3 quá thấp để ức chế bất kỳ chủng vi khuẩn nào"], "answer": 1, "explain": "0,125; 0,25; 0,5; 1; 2; 4 và tiếp tục như vậy. Chênh lệch một bậc giữa các lần xét nghiệm là dao động bình thường."},
 {"q": "ECOFF cho biết điều gì?", "options": ["Người bệnh sẽ khỏi hay thất bại điều trị", "Chủng đã khác chủng hoang dại hay chưa", "Liều thuốc an toàn cho người bệnh", "Nồng độ thuốc đạt được trong máu"], "answer": 1, "explain": "Ngưỡng này chỉ dựa trên phân bố MIC của chủng hoang dại. Ngưỡng phân định lâm sàng cần dữ liệu kết cục điều trị."},
 {"q": "Phiến Sensititre MYCOTB có độ nhạy gộp 0,436 với cycloserine. Điều này dẫn đến gì trong thực hành?", "options": ["Kháng cycloserine hiếm gặp, nên không cần xét nghiệm", "Kết quả nhạy trên phiến này không loại trừ được kháng", "Không nên dùng phiến này cho bất kỳ thuốc nào", "Kết quả kháng trên phiến này thường là dương tính giả"], "answer": 1, "explain": "Chưa tới một nửa số chủng thực sự kháng thuốc được phát hiện. Độ đặc hiệu rất cao, nên kết quả kháng thuốc đáng tin; kết quả nhạy thuốc thì không."},
 {"q": "Hai chủng đều 'kháng moxifloxacin' nhưng MIC là 1 và 8 µg/mL. Vì sao khác biệt này quan trọng?", "options": ["Không có ý nghĩa gì, vì cả hai đều được báo cáo là kháng", "Liều cao hơn có thể có tác dụng với chủng 1 µg/mL", "Chủng 8 µg/mL chắc chắn là kết quả của lỗi xét nghiệm", "Chỉ người mang chủng 1 µg/mL mới cần đổi phác đồ"], "answer": 1, "explain": "Đây chính là thông tin mà báo cáo theo phân loại làm mất, và là lý do cần ghi con số bên cạnh nhãn phân loại."}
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
- Roberts LW và cộng sự. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3)
- Li MC và cộng sự. The implications of mutations in multiple genes associated with ethambutol resistance among multidrug-resistant tuberculosis isolates from China. *BMC Microbiol* 2025. [PMID 40025456](https://pubmed.ncbi.nlm.nih.gov/40025456/) · [DOI](https://doi.org/10.1186/s12866-025-03821-y)
- Miyahara R và cộng sự. Implementation pathway of NAT2 genotype-guided isoniazid dosing in tuberculosis. *Br J Clin Pharmacol* 2026. [PMID 43069663](https://pubmed.ncbi.nlm.nih.gov/43069663/) · [DOI](https://doi.org/10.1002/bcp.70931)
- Dusthackeer A và cộng sự. Wild-type MIC distribution and evaluation of epidemiological cut-offs of second-line TB-drugs. *Front Microbiol* 2026. [PMID 41889647](https://pubmed.ncbi.nlm.nih.gov/41889647/) · [DOI](https://doi.org/10.3389/fmicb.2026.1739149) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13013479/)
