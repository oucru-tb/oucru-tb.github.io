# Drug-resistant TB at a glance

> Most drug-resistant TB today is caught, not created: it spreads from person to person.

**Phase:** 01 TB in one week
**Type:** Learn
**Prerequisites:** 01-01
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

"Rifampicin resistance detected" on an Xpert report changes the regimen, the tests ordered next, contact management and the patient's life for months. Everyone on the team needs the same vocabulary and the same mental model.

## The concept

| Category | Definition (WHO, 2021) |
| --- | --- |
| RR-TB | Resistant to rifampicin |
| MDR-TB | Resistant to at least isoniazid and rifampicin |
| Hr-TB | Isoniazid-resistant, rifampicin-susceptible |
| Pre-XDR-TB | MDR/RR-TB plus resistance to any fluoroquinolone |
| XDR-TB | Pre-XDR-TB plus resistance to bedaquiline or linezolid (or both) |

```match
{"prompt": "Classify each resistance pattern.", "pairs": [["Rifampicin and isoniazid resistant, fluoroquinolone susceptible", "MDR-TB"], ["Isoniazid resistant only", "Hr-TB"], ["MDR plus levofloxacin resistant", "Pre-XDR-TB"], ["MDR plus moxifloxacin and bedaquiline resistant", "XDR-TB"], ["Rifampicin resistant, isoniazid not tested", "RR-TB"]]}
```

**How resistance arises.** *M. tuberculosis* does not swap resistance genes between cells. Resistance comes from chromosomal mutations that arise by chance. In a large population (a cavity can hold 10⁸ to 10⁹ bacilli), mutants resistant to any one drug already exist. Effective combinations kill them; inadequate treatment selects them. This is **acquired** resistance. When a person with resistant TB infects others, it is **transmitted** (primary) resistance, now the main source of MDR-TB worldwide.

### The numbers behind "most drug-resistant TB is transmitted"

A 2025 review in Clinical Microbiology Reviews gives the figures and one trend that is easy to misread.

**Scale in 2023.** An estimated **400,000 incident cases of multidrug-resistant or rifampicin-resistant TB** (95% uncertainty interval 360,000 to 440,000), covering both newly diagnosed and previously treated patients. Among them, an estimated **19% had pre-extensively drug-resistant TB** (95% CI 17 to 21%), meaning additional fluoroquinolone resistance.

**The proportion is falling slightly, while the absolute number is not.**

| Group | 2015 | 2023 |
| --- | --- | --- |
| New TB cases that are MDR or RR | 4.0% (3.1 to 5.0) | 3.2% (2.5 to 3.8) |
| Previously treated cases that are MDR or RR | 20% (11 to 30) | 16% (9 to 24) |

This has to be read carefully. Total global TB incidence returned to pre-COVID levels in 2023, so a falling *percentage* does not mean fewer patients. The authors attribute the decline in proportion to **better treatment coverage and completion**, which reduces acquired resistance among people treated before. That is consistent with the lesson's main point: as acquired resistance falls, the share of resistance that is transmitted rises.

**Geography.** The highest proportion of rifampicin-resistant TB among both new and previously treated patients was in the European region, which includes the former Soviet republics.

**Resistance does not end at cure.** The review highlights substantial post-disease disability after drug-resistant TB, **chronic lung disease in particular**, affecting quality of life long after treatment finishes. Shorter all-oral regimens are both shorter and more effective than the older injectable-containing ones, and rapid drug susceptibility testing for second-line drugs is among the diagnostics now emerging.

*Source: Yapa HM et al. Drug-resistant tuberculosis: a priority pathogen for enhanced public health research and practice. Clin Microbiol Rev 2025. [PMID 41186421](https://pubmed.ncbi.nlm.nih.gov/41186421/)*

### Most resistant TB is caught, not created

It is tempting to read a drug-resistant result as a failure of the patient in front of you. The epidemiology says otherwise ([Farhat 2024](https://doi.org/10.1038/s41579-024-01025-1)).

- **Transmitted resistance dominates.** In high-burden settings, more than 90% of incident multidrug-resistant or rifampicin-resistant TB comes from transmission of an already resistant strain rather than from resistance acquired during treatment. A pooled estimate across 20 countries attributed at least 46% of multidrug-resistant and rifampicin-resistant TB to transmission, with wide variation between countries.
- **Resistant strains transmit about as well as susceptible ones.** Household contact studies that used genotyping to confirm recent transmission found similar transmission rates for drug-resistant and drug-susceptible TB.
- **Delay makes it worse.** Diagnosis and treatment initiation take longer for multidrug-resistant and rifampicin-resistant TB than for drug-susceptible TB, so these patients stay infectious longer. This is one reason rapid molecular testing at first presentation matters as a public-health measure, not only a clinical one.
- **Acquired resistance is a health-system marker.** Acquiring resistance within two to five years of a first treatment course is far more common in lower-resource systems and is rare in well-resourced ones.
- **Directly observed therapy did less than hoped.** It became standard in the early 1990s to prevent acquired resistance, but it has been shown to have limited or no effect on resistance acquisition or treatment outcome. Between-patient variation in drug pharmacokinetics appears to matter more.

The practical reading: when a patient presents with resistant disease, ask where it came from, and check the people around them.

```media
{"items": [{"kind": "image", "src": "media/acquired-vs-transmitted.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9538507/", "title": "Two routes to drug-resistant TB: acquired during treatment (left) and transmitted (right)", "note": "On the left, a person is infected with a susceptible strain that becomes resistant during treatment. On the right, the infecting strain is already resistant, so a standard regimen fails even with good adherence.", "credit": "Liebenberg D et al., Front Cell Infect Microbiol 2022;12:943545, Figure 2. CC BY 4.0.", "w": 1272, "h": 1500}]}
```

### Treatment outcomes differ by resistance pattern, and by nutritional status

Saying that drug-resistant tuberculosis is harder to treat is true but too coarse to be useful. A systematic review and meta-analysis of 35 studies covering 7,556 patients with drug-resistant tuberculosis separated outcomes by resistance pattern and by each study's mean body mass index ([Ghafari et al 2026](https://doi.org/10.1016/j.nmni.2026.101890)).

Studies with a mean body mass index of 18.5 kg/m² or above reported higher pooled treatment success, 75.7 percent against 66.7 percent, and lower mortality, 6.3 percent against 14.5 percent. Among studies with a mean index of 18.5 or above, success ranged from 75.0 percent in rifampicin-resistant or multidrug-resistant disease to 78.0 percent in populations that also included pre-extensively and extensively drug-resistant disease. Meta-regression identified mean body mass index as the only study-level variable significantly associated with treatment success.

The authors state the most important limitation themselves: these figures rest on study-level means rather than individual patient data, so they must not be extrapolated to an individual. This is the familiar error of drawing conclusions about individuals from group-level data, and individual-level studies are needed.

The direction is still worth noting in practice: the nutritional status of a patient population may explain part of the difference between programmes, alongside the resistance pattern and the regimen used.

## See it in practice

- In 2025 WHO estimated about 370,000 people developed RR-TB and about 140,000 died; only 42% started treatment ([WHO, 2026](https://cdn.who.int/media/docs/default-source/hq-tuberculosis/global-tb-report-2026_information-sheet.pdf)).
- Treatment has changed fast: from 18 to 24 months with injectables to all-oral 6-month regimens such as **BPaLM** and **BDLLfxC** (Phase 11).
- After an RR result, labs test fluoroquinolone resistance quickly (Xpert MTB/XDR, LPA or tNGS) and send culture for DST of bedaquiline and linezolid.

## Take it away

- RR-TB is managed as MDR-TB; fluoroquinolone resistance adds "pre-XDR".
- Resistance comes from chromosomal mutations selected by inadequate treatment, then spreads by transmission.
- Most people with RR-TB still never start treatment.
- Short all-oral regimens are now standard for MDR/RR-TB.
- Outcomes in drug-resistant tuberculosis differ by resistance pattern and by a population's nutritional status, but study-level data do not apply to an individual patient.

## Check yourself

```reveal
[
 {"q": "Why can't TB 'catch' resistance genes from other bacteria like E. coli does?", "a": "M. tuberculosis has no plasmids and almost no horizontal gene transfer. Resistance comes from mutations in its own chromosome."},
 {"q": "A patient never treated for TB has MDR-TB. How did they get it?", "a": "Most likely transmitted resistance: they were infected with an already resistant strain."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Acquired resistance | Caused by the patient not taking drugs | Resistance selected during treatment, often from system failures such as wrong regimens or stock-outs |
| Transmitted resistance | Rare | Infection with an already resistant strain; the main route today |
| XDR-TB | Resistant to everything | Pre-XDR plus bedaquiline or linezolid resistance (2021 definition) |

## Further reading

- WHO. Meeting report on the definition of extensively drug-resistant TB. 2021. [WHO](https://www.who.int/publications/i/item/9789240018662)
- Kendall EA et al. Burden of transmitted MDR-TB. *Lancet Respir Med* 2015. [PMID 26597127](https://pubmed.ncbi.nlm.nih.gov/26597127/) · [DOI](https://doi.org/10.1016/S2213-2600(15)00458-0)
- Ghafari N et al. Treatment outcomes in drug-resistant tuberculosis with different resistance patterns: a systematic review and meta-analysis. *New Microbes New Infect* 2026. [PMID 43143925](https://pubmed.ncbi.nlm.nih.gov/43143925/) · [DOI](https://doi.org/10.1016/j.nmni.2026.101890) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13839341/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Yapa HM et al. Drug-resistant tuberculosis: a priority pathogen for enhanced public health research and practice. *Clin Microbiol Rev* 2025. [PMID 41186421](https://pubmed.ncbi.nlm.nih.gov/41186421/) · [DOI](https://doi.org/10.1128/cmr.00064-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12697195/)
- Farhat M et al. Drug-resistant tuberculosis: a persistent global health concern. *Nat Rev Microbiol* 2024. [PMID 38519618](https://pubmed.ncbi.nlm.nih.gov/38519618/) · [DOI](https://doi.org/10.1038/s41579-024-01025-1)
