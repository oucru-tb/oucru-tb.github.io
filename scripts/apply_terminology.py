"""Apply the terminology rule to Vietnamese text: Vietnamese first.
A familiar term is written in Vietnamese alone. A difficult term is written in
Vietnamese with the English in parentheses at first mention in each file (or each
quiz string); later mentions use the Vietnamese alone. The list below holds only
the difficult terms."""
import re, glob, json

T = [
 ("miễn dịch huấn luyện", "trained immunity"),
 ("thụ thể nhận diện mẫu", "pattern recognition receptor"),
 ("thụ thể Toll", "Toll-like receptor"),
 ("u hạt", "granuloma"),
 ("lao cận lâm sàng", "subclinical TB"),
 ("lao khởi phát", "incipient TB"),
 ("lao tiền siêu kháng thuốc", "pre-XDR-TB"),
 ("lao siêu kháng thuốc", "XDR-TB"),
 ("lao đa kháng thuốc", "MDR-TB"),
 ("lao tiền siêu kháng", "pre-XDR-TB"),
 ("lao siêu kháng", "XDR-TB"),
 ("lao đa kháng", "MDR-TB"),
 ("nồng độ ức chế tối thiểu", "minimum inhibitory concentration"),
 ("nồng độ tới hạn", "critical concentration"),
 ("khoảng cách SNP", "SNP distance"),
 ("phiên mã không gian", "spatial transcriptomics"),
 ("hình ảnh đa kênh", "multiplexed imaging"),
 ("tái lập trình biểu sinh", "epigenetic reprogramming"),
 ("chỉ dấu bảo vệ", "correlate of protection"),
 ("chỉ dấu sinh học", "biomarker"),
 ("điều trị hướng vật chủ", "host-directed therapy"),
 ("hệ tiết", "secretion system"),
 ("vi khuẩn lao không điển hình", "nontuberculous mycobacteria"),
 ("vi khuẩn lao môi trường", "environmental mycobacteria"),
 ("nghiên cứu ngẫu nhiên có đối chứng", "randomised controlled trial"),
 ("nghiên cứu thuần tập", "cohort study"),
 ("nghiên cứu bệnh chứng", "case-control study"),
 ("tổng quan hệ thống", "systematic review"),
 ("phân tích gộp", "meta-analysis"),
 ("nguy cơ tương đối", "relative risk"),
 ("tỷ số chênh", "odds ratio"),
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
            # already annotated: the next token is the placeholder of "(en)"
            nxt = re.match(r"\s*\x00(\d+)\x00", text[m.end():])
            if nxt and holders[int(nxt.group(1))] == "(%s)" % en:
                seen.add(vi)
                holders.append(orig)
                return f"\x00{len(holders)-1}\x00"
            if vi not in seen:
                seen.add(vi)
                out = f"{orig} ({en})"
            else:
                out = orig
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
