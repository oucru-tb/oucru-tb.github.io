# CRISPR can thiệp ở mycobacteria

> Một núm vặn thay cho công tắc, và đó là thứ giúp nghiên cứu được gen thiết yếu.

**Giai đoạn:** 08 Hệ gen chức năng và phát triển thuốc
**Loại bài:** Xét nghiệm
**Bài cần đọc trước:** 08-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Sàng lọc transposon phá gen một cách ngẫu nhiên, nghĩa là không nghiên cứu được chính những gen quan trọng nhất. Thể đột biến mất một gen thiết yếu không sống sót để được đếm, nên tính thiết yếu được đo bằng sự vắng mặt và không học được gì về chức năng của gen đó.

Thứ cần có là một núm vặn, không phải một công tắc.

## Khái niệm

### CRISPR can thiệp hoạt động thế nào

CRISPR thông thường dùng Cas9 để cắt DNA. CRISPR can thiệp dùng **Cas9 bất hoạt xúc tác (dCas9)**, vẫn gắn vào vị trí mà RNA dẫn đường chỉ tới nhưng không cắt được. Khi gắn tại hoặc gần promoter, nó cản trở về mặt vật lý enzyme RNA polymerase, nên quá trình phiên mã của gen đó giảm xuống.

Các hệ quả đúng là những gì di truyền học mycobacteria cần ([Wei 2026](https://doi.org/10.1016/j.engmic.2026.100309)):

- **Không tạo đứt gãy sợi đôi**, nên cách này đi vòng qua các con đường sửa chữa DNA của tế bào và tránh được độc tính đi kèm việc cắt.
- **Đảo ngược được**, vì rút chất cảm ứng ra thì biểu hiện trở lại.
- **Điều chỉnh được mức độ**, vì mức giảm biểu hiện có thể chỉnh được.
- Nhờ vậy cho phép nghiên cứu **các gen thiết yếu vốn rất khó thao tác về mặt di truyền**.

Bài tổng quan nói rõ rằng trong các ứng dụng dẫn xuất từ Cas9, CRISPR can thiệp đạt tác động lớn nhất trên mycobacteria. Phiên bản đối ứng của nó, **CRISPR hoạt hóa**, tiến triển chậm hơn nhiều: muốn hoạt hóa phiên mã thì phải huy động hiệu quả RNA polymerase bằng các vùng hoạt hóa ngoại lai, mà hoạt tính của những vùng này thường phụ thuộc rất nhiều vào bối cảnh ở mycobacteria.

### Mức dễ tổn thương, không chỉ là tính thiết yếu

Giảm biểu hiện có điều chỉnh đo được một thứ mà xóa gen không đo được: **hoạt tính của một gen phải giảm đến mức nào thì vi khuẩn mới chịu ảnh hưởng**. Một số gen thiết yếu chịu được mức giảm biểu hiện khá lớn; số khác lại suy sụp chỉ với một mức giảm nhỏ.

Khác biệt này liên quan trực tiếp đến nghiên cứu thuốc. Một đích tác dụng mà hoạt tính phải bị triệt tiêu gần như hoàn toàn mới ảnh hưởng tới sự phát triển sẽ đòi hỏi thuốc ức chế gần như tuyệt đối, và đó là một yêu cầu dược lý khó. Một đích nhạy với mức giảm một phần thì triển vọng hơn nhiều. Vì vậy các sàng lọc CRISPR can thiệp được dùng để xếp thứ tự ưu tiên đích tác dụng, không chỉ để tìm ra chúng.

### Những giới hạn còn lại của công nghệ

Bài tổng quan nêu tên các rào cản ([Wei 2026](https://doi.org/10.1016/j.engmic.2026.100309)):

| Rào cản | Chi tiết |
| --- | --- |
| Khả năng tiếp cận PAM | Cas9 chỉ gắn được cạnh một motif kề protospacer. Ngay cả khi PAM tương thích với hệ gen giàu GC của mycobacteria, muốn điều hòa hiệu quả vẫn cần định vị chính xác so với promoter, nên số vị trí dùng được ít hơn nhiều so với tần suất xuất hiện của PAM |
| Tính đặc hiệu của RNA dẫn đường | RNA dẫn đường chọn chưa tối ưu làm giảm tính đặc hiệu, nhất là khi thao tác nhiều locus cùng lúc |
| Tương thích vật chủ và cách đưa vào | Đưa hệ thống vào vi khuẩn một cách hiệu quả |
| Độc tính khi chỉnh sửa | Với Cas9 còn hoạt tính cắt, cân bằng giữa hiệu suất chỉnh sửa và ổn định hệ gen vẫn là trở ngại cho chỉnh sửa quy mô lớn |

Hướng ứng phó của lĩnh vực này là mở rộng bộ công cụ: **các hệ thuộc họ Cas12** mở rộng khả năng chỉnh sửa lập trình được trên mycobacteria, và **các enzyme Cas12 thu nhỏ kết hợp kỹ thuật protein** cải thiện tính linh hoạt khi điều hòa. Xu hướng đang đi tới điều hòa đa đích và theo thời gian, tức kiểm soát nhiều gen cùng lúc và theo diễn tiến.

### Vị trí của công nghệ này giữa các công cụ khác

| Công cụ | Cho ta điều gì |
| --- | --- |
| Giải trình tự vị trí chèn transposon | Toàn hệ gen, ngẫu nhiên, đo mức đóng góp vào khả năng sinh tồn |
| CRISPR can thiệp | Có đích hoặc toàn hệ gen, điều chỉnh được mức, làm việc được với gen thiết yếu |
| ORBIT và tái tổ hợp | Chỉnh sửa chính xác, gồm cả đột biến điểm và gắn thẻ đánh dấu ([Stamilla 2025](https://doi.org/10.1002/mbo3.70206)) |
| Promoter có điều kiện | Giảm biểu hiện một gen riêng lẻ mà không cần hệ CRISPR |

Các công cụ này bổ sung cho nhau. Sàng lọc transposon tạo ra một danh sách; CRISPR can thiệp xếp thứ tự danh sách đó theo mức dễ tổn thương; tái tổ hợp tạo ra thể đột biến chính xác cần có để kiểm chứng một cơ chế.

### Mức dễ tổn thương thay đổi theo chủng

Mọi lập luận ở trên đều giả định mức dễ tổn thương là một tính chất cố định của gen. Thực tế không phải vậy. Một sàng lọc CRISPR can thiệp trên toàn hệ gen cho thấy chính các đột biến gây kháng thuốc cũng làm thay đổi mức dễ tổn thương của những con đường khác ([Wang và cộng sự 2026](https://doi.org/10.1038/s41467-026-73952-x)).

Nhóm nghiên cứu dựng năm chủng kháng thuốc cùng nền di truyền, mỗi chủng mang một đột biến kháng thuốc thường gặp trên lâm sàng: RpoB S450L kháng rifampicin, RplC C154R kháng linezolid, GyrA D94Y kháng levofloxacin, AtpE A63P và Rv0678 lệch khung kháng bedaquiline. Mỗi chủng được sàng lọc bằng thư viện gồm 22.996 RNA dẫn đường nhắm 3.991 gen mã hóa protein, nuôi song song với chủng nhạy thuốc cùng gốc làm đối chứng nội bộ.

Số gen trở nên dễ tổn thương hơn so với chủng nhạy thuốc là 278 ở chủng kháng bedaquiline do AtpE, 272 ở chủng kháng rifampicin, 245 ở chủng kháng bedaquiline do Rv0678, 205 ở chủng kháng levofloxacin và 137 ở chủng kháng linezolid. Trong đó 254 gen chỉ dễ tổn thương ở một chủng, còn 12 gen dễ tổn thương ở cả năm chủng.

Hai điểm có giá trị thực tiễn.

Thứ nhất, các nhóm chức năng bị ảnh hưởng gần như giống nhau ở mọi chủng kháng thuốc, gồm tổng hợp protein, chuyển hóa nucleotide, hô hấp và chuyển hóa acid amin; nhưng **thứ tự ưu tiên thì khác nhau**. Tổng hợp protein là nhóm dễ tổn thương nhất ở ba chủng, chuyển hóa nucleotide ở chủng kháng bedaquiline do AtpE, và chuyển hóa acid amin ở chủng kháng rifampicin. Riêng nhóm enzyme gắn acid amin vào tRNA thì dễ tổn thương hơn ở hầu hết các chủng kháng thuốc, nên nhóm tác giả đề xuất đây là nhóm đích tác dụng đáng giá.

Thứ hai, hai đột biến cùng gây kháng một thuốc không nhất thiết cho cùng hậu quả. Hai chủng kháng bedaquiline, một do đột biến đích AtpE và một do đột biến Rv0678, có hồ sơ dễ tổn thương khác nhau. Nói cách khác, **kháng thuốc không phải một trạng thái đồng nhất**, và một thuốc mới nhắm vào điểm yếu đi kèm kháng thuốc cần được thử trên đúng kiểu gen kháng thuốc mà nó nhắm tới.

## Trong thực tế

Một sàng lọc CRISPR can thiệp cho thấy giảm biểu hiện gen A đi 50% là vi khuẩn ngừng phát triển, trong khi gen B phải giảm tới 95% mới thấy ảnh hưởng.

Cả hai gen đều thiết yếu, và gen A là đích tác dụng tốt hơn. Một hợp chất tác động lên gen A chỉ cần ức chế một nửa hoạt tính là đã hiệu quả, còn hợp chất tác động lên gen B phải ức chế gần như hoàn toàn, mà điều đó thường đồng nghĩa với nồng độ cao hơn, biên an toàn hẹp hơn, và khả năng đạt được liều hữu ích trên người bệnh thấp hơn.

```media
{"items": [{"kind": "image", "src": "media/crispri-lung-screen.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13170276/", "title": "Một sàng lọc CRISPR can thiệp trên tế bào phổi chuột đã nhiễm lao", "note": "Đọc theo ba cột: chuẩn bị tế bào phổi, chuẩn bị thư viện vi khuẩn, giải trình tự. Kết quả đến từ việc so sánh số lượng từng ARN dẫn đường trước (Input) và sau (Output) khi vi khuẩn sống trong tế bào phổi. ARN dẫn đường nào giảm đi cho biết gen đích cần cho vi khuẩn trong môi trường đó.", "credit": "Theriault ME et al., mBio 2026;17:e0061026, Figure 1. CC BY 4.0.", "w": 735, "h": 589}]}
```

## Ý chính

- CRISPR can thiệp dùng Cas9 bất hoạt xúc tác để chặn phiên mã mà không cắt DNA, cho mức giảm biểu hiện đảo ngược được và điều chỉnh được.
- Vì không tạo đứt gãy sợi đôi, cách này đi vòng qua các con đường sửa chữa DNA và cho phép nghiên cứu gen thiết yếu.
- Nó đo mức dễ tổn thương, tức hoạt tính phải giảm đến đâu thì vi khuẩn mới chịu ảnh hưởng, nhờ đó xếp thứ tự đích tác dụng chứ không chỉ liệt kê.
- CRISPR hoạt hóa tiến triển chậm hơn nhiều, vì các vùng hoạt hóa phụ thuộc bối cảnh ở mycobacteria.
- Khả năng tiếp cận PAM, tính đặc hiệu của RNA dẫn đường, cách đưa vào và độc tính khi chỉnh sửa vẫn là rào cản, và họ Cas12 cùng các enzyme thu nhỏ là hướng ứng phó.
- Đột biến kháng thuốc làm thay đổi mức dễ tổn thương của các con đường khác, nên mức dễ tổn thương không phải tính chất cố định của gen.
- Enzyme gắn acid amin vào tRNA dễ tổn thương hơn ở hầu hết các chủng kháng thuốc, còn hai cơ chế kháng bedaquiline lại cho hồ sơ khác nhau.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao CRISPR can thiệp nghiên cứu được gen thiết yếu trong khi gây đột biến transposon thì không?", "options": ["Nó cắt ADN chính xác hơn nên không làm hỏng gen bên cạnh", "Nó chỉ giảm một phần biểu hiện, nên vi khuẩn vẫn sống", "Nó tác động nhanh hơn, trước khi vi khuẩn kịp nhân lên", "Nó chỉ nhắm vào những gen không thiết yếu của vi khuẩn"], "answer": 1, "explain": "Thể đột biến mất gen thiết yếu không sống sót để được đếm trong quần thể transposon."},
 {"q": "Gen A cần giảm biểu hiện 50% là ngừng phát triển; gen B cần 95%. Gen nào là đích tác dụng tốt hơn?", "options": ["Gen B, vì cần giảm nhiều hơn chứng tỏ nó thiết yếu hơn", "Gen A, vì chỉ cần ức chế một nửa là đã có hiệu quả", "Không gen nào hơn, vì cả hai đều ngừng tăng trưởng", "Gen B, vì vi khuẩn khó phát sinh kháng thuốc hơn"], "answer": 1, "explain": "Ức chế gần như hoàn toàn thường đồng nghĩa với nồng độ cao hơn, biên an toàn hẹp hơn và khả năng đạt liều hữu ích thấp hơn."},
 {"q": "Vì sao CRISPR hoạt hóa tiến triển chậm hơn CRISPR can thiệp ở mycobacteria?", "options": ["Vì tăng biểu hiện gen không có ích cho nghiên cứu", "Vì phải huy động được RNA polymerase, điều khó hơn", "Vì không thể đưa protein dCas9 vào mycobacteria", "Vì cần RNA dẫn đường dài hơn, rất khó tổng hợp"], "answer": 1, "explain": "Can thiệp chỉ cần cản trở polymerase, một yêu cầu đơn giản hơn so với việc huy động nó."},
 {"q": "Vì sao số vị trí đích CRISPR dùng được lại ít hơn so với tần suất xuất hiện của PAM?", "options": ["Vì PAM hiếm gặp trong những hệ gen giàu GC", "Vì vị trí còn phải nằm đúng chỗ so với promoter", "Vì Cas9 không vào được tế bào mycobacteria", "Vì RNA dẫn đường cho nhiều vị trí khó tổng hợp"], "answer": 1, "explain": "Chọn RNA dẫn đường chưa tối ưu cũng làm giảm tính đặc hiệu, nhất là khi thao tác nhiều locus cùng lúc."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "dCas9", "back": "Cas9 bất hoạt xúc tác. Gắn vào vị trí mà RNA dẫn đường chỉ tới nhưng không cắt được, nên chặn phiên mã mà không tạo đứt gãy sợi đôi."},
 {"front": "CRISPR can thiệp", "back": "Dùng dCas9 để giảm phiên mã của một gen đã chọn. Đảo ngược được, điều chỉnh được mức, và là cách tiếp cận có tác động lớn nhất trên mycobacteria."},
 {"front": "Mức dễ tổn thương", "back": "Hoạt tính của một gen phải giảm đến mức nào thì vi khuẩn mới chịu ảnh hưởng. Gen nhạy với mức giảm một phần là đích tác dụng tốt hơn gen đòi hỏi ức chế gần như hoàn toàn."},
 {"front": "PAM", "back": "Motif kề protospacer mà Cas9 phải gắn cạnh đó. Phân bố của nó, cộng với yêu cầu định vị chính xác so với promoter, làm hạn chế số vị trí đích dùng được."},
 {"front": "CRISPR hoạt hóa", "back": "Tăng phiên mã của gen đích. Phát triển chậm hơn ở mycobacteria vì các vùng hoạt hóa ngoại lai phụ thuộc rất nhiều vào bối cảnh."}
]
```

## Đọc thêm

- Wei W và cộng sự. CRISPR-Cas gen regulation in mycobacteria: From single-gen targeting to dynamic network rewiring. *Eng Microbiol* 2026. [PMID 43068270](https://pubmed.ncbi.nlm.nih.gov/43068270/) · [DOI](https://doi.org/10.1016/j.engmic.2026.100309)
- Stamilla A và cộng sự. Uncovering Insights Into the Biology of Mycobacterium tuberculosis Using Genetic Tools. *Microbiologyopen* 2025. [PMID 41423823](https://pubmed.ncbi.nlm.nih.gov/41423823/) · [DOI](https://doi.org/10.1002/mbo3.70206)
- Wang X và cộng sự. Genome scale CRISPRi reveals both shared and strain-specific vulnerabilities in genetically diverse drug-resistant Mycobacterium tuberculosis. *Nat Commun* 2026. [PMID 42248880](https://pubmed.ncbi.nlm.nih.gov/42248880/) · [DOI](https://doi.org/10.1038/s41467-026-73952-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13402693/)
