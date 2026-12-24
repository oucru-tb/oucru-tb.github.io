# Epigenetics and trained immunity readouts

> Innate immunity was supposed to have no memory. A TB vaccine proved otherwise.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 03-15
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Innate immunity was supposed to have no memory. That was the textbook division: lymphocytes remember, monocytes and macrophages do not. Yet BCG, a vaccine against TB, has been associated for decades with reduced all-cause infant mortality far beyond what protection against TB could explain.

Either the epidemiology was wrong, or the textbook was.

## The concept

### Trained immunity

Kleinnijenhuis and colleagues vaccinated healthy adult volunteers with BCG and then stimulated their cells with unrelated bacteria and fungi. The result:

- A four- to sevenfold increase in IFN-gamma production, which is the expected T cell response.
- A **twofold increase in monocyte-derived cytokines, TNF and IL-1beta, in response to unrelated pathogens** such as *Candida* and *Staphylococcus*.
- The enhanced monocyte function persisted for at least **3 months** after vaccination, accompanied by higher CD11b and TLR4.
- The effect ran through the **NOD2** receptor and was mediated by increased **histone 3 lysine 4 trimethylation**, an activating chromatin mark.
- In SCID mice, which have no T or B lymphocytes, BCG still protected against disseminated candidiasis: 100% survival versus 30% in controls.

That last experiment is the decisive one. Protection without lymphocytes cannot be classical adaptive memory.

### How it is measured

The epigenome is the layer that makes this measurable. The relevant assays:

| Assay | What it reads |
| --- | --- |
| ChIP-seq for H3K4me3, H3K27ac | Where activating histone marks sit across the genome |
| ATAC-seq | Which chromatin is open and therefore available to transcription factors |
| Bisulfite sequencing, methylation arrays | DNA methylation, a more stable mark |
| Functional restimulation | Cytokine output after a second, unrelated stimulus: the definition of the trained state |

The last row is not optional. An epigenetic mark is a hypothesis; trained immunity is a **functional** claim and needs a functional readout.

```media
{"items": [{"kind": "image", "src": "media/trained-immunity-epigenetics.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13842775/", "title": "Layers of epigenetic regulation in trained immunity", "note": "Panel A shows the histone marks usually measured: H3K4me3 at promoters, H3K4me1 and H3K27ac at enhancers. Panel B is a proposed model of how cells keep the imprint after the first stimulus has gone. The authors state that it is not known whether it holds for every cell type.", "credit": "Deng Y et al., Front Immunol 2026;17:1966923, Figure 2. CC BY 4.0.", "w": 1400, "h": 924}]}
```

### The human challenge experiment

Arts and colleagues went further in a randomised, placebo-controlled human study. BCG vaccination induced genome-wide epigenetic reprogramming of monocytes and **protected against experimental infection with an attenuated yellow fever vaccine strain**. Reduction in viraemia correlated with upregulation of **IL-1beta**, not with the specific IFN-gamma response.

A TB vaccine reducing a viral infection in humans, through monocytes, is as clean a demonstration of the concept as the field has.

### Why this matters for TB

- It changes what a TB vaccine might be asked to do, and what endpoint a trial should measure.
- It offers a mechanism for BCG's non-specific effects, which are a live policy question in infant immunisation schedules.
- It connects to lesson 03-15 on BCG and to the search for correlates of protection in lesson 09-01 and lesson 03-12: if protection can be innate and epigenetic, a T cell-only correlate was never going to be enough.

```reveal
[
 {"q": "Why was the SCID mouse experiment decisive?", "a": "SCID mice have no T or B cells, so any BCG-induced protection against Candida must come from innate cells. It rules out classical adaptive memory as the explanation."},
 {"q": "Why is a chromatin mark not sufficient evidence of trained immunity?", "a": "Because trained immunity is defined functionally, as an enhanced response to a second unrelated stimulus. The epigenetic mark is a proposed mechanism; without restimulation data it is only a correlate."}
]
```

### When immune readouts and protection do not match

The most important lesson in this field is the gap between two kinds of endpoint. A systematic review and meta-analysis of BCG revaccination shows that gap plainly ([Ali et al 2026](https://doi.org/10.1080/21645515.2026.2630512)). The authors pooled six randomised controlled trials with more than 2,400 previously vaccinated participants, mostly adolescents and young adults.

**On protection against infection, the result was negative.** Revaccination did not reduce initial QuantiFERON conversion, with a risk ratio of 0.99 (95% CI 0.80 to 1.21). For sustained conversion the risk ratio was 0.80 (0.46 to 1.39), also not significant and with high heterogeneity between studies.

**On immune responses, the result was positive but small.** CD8+ T cell responses and cytokine-producing CD4+ T cell responses both rose significantly, while natural killer cell, gamma delta T cell and NKT-like responses did not, and were highly heterogeneous.

**On non-specific effects there was a notable finding.** Revaccination reduced upper respiratory tract infections, with a risk ratio of 0.37 (0.19 to 0.73), rated high certainty with low heterogeneity. In exchange, local reactions and fever increased: the risk ratio was 2.38 for unsolicited adverse events and 3.44 for pyrexia.

One detail matters especially for this lesson. In the trial reporting monocyte TNF-alpha responses, the canonical functional readout of trained immunity, the change between the revaccination and placebo groups was negligible.

Read the result at its true weight. Four of the six trials were judged at high risk of bias, several outcomes pool only two studies, and the efficacy endpoint is test conversion rather than TB disease. The earlier trial by Nemes et al found that BCG revaccination reduced sustained infection, and the question is not closed.

Still, the authors' conclusion is what to carry into study design: **measurable immune activation is not measurable protection**. An epigenetic mark or a raised cytokine level is a hypothesis about mechanism. Until a validated correlate of protection exists, trials must measure clinical outcomes.

## See it in practice

- **Specify the second stimulus.** Trained immunity experiments are defined by the pair: the training agent and the unrelated restimulation. A paper that reports only the first is incomplete.
- **Mind the timing.** Effects measured at 2 weeks, 3 months and 1 year are different claims. Kleinnijenhuis showed persistence to at least 3 months.
- **Separate trained immunity from tolerance.** The same machinery can produce a reduced response, as in endotoxin tolerance. Direction depends on the stimulus and the dose.
- **It is a live question whether this helps or harms in TB itself.** Enhanced inflammation is not automatically protective, as the granuloma lessons and the LTA4H story in lesson 10-06 both show.

## Take it away

- Trained immunity is a functional, epigenetically encoded change in innate cells that alters the response to later, unrelated stimuli.
- BCG raised monocyte TNF and IL-1beta responses to unrelated pathogens about twofold for at least 3 months, through NOD2 and H3K4 trimethylation.
- BCG protected SCID mice, which lack T and B cells, against disseminated candidiasis, showing the effect is not adaptive memory.
- In a randomised human challenge study, BCG reduced yellow fever vaccine viraemia, correlating with IL-1beta rather than IFN-gamma.
- The field's standard of proof is a functional restimulation experiment, not a chromatin mark alone.
- In a meta-analysis of six trials, BCG revaccination did not reduce QuantiFERON conversion but did reduce upper respiratory tract infections, risk ratio 0.37.
- Measurable immune activation is not measurable protection: epigenetic marks and cytokine levels are mechanistic hypotheses, not substitutes for clinical endpoints.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Trained immunity | Innate memory | A functionally enhanced innate response to an unrelated second stimulus, encoded epigenetically and metabolically |
| H3K4me3 | An epigenetic switch | Trimethylation of histone 3 lysine 4, a mark associated with active or poised promoters |
| Non-specific effects | Vaccine side effects | Effects of a vaccine on diseases other than the one it targets, here beneficial |

## Further reading

- Kleinnijenhuis J et al. Bacille Calmette-Guerin induces NOD2-dependent nonspecific protection from reinfection via epigenetic reprogramming of monocytes. *Proc Natl Acad Sci U S A* 2012. [PMID 22988082](https://pubmed.ncbi.nlm.nih.gov/22988082/) · [DOI](https://doi.org/10.1073/pnas.1202870109)
- Arts RJW et al. BCG vaccination protects against experimental viral infection in humans through the induction of cytokines associated with trained immunity. *Cell Host Microbe* 2018. [PMID 29324233](https://pubmed.ncbi.nlm.nih.gov/29324233/) · [DOI](https://doi.org/10.1016/j.chom.2017.12.010)
- Nemes E et al. Prevention of M. tuberculosis infection with H4:IC31 vaccine or BCG revaccination. *N Engl J Med* 2018. [PMID 29996082](https://pubmed.ncbi.nlm.nih.gov/29996082/) · [DOI](https://doi.org/10.1056/NEJMoa1714021)
- Ali SH et al. Efficacy, immunogenicity, and safety of BCG revaccination against Mycobacterium tuberculosis: a systematic review and meta-analysis. *Hum Vaccin Immunother* 2026. [PMID 41689765](https://pubmed.ncbi.nlm.nih.gov/41689765/) · [DOI](https://doi.org/10.1080/21645515.2026.2630512) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12915884/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Sundaram K et al. Epigenetic modulation in tuberculosis - mycobacterial defense mechanism to host immune responses. *Front Immunol* 2026. [PMID 42746448](https://pubmed.ncbi.nlm.nih.gov/42746448/) · [DOI](https://doi.org/10.3389/fimmu.2026.1943755) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13576054/)
- Ding X et al. Epigenetic reprogramming in tuberculosis: mechanisms of immune evasion and host-directed therapies. *Biochem Pharmacol* 2026. [PMID 42055141](https://pubmed.ncbi.nlm.nih.gov/42055141/) · [DOI](https://doi.org/10.1016/j.bcp.2026.118010)
- Singh PR, Nagaraja V. Epigenetic maneuvering: an emerging strategy for mycobacterial intracellular survival. *Trends Microbiol* 2025. [PMID 39613689](https://pubmed.ncbi.nlm.nih.gov/39613689/) · [DOI](https://doi.org/10.1016/j.tim.2024.10.007)
