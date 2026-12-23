# Linezolid, pretomanid and delamanid

> Three drugs the newest regimens depend on, and almost no routine test for any of them.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The six-month BPaLM regimen rests on bedaquiline, pretomanid, linezolid and moxifloxacin. Two of those four are newer drugs for which routine susceptibility testing barely exists. If resistance to them spreads unnoticed, the regimen that transformed treatment of multidrug-resistant TB stops working, and nobody will see it coming in the data.

## The concept

### Linezolid: a clear target and a dose problem

Linezolid inhibits protein synthesis by binding the **50S ribosomal subunit**. Resistance arises in two genes:

- ***rrl***, the 23S ribosomal RNA gene, with G2061T and G2576T the recurring changes.
- ***rplC***, encoding ribosomal protein L3, where **C154R** is by far the commonest.

A systematic review and meta-analysis of 17 South African studies found pooled **baseline linezolid resistance of 0.53%** (95% CI 0.01 to 1.83; I² = 81.1%) in routine cohorts, but **33% in treatment-failure populations** ([Kaapu 2026](https://doi.org/10.3390/antibiotics15060543)). Baseline minimum inhibitory concentrations were typically 0.125 to 1.0 µg/mL; elevated values, up to 8.0 µg/mL, were associated with *rplC* and *rrl* mutations, particularly **rplC C154R**. The heterogeneity is high and the review is of one country, so the pooled figure is an order of magnitude rather than a precise rate.

The clinical problem with linezolid is not usually resistance, it is toxicity: myelosuppression and peripheral neuropathy force dose reduction or stopping. An individual patient data meta-analysis of 945 patients from 8 studies compared four dosing strategies ([Kwak 2025](https://doi.org/10.1183/13993003.00315-2025)):

| Group | Dosing | Treatment success |
| --- | --- | --- |
| 1 | 600 mg daily for 8 weeks | 59.1% |
| 2 | 600 mg daily for 16 weeks, then 300 mg daily for 8 weeks | 90.4% |
| 3 | 600 mg daily for 39 weeks | 91.3% |
| 4 | 1200 mg daily for 25 weeks | 96.0% |

Against group 2, group 1 did worse (adjusted subdistribution hazard ratio 0.24, 95% CI 0.08 to 0.71) and so did group 3 (0.36, 95% CI 0.16 to 0.81). Group 4 was not significantly different in success (0.57, 95% CI 0.23 to 1.43) but had **more grade 3 or higher adverse events** (2.29, 95% CI 1.37 to 3.83). The authors conclude that 600 mg daily for 16 weeks then 300 mg daily for 8 weeks may be optimal when effectiveness and safety are weighed together.

### Pretomanid and delamanid: prodrugs with a long activation chain

Both are **nitroimidazoles** and both are prodrugs. Activation requires the deazaflavin cofactor **F420** and the nitroreductase **Ddn**. That means resistance can arise anywhere along the chain that makes and uses F420:

| Gene | Role |
| --- | --- |
| *ddn* | the nitroreductase that activates the drug |
| *fgd1* | regenerates reduced F420 |
| *fbiA*, *fbiB*, *fbiC*, *fbiD* | biosynthesis of F420 |

A review of delamanid identified resistance mutations across all of these, and structural modelling showed how they destabilise the proteins or disturb cofactor binding ([Islam 2026](https://doi.org/10.1002/hsr2.72481)). The practical consequence mirrors *pncA* and Rv0678: a long list of genes with loss-of-function mutations anywhere, so prediction from sequence is poor and no short assay covers it.

**Cross-resistance between pretomanid and delamanid should be assumed**, since they share the activation pathway, although it is not complete.

Reassuringly, the South African review found **no confirmed phenotypic pretomanid resistance** across the included cohorts ([Kaapu 2026](https://doi.org/10.3390/antibiotics15060543)). That is a statement about one country up to the end of 2025, not a guarantee, and the absence partly reflects how rarely pretomanid susceptibility is tested at all.

### Why surveillance is the real issue

For all three drugs there is no widely deployed rapid test. Resistance is therefore detected late, usually at treatment failure, which is exactly when the review found 33% linezolid resistance. The structural answer is to test minimum inhibitory concentrations in failing patients and to sequence the whole set of candidate genes rather than a hotspot.

## See it in practice

A patient on BPaLM is culture-positive at month 4. Sequencing finds *rplC* C154R.

Linezolid should be assumed lost; the minimum inhibitory concentration is likely to be well above the usual 0.125 to 1.0 µg/mL range. The regimen now effectively has three active drugs at most, and bedaquiline and pretomanid resistance should also be looked for, since the same selection pressure acted on all of them. The case also prompts the question of whether linezolid was dose-reduced or interrupted for toxicity, because under-exposure is how this mutation is selected.

## Take it away

- Linezolid resistance comes from *rrl* and *rplC*, with rplC C154R the commonest and associated with minimum inhibitory concentrations up to 8.0 µg/mL.
- Pooled baseline linezolid resistance was 0.53% in routine South African cohorts but 33% in treatment-failure populations.
- Pooled data favour 600 mg daily for 16 weeks then 300 mg daily for 8 weeks; 1200 mg daily gained no significant benefit and more than doubled severe adverse events.
- Pretomanid and delamanid are prodrugs needing F420 and Ddn; resistance can arise in *ddn*, *fgd1* and *fbiA* to *fbiD*, so prediction from sequence is weak and cross-resistance should be assumed.
- No confirmed phenotypic pretomanid resistance was found in the South African cohorts reviewed, but pretomanid susceptibility is rarely tested, so absence of evidence is weak here.

## Check yourself

```quiz
[
 {"q": "Which linezolid dosing strategy did the pooled analysis favour?", "options": ["600 mg daily for 8 weeks", "600 mg daily for 16 weeks then 300 mg daily for 8 weeks", "600 mg daily for 39 weeks", "1200 mg daily for 25 weeks"], "answer": 1, "explain": "Success 90.4%. The 1200 mg arm reached 96.0% but more than doubled grade 3 or higher adverse events without a significant gain in success."},
 {"q": "Why is sequence-based prediction of pretomanid resistance weak?", "options": ["The drug has no genetic target", "Resistance can arise from loss of function in any of several genes of the F420 activation pathway", "The gene is too short", "Pretomanid is not a prodrug"], "answer": 1, "explain": "ddn, fgd1 and fbiA to fbiD all matter, and loss-of-function mutations can lie anywhere in them."},
 {"q": "Baseline linezolid resistance was 0.53% but 33% in treatment-failure populations. What does the contrast show?", "options": ["The baseline figure is wrong", "Resistance is largely acquired during treatment, so it is detected late", "Linezolid should not be used", "The two populations were tested differently"], "answer": 1, "explain": "Without a rapid test, resistance surfaces at failure. Testing minimum inhibitory concentrations in failing patients is the practical answer."},
 {"q": "A patient on BPaLM has rplC C154R at month 4. What else should be checked?", "options": ["Nothing further", "Bedaquiline and pretomanid resistance, and whether linezolid was dose-reduced or interrupted", "Only adherence", "Only the chest radiograph"], "answer": 1, "explain": "The same selection pressure acted on every drug in the regimen, and under-exposure is how the mutation was selected."}
]
```

## Key terms

```flashcards
[
 {"front": "rplC C154R", "back": "The commonest linezolid-resistance mutation, in the gene for ribosomal protein L3. Associated with minimum inhibitory concentrations up to 8.0 µg/mL."},
 {"front": "F420", "back": "A deazaflavin cofactor needed to activate pretomanid and delamanid. Mutations anywhere in its biosynthesis or recycling can cause resistance."},
 {"front": "Ddn", "back": "The nitroreductase that activates pretomanid and delamanid using reduced F420. Loss of function causes resistance to both."},
 {"front": "BPaLM", "back": "The six-month all-oral regimen of bedaquiline, pretomanid, linezolid and moxifloxacin for multidrug- and rifampicin-resistant TB."},
 {"front": "Subdistribution hazard ratio", "back": "A measure used when competing events (such as death) can prevent the outcome of interest. Used in the linezolid dosing meta-analysis for time to treatment success."}
]
```

## Further reading

- Kaapu KG et al. Resistance to Linezolid and Pretomanid in the Era of Modern Drug-Resistant Tuberculosis Treatment in South Africa: A Systematic Review and Meta-Analysis. *Antibiotics (Basel)* 2026. [PMID 42353667](https://pubmed.ncbi.nlm.nih.gov/42353667/) · [DOI](https://doi.org/10.3390/antibiotics15060543)
- Islam MM et al. Molecular Mechanisms of Resistance and Treatment Efficacy of Delamanid Against Mycobacterium tuberculosis: A Systematic Review. *Health Sci Rep* 2026. [PMID 42094621](https://pubmed.ncbi.nlm.nih.gov/42094621/) · [DOI](https://doi.org/10.1002/hsr2.72481)
- Kwak N et al. Optimal dosing and duration of linezolid for the treatment of multidrug-resistant and rifampicin-resistant tuberculosis: an individual patient data meta-analysis. *Eur Respir J* 2025. [PMID 40675768](https://pubmed.ncbi.nlm.nih.gov/40675768/) · [DOI](https://doi.org/10.1183/13993003.00315-2025)
