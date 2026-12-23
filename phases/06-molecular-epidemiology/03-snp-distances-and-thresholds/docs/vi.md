# Khoảng cách SNP và ngưỡng

> Khoảng cách SNP (SNP distance) nhỏ làm cho lây truyền có thể xảy ra, không phải đã được chứng minh.

**Giai đoạn:** 06 Dịch tễ học phân tử và lây truyền
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 06-02
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Hai người bệnh trong cùng một khu chung cư đều mắc lao đa kháng (MDR-TB). Người này lây cho người kia, hay họ bị nhiễm riêng rẽ? Truy vết tiếp xúc, tuyên bố ổ dịch và nguồn lực đều phụ thuộc vào câu trả lời. WGS cho ra một con số, khoảng cách SNP, dễ tính và cũng dễ diễn giải quá mức.

## Khái niệm

**khoảng cách SNP** là số khác biệt đơn nucleotide giữa hai bộ gen, sau khi loại bỏ các vùng khó giải trình tự (gen lặp PE/PPE, yếu tố di động) và thường cả các vị trí liên quan kháng thuốc.

*M. tuberculosis* tiến hóa chậm: khoảng **0,3 đến 0,5 SNP mỗi bộ gen mỗi năm** trong nhiều nghiên cứu. Vì vậy:

- Các chủng từ một lần lây trực tiếp trong vài năm thường khác nhau **0 đến 5 SNP**.
- Ngưỡng thường dùng: **≤5 SNP** cho "nhiều khả năng lây gần đây" và **≤12 SNP** là giới hạn ngoài cho khả năng có liên quan (Walker và cộng sự, 2013).
- Trên khoảng 12 SNP, lây truyền trực tiếp gần đây khó xảy ra.

Kéo thanh trượt để xem cách diễn giải thông thường:

```calc
snp
```

Vì sao ngưỡng chỉ mang tính tham khảo:

1. Đồng hồ không cố định: giai đoạn tiềm ẩn có thể làm tiến hóa chậm lại, bệnh hoạt động có thể làm nhanh hơn.
2. Đa dạng trong vật chủ: một người bệnh có thể mang nhiều biến thể gần nhau, một khuẩn lạc không đại diện cho cả quần thể.
3. Quy trình phân tích khác nhau: cách che vùng, ngưỡng độ phủ và bộ gen tham chiếu có thể làm khoảng cách thay đổi vài SNP.
4. Ca bệnh không được lấy mẫu: hai chủng cách nhau 2 SNP có thể cùng bị lây từ một người thứ ba chưa được giải trình tự.

```media
{"items": [{"kind": "image", "src": "media/snp-threshold-data.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "Số liệu gốc của ngưỡng 5 và 12 SNP: khoảng cách di truyền giữa các chủng có liên hệ (A) và tốc độ biến đổi theo thời gian (B)", "note": "Biểu đồ A: gần như mọi cặp trong cùng một người bệnh hoặc cùng hộ gia đình nằm dưới đường 5 SNP. Đường 12 SNP là mức mà phía trên đó khó có lây truyền trực tiếp. Vẫn có ngoại lệ, vì vậy ngưỡng chỉ mang tính tham khảo.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 2. CC BY 4.0.", "w": 754, "h": 328}]}
```

```vn
{"en": "Vietnamese isolates have been used to show that **the pathway to resistance is not the same in every lineage.** A genomic study of a diverse Vietnamese collection found lineage-specific differences in how often resistance was acquired and how readily resistant strains were transmitted, with different lineages taking characteristic mutational routes.\n\nTwo practical consequences for anyone reading genomes here. First, a resistance prediction tool trained mostly on one lineage may behave differently on local isolates. Second, when you interpret a cluster, the lineage is part of the story, not a label to be dropped once the SNP distance is calculated.", "vi": "Các chủng phân lập ở Việt Nam đã được dùng để cho thấy **con đường dẫn tới kháng thuốc không giống nhau ở mọi lineage.** Một nghiên cứu hệ gen trên một bộ sưu tập đa dạng của Việt Nam đã tìm thấy khác biệt theo lineage về tần suất xuất hiện kháng thuốc và mức độ dễ lây lan của các chủng kháng thuốc, với mỗi lineage đi theo những lối đột biến đặc trưng riêng.\n\nCó hai hệ quả thực tế cho người đọc hệ gen ở đây. Thứ nhất, một công cụ dự đoán kháng thuốc được huấn luyện chủ yếu trên một lineage có thể hành xử khác đi trên các chủng tại chỗ. Thứ hai, khi bạn diễn giải một cụm lây truyền, lineage là một phần của câu chuyện chứ không phải cái nhãn để bỏ đi sau khi đã tính xong khoảng cách SNP (SNP distance)."}
```

## Trong thực tế

```case
{"title": "Khu chung cư", "start": "s1", "steps": {
 "s1": {"text": "Người bệnh A (chẩn đoán tháng 3) và B (chẩn đoán tháng 9) sống cùng khu. WGS cho thấy cả hai thuộc Dòng 2, lao đa kháng, cách nhau 2 SNP. Bạn có thể kết luận gì?", "choices": [
  {"label": "A lây cho B", "feedback": "Khoảng cách SNP không có hướng, và một người thứ ba có thể đã lây cho cả hai.", "correct": false},
  {"label": "Họ có thể thuộc cùng một mạng lưới lây truyền gần đây", "next": "s2"}]},
 "s2": {"text": "Phỏng vấn cho thấy cả hai đến cùng một quán cà phê mỗi tối. Người bệnh C, nhân viên quán, đã điều trị lao năm ngoái nhưng chưa được giải trình tự. Bước tiếp theo?", "choices": [
  {"label": "Dừng lại: hệ gen đã trả lời xong", "feedback": "Hệ gen gợi ý mối liên quan; dịch tễ học tìm ra con đường lây và các ca khác.", "correct": false},
  {"label": "Lấy chủng lưu trữ của C để giải trình tự và sàng lọc nhân viên, khách quen của quán", "next": "s3"}]},
 "s3": {"text": "Chủng của C cách A 1 SNP và cách B 2 SNP. Sàng lọc phát hiện thêm hai ca.", "end": "Hệ gen cộng dịch tễ học cùng nhau tìm ra một cụm lây quanh quán cà phê."}}}
```

## Ý chính

- MTB tích lũy khoảng 0,3 đến 0,5 SNP mỗi năm, nên các cặp lây gần đây thường cách nhau ≤5 SNP.
- ≤12 SNP là giới hạn ngoài thường dùng cho khả năng có liên quan.
- Khoảng cách SNP không có hướng và không loại trừ được người trung gian chưa lấy mẫu.
- Luôn kết hợp khoảng cách hệ gen với dữ liệu dịch tễ.

## Tự kiểm tra

```reveal
[
 {"q": "Hai chủng khác nhau 25 SNP. Lây trực tiếp gần đây có khả năng không?", "a": "Không. Với khoảng 0,5 SNP mỗi năm, 25 SNP cho thấy hàng chục năm tiến hóa riêng biệt."},
 {"q": "Vì sao gen PE/PPE thường bị che?", "a": "Chúng lặp lại và giàu GC nên đoạn đọc ngắn gióng kém, tạo ra SNP giả."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Khoảng cách SNP | Bằng chứng ai lây cho ai | Số khác biệt đơn base, chỉ báo hai chủng có tổ tiên chung gần đến đâu |
| Đồng hồ phân tử | Tốc độ cố định | Tốc độ thay thế trung bình, thay đổi giữa người bệnh và giữa các dòng |
| Che vùng | Giấu dữ liệu | Loại bỏ vùng không tin cậy để không tạo khác biệt giả |

## Đọc thêm

- Walker TM và cộng sự. Whole-genome sequencing to delineate Mycobacterium tuberculosis outbreaks. *Lancet Infect Dis* 2013. [PMID 23158499](https://pubmed.ncbi.nlm.nih.gov/23158499/) · [DOI](https://doi.org/10.1016/S1473-3099(12)70277-3)
- Meehan CJ và cộng sự. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Silcocks M và cộng sự. Evolution and transmission of antibiotic resistance is driven by Beijing lineage Mycobacterium tuberculosis in Vietnam. *Microbiol Spectr* 2023. [PMID 37971428](https://pubmed.ncbi.nlm.nih.gov/37971428/) · [DOI](https://doi.org/10.1128/spectrum.02562-23)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Wang JL và cộng sự. Clinical Mycobacterium tuberculosis isolates exhibit a molecular clock rate below 1 SNP per genome per year. *Front Microbiol* 2025. [PMID 40584032](https://pubmed.ncbi.nlm.nih.gov/40584032/) · [DOI](https://doi.org/10.3389/fmicb.2025.1591792) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12202658/)
- Lan Y và cộng sự. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12371702/)
