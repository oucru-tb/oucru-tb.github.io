# Tuberculosis in children

> Not a small adult: different risk, worse tests, less time.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A child with TB is not a small adult with TB. The disease behaves differently, the tests perform worse, and the consequences of delay are measured in months rather than years. Yet children are routinely left out of case finding, because they rarely produce sputum and rarely transmit, so the system that was built around sputum and around transmission does not see them.

## The concept

### What the pre-chemotherapy studies showed

Before treatment existed, careful cohorts followed children from infection onwards. Their findings still govern practice:

- **Age at infection dominates risk.** Infants and children under two have by far the highest risk of progressing, and the highest risk of the severe forms, miliary TB and TB meningitis.
- **The dangerous window is short.** Most disease that follows infection appears within the first year, much of it within the first few months.
- **Older children, roughly five to ten years, are relatively protected**, and risk rises again in adolescence, where the disease starts to look adult-like with cavities and sputum positivity.

This is why contact investigation in young children is urgent rather than routine, and why preventive treatment in an exposed infant is not something to arrange next month.

### Why the diagnosis is hard

- **Paucibacillary disease.** Few organisms, so smear and even Xpert are often negative.
- **No sputum.** Young children swallow it. Alternatives are gastric aspirate, induced sputum, nasopharyngeal aspirate and stool, each with its own yield; stool testing with Xpert is now widely used because it is simple to collect.
- **Non-specific symptoms.** Poor weight gain, persistent cough, fever, lethargy. The most useful single clinical feature is often **failure to thrive or weight loss documented over time**, not a single measurement.
- **Imaging is hard to read.** Hilar lymphadenopathy with airway compression is the characteristic pattern of primary disease, and inter-reader agreement on paediatric films is poor.

A consequence: **a bacteriological diagnosis is not achievable in most children**, and WHO guidance accordingly allows treatment to start on clinical grounds in a child with a suggestive picture, a contact history and supportive imaging. Waiting for confirmation in a sick young child is the error, not treating without it.

```media
{"items": [{"kind": "image", "src": "media/child-primary-tb-spine.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11449295/", "title": "Primary pulmonary TB with thoracic spine TB in a three-year-old", "note": "A: the left upper lobe infiltrate (arrow) is subtle and easy to miss; arrowheads mark swelling beside the spine. B, MRI: the consolidation and paravertebral abscesses are obvious. In small children, look for disease outside the lung even when the chest film shows little.", "credit": "Pattamapaspong N et al., BJR Open 2024;6:tzae031, Figure 1. CC BY 4.0.", "w": 755, "h": 342}]}
```

### Contact history is a diagnostic test

In a young child, a documented household contact with infectious TB carries more weight than most investigations. Ask explicitly: who in the house has coughed for weeks, who is on TB treatment, who died of a chest illness.

### Treatment

- Standard regimens, dosed by weight with paediatric fixed-dose combinations, cure most children.
- **Four months is now an option for non-severe disease.** A randomised non-inferiority trial in African and Indian children found four months non-inferior to six for non-severe, smear-negative disease, and WHO guidance incorporates this.
- **Severe forms, particularly TB meningitis and osteoarticular disease, are treated for longer** with regimens chosen for penetration.
- **Preventive treatment for exposed young children** is one of the highest-value interventions in TB care.

This lesson gives no doses. Use the current national or WHO dosing tables with the child's weight.

### How the treatment decision algorithms for children work

Because most children have no bacteriological evidence, WHO issued two treatment decision algorithms in 2022: algorithm A for settings with chest X-ray, algorithm B for settings without. Both add points from symptoms, contact history, the molecular test result and, for A, the film. A total above 10 means start treatment.

[Olbrich et al. 2025](https://doi.org/10.1371/journal.pmed.1004610) re-evaluated both on data from 1,886 children under 10, pooled from four studies across 11 countries. Of these, 14.9% had confirmed TB, 35.6% were classed as unconfirmed TB and 49.5% as unlikely TB.

| Algorithm | Sensitivity | Specificity |
| --- | --- | --- |
| A, with chest X-ray | 84.3% (74.8 to 90.6) | 50.6% (30.4 to 70.7) |
| B, without chest X-ray | 90.6% (83.8 to 94.7) | 30.8% (21.5 to 42.0) |

The two trade in opposite directions. Dropping the film raises sensitivity but sharply lowers specificity. The consequence is overtreatment: with algorithm A, 28.7% of children would be put on treatment without having TB; with algorithm B, more. Undertreatment was lower: 7.3% with A and 4.5% with B.

The authors judge this degree of overtreatment broadly acceptable, since untreated childhood TB has high mortality, the regimen is relatively safe and outcomes are good. But it has a price: a child treated for TB is a child whose real illness is not pursued.

### Figures worth remembering when using an algorithm

- **Nearly half the children were put on treatment on contact history alone**, before any scoring. In the study, 814 of 1,684 children without a positive molecular test had close or household contact.
- **Only 11.0% had a positive molecular test** on a respiratory specimen. Microbiology is not the main axis of childhood TB diagnosis.
- **41.8% of films were read as normal.** A normal film does not exclude TB in a child.
- **Specificity was higher in the high-risk groups**, that is children under 2, children with HIV and children with severe acute malnutrition, driven mostly by the under-2s.

Agreement between algorithm and the local clinician's decision was 85.4% for algorithm A. The disagreement sat in the unlikely-TB group: over half the children the algorithm would have treated were not treated by the clinician. The algorithms are designed for places without experienced clinicians, not as a replacement for one.

## See it in practice

```case
{"title": "An 18-month-old who is not gaining weight", "start": "s1", "steps": {
 "s1": {"text": "An 18-month-old has coughed for a month and has lost weight across three visits. Her father started TB treatment six weeks ago. What is the first thing you do?", "choices": [
  {"label": "Treat the contact history as a major finding: examine, weigh, chest radiograph, and send what samples you can", "next": "s2"},
  {"label": "Wait for two sputum samples", "feedback": "An 18-month-old cannot produce sputum. Waiting for it guarantees delay in the age group that deteriorates fastest.", "correct": false},
  {"label": "Treat with antibiotics for pneumonia and review in a month", "feedback": "A month of waiting in a child under two, with a known household contact, is the delay that causes miliary disease and meningitis.", "correct": false}]},
 "s2": {"text": "Chest radiograph: right hilar lymphadenopathy with airway narrowing. Stool Xpert: MTB not detected. The child is irritable but has no neurological signs. What now?", "choices": [
  {"label": "Start treatment on clinical grounds: contact, symptoms, weight loss and compatible imaging", "next": "s3"},
  {"label": "Do not treat: Xpert was negative", "feedback": "Most children with TB are never bacteriologically confirmed. WHO guidance explicitly allows clinical diagnosis in this situation.", "correct": false}]},
 "s3": {"text": "She starts weight-based treatment, gains weight by week 4, and completes a course decided by disease severity.", "end": "The contact history, the weight trajectory and the film carried the diagnosis. The negative Xpert changed nothing."}}}
```

```order
{"prompt": "Rank these age groups from highest to lowest risk of progressing to disease after infection.", "items": ["Infants under 1 year", "Children aged 1 to 2 years", "Adolescents", "Children aged 5 to 10 years"], "explain": "Risk is highest in infancy, falls through the school years, and rises again in adolescence when disease starts to resemble adult pulmonary TB."}
```

```vn
{"en": "**The national guideline gives children their own entry criteria, their own regimens and their own trace rule.** In Decision 162/QĐ-BYT a child is investigated for TB after **two weeks or more** of cough or wheeze, weight loss or failure to gain weight, fever, fatigue, poor appetite or night sweats, **or after pneumonia that has not responded to two weeks of appropriate antibiotics**.\n\nFor diagnosis, a **trace** result on Xpert Ultra counts as bacteriological confirmation in children, as it does in people living with HIV and in extrapulmonary specimens. That one rule converts a large number of Vietnamese children from \"clinically diagnosed\" to \"bacteriologically confirmed\".\n\nFor treatment the national regimens are **A2 (2HRZE/4RH)** for six months, **A2a (2HRZE/2RH)** for four months in non-severe disease from three months to 16 years, and **B2 or B2a** for central nervous system disease. Malnourished and unvaccinated children are named as a risk group in their own right.", "vi": "**Hướng dẫn quốc gia dành cho trẻ em tiêu chuẩn tiếp cận riêng, phác đồ riêng và quy tắc trace riêng.** Theo Quyết định 162/QĐ-BYT, một trẻ được khám phát hiện lao khi có **từ 02 tuần trở lên** ho hoặc khò khè, sụt cân hoặc không tăng cân, sốt, mệt mỏi, chán ăn hoặc ra mồ hôi trộm, **hoặc sau khi viêm phổi không đáp ứng với 02 tuần kháng sinh phù hợp**.\n\nVề chẩn đoán, kết quả **trace** trên Xpert Ultra được tính là bằng chứng vi khuẩn khẳng định lao ở trẻ em, cũng như ở người nhiễm HIV và bệnh phẩm ngoài phổi. Chỉ một quy tắc đó đã chuyển rất nhiều trẻ em Việt Nam từ nhóm \"chẩn đoán lâm sàng\" sang nhóm \"có bằng chứng vi khuẩn\".\n\nVề điều trị, phác đồ quốc gia là **A2 (2HRZE/4RH)** trong 06 tháng, **A2a (2HRZE/2RH)** trong 04 tháng cho thể không nặng ở trẻ từ 03 tháng đến 16 tuổi, và **B2 hoặc B2a** cho lao hệ thần kinh trung ương. Trẻ suy dinh dưỡng và trẻ chưa tiêm BCG được xếp thành nhóm nguy cơ riêng."}
```

## Take it away

- Risk of progression after infection is highest in infants and children under two, and the dangerous window is the first year.
- Most children cannot be bacteriologically confirmed; clinical diagnosis is accepted and expected.
- A documented household contact carries great diagnostic weight in a young child.
- Weight trajectory over time is more useful than a single measurement.
- Four months is now an option for non-severe disease in children, on the evidence of a randomised non-inferiority trial.
- The childhood treatment decision algorithms are highly sensitive but poorly specific, so they accept a degree of overtreatment.

## Check yourself

```reveal
[
 {"q": "Why does a negative Xpert on stool not exclude TB in a toddler?", "a": "Childhood TB is paucibacillary. Every bacteriological test has limited sensitivity in children, so a negative result carries little weight against a strong clinical picture."},
 {"q": "What is the single most useful clinical feature in a young child?", "a": "A documented weight trajectory: failure to gain or frank loss over time, rather than a single measurement."},
 {"q": "Why is contact investigation in children under five urgent?", "a": "Because progression to disease, including miliary TB and meningitis, usually occurs within the first year after infection and often within months."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Paucibacillary | Mild disease | Few organisms in the sample, which is a testing problem, not a severity grade |
| Clinical diagnosis | A guess | A diagnosis made on symptoms, contact history and imaging where bacteriology is not achievable |
| Primary TB | The first infection | The disease pattern that follows soon after infection, typically with hilar nodes |
| Non-severe disease | Any child who looks well | A defined category used in the trial and in guidance to select shorter treatment |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 5: management of tuberculosis in children and adolescents. 2022. [WHO](https://www.who.int/publications/b/63875)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Marais BJ et al. The natural history of childhood intra-thoracic tuberculosis: a critical review of literature from the pre-chemotherapy era. *Int J Tuberc Lung Dis* 2004. [PMID 15141729](https://pubmed.ncbi.nlm.nih.gov/15141729/)
- Turkova A et al. Shorter treatment for nonsevere tuberculosis in African and Indian children (SHINE). *N Engl J Med* 2022. [PMID 35263517](https://pubmed.ncbi.nlm.nih.gov/35263517/) · [DOI](https://doi.org/10.1056/NEJMoa2104535)
- Kay AW et al. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Olbrich L et al. Diagnostic accuracy of the WHO tuberculosis treatment decision algorithms for children with presumptive tuberculosis: An individual participant data meta-analysis. *PLoS Med* 2025. [PMID 41252347](https://pubmed.ncbi.nlm.nih.gov/41252347/) · [DOI](https://doi.org/10.1371/journal.pmed.1004610) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12626314/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Marais BJ, Schaaf HS. Pediatric Tuberculosis: Epidemiology, Disease Spectrum, Diagnosis, and Management. *Cold Spring Harb Perspect Med* 2026. [PMID 41184127](https://pubmed.ncbi.nlm.nih.gov/41184127/) · [DOI](https://doi.org/10.1101/cshperspect.a041805) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13138322/)
- Moore BK et al. Pediatric Tuberculosis: A Review of Evidence-Based Best Practices for Clinicians and Health Care Providers. *Pathogens* 2024. [PMID 38921765](https://pubmed.ncbi.nlm.nih.gov/38921765/) · [DOI](https://doi.org/10.3390/pathogens13060467) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11206390/)
