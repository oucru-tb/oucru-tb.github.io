# Smear microscopy: what it still tells you

> Smear does not diagnose TB. It measures how many bacilli are there.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-02
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Smear microscopy is the oldest TB test still in daily use, and the easiest to dismiss. It misses roughly half of all people with pulmonary TB. Yet it is still performed millions of times a year, and for good reason: it is cheap, needs no electricity-hungry platform, and it answers a question no molecular test answers directly, which is *how infectious is this person right now*.

The trap is to read a smear result as a diagnosis rather than as a measurement of bacillary load.

## The concept

### Why mycobacteria stain the way they do

The mycobacterial cell envelope is loaded with mycolic acids, long branched fatty acids that make the wall waxy and impermeable. Heat or a detergent drives dye through it; once inside, the dye resists decolourisation by acid-alcohol. That is the whole of "acid-fast".

Two stains dominate:

| Stain | Light source | Reading | Relative sensitivity |
| --- | --- | --- | --- |
| Ziehl-Neelsen (carbol fuchsin) | Bright-field, 1000× oil | Red bacilli on blue background | Reference |
| Auramine O (fluorescence) | LED fluorescence, 200 to 400× | Yellow-green luminous rods on dark background | About 10% more sensitive, and much faster to read |

Fluorescence microscopy is, on systematic review, about 10% more sensitive than conventional Ziehl-Neelsen with similar specificity, and the lower magnification means a slide can be screened in a quarter of the time. The arrival of inexpensive LED fluorescence modules is what made this practical outside reference laboratories, and WHO now recommends LED fluorescence in place of conventional microscopy.

### Why LED suits peripheral laboratories

LED fluorescence microscopes give better contrast, use little power, need little maintenance and do not need a darkroom ([Kisa 2026](https://doi.org/10.1007/s10096-026-05688-x)). They remain less sensitive than culture and molecular tests. The reason is the detection limit: microscopy needs about 5,000 to 10,000 bacteria per millilitre, culture only about 100 ([Horne 2026](https://doi.org/10.1002/14651858.cd016396)).

### Direct versus concentrated smears

A direct smear is made from sputum as it arrives. A concentrated smear is made after decontamination and centrifugation, which packs the bacilli from several millilitres into one deposit. Concentration adds sensitivity but needs a centrifuge with sealed buckets and a moderate-risk laboratory.

### Grading, and what it means

WHO/IUATLD grading for fluorescence and for ZN differ in the fields counted, but the principle is the same: the report is **semi-quantitative**.

| Grade | Rough meaning |
| --- | --- |
| Negative | No AFB in the fields examined |
| Scanty (with the number) | Very few bacilli; report the actual count |
| 1+ | Low load |
| 2+ | Moderate load |
| 3+ | High load; usually cavitary disease, highly infectious |

Grade matters clinically. A 3+ patient is more infectious, tends to convert to culture-negative more slowly, and is a higher priority for contact investigation. A scanty result on one slide is worth repeating.

### What a smear cannot do

1. **It cannot distinguish species.** NTM are acid-fast too. In a setting with low TB prevalence and high NTM prevalence, a positive smear has a lower predictive value for TB.
2. **It cannot tell live from dead.** Patients on effective treatment stay smear-positive for weeks while cultures turn negative.
3. **It says nothing about drug resistance.**
4. **It is insensitive in children, in people with HIV and in extrapulmonary disease**, the three groups who need diagnosis most urgently.

This is why WHO recommends a rapid molecular test as the **initial** diagnostic test for everyone with presumed TB, and why smear has moved from a diagnostic test to a test for infectiousness and treatment monitoring.

### What the stain actually binds to

Textbooks usually say that carbol fuchsin and auramine O bind to mycolic acids in the cell wall. [Hänscheid et al. 2025](https://doi.org/10.1016/j.lanmic.2025.101233) argue that this is wrong. The evidence they set out:

- The stain is taken up unevenly inside the cell, giving the beaded appearance. If it bound to the wall, the bacilli would stain evenly.
- The emission spectrum of auramine O is almost unchanged with or without mycolic acids.
- Classic nucleic acid stains such as acridine orange and SYBR Gold also produce acid-fast staining.

The alternative is that the stain binds nucleic acids inside the cell, while the lipid-rich wall prevents decolourisation by acid-alcohol. In other words, acid-fastness is a property of an **intact cell wall**, not of mycolic acids.

The practical consequence is concrete. When the wall is broken, acid-fastness falls. This explains why histology sections of 2 to 3 micrometres lose acid-fastness: bacilli 3 to 4 micrometres long are cut through. Xylene used in tissue processing also reduces staining.

### What else stains acid-fast

Acid-fast staining does not pick out *M. tuberculosis* alone. These organisms also stain, to varying degrees:

| Group | Examples |
| --- | --- |
| Nontuberculous mycobacteria | *M. avium* complex, *M. abscessus*, *M. kansasii* |
| Other bacteria with lipid-rich walls | *Nocardia*, *Rhodococcus* |
| Intestinal parasites | *Cryptosporidium*, *Cyclospora*, *Cystoisospora* |

A positive smear on a respiratory specimen is therefore a pointer, and only a molecular test or culture names the species.

### Reading the slide: what goes wrong

- **Number of fields examined.** Reading too few fields is the leading cause of false negatives. National procedures set a minimum for each method, and it has to be kept even when the laboratory is overloaded.
- **Time spent reading without a break.** Detection falls as the reader tires. Many guidelines cap how many slides one person reads in a day.
- **Staining quality.** Under-staining and over-decolourising both lose bacilli.
- **Artefacts.** Cotton fibres, debris and stain crystals can take up colour. TB bacilli are usually slender, slightly curved and beaded.
- **Carry-over through immersion oil.** Oil that touched a positive slide can carry bacilli to the next one.

### Understanding the limit of detection

Microscopy needs about 5,000 to 10,000 bacteria per millilitre to turn positive, while culture needs about 100 ([Kisa 2026](https://doi.org/10.1007/s10096-026-05688-x)). That 50- to 100-fold gap explains three things at once:

1. Why microscopy misses about half of pulmonary TB.
2. Why microscopy reflects infectiousness so well: someone with enough bacteria to be seen is also someone who sheds a lot of them.
3. Why microscopy is weakest in children, people with HIV and extrapulmonary disease, the forms with fewest bacteria.

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/zn-smear.jpg", "href": "https://commons.wikimedia.org/wiki/File:Acid-Fast_Bacilli_(Mycobacterium_tuberculosis)_under_microscope_after_Ziehl_Neelsen_staining.jpg", "title": "Ziehl-Neelsen smear: acid-fast bacilli", "note": "Pink, slightly curved rods against a blue background. Note how they cluster and intertwine.", "credit": "Siduduziwe Nxumalo, CC BY-SA 4.0, Wikimedia Commons", "w": 820, "h": 1093}, {"kind": "image", "src": "media/zn-sputum.jpg", "href": "https://commons.wikimedia.org/wiki/File:M_tuberculosis_sputum.jpg", "title": "Acid-fast bacilli in a sputum smear", "note": "A routine Ziehl-Neelsen smear from sputum. This is what a positive slide looks like at 1000x.", "credit": "Microrao, Public domain, Wikimedia Commons", "w": 543, "h": 300}, {"kind": "image", "src": "media/auramine.jpg", "href": "https://commons.wikimedia.org/wiki/File:Fluorescence_Microscopy_of_Mycobacterium_tuberculosis_Following_Auramine_O_Staining.jpg", "title": "Auramine O fluorescence", "note": "The same bacilli under fluorescence: bright yellow-green rods on a dark field, readable at much lower magnification.", "credit": "Siduduziwe Nxumalo, CC BY-SA 4.0, Wikimedia Commons", "w": 820, "h": 1093}]}
```

```match
{"prompt": "Match each clinical question with the test that answers it best.", "pairs": [["Does this person have TB?", "A rapid molecular test such as Xpert Ultra"], ["How infectious is this person today?", "Smear grade"], ["Is the treatment working at month 2?", "Smear and culture conversion"], ["Is this rifampicin-resistant?", "Xpert, line probe assay or sequencing"], ["Is this M. tuberculosis or an NTM?", "Culture with identification, or a molecular test"]]}
```

```case
{"title": "Smear-positive, still", "start": "s1", "steps": {
 "s1": {"text": "A man with 3+ smear-positive pulmonary TB has completed 8 weeks of standard treatment. He feels much better and has gained 4 kg. His month-2 smear is 1+. The ward asks whether treatment is failing.", "choices": [
  {"label": "Explain that smear detects dead bacilli too, and send a culture", "next": "s2"},
  {"label": "Change the regimen for treatment failure", "feedback": "A falling smear with clinical improvement at month 2 is common and does not define failure. Dead bacilli stain just as well as live ones.", "correct": false}]},
 "s2": {"text": "The month-2 culture is negative. What does that tell you?", "choices": [
  {"label": "Viable bacilli are no longer being detected; the smear was showing non-viable organisms", "next": "s3"},
  {"label": "The culture must have been contaminated", "feedback": "A negative culture with a positive smear at month 2 is exactly the expected pattern in a responding patient.", "correct": false}]},
 "s3": {"text": "Drug susceptibility testing from the baseline isolate shows a fully susceptible strain.", "end": "Smear measures load, not viability. Culture answers the viability question."}}}
```

```vn
{"en": "**The national guideline has demoted smear from first test to monitoring tool.** Decision 162/QĐ-BYT states plainly that laboratories should prioritise rapid molecular testing **in place of** direct AFB smear as the initial test, following WHO and the National TB Programme. Smear keeps two jobs: diagnosis where molecular testing is not available, and monitoring during treatment.\n\nThat second job is not optional. The guideline requires that when the diagnosis was made by a molecular test, **AFB smear must still be added before and during treatment** so that response can be followed and the outcome classified.\n\nSampling rules are specified: for outpatients, two specimens taken **at least two hours apart**; for inpatients, two early-morning specimens on **two consecutive days**. Both Ziehl-Neelsen and LED fluorescence microscopy are recognised.", "vi": "**Hướng dẫn quốc gia đã chuyển nhuộm soi từ xét nghiệm đầu tay thành công cụ theo dõi.** Quyết định 162/QĐ-BYT nêu rõ ưu tiên dùng xét nghiệm sinh học phân tử phát hiện lao nhanh **thay thế** nhuộm soi trực tiếp AFB làm xét nghiệm ban đầu, theo định hướng của WHO và Chương trình Chống lao quốc gia. Nhuộm soi giữ hai vai trò: chẩn đoán ở nơi chưa có xét nghiệm sinh học phân tử, và theo dõi trong quá trình điều trị.\n\nVai trò thứ hai không phải tùy chọn. Hướng dẫn yêu cầu khi chẩn đoán ban đầu bằng xét nghiệm sinh học phân tử thì **vẫn cần bổ sung nhuộm soi trực tiếp tìm AFB trước và trong quá trình điều trị**, để theo dõi đáp ứng và đánh giá kết quả điều trị.\n\nQuy định lấy mẫu cũng cụ thể: người bệnh ngoại trú lấy 2 mẫu cách nhau **ít nhất 02 giờ**; người bệnh nội trú lấy 2 mẫu đờm sáng sớm vào **02 ngày liên tiếp**. Cả nhuộm Ziehl-Neelsen và nhuộm huỳnh quang trên kính hiển vi đèn LED đều được công nhận."}
```

## Take it away

- Acid-fastness comes from the mycolic acid envelope, not from anything TB-specific.
- LED fluorescence is about 10% more sensitive than Ziehl-Neelsen and far faster to read; WHO recommends replacing conventional microscopy with it.
- The grade is a measure of bacillary load and of infectiousness, and it belongs in the report.
- Smear cannot tell species, viability or resistance, and is weakest in children, people with HIV and extrapulmonary disease.
- Smear today is for infectiousness and monitoring; the initial diagnostic test should be molecular.
- Acid-fastness depends on an intact cell wall, so thin tissue sections reduce staining.

## Check yourself

```reveal
[
 {"q": "Why can a patient on effective treatment remain smear-positive while cultures turn negative?", "a": "The stain binds the cell envelope of dead as well as live bacilli. Clearance of dead organisms from the airway takes weeks."},
 {"q": "In a low-TB, high-NTM setting, what happens to the predictive value of a positive smear?", "a": "It falls, because acid-fast bacilli in the smear may well be NTM. Species identification becomes essential."},
 {"q": "What is the practical argument for LED fluorescence over Ziehl-Neelsen in a busy laboratory?", "a": "Slightly higher sensitivity plus much faster screening at lower magnification, which reduces reader fatigue and turnaround."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Acid-fast | Specific to M. tuberculosis | A staining property of the mycolic acid envelope, shared with NTM and some other genera |
| Scanty | Negative | A real positive with very few bacilli; the count must be reported |
| 3+ | Severe disease | High bacillary load, which usually but not always tracks with extent of disease |
| Smear conversion | Cure | A milestone in monitoring, not an end point by itself |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Steingart KR et al. Fluorescence versus conventional sputum smear microscopy for tuberculosis: a systematic review. *Lancet Infect Dis* 2006. [PMID 16931408](https://pubmed.ncbi.nlm.nih.gov/16931408/) · [DOI](https://doi.org/10.1016/S1473-3099(06)70578-3)
- Davis JL et al. Diagnostic accuracy of same-day microscopy versus standard microscopy for pulmonary tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2013. [PMID 23099183](https://pubmed.ncbi.nlm.nih.gov/23099183/) · [DOI](https://doi.org/10.1016/S1473-3099(12)70232-3)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Kisa O. Current laboratory diagnostics for tuberculosis: from conventional approaches to next-generation molecular and immunological technologies. *Eur J Clin Microbiol Infect Dis* 2026. [PMID 42836916](https://pubmed.ncbi.nlm.nih.gov/42836916/) · [DOI](https://doi.org/10.1007/s10096-026-05688-x)
- Horne DJ et al. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.cd016396)
- Hänscheid T et al. Fluorescent acid-fast stains for diagnosing mycobacteria and beyond: back to the future? *Lancet Microbe* 2025. [PMID 41135557](https://pubmed.ncbi.nlm.nih.gov/41135557/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101233)
