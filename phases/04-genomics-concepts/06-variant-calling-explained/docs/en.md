# Variant calling explained

> Millions of decisions under uncertainty, every one of them a trade between missing and inventing.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-05
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A variant caller looks at a column of bases and decides whether the isolate differs from the reference at that position. It is a decision under uncertainty, made millions of times, with no human looking at any individual case.

Every setting in that decision is a trade between missing real mutations and inventing ones that are not there. There is no setting that avoids both.

## The concept

### What the caller sees

At each position the caller has: the reference base, the bases observed in each read, the base quality of each, the mapping quality of each read, and how many reads there are.

```
Position 761,155    Reference: C
Reads:  C C C C C C C C C C C C C C C C C C C C      → no variant
Reads:  T T T T T T T T T T T T T T T T T T T T      → fixed variant, C→T
Reads:  C C C C C T T C C C T C C C C C T C C C      → 25% T; a judgement call
```

The first two are easy. Everything interesting is the third case.

### The three numbers that decide a call

| Number | What it is | Typical requirement |
| --- | --- | --- |
| **Depth** | reads covering the position | at least 10, often 20 |
| **Alternate allele fraction** | proportion of reads carrying the non-reference base | ≥ 75% for a fixed call; 10 to 75% flagged as mixed |
| **Base and mapping quality** | confidence in the letters and in the placement | base quality ≥ 20 to 30, mapping quality ≥ 30 to 40 |

A caller that reports a variant at 5-fold depth is making a claim it cannot support: five reads, one of which is wrong, gives 20% alternate fraction from pure sequencing error.

### Substitutions, insertions and deletions are not equally reliable

- **SNPs (single nucleotide polymorphisms)** are the most reliable call from short reads.
- **Small insertions and deletions (indels)** are harder, because the aligner has to decide where to place the gap, and two correct aligners can place the same gap differently.
- **Large deletions** are usually detected by absence of coverage rather than by the variant caller.
- **Structural variants** (inversions, duplications, large insertions such as a new IS*6110* copy) are largely invisible to short-read mapping.

This asymmetry matters clinically. *katG* resistance often arises by frameshift or deletion, and those are exactly the variants short reads call least reliably.

```media
{"items": [{"kind": "image", "src": "media/variant-callers-depth.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10446864/", "title": "Recall (blue) and precision (orange) of eight variant callers by read depth, on simulated M. tuberculosis data", "note": "Row a is SNPs, row b insertions, row c deletions. For SNPs almost every tool is near perfect once depth is adequate. For insertions and deletions, some tools still miss many even at high depth.", "credit": "Seah YM et al., J Clin Microbiol 2023;61:e0184222, Figure 4. CC BY 4.0.", "w": 768, "h": 364}]}
```

### Fixed, mixed, and the grey zone

A **fixed** variant is present in essentially all the bacteria sequenced. A **mixed** call means some carry it and some do not: real biological heterogeneity, or contamination, or index hopping, or an alignment artefact. Lesson 04-08 deals with telling these apart.

The cut-offs are conventions, not facts of nature. A laboratory that calls fixed at ≥ 90% and one that calls fixed at ≥ 75% will disagree about real samples, and both can be right about the data.

### How accurate is it, really

Measured against long-read data on 36 clinical isolates, short-read variant calling achieved at best **89.0% recall and at least 98.5% precision** across the parameters tested. Tuning mapping quality to ≥ 40 gave 85.8% recall at 99.1% precision.

So roughly one true variant in seven to eight is missed, even in careful hands. For resistance prediction this is tolerable because resistance mutations concentrate in well-mapped genes; for an exhaustive search of a genome it is not.

```calc
snp
```

### Where analysis pipelines differ

No pipeline is accepted as the gold standard for the *M. tuberculosis* complex ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)). Beyond thresholds for depth and allele fraction, pipelines differ in steps that are rarely mentioned:

- **Duplicate removal.** This can have a large effect on the variants found and on allele fractions.
- **Local realignment around indels.** This reduces false-positive SNPs caused by mapping artefacts, but is rarely used in tuberculosis pipelines.
- **Detection limit for minority populations.** Proposed limits range from 10% to 75% and depend strongly on depth.

Tuberculosis genomes have little diversity and accumulate mutations slowly. A few falsely called SNPs can therefore change a conclusion about transmission, or cause a relapse to be labelled a reinfection.

### How much a variant-calling pipeline misses

The accuracy figures published for a pipeline depend on how the test dataset was built. A recent study shows how large that dependence is ([Le Meur et al 2026](https://doi.org/10.1099/mgen.0.001829)).

**The old way of testing is too easy.** The common approach takes the reference genome, inserts a few hundred substitutions and a few dozen indels, and generates simulated reads from it. An artificial genome of this kind aligns perfectly to the reference, because it contains no structural variation. Run three popular pipelines on such data and mean precision is 1.0 with recall between 96.8 and 99.5 percent.

**Real strains do not look like that.** The authors wrote a tool that builds artificial genomes carrying the structural variation actually seen in clinical strains: movement of IS*6110* elements, three deletions, stretches of sequence present in ancestral genomes but absent from the reference, and a 150 kilobase duplication. The mean distance between such an artificial genome and the reference is then 0.56 percent, close to the 0.5 percent measured for natural genomes.

**Run the same three pipelines on the more realistic genomes and recall drops clearly.** Mean recall across the three is 90.1 percent: 89.8 percent for TB-Profiler, 91.3 percent for MTBseq and 91.9 percent for Genotube. Roughly one in ten true variants goes unreported. Precision stays very high: about 3 false positives per 600 true variants.

**The missed variants are not spread evenly.** They cluster in duplicated regions and on either side of sequence that is present in the sample but absent from the reference. This is the mechanism described in lesson 04-05: when reads carry sequence the reference lacks, the aligner places them wrongly, and the variant caller never sees what it should have seen.

The study adds one notable result about benchmark studies themselves: even the tools that align two complete genomes to each other, used in other benchmarks to define what counts as a true variant, miss up to 7.5 percent of the variants.

The point for anyone reading a benchmark paper: ask how the gold standard was built before trusting the recall figure.

## See it in practice

- **Read the depth and the allele fraction, not just the variant.** "*rpoB* S450L detected" means something different at 60 reads and 95% than at 11 reads and 38%.
- **Treat indels in resistance genes with extra caution,** and confirm clinically important ones by an independent method where the result changes treatment.
- **Fix your thresholds in advance and write them down.** Choosing thresholds after seeing the result is how laboratories produce findings they cannot reproduce.
- **A variant absent because of no coverage is not a variant absent.** The report should distinguish "wild type" from "not assessable".
- **When two pipelines disagree, compare the pile-ups, not the variant lists.** The disagreement is almost always a threshold, not a biological difference.

```case
{"title": "Interpreting one call", "start": "s1", "steps": {"s1": {"text": "A report lists rpoB S450L. The detail page shows depth 14, alternate allele fraction 36%, mean genome depth 55-fold. The patient has not been treated before.", "choices": [{"label": "Report rifampicin resistance", "next": "s2"}, {"label": "Report a possible mixed call and request confirmation", "next": "s3"}, {"label": "Ignore it; the fraction is below 50%", "next": "s4"}]}, "s2": {"text": "Too confident. Depth 14 at a position where the genome averages 55-fold is itself a warning sign, and 36% is squarely in the grey zone where contamination and index hopping live.", "choices": [{"label": "Reconsider", "next": "s3"}]}, "s3": {"text": "Right. Check which samples shared the flow cell, check the contaminant fraction, and confirm with a phenotypic test or a targeted assay. If it is real heteroresistance, it is clinically important and must not be dismissed.", "end": true}, "s4": {"text": "Dangerous. A genuine minority resistant population is exactly how rifampicin resistance emerges, and dismissing it because it is under half the reads is how a treatable case becomes an MDR case.", "choices": [{"label": "Reconsider", "next": "s3"}]}}}
```

## Take it away

- Variant calling is a decision under uncertainty governed by depth, alternate allele fraction, and base and mapping quality.
- SNPs are called reliably; indels less so; structural variants barely at all with short reads.
- *katG* resistance often arises by frameshift or deletion, which are the hardest variants for short reads.
- Short-read calling reaches at best about 89% recall with over 98.5% precision, so roughly one true variant in seven or eight is missed.
- "No variant detected" and "position not assessable" are different statements and must be reported differently.
- On artificial genomes carrying only substitutions, three popular pipelines reach 96.8 to 99.5 percent recall; on artificial genomes that also carry structural variation, mean recall falls to 90.1 percent.
- The missed variants cluster in duplicated regions and beside sequence absent from the reference, rather than being spread evenly.

## Key terms

- **Variant caller** — software that decides, position by position, whether the sample differs from the reference.
- **Alternate allele fraction** — the proportion of reads carrying the non-reference base.
- **Fixed versus mixed** — whether a variant is present in essentially all the bacteria sequenced, or only some.
- **Indel** — a small insertion or deletion.

## Further reading

- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Walker TM et al. Whole-genome sequencing for prediction of Mycobacterium tuberculosis drug susceptibility and resistance: a retrospective cohort study. *Lancet Infect Dis* 2015 (correction *Lancet Infect Dis* 2018;18:21). [PMID 26116186](https://pubmed.ncbi.nlm.nih.gov/26116186/) · [DOI](https://doi.org/10.1016/S1473-3099(15)00062-6)
- Nimmo C et al. Dynamics of within-host Mycobacterium tuberculosis diversity and heteroresistance during treatment. *EBioMedicine* 2020 (correction *EBioMedicine* 2021;66:103295). [PMID 32361247](https://pubmed.ncbi.nlm.nih.gov/32361247/) · [DOI](https://doi.org/10.1016/j.ebiom.2020.102747)
- Le Meur A et al. Maketube: improving the benchmark of variant calling in clonal bacteria using realistic in silico genomes, the case of Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 43152855](https://pubmed.ncbi.nlm.nih.gov/43152855/) · [DOI](https://doi.org/10.1099/mgen.0.001829) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847011/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Alshehri AA. Interpreting antimicrobial resistance from bacterial whole-genome sequencing: prediction tools, database fragmentation, analytical trade-offs, and harmonized reporting. *Front Microbiol* 2026. [PMID 42807760](https://pubmed.ncbi.nlm.nih.gov/42807760/) · [DOI](https://doi.org/10.3389/fmicb.2026.1849165) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13617433/)
- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13463831/)
