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

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nangpal P et al. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential and impediments. *Front Cell Infect Microbiol* 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/) · [DOI](https://doi.org/10.3389/fcimb.2025.1572547) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12095297/)
- Cooper AM, Pearl JE. The Mouse Model of Tuberculosis: Uses and Abuses. *Cold Spring Harb Perspect Med* 2026. [PMID 42045063](https://pubmed.ncbi.nlm.nih.gov/42045063/) · [DOI](https://doi.org/10.1101/cshperspect.a041820) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847528/)
- Bomanji JB et al. Imaging Modalities in Tuberculosis. *Cold Spring Harb Perspect Med* 2026. [PMID 41912289](https://pubmed.ncbi.nlm.nih.gov/41912289/) · [DOI](https://doi.org/10.1101/cshperspect.a041827) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13322062/)
