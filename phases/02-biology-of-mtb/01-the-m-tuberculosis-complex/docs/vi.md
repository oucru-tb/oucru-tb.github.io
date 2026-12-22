# Phức hợp M. tuberculosis

> Các trực khuẩn lao gần như là một loài khoác nhiều lớp áo: bộ gen gần giống hệt nhau, vật chủ khác nhau.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Kiến thức
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Phiếu xét nghiệm ghi "phát hiện MTBC". Bác sĩ thú y báo có *M. bovis* ở đàn bò gần làng. Một trẻ đã tiêm BCG bị áp xe hạch. Để xử trí từng trường hợp, cần biết loài nào thuộc phức hợp *M. tuberculosis* và các thành viên khác nhau ra sao.

## Khái niệm

**MTBC** là nhóm vi khuẩn lao có bộ gen giống nhau trên 99,9% ở mức nucleotide, nhưng thích nghi với các vật chủ khác nhau.

| Thành viên | Vật chủ chính | Ghi chú |
| --- | --- | --- |
| *M. tuberculosis* (dòng 1 đến 4, 7, 8, 9, 10) | Người | Gây phần lớn bệnh lao ở người trên thế giới |
| *M. africanum* (dòng 5 và 6) | Người | Chủ yếu ở Tây Phi |
| *M. bovis* | Bò, nhiều loài thú | Lao lây từ động vật qua sữa chưa tiệt trùng hoặc tiếp xúc; kháng tự nhiên với pyrazinamide |
| *M. bovis* BCG | (Chủng vắc-xin) | Giảm độc lực do mất RD1; có thể gây bệnh tại chỗ hoặc lan tỏa ở người suy giảm miễn dịch |
| *M. caprae*, *M. microti*, *M. pinnipedii*, *M. orygis*, *M. mungi* | Dê, chuột đồng, hải cẩu, linh dương, cầy mangut | Hiếm gặp ở người |

Các thành viên được phân biệt bằng **vùng khác biệt (RD)**: các đoạn ADN bị mất ở một số thành viên. Mất đoạn chỉ tích lũy thêm, nên RD hoạt động như một cây phả hệ.

**Vi khuẩn ngoài phức hợp** (nontuberculous mycobacteria (vi khuẩn lao không điển hình), NTM, như phức hợp *M. avium*, *M. abscessus*, *M. kansasii*) sống trong đất và nước, phần lớn không lây từ người sang người và cần điều trị khác.

```match
{"prompt": "Ghép mỗi vi khuẩn với đặc điểm chính.", "pairs": [["M. bovis", "Kháng tự nhiên với pyrazinamide; lây từ động vật"], ["BCG", "Chủng vắc-xin sống giảm độc lực, thiếu RD1"], ["M. africanum", "Thích nghi với người, chủ yếu ở Tây Phi"], ["Phức hợp M. avium", "NTM trong môi trường, không thuộc MTBC"], ["M. tuberculosis dòng 2", "Bao gồm họ Bắc Kinh"]]}
```

```vn
{"en": "Viet Nam carries two large lineage groups side by side: **Lineage 2 (East-Asian, which includes the Beijing family)** and **Lineage 1 (Indo-Oceanic)**, with Lineage 4 (Euro-American) present but less common. This is not a curiosity of classification. A study of 187 Vietnamese adults with TB meningitis and 237 with uncomplicated pulmonary TB found the Euro-American lineage significantly **less likely to cause meningitis** than other lineages in that population, and reported an interaction between host TLR-2 genotype and the East-Asian/Beijing lineage.\n\nSo in this country the question \"which lineage?\" is not only a typing exercise. It is connected to where the disease goes in the body.", "vi": "Việt Nam cùng lúc mang hai nhóm lineage (dòng) lớn: **Lineage 2 (East-Asian, bao gồm họ Beijing)** và **Lineage 1 (Indo-Oceanic)**, còn Lineage 4 (Euro-American) có mặt nhưng ít gặp hơn. Đây không phải chuyện phân loại cho vui. Một nghiên cứu trên 187 người lớn Việt Nam mắc Lao màng não và 237 người mắc lao phổi không biến chứng cho thấy lineage Euro-American **ít gây Lao màng não hơn** một cách có ý nghĩa so với các lineage khác trong quần thể đó, và ghi nhận có tương tác giữa kiểu gen TLR-2 của ký chủ với lineage East-Asian/Beijing.\n\nVì vậy ở nước ta, câu hỏi \"lineage nào?\" không chỉ là một bài tập định type. Nó gắn với việc bệnh sẽ đi tới đâu trong cơ thể."}
```

## Trong thực tế

- Các xét nghiệm phân tử như Xpert phát hiện MTBC, không riêng *M. tuberculosis*. Định danh loài (ví dụ bằng WGS hoặc PCR đặc hiệu) quan trọng khi nghi *M. bovis*, vì pyrazinamide sẽ không có tác dụng.
- Bệnh do BCG (viêm hạch BCG hoặc BCG lan tỏa) ở trẻ nhiễm HIV hoặc suy giảm miễn dịch bẩm sinh được điều trị không có pyrazinamide.
- Một sức khỏe (One Health): kiểm soát lao bò (tiệt trùng sữa, xét nghiệm đàn bò) giúp phòng lao lây từ động vật.

## Ý chính

- Các thành viên MTBC gần như giống hệt nhau về di truyền nhưng thích nghi với vật chủ khác nhau.
- *M. tuberculosis* và *M. africanum* gây lao ở người; *M. bovis* lây từ động vật và kháng pyrazinamide.
- Vùng khác biệt giúp phân biệt các thành viên; BCG thiếu RD1.
- NTM nằm ngoài phức hợp và được xử trí khác.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao cần biết vi khuẩn là M. bovis hay M. tuberculosis?", "a": "M. bovis kháng tự nhiên với pyrazinamide nên phải điều chỉnh phác đồ chuẩn, và cần tìm nguồn lây từ động vật hoặc sữa."},
 {"q": "Xpert 'phát hiện MTBC' có đủ để loại trừ bệnh do NTM không?", "a": "Kết quả cho thấy có MTBC. Hiếm khi NTM cùng tồn tại, nhưng nếu Xpert âm tính mà nuôi cấy mọc vi khuẩn lao thì gợi ý NTM."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| MTBC | M. tuberculosis | Phức hợp các loài và dòng gần nhau gây bệnh lao ở người và động vật |
| Vùng khác biệt | Một đột biến | Đoạn ADN bị mất ở một số thành viên MTBC, dùng để phân loại |
| NTM | Lao nhẹ | Vi khuẩn lao trong môi trường, ngoài MTBC, có dịch tễ và điều trị khác |

## Đọc thêm

- Brites D, Gagneux S. Co-evolution of Mycobacterium tuberculosis and Homo sapiens. *Immunol Rev* 2015. [PMID 25703549](https://pubmed.ncbi.nlm.nih.gov/25703549/) · [DOI](https://doi.org/10.1111/imr.12264)
- Brosch R và cộng sự. A new evolutionary scenario for the Mycobacterium tuberculosis complex. *PNAS* 2002. [PMID 11891304](https://pubmed.ncbi.nlm.nih.gov/11891304/) · [DOI](https://doi.org/10.1073/pnas.052548299)
- Caws M và cộng sự. The influence of host and bacterial genotype on the development of disseminated disease with Mycobacterium tuberculosis. *PLoS Pathog* 2008. [PMID 18369480](https://pubmed.ncbi.nlm.nih.gov/18369480/) · [DOI](https://doi.org/10.1371/journal.ppat.1000034)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Goig GA và cộng sự. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Shah T và cộng sự. Cross-species infection of the Mycobacterium tuberculosis complex at the human-animal interface: a systematic review and meta-analysis. *Infect Dis Poverty* 2026. [PMID 43143552](https://pubmed.ncbi.nlm.nih.gov/43143552/) · [DOI](https://doi.org/10.1186/s40249-026-01518-6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13839816/)
