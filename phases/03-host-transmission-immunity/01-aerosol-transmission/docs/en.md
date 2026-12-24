# Aerosol transmission

> TB spreads through shared air, so ventilation and early treatment protect more than masks alone.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 01-05
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A nurse wonders why her colleague caught TB on a ward where everyone wore surgical masks. A family asks whether they must boil the patient's dishes. Clear knowledge of how TB moves between people prevents both real risk and needless stigma.

## The concept

People with pulmonary or laryngeal TB release bacilli when they cough, talk, sing or even breathe. Larger droplets fall quickly; **droplet nuclei** of about 1 to 5 µm stay suspended in air for hours and reach the alveoli when inhaled. As few as a handful of bacilli may establish infection.

Risk of transmission depends on:

| Factor | Higher risk |
| --- | --- |
| Source | Cavities on X-ray, smear-positive sputum, frequent cough, laryngeal TB, not on effective treatment |
| Environment | Small, crowded, poorly ventilated rooms; recirculated air; darkness (UV light kills bacilli) |
| Exposure | Long or repeated contact, sleeping in the same room |
| Contact | Young children, people with HIV or other immune suppression |

TB is **not** spread by sharing dishes, clothes, bedding or by touching surfaces.

```match
{"prompt": "Which measure works mainly by which mechanism?", "pairs": [["Opening windows or mechanical ventilation", "Dilutes and removes droplet nuclei"], ["Starting effective treatment quickly", "Reduces bacilli released by the source"], ["N95 / FFP2 respirator on a health worker", "Filters inhaled particles"], ["Surgical mask on the coughing patient", "Catches droplets at the source"], ["Upper-room germicidal UV light", "Kills airborne bacilli"]]}
```

### Particle size decides where the bacteria land

Why does *M. tuberculosis* need very small particles? A classic rabbit experiment gives a clear answer ([Cambier 2014](https://doi.org/10.1016/j.cell.2014.11.024)).

- Rabbits given large particles holding **10,000 bacteria** had little or no infection, because the particles stuck in the trachea.
- Rabbits given small particles holding only **1 to 3 bacteria** all developed progressive infection, because the particles reached the alveoli.

The upper airway is full of resident bacteria, which constantly draw in strongly microbicidal macrophages. The alveoli have few residents, so *M. tuberculosis* meets fewer such macrophages there. This explanation is a hypothesis built mainly on the zebrafish model.

### How infectious is this patient, and for how long?

A 2025 review gathers the evidence behind isolation decisions, and it splits cleanly into before and after treatment starts.

**Before treatment, bacillary burden predicts transmission.** Sputum smear microscopy, time to positivity in culture and the Xpert MTB/RIF cycle threshold all predict the risk of infecting contacts. Patients with smear-negative disease pose a lower risk than smear-positive patients, and household contacts are more likely to be infected when the index patient has a **lower Xpert cycle threshold**, which means a higher bacterial load. Clinical features help too: cough strength and frequency, and cavitation on chest imaging.

Newer methods may predict better than any of these. **Cough aerosol sampling** and **face mask sampling** detect the bacterium in what the patient actually expels, which is closer to the quantity that matters than what can be scraped onto a slide.

**After treatment starts, smear and culture status are poor predictors of infectiousness.** This is the part that most often surprises. Human-to-guinea-pig transmission studies and clinical studies both suggest that effective treatment produces a **rapid decline in infectiousness regardless of whether the smear or culture has converted**. Early bactericidal activity studies, transcriptomic studies and cough aerosol sampling support the same conclusion.

The practical consequence: a persistently smear-positive result in a patient on an effective regimen is a reason to check adherence and drug susceptibility, but it is weak evidence that the patient is still infecting people. The exact duration of infectiousness after treatment begins is still not settled.

*Source: Assessing Infectiousness and the Impact of Effective Treatment to Guide Isolation Recommendations for People With Pulmonary Tuberculosis. 2025. [PMID 39373221](https://pubmed.ncbi.nlm.nih.gov/39373221/)*

```media
{"items": [{"kind": "image", "src": "media/infectiousness-treatment.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13675926/", "title": "Infectiousness by duration of treatment (A) and risk of transmission by exposure setting (B)", "note": "Chart A: infectiousness falls quickly once effective treatment starts. Chart B: for the same patient, risk is higher with prolonged close contact in poor ventilation. This is an illustrative schematic from a guideline, not a scoring tool for individual patients.", "credit": "Shah M et al., Clin Infect Dis 2024, ciae199, Figure 1. CC BY 4.0.", "w": 1400, "h": 984}]}
```

### Superspreading: most transmission comes from few people

Transmission is not spread evenly across people with TB. A small minority account for most secondary infections ([Brown 2026](https://doi.org/10.1016/S1473-3099%2826%2900168-4)).

- **The distributions are strongly skewed.** In one contact study roughly 75% of infections were attributed to about 10% of source cases. Across several outbreaks analysed with whole-genome sequencing, an estimated 2% to 31% of source cases drove 80% of transmission.
- **What drives it.** Individual infectiousness varies, and so does contact structure, so the two multiply. Someone who produces more viable bacilli *and* spends time in crowded, poorly ventilated settings contributes far more than the sum of either factor alone.
- **Read the evidence with its limits.** Cluster sizes derived from whole-genome sequencing reflect both transmission from the source case and the susceptibility of contacts to progression, so they are not a pure measure of infectiousness. Studies based on the tuberculin skin test or IGRA cannot separate recent from remote infection. Sequencing coverage in high-burden settings is still too thin to generalise confidently.
- **Why it matters for practice.** If most transmission comes from few people, finding those people early has an effect out of proportion to the number of cases involved. That is the argument for active case finding in congregate settings rather than untargeted screening.

### The original evidence for superspreading, and what is still open

Superspreading was first seen in experiments where guinea pigs breathed air from hospital rooms ([Brown 2026](https://doi.org/10.1016/s1473-3099%2826%2900168-4)).

| Study | Result |
| --- | --- |
| Hospital ward, United States, 1960 | 7 patients caused 35 of 48 guinea pig infections (73%) |
| Same series | 53 of 61 patients (87%) caused none; one patient caused 14 |
| A large outbreak sequenced at very high depth | 2 patients were linked to 36 of 48 secondary cases (75%) |

**How infectious a patient is does not equal how many people they infect.** Someone with cavities and a high smear grade may infect few people if they meet few. Someone moderately infectious who meets many susceptible people can cause many cases.

**Household saturation.** Most patients may already have infected the people closest to them, so further exposure at home adds no new infections. The excess comes from contacts outside the home. This hypothesis could explain why, in high-burden countries, most genomically linked cases have no known close contact.

**Cough is not required.** Bacteria can leave with ordinary breathing. The part asymptomatic TB plays in superspreading is not known, and no tool yet predicts accurately who will transmit most.

## See it in practice

- WHO infection prevention and control guidance combines **administrative controls** (triage, fast-tracking coughing patients, rapid diagnosis), **environmental controls** (ventilation, UV) and **respiratory protection** (respirators for staff, masks for patients).
- Infectiousness falls fast once effective treatment begins. The bigger danger is people with undiagnosed TB or with undetected drug resistance on the wrong regimen.
- Studies sampling exhaled air show that even people without much cough can release viable bacilli, which fits the role of subclinical TB.

```media
{"items": [{"kind": "image", "src": "media/clinic-quanta.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11856658/", "title": "Modelled concentration of infectious quanta by area of a South African clinic, morning and afternoon", "note": "The highest estimate is in the waiting room in the morning, not in the TB room. This is a model of one clinic, but it shows why early triage and waiting-room ventilation matter. A quantum is a notional infectious dose.", "credit": "Banholzer N et al., PLoS Comput Biol 2025;21:e1012823, Figure 5. CC BY 4.0.", "w": 1400, "h": 661}]}
```

## Take it away

- TB spreads through airborne droplet nuclei, not through objects.
- Cavitary, smear-positive, untreated disease in crowded, poorly ventilated rooms carries the highest risk.
- Ventilation, rapid diagnosis and effective treatment are the strongest controls.
- Health workers need respirators (N95/FFP2), not just surgical masks, in high-risk settings.
- A few patients cause most transmission; the number of secondary cases depends on both infectiousness and the contact network.

## Check yourself

```reveal
[
 {"q": "Should a family boil a TB patient's dishes?", "a": "No. TB is not transmitted through dishes or surfaces. Ventilation, cough hygiene and treatment matter."},
 {"q": "Why is an undiagnosed patient in a waiting room more dangerous than a known patient on treatment?", "a": "Effective treatment rapidly reduces infectiousness, while the undiagnosed patient is releasing bacilli in a crowded space."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Droplet nuclei | Big drops from coughing | Tiny dried particles, 1 to 5 µm, that stay airborne and reach the alveoli |
| Respirator | Same as a surgical mask | A tight-fitting filter (N95/FFP2) that protects the wearer |
| Administrative controls | Paperwork | Triage, fast diagnosis and separation of coughing patients |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 1: prevention, infection prevention and control. 2022. [WHO](https://www.who.int/publications/i/item/9789240055889)
- Riley RL, Mills CC, Nyka W, et al. Aerial dissemination of pulmonary tuberculosis: a two-year study of contagion in a tuberculosis ward. *Am J Hyg* 1959; reprinted *Am J Epidemiol* 1995. [PMID 7785671](https://pubmed.ncbi.nlm.nih.gov/7785671/) · [DOI](https://doi.org/10.1093/oxfordjournals.aje.a117542)
- Brown TS et al. Understanding and exploiting superspreading to disrupt Mycobacterium tuberculosis transmission. *Lancet Infect Dis* 2026. [PMID 42134384](https://pubmed.ncbi.nlm.nih.gov/42134384/) · [DOI](https://doi.org/10.1016/S1473-3099%2826%2900168-4)
- Cambier CJ et al. Host evasion and exploitation schemes of Mycobacterium tuberculosis. *Cell* 2014. [PMID 25525872](https://pubmed.ncbi.nlm.nih.gov/25525872/) · [DOI](https://doi.org/10.1016/j.cell.2014.11.024)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nathavitharana RR et al. Assessing Infectiousness and the Impact of Effective Treatment to Guide Isolation Recommendations for People With Pulmonary Tuberculosis. *J Infect Dis* 2025. [PMID 39373221](https://pubmed.ncbi.nlm.nih.gov/39373221/) · [DOI](https://doi.org/10.1093/infdis/jiae482) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12054730/)
