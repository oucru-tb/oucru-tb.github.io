# Danh mục đột biến của WHO

> Bước biến một đột biến thành nhận định lâm sàng, và cũng là bước không ai nhắc tên.

**Giai đoạn:** 05 Kháng thuốc: từ cơ chế đến dự đoán
**Loại bài:** Hệ gen
**Bài cần đọc trước:** 05-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Đặt vấn đề

Một quy trình giải trình tự báo cáo một đột biến. Phải có thứ gì đó quyết định xem đột biến ấy có nghĩa là người bệnh cần đổi điều trị hay không. Thứ đó là **danh mục đột biến của WHO**, và đây là mắt xích mà người ta hay quên nêu tên nhất.

## Khái niệm

### Danh mục là gì

Danh mục là danh sách các đột biến trong những gen liên quan kháng thuốc, mỗi đột biến được xếp loại theo mức độ bằng chứng liên hệ nó với kháng thuốc trên kiểu hình. Việc xếp loại dựa trên đối chiếu kiểu gen với kiểu hình trên hàng chục nghìn chủng, dùng ngưỡng thống kê, không chỉ dựa vào ý kiến chuyên gia.

Có năm mức:

| Mức | Ý nghĩa |
| --- | --- |
| 1 | Liên quan kháng thuốc |
| 2 | Liên quan kháng thuốc, tạm thời |
| 3 | Chưa rõ ý nghĩa |
| 4 | Không liên quan kháng thuốc, tạm thời |
| 5 | Không liên quan kháng thuốc |

**Mức 3 là nhóm lớn nhất với phần lớn thuốc**, và cũng là nhóm gây rắc rối. "Chưa rõ" không có nghĩa là nhạy thuốc, cũng không có nghĩa là kháng thuốc; nghĩa là bằng chứng chưa đủ. Một phiếu kết quả lặng lẽ coi mức 3 là nhạy thuốc tức là đang đưa ra một quyết định lâm sàng mà chính danh mục đã từ chối đưa ra.

```media
{"items": [{"kind": "image", "src": "media/who-rpob-grading-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12844990/", "title": "Cách WHO xếp mức tin cậy cho một đột biến, ví dụ với rpoB", "note": "PPV là giá trị dự đoán dương. \"Solo\" là số chủng kháng thuốc chỉ mang riêng đột biến đang xét. Đột biến hiếm khó đạt đủ số chủng này, nên thường dừng ở mức tạm thời hoặc chưa rõ ý nghĩa. Chưa rõ ý nghĩa không có nghĩa là vô hại.", "credit": "Soidah S et al., Pathogens 2025;15:16, Figure 3. CC BY 4.0.", "w": 750, "h": 644}]}
```

### Vì sao phiên bản danh mục quan trọng

Danh mục được cập nhật. Các đột biến chuyển mức khi dữ liệu tích lũy thêm, và phần lớn chuyển từ mức 3 đi lên khi những biến thể hiếm cuối cùng cũng đạt ngưỡng bằng chứng. Một kết quả tạo ra theo phiên bản này không thể dùng thay cho kết quả tạo ra theo phiên bản sau.

Đây là lý do bài 04-10 nhấn mạnh phải ghi phiên bản danh mục kèm mọi phiếu kết quả, và là lý do giữ lại dữ liệu đọc có giá trị: khi danh mục được cập nhật, phân tích lại cho câu trả lời mới mà không phải giải trình tự lại.

### Dự đoán dựa trên danh mục hoạt động tốt đến đâu

Hai phân tích gộp (meta-analysis) gần đây cho biết vị thế hiện tại.

Một tổng quan hệ thống (systematic review) và phân tích gộp trên sáu công cụ mã nguồn mở đang được duy trì cho thấy TB-Profiler đạt độ nhạy gộp 95,4% và độ đặc hiệu khoảng 97% với rifampicin, và độ nhạy 92,0% với isoniazid; độ nhạy với pyrazinamide dao động từ 49,9% đến 80,6% giữa các công cụ, còn dữ liệu về các thuốc mới quá ít để đánh giá ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)).

Một phân tích gộp thứ hai, trên 28 đánh giá theo từng thuốc từ bảy công cụ, cho độ nhạy gộp **0,930 (KTC 95% 0,907 đến 0,948)** và độ đặc hiệu **0,962 (KTC 95% 0,929 đến 0,981)** ([Peng 2026](https://doi.org/10.3390/microorganisms14081824)). Theo từng thuốc:

| Thuốc | Độ nhạy gộp |
| --- | --- |
| Rifampicin | 0,960 (KTC 95% 0,934 đến 0,976) |
| Isoniazid | 0,933 (KTC 95% 0,906 đến 0,953) |
| Pyrazinamide | 0,860 (KTC 95% 0,800 đến 0,904) |

Cũng phân tích đó so sánh các loại thuật toán và cho thấy độ nhạy gộp là 0,920 với công cụ dựa trên quy tắc so với 0,899 với công cụ học máy. Khác biệt nhỏ và phép so sánh mang tính thăm dò, nên chưa khẳng định được cách tiếp cận nào vượt trội.

Quy luật chung từ cả hai tổng quan nhất quán và đáng ghi nhớ: **dự đoán rifampicin và isoniazid đủ tốt để hành động theo; pyrazinamide thì không; các thuốc mới còn quá ít dữ liệu để đánh giá.**

```media
{"items": [{"kind": "image", "src": "media/wgs-tools-first-line-accuracy.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13463831/", "title": "Độ nhạy (trên) và độ đặc hiệu (dưới) của sáu công cụ dự đoán kháng thuốc từ hệ gen", "note": "Mỗi màu là một công cụ, đường chấm là mục tiêu tối thiểu của WHO. Với rifampicin (RIF), các công cụ gần như ngang nhau. Với pyrazinamide (PYR), độ nhạy chênh lệch lớn và phần lớn không đạt mục tiêu.", "credit": "Dewaele K et al., J Clin Microbiol 2026;64:e0032126, Figure 2. CC BY 4.0.", "w": 748, "h": 361}]}
```

### Danh mục không làm được gì

- Danh mục xếp loại từng đột biến riêng lẻ. **Tương tác gen (epistasis)**, khi hai đột biến cùng tồn tại cho tác dụng khác với từng đột biến riêng, nằm ngoài thiết kế của nó.
- Danh mục không xếp loại được một đột biến chưa ai từng thấy. Biến thể mới mặc định rơi vào mức 3.
- Danh mục không cho biết nồng độ ức chế tối thiểu (minimum inhibitory concentration) cao hơn ngưỡng phân định bao nhiêu, vốn là nội dung của bài 05-08.

### Vì sao nhiều đột biến mãi ở mức 3

Muốn xếp loại một đột biến, cần đủ số chủng mang đột biến đó. Dữ liệu Rv0678 (*mmpR5*) tại Nam Phi cho thấy vì sao điều kiện này khó đạt. Nghiên cứu tìm thấy 73 biến thể khác nhau của gen ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)):

| Số chủng mang biến thể | Số biến thể | Tỷ lệ |
| --- | --- | --- |
| Chỉ 1 chủng | 48 | 66% |
| Đúng 2 chủng | 10 | 14% |
| Từ 3 chủng trở lên | 15 | 21% |

Với một biến thể chỉ gặp một lần, phương pháp thống kê không thể tách tác dụng của đột biến khỏi tình cờ. Một hướng bổ sung là xếp nhóm theo hậu quả trên protein, ví dụ gộp mọi đột biến làm cắt cụt protein. Cách gộp này cho thấy nồng độ ức chế tối thiểu tăng rõ, nhưng chính các tác giả chưa khuyến cáo dùng dự đoán cắt cụt protein để diễn giải trực tiếp trên lâm sàng ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)).

Gen *embB* là trường hợp ngược lại. Trong nghiên cứu trên 159 chủng tại Trung Quốc, sáu đột biến liên quan có ý nghĩa thống kê với kháng ethambutol (M306I, M306L, M306V, G406A, G406D, Q497R) đều đã ở mức 1 trong danh mục ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)). Đột biến lặp lại nhiều thì sớm đủ bằng chứng.

### Danh mục được neo vào kiểu hình, nên nó kế thừa cả ngưỡng kiểu hình

Mỗi mức trong danh mục được rút ra từ việc đối chiếu đột biến với kết quả kháng sinh đồ kiểu hình. Kết quả kiểu hình lại phụ thuộc vào nồng độ tới hạn hoặc ngưỡng dịch tễ học đã chọn, như bài 05-08 trình bày. Vì vậy, khi ngưỡng kiểu hình lệch thì danh mục và kiểu hình sẽ không khớp nhau, dù cả hai đều không sai.

Một nghiên cứu tại Chennai cho thấy hướng lệch này bằng số liệu. Nhóm tác giả giải trình tự 28 chủng hoang dại có nồng độ ức chế tối thiểu nằm trên ngưỡng của WHO nhưng dưới ngưỡng mà chính họ quan sát được, rồi đối chiếu với danh mục đột biến của WHO phiên bản thứ hai. Không chủng nào mang đột biến kháng thuốc đã biết ([Dusthackeer và cộng sự 2026](https://doi.org/10.3389/fmicb.2026.1739149)). Nghĩa là nếu chỉ nhìn kiểu hình theo ngưỡng của WHO, 28 chủng này trông như kháng thuốc mà danh mục không giải thích được.

Chiều ngược lại cũng xảy ra. Trong nghiên cứu tại miền đông Ethiopia, tám chủng mang biến thể *embB* nhưng kiểu hình vẫn nhạy ethambutol, và độ nhạy của dự đoán từ hệ gen với streptomycin chỉ đạt 27,8 phần trăm ([Abdela và cộng sự 2026](https://doi.org/10.1099/mgen.0.001902)).

Khi hai kết quả không khớp, câu hỏi đầu tiên không phải kết quả nào sai, mà là kiểu hình được đo ở nồng độ nào và danh mục dùng phiên bản nào.

## Trong thực tế

Một phiếu kết quả ghi *katG* S315T (mức 1), *gyrA* A90V (mức 1) và *pncA* V139A (mức 3), kèm phiên bản danh mục và phiên bản quy trình phân tích.

Hành động theo hai kết quả mức 1. Với kết quả mức 3, cần ghi rõ trong phiếu rằng ý nghĩa chưa xác định và tính nhạy cảm với pyrazinamide chưa được xác định bằng giải trình tự; nếu phác đồ phụ thuộc vào pyrazinamide thì đề nghị làm kháng sinh đồ kiểu hình. Giữ lại dữ liệu đọc, vì một phiên bản danh mục sau này có thể xếp lại V139A, và phân tích lại thì rẻ.

## Ý chính

- Danh mục của WHO là thứ biến một đột biến thành một nhận định lâm sàng, và phiên bản của nó cần có trong mọi phiếu kết quả.
- Các mức từ 1 đến 5; mức 3, chưa rõ ý nghĩa, là nhóm lớn nhất với phần lớn thuốc và không được đọc như là nhạy thuốc.
- Độ nhạy gộp giữa các công cụ khoảng 0,93 nói chung, 0,96 với rifampicin, 0,93 với isoniazid và 0,86 với pyrazinamide.
- Công cụ dựa trên quy tắc và công cụ học máy cho kết quả tương đương (0,920 so với 0,899) trong một so sánh mang tính thăm dò.
- Danh mục xếp loại từng đột biến riêng lẻ, nên tương tác gen và biến thể mới nằm ngoài phạm vi của nó.
- Trong 73 biến thể Rv0678 tại Nam Phi, 66% chỉ gặp ở một chủng; đó là lý do nhiều biến thể của gen này khó thoát khỏi mức 3.
- Danh mục được neo vào kết quả kiểu hình, nên một ngưỡng kiểu hình lệch cũng làm danh mục và kiểu hình không khớp nhau.

## Tự kiểm tra

```quiz
[
 {"q": "Một đột biến được xếp mức 3 trong danh mục. Phiếu kết quả nên đọc thế nào?", "options": ["Là nhạy thuốc, vì chưa chứng minh được là kháng", "Là kháng thuốc, để bảo đảm an toàn cho người bệnh", "Là chưa rõ, vì bằng chứng chưa đủ để kết luận", "Là lỗi giải trình tự, nên không cần ghi báo cáo"], "answer": 2, "explain": "Coi mức 3 là nhạy thuốc tức là đưa ra một quyết định lâm sàng mà chính danh mục đã từ chối đưa ra."},
 {"q": "Độ nhạy gộp giữa các công cụ là 0,96 với rifampicin và 0,86 với pyrazinamide. Điều gì rút ra?", "options": ["Có thể hành động ngay theo dự đoán của cả hai thuốc như nhau", "Kết quả rifampicin dùng được; pyrazinamide cần khẳng định", "Không nên dùng kết quả giải trình tự của cả hai thuốc này", "Pyrazinamide đáng tin hơn, vì gen pncA ngắn hơn gen rpoB"], "answer": 1, "explain": "Quy luật này nhất quán ở cả hai phân tích gộp (meta-analysis) và phản ánh cách các đột biến phân bố trong rpoB và pncA."},
 {"q": "Vì sao cần ghi phiên bản danh mục kèm mọi phiếu kết quả?", "options": ["Chỉ để hoàn thiện hồ sơ khi có đoàn kiểm tra", "Vì một đột biến có thể đổi mức giữa các phiên bản", "Vì mỗi phiên bản cần một loại máy giải trình tự", "Vì phiên bản mới xóa hết các đột biến đã có"], "answer": 1, "explain": "Đây cũng là lý do dữ liệu đọc được lưu lại có giá trị: phân tích lại theo phiên bản mới hơn rất rẻ."},
 {"q": "Tương tác gen (epistasis) là gì, và vì sao nó giới hạn danh mục?", "options": ["Hai đột biến cùng một codon; danh mục không đọc được codon này", "Hai đột biến ảnh hưởng lẫn nhau; danh mục chỉ xét từng đột biến", "Đột biến ở vùng không mã hóa; danh mục chỉ có vùng mã hóa", "Sai lệch kỹ thuật khi giải trình tự; danh mục không lọc được"], "answer": 1, "explain": "Đột biến bù trừ là ví dụ rõ nhất trong bệnh lao, và đó là nội dung của bài 05-12."}
]
```

## Thuật ngữ chính

```flashcards
[
 {"front": "Danh mục đột biến của WHO", "back": "Danh sách đột biến trong các gen liên quan kháng thuốc, có xếp loại, dùng để chuyển một kết quả giải trình tự thành kết luận nhạy hay kháng."},
 {"front": "Mức 3", "back": "Chưa rõ ý nghĩa. Bằng chứng chưa đủ để kết luận. Không đồng nghĩa với nhạy thuốc, và là nhóm lớn nhất với phần lớn thuốc."},
 {"front": "Phiên bản danh mục", "back": "Phiên bản danh mục dùng để diễn giải một kết quả. Các đột biến chuyển mức giữa các phiên bản, nên phiên bản cần có trong phiếu kết quả."},
 {"front": "Tương tác gen (epistasis)", "back": "Hai đột biến cùng tồn tại tạo ra tác dụng khác với từng đột biến riêng lẻ. Danh mục xếp loại từng đột biến một, nên hiện tượng này nằm ngoài phạm vi."},
 {"front": "Phân tích lại", "back": "Chạy lại dữ liệu đọc đã lưu với phiên bản danh mục mới hơn. Cho kết quả diễn giải cập nhật mà không phải giải trình tự lại chủng."}
]
```

## Đọc thêm

- Dewaele K và cộng sự. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Peng B và cộng sự. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824)
- Roberts LW và cộng sự. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3)
- Li MC và cộng sự. The implications of mutations in multiple genes associated with ethambutol resistance among multidrug-resistant tuberculosis isolates from China. *BMC Microbiol* 2025. [PMID 40025456](https://pubmed.ncbi.nlm.nih.gov/40025456/) · [DOI](https://doi.org/10.1186/s12866-025-03821-y)
- Dusthackeer A và cộng sự. Wild-type MIC distribution and evaluation of epidemiological cut-offs of second-line TB-drugs. *Front Microbiol* 2026. [PMID 41889647](https://pubmed.ncbi.nlm.nih.gov/41889647/) · [DOI](https://doi.org/10.3389/fmicb.2026.1739149) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13013479/)
- Abdela MG và cộng sự. Whole-genome sequencing-based genomic diversity, drug resistance and genomic clustering of Mycobacterium tuberculosis in eastern Ethiopia. *Microb Genom* 2026. [PMID 43147054](https://pubmed.ncbi.nlm.nih.gov/43147054/) · [DOI](https://doi.org/10.1099/mgen.0.001902) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13844042/)
