# Innate immunity

> The first cells to meet M. tuberculosis are also the cells it lives in.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Why does a pathogen that is inhaled in tiny numbers so often survive the lung's defences? And why do some people exposed for years never even turn IGRA-positive? The answers start with innate immunity: the fast, non-specific responses of the first days and weeks.

## The concept

**Who meets the bacillus first.** Inhaled bacilli reach the alveoli and are taken up mainly by **alveolar macrophages**. Other innate cells follow: interstitial and monocyte-derived macrophages, **neutrophils**, **dendritic cells**, and innate-like lymphocytes such as NK cells, MAIT cells and γδ T cells ([O'Garra 2013](https://doi.org/10.1146/annurev-immunol-032712-095939)).

**How they sense it.** Pattern recognition receptors detect mycobacterial molecules: Toll-like receptors (especially TLR2) at the cell surface, C-type lectins such as Dectin-1 and the mannose receptor, and cytosolic sensors such as NOD2 and the cGAS–STING DNA-sensing pathway once bacterial material reaches the cytosol.

**How M. tuberculosis resists.** The bacillus is adapted to live inside macrophages ([Cambier 2014](https://doi.org/10.1016/j.cell.2014.11.024)):

| Host defence | Bacterial counter-move |
| --- | --- |
| Phagosome maturation and acidification | Blocks fusion with lysosomes |
| Recognition by surface receptors | Cell-envelope lipids mask or alter signalling |
| Killing inside the phagosome | ESX-1 secretion system damages the phagosome membrane and lets bacterial products reach the cytosol |
| Recruiting cells to clear infection | Recruits permissive macrophages that it can spread into |

**Slow start of adaptive immunity.** Infected dendritic cells move slowly to the lung-draining lymph node. As a result, T-cell priming is delayed by weeks compared with many other infections. During this time the bacteria multiply ([Ernst 2012](https://doi.org/10.1038/nri3259)).

**Inflammation as a double-edged sword.** Neutrophils and type I interferons are linked to tissue damage and worse outcomes, while IL-1 and TNF help control infection. The balance matters more than any single signal (lesson 03-13).

```media
{"items": [{"kind": "image", "src": "media/macrophage-response.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/", "title": "How the macrophage responds to M. tuberculosis infection", "note": "Bacterial factors are in brown and host factors in blue. Membrane damage by ESX-1 and PDIM leads to autophagy, which mainly protects the host, or to different forms of cell death.", "credit": "Warner DF et al., Nat Rev Microbiol 2025;23:788-804, Figure 4. CC BY 4.0.", "w": 800, "h": 719}]}
```

```match
{"prompt": "Match the innate component to its main role in TB.", "pairs": [["Alveolar macrophage", "First cell to take up inhaled bacilli"], ["Dendritic cell", "Carries antigen to the lymph node to prime T cells"], ["TLR2", "Senses mycobacterial lipoproteins at the cell surface"], ["cGAS–STING", "Senses bacterial DNA in the cytosol"], ["Neutrophil", "Abundant in active disease and linked to tissue damage"]]}
```

### Adaptive immunity is delayed at several steps

In mice, dendritic cells carrying *M. tuberculosis* reach the lymph node and prime T cells only after **9 to 11 days**. For many other respiratory pathogens this takes 1 to 3 days ([Ganchua 2020](https://doi.org/10.1371/journal.ppat.1008632)). More barriers follow ([Ramakrishnan 2012](https://doi.org/10.1038/nri3211), [Cambier 2014](https://doi.org/10.1016/j.cell.2014.11.024)):

1. **Late arrival.** Regulatory T cells specific for the bacterium slow effector T cells entering the granuloma.
2. **Poor recognition.** Within the granuloma only a few specific T cells make IFN-γ.
3. **Poor response.** Infected macrophages respond less to IFN-γ, and this spreads to uninfected macrophages nearby.

These barriers act in series. A vaccine that only puts more T cells in the blood may therefore not protect better.

### One receptor map, and one warning

A 2025 review assembles what is known about which pattern recognition receptors each cell type at the site of infection actually carries. The division of labour is sharper than a single diagram suggests.

- **Alveolar macrophages and dendritic cells** carry the full range: Toll-like receptors, C-type lectin receptors, NOD-like receptors, scavenger receptors, RIG-I-like receptors, complement receptors and Fc receptors.
- **Pulmonary epithelial cells** carry a narrower set: Toll-like receptors, NOD-like receptors, scavenger receptors and surfactant proteins. They sense the bacterium, but with a smaller vocabulary.

That difference has a practical consequence: the first cell a bacillus meets is not always the cell best equipped to recognise it, and the inflammatory signal that follows depends on which cell did the sensing.

**The warning.** The review frames the resulting inflammation as a double-edged sword. The same response that contains the bacterium damages tissue when it is excessive or uncontrolled, with high tumour necrosis factor alpha production the clearest example. This is the same curve seen in the granuloma lesson: the question is never whether the immune response is strong, but whether it is proportionate.

This is also why host-directed therapy is hard. A drug that raises innate activation may help one patient and harm another, depending on where that person already sits on the curve.

*Source: Mvubu NE. Innate immune recognition of Mycobacterium tuberculosis: receptor engagement and inflammatory outcomes at the site of infection. 2025. [PMID 40893408](https://pubmed.ncbi.nlm.nih.gov/40893408/)*

### Neutrophils: protective early, damaging late

Neutrophils are the most abundant circulating leukocyte and one of the hardest cells to place in TB, because their effect depends on when they act ([Raza 2026](https://doi.org/10.1007/s11033-026-12453-y)).

- **Timing decides the outcome.** In animal models neutrophils are most effective in the first week of infection; suboptimal activation at that point is followed by greater bacterial dissemination. Prolonged neutrophilia does not sustain that protection.
- **Active disease turns them pathogenic.** ESAT-6, CFP-10 and mannose-capped lipoarabinomannan together suppress the neutrophil oxidative burst and push the cell towards necrotic death, which favours bacterial persistence.
- **Extracellular traps work poorly against this organism.** Neutrophil extracellular traps are webs of extracellular DNA decorated with histones, antimicrobial peptides and neutrophil elastase. The thick lipid-rich envelope of *M. tuberculosis*, in particular lipoarabinomannan and trehalose-6,6-dimycolate, resists the peptides and the DNA-associated toxicity these traps deliver. The bacterium also carries nucleases (Rv1108c, Rv0888, Rv0631c) that may limit the damage, although Rv0888 has the opposite effect of triggering trap formation, so the role of these factors may be stage-specific.
- **Inside a granuloma, hypoxia changes the balance.** A hypoxic core reduces neutrophil apoptosis, so neutrophils live longer and keep releasing proteases, collagenases and oxidative radicals. Early granulomas depend on neutrophils for control; late granulomas are damaged by them.
- **Caseating granulomas accumulate extracellular DNA**, consistent with ongoing trap formation, and that DNA is enriched in the more stable Z-DNA conformation, suggesting a structurally robust, biofilm-like bacterial community.

This is the clearest example in TB immunology of a cell that cannot be labelled protective or harmful without saying when and where.

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/mtb-sem.jpg", "href": "https://commons.wikimedia.org/wiki/File:51638435426e102731be8o.png", "title": "Scanning electron micrograph of M. tuberculosis", "note": "The rods you count on a slide, seen in three dimensions.", "credit": "NIAID, CC BY 2.0, Wikimedia Commons", "w": 798, "h": 988}]}
```

- **Early clearance.** Some heavily exposed people stay TST- and IGRA-negative. One explanation studied is very early innate clearance before T cells are primed. This is still an active research question.
- **Zebrafish insights.** Transparent zebrafish larvae infected with *M. marinum* let researchers watch macrophages recruit more macrophages and form early granulomas in real time ([Pagán & Ramakrishnan 2018](https://doi.org/10.1146/annurev-immunol-032712-100022)).
- **Host-directed therapy** ideas, such as tuning IL-1 or type I interferon signalling, come from this biology (lesson 08-10).

## Take it away

- Alveolar macrophages are both the first defence and the bacillus's home.
- Innate sensing uses TLRs, C-type lectins and cytosolic sensors.
- ESX-1 lets the bacillus reach the cytosol and shape host signalling.
- Slow dendritic-cell migration delays T-cell priming by weeks.
- Inflammation must be balanced: too little and too much both harm.

## Check yourself

```reveal
[
 {"q": "Why does delayed T-cell priming matter in TB?", "a": "The bacteria multiply in the lung during the weeks before effector T cells arrive, so a larger bacterial population must then be controlled."},
 {"q": "Name two ways M. tuberculosis survives inside macrophages.", "a": "Blocking phagosome–lysosome fusion and damaging the phagosome membrane through ESX-1, among others."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Pattern recognition receptor | Immune sensor | A receptor that recognises conserved microbial molecules, such as TLR2 or NOD2 |
| Phagosome | The bubble the bacteria sit in | The membrane compartment formed when a cell engulfs a particle |
| ESX-1 | A virulence gene | A type VII secretion system that exports ESAT-6 and CFP-10 and damages host membranes |

## Further reading

- O'Garra A et al. The immune response in tuberculosis. *Annu Rev Immunol* 2013. [PMID 23516984](https://pubmed.ncbi.nlm.nih.gov/23516984/) · [DOI](https://doi.org/10.1146/annurev-immunol-032712-095939)
- Cambier CJ, Falkow S, Ramakrishnan L. Host evasion and exploitation schemes of Mycobacterium tuberculosis. *Cell* 2014. [PMID 25525872](https://pubmed.ncbi.nlm.nih.gov/25525872/) · [DOI](https://doi.org/10.1016/j.cell.2014.11.024)
- Ernst JD. The immunological life cycle of tuberculosis. *Nat Rev Immunol* 2012. [PMID 22790178](https://pubmed.ncbi.nlm.nih.gov/22790178/) · [DOI](https://doi.org/10.1038/nri3259)
- Pagán AJ, Ramakrishnan L. The formation and function of granulomas. *Annu Rev Immunol* 2018. [PMID 29400999](https://pubmed.ncbi.nlm.nih.gov/29400999/) · [DOI](https://doi.org/10.1146/annurev-immunol-032712-100022)
- Ramakrishnan L. Revisiting the role of the granuloma in tuberculosis. *Nat Rev Immunol* 2012. [PMID 22517424](https://pubmed.ncbi.nlm.nih.gov/22517424/) · [DOI](https://doi.org/10.1038/nri3211)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Mvubu NE. Innate immune recognition of Mycobacterium tuberculosis: receptor engagement and inflammatory outcomes at the site of infection. *Cell Surf* 2025. [PMID 40893408](https://pubmed.ncbi.nlm.nih.gov/40893408/) · [DOI](https://doi.org/10.1016/j.tcsw.2025.100150) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12396584/)
- Raza M et al. Neutrophils and tuberculosis - insights into immunobiology and pathogenesis. *Mol Biol Rep* 2026. [PMID 42517976](https://pubmed.ncbi.nlm.nih.gov/42517976/) · [DOI](https://doi.org/10.1007/s11033-026-12453-y)
