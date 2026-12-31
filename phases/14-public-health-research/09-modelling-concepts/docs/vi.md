# Khái niệm về mô hình hóa

> Kết quả của một mô hình xác lập được điều gì, và điều gì chỉ là giả định.

**Giai đoạn:** 14 Y tế công cộng và nghiên cứu
**Loại bài:** Kiến thức
**Bài cần đọc trước:** 14-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Không thể làm nghiên cứu ngẫu nhiên có đối chứng (randomised controlled trial) trên một chiến lược chống lao quốc gia. Quyết định có mở rộng phát hiện ca bệnh chủ động, có thay đổi chính sách điều trị dự phòng hay có mở rộng một xét nghiệm hay không nghĩa là phải dự đoán điều gì sẽ xảy ra, và dự đoán đó đến từ một **mô hình**.

Bài này không nói về cách xây dựng mô hình. Bài này nói về việc biết kết quả của một mô hình xác lập được điều gì và không xác lập được điều gì.

## Khái niệm

### Hai nhóm mô hình

| Loại | Cách hoạt động | Điểm mạnh | Điểm yếu |
| --- | --- | --- | --- |
| **Mô hình ngăn** | Chia quần thể thành các trạng thái (cảm nhiễm, nhiễm, mắc bệnh, được điều trị) và chuyển người giữa các trạng thái theo tốc độ nhất định | Minh bạch, chạy nhanh, ít tham số | Giả định mọi người trong một ngăn đều giống nhau và tiếp xúc ngẫu nhiên |
| **Mô hình tác nhân** | Mô phỏng từng cá nhân và các tương tác của họ | Mô tả được tiếp xúc không đồng nhất, hộ gia đình và hành vi cá nhân | Có yếu tố ngẫu nhiên, khó hiệu chỉnh, tốn nhiều tài nguyên tính toán |

Mô hình ngăn vẫn thường được dùng để định hướng kiểm soát bệnh lao, nhưng **có thể không nắm bắt hết được sự phức tạp và tính không đồng nhất của lây truyền** ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)). Mô hình tác nhân mô phỏng hành vi và tương tác của từng cá nhân, cho thấy bệnh lan ra trong quần thể theo thời gian như thế nào ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)).

Với bệnh lao, sự phân biệt này quan trọng hơn phần lớn các bệnh khác, vì lây truyền tập trung ở một số nơi: hộ gia đình, nơi làm việc, trại giam và một số khu dân cư nhất định. Một mô hình cho quần thể tiếp xúc ngẫu nhiên sẽ ước tính sai tác động của bất kỳ can thiệp nào nhắm vào những nơi đó.

```media
{"items": [{"kind": "image", "src": "media/simple-compartmental-model.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4590968/", "title": "Mô hình ngăn đơn giản nhất về bệnh lao", "note": "Mỗi chữ là một ngăn, mỗi mũi tên là một tốc độ chuyển. Từ chưa nhiễm có hai đường đến lao hoạt động: tiến triển nhanh, hoặc qua giai đoạn nhiễm lao tiềm ẩn. Mô hình này đã bỏ qua tái nhiễm, tự khỏi và tử vong, là những phần mà mô hình thực tế thường có.", "credit": "Zwerling A et al., Adv Med 2015;2015:907267, Figure 1. CC BY 3.0.", "w": 419, "h": 834}]}
```

### Một tổng quan hệ thống (systematic review) về mô hình tác nhân tìm thấy gì

Một tổng quan trên 26 mô hình tác nhân, mô hình cá thể và mô hình vi mô về lây truyền cho thấy ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)):

| Đặc điểm | Bao nhiêu trong 26 |
| --- | --- |
| Có áp dụng một dạng tiếp xúc xã hội không đồng nhất | 15 |
| Có đưa cấu trúc hộ gia đình vào một cách tường minh | 8 |
| Dùng số liệu tiếp xúc riêng cho từng bối cảnh | 2 |
| Công bố mã nguồn truy cập được | 8 |
| Thẩm định các tham số đã hiệu chỉnh trên bộ số liệu độc lập | **1** |

Dòng cuối là dòng cần nhớ. Các kỹ thuật hiệu chỉnh được dùng phổ biến để ước lượng tham số tự do, nhưng **chỉ một trong 26 nghiên cứu báo cáo có thẩm định các tham số đó trên một bộ số liệu độc lập** ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)). Một mô hình được hiệu chỉnh theo số liệu mà chưa bao giờ được kiểm tra trên số liệu khác thì mới chỉ được khớp, chưa được thẩm định.

Một số mô hình còn thiếu cấu trúc không gian hoặc đánh giá kinh tế, và bài tổng quan khuyến nghị **chia sẻ mã nguồn mở và báo cáo theo chuẩn** để nâng độ tin cậy ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)). Các thách thức của mô hình tác nhân được nêu tên là tính ngẫu nhiên, việc hiệu chỉnh tham số và chi phí tính toán cao.

### Mô hình hóa kháng thuốc

Một tổng quan thứ hai xem xét các mô hình toán học về vi khuẩn lao kháng thuốc và cách chúng xử lý **tính không đồng nhất của vi khuẩn** ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).

Phần lớn mô hình xét nhiều nhóm kháng kháng sinh (17 mô hình), trong khi sáu mô hình có đưa vào tính không đồng nhất trong các quần thể cùng kháng một kháng sinh, thường được biểu diễn bằng **các giá trị thích nghi khác nhau cho vi khuẩn cùng kháng một kháng sinh (61%, n = 14)** ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).

Có hai phát hiện quan trọng khi đọc bất kỳ mô hình nào thuộc loại này:

- **Phần lớn mô hình thiếu tính không đồng nhất của vi khuẩn**, điều này cho thấy có thể đã bỏ sót những tác động tiến hóa quan trọng ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).
- **Mọi mô hình đều đưa kháng thuốc vào dưới dạng một số ít ngăn rời rạc, không có phân bố gần liên tục.** Về mặt sinh học, kháng thuốc tồn tại trên một phổ liên tục, với các chủng có nồng độ ức chế tối thiểu trải rộng, dù chẩn đoán và điều trị phân loại chúng thành các giá trị rời rạc ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)). Mô hình hóa kháng thuốc ở nhiều mức nhỏ hơn sẽ gần với sinh học hơn.

Điểm này nối thẳng với bài 05-02. Phân bố nồng độ ức chế tối thiểu (minimum inhibitory concentration) là liên tục, nồng độ tới hạn (critical concentration) áp một ranh giới nhị phân lên đó, và các mô hình kế thừa ranh giới nhị phân từ xét nghiệm chứ không phải từ sinh học.

Bài tổng quan cũng nêu một ví dụ mà tính không đồng nhất làm thay đổi kết luận: một mô hình cho thấy đáp ứng miễn dịch yếu hơn với nhiễm chủng kháng thuốc có mức thích nghi cao dẫn đến tỷ lệ lao kháng thuốc cao hơn ở cả quần thể nhiễm HIV và không nhiễm HIV, một kết quả chỉ có được khi đưa tính không đồng nhất của vi khuẩn vào mô hình ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).

### Ước tính ở cấp dưới quốc gia

Các chương trình cần con số ở cấp huyện, và các ước tính gánh nặng bệnh đáng tin cậy ở cấp dưới quốc gia thì **khó có được, nhất là ở cấp huyện, cộng đồng hoặc phường xã** ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)). Đã có vài cách tiếp cận mô hình hóa, nhưng việc kiểm chứng độ chính xác và đưa chúng vào thực tế lập kế hoạch vẫn khó.

Lập luận được đưa ra mang tính thực tế: dù còn lo ngại về độ chính xác, các mô hình cấp dưới quốc gia vẫn giúp ích cho **nhắm mục tiêu theo không gian**, tức chỉ ra những khu vực cần được chương trình quan tâm hơn, và cho **học hỏi từ thực tiễn chương trình**, tức hiểu được hiệu quả của can thiệp. Dùng chúng nhiều hơn có thể cải thiện cả độ chính xác lẫn tính hữu ích theo thời gian, **nếu các ước tính được so sánh một cách có hệ thống với số liệu của chương trình** ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)).

Mệnh đề điều kiện đó chính là toàn bộ lập luận. Một mô hình được dùng mà không bao giờ được kiểm chứng thì không tốt lên.

### Đọc một bài báo về mô hình hóa

1. Mô hình ngăn hay mô hình tác nhân, và câu hỏi có phụ thuộc vào tính không đồng nhất không?
2. Những gì đã được hiệu chỉnh, và có gì được thẩm định trên số liệu độc lập không?
3. Có mô tả cấu trúc hộ gia đình hay bối cảnh không, và dùng số liệu tiếp xúc nào?
4. Với kháng thuốc: dùng ngăn rời rạc hay phân bố, và mức thích nghi có được thay đổi không?
5. Mã nguồn có công khai không?
6. Kết luận nào đến từ số liệu và kết luận nào đến từ một giả định?

## Trong thực tế

Một mô hình dự đoán rằng mở rộng một xét nghiệm mới sẽ giảm 20% số mới mắc trong mười năm.

Con số đó phụ thuộc vào các giả định về bao nhiêu người tiếp cận được xét nghiệm, lây truyền phân bố ra sao, và điều gì xảy ra với những người mà xét nghiệm vẫn bỏ sót. Nếu mô hình cho quần thể tiếp xúc ngẫu nhiên thì lợi ích của việc nhắm vào những nơi lây truyền nhiều sẽ bị ước tính sai. Nếu mô hình được hiệu chỉnh trên đúng bộ số liệu mà giờ nó được yêu cầu dự đoán, thì nó chưa được kiểm chứng. Câu hỏi hữu ích là con số 20% nhạy nhất với giả định nào.

## Ý chính

- Mô hình ngăn minh bạch nhưng giả định tiếp xúc ngẫu nhiên; mô hình tác nhân mô tả được tính không đồng nhất nhưng đánh đổi bằng độ phức tạp và thời gian tính toán.
- Trong một tổng quan 26 mô hình tác nhân về bệnh lao, 15 mô hình có tiếp xúc không đồng nhất, 8 có cấu trúc hộ gia đình, 8 chia sẻ mã nguồn, và chỉ 1 thẩm định tham số đã hiệu chỉnh trên số liệu độc lập.
- Phần lớn mô hình về kháng thuốc thiếu tính không đồng nhất của vi khuẩn, nên có thể bỏ sót các tác động tiến hóa.
- Mọi mô hình như vậy đều xem kháng thuốc là các ngăn rời rạc, kế thừa ranh giới nhị phân từ xét nghiệm chứ không phải từ sinh học vốn liên tục.
- Ước tính ở cấp dưới quốc gia hữu ích cho nhắm mục tiêu theo không gian và học hỏi từ thực tiễn chương trình, nhưng chỉ tốt lên nếu được so sánh có hệ thống với số liệu chương trình.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao sự phân biệt giữa mô hình ngăn và mô hình tác nhân lại đặc biệt quan trọng với bệnh lao?", "options": ["Vì bệnh lao lây ngẫu nhiên và đều khắp trong dân số", "Vì lây truyền tập trung ở một số nơi, không ngẫu nhiên", "Vì mô hình tác nhân luôn cho kết quả sai với bệnh mạn", "Vì mô hình ngăn không đưa được điều trị vào tính toán"], "answer": 1, "explain": "Cấu trúc tiếp xúc chính là thứ quyết định tác động của một can thiệp có nhắm mục tiêu. Đó là hộ gia đình, nơi làm việc, trại giam và một số khu dân cư; giả định tiếp xúc ngẫu nhiên sẽ ước tính sai các can thiệp có nhắm mục tiêu."},
 {"q": "Khoảng trống đáng chú ý nhất trong tổng quan 26 mô hình tác nhân là gì?", "options": ["Không mô hình nào dùng cấu trúc hộ gia đình", "Chỉ một mô hình được thẩm định bằng số liệu độc lập", "Không mô hình nào được công bố trên tạp chí", "Tất cả đều không công khai mã nguồn và số liệu đầu vào"], "answer": 1, "explain": "Một mô hình được hiệu chỉnh theo số liệu mà chưa kiểm tra trên số liệu khác thì mới chỉ được khớp, chưa được thẩm định."},
 {"q": "Vì sao mô hình hóa kháng thuốc bằng các ngăn rời rạc là một sự đơn giản hóa?", "options": ["Vì kháng thuốc thực ra không tồn tại trong tự nhiên", "Vì kháng thuốc là một phổ MIC liên tục", "Vì ngăn rời rạc chính xác hơn so với thực tế", "Vì kháng thuốc luôn là hoàn toàn ở mọi nồng độ"], "answer": 1, "explain": "Các mô hình kế thừa ranh giới nhị phân từ nồng độ tới hạn (critical concentration) ở bài 05-02. Cách phân loại rời rạc đến từ chẩn đoán và điều trị, không phải từ sinh học. MIC là nồng độ ức chế tối thiểu (minimum inhibitory concentration)."},
 {"q": "Với điều kiện nào thì các mô hình cấp dưới quốc gia trở nên chính xác hơn theo thời gian?", "options": ["Tự động, khi khả năng tính toán của máy tốt lên", "Nếu được đối chiếu đều đặn với số liệu chương trình", "Nếu được dùng ít hơn, chỉ ở những tỉnh lớn", "Chỉ khi có điều tra tỷ lệ hiện mắc toàn quốc"], "answer": 1, "explain": "Một mô hình được dùng mà không bao giờ được kiểm chứng thì không tốt lên."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Mô hình ngăn", "back": "Chia quần thể thành các trạng thái và chuyển người giữa chúng theo tốc độ nhất định. Minh bạch và nhanh, nhưng giả định mọi người trong một ngăn đều giống nhau và tiếp xúc ngẫu nhiên."},
 {"front": "Mô hình tác nhân", "back": "Mô phỏng từng cá nhân và tương tác của họ, mô tả được tiếp xúc không đồng nhất và hộ gia đình. Có yếu tố ngẫu nhiên, khó hiệu chỉnh, tốn tài nguyên tính toán."},
 {"front": "Hiệu chỉnh và thẩm định", "back": "Hiệu chỉnh là khớp tham số tự do với số liệu; thẩm định là kiểm tra chúng trên số liệu độc lập. Chỉ 1 trong 26 mô hình được rà soát báo cáo có làm việc thứ hai."},
 {"front": "Tính không đồng nhất của vi khuẩn trong mô hình", "back": "Phân biệt các vi khuẩn ở cùng mức kháng thuốc, thường theo giá trị thích nghi. Phần lớn mô hình kháng thuốc thiếu điều này, nên có thể bỏ sót tác động tiến hóa."},
 {"front": "Nhắm mục tiêu theo không gian", "back": "Dùng ước tính cấp dưới quốc gia để xác định khu vực cần chương trình quan tâm hơn. Hữu ích dù còn lo ngại về độ chính xác, nếu ước tính được đối chiếu với số liệu chương trình."}
]
```

## Đọc thêm

- Bui VL và cộng sự. Agent-based modelling of Mycobacterium tuberculosis transmission: a systematic review. *BMC Infect Dis* 2024 (đính chính: BMC Infect Dis. 2026 Mar 24;26(1):613). [PMID 39643867](https://pubmed.ncbi.nlm.nih.gov/39643867/) · [DOI](https://doi.org/10.1186/s12879-024-10245-y)
- Fuller NM và cộng sự. Mathematical models of drug-resistant tuberculosis lack bacterial heterogeneity: A systematic review. *PLoS Pathog* 2024. [PMID 38598556](https://pubmed.ncbi.nlm.nih.gov/38598556/) · [DOI](https://doi.org/10.1371/journal.ppat.1011574)
