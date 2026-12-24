# What sequence quality looks like

> The pipeline never refuses to answer. Quality control is the only step that can.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sequencing run always produces files. The files always look plausible. The pipeline will always run to completion and always print a resistance profile and a lineage. Nothing in that chain stops when the input was bad.

Quality control is the only step that does. It is also the step most often skipped, because it produces no clinically interesting number and takes time.

## The concept

### Five numbers that decide whether to trust a run

| Metric | What it measures | A usable value for *M. tuberculosis* |
| --- | --- | --- |
| **Mean depth** | average reads per base | 30 to 50-fold or more |
| **Breadth of coverage** | fraction of the genome covered at a threshold | over 95% of the genome at ≥10-fold |
| **Mapping rate** | fraction of reads that align to the reference | high; a low rate means contamination or the wrong species |
| **Species fraction** | proportion of reads classified as MTBC | over 90%, ideally higher |
| **Duplicate rate** | reads that are copies of the same original fragment | low; a high rate means the library was over-amplified |

None of these is a universal threshold. Each laboratory sets its own and validates them, but a report with none of them is uninterpretable.

### Why breadth matters more than mean depth

Mean depth is an average, and averages hide holes. A run can have 80-fold mean depth and still have *pncA* covered at 4-fold because of a GC-rich stretch or a mapping artefact. The pipeline will then make a weak call, or no call, at exactly the gene that decides pyrazinamide.

The right question is never "what was the mean depth" alone but "what fraction of the resistance genes was covered at an adequate depth". A good report answers that gene by gene.

### Uneven coverage has causes, not just consequences

- **GC content.** Amplification steps copy extreme-GC regions less efficiently, so they end up shallow. The *M. tuberculosis* genome is 65% GC overall, with regions far higher.
- **Repeats.** Reads from repetitive regions either map everywhere or nowhere.
- **Low input DNA.** The fewer original molecules, the more unevenly they are sampled, and the higher the duplicate rate.

Marin and colleagues, using 36 clinical isolates sequenced with both Illumina and PacBio, found that short-read variant calling reached at best 89.0% recall, and showed that poorly covered positions overlapped strongly with regions of low sequence uniqueness, structural variation and low coverage. The same work found that 68% of positions usually excluded from analysis are in fact called accurately by short reads, including 52 of 168 PE/PPE genes.

### Read-level quality: the step before mapping

Before any alignment, the raw reads carry their own quality scores, one per base. Standard trimming removes adapter sequence and low-quality tails. Over-trimming is also a failure: aggressive trimming shortens reads, which makes them harder to place uniquely.

```media
{"items": [{"kind": "image", "src": "media/fastqc-quality-gc.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10686480/", "title": "Quality report for 79 cultured samples: quality score along the read (A) and GC content (B)", "note": "Plot A: lines in the green zone pass. Plot B: the main peak near 65% matches M. tuberculosis. The small bump around 40 to 50% suggests DNA from another organism, even though the quality scores in plot A look fine.", "credit": "Heupink TH et al., PLoS Comput Biol 2023;19:e1011648, Figure 1. CC BY 4.0.", "w": 1400, "h": 1031}]}
```

```order
{"prompt": "Put the quality steps in the order they happen", "items": ["Check raw read quality scores and adapter content", "Trim adapters and poor-quality tails", "Classify reads taxonomically and remove non-MTBC", "Map to the reference genome", "Check mean depth, breadth and per-gene coverage", "Call variants"]}
```

### The run that looks fine and is not

Three patterns are worth recognising by name:

- **The thin run.** Mean depth 12-fold. Everything is called, nothing is certain. Minority variants are invisible and sequencing errors masquerade as real variants.
- **The mixed run.** Mapping rate 94%, but 20% of reads classify as something other than MTBC. Those reads still map somewhere, and they create SNPs that are not real.
- **The duplicated run.** Raw depth 200-fold, deduplicated depth 15-fold. The library had very few original molecules and was amplified heavily. The impressive number is an illusion.

### Which metrics predict the outcome, and which do not

One study compared 14 DNA extraction methods from clinical liquid cultures and followed each sample through the whole workflow to the sequencing data ([Conceição et al 2026](https://doi.org/10.1186/s12864-026-12812-w)). The design answers a practical question: what can be measured at the input that tells you about the output.

**Spectrophotometric purity ratios predict poorly.** Many samples had A260/A230 ratios below the commonly recommended threshold of 2.0, because compounds such as polysaccharides from the mycobacterial cell envelope co-purify with the DNA. Those same samples nonetheless produced good libraries, with suitable fragment size, adequate mapping rate and coverage, after a bead clean-up. The authors conclude that for this specimen type the ratios should be interpreted cautiously, and state their own limit: only three samples per method were sequenced, too few to establish an association formally.

**The metrics that do speak to quality** are library concentration, fragment size, the proportion of reads that map, and median coverage. In the study the best methods gave mapping rates above 80 percent and coverage around 110-fold.

**Time and cost are part of quality at programme scale.** The classical CTAB method gave good DNA but took more than 8 hours, while one commercial kit finished in 1 hour 20 minutes. Cost per sample ranged from 0.90 to 6.46 euro by the authors' calculation. A slow, expensive method will not be used consistently, and a workflow that does not run consistently produces no surveillance data.

The point to take away: do not discard a sample because a spectrophotometric ratio looks poor, and do not be reassured because it looks good. Look at the post-sequencing metrics.

## See it in practice

- **Make the quality metrics part of the report, not an appendix.** A clinician does not need them, but the person authorising the report does.
- **Set a fail threshold and enforce it.** A run that fails is repeated or escalated to culture. A run that fails and is reported anyway is worse than no run.
- **Look at per-gene coverage for the genes that matter.** *rpoB*, *katG*, *inhA*, *pncA*, *gyrA*, *rrs*, *rv0678*. The averages can hide a hole in any one of them.
- **Deduplicate before judging depth.** Otherwise a PCR-heavy library looks deep.
- **Keep the quality metrics with the data.** When a result is questioned months later, the metrics are the only way to reconstruct whether it was trustworthy.

```reveal
{"prompt": "A report says: mean depth 85-fold, 99.1% of the genome at ≥10-fold, 97% of reads MTBC, duplicate rate 6%. pncA coverage is not stated and the pyrazinamide result is 'no mutation detected'. What do you do?", "answer": "Ask for the per-gene coverage of pncA before accepting 'no mutation detected' as 'susceptible'. The overall numbers are good, but pncA is a small gene where resistance arises through many scattered loss-of-function mutations, so a local coverage hole would produce exactly this result. If pncA was well covered, the report is sound."}
```

## Take it away

- A pipeline always produces a result; only quality control decides whether the result means anything.
- Mean depth, breadth of coverage, mapping rate, species fraction and duplicate rate are the five numbers to look for.
- Breadth matters more than mean depth, because averages hide coverage holes in exactly the genes that decide treatment.
- Short-read variant calling reached at most 89.0% recall in a careful benchmark against long reads, with errors concentrated in low-uniqueness regions.
- Report quality metrics with the result, and define in advance what counts as a failed run.
- Spectrophotometric purity ratios are poor predictors of sequencing outcome for DNA extracted from liquid cultures.
- The metrics that reflect quality are library concentration, fragment size, mapping rate and median coverage.
- Extraction time and cost decide whether a workflow runs consistently, so they are part of quality too.

## Key terms

- **Breadth of coverage** — the fraction of the genome covered at or above a chosen depth.
- **Mapping rate** — the proportion of reads that align to the reference genome.
- **Duplicate reads** — multiple copies of the same original DNA fragment, created by amplification.
- **Trimming** — removing adapter sequence and low-quality bases from read ends.

## Further reading

- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Goig GA et al. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- Kohl TA et al. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Conceição EC et al. Evaluation of DNA extraction methods from clinical Mycobacterium tuberculosis primary liquid culture for whole-genome sequencing. *BMC Genomics* 2026. [PMID 42157084](https://pubmed.ncbi.nlm.nih.gov/42157084/) · [DOI](https://doi.org/10.1186/s12864-026-12812-w) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13352775/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Alshehri AA. Interpreting antimicrobial resistance from bacterial whole-genome sequencing: prediction tools, database fragmentation, analytical trade-offs, and harmonized reporting. *Front Microbiol* 2026. [PMID 42807760](https://pubmed.ncbi.nlm.nih.gov/42807760/) · [DOI](https://doi.org/10.3389/fmicb.2026.1849165)
