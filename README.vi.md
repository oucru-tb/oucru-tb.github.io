# Khóa học Lao OUCRU: bệnh lao từ sinh học đến giường bệnh

[English](README.md)

Khóa học miễn phí, song ngữ (tiếng Anh và tiếng Việt) về bệnh lao dành cho chuyên gia tin sinh học, vi sinh và bác sĩ lâm sàng. Nội dung đi từ sinh học của *M. tuberculosis*, qua phòng xét nghiệm và lâm sàng, đến y tế công cộng. Đây là khóa học kiến thức: không cần lập trình.

> 156 bài · 14 giai đoạn · khoảng 160 giờ · tiếng Anh và tiếng Việt

**Trạng thái:** bản nháp ban đầu. 27 bài đã được viết bằng cả hai ngôn ngữ (toàn bộ Giai đoạn 01, phần miễn dịch cốt lõi của Giai đoạn 03 và các bài thử nghiệm). Mọi bài đã viết đều trích dẫn bài báo có trên PubMed hoặc tài liệu chính thức của WHO; các bài còn lại đang lên kế hoạch. Xem [ROADMAP.md](ROADMAP.md).

## Mở trang web

Không cần máy chủ. Mở tệp `site/index.html` bằng bất kỳ trình duyệt nào (nhấp đúp). Sau khi sửa bài, chạy `python scripts/build_site.py` để cập nhật trang, rồi tải lại trang.

Để xuất bản trên GitHub Pages sau này, đẩy mã lên kho và bật Pages với nguồn "GitHub Actions"; `.github/workflows/pages.yml` sẽ xây dựng và triển khai thư mục `site/`. Với gói GitHub miễn phí, kho phải để công khai thì Pages mới hoạt động.

## Chọn lộ trình theo vị trí công việc

Tất cả bắt đầu với 12 bài lõi chung, sau đó học các bài được chọn cho công việc của mình, và kết thúc bằng một dự án tổng hợp.

| Vị trí công việc | Dành cho ai | Số bài | Lộ trình chi tiết |
| --- | --- | --- | --- |
| Bác sĩ điều trị lao | Bác sĩ chẩn đoán và điều trị lao tại phòng khám lao, hô hấp, bệnh nhiệt đới, HIV hoặc nhi, từ tuyến huyện đến tuyến tỉnh. | 59 | [tb-physician.json](learning-paths/tb-physician.json) |
| Cán bộ xét nghiệm vi sinh lao | Nhà vi sinh và kỹ thuật viên xét nghiệm làm việc tại phòng xét nghiệm nuôi cấy, sinh học phân tử hoặc phòng xét nghiệm lao tham chiếu. | 52 | [lab-scientist.json](learning-paths/lab-scientist.json) |
| Chuyên viên tin sinh học hệ gen | Chuyên viên tin sinh học và khoa học dữ liệu phân tích dữ liệu sequencing (giải trình tự) vi khuẩn lao cho kháng thuốc, giám sát hoặc nghiên cứu. | 63 | [genomics-bioinformatician.json](learning-paths/genomics-bioinformatician.json) |
| Nghiên cứu viên miễn dịch và sinh học tế bào | Nhà khoa học phòng thí nghiệm và nghiên cứu sinh nghiên cứu tương tác vật chủ và vi khuẩn, đáp ứng miễn dịch, biomarker (chỉ dấu sinh học) hoặc vắc-xin. | 37 | [immunology-researcher.json](learning-paths/immunology-researcher.json) |
| Nghiên cứu viên lâm sàng và thử nghiệm | Bác sĩ nghiên cứu, điều phối viên và nhân viên thử nghiệm thiết kế, thực hiện hoặc diễn giải các nghiên cứu chẩn đoán và điều trị lao. | 40 | [clinical-researcher.json](learning-paths/clinical-researcher.json) |
| Cán bộ chương trình chống lao và y tế công cộng | Cán bộ chương trình chống lao quốc gia và tỉnh, nhà dịch tễ học và cán bộ y tế công cộng lập kế hoạch sàng lọc, dự phòng và giám sát. | 35 | [programme-officer.json](learning-paths/programme-officer.json) |

## Nội dung

| # | Giai đoạn | Số bài | Lộ trình |
| --- | --- | --- | --- |
| 00 | [Cách học về bệnh lao](phases/00-how-to-learn-tb/README.vi.md) | 6 | Tất cả |
| 01 | [Bệnh lao trong một tuần](phases/01-tb-in-one-week/README.vi.md) | 8 | Tất cả |
| 02 | [Sinh học của M. tuberculosis](phases/02-biology-of-mtb/README.vi.md) | 12 | Tất cả |
| 03 | [Vật chủ, lây truyền và miễn dịch](phases/03-host-transmission-immunity/README.vi.md) | 16 | Tất cả |
| 04 | [Khái niệm hệ gen học cho lao](phases/04-genomics-concepts/README.vi.md) | 12 | Tin sinh học, Vi sinh |
| 05 | [Kháng thuốc: từ cơ chế đến dự đoán](phases/05-drug-resistance/README.vi.md) | 12 | Tất cả |
| 06 | [Dịch tễ học phân tử và lây truyền](phases/06-molecular-epidemiology/README.vi.md) | 10 | Tin sinh học, Vi sinh |
| 07 | [Hệ gen học nâng cao và công cụ dựa trên dữ liệu](phases/07-advanced-genomics/README.vi.md) | 10 | Tin sinh học |
| 08 | [Hệ gen chức năng và phát triển thuốc](phases/08-functional-genomics-drug-discovery/README.vi.md) | 10 | Tin sinh học |
| 09 | [Chẩn đoán xét nghiệm](phases/09-laboratory-diagnosis/README.vi.md) | 14 | Vi sinh, Lâm sàng |
| 10 | [Lao lâm sàng: biểu hiện và chẩn đoán](phases/10-clinical-presentation-diagnosis/README.vi.md) | 12 | Lâm sàng |
| 11 | [Điều trị và chăm sóc](phases/11-treatment-and-care/README.vi.md) | 16 | Lâm sàng |
| 12 | [Y tế công cộng và nghiên cứu](phases/12-public-health-research/README.vi.md) | 12 | Tất cả |
| 13 | [Đáp ứng ký chủ và omics](phases/13-host-response-and-omics/README.vi.md) | 10 | Nghiên cứu viên miễn dịch, Tin sinh học, Nghiên cứu viên lâm sàng |
| 14 | [Tương tác ký chủ và mầm bệnh](phases/14-host-pathogen-interaction/README.vi.md) | 10 | Nghiên cứu viên miễn dịch, Tin sinh học |
| 15 | [Dự án tổng hợp](phases/15-capstones/README.vi.md) | 6 | Tất cả |

## Cấu trúc mỗi bài

Mỗi bài có cùng các phần: Vấn đề, Khái niệm, Trong thực tế, Ý chính, Tự kiểm tra, Thuật ngữ chính và Đọc thêm. Các loại bài gồm Kiến thức, Xét nghiệm, Hệ gen và Ca bệnh. Xem [LESSON_TEMPLATE.vi.md](LESSON_TEMPLATE.vi.md).

## Lưu ý quan trọng

Khóa học chỉ nhằm mục đích giáo dục, không thay thế hướng dẫn quốc gia, hướng dẫn tại cơ sở hay đánh giá lâm sàng. Mỗi bài lâm sàng ghi rõ phiên bản hướng dẫn được sử dụng. Mọi ca bệnh đều là giả định hoặc lấy từ ca đã công bố có giấy phép mở.

## Đóng góp và duyệt bài

Xem [CONTRIBUTING.md](CONTRIBUTING.md) và [REVIEWERS.md](REVIEWERS.md). Nội dung được cấp phép theo [CC BY 4.0](LICENSE).

Cấu trúc khóa học lấy cảm hứng từ [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch).
