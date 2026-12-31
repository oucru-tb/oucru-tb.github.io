# Động học phát sinh chủng loại, nói cho dễ hiểu

> Chuyển khoảng cách di truyền thành mốc thời gian, và nêu kèm độ không chắc chắn đi với nó.

**Giai đoạn:** 06 Dịch tễ học phân tử và lây truyền
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 06-04
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Cây phát sinh chủng loại cho biết chủng nào có liên quan với nhau, và định nghĩa cụm cho biết chủng nào gần nhau. Không điều nào nói được tổ tiên chung sống vào lúc nào, một vụ dịch đã phát triển bao lâu, hay một cụm đang mở rộng hay đang lụi dần.

Đó là những câu hỏi về thời gian, và để trả lời cần thêm một giả định: các đột biến tích lũy với tốc độ được biết tương đối.

## Khái niệm

### Đồng hồ phân tử

Nếu đột biến tích lũy đều đặn, số khác biệt giữa hai hệ gen là thước đo khoảng thời gian từ lúc chúng tách ra. Hiệu chỉnh thước đo đó chính là toàn bộ nội dung của động học phát sinh chủng loại.

Một tổng quan hệ thống (systematic review) và phân tích gộp (meta-analysis) trên 27 nghiên cứu, đăng ký PROSPERO CRD42024595161, ước tính tốc độ gộp là **0,63 SNP trên mỗi hệ gen mỗi năm (KTC 95% 0,51 đến 0,75)**, với mức không đồng nhất đáng kể (I² = 92,7%, p < 0,001) và khoảng dự đoán 95% từ 0,04 đến 1,22 ([Wang 2025](https://doi.org/10.3389/fmicb.2025.1591792)). Ba kết quả của tổng quan này có ý nghĩa thực tiễn:

| Kết quả | Giá trị |
| --- | --- |
| Chủng lâm sàng | 0,55 SNP mỗi năm (KTC 95% 0,45 đến 0,65) |
| Chủng mô hình | 1,14 SNP mỗi năm (KTC 95% 0,68 đến 1,60) |
| Lây truyền so với tái hoạt | không khác biệt có ý nghĩa (p = 0,497) |

Khác biệt giữa chủng lâm sàng và chủng mô hình có ý nghĩa trên hồi quy gộp (p = 0,006), nghĩa là chủng nuôi cấy truyền đời trong phòng xét nghiệm và chủng dùng trong mô hình khỉ hoặc chuột cho tốc độ cao hơn chủng lâm sàng. **Với câu hỏi lâm sàng thì dùng con số của chủng lâm sàng.**

Kết luận của nhóm tác giả là phần dùng được: tốc độ ở chủng lâm sàng **dưới 1 SNP trên mỗi hệ gen mỗi năm**. Đó chính là con số đứng sau các ngưỡng 12 SNP và 5 SNP trong bài 06-05: với khoảng nửa SNP mỗi năm, 12 SNP tương ứng khoảng hai thập kỷ phân kỳ và 5 SNP tương ứng khoảng một thập kỷ, tính cả thời gian nhiễm tiềm ẩn ở cả hai người bệnh.

```media
{"items": [{"kind": "image", "src": "media/clock-rates.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6759198/", "title": "Tốc độ đồng hồ phân tử ước tính cho các dòng và bộ dữ liệu khác nhau của M. tuberculosis", "note": "Mỗi điểm là một ước tính, thanh dọc là khoảng bất định 95%. Trục tung theo thang logarit. Nhiều thanh rất dài và các ước tính khác nhau giữa các dòng, vì vậy không nên quy đổi số SNP thành số năm bằng một con số duy nhất.", "credit": "Menardo F et al., PLoS Pathog 2019;15:e1008067, Figure 2. CC BY 4.0.", "w": 1400, "h": 1078}]}
```

### Khoảng dự đoán nghĩa là gì

Khoảng dự đoán 95% từ 0,04 đến 1,22 rộng hơn khoảng tin cậy, và đây là con số nên nêu khi áp dụng tốc độ cho một vụ dịch mới. Khoảng tin cậy nói tốc độ trung bình nằm ở đâu; khoảng dự đoán nói nghiên cứu tiếp theo có thể cho tốc độ bao nhiêu. Với mức không đồng nhất I² = 92,7%, một cụm đơn lẻ hoàn toàn có thể đang tiến hóa nhanh hoặc chậm gấp hai đến ba lần ước tính gộp.

Hệ quả thực tiễn: **một mốc thời gian ước tính từ đồng hồ phân tử mang độ không chắc chắn rộng, và nêu nó mà bỏ phần không chắc chắn là gây hiểu sai.**

### Động học phát sinh chủng loại bổ sung được gì

Khi đã có đồng hồ được hiệu chỉnh, một cây phát sinh chủng loại gắn mốc thời gian cho phép suy luận những điều mà cây đơn thuần không làm được:

- **Thời điểm của tổ tiên chung gần nhất.** Cụm này bắt đầu khi nào? Một cụm có tổ tiên từ thập niên 1990 là dòng đã tồn tại lâu; một cụm có tổ tiên cách đây ba năm là vụ dịch đang hoạt động.
- **Quy mô quần thể theo thời gian.** Số ca nhiễm mang dòng này đang tăng, đi ngang hay giảm.
- **Số sinh sản hiệu dụng.** Ước tính từ cách cây phân nhánh, có thể so với con số tính từ số ca được báo cáo.
- **Ca nhập từ nơi khác so với lây truyền tại chỗ.** Dòng này mới du nhập gần đây hay đã lưu hành tại chỗ hàng chục năm.

```media
{"items": [{"kind": "image", "src": "media/effective-population-size.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12804184/", "title": "Quy mô quần thể hiệu dụng của các dòng M. tuberculosis tại Botswana, ước tính theo thời gian", "note": "Mỗi đường là một dòng, vùng màu là khoảng bất định, trục tung theo thang logarit. Đường đi lên gợi ý dòng đó đang lan rộng. Vùng bất định rất rộng ở quá khứ xa. Các mốc HIV chỉ trùng về thời gian, bản thân hình không chứng minh quan hệ nhân quả.", "credit": "Wang Q et al., Sci Rep 2025;16:1813, Figure 2. CC BY 4.0.", "w": 669, "h": 367}]}
```

### Hạn chế chính

Tái hoạt. Nếu đột biến tích lũy ở nhiễm tiềm ẩn với cùng tốc độ như ở bệnh hoạt động, điều mà tổng quan không tìm thấy bằng chứng bác bỏ (so sánh về tái hoạt cho p = 0,497), thì một giai đoạn tiềm ẩn kéo dài sẽ cộng thêm SNP mà không hề có lây truyền. Một người bệnh tái hoạt sau mười lăm năm sẽ khác nguồn lây ban đầu khoảng 8 SNP, đủ để rơi ra ngoài định nghĩa cụm 5 SNP dù đây là một mối lây truyền thật, chỉ là cũ. Đây cũng chính là sai lệch làm các cụm trông nhỏ đi ở nơi có tỷ lệ mắc thấp.

Lấy mẫu là hạn chế còn lại: một cây dựng từ 30% số ca cho biết thời điểm tổ tiên của phần được lấy mẫu, không phải của cả vụ dịch.

### Dùng mô hình để kiểm chứng chính ngưỡng SNP

Các ngưỡng 5 SNP và 12 SNP vốn được xác lập bằng dữ liệu điều tra người tiếp xúc: người ta xem hai người bệnh có mối tiếp xúc đã biết thì chủng của họ cách nhau bao nhiêu. Cách làm đó kế thừa mọi hạn chế của điều tra tiếp xúc, gồm sai lệch do nhớ lại và mức độ chi tiết khác nhau giữa các chương trình.

Một nhóm nghiên cứu tại Hà Lan dùng động học phát sinh chủng loại làm mốc đối chiếu thay thế. Họ phân tích 2.008 hệ gen thu thập trong cả nước từ năm 2015 đến 2019, chia thành cụm di truyền trong phạm vi 20 SNP, rồi dùng mô hình phybreak để suy ra các sự kiện lây truyền từ trình tự và ngày lấy mẫu. Kết quả là 79 cụm, kích thước trung vị 4 chủng. Ngưỡng 4 SNP bao phủ 98 phần trăm số sự kiện lây truyền mà mô hình suy ra, trong khi loại bớt các cặp không có liên hệ lây truyền; vượt quá 12 SNP thì gần như chắc chắn không có lây truyền ([Van der Roest và cộng sự 2025](https://doi.org/10.1038/s41598-025-94646-2)).

Điểm đáng chú ý về phương pháp là cách chọn mô hình. Mô hình TransPhylo nối mọi ca quan sát được vào một cây lây truyền duy nhất và giả định mọi ca, kể cả ca chưa quan sát được, có cùng phân bố thời gian đến khi phát hiện và cùng khoảng cách thế hệ. Giả định này không phù hợp với nơi nhiều người bệnh đã nhiễm ở nước khác. Mô hình phybreak thay vào đó giả định có một quần thể nguồn gồm các ca chưa quan sát được, có thể sinh ra nhiều cây lây truyền nhỏ. Việc chọn mô hình nào không phải chi tiết kỹ thuật: nó quyết định kết quả nào được coi là hợp lý.

## Trong thực tế

Một cây gắn mốc thời gian đặt tổ tiên chung của một cụm 20 chủng vào năm 2009, với khoảng tin cậy 95% từ 2004 đến 2014.

Độ rộng của khoảng đó mới là phần trung thực của câu trả lời. Nếu báo cáo là "cụm này bắt đầu năm 2009", ước tính hàm ý một độ chính xác mà dữ liệu không ủng hộ. Nếu báo cáo kèm khoảng tin cậy, nó vẫn trả lời được câu hỏi tác nghiệp: cụm đã tồn tại ít nhất một thập kỷ, nên đây không phải ca mới du nhập, và vấn đề kiểm soát là vì sao lây truyền tại chỗ vẫn tiếp diễn suốt thời gian đó.

## Ý chính

- Đồng hồ phân tử chuyển khoảng cách di truyền thành thời gian, và đó là thứ cho phép cây phát sinh chủng loại trả lời câu hỏi về mốc thời gian và mức tăng trưởng.
- Tốc độ gộp trên 27 nghiên cứu là 0,63 SNP trên mỗi hệ gen mỗi năm, nhưng chủng lâm sàng cho 0,55 còn chủng mô hình cho 1,14, nên dùng con số của chủng lâm sàng.
- Tốc độ ở chủng lâm sàng dưới 1 SNP trên mỗi hệ gen mỗi năm, và đó là cơ sở của các ngưỡng cụm 12 SNP và 5 SNP.
- Mức không đồng nhất I² = 92,7% và khoảng dự đoán từ 0,04 đến 1,22, nên các mốc thời gian suy ra từ đồng hồ phân tử mang độ không chắc chắn rộng và phải được nêu kèm.
- Nhiễm tiềm ẩn kéo dài cộng thêm SNP mà không có lây truyền, nên ca tái hoạt rơi ra ngoài định nghĩa cụm chặt dù là mối liên hệ thật.
- Động học phát sinh chủng loại dùng được để kiểm chứng chính các ngưỡng SNP, thay cho dữ liệu điều tra người tiếp xúc; giả định của mô hình quyết định kết quả.

## Tự kiểm tra

```quiz
[
 {"q": "Nên dùng tốc độ đột biến nào khi xác định mốc thời gian cho một cụm chủng lâm sàng?", "options": ["Tốc độ gộp của mọi nghiên cứu, 0,63 SNP mỗi năm", "Tốc độ của chủng lâm sàng, 0,55 SNP mỗi năm", "Tốc độ của chủng mô hình, 1,14 SNP mỗi năm", "Tốc độ nào cũng được, vì không khác nhau"], "answer": 1, "explain": "Chủng lâm sàng và chủng mô hình khác nhau có ý nghĩa trên hồi quy gộp (p = 0,006). Dùng con số phù hợp với loại mẫu."},
 {"q": "Mức không đồng nhất là I² = 92,7% và khoảng dự đoán từ 0,04 đến 1,22. Điều gì rút ra cho một vụ dịch mới?", "options": ["Tốc độ gộp áp dụng được chính xác cho mọi cụm mới", "Mốc thời gian suy ra từ đồng hồ có độ bất định rộng", "Không thể dùng đồng hồ phân tử cho vi khuẩn lao", "Các nghiên cứu được gộp đều có chất lượng rất kém"], "answer": 1, "explain": "Phải nêu khoảng tin cậy kèm mốc thời gian; một con số năm trơ trọi hàm ý độ chính xác mà dữ liệu không ủng hộ."},
 {"q": "Vì sao nhiễm tiềm ẩn kéo dài khiến một mối lây truyền thật rơi ra ngoài định nghĩa cụm 5 SNP?", "options": ["Vi khuẩn ngừng đột biến hoàn toàn trong giai đoạn tiềm ẩn", "Đột biến vẫn tích lũy trong nhiều năm nhiễm lao tiềm ẩn", "Phòng xét nghiệm hay đọc sai trình tự của các chủng cũ", "Vi khuẩn tiềm ẩn chuyển sang một dòng khác khi tái hoạt"], "answer": 1, "explain": "Tổng quan không tìm thấy khác biệt có ý nghĩa về tốc độ giữa lây truyền và tái hoạt (p = 0,497). Ca tái hoạt sau mười lăm năm có thể khác chủng gốc khoảng 8 SNP."},
 {"q": "Một cây dựng từ 30% số ca được báo cáo đặt tổ tiên của cụm vào năm 2009. Mốc đó mô tả điều gì?", "options": ["Thời điểm vụ dịch bắt đầu trong toàn bộ cộng đồng", "Tổ tiên chung của riêng các chủng đã được lấy mẫu", "Ngày ca bệnh đầu tiên của cụm được báo cáo", "Năm chủng này xuất hiện lần đầu trên thế giới"], "answer": 1, "explain": "Việc lấy mẫu giới hạn mọi suy luận động học phát sinh chủng loại: cây chỉ biết những gì đã được giải trình tự. Tổ tiên này có thể trẻ hơn chính vụ dịch."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Đồng hồ phân tử", "back": "Giả định rằng đột biến tích lũy với tốc độ tương đối đều, cho phép chuyển khoảng cách di truyền thành thời gian đã trôi qua. Ở chủng lâm sàng của M. tuberculosis, tốc độ dưới 1 SNP trên mỗi hệ gen mỗi năm."},
 {"front": "Khoảng dự đoán", "back": "Khoảng mà ước tính của nghiên cứu tiếp theo dự kiến rơi vào. Rộng hơn khoảng tin cậy, và là con số nên nêu khi áp dụng tốc độ gộp cho một vụ dịch mới."},
 {"front": "Thời điểm của tổ tiên chung gần nhất", "back": "Mốc thời gian ước tính mà các chủng được lấy mẫu còn chung tổ tiên. Phân biệt một dòng đã tồn tại lâu với một vụ dịch đang hoạt động."},
 {"front": "Số sinh sản hiệu dụng từ cây", "back": "Số ca nhiễm thứ phát trung bình, ước tính từ cách cây gắn mốc thời gian phân nhánh chứ không phải từ số ca được báo cáo."},
 {"front": "Sai lệch do nhiễm tiềm ẩn", "back": "SNP tích lũy trong giai đoạn nhiễm tiềm ẩn mà không có lây truyền, khiến ca tái hoạt rơi ra ngoài định nghĩa cụm chặt dù có mối liên hệ thật với nguồn lây."}
]
```

## Đọc thêm

- Wang JL và cộng sự. Clinical Mycobacterium tuberculosis isolates exhibit a molecular clock rate below 1 SNP per genome per year. *Front Microbiol* 2025. [PMID 40584032](https://pubmed.ncbi.nlm.nih.gov/40584032/) · [DOI](https://doi.org/10.3389/fmicb.2025.1591792)
- Van der Roest BR và cộng sự. Phylodynamic assessment of SNP distances from whole genome sequencing for determining Mycobacterium tuberculosis transmission. *Sci Rep* 2025. [PMID 40155671](https://pubmed.ncbi.nlm.nih.gov/40155671/) · [DOI](https://doi.org/10.1038/s41598-025-94646-2) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11953417/)
