#!/usr/bin/env python3
"""Gom các tệp trong knowledge-graph/ thành site/assets/graph-data.js.

Trang web mở được cả khi không có mạng (file://), nên dữ liệu đồ thị phải nằm
trong một tệp JavaScript thay vì được tải bằng fetch. Chạy lại lệnh này mỗi khi
sửa knowledge-graph/*.json:

    python3 scripts/build_graph.py
"""
import json
import math
import random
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


def layout(g, iters=900, seed=7):
    """Tính sẵn vị trí các nút, lưu vào tệp dữ liệu.

    Dùng thuật toán Fruchterman-Reingold, chỉ dùng thư viện chuẩn của Python để
    chạy được trên mọi máy. Trước đây trình duyệt phải chạy mô phỏng lực cho hơn
    một trăm nút ngay khi mở trang, rất nặng; tính sẵn ở đây một lần thì trang
    chỉ còn việc vẽ. Toạ độ ghi theo thang 0 đến 1 để trang tự co giãn theo
    khung hình.
    """
    rnd = random.Random(seed)
    nodes = g["nodes"]
    idx = {n["id"]: i for i, n in enumerate(nodes)}
    k = len(nodes)
    if k < 2:
        for n in nodes:
            n["x"] = n["y"] = 0.5
        return
    px = [0.0] * k
    py = [0.0] * k
    for i in range(k):
        a = 2 * math.pi * i / k
        px[i] = 0.5 + 0.4 * math.cos(a) + rnd.uniform(-0.01, 0.01)
        py[i] = 0.5 + 0.4 * math.sin(a) + rnd.uniform(-0.01, 0.01)
    edges = [(idx[e["source"]], idx[e["target"]]) for e in g["edges"]]
    dist = 1.15 * math.sqrt(1.0 / k)   # khoảng cách mong muốn giữa hai nút
    temp = 0.12
    cool = temp / (iters + 1)
    for _ in range(iters):
        dx = [0.0] * k
        dy = [0.0] * k
        for i in range(k - 1):
            xi, yi = px[i], py[i]
            for j in range(i + 1, k):
                ux = xi - px[j]
                uy = yi - py[j]
                d2 = ux * ux + uy * uy
                if d2 < 1e-9:
                    ux, uy, d2 = rnd.uniform(-1e-3, 1e-3), rnd.uniform(-1e-3, 1e-3), 1e-6
                d = math.sqrt(d2)
                f = dist * dist / d2    # lực đẩy k^2/d, chia thêm d để chuẩn hoá véc tơ
                dx[i] += ux * f
                dy[i] += uy * f
                dx[j] -= ux * f
                dy[j] -= uy * f
        for a, b in edges:
            ux = px[a] - px[b]
            uy = py[a] - py[b]
            d = math.sqrt(ux * ux + uy * uy) or 1e-6
            f = d / dist                # lực hút d^2/k, chia thêm d để chuẩn hoá
            dx[a] -= ux * f
            dy[a] -= uy * f
            dx[b] += ux * f
            dy[b] += uy * f
        for i in range(k):
            d = math.sqrt(dx[i] * dx[i] + dy[i] * dy[i]) or 1e-9
            lim = min(d, temp)
            px[i] += dx[i] / d * lim
            py[i] += dy[i] / d * lim
        temp -= cool
    x0, x1 = min(px), max(px)
    y0, y1 = min(py), max(py)
    # Co giãn đều theo cả hai chiều để không làm méo hình dạng của đồ thị.
    scale = 1.0 / max(x1 - x0, y1 - y0, 1e-6)
    ox = (1.0 - (x1 - x0) * scale) / 2
    oy = (1.0 - (y1 - y0) * scale) / 2
    for n, x, y in zip(nodes, px, py):
        n["x"] = round((x - x0) * scale + ox, 4)
        n["y"] = round((y - y0) * scale + oy, 4)


def main():
    graphs = []
    problems = []
    for f in sorted(SRC.glob("*.json")):
        g = json.loads(f.read_text(encoding="utf-8"))
        problems += check(g, f.name)
        if not problems:
            layout(g)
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
