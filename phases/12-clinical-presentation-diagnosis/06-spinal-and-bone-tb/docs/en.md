# Spinal and bone tuberculosis

> Slow damage with a window for treatment, and one sign that changes everything.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Back pain is one of the commonest complaints in any clinic, and almost none of it is tuberculosis. Yet spinal TB is the form of skeletal TB that cripples people, and it does so slowly, through a window in which treatment would have prevented everything.

The clinical task is therefore not to investigate every backache. It is to recognise the small set of features that separate TB of the spine from mechanical back pain, and then to act without delay.

## The concept

### Why the spine

Skeletal TB follows haematogenous spread, often years after the original infection. The spine is the most common skeletal site. The infection starts in the **anterior part of the vertebral body**, near the richly vascularised endplate, and spreads under the anterior longitudinal ligament to the vertebra above or below.

Two consequences follow from that anatomy:

- The **disc is relatively spared early**, which distinguishes TB from pyogenic spondylodiscitis, where the disc is destroyed early.
- Collapse is **anterior**, producing a sharp angular kyphosis (a gibbus), rather than a smooth curve.

### What makes you think of it

| Feature | Why it matters |
| --- | --- |
| Back pain for weeks to months, worse at night | Mechanical pain eases with rest |
| Local tenderness over one or two spinous processes | Points to a focal lesion |
| Angular deformity (gibbus) | Anterior vertebral collapse |
| Any neurological sign in the legs | Cord compression; an emergency |
| A cold abscess (psoas, paravertebral) with no heat or redness | Classic for TB |
| Fever, weight loss, night sweats | Often absent; their absence does not exclude |

**Neurological deficit is the finding that changes the timetable.** Weakness, sensory level, or bladder or bowel disturbance needs urgent imaging and urgent referral, the same day.

### Imaging

- **Plain radiographs** are insensitive early. Loss of 30 to 50 per cent of bone mineral is needed before changes appear, so a normal film does not exclude.
- **MRI is the imaging test of choice.** It shows marrow oedema, paravertebral and epidural collections, and cord compression before plain films show anything.
- **CT** guides biopsy well and shows bone destruction.

```media
{"items": [{"kind": "image", "src": "media/spine-tb-lumbosacral-mri.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13390883/", "title": "Spinal TB at L5 and S1 on MRI", "note": "A (T1): abnormal dark marrow in L5 and S1. B (T2): inflamed areas are bright and the disc between them is involved. D: disease extends into the epidural space and narrows the canal. With the disc involved, imaging alone cannot separate TB from pyogenic infection; biopsy is needed.", "credit": "Kag Y et al., Cureus 2026;18:e111298, Figure 1. CC BY 4.0.", "w": 750, "h": 417}]}
```

### Getting a microbiological diagnosis

Imaging suggests; tissue decides. Image-guided biopsy of the affected vertebra or of a paravertebral collection should be obtained **before treatment where it can be done safely**, and sent for Xpert, culture with drug susceptibility, and histology. The reasons are the same as everywhere else in TB: species identification, and a drug susceptibility result that will matter for the next nine to twelve months.

In practice, treatment is sometimes started on strong clinical and MRI grounds while tissue is pending, especially with cord compression. That is a defensible decision; abandoning the attempt to get tissue is not.

### Treatment

- **Drug treatment is the cornerstone** and cures most spinal TB. Duration is longer than for pulmonary disease, commonly nine to twelve months, decided case by case.
- **Surgery is not routine.** It is for neurological deficit that does not improve, instability, severe or progressive deformity, and for drainage or biopsy when needed.
- **Deformity, once established, does not reverse with drugs.** This is the argument for early diagnosis, not for early surgery.

## See it in practice

```case
{"title": "Back pain and a weak leg", "start": "s1", "steps": {
 "s1": {"text": "A 41-year-old man has had mid-thoracic back pain for three months, worse at night. This week his right leg feels weak on stairs. Plain radiograph of the thoracic spine: reported as normal. What now?", "choices": [
  {"label": "Urgent MRI of the whole spine the same day", "next": "s2"},
  {"label": "Reassure: the radiograph is normal", "feedback": "Plain films need 30 to 50 per cent bone loss before they change. A normal film with a new neurological sign is not reassurance.", "correct": false},
  {"label": "Physiotherapy and review in six weeks", "feedback": "A new neurological deficit changes the timetable completely. Waiting six weeks can cost the use of the legs.", "correct": false}]},
 "s2": {"text": "MRI: destruction of T8 and T9 anteriorly, relative disc preservation, a paravertebral collection and epidural extension with cord compression. What is the next step?", "choices": [
  {"label": "Image-guided biopsy for Xpert, culture and histology, and urgent surgical opinion", "next": "s3"},
  {"label": "Start TB treatment and arrange follow-up in one month", "feedback": "Cord compression needs a surgical opinion now. And without tissue you will have no drug susceptibility for a treatment lasting up to a year.", "correct": false}]},
 "s3": {"text": "Xpert on the biopsy: MTB detected, rifampicin resistance not detected. Treatment starts; the deficit improves over weeks without surgery.", "end": "The pattern on MRI suggested TB; the biopsy proved it and secured the susceptibility result. Both mattered."}}}
```

```match
{"prompt": "Match each feature to the condition it favours.", "pairs": [["Early disc destruction", "Pyogenic spondylodiscitis"], ["Relative disc preservation with anterior body destruction", "Spinal TB"], ["Angular gibbus deformity", "Spinal TB"], ["Hours to days of fever and severe pain", "Pyogenic infection"]]}
```

## Take it away

- Spinal TB starts anteriorly in the vertebral body and spares the disc early. That pattern separates it from pyogenic infection.
- A normal plain radiograph does not exclude it; MRI is the imaging test of choice.
- Any neurological sign is an emergency and needs same-day imaging and referral.
- Get image-guided tissue before treatment wherever it is safe: species and susceptibility matter over a nine to twelve month course.
- Drugs cure the infection, but established deformity does not reverse. That is the case for early diagnosis.

## Check yourself

```reveal
[
 {"q": "Why is the disc relatively spared early in spinal TB?", "a": "The infection begins in the anterior vertebral body near the endplate and spreads beneath the anterior longitudinal ligament, rather than destroying the disc first as pyogenic organisms do."},
 {"q": "A patient with three months of back pain has a normal spinal radiograph. What does that tell you?", "a": "Very little. Plain films require substantial bone loss before they change, so they cannot exclude early spinal TB. MRI is the test that answers the question."},
 {"q": "When is surgery indicated?", "a": "For neurological deficit that does not improve, instability, severe or progressive deformity, and for drainage or biopsy. It is not routine, because drug treatment cures most cases."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Pott's disease | Any bone TB | Specifically tuberculosis of the spine |
| Cold abscess | A sterile collection | A tuberculous collection without the heat and redness of pyogenic infection |
| Gibbus | Any hunchback | A sharp angular kyphosis from anterior vertebral collapse |
| Normal radiograph | Spine is healthy | Insensitive early; MRI is needed |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Khanna K, Sabharwal S. Spinal tuberculosis: a comprehensive review for the modern spine surgeon. *Spine J* 2019. [PMID 31102727](https://pubmed.ncbi.nlm.nih.gov/31102727/) · [DOI](https://doi.org/10.1016/j.spinee.2019.05.002)
- Dunn RN, Ben Husien M. Spinal tuberculosis: review of current management. *Bone Joint J* 2018. [PMID 29629596](https://pubmed.ncbi.nlm.nih.gov/29629596/) · [DOI](https://doi.org/10.1302/0301-620X.100B4.BJJ-2017-1040.R1)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Subramanian R et al. Musculoskeletal manifestations in Tuberculosis. *Best Pract Res Clin Rheumatol* 2025. [PMID 40089429](https://pubmed.ncbi.nlm.nih.gov/40089429/) · [DOI](https://doi.org/10.1016/j.berh.2025.102057)
- Gan J et al. Surgical treatment of spinal tuberculosis: an updated review. *Eur J Med Res* 2024. [PMID 39695719](https://pubmed.ncbi.nlm.nih.gov/39695719/) · [DOI](https://doi.org/10.1186/s40001-024-02198-4) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11658241/)
- Abid W et al. Imaging of musculoskeletal tuberculosis. *Skeletal Radiol* 2024. [PMID 38231262](https://pubmed.ncbi.nlm.nih.gov/38231262/) · [DOI](https://doi.org/10.1007/s00256-023-04556-5)
