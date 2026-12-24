# From signature to a usable triage test

> Hundreds of candidate markers, no host-based TB test in a district hospital. The gap is specification.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-02
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Fifteen years of host-response research has produced hundreds of candidate markers and no routinely used host-based TB test in a district hospital. The gap between a signature in a paper and a cartridge in a clinic is where most of this work ends.

This lesson is about that gap, which is a problem of specification, not of biology.

## The concept

### Start from the target product profile, not from the data

WHO publishes target product profiles stating what a test must achieve to be worth deploying. For a **triage test**, used before confirmatory testing, the priorities are high sensitivity and acceptable specificity in people with symptoms. For an **incipient TB test**, the question is predicting progression. These are different tests for different people, and a signature optimised for one will usually fail the other.

The Gupta and Turner meta-analysis measured existing signatures against the incipient TB benchmark directly and found that none met it over two years, while several approached it over a 3 to 6 month window. That is a specification result, not a biology result: it says which use case is reachable.

### The four steps, and where each one fails

| Step | Typical failure |
| --- | --- |
| 1. Discovery | Comparator group was healthy controls, not the differential diagnosis |
| 2. Reduction to a small signature | Shrinking the gene list while refitting the threshold on the same data |
| 3. Platform transfer, RNA-seq to a PCR cartridge | The score changes when the measurement technology changes; thresholds must be re-derived |
| 4. Prospective field evaluation | Performance drops because prevalence, comparators and sample handling are all different |

Step 3 deserves emphasis. A signature derived from microarray or RNA-seq data does not transfer unchanged to a cartridge that measures a few transcripts by quantitative PCR. The relationship between the two measurement scales has to be established, and the threshold set again on the new platform.

### The arithmetic that decides deployment

With a pre-test probability of 2% and a positive predictive value of 8%, twelve people are investigated for every one who has, or develops, TB. Whether that is acceptable depends on what investigation costs and what the consequence of missing a case is. A programme decision, not a laboratory one.

Two ways to improve the arithmetic without a better test:

1. **Raise the pre-test probability.** Test household contacts, people living with HIV, or symptomatic attendees rather than the general population.
2. **Test repeatedly.** Since signatures measure short-term risk, six-monthly testing catches people inside the window.

```media
{"items": [{"kind": "image", "src": "media/triage-decision-curve.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7619260/", "title": "Net benefit of different ways to choose who gets confirmatory TB testing", "note": "The horizontal axis is the threshold probability at which a service decides to test. The highest line at a given threshold is the best strategy there. At low thresholds testing everyone is best; at higher ones the Roe3 RNA signature beats CRP. The choice depends on the threshold, not only on the test.", "credit": "Mann T et al., Lancet Microbe 2025;6:101153, Figure 3. CC BY 4.0.", "w": 800, "h": 612}]}
```

```calc
pre-test-probability
```

### Where things stand in 2026

The review by [Walzl 2026](https://doi.org/10.1016/j.lanmic.2026.101435) shows that readiness differs by use.

| Use | Result so far |
| --- | --- |
| Predicting disease within 6 to 9 months | Signatures such as RISK11 and Sweeney3 met WHO requirements in prospective studies of household contacts |
| Predicting disease over the long term | No signature meets the requirement |
| Triage of people with symptoms, whole blood | Area under the curve 0.80 to 0.95 depending on cohort; most signatures missed the earlier WHO threshold when measured by microfluidic quantitative PCR |
| Triage with a finger-prick strip | A three-protein strip (C-reactive protein, IP-10, serum amyloid A) met the minimum threshold in symptomatic adults in Africa and Asia |

Three points add to the four steps above:

- **A multi-gene signature is not necessarily better than one gene.** In an individual participant data meta-analysis, single transcripts such as *BATF2*, *FCGR1A/B*, *GBP2* and *SERPING1* predicted progression over 12 months as well as multi-gene signatures.
- **The three-gene Xpert MTB Host Response cartridge** has reached triage-level performance as a prototype. Specificity varies by setting, data in children and in people with HIV are scarce, and performance in both groups appeared lower.
- **WHO revised its target product profiles for screening in 2025.** They now separate single-step from multistep screening. In a multistep pathway each test may have a lower threshold as long as the pathway as a whole meets the target. A biomarker rejected under the old standard may therefore deserve another look.

WHO has not yet recommended any transcriptomic signature.

## See it in practice

- **Name the use case in one sentence before anything else.** "A triage test for adults with cough attending a district clinic, used before Xpert." Everything else follows from that sentence.
- **Lock the model, then validate.** A model that is adjusted during validation has not been validated.
- **Plan the platform early.** If the end point is a cartridge with four targets, discovering a 25-gene signature is not progress.
- **Report to STARD.** The reporting standard in lesson 11-12 applies, and reviewers will ask for it.
- **Compare against CRP and against symptom screening.** A new test must beat what the clinic already has, not what it had in 1990.

```order
{"prompt": "Put the development steps in order", "items": ["Write the target product profile and the use case", "Discovery against the correct comparator group", "Reduce to a small signature and lock the model", "Transfer to the deployable platform and re-derive the threshold", "Prospective evaluation in the intended population", "Programme decision on cost and consequences"]}
```

## Take it away

- The gap between a published signature and a usable test is a specification problem: triage and incipient TB are different tests for different people.
- No existing signature met the WHO incipient TB benchmark over two years; several approached it over 3 to 6 months.
- Platform transfer from sequencing to a PCR cartridge changes the score, so thresholds must be re-derived rather than carried over.
- With 2% pre-test probability and 8% positive predictive value, about twelve people are investigated per true case, which is a programme decision.
- The two levers that improve this without a better test are selecting a higher-risk population and testing repeatedly.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Triage test | A screening test | A test used before confirmatory testing to decide who needs it, prioritising sensitivity |
| Model lock | Finalising the analysis | Fixing every parameter and threshold before validation data are seen |
| Platform transfer | Running it on a new machine | Re-establishing the measurement scale and threshold on the deployable technology |

## Further reading

- WHO. Target product profile for a diagnostic test to predict progression to tuberculosis disease (incipient TB). 2024. [WHO](https://www.who.int/publications/i/item/9789240092013)
- WHO. High-priority target product profiles for new tuberculosis diagnostics. 2014. [WHO](https://www.who.int/publications/i/item/WHO-HTM-TB-2014.18)
- Gupta RK, Turner CT et al. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Sweeney TE et al. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Zak DE et al. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Walzl G et al. Advances in tuberculosis diagnostics and biomarkers, 2020-26: scientific evidence, recommendations, gaps, and developmental priorities. *Lancet Microbe* 2026. [PMID 42526490](https://pubmed.ncbi.nlm.nih.gov/42526490/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101435)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Gillespie SH et al. Developing biomarker assays to accelerate tuberculosis drug development: defining target product profiles. *Lancet Microbe* 2024. [PMID 38735303](https://pubmed.ncbi.nlm.nih.gov/38735303/) · [DOI](https://doi.org/10.1016/S2666-5247%2824%2900085-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482786/)
- Quispe-Vicuña C et al. Diagnostic Accuracy of the Three-Gene Host-Response Test in Blood for Tuberculosis: A Systematic Review. *Int J Microbiol* 2026. [PMID 42999489](https://pubmed.ncbi.nlm.nih.gov/42999489/) · [DOI](https://doi.org/10.1155/ijm/3402245) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13743860/)
