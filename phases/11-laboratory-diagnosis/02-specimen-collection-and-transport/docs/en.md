# Specimens: getting the right sample

> No test can rescue a specimen of saliva.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A hospital reports that its Xpert sensitivity is "disappointing". The cartridges are fine, the machine passes its checks, the staff are trained. The problem is upstream: half the specimens arriving in the laboratory are thin, clear saliva collected in a corridor by a patient who was handed a pot and told to spit.

Every TB diagnostic, from the oldest smear to the newest sequencer, can only report on the bacteria that reach it. The specimen is the first and least expensive place to improve sensitivity.

## The concept

### What a good sputum specimen is

Sputum comes from the lower airway. It is produced by a deep cough, not by clearing the throat. A good specimen is usually mucoid or mucopurulent, often 3 to 5 mL, and may look unattractive. Clear watery saliva is not sputum.

Practical rules that change yield:

- **Coach the patient.** A short demonstration, two deep breaths then a cough from the chest, raises quality more than any other single step.
- **Collect outdoors or in a ventilated, separate space**, never in a crowded waiting area or a closed toilet. Collection generates aerosol.
- **Early morning specimens** have higher yield, because secretions pool overnight.
- **Two specimens** are usually enough. The third adds little once molecular testing is in use.
- **Volume**: aim for 3 to 5 mL. Below 1 mL, the result means much less.

Same-day ("spot-spot") collection, with two specimens an hour apart, performs about as well as the old spot-morning-spot schedule and loses far fewer patients who never return. This was shown in a meta-analysis of same-day versus standard microscopy.

```media
{"items": [{"kind": "image", "src": "media/sputum-quality-yield.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13867445/", "title": "Molecular test yield by sputum quality", "note": "Small table at the top: mostly mucoid specimens had the highest yield (8.8%). Even so, specimens graded as saliva were positive in 3.9% and made up 26% of all positives. A poor specimen should be repeated, but not discarded untested.", "credit": "Berhanu RH et al., IJTLD Open 2026;3:795-800, Figure 1. CC BY 4.0.", "w": 1400, "h": 1440}]}
```

### Transport and storage

*M. tuberculosis* is slow-growing and tolerates less than people assume. Contaminating flora grow much faster in a warm pot.

| Condition | Effect |
| --- | --- |
| Kept at room temperature for days | Overgrowth by other bacteria; culture contamination rises, yield falls |
| Refrigerated at 2 to 8 °C | Acceptable for a few days; the standard for delays |
| Direct sunlight or heat | Kills bacilli; reduces culture and can reduce molecular yield |
| Leaking pot | Biohazard and lost specimen |

Molecular tests are more forgiving than culture, because they detect DNA. But a specimen left in the sun for a day is still a worse specimen.

### Beyond sputum

| Specimen | When | Notes |
| --- | --- | --- |
| Induced sputum (nebulised hypertonic saline) | Patients who cannot produce sputum, including children | Aerosol-generating: needs a ventilated room and respirators |
| Gastric aspirate | Young children, early morning, fasting | Swallowed sputum; neutralise promptly if transport is delayed |
| Stool | Children, with Xpert Ultra | Useful where induction is not possible |
| Nasopharyngeal aspirate | Children | Lower yield than induced sputum but easier |
| Pleural fluid and pleural biopsy | Pleural TB | Fluid alone has poor yield; biopsy is much better |
| CSF | TB meningitis | Take the largest volume that is safe, centrifuge; volume drives sensitivity |
| Lymph node aspirate or biopsy | Lymph node TB | Aspirate often positive on Xpert |
| Urine | LF-LAM in people with HIV; renal TB | Not a general TB specimen |

In children, induced sputum has been shown to perform at least as well as gastric lavage, and can be done in an outpatient setting.

A principle runs through the table: **send the specimen from the diseased compartment, and send enough of it.** For paucibacillary disease, volume is often the difference between a positive and a negative result.

## See it in practice

```order
{"prompt": "Put the steps of collecting a good sputum specimen in order.", "items": ["Explain to the patient why sputum, not saliva, is needed", "Move the patient to a ventilated, separate space", "Ask for two deep breaths then a cough from the chest", "Inspect the specimen: mucoid, or only saliva?", "Close, label and keep cool until transport"], "explain": "The visual inspection step is the one most often skipped, and it is the only moment at which you can still ask for a better specimen."}
```

```case
{"title": "A specimen of saliva", "start": "s1", "steps": {
 "s1": {"text": "A 45-year-old man has coughed for 3 weeks. The specimen that arrives is 0.5 mL of clear, watery fluid. What do you do?", "choices": [
  {"label": "Test it anyway, and at the same time request a second specimen with coaching", "next": "s2"},
  {"label": "Reject it and record 'inadequate specimen'", "feedback": "A flat rejection risks losing the patient. Test what you have and ask for a better specimen in parallel.", "correct": false},
  {"label": "Report negative if Xpert is negative", "feedback": "A negative result on saliva rules out very little. The specimen quality must be recorded with the result.", "correct": false}]},
 "s2": {"text": "Xpert on the saliva is negative. The second specimen, after coaching, is 4 mL of mucopurulent sputum. What now?", "choices": [
  {"label": "Repeat Xpert on the second specimen", "next": "s3"},
  {"label": "Trust the first negative because Xpert is highly specific", "feedback": "High specificity does not compensate for a specimen that contains no lower-airway material.", "correct": false}]},
 "s3": {"text": "Xpert on the second specimen: MTB detected, medium; rifampicin resistance not detected.", "end": "The specimen decided the result. Always record specimen quality alongside the result."}}}
```

## Take it away

- Coaching the patient and looking at the specimen are the two cheapest ways to raise sensitivity.
- Two specimens are enough in most settings; same-day collection keeps patients in the pathway.
- Keep cool, keep out of the sun, transport promptly. Contamination is the enemy of culture.
- For extrapulmonary disease, volume and the right compartment matter more than the choice of test.
- A negative result on a poor specimen is not a negative result.

## Check yourself

```reveal
[
 {"q": "Why should a CSF specimen be as large as safely possible?", "a": "TB meningitis is a paucibacillary disease. Sensitivity of smear, culture and Xpert all rise with the volume that is centrifuged."},
 {"q": "A patient cannot produce sputum. What are two next options?", "a": "Induced sputum with nebulised hypertonic saline (in a ventilated space), or, in children, gastric aspirate or a stool specimen for Xpert Ultra."},
 {"q": "Why does a specimen forgotten at room temperature for three days ruin a culture?", "a": "Respiratory flora grow much faster than M. tuberculosis. NALC-NaOH decontamination can no longer control them, the tube is contaminated and must be discarded."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Sputum | Whatever the patient spits into the pot | Lower-airway secretion obtained by a deep cough |
| Induced sputum | Sputum after drinking water | Sputum obtained after nebulised hypertonic saline; an aerosol-generating procedure |
| Morning specimen | Anything collected before lunch | The first specimen after waking, when secretions have pooled overnight |
| Contamination | A laboratory error | Usually a reflection of specimen quality and transport conditions |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Davis JL et al. Diagnostic accuracy of same-day microscopy versus standard microscopy for pulmonary tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2013. [PMID 23099183](https://pubmed.ncbi.nlm.nih.gov/23099183/) · [DOI](https://doi.org/10.1016/S1473-3099(12)70232-3)
- Zar HJ et al. Induced sputum versus gastric lavage for microbiological confirmation of pulmonary tuberculosis in infants and young children: a prospective study. *Lancet* 2005. [PMID 15639294](https://pubmed.ncbi.nlm.nih.gov/15639294/) · [DOI](https://doi.org/10.1016/S0140-6736(05)17702-2)
- Kay AW et al. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Church EC et al. Oral swabs with a rapid molecular diagnostic test for pulmonary tuberculosis in adults and children: a systematic review. *Lancet Glob Health* 2024. [PMID 38097297](https://pubmed.ncbi.nlm.nih.gov/38097297/) · [DOI](https://doi.org/10.1016/S2214-109X%2823%2900469-2) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10733129/)
- Carratalà-Castro L et al. Performance of stool-based molecular tests and processing methods for paediatric tuberculosis diagnosis: a systematic review and meta-analysis. *Lancet Microbe* 2025. [PMID 39547244](https://pubmed.ncbi.nlm.nih.gov/39547244/) · [DOI](https://doi.org/10.1016/j.lanmic.2024.100963) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12062341/)
- Savage HR et al. Accuracy of upper respiratory tract samples to diagnose Mycobacterium tuberculosis: a systematic review and meta-analysis. *Lancet Microbe* 2023. [PMID 37714173](https://pubmed.ncbi.nlm.nih.gov/37714173/) · [DOI](https://doi.org/10.1016/S2666-5247%2823%2900190-8) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10547599/)
