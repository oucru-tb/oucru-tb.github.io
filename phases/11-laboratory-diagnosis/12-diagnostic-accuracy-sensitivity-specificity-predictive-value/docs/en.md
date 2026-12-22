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

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/cxr-miliary.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg", "title": "Miliary tuberculosis", "note": "Fine nodules scattered evenly through both lungs, from haematogenous spread.", "credit": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichó, CC BY 4.0, Wikimedia Commons", "w": 820, "h": 741}, {"kind": "image", "src": "media/cxr-tree-in-bud.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_and_CT_of_tree-in-bud_sign_post-primary_pulmonary_tuberculosis.jpg", "title": "Tree-in-bud on chest X-ray and CT", "note": "Endobronchial spread seen as small branching nodules. CT shows it far better than plain film.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons", "w": 309, "h": 267}]}
```

- Xpert MTB/RIF Ultra has high sensitivity in smear-positive TB but lower in smear-negative, paediatric and HIV-associated TB. A negative result does not rule TB out when clinical suspicion is high.
- Low-prevalence screening (for example, community X-ray) produces many false positives, so positives are confirmed with a second, highly specific test.
- In very low-prevalence settings, a rifampicin-resistance result has a lower PPV, so WHO suggests confirmatory testing in some situations.
- Diagnostic accuracy studies are reported using the **STARD** checklist (Phase 13 capstone).

## Take it away

- Sensitivity and specificity belong to the test; PPV and NPV belong to the setting.
- As prevalence falls, PPV falls and false positives rise.
- Confirm positive screening results with a specific test.
- A negative test with high clinical suspicion still needs further evaluation.

## Check yourself

```quiz
[
 {"q": "A test with 90% sensitivity and 98% specificity is used where prevalence is 1%. Roughly what is the PPV?", "options": ["About 98%", "About 90%", "About 30%", "About 1%"], "answer": 2, "explain": "Per 10,000 people: 90 true positives and about 198 false positives, so PPV ≈ 90/288 ≈ 31%."},
 {"q": "Which value is least affected by prevalence?", "options": ["PPV", "NPV", "Specificity", "Number of false positives"], "answer": 2, "explain": "Specificity is a property of the test among people without disease."}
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

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Kendall EA et al. Whom tuberculosis tests detect and why it matters: implications for diagnostic algorithms. *Lancet Microbe* 2025. [PMID 41115442](https://pubmed.ncbi.nlm.nih.gov/41115442/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101237) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/)
- Kendall EA. Novel near-point-of-care TB molecular tests: navigating the repercussions of sensitivity tradeoffs. *Int J Tuberc Lung Dis* 2026. [PMID 42538628](https://pubmed.ncbi.nlm.nih.gov/42538628/) · [DOI](https://doi.org/10.5588/ijtld.25.0793)
