# Rifampicin và rpoB

> Một đoạn gen ngắn giải thích gần như toàn bộ, và chính các ngoại lệ mới gây hại.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Xpert MTB/RIF báo kháng rifampicin. Kết quả nuôi cấy trả về nhạy rifampicin. Một trong hai kết quả sai, hoặc cả hai đều đúng và câu hỏi đã được đặt chưa chuẩn.

Kháng rifampicin là cơ chế kháng thuốc được hiểu rõ nhất trong bệnh lao, vậy mà vẫn gây ra bất đồng kết quả hằng tuần ở các phòng xét nghiệm đông việc. Lý do nằm ở bản đồ của một gen duy nhất.

## Khái niệm

### Một gen, một đoạn ngắn

Rifampicin gắn vào **tiểu đơn vị beta của RNA polymerase** do gen ***rpoB*** mã hóa, và chặn quá trình phiên mã. Kháng thuốc gần như hoàn toàn do các thay thế acid amin trong một đoạn 81 cặp base của gen này, gọi là **vùng quyết định kháng rifampicin (RRDR)**, bao phủ các codon 426 đến 452 theo cách đánh số của *M. tuberculosis* hiện đang dùng chuẩn.

Ba thay thế chiếm ưu thế: **S450L**, **H445Y/D** và **D435V**. Riêng S450L chiếm tỷ lệ lớn nhất trên thế giới và gây kháng mức cao. Nghiên cứu cấu trúc cho thấy vì sao mức độ ảnh hưởng khác nhau: mỗi thay thế hoặc loại bỏ một liên kết hydro mà rifampicin cần, hoặc tạo cản trở không gian trong túi gắn thuốc, và mức độ ảnh hưởng quyết định mức kháng thuốc ([Soidah 2025](https://doi.org/10.3390/pathogens15010016)).

Cách đánh số codon là nguồn nhầm lẫn thường gặp. Các bài báo cũ dùng cách đánh số của *Escherichia coli*, trong đó cùng vị trí đó là 531 thay vì 450. S450L và S531L là cùng một đột biến.

```media
{"items": [{"kind": "image", "src": "media/rpob-rrdr-codon-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12844990/", "title": "Bản đồ các codon của rpoB liên quan đến kháng rifampicin", "note": "Đoạn RRDR màu xanh lá chỉ chiếm một phần rất nhỏ của gen. Chữ đỏ là thay thế thường gặp, tập trung ở codon 435, 445 và 450. Chữ vàng là đột biến còn tranh cãi. Codon 170 và 491 nằm ngoài RRDR nên xét nghiệm chỉ khảo sát đoạn này sẽ bỏ sót.", "credit": "Soidah S et al., Pathogens 2025;15:16, Figure 1. CC BY 4.0.", "w": 787, "h": 416}]}
```

```media
{"items": [{"kind": "image", "src": "media/rifampicin-binding-s450l-h445y.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12844990/", "title": "Đột biến S450L và H445Y làm mất liên kết giữa rifampicin và RNA polymerase", "note": "So hình trái với hình phải ở từng hàng. Bên trái, đường đứt màu xanh là liên kết hydro giữ rifampicin tại chỗ. Bên phải, acid amin thay thế làm mất liên kết này và còn chiếm chỗ của thuốc.", "credit": "Soidah S et al., Pathogens 2025;15:16, Figure 6. CC BY 4.0.", "w": 788, "h": 706}]}
```

### Vì sao kháng rifampicin được dùng thay cho lao đa kháng (MDR-TB)

Kháng rifampicin hiếm khi xuất hiện đơn độc. Khi nó xuất hiện thì thường đã có sẵn kháng isoniazid, nên ở hầu hết bối cảnh, kháng rifampicin dự báo lao đa kháng đủ tốt để WHO xếp lao kháng rifampicin và lao đa kháng vào cùng một nhóm trong chương trình, **MDR/RR-TB**. Đây là một nhận định về dịch tễ học, không phải về bản thân gen.

### Đột biến còn tranh cãi: bất đồng kết quả đến từ đâu

Một nhóm thay thế trên *rpoB* gây kháng thuốc mà xét nghiệm kiểu hình ở nồng độ tới hạn (critical concentration) chuẩn thường không phát hiện được. L430P, D435Y, H445L, H445N, H445S, L452P và I491F là những đột biến hay được nhắc đến nhất. Ở đây có hai vấn đề khác nhau bị gộp lại:

- **Kháng mức ranh giới.** Chủng có kháng thuốc, nhưng nồng độ ức chế tối thiểu (minimum inhibitory concentration) chỉ nhỉnh hơn chủng hoang dại và thấp hơn nồng độ tới hạn dùng trong xét nghiệm. Những chủng này liên quan đến kết cục điều trị kém khi được xử trí như chủng nhạy thuốc, đó là lý do có đề xuất hạ ngưỡng phân định.
- **Đột biến nằm ngoài RRDR.** **I491F** nằm ngoài cửa sổ 81 cặp base. Các xét nghiệm dựa trên điểm nóng như Xpert MTB/RIF và xét nghiệm đầu dò đường thẳng không khảo sát vị trí đó, nên kết quả là "nhạy thuốc" giả. Đột biến này phổ biến ở một số vùng của Nam Phi và đã gây ra những ổ dịch được ghi nhận.

Bài tổng quan của Soidah và cộng sự nêu nhận định chung: phát hiện dựa trên điểm nóng làm hạn chế độ nhạy với các biến thể ngoài quy chuẩn, và cần kết hợp khung hệ gen với khung kiểu hình để lấp khoảng trống này ([Soidah 2025](https://doi.org/10.3390/pathogens15010016)). Giải trình tự có đích hoặc toàn bộ hệ gen bao phủ cả gen, và đó là câu trả lời thực tế ở nơi có điều kiện.

### Đột biến câm và nội dung phiếu kết quả cần có

Các thay đổi đồng nghĩa trong vùng RRDR không gây kháng thuốc; dù vậy, một số xét nghiệm phân tử vẫn báo bất thường, vì các thay đổi này làm nhiễu việc gắn đầu dò. Phiếu kết quả nêu rõ thay đổi nucleotide cho phép xử lý tình huống này; phiếu chỉ ghi "phát hiện kháng rifampicin" thì không ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

### Kháng rifampicin làm hỏng nhịp phiên mã, và NusG giúp sửa lại

Vì sao S450L làm vi khuẩn yếu đi? Enzyme RNA polymerase mang đột biến này **tạm dừng và kết thúc phiên mã quá thường xuyên**. Ở *M. tuberculosis*, yếu tố NusG lại có tác dụng thúc đẩy việc tạm dừng, nên làm vấn đề nặng thêm. Khi sàng lọc toàn hệ gen bằng kỹ thuật ức chế gen CRISPRi, các tác giả thấy vi khuẩn kháng rifampicin phụ thuộc đặc biệt vào NusG. Ở chủng lâm sàng, các đột biến tại mặt tiếp xúc giữa NusG và RNA polymerase đang được chọn lọc dương; chúng làm giảm tạm dừng và khôi phục tốc độ phát triển ([Eckartt 2024](https://doi.org/10.1038/s41586-024-07206-5)).

Như vậy đột biến bù trừ không chỉ nằm ở *rpoA* và *rpoC*. Quy trình phân tích chỉ xét hai gen này sẽ bỏ sót NusG. Bài 05-12 trình bày tiếp về bù trừ.

### Dung nạp rifampicin ở chủng vẫn nhạy rifampicin

Một nghiên cứu của nhóm nghiên cứu tại Thành phố Hồ Chí Minh đo thời gian cần để rifampicin diệt 90% quần thể vi khuẩn, trên 119 chủng nhạy isoniazid và 84 chủng kháng isoniazid. Chủng kháng isoniazid có liên quan với mức dung nạp rifampicin cao hơn: tỷ số chênh là 2,68 khi so nhóm dung nạp trung bình với nhóm thấp, và 4,42 khi so nhóm cao với nhóm thấp ([Vijay 2024](https://doi.org/10.7554/elife.93243)).

Các chủng này đều cho kết quả "nhạy rifampicin" trên kháng sinh đồ. Nghiên cứu gợi ý rằng lao kháng isoniazid cần được chú ý hơn về nguy cơ phát sinh kháng rifampicin, nhưng chưa chứng minh rằng đo mức dung nạp sẽ cải thiện kết cục điều trị.

### Nhạy thuốc cũng có mức độ

Trong một nghiên cứu trên các chủng lấy trước điều trị, người bệnh về sau tái phát có nồng độ ức chế tối thiểu trung bình của rifampicin là 0,0695 µg/ml, so với 0,0453 µg/ml ở người khỏi bệnh. Cả hai giá trị đều thấp hơn nhiều so với ngưỡng kháng chuẩn 1,0 µg/ml dùng trong nghiên cứu ([Colangeli 2018](https://doi.org/10.1056/nejmoa1715849)). Kết quả "nhạy" vì vậy là một khoảng giá trị, không phải một trạng thái đồng nhất.

### Khi miễn dịch suy giảm, đột biến kém thích nghi có thể tồn tại

Một tổng quan hệ thống năm 2026 trên 21 nghiên cứu cho thấy các đột biến *rpoB* kém thích nghi, ngoài S450L, gặp nhiều hơn ở người nhiễm HIV giai đoạn tiến triển, nhất là tại codon 430, 435, 441 và 445. Các tác giả cho rằng miễn dịch suy giảm làm yếu áp lực loại bỏ những chủng này ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)).

Các nghiên cứu gốc trong tổng quan này không hoàn toàn thống nhất:

- Trên 312 hệ gen của chủng kháng thuốc từ chín nước, biến thể kém thích nghi gặp ở 72,3% người nhiễm HIV và 51,4% người không nhiễm. Sau hiệu chỉnh, tỷ số chênh là 4,58 (KTC 95% 1,69 đến 12,44).
- Một nghiên cứu nhỏ tại Ethiopia cho kết quả cùng chiều (80,0% so với 14,3%).
- Một nghiên cứu tại Uganda **không** tìm thấy khác biệt có ý nghĩa thống kê.

Các tác giả nêu rõ quan hệ nhân quả chưa được chứng minh ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). Hệ quả thực hành là các đột biến mức ranh giới cần được tìm kỹ hơn ở người nhiễm HIV.

### Đột biến mức ranh giới vẫn lây truyền

Một đột biến kém thích nghi trong phòng xét nghiệm không có nghĩa là chủng đó sẽ tự biến mất. Trong 394 chủng lao đa kháng tại Bangladesh, đột biến *rpoB* mức ranh giới nằm trong các cụm lây truyền với tỷ lệ tương đương đột biến thường gặp: 35,6% so với 34,5% (nghiên cứu của Lempens, dẫn theo [Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)).

Tại Thành phố Hồ Chí Minh, một nghiên cứu trên 200 người đồng nhiễm lao và HIV ghi nhận 16 trong 18 chủng kháng rifampicin (88,9%) mang đột biến trong vùng RRDR (nghiên cứu của Mai, dẫn theo [Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). Hai chủng còn lại nhắc rằng xét nghiệm chỉ khảo sát vùng này có thể bỏ sót kháng thuốc. Cỡ mẫu nhỏ nên tỷ lệ này không đại diện cho cả nước.

## Trong thực tế

Một xét nghiệm nhanh báo kháng rifampicin kèm ghi chú "thiếu đầu dò E"; phòng xét nghiệm giải trình tự gen và tìm thấy một thay đổi đồng nghĩa ở codon 441.

Đầu dò không gắn được vì trình tự thay đổi, không phải vì protein thay đổi. Chủng này vẫn nhạy rifampicin. Nếu không giải trình tự, người bệnh sẽ bắt đầu phác đồ hàng hai cho một bệnh mà thuốc hàng một có thể chữa khỏi.

Tình huống ngược lại còn nặng hơn: một chủng mang I491F thật được Xpert báo là nhạy thuốc, điều trị bằng thuốc hàng một, rồi thất bại sau nhiều tháng.

## Ý chính

- Kháng rifampicin do các thay thế trên *rpoB*, gần như toàn bộ nằm trong vùng RRDR dài 81 cặp base; S450L, H445Y/D và D435V chiếm ưu thế.
- S450L và S531L là cùng một đột biến trong hai hệ đánh số khác nhau.
- Kháng rifampicin được dùng thay cho lao đa kháng ở cấp chương trình vì hai tình trạng này gần như luôn đi cùng nhau, không phải vì điều gì nằm trong bản thân gen.
- Đột biến còn tranh cãi bao gồm hai vấn đề khác nhau: nồng độ ức chế tối thiểu ở mức ranh giới mà xét nghiệm kiểu hình bỏ sót, và các đột biến như I491F nằm ngoài cửa sổ mà xét nghiệm điểm nóng khảo sát.
- Phiếu kết quả nêu rõ thay đổi nucleotide giúp giải quyết những điểm chưa rõ mà câu "phát hiện kháng thuốc" không làm được.
- Đột biến S450L làm RNA polymerase tạm dừng quá nhiều; đột biến ở *nusG*, không chỉ ở *rpoA* và *rpoC*, có thể bù lại.
- Chủng nhạy rifampicin vẫn khác nhau về mức dung nạp và nồng độ ức chế tối thiểu, và khác biệt này liên quan với nguy cơ tái phát.
- Đột biến *rpoB* kém thích nghi gặp nhiều hơn ở người nhiễm HIV trong một số nghiên cứu, nhưng quan hệ nhân quả chưa được chứng minh; các chủng mức ranh giới vẫn lây truyền.

## Tự kiểm tra

```quiz
[
 {"q": "Gần như toàn bộ đột biến kháng rifampicin nằm ở đâu?", "options": ["Rải đều trên toàn bộ chiều dài gen rpoB", "Trong một vùng 81 cặp base của rpoB (RRDR)", "Trong gen katG và vùng khởi động của nó", "Trong vùng khởi động nằm trước gen rpoB"], "answer": 1, "explain": "Các codon 426 đến 452 theo cách đánh số của M. tuberculosis, trong đó S450L phổ biến nhất."},
 {"q": "Một chủng mang đột biến rpoB I491F. Xpert MTB/RIF sẽ báo kết quả gì?", "options": ["Kháng rifampicin, vì mọi đột biến rpoB đều được phát hiện", "Nhạy rifampicin, vì I491F nằm ngoài vùng được khảo sát", "Kết quả không hợp lệ, vì mẫu dò không gắn được vào ADN", "Không xác định, vì I491F chỉ làm tín hiệu yếu đi một phần"], "answer": 1, "explain": "Kết quả nhạy thuốc giả này đã gây ra những ổ dịch được ghi nhận ở một số vùng Nam Phi. Giải trình tự toàn bộ gen giúp tránh tình huống này."},
 {"q": "S450L và S531L chỉ…", "options": ["Hai đột biến khác nhau trong gen rpoB", "Cùng một đột biến theo hai cách đánh số", "Một đột biến ở rpoB và một ở katG", "Hai đột biến luôn xuất hiện cùng nhau"], "answer": 1, "explain": "Y văn cũ dùng cách đánh số của E. coli. Cần kiểm tra bài báo hoặc phiếu kết quả dùng hệ nào trước khi so sánh. S450L theo cách đánh số của M. tuberculosis, S531L theo E. coli."},
 {"q": "Vì sao kháng rifampicin được dùng làm chỉ dấu thay cho lao đa kháng (MDR-TB)?", "options": ["Đột biến ở rpoB cũng trực tiếp gây kháng isoniazid", "Kháng rifampicin thường đến sau kháng isoniazid", "Rifampicin và isoniazid cùng tác động lên một enzyme", "WHO chưa khuyến cáo xét nghiệm nào cho kháng isoniazid"], "answer": 1, "explain": "Đây là một quan sát dịch tễ học, không phải mối liên hệ di truyền. Hai gen này không liên quan đến nhau."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "RRDR", "back": "Vùng quyết định kháng rifampicin: đoạn 81 cặp base của gen rpoB, codon 426 đến 452, chứa gần như toàn bộ các thay thế gây kháng thuốc."},
 {"front": "S450L (= S531L)", "back": "Đột biến kháng rifampicin phổ biến nhất, gây kháng mức cao. Hai tên gọi là cách đánh số của M. tuberculosis và của E. coli cho cùng một vị trí."},
 {"front": "Đột biến còn tranh cãi", "back": "Thay thế trên rpoB gây kháng thuốc mà xét nghiệm kiểu hình ở nồng độ tới hạn thường bỏ sót, vì nồng độ ức chế tối thiểu chỉ nhỉnh hơn chủng hoang dại."},
 {"front": "I491F", "back": "Đột biến kháng thuốc nằm ngoài vùng RRDR. Các xét nghiệm dựa trên điểm nóng như Xpert không khảo sát vị trí này, nên cho kết quả nhạy thuốc giả."},
 {"front": "MDR/RR-TB", "back": "Nhóm phân loại trong chương trình, gộp lao kháng rifampicin và lao đa kháng, dùng vì kháng rifampicin gần như luôn đi kèm kháng isoniazid."}
]
```

## Đọc thêm

- Soidah S và cộng sự. Beyond Hotspot Mutations: Diagnostic Relevance of High Frequency, Low Frequency, and Disputed rpoB Variants in Rifampicin-Resistant Mycobacterium tuberculosis. *Pathogens* 2025. [PMID 41599000](https://pubmed.ncbi.nlm.nih.gov/41599000/) · [DOI](https://doi.org/10.3390/pathogens15010016)
- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Eckartt KA và cộng sự. Compensatory evolution in NusG improves fitness of drug-resistant M. tuberculosis. *Nature* 2024. [PMID 38509362](https://pubmed.ncbi.nlm.nih.gov/38509362/) · [DOI](https://doi.org/10.1038/s41586-024-07206-5)
- Vijay S và cộng sự. Rifampicin tolerance and growth fitness among isoniazid-resistant clinical *Mycobacterium tuberculosis* isolates from a longitudinal study. *Elife* 2024. [PMID 39250422](https://pubmed.ncbi.nlm.nih.gov/39250422/) · [DOI](https://doi.org/10.7554/elife.93243)
- Colangeli R và cộng sự. Bacterial Factors That Predict Relapse after Tuberculosis Therapy. *N Engl J Med* 2018. [PMID 30157391](https://pubmed.ncbi.nlm.nih.gov/30157391/) · [DOI](https://doi.org/10.1056/nejmoa1715849)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812)
