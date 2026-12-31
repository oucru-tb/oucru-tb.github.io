# Phát hiện có máy tính hỗ trợ trên phim X quang ngực

> Một điểm số trên phim, một ngưỡng do chương trình đặt ra, và mọi hệ quả từ cả hai.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 09-05
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Chụp X quang ngực là công cụ sàng lọc lâu đời nhất trong bệnh lao và vẫn thuộc nhóm hữu ích nhất. Hạn chế của nó chưa bao giờ nằm ở tấm phim; hạn chế là phải có người đọc, mà ở hầu hết nơi gánh nặng cao thì không đủ người đọc được.

Phần mềm phát hiện có máy tính hỗ trợ đọc tấm phim và trả về một con số.

## Khái niệm

### Phần mềm làm gì

Một mô hình học sâu được huấn luyện trên phim X quang đã gán nhãn trả về **điểm bất thường**, thường từ 0 đến 100, thể hiện mức độ hình ảnh giống với bệnh lao. Chương trình chọn một **ngưỡng**: trên ngưỡng thì người bệnh được làm xét nghiệm phân tử khẳng định, dưới ngưỡng thì không.

Chính ngưỡng, chứ không phải mô hình, quyết định công cụ làm được gì trong thực tế. Ngưỡng thấp bắt được nhiều ca bệnh hơn và gửi nhiều người đi xét nghiệm hơn; ngưỡng cao tiết kiệm xét nghiệm và bỏ sót nhiều hơn. Đây cũng là logic sàng lọc phân loại của bài 07-06, với cùng hệ quả: công cụ phải được hiệu chỉnh theo mục đích của chương trình, chứ không có sẵn một thiết lập đúng duy nhất.

```media
{"items": [{"kind": "image", "src": "media/cad-heatmap.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13649030/", "title": "Kết quả của phần mềm trên một phim X-quang ngực có điểm bất thường 95", "note": "Vùng đỏ và vàng là nơi phần mềm cho là bất thường nhất. Bản đồ màu giúp người đọc phim biết cần nhìn vào đâu, nhưng không cho biết nguyên nhân. Điểm cao là lý do để làm xét nghiệm khẳng định, không phải là chẩn đoán lao.", "credit": "Yonally Phillips E et al., PLOS Glob Public Health 2026;6:e0007429, Figure 2. CC BY 4.0.", "w": 1043, "h": 1161}]}
```

### WHO đứng ở đâu

Một bài tổng quan cập nhật dựa trên tài liệu chính sách của WHO, các sáng kiến thẩm định độc lập và các nghiên cứu công bố từ 2010 đến 2026 tóm tắt quan điểm hiện nay ([Nguyen 2026](https://doi.org/10.3390/diagnostics16081127)): phát hiện có máy tính hỗ trợ trên phim X quang ngực là **ứng dụng trí tuệ nhân tạo trưởng thành nhất trong bệnh lao** và được WHO khuyến cáo cho sàng lọc và phân loại ở người **từ 15 tuổi trở lên**, trong những bối cảnh cụ thể.

Qua các nghiên cứu, độ nhạy của phần mềm **tương đương người đọc phim**. Nhưng hiệu năng thay đổi theo sản phẩm, theo quần thể và theo điều kiện chụp, nên **hiệu chỉnh ngưỡng tại chỗ là việc bắt buộc** chứ không phải tùy chọn. Một ngưỡng hiệu quả trong cuộc điều tra tỷ lệ mắc ở nước này không chuyển sang được phòng khám ở nước khác.

### Vì sao con số của nhà sản xuất thường cao hơn thực tế

Bài tổng quan nói thẳng về vấn đề phương pháp: nhiều nghiên cứu dùng bộ dữ liệu được tuyển chọn hoặc làm giàu, không phản ánh phổ bệnh của một quần thể sàng lọc thường quy. Bộ dữ liệu do nhà sản xuất xây dựng có thể chứa tỷ lệ cao hơn những ca bệnh rõ trên phim, hoặc ảnh chụp trong điều kiện tối ưu, khiến độ chính xác báo cáo bị thổi phồng. Thiên lệch phổ bệnh và thiết kế bệnh chứng là hai nguyên nhân được nêu tên.

Đó là lý do thẩm định độc lập quan trọng. Một nền tảng thẩm định độc lập dùng phim X quang thực tế từ nhiều nước thu nhập thấp và trung bình có thể so sánh nhiều sản phẩm trong cùng điều kiện, hỗ trợ phân tích theo từng phân nhóm, và cung cấp bằng chứng tái lập được cho việc mua sắm và quản lý phiên bản.

### Triển khai thực tế mang lại gì

Kinh nghiệm từ các nước thu nhập thấp và trung bình khả quan và cụ thể ([Vijayan 2026](https://doi.org/10.1093/bjro/tzag007)). X quang ngực hoạt động tốt như một công cụ sàng lọc phân loại, nhiều mô hình đã làm tăng số ca phát hiện ở nơi gánh nặng cao, và việc áp dụng phần mềm cải thiện cả độ chính xác chẩn đoán lẫn thời gian trả kết quả. Một điểm đáng chú ý: phần mềm nhận diện tổn thương trên phim **bất kể người bệnh có triệu chứng hay không**, và đó là cách phát hiện bệnh dưới lâm sàng (bài 11-02).

Cơ hội rộng hơn là một luồng khám thống nhất: một phim X quang ngực được đọc cho nhiều bệnh lý lồng ngực cùng lúc, kèm chuyển tiếp đúng tuyến chăm sóc cho từng bệnh, và cách này vững hơn về mặt kinh tế so với một chương trình chỉ dành riêng cho bệnh lao.

```media
{"items": [{"kind": "image", "src": "media/cad-threshold-tradeoff.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13114820/", "title": "Chọn ngưỡng: độ nhạy (đường liền) và số xét nghiệm khẳng định cần làm (đường đứt)", "note": "Khi nâng ngưỡng, số xét nghiệm khẳng định giảm nhưng số ca bệnh phát hiện được cũng giảm. Đây là đường cong minh họa, không phải số liệu của một phần mềm cụ thể.", "credit": "Nguyen HTT et al., Diagnostics (Basel) 2026;16:1127, Figure 1. CC BY 4.0.", "w": 718, "h": 381}]}
```

### Quản trị

Bài tổng quan chuyển các nguyên tắc của WHO thành một bảng kiểm mà mọi chương trình đều phải trả lời được:

- Xác định mục đích sử dụng, quần thể đích và vai trò lâm sàng của công cụ.
- Bảo đảm có người giám sát và chịu trách nhiệm cho những quyết định dựa trên công cụ.
- Dùng công cụ đã được thẩm định độc lập, và kiểm chứng tại chỗ.
- Theo dõi hiệu năng theo từng phân nhóm, để bảo đảm công bằng.
- Bảo vệ dữ liệu cá nhân và xác định rõ quyền sở hữu dữ liệu.
- Lập kế hoạch cho tính bền vững, cập nhật phiên bản và giám sát sau khi đưa vào sử dụng.

Cập nhật phiên bản đáng được nhấn mạnh. Nhà sản xuất có thể thay đổi mô hình, và một ngưỡng đã hiệu chỉnh theo phiên bản cũ có thể không còn mang ý nghĩa như trước.

### Các phương thức khác

Phân tích hình ảnh cắt lớp vi tính, đọc siêu âm tại chỗ, phân tích âm thanh ho và tiếng nghe ống, các mô hình nguy cơ lâm sàng và dự đoán kháng thuốc từ hệ gen đều đang được phát triển. Đánh giá của bài tổng quan giống nhau với tất cả: hứa hẹn nhưng không đồng nhất, và phần lớn còn cần thẩm định độc lập và đánh giá tiến cứu.

### Một đánh giá triển khai thực tế ở Tanzania

Những con số trong bài báo thẩm định là một chuyện, còn phần mềm hoạt động ra sao trong chương trình thường quy lại là chuyện khác. Một phân tích hồi cứu trên dữ liệu sàng lọc của 11.923 người tại các xe lưu động của Tanzania cho thấy khoảng cách đó ([Mzurikwao và cộng sự 2026](https://doi.org/10.1186/s12879-026-13460-x)). Các xe này được trang bị máy X quang kỹ thuật số, phần mềm CAD4TB phiên bản 6 và máy GeneXpert, và GeneXpert được chương trình dùng làm xét nghiệm khẳng định trên thực địa.

**Phần lớn phát hiện của nghiên cứu không nói về thuật toán mà nói về quy trình.** Theo quy trình dự kiến, kỹ thuật viên đọc phim trước, đối chiếu với phần mềm, rồi chỉ gửi ca nghi ngờ đi làm GeneXpert. Thực tế khác hẳn: một xe không ghi kết quả đọc phim vào sổ, hai xe khác gửi toàn bộ người đến sàng lọc đi làm GeneXpert bất kể phim và điểm số nói gì. Dữ liệu còn chứa cả điểm âm, tương ứng với những ảnh không phải phim X quang ngực đã bị tải nhầm vào phần mềm.

**So sánh người đọc phim với xét nghiệm khẳng định cho thấy vì sao cần công cụ hỗ trợ.** Ở hai xe có đủ cả ba loại dữ liệu, kỹ thuật viên gắn nhãn nghi ngờ cho 818 người, trong đó chỉ 15 người có GeneXpert dương. Tính trên tổng số người được sàng lọc ở hai xe này, người đọc phim gắn nhãn nghi ngờ cho 12 phần trăm, phần mềm ở mức điểm 30 gắn nhãn cho 0,63 phần trăm, còn tỷ lệ GeneXpert dương là 0,69 phần trăm. Người đọc ở đây là kỹ thuật viên X quang có kinh nghiệm, không phải bác sĩ chẩn đoán hình ảnh, và chính nhóm tác giả nêu điều đó như một phần của bối cảnh.

**Ngưỡng tạo ra khác biệt đúng như lý thuyết dự đoán.** Với ngưỡng mặc định 50 của nhà sản xuất, 8 trong 47 ca GeneXpert dương nằm dưới ngưỡng. Với ngưỡng 30, số ca dương nằm trên ngưỡng là 43 trên 47, tức 91,5 phần trăm.

**Nhưng nghiên cứu này không cho phép kết luận ngưỡng nào đúng, và nhóm tác giả nói rõ như vậy.** Vì GeneXpert không được làm cho tất cả mọi người theo cùng một quy tắc, mẫu nghiên cứu mắc sai lệch do xác minh không đồng nhất (verification bias), không dựng được đường cong ROC không thiên lệch, và không tính được độ nhạy hay độ đặc hiệu. Tổng số ca khẳng định chỉ là 47, quá ít để một con số hiệu năng đứng vững. Nhóm tác giả xếp bài báo của mình vào loại đánh giá triển khai, không phải nghiên cứu độ chính xác chẩn đoán, và khuyến nghị một nghiên cứu tiến cứu tuân thủ quy trình để đặt ngưỡng quốc gia.

Đây là điều cần rút ra cho người đọc tài liệu về công cụ mới: chất lượng dữ liệu thường quy quyết định có trả lời được câu hỏi hay không, và một nghiên cứu mô tả trung thực giới hạn của mình vẫn hữu ích, miễn là không bị trích dẫn như thể nó đã chứng minh một ngưỡng.

## Trong thực tế

Một chương trình mua sản phẩm được quảng cáo độ nhạy 95% và triển khai với ngưỡng mặc định của nhà sản xuất.

Có hai giả định không an toàn trong câu trên. Con số 95% nhiều khả năng đến từ một bộ dữ liệu làm giàu với nhiều ca bệnh rõ hơn so với một quần thể sàng lọc thực tế, và ngưỡng mặc định được hiệu chỉnh cho một mức tỷ lệ mắc khác. Chương trình cần hiệu chỉnh ngưỡng trên chính phim của mình, đối chiếu với chính xét nghiệm khẳng định của mình, theo dõi hiệu năng theo tuổi và giới, và hiệu chỉnh lại sau mỗi lần cập nhật phiên bản.

## Ý chính

- Phát hiện có máy tính hỗ trợ trả về một điểm bất thường, và ngưỡng mà chương trình chọn quyết định công cụ làm được gì.
- WHO khuyến cáo dùng cho sàng lọc và phân loại ở người từ 15 tuổi trở lên trong những bối cảnh cụ thể; đây là ứng dụng trí tuệ nhân tạo trưởng thành nhất trong bệnh lao.
- Độ nhạy tương đương người đọc phim, nhưng thay đổi theo sản phẩm, quần thể và điều kiện chụp, nên phải hiệu chỉnh tại chỗ.
- Bộ dữ liệu của nhà sản xuất được làm giàu ca bệnh rõ làm độ chính xác báo cáo bị thổi phồng; thẩm định độc lập trên ảnh thực tế là cách khắc phục.
- Triển khai ở các nước thu nhập thấp và trung bình đã tăng số ca phát hiện, rút ngắn thời gian trả kết quả, và phát hiện được bệnh bất kể có triệu chứng hay không.
- Trong một đánh giá triển khai ở Tanzania, kỹ thuật viên gắn nhãn nghi ngờ cho 818 người nhưng chỉ 15 người có xét nghiệm khẳng định dương.
- Ngưỡng mặc định 50 bỏ sót 8 trong 47 ca khẳng định dương, còn ngưỡng 30 giữ lại 43 trong 47 ca.
- Khi xét nghiệm khẳng định không được làm theo cùng một quy tắc cho mọi người, không tính được độ nhạy và độ đặc hiệu, nên không thể chốt ngưỡng từ dữ liệu đó.

## Tự kiểm tra

```quiz
[
 {"q": "Điều gì quyết định phần mềm phát hiện có máy tính hỗ trợ làm được gì trong một chương trình?", "options": ["Kiến trúc và số lớp của mạng nơ-ron", "Ngưỡng được chọn cho điểm bất thường", "Tay nghề của kỹ thuật viên chụp phim", "Độ chính xác mà nhà sản xuất công bố"], "answer": 1, "explain": "Ngưỡng thấp bắt được nhiều ca hơn và gửi nhiều người đi xét nghiệm hơn; ngưỡng cao tiết kiệm xét nghiệm và bỏ sót nhiều hơn."},
 {"q": "WHO khuyến cáo dùng phát hiện có máy tính hỗ trợ cho đối tượng nào?", "options": ["Mọi lứa tuổi, kể cả trẻ nhỏ, trong mọi hoàn cảnh", "Người từ 15 tuổi trở lên, để sàng lọc và phân loại", "Chỉ người đã có triệu chứng nghi lao rõ rệt", "Chỉ người sống ở nơi có tỷ lệ mắc lao thấp"], "answer": 1, "explain": "Đây là ứng dụng trí tuệ nhân tạo trưởng thành nhất trong bệnh lao, với độ nhạy tương đương người đọc phim."},
 {"q": "Vì sao các con số độ chính xác do nhà sản xuất công bố thường cao hơn thực tế?", "options": ["Phần mềm được viết kém nên chạy sai trên máy thực tế", "Ca bệnh trong dữ liệu tuyển chọn rõ hơn so với thực tế", "Các bác sĩ chẩn đoán hình ảnh thường bất đồng với nhau", "Ảnh chụp ngoài thực tế quá nhỏ để phần mềm đọc được"], "answer": 1, "explain": "Thiên lệch phổ bệnh và thiết kế bệnh chứng là hai vấn đề được nêu tên; thẩm định độc lập trên ảnh thực tế là cách khắc phục."},
 {"q": "Vì sao phải hiệu chỉnh lại ngưỡng sau khi nhà sản xuất cập nhật phiên bản?", "options": ["Vì quy định bắt buộc phải làm lại mỗi năm một lần", "Vì mô hình đã đổi, ngưỡng cũ có thể mang nghĩa khác", "Vì phim chụp bằng máy mới có độ phân giải cao hơn", "Vì ngưỡng tự mất hiệu lực sau một thời gian sử dụng"], "answer": 1, "explain": "Giám sát sau khi đưa vào sử dụng và quản lý phiên bản nằm trong bảng kiểm quản trị dựa trên nguyên tắc của WHO."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Điểm bất thường", "back": "Con số mà hệ thống phát hiện có máy tính hỗ trợ trả về cho một phim X quang ngực, thể hiện mức độ hình ảnh giống với bệnh lao."},
 {"front": "Hiệu chỉnh ngưỡng", "back": "Chọn mức điểm mà trên đó người bệnh được gửi đi xét nghiệm khẳng định. Phải làm tại chỗ, vì hiệu năng thay đổi theo quần thể và điều kiện chụp."},
 {"front": "Thiên lệch phổ bệnh", "back": "Bộ dữ liệu chứa nhiều ca bệnh rõ hơn so với quần thể sẽ dùng xét nghiệm, làm độ chính xác báo cáo bị thổi phồng."},
 {"front": "Thẩm định độc lập", "back": "Đánh giá nhiều sản phẩm trên ảnh thực tế trong cùng điều kiện, do bên thứ ba ngoài nhà sản xuất thực hiện. Hỗ trợ mua sắm và quản lý phiên bản."},
 {"front": "Giám sát sau khi đưa vào sử dụng", "back": "Theo dõi công cụ đã triển khai theo thời gian, kể cả sau khi cập nhật phiên bản, vì thay đổi mô hình có thể làm thay đổi ý nghĩa của ngưỡng đã hiệu chỉnh."}
]
```

## Đọc thêm

- Nguyen HTT và cộng sự. Artificial Intelligence for Tuberculosis Screening and Detection: From Evidence to Policy and Implementation. *Diagnostics (Basel)* 2026. [PMID 42072753](https://pubmed.ncbi.nlm.nih.gov/42072753/) · [DOI](https://doi.org/10.3390/diagnostics16081127)
- Vijayan S và cộng sự. Artificial intelligence-assisted chest X-ray for tuberculosis case finding in low- and middle-income countries: implementation experiences and impact. *BJR Open* 2026. [PMID 41908062](https://pubmed.ncbi.nlm.nih.gov/41908062/) · [DOI](https://doi.org/10.1093/bjro/tzag007)
- Mzurikwao D và cộng sự. Artificial intelligence on chest X-ray for tuberculosis screening in Tanzania: a multicentre evaluation. *BMC Infect Dis* 2026. [PMID 42070033](https://pubmed.ncbi.nlm.nih.gov/42070033/) · [DOI](https://doi.org/10.1186/s12879-026-13460-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13289455/)
