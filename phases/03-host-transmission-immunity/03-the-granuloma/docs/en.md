# The granuloma

> A granuloma is a meeting place, not a wall: it can contain bacteria, feed them, or release them.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two people inhale *M. tuberculosis* from the same household contact. One never becomes ill. The other develops a cavity in the upper lobe a year later and coughs out millions of bacilli. Both formed granulomas. Understanding why granulomas succeed in one person and fail in another explains latency, reactivation, cavities, why treatment takes months, and why some drugs reach bacteria better than others.

## The concept

![Structure of a granuloma: necrotic core, macrophage layer and lymphocyte cuff (after Ramakrishnan 2012).](../figures/granuloma.svg)

A granuloma is an organised cluster of immune cells that forms around mycobacteria. It is the signature lesion of TB.

| Zone | Main cells | What happens |
| --- | --- | --- |
| Centre | Infected and dead macrophages, often **caseum** (cheese-like necrotic debris) | Bacteria survive extracellularly in caseum, often in a slow-growing, drug-tolerant state |
| Inner ring | Epithelioid macrophages, foamy (lipid-laden) macrophages, multinucleated giant cells | Tightly joined macrophages wall off the core; foamy cells feed necrosis |
| Outer ring | T cells, B cells, fibroblasts | Lymphocytes deliver signals such as IFN-γ and TNF; fibroblasts lay down collagen |

Granulomas are **dynamic**. In the same lung, some sterilise, some stay stable for decades, and some grow. Studies in macaques that tracked single lesions by PET-CT showed that each granuloma follows its own course, largely independent of its neighbours.

Three outcomes matter clinically:

1. **Containment.** Bacteria are killed or held in check, the lesion may calcify. This is TB infection without disease.
2. **Caseation and liquefaction.** The centre softens, erodes into an airway and empties: a **cavity** forms. Cavity walls hold huge numbers of bacilli and drive transmission.
3. **Dissemination.** If immunity fails (for example with HIV or TNF blockers), bacteria escape into blood and lymph, causing miliary TB or meningitis.

The bacterium is not passive. It manipulates host lipid metabolism to create foamy macrophages, and the ESX-1 secretion system helps it recruit new macrophages it can infect. The granuloma is partly built to the bacterium's advantage.

```order
{"prompt": "Put the steps of granuloma formation and failure in order.", "items": ["Alveolar macrophage engulfs inhaled bacilli", "Infected macrophages recruit more macrophages and other cells", "T cells arrive after the adaptive response is primed in lymph nodes", "An organised granuloma forms with a necrotic centre", "The caseous centre liquefies and erodes into an airway", "A cavity forms and bacilli are coughed out"], "explain": "Adaptive immunity arrives late, often 3 to 8 weeks after infection, which gives the bacterium time to multiply first."}
```

## See it in practice

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Pulmonary_tuberculosis_-_Granuloma_with_suppurative_necrosis_%286560253945%29.jpg", "href": "https://commons.wikimedia.org/wiki/File:Pulmonary_tuberculosis_-_Granuloma_with_suppurative_necrosis_(6560253945).jpg", "title": "A tuberculous granuloma under the microscope", "note": "Compare the layers here with the schematic above: a necrotic centre, a macrophage layer, a lymphocyte rim.", "credit": "Yale Rosen from USA, CC BY-SA 2.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/-_N%C3%A9crose_cas%C3%A9euse_mise_en_%C3%A9vidence_par_un_examen_anatomopathologique.png", "href": "https://commons.wikimedia.org/wiki/File:-_N%C3%A9crose_cas%C3%A9euse_mise_en_%C3%A9vidence_par_un_examen_anatomopathologique.png", "title": "Caseous necrosis: histology and gross specimen", "note": "Panel A is the histology, panel B the lung tissue itself. The word \"caseous\" comes from the cheese-like appearance in B.", "credit": "Wizi09, CC BY-SA 4.0, Wikimedia Commons"}, {"kind": "link", "href": "https://www.cycif.org/data/tuberculosis-granulomas-2022", "title": "Explore a real granuloma, cell by cell", "note": "A multiplexed imaging atlas of human TB granulomas. You can pan, zoom and switch markers in the browser.", "credit": "CyCIF / Laboratory of Systems Pharmacology, Harvard Medical School"}]}
```

**Explore real granuloma images.** The [TB Granulomas Atlas (CyCIF.org, 2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022) lets you browse highly multiplexed tissue images of TB granulomas, by feature and by stage. Look for the necrotic core, the macrophage ring and the lymphocyte cuff described above. Cite it as "CyCIF.org, RRID:SCR_016267".

```reveal
[
 {"q": "Activity: in the atlas, find one granuloma and describe its three zones in your own words.", "a": "Look for a central area with few intact nuclei (necrosis), a dense ring of large macrophage-marker-positive cells, and an outer zone rich in T-cell and B-cell markers. Compare an early and a late stage."},
 {"q": "Why do drugs struggle to reach bacteria in caseum?", "a": "Caseum has no blood vessels. Drugs must diffuse in, and some bind to the lipid-rich debris. Studies of drug penetration show rifampicin and pyrazinamide reach caseum relatively well, while some drugs such as moxifloxacin accumulate in cellular regions but penetrate caseum less. This is one reason treatment lasts months."}
]
```

- **Histopathology.** A biopsy of a lymph node showing caseating granulomas with acid-fast bacilli strongly supports TB. Non-caseating granulomas suggest other diagnoses too, such as sarcoidosis.
- **Imaging.** Calcified granulomas (Ghon focus, Ranke complex) on X-ray are scars of past infection. Cavities on X-ray signal high bacterial load and infectiousness.
- **TNF blockers.** Before starting anti-TNF drugs for arthritis or bowel disease, patients are screened for TB infection, because TNF holds granulomas together.

## Take it away

- A granuloma is an organised, changing structure: necrotic centre, macrophage ring, lymphocyte cuff.
- Lesions in one person evolve independently; containment, cavitation and spread can coexist.
- Cavities hold the most bacteria and drive transmission.
- Caseum protects drug-tolerant bacilli and limits drug penetration, one reason treatment is long.
- Losing TNF or CD4 T cells breaks containment.

## Check yourself

```quiz
[
 {"q": "Which cell type forms the tight inner ring of a mature granuloma?", "options": ["Neutrophils", "Epithelioid macrophages", "Plasma cells", "Eosinophils"], "answer": 1, "explain": "Epithelioid macrophages interlock like epithelial cells to wall off the core."},
 {"q": "A patient on infliximab develops disseminated TB. What is the main reason?", "options": ["Infliximab is toxic to the lung", "TNF is needed to maintain granulomas", "Infliximab kills T cells directly", "The patient was reinfected"], "answer": 1, "explain": "TNF signalling keeps granulomas organised. Blocking it lets contained infection reactivate and spread."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Granuloma | A wall that locks TB away | A dynamic immune structure that can contain, sustain or release bacteria |
| Caseum | Dead tissue with no bacteria | Necrotic debris where drug-tolerant bacilli survive |
| Cavity | A complication seen only late | The lesion that drives transmission, from a liquefied granuloma |
| Foamy macrophage | A fat-storing curiosity | Lipid-laden macrophage that the bacterium induces and that feeds necrosis |

## Further reading

- [TB Granulomas Atlas, CyCIF.org (2022)](https://www.cycif.org/data/tuberculosis-granulomas-2022): multiplexed tissue images to explore.
- Ramakrishnan L. Revisiting the role of the granuloma in tuberculosis. *Nat Rev Immunol* 2012. [PMID 22517424](https://pubmed.ncbi.nlm.nih.gov/22517424/) · [DOI](https://doi.org/10.1038/nri3211)
- Cadena AM, Fortune SM, Flynn JL. Heterogeneity in tuberculosis. *Nat Rev Immunol* 2017. [PMID 28736436](https://pubmed.ncbi.nlm.nih.gov/28736436/) · [DOI](https://doi.org/10.1038/nri.2017.69)
