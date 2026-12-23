# IS6110 và các yếu tố di động

> Một trình tự có khả năng di chuyển được dùng làm thước đo, trước khi người ta phát hiện chính nó cũng gây đột biến.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 02-04
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Trước khi có giải trình tự toàn bộ hệ gen, toàn bộ dịch tễ học phân tử bệnh lao dựa trên một đoạn ADN có khả năng di chuyển trên nhiễm sắc thể. Hiểu IS6110 sẽ hiểu được cả những gì các nghiên cứu cũ chứng minh được lẫn vì sao các cụm của chúng đôi khi gây hiểu lầm.

## Khái niệm

**IS6110** là một trình tự chèn (insertion sequence): một đoạn di động ngắn, khoảng 1.355 cặp base, mang gen transposase cho phép trình tự này tự cắt ra và chèn vào một vị trí khác trên nhiễm sắc thể. Trình tự này chỉ có ở phức hợp MTBC, nên đã trở thành đích của kỹ thuật lấy vân tay ADN đầu tiên được sử dụng rộng rãi.

Phần lớn chủng *M. tuberculosis* mang **8 đến 15 bản sao**, nhưng khoảng dao động từ không bản nào đến hơn 25. Hai chủng có bản sao nằm ở các vị trí khác nhau là hai chủng khác nhau. Hai chủng có cùng mẫu hình thì nhiều khả năng có liên quan với nhau.

### Các phương pháp dựng trên nó

| Phương pháp | Đọc cái gì | Khả năng phân biệt |
| --- | --- | --- |
| IS6110 RFLP fingerprinting | Số lượng và vị trí bản sao, dưới dạng mẫu băng | Cao, nhưng kém với chủng dưới sáu bản sao |
| Spoligotyping | Có hay không 43 spacer ở locus DR giống CRISPR, nơi IS6110 hay chen vào | Thấp; phù hợp để xác định dòng, yếu khi truy vết lây truyền |
| MIRU-VNTR | Số lần lặp tại các locus xác định, không phải chính IS6110 | Trung bình; bộ 24 locus gần bằng RFLP |
| Giải trình tự toàn bộ hệ gen | Mọi vị trí biến đổi | Cao nhất; nay là chuẩn |

Việc chuẩn hóa IS6110 RFLP năm 1993 là bước ngoặt: lần đầu tiên phòng xét nghiệm ở các nước khác nhau so sánh được mẫu hình với nhau. Việc chuẩn hóa MIRU-VNTR 24 locus năm 2006 làm điều tương tự cho một phương pháp dựa trên PCR, và một bộ con 15 locus giữ được 96% khả năng phân biệt đó.

```media
{"items": [{"kind": "image", "src": "media/typing-methods.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12065434/", "title": "Nguyên lý của ba phương pháp định kiểu gen: IS6110 RFLP (A), spoligotyping (B) và MIRU-VNTR (C)", "note": "Phương pháp A đọc số lượng và vị trí bản sao IS6110 qua mẫu băng. Phương pháp B đọc sự có mặt hay vắng mặt của 43 spacer. Phương pháp C đếm số lần lặp tại từng locus.", "credit": "Couvin D et al., FEMS Microbiol Rev 2025;49:fuaf017, Figure 2. CC BY 4.0.", "w": 764, "h": 539}]}
```

```order
{"prompt": "Sắp xếp các phương pháp định type theo khả năng phân biệt lây truyền gần đây tăng dần.", "items": ["Spoligotyping", "MIRU-VNTR, 12 locus", "MIRU-VNTR, 24 locus", "IS6110 RFLP", "Giải trình tự toàn bộ hệ gen"]}
```

### Không chỉ là dấu ấn thụ động

Dễ coi IS6110 như một cây thước trơ. Một bài tổng quan về vai trò của nó lập luận ngược lại: bằng cách chen vào trong hoặc gần các gen, nó tạo ra biến đổi kiểu gen dẫn tới biến đổi kiểu hình, và bản thân việc mang số bản sao vừa phải có thể là một lợi thế. Người ta đã tìm thấy các đoạn chèn ở vùng điều hòa, làm thay đổi mức biểu hiện của gen lân cận.

Như vậy IS6110 vừa là tác nhân gây đột biến, vừa là thước đo được dùng để theo dõi chính các đột biến đó.

### Giới hạn của kỹ thuật định type bằng IS6110

Một bài tổng quan năm 2025 về các phương pháp định type phân tử nêu rõ giới hạn của kỹ thuật này, và giới hạn đó đặc biệt quan trọng đối với khu vực Đông Nam Á.

Kỹ thuật IS6110-RFLP có khả năng phân biệt cao khi chủng vi khuẩn mang nhiều bản sao, vì cả số bản sao lẫn vị trí trên nhiễm sắc thể đều thay đổi. Ngược lại, kỹ thuật này **có khả năng phân biệt thấp khi chủng chỉ mang từ năm bản sao trở xuống**, mà các chủng ít bản sao như vậy chiếm **từ 47% đến 72% số trực khuẩn đang lưu hành ở một số vùng tại châu Á**. Trong bối cảnh đó, phương pháp có thể xếp các chủng không liên quan vào cùng một kiểu hình, dẫn đến kết luận sai về một ổ dịch không có thật.

Hai điểm thực hành khác. Kỹ thuật IS6110-RFLP đòi hỏi lượng ADN lớn từ chủng nuôi cấy thuần, quy trình nhiều công đoạn và độ lặp lại giữa các phòng xét nghiệm kém. Đây là lý do các phương pháp dựa trên PCR, rồi sau đó là giải trình tự toàn bộ hệ gen, đã thay thế chứ không chỉ bổ sung cho kỹ thuật này. Ngoài ra, kỹ thuật spoligotyping nhắm vào các spacer CRISPR trong locus direct repeat, tức là một loại chỉ dấu khác hẳn, gồm các đoạn lặp 36 cặp base xen kẽ các spacer dài từ 35 đến 41 cặp base.

Bài tổng quan cũng cho thấy quy mô dữ liệu tham chiếu hiện có: hệ cơ sở dữ liệu SITVIT lưu thông tin của hơn 128.000 chủng MTBC từ 160 quốc gia.

*Nguồn: Couvin D và cộng sự. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, software and analytical tools. 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/)*

## Trong thực tế

- **Các nghiên cứu về cụm lây truyền trước đây.** Các cụm được báo cáo trong thập niên 1990 đều dựa trên kỹ thuật RFLP. Chủng mang ít bản sao dễ tạo cụm giả, nên mức độ lây truyền tại những bối cảnh đó có thể đã bị ước tính cao hơn thực tế.
- **Xpert và các xét nghiệm PCR khác** khuếch đại IS6110 hoặc một đích đặc hiệu MTBC khác. Chủng không có bản sao IS6110 nào sẽ bị bỏ sót nếu xét nghiệm chỉ dựa vào IS6110, đó là một lý do các xét nghiệm hiện đại dùng thêm đích khác.
- **Khi đọc các bài báo cũ.** Cần xác định nghiên cứu đã dùng phương pháp nào và các chủng mang bao nhiêu bản sao, trước khi chấp nhận một kết luận về lây truyền.

## Ý chính

- IS6110 là đoạn di động đặc hiệu MTBC, thường 8 đến 15 bản sao mỗi chủng.
- Nó là nền của RFLP fingerprinting, chuẩn hóa năm 1993, và gián tiếp của spoligotyping.
- MIRU-VNTR, chuẩn hóa ở 24 locus năm 2006, thay thế nó trước khi giải trình tự lên ngôi.
- IS6110 không trơ: các đoạn chèn của nó làm thay đổi biểu hiện gen và có thể góp phần vào thích nghi.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao IS6110 RFLP không đáng tin với chủng ít bản sao?", "a": "Khi có dưới khoảng sáu băng, các chủng không liên quan vẫn có thể trùng mẫu hình do ngẫu nhiên, nên các cụm sẽ phóng đại mức lây truyền."},
 {"q": "Vì sao giải trình tự toàn bộ hệ gen thay thế tất cả những phương pháp này?", "a": "Phương pháp này đọc mọi vị trí biến đổi cùng lúc, cho khoảng cách tính bằng SNP thay vì so khớp mẫu hình, đồng thời trả về cả lineage và kháng thuốc trong cùng một lần chạy."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| IS6110 | Một gen | Một insertion sequence di động khoảng 1.355 bp, chỉ có ở MTBC |
| RFLP | Lấy vân tay | Restriction fragment length polymorphism, đọc dưới dạng mẫu băng |
| Spoligotype | Tên chủng | Mẫu hình có và không có các spacer ở locus DR |

## Đọc thêm

- van Embden JD và cộng sự. Strain identification of Mycobacterium tuberculosis by DNA fingerprinting: recommendations for a standardized methodology. *J Clin Microbiol* 1993. [PMID 8381814](https://pubmed.ncbi.nlm.nih.gov/8381814/) · [DOI](https://doi.org/10.1128/jcm.31.2.406-409.1993)
- Supply P và cộng sự. Proposal for standardization of optimized mycobacterial interspersed repetitive unit-variable-number tandem repeat typing of Mycobacterium tuberculosis. *J Clin Microbiol* 2006. [PMID 17005759](https://pubmed.ncbi.nlm.nih.gov/17005759/) · [DOI](https://doi.org/10.1128/JCM.01392-06)
- McEvoy CRE và cộng sự. The role of IS6110 in the evolution of Mycobacterium tuberculosis. *Tuberculosis (Edinb)* 2007. [PMID 17627889](https://pubmed.ncbi.nlm.nih.gov/17627889/) · [DOI](https://doi.org/10.1016/j.tube.2007.05.010)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Couvin D và cộng sự. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12065434/)
