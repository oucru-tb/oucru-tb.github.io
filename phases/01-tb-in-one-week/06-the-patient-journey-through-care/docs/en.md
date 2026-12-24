# The patient journey through care

> Every week lost between first cough and first dose is a week of transmission and damage.

**Phase:** 01 TB in one week
**Type:** Learn
**Prerequisites:** 01-05
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A bioinformatician designs a faster resistance test; a clinician sees patients only once they are referred; a microbiologist sees only the sample. Each sees one part of the journey. Most deaths and transmission happen in the parts nobody watches: before diagnosis, and after people drop out of care.

## The concept

```order
{"prompt": "Put the steps of the care cascade in order.", "items": ["Symptoms or a positive screen", "Seeks care, often first at a pharmacy or private clinic", "Tested with a rapid molecular test", "Diagnosis notified to the programme", "Starts treatment", "Completes treatment and is followed up", "Outcome recorded (cured, completed, failed, died, lost to follow-up)"], "explain": "People are lost at every step. Delays before diagnosis are often weeks to months."}
```

**Delays** are split into *patient delay* (symptoms to first visit) and *health-system delay* (first visit to treatment). Multiple visits to providers who do not test for TB are common.

**WHO treatment outcomes** (definitions revised in 2021):

| Outcome | Meaning, simplified |
| --- | --- |
| Cured | Bacteriologically confirmed TB, treatment completed, with evidence of response |
| Treatment completed | Completed without enough evidence to call it cured |
| Treatment failed | Regimen had to be stopped or changed because of no response or adverse events, per definitions |
| Died | Died for any reason before or during treatment |
| Lost to follow-up | Did not start, or interrupted treatment for 2 consecutive months or more |
| Not evaluated | No outcome assigned, for example transferred out |

Treatment success = cured + treatment completed.

```media
{"items": [{"kind": "image", "src": "media/india-care-cascade.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5079571/", "title": "The TB care cascade in India, 2013: from 2.70 million people with TB to 1.05 million with recurrence-free survival", "note": "Each bar is the number of people left after a step. Only 39% completed the cascade. The largest single loss is the first one: people who never reached a facility that could test for TB.", "credit": "Subbaraman R et al., PLoS Med 2016;13:e1002149, Figure 7. CC BY 4.0.", "w": 1400, "h": 789}]}
```

### What actually delays a patient, measured

A 2026 meta-analysis of 42 studies and **492,448 patients** quantified which factors are associated with patient delay, meaning the interval between symptom onset and first contact with health services.

**Associated with delay:**

| Factor | Odds ratio (95% CI) |
| --- | --- |
| Poor TB knowledge | 2.09 (1.61 to 2.71) |
| Stigma | 1.87 (1.48 to 2.36) |
| Place of residence | 1.66 (1.44 to 1.92) |
| Alcohol use | 1.43 (1.29 to 1.59) |
| Educational level | 1.37 (1.007 to 1.76) |
| Time of presentation to a health facility | 1.34 (1.03 to 1.74) |
| TB classification | 1.31 (1.15 to 1.49) |
| Occupation | 1.20 (1.10 to 1.30) |

**Not associated with delay:** age, sex, marital status, body mass index, insurance status, smoking, knowing someone with TB, and **distance to health services**.

Two results deserve attention because they overturn common assumptions.

First, **distance did not predict delay**, and neither did insurance. Programmes often treat physical access as the main barrier. In this evidence it is not. The two strongest predictors, poor knowledge and stigma, are both about what the person believes rather than what they can reach.

Second, **diabetes (OR 0.62) and HIV infection (OR 0.80) were associated with less delay**, not more. The most plausible explanation is that these patients are already in regular contact with health services, so symptoms are noticed sooner.

The authors' conclusion follows directly: delay is reduced by health education, a functioning service pathway and early screening, not by moving clinics closer.

*Source: Liu Y et al. Factors associated with tuberculosis patient delay: a meta-analysis. 2026. [PMID 42523815](https://pubmed.ncbi.nlm.nih.gov/42523815/)*

### The care cascade points to the step that needs fixing

A care cascade shows how many people remain after each step, from falling ill to being alive without recurrence. Most TB programmes routinely record only two steps: starting treatment and completing it. The earlier steps have to be estimated from other data ([Faust 2023](https://doi.org/10.1016/S1473-3099%2823%2900375-4)).

Two examples show that the weakest step differs between countries ([Faust 2023](https://doi.org/10.1016/S1473-3099%2823%2900375-4)):

- **Zambia, 2018:** 73.1% of all losses happened before the person was tested. The priority is active case finding and more places to give a sample.
- **Madagascar, 2017:** 47.5% of all losses happened after the person reached a facility but before diagnosis. The priority is a more sensitive test and a fuller diagnostic work-up.

Three common reasons for losing people between diagnosis and treatment are transfer between facilities without a shared identifier, contact details that cannot be read, and paper registers. Laboratory and clinic staff can improve all three directly. Lesson 14-02 explains how to build and read a cascade.

### How diagnostic delay connects to treatment outcomes

The care cascade is not only a descriptive diagram. A prospective multi-country cohort measured the link between the length of the patient journey and the outcome directly. It enrolled 1,438 people aged 15 and over with pulmonary tuberculosis who started treatment between September 2022 and April 2024 at five TB/HIV clinics in Malawi, Mozambique, South Africa, Zambia and Zimbabwe ([Wüthrich et al 2026](https://doi.org/10.1186/s40249-026-01517-7)).

The median time from the first symptom to diagnosis was 41 days, interquartile range 19 to 80 days. About half the patients, 684 or 48 percent, had no healthcare visit at all before diagnosis; the rest most often attended a primary healthcare clinic or a public hospital first.

The associations with outcome are quantified. Each additional 41 days of delay carried an odds ratio for death of 1.06 (95% CI 1.03 to 1.08) and for loss to follow-up of 1.08 (1.06 to 1.10). More striking, each additional visit before diagnosis carried an odds ratio for death of 1.49 (1.20 to 1.85). Longer delays also went with lower quality of life.

The figure on prior visits is worth pausing on. A patient who has attended several times without a diagnosis has not merely lost time: each missed opportunity marks either more advanced disease or an atypical presentation. This is an observational study, so the figures describe associations rather than proving causation.

## See it in practice

```case
{"title": "Where was time lost?", "start": "s1", "steps": {
 "s1": {"text": "Mr. A, 45, a fisherman, coughs for 3 weeks. He buys cough syrup and antibiotics at a pharmacy. After 2 more weeks he sees a private doctor who prescribes another antibiotic. What should have happened at the private visit?", "choices": [
  {"label": "Another week of antibiotics, then review", "feedback": "Repeated antibiotic courses are a common cause of delay. Fluoroquinolones can also mask TB and select resistance.", "correct": false},
  {"label": "Sputum for a rapid molecular test, or referral to a site that does it", "next": "s2"}]},
 "s2": {"text": "Xpert detects MTB, rifampicin resistance not detected. He starts treatment. At month 2 he feels well and returns to sea for 10 weeks without his drugs. How is this recorded if he does not return?", "choices": [
  {"label": "Treatment failed", "feedback": "Failure relates to lack of response. Interruption of 2 months or more is a different outcome.", "correct": false},
  {"label": "Lost to follow-up", "next": "s3"}]},
 "s3": {"text": "Correct. A community health worker could have arranged a supply for the trip or video-supported treatment. Person-centred support reduces loss to follow-up.", "end": "Delays and loss to follow-up are system problems, not just patient choices."}}}
```

```vn
{"en": "**Viet Nam has already made the change that many countries are still debating.** Decision 162/QĐ-BYT instructs laboratories to **use a rapid molecular test (Xpert MTB/RIF, Xpert Ultra, Truenat or a moderate-complexity NAAT) in place of direct smear microscopy as the initial test**, following WHO and the National TB Programme. Smear is kept, but mainly for monitoring treatment.\n\nTwo other rules shape the journey here. A person counts as a TB suspect through any one of three doors, not only symptoms: clinical symptoms, a risk condition, or an abnormal chest X-ray. And **treatment must be directly observed, daily, for every patient**, not only for selected ones. When you map a patient's path through care in Viet Nam, those are the fixed points.", "vi": "**Việt Nam đã thực hiện thay đổi mà nhiều nước còn đang tranh luận.** Quyết định 162/QĐ-BYT hướng dẫn **ưu tiên dùng xét nghiệm sinh học phân tử phát hiện lao nhanh (Xpert MTB/RIF, Xpert Ultra, Truenat hoặc NAAT độ phức tạp vừa) thay cho nhuộm soi trực tiếp làm xét nghiệm ban đầu**, theo định hướng của WHO và Chương trình Chống lao quốc gia. Nhuộm soi vẫn được giữ, nhưng chủ yếu để theo dõi điều trị.\n\nHai quy định khác định hình hành trình người bệnh tại Việt Nam. Một người được coi là nghi mắc lao qua bất kỳ cửa nào trong ba cửa, không chỉ triệu chứng: triệu chứng lâm sàng, tình trạng bệnh lý hoặc yếu tố nguy cơ, hoặc hình ảnh bất thường nghi lao trên Xquang ngực. Và **điều trị phải được kiểm soát trực tiếp, hằng ngày, với mọi người bệnh lao**, chứ không chỉ với một số đối tượng chọn lọc. Khi vẽ lại hành trình chăm sóc của người bệnh tại Việt Nam, đó là những mốc cố định."}
```

## Take it away

- Losses happen before diagnosis, between diagnosis and treatment, and during treatment.
- Repeated non-TB antibiotic courses are a common cause of delay.
- Learn the WHO outcome definitions: they are how programmes measure success.
- Support that fits people's lives prevents loss to follow-up.
- The step that loses the most people differs between settings, so look at local data before choosing an intervention.
- Each visit before diagnosis carried an odds ratio for death of 1.49, so the number of missed encounters is an indicator worth tracking.

## Check yourself

```reveal
[
 {"q": "What is the difference between patient delay and health-system delay?", "a": "Patient delay: symptom onset to first contact with any provider. Health-system delay: first contact to start of treatment."},
 {"q": "Which two outcomes make up treatment success?", "a": "Cured and treatment completed."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Care cascade | The treatment period | All steps from disease to successful outcome, with losses at each |
| Lost to follow-up | The patient refused | Not starting, or interrupting treatment for 2 months or more, for any reason |
| Treatment success | Cure | Cured plus treatment completed |

## Further reading

- WHO. Definitions and reporting framework for tuberculosis. 2021 update. [WHO](https://www.who.int/publications/i/item/9789241505345)
- Subbaraman R et al. The tuberculosis cascade of care in India's public sector. *PLoS Med* 2016. [PMID 27780217](https://pubmed.ncbi.nlm.nih.gov/27780217/) · [DOI](https://doi.org/10.1371/journal.pmed.1002149)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Faust L et al. Improving measurement of tuberculosis care cascades to enhance people-centred care. *Lancet Infect Dis* 2023. [PMID 37652066](https://pubmed.ncbi.nlm.nih.gov/37652066/) · [DOI](https://doi.org/10.1016/S1473-3099%2823%2900375-4)
- Wüthrich L et al. Diagnostic delays and patient journeys through the tuberculosis care cascade and associations with treatment outcomes. *Infect Dis Poverty* 2026. [PMID 43229348](https://pubmed.ncbi.nlm.nih.gov/43229348/) · [DOI](https://doi.org/10.1186/s40249-026-01517-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13894586/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Liu Y et al. Factors associated with tuberculosis patient delay: a meta-analysis. *Front Public Health* 2026. [PMID 42523815](https://pubmed.ncbi.nlm.nih.gov/42523815/) · [DOI](https://doi.org/10.3389/fpubh.2026.1832410) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13407767/)
