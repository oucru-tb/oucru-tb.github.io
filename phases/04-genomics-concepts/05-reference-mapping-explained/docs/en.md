# Reference mapping explained

> Everything in the world is compared with one 1905 laboratory strain. That has consequences.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Sequencing produces millions of short fragments in random order, from a genome that has already been destroyed. Reconstructing a usable answer requires deciding, for each fragment, where in the genome it came from.

There are two ways to do this: compare each read with a known genome (**mapping**), or piece the reads together from scratch (**assembly**). For *M. tuberculosis* almost all clinical work uses mapping, and the reasons are worth understanding, because they are also the reasons mapping fails.

## The concept

### What mapping actually does

The reference genome H37Rv is 4,411,532 bases of known sequence. Mapping takes each read and finds the place in that sequence where it fits best, allowing for a few mismatches and small gaps.

Each alignment comes with a **mapping quality** score, which answers a different question from alignment quality. Alignment quality asks "how well does this read match here?". Mapping quality asks "how confident am I that *here* is the right place, rather than somewhere else?".

A read that matches perfectly in three different places has excellent alignment quality and terrible mapping quality. This distinction does most of the work in *M. tuberculosis* analysis, because of the repetitive regions.

```media
{"items": [{"kind": "image", "src": "media/mapping-signatures.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9545713/", "title": "Reads mapped to a reference genome, and the signature each variant type leaves", "note": "Blue is the reference genome, orange is the sample, and arrows are read pairs. A deletion, inversion or duplication in the sample changes the distance or direction of the pairs. The figure was drawn for the human genome, but the principle is the same.", "credit": "Zverinova S and Guryev V, Hum Mutat 2022;43:976-985, Figure 2. CC BY 4.0.", "w": 667, "h": 860}]}
```

### Why mapping and not assembly

| | **Mapping** | **De novo assembly** |
| --- | --- | --- |
| Needs a reference | yes | no |
| Finds novel sequence | no | yes |
| Handles repeats | poorly with short reads | poorly with short reads, well with long |
| Coordinates | directly comparable between samples | need extra work to compare |
| Standard for clinical TB | yes | no |

The decisive advantage is the last one. Because every isolate is mapped to the same reference, position 761,155 means the same thing in every sample, which is what makes a shared mutation catalogue and SNP-distance comparison possible at all.

### The reference is not a neutral yardstick

H37Rv is a laboratory strain from lineage 4, isolated in 1905 and sequenced in 1998. Every isolate in the world is compared against it.

This creates **reference bias**: reads carrying a variant match the reference less well than reads carrying the reference allele, so at a variant site the variant reads are slightly more likely to be discarded. The effect is small for single substitutions and substantial for insertions and deletions.

It is also why lineage 4 isolates map marginally better than lineage 1 or lineage 5 and 6 isolates, which are more divergent from H37Rv. Marin and colleagues documented how divergence from the reference reduces recall.

```order
{"prompt": "Put the mapping workflow in order", "items": ["Index the reference genome", "Align each read to its best position", "Assign a mapping quality to each alignment", "Sort alignments by genome position", "Mark duplicate reads", "Produce a pile-up of bases at each position"]}
```

### Mapping quality is the main tuning knob

Marin and colleagues tested this directly. Raising the mapping-quality threshold is the single change that best trades recall against precision:

- **Mapping quality ≥ 40, no extra masking:** recall 85.8%, precision 99.1%.
- **Mapping quality ≥ 40, plus masking repetitive regions:** recall 70.2%, precision 99.6%.

In other words, masking buys a little precision at a large cost in recall. That is a defensible choice for transmission analysis, where a false SNP breaks a cluster, and a questionable one for resistance, where a missed mutation means a missed resistant case.

### Pile-up: what the variant caller sees

After mapping, the data is reorganised from "a list of reads" into "a column of bases at every genome position". That column is the pile-up, and it is all the variant caller works with. At position 761,155 it might look like:

```
Reference: C
Reads:     C C C C T C C C C C C C C C T ...
```

Everything in lesson 04-06 is about what to conclude from such a column.

### When the reference belongs to a different lineage from your strains

The section above states that reference bias exists. A recent study measured how large it is for lineage 2, the Beijing lineage that predominates in East Asia and Viet Nam ([Chen et al 2026](https://doi.org/10.1099/mgen.0.001688)).

The authors assembled the complete genome of a drug-susceptible clinical Beijing strain. Against H37Rv it differs at **2,277 substitutions, 373 insertions or deletions and 219 structural variants**, concentrated in the PE/PPE families and in metabolic pathways. A 9.2 kilobase deletion is present in about 90 percent of publicly available complete lineage 2 genomes, so this is a feature of the lineage rather than of one strain.

The authors then took 3,359 lineage 2 isolates and ran **the same pipeline twice**, once mapping to H37Rv and once to the newly assembled Beijing genome. The difference:

| | Mapped to H37Rv | Mapped to the Beijing strain |
| --- | --- | --- |
| Median read alignment rate | 98.72% | 99.52% |
| Median genome coverage | 98.50% | 99.73% |
| Transmission clusters at a 5 SNP threshold | 285 | 273 |
| Share of isolates in a cluster at 50 SNPs | 56.4% | 53.1% |

**The direction of the difference is what matters.** Using a reference from another lineage creates spurious differences in lineage 2 specific regions, but those spurious calls are shared across many lineage 2 isolates, so they do not push isolates apart; they make pairs look more alike than they are. The consequence is that **transmission clusters are overestimated**, and the gap between the two approaches widens as the threshold is relaxed.

The authors state their own limits: a single lineage 2 strain served as the reference, so some differences may belong to a sublineage rather than to lineage 2 as a whole, and the lineage-specific regions found were not functionally validated. The practical conclusion is correspondingly bounded: for resistance prediction H37Rv remains suitable, since the relevant genes sit in the conserved core; for transmission analysis where lineage 2 predominates, the choice of reference is a consequential decision and should be recorded.

## See it in practice

- **Always ask which reference and which version.** H37Rv has several accessions with small differences in annotation. A report that does not name its reference cannot be reproduced.
- **Record the mapping-quality threshold.** It is the single parameter that most changes the results, and it is almost never stated in clinical reports.
- **Expect lower recall for distant lineages.** An isolate from lineage 5 or 6 will map slightly worse than a lineage 4 isolate, through no fault of the sample.
- **Do not assemble for routine clinical use.** Assembly is the right tool for a new reference genome or an unusual structural question, not for a resistance report.
- **Keep the aligned file, not only the variant list.** When a result is questioned, the pile-up answers the question and the variant list does not.

```reveal
{"prompt": "Two laboratories sequence the same isolate and report SNP counts that differ by 30. Both used H37Rv. What is the most likely cause, assuming both runs passed quality control?", "answer": "Different masking and mapping-quality settings. Masking repetitive regions drops recall from about 86% to about 70% in benchmark data, which on a whole genome easily amounts to tens of positions. Compare the two pipelines' masked-region lists and mapping-quality thresholds before suspecting a laboratory error."}
```

## Take it away

- Mapping places each read on a known reference; assembly rebuilds the genome without one. Clinical TB work uses mapping, because shared coordinates make shared catalogues possible.
- Mapping quality answers "is this the right place?", which is a different question from "does this read match well here?".
- H37Rv is a lineage 4 strain from 1905, and comparing everything to it introduces reference bias, strongest for indels and for distant lineages.
- Raising the mapping-quality threshold to 40 gives about 85.8% recall at 99.1% precision; adding masking gives 70.2% recall at 99.6% precision.
- The reference, the mapping-quality threshold and the masked regions should be stated with every result.
- A lineage 2 Beijing strain differs from H37Rv at 2,277 substitutions, 373 indels and 219 structural variants.
- Running the same pipeline over 3,359 lineage 2 isolates, mapping to H37Rv gave 285 transmission clusters at a 5 SNP threshold against 273 with a same-lineage reference.
- A reference from another lineage overestimates transmission clusters, but does not affect resistance prediction, whose genes lie in the conserved core.

## Key terms

- **Reference genome** — the known sequence against which reads are placed; for *M. tuberculosis*, H37Rv.
- **Mapping quality** — confidence that a read was placed at the correct position.
- **Reference bias** — the tendency to under-call variants because variant-carrying reads align less well.
- **Pile-up** — the column of bases observed at one genome position across all reads.

## Further reading

- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Kohl TA et al. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Walker TM et al. Whole-genome sequencing for prediction of Mycobacterium tuberculosis drug susceptibility and resistance: a retrospective cohort study. *Lancet Infect Dis* 2015 (correction *Lancet Infect Dis* 2018;18:21). [PMID 26116186](https://pubmed.ncbi.nlm.nih.gov/26116186/) · [DOI](https://doi.org/10.1016/S1473-3099(15)00062-6)
- Chen H et al. Hybrid sequencing reveals incompleteness of the H37Rv reference genome and highlights lineage-specific genomic divergence in Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 42224013](https://pubmed.ncbi.nlm.nih.gov/42224013/) · [DOI](https://doi.org/10.1099/mgen.0.001688) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225438/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Negrete-Paz AM et al. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567)
