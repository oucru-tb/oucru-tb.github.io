import os
import pathlib; R = str(pathlib.Path(__file__).resolve().parent.parent / 'phases')
F = "font-family='Be Vietnam Pro, Inter, sans-serif'"
INK = '#1d2a35'; MUTE = '#5f6f7c'; TEAL = '#0b7a83'; CORAL = '#e0703f'; BLUE = '#2f5fa8'; GREEN = '#2f8f5b'

def save(lesson_glob, name, svg):
    import glob
    d = glob.glob(f'{R}/{lesson_glob}')[0]
    os.makedirs(f'{d}/figures', exist_ok=True)
    svg = svg.strip().replace('\n', ' ')
    open(f'{d}/figures/{name}', 'w', encoding='utf-8').write(svg)
    import sys
    sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
    from figure_labels_vi import to_vi
    open(f'{d}/figures/{name[:-4]}.vi.svg', 'w', encoding='utf-8').write(to_vi(svg))
    return d

def text(x, y, s, size=13, w=500, fill=INK, anchor='middle'):
    return f"<text x='{x}' y='{y}' {F} font-size='{size}' font-weight='{w}' fill='{fill}' text-anchor='{anchor}'>{s}</text>"

# 1. Granuloma structure
g = f"""<svg viewBox='0 0 640 360' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Structure of a TB granuloma'>
<rect width='640' height='360' rx='18' fill='#f6f8fa'/>
<circle cx='200' cy='180' r='150' fill='#e2f3e8'/>
<circle cx='200' cy='180' r='110' fill='#fde6da'/>
<circle cx='200' cy='180' r='62' fill='#efe3c8'/>
<g fill='{GREEN}'>{''.join(f"<circle cx='{200+130*__import__('math').cos(a/18*6.283):.0f}' cy='{180+130*__import__('math').sin(a/18*6.283):.0f}' r='7'/>" for a in range(18))}</g>
<g fill='{CORAL}'>{''.join(f"<ellipse cx='{200+86*__import__('math').cos(a/12*6.283):.0f}' cy='{180+86*__import__('math').sin(a/12*6.283):.0f}' rx='14' ry='10'/>" for a in range(12))}</g>
<g fill='{TEAL}'>{''.join(f"<rect x='{x}' y='{y}' width='14' height='5' rx='2.5'/>" for x, y in [(180,160),(205,175),(188,195),(215,150),(170,185)])}</g>
<g stroke='{MUTE}' stroke-width='1.2'><path d='M262 180H380'/><path d='M300 120H380'/><path d='M338 240H380'/></g>
{text(388, 124, 'Lymphocyte cuff: T and B cells', 14, 600, INK, 'start')}
{text(388, 142, 'Restrain the core', 12, 400, MUTE, 'start')}
{text(388, 184, 'Macrophage layer', 14, 600, INK, 'start')}
{text(388, 202, 'Epithelioid, foamy and giant cells', 12, 400, MUTE, 'start')}
{text(388, 244, 'Caseous necrotic core', 14, 600, INK, 'start')}
{text(388, 262, 'Dead cells and lipids; extracellular bacilli', 12, 400, MUTE, 'start')}
{text(388, 280, 'that tolerate drugs', 12, 400, MUTE, 'start')}
</svg>"""
save('03-host-transmission-immunity/03-*', 'granuloma.svg', g)

# 2. Spectrum
states = [('Cleared', '#e3ecfa'), ('Infection,\ncontrolled', '#dff1f2'), ('Incipient', '#fff1c9'), ('Subclinical', '#fde6da'), ('Clinical TB', '#f8cfc0')]
x0, w = 20, 120
boxes = ''
for i, (s, c) in enumerate(states):
    x = x0 + i * (w + 4)
    lines = s.split('\n')
    boxes += f"<rect x='{x}' y='70' width='{w}' height='70' rx='12' fill='{c}'/>"
    for j, ln in enumerate(lines):
        boxes += text(x + w / 2, 104 + j * 17 - (len(lines) - 1) * 8, ln, 14, 600)
sp = f"""<svg viewBox='0 0 640 230' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='The TB spectrum from cleared infection to clinical disease'>
<defs><marker id='sa' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0 0L10 5L0 10z' fill='{MUTE}'/></marker></defs>
<rect width='640' height='230' rx='18' fill='#f6f8fa'/>
{text(320, 40, 'Bacterial activity and inflammation increase →', 14, 600, MUTE)}
{boxes}
<path d='M40 168H600' stroke='{MUTE}' stroke-width='2' marker-start='url(#sa)' marker-end='url(#sa)'/>
{text(320, 192, 'People can move in both directions', 13, 500, MUTE)}
<rect x='20' y='204' width='244' height='6' rx='3' fill='{TEAL}' opacity='.7'/>{text(142, 226, 'IGRA/TST may be positive', 11, 400, MUTE)}
<rect x='392' y='204' width='228' height='6' rx='3' fill='{CORAL}' opacity='.8'/>{text(506, 226, 'Culture or Xpert can be positive', 11, 400, MUTE)}
</svg>"""
save('03-host-transmission-immunity/04-*', 'spectrum.svg', sp)

# 3. Th1 axis
def node(x, y, label, sub, fill):
    return f"<rect x='{x}' y='{y}' width='130' height='74' rx='14' fill='{fill}'/>" + text(x + 65, y + 32, label, 14, 700) + text(x + 65, y + 52, sub, 11, 400, MUTE)
th = f"""<svg viewBox='0 0 640 236' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='The IL-12 and IFN-gamma axis'>
<defs><marker id='ta' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 0L10 5L0 10z' fill='{MUTE}'/></marker></defs>
<rect width='640' height='236' rx='18' fill='#f6f8fa'/>
{node(16, 40, 'Lung', 'infected macrophage', '#fde6da')}
{node(176, 40, 'Dendritic cell', 'carries antigen', '#dff1f2')}
{node(336, 40, 'Lymph node', 'IL-12 drives Th1', '#e3ecfa')}
{node(496, 40, 'CD4 Th1 cell', 'makes IFN-γ, TNF', '#e2f3e8')}
<g stroke='{MUTE}' stroke-width='2' fill='none'><path d='M148 77H170' marker-end='url(#ta)'/><path d='M308 77H330' marker-end='url(#ta)'/><path d='M468 77H490' marker-end='url(#ta)'/>
<path d='M561 116V212H81V122' marker-end='url(#ta)'/></g>
{text(320, 152, 'IFN-γ and TNF activate the infected macrophage to restrict bacilli', 13, 600)}
{text(320, 178, 'Takes weeks in TB · broken by HIV, anti-TNF drugs, IL-12/IFN-γ defects', 12, 400, MUTE)}
</svg>"""
save('03-host-transmission-immunity/06-*', 'th1-axis.svg', th)

# 4. Drug targets
def L(x, y, t1, t2=''):
    return text(x, y, t1, 12, 600, INK, 'end') + (text(x, y + 15, t2, 11, 400, MUTE, 'end') if t2 else '')
def Rt(x, y, t1, t2=''):
    return text(x, y, t1, 12, 600, INK, 'start') + (text(x, y + 15, t2, 11, 400, MUTE, 'start') if t2 else '')
dt = f"""<svg viewBox='0 0 720 300' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Where the main TB drugs act'>
<rect width='720' height='300' rx='18' fill='#f6f8fa'/>
<rect x='220' y='60' width='280' height='170' rx='85' fill='#ffffff' stroke='{TEAL}' stroke-width='10'/>
<rect x='236' y='76' width='248' height='138' rx='69' fill='#dff1f2'/>
<path d='M290 140c15-26 30 26 45 0s30 26 45 0 30 26 45 0' stroke='{BLUE}' stroke-width='4' fill='none'/>
<circle cx='300' cy='108' r='11' fill='{CORAL}'/><circle cx='395' cy='185' r='9' fill='{GREEN}'/><circle cx='410' cy='185' r='9' fill='{GREEN}'/>
<rect x='452' y='128' width='16' height='24' rx='5' fill='#8a6bbf'/><circle cx='275' cy='175' r='8' fill='#c9a227'/>
<g stroke='{MUTE}' stroke-width='1.2'><path d='M226 90L196 70'/><path d='M289 108L196 130'/><path d='M267 175L196 190'/><path d='M226 205L196 250'/>
<path d='M380 135L524 70'/><path d='M468 140L524 140'/><path d='M415 190L524 220'/></g>
{L(190, 68, 'Cell wall', 'H (InhA), E (EmbB)')}
{L(190, 128, 'RNA polymerase', 'R (RpoB)')}
{L(190, 188, 'Acidic, inflamed sites', 'Z (activated by PncA)')}
{L(190, 248, 'Cell wall and respiration', 'Pa, Dlm (activated by Ddn)')}
{Rt(530, 68, 'DNA gyrase', 'Lfx, Mfx (GyrA, GyrB)')}
{Rt(530, 138, 'ATP synthase', 'B (AtpE)')}
{Rt(530, 218, 'Ribosome', 'Lzd (23S rRNA, RplC)')}
</svg>"""
save('05-drug-resistance/01-*', 'drug-targets.svg', dt)

# 5. SNP scale
sc = f"""<svg viewBox='0 0 640 170' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Interpreting SNP distances'>
<rect width='640' height='170' rx='18' fill='#f6f8fa'/>
<rect x='40' y='60' width='150' height='34' rx='8' fill='#e2f3e8'/><rect x='190' y='60' width='210' height='34' fill='#fff1c9'/><rect x='400' y='60' width='200' height='34' rx='8' fill='#fde6da'/>
{text(115, 82, '0–5 SNPs', 14, 700)}{text(295, 82, '6–12 SNPs', 14, 700)}{text(500, 82, '&gt; 12 SNPs', 14, 700)}
{text(115, 118, 'Recent transmission', 12, 500)}{text(115, 134, 'likely', 12, 500)}
{text(295, 118, 'Possible linkage:', 12, 500)}{text(295, 134, 'check epidemiology', 12, 500)}
{text(500, 118, 'Recent direct transmission', 12, 500)}{text(500, 134, 'unlikely', 12, 500)}
{text(320, 36, 'Guide thresholds (Walker et al. 2013); always combine with contact data', 13, 600, MUTE)}
</svg>"""
save('06-molecular-epidemiology/03-*', 'snp-scale.svg', sc)

# 6. Natural history
def b(x, y, w, h, fill, l1, l2=''):
    return f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='12' fill='{fill}'/>" + text(x + w / 2, y + (h / 2 if not l2 else h / 2 - 4), l1, 13, 700) + (text(x + w / 2, y + h / 2 + 14, l2, 11, 400, MUTE) if l2 else '')
nh = f"""<svg viewBox='0 0 640 260' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Natural history of TB after exposure'>
<defs><marker id='na' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 0L10 5L0 10z' fill='{MUTE}'/></marker></defs>
<rect width='640' height='260' rx='18' fill='#f6f8fa'/>
{b(20, 100, 120, 56, '#e3ecfa', 'Exposure', 'shared air')}
{b(200, 30, 170, 50, '#eef2f5', 'No infection', 'or early clearance')}
{b(200, 104, 170, 50, '#dff1f2', 'TB infection', 'controlled')}
{b(200, 178, 170, 50, '#fde6da', 'Rapid progression', 'children, HIV')}
{b(450, 104, 170, 50, '#f8cfc0', 'TB disease', 'most within 2 years')}
<g stroke='{MUTE}' stroke-width='2' fill='none'><path d='M140 120L194 58' marker-end='url(#na)'/><path d='M140 128H194' marker-end='url(#na)'/><path d='M140 138L194 198' marker-end='url(#na)'/>
<path d='M370 129H444' marker-end='url(#na)'/><path d='M370 203L444 146' marker-end='url(#na)'/></g>
{text(407, 120, 'reactivation', 11, 400, MUTE)}
</svg>"""
save('01-tb-in-one-week/05-*', 'natural-history.svg', nh)
# 7. Diagnostic algorithm
def ab(x, y, w, h, fill, l1, l2=''):
    return f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='12' fill='{fill}'/>" + text(x + w / 2, y + (h / 2 + 4 if not l2 else h / 2 - 3), l1, 12.5, 700) + (text(x + w / 2, y + h / 2 + 14, l2, 10.5, 400, MUTE) if l2 else '')
alg = f"""<svg viewBox='0 0 700 330' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='WHO diagnostic sequence for TB'>
<defs><marker id='aa' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 0L10 5L0 10z' fill='{MUTE}'/></marker></defs>
<rect width='700' height='330' rx='18' fill='#f6f8fa'/>
{ab(24, 134, 140, 52, '#e3ecfa', 'Presumed TB', 'symptoms or risk')}
{ab(200, 134, 160, 52, '#dff1f2', 'Rapid molecular test', 'initial test')}
{ab(420, 56, 250, 56, '#f8cfc0', 'TB detected, rifampicin resistant', 'start MDR regimen, test fluoroquinolone')}
{ab(420, 134, 250, 56, '#dff1f2', 'TB detected, rifampicin susceptible', 'start treatment, test isoniazid')}
{ab(420, 212, 250, 56, '#eef2f5', 'TB not detected', 'repeat, culture, reassess')}
{ab(200, 248, 160, 50, '#fdf1d8', 'Culture and DST', 'in parallel')}
<g stroke='{MUTE}' stroke-width='2' fill='none'><path d='M164 160H194' marker-end='url(#aa)'/>
<path d='M360 150L414 92' marker-end='url(#aa)'/><path d='M360 160H414' marker-end='url(#aa)'/><path d='M360 170L414 232' marker-end='url(#aa)'/>
<path d='M280 186V242' marker-end='url(#aa)'/></g>
</svg>"""
save('09-laboratory-diagnosis/14-*', 'algorithm.svg', alg)
print('figures written')
