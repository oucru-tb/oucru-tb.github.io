# Phổ từ nhiễm lao đến bệnh lao

> Lao không phải công tắc hai vị trí. Nó giống một núm vặn có thể xoay theo cả hai chiều.

**Giai đoạn:** 03 Vật chủ, lây truyền và miễn dịch
**Loại bài:** Kiến thức
**Bài cần học trước:** 03-03
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

Một bác sĩ thấy IGRA dương tính ở một người 30 tuổi trông khỏe mạnh và băn khoăn: người này "lao tiềm ẩn", "sắp bệnh", hay đã bệnh nhưng chưa ho? Một nhà nghiên cứu xem dữ liệu phiên mã máu và thấy vài người "tiềm ẩn" trông giống bệnh nhân. Mô hình hai ô cũ, tiềm ẩn và hoạt động, không giải thích được cả hai trường hợp.

## Khái niệm

Ngày nay lao được mô tả như một **phổ** trạng thái. Một người có thể di chuyển theo cả hai chiều ([Barry 2009](https://doi.org/10.1038/nrmicro2236); [Drain 2018](https://doi.org/10.1128/CMR.00021-18)).

| Trạng thái | Vi khuẩn | Xét nghiệm miễn dịch (TST/IGRA) | Triệu chứng | Cấy / Xpert | Lây? |
| --- | --- | --- | --- | --- | --- |
| Đã loại trừ nhiễm | Đã bị tiêu diệt | Có thể vẫn dương tính | Không | Âm tính | Không |
| Nhiễm lao (được kiểm soát) | Ít, bị khu trú | Dương tính | Không | Âm tính | Không |
| Incipient TB (lao khởi phát) | Đang tăng, gây viêm sớm | Dương tính | Không | Âm tính | Không |
| Subclinical TB (lao cận lâm sàng) | Đủ để phát hiện | Dương tính | Không có hoặc không nhận ra | Có thể dương tính; X-quang có thể bất thường | Đôi khi |
| Lao hoạt động (lâm sàng) | Nhiều | Thường dương tính | Có | Dương tính | Thường có |

Ý chính:

- **Xét nghiệm miễn dịch cho thấy trí nhớ, không phải vi khuẩn sống.** IGRA có thể vẫn dương tính sau khi vi khuẩn đã hết, nên nhiều người bị gọi là "tiềm ẩn" có thể đã loại trừ nhiễm.
- **Phần lớn tiến triển xảy ra sớm.** Đa số bệnh xuất hiện trong khoảng hai năm sau nhiễm; thời gian ủ bệnh rất dài là không thường gặp ([Behr 2018](https://doi.org/10.1136/bmj.k2738)). Vì vậy người tiếp xúc gần đây được ưu tiên.
- **Một người, nhiều tổn thương.** Ở khỉ macaque, các u hạt trong cùng một con đi theo những hướng khác nhau. Một số được vô khuẩn hóa trong khi số khác lớn lên, kể cả ở con có bệnh hoạt động ([Lin 2014](https://doi.org/10.1038/nm.3412)).
- **Khoảng một phần tư dân số thế giới** có bằng chứng miễn dịch về nhiễm lao, nhưng chỉ một phần nhỏ sẽ phát bệnh ([Houben & Dodd 2016](https://doi.org/10.1371/journal.pmed.1002152)).

```order
{"prompt": "Sắp xếp các trạng thái từ ít đến nhiều hoạt động của vi khuẩn.", "items": ["Đã loại trừ nhiễm", "Nhiễm lao (được kiểm soát)", "Incipient TB", "Subclinical TB", "Lao hoạt động lâm sàng"], "explain": "Phổ đi từ vi khuẩn đã bị tiêu diệt đến bệnh biểu hiện rõ. Người bệnh có thể đi theo cả hai chiều."}
```

## Trong thực tế

```media
{"items": [{"kind": "image", "src": "media/tb-spectrum.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9441758/", "title": "Từ chưa nhiễm đến bệnh lao, và từng xét nghiệm nói gì", "note": "Hàng trên là năm trạng thái. Dưới mỗi trạng thái là kết quả lâm sàng, hình ảnh (radiographic), vi sinh (microbiologic) và miễn dịch (immunologic). Hãy để ý IGRA và TST dương tính sớm rồi giữ nguyên: chúng không phân biệt được các trạng thái này.", "credit": "Alebouyeh S et al., Front Med 2022;9:965359, Figure 2 (cropped). CC BY 4.0.", "w": 900, "h": 354}]}
```

- **Sàng lọc.** Các điều tra hiện mắc ở châu Á và châu Phi phát hiện nhiều người lao có xác nhận vi khuẩn học nhưng không khai báo triệu chứng. Họ ở phần cận lâm sàng của phổ và bị bỏ sót nếu chỉ sàng lọc bằng triệu chứng.
- **Dự phòng.** điều trị dự phòng nhắm đến những người có nguy cơ cao nhất bị dịch sang phải trên phổ: người mới tiếp xúc, trẻ dưới 5 tuổi, người nhiễm HIV.
- **Biomarker (chỉ dấu sinh học).** Các dấu ấn RNA trong máu (Giai đoạn 07) nhằm phát hiện incipient TB nhiều tháng trước khi có triệu chứng.

```case
{"title": "Người tiếp xúc có IGRA dương tính", "start": "s1", "steps": {
 "s1": {"text": "Một phụ nữ 24 tuổi ngủ chung phòng với em trai, người được chẩn đoán lao phổi tháng trước. Cô thấy khỏe. IGRA dương tính.", "choices": [{"label": "Nói cô bị lao tiềm ẩn và không cần làm gì thêm", "feedback": "Người tiếp xúc có thể đã có bệnh cận lâm sàng. Phải loại trừ lao hoạt động trước."}, {"label": "Hỏi triệu chứng và chụp X-quang ngực trước", "next": "s2"}]},
 "s2": {"text": "X-quang ngực có một thâm nhiễm nhỏ ở thùy trên phải. Cô vẫn không ho.", "choices": [{"label": "Bắt đầu điều trị dự phòng", "feedback": "Điều trị dự phòng cho người có thể đang bệnh có nguy cơ điều trị thiếu và gây kháng thuốc. Hãy xét nghiệm đờm trước."}, {"label": "Lấy đờm làm Xpert MTB/RIF Ultra và nuôi cấy", "next": "s3"}]},
 "s3": {"text": "Xpert Ultra: phát hiện MTB, không phát hiện kháng rifampicin.", "end": "Cô bị subclinical TB: bệnh được xác nhận nhưng không có triệu chứng. Cô cần một liệu trình điều trị đầy đủ, không phải điều trị dự phòng. Mô hình hai ô sẽ bỏ sót trường hợp này."}
}}
```

## Ý chính

- Lao là một phổ: đã loại trừ, được kiểm soát, khởi phát, cận lâm sàng, lâm sàng.
- Người bệnh có thể đi theo cả hai chiều.
- TST hay IGRA dương tính cho thấy trí nhớ miễn dịch, không chứng minh vi khuẩn còn sống.
- Bệnh thường xuất hiện trong vòng hai năm sau nhiễm.
- Luôn loại trừ bệnh trước khi điều trị dự phòng.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao IGRA dương tính không cho biết người đó còn mang vi khuẩn sống?", "a": "IGRA đo trí nhớ tế bào T. Trí nhớ có thể còn sau khi vi khuẩn đã bị loại trừ."},
 {"q": "Điều gì phân biệt subclinical TB với nhiễm lao?", "a": "Ở subclinical TB, vi khuẩn có thể được phát hiện (nuôi cấy, xét nghiệm phân tử hoặc thay đổi trên X-quang) dù người đó không có hoặc không nhận ra triệu chứng."},
 {"q": "Vì sao chương trình tiếp xúc tập trung vào hai năm đầu sau phơi nhiễm?", "a": "Phần lớn người phát bệnh sẽ phát bệnh trong khoảng hai năm sau khi nhiễm."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Cách hiểu thường gặp | Nghĩa thực sự |
| --- | --- | --- |
| Lao tiềm ẩn | Vi khuẩn ngủ ở mọi người có xét nghiệm dương tính | Thuật ngữ chung cho bằng chứng miễn dịch về nhiễm mà không có bệnh; một số người đã loại trừ vi khuẩn |
| Incipient TB | Lao sớm | Vi khuẩn đang tăng và viêm có khả năng tiến triển, trước khi xét nghiệm dương tính |
| Subclinical TB | Người mang mầm bệnh thầm lặng | Bệnh phát hiện được nhưng không có triệu chứng được nhận biết |

## Đọc thêm

- Barry CE 3rd và cộng sự. The spectrum of latent tuberculosis: rethinking the biology and intervention strategies. *Nat Rev Microbiol* 2009. [PMID 19855401](https://pubmed.ncbi.nlm.nih.gov/19855401/) · [DOI](https://doi.org/10.1038/nrmicro2236)
- Drain PK và cộng sự. Incipient and subclinical tuberculosis: a clinical review of early stages and progression of infection. *Clin Microbiol Rev* 2018. [PMID 30021818](https://pubmed.ncbi.nlm.nih.gov/30021818/) · [DOI](https://doi.org/10.1128/CMR.00021-18)
- Behr MA, Edelstein PH, Ramakrishnan L. Revisiting the timetable of tuberculosis. *BMJ* 2018. [PMID 30139910](https://pubmed.ncbi.nlm.nih.gov/30139910/) · [DOI](https://doi.org/10.1136/bmj.k2738)
- Lin PL và cộng sự. Sterilization of granulomas is common in active and latent tuberculosis despite within-host variability in bacterial killing. *Nat Med* 2014. [PMID 24336248](https://pubmed.ncbi.nlm.nih.gov/24336248/) · [DOI](https://doi.org/10.1038/nm.3412)
- Houben RMGJ, Dodd PJ. The global burden of latent tuberculosis infection: a re-estimation using mathematical modelling. *PLoS Med* 2016. [PMID 27780211](https://pubmed.ncbi.nlm.nih.gov/27780211/) · [DOI](https://doi.org/10.1371/journal.pmed.1002152)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Duarte BB và cộng sự. Asymptomatic Tuberculosis Across the Disease Spectrum: A Scoping Review of Epidemiology, Diagnosis, and Public Health Implications. *Clin Infect Dis* 2026. [PMID 41974031](https://pubmed.ncbi.nlm.nih.gov/41974031/) · [DOI](https://doi.org/10.1093/cid/ciag150) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075819/)
- Saraiva M và cộng sự. The host immune response to Mycobacterium tuberculosis determining protection or disease progression. *Nat Immunol* 2026. [PMID 42151479](https://pubmed.ncbi.nlm.nih.gov/42151479/) · [DOI](https://doi.org/10.1038/s41590-026-02529-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7619501/)
- Araújo-Pereira M và cộng sự. From Exposure to Disease: Predicting Tuberculosis Progression. *Clin Infect Dis* 2026. [PMID 41974032](https://pubmed.ncbi.nlm.nih.gov/41974032/) · [DOI](https://doi.org/10.1093/cid/ciag125) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075818/)
