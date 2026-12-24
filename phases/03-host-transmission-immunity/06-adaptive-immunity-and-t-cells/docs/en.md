# Adaptive immunity and T cells

> CD4 T cells and IFN-γ are necessary for control, but they are not enough to guarantee it.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-05
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

People with advanced HIV get TB far more often. Children born with defects in the IL-12/IFN-γ pathway get severe disease from even BCG. So T cells clearly matter. Yet vaccines that boost T-cell IFN-γ responses have not reliably prevented TB. How can both be true?

## The concept

**The core axis.** Dendritic cells present mycobacterial antigens to naïve T cells in the lymph node. IL-12 drives **CD4 Th1** cells that make **IFN-γ** and TNF. IFN-γ activates macrophages to kill or restrict intracellular bacilli ([Cooper 2009](https://doi.org/10.1146/annurev.immunol.021908.132703)).

Evidence that this axis is necessary:

| Evidence | What it shows |
| --- | --- |
| Mice lacking IFN-γ die quickly after infection ([Flynn 1993](https://doi.org/10.1084/jem.178.6.2249)) | IFN-γ is essential in mice |
| Mendelian susceptibility to mycobacterial disease (inborn errors in IL-12/IFN-γ) ([Bustamante 2014](https://doi.org/10.1016/j.smim.2014.09.008)) | The pathway is essential in humans |
| HIV depletes CD4 T cells and sharply raises TB risk (lesson 03-08) | CD4 T cells are essential |
| Anti-TNF drugs reactivate TB (lesson 03-13) | TNF is essential |

**Other players.** CD8 T cells, Th17 cells, regulatory T cells, MAIT cells, γδ T cells and B cells all take part. Their exact protective roles in humans are still being worked out ([O'Garra 2013](https://doi.org/10.1146/annurev-immunol-032712-095939)).

**Why necessary is not sufficient.**

- T cells arrive late (lesson 03-05), when bacteria are already numerous.
- Inside the granuloma, T cells may not reach infected macrophages, and regulatory signals can dampen them (lesson 03-13).
- Too much IFN-γ or T-cell activation can also harm tissue.
- So the *amount* of IFN-γ in blood does not predict protection well (lesson 03-12).

**The link to diagnostics.** TST and IGRA read out T-cell memory to mycobacterial antigens. IGRAs use ESAT-6 and CFP-10, encoded in the RD1 region, which BCG lacks (lesson 03-07).

```order
{"prompt": "Put the steps of the Th1 response in order.", "items": ["Alveolar macrophages and dendritic cells take up bacilli", "Dendritic cells migrate to the lymph node", "Naïve CD4 T cells are primed and IL-12 drives Th1", "Th1 cells travel to the lung", "IFN-γ and TNF activate infected macrophages"], "explain": "This takes weeks in TB, much longer than in many acute infections."}
```

### Immunodominant does not mean protective

A 2026 review of the antigens recognised by human CD4+ and CD8+ T cells draws a distinction worth keeping separate in your head. An antigen can be:

- **immunodominant**, meaning commonly and strongly recognised by infected people;
- **protective**, meaning recognition is associated with control of the bacterium;
- **stage-specific**, meaning recognition differs between infection and disease;
- **displayed**, meaning an infected cell actually presents it on its surface, which matters most for CD8+ T cells.

These four properties do not travel together. Ag85A, B and C are the most studied antigens of the mycobacterial secretome and were built into early vaccine candidates on the strength of immunodominance alone. ESAT-6 and CFP10, encoded in the ESX type VII secretion loci, carry an unusually large number of defined epitopes, which is why the IGRA is built on them, but a strong response to them is a marker of infection rather than evidence of protection.

Two further complications. HLA diversity across human populations means an antigen dominant in one population may not be in another, which is a real issue for a vaccine intended for global use. And for CD8+ recognition specifically, whether the infected cell displays the antigen at all is often simply unknown.

The practical reading for this lesson: a strong T-cell response to an antigen tells you the immune system has seen the bacterium. It does not tell you the response is doing any good.

*Source: Lewinsohn DA et al. Immunodominant Tuberculosis Antigens Recognized by Human CD4+ and CD8+ T Cells. 2026. [PMID 41997731](https://pubmed.ncbi.nlm.nih.gov/41997731/)*

### The bacterium actively suppresses one arm of the T cell response

In humans the development of IL-17A-producing Th17 cells correlates with protection, yet not everyone develops such a response; in mice, experimental vaccines can elicit protective Th17 cells while primary infection produces almost none. A mouse study looked for the explanation of that paradox ([Zilinskas et al 2026](https://doi.org/10.7554/eLife.110008)).

The team first excluded simpler explanations: the absence of a Th17 response did not depend on the route of infection or its duration. Using *Tbx21*-deficient mice, they showed that the Th1 response the bacterium drives itself limits Th17 production, and does so independently of IFN-γ.

The second part identifies two bacterial factors. The ESX-1 type VII secretion system and the lipid phthiocerol dimycocerosate both suppress Th17 responses. Mice infected with ESX-1 or PDIM mutants had significantly more Th17 cells and more IL-17A in the lungs, and infecting IL-17A-deficient animals partially restored the virulence of those mutants. The mechanism does not run through type I interferon as might be expected: both factors reduce production of IL-23, the cytokine that promotes Th17 differentiation, in dendritic cells of the mediastinal lymph nodes.

The diagnostic implication is worth noting too. IGRA tests measure the Th1 response through IFN-γ, the arm the bacterium leaves intact. The Th17 arm, which correlates with protection in humans, lies outside what routinely used tests measure, so a positive IGRA says nothing about that arm of the response.

This is mouse data. The direction of the reasoning is worth keeping: when an arm of the immune response is missing in natural infection, the reason may be that the pathogen actively prevents it rather than that the host cannot mount it.

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/tcell-balance.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9797505/", "title": "T cells hold the balance in the lesion", "note": "The left shows where the cells come from: tissue-resident cells and cells arriving from the blood. The centre is the push and pull on the CD8+ T cell: Treg, MDSC and tolerogenic dendritic cells hold it back, CD4+ T cells and NK cells drive it on. Too little control and the bacteria grow; too much inflammation and the tissue is destroyed.", "credit": "Ashenafi S, Brighenti S. Front Immunol 2022;13:1059725, Figure 3. CC BY 4.0.", "w": 900, "h": 375}]}
```

- **Clinic.** Ask about HIV, anti-TNF biologics, steroids and transplant drugs in anyone with possible TB, because each weakens part of this axis.
- **Children with disseminated BCG disease** should be referred for immunological work-up for IL-12/IFN-γ pathway defects.
- **Vaccine trials** now measure many T-cell features, not just IFN-γ, because IFN-γ alone has not predicted protection.

## Take it away

- CD4 Th1 cells, IFN-γ and TNF are necessary for TB control.
- Human genetics, HIV and anti-TNF drugs all prove this.
- Many other cell types contribute, and their roles are still being defined.
- More IFN-γ does not mean more protection.
- TST and IGRA measure T-cell memory.
- The missing Th17 response in natural infection may be bacterial suppression, with ESX-1 and the lipid PDIM reducing IL-23 in dendritic cells.

## Check yourself

```reveal
[
 {"q": "Give two pieces of human evidence that the IL-12/IFN-γ axis is essential.", "a": "Inborn errors of IL-12/IFN-γ immunity cause severe mycobacterial disease; HIV-related CD4 loss raises TB risk."},
 {"q": "Why might a vaccine that raises IFN-γ responses still fail?", "a": "IFN-γ is necessary but not sufficient. Timing, location in tissue, other cell types and regulation all shape control."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Th1 cell | Good T cell | A CD4 T-cell subset driven by IL-12 that makes IFN-γ |
| IFN-γ | The TB cytokine | A cytokine that activates macrophages; essential but not a measure of protection |
| MSMD | Rare immune disease | Inborn errors of IL-12/IFN-γ immunity that cause severe disease from weak mycobacteria |

## Further reading

- Cooper AM. Cell-mediated immune responses in tuberculosis. *Annu Rev Immunol* 2009. [PMID 19302046](https://pubmed.ncbi.nlm.nih.gov/19302046/) · [DOI](https://doi.org/10.1146/annurev.immunol.021908.132703)
- Flynn JL et al. An essential role for interferon gamma in resistance to Mycobacterium tuberculosis infection. *J Exp Med* 1993. [PMID 7504064](https://pubmed.ncbi.nlm.nih.gov/7504064/) · [DOI](https://doi.org/10.1084/jem.178.6.2249)
- Bustamante J et al. Mendelian susceptibility to mycobacterial disease: genetic, immunological, and clinical features of inborn errors of IFN-γ immunity. *Semin Immunol* 2014. [PMID 25453225](https://pubmed.ncbi.nlm.nih.gov/25453225/) · [DOI](https://doi.org/10.1016/j.smim.2014.09.008)
- O'Garra A et al. The immune response in tuberculosis. *Annu Rev Immunol* 2013. [PMID 23516984](https://pubmed.ncbi.nlm.nih.gov/23516984/) · [DOI](https://doi.org/10.1146/annurev-immunol-032712-095939)
- Zilinskas A et al. Mycobacterium tuberculosis suppresses protective Th17 responses during primary infection. *eLife* 2026. [PMID 42924856](https://pubmed.ncbi.nlm.nih.gov/42924856/) · [DOI](https://doi.org/10.7554/eLife.110008) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13694095/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Lefrançais E et al. Finding and filling the knowledge gaps in mechanisms of T cell-mediated TB immunity to inform vaccine design. *Nat Rev Immunol* 2025. [PMID 40514544](https://pubmed.ncbi.nlm.nih.gov/40514544/) · [DOI](https://doi.org/10.1038/s41577-025-01192-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12720485/)
- Lewinsohn DA et al. Immunodominant Tuberculosis Antigens Recognized by Human CD4+ and CD8+ T Cells. *Cold Spring Harb Perspect Med* 2026. [PMID 41997731](https://pubmed.ncbi.nlm.nih.gov/41997731/) · [DOI](https://doi.org/10.1101/cshperspect.a041816) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13552263/)
