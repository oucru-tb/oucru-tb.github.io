# Reading WHO TB data

> Which figures are counts, which are model outputs, and how comparisons break.

**Phase:** 14 Public health and research
**Type:** Learn
**Prerequisites:** 14-01
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The WHO Global Tuberculosis Report is where almost every tuberculosis number in a talk, a grant application or a news article comes from.

Most of those numbers are **estimates**, not counts, and the two are used interchangeably by people who should know better. This lesson is about telling them apart.

## The concept

### Counts and estimates

| Figure | What it is |
| --- | --- |
| **Notifications** | A count: diagnosed cases reported to the national programme. 8.3 million in 2024 ([Zenner 2026](https://doi.org/10.1016/j.lanmic.2026.101433)) |
| **Estimated incidence** | A model output: how many people the model thinks fell ill. 10.7 million in 2024 |
| **Treatment coverage** | Notifications divided by estimated incidence: about 78% in 2024 |
| **Estimated mortality** | A model output, usually from vital registration where available and modelled elsewhere. 1.23 million in 2024 |
| **Prevalence** | Measured directly only where a prevalence survey was done |

The uncertainty intervals published alongside the estimates are part of the figure. A country whose estimate rests on a 15-year-old prevalence survey has a wide interval, and quoting the point estimate alone throws away that information.

### Why definitions decide what the numbers mean

Interpreting tuberculosis epidemiology correctly requires consistent use of the **conceptual and operational definitions** for infection and disease states, for burden, and for programmatic indicators, and **these have changed over the years** ([Zenner 2026](https://doi.org/10.1016/j.lanmic.2026.101433)).

Concretely, a comparison across years or countries can be broken by:

- a change in what counts as a case, such as bacteriologically confirmed versus clinically diagnosed;
- a change in the treatment outcome definitions, since "treatment success" includes "completed" without bacteriological proof (lesson 00-04);
- a change in how infection states are named, since "latent tuberculosis infection" became "tuberculosis infection" and subclinical disease was carved out (lesson 01-04);
- a change in the diagnostic in use, since a programme that adopts a molecular test will notify more cases without any change in the epidemic.

The last point is the one that most often produces a false trend.

### Reading a country profile

A workable order:

1. **Notifications**, and how they changed. A count.
2. **Estimated incidence with its uncertainty interval.** A model output.
3. **Treatment coverage**, the ratio of the two, which says how much of the epidemic the programme is reaching.
4. **The source of the estimate.** A recent prevalence survey, a notification-based model, or expert opinion.
5. **Drug resistance**, and what it rests on. A routine surveillance system, or a periodic survey.
6. **Outcomes**, and the denominator they use.
7. **Funding and catastrophic costs**, which say what the programme is working with (lessons 14-01 and 14-12).

### Example: when a survey changes the estimate

National prevalence surveys usually come in above the earlier estimate ([Faust 2023](https://doi.org/10.1016/S1473-3099%2823%2900375-4)):

| Country | Estimate in the 2015 WHO report, per 100,000 | National survey result, per 100,000 |
| --- | --- | --- |
| India | 195 (131 to 271) | 312 (286 to 337), 2019 to 2021 survey |
| South Africa | 696 (390 to 1,088) | 737 (580 to 890), 2018 survey |

In India the two ranges do not overlap. In South Africa the survey result falls inside the old range. You only see this difference when you read the ranges. India's higher figure does not mean the epidemic grew; it reflects a better measurement.

WHO and the Global Burden of Disease study use different methods, so their figures can differ. Both show deaths from TB falling more slowly than the targets require ([Zenner 2026](https://doi.org/10.1016/j.lanmic.2026.101433)). In a report, use one source throughout and state the year of the data.

### Subnational numbers, and the honest case for them

Programmes plan at district level, and that is where the data are weakest. **Reliable subnational estimates are hard to obtain, especially at district, community or ward level**, and establishing their accuracy and getting them used in planning remains a challenge, which raises reasonable questions about their usefulness ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)).

The authors, modellers and technical advisers to programmes in high-burden countries, answer with George Box's aphorism that essentially **all models are wrong, but some are useful**: models cannot capture the complexity of reality but can still be useful **if users take their limitations into account** ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)).

Their argument is that despite accuracy concerns, subnational models help with two things ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)):

- **Spatial targeting**: pinpointing areas that deserve more programmatic attention.
- **Programmatic learning**: understanding how effective interventions are.

And that greater use improves both accuracy and usefulness over time, **if estimates are systematically compared against programmatic data and models are improved to capture reality on the ground**. On that basis subnational models are described as an essential evidence-based learning tool for finding the missing people with tuberculosis ([Alba 2024](https://doi.org/10.1186/s44263-024-00110-0)).

The standard being proposed is not accuracy but usefulness under stated limitations, and it comes with an obligation: compare the estimate with what the programme finds, and fix the model when they disagree.

```media
{"items": [{"kind": "image", "src": "media/pakistan-district-detection.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11419375/", "title": "Estimated case detection by district in Pakistan", "note": "Pink districts detect less than 25% of estimated cases. Black districts exceed 100%, meaning more cases notified than estimated. That cannot happen if the estimate is right and patients are reported only where they live, so both assumptions need checking.", "credit": "Schwalb A et al., PLOS Glob Public Health 2024;4:e0003653, Figure 3. CC BY 4.0.", "w": 1400, "h": 1283}]}
```

### Common mistakes

- **Treating notifications as incidence.** They differ by whatever the health system misses.
- **Comparing years across a definition change.**
- **Quoting a point estimate without its interval.**
- **Reading a notification rise as an epidemic rise**, when it may be better detection (lesson 14-01).
- **Comparing treatment success rates between programmes** without the cascade behind them (lesson 14-02).
- **Treating a subnational estimate as a measurement.** It is a model output, useful for targeting, not a count.

## See it in practice

A district's estimated incidence is higher than its notifications, and the programme concludes the estimate is wrong.

It may be. But the gap between estimated incidence and notifications is the definition of the missing people with tuberculosis, so a gap is expected rather than an error. The productive response is the one the subnational modelling argument asks for: compare the estimate with what active case finding actually yields in that district, and use the disagreement to improve the model and to target the search.

## Take it away

- Notifications are a count, incidence and mortality are model outputs, and treatment coverage is the ratio of the first to the second.
- Uncertainty intervals are part of the figure; a point estimate alone hides how weak the underlying data may be.
- Definitions of infection states, case definitions and outcome definitions have changed over the years, which breaks naive comparisons across time and place.
- A change of diagnostic raises notifications without any change in the epidemic, which is the commonest false trend.
- Subnational estimates are wrong but useful for spatial targeting and programmatic learning, provided they are systematically compared against programmatic data.

## Check yourself

```quiz
[
 {"q": "Which of these is a count rather than a model output?", "options": ["Estimated incidence", "Notifications", "Estimated mortality", "Treatment coverage"], "answer": 1, "explain": "Treatment coverage is a ratio of a count to an estimate, so it inherits the estimate's uncertainty."},
 {"q": "What is the commonest cause of a false trend in notification data?", "options": ["Population growth between two reports", "A change in the diagnostic test", "Seasonal variation within the year", "Errors made in the laboratory"], "answer": 1, "explain": "A programme adopting a molecular test will notify more cases from the same epidemic. Notifications then rise without any change in the epidemic."},
 {"q": "What obligation comes with using subnational model estimates?", "options": ["None, as they are already published figures", "Checking them against programme data", "Publishing them in the annual national report", "Replacing them with surveys in each province"], "answer": 1, "explain": "The standard proposed is usefulness under stated limitations, not accuracy. The model must be improved when the two disagree."},
 {"q": "Why is a gap between estimated incidence and notifications expected?", "options": ["Because estimates are always set too high", "Because it represents the people missed", "Because notifications always lag by a year", "Because incidence also counts infection"], "answer": 1, "explain": "Treatment coverage of 78% means 22% of estimated cases were not notified."}
]
```

## Key terms

```flashcards
[
 {"front": "Notification", "back": "A count of diagnosed cases reported to the national programme: 8.3 million in 2024. Not the same as incidence."},
 {"front": "Estimated incidence", "back": "A model output for how many people fell ill: 10.7 million in 2024. Always quoted with an uncertainty interval."},
 {"front": "Treatment coverage", "back": "Notifications divided by estimated incidence, about 78% in 2024. It says how much of the epidemic the programme reaches."},
 {"front": "Definition changes", "back": "Case, outcome and infection-state definitions have changed over the years, which breaks comparisons across time and place unless they are used consistently."},
 {"front": "Wrong but useful", "back": "Subnational models cannot capture reality but help with spatial targeting and programmatic learning, if their limitations are taken into account and estimates are checked against programmatic data."}
]
```

## Further reading

- Zenner D et al. State of the global tuberculosis epidemic: burden, progress towards WHO End TB Strategy targets and systemic challenges. *Lancet Microbe* 2026. [PMID 42526488](https://pubmed.ncbi.nlm.nih.gov/42526488/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101433)
- Alba S et al. Subnational burden estimates to find missing people with tuberculosis: wrong but useful? *BMC Glob Public Health* 2024. [PMID 39681955](https://pubmed.ncbi.nlm.nih.gov/39681955/) · [DOI](https://doi.org/10.1186/s44263-024-00110-0)
