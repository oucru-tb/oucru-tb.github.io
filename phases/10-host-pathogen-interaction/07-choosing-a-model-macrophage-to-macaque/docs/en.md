# Choosing a model: macrophage to macaque

> A model that is wrong in a way irrelevant to your question is a good model.

**Phase:** 10 Host-pathogen interaction
**Type:** Learn
**Prerequisites:** 10-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every result in this phase came from a model, and no model is a patient. The question is never "is this model realistic" but "is this model adequate for this question". A model that is wrong in a way irrelevant to your question is a good model.

## The concept

### The ladder, and what each rung costs

| Model | Strengths | What it cannot show |
| --- | --- | --- |
| Macrophage cell line (THP-1, RAW) | Cheap, scalable, genetically tractable; the platform for CRISPR screens | Tissue architecture, adaptive immunity, donor variation |
| Primary human monocyte-derived macrophages | Human biology, donor genetic variation | Standardisation, large screens |
| iPSC-derived macrophages | Human, genetically editable, renewable | Maturation state differs from tissue macrophages |
| Granuloma-like 3D cultures | Some structure, human cells | Vasculature, full immune repertoire |
| Zebrafish larva, *M. marinum* | Live imaging of granuloma formation in a whole animal; forward genetics | No lungs; adaptive immunity immature at larval stage |
| Mouse, C57BL/6 and similar | In vivo, cheap, vast genetic toolkit | Does not form necrotic, hypoxic, caseous granulomas |
| Mouse, C3HeB/FeJ | Necrotic, hypoxic lesions, so drug penetration can be studied | Still a mouse; lesion variability is high |
| Rabbit, guinea pig | Caseation, cavitation in rabbits | Limited reagents and genetics |
| Macaque | The full human spectrum: latency, reactivation, varied granulomas | Cost, ethics, small numbers |

```media
{"items": [{"kind": "image", "src": "media/animal-model-share.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12256473/", "title": "Share of TB publications by animal species", "note": "Mice account for almost half, while non-human primates, the model closest to humans, make up only 1.5%. Popularity reflects cost and convenience, not resemblance to human disease. The numbers come from a PubMed search in November 2024.", "credit": "Schmidiger S and Portevin D, Front Cell Infect Microbiol 2025;15:1595076, Figure 1. CC BY 4.0.", "w": 781, "h": 562}]}
```

### Two specific points worth knowing

**The sst1 locus.** Kramnik and colleagues mapped a locus on mouse chromosome 1 controlling tuberculosis susceptibility, distinct from Nramp1 and acting in a lung-specific way. Susceptible mice developed extensive necrosis with unrestricted extracellular bacterial multiplication, while resistant mice formed interstitial granulomas and controlled the bacteria. This is why **C3HeB/FeJ mice form human-like necrotic lesions** and standard laboratory strains do not, and why drug studies in the two can disagree.

**Macaques.** Scanga and Flynn set out why non-human primates have become the reference model: they recapitulate the full spectrum of infection outcome and pathology seen in humans, including latency. The single-cell granuloma work in lesson 09-04 depended on this: the ability to count bacteria in individual granulomas within one animal, and to image them over time, exists in no other model.

### Choosing

Ask three questions in order:

1. **What is the claim?** "This bacterial gene is required in a necrotic lesion" is a different claim from "this gene is required in a macrophage".
2. **Which model can falsify it?** Not which one can support it.
3. **What is the known mismatch?** State it in the limitations before a reviewer does.

```order
{"prompt": "Order these models by increasing structural similarity to human TB lesions", "items": ["Macrophage cell line", "Primary human macrophages in 2D", "Zebrafish larval granuloma", "C57BL/6 mouse lung", "C3HeB/FeJ mouse necrotic lesion", "Macaque granuloma"]}
```

## See it in practice

- **Report the strain, the route, the dose and the time point.** Low-dose aerosol and high-dose intravenous infection are different diseases in the same animal.
- **Negative results are model-bound.** "No effect" in C57BL/6 does not transfer to a necrotic lesion.
- **Use the cheap model to generate and the expensive one to test.** Screens in cell lines, confirmation in primary cells, decisive questions in animals.
- **An in vitro result with a human genotype attached is often stronger than an in vivo result in an inbred mouse**, if the question is about human variation.

## Take it away

- The question is adequacy for a specific claim, not realism in general.
- The sst1 locus explains why C3HeB/FeJ mice form necrotic, hypoxic, human-like lesions while common laboratory strains do not.
- Macaques recapitulate the full human spectrum, including latency, which is why per-granuloma studies are done in them.
- Choose the model that can falsify the claim, and state the known mismatch yourself.
- Infection route, dose and time point are part of the model and must be reported.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Model | An animal experiment | A defined system chosen to answer a specific question, with known and stated mismatches |
| Caseation | Necrosis | A particular necrotic form with a cheese-like appearance, characteristic of human TB and absent in common mouse strains |
| Forward genetics | Gene editing | Starting from a phenotype and finding the responsible gene, as in the sst1 mapping |

## Further reading

- Scanga CA, Flynn JL. Modeling tuberculosis in nonhuman primates. *Cold Spring Harb Perspect Med* 2014. [PMID 25213189](https://pubmed.ncbi.nlm.nih.gov/25213189/) · [DOI](https://doi.org/10.1101/cshperspect.a018564)
- Kramnik I et al. Genetic control of resistance to experimental infection with virulent Mycobacterium tuberculosis. *Proc Natl Acad Sci U S A* 2000. [PMID 10890913](https://pubmed.ncbi.nlm.nih.gov/10890913/) · [DOI](https://doi.org/10.1073/pnas.150227197)
- Tobin DM et al. Host genotype-specific therapies can optimize the inflammatory response to mycobacterial infections. *Cell* 2012. [PMID 22304914](https://pubmed.ncbi.nlm.nih.gov/22304914/) · [DOI](https://doi.org/10.1016/j.cell.2011.12.023)
- Gideon HP et al. Multimodal profiling of lung granulomas in macaques reveals cellular correlates of tuberculosis control. *Immunity* 2022. [PMID 35483355](https://pubmed.ncbi.nlm.nih.gov/35483355/) · [DOI](https://doi.org/10.1016/j.immuni.2022.04.004)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Cooper AM, Pearl JE. The Mouse Model of Tuberculosis: Uses and Abuses. *Cold Spring Harb Perspect Med* 2026. [PMID 42045063](https://pubmed.ncbi.nlm.nih.gov/42045063/) · [DOI](https://doi.org/10.1101/cshperspect.a041820) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847528/)
- Nangpal P et al. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential and impediments. *Front Cell Infect Microbiol* 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/) · [DOI](https://doi.org/10.3389/fcimb.2025.1572547) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12095297/)
- Meade RK, Smith CM. Immunological roads diverged: mapping tuberculosis outcomes in mice. *Trends Microbiol* 2025. [PMID 39034171](https://pubmed.ncbi.nlm.nih.gov/39034171/) · [DOI](https://doi.org/10.1016/j.tim.2024.06.007) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13527666/)
