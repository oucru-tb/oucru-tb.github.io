# Những điều rút ra từ CRyPTIC

> Cần những gì để xây bộ dữ liệu mà mọi danh mục và mọi mô hình đều dựa vào.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 07-04
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mọi danh mục đột biến và mọi mô hình dự đoán đều cần cùng một nguyên liệu: số lượng lớn chủng có cả hệ gen lẫn kiểu hình được đo cẩn thận. Cho đến gần đây nguyên liệu đó chưa có ở quy mô lớn, vì kháng sinh đồ kiểu hình chậm, tốn kém và khó chuẩn hóa giữa các phòng xét nghiệm.

CRyPTIC là dự án đã xây dựng nên nguyên liệu đó, và những điều rút ra từ nó vượt xa phạm vi của chính nó.

## Khái niệm

### CRyPTIC đã làm gì

Nhóm hợp tác Dự đoán Toàn diện Kháng thuốc trong Bệnh lao thu thập chủng lâm sàng từ **23 quốc gia** và đo nồng độ ức chế tối thiểu (minimum inhibitory concentration) cho một bộ thuốc bằng **một loại khay vi pha loãng trong môi trường lỏng duy nhất**, song song với giải trình tự toàn bộ hệ gen. Riêng phân tích về delamanid đã bao phủ **15.211 chủng lâm sàng** ([Islam 2026](https://doi.org/10.1002/hsr2.72481)), và dự án đóng góp hơn 100 chủng kháng bedaquiline vào kho bằng chứng toàn cầu ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)).

Ba lựa chọn thiết kế tạo nên phần lớn giá trị của dự án:

| Lựa chọn | Vì sao quan trọng |
| --- | --- |
| Một loại khay chuẩn, một phương pháp | Nồng độ ức chế tối thiểu so sánh được giữa các nước, không chỉ là kết luận kháng hay nhạy |
| Kiểu hình định lượng | Biến thể có thể được gắn với mức dịch chuyển nồng độ, không chỉ với việc vượt ngưỡng |
| Dữ liệu mở | Ai cũng phân tích lại được, và các danh mục cùng mô hình về sau đều dựng trên đó |

Danh mục đột biến WHO năm 2023 dựa đáng kể vào loại dữ liệu ghép cặp này. Không có nó thì không có gì để biên soạn.

```media
{"items": [{"kind": "image", "src": "media/cryptic-data-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9363010/", "title": "Cách CRyPTIC ghép dữ liệu giải trình tự với nồng độ ức chế tối thiểu của cùng một chủng", "note": "Nhánh trái là giải trình tự, nhánh phải là khay 96 giếng. Mỗi khay được đọc theo ba cách độc lập: nhà khoa học, phần mềm và cộng đồng tình nguyện. Kiểm soát chất lượng loại 2.922 chủng, còn lại 12.289 chủng.", "credit": "The CRyPTIC Consortium, PLoS Biol 2022;20:e3001721, Figure 1. CC BY 4.0.", "w": 1400, "h": 1301}]}
```

### Điều rút ra thứ nhất: một ngưỡng làm mất thông tin

Kháng sinh đồ kiểu hình thường chỉ báo kháng hay nhạy so với một nồng độ tới hạn (critical concentration). CRyPTIC báo chính nồng độ đó. Khác biệt này cho phép nhận ra một biến thể gây dịch chuyển nhỏ về nồng độ ức chế tối thiểu, điều quan trọng với những thuốc có nồng độ tới hạn nằm sát phân bố của chủng hoang dại, và đây là cơ sở của khái niệm ngưỡng cắt dịch tễ học trong bài 05-03.

### Điều rút ra thứ hai: kháng thuốc dị thể phổ biến và dễ bị che mất

Trong phân tích về bedaquiline, tiêu chuẩn chọn mẫu của các nghiên cứu trước bị giới hạn do **loại bỏ các đột biến kháng thuốc dị thể có tần suất dưới 75%**, trong khi loại đột biến này phổ biến ở gen *mmpR5* ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)). Quần thể hỗn hợp không phải hiện tượng hiếm gặp; đó là đặc điểm thường gặp của mẫu lâm sàng, và một ngưỡng cắt chọn vì gọn gàng về mặt tin sinh học có thể loại đi đúng những chủng lẽ ra giải thích được kháng thuốc mới nổi.

### Điều rút ra thứ ba: những giới hạn còn lại

Ngay cả với dữ liệu chất lượng như vậy, phân tích gộp (meta-analysis) về các công cụ dự đoán mã nguồn mở vẫn nêu ba vấn đề phương pháp còn tồn tại ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)):

- **Thiên lệch theo dòng.** Bộ dữ liệu huấn luyện không đại diện cho sự đa dạng dòng toàn cầu, và độ đặc hiệu thấp hơn ở bộ dữ liệu ưu thế L1 và L2 so với bộ ưu thế L3 và L4, dù nhóm tác giả chỉ ra ảnh hưởng này nhỏ và phần lớn bị nhiễu bởi tỷ lệ kháng rifampicin.
- **Rò rỉ dữ liệu.** Các chủng có họ hàng xuất hiện ở cả tập huấn luyện lẫn tập kiểm tra, làm độ chính xác bề ngoài bị thổi phồng.
- **Lấy mẫu chọn lọc.** Các bộ sưu tập được làm giàu chủng kháng thuốc không đại diện cho nhóm người bệnh mà công cụ sẽ được dùng.

Kết luận chung của nghiên cứu đáng được trích dẫn cẩn thận: các công cụ mã nguồn mở hiện nay đạt **độ chính xác hữu ích trên lâm sàng với vai trò xét nghiệm loại trừ** cho kháng rifampicin, isoniazid và fluoroquinolone, còn hiệu năng với thuốc hàng hai bị giới hạn vì thiếu dữ liệu. "Loại trừ" là từ mấu chốt: kết quả dự đoán còn nhạy cảm thì đáng tin; kết quả dự đoán kháng ở nơi tỷ lệ kháng thấp thì cần khẳng định.

Bài tổng quan về học máy đi tới cùng kết luận từ hướng khác, khi yêu cầu thẩm định ngoại và thử nghiệm tiến cứu trước khi triển khai ([Areeya 2026](https://doi.org/10.1186/s12879-026-14318-y)).

### Điều này có nghĩa gì với một thuốc mới

Với bedaquiline, pretomanid, linezolid và delamanid, dữ liệu ghép cặp đơn giản là chưa có ở quy mô như CRyPTIC. Trong nghiên cứu về delamanid, kháng thuốc trong bộ sưu tập CRyPTIC chỉ gặp ở 0,56% số chủng ([Islam 2026](https://doi.org/10.1002/hsr2.72481)), và đây là nửa còn lại của vấn đề: khi kháng thuốc hiếm, ngay cả 15.000 chủng cũng chỉ cho rất ít chủng kháng để rút ra quy tắc.

Đó là lý do các danh mục đánh dấu rất nhiều biến thể của thuốc mới là chưa rõ ý nghĩa, và vì sao câu trả lời trung thực cho những thuốc này vẫn là một xét nghiệm kiểu hình.

### Dùng lại dữ liệu mở: được gì và phải cẩn thận chỗ nào

Giá trị của một bộ dữ liệu mở nằm ở những phân tích mà người khác làm trên đó. Hai bài báo gần đây cho thấy cả hai mặt.

**Mặt được.** Một nhóm nghiên cứu phát hiện biến thể *embB* Q445R trên 129 chủng lâm sàng, rồi kiểm chứng tác động của nó bằng thực nghiệm: biến thể này làm nồng độ ức chế tối thiểu của ethambutol tăng từ 4 lên 8 µg/mL, trong khi biến thể D1024N không làm thay đổi nồng độ. Sau đó, nhóm tác giả mang giả thuyết ấy sang bộ dữ liệu CRyPTIC gồm 10.523 chủng và báo cáo rằng đưa Q445R vào bảng biến thể làm độ nhạy của chẩn đoán phân tử tăng từ 88,21 lên 90,66 phần trăm, nhận thêm 55 chủng kháng, và biến thể này không đi kèm bất kỳ đột biến *embB* nào đã được WHO xác nhận là liên quan kháng thuốc ([Yao và cộng sự 2026](https://doi.org/10.1007/s00284-026-05266-6)). Một phòng xét nghiệm đơn lẻ không thể tự có 10.000 chủng; dữ liệu mở cho phép kiểm chứng ở quy mô đó.

**Mặt phải cẩn thận.** Một nhóm khác phân tích lại dữ liệu rifampicin của CRyPTIC và mô tả ba vấn đề trong khâu chuẩn bị dữ liệu mà họ phải xử lý: nhầm lẫn giữa rifampicin và rifabutin trong mã thuốc, chiếm 24,6 phần trăm số bản ghi họ kiểm tra; những chủng không có bản ghi đột biến bị coi như đã xác nhận là chủng hoang dại; và một nhóm bản ghi có số đột biến trên mỗi gen không hợp lý về mặt sinh học. Sau khi xử lý, chỉ còn 239 chủng vừa có kiểu hình hợp lệ vừa có dữ liệu đột biến, tức 0,53 phần trăm số chủng đã có kiểu hình rifampicin ([Vijayakumar và cộng sự 2026](https://doi.org/10.1177/15578100261508662)). Nhóm tác giả không kết luận rằng bộ dữ liệu sai, mà kết luận rằng mọi phân tích lại dữ liệu kháng thuốc công khai đều cần bước kiểm tra nguồn gốc dữ liệu trước khi chạy mô hình.

Hai bài này mới chỉ được đọc ở phần tóm tắt, nên các con số nên được đối chiếu với toàn văn trước khi trích dẫn lại. Nhưng điều rút ra không phụ thuộc vào con số cụ thể: **tải được tệp về không có nghĩa là đã hiểu tệp đó**. Trước khi phân tích, cần biết mỗi cột nghĩa là gì, giá trị trống nghĩa là gì, và bao nhiêu phần trăm số chủng thực sự có đủ cả hai loại dữ liệu mà phân tích cần.

## Trong thực tế

Một danh mục xếp một biến thể *mmpR5* của bedaquiline là chưa rõ ý nghĩa. Một đồng nghiệp đề nghị coi như còn nhạy cảm vì nó không được xếp là kháng thuốc.

Cách hiểu đó làm đảo ngược ý nghĩa của "chưa rõ". Biến thể có thể vắng mặt trong danh mục vì đã bị lọc ra do kháng thuốc dị thể dưới ngưỡng tần suất, hoặc vì quá ít chủng mang nó để xếp loại được. Không điều nào là bằng chứng còn nhạy cảm. Cách làm đúng là báo cáo là chưa rõ và yêu cầu kháng sinh đồ kiểu hình.

## Ý chính

- CRyPTIC ghép hệ gen với nồng độ ức chế tối thiểu đo theo chuẩn từ 23 quốc gia, 15.211 chủng trong phân tích về delamanid, và công bố dữ liệu mở.
- Báo chính nồng độ thay vì chỉ kết luận kháng hay nhạy cho phép gắn những dịch chuyển nhỏ của nồng độ ức chế tối thiểu với từng biến thể.
- Kháng thuốc dị thể dưới ngưỡng tần suất 75% bị loại khỏi các phân tích bedaquiline trước đây, trong khi loại đột biến này phổ biến ở gen *mmpR5*.
- Thiên lệch theo dòng, rò rỉ dữ liệu và lấy mẫu chọn lọc vẫn giới hạn mức độ khái quát của các công cụ dự đoán.
- Các công cụ mã nguồn mở hiện nay hữu ích trên lâm sàng với vai trò xét nghiệm loại trừ cho rifampicin, isoniazid và fluoroquinolone, và bị giới hạn vì thiếu dữ liệu với thuốc hàng hai.
- Dữ liệu mở cho phép kiểm chứng một giả thuyết ở quy mô hàng chục nghìn chủng, điều mà một phòng xét nghiệm đơn lẻ không làm được.
- Phân tích lại dữ liệu công khai cần bước kiểm tra nguồn gốc dữ liệu trước, vì mã thuốc, giá trị trống và bản ghi bất thường đều có thể làm sai kết quả.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao việc báo nồng độ ức chế tối thiểu (minimum inhibitory concentration), thay vì chỉ kết luận kháng hay nhạy, lại có giá trị lớn như vậy?", "options": ["Vì đo MIC nhanh hơn so với việc xếp loại kháng hay nhạy", "Vì cho thấy cả những thay đổi nhỏ chưa vượt ngưỡng", "Vì có MIC thì không cần giải trình tự các chủng nữa", "Vì WHO bắt buộc mọi nghiên cứu phải báo cáo MIC"], "answer": 1, "explain": "Điều này quan trọng nhất ở những thuốc có nồng độ tới hạn (critical concentration) nằm sát phân bố của chủng hoang dại."},
 {"q": "Việc loại bỏ các đột biến kháng thuốc dị thể có tần suất dưới 75% dẫn đến hệ quả gì?", "options": ["Dữ liệu sạch hơn mà không mất thông tin nào quan trọng", "Mất các biến thể mmpR5 liên quan tới kháng bedaquiline", "Độ nhạy của danh mục tăng lên đối với mọi thuốc", "Không ảnh hưởng, vì quần thể hỗn hợp rất hiếm gặp"], "answer": 1, "explain": "Quần thể hỗn hợp là chuyện thường gặp trong mẫu lâm sàng, không phải hiện tượng hiếm."},
 {"q": "Các công cụ dự đoán mã nguồn mở hiện nay được mô tả là xét nghiệm loại trừ hữu ích trên lâm sàng. Điều đó hàm ý gì?", "options": ["Có thể hành động theo kết quả dương và âm như nhau", "Tin được kết quả nhạy; kết quả kháng có khi cần khẳng định", "Chúng thay thế hoàn toàn được kháng sinh đồ kiểu hình", "Chỉ tin được kết quả kháng; kết quả nhạy luôn cần làm lại"], "answer": 1, "explain": "Hiệu năng với thuốc hàng hai vẫn bị giới hạn vì thiếu dữ liệu."},
 {"q": "Kháng delamanid chỉ gặp ở 0,56% số chủng trong CRyPTIC. Vì sao đó là vấn đề với việc dự đoán?", "options": ["Vì delamanid không còn tác dụng với phần lớn các chủng", "Vì có quá ít chủng kháng để học ra quy tắc đáng tin", "Vì tỷ lệ thấp như vậy chứng tỏ xét nghiệm đã thất bại", "Vì điều đó chứng tỏ không thể có kháng delamanid"], "answer": 1, "explain": "Đó là lý do các danh mục đánh dấu rất nhiều biến thể của thuốc mới là chưa rõ, và vì sao xét nghiệm kiểu hình vẫn là câu trả lời trung thực."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Khay vi pha loãng trong môi trường lỏng", "back": "Khay chuẩn đo nồng độ ức chế tối thiểu cho cả một bộ thuốc cùng lúc. CRyPTIC dùng một phương pháp duy nhất trên 23 quốc gia, nhờ đó kết quả so sánh được."},
 {"front": "Kiểu hình định lượng", "back": "Báo chính nồng độ ức chế tối thiểu thay vì kết luận kháng hay nhạy. Cho phép nhận ra các biến thể gây dịch chuyển nhỏ."},
 {"front": "Ngưỡng cắt kháng thuốc dị thể", "back": "Ngưỡng tần suất mà dưới đó các biến thể của quần thể hỗn hợp bị loại bỏ. Các phân tích bedaquiline trước đây loại biến thể dưới 75%, trong khi loại này phổ biến ở mmpR5."},
 {"front": "Rò rỉ dữ liệu", "back": "Các chủng có họ hàng xuất hiện ở cả tập huấn luyện lẫn tập kiểm tra, làm độ chính xác bề ngoài của mô hình bị thổi phồng."},
 {"front": "Xét nghiệm loại trừ", "back": "Xét nghiệm mà kết quả âm tính đáng tin. Các công cụ dự đoán từ hệ gen hiện nay là xét nghiệm loại trừ cho kháng rifampicin, isoniazid và fluoroquinolone."}
]
```

## Đọc thêm

- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Areeya HB và cộng sự. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y)
- Yao J và cộng sự. Integration of Molecular Simulations and Experimental Validation to Assess the Effects of Mycobacterium tuberculosis embB Q445R and D1024N Mutations on Ethambutol Resistance. *Curr Microbiol* 2026. [PMID 43217761](https://pubmed.ncbi.nlm.nih.gov/43217761/) · [DOI](https://doi.org/10.1007/s00284-026-05266-6) (mới đọc tóm tắt)
- Vijayakumar K và cộng sự. Exploiting RNA-Polymerase Fitness Costs in Rifampicin-Resistant Mycobacterium tuberculosis: A Real-World Genotype-Phenotype Mechanistic Study Using CRyPTIC Data. *OMICS* 2026. [PMID 43052226](https://pubmed.ncbi.nlm.nih.gov/43052226/) · [DOI](https://doi.org/10.1177/15578100261508662) (mới đọc tóm tắt)
