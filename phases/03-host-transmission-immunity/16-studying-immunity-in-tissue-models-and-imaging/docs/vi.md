# Nghiên cứu miễn dịch trong mô: mô hình và hình ảnh

> Máu cho thấy những gì đang đi qua. Mô cho thấy nơi cuộc chiến thực sự diễn ra.

**Giai đoạn:** 03 Vật chủ, lây truyền và miễn dịch
**Loại bài:** Kiến thức
**Bài cần học trước:** 03-03
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Phần lớn nghiên cứu miễn dịch lao ở người dùng máu, vì dễ lấy. Nhưng vi khuẩn sống trong phổi, bên trong các granuloma (u hạt) có "khu phố tế bào" khác nhau giữa các tổn thương. Để hiểu cơ chế bảo vệ và tổn thương, cần các mô hình và phương pháp nhìn vào bên trong mô. Mỗi cách có điểm mạnh và điểm mù riêng.

## Khái niệm

| Mô hình | Điểm mạnh | Hạn chế |
| --- | --- | --- |
| Ấu trùng cá ngựa vằn nhiễm *M. marinum* | Trong suốt; quan sát granuloma hình thành trực tiếp; công cụ di truyền ([Pagán & Ramakrishnan 2018](https://doi.org/10.1146/annurev-immunol-032712-100022)) | Tác nhân và vật chủ khác; không có phổi |
| Chuột | Rẻ, nhiều công cụ di truyền và thuốc thử | Các dòng phổ biến không tạo granuloma hoại tử giống người |
| Linh trưởng (khỉ macaque) | Phổ bệnh và granuloma giống người; theo dõi được từng tổn thương ([Lin 2014](https://doi.org/10.1038/nm.3412); [Darrah 2020](https://doi.org/10.1038/s41586-019-1817-8)) | Đắt, ít con, giới hạn đạo đức |
| Mô người (phẫu thuật, tử thiết, sinh thiết) | Bệnh thật ([McCaffrey 2022](https://doi.org/10.1038/s41590-021-01121-x)) | Thiên lệch về bệnh nhân cần mổ; chỉ một thời điểm |

**Phương pháp hình ảnh.**

- **Mô bệnh học** (H&E, Ziehl–Neelsen) cho thấy cấu trúc và trực khuẩn kháng acid.
- **Multiplexed imaging (hình ảnh đa kênh)** nhuộm một lát cắt cho hàng chục protein, như miễn dịch huỳnh quang chu kỳ (CyCIF) hoặc hình ảnh dựa trên khối phổ (MIBI). Cho thấy loại tế bào nào nằm cạnh nhau.
- **Spatial transcriptomics (phiên mã không gian)** đo RNA tại chỗ.
- **PET-CT** ở bệnh nhân và khỉ theo dõi hoạt động của từng tổn thương theo thời gian.

**Dữ liệu không gian bổ sung điều gì.** Trong granuloma người, multiplexed imaging cho thấy tế bào dòng tủy điều hòa gần lõi và ít tế bào T hoạt hóa hơn, gợi ý vì sao tế bào T có thể không tiếp cận được tế bào bị nhiễm ([McCaffrey 2022](https://doi.org/10.1038/s41590-021-01121-x)).

## Trong thực tế

**Khám phá hình ảnh thật.** [Atlas granuloma lao CyCIF (CyCIF.org, 2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022) cho phép phóng to multiplexed imaging của granuloma lao ngay trên trình duyệt. Hãy thử:

1. Mở atlas và tìm lõi hoại tử.
2. Bật các dấu ấn đại thực bào và tế bào T. Tế bào T nằm ở đâu so với lõi?
3. So sánh hai tổn thương. Chúng có giống nhau không?

Trích dẫn atlas là "CyCIF.org, RRID:SCR_016267".

```match
{"prompt": "Ghép câu hỏi với phương pháp phù hợp nhất.", "pairs": [["Quan sát đại thực bào tập trung về granuloma sớm theo thời gian thực", "Hình ảnh ấu trùng cá ngựa vằn"], ["Tế bào nào nằm cạnh tế bào T trong granuloma người", "Hình ảnh mô đa kênh"], ["Một tổn thương lớn lên trong khi tổn thương khác lành trong cùng vật chủ", "PET-CT nhiều lần ở khỉ"], ["Biểu hiện gen tại chỗ trên một tổn thương", "Spatial transcriptomics"]]}
```

## Ý chính

- Máu dễ lấy nhưng không cho thấy điều xảy ra trong tổn thương.
- Mỗi mô hình trả lời được một số câu hỏi và gây hiểu lầm ở câu hỏi khác.
- Multiplexed imaging cho thấy "khu phố tế bào" bên trong granuloma.
- Các tổn thương khác nhau, ngay trong cùng một người.
- Các atlas công khai cho phép mọi người khám phá hình ảnh mô lao thật.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao khỉ macaque có giá trị dù tốn kém?", "a": "Chúng phát triển phổ bệnh lao và các loại granuloma giống người, và có thể theo dõi từng tổn thương."},
 {"q": "Một thiên lệch của nghiên cứu dùng mô phổi người phẫu thuật là gì?", "a": "Bệnh nhân cần phẫu thuật có thể không đại diện cho bệnh lao điển hình, và mô chỉ cho thấy một thời điểm."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa thực sự |
| --- | --- | --- |
| Multiplexed imaging | Nhuộm màu | Nhuộm một lát cắt mô cho nhiều dấu ấn cùng lúc để định vị các loại tế bào tại chỗ |
| Spatial transcriptomics | Biểu hiện gen | Đo RNA trong khi giữ vị trí của nó trong mô |
| Lõi hoại tử | Trung tâm chết | Trung tâm bã đậu của granuloma, gồm tế bào chết và lipid |

## Đọc thêm

- Pagán AJ, Ramakrishnan L. The formation and function of granulomas. *Annu Rev Immunol* 2018. [PMID 29400999](https://pubmed.ncbi.nlm.nih.gov/29400999/) · [DOI](https://doi.org/10.1146/annurev-immunol-032712-100022)
- Lin PL và cộng sự. Sterilization of granulomas is common in active and latent tuberculosis despite within-host variability in bacterial killing. *Nat Med* 2014. [PMID 24336248](https://pubmed.ncbi.nlm.nih.gov/24336248/) · [DOI](https://doi.org/10.1038/nm.3412)
- Darrah PA và cộng sự. Prevention of tuberculosis in macaques after intravenous BCG immunization. *Nature* 2020. [PMID 31894150](https://pubmed.ncbi.nlm.nih.gov/31894150/) · [DOI](https://doi.org/10.1038/s41586-019-1817-8)
- McCaffrey EF và cộng sự. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022. [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Ramakrishnan L. Revisiting the role of the granuloma in tuberculosis. *Nat Rev Immunol* 2012. [PMID 22517424](https://pubmed.ncbi.nlm.nih.gov/22517424/) · [DOI](https://doi.org/10.1038/nri3211)
- [Atlas u hạt lao CyCIF, CyCIF.org (2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022), RRID:SCR_016267.

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Nangpal P và cộng sự. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential and impediments. *Front Cell Infect Microbiol* 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/) · [DOI](https://doi.org/10.3389/fcimb.2025.1572547) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12095297/)
- Cooper AM, Pearl JE. The Mouse Model of Tuberculosis: Uses and Abuses. *Cold Spring Harb Perspect Med* 2026. [PMID 42045063](https://pubmed.ncbi.nlm.nih.gov/42045063/) · [DOI](https://doi.org/10.1101/cshperspect.a041820) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847528/)
- Bomanji JB và cộng sự. Imaging Modalities in Tuberculosis. *Cold Spring Harb Perspect Med* 2026. [PMID 41912289](https://pubmed.ncbi.nlm.nih.gov/41912289/) · [DOI](https://doi.org/10.1101/cshperspect.a041827) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13322062/)
