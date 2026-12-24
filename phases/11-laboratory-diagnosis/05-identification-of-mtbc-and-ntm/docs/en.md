# Identification: MTBC, NTM, and which member

> Acid-fast is not a diagnosis. The species decides the treatment.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-04
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A 62-year-old woman with bronchiectasis has three sputum specimens that grow acid-fast bacilli. She is started on standard TB treatment. Six weeks later she is no better, and the reference laboratory reports *Mycobacterium avium* complex. She has been taking four TB drugs for a disease they do not treat, and the regimen she actually needs is different, longer and harder.

This is not rare. In many settings a substantial minority of acid-fast isolates are not *M. tuberculosis* complex at all. Identification is what stands between a positive culture and the wrong diagnosis.

## The concept

### MTBC or NTM: the first fork

Once a culture grows, the first question is not "which species" but "is this *M. tuberculosis* complex (MTBC) at all?" Three kinds of answer are used in routine laboratories:

| Method | What it uses | Turnaround | Notes |
| --- | --- | --- | --- |
| Immunochromatographic MPT64 assay | A protein secreted by MTBC | 15 minutes | Cheap, simple, very widely used |
| Molecular probe or PCR (including line probe assays) | MTBC-specific DNA targets | Hours | Also gives some NTM species |
| Growth characteristics and biochemistry | Rate, pigment, cording, nitrate, niacin | Weeks | Largely historical; too slow and too error-prone |

Meta-analysis of commercial MPT64-based tests found high sensitivity and specificity for identifying MTBC from culture, which is why they are the routine first step in most laboratories.

Two cautions on MPT64:

1. Some MTBC strains carry *mpt64* mutations or deletions and give a **false negative**. A strain that looks like TB clinically and by morphology but is MPT64-negative needs molecular confirmation.
2. *M. bovis* BCG also secretes MPT64, so a positive test in a child with a BCG-site lesion does not by itself distinguish BCG disease from TB.

```media
{"items": [{"kind": "image", "src": "media/mpt64-false-positive.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12977626/", "title": "False-positive MPT64 tests caused by Staphylococcus aureus", "note": "Arrows point to a faint line at position T. These culture tubes held only Staphylococcus aureus and no TB bacteria. This is why a positive tube should be stained to confirm acid-fast bacilli before the MPT64 result is read.", "credit": "Kochan M et al., J Clin Microbiol 2026;64:e0171125, Figure 1. CC BY 4.0.", "w": 617, "h": 293}]}
```

### Identification by MALDI-TOF mass spectrometry

MALDI-TOF mass spectrometry recognises bacteria from the profile of their ribosomal proteins. It is fast and reliably separates the *M. tuberculosis* complex from nontuberculous mycobacteria ([Kisa 2026](https://doi.org/10.1007/s10096-026-05688-x)). It has two limits: it needs an isolate that has already grown in culture, and it gives no information on drug resistance.

### Clues before the identification result

While waiting, some features are informative:

- **Growth rate.** MTBC is a slow grower (more than 7 days). Rapid growers such as *M. abscessus* and *M. fortuitum* appear in under a week, which is a strong clue against TB.
- **Cord formation.** Serpentine cords in a smear from liquid culture suggest MTBC, but NTM can cord too.
- **Pigment.** MTBC is non-pigmented (buff). Photochromogens and scotochromogens are NTM.
- **Colony morphology** on solid medium: MTBC is typically rough, dry and buff.

None of these is sufficient alone, and all of them have exceptions. They are triage, not identification.

### Within MTBC: which member?

The complex includes *M. tuberculosis*, *M. africanum* (lineages 5 and 6), *M. bovis*, *M. bovis* BCG, *M. caprae*, *M. microti*, *M. orygis* and others. Routine tests often do not separate them, but the distinction matters:

- ***M. bovis*** **is intrinsically resistant to pyrazinamide.** Treating it with a standard four-drug regimen means effectively three drugs, and pyrazinamide is the drug that lets treatment be short.
- *M. bovis* raises a zoonotic question: unpasteurised milk, animal contact, occupational exposure.
- BCG disease in an infant points to an immune defect and changes the work-up.

Region of difference analysis, spoligotyping or whole-genome sequencing distinguish members of the complex. WGS does it incidentally.

### Why NTM identification matters clinically

NTM pulmonary disease is diagnosed on a combination of clinical, radiological and microbiological criteria, not on a single positive culture. One isolate from a patient with no compatible illness is often colonisation or contamination. Treatment differs by species, is often multi-drug and prolonged, and for some species results are poor. Sending every NTM to a laboratory that can identify the species is therefore worth the effort.

## See it in practice

```case
{"title": "Acid-fast, but not TB", "start": "s1", "steps": {
 "s1": {"text": "A liquid culture flags positive on day 4. The smear shows acid-fast bacilli. What does the growth rate suggest?", "choices": [
  {"label": "A rapid grower: this is unlikely to be MTBC", "next": "s2"},
  {"label": "Nothing useful; speed varies", "feedback": "MTBC is a slow grower, taking more than a week. Growth in 4 days points strongly to a rapidly growing NTM.", "correct": false}]},
 "s2": {"text": "The MPT64 test is negative. What do you conclude?", "choices": [
  {"label": "Consistent with NTM; send for species identification", "next": "s3"},
  {"label": "Definitely not TB, no further testing", "feedback": "MPT64-negative MTBC strains exist. Here the rapid growth also fits NTM, but when clinical suspicion of TB is high, a negative MPT64 needs molecular confirmation.", "correct": false}]},
 "s3": {"text": "The species is M. abscessus. The patient has bronchiectasis and two prior positive cultures with compatible CT changes.", "end": "Rate, MPT64 and species together. One positive NTM culture alone would not have met the diagnostic criteria."}}}
```

```match
{"prompt": "Match each finding with what it should make you do next.", "pairs": [["MPT64 negative, but clinically classic TB with slow growth", "Confirm with a molecular MTBC test before abandoning TB"], ["Growth in 3 days", "Think rapidly growing NTM"], ["MTBC confirmed, patient drinks unpasteurised milk", "Consider M. bovis; remember intrinsic pyrazinamide resistance"], ["Single NTM isolate, no symptoms, normal CT", "Probable colonisation or contamination; do not treat on this alone"], ["BCG-site abscess in an infant, MPT64 positive", "BCG disease is possible; investigate immune function"]]}
```

## Take it away

- The first identification question is MTBC or not; MPT64 answers it in minutes for most isolates.
- MPT64 can be falsely negative (mpt64 mutations) and is positive for BCG.
- Rapid growth argues strongly against MTBC; pigment, cording and morphology are triage clues only.
- Within MTBC, *M. bovis* matters because it is intrinsically pyrazinamide-resistant.
- NTM disease needs clinical, radiological and microbiological criteria together, not one culture.

## Check yourself

```reveal
[
 {"q": "Why does identifying M. bovis change treatment?", "a": "It is intrinsically resistant to pyrazinamide, so a standard four-drug regimen is effectively three drugs and the short-course logic no longer holds."},
 {"q": "A strongly TB-like isolate is MPT64-negative. What now?", "a": "Do not drop the TB diagnosis. Some MTBC strains have mpt64 mutations or deletions; confirm with a molecular MTBC target or sequencing."},
 {"q": "Why should a single positive NTM culture not trigger treatment?", "a": "NTM are environmental and can colonise or contaminate. Diagnosis needs compatible symptoms, imaging and repeated isolates."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| MTBC | M. tuberculosis only | A complex including M. bovis, M. africanum, BCG and others |
| MPT64 | A test for TB in the patient | An antigen test on a culture isolate, distinguishing MTBC from NTM |
| Rapid grower | A more aggressive organism | A mycobacterium with visible growth in under 7 days; a defining NTM category |
| NTM isolation | NTM disease | Isolation is not disease; criteria must be met |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Yin X et al. Commercial MPT64-based tests for rapid identification of Mycobacterium tuberculosis complex: a meta-analysis. *J Infect* 2013. [PMID 23796870](https://pubmed.ncbi.nlm.nih.gov/23796870/) · [DOI](https://doi.org/10.1016/j.jinf.2013.06.009)
- Daley CL et al. Treatment of nontuberculous mycobacterial pulmonary disease: an official ATS/ERS/ESCMID/IDSA clinical practice guideline. *Clin Infect Dis* 2020. [PMID 32628747](https://pubmed.ncbi.nlm.nih.gov/32628747/) · [DOI](https://doi.org/10.1093/cid/ciaa241)
- Kisa O. Current laboratory diagnostics for tuberculosis: from conventional approaches to next-generation molecular and immunological technologies. *Eur J Clin Microbiol Infect Dis* 2026. [PMID 42836916](https://pubmed.ncbi.nlm.nih.gov/42836916/) · [DOI](https://doi.org/10.1007/s10096-026-05688-x)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Severova L et al. Detection, Isolation, and Identification of Mycobacteria That Cause Nontuberculous Mycobacterial Disease and Tuberculosis. *Pathogens* 2025. [PMID 41471257](https://pubmed.ncbi.nlm.nih.gov/41471257/) · [DOI](https://doi.org/10.3390/pathogens14121302) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12735535/)
- Wang X et al. Diagnostic performance of MALDI-TOF MS for non-tuberculous mycobacteria: A systematic review and meta-analysis. *Eur J Clin Microbiol Infect Dis* 2026. [PMID 41171362](https://pubmed.ncbi.nlm.nih.gov/41171362/) · [DOI](https://doi.org/10.1007/s10096-025-05308-0)
- Thwe PM et al. Current Trends in Identification and Susceptibility Testing of Mycobacteria. *Clin Lab Med* 2025. [PMID 39892940](https://pubmed.ncbi.nlm.nih.gov/39892940/) · [DOI](https://doi.org/10.1016/j.cll.2024.10.002)
