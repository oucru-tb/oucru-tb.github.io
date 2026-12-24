# Studying immunity in tissue: models and imaging

> Blood shows what is passing by. Tissue shows where the fight actually happens.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-03
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Most human TB immunology uses blood, because it is easy to collect. But the bacteria live in the lung, inside granulomas whose cell neighbourhoods differ from lesion to lesion. To understand protection and pathology we need models and methods that look inside tissue. Each has strengths and blind spots.

## The concept

| Model | Strengths | Limits |
| --- | --- | --- |
| Zebrafish larvae with *M. marinum* | Transparent; watch granuloma formation live; genetic tools ([Pagán & Ramakrishnan 2018](https://doi.org/10.1146/annurev-immunol-032712-100022)) | Different pathogen and host; no lungs |
| Mice | Cheap, many genetic tools and reagents | Common strains do not form human-like necrotic granulomas |
| Non-human primates (macaques) | Human-like spectrum and granulomas; each lesion can be tracked ([Lin 2014](https://doi.org/10.1038/nm.3412); [Darrah 2020](https://doi.org/10.1038/s41586-019-1817-8)) | Expensive, few animals, ethical limits |
| Human tissue (surgery, autopsy, biopsy) | The real disease ([McCaffrey 2022](https://doi.org/10.1038/s41590-021-01121-x)) | Biased to patients who need surgery; one time point |

**Imaging methods.**

- **Histology** (H&E, Ziehl–Neelsen) shows structure and acid-fast bacilli.
- **Multiplexed imaging** stains one section for dozens of proteins, such as cyclic immunofluorescence (CyCIF) or mass-spectrometry-based imaging (MIBI). It shows which cell types sit next to each other.
- **Spatial transcriptomics** measures RNA in place.
- **PET-CT** in patients and macaques follows the activity of individual lesions over time.

**What spatial data adds.** In human granulomas, multiplexed imaging mapped regulatory myeloid cells near the core and fewer activated T cells, suggesting why T cells may not reach infected cells ([McCaffrey 2022](https://doi.org/10.1038/s41590-021-01121-x)).

```media
{"items": [{"kind": "image", "src": "media/macaque-petct.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7015856/", "title": "PET-CT of rhesus macaque lungs after M. tuberculosis challenge, by route of BCG vaccination", "note": "Each row is a group: unvaccinated, low- and high-dose intradermal, intravenous (IV), aerosol (AE), and aerosol plus intradermal. Orange to yellow marks inflammation. Most animals in the intravenous group had almost no lesions. The primate model lets researchers follow individual lesions over time.", "credit": "Darrah PA et al., Nature 2020;577:95-102, Figure 2. CC BY 4.0. Panels ab only, cropped.", "w": 641, "h": 437}]}
```

### No model gives the whole picture, and that is the point

A 2025 overview of model systems for TB research sets out what each one can and cannot do. Its central conclusion is worth stating plainly: **none of the available models reproduces human infection, disease and progression completely.**

- **In vitro and ex vivo macrophage infection models** have been used extensively to study bacterial physiology. They isolate one interaction cleanly, at the cost of everything else.
- **Animal models** have produced most of what is known about pathogenesis and host response, and remain the basis for evaluating drug regimens and vaccine candidates. Each species reproduces some features of human disease and misses others.
- **Omics approaches** have deepened understanding of the host-pathogen interface, and can be applied across any of these systems.
- **Three-dimensional tissue models** are newer and sit between cell culture and animals.

How to use this when reading a paper. A finding is a statement about the model as much as about the disease. Before accepting a mechanism, ask which model produced it, which features of human TB that model does reproduce, and whether the finding has been seen in a second, structurally different system. A mechanism confirmed in a macrophage monolayer and in a granuloma model carries more weight than one shown twice in the same kind of experiment.

*Source: Nangpal P et al. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential. 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/)*

### Which granuloma does each model reproduce?

The most important difference between models is whether they form necrotic granulomas, because necrosis drives lung damage and transmission ([Pagán 2018](https://doi.org/10.1146/annurev-immunol-032712-100022)).

| Host and pathogen | Necrotic granulomas |
| --- | --- |
| Humans and macaques with *M. tuberculosis* | Yes |
| Zebrafish and goldfish with *M. marinum* | Yes |
| Most mouse strains with *M. tuberculosis* | No |
| Certain mouse strains with immune defects | Yes |
| Leopard frogs and medaka with *M. marinum* | No |

The same pathogen can make two kinds of granuloma in two hosts. Results on necrosis, cavitation or drug penetration from ordinary mice therefore do not carry straight over to people.

Zebrafish larvae have no adaptive immunity yet still form granulomas with epithelioid macrophages. The first steps of granuloma formation therefore need only innate immunity, contrary to the older view that T cells are required.

**Macaques and thoracic nodes.** PET-CT in macaques can follow lymph nodes as well as lung. Imaging does not fully mirror bacterial status, though: 96.3% of strongly FDG-avid nodes held live bacteria, but so did 40 of 240 nodes not visible on PET ([Ganchua 2020](https://doi.org/10.1371/journal.ppat.1008632)).

### Granuloma-like structures built from human blood cells

One increasingly used model is the granuloma-like structure, produced by infecting human peripheral blood mononuclear cells with *M. tuberculosis* and letting them organise themselves ([Mastrostefano et al 2026](https://doi.org/10.1093/femsre/fuag053)).

The model reproduces several features of early granuloma formation. Monocytes differentiate into macrophages even without added cytokines or growth factors. Lymphocytes are indispensable: cultured as isolated macrophages, the cells still permit bacterial replication but do not organise into three-dimensional aggregates and do not become epithelioid cells or multinucleated giant cells. Aggregate formation comes with an inflammatory phase dominated by TNF-α, IFN-γ, IL-6, IL-8 and IL-12, usually peaking within the first 5 to 6 days; from day 6 to 8, IL-10 rises while TNF-α and IFN-γ fall.

The donor's immune background changes the result: lymphocytes from donors with latent infection promote stronger aggregate formation, higher cytokine production and better bacterial control. So does the infecting strain: across 14 clinical strains from five lineages, CD4 and CD8 T cell activation correlated negatively with bacterial growth rate, with ancestral lineage 1 and lineage 5 strains eliciting the strongest responses and modern Beijing strains the weakest.

The limits should be stated plainly. Over a typical two-week culture these aggregates develop neither compact organisation nor a necrotic caseous core, and neutrophils and antigen-experienced T and B cell responses are absent or underrepresented. The model describes the early, innate phase of the host response, not a mature granuloma.

## See it in practice

**Explore real images.** The [CyCIF TB Granulomas Atlas (CyCIF.org, 2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022) lets you zoom through multiplexed images of TB granulomas in your browser. Try this:

1. Open the atlas and find the necrotic core.
2. Turn on macrophage and T-cell markers. Where are T cells relative to the core?
3. Compare two lesions. Do they look alike?

Cite the atlas as "CyCIF.org, RRID:SCR_016267".

```match
{"prompt": "Match the question to the best method.", "pairs": [["Watching macrophages recruit to an early granuloma in real time", "Zebrafish larvae imaging"], ["Which cells sit next to T cells in a human granuloma", "Multiplexed tissue imaging"], ["Whether one lesion grows while another heals in the same host", "Serial PET-CT in macaques"], ["Gene expression in place across a lesion", "Spatial transcriptomics"]]}
```

## Take it away

- Blood is easy to sample but does not show what happens in lesions.
- Each model answers some questions and misleads on others.
- Multiplexed imaging shows cell neighbourhoods inside granulomas.
- Lesions differ, even within one person.
- Public atlases let anyone explore real TB tissue images.
- Granuloma-like structures from human blood cells reproduce the early host response, without a caseous necrotic core and without antigen-experienced lymphocyte responses.

## Check yourself

```reveal
[
 {"q": "Why are macaques valuable despite their cost?", "a": "They develop a human-like spectrum of TB and granuloma types, and individual lesions can be followed."},
 {"q": "What is one bias of studies using resected human lung?", "a": "Patients who need surgery may not represent typical TB, and tissue shows only one time point."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Multiplexed imaging | Colour staining | Staining one tissue section for many markers at once to map cell types in place |
| Spatial transcriptomics | Gene expression | Measuring RNA while keeping its position in tissue |
| Necrotic core | Dead centre | Caseous centre of a granuloma, made of dead cells and lipids |

## Further reading

- Pagán AJ, Ramakrishnan L. The formation and function of granulomas. *Annu Rev Immunol* 2018. [PMID 29400999](https://pubmed.ncbi.nlm.nih.gov/29400999/) · [DOI](https://doi.org/10.1146/annurev-immunol-032712-100022)
- Lin PL et al. Sterilization of granulomas is common in active and latent tuberculosis despite within-host variability in bacterial killing. *Nat Med* 2014. [PMID 24336248](https://pubmed.ncbi.nlm.nih.gov/24336248/) · [DOI](https://doi.org/10.1038/nm.3412)
- Darrah PA et al. Prevention of tuberculosis in macaques after intravenous BCG immunization. *Nature* 2020. [PMID 31894150](https://pubmed.ncbi.nlm.nih.gov/31894150/) · [DOI](https://doi.org/10.1038/s41586-019-1817-8)
- McCaffrey EF et al. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022. [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Ramakrishnan L. Revisiting the role of the granuloma in tuberculosis. *Nat Rev Immunol* 2012. [PMID 22517424](https://pubmed.ncbi.nlm.nih.gov/22517424/) · [DOI](https://doi.org/10.1038/nri3211)
- [CyCIF TB Granulomas Atlas, CyCIF.org (2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022), RRID:SCR_016267.
- Mastrostefano E et al. Granuloma-like structures in tuberculosis: a critical review of their biology, quantitation and use. *FEMS Microbiol Rev* 2026. [PMID 42905457](https://pubmed.ncbi.nlm.nih.gov/42905457/) · [DOI](https://doi.org/10.1093/femsre/fuag053) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13741237/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nangpal P et al. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential and impediments. *Front Cell Infect Microbiol* 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/) · [DOI](https://doi.org/10.3389/fcimb.2025.1572547) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12095297/)
- Meade RK, Smith CM. Immunological roads diverged: mapping tuberculosis outcomes in mice. *Trends Microbiol* 2025. [PMID 39034171](https://pubmed.ncbi.nlm.nih.gov/39034171/) · [DOI](https://doi.org/10.1016/j.tim.2024.06.007)
- Xie YL et al. The role of medical imaging in translational research into early pulmonary tuberculosis. *Int J Infect Dis* 2026. [PMID 41802585](https://pubmed.ncbi.nlm.nih.gov/41802585/) · [DOI](https://doi.org/10.1016/j.ijid.2026.108521)
