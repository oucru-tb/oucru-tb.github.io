# Integrating multi-omics layers

> Overlap between noisy lists is mostly arithmetic. Integration has to put something at risk.

**Phase:** 10 Host-pathogen interaction
**Type:** Genome
**Prerequisites:** 10-02
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A single study now routinely produces host transcriptomes, bacterial transcriptomes, proteomes, metabolomes and a CRISPR screen. The temptation is to put them in one figure and call the overlap a result. Overlap between noisy lists is mostly arithmetic.

Integration is a set of specific techniques for specific questions, not a gesture.

## The concept

### Decide what integration is for

| Purpose | Approach | Output |
| --- | --- | --- |
| Prediction | Concatenate features, or combine per-layer models | A better classifier, no mechanism |
| Finding shared structure | Multi-omics factor analysis, canonical correlation | Latent factors that vary across layers together |
| Mechanism | Directed, hypothesis-led linking of specific molecules | A testable chain |
| Prioritisation | Intersect layers to rank candidates | A shortlist for experiments |

The fourth is the honest everyday use: a gene that appears in a CRISPR screen, whose transcript moves in dual RNA-seq, and whose protein is in an interactome is a better candidate than a gene supported by one layer. But it is still a candidate.

### The three failures to avoid

**Intersection as inference.** Two lists of 500 genes from 20,000 overlap by about 12 by chance. Overlap needs a null model before it means anything.

**Scale mismatch.** A transcript is measured in a sample of millions of cells; a CRISPR hit is defined by a selection on individual cells; a plasma protein may come from a tissue nobody sampled. Layers measured at different scales are not aligned by being plotted together.

**Shared confounding.** Batch, time of day and cell composition affect several layers at once, so cross-layer correlation can come entirely from a shared technical factor. The lesson 09-03 defences apply to each layer separately, and then to their alignment.

### What good integration looks like

The LpqN result in lesson 10-01 is a template: an interactome gave a candidate pair, a bacterial mutant gave a phenotype, a host knockout reversed it, and a broader principle followed. Each layer did a different job, and the chain can be broken at any link by a new experiment.

Compare that with a figure showing that 37 genes are shared between a proteomics list and a transcriptomics list. The second tells you almost nothing, because nothing is at risk.

```media
{"items": [{"kind": "image", "src": "media/multiomics-framework.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13783125/", "title": "A framework for multi-omics integration, from study design to clinical use", "note": "The middle column shows that integration is only one step. Quality control of each layer comes before it and validation in an independent population comes after. The right-hand column starts with functional testing, which is where a hypothesis can be refuted.", "credit": "Zhang L et al., Front Microbiol 2026;17:1963558, Figure 1. CC BY 4.0.", "w": 1400, "h": 737}]}
```

### A practical rule

Before integrating, write the sentence you hope to end with. If the sentence is "layer A and layer B agree", stop: that is a quality check, not a finding. If the sentence is "X acts through Y to change Z", the integration has a target and a way to be wrong.

```match
{"prompt": "Match the integration purpose to the right method", "pairs": [["Build the best classifier from RNA and protein", "Combine per-layer models and validate externally"], ["Find structure varying across all layers", "Multi-omics factor analysis"], ["Rank 20 candidates for knockout experiments", "Intersect layers, then test"], ["Show that X acts through Y", "Directed experiments, not integration alone"]]}
```

## See it in practice

- **Match samples, not studies.** Integration is strongest when the layers come from the same specimens; comparing your transcriptome with someone else's proteome from another cohort is literature comparison with extra steps.
- **Build a null.** Permutation gives the expected overlap; report observed against expected.
- **Keep the layers' limits attached.** Low bacterial power in dual RNA-seq, selection in sorted screens, dynamic range in proteomics. These do not disappear on integration.
- **Prefer the chain to the Venn diagram.** One mechanism tested across three layers beats three lists intersected.

## Take it away

- Integration is several different techniques for different purposes: prediction, shared structure, mechanism, or prioritisation.
- Overlap between lists needs a null model; by chance alone, two 500-gene lists from 20,000 share about 12.
- Layers measured at different scales, and sharing technical confounders, are not aligned simply by being analysed together.
- The strong pattern is a chain of experiments in which each layer does a distinct job and any link can be falsified.
- Write the intended conclusion before integrating; "the layers agree" is a quality check, not a result.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Multi-omics integration | Combining data | A set of distinct methods chosen by purpose, each with its own assumptions |
| Latent factor | A hidden pattern | A low-dimensional variable inferred to explain correlated variation across layers |
| Null model | A control | An explicit model of what the result would look like with no real effect, used to judge overlap |

## Further reading

- Penn BH et al. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Westermann AJ, Barquist L, Vogel J. Resolving host-pathogen interactions by dual RNA-seq. *PLoS Pathog* 2017. [PMID 28207848](https://pubmed.ncbi.nlm.nih.gov/28207848/) · [DOI](https://doi.org/10.1371/journal.ppat.1006033)
- Leek JT et al. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Kalam H et al. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Zhang L et al. Multi-omics integration for precision tuberculosis medicine: from molecular atlases to clinical translation. *Front Microbiol* 2026. [PMID 43060891](https://pubmed.ncbi.nlm.nih.gov/43060891/) · [DOI](https://doi.org/10.3389/fmicb.2026.1963558) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13783125/)
- Reichmann MT et al. A co-evolutionary perspective on humans and Mycobacterium tuberculosis in the era of systems biology. *Elife* 2026. [PMID 41499279](https://pubmed.ncbi.nlm.nih.gov/41499279/) · [DOI](https://doi.org/10.7554/eLife.108175) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12779266/)
