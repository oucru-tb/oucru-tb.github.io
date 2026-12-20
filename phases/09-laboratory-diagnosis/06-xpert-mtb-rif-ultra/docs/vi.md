# Xpert MTB/RIF Ultra

> Đọc cả hai dòng kết quả: có MTB hay không, và rifampicin có còn tác dụng không.

**Giai đoạn:** 09 Chẩn đoán xét nghiệm
**Loại bài:** Xét nghiệm
**Bài cần học trước:** 09-02
**Thời gian:** ~60 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Xpert MTB/RIF Ultra thường là xét nghiệm lao đầu tiên và duy nhất mà người bệnh được làm. Màn hình kết quả có nhiều mức, bao gồm "trace" và "không xác định", thường bị đọc sai. Đọc sai có thể dẫn đến bỏ sót lao, điều trị không cần thiết, hoặc bỏ sót kháng rifampicin.

## Khái niệm

Xpert là xét nghiệm PCR thời gian thực tự động dạng hộp. Bệnh phẩm (thường là đờm) được trộn với thuốc thử, cho vào hộp, máy tự tách chiết ADN, khuếch đại đích MTBC và phát hiện mutation (đột biến) ở vùng xác định kháng rifampicin (RRDR) 81 bp của gen *rpoB*. Kết quả có trong chưa đến 2 giờ. Ultra bổ sung đích nhiều bản sao (IS6110 và IS1081) để tăng sensitivity (độ nhạy).

| Dòng kết quả | Các mức | Ý nghĩa |
| --- | --- | --- |
| MTB | Không phát hiện; phát hiện trace, rất thấp, thấp, trung bình, cao | Lượng vi khuẩn bán định lượng |
| Kháng rifampicin | Không phát hiện; phát hiện; không xác định | Có hay không mutation RRDR |

**Trace** nghĩa là chỉ phát hiện được các đích nhiều bản sao. Khi đó kết quả rifampicin luôn là "không xác định".

## Trong thực tế

```match
{"prompt": "Ghép mỗi kết quả Xpert Ultra với bước tiếp theo thông thường (rút gọn từ hướng dẫn WHO).", "pairs": [["Phát hiện MTB mức trung bình, không phát hiện kháng rifampicin", "Điều trị lao nhạy cảm và xét nghiệm kháng isoniazid nếu có thể"], ["Phát hiện MTB mức thấp, phát hiện kháng rifampicin", "Bắt đầu phác đồ MDR-TB (lao đa kháng) và gửi xét nghiệm kháng fluoroquinolone"], ["Phát hiện MTB trace, người lớn nhiễm HIV", "Xử trí như lao có bằng chứng vi khuẩn học"], ["Phát hiện MTB trace, người lớn không nhiễm HIV, đã điều trị lao 2 năm trước", "Đánh giá lâm sàng và xét nghiệm thêm; có thể là ADN cũ"], ["Lỗi hoặc không hợp lệ", "Làm lại xét nghiệm trên cùng mẫu hoặc mẫu mới"]]}
```

```case
{"title": "Một kết quả trace", "start": "s1", "steps": {
 "s1": {"text": "Trẻ 6 tuổi sốt, sụt cân 4 tuần và có người nhà mắc lao. Xpert Ultra dịch dạ dày: phát hiện MTB trace, rifampicin không xác định. Bạn làm gì?", "choices": [
  {"label": "Điều trị lao: ở trẻ em, kết quả trace được coi là dương tính", "next": "s2"},
  {"label": "Làm lại Xpert trước khi quyết định", "feedback": "Hướng dẫn WHO coi trace là dương tính ở trẻ em, người nhiễm HIV và bệnh phẩm ngoài phổi, vì đây là bệnh ít vi khuẩn và nguy cơ bỏ sót lao cao.", "correct": false}]},
 "s2": {"text": "Kết quả rifampicin không xác định. Làm sao biết nên dùng phác đồ nào?", "choices": [
  {"label": "Bắt đầu điều trị lao nhạy cảm, và tìm thông tin kháng thuốc (nuôi cấy làm drug susceptibility testing (kháng sinh đồ), hoặc xét nghiệm lại), nhất là nếu nguồn lây bị drug-resistant TB (lao kháng thuốc)", "next": "s3"},
  {"label": "Bắt đầu ngay phác đồ MDR-TB", "feedback": "Khi không có bằng chứng kháng thuốc, drug susceptibility testing của nguồn lây hay yếu tố nguy cơ khác, phác đồ lao nhạy cảm là tiêu chuẩn.", "correct": false}]},
 "s3": {"text": "Nguồn lây mắc lao nhạy cảm. Trẻ bắt đầu phác đồ 4 tháng cho lao không nặng nếu đủ tiêu chuẩn.", "end": "Trace được coi là dương tính ở trẻ em; tìm thông tin kháng thuốc từ nguồn lây."}}}
```

Lưu ý thực hành:

- Kết quả kháng rifampicin với MTB mức **rất thấp** có thể cần xác nhận ở nơi tỷ lệ thấp, vì có thể có kết quả kháng giả.
- Một số mutation *rpoB* "tranh cãi" hoặc ranh giới được Xpert phát hiện nhưng MGIT kiểu hình bỏ sót; Xpert thường đúng.
- Xpert không xét nghiệm isoniazid. Xpert MTB/XDR (bài sau) xét nghiệm isoniazid, fluoroquinolone, ethionamide và amikacin.

## Điều cần mang theo

- Hai dòng kết quả: phát hiện MTB kèm mức độ, và kháng rifampicin.
- Trace = phát hiện MTB ở mức rất thấp; rifampicin luôn không xác định.
- Trace được coi là dương tính ở trẻ em, người nhiễm HIV và bệnh phẩm ngoài phổi; cần thận trọng ở người từng mắc lao.
- Kháng rifampicin nghĩa là bắt đầu phác đồ MDR-TB và gửi xét nghiệm thêm.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao Ultra có thể dương tính ở người đã khỏi lao nhiều năm trước?", "a": "Xét nghiệm phát hiện ADN, có thể tồn tại từ vi khuẩn chết. Vì vậy kết quả trace ở người từng mắc lao cần đánh giá lâm sàng."},
 {"q": "Xpert kiểm tra vùng nào của rpoB?", "a": "Vùng xác định kháng rifampicin (RRDR) 81 bp, nơi tập trung phần lớn mutation kháng rifampicin."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| Trace | Kết quả âm tính hoặc yếu | Phát hiện MTB ở mức thấp nhất nhờ đích nhiều bản sao |
| RRDR | Toàn bộ gen rpoB | Vùng điểm nóng 81 bp chứa phần lớn mutation kháng rifampicin |
| Không xác định | Xét nghiệm hỏng | Phát hiện MTB nhưng tín hiệu quá ít để đánh giá kháng rifampicin |

## Đọc thêm

- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 3: chẩn đoán. Ấn bản mới nhất, trên Nền tảng chia sẻ kiến thức về lao. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Zifodya JS và cộng sự. Xpert Ultra versus Xpert MTB/RIF. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
