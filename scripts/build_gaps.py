#!/usr/bin/env python3
"""Tìm chỗ trống trong đồ thị kiến thức và ghi site/assets/gaps-data.js.

Đọc site/assets/graph-data.js, tức bản đồ thị mà trang web đang dùng, nên mọi mã
quan hệ ở đây đều có thật trên trang. Chạy lại sau mỗi lần sửa đồ thị:

    python3 scripts/build_graph.py
    python3 scripts/build_gaps.py

Ba nhóm chỗ trống:

1. Cặp khái niệm gần nhau mà chưa có quan hệ nào nối trực tiếp. "Gần nhau" nghĩa
   là hai khái niệm cùng nối tới nhiều khái niệm thứ ba. Cặp nào còn xuất hiện
   chung trong một bài đọc thì xếp lên trước, vì người học hay hỏi về cặp đó.
2. Cặp khái niệm có hai quan hệ ngược chiều nhau. Cặp đã được đánh dấu `see_also`
   là đã rà; cặp chưa đánh dấu thì cần người duyệt xem.
3. Quan hệ chỉ dựa vào một bài báo, xếp theo mức cần củng cố: quan hệ nằm trong
   nhiều bài đọc, quan hệ chỉ trích từ tóm tắt, quan hệ chưa đọc lại lần hai và
   quan hệ đang chờ người chuyên môn xem được xếp lên trước.

Chỉ dùng thư viện chuẩn của Python.
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GRAPH = ROOT / "site" / "assets" / "graph-data.js"
OUT = ROOT / "site" / "assets" / "gaps-data.js"

# Hai loại quan hệ ngược chiều nhau khi đứng trên cùng một cặp khái niệm.
OPPOSITE = [
    ("detects", "misses"),
    ("predicts", "not_predict"),
    ("models", "not_model"),
    ("increases_risk", "decreases_risk"),
    ("increases_risk", "no_effect"),
    ("increases_risk", "not_predict"),
    ("decreases_risk", "no_effect"),
    ("decreases_risk", "no_effect_full"),
    ("prevents", "no_effect"),
    ("prevents", "no_effect_full"),
    ("confers", "no_resistance"),
    ("recommended_for", "not_recommended"),
    ("noninferior", "not_noninferior"),
    ("limits", "promotes"),
    ("inhibits", "activates"),
    ("inhibits", "promotes"),
    ("activates", "no_effect"),
    ("improves", "no_effect"),
    ("reduces", "promotes"),
    ("penetrates", "poor_penetrates"),
    ("treats", "not_recommended"),
    ("required_for", "no_effect"),
    ("promotes", "no_effect"),
    ("promotes", "no_effect_full"),
    ("reduces", "no_effect"),
    ("reduces", "no_effect_full"),
    ("treats", "no_effect"),
    ("treats", "no_effect_full"),
    ("predicts", "no_effect"),
    ("causes", "no_effect"),
    ("limits", "no_effect"),
    ("inhibits", "no_effect"),
    ("detects", "no_effect"),
    ("cross_res", "no_resistance"),
    ("improves", "no_effect_full"),
    ("improves", "not_noninferior"),
]
OPP = {tuple(sorted(p)) for p in OPPOSITE}

# Bằng chứng yếu hơn người: quan hệ dựa vào các nguồn này cần củng cố sớm hơn.
WEAK = ("ống nghiệm", "in vitro", "chuột", "khỉ", "cá ngựa vằn", "động vật",
        "tính toán", "mô phỏng", "tế bào", "cấu trúc")

MAX_PAIRS = 300          # cặp chưa nối, đã xếp hạng
MAX_THIN = 700           # quan hệ chỉ dựa vào một bài báo
SHARED_MIN = 3           # số khái niệm chung tối thiểu để coi là "gần nhau"
DEG_MIN = 5              # khái niệm quá ít quan hệ thì phần chung không nói lên điều gì
DEG_MAX = 60             # khái niệm quá rộng (Bệnh lao) nối với mọi thứ, bỏ qua


def load():
    raw = GRAPH.read_text(encoding="utf-8").strip()
    return json.loads(raw[raw.index("{"):].rstrip(";"))


def refs_of(e):
    """Các tài liệu đứng sau một quan hệ, kể cả nguồn thêm trong `more`."""
    out = []
    for part in [e] + e.get("more", []):
        key = (part.get("check") or {}).get("ref")
        if key and key not in out:
            out.append(key)
    return out


def cite(g, key):
    r = g["refs"].get(key) or {}
    who = (r.get("authors") or "").split(",")[0].split(" et al")[0].strip().rstrip(".")
    return {"t": "%s %s" % (who, r.get("year", "")), "pmid": r.get("pmid", ""), "doi": r.get("doi", "")}


def pairs_without_relation(g, nodes, adj, joined):
    """Cặp khái niệm cùng nối tới nhiều khái niệm thứ ba mà chưa có quan hệ nào."""
    shared = defaultdict(list)
    for mid, around in adj.items():
        around = sorted(around)
        if len(around) > DEG_MAX:    # nút trung tâm nối với mọi thứ, không nói lên điều gì
            continue
        for i, a in enumerate(around):
            for b in around[i + 1:]:
                if (a, b) not in joined:
                    shared[(a, b)].append(mid)
    rows = []
    for (a, b), mids in shared.items():
        da, db = len(adj[a]), len(adj[b])
        # Một khái niệm rất rộng như "Bệnh lao" không nối thẳng với "Lao phổi" chỉ vì
        # hai khái niệm đó bao nhau, nên bỏ. Khái niệm quá ít quan hệ cũng bỏ, vì vài
        # khái niệm chung khi đó chỉ là hai đột biến cùng một gen.
        if len(mids) < SHARED_MIN or max(da, db) > DEG_MAX or min(da, db) < DEG_MIN:
            continue
        if len(mids) < 0.15 * min(da, db):
            continue
        together = sorted(set(nodes[a]["lessons"]) & set(nodes[b]["lessons"]))
        score = 10.0 * len(mids) / (da * db) ** 0.5 + 1.5 * min(len(together), 4)
        if nodes[a]["topic"] == nodes[b]["topic"]:
            score += 0.5
        rows.append({"a": a, "b": b, "n": len(mids),
                     "via": sorted(mids, key=lambda m: len(adj[m]))[:5],
                     "lessons": together[:4], "s": round(score, 2)})
    rows.sort(key=lambda r: (-r["s"], r["a"], r["b"]))
    return rows, len(rows)


def opposite_pairs(g, by_pair):
    """Cặp khái niệm mang hai quan hệ ngược chiều nhau."""
    rows = []
    for pair, group in by_pair.items():
        for i, e in enumerate(group):
            for f in group[i + 1:]:
                if tuple(sorted((e["rel"], f["rel"]))) not in OPP:
                    continue
                marked = f["id"] in (e.get("see_also") or []) or e["id"] in (f.get("see_also") or [])
                rows.append({"a": pair[0], "b": pair[1], "e": e["id"], "f": f["id"],
                             "marked": 1 if marked else 0})
    rows.sort(key=lambda r: (r["marked"], r["e"]))
    return rows


def thin_relations(g, nodes, adj):
    """Quan hệ chỉ dựa vào một bài báo, xếp theo mức cần củng cố."""
    rows = []
    for e in g["edges"]:
        refs = refs_of(e)
        if len(refs) != 1:
            continue
        check = e.get("check") or {}
        evidence = (e.get("evidence") or {}).get("vi", "")
        why, score = [], 1.0 * len(e["lessons"])
        if check.get("kind") == "abstract":
            why.append("abstract")
            score += 4
        if e.get("human_check"):
            why.append("human")
            score += 3
        if e.get("second_read") is False:
            why.append("once")
            score += 2
        if any(w in evidence for w in WEAK):
            why.append("weak")
            score += 1.5
        if e.get("term_check"):
            why.append("term")
        score += 0.02 * (len(adj[e["source"]]) + len(adj[e["target"]]))
        rows.append({"id": e["id"], "a": e["source"], "b": e["target"], "rel": e["rel"],
                     "note": (e.get("note") or {}).get("vi", ""),
                     "note_en": (e.get("note") or {}).get("en", ""),
                     "quote": check.get("quote", ""), "ref": cite(g, refs[0]),
                     "evidence": evidence, "evidence_en": (e.get("evidence") or {}).get("en", ""),
                     "why": why, "lessons": e["lessons"][:4],
                     "human": e.get("human_check") or "", "s": round(score, 2)})
    rows.sort(key=lambda r: (-r["s"], r["id"]))
    return rows[:MAX_THIN]


def main():
    if not GRAPH.exists():
        raise SystemExit("Chưa có %s, hãy chạy scripts/build_graph.py trước." % GRAPH.relative_to(ROOT))
    g = load()
    nodes = {n["id"]: n for n in g["nodes"]}
    adj, joined, by_pair = defaultdict(set), set(), defaultdict(list)
    for e in g["edges"]:
        adj[e["source"]].add(e["target"])
        adj[e["target"]].add(e["source"])
        pair = tuple(sorted((e["source"], e["target"])))
        joined.add(pair)
        by_pair[pair].append(e)

    pairs, pairs_found = pairs_without_relation(g, nodes, adj, joined)
    pairs = pairs[:MAX_PAIRS]
    opposite = opposite_pairs(g, by_pair)
    thin = thin_relations(g, nodes, adj)

    keep = {r[k] for r in pairs for k in ("a", "b")} | {m for r in pairs for m in r["via"]}
    keep |= {r[k] for r in opposite for k in ("a", "b")}
    keep |= {r[k] for r in thin for k in ("a", "b")}
    seen = {}
    for e in g["edges"]:
        if any(e["id"] == r[k] for r in opposite for k in ("e", "f")):
            seen[e["id"]] = {"rel": e["rel"], "note": (e.get("note") or {}).get("vi", ""),
                             "note_en": (e.get("note") or {}).get("en", ""),
                             "quote": (e.get("check") or {}).get("quote", ""),
                             "ref": cite(g, refs_of(e)[0]) if refs_of(e) else {},
                             "lessons": e["lessons"][:4],
                             "abstract": 1 if (e.get("check") or {}).get("kind") == "abstract" else 0}

    total_single = sum(1 for e in g["edges"] if len(refs_of(e)) == 1)
    data = {
        "meta": {"nodes": len(g["nodes"]), "edges": len(g["edges"]),
                 "single": total_single, "shown_thin": len(thin),
                 "abstract": sum(1 for e in g["edges"] if (e.get("check") or {}).get("kind") == "abstract"),
                 "human": sum(1 for e in g["edges"] if e.get("human_check")),
                 "pairs_found": pairs_found},
        "topics": g["topics"], "rel_types": g["rel_types"], "node_types": g["node_types"],
        "nodes": {i: {"label": nodes[i]["label"], "topic": nodes[i]["topic"], "type": nodes[i]["type"]}
                  for i in sorted(keep)},
        "edges": seen, "pairs": pairs, "opposite": opposite, "thin": thin,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("window.TB_GAPS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n",
                   encoding="utf-8")
    print("cặp chưa nối: %d (hiện %d), cặp trái chiều: %d (chưa đánh dấu %d), "
          "quan hệ một nguồn: %d (hiện %d)"
          % (pairs_found, len(pairs), len(opposite),
             sum(1 for r in opposite if not r["marked"]), total_single, len(thin)))
    print("đã ghi %s (%.0f KB)" % (OUT.relative_to(ROOT), OUT.stat().st_size / 1024), file=sys.stderr)


if __name__ == "__main__":
    main()
