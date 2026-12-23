# Who does what: clinic, lab and programme

> A TB result is only useful if the next person in the chain understands it.

**Phase:** 01 TB in one week
**Type:** Learn
**Prerequisites:** 01-06
**Time:** ~40 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A WGS report lists "*Rv0678* frameshift, frequency 23%". The bioinformatician knows what it means, the clinician does not know whether to change treatment, and the programme does not know whether to report it. Mixed teams fail at the hand-offs.

## The concept

| Role | Main questions | Typical outputs |
| --- | --- | --- |
| Clinician | Does this person have TB? Which regimen? Is it working? Side effects? | Diagnosis, regimen, monitoring plan, outcome |
| Microbiologist | Is the sample adequate? Is MTBC present? Which drugs work? Is the result reliable? | Smear, culture, molecular and phenotypic DST results, QA records |
| Bioinformatician | What does the genome say about resistance, lineage and relatedness? How confident are we? | Resistance predictions with confidence, lineage, SNP distances, QC metrics |
| Programme (NTP) | How many people, where, with what outcomes? Are drugs and tests available? | Notifications, cohort outcomes, forecasts, policy |
| Community and patient | Can I get tested and complete treatment without losing my income? | Adherence support, feedback, advocacy |

```match
{"prompt": "Who usually answers each question first?", "pairs": [["Is this mutation associated with resistance in the WHO catalogue?", "Bioinformatician"], ["Was the culture contaminated?", "Microbiologist"], ["Should the regimen change because of nausea and QT prolongation?", "Clinician"], ["How many RR-TB patients started treatment this quarter?", "Programme"], ["Can I take my drugs while working on a boat?", "Patient, with community support"]]}
```

## See it in practice

Good hand-offs share three habits:

1. **State the action, not just the finding.** "Rifampicin resistance detected: start MDR/RR-TB regimen and send fluoroquinolone testing" is better than "rpoB S450L".
2. **State confidence.** Low read depth, mixed infection or a mutation of uncertain significance must be flagged in words a clinician can use.
3. **Close the loop.** Labs need to know the clinical outcome to judge their tests; programmes need lab data to plan.

## Take it away

- Each role sees a part of the patient journey; outcomes depend on the hand-offs.
- Reports should say what to do and how sure we are.
- This compendium gives each group enough of the others' language to work together.

## Check yourself

```reveal
[
 {"q": "Rewrite 'katG S315T detected' for a clinician.", "a": "High-level isoniazid resistance predicted: isoniazid should not be relied on; review the regimen per guidelines."},
 {"q": "Why should a lab hear about treatment outcomes?", "a": "To check whether its results predicted response, and to detect problems such as false susceptibility."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| NTP | The government TB hospital | National TB Programme: the system that sets policy, buys drugs and tests, and records cases and outcomes |
| Hand-off | Sending the report | The point where responsibility and information pass from one role to another |
| Actionable result | Any positive result | A result that clearly leads to a decision |

## Further reading

- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- [WHO TB Knowledge Sharing Platform](https://tbksp.who.int/en/node/2972)
