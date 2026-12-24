# Gene PE/PPE và các vùng lặp

> Một phần mười bộ gen mà phần lớn quy trình phân tích âm thầm loại bỏ.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 02-04
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phiếu kết quả giải trình tự toàn bộ hệ gen ghi dòng cảnh báo: "đã loại trừ vùng PE/PPE". Như vậy khoảng một phần mười bộ gen đã bị loại khỏi phân tích. Bài đọc này trả lời câu hỏi: việc loại bỏ đó ảnh hưởng đến kết quả nào và không ảnh hưởng đến kết quả nào.

## Khái niệm

**PE** và **PPE** là hai họ protein của vi khuẩn lao, đặt tên theo motif bảo tồn gần đầu chuỗi: Pro-Glu và Pro-Pro-Glu. Ở *M. tuberculosis* có khoảng 170 protein như vậy, chiếm chừng 10% khả năng mã hóa. Chúng đã được chú ý ngay trong bài báo bộ gen đầu tiên, mô tả là "hai họ protein giàu glycine mới, có cấu trúc lặp lại".

Hai đặc điểm làm cho nhóm gen này khó phân tích:

- **Chúng lặp lại.** Phân họ PE_PGRS đầy các đoạn giàu GC đa hình; phân họ PPE-MPTR chứa các đoạn lặp song song đa hình lớn. Các đoạn đọc ngắn không thể xác định được một vị trí duy nhất bên trong vùng lặp, nên việc gióng trở nên không rõ ràng.
- **Chúng khác nhau giữa các chủng.** Đặc điểm này có giá trị về mặt sinh học nhưng gây khó khăn về mặt kỹ thuật.

### Chúng làm gì?

Nhiều năm liền, cách giải thích quen thuộc là protein PE/PPE đóng vai trò kháng nguyên bề mặt thay đổi được, như một màn khói giúp vi khuẩn đổi áo. Một bài tổng quan phát sinh loài kỹ lưỡng lập luận rằng dữ liệu không ủng hộ điều đó: các họ này không hành xử như kháng nguyên biến đổi kinh điển, dù một số thành viên rõ ràng có vai trò trong độc lực.

Những điều vững hơn:

- Nhiều protein trong số đó **được tiết ra bề mặt tế bào** qua hệ thống type VII secretion ESX-5 và ESX-1.
- Việc tiết phân họ PE_PGRS và PPE-MPTR phụ thuộc vào locus **PPE38/71** còn hoạt động. BCG và một số chủng thích nghi với động vật đã mất locus này do mất đoạn RD5, nên không tiết được khoảng 89 protein bề mặt loại đó.
- Khôi phục khả năng tiết đó ở BCG tái tổ hợp làm thay đổi tập hợp kháng nguyên nhưng không cải thiện khả năng bảo vệ trên hai mô hình chuột, đi ngược lại ý tưởng đơn giản "càng nhiều kháng nguyên thì vắc-xin càng tốt".

```reveal
[
 {"q": "Nếu protein PE/PPE đúng là kháng nguyên biến đổi kinh điển, ta sẽ mong thấy gì trong dữ liệu trình tự?", "a": "Chọn lọc dương mạnh trên các vùng lộ ra và biến đổi, với mức đa dạng được duy trì trong quần thể, như gen var của Plasmodium hay pili của Neisseria. Bằng chứng phát sinh loài ở M. tuberculosis không cho thấy mẫu hình đó một cách nhất quán."},
 {"q": "Vì sao BCG không tiết được nhiều protein PE_PGRS?", "a": "Mất đoạn RD5 lấy mất locus ppe38/71 cần cho việc tiết chúng, nên các protein này nằm lại bên trong."}
]
```

### Vì sao nhóm gen này khó phân tích, và vì sao vắc-xin vẫn cần đến chúng

Một bài tổng quan năm 2025 về họ protein PE/PPE nêu hai điểm có ý nghĩa trái chiều nhau.

**Cấu trúc giải thích khó khăn khi giải trình tự.** Họ protein này chia thành PE và PE_PGRS, PPE và PPE_MPTR. Vùng đầu N tương đối bảo tồn. Vùng đầu C của PE_PGRS và PPE_MPTR mới là nơi tập trung tính đa hình, được tạo nên từ các đoạn lặp giàu glycine như Gly-Gly-Ala và Gly-Gly-Asn. Các đoạn đọc ngắn không thể xác định được vị trí duy nhất bên trong một chuỗi lặp gần như giống hệt nhau. Đây chính là lý do các vùng này thường bị che khi phân tích.

**Cũng chính những vùng đó có giá trị về miễn dịch.** Nhóm gen PE/PPE chiếm khoảng 10% bộ gen, nằm tập trung gần các locus tiết ESX-1 và ESX-5, và vùng đầu N bảo tồn chứa nhiều epitope cho tế bào T. Hai ứng viên vắc-xin xây dựng trên họ protein này, gồm M72/AS01E và ID93/GLA-SE, đã bước vào giai đoạn thử nghiệm lâm sàng.

Như vậy, chuyên ngành đang phải chấp nhận đồng thời hai thực tế: phần bộ gen mà các quy trình phân tích thường loại bỏ lại chứa một số kháng nguyên vắc-xin triển vọng nhất. Hai trở ngại chính hiện nay là tính đa dạng của epitope và sự dư thừa chức năng trong nội bộ họ protein.

*Nguồn: Zhang Z và cộng sự. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects. 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/)*

```media
{"items": [{"kind": "image", "src": "media/repeats-pangenome.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/", "title": "Trình tự lặp lại làm sai lệch việc dựng hệ gen toàn thể của M. tuberculosis", "note": "Khi không có trình tự lặp lại (phía trên), thuật toán nhận diện đúng các gen tương đồng. Khi có trình tự lặp lại như họ PE/PPE và IS6110 (phía dưới), thuật toán tách nhầm các gen tương đồng, khiến số gen không cốt lõi có vẻ nhiều hơn thực tế.", "credit": "Negrete-Paz AM et al., Front Microbiol 2025;16:1695567, Figure 1. CC BY 4.0.", "w": 1400, "h": 1318}]}
```

### Khi đọc được trọn vẹn nhóm gen này thì thấy gì

Nhóm nghiên cứu đã lắp ráp 216 bộ gen hoàn chỉnh từ chủng lâm sàng và phân tích riêng 169 gen PE/PPE, trong đó 109 gen có mặt ở mọi bộ gen ([García-Marín và cộng sự 2026](https://doi.org/10.1038/s41467-026-73869-5)).

**Mức đa dạng rất không đồng đều.** Trong cùng một họ, có gen gần như bất biến, có gen biến đổi rất mạnh, và ngay bên trong một gen mức đa dạng cũng phân bố không đều. Nguồn gây đa dạng chính không phải là đột biến điểm tích lũy dần, mà là **chuyển đổi gen (gene conversion)**, tức việc một đoạn trình tự của gen này được thay bằng đoạn tương ứng của gen họ hàng. Nhóm tác giả xác định 172 sự kiện như vậy ở 28 gen PE/PPE.

Điều này giải thích vì sao nhóm gen này gây khó cho phân tích hệ gen: một sự kiện chuyển đổi gen có thể tạo ra hàng chục vị trí khác biệt cùng lúc. Trong phân tích lây truyền của chính nghiên cứu, một chủng mang sự kiện chuyển đổi giữa hai gen *pe_pgrs* làm xuất hiện thêm 14 vị trí khác biệt, và phải được tính là một sự kiện duy nhất chứ không phải 14 đột biến độc lập.

**Về vắc-xin, kết quả có hai mặt.** Các epitope của kháng nguyên PE/PPE nhìn chung được bảo tồn rất mạnh: tỷ số dN/dS ở vùng epitope là 0,17, so với 0,48 và 0,45 ở các vùng khác, tức là chọn lọc thanh lọc (purifying selection) đang giữ cho những vùng này ít thay đổi. Đây là tin tốt cho một kháng nguyên vắc-xin, vì nghĩa là đích nhắm tương đối ổn định.

Nhưng có ngoại lệ, và ngoại lệ rơi đúng vào nhóm gen đang được quan tâm: các epitope của *ppe57*, *ppe19* và *ppe18* có xảy ra chuyển đổi gen và tích lũy nhiều thay đổi acid amin. Nhóm tác giả cũng ghi nhận một đoạn mất 6 base ảnh hưởng một epitope của *ppe18* ở hai chủng, và một đoạn mất 4.670 base ảnh hưởng một epitope của *pe_pgrs35* ở một chủng. Hệ quả của những thay đổi này đối với đáp ứng vắc-xin chưa được biết, và chính nhóm tác giả nêu như vậy.

Điều cần rút ra: phần bộ gen bị che không chỉ khó đọc, mà còn biến đổi theo một cơ chế khác với phần còn lại, nên không thể suy từ phần còn lại ra.

## Trong thực tế

- **Dự đoán kháng thuốc thường quy không bị ảnh hưởng.** Không có yếu tố kháng thuốc hàng một hay hàng hai nào nằm trong gen PE/PPE, nên che các vùng này không làm hỏng phiếu TB-Profiler.
- **Phân tích lây truyền bị ảnh hưởng chút ít.** Loại bỏ vùng lặp làm mất một số vị trí biến đổi, giảm nhẹ khả năng phân biệt giữa các chủng rất gần nhau. Các ngưỡng khoảng cách SNP (SNP distance) chuẩn vốn đã được xây dựng với giả định các vùng này bị che.
- **Nghiên cứu kháng nguyên và vắc-xin bị ảnh hưởng rất nhiều.** Nếu câu hỏi nghiên cứu liên quan đến kháng nguyên, việc che vùng PE/PPE đồng nghĩa với loại bỏ chính dữ liệu cần tìm. Trường hợp này cần giải trình tự đoạn đọc dài hoặc lắp ráp có chủ đích.
- **Coi chừng SNP giả.** Các đoạn đọc từ gen PE_PGRS này có thể gióng nhầm sang gen khác. Nếu quy trình phân tích không che các vùng đó, kết quả sẽ xuất hiện từng cụm biến thể giả, và các biến thể này biến mất khi kiểm tra lại kỹ.

```match
{"prompt": "Ghép mỗi tình huống với mức độ quan trọng của việc che vùng PE/PPE.", "pairs": [["Dự đoán kháng rifampicin", "Không quan trọng"], ["Xác định hai chủng có liên quan khi cách nhau 5 SNP", "Quan trọng chút ít"], ["Chọn kháng nguyên cho vắc-xin mới", "Rất quan trọng"], ["Giải thích vì sao BCG khác M. tuberculosis", "Rất quan trọng"], ["Đếm số read map được vào bộ gen", "Quan trọng chút ít"]]}
```

## Ý chính

- PE và PPE là khoảng 170 protein lặp lại của vi khuẩn lao, chiếm chừng một phần mười bộ gen.
- Các quy trình phân tích dùng đoạn đọc ngắn che các vùng này, vì vùng lặp làm việc gióng trở nên không rõ ràng.
- Chúng không đơn thuần là kháng nguyên biến đổi; một số thành viên có vai trò trong độc lực và quá trình tiết.
- Che vùng này an toàn cho dự đoán kháng thuốc, tốn kém chút ít cho phân tích lây truyền, và là tai họa cho nghiên cứu kháng nguyên.
- Chuyển đổi gen (gene conversion), chứ không phải đột biến điểm tích lũy dần, là nguồn đa dạng chính trong họ PE/PPE: 172 sự kiện ở 28 gen trong 216 bộ gen hoàn chỉnh.
- Một sự kiện chuyển đổi gen có thể tạo ra hàng chục vị trí khác biệt cùng lúc, nên phải được tính là một sự kiện trong phân tích lây truyền.
- Epitope của kháng nguyên PE/PPE nhìn chung được bảo tồn mạnh, nhưng epitope của ppe57, ppe19 và ppe18 có xảy ra chuyển đổi gen.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| PE/PPE | Đoạn lặp vô dụng | Hai họ lớn đặt tên theo motif Pro-Glu và Pro-Pro-Glu, nhiều protein được tiết ra bề mặt |
| Che vùng (masking) | Xóa dữ liệu | Loại vùng đó khỏi bước gọi biến thể vì map không đáng tin ở đó |
| PE_PGRS | Một gen | Một phân họ giàu các đoạn GC đa hình |

## Đọc thêm

- Fishbein S và cộng sự. Phylogeny to function: PE/PPE protein evolution and impact on Mycobacterium tuberculosis pathogenicity. *Mol Microbiol* 2015. [PMID 25727695](https://pubmed.ncbi.nlm.nih.gov/25727695/) · [DOI](https://doi.org/10.1111/mmi.12981)
- Ates LS và cộng sự. RD5-mediated lack of PE_PGRS and PPE-MPTR export in BCG vaccine strains results in strong reduction of antigenic repertoire but little impact on protection. *PLoS Pathog* 2018. [PMID 29912964](https://pubmed.ncbi.nlm.nih.gov/29912964/) · [DOI](https://doi.org/10.1371/journal.ppat.1007139)
- Cole ST và cộng sự. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)
- García-Marín AM và cộng sự. Complete genomes reveal a refined map of Mycobacterium tuberculosis genetic diversity across evolutionary scales. *Nat Commun* 2026. [PMID 42251028](https://pubmed.ncbi.nlm.nih.gov/42251028/) · [DOI](https://doi.org/10.1038/s41467-026-73869-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13396471/)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Zhang Z và cộng sự. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects for tuberculosis control. *Front Immunol* 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/) · [DOI](https://doi.org/10.3389/fimmu.2025.1606311) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209268/)
- Chen B và cộng sự. Evolution of the PE_PGRS Proteins of Mycobacteria: Are All Equal or Are Some More Equal than Others? *Biology (Basel)* 2025. [PMID 40136504](https://pubmed.ncbi.nlm.nih.gov/40136504/) · [DOI](https://doi.org/10.3390/biology14030247) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11939664/)
