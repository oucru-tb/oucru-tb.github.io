# Giải trình tự RNA đơn tế bào trong đáp ứng miễn dịch với lao

> Các u hạt (granuloma) trong cùng một con vật không giống nhau. Chỉ độ phân giải đơn tế bào mới thấy được.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 09-01
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

RNA máu toàn phần cho bạn một giá trị trung bình trên hàng triệu tế bào. Nếu bạch cầu đơn nhân bật một gen lên trong khi T cell tắt chính gen đó đi, giá trị trung bình không thấy gì cả. Và nếu bệnh làm thay đổi tế bào nào có mặt trong máu, giá trị trung bình cũng thay đổi ngay cả khi không tế bào nào đổi cách hoạt động.

Giải trình tự đơn tế bào (single-cell) xóa bỏ việc lấy trung bình đó.

## Khái niệm

### Phương pháp làm gì

Mỗi tế bào được bắt vào một giọt hoặc một giếng riêng, RNA của nó được gắn mã vạch (barcode) riêng cho giọt đó, rồi tất cả được giải trình tự cùng nhau. Sau đó mã vạch phân loại các read về lại từng tế bào. Một thí nghiệm điển hình cho vài nghìn tới vài chục nghìn tế bào, mỗi tế bào có phép đo thưa của vài nghìn gen.

Hai hệ quả xuất hiện ngay lập tức:

- **Bạn khám phá ra loại tế bào chứ không giả định trước.** Phân cụm (clustering) nhóm tế bào theo biểu hiện, rồi mới gán nhãn cụm bằng gen chỉ điểm (marker gen).
- **Mọi phép đo đều nhiễu.** Một gen biểu hiện mức trung bình có thể phát hiện được ở tế bào này và bỏ sót ở tế bào bên cạnh. Kết luận đơn tế bào luôn là về quần thể tế bào, không bao giờ về một tế bào.

### Nó đã tìm ra gì trong lao

**Ở phổi, không phải ở máu.** Esaulova và cộng sự phân tích phổi khỉ mắc bệnh hoạt động và nhiễm tiềm ẩn. Bệnh hoạt động có đặc trưng là dòng plasmacytoid tế bào đuôi gai tràn vào, một quần thể đại thực bào đáp ứng interferon và các đáp ứng T cell hoạt hóa. Nhiễm tiềm ẩn có đặc trưng là một **phân nhóm natural killer cell CD27 dương** tích tụ trong phổi, và chính quần thể đó cũng phát hiện được trong máu người nhiễm lao tiềm ẩn. Đó là một cây cầu từ phổi động vật sang xét nghiệm máu ở người.

**Từng u hạt một.** Gideon và cộng sự đi xa hơn và hỏi: cái gì phân biệt một u hạt diệt được vi khuẩn với một u hạt không diệt được, trong cùng một con vật. Họ kết hợp chụp PET-CT, giải trình tự RNA đơn tế bào và đếm vi khuẩn cho từng u hạt riêng lẻ.

| U hạt nơi vi khuẩn tồn tại dai dẳng | U hạt kiểm soát được vi khuẩn |
| --- | --- |
| Mast cell, tế bào nội mô, nguyên bào sợi, tương bào | T cell type 1 và type 17, T cell dạng gốc, T cell gây độc |
| Miễn dịch type 2 và tín hiệu liền vết thương | Tín hiệu tiền viêm trên nhiều loại tế bào |
| | Hình thành muộn hơn trong quá trình nhiễm và diệt Mtb hiệu quả hơn |

Đây là kết quả khái niệm quan trọng nhất của lĩnh vực này trong những năm gần đây, và chỉ nhìn thấy được ở độ phân giải đơn tế bào: **các u hạt trong cùng một con vật khác nhau**, nên lấy trung bình trên các u hạt, hay trên cả lá phổi, sẽ che mất đúng thứ bạn muốn hiểu.

```media
{"items": [{"kind": "image", "src": "media/macaque-granuloma-scrna.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9122264/", "title": "Các loại tế bào trong 26 u hạt ở phổi khỉ và mối liên quan với tải lượng vi khuẩn", "note": "Phần A: mỗi chấm là một tế bào, các tế bào có biểu hiện gen giống nhau nằm gần nhau. Phần C: mỗi chấm là một u hạt. Tỷ lệ tế bào T và tế bào diệt tự nhiên cao đi cùng tải lượng vi khuẩn thấp (chữ xanh); tỷ lệ tương bào và dưỡng bào cao đi cùng tải lượng cao (chữ đỏ). Đây là tương quan, chưa phải quan hệ nhân quả.", "credit": "Gideon HP et al., Immunity 2022;55:827-846.e10, Figure 2. CC BY 4.0.", "w": 748, "h": 530}]}
```

```case
{"title": "Đọc một kết quả đơn tế bào", "steps": [{"text": "Một đồng nghiệp đưa bạn xem UMAP của tế bào máu từ người mắc lao và nhóm chứng, có một cụm lớn hơn hẳn ở nhóm bệnh. Họ kết luận loại tế bào này được lao hoạt hóa. Bạn hỏi gì trước tiên?", "options": [{"label": "Cụm lớn hơn là do có nhiều tế bào loại đó hơn, hay do mỗi tế bào biểu hiện nhiều hơn", "next": 1, "ok": true}, {"label": "Họ có dùng mười nghìn tế bào không", "next": 2}, {"label": "UMAP có dùng đủ số chiều không", "next": 2}]}, {"text": "Đúng. Kích thước cụm trên UMAP phản ánh số lượng tế bào, không phải mức hoạt hóa. Họ kiểm tra công thức máu và thấy nhóm bệnh có số bạch cầu đơn nhân gấp đôi. Điều đó thay đổi gì?", "options": [{"label": "Phát hiện giờ là về thành phần tế bào, và muốn nói hoạt hóa trên từng tế bào thì phải chứng minh trong nội bộ cụm", "next": 3, "ok": true}, {"label": "Không thay đổi gì, kết luận vẫn đứng vững", "next": 2}]}, {"text": "Chưa phải câu hỏi đầu tiên. Số lượng tế bào và biểu hiện trên mỗi tế bào là hai tuyên bố khác nhau, và kích thước cụm UMAP nói về số lượng.", "options": [{"label": "Quay lại", "next": 0}]}, {"text": "Đúng. Thành phần và hoạt hóa là hai phát hiện riêng, cả hai đều thú vị, nhưng hàm ý sinh học khác nhau và dẫn tới thí nghiệm tiếp theo khác nhau.", "options": []}]}
```

### Tổn thương không phải u hạt

U hạt được chú ý nhiều đến mức dễ quên rằng phần lớn phổi bị bệnh không phải là u hạt. Trong lao sau sơ nhiễm, tổn thương sớm là viêm phổi phế nang chứa đầy đại thực bào bọt. Một nghiên cứu kết hợp hệ phiên mã không gian (spatial transcriptomics), giải trình tự RNA đơn tế bào, chụp ảnh độ phân giải cao và thí nghiệm chức năng trên sinh thiết phổi của bốn người mắc lao đã so sánh hai vùng này ngay trong cùng một lá phổi ([Teles và cộng sự 2026](https://doi.org/10.1038/s41467-026-76814-8)).

Khoảng 45.000 tế bào cho ra 27 loại tế bào, trong đó có năm cụm đại thực bào. Cụm đáng chú ý là **đại thực bào gắn lipid biểu hiện TREM2**, chiếm khoảng 25 đến 30% toàn bộ đại thực bào. Phân tích không gian cho thấy cụm này tập trung ở vùng viêm phổi phế nang, còn lõi u hạt chứa đại thực bào biểu hiện SPP1 và đại thực bào hoạt hóa bởi IFN-gamma.

Hai vùng khác nhau rõ rệt về khả năng diệt khuẩn. Trong bảng 52 gen kháng khuẩn được chọn trước, vùng phế nang chỉ biểu hiện 3 gen, còn lõi u hạt biểu hiện 15 gen. Ngược lại, kháng nguyên lipoarabinomannan và RNA của *M. tuberculosis* lại nhiều hơn ở vùng phế nang. Nói cách khác, **vùng chứa nhiều vi khuẩn nhất lại là vùng có đáp ứng kháng khuẩn yếu nhất**.

Phần thí nghiệm trả lời câu hỏi cơ chế. Trên đại thực bào người nuôi cấy, hai lipid của vi khuẩn là PDIM và acid mycolic tự do làm tăng biểu hiện TREM2 trên khoảng 50 đến 55% tế bào, mạnh hơn cả nhiễm vi khuẩn sống, trong khi lipoarabinomannan và peptidoglycan không làm tăng. Đại thực bào có TREM2 cao và nhiều giọt lipid chứa số vi khuẩn còn sống gấp khoảng hai lần đại thực bào chứng. Xử lý trước bằng 1,25-dihydroxyvitamin D3 làm giảm biểu hiện TREM2 và giảm khoảng 1 log10 số khuẩn lạc vào ngày thứ tư.

Hai giới hạn cần nêu rõ. Nghiên cứu chỉ có bốn người bệnh. Và chương trình phiên mã TREM2 không đặc hiệu cho lao: nó cũng xuất hiện trong bệnh phổi tắc nghẽn mạn tính, xơ phổi, COVID-19 và cả phổi bình thường, nên đây là một trạng thái đại thực bào dùng chung chứ không phải dấu ấn của lao.

## Trong thực tế

- **Hỏi mẫu số là gì.** Một loại tế bào chiếm 10% mẫu ở người bệnh và 5% ở người khỏe là đã tăng gấp đôi về tỷ lệ, điều đó có thể nghĩa là nó tăng lên hoặc thứ khác giảm đi.
- **Coi nhãn cụm là giả thuyết.** Nhãn đến từ gen chỉ điểm do con người chọn. Một cụm được gán nhãn "đại thực bào" ở bài báo này có thể được gán "tế bào có nguồn gốc bạch cầu đơn nhân" ở bài khác.
- **Dùng pseudobulk khi làm thống kê.** Muốn so sánh giữa các nhóm, hãy cộng dồn count trong từng loại tế bào cho từng người, rồi kiểm định giữa các người. Kiểm định trên hàng nghìn tế bào từ vài người sẽ thổi phồng ý nghĩa thống kê, vì các tế bào từ cùng một người không độc lập.
- **Mẫu tươi hay mẫu đông lạnh rất quan trọng.** Quá trình phân tách mô giết chết một số loại tế bào nhiều hơn các loại khác; riêng bạch cầu trung tính sống sót rất kém, điều này khá bất tiện với một bệnh mà chữ ký máu lại do bạch cầu trung tính dẫn dắt.

## Ý chính

- Giải trình tự đơn tế bào thay một giá trị trung bình quần thể bằng hàng nghìn phép đo trên từng tế bào, tách được thành phần tế bào khỏi mức hoạt hóa của mỗi tế bào.
- Ở phổi khỉ, bệnh hoạt động có plasmacytoid tế bào đuôi gai và đại thực bào đáp ứng interferon; nhiễm tiềm ẩn có phân nhóm NK CD27 dương, cũng tìm thấy trong máu người.
- Gideon và cộng sự cho thấy các u hạt trong cùng một con vật khác nhau: kiểm soát gắn với T cell type 1, type 17 và T cell gây độc, còn tồn tại dai dẳng gắn với mast cell, nguyên bào sợi và chương trình liền vết thương type 2.
- Thống kê phải làm giữa các cá thể, không phải giữa các tế bào, và bạch cầu trung tính bị thiếu hụt trong phần lớn dữ liệu đơn tế bào.
- Hệ phiên mã không gian cho thấy vùng viêm phổi phế nang chứa nhiều vi khuẩn nhất nhưng biểu hiện ít gen kháng khuẩn nhất, ngược với lõi u hạt.
- Lipid PDIM và acid mycolic của vi khuẩn cảm ứng TREM2 trên đại thực bào người, và đại thực bào TREM2 cao chứa nhiều vi khuẩn sống hơn.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| UMAP | Bản đồ các tế bào | Một phép chiếu hai chiều để nhìn; khoảng cách giữa các cụm ở xa nhau ít mang ý nghĩa |
| Cụm (cluster) | Một loại tế bào | Một nhóm tế bào có biểu hiện giống nhau, sau đó được con người gán nhãn |
| Pseudobulk | Lấy trung bình làm mất ý nghĩa | Cộng dồn count theo từng loại tế bào và từng người, để đơn vị phân tích là người |

## Đọc thêm

- Esaulova E và cộng sự. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Gideon HP và cộng sự. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)
- McCaffrey EF và cộng sự. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022 (correction: *Nat Immunol* 2022;23:814). [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Teles RMB và cộng sự. Identification of a spatially organized TREM2-associated permissive macrophage niche in human pulmonary tuberculosis alveolar pneumonia. *Nat Commun* 2026. [PMID 42875426](https://pubmed.ncbi.nlm.nih.gov/42875426/) · [DOI](https://doi.org/10.1038/s41467-026-76814-8) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13669344/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Zhan Y và cộng sự. Single-cell RNA sequencing in tuberculosis: Application and future perspectives. *Chin Med J (Engl)* 2025. [PMID 39111829](https://pubmed.ncbi.nlm.nih.gov/39111829/) · [DOI](https://doi.org/10.1097/CM9.0000000000003095) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12273648/)
- Zeng Y và cộng sự. Single-cell sequencing: Current applications in various tuberculosis specimen types. *Cell Prolif* 2024. [PMID 38956399](https://pubmed.ncbi.nlm.nih.gov/38956399/) · [DOI](https://doi.org/10.1111/cpr.13698) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11533074/)
