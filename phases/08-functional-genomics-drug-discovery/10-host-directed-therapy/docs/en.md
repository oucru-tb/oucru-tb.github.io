# Host-directed therapy

> Treating the host response instead of the bacterium, and why it can backfire.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Learn
**Prerequisites:** 08-07
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every drug in lessons 08-05 to 08-09 attacks the bacterium. **Host-directed therapy** attacks the host response instead, or supports it.

The argument for it is that the host response causes much of the damage, and that a drug acting on the host **cannot select for bacterial drug resistance**, which matters most in drug-resistant disease ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)). Many candidates are repurposed drugs with known safety profiles, low cost and wide availability ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)).

The argument against it is that the evidence is thin, and that it can make things worse.

## The concept

### Two opposite problems

The decision rests on which problem the patient has ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)):

| Problem | What is needed |
| --- | --- |
| Excessive inflammation causing tissue damage | Anti-inflammatory treatment |
| Insufficient immunity, poor mycobacterial clearance | Immune-stimulating treatment |

Giving the wrong one is harmful. **Distinguishing damage caused by immune deficiency from damage caused by the immune response is difficult but is what selects the right therapy** ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)).

### What is actually recommended

For tuberculosis, guideline-recommended host-directed therapy is mainly **adjuvant corticosteroids for tuberculous meningitis and for tuberculosis-associated immune reconstitution inflammatory syndrome in HIV-positive patients**; some guidelines add pericardial tuberculosis ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)). Everything else is investigational.

Even that recommendation is under revision. A recent trial in **520 adults with tuberculous meningitis and HIV in Viet Nam and Indonesia showed no statistically significant benefit of adjuvant corticosteroids**, consistent with a meta-analysis giving a relative risk of **0.90 (95% confidence interval 0.77 to 1.05)** ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)). The European AIDS Clinical Society still recommends starting corticosteroids in this group, while the 2025 clinical practice guideline for tuberculous meningitis leaves the decision to the treating physician ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)).

A Vietnamese finding bears directly on this. In patients with the presumptively low-inflammation **CC and CT LTA4H genotypes, omitting dexamethasone was not beneficial** ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)). The attractive idea of using genotype to decide who needs steroids did not hold up in that trial.

Two other anti-inflammatory drugs have been tested in meningitis ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)):

- **Thalidomide**, thought to act by increasing degradation of TNF messenger RNA, was tested in 47 South African children with severe tuberculous meningitis in a trial **stopped early because of excess deaths**, though at a much higher dose than is now used for paradoxical reactions.
- **Aspirin**: a meta-analysis of smaller studies suggested less stroke, but a recent randomised trial in 369 children showed **no benefit and possible harm** at 20 mg/kg, and in adults one month of standard-dose antiplatelet therapy had no effect on stroke or mortality.

For paradoxical inflammatory reactions in HIV-negative patients, case series support corticosteroids and other anti-inflammatory drugs; in steroid-refractory disease or where steroids should be spared, **TNF antagonists, interleukin-1 receptor antagonists and thalidomide** can be considered ([van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019)).

### Each form of disease needs its own answer

[van Laarhoven 2026](https://doi.org/10.1016/j.cmi.2026.11.019) summarise the evidence on corticosteroids by form of disease.

| Situation | Evidence |
| --- | --- |
| Tuberculous meningitis without HIV | Recommended; dexamethasone 0.3 mg/kg for grade I, 0.4 mg/kg for grades II and III, tapered over 6 to 8 weeks |
| Preventing TB-IRIS when starting antiretrovirals | About 30% fewer cases of IRIS in people with very low CD4 counts |
| Disseminated TB in hospital inpatients with HIV | Prednisone did not improve survival in a trial of 732 patients (so far a conference abstract only) |
| Pericardial tuberculosis | Less constrictive pericarditis (4.4% versus 7.8%; hazard ratio 0.56) but more cancers in people with HIV |
| Pulmonary tuberculosis | No reduction in deaths or gain in microbiological response; not recommended |
| Pleural tuberculosis | Not recommended routinely |

The American Thoracic Society recommends, and WHO suggests, corticosteroids for pericardial tuberculosis. It is a third form with guideline support, besides meningitis and IRIS.

### Biological drugs when corticosteroids are not enough

For paradoxical reactions that do not respond to corticosteroids, evidence on infliximab comes only from small observational studies. In India, 30 patients given infliximab had less disability than 60 propensity-matched controls. In France, 14 of 18 patients (78%) had improved at one year. There is no randomised trial.

Among drugs that boost immunity, aerosolised interferon-gamma was associated with faster smear conversion in cavitary disease; subcutaneous interferon-gamma was not. Rosuvastatin had no microbiological or clinical effect. Atorvastatin appeared to speed culture conversion in a small trial.

### The repurposed candidates

| Candidate | Mechanism | Evidence |
| --- | --- | --- |
| Metformin | AMPK activation, mTORC1 suppression, autophagy induction, modulation of mitochondrial reactive oxygen species, reduced excessive inflammation | First clinical evidence across two cohorts showed it augments treatment; retrospective studies show lower active tuberculosis incidence in type 2 diabetes, dose-dependent; lower relapse in diabetic patients over three years; but a randomised trial gave **mixed results**, with inconsistent effects on sputum culture conversion |
| Statins | Immunomodulatory and anti-inflammatory; simvastatin reduced bacterial burden in human macrophages and mice through autophagy and phagosome maturation; intracellular bacteria depend on host cholesterol metabolism | Mostly preclinical; small trials gave inconsistent results |
| Vitamin D | Cathelicidin induction | Trials did not show significant improvement; benefit may be restricted to severe deficiency or certain vitamin D receptor genotypes |
| Doxycycline | Broad matrix metalloproteinase inhibitor, reduces MMP-1 and MMP-9 in infected lung tissue | Phase 2 trial in South Africa to limit tissue damage |
| NSAIDs | Cyclooxygenase inhibition, less prostaglandin E2; ibuprofen lowered lung bacterial burden in mice | Prostaglandin E2 has dual effects, so timing and dose need careful optimisation |

The metformin pattern is instructive: strong mechanism, supportive observational data, and a randomised trial that did not confirm it.

```media
{"items": [{"kind": "image", "src": "media/hdt-targets.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13791489/", "title": "Where host-directed drugs act", "note": "The upper box shows targets in the macrophage: metformin and rapamycin increase autophagy. The lower row shows targets in the granuloma and in inflammation. These are proposed mechanisms, largely from preclinical work; the diagram does not say whether a drug benefits patients.", "credit": "Uriarte I et al., Front Immunol 2026;17:1923450, Figure 2. CC BY 4.0.", "w": 1400, "h": 969}]}
```

### Why checkpoint blockade is the cautionary case

In cancer, blocking PD-1 and PD-L1 releases exhausted T cells. In tuberculosis the same intervention **can paradoxically trigger reactivation** ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)).

The mechanism has been worked out: PD-1 blockade causes TNF-alpha dysregulation, matrix metalloproteinase activation, **granuloma disintegration** and bacterial dissemination ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)). Other checkpoints behave differently again: CTLA-4 restrains naive T cell priming, TIM-3 interacts with Galectin-9 to build immunosuppressive microenvironments, and LAG-3 is associated with T cell dysfunction in chronic infection.

The conclusion drawn is that checkpoints are **substantially more complex in tuberculosis than in cancer**, and that blanket blockade may do harm rather than help ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)). More immune response is not better; the right response in the right place is.

### The targets the bacterium hands over

The intracellular survival strategies of lesson 09-04 are themselves targets. The bacterium disrupts phagolysosome maturation and autophagy, manipulates host apoptotic pathways, and uses genetic and epigenetic manipulation of macrophages including **silencing of antimicrobial peptides, downregulation of transcriptional regulators and non-coding RNAs** ([Uriarte 2026](https://doi.org/10.3389/fimmu.2026.1923450)). Understanding these interfaces is what generates host-directed therapy targets that could overcome the mechanisms making the bacterium resilient to conventional antibiotics ([Uriarte 2026](https://doi.org/10.3389/fimmu.2026.1923450)).

The autophagy route illustrates the difficulty. mTOR inhibitors such as rapamycin and everolimus induce autophagy and are candidates, but mTOR inhibition also **dampens CD4-positive T cell expansion and interferon-gamma production**, an immunosuppressive trade-off that may cancel out the benefit at conventional doses ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)).

### Undernutrition

**Undernutrition is the largest population-attributable risk factor for tuberculosis worldwide, exceeding HIV and diabetes in absolute terms in most high-burden settings**, and has received far less attention than pharmacological host-directed therapy ([He 2026](https://doi.org/10.3389/fimmu.2026.1859046)). Protein-energy malnutrition reduces CD4-positive T cell numbers and interferon-gamma output and blunts macrophage function.

Nutritional support is a host-directed intervention, and on population grounds the most important one (lesson 12-09).

## See it in practice

A patient with tuberculous meningitis and HIV is admitted. The team asks whether to give dexamethasone.

The guideline-recommended answer has been yes, but the recent trial in Viet Nam and Indonesia found no statistically significant benefit in this group, and the meta-analysis gives a relative risk of 0.90 with a confidence interval crossing 1. The European AIDS Clinical Society still recommends starting it; the 2025 guideline leaves it to the physician. LTA4H genotype does not resolve the question, since omitting dexamethasone in the CC and CT genotypes was not beneficial. This is a decision to make with the current guideline and the individual patient, not one the evidence settles.

## Take it away

- Host-directed therapy treats the host response, cannot select for bacterial resistance, and often uses repurposed drugs with known safety.
- The choice depends on whether the problem is excessive inflammation or insufficient immunity, and telling them apart is difficult.
- Guidelines recommend corticosteroids mainly in tuberculous meningitis and in tuberculosis-associated immune reconstitution syndrome in HIV. In people with both tuberculous meningitis and HIV, a recent trial in Viet Nam and Indonesia found no statistically significant benefit, and LTA4H genotype did not identify who could safely omit them.
- Checkpoint blockade can trigger reactivation through TNF dysregulation, matrix metalloproteinase activation and granuloma disintegration; more immune response is not better.
- Undernutrition is the largest population-attributable risk factor for tuberculosis, exceeding HIV and diabetes in most high-burden settings.

## Check yourself

```quiz
[
 {"q": "What determines whether a patient should receive anti-inflammatory or immune-stimulating host-directed therapy?", "options": ["The drug resistance pattern of the infecting strain", "Whether inflammation is excessive or immunity too weak", "The age and weight of the patient at the start", "How long the patient has already been on TB drugs"], "answer": 1, "explain": "Giving the wrong one is harmful, and distinguishing the two is difficult."},
 {"q": "Why is PD-1 blockade a cautionary case in tuberculosis?", "options": ["It is too expensive for high-burden countries", "It can break up granulomas and reactivate TB", "It has no effect at all on immunity against TB", "It works only in people who also have cancer"], "answer": 1, "explain": "More immune response is not better; the right response in the right place is."},
 {"q": "What did the LTA4H genotype finding show about selecting patients for dexamethasone?", "options": ["Genotype reliably shows who will benefit from the drug", "Omitting dexamethasone in CC and CT brought no benefit", "Patients of every genotype should avoid steroids", "The LTA4H genotype has never been tested in a trial"], "answer": 1, "explain": "The attractive idea of genotype-guided steroid use did not hold up in that trial."},
 {"q": "Which host-directed intervention has the largest population-level importance?", "options": ["Metformin for people with TB", "Addressing undernutrition", "Immune checkpoint blockade", "Vitamin D supplementation"], "answer": 1, "explain": "It has received far less attention than pharmacological host-directed therapy. It is the largest population-attributable risk factor, exceeding HIV and diabetes in most high-burden settings."}
]
```

## Key terms

```flashcards
[
 {"front": "Host-directed therapy", "back": "Treatment acting on the host response rather than the bacterium. It cannot select for bacterial drug resistance, and many candidates are repurposed drugs."},
 {"front": "The two opposite problems", "back": "Excessive inflammation causing tissue damage needs anti-inflammatory treatment; insufficient immunity needs immune stimulation. Telling them apart selects the therapy."},
 {"front": "Guideline-recommended use", "back": "Adjuvant corticosteroids for tuberculous meningitis and for tuberculosis-associated immune reconstitution syndrome in HIV. Everything else is investigational."},
 {"front": "Checkpoint blockade in tuberculosis", "back": "PD-1 blockade can trigger reactivation, through TNF-alpha dysregulation, matrix metalloproteinase activation, granuloma disintegration and dissemination."},
 {"front": "Undernutrition", "back": "The largest population-attributable risk factor for tuberculosis worldwide, exceeding HIV and diabetes in absolute terms in most high-burden settings."}
]
```

## Further reading

- van Laarhoven A et al. Host-directed therapy for mycobacterial disease: a clinical perspective. *Clin Microbiol Infect* 2026. [PMID 43067408](https://pubmed.ncbi.nlm.nih.gov/43067408/) · [DOI](https://doi.org/10.1016/j.cmi.2026.11.019)
- Uriarte I et al. Host-pathogen crosstalk in tuberculosis: intracellular survival strategies, immune evasion, and host directed therapies. *Front Immunol* 2026. [PMID 43075451](https://pubmed.ncbi.nlm.nih.gov/43075451/) · [DOI](https://doi.org/10.3389/fimmu.2026.1923450)
- He Y et al. Immunotherapy for tuberculosis: current landscape, mechanistic insights, and translational perspectives. *Front Immunol* 2026. [PMID 42459678](https://pubmed.ncbi.nlm.nih.gov/42459678/) · [DOI](https://doi.org/10.3389/fimmu.2026.1859046)
