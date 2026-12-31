# Reproducibility and validated pipelines

> The machine is not the analysis. Four versioned components decide what the report says.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-06
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two laboratories sequence the same isolate and report different resistance predictions. Neither made a mistake at the bench. One used a tool version from eighteen months ago, the other masked a different set of repetitive regions, and the mutation catalogue has been revised since.

A sequencing result is not produced by a machine. It is produced by a machine and a pipeline, and only one of those is easy to audit.

## The concept

### A pipeline has a version, and so does everything it uses

Four things decide the output and all four change over time:

1. **The reference genome and its version.** H37Rv NC_000962.3.
2. **The masking scheme.** Which repetitive regions are excluded (lesson 04-07).
3. **The variant calling parameters.** Minimum depth, minimum allele fraction, quality thresholds.
4. **The mutation catalogue.** The WHO catalogue is revised; a variant graded uncertain in one edition may be graded resistance-associated in the next.

A result is reproducible only if all four are recorded with it. A report that says "TB-Profiler" without a version number cannot be reproduced, and cannot be defended if a treatment decision is later questioned.

```media
{"items": [{"kind": "image", "src": "media/mtbseq-pipeline.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12734750/", "title": "The sequential steps of the MTBseq pipeline", "note": "Each step feeds the next: alignment, refinement, pile-up, position lists, variant calling, statistics and strain typing. A change in version or settings at any step can therefore change the final result.", "credit": "Sharma A et al., Microorganisms 2025;13:2685, Figure 1. CC BY 4.0.", "w": 761, "h": 738}]}
```

### How much do tools actually differ

A systematic review and meta-analysis covering 39 studies and 144,623 genomes compared six maintained open-access prediction tools: TB-Profiler, Mykrobe, PhyResSE, MTBseq, GenTB and SAM-TB ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)).

For the two most extensively validated tools, TB-Profiler and Mykrobe:

| Drug | TB-Profiler sensitivity | Mykrobe sensitivity |
| --- | --- | --- |
| Rifampicin | 95.4% (93.5–96.7) | 93.7% (92.0–95.1) |
| Isoniazid | 92.0% (90.4–93.3) | 88.2% (85.5–90.4) |

Specificity for both was about 97% for both drugs. Three findings matter more than the headline numbers:

- **Ethambutol specificity varied across tools from 86.5% to 95.4%**, and **pyrazinamide sensitivity from 49.9% to 80.6%**. For these two drugs the choice of tool changes the answer.
- **For the newer agents, data were too scarce to assess at all.**
- **The dominant predictor of reduced specificity was the prevalence of rifampicin resistance in the study population**, not the lineage composition. A tool validated in a high-resistance setting does not carry its specificity into a low-resistance one.

The authors are explicit about methodological limits: lineage bias, data leakage between training and test sets, and selective sampling may all limit how far these results generalise.

### Validation is not the same as implementation

A scoping review of genomic use for multidrug-resistant TB across thirteen Central and Eastern European countries classified each country on a five-level maturity scale ([Baiceanu 2026](https://doi.org/10.3390/diseases14050172)). Of 28 studies, whole-genome sequencing was used in 23, mostly for resistance prediction; transmission analysis appeared in 19, with inconsistent SNP thresholds and clustering methods between them.

**No country reached the top level, formally integrated genomic surveillance.** Four reached level 3 and nine level 2. The gap is not technological adoption; it is the absence of a defined place for the result inside the national programme.

### What a mature programme looks like

Eight low-incidence jurisdictions running routine real-time sequencing were surveyed ([Denholm 2026](https://doi.org/10.1186/s12889-026-26979-0)). All used it both for genotypic drug susceptibility testing and for assessing transmission. Common features:

- A **multidisciplinary team** interprets results, rather than the laboratory reporting alone.
- Defined systems for **sharing data between jurisdictions**.
- Results used for clinical decisions, outbreak management, targeted active case finding, contact management, **detection of laboratory cross-contamination**, and monitoring of long-term trends.
- Evaluation that is mostly **process-driven**: programmes measure whether the pipeline ran, not whether public health improved. Impact measures are still being proposed.

### Three layers of validation

[Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5) propose validating whole-genome sequencing in three layers. Each answers a different question.

| Layer | Question | Method |
| --- | --- | --- |
| Technical validation | Does the pipeline call the right variants? | Run it on isolates with complete genomes and calculate false-positive and false-negative rates |
| External quality control | Do laboratories get the same result? | Send the same DNA panel to many laboratories, as the Dutch National Institute for Public Health and the Environment does every year |
| Task validation | Is the result right for the question asked? | Resistance prediction: compare with phenotypic testing. Transmission: compare with patient pairs whose epidemiological link is known |

A pipeline that passes for one purpose may not pass for another. Resistance prediction needs to be right only at certain known positions; transmission analysis needs to be right across the genome.

In CRyPTIC data on more than 10,000 isolates, prediction of susceptibility reached 99% sensitivity for rifampicin and isoniazid, and 93 to 96% for ethambutol and pyrazinamide. Prediction is less certain for rare or new mutations, especially for drugs whose resistance mutations are spread across a whole gene, such as *pncA* (pyrazinamide) and *ethA* (ethionamide).

### Reports for readers who are not genomics specialists

Studies of report design recommend avoiding abbreviations, making important information stand out, and including a summary statement. ISO 15189:2012 requires patient identifiers, assay details and the name of the testing laboratory.

## See it in practice

- **Record four things with every result:** pipeline name and version, reference accession, masking scheme, and catalogue edition. Without them the result cannot be reproduced.
- **Re-analyse, do not re-sequence.** When the catalogue is revised, stored reads can be re-run against the new edition. This is one of the strongest arguments for keeping raw data (lesson 04-12).
- **Treat pyrazinamide and ethambutol predictions with more caution** than rifampicin and isoniazid, because tools disagree most there.
- **Validate locally.** A tool's published specificity came from a population with a particular resistance prevalence. Check performance against local phenotypic results before trusting it on local samples.
- **Decide in advance what a result triggers.** A pipeline with no defined action attached to its output is an expensive way to generate files.

## Take it away

- Four versioned components decide a sequencing result: reference, masking, calling parameters and mutation catalogue. All four belong in the report.
- Pooled sensitivity for rifampicin and isoniazid is about 88–95% depending on the tool, but tools disagree substantially on pyrazinamide and ethambutol and have too little data for newer drugs.
- Specificity falls as the resistance prevalence of the validation population rises, so published figures do not transfer unchanged to a different setting.
- Adopting sequencing is not the same as integrating it; in one regional review no country had formally integrated genomic surveillance into its national programme.
- Validation has three layers: technical, external quality control and task-specific. Passing one does not guarantee passing another.

## Check yourself

```quiz
[
 {"q": "Two laboratories report different resistance predictions for the same isolate. What is the most likely explanation?", "options": ["One laboratory contaminated the sample during extraction", "They used different pipeline or catalogue versions", "One of them used a sequencer with much shorter reads", "The strain mutated in between the two laboratory tests"], "answer": 1, "explain": "The same reads analysed with different versioned components give different calls. This is why all four components belong in the report."},
 {"q": "A tool was validated in a setting with high rifampicin resistance. What should you expect when using it where resistance is rare?", "options": ["Identical performance, as the tool has not changed", "Lower specificity, with more false resistance calls", "Higher sensitivity, because fewer strains are resistant", "The tool will not run on drug-susceptible strains"], "answer": 1, "explain": "Resistance prevalence in the validation population was the dominant predictor of specificity, so published figures do not transfer unchanged between settings."},
 {"q": "The WHO mutation catalogue is revised. What is the right response for isolates already sequenced?", "options": ["Culture and sequence all of the isolates again", "Re-analyse the stored reads with the new edition", "Leave them, because old results never change", "Discard the old results and report them as untested"], "answer": 1, "explain": "Stored reads can be re-run at negligible cost. This is one of the main practical reasons to keep raw sequencing data rather than only the final report."},
 {"q": "In the Central and Eastern Europe review, what was the main gap identified?", "options": ["Most laboratories had no access to sequencing equipment", "Sequencing was not integrated into national surveillance", "Laboratory staff had not been trained to do the work", "There were no reference genomes for the local strains"], "answer": 1, "explain": "Sequencing was used in 23 of 28 studies, yet no country had reached formally integrated genomic surveillance. The barrier was programmatic, not technical."}
]
```

## Key terms

```flashcards
[
 {"front": "Pipeline version", "back": "The recorded version of every component that produced a result: software, reference genome, masking scheme, calling parameters and mutation catalogue."},
 {"front": "Re-analysis", "back": "Running stored sequencing reads again against a revised catalogue or pipeline, which gives an updated result without re-sequencing the isolate."},
 {"front": "Local validation", "back": "Checking a prediction tool against local phenotypic results before relying on it, because published accuracy depends on the resistance prevalence of the population it was validated in."},
 {"front": "Implementation maturity", "back": "How far genomic results are embedded in a national programme, from occasional research use to formally integrated surveillance with a defined action for each result."},
 {"front": "Process evaluation", "back": "Measuring whether a system ran as intended rather than whether it improved outcomes. Most sequencing programmes are still evaluated this way."}
]
```

## Further reading

- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Denholm JT et al. Whole genome sequencing for Mycobacterium tuberculosis in public health responses: a review of current practice and enablers in select low-incidence jurisdictions. *BMC Public Health* 2026. [PMID 41840620](https://pubmed.ncbi.nlm.nih.gov/41840620/) · [DOI](https://doi.org/10.1186/s12889-026-26979-0)
- Baiceanu D et al. Multidrug-Resistant Tuberculosis in Central and Eastern Europe: Implementation and Maturity of Whole-Genome Sequencing for Surveillance. *Diseases* 2026. [PMID 42187884](https://pubmed.ncbi.nlm.nih.gov/42187884/) · [DOI](https://doi.org/10.3390/diseases14050172)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
