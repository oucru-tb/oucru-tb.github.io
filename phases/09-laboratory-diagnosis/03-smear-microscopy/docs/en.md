# Smear microscopy: what it still tells you

> Smear does not diagnose TB. It measures how many bacilli are there.

**Phase:** 09 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 09-02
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

## See it in practice

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/Acid-Fast_Bacilli_%28Mycobacterium_tuberculosis%29_under_microscope_after_Ziehl_Neelsen_staining.jpg", "href": "https://commons.wikimedia.org/wiki/File:Acid-Fast_Bacilli_(Mycobacterium_tuberculosis)_under_microscope_after_Ziehl_Neelsen_staining.jpg", "title": "Ziehl-Neelsen smear: acid-fast bacilli", "note": "Pink, slightly curved rods against a blue background. Note how they cluster and intertwine.", "credit": "Siduduziwe Nxumalo, CC BY-SA 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/M_tuberculosis_sputum.jpg", "href": "https://commons.wikimedia.org/wiki/File:M_tuberculosis_sputum.jpg", "title": "Acid-fast bacilli in a sputum smear", "note": "A routine Ziehl-Neelsen smear from sputum. This is what a positive slide looks like at 1000x.", "credit": "Microrao, Public domain, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/1/14/Fluorescence_Microscopy_of_Mycobacterium_tuberculosis_Following_Auramine_O_Staining.jpg", "href": "https://commons.wikimedia.org/wiki/File:Fluorescence_Microscopy_of_Mycobacterium_tuberculosis_Following_Auramine_O_Staining.jpg", "title": "Auramine O fluorescence", "note": "The same bacilli under fluorescence: bright yellow-green rods on a dark field, readable at much lower magnification.", "credit": "Siduduziwe Nxumalo, CC BY-SA 4.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/M._tuberculosis_in_a_sputum_smear_is_stained_using_fluorescent_auramine_with_acridine_orange_counterstain.jpg", "href": "https://commons.wikimedia.org/wiki/File:M._tuberculosis_in_a_sputum_smear_is_stained_using_fluorescent_auramine_with_acridine_orange_counterstain.jpg", "title": "Auramine with acridine orange counterstain", "note": "A CDC image of the same technique with a different counterstain.", "credit": "CDC. Imported to wikipedia by Farmacist at Romanian Wikipedi, Public domain, Wikimedia Commons"}]}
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

## Take it away

- Acid-fastness comes from the mycolic acid envelope, not from anything TB-specific.
- LED fluorescence is about 10% more sensitive than Ziehl-Neelsen and far faster to read; WHO recommends replacing conventional microscopy with it.
- The grade is a measure of bacillary load and of infectiousness, and it belongs in the report.
- Smear cannot tell species, viability or resistance, and is weakest in children, people with HIV and extrapulmonary disease.
- Smear today is for infectiousness and monitoring; the initial diagnostic test should be molecular.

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
