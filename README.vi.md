# Khóa học Lao OUCRU: bệnh lao từ sinh học đến giường bệnh

[English](README.md)

Khóa học miễn phí, song ngữ (tiếng Anh và tiếng Việt) về bệnh lao dành cho chuyên gia tin sinh học, vi sinh và bác sĩ lâm sàng. Nội dung đi từ sinh học của *M. tuberculosis*, qua phòng xét nghiệm và lâm sàng, đến y tế công cộng. Đây là khóa học kiến thức: không cần lập trình.

> 156 bài · 14 giai đoạn · khoảng 160 giờ · tiếng Anh và tiếng Việt

**Trạng thái:** bản nháp ban đầu. 27 bài đã được viết bằng cả hai ngôn ngữ (toàn bộ Giai đoạn 01, phần miễn dịch cốt lõi của Giai đoạn 03 và các bài thử nghiệm). Mọi bài đã viết đều trích dẫn bài báo có trên PubMed hoặc tài liệu chính thức của WHO; các bài còn lại đang lên kế hoạch. Xem [ROADMAP.md](ROADMAP.md).

## Mở trang web

Không cần máy chủ. Mở tệp `site/index.html` bằng bất kỳ trình duyệt nào (nhấp đúp). Sau khi sửa bài, chạy `python scripts/build_site.py` để cập nhật trang, rồi tải lại trang.

Để xuất bản trên GitHub Pages sau này, đẩy mã lên kho và bật Pages với nguồn "GitHub Actions"; `.github/workflows/pages.yml` sẽ xây dựng và triển khai thư mục `site/`. Với gói GitHub miễn phí, kho phải để công khai thì Pages mới hoạt động.

## Chọn lộ trình

Tất cả học viên bắt đầu với Giai đoạn 00 đến 03, sau đó theo một lộ trình riêng và gặp lại nhau ở các dự án tổng hợp.

| Lộ trình | Sau khóa học, bạn có thể | Lộ trình chi tiết |
| --- | --- | --- |
| Tin sinh học | Giải thích và đánh giá kết quả WGS, tNGS của vi khuẩn lao, và trao đổi với đồng nghiệp xét nghiệm và lâm sàng | [bioinformatician.json](learning-paths/bioinformatician.json) |
| Vi sinh | Lựa chọn và diễn giải kháng sinh đồ kiểu hình và phân tử, hiểu đảm bảo chất lượng, và đọc báo cáo WGS một cách phản biện | [microbiologist.json](learning-paths/microbiologist.json) |
| Lâm sàng | Chẩn đoán và điều trị lao nhạy cảm, lao kháng thuốc, lao/HIV, lao trẻ em và nhiễm lao tiềm ẩn theo hướng dẫn hiện hành của WHO | [clinician.json](learning-paths/clinician.json) |
| Sinh học tế bào & miễn dịch | Giải thích cách vi khuẩn lao gặp miễn dịch bẩm sinh và thích ứng, vì sao phản ứng viêm cần cân bằng, và cách vắc-xin và nghiên cứu mô hoạt động | [immunologist.json](learning-paths/immunologist.json) |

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
| 13 | [Dự án tổng hợp](phases/13-capstones/README.vi.md) | 6 | Tất cả |

## Cấu trúc mỗi bài

Mỗi bài có cùng các phần: Vấn đề, Khái niệm, Trong thực tế, Điều cần mang theo, Tự kiểm tra, Thuật ngữ chính và Đọc thêm. Các loại bài gồm Kiến thức, Xét nghiệm, Hệ gen và Ca bệnh. Xem [LESSON_TEMPLATE.vi.md](LESSON_TEMPLATE.vi.md).

## Lưu ý quan trọng

Khóa học chỉ nhằm mục đích giáo dục, không thay thế hướng dẫn quốc gia, hướng dẫn tại cơ sở hay đánh giá lâm sàng. Mỗi bài lâm sàng ghi rõ phiên bản hướng dẫn được sử dụng. Mọi ca bệnh đều là giả định hoặc lấy từ ca đã công bố có giấy phép mở.

## Đóng góp và duyệt bài

Xem [CONTRIBUTING.md](CONTRIBUTING.md) và [REVIEWERS.md](REVIEWERS.md). Nội dung được cấp phép theo [CC BY 4.0](LICENSE).

Cấu trúc khóa học lấy cảm hứng từ [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch).
