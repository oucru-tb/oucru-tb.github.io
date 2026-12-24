# Single-cell RNA sequencing of the TB immune response

> Granulomas in the same animal are not the same. Only single-cell resolution shows it.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Whole-blood RNA gives you one average over millions of cells. If monocytes switch on a gene while T cells switch the same gene off, the average shows nothing. And if a disease changes which cells are in the blood, the average changes even when no cell changed its behaviour at all.

Single-cell sequencing removes the averaging.

## The concept

### What the method does

Each cell is captured in its own droplet or well, its RNA is tagged with a barcode unique to that droplet, and everything is sequenced together. Afterwards the barcodes sort the reads back into cells. A typical experiment yields a few thousand to tens of thousands of cells, each with a sparse measurement of a few thousand genes.

Two consequences follow immediately:

- **You discover the cell types rather than assuming them.** Clustering groups cells by expression, and the clusters are labelled afterwards using marker genes.
- **Every measurement is noisy.** A gene expressed at moderate level may be detected in one cell and missed in its neighbour. Single-cell conclusions are about populations of cells, never about one cell.

### What it found in TB

**The lung, not the blood.** Esaulova and colleagues profiled lungs of macaques with active disease and with latent infection. Active disease was marked by an influx of plasmacytoid dendritic cells, an interferon-responsive macrophage population and activated T cell responses. Latent infection was marked by a **CD27-positive natural killer cell subset** accumulating in the lung, and the same population was detectable in the blood of people with latent infection. That is a bridge from an animal lung to a human blood test.

**Granuloma by granuloma.** Gideon and colleagues went further and asked what distinguishes a granuloma that kills its bacteria from one that does not, in the same animal. They combined PET-CT imaging, single-cell RNA sequencing and bacterial counts for individual granulomas.

| Granulomas where bacteria persisted | Granulomas that controlled bacteria |
| --- | --- |
| Mast cells, endothelial cells, fibroblasts, plasma cells | Type 1 and type 17 T cells, stem-like T cells, cytotoxic T cells |
| Type 2 immunity and wound-healing signalling | Pro-inflammatory signalling across many cell types |
| | Arose later in infection and killed Mtb more effectively |

This is the most important conceptual result in the field in recent years, and it is only visible at single-cell resolution: **granulomas in one animal differ from each other**, so an average over granulomas, or over a lung, hides the thing you want to understand.

```media
{"items": [{"kind": "image", "src": "media/macaque-granuloma-scrna.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9122264/", "title": "Cell types in 26 macaque lung granulomas and their relation to bacterial burden", "note": "Panel A: each dot is a cell, and cells with similar gene expression sit together. Panel C: each dot is a granuloma. A higher share of T and NK cells goes with a lower burden (blue text); a higher share of plasma cells and mast cells goes with a higher burden (red text). These are correlations, not cause and effect.", "credit": "Gideon HP et al., Immunity 2022;55:827-846.e10, Figure 2. CC BY 4.0.", "w": 748, "h": 530}]}
```

```case
{"title": "Reading a single-cell result", "steps": [{"text": "A colleague shows you a UMAP of blood cells from TB patients and controls, with one cluster much larger in patients. They conclude that this cell type is activated by TB. What do you ask first?", "options": [{"label": "Whether the cluster is larger because there are more of those cells, or because each cell expresses more", "next": 1, "ok": true}, {"label": "Whether they used ten thousand cells", "next": 2}, {"label": "Whether the UMAP used enough dimensions", "next": 2}]}, {"text": "Correct. Cluster size on a UMAP reflects cell number, not activation. They check the full blood count and find patients have twice the monocytes. What does that change?", "options": [{"label": "The finding is now about cell composition, and any per-cell activation must be shown within the cluster", "next": 3, "ok": true}, {"label": "Nothing, the conclusion stands", "next": 2}]}, {"text": "Not the first question. Cell number and per-cell expression are different claims, and a UMAP cluster's size is about number.", "options": [{"label": "Go back", "next": 0}]}, {"text": "Right. Composition and activation are separate findings, and both are interesting, but they imply different biology and different follow-up experiments.", "options": []}]}
```

### The lesion that is not a granuloma

Granulomas draw so much attention that it is easy to forget most diseased lung is not granuloma. In post-primary TB the early lesion is alveolar pneumonia filled with foamy macrophages. A study combining spatial transcriptomics, single-cell RNA sequencing, high-resolution imaging and functional assays on lung biopsies from four people with TB compared the two regions within the same lung ([Teles et al 2026](https://doi.org/10.1038/s41467-026-76814-8)).

About 45,000 cells yielded 27 cell types, including five macrophage clusters. The notable one is **TREM2-expressing lipid-associated macrophages**, roughly 25 to 30% of all macrophages. Spatial analysis placed this cluster in the alveolar pneumonia, while granuloma cores held SPP1-expressing and IFN-gamma-activated macrophages.

The two regions differ sharply in antimicrobial capacity. Of a pre-specified panel of 52 antimicrobial genes, alveolar regions expressed 3 and granuloma cores expressed 15. Conversely, lipoarabinomannan antigen and *M. tuberculosis* RNA were more abundant in the alveolar regions. In other words, **the compartment carrying the most bacteria had the weakest antimicrobial response**.

The experimental work addresses mechanism. In cultured human macrophages, two bacterial lipids, PDIM and free mycolic acids, raised TREM2 expression on about 50 to 55% of cells, more strongly than live infection did, while lipoarabinomannan and peptidoglycan did not. Macrophages with high TREM2 and abundant lipid droplets held roughly twice as many viable bacilli as control macrophages. Pretreatment with 1,25-dihydroxyvitamin D3 lowered TREM2 expression and reduced colony counts by about 1 log10 by day 4.

Two limits deserve stating. The study included only four patients. And the TREM2 transcriptional programme is not specific to TB: it also appears in chronic obstructive pulmonary disease, pulmonary fibrosis, COVID-19 and normal lung, so it is a shared macrophage state rather than a TB marker.

## See it in practice

- **Ask what the denominator is.** A cell type that is 10% of a sample in disease and 5% in health has doubled in proportion, which may mean it expanded or that something else shrank.
- **Treat cluster labels as hypotheses.** Labels come from marker genes chosen by a human. A cluster labelled "macrophage" in one paper may be labelled "monocyte-derived cell" in another.
- **Pseudobulk for statistics.** To compare conditions, sum counts within each cell type for each individual and test across individuals. Testing across thousands of cells from a few people inflates significance, because cells from one person are not independent.
- **Fresh versus frozen matters.** Dissociation kills some cell types preferentially; neutrophils in particular survive poorly, which is awkward for a disease whose blood signature is neutrophil-driven.

## Take it away

- Single-cell sequencing replaces one population average with thousands of per-cell measurements, separating cell composition from per-cell activation.
- In macaque lungs, active disease showed plasmacytoid dendritic cells and interferon-responsive macrophages; latent infection showed a CD27-positive NK subset also found in human blood.
- Gideon and colleagues showed that granulomas within one animal differ: control was associated with type 1 and type 17 and cytotoxic T cells, persistence with mast cells, fibroblasts and type 2 wound-healing programmes.
- Statistics must be done across individuals, not across cells, and neutrophils are poorly represented in most single-cell data.
- Spatial transcriptomics showed the alveolar pneumonia carries the most bacteria yet expresses the fewest antimicrobial genes, the opposite of the granuloma core.
- The bacterial lipids PDIM and mycolic acids induce TREM2 on human macrophages, and TREM2-high macrophages hold more viable bacteria.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| UMAP | A map of the cells | A two-dimensional projection for viewing; distances between distant clusters carry little meaning |
| Cluster | A cell type | A group of cells with similar expression, which a human then labels |
| Pseudobulk | Averaging away the point | Summing counts per cell type per person so that the unit of analysis is the person |

## Further reading

- Esaulova E et al. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Gideon HP et al. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)
- McCaffrey EF et al. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022 (correction: *Nat Immunol* 2022;23:814). [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Teles RMB et al. Identification of a spatially organized TREM2-associated permissive macrophage niche in human pulmonary tuberculosis alveolar pneumonia. *Nat Commun* 2026. [PMID 42875426](https://pubmed.ncbi.nlm.nih.gov/42875426/) · [DOI](https://doi.org/10.1038/s41467-026-76814-8) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13669344/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Zhan Y et al. Single-cell RNA sequencing in tuberculosis: Application and future perspectives. *Chin Med J (Engl)* 2025. [PMID 39111829](https://pubmed.ncbi.nlm.nih.gov/39111829/) · [DOI](https://doi.org/10.1097/CM9.0000000000003095) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12273648/)
- Zeng Y et al. Single-cell sequencing: Current applications in various tuberculosis specimen types. *Cell Prolif* 2024. [PMID 38956399](https://pubmed.ncbi.nlm.nih.gov/38956399/) · [DOI](https://doi.org/10.1111/cpr.13698) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11533074/)
