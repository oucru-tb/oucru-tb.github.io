# From spoligotyping and MIRU-VNTR to whole-genome sequencing

> Each method samples a different slice of the genome, and each has a ceiling you can calculate.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 04-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two patients attend the same clinic. Are their infections the same strain? Twenty-five years of molecular epidemiology have been attempts to answer that question with progressively better resolution, and the older methods are still in the literature you will read and the databases you will search.

## The concept

```media
{"items": [{"kind": "image", "src": "media/four-genotyping-methods.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13806609/", "title": "Four genotyping methods for M. tuberculosis and the part of the genome each one reads", "note": "(a) IS6110 RFLP reads the number and position of IS6110. (b) MIRU-VNTR counts repeats. (c) Spoligotyping reads spacers. (d) Whole-genome sequencing compares every position with the reference. The first three read only a tiny part of the genome.", "credit": "Valencia-Trujillo D et al., Pathogens 2026;15:1168, Figure 2. CC BY 4.0.", "w": 1400, "h": 917}]}
```

### IS6110 restriction fragment length polymorphism

The first widely used method. *IS6110* is an insertion sequence present in variable copy number, typically 1 to 25 copies, at variable positions in the genome. Cutting genomic DNA with a restriction enzyme and probing for *IS6110* gives a banding pattern.

- **Strength:** high discrimination for strains with many copies.
- **Weaknesses:** needs a large amount of DNA from a pure culture, takes weeks, the patterns are read by eye and are hard to compare between laboratories, and strains with few *IS6110* copies are poorly discriminated.

### Spoligotyping

Short for spacer oligonucleotide typing. The **direct repeat (DR) locus** contains identical repeats separated by unique spacers. Spoligotyping records which of 43 known spacers are present or absent, giving a 43-bit pattern that is easily written down, shared and compared.

- **Strength:** fast, cheap, works on non-viable material, and the binary code is trivially portable between laboratories.
- **Weakness:** low resolution. Many unrelated strains share a spoligotype, so it identifies families rather than transmission links. Beijing is a spoligotype family before it is anything else.

### MIRU-VNTR

Mycobacterial interspersed repetitive units, variable number tandem repeats. Counts the number of repeats at a set of loci, usually 24. The result is a string of digits, so again it is portable.

- **Strength:** better resolution than spoligotyping, and standardised internationally.
- **Weakness:** still insufficient for outbreak confirmation. Convergence happens, where unrelated strains acquire the same repeat count by chance.

Spoligotyping and MIRU-VNTR offer relatively good discrimination and reproducibility, which is why they became popular, but whole-genome sequencing provides resolution and analytical depth the earlier methods cannot ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)).

### Whole-genome sequencing

Reads the whole genome and compares strains by counting single nucleotide differences. Resolution is as fine as the data allow. It enables robust phylogenetic reconstruction and detailed outbreak investigation, and it gives drug-resistance prediction and lineage assignment from the same data.

| Method | Output | Resolution | Portable code |
| --- | --- | --- | --- |
| IS6110 RFLP | band pattern | high for high-copy strains | no |
| Spoligotyping | 43-bit pattern | low, family level | yes |
| MIRU-VNTR | 24 digits | moderate | yes |
| Whole-genome sequencing | SNP distance | highest | yes, as a sequence |

### Why the old methods still matter

- **Historical data.** Decades of surveillance exist only as spoligotypes and MIRU patterns. Comparing a current outbreak with the past often means working with them.
- **Naming.** Much terminology in use, including Beijing, Haarlem and the LAM family, comes from spoligotype databases, not from phylogenomics. The names persist even where the genomic classification differs.
- **Databases.** Resources such as SITVIT, developed over two decades at the Pasteur Institute of Guadeloupe, index large numbers of spoligotype and MIRU profiles and remain the way to place an old isolate in a global context ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)).

### How much resolution each method loses

Saying that the older methods have lower resolution is true but not enough. A review collects the specific numbers, and those numbers are what decide how an older paper should be read ([Valencia-Trujillo et al 2026](https://doi.org/10.3390/pathogens15111168)).

For spoligotyping, the correspondence with the phylogeny falls as the classification goes deeper. In an analysis of 24,661 publicly available genomes, 408 of 415 distinct 43-spacer spoligotypes, or 98.3 percent, were exclusive to a single major lineage. At the second, third and fourth sublineage levels, perfect concordance dropped to 72.3 percent, 69.4 percent and 65.3 percent. Using 68 spacers instead of 43 raised those figures to 88.0 percent, 86.3 percent and 84.2 percent, still short of complete concordance.

For MIRU-VNTR, the most memorable number comes from a direct comparison with sequencing on 245 strains. Taking a distance of fewer than 10 SNPs to the nearest neighbour as the criterion for recent transmission, the 24-locus MIRU profile reached 95 percent sensitivity but only 47 percent specificity, and 48 of 149 secondary cases inferred from MIRU clustering, or 32 percent, were false positives against the genome-based criterion. Discriminatory power is also uneven across lineages: in 535 Beijing strains, adding four hypervariable loci to the standard 24-locus panel raised the number of distinguishable types from 223 to 340 and cut the clustering rate from 58.3 percent to 36.6 percent.

For IS6110, the limit is the rate of change. Analyses of sequential samples put the mean time between IS6110 transposition events at 0.5 to 5 years, so an IS6110 fingerprint can change within a single transmission chain, or equally stay unchanged for years.

## See it in practice

A paper from 2011 reports an outbreak defined by an identical MIRU-VNTR pattern in 14 patients. You are asked whether this was really one outbreak.

Answer honestly: it is consistent with one outbreak but does not prove it. A 24-locus MIRU match is compatible with transmission and also with unrelated strains from the same circulating family. Sequencing the stored isolates would settle it; in their absence, the finding stands as a hypothesis, which is exactly how lesson 06-06 will frame what genomics can and cannot prove.

## Take it away

- IS6110 RFLP, spoligotyping and MIRU-VNTR each sample a small part of the genome, so each has a ceiling on resolution.
- Spoligotyping defines families, not transmission links, and gave us names such as Beijing that are still used.
- MIRU-VNTR improves on that and is standardised, but convergence means identical patterns do not prove transmission.
- Whole-genome sequencing compares the whole genome and supplies lineage and drug resistance from the same run.
- Older data and older names persist, so reading historical literature means knowing what each method could and could not distinguish.
- A 24-locus MIRU profile reaches 95 percent sensitivity but only 47 percent specificity against a 10 SNP criterion, so a MIRU cluster is a hypothesis, not a conclusion. Spoligotype agreement with the phylogeny also falls to about two thirds at sublineage level.

## Check yourself

```quiz
[
 {"q": "What does spoligotyping measure?", "options": ["The number of IS6110 copies in the genome", "The presence of 43 spacers in the direct repeat", "The repeat counts at 24 loci across the genome", "The number of SNPs between two whole genomes"], "answer": 1, "explain": "The result is a 43-bit pattern, easy to share but low resolution: it identifies families such as Beijing."},
 {"q": "Fourteen patients share an identical 24-locus MIRU-VNTR pattern. What can be concluded?", "options": ["An outbreak is proven, since 24-locus patterns are unique", "It fits an outbreak, but convergence means it is not proof", "The strains are unrelated, as shared patterns arise by chance", "Typing failed, since each patient must have a different pattern"], "answer": 1, "explain": "Sequencing the stored isolates would settle it. Without that, the finding is a hypothesis."},
 {"q": "Why is IS6110 RFLP little used now?", "options": ["It is too sensitive, so every strain looks different", "It needs much DNA, takes weeks and is hard to compare", "It works only for drug-resistant strains in culture", "It requires whole-genome sequencing to be done first"], "answer": 1, "explain": "It also discriminates poorly among strains with few IS6110 copies."},
 {"q": "Why do names such as Beijing and Haarlem persist?", "options": ["They are the official names of the genomic lineages", "They come from spoligotype databases and are still in use", "They describe the resistance pattern typical of each strain", "They are WHO names that every report is required to use"], "answer": 1, "explain": "Beijing is a spoligotype family first. Mapping it onto lineage 2 is a later, separate step."}
]
```

## Key terms

```flashcards
[
 {"front": "IS6110", "back": "An insertion sequence present in variable copy number in the M. tuberculosis genome. Its restriction pattern was the first widely used typing method."},
 {"front": "Spoligotyping", "back": "Typing by presence or absence of 43 spacers in the direct repeat locus. Fast and portable but low resolution: it identifies families, not transmission links."},
 {"front": "MIRU-VNTR", "back": "Typing by repeat counts at 24 standardised loci. Moderate resolution; identical patterns can arise by convergence in unrelated strains."},
 {"front": "Convergence", "back": "Unrelated strains independently arriving at the same typing pattern, which makes a match compatible with but not proof of transmission."},
 {"front": "SITVIT", "back": "A long-running database of spoligotype and MIRU-VNTR profiles, used to place historical isolates in a global context."}
]
```

## Further reading

- Couvin D et al. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017)
- Valencia-Trujillo D et al. Lineage Diversity in the Mycobacterium tuberculosis Complex: Implications for Transmission, Drug Resistance, Diagnostics and Genomic Surveillance. *Pathogens* 2026. [PMID 43093074](https://pubmed.ncbi.nlm.nih.gov/43093074/) · [DOI](https://doi.org/10.3390/pathogens15111168) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13806609/)
