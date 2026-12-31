# Host transcriptomic signatures

> Reading the immune response instead of hunting the bacterium, and the bar it has to clear.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 09-02
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every test in phase 09 looks for the bacterium. That works when the patient can produce sputum containing enough bacilli, which excludes children, many people with HIV, and anyone with extrapulmonary or early disease.

The host is always available. A few millilitres of blood carry a record of what the immune system is doing, and WHO has made non-sputum biomarker-based tests a development priority ([Zhang 2026](https://doi.org/10.1016/j.jiph.2026.103329)).

## The concept

### What a transcriptomic signature is

Infection changes which genes are transcribed in circulating immune cells. A signature is a small set of those genes whose combined expression separates active tuberculosis from other states. It is measured by PCR or RNA sequencing on blood, not sputum.

Across studies the biology is consistent ([Yan 2026](https://doi.org/10.3389/fcell.2026.1916291)): active and progressive disease shows **interferon-inducible transcription, inflammatory myeloid remodelling, neutrophil and monocyte activation, and antigen-specific T-cell activation**, with **partial normalisation during effective therapy**. That last point is what makes the same measurement usable for treatment monitoring.

### The benchmarks that decide success

WHO target product profiles set the bar, and they differ by purpose ([Zhang 2026](https://doi.org/10.1016/j.jiph.2026.103329)):

| Purpose | Minimum sensitivity | Minimum specificity |
| --- | --- | --- |
| Triage test | 90% | 70% |
| Non-sputum low-complexity diagnostic test | 80% | 98% |

A triage test is allowed to be imprecise because a positive leads to a confirmatory test. A diagnostic test is not, because a positive leads to treatment. **The same signature can pass one bar and fail the other**, which is why "this biomarker works" is never a complete statement.

### How the signatures actually perform

A prospective head-to-head comparison recruited 181 patients with presumptive pulmonary tuberculosis in a high tuberculosis and HIV burden setting and tested 27 published signatures. Four of them, Sweeney3, Kaforou25, Roe3 and BATF2, distinguished active tuberculosis from other conditions regardless of HIV status. But **at 90% specificity their sensitivities, with wide confidence intervals, were well below the 80% benchmark**, so none met the requirement for a confirmatory diagnosis ([Zhang 2026](https://doi.org/10.1016/j.jiph.2026.103329)). A multicentre study in a low-incidence setting reached similar conclusions.

Triage is the more realistic target. RISK6, a six-gene PCR-based signature, achieved sensitivity meeting or approaching the WHO triage criteria at 90% specificity, with subsequent multinational validation supporting its performance ([Zhang 2026](https://doi.org/10.1016/j.jiph.2026.103329)).

### RISK6 in detail

A clinically oriented review of RISK6 reaches a nuanced verdict ([Mamudi 2026](https://doi.org/10.3390/pathogens15050489)): performance is promising but **context-dependent**, it works across diagnosis, progression prediction and treatment monitoring, and its weaknesses are variability across populations and limited evidence in multidrug-resistant disease. The review states plainly that **RISK6 is unlikely to function optimally as a standalone biomarker**, and that its value is greater within an integrated framework combining transcriptomic, microbiological and clinical data.

Heterogeneity across the studies was substantial enough to preclude formal meta-analysis, so the reported performance figures are not directly comparable between papers.

```media
{"items": [{"kind": "image", "src": "media/risk6-spectrum.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13210066/", "title": "The RISK6 score rises from TB infection to incipient and active TB", "note": "Interferon-related genes increase as disease progresses. The figure shows the average trend. In individual patients scores vary and overlap between stages, so the real boundaries are less clear than drawn.", "credit": "Mamudi C et al., Pathogens 2026;15:489, Figure 3. CC BY 4.0.", "w": 708, "h": 474}]}
```

### Where the signatures break

Both reviews name the same limitations:

- **Imperfect specificity against non-TB inflammation.** The interferon response is not specific to tuberculosis.
- **Pregnancy and the postpartum period.** Altered immunity makes signatures derived from non-pregnant cohorts less reliable; a purpose-built model in pregnant and postpartum women reached an area under the curve of 0.97.
- **Children.** Paucibacillary disease and overlapping symptoms, plus significant sex-based differences in expression across 34,694 transcripts in multinational paediatric cohorts.
- **Extrapulmonary disease and HIV**, where more data are needed.

### What they are genuinely good for

The host-response review lists the use cases the evidence supports: sputum-independent triage of symptomatic patients, short-term prediction of progression among exposed contacts, identifying subclinical or incipient disease, monitoring treatment response, and detecting recurrence after treatment ([Yan 2026](https://doi.org/10.3389/fcell.2026.1916291)). That last group is the subject of lesson 07-08.

### How RISK6 is built, and where its strength lies

Looking closely at one signature makes the points above concrete ([Mamudi et al 2026](https://doi.org/10.3390/pathogens15050489)).

**Construction.** RISK6 consists of six genes arranged as paired ratios: three upregulated, *GBP2*, *FCGR1B* and *SERPING1*, and three downregulated, *TUBGCP6*, *TRMT2A* and *SDR39U1*. The upregulated group belongs to interferon-inducible and immune activation pathways; the downregulated group relates to cellular homeostasis and metabolic regulation. Computing ratios between pairs, rather than absolute expression levels, reduces technical variability across platforms and sample conditions, which is why the signature can run on an ordinary quantitative PCR instrument.

**Diagnosis.** Across cohorts, RISK6 separates active tuberculosis from latent infection and healthy individuals with an area under the curve approaching 0.94. But interferon-driven responses also appear in other infectious and inflammatory conditions, so specificity is inherently limited, and the review places RISK6 as a triage tool within an integrated diagnostic framework rather than as a replacement for microbiological testing.

**Predicting progression.** RISK6 performs best within a window of roughly 6 to 9 months before clinical disease, the stage of incipient tuberculosis. Performance declines over longer follow-up. The practical consequence: the signature suits repeated testing at intervals rather than a single baseline measurement.

**Treatment monitoring.** RISK6 scores fall during effective treatment, and transcriptomic change may occur earlier than culture conversion. The review separates two levels of evidence clearly: the decline during effective therapy has been shown across multiple cohorts, whereas using the signature to predict treatment failure remains emerging evidence. There is also no standardised threshold for defining treatment response, and evidence in multidrug-resistant tuberculosis is scarce, precisely where response assessment matters most.

**Quality of the evidence.** The review screened 866 records, read 124 in full, kept 67 as the broader evidence base, and analysed 6 RISK6 studies in depth. Risk-of-bias assessment with QUADAS-2 found that diagnostic studies were predominantly at high risk, concentrated in patient selection and in the reference standard, while the index test domain was at low risk. In other words, the measurement itself is stable; the weakness lies in how people were selected for measurement.

## See it in practice

A clinic proposes using a blood signature to diagnose tuberculosis in patients who cannot produce sputum.

That is asking a triage test to do a diagnostic job. At 90% specificity the published signatures fall well short of the 80% sensitivity benchmark for confirmatory diagnosis, and a positive would commit the patient to months of treatment on a test that was never validated for that purpose. Used as triage, the same signature is defensible: a positive directs the patient to a confirmatory test, a negative reduces the need for one.

## Take it away

- Transcriptomic signatures measure the host immune response in blood, so they work in patients who cannot produce sputum.
- Active disease shows interferon-inducible transcription, myeloid remodelling and T-cell activation, with partial normalisation during effective therapy.
- WHO requires 90% sensitivity and 70% specificity for triage, and 80% sensitivity with 98% specificity for a non-sputum diagnostic test.
- In a prospective comparison of 27 signatures, four separated TB from other conditions but none reached the diagnostic benchmark at 90% specificity.
- RISK6 approaches the triage criteria but is context-dependent and unlikely to work as a standalone biomarker.
- RISK6 uses ratios between gene pairs, which limits technical variability and lets it run on an ordinary quantitative PCR instrument.
- It predicts best within about 6 to 9 months of clinical disease, so it suits repeated testing rather than a single measurement.
- In RISK6 studies the index test itself was at low risk of bias, while high risk lay in patient selection and in the reference standard.

## Check yourself

```quiz
[
 {"q": "What does WHO require of a triage test compared with a non-sputum diagnostic test?", "options": ["The two share one target: 90% sensitivity and 98% specificity", "Triage: 90% sensitive, 70% specific; diagnosis: 80% and 98%", "Triage: 70% sensitive, 90% specific; diagnosis: 98% and 80%", "Triage: only 90% sensitivity; diagnosis: only 98% specificity"], "answer": 1, "explain": "A triage positive leads to a confirmatory test; a diagnostic positive leads to treatment."},
 {"q": "In the prospective comparison of 27 signatures, what happened at 90% specificity?", "options": ["All four leading signatures met the WHO diagnostic target", "Four signatures separated TB, but sensitivity was below 80%", "The signatures performed well only in people with HIV", "No signature could separate TB from other diseases"], "answer": 1, "explain": "Sweeney3, Kaforou25, Roe3 and BATF2 worked regardless of HIV status but did not reach the confirmatory standard."},
 {"q": "What is the review's verdict on using RISK6 alone?", "options": ["Used alone, it is enough for diagnosis and monitoring", "It is more useful with microbiological and clinical data", "It should not be used at all, not even for research purposes", "It is clearly proven in multidrug-resistant TB"], "answer": 1, "explain": "Performance is context-dependent, varies across populations, and evidence in multidrug-resistant disease is limited."},
 {"q": "Why are signatures derived from non-pregnant cohorts less reliable in pregnancy?", "options": ["Larger blood volume dilutes RNA until it cannot be measured", "Immune changes in pregnancy shift the transcriptional baseline", "Blood may not be drawn from pregnant women for this assay", "Pregnant women rarely develop TB, so testing is not needed"], "answer": 1, "explain": "A model built for pregnant and postpartum women reached an area under the curve of 0.97, outperforming existing signatures."}
]
```

## Key terms

```flashcards
[
 {"front": "Transcriptomic signature", "back": "A small set of genes whose combined expression in blood separates active tuberculosis from other states. Measured by PCR or RNA sequencing, not on sputum."},
 {"front": "Target product profile", "back": "WHO's minimum performance specification for a test. Triage requires 90% sensitivity and 70% specificity; a non-sputum diagnostic requires 80% sensitivity and 98% specificity."},
 {"front": "Triage test", "back": "A test whose positive leads to a confirmatory test rather than to treatment, so it may trade specificity for sensitivity."},
 {"front": "RISK6", "back": "A six-gene PCR-based signature usable for diagnosis, progression prediction and treatment monitoring. Context-dependent, and best used within an integrated framework."},
 {"front": "Interferon-inducible transcription", "back": "The dominant transcriptional feature of active tuberculosis in blood. Not specific to tuberculosis, which is the main source of false positives."}
]
```

## Further reading

- Zhang X et al. A narrative review of transcriptomic biomarkers for non-sputum tuberculosis diagnosis and triage: From bench to bedside. *J Infect Public Health* 2026. [PMID 42585900](https://pubmed.ncbi.nlm.nih.gov/42585900/) · [DOI](https://doi.org/10.1016/j.jiph.2026.103329)
- Yan N et al. Host-response biomarkers for precision tuberculosis: from immune transcriptomic signatures to clinical risk stratification. *Front Cell Dev Biol* 2026. [PMID 42707592](https://pubmed.ncbi.nlm.nih.gov/42707592/) · [DOI](https://doi.org/10.3389/fcell.2026.1916291)
- Mamudi C et al. RISK6 as a Translational Host Transcriptomic Signature for Tuberculosis Diagnosis, Treatment Monitoring, and Risk Stratification. *Pathogens* 2026. [PMID 42198615](https://pubmed.ncbi.nlm.nih.gov/42198615/) · [DOI](https://doi.org/10.3390/pathogens15050489)
