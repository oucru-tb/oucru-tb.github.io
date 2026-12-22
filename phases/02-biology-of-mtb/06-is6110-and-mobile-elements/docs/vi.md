# IS6110 và các yếu tố di động

> Một đoạn trình tự biết nhảy được ta biến thành cây thước, trước khi phát hiện nó cũng gây đột biến.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần học trước:** 02-04
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Trước khi có giải trình tự toàn bộ hệ gen, cả lĩnh vực dịch tễ học phân tử bệnh lao dựa trên một đoạn ADN biết nhảy quanh nhiễm sắc thể. Hiểu IS6110 sẽ hiểu được cả những gì các nghiên cứu cũ chứng minh được lẫn vì sao các cụm của chúng đôi khi gây hiểu lầm.

## Khái niệm

**IS6110** là một insertion sequence (trình tự chèn): một đoạn di động ngắn, khoảng 1.355 cặp base, mang một transposase cho phép nó tự cắt ra và dán vào chỗ khác trên nhiễm sắc thể. Nó chỉ có ở MTBC, vì vậy trở thành đích của phép lấy vân tay ADN đầu tiên được dùng rộng rãi.

Phần lớn chủng *M. tuberculosis* mang **8 đến 15 bản sao**, nhưng khoảng dao động từ không bản nào đến hơn 25. Hai chủng có bản sao ở vị trí khác nhau là hai chủng khác nhau; hai chủng có cùng mẫu hình thì nhiều khả năng có liên quan.

### Các phương pháp dựng trên nó

| Phương pháp | Đọc cái gì | Khả năng phân biệt |
| --- | --- | --- |
| IS6110 RFLP fingerprinting | Số lượng và vị trí bản sao, dưới dạng mẫu băng | Cao, nhưng kém với chủng dưới sáu bản sao |
| Spoligotyping | Có hay không 43 spacer ở locus DR giống CRISPR, nơi IS6110 hay chen vào | Thấp; tốt cho lineage, yếu cho lây truyền |
| MIRU-VNTR | Số lần lặp tại các locus xác định, không phải chính IS6110 | Trung bình; bộ 24 locus gần bằng RFLP |
| Giải trình tự toàn bộ hệ gen | Mọi vị trí biến đổi | Cao nhất; nay là chuẩn |

Việc chuẩn hóa IS6110 RFLP năm 1993 là bước ngoặt: lần đầu tiên phòng xét nghiệm ở các nước khác nhau so sánh được mẫu hình với nhau. Việc chuẩn hóa MIRU-VNTR 24 locus năm 2006 làm điều tương tự cho một phương pháp dựa trên PCR, và một bộ con 15 locus giữ được 96% khả năng phân biệt đó.

```order
{"prompt": "Sắp xếp các phương pháp định type theo khả năng phân biệt lây truyền gần đây tăng dần.", "items": ["Spoligotyping", "MIRU-VNTR, 12 locus", "MIRU-VNTR, 24 locus", "IS6110 RFLP", "Giải trình tự toàn bộ hệ gen"]}
```

### Không chỉ là dấu ấn thụ động

Dễ coi IS6110 như một cây thước trơ. Một bài tổng quan về vai trò của nó lập luận ngược lại: bằng cách chen vào trong hoặc gần các gene, nó tạo ra biến đổi kiểu gen dẫn tới biến đổi kiểu hình, và bản thân việc mang số bản sao vừa phải có thể là một lợi thế. Người ta đã tìm thấy các đoạn chèn ở vùng điều hòa, làm thay đổi mức biểu hiện của gene lân cận.

Vậy IS6110 vừa là tác nhân gây đột biến, vừa là cây thước ta dùng để đo.

## Trong thực tế

- **Các nghiên cứu cụm thời trước.** Một cụm được báo cáo từ thập niên 1990 dùng RFLP. Chủng ít bản sao dễ tạo cụm giả, nên mức lây truyền ở những bối cảnh đó có thể đã bị ước tính cao hơn thực tế.
- **Xpert và các test PCR khác** khuếch đại IS6110 hoặc một đích đặc hiệu MTBC khác. Chủng không có bản sao IS6110 nào sẽ bị bỏ sót nếu xét nghiệm chỉ dựa vào IS6110, đó là một lý do các xét nghiệm hiện đại dùng thêm đích khác.
- **Khi đọc bài báo cũ.** Hãy hỏi họ dùng phương pháp nào và các chủng có bao nhiêu bản sao, trước khi tin vào một khẳng định về lây truyền.

## Ý chính

- IS6110 là đoạn di động đặc hiệu MTBC, thường 8 đến 15 bản sao mỗi chủng.
- Nó là nền của RFLP fingerprinting, chuẩn hóa năm 1993, và gián tiếp của spoligotyping.
- MIRU-VNTR, chuẩn hóa ở 24 locus năm 2006, thay thế nó trước khi giải trình tự lên ngôi.
- IS6110 không trơ: các đoạn chèn của nó làm thay đổi biểu hiện gene và có thể góp phần vào thích nghi.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao IS6110 RFLP không đáng tin với chủng ít bản sao?", "a": "Khi có dưới khoảng sáu băng, các chủng không liên quan vẫn có thể trùng mẫu hình do ngẫu nhiên, nên các cụm sẽ phóng đại mức lây truyền."},
 {"q": "Vì sao giải trình tự toàn bộ hệ gen thay thế tất cả những phương pháp này?", "a": "Nó đọc mọi vị trí biến đổi cùng lúc, cho khoảng cách tính bằng SNP thay vì so khớp mẫu hình, đồng thời trả về cả lineage và kháng thuốc trong cùng một lần chạy."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| IS6110 | Một gene | Một insertion sequence di động khoảng 1.355 bp, chỉ có ở MTBC |
| RFLP | Lấy vân tay | Restriction fragment length polymorphism, đọc dưới dạng mẫu băng |
| Spoligotype | Tên chủng | Mẫu hình có và không có các spacer ở locus DR |

## Đọc thêm

- van Embden JD và cộng sự. Strain identification of Mycobacterium tuberculosis by DNA fingerprinting: recommendations for a standardized methodology. *J Clin Microbiol* 1993. [PMID 8381814](https://pubmed.ncbi.nlm.nih.gov/8381814/) · [DOI](https://doi.org/10.1128/jcm.31.2.406-409.1993)
- Supply P và cộng sự. Proposal for standardization of optimized mycobacterial interspersed repetitive unit-variable-number tandem repeat typing of Mycobacterium tuberculosis. *J Clin Microbiol* 2006. [PMID 17005759](https://pubmed.ncbi.nlm.nih.gov/17005759/) · [DOI](https://doi.org/10.1128/JCM.01392-06)
- McEvoy CRE và cộng sự. The role of IS6110 in the evolution of Mycobacterium tuberculosis. *Tuberculosis (Edinb)* 2007. [PMID 17627889](https://pubmed.ncbi.nlm.nih.gov/17627889/) · [DOI](https://doi.org/10.1016/j.tube.2007.05.010)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Couvin D và cộng sự. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12065434/)
