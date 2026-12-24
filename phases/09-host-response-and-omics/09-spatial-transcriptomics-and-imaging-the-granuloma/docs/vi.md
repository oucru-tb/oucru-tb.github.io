# Phiên mã không gian và chụp hình u hạt (granuloma)

> U hạt (granuloma) không phải một túi tế bào, mà là cấu trúc trong đó vị trí quyết định số phận.

**Giai đoạn:** 09 Đáp ứng ký chủ và omics
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 03-03
**Thời gian:** ~55 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mọi phương pháp cho tới đây đều phá hủy mô. RNA máu, protein huyết tương, tế bào đơn đã tách rời: tất cả đều vứt bỏ đúng thứ làm nên một u hạt (granuloma), đó là sự sắp xếp. U hạt không phải một túi tế bào. Đây là cấu trúc trong đó vị trí quyết định số phận.

Các phương pháp không gian giữ lại tấm bản đồ.

## Khái niệm

### Hai họ phương pháp

| Họ | Ví dụ | Cho ra gì |
| --- | --- | --- |
| Phiên mã không gian (spatial transcriptomics) | Visium, GeoMx, MERFISH, Xenium | RNA của nhiều gen kèm tọa độ; độ phân giải từ chấm 55 micromet tới từng phân tử |
| Chụp hình đa dấu ấn | MIBI-TOF, CyCIF, CODEX, imaging mass cytometry | 20 đến 60 protein trên cùng một lát cắt mô, ở độ phân giải đơn tế bào |

### Chụp hình đã tìm thấy gì trong u hạt người

McCaffrey và cộng sự dùng MIBI-TOF để chụp **37 protein** trên mô của người mắc lao hoạt động, và dựng một atlas lập bản đồ **19 phân nhóm tế bào trên 8 vi môi trường không gian**.

Phát hiện trung tâm là một **vi môi trường cạn kiệt IFN-gamma**, giàu:

- TGF-beta
- T cell điều hòa
- tế bào dòng tủy IDO1 dương, PD-L1 dương

Nói cách khác, một vùng đang tích cực ức chế miễn dịch, nằm ngay trong một tổn thương mà sách giáo khoa mô tả là nơi miễn dịch bảo vệ do IFN-gamma dẫn dắt. Sau đó tác giả cho thấy chính các xu hướng điều hòa miễn dịch đó cũng xuất hiện trong phân tích gộp (meta-analysis) transcriptomics máu ngoại vi, và **biểu hiện PD-L1 gắn với tiến triển thành lao hoạt động và với đáp ứng điều trị**.

Đó là mô thức đáng chú ý: một phát hiện không gian trong mô, được khẳng định thành tín hiệu đo được trong máu. Mô cho biết cần tìm gì; máu mới là thứ lấy mẫu được.

```media
{"items": [{"kind": "image", "src": "media/mibi-human-granuloma.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8810384/", "title": "Một u hạt lao ở người chụp bằng MIBI-TOF", "note": "Phần b: cùng một u hạt, mỗi ô nhỏ là một protein. PD-L1 tập trung cùng vùng với CD11c và CD206, là các dấu ấn dòng tủy. Phần d: mỗi tế bào được tô màu theo loại, đại thực bào (cam) ở giữa và tế bào T CD4 (xanh lam) ở phía ngoài.", "credit": "McCaffrey EF et al., Nat Immunol 2022;23:318-329, Figure 1. CC BY 4.0. Đã cắt, chỉ lấy phần b, d.", "w": 389, "h": 432}]}
```

### Vì sao vị trí quan trọng về mặt cơ chế

Một vi khuẩn ở trung tâm hoại tử bã đậu đối mặt với oxy thấp, pH thấp và rất ít tế bào miễn dịch. Cũng vi khuẩn ấy cách đó 200 micromet lại bị bao quanh bởi đại thực bào đã hoạt hóa. Ở bài 02-08, hai môi trường đó tạo ra sinh lý vi khuẩn khác nhau và tính nhạy cảm thuốc khác nhau; ở bài 13-07 chúng tạo ra mức thấm thuốc khác nhau. Vị trí không phải thứ trang trí.

### Tự nhìn thấy nó

**CyCIF Tuberculosis Granulomas Atlas** công bố ảnh đa dấu ấn của u hạt lao ở người mà bạn có thể kéo và phóng to ngay trên trình duyệt, theo từng kênh màu. Đi qua một tổn thương, bật tắt từng dấu ấn, dạy bạn về tổ chức của u hạt trong hai mươi phút nhiều hơn cả một trang mô tả.

- [CyCIF TB Granulomas Atlas (2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022)

**Một hoạt động.** Mở atlas, chọn một u hạt, và trả lời ba câu: trung tâm hoại tử ở đâu, T cell nằm ở đâu so với trung tâm đó, và có vùng nào mà dấu ấn đại thực bào và dấu ấn T cell chồng lên nhau không? Hãy viết ra điều bạn dự đoán trước khi nhìn.

```reveal
[
 {"q": "Vì sao từ một nghiên cứu chụp hình mô lại rút ra được xét nghiệm máu?", "a": "Vì công việc trên mô xác định phân tử và trạng thái tế bào nào mới quan trọng. Nhóm McCaffrey tìm ra một chương trình điều hòa miễn dịch trong u hạt rồi chứng minh chính các xu hướng đó, gồm cả PD-L1, phát hiện được trong transcriptome máu."},
 {"q": "Vì sao một vùng cạn kiệt IFN-gamma lại gây bất ngờ?", "a": "Vì hoạt hóa đại thực bào do IFN-gamma dẫn dắt là cơ chế bảo vệ kinh điển trong lao. Tìm thấy một vùng bị điều hòa và ức chế ngay trong tổn thương cho thấy u hạt chứa cả chân phanh, không chỉ chân ga."}
]
```

### Chọn nền tảng nào

[Oh 2026](https://doi.org/10.3390/vaccines14020158) so sánh các nền tảng phiên mã không gian đang dùng trong nghiên cứu bệnh nhiễm trùng:

| Nền tảng | Độ phân giải | Số gen đọc được |
| --- | --- | --- |
| Visium | Chấm 55 micromet; bản HD khoảng 2 micromet | Toàn bộ hệ phiên mã |
| GeoMx | Vùng do người chọn | Bảng gen lớn |
| MERFISH | Dưới mức tế bào | Bảng gen đã chọn |
| Xenium | Định vị phân tử ở mức 200 đến 300 nanomet | Bảng gen đã chọn |
| CosMx | Dưới mức tế bào | Khoảng 6.000 RNA |

Sự đánh đổi rất rõ. Phương pháp dựa trên giải trình tự đọc được toàn bộ hệ phiên mã nhưng mỗi chấm chứa nhiều tế bào, thường từ 1 đến 10 tế bào. Phương pháp dựa trên chụp hình đạt mức từng tế bào nhưng chỉ đọc những gen đã chọn trước.

Vì vậy, câu hỏi quyết định lựa chọn:

- Cần biết **có gì** trong tổn thương: chọn phương pháp giải trình tự.
- Đã biết cần tìm gì và cần biết **tế bào nào** biểu hiện: chọn phương pháp chụp hình.

### Khâu mô học quyết định chất lượng dữ liệu

RNA trong mô phân hủy nhanh, và khối mô cố định formalin vùi paraffin thường bị phân mảnh. Oh khuyến cáo cố định formalin trong khoảng 1 đến 2 ngày rồi vùi ngay. Với mẫu từ người mắc lao, mô phải được xử lý trong điều kiện an toàn sinh học phù hợp, và chính yêu cầu này làm thời gian cố định dễ kéo dài hơn mức tối ưu.

Trước khi chạy cả mẻ, nên đo chỉ số toàn vẹn RNA trên một lát cắt thử. Mô hoại tử là loại mô khó nhất, mà trung tâm bã đậu lại là nơi ta muốn đọc nhất.

### Các nghiên cứu không gian đã cho thấy gì

- Trung tâm hoại tử thiếu oxy chứa các đại thực bào mang chương trình ức chế miễn dịch, bao quanh là vành tế bào T sản xuất interferon gamma.
- Một phân nhóm đại thực bào mang dấu ấn SPP1 tạo thành lớp đồng tâm quanh vùng hoại tử, được xem là nhóm tổ chức cấu trúc u hạt.
- [Lawrence và Tan 2025](https://doi.org/10.1021/acsinfecdis.4c00840) tổng hợp các nghiên cứu hình ảnh và nêu rằng u hạt của cùng một người bệnh cũng khác nhau. Trong một nghiên cứu trên mô của 14 người, tỷ lệ các quần thể tế bào miễn dịch thay đổi rất nhiều giữa các u hạt, có tổn thương giàu tế bào B, có tổn thương giàu tế bào T.

### Vì sao vị trí quyết định cả hiệu quả thuốc

Lawrence và Tan nhấn mạnh hệ quả điều trị của tổ chức không gian:

- Vi khuẩn trong vùng bã đậu ít nhân lên, nên isoniazid, vốn tác động lên vi khuẩn đang chia, kém hiệu quả ở đó.
- Pyrazinamide hoạt động trong môi trường acid.
- Bedaquiline và moxifloxacin thấm kém vào trung tâm bã đậu, nên nồng độ thuốc đến được vi khuẩn thấp hơn nồng độ trong máu.

Nói cách khác, cùng một liều thuốc tạo ra áp lực khác nhau ở những vị trí cách nhau vài trăm micromet trong cùng một tổn thương.

### Đọc một bài báo dùng phương pháp không gian

1. Số mẫu là bao nhiêu người bệnh, bao nhiêu u hạt? Nhiều nghiên cứu chỉ có vài người.
2. Nếu dùng chấm chứa nhiều tế bào, "loại tế bào" là kết quả ước lượng bằng thuật toán giải chập, không phải quan sát trực tiếp.
3. Lát cắt được lấy ở mặt phẳng nào của tổn thương? Một lát cắt lệch tâm sẽ không thấy vùng hoại tử.
4. Mô lấy từ đâu: phẫu thuật cắt bỏ, sinh thiết chẩn đoán hay tử thiết? Ba nguồn này tương ứng với ba giai đoạn bệnh khác nhau.
5. Kết quả có được kiểm chứng bằng một phương pháp thứ hai không?

## Trong thực tế

- **Kiểm tra độ phân giải.** Một chấm 55 micromet chứa nhiều tế bào, nên "loại tế bào" của Visium là một ước lượng giải chập (deconvolution), không phải một quan sát.
- **Kiểm tra panel.** Chụp hình chỉ thấy những gì bạn đã nhuộm, với mọi hạn chế đã mô tả ở bài 09-05.
- **Tự phát huỳnh quang và chất lượng mô chi phối rất nhiều.** Khối mô cố định formalin lưu trữ thay đổi rất lớn, và mô hoại tử là trường hợp tệ nhất.
- **Lấy mẫu cả tổn thương.** Một lát cắt qua u hạt là lát hai chiều của một cấu trúc ba chiều; cắt theo mặt phẳng nào sẽ quyết định bạn nhìn thấy gì.

## Ý chính

- Phương pháp không gian giữ lại đúng đặc điểm mà việc tách rời tế bào phá hủy: mỗi tế bào đã nằm ở đâu.
- Chụp MIBI-TOF 37 protein trên mô lao người đã lập bản đồ 19 phân nhóm tế bào trên 8 vi môi trường.
- Một vi môi trường then chốt cạn kiệt IFN-gamma và giàu TGF-beta, T cell điều hòa và tế bào dòng tủy IDO1 dương PD-L1 dương, cho thấy có điều hòa miễn dịch tích cực ngay trong tổn thương.
- Chính các xu hướng điều hòa miễn dịch đó phát hiện được trong máu, và PD-L1 gắn với tiến triển bệnh và với đáp ứng điều trị.
- Atlas CyCIF cho phép bạn khám phá trực tiếp ảnh u hạt người.
- Chấm chứa nhiều tế bào nên "loại tế bào" của phương pháp giải trình tự là ước lượng, không phải quan sát trực tiếp.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là |
| --- | --- | --- |
| Phiên mã không gian (spatial transcriptomics) | Chụp hình RNA | Đo RNA mà vẫn giữ tọa độ, độ phân giải từ chấm nhiều tế bào tới từng phân tử |
| Vi môi trường (microenvironment) | Một vùng của tổn thương | Một vùng lân cận được định nghĩa bằng thống kê, có thành phần tế bào đặc trưng |
| Giải chập (deconvolution) | Phân tích | Ước lượng những loại tế bào nào tạo nên một phép đo gộp nhiều tế bào, dựa trên bộ dữ liệu tham chiếu |

## Đọc thêm

- McCaffrey EF và cộng sự. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022 (correction: *Nat Immunol* 2022;23:814). [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Gideon HP và cộng sự. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)
- Esaulova E và cộng sự. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Oh T. Advances in Spatial Transcriptomics for Infectious Disease Research: Insight for Vaccine Development. *Vaccines (Basel)* 2026. [PMID 41746079](https://pubmed.ncbi.nlm.nih.gov/41746079/) · [DOI](https://doi.org/10.3390/vaccines14020158) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12944962/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Lawrence AE, Tan S. Building Spatiotemporal Understanding of Mycobacterium tuberculosis-Host Interactions. *ACS Infect Dis* 2025. [PMID 39847659](https://pubmed.ncbi.nlm.nih.gov/39847659/) · [DOI](https://doi.org/10.1021/acsinfecdis.4c00840) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11828672/)
