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

## See it in practice

- In 2025 WHO estimated about 370,000 people developed RR-TB and about 140,000 died; only 42% started treatment ([WHO, 2026](https://cdn.who.int/media/docs/default-source/hq-tuberculosis/global-tb-report-2026_information-sheet.pdf)).
- Treatment has changed fast: from 18 to 24 months with injectables to all-oral 6-month regimens such as **BPaLM** and **BDLLfxC** (Phase 11).
- After an RR result, labs test fluoroquinolone resistance quickly (Xpert MTB/XDR, LPA or tNGS) and send culture for DST of bedaquiline and linezolid.

## Take it away

- RR-TB is managed as MDR-TB; fluoroquinolone resistance adds "pre-XDR".
- Resistance comes from chromosomal mutations selected by inadequate treatment, then spreads by transmission.
- Most people with RR-TB still never start treatment.
- Short all-oral regimens are now standard for MDR/RR-TB.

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

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Yapa HM et al. Drug-resistant tuberculosis: a priority pathogen for enhanced public health research and practice. *Clin Microbiol Rev* 2025. [PMID 41186421](https://pubmed.ncbi.nlm.nih.gov/41186421/) · [DOI](https://doi.org/10.1128/cmr.00064-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12697195/)
- Farhat M et al. Drug-resistant tuberculosis: a persistent global health concern. *Nat Rev Microbiol* 2024. [PMID 38519618](https://pubmed.ncbi.nlm.nih.gov/38519618/) · [DOI](https://doi.org/10.1038/s41579-024-01025-1)
