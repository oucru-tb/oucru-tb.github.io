# Contact investigation

> The case-finding activity every programme already does, and whose contacts it misses.

**Phase:** 14 Public health and research
**Type:** Learn
**Prerequisites:** 14-01
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

When someone is diagnosed with tuberculosis, the people around them have been exposed. **Contact investigation** finds those people and checks them for disease and infection.

It is the one case-finding activity every programme already does. The questions are whose contacts get investigated, and what the yield is.

## The concept

### How it is usually done

Contact investigation systematically identifies people exposed to a patient with tuberculosis, called the **index patient**. Close and household contacts have a **pooled prevalence of tuberculosis of 3.6%** ([Madan 2025](https://doi.org/10.5588/pha.24.0052)).

That figure justifies the activity on its own. A screening method finding disease in roughly one in twenty-eight people tested is far more productive than screening the general population.

Investigation typically focuses on contacts of ([Madan 2025](https://doi.org/10.5588/pha.24.0052)):

- adults with bacteriologically confirmed pulmonary tuberculosis,
- people with multidrug-resistant tuberculosis,
- people living with HIV,
- children under five years old.

This allocates resources efficiently, but it **excludes the contacts of many people with tuberculosis**: children, people diagnosed clinically without bacteriological confirmation, and people with extrapulmonary disease ([Madan 2025](https://doi.org/10.5588/pha.24.0052)).

```media
{"items": [{"kind": "image", "src": "media/hcmc-contact-investigation-timing.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7724701/", "title": "When household contacts were investigated and when disease was found, in Ho Chi Minh City", "note": "Pale bars: two thirds of contact investigations were completed within a month of the index patient starting treatment. Dark bars: 35.9% of contacts with TB were found after more than 6 months. One early visit is not enough. Only 78 cases were found.", "credit": "Vo LNQ et al., Infect Dis Poverty 2020;9:166, Figure 5. CC BY 4.0.", "w": 708, "h": 533}]}
```

### What the excluded groups would yield

A targeted review of 13 studies reporting yields from these usually excluded index patients found ([Madan 2025](https://doi.org/10.5588/pha.24.0052)):

| Index patient group | Yield of active disease | Yield of infection |
| --- | --- | --- |
| Paediatric | up to 8.1% | up to 17.9% |
| Clinically diagnosed | up to 3.0% | up to 12.6% |
| Extrapulmonary | up to 2.1% | up to 11.1% |

The paediatric figure is the striking one. A child with tuberculosis was infected by an adult, usually a household adult, so investigating a child's contacts is a way of finding the undiagnosed source case. **Up to 8.1% yield for active disease is higher than the 3.6% pooled prevalence among close and household contacts generally.**

The conclusion drawn is that expanding contact tracing to these index patients can improve case detection, and that programmes should refine protocols and adopt more inclusive strategies ([Madan 2025](https://doi.org/10.5588/pha.24.0052)).

Note the wording: these are "up to" figures across studies, not pooled estimates, so they set an upper bound rather than an expected value.

### Index cases do not all transmit equally

Most people with TB infect nobody or very few others. A minority give rise to most secondary cases ([Brown 2026](https://doi.org/10.1016/s1473-3099%2826%2900168-4)). This is **superspreading**, and it has two consequences for contact investigation:

- **The average hides the variation.** Most investigations will find no cases, while a few find many. One investigation with no yield does not show that the procedure is poor.
- **The data are easily biased.** Large outbreaks are more likely to be noticed and investigated. Missed index cases or transmission links also distort the estimates.

Most of the evidence comes from places with a low TB burden, so apply it to Viet Nam with care. Lesson 06-05 gives the detailed figures.

### Who does the work

In most high-burden settings contact investigation is carried out by **community health workers**, who visit households, list contacts, screen them and refer those who need testing.

A scoping review of nine studies of **mobile health tools** supporting community health worker-led contact investigation found most used hybrid tools for communication, case registration, health records and decision support ([Izhar 2026](https://doi.org/10.1080/16549716.2026.2684132)).

| | What the review found |
| --- | --- |
| Barriers | Related to the community health workers themselves, the digital systems, service implementation, and the people affected by tuberculosis |
| Facilitators | Stakeholder support, training of community health workers, the design of the tool, community engagement, and patient-centred approaches |

The pattern is worth noticing: the facilitators are mostly about people and process, and only one is about the technology. A tool that community health workers were not trained on, or that the community does not accept, does not work regardless of its design.

The review also notes the implementation strategies specified **actors, actions, targets, temporality, dose and justification**, which is the vocabulary of implementation science and a useful checklist when describing any intervention of this kind.

```media
{"items": [{"kind": "image", "src": "media/mhealth-contact-tracing.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13250872/", "title": "Mobile health tools link community health workers (CHWs) to facilities and the programme", "note": "Community health workers sit at the lower centre: they collect data from patients, send it to the server, and receive reminders and decision support in return. Dashed lines are feedback from higher levels.", "credit": "Izhar MD et al., Glob Health Action 2026;19:2684132, Figure 2. CC BY 4.0.", "w": 800, "h": 591}]}
```

### What contact investigation delivers besides case finding

Two outputs follow from finding infected contacts:

- **Preventive treatment** for those with infection and no disease (lesson 13-14), which is why the infection yields in the table matter as much as the disease yields.
- **Transmission information.** Which contacts are infected, and the genomic comparison of lesson 06-03, tell you whether transmission happened in that household at all.

The second point is where the molecular epidemiology of phase 06 meets programme practice. Contact investigation assumes the index patient infected the contacts, and whole genome sequencing can test that assumption.

## See it in practice

A programme investigates the contacts of bacteriologically confirmed adults only, and asks whether to extend investigation to children with tuberculosis.

The yield data support it: up to 8.1% of contacts of paediatric index patients had active disease, higher than the 3.6% pooled prevalence among close contacts in general. The reason is that a child with tuberculosis points back to an undiagnosed adult source. The extension costs more visits per index patient, so the decision depends on the programme's capacity, but the epidemiological case is clear.

## Take it away

- Close and household contacts have a pooled tuberculosis prevalence of 3.6%, which makes contact investigation far more productive than general population screening.
- Investigation usually covers contacts of bacteriologically confirmed adults, drug-resistant cases, people with HIV and children under five, and excludes contacts of paediatric, clinically diagnosed and extrapulmonary index patients.
- Those excluded groups yield up to 8.1%, 3.0% and 2.1% active disease respectively, and up to 17.9%, 12.6% and 11.1% infection.
- Investigating a child's contacts finds the undiagnosed adult source case.
- Mobile health tools help community health workers, but the facilitators found were mostly about training, community engagement and patient-centred design, not the technology.

## Check yourself

```quiz
[
 {"q": "Why is contact investigation more productive than general population screening?", "options": ["It uses better tests than general screening does", "TB is far more common among close contacts", "The cost per person screened is always lower", "No laboratory is needed to confirm the cases"], "answer": 1, "explain": "That is roughly one case for every twenty-eight contacts tested. Pooled prevalence among close and household contacts is 3.6%."},
 {"q": "Why does investigating the contacts of a child with tuberculosis have a high yield?", "options": ["Children transmit more often than adults do", "The source is usually an adult in the home", "Children have more contacts through school", "TB tests work better in young children"], "answer": 1, "explain": "Yield for active disease reaches up to 8.1%, above the 3.6% pooled prevalence among close contacts generally. The investigation therefore finds the undiagnosed source case."},
 {"q": "How should the figures \"up to 8.1%, 3.0% and 2.1%\" be read?", "options": ["As pooled and weighted estimates", "As upper bounds, not expected values", "As the only values that were reported", "As the averages of each country"], "answer": 1, "explain": "The review reported yields across 13 studies without pooling them."},
 {"q": "What did the review of mobile health tools find about facilitators?", "options": ["They were all technological, such as devices", "They were mostly about people and process", "None of the studies found any facilitator", "Only funding decided whether a tool succeeded"], "answer": 1, "explain": "A tool nobody was trained on, or that the community does not accept, does not work. They included stakeholder support, training, community engagement and patient-centred approaches; only tool design was about technology."}
]
```

## Key terms

```flashcards
[
 {"front": "Index patient", "back": "The diagnosed patient whose contacts are investigated. Close and household contacts have a pooled tuberculosis prevalence of 3.6%."},
 {"front": "Usual scope of contact investigation", "back": "Contacts of bacteriologically confirmed pulmonary adults, drug-resistant cases, people with HIV, and children under five. Efficient, but excludes many index patients."},
 {"front": "Paediatric index patient", "back": "A child with tuberculosis points back to an undiagnosed adult source. Contacts yield up to 8.1% active disease and up to 17.9% infection."},
 {"front": "Community health worker", "back": "Who carries out contact investigation in most high-burden settings: visiting households, listing and screening contacts, and referring for testing."},
 {"front": "Implementation strategy description", "back": "Specifying actors, actions, targets, temporality, dose and justification. A useful checklist for describing any programmatic intervention."}
]
```

## Further reading

- Madan A et al. TB yields from expanded contact tracing investigations. *Public Health Action* 2025. [PMID 40028636](https://pubmed.ncbi.nlm.nih.gov/40028636/) · [DOI](https://doi.org/10.5588/pha.24.0052)
- Izhar MD et al. mHealth-supported tuberculosis contact investigation by community health workers in high-burden countries: a scoping review. *Glob Health Action* 2026. [PMID 42261846](https://pubmed.ncbi.nlm.nih.gov/42261846/) · [DOI](https://doi.org/10.1080/16549716.2026.2684132)
- Brown TS et al. Understanding and exploiting superspreading to disrupt Mycobacterium tuberculosis transmission. *Lancet Infect Dis* 2026. [PMID 42134384](https://pubmed.ncbi.nlm.nih.gov/42134384/) · [DOI](https://doi.org/10.1016/s1473-3099%2826%2900168-4)
