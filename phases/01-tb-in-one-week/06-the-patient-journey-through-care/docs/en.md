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

## Take it away

- Losses happen before diagnosis, between diagnosis and treatment, and during treatment.
- Repeated non-TB antibiotic courses are a common cause of delay.
- Learn the WHO outcome definitions: they are how programmes measure success.
- Support that fits people's lives prevents loss to follow-up.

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
