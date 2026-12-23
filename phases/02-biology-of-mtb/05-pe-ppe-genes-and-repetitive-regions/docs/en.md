# PE/PPE genes and repetitive regions

> A tenth of the genome that most pipelines quietly throw away.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Genome
**Prerequisites:** 02-04
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

You open a whole-genome sequencing report and see a warning: "PE/PPE regions excluded". About one tenth of the genome has just been thrown away. Should you care?

## The concept

The **PE** and **PPE** families are two groups of mycobacterial proteins named for conserved motifs near their start: Pro-Glu and Pro-Pro-Glu. There are roughly 170 of them in *M. tuberculosis*, taking up around 10% of the coding capacity. They were spotted in the very first genome paper as "two new families of glycine-rich proteins with a repetitive structure".

Two features make them awkward:

- **They are repetitive.** The PE_PGRS subfamily is full of polymorphic GC-rich sequences; the PPE-MPTR subfamily contains major polymorphic tandem repeats. Short sequencing reads cannot be placed uniquely inside a repeat, so the mapping is ambiguous.
- **They are variable between strains.** Which is biologically interesting and technically painful at the same time.

### What do they do?

For years the standard story was that PE/PPE proteins are variable surface antigens, a smokescreen that lets the bacterium change its coat. A careful phylogenetic review argued that the data do not support that: the families are not behaving like classical variable antigens, although selected members clearly matter for virulence.

What is better established:

- Many are **exported to the cell surface** through the type VII secretion systems ESX-5 and ESX-1.
- Export of the PE_PGRS and PPE-MPTR subfamilies depends on a functional **PPE38/71** locus. BCG and several animal-adapted strains have lost this through the RD5 deletion and therefore cannot export about 89 of these surface proteins.
- Restoring that export in recombinant BCG changed the antigenic repertoire but did not improve protection in two mouse models, which argues against the simple "more antigens, better vaccine" idea.

```reveal
[
 {"q": "If PE/PPE proteins were classical variable antigens, what would you expect to see in the sequence data?", "a": "Strong positive selection on the exposed, variable regions, with diversity maintained within populations, as in Plasmodium var genes or Neisseria pili. The phylogenetic evidence in M. tuberculosis does not show that pattern consistently."},
 {"q": "Why does BCG lack export of many PE_PGRS proteins?", "a": "The RD5 deletion removes the ppe38/71 locus needed for their secretion, so these proteins stay inside."}
]
```

### Why these genes resist the usual tools, and why vaccines want them anyway

A 2025 review of the PE/PPE family makes two points that matter in opposite directions.

**Structure explains the sequencing problem.** The family splits into PE and PE_PGRS, and into PPE and PPE_MPTR. The N-terminal domains are relatively conserved; the C-terminal regions of PE_PGRS and PPE_MPTR are where the variability sits, built from glycine-rich repeats such as Gly-Gly-Ala and Gly-Gly-Asn. Short sequencing reads cannot be placed unambiguously inside a long run of near-identical repeats, which is exactly why these regions are usually masked.

**The same regions are immunologically valuable.** PE/PPE genes make up about 10% of the genome, they are clustered near the ESX-1 and ESX-5 secretion loci, and the conserved N-terminal domains are rich in T-cell epitopes. Two vaccine candidates built on this family, M72/AS01E and ID93/GLA-SE, have reached clinical trials.

So the field is holding two facts at once: the part of the genome that routine pipelines discard contains some of the most promising vaccine antigens. Epitope variability and functional redundancy within the family remain the main obstacles.

*Source: Zhang Z et al. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects. 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/)*

```media
{"items": [{"kind": "image", "src": "media/repeats-pangenome.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/", "title": "Repetitive sequence distorts reconstruction of the M. tuberculosis pangenome", "note": "Without repeats (top), clustering identifies homologous genes correctly. With repeats such as PE/PPE and IS6110 (bottom), homologous genes are split by mistake, so the accessory genome looks larger than it is.", "credit": "Negrete-Paz AM et al., Front Microbiol 2025;16:1695567, Figure 1. CC BY 4.0.", "w": 1400, "h": 1318}]}
```

## See it in practice

- **Routine resistance calling is unaffected.** No first-line or second-line resistance determinant sits in a PE/PPE gene, so masking them does not hurt a TB-Profiler report.
- **Transmission analysis is affected a little.** Excluding repetitive regions removes some variable sites, which slightly lowers resolution between very close isolates. Standard SNP-distance thresholds already assume these regions are masked.
- **Antigen and vaccine work is affected a lot.** If your question is about antigens, masking PE/PPE removes the answer. Long-read sequencing or targeted assembly is needed.
- **Beware false SNPs.** Reads from one PE_PGRS gene can map to another. If a pipeline does not mask them, you may see clusters of spurious variants that disappear on inspection.

```match
{"prompt": "Match each situation to whether PE/PPE masking matters.", "pairs": [["Predicting rifampicin resistance", "Does not matter"], ["Deciding whether two isolates are linked by 5 SNPs", "Matters a little"], ["Choosing antigens for a new vaccine", "Matters a lot"], ["Explaining why BCG differs from M. tuberculosis", "Matters a lot"], ["Counting reads mapped to the genome", "Matters a little"]]}
```

## Take it away

- PE and PPE proteins are about 170 repetitive mycobacterial proteins, around a tenth of the genome.
- Short-read pipelines mask them because repeats make mapping ambiguous.
- They are not simply variable antigens; selected members matter for virulence and export.
- Masking is safe for resistance calling, slightly costly for transmission work, and fatal for antigen studies.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| PE/PPE | Junk repeats | Two large families named for Pro-Glu and Pro-Pro-Glu motifs, many exported to the surface |
| Masking | Deleting data | Excluding regions from variant calling because mapping is unreliable there |
| PE_PGRS | A gene | A subfamily rich in polymorphic GC-rich sequences |

## Further reading

- Fishbein S et al. Phylogeny to function: PE/PPE protein evolution and impact on Mycobacterium tuberculosis pathogenicity. *Mol Microbiol* 2015. [PMID 25727695](https://pubmed.ncbi.nlm.nih.gov/25727695/) · [DOI](https://doi.org/10.1111/mmi.12981)
- Ates LS et al. RD5-mediated lack of PE_PGRS and PPE-MPTR export in BCG vaccine strains results in strong reduction of antigenic repertoire but little impact on protection. *PLoS Pathog* 2018. [PMID 29912964](https://pubmed.ncbi.nlm.nih.gov/29912964/) · [DOI](https://doi.org/10.1371/journal.ppat.1007139)
- Cole ST et al. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Zhang Z et al. The PE/PPE family proteins of Mycobacterium tuberculosis: evolution, function, and prospects for tuberculosis control. *Front Immunol* 2025. [PMID 40599786](https://pubmed.ncbi.nlm.nih.gov/40599786/) · [DOI](https://doi.org/10.3389/fimmu.2025.1606311) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209268/)
- Chen B et al. Evolution of the PE_PGRS Proteins of Mycobacteria: Are All Equal or Are Some More Equal than Others? *Biology (Basel)* 2025. [PMID 40136504](https://pubmed.ncbi.nlm.nih.gov/40136504/) · [DOI](https://doi.org/10.3390/biology14030247) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11939664/)
