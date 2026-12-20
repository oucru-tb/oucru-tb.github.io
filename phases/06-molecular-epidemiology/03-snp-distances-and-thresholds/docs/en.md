# SNP distances and thresholds

> A small SNP distance makes transmission possible, not proven.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two patients in the same apartment block both have MDR-TB. Is one infecting the other, or did they catch it separately? Contact tracing, outbreak declarations and resources hang on the answer. WGS gives a number, the SNP distance, that is easy to compute and easy to over-interpret.

## The concept

![Reading SNP distances between two isolates.](../figures/snp-scale.svg)

A **SNP distance** is the number of single-nucleotide differences between two genomes, after excluding regions that are hard to sequence (repetitive PE/PPE genes, mobile elements) and usually resistance-associated positions.

*M. tuberculosis* evolves slowly: roughly **0.3 to 0.5 SNPs per genome per year** in many studies. So:

- Isolates from a direct transmission event within a few years usually differ by **0 to 5 SNPs**.
- Commonly used thresholds: **≤5 SNPs** for "likely recent transmission" and **≤12 SNPs** as an outer limit for possible linkage (Walker et al., 2013).
- Above about 12 SNPs, recent direct transmission is unlikely.

Move the slider to see how a distance is usually interpreted:

```calc
snp
```

Why thresholds are only guides:

1. The clock is not constant: latency may slow evolution, active disease may speed it.
2. Within-host diversity: a patient can carry several closely related variants, and one colony is not the whole population.
3. Pipelines differ: masking choices, depth filters and the reference used can change distances by several SNPs.
4. Unsampled cases: two isolates 2 SNPs apart may both have been infected by a third person never sequenced.

## See it in practice

```case
{"title": "The apartment block", "start": "s1", "steps": {
 "s1": {"text": "Patient A (diagnosed in March) and patient B (diagnosed in September) live in the same block. WGS shows both are Lineage 2, MDR-TB, 2 SNPs apart. What can you conclude?", "choices": [
  {"label": "A infected B", "feedback": "SNP distance has no direction, and a third person could have infected both.", "correct": false},
  {"label": "They are probably part of the same recent transmission network", "next": "s2"}]},
 "s2": {"text": "Contact interviews find both visit the same café every evening. Patient C, a café worker, was treated for TB last year but was never sequenced. What next?", "choices": [
  {"label": "Stop: genomics already answered the question", "feedback": "Genomics suggests a link; epidemiology finds the route and other cases.", "correct": false},
  {"label": "Retrieve C's stored isolate for sequencing and screen café staff and regulars", "next": "s3"}]},
 "s3": {"text": "C's isolate is 1 SNP from A and 2 from B. Screening finds two more cases.", "end": "Genomics + epidemiology together found a café-centred cluster."}}}
```

## Take it away

- MTB gains roughly 0.3 to 0.5 SNPs per year, so recent transmission pairs are usually ≤5 SNPs apart.
- ≤12 SNPs is a common outer limit for possible linkage.
- SNP distance has no direction and cannot exclude unsampled intermediaries.
- Always combine genomic distances with epidemiological data.

## Check yourself

```reveal
[
 {"q": "Two isolates differ by 25 SNPs. Is recent direct transmission likely?", "a": "No. At about 0.5 SNPs per year, 25 SNPs implies decades of separate evolution."},
 {"q": "Why are PE/PPE genes usually masked?", "a": "They are repetitive and GC-rich, so short reads map poorly there, which creates false SNPs."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| SNP distance | Proof of who infected whom | Count of single-base differences, an indicator of how recently two strains shared an ancestor |
| Molecular clock | A fixed rate | Average substitution rate, which varies between patients and lineages |
| Masking | Hiding data | Excluding unreliable regions so they do not create false differences |

## Further reading

- Walker TM et al. Whole-genome sequencing to delineate Mycobacterium tuberculosis outbreaks. *Lancet Infect Dis* 2013. [PMID 23158499](https://pubmed.ncbi.nlm.nih.gov/23158499/) · [DOI](https://doi.org/10.1016/S1473-3099(12)70277-3)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
