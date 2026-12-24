# Why repetitive regions are masked

> Every pipeline quietly throws away part of the genome. Two-thirds of it did not need to go.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-05
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Open any *M. tuberculosis* analysis pipeline and you will find a file listing genome coordinates to be ignored. Typically 150 to 300 kilobases, around 3 to 7% of the genome, is discarded before analysis. Some reviews put the share at about 10% ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)).

Nobody explains this in the report. The clinician sees a resistance profile; the masked list is buried in a configuration file. Understanding what is in it, and why, is part of understanding what a genomic report can and cannot say.

## The concept

### What gets masked, and why

| Region | Why it is problematic |
| --- | --- |
| **PE and PPE gene families** | ~168 genes, ~10% of the coding capacity, highly repetitive and GC-rich; reads map ambiguously |
| **IS*6110* and other insertion sequences** | Present in multiple near-identical copies; a read from one maps equally well to all |
| **Repetitive and duplicated regions** | Same problem, different cause |
| **Phage-derived and mobile elements** | Variable presence between strains |

The common thread is **non-uniqueness**. If a 150-base read matches equally well in two places, the aligner must either guess or give it a low mapping quality. Either way the variant calls in that region are unreliable.

### Why this is a real cost, not a free precaution

Masking looks conservative, and in one sense it is. But information discarded is information lost, and some of it matters.

- **PE/PPE genes are not junk.** PE_PGRS and PPE proteins are surface-exposed, interact with the host immune system, and some are vaccine candidates. Masking them means no genomic work on them.
- **Some resistance-associated regions sit near repeats.** The *rrs* and *rrl* ribosomal genes and the region around *eis* are examples where a careless mask can remove relevant positions.
- **Transmission signals get weaker.** Fewer informative positions means less power to separate two closely related isolates.

Marin and colleagues measured the cost precisely. Masking repetitive content at mapping quality ≥ 40 gave recall 70.2% and precision 99.6%; **not** masking, at the same mapping quality, gave recall 85.8% and precision 99.1%.

That is a loss of about 15 percentage points of recall to gain half a point of precision.

### The important finding: most masked positions are fine

The same work showed that **68% of the positions typically excluded from *M. tuberculosis* analysis are in fact called accurately by Illumina short reads**, including 52 of the 168 PE/PPE genes (34.5%).

So the standard masks are far too blunt. They were drawn conservatively, gene family by gene family, rather than position by position against a truth set. Marin and colleagues published a refined list of genuinely low-confidence regions, which overlap with structural variation, low sequence uniqueness and low coverage.

```media
{"items": [{"kind": "image", "src": "media/pe-ppe-analyzable.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12542625/", "title": "The parts of 168 PE and PPE genes that short reads can analyse", "note": "Blue (PE) and red (PPE) are reliable regions; white is unreliable. Many genes are almost fully coloured, so masking the whole family discards positions that could be read. Plot B shows the analysable share of each gene.", "credit": "Gan M et al., mSystems 2025;10:e0089825, Figure 1. CC BY 4.0.", "w": 766, "h": 752}]}
```

```match
{"prompt": "Match the goal to the sensible masking policy", "pairs": [["Transmission cluster analysis, where one false SNP breaks a link", "Mask conservatively; precision matters most"], ["Searching for a novel resistance mechanism", "Mask minimally; you cannot find what you discard"], ["Routine resistance report using a fixed catalogue", "Mask per the catalogue's own definition"], ["Studying PE/PPE antigen diversity", "Do not mask; use long reads"]]}
```

### Masking is a choice that must be declared

Two laboratories with the same data, the same reference and different masks will produce different SNP counts. Neither is wrong. But a SNP distance is meaningless unless both sides used the same mask, which is why the WHO and consensus standards insist that pipelines publish their masked-region list.

If you are comparing your isolates with a public dataset, you must apply the same mask to both, or the comparison is not a comparison.

### Measuring what masking removes, using complete genomes

The only way to learn what the masked regions contain is to resequence the same strains with technology that reads through repeats. One study did exactly that for 216 clinical isolates collected in 2016 in the Valencia Region of Spain, assembling each into a complete genome from long-read data and comparing it with short-read data from the same isolate ([García-Marín et al 2026](https://doi.org/10.1038/s41467-026-73869-5)).

**How much information is lost.** Comparing isolates pairwise, complete genomes yield a median of **312 additional differing positions per pair** relative to short-read mapping. Of those additional positions, 88 percent lie in regions the short-read pipeline discarded. Across the dataset, 20 percent of polymorphic sites sit in regions that are never assessed.

**What is lost is not noise.** The authors identify 94 high-diversity regions, 60 percent of them inside masked segments, with the PE/PPE family dominant. Estimating the evolutionary rate of lineage 4 from complete genomes gives a figure **1.44-fold higher** than the short-read estimate; after removing gene conversion events it is still 1.25-fold higher.

**At short distances the effect is uneven.** Among 52 pairs separated by at most 20 positions on short-read data, 70 percent gained variation with complete genomes. But 12 of 14 pairs at zero distance stayed at zero. In other words, the conclusion that two isolates are identical is generally reliable from short reads, while distances around 5 or 10 are less stable, since roughly half the pairs at those thresholds gain variation.

**The practical conclusion matches the point above.** The authors show that masking individual positions is worth more than masking whole regions, and that a reference close to the isolates under analysis sharply reduces false calls. A mask drawn by gene family is a blunt instrument; it is safe for resistance reporting but costs resolution on exactly the questions that need it most.

## See it in practice

- **Find out what your pipeline masks.** It is a file; read it. If you cannot find it, you cannot interpret your own results.
- **Never compare SNP distances across pipelines without checking the masks match.** This is the most common invisible error in transmission analysis.
- **Match the mask to the question.** A conservative mask for transmission, a minimal mask for discovery.
- **Do not accept a mask drawn by gene family as final.** Two-thirds of the usually excluded positions are callable; if your question depends on them, use a position-level mask.
- **Use long reads when the question is in the masked region.** That is what long reads are for.

```reveal
{"prompt": "A reviewer asks why your paper reports 7 SNPs between two isolates while a public database reports 23 for the same pair. Both used H37Rv. What is the explanation and how do you answer?", "answer": "Almost certainly different masked-region lists, and possibly different mapping-quality thresholds. Re-run both isolates through a single pipeline with one declared mask, report that number, and state the mask and threshold explicitly in the methods. A SNP distance is only comparable within one pipeline configuration."}
```

## Take it away

- Pipelines routinely discard 3 to 7% of the genome, mostly PE/PPE families, IS*6110* copies and other repeats, because reads there cannot be placed uniquely.
- Masking buys precision at a substantial cost in recall: 70.2% versus 85.8% recall in benchmark data, for 99.6% versus 99.1% precision.
- About 68% of the usually excluded positions, including 52 of 168 PE/PPE genes, are in fact called accurately by short reads.
- SNP distances are only comparable between analyses that used the same mask and the same mapping-quality threshold.
- Match the mask to the question: conservative for transmission, minimal for discovery, long reads when the answer lies inside the mask.
- Complete genomes of 216 isolates add a median of 312 differing positions per pair, 88 percent of them in regions the short-read pipeline discarded.
- A zero distance from short-read data generally holds, while at 5 or 10 positions about half the pairs change once complete genomes are used.

## Key terms

- **Masking** — excluding defined genome coordinates from analysis before calling variants.
- **PE/PPE** — two large families of repetitive, GC-rich, surface-associated genes unique to mycobacteria.
- **Sequence uniqueness** — whether a short stretch of sequence occurs only once in the genome.
- **Truth set** — a set of variants known to be correct, used to measure a method's accuracy.

## Further reading

- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Kohl TA et al. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Goig GA et al. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- García-Marín AM et al. Complete genomes reveal a refined map of Mycobacterium tuberculosis genetic diversity across evolutionary scales. *Nat Commun* 2026. [PMID 42251028](https://pubmed.ncbi.nlm.nih.gov/42251028/) · [DOI](https://doi.org/10.1038/s41467-026-73869-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13396471/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Negrete-Paz AM et al. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/)
- Zhang Z et al. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects for tuberculosis control. *Front Immunol* 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/) · [DOI](https://doi.org/10.3389/fimmu.2025.1606311) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209268/)
