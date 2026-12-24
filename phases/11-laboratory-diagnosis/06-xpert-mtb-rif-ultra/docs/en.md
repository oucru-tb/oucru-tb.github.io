# Xpert MTB/RIF Ultra

> Read both lines of the result: whether MTB is there, and whether rifampicin will work.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Xpert MTB/RIF Ultra is often the first and only TB test a patient gets. Its result screen has several categories, including "trace" and "indeterminate", that are frequently misread. Misreading can mean missed TB, unnecessary treatment, or a missed rifampicin resistance.

## The concept

Xpert is a cartridge-based, automated real-time PCR. The sample (usually sputum) is mixed with reagent, loaded into a cartridge, and the instrument extracts DNA, amplifies MTBC targets and detects mutations in the 81-bp rifampicin resistance-determining region (RRDR) of *rpoB*. Results take under 2 hours. Ultra added multi-copy targets (IS6110 and IS1081) to improve sensitivity.

| Result line | Options | Meaning |
| --- | --- | --- |
| MTB | Not detected; detected trace, very low, low, medium, high | Semi-quantitative bacterial load |
| Rif resistance | Not detected; detected; indeterminate | RRDR mutation detected or not |

**Trace** means only the multi-copy targets were detected. Rifampicin result is then always "indeterminate".

```media
{"items": [{"kind": "image", "src": "media/xpert-ultra-lod.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5574709/", "title": "Limit of detection of Xpert (top) and Ultra (bottom)", "note": "The two charts on the left are detection of TB: Ultra needs about 16 CFU/mL, Xpert about 113 CFU/mL. The two on the right are rifampicin results: the two tests are almost equal. That gap explains trace results with rifampicin indeterminate.", "credit": "Chakravorty S et al., mBio 2017;8:e00812-17, Figure 1. CC BY 4.0.", "w": 696, "h": 468}]}
```

```media
{"items": [{"kind": "image", "src": "media/xpert-ultra-melt.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5574709/", "title": "How Ultra recognises rpoB mutations from probe melting temperature", "note": "Panel A is wild type: four coloured peaks at their standard positions. In panels B to G, arrows mark a peak that has shifted because the probe is bound to a mutated sequence. Which peak shifts hints at where the mutation lies.", "credit": "Chakravorty S et al., mBio 2017;8:e00812-17, Figure 2. CC BY 4.0.", "w": 760, "h": 402}]}
```

### How well Ultra detects TB

The 2025 Cochrane review compared Ultra on sputum with culture in adults and adolescents:

| Group | Sensitivity | Specificity |
| --- | --- | --- |
| Everyone | 90.7% (88.2 to 92.7) | 94.8% (92.8 to 96.3) |
| People with HIV | 87.7% | 95.3% |
| Smear-negative, culture-positive | 80.7% | 94.0% |
| History of TB | 84.8% (78.2 to 89.7) | 86.2% (78.9 to 91.3) |
| Rifampicin resistance detection | 95.8% (93.2 to 97.4) | 98.3% (97.0 to 99.0) |

*Numbers in brackets are 95% confidence intervals.*

Two practical points follow. First, among smear-negative people with TB, Ultra misses about 1 in 5. A negative result does not rule out TB while clinical suspicion is high. Second, specificity falls clearly in people who had TB before. In this group a positive result may come from the DNA of dead bacilli.

### Why Ultra is not used to monitor treatment

Ultra detects DNA from both living and dead bacilli. The result can stay positive while treatment is working. Treatment response is followed with smear and culture.

## See it in practice

```match
{"prompt": "Match each Xpert Ultra result to the usual next step (simplified from WHO guidance).", "pairs": [["MTB detected medium, Rif resistance not detected", "Start DS-TB treatment and test isoniazid where possible"], ["MTB detected low, Rif resistance detected", "Start MDR/RR-TB regimen and send fluoroquinolone testing"], ["MTB detected trace, adult with HIV", "Treat as bacteriologically confirmed TB"], ["MTB detected trace, adult without HIV treated for TB 2 years ago", "Clinical review and further testing; may be old DNA"], ["Error or invalid", "Repeat the test on the same or a new sample"]]}
```

```case
{"title": "A trace result", "start": "s1", "steps": {
 "s1": {"text": "A 6-year-old with 4 weeks of fever, weight loss and a household contact with TB has gastric aspirate Xpert Ultra: MTB detected trace, Rif indeterminate. What do you do?", "choices": [
  {"label": "Treat as TB: in children a trace result is considered positive", "next": "s2"},
  {"label": "Repeat Xpert before deciding", "feedback": "WHO guidance treats trace as positive in children, people with HIV and extrapulmonary samples, because these are paucibacillary and the risk of missing TB is high.", "correct": false}]},
 "s2": {"text": "The rifampicin result is indeterminate. How do you know which regimen to use?", "choices": [
  {"label": "Start DS-TB treatment, and try to get resistance information (e.g. culture with DST, or retest), especially if the contact had DR-TB", "next": "s3"},
  {"label": "Start MDR-TB treatment immediately", "feedback": "Without evidence of resistance, the contact's DST or other risk factors, DS-TB treatment is standard.", "correct": false}]},
 "s3": {"text": "The source case had drug-susceptible TB. The child starts the 4-month regimen for non-severe TB if eligible.", "end": "Trace counts as positive in children; seek resistance information from the source case."}}}
```

### Acting on a "trace" result

In the 2025 Cochrane review, only 38.8% of trace results were true positives against a microbiological reference. Culture also misses TB when there are few bacilli, so this does not mean that more than 60% of trace results are wrong. It means that a trace result must be read together with the person and the setting.

| Person | Interpretation under Decision 162/QĐ-BYT (Viet Nam) |
| --- | --- |
| Children, people with HIV, extrapulmonary samples | Counts as bacteriological evidence |
| Other adults | Repeat Ultra on a fresh sample, together with clinical review and X-ray |
| People treated for TB in the last 5 years | Caution: both results may be trace because of DNA from dead bacilli |

In every group, trace gives no information on rifampicin resistance. Look for it with another sample, culture, or the susceptibility results of the source case.

### When to doubt a rifampicin resistance result

With sensitivity 95.8% and specificity 98.3%, the value of a "resistance detected" result depends on how common resistance is among the people tested:

| Rifampicin resistance in the group | Probability that a "resistant" result is correct |
| --- | --- |
| 2% | About 54% |
| 10% | About 86% |
| 15% | About 91% |

*Calculated from the sensitivity and specificity in the Cochrane review.*

So in a person never treated for TB and with no risk factor for resistance, a resistant result should be confirmed on a second sample. Do not delay treatment in a severely ill person while waiting. In a person treated before, or exposed to drug-resistant TB, the result is far more trustworthy.

### Borderline *rpoB* mutations: when Xpert and culture disagree

Some *rpoB* mutations raise the minimum inhibitory concentration of rifampicin only to near the cut-off. Common examples are L430P, D435Y, H445L and L452P. Xpert detects the mutation, but phenotypic testing may report "susceptible" (Mukhtar and Aspatwar, 2026).

That review cites these figures:

- In South Africa, L430P was found in 32 of 230 rifampicin-monoresistant isolates (13.9%) but in only 10 of 889 multidrug-resistant isolates (1.1%). Of 10 L430P isolates tested phenotypically, 7 were reported susceptible.
- In California, 16 of 3,330 isolates had conflicting results from the two methods. Five of the patients had failed treatment or relapsed.

"Xpert resistant, culture susceptible" therefore does not mean that Xpert is wrong. The next step is to sequence *rpoB*, identify the mutation and discuss the regimen with the expert group.

### "Trace" when testing people without symptoms

A trace result is worth much less when testing is widened to people without symptoms. In a South African study, everyone in the risk groups was tested, and 71% of participants had HIV. About 90% of trace results were false positives. The review authors advise confirmation by culture in this setting (Meintjes and Maartens, 2024).

### Ultra and near point-of-care tests

In 2024 WHO defined a new class: near point-of-care nucleic acid amplification tests. They run on batteries and need no special infrastructure. The 2026 Cochrane review found 5 studies with 3,291 people, all of one product, MiniDock:

| Measure | MiniDock | Xpert Ultra |
| --- | --- | --- |
| Sensitivity, head to head | 85.6% | 93.1% |
| Specificity, head to head | 97.6% | 97.3% |
| Detects rifampicin resistance | No | Yes |

MiniDock sensitivity fell to 79.2% in people with HIV and 66.7% in smear-negative TB. It was 22 percentage points more sensitive than smear microscopy. It suits places that still rely on smear and have no Ultra. Anyone who tests positive still needs a rifampicin resistance test. The evidence is limited, because most studies were done in laboratories and there are no usable data for children (Horne et al., 2026).

### Errors before the instrument runs

Most of the quality of the result is decided before the cartridge goes in:

- Saliva contains few bacilli. Coach the patient to cough deeply and check the sample on arrival.
- The sample reagent needs time to liquefy sputum and reduce the viability of the bacilli. The procedure is 15 minutes at room temperature, then 2 mL into the cartridge.
- An error or invalid result is not a negative result. Repeat the test.
- Labels must match on the sample tube, the cartridge and the request form.

Practical points:

- Rifampicin resistance detected with **very low** MTB may need confirmation in low-prevalence settings, because false resistance results occur.
- Some "disputed" or borderline *rpoB* mutations are detected by Xpert but missed by MGIT phenotypic DST; Xpert is usually right.
- Xpert does not test isoniazid. Xpert MTB/XDR (next lesson) tests isoniazid, fluoroquinolones, ethionamide and amikacin.

```vn
{"en": "**In Viet Nam, Xpert is not a follow-on test. It is the first test.** Decision 162/QĐ-BYT puts rapid molecular testing (Xpert MTB/RIF, Xpert Ultra, Truenat, moderate-complexity NAAT) ahead of smear as the initial test for anyone being investigated for TB, and sets out national algorithms (Sơ đồ 1 to 8) built around that choice.\n\nThe guideline also settles the question that Ultra's extra sensitivity created. A **\"trace\"** result counts as bacteriological confirmation of TB in **children, people living with HIV, and extrapulmonary specimens**. In other adults a trace result is interpreted in context and repeated on a fresh specimen. That is the rule to apply when a clinician telephones the laboratory asking what trace means for their patient.\n\nOne more national rule worth knowing: TB-LAMP and TRC Ready are recognised, but they detect *M. tuberculosis* only and give **no information about rifampicin resistance**, so they cannot replace Xpert where resistance matters.", "vi": "**Tại Việt Nam, Xpert không phải xét nghiệm bổ sung. Đó là xét nghiệm đầu tay.** Quyết định 162/QĐ-BYT đặt xét nghiệm sinh học phân tử nhanh (Xpert MTB/RIF, Xpert Ultra, Truenat, NAAT độ phức tạp vừa) lên trước nhuộm soi, làm xét nghiệm ban đầu cho mọi người được khám phát hiện lao, và xây dựng các sơ đồ chẩn đoán quốc gia (Sơ đồ 1 đến 8) quanh lựa chọn đó.\n\nHướng dẫn cũng giải quyết vấn đề nảy sinh từ độ nhạy cao hơn của Ultra. Kết quả **\"trace\"** (vết) được tính là bằng chứng vi khuẩn khẳng định lao ở **trẻ em, người nhiễm HIV và bệnh phẩm ngoài phổi**. Ở người lớn khác, kết quả trace được diễn giải theo bối cảnh lâm sàng và làm lại trên mẫu bệnh phẩm mới. Đó là quy tắc cần áp dụng khi bác sĩ gọi điện xuống phòng xét nghiệm hỏi trace nghĩa là gì với người bệnh của họ.\n\nMột quy định quốc gia nữa cần nhớ: TB-LAMP và TRC Ready được công nhận, nhưng chỉ phát hiện *M. tuberculosis* và **không cho thông tin về kháng rifampicin**, nên không thay thế được Xpert khi cần biết tình trạng kháng thuốc."}
```

## Take it away

- Two result lines: MTB detection with load, and rifampicin resistance.
- Trace = MTB detected at very low level; rifampicin always indeterminate.
- Trace is treated as positive in children, people with HIV and extrapulmonary samples; interpret carefully in people with past TB.
- A negative result does not rule out TB, above all when smear is negative: Ultra misses about 1 in 5 people with TB in that group.
- Do not use Ultra to monitor treatment, because it also detects DNA from dead bacilli.
- Rifampicin resistance means start an MDR/RR-TB regimen and send further tests.
- When Xpert reports resistance and culture reports susceptible, think of a borderline *rpoB* mutation and sequence it.

## Check yourself

```reveal
[
 {"q": "Why can Ultra be positive in someone cured of TB years ago?", "a": "It detects DNA, which can persist from dead bacilli. That is why trace results in people with past TB need clinical review."},
 {"q": "What part of rpoB does Xpert examine?", "a": "The 81-bp rifampicin resistance-determining region (RRDR), where most rifampicin resistance mutations occur."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Trace | A negative or weak result | MTB detected at the lowest level using multi-copy targets |
| RRDR | The whole rpoB gene | The 81-bp hotspot region where most rifampicin resistance mutations lie |
| Indeterminate | Test failure | MTB detected but too little signal to judge rifampicin resistance |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition, via the TB Knowledge Sharing Platform. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Horne DJ et al. Xpert MTB/RIF Ultra assay for pulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40728034](https://pubmed.ncbi.nlm.nih.gov/40728034/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12305759/)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [DOI](https://doi.org/10.1016/j.tube.2026.102812)
- Meintjes G, Maartens G. HIV-associated tuberculosis. *N Engl J Med* 2024. [PMID 39047241](https://pubmed.ncbi.nlm.nih.gov/39047241/) · [DOI](https://doi.org/10.1056/NEJMra2308181)
- Horne DJ et al. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.CD016396)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Kay AW et al. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12548016/)
- Kohli M et al. Low-complexity automated nucleic acid amplification tests for extrapulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40757508](https://pubmed.ncbi.nlm.nih.gov/40757508/) · [DOI](https://doi.org/10.1002/14651858.CD012768.pub4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12320217/)
