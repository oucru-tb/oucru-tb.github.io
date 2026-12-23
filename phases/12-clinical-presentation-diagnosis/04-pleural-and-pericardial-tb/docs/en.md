# Pleural and pericardial TB

> The disease is in the membrane, not in the fluid. Sample accordingly.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A young adult has a unilateral pleural effusion, fever and weight loss. In a high-incidence setting this is TB until proven otherwise, and yet the pleural fluid is culture-negative in most cases and Xpert on fluid alone misses the majority. People are treated on clinical grounds, and some of them have lymphoma or empyema instead.

Pericardial TB has the same problem with a sharper edge: the fluid is just as unrewarding, and the patient can die from tamponade or be disabled by constriction.

## The concept

### Why the fluid is so often negative

Pleural and pericardial TB are mostly **immune-mediated** rather than bacillary. A small number of organisms reaching the serosal space triggers a delayed-type hypersensitivity response, and the effusion that follows contains lymphocytes and very few bacilli. The disease is in the membrane, not in the fluid.

That single fact explains everything that follows: **sample the membrane, not just the fluid.**

### Pleural TB

| Test | Yield |
| --- | --- |
| Pleural fluid smear | Very low |
| Pleural fluid culture | Low |
| Pleural fluid Xpert Ultra | Low; a negative result is uninformative |
| Pleural **biopsy** histology plus culture | Much higher; granulomas with or without AFB |
| Adenosine deaminase (ADA) in fluid | A useful rule-in/rule-out aid in lymphocyte-predominant exudates in high-prevalence settings |
| Sputum (even without cough) | Worth sending; a proportion are positive |

Typical fluid: a **lymphocyte-predominant exudate**, with protein high, glucose variable, and ADA raised. ADA has been studied in many meta-analyses, with good sensitivity and specificity in populations where TB is the dominant cause of a lymphocytic exudate; its performance falls where empyema, rheumatoid disease or lymphoma are common, since these also raise ADA.

A practical sequence: fluid for cell count, protein, ADA, Xpert and culture; **pleural biopsy in the same session** where it is available; sputum sent even if the patient has no cough.

```media
{"items": [{"kind": "image", "src": "media/pleural-ultrasound-septations.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13000056/", "title": "Ultrasound of tuberculous pleural effusion: thin fibrin strands (a) and thick septa (b)", "note": "Black areas are fluid. In a, strands are thin and mobile. In b, thick septa divide the space into compartments, so drainage is hard to complete. Ultrasound helps choose where to aspirate and biopsy.", "credit": "Inchingolo R et al., J Ultrasound 2026;29:1-11, Figure 2. CC BY 4.0.", "w": 708, "h": 273}]}
```

### Pericardial TB

The presentation is a spectrum from an incidental effusion to tamponade to constriction. The same principles apply, with three additions:

1. **Echocardiography** is the first-line imaging test; look for effusion, fibrin strands and signs of tamponade or constriction.
2. **Pericardiocentesis** is both diagnostic and therapeutic in tamponade. Send fluid for the same panel; pericardial biopsy where available.
3. **Corticosteroids**: the IMPI trial randomised patients with tuberculous pericarditis to prednisolone and to *Mycobacterium indicus pranii*. Neither reduced the primary composite outcome, though prednisolone reduced constrictive pericarditis and hospitalisation. Guidance therefore varies and the HIV-positive subgroup is an area of concern.

```media
{"items": [{"kind": "image", "src": "media/pericardial-effusion-ct.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11449295/", "title": "TB pericarditis with pleurisy in one patient", "note": "A: an enlarged, water-bottle heart shadow. B: grey fluid surrounds the heart. C and D: a thickened, enhancing pericardium (white arrowheads) with pleural fluid and thickening (small arrows). The disease sits in the membrane, which is where to sample.", "credit": "Pattamapaspong N et al., BJR Open 2024;6:tzae031, Figure 11. CC BY 4.0.", "w": 755, "h": 752}]}
```

### The clinical decision

In both syndromes, the decision to treat is usually made on a combination of a compatible picture, a lymphocytic exudate, raised ADA and the exclusion of alternatives, rather than on bacteriological confirmation. Document the reasoning in the notes: the next clinician must know whether the diagnosis was confirmed or clinical.

## See it in practice

```order
{"prompt": "Put the work-up of a suspected tuberculous pleural effusion in a sensible order.", "items": ["Confirm the effusion and assess its size", "Aspirate fluid: cell count, protein, ADA, Xpert, culture", "Take a pleural biopsy in the same session if available", "Send sputum even if there is no cough", "Decide on treatment using the whole picture, and record whether the diagnosis is confirmed or clinical"], "explain": "The biopsy step is the one most often omitted and the one that most often makes the diagnosis."}
```

```case
{"title": "A lymphocytic effusion", "start": "s1", "steps": {
 "s1": {"text": "A 26-year-old has a unilateral effusion, fever and weight loss. Fluid: exudate, 90% lymphocytes, ADA raised. Xpert on fluid: MTB not detected. What now?", "choices": [
  {"label": "Treat for TB, having considered and addressed the alternatives", "next": "s2"},
  {"label": "Exclude TB because Xpert is negative", "feedback": "Pleural fluid is paucibacillary. A negative Xpert on fluid carries very little weight against a compatible picture.", "correct": false}]},
 "s2": {"text": "The team asks whether anything else should be done before starting. What is the strongest addition?", "choices": [
  {"label": "Pleural biopsy for histology and culture", "next": "s3"},
  {"label": "Repeat the fluid Xpert on a second aspirate", "feedback": "Repeating a test with low yield on the same compartment adds little. The membrane is where the disease is.", "correct": false}]},
 "s3": {"text": "Biopsy shows granulomatous pleuritis; culture later grows M. tuberculosis, fully susceptible.", "end": "The biopsy converted a clinical diagnosis into a confirmed one, with a susceptibility result attached."}}}
```

## Take it away

- Pleural and pericardial TB are immune-mediated, so the fluid holds very few bacilli.
- Sample the membrane: pleural or pericardial biopsy raises the yield far above fluid alone.
- A lymphocyte-predominant exudate with raised ADA supports TB where TB is common, but ADA rises in empyema, rheumatoid disease and lymphoma too.
- Send sputum even without cough.
- In the IMPI trial, neither prednisolone nor *M. indicus pranii* reduced the primary outcome in tuberculous pericarditis, although prednisolone reduced constriction and hospitalisation.

## Check yourself

```reveal
[
 {"q": "Why is pleural fluid so often negative in pleural TB?", "a": "Because the disease is a hypersensitivity response in the pleura rather than a high-burden infection in the fluid. The organisms are in the membrane."},
 {"q": "When is ADA least reliable?", "a": "Where other causes of a lymphocytic exudate that raise ADA are common, such as empyema, rheumatoid pleuritis and lymphoma, and where TB prevalence is low."},
 {"q": "What did the IMPI trial find about corticosteroids in tuberculous pericarditis?", "a": "Prednisolone did not reduce the primary composite outcome, but it did reduce constrictive pericarditis and hospitalisation. This is why guidance differs between settings."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Paucibacillary | Mild disease | Few organisms present, so tests that detect organisms perform poorly |
| ADA | A TB-specific test | An enzyme raised in lymphocyte-rich effusions of several causes |
| Exudate | Any effusion | Fluid meeting defined protein or LDH criteria, implying local disease |
| Constrictive pericarditis | An acute emergency | A late fibrotic complication that disables after the infection is treated |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Palma RM et al. Diagnostic accuracy of pleural fluid adenosine deaminase for diagnosing tuberculosis: meta-analysis of Spanish studies. *Arch Bronconeumol* 2019. [PMID 30612601](https://pubmed.ncbi.nlm.nih.gov/30612601/) · [DOI](https://doi.org/10.1016/j.arbres.2018.05.007)
- Mayosi BM et al. Prednisolone and Mycobacterium indicus pranii in tuberculous pericarditis. *N Engl J Med* 2014. [PMID 25178809](https://pubmed.ncbi.nlm.nih.gov/25178809/) · [DOI](https://doi.org/10.1056/NEJMoa1407380)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Chan KKP et al. State of the art: practical evaluation and management of tuberculous pleural effusion. *Curr Opin Pulm Med* 2027. [PMID 42750391](https://pubmed.ncbi.nlm.nih.gov/42750391/) · [DOI](https://doi.org/10.1097/MCP.0000000000001317)
- Kamal YA, Elkhayat H. Pleural Tuberculosis. *Thorac Surg Clin* 2026. [PMID 42336509](https://pubmed.ncbi.nlm.nih.gov/42336509/) · [DOI](https://doi.org/10.1016/j.thorsurg.2026.02.008)
- Sang J et al. The Use of Corticosteroids in Patients With Pleural and Pericardial Tuberculosis. *J Community Hosp Intern Med Perspect* 2025. [PMID 40309295](https://pubmed.ncbi.nlm.nih.gov/40309295/) · [DOI](https://doi.org/10.55729/2000-9666.1453) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12039331/)
