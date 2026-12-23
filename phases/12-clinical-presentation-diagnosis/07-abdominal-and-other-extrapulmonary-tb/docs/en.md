# Abdominal and other extrapulmonary tuberculosis

> The great imitator of the abdomen, and the two mistakes it invites.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Abdominal TB is the great imitator of the abdomen. It presents as ascites that looks like malignancy, as ileocaecal disease that looks like Crohn's, as a mass that looks like cancer, and as obstruction that goes to theatre. The two mistakes it invites are opposite and both costly: treating cancer as TB, and treating TB as Crohn's with immunosuppression.

This lesson covers abdominal TB and, briefly, the other extrapulmonary sites that a general clinician meets.

## The concept

### Forms of abdominal TB

| Form | Typical picture |
| --- | --- |
| Peritoneal, "wet" | Ascites, abdominal distension, low-grade fever, weight loss |
| Peritoneal, "dry" or fixed | Adhesions, matted bowel, obstruction, a doughy abdomen |
| Intestinal (gastrointestinal) | Ileocaecal most often: pain, obstruction, a right iliac fossa mass, diarrhoea |
| Lymph nodal | Mesenteric nodes, sometimes with central necrosis on CT |
| Solid organ | Liver, spleen, pancreas: focal lesions mistaken for tumour or abscess |

```media
{"items": [{"kind": "image", "src": "media/peritoneal-tb-ct.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13860924/", "title": "Peritoneal TB on CT", "note": "a: the omentum is thickened into a cake (star) and the parietal peritoneum is smoothly thick and enhancing (arrow). c: large-volume ascites (asterisk). d: necrotic mesenteric nodes (white arrows). An omental cake is also seen in peritoneal metastasis.", "credit": "Khang LV et al., J Clin Med 2026;15:9542, Figure 4. CC BY 4.0.", "w": 1400, "h": 1055}]}
```

### The two differentials that matter

**Peritoneal TB against peritoneal carcinomatosis.** Both give ascites with a high protein content. Cytology for malignant cells, imaging and, where needed, laparoscopy with peritoneal biopsy settle it. Blind antitubercular treatment in an undiagnosed malignancy wastes the only time that patient has.

**Intestinal TB against Crohn's disease.** This is the dangerous one, because the treatments are opposite. Giving corticosteroids or a biologic to someone with intestinal TB can be catastrophic. Features that favour TB include ascites, a patulous ileocaecal valve, transverse ulcers, and a positive tuberculin or IGRA result in the right setting; features favouring Crohn's include perianal disease, longitudinal ulcers, skip lesions with rectal involvement, and cobblestoning. None is decisive on its own.

```media
{"items": [{"kind": "image", "src": "media/intestinal-tb-vs-crohn.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13117682/", "title": "Colonoscopy: intestinal TB (A, B) and Crohn’s disease (C to F)", "note": "A is a stenosing ulcer running round the bowel, which suggests TB. E has a cobblestone pattern, which suggests Crohn’s disease. The other images show how much the two overlap, so histology, microbiology and imaging must be combined.", "credit": "Cazacu SM et al., Medicina (Kaunas) 2026;62:794, Figure 2. CC BY 4.0.", "w": 715, "h": 774}]}
```

### How a diagnosis is reached

- **Ascitic fluid.** A lymphocyte-predominant exudate. **Adenosine deaminase (ADA)** in ascitic fluid is a useful supporting test, with good pooled accuracy in meta-analysis, although it is not a stand-alone proof.
- **Tissue.** Endoscopy with biopsy for intestinal disease; ultrasound- or CT-guided aspiration for solid organ lesions and nodes; laparoscopy with peritoneal biopsy when less invasive routes fail.
- **Xpert.** Fast, but with low sensitivity on ascitic fluid and tissue. A negative result does not exclude.
- **A diagnostic trial of treatment** is an accepted option in endemic settings when everything else has failed, but only with pre-stated objective endpoints, for instance mucosal healing at two months and resolution of ascites, so that the trial can actually be judged.

### Treatment and sequelae

Six months of standard treatment suffices for most abdominal TB. Strictures may need endoscopic dilatation, and recurrent obstruction, perforation or massive bleeding may need surgery.

### The other sites, briefly

- **Genitourinary TB.** Sterile pyuria, haematuria, flank pain; infertility in women. Needs repeated early-morning urine for mycobacterial culture; ordinary urine culture is negative by definition.
- **Miliary (disseminated) TB.** Haematogenous spread with tiny nodules in many organs. Look for it in anyone very unwell with fever of unknown source, and always examine the fundi and consider lumbar puncture, because meningeal involvement changes treatment.
- **Cutaneous TB and TB of the ear, eye, breast or adrenal** are uncommon, and each is diagnosed the same way: think of it, get tissue, split the sample.

## See it in practice

```case
{"title": "Ascites in a 33-year-old", "start": "s1", "steps": {
 "s1": {"text": "A 33-year-old woman has three months of abdominal distension, low-grade fever and 6 kg weight loss. Ultrasound: ascites with septations and thickened omentum. What do you do?", "choices": [
  {"label": "Tap the ascites: cell count and differential, protein, ADA, culture, and cytology for malignant cells", "next": "s2"},
  {"label": "Start TB treatment now", "feedback": "The same picture is produced by peritoneal carcinomatosis. Starting blind risks missing a malignancy where time matters most.", "correct": false},
  {"label": "Start a diuretic for ascites", "feedback": "This is an exudate with systemic features, not portal hypertension. A diuretic treats nothing here.", "correct": false}]},
 "s2": {"text": "Lymphocyte-predominant exudate, ADA high, cytology negative for malignancy, Xpert on fluid negative. What is the next step?", "choices": [
  {"label": "Laparoscopy with peritoneal biopsy for histology and culture", "next": "s3"},
  {"label": "Conclude TB is excluded because Xpert is negative", "feedback": "Xpert has low sensitivity on ascitic fluid. A negative result carries little weight here.", "correct": false}]},
 "s3": {"text": "Biopsy: caseating granulomas; culture later grows M. tuberculosis. Six months of treatment; ascites resolves by month 3.", "end": "The tap raised the suspicion and excluded malignancy; the biopsy gave the species and the susceptibility result."}}}
```

```match
{"prompt": "Match each feature to the condition it favours.", "pairs": [["Perianal disease and longitudinal ulcers", "Crohn's disease"], ["Ascites and a patulous ileocaecal valve", "Intestinal TB"], ["Malignant cells on cytology", "Peritoneal carcinomatosis"], ["Sterile pyuria with haematuria", "Genitourinary TB"]]}
```

## Take it away

- Abdominal TB imitates malignancy and Crohn's disease, and the treatments for those are opposite.
- A lymphocytic exudate with a high ADA supports peritoneal TB but does not prove it.
- Xpert is fast but insensitive on ascitic fluid and tissue; a negative result does not exclude.
- A diagnostic trial of treatment is acceptable only with objective endpoints agreed in advance.
- In genitourinary TB, ordinary urine culture is negative; ask for mycobacterial culture on repeated early-morning samples.

## Check yourself

```reveal
[
 {"q": "Why is mistaking intestinal TB for Crohn's disease so dangerous?", "a": "Crohn's is treated with corticosteroids and biologics, which suppress the immune response that is containing the TB. The infection can disseminate."},
 {"q": "What makes a diagnostic trial of antitubercular treatment defensible?", "a": "Objective endpoints stated before starting, such as mucosal healing at two months and resolution of ascites, with a firm plan to stop and reconsider if they are not met."},
 {"q": "Why is ordinary urine culture negative in genitourinary TB?", "a": "Routine culture media and incubation times do not grow mycobacteria. Repeated early-morning urine must be sent specifically for mycobacterial culture."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Sterile pyuria | A contaminated sample | White cells in urine with no growth on routine culture: a classic clue to urinary TB |
| ADA | A confirmatory test | A supporting marker with good but not perfect accuracy |
| Diagnostic trial of treatment | Treating and hoping | A structured trial with endpoints agreed in advance |
| Doughy abdomen | A fat abdomen | The feel of matted bowel and adhesions in dry peritoneal TB |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Jha DK, Pathiyil MM, Sharma V. Evidence-based approach to diagnosis and management of abdominal tuberculosis. *Indian J Gastroenterol* 2023. [PMID 36899289](https://pubmed.ncbi.nlm.nih.gov/36899289/) · [DOI](https://doi.org/10.1007/s12664-023-01343-x)
- Palma RM et al. Diagnostic accuracy of pleural fluid adenosine deaminase for diagnosing tuberculosis: meta-analysis of Spanish studies. *Arch Bronconeumol* 2019. [PMID 30612601](https://pubmed.ncbi.nlm.nih.gov/30612601/) · [DOI](https://doi.org/10.1016/j.arbres.2018.05.007)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Tulu B et al. Host- and pathogen-related determinants of pulmonary versus extrapulmonary tuberculosis. *Eur Respir Rev* 2026. [PMID 41605541](https://pubmed.ncbi.nlm.nih.gov/41605541/) · [DOI](https://doi.org/10.1183/16000617.0174-2025) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12873656/)
- Chatterjee A et al. Mistakes to avoid in the management of abdominal tuberculosis. *Expert Rev Anti Infect Ther* 2025. [PMID 39953910](https://pubmed.ncbi.nlm.nih.gov/39953910/) · [DOI](https://doi.org/10.1080/14787210.2025.2468331)
- Figueiredo AA et al. Current insights into urogenital tuberculosis in clinical settings. *Expert Rev Anti Infect Ther* 2025. [PMID 41213826](https://pubmed.ncbi.nlm.nih.gov/41213826/) · [DOI](https://doi.org/10.1080/14787210.2025.2588598)
