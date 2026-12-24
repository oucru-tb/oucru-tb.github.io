# Immune reconstitution and IRIS

> The treatment is working. That is exactly why the patient looks worse.

**Phase:** 03 Host, transmission and immunity
**Type:** Case
**Prerequisites:** 03-08
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A man with HIV and TB starts antiretroviral therapy. His CD4 count rises, his viral load falls, everything is working. Three weeks later his lymph nodes swell, his fever returns and his chest radiograph looks worse. The treatment is not failing. The immune system is.

## The concept

**Immune reconstitution inflammatory syndrome (IRIS)** is a paradoxical worsening of inflammation when a suppressed immune system recovers and finally reacts to antigen that was already there. In TB it comes in two forms, defined by international consensus for use in resource-limited settings:

**Paradoxical TB-IRIS.** The patient is already on TB treatment and improving. Antiretroviral therapy starts. Within days to weeks, symptoms and signs of TB worsen: fever, enlarging lymph nodes, new or worsening infiltrates, effusions, expanding central nervous system lesions. Cultures taken at that point are usually negative or show the original susceptible organism.

**Unmasking TB-IRIS.** The patient was not known to have TB. After antiretroviral therapy begins, TB appears, and it appears with unusually marked inflammation.

**How often.** Two meta-analyses give similar answers.

| Meta-analysis | TB-IRIS on starting antiretroviral therapy | Deaths among TB-IRIS cases |
| --- | --- | --- |
| [Müller 2010](https://doi.org/10.1016/S1473-3099%2810%2970026-8): 54 cohort studies, several opportunistic diseases | 15.7% (95% credibility interval 9.7 to 24.5%) | 3.2% |
| Namale 2015: 40 cohort studies, paradoxical form in TB only, as cited by [Meintjes 2018](https://doi.org/10.1056/nejmoa1800762) and [Meintjes 2024](https://doi.org/10.1056/nejmra2308181) | 18% (range across studies 4 to 54%) | 2% |

The figures 15.7% and 18% do not conflict: 18% lies inside the interval of the first analysis. The gap comes from which studies were included. The rate at any one site depends mainly on CD4 count and on when antiretrovirals start. Central nervous system involvement is the most dangerous form.

```media
{"items": [{"kind": "image", "src": "media/paradoxical-iris-ct.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7393886/", "title": "CT before (a) and after 28 days of antiretroviral therapy (b) in a patient with paradoxical TB-IRIS", "note": "The patient was diagnosed with lymph node TB and HIV at the same time and started antiretroviral therapy after 14 days of TB treatment. The lungs had no obvious abnormality before. After 28 days the nodes were larger and the lungs showed miliary infiltrates.", "credit": "Xue M et al., BMC Infect Dis 2020;20:554, Figure 2. CC BY 4.0.", "w": 787, "h": 394}]}
```

### Who is at risk

- **Low CD4 count** at the time antiretroviral therapy starts, especially below 50 cells/µL.
- **Short interval** between starting TB treatment and starting antiretroviral therapy.
- **High bacterial load** and disseminated disease.

This creates a genuine dilemma, because starting antiretroviral therapy early saves lives overall, even though it increases IRIS. The resolution in current guidance is to start early anyway, with one important exception: in **TB meningitis**, where IRIS inside a closed space can be catastrophic, antiretroviral therapy is deliberately deferred.

```match
{"prompt": "Match each clinical picture to the most likely explanation.", "pairs": [["On TB treatment and improving, then worsens 3 weeks after starting ART", "Paradoxical TB-IRIS"], ["No known TB; florid TB appears 4 weeks after starting ART", "Unmasking TB-IRIS"], ["Worsening with a new rifampicin-resistant culture", "Treatment failure, not IRIS"], ["New cough and fever with a different organism on culture", "A second opportunistic infection"], ["Worsening nodes with negative cultures and a rising CD4 count", "Paradoxical TB-IRIS"]]}
```

### The reasoning that matters most

IRIS is a **diagnosis of exclusion**. Before calling it IRIS, rule out:

1. **TB treatment failure**, including drug resistance. Send a specimen for rapid molecular testing and culture.
2. **Another opportunistic infection** or malignancy.
3. **Drug reactions**, including drug fever and hypersensitivity.
4. **Poor adherence** to either regimen.

Getting this wrong in either direction is harmful: calling failure "IRIS" delays effective treatment; calling IRIS "failure" leads to an unnecessary regimen change, often with a single drug added, which creates resistance.

### Prevention with prednisone: the PredART trial

[Meintjes 2018](https://doi.org/10.1056/nejmoa1800762) randomised 240 people with HIV and a CD4 count of 100 cells/µL or fewer who had been on TB treatment for under 30 days and were starting antiretroviral therapy for the first time. The intervention was prednisone 40 mg a day for 14 days, then 20 mg a day for 14 days.

| Outcome within 12 weeks | Prednisone | Placebo | Relative risk (95% CI) |
| --- | --- | --- | --- |
| IRIS | 32.5% | 46.7% | 0.70 (0.51 to 0.96) |
| Corticosteroids needed to treat IRIS | 13.3% | 28.3% | 0.47 (0.27 to 0.81) |
| Severe infection | 11 people | 18 people | No significant difference |
| Death | 5 people | 4 people | No difference |

Symptoms began a median of 8 to 10 days after starting antiretrovirals. From the absolute reduction of 14.2 percentage points, about 7 people need prophylaxis to prevent one case.

**Where it applies.** The trial enrolled outpatients only and was too small to judge mortality. People with neurological or pericardial TB, rifampicin-resistant TB, Kaposi sarcoma, hepatitis B or uncontrolled diabetes were not enrolled. The result therefore does not apply to TB meningitis, and these conditions should be ruled out before prophylactic prednisone.

### Paradoxical reactions after treatment has finished

Most teaching about paradoxical reactions stops at the end of treatment. A 2024 synthesis of 30 studies, covering **112 confirmed and 42 possible cases**, describes what happens afterwards.

| Finding | Figure |
| --- | --- |
| Incidence in lymph node TB | 3 to 14% |
| Incidence across all TB | 0 to 2% |
| Most common site | Lymph node TB, then central nervous system TB |
| Usual timing | Within the first 6 months after treatment ends |
| Longest reported interval | 10 years |

Three points change management:

- **In lymph node TB, a post-treatment paradoxical reaction is more common than microbiological relapse.** Recurrent swelling after a completed course is therefore more likely to be inflammation than a failure of the regimen.
- **Incidence did not differ by length of treatment.** Extending the regimen is not a way to prevent this.
- **Two risk factors stood out:** younger age at initial diagnosis, and having had a paradoxical reaction during treatment.

The diagnostic pivot is mycobacterial culture: a negative culture supports paradoxical reaction, and management is anti-inflammatory rather than a restart of anti-tuberculosis treatment. Only four reports described pulmonary or pleural post-treatment reactions, so this remains mainly a lymph node and central nervous system problem.

Because this is directly relevant to work on TB meningitis, note that the central nervous system is the second most reported site, where the consequences of treating a paradoxical reaction as relapse, or the reverse, are most serious.

*Source: Hermans SM et al. Post-tuberculosis treatment paradoxical reactions. 2024. [PMID 38955990](https://pubmed.ncbi.nlm.nih.gov/38955990/)*

### Infliximab for paradoxical reactions in central nervous system TB

Tuberculous meningitis is the most lethal form of TB: about one adult in four dies within six months, about one survivor in three is left disabled, and mortality exceeds 50% in people with HIV. Much of that harm is immune-mediated rather than microbial, and TNF-α drives it. Some patients worsen paradoxically despite effective treatment and corticosteroids ([Sasi 2026](https://doi.org/10.1080/14787210.2026.2758349)).

A scoping review mapped 22 studies: two retrospective cohorts, three case series, 13 case reports and four comparator studies. **There is no randomised trial.**

- In the only controlled cohort, infliximab was associated with higher six-month disability-free survival: **63.3% versus 31.7%** (relative risk 2.3, 95% CI 1.28–4.36). Mortality was lower, 6.7% versus 21.7%, but the difference was not statistically significant.
- A low-dose cohort using **5 mg/kg** reported 60% disability-free survival at three months, similar to results reported with 10 mg/kg at lower cost.
- **Response to the first dose predicted the overall outcome.**
- Serious drug-related harm was rare. Few participants were HIV-positive, which limits what can be said about that group.

What the authors conclude, and the limits they put on it: the evidence is observational and of low certainty, but points one way. Infliximab is a reasonable add-on for severe, steroid-refractory paradoxical reactions. It does **not** replace corticosteroids. A 5 mg/kg induction appears adequate. Earlier use, better patient selection and a randomised trial are the next steps.

## See it in practice

- **Do not stop TB treatment.** Paradoxical IRIS is treated by continuing both regimens.
- **Corticosteroids** reduce the severity and the need for hospitalisation in paradoxical TB-IRIS in people without central nervous system disease, and prednisone has also been studied for prevention in high-risk patients.
- **Warn the patient in advance.** A person told that things may get worse before they get better is far less likely to stop their drugs when it happens.
- **Watch the central nervous system.** CNS IRIS can raise intracranial pressure; this is the setting where deferral of antiretroviral therapy and specialist input matter most.

```reveal
[
 {"q": "Why is antiretroviral therapy deferred in TB meningitis despite early start being better elsewhere?", "a": "Because inflammation inside a closed space can raise intracranial pressure and cause irreversible damage. Trials in TB meningitis have not shown a survival benefit for early antiretroviral therapy and have shown more severe adverse events."},
 {"q": "A patient worsens 4 weeks after starting ART and the new culture grows rifampicin-resistant M. tuberculosis. Is this IRIS?", "a": "No. A resistant organism indicates treatment failure. Change the regimen on the basis of the susceptibility result."}
]
```

## Take it away

- IRIS is paradoxical worsening as a suppressed immune system recovers, in paradoxical and unmasking forms.
- About 16 to 18% of people with HIV and TB starting antiretroviral therapy develop TB-IRIS; in the high-risk group of the PredART trial it was 47% without prophylaxis.
- Risk rises with low CD4 count, short interval to antiretroviral therapy and high bacterial load.
- It is a diagnosis of exclusion: rule out failure, resistance, another infection and drug reactions first.
- In people with CD4 of 100 cells/µL or fewer, prednisone for the first 4 weeks lowers the risk of IRIS by about 30%.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Paradoxical IRIS | Treatment failure | Worsening of known TB as immunity recovers, with no new resistant organism |
| Unmasking IRIS | A new infection | TB that was present but unrecognised, revealed by returning inflammation |
| Diagnosis of exclusion | A guess | A diagnosis made only after specified alternatives have been actively ruled out |

## Further reading

- Meintjes G et al. Tuberculosis-associated immune reconstitution inflammatory syndrome: case definitions for use in resource-limited settings. *Lancet Infect Dis* 2008. [PMID 18652998](https://pubmed.ncbi.nlm.nih.gov/18652998/) · [DOI](https://doi.org/10.1016/S1473-3099(08)70184-1)
- Müller M et al. Immune reconstitution inflammatory syndrome in patients starting antiretroviral therapy for HIV infection: a systematic review and meta-analysis. *Lancet Infect Dis* 2010. [PMID 20334848](https://pubmed.ncbi.nlm.nih.gov/20334848/) · [DOI](https://doi.org/10.1016/S1473-3099(10)70026-8)
- Meintjes G et al. Prednisone for the Prevention of Paradoxical Tuberculosis-Associated IRIS. *N Engl J Med* 2018. [PMID 30428290](https://pubmed.ncbi.nlm.nih.gov/30428290/) · [DOI](https://doi.org/10.1056/nejmoa1800762)
- Meintjes G et al. HIV-Associated Tuberculosis. *N Engl J Med* 2024. [PMID 39047241](https://pubmed.ncbi.nlm.nih.gov/39047241/) · [DOI](https://doi.org/10.1056/nejmra2308181)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Mave V et al. Tuberculosis disease among people with HIV: therapeutic advances. *Lancet HIV* 2025. [PMID 40147460](https://pubmed.ncbi.nlm.nih.gov/40147460/) · [DOI](https://doi.org/10.1016/S2352-3018%2825%2900040-2)
- Sasi S et al. Adjunctive infliximab for paradoxical reactions and immune reconstitution inflammatory syndrome in central nervous system tuberculosis: a scoping review. *Expert Rev Anti Infect Ther* 2026. [PMID 42961299](https://pubmed.ncbi.nlm.nih.gov/42961299/) · [DOI](https://doi.org/10.1080/14787210.2026.2758349)
- Hermans SM et al. Post-tuberculosis treatment paradoxical reactions. *Infection* 2024. [PMID 38955990](https://pubmed.ncbi.nlm.nih.gov/38955990/) · [DOI](https://doi.org/10.1007/s15010-024-02310-0) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11499416/)
