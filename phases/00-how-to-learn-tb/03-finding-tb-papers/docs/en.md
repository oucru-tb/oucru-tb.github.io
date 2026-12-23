# Finding TB papers

> Few terms, the right filter, and read the guideline before the trial.

**Phase:** 00 How to read about TB
**Type:** Learn
**Prerequisites:** 00-01
**Time:** ~40 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

You need the evidence on whether stool Xpert works in children. A general web search gives you a hospital web page, two press releases and a paper behind a paywall. Meanwhile the systematic review you actually needed, published last year and free to read, never appeared.

Finding TB papers is a skill with a small number of rules. Learning them once saves hours every month.

## The concept

### The databases worth knowing

| Resource | What it is | Best for |
| --- | --- | --- |
| **PubMed** | Index of biomedical literature, about 37 million records | Almost every search; the default starting point |
| **PubMed Central (PMC)** | Full-text archive of papers that are free to read | Reading the whole paper when you have no subscription |
| **Europe PMC** | Like PMC, plus preprints and grant links | Preprints and funder-linked searching |
| **Cochrane Library** | Systematic reviews, many on TB diagnostics | Diagnostic accuracy questions |
| **bioRxiv / medRxiv** | Preprints, not peer reviewed | Very recent work, read with caution |
| **WHO publications** | Guidelines, handbooks, global reports | What is recommended, and global data |

### How to search PubMed so it works

PubMed joins your terms with AND, so every extra word narrows the result. Three rules:

1. **Use few terms.** Three or four concepts, not a sentence. `stool Xpert children tuberculosis` works; "does stool Xpert testing work well for diagnosing tuberculosis in young children?" does not.
2. **Use field tags when you know what you want.** `Marks GB[Author]`, `Lancet[Journal]`, `tuberculosis[MeSH Terms]`, `systematic review[Publication Type]`.
3. **Use OR for alternatives, in brackets.** `(Xpert OR "nucleic acid amplification") AND stool AND tuberculosis`.

To find one specific paper, search its DOI, or the first author plus year plus journal. That is faster and more reliable than typing the title.

### Filters that change everything

- **Publication type**: `systematic review[Publication Type]`, `randomized controlled trial[Publication Type]`, `guideline[Publication Type]`.
- **Date**: restrict to the last 5 years for anything about regimens or diagnostics, because the field moves.
- **Free full text**: useful, but remember that it biases what you see.

### Reading what you find, in order

For a clinical or laboratory question, go in this order:

1. A current **WHO guideline**, to know what is recommended.
2. A recent **systematic review or Cochrane review**, to know the pooled evidence.
3. The **individual trials** that the review rests on, if the answer matters enough.
4. **Primary studies in your own setting**, which often change the interpretation.

Going straight to a single primary study is how people end up believing something that one small study found and nobody replicated.

```media
{"items": [{"kind": "image", "src": "media/prisma-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13839816/", "title": "PRISMA flow diagram of a systematic review: 10,936 records down to 75 studies", "note": "The diagram states how many records were found, how many were excluded, and why. In any systematic review, look at it first to judge how complete the search was.", "credit": "Shah T et al., Infect Dis Poverty 2026;15:120, Figure 1. CC BY 4.0.", "w": 1400, "h": 1040}]}
```

### Preprints

A preprint has not been peer reviewed. That does not make it wrong, and in a fast-moving field it may be the only source. Treat it as a claim with data attached, check whether it was later published, and never cite a preprint for a clinical recommendation without saying what it is.

### Getting the full text legally

Check PMC first. Many TB papers are open access because the funders require it. If it is not free, your institution's library, the author's own copy, or an email to the corresponding author are all normal routes. Authors almost always send their paper if asked.

## See it in practice

Question: does urine LAM testing reduce mortality in hospitalised people with HIV?

A good search: `lipoarabinomannan HIV mortality tuberculosis` with the filter `randomized controlled trial[Publication Type]`. That finds the trials. Then search `lipoarabinomannan[Title] AND systematic review[Publication Type]` for the pooled evidence, and check the current WHO Module 3 recommendation on LF-LAM. Three searches, ten minutes, and you have the guideline, the review and the trials.

## Take it away

- PubMed first; PMC and Europe PMC for the full text; Cochrane for diagnostic accuracy.
- Few terms, joined by AND; use field tags and brackets with OR.
- Filter by publication type and date; anything about regimens older than 5 years needs checking.
- Read guideline, then review, then trials, then local studies.
- Preprints are claims with data, not conclusions; say so when you cite one.

## Key terms

**MeSH terms**, **publication type filter**, **systematic review**, **preprint**, **open access**.


## Check yourself

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Kay AW et al. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4)
