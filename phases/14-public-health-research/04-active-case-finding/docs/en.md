# Active case finding

> Screening a community instead of waiting, and why the test decides whether it works.

**Phase:** 14 Public health and research
**Type:** Learn
**Prerequisites:** 14-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Contact investigation (lesson 14-03) finds people linked to a known case. **Active case finding** goes further: it screens a whole community, including people with no known contact and no symptoms.

It is more expensive, and the evidence for it has been argued over for decades. The argument is now largely settled, and the obstacle is implementation.

## The concept

### Why passive case finding is not enough

A programme that waits for people to come to a clinic will miss the people who do not feel ill.

**Prevalence surveys suggest subclinical tuberculosis may account for half of all prevalent cases** ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)). People with subclinical disease do not feel ill and so do not seek care, but they are still infectious. Modelling estimates indicate that a large majority of global transmission could come from people with subclinical disease, who may never develop symptoms and continue to mix in the community while infectious, and it is estimated that **80% of transmission occurs before symptoms become apparent, if they ever do** ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)).

If most transmission happens before symptoms, then a system triggered by symptoms cannot stop transmission. That is the whole case for active case finding.

```media
{"items": [{"kind": "image", "src": "media/asymptomatic-duration-countries.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8579670/", "title": "Time with bacteriologically positive TB before diagnosis, estimated in 11 countries", "note": "Red is the period without symptoms. In Viet Nam it is estimated at about half a year, and the total time before detection at 21 months (95% credible interval 18 to 24). A system that waits for patients to come cannot shorten the red part. These are model results.", "credit": "Ku CC et al., BMC Med 2021;19:298, Figure 2. CC BY 4.0.", "w": 778, "h": 517}]}
```

### Asymptomatic TB: the figure depends on the definition

In 2025 WHO adopted the term **asymptomatic TB** for people with bacteriologically confirmed pulmonary TB and no cough, fever, night sweats or weight loss. Many earlier studies used "subclinical TB" more broadly, including people with mild symptoms ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)).

An individual participant data meta-analysis of prevalence surveys, cited by [Duarte 2026](https://doi.org/10.1093/cid/ciag150), shows how much the definition matters:

| Definition | Share of bacteriologically confirmed cases |
| --- | --- |
| No cough lasting 2 weeks or more | 82.8% |
| No cough at all | 62.5% |
| None of the four WHO symptoms | 27.7% |

Among those without cough, 23.1% were smear-positive.

**Natural course.** Over 1 to 2 years about 20 to 30% progress to symptomatic TB, and a similar share regress spontaneously.

**The role in transmission is still uncertain.** Models give very different shares of transmission from this group, from over one third to a large majority. The authors stress that transmission from people without symptoms **has not been directly demonstrated**. The 80% figure above is a model estimate, not a direct measurement.

**The proposed screening pathway** has two steps: portable chest X-ray with computer-aided detection, then a confirmatory molecular test.

### The Viet Nam trial

A community-wide active case finding intervention run for four years **reduced tuberculosis prevalence by 44% compared with the non-intervention group, with a prevalence ratio of 0.56 (95% confidence interval 0.40 to 0.78, p < 0.001)** ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)).

The study took place in a rural, low-income, high-incidence community in Viet Nam, and demonstrated that population-wide active case finding reduces transmission in the modern era ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)).

The contrast is instructive. An earlier trial, **ZAMSTAR**, used community mobile clinics rather than door-to-door screening, and smear microscopy for diagnosis, and found no difference between intervention and comparison communities ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)). Smear-negative cases were not included, which would have missed the majority of cases.

The two trials differ in two ways that matter: **door-to-door rather than waiting at a clinic**, and **a sensitive test rather than smear microscopy** (lesson 11-02). An active case finding programme is only as good as the test it uses, because the people it is designed to find are exactly those a smear would miss.

### Who should be screened

WHO recommends **community-wide active case finding in high-incidence settings**, on the reasoning that in such settings everyone is at risk regardless of whether they have the usual individual vulnerabilities ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)).

This is a different logic from risk-group screening. It says that in a high-incidence community, membership of the community is the risk factor.

Despite good evidence of effectiveness, **uptake has been lacking in exactly the communities that would benefit most** ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)). The review argues that community-wide active case finding is the best strategy currently available for elimination in high-incidence settings, that no time should be lost, and that research and funding must shift towards supporting **local implementation and operational research** in communities, since high-incidence communities differ in their epidemiology and spatial and social characteristics ([Coleman 2024](https://doi.org/10.3390/tropicalmed9090214)).

### Measuring the benefit of finding disease early

Finding a case earlier than it would otherwise have been found has a value, but quantifying it is not straightforward ([Kendall 2025](https://doi.org/10.1016/S1473-3099%2825%2900214-2)).

A proposed framework estimates the **incremental health impact** of systematic screening, covering morbidity, mortality, sequelae and transmission, and accounting for two things ([Kendall 2025](https://doi.org/10.1016/S1473-3099%2825%2900214-2)):

- **Timing**: when the screening happens relative to when routine diagnosis would have happened, and relative to when the health effects become inevitable. Finding a case a week before it would have been found anyway buys little.
- **Heterogeneous disease duration**: people with longer disease courses are more likely to be caught by a screen, and those longer courses are associated with **lower mortality but more transmission**. A screening programme therefore preferentially finds the people who contribute most to transmission and least to mortality statistics.

The second point is a length-biased sampling effect, and it means that screening's benefit sits more in transmission averted than in deaths averted among those screened.

Applying the framework, population-based chest X-ray screening might avert **2.4 disability-adjusted life years per person found with tuberculosis (95% uncertainty interval 0.8 to 7.4)**, which is **well within cost-effectiveness thresholds for many programmes with published costs** ([Kendall 2025](https://doi.org/10.1016/S1473-3099%2825%2900214-2)).

Note the uncertainty interval: a factor of nine between its bounds. The conclusion is that screening is likely cost-effective, not that its benefit is precisely known.

## See it in practice

A programme proposes symptom-based community screening to save money on chest X-rays.

Symptom screening will miss subclinical disease, which may be half of prevalent cases and the source of most transmission. The programme would be screening the community for the group that passive case finding already reaches. The ZAMSTAR result is the warning: an active case finding design that uses an insensitive approach can show no effect at all.

## Take it away

- Subclinical disease may be half of prevalent cases, and models estimate that up to 80% of transmission occurs before symptoms appear. Direct transmission from this group has not been demonstrated, but a system triggered only by symptoms certainly misses many cases.
- A four-year community-wide intervention in rural Viet Nam reduced prevalence by 44%, prevalence ratio 0.56 (0.40 to 0.78).
- ZAMSTAR, using mobile clinics and smear microscopy, showed no effect; design and test sensitivity decide whether active case finding works.
- WHO recommends community-wide active case finding in high-incidence settings, but uptake is lacking in the communities that would benefit most.
- Chest X-ray screening might avert 2.4 disability-adjusted life years per case found (0.8 to 7.4), within cost-effectiveness thresholds, with benefit mostly from transmission averted.

## Check yourself

```quiz
[
 {"q": "Why can a symptom-triggered health system not stop transmission?", "options": ["TB symptoms are hard for people to describe", "Much transmission occurs before symptoms", "Patients often hide symptoms out of fear", "Symptoms appear before people are infectious"], "answer": 1, "explain": "People with subclinical disease do not feel ill, so they do not seek care, but they are infectious. Models estimate that up to 80% of transmission occurs before symptoms, and subclinical disease may be half of prevalent cases."},
 {"q": "What did the four-year community-wide intervention in rural Viet Nam achieve?", "options": ["No measurable effect after four years", "A 44% fall in the prevalence of TB", "A 10% fall in deaths, same prevalence", "More notifications, same prevalence"], "answer": 1, "explain": "It demonstrated that population-wide active case finding reduces transmission in the modern era. The prevalence ratio was 0.56 (95% confidence interval 0.40 to 0.78)."},
 {"q": "Why did ZAMSTAR show no difference between intervention and comparison communities?", "options": ["The communities were identical from the start", "It relied on smear, which misses most cases", "It ran so long that people stopped taking part", "It screened only children, who rarely transmit"], "answer": 1, "explain": "An active case finding programme is only as good as the test it uses. It also used mobile clinics rather than door-to-door screening."},
 {"q": "Why does screening benefit sit more in transmission averted than in deaths averted?", "options": ["Screening is unable to detect severe disease", "It finds long, less deadly cases that spread", "Deaths are not counted in screening studies", "Transmission is easier to measure than death"], "answer": 1, "explain": "This is a length-biased sampling effect built into any screening programme."}
]
```

## Key terms

```flashcards
[
 {"front": "Active case finding", "back": "Screening a community for tuberculosis rather than waiting for people to present. Needed because most transmission happens before symptoms appear."},
 {"front": "Subclinical tuberculosis", "back": "Disease detectable by bacteriological methods but without obvious symptoms. May be half of prevalent cases, and infectious."},
 {"front": "The Viet Nam trial result", "back": "Four years of community-wide active case finding reduced prevalence by 44%, prevalence ratio 0.56 (95% confidence interval 0.40 to 0.78)."},
 {"front": "Why ZAMSTAR showed no effect", "back": "It used mobile clinics rather than door-to-door screening, and smear microscopy, which misses the majority of cases."},
 {"front": "Length-biased detection", "back": "Screening preferentially finds people with longer disease courses, who have lower mortality but cause more transmission. Benefit sits in transmission averted."}
]
```

## Further reading

- Coleman M et al. Community-Wide Active Case Finding for Tuberculosis: Time to Use the Evidence We Have. *Trop Med Infect Dis* 2024. [PMID 39330903](https://pubmed.ncbi.nlm.nih.gov/39330903/) · [DOI](https://doi.org/10.3390/tropicalmed9090214)
- Kendall EA, Dowdy DW. The health impact of identifying a person with tuberculosis through systematic screening. *Lancet Infect Dis* 2025. [PMID 40409325](https://pubmed.ncbi.nlm.nih.gov/40409325/) · [DOI](https://doi.org/10.1016/S1473-3099%2825%2900214-2)
- Duarte BB et al. Asymptomatic Tuberculosis Across the Disease Spectrum: A Scoping Review of Epidemiology, Diagnosis, and Public Health Implications. *Clin Infect Dis* 2026. [PMID 41974031](https://pubmed.ncbi.nlm.nih.gov/41974031/) · [DOI](https://doi.org/10.1093/cid/ciag150)
