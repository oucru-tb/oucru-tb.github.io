# Targeted versus whole-genome sequencing

> Two technologies, two questions. Picking the wrong one gives a confident answer to a question nobody asked.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A reference laboratory has budget for one sequencing platform. The clinicians want drug susceptibility results in days instead of weeks. The surveillance team wants to detect transmission clusters. These are not the same requirement, and they do not point to the same technology.

## The concept

Both approaches read DNA. The difference is how much of the genome they read, and therefore which questions they can answer.

| | **Targeted (tNGS)** | **Whole genome (WGS)** |
| --- | --- | --- |
| What is read | dozens of chosen loci, amplified first | the whole 4.4 Mb chromosome |
| Starting material | culture DNA or a validated direct clinical specimen | usually culture; direct from sputum needs high bacterial load |
| Turnaround | near same day | days, plus culture time if culture is needed |
| Answers drug resistance | yes, for the drugs on the panel | yes, for every known locus |
| Answers lineage and transmission | partly | yes, at full resolution |
| Finds a new mechanism | no, only what the panel covers | yes |
| Cost per sample | lower | higher |
| Bioinformatics needed | moderate | substantial |

### What a targeted panel contains

A panel is designed backwards from the regimen. Typical contents: *rpoB* for rifamycins; *katG* and the *inhA* promoter for isoniazid and ethionamide; the whole of *pncA* for pyrazinamide; *embB* for ethambutol; the quinolone resistance-determining regions of *gyrA* and *gyrB*; *rrs* and the *eis* promoter for amikacin and kanamycin; *rplC* and *rrl* for linezolid; *ddn*, *fgd1* and the *fbi* genes for nitroimidazoles; and *Rv0678*, *atpE* and *pepQ* for bedaquiline and clofazimine ([Jung 2026](https://doi.org/10.3390/biomedicines14010093)).

Two design rules matter. Where resistance mutations are scattered across a gene rather than clustered in a hotspot, as in *pncA* and *Rv0678*, the panel must cover the whole gene. And primer sites must avoid lineage-defining single nucleotide polymorphisms, or amplification will fail in some lineages and succeed in others, producing drug-specific no-calls that look like a laboratory problem rather than a design flaw.

```media
{"items": [{"kind": "image", "src": "media/deeplex-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8174722/", "title": "Targeted sequencing result from one sputum sample: each segment is a drug and its target genes", "note": "Red means a resistance-associated mutation, green means none was found, and blue means a mutation of uncertain meaning. Orange zones have lower read depth, so a small resistant subpopulation is harder to detect there. This strain is resistant to several first-line drugs.", "credit": "Jouet A et al., Eur Respir J 2021;57:2002338, Figure 1. CC BY 4.0.", "w": 600, "h": 639}]}
```

### How accurate is targeted sequencing

A systematic review and meta-analysis of 24 accuracy studies, mostly against phenotypic testing, gives pooled figures across all drugs of **94.1% sensitivity** (95% credible interval 90.9–96.3) and **98.1% specificity** (97.0–98.9) ([Schwab 2024](https://doi.org/10.1016/S1473-3099%2824%2900263-9)).

Per drug, sensitivity ranged from 76.5% for capreomycin to 99.1% for rifampicin, and specificity was at least 93% for every drug analysed. Accuracy was similar on primary samples and on culture isolates for rifampicin, isoniazid, ethambutol, streptomycin and the fluoroquinolones.

The important gap: there were **limited data for bedaquiline, pretomanid and linezolid**, which are precisely the drugs that current regimens depend on.

### Where each one sits in the diagnostic pathway

The WHO 2025 consolidated guidelines place them in sequence rather than in competition:

1. An automated nucleic acid amplification test first, to confirm TB and screen for sentinel resistance.
2. Targeted sequencing next, for a broad, catalogue-linked resistance profile.
3. Whole-genome sequencing or phenotypic testing afterwards, to resolve discordant or indeterminate results, and for surveillance.

Phenotypic testing typically adds two weeks or more, so this staging puts speed where treatment decisions are made and keeps the confirmatory and public-health functions downstream.

### A head-to-head comparison on one set of samples

One study ran two culture-free approaches in parallel on the same 96 sputum samples, taken from a vaccine trial, with bacillary loads spanning less than 10 to more than 1,000 genome copies per microlitre ([Iannucci et al 2026](https://doi.org/10.1186/s13073-026-01726-7)). One was targeted next-generation sequencing, the other whole-genome sequencing directly from the specimen using an enrichment step. Both were benchmarked against whole-genome sequencing from culture.

| | Targeted sequencing | Direct whole-genome sequencing |
| --- | --- | --- |
| Samples giving an interpretable resistance profile | 96.6% | 75% |
| Limit of detection | about 10 genome copies | about 100 genome copies |
| Transmission analysis | no | possible in 65% of samples |

**The main difference is how much DNA is needed.** Targeted sequencing amplifies only a few dozen regions, so it works at roughly ten-fold lower bacillary load. Whole-genome sequencing needs more DNA but returns data across the genome, which makes transmission analysis possible and allows resistance loci outside the target panel to be examined.

**The errors matter more than the headline figures.** One fluoroquinolone-resistant case was missed because the variant fell below the frequency threshold the pipeline applied. One case was misclassified for delamanid and one for clofazimine, through interpretation rules rather than the data. At adequate bacillary load, in other words, the limiting factor is no longer the chemistry but the thresholds and the rules for reading the result.

The authors propose combining the two approaches according to bacillary load, and state their own limits: the cohort was predominantly drug-susceptible, so resistance detection was not fully stressed, and larger studies are needed to confirm clinical and epidemiological predictive performance.

## See it in practice

- **Match the technology to the question.** If the question is "which regimen for this patient, this week", targeted sequencing answers it. If the question is "are these six cases an outbreak", only whole-genome sequencing answers it.
- **A panel cannot find what it does not cover.** A novel resistance mechanism, or resistance through a gene left off the panel, returns a susceptible result. This is a limitation of design, not of the run.
- **Indeterminate means reflex, not ignore.** A call the catalogue cannot interpret, or a locus with too few reads, should trigger phenotypic testing or whole-genome sequencing, not an empirical regimen.
- **Report per drug, with the evidence level.** A report that states predicted fluoroquinolone susceptibility with no bedaquiline resistance signal may preserve eligibility for a short all-oral regimen where programme policy allows it. The same report without evidence levels cannot be acted on safely.
- **Cost falls with scale.** Per-test cost, batching and existing laboratory infrastructure drive cost-effectiveness more than the platform itself.

## Take it away

- Targeted sequencing reads chosen loci quickly and cheaply; whole-genome sequencing reads everything and answers questions a panel cannot.
- Pooled accuracy of targeted sequencing across drugs is about 94% sensitivity and 98% specificity, but data remain thin for bedaquiline, pretomanid and linezolid.
- The WHO 2025 pathway runs rapid amplification test, then targeted sequencing, then whole-genome sequencing or phenotypic testing for discordance and surveillance.
- Panel design decides what the assay can see: whole-gene coverage where mutations are scattered, and primer sites clear of lineage-defining positions.
- On the same 96 sputum samples, targeted sequencing gave an interpretable resistance profile in 96.6 percent, direct whole-genome sequencing in 75 percent.
- Targeted sequencing works at roughly ten-fold lower bacillary load but cannot support transmission analysis.
- The errors observed came from variant frequency thresholds and interpretation rules rather than from data quality.

## Check yourself

```quiz
[
 {"q": "A targeted panel reports a susceptible result for bedaquiline. What has it actually shown?", "options": ["The strain is susceptible at every treatment dose", "No resistance variant was found in the loci covered", "The run failed, so a new sample must be collected", "Phenotypic testing is now completely unnecessary"], "answer": 1, "explain": "A panel reports only on what it covers. Resistance through an uncovered gene or an unknown mechanism returns as susceptible, which is why bedaquiline results in particular still need confirmation."},
 {"q": "Six TB cases in one district are suspected to be an outbreak. Which approach answers the question?", "options": ["Targeted sequencing", "Whole-genome sequencing", "Xpert MTB/XDR on all six", "Phenotypic susceptibility tests"], "answer": 1, "explain": "Deciding whether isolates are linked needs genome-wide variation. A panel of resistance loci does not carry enough information to measure relatedness."},
 {"q": "Why must a panel cover the whole of pncA rather than a hotspot?", "options": ["pncA is unusually long compared with other genes", "Resistance mutations are scattered across the gene", "pncA has many repeats, so no site can be chosen", "The hotspot of pncA moves from lineage to lineage"], "answer": 1, "explain": "Unlike rpoB, where mutations cluster in a short region, pncA mutations occur throughout the gene, so hotspot coverage would miss most of them."},
 {"q": "Where does targeted sequencing sit in the WHO 2025 pathway?", "options": ["Before all other tests, including rapid molecular tests", "After a rapid amplification test, before whole-genome work", "Only in surveillance, and never for individual patients", "As a full replacement for phenotypic testing in every case"], "answer": 1, "explain": "The pathway is staged: rapid amplification test, then targeted sequencing for a broad profile, then whole-genome sequencing or phenotypic testing for discordance, confirmation and surveillance."}
]
```

## Key terms

```flashcards
[
 {"front": "Targeted next-generation sequencing (tNGS)", "back": "Sequencing of a chosen panel of resistance-associated loci, amplified first. Fast and usable directly on clinical specimens, but blind to anything outside the panel."},
 {"front": "Panel design", "back": "The choice of which loci and how much of each gene to cover. Whole-gene coverage is needed where mutations are scattered, as in pncA and Rv0678."},
 {"front": "Primer dropout", "back": "Failure of amplification when a primer site overlaps a lineage-defining variant, producing drug-specific no-calls in some lineages only."},
 {"front": "Reflex testing", "back": "Sending a discordant or indeterminate result on to phenotypic testing or whole-genome sequencing instead of treating it as a final answer."},
 {"front": "WHO 2025 diagnostic pathway", "back": "Rapid amplification test, then targeted sequencing for broad molecular drug susceptibility testing, then whole-genome sequencing or phenotypic testing for discordance and surveillance."}
]
```

## Further reading

- Schwab TC et al. Targeted next-generation sequencing to diagnose drug-resistant tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2024. [PMID 38795712](https://pubmed.ncbi.nlm.nih.gov/38795712/) · [DOI](https://doi.org/10.1016/S1473-3099%2824%2900263-9)
- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093)
- Negrete-Paz AM et al. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567)
- Iannucci I et al. Towards culture-free sequencing of Mycobacterium tuberculosis: evaluating new targeted and whole-genome approaches for genotyping and drug resistance profiling. *Genome Med* 2026. [PMID 42482138](https://pubmed.ncbi.nlm.nih.gov/42482138/) · [DOI](https://doi.org/10.1186/s13073-026-01726-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13670635/)
