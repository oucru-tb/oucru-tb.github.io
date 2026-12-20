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

Practical points:

- Rifampicin resistance detected with **very low** MTB may need confirmation in low-prevalence settings, because false resistance results occur.
- Some "disputed" or borderline *rpoB* mutations are detected by Xpert but missed by MGIT phenotypic DST; Xpert is usually right.
- Xpert does not test isoniazid. Xpert MTB/XDR (next lesson) tests isoniazid, fluoroquinolones, ethionamide and amikacin.

## Take it away

- Two result lines: MTB detection with load, and rifampicin resistance.
- Trace = MTB detected at very low level; rifampicin always indeterminate.
- Trace is treated as positive in children, people with HIV and extrapulmonary samples; interpret carefully in people with past TB.
- Rifampicin resistance means start an MDR/RR-TB regimen and send further tests.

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
