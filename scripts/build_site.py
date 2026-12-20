#!/usr/bin/env python3
"""Collect the course Markdown into site/assets/data.js so the site opens offline (file://) or on GitHub Pages."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
TRACK_KEYS = {"bioinformatician", "microbiologist", "clinician"}


def read(p):
    return p.read_text(encoding="utf-8") if p.exists() else ""


def title_of(md, fallback):
    m = re.search(r"^# (.+)$", md, re.M)
    return m.group(1).strip() if m else fallback


def field(md, *names):
    for n in names:
        m = re.search(r"^\*\*" + re.escape(n) + r":\*\*\s*(.+)$", md, re.M)
        if m:
            return m.group(1).strip()
    return ""


def status_of(md):
    s = field(md, "Status", "Trạng thái").lower()
    if s.startswith("reviewed") or s.startswith("đã duyệt"):
        return "reviewed"
    if s.startswith("draft") or s.startswith("bản nháp"):
        return "draft"
    return "planned"


def minutes(md):
    m = re.search(r"~(\d+)", field(md, "Time", "Thời gian"))
    return int(m.group(1)) if m else 60


def lesson_type(md):
    t = field(md, "Type").split("|")[0].strip().lower()
    return t if t in {"learn", "bench", "genome", "case"} else "learn"


def phase_meta(readme):
    m = re.search(r"^# Phase (\d+): (.+)$", readme, re.M)
    tracks = field(readme, "Tracks")
    return (m.group(2).strip() if m else ""), tracks


def main():
    phases = []
    for pdir in sorted((ROOT / "phases").iterdir()):
        if not pdir.is_dir():
            continue
        num = pdir.name[:2]
        en_title, tracks = phase_meta(read(pdir / "README.md"))
        vi_readme = read(pdir / "README.vi.md")
        mv = re.search(r"^# Giai đoạn \d+: (.+)$", vi_readme, re.M)
        intro_en = read(pdir / "INTRO.md")
        intro_vi = read(pdir / "INTRO.vi.md")
        lessons = []
        for ldir in sorted(pdir.iterdir()):
            if not ldir.is_dir():
                continue
            en = read(ldir / "docs" / "en.md")
            vi = read(ldir / "docs" / "vi.md")
            quiz = json.loads(read(ldir / "quiz.json") or "{}")
            lessons.append({
                "id": f"{num}-{ldir.name[:2]}",
                "slug": ldir.name,
                "path": str(ldir.relative_to(ROOT)),
                "title": {"en": title_of(en, ldir.name), "vi": title_of(vi, title_of(en, ldir.name))},
                "type": lesson_type(en),
                "mins": minutes(en),
                "status": {"en": status_of(en), "vi": status_of(vi)},
                "md": {"en": en, "vi": vi},
                "quiz": quiz.get("questions", []),
            })
        phases.append({
            "num": num,
            "slug": pdir.name,
            "title": {"en": en_title, "vi": mv.group(1).strip() if mv else en_title},
            "tracks": tracks,
            "intro": {"en": intro_en, "vi": intro_vi},
            "lessons": lessons,
        })
    paths = {}
    for f in sorted((ROOT / "learning-paths").glob("*.json")):
        d = json.loads(read(f))
        if d.get("id") in TRACK_KEYS:
            paths[d["id"]] = d
    pages = {}
    for key, base in {
        "glossary": "glossary/terms",
        "myths": "glossary/myths",
        "regimens": "cheatsheets/regimens",
        "resistance": "cheatsheets/resistance-mutations",
        "diagnostics": "cheatsheets/diagnostic-algorithm",
        "about": "docs/about",
    }.items():
        pages[key] = {"en": read(ROOT / f"{base}.en.md"), "vi": read(ROOT / f"{base}.vi.md")}
    data = {"phases": phases, "paths": paths, "pages": pages}
    out = SITE / "assets" / "data.js"
    out.write_text("window.TB_DATA=" + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")
    n = sum(len(p["lessons"]) for p in phases)
    w = sum(1 for p in phases for l in p["lessons"] if l["status"]["en"] != "planned")
    print(f"wrote {out.relative_to(ROOT)}: {len(phases)} phases, {n} lessons, {w} written")


if __name__ == "__main__":
    main()
