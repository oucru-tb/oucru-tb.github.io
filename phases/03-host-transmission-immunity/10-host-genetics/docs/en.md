# Host genetics

> One child with a broken interferon receptor proves what a thousand association studies cannot.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

In a crowded household where everyone is exposed for years, about one in five people never converts their tuberculin skin test. Not "has not yet". Never. Something about those people is different, and it is partly written in their DNA.

## The concept

Host genetics in TB operates at two very different scales, and confusing them causes most of the misunderstanding.

### Rare variants with huge effects: Mendelian susceptibility

**MSMD (Mendelian susceptibility to mycobacterial disease)** is a group of rare inborn errors in which otherwise healthy children develop severe disease from weakly virulent mycobacteria, including BCG itself and environmental NTM. The genes affected sit in one pathway: **IL-12 and interferon-gamma signalling**, including *IFNGR1*, *IFNGR2*, *IL12B*, *IL12RB1*, *STAT1*, *IRF8*, *ISG15*, *NEMO* and *CYBB*.

These children are rare, but they are the strongest evidence we have that the IL-12 / IFN-gamma axis is **necessary** in humans, not just in mice. One child with a complete IFNGR1 deficiency teaches more about the mechanism than a thousand association studies.

**Practical consequence:** a child with disseminated BCG disease after vaccination, or recurrent NTM disease with no HIV, should be investigated for MSMD. And once the diagnosis is made, live vaccines are contraindicated, in that child and in siblings until tested.

```media
{"items": [{"kind": "image", "src": "media/msmd-pathway.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13193987/", "title": "The IL-12/23 and interferon-gamma loop between lymphocytes and myeloid cells", "note": "Myeloid cells release IL-12 and IL-23, lymphocytes answer with interferon-gamma, and interferon-gamma activates macrophages through STAT1. A defect at any link can cause Mendelian susceptibility to mycobacterial disease.", "credit": "Qian M et al., Front Immunol 2026;17:1781297, Figure 2. CC BY 4.0.", "w": 661, "h": 337}]}
```

### Common variants with small effects

Genome-wide association studies of TB have been disappointing compared with other diseases. Few loci replicate across populations. Reasons include the heterogeneity of the phenotype (what is a "case"? what is a "control" in a high-burden setting?), the role of the bacterial genotype, and sample sizes that remain small for a complex trait.

**A different phenotype has worked better.** Instead of studying who gets disease, one study asked who never converts their tuberculin skin test in a hyperendemic South African community. A genome-wide linkage analysis of 128 families and 350 siblings found **two loci**: *TST1* on chromosome 11p14, controlling whether a person responds at all, suggesting T-cell-independent resistance to infection; and *TST2* on 5p15, controlling the size of the response. Fine mapping pointed to *SLC6A3*.

This is a reminder that in TB, "resistance to infection" and "resistance to disease" may be different traits with different genetics.

```match
{"prompt": "Match each observation to its level of genetic effect.", "pairs": [["Disseminated BCG disease in a healthy-seeming child", "Rare variant, very large effect (MSMD)"], ["A GWAS hit with odds ratio 1.2 that does not replicate", "Common variant, small effect"], ["Persistent TST negativity despite years of exposure", "A separate phenotype with its own loci"], ["Complete IFNGR1 deficiency", "Proof that the IFN-gamma axis is necessary in humans"], ["Family clustering of NTM lung disease", "Suggested heritable susceptibility, mechanism unclear"]]}
```

### Why there is still no genetic risk score for TB

Polygenic risk scores are routine in cardiovascular and metabolic medicine. A 2025 review explains why none exists for tuberculosis.

The genetic architecture has two parts. **Rare variants of high penetrance** cause monogenic susceptibility; *TYK2* P1104A is the clearest example. But most inherited risk comes from the **cumulative effect of many common variants**, each small, which is exactly the situation a polygenic score is designed for. Despite that, **no polygenic risk score for TB susceptibility has been consistently validated**.

The obstacles are instructive because they are the same ones that trouble any genetic study of this disease:

- **Phenotypic heterogeneity.** "TB" covers pulmonary and extrapulmonary disease, a spectrum of severity, and outcomes that depend on treatment. Cases defined differently are not the same phenotype.
- **Control definition.** A control who tests negative may be a resister, or may simply never have been exposed. Those are different biology grouped under one label.
- **Population specificity.** Host and pathogen have co-evolved regionally, so a variant that matters in one population may be irrelevant in another. A score built elsewhere should not be assumed to transfer to a Vietnamese population.
- **Previous GWAS have been sparse and incongruent**, with results that do not replicate.

The practical reading: when a paper reports a genetic association with TB, check how cases and controls were defined and in which population, before checking the p value.

*Source: Dashian MA et al. Genetic Susceptibility to Tuberculosis and the Utility of Polygenic Scores in Population Stratification. 2025. [PMID 41096810](https://pubmed.ncbi.nlm.nih.gov/41096810/)*

### Polygenic risk scores, and why there is not one yet

Up to about 36% of the population in some regions carries latent infection, yet only around one in ten of those will develop disease. Host genetics explains part of that, but turning it into a usable score has not worked so far ([Dashian 2025](https://doi.org/10.3390/ijms26199544)).

- **Two kinds of genetic risk.** Rare variants with high penetrance, such as TYK2 P1104A, produce monogenic susceptibility in a small number of people. Most heritable risk comes from the cumulative effect of many common variants, each of small effect, which is what a polygenic risk score is meant to summarise.
- **Polygenic scores work elsewhere but not here.** They are established for non-communicable diseases. No score for TB susceptibility has been consistently validated.
- **Why not.** Phenotypic heterogeneity, since "TB" covers infection, subclinical disease and several clinical forms. Population structure, since risk alleles differ between populations. Host-pathogen coadaptation, since a variant's effect may depend on the lineage of the infecting strain. And above all the weight of environmental factors, which polygenic models have no good way to include.
- **The genome-wide association studies so far have been sparse and inconsistent**, which is itself a consequence of the first three problems.

The realistic outlook the authors offer: a polygenic model could still improve individual risk stratification compared with testing single variants, and so support earlier targeted preventive treatment, provided the caveats above are taken seriously. It is not clinically usable today.

## See it in practice

- **Do not order genetic testing routinely.** For ordinary TB in an adult, host genotype changes nothing you would do.
- **Do think of MSMD** in a child with severe or disseminated mycobacterial disease, BCG complications beyond a local lesion, or recurrent NTM without another explanation.
- **Be careful with "resistant" people.** Persistent TST and IGRA negativity in a heavily exposed person is interesting, but exclude anergy and immunosuppression before calling it resistance.
- **Read GWAS results with scepticism.** Ask whether the finding replicated in another population and how cases and controls were defined.

```reveal
[
 {"q": "A 2-year-old develops disseminated disease after BCG vaccination. What should you consider?", "a": "MSMD or another primary immunodeficiency, and HIV. Investigate the IL-12 / IFN-gamma axis, avoid further live vaccines, and test siblings before vaccinating them."},
 {"q": "Why have TB GWAS been less successful than GWAS in other diseases?", "a": "Phenotype heterogeneity, hard-to-define controls in high-burden settings, the contribution of bacterial genotype, and modest sample sizes for a complex trait."}
]
```

## Take it away

- MSMD is a group of rare inborn errors in the IL-12 and IFN-gamma pathway causing severe mycobacterial disease.
- It is the strongest human evidence that this axis is necessary for control of mycobacteria.
- Common-variant GWAS in TB have replicated poorly, for reasons of phenotype and sample size.
- Persistent tuberculin non-reactivity despite heavy exposure maps to its own loci and may be a different trait from resistance to disease.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| MSMD | A kind of immunodeficiency | Mendelian susceptibility to mycobacterial disease, specific defects in IL-12 / IFN-gamma signalling |
| Resister | Someone who did not get sick | A person who remains TST and IGRA negative despite documented heavy exposure |
| GWAS | A genetic test | A genome-wide association study, which finds common variants of small effect |

## Further reading

- Bustamante J et al. Mendelian susceptibility to mycobacterial disease: genetic, immunological, and clinical features of inborn errors of IFN-γ immunity. *Semin Immunol* 2014. [PMID 25453225](https://pubmed.ncbi.nlm.nih.gov/25453225/) · [DOI](https://doi.org/10.1016/j.smim.2014.09.008)
- Abel L et al. Genetics of human susceptibility to active and latent tuberculosis: present knowledge and future perspectives. *Lancet Infect Dis* 2018. [PMID 29111156](https://pubmed.ncbi.nlm.nih.gov/29111156/) · [DOI](https://doi.org/10.1016/S1473-3099(17)30623-0)
- Cobat A et al. Two loci control tuberculin skin test reactivity in an area hyperendemic for tuberculosis. *J Exp Med* 2009. [PMID 19901083](https://pubmed.ncbi.nlm.nih.gov/19901083/) · [DOI](https://doi.org/10.1084/jem.20090892)
- Simmons JD et al. Immunological mechanisms of human resistance to persistent Mycobacterium tuberculosis infection. *Nat Rev Immunol* 2018. [PMID 29895826](https://pubmed.ncbi.nlm.nih.gov/29895826/) · [DOI](https://doi.org/10.1038/s41577-018-0025-3)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Palittapongarnpim P et al. Genomic Interactions Between Mycobacterium tuberculosis and Humans. *Annu Rev Genomics Hum Genet* 2024. [PMID 38640230](https://pubmed.ncbi.nlm.nih.gov/38640230/) · [DOI](https://doi.org/10.1146/annurev-genom-021623-101844)
- Dashian MA et al. Genetic Susceptibility to Tuberculosis and the Utility of Polygenic Scores in Population Stratification. *Int J Mol Sci* 2025. [PMID 41096810](https://pubmed.ncbi.nlm.nih.gov/41096810/) · [DOI](https://doi.org/10.3390/ijms26199544) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12524525/)
- Silva-Miranda M et al. The burden of tuberculosis in Latin America: Immunogenetic and socioepidemiological determinants. *Semin Immunol* 2026. [PMID 42594551](https://pubmed.ncbi.nlm.nih.gov/42594551/) · [DOI](https://doi.org/10.1016/j.smim.2026.102054)
