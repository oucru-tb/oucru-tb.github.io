# Đoạn đọc dài, lắp ráp và hệ gen toàn loài

> Tất cả những gì một hệ gen tham chiếu không cho bạn thấy, và vì sao các con số không khớp nhau.

**Giai đoạn:** 07 Hệ gen học nâng cao và công cụ dựa trên dữ liệu
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 04-07
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Mọi phân tích ở giai đoạn 04 đều ánh xạ đoạn đọc lên H37Rv, một chủng phòng xét nghiệm phân lập từ năm 1905. Bất cứ thứ gì một chủng lâm sàng mang mà H37Rv không có đều vô hình với cách làm đó, và bất cứ thứ gì H37Rv có mà chủng đó thiếu lại hiện ra như vùng không có độ phủ chứ không như một đoạn mất thật.

Đoạn đọc dài và hệ gen toàn loài là hai lối ra.

## Khái niệm

### Đoạn đọc dài bổ sung được gì

Đoạn đọc ngắn không vượt qua được một vùng lặp dài hơn chính nó. Đó là lý do các gen PE/PPE, trình tự chèn và các sắp xếp lại cấu trúc là những phần hệ gen mà quy trình đoạn đọc ngắn phải che đi (bài 04-07). Đoạn đọc dài vượt qua được chúng, và điều đó mở ra hai khả năng:

- **Lắp ráp từ đầu**: dựng hệ gen từ chính các đoạn đọc thay vì đặt chúng lên một trình tự tham chiếu, nhờ vậy thu lại được trình tự không có trong H37Rv.
- **Xác định biến thể cấu trúc**: thấy trực tiếp các đoạn mất, đoạn chèn và đoạn đảo lớn thay vì suy ra từ độ phủ.

### Hệ gen toàn loài là gì

Hệ gen toàn loài là toàn bộ vốn gen của tất cả các thành viên đã được giải trình tự của một loài, chia theo mức độ phổ biến của từng gen:

| Phần | Định nghĩa |
| --- | --- |
| Lõi | Có ở gần như mọi chủng; là các chức năng thiết yếu |
| Lõi mở rộng | Có ở ít nhất 95% số chủng |
| Phụ trợ | Chỉ có ở một phần số chủng, thường đặc trưng cho dòng, giới hạn theo địa lý, hoặc liên quan đến kháng thuốc và độc lực |

Một bài tổng quan về hệ gen toàn loài của *M. tuberculosis* mô tả **cấu trúc rất bảo tồn**, với ước tính hệ gen lõi dao động từ **1.166 đến 3.767 gen** tùy ngưỡng và phương pháp ([Negrete-Paz 2025](https://doi.org/10.3389/fmicb.2025.1695567)). Khoảng dao động đó hơn ba lần, và lý do mới là điều đáng chú ý.

```media
{"items": [{"kind": "image", "src": "media/pangenome-core-accessory.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/", "title": "Hệ gen toàn loài của M. tuberculosis: phần lõi chung và phần phụ của từng chủng", "note": "Phần lõi là các gen mà mọi chủng đều có. Mỗi cánh là phần gen phụ của một chủng. Khi thêm chủng mới, phần phụ có thể tăng lên. Các hình xung quanh là những lĩnh vực có thể ứng dụng.", "credit": "Negrete-Paz AM et al., Front Microbiol 2025;16:1695567, Figure 2. CC BY 4.0.", "w": 1400, "h": 1090}]}
```

### Vì sao các ước tính không thống nhất

Bài tổng quan quy sự bất đồng về việc hệ gen toàn loài là mở hay đóng chủ yếu cho **phương pháp chứ không phải sinh học**: khác nhau về quy trình phân tích (Roary, BPGA, Panaroo), về tiêu chí xếp vào lõi (có mặt ở 95% đến 100%), và về thành phần bộ dữ liệu.

Các thiên lệch của từng quy trình rất cụ thể và đáng tham khảo:

| Quy trình | Thiên lệch đặc trưng |
| --- | --- |
| Roary | Ngưỡng tương đồng chặt làm phân mảnh các họ gen lặp, khiến phần phụ trợ bị phóng đại |
| BPGA | Thuật toán gom nhóm có thể gộp nhầm các thành viên PE/PPE vốn khác biệt |
| Panaroo | Hiệu chỉnh lỗi nghiêm ngặt giảm dương tính giả nhưng có thể loại bỏ cả biến thể hiếm có thật ở một quần thể dòng vô tính cao |

Với một tác nhân dòng vô tính như *M. tuberculosis*, điểm cuối cùng mới là điều nghiêm trọng: chính thao tác hiệu chỉnh được thiết kế để làm sạch những hệ gen toàn loài nhiễu lại có thể xóa đi phần biến dị hiếm có thật mà một loài dòng vô tính sở hữu.

Bài đọc này áp dụng rộng hơn phạm vi hệ gen toàn loài. **Khi hai bài báo đưa ra hai con số khác nhau cho cùng một đại lượng, hãy kiểm tra xem họ có dùng cùng quy trình và cùng ngưỡng hay không trước khi kết luận rằng họ bất đồng về sinh học.**

### Hệ gen toàn loài được dùng vào việc gì

Bài tổng quan nêu ba hướng ứng dụng đã cho thấy giá trị thật: dịch tễ học phân tử, dự đoán kháng thuốc, và lập hồ sơ độc lực. Điểm chung là mỗi hướng đều phụ thuộc vào trình tự mà một chủng tham chiếu đơn lẻ không chứa. Nhóm tác giả mô tả xu hướng chuyển sang các cách tiếp cận bao hàm tính đa dạng, và nêu việc tích hợp học máy cùng chuẩn hóa quy trình phân tích là các ưu tiên.

Chuẩn hóa là điều đáng theo dõi. Chừng nào quy trình và ngưỡng chưa thống nhất, kích thước hệ gen toàn loài từ các nghiên cứu khác nhau vẫn không so sánh được với nhau.

### Hệ gen lõi và hệ gen phụ của phức hợp lao, với con số

Khái niệm pangenome chỉ có ích khi đi kèm con số cụ thể, và chính các con số đó lại phụ thuộc nhiều vào cách lắp ráp và cách phân tích. Một nghiên cứu dùng bộ dữ liệu đã được chọn lọc kỹ cho thấy rõ điều này ([Behruznia và cộng sự 2025](https://doi.org/10.7554/eLife.97870)).

Nhóm nghiên cứu gộp 339 hệ gen đóng, bao phủ mọi lineage đã biết của phức hợp *M. tuberculosis* trừ lineage 10, trong đó có 11 hệ gen do chính họ giải trình tự để bổ sung các phân nhóm còn thiếu đại diện. Mỗi hệ gen trung bình có 3.950 gen mã hóa protein.

Kết quả: pangenome gồm **4.118 gen, với 3.638 gen lõi và 480 gen phụ**, tức là một pangenome nhỏ và đóng. Nhưng con số này chưa đúng. Khi đối chiếu từng gen với hệ gen tham chiếu H37Rv, nhóm nghiên cứu phát hiện 86 gen bị xếp nhầm vào nhóm gen phụ do khâu chú giải cắt một gen thành nhiều mảnh. Sau khi sửa, hệ gen phụ giảm từ 480 xuống **394 gen, tức giảm gần 20 phần trăm**. Đáng chú ý, một nửa số gen thuộc nhóm hiếm nhất, gặp ở dưới 15 phần trăm số chủng, thực ra là gen lõi bị cắt nhầm.

Đây là điều quan trọng nhất của bài báo đối với người đọc. Một nghiên cứu trước đó cho thấy ước lượng hệ gen phụ của phức hợp lao dao động từ 314 tới 2.951 gen, chỉ tùy theo chất lượng bản lắp ráp, phần mềm và tham số. **Khoảng dao động gần mười lần đó phản ánh phương pháp chứ không phản ánh sinh học.**

Nguyên nhân chính là các vùng lặp. Khoảng 10 phần trăm trình tự mã hóa của phức hợp lao thuộc họ gen PE và PPE, vốn lặp và đa hình, nên bản lắp ráp từ đọc ngắn hay bị đứt đoạn ở đó, làm gen bị đếm thành thiếu và pangenome bị thổi phồng. Đây chính là lý do đọc dài có vai trò trong câu hỏi này.

Khi phân tích bằng cách tiếp cận đồ thị, bao gồm cả vùng không mã hóa, tỷ lệ thuộc phần phụ tăng lên khoảng 22 phần trăm, nghĩa là còn biến dị nằm ngoài vùng mã hóa mà cách phân tích theo gen không thấy được.

## Trong thực tế

Một bài báo cho rằng hệ gen lõi của *M. tuberculosis* có 1.200 gen. Một bài khác cho rằng 3.700.

Trước khi coi đây là một tranh luận khoa học, hãy xem phần phương pháp: quy trình nào, ngưỡng có mặt bao nhiêu, bao nhiêu chủng và thuộc những dòng nào. Ngưỡng 95% trên một bộ sưu tập toàn cầu đa dạng và ngưỡng 100% trên một bộ sưu tập trong một vùng sẽ không cho cùng câu trả lời, và không con số nào sai. Câu hỏi hữu ích là định nghĩa nào phù hợp với phân tích của chính mình, không phải bài nào đúng.

## Ý chính

- Ánh xạ lên H37Rv che mất mọi thứ một chủng lâm sàng mang mà chủng tham chiếu không có; đoạn đọc dài và hệ gen toàn loài là hai lối đi vòng qua điều đó.
- Đoạn đọc dài vượt qua vùng lặp, cho phép lắp ráp từ đầu và xác định trực tiếp biến thể cấu trúc.
- Hệ gen toàn loài chia gen thành phần lõi, lõi mở rộng (ít nhất 95% số chủng) và phụ trợ.
- Ước tính hệ gen lõi của *M. tuberculosis* dao động từ 1.166 đến 3.767 gen, và bất đồng đó thuộc về phương pháp, không phải sinh học.
- Roary, BPGA và Panaroo đều có thiên lệch đặc trưng, nên kích thước hệ gen toàn loài không so sánh được giữa các nghiên cứu cho tới khi quy trình được chuẩn hóa.
- Phức hợp lao có pangenome nhỏ và đóng, với khoảng 3.600 gen lõi và chỉ khoảng 400 gen phụ sau khi sửa lỗi chú giải.
- Ước lượng hệ gen phụ từng dao động từ 314 tới 2.951 gen chỉ vì khác nhau về cách lắp ráp và phần mềm, nên con số phải đi kèm phương pháp.

## Tự kiểm tra

```quiz
[
 {"q": "Vì sao đoạn đọc dài quan trọng với các gen PE/PPE và trình tự chèn?", "options": ["Chúng chính xác hơn trên từng base, nên ít biến thể giả hơn", "Chúng vượt qua trọn vùng lặp, điều đoạn đọc ngắn không làm được", "Chúng rẻ hơn, nên có thể đọc các vùng này nhiều lần", "Chúng tự nhận ra đột biến kháng mà không cần danh mục"], "answer": 1, "explain": "Quy trình đoạn đọc ngắn che các vùng này, nên chúng vô hình trong một phân tích tiêu chuẩn. Nhờ vậy có thể lắp ráp từ đầu và xác định trực tiếp biến thể cấu trúc."},
 {"q": "Ước tính hệ gen lõi dao động từ 1.166 đến 3.767 gen. Điều gì giải thích khoảng dao động này?", "options": ["Khác biệt sinh học thật giữa các bộ sưu tập chủng", "Khác biệt về quy trình, ngưỡng và bộ dữ liệu được dùng", "Lỗi giải trình tự tích lũy ở những nghiên cứu cũ", "Một số nghiên cứu đưa nhầm loài NTM vào phân tích"], "answer": 1, "explain": "Bài tổng quan quy tranh luận mở hay đóng chủ yếu cho phương pháp chứ không phải sinh học."},
 {"q": "Thiên lệch của quy trình nào nghiêm trọng nhất với một tác nhân dòng vô tính như M. tuberculosis?", "options": ["Roary phân mảnh các họ gen lặp thành nhiều gen nhỏ, gây đếm thừa", "Panaroo hiệu chỉnh quá mức, loại cả biến thể hiếm có thật", "BPGA gộp nhầm nhiều thành viên PE/PPE thành một gen", "Không có sai lệch nào đáng kể đối với loài đơn dòng"], "answer": 1, "explain": "Thao tác hiệu chỉnh nhằm làm sạch hệ gen toàn loài nhiễu có thể xóa đi phần biến dị hiếm có thật của một loài dòng vô tính."},
 {"q": "Hai bài báo đưa ra kích thước hệ gen lõi khác nhau. Việc đầu tiên cần kiểm tra là gì?", "options": ["Tạp chí nào uy tín hơn và có chỉ số ảnh hưởng cao hơn", "Quy trình, ngưỡng có mặt, số chủng và dòng đã dùng", "Bài nào mới hơn, vì số liệu mới luôn chính xác hơn", "Các tác giả có nhắc tới nhau trong phần bàn luận không"], "answer": 1, "explain": "Chừng nào quy trình chưa chuẩn hóa, kích thước hệ gen toàn loài giữa các nghiên cứu không so sánh được, và không con số nào nhất thiết sai."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Lắp ráp từ đầu", "back": "Dựng hệ gen từ chính các đoạn đọc thay vì đặt chúng lên một trình tự tham chiếu. Thu lại được trình tự không có trong chủng tham chiếu."},
 {"front": "Hệ gen toàn loài", "back": "Toàn bộ vốn gen của tất cả các thành viên đã giải trình tự của một loài, chia thành phần lõi, lõi mở rộng và phụ trợ."},
 {"front": "Hệ gen lõi mở rộng", "back": "Các gen có ở ít nhất 95% số chủng. Đặt ngưỡng ở đâu sẽ làm thay đổi đáng kể kích thước phần lõi."},
 {"front": "Hệ gen phụ trợ", "back": "Các gen chỉ có ở một phần số chủng, thường đặc trưng cho dòng, giới hạn theo địa lý, hoặc liên quan đến kháng thuốc và độc lực."},
 {"front": "Thiên lệch của quy trình phân tích", "back": "Ảnh hưởng có hệ thống của công cụ phân tích lên kết quả. Roary làm phân mảnh các họ gen lặp, BPGA có thể gộp nhầm các thành viên PE/PPE khác biệt, Panaroo có thể loại bỏ biến thể hiếm có thật."}
]
```

## Đọc thêm

- Negrete-Paz AM và cộng sự. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567)
- Behruznia M và cộng sự. The Mycobacterium tuberculosis complex pangenome is small and shaped by sub-lineage-specific regions of difference. *Elife* 2025. [PMID 40910469](https://pubmed.ncbi.nlm.nih.gov/40910469/) · [DOI](https://doi.org/10.7554/eLife.97870) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413193/)
