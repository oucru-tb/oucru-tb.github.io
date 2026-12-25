# Biên bản đồ thị kiến thức chung, phase 01 đến 14

Ngày lập: 24/12/2026. Cập nhật lần năm ngày 25/12/2026 sau khi đối chiếu thêm
22 bài toàn văn do người dùng tải lên. Đồ thị có 969 khái niệm, 2425 quan hệ
và 807 tài liệu. Toàn bộ do mô hình ngôn ngữ thực hiện.
**Chưa có người chuyên môn nào duyệt.**

## Cách làm

1. Mỗi quan hệ mới được trích từ toàn văn hoặc tóm tắt bài báo mà bài đọc dẫn. Bài đọc chỉ làm khung khái niệm. Riêng phase 05 được trích từ bài đọc rồi đối chiếu với bài báo.
2. Câu trích của mọi quan hệ mới được so khớp nguyên văn với tệp nguồn bằng chương trình. Con số trong câu ghi chú phải có trong câu trích.
3. Phần lớn quan hệ mới được đọc lại lần hai, độc lập với lần trích, để tìm quan hệ sai chiều hoặc suy diễn quá câu trích.
4. Các khái niệm trùng nhau giữa các phase được gộp về một mã. Quan hệ trùng nhau được gộp thành một, các nguồn thêm nằm trong trường `more`.
5. Các bài báo có mã PubMed được đối chiếu với bản ghi của NCBI (tiêu đề, tác giả đầu, năm) và được tra tình trạng rút bài: không bài nào bị rút tại thời điểm tra.

## Giới hạn

- 264 quan hệ có câu trích lấy từ phần tóm tắt vì không có toàn văn; 2160 quan hệ trích từ toàn văn.
- 57 quan hệ được đánh dấu `human_check`: câu trích đúng nhưng khái niệm ở một đầu rộng hoặc hẹp hơn bằng chứng, cần người chuyên môn xem lại.
- Mọi quan hệ nay đều đã được đọc lại lần hai và đều có câu trích đã đối chiếu, nhưng vẫn chưa có người chuyên môn duyệt.
- Các thuốc mới thêm chưa có mã ChEMBL vì dịch vụ tra cứu không phản hồi.

## Bài đọc đã được đối chiếu lại

- **Bài 02-02**: khoảng tin cậy của tỷ số chênh 1,81 đã được sửa thành 1,28 đến 2,57, theo phân tích gộp gốc (PMID 31585190).
- **Bài 06-07**: bài đọc viết đúng. Phần mở đầu của Huang 2026 (PMID 41964650) ghi rõ sai lệch phân loại không phân biệt kéo kết quả về phía không có tác dụng. Nhận xét trước đây trong biên bản này là sai.

Ngoài ra, ý về tủ an toàn sinh học ở bài 11-01 chưa tìm thấy đoạn chứng minh trong các tài liệu được dẫn.

## Thuật ngữ cần người duyệt xác nhận

- `p04e027`: Loại bỏ vùng lặp khi phân tích | làm giảm | Độ nhạy. Che các vùng lặp khi gọi biến thể làm tăng độ chính xác (99,6%) nhưng giảm độ thu hồi (recall) còn 70,2%.
- `p09e056`: Dấu ấn RNA trong máu (blood RNA signature) | dự báo | Lao giai đoạn sớm chưa biểu hiện (incipient TB). Độ chính xác của tám dấu ấn phiên mã trong máu đối với lao giai đoạn khởi phát (incipient) giảm khi càng xa thời điểm phát bệnh; không dấu ấn nào đạt mức tối thiểu trong 2 năm.
- `p13e035`: Thuật toán quyết định điều trị lao ở trẻ em | bị hạn chế bởi | Tiêu chuẩn tham chiếu không hoàn hảo. Thuật toán quyết định điều trị lao trẻ em đánh giá theo chuẩn tham chiếu lâm sàng bị sai lệch do lồng ghép (incorporation bias), vì chẩn đoán dùng chính các biến của mô hình.

## Các cặp quan hệ trái chiều

Hai quan hệ trong mỗi cặp cùng nối một cặp khái niệm nhưng hướng tác động khác nhau. Cần đọc cùng bối cảnh nghiên cứu.

- `e142`: Giải trình tự toàn bộ hệ gen | phát hiện | Kháng thuốc dị thể (heteroresistance). Giải trình tự thế hệ mới giúp phát hiện tốt hơn hiện tượng kháng thuốc dị thể khi allele kháng chiếm tỷ lệ thấp, nhưng ý nghĩa lâm sàng của kháng thuốc dị thể mức thấp vẫn chưa rõ, nên chưa thể coi một tỷ lệ allele cụ thể là ngưỡng để quyết định điều trị.
- `p04e079`: Giải trình tự toàn bộ hệ gen | bỏ sót | Kháng thuốc dị thể (heteroresistance). Giải trình tự toàn bộ hệ gen ở độ bao phủ chuẩn có giới hạn phát hiện lý thuyết khoảng 5–10%, và đa số quy trình chỉ báo cáo biến thể từ 10%.

- `p02e094`: Kháng thuốc dị thể (heteroresistance) | làm tăng nguy cơ | Điều trị thất bại. Kháng thuốc dị thể (heteroresistance) không được phát hiện có thể dẫn đến thất bại điều trị, tái phát và chọn lọc thêm kháng thuốc.
- `p04e081`: Kháng thuốc dị thể (heteroresistance) | chưa dự báo được | Điều trị thất bại. Dữ liệu tiến cứu còn hạn chế cho thấy không có khác biệt đáng kể về kết cục khi kháng thuốc dị thể ở tần suất 1–5% (tỷ số nguy cơ 1,12).

- `p03e035`: TNF (yếu tố hoại tử khối u) | thúc đẩy | Hoại tử đại thực bào. Ở cá ngựa vằn, thừa TNF khiến đại thực bào nhiễm vi khuẩn bị hoại tử theo một con đường có lập trình (necroptosis).
- `p03e082`: TNF (yếu tố hoại tử khối u) | hạn chế | Hoại tử đại thực bào. Ở cá ngựa vằn, TNF giữ u hạt nguyên vẹn bằng cách hạn chế vi khuẩn phát triển trong đại thực bào và ngăn đại thực bào hoại tử.

- `p03e035`: TNF (yếu tố hoại tử khối u) | thúc đẩy | Hoại tử đại thực bào. Ở cá ngựa vằn, thừa TNF khiến đại thực bào nhiễm vi khuẩn bị hoại tử theo một con đường có lập trình (necroptosis).
- `p03e162`: TNF (yếu tố hoại tử khối u) | điều hòa | Hoại tử đại thực bào. Ở cá ngựa vằn, cả thừa và thiếu TNF đều làm đại thực bào vỡ, đưa vi khuẩn ra môi trường ngoại bào thuận lợi cho chúng.

- `p03e040`: Vaccine BCG | hoạt hóa | Đại thực bào phế nang. Ở chuột nhắt, tiêm BCG làm tăng số đại thực bào phế nang mang CD38, là nhóm kiểm soát vi khuẩn lao tốt hơn.
- `p09e072`: Vaccine BCG | không cho thấy tác động lên | Đại thực bào phế nang. Đánh giá đại thực bào phế nang người trước và sau tiêm BCG trong da không thấy miễn dịch được huấn luyện.

- `p03e082`: TNF (yếu tố hoại tử khối u) | hạn chế | Hoại tử đại thực bào. Ở cá ngựa vằn, TNF giữ u hạt nguyên vẹn bằng cách hạn chế vi khuẩn phát triển trong đại thực bào và ngăn đại thực bào hoại tử.
- `p03e162`: TNF (yếu tố hoại tử khối u) | điều hòa | Hoại tử đại thực bào. Ở cá ngựa vằn, cả thừa và thiếu TNF đều làm đại thực bào vỡ, đưa vi khuẩn ra môi trường ngoại bào thuận lợi cho chúng.

- `p03e102`: Soi đờm trực tiếp | phát hiện | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Trong nhóm người bệnh lao không ho, 23,1% vẫn có kết quả soi đờm dương tính.
- `p11e043`: Soi đờm trực tiếp | bỏ sót | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Người mắc lao không triệu chứng thường soi đờm âm tính do số lượng vi khuẩn thấp.

- `p03e108`: Phản ứng Mantoux (tuberculin skin test) | dự báo | Bệnh lao. Phản ứng Mantoux dương tính đi kèm nguy cơ tiến triển cao hơn (tỷ số nguy cơ 1,72), nhưng giá trị dự báo tuyệt đối trong 2 năm chỉ là 2,74%.
- `p03e117`: Phản ứng Mantoux (tuberculin skin test) | bỏ sót | Bệnh lao. Phản ứng Mantoux có thể âm tính giả ở người mắc bệnh lao, do mất đáp ứng miễn dịch vì bệnh hoặc do suy giảm miễn dịch.

- `p03e109`: Xét nghiệm giải phóng interferon gamma (IGRA) | dự báo | Bệnh lao. IGRA dương tính đi kèm nguy cơ tiến triển cao hơn (tỷ số nguy cơ 1,61), nhưng giá trị dự báo tuyệt đối trong 2 năm chỉ là 2,46%.
- `p03e116`: Xét nghiệm giải phóng interferon gamma (IGRA) | bỏ sót | Bệnh lao. IGRA có thể âm tính giả ở người mắc bệnh lao, do mất đáp ứng miễn dịch vì bệnh hoặc do suy giảm miễn dịch.

- `p03e142`: Dexamethasone | làm giảm nguy cơ | Tử vong do lao. Trong lao hệ thần kinh trung ương, dexamethasone cải thiện tỷ lệ sống nhưng chưa được chứng minh làm giảm di chứng tàn tật.
- `p03e143`: Dexamethasone | không cho thấy tác động lên | Tử vong do lao. Ở 520 người lớn viêm màng não lao có HIV tại Việt Nam và Indonesia, corticosteroid bổ trợ không cho thấy lợi ích có ý nghĩa thống kê.

- `p03e149`: Interferon gamma | làm giảm nguy cơ | Bệnh lao. Ở trẻ nhũ nhi, số tế bào T đặc hiệu BCG tiết interferon gamma nhiều hơn đi kèm nguy cơ mắc lao thấp hơn (tỷ số chênh 0,502). Tỷ lệ phát hiện sai là 0,14 nên cần diễn giải thận trọng.
- `p03e155`: Interferon gamma | chưa dự báo được | Bệnh lao. Phân tích gộp 6 nghiên cứu: mức đáp ứng interferon gamma và các cytokin Th1 khác không dự báo được ai sẽ mắc bệnh lao (tỷ số chênh gộp 0,97 đến 1,11).

- `p03e152`: Tiêm nhắc lại BCG | giúp phòng ngừa | Nhiễm lao, lao tiềm ẩn. Ở thanh thiếu niên, tiêm nhắc lại BCG phòng được chuyển đổi QuantiFERON kéo dài với hiệu quả 45,4%.
- `p09e073`: Tiêm nhắc lại BCG | không cho thấy tác động lên | Nhiễm lao, lao tiềm ẩn. Sáu thử nghiệm ngẫu nhiên với 2400 người tham gia cho thấy tiêm nhắc lại BCG không ảnh hưởng có ý nghĩa đến chuyển đổi QuantiFERON ban đầu hoặc bền vững.

- `p04e032`: Quy trình tin sinh học đã được thẩm định | bỏ sót | Kháng thuốc dị thể (heteroresistance). Với thiết lập mặc định, MTBseq chỉ báo cáo tin cậy biến thể hiện diện ở khoảng 75% quần thể vi khuẩn trở lên.
- `p04e090`: Quy trình tin sinh học đã được thẩm định | phát hiện | Kháng thuốc dị thể (heteroresistance). Để phát hiện đúng các biến thể thiểu số liên quan kháng thuốc, cần dùng chế độ phát hiện tần suất thấp của MTBseq.

- `p11e026`: Soi đờm trực tiếp | bỏ sót | Lao phổi. Soi đờm trực tiếp có độ nhạy tương đối thấp, trung bình 50% đến 60%.
- `p11e125`: Soi đờm trực tiếp | phát hiện | Lao phổi. Soi đờm đơn giản, chi phí thấp, đặc biệt phù hợp với phòng xét nghiệm tuyến cơ sở để phát hiện nhanh các trường hợp lao phổi có khả năng lây.

## Đọc lại lần hai 290 quan hệ (24/12/2026)

290 quan hệ của phase 01, 02, 04 và 06 trước đây chỉ được trích một lần. Toàn bộ
đã được đọc lại, mỗi quan hệ được so với đúng câu trích của nó, không dùng kiến
thức ngoài để biện hộ. Kết quả: 255 quan hệ giữ nguyên, 33 quan hệ được sửa,
2 quan hệ trùng nội dung được gộp (`p04e082` gộp vào `p04e062`, `p04e065` gộp
vào `p02e042`). Không quan hệ nào phải bỏ. Các quan hệ đã đọc lại mang
`second_read: true` và `second_read_by`.

Những kiểu lỗi đã sửa:

- Đổi loại quan hệ cho đúng mức bằng chứng: `p02e042`, `p02e063`, `p02e065`,
  `p02e096`, `p02e101`, `p04e102`, `p06e005`, `p06e013`, `p06e018`.
- Viết lại ghi chú vì nói quá câu trích, thêm bối cảnh không có trong câu trích,
  hoặc dịch sai thuật ngữ: `p01e015`, `p01e019`, `p01e054`, `p01e069`,
  `p04e016`, `p04e024`, `p04e025`, `p04e027`, `p04e032`, `p04e039`, `p04e055`,
  `p04e064`, `p04e081`, `p04e088`, `p04e097`, `p04e106`, `p04e113`, `p04e122`.
  Hai lỗi dịch đáng chú ý: "CPC" là cetylpyridinium chloride, chất bảo quản bệnh
  phẩm, trước đây bị dịch thành môi trường nuôi cấy; "recall" trong bước gọi biến
  thể là độ thu hồi của tin sinh học, không phải độ nhạy chẩn đoán trên người bệnh.

### Chín quan hệ cần người duyệt xem lại nút đầu hoặc nút cuối

Các quan hệ này mang trường `human_check`. Câu trích đúng, nhưng khái niệm ở một
đầu rộng hơn hoặc hẹp hơn điều câu trích nói.

- `p01e015`: câu trích chỉ nói về nghèo đói, nút nguồn gộp cả nơi ở đông đúc.
- `p01e019`: câu trích nói lây truyền còn tiếp diễn, nút đích là lây truyền qua không khí.
- `p01e054`: câu trích nói có uống rượu bia, nút nguồn là uống rượu ở mức có hại.
- `p01e071`: câu trích nói lao kháng thuốc nói chung, nút nguồn là lao đa kháng.
- `p02e059`: câu trích nói sống sót trong đại thực bào, nút đích là trạng thái không nhân lên.
- `p02e087`: câu trích nói tiến hóa nội tại vật chủ, nút đích là chọn lọc đột biến kháng thuốc.
- `p04e016`: câu trích nói biến thể thiểu số, nút đích là kháng thuốc dị thể.
- `p04e067`: câu trích nói phân tích biến thể, nút đích là bước gióng hàng tham chiếu.
- `p04e097`: câu trích nói nhiễm chéo tại phòng xét nghiệm, nút đích là nhiễm chéo trong dữ liệu giải trình tự.

## Quan hệ phase 05 trước đây chưa đối chiếu được (đã xử lý 24/12/2026)

Cả 12 quan hệ đã được tìm nguồn lại. Mỗi câu trích dưới đây lấy từ bản ghi
PubMed hoặc toàn văn mở của bài báo được dẫn.

| Mã | Xử lý |
| --- | --- |
| `e055` | Giữ. Nguồn mới: Mamuda 2026 (PMID 41896764) ghi nhận N538D trên gyrB ở chủng tiền siêu kháng; nguồn phụ Disratthakit 2016 (PMID 27297489) đo nồng độ ức chế tối thiểu tăng 8 đến 32 lần. |
| `e058` | Giữ. Nguồn mới: Ahmad Khosravi 2025 (PMID 40817101) ghi nhận G2576T trên 23S rRNA. |
| `e095` | Hạ từ "gây kháng" xuống "liên quan với", theo Ahmad Khosravi 2025; một phân tích gộp năm 2023 chưa xác nhận đột biến nào liên quan có ý nghĩa thống kê với kiểu hình kháng linezolid. |
| `e110` | Đổi nút nguồn từ rpoC K71N sang rpoC L516P. Không tài liệu nào mô tả K71N là đột biến bù trừ. Nguồn mới: Trauner 2021 (PMID 34228548). |
| `e111` | Đổi nút nguồn từ rpoC E49G sang rpoC V483G, theo Auganova 2023 (PMID 37887224). Hai nút rpoC K71N và rpoC E49G vẫn còn trong đồ thị với quan hệ "nằm trong gen rpoC". |
| `e121` | Giữ, viết lại ghi chú theo Merker 2020 (PMID 32143680). Ghi chú cũ nói hơn một nửa số chủng phân dòng 1.1.1.1 mang đột biến và phân dòng này lưu hành tại Việt Nam; bài báo không nói hai ý đó. |
| `e136` | Giữ, ghi chú mới theo Mehta 2022 (PMID 36375279): ở nồng độ ức chế tối thiểu 0,25 mg/L, chỉ 33% người acetyl hóa nhanh đạt đích tại hệ thần kinh trung ương với liều thông thường. |
| `e149` | Xác nhận trực tiếp trong danh mục đột biến của WHO ấn bản 3: katG p.Ser315Thr xếp nhóm 1 đối với isoniazid. |
| `e163` | Giữ, nguồn mới: Popova 2025 (PMID 41099138) phân tích hơn 11.000 chủng, tìm 15 cặp vị trí tương tác; nguồn phụ Muzondiwa 2021 (PMID 34356778). |
| `e171` | Thay ghi chú về liều bằng dữ liệu nồng độ: Dong 2025 (PMID 40137704) đề xuất ngưỡng dịch tễ 1,0 microgam/mL cho linezolid. |
| `e179` | Thay ghi chú bằng định nghĩa lao siêu kháng của Roelens 2021 (PMID 34107231); nguồn phụ Diriba 2023 (PMID 37072053) cho tỷ lệ kháng linezolid gộp 4%. |
| `e185` | Viết lại: ngưỡng phân định được đặt từ phân bố nồng độ ức chế tối thiểu cùng dữ liệu dược động học, dược lực học và kết cục lâm sàng, theo Eur Respir J 2022 (PMID 35422426). |

## Danh mục đột biến của WHO

Trang web có thêm mục Đột biến, tra cứu theo danh mục đột biến của WHO ấn bản 3
(tháng 11 năm 2026), Web Annex C. Dữ liệu lấy nguyên, không chỉnh sửa, giữ đúng
cách xếp nhóm của WHO. Trang chỉ hiển thị 2.478 đột biến thuộc nhóm 1, nhóm 2 và
nhóm 5; nhóm 3 và nhóm 4 chiếm hơn 62.000 dòng nên không đưa lên để trang không
nặng, và trang nói rõ điều này. Giấy phép dữ liệu: CC BY-NC-SA 3.0 IGO, chỉ dùng
cho mục đích phi thương mại, có ghi nguồn và giữ nguyên giấy phép khi chia sẻ lại.

## Đợt đào sâu sinh học phân tử, tế bào và omics (25/12/2026)

Theo yêu cầu bổ sung chiều sâu cho các phần sinh học phân tử, sinh học tế bào, omics
và các bệnh liên quan. Phạm vi gồm 44 bài học:

- Phase 02 (sinh học của M. tuberculosis): cả 12 bài.
- Phase 03 (miễn dịch và yếu tố nguy cơ): các bài 02, 03, 05, 08, 09, 13.
- Phase 08 (hệ gen chức năng và phát triển thuốc): cả 10 bài.
- Phase 09 (đáp ứng vật chủ và omics): cả 10 bài.
- Phase 10 (tương tác vật chủ và mầm bệnh): các bài 01, 02, 03, 04, 09, 10.

Kết quả: thêm 779 quan hệ, 374 khái niệm và 299 tài liệu. Đồ thị tăng từ 1478 lên
2428 quan hệ.

Cách làm:

1. Ưu tiên bài nghiên cứu và bài tổng quan ở tạp chí hàng đầu: Nature, Science, Cell,
   Nature Microbiology, Nature Immunology, Immunity, Nature Medicine, Cell Host and Microbe,
   Nature Reviews, Lancet, New England Journal of Medicine, Journal of Experimental Medicine,
   PNAS, eLife, PLoS Pathogens, Nature Communications. Một số chủ đề hẹp phải dùng bài kinh
   điển ở tạp chí chuyên ngành vì không có bài tương đương ở các tạp chí trên.
2. Câu trích của mọi quan hệ được chương trình so khớp nguyên văn với tóm tắt hoặc đoạn
   toàn văn đã lưu. Quan hệ nào không khớp thì bị loại.
3. Toàn bộ 299 mã PubMed mới được đối chiếu tự động với bản ghi của NCBI: tiêu đề, tác giả
   đầu và năm đều khớp.
4. Toàn bộ 779 quan hệ được đọc lại lần hai, độc lập với lần trích. Kết quả: bỏ 2 quan hệ,
   sửa 181 quan hệ (loại quan hệ hoặc ghi chú vượt quá câu trích), đánh dấu 67 quan hệ để
   người chuyên môn xem lại.
5. Các bộ ba quan hệ trùng với quan hệ đã có được gộp, nguồn thêm nằm trong trường `more`.

Danh sách đầy đủ 776 quan hệ của đợt này kèm câu trích nằm ở tệp
`bien-ban-dao-sau-25-12-2026.md`.

## Trích lại sáu bài trước đây bị thiếu (25/12/2026)

Các bài 03-06, 03-10, 10-05, 10-06, 10-07 và 10-08 trước đây không trích được vì bước tự
động bị dừng. Lần này trích lại theo đúng cách làm thông thường và không gặp trở ngại.
Thu được 210 quan hệ; sau khi loại 28 bộ ba trùng và 7 quan hệ không được câu trích chứng
minh, còn 175 quan hệ vào đồ thị. 18 quan hệ được sửa sau khi đọc lại lần hai.

Hai quan hệ về đột biến bù trừ rpoC không tìm được tài liệu chứng minh nên được thay bằng
rpoC L516P (Trauner 2021) và rpoC V483G (Auganova 2023).

## Đối chiếu với toàn văn (25/12/2026)

404 bài báo đứng sau 878 quan hệ chỉ có câu trích từ tóm tắt đã được rà lại:

- 269 bài lấy được toàn văn mở trên PubMed Central (efetch, Europe PMC hoặc trang bài báo), 4 bài lấy từ tệp PDF người dùng tải lên.
- 549 câu trích được chương trình tìm thấy nguyên văn trong toàn văn, nên `check.kind` được nâng từ `abstract` lên `fulltext`.
- 72 câu trích không tìm thấy trong toàn văn: bản toàn văn mà nhà xuất bản cho tải không chứa phần tóm tắt. Các câu này vẫn đã được đối chiếu với tóm tắt gốc, nên giữ `kind: abstract`.
- 51 quan hệ đang đánh dấu `human_check` có toàn văn đã được đọc lại: 36 quan hệ thay bằng câu trích chính xác hơn lấy từ toàn văn và gỡ dấu, 13 quan hệ vẫn cần người chuyên môn, 2 quan hệ bị bỏ vì toàn văn cho thấy sai.
- Hai quan hệ bị bỏ: `p02e059` (toàn văn Silva 2025 không gắn cytochrome bd oxidase với trạng thái không nhân lên) và `p08e173` (toàn văn Voskuil 2003 không nhắc tới cytochrome bd; cảm biến được đề xuất là cytochrome c oxidase aa3).
- Quan hệ đã được đọc đối chiếu với toàn văn mang trường `ft_checked`.

100 bài còn lại không có bản mở và không có trong tệp đã tải lên; danh sách 43 bài thuộc nhóm tạp chí hàng đầu nằm ở `bai-can-toan-van.md`.

## Đối chiếu 22 bài toàn văn người dùng tải lên (25/12/2026)

Người dùng tải lên 22 tệp PDF trong danh sách 43 bài cần toàn văn. Cả 22 bài đều khớp được với tài liệu trong đồ thị (8 bài khớp theo mã DOI, 14 bài khớp theo tiêu đề).

- 53 quan hệ được nâng từ `abstract` lên `fulltext` sau khi chương trình tìm thấy câu trích nguyên văn trong toàn văn. Ba câu trích của `arts2018` không khớp vì bản PDF tách chữ khác với tóm tắt gốc; các câu này đã đối chiếu với tóm tắt nên giữ nguyên.
- 49 quan hệ thuộc 22 bài này được đọc lại lần hai dựa trên toàn văn: 40 quan hệ thay bằng câu trích lấy từ phần kết quả thay cho câu tóm tắt, 1 quan hệ giữ nguyên, 3 quan hệ chuyển sang cần người chuyên môn.
- 4 quan hệ đang đánh dấu `human_check` được gỡ nhờ toàn văn (`p10e271`, `p10e273`, `p10e280` thay câu trích; `p03e360` xác nhận đúng).
- Ba quan hệ mới chuyển sang cần người chuyên môn:
  - `p02e256`: toàn văn mô tả chết theo chương trình ở tế bào đuôi gai, không phải hoại tử đại thực bào.
  - `e191`: toàn văn ghi rõ không thấy ethambutol gắn vào EmbA; thuốc gắn ưu tiên EmbB và EmbC.
  - `p08e249`: câu trích nằm ở phần đặt vấn đề, dẫn lại nghiên cứu tiền lâm sàng của tác giả khác, trong khi kết quả chính của thử nghiệm ROSETTA là âm tính.
- Hai nút trùng cho cùng một gen (`hostgene:BATF2` và `host:BATF2`) đã được gộp.

21 bài trong danh sách 43 bài vẫn chưa có toàn văn, trong đó 14 bài thuộc nhóm Nature.

## Nối các cặp quan hệ trái chiều (25/12/2026)

Rà toàn bộ đồ thị tìm những cặp quan hệ nối cùng một cặp khái niệm nhưng mang hai loại quan hệ ngược nhau (`models` và `not_model`, `detects` và `misses`, `predicts` và `not_predict`, `promotes` và `limits`). Tìm được 10 cặp, trong đó 5 cặp đã có trường `see_also`; 5 cặp còn lại nay đã được nối hai chiều:

- `p03e035` và `p03e082`: TNF vừa thúc đẩy vừa hạn chế hoại tử đại thực bào.
- `p03e091` và `p10e145`: cấu trúc giống u hạt trong ống nghiệm tái hiện được giai đoạn sớm nhưng không tái hiện được động học và độ bền của u hạt.
- `p03e094` và `p10e131`: quần thể chuột đa dạng di truyền tái hiện được khác biệt di truyền của vật chủ, còn từng dòng chuột thuần thì không.
- `p08e022` và `p10e148`: mô hình chuột nhắt vừa mô phỏng được vừa không mô phỏng được bệnh lao, tùy đặc điểm.
- `p10e096` và `p10e100`: biến thể vùng khởi động LTA4H dự báo đáp ứng dexamethasone trong một số nghiên cứu nhưng không dự báo được trong thử nghiệm pha 3.

Người đọc gặp một quan hệ trong cặp sẽ thấy đường dẫn sang quan hệ kia.

Hai quan hệ sau được sửa thêm:

- `p03e318` (số lượng CD4 thấp và bệnh lao, theo Bucsan 2019 trên khỉ): loại quan hệ đổi từ `not_predict` sang `no_effect`, ghi chú nêu rõ đây là thí nghiệm cạn kiệt CD4 bằng kháng thể trên khỉ nhiễm lao tiềm ẩn, không mâu thuẫn với nguy cơ tăng ở người trong `p03e123`. Hai quan hệ đã nối `see_also`. Đánh dấu `human_check` vì nút đích `pheno:active` rộng hơn bằng chứng, có thể cần nút riêng cho tái hoạt lao.
- `p09e056` (dấu ấn RNA trong máu và lao giai đoạn khởi phát): câu trích cũ nói độ chính xác giảm dần và không đạt ngưỡng của WHO trong 2 năm, tức ngược với loại quan hệ `predicts` và trùng ý `p10e162`. Thay bằng câu trong phần Interpretation của chính bài đó: dấu ấn phản ánh nguy cơ ngắn hạn và chỉ vượt ngưỡng của WHO khi áp dụng cho khoảng 3 đến 6 tháng.

## Hai cặp trái chiều bề ngoài (25/12/2026)

- `p03e143` và `p10e099` (dexamethasone và tử vong): không mâu thuẫn, mà khác quần thể. `p03e143` là thử nghiệm ACT HIV trên 520 người lớn viêm màng não lao **có HIV** tại Việt Nam và Indonesia, không thấy lợi ích. `p10e099` là phân tích gộp dữ liệu từng bệnh nhân của 1.149 người lớn Việt Nam, **chủ yếu không nhiễm HIV**, thấy giảm tử vong. Đã nối `see_also` hai chiều, ghi rõ quần thể trong ghi chú, và đánh dấu `human_check` hỏi có nên tách nút theo tình trạng HIV.
- `p03e053` và `p03e333` (bẫy ngoại bào của bạch cầu trung tính và vi khuẩn lao): cùng chiều, chỉ khác mức bằng chứng. Bài tổng quan nói bẫy ngoại bào không trực tiếp diệt vi khuẩn; số liệu trên chuột C3HeB/FeJ cho thấy bẫy ngoại bào còn giúp vi khuẩn phát triển. Đã nối `see_also` hai chiều và ghi rõ trong ghi chú.

## Danh sách quan hệ mới và câu trích

Phần dưới đây ghi lại nội dung ở lần trích đầu tiên. Với các quan hệ đã sửa sau
khi đọc lại lần hai, nội dung đúng nằm trong các tệp `phase-*.json`.

Quan hệ của phase 03 và 05 đã có trong hai biên bản riêng. Dấu (*) là quan hệ chưa được đọc lại lần hai.

### Phase 01

- `p01e001` (*) Đơn trị liệu trên thực tế | thúc đẩy | Kháng thuốc mắc phải. Đơn trị liệu, dù thuốc mạnh đến đâu, đều mất hiệu quả do kháng thuốc xuất hiện một cách tất yếu và bệnh tái phát.
  > monotherapies, no matter how potent, were rendered ineffective by the predictable emergence of resistance and relapse of disease
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p01e002` (*) Điều trị phối hợp thuốc | giúp phòng ngừa | Kháng thuốc mắc phải. Phối hợp thuốc đã vượt qua được trở ngại kháng thuốc và tái phát thường gặp khi đơn trị liệu.
  > were rendered ineffective by the predictable emergence of resistance and relapse of disease (Fox et al. 1999). The development of drug combinations subsequently overcame this obstacle
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p01e003` (*) Streptomycin | bị hạn chế bởi | Kháng thuốc mắc phải. Streptomycin ban đầu cho kết quả hứa hẹn, nhưng sự xuất hiện kháng thuốc đã bộc lộ giới hạn của đơn trị liệu.
  > The introduction of streptomycin initially had promising results, but the development of drug resistance highlighted the limits of monotherapy.
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p01e004` (*) Điều trị phối hợp thuốc | tác động lên đích | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Sự tồn tại của các tế bào vi khuẩn dung nạp thuốc cho thấy cần phối hợp thuốc để tác động lên các quần thể có trạng thái chuyển hóa khác nhau.
  > highlighting the existence of drug-tolerant cells and the need for combination therapy to target metabolically diverse subpopulations
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p01e005` (*) 2HRZE/4HR (phác đồ 6 tháng) | được dùng để điều trị | Lao nhạy cảm thuốc. Phác đồ lao hàng đầu gồm bốn thuốc dùng trong sáu tháng đạt hiệu quả thực tế khoảng 85% ở quần thể không nhiễm HIV.
  > current frontline chemotherapy for TB consists of a combination of four drugs taken over six months and remains remarkably unchanged with a real-world efficacy of ~85% in HIV-negative populations
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p01e006` (*) Sorfequiline (TBAJ-876) | tốt hơn | Bedaquiline. So với bedaquiline, TBAJ-876 có hoạt tính kháng mycobacteria mạnh hơn và có thể an toàn hơn.
  > Compared with BDQ, TBAJ-876 shows stronger antimycobacterial activity and may have better safety profiles
  > Pan Z et al. 2026, PMID 42859361
- `p01e007` (*) Ganfeborole | tác động lên đích | Leucyl-tRNA synthetase. Ganfeborole, thuốc benzoxaborole đầu tiên của nhóm, tác dụng bằng cách ức chế leucyl-tRNA synthetase của Mycobacterium tuberculosis.
  > GSK3036656 (ganfeborole) is a first-in-class benzoxaborole drug that exerts its effect by inhibiting Mycobacterium tuberculosis leucyl-tRNA synthetase.
  > Pan Z et al. 2026, PMID 42859361
- `p01e008` (*) BTZ-043 | tác động lên đích | DprE1. Trong các thuốc ức chế DprE1, BTZ043 hiện đang được thử nghiệm lâm sàng pha II.
  > A variety of DprE1 inhibitors have entered preclinical research, among which BTZ043 is currently in phase II clinical trials
  > Pan Z et al. 2026, PMID 42859361
- `p01e009` (*) Phản ứng Mantoux (tuberculin skin test) | phát hiện | Nhiễm lao, lao tiềm ẩn. Von Pirquet phát triển thử nghiệm tuberculin trên da năm 1907 và sau đó dùng để chứng minh nhiễm lao tiềm ẩn ở trẻ không triệu chứng.
  > Clemens von Pirquet developed the tuberculin skin test in 1907 and 3 years later used it to demonstrate latent tuberculous infection in asymptomatic children.
  > Daniel TM 2006, PMID 16949809
- `p01e010` (*) Phẫu thuật | tác động lên đích | Hang lao. Tại các viện điều dưỡng, nghỉ ngơi được bổ sung bằng thủ thuật làm xẹp phổi nhằm cho vùng phổi nhiễm bệnh nghỉ và đóng hang.
  > The rest provided there was supplemented with pulmonary collapse procedures designed to rest infected parts of lungs and to close cavities.
  > Daniel TM 2006, PMID 16949809
- `p01e015` (*) Nghèo đói và nơi ở đông đúc | làm tăng nguy cơ | Bệnh lao. Nghèo đói vẫn là yếu tố quyết định quan trọng của tỷ lệ mới mắc lao ở nhiều bối cảnh dịch tễ khác nhau.
  > Undernutrition, poverty, HIV infection, diabetes, smoking, alcohol use, and air pollution remain major determinants of tuberculosis incidence across diverse epidemiological settings.
  > Zenner D et al. 2026, PMID 42526488
- `p01e017` (*) Trẻ dưới 5 tuổi | làm tăng nguy cơ | Bệnh lao. Trong số người đã nhiễm lao, trẻ nhỏ tuổi có nguy cơ cao hơn tiến triển thành bệnh lao.
  > This population includes groups at increased risk of progression to tuberculosis disease, particularly those with recent infection, HIV, undernutrition, young age, or other clinical and social vulnerabilities.
  > Zenner D et al. 2026, PMID 42526488
- `p01e018` (*) Bệnh lao | gây ra | Chi phí thảm họa. Gần một nửa số hộ gia đình chịu ảnh hưởng của bệnh lao phải gánh chi phí y tế thảm họa, phản ánh bảo trợ xã hội chưa đầy đủ.
  > Nearly half of households affected by tuberculosis face catastrophic health expenditures, reflecting inadequate social protection
  > Zenner D et al. 2026, PMID 42526488
- `p01e019` (*) Lao ở trẻ em | liên quan với | Lây truyền qua không khí. Trẻ em chiếm một gánh nặng lao đáng kể, phản ánh lây truyền vẫn tiếp diễn và khoảng trống chẩn đoán.
  > Men accounted for more than half of the cases, and children represented a substantial burden, reflecting ongoing transmission and diagnostic gaps.
  > Zenner D et al. 2026, PMID 42526488
- `p01e020` (*) Chiến lược chấm dứt bệnh lao | tác động lên đích | Tỷ lệ mắc lao mới. Chiến lược Chấm dứt bệnh lao và Hội nghị cấp cao Liên Hợp Quốc đặt mục tiêu tham vọng, gồm giảm mạnh tỷ lệ mới mắc lao.
  > set ambitious targets to substantially reduce TB incidence and mortality and to eliminate catastrophic costs faced by TB-affected households
  > Morishita F et al. 2026, PMID 42581387
- `p01e021` (*) Chiến lược chấm dứt bệnh lao | tác động lên đích | Tỷ lệ tử vong do lao. Chiến lược Chấm dứt bệnh lao và Hội nghị cấp cao Liên Hợp Quốc đặt mục tiêu tham vọng, gồm giảm mạnh tử vong do lao.
  > set ambitious targets to substantially reduce TB incidence and mortality and to eliminate catastrophic costs faced by TB-affected households
  > Morishita F et al. 2026, PMID 42581387
- `p01e022` (*) Chiến lược chấm dứt bệnh lao | tác động lên đích | Chi phí thảm họa. Chiến lược Chấm dứt bệnh lao và Hội nghị cấp cao Liên Hợp Quốc đặt mục tiêu tham vọng, gồm xóa bỏ chi phí thảm họa cho các hộ gia đình chịu ảnh hưởng của bệnh lao.
  > set ambitious targets to substantially reduce TB incidence and mortality and to eliminate catastrophic costs faced by TB-affected households
  > Morishita F et al. 2026, PMID 42581387
- `p01e023` (*) Điều tra người tiếp xúc | sử dụng | Điều trị dự phòng lao. Điều tra tiếp xúc nên được xem là cơ hội mở rộng chăm sóc và cung cấp điều trị dự phòng lao.
  > Contact investigation is not simply a surveillance strategy with public health interests, but should instead be seen as an opportunity to extend care to a community impacted by tuberculosis and offer therapies such as tuberculosis preventive treatment (TPT)
  > Trajman A et al. 2025, PMID 40057344
- `p01e024` (*) Phát hiện ca bệnh chủ động | làm giảm | Chi phí thảm họa. Chi phí của người bệnh thấp hơn khi bệnh lao được chẩn đoán qua phát hiện chủ động.
  > Patient costs are higher for people living with HIV, people with drug-resistant forms of tuberculosis, or when the patient with tuberculosis is the head of the family, but lower when tuberculosis is diagnosed through active case finding
  > Trajman A et al. 2025, PMID 40057344
- `p01e025` (*) Nhiễm HIV | làm tăng nguy cơ | Chi phí thảm họa. Chi phí do bệnh lao cao hơn ở người bệnh sống chung với HIV.
  > Patient costs are higher for people living with HIV, people with drug-resistant forms of tuberculosis, or when the patient with tuberculosis is the head of the family, but lower when tuberculosis is diagnosed through active case finding
  > Trajman A et al. 2025, PMID 40057344
- `p01e026` (*) Lao ngoài phổi, lao lan tỏa | thường gặp hơn ở | Lao ở trẻ em. Trẻ em dễ mắc lao ngoài phổi hơn, gồm lao lan tỏa và lao hệ thần kinh trung ương, là những cấp cứu y khoa.
  > Children are more prone to extrapulmonary tuberculosis, including disseminated tuberculosis and CNS tuberculosis, which are medical emergencies
  > Trajman A et al. 2025, PMID 40057344
- `p01e027` (*) Bệnh lao | liên quan với | Trầm cảm và sức khỏe tâm thần. Khoảng 20% người từng mắc lao cho biết có rối loạn sức khỏe tâm thần kéo dài sau điều trị.
  > Approximately 20% of tuberculosis survivors also report mental health disorders that persist after treatment.
  > Trajman A et al. 2025, PMID 40057344
- `p01e028` (*) Phát hiện ca bệnh chủ động | làm giảm | Lao phổi. Tại Cà Mau, sàng lọc toàn cộng đồng trong ba năm làm tỷ lệ hiện mắc lao phổi ở năm thứ tư thấp hơn so với chỉ phát hiện thụ động.
  > Three years of community-wide screening in persons 15 years of age or older who resided in Ca Mau Province, Vietnam, resulted in a lower prevalence of pulmonary tuberculosis in the fourth year than standard passive case detection alone.
  > Marks GB et al. 2019, PMID 31577876
- `p01e029` (*) Lao không triệu chứng, lao cận lâm sàng (subclinical TB) | gặp ở | Việt Nam. Trong điều tra tại Việt Nam, chỉ 57,9% trường hợp lao cho biết ho từ hai tuần trở lên; tiêu chuẩn dựa vào triệu chứng sẽ bỏ sót số còn lại.
  > only 57.9% of the survey TB cases reported having cough symptoms for two weeks or more, meaning that the remaining cases would have been missed by general symptom-based diagnostic criteria
  > Nguyen HV et al. 2020, PMID 32324806
- `p01e030` (*) X-quang ngực | phát hiện | Lao phổi. Trong điều tra hiện mắc lao tại Việt Nam, 97,7% trường hợp lao xác định bằng vi khuẩn học có hình ảnh X quang ngực bất thường.
  > The significant proportion of abnormal chest X-ray images among bacteriologically confirmed TB cases (97.7%, S1 Table)
  > Nguyen HV et al. 2020, PMID 32324806
- `p01e031` (*) Chương trình Chống lao Quốc gia | sử dụng | X-quang ngực. Tại Việt Nam, Chương trình Chống lao Quốc gia yêu cầu người lớn nguy cơ lao thấp phải chụp X quang ngực trước khi xét nghiệm Xpert.
  > There, the NTP requires that adults at low risk for TB first undergo chest radiography before Xpert testing.
  > MacLean EL et al. 2026, PMID 42152159
- `p01e032` (*) Xpert MTB/RIF | phát hiện | Lao kháng rifampicin. Xpert còn phát hiện được kháng rifampicin, giúp các nước được khảo sát có xét nghiệm kháng thuốc ngay từ đầu.
  > This means all countries are providing some up-front drug-resistance testing, as Xpert can also detect resistance to rifampicin.
  > MacLean EL et al. 2026, PMID 42152159
- `p01e033` (*) Xét nghiệm lai (line probe assay) | được khuyến cáo cho | Lao kháng rifampicin. Tất cả các nước được khảo sát có dùng LPA hàng hai đều khuyến cáo xét nghiệm này cho người bệnh đã xác định lao kháng rifampicin.
  > All countries using second-line LPA recommend it among people with confirmed RR-TB
  > MacLean EL et al. 2026, PMID 42152159
- `p01e034` (*) Soi đờm trực tiếp | bị hạn chế bởi | Độ nhạy. Ở phần lớn các nước được khảo sát, vùng xa vẫn khó tiếp cận xét nghiệm nhanh và còn dùng soi đờm có độ nhạy thấp.
  > access to WRDs in remote areas is still limited in most countries, and the use of low-sensitivity smear microscopy to diagnose TB continues
  > MacLean EL et al. 2026, PMID 42152159
- `p01e036` (*) 6Lfx | được khuyến cáo cho | Tiếp xúc trong hộ gia đình. Khuyến cáo mạnh năm 2024 đề nghị dùng levofloxacin hằng ngày trong sáu tháng cho người tiếp xúc với lao đa kháng hoặc kháng rifampicin.
  > the 2024 strong recommendation for six months of daily levofloxacin for contacts exposed to multidrug- or rifampicin-resistant TB
  > Oh KH et al. 2025, PMID 40890887
- `p01e037` (*) An sinh xã hội | bị hạn chế bởi | Kỳ thị. Rào cản tiếp cận bảo trợ xã hội được ghi nhận gồm thiếu hiểu biết, kỳ thị, nghèo đói, chương trình phân tán và hạn chế hành chính, tài chính.
  > The most reported barriers to access to SP included lack of awareness, stigma, poverty, as well as programmes’ fragmentation, and administrative and financial constraints.
  > Boccia D et al. 2026, PMID 41821111
- `p01e038` (*) Kháng thuốc tiên phát do lây truyền | gây ra | Lao kháng rifampicin. Nghiên cứu ước tính 72–87% lao kháng rifampicin là do lây truyền dòng vi khuẩn đã kháng thuốc, phần còn lại do kháng thuốc mắc phải.
  > we estimated that 72–87% of RR-TB was attributable to transmission of already-resistant strains, with the remainder reflecting de novo acquired resistance
  > Spies R et al. 2026, PMID 42376242
- `p01e039` (*) Cây phát sinh chủng loại | đo lường | Kháng thuốc tiên phát do lây truyền. Phân tích phát sinh loài kết hợp tiền sử lâm sàng được dùng để suy luận kháng rifampicin do lây truyền hay mắc phải.
  > Phylogenetic analyses were combined with clinical histories to infer transmitted versus acquired rifampicin resistance.
  > Spies R et al. 2026, PMID 42376242
- `p01e040` (*) Lao kháng rifampicin | gặp ở | Việt Nam. Tại Việt Nam, gánh nặng lao kháng rifampicin hầu như không đổi trong mười năm qua, ước tính gần 10.000 ca mới mỗi năm.
  > In Viet Nam, TB incidence mirrors the global downward trend, but the burden of RR-TB has remained largely unchanged over the last decade, with nearly 10,000 new cases estimated annually.
  > Spies R et al. 2026, PMID 42376242
- `p01e044` (*) Đái tháo đường | làm tăng nguy cơ | Nhiễm lao, lao tiềm ẩn. Đái tháo đường ở người tiếp xúc và ở ca bệnh chỉ điểm liên quan với tỷ lệ nhiễm M. tuberculosis và nguy cơ chuyển đảo IGRA cao hơn.
  > DM in contacts and in index cases were associated with increased Mtb infection prevalence [32] and risk of IGRA conversion [23]
  > Araújo-Pereira M et al. 2026, PMID 41974032
- `p01e048` (*) Lao phổi | gây ra | Lây truyền qua không khí. Bệnh lao lây chủ yếu do hít phải khí dung chứa M. tuberculosis mà người bệnh lao phổi phát tán khi ho, nói hoặc thở bình thường.
  > Tuberculosis is primarily transmitted through the inhalation of aerosols containing Mtb, expelled by individuals with pulmonary TB during coughing, speaking, or tidal breathing
  > Araújo-Pereira M et al. 2026, PMID 41974032
- `p01e049` (*) Sàng lọc bốn triệu chứng của WHO | bỏ sót | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Có tới 30–50% số ca lao được khẳng định bằng vi khuẩn học có thể không có triệu chứng, và nhiều ca bị bỏ sót khi sàng lọc dựa vào triệu chứng.
  > Prevalence surveys reveal that up to 30%–50% of bacteriologically confirmed TB cases may be asymptomatic at diagnosis, many of whom remain undetected under symptom-based screening.
  > Duarte BB et al. 2026, PMID 41974031
- `p01e051` (*) Lao không triệu chứng, lao cận lâm sàng (subclinical TB) | thúc đẩy | Lây truyền qua không khí. Lao không triệu chứng ngày càng được công nhận là có thể góp phần lớn vào sự lây truyền M. tuberculosis.
  > A further complication is that asymptomatic TB is increasingly recognized as a potentially major contributor to M. tuberculosis transmission
  > Warner DF et al. 2025, PMID 40588584
- `p01e052` (*) Lao phổi | gây ra | Tử vong do lao. Lao phổi soi đờm dương tính không được điều trị ở người HIV âm tính có tỷ lệ tử vong khoảng 70%, tương tự ở hai giới.
  > we conclude that (lifetime) CF in untreated smear-positive tuberculosis among HIV negative individuals is approximately 70% and about the same for both sexes.
  > Tiemersma EW et al. 2011, PMID 21483732
- `p01e053` (*) Kỳ thị | làm tăng nguy cơ | Chậm trễ chẩn đoán. Kỳ thị liên quan với sự chậm trễ từ phía người bệnh, vì người mắc lao thường lo bị phân biệt đối xử và bị gia đình xa lánh.
  > TB patients often worry about social discrimination and are estranged from their families, so stigma is associated with patient delay.
  > Liu Y et al. 2026, PMID 42523815
- `p01e054` (*) Uống rượu ở mức có hại | làm tăng nguy cơ | Chậm trễ chẩn đoán. Trong một phân tích gộp, uống rượu có liên quan với sự chậm trễ từ phía người bệnh (tỷ số chênh 1,43).
  > drinking (OR 1.43, 95% CI 1.29–1.59, p < 0.001), TB knowledge (OR 2.09, 95% CI 1.61–2.71, p < 0.001), stigma (OR 1.87, 95% CI 1.48–2.36, p < 0.001), and time of arrival at health services (OR 1.34, 95% CI 1.03–1.74, p = 0.03) were closely associated with patient delay.
  > Liu Y et al. 2026, PMID 42523815
- `p01e055` (*) Nhiễm HIV | làm giảm nguy cơ | Chậm trễ chẩn đoán. Trong một đoàn hệ ở miền Nam châu Phi, thời gian chậm chẩn đoán ngắn hơn ở người nhiễm HIV (tỷ số tỷ suất 0,80).
  > Diagnostic delay was shorter for people with HIV [rate ratio (RR) = 0.80, 95% confidence interval (CI) 0.64–1.00] and longer for underweight participants (RR = 1.32, 95% CI 1.07–1.62).
  > Wüthrich L et al. 2026, PMID 43229348
- `p01e056` (*) Suy dinh dưỡng, chỉ số khối cơ thể thấp | liên quan với | Chậm trễ chẩn đoán. Trong một đoàn hệ ở miền Nam châu Phi, thời gian chậm chẩn đoán dài hơn ở người nhẹ cân (tỷ số tỷ suất 1,32).
  > Diagnostic delay was shorter for people with HIV [rate ratio (RR) = 0.80, 95% confidence interval (CI) 0.64–1.00] and longer for underweight participants (RR = 1.32, 95% CI 1.07–1.62).
  > Wüthrich L et al. 2026, PMID 43229348
- `p01e057` (*) Chậm trễ chẩn đoán | làm tăng nguy cơ | Tử vong do lao. Mỗi 41 ngày chậm chẩn đoán thêm liên quan với khả năng tử vong cao hơn (tỷ số chênh 1,06).
  > A 41-day longer diagnostic delay was associated with higher odds of death [odds ratio (OR) = 1.06, 95% CI 1.03–1.08] and loss to follow-up (OR = 1.08, 95% CI 1.06–1.10)
  > Wüthrich L et al. 2026, PMID 43229348
- `p01e058` (*) Chậm trễ chẩn đoán | làm tăng nguy cơ | Bỏ trị. Mỗi 41 ngày chậm chẩn đoán thêm liên quan với khả năng mất dấu theo dõi cao hơn (tỷ số chênh 1,08).
  > A 41-day longer diagnostic delay was associated with higher odds of death [odds ratio (OR) = 1.06, 95% CI 1.03–1.08] and loss to follow-up (OR = 1.08, 95% CI 1.06–1.10)
  > Wüthrich L et al. 2026, PMID 43229348
- `p01e059` (*) Chuỗi chăm sóc (care cascade) | đo lường | Người bệnh lao chưa được phát hiện. Chuỗi chăm sóc lao ở Ấn Độ, Zambia và Nam Phi cho thấy khoảng hụt lớn nhất là những người mắc lao không được tiếp cận xét nghiệm.
  > in India (in 2013),10 Zambia (in 2018),15 and South Africa (for all forms of TB in 2020),19 the largest gap comprised people who contracted TB disease but did not reach diagnostic facilities or access a TB test.
  > Faust L et al. 2023, PMID 37652066
- `p01e061` (*) Phát hiện ca bệnh chủ động | làm giảm | Người bệnh lao chưa được phát hiện. Phát hiện chủ động có trọng điểm có thể giúp giảm số người bệnh không đi khám lao hoặc đi khám rất muộn.
  > may also help to substantially reduce Gap 1a/1b by identifying patients who may otherwise not seek TB care or do so with substantial delay
  > Subbaraman R et al. 2016, PMID 27780217
- `p01e062` (*) Tiền sử mắc lao | làm giảm nguy cơ | Điều trị thành công. Người từng điều trị lao có kết quả điều trị kém hơn đáng kể so với người mắc lao mới.
  > previously treated people with TB have substantially poorer treatment outcomes than people with new TB.
  > Faust L et al. 2023, PMID 37652066
- `p01e063` (*) Nhiễm HIV | liên quan với | Tái phát và tái nhiễm. Trong một nghiên cứu ở Nam Ấn Độ, tái nhiễm chiếm 9% số ca mắc lại ở người không nhiễm HIV so với 88% ở người nhiễm HIV.
  > recurrence was due to exogenous re-infection in only 9% of HIV-uninfected patients as compared to 88% of HIV-infected patients
  > Subbaraman R et al. 2016, PMID 27780217
- `p01e064` (*) Lao đa kháng thuốc | thuộc về | Lao kháng rifampicin. Lao đa kháng thuốc là một dạng lao kháng rifampicin có kèm kháng isoniazid.
  > Multi-drug-resistant TB (MDR-TB) is a form of rifampicin-resistant TB (RR-TB) in which isoniazid resistance is also present.
  > Yapa HM et al. 2025, PMID 41186421
- `p01e065` (*) Bedaquiline | xác định | Lao siêu kháng thuốc. Lao siêu kháng thuốc là lao đa kháng thuốc kháng thêm levofloxacin hoặc moxifloxacin và kháng bedaquiline hoặc linezolid.
  > XDR-TB is defined as MDR-TB with resistance to Lfx or Mfx and at least one additional group A drug (Bdq or Lzd)
  > Farhat M et al. 2024, PMID 38519618
- `p01e066` (*) Levofloxacin | xác định | Lao tiền siêu kháng thuốc. Lao tiền siêu kháng thuốc là lao đa kháng thuốc kháng thêm một fluoroquinolone thế hệ sau như levofloxacin hoặc moxifloxacin.
  > Pre-XDR-TB is now defined as MDR-TB additionally resistant to a late-generation fluoroquinolone, such as moxifloxacin (Mfx) or levofloxacin (Lfx)
  > Farhat M et al. 2024, PMID 38519618
- `p01e067` (*) Kháng thuốc tiên phát do lây truyền | gây ra | Lao đa kháng thuốc. Số liệu gợi ý rằng ở nơi có gánh nặng cao, hơn 90% ca mới mắc lao đa kháng thuốc hoặc kháng rifampicin là do lây truyền chủng đã kháng thuốc.
  > Empirical and modelling data suggest that, in high-burden settings, more than 90% of all incident MDR/RR-TB is due to transmitted resistance
  > Farhat M et al. 2024, PMID 38519618
- `p01e068` (*) Chậm trễ chẩn đoán | thúc đẩy | Lây truyền qua không khí. Chậm chẩn đoán và điều trị kéo dài hơn gợi ý người mắc lao đa kháng thuốc có thể lây lâu hơn, làm tăng lây truyền.
  > longer delays in diagnosis and treatment initiation for MDR/RR-TB compared with drug-susceptible TB61, suggesting that persons with MDR/RR-TB may remain infectious for longer, further potentiating transmission
  > Farhat M et al. 2024, PMID 38519618
- `p01e069` (*) Điều trị có kiểm soát trực tiếp | không cho thấy tác động lên | Kháng thuốc mắc phải. Điều trị có giám sát trực tiếp đã cho thấy tác dụng hạn chế đối với sự mắc phải kháng thuốc và kết quả điều trị.
  > Observed adherence to treatment has been shown to have a limited effect on resistance acquisition and treatment outcomes
  > Farhat M et al. 2024, PMID 38519618
- `p01e070` (*) Lao đa kháng thuốc | làm giảm nguy cơ | Điều trị thành công. Năm 2021, chỉ 68% người mắc lao đa kháng thuốc hoặc kháng rifampicin điều trị thành công, so với 88% ở lao nhạy cảm thuốc.
  > Only 68% of people with MDR/RR-TB globally achieved a successful treatment outcome (compared to 88% for drug-susceptible TB) in 2021
  > Yapa HM et al. 2025, PMID 41186421
- `p01e071` (*) Lao đa kháng thuốc | gây ra | Bệnh phổi sau lao. Lao kháng thuốc gây tàn tật đáng kể sau khi mắc bệnh, nhất là bệnh phổi mạn tính, ảnh hưởng đến chất lượng cuộc sống.
  > DR-TB causes significant post-disease disability, particularly chronic lung disease, impacting quality of life.
  > Yapa HM et al. 2025, PMID 41186421
- `p01e072` (*) Suy dinh dưỡng, chỉ số khối cơ thể thấp | làm tăng nguy cơ | Tử vong do lao. Ở lao kháng thuốc, các nghiên cứu có chỉ số khối cơ thể trung bình dưới 18,5 ghi nhận tử vong cao hơn (14,5% so với 6,3%), là liên quan ở cấp nghiên cứu.
  > studies with a mean BMI ≥18.5 kg/m2 had higher pooled treatment success (75.7% vs. 66.7%) and lower mortality (6.3% vs. 14.5%) than those with a mean BMI <18.5 kg/m2.
  > Ghafari N et al. 2026, PMID 43143925
- `p01e073` (*) Tuân thủ điều trị | làm giảm | Kháng thuốc mắc phải. Độ bao phủ và hoàn thành điều trị tốt hơn có lẽ đã làm giảm tỷ lệ kháng thuốc nhờ giảm kháng thuốc mắc phải ở người từng điều trị.
  > are likely due to improved treatment coverage and completion (by reducing acquired drug resistance) among those with previous TB
  > Yapa HM et al. 2025, PMID 41186421
- `p01e074` (*) Hội đồng tư vấn lao đa chuyên khoa | được khuyến cáo cho | Lao đa kháng thuốc. Tổ chức Y tế Thế giới khuyến cáo điều trị lao đa kháng thuốc cần có sự phối hợp của hội đồng tư vấn đa chuyên khoa.
  > The World Health Organization (WHO) recommends that multidrug-resistant tuberculosis (MDR-TB) treatment should be managed in collaboration with multidisciplinary advisory committees (consilia).
  > Guglielmetti L et al. 2019, PMID 31627768
- `p01e075` (*) Hội đồng tư vấn lao đa chuyên khoa | thúc đẩy | Bedaquiline. Từ năm 2009, Hội đồng tư vấn lao của Pháp đã khuyến nghị phác đồ có bedaquiline và/hoặc delamanid cho 42% số ca được trình.
  > Treatment regimens including bedaquiline and/or delamanid were recommended for 42% of the cases presented at the French TB Consilium since 2009.
  > Guglielmetti L et al. 2019, PMID 31627768
- `p01e076` (*) Giải trình tự toàn bộ hệ gen | phát hiện | Cụm lây truyền theo hệ gen. Giải trình tự toàn bộ hệ gen có thể dự đoán kháng một số thuốc và được dùng trong giám sát ổ dịch để phân định các cụm lây truyền.
  > WGS can diagnose infections at least as accurately as current protocols (; ), can predict antimicrobial resistance phenotypes for certain drugs (; ; ) with high concordance to culture-based testing methods, and can be used in outbreak surveillance to resolve transmission clusters
  > Crisan A et al. 2018, PMID 29340235
- `p01e077` (*) Giải trình tự toàn bộ hệ gen | làm giảm | Thời gian trả kết quả. Giải trình tự toàn bộ hệ gen trả kết quả nhanh hơn nhiều xét nghiệm dựa trên nuôi cấy, nhất là khi thử tính kháng thuốc của vi khuẩn mọc chậm.
  > WGS offers faster turnaround times compared to many culture-based tests, particularly for antimicrobial resistance testing in slow-growing bacteria.
  > Crisan A et al. 2018, PMID 29340235
- `p01e078` (*) Xpert MTB/RIF | bị hạn chế bởi | Độ nhạy. Các xét nghiệm vi khuẩn học như soi đờm và Xpert MTB/RIF có độ nhạy không tuyệt đối, nên một số người mắc lao có kết quả âm tính.
  > people who had bacteriological test-negative TB, which is estimated from subsequent steps based on the known imperfect sensitivity of bacteriological tests (eg, sputum microscopy, Xpert MTB/RIF).
  > Faust L et al. 2023, PMID 37652066
- `p01e079` (*) Chuỗi chăm sóc (care cascade) | bị hạn chế bởi | Lao chẩn đoán lâm sàng, không có bằng chứng vi khuẩn học. Coi mọi ca lao chẩn đoán lâm sàng là lao thật có thể làm ước tính quá mức khả năng phát hiện ca bệnh, nhất là nơi chẩn đoán lâm sàng phổ biến.
  > Consideration of clinically diagnosed TB as true TB, which could significantly overestimate case detection, particularly in settings where a large proportion of people are clinically diagnosed
  > Faust L et al. 2023, PMID 37652066

### Phase 02

- `p02e001` (*) Mycobacterium bovis | gây ra | Bệnh lao lây từ động vật sang người. M. bovis là tác nhân lây từ động vật sang người được ghi nhận rộng rãi nhất trong phức hợp, với các ca nhiễm ở người liên quan đến tiếp xúc gia súc và sữa hoặc chế phẩm sữa chưa tiệt trùng.
  > Among the MTBC species, M. bovis is the most widely documented zoonotic pathogen, with human infections linked to livestock contact and consumption of unpasteurized milk or dairy products.
  > Shah T et al. 2026, PMID 43143552
- `p02e002` (*) Mycobacterium orygis | gây ra | Bệnh lao lây từ động vật sang người. M. orygis là nguyên nhân chủ yếu gây bệnh lao lây từ động vật ở người bệnh di cư từ các nước Nam Á.
  > Originally described as a pathogen of oryx antelopes, M. orygis is the predominant cause of zoonotic TB in patients who emigrated from South Asian countries
  > Goig GA et al. 2025, PMID 40133503
- `p02e003` (*) Mycobacterium caprae | gây ra | Bệnh lao lây từ động vật sang người. M. caprae là một nguyên nhân thường gặp khác gây bệnh lao lây từ động vật và phổ biến ở Trung Âu và Nam Âu.
  > Another common cause of zoonotic TB is Mycobacterium caprae (La2), which is prevalent in Central and Southern Europe
  > Goig GA et al. 2025, PMID 40133503
- `p02e004` (*) Mycobacterium africanum | thuộc về | Phức hợp Mycobacterium tuberculosis. Các dạng thích nghi với người của phức hợp gồm M. tuberculosis theo nghĩa hẹp (sensu stricto) và M. africanum.
  > The human-adapted forms of MTBC include Mycobacterium tuberculosis sensu stricto and M. africanum.
  > Brites D, Gagneux S 2015, PMID 25703549
- `p02e005` (*) Mycobacterium bovis | thuộc về | Phức hợp Mycobacterium tuberculosis. Phức hợp M. tuberculosis gồm M. bovis, M. caprae và M. tuberculosis, là các loài có quan hệ di truyền gây bệnh lao ở người và động vật.
  > The Mycobacterium tuberculosis complex (MTBC), which includes Mycobacterium bovis, M. caprae, and M. tuberculosis (Mtb), are genetically related species that cause tuberculosis (TB) in humans and animals.
  > Shah T et al. 2026, PMID 43143552
- `p02e006` (*) Vùng khác biệt (region of difference) | xác định | Mycobacterium bovis. Mất ADN liên tiếp, gồm vùng khác biệt 9 và các đoạn mất sau đó, đánh dấu một nhánh tiến hóa đại diện bởi M. africanum, M. microti và M. bovis.
  > successive loss of DNA, reflected by region of difference 9 and other subsequent deletions, was identified for an evolutionary lineage represented by M. africanum, M. microti, and M. bovis
  > Brosch R et al. 2002, PMID 11891304
- `p02e007` (*) Dòng 5 và 6 (Tây Phi) | thuộc về | Mycobacterium africanum. Dòng 5 và 6, theo truyền thống gọi là M. africanum, chủ yếu gặp ở Tây Phi.
  > L5 and L6, traditionally known as Mycobacterium africanum, mainly occur in West Africa
  > Goig GA et al. 2025, PMID 40133503
- `p02e008` (*) Dòng 4 (Âu Mỹ) | liên quan với | Lao phổi. Ở người trưởng thành Việt Nam, bệnh do dòng Euro-American có khả năng là lao phổi cao hơn đáng kể so với lao màng não.
  > disease caused by the Euro-American lineage was significantly more likely to be pulmonary than meningeal, which suggests that this lineage may be less capable of extra-pulmonary dissemination in the study population.
  > Caws M et al. 2008, PMID 18369480
- `p02e009` (*) TLR2 (thụ thể giống Toll 2) | liên quan với | Dòng 2 (Đông Á, Beijing). Một đa hình ở gen TLR2 có liên quan với bệnh do dòng Đông Á (Beijing).
  > We found that a polymorphism in the TLR2 gene was associated with disease caused by the East Asian or Beijing lineage.
  > Caws M et al. 2008, PMID 18369480
- `p02e011` (*) Dòng 2 (Đông Á, Beijing) | thúc đẩy | Kháng thuốc mắc phải. Trong thử nghiệm in vitro, các chủng dòng 2 mắc kháng thuốc nhanh hơn các chủng dòng 4, được quy cho tốc độ đột biến cao hơn.
  > M. tuberculosis strains from Lineage 2 (East Asian lineage and Beijing sublineage) acquire drug resistances in vitro more rapidly than M. tuberculosis strains from Lineage 4 (Euro-American lineage) and that this higher rate can be attributed to a higher mutation rate.
  > Ford CB et al. 2013, PMID 23749189
- `p02e012` (*) Dòng 2 (Đông Á, Beijing) | làm tăng nguy cơ | Lao đa kháng thuốc. Mô hình toán học dự đoán người bệnh nhiễm chủng dòng 2 nhạy thuốc có xác suất mang vi khuẩn đa kháng thuốc lúc chẩn đoán cao hơn đáng kể.
  > the observed differences in mutation rate predict a substantially higher probability that patients infected with a drug susceptible Lineage 2 strain will harbor multidrug resistant bacteria at the time of diagnosis.
  > Ford CB et al. 2013, PMID 23749189
- `p02e013` (*) Dòng 2 (Đông Á, Beijing) | không cho thấy tác động lên | Tốc độ đột biến. Trong thử nghiệm in vitro, tốc độ đột biến mỗi lần phân bào của chủng Beijing (1,1 x 10^-8) tương tự chủng không phải Beijing (1,3 x 10^-8).
  > The corresponding average mutation rates for the non-Beijing and Beijing strains were 1.3 x 10(-8) and 1.1x 10(-8) mutations per cell division, respectively. The results suggest that the association of the Beijing genotype with MDR-TB is not due to an altered ability to develop resistance.
  > Werngren J, Hoffner SE 2003, PMID 12682139
- `p02e014` (*) Dòng 2 (Đông Á, Beijing) | liên quan với | Cụm lây truyền theo hệ gen. Trong một phân tích gộp, chủng Beijing dễ nằm trong cụm lây truyền hơn chủng không phải Beijing (tỷ số chênh 1,81; khoảng tin cậy 95% 1,28–2,57), với tính không đồng nhất đáng kể.
  > Beijing strains showed a higher likelihood of transmission-related clustering than non-Beijing strains (OR, 1.81; 95% CI, 1.28–2.57), although substantial heterogeneity was observed among studies
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p02e015` (*) Dòng 2 (Đông Á, Beijing) | liên quan với | Lây truyền gần đây. Tại Việt Nam, dòng 2 Beijing du nhập gần đây hơn được lây truyền thường xuyên hơn dòng 1 lưu hành tại chỗ.
  > despite the endemic nature of L1 (Indo-Oceanic lineage) in Vietnam, the more recently introduced “modern” L2 Beijing lineage was more frequently transmitted, displacing transmission of the endemic L1 strain
  > Sweeney MI et al. 2025, PMID 40019877
- `p02e016` (*) Dòng 3 (Trung Á) | chưa dự báo được | Lao đa kháng thuốc. Trong một nghiên cứu tại phòng xét nghiệm ở Pakistan, chủng Trung Á (dòng 3) không liên quan có ý nghĩa với lao đa kháng thuốc, khác với chủng Beijing.
  > CAS strains were not significantly associated with MDR-TB (p = 0.36), whereas an association was observed for Beijing strains (p = 0.01)
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p02e017` (*) Vùng mất đoạn TbD1 | xác định | Dòng 2 (Đông Á, Beijing). Mất vùng TbD1 đánh dấu các dòng hiện đại 2, 3 và 4, phân biệt chúng với các dòng tổ tiên.
  > a split between lineages that have historically been characterized as “ancestral” and those referred to as “modern” are marked by a region called TB deletion 1 (TbD1) that has been lost in the more geographically widespread lineages 2, 3, and 4
  > Sweeney MI et al. 2025, PMID 40019877
- `p02e018` (*) Dòng 1 (Ấn Độ Dương) | có chứa | Vùng mất đoạn TbD1. Một nghiên cứu thực nghiệm gần đây gắn độc lực thấp của dòng 1 với sự hiện diện của vùng TbD1, vùng đã bị mất ở các dòng 2, 3 và 4.
  > This recent study linked the reduced virulence of L1 to the presence of a genomic region known as TbD1, which is deleted in L2, L3 and L4
  > Goig GA et al. 2025, PMID 40133503
- `p02e019` (*) Dòng 1 (Ấn Độ Dương) | liên quan với | Lao ngoài phổi, lao lan tỏa. Dòng 1 có liên quan với lao ngoài phổi, điều này có thể giải thích khả năng lây truyền thấp hơn so với các dòng hiện đại.
  > The association between L1 and extrapulmonary TB could explain the reduced transmission potential of L1 compared with modern lineages
  > Goig GA et al. 2025, PMID 40133503
- `p02e020` (*) Dòng 1 (Ấn Độ Dương) | liên quan với | Lây truyền qua không khí. Một phân tích động học phát sinh loài cho thấy dòng 1 có tốc độ lây truyền trên đơn vị thời gian thấp hơn nhưng thời gian lây nhiễm dài hơn.
  > L1 was associated with a reduced transmission rate per unit of time, but also with a longer period during which the patient remained infectious
  > Goig GA et al. 2025, PMID 40133503
- `p02e021` (*) Isoniazid | ức chế | Acid mycolic. Isoniazid là tiền thuốc được chuyển hóa trong tế bào, tạo phức hợp cộng isonicotinoyl-NAD ức chế tổng hợp acid mycolic.
  > Isoniazid (INH) is a prodrug that is intracellularly converted to isonicotinoyl, forming an isonicotinoyl-NAD^+ adduct, which inhibits MA synthesis.
  > Radhakrishnan SK, Sundaramurthy V 2026, PMID 41627032
- `p02e022` (*) Ethambutol | ức chế | Arabinogalactan. Ethambutol ức chế trùng hợp arabinan của thành tế bào do làm bất hoạt các enzym arabinosyltransferase Emb.
  > Ethambutol inhibits the polymerization of cell wall arabinan by inactivation of the mycobacterial arabinosyl transferases Emb
  > Meyer FM, Bramkamp M 2024, PMID 38653035
- `p02e023` (*) Acid mycolic | thuộc về | Vỏ tế bào vi khuẩn lao. Khung peptidoglycan–arabinogalactan neo giữ các acid mycolic chuỗi dài tạo nên lá trong của màng ngoài (mycomembrane).
  > Outside the plasma membrane lies a peptidoglycan–arabinogalactan matrix that anchors long-chain mycolic acids (MAs) forming the inner leaflet of the outer membrane, or mycomembrane.
  > Sakarin I et al. 2026, PMID 42552248
- `p02e024` (*) Vỏ tế bào vi khuẩn lao | cần thiết cho | Soi đờm trực tiếp. Cấu trúc phức tạp của thành tế bào quyết định tính chất bắt màu đặc biệt của mycobacteria, giúp chẩn đoán trên bệnh phẩm nhiễm khuẩn.
  > The complex chemical structure and organization of the cell wall account for the unique staining properties of mycobacteria, facilitating the diagnosis of infected specimens
  > Radhakrishnan SK, Sundaramurthy V 2026, PMID 41627032
- `p02e025` (*) Lipoarabinomannan có đầu mannose (ManLAM) | ức chế | Quá trình trưởng thành của phagosome. Trong tế bào, các lipoglycan như lipoarabinomannan gắn đầu mannose ngăn sự hợp nhất phagosome với lysosome.
  > Intracellularly, lipoglycans like mannose-capped lipoarabinomannan block phagolysosome fusion
  > Radhakrishnan SK, Sundaramurthy V 2026, PMID 41627032
- `p02e027` (*) Glycolipid phenol (phenolic glycolipid) | thúc đẩy | Ho (tần suất và cường độ). Glycolipid phenolic và sulfolipid kích thích đường dẫn truyền thần kinh gây ho, tạo thuận lợi cho lây lan qua khí dung.
  > Specifically, phenolic glycolipids and SLs stimulate neuronal pathways, triggering cough, thereby facilitating aerosol spread.
  > Radhakrishnan SK, Sundaramurthy V 2026, PMID 41627032
- `p02e028` (*) Vỏ tế bào vi khuẩn lao | liên quan với | Lao đa kháng thuốc. Vỏ tế bào giàu lipid là hàng rào đối với kháng sinh, và thay đổi thành phần, cấu trúc lipid góp phần gây kháng thuốc ở chủng đa kháng.
  > the lipid-rich envelope acts as a formidable barrier to antibiotics, with resistance partly driven by the altered lipid composition and architecture in multidrug-resistant strains.
  > Radhakrishnan SK, Sundaramurthy V 2026, PMID 41627032
- `p02e029` (*) Thiếu oxy trong tổn thương | thúc đẩy | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Thiếu oxy và thiếu dinh dưỡng đưa M. tuberculosis vào trạng thái sinh trưởng chậm, dung nạp kháng sinh, kèm ức chế các hệ tổng hợp acid béo.
  > Both hypoxia and nutrient starvation drive M. tuberculosis into slow-growing, antibiotic-tolerant states, and these physiological transitions are accompanied by repression of the core fatty acid synthase systems FAS-I and FAS-II
  > Sakarin I et al. 2026, PMID 42552248
- `p02e030` (*) U hạt lao | thúc đẩy | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Trong u hạt, M. tuberculosis chuyển sang trạng thái không nhân lên, giảm chuyển hóa và dung nạp thuốc, gọi là tồn tại dai dẳng không nhân lên.
  > features of the granuloma, the structured aggregate of immune cells wherein Mycobacterium tuberculosis adopts a nonreplicating, metabolically downshifted, drug-tolerant state termed dormancy or nonreplicating persistence
  > Sakarin I et al. 2026, PMID 42552248
- `p02e031` (*) Chủng và hệ gen tham chiếu H37Rv | thuộc về | Dòng 4 (Âu Mỹ). Hệ gen tham chiếu H37Rv có nguồn gốc từ dòng 4 và, do được giải trình tự bằng công nghệ cũ, có thể chưa đầy đủ.
  > The long-standing H37Rv reference, derived from Lineage 4 and sequenced using earlier technology, is probably lacking in completeness
  > Chen H et al. 2026, PMID 42224013
- `p02e032` (*) Chủng và hệ gen tham chiếu H37Rv | hạn chế | Giải trình tự toàn bộ hệ gen. Trong nghiên cứu này, việc phụ thuộc vào hệ gen tham chiếu H37Rv gây sai lệch hệ thống trong phân tích hệ gen và ước tính quá mức số sự kiện lây truyền.
  > Our findings highlight that reliance on the outdated H37Rv reference introduces systematic biases in genomic analyses and overestimates transmission events.
  > Chen H et al. 2026, PMID 42224013
- `p02e033` (*) Họ gen PE/PPE | hạn chế | Hệ gen toàn thể (pangenome). Các vùng lặp lại như họ gen PE/PPE và IS6110 gây khó cho thuật toán phân cụm khi tái dựng hệ gen toàn loài (pangenome).
  > the insertion sequence 6110 (IS6110), and the PE/PPE gene family. Clustering algorithms struggle to accurately identify homologous sequences in these repetitive regions during pangenome reconstruction.
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p02e034` (*) Hệ gen toàn thể (pangenome) | cải thiện | Dự đoán kháng thuốc bằng học máy. Bổ sung trình tự thu được từ hệ gen tham chiếu đa dòng giúp học máy dự đoán kháng thuốc tốt hơn trên tám thuốc chống lao chính.
  > The integration of these additional genetic sequences with machine learning algorithms demonstrated enhanced predictive performance across eight major anti-tuberculosis drugs, highlighting how pangenomic approaches can overcome the inherent bias
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p02e035` (*) Độ sâu và độ bao phủ giải trình tự | ảnh hưởng đến | Hệ gen toàn thể (pangenome). Trong nghiên cứu pangenome, độ sâu giải trình tự không đủ có thể bỏ sót gen ít bản đọc hoặc báo sai là vắng gen.
  > Coverage depth effects are particularly pronounced in pangenome studies, where insufficient sequencing depth can systematically underrepresent low-abundance genes or create false absence calls
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p02e036` (*) Lắp ráp hệ gen | ảnh hưởng đến | Hệ gen toàn thể (pangenome). Chỉ dùng hệ gen hoàn chỉnh có thể đánh giá thấp độ đa dạng pangenome, còn thêm bản lắp ráp nháp làm tăng giả do lỗi kỹ thuật.
  > Analysis limited to complete high-quality genomes may underestimate pangenome diversity by excluding rare or lineage-specific genes lost during assembly curation. In contrast, inclusion of draft assemblies introduces systematic inflation through technical artifacts.
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p02e037` (*) Dòng 1 (Ấn Độ Dương) | liên quan với | whiB7 (gen điều hòa kháng kháng sinh). Yếu tố kháng kháng sinh whiB7 dường như bị bất hoạt ở toàn bộ một phân dòng của dòng 1 phổ biến tại Đông Nam Á.
  > identified an antibiotic resistance factor, whiB7, that appears to be inactivated in an entire L1 sub-lineage prevalent in southeast Asia
  > Sweeney MI et al. 2025, PMID 40019877
- `p02e038` (*) Giải trình tự đột biến chèn transposon (Tn-seq) | đo lường | Tính thiết yếu của gen. Giải trình tự đột biến chèn transposon trên 9 chủng thuộc nhiều dòng cho thấy nhu cầu gen để mọc in vitro khác nhau, tương ứng khác biệt nhạy thuốc.
  > Transposon mutagenesis-based screening and sequencing on a collection of 9 strains representing diverse lineages have identified differential genetic requirements for in vitro growth, which correspond to differences in drug sensitivity
  > Sweeney MI et al. 2025, PMID 40019877
- `p02e039` (*) Hệ thống tiết ESX-5 | tiết ra | Họ gen PE/PPE. Việc tiết các protein PE_PGRS và PPE-MPTR cần hệ thống tiết ESX-5 còn chức năng.
  > secretion of T7S substrates belonging to the mycobacteria-specific Pro-Glu (PE) and Pro-Pro-Glu (PPE) proteins of the PGRS (polymorphic GC-rich sequences) and MPTR (major polymorphic tandem repeat) subfamilies required both a functional ESX-5 system
  > Ates LS et al. 2018, PMID 29912964
- `p02e040` (*) Locus ppe38/71 | cần thiết cho | Họ gen PE/PPE. Việc tiết các protein PE_PGRS và PPE-MPTR cần protein PPE38/71 còn chức năng.
  > proteins of the PGRS (polymorphic GC-rich sequences) and MPTR (major polymorphic tandem repeat) subfamilies required both a functional ESX-5 system and a functional PPE38/71 protein for secretion.
  > Ates LS et al. 2018, PMID 29912964
- `p02e041` (*) Vùng khác biệt (region of difference) | cần thiết cho | Họ gen PE/PPE. Các chủng BCG thiếu vùng khác biệt RD5 nên không xuất được nhiều protein PE_PGRS/PPE-MPTR.
  > we found that BCG strains were unable to export the plethora of PE_PGRS/PPE-MPTR proteins due to the absence of the region of difference RD5
  > Ates LS et al. 2018, PMID 29912964
- `p02e042` (*) Chuyển đổi gen (gene conversion) | gây ra | Họ gen PE/PPE. Trong hệ gen hoàn chỉnh của các chủng lâm sàng, chuyển đổi gen là động lực chính tạo đa dạng nucleotide tại các điểm nóng thuộc họ gen pe/ppe.
  > Most genetic diversity hotspots map to the pe/ppe gene family, a largely uncharacterized group in mycobacteria, with gene conversion emerging as the main driver of nucleotide diversity in these regions.
  > García-Marín AM et al. 2026, PMID 42251028
- `p02e043` (*) Lắp ráp hệ gen | cải thiện | Cụm lây truyền theo hệ gen. Bổ sung SNP ở các vùng từng bị bỏ qua, chèn–mất đoạn và biến thể cấu trúc từ hệ gen hoàn chỉnh giúp phân định mạng lưới lây truyền với độ phân giải cao hơn.
  > At the epidemiological scale, incorporating SNPs from overlooked regions, indels, and structural variants provides higher resolution for defining genetic transmission boundaries and networks.
  > García-Marín AM et al. 2026, PMID 42251028
- `p02e044` (*) Chuyển đổi gen (gene conversion) | ảnh hưởng đến | Gen ppe18 (mã hóa kháng nguyên PPE18). Chuyển đổi gen xảy ra rộng rãi ở ppe18, gen mã hóa một tiểu đơn vị kháng nguyên của vaccine M72/AS01E.
  > we found extensive gene conversion in ppe18, a subunit of the M72/AS01E vaccine antigen, which showed 49% protection in a phase IIb trial.
  > García-Marín AM et al. 2026, PMID 42251028
- `p02e045` (*) Gen ppe18 (mã hóa kháng nguyên PPE18) | thuộc về | Vaccine M72/AS01E. Gen ppe18 mã hóa một tiểu đơn vị kháng nguyên của vaccine M72/AS01E, vaccine đạt hiệu lực bảo vệ 49% trong thử nghiệm pha IIb.
  > we found extensive gene conversion in ppe18, a subunit of the M72/AS01E vaccine antigen, which showed 49% protection in a phase IIb trial.
  > García-Marín AM et al. 2026, PMID 42251028
- `p02e046` (*) Họ gen PE/PPE | thuộc về | Mycobacterium tuberculosis (vi khuẩn lao). Họ protein PE/PPE, chỉ có ở mycobacteria, chiếm khoảng 10% hệ gen M. tuberculosis.
  > The PE/PPE protein family, unique to mycobacteria, constitutes ~10% of the Mtb genome and plays critical roles in bacterial physiology, immune evasion, and host-pathogen interactions.
  > Zhang Z et al. 2025, PMID 40599786
- `p02e047` (*) Định típ IS6110-RFLP | sử dụng | Trình tự chèn IS6110. Kỹ thuật định típ RFLP chuẩn hóa khai thác sự khác nhau về số bản sao và vị trí của IS6110 trong hệ gen để tạo mẫu hình đặc trưng cho từng chủng.
  > We propose a standardized technique which exploits variability in both the number and genomic position of IS6110 to generate strain-specific patterns.
  > van Embden JD et al. 1993, PMID 8381814
- `p02e048` (*) Trình tự chèn IS6110 | thuộc về | Phức hợp Mycobacterium tuberculosis. Các thành viên phức hợp M. tuberculosis mang IS6110, yếu tố chuyển vị được dùng rộng rãi làm dấu ấn trong nghiên cứu dịch tễ.
  > Members of the Mycobacterium tuberculosis complex contain the transposable element IS6110 which, due to its high numerical and positional polymorphism, has become a widely used marker in epidemiological studies.
  > McEvoy CR et al. 2007, PMID 17627889
- `p02e049` (*) Trình tự chèn IS6110 | ảnh hưởng đến | phoP (hệ điều hòa PhoPR). Ở một chủng M. bovis đa kháng thuốc, bản sao IS6110 nằm cách 75 cặp base phía thượng nguồn gen phoP làm tăng phiên mã gen điều hòa liên quan độc lực này.
  > A well-characterized example is the multidrug-resistant M. bovis B strain, in which an IS6110 copy located 75 bp upstream of the phoP gene increased transcription of this virulence-associated regulator
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p02e050` (*) Dòng 2 (Đông Á, Beijing) | liên quan với | Trình tự chèn IS6110. Phân tích 902 hệ gen dòng 2 xác định 17972 đoạn chèn IS6110 tại 827 vị trí độc lập, gồm cả vị trí bảo tồn và vị trí đặc trưng cho phân dòng.
  > At a finer scale, analysis of 902 L2 genomes identified 17,972 IS6110 insertions at 827 independent positions, including conserved and sublineage-specific integration sites
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p02e051` (*) Giải trình tự toàn bộ hệ gen | tốt hơn | Định típ MIRU-VNTR. Giải trình tự toàn bộ hệ gen vượt trội so với spoligotyping, MIRU-VNTR và các phương pháp khác trong xác định quan hệ di truyền giữa các chủng M. tuberculosis.
  > WGS surpasses spoligotyping, MIRU-VNTR, and other methods in determining genetic relatedness among M. tuberculosis strains
  > Couvin D et al. 2025, PMID 40287399
- `p02e052` (*) Giải trình tự toàn bộ hệ gen | tốt hơn | Spoligotyping. Giải trình tự toàn bộ hệ gen vượt trội so với spoligotyping trong xác định quan hệ di truyền giữa các chủng M. tuberculosis.
  > WGS surpasses spoligotyping, MIRU-VNTR, and other methods in determining genetic relatedness among M. tuberculosis strains
  > Couvin D et al. 2025, PMID 40287399
- `p02e053` (*) Giải trình tự toàn bộ hệ gen | phát hiện | Ổ dịch lao. Giải trình tự toàn bộ hệ gen xác định SNP và các biến dị khác, hỗ trợ dựng cây phát sinh chủng loại và điều tra chi tiết các vụ dịch.
  > WGS enables the identification of single nucleotide polymorphisms and other genetic variations, facilitating robust phylogenetic reconstructions, and detailed outbreak investigations.
  > Couvin D et al. 2025, PMID 40287399
- `p02e054` (*) Định típ MIRU-VNTR | đo lường | Cụm lây truyền theo hệ gen. Trong một nghiên cứu dựa trên quần thể, bộ 15 locus MIRU-VNTR có giá trị dự báo lây truyền M. tuberculosis tương đương định típ IS6110-RFLP.
  > A discriminatory subset of 15 loci with the highest evolutionary rates was then defined that concentrated 96% of the total resolution obtained with the full 24-locus set. Its predictive value for evaluating M. tuberculosis transmission was found to be equal to that of IS6110 restriction fragment length polymorphism typing
  > Supply P et al. 2006, PMID 17005759
- `p02e055` (*) Trình tự chèn IS6110 | gây ra | Biến thể cấu trúc. Đoạn chèn IS6110 có thể làm gián đoạn vùng mã hóa, thay đổi biểu hiện gen lân cận và tham gia tái sắp xếp hệ gen.
  > IS6110 insertions can disrupt coding regions, alter expression of adjacent genes, and participate in genomic rearrangements.
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p02e056` (*) Hệ thống nhập cholesterol mce4 | cần thiết cho | Sử dụng cholesterol và lipid. mce4 mã hóa hệ thống nhập cholesterol, giúp M. tuberculosis lấy carbon và năng lượng từ cholesterol của màng tế bào vật chủ.
  > We now show that mce4 encodes a cholesterol import system that enables M. tuberculosis to derive both carbon and energy from this ubiquitous component of host membranes.
  > Pandey AK, Sassetti CM 2008, PMID 18334639
- `p02e057` (*) Sử dụng cholesterol và lipid | cần thiết cho | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Nhập cholesterol không cần để thiết lập nhiễm khuẩn ở chuột nhưng thiết yếu cho sự tồn tại dai dẳng trong phổi động vật nhiễm mạn tính.
  > Cholesterol import is not required for establishing infection in mice or for growth in resting macrophages. However, this function is essential for persistence in the lungs of chronically infected animals
  > Pandey AK, Sassetti CM 2008, PMID 18334639
- `p02e058` (*) Isocitrate lyase Icl1/Icl2 | cần thiết cho | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Xóa đồng thời icl1 và icl2 làm mất khả năng phát triển trên nguồn carbon lipid và khiến nhiễm khuẩn trong phổi chuột bị loại trừ nhanh chóng.
  > double deletion of icl1 and icl2 abrogates the ability to grow on lipids as carbon sources and leads to rapid eradication of infection in mouse lungs
  > Silva M et al. 2025, PMID 41348814
- `p02e059` (*) Cytochrome bd oxidase | thúc đẩy | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Cytochrome bd oxidase góp phần giúp M. tuberculosis sống sót trong đại thực bào được interferon gamma hoạt hóa.
  > Surprisingly, cytochrome bd oxidase was shown to contribute for survival in IFN-γ-activated macrophages
  > Silva M et al. 2025, PMID 41348814
- `p02e060` (*) Interferon gamma | hoạt hóa | Regulon dosR. Trong phagosome của đại thực bào, đáp ứng do interferon gamma và nitric oxide gây ra chuyển M. tuberculosis sang hô hấp kỵ khí và cảm ứng regulon ngủ đông.
  > Genes expressed differentially as a consequence of intraphagosomal residence included an interferon γ– and NO-induced response that intensifies an iron-scavenging program, converts the microbe from aerobic to anaerobic respiration, and induces a dormancy regulon.
  > Schnappinger D et al. 2003, PMID 12953091
- `p02e061` (*) Các gốc oxy hoạt động | thúc đẩy | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Stress oxy hóa khử mà M. tuberculosis phải đối mặt có thể cảm ứng tình trạng dung nạp thuốc.
  > Finally, the redox stresses faced by Mtb inadvertently induce drug tolerance and a DD state, underscoring the connection between redox systems, bacterial physiology, and antibiotic therapy.
  > Yadav V et al. 2026, PMID không có
- `p02e062` (*) U hạt lao | thúc đẩy | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Tính không đồng nhất do chuyển hóa oxy hóa khử trong đại thực bào nhiễm khuẩn và u hạt thúc đẩy vi khuẩn tồn tại dai dẳng, dung nạp thuốc và tổn thương mô.
  > We highlight how these processes generate physiological, metabolic, and spatial heterogeneity within infected macrophages and granulomas, promoting bacterial persistence, drug tolerance, and tissue pathology.
  > Yadav V et al. 2026, PMID không có
- `p02e063` (*) Isocitrate lyase Icl1/Icl2 | cần thiết cho | Sử dụng cholesterol và lipid. Trong hai isocitrate lyase dư thừa chức năng, Icl1 quan trọng hơn đối với dị hóa các nguồn carbon sinh propionate như cholesterol.
  > This shows the characteristic functional asymmetry among redundant enzymes, with Icl1 being more relevant for the catabolism of propionate-generating carbon sources like cholesterol and odd-chain fatty acids.
  > Silva M et al. 2025, PMID 41348814
- `p02e064` (*) Mycobacterium tuberculosis (vi khuẩn lao) | sử dụng | Sử dụng cholesterol và lipid. Trong quá trình nhiễm, M. tuberculosis ưu tiên sử dụng lipid, gồm cholesterol và acid béo, làm nguồn carbon.
  > During infection, M. tuberculosis utilizes lipids, namely cholesterol and FA, as preferred carbon sources
  > Silva M et al. 2025, PMID 41348814
- `p02e065` (*) Nitric oxide | hoạt hóa | Regulon dosR. Oxy và nitric oxide nồng độ thấp điều hòa cạnh tranh một regulon 48 gen, chuẩn bị cho trực khuẩn sống sót qua giai đoạn ngủ đông kéo dài trong ống nghiệm.
  > we show that O2 and low, nontoxic concentrations of NO competitively modulate the expression of a 48-gene regulon, which is expressed in vivo and prepares bacilli for survival during long periods of in vitro dormancy.
  > Voskuil MI et al. 2003, PMID 12953092
- `p02e066` (*) Thiếu oxy trong tổn thương | hoạt hóa | Regulon dosR. Regulon DosR được cảm ứng bởi thiếu oxy, nitric oxide và các stress liên quan, giúp vi khuẩn thích nghi với trạng thái không nhân lên.
  > The DosR regulon is induced by hypoxia, nitric oxide, and related stresses and supports adaptation to non-replicating conditions
  > Zhang L et al. 2026, PMID 43090087
- `p02e067` (*) Màng sinh học mycobacteria | thúc đẩy | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Trực khuẩn nằm trong màng sinh học trên tế bào phế quản người sống sót ở nồng độ isoniazid và rifampicin gây chết quần thể trôi nổi.
  > bacilli embedded within these biofilms survive concentrations of isoniazid and rifampicin that are lethal to planktonic populations
  > Garcia LS et al. 2026, PMID 41806111
- `p02e068` (*) Màng sinh học mycobacteria | liên quan với | Điều trị thất bại. Bằng chứng ủng hộ sự hiện diện của quần xã dạng màng sinh học trong tổn thương lao và liên hệ kiểu phát triển này với bệnh mạn tính, thất bại điều trị và tái phát.
  > Increasing experimental and clinical evidence supports the presence of biofilm‐like mycobacterial communities in TB lesions, linking this growth mode to disease chronicity, treatment failure, and relapse.
  > Garcia LS et al. 2026, PMID 41806111
- `p02e069` (*) Interferon gamma | thúc đẩy | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Phổi chuột nhiễm mạn tính chứa một quần thể vi khuẩn không sinh trưởng nhưng còn hoạt động chuyển hóa, quần thể này không có ở chuột thiếu interferon gamma.
  > the lungs of chronically infected mice harbor a subpopulation of nongrowing but metabolically active bacteria, which are absent in mice lacking interferon-g, a cytokine essential for antituberculosis immunity.
  > Manina G et al. 2015, PMID 25543231
- `p02e070` (*) Trạng thái tồn lưu không nhân lên (non-replicating persistence) | liên quan với | Tái phát. Vi khuẩn không sinh trưởng nhưng còn hoạt động chuyển hóa nổi trội ở chuột điều trị isoniazid, gợi ý vai trò trong tái phát sau hóa trị liệu.
  > These cryptic bacterial forms are prominent in mice treated with the antituberculosis drug isoniazid, suggesting a role in postchemotherapeutic relapses.
  > Manina G et al. 2015, PMID 25543231
- `p02e071` (*) Nuôi cấy vi khuẩn lao | bỏ sót | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Quần thể trực khuẩn phụ thuộc Rpf trong đờm không được phát hiện bằng nuôi cấy thường quy và tăng tỷ lệ tương đối trong quá trình hóa trị liệu.
  > The Rpf-dependent population is invisible to conventional culture and is progressively enhanced in relative terms during chemotherapy
  > Mukamolova GV et al. 2010, PMID 19875686
- `p02e072` (*) Yếu tố thúc đẩy hồi sinh (resuscitation-promoting factors) | thúc đẩy | Mycobacterium tuberculosis (vi khuẩn lao). Yếu tố thúc đẩy hồi sinh (resuscitation-promoting factors) là các protein do M. tuberculosis tiết ra, kích thích mycobacteria phát triển.
  > Resuscitation-promoting factors (Rpfs) are a family of secreted proteins produced by Mycobacterium tuberculosis (Mtb) that stimulate mycobacterial growth.
  > Mukamolova GV et al. 2010, PMID 19875686
- `p02e073` (*) Bơm đẩy thuốc ra ngoài tế bào | thúc đẩy | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Bơm đẩy thuốc của vi khuẩn, sẵn có hoặc thu được do đột biến, có thể tống thuốc ra ngoài, làm vi khuẩn dung nạp hoặc kháng thuốc chống lao.
  > Bacterial efflux pumps, either innately present or acquired through specific mutations, can selectively export drugs, making them tolerant or resistant to anti-TB drugs.
  > Datta D et al. 2024, PMID 38676952
- `p02e074` (*) Dung nạp thuốc và vi khuẩn dai dẳng (persister) | có thể tiến triển thành | Kháng thuốc mắc phải. Dung nạp thuốc, chủ yếu chịu ảnh hưởng của vi môi trường vật chủ, là thành phần quan trọng của thất bại điều trị và là tiền đề phát sinh kháng thuốc.
  > A key component of treatment failure is drug tolerance, primarily influenced by the host microenvironment and serves as the precursor for developing resistance
  > Datta D et al. 2024, PMID 38676952
- `p02e075` (*) Vaccine BCG | liên quan với | Vùng RD1. BCG thiếu esxA và esxB do mất vùng RD1, và việc mất vùng này sau đó được chứng minh là nguyên nhân chính làm giảm độc lực.
  > BCG lacks esxA and esxB due to the loss of RD1, which was later shown to be mainly responsible for its attenuation.
  > Malik AA et al. 2024, PMID 39378051
- `p02e076` (*) Vùng RD1 | thúc đẩy | U hạt lao. Ở chuột suy giảm miễn dịch, BCG và M. microti được đưa lại vùng RD1 phát triển mạnh hơn, gây lách to nhiều và tạo u hạt.
  > The BCG::RD1 and M. microti::RD1 knock-ins grew more vigorously than controls in immunodeficient mice, inducing extensive splenomegaly and granuloma formation.
  > Pym AS et al. 2002, PMID 12410828
- `p02e079` (*) ESAT-6 (gen esxA) | cần thiết cho | Tổn thương màng thể thực bào. Mất gen esxA làm M. tuberculosis hoàn toàn không thoát được vào bào tương, trong khi mất gen mmpl7 chỉ làm giảm khả năng này.
  > while the deletion of esxA results in a complete lack of M. tuberculosis escape into the cytosol (, , ), the deletion of mmpl7 leads to only an impaired escape
  > Quigley J et al. 2017, PMID 28270579
- `p02e082` (*) Hệ tiết ESX-1 | thúc đẩy | MMP9 (enzyme phân hủy chất nền). Ở M. marinum mất vùng RD1, khôi phục ESX-1 làm phục hồi độc lực, cho thấy vai trò tạo u hạt thông qua cảm ứng MMP9.
  > Restoration of ESX-1 in an M. marinum ΔRD1 strain rescues virulence, demonstrating its critical role in cytosolic sensing, macrophage death, and granuloma formation via induction of matrix metalloproteinase 9 (MMP9)
  > Shariq M et al. 2025, PMID 40679498
- `p02e085` (*) rpoB S450L | liên quan với | Lây truyền qua không khí. Tại Georgia, khả năng lây truyền cao của một số kiểu gen dòng 2 có liên quan với đột biến rpoB S450L, đột biến ít tốn chi phí thích nghi in vitro.
  > the high transmission fitness of these L2 genotypes was associated, on the one hand, with the S450L mutation in RpoB that causes high-level resistance to rifampicin and is known to be associated with a low fitness cost in vitro
  > Goig GA et al. 2025, PMID 40133503
- `p02e086` (*) Đột biến bù trừ | thúc đẩy | Lây truyền qua không khí. Ngày càng nhiều bằng chứng cho thấy đột biến bù trừ có thể làm tăng khả năng lây truyền của các chủng đa kháng thuốc.
  > There is growing evidence that compensatory mutations can enhance the transmission potential of MDR strains
  > Goig GA et al. 2025, PMID 40133503
- `p02e087` (*) Hệ tiết ESX-1 | liên quan với | Chọn lọc vi khuẩn đột biến kháng thuốc. Các gen mã hóa protein điều hòa và protein tác động của locus độc lực ESX-1 thường bị đột biến trong quá trình nhiễm ở người bệnh.
  > Genes encoding regulators (phoR, whiB6, and mycP1) and effectors (espK and eccE1) of the virulence ESX-1 locus were frequently mutated in host.
  > Zhang H et al. 2026, PMID 42047497
- `p02e088` (*) Tiến hóa theo dòng, không có chuyển gen ngang | xác định | Phức hợp Mycobacterium tuberculosis. Chỉ 1,1% vị trí đa hình là đồng biến đổi (homoplasy), ủng hộ quan điểm quần thể phức hợp M. tuberculosis chủ yếu đơn dòng, rất ít tái tổ hợp.
  > the fact that only 1.1% of the sites are homoplastic supports the view that the population structure of MTBC is largely clonal with little ongoing recombination occurring between strains
  > Comas I et al. 2013, PMID 23995134
- `p02e089` (*) Tốc độ đột biến | xác định | Đồng hồ phân tử. Dữ liệu cho thấy đồng hồ phân tử 0,3-0,5 đột biến mỗi hệ gen mỗi năm có thể áp dụng khi phân tích đa dạng di truyền của M. tuberculosis.
  > consistent with both our previous work and the work of others, these data indicate that a molecular clock of 0.3-0.5 mutations/genome/year may be applicable to analysis of M. tuberculosis genetic diversity
  > Ford CB et al. 2013, PMID 23749189
- `p02e090` (*) Kháng thuốc mắc phải | hạn chế | Ngưỡng khoảng cách SNP. Nhiều SNP xuất hiện chỉ trong vài tháng khi kháng thuốc tiến triển ở một người bệnh, nên dùng ngưỡng SNP đơn giản để loại trừ lây truyền có thể thường sai.
  > the large number of SNPs we detected between isolates sampled only a few months apart suggests that using a simple threshold of a maximal number of mutations between pairs of isolates to rule out direct transmission may often be inaccurate.
  > Eldholm V et al. 2014, PMID 25418686
- `p02e091` (*) Tiến hóa theo dòng, không có chuyển gen ngang | liên quan với | Chọn lọc vi khuẩn đột biến kháng thuốc. Do không có tái tổ hợp di truyền, các SNP nền trong dòng vô tính kháng thuốc thay đổi tần suất cùng với SNP kháng thuốc đang được chọn lọc.
  > These SNPs are located in the genetic background of expanding and contracting drug-resistant clones and their frequency changes over time closely mirror those of the resistance SNP due to the absence of genetic recombination in M. tuberculosis
  > Eldholm V et al. 2014, PMID 25418686
- `p02e092` (*) Lao kháng isoniazid | có thể tiến triển thành | Lao đa kháng thuốc. Các nghiên cứu tái dựng quá trình hình thành kháng thuốc cho thấy kháng isoniazid thường xuất hiện trước kháng rifampicin.
  > Studies reconstructing the resistance trajectories to different TB drugs found that resistance to isoniazid usually precedes rifampicin resistance
  > Goig GA et al. 2025, PMID 40133503
- `p02e093` (*) Kháng thuốc dị thể (heteroresistance) | có thể tiến triển thành | Kháng thuốc mắc phải. Kháng thuốc dị thể (heteroresistance) phổ biến ở các chủng lâm sàng và thường là giai đoạn sớm hoặc chuyển tiếp trong tiến hóa kháng thuốc.
  > heteroresistance (HR) is prevalent among clinical isolates and frequently represents an early or transitional stage in the evolution of drug resistance
  > Liu S et al. 2026, PMID 42558156
- `p02e094` (*) Kháng thuốc dị thể (heteroresistance) | làm tăng nguy cơ | Điều trị thất bại. Kháng thuốc dị thể (heteroresistance) không được phát hiện có thể dẫn đến thất bại điều trị, tái phát và chọn lọc thêm kháng thuốc.
  > Its failure to be detected during clinical diagnosis and treatment can lead to treatment failure, relapse, and the selection of further drug resistance.
  > Liu S et al. 2026, PMID 42558156
- `p02e095` (*) Kháng sinh đồ kiểu hình | phát hiện | Kháng thuốc dị thể (heteroresistance). Kháng sinh đồ kiểu hình có thể phát hiện kháng thuốc dị thể ở tần suất thấp tới 1%, tốt hơn giới hạn phát hiện trung bình của giải trình tự và Xpert.
  > Evidence suggests that pDST can detect HR at a frequency as low as 1%, a threshold significantly superior to the average limit of detection (LOD) offered by whole-genome sequencing (WGS) and Xpert assays
  > Liu S et al. 2026, PMID 42558156
- `p02e096` (*) Chọn lọc vi khuẩn đột biến kháng thuốc | gây ra | Kháng thuốc mắc phải. Ở một người bệnh, kháng phần lớn các thuốc xuất hiện độc lập ở nhiều dòng vô tính, nhưng cuối cùng chỉ một dòng chiếm ưu thế.
  > For most drugs, resistance arose through independent emergence of mutations in more than one clone, of which only one ultimately prevailed as the clone carrying it expanded
  > Eldholm V et al. 2014, PMID 25418686
- `p02e097` (*) Bơm đẩy thuốc ra ngoài tế bào | liên quan với | Kháng thuốc mắc phải. Ở các chủng phân lập liên tiếp từ một người bệnh, operon iniBAC liên quan bơm đẩy thuốc tăng biểu hiện theo thời gian.
  > RNA-sequencing of isolates grown in the absence of drug challenge revealed that the efflux-associated iniBAC operon was up-regulated over time
  > Eldholm V et al. 2014, PMID 25418686
- `p02e099` (*) gyrA (tiểu đơn vị A của DNA gyrase) | liên quan với | Kháng thuốc mắc phải. Trong 352 chủng tiếp xúc fluoroquinolone, 46 chủng (13,1%) mắc thêm đột biến kháng thuốc cố định ở gyrA hoặc gyrB, nhiều hơn so với thuốc khác.
  > Fluoroquinolone resistance was acquired more often than to other drugs: of the 352 strains treated with fluoroquinolones, 46 acquired a fixed DR mutation in gyrA or gyrB (13.1%, 95% CI 9.9%–17.0%
  > Zhang H et al. 2026, PMID 42047497
- `p02e100` (*) Nhiễm HIV | liên quan với | Chi phí thích nghi (fitness cost). Trong một nghiên cứu, biến thể rpoB kém thích nghi gặp ở người đồng nhiễm HIV nhiều hơn người không nhiễm HIV (72,3% so với 51,4%).
  > Low-fitness rpoB variants were significantly more frequent among HIV-coinfected patients than HIVnegative patients (72.3% vs. 51.4%)
  > Mukhtar M, Aspatwar A 2026, PMID 42892239
- `p02e101` (*) Đột biến bù trừ | cải thiện | Chi phí thích nghi (fitness cost). Đột biến bù trừ ở rpoA, rpoB và rpoC có thể phục hồi một phần khả năng thích nghi, qua đó có thể giúp chủng kháng thuốc tồn tại và lây truyền.
  > Acquisition of compensatory mutations in rpoA, rpoB, and rpoC may partially restore bacterial fitness, thereby potentially contributing to the persistence and transmission of resistant strains.
  > Mukhtar M, Aspatwar A 2026, PMID 42892239
- `p02e102` (*) Tương tác át chế giữa các gen (epistasis) | ảnh hưởng đến | Nồng độ ức chế tối thiểu (minimum inhibitory concentration). In vitro, nền di truyền của chủng ảnh hưởng đến nồng độ ức chế tối thiểu và tác động thích nghi của cùng một đột biến kháng ofloxacin.
  > the genetic background also influenced the minimum inhibitory concentration and the fitness effect conferred by a given OFX-R mutation.
  > Castro RAD et al. 2020, PMID 31532481
- `p02e103` (*) Điều trị bằng thuốc kháng TNF | làm tăng nguy cơ | Bệnh phổi do mycobacteria không lao. Các yếu tố vật chủ của bệnh phổi do mycobacteria không lao gồm thuốc điều hòa miễn dịch như thuốc ức chế TNF-alpha, nhất là ở người viêm khớp dạng thấp.
  > host factors important to the current epidemiology of NTM PD include thoracic skeletal abnormalities, rheumatoid arthritis, immunomodulatory drugs such as TNF-alpha inhibitors (particularly in the RA population), steroid use, and GERD.
  > Prevots DR, Marras TK 2015, PMID 25676516
- `p02e104` (*) Phức hợp Mycobacterium avium | gây ra | Bệnh phổi do mycobacteria không lao. Bệnh phổi do mycobacteria không lao đang tăng trên toàn cầu, thường gặp nhất do phức hợp Mycobacterium avium và Mycobacterium abscessus.
  > NTM pulmonary disease (NTM-PD) is increasing globally, with Mycobacterium avium complex (MAC) and Mycobacterium abscessus as the most common causative mycobacteria
  > Nguyen MH et al. 2024, PMID 39405483
- `p02e105` (*) Bệnh phổi do mycobacteria không lao | dễ nhầm với | Bệnh lao. Khó phân biệt bệnh do mycobacteria không lao với bệnh lao nếu chỉ dựa vào bệnh sử, phản ứng tuberculin và hình ảnh học.
  > a disease caused by NTM poses a diagnostic challenge for respiratory physicians, pediatricians, and other clinicians because it cannot readily be distinguished from tuberculosis based on clinical history, tuberculin skin test results, radiological patterns
  > Maleki MR, Moaddab SR 2025, PMID 41020072
- `p02e106` (*) Bệnh phổi do mycobacteria không lao | dễ nhầm với | Lao đa kháng thuốc. Một tỷ lệ đáng kể người bệnh ở châu Phi bị nghi lao đa kháng thuốc có thể thực ra mắc bệnh phổi do mycobacteria không lao.
  > These findings suggest that a substantial proportion of patients in Africa with suspected MDR TB may actually have NTM PD.
  > Prevots DR, Marras TK 2015, PMID 25676516
- `p02e107` (*) Xét nghiệm lai (line probe assay) | phát hiện | Mycobacteria không lao (nontuberculous mycobacteria). Kỹ thuật phân tử gồm lai đầu dò và giải trình tự gen giúp định danh mycobacteria không lao; giải trình tự gen bảo tồn là phương pháp tham chiếu định loài.
  > Molecular techniques, including line probe assays and gene sequencing, enable the identification of NTM. Sequencing of conserved genes is the reference method for identifying NTM species.
  > Maleki MR, Moaddab SR 2025, PMID 41020072
- `p02e108` (*) MALDI-TOF | phát hiện | Mycobacteria không lao (nontuberculous mycobacteria). Khối phổ MALDI-TOF sẵn có ở nhiều phòng xét nghiệm và có thể định danh hàng chục loài mycobacteria.
  > Matrix-assisted laser desorption/ionization–time of flight mass spectrometry is an accessible platform for many laboratories and can identify dozens of mycobacterial species.
  > Nguyen MH et al. 2024, PMID 39405483
- `p02e109` (*) Chụp cắt lớp vi tính | tốt hơn | X-quang ngực. Trong bệnh phổi do mycobacteria không lao, CT ngực được ưu tiên hơn X-quang ngực nhờ độ nhạy khi đánh giá bệnh kèm, tiến triển và đáp ứng điều trị.
  > Chest CTs are preferred over chest radiographs for their sensitivity to assess pulmonary comorbidities, disease progression, treatment response, and surgical candidacy
  > Nguyen MH et al. 2024, PMID 39405483
- `p02e110` (*) 2HRZE/4HR (phác đồ 6 tháng) | không được khuyến cáo cho | Bệnh phổi do mycobacteria không lao. Phác đồ lao chuẩn gồm isoniazid, rifampicin, pyrazinamide và ethambutol không được khuyến cáo làm điều trị chung cho bệnh do mycobacteria không lao.
  > Standard TB therapy (isoniazid, rifampicin, pyrazinamide and ethambutol) and clarithromycin monotherapy was frequently prescribed in our cohort. The former is not recommended as a general treatment approach for NTM disease
  > Diricks M et al. 2026, PMID 43114175
- `p02e111` (*) Mycobacterium xenopi | gây ra | Bệnh phổi do mycobacteria không lao. Hướng dẫn đề cập bệnh phổi do các mycobacteria không lao thường gặp, trong đó có Mycobacterium xenopi thuộc nhóm mọc chậm.
  > caused by the most common NTM pathogens such as Mycobacterium avium complex, Mycobacterium kansasii, and Mycobacterium xenopi among the slowly growing NTM
  > Daley CL et al. 2020, PMID 32628747
- `p02e112` (*) Mycobacterium kansasii | gây ra | Bệnh phổi do mycobacteria không lao. Tác nhân không lao hay gây nhiễm phổi gồm phức hợp M. avium, M. kansasii và phức hợp M. abscessus, có thể bị nhầm với phức hợp M. tuberculosis.
  > The most common causative agents of pulmonary infections include: M. avium complex, M. kansasii, and M. abscessus complex. However, these agents may be mistaken for MTBC.
  > Maleki MR, Moaddab SR 2025, PMID 41020072

### Phase 04

- `p04e001` (*) Giải trình tự đoạn đọc ngắn (Illumina) | tốt hơn | Giải trình tự nanopore. Các đoạn đọc của ONT vẫn có tỷ lệ lỗi cao hơn các đoạn đọc của Illumina.
  > Despite recent progress, ONT reads still have higher error rates than Illumina reads.
  > Baker CS et al. 2026, PMID 42622428
- `p04e002` (*) Giải trình tự nanopore | bị hạn chế bởi | Lượng DNA thu được cho giải trình tự. Lượng DNA thấp từ mẫu nuôi cấy MGIT ban đầu thường hạn chế các quy trình ONT tiêu chuẩn không dùng PCR.
  > low DNA yields from primary MGIT cultures frequently limit standard PCR-free ONT workflows, restricting routine implementation.
  > Baker CS et al. 2026, PMID 42622428
- `p04e003` (*) Gióng hàng với hệ gen tham chiếu | bị hạn chế bởi | Họ gen PE/PPE. Các quy trình phân tích thường loại khoảng 10% hệ gen, gồm họ gen PE và PPE, do ánh xạ sai tại đó tạo ra biến thể giả.
  > These pipelines typically exclude ~10% of the genome because erroneous mapping in certain regions results in false variant calls (PE and PPE gene families, other repetitive genes and mobile genetic elements)
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e004` (*) Giải trình tự nanopore | cải thiện | Giải trình tự trực tiếp từ đờm. Về lý thuyết, giải trình tự trực tiếp bằng MinION có thể kéo dài đến khi đủ độ bao phủ, tránh thất bại khi tải lượng vi khuẩn thấp.
  > MinION sequencing, in theory, allows sequencing to continue until sufficient coverage has been obtained, giving faster results when there is a high load and avoiding this type of failure when the load is low.
  > Votintseva AA et al. 2017, PMID 28275074
- `p04e005` (*) Giải trình tự gen đích thế hệ mới | phát hiện | Phức hợp Mycobacterium tuberculosis. Giải trình tự đích cho phép định danh nhanh phức hợp M. tuberculosis và phát hiện kháng thuốc trực tiếp từ bệnh phẩm, không cần nuôi cấy.
  > tNGS assays amplify predefined drug resistance-associated genomic regions and sequence them in parallel, allowing rapid culture-free identification of MTBC and detection of first- and second-line resistance directly from clinical specimens
  > Iannucci I et al. 2026, PMID 42482138
- `p04e006` (*) Giải trình tự gen đích thế hệ mới | bỏ sót | Cụm lây truyền theo hệ gen. Giải trình tự đích không hỗ trợ phân tích lây truyền và hiệu năng chịu ảnh hưởng của tải lượng vi khuẩn ban đầu.
  > In addition, tNGS does not support transmission analysis [] and its performance is affected by the initial bacterial load.
  > Iannucci I et al. 2026, PMID 42482138
- `p04e007` (*) Giải trình tự gen đích thế hệ mới | tốt hơn | Giải trình tự trực tiếp từ đờm. Giải trình tự đích đạt độ sâu cao ngay cả với mẫu ít DNA, trong khi giải trình tự toàn bộ hệ gen trực tiếp cho độ bao phủ mỗi vị trí thấp hơn.
  > Unlike tNGS, which targets a limited genomic region (~ 60 kb) and therefore achieves high depth even from low-input samples, dWGS distributes reads across the whole genome and lacks a targeted amplification step, resulting in lower per-locus coverage
  > Iannucci I et al. 2026, PMID 42482138
- `p04e008` (*) Làm giàu DNA bằng lai bắt giữ (hybrid capture) | cải thiện | Độ sâu và độ bao phủ giải trình tự. Giải trình tự trực tiếp kết hợp lai bắt giữ bằng một bộ mẫu dò đạt độ sâu trung bình 150 lần từ cặn đờm lâm sàng.
  > hybrid-capture dWGS using the QIAseq xHYB MTB panel can achieve high mean genome depths (150 ×) directly from clinical sputum sediments, reporting a several-fold improvement over previously reported direct or enriched approaches.
  > Iannucci I et al. 2026, PMID 42482138
- `p04e009` (*) TB-Profiler | sử dụng | Giải trình tự nanopore. Đột biến kháng thuốc do TB-Profiler suy ra từ dữ liệu MinION phù hợp cao với dữ liệu Illumina và Sanger (94,5%).
  > there was high concordance between drug resistance mutations inferred by TBProfiler from the analysis of MinION and alternative Illumina and Sanger sequencing data (328/340, 94.5%).
  > Phelan JE et al. 2019, PMID 31234910
- `p04e010` (*) Giải trình tự metagenomic (mNGS) | phát hiện | Nhiễm hỗn hợp nhiều chủng. Giải trình tự metagenomic bằng nanopore hữu ích nhất ở ca chưa rõ chẩn đoán, nhất là khi xét nghiệm đầu tay không kết luận được hoặc nghi nhiễm phối hợp.
  > Nanopore mNGS is most useful for broad organism detection and diagnostic rescue in unresolved pulmonary and extrapulmonary presentations, particularly when first-line testing is negative, discordant, low-yield, or when mixed infection is suspected.
  > Wang M 2026, PMID 42351509
- `p04e011` (*) Giải trình tự gen đích thế hệ mới | phát hiện | Kháng thuốc dị thể (heteroresistance). Độ sâu cao tại vùng đích của giải trình tự đích giúp phát hiện biến thể thiểu số và kháng thuốc dị thể (heteroresistance).
  > High on-target depth underpins detection of minor variants/heteroresistance and often exceeds culture-WGS at resistance loci
  > Jung S 2026, PMID 41595629
- `p04e012` (*) Nuôi cấy vi khuẩn lao | bỏ sót | Kháng thuốc dị thể (heteroresistance). Nuôi cấy có thể tạo nút thắt chọn lọc, làm mất hoặc lấn át sự đa dạng vi khuẩn có trong đờm.
  > Culture may also impose a bottleneck on Mtb variation, as Mtb diversity present in sputa may be lost or outcompeted in culture, and some strains are not successfully isolated in culture
  > Walter KS et al. 2026, PMID 42611044
- `p04e013` (*) Giải trình tự metagenomic (mNGS) | bỏ sót | Cụm lây truyền theo hệ gen. Giải trình tự metagenomic tạo chủ yếu đoạn đọc không thuộc M. tuberculosis, không đủ độ bao phủ để suy luận phát sinh loài và lây truyền.
  > Metagenomic or shotgun sequencing – in which total sample DNA is sequenced – generates sequence reads that are primarily non-Mtb-derived and do not result in sufficient coverage for phylogenetic and transmission inference
  > Walter KS et al. 2026, PMID 42611044
- `p04e014` (*) Giải trình tự trực tiếp từ đờm | được dùng trên | Đờm. Giải trình tự trực tiếp từ đờm là khả thi, cho dự đoán kháng thuốc và vị trí phát sinh loài phù hợp với phương pháp dựa trên nuôi cấy.
  > We have demonstrated first that direct WGS of sputum is possible and gives genotypic DST predictions that are concordant with phenotype and concordant phylogenetic placement with culture-based sequencing.
  > Votintseva AA et al. 2017, PMID 28275074
- `p04e015` (*) Giải trình tự trực tiếp từ đờm | bị hạn chế bởi | Lượng DNA thu được cho giải trình tự. Với công nghệ Illumina, lượng M. tuberculosis ít trong mẫu trực tiếp có thể làm xét nghiệm thất bại.
  > Since with Illumina technology the depth of sequencing is determined in advance (by the number of isolates run in a batch), the small amount of M. tuberculosis in a direct sample can result in test failures.
  > Votintseva AA et al. 2017, PMID 28275074
- `p04e016` (*) Làm giàu DNA bằng lai bắt giữ (hybrid capture) | phát hiện | Kháng thuốc dị thể (heteroresistance). Lai bắt giữ cho phép xác định biến thể chính xác dù DNA người chiếm đa số, và có thể thu lại biến thể thiểu số.
  > We found that hybrid capture enables efficient and accurate variant identification, even in samples overwhelmed by human DNA, and that it can be used to recover minority variation.
  > Walter KS et al. 2026, PMID 42611044
- `p04e017` (*) Làm giàu DNA bằng lai bắt giữ (hybrid capture) | bỏ sót | Biến thể cấu trúc. Lai bắt giữ và giải trình tự khuếch đại đích có thể bỏ sót đoạn chèn lớn hoặc tái sắp xếp so với hệ gen tham chiếu dùng để thiết kế.
  > these approaches capture variation that is closely related to the reference genome used for probe or primer design. Such approaches may not be sensitive to large insertions or genomic rearrangements
  > Walter KS et al. 2026, PMID 42611044
- `p04e018` (*) Giải trình tự gen đích thế hệ mới | tốt hơn | Giải trình tự toàn bộ hệ gen. Giải trình tự sâu vùng đích phát hiện nhiễm hỗn hợp hoặc kháng thuốc dị thể mà giải trình tự toàn bộ hệ gen bỏ sót, có thể do độ sâu thấp hoặc sai lệch nuôi cấy.
  > genuine mixed strains and/or combined heteroresistance detected by targeted deep sequencing, missed by WGS analysis due to lower coverage depth or potential culture bias.
  > Jouet A et al. 2021, PMID 32943401
- `p04e019` (*) Giải trình tự gen đích thế hệ mới | làm giảm | Nhiễm chéo trong dữ liệu giải trình tự. Khuếch đại chọn lọc trong giải trình tự đích làm giảm lượng DNA cần thiết và nhiễu do DNA người hoặc vi sinh vật khác.
  > Targeted, amplicon-based deep sequencing represents an attractive alternative []. Selective amplification of relevant gene regions prior to sequencing reduces both the amount of required DNA and the interference of unrelated DNA sequences
  > Jouet A et al. 2021, PMID 32943401
- `p04e020` (*) Nhiễm chéo trong dữ liệu giải trình tự | thường gặp hơn ở | Giải trình tự trực tiếp từ đờm. Giải trình tự trực tiếp từ bệnh phẩm và từ ống MGIT dương tính sớm có mức tạp nhiễm cao hơn.
  > direct sequencing from clinical specimens and early positive mycobacterial growth indicator tubes (MGIT), which are inoculated with primary clinical samples, present higher levels of contamination
  > Goig GA et al. 2020, PMID 32122347
- `p04e022` (*) Giải trình tự metagenomic (mNGS) | phát hiện | Lao ngoài phổi, lao lan tỏa. Giải trình tự metagenomic là công cụ hứa hẹn không cần nuôi cấy, có giá trị bổ sung trong tình huống phức tạp như lao ngoài phổi.
  > Metagenomic next-generation sequencing (mNGS) has emerged as a promising culture-independent tool for TB detection, enabling broad-spectrum pathogen identification and offering added value in complex scenarios including extra-pulmonary disease
  > Chen Y et al. 2025, PMID 40970697
- `p04e023` (*) Giải trình tự metagenomic (mNGS) | không được khuyến cáo cho | Nhiễm lao, lao tiềm ẩn. Giải trình tự metagenomic chỉ dựa trên phát hiện DNA hiện chưa phù hợp để chẩn đoán xác định nhiễm lao tiềm ẩn.
  > Given the low bacterial load and dormant state associated with latent TB infection, mNGS based solely on DNA detection is currently not suitable for definitive diagnosis of latent TB.
  > Chen Y et al. 2025, PMID 40970697
- `p04e024` (*) Tỷ số độ tinh sạch DNA đo quang phổ | chưa dự báo được | Giải trình tự toàn bộ hệ gen. Tỷ số độ tinh sạch đo quang phổ dự báo kém khả năng giải trình tự thành công của DNA từ môi trường nuôi cấy lỏng ban đầu.
  > Although spectrophotometric purity ratios are commonly used to assess DNA quality, our results indicate that they were poor predictors of sequencing success for CPC-derived DNA.
  > Conceição EC et al. 2026, PMID 42157084
- `p04e025` (*) Tách chiết DNA đơn giản bằng bộ kit thương mại | làm giảm | Thời gian trả kết quả. Tách chiết bằng kit thương mại đơn giản cho DNA đạt yêu cầu giải trình tự từ mẫu nuôi cấy, tốn ít thời gian và chi phí hơn phương pháp CTAB.
  > Simplified commercial extraction methods can produce DNA suitable for WGS from CPC samples while reducing processing time and cost compared with CTAB
  > Conceição EC et al. 2026, PMID 42157084
- `p04e026` (*) Ly giải cơ học vi khuẩn lao | cải thiện | Lượng DNA thu được cho giải trình tự. Việc bổ sung bước ly giải cơ học góp phần làm tăng lượng DNA thu được.
  > Notably, the inclusion of mechanical lysis methods such as HSH contributed to increased DNA yield.
  > Conceição EC et al. 2026, PMID 42157084
- `p04e027` (*) Loại bỏ vùng lặp khi phân tích | làm giảm | Độ nhạy. Che các vùng lặp khi gọi biến thể làm tăng độ chính xác (99,6%) nhưng giảm độ thu hồi (recall) còn 70,2%.
  > Additional masking of repetitive sequence content is an alternative conservative approach to variant calling that increases precision at cost to recall (recall = 70.2%, precision = 99.6%, MQ ≥ 40).
  > Marin M et al. 2022, PMID 35020793
- `p04e028` (*) Chủng và hệ gen tham chiếu H37Rv | hạn chế | Xác định biến thể. Hệ gen tham chiếu H37Rv mang nhiều biến thể không có ở chủng khác, kể cả ở gen kháng thuốc, gây nhầm lẫn khi diễn giải SNP.
  > H37Rv contains many variants not found in any other strain95, including in genes related to drug resistance (for example, gyrA S95T), creating confusion in SNP interpretations.
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e029` (*) Gióng hàng với hệ gen tham chiếu | sử dụng | Chủng và hệ gen tham chiếu H37Rv. Các đoạn đọc được ánh xạ vào hệ gen tham chiếu, thường là H37Rv, trước khi phát hiện SNP, đoạn chèn và mất.
  > followed by mapping to a reference genome (often M. tuberculosis strain H37Rv) and detection of genomic variants such as SNPs and insertion or deletions (indels).
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e030` (*) Giải trình tự trực tiếp từ đờm | bị hạn chế bởi | Nhiễm chéo trong dữ liệu giải trình tự. Giải trình tự trực tiếp từ bệnh phẩm dễ sai lệch phân tích biến thể hơn do mẫu thường tạp nhiễm nhiều và độ sâu hạn chế.
  > Sequencing directly from clinical specimens is subject to greater alterations in variant analysis (Fig. 5) since this strategy usually yields highly contaminated samples and limited sequencing depth.
  > Goig GA et al. 2020, PMID 32122347
- `p04e031` (*) Quy trình tin sinh học đã được thẩm định | sử dụng | Gióng hàng với hệ gen tham chiếu. Quy trình MTBseq dùng ánh xạ tham chiếu để báo cáo biến thể liên quan kháng thuốc và phân loại dòng vi khuẩn.
  > Employing a reference mapping based workflow, MTBseq reports detected variant positions annotated with known association to antibiotic resistance and performs a lineage classification
  > Kohl TA et al. 2018, PMID 30479891
- `p04e032` (*) Quy trình tin sinh học đã được thẩm định | bỏ sót | Kháng thuốc dị thể (heteroresistance). Với thiết lập mặc định, MTBseq chỉ báo cáo tin cậy biến thể hiện diện ở khoảng 75% quần thể vi khuẩn trở lên.
  > Therefore, MTBseq will report reliably detected variants if they are present in about 75% or more of the bacterial population when using default values.
  > Kohl TA et al. 2018, PMID 30479891
- `p04e033` (*) Nhiễm chéo trong dữ liệu giải trình tự | hạn chế | Xác định biến thể. Tạp nhiễm có thể tạo ra hàng trăm SNP dương tính giả và âm tính giả, ngay cả ở mẫu tạp nhiễm nhẹ.
  > We found that contamination is pervasive and can introduce large biases in variant analysis. We showed that these biases can result in hundreds of false positive and negative SNPs, even for samples with slight contamination.
  > Goig GA et al. 2020, PMID 32122347
- `p04e034` (*) Phân loại đoạn đọc theo loài | cải thiện | Xác định biến thể. Loại đoạn đọc tạp nhiễm bằng công cụ phân loại sinh vật (taxonomic classifier) giúp gọi biến thể chính xác hơn.
  > we demonstrate that removing contaminant reads with a taxonomic classifier permits more accurate variant calling.
  > Goig GA et al. 2020, PMID 32122347
- `p04e035` (*) Mycobacteria không lao (nontuberculous mycobacteria) | dễ nhầm với | Mycobacterium tuberculosis (vi khuẩn lao). Đoạn đọc từ vi khuẩn lao không điển hình có thể ánh xạ vào hệ gen tham chiếu M. tuberculosis với độ sâu cao.
  > Non-tuberculous mycobacteria represent the best example of this, as their read mappings can produce high sequencing depths along the MTB reference genome.
  > Goig GA et al. 2020, PMID 32122347
- `p04e036` (*) Tỷ lệ đoạn đọc ánh xạ được | chưa dự báo được | Nhiễm chéo trong dữ liệu giải trình tự. Tỷ lệ ánh xạ sau lọc không giúp nhận diện tạp nhiễm; cần bộ lọc ở cấp độ mẫu để loại mẫu tạp nhiễm nhiều.
  > Mapping efficiency thus is not a useful metric for identifying contamination, and sample-level filters that exclude samples with high levels of contamination are needed.
  > Walter KS et al. 2026, PMID 42611044
- `p04e037` (*) Nhiễm chéo trong dữ liệu giải trình tự | liên quan với | Gen rrs (RNA ribosome 16S). Ở mẫu tạp nhiễm, biến thể thiểu số còn lại sau lọc tập trung ở gen rrs, vốn bảo tồn cao giữa M. tuberculosis và Pseudomonas.
  > In contaminated samples, we observed minority variation that persisted after filtering was concentrated in the rrs or 16S gene, which is highly conserved between Mtb and Pseudomonas.
  > Walter KS et al. 2026, PMID 42611044
- `p04e038` (*) Nhiễm chéo trong dữ liệu giải trình tự | liên quan với | Độ sâu và độ bao phủ giải trình tự. Mức tạp nhiễm tương quan nghịch với độ bao phủ: 120 lần ở mẫu có trên 25% Pseudomonas so với 1980 lần ở mẫu khác.
  > Contamination levels were inversely correlated with coverage: mean coverage of the four samples that had >25% Pseudomonas contamination was 120×, compared to the mean coverage of 1,980× for other samples
  > Walter KS et al. 2026, PMID 42611044
- `p04e039` (*) Nuôi cấy vi khuẩn lao | làm giảm | Nhiễm chéo trong dữ liệu giải trình tự. Trước khi lọc, mẫu nuôi cấy có tỷ lệ đoạn đọc M. tuberculosis cao hơn mẫu đờm lai bắt giữ ghép cặp (92% so với 48%).
  > Among clinical specimens, cultured samples had a higher percentage of reads assigned to Mtb (mean, 92%) than did paired captured samples (mean, 48%), prior to filtering.
  > Walter KS et al. 2026, PMID 42611044
- `p04e040` (*) Phân loại đoạn đọc theo loài | làm giảm | Nhiễm chéo trong dữ liệu giải trình tự. Phân loại đoạn đọc theo loài giúp loại nhanh và hiệu quả đoạn đọc tạp nhiễm, nhưng cần cơ sở dữ liệu hệ gen đầy đủ.
  > Use of taxonomic classification methods, in which reads are assigned to the closest matched species, allows quick and efficient removal of contaminating reads but requires comprehensive genome databases
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e041` (*) Giải trình tự toàn bộ hệ gen | phát hiện | Mycobacteria không lao (nontuberculous mycobacteria). Giải trình tự toàn bộ hệ gen hỗ trợ chẩn đoán nhiễm vi khuẩn lao không điển hình do từ hai loài trở lên.
  > WGS additionally helps in the diagnostic testing of multi-NTM infections linked to two or more specific species
  > Murthy MK et al. 2025, PMID 40969435
- `p04e042` (*) Quy trình tin sinh học đã được thẩm định | phát hiện | Cụm lây truyền theo hệ gen. Khi so sánh nhiều bộ dữ liệu, quy trình MTBseq xác định được các nhóm chủng phân lập có liên quan.
  > When comparing multiple datasets, MTBseq provides a joint list of variants and a FASTA alignment of SNP positions for use in phylogenomic analysis, and identifies groups of related isolates.
  > Kohl TA et al. 2018, PMID 30479891
- `p04e045` (*) Chủng và hệ gen tham chiếu H37Rv | bị hạn chế bởi | Sai lệch do hệ gen tham chiếu. Do H37Rv thuộc dòng 4, dùng chủng này làm tham chiếu cho các dòng khác có thể không phù hợp vì khác biệt về thành phần gen.
  > As H37Rv is a lineage 4 strain, its use as a reference for other lineages may be inappropriate due to gene content differences between lineages
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e046` (*) Sai lệch do hệ gen tham chiếu | ảnh hưởng đến | Cụm lây truyền theo hệ gen. Việc ước tính quá mức cụm lây truyền khi dùng H37Rv có thể do lỗi căn chỉnh ở vùng đặc trưng của dòng 2, làm tăng khoảng cách di truyền và tạo liên kết lây truyền giả.
  > This overestimation of clusters with H37Rv_ref likely stems from misalignment-induced artificial SNPs in Lineage 2-specific regions, inflating genetic distances and creating false transmission links.
  > Chen H et al. 2026, PMID 42224013
- `p04e047` (*) Hệ gen tham chiếu gần với dòng được phân tích | cải thiện | Cụm lây truyền theo hệ gen. Trên 3.359 chủng dòng 2 tại Trung Quốc, hệ gen tham chiếu phù hợp với dòng cải thiện độ chính xác ánh xạ, độ bao phủ và độ phân giải cụm lây truyền.
  > Using a comprehensive dataset of 3,359 Lineage 2 isolates from China, we demonstrated that employing a lineage-appropriate reference genome significantly improved mapping accuracy, genome coverage and transmission clustering resolution.
  > Chen H et al. 2026, PMID 42224013
- `p04e048` (*) Biến thể cấu trúc | gặp ở | Dòng 2 (Đông Á, Beijing). Một đoạn mất 9,2 kb xuất hiện ở 89,7% trong số 78 hệ gen dòng 2 được công bố công khai.
  > Among these variations, a 9.2 kb deletion was prevalent in 89.7% of 78 publicly available Lineage 2 genomes.
  > Chen H et al. 2026, PMID 42224013
- `p04e049` (*) Lọc theo chất lượng ánh xạ | cải thiện | Xác định biến thể. Điều chỉnh ngưỡng chất lượng ánh xạ giữ được độ nhạy tốt nhất với độ chính xác cao: độ nhạy 85,8% và độ chính xác 99,1% khi ngưỡng từ 40 trở lên.
  > The approach that maximized variant recall while still maintaining high precision (<99%) was tuning the mapping quality filtering threshold, i.e. confidence of the read mapping (recall = 85.8%, precision = 99.1%, MQ ≥ 40).
  > Marin M et al. 2022, PMID 35020793
- `p04e050` (*) Sai lệch do hệ gen tham chiếu | hạn chế | Xác định biến thể. Khác biệt di truyền so với hệ gen tham chiếu, trình tự lặp và sai lệch giải trình tự làm giảm hiệu năng xác định biến thể bằng đoạn đọc ngắn.
  > Genetic divergence from the reference genome, repetitive sequences and sequencing bias reduces the performance of variant calling using short-read alignment
  > Marin M et al. 2022, PMID 35020793
- `p04e052` (*) Hệ gen toàn thể (pangenome) | làm giảm | Sai lệch do hệ gen tham chiếu. Một bài tổng quan cho biết cách tiếp cận hệ gen toàn thể (pangenome) có thể khắc phục sai lệch vốn có của phương pháp phát hiện kháng thuốc dựa trên hệ gen tham chiếu.
  > demonstrated enhanced predictive performance across eight major anti-tuberculosis drugs, highlighting how pangenomic approaches can overcome the inherent bias of reference genome-based resistance detection methods.
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p04e054` (*) Xác định biến thể | sử dụng | Gióng hàng với hệ gen tham chiếu. Xác định biến thể dựa trên tham chiếu trước hết ánh xạ đoạn đọc lên hệ gen tham chiếu, thường là H37Rv, rồi mới gọi biến thể.
  > follows three standard steps: (1) mapping, in which the reads are aligned to a reference genome (often the sequence of H37Rv); (2) variant calling per se
  > Le Meur A et al. 2026, PMID 43152855
- `p04e055` (*) Biến thể cấu trúc | hạn chế | Xác định biến thể. Trên hệ gen mô phỏng, biến thể cấu trúc gây âm tính giả do mang trình tự bổ sung và do căn chỉnh sai quanh các trình tự không khớp với hệ gen tham chiếu.
  > showing that structural variants cause false negatives because of the additional sequences they contain and because of misalignments around sequences that are absent from the reference.
  > Le Meur A et al. 2026, PMID 43152855
- `p04e056` (*) TB-Profiler | phát hiện | Lao kháng rifampicin. Trong một phân tích gộp, độ nhạy phát hiện kháng rifampicin của TBProfiler là 95,4%.
  > For the two most extensively validated tools, TBProfiler and Mykrobe, pooled rifampicin sensitivity was 95.4% (95% CI: 93.5–96.7) and 93.7% (92.0–95.1)
  > Dewaele K et al. 2026, PMID 42506927
- `p04e057` (*) Mykrobe | phát hiện | Lao kháng rifampicin. Trong một phân tích gộp, độ nhạy phát hiện kháng rifampicin của Mykrobe là 93,7%.
  > For the two most extensively validated tools, TBProfiler and Mykrobe, pooled rifampicin sensitivity was 95.4% (95% CI: 93.5–96.7) and 93.7% (92.0–95.1)
  > Dewaele K et al. 2026, PMID 42506927
- `p04e059` (*) Độ sâu và độ bao phủ giải trình tự | ảnh hưởng đến | Giải trình tự toàn bộ hệ gen. Độ sâu giải trình tự thấp có thể cho kết quả nhạy cảm giả về kiểu gen vì biến thể kháng thuốc ở thiểu số đoạn đọc khó được phát hiện.
  > Studies of genomes with a lower average sequencing depth may result in findings of false genotypic susceptibility since resistance-associated variants in a minority of reads are less likely to be detected.
  > Dewaele K et al. 2026, PMID 42506927
- `p04e060` (*) Giải trình tự toàn bộ hệ gen | tốt hơn | Xét nghiệm lai (line probe assay). Giải trình tự toàn bộ hệ gen sàng lọc được mọi yếu tố quyết định kháng thuốc, nên có độ nhạy cao hơn so với chỉ dựa vào các đột biến của xét nghiệm lai trên băng (line probe assay).
  > data from whole-genome sequencing can be screened for all resistance determinants, resulting in a higher sensitivity than for the mutations based on line-probe assays alone.
  > Walker TM et al. 2015, PMID 26116186
- `p04e062` (*) Loại bỏ vùng lặp khi phân tích | ảnh hưởng đến | Xác định biến thể. Che các trình tự lặp làm tăng độ chính xác nhưng giảm độ nhạy: độ nhạy 70,2% và độ chính xác 99,6% khi chất lượng ánh xạ từ 40 trở lên.
  > Additional masking of repetitive sequence content is an alternative conservative approach to variant calling that increases precision at cost to recall (recall = 70.2%, precision = 99.6%, MQ ≥ 40).
  > Marin M et al. 2022, PMID 35020793
- `p04e063` (*) Họ gen PE/PPE | hạn chế | Xác định biến thể. Các quy trình thường loại khoảng 10% hệ gen, gồm các họ gen PE/PPE, vì ánh xạ sai ở những vùng này tạo ra biến thể giả.
  > These pipelines typically exclude ~10% of the genome because erroneous mapping in certain regions results in false variant calls (PE and PPE gene families, other repetitive genes and mobile genetic elements)
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e064` (*) Lắp ráp hệ gen | tốt hơn | Gióng hàng với hệ gen tham chiếu. Trong bộ dữ liệu chủ yếu thuộc dòng 4, hệ gen hoàn chỉnh ghi nhận đa dạng di truyền nhiều hơn đáng kể so với dữ liệu đoạn đọc ngắn tương ứng.
  > reveals that complete genomes capture substantially more genetic diversity than the matched short-read data.
  > García-Marín AM et al. 2026, PMID 42251028
- `p04e065` (*) Chuyển đổi gen (gene conversion) | ảnh hưởng đến | Họ gen PE/PPE. Phần lớn điểm nóng đa dạng di truyền nằm ở họ gen pe/ppe, nơi chuyển đổi gen là động lực chính của đa dạng nucleotide.
  > Most genetic diversity hotspots map to the pe/ppe gene family, a largely uncharacterized group in mycobacteria, with gene conversion emerging as the main driver of nucleotide diversity in these regions.
  > García-Marín AM et al. 2026, PMID 42251028
- `p04e066` (*) Giải trình tự đoạn đọc ngắn (Illumina) | bị hạn chế bởi | Trình tự chèn IS6110. Lắp ráp từ đoạn đọc ngắn Illumina thường bị đứt ở cụm gen PE/PPE và vị trí chèn IS6110, tạo ra các gen bị cắt cụt giả.
  > Illumina-based assemblies frequently break at PE/PPE gene clusters and IS6110 insertion sites, creating artificial gene truncations
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p04e067` (*) Nhiễm chéo trong dữ liệu giải trình tự | ảnh hưởng đến | Gióng hàng với hệ gen tham chiếu. Đoạn đọc tạp nhiễm trong giải trình tự lại hệ gen rất thường gặp và có thể làm sai lệch đáng kể phân tích biến thể trên toàn hệ gen.
  > Altogether our results show that contaminant reads in re-sequencing experiments are frequent and can greatly bias variant analysis at a genomic level.
  > Goig GA et al. 2020, PMID 32122347
- `p04e068` (*) Mycobacteria không lao (nontuberculous mycobacteria) | hạn chế | Gióng hàng với hệ gen tham chiếu. Đoạn đọc tạp nhiễm từ mycobacteria không lao (NTM) có thể ánh xạ lên hệ gen tham chiếu M. tuberculosis với độ sâu cao.
  > Non-tuberculous mycobacteria represent the best example of this, as their read mappings can produce high sequencing depths along the MTB reference genome.
  > Goig GA et al. 2020, PMID 32122347
- `p04e069` (*) Cây phát sinh chủng loại | sử dụng | Loại bỏ vùng lặp khi phân tích. Để phân tích phát sinh loài, MTBseq tự động lọc bỏ biến thể ở vùng lặp và ở các gen liên quan kháng thuốc.
  > To facilitate phylogenetic analysis, variant subsets are automatically generated, filtered for repetitive regions () and resistance-associated genes
  > Kohl TA et al. 2018, PMID 30479891
- `p04e070` (*) Lắp ráp hệ gen | ảnh hưởng đến | Đồng hồ phân tử. Hệ gen hoàn chỉnh cho ước tính tốc độ tiến hóa cao gấp 1,44 lần so với ánh xạ đoạn đọc ngắn.
  > Complete genomes uncover a median of 312 (−1 to 792) additional SNPs per pairwise comparison, revealing an estimated evolutionary rate 1.44-fold higher than that inferred from short-read mapping.
  > García-Marín AM et al. 2026, PMID 42251028
- `p04e071` (*) Nhiễm hỗn hợp nhiều chủng | gây ra | Kháng thuốc dị thể (heteroresistance). Kháng thuốc dị thể (heteroresistance) có thể do nhiễm hỗn hợp nhiều chủng hoặc do tiến hóa dòng vô tính trong cơ thể vật chủ.
  > HR can arise from mixed infections or within-host clonal evolution. Its failure to be detected during clinical diagnosis and treatment can lead to treatment failure
  > Liu S et al. 2026, PMID 42558156
- `p04e073` (*) Kháng thuốc dị thể (heteroresistance) | dễ nhầm với | Nhiễm hỗn hợp nhiều chủng. Chỉ riêng phương pháp kiểu hình không thể phân biệt chắc chắn kháng thuốc dị thể với nhiễm hỗn hợp.
  > However, only phenotypic methods cannot definitively distinguish between heteroresistance and mixed infection.
  > Du X et al. 2026, PMID 41797898
- `p04e074` (*) Kháng thuốc dị thể (heteroresistance) | liên quan với | Lao kháng bedaquiline. Kháng thuốc dị thể lúc bắt đầu điều trị gặp nhiều nhất với bedaquiline (6/10 chủng có biến thể kháng) và fluoroquinolones (9/62).
  > Baseline genetic heteroresistance was most common for bedaquiline (6/10 [60%] of isolates with RAVs) and fluoroquinolones (9/62 [13%]).
  > Nimmo C et al. 2020, PMID 32361247
- `p04e075` (*) Rv0678 hay mmpR5 (protein kìm hãm bơm đẩy thuốc) | liên quan với | Kháng thuốc dị thể (heteroresistance). Các biến thể kháng bedaquiline/clofazimine ở gen Rv0678 thường tồn tại dạng dị thể trong suốt quá trình điều trị.
  > Rv0678 bedaquiline/clofazimine RAVs often persisted as heterozygous variants often throughout treatment
  > Nimmo C et al. 2020, PMID 32361247
- `p04e076` (*) Hang lao | thúc đẩy | Kháng thuốc dị thể (heteroresistance). Các quần thể vi khuẩn trong hang lao, nơi một số thuốc thấm không đủ nồng độ điều trị hoặc không thấm, có thể thúc đẩy kháng thuốc dị thể.
  > A driving factor behind heteroresistance to other antimycobacterial drugs may be the existence of Mtb subpopulations in lung cavities, where some drugs may penetrate at subtherapeutic concentrations or not at all
  > Nimmo C et al. 2020, PMID 32361247
- `p04e077` (*) Giải trình tự toàn bộ hệ gen | bị hạn chế bởi | Nuôi cấy vi khuẩn lao. Do DNA được lấy qua nuôi cấy, việc không thấy bằng chứng trong dữ liệu trình tự không loại trừ được kháng thuốc dị thể kiểu hình.
  > the absence of evidence in the sequences does not rule out phenotypic hetero-resistance due to culture methods applied for obtaining DNA for sequencing.
  > Phelan JE et al. 2019, PMID 31234910
- `p04e079` (*) Giải trình tự toàn bộ hệ gen | bỏ sót | Kháng thuốc dị thể (heteroresistance). Giải trình tự toàn bộ hệ gen ở độ bao phủ chuẩn có giới hạn phát hiện lý thuyết khoảng 5–10%, và đa số quy trình chỉ báo cáo biến thể từ 10%.
  > For WGS at standard coverage (50–100×), the theoretical detection limit is ∼5%–10%, but most pipelines apply a conservative 10% calling threshold to minimize false positives.
  > Du X et al. 2026, PMID 41797898
- `p04e080` (*) Hệ gen tham chiếu gần với dòng được phân tích | cải thiện | Xác định biến thể. Ánh xạ lên hệ gen hoàn chỉnh của chính người bệnh cải thiện nhiều việc phát hiện biến thể không cố định, loại tới 70–80% biến thể thu được với tham chiếu chung.
  > mapping short reads to a complete genome from the same patient vastly improves non-fixed variant detection, removing up to 70–80% of variants from mapping to a common reference
  > García-Marín AM et al. 2026, PMID 42251028
- `p04e081` (*) Kháng thuốc dị thể (heteroresistance) | chưa dự báo được | Điều trị thất bại. Dữ liệu tiến cứu còn hạn chế cho thấy không có khác biệt đáng kể về kết cục khi kháng thuốc dị thể ở tần suất 1–5% (tỷ số nguy cơ 1,12).
  > similarly indicate no significant difference in outcomes for those harboring heteroresistance at frequencies between 1% and 5% (HR = 1.12, 95% CI: 0.78–1.61).
  > Du X et al. 2026, PMID 41797898
- `p04e082` (*) Loại bỏ vùng lặp khi phân tích | cải thiện | Xác định biến thể. Che các vùng lặp lại làm tăng độ chính xác của việc phát hiện biến thể nhưng làm giảm khả năng thu hồi (recall).
  > Additional masking of repetitive sequence content is an alternative conservative approach to variant calling that increases precision at cost to recall
  > Marin M et al. 2022, PMID 35020793
- `p04e083` (*) TB-Profiler | sử dụng | Tỷ lệ đoạn đọc mang đột biến (allele fraction). Trong mô phỏng đánh giá chuẩn, TB-Profiler v6.6.3 chỉ giữ biến thể được ít nhất 90% số trình tự đọc ủng hộ, với ba trình tự mỗi chiều.
  > TB-Profiler (v6.6.3) was emulated by calling variants with Freebayes and post-filtering using bcftools view to keep only variants supported by at least 90% of reads, with at least three forward and three reverse reads
  > Le Meur A et al. 2026, PMID 43152855
- `p04e084` (*) Xác định biến thể | sử dụng | Chủng và hệ gen tham chiếu H37Rv. Phát hiện biến thể dựa trên hệ gen tham chiếu ở phức hợp M. tuberculosis gióng các trình tự đọc với hệ gen tham chiếu, thường là H37Rv.
  > Reference-based variant calling in Mtbc, as proposed by several all-in-one pipelines, follows three standard steps: (1) mapping, in which the reads are aligned to a reference genome (often the sequence of H37Rv)
  > Le Meur A et al. 2026, PMID 43152855
- `p04e085` (*) Kháng thuốc dị thể (heteroresistance) | bị hạn chế bởi | Độ sâu và độ bao phủ giải trình tự. Giới hạn phát hiện quần thể phụ được đề xuất dao động từ 10% đến 75% giữa các quy trình phân tích và phụ thuộc nhiều vào yếu tố như độ sâu đọc.
  > Proposed subpopulation detection limits in different pipelines range from 10% to 75% (Supplementary Table 1) and are strongly influenced by factors such as read depth.
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e087` (*) Tiến hóa theo dòng, không có chuyển gen ngang | liên quan với | Kháng thuốc mắc phải. Do hệ gen có tính đơn dòng và không trao đổi gen ngang, phức hợp M. tuberculosis mắc phải tính kháng thuốc chủ yếu qua biến thể ở gen lõi hoặc vùng khởi động.
  > Owing to the clonality of their genomes and their inability to undergo lateral gene transfer, MTBC strains acquire drug resistance primarily through variants in core genes or promoters
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e088` (*) Làm giàu DNA bằng lai bắt giữ (hybrid capture) | cải thiện | Giải trình tự trực tiếp từ đờm. Kỹ thuật bắt giữ lai giúp xác định biến thể hiệu quả và chính xác, kể cả khi mẫu bị ADN người lấn át, và thu nhận được biến thể thiểu số.
  > We found that hybrid capture enables efficient and accurate variant identification, even in samples overwhelmed by human DNA, and that it can be used to recover minority variation.
  > Walter KS et al. 2026, PMID 42611044
- `p04e089` (*) Làm giàu DNA bằng lai bắt giữ (hybrid capture) | bị hạn chế bởi | Biến thể cấu trúc. Bắt giữ lai và giải trình tự khuếch đại đích chỉ thu được biến thể gần với hệ gen tham chiếu dùng để thiết kế, có thể không nhạy với đoạn chèn lớn.
  > one of the limitations of hybrid capture and amplicon sequencing is that these approaches capture variation that is closely related to the reference genome used for probe or primer design. Such approaches may not be sensitive to large insertions
  > Walter KS et al. 2026, PMID 42611044
- `p04e090` (*) Quy trình tin sinh học đã được thẩm định | phát hiện | Kháng thuốc dị thể (heteroresistance). Để phát hiện đúng các biến thể thiểu số liên quan kháng thuốc, cần dùng chế độ phát hiện tần suất thấp của MTBseq.
  > For the correct detection of resistance-associated minority variants the low frequency detection mode of MTBseq had to be employed in which the majority allele other than wild type is considered per position.
  > Kohl TA et al. 2018, PMID 30479891
- `p04e091` (*) Quy trình tin sinh học đã được thẩm định | phát hiện | Lao kháng rifampicin. So với kết quả giải trình tự Sanger, MTBseq đạt độ nhạy 100% đối với rifampicin và isoniazid.
  > Using MTBseq, we obtained a 100% sensitivity compared to Sanger sequencing results for rifampicin and isoniazid, the most important drugs for TB treatment.
  > Kohl TA et al. 2018, PMID 30479891
- `p04e094` (*) Giải trình tự toàn bộ hệ gen | tốt hơn | Kháng sinh đồ kiểu hình. So với kháng sinh đồ kiểu hình, quy trình dựa trên giải trình tự toàn bộ hệ gen rút ngắn thời gian trả kết quả từ vài tháng xuống vài ngày.
  > Compared to phenotypic DST, a WGS-based workflow offers a reduction of time-to-result from months down to days
  > Dewaele K et al. 2026, PMID 42506927
- `p04e095` (*) Độ sâu và độ bao phủ giải trình tự | liên quan với | Độ nhạy. Độ sâu giải trình tự trung bình thấp có thể cho kết quả nhạy thuốc giả, do khó phát hiện biến thể kháng thuốc chỉ có ở số ít trình tự đọc.
  > Studies of genomes with a lower average sequencing depth may result in findings of false genotypic susceptibility since resistance-associated variants in a minority of reads are less likely to be detected.
  > Dewaele K et al. 2026, PMID 42506927
- `p04e096` (*) Nhiễm chéo trong dữ liệu giải trình tự | hạn chế | Độ đặc hiệu. Nhiễm tạp hệ gen có thể gây ra kết luận dương tính giả về kháng thuốc.
  > Studies of genomes with a lower average sequencing depth may result in findings of false genotypic susceptibility since resistance-associated variants in a minority of reads are less likely to be detected. Similarly, genome contamination may cause false positive resistance calls.
  > Dewaele K et al. 2026, PMID 42506927
- `p04e097` (*) Giải trình tự toàn bộ hệ gen | phát hiện | Nhiễm chéo trong dữ liệu giải trình tự. Các chương trình ở nơi có tỷ suất mắc thấp dùng giải trình tự toàn bộ hệ gen để đánh giá khả năng nhiễm chéo phòng xét nghiệm, bên cạnh quyết định lâm sàng và xử lý ổ dịch.
  > Programs used WGS to guide clinical decision-making and outbreak management, including targeted active case finding and contact management, assessment of potential laboratory contamination events
  > Denholm JT et al. 2026, PMID 41840620
- `p04e098` (*) Giải trình tự toàn bộ hệ gen | giúp phân biệt | Tái phát và tái nhiễm. Giải trình tự toàn bộ hệ gen có giá trị y tế công cộng, gồm kháng sinh đồ kiểu gen và phân biệt lao tái phát với tái nhiễm.
  > There is multi-faceted public health value in WGS for M. tuberculosis including genome-wide mutation analysis for genotypic drug susceptibility testing (DST), strain identification, differentiation of TB relapse from re-infection
  > Denholm JT et al. 2026, PMID 41840620
- `p04e099` (*) Kháng sinh đồ kiểu hình | bị hạn chế bởi | Thời gian trả kết quả. Xét nghiệm kiểu hình có thể mất nhiều tuần đến nhiều tháng, cần cơ sở an toàn sinh học cao và bị coi là kém tin cậy với một số thuốc như pyrazinamide.
  > such phenotypic tests can take weeks to months to obtain results, require high-​level biosafety infrastructure and are considered unreliable for certain drugs (for example, pyrazinamide).
  > Meehan CJ et al. 2019, PMID 31209399
- `p04e101` (*) Giải trình tự toàn bộ hệ gen | được khuyến cáo cho | Giám sát dựa trên hệ gen. Giải trình tự toàn bộ hệ gen đã trở thành công cụ then chốt giúp cải thiện phát hiện kháng thuốc và hỗ trợ giám sát phân tử.
  > Whole-genome sequencing (WGS) has emerged as a key tool for improving drug-resistance detection and supporting molecular surveillance.
  > Baiceanu D et al. 2026, PMID 42187884
- `p04e102` (*) Cụm lây truyền theo hệ gen | bị hạn chế bởi | Ngưỡng khoảng cách SNP. Trong 28 nghiên cứu tại Trung và Đông Âu, 19 nghiên cứu phân tích lây truyền với ngưỡng SNP và phương pháp xác định cụm không đồng nhất.
  > Transmission analysis was reported in 19/28 studies, with heterogeneous single nucleotide polymorphism (SNP) thresholds and clustering methodologies.
  > Baiceanu D et al. 2026, PMID 42187884
- `p04e103` (*) Giải trình tự gen đích thế hệ mới | phát hiện | Lao kháng rifampicin. Trong phân tích gộp, giải trình tự đích đạt độ nhạy 99,1% với kháng rifampicin; độ đặc hiệu từ 93% trở lên với mọi thuốc được phân tích.
  > Sensitivity for individual drugs ranged from 76.5% (52.5–92.3%) for capreomycin to 99.1% (98.3–99.7%) for rifampicin; specificity was ≥93% for all drugs included in the analysis.
  > Schwab TC et al. 2024, PMID 38795712
- `p04e104` (*) Giải trình tự gen đích thế hệ mới | được dùng trên | Đờm. Giải trình tự đích và giải trình tự toàn bộ hệ gen trực tiếp được so sánh đối đầu trong phát hiện phức hợp M. tuberculosis từ cặn đờm, không qua nuôi cấy.
  > This study provides the first head-to-head evaluation of two next-generation, culture-free sequencing strategies for direct detection of MTBC from sputum sediments.
  > Iannucci I et al. 2026, PMID 42482138
- `p04e106` (*) Giải trình tự trực tiếp từ đờm | phát hiện | Cụm lây truyền theo hệ gen. Giải trình tự toàn bộ hệ gen trực tiếp cho phép phân tích lây truyền ở 65% mẫu và xác nhận cụm đã được phát hiện bằng giải trình tự sau nuôi cấy.
  > dWGS supported transmission analysis in 65% of samples with adequate genome coverage, confirming the cluster detected by cWGS.
  > Iannucci I et al. 2026, PMID 42482138
- `p04e107` (*) Giải trình tự gen đích thế hệ mới | sử dụng | Danh mục đột biến của WHO. Hướng dẫn WHO 2025 đặt giải trình tự đích sau xét nghiệm khuếch đại tự động ban đầu để làm kháng sinh đồ phân tử dựa trên danh mục đột biến.
  > The 2025 World Health Organization (WHO) consolidated guidelines and the operational handbook place tNGS after initial automated nucleic acid amplification tests (aNAATs) for the delivery of catalogue-linked molecular drug susceptibility testing
  > Jung S 2026, PMID 41595629
- `p04e108` (*) Giải trình tự gen đích thế hệ mới | phát hiện | Rv0678 hay mmpR5 (protein kìm hãm bơm đẩy thuốc). Xét nghiệm giải trình tự đích AmPORE-TB bao phủ 24 gen kháng thuốc, gồm các locus nitroimidazole, atpE cùng Rv0678 cho bedaquiline và clofazimine.
  > AmPORE-TB^® targets 24 resistance genes (within enrichment of ~27 gene targets, including additional species/lineage/QC targets), explicitly adds nitroimidazole pathway loci (ddn, fbiA/B/C, fgd1), and includes atpE alongside Rv0678 for BDQ/CFZ
  > Jung S 2026, PMID 41595629
- `p04e109` (*) Thể bệnh ít vi khuẩn | hạn chế | Giải trình tự gen đích thế hệ mới. Hiệu suất và khả năng trả lời theo từng thuốc của giải trình tự đích giảm ở mẫu có ít vi khuẩn.
  > The bacillary load (smear grade/Ct) sets the effective LoD for amplification and the depth needed to detect minor variants; yields and per-drug callability fall in paucibacillary samples
  > Jung S 2026, PMID 41595629
- `p04e110` (*) Hệ gen toàn thể (pangenome) | cải thiện | Gióng hàng với hệ gen tham chiếu. Hệ gen tham chiếu liên dòng, lắp ráp từ các trình tự không gióng được của 3.614 hệ gen, khôi phục nội dung di truyền không có trong H37Rv.
  > Bahk et al. (2024) developed a pan-lineage reference genome (“MtbRf”) by systematically assembling previously unmapped reads from 3,614 Mtb genomes across major lineages, recovering genetic content absent from the standard H37Rv reference.
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p04e113` (*) Chia sẻ dữ liệu giải trình tự | liên quan với | Kỳ thị. Tổng quan về chia sẻ dữ liệu hệ gen người ở các nước thu nhập thấp và trung bình ghi nhận kỳ thị và phân biệt đối xử là mối lo ngại xã hội.
  > the ethical issues identified included: informed consent, data misuse and mistrust, inequity, the social dimensions included stigma and discrimination and the legal issues include data ownership and data protection.
  > Ekusai-Sebatta D et al. 2026, PMID 42566494
- `p04e114` (*) Chia sẻ dữ liệu giải trình tự | bị hạn chế bởi | Quyền con người và công bằng y tế. Trong hợp tác nghiên cứu hệ gen người, nhà nghiên cứu ở nước thu nhập thấp và trung bình thường chịu bất bình đẳng, gồm không được ghi nhận xứng đáng.
  > researchers from low and middle income countries (LMICs) often experience inequities in collaborative research, including not being appropriately credited for their contributions
  > Ekusai-Sebatta D et al. 2026, PMID 42566494
- `p04e115` (*) Giám sát dựa trên hệ gen | bị hạn chế bởi | Chia sẻ dữ liệu giải trình tự. Nhiều nước, nhất là nơi nguồn lực hạn chế, thiếu chính sách, công cụ pháp lý hoặc hạ tầng số để trao đổi dữ liệu an toàn và đúng đạo đức.
  > Many countries, particularly in low-resource settings, lack national policies, legal instruments, or digital infrastructure to facilitate secure, standardized, and ethically sound data exchange.
  > Mboowa G 2025, PMID 41156587
- `p04e116` (*) Kho dữ liệu trình tự ENA/SRA | có chứa | Mycobacterium tuberculosis (vi khuẩn lao). Kho lưu trữ trình tự NCBI Sequence Read Archive hiện có hơn 290.000 mục dữ liệu hệ gen Mycobacterium tuberculosis.
  > the global repository of Mycobacterium tuberculosis genomic data has expanded substantially, with over 290,000 entries now available in the NCBI Sequence Read Archive (SRA)
  > Mboowa G 2025, PMID 41156587
- `p04e117` (*) Chia sẻ dữ liệu giải trình tự | cần thiết cho | Giám sát dựa trên hệ gen. Giám sát hệ gen hiệu quả phụ thuộc vào việc chia sẻ dữ liệu kịp thời, minh bạch và tương thích giữa các phòng xét nghiệm, cơ quan và quốc gia.
  > Effective genomic surveillance depends on timely, transparent, and interoperable data sharing among laboratories, institutions, and countries.
  > Mboowa G 2025, PMID 41156587
- `p04e118` (*) Mã truy cập dữ liệu trình tự | cải thiện | Chia sẻ dữ liệu giải trình tự. Mã truy cập và mã định danh đối tượng số tạo liên kết bền vững đến bộ dữ liệu; khi gắn với nhật ký truy cập, có thể giúp theo dõi lượt truy cập ban đầu.
  > Digital object identifiers and accession numbers provide unique, persistent links to data sets and, when linked to access logs, can support tracking initial data access.
  > Uberoi D et al. 2026, PMID 43115521
- `p04e119` (*) Chia sẻ dữ liệu giải trình tự | sử dụng | Siêu dữ liệu hệ gen tác nhân gây bệnh. Khi kết hợp với chuẩn siêu dữ liệu hệ gen tác nhân gây bệnh, các công cụ này có thể ghi nhận nguồn gốc và điều kiện sử dụng dữ liệu.
  > When combined with metadata standards, such as the Public Health Alliance for Genomic Epidemiology’s pathogen genomics metadata standards, these tools can record data origins and stated conditions of use.
  > Uberoi D et al. 2026, PMID 43115521
- `p04e120` (*) Nguyên tắc dữ liệu FAIR | cải thiện | Chia sẻ dữ liệu giải trình tự. Bộ nguyên tắc được cộng đồng đồng thuận được đề xuất nhằm giúp các bên dễ tìm kiếm, truy cập, tích hợp, tái sử dụng và trích dẫn dữ liệu khoa học.
  > through the definition of, and widespread support for, a minimal set of community-agreed guiding principles and practices, all stakeholders could more easily discover, access, appropriately integrate and re-use, and adequately cite
  > Wilkinson MD et al. 2016, PMID 26978244
- `p04e121` (*) Chia sẻ lợi ích từ dữ liệu | liên quan với | Quyền con người và công bằng y tế. Các khung quốc tế tìm cách bảo đảm công bằng thông qua chia sẻ lợi ích, nhưng những cơ chế này được thiết kế cho mẫu vật lý.
  > International frameworks such as the Nagoya Protocol and the World Health Organization’s (WHO) Pandemic Influenza Preparedness Framework attempt to address equity through benefit sharing. However, these mechanisms were designed for physical samples
  > Uberoi D et al. 2026, PMID 43115521
- `p04e122` (*) Giải trình tự gen đích thế hệ mới | liên quan với | Hiệu quả chi phí. Một nghiên cứu đa quốc gia cho thấy giải trình tự đích tiết kiệm chi phí ở Ấn Độ, đạt chi phí - hiệu quả ở Nam Phi và kém thuận lợi hơn ở Georgia.
  > a multi-country study of targeted next-generation sequencing (tNGS) for TB drug resistance in India, South Africa, and Georgia reported that tNGS was cost-saving and health-improving in India, cost-effective in South Africa
  > Mboowa G 2025, PMID 41156587

### Phase 06

- `p06e003` (*) Định típ IS6110-RFLP | phát hiện | Trình tự chèn IS6110. Định típ bằng đa hình chiều dài đoạn cắt giới hạn IS6110 dựa trên sự khác biệt về số lượng và vị trí trên nhiễm sắc thể của các yếu tố IS6110.
  > Restriction fragment length polymorphism targeting insertion sequence IS6110 (IS6110-RFLP), based on variability in the number and chromosomal location of IS6110 elements
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e004` (*) Định típ MIRU-VNTR | bị hạn chế bởi | Dòng 2 (Đông Á, Beijing). Bộ 24 locus MIRU-VNTR tiêu chuẩn có độ phân giải hạn chế đối với các chủng họ Beijing có quan hệ gần.
  > This is particularly evident for Beijing family strains, for which the standard 24-locus panel has limited resolution among closely related isolates.
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e005` (*) Định típ MIRU-VNTR | giúp phân biệt | Mycobacterium bovis. MIRU-VNTR phân biệt thêm 70 chủng M. bovis cùng một kiểu spoligotype SB0121 thành 44 hồ sơ khác nhau.
  > Notably, the 70 M. bovis isolates belonging to the single spoligotype SB0121 were further differentiated into 44 MIRU-VNTR profiles
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e006` (*) Giải trình tự toàn bộ hệ gen | sản xuất | Cây phát sinh chủng loại. Giải trình tự toàn bộ hệ gen phát hiện đa hình đơn nucleotide và các biến thể khác, hỗ trợ dựng cây phát sinh chủng loại tin cậy và điều tra chi tiết các vụ dịch.
  > WGS enables the identification of single nucleotide polymorphisms and other genetic variations, facilitating robust phylogenetic reconstructions, and detailed outbreak investigations.
  > Couvin D et al. 2025, PMID 40287399
- `p06e008` (*) Xác định dòng vi khuẩn dựa trên SNP | tốt hơn | Spoligotyping. Phương pháp dựa trên đa hình đơn nucleotide và giải trình tự hệ gen có độ phân giải phát sinh chủng loại cao hơn spoligotyping, vốn vẫn hữu ích để mô tả cấu trúc quần thể và so sánh dữ liệu cũ.
  > spoligotyping remains useful for describing broad MTBC population structure and for comparison with historical datasets, whereas SNP- and WGS-based approaches provide greater phylogenetic resolution
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e009` (*) Trình tự chèn IS6110 | thường gặp hơn ở | Dòng 2 (Đông Á, Beijing). Dòng 2 có số bản sao trình tự chèn trung bình cao nhất (20,24), còn cả bốn chủng dòng 7 chỉ mang một bản sao.
  > copy number ranged from 0 to 27; L2 showed the highest mean copy number (20.24), followed by L3 (16.13), whereas all four L7 isolates carried a single copy
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e010` (*) Phân dòng Beijing hiện đại | làm tăng nguy cơ | Tái phát. Trong đoàn hệ lao phổi mới có soi đờm dương tính tại Hà Nội, nhiễm phân dòng Beijing hiện đại có liên quan với tái phát, còn phân dòng Beijing cổ thì không.
  > among patients newly diagnosed with smearpositive pulmonary TB, infection with the modern Beijing sublineage was associated with recurrence, whereas infection with the ancient Beijing sublineage was not
  > Hang NTL et al. 2015, PMID 25732626
- `p06e011` (*) Lao kháng rifampicin | làm tăng nguy cơ | Điều trị thất bại. Trong một đoàn hệ tại Hà Nội, kháng rifampicin liên quan chặt chẽ với thất bại điều trị nhưng không liên quan với tái phát.
  > In the present study, RMP resistance was strongly associated with treatment failure but not with recurrence.
  > Hang NTL et al. 2015, PMID 25732626
- `p06e013` (*) Xác định dòng vi khuẩn dựa trên SNP | phát hiện | Phức hợp Mycobacterium tuberculosis. Định típ đa hình đơn nucleotide đích không cần giải trình tự toàn bộ hệ gen, bằng phân tích đường cong nóng chảy độ phân giải cao và Sanger, định típ được khoảng 95% trong 491 mẫu từ người và bò.
  > Targeted SNP typing can also be implemented without WGS: Cancino-Muñoz et al. developed polymerase chain reaction coupled with high-resolution melting analysis (PCR-HRM) and Sanger-based assays and successfully genotyped approximately 95% of 491
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e014` (*) Giải trình tự toàn bộ hệ gen | phát hiện | Dòng 8 đến 10. Năm 2024, phân tích hơn 100.000 hệ gen đã phát hiện một nhánh Trung Phi chưa từng biết, được đề xuất là M. africanum dòng 10.
  > In 2024, analysis of more than 100,000 MTBC genomes identified a previously unrecognized Central African branch proposed as MAF L10.
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e016` (*) Spoligotyping | phát hiện | Dòng 3 (Trung Á). Dòng 3 thường được nhận diện bằng dấu ấn spoligotype và MIRU-VNTR đặc trưng, vốn được dùng để định nghĩa họ Central Asian.
  > This lineage has been commonly identified by characteristic spoligotype and MIRU-VNTR signatures, which have been used in molecular epidemiology studies to define the Central Asian (CAS) family
  > Valencia-Trujillo D et al. 2026, PMID 43093074
- `p06e017` (*) Ngưỡng khoảng cách SNP | xác định | Cụm lây truyền theo hệ gen. Cụm thường được định nghĩa theo ngưỡng đa hình đơn nucleotide: các chủng khác nhau ít hơn ngưỡng được xếp vào cùng một cụm.
  > In MTB studies, clusters are often defined based on a single nucleotide polymorphism (SNP) threshold: strains with fewer SNPs than a given threshold are grouped together in the same cluster.
  > Menardo F 2022, PMID 35762734
- `p06e018` (*) Ngưỡng khoảng cách SNP | dự báo | Lây truyền gần đây. Khoảng cách trên 12 đa hình đơn nucleotide, dùng để loại trừ lây truyền gần đây, có thể hữu ích cho y tế công cộng hơn việc liên kết ca bệnh ở mức 5 trở xuống.
  > Public health teams could derive more benefit from ruling out recent transmission (>12 SNPs) than they do from relating cases to each other by five or fewer SNPs
  > Walker TM et al. 2013, PMID 23158499
- `p06e020` (*) Quy trình tin sinh học đã được thẩm định | ảnh hưởng đến | Cụm lây truyền theo hệ gen. Trong một vụ dịch, 80,7% cặp mẫu có khoảng cách dưới 5 đa hình đơn nucleotide với một quy trình tin sinh học, nhưng dưới 0,5% với hai quy trình khác.
  > with variants identified by pipeline A, 80.7 % of sample comparisons fell below a 5-SNP threshold of potential recent transmission whereas with variants identified by pipelines C and D, less than 0.5 % of comparisons did
  > Walter KS et al. 2020, PMID 32735210
- `p06e021` (*) Đồng hồ phân tử | ảnh hưởng đến | Ngưỡng khoảng cách SNP. Ước tính điểm gợi ý dòng 1 tiến hóa nhanh hơn gấp đôi dòng 4: sau mười năm phân kỳ, khác biệt kỳ vọng là 12 so với 5 đa hình đơn nucleotide.
  > The point estimates indicate that the clock rate of L1 is more than double the clock rate of L4: two average L1 strains are expected to differ by 12 SNPs after ten years of divergence, while two average L4 strains will differ by 5 SNPs
  > Menardo F et al. 2019, PMID 31513651
- `p06e022` (*) Phân cụm lây truyền theo xác suất | tốt hơn | Ngưỡng khoảng cách SNP. Trong mô phỏng, phương pháp xác suất dựa trên số lần lây truyền xác định lây truyền trực tiếp tốt hơn dùng ngưỡng đa hình đơn nucleotide.
  > Simulation results indicate that our transmission-based method is better in identifying direct transmissions than a SNP threshold
  > Stimson J et al. 2019, PMID 30690464
- `p06e024` Xét nghiệm giải phóng interferon gamma (IGRA) | bỏ sót | Lây truyền gần đây. Cả phản ứng da tuberculin lẫn xét nghiệm giải phóng interferon gamma đều không phân biệt được nhiễm mới hay cũ, nên không xác nhận được mối liên kết lây truyền ở nơi gánh nặng cao.
  > Neither TST nor IGRA can distinguish recent versus remote infection,43 and thus cannot confirm transmission links between index cases and contacts in high-burden contexts.
  > Brown TS et al. 2026, PMID 42134384
- `p06e025` Đồng hồ phân tử | sử dụng | Tốc độ đột biến. Phân tích gộp ước tính chủng lâm sàng tích lũy 0,55 đa hình đơn nucleotide mỗi năm (khoảng dự đoán 95%: 0,12 đến 0,98), thấp hơn 1,14 ở chủng mô hình.
  > Clinical strains had a mutation rate of 0.55 SNPs per year (95% CI: 0.45–0.65; 95% PI: 0.12–0.98), while model strains showed a higher rate of 1.14 SNPs per year
  > Wang JL et al. 2025, PMID 40584032
- `p06e026` Thu mẫu không đầy đủ | ảnh hưởng đến | Cụm lây truyền theo hệ gen. Tỷ lệ phân cụm và chiều dài nhánh tận thay đổi theo mật độ lấy mẫu và tốc độ đồng hồ phân tử, nên cần thận trọng khi so sánh giữa các dòng hoặc địa điểm.
  > Both clustering rates and terminal branch lengths vary with the molecular clock rate and sampling density, which implies that care should be taken when comparing them across MTBC lineages or study locations
  > Goig GA et al. 2025, PMID 40133503
- `p06e027` Động học phát sinh chủng loại (phylodynamics) | đo lường | Lây truyền qua không khí. Phương pháp động học phát sinh chủng loại khai thác được động lực lây truyền trong quá khứ, gồm tốc độ lây truyền và số sinh sản hiệu dụng.
  > such methods can efficiently and accurately extract information about past transmission dynamics, including the transmission rate as well as the effective reproductive number
  > Goig GA et al. 2025, PMID 40133503
- `p06e028` Động học phát sinh chủng loại (phylodynamics) | sử dụng | Cây phát sinh chủng loại. Phương pháp động học phát sinh chủng loại dựa vào thời điểm phân nhánh trên cây phát sinh chủng loại để suy ra động lực lây truyền trong quá khứ.
  > Based on the timing of the branching events in the phylogenetic tree, such methods can efficiently and accurately extract information about past transmission dynamics
  > Goig GA et al. 2025, PMID 40133503
- `p06e030` Lắp ráp hệ gen | phát hiện | Họ gen PE/PPE. Hệ gen hoàn chỉnh cho thấy trung vị thêm 312 đa hình đơn nucleotide mỗi cặp so với ánh xạ đoạn đọc ngắn, tập trung ở các điểm nóng, nhất là họ gen PE/PPE.
  > Complete genomes uncover a median of 312 (−1 to 792) additional SNPs per pairwise comparison, revealing an estimated evolutionary rate 1.44-fold higher than that inferred from short-read mapping. This diversity is concentrated in discrete hotspots, particularly within the pe/ppe gene family
  > García-Marín AM et al. 2026, PMID 42251028
- `p06e031` Chuyển đổi gen (gene conversion) | liên quan với | Họ gen PE/PPE. Chuyển đổi gen (gene conversion) là động lực chính tạo đa dạng nucleotide trong họ gen PE/PPE.
  > particularly within the pe/ppe gene family, where gene conversion is a major driver of nucleotide diversity
  > García-Marín AM et al. 2026, PMID 42251028
- `p06e032` Lắp ráp hệ gen | ảnh hưởng đến | Cụm lây truyền theo hệ gen. Phân tích hệ gen hoàn chỉnh cung cấp thêm thông tin so với ánh xạ đoạn đọc ngắn ở 15 trong 24 cụm lây truyền (62%).
  > Complete genome analysis revealed more information in 15/24 (62%) of the clusters, while 9/24 (38%) remained unchanged.
  > García-Marín AM et al. 2026, PMID 42251028
- `p06e033` Gióng hàng với hệ gen tham chiếu | ảnh hưởng đến | Cụm lây truyền theo hệ gen. Đổi hệ gen tham chiếu từ H37Rv sang hệ gen dòng 2 làm số cụm theo ngưỡng 5 đa hình đơn nucleotide giảm từ 285 xuống 273, chênh lệch lớn hơn ở ngưỡng cao hơn.
  > transmission clusters defined by a 5-SNP threshold decreased from 285 (H37Rv_ref) to 273 (A2018772), with the divergence widening at higher thresholds
  > Chen H et al. 2026, PMID 42224013
- `p06e034` Vùng khác biệt (region of difference) | giúp phân biệt | Phức hợp Mycobacterium tuberculosis. Mất đoạn các vùng hệ gen TbD1 và RD9 đã được dùng để phân loại các dòng của phức hợp M. tuberculosis.
  > The deletions of the genomic regions known as TbD1 and RD9 that have been used to classify the different MTBC lineages are indicated.
  > Goig GA et al. 2025, PMID 40133503
- `p06e035` Ức chế biểu hiện gen bằng CRISPR (CRISPRi) | phát hiện | whiB7 (gen điều hòa kháng kháng sinh). Sàng lọc can thiệp CRISPR kết hợp so sánh hệ gen xác định whiB7, yếu tố kháng thuốc dường như bị bất hoạt ở một phân dòng thuộc dòng 1 tại Đông Nam Á.
  > Another approach combining a CRISPRi drug screening platform with comparative genomics of clinical isolates identified an antibiotic resistance factor, whiB7, that appears to be inactivated in an entire L1 sub-lineage prevalent in southeast Asia
  > Sweeney MI et al. 2025, PMID 40019877
- `p06e036` Phân tích không gian (địa lý) ca bệnh | sử dụng | Giải trình tự toàn bộ hệ gen. Trong năm năm qua, giải trình tự toàn bộ hệ gen đã thay thế phần lớn các kỹ thuật định kiểu cũ để đánh giá quan hệ giữa các dòng vi khuẩn và suy luận lây truyền.
  > Over the past 5 years, genotyping methods such as RFLP, MIRU-VNTR, and spoligotyping have largely been replaced by WGS for characterising pathogen relatedness and inferring transmission
  > Lan Y et al. 2025, PMID 40228509
- `p06e037` Thu mẫu không đầy đủ | hạn chế | Cụm lây truyền theo hệ gen. Lấy mẫu không đầy đủ mạng lưới lây truyền là thách thức chính làm hạn chế việc suy luận lây truyền.
  > A key challenge that limits transmission inference relates to incomplete sampling of transmission networks.
  > Lan Y et al. 2025, PMID 40228509
- `p06e038` Lao chẩn đoán lâm sàng, không có bằng chứng vi khuẩn học | hạn chế | Giải trình tự toàn bộ hệ gen. Khoảng 40% ca lao được báo cáo trên toàn cầu không có xác nhận vi sinh, nên thường không có chủng phân lập để giải trình tự.
  > a substantial proportion (approximately 40% globally) of notified tuberculosis cases are diagnosed without microbiological confirmation; thus, isolates of M tuberculosis infections are often unavailable for sequencing.
  > Lan Y et al. 2025, PMID 40228509
- `p06e039` Hiện tượng siêu lây nhiễm | gây ra | Ổ dịch lao. Một số ít người lây truyền mạnh có thể gây nhiều ca nhiễm thứ phát, và nhiều vụ dịch lao lớn được truy về chỉ vài ca nguồn.
  > First, a small number of highly effective transmitters can generate large numbers of secondary infections, and many large tuberculosis outbreaks have been traced to just a few source cases.
  > Brown TS et al. 2026, PMID 42134384
- `p06e040` Hiện tượng siêu lây nhiễm | liên quan với | Cụm lây truyền theo hệ gen. Do chỉ một thiểu số cá nhân gây lây truyền tiếp, số ca thứ phát và kích thước cụm xác định theo di truyền phân bố rất lệch.
  > Thus, a minority of individuals are responsible for onward transmission, resulting in highly skewed distributions of secondary case numbers observed in contact tracing studies31 and cluster sizes observed in molecular epidemiology studies (defined by genetic similarity among clinical isolates)
  > Brown TS et al. 2026, PMID 42134384
- `p06e041` Khả năng lây nhiễm của người bệnh | thúc đẩy | Hiện tượng siêu lây nhiễm. Người có tính lây cao, thời gian lây kéo dài và mạng tiếp xúc rộng còn lây cho nhiều người ngoài hộ gia đình, tạo nên hiện tượng siêu lây truyền.
  > effective transmitters who are highly infectious, have infectious tuberculosis for longer durations, and have more extensive social contact networks will also infect many non-household contacts (who might substantially outnumber available contacts in the household), yielding the excess of secondary infections that defines superspreading.
  > Brown TS et al. 2026, PMID 42134384
- `p06e042` Mô hình chuột lang | đo lường | Khả năng lây nhiễm của người bệnh. Trong nghiên cứu phơi nhiễm không khí trên chuột lang, một người bệnh lao thanh quản đã lây cho 15 con trong một tháng.
  > including one “remarkably infectious” patient with laryngeal tuberculosis who infected 15 exposed guinea pigs in a single month.
  > Brown TS et al. 2026, PMID 42134384
- `p06e043` Phân tích không gian (địa lý) ca bệnh | đo lường | Cụm lây truyền theo hệ gen. Các nghiên cứu kết hợp không gian và hệ gen xem xét phân bố địa lý của ca bệnh, cụm lây truyền và sự tồn tại của cụm tập trung theo không gian.
  > The included studies addressed four primary research questions: how are tuberculosis cases and M tuberculosis transmission clusters geographically distributed; do spatially concentrated M tuberculosis clusters exist
  > Lan Y et al. 2025, PMID 40228509
- `p06e045` Thời gian theo dõi sau điều trị | liên quan với | Tái phát và tái nhiễm. Khi theo dõi từ hai năm trở lên, tỷ lệ tái nhiễm gộp tăng lên 34%; theo dõi ngắn hơn đi kèm tỷ lệ tái nhiễm quan sát được thấp hơn.
  > when follow-up was extended to ≥2 years, the proportion increased to 34% (95%CI 26–42%), with an adjusted OR of 1.94. Shorter follow-up was associated with a nearly 12% lower observed proportion of exogenous reinfection.
  > Zhou S et al. 2026, PMID 43093020
- `p06e046` Ngưỡng khoảng cách SNP | xác định | Lây truyền gần đây. Trong một đoàn hệ tại Lima, lây truyền trong hộ gia đình được định nghĩa là khoảng cách di truyền không quá 12 đa hình đơn nucleotide (SNP) giữa hai chủng ghép cặp.
  > We defined index–HHC patient pairs as resulting from within-household transmission when the genetic distance between their Mtb isolates was ≤12 single nucleotide polymorphisms (SNPs).
  > Huang CC et al. 2026, PMID 41964650
- `p06e047` Tiếp xúc trong hộ gia đình | liên quan với | Lây truyền gần đây. Ở nơi tỷ lệ mắc không quá 250/100.000, phần lớn cặp ca chỉ điểm và người tiếp xúc hộ gia đình trùng khớp di truyền, gợi ý lây trong hộ chiếm ưu thế.
  > we found that in settings with TB incidence ≤250 cases per 100 000 person-years, the majority of index–household contact patient pairs are genetically matched regardless of the genotyping method employed, suggesting within-household transmission predominates at low to moderate TB incidence.
  > Huang CC et al. 2026, PMID 41964650
- `p06e048` Giải trình tự toàn bộ hệ gen | đo lường | Lây truyền qua không khí. Suy luận trực tiếp các sự kiện lây truyền từ hệ gen cho phép đánh giá đóng góp của người không triệu chứng vào lây truyền ở cấp quần thể.
  > This study advances previous work by moving beyond cross-sectional, infection-based contact studies to direct genomic inference of transmission events, enabling assessment of asymptomatic contribution to M tuberculosis transmission at the population level.
  > da Silva KE et al. 2026, PMID 42276094
- `p06e049` Giải trình tự toàn bộ hệ gen | đo lường | Cụm lây truyền theo hệ gen. Trong phân tích hệ gen, một sự kiện lây truyền có liên kết được định nghĩa khi hai chủng ghép cặp khác nhau không quá 12 đa hình đơn nucleotide (SNP).
  > In the WGS analysis, a genetically linked transmission event was defined as a genetic distance of ≤12 SNPs between Mtb isolates from the index–HHC pair
  > Huang CC et al. 2026, PMID 41964650
- `p06e050` Nhiễm trùng mắc phải tại cộng đồng | hạn chế | Tiếp xúc trong hộ gia đình. Nhiễm mắc phải trong cộng đồng có thể làm sai giả định người tiếp xúc hộ gia đình bị lây từ ca chỉ điểm, gây sai lệch kết quả nghiên cứu.
  > These studies typically assume that household contacts (HHCs) who develop TB disease were infected by the identified index patient. However, community-acquired infections may challenge this assumption, potentially biasing findings.
  > Huang CC et al. 2026, PMID 41964650
- `p06e051` Phân tích không gian (địa lý) ca bệnh | đo lường | Lây truyền qua không khí. Tiến bộ trong giải trình tự tác nhân gây bệnh và phân tích không gian mở ra cơ hội lập bản đồ lây truyền lao chính xác hơn.
  > Advances in pathogen sequencing and spatial analysis have created new opportunities to map M tuberculosis transmission patterns more precisely.
  > Lan Y et al. 2025, PMID 40228509
- `p06e052` Phân tích không gian (địa lý) ca bệnh | sử dụng | Điều tra người tiếp xúc. Đa số nghiên cứu không gian - hệ gen dùng ca phát hiện thụ động, nhưng 34 nghiên cứu còn đưa vào ca tìm được qua điều tra tiếp xúc.
  > Although most studies included patients with tuberculosis detected through passive surveillance (eg, registered cases at health-care facilities), 34 studies incorporated cases identified through contact tracing.
  > Lan Y et al. 2025, PMID 40228509
- `p06e054` Môi trường trại giam | liên quan với | Cụm lây truyền theo hệ gen. Tại Mato Grosso do Sul, việc thuộc cụm hệ gen thường gặp hơn ở người đang hoặc từng bị giam giữ so với người trong cộng đồng.
  > Clustering was more frequent among individuals who were incarcerated (938 [83·8%] of 1120) and those with a history of incarceration (88 [75·9%] of 116) than among individuals in the community (722 [71·1%] of 1016)
  > da Silva KE et al. 2026, PMID 42276094
- `p06e055` Môi trường trại giam | thúc đẩy | Lây truyền qua không khí. Hơn 70% ca lao cộng đồng liên kết di truyền với các cụm có người bị giam giữ, ủng hộ vai trò nhà tù là nơi khuếch đại lây lan.
  > A previous study from Mato Grosso do Sul found that more than 70% of community tuberculosis cases were genetically linked to clusters that included individuals who were incarcerated, further supporting prisons as amplification points for tuberculosis spread.
  > da Silva KE et al. 2026, PMID 42276094
- `p06e056` Cây phát sinh chủng loại | đo lường | Lây truyền gần đây. Các chủng từ nhà tù và cộng đồng xen kẽ trên cây phát sinh chủng loại, gợi ý lây truyền gần đây và đang tiếp diễn giữa hai môi trường.
  > Isolates from individuals who were incarcerated and those who were not incarcerated were interspersed throughout the phylogenetic tree and did not form distinct clades, suggesting recent and ongoing transmission between prison and community settings.
  > da Silva KE et al. 2026, PMID 42276094
- `p06e057` Phát hiện ca bệnh chủ động | sử dụng | Xpert MTB/RIF. Sàng lọc tại nhà tù không phụ thuộc triệu chứng gồm hỏi triệu chứng, chụp X-quang ngực, xét nghiệm đờm bằng Xpert MTB/RIF và nuôi cấy nếu Xpert dương tính.
  > Screening procedures included symptom assessment using a standardised questionnaire (appendix 1 pp 21–23), chest radiography, and sputum testing using Xpert MTB/RIF, with culture performed for Xpert-positive samples (appendix 1 p 3).
  > da Silva KE et al. 2026, PMID 42276094
- `p06e058` Phát hiện ca bệnh chủ động | sử dụng | X-quang ngực. Trong chương trình sàng lọc tại nhà tù, mọi người bị giam giữ đều được sàng lọc bất kể triệu chứng, trong đó có chụp X-quang ngực.
  > Within these facilities, all individuals who were incarcerated were screened irrespective of symptoms. Screening procedures included symptom assessment using a standardised questionnaire (appendix 1 pp 21–23), chest radiography
  > da Silva KE et al. 2026, PMID 42276094
- `p06e059` Kháng thuốc tiên phát do lây truyền | gây ra | Lao kháng thuốc. Ít nhất 60% ca lao kháng thuốc được cho là do lây truyền tiên phát chủng đã kháng, không phải mắc phải trong quá trình điều trị.
  > At least 60% of DR-TB cases are thought to result from primary transmission (bacteria already drug-resistant at the time of infection), rather than being acquired during treatment of initially drug-susceptible TB
  > Yapa HM et al. 2025, PMID 41186421
- `p06e060` Kiểm soát lây nhiễm lao | làm giảm | Lây truyền qua không khí. Tại hộ gia đình, cơ sở y tế và nơi tập trung đông người, biện pháp phòng ngừa và kiểm soát nhiễm khuẩn có thể giảm lây truyền, bảo vệ người tiếp xúc dễ tổn thương.
  > Within household, healthcare facility, and congregate settings, infection prevention and control measures can reduce transmission and protect vulnerable contacts.
  > Yapa HM et al. 2025, PMID 41186421
- `p06e061` Điều trị lao hiệu quả | làm giảm | Khả năng lây nhiễm của người bệnh. Sau khi chẩn đoán lao kháng thuốc, điều trị hiệu quả sớm có lợi cho người bệnh và làm họ không còn khả năng lây.
  > Following the diagnosis of DR-TB, prompt initiation of effective therapy will not only benefit individuals with TB but also render them non-infectious
  > Yapa HM et al. 2025, PMID 41186421
- `p06e062` Sàng lọc lao | làm giảm | Tỷ lệ mắc lao mới. Ở nơi lưu hành cao, sàng lọc toàn cộng đồng đã được chứng minh làm giảm lây truyền trong cộng đồng và tỷ lệ mắc lao.
  > In high-prevalence settings, community-wide screening has been shown to reduce community transmission and incidence of TB
  > Yapa HM et al. 2025, PMID 41186421
- `p06e063` Lao kháng thuốc | gây ra | Bệnh phổi sau lao. Lao kháng thuốc gây tàn tật đáng kể sau mắc bệnh, đặc biệt là bệnh phổi mạn tính, ảnh hưởng đến chất lượng sống.
  > The review also shows that DR-TB causes significant post-disease disability, particularly chronic lung disease, impacting quality of life.
  > Yapa HM et al. 2025, PMID 41186421
- `p06e064` Đột biến bù trừ | ảnh hưởng đến | Lây truyền qua không khí. Ảnh hưởng của đột biến kháng thuốc lên khả năng lây truyền có thể thay đổi, do một đột biến đơn lẻ hoặc nhiều đột biến tương tác, gồm cả đột biến bù trừ.
  > other studies have demonstrated that the impact of resistance mutations
  > Yapa HM et al. 2025, PMID 41186421
- `p06e065` Dòng 2 (Đông Á, Beijing) | thường gặp hơn ở | Khu vực Tây Thái Bình Dương. Tỷ lệ dòng Beijing khác biệt đáng kể giữa các khu vực của Tổ chức Y tế Thế giới, cao nhất ở Tây Thái Bình Dương (63%), thấp nhất ở Đông Địa Trung Hải (6%).
  > Prevalence varied significantly by WHO region, being highest in the Western Pacific (63%) and lowest in the Eastern Mediterranean (6%).
  > Yang R et al. 2026, PMID 42815830
- `p06e068` Phân dòng Beijing cổ | liên quan với | Lao kháng isoniazid. Tại Hà Nội, tỷ lệ kháng isoniazid và streptomycin cao hơn ở người bệnh nhiễm chủng Beijing cổ so với chủng Beijing hiện đại.
  > the prevalence of INH and SM resistance was higher among patients infected with ancient Beijing strains than among those infected with modern Beijing strains
  > Hang NTL et al. 2015, PMID 25732626
- `p06e069` Lao kháng rifampicin | liên quan với | Điều trị thất bại. Ở người bệnh mới được chẩn đoán tại Hà Nội, kháng rifampicin có liên quan với thất bại điều trị (tỷ số chênh hiệu chỉnh 6,64).
  > Rifampicin resistance was associated with treatment failure {adjusted odds ratio ¼ 6.64 [95% confidence interval (CI), 1.48e29.73]}.
  > Hang NTL et al. 2015, PMID 25732626
- `p06e070` Phân dòng 4.2.2.2 | liên quan với | Lao kháng thuốc. Tại miền đông Ethiopia, phân dòng L4.2.2.2 liên quan chặt chẽ với kháng thuốc và phân cụm hệ gen phù hợp với lây truyền gần đây.
  > The findings confirm the dominance of lineage 4, particularly sub-lineage L4.2.2.2, and demonstrate its strong association with drug resistance and genomic clustering compatible with recent transmission.
  > Abdela MG et al. 2026, PMID 43147054
- `p06e071` Giải trình tự toàn bộ hệ gen | phát hiện | Lao kháng rifampicin. Tại miền đông Ethiopia, giải trình tự toàn bộ hệ gen phù hợp rất cao với kháng sinh đồ kiểu hình đối với kháng rifampicin và isoniazid.
  > Importantly, the study shows excellent concordance between WGS and phenotypic testing for rifampicin and isoniazid resistance, supporting the utility of WGS for rapid and accurate drug-resistance prediction.
  > Abdela MG et al. 2026, PMID 43147054
- `p06e073` Mycobacterium tuberculosis (vi khuẩn lao) | liên quan với | Tốc độ đột biến. Dòng vi khuẩn Mycobacterium tuberculosis lâm sàng có tốc độ đột biến dưới 1 biến thể đơn nucleotide mỗi hệ gen mỗi năm, cho thấy sự ổn định tiến hóa trong bối cảnh lâm sàng.
  > The mutation rate of clinical M. tb strains is below 1 SNP per genome per year, indicating evolutionary stability in clinical settings.
  > Wang JL et al. 2025, PMID 40584032
- `p06e074` Lây truyền qua không khí | không cho thấy tác động lên | Tốc độ đột biến. Tốc độ đột biến không khác biệt có ý nghĩa giữa các sự kiện lây truyền và các trường hợp tái hoạt động hoặc mắc một đợt (p = 0,497).
  > Mutation rates did not significantly differ between transmission events and reactivation or single episodes (p = 0.497).
  > Wang JL et al. 2025, PMID 40584032
- `p06e075` Tốc độ đột biến | giúp phân biệt | Lây truyền gần đây. Ước tính chính xác tốc độ đột biến sẽ hỗ trợ xây dựng tiêu chí phân biệt tái hoạt động với mới nhiễm, có tính đến khoảng thời gian giữa các chủng phân lập.
  > Most importantly, this precise mutation rate estimate will aid in establishing criteria for distinguishing reactivation from recent infection, accounting for the interval between isolates.
  > Wang JL et al. 2025, PMID 40584032
- `p06e076` Xác định biến thể | ảnh hưởng đến | Tốc độ đột biến. Khác biệt về công nghệ giải trình tự, quy trình tin sinh, hệ gen tham chiếu và ngưỡng gọi biến thể có thể ảnh hưởng đến việc phát hiện biến thể, làm tốc độ đột biến được báo cáo khác nhau.
  > differences in sequencing technologies, bioinformatics pipelines, reference genomes, and variant-calling thresholds across studies can influence the sensitivity and specificity of SNP detection, leading to variability in reported mutation rates.
  > Wang JL et al. 2025, PMID 40584032
- `p06e079` Động học phát sinh chủng loại (phylodynamics) | sử dụng | Giải trình tự toàn bộ hệ gen. Phân tích động học phát sinh loài (phylodynamics) có thể suy luận sự kiện lây truyền bằng cách kết hợp dữ liệu giải trình tự toàn hệ gen, dữ liệu dịch tễ và động học bệnh như khoảng cách thế hệ ca bệnh.
  > to infer transmission events by combining WGS data, epidemiological data, and information on disease dynamics such as the serial interval
  > Van der Roest BR et al. 2025, PMID 40155671
- `p06e084` Phát hiện ca bệnh chủ động | sử dụng | Giải trình tự toàn bộ hệ gen. Các chương trình được khảo sát dùng giải trình tự toàn hệ gen để định hướng quyết định lâm sàng và xử lý bùng phát, gồm phát hiện chủ động ca bệnh có trọng điểm và quản lý người tiếp xúc.
  > Programs used WGS to guide clinical decision-making and outbreak management, including targeted active case finding and contact management
  > Denholm JT et al. 2026, PMID 41840620
- `p06e086` Dữ liệu dịch tễ về người tiếp xúc | cần thiết cho | Giám sát dựa trên hệ gen. Dùng giải trình tự toàn hệ gen để giám sát đòi hỏi tỷ lệ ca bệnh được giải trình tự đủ cao, triển khai nhiều năm và lồng ghép với điều tra dịch tễ thông thường.
  > Several conditions need to be met to use WGS for epidemiological surveillance, including sufficiently high percentage of cases sequenced, sustained implementation over multiple years, and integration with conventional epidemiological investigations.
  > Commiesie E et al. 2026, PMID 43032806
- `p06e087` Cụm lây truyền theo hệ gen | liên quan với | Lây truyền gần đây. Các cụm hệ gen lớn cho thấy lây truyền đang tiếp diễn và có thể định hướng biện pháp kiểm soát có trọng điểm.
  > Large clusters are of particular public health concern because they indicate ongoing transmission and can guide targeted control measures.
  > Commiesie E et al. 2026, PMID 43032806
- `p06e088` Dữ liệu dịch tễ về người tiếp xúc | liên quan với | Cụm lây truyền theo hệ gen. Tại Suriname, 37 trong 42 cặp có liên hệ dịch tễ (88%) thuộc cùng cụm hệ gen, còn 5 cặp (12%) khác cụm.
  > Of these 42 epidemiological linked pairs, 37 (88%) had identical WGS profiles (same cluster), whereas 5 (12%) showed discordant profiles (different cluster).
  > Commiesie E et al. 2026, PMID 43032806
- `p06e089` Giám sát dựa trên hệ gen | bị hạn chế bởi | Thời gian trả kết quả. Giải trình tự tập trung gây chậm vận chuyển mẫu và kéo dài thời gian trả kết quả, làm giảm tính kịp thời và giá trị của dữ liệu hệ gen trong giám sát lao.
  > This centralization contributes to logistical bottlenecks, including delays in sample transport, prolonged turnaround times, and fragmented data workflows, all of which compromise the timeliness and public health utility of genomic data for TB surveillance
  > Mboowa G 2025, PMID 41156587

### Phase 07

- `p07e002` Giải trình tự gen đích thế hệ mới | phát hiện | Lao kháng isoniazid. Trong phân tích gộp, ước tính điểm độ nhạy của giải trình tự nhắm đích đối với kháng isoniazid, rifampicin và ethambutol đều trên 95%.
  > The point estimate of the combined sensitivity was above 95% for INH, RIF and EMB, with a combined sensitivity estimate for RIF resistance of 99.1% (98.3–99.7%).
  > Schwab TC et al. 2024, PMID 38795712
- `p07e004` Giải trình tự gen đích thế hệ mới | làm giảm | Thời gian trả kết quả. Tại một phòng xét nghiệm, kết quả giải trình tự nhắm đích cho 20 kháng sinh có thể có sau năm ngày nhận mẫu, nhanh hơn nhiều so với xét nghiệm phụ thuộc nuôi cấy.
  > results for tNGS-based gDST for the full panel of 20 antibiotics may be available in five days after the sample reception. This highly contrasts the time required for pDST and WGS-based gDST
  > Rosendal E et al. 2026, PMID 41631669
- `p07e008` Rv0678 hay mmpR5 (protein kìm hãm bơm đẩy thuốc) | liên quan với | Kháng thuốc mức ranh giới. Các biến thể Rv0678 phổ biến khiến có thể gặp kiểu gen dương tính nhưng kiểu hình ở mức ranh giới với bedaquiline và clofazimine, cần làm thêm kháng sinh đồ kiểu hình.
  > On the BDQ/CFZ axis, prevalent Rv0678 variants make genotype-positive/phenotype-borderline patterns expected; reports should pair confidence tiers with pDST follow-up
  > Jung S 2026, PMID 41595629
- `p07e009` Giải trình tự nanopore | phát hiện | Mycobacterium tuberculosis (vi khuẩn lao). Trong phân tích gộp, thiết bị nanopore GridION phát hiện Mycobacterium tuberculosis với độ nhạy 88,61% và độ đặc hiệu 93,18%.
  > studies for MTB detection used GridION only while those for DST profile used MinION only. Our results indicate that GridION device has high sensitivity [88.61%; 95% CI (83.81–92.12%)] and specificity [93.18%; 95% CI (85.32–96.98%)]
  > Carandang THDC et al. 2025, PMID 40185766
- `p07e010` Giải trình tự nanopore | phát hiện | Lao kháng rifampicin. Trong phân tích gộp, MinION phát hiện rất tốt kháng pyrazinamide và rifampicin nhưng kém hơn đối với kháng isoniazid và ethambutol.
  > Based on DOR and AUC, the MinION excelled in detecting pyrazinamide and rifampicin resistance; however, it underperformed in detecting isoniazid and ethambutol resistance.
  > Carandang THDC et al. 2025, PMID 40185766
- `p07e013` Giải trình tự nanopore | bị hạn chế bởi | Kháng thuốc dị thể (heteroresistance). Ứng dụng lâm sàng của giải trình tự nanopore phải lưu ý độ sâu không đồng đều trên bệnh phẩm trực tiếp và hạn chế phát hiện biến thể ở quần thể tần số thấp hoặc hỗn hợp.
  > uneven depth in direct clinical specimens, and variant-calling limits in low-frequency or mixed populations.
  > Wang M 2026, PMID 42351509
- `p07e014` Giải trình tự metagenomic (mNGS) | được khuyến cáo cho | Lao ngoài phổi, lao lan tỏa. Giải trình tự metagenomic bằng nanopore hữu ích nhất để hỗ trợ chẩn đoán các trường hợp bệnh phổi và ngoài phổi chưa rõ, nhất là khi xét nghiệm đầu tay âm tính hoặc bất đồng.
  > Nanopore mNGS is most useful for broad organism detection and diagnostic rescue in unresolved pulmonary and extrapulmonary presentations, particularly when first-line testing is negative, discordant, low-yield
  > Wang M 2026, PMID 42351509
- `p07e015` Giải trình tự nanopore | bị hạn chế bởi | Nhiễm chéo trong dữ liệu giải trình tự. Việc triển khai nanopore thường bị hạn chế bởi biến thiên tiền phân tích, kiểm soát tạp nhiễm, nhiễu từ DNA vật chủ, tin sinh học thiếu nhất quán và năng lực nhân sự có hạn.
  > Common implementation constraints include pre-analytical variation, contamination control, host-background interference, inconsistent bioinformatics, and limited workforce capacity.
  > Wang M 2026, PMID 42351509
- `p07e016` Danh mục đột biến của WHO | bị hạn chế bởi | Quy tắc đối với đột biến mất chức năng. Quy tắc mất chức năng của danh mục đột biến đã báo kháng thuốc đối với một đoạn mất ở vùng lặp nối tiếp phía sau fbiC, vốn không được cho là ảnh hưởng đến trình tự mã hoá.
  > this deletion triggers a loss-of-function rule resulting in a “Resistant” call. However, this region corresponds to a tandem repeat downstream of fbiC, and the deletion is not expected to affect the primary coding sequence
  > Baker CS et al. 2026, PMID 42622428
- `p07e017` Giải trình tự đoạn đọc ngắn (Illumina) | bị hạn chế bởi | Họ gen PE/PPE. Hệ gen lắp ráp từ dữ liệu Illumina thường đứt đoạn tại các cụm gen PE/PPE và vị trí chèn IS6110, tạo ra các gen bị cụt giả.
  > Illumina-based assemblies frequently break at PE/PPE gene clusters and IS6110 insertion sites, creating artificial gene truncations
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p07e019` Họ gen PE/PPE | thuộc về | Phức hợp Mycobacterium tuberculosis. Khoảng 10% trình tự mã hoá trong hệ gen phức hợp Mycobacterium tuberculosis thuộc các họ gen PE và PPE có tính lặp và đa hình.
  > About 10% of the coding sequences of the MTBC genome are composed of repetitive polymorphic sequences known as the PE (Proline-Glutamic acid) and PPE (Proline-Proline-Glutamic acid) families
  > Behruznia M et al. 2025, PMID 40910469
- `p07e020` Lắp ráp hệ gen | ảnh hưởng đến | Hệ gen phụ (accessory genome). Hệ gen lắp ráp dạng nháp dễ có sai sót, có thể làm tăng giả ước tính hệ gen phụ và che khuất thành phần gen thực.
  > Draft assemblies are prone to fragmentation, misassembly, and annotation artifacts, which can artificially inflate estimates of accessory genomes and obscure the accurate gene content
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p07e021` Quy trình tin sinh học đã được thẩm định | ảnh hưởng đến | Hệ gen toàn thể (pangenome). Tranh luận hệ gen toàn thể (pangenome) là mở hay đóng chủ yếu do khác biệt về quy trình tin sinh học, tiêu chí hệ gen lõi và bộ dữ liệu.
  > Significant controversy regarding its classification as open or closed arises primarily from differences in computational pipelines (Roary, BPGA, Panaroo), core genome inclusion criteria (95%–100% presence), and dataset composition
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p07e022` Vùng khác biệt (region of difference) | ảnh hưởng đến | Hệ gen phụ (accessory genome). Hệ gen phụ của phức hợp Mycobacterium tuberculosis được xác định là kết quả của quá trình thu gọn hệ gen qua các đoạn mất phân ly và hội tụ.
  > The accessory genome was identified to be a product of genome reduction, showing both divergent and convergent deletions.
  > Behruznia M et al. 2025, PMID 40910469
- `p07e023` Hệ gen toàn thể (pangenome) | bị hạn chế bởi | Tiến hóa theo dòng, không có chuyển gen ngang. Cấu trúc quần thể dòng vô tính và cơ chế đa dạng hoá hạn chế của M. tuberculosis khiến ước tính hệ gen toàn thể (pangenome) đặc biệt dễ bị sai số kỹ thuật.
  > The species’ clonal population structure and restricted genetic diversification mechanisms render pangenome estimates particularly vulnerable to technical artifacts
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p07e024` Họ gen PE/PPE | ảnh hưởng đến | Hệ gen phụ (accessory genome). Sai sót khi phân cụm ở các vùng lặp, gồm họ gen PE/PPE, có xu hướng làm tăng giả kích thước hệ gen phụ.
  > and the PE/PPE gene family. Clustering algorithms struggle to accurately identify homologous sequences in these repetitive regions during pangenome reconstruction. These inaccuracies tend to falsely inflate the accessory genome
  > Negrete-Paz AM et al. 2025, PMID 41190272
- `p07e025` Dự đoán kháng thuốc bằng học máy | phát hiện | Lao kháng isoniazid. Trong các mô hình học máy có báo cáo độ nhạy với isoniazid, 13 trên 18 mô hình đạt từ 90% trở lên.
  > Among models reporting sensitivity values for isoniazid, 13 of 18 achieved values of > = 90%; 16 of 17 models reporting rifampicin sensitivity achieved > = 90%.
  > Areeya HB et al. 2026, PMID 43150308
- `p07e026` Dự đoán kháng thuốc bằng học máy | phát hiện | Lao kháng rifampicin. Trong các mô hình học máy có báo cáo độ nhạy với rifampicin, 16 trên 17 mô hình đạt từ 90% trở lên.
  > Among models reporting sensitivity values for isoniazid, 13 of 18 achieved values of > = 90%; 16 of 17 models reporting rifampicin sensitivity achieved > = 90%.
  > Areeya HB et al. 2026, PMID 43150308
- `p07e027` Dự đoán kháng thuốc bằng học máy | bị hạn chế bởi | Pyrazinamide. Kháng pyrazinamide khó dự đoán nhất đối với các mô hình học máy, với độ nhạy dao động rộng từ 56% đến 98%.
  > Pyrazinamide prediction proved most challenging, with sensitivity varying widely across models (56–98%).
  > Areeya HB et al. 2026, PMID 43150308
- `p07e030` Giải trình tự toàn bộ hệ gen | bị hạn chế bởi | Pyrazinamide. Độ nhạy thấp hơn đối với pyrazinamide và thuốc hàng hai cho thấy kết quả dự đoán âm tính từ hệ gen không phải lúc nào cũng đồng nghĩa với nhạy thuốc trên kiểu hình.
  > the lower sensitivity for pyrazinamide and second-line agents indicates that a negative genomic prediction should not invariably be interpreted as evidence of phenotypic susceptibility.
  > Peng B et al. 2026, PMID 42655168
- `p07e031` Dự đoán kháng thuốc bằng học máy | bị hạn chế bởi | Quá khớp (overfitting) và khả năng khái quát hóa kém. Ngay cả mô hình huấn luyện trên hơn 20 000 chủng phân lập cũng giảm hiệu năng rõ rệt ở quần thể khác xa về di truyền, cho thấy sự phụ thuộc vào tính đại diện của dữ liệu huấn luyện.
  > even models trained on >20,000 isolates show marked performance degradation when applied to genetically distant populations, highlighting the fundamental dependence of data-driven methods on training set representativeness
  > Peng B et al. 2026, PMID 42655168
- `p07e032` ddn (enzyme nitroreductase phụ thuộc deazaflavin) | gây kháng | Delamanid. Theo các nghiên cứu trước, kháng delamanid do đột biến ở gen ddn và các gen khác thuộc con đường hoạt hóa sinh học phụ thuộc F420.
  > Known methods of resistance to DLM against Mtb strains are caused by mutations in the ddn, fbiA, fbiB, fbiC, fbiD, and fgd1 genes, which are connected to the F420‐dependent bioactivation pathway
  > Islam MM et al. 2026, PMID 42094621
- `p07e033` embB Q445R | liên quan với | Ethambutol. Q445R liên quan đến kháng ethambutol thông qua biến đổi túi hoạt động, giảm khả năng gắn thuốc theo dự đoán và giảm tính thấm hoặc thay đổi hấp thu.
  > Q445R is associated with ethambutol resistance through remodeling of the active-site pocket, weakening predicted drug binding, and reducing cell envelope permeability or altering uptake dynamics
  > Yao J et al. 2026, PMID 43217761
- `p07e034` embB Q445R | cải thiện | Độ nhạy. Trong bộ dữ liệu CRyPTIC, bổ sung Q445R vào chẩn đoán phân tử làm tăng độ nhạy từ 88,21% lên 90,66% và phát hiện thêm 55 chủng kháng thuốc.
  > In the CRyPTIC (Comprehensive Resistance Prediction for Tuberculosis: an International Consortium) dataset (10,523 isolates), adding Q445R to molecular diagnosis increased sensitivity from 88.21% to 90.66% and identified 55 additional resistant isolates
  > Yao J et al. 2026, PMID 43217761
- `p07e035` Bộ dữ liệu CRyPTIC | có chứa | Lao kháng bedaquiline. Liên minh CRyPTIC đã công bố bộ dữ liệu toàn cầu về hệ gen và kiểu hình, gồm hơn 100 chủng kháng bedaquiline.
  > Most significantly, the CRyPTIC consortium has published a global dataset of genome and phenotype data, which includes over 100 bedaquiline-resistant strains
  > Nimmo C et al. 2024, PMID 38215766
- `p07e036` Rv0678 hay mmpR5 (protein kìm hãm bơm đẩy thuốc) | liên quan với | Lao kháng bedaquiline. Hiện đã đủ bằng chứng để liên hệ một số đột biến mmpR5 cụ thể với kháng bedaquiline, dù độ nhạy tối đa hiện nay của xét nghiệm là 69%.
  > Using these new data, we show the maximum current sensitivity of a bedaquiline resistance test would be 69%, with a positive predictive value of 26%. However, there is now sufficient evidence to make associations between some specific mmpR5 mutations and resistance
  > Nimmo C et al. 2024, PMID 38215766
- `p07e037` Kháng thuốc dị thể (heteroresistance) | gặp ở | Rv0678 hay mmpR5 (protein kìm hãm bơm đẩy thuốc). Các đột biến kháng thuốc dị thể có tần suất dưới 75%, thường gặp ở mmpR5, bị loại khỏi phân tích chính của danh mục đột biến, làm hạn chế số chủng đủ điều kiện.
  > However, the number of Mycobacterium tuberculosis isolates eligible for inclusion was limited by the exclusion of heteroresistant mutations at frequency <75% (which are common in mmpR5) from the main analysis
  > Nimmo C et al. 2024, PMID 38215766
- `p07e039` Giải trình tự toàn bộ hệ gen | phát hiện | Lao kháng isoniazid. Các công cụ dự đoán mở dựa trên giải trình tự toàn bộ hệ gen hiện nay hữu ích lâm sàng để loại trừ kháng rifampicin, isoniazid và fluoroquinolone.
  > Current open-access WGS prediction tools achieve clinically useful accuracy as rule-out tests for rifampicin, isoniazid, and fluoroquinolone resistance
  > Dewaele K et al. 2026, PMID 42506927
- `p07e040` Dự đoán kháng thuốc bằng học máy | sử dụng | Giải trình tự toàn bộ hệ gen. Học máy là hướng tiếp cận hứa hẹn để dự đoán kháng thuốc từ trình tự toàn bộ hệ gen, với hiệu năng cao ở các thuốc đã được hiểu rõ.
  > Machine learning models represent a promising and increasingly robust approach for Whole genome sequences (WGS) based tuberculosis resistance prediction, with gradient boosting and deep learning architectures demonstrating high diagnostic performance for well-characterized drugs
  > Areeya HB et al. 2026, PMID 43150308
- `p07e041` Đột biến bù trừ | liên quan với | Lao kháng rifampicin. Trong một phân tích lại dữ liệu CRyPTIC, đột biến bù trừ ở rpoC hoặc rpoA liên quan mạnh với kháng rifampicin (tỷ số chênh 8,28).
  > Presence of rpoB was associated with resistance (odds ratio [OR] = 12.90, 95% confidence interval [CI]: 3.89-42.75), and the presence of compensatory rpoC or rpoA mutation was even more strongly associated (OR = 8.28, 95% CI: 4.06-16.88)
  > Vijayakumar K et al. 2026, PMID 43052226
- `p07e042` Dấu ấn RNA trong máu (blood RNA signature) | phát hiện | Bệnh lao. Dấu ấn RNA trong máu vật chủ có thể phân biệt bệnh lao và dự báo tiến triển ngắn hạn, nhưng hiệu năng phụ thuộc quần thể, khoảng thời gian và bối cảnh lâm sàng.
  > Systematic reviews and pooled analyses have shown that host blood RNA signatures can distinguish TB disease from other states and can predict short-term progression, although performance depends on population, time horizon and clinical context
  > Yan N et al. 2026, PMID 42707592
- `p07e044` Dấu ấn RNA trong máu (blood RNA signature) | bị hạn chế bởi | Độ đặc hiệu. Việc triển khai dấu ấn phiên mã bị hạn chế do độ đặc hiệu chưa hoàn hảo trước tình trạng viêm không do lao, tính không đồng nhất, nhu cầu chuẩn hóa và thiếu bằng chứng can thiệp.
  > However, implementation is constrained by imperfect specificity against non-TB inflammation, heterogeneity across HIV, diabetes, pediatric, extrapulmonary and geographically diverse populations, assay standardization requirements, and limited interventional evidence
  > Yan N et al. 2026, PMID 42707592
- `p07e045` Dấu ấn RNA trong máu (blood RNA signature) | bị hạn chế bởi | Thai kỳ và sau sinh. Dấu ấn xây dựng từ đoàn hệ không mang thai có thể kém tin cậy hơn trong thai kỳ và hậu sản do đáp ứng miễn dịch thay đổi.
  > Signatures derived from non-pregnant cohorts can be less reliable during pregnancy and postpartum period due to altered immune responses
  > Zhang X et al. 2026, PMID 42585900
- `p07e046` Xpert MTB-HR (đáp ứng của người bệnh, 3 gen) | phát hiện | Bệnh lao. Xpert MTB Host Response, hộp xét nghiệm dựa trên ba gen, đã cho thấy khả năng phân loại sàng lọc bệnh lao tốt trong các đánh giá đa quốc gia.
  > Xpert MTB Host Response, a cartridge based on a three-gene signature, has demonstrated strong triage capabilities in multinational evaluations
  > Zhang X et al. 2026, PMID 42585900
- `p07e047` Dấu ấn phiên mã máu sáu gen RISK6 | phát hiện | Bệnh lao. RISK6 phân biệt lao hoạt động với nhiễm lao tiềm ẩn và người khỏe mạnh trên nhiều đoàn hệ, diện tích dưới đường cong gần 0,94.
  > RISK6 has demonstrated generally strong diagnostic performance in distinguishing active TB from latent infection and healthy individuals across multiple cohorts, with reported area under the curve (AUC) values approaching 0.94 and favorable sensitivity and specificity profiles
  > Mamudi C et al. 2026, PMID 42198615
- `p07e048` Dấu ấn phiên mã máu sáu gen RISK6 | dự báo | Bệnh lao. RISK6 dự báo tốt tiến triển ngắn hạn thành lao hoạt động, nhưng độ chính xác giảm khi theo dõi dài hơn.
  > While RISK6 demonstrates strong performance in predicting short-term progression to active TB, its predictive accuracy declines over longer follow-up intervals
  > Mamudi C et al. 2026, PMID 42198615
- `p07e049` Dấu ấn phiên mã máu sáu gen RISK6 | đo lường | Điều trị lao hiệu quả. Điểm RISK6 cao phản ánh hoạt hóa miễn dịch tăng khi bệnh tiến triển, còn điểm giảm trong điều trị liên quan đến thoái lui đáp ứng viêm.
  > Higher RISK6 scores reflect increased immune activation during progression from latent infection to active disease, whereas declining scores during treatment are associated with resolution of inflammatory responses
  > Mamudi C et al. 2026, PMID 42198615
- `p07e050` Dấu ấn phiên mã máu sáu gen RISK6 | liên quan với | Interferon týp I. Dấu ấn RISK6 chủ yếu phản ánh đáp ứng qua trung gian interferon; tín hiệu interferon típ I và típ II đều liên quan chặt chẽ với bệnh hoạt động.
  > The RISK6 transcriptomic signature reflects host immune responses to Mycobacterium tuberculosis (M. Tb), primarily driven by interferon-mediated pathways associated with TB pathogenesis [4,5]. Both type I and type II interferon signaling are strongly linked to active disease
  > Mamudi C et al. 2026, PMID 42198615
- `p07e051` Dấu ấn RNA trong máu (blood RNA signature) | được dùng trên | Máu. Dấu ấn phiên mã trong máu phản ánh đáp ứng của vật chủ là hướng bổ sung tiến tới y học chính xác trong bệnh lao.
  > Host-response biomarkers, particularly blood transcriptomic signatures, provide a complementary route toward precision TB medicine
  > Yan N et al. 2026, PMID 42707592
- `p07e052` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | sử dụng | X-quang ngực. Trí tuệ nhân tạo hỗ trợ sàng lọc và chẩn đoán lao, đặc biệt qua phần mềm phát hiện có hỗ trợ của máy tính áp dụng trên X-quang ngực.
  > Artificial intelligence (AI) is increasingly used to support tuberculosis (TB) screening and diagnosis, particularly through computer-aided detection (CAD) applied to chest radiography (CXR)
  > Nguyen HTT et al. 2026, PMID 42072753
- `p07e053` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | được khuyến cáo cho | Sàng lọc lao. Tổ chức Y tế Thế giới khuyến cáo dùng phần mềm đọc X-quang ngực để sàng lọc và phân loại lao ở người từ 15 tuổi trở lên trong bối cảnh cụ thể.
  > CAD for CXR is the most mature AI application and is recommended by WHO for TB screening and triage among individuals aged ≥15 years in specific contexts
  > Nguyen HTT et al. 2026, PMID 42072753
- `p07e054` Hiệu chỉnh ngưỡng của phần mềm đọc X-quang theo từng nơi | cần thiết cho | Phần mềm hỗ trợ phát hiện lao trên X-quang ngực. Phần mềm đọc phim có độ nhạy tương đương người đọc, nhưng hiệu năng thay đổi theo sản phẩm, quần thể và điều kiện chụp nên cần hiệu chỉnh ngưỡng tại chỗ.
  > Across studies, CAD-CXR demonstrates sensitivity comparable to human readers, although performance varies by product, population, and imaging conditions, necessitating local threshold calibration
  > Nguyen HTT et al. 2026, PMID 42072753
- `p07e055` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | bị hạn chế bởi | Sai lệch phổ bệnh trong nghiên cứu độ chính xác. Bộ dữ liệu của nhà sản xuất có thể chứa nhiều ca tổn thương rõ hoặc ảnh chụp tối ưu, làm hiệu năng chẩn đoán được báo cáo cao hơn thực tế.
  > Vendor developed datasets may contain higher proportions of radiographically obvious disease or images acquired under optimized imaging conditions, which can inflate reported diagnostic performance
  > Nguyen HTT et al. 2026, PMID 42072753
- `p07e056` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | làm giảm | Thời gian trả kết quả. Các chiến lược phát hiện ca bệnh đã báo cáo cho thấy độ chính xác và thời gian trả kết quả cải thiện sau khi dùng trí tuệ nhân tạo đọc X-quang ngực.
  > The case-finding strategies reported in literature have also demonstrated improved diagnostic accuracy and turnaround time post adoption of artificial intelligence (AI) for chest X-ray interpretation
  > Vijayan S et al. 2026, PMID 41908062
- `p07e057` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | làm giảm | Xpert MTB/RIF. Nhiều nghiên cứu hồi cứu cho thấy phần mềm đọc phim giảm hơn 60% số xét nghiệm Xpert MTB/RIF mà vẫn giữ độ nhạy trên 90%.
  > multiple retrospective studies have reported its effectiveness in reducing the use of Xpert MTB/RIF tests by over 60% without compromising the sensitivity (>90%)
  > Vijayan S et al. 2026, PMID 41908062
- `p07e058` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | phát hiện | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Trí tuệ nhân tạo hỗ trợ có thể giúp nhận diện tổn thương lao trên phim bất kể người bệnh có triệu chứng hay không.
  > AI assistance can help in identifying radiological involvement of TB, irrespective of their clinical symptoms
  > Vijayan S et al. 2026, PMID 41908062
- `p07e059` X-quang ngực | phát hiện | Bệnh lao. X-quang ngực phát hiện được 89% người bệnh lao xác nhận vi sinh khi dùng song song với sàng lọc triệu chứng.
  > CXRs identified 89% of microbiologically confirmed TB patients when CXR was used as a parallel case-finding tool along with conventional symptomatic screening
  > Vijayan S et al. 2026, PMID 41908062
- `p07e060` X-quang ngực | được khuyến cáo cho | Phát hiện ca bệnh chủ động. X-quang ngực có thể giữ vai trò quan trọng trong phát hiện ca bệnh chủ động và sàng lọc cộng đồng, kể cả người không khai triệu chứng.
  > Finding missing TB cases with no reported symptoms is essential to control the spread of disease, and CXR can play a vital role in active case finding and community-based screening programs
  > Vijayan S et al. 2026, PMID 41908062
- `p07e061` Dấu ấn sinh học đánh giá đáp ứng điều trị | chưa dự báo được | Tiêu chí gộp về kết cục không thuận lợi. Không dấu ấn sinh học đo trong điều trị nào đạt chuẩn của Tổ chức Y tế Thế giới để dự báo kết cục lâu dài, chủ yếu do sai lệch trong lấy mẫu.
  > Notably, there were no on-treatment biomarkers for long-term treatment outcomes found to reach WHO TPP standards, mainly due to biases in sampling strategies
  > McClean MCW et al. 2026, PMID 43132382
- `p07e062` Dấu ấn sinh học đánh giá đáp ứng điều trị | bị hạn chế bởi | Tiêu chí gộp về kết cục không thuận lợi. Đánh giá dấu ấn đáp ứng điều trị gặp khó khăn vì kết cục điều trị không thuận lợi ít gặp, nên cần cỡ mẫu lớn để đủ lực thống kê.
  > Biomarker development and evaluation for both progression and treatment response are inherently more challenging than for detection because tuberculosis progression and unfavourable treatment outcomes are infrequent, requiring large sample sizes to achieve adequate statistical power
  > Mann T et al. 2026, PMID 43044621
- `p07e063` Phân tích hệ protein | dự báo | Điều trị thất bại. Trong các nghiên cứu hồi cứu, 13 dấu ấn nền dựa trên protein vượt ngưỡng của Tổ chức Y tế Thế giới, dự báo các kết cục gồm thất bại điều trị.
  > we identified 13 that passed the threshold for a baseline biomarker. All the biomarkers were proteomic-based, and the predicted outcomes were treatment failure, composite unfavorable outcome
  > McClean MCW et al. 2026, PMID 43132382
- `p07e064` Phân tích hệ protein | dự báo | Tái phát. Trong một nghiên cứu bệnh chứng ghép cặp có 34 người tái phát, protein chitinase đạt độ nhạy 97% và độ đặc hiệu 82%.
  > The second biomarker entry for recurrence was chitinase protein measured via ELISA. The study employed a matching case-control structure, including matching for DM, in a population of 34 participants with disease recurrence, with an encouraging 97% sensitivity and 82% specificity
  > McClean MCW et al. 2026, PMID 43132382
- `p07e065` Phân tích hệ protein | dự báo | Âm hóa nuôi cấy. Một số protein của vật chủ có tiềm năng dự báo đáp ứng vi sinh sớm, gồm âm hóa nuôi cấy, nhưng bằng chứng về kết cục lâu dài còn ít và không nhất quán.
  > Host protein biomarkers were frequently reported to decline during therapy; some proteins and chemokines showed potential to predict early microbiological response (including culture conversion), but evidence for predicting long-term outcomes remains scarce and inconsistent
  > Mann T et al. 2026, PMID 43044621
- `p07e066` Dấu ấn RNA trong máu (blood RNA signature) | dự báo | Tiêu chí gộp về kết cục không thuận lợi. Dấu ấn phiên mã có bằng chứng mạnh nhất, phân biệt ở mức trung bình các kết cục không thuận lợi tùy thời điểm lấy mẫu, nhưng còn ít được thẩm định.
  > Overall, transcriptomic signatures had the strongest evidence base, with multiple single-gate studies reporting moderate discrimination for unfavourable outcomes that varied by sampling timepoint and tended to be higher later in treatment, although validation remains scarce
  > Mann T et al. 2026, PMID 43044621
- `p07e067` Âm hóa nuôi cấy | đo lường | Điều trị lao hiệu quả. Đối với đáp ứng điều trị giữa kỳ ở pha IIb, tiêu chuẩn tham chiếu là thời gian âm hóa đờm trên nuôi cấy hoặc thời gian đến khi nuôi cấy âm tính.
  > Group β contains biomarkers measuring Phase IIb interim treatment response, for which the gold standard is time to sputum culture conversion (TSCC) or time to negative culture (TTN)
  > McClean MCW et al. 2026, PMID 43132382
- `p07e068` Cơ sở dữ liệu kiểu gen SITVIT/SpolDB | bị hạn chế bởi | Thu mẫu không đầy đủ. Dữ liệu SITVITEXTEND cho thấy hệ gen sẵn có không đồng đều, nhất là ở các vùng hạn chế nguồn lực như châu Phi, vùng Caribe và Đông Nam Á.
  > Similar data from SITVITEXTEND (Fig. 4C, D) revealed disparities in genome availability, particularly in resource-limited regions such as Africa, the Caribbean, and Southeast Asia, where WGS adoption is limited.
  > Couvin D et al. 2025, PMID 40287399
- `p07e069` Giải trình tự toàn bộ hệ gen | cải thiện | Cây phát sinh chủng loại. Giải trình tự toàn hệ gen xác định các biến thể di truyền, hỗ trợ dựng cây phát sinh loài vững chắc và điều tra bùng phát chi tiết.
  > WGS enables the identification of single nucleotide polymorphisms and other genetic variations, facilitating robust phylogenetic reconstructions, and detailed outbreak investigations.
  > Couvin D et al. 2025, PMID 40287399
- `p07e071` Giải trình tự toàn bộ hệ gen | sử dụng | TB-Profiler. Các nền tảng như TB-Profiler, Mykrobe và ReSeqTB đã giúp nhiều nơi tiếp cận được những phần then chốt của phân tích giải trình tự toàn hệ gen vi khuẩn lao.
  > Platforms such as TB-Profiler, Mykrobe, and ReSeqTB have already democratized key components of TB WGS analysis.
  > Mboowa G 2025, PMID 41156587
- `p07e072` Giải trình tự toàn bộ hệ gen | sử dụng | Mykrobe. Mykrobe và các nền tảng tương tự đã mở rộng khả năng phân tích hệ gen vi khuẩn lao nhưng cần được liên tục điều chỉnh cho các hệ thống y tế khác nhau.
  > Platforms such as TB-Profiler, Mykrobe, and ReSeqTB have already democratized key components of TB WGS analysis. However, these tools must be continually adapted for use in diverse health system contexts.
  > Mboowa G 2025, PMID 41156587
- `p07e074` Nextstrain | sử dụng | Kho dữ liệu trình tự ENA/SRA. Các quy trình của Nextstrain chủ yếu dựa vào GenBank, SRA và Pathoplexus vì những kho dữ liệu mở, lớn này cho phép truy cập tự động qua giao diện lập trình.
  > Nextstrain’s pipelines primarily rely on GenBank, SRA, and Pathoplexus databases, since these large, open, centralized repositories provide API access.
  > Andrews KR et al. 2026, PMID 42788655
- `p07e075` Nextstrain | sử dụng | Cây phát sinh chủng loại. Các bước của Nextstrain dựa trên phần mềm riêng, gồm Augur để phân tích phát sinh loài, Auspice để hiển thị tương tác và giao diện lập trình để chia sẻ dữ liệu.
  > These steps rely heavily on Nextstrain software packages, including Nextclade for viral sequence classification (), Augur for phylogenetic analyses (), Auspice for interactive visualization, and a RESTful API for data sharing.
  > Andrews KR et al. 2026, PMID 42788655
- `p07e078` Hồ sơ sản phẩm mục tiêu của WHO | xác định | Độ nhạy. Hồ sơ sản phẩm mục tiêu của Tổ chức Y tế Thế giới đặt độ nhạy tối thiểu 90% cho xét nghiệm sàng lọc độ nhạy cao và 75% cho dự đoán tiến triển.
  > minimum performance targets in WHO TPPs for screening (90% sensitivity and 60% specificity for a high-sensitivity test), progression (75% sensitivity and 75% specificity)
  > Mann T et al. 2026, PMID 43044621
- `p07e079` Hồ sơ sản phẩm mục tiêu của WHO | xác định | Độ đặc hiệu. Hồ sơ sản phẩm mục tiêu của Tổ chức Y tế Thế giới đặt độ đặc hiệu tối thiểu 60% cho xét nghiệm sàng lọc độ nhạy cao và 75% cho dự đoán tiến triển.
  > minimum performance targets in WHO TPPs for screening (90% sensitivity and 60% specificity for a high-sensitivity test), progression (75% sensitivity and 75% specificity)
  > Mann T et al. 2026, PMID 43044621
- `p07e082` Giá trị dự báo và tỷ lệ hiện mắc | ảnh hưởng đến | Giải trình tự toàn bộ hệ gen. Gánh nặng kháng thuốc tại chỗ trong quần thể nghiên cứu là yếu tố chính làm các ước tính hiệu năng của xét nghiệm kháng thuốc bằng giải trình tự khác nhau.
  > the local burden of drug resistance in a study population is the dominant factor driving inconsistencies between reported performance estimates. These findings provide guidance for laboratories considering adopting sequencing-based resistance testing
  > Dewaele K et al. 2026, PMID 42506927
- `p07e084` Sàng lọc lao | sử dụng | Phần mềm hỗ trợ phát hiện lao trên X-quang ngực. Tanzania đã áp dụng sàng lọc lao bằng X-quang ngực có trí tuệ nhân tạo hỗ trợ, trong đó có CAD4TB phiên bản 6.
  > Tanzania has adopted artificial intelligence (AI)-assisted chest X-ray screening for tuberculosis (TB), including the use of CAD4TB version 6
  > Mzurikwao D et al. 2026, PMID 42070033
- `p07e085` Nuôi cấy vi khuẩn lao | bị hạn chế bởi | Thời gian trả kết quả. Nuôi cấy là xét nghiệm khẳng định chuẩn vàng đối với bệnh lao nhưng chậm, cần nhiều tuần mới có kết quả.
  > Although culture is the gold-standard confirmatory test for TB, the process is slow and requires weeks to yield results.
  > Mzurikwao D et al. 2026, PMID 42070033

### Phase 08

- `p08e001` Ức chế biểu hiện gen bằng CRISPR (CRISPRi) | đo lường | Mức độ dễ tổn thương của đích thuốc. Giải trình tự thư viện CRISPRi qua các thế hệ liên tiếp cho phép định lượng độ nhạy cảm (vulnerability) của từng gen, dựa trên đáp ứng của gen đó với việc giảm biểu hiện có cảm ứng.
  > Sequencing the library through successive generations allowed for the quantification of the “vulnerability” of every gene, as determined by the response of a gene to induced knockdown.
  > Winkler KR et al. 2023, PMID 37278255
- `p08e002` Giải trình tự đột biến chèn transposon (Tn-seq) | bị hạn chế bởi | Hiệu ứng lô (batch effect). Các hồ sơ TnSeq của mọi dòng chuột trong một nghiên cứu tách thành cụm riêng, gợi ý một nguồn gây hiệu ứng lô (batch effect) do thực nghiệm khi so sánh các sàng lọc.
  > The segregated clustering of all TnSeq profiles across all mouse strains from this study, including C57Bl/6, thus suggested an experimental source of batch effect.
  > Jinich A et al. 2025, PMID 40527579
- `p08e003` Giải trình tự đột biến chèn transposon (Tn-seq) | bị hạn chế bởi | Tính thiết yếu của gen. Giải trình tự chèn transposon thông thường không thể nghiên cứu chức năng của các gen thiết yếu đối với kiểu hình đang được khảo sát.
  > An additional challenge with TIS experiments is that standard TIS approaches are unable to study the function of genes that are essential for the phenotype being assayed.
  > Nolan LM et al. 2025, PMID 40378959
- `p08e004` Cơ sở dữ liệu giải trình tự transposon MtbTnDB | có chứa | Giải trình tự đột biến chèn transposon (Tn-seq). MtbTnDB chứa 158 sàng lọc giải trình tự transposon riêng biệt từ 21 công bố và từ cơ sở dữ liệu FLUTE.
  > The MtbTnDB contains 158 unique screens from 21 different publications and from the Functionalizing Lists of Unknown TB Entities (FLUTE) database
  > Jinich A et al. 2025, PMID 40527579
- `p08e005` ORBIT (kỹ thuật tái tổ hợp kết hợp integrase Bxb1) | được dùng trên | Mycobacterium abscessus. Hệ thống ORBIT đã được áp dụng thành công trên M. abscessus, chẳng hạn để nghiên cứu mycothione reductase như một đích thuốc mới có thể.
  > the ORBIT system was successfully employed in M. abscessus (Cocorullo et al. 2025), for example, to study the mycothione reductase (Mtr) as a new possible drug target
  > Stamilla A et al. 2025, PMID 41423823
- `p08e007` Nhạy cảm chéo (collateral sensitivity) | ảnh hưởng đến | Mức độ dễ tổn thương của đích thuốc. Đột biến gây kháng thuốc có thể gây các tác động phụ làm tăng độ nhạy cảm (vulnerability) của các con đường chuyển hóa phía sau với sự ức chế.
  > Mutations that cause drug resistance can have collateral effects that increase the vulnerability of downstream pathways to inhibition.
  > Wang X et al. 2026, PMID 42248880
- `p08e009` rpoB S450L | gây ra | Lao kháng rifampicin. Chủng đồng gen mang đột biến RpoB S450L kháng rifampicin.
  > We focused on isogenic yet clinically relevant DR genotypes: a strain resistant to the front-line drug rifampicin (RpoBS450L, RIFR-RpoB); a levofloxacin (LEV)-resistant strain (GyrAD94Y, LEVR-GyrA);
  > Wang X et al. 2026, PMID 42248880
- `p08e010` Rv0678 mất chức năng | gây ra | Lao kháng bedaquiline. Một trong hai chủng kháng bedaquiline được nghiên cứu mang đột biến lệch khung Rv0678 G65GfsX10.
  > two strains that are resistant to bedaquiline (BDQ), which is a part of the newly FDA-approved all oral treatment (AtpEA63P, BDQR-AtpE and Rv0678G65GfsX10, BDQR-Rv0678).
  > Wang X et al. 2026, PMID 42248880
- `p08e011` Nhạy cảm chéo (collateral sensitivity) | ảnh hưởng đến | Aminoacyl-tRNA synthetase (enzyme gắn amino acid vào tRNA). Đa số chủng kháng thuốc nhạy cảm hơn với việc giảm biểu hiện tRNA synthetase so với chủng gốc nhạy thuốc, gợi ý đây là đích thuốc giá trị cao.
  > Most drug-resistant strains were more sensitive to tRNA synthetase knockdowns than the parental drug-sensitive strain, highlighting the potential of tRNA synthetases as high-value drug targets.
  > Wang X et al. 2026, PMID 42248880
- `p08e012` rpoB S450L | ảnh hưởng đến | Mức độ dễ tổn thương của đích thuốc. Ở chủng kháng rifampicin mang đột biến RpoB, 272 gen nhạy cảm hơn với việc giảm biểu hiện so với chủng gốc nhạy thuốc.
  > We identified 278, 272, 245, 205, and 137 genes that were more vulnerable in BDQR-AtpE, RIFR-RpoB, BDQR-Rv0678, LEVR-GyrA, and LZDR-RplC, respectively, relative to their DS parent
  > Wang X et al. 2026, PMID 42248880
- `p08e013` Rv0678 mất chức năng | ảnh hưởng đến | Mức độ dễ tổn thương của đích thuốc. Ở chủng kháng bedaquiline mang đột biến Rv0678, 245 gen nhạy cảm hơn với việc giảm biểu hiện so với chủng gốc nhạy thuốc.
  > We identified 278, 272, 245, 205, and 137 genes that were more vulnerable in BDQR-AtpE, RIFR-RpoB, BDQR-Rv0678, LEVR-GyrA, and LZDR-RplC, respectively, relative to their DS parent
  > Wang X et al. 2026, PMID 42248880
- `p08e014` Chỉnh sửa base (base editing) | ảnh hưởng đến | rpoB (tiểu đơn vị beta của RNA polymerase). Chỉnh sửa base cho phép đưa vào hoặc đảo ngược chính xác các đột biến kháng thuốc có ý nghĩa lâm sàng, như ở rpoB và katG, hữu ích cho việc xác nhận đích thuốc.
  > Base editing is particularly valuable for drug‑target validation in Mtb, as it allows the precise introduction or reversion of clinically relevant resistance mutations, such as those in rpoB and katG
  > Wei W et al. 2026, PMID 43068270
- `p08e015` Mô hình thỏ | mô phỏng | Bệnh lao. Phổi thỏ mắc lao hoạt động phản ánh sát các đặc điểm bệnh ở người, gồm tính không đồng nhất của u hạt, hoại tử và hang lao.
  > we report the first microarray-based genome-wide transcriptomic profiling of Mtb in rabbit lungs with active TB, which closely mirrors human disease features, including granuloma heterogeneity, necrosis, and cavitation.
  > Bhargavi G et al. 2026, PMID 42729219
- `p08e017` Ức chế biểu hiện gen bằng CRISPR (CRISPRi) | đo lường | Tính thiết yếu của gen. Việc xác định gen thiết yếu ở vi khuẩn dựa trên các sàng lọc di truyền toàn hệ gen như giải trình tự transposon hoặc CRISPR interference.
  > In bacterial functional biology, essentiality calls are based on genetic screens like transposon-sequencing [7] or CRISPR interference [8] that target the whole genome.
  > Silva M et al. 2025, PMID 41348814
- `p08e018` Mycobacterium tuberculosis (vi khuẩn lao) | có chứa | Dư thừa chức năng (functional redundancy). Hệ gen M. tuberculosis giữ lại các chức năng dư thừa ở nhiều mức, giúp vi khuẩn thích nghi với môi trường rất không đồng nhất trong cơ thể người.
  > M. tuberculosis genome retains redundant functions at multiple levels that allow the bacilli to adapt to extremely heterogeneous environments in the human host.
  > Silva M et al. 2025, PMID 41348814
- `p08e019` Cytochrome bd oxidase | được hoạt hóa bởi | Thiếu oxy trong tổn thương. Cytochrome bd oxidase có ái lực cao với oxy và biểu hiện được cảm ứng trong điều kiện thiếu oxy, nên được giả thuyết là thiết yếu ở môi trường ít oxy.
  > Because cytochrome bd oxidase has high affinity to oxygen [109] and its expression is induced under hypoxic conditions [110], it has been hypothesized that this enzyme could be essential in environments where oxygen is scarce
  > Silva M et al. 2025, PMID 41348814
- `p08e020` Khác biệt di truyền của vật chủ | ảnh hưởng đến | Tính thiết yếu của gen. Các sàng lọc ở chuột đa dạng di truyền cho thấy tập gen thiết yếu có điều kiện của tác nhân gây bệnh cũng phụ thuộc nhiều vào nền di truyền của vật chủ.
  > the expansion of bacterial functional screens to the infection of a genetically diverse set of mice clearly showed that the subset of pathogen conditionally essential genes is also highly dependent on the host genetic makeup
  > Silva M et al. 2025, PMID 41348814
- `p08e021` inhA (enzyme enoyl-ACP reductase) | thuộc về | Acid mycolic. InhA nằm trong số các gen thuộc con đường tổng hợp acid béo II và tổng hợp acid mycolic bị giảm biểu hiện.
  > multiple genes within the fatty acid synthesis II and mycolic acid biosynthesis pathways, including kasA, kasB, accD6, and InhA, were downregulated
  > Bhargavi G et al. 2026, PMID 42729219
- `p08e022` Mô hình chuột nhắt | không tái hiện được | Bệnh lao. Các mô hình động vật, chủ yếu là chuột, chỉ ghi nhận 4,7% các chất chuyển hóa khác biệt liên quan đến lao ở người, trùng lặp cao nhất (3,8%) ở mô phổi chuột.
  > Of the 80 eligible studies, nine involved animal models, predominantly mice. These models captured only 4.7% of human TB-associated differential metabolites, with the highest overlap (3.8%) in mouse lung tissue.
  > Caudron R et al. 2025, PMID 41169614
- `p08e023` Phân tích hệ chuyển hóa | giúp phân biệt | Dòng 1 (Ấn Độ Dương). Phân tích chuyển hóa cho thấy dòng vi khuẩn cổ 1 có bộ chuyển hóa khác biệt đáng kể so với dòng 2 và dòng 4.
  > We show that the ancient lineage 1 has considerable differences in its metabolome compared to lineages 2 and 4.
  > Cheyne A et al. 2026, PMID 42400480
- `p08e024` Phân tích hệ lipid (lipidomics) | được dùng trên | Máu. Các nghiên cứu lipid học chủ yếu dựa trên mẫu máu (64,6% là huyết tương hoặc huyết thanh).
  > heavy reliance on blood-based matrices (64.6% plasma/serum), with truly non-invasive matrices, urine and exhaled breath, accounting for only 14.6% of studies
  > Gombe JO et al. 2026, PMID 43207702
- `p08e025` Phân tích hệ lipid (lipidomics) | được dùng trên | Nước tiểu. Các loại mẫu thực sự không xâm lấn, gồm nước tiểu và hơi thở, chỉ chiếm 14,6% các nghiên cứu lipid học.
  > heavy reliance on blood-based matrices (64.6% plasma/serum), with truly non-invasive matrices, urine and exhaled breath, accounting for only 14.6% of studies
  > Gombe JO et al. 2026, PMID 43207702
- `p08e026` Phân tích hệ lipid (lipidomics) | sử dụng | Sắc ký lỏng khối phổ (LC-MS). Đã hình thành sự đồng thuận về phương pháp xoay quanh nền tảng LC-MS/MS trong lipid học lao.
  > A methodological consensus has formed around LC-MS/MS platforms, and glycerophospholipids and sphingolipids are the most frequently reported lipid classes.
  > Gombe JO et al. 2026, PMID 43207702
- `p08e027` Phân tích hệ chuyển hóa | sử dụng | Sắc ký lỏng khối phổ (LC-MS). Trong các nghiên cứu chuyển hóa học lao được tổng quan, LC-MS là nền tảng phân tích chủ yếu (51,2%), tiếp theo là GC-MS (27,9%) và NMR (16,3%).
  > In this review, liquid chromatography coupled to MS (LC-MS) was the predominantly used analytical platform (51.2%), followed by gas chromatography-mass spectrometry (GC-MS, 27.9%) and NMR (16.3%)
  > Caudron R et al. 2025, PMID 41169614
- `p08e028` Mô hình chuột lang | mô phỏng | Bệnh lao. Chuột lang và chuột nhắt có rối loạn tổng hợp arginine và chuyển hóa glutathione tương tự các nghiên cứu ở người.
  > In addition, guinea pigs and mice exhibited similar disrupted arginine biosynthesis and glutathione metabolism compared to human studies (Table 3).
  > Caudron R et al. 2025, PMID 41169614
- `p08e029` Dòng 1 (Ấn Độ Dương) | làm giảm | Ergothioneine (dẫn xuất histidine chống oxy hóa). Dòng 1 có ergothioneine và histidine thấp hơn dòng 2 và dòng 4, nhưng không có đột biến ở các gen đã biết ảnh hưởng đến mức ergothioneine.
  > We did not find mutations in genes known to influence ergothioneine levels (), despite reduced levels of ergothioneine and histidine in lineage 1 compared to lineages 2 and 4.
  > Cheyne A et al. 2026, PMID 42400480
- `p08e030` Ergothioneine (dẫn xuất histidine chống oxy hóa) | thúc đẩy | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Ergothioneine cần thiết cho khả năng chịu stress của M. tuberculosis trong nhiễm kéo dài và làm tăng độc lực cũng như tính dai dẳng.
  > Similarly, ergothioneine is essential for Mtb stress tolerance in long-term infection and increases virulence and persistence
  > Cheyne A et al. 2026, PMID 42400480
- `p08e032` pks13 (polyketide synthase 13) | cần thiết cho | Acid mycolic. Pks13 đóng vai trò then chốt trong sinh tổng hợp acid mycolic, thành phần thiết yếu để duy trì tính toàn vẹn thành tế bào của Mycobacterium tuberculosis.
  > Polyketide Synthase 13 (Pks13) plays a crucial role in the biosynthesis of MAs, which are essential for maintaining the integrity of the Mtb cell wall.
  > Zhang Y et al. 2025, PMID 40980328
- `p08e034` gyrA (tiểu đơn vị A của DNA gyrase) | gây kháng | Levofloxacin. Kháng fluoroquinolone thường do thay thế acid amin tại Ser91 và Asp94 của gyrase A ở Mycobacterium tuberculosis.
  > Resistance to fluoroquinolones is usually caused by substitutions of Ser 91 and Asp 94 in Mtb gyrase A
  > Zhang X et al. 2024, PMID 39497852
- `p08e035` MmpL3 | cần thiết cho | Vỏ tế bào vi khuẩn lao. MmpL3 là chất vận chuyển acid mycolic, cần thiết để gắn acid mycolic vào thành tế bào Mycobacterium tuberculosis.
  > MmpL3 Is a mycolic acid transporter required for the incorporation of myacid into the Mtb cell wall.
  > Zhang X et al. 2024, PMID 39497852
- `p08e036` CYP125A1 (cytochrome P450 125) | liên quan với | Sử dụng cholesterol và lipid. Enzyme CYP125A1 của M. tuberculosis H37Rv tham gia chuyển hóa cholesterol và là đích đã được xác lập để phát triển thuốc.
  > The cytochrome P450 CYP125A1 enzyme of M. tuberculosis H37Rv, which is involved in cholesterol metabolism, is a well-established target for drug development.
  > Masinga N et al. 2025, PMID 40943450
- `p08e037` embB (enzyme arabinosyltransferase B) | gây kháng | Ethambutol. Đột biến ở gen embB dẫn đến kháng ethambutol.
  > Mutations in the embB leads to resistance to EMB, 159 MDR-TB isolates were obtained from 159 patients with pulmonary TB in China.
  > Zhang Y et al. 2025, PMID 40980328
- `p08e038` rpoB (tiểu đơn vị beta của RNA polymerase) | gây kháng | Rifampicin. Kháng rifampicin chủ yếu do đột biến ở gen rpoB, gen mã hóa tiểu đơn vị β của RNA polymerase.
  > The resistance to rifampicin primarily arises from mutations in the rpoB gene, which encodes the β-subunit of RNAP
  > Zhang Y et al. 2025, PMID 40980328
- `p08e039` Biến đổi khung phân tử (scaffold hopping) | cải thiện | Các thuốc lao đang phát triển. Biến đổi khung phân tử đã thúc đẩy phát hiện các hợp chất chống lao có dược động học tốt hơn, hiệu lực cao hơn, ít độc hơn và né được kháng thuốc.
  > scaffold hopping has spurred the discovery of compounds with improved pharmacological profiles, such as improved pharmacokinetics, enhanced efficacy, reduced toxicity, and resistance circumvention.
  > Kovar O et al. 2025, PMID 41055946
- `p08e040` Dung nạp thuốc và vi khuẩn dai dẳng (persister) | thúc đẩy | Tái phát. Dung nạp thuốc kiểu hình, khác với kháng thuốc di truyền, giúp Mycobacterium tuberculosis sống sót khi phơi nhiễm kháng sinh kéo dài và góp phần gây thất bại điều trị và tái phát.
  > Phenotypic drug tolerance, distinct from genetic resistance, allows Mycobacterium tuberculosis (Mtb) to survive prolonged antibiotic exposure and contributes to treatment failure and relapse.
  > Vande Voorde R et al. 2026, PMID 42650667
- `p08e041` Dung nạp thuốc và vi khuẩn dai dẳng (persister) | thúc đẩy | Kháng thuốc mắc phải. Các quần thể dung nạp thuốc sống sót dưới áp lực thuốc đủ lâu để cho phép xuất hiện và chọn lọc các dòng vi khuẩn kháng thuốc di truyền.
  > Tolerant subpopulations survive drug pressure long enough to permit the emergence and selection of genetically resistant strains
  > Vande Voorde R et al. 2026, PMID 42650667
- `p08e042` Sàng lọc thông lượng cao | sử dụng | Sàng lọc hợp chất theo kiểu hình. Sàng lọc kiểu hình thông lượng cao trên 50 000 hợp chất dùng thử nghiệm giới hạn nguồn carbon, buộc Mycobacterium tuberculosis phụ thuộc vào thu nhận trehalose.
  > we conducted a high-throughput phenotypic screen of 50,000 compounds from chemically diverse libraries, using a carbon source-restricted assay that forces Mtb to rely on trehalose uptake for growth
  > Vande Voorde R et al. 2026, PMID 42650667
- `p08e043` Mycobacterium smegmatis | mô phỏng | Mycobacterium tuberculosis (vi khuẩn lao). M. smegmatis được dùng làm vi khuẩn thay thế mọc nhanh cho M. tuberculosis trong sàng lọc ban đầu, dù không loại trừ được khác biệt về chuyển hóa trehalose giữa hai loài.
  > the primary screen was conducted in M. smegmatis as a fast-growing surrogate for Mtb; although most hits were confirmed in Mtb CDC1551, phenotypic differences between the two species in trehalose metabolism cannot be fully excluded.
  > Vande Voorde R et al. 2026, PMID 42650667
- `p08e045` Mô hình chuột lang | mô phỏng | U hạt hoại tử bã đậu. Chuột lang rất nhạy cảm với nhiễm lao và hình thành lõi hoại tử trong u hạt tương tự ở người.
  > Highly susceptible to tuberculosis infection• Form necrotic cores in granulomas similar to that in humans
  > Nangpal P et al. 2025, PMID 40406522
- `p08e046` Chuột C3HeB/FeJ | mô phỏng | U hạt hoại tử bã đậu. Chuột C3HeB/FeJ rất nhạy cảm, sau nhiễm hình thành tổn thương phổi có tổ chức, thiếu oxy, hoại tử hóa lỏng trung tâm và vi khuẩn ngoại bào.
  > An exception, though, is the highly susceptible C3HeB/FeJ strain, which develops organized, hypoxic lung lesions with central liquefactive necrosis and extracellular mycobacteria following Mtb infection
  > Ofori-Anyinam B et al. 2026, PMID 41661106
- `p08e047` Chuột C3HeB/FeJ | mô phỏng | Bệnh phổi sau lao. Mô hình chuột C3HeB/FeJ được nhấn mạnh là công cụ mạnh cho nghiên cứu tiền lâm sàng về bệnh phổi sau lao.
  > highlight the C3HeB/FeJ mouse model as a powerful tool for advancing pre-clinical PTLD research.
  > Ofori-Anyinam B et al. 2026, PMID 41661106
- `p08e048` Mô hình khỉ | mô phỏng | Nhiễm lao, lao tiềm ẩn. Mô hình linh trưởng không phải người thể hiện phổ lâm sàng đa dạng của lao ở người, gồm nhiễm lao tiềm ẩn, lan tỏa và viêm phổi.
  > The clinical spectrum of TB infections in humans is vast and can be observed in NHP model as different animals show varied outcomes, including latent infection, dissemination and pneumonia
  > Nangpal P et al. 2025, PMID 40406522
- `p08e049` Điều trị thành công | có thể tiến triển thành | Bệnh phổi sau lao. Hơn một nửa số người khỏi lao về mặt vi sinh có bệnh phổi sau lao.
  > More than half of the people with microbiologically cured tuberculosis (TB) present with post-TB lung disease (PTLD).
  > Ofori-Anyinam B et al. 2026, PMID 41661106
- `p08e050` Hệ sợi rỗng (hollow-fibre system) | đo lường | Mức phơi nhiễm thuốc AUC/MIC. Hệ thống sợi rỗng có thể xác định các yếu tố dược động học-dược lực học quyết định hoạt tính kháng khuẩn của phần thuốc tự do, như diện tích dưới đường cong nồng độ-thời gian.
  > HFS-TB readouts can unveil PKPD drivers for antibacterial activity of the unbound drug fraction, namely: area under the concentration-time curve (AUC), maximal concentration (Cmax)
  > Sanz-García F et al. 2026, PMID 41940336
- `p08e051` Telacebec (Q203) | tác động lên đích | qcrB (tiểu đơn vị cytochrome bc1). Telacebec, chất ức chế tiểu đơn vị QcrB của phức hợp cytochrome bc1, thuộc nhóm hợp chất đang được đánh giá trong thử nghiệm pha sớm.
  > cytochrome bc1 complex subunit (QcrB) inhibitors (eg, telacebec [Q203]), and other novel compounds, are being evaluated in early-phase trials.
  > Marais BJ et al. 2026, PMID 42526491
- `p08e052` Bedaquiline | ức chế | atpE (tiểu đơn vị c của ATP synthase). Bedaquiline ức chế chọn lọc ATP synthase của Mycobacterium tuberculosis mà không ảnh hưởng enzyme tương ứng ở người.
  > Foremost amongst these is bedaquiline, a diarylquinoline that selectively inhibits Mycobacterium tuberculosis (Mtb) ATP synthase whilst sparing the human counterpart
  > Cross GB 2025, PMID 40990707
- `p08e053` Rv0678 hay mmpR5 (protein kìm hãm bơm đẩy thuốc) | gây kháng | Bedaquiline. Kháng bedaquiline được cho là qua trung gian đột biến ở Rv0678, gen điều hòa hệ bơm đẩy MmpL5–MmpS5.
  > Resistance is thought to be mediated by mutations in Rv0678, a regulator of the MmpL5–MmpS5 efflux pump system
  > Cross GB 2025, PMID 40990707
- `p08e054` Clofazimine | kháng chéo với | Bedaquiline. Kháng bedaquiline mới xuất hiện do thời gian bán thải cuối trên 5 tháng và kháng chéo liên quan đến phơi nhiễm clofazimine trước đó.
  > driven by its long prolonged terminal half-life of over five months and cross-resistance linked to prior clofazimine exposure.
  > Cross GB 2025, PMID 40990707
- `p08e055` Sorfequiline (TBAJ-876) | làm giảm nguy cơ | Kéo dài khoảng QT. TBAJ-876 cho thấy ít có xu hướng gây kéo dài khoảng QT hơn so với bedaquiline.
  > Additionally, TBAJ-876 shows a reduced propensity for QT interval prolongation compared to bedaquiline
  > Cross GB 2025, PMID 40990707
- `p08e056` Linezolid | gây ra | Ức chế tủy xương. Độc tính của linezolid, gồm ức chế tủy xương, bệnh thần kinh và kéo dài khoảng QT, vẫn là thách thức chính.
  > a key ongoing challenge with linezolid remains its toxicity, specifically bone marrow suppression, peripheral and optic neuropathy, and QT interval prolongation
  > Cross GB 2025, PMID 40990707
- `p08e057` HPMZ (phác đồ 4 tháng) | không kém hơn | 2HRZE/4HR (phác đồ 6 tháng). Phác đồ 4 tháng có rifapentine 1200 mg và moxifloxacin không kém hơn trong lao nhạy cảm thuốc, rút ngắn điều trị chuẩn từ 6 xuống 4 tháng.
  > demonstrated noninferiority of a 4-month regimen containing 1200 mg rifapentine and moxifloxacin for drug-susceptible TB, safely shortening standard tuberculosis treatment from six to four months
  > Cross GB 2025, PMID 40990707
- `p08e058` Linezolid | được đánh giá trong | ZeNix. Thử nghiệm ngẫu nhiên ZeNix xác nhận giảm liều và thời gian dùng linezolid cải thiện độ an toàn mà vẫn giữ hiệu quả cao.
  > ZeNix, a randomized controlled trial, followed and confirmed that reducing the dose and duration of linezolid treatment improved safety whilst retaining high efficacy
  > Cross GB 2025, PMID 40990707
- `p08e061` Sutezolid | làm giảm nguy cơ | Độc tính trên ty thể. Sutezolid được dự đoán có nguy cơ độc tính trên ty thể thấp hơn linezolid và cho thấy hoạt tính diệt khuẩn sớm đáng khích lệ.
  > Sutezolid, predicted to have a lower risk of mitochondrial toxicity compared to linezolid, and demonstrating encouraging early bactericidal activity
  > Cross GB 2025, PMID 40990707
- `p08e062` Delpazolid | được dùng để điều trị | Bệnh lao. Delpazolid có hoạt tính in vitro tương đương linezolid; các nghiên cứu lâm sàng cho thấy thuốc dung nạp tốt và làm giảm tải lượng vi khuẩn trong đờm ở người bệnh lao.
  > Delpazolid exhibits comparable activity to linezolid against M. tuberculosis in vitro. Clinical studies demonstrate good tolerability and efficacy in reducing the sputum bacterial load in TB patients.
  > Chen RH et al. 2024, PMID 38931939
- `p08e063` Theo dõi nồng độ thuốc trong máu | đo lường | Linezolid. Theo dõi nồng độ thuốc trong điều trị đối với linezolid trong thực hành thường quy đo nồng độ đáy để đánh giá độc tính.
  > Current therapeutic drug monitoring (TDM) of linezolid has been implemented in routine care to measure linezolid trough concentrations (Cmin) as a method of determining the toxicity.
  > Chen RH et al. 2024, PMID 38931939
- `p08e066` BPaLM | được khuyến cáo cho | Lao đa kháng thuốc. Các phác đồ có bedaquiline, gồm BPaLM, đạt tỷ lệ khỏi cao, giảm tử vong và độc tính so với phác đồ có thuốc tiêm, và được WHO khuyến cáo cho lao đa kháng thuốc.
  > Bedaquiline-based regimens, including bedaquiline–pretomanid–linezolid–moxifloxacin, achieve high cure rates with reduced mortality and toxicity, as compared with injectable-containing regimens, and are now WHO-recommended first-line options for patients with multidrug-resistant
  > Marais BJ et al. 2026, PMID 42526491
- `p08e067` Pretomanid | làm tăng nguy cơ | Tổn thương gan do thuốc. Việc phối hợp pretomanid với pyrazinamide làm dấy lên lo ngại về nguy cơ độc tính trên gan.
  > raising concerns regarding tolerability, particularly the risk of hepatotoxicity associated with combining pretomanid and pyrazinamide
  > Marais BJ et al. 2026, PMID 42526491
- `p08e068` Levofloxacin | làm giảm nguy cơ | Kéo dài khoảng QT. Dữ liệu thử nghiệm gợi ý levofloxacin có thể có nguy cơ kéo dài khoảng QT thấp hơn moxifloxacin.
  > Data from these trials also suggests that levofloxacin may carry a lower risk of QT prolongation than moxifloxacin
  > Cross GB 2025, PMID 40990707
- `p08e069` Thuốc tiêm tác dụng kéo dài | cải thiện | Tuân thủ điều trị. Thuốc tiêm tác dụng kéo dài là lựa chọn thay thế đáng chú ý cho thuốc uống hằng ngày, giúp đơn giản hóa phác đồ và cải thiện tuân thủ điều trị.
  > Long-acting injectable (LAI) drugs and their formulations present a compelling alternative to conventional daily oral therapies, simplifying treatment regimens and improving adherence.
  > Long-acting Injectable Workshop Group et al. 2026, PMID 42892766
- `p08e070` Corticosteroid | được khuyến cáo cho | Lao màng não. Liệu pháp hướng đích vật chủ được hướng dẫn khuyến cáo trong lao chỉ gồm corticosteroid bổ trợ cho lao màng não và hội chứng viêm phục hồi miễn dịch ở người bệnh nhiễm HIV.
  > For TB, guideline-recommended HDT is limited to adjuvant corticosteroids for TB meningitis and TB-associated immune reconstitution syndrome (IRIS) in HIVpositive patients.
  > van Laarhoven A et al. 2026, PMID 43067408
- `p08e072` Prednisone | không cho thấy tác động lên | Tỷ lệ tử vong do lao. Prednisone đường uống không cải thiện sống còn trong một thử nghiệm trên 732 người bệnh nội trú mắc lao lan tỏa liên quan HIV tại Nam Phi.
  > Oral prednisone (1,5 mg/kg for the first 2 weeks of TB therapy), however, did not improve survival in patients with disseminated HIV-associated TB in a recent trial of 732 hospitalized patients in South Africa
  > van Laarhoven A et al. 2026, PMID 43067408
- `p08e073` Corticosteroid | làm giảm nguy cơ | Viêm màng ngoài tim co thắt. Thử nghiệm lớn nhất (n=1400) gợi ý dùng corticosteroid 6 tuần làm giảm nguy cơ viêm màng ngoài tim co thắt (4,4% so với 7,8%; tỷ số nguy cơ 0,56).
  > The largest trial so far (n=1400, 67% HIV-positive, with 21.6% on ART at TB diagnosis), suggested that six weeks of corticosteroids reduced the risk of constrictive pericarditis (4.4% vs 7.8%, hazard ratio 0.56; 95% CI 0.36-0.87)
  > van Laarhoven A et al. 2026, PMID 43067408
- `p08e074` Aspirin | không cho thấy tác động lên | Nhồi máu não trong lao màng não. Ở 237 người lớn mắc lao màng não tại Ấn Độ, một tháng dùng aspirin hoặc clopidogrel liều chuẩn không ảnh hưởng đến đột quỵ hay tử vong.
  > In adults with TB meningitis, one-month standard dose antiplatelet therapy with aspirin or clopidogrel showed no effect on stroke or mortality in a RCT with 237 Indian patients.
  > van Laarhoven A et al. 2026, PMID 43067408
- `p08e075` Metformin | hoạt hóa | Tự thực bào của tế bào chủ. Các cơ chế chống mycobacteria của metformin gồm hoạt hóa AMPK, ức chế tín hiệu mTORC1 và cảm ứng quá trình tự thực (autophagy).
  > Metformin, a first-line antidiabetic drug, is among the most extensively studied HDT candidates in TB. Its antimycobacterial mechanisms include activation of AMPK, suppression of mTORC1 signaling, induction of autophagy
  > He Y et al. 2026, PMID 42459678
- `p08e076` Metformin | không cho thấy tác động lên | Âm hóa nuôi cấy. Metformin không tác động đến các tiêu chí vi sinh ở người bệnh lao không mắc đái tháo đường tại Ấn Độ đang điều trị phác đồ chuẩn.
  > Metformin, an antidiabetic drug with immuno-protective and anti-inflammatory effects showed no effect on microbiological endpoints in Indian non-diabetic TB patients, all of whom received standard anti-TB therapy.
  > van Laarhoven A et al. 2026, PMID 43067408
- `p08e077` Điều trị ức chế PD-1 | thúc đẩy | Lao ngoài phổi, lao lan tỏa. Một nghiên cứu cơ chế cho thấy chẹn PD-1 khi mắc lao gây rối loạn điều hòa TNF-alpha, hoạt hóa matrix metalloproteinase, làm tan rã u hạt và phát tán vi khuẩn.
  > PD-1 blockade during TB elicits TNF-α dysregulation, matrix metalloproteinase (MMP) activation, granuloma disintegration, and ultimately bacterial dissemination
  > He Y et al. 2026, PMID 42459678

### Phase 09

- `p09e001` Protein phản ứng C (CRP) | phát hiện | Bệnh lao. Ở một số bối cảnh, độ chính xác của CRP trong phát hiện bệnh lao tiệm cận mức tối thiểu của Tổ chức Y tế Thế giới, với độ nhạy gộp 74–86% và độ đặc hiệu 67–68%.
  > CRP accuracy approaches the minimum WHO TPP in some settings, with pooled sensitivity estimates of 74–86% and specificity estimates of 67–68%.
  > Mann T et al. 2026, PMID 43044621
- `p09e002` Protein phản ứng C (CRP) | được khuyến cáo cho | Nhiễm HIV. Tổ chức Y tế Thế giới khuyến cáo dùng CRP làm công cụ sàng lọc lao ở người nhiễm HIV.
  > CRP is recommended by WHO as a screening tool in people with HIV28 and is the only host protein biomarker available on an existing point-of-care platform
  > Mann T et al. 2026, PMID 43044621
- `p09e003` Xpert MTB-HR (đáp ứng của người bệnh, 3 gen) | dự báo | Bệnh lao. Ở người tiếp xúc hộ gia đình, Xpert MTB Host Response đạt độ nhạy 61% trong dự báo bệnh lao trong vòng 6 tháng tại độ đặc hiệu tối thiểu 75% của Tổ chức Y tế Thế giới.
  > At the minimum World Health Organization (WHO) specificity threshold of 75% for prediction within 6 months, sensitivity was 61% (95% confidence interval 48–74) for Xpert MTB Host Response
  > Abdulgader SM et al. 2026, PMID 43173276
- `p09e006` Dấu ấn biểu hiện gen cảm ứng interferon trong máu | liên quan với | Bệnh lao. Dấu ấn trong máu của bệnh lao chủ yếu là các gen cảm ứng bởi interferon do bạch cầu trung tính chi phối, gồm tín hiệu interferon gamma và interferon týp I.
  > Modular and pathway analysis revealed that the TB signature was dominated by a neutrophil-driven interferon (IFN)-inducible gene profile, consisting of both IFN-γ and Type I IFNαβ signalling.
  > Berry MP et al. 2010, PMID 20725040
- `p09e007` Dấu ấn biểu hiện gen cảm ứng interferon trong máu | dự báo | Bệnh lao. Kết quả gợi ý rằng sự hoạt hóa mạn tính đáp ứng interferon ở máu ngoại vi xảy ra trước khi bệnh lao hoạt động khởi phát.
  > suggests that chronic peripheral activation of the interferon response precedes the onset of active disease and the inflammatory manifestations of tuberculosis disease
  > Zak DE et al. 2016, PMID 27017310
- `p09e008` Điều trị lao hiệu quả | làm giảm | Dấu ấn biểu hiện gen cảm ứng interferon trong máu. Ở người bệnh lao hoạt động, dấu ấn phiên mã giảm sau 2 tháng điều trị và mất hoàn toàn sau 12 tháng.
  > The transcriptional signature was diminished in active TB patients after 2 months, and completely extinguished by 12 months after treatment
  > Berry MP et al. 2010, PMID 20725040
- `p09e009` Dấu ấn RNA trong máu (blood RNA signature) | dễ nhầm với | Bệnh sarcoid. Điểm số lao gồm ba gen phân biệt kém hơn giữa lao và bệnh sarcoid (AUC 0,79), có thể do hai bệnh cùng có đáp ứng interferon.
  > The tuberculosis score did well across all classes of other diseases (AUC≥0·85) except sarcoidosis (AUC=0·79), which might be the result of the interferon response common to these two diseases.
  > Sweeney TE et al. 2016, PMID 26907218
- `p09e010` Xét nghiệm LF-LAM nước tiểu | được khuyến cáo cho | Bệnh HIV tiến triển. Khuyến cáo của Tổ chức Y tế Thế giới về xét nghiệm LAM nước tiểu tập trung vào người nhiễm HIV tiến triển, nhóm thường gặp lao lan tỏa hơn.
  > WHO recommendations for urinary LAM testing focus on people with advanced HIV disease, in whom disseminated tuberculosis is more common.
  > Mann T et al. 2026, PMID 43044621
- `p09e011` Dấu ấn RNA trong máu (blood RNA signature) | phát hiện | Lao giai đoạn sớm chưa biểu hiện (incipient TB). Một bản phiên mã đơn lẻ (BATF2) và bảy dấu ấn nhiều bản phiên mã do tín hiệu interferon điều hòa có độ chính xác tương đương trong chẩn đoán lao khởi phát (incipient TB).
  > We show that a single transcript (BATF2) and seven other multi-transcript signatures, regulated by interferon signalling, perform with equivalent diagnostic accuracy for incipient tuberculosis.
  > Gupta RK et al. 2020, PMID 31958400
- `p09e012` Dấu ấn RNA trong máu (blood RNA signature) | bị hạn chế bởi | Giá trị dự báo và tỷ lệ hiện mắc. Trong 2 năm, với xác suất trước xét nghiệm giả định 2%, các dấu ấn chỉ vượt nhẹ giá trị dự báo dương mục tiêu 5,8% của Tổ chức Y tế Thế giới.
  > These signatures only marginally surpassed the WHO target positive predictive value of 5·8% over 2 years, assuming 2% pre-test probability and using a cutoff of two standard scores.
  > Gupta RK et al. 2020, PMID 31958400
- `p09e013` Dấu ấn RNA trong máu (blood RNA signature) | tốt hơn | Xét nghiệm giải phóng interferon gamma (IGRA). Ở nơi gánh nặng lao cao, phân tầng điều trị dự phòng bằng bản phiên mã đơn gen mang lại lợi ích ròng lớn hơn so với xét nghiệm giải phóng interferon gamma.
  > Decision curve analysis showed that in high-burden settings, stratifying preventive treatment using single-gene transcripts had greater net benefit than using IGRAs
  > Greenan-Barrett J et al. 2025, PMID 41046860
- `p09e014` Xét nghiệm giải phóng interferon gamma (IGRA) | bị hạn chế bởi | Độ đặc hiệu. Xét nghiệm giải phóng interferon gamma có độ đặc hiệu trong dự báo tiến triển ở nơi gánh nặng lao cao thấp hơn nhiều so với nơi gánh nặng thấp (32% so với 74%).
  > IGRAs approximated the TPP in low-burden settings but showed much lower specificity in high-burden settings (74% [95% CI 72-76] vs 32% [30-35]).
  > Greenan-Barrett J et al. 2025, PMID 41046860
- `p09e015` Dấu ấn RNA trong máu (blood RNA signature) | phát hiện | Lao phổi. Trong các nghiên cứu thẩm định tiến cứu đa trung tâm, một số dấu ấn phiên mã trong máu của vật chủ phân biệt được lao phổi với các bệnh hô hấp khác.
  > Prospective multicenter head-to-head validation studies have compared multiple published host blood transcriptomic signatures using real-time PCR and found that several signatures can distinguish pulmonary TB from other respiratory diseases
  > Yan N et al. 2026, PMID 42707592
- `p09e016` Sai lệch phổ bệnh trong nghiên cứu độ chính xác | ảnh hưởng đến | Độ đặc hiệu. Chủ yếu dùng nhóm chứng khỏe mạnh hoặc nhiễm lao tiềm ẩn có thể làm ước tính quá cao độ đặc hiệu thực tế của các dấu ấn trong máu.
  > some discovery datasets relied mainly on healthy or latent-infection controls, which can overestimate real-world specificity
  > Yan N et al. 2026, PMID 42707592
- `p09e017` Dấu ấn RNA trong máu (blood RNA signature) | tốt hơn | Protein phản ứng C (CRP). Trong lao hạch và lao màng ngoài tim, dấu ấn RNA trong máu tốt hơn protein phản ứng C nhưng chưa đạt tiêu chí tối ưu của Tổ chức Y tế Thế giới.
  > In TB lymphadenitis and pericarditis, blood RNA signatures outperformed C-reactive protein but still did not meet optimal WHO target-product-profile criteria
  > Yan N et al. 2026, PMID 42707592
- `p09e018` Dấu ấn RNA trong máu (blood RNA signature) | dễ nhầm với | Nhiễm trùng không do lao. Kết quả RISK11 dương tính có thể chỉ thoáng qua và có thể phản ánh nhiễm virus xen kẽ cũng như quá trình tiến triển lao.
  > Longitudinal studies of RISK11 further show that positive transcriptomic risk states can be transient and may reflect intercurrent viral infection as well as TB progression biology
  > Yan N et al. 2026, PMID 42707592
- `p09e019` Nhiễm HIV | ảnh hưởng đến | Dấu ấn RNA trong máu (blood RNA signature). Ở người nhiễm HIV, tình trạng hoạt hóa miễn dịch nền làm thay đổi hiệu năng theo ngưỡng của các dấu ấn phiên mã.
  > In people living with HIV, transcriptomic biomarkers can provide diagnostic and prognostic information, but background immune activation changes threshold behavior and implementation requirements
  > Yan N et al. 2026, PMID 42707592
- `p09e020` Vaccine BCG | không cho thấy tác động lên | Dấu ấn RNA trong máu (blood RNA signature). Mức biểu hiện của bộ ba gen không bị gây nhiễu bởi tình trạng nhiễm HIV, kháng thuốc của vi khuẩn hay tiêm vắc xin BCG.
  > Expression of the three-gene set was not confounded by HIV infection status, bacterial drug resistance, or BCG vaccination.
  > Sweeney TE et al. 2016, PMID 26907218
- `p09e021` Xpert MTB-HR (đáp ứng của người bệnh, 3 gen) | sử dụng | Dấu ấn RNA trong máu (blood RNA signature). Xpert MTB Host Response, xét nghiệm dạng hộp dựa trên dấu ấn ba gen, đã cho thấy khả năng phân loại ban đầu tốt trong các đánh giá đa quốc gia.
  > Xpert MTB Host Response, a cartridge based on a three-gene signature, has demonstrated strong triage capabilities in multinational evaluations.
  > Zhang X et al. 2026, PMID 42585900
- `p09e022` Hiệu ứng lô (batch effect) | liên quan với | Yếu tố gây nhiễu. Hiệu ứng lô gây nhiễu với kết cục nghiên cứu có thể dẫn đến kết luận sai lệch về sinh học hoặc lâm sàng.
  > Of more concern are cases in which batch effects are confounded with an outcome of interest and result in misleading biological or clinical conclusions.
  > Leek JT et al. 2010, PMID 20838408
- `p09e023` Hiệu ứng lô (batch effect) | hạn chế | Tích hợp dữ liệu đa omics. Cần đánh giá và giảm hiệu ứng lô để bảo đảm dữ liệu đa omics đáng tin cậy và lặp lại được.
  > Assessing and mitigating batch effects is crucial for ensuring the reliability and reproducibility of omics data and minimizing the impact of technical variations on biological interpretation.
  > Yu Y et al. 2024, PMID 39363244
- `p09e024` Phân ngẫu nhiên mẫu vào các lô | làm giảm | Hiệu ứng lô (batch effect). Nên thu thập mẫu theo cách ngẫu nhiên khi thiết kế nghiên cứu để hạn chế hiệu ứng lô, nhất là khi hiệu ứng cần khảo sát nhỏ.
  > It is important to ensure that the samples are collected in a randomized manner if possible. If the degree of treatment effect of interest is minor in the study, the study may be more susceptible to batch effects
  > Yu Y et al. 2024, PMID 39363244
- `p09e025` Hiệu chỉnh hiệu ứng lô bằng thuật toán | làm giảm | Hiệu ứng lô (batch effect). Trong dữ liệu giải trình tự RNA gộp về lao, hiệu ứng lô do khác biệt kỹ thuật đã được loại bỏ sau khi hiệu chỉnh lô.
  > indicative of batch effects in the data due to technical variation in RNA sequencing. These batch effects were eliminated after batch correction
  > Gupta RK et al. 2020, PMID 31958400
- `p09e026` Định lượng theo tỷ số với vật liệu tham chiếu chung | làm giảm | Hiệu ứng lô (batch effect). Định lượng dữ liệu đa omics theo tỷ số so với vật liệu tham chiếu chung có tiềm năng loại bỏ hiệu ứng lô.
  > Quantifying multiomics data in a “ratio” scale during data generation stage has the potential to get rid of the enigmatic batch effects when common reference materials are adopted
  > Yu Y et al. 2024, PMID 39363244
- `p09e027` Dấu ấn biểu hiện gen cảm ứng interferon trong máu | thuộc về | Dấu ấn RNA trong máu (blood RNA signature). Mô đun gen đáp ứng interferon là mô đun duy nhất xuất hiện vượt mức trong dấu ấn nguy cơ lao.
  > the gene module “interferon response” was the sole module that was over-represented in the risk signature
  > Zak DE et al. 2016, PMID 27017310
- `p09e028` Thiết kế thử nghiệm thích ứng (MAMS) | cải thiện | Các thuốc lao đang phát triển. Thiết kế nhiều nhánh, nhiều giai đoạn có thể đẩy nhanh phát triển thuốc bằng cách thử đồng thời nhiều thuốc, liều hoặc phối hợp.
  > innovative approaches such as multi-arm and multistage designs can accelerate the drug development process by testing multiple drugs, doses, or combinations simultaneously
  > Gillespie SH et al. 2024, PMID 38735303
- `p09e029` Tế bào đuôi gai dạng tương bào (plasmacytoid dendritic cell) | thường gặp hơn ở | Lao phổi. Ở phổi khỉ, lao phổi đặc trưng bởi sự tràn vào của tế bào tua dạng tương bào, đại thực bào đáp ứng interferon và đáp ứng của tế bào T hoạt hóa.
  > Three defining features of PTB in macaque lungs include the influx of plasmacytoid dendritic cells (pDCs), an Interferon (IFN)-responsive macrophage population, and activated T cell responses.
  > Esaulova E et al. 2021, PMID 33340449
- `p09e030` Tế bào NK | thường gặp hơn ở | Nhiễm lao, lao tiềm ẩn. Một phân nhóm tế bào diệt tự nhiên CD27+ tích tụ ở phổi khỉ nhiễm lao tiềm ẩn và cũng được phát hiện trong máu người nhiễm lao tiềm ẩn.
  > In contrast, a CD27+ Natural killer (NK) cell subset accumulated in the lungs of LTBI macaques. This NK cell population was also detected in the circulation of LTBI individuals.
  > Esaulova E et al. 2021, PMID 33340449
- `p09e031` Tế bào đuôi gai dạng tương bào (plasmacytoid dendritic cell) | sản xuất | Interferon týp I. Ở khỉ mắc lao, tế bào tua dạng tương bào tại phổi là nguồn quan trọng của đáp ứng interferon týp I.
  > in addition to monocytes in the blood, locally in the lung, pDCs and T cells are important sources of type I and type II IFN responses, respectively.
  > Esaulova E et al. 2021, PMID 33340449
- `p09e032` Giải trình tự RNA đơn bào | bỏ sót | Bạch cầu trung tính. Giải trình tự RNA đơn bào ở phổi khỉ không phân tích được bạch cầu trung tính, có thể do hàm lượng RNA thấp hoặc có RNase.
  > First, we were not able to profile neutrophils, that are well known to play a role in response to TB (), by scRNA-seq, either because of low RNA content or the presence of RNases
  > Esaulova E et al. 2021, PMID 33340449
- `p09e033` Tế bào Th17 | liên quan với | Kiểm soát vi khuẩn trong u hạt. Các u hạt ở khỉ kiểm soát được vi khuẩn giàu tế bào T týp 1 và týp 17, tế bào T dạng gốc và tế bào T gây độc.
  > Granulomas that drove bacterial control were characterized by cellular ecosystems enriched for type 1-type 17, stem-like, and cytotoxic T cells
  > Gideon HP et al. 2022, PMID 35483355
- `p09e034` Tế bào mast | liên quan với | Vi khuẩn tồn tại dai dẳng trong u hạt. Ở khỉ, vi khuẩn tồn tại dai dẳng trong các u hạt giàu tế bào mast, tế bào nội mô, nguyên bào sợi và tương bào.
  > Bacterial persistence occurred in granulomas enriched for mast, endothelial, fibroblast, and plasma cells, signaling amongst themselves via type 2 immunity and wound-healing pathways.
  > Gideon HP et al. 2022, PMID 35483355
- `p09e037` Tế bào T điều hòa (regulatory T cell) | gặp ở | U hạt lao. U hạt lao ở người có vi môi trường nghèo interferon gamma, giàu TGF-β, tế bào T điều hòa và tế bào dòng tủy IDO1+ PD-L1+.
  > This atlas shows an IFN-γ-depleted microenvironment enriched for TGF-β, regulatory T cells and IDO1+ PD-L1+ myeloid cells.
  > McCaffrey EF et al. 2022, PMID 35058616
- `p09e038` Đại thực bào bọt | thúc đẩy | Mycobacterium tuberculosis (vi khuẩn lao). Trong ống nghiệm, đại thực bào bọt TREM2+ chứa số vi khuẩn sống nhiều gấp khoảng hai lần đại thực bào đối chứng không phân cực.
  > In vitro, macrophages enriched in the TREM2⁺ foamy phenotype harbored approximately twice as many viable bacilli as unpolarized controls.
  > Teles RMB et al. 2026, PMID 42875426
- `p09e039` PDIM (lipid phthiocerol dimycocerosate) | liên quan với | Thụ thể TREM2. Các lipid của Mycobacterium tuberculosis, gồm PDIM, có liên quan với việc cảm ứng kiểu hình đại thực bào TREM2+ chứa nhiều lipid.
  > Mycobacterium tuberculosis (Mtb)-derived lipids, including phthiocerol dimycocerosates (PDIM) and mycolic acids, are associated with the induction of a TREM2⁺ lipid-laden macrophage phenotype
  > Teles RMB et al. 2026, PMID 42875426
- `p09e040` Acid mycolic | liên quan với | Thụ thể TREM2. Các lipid của Mycobacterium tuberculosis, gồm acid mycolic, có liên quan với việc cảm ứng kiểu hình đại thực bào TREM2+ chứa nhiều lipid.
  > Mycobacterium tuberculosis (Mtb)-derived lipids, including phthiocerol dimycocerosates (PDIM) and mycolic acids, are associated with the induction of a TREM2⁺ lipid-laden macrophage phenotype
  > Teles RMB et al. 2026, PMID 42875426
- `p09e041` Vitamin D | ức chế | Thụ thể TREM2. Trên đại thực bào nuôi cấy, 1,25-dihydroxyvitamin D3 liên quan với giảm biểu hiện TREM2 và giảm khả năng sống của Mycobacterium tuberculosis nội bào.
  > Treatment with 1,25-dihydroxyvitamin D₃ (1,25(OH)₂D₃) is associated with reduced TREM2 expression, decreased lipid droplet accumulation, enhanced autophagy, and reduced intracellular Mtb viability
  > Teles RMB et al. 2026, PMID 42875426
- `p09e043` Tế bào Th17 | liên quan với | U hạt lao. Các u hạt phổi ở khỉ kiểm soát được vi khuẩn có nhiều tế bào T loại 1-loại 17, tế bào T dạng gốc và tế bào T gây độc.
  > Granulomas that drove bacterial control were characterized by cellular ecosystems enriched for type 1-type 17, stem-like, and cytotoxic T cells engaged in pro-inflammatory signaling networks involving diverse cell populations.
  > Gideon HP et al. 2022, PMID 35483355
- `p09e044` Đo tế bào dòng chảy và đo khối phổ tế bào | đo lường | CD137 (4-1BB), điểm kiểm soát miễn dịch. Một nghiên cứu dùng đếm tế bào dòng chảy để đo CD137 trên tế bào T CD4 trong máu trước và sau khi kích thích bằng kháng nguyên CFP-10.
  > Yan et al (37) used flow cytometry to measure CD137 expression on CD4^+ T cells in peripheral blood before and after stimulation with the TB-specific antigen CFP-10.
  > Nasir Goronyo N et al. 2025, PMID 41256867
- `p09e045` CD137 (4-1BB), điểm kiểm soát miễn dịch | liên quan với | Bệnh lao. Trong một nghiên cứu, tỷ lệ tế bào T CD4 mang CD137 ở người bệnh lao cao hơn so với người nhiễm lao tiềm ẩn và người hiến khỏe mạnh.
  > They reported a higher percentage of CD137^+ CD4^+ T cells in TB patients compared to healthy donors (p<0.0001). The LTBI group also showed higher CD137^+ CD4^+ T cells than healthy donors (p=0.0012) but lower than TB patients (p=0.0045).
  > Nasir Goronyo N et al. 2025, PMID 41256867
- `p09e047` Tiêm nhắc lại BCG | hoạt hóa | Tế bào T CD4+. Ở thanh thiếu niên Nam Phi, tiêm nhắc lại BCG làm tăng có ý nghĩa đáp ứng tế bào T CD4 đặc hiệu BCG vốn đã cao trước khi tiêm.
  > By contrast, high levels of pre-vaccination BCG-specific CD4 T cell responses were observed in all arms. BCG revaccination boosted the BCG-specific CD4 T cell responses significantly
  > Nemes E et al. 2018, PMID 29996082
- `p09e048` Vaccine H4:IC31 | hoạt hóa | Tế bào T CD4+. Tiêm vaccine H4:IC31 làm tăng có ý nghĩa đáp ứng tế bào T CD4 đặc hiệu Ag85B và TB10.4, vốn thấp trước khi tiêm.
  > Ag85B- and TB10.4-specific CD4 T cell responses were low before vaccination and H4:IC31® induced significant increases in these responses.
  > Nemes E et al. 2018, PMID 29996082
- `p09e050` Protein phản ứng C (CRP) | được khuyến cáo cho | Sàng lọc lao. Tổ chức Y tế Thế giới khuyến cáo dùng protein phản ứng C để sàng lọc lao ở người nhiễm HIV; có thể đo tại điểm chăm sóc bằng máu đầu ngón tay.
  > CRP is recommended by WHO as a screening tool in people with HIV28 and is the only host protein biomarker available on an existing point-of-care platform using finger-prick capillary blood.
  > Mann T et al. 2026, PMID 43044621
- `p09e051` Protein phản ứng C (CRP) | bị hạn chế bởi | Hồ sơ sản phẩm mục tiêu của WHO. Trong các phân tích gộp, protein phản ứng C không đạt mục tiêu hiệu năng của xét nghiệm sàng lọc, dù có thể đo được tại điểm chăm sóc.
  > C-reactive protein (CRP) has been evaluated in many studies, and while it does not meet performance targets in meta-analyses, it can be measured using POC testing platforms (8, 9).
  > Gaeddert M et al. 2024, PMID 39445833
- `p09e052` Dấu ấn đa protein trong máu vật chủ | phát hiện | Bệnh lao. Một số dấu ấn và tổ hợp protein trong máu đạt tiêu chí sàng lọc, nhưng đa số chỉ được đánh giá trong một nghiên cứu nhỏ, có khả năng sai lệch, cần thẩm định thêm.
  > A number of individual biomarkers and biomarker signatures met the TPP performance criteria for a screening test and are promising. However, most markers were evaluated by only one study each in small study populations that were likely selected in a biased manner and require further validation.
  > Gaeddert M et al. 2024, PMID 39445833
- `p09e053` Điều trị lao hiệu quả | làm giảm | IP-10 (CXCL10). IP-10 và protein phản ứng C giảm nhanh trong tuần điều trị lao đầu tiên, có thể là chỉ dấu sớm của tác dụng diệt khuẩn.
  > Furthermore, the rapid decline of IP-10 and CRP within the first week of treatment can serve as an early indicator of an appropriate bactericidal effect
  > Alfarafisa NM et al. 2026, PMID 42631269
- `p09e054` MMP-8 (metalloproteinase nền 8) | dự báo | Âm hóa nuôi cấy. Trong một nghiên cứu, MMP-8 trên 3000 pg/mL ở tháng thứ hai là yếu tố dự báo độc lập tình trạng nuôi cấy còn dương tính.
  > a high MMP-8 level (>3000 pg/mL) at the second month was identified as an independent predictor of persistent culture positivity
  > Alfarafisa NM et al. 2026, PMID 42631269
- `p09e056` Dấu ấn RNA trong máu (blood RNA signature) | dự báo | Lao giai đoạn sớm chưa biểu hiện (incipient TB). Độ chính xác của tám dấu ấn phiên mã trong máu đối với lao giai đoạn khởi phát (incipient) giảm khi càng xa thời điểm phát bệnh; không dấu ấn nào đạt mức tối thiểu trong 2 năm.
  > The accuracy of all eight signatures declined markedly with increasing intervals to disease. No signature met the minimum WHO target product profile parameters for incipient tuberculosis biomarkers over a 2-year period.
  > Gupta RK et al. 2020, PMID 31958400
- `p09e057` Phân tích hệ chuyển hóa | dự báo | Bệnh lao. Dấu ấn chuyển hóa xuyên châu Phi nhận diện người sẽ tiến triển thành bệnh lao với độ nhạy 69% ở độ đặc hiệu 75% trong 5 tháng trước chẩn đoán.
  > We generated a trans-African metabolic biosignature for TB, which identifies future progressors both on blinded test samples and in external data sets and shows a performance of 69% sensitivity at 75% specificity in samples within 5 months of diagnosis.
  > Weiner J et al. 2018, PMID 30523338
- `p09e058` Phân tích hệ chuyển hóa | phát hiện | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Các dấu ấn chuyển hóa tiên lượng, phù hợp với bệnh chưa có triệu chứng, cho thấy biến đổi sớm đến 12 tháng trước khi chẩn đoán lao.
  > These prognostic metabolic signatures are consistent with development of subclinical disease prior to manifestation of active TB. Metabolic changes associated with pre-symptomatic disease are observed as early as 12 months prior to TB diagnosis
  > Weiner J et al. 2018, PMID 30523338
- `p09e059` Phân tích hệ chuyển hóa | bị hạn chế bởi | Yếu tố gây nhiễu. Các nghiên cứu chuyển hóa học về đáp ứng điều trị thường hạn chế do hiệu chỉnh yếu tố nhiễu chưa đủ, cỡ mẫu nhỏ và ít thẩm định ngoài.
  > Common limitations included inadequate adjustment for confounders and, in prediction models, small sample sizes and limited external validation.
  > Nguyen HTT et al. 2026, PMID 42121982
- `p09e060` Mycobacterium tuberculosis (vi khuẩn lao) | hoạt hóa | IDO1 (indoleamine 2,3-dioxygenase). Nghiên cứu trên động vật và người cho thấy nhiễm Mycobacterium tuberculosis làm tăng biểu hiện IDO1 của vật chủ, tăng chuyển hóa tryptophan thành kynurenine.
  > Animal and human studies have demonstrated that host indoleamine 2,3-dioxygenase 1 (IDO1) is upregulated in response to infection with Mycobacterium tuberculosis, resulting in increased tryptophan metabolism to kynurenine.
  > Collins JM et al. 2026, PMID 41037490
- `p09e061` Tỷ số kynurenine trên tryptophan | liên quan với | Bệnh lao. Tỷ số kynurenine trên tryptophan huyết tương tăng trong bệnh lao và trở lại khi điều trị hiệu quả, cho thấy tiềm năng làm dấu ấn sinh học.
  > In TB disease, this is evidenced by elevation of the plasma kynurenine to tryptophan ratio, which is reversed with effective TB treatment, thus showing utility as a potential diagnostic and therapeutic biomarker.
  > Collins JM et al. 2026, PMID 41037490
- `p09e062` Tỷ số kynurenine trên tryptophan | dự báo | Tử vong do lao. Tỷ số kynurenine trên tryptophan huyết tương cao lúc chẩn đoán lao phổi có liên quan đến âm hóa nuôi cấy chậm hơn và tử vong cao hơn.
  > Higher plasma Kyn/Trp ratio values at pulmonary TB diagnosis have been associated with longer time to culture clearance [19] and higher mortality [43].
  > Collins JM et al. 2026, PMID 41037490
- `p09e063` D-1-methyltryptophan (chất ức chế IDO) | ức chế | IDO1 (indoleamine 2,3-dioxygenase). Các nhà nghiên cứu dùng chất ức chế IDO D-1-methyltryptophan trong mô hình nhiễm cấp Mycobacterium tuberculosis liều cao ở linh trưởng.
  > The same group of investigators administered the IDO inhibitor D-1 methyl tryptophan (D1MT) in an high-Mtb-dose acute infection model
  > Collins JM et al. 2026, PMID 41037490
- `p09e064` D-1-methyltryptophan (chất ức chế IDO) | làm giảm | Mycobacterium tuberculosis (vi khuẩn lao). Ở linh trưởng, D-1-methyltryptophan dùng đơn độc làm giảm tải lượng vi khuẩn và tổn thương phổi, đồng thời tăng sống còn.
  > When given alone, D1MT was found to reduce bacterial burden and lung damage and lead to increased survival [22].
  > Collins JM et al. 2026, PMID 41037490
- `p09e065` IDO1 (indoleamine 2,3-dioxygenase) | nằm trong | U hạt lao. U hạt lao ở người có vi môi trường nghèo interferon gamma, giàu TGF-beta, tế bào T điều hòa và tế bào dòng tủy mang IDO1 và PD-L1.
  > This atlas shows an IFN-γ-depleted microenvironment enriched for TGF-β, regulatory T cells and IDO1+ PD-L1+ myeloid cells.
  > McCaffrey EF et al. 2022, PMID 35058616
- `p09e066` Điểm kiểm soát miễn dịch PD-1/PD-L1 | dự báo | Bệnh lao. Mức phiên mã PD-L1 trong máu tăng từ 8,5 đến 5 tháng trước chẩn đoán và dự báo tiến triển từ nhiễm tiềm ẩn sang lao hoạt động (AUC 0,73).
  > Within 8.5 to 5 months of clinical diagnosis, PD-L1 transcript levels were significantly elevated in progressors and predictive of progression from latent to active disease (area under the curve = 0.73, CI 0.56-0.91)
  > McCaffrey EF et al. 2022, PMID 35058616
- `p09e067` Vaccine BCG | hoạt hóa | Bạch cầu đơn nhân. Ở người tình nguyện khỏe mạnh, tiêm BCG làm tăng gấp đôi việc giải phóng TNF và IL-1beta từ bạch cầu đơn nhân khi gặp vi khuẩn và nấm không liên quan.
  > bacille Calmette-Guérin (BCG) vaccination in healthy volunteers led not only to a four- to sevenfold increase in the production of IFN-γ, but also to a twofold enhanced release of monocyte-derived cytokines, such as TNF and IL-1β, in response to unrelated bacterial and fungal pathogens.
  > Kleinnijenhuis J et al. 2012, PMID 22988082
- `p09e068` Thụ thể NOD2 | cần thiết cho | Miễn dịch huấn luyện (trained immunity). Hiệu ứng huấn luyện miễn dịch do BCG được khởi phát qua thụ thể NOD2 và thực hiện nhờ tăng trimethyl hóa lysine 4 của histone 3.
  > These training effects were induced through the NOD2 receptor and mediated by increased histone 3 lysine 4 trimethylation.
  > Kleinnijenhuis J et al. 2012, PMID 22988082
- `p09e071` Interleukin-1 | cần thiết cho | Miễn dịch huấn luyện (trained immunity). Các nghiên cứu di truyền, biểu sinh và miễn dịch học đã xác nhận vai trò quan trọng của IL-1beta trong việc tạo miễn dịch được huấn luyện.
  > The importance of IL-1β for the induction of trained immunity was validated through genetic, epigenetic, and immunological studies.
  > Arts RJW et al. 2018, PMID 29324233
- `p09e072` Vaccine BCG | không cho thấy tác động lên | Đại thực bào phế nang. Đánh giá đại thực bào phế nang người trước và sau tiêm BCG trong da không thấy miễn dịch được huấn luyện.
  > Intradermal BCG assessments before and after immunization in human AMs showed no trained immunity.
  > Sundaram K et al. 2026, PMID 42746448
- `p09e073` Tiêm nhắc lại BCG | không cho thấy tác động lên | Nhiễm lao, lao tiềm ẩn. Sáu thử nghiệm ngẫu nhiên với 2400 người tham gia cho thấy tiêm nhắc lại BCG không ảnh hưởng có ý nghĩa đến chuyển đổi QuantiFERON ban đầu hoặc bền vững.
  > Six RCTs, involving 2400 participants, showed no significant effect of BCG revaccination on initial (RR 0.99) or sustained (RR 0.80) QFT conversion, showing only modest effectiveness against MTB.
  > Ali SH et al. 2026, PMID 41689765
- `p09e075` Tiêm nhắc lại BCG | làm giảm nguy cơ | Nhiễm trùng không do lao. Trong phân tích gộp, tiêm nhắc lại BCG làm tăng biến cố bất lợi nhưng giảm nguy cơ nhiễm trùng đường hô hấp trên (tỷ số nguy cơ 0,37).
  > Safety analysis indicated increased adverse events, though a reduced risk of upper respiratory tract infections (RR 0.37) was noted.
  > Ali SH et al. 2026, PMID 41689765
- `p09e076` Tiêm nhắc lại BCG | hoạt hóa | Tế bào T CD8+. Tiêm nhắc lại BCG làm tăng vừa phải đáp ứng tế bào T CD8 và tế bào T CD4 sản xuất cytokine.
  > Immunogenicity evaluation showed a moderate increase in CD8+ T cell (p = .01) and cytokine-producing CD4+ T cell responses (p = .008).
  > Ali SH et al. 2026, PMID 41689765
- `p09e077` Mycobacterium tuberculosis (vi khuẩn lao) | ảnh hưởng đến | Tái lập trình biểu sinh. Mycobacterium tuberculosis định hình lại hệ biểu sinh của vật chủ bằng cách làm thay đổi methyl hóa DNA, biến đổi histone và mạng lưới RNA không mã hóa.
  > Recent high-throughput sequencing and epigenomic studies have shown that Mtb reshapes the host epigenetic landscape by altering DNA methylation, histone modifications (including acetylation and methylation), and non-coding RNA networks.
  > Ding X et al. 2026, PMID 42055141
- `p09e080` U hạt lao | có chứa | IDO1 (indoleamine 2,3-dioxygenase). IDO1 và PD-L1 được ghi nhận tăng ở đại thực bào trong u hạt lao ở người.
  > A key finding was the identification of IDO1 and PD-L1 as enriched in macrophages of the granulomas
  > Lawrence AE, Tan S 2025, PMID 39847659
- `p09e081` IDO1 (indoleamine 2,3-dioxygenase) | điều hòa | U hạt lao. Ở khỉ macaque mắc lao phổi, ức chế IDO1 làm thay đổi tổ chức u hạt và tăng di chuyển tế bào T đang tăng sinh vào lõi tổn thương.
  > inhibiting IDO-1 activity in macaques with PTB altered granuloma organization and increased proliferating T cell translocation to the lesion core
  > Esaulova E et al. 2021, PMID 33340449
- `p09e082` Bedaquiline | thấm kém vào | U hạt hoại tử bã đậu. Bedaquiline thấm kém vào trung tâm u hạt hoại tử, làm giảm liều hiệu dụng đến được vi khuẩn ở vùng lõi.
  > some antibiotics such as bedaquiline and moxifloxacin penetrate into the center of the lesion poorly17, 18, reducing the effective dose delivered to the bacteria residing in the granuloma core
  > Lawrence AE, Tan S 2025, PMID 39847659
- `p09e083` Moxifloxacin | thấm kém vào | U hạt hoại tử bã đậu. Moxifloxacin thấm kém vào trung tâm u hạt hoại tử, làm giảm liều hiệu dụng đến được vi khuẩn ở vùng lõi.
  > some antibiotics such as bedaquiline and moxifloxacin penetrate into the center of the lesion poorly17, 18, reducing the effective dose delivered to the bacteria residing in the granuloma core
  > Lawrence AE, Tan S 2025, PMID 39847659
- `p09e084` Isoniazid | bị hạn chế bởi | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Isoniazid kém hiệu quả hơn đối với Mycobacterium tuberculosis ở trạng thái không nhân lên.
  > among the first-line antibiotics, isoniazid is less effective against non-replicating Mtb
  > Lawrence AE, Tan S 2025, PMID 39847659
- `p09e086` Mô lympho liên quan phế quản cảm ứng (iBALT) | thường gặp hơn ở | Nhiễm lao, lao tiềm ẩn. Khỉ macaque nhiễm lao tiềm ẩn có các nang tế bào B lớn, hoàn chỉnh trong mô lympho cảm ứng liên quan phế quản (iBALT), với tế bào T khu trú bên trong.
  > macaques with LTBI demonstrated well-formed and large B cell lymphoid follicles within inducible Bronchus associated tissue (iBALT) located near the airway, within which CD3+ T cells localized effectively
  > Esaulova E et al. 2021, PMID 33340449
- `p09e087` Xpert MTB-HR (đáp ứng của người bệnh, 3 gen) | được dùng trên | Máu. Xpert MTB Host Response thực hiện được trên máu mao mạch đầu ngón tay và cho kết quả trong vòng 1 giờ.
  > The Xpert HR test accommodates fingerstick capillary blood samples and can deliver results within 1 h of test initiation.
  > Alkabab Y et al. 2025, PMID 41246462
- `p09e088` Xpert MTB-HR (đáp ứng của người bệnh, 3 gen) | phát hiện | Lao phổi. Trên máu mao mạch, Xpert HR đạt độ nhạy 91% và độ đặc hiệu 45% đối với lao phổi ở ngưỡng được tối ưu theo yêu cầu độ nhạy của xét nghiệm phân loại.
  > For capillary blood, Xpert HR sensitivity was 91% and specificity was 45% when using an Xpert HR TB score threshold optimised to meet the TPP for a TB triage test minimal sensitivity recommendation
  > Alkabab Y et al. 2025, PMID 41246462
- `p09e089` Xpert MTB-HR (đáp ứng của người bệnh, 3 gen) | bị hạn chế bởi | Nhiễm HIV. Độ đặc hiệu của Xpert HR chỉ đạt 18% ở người nhiễm HIV so với 53% ở người không nhiễm, trong khi độ nhạy không khác biệt.
  > In pre-specified analyses, AUC point estimates and sensitivity did not differ by HIV status, but specificity was only 18% among PLWH versus 53% among people without HIV.
  > Alkabab Y et al. 2025, PMID 41246462
- `p09e090` Nhiễm HIV | hoạt hóa | Interferon týp I. HIV thúc đẩy đáp ứng interferon týp I kháng virus, cũng là đáp ứng tạo nên các dấu ấn phiên mã của bệnh lao.
  > HIV drives anti-viral type-1 interferon host responses that underlie TB transcriptomic signatures
  > Alkabab Y et al. 2025, PMID 41246462
- `p09e092` Dấu ấn RNA trong máu (blood RNA signature) | bị hạn chế bởi | Hồ sơ sản phẩm mục tiêu của WHO. Độ chính xác của các dấu ấn trong máu giảm khi khoảng cách đến lúc phát bệnh dài hơn; không dấu ấn nào đạt hồ sơ sản phẩm đích tối thiểu của WHO cho lao mới chớm trong 2 năm.
  > The accuracy of all eight signatures declined markedly with increasing intervals to disease. No signature met the minimum WHO target product profile parameters for incipient tuberculosis biomarkers over a 2-year period.
  > Gupta RK et al. 2020, PMID 31958400
- `p09e093` Dấu ấn RNA trong máu (blood RNA signature) | bỏ sót | Thể bệnh ít vi khuẩn. Dấu ấn nguy cơ trong máu chẩn đoán được lao trẻ em nuôi cấy dương tính nhưng không chẩn đoán được thể nuôi cấy âm tính.
  > The risk signature could also diagnose culture positive childhood tuberculosis, but not culture negative childhood disease.
  > Zak DE et al. 2016, PMID 27017310
- `p09e094` Bệnh sarcoid | dễ nhầm với | Bệnh lao. Thang điểm ba gen phân biệt bệnh sarcoid với lao kém hơn các bệnh khác (AUC 0,79), có thể do hai bệnh có chung đáp ứng interferon.
  > The tuberculosis score did well across all classes of other diseases (AUC≥0·85) except sarcoidosis (AUC=0·79), which might be the result of the interferon response common to these two diseases.
  > Sweeney TE et al. 2016, PMID 26907218
- `p09e096` Nuôi cấy MGIT 960 | bị hạn chế bởi | Tạp nhiễm trong nuôi cấy. Theo dõi điều trị bằng thời gian dương tính MGIT nhiều lần dễ bị tạp nhiễm vi khuẩn miệng, gây kết quả dương tính giả.
  > serial measurements of MGIT time to positivity, to monitor the response to therapy, considering that these methods are prone to contamination with oral bacteria that cause false positive results
  > Gillespie SH et al. 2024, PMID 38735303

### Phase 10

- `p10e001` CBL (men ubiquitin ligase của vật chủ) | hạn chế | Mycobacterium tuberculosis (vi khuẩn lao). Men ubiquitin ligase CBL của vật chủ tương tác với LpqN và đóng vai trò yếu tố hạn chế, làm giảm sự phát triển của M. tuberculosis trong đại thực bào.
  > additionally have identified the CBL ubiquitin ligase as a protein that interacts both physically and genetically with LpqN and functions as a host restriction factor for Mtb, limiting bacterial growth in macrophages.
  > Penn BH et al. 2018, PMID 30118682
- `p10e002` Glycolipid phenol (phenolic glycolipid) | gây ra | Ho (tần suất và cường độ). Glycolipid phenol tinh chế từ chủng HN878 có khả năng lây truyền cao kích hoạt các nơron cảm thụ đau và đủ để gây ho ở chuột lang.
  > Here we identify a phenolic glycolipid (PGL) produced by the hypertransmissible Mtb strain HN878 as an additional activator of mouse and human nociceptive neurons, and we show that purified PGL is sufficient to induce cough in guinea pigs.
  > Naqvi KF et al. 2026, PMID 43078934
- `p10e003` Dòng 2 (Đông Á, Beijing) | sản xuất | Glycolipid phenol (phenolic glycolipid). Glycolipid phenol do các chủng M. tuberculosis thuộc dòng 2 sản xuất và là chất chủ vận trên các nơron cảm thụ đau.
  > In this Article, we identify PGL as a nociceptive neuron agonist produced by lineage 2 Mtb strains.
  > Naqvi KF et al. 2026, PMID 43078934
- `p10e005` Mô hình khỉ | mô phỏng | Bệnh lao. Linh trưởng không phải người là mô hình tốt của bệnh lao ở người vì tái hiện toàn bộ phổ diễn tiến nhiễm trùng và tổn thương bệnh học như ở người.
  > Nonhuman primates have emerged as an excellent model of human tuberculosis, in large part because they recapitulate the full spectrum of infection outcome and pathology seen in humans.
  > Scanga CA, Flynn JL 2014, PMID 25213189
- `p10e006` LTA4H (enzyme leukotriene A4 hydrolase) | ảnh hưởng đến | Dexamethasone. Một đa hình đơn nucleotide ở vùng khởi động của LTA4H liên quan đến đáp ứng với dexamethasone bổ trợ trong lao màng não; chỉ người bệnh có kiểu gen biểu hiện cao được hưởng lợi.
  > We confirm its association with disease severity and intra-cerebral inflammatory response in meningeal TB and we show the SNP is associated with response to adjunctive dexamethasone treatment, with only individuals with the high-expression LTA4H genotype deriving benefit from this standard-of-care anti-inflammatory therapy.
  > Tobin DM et al. 2012, PMID 22304914
- `p10e007` MMP9 (enzyme phân hủy chất nền) | thúc đẩy | Phá hủy mô phổi. Hoạt tính MMP tăng trong u hạt, đặc biệt MMP-1, MMP-8 và MMP-9, làm thoái hóa chất nền ngoại bào và tạo vòng xoắn hủy hoại mô cùng sự gia tăng của vi khuẩn.
  > Elevated MMP activity in TB granulomas, particularly MMP-1, MMP-8, and MMP-9, degrades the extracellular matrix, creating a self-perpetuating cycle of tissue destruction and pathogen expansion
  > Chai Q et al. 2026, PMID 42598086
- `p10e008` Mycobacterium tuberculosis (vi khuẩn lao) | gây ra | Chết tế bào phụ thuộc sắt (ferroptosis). Trong mô hình đại thực bào chuột, tế bào nhiễm M. tuberculosis tích tụ lipid bị peroxy hóa và chết theo cơ chế ferroptosis.
  > In a mouse macrophage model, M. tuberculosis-infected cells accumulate peroxidated lipids and die through ferroptosis169.
  > Warner DF et al. 2025, PMID 40588584
- `p10e009` ESAT-6 (gen esxA) | hoạt hóa | Bẫy ngoại bào của bạch cầu trung tính (NET). Trong điều kiện in vitro, sự hình thành bẫy ngoại bào của bạch cầu trung tính được thúc đẩy bởi yếu tố tác động EsxA (ESAT-6) của M. tuberculosis.
  > In vitro, NET formation is mediated by the M. tuberculosis effector EsxA (also known as ESAT-6)132.
  > Warner DF et al. 2025, PMID 40588584
- `p10e010` Mycobacterium tuberculosis (vi khuẩn lao) | ức chế | Quá trình trưởng thành của phagosome. M. tuberculosis tồn tại trong đại thực bào và làm đảo lộn đáp ứng miễn dịch của vật chủ bằng nhiều cơ chế, trong đó có ức chế sự trưởng thành của thể thực bào.
  > infects and survives within macrophages, subverting the host immune response by multiple mechanisms including inhibition of phagosome maturation and downregulation of antigen presenting molecules
  > Reichmann MT et al. 2026, PMID 41499279
- `p10e013` Nitric oxide | ảnh hưởng đến | Mycobacterium tuberculosis (vi khuẩn lao). Tốc độ phát triển nội bào của M. tuberculosis khác biệt rõ giữa các đại thực bào do sự khác nhau về hoạt tính iNOS giữa từng tế bào.
  > At the single-cell level, Rutschmann et al. showed that intracellular Mtb growth rates differ substantially between macrophages due to cell-to-cell variation in inducible nitric oxide synthase (iNOS) activity (154).
  > Redondo JA et al. 2026, PMID 41914736
- `p10e014` Giải trình tự RNA đồng thời của vi khuẩn và vật chủ (dual RNA-seq) | bị hạn chế bởi | Hiệu ứng lô (batch effect). Thí nghiệm dual RNA-seq có nhiều nguồn gây hiệu ứng lô, như quần thể tế bào không đồng nhất, lô thuốc thử, điều kiện tủ ấm và sai số khi phân loại tế bào.
  > Within the context of dual RNA-seq experiments, myriad opportunities for the introduction of such effects exist: heterogeneity in cell populations and infection, differences in media and reagent batches, variation in laboratory and incubator temperature and oxygen, inaccuracy in cell sorting
  > Westermann AJ et al. 2017, PMID 28207848
- `p10e016` Sử dụng cholesterol và lipid | cần thiết cho | Mycobacterium tuberculosis (vi khuẩn lao). Các thể đột biến M. tuberculosis ở gen chuyển hóa cholesterol, acid béo và lipid không thiết lập được nhiễm trùng, cho thấy vai trò của chuyển hóa lipid của vật chủ trong cơ chế bệnh sinh lao.
  > Mtb mutants for genes involved in cholesterol, fatty acid and lipid metabolism fail to establish infection, highlighting the role of host lipid metabolism in TB pathogenesis
  > Kalam H et al. 2023, PMID 37269834
- `p10e018` Giải trình tự đột biến chèn transposon (Tn-seq) | đo lường | Chi phí thích nghi (fitness cost). Công cụ phân tích TnSeq so sánh số lượng thể đột biến trước và sau khi nuôi trong điều kiện chọn lọc rồi tính giá trị độ thích nghi hoặc mức thay đổi cho từng gen.
  > These data analysis tools compare the relative abundance of mutants before (Time0, input, etc.) and after the growth in the selective condition (output) (Fig. 2A), and a fitness or fold-change value is calculated for each gene (33, 55).
  > Torres M et al. 2024, PMID 38722161
- `p10e019` Giải trình tự đột biến chèn transposon (Tn-seq) | phát hiện | Tính thiết yếu của gen. Gây đột biến hầu hết mọi gen không thiết yếu của M. tuberculosis đã xác định được 194 gen đặc biệt cần cho sự phát triển của vi khuẩn trong cơ thể sống.
  > we have mutated virtually every nonessential gene of M. tuberculosis and determined the effect disrupting each gene on the growth rate of this pathogen during infection. A total of 194 genes that are specifically required for mycobacterial growth in vivo were identified.
  > Sassetti CM, Rubin EJ 2003, PMID 14569030
- `p10e020` Giải trình tự đột biến chèn transposon (Tn-seq) | bị hạn chế bởi | Thu mẫu không đầy đủ. Các nghiên cứu TnSeq đã công bố trên M. tuberculosis dựa vào thư viện chỉ bão hòa ở mức vừa phải, từ 50% đến 60%.
  > A less-appreciated limitation of the published TnSeq studies of M. tuberculosis is that they relied on libraries that were saturated only moderately (50% to 60%).
  > DeJesus MA et al. 2017, PMID 28096490
- `p10e021` Giải trình tự đột biến chèn transposon (Tn-seq) | bị hạn chế bởi | Hiện tượng thắt cổ chai quần thể (bottleneck). Thí nghiệm càng phức tạp, chẳng hạn trong cơ thể sống so với in vitro, thì xác suất xuất hiện nút thắt quần thể càng cao.
  > The more complex an experiment is (e.g., in vivo versus in vitro), the higher the probability that bottlenecks will happen.
  > Torres M et al. 2024, PMID 38722161
- `p10e022` Cytochrome bd oxidase | không cho thấy tác động lên | Mycobacterium tuberculosis (vi khuẩn lao). Bất hoạt riêng cytochrome bd oxidase không ảnh hưởng rõ rệt đến sự phát triển và sống sót của M. tuberculosis in vitro hoặc in vivo.
  > while inactivation of cytochrome bd oxidase has no apparent effect on M. tuberculosis growth and survival in vitro or in vivo [75,106,107].
  > Silva M et al. 2025, PMID 41348814
- `p10e025` Mycobacterium tuberculosis (vi khuẩn lao) | gặp ở | Chất bã đậu (caseum). M. tuberculosis nhiễm nhiều loại tế bào vật chủ và thậm chí phát triển mạnh ở môi trường ngoại bào như chất bã đậu, phần hoại tử trung tâm của u hạt bã đậu.
  > M. tuberculosis successfully infects different host cell types and even thrives in extracellular environments like caseum (necrotic center of caseating granulomas) [15,16].
  > Silva M et al. 2025, PMID 41348814
- `p10e026` VPS18 (thành phần phức hợp HOPS/CORVET) | hạn chế | Mycobacterium tuberculosis (vi khuẩn lao). M. tuberculosis phát triển mạnh hơn ở đại thực bào bị loại bỏ gen VPS18.
  > Mtb grew more robustly in VPS18-knockout cells, and the first-line antituberculosis antibiotic pyrazinamide was less effective.
  > Jani C et al. 2025, PMID 39888996
- `p10e027` VPS18 (thành phần phức hợp HOPS/CORVET) | ảnh hưởng đến | Pyrazinamide. Mất VPS18 ở đại thực bào làm giảm hiệu quả của pyrazinamide.
  > Loss of VPS18 reduced the effectiveness of the first-line anti-TB antibiotic pyrazinamide.
  > Jani C et al. 2025, PMID 39888996
- `p10e029` PDIM (lipid phthiocerol dimycocerosate) | gây ra | Tổn thương màng thể thực bào. Lipid màng mycolic PDIM góp phần gây tổn thương màng thể thực bào.
  > Two critical Mtb virulence factors, the ESX-1 type VII protein secretion system and the mycomembrane lipid PDIM, contribute to this damage
  > Jani C et al. 2025, PMID 39888996
- `p10e030` MMGT1 (chất vận chuyển magnesium màng 1) | hạn chế | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Ở đại thực bào thiếu MMGT1, nhiễm M. tuberculosis thúc đẩy chuyển sang trạng thái tồn tại bền, tăng biểu hiện gen chuyển hóa lipid và tích tụ giọt lipid.
  > Mtb infection of MMGT1-deficient macrophages promoted a switch to persistence, upregulated lipid metabolism genes and accumulated lipid droplets during infection.
  > Kalam H et al. 2023, PMID 37269834
- `p10e031` Interferon týp I | thúc đẩy | TNF (yếu tố hoại tử khối u). Trong sàng lọc CRISPR ở đại thực bào, tín hiệu interferon type I làm tăng sản xuất TNF sau nhiễm M. tuberculosis, còn IRF2 ức chế sự khởi phát các đáp ứng kháng khuẩn.
  > We show that type I IFN signaling enhances TNF production after infection, and IRF2 acts to inhibit induction of antibacterial responses.
  > Roberts AW et al. 2027, PMID 43225500
- `p10e032` Metformin | ức chế | Mycobacterium tuberculosis (vi khuẩn lao). Phức hợp I của chuỗi hô hấp ty thể là đích của metformin, thuốc đã được chứng minh làm giảm sự phát triển của M. tuberculosis.
  > Mitochondrial respiratory chain complex I is also the target of metformin, a drug that has been demonstrated to reduce Mtb growth.
  > Roberts AW et al. 2027, PMID 43225500
- `p10e034` Tổn thương màng thể thực bào | thúc đẩy | Hoại tử đại thực bào. Làm tổn thương màng thể thực bào có những hệ quả được giả thuyết hoặc đã chứng minh là có lợi cho vi khuẩn, trong đó có gây chết tế bào theo kiểu hoại tử.
  > Damaging the phagosomal membrane has multiple postulated or demonstrated consequences that benefit the bacterium during infection, including increasing access to cytosolic nutrients, reducing phagosome acidification (, ), triggering necrotic cell death (, )
  > Jani C et al. 2025, PMID 39888996
- `p10e035` Liệu pháp hướng đích vật chủ (host-directed therapy) | cải thiện | Pyrazinamide. Liệu pháp nhắm vào vật chủ tác động lên đại thực bào cũng góp phần vào hoạt tính kháng khuẩn của các thuốc lao kinh điển như isoniazid và pyrazinamide, cũng như bedaquiline.
  > Interestingly, HDTs targeting macrophages also contribute to the antibacterial activity of traditional anti-TB drugs such as isoniazid and pyrazinamide, as well as the recently approved drug bedaquiline
  > Li J et al. 2025, PMID 40853278
- `p10e036` Hiệu ứng lô (batch effect) | gây ra | Yếu tố gây nhiễu. Khi hiệu ứng lô trùng lẫn với kết cục đang quan tâm, kết luận sinh học hoặc lâm sàng có thể bị sai lệch.
  > Of more concern are cases in which batch effects are confounded with an outcome of interest and result in misleading biological or clinical conclusions.
  > Leek JT et al. 2010, PMID 20838408
- `p10e037` Tích hợp dữ liệu đa omics | bị hạn chế bởi | Hiệu ứng lô (batch effect). Hiệu ứng lô thường gặp trong dữ liệu omics, có thể gây sai lệch nếu không hiệu chỉnh hoặc cản trở phát hiện mới nếu hiệu chỉnh quá mức.
  > Batch effects in omics data are notoriously common technical variations unrelated to study objectives, and may result in misleading outcomes if uncorrected, or hinder biomedical discovery if over-corrected.
  > Yu Y et al. 2024, PMID 39363244
- `p10e038` Ngẫu nhiên hóa mẫu nghiên cứu | làm giảm | Hiệu ứng lô (batch effect). Thiết kế nghiên cứu cẩn thận, thu thập mẫu ngẫu nhiên khi có thể, giúp hạn chế hiệu ứng lô.
  > First, careful study design will somehow be effective. It is important to ensure that the samples are collected in a randomized manner if possible.
  > Yu Y et al. 2024, PMID 39363244
- `p10e039` lpqN (yếu tố độc lực được tiết ra) | cần thiết cho | Mycobacterium tuberculosis (vi khuẩn lao). Yếu tố độc lực được tiết ra LpqN thiết yếu cho sự phát triển của Mycobacterium tuberculosis trong cơ thể sống.
  > we have uncovered a previously undescribed secreted Mtb virulence factor essential for Mtb growth in vivo, LpqN
  > Penn BH et al. 2018, PMID 30118682
- `p10e041` CBL (men ubiquitin ligase của vật chủ) | ức chế | Đường tín hiệu cGAS-STING. Theo mô hình được đề xuất, CBL tăng sức đề kháng của tế bào bằng cách đối kháng đáp ứng kháng virus qua đường cGAS-STING do Mycobacterium tuberculosis gây ra.
  > In this way, CBL would promote cellular resistance by counteracting the antiviral response induced by Mtb via the cGAS/STING pathway.
  > Penn BH et al. 2018, PMID 30118682
- `p10e044` Tổn thương màng thể thực bào | hoạt hóa | Interferon týp I. Tổn thương màng phagosome được cho là thúc đẩy đáp ứng interferon týp I, làm suy giảm khả năng kiểm soát nhiễm khuẩn của vật chủ.
  > triggering necrotic cell death (, ), driving a type I interferon (IFN) response that impairs host control of infection
  > Jani C et al. 2025, PMID 39888996
- `p10e045` Mycobacterium tuberculosis (vi khuẩn lao) | ức chế | SIRT3 (sirtuin 3). Nhiễm khuẩn làm giảm mức mRNA và protein SIRT3 ở đại thực bào chuột dòng bất tử và đại thực bào nguyên phát.
  > Infection of immortalized and primary murine macrophages resulted in reduced levels of SIRT3 mRNA and protein
  > Smulan LJ et al. 2021, PMID 33531400
- `p10e046` SIRT3 (sirtuin 3) | ảnh hưởng đến | Đường phân hiếu khí ở đại thực bào. Sau nhiễm khuẩn, sự tăng biểu hiện Hk2 và Glut1 phụ thuộc SIRT3 cùng tăng tiết lactate cho thấy chuyển hóa chuyển sang hướng đường phân.
  > we observed SIRT3-dependent upregulation of Hk2 and Glut1 and increased lactate secretion following infection, indicating a shift toward glycolysis.
  > Smulan LJ et al. 2021, PMID 33531400
- `p10e047` Isoniazid | hoạt hóa | Tự thực bào của tế bào chủ. Isoniazid và pyrazinamide thúc đẩy tự thực và sự trưởng thành phagosome ở tế bào vật chủ nhiễm Mycobacterium tuberculosis.
  > We demonstrate that isoniazid and pyrazinamide promote autophagy activation and phagosomal maturation in Mycobacterium tuberculosis (Mtb)infected host cells.
  > Kim JJ et al. 2012, PMID 22607799
- `p10e048` Pyrazinamide | hoạt hóa | Tự thực bào của tế bào chủ. Pyrazinamide và isoniazid thúc đẩy tự thực và sự trưởng thành phagosome ở tế bào vật chủ nhiễm Mycobacterium tuberculosis.
  > We demonstrate that isoniazid and pyrazinamide promote autophagy activation and phagosomal maturation in Mycobacterium tuberculosis (Mtb)infected host cells.
  > Kim JJ et al. 2012, PMID 22607799
- `p10e049` Các gốc oxy hoạt động | hoạt hóa | Tự thực bào của tế bào chủ. Các gốc oxy phản ứng của tế bào và ty thể tham gia vào quá trình tự thực do kháng sinh gây ra ở đại thực bào nhiễm khuẩn.
  > both cellular and mitochondrial ROS are involved in antibioticinduced autophagy activation in Mtb-infected macrophages
  > Kim JJ et al. 2012, PMID 22607799
- `p10e050` Tự thực bào của tế bào chủ | cần thiết cho | Điều trị lao hiệu quả. Ở ruồi giấm nhiễm Mycobacterium marinum, tự thực cần thiết để thuốc kháng mycobacteria phát huy hiệu quả.
  > Mycobacterium marinum-infected autophagydefective, atg7 mutant Drosophila exhibited decreased survival rates, which could not be rescued by antimycobacterial treatment, indicating that autophagy is required for effective antimycobacterial drug action in vivo.
  > Kim JJ et al. 2012, PMID 22607799
- `p10e052` Metformin | thúc đẩy | Quá trình trưởng thành của phagosome. Metformin làm tăng sản xuất gốc oxy phản ứng ở ty thể và tạo thuận lợi cho sự hòa màng phagosome với lysosome.
  > MET controls the growth of drug-resistant Mtb strains, increases production of mitochondrial reactive oxygen species, and facilitates phagosome-lysosome fusion.
  > Singhal A et al. 2014, PMID 25411472
- `p10e054` Everolimus | cải thiện | Chức năng phổi (FEV1). Trong thử nghiệm pha 2 ở người lớn mắc lao phổi, everolimus bổ trợ an toàn và có thể đã cải thiện sự hồi phục FEV1.
  > This phase 2 study found that adjunctive treatment with CC-11050 or everolimus in adults with pulmonary tuberculosis and baseline predictors of poor outcome was safe and well tolerated, and might have resulted in improved recovery of FEV1.
  > Wallis RS et al. 2021, PMID 33740465
- `p10e055` CC-11050 (thuốc ức chế PDE4) | cải thiện | Chức năng phổi (FEV1). Trong thử nghiệm pha 2 ở người lớn mắc lao phổi, CC-11050 bổ trợ an toàn và có thể đã cải thiện sự hồi phục FEV1.
  > This phase 2 study found that adjunctive treatment with CC-11050 or everolimus in adults with pulmonary tuberculosis and baseline predictors of poor outcome was safe and well tolerated, and might have resulted in improved recovery of FEV1.
  > Wallis RS et al. 2021, PMID 33740465
- `p10e056` Liệu pháp hướng đích vật chủ (host-directed therapy) | không cho thấy tác động lên | Âm hóa nuôi cấy. Chưa liệu pháp hướng đích vật chủ nào trên người cho thấy đẩy nhanh âm hóa nuôi cấy đờm, dù một số làm giảm dấu ấn sinh học tổn thương phổi.
  > none to date has shown benefit in accelerating sputum culture conversion, although successes in reducing biomarkers of lung damage have been reported.
  > Shaku MT, Bishai WR 2026, PMID 42911652

### Phase 11

- `p11e001` Tổn thương do kim đâm và vật sắc nhọn | làm tăng nguy cơ | Nhiễm trùng mắc phải tại phòng xét nghiệm. Tổn thương do kim đâm là yếu tố nguy cơ chính của nhiễm trùng mắc phải tại phòng xét nghiệm ở cả phòng nghiên cứu và phòng xét nghiệm lâm sàng.
  > Needlestick injuries and ineffective use of personal protective equipment or containment measures were major risk factors in both settings.
  > Dhawan S et al. 2025, PMID 40609561
- `p11e002` Sử dụng không hiệu quả phương tiện bảo hộ hoặc biện pháp ngăn chặn | làm tăng nguy cơ | Nhiễm trùng mắc phải tại phòng xét nghiệm. Sử dụng không hiệu quả phương tiện bảo hộ cá nhân hoặc biện pháp ngăn chặn là yếu tố nguy cơ chính của nhiễm trùng mắc phải tại cả hai loại phòng xét nghiệm.
  > Needlestick injuries and ineffective use of personal protective equipment or containment measures were major risk factors in both settings.
  > Dhawan S et al. 2025, PMID 40609561
- `p11e003` Thao tác bệnh phẩm không đúng cách | liên quan với | Nhiễm trùng mắc phải tại phòng xét nghiệm. Trong các báo cáo nhiễm trùng mắc phải tại phòng xét nghiệm, thao tác bệnh phẩm không đúng cách thường gặp ở phòng xét nghiệm lâm sàng.
  > Needlestick injuries and ineffective use of personal protective equipment or containment measures were major risk factors in both settings. Research laboratories frequently reported inadequate decontamination techniques, whereas improper sample handling techniques often occurred in clinical laboratories.
  > Dhawan S et al. 2025, PMID 40609561
- `p11e004` Nhiễm trùng mắc phải tại phòng xét nghiệm | dễ nhầm với | Nhiễm trùng mắc phải tại cộng đồng. Nhiễm trùng mắc phải tại phòng xét nghiệm có thể bị báo cáo thiếu do không phân biệt được với nhiễm trùng tại cộng đồng, nhất là khi lây truyền cộng đồng cao, như với Mycobacterium tuberculosis.
  > The possibility also exists that LAIs could be under-reported because of an inability to discriminate between community-acquired infections or LAIs, especially when high levels of transmission are present in the community,52 such as with SARS-CoV-2 or Mycobacterium tuberculosis.
  > Blacksell SD et al. 2024, PMID 38101440
- `p11e007` Dự phòng bằng isoniazid (6H/9H) | được dùng để điều trị | Nhiễm lao, lao tiềm ẩn. Người nhiễm lao tiềm ẩn được hưởng lợi từ các phác đồ điều trị dự phòng được khuyến cáo, chủ yếu là isoniazid trong 6–9 tháng.
  > These patients would benefit from receiving one of the recommended LTBI preventive therapy regimens (mostly 6–9 months of isoniazid).
  > Pai M et al. 2016, PMID 27784885
- `p11e008` Vaccine BCG | giúp phòng ngừa | Lao ở trẻ em. Vaccin BCG đã được cấp phép bảo vệ, ít nhất một phần, chống bệnh lao ở trẻ nhũ nhi và còn bảo vệ chống bệnh phong.
  > the licensed vaccine (Bacillus Calmette–Guérin (BCG)), which not only protects (at least partially) against TB in infants but also protects against leprosy
  > Pai M et al. 2016, PMID 27784885
- `p11e009` Xpert MTB/RIF Ultra | được dùng trên | Mẫu đờm lẫn nước bọt. Trong một nghiên cứu đa quốc gia chưa bình duyệt, Xpert Ultra cho hiệu năng cao ở mọi loại đờm, kể cả mẫu dạng nước bọt, chiếm 78% kết quả dương tính.
  > Xpert Ultra testing demonstrated high diagnostic performance across all sputum grades, including salivary samples, which accounted for 78% of all Xpert detected TB-positive results.
  > Moe CA et al. 2026, PMID 41959809
- `p11e010` Xpert MTB/RIF | bị hạn chế bởi | Đờm lẫn máu. Ở người lớn Uganda soi đờm âm tính, đờm lẫn máu liên quan với độ nhạy của Xpert thấp hơn đáng kể, còn mẫu dạng nước bọt có độ nhạy cao hơn đờm nhầy.
  > This analysis showed significantly higher diagnostic sensitivity of Xpert on salivary samples as compared with the referent category, mucoid sputum samples, while blood-stained sputum was associated with significantly lower sensitivity.
  > Meyer AJ et al. 2017, PMID 28686705
- `p11e011` Số lượng tế bào CD4 thấp | liên quan với | Mẫu đờm lẫn nước bọt. Ở người lớn Uganda, số lượng CD4 càng thấp thì càng có khả năng khạc ra mẫu dạng nước bọt.
  > because of the inverse association we identified between CD4 count and the likelihood of producing salivary sputum
  > Meyer AJ et al. 2017, PMID 28686705
- `p11e012` Bảo quản đờm bằng cetylpyridinium chloride | cải thiện | Nuôi cấy vi khuẩn lao. Cetylpyridinium chloride giữ được khả năng sống của vi khuẩn trong đờm ở nhiệt độ phòng từ 7 đến 21 ngày, tỷ lệ nuôi cấy dương cao khi khử tạp 15 phút.
  > CPC, can be used to preserve sample viability during storage and transportation at ambient temperature for at least 7 to as many as 21 days, with a high culture recovery at an optimal decontamination time of 15 min.
  > Hiza H et al. 2017, PMID 28778186
- `p11e013` Nuôi cấy MGIT 960 | bị hạn chế bởi | Bảo quản đờm bằng cetylpyridinium chloride. Đờm đã xử lý bằng cetylpyridinium chloride chỉ nuôi cấy được trên môi trường đặc, không dùng được cho hệ thống lỏng như MGIT do không tương thích.
  > Unfortunately, CPC treated sputum samples can only be cultured on solid media, but not in liquid culture systems such as BACTEC MGIT due to incompatibility with CPC
  > Hiza H et al. 2017, PMID 28778186
- `p11e014` Bảo quản đờm bằng cetylpyridinium chloride | không cho thấy tác động lên | Xpert MTB/RIF. Không ghi nhận tác động bất lợi của việc xử lý bằng cetylpyridinium chloride lên hiệu năng của Xpert MTB/RIF.
  > We did not observe a negative effect of CPC treatment on the performance of the molecular test assay Xpert MTB/RIF.
  > Hiza H et al. 2017, PMID 28778186
- `p11e015` Xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc | được dùng trên | Mẫu phết lưỡi. Cập nhật chính sách của WHO đưa vào xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc và tăm bông lưỡi cho người không khạc được đờm.
  > Latest WHO policy updates have also introduced a new class of near point-of-care NAATs designed for decentralised use, alongside novel specimen types such as tongue swabs for individuals unable to produce sputum
  > Walzl G et al. 2026, PMID 42526490
- `p11e016` Mẫu phết lưỡi | bị hạn chế bởi | Thể bệnh ít vi khuẩn. Độ nhạy của tăm bông miệng là 36% đến 91% ở người lớn và 5% đến 42% ở trẻ em, nhóm thường mắc thể lao ít vi khuẩn hơn.
  > we found that the sensitivity of oral swabs ranged from 36% to 91% for adults and between 5% and 42% for children. As expected, sensitivity was reduced in children who are more likely to have paucibacillary disease and an imperfect reference standard.
  > Church EC et al. 2024, PMID 38097297
- `p11e017` Phân | được khuyến cáo cho | Lao ở trẻ em. Hướng dẫn lao trẻ em của WHO đã đưa xét nghiệm sinh học phân tử trên phân vào như một công cụ hợp lệ để chẩn đoán lao ở trẻ em.
  > The WHO tuberculosis paediatric guidelines have recently included stool-based molecular diagnostics as a valid tool for diagnosing tuberculosis in children.
  > Carratalà-Castro L et al. 2025, PMID 39547244
- `p11e018` Đờm gây khạc | tốt hơn | Dịch dạ dày. Lấy đờm kích thích an toàn và được ưu tiên hơn rửa dạ dày để chẩn đoán lao phổi ở trẻ nhỏ, dù có hay không nhiễm HIV.
  > Sputum induction is safe and useful for microbiological confirmation of tuberculosis in young children. This technique is preferable to gastric lavage for diagnosis of pulmonary tuberculosis in both HIV-infected and HIV-uninfected infants and children.
  > Zar HJ et al. 2005, PMID 15639294
- `p11e019` Dịch hút mũi họng | được khuyến cáo cho | Lao ở trẻ em. Vì trẻ em thường không khạc được đờm, WHO khuyến cáo các loại bệnh phẩm thay thế để chẩn đoán, trong đó có dịch hút mũi họng.
  > Children commonly do not expectorate sputum; therefore, WHO recommends alternative sample types for diagnosis, including induced sputum, gastric aspirate, gastric lavage, nasopharyngeal aspirate, and stool.
  > Savage HR et al. 2023, PMID 37714173
- `p11e020` Lao ở trẻ em | liên quan với | Thể bệnh ít vi khuẩn. Trẻ em mắc lao thường ở thể ít vi khuẩn và hay không tự khạc được mẫu bệnh phẩm hô hấp để xác nhận vi sinh.
  > Children frequently present with paucibacillary disease and are often unable to produce a spontaneous respiratory sample for microbiological confirmation
  > Carratalà-Castro L et al. 2025, PMID 39547244
- `p11e021` Soi đờm lấy mẫu trong cùng một ngày | cải thiện | Chuỗi chăm sóc (care cascade). Trong một thử nghiệm ngẫu nhiên lớn, tỷ lệ người bệnh hoàn tất quy trình chẩn đoán với soi đờm trong ngày cao hơn một chút so với soi chuẩn.
  > The proportion of patients completing diagnostic evaluation was slightly greater with same-day than with standard microscopy in a large randomised controlled trial.
  > Davis JL et al. 2013, PMID 23099183
- `p11e022` Soi huỳnh quang đèn LED | tốt hơn | Soi đờm trực tiếp. Một tổng quan hệ thống cho thấy soi huỳnh quang có độ nhạy cao hơn soi kính hiển vi thường quy, với độ đặc hiệu tương đương.
  > The results suggest that, overall, fluorescence microscopy is more sensitive than conventional microscopy, and has similar specificity.
  > Steingart KR et al. 2006, PMID 16931408
- `p11e023` Xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc | tốt hơn | Soi đờm trực tiếp. MiniDock, một xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc, có độ nhạy cao hơn soi đờm trong phát hiện lao phổi.
  > In this review, MiniDock showed moderately high sensitivity and high specificity for pulmonary tuberculosis overall, with higher sensitivity than smear microscopy.
  > Horne DJ et al. 2026, PMID 42852683
- `p11e024` Xpert MTB/RIF Ultra | tốt hơn | Xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc. Khi so sánh trực tiếp trên đờm, xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc kém nhạy hơn Xpert Ultra, độ đặc hiệu tương đương.
  > NPOC-NAATs on sputum were less sensitive than Xpert Ultra in head-to-head comparisons, although specificity was similar.
  > Horne DJ et al. 2026, PMID 42852683
- `p11e025` Soi đờm trực tiếp | dự báo | Khả năng lây nhiễm của người bệnh. Soi đờm trực tiếp giúp dự báo những người bệnh lao có khả năng lây mạnh nhất.
  > In addition, smear microscopy predicts the most infectious people with tuberculosis
  > Horne DJ et al. 2026, PMID 42852683
- `p11e026` Soi đờm trực tiếp | bỏ sót | Lao phổi. Soi đờm trực tiếp có độ nhạy tương đối thấp, trung bình 50% đến 60%.
  > Drawbacks of smear microscopy include the need for specialised training, reliance on standard power for microscope use, and its relatively low sensitivity, which is 50% to 60% on average for a direct smear
  > Horne DJ et al. 2026, PMID 42852683
- `p11e027` Soi đờm trực tiếp | bị hạn chế bởi | Nhiễm HIV. Lao soi đờm âm tính đặc biệt thường gặp ở người nhiễm HIV, ước tính chiếm 24% đến 61% số ca lao phổi.
  > Smear-negative tuberculosis is disproportionately higher in people living with HIV, estimated at 24% to 61% of all pulmonary cases, than in those without HIV
  > Horne DJ et al. 2026, PMID 42852683
- `p11e028` Soi đờm trực tiếp | bị hạn chế bởi | Thể bệnh ít vi khuẩn. Cần khoảng 5000 đến 10.000 vi khuẩn mỗi mL bệnh phẩm thì Mycobacterium tuberculosis mới nhìn thấy được trên kính hiển vi.
  > Around 5000 organisms/mL to 10,000 organisms/mL must be present in the specimen for M tuberculosis mycobacteria to be visible by microscopy.
  > Horne DJ et al. 2026, PMID 42852683
- `p11e030` Nuôi cấy vi khuẩn lao | tốt hơn | Soi huỳnh quang đèn LED. Soi huỳnh quang LED, được WHO khuyến cáo thay cho soi thường quy, vẫn kém nhạy hơn nuôi cấy và kỹ thuật sinh học phân tử.
  > The WHO recommends LED microscopy as an alternative to conventional smear microscopy. However, like other smear-based methods, it remains less sensitive than culture and molecular techniques
  > Kisa O 2026, PMID 42836916
- `p11e031` Soi đờm lấy mẫu trong cùng một ngày | phát hiện | Lao phổi. Chiến lược soi đờm trong ngày có độ chính xác gần như chiến lược chuẩn khi chẩn đoán lao phổi bằng soi trực tiếp nhuộm Ziehl-Neelsen.
  > Same-day and front-loaded strategies are much the same in terms of diagnostic accuracy as are standard strategies for diagnosis of pulmonary tuberculosis by direct ZN light microscopy
  > Davis JL et al. 2013, PMID 23099183
- `p11e032` Nuôi cấy vi khuẩn lao | phát hiện | Bệnh lao. Nuôi cấy vẫn là tiêu chuẩn tham chiếu để chẩn đoán lao nhờ độ nhạy và độ đặc hiệu cao.
  > Culture remains the reference standard for the diagnosis of TB due to its high sensitivity and specificity.
  > Kisa O 2026, PMID 42836916
- `p11e033` Nuôi cấy vi khuẩn lao | tốt hơn | Soi đờm trực tiếp. Nuôi cấy phân lập được Mycobacterium tuberculosis ngay cả khi chỉ có 10–100 vi khuẩn sống mỗi mL, ưu thế rõ rệt so với soi đờm.
  > Culture enables isolation of M. tuberculosis even at low bacillary loads (10–100 viable bacilli/mL), offering a clear advantage over smear microscopy.
  > Kisa O 2026, PMID 42836916
- `p11e034` Nuôi cấy vi khuẩn lao | cần thiết cho | Kháng sinh đồ kiểu hình. Nuôi cấy cho phép định danh loài, làm kháng sinh đồ, phân tích dịch tễ và theo dõi đáp ứng điều trị.
  > In addition to diagnostic confirmation, culture allows species identification, drug susceptibility testing, epidemiological characterization, and monitoring of treatment response.
  > Kisa O 2026, PMID 42836916
- `p11e036` Nuôi cấy MGIT 960 | tốt hơn | Nuôi cấy môi trường Lowenstein-Jensen. Nuôi cấy môi trường lỏng phát hiện vi khuẩn mọc sớm hơn và nhạy hơn môi trường đặc như Lowenstein-Jensen.
  > Solid culture systems, including Lowenstein–Jensen (LJ) and Middlebrook media, are inexpensive and allow morphological evaluation but require longer incubation periods. In contrast, liquid culture systems provide significantly shorter time to detection and higher sensitivity
  > Kisa O 2026, PMID 42836916
- `p11e038` Nuôi cấy môi trường Lowenstein-Jensen | cải thiện | Nuôi cấy MGIT 960. Theo một phân tích gộp, kết hợp thêm môi trường đặc làm độ nhạy phát hiện mycobacteria của MGIT 960 tăng từ 81,5% lên 87,7%.
  > the BACTEC 960/MGIT and BACTEC 460 systems showed a sensitivity and specificity in detecting mycobacteria (1,381 strains from 14,745 clinical specimens) of 81.5 and 99.6% and 85.8 and 99.9%, respectively. Combined with solid media, the sensitivity of the two systems increased to 87.7 and 89.7%, respectively.
  > Cruciani M et al. 2004, PMID 15131224
- `p11e039` Rửa bằng nước muối trước khi tách chiết DNA | làm giảm | Nhiễm chéo trong dữ liệu giải trình tự. Rửa mẫu cấy MGIT bằng nước muối trước khi tách chiết DNA được áp dụng để loại DNA tạp nhiễm của người và vi khuẩn cộng sinh.
  > treating MGIT culture samples with saline washing before DNA extraction was implemented to remove contaminating soluble DNA (residual human DNA or DNA from commensal organisms)
  > Conceição EC et al. 2025, PMID 41277813
- `p11e040` Xét nghiệm kháng nguyên MPT64 | phát hiện | Mycobacterium tuberculosis (vi khuẩn lao). Với mọi mẫu cấy dương tính, cần kiểm soát chất lượng bằng xét nghiệm kháng nguyên xác nhận Mycobacterium tuberculosis hoặc soi tìm trực khuẩn kháng acid.
  > For all positive cultures, the presence of Mtb should be confirmed by the immunochromatographic assay antigen test, or smear microscopy should be performed to confirm the presence of acid-fast bacilli as QC steps.
  > Conceição EC et al. 2025, PMID 41277813
- `p11e041` MALDI-TOF | giúp phân biệt | Mycobacteria không lao (nontuberculous mycobacteria). Khối phổ MALDI-TOF trên chủng phân lập phân biệt đáng tin cậy phức hợp Mycobacterium tuberculosis với mycobacteria không gây lao.
  > particularly MALDI-TOF MS enables fast identification of mycobacterial isolates through ribosomal protein spectral profiling. This approach reliably differentiates MTBC from NTM at the species level.
  > Kisa O 2026, PMID 42836916
- `p11e042` Nuôi cấy vi khuẩn lao | phát hiện | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Người mắc lao không triệu chứng có thể không than phiền gì nhưng nuôi cấy dương tính.
  > Patients with subclinical TB might not report symptoms, but will be culture-positive (but generally smear-negative because of the low bacillary load).
  > Pai M et al. 2016, PMID 27784885
- `p11e043` Soi đờm trực tiếp | bỏ sót | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Người mắc lao không triệu chứng thường soi đờm âm tính do số lượng vi khuẩn thấp.
  > Patients with subclinical TB might not report symptoms, but will be culture-positive (but generally smear-negative because of the low bacillary load).
  > Pai M et al. 2016, PMID 27784885
- `p11e044` Xét nghiệm kháng nguyên MPT64 | phát hiện | Phức hợp Mycobacterium tuberculosis. Các xét nghiệm sắc ký miễn dịch MPT64 thương mại có độ nhạy và độ đặc hiệu cao trong định danh nhanh phức hợp M. tuberculosis.
  > Commercial MPT64-based immunochromatographic tests are highly sensitive and specific for rapid identification of M. tuberculosis complex.
  > Yin X et al. 2013, PMID 23796870
- `p11e046` Nuôi cấy vi khuẩn lao | cần thiết cho | MALDI-TOF. MALDI-TOF phụ thuộc vào kết quả nuôi cấy trước đó và không cung cấp thông tin kháng thuốc, nên bị hạn chế khi dùng làm phương pháp chẩn đoán duy nhất.
  > However, its dependence on prior culture and lack of drug resistance information limit its role as a single diagnostic method
  > Kisa O 2026, PMID 42836916
- `p11e049` Mycobacterium abscessus | gây ra | Bệnh phổi do mycobacteria không lao. Trong nhóm mycobacteria không lao mọc nhanh, Mycobacterium abscessus là tác nhân thường gặp gây bệnh phổi.
  > caused by the most common NTM pathogens such as Mycobacterium avium complex, Mycobacterium kansasii, and Mycobacterium xenopi among the slowly growing NTM and Mycobacterium abscessus among the rapidly growing NTM.
  > Daley CL et al. 2020, PMID 32628747
- `p11e050` Bệnh phổi do mycobacteria không lao | dễ nhầm với | Lao phổi. Bệnh phổi do mycobacteria không lao và lao phổi có biểu hiện lâm sàng, hình ảnh và xét nghiệm tương tự nhau, nên rất khó phân biệt.
  > Given that pulmonary diseases resulting from nontuberculous mycobacteria and pulmonary tuberculosis display similar features—such as clinical manifestations, imaging findings, and laboratory results—the accurate differentiation of each disease type is highly challenging.
  > Severova L et al. 2025, PMID 41471257
- `p11e051` Nuôi cấy vi khuẩn lao | giúp phân biệt | Mycobacteria không lao (nontuberculous mycobacteria). Nuôi cấy đặc biệt thiết yếu trong lao soi đờm âm tính, lao ít vi khuẩn, lao ngoài phổi và để phân biệt mycobacteria không lao với phức hợp M. tuberculosis.
  > It is particularly essential in smear-negative, paucibacillary, and extrapulmonary TB, as well as in distinguishing NTM from the MTBC.
  > Kisa O 2026, PMID 42836916
- `p11e052` Nuôi cấy vi khuẩn lao | bị hạn chế bởi | Tốc độ nhân lên chậm. Hạn chế chính của nuôi cấy là M. tuberculosis mọc chậm, làm thời gian trả kết quả kéo dài.
  > However, the major limitation of culture is the slow growth rate of M. tuberculosis, which results in prolonged turnaround times
  > Kisa O 2026, PMID 42836916
- `p11e054` Xpert MTB/RIF Ultra | tốt hơn | Xpert MTB/RIF. Trong chẩn đoán lao phổi, Xpert Ultra có độ nhạy cao hơn nhưng độ đặc hiệu thấp hơn Xpert MTB/RIF, nhất là ở người soi đờm âm tính và người nhiễm HIV.
  > For diagnosing pulmonary tuberculosis, we found Xpert Ultra to have higher sensitivity and lower specificity than Xpert MTB/RIF, especially in smear‐negative participants and people living with HIV.
  > Zifodya JS et al. 2021, PMID 33616229
- `p11e055` Xpert MTB/RIF Ultra | phát hiện | Lao kháng rifampicin. Xpert Ultra có độ nhạy và độ đặc hiệu cao trong phát hiện kháng rifampicin.
  > For the detection of rifampicin resistance, Xpert Ultra had high sensitivity and specificity.
  > Horne DJ et al. 2025, PMID 40728034
- `p11e056` Xpert MTB/RIF Ultra | bị hạn chế bởi | Tiền sử mắc lao. Ở người có tiền sử lao, độ đặc hiệu của Xpert Ultra là 86,2%, thấp hơn mức 94,8% trong phân tích chính.
  > Among people with a history of tuberculosis, we found that Xpert Ultra summary specificity (86.2%) was lower than the summary specificity in the primary analysis (94.8%).
  > Horne DJ et al. 2025, PMID 40728034
- `p11e057` Xpert MTB/RIF Ultra | sử dụng | Trình tự chèn IS6110. Xpert Ultra báo kết quả vết (trace) khi mẫu dương tính với IS6110/IS1081 nhưng âm tính với rpoB.
  > ‘Trace’ is an additional grade for samples which are IS6110/IS1081 positive but rpoB negative
  > Horne DJ et al. 2026, PMID 42852683
- `p11e058` Xpert MTB/RIF Ultra | được khuyến cáo cho | Lao ở trẻ em. Theo Tổ chức Y tế Thế giới, kết quả Ultra dương tính mức vết đủ để bắt đầu điều trị lao ở trẻ em hoặc người nhiễm HIV, dù không cho biết tính kháng rifampicin.
  > Although no rifampicin resistance results are available for people with trace results, a trace‐positive result is sufficient to initiate tuberculosis therapy in children or people with HIV, according to WHO
  > Kay AW et al. 2025, PMID 41128098
- `p11e059` Nuôi cấy vi khuẩn lao | được khuyến cáo cho | Kết quả vết (trace) của Ultra. Trong chiến lược xét nghiệm lao toàn bộ cho nhóm nguy cơ cao, kết quả Xpert Ultra mức vết cần được khẳng định bằng nuôi cấy.
  > This finding suggests that trace positive Xpert MTB/RIF Ultra results should be confirmed with tuberculosis culture in targeted universal testing for tuberculosis.
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p11e062` rpoB L430P | liên quan với | Kháng thuốc mức ranh giới. L430P là một đột biến rpoB ranh giới; các đột biến loại này thường cho nồng độ ức chế tối thiểu gần với điểm gãy tới hạn đã thiết lập.
  > borderline rpoB mutations, including L430P, D435Y, H445L, and L452P. Because these noncanonical mutations often produce minimum inhibitory concentrations (MICs) close to established critical breakpoints
  > Mukhtar M, Aspatwar A 2026, PMID 42892239
- `p11e064` rpoC (tiểu đơn vị beta-prime của RNA polymerase) | bù trừ cho | Chi phí thích nghi (fitness cost). Đột biến bù trừ ở rpoA, rpoB và rpoC có thể phục hồi một phần độ thích nghi của vi khuẩn, qua đó có khả năng góp phần duy trì và lây truyền chủng kháng thuốc.
  > Acquisition of compensatory mutations in rpoA, rpoB, and rpoC may partially restore bacterial fitness, thereby potentially contributing to the persistence and transmission of resistant strains.
  > Mukhtar M, Aspatwar A 2026, PMID 42892239
- `p11e065` Xpert MTB/XDR | phát hiện | Lao kháng isoniazid. Xpert MTB/XDR phát hiện chính xác tình trạng kháng isoniazid và fluoroquinolone, có thể hỗ trợ lựa chọn phác đồ điều trị tối ưu.
  > The review findings suggest that Xpert MTB/XDR provides accurate results for detection of isoniazid and fluoroquinolone resistance and can assist with selection of an optimal treatment regimen.
  > Pillay S et al. 2022, PMID 35583175
- `p11e066` Xpert MTB/XDR | bị hạn chế bởi | Vùng khởi động (promoter) fabG1-inhA. Xpert MTB/XDR chỉ phát hiện kháng ethionamide qua đột biến vùng khởi động inhA, đây là một hạn chế đã biết.
  > Xpert MTB/XDR sensitivity for ethionamide resistance detection was based only on detection of mutations in the inhA promoter region by Xpert MTB/XDR, a known limitation.
  > Pillay S et al. 2022, PMID 35583175
- `p11e067` katG S315T | gây ra | Lao kháng isoniazid. katG S315T là đột biến gây kháng isoniazid thường gặp nhất và thường xuất hiện trước khi có kháng rifampicin.
  > The katG S315T mutation is the most common isoniazid resistance-conferring mutation and frequently arises before rifampicin resistance
  > Nguyen TM et al. 2026, PMID 41871590
- `p11e068` Đột biến C-15T ở vùng khởi động inhA | gây ra | Lao kháng isoniazid. Trên toàn cầu, đột biến katG315 và inhA -15 chiếm phần lớn các trường hợp kháng isoniazid.
  > Globally, katG315 (64⋅2%) and inhA-15 (19⋅2%) mutations are responsible for the vast majority of isoniazid resistance.
  > Nguyen TM et al. 2026, PMID 41871590
- `p11e070` Xpert MTB/RIF Ultra | bỏ sót | Lao kháng isoniazid. Xpert MTB/RIF Ultra, xét nghiệm tuyến đầu được dùng rộng rãi nhất, phát hiện được kháng rifampicin nhưng không phát hiện kháng isoniazid.
  > the most widely used front-line tuberculosis diagnostic test (ie, GeneXpert MTB/RIF Ultra) only detects rifampicin resistance, but not isoniazid resistance.
  > Nguyen TM et al. 2026, PMID 41871590
- `p11e071` Phác đồ cho lao kháng isoniazid (6(H)REZ-Lfx) | được khuyến cáo cho | Lao kháng isoniazid. Đối với lao kháng isoniazid, Tổ chức Y tế Thế giới khuyến cáo phác đồ 6 tháng gồm rifampicin, ethambutol, pyrazinamide và levofloxacin.
  > WHO recommends a 6-month four-drug regimen of rifampicin, ethambutol, pyrazinamide, and levofloxacin.
  > Nguyen TM et al. 2026, PMID 41871590
- `p11e072` Xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc | bị hạn chế bởi | Thể bệnh ít vi khuẩn. Ở người mắc lao soi đờm âm tính, xét nghiệm gần điểm chăm sóc MiniDock kém chính xác hơn, chỉ phát hiện 67 trong 100 người mắc lao.
  > Among people with TB not detected by microscopic evaluation (smear-negative TB), MiniDock was less accurate, identifying 67 out of 100 people with tuberculosis
  > Horne DJ et al. 2026, PMID 42852683
- `p11e074` Truenat | phát hiện | Lao kháng rifampicin. Truenat MTB Plus và MTB-RIF Dx thuộc nhóm xét nghiệm phân tử được dùng rộng rãi nhất để phát hiện lao và kháng rifampicin.
  > The LC-aNAATs are the most widely used molecular tests for the detection of tuberculosis and rifampicin resistance, and include the Xpert MTB/RIF Ultra (Cepheid Inc, California, USA) and the Truenat MTB Plus and MTBRIF Dx assays
  > Horne DJ et al. 2026, PMID 42852683
- `p11e075` Xpert MTB/RIF Ultra | bị hạn chế bởi | Lao ngoài phổi, lao lan tỏa. Các xét nghiệm Xpert có hiệu năng chung tốt nhưng độ nhạy luôn thấp hơn ở bệnh ít vi khuẩn và lao ngoài phổi so với xét nghiệm trên đờm.
  > Systematic reviews confirm strong overall performance of Xpert assays but consistently lower sensitivity than sputum-based testing in cases of paucibacillary and extrapulmonary disease.
  > Walzl G et al. 2026, PMID 42526490
- `p11e076` Xét nghiệm lai (line probe assay) | phát hiện | Lao kháng rifampicin. Ở người lớn mắc lao phổi, xét nghiệm lai đầu dò trên dải (line probe assay) có độ chính xác chung cao trong phát hiện kháng rifampicin.
  > In adults with pulmonary tuberculosis, LPAs demonstrated high accuracy overall for the detection of RIF resistance.
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e077` Xét nghiệm lai (line probe assay) | phát hiện | Lao kháng isoniazid. Xét nghiệm lai đầu dò trên dải có độ đặc hiệu cao và độ nhạy tốt trong phát hiện kháng isoniazid.
  > LPAs demonstrated high specificity for INH resistance detection with good sensitivity.
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e078` Xpert MTB/RIF | bỏ sót | Lao kháng isoniazid. Khác với Xpert MTB/RIF, xét nghiệm lai đầu dò trên dải phát hiện được kháng isoniazid bên cạnh kháng rifampicin.
  > they have the ability to detect isoniazid (INH) resistance in addition to rifampicin (RIF) resistance unlike Xpert MTB/RIF
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e079` Xét nghiệm lai (line probe assay) | bỏ sót | katG (enzyme catalase-peroxidase). Trong một nghiên cứu, 24 trong 53 chủng bị xét nghiệm lai đầu dò xác định sai là nhạy cảm mang đột biến katG hiếm mà không đầu dò nào nhận ra.
  > Of the 53 isolates incorrectly identified as sensitive by LPA, 24 had a range of rare katG mutations not identified by any of the katG probes
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e080` ahpC (enzyme alkyl hydroperoxide reductase) | liên quan với | Lao kháng isoniazid. Thêm 5–10% chủng kháng isoniazid mang đột biến ở vùng liên gen ahpC-oxyR, thường đi kèm đột biến katG ngoài codon 315.
  > an additional 5–10% of INH-resistant strains have mutations in the ahpC–oxyR intergenic region, often in conjunction with katG mutations outside of codon 315
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e081` rpoB (tiểu đơn vị beta của RNA polymerase) | gây ra | Lao kháng rifampicin. Nhắm vào đột biến ở vùng lõi 81 cặp base của gen rpoB có thể phát hiện hơn 95% chủng kháng rifampicin.
  > By targeting mutations in the 81-base pair “core region” of the rpoB gene, more than 95% of all RIF resistant strains can be detected
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e082` Xét nghiệm lai (line probe assay) | bị hạn chế bởi | Thể bệnh ít vi khuẩn. Độ nhạy phát hiện lao của xét nghiệm lai đầu dò là 0,93 ở lao soi đờm dương tính nhưng chỉ 0,79 ở lao soi đờm âm tính.
  > First, when detecting smear-positive TB, the sensitivity of LPAs was 0.93, which was similar to Nathavitharana’s study (0.94) [172]. But in smear-negative TB, the sensitivity was only 0.79
  > Lin M et al. 2022, PMID 35792161
- `p11e083` Xét nghiệm lai (line probe assay) | được dùng trên | Đờm. Bằng chứng ủng hộ dùng xét nghiệm lai đầu dò trực tiếp trên mẫu đờm soi dương tính hoặc gián tiếp trên chủng nuôi cấy.
  > This review provides evidence to support the ongoing use of LPAs based on their diagnostic accuracy when used directly on sputum smear-positive specimens or indirectly on culture isolates
  > Nathavitharana RR et al. 2017, PMID 28100546
- `p11e084` Xét nghiệm lai (line probe assay) | phát hiện | gyrA (tiểu đơn vị A của DNA gyrase). Dải xét nghiệm MTBDRsl phiên bản 2.0 bao gồm các locus gen gyrA, gyrB, rrs và eis.
  > two internal controls (conjugate and amplification controls) and a control for each gene locus (MTBDRsl version 2.0: gyrA, gyrB, rrs, eis).
  > Theron G et al. 2016, PMID 27605387
- `p11e085` Xét nghiệm lai (line probe assay) | làm giảm | Thời gian trả kết quả. Xét nghiệm lai đầu dò trên dải, một phương pháp lai ngược dựa trên PCR, trả kết quả trong vài giờ.
  > Line Probe Assays (LPAs), turning around and detecting samples within a few hours, are a kind of PCR-single-stranded probe reverse hybridization assays.
  > Lin M et al. 2022, PMID 35792161
- `p11e087` Xét nghiệm LF-LAM nước tiểu | đo lường | Lipoarabinomannan có đầu mannose (ManLAM). Xét nghiệm LAM nước tiểu phát hiện lipoarabinomannan, một thành phần của vách tế bào M. tuberculosis, bằng kỹ thuật sắc ký miễn dịch dòng chảy bên.
  > Urine lipoarabinomannan (LAM)-based tests detect lipoarabinomannan, a component of the M.tuberculosis cell wall, using lateral-flow immunochromatographic methods
  > Kisa O 2026, PMID 42836916
- `p11e088` Xét nghiệm LF-LAM nước tiểu | làm giảm | Tỷ lệ tử vong do lao. Xét nghiệm LAM nước tiểu, dùng bổ sung nhanh cho các phương tiện chẩn đoán sẵn có, làm giảm tử vong sau 8 tuần ở người bệnh nội trú nhiễm HIV.
  > In conclusion, urine LAM testing reduced 8-week mortality when used as a rapid adjunct to available tuberculosis diagnostics in hospital inpatients with HIV.
  > Peter JG et al. 2016, PMID 26970721
- `p11e090` Xét nghiệm LF-LAM nước tiểu | không được khuyến cáo cho | Sàng lọc lao. Tổ chức Y tế Thế giới khuyến cáo không dùng LF-LAM để sàng lọc lao đại trà vì độ nhạy chưa tối ưu.
  > The WHO recommends that LF‐LAM should not be used for general tuberculosis screening "owing to suboptimal sensitivity
  > Bjerrum S et al. 2019, PMID 31633805
- `p11e091` Số lượng tế bào CD4 thấp | ảnh hưởng đến | Xét nghiệm LF-LAM nước tiểu. Trong thử nghiệm ở người bệnh nội trú nhiễm HIV, độ nhạy chung của xét nghiệm LAM khoảng 46% và cao nhất khi số tế bào CD4 từ 50/μL trở xuống.
  > LAM had an overall sensitivity of around 46% and specificity of around 90% (table 2). The highest sensitivity was in patients with CD4 cell counts of 50/μL or fewer
  > Peter JG et al. 2016, PMID 26970721
- `p11e092` Xét nghiệm LF-LAM nước tiểu | bị hạn chế bởi | Độ nhạy. Mặc dù có bằng chứng giảm tử vong, độ nhạy hạn chế của AlereLAM đã cản trở việc đưa xét nghiệm vào chương trình ở các nước có gánh nặng cao.
  > Despite evidence of mortality reduction in PLHIV [23, 28–31], the limited sensitivity of AlereLAM has restricted its programmatic adoption in high-burden countries
  > Taye B et al. 2025, PMID 41388257
- `p11e093` Xét nghiệm LF-LAM nước tiểu | bỏ sót | Bệnh lao. Ở người lớn nằm viện mắc bệnh HIV tiến triển, xác suất mắc lao thường vẫn cao dù xét nghiệm LAM nước tiểu âm tính.
  > Even with a negative uLAM, the post-test probability of tuberculosis in hospitalised adults with advanced HIV disease often remains high.
  > Boyles T et al. 2026, PMID 42508442
- `p11e095` Xét nghiệm FujiLAM | tốt hơn | Xét nghiệm LF-LAM nước tiểu. Trong một nghiên cứu đa trung tâm ở người nhiễm HIV tại bốn nước châu Phi, FujiLAM có độ nhạy cao hơn AlereLAM.
  > In a prospective multicentre study conducted among PLHIV in four African countries, FujiLAM showed higher sensitivity than the WHO-recommended Alere Determine TB LAM Ag (AlereLAM) test.
  > Kisa O 2026, PMID 42836916
- `p11e096` Xét nghiệm LF-LAM nước tiểu | cải thiện | Độ nhạy. Làm LF-LAM nước tiểu song song với NAAT độ phức tạp thấp trên bệnh phẩm hô hấp làm tăng độ nhạy so với chỉ làm NAAT, nhưng giảm độ đặc hiệu.
  > Parallel testing of respiratory LC‐aNAAT (low‐complexity automated nucleic acid amplification test) and urinary LF‐LAM (lateral flow urine lipoarabinomannan assay) to diagnose tuberculosis improves sensitivity compared to LC‐aNAAT on respiratory samples alone, but at the cost of reduced specificity.
  > Bjerrum S et al. 2025, PMID 40492485
- `p11e097` Xpert MTB/RIF Ultra | được dùng trên | Nước tiểu. Trong lao lan tỏa, Xpert MTB/RIF và Xpert Ultra trên nước tiểu cô đặc và máu toàn phần ly giải cho hiệu suất chẩn đoán chấp nhận được.
  > In disseminated tuberculosis, Xpert MTB/RIF and Xpert Ultra performed on concentrated urine specimens and lysed whole-blood specimens have a reasonable diagnostic yield.
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p11e098` Vi pha loãng trong môi trường lỏng | đo lường | Nồng độ ức chế tối thiểu (minimum inhibitory concentration). Phương pháp tham chiếu của EUCAST để xác định nồng độ ức chế tối thiểu của phức hợp M. tuberculosis là vi pha loãng trong môi trường Middlebrook 7H9.
  > The EUCAST reference method of MIC determination for MTBC is the broth microdilution method in Middlebrook 7H9-10% OADC medium.
  > Schön T et al. 2020, PMID 32750539
- `p11e099` Vi pha loãng trong môi trường lỏng | xác định | Ngưỡng phân biệt chủng hoang dại (epidemiological cut-off). Phương pháp thử tính nhạy cảm tham chiếu của EUCAST sẽ được dùng để xác định giá trị ngưỡng dịch tễ học và điểm gãy lâm sàng của EUCAST.
  > The EUCAST reference method for MTBC was endorsed by EUCAST after public consultation and will from now on be used to define EUCAST ECOFFs and clinical breakpoints.
  > Schön T et al. 2020, PMID 32750539
- `p11e100` Kháng sinh đồ kiểu hình | bỏ sót | Lao kháng rifampicin. Kháng rifampicin khó phát hiện bằng thử tính nhạy cảm kiểu hình vẫn có ý nghĩa rất lớn về lâm sàng và dịch tễ.
  > We conclude that rifampin resistance that is difficult to detect by the gold standard, phenotypic DST, is clinically and epidemiologically highly relevant.
  > Van Deun A et al. 2013, PMID 23761144
- `p11e101` Bản Sensititre MYCOTB | đo lường | Nồng độ ức chế tối thiểu (minimum inhibitory concentration). Đĩa Sensititre MYCOTB xác định đồng thời nồng độ ức chế tối thiểu của nhiều thuốc, nhưng hiệu năng chẩn đoán thay đổi giữa các nghiên cứu.
  > Sensititre MYCOTB enables simultaneous determination of minimum inhibitory concentrations (MICs) for multiple drugs, but its diagnostic performance varies across studies.
  > Daniel Raj D et al. 2026, PMID 42623427
- `p11e102` Bản Sensititre MYCOTB | phát hiện | Lao kháng rifampicin. Một phân tích gộp cho thấy thử tính nhạy cảm bằng Sensititre MYCOTB có độ chính xác chẩn đoán cao đối với kháng rifampicin.
  > Sensititre MYCOTB DST for M. tuberculosis shows high diagnostic accuracy for rifampicin and isoniazid and good performance for second-line injectables
  > Daniel Raj D et al. 2026, PMID 42623427
- `p11e103` Bản Sensititre MYCOTB | phát hiện | Lao kháng isoniazid. Một phân tích gộp cho thấy thử tính nhạy cảm bằng Sensititre MYCOTB có độ chính xác chẩn đoán cao đối với kháng isoniazid.
  > Sensititre MYCOTB DST for M. tuberculosis shows high diagnostic accuracy for rifampicin and isoniazid and good performance for second-line injectables
  > Daniel Raj D et al. 2026, PMID 42623427
- `p11e104` Bản Sensititre MYCOTB | được khuyến cáo cho | Lao đa kháng thuốc. Nhóm tác giả phân tích gộp ủng hộ dùng Sensititre MYCOTB để định hướng xây dựng phác đồ cho lao đa kháng thuốc và lao tiền siêu kháng thuốc.
  > Sensititre MYCOTB DST for M. tuberculosis shows high diagnostic accuracy for rifampicin and isoniazid and good performance for second-line injectables, supporting its use to guide regimen construction for MDR and pre-XDR TB across diverse settings.
  > Daniel Raj D et al. 2026, PMID 42623427
- `p11e105` Kháng sinh đồ kiểu hình | sử dụng | Nuôi cấy MGIT 960. Một bài tổng quan cho thấy BACTEC MGIT 960 là phương pháp thử tính nhạy cảm kiểu hình phổ biến nhất, còn Xpert MTB/RIF là phương pháp phân tử phổ biến nhất.
  > We found a large variety of methods used, with the BACTEC MGIT 960 being the most common phenotypic DST and the Xpert MTB/RIF being the most common molecular DST.
  > Sanchini A et al. 2024, PMID 38850839
- `p11e110` Nuôi cấy vi khuẩn lao | cần thiết cho | Giải trình tự toàn bộ hệ gen. Giải trình tự toàn bộ hệ gen cần chủng nuôi cấy để đủ DNA, trong khi giải trình tự đích có thể thực hiện trực tiếp trên bệnh phẩm lâm sàng.
  > while WGS requires TB culture isolates for sufficient DNA for testing, TB-tNGS can be performed directly on clinical samples with no evidence for a reduced or improved performance compared to culture isolates
  > Schwab TC et al. 2024, PMID 38795712
- `p11e112` Thể bệnh ít vi khuẩn | hạn chế | Độ sâu và độ bao phủ giải trình tự. Bệnh phẩm ít vi khuẩn và ngoài phổi thường có độ phủ thấp, kém đồng đều, nên tránh kết luận kháng thuốc khi độ sâu vùng đích dưới ngưỡng đã thẩm định.
  > Paucibacillary and extrapulmonary samples often have lower and less uniform coverage | Report coverage by specimen type and avoid resistance calls where target depth is below validated thresholds
  > Wang M 2026, PMID 42351509
- `p11e113` Độ đặc hiệu | ảnh hưởng đến | Giá trị dự báo và tỷ lệ hiện mắc. Khi nhiễm trùng hiếm gặp, cần độ đặc hiệu cao, nếu không nhiều kết quả dương tính có thể là dương tính giả và giá trị dự báo dương thấp.
  > In situation (b), if the infection is rare, high specificity will be required or else a high proportion of those who test positive could be false positives (that is, the test will have a poor PPV).
  > Banoo S et al. 2006, PMID 17366684
- `p11e114` Tiêu chuẩn tham chiếu không hoàn hảo | ảnh hưởng đến | Độ nhạy. Ước tính độ nhạy có thể khác nhau do tiêu chuẩn tham chiếu được định nghĩa khác nhau.
  > In addition, sensitivity and specificity estimates can differ because of variable definitions of the reference standard against which the test is being compared.
  > Bossuyt PM et al. 2015, PMID 26511519
- `p11e115` Tiêu chuẩn tham chiếu không hoàn hảo | ảnh hưởng đến | Độ đặc hiệu. Ước tính độ đặc hiệu có thể khác nhau do tiêu chuẩn tham chiếu được định nghĩa khác nhau.
  > In addition, sensitivity and specificity estimates can differ because of variable definitions of the reference standard against which the test is being compared.
  > Bossuyt PM et al. 2015, PMID 26511519
- `p11e116` Xpert MTB/RIF Ultra | phát hiện | Lao phổi. So với nuôi cấy, Xpert Ultra có độ nhạy 90,7% và độ đặc hiệu 94,8% trong phát hiện lao phổi.
  > For detection of pulmonary tuberculosis, Xpert Ultra summary sensitivity and specificity against culture were 90.7% (95% confidence interval (CI) 88.2 to 92.7) and 94.8% (95% CI 92.8 to 96.3) (32 studies, 12,529 participants
  > Horne DJ et al. 2025, PMID 40728034
- `p11e119` Kết quả vết (trace) của Ultra | ảnh hưởng đến | Độ nhạy. Xếp lại kết quả vết (trace) của Xpert Ultra thành âm tính làm độ nhạy giảm từ 90,7% xuống 87,9%, còn độ đặc hiệu tăng rất ít.
  > In sensitivity analyses, reclassifying trace‐positive results as Xpert Ultra negative reduced the sensitivity of the index test (90.7% versus 87.9%) with a marginal increase in specificity.
  > Horne DJ et al. 2025, PMID 40728034
- `p11e120` Tiền sử mắc lao | ảnh hưởng đến | Xpert MTB/RIF Ultra. Độ nhạy và độ đặc hiệu của Xpert Ultra thấp hơn ở người có tiền sử mắc lao.
  > Xpert Ultra sensitivity and specificity were lower in people with a history of tuberculosis.
  > Horne DJ et al. 2025, PMID 40728034
- `p11e123` Xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc | bỏ sót | Kết quả vết (trace) của Ultra. Dữ liệu ban đầu gợi ý các xét nghiệm phân tử gần điểm chăm sóc dùng tăm bông mới thường bỏ sót tín hiệu dương yếu nhất, như kết quả vết của Xpert Ultra.
  > New near-point-of-care, swab-based molecular tests for TB offer substantial operational advantages including improved accessibility and cost. However, early data suggest some loss of sensitivity: in particular, these tests tend to miss the lowest-positive molecular signals, such as 'trace' Xpert MTB/RIF Ultra sputum test results.
  > Kendall EA 2026, PMID 42538628
- `p11e124` Ngoại kiểm | đo lường | Soi đờm trực tiếp. Tại Sughd, Tajikistan, kết quả kiểm tra lại trong ngoại kiểm cho thấy độ nhạy soi đờm toàn vùng tăng từ 88,2% năm 2011 lên 97,2% năm 2013.
  > Based on the EQA rechecking results, we reported an increased regional sensitivity from 88.2% (95% CI: 83.4–92.0%) in 2011 to 97.2% (95% CI: 94.3–98.9%) in 2013
  > Chang E et al. 2015, PMID 29138725
- `p11e125` Soi đờm trực tiếp | phát hiện | Lao phổi. Soi đờm đơn giản, chi phí thấp, đặc biệt phù hợp với phòng xét nghiệm tuyến cơ sở để phát hiện nhanh các trường hợp lao phổi có khả năng lây.
  > Simple and inexpensive to adopt, microscopy of sputum smears is particularly suitable for peripheral laboratories based at primary health clinics or district hospitals to quickly detect infectious pulmonary TB cases.
  > Chang E et al. 2015, PMID 29138725
- `p11e128` Nội kiểm | thuộc về | Bảo đảm chất lượng phòng xét nghiệm. Bảo đảm chất lượng phòng xét nghiệm gồm nội kiểm chất lượng, ngoại kiểm chất lượng và các biện pháp cải tiến chất lượng.
  > Laboratory QA comprises internal quality control (IQC), external quality assessment (EQA) and quality improvement measures.
  > Banoo S et al. 2006, PMID 17366684
- `p11e129` Ngoại kiểm | thuộc về | Bảo đảm chất lượng phòng xét nghiệm. Ngoại kiểm, thành phần cốt lõi của bảo đảm chất lượng phòng xét nghiệm, gồm kiểm tra lại tiêu bản mù, khảo nghiệm bằng bộ mẫu và đánh giá tại chỗ.
  > External Quality Assessment (EQA) is a core component of laboratory quality assurance, encompassing blinded rechecking, panel testing, and on-site evaluation.
  > Mesganaw B et al. 2026, PMID 41965557
- `p11e130` Soi đờm trực tiếp | bị hạn chế bởi | Sai sót kỹ thuật và đọc kết quả xét nghiệm. Soi đờm phụ thuộc nhiều vào người thực hiện và dễ mắc sai sót về kỹ thuật cũng như đọc kết quả.
  > sputum smear microscopy is highly operator-dependent and vulnerable to technical and interpretative errors.
  > Mesganaw B et al. 2026, PMID 41965557
- `p11e131` Ngoại kiểm | cải thiện | Kháng sinh đồ kiểu hình. Ngoại kiểm bằng khảo nghiệm thành thạo kèm hỗ trợ kỹ thuật được áp dụng nhằm nâng cao chất lượng kháng sinh đồ của các phòng xét nghiệm tham gia.
  > EQA for tuberculosis diagnosis and drug resistance is practiced in different countries with proficiency testing and subsequent technical assistance to improve the DST quality of participating laboratories
  > Abebaw Y et al. 2022, PMID 35679308
- `p11e133` Xpert MTB/RIF Ultra | được dùng trên | Phân. Ở trẻ dưới 10 tuổi có dấu hiệu lao phổi, nên dùng Xpert Ultra trên dịch hút dạ dày hoặc phân làm xét nghiệm chẩn đoán ban đầu.
  > In children aged below 10 years with signs and symptoms of pulmonary tuberculosis, Xpert MTB/RIF Ultra should be used in gastric aspirate or stool specimens as the initial diagnostic test for tuberculosis
  > Kay AW et al. 2025, PMID 41128098
- `p11e134` Xét nghiệm LF-LAM nước tiểu | được khuyến cáo cho | Nhiễm HIV. Tổ chức Y tế Thế giới khuyến cáo dùng LF-LAM nước tiểu hỗ trợ chẩn đoán lao ở người lớn, trẻ vị thành niên và trẻ em nhiễm HIV.
  > WHO recommends the use of LF‐LAM (Abbott Determine TB LAM Ag, Abbott Diagnostics, Chicago, IL, USA), the only product available at the time of this recommendation, to assist in the diagnosis of tuberculosis disease in HIV‐positive adults, adolescents, and children.
  > Kay AW et al. 2025, PMID 41128098
- `p11e137` Tiền sử mắc lao | hạn chế | Độ đặc hiệu. Tiền sử mắc lao có thể làm tăng kết quả dương tính trên X-quang ngực và xét nghiệm phân tử, do bệnh phổi sau lao và ADN tồn dư trong đờm.
  > A history of treated or resolved tuberculosis might increase the probability of a positive result on the screening chest x-ray (due to post-tuberculosis lung disease)35 and on the confirmatory tuberculosis molecular test (owing to residual DNA in sputum specimens).
  > Kendall EA et al. 2025, PMID 41115442
- `p11e138` Tiêu chuẩn tham chiếu không hoàn hảo | hạn chế | Thuật toán quyết định điều trị lao ở trẻ em. Do không xác định chắc được tình trạng lao ở trẻ không có bằng chứng vi khuẩn học, hiệu năng chẩn đoán của lưu đồ quyết định điều trị còn chưa rõ.
  > a major inherent limitation is the uncertainty of true tuberculosis status of children without microbiological confirmation, resulting in an unclear estimation of diagnostic performance of TDAs.
  > Olbrich L et al. 2025, PMID 41252347
- `p11e139` Soi đờm trực tiếp | bỏ sót | Lao ở trẻ em. Soi đờm thường âm tính ở trẻ mắc lao do số lượng vi khuẩn thấp.
  > Sputum smear microscopy is often negative because of the low number of bacilli in children with TB.
  > Pai M et al. 2016, PMID 27784885
- `p11e140` Xpert MTB/RIF Ultra | bỏ sót | Lao màng não. Xpert Ultra trên dịch não tủy có độ nhạy khoảng 70% đối với lao màng não, do đó kết quả âm tính không cho phép loại trừ bệnh.
  > The next-generation GeneXpert MTB/RIF Ultra assay, when used on CSF, offers diagnostic sensitivity for tuberculous meningitis of approximately 70%, although it is not widely available and a negative result cannot rule out tuberculous meningitis.
  > Huynh J et al. 2022, PMID 35429482
- `p11e141` Xpert MTB/RIF Ultra | tốt hơn | Soi đờm trực tiếp. Tổ chức Y tế Thế giới xác định Xpert Ultra hiệu quả nhất cho lao màng não, độ nhạy khoảng 88%, thay soi và nuôi cấy làm xét nghiệm ban đầu.
  > the WHO identified Xpert MTB/RIF Ultra as the best-performing assay, with a sensitivity of approximately 88% and a specificity of around 96%, displacing smear microscopy and culture as initial tests
  > Leiva-Ordoñez JE, Quintero B 2026, PMID 41750700
- `p11e142` Soi đờm trực tiếp | bỏ sót | Lao màng não. Soi kính hiển vi chỉ đạt độ nhạy 10–20% ở thể lao ít vi khuẩn như viêm màng não, so với khoảng 50% khi tải lượng vi khuẩn cao.
  > renders microscopy around 50% sensitive for tuber‑ culosis associated with high bacterial burdens (such as cavitory pulmonary tuberculosis in adults) and 10–20% sensitive in paucibacillary disease (such as meningitis).
  > Wilkinson RJ et al. 2017, PMID 28884751
- `p11e144` Lao màng não | gây ra | Hạ natri máu. Hạ natri máu (natri huyết tương dưới 135 mmol/l) gặp ở khoảng 40–50% người bệnh lao màng não.
  > Hyponatraemia (plasma sodium <135 mmol/l) occurs in around 40–50% of patients with TBM
  > Wilkinson RJ et al. 2017, PMID 28884751
- `p11e145` Xpert MTB/RIF | được dùng trên | Dịch não tủy. GeneXpert đạt độ nhạy khoảng 60% và độ đặc hiệu gần 100% với lao màng não; xét nghiệm cặn ly tâm từ thể tích dịch não tủy lớn làm tăng độ nhạy.
  > Three studies have investigated the role of GeneXpert in the diagnosis of TBM84–86, and found the assay to be around 60% sen‑ sitive and nearly 100% specific. Testing of centrifuged CSF deposit from a large volume of CSF enhances sen‑ sitivity.
  > Wilkinson RJ et al. 2017, PMID 28884751
- `p11e147` Điều trị lao hiệu quả | được khuyến cáo cho | Lao màng não. Nên bắt đầu điều trị lao không chờ bằng chứng vi khuẩn học ở người nghi ngờ lao màng não trên lâm sàng.
  > Further investigations searching for additional evi‑ dence of TBM should always be sought, and antitubercu‑ lar treatment should be started without microbiological proof in individuals clinically suspected of having TBM.
  > Wilkinson RJ et al. 2017, PMID 28884751
- `p11e148` Isoniazid | thấm tốt vào | Dịch não tủy. Isoniazid, pyrazinamide và các fluoroquinolone, đặc biệt là levofloxacin, thấm vào dịch não tủy tương đối tốt.
  > Based on the penetration rate of anti-TB drugs in the CSF, isoniazid (INH), pyrazinamide, and fluoroquinolones, especially levofloxacin, are drugs with fairly good CSF penetration.
  > Imron A et al. 2025, PMID 40656496
- `p11e149` Lao kháng isoniazid | liên quan với | Tỷ lệ tử vong do lao. Trong một tổng quan về lao màng não, các chủng kháng isoniazid có liên quan với tử vong tăng gấp hai lần.
  > Isoniazid (INH)-resistant strains of M.tb have been associated with a two-fold increase in mortality.
  > Imron A et al. 2025, PMID 40656496

### Phase 12

- `p12e005` Xpert MTB/RIF | tốt hơn | Soi đờm trực tiếp. Xét nghiệm sinh học phân tử nhanh cho kết quả trong một ngày như soi đờm nhưng có độ nhạy cao hơn nhiều.
  > is a rapid molecular diagnostic test that amplifies M tuberculosis nucleic acid.54 These tests (table 2) provide results within a day, such as microscopy, but have much higher sensitivity,
  > Trajman A et al. 2025, PMID 40057344
- `p12e007` Số lượng tế bào CD4 thấp | làm tăng nguy cơ | Lao ngoài phổi, lao lan tỏa. Lao ngoài phổi hoặc lao lan tỏa gặp nhiều hơn ở người nhiễm HIV có số lượng tế bào CD4 dưới 200 tế bào/microlít.
  > Extrapulmonary or disseminated tuberculosis occurs more often in people with HIV infection who have severe immunosuppression (CD4+ T-lymphocyte count, <200 per microliter).
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p12e008` Xét nghiệm LF-LAM nước tiểu | được dùng trên | Nước tiểu. Xét nghiệm LAM nước tiểu kết hợp xét nghiệm phân tử trên đờm phát hiện được hơn hai phần ba số ca lao ở người bệnh nội trú nhiễm HIV không chọn lọc.
  > Tuberculosis can be diagnosed rapidly with the use of molecular tests (e.g., the Xpert MTB/RIF assay) in sputum and a LAM assay in urine, which together detect more than two thirds of cases
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p12e009` X-quang ngực | phát hiện | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Lao phổi có thể không có triệu chứng nên có thể được phát hiện trên phim X-quang ngực chụp vì lý do khác.
  > It is important to be aware that people with pulmonary tuberculosis might be asymptomatic,8,12,13 and so tuberculosis can be detected on a chest radiograph performed for other reasons
  > Trajman A et al. 2025, PMID 40057344
- `p12e010` Nhiễm HIV | ảnh hưởng đến | Hang lao. HIV thường làm giảm tạo hang ở phổi và giảm mật độ vi khuẩn trong đờm ở người mắc bệnh lao, tổn thương hay gặp ở thùy dưới.
  > HIV changes the presentation of active TB disease: it generally reduces pulmonary cavity formation and sputum bacillary load and frequently involves the lower lobes
  > Pai M et al. 2016, PMID 27784885
- `p12e011` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | phát hiện | Lao phổi. Ở người tự đến khám vì triệu chứng, phần mềm học sâu phân tích phim X-quang ngực có thể dùng làm xét nghiệm loại trừ lao phổi với độ nhạy cao.
  > In summary, among individuals self-referring for pulmonary tuberculosis symptoms, CXR analysis with these deep learning-based CAD software can be a high sensitivity rule-out test.
  > Tavaziva G et al. 2022, PMID 34286831
- `p12e012` Nhiễm HIV | ảnh hưởng đến | Phần mềm hỗ trợ phát hiện lao trên X-quang ngực. Trong phân tích gộp dữ liệu cá thể, độ nhạy của CAD4TBv6 và qXRv2 có liên quan với tình trạng nhiễm HIV.
  > In adjusted analyses, sensitivity was associated with HIV status for CAD4TBv6 and qXRv2, and with sputum-smear status for all 3 software.
  > Tavaziva G et al. 2022, PMID 34286831
- `p12e014` Hang lao | liên quan với | Soi đờm trực tiếp. Hang là một trong những dấu hiệu hình ảnh tương quan với lao phổi có kết quả soi đờm dương tính.
  > There are certain imaging features that correlate with sputum smear-positive pulmonary TB, namely: cavitation, ground glass opacities, consolidation, nodules, bronchial lesions
  > Pattamapaspong N et al. 2024, PMID 39363908
- `p12e016` X-quang ngực | được khuyến cáo cho | Sàng lọc lao. X-quang ngực là xét nghiệm phân loại hoặc sàng lọc đã được công nhận.
  > Chest radiography is an established triage or screening test
  > Pai M et al. 2016, PMID 27784885
- `p12e017` Số lượng tế bào CD4 thấp | ảnh hưởng đến | Hang lao. Lao phổi khó chẩn đoán hơn ở người nhiễm HIV có số lượng tế bào CD4 thấp, một phần vì thường không có hang ở phổi.
  > Pulmonary tuberculosis is more difficult to diagnose in people with HIV infection who have a low CD4+ T-lymphocyte count than in those with a higher count because pulmonary cavities are usually absent
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p12e018` Chụp PET-CT | dự báo | Tái phát. Trong theo dõi điều trị, chụp FDG PET/CT giúp nhận diện người bệnh có nguy cơ tái phát.
  > FDG PET/CT consistently outperforms conventional microbiologic biomarkers, correlating with lesion-level sterilization and identifying patients at risk for relapse
  > Lawal IO et al. 2026, PMID 42025532
- `p12e019` Chụp PET-CT | giúp phân biệt | Bệnh lao. PET-CT bổ sung đánh giá chuyển hóa, giúp phân biệt bệnh hoạt động với không hoạt động và theo dõi đáp ứng điều trị.
  > PET-CT adds metabolic evaluation, aiding differentiation of active versus inactive disease and monitoring therapeutic response.
  > Bomanji JB et al. 2026, PMID 41912289
- `p12e020` Rifampicin | thấm kém vào | Dịch não tủy. Rifampicin thấm kém vào hệ thần kinh trung ương và ở liều 10 mg/kg thường không vượt được nồng độ ức chế tối thiểu trong dịch não tủy.
  > pyrazinamide penetrate the CNS well, whereas rifampicin does not, and at the standard dose of 10 mg/kg frequently fails to exceed the minimal inhibitory concentration (MIC) for Mtb in CSF
  > Gray RM et al. 2026, PMID 42246499
- `p12e022` Phác đồ tăng cường cho lao màng não | không cho thấy tác động lên | Tử vong do lao. Ở 817 người lớn Việt Nam mắc lao màng não, điều trị tăng cường không làm giảm tử vong sau 9 tháng so với phác đồ chuẩn.
  > a standard regimen (10 mg/kg per day rifampicin) in 817 Vietnamese adults with tuberculous meningitis.68 The group receiving intensified treatment did not have reduced mortality at 9 months.
  > Huynh J et al. 2022, PMID 35429482
- `p12e025` Phản ứng nghịch lý | gây ra | U lao trong não. U lao ở não là phản ứng nghịch lý được mô tả rõ nhất trong quá trình điều trị lao màng não.
  > Tuberculomas are the best described paradoxical reactions to TBM treatment, and most are treated with high-dose adjunctive corticosteroids, despite the absence of controlled trial evidence
  > Wilkinson RJ et al. 2017, PMID 28884751
- `p12e026` Lao màng não | dễ nhầm với | Nhiễm trùng không do lao. Thời gian diễn biến triệu chứng không phân biệt được lao màng não với viêm màng não do nấm Cryptococcus, vốn cũng biểu hiện bán cấp.
  > cannot diﬀerentiate tuberculous meningitis from cryptococcal meningitis, which also presents as subacute meningitis.
  > Marais S et al. 2010, PMID 20822958
- `p12e027` Tiếp xúc trong hộ gia đình | liên quan với | Lao màng não. Tiền sử tiếp xúc gần với người mắc lao có khả năng lây trong 12 tháng qua là gợi ý quan trọng để chẩn đoán lao màng não ở trẻ em.
  > A history of recent close contact with a person with infectious tuberculosis (within the past 12 months) is an important clue to the diagnosis of tuberculous meningitis in children
  > Marais S et al. 2010, PMID 20822958
- `p12e028` Lao màng não | gây ra | Tử vong do lao. Ngay cả với điều trị tốt nhất hiện có, 20 đến 50% người bệnh lao màng não tử vong.
  > Even with the best available treatment, 20–50% of patients die.
  > Donovan J et al. 2026, PMID 40840485
- `p12e029` Levofloxacin | thấm tốt vào | Dịch não tủy. Nồng độ levofloxacin trong dịch não tủy đạt 70% nồng độ trong huyết tương.
  > Fluoroquinolones are active antituberculosis agents with good penetration of the blood–brain barrier.10 For example, the concentration of levofloxacin in CSF reaches 70% of the concentration in plasma
  > Heemskerk AD et al. 2016, PMID 26760084
- `p12e030` Corticosteroid | làm giảm nguy cơ | Tử vong do lao. Corticosteroid vẫn là liệu pháp bổ trợ duy nhất có bằng chứng làm giảm tử vong trong lao thần kinh.
  > Emerging host-directed therapies, including aspirin and tumor necrosis factor inhibitors, are under investigation, although corticosteroids remain the only adjunctive therapy with proven mortality benefit.
  > Davis A 2026, PMID 43122815
- `p12e031` Adenosine deaminase (ADA) | phát hiện | Lao màng phổi. Trong phân tích gộp các nghiên cứu tại Tây Ban Nha, ADA dịch màng phổi có độ nhạy 93% và độ đặc hiệu 92% với tràn dịch màng phổi do lao.
  > ADA had 93% sensitivity, 92% specificity, positive likelihood ratio of 12, negative likelihood ratio of 0.08, and an area-under-the-curve of 0.968 for identifying tuberculosis.
  > Palma RM et al. 2019, PMID 30612601
- `p12e032` Lao ngoài phổi, lao lan tỏa | dễ nhầm với | Nhiễm trùng không do lao. Biểu hiện của lao ngoài phổi thay đổi theo cơ quan bị tổn thương và có thể giống bệnh khác như ung thư, nhiễm vi khuẩn và nấm.
  > The presentation of extrapulmonary tuberculosis varies depending on the body site affected, and it may imitate other diseases, such as cancer and bacterial and fungal infections.
  > Kohli M et al. 2021, PMID 33448348
- `p12e033` Lao màng phổi | có thể tiến triển thành | Bệnh lao. Dù lao màng phổi thường tự giới hạn, hơn một nửa số người bệnh không được điều trị sẽ tiến triển thành bệnh lao hoạt động.
  > While many cases of pTB are self-limiting, over half of untreated patients will go on to develop active disease
  > McNally E et al. 2023, PMID 38125799
- `p12e034` Nội soi màng phổi | tốt hơn | Sinh thiết và mô bệnh học. Trong so sánh trực tiếp, mô bệnh học kết hợp nuôi cấy đạt độ nhạy 100% với nội soi màng phổi, so với 79% với sinh thiết kim kín.
  > Sensitivity of histology, culture and combined histology/culture was 66, 48 and 79%, respectively for closed needle biopsy and 100, 76 and 100%, respectively for thoracoscopy.
  > Diacon AH et al. 2003, PMID 14582908
- `p12e035` Adenosine deaminase (ADA) | phát hiện | Lao màng ngoài tim. Trong một phân tích gộp, adenosine deaminase có độ nhạy 90% và độ đặc hiệu 86% trong chẩn đoán viêm màng ngoài tim do lao.
  > In a meta-analysis, the sensitivity and specificity of adenosine deaminase, which is probably the most widely used biomarker, were 90% and 86%, respectively, for the diagnosis of TB pericarditis.
  > Schulz-Menger J et al. 2025, PMID 40878297
- `p12e036` Xpert MTB/RIF | phát hiện | Lao màng ngoài tim. Trong một nghiên cứu, Xpert MTB/RIF có độ nhạy 63,8% và độ đặc hiệu 100% với viêm màng ngoài tim do lao và các thể lao ngoài phổi khác.
  > In a study assessing the accuracy of Xpert MTB/RIF in TBP and other forms of extrapulmonary TB, the sensitivity was 63.8%, with high specificity (100%)
  > Isiguzo G et al. 2020, PMID 31940097
- `p12e038` Lao màng ngoài tim | gây ra | Chèn ép tim. Lao màng ngoài tim có thể gây tràn dịch nặng và dẫn đến chèn ép tim đe dọa tính mạng.
  > Pericardial tuberculosis may be associated with pericardial effusion, which can be severe and lead to life‐threatening tamponade.
  > Kohli M et al. 2021, PMID 33448348
- `p12e039` Lao màng ngoài tim | có thể tiến triển thành | Viêm màng ngoài tim co thắt. Viêm màng ngoài tim co thắt trước đây gặp ở 30 đến 60% người bệnh lao màng ngoài tim, còn các nghiên cứu tiến cứu gần đây ghi nhận 5 đến 25%.
  > constrictive pericarditis was found in 30–60% of patients [, ], whereas more modern prospective studies report rates of 5–25%
  > Isiguzo G et al. 2020, PMID 31940097
- `p12e040` 2HRZE/4HR (phác đồ 6 tháng) | được khuyến cáo cho | Lao màng phổi. Phác đồ chuẩn 6 tháng thường được dùng cho lao màng phổi còn nhạy cảm thuốc.
  > recommended drug regimens are the same as those for pulmonary TB [, ]. A standard 6-month regimen is commonly used for drug-sensitive disease
  > McNally E et al. 2023, PMID 38125799
- `p12e041` 2HRZE/4HR (phác đồ 6 tháng) | được khuyến cáo cho | Lao màng ngoài tim. Điều trị lao đa thuốc chuẩn trong 6 tháng được khuyến cáo cho người bệnh viêm màng ngoài tim do lao để phòng co thắt màng ngoài tim.
  > Standard antituberculosis multidrug treatment for 6 months is recommended in patients with tuberculous pericarditis for the prevention of pericardial constriction.
  > Schulz-Menger J et al. 2025, PMID 40878297
- `p12e042` Sinh thiết và mô bệnh học | tốt hơn | Chọc hút bằng kim nhỏ. Trong viêm hạch ngoại vi do lao, sinh thiết trọn hạch có độ nhạy cao nhất (80%), còn chọc hút kim nhỏ ít xâm lấn hơn.
  > Excisional biopsy has the highest sensitivity at 80%, but fine-needle aspiration is less invasive and may be useful, especially in immunocompromised hosts and in resource-limited settings.
  > Fontanilla JM et al. 2011, PMID 21865192
- `p12e043` Nuôi cấy vi khuẩn lao | phát hiện | Lao hạch. Nuôi cấy vẫn là tiêu chuẩn vàng chẩn đoán lao hạch, nhưng thời gian trả kết quả 6–8 tuần và độ nhạy tương đối thấp là những hạn chế.
  > Without a quick and accurate diagnostic method, treating and controlling LNTB poses a significant challenge [2]. Currently, culture remains the gold standard for diagnosis. Nonetheless, an extended turnaround time of 6–8 weeks and relatively low sensitivity pose challenges [3].
  > Chen ZK et al. 2025, PMID 40333873
- `p12e044` Xpert MTB/RIF | phát hiện | Lao hạch. Xpert MTB/RIF cho thấy hiệu quả chẩn đoán lao hạch cao, dù tiêu chuẩn tham chiếu và loại bệnh phẩm có thể ảnh hưởng đến độ chính xác.
  > The Xpert MTB/RIF assay has exhibited high diagnostic efficiency in detecting lymph node tuberculosis (LNTB). However, different gold standards and types of LNTB specimens may impact Xpert’s diagnostic accuracy.
  > Chen ZK et al. 2025, PMID 40333873
- `p12e045` Phản ứng nghịch lý | gặp ở | Lao hạch. Ở người bệnh lao hạch không nhiễm HIV, diễn biến xấu nghịch thường trong khi điều trị là phổ biến, gặp ở 25/109 người bệnh (23%).
  > paradoxical deterioration of lymph node tuberculosis in human immunodeficiency virus-uninfected patients was common, occurring in 25 (23%) of 109 patients after treatment had been given
  > Hawkey CR et al. 2005, PMID 15825042
- `p12e046` 2HRZE/4HR (phác đồ 6 tháng) | được khuyến cáo cho | Lao hạch. Chương trình Thanh toán Lao Quốc gia Ấn Độ hiện khuyến cáo phác đồ uống hằng ngày trong 6 tháng cho viêm hạch do lao.
  > The National TB Elimination Programme of India (NTEP) currently recommends six-month daily regimen for the treatment of TB lymphadenitis
  > Hissar S et al. 2024, PMID 39054415
- `p12e047` Siêu âm (gồm siêu âm FASH) | phát hiện | Lao hạch. Trên siêu âm có chất cản âm, cấu trúc bên trong không rõ kèm ngấm thuốc cản âm không đồng nhất là dấu hiệu đặc trưng của lao hạch giai đoạn hoại tử.
  > Ultrasound images display unclear internal structures with heterogeneous enhancement, which is a hallmark feature of LNTB on CEUS
  > Hu J et al. 2026, PMID 42388496
- `p12e048` Điều trị lao hiệu quả | thấm kém vào | Hạch bạch huyết dẫn lưu của phổi. Thuốc chống lao thấm vào hạch bạch huyết kém so với máu, mô phổi và u hạt ở phổi.
  > Lastly, drug penetration to the lymph nodes is poor compared to blood, lung tissue, and lung granulomas.
  > Ganchua SKC et al. 2020, PMID 32790739
- `p12e049` Mycobacterium tuberculosis (vi khuẩn lao) | nằm trong | Hạch bạch huyết dẫn lưu của phổi. Ngoài vai trò khởi phát đáp ứng miễn dịch thích ứng, hạch bạch huyết còn là nơi Mycobacterium tuberculosis phát triển và tồn tại dai dẳng.
  > Aside from being sites of initiation of the adaptive immune system, lymph nodes also serve as niches of Mtb growth and persistence.
  > Ganchua SKC et al. 2020, PMID 32790739
- `p12e050` Lao cột sống | thuộc về | Lao xương khớp. Lao cơ xương khớp có thể biểu hiện dưới dạng viêm đốt sống, viêm khớp, viêm xương tủy và nhiễm khuẩn mô mềm.
  > MSK TB may manifest as tuberculous spondylitis, arthritis, osteomyelitis, and soft tissue infections.
  > Abid W et al. 2024, PMID 38231262
- `p12e051` Lao cột sống | gây ra | Biến dạng gù cột sống. Lao cột sống hầu như luôn dẫn đến gù cột sống.
  > Spinal deformity may also clue a physician in to a disease process involving the spine. Spinal tuberculosis nearly always results in kyphosis.
  > Khanna K, Sabharwal S 2019, PMID 31102727
- `p12e052` Lao cột sống | gây ra | Liệt hai chi dưới. Lao cột sống có thể gây phá hủy thân đốt sống, xẹp đốt sống, gù và thậm chí liệt.
  > Spinal TB is the most common extra-pulmonary TB and may cause vertebral bone destruction, collapse, kyphosis and even paralysis.
  > Gan J et al. 2024, PMID 39695719
- `p12e053` Chụp cộng hưởng từ | giúp phân biệt | Lao cột sống. Trên cộng hưởng từ, áp xe lạnh do lao cột sống có thành mỏng, nhẵn, khác với thành dày, ngấm thuốc không đều của nhiễm khuẩn sinh mủ.
  > Tubercular cold abscesses have a characteristic appearance on MRI and are uniquely different from pyogenic abscesses. Cold abscesses travel subligamentously along contiguous vertebral bodies and have smooth thin walls as opposed to the thick walls with irregular contrast enhancement seen in pyogenic infections
  > Khanna K, Sabharwal S 2019, PMID 31102727
- `p12e054` Chụp cộng hưởng từ | phát hiện | Lao xương khớp. Cộng hưởng từ được xem là phương pháp được lựa chọn để chẩn đoán lao cơ xương khớp và đánh giá mức độ lan rộng.
  > The aim of this article is to review the imaging features of spinal and extra-spinal MSK TB. Magnetic resonance imaging is considered the modality of choice to make the diagnosis and to evaluate the extent of the disease.
  > Abid W et al. 2024, PMID 38231262
- `p12e055` Điều trị lao hiệu quả | được dùng để điều trị | Lao cột sống. Hóa trị liệu chống lao được xem là nền tảng trong điều trị lao cột sống.
  > Anti-TB chemotherapy is considered the cornerstone treatment of spinal TB and surgery is often required for patients with severe kyphosis, impaired neurological function or spinal instability.
  > Gan J et al. 2024, PMID 39695719
- `p12e056` Phẫu thuật | được dùng để điều trị | Lao cột sống. Trong lao cột sống, thường cần phẫu thuật khi gù nặng, suy giảm chức năng thần kinh hoặc cột sống mất vững.
  > Anti-TB chemotherapy is considered the cornerstone treatment of spinal TB and surgery is often required for patients with severe kyphosis, impaired neurological function or spinal instability.
  > Gan J et al. 2024, PMID 39695719
- `p12e057` Lao cột sống | liên quan với | Lao phổi. Chụp X-quang ngực là không thể thiếu vì một phần ba người bệnh lao cột sống có tổn thương phổi đang hoạt động.
  > Chest X-ray is indispensable since onethird of patients with spinal TB have an active pulmonary lesion.
  > Subramanian R et al. 2025, PMID 40089429
- `p12e058` Nhiễm HIV | liên quan với | Lao cột sống. Lao cột sống không điển hình gặp nhiều hơn ở người nhiễm HIV, ung thư, đái tháo đường hoặc đang dùng thuốc ức chế miễn dịch.
  > Atypical Spinal TB is more commonly seen in patients on immunosuppressives, HIV, cancer, and Diabetes Mellitus.
  > Subramanian R et al. 2025, PMID 40089429
- `p12e059` Lao ổ bụng | dễ nhầm với | Bệnh Crohn. Bệnh Crohn rất giống lao ruột, còn ung thư di căn phúc mạc rất giống lao phúc mạc.
  > The clinicians need to discriminate the disease from the close mimics: peritoneal carcinomatosis closely mimics peritoneal tuberculosis, while Crohn’s disease closely mimics intestinal tuberculosis.
  > Jha DK et al. 2023, PMID 36899289
- `p12e060` Adenosine deaminase (ADA) | phát hiện | Lao ổ bụng. Trong lao phúc mạc, dịch cổ trướng thường là dịch tiết, ưu thế lympho bào và nồng độ adenosine deaminase cao.
  > Regarding TB peritonitis, examination of ascitic fluid usually shows characteristics of exudate, with high protein content, lymphocytic predominance, and high adenosine deaminase levels.
  > Jullien S et al. 2016, PMID 27801499
- `p12e061` Nuôi cấy vi khuẩn lao | bỏ sót | Lao ổ bụng. Nuôi cấy dịch cổ trướng có độ nhạy rất thấp trong phân lập Mycobacterium tuberculosis ở lao phúc mạc, dù cô đặc bệnh phẩm có thể cải thiện kết quả.
  > In vitro culture of peritoneal (ascitic) fluid has very low sensitivity for isolation of M. tuberculosis, although concentration methods, such as centrifugation, may improve the yield.
  > Jullien S et al. 2016, PMID 27801499
- `p12e062` Sinh thiết và mô bệnh học | phát hiện | Lao ổ bụng. Sinh thiết vùng ống tiêu hóa bị tổn thương, qua nội soi hoặc mở bụng, làm tăng khả năng chẩn đoán xác định nhờ tìm thấy Mycobacterium tuberculosis.
  > Biopsy of the area affected in the gastrointestinal tract can be obtained by endoscopy or even laparotomy, in order to increase chances of definite diagnosis by identification of M. tuberculosis.
  > Jullien S et al. 2016, PMID 27801499
- `p12e063` Chụp cắt lớp vi tính | giúp phân biệt | Lao ổ bụng. Trên cắt lớp vi tính, hạch hoại tử giúp phân biệt lao đường tiêu hóa với bệnh Crohn, độ nhạy gộp 23% và độ đặc hiệu 100%.
  > In a systematic review and meta-analysis of CT features to differentiate GITB from CD, necrotic lymph nodes had a pooled sensitivity of 23% and specificity of 100% to diagnose GITB
  > Choudhury A et al. 2023, PMID 37468869
- `p12e064` Xét nghiệm giải phóng interferon gamma (IGRA) | giúp phân biệt | Lao ổ bụng. Để phân biệt lao đường tiêu hóa với bệnh Crohn, xét nghiệm giải phóng interferon gamma có độ nhạy gộp 74% và độ đặc hiệu 87%.
  > The reported pooled sensitivity and specificity of IGRA in differentiating GITB from CD was 74% and 87% respectively
  > Choudhury A et al. 2023, PMID 37468869
- `p12e065` 2HRZE/4HR (phác đồ 6 tháng) | được khuyến cáo cho | Lao ổ bụng. Phần lớn hướng dẫn khuyến cáo điều trị lao ổ bụng bằng phác đồ 6 tháng giống như lao phổi.
  > Tuberculosis (TB) of the gastrointestinal tract and any other organ within the abdominal cavity is abdominal TB, and most guidelines recommend the same six‐month regimen used for pulmonary TB
  > Jullien S et al. 2016, PMID 27801499
- `p12e066` Xpert MTB/RIF | bỏ sót | Lao ngoài phổi, lao lan tỏa. Xpert MTB/RIF và Ultra nhạy hơn soi kính hiển vi, nhưng hiệu suất thay đổi theo vị trí bệnh, thường dưới 50% ở dịch các khoang cơ thể và thấp hơn ở dịch màng phổi hoặc dịch não tủy.
  > Although nucleic acid amplification tests, such as Xpert® MTB/RIF and Xpert® MTB/RIF Ultra (Cepheid, Sunnyvale, CA, USA), offer improved sensitivity compared to microscopy, their diagnostic yield varies considerably by disease site and remains suboptimal, often below 50% for cavitary fluids and substantially lower for pleural or CSF
  > Tulu B et al. 2026, PMID 41605541
- `p12e067` Lao ngoài phổi, lao lan tỏa | liên quan với | Thể bệnh ít vi khuẩn. Lao ngoài phổi thường ít vi khuẩn, góp phần làm việc chẩn đoán khó khăn.
  > In contrast, EPTB is often paucibacillary [27], which contributes to diagnostic challenges as it can only be assessed by acid fast bacilli detection or culture from biopsies or exudates.
  > Tulu B et al. 2026, PMID 41605541
- `p12e069` Trẻ dưới 5 tuổi | làm tăng nguy cơ | Lao màng não. Trẻ từ 6 tháng đến 2 tuổi có nguy cơ đặc biệt cao mắc các thể lao nặng, trong đó có lao màng não.
  > Children between six months and two years of age are at particularly high risk of these severe forms of tuberculosis disease. Approximately 50% of children in this age range progress to tuberculous disease following infection, and 20% to 40% of those children will present with tuberculous meningitis and miliary tuberculosis
  > Kay AW et al. 2025, PMID 41128098
- `p12e070` Trẻ dưới 5 tuổi | làm tăng nguy cơ | Lao kê. Trẻ từ 6 tháng đến 2 tuổi có nguy cơ đặc biệt cao mắc các thể lao nặng, trong đó có lao kê.
  > Children between six months and two years of age are at particularly high risk of these severe forms of tuberculosis disease. Approximately 50% of children in this age range progress to tuberculous disease following infection, and 20% to 40% of those children will present with tuberculous meningitis and miliary tuberculosis
  > Kay AW et al. 2025, PMID 41128098
- `p12e074` 2HRZ(E)/2HR cho trẻ em (4 tháng) | không kém hơn | 2HRZE/4HR (phác đồ 6 tháng). Trong thử nghiệm SHINE ở trẻ mắc lao nhạy cảm thuốc thể không nặng, điều trị 4 tháng không kém hơn điều trị 6 tháng.
  > SHINE evaluated duration of anti-tuberculosis treatment in children with non-severe drug-susceptible TB and was conducted in high TB burden countries, where nearly 90% of paediatric TB occurs.() The trial demonstrated non-inferiority of 4 months compared to standard 6 months of treatment
  > Turkova A et al. 2022, PMID 35263517
- `p12e075` Điều trị dự phòng lao | được khuyến cáo cho | Trẻ dưới 5 tuổi. Với trẻ dưới 5 tuổi tiếp xúc hộ gia đình đã sàng lọc và không mắc bệnh lao, Tổ chức Y tế Thế giới khuyến cáo điều trị dự phòng.
  > For those children under five years of age who are screened and found not to have TB disease, WHO recommends a course of TPT.
  > Moore BK et al. 2024, PMID 38921765
- `p12e076` Sàng lọc lao | được khuyến cáo cho | Tiếp xúc trong hộ gia đình. Tổ chức Y tế Thế giới khuyến cáo sàng lọc lao có hệ thống cho trẻ em và thanh thiếu niên sống cùng nhà với người bệnh lao có bằng chứng vi khuẩn học.
  > WHO currently recommends that child and adolescent household contacts of people with bacteriologically confirmed TB disease should be systematically screened for TB disease during contact investigations [61].
  > Moore BK et al. 2024, PMID 38921765
- `p12e077` Thuật toán quyết định điều trị lao ở trẻ em | sử dụng | X-quang ngực. Thuật toán quyết định điều trị lao trẻ em của Tổ chức Y tế Thế giới được đánh giá ở hai phiên bản: A có X-quang ngực, B không có.
  > All children in the IPD were retrospectively evaluated using both TDA A (an algorithm including chest X-ray) and TDA B (without chest X-ray), excluding the triage step.
  > Olbrich L et al. 2025, PMID 41252347
- `p12e079` Nhiễm HIV | làm tăng nguy cơ | Lao ngoài phổi, lao lan tỏa. Người nhiễm HIV có lượng vi khuẩn trong đờm thấp hơn và tỷ lệ cao mắc lao ngoài phổi hoặc lao lan tỏa.
  > Diagnosis of tuberculosis is challenging in PWH as bacillary load is lower in sputum and a high proportion have extrapulmonary or disseminated tuberculosis.
  > Maartens G 2026, PMID 42563647
- `p12e081` Sàng lọc lao | bị hạn chế bởi | Điều trị kháng retrovirus. Thuật toán sàng lọc lao có độ nhạy thấp hơn ở người nhiễm HIV đang điều trị thuốc kháng virus.
  > The evidence base for screening for HIV-associated tuberculosis is strong among ambulatory PWH, but screening algorithms have lower sensitivity in people on antiretroviral therapy.
  > Maartens G 2026, PMID 42563647
- `p12e084` Kết quả vết (trace) của Ultra | dự báo | Bệnh lao. Người có kết quả đờm dạng vết (trace) không được điều trị có nguy cơ tích lũy mắc lao 24% sau một năm và 33% sau hai năm.
  > Among untreated participants with trace-positive sputum, the cumulative hazard of TB was 24% at one year and 33% at two years, compared with 3% at two years among Ultra-negative controls.
  > Cuéllar-Nevárez GE et al. 2026, PMID 42646790
- `p12e085` X-quang ngực | dự báo | Bệnh lao. Phim X-quang ngực ban đầu bất thường dự báo mạnh chẩn đoán lao về sau, trong khi triệu chứng đơn thuần thì không.
  > An abnormal baseline chest radiograph strongly predicted subsequent TB diagnosis (hazard ratio, 14.6; 95% CI, 3.3–63.8), whereas symptoms alone did not.
  > Cuéllar-Nevárez GE et al. 2026, PMID 42646790
- `p12e086` Điều trị kháng retrovirus | làm giảm | Tử vong do mọi nguyên nhân. Bắt đầu thuốc kháng virus ở tuần thứ 2 thay vì tuần thứ 8 của điều trị lao làm tăng tỷ lệ sống ở người lớn nhiễm HIV có CD4 từ 200 tế bào/mm3 trở xuống.
  > initiating ART 2 weeks after the start of tuberculosis therapy significantly increases survival among HIV-infected adults with newly diagnosed tuberculosis and CD4+ T-cell counts of 200 per cubic millimeter or lower, as compared with delaying the start of ART for 8 weeks.
  > Blanc FX et al. 2011, PMID 22010913
- `p12e089` Chậm trễ chẩn đoán | làm tăng nguy cơ | Tỷ lệ tử vong do lao. Ở người lớn nằm viện mắc HIV tiến triển, ngay cả chậm trễ ngắn trong điều trị lao dường như cũng liên quan đến tử vong tăng đáng kể.
  > Evidence from recent trials and cohort studies suggests that even short delays in antituberculous therapy are associated with substantial increases in mortality
  > Boyles T et al. 2026, PMID 42508442
- `p12e090` Thai kỳ và sau sinh | làm tăng nguy cơ | Bệnh lao. Phân tích gộp cho thấy nguy cơ mắc lao tăng khi mang thai (tỷ số tỷ suất mới mắc 1,34) và sau sinh (1,91), kể cả ở phụ nữ không nhiễm HIV.
  > Our meta-analysis indicates that tuberculosis risk is elevated during women's reproductive stages, even among HIV-negative women, with IRRs of 1·34 during pregnancy and 1·91 during postpartum.
  > Mafirakureva N et al. 2026, PMID 41519136
- `p12e091` Thai kỳ và sau sinh | làm tăng nguy cơ | Chậm trễ chẩn đoán. Việc hạn chế chẩn đoán hình ảnh và các khó khăn chẩn đoán khác trong thai kỳ có thể làm chậm phát hiện lao.
  > imaging—an essential diagnostic tool—is frequently restricted due to fetal safety concerns.^7 These diagnostic challenges likely delay detection
  > Mafirakureva N et al. 2026, PMID 41519136
- `p12e092` Sàng lọc bốn triệu chứng của WHO | bị hạn chế bởi | Thai kỳ và sau sinh. Sàng lọc bốn triệu chứng của Tổ chức Y tế Thế giới có độ nhạy chưa tối ưu ở phụ nữ mang thai.
  > diagnosis of tuberculosis during pregnancy remains challenging: the WHO four-symptom screen shows suboptimal sensitivity in pregnancy.
  > Mafirakureva N et al. 2026, PMID 41519136
- `p12e093` Thai kỳ và sau sinh | ức chế | Interferon gamma. Khi mang thai, đáp ứng miễn dịch chuyển từ Th1 sang Th2 làm giảm các cytokine như interferon gamma, làm yếu khả năng chống M. tuberculosis.
  > During pregnancy, immune adaptations promote tolerance to the fetus but reduce defense mechanisms against Mycobacterium tuberculosis. The shift from a Th1 to a Th2 immune response decreases the production of cytokines, such as IFN-γ and TNF-α
  > Rodrigues CS et al. 2026, PMID 43017610
- `p12e094` Bệnh lao | liên quan với | Kết cục thai kỳ và chu sinh bất lợi. Lao ở mẹ liên quan đến trẻ nhẹ cân, sinh non, thai chết lưu và tử vong mẹ, tử vong trẻ nhũ nhi.
  > Maternal tuberculosis is associated with adverse pregnancy outcomes, including low birthweight, preterm birth, maternal mortality, stillbirth, and infant mortality.
  > Mafirakureva N et al. 2026, PMID 41519136
- `p12e095` Bệnh lao | gây ra | Lao bẩm sinh và lao sơ sinh. Lao của mẹ có thể lây sang con qua nhau thai, gây lao bẩm sinh, hoặc qua tiếp xúc gần sau sinh.
  > Transmission of TB from mother to child can occur via the transplacental route (resulting in congenital TB) or through close contact after birth (resulting in perinatal TB)
  > Rodrigues CS et al. 2026, PMID 43017610
- `p12e096` Lao bẩm sinh và lao sơ sinh | dễ nhầm với | Nhiễm trùng không do lao. Triệu chứng của lao bẩm sinh cũng gặp trong viêm phổi vi khuẩn, nhiễm khuẩn huyết, viêm màng não hoặc viêm gan, nên cần chẩn đoán phân biệt.
  > these symptoms may also occur in other infectious diseases such as bacterial pneumonia, sepsis, meningitis, or acute infantile hepatitis. As such, congenital TB should be considered and excluded through differential diagnosis
  > Lima T et al. 2026, PMID 41892003
- `p12e097` Dự phòng bằng isoniazid (6H/9H) | được khuyến cáo cho | Thai kỳ và sau sinh. Điều trị dự phòng bằng isoniazid được khuyến cáo khi mang thai nếu nguy cơ tiến triển cao, như mới tiếp xúc nguồn lây hoặc nhiễm HIV có CD4 thấp.
  > Preventive therapy with INH (IPT) during pregnancy is recommended when there is a high risk of progression from TBI to active disease, such as recent contact with an infectious case or HIV infection with low CD4 counts
  > Lima T et al. 2026, PMID 41892003
- `p12e098` Pyridoxine (vitamin B6) | làm giảm nguy cơ | Bệnh thần kinh ngoại biên. Có thể dùng pyridoxine để giảm nguy cơ bệnh thần kinh ngoại biên do isoniazid.
  > can be taken with pyridoxine to reduce the risk of isoniazid-induced peripheral neuropathy.
  > Trajman A et al. 2025, PMID 40057344
- `p12e099` Điều trị dự phòng lao | giúp phòng ngừa | Lao ở trẻ em. Điều trị dự phòng bằng isoniazid và rifampicin hiệu quả và an toàn trong phòng lao cho trẻ sơ sinh có phơi nhiễm.
  > Prophylaxis with isoniazid and rifampicin has proven effective and safe in preventing TB in exposed neonates.
  > Rodrigues CS et al. 2026, PMID 43017610
- `p12e104` Phát hiện ca bệnh chủ động | làm giảm | Tỷ lệ hiện mắc lao. Các nghiên cứu cho thấy sàng lọc đại trà có thể làm giảm tỷ lệ hiện mắc lao và có khả năng giảm lây truyền.
  > Such studies also show that mass screening for TB can lower disease prevalence and potentially reduce transmission.
  > Kendall EA, Dowdy DW 2025, PMID 40409325
- `p12e106` Soi đờm trực tiếp | bỏ sót | Thể bệnh ít vi khuẩn. Soi đờm trực tiếp không đạt độ nhạy cần thiết, nhất là trong lao ít vi khuẩn và lao ngoài phổi.
  > Traditional sputum smear microscopy does not have the sensitivity required, especially in cases of paucibacillary disease and extrapulmonary tuberculosis.
  > Walzl G et al. 2026, PMID 42526490
- `p12e107` Sàng lọc lao | bị hạn chế bởi | Đờm. Sàng lọc bị hạn chế vì xét nghiệm khẳng định thường cần đờm, trong khi khoảng một nửa người lớn đủ điều kiện trong cộng đồng không khạc được.
  > individuals are usually required to produce sputum as part of a confirmatory test, which around half of eligible adults in the general population are unable to do
  > Emery JC et al. 2023, PMID 38109277
- `p12e108` Mycobacteria không lao (nontuberculous mycobacteria) | gây ra | Bệnh phổi do mycobacteria không lao. Một số trong hơn 190 loài và phân loài mycobacteria không lao có thể gây bệnh tại phổi và ngoài phổi ở người.
  > Nontuberculous mycobacteria (NTM) represent over 190 species and subspecies, some of which can produce disease in humans of all ages and can affect both pulmonary and extrapulmonary sites.
  > Daley CL et al. 2020, PMID 32628747
- `p12e110` Mycobacterium kansasii | dễ nhầm với | Lao phổi. Bệnh phổi do M. kansasii có thể giống lao sau sơ nhiễm trên hình ảnh, với tổn thương hang ở thùy trên.
  > Pulmonary disease due to Mycobacterium kansasii can mimic post–primary tuberculosis (TB) radiologically with upper lobe cavitary disease
  > Nguyen MH et al. 2024, PMID 39405483
- `p12e111` Chụp cắt lớp vi tính | phát hiện | Bệnh phổi do mycobacteria không lao. Nốt và giãn phế quản trong bệnh phổi do mycobacteria không lao được phát hiện tốt nhất bằng cắt lớp vi tính ngực độ phân giải cao.
  > larger nodules, and bronchiectasis with or without cavitation, best detected on a high-resolution chest computed tomography scan (CT)
  > Nguyen MH et al. 2024, PMID 39405483
- `p12e112` Điều trị kháng retrovirus | làm giảm nguy cơ | Bệnh phổi do mycobacteria không lao. Ở người nhiễm HIV, điều trị thuốc kháng virus liên quan đến khả năng mắc bệnh do mycobacteria không lao thấp hơn.
  > Consistent with previous studies, ART was associated with lower odds of having NTM disease.
  > McCarthy KD et al. 2012, PMID 22345581
- `p12e113` 2HRZE/4HR (phác đồ 6 tháng) | không cho thấy tác động lên | Mycobacterium abscessus. Toàn bộ 40 chủng M. abscessus complex được thử đều kháng thuốc chống lao hàng một.
  > All 40 MABC strains, including 23 M. abscessus subsp. massiliense (M. massiliense), 16 subsp. abscessus (M. abscessus), and one subsp. bolletii (M. bolletii) were resistant to first-line antituberculosis drugs.
  > Thuong VT et al. 2025, PMID 40953207
- `p12e114` Amikacin | được dùng để điều trị | Mycobacterium abscessus. Kết quả thử độ nhạy gợi ý amikacin và linezolid là thuốc triển vọng để điều trị M. abscessus complex.
  > AK and LZD appear to be promising for the treatment of MABC. CLR remains effective against M. massiliense but is less suitable for treating M. abscessus.
  > Thuong VT et al. 2025, PMID 40953207
- `p12e115` Gen erm(41) (kháng macrolide cảm ứng) | liên quan với | M. abscessus kháng clarithromycin (macrolide). Kháng clarithromycin cảm ứng chiếm ưu thế và liên quan đến kiểu gen erm(41) T28.
  > Inducible CLR resistance was predominant, associated with erm (41) T28 genotype.
  > Thuong VT et al. 2025, PMID 40953207
- `p12e116` Bệnh lao | gây ra | Bệnh phổi sau lao. Hơn một nửa số người khỏi lao về vi sinh có bệnh phổi sau lao.
  > More than half of the people with microbiologically cured tuberculosis (TB) present with post-TB lung disease (PTLD).
  > Ofori-Anyinam B et al. 2026, PMID 41661106
- `p12e117` Đo hô hấp ký | đo lường | Bệnh phổi sau lao. Thăm dò chức năng phổi, gồm hô hấp ký phát hiện tắc nghẽn luồng khí, giúp đánh giá và đo mức độ bệnh phổi sau lao.
  > Pulmonary function tests are important in characterizing PTLD and help measure lung impairment, disease progression, and guide management strategies. Spirometry identifies airflow obstruction
  > Ofori-Anyinam B et al. 2026, PMID 41661106
- `p12e118` Hang lao | làm tăng nguy cơ | Tái phát. Người khỏi lao còn tổn thương tồn dư như hang có nguy cơ cao hơn bị tái phát hoặc suy giảm chức năng tiến triển.
  > those with residual lesions, such as cavitation, are at increased risk of developing recurrent disease, relapse, or progressive impairment.
  > Ofori-Anyinam B et al. 2026, PMID 41661106
- `p12e119` Bệnh nấm Aspergillus phổi mạn tính | dễ nhầm với | Tái phát. Khi có triệu chứng mới sau điều trị, thường khó phân định lao phổi tái phát, nhiễm mycobacteria không lao hay bệnh phổi mạn tính do Aspergillus.
  > When patients previously treated for mycobacterial diseases present with new symptoms, it is often unclear whether these symptoms are due to a recurrence of pulmonary tuberculosis (PTB), non-tuberculous mycobacteria (NTM) infection, CPA
  > Bagheri B et al. 2026, PMID 42975123
- `p12e120` Chụp cắt lớp vi tính | phát hiện | U lao trong não. Chụp cắt lớp vi tính có tiêm thuốc cản quang có thể phát hiện não úng thủy, dịch rỉ viêm nền sọ, ổ nhồi máu lớn và u lao.
  > CT is often accessible and, using contrast, can detect hydrocephalus, basal exudates, large infarcts, and tuberculomas.
  > Donovan J et al. 2026, PMID 40840485
- `p12e121` Chụp cộng hưởng từ | tốt hơn | Chụp cắt lớp vi tính. Cộng hưởng từ nhạy hơn cắt lớp vi tính trong phát hiện ổ nhồi máu nhỏ và đang tiến triển, nhất là ở thân não.
  > CT is often accessible and, using contrast, can detect hydrocephalus, basal exudates, large infarcts, and tuberculomas. MRI is more sensitive at detecting small and evolving infarcts, particularly in the brainstem.
  > Donovan J et al. 2026, PMID 40840485
- `p12e122` Lao màng não | gây ra | Nhồi máu não trong lao màng não. Trong lao màng não, nhồi máu não thường gặp (trên 65%) và tiên lượng kết cục xấu.
  > Tuberculous meningitis causes critical illness with unique neurocritical and neurosurgical considerations. Raised intracranial pressure can fatally compress brain tissue and cause ischaemia. Cerebral infarction is common (>65%) and predictive of poor outcomes.
  > Donovan J et al. 2026, PMID 40840485
- `p12e123` Lao màng não | liên quan với | Phản ứng nghịch lý. Khoảng 20% người bệnh lao màng não (trên 30% ở người nhiễm HIV) gặp biến chứng viêm nghịch lý trong sọ, thường sau 20–60 ngày điều trị.
  > in around 20% of patients with tuberculous meningitis (>30% of people living with HIV), inflammatory intracerebral complications occur. These complications typically arise after 20–60 days of treatment, but can occur many months later. Often called ‘paradoxical reactions’
  > Donovan J et al. 2026, PMID 40840485
- `p12e124` Phản ứng nghịch lý | dễ nhầm với | Điều trị thất bại. Phản ứng nghịch lý có thể bị hiểu nhầm thành thất bại điều trị, kháng thuốc, độc tính của thuốc hoặc một bệnh khác.
  > Knowledge of paradoxical reactions following treatment prevents incorrect conclusions about the disease, such as treatment failure, drug resistance, drug toxicity, or an alternative diagnosis
  > Dahal P, Parajuli S 2024, PMID 38699716
- `p12e125` U lao trong não | dễ nhầm với | U não. Ở phụ nữ mang thai, u lao nội sọ không kèm bệnh lao hoạt động có thể bị nhầm với u tân sinh.
  > Intracranial tuberculomas are rare but clinically significant complications in pregnancy, representing an important differential diagnosis for intracranial space-occupying lesions in TB-endemic regions [–]. In the absence of active TB, presentations may be misattributed to neoplasms.
  > Rebellón-Sánchez DE et al. 2026, PMID 42316360
- `p12e126` Nhiễm HIV | làm tăng nguy cơ | Lao màng não. Trong một nghiên cứu trên 2205 người bệnh lao, lao màng não gặp ở 10% người nhiễm HIV so với 2% người không nhiễm HIV.
  > In HIV-infected patients, tuberculosis is more likely to produce meningitis. In a study of 2205 patients with TB, 10 % of HIV-positive patients had TB meningitis compared to only 2 % of patients without HIV infection
  > Dahal P, Parajuli S 2024, PMID 38699716
- `p12e127` Corticosteroid | không cho thấy tác động lên | U lao trong não. Ở người bệnh u lao não được xác nhận bằng mô bệnh học, dùng corticosteroid không ảnh hưởng đến tốc độ thoái lui tổn thương trên hình ảnh.
  > Although the number of tuberculomas, corticosteroid administration, prior treatment with ATT, and the duration of symptoms before presentation (<6 mo versus >6 mo) did not influence the rate of resolution
  > Poonnoose SI, Rajshekhar V 2003, PMID 14519219
- `p12e128` Phẫu thuật | được dùng để điều trị | U lao trong não. Phẫu thuật có thể cần thiết với u lao hoặc áp xe lao ở não, nhưng chưa có nghiên cứu so sánh thời điểm mổ.
  > Surgery can be necessary, but no studies have compared the timing of surgery for tuberculomas or tuberculous abscesses.
  > Donovan J et al. 2026, PMID 40840485
- `p12e129` Nhiễm HIV | làm tăng nguy cơ | Lao kê. Đồng nhiễm HIV là yếu tố nguy cơ chính của lao kê.
  > Key risk factors include human immunodeficiency virus (HIV) co-infection, anti-tumor necrosis factor-α (TNF-α) agents and chronic malnutrition.
  > Qiu Y et al. 2026, PMID 42577908
- `p12e130` Điều trị bằng thuốc kháng TNF | làm tăng nguy cơ | Lao kê. Thuốc kháng TNF-α là yếu tố nguy cơ chính của lao kê.
  > Key risk factors include human immunodeficiency virus (HIV) co-infection, anti-tumor necrosis factor-α (TNF-α) agents and chronic malnutrition.
  > Qiu Y et al. 2026, PMID 42577908
- `p12e131` Suy dinh dưỡng, chỉ số khối cơ thể thấp | làm tăng nguy cơ | Lao kê. Suy dinh dưỡng mạn tính là yếu tố nguy cơ chính của lao kê.
  > Key risk factors include human immunodeficiency virus (HIV) co-infection, anti-tumor necrosis factor-α (TNF-α) agents and chronic malnutrition.
  > Qiu Y et al. 2026, PMID 42577908
- `p12e133` Lao kê | liên quan với | Lao màng não. Lao màng não được ghi nhận ở 10–30% người lớn mắc lao kê.
  > Tuberculosis meningitis has been described in 10–30% of adult patients with miliary tuberculosis.
  > Sharma SK et al. 2005, PMID 15978528
- `p12e134` X-quang ngực | phát hiện | Lao kê. X-quang ngực có thể thấy hình ảnh hạt kê điển hình ở 50–90% trường hợp lao kê.
  > Initial investigations include a chest radiograph, which may reveal a classic miliary pattern (1–3mm nodules) in 50–90% of cases
  > Qiu Y et al. 2026, PMID 42577908
- `p12e138` Bệnh HIV tiến triển | liên quan với | Lao ngoài phổi, lao lan tỏa. Ở người lớn nhiễm HIV tiến triển nhập viện tại châu Phi cận Sahara, lao, thường lan tỏa và chưa được chẩn đoán, là nguyên nhân tử vong hàng đầu.
  > Hospitalised adults with advanced HIV disease in sub-Saharan Africa experience high mortality, with tuberculosis, often disseminated and undiagnosed, being a leading cause.
  > Boyles T et al. 2026, PMID 42508442
- `p12e139` Xpert MTB/RIF | được khuyến cáo cho | Lao tiết niệu - sinh dục. Tổ chức Y tế Thế giới khuyến cáo có điều kiện dùng Xpert MTB/RIF chẩn đoán lao tiết niệu sinh dục, dù chứng cứ có chất lượng thấp.
  > WHO has conditionally recommended use of the Xpert MTB/RIF test as a diagnostic tool with high sensitivity and specificity for GUTB; however, evidence in support of this recommendation is of low quality
  > Bausch K et al. 2024, PMID 37541917
- `p12e140` Nuôi cấy vi khuẩn lao | bỏ sót | Lao tiết niệu - sinh dục. Xét nghiệm vi khuẩn học nước tiểu có độ nhạy thấp và kết quả âm tính không loại trừ lao tiết niệu sinh dục.
  > Urinary bacteriological tests have low sensitivity, and a negative test does not rule out UGT diagnosis.
  > Figueiredo AA et al. 2025, PMID 39913089
- `p12e141` Soi đờm trực tiếp | bỏ sót | Lao tiết niệu - sinh dục. Khi nghi lao tiết niệu sinh dục, soi nước tiểu có độ nhạy thấp; nên gửi ba mẫu nước tiểu buổi sáng liên tiếp để soi và nuôi cấy.
  > Patients in whom UG-TB is suspected should have three early morning urines on consecutive days sent for AFB microscopy and culture. AFB smear microscopy requires 5 × 103 bacilli/ml of specimen to yield a positive result and the sensitivity is low
  > Muneer A et al. 2019, PMID 31548730
- `p12e142` Đặt ống thông niệu quản hoặc mở thận ra da sớm | làm giảm nguy cơ | Cắt thận. Trong nghiên cứu hồi cứu 77 người bệnh hẹp niệu quản, đặt ống thông hoặc mở thận ra da trong một tháng đầu làm giảm một nửa khả năng cắt thận.
  > In a retrospective study of 77 patients with ureteral stenosis, early placement (less than 1 month) of a double J catheter or nephrostomy reduced the chance of nephrectomy by 50%
  > Figueiredo AA et al. 2025, PMID 39913089
- `p12e143` Lao tiết niệu - sinh dục | gây ra | Vô sinh. Lao sinh dục nữ thường gây tổn thương không hồi phục cơ quan sinh dục, tiên lượng sinh sản xấu ngay cả sau điều trị.
  > FGTB often causes irreversible damage to genital organs, and women with FGTB have a poor prognosis for fertility, even after treatment.
  > Tzelios C et al. 2022, PMID 36447614
- `p12e144` 2HRZE/4HR (phác đồ 6 tháng) | được khuyến cáo cho | Lao tiết niệu - sinh dục. Phác đồ phối hợp sáu tháng là điều trị hàng đầu cho lao tiết niệu sinh dục.
  > A 6-mo combinational medical regimen is the first-line treatment for GUTB.
  > Bausch K et al. 2024, PMID 37541917
- `p12e145` 2HRZE/4HR (phác đồ 6 tháng) | được dùng để điều trị | Lao tiết niệu - sinh dục. Trong một thử nghiệm ngẫu nhiên về lao sinh dục nữ tại Ấn Độ, điều trị sáu tháng có hiệu quả tương đương chín tháng.
  > randomized controlled trial comparing six months versus nine months antituberculous therapy for female genital tuberculosis from India. The trial has proven efficacy of six months antituberculous therapy to be equal to nine months therapy
  > Sharma JB et al. 2016, PMID 27391900
- `p12e146` Sinh thiết và mô bệnh học | bỏ sót | Lao tiết niệu - sinh dục. Mô bệnh học có độ nhạy chỉ 9–65% đối với lao sinh dục nữ, trong khi độ đặc hiệu thường cao hơn nhiều.
  > Estimates of histopathological examination (HPE) sensitivity for FGTB vary significantly from 9% to 65%, while specificity are commonly much higher
  > Tzelios C et al. 2022, PMID 36447614
- `p12e147` Lao hạch | có thể tiến triển thành | Lao da. Hạch bạch huyết, điển hình ở cổ, là nguồn thường gặp nhất của lao da dạng loét hạch (scrofuloderma).
  > The most common source is a lymph node, classically in the neck (Figure 2a,c). However, scrofuloderma can also arise from infections in bones or joints
  > Gramminger C, Biedermann T 2025, PMID 40613433
- `p12e148` Lao xương khớp | có thể tiến triển thành | Lao da. Lao da dạng scrofuloderma cũng có thể xuất phát từ tổn thương lao ở xương hoặc khớp.
  > The most common source is a lymph node, classically in the neck (Figure 2a,c). However, scrofuloderma can also arise from infections in bones or joints
  > Gramminger C, Biedermann T 2025, PMID 40613433
- `p12e149` Nuôi cấy vi khuẩn lao | bỏ sót | Lao da. Nuôi cấy dương tính giúp chẩn đoán xác định lao da, nhưng độ nhạy thấp do tổn thương da có ít vi khuẩn.
  > Although a positive culture provides a definite diagnosis, the sensitivity is low due to a paucity of mycobacteria in skin lesions.
  > Kaul S et al. 2023, PMID 35149148
- `p12e150` Soi đờm trực tiếp | bỏ sót | Lao da. Soi và nuôi cấy thường âm tính trong lupus lao, lao da sùi và mọi dạng phản ứng lao ở da (tuberculid) do có rất ít vi khuẩn.
  > Paucibacillary types have sparse mycobacteria; thus, microscopy and culture are usually negative in LV, TBVC, and all the tuberculids.
  > Kaul S et al. 2023, PMID 35149149
- `p12e151` Sinh thiết và mô bệnh học | tốt hơn | Nuôi cấy vi khuẩn lao. Trong một nghiên cứu lao da tại Ấn Độ năm 2017, mô bệnh học có độ nhạy (91,8%) cao hơn nhiều so với nuôi cấy (16,3%) và PCR (24,5%).
  > A 2017 Indian study determined the sensitivities of DNA PCR, culture, and histopathology to be 24.5, 16.3, and 91.8%, respectively. Diagnosing CBT should prompt a review of symptoms
  > Maloney ME, Cohen B 2023, PMID 37404246
- `p12e152` 2HRZE/4HR (phác đồ 6 tháng) | được dùng để điều trị | Lao da. Mọi thể lao da đều có thể điều trị bằng phác đồ chuẩn bốn thuốc trong sáu tháng.
  > All forms of cutaneous tuberculosis can be treated with the standard 6-month, four-drug anti-tuberculosis treatment (ATT).
  > Maloney ME, Cohen B 2023, PMID 37404246
- `p12e153` Lao da | làm tăng nguy cơ | Ung thư biểu mô tế bào vảy của da. Ung thư biểu mô tế bào vảy có thể xuất hiện ở tới 10% trường hợp lupus lao kéo dài không điều trị.
  > Squamous cell carcinoma and, rarely, basal cell carcinoma can develop in up to 10% of long-standing untreated LV.
  > Kaul S et al. 2023, PMID 35149148
- `p12e154` Vaccine BCG | gây ra | Lao da. Hiếm gặp, vắc-xin BCG có thể gây lao da lan tỏa ở người có miễn dịch bình thường.
  > Rarely, disseminated CTB can result from the BCG vaccine in immunocompetent individuals.
  > Maloney ME, Cohen B 2023, PMID 37404246
- `p12e155` Lao mắt | thuộc về | Lao ngoài phổi, lao lan tỏa. Lao mắt là một thể lao ngoài phổi, có thể gây mất thị lực do phá hủy không hồi phục các mô nội nhãn.
  > Ocular TB (OTB) represents a form of extrapulmonary TB, which can lead to visual loss from the irreversible destruction of intraocular tissues.
  > Kon OM et al. 2022, PMID 35379660
- `p12e157` Xét nghiệm PCR dịch nội nhãn | phát hiện | Lao mắt. Xét nghiệm PCR nhìn chung đặc hiệu, nhưng độ nhạy trong viêm màng bồ đào do lao dao động: PCR chuẩn 33-67%, PCR thời gian thực 57% (bệnh Eales), PCR đa mồi 78%.
  > In general, the specificity of PCR tests are high, but the sensitivity in TB uveitis is variable: standard PCR 33%–67%, quantitative real-time PCR 57% (Eales’ disease), multiplex PCR 78%
  > Kon OM et al. 2022, PMID 35379660
- `p12e158` Công cụ tính điểm COTS cho viêm màng bồ đào do lao | phát hiện | Lao mắt. Điểm COTS bằng 5 đặc hiệu hơn đánh giá của bác sĩ lâm sàng (88,7% so với 29,6%) nhưng kém nhạy hơn nhiều (26% so với 95,5%).
  > COTS-5 exhibited the highest specificity (88.7%; 95% CI, 81.4%-93.8%) compared with clinician judgment (29.6%; 95% CI, 21.4%-38.8%), and clinician judgment led in sensitivity (95.5%; 95% CI, 92.9%-97.4%) compared with COTS-5 (26%; 95% CI, 21.6%-30.7%).
  > Zhang L et al. 2024, PMID 39480402
- `p12e159` Xét nghiệm giải phóng interferon gamma (IGRA) | bị hạn chế bởi | Nhiễm lao, lao tiềm ẩn. Xét nghiệm lao tố hoặc xét nghiệm giải phóng interferon gamma dương tính có thể chỉ phản ánh lao tiềm ẩn trùng hợp, không phải bệnh mắt do lao.
  > In patients where there is a positive test, the question arises as to whether the eye disease is related to TB (and potentially either direct ocular disease, or a secondary hypersensitivity to TB disease elsewhere) or whether this is merely coincidental LTBI.
  > Kon OM et al. 2022, PMID 35379660
- `p12e160` Điều trị lao hiệu quả | làm giảm | Tái phát. Phần lớn nghiên cứu về lao mắt cho thấy viêm màng bồ đào tái phát nhiều hơn khi không điều trị thuốc lao, dù chưa có thử nghiệm ngẫu nhiên có đối chứng.
  > Most trials of ATT in OTB show a greater relapse rate, and higher rates of systemic treatment in uveitis when ATT is not given, although to the authors’ knowledge there are no randomised controlled trials
  > Kon OM et al. 2022, PMID 35379660
- `p12e161` Điều trị lao hiệu quả | gây ra | Tổn thương gan do thuốc. Thuốc lao có thể gây không dung nạp và biến cố bất lợi, trong đó tỷ lệ độc tính trên gan tăng theo tuổi.
  > medication can cause intolerance and adverse effects with rates of hepatotoxicity increasing with age.
  > Kon OM et al. 2022, PMID 35379660
- `p12e162` Lao vú | dễ nhầm với | Ung thư. Lao vú thường bị nhầm với ung thư, cả trên lâm sàng lẫn trên nhũ ảnh.
  > mammary tuberculosis mainly affects lactating multiparous women and in association with immuno-suppressive disorders, including Human Immunodeficiency Virus (HIV) infection. It is often confused both clinically and mammographically with a cancerous lesion
  > Bouziyane A et al. 2020, PMID 33654509
- `p12e163` Sinh thiết và mô bệnh học | phát hiện | Lao thanh quản. Khảo sát mô bệnh học và vi sinh trên mẫu sinh thiết thanh quản là cơ bản để xác định lao thanh quản và loại trừ u cùng bệnh khác.
  > histopathologic and microbiologic evaluation of biopsied laryngeal lesions is fundamental-both for confirming LTB and for excluding other chronic diseases, such as neoplasms
  > Fan Z et al. 2026, PMID 42185811
- `p12e164` Điều trị lao hiệu quả | được dùng để điều trị | Lao thanh quản. Trong một loạt ca hồi cứu, tổn thương thanh quản cải thiện rõ hoặc khỏi hoàn toàn ở đa số người bệnh sau điều trị thuốc lao.
  > Following anti-tuberculosis treatment, the laryngeal lesions showed significant improvement or complete resolution in the vast majority of patients.
  > Fan Z et al. 2026, PMID 42185811
- `p12e165` Lao thanh quản | liên quan với | Khả năng lây nhiễm của người bệnh. Nhiều trường hợp lao thanh quản có khả năng lây truyền cao.
  > given the high degree of infectiousness associated with many of LTB cases
  > Reis JG et al. 2016, PMID 27077734
- `p12e166` Hút thuốc lá | liên quan với | Lao thanh quản. Hút thuốc liên quan đến tổn thương lao thanh quản lan rộng hơn.
  > Our results suggest that smoking is associated with the development of more extensive LTB lesions.
  > Reis JG et al. 2016, PMID 27077734
- `p12e167` Nuôi cấy vi khuẩn lao | bỏ sót | Lao tai (viêm tai giữa do lao). Kết quả nuôi cấy âm tính giả góp phần làm cho việc chẩn đoán viêm tai giữa do lao gặp nhiều khó khăn.
  > false negative culture results, the diagnosis of TBOM faces major challenges, especially in primary hospitals.
  > Chen C et al. 2026, PMID 42983344
- `p12e168` Sinh thiết và mô bệnh học | phát hiện | Lao vú. Mô bệnh học mẫu sinh thiết vú cho thấy u hạt tế bào dạng biểu mô và tế bào khổng lồ có hoại tử bã đậu ở 73% đến 95% trường hợp.
  > Anatomopathological analysis of a breast biopsy revealed epithelial-giant cellular granuloma with caseous necrosis in 73% to 95% of cases
  > Bouziyane A et al. 2020, PMID 33654509
- `p12e169` Phẫu thuật | được dùng để điều trị | Lao vú. Một số người bệnh lao vú cần can thiệp phẫu thuật hoặc thủ thuật bổ sung bên cạnh thuốc lao.
  > Breast tuberculosis is an extrapulmonary manifestation of tuberculosis involving breast tissue. Some patients require additional surgical or procedural treatment alongside antituberculous therapy (ATT).
  > Ahmed SFM et al. 2026, PMID 43169450
- `p12e170` Lao tuyến thượng thận | gây ra | Suy thượng thận. Trong lao thượng thận, suy thượng thận chỉ xuất hiện khi hơn 90% tuyến đã bị phá hủy.
  > To develop adrenal insufficiency, in adrenal TB, more than 90% of the gland must be destroyed.
  > Gupta S et al. 2022, PMID 35252566
- `p12e171` Chụp cắt lớp vi tính | phát hiện | Lao tuyến thượng thận. Chụp cắt lớp vi tính là phương tiện hình ảnh chính để chẩn đoán lao thượng thận, cho thấy hai tuyến to dạng khối và vôi hóa.
  > CT scan is the main diagnostic imaging tool for adrenal TB. The CT scan features of adrenal tuberculous with Addison's disease are bilateral mass-like enlargement, adrenal calcification
  > Gupta S et al. 2022, PMID 35252566
- `p12e172` Sinh thiết và mô bệnh học | phát hiện | Lao tuyến thượng thận. Sinh thiết hút kim nhỏ qua da dưới hướng dẫn cắt lớp vi tính có thể xác định lao thượng thận ở người bệnh nghi ngờ.
  > CT-guided percutaneous fine-needle aspiration biopsy can be used to confirm the diagnosis of adrenal TB in suspected patients
  > Gupta S et al. 2022, PMID 35252566
- `p12e173` Hạ natri máu | liên quan với | Suy thượng thận. Cần nghĩ đến suy thượng thận khi người bệnh đang hoặc từng mắc lao có hạ natri máu và huyết áp dao động.
  > The possibility of adrenal insufficiency should be considered when hyponatremia and labile blood pressure are observed in patients with active TB, or those having a history of TB.
  > Gupta S et al. 2022, PMID 35252566

### Phase 13

- `p13e001` Isoniazid | bị hạn chế bởi | Dung nạp thuốc và vi khuẩn dai dẳng (persister). Isoniazid diệt nhanh vi khuẩn đang nhân lên, nhưng tình trạng kháng thuốc và tái phát nổi bật cho thấy có các tế bào vi khuẩn dung nạp thuốc.
  > Isoniazid is highly bactericidal against actively replicating cells with >99% killing in the first days of therapy. However, drug resistance and disease relapse are prominent, highlighting the existence of drug-tolerant cells
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p13e003` Đơn trị liệu trên thực tế | gây ra | Kháng thuốc mắc phải. Đơn trị liệu trên thực tế tại vị trí nhiễm, khi chỉ một thuốc trong phối hợp đến được đó, có thể thúc đẩy kháng thuốc mắc phải.
  > de facto monotherapy at the site of infection (owing to all but one agent in the drug combination not effectively reaching the site) may drive acquired resistance.
  > Dartois VA et al. 2025, PMID 40514466
- `p13e004` Bedaquiline | gây ra | Đơn trị liệu trên thực tế. Thời gian bán thải rất dài của bedaquiline so với các thuốc phối hợp tạo ra đơn trị liệu trên thực tế trong nhiều tuần đến nhiều tháng sau khi kết thúc điều trị.
  > the very long terminal half-life of bedaquiline relative to other drugs in combination regimens creates de facto monotherapy for weeks to months following treatment completion.
  > Dartois VA et al. 2025, PMID 40514466
- `p13e006` Rifampicin | làm giảm | Trạng thái tồn lưu không nhân lên (non-replicating persistence). Rifampicin diệt được vi khuẩn nhân lên chậm hoặc không nhân lên, cho thấy hoạt tính tiệt khuẩn có thể là đặc tính riêng của một thuốc.
  > The ability of RIF to kill slow or non-replicating bacilli proved that sterilization could be drug-specific, and not just a combination effect.
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p13e007` Pyrazinamide | liên quan với | Tác dụng diệt khuẩn và tiệt khuẩn. Pyrazinamide ít có hoạt tính diệt khuẩn trong ống nghiệm nhưng giúp rút ngắn điều trị phối hợp, cho thấy hoạt tính tiệt khuẩn có thể độc lập với diệt khuẩn.
  > PZA has little bactericidal activity in vitro, but when added to combination therapy can significantly shorten treatment time. PZA illustrated that sterilizing activity can be independent of bactericidal activity
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p13e008` Tác dụng diệt khuẩn và tiệt khuẩn | giúp phòng ngừa | Tái phát. Hoạt tính tiệt khuẩn loại bỏ vi khuẩn còn sót lại sau giai đoạn diệt khuẩn ban đầu, nhờ đó ngăn ngừa tái phát.
  > Sterilizing activity refers to elimination of residual bacilli that survive initial bactericidal killing, thereby preventing relapse.
  > Waller NJE, Rhee KY 2026, PMID 42045064
- `p13e009` 2HRZE/4HR (phác đồ 6 tháng) | được dùng để điều trị | Lao phổi. Độ dài phác đồ 6 tháng được quyết định bởi thể lao phổi nặng nhất, trong khi thời gian ngắn hơn dường như đủ để chữa khỏi bệnh ít lan rộng.
  > The recommended 6-month regimen to treat tuberculosis (TB) is driven by the duration required to cure the most severe forms of pulmonary TB, while shorter durations appear sufficient to cure less extensive disease
  > Dartois VA et al. 2025, PMID 40514466
- `p13e010` 2HRZE/4HR (phác đồ 6 tháng) | được khuyến cáo cho | Lao nhạy cảm thuốc. Phác đồ chuẩn cho lao nhạy cảm thuốc gồm rifampicin và isoniazid trong 6 tháng, thêm pyrazinamide và ethambutol trong 2 tháng đầu.
  > The standard treatment regimen for drug-susceptible tuberculosis is 6 months of rifampicin and isoniazid, supplemented with pyrazinamide and ethambutol in the first 2 months (2HRZE–4HR)
  > Trajman A et al. 2025, PMID 40057344
- `p13e012` Isoniazid | gây ra | Bệnh thần kinh ngoại biên. Isoniazid có thể gây bệnh thần kinh ngoại biên, và pyridoxine được dùng để giảm nguy cơ này.
  > can be taken with pyridoxine to reduce the risk of isoniazid-induced peripheral neuropathy.
  > Trajman A et al. 2025, PMID 40057344
- `p13e013` Tuân thủ điều trị | liên quan với | Tiêu chí gộp về kết cục không thuận lợi. Ngay cả không tuân thủ ở mức nhỏ cũng liên quan đến kết cục không thuận lợi; bỏ một trong mười liều liên quan đến nguy cơ tăng năm lần.
  > minimal non-adherence and missed doses were associated with significantly increased risk for unfavorable outcome. Missing as few as one in ten doses of a regimen was associated with a fivefold increase in risk.
  > Imperial MZ et al. 2018, PMID 30397355
- `p13e014` Nhiễm HIV | làm tăng nguy cơ | Tiêu chí gộp về kết cục không thuận lợi. Trong dữ liệu gộp từ các thử nghiệm, nhiễm HIV, mức soi đờm 3+ và tuân thủ từ 90% trở xuống là yếu tố nguy cơ đáng kể của kết cục không thuận lợi.
  > baseline smear grade of 3+ relative to <2+, HIV seropositivity and adherence of ≤90% were significant risk factors for unfavorable outcome.
  > Imperial MZ et al. 2018, PMID 30397355
- `p13e015` Nuôi cấy vi khuẩn lao | dự báo | Tiêu chí gộp về kết cục không thuận lợi. Nuôi cấy dương tính ở tháng thứ 2 liên quan có ý nghĩa với kết cục không thuận lợi (tỷ số nguy cơ 2,2).
  > Month 2 culture positivity was significantly associated with unfavorable outcome (HR, 2.2; 95% CI, 1.7–2.9).
  > Imperial MZ et al. 2018, PMID 30397355
- `p13e016` Suy dinh dưỡng, chỉ số khối cơ thể thấp | làm tăng nguy cơ | Tiêu chí gộp về kết cục không thuận lợi. Chỉ số khối cơ thể thấp là yếu tố nguy cơ của kết cục không thuận lợi (tỷ số nguy cơ 1,4 cho mỗi 5 kg/m² giảm).
  > lower body mass index (BMI, representative of malnutrition) was a risk factor for unfavorable outcome (HR, 1.4 per 5 kg m−2 decrease; 95% CI, 1.1–1.7)
  > Imperial MZ et al. 2018, PMID 30397355
- `p13e017` Lao kháng isoniazid | làm tăng nguy cơ | Điều trị thất bại. Lao đơn kháng isoniazid không được phát hiện mà điều trị bằng phác đồ chuẩn 6 tháng có liên quan đến tỷ lệ thất bại và tái phát cao hơn.
  > Treatment of unrecognised isoniazid monoresistance with the standard 6-month regimen is associated with statistically significant higher rates of failure, disease recurrence, and acquired drug resistance, especially multidrug resistance.
  > Trajman A et al. 2025, PMID 40057344
- `p13e018` Lao kháng isoniazid | làm tăng nguy cơ | Lao đa kháng thuốc. Lao đơn kháng isoniazid không được phát hiện mà điều trị bằng phác đồ chuẩn có liên quan đến tăng kháng thuốc mắc phải, nhất là đa kháng thuốc.
  > Treatment of unrecognised isoniazid monoresistance with the standard 6-month regimen is associated with statistically significant higher rates of failure, disease recurrence, and acquired drug resistance, especially multidrug resistance.
  > Trajman A et al. 2025, PMID 40057344
- `p13e019` Rifampicin | tương tác với | Isoniazid. Phối hợp isoniazid với rifampicin độc cho gan hơn từng thuốc đơn lẻ, nên cần thận trọng ở người bệnh có nguy cơ độc tính trên gan.
  > Because isoniazid with rifampin is more hepatotoxic than either alone (100), this combination should be used with caution in patients at risk for hepatotoxicity.
  > Saukkonen JJ et al. 2006, PMID 17021358
- `p13e021` HPMZ (phác đồ 4 tháng) | được đánh giá trong | Study 31/A5349. Phác đồ 4 tháng gồm isoniazid, rifapentine, moxifloxacin và pyrazinamide được đánh giá trong thử nghiệm then chốt Study 31/A5349.
  > In the pivotal Study 31/A5349 trial,21 a 4-month regimen comprising isoniazid, rifapentine, moxifloxacin, and pyrazinamide during the intensive phase
  > Marais BJ et al. 2026, PMID 42526491
- `p13e022` HPMZ (phác đồ 4 tháng) | được khuyến cáo cho | Lao phổi. Tổ chức Y tế Thế giới khuyến cáo có điều kiện 2HPMZ/2HPM là lựa chọn cho người từ 12 tuổi trở lên mắc lao phổi nhạy cảm thuốc.
  > WHO recommends that individuals aged 12 years or older with drug-susceptible pulmonary tuberculosis could receive the 2HPMZ/2HPM regimen (conditional recommendation, moderate certainty of evidence)
  > Marais BJ et al. 2026, PMID 42526491
- `p13e023` Rifapentine | cải thiện | Mức phơi nhiễm thuốc AUC/MIC. Thời gian bán thải dài hơn khiến rifapentine là lựa chọn hấp dẫn để kéo dài thời gian phơi nhiễm với rifamycin khi dùng một lần mỗi ngày.
  > its longer half-life makes the drug an attractive option for increasing the duration of exposure to rifamycins while maintaining the once-daily dosing schedule
  > Dorman SE et al. 2021, PMID 33951360
- `p13e024` Moxifloxacin | cải thiện | Âm hóa nuôi cấy. Thêm moxifloxacin vào các thuốc hàng một làm tăng tốc âm hóa cấy đờm giai đoạn sớm nhưng không đủ để rút ngắn điều trị còn 4 tháng.
  > The addition of moxifloxacin to other first-line antibiotics against tuberculosis, including rifampin, accelerates sputum-culture conversion to negative status early in the course of treatment but is insufficient to shorten therapy to 4 months.
  > Dorman SE et al. 2021, PMID 33951360
- `p13e025` Âm hóa nuôi cấy | chưa dự báo được | Điều trị thành công. Kết quả thử nghiệm cho thấy hạn chế của việc dùng âm hóa cấy đờm làm chỉ dấu thay thế cho khỏi bệnh.
  > This finding highlights the limitations of the use of sputum-culture conversion as a surrogate marker for cure
  > Dorman SE et al. 2021, PMID 33951360
- `p13e026` Rifampicin | tương tác với | Dolutegravir. Có thể tăng gấp đôi liều dolutegravir lên 50 mg hai lần mỗi ngày để khắc phục tác dụng cảm ứng men của rifampicin.
  > The dose of dolutegravir, which is the key antiretroviral drug in the first- and second-line ART regimens recommended by the WHO, can be doubled (50 mg twice daily) to overcome the effect of rifampin induction.
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p13e027` Rifapentine | tương tác với | Điều trị kháng retrovirus. Rifampicin và rifapentine cảm ứng mạnh các gen tham gia chuyển hóa và bơm đẩy nhiều thuốc kháng retrovirus.
  > Rifampin and rifapentine are strong inducers of genes involved in the metabolism and efflux of many antiretroviral drugs.
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p13e028` Hang lao | dự báo | Tái phát. Mức soi đờm ban đầu thấp hoặc không có hang giúp nhận diện nhóm nguy cơ tái phát thấp, ở đó phác đồ 4 tháng có rifampicin có thể hiệu quả.
  > low smear grades at baseline or the absence of cavitation identifies a population at low risk for recurrence in whom 4-month rifampin-containing regimens may be effective.
  > Imperial MZ et al. 2018, PMID 30397355
- `p13e029` 2HRZE/4HR (phác đồ 6 tháng) | bị hạn chế bởi | Tuân thủ điều trị. Phác đồ có rifampicin đang dùng trên toàn thế giới dễ giảm hiệu quả khi người bệnh không tuân thủ hoặc bỏ liều.
  > the current rifampin-based regimen used worldwide has ‘low forgiveness’ for non-adherence or missed doses
  > Imperial MZ et al. 2018, PMID 30397355
- `p13e031` 2HRZ(E)/2HR cho trẻ em (4 tháng) | được khuyến cáo cho | Lao ở trẻ em. Tổ chức Y tế Thế giới khuyến cáo phác đồ 4 tháng cho trẻ em và trẻ vị thành niên mắc lao phổi không nặng, nhạy cảm thuốc.
  > WHO now recommends a 4-month standard regimen for children and adolescents with non-severe, drugsusceptible pulmonary tuberculosis, based on evidence from the SHINE trial.
  > Marais BJ et al. 2026, PMID 42526491
- `p13e032` 2HRZ(E)/2HR cho trẻ em (4 tháng) | được đánh giá trong | SHINE. Bằng chứng cho phác đồ 4 tháng ở trẻ em mắc lao phổi không nặng đến từ thử nghiệm SHINE.
  > WHO now recommends a 4-month standard regimen for children and adolescents with non-severe, drugsusceptible pulmonary tuberculosis, based on evidence from the SHINE trial.
  > Marais BJ et al. 2026, PMID 42526491
- `p13e033` Xpert MTB/RIF Ultra | bị hạn chế bởi | Thể bệnh ít vi khuẩn. Ở trẻ em, kết quả Xpert Ultra có thể không kết luận được do tải lượng vi khuẩn thấp và thường gặp kết quả dạng vết (trace).
  > Xpert Ultra results could be inconclusive because of low bacillary burden and frequent trace-positive findings.
  > Marais BJ et al. 2026, PMID 42526491
- `p13e034` Bedaquiline | được khuyến cáo cho | Lao ở trẻ em. Bedaquiline hiện được chấp thuận cho mọi lứa tuổi, tùy thuộc phê duyệt quốc gia, nhóm cân nặng và dạng bào chế sẵn có.
  > bedaquiline and delamanid are now approved for use in all age groups, subject to national regulatory approval, weight bands, and formulation availability
  > Marais BJ et al. 2026, PMID 42526491
- `p13e035` Thuật toán quyết định điều trị lao ở trẻ em | bị hạn chế bởi | Tiêu chuẩn tham chiếu không hoàn hảo. Thuật toán quyết định điều trị lao trẻ em đánh giá theo chuẩn tham chiếu lâm sàng bị sai lệch do lồng ghép (incorporation bias), vì chẩn đoán dùng chính các biến của mô hình.
  > pediatric TB TDAs that rely on clinical or composite reference standards [, ], incorporation bias is present: most children were diagnosed with TB on the basis of symptoms, history, and chest radiograph findings, the same variables used in our models
  > Brooks MB et al. 2026, PMID 43151757
- `p13e039` BPaLM | được dùng để điều trị | Lao kháng rifampicin. Phác đồ BPaLM toàn thuốc uống trong 24 tuần an toàn và hiệu quả trong điều trị lao phổi kháng rifampicin.
  > The 24-week, all-oral BPaLM regimen is safe and efficacious for the treatment of pulmonary rifampicin-resistant tuberculosis
  > Nyang'wa BT et al. 2024, PMID 37980911
- `p13e040` BPaLM | tốt hơn | Phác đồ dài hạn cá thể hóa. Kết cục không thuận lợi gặp ở 12% người tham gia dùng BPaLM so với 41% ở nhóm điều trị chuẩn.
  > unfavourable outcomes were reported in 16 (12%) of 137 participants for whom outcome was assessable in the BPaLM group and 56 (41%) of 137 participants in the standard care group
  > Nyang'wa BT et al. 2024, PMID 37980911
- `p13e041` BPaLM | tốt hơn | BPaL. Thêm moxifloxacin vào phác đồ BPaL làm giảm nguy cơ kết cục không thuận lợi và ngừng điều trị sớm ở người bệnh lao đa kháng hoặc kháng rifampicin.
  > Adding moxifloxacin to the BPaL regimen in patients with MDR/RR-TB is recommended because it resulted in a lower risk of an unfavorable outcome and of early treatment discontinuation
  > Silva DR et al. 2025, PMID 39813501
- `p13e042` BPaL | được khuyến cáo cho | Lao tiền siêu kháng thuốc. Khi đã xác định kháng fluoroquinolone, nên dùng phác đồ tương tự nhưng không có moxifloxacin, tức là phác đồ BPaL.
  > In cases of documented resistance to fluoroquinolones, the same regimen but without moxifloxacin (the BPaL regimen) should be used.
  > Silva DR et al. 2025, PMID 39813501
- `p13e043` BPaLM | không được khuyến cáo cho | Lao hệ thần kinh trung ương. Việc ưu tiên phác đồ BPaL(M) 6 tháng có ngoại lệ, gồm lao hệ thần kinh trung ương, lao xương khớp và lao lan tỏa (lao kê).
  > as the preferred alternative to conventional all‐oral 9 to 18‐month regimens, with certain exceptions such as TB involvement of the central nervous system, osteoarticular system or disseminated (miliary) disease.
  > Maria N et al. 2026, PMID 42121320
- `p13e045` Pretomanid | ức chế | Acid mycolic. Pretomanid tác động lên mycobacteria đang nhân lên bằng cách ức chế tổng hợp acid mycolic và lên mycobacteria ngủ đông qua giải phóng nitric oxide.
  > Pretomanid is a nitroimidazooxazine with activity against replicating and dormant mycobacteria through inhibition of mycolic acid biosynthesis and nitric oxide release, respectively.
  > Conradie F et al. 2022, PMID 36053506
- `p13e046` Linezolid | làm tăng nguy cơ | Bệnh thần kinh ngoại biên. Linezolid ức chế tổng hợp protein của mycobacteria, nhưng dùng kéo dài có liên quan đến bệnh thần kinh ngoại biên và ức chế tủy xương.
  > Linezolid is a repurposed oxazolidinone that inhibits mycobacterial protein synthesis, but its prolonged use is associated with peripheral neuropathy and myelosuppression.
  > Conradie F et al. 2022, PMID 36053506
- `p13e047` Clofazimine | làm tăng nguy cơ | Kéo dài khoảng QT. Kết quả thử nghiệm củng cố bằng chứng gợi ý clofazimine là nguyên nhân chính gây kéo dài khoảng QTcF trong các phác đồ có bedaquiline.
  > This finding corroborates evidence suggesting that clofazimine is a primary driver of QTcF prolongation in bedaquiline-containing regimens.
  > Nyang'wa BT et al. 2022, PMID 36546625
- `p13e048` BPaL | được đánh giá trong | ZeNix. Thử nghiệm ZeNix đánh giá các liều linezolid khác nhau trong phác đồ bedaquiline-pretomanid-linezolid điều trị lao kháng thuốc mức độ cao.
  > the ZeNix trial, which was designed to investigate the efficacy and safety of different doses of linezolid in the bedaquiline–pretomanid–linezolid regimen for highly drug-resistant tuberculosis.
  > Conradie F et al. 2022, PMID 36053506
- `p13e049` BPaL | được đánh giá trong | Nix-TB. Trong nghiên cứu Nix-TB, 90% người bệnh lao kháng thuốc mức độ cao đạt kết cục thuận lợi sau 26 tuần dùng bedaquiline, pretomanid và linezolid.
  > In the Nix-TB study, 90% of the patients with highly drug-resistant tuberculosis who received bedaquiline, pretomanid, and linezolid for 26 weeks had a favorable outcome.
  > Conradie F et al. 2022, PMID 36053506
- `p13e050` Lao kháng bedaquiline | làm giảm | Âm hóa nuôi cấy. Trong một đoàn hệ hồi cứu tại Nam Phi, thời gian trung vị đến âm hóa nuôi cấy bền vững là 175 ngày ở nhóm kháng bedaquiline so với 32 ngày ở nhóm chứng ghép cặp.
  > The median time to sustained sputum culture conversion (SCC) was 175 days in the bedaquiline-resistance group compared to 32 days in the matched control group
  > Abadie M, Kay A 2026, PMID 41461035
- `p13e051` BDLLfxC | được khuyến cáo cho | Lao ở trẻ em. Tổ chức Y tế Thế giới khuyến cáo phác đồ BDLLfxC 6 tháng cho lao kháng thuốc có hoặc không kháng fluoroquinolone, kể cả trẻ em và phụ nữ mang thai.
  > WHO recommends the 6m BDLLfxC strategy for DR-TB with or without FQR in children, adolescents, pregnant and breastfeeding women
  > Abadie M, Kay A 2026, PMID 41461035
- `p13e052` BDLLfxC | không kém hơn | Phác đồ dài hạn cá thể hóa. Chiến lược BDLLfxC không kém hơn điều trị chuẩn và kết cục không khác nhau theo tình trạng nhiễm HIV hoặc kháng fluoroquinolone.
  > The trial demonstrated that the BDLLfxC strategy was noninferior to SOC and there were no differences in outcome based on HIV or FQR status.
  > Abadie M, Kay A 2026, PMID 41461035
- `p13e053` BDLLfxC | được đánh giá trong | BEAT-Tuberculosis. Thử nghiệm BEAT Tuberculosis đánh giá chiến lược gồm bedaquiline, delamanid, linezolid, levofloxacin và clofazimine, được điều chỉnh theo kết quả nhạy cảm fluoroquinolone.
  > comprising a regimen with bedaquiline, delamanid, linezolid, levofloxacin, and clofazimine; clofazimine is dropped in fluoroquinolonesusceptible tuberculosis and levofloxacin is dropped in pre-XDR tuberculosis. The BEAT Tuberculosis trial testing this strategy
  > Guglielmetti L et al. 2025, PMID 40683298
- `p13e054` BDLLfxC | có chứa | Delamanid. Một khác biệt chính giữa hai phác đồ là BDLLfxC dùng delamanid thay cho pretomanid.
  > A key difference between the two regimens is the replacement of pretomanid with delamanid in the BDLLfxC.
  > Davoli C et al. 2025, PMID 40953688
- `p13e055` BDLLfxC | không được khuyến cáo cho | Lao hệ thần kinh trung ương. BPaLM và BDLLfxC đều không được khuyến cáo cho lao đa kháng ở hệ thần kinh trung ương, xương khớp hoặc thể lan tỏa.
  > Neither BPaLM nor BDLLfxC are recommended in patients with complicated forms of extrapulmonary MDR-TB: central nervous system, osteoarticular, and disseminated disease.
  > Davoli C et al. 2025, PMID 40953688
- `p13e056` Phác đồ 9 tháng thuốc uống toàn bộ | được đánh giá trong | endTB. endTB là thử nghiệm pha 3 ngẫu nhiên, nhãn mở, thiết kế không kém hơn, so sánh năm phác đồ 9 tháng toàn thuốc uống.
  > endTB is an international, open-label, Phase 3 non-inferiority, randomized, controlled clinical trial to compare five 9-month all-oral regimens
  > Guglielmetti L et al. 2025, PMID 39879593
- `p13e057` Phác đồ 9 tháng thuốc uống toàn bộ | được khuyến cáo cho | Lao kháng rifampicin. Các phác đồ 9 tháng BLMZ, BCLLfxZ và BDLLfxZ có thể dùng cho hầu hết người bệnh lao đa kháng hoặc kháng rifampicin còn nhạy fluoroquinolone.
  > 9BLMZ, 9BCLLfxZ, and 9BDLLfxZ could be used in nearly all adults, children, and pregnant women with fluoroquinolone-susceptible MDR/RR-TB
  > Guglielmetti L et al. 2025, PMID 39879593
- `p13e058` Phác đồ BDLC (thử nghiệm endTB-Q) | chưa chứng minh được là không kém hơn | Phác đồ dài hạn cá thể hóa. Trong thử nghiệm endTB-Q, cả hai phân tích đều không chứng minh được phác đồ BDLC không kém hơn các phác đồ chuẩn dài hạn.
  > In both the mITT and per-protocol analysis, BDLC was not noninferior to the SOC WHO approved longer regimens.
  > Abadie M, Kay A 2026, PMID 41461035
- `p13e059` BPaL | được dùng để điều trị | Lao tiền siêu kháng thuốc. BPaL đạt hiệu quả khoảng 90% trong lao kháng thuốc mức độ cao và đã cải thiện kết cục ở người bệnh lao tiền siêu kháng.
  > bedaquiline, pretomanid, and linezolid (BPaL) has approximately 90% effectiveness in highly resistant tuberculosis and has improved the outcomes for people with pre-XDR tuberculosis.
  > Guglielmetti L et al. 2025, PMID 40683298
- `p13e060` Pyrazinamide | làm tăng nguy cơ | Tổn thương gan do thuốc. Độc tính gan của phác đồ BPaMZ cao hơn BPaLM hoặc BPaL, có thể do phối hợp pretomanid với pyrazinamide.
  > Rates of hepatotoxicity were higher than with BPaLM/BPaL regimens potentially due to the combination of pretomanid and pyrazinamide.
  > Abadie M, Kay A 2026, PMID 41461035
- `p13e061` Bedaquiline | làm giảm nguy cơ | Tử vong do lao. Trong dữ liệu cá thể gộp, fluoroquinolone thế hệ sau, linezolid và bedaquiline có liên quan với tỷ lệ điều trị thành công cao hơn và tử vong thấp hơn.
  > The later generation fluoroquinolones linezolid, and bedaquiline were associated with significantly greater treatment success and lower mortality in all patients
  > Collaborative Group for the Meta-Analysis of Individual Patient Data in MDR-TB treatment–2017 et al. 2018, PMID 30215381
- `p13e062` Linezolid | làm giảm nguy cơ | Tử vong do lao. Trong phân tích gộp dữ liệu cá thể người bệnh lao đa kháng, việc dùng linezolid có liên quan có ý nghĩa với giảm tử vong.
  > There was a significant association between reduced mortality and use of linezolid (–0·20, –0·23 to –0·16), levofloxacin
  > Collaborative Group for the Meta-Analysis of Individual Patient Data in MDR-TB treatment–2017 et al. 2018, PMID 30215381
- `p13e063` Clofazimine | liên quan với | Điều trị thành công. Carbapenem và clofazimine có liên quan với tỷ lệ điều trị thành công cao hơn ở lao đa kháng, nhưng không ở lao siêu kháng.
  > The carbapenems and clofazimine were associated with significantly greater treatment success in patients with multidrug resistance, but not extensive drug resistance.
  > Collaborative Group for the Meta-Analysis of Individual Patient Data in MDR-TB treatment–2017 et al. 2018, PMID 30215381
- `p13e064` Meropenem-clavulanat | liên quan với | Điều trị thành công. So với thất bại hoặc tái phát, điều trị thành công có liên quan thuận với việc dùng linezolid, levofloxacin và carbapenem.
  > treatment success was positively associated with the use of linezolid (adjusted risk difference 0·15, 95% CI 0·11 to 0·18), levofloxacin (0·15, 0·13 to 0·18), carbapenems (0·14, 0·06 to 0·21)
  > Collaborative Group for the Meta-Analysis of Individual Patient Data in MDR-TB treatment–2017 et al. 2018, PMID 30215381
- `p13e065` Amikacin | liên quan với | Điều trị thành công. Amikacin mang lại lợi ích khiêm tốn, trong khi việc dùng kanamycin hoặc capreomycin có liên quan với kết cục xấu hơn.
  > amikacin—a commonly used second-line injectable drug—had modest benefits, whereas use of kanamycin or capreomycin were associated with worse outcomes.
  > Collaborative Group for the Meta-Analysis of Individual Patient Data in MDR-TB treatment–2017 et al. 2018, PMID 30215381
- `p13e066` Ethionamide | không cho thấy tác động lên | Điều trị thành công. Trong dữ liệu quan sát gộp, pyrazinamide, ethionamide và para-aminosalicylic acid không liên quan với lợi ích nào.
  > Several other traditionally used drugs, including pyrazinamide, ethionamide, and para-aminosalicylic acid, were associated with no benefit.
  > Collaborative Group for the Meta-Analysis of Individual Patient Data in MDR-TB treatment–2017 et al. 2018, PMID 30215381
- `p13e067` Phác đồ dài hạn cá thể hóa | sử dụng | Kháng sinh đồ kiểu hình. Nên dùng phác đồ cá thể hóa theo kinh nghiệm trong khi chờ kết quả xét nghiệm nhạy cảm thuốc và có thể điều chỉnh khi đã có kết quả.
  > An empiric individualized regimen should be administered while awaiting the DST results. Empiric treatment regimens can be adjusted once the DST results are available.
  > Nkomo T et al. 2025, PMID 40530383
- `p13e068` Linezolid | làm tăng nguy cơ | Viêm thần kinh thị giác. Bệnh thần kinh thị giác chỉ được ghi nhận ở hai người bệnh, cả hai đều dùng liều linezolid cao nhất là 1200 mg mỗi ngày.
  > Optic neuropathy was reported in only two patients, both of whom were in group 4, in which the highest daily dose of linezolid (1200 mg) was used
  > Kwak N et al. 2025, PMID 40675768
- `p13e069` Ethambutol | gây ra | Viêm thần kinh thị giác. Ethambutol có thể gây tổn thương thần kinh thị giác, đáng lo ngại khi phối hợp với linezolid là thuốc có độc tính tương tự.
  > Emb may cause optic nerve damage and may be of concern if included in a regimen with LZD which has similar toxicity
  > Nkomo T et al. 2025, PMID 40530383
- `p13e070` Lao kháng bedaquiline | hạn chế | BPaLM. Tình trạng kháng bedaquiline gia tăng làm suy giảm hiệu quả của các phác đồ ngắn toàn thuốc uống điều trị lao kháng thuốc.
  > The availability of multiple short, all-oral regimens offers unprecedented therapeutic opportunities for drug-resistant tuberculosis. At the same time, the rise in bedaquiline resistance hampers the efficacy of these regimens
  > Sepulcri C et al. 2025, PMID 41410344
- `p13e071` Nuôi cấy vi khuẩn lao | chưa dự báo được | Tái phát. Soi đờm và nuôi cấy ở tháng thứ 2 có độ nhạy gộp thấp trong dự đoán tái phát, lần lượt là 24% và 40%.
  > The pooled sensitivities for both the 2 month smear (24%, 95% CI 12–42, 6 studies) and culture (40%, 95% CI 25–56, 4 studies) to predict relapse were low.
  > Horne DJ et al. 2010, PMID 20510279
- `p13e072` Soi đờm trực tiếp | dự báo | Điều trị thất bại. Trong dự đoán thất bại điều trị, soi đờm ở tháng thứ 2 có độ nhạy thấp (57%) và độ đặc hiệu khiêm tốn (81%).
  > For failure, the 2 month smear (7 studies) had low sensitivity (57%, 95% CI 41–73) and higher, though modest, specificity (81%, 95% CI 72–87).
  > Horne DJ et al. 2010, PMID 20510279
- `p13e073` Âm hóa nuôi cấy | dự báo | Tái phát. Âm hóa nuôi cấy sau hai tháng có liên quan nghịch với tái phát, nhưng giá trị dự báo dương thấp hạn chế việc dùng để quyết định điều trị từng người bệnh.
  > identified an inverse relationship between two-month sputum culture conversion and relapse, although the utility of two-month culture conversion as a guide to treatment of individual patients was limited by poor positive predictive value.
  > Horne DJ et al. 2010, PMID 20510279
- `p13e074` Tăng cân trong quá trình điều trị | dự báo | Điều trị thành công. Trong một đoàn hệ tại Brazil, mỗi 1 kg tăng cân có liên quan với giảm 12% nguy cơ điều trị không thành công.
  > Weight change was independently associated with outcome, with risk of unsuccessful outcome decreasing by 12% (95% CI, .81%-.95%) per 1-kg increase.
  > Peetluk LS et al. 2020, PMID 31724035
- `p13e075` Tăng cân trong quá trình điều trị | liên quan với | Điều trị thất bại. Tại Peru, tăng cân kém có liên quan với điều trị không thành công khi đo lúc kết thúc điều trị, nhưng không ở tháng thứ 1 hoặc sau giai đoạn tấn công.
  > Unsuccessful outcome was associated with BWG < or = 5% at the end of treatment (RR 2.05, 95%CI 1.10-3.80), but not at the completion of month 1 (RR 0.99, 95%CI 0.52-1.88) or at completion of the initial phase
  > Krapp F et al. 2008, PMID 18812045
- `p13e077` Theo dõi nồng độ thuốc trong máu | cải thiện | Âm hóa nuôi cấy. Theo dõi nồng độ thuốc điều trị có liên quan với âm hóa nuôi cấy nhanh hơn, trung bình 34 so với 49 ngày.
  > Overall, compared with the non-TDM group, TDM was associated with faster culture conversion (mean 34 versus 49 days)
  > Noeriman AR et al. 2026, PMID 41566098
- `p13e078` Theo dõi nồng độ thuốc trong máu | được khuyến cáo cho | Đái tháo đường. Nên theo dõi nồng độ thuốc ở người có nguy cơ thay đổi phơi nhiễm thuốc, như người đáp ứng kém, suy dinh dưỡng, nhiễm HIV hoặc đái tháo đường.
  > TDM should be targeted to individuals at risk of altered drug exposure that may result in poor outcomes or increased adverse events [12]. For instance, people with TB who exhibit poor treatment response despite good adherence, as well as those with comorbidities such as malnutrition, human immunodeficiency virus (HIV) infection, or diabetes mellitus
  > Noeriman AR et al. 2026, PMID 41566098
- `p13e079` Chỉ dấu tải lượng vi khuẩn (MBLA, tỷ số RS) | đo lường | Mycobacterium tuberculosis (vi khuẩn lao). Xét nghiệm tải lượng vi khuẩn phân tử (TB-MBLA) có thể định lượng nhanh M. tuberculosis còn sống trên nhiều loại bệnh phẩm.
  > TB-MBLA can be applied a wide range of specimens to make a quantitative assessment of the number live M. tuberculosis organisms rapidly.
  > Gillespie SH, Sabiiti W 2025, PMID 39705386
- `p13e082` Isoniazid | gây ra | Tổn thương gan do thuốc. Isoniazid, cùng với rifampicin và pyrazinamide, có nguy cơ đáng kể gây tổn thương gan do thuốc.
  > the hepatotoxic potential of first-line anti-TB drugs (ATDs) - particularly isoniazid, rifampicin, and pyrazinamide—poses a considerable risk
  > Kumar R et al. 2025, PMID 40501479
- `p13e083` Pyrazinamide | gây ra | Tổn thương gan do thuốc. Pyrazinamide được chuyển hóa thành acid pyrazinoic và 5-hydroxy pyrazinoic, là những chất gây độc gan.
  > Pyrazinamide is metabolized to 5-hydroxy pyrazinoic acid and pyrazinoic acid, which are responsible for the hepatotoxicity.
  > Kumar R et al. 2025, PMID 40501479
- `p13e084` NAT2 (enzyme N-acetyltransferase 2 của người) | làm tăng nguy cơ | Tổn thương gan do thuốc. Kiểu hình chuyển hóa chậm của NAT2 liên quan đến nồng độ phơi nhiễm isoniazid cao hơn và nguy cơ tổn thương gan do thuốc lao cao hơn.
  > The poor-metabolizer phenotype is associated with increased isoniazid exposure and a higher risk of anti-tuberculosis drug-induced liver injury
  > Miyahara R et al. 2026, PMID 43069663
- `p13e086` BPaL | gây ra | Tổn thương gan do thuốc. Báo cáo cảnh giác dược trong bốn năm ghi nhận 2079 báo cáo tổn thương gan do thuốc trong số 32965 báo cáo biến cố bất lợi liên quan phác đồ BPaL.
  > Data from a four‐year pharmacovigilance report found 32 965 AE reports related to the BPaL regimen, and 2079 reports related to drug‐induced liver injury (DILI)
  > Maria N et al. 2026, PMID 42121320
- `p13e087` Theo dõi và xử trí chủ động an toàn thuốc lao (aDSM) | được khuyến cáo cho | Ức chế tủy xương. Theo dõi chủ động an toàn thuốc được khuyến cáo cho các biến cố bất lợi nghiêm trọng và biến cố cần quan tâm đặc biệt, gồm ức chế tủy xương và bệnh thần kinh.
  > recommended aDSM for all SAEs and AESIs, including visual (optic neuritis) and hearing impairment/loss, peripheral neuropathy, psychiatric disorder, myelosuppression
  > Maria N et al. 2026, PMID 42121320
- `p13e090` Đái tháo đường | ảnh hưởng đến | Ethambutol. Đái tháo đường, độ thanh thải creatinine cao và cân nặng lớn liên quan đến tăng độ thanh thải ethambutol.
  > a one-compartment model with first-order elimination best described ethambutol pharmacokinetics, with diabetes, higher creatinine clearance, and higher weight linked to increased clearance.
  > Alkhafaji S et al. 2026, PMID 42813385
- `p13e091` Mức phơi nhiễm thuốc AUC/MIC | dự báo | Điều trị thành công. Với rifampicin, tỷ số AUC/MIC từ 271 trở lên liên quan đến âm hóa nuôi cấy tốt hơn và ít thất bại điều trị hơn.
  > For rifampicin, an AUC0−24/MIC ratio of at least 271 is associated with improved culture conversion and reduced treatment failure.
  > Fu A et al. 2026, PMID 43190138
- `p13e093` Theo dõi nồng độ thuốc trong máu | cải thiện | Điều trị thành công. Ở người bệnh lao ruột, nhóm được theo dõi nồng độ thuốc có kết cục thuận lợi nhiều hơn nhóm chứng lịch sử (95,1% so với 82,5%), so sánh không ngẫu nhiên.
  > Patients managed with this monitoring were more likely to have a favorable treatment outcome (95.1% vs 82.5%), recovered from symptoms faster, and had fewer side effects
  > Fu A et al. 2026, PMID 43190138
- `p13e094` Bệnh thận mạn | làm tăng nguy cơ | Ức chế tủy xương. Suy thận có liên quan đến nồng độ đáy linezolid cao hơn và nguy cơ giảm tiểu cầu cao hơn.
  > renal impairment, which has been associated with increased linezolid trough concentrations and a higher risk of thrombocytopenia
  > Noeriman AR et al. 2026, PMID 41566098
- `p13e096` Ethambutol | giúp phòng ngừa | Kháng thuốc mắc phải. Với liều 15-20 mg/kg mỗi ngày, ethambutol bảo vệ chống lại sự xuất hiện hoặc lan rộng kháng các thuốc phối hợp.
  > At 15–20 mg/kg daily, ethambutol protects against the emergence or expansion of resistance to companion drugs
  > Alkhafaji S et al. 2026, PMID 42813385
- `p13e100` Lao ngoài phổi, lao lan tỏa | làm tăng nguy cơ | Hội chứng viêm phục hồi miễn dịch do lao, thể nghịch lý. Lao lan tỏa và lao ngoài phổi là yếu tố nguy cơ của hội chứng viêm phục hồi miễn dịch nghịch thường liên quan đến lao.
  > Risk factors for the disease are shown in table 1 and include more advanced HIV disease with lower CD4 cell count, disseminated and extrapulmonary tuberculosis
  > Meintjes G et al. 2008, PMID 18652998
- `p13e104` Nhiễm HIV | làm giảm nguy cơ | Điều trị thành công. Người nhiễm HIV có tỷ lệ kết cục điều trị lao không thuận lợi cao hơn người không nhiễm HIV.
  > Among people with HIV, unfavourable tuberculosis treatment outcome rates are higher than for people without HIV.
  > Mave V et al. 2025, PMID 40147460
- `p13e106` Corticosteroid | được dùng để điều trị | Hội chứng viêm phục hồi miễn dịch do lao, thể nghịch lý. Ở người bệnh có hội chứng viêm phục hồi miễn dịch nghịch thường liên quan đến lao, prednisone rút ngắn thời gian nằm viện và giảm nhu cầu làm thủ thuật điều trị.
  > Prednisone treatment in patients with paradoxical tuberculosis-associated IRIS has been shown to reduce the duration of hospitalization and the need for therapeutic procedures.
  > Meintjes G, Maartens G 2024, PMID 39047241
- `p13e107` Pyrazinamide | thấm tốt vào | Dịch não tủy. Pyrazinamide thấm tốt vào hệ thần kinh trung ương.
  > pyrazinamide penetrate the CNS well, whereas rifampicin does not, and at the standard dose of 10 mg/kg frequently fails to exceed the minimal inhibitory concentration
  > Gray RM et al. 2026, PMID 42246499
- `p13e109` Ethambutol | thấm kém vào | Dịch não tủy. Ethambutol thấm vào dịch não tủy kém nhất trong bốn thuốc chuẩn.
  > Ethambutol has the poorest CSF penetration of the four standard drugs
  > Gray RM et al. 2026, PMID 42246499
- `p13e115` Phản ứng nghịch lý | liên quan với | U lao trong não. U lao là phản ứng nghịch thường được mô tả rõ nhất trong điều trị lao màng não.
  > Tuberculomas are the best described paradoxical reactions to TBM treatment, and most are treated with high-dose adjunctive corticosteroids
  > Wilkinson RJ et al. 2017, PMID 28884751
- `p13e116` Lao màng não | liên quan với | Nhồi máu não trong lao màng não. Nhồi máu não thường gặp trong lao màng não.
  > damage to the brain resulting from a combination of direct effects from the causative pathogen M. tuberculosis and from the host inflammatory response. Cerebral infarction is frequent.
  > Gray RM et al. 2026, PMID 42246499
- `p13e117` Xét nghiệm dịch não tủy | dự báo | Phản ứng nghịch lý. Ở lao hệ thần kinh trung ương, dịch não tủy có M. tuberculosis, bệnh nặng và bạch cầu trung tính trong dịch não tủy cao là yếu tố nguy cơ của phản ứng nghịch thường.
  > Risk factors for PR included Mycobacterium tuberculosis positive cerebrospinal fluid (CSF), severe disease, and higher CSF neutrophils.
  > Carter EC et al. 2026, PMID 42242389
- `p13e119` Levofloxacin | được đánh giá trong | V-QUIN. Thử nghiệm VQUIN so sánh levofloxacin hằng ngày trong 6 tháng với giả dược ở 2041 người tiếp xúc hộ gia đình với lao kháng rifampicin hoặc đa kháng thuốc tại Việt Nam.
  > The VQUIN trial enrolled 2041 household contacts exposed to RR/MDR-TB in Vietnam and compared 6 months of daily levofloxacin versus placebo
  > Chihota V et al. 2025, PMID 39733063
- `p13e121` 3HP | không kém hơn | Dự phòng bằng isoniazid (6H/9H). Phác đồ rifapentine và isoniazid 3 tháng có hiệu quả phòng lao tương đương isoniazid đơn trị 9 tháng và có tỷ lệ hoàn thành điều trị cao hơn.
  > The use of rifapentine plus isoniazid for 3 months was as effective as 9 months of isoniazid alone in preventing tuberculosis and had a higher treatment-completion rate.
  > Sterling TR et al. 2011, PMID 22150035
- `p13e122` 1HP | không kém hơn | Dự phòng bằng isoniazid (6H/9H). Phác đồ rifapentine và isoniazid hằng ngày trong 1 tháng không kém hơn isoniazid 9 tháng trong phòng lao ở người lớn và trẻ vị thành niên nhiễm HIV.
  > we found that 1 month of daily rifapentine plus isoniazid was noninferior to daily isoniazid for 9 months for the prevention of tuberculosis in HIV-infected adults and adolescents.
  > Swindells S et al. 2019, PMID 30865794
- `p13e123` 4R | không kém hơn | Dự phòng bằng isoniazid (6H/9H). Phác đồ rifampicin 4 tháng không kém hơn isoniazid 9 tháng trong phòng lao bệnh, với tỷ lệ hoàn thành điều trị cao hơn và an toàn hơn.
  > The 4-month regimen of rifampin was not inferior to the 9-month regimen of isoniazid for the prevention of active tuberculosis and was associated with a higher rate of treatment completion and better safety.
  > Menzies D et al. 2018, PMID 30067931
- `p13e124` Rifampicin | tốt hơn | Isoniazid. Nhóm rifamycin (gồm rifampicin) có hoạt tính mạnh hơn isoniazid trên M. tuberculosis ở trạng thái không nhân lên vì tác dụng không phụ thuộc vào phân chia tế bào.
  > Each regimen includes a rifamycin (more active than isoniazid against M. tuberculosis in a non-replicating state because it acts independently of cell division).
  > Chihota V et al. 2025, PMID 39733063
- `p13e125` Dự phòng bằng isoniazid (6H/9H) | làm tăng nguy cơ | Tổn thương gan do thuốc. Các liệu trình isoniazid dự phòng kéo dài đi kèm độc tính trên gan nhiều hơn so với các phác đồ ngắn ngày có rifamycin.
  > Longer courses of IPT are associated with more hepatotoxicity than short-course, rifamycin-based regimens.
  > Chihota V et al. 2025, PMID 39733063
- `p13e127` Dự phòng bằng isoniazid (6H/9H) | bị hạn chế bởi | Lây truyền qua không khí. Tại Botswana, hiệu quả bảo vệ của isoniazid giảm dần sau khi ngừng thuốc kể cả với liệu trình 36 tháng, củng cố vai trò của tái nhiễm M. tuberculosis.
  > A trial in Botswana found greater protection with 36 months versus 6 months of isoniazid, although the effect again waned after completion, further supporting the role of M tuberculosis reinfection in driving the observed waning.
  > Linde LR et al. 2026, PMID 42759526
- `p13e128` Isoniazid | tương tác với | Efavirenz. Isoniazid ức chế cytochrome và có thể làm tăng nồng độ phơi nhiễm efavirenz, tuy nhiên dùng phối hợp nhìn chung an toàn.
  > Isoniazid inhibits cytochromes and can increase efavirenz exposure, but co-administration is generally safe.
  > Chihota V et al. 2025, PMID 39733063
- `p13e130` Điều trị dự phòng lao | được khuyến cáo cho | Thai kỳ và sau sinh. Ở nơi có gánh nặng lao cao, Tổ chức Y tế Thế giới khuyến cáo điều trị dự phòng lao không trì hoãn cho phụ nữ mang thai nhiễm HIV, bất kể có tiếp xúc gần đây hay không.
  > In high-burden settings, the WHO recommends TPT be given to pregnant people living with HIV and not be delayed regardless of recent contact
  > Chihota V et al. 2025, PMID 39733063
- `p13e132` Đái tháo đường | làm tăng nguy cơ | Tử vong do lao. Đái tháo đường đi kèm tăng nguy cơ thất bại điều trị và tử vong trong thời gian điều trị lao.
  > Diabetes is associated with an increased risk of failure and death during tuberculosis treatment.
  > Baker MA et al. 2011, PMID 21722362
- `p13e133` Đái tháo đường | làm tăng nguy cơ | Tái phát. Đái tháo đường đi kèm tăng nguy cơ tái phát lao (nguy cơ tương đối 3,89).
  > Diabetes is also associated with an increased risk of relapse (RR, 3.89; 95% CI, 2.43 to 6.23).
  > Baker MA et al. 2011, PMID 21722362
- `p13e135` Đái tháo đường | ảnh hưởng đến | TNF (yếu tố hoại tử khối u). Đại thực bào của người mắc đái tháo đường tiết ít yếu tố hoại tử u hơn khi đáp ứng với M. tuberculosis.
  > macrophages from people with diabetes secrete less tumour necrosis factor in response to M tuberculosis.
  > Brake J et al. 2026, PMID 42777746
- `p13e136` Kiểm soát đường huyết kém | làm tăng nguy cơ | Điều trị thất bại. Trong các nghiên cứu có đo đường huyết, HbA1c cao không kiểm soát đi kèm nguy cơ thất bại điều trị lao cao khoảng gấp 3 lần.
  > showing a three times higher risk of TB treatment failure due to uncontrolled high HbA1c (RR = 3.07, 95% CI 2.08–4.53, p < 0.0001
  > Zahid M et al. 2025, PMID 40551384
- `p13e137` Kiểm soát đường huyết kém | liên quan với | Âm hóa nuôi cấy. Đường huyết cao không kiểm soát đi kèm nguy cơ còn dương tính trong đờm sau 3 tháng cao gấp 2,97 lần.
  > and a 2.97 times higher risk of sputum positivity at 3 months (RR = 2.97, 95% CI 1.10–8.07, p = 0.03).
  > Zahid M et al. 2025, PMID 40551384
- `p13e138` Rifampicin | được khuyến cáo cho | Bệnh gan mạn. Nên dùng và duy trì isoniazid, đặc biệt là rifampicin, nếu có thể, ngay cả khi người bệnh đã có bệnh gan từ trước.
  > The crucial efficacy of isoniazid, and particularly rifampin, warrants their use and retention, if at all possible, even in the face of preexisting liver disease
  > Saukkonen JJ et al. 2006, PMID 17021358
- `p13e139` 3HR | làm tăng nguy cơ | Tổn thương gan do thuốc. Phối hợp isoniazid và rifampicin độc với gan hơn từng thuốc đơn lẻ, nên dùng thận trọng ở người có nguy cơ độc tính trên gan.
  > Because isoniazid with rifampin is more hepatotoxic than either alone (100), this combination should be used with caution in patients at risk for hepatotoxicity.
  > Saukkonen JJ et al. 2006, PMID 17021358
- `p13e140` Bệnh thận mạn | làm tăng nguy cơ | Bệnh lao. Ở người mắc bệnh thận mạn, tình trạng urê máu cao và ức chế miễn dịch do điều trị làm tăng nguy cơ lao tái hoạt động.
  > among patients with chronic kidney disease (CKD), where uremia and iatrogenic immunosuppression heighten reactivation risk.
  > Chancharoenthana W et al. 2026, PMID 42007724
- `p13e141` Xét nghiệm giải phóng interferon gamma (IGRA) | được khuyến cáo cho | Bệnh thận mạn. Ở bệnh thận mạn giai đoạn nặng, xét nghiệm giải phóng interferon gamma được ưu tiên vì xét nghiệm tuberculin trên da có hiệu năng kém.
  > In advanced CKD, the tuberculin skin test performs poorly, whereas interferon-γ release assays (IGRAs) are preferred.
  > Chancharoenthana W et al. 2026, PMID 42007724
- `p13e142` Phát hiện ca bệnh chủ động | được khuyến cáo cho | Đái tháo đường. Chương trình chống lao nên cân nhắc ưu tiên người mắc đái tháo đường trong phát hiện chủ động và điều trị lao tiềm ẩn.
  > TB controls programs should consider targeting patients with diabetes for interventions such as active case finding and the treatment of latent TB
  > Jeon CY, Murray MB 2008, PMID 18630984
- `p13e143` Lao phổi | có thể tiến triển thành | Bệnh phổi sau lao. Ước tính khoảng một nửa số người sống sót sau lao phổi vẫn còn tổn thương cấu trúc, suy giảm chức năng phổi hoặc triệu chứng hô hấp sau khi khỏi bệnh.
  > It is thought that approximately half of pulmonary tuberculosis (PTB) survivors experience ongoing structural pathology, lung function impairment, or respiratory symptoms after the resolution of active disease.
  > Meghji J et al. 2025, PMID 40127662
- `p13e144` Tiền sử mắc lao | làm tăng nguy cơ | Tử vong do mọi nguyên nhân. Người đã điều trị lao có tỷ lệ tử vong sau điều trị cao hơn đáng kể so với dân số chung hoặc nhóm chứng ghép cặp.
  > People treated for tuberculosis have significantly increased mortality following treatment compared with the general population or matched controls.
  > Romanowski K et al. 2019, PMID 31324519
- `p13e145` Lao đa kháng thuốc | làm tăng nguy cơ | Bệnh phổi sau lao. Người đã điều trị lao đa kháng thuốc dễ có hô hấp ký bất thường và tổn thương nặng hơn so với người đã điều trị lao nhạy cảm thuốc.
  > Those treated for multi-drug resistant (MDR) disease are more likely to have impaired spirometry and more severe disease than those treated for drug sensitive (DS) disease.
  > Meghji J et al. 2025, PMID 40127662
- `p13e146` Chậm trễ chẩn đoán | làm tăng nguy cơ | Bệnh phổi sau lao. Gánh nặng lớn của bệnh phổi sau lao, nhất là ở vùng có tỷ lệ mắc cao, xuất phát từ chẩn đoán muộn và điều trị chưa tối ưu.
  > Global prevalence data highlight a heavy burden of PTLD, especially in high-incidence regions, driven by late diagnosis and suboptimal treatment.
  > Fumagalli G et al. 2026, PMID 40996670
- `p13e147` Đo hô hấp ký | phát hiện | Bệnh phổi sau lao. Đo hô hấp ký và chẩn đoán hình ảnh phát hiện bất thường kéo dài ở nhiều người sống sót sau lao và rất quan trọng để chẩn đoán kịp thời.
  > Functional and radiological evaluation remains critical for timely diagnosis, with spirometry and imaging revealing lasting abnormalities in a large proportion of TB survivors.
  > Fumagalli G et al. 2026, PMID 40996670
- `p13e148` Xpert MTB/RIF | bị hạn chế bởi | Tiền sử mắc lao. Ở người từng mắc lao, kết quả dương tính của xét nghiệm dựa trên ADN không đặc hiệu cho lao đang hoạt động và cần được diễn giải thận trọng.
  > positive results on DNA-based tests among individuals with previous tuberculosis disease are not specific for ongoing active tuberculosis disease and should be interpreted with caution.
  > Bisson GP et al. 2026, PMID 41232546
- `p13e149` Hang lao | làm tăng nguy cơ | Bệnh nấm Aspergillus phổi mạn tính. Bệnh nấm Aspergillus phổi mạn tính thường gặp khi còn hang ở phổi sau lao.
  > Fungal infections, particularly chronic pulmonary aspergillosis (CPA), are also common when post-TB lung cavities are present
  > Fumagalli G et al. 2026, PMID 40996670
- `p13e150` Bệnh nấm Aspergillus phổi mạn tính | dễ nhầm với | Bệnh lao. Ở phổi còn di chứng, việc phân biệt bệnh nấm Aspergillus phổi mạn tính với lao đang hoạt động rất quan trọng, cần phối hợp nhiều bằng chứng, gồm cắt lớp vi tính ngực.
  > Given the residual lung damage left by TB, distinguishing CPA from active TB is crucial and requires a combination of radiological features on chest CT scan
  > Fumagalli G et al. 2026, PMID 40996670
- `p13e151` Phục hồi chức năng hô hấp | được khuyến cáo cho | Bệnh phổi sau lao. Phục hồi chức năng hô hấp có vai trò quan trọng, nhất là khi còn triệu chứng, tắc nghẽn đường thở hoặc kém dung nạp gắng sức.
  > Pulmonary rehabilitation (PR) plays a crucial role, particularly in case of persistent symptoms, airflow obstruction, or exercise intolerance.
  > Fumagalli G et al. 2026, PMID 40996670
- `p13e153` Lao ở trẻ em | làm tăng nguy cơ | Bệnh phổi sau lao. Theo dữ liệu đoàn hệ trẻ được theo dõi từ khi sinh tại Nam Phi, trẻ nhỏ đã điều trị lao bị khò khè và suy giảm chức năng phổi lúc 5 tuổi nhiều hơn trẻ chưa từng mắc lao.
  > young children treated for TB disease have a higher prevalence of wheezing and lung function deficits by age 5-years compared to TB-naïve children
  > Meghji J et al. 2025, PMID 40127662
- `p13e154` Điều trị có kiểm soát trực tiếp | cải thiện | Điều trị thành công. Điều trị có giám sát trực tiếp đi kèm kết quả điều trị tốt hơn so với tự uống thuốc, nhất là ở người bệnh lao nhiễm HIV.
  > DOT was associated with better treatment outcomes compared to SAT, especially for TB patients living with HIV.
  > Alipanah N et al. 2018, PMID 29969463
- `p13e155` An sinh xã hội | cải thiện | Điều trị thành công. Kết quả điều trị lao cải thiện nhờ các can thiệp hỗ trợ tuân thủ như giáo dục, tư vấn, hỗ trợ vật chất, hỗ trợ tâm lý, nhắc uống thuốc và truy tìm người bỏ liều.
  > TB treatment outcomes improve with the use of adherence interventions such as patient education and counseling, material support, psychological support interventions, reminders and tracers
  > Alipanah N et al. 2018, PMID 29969463
- `p13e156` Chăm sóc lấy người bệnh làm trung tâm | cải thiện | Điều trị thành công. Tiếp cận lấy người bệnh làm trung tâm, với gói hỗ trợ tuân thủ phù hợp nhu cầu và giá trị của người bệnh, giúp cải thiện kết quả điều trị lao.
  > a patient-centered approach to TB treatment using a package of adherence interventions tailored to patients’ needs and values leads to improved TB treatment outcomes.
  > Alipanah N et al. 2018, PMID 29969463
- `p13e157` Nhân viên y tế và hỗ trợ tại cộng đồng | làm giảm | Bỏ trị. So với giám sát tại cơ sở y tế, giám sát tại cộng đồng có tỷ lệ khỏi và hoàn thành điều trị tương tự nhưng làm giảm bỏ trị.
  > Community-based DOT showed similar cure and completion rates but was effective at reducing loss to follow-up (71% reduction).
  > Ramos JP et al. 2026, PMID 42538630
- `p13e158` Công nghệ số hỗ trợ tuân thủ điều trị | không cho thấy tác động lên | Điều trị thành công. Trong một phân tích gộp, điều trị hỗ trợ qua video và công nghệ số hỗ trợ tuân thủ không cho thấy khác biệt về kết quả điều trị.
  > Video-supported treatment and digital adherence technologies demonstrated neutral effects across treatment outcomes.
  > Ramos JP et al. 2026, PMID 42538630
- `p13e159` Điều trị có giám sát qua video | cải thiện | Tuân thủ điều trị. Một nghiên cứu đoàn hệ tại Nam Australia ghi nhận 87,9% số lần uống thuốc được giám sát qua video, so với 68,9% khi giám sát trực tiếp.
  > one, a study in South Australia, reported 87·9% of treatment events observed for VOT and 68·9% for DOT
  > Story A et al. 2019, PMID 30799062
- `p13e160` Kỳ thị | ức chế | Tuân thủ điều trị. Qua các nghiên cứu, sự kỳ thị là một rào cản lớn đối với tuân thủ điều trị lao.
  > Across studies, stigma, fear of transmission, socioeconomic disadvantage, treatment duration, and medication side effects emerged as major barriers to adherence.
  > Bin Qamar RA et al. 2026, PMID 42201235
- `p13e161` Nghèo đói và nơi ở đông đúc | ức chế | Tuân thủ điều trị. Hoàn cảnh kinh tế xã hội khó khăn là một rào cản lớn đối với tuân thủ điều trị.
  > stigma, fear of transmission, socioeconomic disadvantage, treatment duration, and medication side effects emerged as major barriers to adherence.
  > Bin Qamar RA et al. 2026, PMID 42201235
- `p13e162` Trầm cảm và sức khỏe tâm thần | ức chế | Tuân thủ điều trị. Căng thẳng tâm lý xã hội thường gặp ở người bệnh lao và có thể ảnh hưởng xấu đến sự gắn kết với điều trị.
  > Overall, the evidence suggests that psychosocial distress is common among people with TB and may compromise treatment engagement.
  > Bin Qamar RA et al. 2026, PMID 42201235
- `p13e163` Can thiệp tâm lý xã hội | cải thiện | Tuân thủ điều trị. Các can thiệp tâm lý xã hội đi kèm kết quả tâm lý tốt hơn và, trong một số nghiên cứu, các chỉ số tuân thủ tốt hơn.
  > were associated with improved psychological outcomes and, in several studies, better adherence-related indicators.
  > Bin Qamar RA et al. 2026, PMID 42201235

### Phase 14

- `p14e001` Phối hợp y tế công - tư | cải thiện | Số ca bệnh được báo cáo. Tại Ấn Độ, tăng cường phối hợp y tế công - tư và nền tảng số Ni-kshay đã cải thiện báo cáo ca bệnh theo thời gian thực và tích hợp thông báo ca bệnh từ khu vực tư nhân.
  > Strengthened public–private mix engagement and implementation of the Ni-kshay digital casebased notification platform have improved real-time case reporting and integration of private-sector notifications
  > Zenner D et al. 2026, PMID 42526488
- `p14e005` Môi trường trại giam | liên quan với | Người bệnh lao chưa được phát hiện. Thiếu hụt độ bao phủ chẩn đoán ảnh hưởng nhiều hơn đến các nhóm yếu thế, trong đó có người đang bị giam giữ.
  > Diagnostic coverage deficits disproportionately affect marginalised populations, including those living in informal urban settlements, migrants, refugees, individuals who are incarcerated, and people experiencing homelessness
  > Zenner D et al. 2026, PMID 42526488
- `p14e006` Lao ở trẻ em | liên quan với | Người bệnh lao chưa được phát hiện. Trong số 170 000–200 000 trẻ em ước tính tử vong do lao mỗi năm, nhiều trường hợp chưa được chẩn đoán hoặc chưa được điều trị.
  > Tuberculosis remains a leading infectious cause of death among children, with an estimated 170 000–200 000 child deaths annually, many occurring in undiagnosed or untreated cases
  > Zenner D et al. 2026, PMID 42526488
- `p14e007` Sử dụng ma túy | liên quan với | Cụm lây truyền theo hệ gen. Tại Suriname, người bệnh sử dụng ma túy xuất hiện thường xuyên hơn trong các cụm lây truyền lớn theo hệ gen, phù hợp với các nghiên cứu quốc tế.
  > The finding that patients who use illicit drug use were more frequently found in large clusters in Suriname is consistent with international studies demonstrating higher level of molecular clustering and ongoing transmission
  > Commiesie E et al. 2026, PMID 43032806
- `p14e008` Giải trình tự toàn bộ hệ gen | bị hạn chế bởi | Thời gian trả kết quả. Tại Suriname, kết quả phân cụm dòng vi khuẩn chỉ có sau khi người bệnh đã hoàn thành điều trị, làm hạn chế việc dùng cho can thiệp y tế công cộng kịp thời.
  > Information on strain clustering was only available retrospectively, after patients had completed treatment, limiting its utility for real-time public health action.
  > Commiesie E et al. 2026, PMID 43032806
- `p14e009` Chương trình Chống lao Quốc gia | bị hạn chế bởi | Thiếu nhân lực y tế. Chương trình Chống lao Quốc gia Suriname chỉ có ba điều dưỡng, làm hạn chế việc phỏng vấn người bệnh và khai thác tối ưu dữ liệu giải trình tự toàn bộ hệ gen.
  > A constraint is the severely limited manpower capacity of the National Tuberculosis Programme, which currently employs only three nurses, limiting the frequency of patient interviews, the optimal use of WGS data
  > Commiesie E et al. 2026, PMID 43032806
- `p14e012` Chuỗi chăm sóc (care cascade) | bị hạn chế bởi | Thiếu ghi nhận dữ liệu điện tử. Việc đo lường chuỗi chăm sóc bệnh lao gặp khó khăn do thiếu dữ liệu gánh nặng bệnh dựa trên quần thể và thiếu ghi nhận dữ liệu điện tử.
  > we describe the utility of care cascades and identify measurement challenges, including the lack of population-based disease burden data and electronic data capture
  > Faust L et al. 2023, PMID 37652066
- `p14e013` Kỳ thị | liên quan với | Chậm trễ chẩn đoán. Trong chuỗi chăm sóc lao đa kháng hoặc kháng rifampicin, kỳ thị có liên quan đến chẩn đoán chậm trễ ở nhiều bối cảnh.
  > Across settings, poverty, catastrophic total costs, homelessness, incarceration, stigma, education, mental-health difficulties, substance use, and barriers related to legal status, mobility, language, insurance, and access to care were associated with delayed diagnosis.
  > Burski M et al. 2026, PMID 43032702
- `p14e014` Môi trường trại giam | liên quan với | Chậm trễ chẩn đoán. Trong chuỗi chăm sóc lao đa kháng hoặc kháng rifampicin, việc bị giam giữ có liên quan đến chẩn đoán chậm trễ ở nhiều bối cảnh.
  > Across settings, poverty, catastrophic total costs, homelessness, incarceration, stigma, education, mental-health difficulties, substance use, and barriers related to legal status, mobility, language, insurance, and access to care were associated with delayed diagnosis.
  > Burski M et al. 2026, PMID 43032702
- `p14e015` Can thiệp tâm lý xã hội | cải thiện | Điều trị thành công. Hỗ trợ vật chất, tâm lý xã hội và hỗ trợ điều trị cá thể hóa có thể cải thiện việc duy trì và kết quả điều trị, nhưng bằng chứng phần lớn là quan sát và phụ thuộc bối cảnh.
  > Material, psychosocial, and individualized treatment support may improve retention and outcomes, but much of the evidence is observational and context-specific.
  > Burski M et al. 2026, PMID 43032702
- `p14e016` Điều trị dự phòng lao | làm giảm | Tỷ lệ mắc lao mới. Điều trị dự phòng lao là một trong những can thiệp then chốt để giảm tỷ lệ mới mắc lao và tiến tới loại trừ bệnh.
  > The provision of tuberculosis preventive treatment is one of the critical interventions to reduce tuberculosis incidence and ultimately eliminate the disease
  > Matteelli A et al. 2024, PMID 38954723
- `p14e018` Nghèo đói và nơi ở đông đúc | liên quan với | Chậm trễ chẩn đoán. Trong chuỗi chăm sóc lao đa kháng hoặc kháng rifampicin, nghèo đói có liên quan đến chẩn đoán chậm trễ ở nhiều bối cảnh.
  > Across settings, poverty, catastrophic total costs, homelessness, incarceration, stigma, education, mental-health difficulties, substance use, and barriers related to legal status, mobility, language, insurance, and access to care were associated with delayed diagnosis.
  > Burski M et al. 2026, PMID 43032702
- `p14e019` Điều tra người tiếp xúc | phát hiện | Bệnh lao. Điều tra người tiếp xúc giúp phát hiện một cách hệ thống bệnh lao và lao tiềm ẩn.
  > Contact investigations systematically identify active and latent TB, thereby identifying eligible candidates for and facilitating the initiation of preventive therapy
  > Izhar MD et al. 2026, PMID 42261846
- `p14e020` Điều tra người tiếp xúc | phát hiện | Nhiễm lao, lao tiềm ẩn. Điều tra người tiếp xúc phát hiện lao tiềm ẩn, qua đó xác định người đủ điều kiện và tạo thuận lợi cho việc bắt đầu điều trị dự phòng.
  > Contact investigations systematically identify active and latent TB, thereby identifying eligible candidates for and facilitating the initiation of preventive therapy
  > Izhar MD et al. 2026, PMID 42261846
- `p14e021` Bệnh lao | gặp ở | Tiếp xúc trong hộ gia đình. Người tiếp xúc gần và người tiếp xúc hộ gia đình của người bệnh lao có tỷ lệ hiện mắc lao gộp là 3,6%.
  > Contact tracing systematically identifies individuals exposed to TB patients, with close and household contacts having a 3.6% pooled prevalence of TB.
  > Madan A et al. 2025, PMID 40028636
- `p14e022` Điều tra người tiếp xúc | phát hiện | Người bệnh lao chưa được phát hiện. Mở rộng điều tra người tiếp xúc sang ca chỉ điểm lao ngoài phổi và lao chẩn đoán lâm sàng có thể phát hiện người mắc lao chưa được chẩn đoán và giảm lây truyền.
  > Expanding contact tracing to these groups could identify individuals with undiagnosed TB and reduce transmission.
  > Madan A et al. 2025, PMID 40028636
- `p14e024` Hiện tượng siêu lây nhiễm | bị hạn chế bởi | Thu mẫu không đầy đủ. Bằng chứng về siêu lây nhiễm từ các vụ dịch có thể bị sai lệch phát hiện, vì cụm lây truyền lớn dễ được phát hiện và điều tra kỹ hơn.
  > might be affected by detection bias, in which larger transmission clusters are both more likely to be detected and more likely to undergo more thorough public health investigation.
  > Brown TS et al. 2026, PMID 42134384
- `p14e025` Điều tra người tiếp xúc | bị hạn chế bởi | Kỳ thị. Nhân viên y tế cộng đồng gặp rào cản khi điều tra người tiếp xúc, gồm khó đến thăm người bệnh và người tiếp xúc, kỳ thị và hạn chế phương tiện đi lại.
  > CHWs continue to face several barriers in conducting TB contact investigations, including difficulties visiting patients and contacts [20], stigma [21], limited transportation
  > Izhar MD et al. 2026, PMID 42261846
- `p14e026` Điều trị dự phòng lao | làm giảm nguy cơ | Bệnh lao. Trẻ nhũ nhi không được điều trị dự phòng có nguy cơ 18% mắc bệnh lao sau 2 năm phơi nhiễm; điều trị dự phòng làm giảm nguy cơ này tới 91%.
  > infants without tuberculosis preventive treatment (TPT) face an 18% risk of developing TB disease after 2 years of exposure; TPT has been shown to reduce this risk by up to 91%
  > Izhar MD et al. 2026, PMID 42261846
- `p14e027` Phát hiện ca bệnh chủ động | làm giảm | Bệnh lao. Trong thử nghiệm ngẫu nhiên theo cụm ACT3, sàng lọc hằng năm tại từng nhà bằng X-quang và Xpert trong bốn năm làm giảm 44% tỷ lệ hiện mắc lao.
  > the ACT3 cluster-randomized controlled trial conducted in a high-incidence setting found that annual door-to-door whole-of-population screening with X-ray and Xpert diagnosis (PCR-based microbiological confirmation) for four years could reduce prevalence of tuberculosis by 44%
  > Coleman M et al. 2024, PMID 39330903
- `p14e028` Phát hiện ca bệnh chủ động | được đánh giá trong | ACT3 (sàng lọc toàn cộng đồng tại Việt Nam). Thử nghiệm ngẫu nhiên theo cụm ACT3 đã đánh giá sàng lọc toàn dân hằng năm tại từng nhà ở nơi có tỷ lệ mới mắc lao cao.
  > the ACT3 cluster-randomized controlled trial conducted in a high-incidence setting found that annual door-to-door whole-of-population screening with X-ray and Xpert diagnosis (PCR-based microbiological confirmation) for four years could reduce prevalence of tuberculosis by 44%
  > Coleman M et al. 2024, PMID 39330903
- `p14e029` Lao không triệu chứng, lao cận lâm sàng (subclinical TB) | gây ra | Lây truyền qua không khí. Ước tính từ mô hình cho thấy phần lớn đáng kể sự lây truyền lao toàn cầu có thể đến từ người mắc lao không triệu chứng.
  > modeling estimates indicate that an important majority of global tuberculosis transmission could be from people with subclinical disease
  > Coleman M et al. 2024, PMID 39330903
- `p14e033` Phần mềm hỗ trợ phát hiện lao trên X-quang ngực | cải thiện | Sàng lọc lao. X-quang ngực lưu động kết hợp phần mềm hỗ trợ phát hiện bằng máy tính đang giúp sàng lọc lao đại trà khả thi và dễ chi trả hơn.
  > tools such as mobile chest X-ray with computer-aided detection are making mass screening more feasible and affordable.
  > Kendall EA, Dowdy DW 2025, PMID 40409325
- `p14e034` Phát hiện ca bệnh chủ động | làm giảm | Lây truyền qua không khí. Một nghiên cứu tại nông thôn Việt Nam đã chứng minh phát hiện chủ động toàn dân làm giảm lây truyền lao.
  > demonstrated the effectiveness of population-wide ACF in reducing tuberculosis transmission in the modern era.
  > Coleman M et al. 2024, PMID 39330903
- `p14e035` Làm việc trong cơ sở y tế (phơi nhiễm nghề nghiệp) | làm tăng nguy cơ | Bệnh lao. Bệnh lao vẫn là nguy cơ nghề nghiệp lớn trong cơ sở y tế, đặc biệt đối với nhân viên y tế tiếp xúc kéo dài với người bệnh có khả năng lây nhiễm.
  > Tuberculosis continues to represent a major occupational risk in healthcare environments, particularly for healthcare workers who have persistent contact with patients who may be infectious.
  > Daradkeh AF et al. 2025, PMID 41295580
- `p14e036` Đèn tia cực tím diệt khuẩn tầng trên phòng | làm giảm | Lây truyền qua không khí. Chiếu tia cực tím diệt khuẩn và lọc khí hiệu suất cao có vai trò quan trọng trong giảm lây truyền bệnh lao qua không khí tại cơ sở y tế.
  > environmental interventions including the use of high-efficiency particulate air filtration systems as well as ultraviolet germicidal irradiation are important for the reduction in airborne transmission of TB within health facilities.
  > Daradkeh AF et al. 2025, PMID 41295580
- `p14e037` Thông khí | làm giảm | Lây truyền qua không khí. Trong thực nghiệm trên chuột lang, thông khí đủ lớn đã ức chế lây truyền bệnh lao ngay cả khi động vật được nhốt gần nhau.
  > Our results provide experimental confirmation of this principle, showing that sufficiently high ventilation suppresses transmission even in close-proximity animal housing.
  > Naqvi KF et al. 2026, PMID 42610704
- `p14e038` Mô hình chuột lang | mô phỏng | Lây truyền qua không khí. Chuột lang vẫn phù hợp để nghiên cứu sinh học lây truyền vì chi phí tương đối thấp và hình thành u hạt hoại tử giống bệnh ở người.
  > The guinea pig remains well suited for studying transmission biology: it is relatively low cost compared to other large-animal models, develops necrotizing granulomas that resemble human disease
  > Naqvi KF et al. 2026, PMID 42610704
- `p14e040` Cách ly hô hấp | không cho thấy tác động lên | Bệnh lao. Thử nghiệm ngẫu nhiên duy nhất so sánh cách ly với không cách ly không thấy khác biệt về tỷ lệ nhiễm lao hoặc mắc bệnh lao ở người tiếp xúc hộ gia đình.
  > One RCT directly compared an isolation and non-isolation intervention and did not find a difference in the rates of TB infection or disease in household contacts
  > Nathavitharana RR et al. 2025, PMID 39401315
- `p14e041` Cách ly hô hấp | làm tăng nguy cơ | Trầm cảm và sức khỏe tâm thần. Cách ly hô hấp ảnh hưởng bất lợi đến việc làm, học tập, an ninh lương thực, nhà ở và sức khỏe tâm thần.
  > Isolation adversely affects employment, education, food/housing security, and mental health.
  > Nathavitharana RR et al. 2025, PMID 39401315
- `p14e042` Cách ly hô hấp | ảnh hưởng đến | Kỳ thị. Ảnh hưởng của cách ly hô hấp và các chuẩn chăm sóc hiện hành đối với sự kỳ thị và sức khỏe tâm thần ngày càng được thừa nhận.
  > There is growing recognition of the effects of current TB care standards, including respiratory isolation, on stigmatization and mental health of people with TB
  > Nathavitharana RR et al. 2025, PMID 39401315
- `p14e043` 6Lfx | giúp phòng ngừa | Lao đa kháng thuốc. Điều trị dự phòng có chọn lọc, đặc biệt phác đồ levofloxacin 6 tháng được WHO khuyến nghị, là chiến lược hiệu quả chi phí để phòng lao đa kháng và kháng rifampicin.
  > the prevention of MDR and rifampicin-resistant TB through targeted tuberculosis preventive therapy (TPT), particularly the recently WHO-endorsed 6-month levofloxacin regimen, has emerged as a vital and cost-effective strategy
  > Daradkeh AF et al. 2025, PMID 41295580
- `p14e045` Phân tầng người bệnh theo yếu tố vật chủ và vi khuẩn | cần thiết cho | Điều trị lao hiệu quả. Phân tầng người bệnh theo yếu tố vật chủ và vi khuẩn ngày càng được xem là then chốt để dùng đúng phác đồ trong đúng thời gian.
  > There is growing recognition that patient stratification, based on host and pathogen factors, is key to delivering the right drug regimen for the right duration.
  > Dartois VA et al. 2025, PMID 40514466
- `p14e047` Lao màng phổi | liên quan với | Thể bệnh ít vi khuẩn. Tràn dịch màng phổi do lao không kèm lao phổi thường ít vi khuẩn, nuôi cấy đờm âm tính và có thể khỏi với phác đồ ngắn hoặc đơn giản hơn.
  > TB pleural effusion without pulmonary TB are often paucibacillary and sputum culture negative, and may be cured with simpler or shorter regimens than the current SOC
  > Dartois VA et al. 2025, PMID 40514466
- `p14e048` Bỏ trị | hạn chế | Điều trị thành công. Hiệu quả điều trị ngoài thực tế thấp hơn một phần do hạn chế xét nghiệm tính nhạy cảm thuốc, bỏ theo dõi, thiếu thuốc và tuân thủ chưa tốt.
  > This decreased real-world effectiveness is partly due to limitations in implementing drug susceptibility testing, loss to follow up, suboptimal drug availability and adherence
  > Dartois VA et al. 2025, PMID 40514466
- `p14e049` Sử dụng ma túy | liên quan với | Bỏ trị. Trong đoàn hệ lao phổi soi đờm dương tính trước đây tại Lima, sử dụng ma túy liên quan chủ yếu với bỏ theo dõi (tỷ số chênh hiệu chỉnh 4,15).
  > Drug use was associated primarily with LTFU (aOR 4.15; 95% CI 2.55–6.75)
  > Vera-Ponce VJ et al. 2026, PMID 42930499
- `p14e050` Nhiễm HIV | liên quan với | Tử vong do lao. Trong một đoàn hệ tại Lima, nhiễm HIV liên quan mạnh nhất với tử vong nhưng ước lượng thiếu chính xác (tỷ số chênh hiệu chỉnh 32,12; 6 trên 22 người).
  > HIV-positive status showed the largest, although imprecisely estimated, association with death (aOR 32.12; 95% CI 8.95–115.33; six deaths among 22 HIV-positive participants)
  > Vera-Ponce VJ et al. 2026, PMID 42930499
- `p14e054` Sàng lọc không phụ thuộc triệu chứng | sử dụng | Xét nghiệm khuếch đại acid nucleic gần điểm chăm sóc. Xét nghiệm sinh học phân tử gần điểm chăm sóc, X-quang di động có máy tính hỗ trợ và công cụ số giúp sàng lọc không phụ thuộc triệu chứng ngày càng khả thi.
  > near point-of-care (NPOC) molecular assays using sputum and non-sputum specimens, portable chest radiography with computer-aided detection, and digital tools for decentralised monitoring, now make symptom-agnostic screening strategies increasingly feasible
  > Ruhwald M et al. 2026, PMID 42822494
- `p14e055` Sàng lọc không phụ thuộc triệu chứng | phát hiện | Bệnh lao. Trong kịch bản minh họa, sàng lọc không phụ thuộc triệu chứng bằng xét nghiệm gần điểm chăm sóc ước tính phát hiện nhiều hơn khoảng 1,4 lần ca lao được xác nhận.
  > an NPOC-based symptom-agnostic screening strategy was estimated to increase detection of bacteriologically confirmed tuberculosis endpoints by approximately 1·4-fold, as compared with that by symptom-based screening alone
  > Ruhwald M et al. 2026, PMID 42822494
- `p14e057` Dấu ấn sinh học đánh giá đáp ứng điều trị | dự báo | Tái phát. Chín dấu ấn sinh học đạt ngưỡng tối thiểu của WHO (độ nhạy 90%, độ đặc hiệu 70%) để phân tầng ban đầu, trong đó có một dấu ấn dự báo tái phát.
  > We identified 9 separate biomarkers reaching WHO TPP minimum thresholds (Sensitivity 90%, specificity 70%) for a baseline patient stratification tool, including one for disease recurrence.
  > McClean MCW et al. 2026, PMID 43132382
- `p14e058` Vaccine BCG | giúp phòng ngừa | Lao màng não. Vắc xin BCG bảo vệ 60–80% trước các thể lao nặng ở trẻ em như lao kê và lao màng não.
  > BCG confers 60–80% protection against severe childhood TB manifestations such as miliary disease and tuberculous meningitis
  > He Y et al. 2026, PMID 42459678
- `p14e059` Vaccine M72/AS01E | giúp phòng ngừa | Lao phổi. Ở người lớn nhiễm lao tiềm ẩn, không nhiễm HIV, M72/AS01E đạt hiệu lực 54,0% (khoảng tin cậy 95%: 2,9–78,2) chống tiến triển thành lao phổi.
  > M72/AS01E demonstrated 54.0% efficacy (95% CI, 2.9–78.2) against progression to pulmonary TB after a mean follow-up of 2.3 years
  > He Y et al. 2026, PMID 42459678
- `p14e062` Khác biệt di truyền của vật chủ | ảnh hưởng đến | Vaccine BCG. Yếu tố di truyền của vật chủ được cho là nguyên nhân khiến hiệu lực của vắc xin BCG thay đổi.
  > one of the important factors, i.e., host genetics, which is considered to be responsible for the variable efficacy of the BCG vaccine.
  > Shaji A et al. 2025, PMID 40808947
- `p14e063` Xét nghiệm giải phóng interferon gamma (IGRA) | bị hạn chế bởi | MTBVAC. Vắc xin biểu hiện kháng nguyên ESAT-6 và CFP-10 như MTBVAC và GamTBvac có thể phản ứng chéo với xét nghiệm IGRA, có khả năng gây dương tính giả.
  > vaccines such as MTBVAC and GamTBvac, which express the ESAT-6/CF-10 antigens, may cause cross-reactivity with IGRA used for diagnostic testing, potentially leading to false-positive results
  > Xu B et al. 2025, PMID 41012162
- `p14e065` Mô hình dựa trên tác nhân (agent-based model) | thuộc về | Mô hình hóa lây truyền. Mô hình dựa trên tác tử ngày càng được dùng phổ biến để mô hình hóa các bệnh truyền nhiễm.
  > In recent years, agent-based modelling (ABM) has become an increasingly popular approach for modelling infectious diseases
  > Bui VL et al. 2024, PMID 39643867
- `p14e066` Mô hình dựa trên tác nhân (agent-based model) | tốt hơn | Mô hình ngăn (compartmental model). Trong bệnh lao, mô hình dựa trên tác tử xử lý được sự tiếp xúc không đồng nhất và lây truyền trong hộ gia đình, những yếu tố mà mô hình truyền thống thường bỏ qua.
  > ABMs are a versatile approach for representing complex disease dynamics, particularly in cases like TB, where they address heterogeneous mixing and household transmission often overlooked by traditional models.
  > Bui VL et al. 2024, PMID 39643867
- `p14e067` Mô hình dựa trên tác nhân (agent-based model) | bị hạn chế bởi | Quá khớp (overfitting) và khả năng khái quát hóa kém. Các mô hình lao dựa trên tác tử thường được hiệu chỉnh, nhưng chỉ một nghiên cứu báo cáo đã kiểm định các tham số hiệu chỉnh trên bộ dữ liệu độc lập.
  > While calibration techniques were commonly used to estimate free model parameters, only one of the included studies reported validating parameters that had been tuned using an independent dataset
  > Bui VL et al. 2024, PMID 39643867
- `p14e068` Mô hình hóa lây truyền | bị hạn chế bởi | Tính không đồng nhất của vi khuẩn trong mô hình. Phần lớn mô hình toán học về mycobacteria kháng thuốc không tính đến tính không đồng nhất của vi khuẩn, nên có thể bỏ sót các tác động tiến hóa quan trọng.
  > However, the majority lack bacterial heterogeneity, suggesting that important evolutionary effects may be missed.
  > Fuller NM et al. 2024, PMID 38598556
- `p14e069` Tính không đồng nhất của vi khuẩn trong mô hình | ảnh hưởng đến | Lao đa kháng thuốc. Nhiều mô hình cho thấy sự không đồng nhất về độ thích nghi lây truyền có thể ảnh hưởng đến ước tính tỷ lệ hiện mắc lao kháng thuốc.
  > This is despite several models showing how heterogeneity in transmission fitness can affect DR-TB prevalence estimates
  > Fuller NM et al. 2024, PMID 38598556
- `p14e070` Mô hình ước tính gánh nặng lao dưới cấp quốc gia | cải thiện | Phát hiện ca bệnh chủ động. Bằng cách xác định các địa bàn có gánh nặng lao cao hơn, mô hình dưới cấp quốc gia có thể đóng vai trò quan trọng trong việc tìm người bệnh lao bị bỏ sót.
  > by pinpointing geographic areas with higher TB burden, subnational TB models can play a crucial role in the search for the millions of ‘missing people with TB’
  > Alba S et al. 2024, PMID 39681955
- `p14e071` Tiếp xúc trong hộ gia đình | làm tăng nguy cơ | Lây truyền qua không khí. Hộ gia đình là môi trường lây truyền lao then chốt vì tiếp xúc gần và kéo dài tạo thuận lợi cho bệnh lan truyền.
  > households are key in transmitting infectious diseases like TB [37], as close and prolonged contacts within them facilitate disease spread
  > Bui VL et al. 2024, PMID 39643867
- `p14e072` Số ca bệnh được báo cáo | xác định | Độ bao phủ điều trị lao. Số ca được báo cáo là 8,3 triệu, tương ứng 78% số ca mới mắc ước tính.
  > Case detection improved to 8.3 million notifications (78% of estimated incident cases), supported by expanded molecular diagnostics
  > Zenner D et al. 2026, PMID 42526488
- `p14e073` Điều tra tỷ lệ hiện mắc lao | phát hiện | Lao không triệu chứng, lao cận lâm sàng (subclinical TB). Các điều tra hiện mắc tiếp tục phát hiện tỷ lệ đáng kể người mắc lao được xác nhận bằng vi khuẩn học nhưng không có triệu chứng.
  > prevalence surveys continue to reveal substantial proportions of bacteriologically confirmed but asymptomatic tuberculosis, highlighting persistent transmission and missed diagnoses.
  > Zenner D et al. 2026, PMID 42526488
- `p14e074` Số ca bệnh được báo cáo | bị hạn chế bởi | Người bệnh lao chưa được phát hiện. Tỷ lệ báo cáo ca bệnh thường phản ánh nỗ lực chương trình và khả năng tiếp cận y tế hơn là gánh nặng lao, nhất là nơi hệ thống thường quy bỏ sót nhiều ca.
  > subnational TB case notification rates are more often reflective of TB programme efforts and access to healthcare than TB burden [4, 5] especially in settings where large fractions of cases are unaccounted for by routine systems.
  > Alba S et al. 2024, PMID 39681955
- `p14e075` Mô hình ước tính gánh nặng lao dưới cấp quốc gia | đo lường | Tỷ lệ mắc lao mới. Có nhiều phương pháp thống kê và toán học để mô hình hóa tỷ lệ mới mắc, hiện mắc và tử vong do lao dưới cấp quốc gia.
  > A panoply of statistical and mathematical approaches are available to model subnational TB incidence, prevalence and mortality.
  > Alba S et al. 2024, PMID 39681955
- `p14e076` Mô hình ngăn (compartmental model) | đo lường | Tỷ lệ mắc lao mới. Mô hình khoang đã được dùng để ước tính tỷ lệ mới mắc lao theo khu y tế tại tỉnh Nam Kivu, Cộng hòa Dân chủ Congo.
  > Compartmental models, a commonly used approach for the mathematical modelling of infectious diseases, have been used to estimate TB incidence at the health zone level in the South-Kivu Province
  > Alba S et al. 2024, PMID 39681955
- `p14e077` Nhiễm HIV | làm tăng nguy cơ | Tỷ lệ tử vong do lao. Đồng nhiễm lao và HIV vẫn là một yếu tố chính làm gia tăng tử vong tại châu Phi cận Sahara.
  > M tuberculosis–HIV co-infection remains a major driver of mortality in sub-Saharan Africa.
  > Zenner D et al. 2026, PMID 42526488
- `p14e078` Lao không triệu chứng, lao cận lâm sàng (subclinical TB) | thuộc về | Bệnh lao. Bệnh lao, phân biệt với nhiễm lao, bao gồm cả thể không triệu chứng hoặc rất ít triệu chứng, thường gọi là lao dưới lâm sàng.
  > distinguishing M tuberculosis infection from tuberculosis disease, including asymptomatic or minimally symptomatic tuberculosis disease, often described in the literature as subclinical tuberculosis disease.
  > Zenner D et al. 2026, PMID 42526488
- `p14e079` Nhân viên y tế và hỗ trợ tại cộng đồng | làm giảm | Kỳ thị. Nhóm hỗ trợ và tư vấn được khuyến nghị nhằm giảm kỳ thị nội tâm hóa ở người bệnh lao.
  > support groups and counseling were recommended to mitigate internalized stigma. Foster (2024) [24] emphasized community engagement and survivor-led messaging
  > Aitambayeva N et al. 2025, PMID 40805879
- `p14e080` Kiểm soát lây nhiễm lao | ảnh hưởng đến | Kỳ thị. Phòng ngừa lây truyền qua không khí áp dụng cho mọi người tại nơi nguy cơ cao được đề xuất nhằm giảm kỳ thị mà vẫn bảo đảm bảo vệ.
  > At the policy level, reforms should promote the adoption of universal airborne precautions in high-risk settings, extending beyond TB-specific protocols, to mitigate stigma while maintaining protection.
  > Aitambayeva N et al. 2025, PMID 40805879
- `p14e081` Cách ly hô hấp | liên quan với | Kỳ thị. Các nghiên cứu mô tả và định tính ghi nhận cách ly gây hại đến việc làm, học tập, an ninh đời sống và sức khỏe tâm thần do sợ lây, kỳ thị và cô lập xã hội.
  > described adverse impacts of isolation on employment, education, food/housing security, and mental health due to transmission fears, stigma, and social isolation.
  > Nathavitharana RR et al. 2025, PMID 39401315
- `p14e082` Cách ly hô hấp | ảnh hưởng đến | Trầm cảm và sức khỏe tâm thần. Cách ly đường hô hấp ảnh hưởng bất lợi đến việc làm, học tập, an ninh lương thực, nhà ở và sức khỏe tâm thần.
  > Isolation adversely affects employment, education, food/housing security, and mental health.
  > Nathavitharana RR et al. 2025, PMID 39401315
- `p14e083` Cách ly hô hấp | làm giảm | Lây truyền qua không khí. Các nghiên cứu mô hình gợi ý cách ly có thể làm giảm lây truyền, nhưng dựa trên nhiều giả định và cách ly được áp dụng cùng các can thiệp khác.
  > Modeling studies suggest isolation may reduce transmission but relied on various assumptions, and isolation was implemented alongside other interventions.
  > Nathavitharana RR et al. 2025, PMID 39401315
- `p14e086` Môi trường trại giam | làm tăng nguy cơ | Lây truyền qua không khí. Cơ sở giam giữ có thể làm tăng lây truyền lao do quá đông, thông khí kém, chẩn đoán muộn và hạn chế tiếp cận kháng sinh đồ.
  > Correctional settings can intensify TB transmission through overcrowding, poor ventilation, delayed diagnosis, limited drug-susceptibility tests access.
  > Burski M et al. 2026, PMID 43032702
- `p14e088` Lao đa kháng thuốc | làm tăng nguy cơ | Chi phí thảm họa. Tại Nepal, chi phí thảm họa gặp ở 76% người bệnh lao kháng thuốc so với 51% người bệnh lao nhạy cảm thuốc.
  > Overall, 51% of TB-affected households faced catastrophic costs due to TB, with a higher proportion among DR-TB patients (76%) compared with DS-TB patients (51%).
  > Shrestha P et al. 2026, PMID 42497305
- `p14e089` Nghèo đói và nơi ở đông đúc | liên quan với | Chi phí thảm họa. Tại Nepal, chi phí thảm họa liên quan đến nhóm thu nhập thấp hơn, lao kháng thuốc, là lao động chính và không có bảo hiểm y tế.
  > Factors associated with catastrophic total costs included belonging to a poorer wealth quintile, a DR-TB diagnosis, being the primary income earner, and lacking health insurance coverage.
  > Shrestha P et al. 2026, PMID 42497305
- `p14e090` Chi phí thảm họa | gây ra | Nghèo đói và nơi ở đông đúc. Tại Nepal, chi phí liên quan đến lao đẩy 13% hộ gia đình xuống dưới chuẩn nghèo, tăng lên 31% ở các hộ có người mắc lao kháng thuốc.
  > TB-related costs pushed 13% of households below the poverty line, increasing to 31% among DR-TB households.
  > Shrestha P et al. 2026, PMID 42497305
- `p14e091` An sinh xã hội | làm giảm | Chi phí thảm họa. Cần bảo trợ xã hội và hỗ trợ tài chính để giảm nhẹ hậu quả kinh tế thảm họa của lao đa kháng thuốc.
  > Social protection and financial support for patients and affected families are needed to mitigate the catastrophic economic consequences of MDR-TB.
  > Akalu TY et al. 2023, PMID 38102144
- `p14e092` Chi phí thảm họa | làm tăng nguy cơ | Chậm trễ chẩn đoán. Chi phí y tế, chi phí đi lại và mất thu nhập làm nhiều người bệnh lao chậm được chăm sóc.
  > many people with tuberculosis face substantial health-care expenses, transport costs, and income loss, delaying care and compromising treatment adherence.
  > Zenner D et al. 2026, PMID 42526488
- `p14e093` Chi phí thảm họa | hạn chế | Tuân thủ điều trị. Chi phí y tế, chi phí đi lại và mất thu nhập làm giảm tuân thủ điều trị ở nhiều người bệnh lao.
  > many people with tuberculosis face substantial health-care expenses, transport costs, and income loss, delaying care and compromising treatment adherence.
  > Zenner D et al. 2026, PMID 42526488
- `p14e094` Kỳ thị | hạn chế | An sinh xã hội. Kỳ thị nằm trong các rào cản được báo cáo nhiều nhất đối với việc tiếp cận bảo trợ xã hội của người mắc lao tại năm nước Tây Thái Bình Dương.
  > The most reported barriers to access to SP included lack of awareness, stigma, poverty, as well as programmes’ fragmentation, and administrative and financial constraints.
  > Boccia D et al. 2026, PMID 41821111
- `p14e095` An sinh xã hội | làm giảm | Tỷ lệ mắc lao mới. Bảo trợ xã hội rộng hơn, như chuyển tiền mặt, cải thiện nhà ở và an ninh lương thực, có tiềm năng làm giảm tỷ lệ mới mắc lao.
  > Broader social-protection measures, such as cash transfers, improved housing, food security interventions, and universal health coverage, have the potential to reduce tuberculosis incidence
  > Zenner D et al. 2026, PMID 42526488
- `p14e096` Nghèo đói và nơi ở đông đúc | làm tăng nguy cơ | Tỷ lệ mắc lao mới. Nghèo đói vẫn là yếu tố quyết định quan trọng của tỷ lệ mới mắc lao, cùng với suy dinh dưỡng, HIV, đái tháo đường, hút thuốc, rượu và ô nhiễm không khí.
  > Undernutrition, poverty, HIV infection, diabetes, smoking, alcohol use, and air pollution remain major determinants of tuberculosis incidence across diverse epidemiological settings.
  > Zenner D et al. 2026, PMID 42526488
