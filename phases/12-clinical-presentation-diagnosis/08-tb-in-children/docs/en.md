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

### Contact history is a diagnostic test

In a young child, a documented household contact with infectious TB carries more weight than most investigations. Ask explicitly: who in the house has coughed for weeks, who is on TB treatment, who died of a chest illness.

### Treatment

- Standard regimens, dosed by weight with paediatric fixed-dose combinations, cure most children.
- **Four months is now an option for non-severe disease.** A randomised non-inferiority trial in African and Indian children found four months non-inferior to six for non-severe, smear-negative disease, and WHO guidance incorporates this.
- **Severe forms, particularly TB meningitis and osteoarticular disease, are treated for longer** with regimens chosen for penetration.
- **Preventive treatment for exposed young children** is one of the highest-value interventions in TB care.

This lesson gives no doses. Use the current national or WHO dosing tables with the child's weight.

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

## Take it away

- Risk of progression after infection is highest in infants and children under two, and the dangerous window is the first year.
- Most children cannot be bacteriologically confirmed; clinical diagnosis is accepted and expected.
- A documented household contact carries great diagnostic weight in a young child.
- Weight trajectory over time is more useful than a single measurement.
- Four months is now an option for non-severe disease in children, on the evidence of a randomised non-inferiority trial.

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
