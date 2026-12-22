# Lịch sử ngắn từ Koch đến BPaLM

> Mỗi công cụ chống lao hiện nay đều ra đời để khắc phục thất bại của công cụ trước đó.

**Giai đoạn:** 01 Bệnh lao trong một tuần
**Loại bài:** Kiến thức
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Nhân viên mới thường coi việc điều trị lao là một bộ quy tắc cố định: bốn thuốc, sáu tháng, xét nghiệm đờm. Không biết lịch sử thì khó hiểu vì sao có những quy tắc đó, vì sao một số đang thay đổi nhanh và vì sao kháng thuốc luôn theo sau mỗi thuốc mới. Lịch sử là cách nhanh nhất để hiểu hướng dẫn hiện nay.

## Khái niệm

```order
{"prompt": "Sắp xếp các mốc sau theo thời gian.", "items": ["Koch xác định trực khuẩn lao (1882)", "Lần đầu sử dụng vắc-xin BCG (1921)", "Streptomycin được thử trong thử nghiệm ngẫu nhiên có đối chứng đầu tiên (1948)", "Isoniazid được đưa vào sử dụng (1952)", "Điều trị ngắn hạn dựa trên rifampicin được chứng minh qua thử nghiệm (thập niên 1970)", "WHO tuyên bố lao là tình trạng khẩn cấp toàn cầu (1993)", "WHO khuyến cáo Xpert MTB/RIF (2010)", "WHO khuyến cáo phác đồ BPaLM 6 tháng cho MDR-TB (lao đa kháng) (2022)"], "explain": "Hãy chú ý quy luật: mỗi thuốc mới khi dùng đơn độc đều dẫn đến kháng thuốc, từ đó ra đời điều trị phối hợp."}
```

| Thời kỳ | Thay đổi chính | Bài học hôm nay |
| --- | --- | --- |
| Trước thập niên 1940 | Viện điều dưỡng, nghỉ ngơi, liệu pháp xẹp phổi | Cách ly và dinh dưỡng có ích, nhưng một nửa người bệnh lao hoạt động tử vong |
| 1944 đến 1952 | Streptomycin, PAS, isoniazid | Thuốc đơn độc chọn lọc chủng kháng trong vài tháng; phối hợp thuốc ngăn được điều này |
| 1960 đến 1980 | Rifampicin và pyrazinamide cho phép điều trị 6 tháng | Rifampicin là xương sống; mất rifampicin (kháng rifampicin) thay đổi mọi thứ |
| Thập niên 1990 | Chiến lược DOTS, đại dịch HIV, các ổ dịch MDR-TB | Chương trình, không chỉ thuốc, quyết định kết quả |
| Thập niên 2010 | Xpert, bedaquiline, delamanid | Chẩn đoán phân tử nhanh và các thuốc lao mới đầu tiên sau 40 năm |
| Thập niên 2020 | BPaLM, phác đồ 4 tháng, BDLLfxC (2025), kháng sinh đồ kiểu gen | Điều trị lao kháng thuốc giảm từ khoảng 2 năm xuống 6 tháng |

Bài giảng ngày **24/3/1882**, khi Robert Koch công bố trực khuẩn lao, được kỷ niệm hằng năm là Ngày Thế giới phòng chống lao.

## Trong thực tế

- Quy tắc "không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại" bắt nguồn từ thời streptomycin.
- Thử nghiệm streptomycin năm 1948 của Hội đồng Nghiên cứu Y khoa Anh thường được coi là thử nghiệm ngẫu nhiên có đối chứng hiện đại đầu tiên. Nghiên cứu lao vẫn định hình cách tiến hành thử nghiệm.
- Các phác đồ rút ngắn ngày nay dựa trên hàng chục năm thử nghiệm, thường là thử nghiệm không kém hơn (Giai đoạn 12).

## Ý chính

- Đơn trị liệu gây kháng thuốc. Phối hợp thuốc là nguyên tắc cốt lõi.
- Rifampicin giúp điều trị 6 tháng trở thành hiện thực; kháng rifampicin quyết định hướng xử trí lao kháng thuốc.
- Chương trình (phát hiện ca bệnh, hỗ trợ tuân thủ, cung ứng thuốc) quan trọng ngang với thuốc.
- 15 năm qua đã thay đổi chẩn đoán và điều trị lao kháng thuốc nhiều hơn 40 năm trước đó.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao điều trị chỉ bằng streptomycin thường thất bại sau khi cải thiện ban đầu?", "a": "Các đột biến kháng thuốc vốn tồn tại ngẫu nhiên trong quần thể vi khuẩn lớn được chọn lọc. Sau vài tháng chúng thay thế vi khuẩn nhạy cảm."},
 {"q": "Điều gì giúp điều trị 6 tháng trở thành hiện thực?", "a": "Bổ sung rifampicin và pyrazinamide, các thuốc diệt vi khuẩn nhân lên chậm và bán ngủ, vào phác đồ có isoniazid."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Đơn trị liệu | Dùng ngắn hạn thì không sao | Chỉ dùng một thuốc có hiệu lực, làm chọn lọc chủng đột biến kháng |
| DOTS | Giám sát người bệnh uống thuốc | Chiến lược 5 thành phần của WHO từ thập niên 1990 (cam kết, chẩn đoán, thuốc, điều trị có giám sát, theo dõi) |
| Điều trị ngắn hạn | Bất kỳ phác đồ ngắn nào | Phác đồ 6 tháng dựa trên rifampicin cho lao nhạy cảm, nay có thêm lựa chọn 4 tháng |

## Đọc thêm

- Daniel TM. The history of tuberculosis. *Respir Med* 2006. [PMID 16949809](https://pubmed.ncbi.nlm.nih.gov/16949809/) · [DOI](https://doi.org/10.1016/j.rmed.2006.08.006)
- Medical Research Council. Streptomycin treatment of pulmonary tuberculosis. *BMJ* 1948. [PMID 18890300](https://pubmed.ncbi.nlm.nih.gov/18890300/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Waller NJE, Rhee KY. From Empirical Discovery to Targeted Therapy: The Evolution of Tuberculosis Treatment. *Cold Spring Harb Perspect Med* 2026. [PMID 42045064](https://pubmed.ncbi.nlm.nih.gov/42045064/) · [DOI](https://doi.org/10.1101/cshperspect.a041821) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13224853/)
- Mousavi-Sagharchi SMA và cộng sự. Historical examination of tuberculosis; from ancient affliction to modern challenges. *J Infect Public Health* 2025. [PMID 39826381](https://pubmed.ncbi.nlm.nih.gov/39826381/) · [DOI](https://doi.org/10.1016/j.jiph.2024.102649)
