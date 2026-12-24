# Quality assurance and EQA

> A wrong result looks exactly like a right one. That is why EQA exists.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-10
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A district laboratory reports a smear positivity rate of 2%, while comparable districts report 8%. Nobody has complained. The microscopes work, the staff are present, the registers are complete. Somewhere in that laboratory, true positives are being read as negative, and nobody will find out from the results alone.

Quality assurance exists because **a laboratory cannot audit itself from its own results.** A wrong result looks exactly like a right one.

## The concept

Quality assurance has three parts, and programmes that confuse them tend to have all the paperwork and none of the protection.

| Part | Question | Example |
| --- | --- | --- |
| Quality control (QC) | Is today's run valid? | Positive and negative control slides stained with each batch; a control strain run with each DST batch |
| Quality assessment (EQA) | Does this laboratory agree with others? | Blinded rechecking of slides, proficiency panels, on-site supervision |
| Quality improvement | What are we going to change? | Retraining after an EQA failure; replacing a reagent lot; fixing the microscope light |

### EQA for smear microscopy

Three methods, usually combined:

1. **Blinded rechecking.** A sample of slides already read by the laboratory is re-read by a controller who does not know the original result. Slides are sampled using a statistically defined scheme (based on lot quality assurance sampling), not just "take the last twenty".
2. **Panel testing.** The laboratory reads a set of slides of known content, prepared centrally. This checks reading, but not smear preparation or staining.
3. **On-site supervision.** Someone watches the work: how slides are made, how long they are read, how the microscope is maintained.

Each method answers a different question, and panel testing alone is the weakest, because it skips everything that happens before reading. Studies of proficiency panel testing and blinded rechecking in national networks have shown both that they detect real errors and that errors concentrate in a minority of sites.

```media
{"items": [{"kind": "image", "src": "media/eqa-blinded-rechecking.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5661208/", "title": "Blinded rechecking of slides across three laboratory levels, an example from Tajikistan", "note": "Slides go from the peripheral laboratory to the intermediate one for blinded rechecking, and results are compiled nationally. The feedback arrows at the top are the part often forgotten: if results do not return to the original reader, errors are not corrected.", "credit": "Chang E et al., Cent Asian J Glob Health 2015;4:230, Figure 1. CC BY 4.0.", "w": 704, "h": 338}]}
```

### Errors have names

| Error | What happened | Usual cause |
| --- | --- | --- |
| High false negative | A positive read as negative | Reading too few fields, poor staining, bad light, fatigue, workload |
| Low false negative | Scanty misread as negative | The commonest and most forgivable error; still matters |
| High false positive | A negative read as positive | Carry-over on the oil, stain artefacts, scratched slides, wanting to find something |
| Quantification error | Right call, wrong grade | Usually benign, but repeated errors signal technique drift |

A high false positive rate is taken especially seriously. It means patients without TB may be treated.

### Beyond microscopy

- **Culture**: contamination rate (both directions), time to detection, and the proportion of positives correctly identified.
- **Molecular tests**: cartridge error and invalid rates per module, external positive controls, monitoring of module failure.
- **DST**: a reference strain (for example *M. tuberculosis* H37Rv) in each batch, participation in an international proficiency scheme.
- **Sequencing**: a defined coverage threshold per target, and negative controls run through the whole workflow to catch index hopping and contamination.

### Reproducibility: the link between quality control and accuracy

**Reproducibility** is whether a test gives the same result when repeated on the same sample. [Banoo 2006](https://doi.org/10.1038/nrmicro1570) recommend assessing it for one operator over repeated runs, between operators, and between reagent lots. For tests read by eye, such as LF-LAM or smear, agreement between two independent readers should also be measured.

High reproducibility does not mean the result is right. A laboratory can misread in the same way every time. External quality assessment is therefore needed even when internal controls always pass.

### Indicators that are worth watching

A short set, reviewed monthly, catches most problems: smear positivity rate, culture contamination rate, culture positivity rate, Xpert error/invalid rate, rifampicin resistance rate, and turnaround time. Each one is a number whose *change* matters more than its absolute value.

### The gap between the rules and practice

A survey of 34 Xpert sites and 9 culture laboratories in Ethiopia found quality assurance was often only partly done ([Abebaw et al. 2022](https://doi.org/10.1371/journal.pone.0269601)).

| Activity | Share of sites doing it |
| --- | --- |
| Internal quality control for smear microscopy | 50% |
| Lot-to-lot verification of stains | 67.6% |
| Lot-to-lot verification of Xpert cartridges | 8.8% |
| Method validation for Xpert | 20.6% |
| Negative controls in culture | 100% of culture laboratories |
| Lot-to-lot verification for MGIT | 88.9% |

Proficiency testing fared better: 79.4% for smear microscopy, 100% for Xpert and 88.9% for culture. The two commonest problems were delayed arrival of microscopy panels, at 40.7% of sites, and no external quality assessment feedback for Xpert, at 38.2%.

Notably, 79.4% of Xpert sites and 77.8% of culture laboratories were enrolled in a stepwise programme towards accreditation, but only 1 of 27 sites and 1 of 7 laboratories were accredited.

Three lessons follow:

1. **The weakest link is usually molecular testing**, not microscopy. Many places treat a cartridge assay as self-controlling and skip lot verification and method validation.
2. **Feedback is part of external quality assessment.** Sending panels away without getting results back is not quality assessment, only paperwork.
3. **Enrolment is not achievement.** The gap between enrolment and accreditation shows the hard part is sustaining the work, not starting it.

### Quality control for molecular testing

Since this is the step most often skipped, here it is concretely:

- Check each new cartridge lot with a known positive and a negative sample before patient use.
- Track error and invalid rates **by module**, since one failing module is hidden in the instrument's overall figures.
- Calibrate the instrument to the manufacturer's schedule and keep the records.
- Monitor cartridge storage temperature, since overheated cartridges give higher error rates.
- Keep sample preparation and the instrument in separate areas to reduce cross-contamination.

## See it in practice

```match
{"prompt": "Match each observation with the quality problem it most likely signals.", "pairs": [["Smear positivity falls from 8% to 2% in one quarter", "Reading or staining problem: high false negatives"], ["Culture contamination rate drops to 0.2%", "Over-decontamination; true positives being killed"], ["Rifampicin resistance rate doubles in a low-prevalence district", "Possible cross-contamination or cartridge/module problem: verify"], ["Xpert error rate rises on one module only", "A failing module, not a specimen problem"], ["Grades differ but positive/negative calls agree on rechecking", "Quantification error: technique drift, lower priority"]]}
```

```case
{"title": "The quiet laboratory", "start": "s1", "steps": {
 "s1": {"text": "A district laboratory has reported no positive smears for two months. Registers are complete and staff are present. What do you do first?", "choices": [
  {"label": "Arrange blinded rechecking of recent slides and an on-site visit", "next": "s2"},
  {"label": "Send a congratulatory note on the low TB burden", "feedback": "A sudden drop in positivity is a quality signal, not an epidemiological finding, until proven otherwise.", "correct": false},
  {"label": "Replace the staff", "feedback": "You do not yet know where the failure is: preparation, staining, reading or the microscope itself.", "correct": false}]},
 "s2": {"text": "Rechecking finds several high false negatives. The on-site visit shows the microscope lamp is dim and slides are read for about one minute each. What is the fix?", "choices": [
  {"label": "Repair the lamp, retrain on field counts and reading time, then recheck again", "next": "s3"},
  {"label": "Issue a written warning", "feedback": "The cause was equipment plus technique. A warning changes neither.", "correct": false}]},
 "s3": {"text": "Three months later, positivity is 7% and rechecking is clean.", "end": "EQA found what the results could never show, and the fix was concrete."}}}
```

## Take it away

- QC validates a run, EQA compares laboratories, and quality improvement changes something.
- Blinded rechecking, panel testing and on-site supervision each answer a different question; panels alone are the weakest.
- A high false positive rate is the most serious error, because patients without TB are treated.
- Watch a short set of indicators monthly, and look at the direction of change.
- A sudden change in positivity, contamination or resistance rate is a quality signal until proven otherwise.
- The most often skipped part of quality assurance is molecular testing, because a cartridge assay is easily taken to control itself.

## Check yourself

```reveal
[
 {"q": "Why is panel testing alone an incomplete form of EQA?", "a": "It tests only reading. Everything before reading, which is specimen quality, smear preparation and staining, is not assessed."},
 {"q": "Why does a sudden rise in rifampicin resistance in a low-prevalence district need verification?", "a": "Because at low pre-test probability even a specific test yields false positives, and because cross-contamination or a module fault can produce clusters of spurious results."},
 {"q": "A laboratory's slides are rechecked and the grades often differ by one level, with no missed positives. How serious is that?", "a": "Low priority: quantification error. It is worth correcting as technique drift, but no patient is misdiagnosed."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| QC | The same as EQA | Internal checks that validate a specific run or batch |
| EQA | An inspection | An external comparison that detects errors invisible from a laboratory's own results |
| Blinded rechecking | Re-reading any slides | Re-reading a statistically sampled set without knowing the original result |
| High false positive | A minor error | The most serious error category: people without TB get treated |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Dave PV et al. Proficiency panel testing: a reliable tool in external quality assessment of sputum smear microscopy services in Gujarat, India. *Indian J Tuberc* 2011. [PMID 21941950](https://pubmed.ncbi.nlm.nih.gov/21941950/)
- Chang E et al. External quality assessment of sputum smear microscopy in tuberculosis laboratories in Sughd, Tajikistan. *Cent Asian J Glob Health* 2015. [PMID 29138725](https://pubmed.ncbi.nlm.nih.gov/29138725/) · [DOI](https://doi.org/10.5195/cajgh.2015.230)
- Banoo S et al. Evaluation of diagnostic tests for infectious diseases: general principles. *Nat Rev Microbiol* 2006. [PMID 17366684](https://pubmed.ncbi.nlm.nih.gov/17366684/) · [DOI](https://doi.org/10.1038/nrmicro1570)

- Abebaw Y, et al. Quality assurance practices in tuberculosis diagnostic health facilities in Ethiopia. *PLoS One* 2022. P35679308 · [DOI](https://doi.org/10.1371/journal.pone.0269601)
### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Mesganaw B et al. Quality of tuberculosis diagnostic laboratories in Ethiopia assessed through External Quality Assessment components: a systematic review. *BMC Infect Dis* 2026. [PMID 41965557](https://pubmed.ncbi.nlm.nih.gov/41965557/) · [DOI](https://doi.org/10.1186/s12879-026-13309-3) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13195991/)
- MacLean EL et al. Progress in tuberculosis diagnosis and laboratory services in the Western Pacific Region: a situational analysis of seven high tuberculosis burden countries. *Trop Med Health* 2026. [PMID 42152159](https://pubmed.ncbi.nlm.nih.gov/42152159/) · [DOI](https://doi.org/10.1186/s41182-025-00898-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13182110/)
