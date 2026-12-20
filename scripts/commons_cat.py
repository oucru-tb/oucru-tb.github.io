# -*- coding: utf-8 -*-
"""List files in a Commons category with verified URLs and licence (no search index)."""
import json, re, subprocess, sys, time, urllib.parse

API = "https://commons.wikimedia.org/w/api.php"


def strip(h):
    return re.sub(r'<[^>]+>', '', h or '').strip()


def get(params, tries=3):
    url = API + '?' + urllib.parse.urlencode(params)
    for i in range(tries):
        out = subprocess.run(['curl', '-s', '--max-time', '25', '-A',
                              'educational-course-builder/1.0', url],
                             capture_output=True, text=True).stdout
        try:
            d = json.loads(out)
        except Exception:
            time.sleep(2)
            continue
        if 'error' in d:
            time.sleep(3)
            continue
        return d
    return {}


def category(cat, limit=40, width=800):
    d = get({'action': 'query', 'generator': 'categorymembers',
             'gcmtitle': 'Category:' + cat, 'gcmtype': 'file', 'gcmlimit': str(limit),
             'prop': 'imageinfo', 'iiprop': 'url|extmetadata|mime',
             'iiurlwidth': str(width), 'format': 'json'})
    rows = []
    for p in d.get('query', {}).get('pages', {}).values():
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        if ii.get('mime') not in ('image/jpeg', 'image/png'):
            continue
        thumb = (ii.get('thumburl') or '').split('?')[0]
        if not thumb.startswith('https://upload.wikimedia.org/'):
            continue
        rows.append({'title': p['title'], 'thumb': thumb, 'page': ii.get('descriptionurl'),
                     'lic': strip(em.get('LicenseShortName', {}).get('value')),
                     'by': strip(em.get('Artist', {}).get('value'))[:70],
                     'desc': strip(em.get('ImageDescription', {}).get('value'))[:160]})
    return rows


if __name__ == '__main__':
    for cat in sys.argv[1:]:
        print('===', cat)
        for r in category(cat):
            print(' *', r['title'], '|', r['lic'], '| by', r['by'])
            print('   ', r['thumb'])
            if r['desc']:
                print('    ', r['desc'])
