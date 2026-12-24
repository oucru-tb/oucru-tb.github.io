# Sequencing technologies compared

> Two chemistries that fail at different things, which is why laboratories end up with both.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 02-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A reference laboratory is told it can buy one sequencer. The catalogue offers machines that differ by a factor of a hundred in price, by a factor of a thousand in output, and by a factor of ten in error rate. The brochures all say "whole genome sequencing". They are not describing the same thing.

Choosing badly is expensive in a way that is hard to undo, because the wrong machine fails quietly: it produces data, the pipeline runs, and the answers are subtly wrong.

## The concept

### Two chemistries, two failure modes

| | **Short reads** (Illumina and similar) | **Long reads** (Oxford Nanopore, PacBio) |
| --- | --- | --- |
| Read length | 100 to 300 bases | 10,000 to 100,000+ bases |
| Error rate per base | very low (~0.1%) | higher, and concentrated in homopolymers |
| Error type | substitutions, mostly | insertions and deletions, mostly |
| Cost per genome | low when batched | low per run, but runs are small |
| Time to answer | hours to days, batched | minutes to hours, one sample at a time |
| What it struggles with | repeats longer than the read | single-base accuracy in homopolymer runs |

The crucial point is that the two technologies **fail at different things**, so they are complementary rather than competing.

### Why read length matters for *M. tuberculosis*

The genome is 4.4 Mb and about 10% of it is repetitive: the PE/PPE gene families, IS*6110* copies, and various duplications. A 150-base read that falls entirely inside a repeat cannot be placed with confidence. A 20,000-base read that spans the repeat and lands in unique sequence on both sides can.

This is why short-read pipelines mask repetitive regions (see lesson 04-07) and long-read pipelines do not have to.

```media
{"items": [{"kind": "image", "src": "media/short-vs-long-read-coverage.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9932330/", "title": "How much of the M. tuberculosis genome is covered by short reads, long reads and both combined", "note": "Yellow is short reads, blue is long reads, red is the hybrid approach. In circular plot B, black marks show missing coverage. The short-read ring has the most, mainly in PE/PPE genes (red labels).", "credit": "Di Marco F et al., Front Microbiol 2023;14:1104456, Figure 2. CC BY 4.0.", "w": 1400, "h": 827}]}
```

### Why error profile matters

Resistance prediction turns on single bases. A substitution error that invents a *rpoB* mutation produces a false "rifampicin-resistant" report. An indel error inside a homopolymer in *katG* can produce a false frameshift, which also reads as resistance.

Short reads are much less likely to make substitution errors, which is why they remain the standard for drug-resistance prediction. Modern nanopore chemistries have narrowed the gap considerably, but the error profile still differs.

### Depth, not just length

**Depth of coverage** is how many reads cover each base on average. For *M. tuberculosis* most groups aim for at least 30 to 50-fold mean depth, with no large stretches below about 10-fold. Below that, you cannot distinguish a real minority variant from a sequencing error.

A long-read run with 15-fold coverage is worse for resistance calling than a short-read run with 60-fold coverage, however impressive the read lengths look.

```match
{"prompt": "Match the technology to the task it suits best", "pairs": [["Routine drug-resistance prediction from culture", "Short reads"], ["Resolving an IS6110 insertion site", "Long reads"], ["A closed, finished reference genome", "Long reads"], ["Detecting a 5% minority resistant subpopulation", "Short reads at high depth"]]}
```

### Culture or no culture

A third axis, which the brochures do not advertise, is whether the machine can work with the tiny amount of *M. tuberculosis* DNA in a clinical sample. Votintseva and colleagues extracted DNA directly from 40 smear-positive respiratory samples and obtained enough data for a susceptibility prediction in 24 of them (62%), with every prediction concordant with the reference laboratory phenotype. On a MinION, they reported identification and a pyrazinamide-resistance call in 7.5 hours from a combined sample.

That is a real result, and also a warning: 62% is not 100%, and all 40 samples were smear-positive. Lesson 04-02 deals with this properly.

### How far the two technologies agree

A hospital validation study ran both technologies in parallel on the same positive MGIT cultures, 264 in total, of which 240 had data from both ([Baker et al 2026](https://doi.org/10.1128/spectrum.01402-26)).

At the level of conclusions, the two almost coincide. Species identification agreed for 98.3 percent of samples across 21 species. Across 42 tuberculosis genomes, lineage assignment agreed completely. The cross-platform SNP distance averaged 0.3, with 81 percent of samples identical and a maximum difference of 7 positions.

For the questions "what species is this, which lineage, is it close to that other isolate", the choice of technology barely changes the answer.

**The differences lie elsewhere.** The same study found a systematic error on the nanopore side, discussed in lesson 07-02, and a more consequential practical difference: DNA yield. With the older extraction protocol, 66 percent of samples fell below the DNA input needed for PCR-free library preparation; the optimised protocol raised the median concentration from about 0.5 to 12.4 nanograms per microlitre.

**What this means when choosing an instrument.** What decides feasibility is usually not the sequencing chemistry but the steps before it: DNA extraction, how much DNA is recovered, and the time from a positive culture to a result. In this study species identification was available within 6 hours for 98.3 percent of samples, and that figure is what changes how a laboratory works.

### A fourth axis: how much target DNA a method needs

Working directly on specimens, the decisive parameter is not read length but the minimum amount of tuberculosis DNA required. A study running two approaches in parallel on the same 96 sputum samples measured two clearly different thresholds: targeted sequencing works from about 10 genome copies, while direct whole-genome sequencing needs about 100 ([Iannucci et al 2026](https://doi.org/10.1186/s13073-026-01726-7)). That ten-fold gap decides what share of patients can be tested at all, and it appears on no instrument specification sheet. Lesson 04-11 examines the trade-off in detail.

## See it in practice

- **Ask what the laboratory will actually sequence.** Cultures only, or direct samples too? That single answer narrows the choice more than any specification.
- **Count batching, not list price.** A short-read run is cheap per genome only if you can fill it. A laboratory doing four isolates a week will wait a month to fill a flow cell, or pay for mostly empty runs.
- **Ask about service, not chemistry.** In many settings the binding constraint is reagent importation, cold chain and a technician who can fix the machine, not base-calling accuracy.
- **Read the depth, every time.** A report that does not state mean depth and the fraction of the genome covered is not interpretable.
- **Do not let "long reads" mean "better".** For drug resistance from culture, in 2026, short reads at adequate depth remain the workhorse.

```reveal
{"prompt": "A colleague says a new nanopore run gave 98 kb average read length and a clean assembly, so the laboratory should switch from Illumina for routine resistance reporting. What would you ask first?", "answer": "What was the mean depth of coverage, and what is the indel error rate in homopolymers for this chemistry and base-caller? Assembly contiguity says nothing about per-base accuracy, and resistance prediction depends on single bases. Ask too how many isolates were run and whether the resistance calls were compared with phenotypic results."}
```

## Take it away

- Short reads and long reads fail at different things: short reads cannot span repeats, long reads make more indel errors in homopolymers.
- About 10% of the *M. tuberculosis* genome is repetitive, which is why short-read pipelines mask regions that long reads can resolve.
- Depth of coverage, usually 30 to 50-fold or more, matters as much as read length for calling resistance.
- Direct-from-sample sequencing is possible but incomplete: in the Oxford study, 24 of 40 smear-positive samples (62%) yielded a full susceptibility prediction.
- The right machine depends on sample throughput, supply chain and maintenance at least as much as on chemistry.
- Across 240 cultures with data from both technologies, species identification agreed in 98.3 percent and the mean cross-platform SNP distance was 0.3.
- What usually decides feasibility is DNA extraction and turnaround time rather than the sequencing chemistry.

## Key terms

- **Read** — one continuous stretch of sequence produced by the machine.
- **Depth of coverage** — how many reads span a given base.
- **Homopolymer** — a run of the same base, such as GGGGGG, where length is hard to measure.
- **Base-caller** — the software that converts raw signal into letters; on nanopore it is updated often and changes accuracy.

## Further reading

- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Votintseva AA et al. Same-day diagnostic and surveillance data for tuberculosis via whole-genome sequencing of direct respiratory samples. *J Clin Microbiol* 2017. [PMID 28275074](https://pubmed.ncbi.nlm.nih.gov/28275074/) · [DOI](https://doi.org/10.1128/JCM.02483-16)
- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Phelan JE et al. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019. [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Baker CS et al. Validation of an optimized Oxford Nanopore sequencing workflow versus Illumina for mycobacteria from primary MGIT culture. *Microbiol Spectr* 2026. [PMID 42622428](https://pubmed.ncbi.nlm.nih.gov/42622428/) · [DOI](https://doi.org/10.1128/spectrum.01402-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13689354/)
- Iannucci I et al. Towards culture-free sequencing of Mycobacterium tuberculosis: evaluating new targeted and whole-genome approaches for genotyping and drug resistance profiling. *Genome Med* 2026. [PMID 42482138](https://pubmed.ncbi.nlm.nih.gov/42482138/) · [DOI](https://doi.org/10.1186/s13073-026-01726-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13670635/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Wang M. Nanopore Sequencing in Mycobacterial Diagnostics: Clinical and Laboratory Roles of mNGS and tNGS. *Diagnostics (Basel)* 2026. [PMID 42351509](https://pubmed.ncbi.nlm.nih.gov/42351509/) · [DOI](https://doi.org/10.3390/diagnostics16121850)
- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093)
