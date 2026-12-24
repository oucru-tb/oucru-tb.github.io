# Principles of TB treatment

> Every rule defends against one fact: the resistant mutants are already there.

**Phase:** 13 Treatment and care
**Type:** Learn
**Prerequisites:** 05-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every rule in TB treatment looks arbitrary until you know what it is defending against. Why several drugs? Why so long? Why never add a single drug to a failing regimen? Why does stopping early matter so much?

There is one answer underneath all of them: **the bacterial population is not uniform, and resistant mutants are already there before you give the first dose.**

## The concept

### Mutants exist before treatment starts

Resistance to a TB drug arises by spontaneous chromosomal mutation. The rate is roughly one in 10⁶ to 10⁸ cell divisions, depending on the drug. A cavity can hold 10⁸ or more organisms.

Multiply those together and the conclusion is unavoidable: in a large lesion, **mutants resistant to any single drug are already present on day one.** You do not create them; you select them.

This gives the first principle.

> **Never treat with one drug. Never add a single drug to a failing regimen.**

Because mutations to different drugs are independent events, the chance of an organism being resistant to two drugs at once is the product of two small numbers, which is vanishingly small. Combination therapy works by arithmetic.

### Bacterial subpopulations explain the duration

Not every organism is metabolically the same. A useful teaching model divides them into:

| Population | Where | Which drugs act |
| --- | --- | --- |
| Rapidly growing, extracellular | Cavity walls, high oxygen | Isoniazid above all; rifampicin |
| Slow or intermittently growing | Caseous material, variable pH | Rifampicin, with its ability to hit sudden bursts of metabolism |
| Acidic, intracellular | Inside macrophages | Pyrazinamide |
| Dormant, non-replicating | Various | Almost nothing acts reliably |

Two distinct jobs follow:

- **Killing**, which happens fast and makes the person non-infectious and clinically better within weeks. Isoniazid does most of this.
- **Sterilising**, which means eliminating the slow and intermittently dividing organisms that cause relapse if they survive. Rifampicin and pyrazinamide do this.

**Feeling better is not the same as being cured.** The gap between symptomatic improvement at two weeks and sterilisation at months is the entire reason treatment lasts as long as it does, and the entire reason people stop early.

```media
{"items": [{"kind": "image", "src": "media/resistance-tolerance-lesion.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13783125/", "title": "Four groups of factors that reduce bacterial killing", "note": "Compare the two upper boxes. Resistance is heritable and raises the minimum inhibitory concentration. Tolerance only slows killing and leaves that concentration unchanged. The lower left box lists mechanisms that still need testing.", "credit": "Zhang L et al., Front Microbiol 2026;17:1963558, Figure 2. CC BY 4.0.", "w": 1400, "h": 1004}]}
```

### Why the phases exist

The standard structure, an intensive phase followed by a continuation phase, reflects this. The intensive phase kills the large rapidly dividing population quickly and protects the companion drugs from resistance. The continuation phase finishes the sterilising work on the small residual population.

### The three things that produce resistance

1. **Monotherapy**, including the hidden kind: adding one drug to a failing regimen, or a regimen in which only one drug is actually effective because the others are already resisted.
2. **Interrupted or irregular treatment**, which repeatedly exposes the population to sub-killing conditions.
3. **Inadequate drug concentrations**, from wrong doses, malabsorption or interactions.

Every operational rule in a TB programme, fixed-dose combinations, supervision, free drugs, adherence support, is built to prevent one of these three.

### What the clinician actually has to get right

- An effective regimen, chosen on the susceptibility result where one exists.
- Enough drugs in it that no single resistance mutation can defeat it.
- Long enough to sterilise, not just to relieve symptoms.
- Taken, which is a separate problem from being prescribed.

This lesson gives no doses or regimens. Those are in lessons 13-02 onwards and in current national and WHO guidance.

### Why six months, and why six months is too long for most people

The standard duration was not chosen for the average patient but for the most severe one. [Dartois et al. 2025](https://doi.org/10.1038/s41591-025-03742-3) show this with historical data on relapse by duration of treatment.

In those studies, more than 80% of patients were cured by 3 months of combination therapy. For the rest, relapse fell below 5% only beyond 5 months. Even at 9 months, 1 to 2% still relapsed.

From this the authors describe three strata:

| Group | Share | Features |
| --- | --- | --- |
| Easy to treat | About 80% | Limited disease, thin-walled cavities, low sputum burden |
| Hard to treat | 15 to 18% | Large thick-walled cavities still holding caseum |
| Extremely hard to treat | 1 to 2% | Relapse despite prolonged treatment |

In other words, **the six-month regimen is a compromise: overtreating most to cure a few.** That is reasonable for a programme that needs simplicity, and it is also why every attempt at shortening hits the same obstacle.

### Why three trials of four-month treatment failed

Three phase 3 trials added a fluoroquinolone to standard treatment to shorten it to four months. None demonstrated non-inferiority across all participants.

But reanalysis of individual patient data showed the four-month regimens were **non-inferior in those with minimal disease** and **clearly inferior in those with extensive cavitary disease**. The failure was one of lumping all patients together, not of the idea of shortening.

The PredictTB trial, with repeated PET-CT, showed that relapse in people treated for four months occurred at the baseline cavities, particularly thick-walled ones still containing caseum.

### Why cavities are so hard to treat

The caseum inside a cavity has no blood supply. Drug reaches it only by passive equilibration, which for highly protein-bound drugs takes weeks. In that environment bacteria are non-replicating and very hard to kill.

The second consequence is worse: if only one drug in the regimen reaches adequate concentration in the cavity, then at that site the person is effectively on **monotherapy**, whatever the chart says. This is one mechanism by which resistance emerges during treatment.

Bedaquiline has a very long terminal half-life compared with its companions, so after treatment ends it is left alone for weeks to months. That is monotherapy in time rather than in space.

### The direction: stratifying patients

The authors argue the practical next step is not one new regimen for everyone but telling easy-to-treat from hard-to-treat disease at the start. A composite signature has been proposed to identify cavitary disease without a chest X-ray: HIV status, sex, body mass index and smear grade. All are collectable anywhere.

One safety principle goes with it: a stratification algorithm should be **biased towards longer treatment for borderline patients**, because the cost of undertreating is relapse and onward transmission.

## See it in practice

```calc
mono
```

```case
{"title": "A regimen that is failing", "start": "s1", "steps": {
 "s1": {"text": "A man on a four-drug regimen is still culture-positive at month 4. His isolate is resistant to isoniazid and rifampicin. A colleague suggests adding one new drug. What do you say?", "choices": [
  {"label": "No: adding one drug to a failing regimen is functional monotherapy and will select resistance to the new drug too", "next": "s2"},
  {"label": "Yes: any extra drug helps", "feedback": "If the existing regimen is not working, the new drug is effectively alone against the population. You will lose it within weeks.", "correct": false},
  {"label": "Extend the current regimen by three months", "feedback": "Time does not fix a regimen the organism is resistant to. The composition has to change.", "correct": false}]},
 "s2": {"text": "What should happen instead?", "choices": [
  {"label": "Build a new regimen with several drugs likely to be effective, based on the susceptibility result and treatment history", "next": "s3"},
  {"label": "Stop treatment and wait for more results", "feedback": "He has active disease. Stopping while waiting lets the disease progress and lets him transmit.", "correct": false}]},
 "s3": {"text": "A regimen is built on the susceptibility result, and he converts to culture-negative.", "end": "The rule is not a ritual. One drug added alone is one drug lost."}}}
```

```match
{"prompt": "Match each bacterial population to the drug that acts on it.", "pairs": [["Rapidly growing, extracellular", "Isoniazid"], ["Acidic, intracellular", "Pyrazinamide"], ["Slow, intermittently growing", "Rifampicin"], ["Dormant, non-replicating", "Almost nothing acts reliably"]]}
```

```vn
{"en": "**The national guideline states the principles in a form you can check a prescription against.** Decision 162/QĐ-BYT requires:\n\n- **Right drug, right dose, regularly, long enough**, in combination.\n- At least **three drugs** in the intensive phase and at least **two** in the continuation phase for drug-susceptible TB.\n- **Daily dosing**, under direct observation, for every patient. Second-line treatment is given six days a week.\n- Dose by **body weight**, and re-weigh the patient at each monthly visit so that the dose follows the weight.\n\nThe guideline also states the rule that costs most when it is broken: **never add a single drug to a failing regimen**. In a system where DOT is universal, an apparently failing regimen is more often the wrong regimen than a non-adherent patient, so the response is to retest for resistance, not to patch the prescription.", "vi": "**Hướng dẫn quốc gia phát biểu các nguyên tắc dưới dạng có thể dùng để đối chiếu với một đơn thuốc.** Quyết định 162/QĐ-BYT yêu cầu:\n\n- **Dùng đúng thuốc, đủ liều, đều đặn, đủ thời gian**, và phải phối hợp thuốc.\n- Ít nhất **03 loại thuốc** trong giai đoạn tấn công và ít nhất **02 loại** trong giai đoạn duy trì với lao nhạy cảm thuốc.\n- **Dùng thuốc hằng ngày**, có kiểm soát trực tiếp, với mọi người bệnh. Thuốc hàng hai dùng 06 ngày mỗi tuần.\n- Tính liều theo **cân nặng**, và cân lại người bệnh mỗi lần tái khám hằng tháng để liều thuốc đi theo cân nặng.\n\nHướng dẫn cũng nêu nguyên tắc mà vi phạm nó sẽ phải trả giá đắt nhất: **không bao giờ thêm một thuốc đơn lẻ vào phác đồ đang thất bại**. Trong một hệ thống mà DOT áp dụng cho mọi người bệnh, một phác đồ có vẻ thất bại thường là phác đồ sai hơn là do người bệnh không tuân thủ, nên cách xử trí là làm lại xét nghiệm kháng thuốc, chứ không phải vá víu đơn thuốc."}
```

## Take it away

- Resistant mutants exist before treatment begins; combination therapy prevents their selection.
- Never add a single drug to a failing regimen: that is monotherapy by another name.
- Killing relieves symptoms in weeks; sterilising prevents relapse and takes months.
- The phases of treatment correspond to those two jobs.
- Resistance is produced by monotherapy, interrupted treatment, and inadequate concentrations.
- The six-month regimen is a compromise: overtreating most people to cure the minority with cavitary disease.

## Check yourself

```reveal
[
 {"q": "Why does combination therapy prevent resistance?", "a": "Mutations to different drugs are independent events. The probability of an organism carrying resistance to two drugs at once is the product of two very small numbers, so no pre-existing mutant survives the combination."},
 {"q": "Why does treatment last months when people feel better in weeks?", "a": "Early improvement reflects killing of the large, rapidly dividing population. Relapse comes from slow and intermittently dividing organisms, and eliminating those is the sterilising work that takes months."},
 {"q": "A patient has missed treatment repeatedly. Why does that select resistance?", "a": "Each interruption exposes the population to drug concentrations below the killing threshold, which is the condition under which resistant organisms have an advantage."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Bactericidal activity | Cure | Rapid killing, which relieves symptoms and reduces infectiousness |
| Sterilising activity | Disinfection | Eliminating the slow-growing organisms that would otherwise cause relapse |
| Functional monotherapy | Giving one drug | A regimen in which only one drug is actually effective |
| Intensive phase | The important part | The phase that kills fast and protects companion drugs |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Mitchison DA. The action of antituberculosis drugs in short-course chemotherapy. *Tubercle* 1985. [PMID 3931319](https://pubmed.ncbi.nlm.nih.gov/3931319/) · [DOI](https://doi.org/10.1016/0041-3879(85)90040-6)
- Dorman SE et al. Four-month rifapentine regimens with or without moxifloxacin for tuberculosis (Study 31/A5349). *N Engl J Med* 2021. [PMID 33951360](https://pubmed.ncbi.nlm.nih.gov/33951360/) · [DOI](https://doi.org/10.1056/NEJMoa2033400)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Dartois VA et al. Strategies for shortening tuberculosis therapy. *Nat Med* 2025. [PMID 40514466](https://pubmed.ncbi.nlm.nih.gov/40514466/) · [DOI](https://doi.org/10.1038/s41591-025-03742-3) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12278330/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Waller NJE, Rhee KY. From Empirical Discovery to Targeted Therapy: The Evolution of Tuberculosis Treatment. *Cold Spring Harb Perspect Med* 2026. [PMID 42045064](https://pubmed.ncbi.nlm.nih.gov/42045064/) · [DOI](https://doi.org/10.1101/cshperspect.a041821) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13224853/)
- Centis R et al. Update on Tuberculosis Treatment and Drug Regimens. *Cold Spring Harb Perspect Med* 2026. [PMID 41912288](https://pubmed.ncbi.nlm.nih.gov/41912288/) · [DOI](https://doi.org/10.1101/cshperspect.a041826) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13138320/)
