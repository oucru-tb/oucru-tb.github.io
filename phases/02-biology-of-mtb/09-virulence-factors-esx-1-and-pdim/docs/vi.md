# Yếu tố độc lực: ESX-1 và PDIM

> Một vùng bị mất làm BCG trở nên an toàn, và tặng kèm cho ta một xét nghiệm chẩn đoán.

**Giai đoạn:** 02 Sinh học của M. tuberculosis
**Loại bài:** Kiến thức
**Bài cần học trước:** 02-01
**Thời gian:** ~50 phút
**Trạng thái:** Bản nháp
**Người duyệt:** Chưa phân công

## Vấn đề

BCG là *M. bovis* được cấy chuyền 230 lần cho đến khi không còn gây bệnh. Nó đã mất chính xác điều gì? Câu trả lời hóa ra là một đoạn ADN ngắn, và câu trả lời đó đã viết lại cách chúng ta nghĩ về độc lực của vi khuẩn lao.

## Khái niệm

### ESX-1 và vùng RD1

**RD1** là một region of difference (vùng khác biệt), khoảng 9,5 kilobase, có ở các thành viên MTBC còn độc lực và không có ở BCG cũng như *M. microti*. Nó mã hóa một phần của **ESX-1**, một hệ thống type VII secretion, cùng hai protein tiết nổi tiếng là **ESAT-6** và **CFP-10**.

Thí nghiệm quyết định là một phép đưa gene vào chứ không phải đánh gene ra: đặt RD1 trở lại BCG và *M. microti*. Kết quả là hình thái khuẩn lạc chuyển về giống trực khuẩn có độc lực, ba protein do RD1 mã hóa xuất hiện trong thành tế bào, ESAT-6 và CFP-10 có trong dịch nổi nuôi cấy, vi khuẩn mọc mạnh hơn ở chuột suy giảm miễn dịch kèm lách to và tạo granuloma (u hạt), và độc lực hồi phục một phần ở chuột có miễn dịch bình thường. Đưa trở lại năm locus RD khác thì không có tác dụng gì. Một vùng duy nhất, gần như toàn bộ sự giảm độc lực.

ESX-1 làm gì cho vi khuẩn: nó phá màng phagosome, cho phép tiếp xúc với bào tương, từ đó thúc đẩy viêm, chết tế bào và lan sang tế bào mới.

**Điều này còn giải thích một xét nghiệm chẩn đoán.** IGRA dùng ESAT-6 và CFP-10 làm kháng nguyên. BCG không có RD1, nên tiêm BCG không làm IGRA dương tính. Phần lớn NTM cũng không có, trừ một số ngoại lệ như *M. kansasii*, *M. marinum* và *M. szulgai*.

### PDIM

**Phthiocerol dimycocerosate (PDIM)** là một lipid bề mặt. Ngay sàng lọc di truyền đầu tiên ở *M. tuberculosis* đã tìm thấy các gene tổng hợp và vận chuyển PDIM nằm trong nhóm gene cần cho sự sống sót ở chuột. Nghiên cứu sau đó cho thấy mức PDIM tương quan trực tiếp với khả năng thoát khỏi phagosome và gây hoại tử cùng macroautophagy ở tế bào ký chủ, nhờ đó vi khuẩn ra khỏi tế bào và lan đi.

Một cảnh báo thực tế: **PDIM rất dễ mất khi cấy chuyền trong phòng thí nghiệm.** Một dòng cấy chuyền PDIM âm tính sẽ hành xử khác trong mô hình gây nhiễm. Các phòng thí nghiệm làm việc với chủng độc lực luôn kiểm tra tình trạng PDIM, vì mất độc lực không rõ nguyên nhân thường là do điều này.

```match
{"prompt": "Ghép mỗi yếu tố với vai trò của nó.", "pairs": [["ESX-1 / RD1", "Phá màng phagosome; không có ở BCG"], ["ESAT-6 và CFP-10", "Kháng nguyên tiết dùng trong IGRA"], ["PDIM", "Lipid bề mặt giúp thoát phagosome và ra khỏi tế bào ký chủ"], ["Mất RD1", "Lý do chính khiến BCG giảm độc lực"], ["Mất PDIM khi cấy chuyền", "Nguyên nhân thường gặp của mất độc lực không rõ lý do trong phòng thí nghiệm"]]}
```

## Trong thực tế

- **Khi đọc kết quả IGRA.** IGRA dương ở người đã tiêm BCG phản ánh nhiễm lao, không phải do vắc-xin, vì BCG không có các kháng nguyên đó. Nhưng dương tính ở người mắc bệnh do *M. kansasii* thì có thể không phải lao.
- **An toàn của BCG.** Chính đoạn mất làm BCG an toàn cũng giới hạn những gì nó dạy được cho hệ miễn dịch. Đánh đổi đó là bài toán trung tâm trong thiết kế vắc-xin lao.
- **Công việc phòng thí nghiệm.** Nếu một chủng độc lực bỗng hành xử hiền lành trong mô hình của bạn, hãy kiểm tra PDIM trước khi đổ lỗi cho mô hình.
- **Đích thuốc và vắc-xin.** ESX-1 và PDIM hấp dẫn vì chúng cần cho độc lực chứ không cần cho tăng trưởng, nên chặn chúng là tước vũ khí chứ không phải giết.

## Ý chính

- RD1 mã hóa một phần ESX-1 cùng các kháng nguyên ESAT-6 và CFP-10; mất nó là lý do chính khiến BCG giảm độc lực.
- Đưa RD1 trở lại BCG phục hồi một phần độc lực; đưa trở lại năm locus RD khác thì không.
- ESAT-6 và CFP-10 là các kháng nguyên làm IGRA không bị ảnh hưởng bởi tiêm BCG.
- PDIM là lipid bề mặt cần cho việc thoát phagosome và ra khỏi tế bào ký chủ, và rất dễ mất khi cấy chuyền.

## Tự kiểm tra

```reveal
[
 {"q": "Vì sao tiêm BCG không làm IGRA dương tính nhưng có thể làm phản ứng Mantoux dương tính?", "a": "IGRA dùng ESAT-6 và CFP-10, do RD1 mã hóa, mà BCG không có. PPD trong Mantoux là hỗn hợp thô gồm nhiều kháng nguyên dùng chung, nên BCG có thể gây phản ứng chéo."},
 {"q": "Một chủng phòng thí nghiệm mất độc lực trên chuột sau vài tháng cấy chuyền. Việc đầu tiên cần kiểm tra là gì?", "a": "Tình trạng PDIM. PDIM dễ mất khi nuôi cấy, và mất nó làm giảm khả năng thoát phagosome và ra khỏi tế bào ký chủ."}
]
```

## Thuật ngữ chính

| Thuật ngữ | Người ta hay nói | Thực ra nghĩa là gì |
| --- | --- | --- |
| RD1 | Một gene | Một vùng khoảng 9,5 kb mã hóa một phần ESX-1, bị mất ở BCG |
| ESX-1 | Một độc tố | Hệ thống type VII secretion làm tổn thương màng phagosome |
| PDIM | Một lớp áo sáp | Phthiocerol dimycocerosate, lipid bề mặt cần cho việc thoát phagosome |

## Đọc thêm

- Pym AS và cộng sự. Loss of RD1 contributed to the attenuation of the live tuberculosis vaccines Mycobacterium bovis BCG and Mycobacterium microti. *Mol Microbiol* 2002. [PMID 12410828](https://pubmed.ncbi.nlm.nih.gov/12410828/) · [DOI](https://doi.org/10.1046/j.1365-2958.2002.03237.x)
- Quigley J và cộng sự. The cell wall lipid PDIM contributes to phagosomal escape and host cell exit of Mycobacterium tuberculosis. *mBio* 2017. [PMID 28270579](https://pubmed.ncbi.nlm.nih.gov/28270579/) · [DOI](https://doi.org/10.1128/mBio.00148-17)
- Cole ST và cộng sự. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)

### Tổng quan gần đây

> Chọn theo tiêu đề và tóm tắt, chưa đọc toàn văn. Hãy đọc toàn văn trước khi trích dẫn cho một câu hoặc một con số cụ thể.

- Shariq M và cộng sự. Phagosomal escape and sabotage: The role of ESX-1 and PDIMs in Mycobacterium tuberculosis pathogenesis. *Int Rev Immunol* 2025. [PMID 40679498](https://pubmed.ncbi.nlm.nih.gov/40679498/) · [DOI](https://doi.org/10.1080/08830185.2025.2531828)
- Warner DF và cộng sự. Mycobacterium tuberculosis biology, pathogenicity and interaction with the host. *Nat Rev Microbiol* 2025. [PMID 40588584](https://pubmed.ncbi.nlm.nih.gov/40588584/) · [DOI](https://doi.org/10.1038/s41579-025-01201-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/)
- Malik AA và cộng sự. Mechanisms of immune evasion by Mycobacterium tuberculosis: the impact of T7SS and cell wall lipids on host defenses. *Crit Rev Biochem Mol Biol* 2024. [PMID 39378051](https://pubmed.ncbi.nlm.nih.gov/39378051/) · [DOI](https://doi.org/10.1080/10409238.2024.2411264)
