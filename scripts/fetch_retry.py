# -*- coding: utf-8 -*-
import io, json, os, subprocess, time
from PIL import Image
import importlib.util
spec = importlib.util.spec_from_file_location('fm', '/tmp/gen/fetch_media.py')
# don't exec it; just re-read SLUG by parsing
src = open('/tmp/gen/fetch_media.py', encoding='utf8').read()
ns = {}
exec(src[src.index('SLUG = {'):src.index('UA =')], ns)
SLUG = ns['SLUG']
OUT = '/tmp/oucru-tb-course/site/media'
M = json.load(open('/tmp/gen/media.json'))
try:
    out = json.load(open('/tmp/gen/media_local.json'))
except Exception:
    out = {}
UA = 'OUCRU-TB-Course/1.0 (https://github.com/oucru/oucru-tb-course)'
todo = []
for key, meta in M.items():
    name = key.split(':', 1)[1]
    slug = SLUG.get(name)
    if slug and not os.path.exists(f'{OUT}/{slug}.jpg'):
        todo.append((name, slug, meta))
    elif slug:
        out[name] = {'file': 'media/' + slug + '.jpg', 'page': meta['page'], 'lic': meta['lic'], 'by': meta['by']}
print('todo', len(todo), flush=True)
for name, slug, meta in todo:
    raw = f'/tmp/gen/raw_{slug}'
    code = ''
    for attempt in range(12):
        r = subprocess.run(['curl', '-sL', '--max-time', '90', '-A', UA,
                            '-H', 'Accept: image/*', '-o', raw, '-w', '%{http_code}',
                            meta['src']], capture_output=True, text=True)
        code = r.stdout.strip()
        if code == '200':
            break
        print('retry', slug, code, flush=True)
        time.sleep(300)
    if code != '200':
        print('FAILED', slug, code, flush=True)
        continue
    im = Image.open(raw).convert('RGB')
    if im.width > 900:
        im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/{slug}.jpg', 'JPEG', quality=82)
    out[name] = {'file': 'media/' + slug + '.jpg', 'page': meta['page'], 'lic': meta['lic'], 'by': meta['by']}
    print('ok', slug, os.path.getsize(f'{OUT}/{slug}.jpg') // 1024, 'kB', flush=True)
    json.dump(out, open('/tmp/gen/media_local.json', 'w'), ensure_ascii=False, indent=1)
    time.sleep(240)
json.dump(out, open('/tmp/gen/media_local.json', 'w'), ensure_ascii=False, indent=1)
print('have', len(out), 'of', len(M))
