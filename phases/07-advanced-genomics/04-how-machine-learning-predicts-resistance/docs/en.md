# How machine learning predicts resistance

> Learning the rules from data instead of a curator, and whether that is actually better.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 05-09
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A mutation catalogue is a lookup table: this variant means resistance, that one does not, and anything not listed is uncertain. It works because somebody curated it, and it fails exactly where curation has not reached, which is rare variants, combinations of variants, and drugs with little phenotypic data.

Machine learning is an attempt to learn the genotype-to-phenotype mapping from data instead of from a curator.

## The concept

### What the models do

A model is trained on genomes paired with phenotypic susceptibility results, learns which patterns predict resistance, and is then applied to new genomes. Two families dominate:

| Family | How it works |
| --- | --- |
| Gradient boosting (such as XGBoost) | Builds many small decision trees in sequence, each correcting the previous one's errors |
| Attention-based neural networks | Learn which parts of the input matter for each prediction, and can share information between drugs |

A systematic review of 15 studies covering 20 distinct models found both families performing strongly ([Areeya 2026](https://doi.org/10.1186/s12879-026-14318-y)):

- **Isoniazid**: 13 of 18 models reporting sensitivity reached 90% or more.
- **Rifampicin**: 16 of 17 models reached 90% or more.
- A hierarchical attention network with task transfer reached an area under the curve of **97.9% for isoniazid and 99.1% for rifampicin**.
- **Pyrazinamide** was the hardest, with sensitivity ranging from **56% to 98%** across models; one whole-genome gradient boosting approach reached 95% sensitivity and 99% specificity on one dataset.

```media
{"items": [{"kind": "image", "src": "media/ml-mic-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11326700/", "title": "A machine learning workflow that predicts MIC and susceptibility to 13 drugs from sequencing data", "note": "The input is short sequence fragments taken from the reads, not a list of known mutations. Each drug has its own model. The output is a predicted minimum inhibitory concentration and a call of resistant (R) or susceptible (S).", "credit": "CRyPTIC consortium, PLoS Comput Biol 2024;20:e1012260, Figure 1. CC BY 4.0.", "w": 1400, "h": 441}]}
```

### Does learning beat a catalogue?

Not clearly, which is the finding that matters most. A systematic review and meta-analysis of tool performance (PROSPERO CRD420261342739) compiled 28 drug-level evaluations from seven tools and compared the approaches ([Peng 2026](https://doi.org/10.3390/microorganisms14081824)):

| Approach | Pooled sensitivity |
| --- | --- |
| Rule-based tools | 0.920 |
| Machine learning tools | 0.899 |
| Hybrid tools | 0.951 |

Overall pooled sensitivity was 0.930 (95% CI 0.907 to 0.948) and specificity 0.962 (0.929 to 0.981), with sensitivity highest for rifampicin (0.960) and isoniazid (0.933) and lowest for pyrazinamide (0.860). The authors note that these tool-level comparisons rest on only seven analyses, so the ranking is exploratory rather than settled.

The honest summary: **machine learning has not yet clearly beaten curated rules for first-line drugs, and the hybrid approach, which uses both, looks the most promising.**

### Where performance actually varies

A third meta-analysis, of 39 studies and 144,623 genomes across six maintained open-access tools, asked what drives the variation ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)). Its meta-regression found that **rifampicin resistance prevalence was the dominant predictor of decreased specificity** across first-line drugs (β −1.5 to −3.6 on the logit scale, false discovery rate q < 0.05).

That is a statement about where a tool is used, not about the tool. The same software performs differently in a high-resistance referral centre and in a low-resistance community setting, which is the reason a published accuracy figure cannot be assumed to transfer.

### What the reviews ask for before clinical use

The machine learning review is explicit about what is missing, and the list is a checklist for judging any such paper:

- **Formal risk-of-bias assessment**, which most studies did not carry out.
- **Pre-registered protocols.**
- **External validation** on data from a different source than the training set.
- **Comparative benchmarking** against the clinical tools already in use.
- **Prospective clinical validation** before deployment.

A model reporting excellent accuracy on a held-out split of its own training data has demonstrated almost nothing about clinical use.

### A systematic review of the published models

A systematic review surveyed machine learning models predicting resistance from whole genome sequencing data, covering 15 studies and 20 distinct models ([Areeya et al 2026](https://doi.org/10.1186/s12879-026-14318-y)). The picture it gives tells a reader what to expect.

**For isoniazid and rifampicin, almost any model does well.** Among models reporting sensitivity, 13 of 18 reached 90 percent or more for isoniazid, and 16 of 17 reached that for rifampicin. The best model reached an area under the curve of 97.9 percent for isoniazid and 99.1 percent for rifampicin. This makes sense, since resistance to these two drugs is concentrated in a few well-characterised genes.

**For pyrazinamide the spread between models widens.** The lowest reported sensitivity was 56 percent. Simple or purely linear approaches fell well behind genome-wide gradient boosting and attention-based deep networks. The reason is biological: pyrazinamide resistance mutations are scattered across *pncA* rather than concentrated in hotspots.

**Simple models still have a place.** Logistic regression remained competitive with deep networks for several drugs, with a clear advantage in interpretability, and is a reasonable choice with moderate datasets or limited computing capacity.

The authors make one practical point that matters: **the two kinds of error are not equivalent**. Missing resistance leads to an ineffective regimen, treatment failure and continued transmission. Calling a susceptible isolate resistant leads to second-line drugs that are more toxic, more expensive and often less effective. Decision thresholds should therefore be optimised per drug rather than left at a default probability of 0.5.

The review states its own limits: the models were trained on different datasets, with different lineage distributions and different validation designs, so **they cannot be ranked directly against each other**. The authors did not assess risk of bias in the included studies, and study selection was done by a single reviewer.

## See it in practice

A new model reports 99% accuracy for predicting pyrazinamide resistance.

Three questions settle whether this matters. Was it validated on an independent dataset from a different setting, or on a split of the training data? Was it benchmarked against TBProfiler or Mykrobe on the same samples? And what was the resistance prevalence in the validation set, given that prevalence drives specificity? Without answers, 99% is a number about one dataset, not about pyrazinamide.

## Take it away

- Machine learning learns the genotype-to-phenotype mapping from data rather than from a curated catalogue, and is strongest where catalogues are weakest.
- Gradient boosting and attention networks both perform well; one attention model reached an area under the curve of 97.9% for isoniazid and 99.1% for rifampicin.
- Pyrazinamide remains the hardest drug, with sensitivity ranging from 56% to 98% across models.
- Pooled sensitivity was 0.920 for rule-based, 0.899 for machine learning and 0.951 for hybrid tools, so learning has not clearly beaten curated rules.
- Rifampicin resistance prevalence was the dominant predictor of reduced specificity, so published accuracy does not transfer between settings.
- For isoniazid and rifampicin almost every model reaches 90 percent sensitivity or more; for pyrazinamide reported sensitivity falls as low as 56 percent.
- Missing resistance and falsely calling resistance have different consequences, so thresholds should be optimised per drug.
- The models were trained and validated on different datasets, so they cannot be ranked directly against each other.

## Check yourself

```quiz
[
 {"q": "Pooled sensitivity was 0.920 for rule-based, 0.899 for machine learning and 0.951 for hybrid tools. What follows?", "options": ["Machine learning clearly beats catalogues for every drug tested", "Machine learning is not clearly better; hybrids look promising", "Rule-based tools are outdated and should be abandoned", "Hybrid tools are now conclusively proven to be the best"], "answer": 1, "explain": "The comparison rested on only seven tool-level analyses, so it is exploratory rather than settled."},
 {"q": "Which drug remains hardest to predict from the genome?", "options": ["Rifampicin", "Isoniazid", "Pyrazinamide", "Ethambutol"], "answer": 2, "explain": "Pooled sensitivity for pyrazinamide across tools was also the lowest, at 0.860. Sensitivity for pyrazinamide ranged from 56% to 98% across models."},
 {"q": "Meta-regression found rifampicin resistance prevalence was the dominant predictor of decreased specificity. What does that mean?", "options": ["The tools are faulty and must be rewritten entirely", "The same tool performs differently in each setting", "Rifampicin should not be tested where resistance is common", "Specificity matters much less than a tool's sensitivity"], "answer": 1, "explain": "A referral centre with high resistance prevalence and a low-prevalence community setting are not the same validation environment. Published accuracy therefore does not automatically transfer elsewhere."},
 {"q": "A model reports 99% accuracy on a held-out split of its own training data. What has it shown about clinical use?", "options": ["The model is ready to be deployed in clinical practice", "Almost nothing; external validation is still required", "The mutation catalogue is obsolete and can be replaced", "This resistance is easy to predict in every population"], "answer": 1, "explain": "The review also calls for formal risk-of-bias assessment and pre-registered protocols, which most studies lacked."}
]
```

## Key terms

```flashcards
[
 {"front": "Gradient boosting", "back": "An ensemble method that builds many small decision trees in sequence, each correcting the previous one's errors. One of the two strongest families for resistance prediction."},
 {"front": "Attention-based neural network", "back": "A model that learns which parts of the input matter for each prediction and can share information between drugs. One reached an area under the curve of 99.1% for rifampicin."},
 {"front": "Hybrid tool", "back": "A tool combining curated rules with a learned model. Pooled sensitivity 0.951, the highest of the three approaches in an exploratory comparison."},
 {"front": "External validation", "back": "Testing a model on data from a different source than the training set. A split of the training data is not external validation."},
 {"front": "Prevalence effect on specificity", "back": "Rifampicin resistance prevalence was the dominant predictor of decreased specificity, so the same tool performs differently in a referral centre and a community setting."}
]
```

## Further reading

- Areeya HB et al. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y)
- Peng B et al. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824)
- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Areeya HB et al. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13846143/)
