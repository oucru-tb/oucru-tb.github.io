# IS6110 and mobile elements

> The jumping sequence we turned into a ruler, before it turned out to be a mutagen too.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Genome
**Prerequisites:** 02-04
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Before whole-genome sequencing, the entire field of TB molecular epidemiology rested on one piece of DNA that jumps around the chromosome. Understanding IS6110 explains both what the old studies could show and why their clusters sometimes misled.

## The concept

**IS6110** is an insertion sequence: a short mobile element, about 1,355 base pairs, carrying a transposase that lets it cut itself out and paste itself elsewhere in the chromosome. It is specific to the MTBC, which is why it became the target of the first widely used DNA fingerprint.

Most *M. tuberculosis* strains carry **8 to 15 copies**, but the range runs from zero to more than 25. Two strains with copies in different places are different strains; two with the same pattern are probably related.

### The methods built on it

| Method | What it reads | Resolution |
| --- | --- | --- |
| IS6110 RFLP fingerprinting | Number and position of copies, as a banding pattern | High, but poor for strains with fewer than six copies |
| Spoligotyping | Presence or absence of 43 spacers in the CRISPR-like DR locus, which IS6110 disrupts | Low; good for lineage, weak for transmission |
| MIRU-VNTR | Repeat counts at defined loci, not IS6110 itself | Intermediate; the 24-locus set approaches RFLP |
| Whole-genome sequencing | Every variable site | Highest; now the standard |

The 1993 standardisation of IS6110 RFLP was a turning point: for the first time, laboratories in different countries could compare patterns. The 2006 standardisation of 24-locus MIRU-VNTR did the same for a PCR-based method, and a 15-locus subset carried 96% of that resolution.

```media
{"items": [{"kind": "image", "src": "media/typing-methods.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12065434/", "title": "How three genotyping methods work: IS6110 RFLP (A), spoligotyping (B) and MIRU-VNTR (C)", "note": "Method A reads the number and position of IS6110 copies as a band pattern. Method B reads the presence or absence of 43 spacers. Method C counts repeats at each locus.", "credit": "Couvin D et al., FEMS Microbiol Rev 2025;49:fuaf017, Figure 2. CC BY 4.0.", "w": 764, "h": 539}]}
```

```order
{"prompt": "Put these genotyping methods in order of increasing resolution for recent transmission.", "items": ["Spoligotyping", "MIRU-VNTR, 12 loci", "MIRU-VNTR, 24 loci", "IS6110 RFLP", "Whole-genome sequencing"]}
```

### Not just a passive marker

It is tempting to treat IS6110 as inert tape measure. A review of its role argued otherwise: by inserting into or near genes, it generates genotypic variation that translates into phenotypic variation, and a moderate copy number may itself be advantageous. Insertions have been found in regulatory regions where they change expression of neighbouring genes.

So IS6110 is a mutagen that we also use as a ruler.

### Where IS6110 typing breaks down

A 2025 review of molecular typing is blunt about the limits of the method, and the limits matter most in this region.

IS6110-RFLP has high discriminatory power when a strain carries many copies, because both copy number and chromosomal position vary. It has **low discriminatory power when a strain carries five copies or fewer**, and such low-copy strains make up **47% to 72% of circulating bacilli in parts of Asia**. In those settings the method can place unrelated strains in the same pattern and so invent an outbreak that does not exist.

Two further practical points. IS6110-RFLP needs a large amount of DNA from a pure culture, the protocol is laborious and reproducibility between laboratories is poor; this is why PCR-based methods and then whole-genome sequencing replaced it rather than complemented it. And spoligotyping targets the CRISPR spacers of the direct repeat locus, which is a different kind of marker: 36-bp repeats separated by 35 to 41-bp spacers.

The review also points to the scale of the reference data now available: the SITVIT family of databases holds information on more than 128,000 MTBC strains from 160 countries.

*Source: Couvin D et al. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, software and analytical tools. 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/)*

### Copy number varies by lineage, and that is a source of bias

Saying that most strains carry 8 to 15 copies hides something important: copy number is distributed very differently across lineages. In an analysis of 1,377 strains from lineages 1 to 7, copy number ranged from 0 to 27. Lineage 2 had the highest mean, 20.24, followed by lineage 3 at 16.13, while all four lineage 7 strains carried a single copy. Lineage 1 showed marked internal heterogeneity: most strains carried either 1 to 2 or 12 to 13 copies ([Valencia-Trujillo et al 2026](https://doi.org/10.3390/pathogens15111168)).

The consequence connects directly to the limitation above. Because IS6110-RFLP loses discriminatory power in low-copy strains, the method's capability depends on which lineages circulate where the study is done. The same laboratory procedure performs well where lineage 2 predominates and markedly worse where low-copy strains are common.

At finer resolution, an analysis of 902 lineage 2 genomes identified 17,972 IS6110 insertions at 827 independent positions, including both conserved and sublineage-specific sites. Animal-adapted members give their own picture: among 81 *M. bovis* genomes, 53, or 65.4 percent, carried a single copy, 20 carried 2 to 5 copies and 8 carried more than 6. IS6110 typing of *M. bovis* therefore has almost no discriminatory power. In *M. orygis* the picture is reversed: among 67 genomic datasets, 61, or 91.0 percent, were high-copy genomes, and 255 insertion loci were identified in total. Three genomes, or 4.5 percent, had no detectable IS6110 insertion at all.

## See it in practice

- **Older cluster studies.** A reported cluster from the 1990s used RFLP. Strains with few copies cluster spuriously, so transmission may have been over-called in those settings.
- **Xpert and other PCR tests** amplify an IS6110 or other MTBC-specific target. A strain with zero copies of IS6110 would be missed by an IS6110-only assay, which is one reason modern assays use additional targets.
- **Reading an old paper.** Ask which method was used and how many copies the strains had before trusting a transmission claim.

## Take it away

- IS6110 is an MTBC-specific mobile element, usually 8 to 15 copies per strain.
- It underpinned RFLP fingerprinting, standardised in 1993, and indirectly spoligotyping.
- MIRU-VNTR, standardised at 24 loci in 2006, replaced it before sequencing took over.
- IS6110 is not inert: its insertions change gene expression and may contribute to adaptation.
- IS6110 copy number varies by lineage, so the discriminatory power of RFLP depends on which lineages circulate in the study setting.

## Check yourself

```reveal
[
 {"q": "Why is IS6110 RFLP unreliable for low-copy strains?", "a": "With fewer than about six bands, unrelated strains can share a pattern by chance, so clusters overstate transmission."},
 {"q": "Why did whole-genome sequencing replace all of these?", "a": "It reads every variable site at once, gives a distance in SNPs rather than a pattern match, and also returns lineage and resistance in the same run."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| IS6110 | A gene | A mobile insertion sequence of about 1,355 bp specific to the MTBC |
| RFLP | Fingerprinting | Restriction fragment length polymorphism, read as a banding pattern |
| Spoligotype | A strain name | A pattern of present and absent spacers in the DR locus |

## Further reading

- van Embden JD et al. Strain identification of Mycobacterium tuberculosis by DNA fingerprinting: recommendations for a standardized methodology. *J Clin Microbiol* 1993. [PMID 8381814](https://pubmed.ncbi.nlm.nih.gov/8381814/) · [DOI](https://doi.org/10.1128/jcm.31.2.406-409.1993)
- Supply P et al. Proposal for standardization of optimized mycobacterial interspersed repetitive unit-variable-number tandem repeat typing of Mycobacterium tuberculosis. *J Clin Microbiol* 2006. [PMID 17005759](https://pubmed.ncbi.nlm.nih.gov/17005759/) · [DOI](https://doi.org/10.1128/JCM.01392-06)
- McEvoy CRE et al. The role of IS6110 in the evolution of Mycobacterium tuberculosis. *Tuberculosis (Edinb)* 2007. [PMID 17627889](https://pubmed.ncbi.nlm.nih.gov/17627889/) · [DOI](https://doi.org/10.1016/j.tube.2007.05.010)
- Valencia-Trujillo D et al. Lineage Diversity in the Mycobacterium tuberculosis Complex: Implications for Transmission, Drug Resistance, Diagnostics and Genomic Surveillance. *Pathogens* 2026. [PMID 43093074](https://pubmed.ncbi.nlm.nih.gov/43093074/) · [DOI](https://doi.org/10.3390/pathogens15111168) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13806609/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Couvin D et al. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12065434/)
