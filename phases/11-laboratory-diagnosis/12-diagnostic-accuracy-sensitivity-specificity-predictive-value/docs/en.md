# Diagnostic accuracy: sensitivity, specificity, predictive values

> A test does not have one accuracy: its meaning changes with who you test.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-06
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A district starts screening everyone in a factory with a test that is "98% specific". Within a month, dozens of healthy workers are told they have TB. Nothing was wrong with the test. The team forgot that predictive values depend on prevalence.

## The concept

Compare the test with a reference standard (usually culture) in a 2×2 table:

| | Reference positive | Reference negative |
| --- | --- | --- |
| Test positive | True positive (TP) | False positive (FP) |
| Test negative | False negative (FN) | True negative (TN) |

- **Sensitivity** = TP / (TP + FN)
- **Specificity** = TN / (TN + FP)

- **PPV** = TP / (TP + FP)
- **NPV** = TN / (TN + FN)

- **Sensitivity** and **specificity** describe the test (in a given population and sample type).
- **Positive and negative predictive values** (PPV, NPV) describe what a result means for the person in front of you, and they move with **prevalence**.

Try it: set sensitivity 90% and specificity 98%, then move prevalence from 20% (people with symptoms at a referral clinic) to 0.5% (general population screening). Watch PPV and the number of false positives.

```calc
accuracy
```

### Count people, not percentages

The least confusing way is to picture 1,000 people being tested. The table uses the Xpert Ultra sensitivity of 90.7% and specificity of 94.8% (Horne et al., 2025):

| Per 1,000 people | 2.5% have TB | 10% have TB | 30% have TB |
| --- | --- | --- | --- |
| People with TB | 25 | 100 | 300 |
| True positives | 23 | 91 | 272 |
| False negatives (missed) | 2 | 9 | 28 |
| False positives | 51 | 47 | 36 |
| Positive predictive value | 31% | 66% | 88% |
| Negative predictive value | 99.7% | 98.9% | 96.0% |

The test is the same but the question changes. In community screening, ask who among the positives truly has TB. In a referral clinic, ask who among the negatives has been missed.

### Likelihood ratios: from first suspicion to probability after the test

A likelihood ratio tells you how much a result should change your suspicion:

- **Positive likelihood ratio** = sensitivity / (1 − specificity). For Xpert Ultra: 0.907 / 0.052 ≈ 17.
- **Negative likelihood ratio** = (1 − sensitivity) / specificity. For Xpert Ultra: 0.093 / 0.948 ≈ 0.1.

For example, a doctor estimates a 50% chance of TB before the test, which is an odds of 1. A negative Ultra brings the odds to 1 × 0.1 = 0.1, a probability of about 9%. Of about 11 such people, 1 still has TB. So a negative result is not enough to stop looking when the first suspicion is high.

### Combining two tests

- **In series:** only people positive on the first test get the second. Specificity rises and sensitivity falls.
- **In parallel:** both tests are done and one positive is enough. Sensitivity rises and specificity falls.

Simple multiplication is right only when the two tests fail independently. Often they do not. Scars from old TB can make both X-ray and Xpert falsely positive. Kendall et al. (2025) illustrate this with a chest X-ray of 80% specificity followed by Xpert of 99% specificity. If the tests are independent, there are 2 false positives per 1,000 people. If their errors are correlated, there can be 5 per 1,000.

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/cxr-miliary.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Miliary tuberculosis", "note": "Fine nodules scattered evenly through both lungs, from haematogenous spread.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons", "w": 820, "h": 741}, {"kind": "image", "src": "media/cxr-tree-in-bud.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_and_CT_of_tree-in-bud_sign_post-primary_pulmonary_tuberculosis.jpg", "title": "Tree-in-bud on chest X-ray and CT", "note": "Endobronchial spread seen as small branching nodules. CT shows it far better than plain film.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons", "w": 309, "h": 267}]}
```

- Xpert MTB/RIF Ultra has high sensitivity in smear-positive TB but lower in smear-negative, paediatric and HIV-associated TB. A negative result does not rule TB out when clinical suspicion is high.
- Low-prevalence screening (for example, community X-ray) produces many false positives, so positives are confirmed with a second, highly specific test.
- In very low-prevalence settings, a rifampicin-resistance result has a lower PPV, so WHO suggests confirmatory testing in some situations.
- Diagnostic accuracy studies are reported using the **STARD** checklist.

### Why one test has several sensitivities

**Disease spectrum.** People who seek care because of symptoms usually carry more bacilli than people found by screening, so a test is more often positive in them. In a hypothetical example from Kendall et al. (2025), one test detects 33% of culture-positive TB in the community, 55% among people with cough and 68% among people seeking care. Sensitivity measured in a hospital cannot be carried over to a screening programme.

**Reference standard.** When the comparison is Xpert instead of culture, sensitivity in the same example rises from 68% to 80%. The test did not improve. The reference standard missed the hardest cases.

### Five questions for reading an accuracy study

The **QUADAS-2** tool judges risk of bias in four domains: patient selection, index test, reference standard, and flow and timing. That leads to five questions:

1. Are the participants like the people you plan to test? Studies that compare severely ill patients with healthy people usually overstate accuracy.
2. What is the reference standard, and does it miss TB with few bacilli?
3. Did the reader of the test know the reference result?
4. Did everyone get the same reference standard, and how were indeterminate results handled?
5. How wide is the confidence interval? A sensitivity of 90% from 20 patients is much less certain than 90% from 2,000.

### Sample size and confidence intervals

Sensitivity is calculated only in people with the disease, so their number decides how certain it is. The 95% confidence interval is approximately:

**p ± 1.96 × √(p × (1 − p) / n)**

Here p is the sensitivity and n is the number of people with disease by the reference standard. For example, a test detects 90 of 97 people with disease. Sensitivity is 92.8%, with a confidence interval of 87.7% to 97.9% (Banoo et al., 2006).

| People with disease | Margin when sensitivity is about 80% | Margin when sensitivity is about 90% |
| --- | --- | --- |
| 50 | ± 11.1 percentage points | ± 8.3 percentage points |
| 100 | ± 7.8 | ± 5.9 |
| 200 | ± 5.5 | ± 4.2 |
| 500 | ± 3.5 | ± 2.6 |
| 1,000 | ± 2.5 | ± 1.9 |

Prevalence decides how many people must be enrolled. Estimating a sensitivity of 80% to within ± 6 percentage points takes about 170 people with disease. If 10% of attenders have the disease, about 1,700 must be enrolled.

### When there is no perfect reference standard

Culture misses TB in children and in people with few bacilli. A composite reference standard can then be used, combining several tests or adding the clinician's decision to treat. The rule for combining them must be set in advance:

- Positive when **any** test is positive: few cases are missed, but people without disease are more easily counted as cases.
- Positive when **all** tests are positive: more certain, but more cases are missed.

If a composite standard cannot be built, report only the agreement between two tests, and do not call it sensitivity or specificity.

### Example: choosing between two tests

The 2026 Cochrane review compared the near point-of-care test MiniDock head to head with Xpert Ultra. Sensitivity was 85.6% versus 93.1%, and specificity 97.6% versus 97.3%. For 1,000 people with symptoms, 100 of whom have TB:

| | MiniDock | Xpert Ultra |
| --- | --- | --- |
| People with TB who are missed | About 14 | About 7 |
| False positives | About 22 | About 24 |

*Calculated from the head-to-head values above.*

On this table Ultra is better. But the table holds only if all 1,000 people are tested. If Ultra is far away and only 80 of the 100 people with TB reach it, Ultra finds about 74. MiniDock on site, testing all 100, finds about 86. The figure of 80 is an assumption for illustration. What matters is the number of people diagnosed, not sensitivity alone. MiniDock also gives no information on rifampicin resistance, so a referral route for further testing is needed.

## Take it away

- Sensitivity and specificity describe the test in a given population. Predictive values describe what a result means where you work.
- As prevalence falls, PPV falls and false positives rise.
- Sensitivity changes with disease spectrum and reference standard, so check who was studied.
- Confirm positive screening results with a specific test.
- A negative test with high clinical suspicion still needs further evaluation.
- The certainty of a sensitivity estimate depends on the number of people with disease in the study, not on total enrolment.

## Check yourself

```quiz
[
 {"q": "A test with 90% sensitivity and 98% specificity is used where prevalence is 1%. Roughly what is the PPV?", "options": ["About 98%", "About 90%", "About 30%", "About 1%"], "answer": 2, "explain": "Per 10,000 people: 90 true positives and about 198 false positives, so PPV ≈ 90/288 ≈ 31%."},
 {"q": "Which value is least affected by prevalence?", "options": ["Positive predictive value", "Negative predictive value", "Specificity", "Number of false positives"], "answer": 2, "explain": "Specificity is a property of the test among people without disease."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Sensitivity | The chance a positive result is right | Proportion of people with disease who test positive |
| Specificity | The chance a negative result is right | Proportion of people without disease who test negative |
| PPV | Same as specificity | Proportion of positive results that are true; depends on prevalence |
| Reference standard | Perfect truth | Best available comparison test, often culture, which itself misses some TB |

## Further reading

- Bossuyt PM et al. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. *BMJ* 2015. [PMID 26511519](https://pubmed.ncbi.nlm.nih.gov/26511519/) · [DOI](https://doi.org/10.1136/bmj.h5527)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Kendall EA et al. Whom tuberculosis tests detect and why it matters: implications for diagnostic algorithms. *Lancet Microbe* 2025. [PMID 41115442](https://pubmed.ncbi.nlm.nih.gov/41115442/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101237) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/)
- Horne DJ et al. Xpert MTB/RIF Ultra assay for pulmonary tuberculosis and rifampicin resistance in adults and adolescents. *Cochrane Database Syst Rev* 2025. [PMID 40728034](https://pubmed.ncbi.nlm.nih.gov/40728034/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12305759/)
- Whiting PF et al. QUADAS-2: a revised tool for the quality assessment of diagnostic accuracy studies. *Ann Intern Med* 2011. [DOI](https://doi.org/10.7326/0003-4819-155-8-201110180-00009) (abstract only read so far)
- Banoo S et al. Evaluation of diagnostic tests for infectious diseases: general principles. *Nat Rev Microbiol* 2006. [DOI](https://doi.org/10.1038/nrmicro1570)
- Horne DJ et al. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.CD016396)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Kendall EA. Novel near-point-of-care TB molecular tests: navigating the repercussions of sensitivity tradeoffs. *Int J Tuberc Lung Dis* 2026. [PMID 42538628](https://pubmed.ncbi.nlm.nih.gov/42538628/) · [DOI](https://doi.org/10.5588/ijtld.25.0793)
