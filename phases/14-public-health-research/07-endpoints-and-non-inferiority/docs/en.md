# Endpoints and non-inferiority

> The single most consequential design choice, and how it is misread.

**Phase:** 14 Public health and research
**Type:** Learn
**Prerequisites:** 14-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A trial's conclusion is only as good as what it counted. **The endpoint is the single most consequential design choice**, and in tuberculosis it is unusually difficult, for two reasons.

The outcome takes months to years to appear, and the disease has no sharp boundary between present and absent.

## The concept

### Non-inferiority, and why tuberculosis trials use it

A **superiority** trial asks whether a new treatment is better. A **non-inferiority** trial asks whether it is not worse by more than a pre-specified amount, the **non-inferiority margin**.

Most new tuberculosis regimens are tested for non-inferiority because the existing regimen already cures most patients. The gain being sought is shorter duration, better safety or fewer pills, not a higher cure rate (lesson 13-04).

Three consequences follow, and they are where such trials are misread:

- **The margin is a judgement, not a statistic.** A margin of 6.6 percentage points says that losing up to 6.6 points of efficacy is an acceptable price for whatever the new regimen offers. Whether it is acceptable is a value judgement that the confidence interval cannot settle.
- **"Non-inferior" does not mean "equal".** The point estimate may be worse; the claim is only that the confidence interval excludes a difference larger than the margin.
- **Sloppiness favours the new regimen.** In a superiority trial, poor follow-up and misclassification push the result towards no difference, which is conservative. In a non-inferiority trial, the same sloppiness pushes towards the conclusion the trial wants. This is why the laboratory quality clause of lesson 14-06 matters so much.

```media
{"items": [{"kind": "image", "src": "media/non-inferiority-outcomes.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3113981/", "title": "Five possible results of a non-inferiority trial", "note": "The dashed line is the non-inferiority margin and the solid line is no difference. Look only at the left end of the interval: if it does not cross the dashed line, the drug is non-inferior. Note the fourth row: a new drug can be non-inferior and still truly worse.", "credit": "Schumi J and Wittes JT, Trials 2011;12:106, Figure 2. CC BY 2.0.", "w": 600, "h": 384}]}
```

### Worked example: reading TB-PRACTECAL

TB-PRACTECAL compared 24 weeks of BPaLM with 9 to 20 months of standard care, with a non-inferiority margin of 12 percentage points ([Nyang'wa 2022](https://doi.org/10.1056/nejmoa2117166)). The primary endpoint was a composite unfavourable outcome: death, failure, treatment discontinuation, loss to follow-up or recurrence.

| Analysis population | BPaLM | Standard care | Risk difference (96.6% confidence interval) |
| --- | --- | --- | --- |
| Modified intention-to-treat | 11% | 48% | −37 points (−53 to −22) |
| Per-protocol | 4% | 12% | −9 points (−22 to 4) |

Both analyses meet the non-inferiority criterion. But the two figures are far apart, and the reason lies in the **components of the composite**. Most unfavourable outcomes in the standard group were **early treatment discontinuations** (28 people, 17 of them for adverse events), not microbiological failure.

The accurate reading is that BPaLM did better mainly because patients could tolerate and complete it. Evidence of stronger bacterial killing is much weaker. The authors also note that the open-label design may have influenced decisions to stop treatment.

Two other details help in reading the paper:

- **The 96.6% confidence interval**, not 95%, allows for multiple comparisons and an adaptive design.
- **Enrolment stopped early for benefit.** Trials stopped early tend to overestimate the benefit.

### What counts as a case

Vaccine efficacy trials traditionally use **bacteriologically confirmed symptomatic tuberculosis** as the primary endpoint, detected by symptom-triggered case finding ([White 2025](https://doi.org/10.1016/S2213-2600%2825%2900164-X), [Ruhwald 2026](https://doi.org/10.1016/j.langlo.2026.104079)).

That creates a problem of scale. **The incidence of symptomatic tuberculosis is relatively low, which makes licensure trials large, long and expensive** ([White 2025](https://doi.org/10.1016/S2213-2600%2825%2900164-X)). Symptom-triggered detection also **captures only a subset of bacteriologically confirmed disease and can miss cases occurring between scheduled visits or outside trial procedures**, which slows endpoint accrual and complicates interpretation ([Ruhwald 2026](https://doi.org/10.1016/j.langlo.2026.104079)).

New data suggest **bacteriologically confirmed asymptomatic tuberculosis may occur more frequently than symptomatic disease** ([White 2025](https://doi.org/10.1016/S2213-2600%2825%2900164-X)). This is the subclinical disease of lesson 14-04 seen from inside a trial.

If vaccines have efficacy against asymptomatic disease, then **including it in the primary endpoint would make licensure trials smaller or shorter** ([White 2025](https://doi.org/10.1016/S2213-2600%2825%2900164-X)). The authors simulate endpoint accrual, summarise anonymous feedback from regulators and policymakers on what they would need to know to consider the proposal, and conclude that **research studies are needed before asymptomatic disease can be included**; if that work succeeds, vaccine development could become cheaper and faster ([White 2025](https://doi.org/10.1016/S2213-2600%2825%2900164-X)).

The careful framing is the point. Changing an endpoint changes what a licence means. A regulator has to be satisfied that preventing asymptomatic disease is a benefit worth licensing a vaccine for.

### Symptom-agnostic screening

The second route to the same problem is to keep the endpoint but change how cases are found. **Symptom-agnostic screening** detects cases regardless of symptoms, and is now feasible because of **near point-of-care molecular assays using sputum and non-sputum specimens, portable chest radiography with computer-aided detection, and digital tools for decentralised monitoring** ([Ruhwald 2026](https://doi.org/10.1016/j.langlo.2026.104079)). A 2026 WHO policy recommending near point-of-care molecular diagnostics makes these approaches more relevant still ([Ruhwald 2026](https://doi.org/10.1016/j.langlo.2026.104079)).

A proposed framework integrates symptom-agnostic screening into vaccine efficacy trials, with a worked example using parameters from the placebo arm of the **M72/AS01E** phase 2b trial, illustrating the effect on endpoint detection and on the **case-verification burden** ([Ruhwald 2026](https://doi.org/10.1016/j.langlo.2026.104079)).

That last term names the cost. Screening everyone regardless of symptoms finds more candidate cases, each of which must be verified, so the trial trades statistical power against laboratory and clinical workload.

```media
{"items": [{"kind": "image", "src": "media/endpoint-specificity-bias.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13016917/", "title": "A less specific endpoint makes the difference between two vaccines look smaller", "note": "A made-up example. With 100% specificity the new vaccine carries twice the risk. At 90% specificity, false positives (FP) are added to both arms and the ratio falls to 1.33. Wider screening finds more cases, but they must be verified carefully.", "credit": "Grint DJ et al., Int J Epidemiol 2026;55:dyag034, Figure 1. CC BY 4.0.", "w": 750, "h": 408}]}
```

### Biomarkers as endpoints, and why they are not ready

The ideal would be a biomarker that predicts outcome in weeks instead of culture results at 18 months. A systematic review of **41 studies, 5,884 trial participants and 678 novel biomarkers** evaluated candidates against **WHO Target Product Profile** standards ([McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306)).

| Finding | Detail |
| --- | --- |
| Biomarkers meeting the minimum WHO threshold for a **baseline patient stratification tool** (sensitivity 90%, specificity 70%) | **9**, including one for disease recurrence |
| **On-treatment** biomarkers reaching WHO standards for long-term treatment outcomes | **None**, mainly because of biases in sampling strategies |

Nine out of 678 reach a baseline stratification threshold, and nothing reaches the on-treatment standard. The review's conclusion is that evaluating and disseminating promising biomarkers is a priority, and that using the Target Product Profile standards lets researchers run effective validation studies and design better trials ([McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306)).

The failure mode named, **biases in sampling strategies**, is worth remembering: the markers may be fine, and the studies measuring them at the wrong times in the wrong patients.

## See it in practice

A regimen trial reports non-inferiority with a margin of 6.6 percentage points, and 12% of participants were lost to follow-up.

The loss to follow-up is the problem, not the margin. In a non-inferiority trial, missing outcomes blur the difference between arms, which is exactly the direction that supports the non-inferiority claim. The analysis should show that the conclusion holds under plausible assumptions about the missing participants, and if it does not, the trial has not established non-inferiority.

## Take it away

- Non-inferiority margins are value judgements, "non-inferior" does not mean "equal", and poor conduct biases such trials towards their desired conclusion.
- Vaccine licensure trials use bacteriologically confirmed symptomatic disease, which is uncommon enough to make trials large, long and expensive.
- Asymptomatic bacteriologically confirmed disease may be more frequent, and including it in the endpoint could shrink trials, but research and regulator agreement are needed first.
- Symptom-agnostic screening, using near point-of-care molecular tests and computer-aided chest radiography, speeds endpoint accrual at the cost of case-verification burden.
- Of 678 biomarkers in 41 studies, 9 met the WHO threshold for baseline stratification and none met it for on-treatment prediction of long-term outcome.

## Check yourself

```quiz
[
 {"q": "Why does poor trial conduct favour the new arm in a non-inferiority trial?", "options": ["It does not; the effect is as in superiority trials", "Errors blur differences, so the arms look similar", "Errors automatically widen the non-inferiority margin", "Errors raise the cure rate in the new arm alone"], "answer": 1, "explain": "In a superiority trial the same sloppiness is conservative; here it is not. These errors include loss to follow-up and misclassification."},
 {"q": "Why might including asymptomatic tuberculosis in the primary endpoint help vaccine trials?", "options": ["It is easier to diagnose than symptomatic TB", "It may be more common, so trials can be smaller", "It removes the need to have a control arm", "Regulators have already accepted this endpoint"], "answer": 1, "explain": "Research is still needed, and regulators must agree that preventing it is a benefit worth licensing for."},
 {"q": "What is the cost of symptom-agnostic screening in a trial?", "options": ["Lower power, because there are fewer cases", "More work, because more cases need verifying", "Loss of blinding, because results are known", "Fewer participants, because sampling is tiring"], "answer": 1, "explain": "The trial trades statistical power against laboratory and clinical workload."},
 {"q": "What did the systematic review of 678 biomarkers conclude?", "options": ["Most of them are ready for use in trials", "9 passed at baseline, none during treatment", "All of them failed for every purpose assessed", "Only culture met the threshold for both uses"], "answer": 1, "explain": "The failure of on-treatment markers was attributed mainly to biases in sampling strategies. The thresholds are WHO's: baseline stratification, and on-treatment prediction of long-term outcome."}
]
```

## Key terms

```flashcards
[
 {"front": "Non-inferiority margin", "back": "The pre-specified amount by which a new treatment may be worse and still be accepted. A value judgement, not a statistical quantity."},
 {"front": "Why sloppiness favours the new arm", "back": "In a non-inferiority trial, loss to follow-up and misclassification blur the difference between arms, which is the direction supporting the non-inferiority claim."},
 {"front": "Asymptomatic tuberculosis as an endpoint", "back": "Bacteriologically confirmed disease without symptoms, possibly more frequent than symptomatic disease. Including it could shrink licensure trials, pending research and regulator acceptance."},
 {"front": "Symptom-agnostic screening", "back": "Finding cases regardless of symptoms, using near point-of-care molecular assays and portable chest radiography with computer-aided detection. Costs case-verification burden."},
 {"front": "WHO Target Product Profile", "back": "Minimum performance standards for a tool. For baseline stratification, sensitivity 90% and specificity 70%: 9 of 678 biomarkers met it, and none met the on-treatment standard."}
]
```

## Further reading

- White RG et al. Evidence required to evaluate the use of bacteriologically confirmed asymptomatic tuberculosis disease as a primary endpoint in prevention of tuberculosis disease vaccine licensure trials. *Lancet Respir Med* 2025. [PMID 40618773](https://pubmed.ncbi.nlm.nih.gov/40618773/) · [DOI](https://doi.org/10.1016/S2213-2600%2825%2900164-X)
- Ruhwald M et al. Symptom-agnostic endpoints in tuberculosis vaccine efficacy trials. *Lancet Glob Health* 2026. [PMID 42822494](https://pubmed.ncbi.nlm.nih.gov/42822494/) · [DOI](https://doi.org/10.1016/j.langlo.2026.104079)
- McClean MCW et al. The biomarker landscape for measuring treatment effect in tuberculosis clinical trials: a systematic review. *Int J Infect Dis* 2026. [PMID 43132382](https://pubmed.ncbi.nlm.nih.gov/43132382/) · [DOI](https://doi.org/10.1016/j.ijid.2026.109306)
- Nyang'wa BT et al. A 24-Week, All-Oral Regimen for Rifampin-Resistant Tuberculosis. *N Engl J Med* 2022. [PMID 36546625](https://pubmed.ncbi.nlm.nih.gov/36546625/) · [DOI](https://doi.org/10.1056/nejmoa2117166)
