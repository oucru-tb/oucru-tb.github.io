# Dual RNA-seq: reading both transcriptomes

> Over 99% of the reads are human. The bacterium is a rounding error until you force it not to be.

**Phase:** 10 Host-pathogen interaction
**Type:** Genome
**Prerequisites:** 10-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Infect a macrophage, extract RNA, sequence it. Over 99% of the reads are human. The bacterium, the thing you infected with, is a rounding error in your data. For years that arithmetic meant you could study either the host transcriptome or the bacterial one, but not both from the same sample.

Dual RNA-seq is the set of tricks that makes both readable at once.

## The concept

### Why the ratio is so bad

A macrophage contains vastly more RNA than a bacterium, and a typical infection has a handful of bacilli per cell. Multiply the two and bacterial reads can be well under 1% of the library. Worse, most of what bacterial RNA you do capture is ribosomal RNA, not the messages you want.

```media
{"items": [{"kind": "image", "src": "media/dual-rnaseq-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5313147/", "title": "A dual RNA-seq workflow, shown for Salmonella", "note": "Two steps in the middle deal with the ratio problem: step 4 keeps only cells that contain bacteria, and step 5 removes ribosomal RNA from both sides. This is a Salmonella experiment; M. tuberculosis is harder because its cell wall is difficult to break.", "credit": "Westermann AJ et al., PLoS Pathog 2017;13:e1006033, Figure 2. CC BY 4.0.", "w": 1400, "h": 843}]}
```

### The tricks

| Step | Purpose |
| --- | --- |
| RNA fixation early | Stops both transcriptomes changing while you work |
| Enrichment of infected cells, often by sorting | Removes uninfected cells that contribute only host reads |
| Double ribosomal RNA depletion | Removes human and bacterial rRNA separately, since the probes differ |
| Deep sequencing | Even after enrichment, bacterial coverage needs depth |
| Mapping to a combined reference | Reads are assigned to human or bacterial genome in one pass |

Westermann, Barquist and Vogel's review sets out the experimental and computational guidelines, and makes a point worth carrying forward: dual RNA-seq revealed **molecular phenotypes of virulence-associated small non-coding RNAs that were invisible in standard infection assays**. The method did not just make existing work more convenient; it found biology that other designs could not see.

### What you get that separate experiments do not

**Timing.** Both transcriptomes on the same clock, in the same cells, so you can ask which change came first.

**Pairing.** Variation between wells, donors or time points affects both sides together, so a correlation between a bacterial gene and a host gene means something.

**Context.** A bacterial gene induced in broth under low pH may or may not be induced inside a macrophage. Dual RNA-seq answers that directly.

### The limits to state plainly

- **Low bacterial coverage means low power.** Lowly expressed bacterial genes may be undetectable, so absence of a change is weak evidence.
- **Sorting selects.** Heavily infected cells sort differently from lightly infected ones, and the ones that died are not in your data at all.
- **Bulk dual RNA-seq averages over cells.** A cell with twenty bacilli and a cell with one are averaged together, which is the same problem lesson 09-04 described.

```reveal
[
 {"q": "Why does standard RNA-seq of an infected macrophage culture give almost no bacterial signal?", "a": "Because a macrophage holds far more RNA than the few bacilli inside it, and most of the bacterial RNA captured is ribosomal. Without enrichment and double rRNA depletion, bacterial messages are under 1% of reads."},
 {"q": "Why is a correlation between a host gene and a bacterial gene more meaningful in dual RNA-seq than across two separate experiments?", "a": "Because both measurements come from the same sample at the same time, so shared variation is biological rather than a difference in handling, timing or batch."}
]
```

### How deep must you sequence

[Westermann, Barquist and Vogel 2017](https://doi.org/10.1371/journal.ppat.1006033) give practical figures:

| Side | Non-ribosomal reads |
| --- | --- |
| Host | About 10 to 20 million is enough for most analyses; quantifying rare transcripts needs over 80 million |
| Bacteria | About 3 to 5 million for a full analysis |
| Total for one mixed sample | About 25 million reads usually gives usable data |

Below that, the data still has limited value. In work on Salmonella, the main virulence genes could be seen with 40,000 to 60,000 bacterial reads. Subtler changes, such as bacterial metabolism inside the cell, need far more depth.

Before running a whole batch, estimate the ratio of bacterial to host RNA with a quantitative PCR. That number decides how deep to sequence, or whether more enrichment is needed.

### Enriching bacterial RNA during extraction

[Pisu et al. 2020](https://doi.org/10.1016/j.celrep.2019.12.033) did dual RNA-seq on infected lung macrophages from mice, not on cultured cells. Their extraction rests on one simple point: the host cell membrane breaks more easily than the cell wall of *M. tuberculosis*.

1. Incubate the sorted cells in lysis reagent at room temperature. Host cells break; the bacteria stay whole.
2. Centrifuge. The bacteria and host debris go to the bottom.
3. Take off most of the supernatant with the host RNA, leaving a little so the pellet is not disturbed.
4. Add zirconia beads and fresh reagent, and break the bacteria mechanically.
5. Add back part of the host RNA, enough to build a sequencing library.

Step three is the enrichment. The more host RNA you take off, the higher the share of bacterial reads. Even so, in the animal experiments the bacterial share was only 0.3% to 2% of mapped reads.

### The result: environment shapes the phenotype

Pisu et al. compared two macrophage populations in mouse lungs and found a signature of 180 bacterial genes expressed only in the living animal, not in broth or in short-term cultured macrophages. The pathways involved included cholesterol metabolism, nitrogen assimilation, detoxification of nitric oxide, and protein and lipid export.

The two host populations also differed:

- **Alveolar macrophages** allowed the bacteria to grow, and strongly expressed iron and fatty acid metabolism pathways.
- **Interstitial macrophages**, derived from blood monocytes, restricted the bacteria, held on to iron and made more nitric oxide.

In other words, one strain in one lung has different phenotypes depending on the cell it sits in. This is the strongest reason not to treat a cell culture result as representative of disease.

### Limits at single-cell level

According to [Redondo et al. 2026](https://doi.org/10.1128/msystems.01804-25), dual RNA-seq at single-cell level is much harder. Each cell gives about 10,000 host reads but only about 100 to 300 detectable bacterial genes. Methods that capture RNA by its poly-A tail also miss most bacterial RNA, which has no such tail.

In practice, the bacterial side of single-cell data shows only the most strongly expressed genes. When you read such a paper, look at the number of bacterial genes detected per cell before trusting conclusions about differences between cells.

### Mapping and normalisation

- Map to a combined reference holding both genomes in one run, then discard reads that match both.
- Normalise each side separately. The host and bacterial parts have different depth and distribution, so one shared scaling factor distorts both.
- Common normalisation methods assume most genes do not change. That assumption can fail for bacteria moving from growth into stationary phase.

## See it in practice

- **Report the bacterial read fraction.** It determines what the study could have detected, and reviewers should ask for it.
- **Fix early and record the interval.** Both transcriptomes respond to handling within minutes.
- **Use a combined reference and check cross-mapping.** Some reads map ambiguously, particularly in repetitive and GC-rich regions, which in Mtb means the PE and PPE families from lesson 02-05.
- **Interpret bacterial "no change" cautiously.** With 1% of reads, power is low.

## Take it away

- In an infected macrophage, over 99% of RNA is host, so bacterial messages are lost without special handling.
- Dual RNA-seq combines early fixation, enrichment of infected cells, double ribosomal RNA depletion and deep sequencing to read both transcriptomes at once.
- It revealed virulence-associated small non-coding RNA phenotypes invisible in standard assays.
- Its strengths are shared timing and pairing within one sample; its weaknesses are low bacterial power, selection by sorting, and averaging across cells with different bacterial loads.
- The share of bacterial reads must be reported, because it decides what the study can detect.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Dual RNA-seq | Sequencing both | Simultaneous measurement of host and pathogen transcriptomes from the same sample |
| rRNA depletion | Cleaning the library | Removing ribosomal RNA, which otherwise dominates; human and bacterial rRNA need different probes |
| Cross-mapping | A mapping error | Reads that align to both genomes, requiring explicit handling rather than silent assignment |

## Further reading

- Westermann AJ, Barquist L, Vogel J. Resolving host-pathogen interactions by dual RNA-seq. *PLoS Pathog* 2017. [PMID 28207848](https://pubmed.ncbi.nlm.nih.gov/28207848/) · [DOI](https://doi.org/10.1371/journal.ppat.1006033)
- Penn BH et al. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Kalam H et al. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Pisu D et al. Dual RNA-Seq of Mtb-Infected Macrophages In Vivo Reveals Ontologically Distinct Host-Pathogen Interactions. *Cell Rep* 2020. [PMID 31940480](https://pubmed.ncbi.nlm.nih.gov/31940480/) · [DOI](https://doi.org/10.1016/j.celrep.2019.12.033)
- Redondo JA et al. Heterogeneity of bacterial host-pathogen interactions across biological scales. *mSystems* 2026. [PMID 41914736](https://pubmed.ncbi.nlm.nih.gov/41914736/) · [DOI](https://doi.org/10.1128/msystems.01804-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13098198/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nesakumar M et al. Next-Gen Dual Transcriptomics for Adult Extrapulmonary Tuberculosis Biomarkers and Host-Pathogen Interplay in Human Cells: A Strategic Review. *Indian J Microbiol* 2024. [PMID 38468742](https://pubmed.ncbi.nlm.nih.gov/38468742/) · [DOI](https://doi.org/10.1007/s12088-023-01143-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10924812/)
