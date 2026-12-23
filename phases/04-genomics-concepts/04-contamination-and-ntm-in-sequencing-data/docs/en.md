# Contamination and NTM in sequencing data

> Contaminant reads do not fail quietly. They map badly and invent variants.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sequencing run contains everything that was in the tube: the organism you wanted, whatever else was in the sample, whatever was in the reagents, and whatever drifted over from the neighbouring well on the flow cell. The pipeline does not know which is which. It maps what it is given.

Reads from another organism do not simply fail to map. Some of them map, imperfectly, onto whichever part of the *M. tuberculosis* reference they most resemble, and the variant caller faithfully reports the mismatches as SNPs.

## The concept

### How bad is it

Goig and colleagues filtered contaminant reads from more than 4,000 bacterial samples across 20 studies. The finding was blunt: contamination is pervasive, and even slight contamination can introduce **hundreds of false positive and false negative SNPs**. False negatives arise too, because contaminant reads that pile up at a true variant site dilute the alternate allele fraction below the calling threshold.

For *M. tuberculosis* this matters in three places:

- **Resistance calls.** A false SNP in a resistance gene produces a false resistance report. A diluted true SNP produces a false susceptible report.
- **Transmission analysis.** Hundreds of spurious SNPs push a genuinely linked pair past any plausible threshold, and the outbreak disappears.
- **Lineage calls.** Lineage is assigned from specific SNPs, and spurious ones can place an isolate on the wrong branch.

### Four sources, four signatures

| Source | Typical signature in the data |
| --- | --- |
| **Non-tuberculous mycobacteria (NTM)** in the sample | Partial mapping with many mismatches; the most dangerous kind, because NTM are genuinely related |
| **Oral and respiratory flora** | Low mapping rate overall; most reads unclassified or clearly other genera |
| **Reagent contamination (the "kitome")** | Consistent low-level presence of the same organisms across a whole batch, including negative controls |
| **Index hopping / cross-talk** between samples on one flow cell | Small numbers of reads matching a different *M. tuberculosis* sample on the same run; looks like heteroresistance |

The last one deserves emphasis. Index hopping produces reads that are genuinely *M. tuberculosis*, so no taxonomic filter removes them. It is the most common cause of a mysterious low-frequency variant that cannot be reproduced.

### Why NTM are the hardest case

*Mycobacterium abscessus*, *M. avium* and the rest share substantial sequence with *M. tuberculosis*. A read from an NTM may align to the MTBC reference with 90% identity, which is poor but not poor enough to be thrown away by a permissive aligner.

This is clinically common. A patient with bronchiectasis may be colonised with NTM and have TB. The culture may contain both. The sequence then contains both.

```media
{"items": [{"kind": "image", "src": "media/contaminant-false-variants.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7053099/", "title": "Reads from other bacteria mapping to the M. tuberculosis genome (a) and the false variants they cause (b)", "note": "Panel a: reads from other mycobacteria (left) cover almost the whole reference, while bacteria outside the genus (right) cover only a few regions. Panel b: red bars are false-positive variants, on a log scale. Taxonomic filtering (top row) removes most of them.", "credit": "Goig GA et al., BMC Biol 2020;18:24, Figure 4. CC BY 4.0.", "w": 772, "h": 700}]}
```

```match
{"prompt": "Match the observation to the most likely cause", "pairs": [["Mapping rate 55%, most unmapped reads are Streptococcus and Prevotella", "Oral flora in a direct sputum sample"], ["Same low-level organism in every sample on the run, including the blank", "Reagent contamination"], ["A 3% variant matching the sample sequenced in the next well", "Index hopping"], ["Patchy mapping with clustered mismatches in conserved genes", "Non-tuberculous mycobacteria"]]}
```

### What a contamination-aware pipeline does

1. **Classify reads taxonomically** before mapping, using a tool that compares each read against a database of many genomes rather than one reference.
2. **Keep only reads assigned to MTBC** (or unclassified reads, depending on the policy, which must be stated).
3. **Record the fraction removed.** A sample where 40% of reads were discarded is a different kind of sample from one where 2% were.
4. **Fail the sample** if too little remains, rather than analysing what is left.
5. **Run negative controls on every batch** and sequence them. A blank that produces reads tells you what your reagents contain.

Goig and colleagues showed that removing contaminant reads with a taxonomic classifier permits more accurate variant calling, on both real and simulated data. This is now standard practice, and a pipeline without such a step should be treated as unvalidated.

```calc
mono
```

## See it in practice

- **Sequence your blanks.** It costs a fraction of a flow cell and it is the only way to characterise your own reagent background.
- **Report the contaminant fraction with every result.** It belongs next to the depth and breadth metrics.
- **Treat an unexpected NTM signal as a clinical finding, not only a technical one.** It may be the actual diagnosis.
- **Be suspicious of low-frequency variants that match a neighbour on the flow cell.** Before calling heteroresistance, check which other samples were on the run.
- **Do not raise thresholds to make contamination go away.** Raising the variant-calling threshold hides the false positives and the true minority variants together.

```reveal
{"prompt": "An isolate from an outbreak investigation differs from the rest of the cluster by 180 SNPs. The laboratory is confident the epidemiological link is real. What do you check first?", "answer": "The contaminant fraction and the mapping metrics for that one sample. Hundreds of spurious SNPs is the classic signature of contamination, and 180 is far outside the range of genuine within-outbreak diversity, which is usually under 12 SNPs. Re-run the sample through a taxonomic filter and recall variants before concluding that the epidemiological link is wrong."}
```

## Take it away

- Contaminant reads do not simply fail to map; they map badly and generate false variants.
- Even slight contamination can introduce hundreds of false positive and false negative SNPs.
- The four sources are NTM, oral flora, reagent background and index hopping; only the first three are removed by taxonomic filtering.
- Index hopping produces genuine *M. tuberculosis* reads from another sample and mimics heteroresistance.
- A pipeline without a taxonomic filtering step, a recorded contaminant fraction and sequenced negative controls should be treated as unvalidated.

## Key terms

- **Taxonomic classifier** — software that assigns each read to an organism by comparing it with many reference genomes.
- **Kitome** — the background of microbial DNA present in extraction and library reagents.
- **Index hopping** — reads being assigned to the wrong sample because of errors in the sample barcode.
- **Alternate allele fraction** — the proportion of reads at a position that carry the non-reference base.

## Further reading

- Goig GA et al. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Kohl TA et al. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Murthy MK et al. Diagnosis of nontuberculous mycobacterial infections using genomics and artificial intelligence-machine learning approaches: scope, progress and challenges. *Front Microbiol* 2025. [PMID 40969435](https://pubmed.ncbi.nlm.nih.gov/40969435/) · [DOI](https://doi.org/10.3389/fmicb.2025.1665685)
- Alshehri AA. Interpreting antimicrobial resistance from bacterial whole-genome sequencing: prediction tools, database fragmentation, analytical trade-offs, and harmonized reporting. *Front Microbiol* 2026. [PMID 42807760](https://pubmed.ncbi.nlm.nih.gov/42807760/) · [DOI](https://doi.org/10.3389/fmicb.2026.1849165)
