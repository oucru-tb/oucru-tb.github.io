#!/usr/bin/env python3
"""Chuyển danh mục đột biến của WHO thành site/assets/who-cat-data.js.

Nguồn: Web Annex C (Simplified Graded Mutation List) của tài liệu
"Catalogue of mutations in Mycobacterium tuberculosis complex and their
association with drug resistance", ấn bản 3, WHO, 2026.
Tải tệp Excel tại https://iris.who.int/handle/10665/387952 (Web Annex C),
giấy phép CC BY-NC-SA 3.0 IGO.

    python3 scripts/build_who_catalogue.py duong-dan/annexC.xlsx

Chỉ giữ các đột biến nhóm 1, 2 và 5 theo cột FINAL CONFIDENCE GRADING. Nhóm 3
(chưa rõ ý nghĩa) và nhóm 4 (tạm thời không liên quan) chiếm phần lớn danh mục
và không được đưa lên trang web, vì tệp sẽ quá nặng; trang web nói rõ điều này.
Cần openpyxl: pip install openpyxl
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "assets" / "who-cat-data.js"
GRADE = {"1) Assoc w R": 1, "2) Assoc w R - Interim": 2, "5) Not assoc w R": 5}
EDITION = {"edition": 3, "year": 2026,
           "url": "https://iris.who.int/handle/10665/387952",
           "licence": "CC BY-NC-SA 3.0 IGO",
           "annex": "Web Annex C: simplified graded mutation list"}


def main(path):
    import openpyxl
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    ws = wb["Simplified_Graded_Mutation_List"]
    rows = ws.iter_rows(values_only=True)
    head = [str(h) for h in next(rows)]
    drugs = {}
    kept = 0
    for r in rows:
        d = dict(zip(head, r))
        grade = GRADE.get((d["FINAL CONFIDENCE GRADING"] or "").strip())
        if not grade:
            continue
        gene, _, variant = str(d["variant"]).partition("_")
        rnd = lambda v, n: round(v, n) if isinstance(v, (int, float)) else None
        count = lambda v: v if isinstance(v, int) else None
        drugs.setdefault(d["drug"], []).append([
            gene, variant, grade, count(d["MUT present_pheno R"]), count(d["MUT present_pheno S"]),
            rnd(d["PPV SOLO"], 3), rnd(d["SENSITIVITY"], 4), rnd(d["SPECIFICITY"], 5),
            str(d["SUPPLEMENTARY GRADING CONSIDERATIONS"] or ""), str(d["comment"] or ""),
        ])
        kept += 1
    for v in drugs.values():
        v.sort(key=lambda x: (x[2], -(x[3] or 0), x[0], x[1]))
    data = {"meta": EDITION, "cols": ["gene", "variant", "grade", "present_R", "present_S",
                                      "ppv_solo", "sens", "spec", "rule", "comment"],
            "drugs": drugs}
    OUT.write_text("window.TB_WHO_CAT=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n",
                   encoding="utf-8")
    print("%d đột biến, %d thuốc; đã ghi %s (%.1f KB)"
          % (kept, len(drugs), OUT.relative_to(ROOT), OUT.stat().st_size / 1024))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
