# Judging a new tool or paper

> Six questions that settle most claims, assembled from everything the last nine lessons kept hitting.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 07-08
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sales representative, a conference talk and a preprint all claim that a new tool outperforms what you use now. The claim may be true. Deciding takes a method, not an opinion.

This lesson is that method, assembled from what the preceding nine lessons kept running into.

## The concept

### Start with the use case

Every performance figure is a figure for one purpose. Ask which of these the tool claims to do, then check that the validation matches:

| Use case | The right benchmark |
| --- | --- |
| Triage | 90% sensitivity, 70% specificity |
| Non-sputum diagnosis | 80% sensitivity, 98% specificity |
| Rule-out of resistance | High sensitivity for the drug in question |
| Baseline stratification or outcome prediction | Prospective outcome data, not cross-sectional accuracy |

A triage figure presented as a diagnostic claim is the single most common overstatement in this field.

### WHO thresholds differ by use

The same pair of sensitivity and specificity can pass for one purpose and fail for another. [Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580) and [McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306) cite these minimum thresholds from WHO target product profiles:

| Purpose | Minimum sensitivity | Minimum specificity |
| --- | --- | --- |
| Screening, high-sensitivity test | 90% | 60% |
| Predicting progression from infection to disease | 75% | 75% |
| Stratification before treatment | 90% | 70% |
| Monitoring during treatment | 75% | 80% |
| Test of cure at the end of treatment | Mann: 80%; McClean: 75% | Mann: 90%; McClean: 80% |

In the last row the two reviews cite different pairs. When this threshold matters, check the WHO document itself.

### Then ask about the population

Three questions, each of which has sunk a published figure in the lessons above:

- **Was it a case-control design?** Clear-cut cases against healthy controls flatter every marker and every model. The umbrella review found most primary studies at high risk of selection bias, with accuracy estimates varying widely ([Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580)).
- **Was the dataset enriched?** Vendor datasets for imaging tools contain more radiographically obvious disease; referral collections contain more resistance.
- **What was the prevalence?** Rifampicin resistance prevalence was the dominant predictor of decreased specificity for genomic prediction tools ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)). The same software gives different specificity in different places.

### Then ask about validation

- **Internal or external?** A split of the training data is not external validation.
- **Independent of the developer?** Independent evaluation on real-world data avoids the bias of vendor-developed datasets.
- **Head-to-head?** Comparing published numbers compares populations as much as tools.
- **Prospective?** Retrospective accuracy on stored samples is a weaker claim than performance in the clinic.

### Is the sample large enough?

[Banoo 2006](https://doi.org/10.1038/nrmicro1570) give a quick check. To estimate a sensitivity of about 80% to within 6 percentage points takes about 170 people who **truly have the disease**. If prevalence in the study population is 10%, about 1,700 people must be enrolled. Many papers have a large total sample but only a few dozen cases, so the confidence interval for sensitivity is very wide.

Stored samples make a study faster, but often hold only the sickest patients and the healthiest controls. Accuracy is then easily overestimated.

### Then ask what the comparator was

A tool that outperforms nothing has demonstrated nothing. The useful comparator is the test already in use: Xpert, phenotypic susceptibility testing, a human radiograph reader, TBProfiler or Mykrobe. If the paper does not name a comparator, that absence is the finding.

### Then look for the uncertainty

Confidence intervals, heterogeneity statistics, prediction intervals. A pooled estimate with I² above 90% says the studies disagree, and a point estimate quoted without that is a misleading summary rather than a result.

### Finally, ask what would change

Suppose the claim is entirely true. What would your programme do differently? A tool that is more accurate but does not change a decision, or that reports after the decision has been made, has no clinical value however good its numbers (lesson 06-10).

### A checklist

1. Which use case, and does the validation match it?
2. Which population, and was the design case-control?
3. Internal or external validation, and independent of the developer?
4. Which comparator?
5. What are the confidence intervals and the heterogeneity?
6. What decision would change?

### What good looks like

For contrast, note what the better papers in this phase did: pre-registration on PROSPERO, PRISMA-compliant reporting, formal risk-of-bias assessment with QUADAS-2 or AMSTAR-2, meta-regression to identify the sources of variation, and explicit statements of what the data could not support. The umbrella review's own conclusion, that no biomarker consistently met WHO thresholds, is an example of a paper reporting a negative finding clearly.

### Running the checklist on a real paper

Take an implementation assessment of chest X-ray software in Tanzania as the example ([Mzurikwao et al 2026](https://doi.org/10.1186/s12879-026-13460-x)). The paper analyses screening data from 11,923 people at mobile vans, comparing software scores, operator readings of the films and molecular test results.

Working through the checklist, the answers run as follows. The **use case** is community screening, and the evaluation sits in exactly that setting. The **population** is people who actually came for screening rather than a case-control group, which is a strength. The **comparator** is present twice over: human readers and a molecular test. But at the design question the decisive problem appears: the confirmatory test was **not applied to everyone under the same rule**, being done only for suggestive cases at some sites and for everyone at others. Sensitivity and specificity therefore cannot be calculated, even though the paper holds the raw numbers. There were only 47 confirmed positives in total, so by the sample size arithmetic above, any sensitivity estimate carries a very wide confidence interval.

What is notable is that the authors raise every one of these points themselves, classify their own paper as an implementation assessment rather than an accuracy study, and state that the score of 30 they observed is not a proposed threshold for the national programme.

That is what an honest paper looks like. The risk lies not in the paper but in how it gets cited: the figure of 91.5 percent in it is easy to quote onward as though it were a validated sensitivity. **When reading, separate what a paper measured from what others will say it proved.**

## See it in practice

A colleague forwards a preprint: a new model predicts bedaquiline resistance with 96% accuracy.

Run the checklist. Which use case: it is a resistance prediction, so the relevant question is sensitivity for ruling out. Which population: bedaquiline resistance is rare, so how many resistant isolates were there, and were they enriched? Validation: internal split or an independent collection? Comparator: was it compared against the WHO catalogue on the same isolates? Uncertainty: what is the confidence interval around 96% when the resistant group is small? And finally, would you act on it, given that a predicted-resistant result would remove a drug from a regimen that depends on it.

## Take it away

- Every performance figure belongs to one use case; a triage figure presented as a diagnostic claim is the commonest overstatement.
- Case-control designs and enriched datasets flatter every tool, and most primary biomarker studies were at high risk of selection bias.
- Resistance prevalence drives specificity, so published accuracy does not transfer between settings.
- A tool with no named comparator has demonstrated nothing; the comparator should be the test already in use.
- The last question is what decision would change, because accuracy that changes no decision has no clinical value.
- A study can hold all the raw numbers and still not yield a sensitivity, if the confirmatory test was not applied to everyone under the same rule.
- When reading, separate what a paper measured from what others will say it proved.

## Check yourself

```quiz
[
 {"q": "What is the commonest overstatement in this field?", "options": ["Reporting confidence intervals that are too wide", "Presenting triage performance as a diagnostic claim", "Comparing a new tool with the test already in use", "Registering the protocol before the study starts"], "answer": 1, "explain": "Triage requires 90% sensitivity and 70% specificity; a non-sputum diagnostic requires 80% and 98%."},
 {"q": "A paper reports accuracy with no named comparator. What does that tell you?", "options": ["The tool is so good that no comparison is needed", "It has not been shown to beat current practice", "The comparator is understood to be culture", "Accuracy alone is enough to decide on adoption"], "answer": 1, "explain": "The useful comparator is the test already in use: Xpert, phenotypic testing, a human reader, TBProfiler or Mykrobe."},
 {"q": "Why does a pooled estimate with I² above 90% need care?", "options": ["A high I² shows that the total sample size is far too small", "The studies disagree, so one single figure can mislead", "A meta-analysis with I² above 90% is not valid", "A high I² shows that the tool itself performs badly"], "answer": 1, "explain": "Confidence intervals, heterogeneity statistics and prediction intervals all belong in the summary."},
 {"q": "What is the last question on the checklist?", "options": ["How much does each test with this tool cost?", "If the claim is true, what decision would change?", "Who published this result, and where do they work?", "How large was the sample, and from how many sites?"], "answer": 1, "explain": "A tool that is more accurate but changes no decision, or reports after the decision, has no clinical value."}
]
```

## Key terms

```flashcards
[
 {"front": "Use-case matching", "back": "Checking that a tool's validation matches the purpose it is being sold for. Triage and diagnostic benchmarks differ."},
 {"front": "Case-control design", "back": "Comparing clear-cut cases with healthy controls. Flatters every marker and model, and is not how the test will be used."},
 {"front": "External validation", "back": "Testing on data from a different source than the training set, ideally by someone other than the developer."},
 {"front": "Comparator", "back": "The test already in use, against which a new tool must be measured. A paper without one has shown nothing useful."},
 {"front": "Decision relevance", "back": "Whether a result would change what is done. Accuracy that changes no decision, or arrives after the decision, has no clinical value."}
]
```

## Further reading

- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Mann T et al. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Banoo S et al. Evaluation of diagnostic tests for infectious diseases: general principles. *Nat Rev Microbiol* 2006. [PMID 17366684](https://pubmed.ncbi.nlm.nih.gov/17366684/) · [DOI](https://doi.org/10.1038/nrmicro1570)
- Mzurikwao D et al. Artificial intelligence on chest X-ray for tuberculosis screening in Tanzania: a multicentre evaluation. *BMC Infect Dis* 2026. [PMID 42070033](https://pubmed.ncbi.nlm.nih.gov/42070033/) · [DOI](https://doi.org/10.1186/s12879-026-13460-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13289455/)
