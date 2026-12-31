"""Stamp a version into the built site so browsers never show an old copy.

GitHub Pages lets browsers keep every file for 10 minutes. After build_site.py, this script
hashes the site's code and content, adds ?v=<hash> to each assets/ link in index.html and
writes site/version.json, which assets/update.js reads to notice a new version.
Only the GitHub workflow runs it. Do not commit the index.html it changes.
"""
import hashlib
import json
import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"


def main():
    page = SITE / "index.html"
    html = page.read_text(encoding="utf-8")
    html = re.sub(r'((?:href|src)="assets/[^"?]+)\?v=[0-9a-f]+"', r'\1"', html)
    html = re.sub(r'(<meta name="tb-version" content=")[^"]*"', r'\1"', html)
    h = hashlib.sha256(html.encode())
    for f in sorted((SITE / "assets").iterdir()):
        if f.is_file():
            h.update(f.name.encode() + b"\0" + f.read_bytes())
    v = h.hexdigest()[:12]
    html, links = re.subn(r'((?:href|src)="assets/[^"?]+)"', rf'\1?v={v}"', html)
    html, metas = re.subn(r'(<meta name="tb-version" content=")"', rf'\g<1>{v}"', html)
    if not links or metas != 1:
        raise SystemExit("index.html: assets links or the tb-version meta tag not found")
    page.write_text(html, encoding="utf-8", newline="\n")
    (SITE / "version.json").write_text(json.dumps({"version": v}) + "\n", encoding="utf-8")
    print(f"version {v}: {links} links stamped")


if __name__ == "__main__":
    main()
