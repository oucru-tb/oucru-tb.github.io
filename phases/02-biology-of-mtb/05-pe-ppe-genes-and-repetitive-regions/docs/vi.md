# Gene PE/PPE và các vùng lặp

> Một phần mười bộ gen mà phần lớn pipeline lặng lẽ bỏ đi.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Hệ gen
**Bài cần học trước:** 02-04
**Thời gian:** ~45 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Bạn mở một phiếu giải trình tự toàn bộ hệ gen và thấy dòng cảnh báo: "đã loại trừ vùng PE/PPE". Khoảng một phần mười bộ gen vừa bị bỏ đi. Có đáng lo không?

## Khái niệm

**PE** và **PPE** là hai họ protein của vi khuẩn lao, đặt tên theo motif bảo tồn gần đầu chuỗi: Pro-Glu và Pro-Pro-Glu. Ở *M. tuberculosis* có khoảng 170 protein như vậy, chiếm chừng 10% khả năng mã hóa. Chúng đã được chú ý ngay trong bài báo bộ gen đầu tiên, mô tả là "hai họ protein giàu glycine mới, có cấu trúc lặp lại".

Hai đặc điểm khiến chúng khó chịu:

- **Chúng lặp lại.** Phân họ PE_PGRS đầy các đoạn giàu GC đa hình; phân họ PPE-MPTR chứa các đoạn lặp song song đa hình lớn. Read ngắn không thể đặt vào một vị trí duy nhất trong vùng lặp, nên việc map trở nên mơ hồ.
- **Chúng khác nhau giữa các chủng.** Vừa thú vị về mặt sinh học, vừa phiền phức về mặt kỹ thuật.

### Chúng làm gì?

Nhiều năm liền, cách giải thích quen thuộc là protein PE/PPE đóng vai trò kháng nguyên bề mặt thay đổi được, như một màn khói giúp vi khuẩn đổi áo. Một bài tổng quan phát sinh loài kỹ lưỡng lập luận rằng dữ liệu không ủng hộ điều đó: các họ này không hành xử như kháng nguyên biến đổi kinh điển, dù một số thành viên rõ ràng có vai trò trong độc lực.

Những điều vững hơn:

- Nhiều protein trong số đó **được tiết ra bề mặt tế bào** qua hệ thống type VII secretion ESX-5 và ESX-1.
- Việc tiết phân họ PE_PGRS và PPE-MPTR phụ thuộc vào locus **PPE38/71** còn hoạt động. BCG và một số chủng thích nghi với động vật đã mất locus này do mất đoạn RD5, nên không tiết được khoảng 89 protein bề mặt loại đó.
- Khôi phục khả năng tiết đó ở BCG tái tổ hợp làm thay đổi tập hợp kháng nguyên nhưng không cải thiện khả năng bảo vệ trên hai mô hình chuột, đi ngược lại ý tưởng đơn giản "càng nhiều kháng nguyên thì vắc-xin càng tốt".

```reveal
[
 {"q": "Nếu protein PE/PPE đúng là kháng nguyên biến đổi kinh điển, ta sẽ mong thấy gì trong dữ liệu trình tự?", "a": "Chọn lọc dương mạnh trên các vùng lộ ra và biến đổi, với mức đa dạng được duy trì trong quần thể, như gene var của Plasmodium hay pili của Neisseria. Bằng chứng phát sinh loài ở M. tuberculosis không cho thấy mẫu hình đó một cách nhất quán."},
 {"q": "Vì sao BCG không tiết được nhiều protein PE_PGRS?", "a": "Mất đoạn RD5 lấy mất locus ppe38/71 cần cho việc tiết chúng, nên các protein này nằm lại bên trong."}
]
```

## Trong thực tế

- **Dự đoán kháng thuốc thường quy không bị ảnh hưởng.** Không có yếu tố kháng thuốc hàng một hay hàng hai nào nằm trong gene PE/PPE, nên che các vùng này không làm hỏng phiếu TB-Profiler.
- **Phân tích lây truyền bị ảnh hưởng chút ít.** Loại bỏ vùng lặp làm mất một số vị trí biến đổi, giảm nhẹ khả năng phân biệt giữa các chủng rất gần nhau. Các ngưỡng SNP-distance chuẩn vốn đã giả định các vùng này được che.
- **Nghiên cứu kháng nguyên và vắc-xin bị ảnh hưởng rất nhiều.** Nếu câu hỏi của bạn là về kháng nguyên, che PE/PPE là xóa mất câu trả lời. Cần giải trình tự read dài hoặc ráp có chủ đích.
- **Coi chừng SNP giả.** Read từ gene PE_PGRS này có thể map nhầm sang gene khác. Nếu pipeline không che chúng, bạn sẽ thấy từng cụm biến thể giả, soi kỹ lại thì biến mất.

```match
{"prompt": "Ghép mỗi tình huống với mức độ quan trọng của việc che vùng PE/PPE.", "pairs": [["Dự đoán kháng rifampicin", "Không quan trọng"], ["Xác định hai chủng có liên quan khi cách nhau 5 SNP", "Quan trọng chút ít"], ["Chọn kháng nguyên cho vắc-xin mới", "Rất quan trọng"], ["Giải thích vì sao BCG khác M. tuberculosis", "Rất quan trọng"], ["Đếm số read map được vào bộ gen", "Quan trọng chút ít"]]}
```

## Ý chính

- PE và PPE là khoảng 170 protein lặp lại của vi khuẩn lao, chiếm chừng một phần mười bộ gen.
- Pipeline read ngắn che chúng đi vì vùng lặp làm việc map trở nên mơ hồ.
- Chúng không đơn thuần là kháng nguyên biến đổi; một số thành viên có vai trò trong độc lực và quá trình tiết.
- Che vùng này an toàn cho dự đoán kháng thuốc, tốn kém chút ít cho phân tích lây truyền, và là tai họa cho nghiên cứu kháng nguyên.

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| PE/PPE | Đoạn lặp vô dụng | Hai họ lớn đặt tên theo motif Pro-Glu và Pro-Pro-Glu, nhiều protein được tiết ra bề mặt |
| Masking (che vùng) | Xóa dữ liệu | Loại vùng đó khỏi bước gọi biến thể vì map không đáng tin ở đó |
| PE_PGRS | Một gene | Một phân họ giàu các đoạn GC đa hình |

## Đọc thêm

- Fishbein S và cộng sự. Phylogeny to function: PE/PPE protein evolution and impact on Mycobacterium tuberculosis pathogenicity. *Mol Microbiol* 2015. [PMID 25727695](https://pubmed.ncbi.nlm.nih.gov/25727695/) · [DOI](https://doi.org/10.1111/mmi.12981)
- Ates LS và cộng sự. RD5-mediated lack of PE_PGRS and PPE-MPTR export in BCG vaccine strains results in strong reduction of antigenic repertoire but little impact on protection. *PLoS Pathog* 2018. [PMID 29912964](https://pubmed.ncbi.nlm.nih.gov/29912964/) · [DOI](https://doi.org/10.1371/journal.ppat.1007139)
- Cole ST và cộng sự. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Zhang Z và cộng sự. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects for tuberculosis control. *Front Immunol* 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/) · [DOI](https://doi.org/10.3389/fimmu.2025.1606311) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209268/)
- Chen B và cộng sự. Evolution of the PE_PGRS Proteins of Mycobacteria: Are All Equal or Are Some More Equal than Others? *Biology (Basel)* 2025. [PMID 40136504](https://pubmed.ncbi.nlm.nih.gov/40136504/) · [DOI](https://doi.org/10.3390/biology14030247) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11939664/)
