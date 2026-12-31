#!/usr/bin/env python3
"""Bài báo mới về lao trên PubMed: tìm, lưu trữ và đưa lên trang web.

    python scripts/papers.py           # tìm bài mới trên PubMed, thêm vào papers/archive.jsonl
    python scripts/build_site.py       # tạo site/assets/papers-data.js từ kho lưu trữ

papers/archive.jsonl giữ mọi bài đã tìm thấy, mỗi dòng một bài, không xóa bài cũ.
Mỗi lần chạy, tệp này xem lại các bài vào PubMed trong 90 ngày gần nhất, nên một
tuần bị lỡ sẽ tự được bù. Trang web hiện bài của 14 ngày gần nhất ở mục "Mới",
còn lại ở mục "Lưu trữ".

Chỉ nhận bài thỏa cả ba điều kiện:
1. Đăng ở tạp chí trong papers/q1.tsv, cộng hoặc trừ papers/journals.txt.
2. Bệnh lao là chủ đề chính (xem hàm about_tb).
3. Không phải thư, xã luận, bình luận, đính chính hay bài đã bị rút.

papers/merged.txt ghi những bài đã gộp vào nội dung khóa học. Tệp này do người phụ
trách sửa, chương trình chỉ đọc. Chỉ dùng thư viện chuẩn của Python.
"""
import datetime
import json
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE = ROOT / "papers" / "archive.jsonl"
UPDATED = ROOT / "papers" / "updated.txt"
OUT = ROOT / "site" / "assets" / "papers-data.js"
API = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
DAYS = 90      # số ngày xem lại trên PubMed mỗi lần chạy
RECENT = 14    # số ngày một bài nằm ở mục "Mới" trước khi sang "Lưu trữ"
SJR_YEAR = 2025

QUERY = ('tuberculosis[tiab] OR tuberculous[tiab] OR antitubercular[tiab] OR TB[ti] '
         'OR tuberculosis[mh] OR "Mycobacterium tuberculosis"[mh]')
# "TB" phải viết hoa để không nhầm với terbi (Tb-161), và không tính peptide TB-500.
TB_WORD = re.compile(r"(?i:tubercul)|\bTB\b(?!-\d)|\bMtb\b")
TB_DRUG = re.compile(r"bedaquiline|pretomanid|delamanid|BPaL|\bBCG\b", re.I)
SKIP_TYPES = {"Published Erratum", "Comment", "Letter", "Editorial", "News", "Biography", "Preprint",
              "Retracted Publication", "Retraction of Publication", "Retraction Notice", "Expression of Concern",
              "Newspaper Article", "Interview", "Portrait", "Personal Narrative"}
SKIP_TITLE = re.compile(r"^\W*(correction|corrigendum|erratum|retraction|retracted|expression of concern|reply\b|response to|comment on|authors?['’]? (reply|response))", re.I)


def call(name, params):
    """POST tới PubMed, thử lại khi máy chủ bận. Chậm hơn mức 3 lần mỗi giây mà NCBI cho phép."""
    body = urllib.parse.urlencode(dict(params, db="pubmed", tool="tb-library")).encode()
    for attempt in range(6):
        time.sleep(0.5 if not attempt else 5 * 2 ** (attempt - 1))
        try:
            with urllib.request.urlopen(API + name, body, timeout=90) as r:
                return r.read()
        except OSError as e:  # gồm cả HTTPError, URLError và hết thời gian chờ
            err = e
            print(f"PubMed: {e}, thử lại", file=sys.stderr)
    raise RuntimeError(f"PubMed không trả lời: {err}")


def issns(s):
    return [x.replace("-", "").upper() for x in re.findall(r"\d{4}-?\d{3}[\dXx]", s)]


def load_journals():
    """ISSN -> (điểm SJR, trích dẫn trung bình mỗi bài trong 2 năm). Không có số thì là None."""
    out = {}
    for line in (ROOT / "papers" / "q1.tsv").read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            ids, sjr, cites, _ = line.split("\t")
            for i in issns(ids):
                out[i] = (float(sjr), float(cites))
    for n, line in enumerate((ROOT / "papers" / "journals.txt").read_text(encoding="utf-8-sig").splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        p = [x.strip() for x in line.split("|")]
        ids = issns(p[1]) if len(p) >= 3 else []
        if p[0] not in ("+", "-") or not ids:
            sys.exit(f"papers/journals.txt, dòng {n}: cần dạng  + | ISSN | tên tạp chí | điểm SJR | trích dẫn/bài 2 năm")
        try:
            score = tuple(float(x.replace(",", ".")) if x else None for x in (p[3:5] + ["", ""])[:2])
        except ValueError:
            sys.exit(f"papers/journals.txt, dòng {n}: hai phần cuối phải là số hoặc để trống")
        for i in ids:
            if p[0] == "+":
                out.setdefault(i, score)
            else:
                out.pop(i, None)
    return out


def text(el):
    return re.sub(r"\s+", " ", "".join(el.itertext())).strip() if el is not None else ""


def about_tb(title, abstract, keywords, majors):
    """Lao là chủ đề chính: có trong tên bài, hoặc được nhắc đủ nhiều trong tóm tắt."""
    if TB_WORD.search(title):
        return True
    n = len(TB_WORD.findall(abstract))
    if TB_DRUG.search(title) or any(TB_WORD.search(k) for k in keywords + majors):
        return n >= 2
    return n >= 4


def kind(title, types):
    """Loại nghiên cứu. PubMed gắn nhãn chậm vài tuần, nên dựa thêm vào tên bài."""
    t = title.lower()
    if "Practice Guideline" in types or "Guideline" in types or re.search(r"\bguidelines?\b.*(20\d\d|statement)|clinical practice guideline", t):
        return "guideline"
    if types & {"Meta-Analysis", "Systematic Review", "Network Meta-Analysis"} or re.search(r"meta-analys|systematic review", t):
        return "synthesis"
    if "protocol" in t or "Clinical Trial Protocol" in types:
        return "protocol"
    if any("Clinical Trial" in x or x == "Randomized Controlled Trial" for x in types) or re.search(r"randomi[sz]ed|phase [1-4i]+[ab]?\b.*trial", t):
        return "trial"
    if "Review" in types or re.search(r"\breview\b", t):
        return "review"
    if "Case Reports" in types or "case report" in t:
        return "case"
    return "study"


# Chuyên ngành của bài, xét theo nội dung chứ không theo tạp chí. Mỗi từ khóa tính một
# lần ở mỗi nơi: tên bài 3 điểm, từ khóa và chủ đề MeSH 2 điểm, tóm tắt 1 điểm. Kháng
# thuốc và hệ gen có ít từ khóa hơn các ngành khác nên tên bài được tính 6 điểm.
FIELDS = {k: re.compile(v, re.I) for k, v in {
    "public": r"epidemiolog|incidence|prevalence|public health|surveillance|care cascade|health system|cost|econom|household|contact (?:tracing|investigation)|transmission|active case|case[- ]finding|screening|migrant|immigra|prison|detention|incarcerat|burden|polic(?:y|ies)|equity|stigma|modell?ing study|mathematical model|communit|programm?atic|national|elimination|social|qualitative|implementation|notification|disparit|epidemic|tuberculosis control|missing",
    "clinical": r"treatment outcome|mortality|cohort|patients|clinical (?:trial|outcome|feature|manifest)|randomi[sz]ed|regimen|adverse event|tolerab|mening|pleur|spinal|spondyl|pericard|lymphaden|paediatric|pediatric|children|pregnan|diabet|HIV|post-tuberculosis|lung function|surg|sequelae|relapse|cure|preventive (?:therapy|treatment)|case report",
    "diagnosis": r"diagnos|Xpert|GeneXpert|sensitivity and specificity|\bassay|\btests?\b|\btesting|\bLAM\b|biomarker|signature|swab|sputum|smear|chest (?:x-?ray|radiograph)|computer-aided|IGRA|interferon[- ](?:γ|gamma)[- ]release|skin test|triage|point-of-care|detection|accuracy|imaging|PET",
    "drug": r"drug (?:discovery|development|target|candidate|design)|inhibitors?\b|pharmacokinetic|pharmacodynamic|\bPK\b|\bMIC\b|minimum inhibitory|compound|derivative|synthes|antitubercular agent|antimycobacterial activity|structure-activity|dos(?:e|ing)|exposure|nanoparticle|prodrug|toxicity|bactericidal|potent|host-directed",
    "resistance": r"resistan|\bMDR|\bXDR|\bRR-TB|susceptib|heteroresist|efflux|toleran",
    "micro": r"mycobacteria(?:l|\b)|virulence|cell (?:wall|envelope)|mycolic|persist(?:er|ence)|growth|biofilm|metaboli|\bstrains?\b|lineage|bacterial|intracellular survival|dormancy|hypoxi|stress response|secretion|ESX|culture|pathogenesis|lipid",
    "molecular": r"protein|gene expression|transcription|\bRNA|structur(?:e|al)|cryo-?EM|crystal|enzyme|kinase|mechanism|domain|regulat|molecular|signal(?:l)?ing|binding|CRISPR|mutant|phosphorylation|epigenet|ribosom|proteasom|post-translation",
    "genomics": r"genom|sequencing|phylogen|\bWGS\b|\bSNPs?\b|bioinformat|transcriptom|proteom|metabolom|single-cell|machine learning|deep learning|variant|GWAS|genome-wide|multi-?omic|pangenom|artificial intelligence",
    "immunology": r"immun|T[- ]cell|macrophage|cytokine|granuloma|vaccin|\bBCG\b|antibod|interferon|neutrophil|inflamm|host response|antigen|\bMHC|dendritic|autophag|IL-\d|innate",
}.items()}


def fields(title, abstract, tags):
    """Một hoặc hai chuyên ngành nổi bật nhất. Rỗng nếu không đủ căn cứ."""
    score = {}
    tags = " ; ".join(tags)
    for k, rx in FIELDS.items():
        hits = [{m.lower() for m in rx.findall(x)} for x in (title, tags, abstract)]
        score[k] = (6 if k in ("resistance", "genomics") else 3) * min(len(hits[0]), 3) + 2 * min(len(hits[1]), 3) + min(len(hits[2]), 6)
    top = sorted(score, key=score.get, reverse=True)[:2]
    best = score[top[0]]
    return [k for k in top if score[k] >= 3 and score[k] >= 0.65 * best]


def entrez_date(art):
    for d in art.findall("./PubmedData/History/PubMedPubDate"):
        if d.get("PubStatus") == "entrez":
            return "%04d-%02d-%02d" % tuple(int(d.findtext(k)) for k in ("Year", "Month", "Day"))
    return ""


def fetch():
    journals = load_journals()
    found = json.loads(call("esearch.fcgi", {"term": QUERY, "datetype": "edat", "reldate": DAYS,
                                             "retmode": "json", "retmax": 9999}))["esearchresult"]
    ids = found["idlist"]
    if not ids or len(ids) < int(found["count"]):
        raise RuntimeError(f"PubMed trả về {len(ids)} trên {found['count']} bài")

    keep = {}
    for i in range(0, len(ids), 300):
        res = json.loads(call("esummary.fcgi", {"id": ",".join(ids[i:i + 300]), "retmode": "json"}))["result"]
        for pid in res["uids"]:
            for x in issns(res[pid].get("issn", "") + " " + res[pid].get("essn", "")):
                if x in journals:
                    keep[pid] = (journals[x], res[pid]["source"])
                    break

    items, wanted = [], list(keep)
    for i in range(0, len(wanted), 200):
        root = ET.fromstring(call("efetch.fcgi", {"id": ",".join(wanted[i:i + 200]), "retmode": "xml"}))
        for art in root.findall("PubmedArticle"):
            pid = art.findtext("./MedlineCitation/PMID")
            a = art.find("./MedlineCitation/Article")
            title = text(a.find("ArticleTitle")) or text(a.find("VernacularTitle"))
            types = {text(x) for x in a.findall("./PublicationTypeList/PublicationType")}
            if types & SKIP_TYPES or SKIP_TITLE.search(title):
                continue
            abstract = " ".join(text(x) for x in a.findall("./Abstract/AbstractText"))
            keywords = [text(x) for x in art.findall("./MedlineCitation/KeywordList/Keyword")]
            majors = [text(d) for m in art.findall("./MedlineCitation/MeshHeadingList/MeshHeading")
                      for d in [m.find("DescriptorName")]
                      if any(x.get("MajorTopicYN") == "Y" for x in m)]
            if not about_tb(title, abstract, keywords, majors):
                continue
            people = a.findall("./AuthorList/Author")
            first = ""
            if people:
                p = people[0]
                first = (text(p.find("LastName")) + " " + text(p.find("Initials"))).strip() or text(p.find("CollectiveName"))
            doi = next((text(x) for x in art.findall("./PubmedData/ArticleIdList/ArticleId") if x.get("IdType") == "doi"), "")
            pmc = next((text(x) for x in art.findall("./PubmedData/ArticleIdList/ArticleId") if x.get("IdType") == "pmc"), "")
            (sjr, cites), source = keep[pid]
            items.append({"id": pid, "t": title.rstrip("."), "j": source, "s": sjr, "c": cites, "d": entrez_date(art),
                          "a": first, "n": len(people), "k": kind(title, types),
                          "f": fields(title, abstract, keywords + majors), "doi": doi, "pmc": pmc})
    if not items:
        raise RuntimeError("không còn bài nào sau khi lọc")
    print(f"PubMed: {len(ids)} bài về lao trong {DAYS} ngày, {len(keep)} bài ở tạp chí được chọn, giữ {len(items)} bài")
    return items


def load_archive():
    if not ARCHIVE.exists():
        return {}
    rows = [json.loads(x) for x in ARCHIVE.read_text(encoding="utf-8").splitlines() if x.strip()]
    return {x["id"]: x for x in rows}


def mark_retracted(papers):
    """Bài trong kho có thể bị rút sau khi đăng. Giữ lại nhưng gắn cờ để trang web cảnh báo."""
    ids = list(papers)
    for i in range(0, len(ids), 300):
        res = json.loads(call("esummary.fcgi", {"id": ",".join(ids[i:i + 300]), "retmode": "json"}))["result"]
        for pid in ids[i:i + 300]:
            if "Retracted Publication" in res.get(pid, {}).get("pubtype", []):
                papers[pid]["x"] = 1


def update():
    papers = load_archive()
    before = len(papers)
    for x in fetch():
        # Giữ ngày đã ghi lần đầu để một bài không quay lại mục "Mới".
        x["d"] = papers.get(x["id"], x)["d"]
        papers[x["id"]] = x
    mark_retracted(papers)
    rows = sorted(papers.values(), key=lambda x: (x["d"], int(x["id"])))
    ARCHIVE.write_text("".join(json.dumps(x, ensure_ascii=False) + "\n" for x in rows), encoding="utf-8", newline="\n")
    UPDATED.write_text(datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ") + "\n", encoding="utf-8", newline="\n")
    print(f"Thêm {len(papers) - before} bài, kho lưu trữ có {len(papers)} bài")


def read_merged(papers, lessons, problems):
    out = {}
    path = ROOT / "papers" / "merged.txt"
    for n, line in enumerate((path.read_text(encoding="utf-8-sig") if path.exists() else "").splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        where = f"papers/merged.txt, dòng {n}"
        p = [x.strip() for x in line.split("|")]
        if len(p) != 3 or not all(p):
            problems.append(f"{where}: cần đủ 3 phần, cách nhau bằng dấu | (PMID | mã bài đọc hoặc - | ngày gộp)")
            continue
        pid, ids = p[0], [] if p[1] == "-" else [x.strip() for x in p[1].split(",") if x.strip()]
        try:
            date = datetime.datetime.strptime(p[2], "%d/%m/%Y").date().isoformat()
        except ValueError:
            problems.append(f"{where}: ngày '{p[2]}' chưa đúng, hãy viết như 31/12/2026")
            continue
        wrong = [x for x in ids if x not in lessons]
        if pid not in papers:
            problems.append(f"{where}: kho lưu trữ không có bài PMID {pid}")
        elif wrong:
            problems.append(f"{where}: không có bài đọc '{', '.join(wrong)}'")
        elif pid in out:
            problems.append(f"{where}: bài {pid} đã có ở một dòng khác")
        else:
            out[pid] = {"l": ids, "d": date}
    return out


def read_updates(papers, lessons, problems):
    """Các đợt cập nhật trong papers/updates/NĂM-THÁNG-NGÀY.md, mới nhất trước. Mẫu ở README.md cùng thư mục."""
    out, used = [], set()
    for path in sorted((ROOT / "papers" / "updates").glob("20*.md"), reverse=True):
        name, cur = f"papers/updates/{path.name}", None
        if not re.fullmatch(r"\d{4}-\d\d-\d\d", path.stem):
            problems.append(f"{name}: tên tệp phải có dạng 2027-01-04.md")
            continue
        found = []
        for n, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
            line, where = line.strip(), f"{name}, dòng {n}"
            if not line:
                continue
            m = re.fullmatch(r"## *(\d+) *\| *(.+)", line)
            if m:
                cur = {"id": m.group(1), "l": [x.strip() for x in m.group(2).split(",") if x.strip()], "on": path.stem, "at": where}
                found.append(cur)
                wrong = [x for x in cur["l"] if x not in lessons]
                if cur["id"] not in papers:
                    problems.append(f"{where}: kho lưu trữ không có bài PMID {cur['id']}")
                if wrong:
                    problems.append(f"{where}: không có bài đọc '{', '.join(wrong)}'")
                for x in cur["l"]:
                    if (cur["id"], x) in used:
                        problems.append(f"{where}: bài {cur['id']} đã có trong bài đọc {x}")
                    used.add((cur["id"], x))
            elif cur and line[:3] in ("vi:", "en:") and line[:2] not in cur:
                cur[line[:2]] = line[3:].strip()
            else:
                problems.append(f"{where}: cần dòng '## PMID | mã bài đọc', 'vi: ...' hoặc 'en: ...'")
        for x in found:
            if not x.get("vi") or not x.get("en"):
                problems.append(f"{x['at']}: thiếu phần vi hoặc en")
            del x["at"]
        out += found
    return out


def build(lessons, problems):
    """Trả về nội dung papers-data.js. build_site.py gọi hàm này."""
    papers = load_archive()
    merged = read_merged(papers, lessons, problems)
    updates = read_updates(papers, lessons, problems)
    for u in updates:
        m = merged.setdefault(u["id"], {"l": [], "d": u["on"]})
        m["l"] = sorted(set(m["l"]) | set(u["l"]))
    items = sorted(papers.values(), key=lambda x: (x["d"], x["s"] or 0), reverse=True)
    items = [dict(x, m=merged[x["id"]]) if x["id"] in merged else x for x in items]
    data = {"updated": UPDATED.read_text(encoding="utf-8").strip() if UPDATED.exists() else "",
            "recent": RECENT, "sjr_year": SJR_YEAR, "items": items, "updates": updates}
    return "window.TB_PAPERS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";\n"


if __name__ == "__main__":
    try:
        update()
    except (RuntimeError, ValueError, KeyError, ET.ParseError) as e:
        sys.exit(f"Không lấy được bài mới, kho lưu trữ giữ nguyên: {e}")
