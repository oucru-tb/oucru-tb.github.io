# Cụm lây truyền

> Một cụm là ngưỡng, khung thời gian và phạm vi. Không yếu tố nào nằm trong bản thân vi khuẩn.

**Giai đoạn:** 06 Dịch tễ học phân tử và lây truyền
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 06-03
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Hai chủng cách nhau 3 SNP. Hệ thống giám sát xếp chúng vào một cụm. Cụm sau đó được coi là bằng chứng lây truyền gần đây, và số cụm trở thành một chỉ số của chương trình.

Mỗi bước trong chuỗi đó là một lựa chọn, và các lựa chọn thường không hiện ra trong báo cáo cuối cùng.

## Khái niệm

### Cụm là gì và không phải là gì

**Cụm lây truyền** là nhóm các chủng nằm trong một khoảng cách di truyền xác định với nhau. Việc tạo cụm là đặc tính của bộ dữ liệu và của ngưỡng, không phải đặc tính của vi khuẩn. Thay đổi ngưỡng, khung thời gian lấy mẫu hoặc phạm vi địa lý thì các cụm sẽ thay đổi.

Ba quyết định xác định mọi cụm:

| Quyết định | Lựa chọn thường dùng | Hệ quả khi thay đổi |
| --- | --- | --- |
| Ngưỡng | 5 hoặc 12 SNP | thấp hơn thì đặc hiệu hơn, cao hơn thì nhạy hơn |
| Khung thời gian | 2 đến 5 năm | dài hơn thì tìm được nhiều cụm hơn, kể cả liên hệ cũ |
| Phạm vi | huyện, quốc gia | rộng hơn thì tìm được nhiều liên hệ hơn nhưng làm loãng ý nghĩa tại chỗ |

**Tỷ lệ tạo cụm**, tức phần ca bệnh nằm trong bất kỳ cụm nào, thường được dùng làm chỉ dấu thay thế cho lây truyền gần đây. Chỉ số này phụ thuộc nặng vào tỷ lệ lấy mẫu: nếu chỉ giải trình tự một nửa số ca thì sẽ bỏ sót một nửa số liên hệ, nên tỷ lệ tạo cụm giảm dù lây truyền không hề thay đổi.

```media
{"items": [{"kind": "image", "src": "media/community-clusters.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "Mười một cụm lây truyền trong cộng đồng, dựng từ khoảng cách SNP", "note": "Mỗi vòng xanh là một nhóm người bệnh có chủng giống hệt nhau. Số trong vòng là năm chẩn đoán tính từ ca đầu tiên. Mỗi chấm đen là một SNP. Cụm 6 và cụm 9 có cấu trúc rất khác nhau dù cùng được gọi là cụm.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 4. CC BY 4.0.", "w": 624, "h": 573}]}
```

### Cụm trong không gian

Chỉ riêng giải trình tự cho biết mức độ quan hệ gần gũi chứ không cho biết vị trí. Một tổng quan phạm vi đã xác định **142 nghiên cứu công bố từ 1994 đến 2024** kết hợp di truyền học tác nhân gây bệnh với dữ liệu vị trí, và ghi nhận rằng giải trình tự hệ gen đã thay thế phần lớn các phương pháp định type độ phân giải thấp kể từ năm 2020 ([Lan 2025](https://doi.org/10.1016/j.lanmic.2025.101094)). Các nghiên cứu này trả lời bốn câu hỏi, và đây là danh sách kiểm tra hữu ích khi đọc bất kỳ phân tích nào loại này:

1. Các ca bệnh và cụm lây truyền phân bố địa lý thế nào?
2. Có tồn tại các cụm tập trung về mặt không gian không, và ở đâu?
3. Ở nơi có tập trung, yếu tố nào thuộc về vật chủ, tác nhân gây bệnh hay môi trường góp phần tạo nên?
4. Có mối liên hệ giữa khoảng cách không gian của các ca bệnh và mức độ giống nhau về di truyền của các chủng gây bệnh không?

Câu hỏi 4 là câu kiểm chứng toàn bộ cách tiếp cận. Ở nơi khoảng cách không gian và mức giống nhau về di truyền đi cùng nhau, lây truyền tại chỗ là lời giải thích khả dĩ; ở nơi không đi cùng nhau, cụm có thể phản ánh một mạng lưới xã hội chứ không phải một khu dân cư.

### Siêu lây lan: vì sao các cụm không đồng đều

Lây truyền không phân bố đều giữa mọi người. Phần lớn ca nhiễm thứ phát đến từ một tỷ lệ nhỏ cá nhân, hiện tượng gọi là **siêu lây lan** ([Brown 2026](https://doi.org/10.1016/S1473-3099%2826%2900168-4)).

Bằng chứng lịch sử rất đáng chú ý. Các nghiên cứu tại một khu điều trị được xây riêng ở Bệnh viện Cựu chiến binh Baltimore trong thập niên 1950 và 1960 đã cho chuột lang tiếp xúc với không khí từ buồng bệnh và nhận thấy một nhóm nhỏ người bệnh gây ra đại đa số ca nhiễm, trong khi **phần lớn người bệnh không gây ca nhiễm nào**. Một người bệnh lao thanh quản "lây nhiễm đặc biệt mạnh" đã làm nhiễm 15 con chuột lang chỉ trong một tháng ([Brown 2026](https://doi.org/10.1016/S1473-3099%2826%2900168-4)).

Các yếu tố thúc đẩy mang tính đa yếu tố: khác biệt về khả năng lây nhiễm của từng cá nhân, khác biệt về hành vi và mạng lưới tiếp xúc, và tính cảm nhiễm của những người bị phơi nhiễm. Nhóm tác giả đề xuất khái niệm **ổ siêu lây lan**, nơi một người có khả năng lây nhiễm cao gặp một mạng lưới người tiếp xúc có tính cảm nhiễm cao bất thường, như một trọng tâm can thiệp.

Hai hệ quả khi đọc dữ liệu cụm:

- **Một cụm lớn không có nghĩa là một chuỗi lây truyền dài.** Nó có thể là một sự kiện siêu lây lan duy nhất, và đây là vấn đề hoàn toàn khác đối với công tác kiểm soát.
- **Phần lớn ca bệnh không tạo ra lây truyền tiếp theo**, nên một chủng đứng riêng trên cây là kết quả thường gặp, không phải thất bại của hệ thống giám sát.

### Mức độ không đồng đều, tính bằng con số

Tổng quan của [Brown 2026](https://doi.org/10.1016/s1473-3099%2826%2900168-4) tập hợp các nghiên cứu đo trực tiếp mức độ không đồng đều.

| Nguồn dữ liệu | Kết quả |
| --- | --- |
| Chuột lang tiếp xúc không khí buồng bệnh, Hoa Kỳ | 7 người bệnh gây ra 35 trên 48 ca nhiễm nuôi cấy được (73%) |
| Chuột lang, nghiên cứu tiếp theo tại Hoa Kỳ | 53 trên 61 người bệnh (87%) không gây ca nhiễm nào; một người bệnh gây ra 14 ca nhiễm |
| Giải trình tự độ sâu rất cao trong một vụ dịch lớn | 2 người bệnh liên quan đến 36 trên 48 ca thứ phát (khoảng 75%) |
| Điều tra người tiếp xúc | khoảng 10% ca nguồn gây ra khoảng 75% ca nhiễm |
| Phân bố kích thước cụm qua nhiều vụ dịch | 2 đến 31% ca nguồn gây ra 80% lây truyền |

Khoảng 2 đến 31% rất rộng, một phần vì mỗi phương pháp đo một đại lượng khác nhau. Điều tra người tiếp xúc đếm **người nhiễm**. Phân tích cụm bằng hệ gen chỉ đếm **người đã phát bệnh**, nên kết quả phản ánh cả khả năng lây của ca nguồn lẫn tính cảm nhiễm của người tiếp xúc.

### Những sai lệch cần nhớ khi suy ra siêu lây lan từ cụm

- **Sai lệch phát hiện.** Cụm lớn dễ được phát hiện và được điều tra kỹ hơn cụm nhỏ.
- **Thiếu dữ liệu.** Ở nơi gánh nặng cao, hiếm khi giải trình tự được mọi ca bệnh trong một mạng lưới lây truyền.
- **Ít biến thể.** Các chủng trong cùng một vụ dịch thường gần như giống hệt nhau, nên khó xác định ai lây cho ai.
- **Bỏ sót người nhiễm chưa phát bệnh.** Những người này không có chủng vi khuẩn để giải trình tự.

### Vì sao phần lớn lây truyền không xảy ra trong hộ gia đình

Ở nơi gánh nặng cao, đa số ca bệnh có liên hệ về hệ gen không có tiếp xúc gần đã biết. Mô hình toán học đưa ra một cách giải thích là **bão hòa người tiếp xúc (contact saturation)**. Người bệnh nhanh chóng làm nhiễm những người sống cùng, và tiếp xúc thêm trong nhà không tạo thêm ca nhiễm mới. Người có khả năng lây cao, thời gian lây dài và mạng lưới tiếp xúc rộng tiếp tục làm nhiễm nhiều người ngoài hộ gia đình. Cách giải thích này có thể góp phần lý giải vì sao các thử nghiệm lớn về sàng lọc người tiếp xúc trong hộ gia đình chưa cho thấy hiệu quả dịch tễ đáng kể.

Hiện chưa dự đoán được chắc chắn ai là người siêu lây lan. Người có hang lao và xét nghiệm đờm dương tính mức cao vẫn có thể gây ít ca nhiễm, nếu mạng lưới tiếp xúc nhỏ hoặc người tiếp xúc ít cảm nhiễm.

### Vì sao một cụm chỉ là giả thuyết

Hai chủng gần nhau phù hợp với lây truyền trực tiếp, với lây truyền qua một trung gian chưa được lấy mẫu, hoặc với việc cả hai người bệnh đã nhiễm từ cùng một nguồn nhiều năm trước. Hệ gen học xếp hạng các khả năng này; nó không chọn giữa chúng. Đó là nội dung của bài 06-06.

## Trong thực tế

Một chương trình báo cáo tỷ lệ tạo cụm giảm từ 42% xuống 28% sau một can thiệp mới.

Trước khi ghi công cho can thiệp, cần hỏi phương pháp đã thay đổi gì. Tỷ lệ lấy mẫu có giảm không, chẳng hạn vì ít mẫu nuôi cấy hơn? Khung thời gian có rút ngắn không? Ngưỡng có thay đổi không? Bất kỳ thay đổi nào trong ba yếu tố đó đều tạo ra mức giảm như vậy mà lây truyền không hề thay đổi. Nếu không có thay đổi nào, phát hiện này đáng được xem xét nghiêm túc, và các phân tích không gian trong bài tổng quan cho cách kiểm tra xem các cụm còn lại có nằm ở nơi can thiệp chưa được triển khai hay không.

## Ý chính

- Một cụm được xác định bởi ngưỡng, khung thời gian và phạm vi, cả ba đều là lựa chọn.
- Tỷ lệ tạo cụm phụ thuộc mạnh vào tỷ lệ lấy mẫu, nên không so sánh được giữa các chương trình giải trình tự những tỷ lệ ca bệnh khác nhau.
- 142 nghiên cứu từ 1994 đến 2024 kết hợp di truyền học với vị trí, và giải trình tự đã thay thế các phương pháp định type độ phân giải thấp từ năm 2020.
- Siêu lây lan nghĩa là phần lớn ca nhiễm thứ phát đến từ ít người, còn phần lớn người bệnh không lây cho ai; một cụm lớn có thể là một sự kiện chứ không phải một chuỗi.
- Một cụm là giả thuyết về lây truyền, không phải bằng chứng của lây truyền.
- Tùy phương pháp đo, 2 đến 31% ca nguồn gây ra 80% lây truyền; cụm hệ gen bỏ sót người nhiễm chưa phát bệnh.

## Tự kiểm tra

```quiz
[
 {"q": "Tỷ lệ tạo cụm của một chương trình giảm từ 42% xuống 28%. Cần kiểm tra điều gì trước tiên?", "options": ["Lây truyền trong cộng đồng có thực sự giảm hay không", "Tỷ lệ lấy mẫu, khung thời gian hay ngưỡng có đổi không", "Phòng xét nghiệm có đổi nhà cung cấp hóa chất không", "Tỷ lệ người bệnh được chữa khỏi có tăng lên không"], "answer": 1, "explain": "Bất kỳ thay đổi nào trong ba yếu tố đó đều tạo ra mức giảm như vậy mà lây truyền không thay đổi."},
 {"q": "Các nghiên cứu trên chuột lang ở Baltimore cho thấy gì?", "options": ["Mọi người bệnh đều có khả năng lây nhiễm ngang nhau", "Một nhóm nhỏ người bệnh gây ra đại đa số ca nhiễm", "Lọc không khí ngăn được toàn bộ các ca lây truyền", "Chuột lang không mắc lao dù phơi nhiễm kéo dài"], "answer": 1, "explain": "Một người bệnh lao thanh quản đã làm nhiễm 15 con chuột lang chỉ trong một tháng."},
 {"q": "Phát hiện một cụm gồm 20 chủng. Hiện tượng siêu lây lan gợi ý gì về cách diễn giải cụm này?", "options": ["Chắc chắn đó là một chuỗi lây dài qua nhiều thế hệ", "Có thể đó là một sự kiện siêu lây lan, không phải chuỗi", "Cụm đó chỉ là sai lệch do cách chọn mẫu xét nghiệm", "Cụm đó chứng minh chất lượng điều trị tại chỗ kém"], "answer": 1, "explain": "Chuỗi lây truyền và sự kiện đơn lẻ đòi hỏi can thiệp khác nhau: điều tra người tiếp xúc của một ca chỉ điểm so với xử lý lây truyền kéo dài tại chỗ."},
 {"q": "Câu hỏi nào kiểm chứng việc kết hợp dữ liệu di truyền với dữ liệu vị trí?", "options": ["Số ca bệnh trong vùng có tăng theo từng năm hay không", "Ca bệnh ở gần nhau có chủng giống nhau về di truyền không", "Số cụm tìm được có vượt quá con số dự kiến hay không", "Dòng vi khuẩn chiếm ưu thế có giống với nước láng giềng không"], "answer": 1, "explain": "Ở nơi hai yếu tố đi cùng nhau, lây truyền tại chỗ là khả dĩ; ở nơi không, cụm có thể đi theo một mạng lưới xã hội."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Cụm lây truyền", "back": "Nhóm các chủng nằm trong một khoảng cách di truyền xác định. Đây là đặc tính của bộ dữ liệu và của ngưỡng, không phải của vi khuẩn."},
 {"front": "Tỷ lệ tạo cụm", "back": "Phần ca bệnh nằm trong bất kỳ cụm nào, dùng làm chỉ dấu thay thế cho lây truyền gần đây. Phụ thuộc mạnh vào tỷ lệ lấy mẫu."},
 {"front": "Tỷ lệ lấy mẫu", "back": "Tỷ lệ ca bệnh được giải trình tự. Chỉ giải trình tự một nửa số ca thì bỏ sót một nửa số liên hệ, làm giảm tỷ lệ tạo cụm mà lây truyền không thay đổi."},
 {"front": "Siêu lây lan", "back": "Phần lớn ca nhiễm thứ phát đến từ một tỷ lệ nhỏ người có khả năng lây nhiễm, trong khi phần lớn người bệnh không lây cho ai."},
 {"front": "Ổ siêu lây lan", "back": "Bối cảnh trong đó một người có khả năng lây nhiễm cao gặp một mạng lưới người tiếp xúc có tính cảm nhiễm cao bất thường; được đề xuất là trọng tâm can thiệp."}
]
```

## Đọc thêm

- Lan Y và cộng sự. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094)
- Brown TS và cộng sự. Understanding and exploiting superspreading to disrupt Mycobacterium tuberculosis transmission. *Lancet Infect Dis* 2026. [PMID 42134384](https://pubmed.ncbi.nlm.nih.gov/42134384/) · [DOI](https://doi.org/10.1016/S1473-3099%2826%2900168-4)
