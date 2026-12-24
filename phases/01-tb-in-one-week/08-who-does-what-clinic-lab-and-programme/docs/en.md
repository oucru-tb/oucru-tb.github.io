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

### The minimum information at each hand-off

| Hand-off | What must be included | What goes wrong without it |
| --- | --- | --- |
| Clinic to laboratory | Sample type, collection date, whether the purpose is diagnosis or monitoring, past TB treatment, HIV status | The laboratory picks the wrong test, or cannot interpret a very low positive result |
| Laboratory to clinician | Conclusion, confidence, which tests are still pending, a contact person | The clinician waits for a result that already exists, or acts on one that is not certain |
| Sequencing team to clinician | Drugs affected, WHO grade of evidence, proportion of the bacterial population carrying the mutation, next step | A mutation is listed but no treatment decision changes |
| One facility to another | Regimen, start date, doses taken, pending results, confirmation that the patient arrived | Treatment is interrupted and neither facility knows |
| Treatment facility to programme | Case, resistance results, regimen, treatment outcome | Missing or duplicate records, wrong drug forecasts |

### Rewriting a report

The report at the start of this reading says only "*Rv0678* frameshift, frequency 23%". The same data can be written as:

| Item | Content |
| --- | --- |
| Conclusion | Evidence of bedaquiline and clofazimine resistance in part of the bacterial population, about 23% of reads |
| Strength of evidence | WHO places loss-of-function mutations in *Rv0678* in the group associated with resistance, interim |
| What is uncertain | The mutated population is a minority. Check *mmpL5* as well: when that gene has also lost its function, *Rv0678* mutations do not cause resistance |
| Request | Phenotypic bedaquiline susceptibility testing. Discuss with the drug-resistant TB expert group before relying on bedaquiline |
| Contact | Name and telephone number of the person who signed the report |

The new report adds no data. It answers the clinician's three questions: which drugs are affected, how certain this is, and what to do.

A study that designed a TB sequencing report gathered input from 78 participants in different roles. One clinician said that a report usually gets about 10 seconds, and that one minute is a luxury. The authors advise putting information that leads to action on the front page, writing summary statements, following the order of diagnosis, treatment and surveillance, and not abbreviating drug names (Crisan et al., 2018).

### When nobody can decide alone

Drug-resistant TB often needs a group of experts. In France, the national multidisciplinary advisory group reviewed 786 cases between 2005 and 2016 (Guglielmetti et al., 2019). For a case discussion to be useful, the file needs four parts: the clinical and imaging course, all resistance results with the methods used, all previous drugs with dates, and the specific question to answer.

### Who the data are for

In Viet Nam, the web-based VITIMES system records individual TB cases. It started in 2009 and reached district level nationwide in 2015. According to an assessment of digital TB surveillance, drug-resistant TB was then managed in a separate system, and missing or duplicate records remained a problem. Three sources therefore need regular reconciliation: the laboratory register, the treatment register and the programme report. A person with a positive result who is not in the treatment register is the first person to look for.

```case
{"title": "A result on Friday afternoon", "start": "s1", "steps": {
 "s1": {"text": "On Friday afternoon the laboratory has an Xpert result: TB detected, rifampicin resistance detected. The patient is an outpatient and has gone home. What should the laboratory do?", "choices": [
  {"label": "Send the report through the usual route on Monday morning", "feedback": "This result changes the regimen. Waiting over the weekend delays treatment and prolongs transmission.", "correct": false},
  {"label": "Call the person responsible for treatment now, and record who took the call and when", "next": "s2"}]},
 "s2": {"text": "The doctor on call has never met the patient. Which information helps most?", "choices": [
  {"label": "The name of the mutation and the cycle threshold of each probe", "feedback": "These data must be kept, but they do not tell the doctor what to do.", "correct": false},
  {"label": "The conclusion, the confidence, which samples to send next and how to reach the patient", "next": "s3"}]},
 "s3": {"text": "The patient is called back and referred to the drug-resistant TB facility. When is the hand-off complete?", "choices": [
  {"label": "When the referral letter is signed", "feedback": "The letter shows only that the patient has left.", "correct": false},
  {"label": "When the receiving facility confirms that the patient has arrived and started treatment", "next": "s4"}]},
 "s4": {"text": "The receiving facility confirms that treatment has started and that the case is registered with the programme.", "end": "A hand-off is complete when the receiver confirms it, not when the sender has sent it."}}}
```

### Where people leave the system

A care cascade counts how many people remain after each step, from falling ill to lasting cure. This is the cascade for Zambia in 2018, for all forms of TB (Faust et al., 2023):

| Step | People (estimate) | Share of the first step |
| --- | --- | --- |
| Has TB in the community | 72,495 | 100% |
| Reached a TB test | 43,387 | 60% |
| Diagnosed | 40,176 | 55% |
| Notified and started on treatment | 36,341 | 50% |
| Completed treatment | 32,700 | 45% |

The largest loss comes before testing, not during treatment. For rifampicin-resistant TB in the same country, only about 23% of people with the disease completed treatment. In every country reviewed, the largest gaps came before the treatment stage.

Each loss belongs to a hand-off:

- **Before testing:** people with symptoms do not reach a facility, or reach one and are not tested.
- **Between testing and diagnosis:** a false negative result, or a result that never reaches the clinician.
- **Between diagnosis and treatment:** the person moves to another facility, contact details are wrong or illegible, or there is no unique identifier.
- **After treatment:** few programmes follow people for a full year, although most relapses happen in the first year.

Most programmes routinely record only two steps: starting and completing treatment. People lost before treatment are therefore usually missing from reports. Finding them means comparing the laboratory register with the treatment register.

## Take it away

- Each role sees a part of the patient journey; outcomes depend on the hand-offs.
- Reports should say what to do and how sure we are.
- A hand-off is complete when the receiver confirms it, not when the sender has sent it.
- This library gives each group enough of the others' language to work together.
- Most people are lost before treatment starts, so compare the laboratory register with the treatment register.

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
- Crisan A et al. Evidence-based design and evaluation of a whole genome sequencing clinical report for the reference microbiology laboratory. *PeerJ* 2018. [DOI](https://doi.org/10.7717/peerj.4218) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5767084/)
- Guglielmetti L et al. Multidisciplinary advisory teams to manage multidrug-resistant tuberculosis: the example of the French Consilium. *Int J Tuberc Lung Dis* 2019. [DOI](https://doi.org/10.5588/ijtld.18.0779) (abstract only read so far)
- Digital TB surveillance assessment, Viet Nam. [Stop TB Partnership](https://tbassessment.stoptb.org/vietnam.html)
- Faust L et al. Improving measurement of tuberculosis care cascades to enhance people-centred care. *Lancet Infect Dis* 2023. [PMID 37652066](https://pubmed.ncbi.nlm.nih.gov/37652066/) · [DOI](https://doi.org/10.1016/S1473-3099%2823%2900375-4)
