# -*- coding: utf-8 -*-
"""Resolve a fixed list of Commons files to 800px URLs + licence, and save as JSON."""
import json, re, subprocess, time, urllib.parse

FILES = [
    "File:Acid-Fast Bacilli (Mycobacterium tuberculosis) under microscope after Ziehl Neelsen staining.jpg",
    "File:Fluorescence Microscopy of Mycobacterium tuberculosis Following Auramine O Staining.jpg",
    "File:M. tuberculosis in a sputum smear is stained using fluorescent auramine with acridine orange counterstain.jpg",
    "File:M-tuberculosis-on-Lowenstein-Jensen.jpg",
    "File:51638435426e102731be8o.png",
    "File:Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png",
    "File:MTBC Phylogeny Unizar.png",
    "File:Pulmonary tuberculosis - Granuloma with suppurative necrosis (6560253945).jpg",
    "File:- Nécrose caséeuse mise en évidence par un examen anatomopathologique.png",
    "File:Tuberculosis-x-ray-1.jpg",
    "File:Chest radiograph of miliary tuberculosis 1.jpg",
    "File:Chest X-ray of a Ghon’s focus.jpg",
    "File:Chest x-ray of bilateral hilar adenopathy of primary pulmonary tuberculosis.jpg",
    "File:Chest X-ray and CT of tree-in-bud sign post-primary pulmonary tuberculosis.jpg",
    "File:Mantoux test.jpg",
    "File:IDR+.jpg",
    "File:Tuberculous pericarditis (6560314691).jpg",
    "File:M tuberculosis sputum.jpg",
]


def strip(h):
    return re.sub(r'<[^>]+>', '', h or '').strip()


def run(titles):
    q = {'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo',
         'iiprop': 'url|mime|extmetadata', 'iiurlwidth': '900', 'format': 'json'}
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(q)
    for attempt in range(6):
        out = subprocess.run(['curl', '-s', '--max-time', '30', '-A',
                              'educational-course-builder/1.0', url],
                             capture_output=True, text=True).stdout
        try:
            return json.loads(out)
        except Exception:
            time.sleep(35)
    return {}


res = {}
for i in range(0, len(FILES), 6):
    d = run(FILES[i:i + 6])
    time.sleep(8)
    for p in d.get('query', {}).get('pages', {}).values():
        if 'missing' in p:
            print('MISSING:', p['title'])
            continue
        ii = p['imageinfo'][0]
        em = ii.get('extmetadata', {})
        res[p['title']] = {
            'src': (ii.get('thumburl') or ii['url']).split('?')[0],
            'page': ii['descriptionurl'],
            'lic': strip(em.get('LicenseShortName', {}).get('value')),
            'by': strip(em.get('Artist', {}).get('value'))[:60],
        }

json.dump(res, open('/tmp/gen/media.json', 'w'), ensure_ascii=False, indent=1)
for k, v in res.items():
    print(k)
    print('   ', v['src'])
    print('    lic:', v['lic'], '| by:', v['by'])
print(len(res), 'resolved of', len(FILES))
