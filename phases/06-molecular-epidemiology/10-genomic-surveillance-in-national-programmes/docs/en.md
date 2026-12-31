# Genomic surveillance in national programmes

> The sequencing is the easy part; the reporting pathway is what decides whether anything changes.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-07
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sequencing machine in a national reference laboratory produces results. Whether those results change anything depends on everything around the machine: who reads them, who is told, how fast, and whose job it is to act.

Most of what separates a working genomic surveillance programme from an expensive one is not the sequencing.

## The concept

### What programmes actually do with sequences

Eight low-incidence jurisdictions in North America, Europe, Asia and Australia, all performing routine real-time sequencing and using it to direct public health action, were surveyed and interviewed ([Denholm 2026](https://doi.org/10.1186/s12889-026-26979-0)). All eight used sequencing for two purposes at once: **genotypic drug susceptibility testing** and **assessment of local transmission**. The uses they reported:

- guiding clinical decisions on treatment;
- outbreak management;
- targeted active case finding and contact management;
- assessing possible laboratory cross-contamination;
- monitoring long-term transmission trends.

Laboratory cross-contamination deserves a mention of its own. A single positive culture that is genomically identical to another sample processed the same day is almost certainly contamination, and catching it saves a patient from months of unnecessary treatment.

### The structures that make it work

The same review found that the organising structures differ between programmes but share features:

| Feature | What it looks like |
| --- | --- |
| Multidisciplinary interpretation | A cluster conference with public health officers, nurse consultants, case workers, epidemiologists, social workers, microbiologists, bioinformaticians and infectious disease clinicians |
| Interjurisdictional sharing | Agreed systems for comparing genomes across borders, since clusters do not respect them |
| Response at three levels | Micro (the individual case), meso (the population) and macro (policy) |

One worked example from that review is instructive: a cluster where initial contact investigation found no epidemiological links between the cases, but all the patients came from the same cultural and language background. The team widened the search using geospatial maps and other approaches, and moved toward community engagement and education with leaders at the sites involved. The genomic result did not name a contact; it told the team that a connection existed and that the usual contact-tracing questions were the wrong ones.

```media
{"items": [{"kind": "image", "src": "media/singapore-wgs-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10711301/", "title": "How information flows in the national sequencing programme of Singapore", "note": "Hospital laboratories send DNA to the national public health laboratory. Resistance results go back to the hospital for treatment; cluster results go to the TB programme for investigation. The two outputs serve different purposes.", "credit": "Lim AYH et al., Microb Genom 2023;9:None, Figure 1. CC BY 4.0.", "w": 791, "h": 409}]}
```

### The uncomfortable finding

Evaluation was **primarily process-driven**: programmes measured turnaround time for sequencing results and how quickly clustering data reached public health teams. There was relatively little routine evaluation of public health effectiveness, and **no clearly established outcome metrics**. The authors suggest the kind of measure that is missing: previously unrecognised contacts identified, the proportion of contacts with evidence of infection, the overall proportion of cases found to be clustered.

This matters for any programme being set up now. It is easy to demonstrate that sequencing is fast and hard to demonstrate that it prevented a case, and a programme that only measures the first will eventually be asked for the second.

### The high-burden setting

Every one of those eight jurisdictions is low-incidence, which is where most of the published experience comes from. A review arguing for global investment in genomic surveillance makes the opposite case ([Mboowa 2025](https://doi.org/10.3390/pathogens14100975)): sequencing capacity built for COVID-19 in many low- and middle-income countries, including platforms and local expertise in real-time pathogen surveillance, now exists and can be turned to TB. The same review notes that integrating sequencing into routine surveillance remains limited, that genomic insight is contributing to vaccine discovery through novel antigenic targets, and that machine learning applied to genomic and clinical data may improve resistance prediction.

The practical case for high-burden settings is different from the low-incidence one. Where incidence is high, cluster membership is a weak signal (lesson 06-06) and the transmission use of sequencing is harder; the drug-resistance use, by contrast, is immediate and strong.

### Starting a programme

Decide the purpose first, because it determines everything else:

| Purpose | What it requires |
| --- | --- |
| Resistance prediction | Rapid turnaround, a clinical reporting pathway, a curated mutation catalogue |
| Transmission investigation | Population coverage, linkage to epidemiological data, a cluster response team |
| Surveillance of lineage and resistance trends | Representative sampling, long-term storage, a stable analysis pipeline |

A programme that sequences without deciding which of these it is doing will do all three badly.

### The gap between a genomic result and an investigation result

A national programme in Suriname puts numbers on this gap. Between 2019 and 2024 the programme notified 698 patients, of whom 368 had a sequencing result: 96 percent of culture-positive samples but only 53 percent of all cases. Clustering was 85 percent, and 66 percent of sequenced patients belonged to just six large clusters ([Commiesie et al 2026](https://doi.org/10.5588/ijtldopen.26.0115)).

The striking part is the reconciliation step. Only 13 percent of clustered cases were confirmed to have an epidemiological link to another case in the same cluster, against 57 percent reported in the Netherlands. The authors give four reasons: in the Netherlands cluster investigation is done in real time and has run for decades, whereas in Suriname cluster results arrived only after patients had finished treatment; programme staffing is limited, so interviews are fewer and less detailed; patients struggle to recall an index case because the incubation period is long; and index patients may not disclose their disease.

Epidemiological links were also more frequent in small clusters, 26 percent, than in large ones, 10 percent. Turnaround, including shipping samples to a laboratory in another country, was about 14 to 17 days; the bottleneck is that results do not arrive while the investigation is live, not the quality of the sequencing.

## See it in practice

A national laboratory sequences every multidrug-resistant isolate but the results take eight weeks and go only into an annual report.

The resistance result is clinically useless at eight weeks, since treatment started long before. The transmission signal is operationally useless because no one receives it in time to investigate. The programme is generating valid data and no public health benefit. The fix is not better sequencing: it is a reporting pathway that reaches a clinician within the timeframe of a treatment decision, and a named team that receives cluster alerts.

## Take it away

- All eight surveyed low-incidence jurisdictions used sequencing for both genotypic drug susceptibility testing and transmission assessment, including detection of laboratory cross-contamination.
- Multidisciplinary cluster conferences and interjurisdictional data sharing are the structures that turn sequences into action, at individual, population and policy levels.
- Evaluation was mostly process-driven, with turnaround time measured but no established outcome metrics for public health impact.
- Published experience comes from low-incidence settings; sequencing capacity built for COVID-19 in low- and middle-income countries is the opportunity to change that.
- Decide the programme's purpose first, because resistance prediction, transmission investigation and trend surveillance need different things.
- In Suriname only 13 percent of clustered cases had a confirmed epidemiological link, against 57 percent in the Netherlands; the difference lies in real-time investigation and staffing, not technique.

## Check yourself

```quiz
[
 {"q": "What two purposes did all eight surveyed jurisdictions use routine sequencing for?", "options": ["Basic research and the teaching of medical students", "Predicting resistance and assessing local transmission", "Developing vaccines and finding diagnostic markers", "Reporting outbreaks and reimbursing laboratory costs"], "answer": 1, "explain": "They also used it to detect possible laboratory cross-contamination and to monitor long-term trends."},
 {"q": "The review found evaluation was mostly process-driven. What was missing?", "options": ["Data on the time from receiving a sample to the report", "Measures of public health impact, such as new contacts found", "Quality control procedures for the sequencing step itself", "Records of the multidisciplinary meetings on each cluster"], "answer": 1, "explain": "Showing that sequencing is fast is easy; showing that it prevented a case is not, and programmes are eventually asked for the latter."},
 {"q": "A national laboratory returns multidrug-resistant sequencing results in eight weeks, into an annual report. What is the main problem?", "options": ["Sequencing quality is too low to be used for patients", "Results do not reach those who must act in time", "Too few isolates are sequenced to support a report", "The laboratory's mutation catalogue is out of date"], "answer": 1, "explain": "The data are valid and the public health benefit is zero. The fix is organisational, not technical."},
 {"q": "Why is the case for sequencing different in a high-burden setting?", "options": ["Sequencers do not run reliably in a hot and humid climate", "Transmission signals are weaker; resistance use still holds", "Resistance is rarer there, so sequencing has less to offer", "The law in these countries forbids sharing bacterial data"], "answer": 1, "explain": "Capacity built for COVID-19 in low- and middle-income countries is the opportunity to extend experience beyond low-incidence settings."}
]
```

## Key terms

```flashcards
[
 {"front": "Genotypic drug susceptibility testing", "back": "Predicting resistance from the genome rather than from culture. One of the two purposes all eight surveyed jurisdictions used sequencing for."},
 {"front": "Cluster conference", "back": "A multidisciplinary meeting (public health, nursing, epidemiology, social work, microbiology, bioinformatics, clinical) convened to interpret a genomic cluster and decide the response."},
 {"front": "Micro, meso and macro levels", "back": "The three levels at which a genomic result can change practice: the individual case, the population response, and policy."},
 {"front": "Process measure", "back": "An indicator of how a programme runs, such as turnaround time. Easier to collect than outcome measures and insufficient on its own."},
 {"front": "Laboratory cross-contamination", "back": "A false-positive culture caused by another sample. Detected when two isolates processed together are genomically identical, which can spare a patient unnecessary treatment."}
]
```

## Further reading

- Denholm JT et al. Whole genome sequencing for Mycobacterium tuberculosis in public health responses: a review of current practice and enablers in select low-incidence jurisdictions. *BMC Public Health* 2026. [PMID 41840620](https://pubmed.ncbi.nlm.nih.gov/41840620/) · [DOI](https://doi.org/10.1186/s12889-026-26979-0)
- Mboowa G. Reimagining Tuberculosis Control in the Era of Genomics: The Case for Global Investment in Mycobacterium tuberculosis Genomic Surveillance. *Pathogens* 2025. [PMID 41156587](https://pubmed.ncbi.nlm.nih.gov/41156587/) · [DOI](https://doi.org/10.3390/pathogens14100975)
- Commiesie E et al. Genomic surveillance of TB: cluster identification and transmission insights. *IJTLD Open* 2026. [PMID 43032806](https://pubmed.ncbi.nlm.nih.gov/43032806/) · [DOI](https://doi.org/10.5588/ijtldopen.26.0115) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13763967/)
