# Targeted NGS assays

> Ten drugs from the sputum already in the laboratory, in days rather than weeks.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 04-11
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Xpert tests a handful of positions in one gene. Whole-genome sequencing reads everything but needs culture, time and a laboratory that can handle it. Between them sits a gap: a patient who needs susceptibility results for ten drugs, this week, from the sputum already in the laboratory.

Targeted next-generation sequencing fills that gap.

## The concept

### What it is

Targeted next-generation sequencing amplifies a defined panel of resistance-associated regions from the sample and sequences those amplicons deeply. It reads less than whole-genome sequencing and far more than a rapid molecular test, and because it amplifies, it can work **directly on sputum without culture**.

WHO's 2025 consolidated guidelines and operational handbook place it in a specific position: **after** an initial automated nucleic acid amplification test, delivering catalogue-linked molecular susceptibility testing across a broad drug panel, with whole-genome sequencing and phenotypic testing reserved for resolving discordance, confirmation and surveillance ([Jung 2026](https://doi.org/10.3390/biomedicines14010093)).

That is the sentence to remember. Targeted sequencing does not replace Xpert at the front, and it does not replace whole-genome sequencing at the back. It replaces the long wait in the middle.

```media
{"items": [{"kind": "image", "src": "media/tngs-specimen-to-report.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12839338/", "title": "Targeted sequencing from specimen to report", "note": "The process starts after an initial molecular test has confirmed TB. Note the two side branches: switch to DNA from culture when the specimen holds too few bacteria, and do further testing when the result is unclear.", "credit": "Jung S, Biomedicines 2026;14:93, Figure 1. CC BY 4.0.", "w": 758, "h": 1335}]}
```

### How well it works

A systematic review and test-accuracy meta-analysis (PROSPERO CRD42022368707) screened 2,920 reports, selected 124 for review and included 24 accuracy studies, mostly against phenotypic susceptibility testing ([Schwab 2024](https://doi.org/10.1016/S1473-3099%2824%2900263-9)):

| Measure | Value (95% credible interval) |
| --- | --- |
| Sensitivity, all drugs | 94.1% (90.9 to 96.3) |
| Specificity, all drugs | 98.1% (97.0 to 98.9) |
| Sensitivity, rifampicin | 99.1% (98.3 to 99.7) |
| Sensitivity, capreomycin | 76.5% (52.5 to 92.3) |

Specificity was at least 93% for every drug analysed. Accuracy was **similar on primary samples and culture isolates** overall, which is the finding that makes culture-free use defensible, and the figures held after excluding high-risk-of-bias studies (sensitivity 95.2%, specificity 98.6%).

The spread between rifampicin and capreomycin is the practical point: a single headline figure hides the fact that performance is excellent for some drugs and uncertain for others. The review states plainly that there are **limited data for bedaquiline, pretomanid and linezolid**, which are precisely the drugs that current regimens depend on (lesson 13-05).

### Interpretation depends on the catalogue

A targeted panel returns variants; the catalogue turns variants into a susceptibility report. Interpretation is against the 2023 WHO mutation catalogue, and the review of WHO guidance highlights bedaquiline and clofazimine resistance and the handling of uncertain variants as the areas needing most care ([Jung 2026](https://doi.org/10.3390/biomedicines14010093)). A variant graded "uncertain significance" is not evidence of susceptibility and not evidence of resistance; reporting it as either is a clinical error.

### What a programme must put in place

The same review lists the practical requirements, and none of them is the sequencer:

- **Bioinformatics capacity**, including a reproducible pipeline and someone who can run it.
- **Quality assurance and external quality assessment.**
- **Standardised reporting**, so that a clinician receives the same format every time.
- **Network design**: throughput, batching and where samples go, since batching trades turnaround time against cost per sample.

Both platforms are in use. Illumina and Nanopore workflows differ in turnaround and in direct-from-sample performance, which is the subject of lesson 07-02.

### A self-designed panel, with the full numbers

The commercial kits endorsed by WHO cover only six to ten drugs. One national reference laboratory designed a broader panel of its own and published all of its validation data, which makes it a good example for understanding what the method can do ([Rosendal et al 2026](https://doi.org/10.1080/22221751.2026.2627072)).

The panel has **30 amplicons targeting 19 genomic regions, covering resistance to 20 drugs**, run directly on 71 smear-positive clinical samples, mostly sputum, and sequenced on a MinION.

The comparison:

| Against | Agreement including undetermined results | Agreement excluding them |
| --- | --- | --- |
| Phenotypic drug susceptibility testing, first-line drugs | 88 percent | 97 percent |
| Whole genome sequencing, all drugs | 92 percent | 99.5 percent |

About 10 percent of results fell into the **undetermined** category, meaning at least one position of interest lacked 10-fold read depth. This is the thing to remember when reading a tNGS report: high agreement is usually calculated after those have been removed, so the proportion of undetermined results has to be read alongside it.

The gains in time and cost are clear. The whole workflow, from sample arrival to results for 20 drugs, takes **five days**, against 2 to 15 weeks for phenotypic testing or whole genome sequencing that has to wait for culture. The estimated cost is 40 to 100 euros per sample against about 250 euros for whole genome sequencing.

A core limitation of any targeted panel shows up in this very study. One sample that was phenotypically ethambutol-resistant was called susceptible by the panel, because the main mutation sat in *embA*, a gene **not included in the panel**. Whole genome sequencing found it. In other words, a panel sees only what it was designed to look at, and any resistance mechanism outside the target list is invisible.

The study also included no smear-negative samples, so it does not answer the question that matters most in the field, which is how low a bacterial load the method still works at.

## See it in practice

A patient with rifampicin resistance on Xpert needs a regimen chosen now. Targeted sequencing on the same sputum returns, in days, a panel covering isoniazid, fluoroquinolones, bedaquiline, linezolid and clofazimine.

The fluoroquinolone and isoniazid results can be acted on with confidence. A bedaquiline variant of uncertain significance cannot: it should be reported as uncertain, the regimen built on the drugs with interpretable results, and phenotypic testing requested for confirmation. The sequencing has shortened the decision from weeks to days for most of the panel, which is its purpose, without pretending to certainty it does not have.

## Take it away

- Targeted sequencing amplifies and deeply sequences a panel of resistance regions, and works directly on sputum without culture.
- WHO places it after an initial rapid molecular test, with whole-genome sequencing and phenotypic testing kept for discordance, confirmation and surveillance.
- Pooled sensitivity was 94.1% and specificity 98.1%, with accuracy similar on primary samples and culture isolates.
- Per-drug performance varies widely, from 99.1% sensitivity for rifampicin to 76.5% for capreomycin, and data are limited for bedaquiline, pretomanid and linezolid.
- The hard requirements are bioinformatics, quality assurance, standardised reporting and network design, not the sequencer.
- A 30-amplicon panel covering 20 drugs agreed with phenotypic testing for first-line drugs in 97 percent of cases, within five days instead of weeks.
- High agreement is usually computed after removing undetermined results, so that proportion must be read too.
- A panel sees only the genes it targets: one ethambutol-resistant sample was missed because the mutation lay in a gene not on the panel.

## Check yourself

```quiz
[
 {"q": "Where do the 2025 WHO guidelines place targeted next-generation sequencing?", "options": ["Before any rapid molecular test, for all people with suspected TB", "After the initial rapid test, and before whole-genome sequencing", "In place of whole-genome sequencing in all surveillance work", "Only in research settings, and not yet for the care of patients"], "answer": 1, "explain": "It replaces the long wait in the middle, not the test at either end. Whole-genome sequencing and phenotypic testing are kept for discordance and confirmation."},
 {"q": "Pooled sensitivity was 94.1% but ranged from 99.1% for rifampicin to 76.5% for capreomycin. What does that mean in practice?", "options": ["The pooled figure is enough, as it represents every drug", "Each drug must be judged separately, as performance varies", "The assay is too unreliable to be used for any of the drugs", "Capreomycin should be dropped from all tests and regimens"], "answer": 1, "explain": "Data are also limited for bedaquiline, pretomanid and linezolid, the drugs current regimens depend on."},
 {"q": "A bedaquiline variant is graded of uncertain significance. How should it be reported?", "options": ["As susceptible, with bedaquiline kept in the regimen", "As resistant, with bedaquiline removed from the regimen", "As uncertain, with phenotypic testing requested", "Leave it off the report so that nobody is misled"], "answer": 2, "explain": "Converting an uncertain variant into either a susceptible or a resistant call is a clinical error. Meanwhile, the regimen should rest on drugs with clear results."},
 {"q": "Which is the hardest requirement when setting up a targeted sequencing service?", "options": ["Buying the sequencer and paying for its yearly service", "Bioinformatics, quality assurance and network design", "Finding enough patients with resistant TB to send samples", "Choosing the panel manufacturer with the lowest price"], "answer": 1, "explain": "Batching also trades turnaround time against cost per sample, which is a network design decision."}
]
```

## Key terms

```flashcards
[
 {"front": "Targeted next-generation sequencing", "back": "Deep sequencing of an amplified panel of resistance-associated regions. Reads less than whole-genome sequencing, works directly on sputum, and covers many drugs at once."},
 {"front": "Catalogue-linked reporting", "back": "Interpreting panel variants against the WHO mutation catalogue to produce a susceptibility report, rather than listing raw variants."},
 {"front": "Variant of uncertain significance", "back": "A mutation the catalogue does not grade as resistance or susceptibility. It must be reported as uncertain, not converted into either."},
 {"front": "Direct-from-sample", "back": "Running the assay on sputum without culture. Accuracy was similar to culture isolates overall, which is what makes it defensible."},
 {"front": "External quality assessment", "back": "Independent checking of a laboratory's results against a reference. A requirement for any programme reporting sequencing-based susceptibility clinically."}
]
```

## Further reading

- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093)
- Schwab TC et al. Targeted next-generation sequencing to diagnose drug-resistant tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2024. [PMID 38795712](https://pubmed.ncbi.nlm.nih.gov/38795712/) · [DOI](https://doi.org/10.1016/S1473-3099%2824%2900263-9)
- Rosendal E et al. Rapid drug resistance prediction in positive Mycobacterium tuberculosis clinical samples using an extensive targeted next-generation sequencing panel. *Emerg Microbes Infect* 2026. [PMID 41631669](https://pubmed.ncbi.nlm.nih.gov/41631669/) · [DOI](https://doi.org/10.1080/22221751.2026.2627072) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12903939/)
