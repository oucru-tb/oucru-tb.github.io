# Blood transcriptomics: from signature to score

> Seventeen signatures, one meta-analysis, and a sobering answer about what they actually measure.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A signature is a list of genes and a rule. Dozens have been published. They have different sizes, different genes, and different authors who all report excellent performance. A clinician reading this literature reasonably asks: which one should I use, and is any of them good enough?

The honest answer came from a meta-analysis, not from any single paper.

## The concept

### From a long list to a short score

Berry's 393 transcripts were a discovery, not a product. Making a usable test meant shrinking the list and turning it into one number.

| Signature | Size | What it was built for |
| --- | --- | --- |
| Berry 393 / 86 | 393, then 86 | Discovery; active TB versus other diseases |
| Sweeney 3 | 3 genes: GBP5, DUSP3, KLF2 | Diagnosis of active pulmonary TB, from 14 datasets in 10 countries |
| RISK11, RISK6, RISK4 | 11, 6, 4 | Risk of progression |
| Zak 16 (ACS COR) | 16 | Prediction of progression in adolescents |

**The score** is usually the difference between the mean expression of the up-regulated genes and the mean of the down-regulated genes, after normalisation. One number, one threshold.

```media
{"items": [{"kind": "image", "src": "media/signature-genes-network.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7113839/", "title": "Genes in eight transcriptional signatures and their shared regulators", "note": "Panel A: each column is a signature, and a coloured box is a gene it contains. Few genes overlap. Panel B: most of the genes still trace back to IFNG and STAT1, so different lists are measuring the same interferon response.", "credit": "Gupta RK et al., Lancet Respir Med 2020;8:395-406, Figure 1. CC BY 4.0.", "w": 758, "h": 628}]}
```

### Sweeney's three genes

A multi-cohort analysis of 14 datasets, 2,572 samples, adults and children, 10 countries, derived three genes from three discovery datasets and validated them in the remaining eleven. Areas under the ROC curve were 0.90 against healthy controls, 0.88 against latent infection and 0.84 against other diseases. The score was not confounded by HIV status, drug resistance or BCG vaccination, and it fell during treatment.

### The meta-analysis that set expectations

Gupta, Turner and colleagues took 17 published signatures and tested them head to head on pooled individual participant data from four prospective cohorts: 1,126 samples, 183 of them from 127 people who went on to develop TB, in South Africa, Ethiopia, The Gambia and the UK.

The headline findings matter more than any single signature:

- **Eight signatures performed equivalently.** Areas under the curve for incipient TB over two years ranged from 0.70 to 0.77. Signature size, from 1 to 25 transcripts, made no difference.
- **Performance depends almost entirely on how close the person is to falling ill.** Using a specificity-favouring threshold, sensitivity over 24 months was 25% to 40%; over the last 3 months before diagnosis it was 47% to 81%.
- **Positive predictive value is low.** At a pre-test probability of 2%, PPV was 7% to 9% over 24 months and 11% to 14% over 3 months.
- **No signature met the WHO target product profile over two years.** They only approach the benchmark when applied over a 3 to 6 month window.

The conclusion is not that signatures fail. It is that they measure **short-term risk**, so they would have to be used with serial testing in a selected high-risk group.

```media
{"items": [{"kind": "image", "src": "media/signature-roc-by-time.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7113839/", "title": "Accuracy of eight signatures by time from sampling to disease", "note": "The closer a curve is to the top left corner, the better the test. Compare 0 to 24 months with 0 to 3 months: signatures predict better when disease is near. The eight curves nearly overlap, so none is clearly superior.", "credit": "Gupta RK et al., Lancet Respir Med 2020;8:395-406, Figure 3. CC BY 4.0.", "w": 716, "h": 728}]}
```

```calc
pre-test-probability
```

## See it in practice

- **Read any new signature paper through three questions.** What was the comparator group? What was the time window to disease? What was the pre-test probability in the setting?
- **Do not be impressed by the number of genes.** The meta-analysis showed one transcript can do as well as twenty-five. A smaller signature is easier to turn into a cartridge, not more accurate.
- **A low PPV is not a defect, it is arithmetic.** With 2% pre-test probability, even a very specific test will produce more false positives than true ones. The response is to raise pre-test probability by choosing who you test.
- **Serial testing changes the question.** Testing a household contact every six months is a different proposition from testing once, and the evidence supports the former.

```order
{"prompt": "Put these in the order the field moved", "items": ["Berry 2010: 393-transcript discovery signature", "Sweeney 2016: 3-gene signature validated across 14 datasets", "Zak 2016: prospective prediction of progression in adolescents", "Gupta and Turner 2020: head-to-head meta-analysis sets realistic expectations", "WHO target product profile for incipient TB tests"]}
```

## Take it away

- A signature is a gene list plus a rule that produces one score.
- Sweeney's three genes (GBP5, DUSP3, KLF2) reached AUCs of 0.84 to 0.90 across 14 datasets and were not confounded by HIV, resistance or BCG.
- In a head-to-head meta-analysis of 17 signatures, eight performed equivalently, with AUCs of 0.70 to 0.77 for incipient TB over two years, regardless of size.
- Signatures measure short-term risk: sensitivity rises sharply within 3 months of diagnosis, and no signature met the WHO benchmark over a full two years.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Incipient TB | Early TB | Infection that will progress to disease, before symptoms or a positive bacterial test |
| Signature score | The test result | A single number computed from the chosen transcripts by a fixed formula |
| Target product profile | A wish list | A WHO document stating the minimum and optimal accuracy a test must reach to be useful |

## Further reading

- WHO. Target product profile for a diagnostic test to predict progression to tuberculosis disease (incipient TB). 2024. [WHO](https://www.who.int/publications/i/item/9789240092013)
- Sweeney TE et al. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Gupta RK, Turner CT et al. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Zak DE et al. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Berry MPR et al. An interferon-inducible neutrophil-driven blood transcriptional signature in human tuberculosis. *Nature* 2010. [PMID 20725040](https://pubmed.ncbi.nlm.nih.gov/20725040/) · [DOI](https://doi.org/10.1038/nature09247)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Zhang X et al. A narrative review of transcriptomic biomarkers for non-sputum tuberculosis diagnosis and triage: From bench to bedside. *J Infect Public Health* 2026. [PMID 42585900](https://pubmed.ncbi.nlm.nih.gov/42585900/) · [DOI](https://doi.org/10.1016/j.jiph.2026.103329)
- Yan N et al. Host-response biomarkers for precision tuberculosis: from immune transcriptomic signatures to clinical risk stratification. *Front Cell Dev Biol* 2026. [PMID 42707592](https://pubmed.ncbi.nlm.nih.gov/42707592/) · [DOI](https://doi.org/10.3389/fcell.2026.1916291) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13547665/)
- Greenan-Barrett J et al. Single-gene transcripts for subclinical tuberculosis: an individual participant data meta-analysis. *Lancet Microbe* 2025. [PMID 41046860](https://pubmed.ncbi.nlm.nih.gov/41046860/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101186)
