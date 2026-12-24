# B cells and antibodies

> The test that failed, and the question it was asking wrongly.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every textbook says TB is a cell-mediated disease and antibodies do not matter. Serological tests for TB were so bad that WHO issued a negative recommendation against them. So why is there now a serious literature on antibodies in TB?

## The concept

Both things are true at once, and the resolution is about **which antibodies**, not **how many**.

### Why serology failed

Commercial antibody tests for TB measured total antibody to crude mycobacterial antigens. They performed poorly: inconsistent sensitivity and specificity, high false-positive rates in people with prior exposure or NTM, and no ability to separate infection from disease. In 2011 WHO issued a negative policy recommendation against the use of these commercial serodiagnostic tests, the first time it had done so for any TB test. That recommendation still stands.

The failure is instructive. Almost everyone in a high-burden setting has antibodies to mycobacterial antigens. Measuring whether they are present answers a question nobody is asking.

### What the newer work asks instead

Rather than measuring antibody **quantity**, newer studies measure antibody **quality**: which Fc receptors the antibody engages, which glycans sit on the Fc region, and what effector functions the antibody actually triggers.

A study comparing people with latent infection and people with active disease found that the two groups' antibodies differed in these functional properties, not merely in amount. Antibodies from latently infected people showed distinct Fc glycosylation and were more effective at driving macrophage functions including inflammasome activation and killing of intracellular bacteria.

This reframes the question. Antibodies may contribute to control by arming innate cells, rather than by neutralising a free-floating organism.

```media
{"items": [{"kind": "image", "src": "media/antibody-functions.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12586064/", "title": "Effector functions of antibodies in M. tuberculosis infection", "note": "Beyond direct neutralisation, antibodies can promote phagocytosis, activate complement, and trigger neutrophils and NK cells. The figure collects possible functions; how much each contributes in people with TB is not well established.", "credit": "Li H and Li H, Front Immunol 2025;16:1682934, Figure 3. CC BY 4.0.", "w": 1400, "h": 796}]}
```

### What is still unknown

- Whether these functional differences are a **cause** of control or a **consequence** of a different bacterial burden.
- Whether an antibody-focused vaccine could induce them deliberately.
- Whether any of this can be turned into a test.

Be honest about this gap. The functional antibody work is a genuine and interesting line of research, and it has not yet changed any clinical practice.

```match
{"prompt": "Match each statement to whether it reflects current evidence.", "pairs": [["Commercial TB serology should not be used", "Established: a WHO negative recommendation"], ["Antibody quality differs between latent infection and disease", "Reported in functional studies"], ["Antibodies can arm macrophages to kill intracellular bacteria", "Shown in vitro"], ["An antibody titre can tell you if someone is protected", "Not established"], ["Antibody-based diagnosis is ready for clinics", "Not established"]]}
```

### Function, not titre; and a structure in the lung

**Titre is the wrong measurement.** Antibodies reactive to *M. tuberculosis* are found widely: in people with active disease, in people with infection, and in healthy controls. A 2026 perspective argues that their presence tells you almost nothing, because the capacity to control mycobacterial growth is **variable and present in only a proportion of individuals**. Antibodies that bind purified protein derivative, which is a mixture of degraded antigens from culture, are common but not uniformly functional.

What determines function is **Fc characteristics and epitope specificity**, not how much antibody is present. This is why serological tests for TB have failed repeatedly: they measure the quantity that does not matter. The authors propose high-throughput functional screening, using phagocytosis assays and direct mycobacterial binding, as the starting point for judging whether an antibody response is doing anything.

**B cells build structures, not just antibodies.** A second 2026 review describes **inducible bronchus-associated lymphoid tissue (iBALT)**, a tertiary lymphoid structure formed in the lung. It is a site where B cells and T cells meet and where high-affinity antibodies are generated, which means part of the adaptive response is organised locally in the lung rather than in distant lymph nodes. Recent work suggests **sex differences in iBALT formation** influence TB immunity, a finding worth watching because it offers one concrete mechanism behind epidemiological sex differences in TB.

*Sources: van Meijgaarden KE et al. Antibodies in tuberculosis: functional capacity as key determinant. 2026. [PMID 41563251](https://pubmed.ncbi.nlm.nih.gov/41563251/) · Dutt TS et al. B cells and iBALT in TB immunity and pathogenesis. 2026. [PMID 41716389](https://pubmed.ncbi.nlm.nih.gov/41716389/)*

```media
{"items": [{"kind": "image", "src": "media/ibalt-formation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12913489/", "title": "Proposed three stages in the formation of inducible bronchus-associated lymphoid tissue in TB", "note": "Persistent inflammation activates lung stromal cells (initiation). Chemokines draw in B and T cells (maturation). A positive feedback loop keeps the structure in place (maintenance). The authors present this as a putative mechanism.", "credit": "Dutt TS et al., Front Immunol 2026;17:1743572, Figure 1. CC BY 4.0.", "w": 1400, "h": 831}]}
```

### How the Fc decides: the specific evidence

The claim that function matters more than titre rests on a chain of testable experiments ([van Meijgaarden et al 2026](https://doi.org/10.1128/iai.00394-25)).

In humans the IgG subclasses are not equivalent. Antigen-specific IgG3 titres were lower in people with recurrent tuberculosis than in those without recurrence, and consistently with that, complement factors C4 and C3, which IgG3 activates, were lower in 23 percent of people with confirmed relapse among 130 with tuberculosis disease. IgG4 binding purified protein derivative, by contrast, was higher in people with active disease than in those with infection or treated disease. Depleting IgG4 from a sample increased the remaining antibodies' ability to drive neutrophil phagocytosis and to activate natural killer cells. Some antibodies are therefore not merely less effective but obstruct others by competing for the same antigenic sites.

The decisive experiment is to change the Fc while keeping antigen recognition fixed. A high-affinity human monoclonal antibody against arabinomannan protected mice when given with a mouse IgG2a Fc, but not as IgG1, and not as the D265A point mutant that cannot bind Fc receptors. Same binding site, same titre, entirely different outcome.

## See it in practice

- **Do not order TB serology.** If a commercial antibody test is offered in your setting, the WHO recommendation against it is the answer.
- **Do not dismiss B cells either.** B cells are present in granulomas, organised into follicle-like structures, and their presence correlates with better control in several models.
- **Read "antibodies in TB" papers carefully.** Ask whether the study measured titre or function, and whether the design can separate cause from consequence.

```reveal
[
 {"q": "Why did commercial TB serology fail so badly?", "a": "It measured the presence of antibody to crude antigens, which almost everyone in a high-burden setting has. It could not separate exposure, infection and disease, and had poor and inconsistent accuracy."},
 {"q": "What is the key difference between the old serology work and the current antibody research?", "a": "The old work measured how much antibody was present. The new work measures what the antibody does: Fc receptor engagement, glycosylation and the innate cell functions it triggers."}
]
```

## Take it away

- Commercial TB serology does not work and WHO recommends against it.
- Newer research measures antibody function and glycosylation rather than titre.
- Antibodies from latently infected people differ functionally from those in active disease, including in driving macrophage killing.
- None of this has yet produced a clinical test or a vaccine, and the direction of causation is unresolved.
- Changing the Fc while keeping the antigen-binding site abolishes protection, so an antibody titre says nothing about function.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Serology | An antibody test for TB | Measurement of antibody; for TB, discredited as a diagnostic |
| Fc glycosylation | A technical detail | Sugars on the antibody tail that determine which immune functions it triggers |
| Effector function | Killing by antibody | What the antibody makes other cells do, such as phagocytosis or inflammasome activation |

## Further reading

- Lu LL et al. A functional role for antibodies in tuberculosis. *Cell* 2016. [PMID 27667685](https://pubmed.ncbi.nlm.nih.gov/27667685/) · [DOI](https://doi.org/10.1016/j.cell.2016.08.072)
- O'Garra A et al. The immune response in tuberculosis. *Annu Rev Immunol* 2013. [PMID 23516984](https://pubmed.ncbi.nlm.nih.gov/23516984/) · [DOI](https://doi.org/10.1146/annurev-immunol-032712-095939)
- van Meijgaarden KE et al. Antibodies in tuberculosis: functional capacity as key determinant. *Infect Immun* 2026. [PMID 41563251](https://pubmed.ncbi.nlm.nih.gov/41563251/) · [DOI](https://doi.org/10.1128/iai.00394-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12890035/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- van Meijgaarden KE et al. Antibodies in tuberculosis: functional capacity as key determinant. *Infect Immun* 2026. [PMID 41563251](https://pubmed.ncbi.nlm.nih.gov/41563251/) · [DOI](https://doi.org/10.1128/iai.00394-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12890035/)
- Dutt TS et al. B cells and iBALT in TB immunity & pathogenesis. *Front Immunol* 2026. [PMID 41716389](https://pubmed.ncbi.nlm.nih.gov/41716389/) · [DOI](https://doi.org/10.3389/fimmu.2026.1743572) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12913489/)
- Li H, Li H. Different antibody isotypes against tuberculosis: what we know and what we need to know. *Front Immunol* 2025. [PMID 41200176](https://pubmed.ncbi.nlm.nih.gov/41200176/) · [DOI](https://doi.org/10.3389/fimmu.2025.1682934) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12586064/)
