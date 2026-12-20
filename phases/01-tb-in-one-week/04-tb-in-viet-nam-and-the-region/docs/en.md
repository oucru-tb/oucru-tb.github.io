# TB in Viet Nam and the region

> Viet Nam showed that finding people before they feel sick can cut TB in a community.

**Phase:** 01 TB in one week
**Type:** Learn
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Global numbers hide local patterns. Which lineages circulate, how many people have no symptoms, how care is organised and which trials were done here all shape what you will see in practice in Viet Nam and the Western Pacific.

## The concept

Key features of TB in Viet Nam (check the latest [WHO country profile](https://www.who.int/teams/global-tuberculosis-programme/tb-reports/global-tuberculosis-report-2025) for current figures):

- **High burden.** Viet Nam is on WHO's lists of high-burden countries for both TB and MDR/RR-TB.
- **Many people without symptoms.** National prevalence surveys (2006 to 2007 and 2017 to 2018) found that a large share of people with bacteriologically confirmed TB did not report typical symptoms such as cough for two weeks. Symptom-based screening alone misses them.
- **Lineage mix.** Lineage 2 (the Beijing family) is very common and associated with drug resistance in many studies; Lineage 1 (East-African-Indian) is also frequent, especially in the south.
- **Organised programme.** The National TB Programme (Chương trình Chống lao Quốc gia) runs a network from national to commune level, with provincial lung hospitals and laboratories.

## See it in practice

The **ACT3 trial** in Cà Mau province tested community-wide screening: every adult was offered sputum testing with Xpert, regardless of symptoms, every year for 3 years. After 4 years, TB prevalence was about 44% lower in intervention communities than in control communities (Marks et al., *NEJM* 2019). The trial influenced WHO guidance on systematic screening.

```case
{"title": "Planning screening in a commune", "start": "s1", "steps": {
 "s1": {"text": "You help a district plan TB screening in a commune of 10,000 adults. Survey data show many people with TB do not report cough. Which first screening approach finds the most people?", "choices": [
  {"label": "Ask only about cough for 2 weeks or more", "feedback": "This misses people with subclinical TB, who were a large share of cases in Viet Nam's prevalence surveys.", "correct": false},
  {"label": "Chest X-ray for everyone, with or without symptoms", "next": "s2"},
  {"label": "Wait for people to come to the clinic", "feedback": "Passive case finding is how most cases are missed today.", "correct": false}]},
 "s2": {"text": "Chest X-ray, read with computer-aided detection (CAD), flags 6% of people. What next?", "choices": [
  {"label": "Start TB treatment in all flagged people", "feedback": "X-ray is a screening test. Many abnormal X-rays are not TB.", "correct": false},
  {"label": "Collect sputum for a rapid molecular test from flagged people", "next": "s3"}]},
 "s3": {"text": "Xpert confirms TB in 1 in 10 people tested. They start treatment, and household contacts are offered evaluation and preventive treatment.", "end": "Screen broadly, confirm with a rapid test, then treat and protect contacts."}}}
```

## Take it away

- Viet Nam is a high-burden country for TB and MDR/RR-TB.
- Many people with TB here do not report symptoms, so X-ray and molecular screening matter.
- Lineage 2 (Beijing) and Lineage 1 are both common.
- ACT3 showed community-wide Xpert screening can cut prevalence.

## Check yourself

```reveal
[
 {"q": "Why does symptom screening miss so many people in Viet Nam?", "a": "Prevalence surveys found a large share of people with confirmed TB had no or mild symptoms (subclinical TB). They can still transmit."},
 {"q": "What did ACT3 test and find?", "a": "Annual community-wide sputum Xpert testing of adults regardless of symptoms. Prevalence fell about 44% compared with control areas after 4 years."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Prevalence survey | Counting reported cases | A population survey that screens and tests a random sample to measure how many people have TB at one time |
| Subclinical TB | Not real TB | Bacteriologically confirmed TB without reported symptoms |
| Active case finding | Mass treatment | Systematically seeking out people with TB rather than waiting for them to present |

## Further reading

- Marks GB et al. Community-wide screening for tuberculosis in a high-prevalence setting. *N Engl J Med* 2019. [PMID 31577876](https://pubmed.ncbi.nlm.nih.gov/31577876/) · [DOI](https://doi.org/10.1056/NEJMoa1902129)
- Nguyen HV et al. The second national tuberculosis prevalence survey in Vietnam. *PLoS One* 2020. [PMID 32324806](https://pubmed.ncbi.nlm.nih.gov/32324806/) · [DOI](https://doi.org/10.1371/journal.pone.0232142)
