#!/usr/bin/env python3
"""Gom các tệp trong knowledge-graph/ thành site/assets/graph-data.js.

Đồ thị là MỘT đồ thị chung cho mọi giai đoạn: nodes.json là danh mục nút dùng
chung, mỗi tệp phase-XX.json chứa các quan hệ của một giai đoạn, refs.json chứa
tài liệu. Chạy lại lệnh này mỗi khi sửa một trong các tệp đó:

    python3 scripts/build_graph.py

Chỉ dùng thư viện chuẩn của Python.
"""
import json
import math
import random
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "knowledge-graph"
OUT = ROOT / "site" / "assets" / "graph-data.js"


def load(name):
    return json.loads((SRC / name).read_text(encoding="utf-8"))


def check(base, phases, refs):
    """Bắt lỗi trước khi dựng trang: nút trùng, quan hệ trỏ vào nút không có..."""
    bad, ids, seen, triples = [], set(), set(), {}
    for n in base["nodes"]:
        if n["id"] in ids:
            bad.append("nút trùng id %s" % n["id"])
        ids.add(n["id"])
        if n["type"] not in base["node_types"]:
            bad.append("nút %s có loại lạ %s" % (n["id"], n["type"]))
        if n["topic"] not in base["topics"]:
            bad.append("nút %s có chủ đề lạ %s" % (n["id"], n["topic"]))
    used = set()
    for p in phases:
        for e in p["relations"]:
            w = "phase-%s, quan hệ %s" % (p["phase"], e["id"])
            if e["id"] in seen:
                bad.append("%s: trùng id" % w)
            seen.add(e["id"])
            for side in ("source", "target"):
                used.add(e[side])
                if e[side] not in ids:
                    bad.append("%s: trỏ vào nút không có: %s" % (w, e[side]))
            if e["rel"] not in base["rel_types"]:
                bad.append("%s: loại quan hệ lạ %s" % (w, e["rel"]))
            key = (e["source"], e["rel"], e["target"])
            if key in triples:
                bad.append("%s: trùng nội dung với %s, hãy gộp vào trường more" % (w, triples[key]))
            triples[key] = e["id"]
            for part in [e] + e.get("more", []):
                for c in part.get("cites", []):
                    if c not in refs:
                        bad.append("%s: dẫn tài liệu không có: %s" % (w, c))
    for i in sorted(ids - used):
        bad.append("nút %s không có quan hệ nào" % i)
    return bad


def topic_centres(topics, size, links, rnd):
    """Đặt tâm các cụm chủ đề: cụm có nhiều quan hệ chung thì nằm gần nhau."""
    keys = list(topics)
    rad = {k: 0.53 * math.sqrt(size[k]) + 0.45 for k in keys}
    big = max(links.values()) if links else 1
    best = None
    for _ in range(60):
        order = keys[:]
        rnd.shuffle(order)
        pos = {k: [9 * math.cos(2 * math.pi * i / len(keys)), 6 * math.sin(2 * math.pi * i / len(keys))]
               for i, k in enumerate(order)}
        for step in range(400):
            for i, a in enumerate(keys):
                for b in keys[i + 1:]:
                    dx, dy = pos[b][0] - pos[a][0], pos[b][1] - pos[a][1]
                    d = math.hypot(dx, dy) or 1e-6
                    gap = d - rad[a] - rad[b]
                    pull = 0.03 * links.get((a, b), 0) / big * gap if gap > 0 else 0.35 * gap
                    ux, uy = dx / d * pull, dy / d * pull
                    pos[a][0] += ux; pos[a][1] += uy
                    pos[b][0] -= ux; pos[b][1] -= uy
            for k in keys:              # khung hình nằm ngang nên ép nhẹ theo chiều dọc
                pos[k][0] *= 0.998
                pos[k][1] *= 0.992
        cost = sum(v * math.hypot(pos[a][0] - pos[b][0], pos[a][1] - pos[b][1])
                   for (a, b), v in links.items())
        h = max(p[1] for p in pos.values()) - min(p[1] for p in pos.values())
        w = max(p[0] for p in pos.values()) - min(p[0] for p in pos.values())
        cost *= 1 + abs(w / max(h, 1e-6) - 1.7) * 0.5
        if best is None or cost < best[0]:
            best = (cost, pos)
    return best[1]


def layout(base, edges, seed=11, iters=420):
    """Tính sẵn vị trí từng chấm để trình duyệt chỉ còn việc vẽ.

    Mỗi chấm bị kéo về tâm chủ đề của nó và về phía các chấm có quan hệ, đồng
    thời các chấm đẩy nhau để không chồng lên nhau.
    """
    rnd = random.Random(seed)
    nodes = base["nodes"]
    idx = {n["id"]: i for i, n in enumerate(nodes)}
    top = [n["topic"] for n in nodes]
    size, links = {k: 0 for k in base["topics"]}, {}
    for k in top:
        size[k] += 1
    keys = list(base["topics"])
    pairs = set()
    for e in edges:
        a, b = idx[e["source"]], idx[e["target"]]
        pairs.add((min(a, b), max(a, b)))
        if top[a] != top[b]:
            k = tuple(sorted((top[a], top[b]), key=keys.index))
            links[k] = links.get(k, 0) + 1
    centre = topic_centres(base["topics"], size, links, rnd)
    deg = [0] * len(nodes)
    for a, b in pairs:
        deg[a] += 1
        deg[b] += 1
    px = [centre[t][0] + rnd.gauss(0, 0.3 * math.sqrt(size[t])) for t in top]
    py = [centre[t][1] + rnd.gauss(0, 0.3 * math.sqrt(size[t])) for t in top]
    for step in range(iters):
        heat = 1 - step / iters
        fx, fy = [0.0] * len(nodes), [0.0] * len(nodes)
        for a, b in pairs:
            dx, dy = px[b] - px[a], py[b] - py[a]
            d = math.hypot(dx, dy) or 1e-6
            same = top[a] == top[b]
            f = (0.10 if same else 0.012) * heat * min(d, 5) / d / math.sqrt(min(deg[a], deg[b]))
            fx[a] += dx * f; fy[a] += dy * f
            fx[b] -= dx * f; fy[b] -= dy * f
        for i, t in enumerate(top):
            fx[i] += (centre[t][0] - px[i]) * 0.028
            fy[i] += (centre[t][1] - py[i]) * 0.028
        for i in range(len(nodes)):
            px[i] += fx[i]
            py[i] += fy[i]
        for _ in range(2 if step < iters - 40 else 5):      # đẩy các chấm rời nhau
            grid = {}
            for i in range(len(nodes)):
                grid.setdefault((math.floor(px[i] / 1.4), math.floor(py[i] / 1.4)), []).append(i)
            for (gx, gy), cell in grid.items():
                near = [j for ox in (-1, 0, 1) for oy in (-1, 0, 1) for j in grid.get((gx + ox, gy + oy), ())]
                for i in cell:
                    for j in near:
                        if j <= i:
                            continue
                        dx, dy = px[j] - px[i], py[j] - py[i]
                        d2 = dx * dx + dy * dy
                        want = 1.0 if top[i] == top[j] else 1.7
                        if d2 < want * want:
                            d = math.sqrt(d2) or 1e-6
                            if d2 < 1e-9:
                                dx, dy = rnd.uniform(-1, 1), rnd.uniform(-1, 1)
                                d = math.hypot(dx, dy)
                            m = 0.45 * (want - d) / d if d2 >= 1e-9 else 0.3 / d
                            px[i] -= dx * m; py[i] -= dy * m
                            px[j] += dx * m; py[j] += dy * m
    x0, y0 = min(px), min(py)
    for n, x, y in zip(nodes, px, py):
        n["x"], n["y"] = round(x - x0, 2), round(y - y0, 2)


def main():
    base, refs = load("nodes.json"), load("refs.json")
    phases = [json.loads(f.read_text(encoding="utf-8")) for f in sorted(SRC.glob("phase-*.json"))]
    old = [p for p in phases if "relations" not in p]
    if old:
        raise SystemExit("Có tệp phase-*.json theo cấu trúc cũ, hãy thay bằng tệp mới.")
    bad = check(base, phases, refs)
    if bad:
        for line in bad:
            print("ERROR " + line, file=sys.stderr)
        raise SystemExit("%d lỗi trong knowledge-graph/; chưa ghi graph-data.js" % len(bad))
    edges = [e for p in phases for e in p["relations"]]
    layout(base, edges)
    data = {"topics": base["topics"], "node_types": base["node_types"], "rel_types": base["rel_types"],
            "phases": [{k: p[k] for k in ("phase", "title", "missing_lessons")} for p in phases],
            "nodes": base["nodes"], "edges": edges, "refs": refs}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("window.TB_GRAPH=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n",
                   encoding="utf-8")
    for p in phases:
        print("phase %s: %d quan hệ" % (p["phase"], len(p["relations"])))
    print("tổng: %d nút, %d quan hệ, %d tài liệu; đã ghi %s"
          % (len(base["nodes"]), len(edges), len(refs), OUT.relative_to(ROOT)))


if __name__ == "__main__":
    main()
