# Ethambutol và pyrazinamide

> Hai thuốc có trong mọi phác đồ, và cũng là hai kết quả ít được tin tưởng nhất.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Pyrazinamide và ethambutol có mặt trong gần như mọi phác đồ, và cũng là hai thuốc mà kết quả kháng sinh đồ ít được tin tưởng nhất. Xét nghiệm kiểu hình với pyrazinamide nổi tiếng là thiếu ổn định, còn dự đoán kiểu gen cho cả hai thuốc này yếu nhất trong nhóm thuốc hàng một.

Bài này nói về nguyên nhân, và về cách xử trí một kết quả mà ta chỉ tin được một nửa.

## Khái niệm

### Pyrazinamide: tiền thuốc chỉ hoạt động trong môi trường acid

Pyrazinamide vào vi khuẩn và được enzyme **pyrazinamidase do gen *pncA* mã hóa** chuyển thành **acid pyrazinoic**. Theo giả thuyết kinh điển, acid này tích tụ và làm acid hóa bào tương; đích phân tử được trình bày ở phần sau. Thuốc chủ yếu tác động lên trực khuẩn chuyển hóa chậm trong điều kiện acid, và đây được xem là lý do thuốc rút ngắn thời gian điều trị rất hiệu quả dù trông có vẻ yếu khi nuôi cấy ở điều kiện chuẩn.

Kháng thuốc gần như hoàn toàn do **đột biến mất chức năng nằm rải rác khắp gen *pncA* và vùng khởi động của nó** ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)). Đây là khác biệt mấu chốt so với *rpoB*:

| | Rifampicin | Pyrazinamide |
| --- | --- | --- |
| Gen | *rpoB* | *pncA* |
| Dạng đột biến | vài thay thế lặp lại trong một cửa sổ 81 cặp base | hàng trăm đột biến khác nhau ở bất kỳ vị trí nào của gen |
| Khả năng dự đoán | một bộ đầu dò ngắn là đủ | cần cả gen, và các đột biến mới rất khó phân loại |

Bất kỳ thay đổi nào phá hủy chức năng enzyme đều đủ gây kháng thuốc: thay thế acid amin, lệch khung, chèn, mất đoạn, dừng sớm. Vì gần như mỗi người bệnh mới đều có thể mang một đột biến mới, danh mục đột biến tích lũy rất nhiều biến thể chưa rõ ý nghĩa đối với pyrazinamide.

Xét nghiệm kiểu hình cũng khó, vì phải thực hiện ở pH acid, nơi *M. tuberculosis* phát triển kém và ảnh hưởng của lượng vi khuẩn cấy vào rất lớn. Cả hai con đường xét nghiệm đều yếu, điều này là bất thường.

```media
{"items": [{"kind": "image", "src": "media/pnca-mutations-scattered.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9887390/", "title": "Đột biến ở pncA nằm rải khắp gen", "note": "So với bản đồ rpoB ở bài 05-03: không có đoạn ngắn nào tập trung đột biến. Chữ đỏ là các đột biến chèn hoặc mất đoạn. Vì vậy phải giải trình tự cả gen, một bộ đầu dò ngắn không đủ.", "credit": "Rossini NO and Dias MVB, Genet Mol Biol 2023;46:e20220261, Figure 6. CC BY 4.0. Đã cắt, chỉ lấy phần A.", "w": 666, "h": 530}]}
```

### Kháng pyrazinamide thực sự gây thiệt hại gì cho người bệnh

Một tổng quan hệ thống (systematic review) và phân tích gộp (meta-analysis) trên bảy nghiên cứu thuần tập (cohort study) ở người lớn mắc lao kháng thuốc cho thấy kháng pyrazinamide **không liên quan có ý nghĩa với kết cục điều trị chung** (OR 0,77; KTC 95% 0,38 đến 1,53) nhưng **liên quan nhất quán với chậm chuyển âm đờm nuôi cấy** ([Edwar 2026](https://doi.org/10.1016/j.jctube.2026.100649)):

| Chỉ số | Ước tính gộp |
| --- | --- |
| Tỷ số nguy cơ thô cho chuyển âm nuôi cấy, xét nghiệm kiểu hình | 0,50 (KTC 95% 0,39 đến 0,71) |
| Tỷ số nguy cơ thô, xét nghiệm kiểu gen | 0,51 (KTC 95% 0,35 đến 0,75) |
| Tỷ số nguy cơ hiệu chỉnh, xét nghiệm kiểu gen | 0,44 (KTC 95% 0,29 đến 0,68) |

Cần đọc kỹ: tốc độ chuyển âm chậm hơn, khoảng một nửa, nhưng kết cục cuối cùng trong các thuần tập này không khác biệt có ý nghĩa. Chỉ năm nghiên cứu được đưa vào phân tích gộp, tức nền bằng chứng còn nhỏ.

### Ethambutol: đích tác động dịch chuyển, không phải công tắc bật tắt

Ethambutol ức chế các **enzyme arabinosyl transferase** do **operon *embCAB*** mã hóa, vốn xây dựng phần arabinan của arabinogalactan và lipoarabinomannan. Kháng thuốc chủ yếu do các thay thế trên ***embB*, nhất là tại codon 306** (M306V, M306I, M306L), cùng đóng góp từ codon 406 và 497 và từ thay đổi ở vùng khởi động *embA* ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

Hai đặc điểm khiến ethambutol khó xử lý:

- **Kháng thuốc có mức độ, không phải nhị phân.** Các thay thế tại embB306 nâng nồng độ ức chế tối thiểu (minimum inhibitory concentration) lên quanh nồng độ tới hạn (critical concentration), nên cùng một chủng có thể cho kết quả kháng ở phòng xét nghiệm này và nhạy ở phòng xét nghiệm khác.
- **Đột biến embB306 xuất hiện cả ở những chủng vẫn cho kết quả nhạy thuốc**, và liên quan đến việc hình thành thêm kháng thuốc về sau. Chúng là dấu hiệu của một chủng đang chịu áp lực thuốc, không chỉ là dấu hiệu kháng ethambutol.

### Acid pyrazinoic làm vi khuẩn tự phá hủy đích của thuốc

Giả thuyết kinh điển cho rằng acid pyrazinoic làm acid hóa bào tương. Các nghiên cứu gần đây ủng hộ một đích cụ thể hơn: **PanD**, enzyme tổng hợp beta-alanine, chất cần cho quá trình tạo coenzyme A.

- Acid pyrazinoic gắn vào vị trí hoạt động của PanD, và các đột biến kháng thuốc trên *panD* làm thuốc gắn yếu hơn, rời ra nhanh hơn ([Sun 2020](https://doi.org/10.1038/s41467-019-14238-3)).
- Bản thân acid pyrazinoic chỉ ức chế enzyme rất yếu. Tác dụng chính là khiến PanD bị hệ thống **ClpC1-ClpP** của vi khuẩn phân hủy ([Gopal 2020](https://doi.org/10.1038/s41467-020-15516-1)).

Nói cách khác, pyrazinamide hoạt động như một **chất gây phân hủy đích (target degrader)**, một hướng đang được theo đuổi trong phát triển thuốc cho nhiều bệnh. Cơ chế này cũng giải thích vì sao đột biến ở *clpC1* gây kháng acid pyrazinoic: 8 trong 9 chủng kháng không mang đột biến *panD* được giải trình tự có đột biến ở gen này ([Yee 2017](https://doi.org/10.1128/aac.02342-16)). Tất cả là dữ liệu trong ống nghiệm.

Đóng góp của các gen này trên lâm sàng còn nhỏ. Trên 296 chủng, phần lớn là siêu kháng, xét riêng *pncA* đạt độ nhạy 90% và độ đặc hiệu 65%; thêm *rpsA* và *panD* chỉ có thể tăng độ nhạy khoảng 2% ([Ramirez-Busby 2017](https://doi.org/10.1038/s41598-017-03452-y)).

### Pyrazinamide phụ thuộc vào nơi vi khuẩn trú ẩn

- **Trong đại thực bào người (in vitro):** pyrazinamide tích lũy và có tác dụng mạnh nhất với vi khuẩn nằm trong phagosome đã acid hóa. Bedaquiline làm tăng tích lũy pyrazinamide thông qua tế bào chủ ([Santucci 2021](https://doi.org/10.1038/s41467-021-24127-3)).
- **Trong tổn thương ở chuột C3HeB/FeJ:** bã đậu có pH 7,5, khoảng pH mà pyrazinamide gần như mất tác dụng khi thử trong môi trường nuôi cấy ([Irwin 2016](https://doi.org/10.1021/acsinfecdis.5b00127)).
- **Trong mô hình thỏ:** thuốc vẫn diệt được vi khuẩn trong tổn thương hoại tử, nhưng tác dụng chậm ([Blanc 2018](https://doi.org/10.1084/jem.20180518)).

Các kết quả này chưa khớp nhau hoàn toàn. pH bã đậu ở người cũng dao động: một nghiên cứu trên 10 người bệnh đang dùng pyrazinamide đo được trung vị 5,5, trong khi phần lớn tổn thương trưởng thành được mô tả là gần trung tính ([Sarathy 2020](https://doi.org/10.1128/cmr.00159-19)). Vì vậy, "pyrazinamide tác dụng ở vùng acid" là một nhận định đúng nhưng chưa đủ.

```media
{"items": [{"kind": "image", "src": "media/pyrazinamide-acid-cycle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11361689/", "title": "Đường đi của pyrazinamide (PZA) và acid pyrazinoic (POA) qua màng vi khuẩn", "note": "Trong tế bào, PZA được chuyển thành POA rồi bị đẩy ra ngoài. Ở môi trường acid, POA nhận thêm ion hydro thành HPOA và đi ngược vào trong. Vòng lặp này giải thích vì sao thuốc phụ thuộc vào độ acid của nơi vi khuẩn cư trú.", "credit": "Requena D et al., PLoS One 2024;19:e0309352, Figure 1. CC BY 4.0. Đã cắt, chỉ lấy phần A.", "w": 1272, "h": 657}]}
```

### Ethambutol gắn vào chỗ của cả hai cơ chất

Cấu trúc của phức hợp EmbA-EmbB và EmbC-EmbC cho thấy ethambutol chiếm đúng vị trí mà cả chất cho và chất nhận đường cần gắn vào, và phần lớn đột biến kháng thuốc nằm gần vị trí này ([Zhang 2020](https://doi.org/10.1126/science.aba9102)).

Một đột biến đơn lẻ thường chỉ nâng nồng độ ức chế tối thiểu ở mức vừa phải. Trên 159 chủng lao đa kháng tại Trung Quốc, 109 trong 114 chủng kháng ethambutol có ít nhất một đột biến ở các vùng liên quan, và kháng mức cao đi kèm với **nhiều đột biến cùng lúc**. Giải trình tự đoạn embB300-500 cùng vùng giữa *embC* và *embA* đạt độ chính xác 91,2% ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)).

```media
{"items": [{"kind": "image", "src": "media/embb-ethambutol-inhibition.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7305291/", "title": "EmbB gắn đường arabinose vào thành tế bào, và ethambutol ức chế bước này", "note": "Phần A cho thấy vị trí của arabinogalactan trong thành tế bào. Ở phần B, nhìn vạch NV12 trên bản sắc ký: vạch xuất hiện khi có EmbB và mờ đi khi thêm ethambutol. Vạch mờ nghĩa là enzyme tạo ra ít sản phẩm hơn.", "credit": "Zhang L et al., Protein Cell 2020;11:505-517, Figure 1. CC BY 4.0.", "w": 750, "h": 312}]}
```

### Mỗi đột biến *embB* nâng nồng độ ức chế ở mức khác nhau

Toàn văn nghiên cứu trên 159 chủng lao đa kháng tại Trung Quốc cho biết nồng độ ức chế tối thiểu theo từng đột biến ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)):

| Đột biến *embB* | Số chủng | Trung vị nồng độ ức chế tối thiểu (µg/mL) |
| --- | --- | --- |
| M306V | 31 | 8 |
| M306I | 26 | 4 |
| G406A | 10 | 8 |
| Q497R | 9 | 8 |
| G406D | 5 | 4 |

Nghiên cứu này xếp giá trị trên 2 µg/mL là kháng, nên M306I nằm sát ngưỡng. Hai chủng mang M306I vẫn được xếp là nhạy, với giá trị 2 µg/mL.

Phạm vi giải trình tự cũng làm thay đổi kết quả:

| Vùng khảo sát | Độ nhạy | Độ đặc hiệu |
| --- | --- | --- |
| Đoạn embB300-500 | 86,8% | 95,6% |
| Toàn bộ *embB* | 91,2% | 88,9% |
| Toàn bộ *embB* và vùng giữa *embC* với *embA* | 95,6% | 84,4% |

Khảo sát rộng hơn thì phát hiện được nhiều chủng kháng hơn, đổi lại có thêm kết quả kháng giả. Đột biến *ubiA* đơn độc chỉ gặp ở chủng nhạy, nên không nên đọc riêng đột biến này là kháng ethambutol ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)). Các chủng đều là lao đa kháng, nên các tỷ lệ trên không áp dụng cho người bệnh lao nói chung.

### Pyrazinamide có thể cần sự hỗ trợ của tế bào chủ

Pyrazinamide gần như không có hoạt tính ở pH trung tính trong ống nghiệm. Tuy vậy, trong đại thực bào chuột nuôi ở pH trung tính, thuốc vẫn kích hoạt tự thực bào (autophagy) và làm giảm số vi khuẩn. Hiện tượng này không xảy ra với chủng mang đột biến *pncA* kháng thuốc ([Kim 2012](https://doi.org/10.1016/j.chom.2012.03.008)). Các tác giả cho rằng tự thực bào đưa vi khuẩn vào khoang acid hơn, nơi thuốc tác dụng tốt. Đây là dữ liệu trên tế bào, chưa được xác nhận trên người.

## Trong thực tế

Một phiếu kết quả giải trình tự trên chủng lao đa kháng (MDR-TB) ghi: *pncA* W68R (chưa rõ ý nghĩa), *embB* M306V.

Những điều kết quả này hỗ trợ:

- Coi ethambutol là thuốc không đáng tin cậy. Trong phác đồ lao đa kháng, thuốc này vốn cũng không phải thuốc nòng cốt.
- *pncA* W68R là thay thế acid amin trong một gen mà mất chức năng là quy luật, nên kháng pyrazinamide là hợp lý nhưng chưa được khẳng định. Nếu phác đồ phụ thuộc vào pyrazinamide thì nên đề nghị làm kháng sinh đồ kiểu hình, dù xét nghiệm này có hạn chế.
- Dự kiến chuyển âm nuôi cấy chậm hơn nếu kháng pyrazinamide là thật, và cần đặt kỳ vọng tương ứng với nhóm lâm sàng, nhưng không kết luận rằng kết cục sẽ xấu hơn.

## Ý chính

- Pyrazinamide là tiền thuốc được PncA hoạt hóa; thuốc tác động trong điều kiện acid lên trực khuẩn chuyển hóa chậm, nên rút ngắn được thời gian điều trị.
- Đột biến *pncA* nằm rải rác khắp gen, nên dự đoán cần giải trình tự toàn bộ gen mà vẫn còn nhiều biến thể chưa rõ ý nghĩa.
- Bằng chứng gộp cho thấy kháng pyrazinamide làm tốc độ chuyển âm nuôi cấy giảm khoảng một nửa nhưng không làm kết cục chung xấu đi có ý nghĩa.
- Kháng ethambutol tập trung ở codon 306 của *embB* và có mức độ chứ không nhị phân, đó là lý do các phòng xét nghiệm cho kết quả khác nhau.
- Thay thế tại embB306 còn là dấu hiệu của chủng đang chịu áp lực thuốc, độc lập với bản thân ethambutol.
- Acid pyrazinoic gắn vào PanD và khiến enzyme này bị phân hủy; đột biến ở *panD* và *clpC1* gây kháng thuốc nhưng ít gặp hơn nhiều so với *pncA*.
- Kháng ethambutol mức cao thường cần nhiều đột biến cùng lúc.
- Đột biến *embB* M306V có trung vị nồng độ ức chế tối thiểu 8 µg/mL, còn M306I chỉ 4 µg/mL, sát ngưỡng; tên đột biến giúp dự đoán khả năng hai phòng xét nghiệm bất đồng.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao dự đoán kiểu gen với pyrazinamide khó hơn với rifampicin?", "options": ["Gen pncA dài hơn rpoB nên khó giải trình tự đầy đủ", "Đột biến kháng nằm rải rác khắp gen pncA", "Gen pncA nằm trên plasmid nên hay bị mất đi", "Kháng pyrazinamide không có cơ sở di truyền"], "answer": 1, "explain": "Bất kỳ thay đổi nào làm mất chức năng đều đủ gây kháng thuốc, nên danh mục đầy các biến thể chưa rõ ý nghĩa."},
 {"q": "Phân tích gộp (meta-analysis) tìm thấy gì về kháng pyrazinamide và kết cục điều trị?", "options": ["Kết cục chung xấu hơn, còn nuôi cấy chuyển âm nhanh hơn", "Kết cục chung không khác, nhưng nuôi cấy chuyển âm chậm hơn", "Kết cục chung tốt hơn và nuôi cấy cũng chuyển âm nhanh hơn", "Không ảnh hưởng tới kết cục chung lẫn tốc độ chuyển âm"], "answer": 1, "explain": "Bảy thuần tập, trong đó năm nghiên cứu vào phân tích gộp. Tỷ số nguy cơ hiệu chỉnh cho chuyển âm là 0,44."},
 {"q": "Vì sao các phòng xét nghiệm bất đồng về tính nhạy cảm với ethambutol?", "options": ["Thuốc không bền nên nồng độ trong môi trường giảm dần", "Đột biến embB306 đưa MIC lên sát nồng độ tới hạn", "Ethambutol không có đích tác động nên không đo được", "Mỗi phòng xét nghiệm dùng môi trường có pH khác nhau"], "answer": 1, "explain": "Kháng thuốc có mức độ chứ không nhị phân, nên một chủng ở ranh giới có thể rơi về bên này hoặc bên kia tùy từng lần xét nghiệm."},
 {"q": "Vì sao pyrazinamide rút ngắn thời gian điều trị dù trông yếu khi nuôi cấy ở điều kiện chuẩn?", "options": ["Nó được dùng với liều cao nên diệt được mọi trực khuẩn", "Nó tác động lên trực khuẩn chuyển hóa chậm ở môi trường acid", "Nó chặn bơm đẩy nên nồng độ rifampicin trong tế bào tăng", "Nó diệt trực khuẩn đang nhân lên nhanh hơn cả isoniazid"], "answer": 1, "explain": "Nuôi cấy ở điều kiện chuẩn không có môi trường acid, nên xét nghiệm đánh giá thấp tác dụng thực của thuốc bên trong tổn thương."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "pncA", "back": "Gen mã hóa pyrazinamidase, enzyme chuyển pyrazinamide thành acid pyrazinoic. Kháng thuốc do đột biến mất chức năng nằm rải rác khắp gen."},
 {"front": "Acid pyrazinoic", "back": "Dạng hoạt động của pyrazinamide. Acid này gắn vào PanD và khiến enzyme bị phân hủy. Thuốc chủ yếu tác động lên trực khuẩn chuyển hóa chậm trong điều kiện acid."},
 {"front": "embB M306V", "back": "Thay thế gây kháng ethambutol phổ biến nhất. Nâng nồng độ ức chế tối thiểu lên quanh nồng độ tới hạn, nên kết quả nằm ở ranh giới và các phòng xét nghiệm cho kết quả khác nhau."},
 {"front": "Biến thể chưa rõ ý nghĩa", "back": "Đột biến tìm thấy trong gen kháng thuốc mà ảnh hưởng lên tính nhạy cảm chưa được xác định. Thường gặp ở pncA vì gen này có rất nhiều đột biến khác nhau."},
 {"front": "Chuyển âm đờm nuôi cấy", "back": "Thời điểm nuôi cấy đờm trở nên âm tính trong quá trình điều trị. Đây là chỉ số về tốc độ phác đồ làm sạch vi khuẩn, khác với kết cục điều trị cuối cùng."},
 {"front": "PanD", "back": "Enzyme tạo beta-alanine cho quá trình tổng hợp coenzyme A. Acid pyrazinoic gắn vào enzyme này và khiến enzyme bị phân hủy."}
]
```

## Đọc thêm

- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Edwar GT và cộng sự. Association of pyrazinamide resistance to treatment outcome in adult drug-resistant tuberculosis patients: a systematic review and meta-analysis. *J Clin Tuberc Other Mycobact Dis* 2026. [PMID 43068210](https://pubmed.ncbi.nlm.nih.gov/43068210/) · [DOI](https://doi.org/10.1016/j.jctube.2026.100649)
- Sun Q và cộng sự. The molecular basis of pyrazinamide activity on Mycobacterium tuberculosis PanD. *Nat Commun* 2020. [PMID 31953389](https://pubmed.ncbi.nlm.nih.gov/31953389/) · [DOI](https://doi.org/10.1038/s41467-019-14238-3)
- Gopal P và cộng sự. Pyrazinamide triggers degradation of its target aspartate decarboxylase. *Nat Commun* 2020. [PMID 32245967](https://pubmed.ncbi.nlm.nih.gov/32245967/) · [DOI](https://doi.org/10.1038/s41467-020-15516-1)
- Yee M và cộng sự. Missense Mutations in the Unfoldase ClpC1 of the Caseinolytic Protease Complex Are Associated with Pyrazinamide Resistance in Mycobacterium tuberculosis. *Antimicrob Agents Chemother* 2017. [PMID 27872068](https://pubmed.ncbi.nlm.nih.gov/27872068/) · [DOI](https://doi.org/10.1128/aac.02342-16)
- Ramirez-Busby SM và cộng sự. A Multinational Analysis of Mutations and Heterogeneity in PZase, RpsA, and PanD Associated with Pyrazinamide Resistance in M/XDR Mycobacterium tuberculosis. *Sci Rep* 2017. [PMID 28630430](https://pubmed.ncbi.nlm.nih.gov/28630430/) · [DOI](https://doi.org/10.1038/s41598-017-03452-y)
- Santucci P và cộng sự. Intracellular localisation of Mycobacterium tuberculosis affects efficacy of the antibiotic pyrazinamide. *Nat Commun* 2021. [PMID 34155215](https://pubmed.ncbi.nlm.nih.gov/34155215/) · [DOI](https://doi.org/10.1038/s41467-021-24127-3)
- Irwin SM và cộng sự. Bedaquiline and Pyrazinamide Treatment Responses Are Affected by Pulmonary Lesion Heterogeneity in *Mycobacterium tuberculosis* Infected C3HeB/FeJ Mice. *ACS Infect Dis* 2016. [PMID 27227164](https://pubmed.ncbi.nlm.nih.gov/27227164/) · [DOI](https://doi.org/10.1021/acsinfecdis.5b00127)
- Blanc L và cộng sự. Impact of immunopathology on the antituberculous activity of pyrazinamide. *J Exp Med* 2018. [PMID 30018074](https://pubmed.ncbi.nlm.nih.gov/30018074/) · [DOI](https://doi.org/10.1084/jem.20180518)
- Sarathy JP, Dartois V. Caseum: a Niche for Mycobacterium tuberculosis Drug-Tolerant Persisters. *Clin Microbiol Rev* 2020. [PMID 32238365](https://pubmed.ncbi.nlm.nih.gov/32238365/) · [DOI](https://doi.org/10.1128/cmr.00159-19)
- Zhang L và cộng sự. Structures of cell wall arabinosyltransferases with the anti-tuberculosis drug ethambutol. *Science* 2020. [PMID 32327601](https://pubmed.ncbi.nlm.nih.gov/32327601/) · [DOI](https://doi.org/10.1126/science.aba9102) (mới đọc phần tóm tắt)
- Li MC và cộng sự. The implications of mutations in multiple genes associated with ethambutol resistance among multidrug-resistant tuberculosis isolates from China. *BMC Microbiol* 2025. [PMID 40025456](https://pubmed.ncbi.nlm.nih.gov/40025456/) · [DOI](https://doi.org/10.1186/s12866-025-03821-y)
- Kim JJ và cộng sự. Host cell autophagy activated by antibiotics is required for their effective antimycobacterial drug action. *Cell Host Microbe* 2012. [PMID 22607799](https://pubmed.ncbi.nlm.nih.gov/22607799/) · [DOI](https://doi.org/10.1016/j.chom.2012.03.008)
