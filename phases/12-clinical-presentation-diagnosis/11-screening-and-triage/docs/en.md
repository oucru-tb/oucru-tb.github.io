# Screening and triage

> Finding disease before the person seeks care, and the arithmetic that decides whether that helps.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Learn
**Prerequisites:** 11-12
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Waiting for people to come to you with symptoms finds TB late. By the time someone presents with weeks of cough, they have been infectious for months.

Screening is the attempt to find disease before the person seeks care. It sounds obviously good, and it is not. Screening a population with low prevalence produces mostly false positives, costs a great deal, and can do harm. Whether screening helps depends entirely on **who** you screen and **with what**.

## The concept

### Screening, triage and diagnosis are three different things

| Step | Question it answers | Typical tools |
| --- | --- | --- |
| Screening | Who in this group should be tested? | Symptoms, chest radiograph, CAD software, C-reactive protein |
| Triage | Among those tested, who needs the expensive confirmatory test first? | Same tools, applied in a clinic queue |
| Diagnosis | Does this person have TB? | Xpert Ultra, culture, other confirmatory tests |

A screening test is allowed to be imprecise, because it is followed by a diagnostic test. Its job is to be sensitive, cheap and quick. Confusing a screening result with a diagnosis is the commonest error in this area.

### Subclinical disease is why symptom screening misses people

Symptom screening rests on the assumption that people with infectious TB cough. A pooled analysis of individual patient data from prevalence surveys estimated that **a substantial share of transmission comes from people who do not report symptoms**. Symptom screening alone therefore has a ceiling it cannot pass.

This is the single most important recent change in how screening is thought about: disease and symptoms are not the same thing.

```media
{"items": [{"kind": "image", "src": "media/asymptomatic-tb-spectrum.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13749079/", "title": "Where asymptomatic TB sits on the disease spectrum and how each stage is found", "note": "The middle row gives the main way each stage is detected: only people with symptoms come to care themselves. Stages 2 and 3 must be looked for actively with X-ray and testing. Movement can go either way and is not always towards worse disease.", "credit": "Wang MS et al., Front Cell Infect Microbiol 2026;16:1935260, Figure 1. CC BY 4.0.", "w": 1400, "h": 753}]}
```

### Chest radiography and computer-aided detection

Chest radiography is far more sensitive than symptom screening. Its weakness is that it needs a reader. **Computer-aided detection (CAD)** software reads the film and returns a score, and an individual patient data meta-analysis found that several CAD products performed comparably to human readers as a triage test for pulmonary TB.

Two practical points follow:

- **CAD gives a score, not a diagnosis.** You set a threshold, and that threshold trades sensitivity against the number of confirmatory tests you can afford.
- **Performance varies by population**, so a threshold taken from a paper must be checked locally.

### Who is worth screening

WHO guidance on systematic screening defines priority groups rather than whole populations. These typically include household and close contacts, people living with HIV, people in prisons, miners and others with silica exposure, and populations where prevalence is known to be very high.

The reason is arithmetic, not policy preference. At low prevalence, predictive value collapses, which lesson 11-12 covers in full.

### Does community-wide screening work?

In a very high prevalence setting, yes. A cluster-randomised trial in Cà Mau province in Viet Nam offered sputum Xpert testing to every adult, regardless of symptoms, once a year for three years. After four years, prevalence was substantially lower in intervention communities than in control communities. The trial influenced WHO guidance on systematic screening.

The qualifier matters: this was a high-prevalence setting with a well-functioning programme, and the result cannot be assumed to transfer to a low-prevalence one.

```vn
{"en": "The clearest evidence that community-wide screening can lower TB prevalence came from Viet Nam. The **ACT3 trial** in Cà Mau province offered annual sputum Xpert testing to every adult in intervention communities, regardless of symptoms, for three years. After four years, prevalence was substantially lower than in control communities, and the result fed into WHO guidance on systematic screening.\n\nTwo things are worth taking from this beyond the headline. First, the trial worked because it was done where prevalence was high and the programme could follow through on every positive result. Second, screening without symptoms only makes sense once you accept that a large share of disease is subclinical, which is what the trial's own yield demonstrated.", "vi": "Bằng chứng rõ ràng nhất cho thấy sàng lọc toàn cộng đồng có thể làm giảm prevalence lao đến từ Việt Nam. **Thử nghiệm ACT3** tại tỉnh Cà Mau đã đề nghị xét nghiệm Xpert trên đờm hằng năm cho mọi người lớn ở các cộng đồng can thiệp, bất kể triệu chứng, trong ba năm. Sau bốn năm, prevalence thấp hơn đáng kể so với các cộng đồng đối chứng, và kết quả này đã đi vào hướng dẫn của WHO về sàng lọc có hệ thống.\n\nNgoài kết quả chính, có hai điều đáng rút ra. Thứ nhất, thử nghiệm thành công vì nó được làm ở nơi prevalence cao và chương trình đủ sức theo đến cùng với mọi kết quả dương tính. Thứ hai, sàng lọc không dựa vào triệu chứng chỉ có ý nghĩa khi ta chấp nhận rằng một phần lớn bệnh là cận lâm sàng, và chính tỷ lệ phát hiện của thử nghiệm đã chứng minh điều đó."}
```

### How much good does finding one case early do

Screening is expensive, so the key question is not "how many cases were found" but "how much health does each early case bring". [Kendall and Dowdy 2025](https://doi.org/10.1016/S1473-3099%2825%2900214-2) build a framework for estimating this and apply it to population-based chest X-ray screening in a high-burden setting.

The median estimate is **2.4 disability-adjusted life years (DALYs) averted per person with TB found by screening**, uncertainty range 0.8 to 7.4. The benefit breaks down as:

| Source of benefit | DALYs averted |
| --- | --- |
| Transmission averted | 1.5 (0.4 to 5.8) |
| Post-TB sequelae averted | 0.4 (0.1 to 1.3) |
| TB mortality averted | 0.3 (0.0 to 1.2) |
| Morbidity during illness | 0.04 (0.01 to 0.10) |

The striking part: about 65% of the benefit comes from **averted transmission**, not from benefit to the person found. Screening is a public health intervention before it is a clinical one.

### Why people found by screening differ from people who present

The framework makes explicit a point often skipped. A one-off screen detects people in proportion to the **time they spend undiagnosed but detectable**. Screening therefore preferentially catches slower, longer disease courses.

That group has two opposing features:

1. They transmit to more people, because they carry disease longer.
2. They have lower mortality risk, because by the time they are unwell enough to seek care there is still a window in which routine diagnosis and treatment saves them.

So screening averts a larger-than-average share of transmission and a smaller-than-average share of deaths. Ignoring this difference misestimates the value of screening.

### Using the figure for cost-effectiveness

With a benefit per case found, it links directly to real programme costs. The authors cite three costs per case detected by mass chest X-ray: US$180 in Zimbabwe, US$963 screening elderly people in China, and US$435 per person diagnosed and started on treatment in Zambia. Dividing by 2.4 gives cost per DALY averted, and all three fall within thresholds considered highly cost-effective.

Two cautions:

- Symptom-only screening costs less per case found, but its detectable window is shorter and later, so the benefit per case is lower too. The 2.4 figure cannot be applied to every form of screening.
- The calculation assumes TB prevalence of at least 0.5% in the screened population, the WHO threshold for systematic screening. Below that, cost-effectiveness falls quickly.

## See it in practice

```case
{"title": "Choosing a CAD threshold", "start": "s1", "steps": {
 "s1": {"text": "Your programme will use CAD on chest radiographs to triage people before Xpert. The vendor suggests a threshold. What do you do with it?", "choices": [
  {"label": "Evaluate it on local data and set the threshold against your Xpert capacity", "next": "s2"},
  {"label": "Use the vendor threshold unchanged", "feedback": "CAD performance varies by population. A threshold that was right elsewhere may send far too many or far too few people for confirmatory testing here.", "correct": false},
  {"label": "Treat a high CAD score as a diagnosis of TB", "feedback": "CAD is a triage tool. Treating a score as a diagnosis means treating people who do not have TB.", "correct": false}]},
 "s2": {"text": "A lower threshold catches more disease but sends 40% of attendees for Xpert, which you cannot fund. What is the trade-off you are making?", "choices": [
  {"label": "Sensitivity against the number of confirmatory tests, and therefore against how many people get tested at all", "next": "s3"},
  {"label": "There is no trade-off; always choose the most sensitive setting", "feedback": "If the threshold exhausts your Xpert capacity in the first month, the people screened later get nothing. The trade-off is real.", "correct": false}]},
 "s3": {"text": "You pick a threshold you can sustain for a full year and audit it after three months.", "end": "A screening programme that runs for a year at a workable threshold finds more TB than one that stops in March."}}}
```

```match
{"prompt": "Match each step to the question it answers.", "pairs": [["Screening", "Who in this group should be tested?"], ["Triage", "Who gets the confirmatory test first?"], ["Diagnosis", "Does this person have TB?"], ["CAD score", "A number, not a verdict"]]}
```

## Take it away

- Screening, triage and diagnosis answer different questions; a screening result is never a diagnosis.
- A substantial share of transmission comes from people who do not report symptoms, which caps what symptom screening can achieve.
- CAD on chest radiography performed comparably to human readers as a triage test in an individual patient data meta-analysis.
- CAD gives a score; you choose the threshold, and that choice trades sensitivity against confirmatory testing capacity.
- Community-wide screening lowered prevalence in a high-burden trial setting; that result does not transfer automatically to low-prevalence settings.
- About two thirds of the benefit of screening comes from averted transmission, not from benefit to the person found.

## Check yourself

```reveal
[
 {"q": "Why can symptom screening never find all infectious TB?", "a": "Because a substantial share of transmission comes from people with subclinical disease who do not report symptoms. No symptom questionnaire can find someone who has no symptoms."},
 {"q": "What exactly does a CAD score tell you?", "a": "How radiographically suspicious the film is, on the scale the product was trained on. It is a triage number that you convert into an action by setting a threshold."},
 {"q": "Why does WHO define priority groups rather than recommending universal screening?", "a": "Because predictive value depends on prevalence. In a low-prevalence group, most positive screens are false, and the cost and harm outweigh the benefit."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Screening | Diagnosis | A step that decides who gets tested |
| Triage test | A cheaper diagnostic test | A test that orders the queue for the confirmatory test |
| Subclinical TB | Early or mild TB | Disease without reported symptoms, which can still transmit |
| CAD threshold | A fixed property of the software | A choice you make, and must check locally |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 2: screening, systematic screening for tuberculosis disease. 2021. [WHO](https://www.who.int/publications/i/item/9789240022676)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Tavaziva G et al. Chest X-ray analysis with deep learning-based software as a triage test for pulmonary tuberculosis: an individual patient data meta-analysis of diagnostic accuracy. *Clin Infect Dis* 2022. [PMID 34286831](https://pubmed.ncbi.nlm.nih.gov/34286831/) · [DOI](https://doi.org/10.1093/cid/ciab639)
- Emery JC et al. Estimating the contribution of subclinical tuberculosis disease to transmission: an individual patient data analysis from prevalence surveys. *eLife* 2023. [PMID 38109277](https://pubmed.ncbi.nlm.nih.gov/38109277/) · [DOI](https://doi.org/10.7554/eLife.82469)
- Kendall EA, Dowdy DW. The health impact of identifying a person with tuberculosis through systematic screening. *Lancet Infect Dis* 2025. [PMID 40409325](https://pubmed.ncbi.nlm.nih.gov/40409325/) · [DOI](https://doi.org/10.1016/S1473-3099%2825%2900214-2) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12354030/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Walzl G et al. Advances in tuberculosis diagnostics and biomarkers, 2020-26: scientific evidence, recommendations, gaps, and developmental priorities. *Lancet Microbe* 2026. [PMID 42526490](https://pubmed.ncbi.nlm.nih.gov/42526490/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101435)
- Burua A et al. Sensitivity of chest X-ray from community screening: a meta-reanalysis of TB prevalence survey data. *Int J Tuberc Lung Dis* 2026. [PMID 42665896](https://pubmed.ncbi.nlm.nih.gov/42665896/) · [DOI](https://doi.org/10.5588/ijtld.25.0744)
