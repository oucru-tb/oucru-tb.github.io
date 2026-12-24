#!/usr/bin/env python3
"""Gom các tệp trong knowledge-graph/ thành site/assets/graph-data.js.

Trang web mở được cả khi không có mạng (file://), nên dữ liệu đồ thị phải nằm
trong một tệp JavaScript thay vì được tải bằng fetch. Chạy lại lệnh này mỗi khi
sửa knowledge-graph/*.json:

    python3 scripts/build_graph.py
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "knowledge-graph"
OUT = ROOT / "site" / "assets" / "graph-data.js"


def check(g, where):
    """Bắt lỗi trước khi dựng trang: nút trùng, quan hệ trỏ vào nút không có."""
    problems = []
    ids = set()
    for n in g["nodes"]:
        if n["id"] in ids:
            problems.append("%s: nút trùng id %s" % (where, n["id"]))
        ids.add(n["id"])
        if n["type"] not in g["node_types"]:
            problems.append("%s: nút %s có loại lạ %s" % (where, n["id"], n["type"]))
    for e in g["edges"]:
        for side in ("source", "target"):
            if e[side] not in ids:
                problems.append("%s: quan hệ %s trỏ vào nút không có: %s" % (where, e["id"], e[side]))
        if e["rel"] not in g["rel_types"]:
            problems.append("%s: quan hệ %s có loại lạ %s" % (where, e["id"], e["rel"]))
        for c in e.get("cites", []):
            if c not in g["refs"]:
                problems.append("%s: quan hệ %s dẫn tài liệu không có: %s" % (where, e["id"], c))
    return problems


def main():
    graphs = []
    problems = []
    for f in sorted(SRC.glob("*.json")):
        g = json.loads(f.read_text(encoding="utf-8"))
        problems += check(g, f.name)
        graphs.append(g)
    if problems:
        for line in problems:
            print("ERROR " + line, file=sys.stderr)
        raise SystemExit("%d lỗi trong knowledge-graph/; chưa ghi graph-data.js" % len(problems))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("window.TB_GRAPHS=" + json.dumps(graphs, ensure_ascii=False) + ";\n",
                   encoding="utf-8")
    for g in graphs:
        done = sum(1 for e in g["edges"] if e.get("checked_against_source"))
        print("%s: %d nút, %d quan hệ, %d đã đối chiếu bản gốc"
              % (g["id"], len(g["nodes"]), len(g["edges"]), done))
    print("đã ghi " + str(OUT.relative_to(ROOT)))


if __name__ == "__main__":
    main()
