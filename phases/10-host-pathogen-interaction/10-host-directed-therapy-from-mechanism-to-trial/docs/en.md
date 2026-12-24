# Host-directed therapy: from mechanism to trial

> Two drugs improved lung function without touching the bacteria. The wrong endpoint would have called that a failure.

**Phase:** 10 Host-pathogen interaction
**Type:** Case
**Prerequisites:** 10-06
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every mechanism in this phase is interesting. Very few have changed what a patient receives. Host-directed therapy is where the two phases meet the clinic, and it is also where the gap between a convincing mechanism and a convincing trial is widest.

## The concept

### Why anyone wants it

Wallis and Hafner set out the rationale: adjunctive host-directed therapies could shorten treatment, prevent resistance by shortening exposure, and above all **reduce the lung injury that survives cure**. People who are cured of TB are left with measurable lung damage and raised all-cause mortality, which lesson 13-15 covers.

So the target is not always killing bacteria faster. Often it is protecting the lung.

### Four candidate mechanisms

| Mechanism | Example | Evidence level |
| --- | --- | --- |
| Enhancing macrophage killing | Metformin, via AMPK, mitochondrial reactive oxygen species and phagosome-lysosome fusion | Preclinical, observational human data, and one trial with no microbiological benefit |
| Restoring the inflammatory balance | Anti-inflammatory or pro-inflammatory agents chosen by LTA4H genotype | Mechanism plus genotype-associated outcomes; a 2026 randomised trial did not support withholding dexamethasone by genotype |
| Limiting tissue destruction | Phosphodiesterase inhibitors, matrix metalloproteinase inhibitors | Phase 2 |
| Modulating metabolism | mTOR inhibition with everolimus | Phase 2 |

**Metformin.** Singhal and colleagues showed metformin reduces intracellular Mtb growth in an AMPK-dependent manner, controls drug-resistant strains, increases mitochondrial reactive oxygen species and facilitates phagosome-lysosome fusion. In mice it reduced pathology and enhanced the efficacy of conventional drugs; in two human cohorts, metformin use was associated with better control and less severe disease. Note what that last clause is: an association in observational data from people taking metformin for diabetes.

### Antituberculosis drugs also need the host cell

[Kim 2012](https://doi.org/10.1016/j.chom.2012.03.008) showed that the line between a drug that kills bacteria and a host-directed drug is not sharp. In mouse macrophages infected with *M. tuberculosis*, isoniazid and pyrazinamide increased autophagy and promoted phagosome maturation. There are three steps:

1. The bacteria convert the prodrug to its active form and generate hydroxyl radicals.
2. The host cell produces more reactive oxygen species, in the cytoplasm and in mitochondria.
3. Reactive oxygen species switch on autophagy.

None of this happened when macrophages were infected with isoniazid-resistant *katG* mutants or pyrazinamide-resistant *pncA* mutants. The signal therefore starts with the action of the drug on the bacterium. Two bacteriostatic drugs, chloramphenicol and tetracycline, did not induce autophagy either.

In fruit flies that lacked the autophagy gene *atg7* and were infected with *M. marinum*, antibiotic treatment did not rescue survival. This suggests that autophagy is needed for the drugs to work in a living animal. These data come from mouse cells and flies and have not been shown in patients.

### Metformin: from mechanism to trial

A trial in Indian tuberculosis patients without diabetes showed no effect of metformin on microbiological endpoints. Patients given metformin did have fewer cavities and less inflammation at week 8 ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)). Once again, the choice of endpoint decides the conclusion.

### The trial that tested four at once

Wallis and colleagues ran an open-label, phase 2 randomised trial at three sites in South Africa, in 200 adults with rifampicin-susceptible pulmonary TB, HIV-negative, with moderately or far advanced disease. Four host-directed treatments were added to standard therapy: **CC-11050**, **everolimus**, **auranofin** and **ergocalciferol**, with a control arm.

The results, which repay careful reading:

- **Safety.** Eleven treatment-emergent serious adverse events, three attributable to a host-directed treatment, all in the auranofin or ergocalciferol arms: life-threatening thrombocytopenia, a fatal suspected intra-abdominal sepsis, and tuberculous spondylitis as a paradoxical reaction. **No treatment-attributable serious adverse events with CC-11050 or everolimus.**
- **Lung function.** Mean FEV1 in the control group rose from 61.7% predicted at baseline to 69.1% at day 180. CC-11050 and everolimus each added about **6.3% and 6.6% more FEV1 recovery** than control at day 180 (p = 0.048 and p = 0.044).
- **Microbiology.** **No effect on sputum culture status** for any of the four.

The interpretation is the point: two agents improved lung function recovery without affecting bacterial clearance. That is exactly what a lung-protective host-directed therapy should look like, and it is invisible to a trial whose only endpoint is culture conversion. A correction to this paper was published in 2021.

```media
{"items": [{"kind": "image", "src": "media/hdt-trial-culture-conversion.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8332197/", "title": "Stable culture conversion over time by treatment group", "note": "Compare each coloured line with the grey control line. The lines stay close together in both charts: the host-directed drugs did not clearly speed up clearance of bacteria.", "credit": "Wallis RS et al., Lancet Respir Med 2021;9:897-908, Figure 2. CC BY 4.0.", "w": 714, "h": 762}]}
```

```media
{"items": [{"kind": "image", "src": "media/hdt-trial-lung-function.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8332197/", "title": "Lung function over time in the same trial", "note": "The upper chart is FEV1, the lower FVC. Groups started at different levels, so comparisons were adjusted for baseline. At day 180, FEV1 differed significantly from control for everolimus (*) and CC-11050 (†). The vertical axes do not start at 0.", "credit": "Wallis RS et al., Lancet Respir Med 2021;9:897-908, Figure 3. CC BY 4.0.", "w": 780, "h": 1388}]}
```

### What this means for how you read the field

- **Endpoint choice decides the answer.** Culture conversion would have called this trial negative.
- **The p values are marginal and the trial is phase 2.** These are signals to take into phase 3, not conclusions.
- **Harm is real.** Two of the four agents caused serious adverse events; adding drugs to a six-month regimen is not free.
- **Observational human data on repurposed drugs are weak evidence.** The metformin association comes from people with diabetes, who differ in many ways from people without it; one randomised trial showed no microbiological benefit.

```reveal
[
 {"q": "Why would a trial measuring only culture conversion have missed the CC-11050 and everolimus result?", "a": "Because neither agent changed sputum culture status. Their effect was on FEV1 recovery, a lung-function endpoint, which is the outcome a lung-protective therapy is supposed to change."},
 {"q": "Why is the metformin evidence weaker than it first appears?", "a": "The human data are observational, from people taking metformin for diabetes. Diabetes itself alters TB risk and outcome, and people prescribed metformin differ systematically from those who are not."}
]
```

## See it in practice

- **Ask what endpoint a proposed adjunct should change,** before asking whether it worked.
- **Treat repurposing associations as hypotheses.** They are confounded by indication, which no statistical adjustment fully removes.
- **Test for genotype-dependent effects; do not assume them.** In theory an average effect near zero can hide large, opposite effects in different genotype groups. The LTA4H work in lesson 10-06 raised that possibility, but the randomised trial found no difference in effect between the CC and CT groups.
- **Remember post-TB lung disease.** It is the outcome most host-directed therapies are actually aiming at, and it is often not measured.

## Take it away

- Host-directed therapy aims at shortening treatment, preventing resistance and, most importantly, limiting lung injury that persists after cure.
- Metformin enhances macrophage killing via AMPK and improved outcomes in mice, but the supporting human data are observational.
- In a phase 2 randomised trial, CC-11050 and everolimus were safe and each added about 6% more FEV1 recovery at day 180, with no effect on sputum culture; auranofin and ergocalciferol caused serious adverse events.
- Endpoint choice determines whether a lung-protective therapy appears to work at all.
- Genotype may determine who benefits from anti-inflammatory adjuncts, which an average treatment effect can hide.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Host-directed therapy | A new TB drug | A treatment acting on the patient rather than the bacterium, usually added to standard therapy |
| Confounding by indication | Bias | People receive a drug because of a condition that itself changes the outcome, as with metformin and diabetes |
| Paradoxical reaction | Treatment failure | Clinical worsening caused by a recovering immune response, not by uncontrolled bacterial growth |

## Further reading

- Wallis RS, Hafner R. Advancing host-directed therapy for tuberculosis. *Nat Rev Immunol* 2015. [PMID 25765201](https://pubmed.ncbi.nlm.nih.gov/25765201/) · [DOI](https://doi.org/10.1038/nri3813)
- Wallis RS et al. Adjunctive host-directed therapies for pulmonary tuberculosis: a prospective, open-label, phase 2, randomised controlled trial. *Lancet Respir Med* 2021 (correction: *Lancet Respir Med* 2021;9:e55). [PMID 33740465](https://pubmed.ncbi.nlm.nih.gov/33740465/) · [DOI](https://doi.org/10.1016/S2213-2600(20)30448-3)
- Singhal A et al. Metformin as adjunct antituberculosis therapy. *Sci Transl Med* 2014. [PMID 25411472](https://pubmed.ncbi.nlm.nih.gov/25411472/) · [DOI](https://doi.org/10.1126/scitranslmed.3009885)
- Tobin DM et al. Host genotype-specific therapies can optimize the inflammatory response to mycobacterial infections. *Cell* 2012. [PMID 22304914](https://pubmed.ncbi.nlm.nih.gov/22304914/) · [DOI](https://doi.org/10.1016/j.cell.2011.12.023)
- Kim JJ et al. Host cell autophagy activated by antibiotics is required for their effective antimycobacterial drug action. *Cell Host Microbe* 2012. [PMID 22607799](https://pubmed.ncbi.nlm.nih.gov/22607799/) · [DOI](https://doi.org/10.1016/j.chom.2012.03.008)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Oehlers SH et al. Host-Directed Therapies for Tuberculosis. *Cold Spring Harb Perspect Med* 2026. [PMID 41802880](https://pubmed.ncbi.nlm.nih.gov/41802880/) · [DOI](https://doi.org/10.1101/cshperspect.a041823) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13629475/)
- van Laarhoven A et al. Host-directed therapy for mycobacterial disease: a clinical perspective. *Clin Microbiol Infect* 2026. [PMID 43067408](https://pubmed.ncbi.nlm.nih.gov/43067408/) · [DOI](https://doi.org/10.1016/j.cmi.2026.11.019)
- Shaku MT, Bishai WR. Advances in host-directed therapies for tuberculosis. *Expert Rev Anti Infect Ther* 2026. [PMID 42911652](https://pubmed.ncbi.nlm.nih.gov/42911652/) · [DOI](https://doi.org/10.1080/14787210.2026.2750203)
