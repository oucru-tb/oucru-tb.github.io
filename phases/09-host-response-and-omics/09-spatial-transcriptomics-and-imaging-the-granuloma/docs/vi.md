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

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Oh T. Advances in Spatial Transcriptomics for Infectious Disease Research: Insight for Vaccine Development. *Vaccines (Basel)* 2026. [PMID 41746079](https://pubmed.ncbi.nlm.nih.gov/41746079/) · [DOI](https://doi.org/10.3390/vaccines14020158) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12944962/)
- Lawrence AE, Tan S. Building Spatiotemporal Understanding of Mycobacterium tuberculosis-Host Interactions. *ACS Infect Dis* 2025. [PMID 39847659](https://pubmed.ncbi.nlm.nih.gov/39847659/) · [DOI](https://doi.org/10.1021/acsinfecdis.4c00840) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11828672/)
