# The spectrum from infection to disease

> TB is not a switch with two positions. It is a dial that can turn both ways.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A clinician sees a positive IGRA in a healthy-looking 30-year-old and wonders: is this person "latent", "about to get sick", or already sick but not coughing? A researcher looks at blood transcriptomic data and finds that some "latent" people look like patients. The old two-box model of latent versus active TB cannot explain either case.

## The concept

Researchers now describe TB as a **spectrum** of states. A person can move along it in either direction ([Barry 2009](https://doi.org/10.1038/nrmicro2236); [Drain 2018](https://doi.org/10.1128/CMR.00021-18)).

| State | Bacteria | Immune test (TST/IGRA) | Symptoms | Culture / Xpert | Infectious? |
| --- | --- | --- | --- | --- | --- |
| Cleared infection | Eliminated | May stay positive | None | Negative | No |
| TB infection (controlled) | Few, contained | Positive | None | Negative | No |
| Incipient TB | Growing, causing early inflammation | Positive | None | Negative | No |
| Subclinical TB | Enough to detect | Positive | None or not noticed | Can be positive; X-ray may be abnormal | Sometimes |
| Active (clinical) TB | Many | Usually positive | Present | Positive | Often |

Key ideas:

- **Immune tests show memory, not live bacteria.** A positive IGRA can persist after the bacteria are gone, so many people labelled "latent" may have cleared the infection.
- **Most progression happens early.** Most disease appears within about two years of infection, and long incubation is uncommon ([Behr 2018](https://doi.org/10.1136/bmj.k2738)). This is why recent contacts are a priority.
- **One person, many lesions.** In macaques, individual granulomas in the same animal follow different paths. Some sterilize while others grow, even in animals with active disease ([Lin 2014](https://doi.org/10.1038/nm.3412)).
- **About a quarter of the world** has immune evidence of infection, but only a small fraction will ever develop disease ([Houben & Dodd 2016](https://doi.org/10.1371/journal.pmed.1002152)).

```order
{"prompt": "Put these states in order from least to most bacterial activity.", "items": ["Cleared infection", "TB infection (controlled)", "Incipient TB", "Subclinical TB", "Active clinical TB"], "explain": "The spectrum runs from eliminated bacteria to clinically apparent disease. People can move in both directions."}
```

### Resisters: the end of the spectrum we understand least

The spectrum in this lesson has one more group at its far end. **Resisters** are people who are heavily and repeatedly exposed to *M. tuberculosis* and yet never convert on a tuberculin skin test or an interferon-gamma release assay. They are not simply unexposed, and they are not latently infected.

This matters because every current attempt to define a correlate of protection has one hard problem: the people who control infection best may be the ones who never register on our tests at all.

A 2026 review gathers what is known. Resisters show a distinct monocyte metabolic transcriptional programme that separates them from people with latent infection, marked by free fatty acid transcriptional programmes and by genetic variation in AMPK, a central regulator of metabolism. A genome-wide association study comparing resisters with infected people has also been performed. The hypothesis under test is that innate mechanisms clear the bacterium before an adaptive response is ever primed, which would explain the negative test.

The same review makes a second point that belongs in this lesson: outcome is shaped by the diversity of the bacterium as well as the host. Where a person lands on the spectrum is a property of the pair, not of the person alone.

*Source: Saraiva M et al. The host immune response to Mycobacterium tuberculosis determining protection or disease progression. 2026. [PMID 42151479](https://pubmed.ncbi.nlm.nih.gov/42151479/)*

### How large the asymptomatic part of the spectrum actually is

A scoping review puts numbers on the part of the spectrum that symptom screening cannot see ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)).

- **Up to 30% to 50% of bacteriologically confirmed TB cases are asymptomatic at diagnosis** in prevalence surveys. Most of these people are not found by symptom-based screening, which is the basis of most national case-finding.
- **A substantial fraction are smear positive**, so clinical silence does not mean the person is not infectious. This is the point that changes how the spectrum should be read: asymptomatic does not mean early, mild or harmless.
- **The lung is not quiet.** Radiographic and molecular studies show ongoing lung pathology and immune activation in these people, and **20% to 30% progress to symptomatic disease within two years.**
- **Why they are hard to diagnose.** Bacillary burden is low, and many cannot produce sputum. Three approaches are advancing detection: computer-aided reading of chest radiographs, sputum pooling, and host transcriptomic biomarkers.

The conclusion the authors draw is a programmatic one. As long as asymptomatic TB sits outside the control framework, burden estimates are wrong, treatment is late, and a share of transmission is invisible. This is the practical reason the spectrum model matters, and not only a conceptual refinement.

### What "without symptoms" means

The share of asymptomatic TB varies between studies because definitions vary. An individual participant data meta-analysis of prevalence surveys makes this plain ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)):

| Criterion, in people with bacteriologically confirmed TB | Share |
| --- | --- |
| No cough lasting 2 weeks or more | 82.8% |
| No cough at all | 62.5% |
| None of the four WHO symptoms (cough, fever, night sweats, weight loss) | 27.7% |

Among those without cough, 23.1% were still smear-positive. When you read a figure for asymptomatic TB, ask which of the three criteria the study used.

**Terms.** In 2025 WHO formally adopted "asymptomatic TB" for people with bacteriological confirmation and none of the WHO-defined symptoms. "Subclinical TB" remains common in research and may include people with mild symptoms. A 2024 international consensus left out "incipient TB" because its definition could not be agreed ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)).

**Transmission.** The evidence is indirect. Live bacteria are found in aerosols during speech and quiet breathing. Models estimate that more than a third of transmission events may come from people before symptoms begin. No study has directly demonstrated transmission from this group ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)).

**Course.** Some 20% to 30% of people with asymptomatic TB may regress spontaneously. A similar share progress to symptomatic disease within 1 to 2 years. The rest stay stable or move between states ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)).

**Detection.** The authors propose two steps for high-burden settings: chest X-ray with computer-aided reading, then a molecular test for people with an abnormal film. Pooling sputum saves money where prevalence is low to moderate, but helps less where it is high because many pools need retesting ([Duarte 2026](https://doi.org/10.1093/cid/ciag150)).

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/tb-spectrum.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9441758/", "title": "From uninfected to TB disease, and what each test shows", "note": "Five states across the top. Under each, what the clinical, radiographic, microbiological and immunological tests say. Note that IGRA and TST turn positive early and then stay positive: they cannot tell these states apart.", "credit": "Alebouyeh S et al., Front Med 2022;9:965359, Figure 2 (cropped). CC BY 4.0.", "w": 900, "h": 354}]}
```

- **Screening.** Prevalence surveys in Asia and Africa find many people with bacteriologically confirmed TB who report no symptoms. These people are on the subclinical part of the spectrum and are missed by symptom screening alone.
- **Prevention.** Preventive treatment targets people at highest risk of moving right on the spectrum: recent contacts, children under 5, people with HIV.
- **Biomarkers.** Blood RNA signatures (Phase 09) aim to detect incipient TB months before symptoms.

```case
{"title": "A contact with a positive IGRA", "start": "s1", "steps": {
 "s1": {"text": "A 24-year-old shares a bedroom with her brother, who was diagnosed with pulmonary TB last month. She feels well. IGRA is positive.", "choices": [{"label": "Tell her she has latent TB and nothing else is needed", "feedback": "Contacts can already have subclinical disease. You must first rule out active TB."}, {"label": "Check for symptoms and do a chest X-ray first", "next": "s2"}]},
 "s2": {"text": "Chest X-ray shows a small infiltrate in the right upper lobe. She still has no cough.", "choices": [{"label": "Start preventive treatment", "feedback": "Preventive treatment for someone who may have disease risks under-treatment and resistance. Test sputum first."}, {"label": "Collect sputum for Xpert MTB/RIF Ultra and culture", "next": "s3"}]},
 "s3": {"text": "Xpert Ultra: MTB detected, rifampicin resistance not detected.", "end": "She has subclinical TB: confirmed disease without symptoms. She needs a full treatment course, not preventive treatment. The two-box model would have missed this."}
}}
```

## Take it away

- TB is a spectrum: cleared, controlled, incipient, subclinical, clinical.
- People can move in both directions.
- A positive TST or IGRA shows immune memory, not that bacteria are alive.
- Disease usually develops within two years of infection.
- Always rule out disease before giving preventive treatment.
- The share of asymptomatic TB depends on the definition: 82.8% have no prolonged cough, but only 27.7% have none of the WHO symptoms.

## Check yourself

```reveal
[
 {"q": "Why can a positive IGRA not tell you that a person still carries live bacteria?", "a": "IGRA measures T-cell memory. Memory can last after the bacteria have been cleared."},
 {"q": "What separates subclinical TB from TB infection?", "a": "In subclinical TB the bacteria can be detected (culture, molecular test or X-ray changes) even though the person has no or unnoticed symptoms."},
 {"q": "Why do contact programmes focus on the first two years after exposure?", "a": "Most people who will develop disease do so within about two years of infection."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Latent TB | Sleeping bacteria in everyone with a positive test | An umbrella for immune evidence of infection without disease; some have cleared the bacteria |
| Incipient TB | Early TB | Growing bacteria and inflammation that will likely progress, before tests turn positive |
| Subclinical TB | Silent carrier | Detectable disease without recognised symptoms |

## Further reading

- Barry CE 3rd et al. The spectrum of latent tuberculosis: rethinking the biology and intervention strategies. *Nat Rev Microbiol* 2009. [PMID 19855401](https://pubmed.ncbi.nlm.nih.gov/19855401/) · [DOI](https://doi.org/10.1038/nrmicro2236)
- Drain PK et al. Incipient and subclinical tuberculosis: a clinical review of early stages and progression of infection. *Clin Microbiol Rev* 2018. [PMID 30021818](https://pubmed.ncbi.nlm.nih.gov/30021818/) · [DOI](https://doi.org/10.1128/CMR.00021-18)
- Behr MA, Edelstein PH, Ramakrishnan L. Revisiting the timetable of tuberculosis. *BMJ* 2018. [PMID 30139910](https://pubmed.ncbi.nlm.nih.gov/30139910/) · [DOI](https://doi.org/10.1136/bmj.k2738)
- Lin PL et al. Sterilization of granulomas is common in active and latent tuberculosis despite within-host variability in bacterial killing. *Nat Med* 2014. [PMID 24336248](https://pubmed.ncbi.nlm.nih.gov/24336248/) · [DOI](https://doi.org/10.1038/nm.3412)
- Houben RMGJ, Dodd PJ. The global burden of latent tuberculosis infection: a re-estimation using mathematical modelling. *PLoS Med* 2016. [PMID 27780211](https://pubmed.ncbi.nlm.nih.gov/27780211/) · [DOI](https://doi.org/10.1371/journal.pmed.1002152)
- Duarte BB et al. Asymptomatic Tuberculosis Across the Disease Spectrum: A Scoping Review of Epidemiology, Diagnosis, and Public Health Implications. *Clin Infect Dis* 2026. [PMID 41974031](https://pubmed.ncbi.nlm.nih.gov/41974031/) · [DOI](https://doi.org/10.1093/cid/ciag150) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075819/)
- Araújo-Pereira M et al. From Exposure to Disease: Predicting Tuberculosis Progression. *Clin Infect Dis* 2026. [PMID 41974032](https://pubmed.ncbi.nlm.nih.gov/41974032/) · [DOI](https://doi.org/10.1093/cid/ciag125) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075818/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Saraiva M et al. The host immune response to Mycobacterium tuberculosis determining protection or disease progression. *Nat Immunol* 2026. [PMID 42151479](https://pubmed.ncbi.nlm.nih.gov/42151479/) · [DOI](https://doi.org/10.1038/s41590-026-02529-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7619501/)
