# Tuberculosis in pregnancy and the newborn

> Two fears that cause harm, and the diagnosis that gets attributed to the pregnancy.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Pregnancy does not protect against TB, and TB in pregnancy is dangerous for two people at once. Yet it is systematically under-diagnosed, for a reason that is easy to state: the early symptoms of TB, fatigue, poor weight gain, breathlessness and malaise, are all attributed to the pregnancy.

Two further fears, both common and both mistaken as usually applied, cause harm: fear of the chest radiograph, and fear of the drugs.

## The concept

### Why diagnosis is delayed

- Symptoms overlap with normal pregnancy.
- Weight gain that is merely inadequate, rather than frank loss, is easy to miss.
- Clinicians hesitate to request a chest radiograph.

**A chest radiograph with abdominal shielding delivers a fetal dose far below the threshold at which risk is a consideration.** Declining to image a pregnant woman with suspected TB does not protect her baby; the untreated disease is the danger.

```media
{"items": [{"kind": "image", "src": "media/pregnancy-tb-irr.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12916327/", "title": "TB incidence rate ratios in pregnancy (top) and postpartum (bottom)", "note": "On the left, women without HIV: about 1.3 times the rate in pregnancy and 1.9 times postpartum. On the right, women with HIV: higher estimates, but from a single unpublished study with very wide intervals.", "credit": "Mafirakureva N et al., Lancet Glob Health 2026;14:e337-e346, Figure 2. CC BY 4.0.", "w": 793, "h": 386}]}
```

### Why untreated TB in pregnancy is dangerous

Untreated disease is associated with poorer outcomes for both mother and infant. The important clinical principle is therefore the reverse of the instinct: **treatment is the safe course, delay is the risk.**

### Treatment

- **First-line treatment is given in pregnancy.** The standard regimen is used, and treatment should not be deferred to the postpartum period.
- **Pyridoxine** is given with isoniazid.
- **Some second-line drugs require case-by-case discussion** in pregnancy, which is a reason for specialist referral in drug-resistant disease, not a reason to withhold treatment.
- **Breastfeeding continues.** Drug concentrations in breast milk are small and are not a reason to stop.

This lesson gives no doses. Use current national or WHO dosing guidance.

### The newborn

The management of an infant born to a mother with TB depends on whether the mother is infectious at delivery and whether the infant has signs of disease. A systematic review and consensus practice guideline exists for exactly this question, because practice had varied widely. The structure of the decision is:

1. Is the mother infectious at or near delivery?
2. Does the infant have any signs of congenital or perinatal TB?
3. If the infant is well and the mother is being treated, the infant is assessed and given preventive treatment, with BCG timing handled according to national policy.
4. Separation of mother and infant is not routine, and mother and infant should be kept together while both are treated.

**Congenital TB** is rare but real, and presents in the first weeks with hepatosplenomegaly, respiratory distress, fever and poor feeding. It is easily mistaken for bacterial sepsis.

```media
{"items": [{"kind": "image", "src": "media/congenital-tb-routes.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13025932/", "title": "Routes of TB transmission from mother to child", "note": "Bacteria can travel through the umbilical vein to the fetal liver, or reach the lungs and gut when the fetus inhales or swallows infected amniotic fluid. The liver route explains why an enlarged liver points to congenital TB.", "credit": "Lima T et al., Diseases 2026;14:102, Figure 2. CC BY 4.0.", "w": 730, "h": 421}]}
```

### After delivery

Postpartum is a period of increased risk of progression and of unmasking, particularly in women with HIV who start antiretroviral therapy. Women diagnosed in pregnancy need follow-up that does not stop at delivery.

## See it in practice

```case
{"title": "Tired in the third trimester", "start": "s1", "steps": {
 "s1": {"text": "A woman at 30 weeks has coughed for six weeks and has gained almost no weight in two months. Her sister is on TB treatment. What do you do?", "choices": [
  {"label": "Send sputum for Xpert Ultra and request a chest radiograph with abdominal shielding", "next": "s2"},
  {"label": "Avoid the radiograph until after delivery", "feedback": "The fetal dose from a shielded chest film is far below any threshold of concern. Deferring it delays a diagnosis that endangers both mother and baby.", "correct": false},
  {"label": "Attribute the symptoms to pregnancy and review after delivery", "feedback": "This is the single commonest reason TB in pregnancy is missed. Inadequate weight gain with a six-week cough and a contact is not pregnancy.", "correct": false}]},
 "s2": {"text": "Xpert Ultra: MTB detected, rifampicin resistance not detected. When should treatment start?", "choices": [
  {"label": "Now, with the standard first-line regimen and pyridoxine", "next": "s3"},
  {"label": "After delivery, to avoid exposing the fetus", "feedback": "First-line treatment is used in pregnancy. Untreated disease, not the drugs, is what harms the pregnancy.", "correct": false}]},
 "s3": {"text": "She delivers at term while on treatment. The baby is well.", "end": "The baby is assessed, preventive treatment is considered, mother and baby stay together, and breastfeeding continues."}}}
```

## Take it away

- TB in pregnancy is under-diagnosed because its early symptoms are attributed to the pregnancy.
- A shielded chest radiograph is safe enough that fear of it should never delay the diagnosis.
- First-line treatment is given in pregnancy and should not be deferred to the postpartum period.
- Breastfeeding continues, and mother and infant are not routinely separated.
- Congenital TB is rare and is easily mistaken for neonatal sepsis.

## Check yourself

```reveal
[
 {"q": "A colleague says a pregnant woman should not have a chest radiograph. How do you answer?", "a": "A chest radiograph with abdominal shielding gives a fetal dose far below the level at which risk is a consideration. Refusing it delays a diagnosis that is itself dangerous to the pregnancy."},
 {"q": "Should mother and infant be separated when the mother has TB?", "a": "Not routinely. Current consensus guidance keeps mother and infant together, with the infant assessed and given preventive treatment where indicated, and breastfeeding continued."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Congenital TB | TB caught at birth | Infection acquired in utero or at delivery, presenting in the first weeks |
| Shielding | Makes imaging safe to any extent | A standard precaution; the dose was already very low |
| Postpartum unmasking | A new infection | Existing disease becoming apparent as immune function changes |
| Inadequate weight gain | Normal variation | In pregnancy, one of the few early signs TB gives you |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- WHO consolidated guidelines on tuberculosis, Module 5: management of tuberculosis in children and adolescents. 2022. [WHO](https://www.who.int/publications/b/63875)
- Hasan N et al. Management of the infant born to a mother with tuberculosis: a systematic review and consensus practice guideline. *Lancet Child Adolesc Health* 2024. [PMID 38522446](https://pubmed.ncbi.nlm.nih.gov/38522446/) · [DOI](https://doi.org/10.1016/S2352-4642(23)00345-0)
- Meintjes G et al. Tuberculosis-associated immune reconstitution inflammatory syndrome: case definitions for use in resource-limited settings. *Lancet Infect Dis* 2008. [PMID 18652998](https://pubmed.ncbi.nlm.nih.gov/18652998/) · [DOI](https://doi.org/10.1016/S1473-3099(08)70184-1)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Rodrigues CS et al. Addressing the challenges of tuberculosis in pregnancy and postpartum: a question-and-answer-based review. *Respir Res Clin Pract* 2026. [PMID 43017610](https://pubmed.ncbi.nlm.nih.gov/43017610/) · [DOI](https://doi.org/10.36416/1806-3756/e20250341) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13754188/)
- Lima T et al. Navigating Tuberculosis in Pregnancy and Lactation: A Review of Maternal and Neonatal Considerations. *Diseases* 2026. [PMID 41892003](https://pubmed.ncbi.nlm.nih.gov/41892003/) · [DOI](https://doi.org/10.3390/diseases14030102) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13025932/)
- Mafirakureva N et al. Global estimates of tuberculosis incidence during pregnancy and postpartum: a rapid review and modelling analysis. *Lancet Glob Health* 2026. [PMID 41519136](https://pubmed.ncbi.nlm.nih.gov/41519136/) · [DOI](https://doi.org/10.1016/S2214-109X%2825%2900431-0) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12916327/)
