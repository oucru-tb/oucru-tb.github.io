# HIV and TB

> HIV removes the T cells that hold TB in check; TB is the leading killer of people with HIV.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

People with HIV are far more likely to develop TB, their TB is harder to diagnose, and it kills more of them. In 2025, 137,000 of the 1.13 million TB deaths were among people with HIV ([WHO, 2026](https://cdn.who.int/media/docs/default-source/hq-tuberculosis/global-tb-report-2026_information-sheet.pdf)). Anyone working in TB needs to know how the two infections interact.

## The concept

- **Loss of CD4 T cells** weakens granuloma control. The risk of TB rises within the first year of HIV infection, before CD4 counts fall much, and keeps rising as they fall.
- People with HIV have a much higher risk of progressing from infection to disease than people without HIV; ART lowers but does not remove this excess risk.
- **Presentation changes with CD4 count:**

| CD4 count | Typical picture |
| --- | --- |
| Higher (e.g. above 350 cells/µL) | Like HIV-negative TB: upper-lobe disease, cavities, smear often positive |
| Low (e.g. below 200 cells/µL) | Atypical X-ray (lower lobes, lymph nodes, effusions, even normal), extrapulmonary and disseminated TB, smear often negative |

```media
{"items": [{"kind": "image", "src": "media/granuloma-hiv.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12845183/", "title": "A functional granuloma (left) and a dysfunctional one in HIV co-infection (right)", "note": "When CD4 T cells are lost, macrophages work poorly and the cell layers break down, so the granuloma no longer contains the bacteria. This is a drawing, not a histology image.", "credit": "Gunawan CK et al., Pathogens 2026;15:51, Figure 2. CC BY 4.0.", "w": 711, "h": 485}]}
```

```match
{"prompt": "Match the tool to its role in people with HIV.", "pairs": [["Urine LF-LAM", "Rapid test that performs best in advanced HIV and seriously ill patients"], ["Xpert MTB/RIF Ultra", "First-line molecular test; trace counts as positive"], ["C-reactive protein", "Screening test for TB in people with HIV"], ["TB preventive treatment", "Reduces TB risk in people with HIV on ART"], ["Early ART", "Restores immunity and lowers TB incidence and death"]]}
```

### Asymptomatic TB in people with HIV, and the burden that outlives cure

A 2025 review of HIV-associated TB in adults makes several points that shift the clinical picture.

**Roughly half of bacteriologically confirmed TB in people without HIV is asymptomatic**, and the proportion appears similar or slightly lower in people with HIV. Within that group it depends on immune status: people who maintain their CD4 count have an asymptomatic proportion close to HIV-negative patients, while the symptomatic proportion rises as CD4 counts fall.

A caution about reading those numbers. Reported prevalence depends heavily on the definition used, specifically whether "asymptomatic" means no symptoms at all or only no cough. That distinction matters most in people with HIV, who more often have extrapulmonary disease with or without pulmonary involvement. One cohort of people with HIV found that a diagnosis of asymptomatic rather than symptomatic bacteriologically confirmed TB was associated with **lower mortality**.

**The burden does not end at cure.** Total disability and premature mortality attributed to TB, counting both active disease and the period afterwards, was estimated at **122 million disability-adjusted life years in 2019 (95% uncertainty interval 98 to 151), of which 47% came from post-TB sequelae**. Disability weights were higher for TB-HIV coinfection, and higher still when HIV was untreated.

**Where the global burden sits.** About 70% of HIV-associated TB in 2023, roughly 460,000 cases, occurred in the African region, with Southern and Eastern Africa alone accounting for 54%, about 360,000.

**The prevention tools work.** Effective antiretroviral therapy and TB preventive therapy both prevent HIV-associated TB and deaths from it, and AlereLAM and Xpert both reduce mortality. Against the UNAIDS 95-95-95 target, in 2023 86% of people with HIV knew their status, 77% were receiving antiretroviral therapy and 72% were virally suppressed.

*Source: Sossen B et al. Tuberculosis and HIV coinfection: progress and challenges towards reducing incidence and mortality. Int J Infect Dis 2025. [PMID 40064284](https://pubmed.ncbi.nlm.nih.gov/40064284/)*

### Numbers to carry from the NEJM review

A current review sets out the figures a clinician needs at the bedside ([Meintjes 2024](https://doi.org/10.1056/NEJMra2308181)).

**Risk rises exponentially as CD4 falls.** At a CD4 count below 200 per µL the relative risk of TB is more than 25 times that at a count of 1,000 per µL.

**Urine LAM works best exactly where it is needed most.** Its sensitivity tracks the CD4 count in the opposite direction to everything else:

| CD4 count (per µL) | Urine LAM sensitivity | Prevalence of positive TB culture |
| --- | --- | --- |
| > 200 | 16% | 13% |
| 101–199 | 24% | 20% |
| ≤ 100 | 54% | 46% |

**Paradoxical IRIS is common and mostly survivable.** In a meta-analysis it occurred in 18% of people with HIV-associated TB starting antiretroviral therapy (another found 15.7%; see lesson 03-11), typically one to two weeks after starting or restarting it. 25% were hospitalised and 2% died of it. Central nervous system involvement is the most life-threatening form. Prednisone shortens hospital stay and reduces the need for therapeutic procedures.

**The timing trade-off is explicit.** Starting antiretroviral therapy at about two weeks rather than eight weeks after TB treatment doubles the risk of IRIS, but mortality favours the earlier start in people with low CD4 counts. Other risk factors for IRIS are a low CD4 count, high viral load and extrapulmonary TB.

**Drug interactions.** Every currently preferred antiretroviral regimen contains at least one drug with a clinically significant interaction with rifampicin and rifapentine. Dolutegravir can be given at 50 mg twice daily to overcome rifampicin induction. Rifabutin avoids the problem but is hard to obtain in high-burden countries. Efavirenz has no significant interaction but is no longer preferred, because of toxicity and a low genetic barrier to resistance.

### Severe illness in hospital inpatients

People with HIV admitted with TB often have systemic disease, not only lung disease ([Meintjes 2024](https://doi.org/10.1056/nejmra2308181)).

- **Mycobacteraemia.** In high-burden countries almost half of inpatients with HIV-associated TB have *M. tuberculosis* in the blood. In a Ugandan study, 24% of people with HIV admitted with severe sepsis grew it from blood culture.
- **Normal chest radiograph** in 8 to 29% of those with a positive sputum culture.
- **Missed diagnosis.** In autopsy studies TB was undiagnosed at death in almost 50%.
- **Combining tests.** Sputum Xpert plus urine LAM found 71% of cases in unselected inpatients. Urine LAM alone had a sensitivity of 52% in inpatients and 29% in outpatients.

**Treating everyone with a low CD4 count empirically does not reduce deaths.** Trials of this approach showed no benefit. Decisions should rest on clinical assessment and tests in the individual patient. When illness is severe and suspicion high, however, do not wait for culture.

**Early antiretroviral therapy helps most when CD4 is very low.** Starting at about week two cut mortality by 29% in people with CD4 below 50 cells/µL. In one South African study TB incidence was still about 4 times that of the community even with CD4 above 700 cells/µL, although ascertainment bias may have contributed.

### Drug-resistant TB in people with HIV

Short all-oral regimens work similarly with and without HIV in the trials that enrolled enough people with HIV ([Abadie 2026](https://doi.org/10.1097/coh.0000000000001003)).

| Trial | Share with HIV | Comment |
| --- | --- | --- |
| BEAT-TB, South Africa | 51% | 6-month regimen non-inferior to standard care; outcomes did not differ by HIV |
| endTB | 14% | Three 9-month regimens non-inferior to standard care |
| endTB-Q | Only 4 people | No conclusion possible for people with HIV |

Three problems to watch:

- **Bedaquiline resistance.** In a retrospective study of 82 patients with bedaquiline-resistant TB in South Africa, median time to sustained culture conversion was 175 days, against 32 days in controls.
- **Dolutegravir resistance** forces a switch to ritonavir-boosted protease inhibitors. Lopinavir with ritonavir can raise bedaquiline exposure up to 2-fold. If they must be combined, check the ECG and transaminases monthly.
- **Linezolid toxicity** adds to an existing tendency to marrow suppression and peripheral neuropathy in people with HIV.

## See it in practice

- Every person with TB should be offered an HIV test, and every person with HIV should be screened for TB at each visit.
- ART is started within 2 weeks of starting TB treatment in most people with HIV, but delayed in **TB meningitis** because early ART increased harm in trials (03-11, 13-12).
- **Rifampicin** lowers levels of many antiretrovirals (for example dolutegravir needs a higher dose, and some protease inhibitors cannot be used). Drug interactions are covered in 13-11.
- **IRIS** (immune reconstitution inflammatory syndrome) can worsen TB symptoms after ART starts (03-11).

## Take it away

- HIV raises TB risk greatly; TB is the leading cause of death in people with HIV.
- Low CD4 counts give atypical, extrapulmonary and smear-negative TB.
- Use LF-LAM and Xpert, and treat trace as positive.
- Test every TB patient for HIV; screen every HIV patient for TB; give TPT and ART.
- In inpatients with HIV, combine sputum Xpert with urine LAM; a normal chest radiograph does not rule out TB.

## Check yourself

```reveal
[
 {"q": "Why might a chest X-ray be normal in a person with HIV and TB?", "a": "With very low CD4 counts, granulomas and cavities form poorly, so disease may be disseminated or extrapulmonary without classic lung lesions."},
 {"q": "Why is ART not started immediately in TB meningitis?", "a": "Trials showed early ART increased severe adverse events, probably from inflammation (IRIS) in the closed space of the brain."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| LF-LAM | A general TB test | Urine test for a mycobacterial cell-wall glycolipid, most useful in advanced HIV |
| IRIS | Treatment failure | Inflammatory worsening as the immune system recovers on ART |
| CD4 count | Viral load | Number of CD4 T cells per µL of blood, a measure of immune status |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 6: tuberculosis and comorbidities (HIV). Latest edition. [WHO](https://www.who.int/publications/b/63875)
- Bruchfeld J, Correia-Neves M, Källenius G. Tuberculosis and HIV coinfection. *Cold Spring Harb Perspect Med* 2015. [PMID 25722472](https://pubmed.ncbi.nlm.nih.gov/25722472/) · [DOI](https://doi.org/10.1101/cshperspect.a017871)
- Meintjes G, Maartens G. HIV-Associated Tuberculosis. *N Engl J Med* 2024. [PMID 39047241](https://pubmed.ncbi.nlm.nih.gov/39047241/) · [DOI](https://doi.org/10.1056/NEJMra2308181)
- Abadie M et al. HIV-associated drug-resistant TB: expanded treatment options and emerging threats. *Curr Opin HIV AIDS* 2026. [PMID 41461035](https://pubmed.ncbi.nlm.nih.gov/41461035/) · [DOI](https://doi.org/10.1097/coh.0000000000001003)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Sossen B et al. Tuberculosis and HIV coinfection: Progress and challenges towards reducing incidence and mortality. *Int J Infect Dis* 2025. [PMID 40064284](https://pubmed.ncbi.nlm.nih.gov/40064284/) · [DOI](https://doi.org/10.1016/j.ijid.2025.107876)
- Kumar M et al. Immunopathogenesis of TB-HIV Co-Infection: Mechanisms of Dual Immune Suppression and Viral-Bacterial Synergy. *Virology* 2026. [PMID 42679600](https://pubmed.ncbi.nlm.nih.gov/42679600/) · [DOI](https://doi.org/10.1016/j.virol.2026.111054)
