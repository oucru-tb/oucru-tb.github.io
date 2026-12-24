# Ngoại di truyền và cách đo miễn dịch huấn luyện

> Miễn dịch bẩm sinh lẽ ra không có trí nhớ. Một vắc-xin phòng lao đã chứng minh ngược lại.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 03-15
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Miễn dịch bẩm sinh lẽ ra không có trí nhớ. Sách giáo khoa chia rạch ròi như vậy: lympho bào thì nhớ, bạch cầu đơn nhân và đại thực bào thì không. Thế nhưng BCG, một vắc-xin phòng lao, hàng chục năm nay vẫn được ghi nhận gắn với giảm tử vong do mọi nguyên nhân ở trẻ nhỏ, vượt xa mức mà riêng việc phòng lao giải thích được.

Hoặc dịch tễ học sai, hoặc sách giáo khoa sai.

## Khái niệm

### Miễn dịch huấn luyện (trained immunity)

Kleinnijenhuis và cộng sự tiêm BCG cho người lớn khỏe mạnh tình nguyện rồi kích thích tế bào của họ bằng vi khuẩn và nấm không liên quan. Kết quả:

- Tăng gấp bốn đến bảy lần sản xuất IFN-gamma, đúng như đáp ứng T cell được chờ đợi.
- **Tăng gấp đôi cytokine từ bạch cầu đơn nhân, TNF và IL-1beta, khi đáp ứng với mầm bệnh không liên quan** như *Candida* và *Staphylococcus*.
- Chức năng bạch cầu đơn nhân tăng cường này kéo dài ít nhất **3 tháng** sau tiêm, kèm theo CD11b và TLR4 cao hơn.
- Hiệu ứng đi qua thụ thể **NOD2** và trung gian bởi tăng **trimethyl hóa histone 3 lysine 4**, một dấu hoạt hóa trên chromatin.
- Ở chuột SCID, loại không có lympho T lẫn B, BCG vẫn bảo vệ chống nhiễm nấm Candida lan tỏa: 100% sống sót so với 30% ở nhóm chứng.

Thí nghiệm cuối cùng mới là thí nghiệm quyết định. Bảo vệ mà không cần lympho bào thì không thể là trí nhớ thích ứng kinh điển.

### Đo nó bằng cách nào

Hệ ngoại di truyền (epigenome) là lớp khiến điều này đo được. Các kỹ thuật liên quan:

| Kỹ thuật | Đọc cái gì |
| --- | --- |
| ChIP-seq cho H3K4me3, H3K27ac | Dấu histone hoạt hóa nằm ở đâu trên toàn bộ hệ gen |
| ATAC-seq | Vùng chromatin nào đang mở và do đó sẵn sàng cho yếu tố phiên mã |
| Giải trình tự bisulfite, mảng methyl hóa | Methyl hóa DNA, một dấu ổn định hơn |
| Kích thích lại theo chức năng | Lượng cytokine tạo ra sau một kích thích thứ hai không liên quan: chính là định nghĩa của trạng thái được huấn luyện |

Dòng cuối không phải tùy chọn. Một dấu ngoại di truyền là một giả thuyết; miễn dịch huấn luyện là một tuyên bố về **chức năng** nên cần phép đo chức năng.

```media
{"items": [{"kind": "image", "src": "media/trained-immunity-epigenetics.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13842775/", "title": "Các lớp điều hòa ngoại di truyền trong miễn dịch huấn luyện", "note": "Phần A là các dấu histone thường đo: H3K4me3 ở promoter, H3K4me1 và H3K27ac ở enhancer. Phần B là mô hình đề xuất về cách tế bào giữ dấu ấn sau khi kích thích ban đầu đã hết. Tác giả ghi rõ chưa biết mô hình này có đúng với mọi loại tế bào hay không.", "credit": "Deng Y et al., Front Immunol 2026;17:1966923, Figure 2. CC BY 4.0.", "w": 1400, "h": 924}]}
```

### Thí nghiệm thử thách trên người

Arts và cộng sự đi xa hơn trong một nghiên cứu ngẫu nhiên có đối chứng (randomised controlled trial) giả dược trên người. Tiêm BCG gây tái lập trình ngoại di truyền trên toàn hệ gen của bạch cầu đơn nhân và **bảo vệ chống nhiễm thực nghiệm bằng chủng vắc-xin sốt vàng giảm độc lực**. Mức giảm virus trong máu tương quan với tăng **IL-1beta**, chứ không tương quan với đáp ứng IFN-gamma đặc hiệu.

Một vắc-xin phòng lao làm giảm một nhiễm virus ở người, thông qua bạch cầu đơn nhân, là minh chứng sạch sẽ nhất mà lĩnh vực này có được cho khái niệm này.

### Vì sao điều này quan trọng với lao

- Nó thay đổi việc ta có thể đòi hỏi gì ở một vắc-xin lao, và thử nghiệm nên đo tiêu chí nào.
- Nó đưa ra cơ chế cho các hiệu ứng không đặc hiệu của BCG, vốn đang là câu hỏi chính sách sống động trong lịch tiêm chủng trẻ em.
- Nó nối với bài 03-15 về BCG và với việc đi tìm chỉ dấu tương quan bảo vệ ở bài 09-01 và bài 03-12: nếu bảo vệ có thể là bẩm sinh và ngoại di truyền thì một chỉ dấu chỉ dựa vào T cell vốn dĩ không bao giờ đủ.

```reveal
[
 {"q": "Vì sao thí nghiệm trên chuột SCID có tính quyết định?", "a": "Chuột SCID không có T cell lẫn B cell, nên mọi bảo vệ do BCG tạo ra chống Candida đều phải đến từ tế bào bẩm sinh. Điều đó loại trừ trí nhớ thích ứng kinh điển làm lời giải thích."},
 {"q": "Vì sao một dấu chromatin chưa đủ làm bằng chứng cho miễn dịch huấn luyện?", "a": "Vì miễn dịch huấn luyện được định nghĩa theo chức năng, là đáp ứng tăng cường với một kích thích thứ hai không liên quan. Dấu ngoại di truyền là cơ chế đề xuất; không có dữ liệu kích thích lại thì nó chỉ là một tương quan."}
]
```

### Khi phép đo miễn dịch và phép đo bảo vệ không khớp nhau

Điều quan trọng nhất cần rút ra từ lĩnh vực này nằm ở khoảng cách giữa hai loại kết cục. Một tổng quan hệ thống và phân tích gộp về tiêm nhắc BCG đã cho thấy khoảng cách đó rất rõ ([Ali và cộng sự 2026](https://doi.org/10.1080/21645515.2026.2630512)). Nhóm tác giả gộp sáu thử nghiệm ngẫu nhiên có đối chứng với hơn 2.400 người đã tiêm BCG trước đó, phần lớn là thanh thiếu niên và người trẻ.

**Về hiệu quả phòng nhiễm, kết quả là âm tính.** Tiêm nhắc BCG không làm giảm chuyển đổi QuantiFERON ban đầu, với tỷ số nguy cơ 0,99 và khoảng tin cậy 95% từ 0,80 đến 1,21. Với chuyển đổi bền vững, tỷ số nguy cơ là 0,80 từ 0,46 đến 1,39, cũng không có ý nghĩa thống kê và mức không đồng nhất giữa các nghiên cứu cao.

**Về đáp ứng miễn dịch, kết quả là dương tính nhưng nhỏ.** Đáp ứng tế bào lympho T CD8 dương và đáp ứng tế bào lympho T CD4 dương sinh cytokine đều tăng có ý nghĩa thống kê, trong khi đáp ứng tế bào diệt tự nhiên, tế bào T gamma delta và tế bào giống NKT không tăng có ý nghĩa và rất không đồng nhất giữa các nghiên cứu.

**Về hiệu ứng không đặc hiệu, lại có một kết quả đáng chú ý.** Tiêm nhắc BCG làm giảm nhiễm khuẩn hô hấp trên, với tỷ số nguy cơ 0,37 và khoảng tin cậy từ 0,19 đến 0,73, mức chắc chắn cao và ít không đồng nhất. Đổi lại, phản ứng tại chỗ và sốt tăng lên: tỷ số nguy cơ cho biến cố bất lợi không yêu cầu báo cáo là 2,38 và cho sốt là 3,44.

Có một chi tiết đặc biệt đáng chú ý cho bài này. Trong nghiên cứu báo cáo đáp ứng TNF-alpha của bạch cầu đơn nhân, tức là chính phép đo chức năng kinh điển của miễn dịch huấn luyện, mức thay đổi giữa nhóm tiêm nhắc BCG và nhóm giả dược là không đáng kể.

Phải đọc kết quả này đúng mức. Bốn trong sáu thử nghiệm được xếp loại nguy cơ sai lệch cao, nhiều kết quả chỉ gộp từ hai nghiên cứu, và tiêu chí hiệu quả ở đây là chuyển đổi xét nghiệm chứ không phải bệnh lao. Thử nghiệm của Nemes và cộng sự trước đây từng cho thấy BCG tiêm nhắc làm giảm nhiễm trùng bền vững, và câu hỏi vẫn chưa khép lại.

Nhưng chính kết luận của nhóm tác giả là điều cần mang theo khi thiết kế nghiên cứu: **hoạt hóa miễn dịch đo được không đồng nghĩa với bảo vệ đo được**. Một chỉ dấu ngoại di truyền hay một mức cytokine tăng lên là giả thuyết về cơ chế. Chừng nào chưa có một chỉ dấu tương quan bảo vệ đã được thẩm định, thử nghiệm vẫn phải đo kết cục lâm sàng.

## Trong thực tế

- **Phải nêu rõ kích thích thứ hai.** Thí nghiệm miễn dịch huấn luyện được định nghĩa bằng một cặp: tác nhân huấn luyện và kích thích lại không liên quan. Bài báo chỉ báo cáo vế đầu là chưa đầy đủ.
- **Chú ý mốc thời gian.** Hiệu ứng đo ở 2 tuần, 3 tháng và 1 năm là những tuyên bố khác nhau. Kleinnijenhuis cho thấy duy trì ít nhất 3 tháng.
- **Phân biệt miễn dịch huấn luyện với dung nạp.** Cùng bộ máy đó có thể tạo ra đáp ứng giảm đi, như trong dung nạp nội độc tố. Hướng của hiệu ứng phụ thuộc vào kích thích và liều.
- **Vẫn là câu hỏi mở rằng điều này có lợi hay có hại trong chính bệnh lao.** Viêm mạnh hơn không tự động là bảo vệ, như các bài về u hạt (granuloma) và câu chuyện LTA4H ở bài 10-06 đều cho thấy.

## Ý chính

- Trained immunity là thay đổi chức năng, mã hóa bằng ngoại di truyền, ở tế bào bẩm sinh, làm đổi đáp ứng với kích thích không liên quan về sau.
- BCG làm tăng khoảng gấp đôi đáp ứng TNF và IL-1beta của bạch cầu đơn nhân với mầm bệnh không liên quan, kéo dài ít nhất 3 tháng, qua NOD2 và trimethyl hóa H3K4.
- BCG bảo vệ chuột SCID, loại thiếu T cell và B cell, chống nhiễm Candida lan tỏa, cho thấy hiệu ứng này không phải trí nhớ thích ứng.
- Trong nghiên cứu thử thách trên người có ngẫu nhiên hóa, BCG làm giảm virus máu của vắc-xin sốt vàng, tương quan với IL-1beta chứ không phải IFN-gamma.
- Chuẩn bằng chứng của lĩnh vực này là thí nghiệm kích thích lại theo chức năng, không phải chỉ một dấu chromatin.
- Trong phân tích gộp sáu thử nghiệm, tiêm nhắc BCG không giảm chuyển đổi QuantiFERON nhưng giảm nhiễm khuẩn hô hấp trên với tỷ số nguy cơ 0,37.
- Hoạt hóa miễn dịch đo được không đồng nghĩa với bảo vệ: dấu ngoại di truyền và mức cytokine là giả thuyết cơ chế, không thay được kết cục lâm sàng.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Miễn dịch huấn luyện (trained immunity) | Trí nhớ bẩm sinh | Đáp ứng bẩm sinh tăng cường về chức năng với kích thích thứ hai không liên quan, mã hóa bằng ngoại di truyền và chuyển hóa |
| H3K4me3 | Một công tắc ngoại di truyền | Trimethyl hóa histone 3 lysine 4, dấu gắn với promoter đang hoạt động hoặc sẵn sàng hoạt động |
| Hiệu ứng không đặc hiệu (Non-specific effects) | Tác dụng phụ của vắc-xin | Ảnh hưởng của vắc-xin lên các bệnh khác với bệnh nó nhắm tới, ở đây là có lợi |

## Đọc thêm

- Kleinnijenhuis J và cộng sự. Bacille Calmette-Guerin induces NOD2-dependent nonspecific protection from reinfection via epigenetic reprogramming of monocytes. *Proc Natl Acad Sci U S A* 2012. [PMID 22988082](https://pubmed.ncbi.nlm.nih.gov/22988082/) · [DOI](https://doi.org/10.1073/pnas.1202870109)
- Arts RJW và cộng sự. BCG vaccination protects against experimental viral infection in humans through the induction of cytokines associated with trained immunity. *Cell Host Microbe* 2018. [PMID 29324233](https://pubmed.ncbi.nlm.nih.gov/29324233/) · [DOI](https://doi.org/10.1016/j.chom.2017.12.010)
- Nemes E và cộng sự. Prevention of M. tuberculosis infection with H4:IC31 vaccine or BCG revaccination. *N Engl J Med* 2018. [PMID 29996082](https://pubmed.ncbi.nlm.nih.gov/29996082/) · [DOI](https://doi.org/10.1056/NEJMoa1714021)
- Ali SH và cộng sự. Efficacy, immunogenicity, and safety of BCG revaccination against Mycobacterium tuberculosis: a systematic review and meta-analysis. *Hum Vaccin Immunother* 2026. [PMID 41689765](https://pubmed.ncbi.nlm.nih.gov/41689765/) · [DOI](https://doi.org/10.1080/21645515.2026.2630512) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12915884/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Sundaram K và cộng sự. Epigenetic modulation in tuberculosis - mycobacterial defense mechanism to host immune responses. *Front Immunol* 2026. [PMID 42746448](https://pubmed.ncbi.nlm.nih.gov/42746448/) · [DOI](https://doi.org/10.3389/fimmu.2026.1943755) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13576054/)
- Ding X và cộng sự. Epigenetic reprogramming in tuberculosis: mechanisms of immune evasion and host-directed therapies. *Biochem Pharmacol* 2026. [PMID 42055141](https://pubmed.ncbi.nlm.nih.gov/42055141/) · [DOI](https://doi.org/10.1016/j.bcp.2026.118010)
- Singh PR, Nagaraja V. Epigenetic maneuvering: an emerging strategy for mycobacterial intracellular survival. *Trends Microbiol* 2025. [PMID 39613689](https://pubmed.ncbi.nlm.nih.gov/39613689/) · [DOI](https://doi.org/10.1016/j.tim.2024.10.007)
