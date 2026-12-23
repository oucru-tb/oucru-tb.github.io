# Differential diagnosis and NTM disease

> Two opposite errors, and the laboratory pattern that catches one of them.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two opposite errors happen every week in high-burden settings. Something that is not TB is treated as TB, and TB is treated as something else. Both cost months.

The first error is easy to make because TB is common, treatment is available, and "let's just treat" feels safe. It is not. Six months of unnecessary treatment delays the real diagnosis, carries real toxicity, and teaches the patient that treatment does not work.

## The concept

### What else looks like pulmonary TB

| Condition | Clue that points away from TB |
| --- | --- |
| Community-acquired pneumonia | Days, not weeks; responds to antibiotics |
| Lung cancer | Older age, smoking history, a mass rather than cavitation with surrounding infiltrate |
| Bronchiectasis | Years of daily sputum, often from childhood; recurrent same-lobe infection |
| COPD and chronic bronchitis | Smoking or biomass exposure, airflow obstruction, no systemic features |
| Melioidosis (where endemic) | Diabetes, rapid course, exposure to soil and surface water |
| Chronic pulmonary aspergillosis | Often follows TB, with cavities and a fungal ball |
| Paragonimiasis (where endemic) | Raw freshwater crab or crayfish, eosinophilia, haemoptysis |
| Lymphoma | Nodes elsewhere, B symptoms, no response to TB treatment |
| **Post-TB lung disease** | Treated TB in the past, structural damage, no bacteriology |
| **NTM pulmonary disease** | A positive smear with a negative Xpert |

### Post-TB lung disease is not relapse

People who complete TB treatment can be left with permanent structural damage, bronchiectasis, fibrosis, cavities, and a persistent cough that will not go away. The burden of chronic respiratory disease after TB is substantial.

**A cough in someone with treated TB is not automatically relapse.** Investigate it, but consider post-TB lung disease, bronchiectasis with superinfection, and aspergillosis. Repeating TB treatment without bacteriology in someone with structural lung damage is a common and harmful mistake.

### NTM disease: the one the lab tells you about

Nontuberculous mycobacteria are environmental organisms. They are acid-fast, so a smear cannot distinguish them from *M. tuberculosis*. Xpert, which targets MTBC sequences, can.

**The classic pattern is smear-positive, Xpert-negative.** That combination should always raise NTM, not "a bad smear".

NTM disease is not diagnosed from a single positive culture. The ATS/ERS/ESCMID/IDSA guideline requires a combination of clinical, radiological and microbiological criteria, including repeated isolation of the same species, because these organisms are everywhere and contaminate samples.

**Treatment is completely different** from TB, is species-specific, and is long. Treating *M. avium* complex disease with a standard TB regimen does not work.

```media
{"items": [{"kind": "image", "src": "media/ntm-ct-progression.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13511514/", "title": "NTM lung disease progressing over two years on CT", "note": "The left column is 2023 and the right is 2025 at the same levels. New cavities at the left apex (blue arrows) and tree-in-bud nodules (green circles) look just like TB. Only identifying the organism separates the two.", "credit": "Constantin AA, Reports (MDPI) 2026;9:265, Figure 2. CC BY 4.0.", "w": 1400, "h": 1425}]}
```

### How to think about this in practice

1. **Try to get bacteriology before treating.** This is the single rule that prevents both errors.
2. **If you treat empirically, state what response you expect, and by when.** Then act on the answer.
3. **No response at two months is information.** Check adherence, check the susceptibility result, and reconsider the diagnosis. Do not simply extend the regimen.
4. **A positive smear with a negative Xpert means ask the laboratory**, not ignore it.

## See it in practice

```case
{"title": "Smear positive, Xpert negative", "start": "s1", "steps": {
 "s1": {"text": "A 62-year-old woman treated for TB eight years ago has coughed daily for a year. Sputum smear: acid-fast bacilli seen. Xpert Ultra: MTB not detected. What does this combination mean?", "choices": [
  {"label": "Think nontuberculous mycobacteria and ask the laboratory for culture and species identification", "next": "s2"},
  {"label": "Start TB treatment: the smear is positive", "feedback": "Smear cannot distinguish NTM from M. tuberculosis. Xpert targets MTBC and is negative. Treating as TB here is the error the pattern is warning you about.", "correct": false},
  {"label": "Dismiss the smear as a laboratory error", "feedback": "The pattern is characteristic, not an error. Dismissing it discards the clue.", "correct": false}]},
 "s2": {"text": "Culture grows Mycobacterium avium complex, twice, from separate samples. CT shows bronchiectasis and nodules. What now?", "choices": [
  {"label": "Apply the guideline criteria, which combine clinical, radiological and microbiological evidence, and plan species-specific treatment", "next": "s3"},
  {"label": "Give the standard six-month TB regimen", "feedback": "The regimens for NTM disease are different and species-specific. A standard TB regimen will not treat M. avium complex.", "correct": false}]},
 "s3": {"text": "She also has established post-TB bronchiectasis, which is managed alongside.", "end": "One patient, two diagnoses, neither of them TB. The smear-positive, Xpert-negative pattern was the thread to pull."}}}
```

```match
{"prompt": "Match each pattern to the diagnosis it should raise.", "pairs": [["Smear positive, Xpert negative", "Nontuberculous mycobacteria"], ["Cough years after completed TB treatment, no bacteriology", "Post-TB lung disease"], ["Cavity with a fungal ball after TB", "Chronic pulmonary aspergillosis"], ["Raw freshwater crab, eosinophilia, haemoptysis", "Paragonimiasis"]]}
```

```vn
{"en": "**Viet Nam's national TB guideline devotes a whole part to non-tuberculous mycobacteria.** Part VI of Decision 162/QĐ-BYT covers NTM disease: how to distinguish colonisation from disease, which species matter, and which regimens to use. Few national TB guidelines do this, and its presence here tells you something about what Vietnamese laboratories actually see.\n\nThe practical consequence for the clinic is that an NTM result is not a dead end or someone else's problem. There is a national standard to follow, which means the patient stays in the system rather than being discharged with \"not TB\" and no plan.\n\nIt also sharpens the laboratory's obligation from earlier in this phase: identifying MTBC versus NTM is not an academic nicety, because the two paths diverge into different parts of the same guideline.", "vi": "**Hướng dẫn quốc gia về lao của Việt Nam dành hẳn một phần cho vi khuẩn lao không điển hình.** Phần VI của Quyết định 162/QĐ-BYT đề cập bệnh do mycobacteria không lao (NTM): cách phân biệt tình trạng cư trú với bệnh thực sự, những loài đáng quan tâm, và các phác đồ điều trị. Rất ít hướng dẫn lao quốc gia làm điều này, và sự có mặt của nó nói lên phần nào những gì phòng xét nghiệm tại Việt Nam thực sự gặp.\n\nHệ quả thực hành trên lâm sàng là một kết quả NTM không phải ngõ cụt, cũng không phải việc của người khác. Đã có chuẩn quốc gia để theo, nghĩa là người bệnh vẫn ở trong hệ thống thay vì bị cho về với kết luận \"không phải lao\" và không có kế hoạch gì.\n\nĐiều này cũng làm rõ hơn trách nhiệm của phòng xét nghiệm đã nêu ở đầu giai đoạn này: định danh MTBC hay NTM không phải chuyện hàn lâm, vì hai hướng đó dẫn vào hai phần khác nhau của cùng một hướng dẫn."}
```

## Take it away

- Both errors are costly: treating non-TB as TB, and treating TB as something else.
- Try to get bacteriology before treating; if you treat empirically, state the expected response and the date you will judge it.
- A cough after completed TB treatment is often post-TB lung disease, not relapse.
- Smear positive with Xpert negative should raise NTM, and the laboratory decides the species.
- NTM disease needs combined clinical, radiological and microbiological criteria, and species-specific treatment.

## Check yourself

```reveal
[
 {"q": "Why can a smear not distinguish NTM from M. tuberculosis?", "a": "Both are acid-fast, so they stain the same. Xpert, which targets MTBC-specific sequences, is what separates them."},
 {"q": "Why is a single positive NTM culture not a diagnosis?", "a": "These organisms are environmental and commonly contaminate samples. Guidelines require repeated isolation of the same species plus clinical and radiological criteria."},
 {"q": "What is the harm in repeating TB treatment for a cough after completed treatment?", "a": "If the cause is post-TB lung disease, bronchiectasis or aspergillosis, the patient gets six months of toxicity, no benefit, and the real diagnosis is delayed."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Post-TB lung disease | Relapse | Permanent structural damage left behind by cured TB |
| NTM | A weak form of TB | A different group of organisms needing different treatment |
| Empirical treatment | Treatment without a plan | Treatment with a stated expected response and a date to judge it |
| Smear positive | TB confirmed | Acid-fast organisms seen, species not yet known |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Daley CL et al. Treatment of nontuberculous mycobacterial pulmonary disease: an official ATS/ERS/ESCMID/IDSA clinical practice guideline. *Clin Infect Dis* 2020. [PMID 32628747](https://pubmed.ncbi.nlm.nih.gov/32628747/) · [DOI](https://doi.org/10.1093/cid/ciaa241)
- Burney P et al. The global burden of chronic respiratory disease in adults. *Int J Tuberc Lung Dis* 2015. [PMID 25519785](https://pubmed.ncbi.nlm.nih.gov/25519785/) · [DOI](https://doi.org/10.5588/ijtld.14.0446)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nguyen MH et al. Nontuberculous Mycobacterial Pulmonary Disease: Patients, Principles, and Prospects. *Clin Infect Dis* 2024. [PMID 39405483](https://pubmed.ncbi.nlm.nih.gov/39405483/) · [DOI](https://doi.org/10.1093/cid/ciae421)
- Moreira-Sousa D et al. Consensus on the management of refractory nontuberculous mycobacterial pulmonary disease. *Eur Respir J* 2026. [PMID 41198394](https://pubmed.ncbi.nlm.nih.gov/41198394/) · [DOI](https://doi.org/10.1183/13993003.00400-2025)
- Bagheri B et al. Is it tuberculosis or chronic pulmonary aspergillosis? Diagnostic challenges, consequences of misdiagnosis, and potential solutions in resource-limited settings. *Clin Microbiol Rev* 2026. [PMID 42975123](https://pubmed.ncbi.nlm.nih.gov/42975123/) · [DOI](https://doi.org/10.1128/cmr.00195-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13854170/)
