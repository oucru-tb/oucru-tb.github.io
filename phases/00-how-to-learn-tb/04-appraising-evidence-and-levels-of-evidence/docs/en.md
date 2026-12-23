# Appraising evidence and levels of evidence

> Not whether a paper is good, but what question it answered and for whom.

**Phase:** 00 How to read about TB
**Type:** Learn
**Prerequisites:** 00-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

```media
{"items": [{"kind": "video", "embed": "https://www.youtube.com/embed/AJ4Kx9-lYdM?rel=0", "href": "https://youtu.be/AJ4Kx9-lYdM", "title": "Video: Appraising biomedical evidence", "note": "A narrated animation (in Vietnamese): what question a study answered, in whom, and how to read a confidence interval before you read a conclusion.", "credit": "OUCRU"}]}
```

## The problem

Two papers reach opposite conclusions about the same test. One says sensitivity is 89%, the other says 61%. Neither is fraudulent. Both may be correct, for the populations they studied.

Appraisal is not about deciding whether a paper is good or bad. It is about working out **what question the study actually answered, and for whom.**

## The concept

### The hierarchy, and why it is only a starting point

The familiar pyramid — systematic reviews above randomised trials above cohort studies above case series above expert opinion — is a rough guide to how well a design controls bias. It is not a ranking of truth. A badly conducted randomised trial is worse evidence than a careful cohort study, and a systematic review of weak studies is a tidy summary of weak studies.

Ask about the design first, then ask whether it was done well, then ask whether it applies to your patients.

### Four questions for any TB study

1. **Who was in it?** A diagnostic study in adults with cough attending a referral hospital tells you little about screening asymptomatic contacts in the community. TB studies are especially sensitive to spectrum: prevalence and disease severity in the study population drive the numbers.
2. **What was the comparator?** Against culture, against a composite reference standard, against clinical diagnosis, or against another test? The reference standard sets the ceiling.
3. **What exactly was measured?** "Treatment success" is a programme definition that includes "completed" without bacteriological proof. "Cure" is narrower. "Relapse-free survival at 18 months" is narrower still.
4. **How large is the uncertainty?** A sensitivity of 90% with a confidence interval of 74 to 97% in 30 patients is not the same claim as 90% (89 to 91%) in 3,000.

### GRADE in one paragraph

GRADE rates certainty in the evidence for an outcome, not the quality of one paper. It starts high for randomised trials and low for observational studies, then downgrades for risk of bias, inconsistency between studies, indirectness (wrong population, wrong comparator), imprecision, and publication bias. It can upgrade observational evidence for a large effect. This is the machinery behind the "high, moderate, low, very low" labels in WHO guidelines.

### Reporting guidelines, and how to use them as a reader

Each study type has a checklist its authors should have followed. You can use the same checklist as a reader:

| Study type | Checklist | One thing to look for |
| --- | --- | --- |
| Randomised trial | CONSORT | Was the primary outcome the one they registered? |
| Diagnostic accuracy | STARD | Did everyone get the reference standard, and was it read blind to the index test? |
| Observational study | STROBE | Which confounders were measured, and which were not? |
| Systematic review | PRISMA | What was excluded, and why? |

Checking the trial registration against the published primary outcome catches a surprising amount.

```media
{"items": [{"kind": "image", "src": "media/stard-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4623764/", "title": "STARD diagram: the flow of participants through a diagnostic accuracy study", "note": "Look for two places: participants who did not receive the index test or the reference standard, and inconclusive results. This is where bias often hides.", "credit": "Bossuyt PM et al., BMJ 2015;351:h5527, Figure 1. CC BY 4.0.", "w": 787, "h": 652}]}
```

### Non-inferiority, briefly

Most TB regimen trials are non-inferiority trials: they ask whether a new regimen is not worse than the standard by more than a specified margin. Two things follow. "Non-inferior" does not mean "as good as", and the margin is a judgement that was made before the trial. A 6.6 percentage point margin is defensible for a shorter, safer regimen; the same margin would not be defensible for a more toxic one.

### The common traps in TB specifically

- **Treatment success is not cure.** Many programme reports count completion.
- **Smear and Xpert are not the same reference standard** as culture, and using a molecular test as the reference inflates agreement.
- **Resistance prevalence changes predictive value.** A test with fixed sensitivity and specificity performs differently in a setting with 2% MDR than in one with 25%.
- **Incorporation bias**: when the index test is part of the reference standard, accuracy is overstated.

## See it in practice

A paper reports that a new triage test has 95% sensitivity and 70% specificity for TB. It was conducted among inpatients at a tertiary hospital where 38% of those tested had TB.

In a community screening programme where 1% have TB, the same test with the same sensitivity and specificity would produce roughly 30 false positives for every true positive. Nothing about the test changed; the population did. That is the single most common misreading of a diagnostic paper.

## Take it away

- Design is a starting point, not a verdict; conduct and applicability matter as much.
- Ask who was studied, what the comparator was, what was measured, and how wide the uncertainty is.
- GRADE rates certainty for an outcome across studies, not the quality of one paper.
- Use CONSORT, STARD, STROBE and PRISMA as a reader's checklist.
- "Non-inferior" is not "equivalent", and the margin was chosen in advance.
- Predictive value depends on prevalence; sensitivity and specificity alone never tell you what a result means for your patient.

## Key terms

**Spectrum bias**, **reference standard**, **GRADE**, **non-inferiority margin**, **incorporation bias**, **predictive value**.


## Check yourself

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Bossuyt PM et al. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. *BMJ* 2015. [PMID 26511519](https://pubmed.ncbi.nlm.nih.gov/26511519/) · [DOI](https://doi.org/10.1136/bmj.h5527)
- Dorman SE et al. Four-month rifapentine regimens with or without moxifloxacin for tuberculosis (Study 31/A5349). *N Engl J Med* 2021. [PMID 33951360](https://pubmed.ncbi.nlm.nih.gov/33951360/) · [DOI](https://doi.org/10.1056/NEJMoa2033400)
