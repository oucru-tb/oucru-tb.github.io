# Computer-aided detection for chest X-rays

> A score on a film, a threshold set by the programme, and everything that follows from both.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 09-05
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Chest radiography is the oldest screening tool in tuberculosis and still one of the most useful. Its limitation has never been the image; it is that someone has to read it, and in most high-burden settings there are not enough people who can.

Computer-aided detection reads the film and returns a number.

## The concept

### What the software does

A deep learning model trained on labelled radiographs returns an **abnormality score**, usually from 0 to 100, expressing how tuberculosis-like the image is. The programme chooses a **threshold**: above it, the patient goes for a confirmatory molecular test; below it, they do not.

The threshold, not the model, determines what the tool does in practice. A low threshold catches more disease and sends more people for testing; a high one saves tests and misses more. This is the same triage logic as lesson 07-06, with the same consequence: the tool is calibrated to the programme's purpose, not shipped with a single correct setting.

```media
{"items": [{"kind": "image", "src": "media/cad-heatmap.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13649030/", "title": "Software output on a chest X-ray with an abnormality score of 95", "note": "Red and yellow mark the areas the software finds most abnormal. The colour map tells the reader where to look, not what the cause is. A high score is a reason for confirmatory testing, not a diagnosis of TB.", "credit": "Yonally Phillips E et al., PLOS Glob Public Health 2026;6:e0007429, Figure 2. CC BY 4.0.", "w": 1043, "h": 1161}]}
```

### Where WHO stands

A state-of-the-art review drawing on WHO policy documents, independent validation initiatives and studies published between 2010 and 2026 summarises the position ([Nguyen 2026](https://doi.org/10.3390/diagnostics16081127)): computer-aided detection on chest radiographs is **the most mature artificial intelligence application in tuberculosis** and is recommended by WHO for screening and triage in people **aged 15 years and over**, in specific contexts.

Across studies its sensitivity is **comparable to human readers**. But performance varies by product, by population and by imaging conditions, which is why **local threshold calibration is necessary** rather than optional. A threshold that worked in one country's prevalence survey is not transferable to another country's clinic.

### Why vendor figures overstate performance

The review is direct about the methodological problem: many studies use curated or enriched datasets that do not reflect the clinical spectrum of a routine screening population. Vendor-developed datasets may contain a higher proportion of radiographically obvious disease, or images taken under optimised conditions, which inflates reported accuracy. Spectrum bias and case-control design are the named culprits.

This is why independent evaluation matters. An independent validation platform using real-world radiographs from several low- and middle-income countries can compare multiple products under identical conditions, support analysis by subgroup, and give reproducible evidence for procurement and version control.

### What implementation actually delivers

Experience from low- and middle-income countries is encouraging and specific ([Vijayan 2026](https://doi.org/10.1093/bjro/tzag007)). Chest radiography works as a triage tool, multiple models have increased the number of cases detected in high-burden settings, and adopting the software improved both diagnostic accuracy and turnaround time. A point worth noting: the software identifies radiological involvement **irrespective of clinical symptoms**, which is how subclinical disease (lesson 11-02) gets found.

The broader opportunity is a unified pathway: one chest radiograph read for several chest disorders at once, with linkage to the right care for each, which is more defensible economically than a tuberculosis-only programme.

```media
{"items": [{"kind": "image", "src": "media/cad-threshold-tradeoff.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13114820/", "title": "Choosing the threshold: sensitivity (solid line) against the number of confirmatory tests (dashed line)", "note": "Raising the threshold cuts confirmatory tests, but also cuts the number of cases found. These are illustrative curves, not data from a specific product.", "credit": "Nguyen HTT et al., Diagnostics (Basel) 2026;16:1127, Figure 1. CC BY 4.0.", "w": 718, "h": 381}]}
```

### Governance

The review adapts WHO principles into a checklist that any programme should be able to answer:

- Define intended use, target population and the clinical role of the tool.
- Ensure human oversight and accountability for decisions informed by it.
- Use independently validated tools, and verify locally.
- Monitor performance across subgroups, to promote equity.
- Protect data privacy and define data ownership.
- Plan for sustainability, version updates and post-market surveillance.

Version updates deserve emphasis. A vendor can change the model, and a threshold calibrated against the old version may no longer mean what it meant.

### Other modalities

Computed tomography analysis, point-of-care ultrasound interpretation, cough and stethoscope sound analysis, clinical risk models and genomic resistance prediction are all being developed. The review's assessment is the same for all of them: promising but heterogeneous, and most require further independent validation and prospective evaluation.

### A real-world implementation assessment in Tanzania

Numbers from a validation paper are one thing; how the software behaves inside a routine programme is another. A retrospective analysis of screening data from 11,923 people at Tanzania's mobile vans shows that gap ([Mzurikwao et al 2026](https://doi.org/10.1186/s12879-026-13460-x)). The vans carried a digital X-ray unit, CAD4TB version 6 and GeneXpert, which the programme uses as the confirmatory test in the field.

**Most of the study's findings are about workflow, not about the algorithm.** The intended protocol was that the operator reads the film first, checks it against the software, and refers only suggestive cases for GeneXpert. Practice differed: one van recorded no X-ray readings in its register, and two others sent everyone screened for GeneXpert regardless of what the film or the score said. The data also contained negative scores, corresponding to images that were not chest X-rays being uploaded into the software.

**Comparing human readers with the confirmatory test shows why an assistive tool is wanted.** At the two vans with all three data types, operators flagged 818 people as suggestive, of whom only 15 were GeneXpert-positive. As a share of everyone screened at those two vans, the human readers flagged 12 percent, the software at a score of 30 flagged 0.63 percent, and 0.69 percent were GeneXpert-positive. The readers here were experienced radiographers rather than radiologists, and the authors state that as part of the context.

**The threshold behaved exactly as theory predicts.** At the manufacturer's default of 50, 8 of the 47 GeneXpert-positive cases fell below the threshold. At 30, 43 of 47 positives fell above it, or 91.5 percent.

**But this study cannot establish which threshold is right, and the authors say so plainly.** Because GeneXpert was not applied to everyone under the same rule, the sample carries verification bias, no unbiased ROC curve could be constructed, and neither sensitivity nor specificity could be calculated. There were only 47 confirmed cases in total, too few for any performance figure to stand. The authors classify their paper as an implementation assessment rather than a diagnostic accuracy study, and call for a prospective, protocol-adherent study to set a national threshold.

This is the point to take away when reading about a new tool: the quality of routine data decides whether a question can be answered at all, and a study that states its own limits honestly remains useful, as long as it is not cited as though it had proven a threshold.

## See it in practice

A programme buys a product advertised at 95% sensitivity and deploys it at the vendor's default threshold.

Two assumptions in that sentence are unsafe. The 95% probably comes from an enriched dataset with more obvious disease than a screening population will present, and the default threshold was calibrated for a different prevalence. The programme should calibrate the threshold on its own radiographs against its own confirmatory testing, monitor performance by age and sex, and recalibrate after any version update.

## Take it away

- Computer-aided detection returns an abnormality score, and the threshold the programme chooses determines what the tool does.
- WHO recommends it for screening and triage in people aged 15 and over in specific contexts; it is the most mature artificial intelligence application in tuberculosis.
- Sensitivity is comparable to human readers, but varies by product, population and imaging conditions, so local calibration is necessary.
- Vendor datasets enriched for obvious disease inflate reported accuracy; independent validation on real-world images is the corrective.
- Implementation in low- and middle-income countries has increased case detection and shortened turnaround, and finds disease regardless of symptoms.
- In a Tanzanian implementation assessment, operators flagged 818 people as suggestive but only 15 were confirmed positive.
- The default threshold of 50 missed 8 of 47 confirmed positives, while a threshold of 30 kept 43 of 47.
- When the confirmatory test is not applied to everyone under the same rule, sensitivity and specificity cannot be calculated, so no threshold can be set from those data.

## Check yourself

```quiz
[
 {"q": "What determines what computer-aided detection does in a programme?", "options": ["The architecture of the neural network", "The threshold set for the abnormality score", "The skill of the radiographer on duty", "The accuracy that the vendor has claimed"], "answer": 1, "explain": "A low threshold catches more disease and sends more people for testing; a high one saves tests and misses more."},
 {"q": "Who does WHO recommend computer-aided detection for?", "options": ["All ages, including young children, in any setting", "People aged 15 and over, for screening and triage", "Only people who already have clear TB symptoms", "Only people who live in low-incidence settings"], "answer": 1, "explain": "It is the most mature artificial intelligence application in tuberculosis, with sensitivity comparable to human readers."},
 {"q": "Why do vendor-reported accuracy figures tend to overstate real-world performance?", "options": ["The software is badly written and fails on real machines", "Curated datasets hold more obvious disease than real life", "Radiologists often disagree with one another on the images", "Images from the field are too small for software to read"], "answer": 1, "explain": "Spectrum bias and case-control design are the named problems; independent validation on real-world images is the corrective."},
 {"q": "Why must a threshold be recalibrated after a vendor version update?", "options": ["Regulations require this to be repeated every year", "The model has changed, so the old threshold may not hold", "Images from newer machines have a higher resolution", "Thresholds expire by themselves after a period of use"], "answer": 1, "explain": "Post-market surveillance and version control are part of the WHO-derived governance checklist."}
]
```

## Key terms

```flashcards
[
 {"front": "Abnormality score", "back": "The number a computer-aided detection system returns for a chest radiograph, expressing how tuberculosis-like the image is."},
 {"front": "Threshold calibration", "back": "Choosing the score above which a patient is sent for confirmatory testing. Must be done locally, because performance varies by population and imaging conditions."},
 {"front": "Spectrum bias", "back": "A dataset containing more obvious disease than the population the test will be used on, which inflates reported accuracy."},
 {"front": "Independent validation", "back": "Evaluation of multiple products on real-world images under identical conditions, by someone other than the vendor. Supports procurement and version control."},
 {"front": "Post-market surveillance", "back": "Monitoring a deployed tool over time, including after version updates, since a model change can alter what a calibrated threshold means."}
]
```

## Further reading

- Nguyen HTT et al. Artificial Intelligence for Tuberculosis Screening and Detection: From Evidence to Policy and Implementation. *Diagnostics (Basel)* 2026. [PMID 42072753](https://pubmed.ncbi.nlm.nih.gov/42072753/) · [DOI](https://doi.org/10.3390/diagnostics16081127)
- Vijayan S et al. Artificial intelligence-assisted chest X-ray for tuberculosis case finding in low- and middle-income countries: implementation experiences and impact. *BJR Open* 2026. [PMID 41908062](https://pubmed.ncbi.nlm.nih.gov/41908062/) · [DOI](https://doi.org/10.1093/bjro/tzag007)
- Mzurikwao D et al. Artificial intelligence on chest X-ray for tuberculosis screening in Tanzania: a multicentre evaluation. *BMC Infect Dis* 2026. [PMID 42070033](https://pubmed.ncbi.nlm.nih.gov/42070033/) · [DOI](https://doi.org/10.1186/s12879-026-13460-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13289455/)
