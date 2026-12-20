# BPaLM and BPaL

> Six months, all oral, four drugs: the regimen works if you protect linezolid and watch the heart.

**Phase:** 11 Treatment and care
**Type:** Case
**Prerequisites:** 11-01
**Time:** ~75 minutes
**Guideline version:** WHO consolidated guidelines, Module 4: treatment (2022 onward; check the current edition)
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Until recently, MDR-TB treatment meant 18 to 24 months of up to seven drugs, often with daily injections that caused deafness, and success rates near 50%. BPaLM replaced this with a 6-month all-oral regimen. To use it safely you need to know who it is for, what to monitor, and what to do when results or side effects change the plan.

## The concept

| Drug | Class | Key toxicity to monitor |
| --- | --- | --- |
| **B**edaquiline | Diarylquinoline, inhibits ATP synthase | QT prolongation, liver |
| **Pa** (pretomanid) | Nitroimidazole | Liver, possibly neuropathy |
| **L**inezolid | Oxazolidinone, inhibits protein synthesis | Anaemia, low platelets, peripheral and optic neuropathy |
| **M**oxifloxacin | Fluoroquinolone | QT prolongation |

- **BPaLM** is a 6-month regimen recommended by WHO since 2022 for people with MDR/RR-TB. Eligibility in WHO guidance includes age (initially 14 years and older) and no significant prior exposure to bedaquiline, pretomanid, linezolid or delamanid. Check current WHO Module 4 and national rules for pregnancy and other criteria.
- **BPaL** (without moxifloxacin) is used when **fluoroquinolone resistance** is found.
- Evidence: in TB-PRACTECAL, unfavourable outcomes were 11% with BPaLM versus 48% with the standard of care (Nyang'wa et al., *NEJM* 2022). Nix-TB and ZeNix showed BPaL efficacy and that lower linezolid exposure reduces toxicity.
- In 2025, WHO added **BDLLfxC**, another 6-month option (next lesson).

## See it in practice

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Chest_radiograph_of_miliary_tuberculosis_1.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Miliary tuberculosis", "note": "Fine nodules scattered evenly through both lungs, from haematogenous spread.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Chest_x-ray_of_bilateral_hilar_adenopathy_of_primary_pulmonary_tuberculosis.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_x-ray_of_bilateral_hilar_adenopathy_of_primary_pulmonary_tuberculosis.jpg", "title": "Hilar adenopathy in primary TB", "note": "In children, enlarged hilar nodes are often the main radiological finding, not cavities.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Tuberculous_pericarditis_%286560314691%29.jpg", "href": "https://commons.wikimedia.org/wiki/File:Tuberculous_pericarditis_(6560314691).jpg", "title": "Tuberculous pericarditis", "note": "An example of extrapulmonary TB in tissue.", "credit": "Yale Rosen from USA, CC BY-SA 2.0, Wikimedia Commons"}]}
```

```case
{"title": "Ms. H, 28, rifampicin-resistant TB", "start": "s1", "steps": {
 "s1": {"text": "Ms. H, 28, has 6 weeks of cough and weight loss. Sputum Xpert Ultra: MTB detected medium, rifampicin resistance detected. HIV negative, not pregnant. No previous TB treatment. What first?", "choices": [
  {"label": "Wait 6 to 8 weeks for culture and phenotypic DST", "feedback": "Treatment should start on the rapid result. Waiting allows progression and transmission.", "correct": false},
  {"label": "Start an MDR/RR-TB regimen now and send rapid fluoroquinolone testing, culture and DST", "next": "s2"}]},
 "s2": {"text": "Baseline before BPaLM: which set of checks matters most?", "choices": [
  {"label": "ECG (QTcF), full blood count, liver tests, visual acuity and colour vision, neuropathy screen, pregnancy test", "next": "s3"},
  {"label": "Only a chest X-ray", "feedback": "Each drug has specific toxicities. Baseline ECG and blood counts are essential.", "correct": false}]},
 "s3": {"text": "Xpert MTB/XDR returns 3 days later: fluoroquinolone resistance detected. What changes?", "choices": [
  {"label": "Drop moxifloxacin: continue as BPaL", "next": "s4"},
  {"label": "Add levofloxacin instead", "feedback": "Fluoroquinolone resistance means the class is not relied on. WHO guidance uses BPaL in this situation.", "correct": false}]},
 "s4": {"text": "At week 8 she reports tingling in both feet. Haemoglobin has fallen from 12.5 to 9.8 g/dL. Most likely cause?", "choices": [
  {"label": "Linezolid toxicity: assess, and manage per guidance (for example dose reduction or interruption)", "next": "s5"},
  {"label": "Bedaquiline-induced anaemia", "feedback": "Anaemia and peripheral neuropathy are typical linezolid toxicities.", "correct": false}]},
 "s5": {"text": "Linezolid is adjusted per protocol, symptoms stabilise. Monthly sputum cultures convert to negative by month 2. She completes 6 months.", "end": "Rapid start, baseline checks, adapt to fluoroquinolone results, manage linezolid toxicity."}}}
```

```order
{"prompt": "Put the BPaLM monitoring steps in a sensible order.", "items": ["Baseline ECG, blood count, liver tests, eye and nerve checks", "Start BPaLM and counsel on side effects", "Adapt to rapid fluoroquinolone result (BPaLM or BPaL)", "Regular ECG, blood counts and neuropathy checks during treatment", "Monthly sputum smear and culture", "Assign treatment outcome and plan post-treatment follow-up"]}
```

## Take it away

- BPaLM: bedaquiline, pretomanid, linezolid, moxifloxacin for 6 months for MDR/RR-TB.
- Drop moxifloxacin (BPaL) if fluoroquinolone resistance is found.
- Linezolid causes most toxicity: anaemia, neuropathy, optic neuritis.
- Bedaquiline and moxifloxacin prolong QT: monitor ECG.
- Start on the rapid molecular result; refine as more DST returns.

## Check yourself

```reveal
[
 {"q": "Why is fluoroquinolone testing urgent after an RR result?", "a": "It decides between BPaLM and BPaL (or other options), and resistance would leave fewer effective drugs."},
 {"q": "Name two drugs in BPaLM that prolong the QT interval.", "a": "Bedaquiline and moxifloxacin."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| BPaLM | A new drug | A regimen of four drugs: bedaquiline, pretomanid, linezolid, moxifloxacin |
| QTcF | Heart rate | QT interval corrected by Fridericia's formula, used to monitor drug cardiac risk |
| Culture conversion | Feeling better | Sputum cultures turning negative, a marker of response |

## Further reading

- Nyang'wa BT et al. A 24-week, all-oral regimen for rifampin-resistant tuberculosis. *N Engl J Med* 2022 (TB-PRACTECAL). [PMID 36546625](https://pubmed.ncbi.nlm.nih.gov/36546625/) · [DOI](https://doi.org/10.1056/NEJMoa2117166)
- Conradie F et al. Treatment of highly drug-resistant pulmonary tuberculosis. *N Engl J Med* 2020 (Nix-TB). [PMID 32130813](https://pubmed.ncbi.nlm.nih.gov/32130813/) · [DOI](https://doi.org/10.1056/NEJMoa1901814)
- WHO consolidated guidelines on tuberculosis, Module 4: treatment, via the TB Knowledge Sharing Platform. [WHO](https://www.who.int/publications/i/item/9789240107243)
