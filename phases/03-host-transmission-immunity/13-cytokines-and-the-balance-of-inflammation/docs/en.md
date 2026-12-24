# Cytokines and the balance of inflammation

> In TB, the immune system can lose by doing too little or by doing too much.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A patient with rheumatoid arthritis starts an anti-TNF drug and develops disseminated TB within months. Another patient with TB meningitis dies despite effective drugs, from brain inflammation. Both stories are about cytokines, but they point in opposite directions.

## The concept

**TNF: necessary, but harmful in excess.** TNF helps macrophages kill and holds granulomas together. Blocking it with infliximab led to many reports of TB, often extrapulmonary or disseminated, usually soon after starting treatment ([Keane 2001](https://doi.org/10.1056/NEJMoa011110)). In zebrafish, both too little and too much TNF made infection worse. The same study found that a human *LTA4H* gene variant, which shifts this inflammatory balance, was linked to survival in TB meningitis and to who benefited from dexamethasone ([Tobin 2012](https://doi.org/10.1016/j.cell.2011.12.023)). A later randomised trial did not support withholding dexamethasone on the basis of this genotype ([Donovan 2026](https://doi.org/10.1038/s41591-025-04138-z)).

**IL-1 versus type I interferon.** IL-1 and the lipid mediator prostaglandin E2 help control infection, while type I interferons oppose them and favour bacterial growth. In mice, boosting the IL-1/PGE2 side reduced disease ([Mayer-Barber 2014](https://doi.org/10.1038/nature13489)).

**Regulation inside human granulomas.** Multiplexed imaging of resected human lung granulomas found myeloid cells rich in the immune-regulatory molecules **PD-L1** and **IDO1**, and relatively few activated T cells near the core ([McCaffrey 2022](https://doi.org/10.1038/s41590-021-01121-x)). Regulation may protect tissue but can also let bacteria persist. Removing it is not simply good: TB has been reported in cancer patients after PD-1 blockade ([Barber 2019](https://doi.org/10.1126/scitranslmed.aat2702)).

| Signal | Mostly helps control | Mostly drives damage or persistence |
| --- | --- | --- |
| TNF | At the right level | Too little (reactivation) or too much (necrosis) |
| IFN-γ | Macrophage activation | Excess can cause tissue damage |
| IL-1β, PGE2 | Yes | — |
| Type I IFN | — | Opposes IL-1, linked to worse outcomes |
| IL-10, PD-L1, IDO1 | Limits tissue damage | Can dampen killing |


```match
{"prompt": "Match each clinical situation to the immune signal involved.", "pairs": [["TB after starting infliximab", "Loss of TNF"], ["Steroids in TB meningitis", "Dampening excess inflammation"], ["TB risk with PD-1 blockade in cancer patients", "Release of T-cell regulation"], ["Worse disease with high interferon signature", "Type I interferon"]]}
```

### Two cytokines that are neither friend nor foe

**Interleukin-17.** Studies of correlates of protection keep identifying interleukin-17 responses as important in natural and vaccine-induced protection. At the same time, interleukin-17 has been proposed as a main driver of the immunopathology behind TB morbidity and mortality. The consequence is that one group of researchers is designing vaccines to promote interleukin-17 responses while another looks for host-directed therapies to block it. A 2026 review concludes that whether interleukin-17 helps or harms is **context-dependent**, which is an honest answer rather than an evasion: the same cytokine at a different site, a different time or a different concentration does different work.

**Type I interferons.** These are usually taught as simply pathological in TB, and they are among the earliest signatures of progressive infection. But evidence also supports a protective role in vaccination and as an adjunct to chemotherapy. A 2026 review proposes an **interferon type switching model** to account for the duality, with crosstalk between type I and type II interferon signalling determining the outcome.

What both reviews share is a lesson about reading immunology papers: a cytokine is not good or bad. The experiment that found harm and the experiment that found benefit may both be correct, and the difference lies in timing, site and dose. Before accepting a claim that a cytokine drives disease, ask at what stage of infection it was measured and in what tissue.

*Sources: Maseeme M et al. Context-specific roles for IL-17 in tuberculosis. 2026. [PMID 42013127](https://pubmed.ncbi.nlm.nih.gov/42013127/) · Munson CW, Kaushal D. Type I interferons in tuberculosis pathogenesis and prevention. 2026. [PMID 41318266](https://pubmed.ncbi.nlm.nih.gov/41318266/)*

```media
{"items": [{"kind": "image", "src": "media/il17-dual-role.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13098958/", "title": "Two sides of interleukin-17: protective early (blue, left), damaging in active disease (red, right)", "note": "Early on, interleukin-17 helps recruit immune cells to the site of infection. In established disease, sustained neutrophil recruitment contributes to matrix-degrading enzymes and tissue damage.", "credit": "Maseeme M et al., PLoS Pathog 2026;22:e1014054, Figure 1. CC BY 4.0.", "w": 1337, "h": 1500}]}
```

### TB as an unconventional interferonopathy

Conventional interferonopathies are autoinflammatory diseases driven by type I interferons. The case for reading TB the same way is now strong enough to be worth stating as a framework ([Vance 2025](https://doi.org/10.1016/j.coi.2024.102508)).

- **The core proposal.** Type I interferons promote bacterial replication by impairing the antibacterial responses that matter, in particular those orchestrated by interleukin-1 and by interferon γ. The damage is done not by the interferon itself but by what it suppresses.
- **What makes TB unconventional.** A conventional interferonopathy is sterile autoinflammation. TB is an infection, so the interferon response is a response to something real. The paradox is that a state of impaired antibacterial immunity coexists with obvious but ineffective inflammation. The patient looks inflamed and is nonetheless failing to control the organism.
- **What remains unclear.** How type I interferons exacerbate TB mechanistically is still poorly understood. The framework is a way of organising the observations, and the author presents it as a hypothesis worth testing rather than a settled account.
- **Why it is worth knowing clinically.** If the harm comes from suppression of interleukin-1 and interferon γ responses, then blocking type I interferon signalling, or restoring those two arms, becomes a candidate host-directed therapy. That is a different target from the TNF-directed interventions used in paradoxical reactions.

### The original evidence on TNF blockers and TB

[Keane 2001](https://doi.org/10.1056/nejmoa011110) analysed 70 cases of TB after infliximab reported to the US drug regulator.

| Feature | Result |
| --- | --- |
| Time from first dose to TB | Median 12 weeks (range 1 to 52) |
| TB after three or fewer infusions | 48 people |
| Extrapulmonary TB | 40 cases, more than half; 17 of them disseminated |
| Also taking another immunosuppressant | 55 people |
| Deaths | 12, at least 4 directly related to TB |

In people without HIV, extrapulmonary TB makes up only about 18% and disseminated TB under 2%. The estimated rate in US patients with rheumatoid arthritis was 24.4 per 100,000 treated with infliximab in a year, against a background of 6.2 per 100,000 per year (95% CI 0.6 to 34.0).

**Read these figures for what they are.** Voluntary reports miss cases and have no comparison group, so the authors called the association strong but not proven. Only 9 TB cases were reported with etanercept over the same period, although similar numbers of people took each drug. The gap may reflect how the drugs bind TNF, or where each was used.

**The clinical consequences** still stand: look for TB infection before starting, do not rely only on the tuberculin test because it can be falsely negative in immunosuppressed people, and think of extrapulmonary TB when a patient has fever or weight loss in the first months.

## See it in practice

- **Before biologics.** Screen for TB infection (IGRA or TST plus symptoms and X-ray) before anti-TNF drugs and other biologics, and offer preventive treatment if positive.
- **Adjunctive steroids.** Corticosteroids are used in TB meningitis and pericarditis to limit damaging inflammation. Follow current WHO and national guidance.
- **Host-directed therapy.** Drugs that rebalance inflammation are being tested as add-ons to antibiotics (lesson 08-10).
- **IRIS.** When HIV treatment restores T cells, inflammation can flare against existing TB (lesson 03-11).

## Take it away

- TNF is essential: anti-TNF drugs reactivate TB.
- Too much inflammation also harms, especially in the brain and pericardium.
- IL-1 and type I interferon pull in opposite directions.
- Human granulomas are full of regulatory signals such as PD-L1 and IDO1.
- Screen for TB infection before immunosuppressive biologics.
- TB after infliximab tends to appear within about 12 weeks, and more than half is extrapulmonary.

## Check yourself

```reveal
[
 {"q": "Why can both too little and too much TNF be harmful?", "a": "Too little impairs killing and granuloma maintenance; too much drives cell death and necrosis that help bacteria spread."},
 {"q": "What should be done before starting an anti-TNF drug?", "a": "Screen for TB infection and disease, and give preventive treatment if infection is found and disease is ruled out."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| TNF | Inflammation cytokine | A cytokine essential for granuloma maintenance and macrophage killing |
| Type I interferon | Antiviral signal | IFN-α/β; in TB it can oppose IL-1 and worsen outcomes |
| Host-directed therapy | Immune booster | Treatment aimed at the host response, given with antibiotics |

## Further reading

- Keane J et al. Tuberculosis associated with infliximab, a tumor necrosis factor alpha-neutralizing agent. *N Engl J Med* 2001. [PMID 11596589](https://pubmed.ncbi.nlm.nih.gov/11596589/) · [DOI](https://doi.org/10.1056/NEJMoa011110)
- Tobin DM et al. Host genotype-specific therapies can optimize the inflammatory response to mycobacterial infections. *Cell* 2012. [PMID 22304914](https://pubmed.ncbi.nlm.nih.gov/22304914/) · [DOI](https://doi.org/10.1016/j.cell.2011.12.023)
- Mayer-Barber KD et al. Host-directed therapy of tuberculosis based on interleukin-1 and type I interferon crosstalk. *Nature* 2014. [PMID 24990750](https://pubmed.ncbi.nlm.nih.gov/24990750/) · [DOI](https://doi.org/10.1038/nature13489)
- McCaffrey EF et al. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022. [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Barber DL et al. Tuberculosis following PD-1 blockade for cancer immunotherapy. *Sci Transl Med* 2019. [PMID 30651320](https://pubmed.ncbi.nlm.nih.gov/30651320/) · [DOI](https://doi.org/10.1126/scitranslmed.aat2702)
- Cadena AM, Fortune SM, Flynn JL. Heterogeneity in tuberculosis. *Nat Rev Immunol* 2017. [PMID 28736436](https://pubmed.ncbi.nlm.nih.gov/28736436/) · [DOI](https://doi.org/10.1038/nri.2017.69)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Munson CW, Kaushal D. Type I interferons in tuberculosis pathogenesis and prevention. *Trends Microbiol* 2026. [PMID 41318266](https://pubmed.ncbi.nlm.nih.gov/41318266/) · [DOI](https://doi.org/10.1016/j.tim.2025.11.003) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13234952/)
- Vance RE. Tuberculosis as an unconventional interferonopathy. *Curr Opin Immunol* 2025. [PMID 39637776](https://pubmed.ncbi.nlm.nih.gov/39637776/) · [DOI](https://doi.org/10.1016/j.coi.2024.102508)
- Maseeme M et al. Context-specific roles for IL-17 in tuberculosis. *PLoS Pathog* 2026. [PMID 42013127](https://pubmed.ncbi.nlm.nih.gov/42013127/) · [DOI](https://doi.org/10.1371/journal.ppat.1014054) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13098958/)
