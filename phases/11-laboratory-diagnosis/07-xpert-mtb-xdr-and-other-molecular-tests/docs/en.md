# Xpert MTB/XDR and other molecular tests

> One cartridge tells you about rifampicin. The regimen needs more than one drug.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-06
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Xpert MTB/RIF Ultra tests one drug: rifampicin. For a patient found to have rifampicin-resistant TB, the next questions arrive immediately. Is isoniazid also resistant? Are the fluoroquinolones still usable, since they are the backbone of every modern regimen? If you wait for phenotypic DST on a culture, the answers arrive six to ten weeks later, and the patient has been on a regimen chosen blind.

There is also a quieter problem. **Isoniazid-resistant, rifampicin-susceptible TB** is more common worldwide than MDR-TB, and a rifampicin-only test is blind to it.

## The concept

### Xpert MTB/XDR

A second cartridge for the same instrument. From a sputum specimen, in about 90 minutes, it reports resistance to:

| Target drug | Genes examined |
| --- | --- |
| Isoniazid | *katG*, *inhA* promoter, *fabG1*, *oxyR-ahpC* |
| Fluoroquinolones | *gyrA*, *gyrB* |
| Ethionamide | *inhA* promoter region |
| Amikacin (and the other injectables) | *rrs*, *eis* promoter |

A Cochrane review of Xpert MTB/XDR found high sensitivity and specificity for isoniazid and fluoroquinolone resistance, with lower sensitivity for ethionamide and amikacin. WHO recommends it as an initial test for resistance in people with bacteriologically confirmed TB.

Note the pairing in the table: the *inhA* promoter appears twice. A mutation there raises isoniazid MIC modestly **and** causes ethionamide cross-resistance, because both drugs need InhA. A *katG* S315T mutation, by contrast, gives high-level isoniazid resistance and leaves ethionamide alone. One test result therefore carries two pieces of regimen information.

```media
{"items": [{"kind": "image", "src": "media/melt-curve-katg-inha.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13170168/", "title": "Melting temperature analysis for rpoB (A) and for katG, inhA and fabG1 (B)", "note": "Compare each panel with the WT panel at the top of its column; arrows mark shifted peaks. In column B, katG S315T and inhA C-15T are two common isoniazid resistance mutations. The figure comes from another cartridge assay in development, not Xpert MTB/XDR, but it also relies on melting temperature.", "credit": "Rudra P et al., J Clin Microbiol 2026;64:e0110025, Figure 3. CC BY 4.0.", "w": 570, "h": 417}]}
```

### Where it fits in the sequence

1. Xpert Ultra (or another rapid test) on everyone with presumed TB: is this TB, and is rifampicin resistant?
2. Xpert MTB/XDR, ideally reflexively, when TB is confirmed: isoniazid and fluoroquinolone status.
3. Culture plus phenotypic DST or sequencing for drugs the cartridges do not cover, especially bedaquiline, linezolid and clofazimine.

The gap at step 3 is the current frontier. No cartridge covers bedaquiline, the drug that regimens now depend on.

### Other molecular tests you will meet

- **Truenat MTB, MTB Plus and MTB-RIF Dx** (Molbio): battery-operated chip-based PCR, designed for peripheral laboratories with unreliable power. WHO recommends Truenat as an initial diagnostic test, with comparable accuracy to Xpert.
- **Loop-mediated isothermal amplification (TB-LAMP)**: needs no thermal cycler and reads visually. WHO positions it as a possible replacement for smear microscopy, not as a resistance test.
- **Moderate-complexity automated NAATs** (for example Abbott RealTime MTB RIF/INH, Roche cobas MTB-RIF/INH, Hain FluoroType): high-throughput platforms for reference laboratories, detecting rifampicin and isoniazid resistance.

### Near point-of-care nucleic acid amplification tests

This is a new class of test that uses a small battery-powered device and can be run by health workers with basic skills. In March 2026 WHO [recommended the class](https://www.who.int/news/item/24-03-2026-who-recommends-new-diagnostic-tools-to-help-end-tb) for initial detection of tuberculosis at peripheral level. The Cochrane review by [Horne 2026](https://doi.org/10.1002/14651858.cd016396) assessed its accuracy on sputum. All 5 studies, with 3,291 participants, used a single product, MiniDock MTB.

| Group | Sensitivity against culture | Specificity |
| --- | --- | --- |
| Everyone | 85.4% (82.2 to 88.1) | 97.6% (96.9 to 98.1) |
| People with HIV | 79.2% (68.7 to 86.9) | 96.7% (94.6 to 98.1) |
| Smear-negative, culture-positive | 66.7% (58.8 to 73.7) | 97.7% (97.0 to 98.3) |

Brackets give 95% confidence intervals. Head-to-head comparisons in the same patients showed:

- **Against Xpert Ultra:** sensitivity about 7.5 percentage points lower (85.6% versus 93.1%), similar specificity.
- **Against smear microscopy:** sensitivity 22 percentage points higher (86.7% versus 64.7%), specificity about 2 percentage points lower.

For example, among 1,000 people with symptoms of whom 100 have tuberculosis, the test misses 15 and gives 22 false positives.

Three limits matter. Most studies ran the test in laboratories, not at peripheral sites. There are almost no data in children. The test does not detect rifampicin resistance, so anyone who tests positive still needs resistance testing.

WHO also recommends **tongue swabs** for adults and adolescents who cannot produce sputum, and **pooling of sputum** from several people when resources are very limited. Sensitivity on tongue swabs is lower than on sputum and depends strongly on bacterial load ([Walzl 2026](https://doi.org/10.1016/j.lanmic.2026.101435)). Sputum remains the preferred specimen when it can be obtained.

### Reading a molecular resistance result carefully

Three habits prevent most errors:

1. **A mutation detected is a prediction, not a measurement.** Confidence depends on the mutation, and the WHO catalogue grades them.
2. **No mutation detected is not the same as susceptible.** The test covers only the regions it targets. Resistance from a gene outside the panel is invisible.
3. **Always read the result against the patient.** A rifampicin-resistant result in a low-prevalence setting with no risk factors deserves a confirmatory test on a second specimen, because even a highly specific test produces false positives when pre-test probability is low.

### How accurate Xpert MTB/XDR is, by the Cochrane review

The Cochrane review of Xpert MTB/XDR pooled studies comparing it with phenotypic susceptibility testing ([Pillay et al. 2022](https://doi.org/10.1002/14651858.CD014841.pub2)).

| Drug | Sensitivity | Specificity | Studies and isolates |
| --- | --- | --- | --- |
| Isoniazid | 94.2% (87.5 to 97.4) | 98.5% (92.6 to 99.7) | 6 studies, 1,083 people |
| Fluoroquinolones | 93.2% (88.1 to 96.2) | 98.0% (90.8 to 99.6) | 6 studies, 1,021 people |
| Amikacin | 86.1% (75.0 to 92.7) | 98.9% (93.0 to 99.8) | 4 studies, 490 people |
| Ethionamide | 98.0% (74.2 to 99.9) against genotypic testing | 99.7% | 4 studies, 434 people, very low certainty |

Certainty was moderate for isoniazid and fluoroquinolones, and lower for the rest. Capreomycin had lower sensitivity than the other drugs.

Two points deserve a close reading. First, for ethionamide the 98% sensitivity is against **genotypic** testing, that is against another molecular test rather than against phenotype; against phenotypic testing, sensitivity was only 51.7% (33.1 to 69.8). The test reads only the *inhA* promoter, while ethionamide resistance also arises by other mechanisms.

Second, the review could not pool TB detection, because about 90% of participants already had TB detected by Xpert. That recruitment carries a high risk of bias, and means these figures apply to people already known to have TB, not to people newly presenting.

### How to use the result

- **Isoniazid resistant, rifampicin susceptible.** The commonest pattern missed by Xpert Ultra alone. It leads to the dedicated regimen for isoniazid-resistant TB, not the standard one.
- **Fluoroquinolone resistant.** Changes the rifampicin-resistant regimen immediately, since fluoroquinolones are the backbone of the longer regimen and a condition for BPaLM.
- **A negative amikacin result.** Of falling practical value, as current regimens use injectables less.
- **An indeterminate result.** Common with paucibacillary specimens. Send culture-based susceptibility testing rather than repeating on the same sample.

### The shared limits of molecular resistance assays

Every assay in this group reads only the regions its probes cover. Therefore:

1. "No mutation detected" does not mean "susceptible". It means no mutation was seen in the regions examined.
2. The newer drugs, in particular bedaquiline, linezolid and pretomanid, are covered by no cartridge assay. Their resistance status still rests on phenotypic testing, targeted sequencing or whole-genome sequencing.
3. Sensitivity falls on paucibacillary specimens, so a negative result in children and people with HIV needs more caution.

## See it in practice

```match
{"prompt": "Match each molecular result with what it implies for the regimen.", "pairs": [["inhA promoter mutation, no katG mutation", "Low-level isoniazid resistance and likely ethionamide cross-resistance"], ["katG S315T, no inhA mutation", "High-level isoniazid resistance; ethionamide probably still active"], ["gyrA D94G detected", "Fluoroquinolone resistance: a core drug of modern regimens is lost"], ["No mutation detected in the panel", "No resistance found in the regions tested; not proof of susceptibility"], ["rpoB resistance on Xpert, no risk factors, low-prevalence setting", "Confirm on a second specimen before committing to MDR treatment"]]}
```

```case
{"title": "Reflex testing changes the regimen", "start": "s1", "steps": {
 "s1": {"text": "A 29-year-old woman has Xpert Ultra: MTB detected, medium; rifampicin resistance detected. She has no prior TB treatment. The setting has moderate MDR prevalence. What do you request next?", "choices": [
  {"label": "Xpert MTB/XDR on the same or a fresh specimen, plus culture and DST", "next": "s2"},
  {"label": "Start the standard first-line regimen while waiting", "feedback": "Rifampicin resistance is already documented. Starting a first-line regimen now would be treating with, at best, two active drugs.", "correct": false}]},
 "s2": {"text": "Xpert MTB/XDR: isoniazid resistance detected (katG); fluoroquinolone resistance not detected. What does this allow?", "choices": [
  {"label": "A fluoroquinolone-containing short regimen can be considered", "next": "s3"},
  {"label": "Nothing: phenotypic DST is still needed before any decision", "feedback": "Phenotypic DST is still sent, but waiting 6 to 10 weeks to start treatment is not an option. Rapid results guide the initial regimen.", "correct": false}]},
 "s3": {"text": "Culture and phenotypic DST later confirm the pattern and add bedaquiline and linezolid susceptibility.", "end": "Rapid tests choose the starting regimen; culture-based testing confirms it and covers the drugs no cartridge reaches."}}}
```

```vn
{"en": "**The national menu for second-line testing is broader than many laboratories realise.** Decision 162/QĐ-BYT lists, as recognised methods for detecting resistance beyond rifampicin: **Xpert MTB/XDR** (isoniazid, fluoroquinolones, ethionamide, amikacin), **line probe assays** for first- and second-line drugs, **high-complexity NAAT** including for pyrazinamide, **targeted next-generation sequencing**, and **whole-genome sequencing**.\n\nTwo consequences follow. First, a Vietnamese laboratory that reports a targeted-sequencing result is not improvising; it is using a method the national standard names. Second, because the guideline recognises these methods, a clinician cannot refuse to act on the result on the grounds that it is \"research only\". The clinical obligation runs with the recognised method.", "vi": "**Danh mục xét nghiệm kháng thuốc hàng hai của quốc gia rộng hơn nhiều phòng xét nghiệm vẫn nghĩ.** Quyết định 162/QĐ-BYT liệt kê các kỹ thuật được công nhận để phát hiện kháng thuốc ngoài rifampicin: **Xpert MTB/XDR** (isoniazid, fluoroquinolone, ethionamide, amikacin), **line probe assay** cho thuốc hàng một và hàng hai, **NAAT độ phức tạp cao** kể cả cho pyrazinamid, **giải trình tự thế hệ mới có chủ đích** và **giải trình tự toàn bộ hệ gen**.\n\nHai hệ quả. Thứ nhất, một phòng xét nghiệm tại Việt Nam trả kết quả giải trình tự có chủ đích không phải đang làm tự phát; đó là kỹ thuật được chuẩn quốc gia nêu tên. Thứ hai, vì hướng dẫn đã công nhận các kỹ thuật này, bác sĩ lâm sàng không thể từ chối hành động theo kết quả với lý do \"chỉ dùng cho nghiên cứu\". Trách nhiệm lâm sàng đi kèm với kỹ thuật đã được công nhận."}
```

## Take it away

- Xpert MTB/XDR adds isoniazid, fluoroquinolone, ethionamide and amikacin in about 90 minutes.
- The *inhA* promoter links isoniazid and ethionamide; *katG* S315T does not. One result, two regimen implications.
- Isoniazid-resistant, rifampicin-susceptible TB is common and invisible to a rifampicin-only test.
- Truenat, TB-LAMP and moderate-complexity NAATs fill different niches; only some report resistance.
- No cartridge covers bedaquiline. Culture-based or sequencing methods are still required.
- Near point-of-care molecular tests are more sensitive than smear but less sensitive than Xpert Ultra, and do not detect drug resistance.
- Xpert MTB/XDR is most reliable for isoniazid and fluoroquinolones; its ethionamide result was mostly compared with another molecular test, not with phenotype.

## Check yourself

```reveal
[
 {"q": "Why does an inhA promoter mutation also predict ethionamide resistance?", "a": "Both isoniazid and ethionamide act through InhA. Over-expression of the target raises the MIC of both drugs."},
 {"q": "What does 'no mutation detected' mean on a molecular resistance test?", "a": "That no resistance mutation was found in the regions the test covers. Resistance mediated by genes outside the panel would not be seen."},
 {"q": "Why is Truenat especially useful in peripheral laboratories?", "a": "It is battery-operated and chip-based, so it runs where power is unreliable, with accuracy comparable to Xpert."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Xpert MTB/XDR | A test for XDR-TB status | A cartridge reporting isoniazid, fluoroquinolone, ethionamide and amikacin resistance |
| Reflex testing | An extra test ordered later | Testing triggered automatically by the first result, with no second request |
| Cross-resistance | Resistance to a whole class | Resistance to another drug sharing a target or activation pathway |
| No mutation detected | Susceptible | No targeted mutation found; the panel is limited |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Pillay S et al. Xpert MTB/XDR for detection of pulmonary tuberculosis and resistance to isoniazid, fluoroquinolones, ethionamide, and amikacin. *Cochrane Database Syst Rev* 2022. [PMID 35583175](https://pubmed.ncbi.nlm.nih.gov/35583175/) · [DOI](https://doi.org/10.1002/14651858.CD014841.pub2)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Horne DJ et al. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.CD016396) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13650977/)
- Walzl G et al. Advances in tuberculosis diagnostics and biomarkers, 2020-26: scientific evidence, recommendations, gaps, and developmental priorities. *Lancet Microbe* 2026. [PMID 42526490](https://pubmed.ncbi.nlm.nih.gov/42526490/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101435)


### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nguyen TM et al. Molecular diagnostic tests for isoniazid-resistant tuberculosis: a scoping review. *Lancet Microbe* 2026. [PMID 41871590](https://pubmed.ncbi.nlm.nih.gov/41871590/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101362)
