"""Apply the terminology rule to Vietnamese text:
key scientific terms are kept in English, with the Vietnamese term in parentheses
at first mention in each file (or each quiz string); later mentions use English only."""
import re, glob, json

T = [
 ("đại thực bào phế nang", "alveolar macrophage"),
 ("đại thực bào kẽ", "interstitial macrophage"),
 ("đại thực bào", "macrophage"),
 ("bạch cầu trung tính", "neutrophil"),
 ("bạch cầu đơn nhân", "monocyte"),
 ("tế bào đuôi gai", "dendritic cell"),
 ("tế bào gốc tạo máu", "haematopoietic stem cell"),
 ("tế bào dòng tủy", "myeloid cell"),
 ("tế bào T điều hòa", "regulatory T cell"),
 ("miễn dịch bẩm sinh", "innate immunity"),
 ("miễn dịch thích ứng", "adaptive immunity"),
 ("miễn dịch thích nghi", "adaptive immunity"),
 ("hạch bạch huyết", "lymph node"),
 ("miễn dịch huấn luyện", "trained immunity"),
 ("miễn dịch qua trung gian tế bào", "cell-mediated immunity"),
 ("thụ thể nhận diện mẫu", "pattern recognition receptor"),
 ("thụ thể Toll", "Toll-like receptor"),
 ("lõi hoại tử", "necrotic core"),
 ("hoại tử bã đậu", "caseous necrosis"),
 ("u hạt", "granuloma"),
 ("hạt nhân giọt bắn", "droplet nuclei"),
 ("lao cận lâm sàng", "subclinical TB"),
 ("lao khởi phát", "incipient TB"),
 ("nhiễm lao tiềm ẩn", "latent TB infection"),
 ("lao tiềm ẩn", "latent TB"),
 ("lao tiền siêu kháng", "pre-XDR-TB"),
 ("lao siêu kháng", "XDR-TB"),
 ("lao đa kháng", "MDR-TB"),
 ("lao kháng thuốc", "drug-resistant TB"),
 ("lao kê", "miliary TB"),
 ("lao màng não", "TB meningitis"),
 ("kháng sinh đồ", "drug susceptibility testing"),
 ("nồng độ ức chế tối thiểu", "minimum inhibitory concentration"),
 ("nồng độ tới hạn", "critical concentration"),
 ("đột biến bù trừ", "compensatory mutation"),
 ("đột biến", "mutation"),
 ("giải trình tự toàn bộ hệ gen", "whole-genome sequencing"),
 ("giải trình tự", "sequencing"),
 ("hệ gen tham chiếu", "reference genome"),
 ("khoảng cách SNP", "SNP distance"),
 ("cây phát sinh loài", "phylogenetic tree"),
 ("cụm lây truyền", "transmission cluster"),
 ("vỏ tế bào", "cell envelope"),
 ("trực khuẩn kháng acid", "acid-fast bacilli"),
 ("soi đờm", "sputum smear microscopy"),
 ("phiên mã không gian", "spatial transcriptomics"),
 ("hình ảnh đa kênh", "multiplexed imaging"),
 ("mô bệnh học", "histology"),
 ("tái lập trình biểu sinh", "epigenetic reprogramming"),
 ("cá ngựa vằn", "zebrafish"),
 ("chuột lang", "guinea pig"),
 ("tá chất", "adjuvant"),
 ("kháng nguyên", "antigen"),
 ("kháng thể", "antibody"),
 ("chỉ dấu bảo vệ", "correlate of protection"),
 ("chỉ dấu sinh học", "biomarker"),
 ("bào tương", "cytosol"),
 ("hạch dẫn lưu", "draining lymph node"),
 ("phế nang", "alveoli"),
 ("thử nghiệm ngẫu nhiên có đối chứng", "randomised controlled trial"),
 ("tổng quan hệ thống", "systematic review"),
 ("độ nhạy", "sensitivity"),
 ("độ đặc hiệu", "specificity"),
 ("giá trị tiên đoán dương", "positive predictive value"),
 ("giá trị tiên đoán âm", "negative predictive value"),
 ("tỷ lệ hiện mắc", "prevalence"),
 ("tỷ lệ mới mắc", "incidence"),
 ("dương tính giả", "false positive"),
 ("âm tính giả", "false negative"),
 ("điều trị dự phòng", "preventive treatment"),
 ("điều trị hướng vật chủ", "host-directed therapy"),
 ("dược động học", "pharmacokinetics"),
 ("biến cố bất lợi", "adverse event"),
 ("tuân thủ điều trị", "adherence"),
 ("phát hiện ca bệnh chủ động", "active case finding"),
 ("điều tra tiếp xúc", "contact investigation"),
 ("kiểm soát nhiễm khuẩn", "infection control"),
 ("suy giảm miễn dịch nguyên phát", "primary immunodeficiency"),
 ("hệ tiết", "secretion system"),
 ("vi khuẩn lao không điển hình", "nontuberculous mycobacteria"),
 ("vi khuẩn lao môi trường", "environmental mycobacteria"),
]
T.sort(key=lambda x: -len(x[0]))
WORD = r"[0-9A-Za-zÀ-ỹđĐ]"
PATS = [(re.compile(r"(?<!\()(?<!%s)(%s)(?!%s)" % (WORD, re.escape(vi), WORD), re.I), vi, en) for vi, en in T]


def cap(s):
    return s[0].upper() + s[1:]


def convert(text, seen):
    """Replace terms in a piece of text; seen is a set of terms already introduced."""
    holders = []
    # protect anything already in brackets, so a second run does not touch "(u hạt)"
    def keep(m):
        holders.append(m.group(0))
        return f"\x00{len(holders)-1}\x00"
    text = re.sub(r"\([^()]*\)", keep, text)
    for pat, vi, en in PATS:
        def rep(m, vi=vi, en=en):
            orig = m.group(1)
            upper = orig[0].isupper() and not vi[0].isupper()
            out_en = cap(en) if upper else en
            if vi not in seen:
                seen.add(vi)
                out = f"{out_en} ({orig.lower() if upper else orig})"
            else:
                out = out_en
            holders.append(out)
            return f"\x00{len(holders)-1}\x00"
        text = pat.sub(rep, text)
    while "\x00" in text:
        text = re.sub("\x00(\\d+)\x00", lambda m: holders[int(m.group(1))], text)
    # remove a now-redundant English gloss that followed the Vietnamese term, e.g. "(incipient)"
    text = re.sub(r"\(([^()]+)\) \(([A-Za-z][A-Za-z /-]{2,30})\)",
                  lambda m: f"({m.group(1)})", text)
    return text


def is_skip(line):
    s = line.strip()
    return (s.startswith('# ') or s.startswith('**Giai đoạn') or s.startswith('**Loại bài') or
            s.startswith('**Bài cần học') or s.startswith('**Thời gian') or s.startswith('**Phiên bản') or
            s.startswith('**Trạng thái') or s.startswith('**Người duyệt') or 'pubmed.ncbi' in s or
            'doi.org' in s and s.startswith('- ') or s.startswith('[English]') or s.startswith('[Tiếng Việt]'))


def do_md(path):
    lines = open(path, encoding='utf-8').read().split('\n')
    seen, out, in_refs = set(), [], False
    for ln in lines:
        if ln.startswith('## '):
            in_refs = ln.strip() in ('## Đọc thêm', '## Nguồn tham khảo')
        if is_skip(ln) or (in_refs and ln.startswith('- ')):
            out.append(ln)
        else:
            out.append(convert(ln, seen))
    new = '\n'.join(out)
    if new != '\n'.join(lines):
        open(path, 'w', encoding='utf-8').write(new)
        return 1
    return 0


def do_quiz(path):
    q = json.load(open(path, encoding='utf-8'))
    ch = False
    for it in q.get('questions', []):
        seen = set()
        for key in ('q', 'explain'):
            v = it[key].get('vi')
            if v:
                n = convert(v, seen)
                ch |= n != v
                it[key]['vi'] = n
        opts = it['options'].get('vi', [])
        new = [convert(o, set(seen)) for o in opts]
        ch |= new != opts
        it['options']['vi'] = new
    if ch:
        json.dump(q, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return int(ch)


if __name__ == '__main__':
    import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    n = 0
    for f in glob.glob(R + '/phases/*/*/docs/vi.md'):
        if 'Bản nháp' in open(f, encoding='utf-8').read():
            n += do_md(f)
    for f in glob.glob(R + '/glossary/*.vi.md') + glob.glob(R + '/cheatsheets/*.vi.md') + [R + '/docs/about.vi.md']:
        n += do_md(f)
    for f in glob.glob(R + '/phases/*/*/quiz.json'):
        n += do_quiz(f)
    print('files changed', n)
