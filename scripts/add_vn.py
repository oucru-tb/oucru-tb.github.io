# -*- coding: utf-8 -*-
"""Insert a bilingual "In Viet Nam" callout into selected lessons, and add the
Vietnamese studies to their Further reading lists."""
import sys, os, re, json
sys.path.insert(0, '/tmp/gen')
from imm_refs import R, RV
import vn_refs as V

ROOT = '/tmp/oucru-tb-course/phases'

def find(lid):
    p, l = lid.split('-')
    pdir = [d for d in os.listdir(ROOT) if d.startswith(p + '-')][0]
    ldir = [d for d in os.listdir(f'{ROOT}/{pdir}') if d.startswith(l + '-')][0]
    return f'{ROOT}/{pdir}/{ldir}'

# lesson id -> (english body, vietnamese body, extra reading refs)
VN = {
 '02-01': ("""Viet Nam carries two large lineage groups side by side: **Lineage 2 (East-Asian, which includes the Beijing family)** and **Lineage 1 (Indo-Oceanic)**, with Lineage 4 (Euro-American) present but less common. This is not a curiosity of classification. A study of 187 Vietnamese adults with TB meningitis and 237 with uncomplicated pulmonary TB found the Euro-American lineage significantly **less likely to cause meningitis** than other lineages in that population, and reported an interaction between host TLR-2 genotype and the East-Asian/Beijing lineage.

So in this country the question "which lineage?" is not only a typing exercise. It is connected to where the disease goes in the body.""",
            """Việt Nam cùng lúc mang hai nhóm lineage (dòng) lớn: **Lineage 2 (East-Asian, bao gồm họ Beijing)** và **Lineage 1 (Indo-Oceanic)**, còn Lineage 4 (Euro-American) có mặt nhưng ít gặp hơn. Đây không phải chuyện phân loại cho vui. Một nghiên cứu trên 187 người lớn Việt Nam mắc lao màng não và 237 người mắc lao phổi không biến chứng cho thấy lineage Euro-American **ít gây lao màng não hơn** một cách có ý nghĩa so với các lineage khác trong quần thể đó, và ghi nhận có tương tác giữa kiểu gen TLR-2 của ký chủ với lineage East-Asian/Beijing.

Vì vậy ở nước ta, câu hỏi "lineage nào?" không chỉ là một bài tập định type. Nó gắn với việc bệnh sẽ đi tới đâu trong cơ thể.""",
            [V.CAWS08]),

 '06-03': ("""Vietnamese isolates have been used to show that **the pathway to resistance is not the same in every lineage.** A genomic study of a diverse Vietnamese collection found lineage-specific differences in how often resistance was acquired and how readily resistant strains were transmitted, with different lineages taking characteristic mutational routes.

Two practical consequences for anyone reading genomes here. First, a resistance prediction tool trained mostly on one lineage may behave differently on local isolates. Second, when you interpret a cluster, the lineage is part of the story, not a label to be dropped once the SNP distance is calculated.""",
           """Các chủng phân lập ở Việt Nam đã được dùng để cho thấy **con đường dẫn tới kháng thuốc không giống nhau ở mọi lineage.** Một nghiên cứu hệ gen trên một bộ sưu tập đa dạng của Việt Nam đã tìm thấy khác biệt theo lineage về tần suất xuất hiện kháng thuốc và mức độ dễ lây lan của các chủng kháng thuốc, với mỗi lineage đi theo những lối đột biến đặc trưng riêng.

Có hai hệ quả thực tế cho người đọc hệ gen ở đây. Thứ nhất, một công cụ dự đoán kháng thuốc được huấn luyện chủ yếu trên một lineage có thể hành xử khác đi trên các chủng tại chỗ. Thứ hai, khi bạn diễn giải một cụm lây truyền, lineage là một phần của câu chuyện chứ không phải cái nhãn để bỏ đi sau khi đã tính xong khoảng cách SNP.""",
           [V.SILCOCKS23]),

 '10-03': ("""Much of what the world knows about treating TB meningitis was learned in Viet Nam. The randomised trial that established **adjunctive dexamethasone** enrolled adolescents and adults in Ho Chi Minh City, and the trial of **intensified therapy** with higher-dose rifampicin and levofloxacin, which found no overall survival benefit, was also conducted here.

Both results are now in guidance used worldwide. If you work on TB meningitis in Viet Nam, you are working in the setting that produced the current standard of care, and in the setting where the next question will probably be answered.""",
           """Phần lớn những gì thế giới biết về điều trị lao màng não được học từ Việt Nam. Thử nghiệm ngẫu nhiên xác lập vai trò của **dexamethasone bổ trợ** đã tuyển trẻ vị thành niên và người lớn tại Thành phố Hồ Chí Minh, và thử nghiệm **phác đồ tăng cường** với rifampicin liều cao kèm levofloxacin, vốn không tìm thấy lợi ích sống còn nói chung, cũng được thực hiện ở đây.

Cả hai kết quả nay đều nằm trong các hướng dẫn được dùng trên toàn thế giới. Nếu bạn làm về lao màng não ở Việt Nam, bạn đang làm việc ngay trong bối cảnh đã tạo ra chuẩn mực chăm sóc hiện hành, và cũng là bối cảnh nơi câu hỏi tiếp theo nhiều khả năng sẽ được trả lời.""",
           []),

 '11-12': ("""The two pillars of TB meningitis treatment were both tested in Viet Nam: the dexamethasone trial that established adjunctive steroids, and the intensified-therapy trial that found no overall survival benefit from higher-dose rifampicin plus levofloxacin.

The second result is worth dwelling on. The mechanism was sound, rifampicin does penetrate the CSF poorly, and the intervention was reasonable. It still did not improve survival. Keep that in mind the next time an intervention looks obviously right.""",
           """Hai trụ cột của điều trị lao màng não đều được kiểm chứng tại Việt Nam: thử nghiệm dexamethasone xác lập vai trò của corticosteroid bổ trợ, và thử nghiệm phác đồ tăng cường cho thấy rifampicin liều cao kèm levofloxacin không cải thiện sống còn nói chung.

Kết quả thứ hai đáng để dừng lại suy nghĩ. Cơ chế thì vững, rifampicin quả thật thấm kém vào dịch não tủy, và can thiệp thì hợp lý. Vậy mà nó vẫn không cải thiện sống còn. Hãy nhớ điều đó cho lần sau, khi một can thiệp trông có vẻ hiển nhiên là đúng.""",
           []),

 '09-15': ("""CSF work for TB meningitis in Viet Nam is done at scale, at Pham Ngoc Thach Hospital, the Hospital for Tropical Diseases and partner laboratories, and the clinical trials that shaped international practice relied on exactly this laboratory work.

The practical lesson from those studies is unglamorous and repeatable anywhere: the results came from large CSF volumes, careful concentration, and prolonged smear examination, not from a new instrument.""",
           """Công việc xét nghiệm dịch não tủy cho lao màng não ở Việt Nam được làm ở quy mô lớn, tại Bệnh viện Phạm Ngọc Thạch, Bệnh viện Bệnh Nhiệt đới và các phòng xét nghiệm phối hợp, và chính những thử nghiệm lâm sàng định hình thực hành quốc tế đã dựa vào đúng công việc xét nghiệm này.

Bài học thực tế từ các nghiên cứu đó thì không hào nhoáng và có thể lặp lại ở bất cứ đâu: kết quả đến từ thể tích dịch não tủy lớn, cô đặc cẩn thận và soi tiêu bản kéo dài, chứ không phải từ một máy móc mới.""",
           []),

 '05-10': ("""Vietnamese cohorts have shown that the strain matters for what happens after treatment ends. In a prospective cohort in southern Viet Nam, **relapse was strongly associated with the Beijing genotype** and with isoniazid resistance, after adjustment. A separate cohort in Hanoi found the modern Beijing sublineage associated with recurrence within 16 months.

When you read a resistance report here, the lineage line is not decoration. It belongs in the conversation about follow-up.""",
           """Các đoàn hệ ở Việt Nam đã cho thấy chủng vi khuẩn có ý nghĩa với những gì xảy ra sau khi kết thúc điều trị. Trong một đoàn hệ tiến cứu ở miền Nam Việt Nam, **tái phát gắn chặt với genotype Beijing** và với kháng isoniazid, sau khi đã hiệu chỉnh. Một đoàn hệ khác ở Hà Nội tìm thấy phân dòng Beijing hiện đại liên quan với tái phát trong vòng 16 tháng.

Khi bạn đọc một phiếu kết quả kháng thuốc ở đây, dòng ghi lineage không phải để trang trí. Nó thuộc về cuộc trao đổi về việc theo dõi sau điều trị.""",
           [V.HUYEN13, V.HANG15]),
}

ANCHORS_EN = ['## See it in practice', '## Take it away']
ANCHORS_VI = ['## Trong thực tế', '## Điều cần mang theo']
BLOCK_RE = re.compile(r"```vn\n.*?\n```\n\n", re.S)

for lid, (en_txt, vi_txt, extra) in VN.items():
    path = find(lid)
    for lang, txt, anchors, mkref in (('en', en_txt, ANCHORS_EN, R), ('vi', vi_txt, ANCHORS_VI, RV)):
        f = f'{path}/docs/{lang}.md'
        s = open(f, encoding='utf-8').read()
        s = BLOCK_RE.sub('', s)
        block = '```vn\n' + json.dumps({'en': en_txt, 'vi': vi_txt}, ensure_ascii=False) + '\n```\n\n'
        for a in anchors:
            if a in s:
                s = s.replace(a, block + a, 1)
                break
        else:
            raise SystemExit('no anchor in ' + f)
        for p in extra:
            line = mkref(*p)
            if line not in s:
                s = s.rstrip('\n') + '\n' + line + '\n'
        open(f, 'w', encoding='utf-8').write(s)
    print('vn ->', lid)
