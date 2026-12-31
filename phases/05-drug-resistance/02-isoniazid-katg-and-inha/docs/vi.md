# Isoniazid, katG và inhA

> Một thuốc, hai con đường kháng thuốc, và chỉ một trong hai ảnh hưởng đến ethionamide.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một phiếu kết quả ghi chủng mang đột biến *katG* S315T. Người bệnh đang dùng phác đồ chuẩn. Isoniazid còn tác dụng gì không, và loại đột biến nào thì có quan trọng không?

Isoniazid là thuốc hàng một duy nhất mà kháng thuốc đi theo hai con đường di truyền khác nhau với hệ quả lâm sàng khác nhau. Chỉ đọc tên gen là chưa đủ; vị trí đột biến mới quan trọng.

## Khái niệm

### Isoniazid là tiền thuốc, và KatG là enzyme hoạt hóa nó

Isoniazid vào tế bào ở dạng chưa có hoạt tính. Enzyme **catalase-peroxidase do gen *katG* mã hóa** hoạt hóa thuốc. Dạng hoạt động gắn với NAD tạo thành phức hợp, và phức hợp này ức chế **InhA**, enzyme enoyl-ACP reductase của con đường tổng hợp acid béo loại II. Không có InhA, vi khuẩn không tổng hợp được acid mycolic, và vỏ tế bào không hình thành được.

Như vậy con đường gồm ba phần, và kháng thuốc có thể phát sinh ở hai trong số đó:

| Bước | Gen | Đột biến gây ra điều gì |
| --- | --- | --- |
| Hoạt hóa | *katG* | Thuốc không bao giờ được hoạt hóa |
| Đích tác động | *inhA* và vùng khởi động của nó | Đích được sản xuất nhiều hơn, hoặc gắn phức hợp kém hơn |

KatG có hai chức năng. Hoạt tính **peroxidase** hoạt hóa isoniazid; hoạt tính **catalase** bảo vệ vi khuẩn khỏi hydrogen peroxide do thực bào giải phóng. Enzyme này mang một yếu tố đồng vận bất thường có nguồn gốc từ chính protein, gồm methionine-tyrosine-tryptophan (MYW); dạng hydroperoxyl hóa của yếu tố này làm dịch chuyển cân bằng giữa hai hoạt tính: dạng đã biến đổi ức chế hoạt tính catalase và tăng hoạt tính peroxidase, và biến đổi này có thể đảo ngược ở nhiệt độ cơ thể hoặc khi có hydrogen peroxide ở nồng độ micromol ([Liu 2024](https://doi.org/10.1080/10409238.2025.2470630)). Đây là lý do vi khuẩn không thể đơn giản loại bỏ KatG: mất enzyme này đồng nghĩa với mất khả năng chống stress oxy hóa.

### Hai con đường, và vì sao phân biệt chúng lại có ý nghĩa lâm sàng

**Con đường 1, *katG* S315T.** Một thay thế acid amin duy nhất ở codon 315, làm hỏng khả năng hoạt hóa isoniazid nhưng giữ lại phần lớn hoạt tính catalase. Đây là đột biến kháng isoniazid phổ biến nhất trên thế giới và thường gây **kháng mức cao**. Vì hoạt tính catalase được giữ lại, chủng mang đột biến này được cho là chịu ít thiệt hại về khả năng sinh tồn, và đây là cách giải thích thường gặp cho việc S315T lan rộng. Phần sau của bài trình bày dữ liệu mới đặt lại vấn đề này.

**Con đường 2, vùng khởi động của *inhA*, thường là C-15T.** Đột biến này nằm ở vùng khởi động của *mabA-inhA* và làm tăng sản xuất InhA. Đích tác động nhiều hơn nghĩa là cùng một lượng thuốc bị pha loãng tác dụng. Con đường này thường gây **kháng isoniazid mức thấp** và, điều quan trọng, gây **kháng chéo với ethionamide và prothionamide**, hai thuốc được hoạt hóa bởi enzyme khác nhưng tác động lên cùng một đích.

Đột biến trong vùng mã hóa của *katG* ngoài codon 315, và đột biến nằm trong chính gen *inhA* thay vì vùng khởi động, vẫn xảy ra nhưng ít gặp hơn nhiều ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

```media
{"items": [{"kind": "image", "src": "media/inha-promoter-versus-gene.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9887390/", "title": "Vị trí các đột biến ở inhA: vùng khởi động (màu vàng) và phần mã hóa (màu xanh)", "note": "Đột biến C(-15)T nằm trong vùng màu vàng, trước gen. Đột biến này làm tăng lượng InhA chứ không đổi hình dạng protein. Các đột biến trong vùng màu xanh thay đổi chính protein InhA.", "credit": "Rossini NO and Dias MVB, Genet Mol Biol 2023;46:e20220261, Figure 4. CC BY 4.0. Đã cắt, chỉ lấy phần C.", "w": 666, "h": 247}]}
```

### Vì sao con đường kháng thuốc làm thay đổi xử trí

- **S315T.** Kháng mức cao. Isoniazid, kể cả liều cao, hầu như không được kỳ vọng có đóng góp. Ethionamide không bị ảnh hưởng.
- **inhA C-15T đơn độc.** Kháng mức thấp. Isoniazid liều cao có thể còn giữ được một phần hoạt tính, và đây là cơ sở cho việc dùng thuốc này trong một số phác đồ. Cần coi ethionamide và prothionamide là đã bị ảnh hưởng.
- **Cả hai đột biến cùng lúc.** Dự kiến kháng mức cao kèm kháng chéo với ethionamide.

Đây là ví dụ rõ nhất trong bệnh lao cho thấy vì sao phiếu kết quả kháng thuốc cần nêu tên đột biến, không chỉ nêu tên thuốc.

### Điều mà gen không cho biết

Khoảng 10 đến 15% chủng kháng isoniazid trên kiểu hình không mang đột biến ở *katG* lẫn *inhA*. Bơm đẩy thuốc, các gen khác trong con đường hoạt hóa và những cơ chế chưa được mô tả giải thích một phần số này. Vì vậy, kết quả kiểu gen ghi "không phát hiện đột biến kháng thuốc" với isoniazid là bằng chứng yếu hơn so với cùng câu đó dành cho rifampicin.

### Isoniazid diệt vi khuẩn nhanh, rồi chững lại

Khi nuôi cấy vi khuẩn đang phân chia với isoniazid, 99% đến 99,9% tế bào chết trong 3 ngày. Phần còn lại là các tế bào phân chia chậm hoặc ngừng phân chia, có kiểu biểu hiện gen đáp ứng stress riêng, gọi là **tế bào tồn lưu** ([Vilchèze 2019](https://doi.org/10.1016/j.jmb.2019.02.016)). Nếu tiếp tục nuôi cấy, quần thể mọc lại sau đó là các đột biến kháng thuốc. Đường cong diệt khuẩn vì vậy có ba đoạn: giảm nhanh, chững lại, rồi tăng trở lại.

Đây là dữ liệu trong ống nghiệm. Dữ liệu này phù hợp với vai trò của isoniazid trên người: diệt khuẩn mạnh trong những ngày đầu nhưng góp phần hạn chế vào giai đoạn tiệt khuẩn.

### Dạng hoạt động của thuốc cũng có thể bị phân cắt

Isoniazid chỉ có tác dụng khi phức hợp với NAD còn nguyên vẹn. Protein **CinA** của vi khuẩn làm vi khuẩn dung nạp isoniazid, ethionamide, delamanid và pretomanid, nhiều khả năng bằng cách phân cắt các phức hợp giữa thuốc và NAD. Khi gen *cinA* bị loại bỏ, isoniazid diệt vi khuẩn nhanh hơn trong đại thực bào đã hoạt hóa, trong môi trường mô phỏng bã đậu và trong giai đoạn nhiễm mạn tính ở chuột ([Kreutzfeldt 2022](https://doi.org/10.1038/s41467-022-29832-1)). Cơ chế này không làm thay đổi trình tự *katG* hay *inhA*, nên không thấy được trên phiếu kết quả kiểu gen.

### S315T có thật sự không gây thiệt hại cho vi khuẩn?

Quan điểm phổ biến là S315T giữ lại hoạt tính catalase nên gần như không phải trả giá. Một nghiên cứu năm 2025 đặt lại vấn đề này. Trên 145 hệ gen từ các bệnh viện ở Nga, nhóm tác giả suy ra 11 lần đột biến S315T xuất hiện độc lập và **5 lần đảo ngược** về dạng ban đầu, tức là tốc độ đảo ngược cao bất thường. Enzyme mang đột biến cũng giảm cả hai hoạt tính catalase và peroxidase ([Bastolla 2025](https://doi.org/10.1093/gbe/evaf120)).

Cách hiểu hợp lý hiện nay: S315T có gây thiệt hại, nhưng ít hơn nhiều so với mất hoàn toàn KatG, và thiệt hại này có thể được bù lại bằng đột biến ở *sodA* hoặc *ahpC*. Bằng chứng mới chỉ đến từ một bộ dữ liệu nhỏ, cần được lặp lại.

### Kháng isoniazid mở ra điểm yếu với bedaquiline

Mất hoạt tính catalase khiến vi khuẩn tích tụ các gốc oxy hoạt động và dễ tổn thương ADN hơn. Trên 12.289 chủng lâm sàng từ 23 nước, nồng độ ức chế tối thiểu của bedaquiline ở nhóm chủng đa kháng **thấp hơn** so với nhóm không đa kháng ([Ofori-Anyinam 2024](https://doi.org/10.1038/s41467-024-53933-8)). Hiện tượng kháng thuốc này làm tăng nhạy cảm với thuốc khác gọi là **nhạy cảm chéo (collateral sensitivity)**. Đây là khác biệt ở mức quần thể trong phòng xét nghiệm, chưa phải căn cứ để chọn thuốc cho từng người bệnh.

### Isoniazid liều cao: bằng chứng từ thử nghiệm trên người

Hai giai đoạn của cùng một thử nghiệm pha 2 đã đo trực tiếp hoạt tính diệt khuẩn sớm trong 7 ngày:

| Đột biến | Liều | Kết quả |
| --- | --- | --- |
| *inhA* | 10 đến 15 mg/kg | Có hoạt tính diệt khuẩn, tương đương liều chuẩn ở người bệnh nhiễm chủng nhạy thuốc ([Wasserman 2020](https://doi.org/10.1164/rccm.202002-0264ed)) |
| *katG* | 15 và 20 mg/kg | Hầu như không có hoạt tính, trừ một số ít người acetyl hóa chậm có nồng độ thuốc cao nhất ([Gausi 2024](https://doi.org/10.1164/rccm.202311-2004oc)) |

Hiệu lực của isoniazid với chủng mang đột biến *katG* thấp hơn khoảng 10 lần so với chủng mang đột biến *inhA* ([Gausi 2024](https://doi.org/10.1164/rccm.202311-2004oc)). Vì vậy, cần biết tên đột biến trước khi cân nhắc isoniazid liều cao.

### Đột biến *ahpC* không phải lúc nào cũng có nghĩa là kháng thuốc

Nhiều xét nghiệm phân tử, gồm cả Xpert MTB/XDR, khảo sát vùng trước gen *ahpC* như một dấu hiệu gián tiếp của kháng isoniazid. Đột biến ở vùng này bù lại phần chức năng mà *katG* đã mất; bản thân đột biến không gây kháng thuốc. Riêng đột biến *ahpC* c-54t có thể có mặt ở chủng vẫn nhạy isoniazid và cho **kết quả kháng giả có hệ thống** ([Szél 2025](https://doi.org/10.1128/aac.00265-25)). Khi phiếu kết quả chỉ có đột biến *ahpC*, cần tìm đột biến *katG* đi kèm hoặc làm kháng sinh đồ kiểu hình.

### Gen NAT2 của người bệnh quyết định lượng isoniazid trong máu

Enzyme N-acetyltransferase 2 (NAT2) ở gan bất hoạt isoniazid. Người mang hai alen giảm chức năng thải thuốc chậm, người mang hai alen chức năng đầy đủ thải thuốc nhanh. Một tổng quan năm 2026 tóm tắt sự khác biệt như sau ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)):

| Chỉ số | Acetyl hóa nhanh | Acetyl hóa chậm |
| --- | --- | --- |
| Thời gian bán thải, trung vị | khoảng 1,2 giờ | khoảng 3,3 giờ |
| Diện tích dưới đường cong 24 giờ, trung bình nhân | 19,5 µg·giờ/mL | 40,4 µg·giờ/mL |
| Nguy cơ chính | thiếu thuốc | tổn thương gan do thuốc |

- **Nguy cơ thất bại điều trị.** Phân tích gộp 13 thử nghiệm cho thấy người acetyl hóa nhanh có nguy cơ thất bại về vi khuẩn học cao gấp 2,0 lần (KTC 95% 1,5 đến 2,7) và nguy cơ kháng thuốc mắc phải cao gấp 2,0 lần (KTC 95% 1,1 đến 3,4). Mối liên quan với tái phát yếu hơn và không rõ ràng.
- **Nguy cơ tổn thương gan.** Tỷ số chênh của người acetyl hóa chậm so với các nhóm khác là 3,15 (KTC 95% 2,58 đến 3,84).

Một thử nghiệm ngẫu nhiên trên 172 người bệnh Nhật Bản đã chỉnh liều theo kiểu gen. Ở nhóm acetyl hóa chậm, tổn thương gan gặp ở 0% khi chỉnh liều và 77,8% khi dùng liều chuẩn. Ở nhóm acetyl hóa nhanh, thất bại sớm tại tuần 8 là 15% so với 39,5%. Thử nghiệm chỉ có 16 người acetyl hóa chậm, nên ước lượng rất kém chính xác ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)).

Hai tổ chức soạn khuyến cáo dược di truyền là CPIC và DPWG hiện chưa có khuyến cáo liều isoniazid theo NAT2 cho bệnh lao ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)). Liều dùng tại Việt Nam vẫn theo hướng dẫn quốc gia. Kiểu gen NAT2 giúp giải thích vì sao hai người bệnh nhiễm cùng một chủng, dùng cùng một liều, lại có kết quả khác nhau. Bài 13-10 trình bày cách đo nồng độ thuốc trong máu.

## Trong thực tế

Một phiếu kết quả giải trình tự cho thấy *inhA* C-15T, không có đột biến *katG*, trên một chủng còn nhạy rifampicin.

Cách đọc: kháng isoniazid nhiều khả năng ở mức thấp, nên đây là lao kháng isoniazid (Hr-TB), không phải lao đa kháng (MDR-TB). Cần giả định ethionamide và prothionamide đã bị ảnh hưởng. Phác đồ theo hướng dẫn quốc gia cho lao kháng isoniazid, và điểm cần báo cho nhóm lâm sàng là tình trạng kháng chéo với ethionamide, điều mà chỉ nêu tên thuốc sẽ không thể hiện được.

## Ý chính

- Isoniazid là tiền thuốc được KatG hoạt hóa; dạng hoạt động ức chế InhA và chặn tổng hợp acid mycolic.
- *katG* S315T chặn bước hoạt hóa, gây kháng mức cao, và gây thiệt hại cho chủng ít hơn nhiều so với mất hoàn toàn KatG.
- Đột biến vùng khởi động *inhA* C-15T làm tăng sản xuất đích tác động, gây kháng mức thấp, kèm kháng chéo với ethionamide và prothionamide.
- Phiếu kết quả chỉ ghi "kháng isoniazid" làm mất đi thông tin có thể thay đổi phác đồ.
- Kết quả kiểu gen âm tính với isoniazid ít đáng tin hơn kết quả âm tính với rifampicin, vì 10 đến 15% trường hợp kháng thuốc không giải thích được bằng hai gen đã biết.
- Isoniazid liều cao có hoạt tính trên người với chủng mang đột biến *inhA*, nhưng hầu như không có hoạt tính với chủng mang đột biến *katG*.
- Vi khuẩn còn có thể dung nạp isoniazid nhờ CinA mà không mang đột biến kháng thuốc nào.
- Người acetyl hóa nhanh (NAT2) có nồng độ isoniazid thấp và nguy cơ thất bại cao hơn; người acetyl hóa chậm có nguy cơ tổn thương gan cao hơn. Chưa có khuyến cáo liều theo kiểu gen cho bệnh lao từ CPIC hay DPWG.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao isoniazid được gọi là tiền thuốc?", "options": ["Vì được dùng trước các thuốc khác trong phác đồ", "Vì chỉ có hoạt tính sau khi được KatG hoạt hóa", "Vì là tiền chất dùng để tổng hợp rifampicin", "Vì chỉ có tác dụng dự phòng, không điều trị được"], "answer": 1, "explain": "Dạng hoạt động gắn với NAD tạo phức hợp ức chế InhA và chặn tổng hợp acid mycolic."},
 {"q": "Một chủng chỉ mang đột biến inhA C-15T. Thuốc nào cũng cần được coi là đã bị ảnh hưởng?", "options": ["Rifampicin", "Ethionamide", "Bedaquiline", "Amikacin"], "answer": 1, "explain": "Ethionamide và prothionamide tác động lên InhA, cùng một đích, nên việc tăng sản xuất InhA cũng làm giảm hiệu lực của hai thuốc này."},
 {"q": "Vì sao đột biến katG S315T lan rộng đến vậy?", "options": ["Vì đột biến này làm vi khuẩn nhân lên nhanh gấp đôi", "Vì chặn hoạt hóa thuốc mà vẫn giữ hoạt tính catalase", "Vì được truyền giữa các vi khuẩn qua plasmid", "Vì chỉ xuất hiện ở dòng 2, dòng lây lan mạnh nhất"], "answer": 1, "explain": "Mất hoàn toàn KatG sẽ khiến vi khuẩn không chống đỡ được đợt bùng nổ oxy hóa; S315T tránh được sự đánh đổi đó. Nhờ vậy vi khuẩn ít bị thiệt hại về khả năng sinh tồn."},
 {"q": "Một phiếu kết quả kiểu gen không phát hiện đột biến kháng isoniazid. Cần đọc kết quả này thế nào?", "options": ["Chắc chắn nhạy, vì mọi cơ chế kháng isoniazid đều đã biết", "Đáng tin, nhưng kém chắc chắn hơn kết quả với rifampicin", "Không có giá trị, vì xét nghiệm kiểu gen đã thất bại", "Có thể kháng ở mức cao, nên cần bỏ isoniazid khỏi phác đồ"], "answer": 1, "explain": "Bơm đẩy thuốc và các cơ chế chưa được mô tả giải thích một phần khoảng trống này, nên kết quả kiểu gen âm tính với isoniazid có giá trị thấp hơn. Khoảng 10 đến 15% trường hợp kháng isoniazid không giải thích được bằng katG và inhA."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Tiền thuốc", "back": "Hợp chất chưa có hoạt tính khi đưa vào cơ thể, phải được biến đổi hóa học bên trong tế bào đích mới có tác dụng. Isoniazid, pyrazinamide, ethionamide và pretomanid đều là tiền thuốc."},
 {"front": "KatG", "back": "Enzyme catalase-peroxidase của vi khuẩn lao. Hoạt tính peroxidase hoạt hóa isoniazid; hoạt tính catalase bảo vệ vi khuẩn khỏi đợt bùng nổ oxy hóa của thực bào."},
 {"front": "katG S315T", "back": "Đột biến kháng isoniazid phổ biến nhất. Chặn bước hoạt hóa thuốc nhưng giữ hoạt tính catalase, nên gây kháng mức cao mà ít thiệt hại cho khả năng sinh tồn của vi khuẩn."},
 {"front": "inhA C-15T", "back": "Đột biến vùng khởi động làm tăng sản xuất InhA. Gây kháng isoniazid mức thấp kèm kháng chéo với ethionamide và prothionamide."},
 {"front": "Hr-TB", "back": "Lao kháng isoniazid, còn nhạy rifampicin. Đây là một nhóm riêng với phác đồ khuyến cáo riêng."},
 {"front": "Nhạy cảm chéo (collateral sensitivity)", "back": "Hiện tượng kháng một thuốc làm tăng nhạy cảm với thuốc khác. Ví dụ: mất hoạt tính catalase và bedaquiline."}
]
```

## Đọc thêm

- Liu A. Catalase-peroxidase (KatG): a potential frontier in tuberculosis drug development. *Crit Rev Biochem Mol Biol* 2024. [PMID 40013498](https://pubmed.ncbi.nlm.nih.gov/40013498/) · [DOI](https://doi.org/10.1080/10409238.2025.2470630)
- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Vilchèze C, Jacobs WR. The Isoniazid Paradigm of Killing, Resistance, and Persistence in Mycobacterium tuberculosis. *J Mol Biol* 2019. [PMID 30797860](https://pubmed.ncbi.nlm.nih.gov/30797860/) · [DOI](https://doi.org/10.1016/j.jmb.2019.02.016)
- Kreutzfeldt KM và cộng sự. CinA mediates multidrug tolerance in Mycobacterium tuberculosis. *Nat Commun* 2022. [PMID 35459278](https://pubmed.ncbi.nlm.nih.gov/35459278/) · [DOI](https://doi.org/10.1038/s41467-022-29832-1)
- Bastolla U và cộng sự. Fitness Effect of the Isoniazid Resistance Mutation S315T of the Catalase-Peroxidase Enzyme KatG of Mycobacterium tuberculosis. *Genome Biol Evol* 2025. [PMID 40580943](https://pubmed.ncbi.nlm.nih.gov/40580943/) · [DOI](https://doi.org/10.1093/gbe/evaf120)
- Ofori-Anyinam B và cộng sự. Catalase activity deficiency sensitizes multidrug-resistant Mycobacterium tuberculosis to the ATP synthase inhibitor bedaquiline. *Nat Commun* 2024. [PMID 39537610](https://pubmed.ncbi.nlm.nih.gov/39537610/) · [DOI](https://doi.org/10.1038/s41467-024-53933-8)
- Wasserman S, Furin J. Clarity with INHindsight: High-Dose Isoniazid for Drug-Resistant Tuberculosis with *inhA* Mutations. *Am J Respir Crit Care Med* 2020. [PMID 32078783](https://pubmed.ncbi.nlm.nih.gov/32078783/) · [DOI](https://doi.org/10.1164/rccm.202002-0264ed)
- Gausi K và cộng sự. High-Dose Isoniazid Lacks EARLY Bactericidal Activity against Isoniazid-resistant Tuberculosis Mediated by katG Mutations: A Randomized Phase II Clinical Trial. *Am J Respir Crit Care Med* 2024. [PMID 38564365](https://pubmed.ncbi.nlm.nih.gov/38564365/) · [DOI](https://doi.org/10.1164/rccm.202311-2004oc)
- Szél V và cộng sự. The *ahpC* c-54t compensatory mutation is not always a valid surrogate for isoniazid resistance in *Mycobacterium tuberculosis*. *Antimicrob Agents Chemother* 2025. [PMID 40261011](https://pubmed.ncbi.nlm.nih.gov/40261011/) · [DOI](https://doi.org/10.1128/aac.00265-25)
- Miyahara R và cộng sự. Implementation pathway of NAT2 genotype-guided isoniazid dosing in tuberculosis. *Br J Clin Pharmacol* 2026. [PMID 43069663](https://pubmed.ncbi.nlm.nih.gov/43069663/) · [DOI](https://doi.org/10.1002/bcp.70931)
