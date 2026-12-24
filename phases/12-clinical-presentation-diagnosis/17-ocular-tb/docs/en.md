# Ocular TB: diagnosis by reasoning when bacilli are seldom seen

> Recurrent red, blurred eyes: exclude TB before long immunosuppression.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01, 12-14
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

**Names and abbreviations:** ocular tuberculosis, abbreviated OTB; intraocular tuberculosis, abbreviated IOTB; tubercular uveitis, abbreviated TBU or TB uveitis.

TB can inflame almost any part of the eye. Patients notice blurred vision, redness or floaters, often with no chest symptoms.

Diagnosis is hard for two opposite reasons. Sampling inside the eye is risky, so bacterial proof is rare. Yet positive tests of TB infection are common in Viet Nam, so **a positive IGRA in someone with uveitis does not establish ocular TB**.

Either error does harm. Missing TB and giving prolonged corticosteroids or anti-TNF drugs can disseminate it. Overdiagnosis commits the patient to at least six months of drugs that have toxicity.

## The concept

### TB affects the eye in two ways

- **Bacilli in the eye**, carried by the blood. Choroidal tubercles in miliary TB are the clearest example.
- **An immune reaction** to antigens from a focus elsewhere, often mediastinal nodes. There may be no living bacilli in the eye.

Both can coexist. That explains why tests on eye fluid are usually negative and why patients often need both TB drugs and anti-inflammatory treatment.

TB accounts for less than 1% of uveitis in high-income countries and up to 10% where TB is endemic.

### Patterns that suggest TB

| Part of the eye | Pattern | How strongly it suggests TB |
| --- | --- | --- |
| Choroid | Granuloma or tubercle, single or multiple | Strongly |
| Choroid and retina | Serpiginous-like choroiditis, spreading in a winding path around the optic disc | Strongly |
| Retina | Peripheral occlusive retinal vasculitis | Strongly |
| Iris, ciliary body | Chronic granulomatous anterior uveitis | Moderately |
| Vitreous | Intermediate uveitis | Weakly; many other causes |
| Conjunctiva, sclera, orbit | Local inflammation or mass | Needs biopsy |

Occlusive vasculitis starves the retina of blood. New vessels may grow, bleed into the eye and cause sudden loss of vision.

```media
{"items": [{"kind": "image", "src": "media/choroidal-tuberculoma-fundus.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12552196/", "title": "Choroidal granulomas in both eyes of a patient with miliary TB", "note": "A (right eye): several pale yellow spots at the macula. B (left eye): one large lesion at the macula. Fundoscopy takes minutes and can point to disseminated TB before any bacteriological result.", "credit": "Jain T et al., J Ophthalmic Inflamm Infect 2025;15:77, Figure 2. CC BY 4.0.", "w": 650, "h": 329}]}
```

Choroidal tubercles in someone with prolonged fever are a clue to miliary TB. That patient needs an immediate search for systemic disease, as in [reading 12-14](#/lesson/12-14).

### Steps to diagnosis

1. **An ophthalmologist defines the pattern** by slit lamp, dilated fundoscopy and, when needed, fluorescein angiography.
2. **Look for TB infection** with an IGRA or tuberculin test.
3. **Look for TB in the chest.** In an international study of 945 people, radiographs suggested TB in 26.9% of those examined and CT in 68.6%. The two groups were not the same people, but the result shows that a normal radiograph is not a reason to stop.
4. **Exclude other diseases**, above all syphilis.
5. **Sample an easier site**: sputum, node, bronchial washings.

| Exclude | Test or sign |
| --- | --- |
| Syphilis | Serology in **everyone** with uveitis |
| Toxoplasmosis | Old scar beside a new lesion; serology |
| Sarcoidosis | Bilateral hilar nodes; non-necrotic granulomas |
| Behçet's disease | Oral and genital ulcers |
| Herpes viruses, cytomegalovirus | Fast course, immunosuppression; eye fluid tests |
| Intraocular lymphoma | Older age, poor response to corticosteroids |

**Molecular testing of eye fluid** is specific but insensitive. A positive result counts; a negative one excludes nothing. Sampling can cause infection inside the eye, so do it only if the result would change management.

### How certain is the diagnosis?

| Level | Basis |
| --- | --- |
| Confirmed | *M. tuberculosis* found in eye tissue or fluid |
| Probable | Typical pattern, evidence of TB elsewhere, other causes excluded |
| Possible | Compatible pattern and positive IGRA, no other evidence |

This is a common way to organise the reasoning. Names and exact criteria differ between guidelines, so record the basis and not just the label.

### When to treat

The British Thoracic Society clinical statement of 2022 advises as follows. These points rest on expert consensus, since there are no randomised trials.

- **Typical occlusive retinal vasculitis or choroidal lesions with high suspicion of TB:** TB drugs plus prednisolone 1 mg/kg or equivalent, whether the IGRA or tuberculin test is positive or negative.
- **Other posterior uveitis with a positive IGRA:** exclude other causes first, then consider TB drugs.
- **Chronic granulomatous anterior uveitis with high suspicion:** TB drugs and topical corticosteroids.

One meta-analysis found no significant difference between people who did and did not receive TB drugs. But the studies were mostly small, retrospective and inconsistent in diagnosis, so this does not show that the drugs fail. Tell the patient about this uncertainty.

### Using the drugs

**Duration** is at least 6 months, extended to 9 to 12 months when disease is severe or slow to improve.

**Ethambutol needs separate thought.** It can cause optic neuritis, which is very hard to detect when vision is already reduced. The British Thoracic Society considers replacing it with moxifloxacin or levofloxacin reasonable, after specialist discussion and weighing fluoroquinolone toxicity. This departs from the standard national regimen, so involve a TB specialist. If ethambutol is kept, measure visual acuity and colour vision before treatment, review regularly, and **stop it at once if vision falls further**.

**Corticosteroids should not be given alone** while TB is suspected. Rifampicin lowers levels of corticosteroids and many immunosuppressants, so doses may need adjusting.

**Procedures for the eye** include laser photocoagulation for new vessels from retinal ischaemia, and vitrectomy for bleeding that does not clear.

### Follow-up

Visual acuity is not the only measure. Follow inflammation, fundus images and the corticosteroid dose still needed.

Inflammation can worsen in the first weeks as a paradoxical reaction. Before settling on that, review the diagnosis, adherence, resistance and other infections. People with HIV may have immune reconstitution inflammatory syndrome or cytomegalovirus retinitis.

## See it in practice

```case
{"title": "Blurred vision and a positive IGRA", "start": "s1", "steps": {
 "s1": {"text": "A 34-year-old man has had blurred vision in the left eye for three weeks. The fundus shows peripheral occlusive retinal vasculitis. IGRA positive. Chest radiograph normal. What next?", "choices": [
  {"label": "Test for syphilis and HIV, request chest CT, and involve both eye and TB specialists", "next": "s2"},
  {"label": "Diagnose ocular TB because the IGRA is positive", "feedback": "An IGRA shows infection only. Syphilis and Behçet's disease can look similar.", "correct": false},
  {"label": "Start an anti-TNF drug", "feedback": "It could unleash TB that has not been excluded.", "correct": false}]},
 "s2": {"text": "Syphilis and HIV tests are negative. CT shows mediastinal nodes with necrotic centres. Which step is worth most?", "choices": [
  {"label": "Endobronchial ultrasound aspiration of a node for Xpert, culture and cytology", "next": "s3"},
  {"label": "Vitreous tap now", "feedback": "Eye fluid has low sensitivity and the procedure carries risk. The node offers more tissue.", "correct": false}]},
 "s3": {"text": "Node Xpert is positive, rifampicin susceptible. Left acuity is 3/10 with reduced colour vision. Which plan fits?", "choices": [
  {"label": "TB drugs with prednisolone, specialist advice on ethambutol, laser if new vessels are present", "next": "s4"},
  {"label": "Prednisolone alone", "feedback": "Corticosteroids alone reduce inflammation while TB progresses.", "correct": false},
  {"label": "Ethambutol without eye monitoring", "feedback": "Vision is already reduced, so optic nerve toxicity could be missed.", "correct": false}]},
 "s4": {"text": "At two months the vasculitis is settling and prednisolone is being tapered. TB drugs are completed.", "end": "The proof came from a node, not the eye. The pattern in the eye told you where to look."}}}
```

```match
{"prompt": "Match each finding to the action it calls for.", "pairs": [["Choroidal tubercles with prolonged fever", "Look for miliary TB and consider lumbar puncture"], ["Any uveitis", "Syphilis test"], ["Vision falls further on ethambutol", "Stop ethambutol and examine the eye at once"], ["New vessels from retinal ischaemia", "Discuss laser photocoagulation"]]}
```

## Take it away

- Ocular TB is rarely proven from the eye itself. Diagnosis rests on the pattern, evidence of TB elsewhere, and exclusion of other diseases.
- A positive IGRA alone does not establish it.
- Everyone with uveitis needs a syphilis test.
- Choroidal granuloma, serpiginous-like choroiditis and occlusive vasculitis are the three most suggestive patterns.
- Do not give corticosteroids alone while TB is suspected.
- Consider replacing ethambutol when vision is already reduced, and always monitor acuity and colour vision.

## Check yourself

```reveal
[
 {"q": "Why does a negative molecular test on eye fluid not exclude ocular TB?", "a": "The volume of fluid and the number of bacilli are both tiny. The inflammation may also be an immune reaction to a focus elsewhere, with no bacilli in the eye."},
 {"q": "The chest radiograph is normal in suspected ocular TB. Do you stop looking?", "a": "Not while suspicion is high. CT can show mediastinal nodes that a radiograph misses, and a node is a good site to sample."},
 {"q": "A patient with uveitis is about to start adalimumab. What comes first?", "a": "Screen for TB infection, image the chest and exclude active TB, including ocular TB. If there is infection only, give preventive treatment first, as guidelines advise."},
 {"q": "A patient on treatment says red looks washed out and vision is dimmer. What do you suspect?", "a": "Ethambutol optic nerve toxicity. Stop ethambutol, examine the eyes at once, and check whether inflammation has worsened."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Uvea | The outer coat of the eye | The vascular middle layer: iris, ciliary body and choroid |
| Uveitis | Ordinary conjunctivitis | Inflammation inside the eye that can cause blindness |
| OTB | TB spread by tears | Ocular TB, almost always blood-borne or immune-mediated |
| Occlusive retinal vasculitis | Blockage from atheroma | Inflammation that blocks retinal vessels, causing ischaemia and new vessels |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, Decision 162/QĐ-BYT, 19 January 2024. (Viet Nam national TB guideline)
- Kon OM et al. BTS clinical statement for the diagnosis and management of ocular tuberculosis. *BMJ Open Respir Res* 2022. [PMID 35379660](https://pubmed.ncbi.nlm.nih.gov/35379660/) · [DOI](https://doi.org/10.1136/bmjresp-2022-001225) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9021811/)
