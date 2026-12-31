# Kết hợp dữ liệu hệ gen với dữ liệu tiếp xúc

> Hai bộ dữ liệu trả lời hai nửa khác nhau của cùng câu hỏi, thường được lưu ở hai nơi khác nhau.

**Giai đoạn:** 06 Dịch tễ học phân tử và lây truyền
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 06-06
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Phòng xét nghiệm gửi sang một cụm. Nhóm hiện trường gửi sang một danh sách người tiếp xúc. Hai thứ đến riêng rẽ, thường cách nhau nhiều tuần, và không ai chịu trách nhiệm ghép chúng lại.

Dữ liệu hệ gen và dữ liệu tiếp xúc trả lời hai nửa khác nhau của cùng một câu hỏi. Khi dùng riêng rẽ, mỗi loại dữ liệu đều gây hiểu sai theo một cách có thể dự đoán.

## Khái niệm

### Mỗi nguồn dữ liệu đóng góp gì

| Nguồn | Điểm mạnh | Kiểu sai lầm đặc trưng |
| --- | --- | --- |
| Hệ gen | cho biết ca nhiễm nào có liên quan, loại trừ ca không liên quan | không nói được ai gặp ai, và không nói được chiều lây truyền |
| Tiếp xúc | cho biết ai gặp ai, vào lúc nào | mặc định rằng có tiếp xúc là có lây truyền |

**Liên hệ di truyền mà không có tiếp xúc** nghĩa là có một trung gian chưa được lấy mẫu, một mối tiếp xúc không ai khai báo, hoặc một bối cảnh chung mà cả hai người bệnh đều không nghĩ đến việc nhắc tới. **Tiếp xúc mà không có liên hệ di truyền** nghĩa là tiếp xúc đó không dẫn đến lây truyền, và điều này cũng hữu ích: nó dừng cuộc điều tra khỏi đi tiếp theo hướng đó.

### Bốn tổ hợp và ý nghĩa của từng tổ hợp

| | Có liên hệ di truyền | Không có liên hệ di truyền |
| --- | --- | --- |
| **Có tiếp xúc đã biết** | bằng chứng mạnh nhất về lây truyền | tiếp xúc này không gây lây truyền; tìm hướng khác |
| **Không có tiếp xúc đã biết** | thiếu mắt xích: ca chưa lấy mẫu hoặc bối cảnh chưa khai báo | các ca nhiễm không liên quan |

Chỉ ô trên bên trái ủng hộ một khẳng định về lây truyền, và ngay cả ở đó chiều lây truyền vẫn chưa rõ.

```media
{"items": [{"kind": "image", "src": "media/cluster-investigation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "Điều tra một cụm bằng ba nguồn dữ liệu: di truyền (A), quan hệ tiếp xúc (B) và thời gian (C)", "note": "Hình A cho biết chủng nào gần nhau. Hình B cho biết ai cùng nhà hoặc cùng đến một quán rượu. Hình C cho biết ai có triệu chứng và còn khả năng lây vào lúc nào. Người bệnh P076 ở trung tâm của cả ba nguồn, và đó là lý do kết luận trở nên vững hơn.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 5. CC BY 4.0.", "w": 627, "h": 489}]}
```

### Kiểm chứng giả định về hộ gia đình

Thuần tập Lima mô tả trong bài 06-06 là ví dụ rõ nhất về việc kết hợp hai nguồn dữ liệu. Các ca chỉ điểm và người tiếp xúc trong hộ được theo dõi một năm và các chủng được giải trình tự; **109 trong 175 cặp (62%) có liên hệ di truyền** ở ngưỡng từ 12 SNP trở xuống. Phần tổng quan hệ thống (systematic review) kèm theo trên 22 nghiên cứu bao phủ các nơi có tỷ lệ mắc từ 6,7 đến 845 trên 100.000 người-năm và ghi nhận tỷ lệ liên hệ từ 61% trở lên ở mọi nơi có tỷ lệ mắc từ 250 trên 100.000 trở xuống, còn vùng gánh nặng cao thì dao động nhiều hơn hẳn ([Huang 2026](https://doi.org/10.1093/ije/dyag042)).

Nhận định về phương pháp có thể khái quát: ở nơi người tiếp xúc cũng có thể nhiễm từ cộng đồng, việc mặc định lây truyền trong hộ gây ra sai lệch phân loại, và sai lệch đó kéo kết quả các nghiên cứu về can thiệp dự phòng về phía không có tác dụng, làm những hiệu quả thật trông nhỏ đi.

### Bổ sung yếu tố địa điểm

Vị trí là nguồn dữ liệu thứ ba, và ngày càng được sử dụng. Một tổng quan phạm vi tìm thấy 142 nghiên cứu từ 1994 đến 2024 kết hợp di truyền học tác nhân gây bệnh với dữ liệu vị trí, trong đó giải trình tự hệ gen đã thay thế phần lớn các phương pháp định type độ phân giải thấp từ năm 2020 ([Lan 2025](https://doi.org/10.1016/j.lanmic.2025.101094)). Những câu hỏi mà các nghiên cứu đó đặt ra, liệt kê trong bài 06-05, là khuôn mẫu cho một cuộc điều tra: các ca bệnh ở đâu, các cụm có tập trung về không gian không, điều gì giải thích sự tập trung đó, và khoảng cách không gian có đi cùng mức giống nhau về di truyền không.

Ở nơi khoảng cách không gian và mức giống nhau về di truyền cùng chiều, cách giải thích theo khu dân cư là hợp lý. Ở nơi một cụm chặt về di truyền nhưng phân tán về không gian, mối liên hệ nhiều khả năng là một mạng lưới xã hội, một nơi làm việc, một tuyến đi lại hoặc một cơ sở y tế, và việc điều tra người tiếp xúc cần hướng theo đó.

### Để làm được trong thực tế

- **Thống nhất quy trình trước khi cụm xuất hiện.** Ai được báo, ai phỏng vấn, ngưỡng là bao nhiêu, và ai giữ bộ dữ liệu đã ghép.
- **Phỏng vấn khi đã có kết quả hệ gen trong tay.** Một điều tra viên được cho biết "ba ca này có liên hệ di truyền" sẽ hỏi khác hẳn so với người làm việc trong tình trạng không biết gì.
- **Ghi lại các bối cảnh, không chỉ tên người.** Một quán ăn, một phòng chờ khám hay một tuyến xe buýt chung sẽ không xuất hiện trong danh sách người tiếp xúc trong hộ.
- **Bảo vệ danh tính.** Dữ liệu hệ gen, tiếp xúc và vị trí ghép lại trên một chủng hiếm có thể nhận diện được một cá nhân, đây là vấn đề riêng tư đã bàn trong bài 04-12.

### Khi nguồn dữ liệu thứ hai là sàng lọc chủ động

Dữ liệu tiếp xúc không phải nguồn duy nhất ghép được với dữ liệu hệ gen. Trong nghiên cứu tại Brazil nêu ở bài 06-06, nguồn thứ hai là một chương trình sàng lọc có hệ thống trong ba trại giam lớn nhất của bang, nơi mọi người bị giam đều được hỏi triệu chứng theo bộ câu hỏi chuẩn, chụp X quang ngực và xét nghiệm đờm bằng Xpert MTB/RIF, không phụ thuộc vào việc họ có triệu chứng hay không ([da Silva và cộng sự 2026](https://doi.org/10.1016/j.lanmic.2026.101407)).

Cách thiết kế này giải quyết một vấn đề cụ thể. Nếu chỉ dựa vào ca bệnh phát hiện thụ động, nhóm không triệu chứng gần như không xuất hiện trong dữ liệu, vì người không triệu chứng không đi khám. Khi đó, mọi so sánh giữa hai nhóm đều chịu sai lệch do cách chẩn đoán. Vì vậy, nhóm tác giả giới hạn phép so sánh trong số 505 người được phát hiện bằng sàng lọc chủ động, chứ không dùng toàn bộ 2.362 chủng.

Ghép hai nguồn dữ liệu cũng cho thấy quan hệ giữa trại giam và cộng đồng. Chủng của người đang bị giam và của người ngoài cộng đồng nằm xen kẽ nhau trên cây phát sinh chủng loại chứ không tách thành nhánh riêng. Tỷ lệ nằm trong cụm là 83,8 phần trăm ở người đang bị giam, 75,9 phần trăm ở người từng bị giam và 71,1 phần trăm ở người chưa từng bị giam. Tiền sử giam giữ là yếu tố dự báo mạnh cho mức thành công lan truyền của chủng, còn tình trạng triệu chứng thì không.

## Trong thực tế

Một cụm gồm năm chủng, tất cả trong vòng 4 SNP, trải trên ba quận. Điều tra người tiếp xúc không tìm thấy mối liên hệ nào giữa các người bệnh.

Phân tán về không gian nhưng chặt về di truyền thì hướng ra khỏi giả thuyết lây truyền theo khu dân cư. Cần hỏi năm người bệnh này có điểm chung nào mà danh sách người tiếp xúc trong hộ không ghi nhận: cùng một nơi làm việc, cùng một đơn vị chạy thận, cùng một trại giam ở những thời điểm khác nhau, cùng một tuyến đi lại. Kết quả hệ gen đã cho biết có tồn tại một mối liên hệ; nhiệm vụ của nó bây giờ là nói với nhóm hiện trường rằng mối liên hệ đó đáng để tìm.

## Ý chính

- Dữ liệu hệ gen cho biết ca nhiễm nào có liên quan; dữ liệu tiếp xúc cho biết ai gặp ai. Không loại nào trả lời được câu hỏi của loại kia.
- Có bốn tổ hợp giữa liên hệ di truyền và tiếp xúc đã biết, và chỉ một tổ hợp ủng hộ khẳng định về lây truyền.
- Trong thuần tập Lima, 62% cặp ca chỉ điểm và người tiếp xúc trong hộ có liên hệ di truyền; mặc định rằng tất cả đều có sẽ kéo kết quả nghiên cứu can thiệp về phía không có tác dụng.
- Tỷ lệ liên hệ từ 61% trở lên ở nơi tỷ lệ mắc từ 250 trên 100.000 trở xuống, và dao động nhiều hơn hẳn ở vùng gánh nặng cao.
- Một cụm chặt về di truyền nhưng phân tán về không gian hướng đến một bối cảnh chung chứ không phải một khu dân cư.
- Sàng lọc chủ động không phụ thuộc triệu chứng là nguồn dữ liệu thứ hai cho phép so sánh các nhóm mà cách chẩn đoán thụ động không tạo ra được.

## Tự kiểm tra

```quiz
[
 {"q": "Có liên hệ di truyền nhưng điều tra người tiếp xúc không tìm thấy mối tiếp xúc nào. Điều đó nghĩa là gì?", "options": ["Kết quả di truyền sai, vì không có tiếp xúc thì không thể lây", "Có thể còn ca chưa lấy mẫu hoặc tiếp xúc chưa được khai báo", "Hai người bệnh không liên quan và có thể ngừng điều tra", "Đã chứng minh lây trực tiếp, nên không cần điều tra thêm"], "answer": 1, "explain": "Kết quả hệ gen cho nhóm hiện trường biết rằng có một mối liên hệ đáng để tìm."},
 {"q": "Tổ hợp nào ủng hộ một khẳng định về lây truyền?", "options": ["Có tiếp xúc đã biết, không có liên hệ di truyền", "Có liên hệ di truyền và có tiếp xúc đã biết", "Không có cả tiếp xúc lẫn liên hệ di truyền", "Có liên hệ di truyền, không cần biết tiếp xúc"], "answer": 1, "explain": "Ngay cả khi đó, chiều lây truyền vẫn chưa rõ: không nguồn dữ liệu nào cho biết ai lây cho ai."},
 {"q": "Một cụm chặt về di truyền nhưng trải trên ba quận và không có liên hệ hộ gia đình. Cần tìm điều gì?", "options": ["Không cần tìm gì, vì các huyện khác nhau là trùng hợp", "Một bối cảnh chung, như nơi làm việc hay cơ sở y tế", "Lỗi phòng xét nghiệm, vì cụm phải nằm trong một huyện", "Kết quả giải trình tự lần hai của chính các chủng đó"], "answer": 1, "explain": "Những bối cảnh loại này không bao giờ xuất hiện trong danh sách người tiếp xúc trong hộ, nên phải hỏi trực tiếp."},
 {"q": "Vì sao việc mặc định lây truyền trong hộ gia đình gây sai lệch cho các nghiên cứu về can thiệp dự phòng?", "options": ["Nó làm hiệu quả của can thiệp có vẻ lớn hơn thực tế", "Nó tính nhầm ca nhiễm từ cộng đồng, làm mờ hiệu quả", "Nó loại quá nhiều hộ gia đình ra khỏi nghiên cứu", "Nó làm thay đổi kết quả giải trình tự của các chủng"], "answer": 1, "explain": "Khi đó những hiệu quả thật trông nhỏ hơn thực tế. Trong thuần tập Lima, khoảng bốn trong mười cặp không có liên hệ di truyền."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Liên hệ di truyền mà không có tiếp xúc", "back": "Các chủng có liên quan ở những người bệnh không có tiếp xúc đã biết. Cho thấy có ca chưa lấy mẫu, có tiếp xúc chưa khai báo, hoặc một bối cảnh chung mà không ai nhắc tới."},
 {"front": "Tiếp xúc mà không có liên hệ di truyền", "back": "Một mối tiếp xúc đã biết nhưng các chủng không liên quan. Đây là bằng chứng hữu ích rằng tiếp xúc này không gây lây truyền."},
 {"front": "Sai lệch phân loại không phân biệt", "back": "Mặc định có lây truyền ở nơi không có, theo cách không liên quan đến tình trạng phơi nhiễm. Sai lệch này kéo kết quả nghiên cứu can thiệp về phía không có tác dụng."},
 {"front": "Cụm phân tán về không gian", "back": "Cụm chặt về di truyền nhưng người bệnh sống xa nhau, hướng đến một bối cảnh chung hoặc mạng lưới xã hội chứ không phải một khu dân cư."},
 {"front": "Bộ dữ liệu ghép", "back": "Dữ liệu hệ gen, tiếp xúc và vị trí được giữ cùng nhau. Rất mạnh cho điều tra và có thể nhận diện cá nhân, nên cần quy trình quản trị dữ liệu."}
]
```

## Đọc thêm

- Lan Y và cộng sự. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094)
- Huang CC và cộng sự. Quantifying within-household tuberculosis transmission: a systematic review and prospective cohort study. *Int J Epidemiol* 2026. [PMID 41964650](https://pubmed.ncbi.nlm.nih.gov/41964650/) · [DOI](https://doi.org/10.1093/ije/dyag042)
- da Silva KE và cộng sự. Comparison of phylogenetic metrics of transmission between symptomatic and asymptomatic tuberculosis in individuals who were incarcerated in Brazil in 2008-24: a retrospective genomic epidemiology study. *Lancet Microbe* 2026. [PMID 42276094](https://pubmed.ncbi.nlm.nih.gov/42276094/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101407) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482504/)
