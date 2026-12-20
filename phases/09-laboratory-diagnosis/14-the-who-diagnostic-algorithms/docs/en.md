# The WHO diagnostic algorithms

> A test answers a question. An algorithm decides which question to ask next.

**Phase:** 09 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 09-12
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Each previous lesson in this phase described one test. A patient does not arrive with a test; they arrive with a cough, or a fever, or a lymph node. The algorithm is the thing that turns a menu of tests into a sequence of decisions, and it is where good tests are most often wasted: a cartridge used on the wrong patient, a culture never sent, a resistance result that arrives after the regimen was fixed.

## The concept

### The one rule that changed everything

**A rapid molecular diagnostic test, not smear microscopy, is the initial test for everyone with presumed TB.** WHO states this for adults and children, pulmonary and extrapulmonary disease, with or without HIV. Everything else in the algorithm follows from it.

The reason is arithmetic. Smear misses about half of pulmonary TB and all resistance. A molecular test finds more cases and reports rifampicin in the same run.

### The core sequence

![Diagnostic sequence](../figures/algorithm.svg)

1. **Presumptive TB** → rapid molecular test (Xpert Ultra, Truenat, or another recommended test) on the best available specimen.
2. **TB detected** → act on the rifampicin result immediately, and send for further resistance testing: Xpert MTB/XDR, LPA, tNGS or culture-based DST.
3. **TB detected, rifampicin resistance detected** → start an appropriate regimen; confirm where pre-test probability is low; test fluoroquinolone status urgently.
4. **TB not detected, but clinical suspicion persists** → do not stop. Repeat on a better specimen, send culture, consider other specimen types, and consider treating on clinical grounds in a seriously ill patient.
5. **Culture and DST in parallel** for everyone where resources allow, and always in previously treated patients and treatment failures.

### Where the algorithm branches

| Group | Change to the sequence |
| --- | --- |
| Person living with HIV, seriously ill or low CD4 | Add urine LF-LAM; do not wait for sputum; treat early |
| Child | Accept non-sputum specimens (stool, gastric aspirate, nasopharyngeal aspirate); accept a trace result as positive; a negative test does not exclude TB |
| Extrapulmonary suspicion | Xpert Ultra is recommended on CSF, lymph node and some other specimens; send the largest volume possible; always send culture and histology where tissue is available |
| Previously treated, contact of a resistant case, or failing treatment | Resistance testing is not optional; start it at the same time as diagnosis |
| Screening (for example contacts, prisons, people with HIV) | Screening tools differ from diagnostic tools: symptoms, chest radiography, computer-aided detection and C-reactive protein triage first, then a confirmatory molecular test |

### Three recurring algorithm failures

1. **The test that is not sent.** A clinician stops after one negative Xpert on a poor specimen. The algorithm says repeat and culture.
2. **The result that arrives too late to matter.** Resistance testing started only after treatment failure. Reflex testing on the same specimen avoids this.
3. **A positive result treated as the end of the work-up.** TB detected is the beginning: resistance, HIV status, extent of disease and contacts all follow.

### Reading an algorithm as a bioinformatician or microbiologist

An algorithm encodes the pre-test probability of each step. The same Xpert result means different things at step 1 and step 4, because the population reaching step 4 is different. This is the same reasoning as predictive value, applied in sequence, and it explains why confirmatory testing is written into some branches and not others.

## See it in practice

```order
{"prompt": "Put the diagnostic steps in the order WHO's algorithm expects.", "items": ["Identify a person with presumed TB", "Collect the best available specimen", "Rapid molecular test as the initial test", "Act on the rifampicin result and send further resistance testing", "Send culture and DST, especially if the molecular test was negative but suspicion persists"], "explain": "The step most often skipped is the last one. A negative rapid test in a patient you are still worried about is not an end point."}
```

```case
{"title": "Still coughing after a negative test", "start": "s1", "steps": {
 "s1": {"text": "A 38-year-old woman has coughed for 6 weeks, lost weight, and has an abnormal chest radiograph. Xpert Ultra on one specimen: MTB not detected. What next?", "choices": [
  {"label": "Repeat on a good-quality specimen and send culture", "next": "s2"},
  {"label": "Reassure her that TB is excluded", "feedback": "A single negative rapid test does not exclude TB, particularly with compatible symptoms and radiology. The algorithm continues.", "correct": false},
  {"label": "Start TB treatment immediately", "feedback": "She is not seriously ill and further testing is feasible. Empirical treatment is for patients who cannot wait.", "correct": false}]},
 "s2": {"text": "The repeat Xpert is also negative. Culture is pending. She is not severely ill. What now?", "choices": [
  {"label": "Investigate alternative diagnoses while awaiting culture, and review her", "next": "s3"},
  {"label": "Declare her TB-free and discharge", "feedback": "Culture is pending and adds cases beyond molecular testing. Review is part of the algorithm.", "correct": false}]},
 "s3": {"text": "Culture grows M. tuberculosis at 3 weeks; DST shows a fully susceptible strain.", "end": "Culture found what two molecular tests missed. That is exactly why the algorithm keeps it."}}}
```

## Take it away

- A rapid molecular test is the initial diagnostic test for everyone with presumed TB.
- Resistance testing should be reflexive, not a later request after failure.
- A negative rapid test does not exclude TB: repeat, culture, consider other specimens, and reassess.
- The algorithm branches for HIV, children, extrapulmonary disease and previously treated patients.
- Screening and diagnosis are different tasks with different tools.

## Check yourself

```reveal
[
 {"q": "Why does WHO put a molecular test, not smear, first?", "a": "Smear misses about half of pulmonary TB and reports nothing about resistance. A molecular test finds more cases and gives the rifampicin result in the same run."},
 {"q": "Why does the same Xpert result mean something different at step 1 and step 4 of an algorithm?", "a": "Because the pre-test probability differs. The population reaching step 4 has already been filtered, so predictive values change."},
 {"q": "What is the most common algorithm failure you can personally prevent?", "a": "Stopping after one negative test on a poor specimen. Repeating on a good specimen and sending culture is usually within reach."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Algorithm | A bureaucratic flowchart | An encoding of pre-test probability and sequence of decisions |
| Initial test | The first test available | The test WHO recommends be done first, which is a rapid molecular test |
| Reflex testing | Testing on request | Testing triggered automatically by the previous result |
| Presumptive TB | Confirmed TB | A person with symptoms, signs or risk factors warranting testing |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Kay AW et al. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
