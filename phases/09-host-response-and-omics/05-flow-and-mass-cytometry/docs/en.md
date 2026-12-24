# Flow and mass cytometry: counting cells by protein

> Transcriptomics finds the cells you did not expect. Cytometry counts the ones you did.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Transcriptomics tells you which RNA is present. It does not tell you whether the protein was made, where it sits on the cell, or whether the cell is one you could sort out and study. For immunology that is often the whole question: not which genes moved, but which cells are doing what.

Cytometry answers that, one cell at a time, by protein.

## The concept

### Two instruments, one idea

| | Flow cytometry | Mass cytometry (CyTOF) |
| --- | --- | --- |
| Label | Fluorescent antibodies | Antibodies tagged with rare metal isotopes |
| Readout | Light at different wavelengths | Time-of-flight mass spectrometry |
| Practical limit | About 10 to 28 parameters | About 40 to 50 parameters |
| Speed | Thousands of cells per second | Hundreds per second |
| Cells recoverable? | Yes, sorting is possible | No, the cell is vaporised |
| Cost and access | Widely available | Few centres |

The constraint in flow cytometry is **spectral overlap**: fluorochromes emit across wide, overlapping bands, so every added colour makes compensation harder. Metal isotopes do not overlap, which is why mass cytometry can carry so many markers. The price is losing the cells and losing speed.

```media
{"items": [{"kind": "image", "src": "media/spectral-flow-principle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13746239/", "title": "Conventional and spectral flow cytometry", "note": "Panel A: each fluorophore has its own channel, and because spectra overlap the signal must be compensated. Panel B: the machine records the whole spectrum and software separates the dyes. Mass cytometry solves the same overlap problem in another way, with metal tags; it is not drawn here.", "credit": "Zhu Y et al., Front Immunol 2026;17:2005073, Figure 1. CC BY 4.0.", "w": 1400, "h": 1046}]}
```

### What a TB panel is usually asking

1. **Which cells are present.** Lineage markers: CD3, CD4, CD8, CD14, CD19, CD56.
2. **What state they are in.** Activation: HLA-DR, CD38, CD69. Differentiation: CCR7, CD45RA, CD27. Exhaustion or regulation: PD-1, CTLA-4, PD-L1.
3. **What they produce.** Intracellular cytokine staining after short stimulation with Mtb antigens: IFN-gamma, TNF, IL-2, IL-17.

The third is the basis of **antigen-specific T cell assays**, which are IGRA's richer cousins. IGRA (lesson 03-07) gives one number, total IFN-gamma. Flow cytometry shows which T cells made it, and what else they made at the same time. The pattern of co-production has repeatedly been proposed to distinguish infection states, and has repeatedly proved less reproducible across cohorts than hoped.

### The honest limitation

Antibody panels are hypothesis-driven. You can only see the markers you chose. Single-cell RNA sequencing finds cell types you did not expect; cytometry quantifies the ones you did. The two are complementary, and increasingly combined, with antibody-derived tags read out alongside RNA in the same droplet.

```match
{"prompt": "Match the question to the better tool", "pairs": [["Is there an unexpected new cell population in this granuloma?", "Single-cell RNA sequencing"], ["What fraction of CD4 T cells make IFN-gamma and TNF after ESAT-6 stimulation?", "Flow cytometry with intracellular staining"], ["I need 40 protein markers on the same cell", "Mass cytometry"], ["I need to sort these cells and culture them", "Flow cytometry with sorting"]]}
```

### Spectral flow cytometry

There is a third kind of instrument between the two above. A spectral cytometer records the whole emission spectrum of each cell, then software separates the signal of each fluorophore. According to [Zhu et al. 2026](https://doi.org/10.3389/fimmu.2026.2005073), this allows about 30 to 50 markers, and panels of 40 or more colours have been validated. The instrument keeps the advantages of flow cytometry: cells stay alive and can be sorted.

The cost sits in the preparation. The software can only separate signals with correct reference spectra, so every fluorophore needs a single-stain sample, prepared from the same cells under the same conditions as the real samples. Tissues and cells also fluoresce by themselves, so the autofluorescence spectrum must go into the unmixing too.

### The controls you cannot skip

| Control | Question it answers |
| --- | --- |
| Single stain for each colour | The reference spectrum of each fluorophore |
| Unstained sample | How much these cells fluoresce on their own |
| Fluorescence-minus-one | Where positive ends and negative begins for that marker |
| Viability stain | Removes dead cells, which bind antibodies nonspecifically |

The rule for pairing antibodies with fluorophores is simple too: a dim antigen needs a bright fluorophore, while an abundant one can take a dimmer dye.

### Comparing the three platforms

| | Conventional flow | Spectral | Mass cytometry |
| --- | --- | --- | --- |
| Markers in practice | About 10 to 28 | About 30 to 50 | About 30 to 50 |
| Cells after measurement | Alive, sortable | Alive, sortable | Destroyed |
| Speed | Fastest | Fast | Slow |
| Preparation | Compensation | A library of reference spectra | Normalisation with metal beads |

Zhu et al. note a limit shared by all high-parameter platforms: results are hard to reproduce across batches, instruments and laboratories. A report should therefore state the instrument, the panel, the controls used and the unmixing method, not only percentages of cells.

### What cytometry has found in TB

[Esaulova et al. 2021](https://doi.org/10.1016/j.chom.2020.11.013) combined single-cell RNA sequencing with mass cytometry in macaque lungs. They compared three groups: latent infection, active TB and controls.

- In lungs with active TB: plasmacytoid dendritic cells increased, a population of interferon-responsive macrophages appeared, and T cells were strongly activated. These changes went with inflammation and disease, not with protection.
- In lungs with latent infection: natural killer cells increased, and a subset carrying CD27 was seen only in this group.
- In people: the frequency of natural killer cells in blood was higher in latent infection than in active TB.

This is a notable study design. Lung tissue says which marker to look for, and blood is where that marker can be measured in patients.

### Decisions that change the answer

1. **Fresh or frozen cells.** Frozen peripheral blood mononuclear cells lose granulocytes almost entirely. Questions about neutrophils need fresh whole blood.
2. **Time from draw to processing.** The longer the delay, the more activation markers shift.
3. **Antigen stimulation conditions.** Antigen, duration and the protein transport inhibitor all change cytokine results.
4. **How gates are drawn.** Save the strategy and use automated clustering where possible.
5. **How many cells you collect.** Rare populations need enough events; otherwise percentages swing widely.

## See it in practice

- **Gating is a judgement, so make it reproducible.** Save the gating strategy, use fluorescence-minus-one controls, and where possible use automated clustering so the analysis does not depend on who drew the boxes.
- **Stimulation conditions decide the answer.** Length of stimulation, antigen, and the protein transport inhibitor all change cytokine readouts. Two laboratories reporting different results often differ here, not in biology.
- **Batch applies here too.** Antibody lots drift. Run a reference sample, the same frozen PBMC aliquot, with every batch.
- **Frozen PBMC lose granulocytes.** If neutrophils matter to your question, you need fresh whole blood.

## Take it away

- Cytometry measures protein on single cells; flow cytometry allows sorting and is widely available, mass cytometry carries more markers but destroys the cells.
- A TB panel typically asks which cells are present, what state they are in, and what cytokines they make after antigen stimulation.
- Antigen-specific cytokine profiling is the detailed version of IGRA, and its proposed signatures have often failed to reproduce across cohorts.
- Panels only see the markers you chose, so cytometry quantifies known populations while single-cell RNA sequencing discovers unknown ones.
- Spectral instruments measure about 30 to 50 markers and keep cells alive, but depend on reference spectra and their controls.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Gating | Selecting the cells | A sequence of human-drawn boundaries that defines each population; a major source of between-laboratory variation |
| Polyfunctional T cell | A better T cell | A cell producing two or more cytokines at once; its protective meaning in TB is still unsettled |
| Compensation | A correction | Mathematically subtracting the signal one fluorochrome contributes to another detector |

## Further reading

- Esaulova E et al. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Nemes E et al. Prevention of M. tuberculosis infection with H4:IC31 vaccine or BCG revaccination. *N Engl J Med* 2018. [PMID 29996082](https://pubmed.ncbi.nlm.nih.gov/29996082/) · [DOI](https://doi.org/10.1056/NEJMoa1714021)
- Gideon HP et al. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)
- Zhu Y et al. Spectral flow cytometry for high-dimensional immune profiling: from technological advances to multimodal precision immunology. *Front Immunol* 2026. [PMID 43005481](https://pubmed.ncbi.nlm.nih.gov/43005481/) · [DOI](https://doi.org/10.3389/fimmu.2026.2005073) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13746239/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nasir Goronyo N et al. CD137 in tuberculosis: a scoping review of an emerging immune checkpoint at the crossroads of diagnosis, prognosis, and therapy. *Front Immunol* 2025. [PMID 41256867](https://pubmed.ncbi.nlm.nih.gov/41256867/) · [DOI](https://doi.org/10.3389/fimmu.2025.1682269) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12620493/)
