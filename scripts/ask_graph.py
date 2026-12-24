"""Write the relations of the knowledge graph for the question box (site/assets/ask/graph-*.json).

Reads site/assets/graph-data.js, the same file the page uses, so the relation
ids the browser picks always exist here. A relation without a quotation from a
paper is left out: the question box must be able to show the words behind it.
"""
import json


def bucket(eid):
    """'p03e012' is kept in graph-p03, 'e012' in graph-e. src/logic.js does the same."""
    return eid[:-4] if len(eid) > 4 else "e"


def source(part, refs, lang):
    check = part.get("check") or {}
    ref = refs.get(check.get("ref"))
    if not check.get("quote") or not ref:
        return None
    out = {k: ref[k] for k in ("authors", "title", "journal", "year", "pmid", "doi", "erratum") if ref.get(k)}
    out["quote"] = check["quote"]
    if check.get("kind") == "abstract":
        out["abstract"] = 1
    evidence = (part.get("evidence") or {}).get(lang)
    if evidence:
        out["evidence"] = evidence
    return out


def relation(e, nodes, rels, refs, lang):
    first = source(e, refs, lang)
    if not first or not e.get("checked_against_source"):
        return None
    out = {
        "from": nodes[e["source"]]["label"][lang],
        "rel": rels[e["rel"]][lang],
        "to": nodes[e["target"]]["label"][lang],
        "note": (e.get("note") or {}).get(lang, ""),
        "sources": [first],
        "lessons": e["lessons"],
    }
    seen = {e["check"]["ref"]}
    for part in e.get("more", []):
        extra = source(part, refs, lang)
        if extra and part["check"]["ref"] not in seen and part.get("checked_against_source"):
            seen.add(part["check"]["ref"])
            out["sources"].append(extra)
    out["sources"] = out["sources"][:3]
    if e.get("see_also"):
        out["conflict"] = 1
    if e.get("second_read") is False:
        out["once"] = 1
    return out


def write(graph_js, out_dir):
    if not graph_js.exists():
        return 0
    raw = graph_js.read_text(encoding="utf-8").strip()
    g = json.loads(raw[raw.index("{"):].rstrip(";"))
    nodes = {n["id"]: n for n in g["nodes"]}
    n = 0
    for lang in ("vi", "en"):
        files = {}
        for e in g["edges"]:
            r = relation(e, nodes, g["rel_types"], g["refs"], lang)
            if r:
                files.setdefault(bucket(e["id"]), {})[e["id"]] = r
        for key, rows in files.items():
            (out_dir / f"graph-{key}.{lang}.json").write_text(json.dumps({"relations": rows}, ensure_ascii=False), encoding="utf-8")
        n = sum(len(rows) for rows in files.values())
    return n
