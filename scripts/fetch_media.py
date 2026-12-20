# -*- coding: utf-8 -*-
"""Download the Commons images into the repo so the site does not hotlink."""
import io, json, os, subprocess, time
from PIL import Image

OUT = '/tmp/oucru-tb-course/site/media'
os.makedirs(OUT, exist_ok=True)
M = json.load(open('/tmp/gen/media.json'))

SLUG = {
    'Acid-Fast Bacilli (Mycobacterium tuberculosis) under microscope after Ziehl Neelsen staining.jpg': 'zn-smear',
    'M tuberculosis sputum.jpg': 'zn-sputum',
    'Fluorescence Microscopy of Mycobacterium tuberculosis Following Auramine O Staining.jpg': 'auramine',
    'M. tuberculosis in a sputum smear is stained using fluorescent auramine with acridine orange counterstain.jpg': 'auramine-cdc',
    'M-tuberculosis-on-Lowenstein-Jensen.jpg': 'lj-culture',
    '51638435426e102731be8o.png': 'mtb-sem',
    'Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png': 'igra',
    'MTBC Phylogeny Unizar.png': 'mtbc-phylogeny',
    'Pulmonary tuberculosis - Granuloma with suppurative necrosis (6560253945).jpg': 'granuloma-histology',
    '- Nécrose caséeuse mise en évidence par un examen anatomopathologique.png': 'caseous-necrosis',
    'Tuberculosis-x-ray-1.jpg': 'cxr-advanced',
    'Chest radiograph of miliary tuberculosis 1.jpg': 'cxr-miliary',
    'Chest X-ray of a Ghon’s focus.jpg': 'cxr-ghon',
    'Chest x-ray of bilateral hilar adenopathy of primary pulmonary tuberculosis.jpg': 'cxr-hilar',
    'Chest X-ray and CT of tree-in-bud sign post-primary pulmonary tuberculosis.jpg': 'cxr-tree-in-bud',
    'Mantoux test.jpg': 'mantoux',
    'IDR+.jpg': 'mantoux-positive',
    'Tuberculous pericarditis (6560314691).jpg': 'pericarditis',
}

UA = 'OUCRU-TB-Course/1.0 (educational course build; contact via repository)'
out = {}
for key, meta in M.items():
    name = key.split(':', 1)[1]
    slug = SLUG.get(name)
    if not slug:
        print('no slug for', name)
        continue
    raw = f'/tmp/gen/raw_{slug}'
    for attempt in range(5):
        r = subprocess.run(['curl', '-sL', '--max-time', '60', '-A', UA,
                            '-H', 'Accept: image/*', '-o', raw, '-w', '%{http_code}',
                            meta['src']], capture_output=True, text=True)
        if r.stdout.strip() == '200':
            break
        time.sleep(20)
    else:
        print('FAILED', slug, r.stdout)
        continue
    im = Image.open(raw)
    im = im.convert('RGB')
    if im.width > 900:
        im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
    fn = slug + '.jpg'
    im.save(f'{OUT}/{fn}', 'JPEG', quality=82)
    out[name] = {'file': 'media/' + fn, 'page': meta['page'], 'lic': meta['lic'], 'by': meta['by']}
    print('ok', fn, os.path.getsize(f'{OUT}/{fn}') // 1024, 'kB')
    time.sleep(2)

json.dump(out, open('/tmp/gen/media_local.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'of', len(M))
