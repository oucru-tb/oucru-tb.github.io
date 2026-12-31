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

```media
{"items": [{"kind": "image", "src": "media/delamanid-f420-activation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13139648/", "title": "The F420 cycle that activates delamanid", "note": "On the left the enzyme Fgd1 loads electrons on to F420. On the right Ddn uses them to activate the drug. FbiA, FbiB and FbiC make F420. If any link breaks, the drug is not activated. Pretomanid uses the same pathway.", "credit": "Islam MM et al., Health Sci Rep 2026;9:e72481, Figure 2. CC BY 4.0. Panel B only, cropped.", "w": 362, "h": 348}]}
```

### Why surveillance is the real issue

For all three drugs there is no widely deployed rapid test. Resistance is therefore detected late, usually at treatment failure, which is exactly when the review found 33% linezolid resistance. The structural answer is to test minimum inhibitory concentrations in failing patients and to sequence the whole set of candidate genes rather than a hotspot.

### Why linezolid is toxic to people

Human mitochondria descend from bacteria, and their ribosomes still carry a linezolid-binding region close to the bacterial one ([Song 2015](https://doi.org/10.1016/j.ebiom.2015.09.051)). Linezolid therefore also blocks protein synthesis inside mitochondria. Bone marrow and nerves are affected most visibly.

In a randomised trial in extensively drug-resistant TB, trough concentrations were measured in 38 participants:

- Those on 600 mg had a higher risk of adverse events than those on 300 mg (hazard ratio 3.10; 95% CI 1.23 to 7.86).
- **All** participants with a mean trough above 2 µg/ml developed an adverse event linked to mitochondrial toxicity ([Song 2015](https://doi.org/10.1016/j.ebiom.2015.09.051)).

The sample was small, so 2 µg/ml is a reference point for drug monitoring, not a validated safety threshold.

### Pretomanid and delamanid attack in two places

Once activated by Ddn, the drug forms an adduct with NAD. Structures published in 2026 show both drugs, in this adduct form, bound to **DprE2**, the enzyme that makes the arabinose unit for the cell wall ([Gao 2026](https://doi.org/10.1038/s41589-026-02317-8)). The bacterium has a backup enzyme, Rv2073c; when both are inhibited, arabinan synthesis collapses ([Djaout 2026](https://doi.org/10.1038/s44259-026-00201-y)).

The second effect is on respiration. Pretomanid releases nitric oxide and inhibits both terminal oxidase branches of the respiratory chain ([Rahman 2026](https://doi.org/10.1038/s44321-026-00378-9)). This helps explain why the drug also kills non-dividing bacteria. All of these are laboratory data.

### Pretomanid resistance can already exist, and does not always include delamanid

Researchers tested 75 *ddn* mutations, including every variant found in about 15,000 genomes. Some abolished drug activation while keeping part of the enzyme's natural function. **N0008, a Beijing-family isolate from Vietnam**, carries S78Y and had a pretomanid minimum inhibitory concentration 64 times that of the reference strain, although it had never been exposed to the drug. Delamanid remained active against it ([Lee 2020](https://doi.org/10.1371/journal.ppat.1008287)).

So when pretomanid fails, delamanid may still work, but this needs a susceptibility result, not an assumption.

### Differences between lineages

Across 356 strains, lineage 1 was less susceptible to pretomanid than lineages 2, 3, 4 and 7: the 99th percentile of the minimum inhibitory concentration was 2 mg/L against 0.5 mg/L ([Bateson 2022](https://doi.org/10.1093/jac/dkac070)). Lineage 1 circulates in Vietnam. What this difference means for treatment outcome has not been established.

### Clofazimine and the nitroimidazoles may be linked

In the test tube, exposure to clofazimine can select mutations in *fbiA*, *fbiC* or *fbiD* that cause resistance to delamanid and pretomanid. The authors still advise **against** excluding clofazimine from regimens on this basis, because there is no evidence yet in people ([Rupasinghe 2025](https://doi.org/10.1128/aac.01113-25)).

Caution applies in the other direction too: most variants of uncertain significance in these genes do not cause resistance. A study from Central and West Africa measured minimum inhibitory concentrations for isolates carrying 60 delamanid- and pretomanid-related variants and rarely found a value above the critical concentration ([Massou 2026](https://doi.org/10.1128/spectrum.02005-26)).

## See it in practice

A patient on BPaLM is culture-positive at month 4. Sequencing finds *rplC* C154R.

Linezolid should be assumed lost; the minimum inhibitory concentration is likely to be well above the usual 0.125 to 1.0 µg/mL range. The regimen now effectively has three active drugs at most, and bedaquiline and pretomanid resistance should also be looked for, since the same selection pressure acted on all of them. The case also prompts the question of whether linezolid was dose-reduced or interrupted for toxicity, because under-exposure is how this mutation is selected.

## Take it away

- Linezolid resistance comes from *rrl* and *rplC*, with rplC C154R the commonest and associated with minimum inhibitory concentrations up to 8.0 µg/mL.
- Pooled baseline linezolid resistance was 0.53% in routine South African cohorts but 33% in treatment-failure populations.
- Pooled data favour 600 mg daily for 16 weeks then 300 mg daily for 8 weeks; 1200 mg daily gained no significant benefit and more than doubled severe adverse events.
- Pretomanid and delamanid are prodrugs needing F420 and Ddn; resistance can arise in *ddn*, *fgd1* and *fbiA* to *fbiD*, so prediction from sequence is weak and cross-resistance should be assumed.
- No confirmed phenotypic pretomanid resistance was found in the South African cohorts reviewed, but pretomanid susceptibility is rarely tested, so absence of evidence is weak here.
- Linezolid toxicity comes from inhibiting mitochondrial ribosomes; higher trough concentrations go with higher risk.
- Pretomanid and delamanid form adducts with NAD that inhibit DprE2; pretomanid also inhibits respiration. A Beijing-family isolate from Vietnam was pretomanid-resistant before exposure yet still delamanid-susceptible.

## Check yourself

```quiz
[
 {"q": "Which linezolid dosing strategy did the pooled analysis favour?", "options": ["600 mg daily for 8 weeks, then no more linezolid", "600 mg daily for 16 weeks, then 300 mg for 8 weeks", "600 mg daily for 39 weeks, with no dose reduction", "1200 mg daily for 25 weeks, with no dose reduction"], "answer": 1, "explain": "Success 90.4%. The 1200 mg arm reached 96.0% but more than doubled grade 3 or higher adverse events without a significant gain in success."},
 {"q": "Why is sequence-based prediction of pretomanid resistance weak?", "options": ["Pretomanid has no target, so there is no gene to read", "Losing any of several F420 pathway genes can cause resistance", "The resistance gene is so short that sequencers often miss it", "Pretomanid needs no activation, so mutations have no effect"], "answer": 1, "explain": "ddn, fgd1 and fbiA to fbiD all matter, and loss-of-function mutations can lie anywhere in them."},
 {"q": "Baseline linezolid resistance was 0.53% but 33% in treatment-failure populations. What does the contrast show?", "options": ["The baseline figure is wrong; the two should be equal", "Resistance is mostly acquired during treatment", "Linezolid should no longer be used for MDR-TB", "Most patients were infected with a resistant strain"], "answer": 1, "explain": "Without a rapid test, resistance surfaces at failure. Testing minimum inhibitory concentrations in failing patients is the practical answer."},
 {"q": "A patient on BPaLM has rplC C154R at month 4. What else should be checked?", "options": ["Nothing more, since C154R does not cause resistance", "Bedaquiline and pretomanid resistance, and linezolid dosing", "Only the patient's adherence to the prescribed treatment", "Only a new chest radiograph to compare with the baseline"], "answer": 1, "explain": "The same selection pressure acted on every drug in the regimen, and under-exposure is how the mutation was selected. Check whether linezolid was ever dose-reduced or interrupted."}
]
```

## Key terms

```flashcards
[
 {"front": "rplC C154R", "back": "The commonest linezolid-resistance mutation, in the gene for ribosomal protein L3. Associated with minimum inhibitory concentrations up to 8.0 µg/mL."},
 {"front": "F420", "back": "A deazaflavin cofactor needed to activate pretomanid and delamanid. Mutations anywhere in its biosynthesis or recycling can cause resistance."},
 {"front": "Ddn", "back": "The nitroreductase that activates pretomanid and delamanid using reduced F420. Loss of function causes resistance to both."},
 {"front": "BPaLM", "back": "The six-month all-oral regimen of bedaquiline, pretomanid, linezolid and moxifloxacin for multidrug- and rifampicin-resistant TB."},
 {"front": "Subdistribution hazard ratio", "back": "A measure used when competing events (such as death) can prevent the outcome of interest. Used in the linezolid dosing meta-analysis for time to treatment success."},
 {"front": "DprE2", "back": "An enzyme needed to make arabinose for the cell wall; target of the pretomanid and delamanid adducts with NAD."}
]
```

## Further reading

- Kaapu KG et al. Resistance to Linezolid and Pretomanid in the Era of Modern Drug-Resistant Tuberculosis Treatment in South Africa: A Systematic Review and Meta-Analysis. *Antibiotics (Basel)* 2026. [PMID 42353667](https://pubmed.ncbi.nlm.nih.gov/42353667/) · [DOI](https://doi.org/10.3390/antibiotics15060543)
- Islam MM et al. Molecular Mechanisms of Resistance and Treatment Efficacy of Delamanid Against Mycobacterium tuberculosis: A Systematic Review. *Health Sci Rep* 2026. [PMID 42094621](https://pubmed.ncbi.nlm.nih.gov/42094621/) · [DOI](https://doi.org/10.1002/hsr2.72481)
- Kwak N et al. Optimal dosing and duration of linezolid for the treatment of multidrug-resistant and rifampicin-resistant tuberculosis: an individual patient data meta-analysis. *Eur Respir J* 2025. [PMID 40675768](https://pubmed.ncbi.nlm.nih.gov/40675768/) · [DOI](https://doi.org/10.1183/13993003.00315-2025)
- Song T et al. Linezolid Trough Concentrations Correlate with Mitochondrial Toxicity-Related Adverse Events in the Treatment of Chronic Extensively Drug-Resistant Tuberculosis. *EBioMedicine* 2015. [PMID 26870788](https://pubmed.ncbi.nlm.nih.gov/26870788/) · [DOI](https://doi.org/10.1016/j.ebiom.2015.09.051)
- Gao S et al. Mechanism of the M. tuberculosis DprE1-DprE2 epimerase complex and inhibition by anti-tubercular drugs. *Nat Chem Biol* 2026. [PMID 42687039](https://pubmed.ncbi.nlm.nih.gov/42687039/) · [DOI](https://doi.org/10.1038/s41589-026-02317-8) (abstract only read so far)
- Djaout K et al. Exploiting DprE2 pathway redundancy to enhance potency and overcome resistance to pretomanid in Mycobacterium tuberculosis. *NPJ Antimicrob Resist* 2026. [PMID 42218329](https://pubmed.ncbi.nlm.nih.gov/42218329/) · [DOI](https://doi.org/10.1038/s44259-026-00201-y)
- Rahman NA et al. A bactericidal tuberculosis drug regimen driven by inhibition of the terminal oxidases by pretomanid. *EMBO Mol Med* 2026. [PMID 41652042](https://pubmed.ncbi.nlm.nih.gov/41652042/) · [DOI](https://doi.org/10.1038/s44321-026-00378-9)
- Lee BM et al. Predicting nitroimidazole antibiotic resistance mutations in Mycobacterium tuberculosis with protein engineering. *PLoS Pathog* 2020. [PMID 32032366](https://pubmed.ncbi.nlm.nih.gov/32032366/) · [DOI](https://doi.org/10.1371/journal.ppat.1008287)
- Bateson A et al. Ancient and recent differences in the intrinsic susceptibility of Mycobacterium tuberculosis complex to pretomanid. *J Antimicrob Chemother* 2022. [PMID 35260883](https://pubmed.ncbi.nlm.nih.gov/35260883/) · [DOI](https://doi.org/10.1093/jac/dkac070)
- Rupasinghe P et al. *In vitro* exposure to clofazimine can select for delamanid and pretomanid resistance in *Mycobacterium tuberculosis*. *Antimicrob Agents Chemother* 2025. [PMID 40980917](https://pubmed.ncbi.nlm.nih.gov/40980917/) · [DOI](https://doi.org/10.1128/aac.01113-25)
- Massou F et al. No phenotypic resistance observed for most group-3 and -4 variants in *Mycobacterium tuberculosis* genes related to bedaquiline, clofazimine, delamanid, and pretomanid in a Central and West African context. *Microbiol Spectr* 2026. [PMID 42517628](https://pubmed.ncbi.nlm.nih.gov/42517628/) · [DOI](https://doi.org/10.1128/spectrum.02005-26)
