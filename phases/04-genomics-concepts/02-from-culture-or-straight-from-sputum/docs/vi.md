# Từ nuôi cấy, hay thẳng từ bệnh phẩm

> Sáu tuần cho một bộ gen sạch, hay hai ngày với 60% cơ hội có câu trả lời.

**Giai đoạn:** 04 Khái niệm hệ gen học cho lao
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Giải trình tự từ nuôi cấy thì đáng tin nhưng chậm. Giải trình tự thẳng từ đờm thì nhanh nhưng không đáng tin. Cả hai câu đều không phải khẩu hiệu: chúng mô tả một đánh đổi đo được mà phòng xét nghiệm phải chọn, thường là chọn cho từng mẫu chứ không chọn một lần cho cả dịch vụ.

Lý do là số học. Mẫu đờm chủ yếu là DNA người và vi khuẩn khoang miệng. Phần DNA *M. tuberculosis* có thể dưới 1%, đôi khi dưới 0,1%. Trong khi chủng nuôi cấy gần như thuần *M. tuberculosis*.

## Khái niệm

### Nuôi cấy mang lại gì

| | **Từ nuôi cấy** | **Trực tiếp từ bệnh phẩm** |
| --- | --- | --- |
| Thời gian ra kết quả | 2 đến 6 tuần để mọc, rồi 1 đến 3 ngày | vài giờ đến 2 ngày |
| Tỷ lệ DNA *M. tuberculosis* | trên 95% | thường dưới 1% |
| Tỷ lệ thành công | rất cao | tùy tải lượng vi khuẩn |
| Nguy cơ chọn lọc | chủng mọc ra có thể không đại diện cả quần thể | mẫu đúng như người bệnh khạc ra |
| Chi phí mỗi bộ gen dùng được | thấp | cao hơn, vì nhiều lần chạy thất bại |

Nuôi cấy là một bộ khuếch đại. Sáu tuần mọc biến vài trăm trực khuẩn thành hàng tỷ, đúng thứ máy giải trình tự cần.

```media
{"items": [{"kind": "image", "src": "media/direct-vs-culture-reads.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5405248/", "title": "Nguồn gốc các đoạn đọc khi giải trình tự trực tiếp từ bệnh phẩm (a) và sau nuôi cấy MGIT (b)", "note": "Mỗi cột là một mẫu; màu xanh dương là phức hợp M. tuberculosis. Sau nuôi cấy, gần như toàn bộ đoạn đọc là của vi khuẩn lao. Khi giải trình tự trực tiếp, nhiều mẫu chủ yếu chứa ADN của người (đỏ) và của vi khuẩn vùng mũi họng (xanh lá).", "credit": "Votintseva AA et al., J Clin Microbiol 2017;55:1285-1298, Figure 2. CC BY 4.0.", "w": 660, "h": 352}]}
```

### Nuôi cấy lấy đi gì

Hai thứ, và thứ thứ hai ít được để ý.

**Thời gian.** Sáu tuần là quá muộn để hướng dẫn phác đồ đầu tiên.

**Chọn lọc.** Mọc trong chai là một môi trường chọn lọc. Nếu người bệnh mang hỗn hợp một quần thể nhạy cảm chiếm đa số và một quần thể kháng thiểu số, chai nuôi cấy có thể ưu ái một bên. Quần thể kháng chiếm 3% trong đờm có thể thành 60% sau nuôi cấy, hoặc mất hẳn. Điều này quan trọng với heteroresistance (bài 04-08) và là một lý do khiến giải trình tự trực tiếp không chỉ là chuyện tiện lợi.

### Cái gì quyết định thành công khi không nuôi cấy

Yếu tố dự đoán tốt nhất là tải lượng vi khuẩn, trên thực tế là mức độ soi đờm hoặc phân loại bán định lượng của Xpert.

- **Soi dương tính, tải lượng cao:** giải trình tự trực tiếp thường chạy được.
- **Soi âm tính, Xpert "very low":** thường không đủ DNA.

Votintseva và cộng sự tách DNA trực tiếp từ 40 bệnh phẩm hô hấp soi dương tính. *M. tuberculosis* được nhận diện ở cả 39 mẫu tách được DNA, nhưng chỉ 24 mẫu (62%) cho đủ dữ liệu để dự đoán kháng thuốc. Mọi dự đoán đưa ra đều khớp kiểu hình của phòng xét nghiệm tham chiếu, và vị trí phát sinh loài khớp với chủng nuôi cấy.

Hãy chú ý nghiên cứu đó **không** kiểm tra: mẫu soi âm tính, bệnh phẩm ngoài phổi, và mẫu từ dịch vụ thường quy chứ không phải phòng nghiên cứu.

### Làm giàu mẫu: con đường ở giữa

Nếu không tăng được lượng DNA *M. tuberculosis*, bạn có thể bỏ bớt phần còn lại hoặc câu lấy phần mình cần.

- **Ly giải chọn lọc (Differential lysis)** phá tế bào người và rửa trôi DNA của chúng trước khi phá vỡ vi khuẩn lao.
- **Bắt đích (Target capture)** dùng đầu dò gắn biotin bổ sung với bộ gen *M. tuberculosis* để câu DNA của nó ra.
- **Khuếch đại đích** (bài 04-11) từ bỏ cả bộ gen và chỉ khuếch đại những gen quan trọng, nên chạy được ở tải lượng mà giải trình tự toàn bộ gen không chạy nổi. Jouet và cộng sự dự đoán được kiểu hình kháng thuốc không cần nuôi cấy cho 76,7% số cặp thuốc–mẫu trên 1.494 mẫu đờm khó ở Cộng hòa Dân chủ Congo.

```match
{"prompt": "Ghép bệnh phẩm với hướng xử lý hợp lý", "pairs": [["Đờm soi 3+, nghi lao đa kháng (MDR-TB), cần kết quả trong tuần này", "Giải trình tự đích trực tiếp"], ["Đờm soi âm tính, giám sát thường quy", "Nuôi cấy, rồi giải trình tự toàn bộ gen"], ["Chai nuôi cấy dương tính ở phòng xét nghiệm tham chiếu", "Giải trình tự toàn bộ gen từ nuôi cấy"], ["Dịch não tủy tải lượng rất thấp", "Không dùng cả hai; dùng Xpert Ultra và điều trị"]]}
```

### Nhiễm tạp là cái giá ẩn

Giải trình tự trực tiếp nghĩa là giải trình tự mọi thứ trong mẫu. Nếu pipeline không loại các read không phải vi khuẩn lao, một số sẽ gióng vào bộ gen tham chiếu một cách tồi tệ và tạo ra biến thể không có thật. Goig và cộng sự cho thấy chỉ nhiễm tạp nhẹ cũng đủ sinh ra hàng trăm SNP dương tính giả và âm tính giả. Bài 04-04 bàn về chuyện này.

### Vì sao giải trình tự thẳng từ bệnh phẩm vẫn khó

Giải trình tự không qua nuôi cấy loại bỏ thời gian chờ vi khuẩn mọc và loại bỏ sai lệch do chọn lọc trong môi trường nuôi cấy. Trở ngại chính là phần lớn đoạn đọc thuộc về người bệnh và hệ vi khuẩn thường trú. Độ sâu trên hệ gen *M. tuberculosis* vì vậy có thể không đủ để gọi biến thể đáng tin, kể cả ở mẫu có tải lượng vi khuẩn cao ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)). Hướng khắc phục gồm cải thiện bước ly giải tế bào, làm giàu chọn lọc DNA vi khuẩn lao hoặc loại bớt DNA người, rồi lọc các đoạn đọc còn lẫn khi phân tích.

### Bắt giữ lai: cách làm giàu DNA vi khuẩn lao từ bệnh phẩm

Giải trình tự trực tiếp từ bệnh phẩm vướng ở chỗ DNA của vi khuẩn lao chỉ chiếm một phần rất nhỏ trong tổng số DNA có trong mẫu. **Bắt giữ lai (hybrid capture)** giải quyết việc đó bằng cách dùng các đoạn dò RNA gắn biotin bắt cặp với DNA đích rồi kéo riêng ra.

Một nghiên cứu đã đo xem cách này chính xác đến đâu ([Walter và cộng sự 2026](https://doi.org/10.1099/mgen.0.001806)). Nhóm tác giả trộn DNA của hai chủng đã biết rõ trình tự theo tỷ lệ định sẵn, rồi pha loãng vào DNA người sao cho DNA vi khuẩn lao chỉ còn chiếm 0,01 đến 0,3 phần trăm tổng số, tương ứng với mức soi đờm dương một cộng đến ba cộng.

**Kết quả ở mẫu pha chế.** Ngay ở mức 0,01 phần trăm, 97 phần trăm số đoạn đọc sau bắt giữ vẫn được xếp vào chi *Mycobacterium*, và độ bao phủ trung bình rất cao. Với các vùng ngoài họ gen PE/PPE, độ nhạy nhận biến thể từ 91 phần trăm trở lên và độ chính xác từ 97 phần trăm trở lên. Tần suất alen quan sát được tương quan chặt với tần suất đưa vào, nghĩa là cách này giữ được cả thông tin về quần thể hỗn hợp.

**Nhưng có hai giới hạn rõ ràng.** Thứ nhất, trong họ gen PE/PPE, độ nhạy và độ chính xác đều sụt mạnh, với độ chính xác chỉ 0,39 và 0,50 ở hai chủng. Thứ hai, các đoạn dò được thiết kế dựa trên trình tự đã biết, nên chủng cùng dòng với trình tự dùng thiết kế cho kết quả tốt hơn chủng khác dòng. Đây là một dạng thiên lệch tham chiếu mới: thiên lệch ngay ở bước thu nhận mẫu, trước cả bước phân tích.

**Ở bệnh phẩm thật, vấn đề khác hẳn.** Trong bảy cặp mẫu đờm và chủng nuôi cấy từ cùng người bệnh, bốn mẫu đờm sau bắt giữ bị vi khuẩn môi trường lấn át, nội dung này được bàn ở bài 04-04.

Kết luận của nhóm tác giả thận trọng: bắt giữ lai thu được hệ gen chính xác mà không cần nuôi cấy, nhưng mức tương đồng về biến thể thiểu số giữa mẫu nuôi cấy và mẫu bắt giữ còn thấp, và cần nghiên cứu lớn hơn trước khi dùng thay nuôi cấy trong thực hành.

## Trong thực tế

- **Quyết định theo từng mẫu, không theo cả phòng xét nghiệm.** Mức độ soi đã có sẵn trên phiếu. Hãy dùng nó.
- **Lường trước tỷ lệ thất bại và chuẩn bị sẵn.** Quy trình trực tiếp thành công 60% là hữu ích nếu phương án dự phòng là nuôi cấy, và nguy hiểm nếu không có phương án dự phòng.
- **Không bao giờ báo "nhạy cảm" từ một lần chạy trực tiếp thất bại.** Không có dữ liệu không phải bằng chứng của nhạy cảm. Hãy báo "không đủ dữ liệu" và chờ nuôi cấy.
- **Giữ nuôi cấy song song cho mọi mẫu sẽ dùng cho giám sát hoặc phân tích lây truyền.** Những lần chạy trực tiếp thất bại để lại lỗ hổng trong cây phát sinh loài, và các lỗ hổng đó có quy luật: tải lượng thấp, thường là người nhiễm HIV, thường là trẻ em.
- **Tính cả bước làm giàu vào thời gian trả kết quả.** Target capture thêm một ngày làm việc.

```case
{"title": "Chọn đường nào cho mẫu này?", "start": "s1", "steps": {"s1": {"text": "Nam 34 tuổi, đã điều trị lao trước đây, đờm soi 3+, Xpert MTB/RIF Ultra dương tính và phát hiện kháng rifampicin. Bác sĩ muốn có hồ sơ kháng thuốc đầy đủ càng nhanh càng tốt.", "choices": [{"label": "Chỉ gửi nuôi cấy rồi giải trình tự toàn bộ gen", "next": "s2"}, {"label": "Giải trình tự đích sâu trực tiếp trên đờm, đồng thời nuôi cấy song song", "next": "s3"}, {"label": "Điều trị theo kinh nghiệm, không giải trình tự gì cả", "next": "s4"}]}, "s2": {"text": "Cuối cùng vẫn đúng, nhưng chậm. Bốn đến sáu tuần nữa mới có hồ sơ đầy đủ. Người bệnh cần phác đồ hàng hai ngay bây giờ, mà chọn giữa phác đồ ngắn có bedaquiline và phác đồ cá thể hóa lại phụ thuộc vào tình trạng fluoroquinolone.", "choices": [{"label": "Thêm một xét nghiệm trực tiếp", "next": "s3"}]}, "s3": {"text": "Đây là hướng tốt hơn. Mức soi cao dự báo đủ DNA cho phương pháp trực tiếp. Giải trình tự đích cho kết quả fluoroquinolone và hàng hai trong vài ngày; nuôi cấy song song cung cấp xác nhận kiểu hình và một bộ gen cho giám sát.", "end": true}, "s4": {"text": "Ở người đã điều trị trước đây và đã xác nhận kháng rifampicin, điều trị theo kinh nghiệm mà không biết tình trạng fluoroquinolone có nguy cơ cho một phác đồ trông có vẻ hiệu quả nhưng chỉ có hai thuốc còn tác dụng.", "choices": [{"label": "Xem lại", "next": "s3"}]}}}
```

## Ý chính

- Nuôi cấy cô đặc DNA *M. tuberculosis* từ dưới 1% của mẫu đờm lên trên 95%, nên vẫn là nền tảng của phần lớn công việc giải trình tự.
- Cái giá là sáu tuần và một bước chọn lọc có thể làm méo tỷ lệ của quần thể hỗn hợp.
- Giải trình tự toàn bộ gen trực tiếp thành công ở 62% mẫu soi dương tính trong nghiên cứu Oxford, và ít khả năng thành công hơn nhiều khi soi âm tính.
- Làm giàu bằng differential lysis, target capture hoặc khuếch đại đích là con đường trung gian thực tế; giải trình tự amplicon đích dự đoán được kiểu hình không cần nuôi cấy cho 76,7% số cặp thuốc–mẫu trên các mẫu đờm khó ở Congo.
- Một lần chạy trực tiếp thất bại nghĩa là không có thông tin, không bao giờ là "nhạy cảm".
- Bắt giữ lai vẫn thu được hệ gen chính xác khi DNA vi khuẩn lao chỉ chiếm 0,01 phần trăm tổng DNA, với độ nhạy từ 91 phần trăm trở lên ngoài họ gen PE/PPE.
- Đoạn dò được thiết kế từ trình tự đã biết, nên chủng khác dòng với trình tự thiết kế cho kết quả kém hơn.

## Thuật ngữ chính

- **Tải lượng vi khuẩn** — số vi khuẩn trong mẫu; ước lượng qua mức soi hoặc phân loại Xpert.
- **Ly giải chọn lọc (Differential lysis)** — phá tế bào ký chủ trước để rửa trôi DNA của chúng.
- **Bắt đích (Target capture)** — dùng đầu dò để làm giàu DNA cần quan tâm.
- **Làm giàu (enrichment)** — mọi bước làm tăng tỷ lệ DNA mình cần.

## Đọc thêm

- Votintseva AA và cộng sự. Same-day diagnostic and surveillance data for tuberculosis via whole-genome sequencing of direct respiratory samples. *J Clin Microbiol* 2017. [PMID 28275074](https://pubmed.ncbi.nlm.nih.gov/28275074/) · [DOI](https://doi.org/10.1128/JCM.02483-16)
- Jouet A và cộng sự. Deep amplicon sequencing for culture-free prediction of susceptibility or resistance to 13 anti-tuberculous drugs. *Eur Respir J* 2021 (correction *Eur Respir J* 2022;60:2052338). [PMID 32943401](https://pubmed.ncbi.nlm.nih.gov/32943401/) · [DOI](https://doi.org/10.1183/13993003.02338-2020)
- Goig GA và cộng sự. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Walter KS và cộng sự. Optimizing culture-free approaches to recover high-quality Mycobacterium tuberculosis genomic variation. *Microb Genom* 2026. [PMID 42611044](https://pubmed.ncbi.nlm.nih.gov/42611044/) · [DOI](https://doi.org/10.1099/mgen.0.001806) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13485273/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Chen Y và cộng sự. Transforming tuberculosis diagnosis with clinical metagenomics: progress and roadblocks. *J Clin Microbiol* 2025. [PMID 40970697](https://pubmed.ncbi.nlm.nih.gov/40970697/) · [DOI](https://doi.org/10.1128/jcm.00537-25)
- Conceição EC và cộng sự. Mycobacterium tuberculosis cultured in MGIT media for whole-genome sequencing application: a systematic literature review and meta-analysis. *Microb Genom* 2025. [PMID 41277813](https://pubmed.ncbi.nlm.nih.gov/41277813/) · [DOI](https://doi.org/10.1099/mgen.0.001565)
