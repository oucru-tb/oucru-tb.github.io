# Biomarkers for treatment response

> Six hundred and seventy-eight candidates, and still no answer to who will relapse.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 07-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Culture conversion at two months was the standard way of judging whether treatment was working, and it is a poor one: it takes weeks, requires a laboratory, applies only to pulmonary disease, and predicts relapse weakly.

A trial of a four-month regimen needs to know within weeks whether the regimen works. So does a clinician treating a patient who is not improving.

## The concept

### Three different questions

"Biomarker" covers three jobs that need different evidence:

| Use case | Question |
| --- | --- |
| Baseline stratification | Which patients need a longer or stronger regimen? |
| On-treatment monitoring | Is this regimen working, now? |
| Outcome prediction | Will this patient relapse after treatment ends? |

A marker validated for one does not transfer to the others.

```media
{"items": [{"kind": "image", "src": "media/eba-biomarker-trajectories.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13733376/", "title": "Bacterial biomarkers during the first two weeks of treatment, patient by patient", "note": "Each grey line is one patient and the coloured line is the median. Colony counts (CFU) and bacterial RNA (TB-MBLA) fall; time to culture positivity (TTP) rises. Variation between patients is large compared with the overall change.", "credit": "McClean MCW et al., CPT Pharmacometrics Syst Pharmacol 2026;15:e70311, Figure 1. CC BY 4.0.", "w": 1064, "h": 595}]}
```

### What the trial literature has found

A systematic review of biomarkers for measuring treatment effect in clinical trials (PROSPERO CRD42021225507) analysed **41 studies, 5,884 trial participants and 678 novel biomarkers**, evaluating each against WHO target product profile thresholds ([McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306)). The results are sobering:

- **Nine** biomarkers reached the WHO minimum for a **baseline stratification** tool (sensitivity 90%, specificity 70%), including one for disease recurrence.
- **None** of the on-treatment biomarkers reached WHO standards for predicting long-term treatment outcomes.

The authors attribute that second finding mainly to **biases in sampling strategies**, not to the biology. If samples are collected only from patients who complete treatment, or only at convenient visits, the dataset cannot support a claim about long-term outcome.

### What the whole field looks like

An umbrella review of systematic reviews searched to September 2025, appraised review quality with an adapted AMSTAR-2, and synthesised evidence across **nine biomarker classes** and three use cases. It included **46 reviews: 40 on detection, 7 on progression, 6 on treatment monitoring** ([Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580)).

| Use case | Where the evidence is strongest |
| --- | --- |
| Detection | Host proteins, host transcriptomics, pathogen antigens |
| Progression | Host transcriptomics, particularly short-term risk prediction |
| Treatment monitoring | Evidence for predicting clinical outcomes was scarce |

And the conclusion that governs all of them: **across all use cases, no biomarkers consistently met WHO target product profile accuracy thresholds**. Most primary studies were at high risk of selection bias, and accuracy estimates varied widely. What is needed is **prospective head-to-head studies in representative populations**.

That phrase is worth unpacking. Head-to-head, because comparing published figures from different studies compares populations as much as markers. Representative, because a case-control design with clear-cut cases and healthy controls will flatter any marker.

### A close reading of the two main results

The full text of [McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306) groups biomarkers by the question a trial asks.

| Group | Question | Biomarkers | Result |
| --- | --- | --- | --- |
| Early microbiological response | Does bacterial load fall in the first days? | 45 | Mean sample size 40 people per study |
| Interim microbiological outcome | Is culture negative at week 8? | 93 | Sensitivity 27 to 100%, specificity 18 to 88% |
| Long-term clinical outcome, measured during treatment | Is the patient cured without relapse? | 293 | None usable for prediction |
| Long-term clinical outcome, measured before treatment | Who is at risk of failure, recurrence or death? | 247 | All biomarkers that met the threshold were proteins |

**Why no on-treatment biomarker was accepted.** Twelve met the threshold numerically. But they compared the same person before and after treatment. That shows the patient changed during treatment; it does not separate those who will be cured from those who will fail.

**Why the baseline biomarkers are still not ready.** Every study in this group was retrospective. One marker of recurrence, chitinase, with 97% sensitivity and 82% specificity, came from a matched case-control design with only 34 people who had a recurrence. Another was assessed in a population in which 30 of 81 people had a poor outcome, far more than in an ordinary trial. No study used a biomarker value to change drugs or treatment duration.

**Overall quality.** About 80% of studies were at high risk of bias. Only four biomarkers were assessed by more than one study against the same outcome at the same time point.

### Why treatment outcome is harder to predict than diagnosis

[Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580) give a statistical reason. Failure and relapse are uncommon, so studies need large samples to have enough statistical power. Most existing studies fall short. Among biomarker classes, transcriptomic signatures have the strongest evidence: several studies show moderate discrimination of unfavourable outcomes, usually better later in treatment.

### What transcriptomics can do here

The same RISK6 signature from lesson 07-06 is used for treatment monitoring, and the review of it reports partial normalisation of the signature during effective therapy ([Mamudi 2026](https://doi.org/10.3390/pathogens15050489)). That is a real signal, and it is not the same as a validated outcome predictor. The honest statement is that the signature tracks response while the question that matters, who will relapse, remains unanswered.

### Reading a biomarker paper

Four questions, in order:

1. **Which use case?** Detection, progression or treatment monitoring, and does the validation match the claim?
2. **What was the comparison population?** Clear-cut cases against healthy controls, or consecutive patients with the symptoms that prompt testing?
3. **Was sampling complete?** Were specimens collected from everyone at fixed times, or only from those who returned?
4. **Against which threshold?** The WHO target product profile for that use case, or an arbitrary cut-off chosen after the fact.

## See it in practice

A trial proposes using a blood signature instead of two-month culture conversion as its primary endpoint.

The appeal is obvious: faster, applicable to patients without sputum, and continuous rather than binary. The difficulty is that no on-treatment biomarker has reached WHO standards for predicting long-term outcomes, so a trial that uses one as its primary endpoint cannot show that a shorter regimen prevents relapse, only that it moves the marker. The defensible design collects the biomarker alongside clinical outcomes, which is how the marker eventually gets validated.

## Take it away

- Biomarkers answer three different questions, baseline stratification, on-treatment monitoring and outcome prediction, and validation for one does not transfer.
- Of 678 novel biomarkers across 41 trial studies, nine met WHO thresholds for baseline stratification and none met them for predicting long-term treatment outcomes.
- The failure of on-treatment markers is attributed mainly to biases in sampling strategy, not to biology.
- An umbrella review of 46 systematic reviews found no biomarker consistently meeting WHO accuracy thresholds in any use case.
- Prospective head-to-head studies in representative populations are what the field needs; published accuracy from case-control designs flatters every marker.
- A biomarker that compares the same person before and after treatment shows response; it does not predict who will be cured.

## Check yourself

```quiz
[
 {"q": "Of 678 novel biomarkers across 41 trial studies, how many met WHO standards for predicting long-term treatment outcomes?", "options": ["Nine", "None", "Forty-one", "More than fifty"], "answer": 1, "explain": "Nine met the threshold for baseline stratification; no on-treatment marker met the outcome-prediction standard."},
 {"q": "What did the review attribute the failure of on-treatment biomarkers to?", "options": ["The biology of treatment response", "Biases in how samples were taken", "Errors made in the laboratory", "A lack of research funding"], "answer": 1, "explain": "Samples collected only from completers or at convenient visits cannot support a claim about long-term outcome."},
 {"q": "Where was the evidence strongest in the umbrella review, by use case?", "options": ["Treatment monitoring, for every class of marker reviewed", "Detecting disease, and predicting short-term progression", "Predicting progression, using antigens from the pathogen", "Equally strong for detection, progression and monitoring"], "answer": 1, "explain": "For treatment monitoring, evidence for predicting clinical outcomes was scarce. For detection these were host proteins, host transcriptomics and pathogen antigens; for progression, host transcriptomics."},
 {"q": "Why are prospective head-to-head studies in representative populations needed?", "options": ["They are cheaper and faster than case-control studies", "Published figures come from populations that differ", "Regulators accept no other type of study design", "This design always produces higher accuracy figures"], "answer": 1, "explain": "Most primary studies were at high risk of selection bias and accuracy estimates varied widely."}
]
```

## Key terms

```flashcards
[
 {"front": "Baseline stratification", "back": "Using a marker before treatment starts to identify patients who need a longer or stronger regimen. Nine biomarkers reached WHO thresholds for this use."},
 {"front": "On-treatment biomarker", "back": "A marker measured during therapy to judge whether it is working. None has reached WHO standards for predicting long-term outcomes."},
 {"front": "Sampling bias in biomarker studies", "back": "Collecting specimens only from patients who complete treatment or attend convenient visits, which prevents any claim about long-term outcome."},
 {"front": "Umbrella review", "back": "A review of systematic reviews. The tuberculosis biomarker umbrella review covered 46 reviews across nine biomarker classes and three use cases."},
 {"front": "Head-to-head study", "back": "Comparing markers in the same patients. Necessary because comparing published figures compares populations as much as markers."}
]
```

## Further reading

- McClean MCW et al. The biomarker landscape for measuring treatment effect in tuberculosis clinical trials: a systematic review. *Int J Infect Dis* 2026. [PMID 43132382](https://pubmed.ncbi.nlm.nih.gov/43132382/) · [DOI](https://doi.org/10.1016/j.ijid.2026.109306)
- Mann T et al. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Mamudi C et al. RISK6 as a Translational Host Transcriptomic Signature for Tuberculosis Diagnosis, Treatment Monitoring, and Risk Stratification. *Pathogens* 2026. [PMID 42198615](https://pubmed.ncbi.nlm.nih.gov/42198615/) · [DOI](https://doi.org/10.3390/pathogens15050489)
