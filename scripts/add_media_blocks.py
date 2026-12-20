# -*- coding: utf-8 -*-
"""Insert ```media blocks (verified open-licence images) into lessons."""
import glob, io, json, os, re

ROOT = '/tmp/oucru-tb-course/phases'
M = json.load(open('/tmp/gen/media.json'))


def item(key, en_t, vi_t, en_n, vi_n):
    m = M['File:' + key]
    by = m['by'].replace('Unknown authorUnknown author', 'Unknown author').strip()
    credit = (by + ', ' if by else '') + m['lic'] + ', Wikimedia Commons'
    return {'kind': 'image', 'src': m['src'], 'href': m['page'],
            'title': {'en': en_t, 'vi': vi_t}, 'note': {'en': en_n, 'vi': vi_n},
            'credit': credit}


def link(href, en_t, vi_t, en_n, vi_n, credit):
    return {'kind': 'link', 'href': href, 'title': {'en': en_t, 'vi': vi_t},
            'note': {'en': en_n, 'vi': vi_n}, 'credit': credit}


ZN = item('Acid-Fast Bacilli (Mycobacterium tuberculosis) under microscope after Ziehl Neelsen staining.jpg',
          'Ziehl-Neelsen smear: acid-fast bacilli', 'Tiêu bản Ziehl-Neelsen: trực khuẩn kháng acid',
          'Pink, slightly curved rods against a blue background. Note how they cluster and intertwine.',
          'Trực khuẩn màu hồng, hơi cong, trên nền xanh. Hãy để ý cách chúng tụ lại và đan vào nhau.')
ZN2 = item('M tuberculosis sputum.jpg',
           'Acid-fast bacilli in a sputum smear', 'Trực khuẩn kháng acid trong tiêu bản đờm',
           'A routine Ziehl-Neelsen smear from sputum. This is what a positive slide looks like at 1000x.',
           'Một tiêu bản Ziehl-Neelsen thường quy từ đờm. Đây là hình ảnh tiêu bản dương tính ở vật kính 1000x.')
AUR = item('Fluorescence Microscopy of Mycobacterium tuberculosis Following Auramine O Staining.jpg',
           'Auramine O fluorescence', 'Huỳnh quang Auramine O',
           'The same bacilli under fluorescence: bright yellow-green rods on a dark field, readable at much lower magnification.',
           'Cùng loại trực khuẩn dưới huỳnh quang: que vàng lục sáng trên nền tối, đọc được ở độ phóng đại thấp hơn nhiều.')
AUR2 = item('M. tuberculosis in a sputum smear is stained using fluorescent auramine with acridine orange counterstain.jpg',
            'Auramine with acridine orange counterstain', 'Auramine với acridine orange nhuộm nền',
            'A CDC image of the same technique with a different counterstain.',
            'Ảnh của CDC về cùng kỹ thuật với thuốc nhuộm nền khác.')
LJ = item('M-tuberculosis-on-Lowenstein-Jensen.jpg',
          'Colonies on Löwenstein-Jensen medium', 'Khuẩn lạc trên môi trường Löwenstein-Jensen',
          'Dry, heaped-up, buff-coloured colonies. This morphology is one of the clues that a culture is MTBC rather than an NTM.',
          'Khuẩn lạc khô, nổi gồ, màu nâu nhạt. Hình thái này là một trong những dấu hiệu gợi ý culture là MTBC chứ không phải NTM.')
SEM = item('51638435426e102731be8o.png',
           'Scanning electron micrograph of M. tuberculosis', 'Ảnh hiển vi điện tử quét M. tuberculosis',
           'The rods you count on a slide, seen in three dimensions.',
           'Chính những trực khuẩn bạn đếm trên tiêu bản, nhìn ở dạng ba chiều.')
IGRA = item('Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png',
            'How an IGRA works', 'IGRA hoạt động thế nào',
            'A published diagram of the assay: peptides specific to MTBC stimulate the patient\u2019s T cells, and released IFN-\u03b3 is measured.',
            'Sơ đồ đã công bố về nguyên lý xét nghiệm: các peptide đặc hiệu MTBC kích thích tế bào T của người bệnh, và lượng IFN-\u03b3 giải phóng được đo lại.')
PHY = item('MTBC Phylogeny Unizar.png',
           'A phylogeny of the M. tuberculosis complex', 'Cây phát sinh loài của M. tuberculosis complex',
           'Where the animal-adapted strains, including M. bovis and BCG, sit relative to the human lineages.',
           'Vị trí của các chủng thích nghi với động vật, gồm M. bovis và BCG, so với các lineage ở người.')
GRAN = item('Pulmonary tuberculosis - Granuloma with suppurative necrosis (6560253945).jpg',
            'A tuberculous granuloma under the microscope', 'Granuloma lao dưới kính hiển vi',
            'Compare the layers here with the schematic above: a necrotic centre, a macrophage layer, a lymphocyte rim.',
            'Hãy so sánh các lớp ở đây với sơ đồ phía trên: lõi hoại tử, lớp macrophage, vành lympho bào.')
CASEUM = item('- Nécrose caséeuse mise en évidence par un examen anatomopathologique.png',
              'Caseous necrosis: histology and gross specimen', 'Hoại tử bã đậu: mô học và đại thể',
              'Panel A is the histology, panel B the lung tissue itself. The word "caseous" comes from the cheese-like appearance in B.',
              'Hình A là mô học, hình B là chính mô phổi. Chữ "bã đậu" đến từ hình ảnh giống phô mai ở hình B.')
CXR = item('Tuberculosis-x-ray-1.jpg',
           'Advanced bilateral pulmonary TB', 'Lao phổi hai bên giai đoạn tiến triển',
           'Extensive bilateral infiltrates with cavitation. A patient like this is highly infectious.',
           'Thâm nhiễm lan rộng hai bên kèm tạo hang. Người bệnh như thế này có khả năng lây rất cao.')
MIL = item('Chest radiograph of miliary tuberculosis 1.jpg',
           'Miliary tuberculosis', 'Lao kê',
           'Fine nodules scattered evenly through both lungs, from haematogenous spread.',
           'Các nốt nhỏ rải đều khắp hai phổi, do lan theo đường máu.')
GHON = item('Chest X-ray of a Ghon’s focus.jpg',
            'A Ghon focus', 'Tổn thương Ghon',
            'The peripheral lesion of primary infection. With the draining lymph node it forms the Ghon complex.',
            'Tổn thương ngoại vi của nhiễm trùng tiên phát. Cùng với hạch dẫn lưu, nó tạo thành phức hợp Ghon.')
HILAR = item('Chest x-ray of bilateral hilar adenopathy of primary pulmonary tuberculosis.jpg',
             'Hilar adenopathy in primary TB', 'Hạch rốn phổi trong lao tiên phát',
             'In children, enlarged hilar nodes are often the main radiological finding, not cavities.',
             'Ở trẻ em, hạch rốn phổi to thường là dấu hiệu X-quang chính, chứ không phải hang lao.')
TREE = item('Chest X-ray and CT of tree-in-bud sign post-primary pulmonary tuberculosis.jpg',
            'Tree-in-bud on chest X-ray and CT', 'Dấu hiệu nụ cây trên X-quang và CT',
            'Endobronchial spread seen as small branching nodules. CT shows it far better than plain film.',
            'Lan theo lòng phế quản, nhìn thấy dưới dạng các nốt phân nhánh nhỏ. CT cho thấy rõ hơn phim thường rất nhiều.')
MTX = item('Mantoux test.jpg',
           'Reading a Mantoux test', 'Đọc kết quả test Mantoux',
           'Measure the induration across the forearm, not the redness.',
           'Đo đường kính cục cứng ngang cẳng tay, không đo quầng đỏ.')
IDR = item('IDR+.jpg',
           'A positive tuberculin skin test, 15 mm', 'Test tuberculin dương tính, 15 mm',
           'The induration is read between 48 and 72 hours.',
           'Cục cứng được đọc trong khoảng 48 đến 72 giờ.')
PERI = item('Tuberculous pericarditis (6560314691).jpg',
            'Tuberculous pericarditis', 'Viêm màng ngoài tim do lao',
            'An example of extrapulmonary TB in tissue.',
            'Một ví dụ về lao ngoài phổi trên mô.')

CYCIF = link('https://www.cycif.org/data/tuberculosis-granulomas-2022',
             'Explore a real granuloma, cell by cell', 'Khám phá một granuloma thật, từng tế bào',
             'A multiplexed imaging atlas of human TB granulomas. You can pan, zoom and switch markers in the browser.',
             'Bản đồ hình ảnh đa chỉ dấu của granuloma lao ở người. Bạn có thể di chuyển, phóng to và đổi chỉ dấu ngay trên trình duyệt.',
             'CyCIF / Laboratory of Systems Pharmacology, Harvard Medical School')

BLOCKS = {
    '01-02': [SEM, PHY],
    '01-05': [GHON, CXR],
    '02-01': [PHY, LJ],
    '03-03': [GRAN, CASEUM, CYCIF],
    '03-05': [SEM],
    '03-07': [MTX, IDR, IGRA],
    '03-15': [GRAN, CYCIF],
    '09-03': [ZN, ZN2, AUR, AUR2],
    '09-04': [LJ],
    '09-05': [LJ, PHY],
    '09-12': [MIL, TREE],
    '11-05': [MIL, HILAR, PERI],
}

HEAD = {'en': '## See it in practice', 'vi': '## Trong thực tế'}


def block(items, lang):
    data = {'items': []}
    for it in items:
        o = dict(it)
        for k in ('title', 'note'):
            if isinstance(o.get(k), dict):
                o[k] = o[k][lang]
        data['items'].append(o)
    return '```media\n' + json.dumps(data, ensure_ascii=False) + '\n```\n\n'


def find(lid):
    p, l = lid.split('-')
    pdir = [d for d in os.listdir(ROOT) if d.startswith(p + '-')][0]
    ldir = [d for d in os.listdir(f'{ROOT}/{pdir}') if d.startswith(l + '-')][0]
    return f'{ROOT}/{pdir}/{ldir}'


changed = 0
for lid, items in BLOCKS.items():
    d = find(lid)
    for lang in ('en', 'vi'):
        f = f'{d}/docs/{lang}.md'
        s = io.open(f, encoding='utf-8').read()
        if '```media' in s:
            s = re.sub(r'```media\n.*?\n```\n\n', '', s, flags=re.S)
        h = HEAD[lang]
        if h not in s:
            print('no practice heading in', lid, lang)
            continue
        s = s.replace(h + '\n\n', h + '\n\n' + block(items, lang), 1)
        io.open(f, 'w', encoding='utf-8').write(s)
        changed += 1
print('media blocks written to', changed, 'files')
