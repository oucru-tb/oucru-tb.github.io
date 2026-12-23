"""Write one small text file per reading for the question box (site/assets/ask/).

Each file holds the reading cut into passages: a paragraph, a list item or a
table row. The chatbot cites passages by position, so the page can show the
reader the exact words behind an answer.
"""
import json
import re
import shutil

DROP = re.compile(r"^(tự kiểm tra|câu hỏi tự lượng giá|đọc thêm|tài liệu tham khảo|nguồn tham khảo|check yourself|check your understanding|self[- ]check|further reading|references|sources?|bài tập|exercises?)\b", re.I)


def clean(s):
    s = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", s)
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"<[a-zA-Z/][^>]*>", "", s)
    s = s.replace("**", "").replace("`", "")
    s = re.sub(r"(?<![\w*])\*([^*\n]+)\*(?![\w*])", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()


def cells(row):
    return [clean(c) for c in row.strip().strip("|").split("|")]


def interactive(kind, body, lang):
    """Only blocks that state facts. Quizzes hold wrong options, so they stay out."""
    if kind not in ("vn", "flashcards", "reveal"):
        return []
    try:
        data = json.loads(body)
    except ValueError:
        return []
    if kind == "vn":
        text = data.get(lang) or data.get("en") or data.get("text") or ""
        head = "Ở Việt Nam" if lang == "vi" else "In Viet Nam"
        return [{"t": head, "h": 1}] + passages(text, lang)
    if kind == "reveal":
        items = data if isinstance(data, list) else data.get("items", [])
        return [{"t": clean("%s %s" % (c["q"], c["a"]))} for c in items if c.get("q") and c.get("a")]
    cards = data if isinstance(data, list) else data.get("cards", [])
    return [{"t": clean("%s: %s" % (c["front"], c["back"]))} for c in cards if isinstance(c, dict) and c.get("front") and c.get("back")]


def passages(md, lang):
    out, para = [], []
    skip = 0  # heading level of a section being left out

    def flush():
        t = clean(" ".join(para))
        para.clear()
        if t:
            out.append({"t": t})

    lines = md.split("\n")
    i = 0
    while i < len(lines):
        ln = lines[i]
        fence = re.match(r"^\s*```(\w*)", ln)
        if fence:
            flush()
            body = []
            i += 1
            while i < len(lines) and not re.match(r"^\s*```\s*$", lines[i]):
                body.append(lines[i])
                i += 1
            i += 1
            if fence.group(1):
                out.extend(interactive(fence.group(1), "\n".join(body), lang))
            elif not skip and "\n".join(body).strip():
                out.append({"t": "\n".join(body).strip()})
            continue
        head = re.match(r"^(#{1,6})\s+(.+)$", ln)
        if head:
            flush()
            level, t = len(head.group(1)), clean(head.group(2))
            if skip and level <= skip:
                skip = 0
            if not skip:
                if DROP.match(t):
                    skip = level
                elif level > 1:
                    out.append({"t": t, "h": 1})
            i += 1
            continue
        if skip:
            i += 1
            continue
        if ln.lstrip().startswith("|"):
            flush()
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                rows.append(cells(lines[i]))
                i += 1
            rows = [r for r in rows if not all(re.fullmatch(r":?-*:?", c) for c in r)]
            if rows:
                th = " | ".join(rows[0])
                out.append({"t": th})
                out.extend({"t": " | ".join(r), "th": th} for r in rows[1:])
            continue
        if re.match(r"^\*\*[^*]+:\*\*", ln) and not any("h" in b for b in out):
            i += 1  # Status, Time, Reviewer and similar lines at the top
            continue
        if not ln.strip():
            flush()
        elif re.match(r"^\s*([-*+]|\d+[.)])\s+", ln):
            flush()
            para.append(re.sub(r"^\s*([-*+]|(\d+[.)]))\s+", lambda m: (m.group(2) + " ") if m.group(2) else "", ln))
        else:
            para.append(re.sub(r"^\s*>\s?", "", ln))
        i += 1
    flush()
    # A heading with nothing under it says nothing.
    return [b for k, b in enumerate(out) if not (b.get("h") and (k + 1 == len(out)))]


def write(out_dir, docs):
    """docs: (id, lang, title, status, markdown)"""
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True)
    n = 0
    for did, lang, title, status, md in docs:
        blocks = passages(md, lang)
        if not blocks:
            continue
        body = {"id": did, "title": clean(title), "status": status, "blocks": blocks}
        (out_dir / f"{did}.{lang}.json").write_text(json.dumps(body, ensure_ascii=False), encoding="utf-8")
        n += 1
    return n
