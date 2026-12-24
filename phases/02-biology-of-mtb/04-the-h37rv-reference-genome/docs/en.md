# The H37Rv reference genome

> Every mutation you read about is an address in one hundred-year-old strain.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Genome
**Prerequisites:** 02-01
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every mutation you will ever read about in TB is written against one yardstick: `katG S315T`, `rpoB S450L`, position 2155168. Those coordinates mean nothing without the reference. If you do not know what H37Rv is, and what it is not, the numbers on a report are just digits.

## The concept

**H37Rv** is a laboratory strain of *M. tuberculosis*, isolated from a patient in 1905 and kept virulent (the "Rv" means virulent; its sibling H37Ra is attenuated). Its genome was published in 1998. The current reference sequence, NC_000962.3, is **4,411,532 base pairs** long; the 1998 paper reported 4,411,529. The genome has around 4,000 genes, high guanine and cytosine content, and a single circular chromosome with no plasmid.

Three things make it the reference:

1. **It came first,** so the literature of the last quarter-century is written in its coordinates.
2. **It is a single, closed, high-quality sequence,** not a draft assembly.
3. **Everyone agreed to keep using it,** which matters more than any property of the strain itself.

Gene names follow the pattern **Rv** plus a number ordered along the chromosome: `Rv0667` is *rpoB*, `Rv1908c` is *katG*. A trailing **c** means the gene is read on the complementary strand.

```calc
snp-distance
```

### What H37Rv is not

- **It is not a typical clinical strain.** It belongs to lineage 4 and has been passaged in laboratories for a century. Clinical isolates carry genes it lacks and lack genes it carries.
- **It is not the ancestor.** The MTBC root sits elsewhere on the tree; H37Rv is one leaf that happens to be well described.
- **It is not complete as a map of a patient's bacterium.** Reads that do not map to H37Rv are discarded by many pipelines, so strain-specific content can vanish silently.

This last point matters at the bench. A deletion in a clinical strain shows up as a region with no coverage. An insertion that H37Rv does not have shows up as nothing at all, unless the pipeline assembles unmapped reads.

```media
{"items": [{"kind": "image", "src": "media/h37rv-new-reference.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9673877/", "title": "Ten regions that differ between the H37Rv reference and a new assembly of the same strain", "note": "The authors resequenced H37Rv with long reads and found ten regions that differ from the reference in use. Even a reference genome can be missing sequence.", "credit": "Chitale P et al., Nat Commun 2022;13:7068, Figure 2. CC BY 4.0.", "w": 742, "h": 1020}]}
```

### Beyond one reference: the pangenome

If H37Rv is one genome, the **pangenome** is the whole gene repertoire of every sequenced strain of the species. A 2025 review sets out what is known and, just as usefully, what is still argued about.

The core genome, meaning genes present in essentially every strain, has been estimated at anywhere from **1,166 to 3,767 genes**. That is a threefold spread for the same organism. The review traces the spread not to biology but to method: different pipelines (Roary, BPGA, Panaroo), different thresholds for calling a gene core (present in 95% of strains, or in 100%), and different sets of strains.

The same methodological split drives the argument over whether the pangenome is open, meaning new genes keep appearing as more strains are sequenced, or closed. Treat a published core-genome number as a statement about a pipeline and a dataset, not a property of *M. tuberculosis*.

Why this matters at the bench. A pipeline that maps everything to H37Rv and discards the rest can only ever see the part of a clinical strain that H37Rv also has. Pangenome methods are the systematic version of the advice above: find out where the unmapped reads went.

*Source: Negrete-Paz AM et al. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/)*

### What resequencing H37Rv itself revealed

One group regrew a laboratory stock of H37Rv held in China, sequenced it with both short and long reads, assembled a complete circular chromosome and compared it with the reference sequence itself ([Chen et al 2026](https://doi.org/10.1099/mgen.0.001688)).

The result: the new assembly is 4,415,456 base pairs long and differs from the reference at **145 substitutions, 49 insertions or deletions and 14 structural variants**, with 84 of the substitutions changing an amino acid. The 14 structural variants sit in nine regions, mostly in the PE_PGRS and PPE gene families, along with a duplicated copy of an IS*6110* element. One region carries an intact PPE38 copy, a truncated PPE38 paralogue and two *esx* genes absent from the reference.

**Most of these differences are not strain evolution.** The authors argue they reflect the limits of the 1998 sequencing technology. The supporting evidence is that when compared with another group's earlier long-read resequencing of H37Rv, the two assemblies differ at only 16 positions. Two independent laboratories using current technology agree with each other, and both differ from the 1998 version in the same places.

Since about 10 percent of the genome is repetitive, the older technology was most likely to miss exactly the elements that sit inside repeats, virulence-related genes among them. The authors propose updating the reference with a hybrid approach, ideally starting from primary stock held in a culture collection.

None of this breaks everyday work: resistance mutations lie in conserved core genes where the reference is accurate. But it restates the point above concretely: **a reference is a technical product of the moment it was made, not a constant of nature.**

## See it in practice

- When a report says "position 761155, C to T", that position is in H37Rv coordinates. Different reference, different number.
- The WHO mutation catalogue is written in H37Rv coordinates and gene names. So is TB-Profiler, Mykrobe and almost every resistance caller.
- If a laboratory switches to a newer reference or a complete clinical assembly, every stored coordinate must be translated, or old and new results stop lining up.

```match
{"prompt": "Match each identifier to what it refers to.", "pairs": [["Rv1908c", "katG, read on the complementary strand"], ["Rv0667", "rpoB, the RNA polymerase beta subunit"], ["H37Ra", "The attenuated sibling of H37Rv"], ["4,411,532 bp", "The length of the H37Rv chromosome in NC_000962.3"], ["Unmapped reads", "Content present in the clinical strain but absent from the reference"]]}
```

## Take it away

- H37Rv is a lineage 4 laboratory strain whose 1998 genome became the common yardstick.
- All standard mutation coordinates and gene names in TB are H37Rv coordinates.
- Rv numbers run along the chromosome; a trailing c means the complementary strand.
- The reference hides what clinical strains have and it does not: always ask what happened to unmapped reads.
- Resequencing H37Rv itself with current technology yields 145 substitutions, 49 indels and 14 structural variants against the 1998 reference sequence.
- Most of those differences reflect the limits of 1998 technology rather than strain evolution; two independent resequencing efforts differ from each other at only 16 positions.

## Check yourself

```reveal
[
 {"q": "Why can two laboratories report different positions for the same mutation?", "a": "They may be using different references or different gene-level numbering (codon versus genome coordinate). Always state which reference and whether the number is a codon or a nucleotide position."},
 {"q": "A pipeline reports 97% of reads mapped to H37Rv. Is the remaining 3% noise?", "a": "Not necessarily. It may be contamination, but it may also be genuine strain-specific sequence that the reference lacks. Assembling the unmapped reads answers the question."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| H37Rv | The TB genome | One laboratory strain of lineage 4, used as the shared coordinate system |
| Rv number | A gene name | A positional identifier along the H37Rv chromosome |
| Reference bias | A sequencing error | Loss of information because reads that do not match the reference are dropped |

## Further reading

- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Cole ST et al. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)
- Comas I et al. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)
- Chen H et al. Hybrid sequencing reveals incompleteness of the H37Rv reference genome and highlights lineage-specific genomic divergence in Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 42224013](https://pubmed.ncbi.nlm.nih.gov/42224013/) · [DOI](https://doi.org/10.1099/mgen.0.001688) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225438/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Negrete-Paz AM et al. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/)
- Sweeney MI et al. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. *PLoS Pathog* 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/) · [DOI](https://doi.org/10.1371/journal.ppat.1012956) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11870338/)
