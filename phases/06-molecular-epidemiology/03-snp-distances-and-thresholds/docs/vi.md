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

**Khoảng cách SNP** là số khác biệt đơn nucleotide giữa hai bộ gen, sau khi loại bỏ các vùng khó giải trình tự (gen lặp PE/PPE, yếu tố di động) và thường cả các vị trí liên quan kháng thuốc.

*M. tuberculosis* tiến hóa chậm: khoảng **0,3 đến 0,5 SNP mỗi bộ gen mỗi năm** trong nhiều nghiên cứu. Vì vậy:

- Các chủng từ một lần lây trực tiếp trong vài năm thường khác nhau **0 đến 5 SNP**.
- Ngưỡng thường dùng: **≤5 SNP** cho "nhiều khả năng lây gần đây" và **≤12 SNP** là giới hạn ngoài cho khả năng có liên quan (Walker và cộng sự, 2013).
- Trên khoảng 12 SNP, lây truyền trực tiếp gần đây khó xảy ra.

Kéo thanh trượt để xem cách diễn giải thông thường:

```calc
snp
```

### Khác biệt tích lũy trên cả hai nhánh

Khoảng cách SNP đo số khác biệt giữa hai chủng, không đo số đột biến xuất hiện ở một chủng. Kể từ tổ tiên chung gần nhất, cả hai chủng đều tiếp tục tích lũy đột biến. Vì vậy:

**Khoảng cách dự kiến ≈ tốc độ tích lũy × (số năm trên nhánh thứ nhất + số năm trên nhánh thứ hai)**

Ví dụ, hai chủng tách khỏi tổ tiên chung cách đây 3 năm và mỗi chủng tích lũy 0,5 SNP mỗi năm. Khoảng cách dự kiến là 0,5 × (3 + 3) = 3 SNP. Đây là giá trị trung bình. Hai cặp có cùng thời gian phân tách vẫn có thể cách nhau 0 hoặc 6 SNP, vì đột biến xuất hiện ngẫu nhiên.

Tốc độ tích lũy cũng không phải một hằng số. Một phân tích gộp 27 nghiên cứu ước tính 0,55 SNP mỗi bộ gen mỗi năm ở các chủng lâm sàng (khoảng tin cậy 95% từ 0,45 đến 0,65). Khoảng dự đoán cho một nghiên cứu mới rộng hơn nhiều, từ 0,12 đến 0,98 (Wang và cộng sự, 2025). Menardo và cộng sự (2019) cũng cho thấy tốc độ ước tính khác nhau giữa các dòng và giữa các bộ dữ liệu.

### Ngưỡng 5 và 12 SNP xuất phát từ đâu

Walker và cộng sự (2013) so sánh khoảng cách SNP giữa các cặp chủng đã biết trước mối liên hệ:

| Loại cặp | Số cặp cách nhau từ 5 SNP trở xuống |
| --- | --- |
| Cùng một người bệnh hoặc cùng hộ gia đình | 109 trên 114 (96%) |
| Trong cụm ở cộng đồng, có liên hệ dịch tễ rõ | 69 trên 69 |
| Trong cụm ở cộng đồng, có thể có liên hệ | 11 trên 13 |
| Trong cụm ở cộng đồng, không tìm thấy liên hệ | 62 trên 75 (83%) |

Ba dòng đầu cho thấy các cặp có liên hệ hầu như luôn có khoảng cách nhỏ. Dòng cuối là điều thường bị bỏ qua: phần lớn cặp không tìm thấy liên hệ cũng có khoảng cách nhỏ. Có thể mối liên hệ đã bị bỏ sót khi điều tra, cũng có thể cả hai cùng thuộc một chuỗi lây dài hơn.

Vì vậy khoảng cách lớn và khoảng cách nhỏ không có giá trị ngang nhau. Khoảng cách trên 12 SNP là bằng chứng tốt để **loại trừ** lây truyền trực tiếp gần đây. Khoảng cách từ 5 SNP trở xuống chỉ cho thấy lây truyền **có thể** đã xảy ra. Chính nhóm tác giả cho rằng giá trị lớn nhất của giải trình tự là ở việc loại trừ.

Vì sao ngưỡng chỉ mang tính tham khảo:

1. Đồng hồ không cố định: giai đoạn tiềm ẩn có thể làm tiến hóa chậm lại, bệnh hoạt động có thể làm nhanh hơn.
2. Đa dạng trong vật chủ: một người bệnh có thể mang nhiều biến thể gần nhau, một khuẩn lạc không đại diện cho cả quần thể.
3. Quy trình phân tích khác nhau: cách che vùng, ngưỡng độ phủ và bộ gen tham chiếu có thể làm khoảng cách thay đổi vài SNP.
4. Ca bệnh không được lấy mẫu: hai chủng cách nhau 2 SNP có thể cùng bị lây từ một người thứ ba chưa được giải trình tự.

```media
{"items": [{"kind": "image", "src": "media/snp-threshold-data.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "Số liệu gốc của ngưỡng 5 và 12 SNP: khoảng cách di truyền giữa các chủng có liên hệ (A) và tốc độ biến đổi theo thời gian (B)", "note": "Biểu đồ A: gần như mọi cặp trong cùng một người bệnh hoặc cùng hộ gia đình nằm dưới đường 5 SNP. Đường 12 SNP là mức mà phía trên đó khó có lây truyền trực tiếp. Vẫn có ngoại lệ, vì vậy ngưỡng chỉ mang tính tham khảo.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 2. CC BY 4.0.", "w": 754, "h": 328}]}
```

### Cùng một dữ liệu, quy trình khác cho kết quả khác

Walter và cộng sự (2020) phân tích cùng một ổ dịch bằng năm quy trình khác nhau. Trung vị khoảng cách giữa các cặp dao động từ 1 đến 42 SNP. Với một quy trình, 80,7% số cặp cách nhau từ 5 SNP trở xuống. Với hai quy trình khác, tỷ lệ này dưới 0,5%. Trước khi lọc, từ 39,8% đến 71,0% lỗi dương tính giả nằm ở các gen PE/PPE, dù nhóm gen này chỉ chiếm khoảng 6% bộ gen.

Do đó không nên áp ngưỡng của một nghiên cứu cho khoảng cách tính bằng quy trình khác. Cũng không nên so sánh trực tiếp khoảng cách do hai phòng xét nghiệm tính nếu chưa phân tích lại bằng cùng một quy trình.

### Ngưỡng phù hợp còn phụ thuộc vào bối cảnh

Một nghiên cứu mô phỏng tìm ngưỡng cần thiết để giữ lại 95% số cặp lây truyền thật (Menardo, 2022). Ngưỡng này là 10 SNP khi giai đoạn tiềm ẩn dài, 6 SNP khi trung bình và 5 SNP khi ngắn. Khi chỉ lấy mẫu được 25% số ca bệnh, ngưỡng cần thiết là 8 SNP. Khi lấy mẫu đủ mọi ca, ngưỡng còn 4 SNP. Các con số này đến từ mô hình, không phải khuyến cáo thực hành. Kết quả cho thấy không có một ngưỡng đúng cho mọi nơi.

Một hướng khác là bỏ ngưỡng cố định và ước tính xác suất lây truyền từ cả khoảng cách SNP, ngày lấy mẫu và tốc độ đột biến (Stimson và cộng sự, 2019). Cách này trả lời gần hơn với câu hỏi của người điều tra: có bao nhiêu lần lây truyền nằm giữa hai ca bệnh.

```vn
{"en": "Vietnamese isolates have been used to show that **the pathway to resistance is not the same in every lineage.** A genomic study of a diverse Vietnamese collection found lineage-specific differences in how often resistance was acquired and how readily resistant strains were transmitted, with different lineages taking characteristic mutational routes.\n\nTwo practical consequences for anyone reading genomes here. First, a resistance prediction tool trained mostly on one lineage may behave differently on local isolates. Second, when you interpret a cluster, the lineage is part of the story, not a label to be dropped once the SNP distance is calculated.", "vi": "Các chủng phân lập ở Việt Nam đã được dùng để cho thấy **con đường dẫn tới kháng thuốc không giống nhau ở mọi lineage.** Một nghiên cứu hệ gen trên một bộ sưu tập đa dạng của Việt Nam đã tìm thấy khác biệt theo lineage về tần suất xuất hiện kháng thuốc và mức độ dễ lây lan của các chủng kháng thuốc, với mỗi lineage đi theo những lối đột biến đặc trưng riêng.\n\nCó hai hệ quả thực tế cho người đọc hệ gen ở đây. Thứ nhất, một công cụ dự đoán kháng thuốc được huấn luyện chủ yếu trên một lineage có thể hành xử khác đi trên các chủng tại chỗ. Thứ hai, khi bạn diễn giải một cụm lây truyền, lineage là một phần của câu chuyện chứ không phải cái nhãn để bỏ đi sau khi đã tính xong khoảng cách SNP (SNP distance)."}
```

### Dùng khoảng cách SNP để phân biệt tái phát và tái nhiễm

Khi lao xuất hiện trở lại sau điều trị, giải trình tự chủng cũ và chủng mới giúp phân biệt hai khả năng. Tái phát là chủng cũ hoạt động trở lại. Tái nhiễm là nhiễm một chủng khác. Theo tổng quan của Meehan và cộng sự (2019), các nghiên cứu thường dùng ngưỡng sau:

| Khoảng cách giữa hai lần mắc | Cách hiểu thường dùng |
| --- | --- |
| Dưới 6 hoặc dưới 10 SNP | Tái phát |
| Trên 100 SNP | Tái nhiễm |
| Ở giữa hai mức | Chưa kết luận được chỉ bằng khoảng cách |

Các ngưỡng này do nhà nghiên cứu tự chọn, chưa có chuẩn chung. Ở nơi lao lưu hành cao, tái nhiễm bằng một chủng rất giống chủng cũ vẫn có thể xảy ra.

### Vì sao ngưỡng khó dùng hơn ở nơi có nhiều lao

Ở nước ít lao, khoảng cách SNP thường chia thành hai nhóm tách biệt: các cặp có liên hệ rất gần nhau, các cặp không liên hệ rất xa nhau. Ở nơi có nhiều lao, khoảng cách trải liên tục và không có điểm chia rõ. Việc suy luận trong cùng một hộ gia đình hoặc một cơ sở cũng khó, vì nhiều người mang chủng gần như giống hệt nhau (Meehan và cộng sự, 2019).

Phần lớn các ca liên quan về hệ gen ở nơi có nhiều lao không có tiếp xúc gần đã biết (Brown và cộng sự, 2026). Không tìm thấy tiếp xúc vì vậy không đủ để bác bỏ một cụm lây truyền.

### Một cụm lớn thường bắt nguồn từ ít người

Siêu lây nhiễm (superspreading) là hiện tượng phần lớn trường hợp thứ phát bắt nguồn từ một số ít người bệnh. Tổng quan của Brown và cộng sự (2026) nêu các ví dụ:

- Trong một thí nghiệm kinh điển, chuột lang hít không khí từ phòng của 61 người bệnh. Có 53 người (87%) không gây ra trường hợp nhiễm nào, trong khi một người gây ra 14 trường hợp.
- Tại Úc, khoảng 10% nguồn lây gây ra khoảng 75% số trường hợp nhiễm.
- Qua phân tích kích thước các cụm hệ gen ở nhiều nơi, 80% số lần lây truyền ước tính do 2% đến 31% nguồn lây gây ra.

Khi điều tra một cụm, cần tìm cả người có khả năng lây mạnh và địa điểm có nhiều người tiếp xúc. Các con số trên có thể cao hơn thực tế, vì ổ dịch lớn dễ được phát hiện và được điều tra kỹ hơn.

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

### Khi báo cáo một khoảng cách SNP

Một con số chỉ dùng được khi đi kèm đủ thông tin sau:

1. Quy trình phân tích, bộ gen tham chiếu và các vùng đã loại bỏ.
2. Tỷ lệ bộ gen được phủ ở cả hai chủng. Thiếu dữ liệu làm khoảng cách nhỏ đi một cách giả tạo nếu vị trí thiếu bị bỏ qua.
3. Ngày lấy mẫu của từng chủng, vì khoảng cách tăng theo thời gian.
4. Tỷ lệ ca bệnh trong vùng đã được giải trình tự.
5. Dữ liệu dịch tễ: nơi ở, nơi làm việc, thời gian ho, lần tiếp xúc.
6. Câu kết luận đúng mức, ví dụ "phù hợp với lây truyền gần đây" thay cho "A lây cho B".

## Ý chính

- MTB tích lũy khoảng 0,3 đến 0,5 SNP mỗi năm, nên các cặp lây gần đây thường cách nhau ≤5 SNP.
- ≤12 SNP là giới hạn ngoài thường dùng cho khả năng có liên quan.
- Khoảng cách lớn giúp loại trừ lây truyền gần đây tốt hơn là khoảng cách nhỏ giúp khẳng định.
- Quy trình phân tích có thể làm khoảng cách thay đổi rất nhiều, nên chỉ so sánh các khoảng cách tính bằng cùng một quy trình.
- Khoảng cách SNP không có hướng và không loại trừ được người trung gian chưa lấy mẫu.
- Ở nơi có nhiều lao, khoảng cách SNP trải liên tục nên ngưỡng kém rõ ràng hơn.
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
- Wang JL và cộng sự. Clinical Mycobacterium tuberculosis isolates exhibit a molecular clock rate below 1 SNP per genome per year. *Front Microbiol* 2025. [PMID 40584032](https://pubmed.ncbi.nlm.nih.gov/40584032/) · [DOI](https://doi.org/10.3389/fmicb.2025.1591792) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12202658/)
- Walter KS và cộng sự. Genomic variant-identification methods may alter Mycobacterium tuberculosis transmission inferences. *Microb Genom* 2020. [DOI](https://doi.org/10.1099/mgen.0.000418) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7641424/)
- Menardo F và cộng sự. The molecular clock of Mycobacterium tuberculosis. *PLoS Pathog* 2019. [DOI](https://doi.org/10.1371/journal.ppat.1008067) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6759198/)
- Menardo F. Understanding drivers of phylogenetic clustering and terminal branch lengths distribution in epidemics of Mycobacterium tuberculosis. *eLife* 2022. [DOI](https://doi.org/10.7554/eLife.76780) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9239681/)
- Stimson J và cộng sự. Beyond the SNP threshold: identifying outbreak clusters using inferred transmissions. *Mol Biol Evol* 2019. [DOI](https://doi.org/10.1093/molbev/msy242) (mới đọc tóm tắt)
- Brown TS và cộng sự. Understanding and exploiting superspreading to disrupt Mycobacterium tuberculosis transmission. *Lancet Infect Dis* 2026. [DOI](https://doi.org/10.1016/S1473-3099%2826%2900168-4)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Lan Y và cộng sự. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12371702/)
