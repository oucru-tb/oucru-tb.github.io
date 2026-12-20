# -*- coding: utf-8 -*-
"""Search Wikimedia Commons and print verified image URLs with licence."""
import json, re, subprocess, sys, time, urllib.parse

API = "https://commons.wikimedia.org/w/api.php"


def strip(h):
    return re.sub(r'<[^>]+>', '', h or '').strip()


def search(term, limit=6, width=800):
    q = {
        'action': 'query', 'generator': 'search', 'gsrsearch': term,
        'gsrnamespace': '6', 'gsrlimit': str(limit), 'prop': 'imageinfo',
        'iiprop': 'url|extmetadata|mime|size', 'iiurlwidth': str(width), 'format': 'json',
    }
    time.sleep(1.5)
    url = API + '?' + urllib.parse.urlencode(q)
    out = subprocess.run(['curl', '-s', '--max-time', '25', '-A', 'educational-course-builder/1.0', url], capture_output=True, text=True).stdout
    try:
        pages = json.loads(out).get('query', {}).get('pages', {})
    except Exception:
        return []
    rows = []
    for p in pages.values():
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        if ii.get('mime', '') not in ('image/jpeg', 'image/png'):
            continue
        thumb = (ii.get('thumburl') or '').split('?')[0]
        if not thumb.startswith('https://upload.wikimedia.org/'):
            continue
        rows.append({
            'title': p['title'],
            'thumb': thumb,
            'page': ii.get('descriptionurl'),
            'lic': strip(em.get('LicenseShortName', {}).get('value')),
            'by': strip(em.get('Artist', {}).get('value'))[:80],
            'desc': strip(em.get('ImageDescription', {}).get('value'))[:150],
        })
    return rows


if __name__ == '__main__':
    for term in sys.argv[1:]:
        print('===', term)
        for r in search(term):
            print(' *', r['title'], '|', r['lic'], '| by', r['by'])
            print('   ', r['thumb'])
            print('    page:', r['page'])
            if r['desc']:
                print('    desc:', r['desc'])
