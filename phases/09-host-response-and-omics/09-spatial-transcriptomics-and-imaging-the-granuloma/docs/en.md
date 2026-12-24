# Spatial transcriptomics and imaging the granuloma

> A granuloma is not a bag of cells. It is a structure in which position decides fate.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 03-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every method so far destroys the tissue. Blood RNA, plasma protein, dissociated single cells: all of them throw away the one thing a granuloma is actually made of, which is arrangement. A granuloma is not a bag of cells. It is a structure in which position determines fate.

Spatial methods keep the map.

## The concept

### Two families of method

| Family | Examples | What it gives |
| --- | --- | --- |
| Spatial transcriptomics | Visium, GeoMx, MERFISH, Xenium | RNA for many genes, with coordinates; resolution from a 55 micrometre spot to single molecules |
| Highly multiplexed imaging | MIBI-TOF, CyCIF, CODEX, imaging mass cytometry | 20 to 60 proteins on one tissue section, at single-cell resolution |

### What imaging found in human granulomas

McCaffrey and colleagues used MIBI-TOF to image **37 proteins** in tissue from patients with active TB, and built an atlas mapping **19 cell subsets across 8 spatial microenvironments**.

The central finding was an **IFN-gamma-depleted microenvironment** enriched for:

- TGF-beta
- regulatory T cells
- IDO1-positive, PD-L1-positive myeloid cells

In other words, a zone that is actively immunoregulatory, sitting inside a lesion that textbooks describe as a site of IFN-gamma-driven protective immunity. The authors then showed that the same immunoregulatory trends appeared in a transcriptomic meta-analysis of peripheral blood, and that **PD-L1 expression was associated with progression to active TB and with treatment response**.

That is the pattern worth noticing: a spatial finding in tissue, confirmed as a measurable signal in blood. Tissue tells you what to look for; blood is what you can sample.

```media
{"items": [{"kind": "image", "src": "media/mibi-human-granuloma.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8810384/", "title": "A human TB granuloma imaged by MIBI-TOF", "note": "Panel b: the same granuloma, one protein per small tile. PD-L1 sits in the same area as CD11c and CD206, which are myeloid markers. Panel d: every cell is coloured by type, with macrophages (orange) in the middle and CD4 T cells (blue) towards the outside.", "credit": "McCaffrey EF et al., Nat Immunol 2022;23:318-329, Figure 1. CC BY 4.0. Panels b, d only, cropped.", "w": 389, "h": 432}]}
```

### Why position matters mechanistically

A bacterium in the caseous centre faces low oxygen, low pH and few immune cells. The same bacterium 200 micrometres away is surrounded by activated macrophages. In lesson 02-08 those two environments produce different bacterial physiology and different drug susceptibility; in lesson 13-07 they produce different drug penetration. Position is not decoration.

### Seeing it yourself

The **CyCIF Tuberculosis Granulomas Atlas** publishes multiplexed images of human TB granulomas that you can pan and zoom in a browser, channel by channel. Working through one lesion, turning markers on and off, teaches more about granuloma organisation in twenty minutes than a page of description.

- [CyCIF TB Granulomas Atlas (2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022)

**An activity.** Open the atlas, choose one granuloma, and answer three questions: where is the necrotic centre, where do T cells sit relative to it, and is there any region where macrophage markers and T cell markers overlap? Write down what you expected before you look.

```reveal
[
 {"q": "Why can a blood test be derived from a tissue imaging study?", "a": "Because the tissue work identifies which molecules and cell states matter. McCaffrey's group found an immunoregulatory programme in granulomas and then showed the same trends, including PD-L1, were detectable in blood transcriptomes."},
 {"q": "Why is an IFN-gamma-depleted zone surprising?", "a": "Because IFN-gamma-driven macrophage activation is the textbook protective mechanism in TB. Finding a regulated, suppressed zone inside the lesion shows the granuloma also contains the brake, not only the accelerator."}
]
```

### Which platform to choose

[Oh 2026](https://doi.org/10.3390/vaccines14020158) compares the spatial transcriptomics platforms used in infectious disease research:

| Platform | Resolution | Genes read |
| --- | --- | --- |
| Visium | 55 micrometre spots; the HD version about 2 micrometres | Whole transcriptome |
| GeoMx | Regions chosen by the user | A large gene panel |
| MERFISH | Below cell level | A chosen gene panel |
| Xenium | Molecules placed to 200 to 300 nanometres | A chosen gene panel |
| CosMx | Below cell level | About 6,000 RNAs |

The trade-off is clear. Sequencing-based methods read the whole transcriptome, but each spot holds several cells, usually 1 to 10. Imaging-based methods reach single cells but read only genes chosen in advance.

So the question decides the platform:

- You need to know **what is there** in the lesion: take a sequencing method.
- You know what to look for and need to know **which cell** expresses it: take an imaging method.

### Histology decides the quality of the data

RNA in tissue degrades quickly, and formalin-fixed paraffin-embedded blocks are usually fragmented. Oh advises formalin fixation of about 1 to 2 days followed by prompt embedding. Tissue from people with TB must be handled under the right biosafety conditions, and that requirement itself tends to stretch fixation beyond the ideal.

Before running a whole batch, measure an RNA integrity score on a test section. Necrotic tissue is the hardest of all, and the caseous centre is exactly what we most want to read.

### What spatial studies have shown

- The hypoxic necrotic core holds macrophages carrying immunosuppressive programmes, ringed by a cuff of T cells making interferon gamma.
- A macrophage subset marked by SPP1 forms a concentric layer around the necrosis and is thought to organise granuloma structure.
- [Lawrence and Tan 2025](https://doi.org/10.1021/acsinfecdis.4c00840) review the imaging work and note that granulomas differ even within one person. In a study of tissue from 14 people, the proportions of immune cell populations varied greatly between granulomas, some rich in B cells, others in T cells.

### Why position decides how well drugs work

Lawrence and Tan stress what spatial organisation means for treatment:

- Bacteria in the caseum divide little, so isoniazid, which acts on dividing bacteria, works poorly there.
- Pyrazinamide acts in an acidic environment.
- Bedaquiline and moxifloxacin penetrate the caseous centre poorly, so the concentration reaching the bacteria is lower than in blood.

In other words, one dose creates different pressure at points a few hundred micrometres apart inside the same lesion.

### Reading a paper that uses spatial methods

1. How many people, and how many granulomas? Many studies have only a few of each.
2. If spots hold several cells, "cell type" is an estimate from a deconvolution algorithm, not a direct observation.
3. Through which plane was the lesion cut? An off-centre section will miss the necrotic core.
4. Where did the tissue come from: surgical resection, diagnostic biopsy or autopsy? These three sources represent three different stages of disease.
5. Was the finding checked with a second method?

## See it in practice

- **Check the resolution.** A 55 micrometre spot contains many cells, so a Visium "cell type" is a deconvolution estimate, not an observation.
- **Check the panel.** Imaging sees what you stained for, with all the limits described in lesson 09-05.
- **Autofluorescence and tissue quality dominate.** Archived formalin-fixed blocks vary enormously, and necrotic tissue is the worst case.
- **Sample the whole lesion.** One section through a granuloma is a two-dimensional slice of a three-dimensional structure; which plane you cut changes what you see.

## Take it away

- Spatial methods preserve the one feature dissociation destroys: where each cell was.
- MIBI-TOF imaging of 37 proteins in human TB tissue mapped 19 cell subsets across 8 microenvironments.
- A key microenvironment was IFN-gamma-depleted and enriched for TGF-beta, regulatory T cells and IDO1-positive PD-L1-positive myeloid cells, showing active immunoregulation inside the lesion.
- The same immunoregulatory trends were detectable in blood, and PD-L1 was associated with progression and with treatment response.
- The CyCIF atlas lets you explore human granuloma images directly.
- Spots hold several cells, so the "cell type" from sequencing methods is an estimate, not a direct observation.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Spatial transcriptomics | Imaging RNA | Measuring RNA with retained coordinates, at resolution ranging from multi-cell spots to single molecules |
| Microenvironment | A region of the lesion | A statistically defined neighbourhood with a characteristic cell composition |
| Deconvolution | Analysis | Estimating which cell types make up a multi-cell measurement, using a reference dataset |

## Further reading

- McCaffrey EF et al. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022 (correction: *Nat Immunol* 2022;23:814). [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Gideon HP et al. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)
- Esaulova E et al. The immune landscape in tuberculosis reveals populations linked to disease and latency. *Cell Host Microbe* 2021. [PMID 33340449](https://pubmed.ncbi.nlm.nih.gov/33340449/) · [DOI](https://doi.org/10.1016/j.chom.2020.11.013)
- Oh T. Advances in Spatial Transcriptomics for Infectious Disease Research: Insight for Vaccine Development. *Vaccines (Basel)* 2026. [PMID 41746079](https://pubmed.ncbi.nlm.nih.gov/41746079/) · [DOI](https://doi.org/10.3390/vaccines14020158) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12944962/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Lawrence AE, Tan S. Building Spatiotemporal Understanding of Mycobacterium tuberculosis-Host Interactions. *ACS Infect Dis* 2025. [PMID 39847659](https://pubmed.ncbi.nlm.nih.gov/39847659/) · [DOI](https://doi.org/10.1021/acsinfecdis.4c00840) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11828672/)
