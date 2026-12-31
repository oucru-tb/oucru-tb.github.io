# Modelling concepts

> What a model output establishes, and what it only assumes.

**Phase:** 14 Public health and research
**Type:** Learn
**Prerequisites:** 14-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

You cannot run a randomised trial on a national tuberculosis strategy. Deciding whether to expand active case finding, change a preventive treatment policy or scale up a diagnostic means predicting what would happen, and that prediction comes from a **model**.

This lesson is not about building models. It is about knowing what a model's output does and does not establish.

## The concept

### Two families of model

| Type | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| **Compartmental** | Divides the population into states (susceptible, infected, diseased, treated) and moves people between them at rates | Transparent, fast, few parameters | Assumes everyone in a compartment is identical and mixes at random |
| **Agent-based** | Simulates individuals and their interactions | Represents heterogeneous mixing, households, and individual behaviour | Stochastic, hard to tune, computationally expensive |

Compartmental models have often been used to guide tuberculosis control, but **they may not fully capture the complexity and heterogeneity of transmission** ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)). Agent-based models simulate individual behaviour and interaction, giving insight into how disease spreads through a population over time ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)).

For tuberculosis the distinction matters more than for most diseases, because transmission is concentrated: households, workplaces, prisons and specific neighbourhoods. A model that mixes the population at random will misestimate the effect of any intervention targeted at those settings.

```media
{"items": [{"kind": "image", "src": "media/simple-compartmental-model.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4590968/", "title": "The simplest compartmental model of TB", "note": "Each label is a compartment and each arrow a rate. From uninfected there are two routes to active TB: rapid progression, or by way of latent infection. The model leaves out reinfection, self-cure and death, which working models usually include.", "credit": "Zwerling A et al., Adv Med 2015;2015:907267, Figure 1. CC BY 3.0.", "w": 419, "h": 834}]}
```

### What a systematic review of agent-based models found

A review of 26 agent-based, individual-based and microsimulation models of transmission found ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)):

| Feature | How many of 26 |
| --- | --- |
| Implemented some form of heterogeneous social mixing | 15 |
| Explicitly incorporated household structure | 8 |
| Used setting-specific contact data | 2 |
| Provided publicly accessible code | 8 |
| Validated tuned parameters against an independent dataset | **1** |

The last row is the one to remember. Calibration techniques were commonly used to estimate free parameters, but **only one of 26 studies reported validating those tuned parameters against an independent dataset** ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)). A model calibrated to data and never tested on other data has been fitted, not validated.

Some models also lacked spatial structure or economic evaluation, and the review recommends **open-source code sharing and standardised reporting** to improve reliability ([Bui 2024](https://doi.org/10.1186/s12879-024-10245-y)). The named challenges of agent-based models are their stochastic nature, parameter tuning and high computational cost.

### Modelling drug resistance

A second review examined mathematical models of drug-resistant mycobacteria and how they handle **bacterial heterogeneity** ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).

Most models considered multiple antibiotic-resistant classes (17), while six included heterogeneity within populations resistant to a single antibiotic, usually represented as **different fitness values for bacteria resistant to the same antibiotic (61%, n = 14)** ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).

Two findings matter for reading any such model:

- **The majority lack bacterial heterogeneity**, which suggests important evolutionary effects may be missed ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).
- **All models included resistance as a small number of discrete compartments, with no near-continuous distributions.** Biologically, resistance exists on a spectrum, with strains having a range of minimum inhibitory concentrations, even though diagnosis and treatment classify them discretely ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)). Modelling resistance at sub-levels would be closer to the biology.

This connects directly to lesson 05-02. The minimum inhibitory concentration distribution is continuous, the critical concentration imposes a binary, and models inherit the binary from the diagnostic rather than from the biology.

The review also notes where heterogeneity changed a conclusion: one model found that a weaker immune response to a drug-resistant infection with high fitness leads to higher drug-resistant prevalence in both HIV-positive and HIV-negative populations, a result only obtainable with bacterial heterogeneity included ([Fuller 2024](https://doi.org/10.1371/journal.ppat.1011574)).

### Subnational estimates

Programmes need district-level numbers, and reliable subnational burden estimates are **hard to obtain, especially at district, community or ward level** ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)). Several modelling approaches exist, but verifying their accuracy and getting them used in planning remains difficult.

The argument made is pragmatic: despite accuracy concerns, subnational models can help with **spatial targeting**, pinpointing areas deserving more programmatic attention, and with **programmatic learning**, understanding intervention effectiveness. Using them more can improve both their accuracy and their usefulness over time, **if estimates are systematically compared against programmatic data** ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)).

That conditional clause is the whole argument. A model used and never checked does not improve.

### Reading a modelling paper

1. Compartmental or agent-based, and does the question depend on heterogeneity?
2. What was calibrated, and was anything validated on independent data?
3. Is household or setting structure represented, and with what contact data?
4. For resistance: discrete compartments or a distribution, and is fitness varied?
5. Is the code available?
6. Which conclusion is driven by data and which by an assumption?

## See it in practice

A model predicts that scaling up a new diagnostic will reduce incidence by 20% over ten years.

The number depends on assumptions about how many people reach testing, how transmission is distributed, and what happens to the people the test still misses. If the model mixes the population at random, the benefit of targeting high-transmission settings will be misestimated. If it was calibrated to the same data it is now being asked to predict, it has not been tested. The useful question is which assumption the 20% is most sensitive to.

## Take it away

- Compartmental models are transparent but assume random mixing; agent-based models represent heterogeneity at the cost of complexity and computing time.
- In a review of 26 agent-based tuberculosis models, 15 had heterogeneous mixing, 8 had household structure, 8 shared code, and only 1 validated tuned parameters on independent data.
- Most drug-resistance models lack bacterial heterogeneity, so evolutionary effects may be missed.
- All such models treat resistance as discrete compartments, inheriting the binary from the diagnostic rather than from the continuous biology.
- Subnational estimates are useful for spatial targeting and programmatic learning, but only improve if systematically compared against programmatic data.

## Check yourself

```quiz
[
 {"q": "Why does the compartmental versus agent-based distinction matter especially for tuberculosis?", "options": ["TB spreads randomly and evenly in a population", "Transmission is concentrated in certain places", "Agent-based models always fail in chronic disease", "Compartmental models cannot include treatment"], "answer": 1, "explain": "The structure of mixing is what determines the effect of a targeted intervention. These are households, workplaces, prisons and specific neighbourhoods; random mixing misestimates targeted interventions."},
 {"q": "What was the most striking gap in the review of 26 agent-based models?", "options": ["None of them used any household structure", "Only one was validated on independent data", "None of them had been published in a journal", "All of them failed to share their source code"], "answer": 1, "explain": "A model calibrated to data and never tested on other data has been fitted, not validated."},
 {"q": "Why is modelling resistance as discrete compartments a simplification?", "options": ["Resistance does not really exist in nature", "Resistance is a continuous spectrum of MICs", "Discrete compartments are more accurate than life", "Resistance is always complete at every level"], "answer": 1, "explain": "Models inherit the binary from the critical concentration of lesson 05-02. The discrete classification comes from diagnosis and treatment, not biology. MIC is the minimum inhibitory concentration."},
 {"q": "Under what condition do subnational models become more accurate over time?", "options": ["Automatically, as computing power improves", "If they are regularly checked against programme data", "If they are used less, and only in large provinces", "Only when there is a national prevalence survey"], "answer": 1, "explain": "A model used and never checked does not improve."}
]
```

## Key terms

```flashcards
[
 {"front": "Compartmental model", "back": "Divides the population into states and moves people between them at rates. Transparent and fast, but assumes everyone in a compartment is identical and mixes at random."},
 {"front": "Agent-based model", "back": "Simulates individuals and their interactions, representing heterogeneous mixing and households. Stochastic, hard to tune, computationally expensive."},
 {"front": "Calibration versus validation", "back": "Calibration fits free parameters to data; validation tests them on independent data. Only 1 of 26 reviewed models reported doing the second."},
 {"front": "Bacterial heterogeneity in models", "back": "Differentiating bacteria at the same resistance level, usually by fitness value. Most drug-resistance models lack it, so evolutionary effects may be missed."},
 {"front": "Spatial targeting", "back": "Using subnational estimates to identify areas needing more programmatic attention. Useful despite accuracy concerns, if estimates are checked against programmatic data."}
]
```

## Further reading

- Bui VL et al. Agent-based modelling of Mycobacterium tuberculosis transmission: a systematic review. *BMC Infect Dis* 2024 (correction: BMC Infect Dis. 2026 Mar 24;26(1):613). [PMID 39643867](https://pubmed.ncbi.nlm.nih.gov/39643867/) · [DOI](https://doi.org/10.1186/s12879-024-10245-y)
- Fuller NM et al. Mathematical models of drug-resistant tuberculosis lack bacterial heterogeneity: A systematic review. *PLoS Pathog* 2024. [PMID 38598556](https://pubmed.ncbi.nlm.nih.gov/38598556/) · [DOI](https://doi.org/10.1371/journal.ppat.1011574)
