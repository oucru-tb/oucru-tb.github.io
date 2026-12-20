# BPaLM và BPaL

> Sáu tháng, toàn bộ đường uống, bốn thuốc: phác đồ hiệu quả nếu bạn bảo vệ linezolid và theo dõi tim.

**Giai đoạn:** 11 Điều trị và chăm sóc
**Loại bài:** Ca bệnh
**Bài cần học trước:** 11-01
**Thời gian:** ~75 phút
**Phiên bản hướng dẫn:** Hướng dẫn hợp nhất của WHO, Mô-đun 4: điều trị (từ 2022; kiểm tra ấn bản hiện hành)
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Cho đến gần đây, điều trị MDR-TB (lao đa kháng) nghĩa là 18 đến 24 tháng với tới bảy thuốc, thường có thuốc tiêm hằng ngày gây điếc, và tỷ lệ thành công khoảng 50%. BPaLM thay thế bằng phác đồ uống 6 tháng. Để dùng an toàn, cần biết phác đồ dành cho ai, cần theo dõi gì và làm gì khi kết quả xét nghiệm hay tác dụng phụ làm thay đổi kế hoạch.

## Khái niệm

| Thuốc | Nhóm | Độc tính chính cần theo dõi |
| --- | --- | --- |
| **B**edaquiline | Diarylquinoline, ức chế ATP synthase | Kéo dài QT, gan |
| **Pa** (pretomanid) | Nitroimidazole | Gan, có thể bệnh thần kinh |
| **L**inezolid | Oxazolidinone, ức chế tổng hợp protein | Thiếu máu, giảm tiểu cầu, bệnh thần kinh ngoại biên và thị giác |
| **M**oxifloxacin | Fluoroquinolone | Kéo dài QT |

- **BPaLM** là phác đồ 6 tháng WHO khuyến cáo từ 2022 cho người bệnh MDR-TB/kháng rifampicin. Tiêu chuẩn trong hướng dẫn WHO bao gồm tuổi (ban đầu từ 14 tuổi) và chưa từng dùng đáng kể bedaquiline, pretomanid, linezolid hoặc delamanid. Kiểm tra Mô-đun 4 của WHO và quy định quốc gia hiện hành về thai kỳ và các tiêu chuẩn khác.
- **BPaL** (không có moxifloxacin) được dùng khi phát hiện **kháng fluoroquinolone**.
- Bằng chứng: trong TB-PRACTECAL, kết cục bất lợi là 11% với BPaLM so với 48% với điều trị chuẩn (Nyang'wa và cộng sự, *NEJM* 2022). Nix-TB và ZeNix cho thấy hiệu quả của BPaL và việc giảm phơi nhiễm linezolid làm giảm độc tính.
- Năm 2025, WHO bổ sung **BDLLfxC**, một lựa chọn 6 tháng khác (bài sau).

## Trong thực tế

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Chest_radiograph_of_miliary_tuberculosis_1.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Lao kê", "note": "Các nốt nhỏ rải đều khắp hai phổi, do lan theo đường máu.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Chest_x-ray_of_bilateral_hilar_adenopathy_of_primary_pulmonary_tuberculosis.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_x-ray_of_bilateral_hilar_adenopathy_of_primary_pulmonary_tuberculosis.jpg", "title": "Hạch rốn phổi trong lao tiên phát", "note": "Ở trẻ em, hạch rốn phổi to thường là dấu hiệu X-quang chính, chứ không phải hang lao.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Tuberculous_pericarditis_%286560314691%29.jpg", "href": "https://commons.wikimedia.org/wiki/File:Tuberculous_pericarditis_(6560314691).jpg", "title": "Viêm màng ngoài tim do lao", "note": "Một ví dụ về lao ngoài phổi trên mô.", "credit": "Yale Rosen from USA, CC BY-SA 2.0, Wikimedia Commons"}]}
```

```case
{"title": "Chị H, 28 tuổi, lao kháng rifampicin", "start": "s1", "steps": {
 "s1": {"text": "Chị H, 28 tuổi, ho và sụt cân 6 tuần. Xpert Ultra đờm: phát hiện MTB mức trung bình, phát hiện kháng rifampicin. HIV âm tính, không mang thai. Chưa từng điều trị lao. Làm gì trước tiên?", "choices": [
  {"label": "Chờ 6 đến 8 tuần để có kết quả nuôi cấy và drug susceptibility testing (kháng sinh đồ) kiểu hình", "feedback": "Điều trị nên bắt đầu dựa trên kết quả nhanh. Chờ đợi khiến bệnh tiến triển và lây lan.", "correct": false},
  {"label": "Bắt đầu ngay phác đồ MDR-TB và gửi xét nghiệm nhanh kháng fluoroquinolone, nuôi cấy và drug susceptibility testing", "next": "s2"}]},
 "s2": {"text": "Đánh giá ban đầu trước BPaLM: nhóm kiểm tra nào quan trọng nhất?", "choices": [
  {"label": "Điện tâm đồ (QTcF), công thức máu, chức năng gan, thị lực và sắc giác, sàng lọc bệnh thần kinh, thử thai", "next": "s3"},
  {"label": "Chỉ chụp X-quang ngực", "feedback": "Mỗi thuốc có độc tính riêng. Điện tâm đồ và công thức máu ban đầu là bắt buộc.", "correct": false}]},
 "s3": {"text": "Xpert MTB/XDR có kết quả sau 3 ngày: phát hiện kháng fluoroquinolone. Thay đổi gì?", "choices": [
  {"label": "Bỏ moxifloxacin: tiếp tục với BPaL", "next": "s4"},
  {"label": "Thay bằng levofloxacin", "feedback": "Kháng fluoroquinolone nghĩa là không dựa vào nhóm thuốc này. Hướng dẫn WHO dùng BPaL trong tình huống này.", "correct": false}]},
 "s4": {"text": "Tuần thứ 8, chị báo tê bì hai bàn chân. Hemoglobin giảm từ 12,5 xuống 9,8 g/dL. Nguyên nhân có khả năng nhất?", "choices": [
  {"label": "Độc tính của linezolid: đánh giá và xử trí theo hướng dẫn (ví dụ giảm liều hoặc tạm ngừng)", "next": "s5"},
  {"label": "Thiếu máu do bedaquiline", "feedback": "Thiếu máu và bệnh thần kinh ngoại biên là độc tính điển hình của linezolid.", "correct": false}]},
 "s5": {"text": "Linezolid được điều chỉnh theo phác đồ, triệu chứng ổn định. Nuôi cấy đờm hằng tháng âm hóa vào tháng thứ 2. Chị hoàn thành 6 tháng điều trị.", "end": "Bắt đầu nhanh, kiểm tra ban đầu, điều chỉnh theo kết quả fluoroquinolone, xử trí độc tính linezolid."}}}
```

```order
{"prompt": "Sắp xếp các bước theo dõi BPaLM theo thứ tự hợp lý.", "items": ["Điện tâm đồ, công thức máu, chức năng gan, khám mắt và thần kinh ban đầu", "Bắt đầu BPaLM và tư vấn về tác dụng phụ", "Điều chỉnh theo kết quả nhanh fluoroquinolone (BPaLM hoặc BPaL)", "Định kỳ điện tâm đồ, công thức máu và khám thần kinh trong điều trị", "Soi và nuôi cấy đờm hằng tháng", "Kết luận kết quả điều trị và lập kế hoạch theo dõi sau điều trị"]}
```

## Điều cần mang theo

- BPaLM: bedaquiline, pretomanid, linezolid, moxifloxacin trong 6 tháng cho MDR-TB/kháng rifampicin.
- Bỏ moxifloxacin (BPaL) nếu phát hiện kháng fluoroquinolone.
- Linezolid gây phần lớn độc tính: thiếu máu, bệnh thần kinh, viêm thần kinh thị giác.
- Bedaquiline và moxifloxacin kéo dài QT: theo dõi điện tâm đồ.
- Bắt đầu theo kết quả phân tử nhanh; điều chỉnh khi có thêm drug susceptibility testing.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao xét nghiệm fluoroquinolone khẩn cấp sau kết quả kháng rifampicin?", "a": "Nó quyết định dùng BPaLM hay BPaL (hoặc lựa chọn khác), và nếu kháng thì số thuốc còn hiệu lực ít hơn."},
 {"q": "Kể tên hai thuốc trong BPaLM gây kéo dài QT.", "a": "Bedaquiline và moxifloxacin."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa đúng |
| --- | --- | --- |
| BPaLM | Một thuốc mới | Phác đồ bốn thuốc: bedaquiline, pretomanid, linezolid, moxifloxacin |
| QTcF | Nhịp tim | Khoảng QT hiệu chỉnh theo công thức Fridericia, dùng để theo dõi nguy cơ tim mạch của thuốc |
| Âm hóa nuôi cấy | Cảm thấy khỏe hơn | Nuôi cấy đờm chuyển âm tính, một dấu hiệu đáp ứng |

## Đọc thêm

- Nyang'wa BT và cộng sự. A 24-week, all-oral regimen for rifampin-resistant tuberculosis. *N Engl J Med* 2022 (TB-PRACTECAL). [PMID 36546625](https://pubmed.ncbi.nlm.nih.gov/36546625/) · [DOI](https://doi.org/10.1056/NEJMoa2117166)
- Conradie F và cộng sự. Treatment of highly drug-resistant pulmonary tuberculosis. *N Engl J Med* 2020 (Nix-TB). [PMID 32130813](https://pubmed.ncbi.nlm.nih.gov/32130813/) · [DOI](https://doi.org/10.1056/NEJMoa1901814)
- Hướng dẫn hợp nhất của WHO về lao, Mô-đun 4: điều trị, trên Nền tảng chia sẻ kiến thức về lao. [WHO](https://www.who.int/publications/i/item/9789240107243)
