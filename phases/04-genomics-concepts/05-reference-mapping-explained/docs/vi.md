# Giải thích việc gióng vào bộ gen tham chiếu

> Mọi chủng trên thế giới đều được so với một chủng phòng thí nghiệm từ năm 1905. Điều đó có hệ quả.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-03
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Giải trình tự tạo ra hàng triệu mảnh ngắn theo thứ tự ngẫu nhiên, từ một bộ gen đã bị phá vỡ. Muốn dựng lại một câu trả lời dùng được thì phải quyết định, với từng mảnh, nó đến từ chỗ nào trong bộ gen.

Có hai cách: so từng read với một bộ gen đã biết (**mapping**, gióng), hoặc ghép các read lại từ đầu (**assembly**, lắp ráp). Với *M. tuberculosis*, gần như mọi công việc lâm sàng đều dùng mapping, và lý do rất đáng hiểu, vì đó cũng chính là lý do mapping thất bại.

## Khái niệm

### Mapping thật sự làm gì

Bộ gen tham chiếu H37Rv dài 4.411.532 base đã biết trình tự. Mapping lấy từng read và tìm chỗ trong trình tự đó mà nó khớp nhất, cho phép vài điểm lệch và khoảng trống nhỏ.

Mỗi lần gióng đi kèm một điểm **chất lượng gióng (mapping quality)**, trả lời một câu hỏi khác với chất lượng khớp. Chất lượng khớp hỏi "read này khớp ở đây tốt đến đâu?". Chất lượng gióng hỏi "tôi chắc đến đâu rằng *chỗ này* mới là chỗ đúng, chứ không phải chỗ khác?".

Một read khớp hoàn hảo ở ba chỗ khác nhau có chất lượng khớp xuất sắc và chất lượng gióng rất tệ. Phân biệt này làm phần lớn công việc trong phân tích *M. tuberculosis*, vì các vùng lặp.

```media
{"items": [{"kind": "image", "src": "media/mapping-signatures.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9545713/", "title": "Đoạn đọc gióng lên bộ gen tham chiếu và dấu hiệu của từng loại biến thể", "note": "Đường xanh là bộ gen tham chiếu, đường cam là bộ gen của mẫu, mũi tên là các cặp đoạn đọc. Khi mẫu có mất đoạn, đảo đoạn hoặc nhân đôi, khoảng cách hoặc hướng của cặp đoạn đọc sẽ thay đổi. Hình được vẽ cho bộ gen người, nhưng nguyên tắc giống nhau.", "credit": "Zverinova S and Guryev V, Hum Mutat 2022;43:976-985, Figure 2. CC BY 4.0.", "w": 667, "h": 860}]}
```

### Vì sao dùng mapping mà không dùng assembly

| | **Gióng (mapping)** | **Lắp ráp từ đầu (De novo assembly)** |
| --- | --- | --- |
| Cần bộ gen tham chiếu | có | không |
| Tìm được trình tự mới | không | có |
| Xử lý vùng lặp | kém với short read | kém với short read, tốt với long read |
| Tọa độ | so sánh trực tiếp được giữa các mẫu | phải thêm bước mới so sánh được |
| Chuẩn cho lao lâm sàng | có | không |

Ưu thế quyết định nằm ở dòng cuối. Vì mọi chủng đều được gióng vào cùng một bộ gen tham chiếu, vị trí 761.155 mang cùng một ý nghĩa ở mọi mẫu, và đó là điều làm cho một danh mục đột biến dùng chung và việc so khoảng cách SNP (SNP distance) trở nên khả thi.

### Bộ gen tham chiếu không phải một cái thước trung lập

H37Rv là chủng phòng thí nghiệm thuộc lineage 4, phân lập năm 1905 và được giải trình tự năm 1998. Mọi chủng trên thế giới đều được so với nó.

Điều này tạo ra **thiên lệch tham chiếu (reference bias)**: read mang biến thể khớp với bộ gen tham chiếu kém hơn read mang allele tham chiếu, nên tại một vị trí biến thể, read mang biến thể dễ bị loại hơn một chút. Hiệu ứng này nhỏ với thay thế đơn base và đáng kể với thêm/mất base.

Đó cũng là lý do chủng lineage 4 gióng tốt hơn một chút so với lineage 1 hay lineage 5 và 6, vốn xa H37Rv hơn. Marin và cộng sự đã ghi nhận việc xa bộ gen tham chiếu làm giảm độ nhạy như thế nào.

```order
{"prompt": "Sắp xếp quy trình mapping theo đúng thứ tự", "items": ["Lập chỉ mục cho bộ gen tham chiếu", "Gióng từng read vào vị trí khớp nhất", "Gán chất lượng gióng cho mỗi lần gióng", "Sắp xếp các lần gióng theo vị trí trên bộ gen", "Đánh dấu read trùng lặp", "Tạo cột base tại mỗi vị trí (pile-up)"]}
```

### Chất lượng gióng là núm vặn chính

Marin và cộng sự đã thử trực tiếp. Nâng ngưỡng chất lượng gióng là thay đổi đánh đổi độ nhạy lấy độ chính xác tốt nhất:

- **Chất lượng gióng ≥ 40, không che thêm vùng nào:** độ nhạy 85,8%, độ chính xác 99,1%.
- **Chất lượng gióng ≥ 40, kèm che các vùng lặp:** độ nhạy 70,2%, độ chính xác 99,6%.

Nói cách khác, việc che vùng mua được một chút độ chính xác với cái giá là mất nhiều độ nhạy. Đó là lựa chọn có thể bảo vệ được cho phân tích lây truyền, nơi một SNP giả làm vỡ cả một cụm, nhưng là lựa chọn đáng ngờ cho kháng thuốc, nơi bỏ sót một đột biến nghĩa là bỏ sót một ca kháng thuốc.

### Pile-up: thứ mà trình gọi biến thể nhìn thấy

Sau khi gióng, dữ liệu được tổ chức lại từ "một danh sách read" thành "một cột base tại mỗi vị trí trên bộ gen". Cột đó là pile-up, và nó là tất cả những gì trình gọi biến thể làm việc với. Tại vị trí 761.155 nó có thể trông như sau:

```
Tham chiếu: C
Các read:   C C C C T C C C C C C C C C T ...
```

Toàn bộ bài 04-06 bàn về việc nên kết luận gì từ một cột như vậy.

### Khi bản tham chiếu thuộc dòng khác với chủng của bạn

Phần trên nói rằng thiên lệch tham chiếu tồn tại. Một nghiên cứu gần đây đo trực tiếp mức ảnh hưởng của nó ở dòng 2, tức dòng Beijing, là dòng phổ biến ở Đông Á và Việt Nam ([Chen và cộng sự 2026](https://doi.org/10.1099/mgen.0.001688)).

Nhóm tác giả lắp ráp hoàn chỉnh bộ gen của một chủng Beijing lâm sàng còn nhạy cảm thuốc. So với H37Rv, chủng này khác ở **2.277 vị trí thay thế base, 373 biến thể thêm hoặc mất base và 219 biến thể cấu trúc**, tập trung ở họ gen PE/PPE và ở các con đường chuyển hóa. Một đoạn mất dài 9,2 kilobase có mặt ở khoảng 90 phần trăm số bộ gen hoàn chỉnh của dòng 2 đang công bố công khai, nghĩa là đây là đặc điểm của cả dòng chứ không phải của riêng một chủng.

Sau đó, nhóm tác giả lấy 3.359 chủng dòng 2 và chạy **cùng một quy trình phân tích hai lần**, một lần gióng vào H37Rv và một lần gióng vào chủng Beijing vừa lắp ráp. Khác biệt như sau:

| | Gióng vào H37Rv | Gióng vào chủng Beijing |
| --- | --- | --- |
| Tỷ lệ đoạn đọc gióng được (trung vị) | 98,72% | 99,52% |
| Độ bao phủ bộ gen (trung vị) | 98,50% | 99,73% |
| Số cụm lây truyền ở ngưỡng 5 SNP | 285 | 273 |
| Tỷ lệ chủng nằm trong cụm ở ngưỡng 50 SNP | 56,4% | 53,1% |

**Hướng của khác biệt mới là điều đáng chú ý.** Dùng bản tham chiếu thuộc dòng khác làm xuất hiện thêm các vị trí khác biệt giả ở những vùng đặc trưng của dòng 2, nhưng những vị trí giả đó dùng chung cho nhiều chủng dòng 2, nên chúng không đẩy các chủng ra xa nhau mà làm nhiều cặp chủng trông giống nhau hơn mức thật. Hệ quả là **số cụm lây truyền bị ước tính cao hơn thực tế**, và khoảng cách giữa hai cách làm rộng dần khi nới ngưỡng.

Giới hạn của nghiên cứu, do chính nhóm tác giả nêu: chỉ dùng một chủng dòng 2 làm bản tham chiếu, nên một số khác biệt có thể là của phân dòng chứ không phải của cả dòng 2, và các vùng đặc trưng tìm được chưa được kiểm chứng về chức năng. Kết luận thực hành vì vậy có giới hạn rõ: với dự đoán kháng thuốc, H37Rv vẫn phù hợp vì các gen liên quan nằm trong phần lõi được bảo tồn; với phân tích lây truyền ở nơi dòng 2 chiếm ưu thế, lựa chọn bản tham chiếu là một quyết định có ảnh hưởng và cần được ghi lại.

## Trong thực tế

- **Luôn hỏi bộ gen tham chiếu nào và phiên bản nào.** H37Rv có nhiều mã truy cập với khác biệt nhỏ về chú giải. Báo cáo không nêu tên bộ gen tham chiếu thì không lặp lại được.
- **Ghi lại ngưỡng chất lượng gióng.** Đây là tham số làm thay đổi kết quả nhiều nhất, mà hầu như không bao giờ được ghi trong báo cáo lâm sàng.
- **Hãy lường trước độ nhạy thấp hơn với các lineage xa.** Một chủng lineage 5 hay 6 sẽ gióng kém hơn chủng lineage 4 một chút, không phải lỗi của mẫu.
- **Đừng lắp ráp cho mục đích lâm sàng thường quy.** Assembly là công cụ đúng cho một bộ gen tham chiếu mới hoặc một câu hỏi cấu trúc bất thường, không phải cho báo cáo kháng thuốc.
- **Giữ cả file đã gióng, không chỉ giữ danh sách biến thể.** Khi một kết quả bị chất vấn, pile-up trả lời được câu hỏi, còn danh sách biến thể thì không.

```reveal
{"prompt": "Hai phòng xét nghiệm giải trình tự cùng một chủng và báo số SNP chênh nhau 30. Cả hai đều dùng H37Rv. Nguyên nhân khả dĩ nhất là gì, giả sử cả hai lần chạy đều đạt kiểm soát chất lượng?", "answer": "Khác nhau về vùng che và ngưỡng chất lượng gióng. Che vùng lặp làm độ nhạy giảm từ khoảng 86% xuống khoảng 70% trong dữ liệu chuẩn, trên cả bộ gen thì dễ dàng lên tới vài chục vị trí. Hãy so danh sách vùng che và ngưỡng chất lượng gióng của hai pipeline trước khi nghi ngờ phòng xét nghiệm làm sai."}
```

## Ý chính

- Mapping đặt từng read lên một bộ gen tham chiếu đã biết; assembly dựng lại bộ gen mà không cần nó. Công việc lao lâm sàng dùng mapping, vì tọa độ dùng chung làm cho danh mục dùng chung trở nên khả thi.
- Chất lượng gióng trả lời "đây có phải chỗ đúng không?", một câu hỏi khác với "read này khớp ở đây tốt không?".
- H37Rv là chủng lineage 4 từ năm 1905, và việc so mọi thứ với nó tạo ra thiên lệch tham chiếu, mạnh nhất với indel và với các lineage xa.
- Nâng ngưỡng chất lượng gióng lên 40 cho độ nhạy khoảng 85,8% ở độ chính xác 99,1%; che thêm vùng lặp cho độ nhạy 70,2% ở độ chính xác 99,6%.
- Bộ gen tham chiếu, ngưỡng chất lượng gióng và các vùng bị che nên được nêu cùng mọi kết quả.
- Một chủng dòng 2 Beijing khác H37Rv ở 2.277 vị trí thay thế base, 373 biến thể thêm hoặc mất base và 219 biến thể cấu trúc.
- Chạy cùng quy trình trên 3.359 chủng dòng 2, gióng vào H37Rv cho 285 cụm lây truyền ở ngưỡng 5 SNP, còn gióng vào bản tham chiếu cùng dòng cho 273 cụm.
- Bản tham chiếu khác dòng làm số cụm lây truyền bị ước tính cao hơn thực tế, nhưng không ảnh hưởng tới dự đoán kháng thuốc vì các gen đó nằm trong phần lõi được bảo tồn.

## Thuật ngữ chính

- **Hệ gen tham chiếu (bộ gen tham chiếu)** — trình tự đã biết để đặt read lên; với *M. tuberculosis* là H37Rv.
- **Chất lượng gióng (Mapping quality)** — mức tin cậy rằng read được đặt đúng vị trí.
- **Thiên lệch tham chiếu (Reference bias)** — xu hướng gọi thiếu biến thể vì read mang biến thể gióng kém hơn.
- **Pile-up** — cột base quan sát được tại một vị trí bộ gen trên tất cả các read.

## Đọc thêm

- Marin M và cộng sự. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Kohl TA và cộng sự. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Walker TM và cộng sự. Whole-genome sequencing for prediction of Mycobacterium tuberculosis drug susceptibility and resistance: a retrospective cohort study. *Lancet Infect Dis* 2015 (correction *Lancet Infect Dis* 2018;18:21). [PMID 26116186](https://pubmed.ncbi.nlm.nih.gov/26116186/) · [DOI](https://doi.org/10.1016/S1473-3099(15)00062-6)
- Chen H và cộng sự. Hybrid sequencing reveals incompleteness of the H37Rv reference genome and highlights lineage-specific genomic divergence in Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 42224013](https://pubmed.ncbi.nlm.nih.gov/42224013/) · [DOI](https://doi.org/10.1099/mgen.0.001688) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225438/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567)
