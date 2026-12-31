# Designing TB trials

> Can it work, or does it work? The two questions need different trials.

**Phase:** 14 Public health and research
**Type:** Learn
**Prerequisites:** 14-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A trial can answer two different questions. **Can this regimen work under ideal conditions?** And **does it work in routine care?**

The first is an **explanatory** trial, the second a **pragmatic** one. Tuberculosis has plenty of the first and too few of the second, and the gap shows up as weak guideline recommendations and slow uptake.

## The concept

### Why the distinction matters here

Despite regulatory approval of three new tuberculosis drugs in the past 15 years, **weak, meaning conditional, WHO recommendations are a key factor slowing uptake of these innovations in high-burden countries** ([Phillips 2026](https://doi.org/10.1016/S1473-3099%2826%2900359-2)).

Recent phase 3 trials of new regimens have been **more explanatory in design**, which has made it hard for guideline developers to interpret the results for a real-world context, and has produced a disconnect between promising trial results and how national programmes actually implement them ([Phillips 2026](https://doi.org/10.1016/S1473-3099%2826%2900359-2)).

The example given is the **four-month rifapentine and moxifloxacin regimen**, shown to be non-inferior with comparable safety in a large explanatory phase 3 trial ([Phillips 2026](https://doi.org/10.1016/S1473-3099%2826%2900359-2), lesson 13-04). A result obtained under tightly controlled conditions does not automatically tell a programme what will happen in its own clinics.

### PRECIS-2: the dimensions of pragmatism

A trial is not simply pragmatic or explanatory; it is more or less pragmatic along several dimensions. The PRECIS-2 framework covers **eligibility, recruitment, setting, organisation of care, adherence support, outcomes, follow-up, primary analysis, data collection, and monitoring** ([Phillips 2026](https://doi.org/10.1016/S1473-3099%2826%2900359-2)).

| Dimension | Explanatory end | Pragmatic end |
| --- | --- | --- |
| Eligibility | Narrow, excludes comorbidity | Broad, includes who a programme actually treats |
| Setting | Research sites | Routine health facilities |
| Organisation of care | Dedicated trial staff and extra visits | Existing staff and routine schedule |
| Adherence support | Intensive, trial-specific | Whatever the programme normally provides |
| Follow-up | Frequent, protocol-driven | As in routine care |
| Monitoring | Exhaustive | Risk-proportionate |
| Data collection | Extensive case report forms | Streamlined, often routine data |

The proposed principles are that pragmatic trials should maximise generalisability through **broad inclusion criteria, integration within routine health systems, and flexible delivery**, while keeping appropriate standards for **participant safety, laboratory quality and data reliability** ([Phillips 2026](https://doi.org/10.1016/S1473-3099%2826%2900359-2)).

That last clause is the constraint. Pragmatic does not mean careless: a trial whose laboratory results are unreliable answers neither question.

```media
{"items": [{"kind": "image", "src": "media/precis-2-wheel-example.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11974200/", "title": "A scored PRECIS-2 wheel, from a radiotherapy trial", "note": "Each spoke is one domain; 5 at the rim is most pragmatic. This trial is very pragmatic on eligibility and follow-up but scores only about 2 on setting. A trial can be pragmatic on one domain and not on another. This is not a TB trial.", "credit": "Young S et al., BMC Palliat Care 2025;24:96, Figure 2. CC BY 4.0.", "w": 669, "h": 546}]}
```

### Individual or cluster randomisation

The review discusses both individually randomised and cluster-randomised designs ([Phillips 2026](https://doi.org/10.1016/S1473-3099%2826%2900359-2)). The choice follows from what is being tested:

- **Individual randomisation** when the intervention is given to a person, such as a regimen.
- **Cluster randomisation** when the intervention changes how a facility or community works, such as a new screening approach or a delivery model, where contamination between arms would otherwise be unavoidable.

Lesson 14-04's community-wide active case finding trial is a cluster design for exactly this reason.

### Who the trial is in, and the stratification problem

Current treatment relies on **overtreating most patients to ensure high cure rates**, because there is no effective way to stratify them ([Dartois 2025](https://doi.org/10.1038/s41591-025-03742-3)). Shortening treatment without losing efficacy is therefore a priority for the field.

The argument is that new and better drugs are needed, but that **rational treatment strategies** will also be required, and that **patient stratification based on host and pathogen factors is key to giving the right regimen for the right duration** ([Dartois 2025](https://doi.org/10.1038/s41591-025-03742-3)). Understanding bacterial vulnerabilities in easy-to-treat and hard-to-treat patients would reduce diagnostic uncertainty.

For trial design, this has a direct consequence. A trial of a shorter regimen in an unstratified population asks whether the regimen is adequate **for everyone**, which is a harder question than whether it is adequate for the patients who would actually receive it. Stratified designs are how the field expects to make shortening feasible, and they depend on the biomarkers of lesson 07-08.

```media
{"items": [{"kind": "image", "src": "media/pragmatic-tb-trial-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7619440/", "title": "Routine care and trial-only activities in a pragmatic TB trial", "note": "The orange band is routine care, including safety monitoring, dispensing and adherence support. The blue band above is what the trial adds: only a screening visit, follow-up after treatment, and one final visit at month 24.", "credit": "Phillips PPJ et al., Lancet Infect Dis 2026;26:e453-e462, Figure 1. CC BY 4.0.", "w": 1400, "h": 437}]}
```

### What to ask of any tuberculosis trial

1. Explanatory or pragmatic, and on which PRECIS-2 dimensions?
2. Who was excluded, and would those people be treated in a programme?
3. Was the care delivered by trial staff or routine staff?
4. Was adherence support more intensive than routine?
5. Individually or cluster randomised, and was contamination plausible?
6. Is the population stratified, and if so by what?

### Endpoint definitions shape the analysis

Trial design is not only about allocation and participant selection. How the endpoint is defined also changes the conclusion, even with the same data.

An analysis of a cohort of 1,233 smear-positive pulmonary tuberculosis patients in Lima, Peru illustrates this. Instead of lumping every non-cure outcome into one category, the authors separated three mutually exclusive outcomes, loss to follow-up, death, and not evaluated or transferred, and compared each with documented cure. The cohort held 1,016 cures, 127 lost to follow-up, 30 deaths and 60 not evaluated or transferred ([Vera-Ponce et al 2026](https://doi.org/10.3390/idr18050108)).

Disaggregated, the associated factors separate by outcome. Drug use was associated mainly with loss to follow-up (adjusted odds ratio 4.15; 95% CI 2.55 to 6.75), while HIV-positive status showed the strongest association with death, although the estimate is very imprecise with only six deaths among 22 HIV-positive participants. With composite endpoints, the magnitude and interpretation of several associations changed.

The lesson applies to any trial and any programme report: a composite such as "unfavourable treatment outcome" mixes situations with different causes that call for different responses. Disaggregated outcomes should be reported alongside the composite indicator. The authors also note that this is a cohort from 2010 to 2011, so the figures are not current risk estimates for Lima.

## See it in practice

A regimen shown non-inferior in a phase 3 trial performs worse when a national programme adopts it.

The usual explanation is not that the trial was wrong. The trial recruited people meeting narrow criteria, treated them at research sites with trial staff, and supported adherence more intensively than routine care allows. A pragmatic trial would have tested the regimen under the conditions the programme actually has, and would have produced an estimate the programme could use.

## Take it away

- Explanatory trials ask whether a regimen can work; pragmatic trials ask whether it does work in routine care.
- Recent phase 3 tuberculosis trials have been more explanatory, contributing to conditional WHO recommendations and slow uptake in high-burden countries.
- PRECIS-2 treats pragmatism as a set of dimensions: eligibility, recruitment, setting, organisation of care, adherence support, outcomes, follow-up, analysis, data collection and monitoring.
- Pragmatic design must still protect participant safety, laboratory quality and data reliability.
- Treatment currently overtreats most patients because stratification is lacking; stratifying by host and pathogen factors is how the field expects to shorten treatment.
- A composite such as unfavourable treatment outcome mixes different situations; disaggregated outcomes should be reported alongside the composite.

## Check yourself

```quiz
[
 {"q": "Why have conditional WHO recommendations slowed uptake of new regimens?", "options": ["The new regimens do not work in the real world", "Trial results are hard to apply in practice", "WHO does not review new TB drugs each year", "The drugs are unavailable where TB is common"], "answer": 1, "explain": "This produced a disconnect between trial results and programme implementation. Recent phase 3 trials were more explanatory in design."},
 {"q": "What constraint applies to pragmatic trial design?", "options": ["None, as pragmatism removes the requirements", "Standards for safety and data must be kept", "Eligibility must be narrow for uniform data", "Cluster randomisation must always be avoided"], "answer": 1, "explain": "A trial with unreliable laboratory results answers neither question. Laboratory quality must also be maintained."},
 {"q": "When is cluster randomisation the right choice?", "options": ["Always, as it is simpler and needs fewer people", "When it acts on a whole facility or community", "Only when drug regimens are being compared", "When the sample is small and cannot be enlarged"], "answer": 1, "explain": "The community-wide active case finding trial of lesson 14-04 is a cluster design for this reason. Contamination between arms would otherwise be unavoidable."},
 {"q": "Why does current treatment overtreat most patients?", "options": ["Doctors prefer long regimens to be on the safe side", "Without stratification, the hardest cases set the length", "Drugs are cheap, so longer treatment costs little", "Most patients have very severe disease when they present"], "answer": 1, "explain": "Stratification by host and pathogen factors is how the field expects to shorten treatment."}
]
```

## Key terms

```flashcards
[
 {"front": "Explanatory trial", "back": "A trial asking whether an intervention can work under controlled conditions: narrow eligibility, research sites, intensive follow-up."},
 {"front": "Pragmatic trial", "back": "A trial asking whether an intervention works in routine care: broad eligibility, routine facilities and staff, risk-proportionate monitoring."},
 {"front": "PRECIS-2", "back": "A framework treating pragmatism as dimensions: eligibility, recruitment, setting, organisation of care, adherence support, outcomes, follow-up, analysis, data collection, monitoring."},
 {"front": "Cluster randomisation", "back": "Randomising facilities or communities rather than people. Used when the intervention changes how a service works and contamination between arms is unavoidable."},
 {"front": "Patient stratification", "back": "Using host and pathogen factors to give the right regimen for the right duration. Currently absent, so most patients are overtreated to ensure high cure rates."}
]
```

## Further reading

- Phillips PPJ et al. Guiding principles for pragmatic randomised trials of tuberculosis treatments. *Lancet Infect Dis* 2026. [PMID 42600623](https://pubmed.ncbi.nlm.nih.gov/42600623/) · [DOI](https://doi.org/10.1016/S1473-3099%2826%2900359-2)
- Dartois VA et al. Strategies for shortening tuberculosis therapy. *Nat Med* 2025. [PMID 40514466](https://pubmed.ncbi.nlm.nih.gov/40514466/) · [DOI](https://doi.org/10.1038/s41591-025-03742-3)
- Vera-Ponce VJ et al. How Endpoint Definitions Shape Epidemiologic Inference on Tuberculosis Treatment Outcomes. *Infect Dis Rep* 2026. [PMID 42930499](https://pubmed.ncbi.nlm.nih.gov/42930499/) · [DOI](https://doi.org/10.3390/idr18050108) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13704616/)
