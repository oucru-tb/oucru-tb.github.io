# -*- coding: utf-8 -*-
"""Re-encode every image in site/media for the web: max 820 px wide,
progressive JPEG q78 plus a WebP copy. Idempotent."""
import os, json, glob
from PIL import Image

OUT = '/tmp/oucru-tb-course/site/media'
SRC = '/tmp/gen'   # raw_* originals, when they are still around
MAXW = 820
before = after = 0
for jpg in sorted(glob.glob(f'{OUT}/*.jpg')):
    slug = os.path.basename(jpg)[:-4]
    raw = f'{SRC}/raw_{slug}'
    src = raw if os.path.exists(raw) else jpg
    before += os.path.getsize(jpg)
    im = Image.open(src).convert('RGB')
    if im.width > MAXW:
        im = im.resize((MAXW, round(im.height * MAXW / im.width)), Image.LANCZOS)
    im.save(jpg, 'JPEG', quality=78, optimize=True, progressive=True)
    im.save(f'{OUT}/{slug}.webp', 'WEBP', quality=72, method=4)
    after += os.path.getsize(jpg) + os.path.getsize(f'{OUT}/{slug}.webp')
    print(f'{slug}: {im.width}px  jpg {os.path.getsize(jpg)//1024} kB  webp {os.path.getsize(f"{OUT}/{slug}.webp")//1024} kB')
print(f'jpg before {before//1024} kB -> jpg+webp {after//1024} kB')
