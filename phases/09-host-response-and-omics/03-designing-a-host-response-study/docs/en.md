# Designing a host-response study

> Sequencing cannot repair a design. Most failures happen before the first sample is run.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-02
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Most host-response studies that fail do so before a single sample is run. They fail in the design: the cases were collected in one clinic and the controls in another, the samples sat on a bench for different lengths of time, or the comparison group was healthy volunteers when the clinical question was about people with cough.

Sequencing cannot repair a design. This lesson is about the choices made before the laboratory starts.

## The concept

### Choose the comparator the clinic will actually give you

| Study question | Correct comparator | Wrong comparator |
| --- | --- | --- |
| Can this triage people with cough? | Others with cough who do not have TB | Healthy volunteers |
| Can this predict progression? | Exposed, infected people who did not progress | Uninfected people |
| Does this track treatment response? | The same people over time | Different people at different stages |

The third row carries a design choice: **longitudinal beats cross-sectional** for treatment response, because each person is their own control and between-person variation disappears.

```media
{"items": [{"kind": "image", "src": "media/signature-comparator-heatmap.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3734176/", "title": "Why the comparison group decides the conclusion", "note": "The colour bar at the bottom gives each person’s diagnosis. The computer grouped people by gene expression without knowing it. Most healthy controls (blue) fall left of the dotted line; TB (green) falls on the right, mixed with sarcoidosis (grey). Against healthy people alone the signature looks excellent; against other lung disease it is much harder.", "credit": "Bloom CI et al., PLoS One 2013;8:e70630, Figure 1. CC BY 4.0.", "w": 1400, "h": 614}]}
```

### Four sources of variation you must control

1. **Time of day.** Immune gene expression follows a circadian rhythm. Draw cases and controls at similar times.
2. **Time to stabilisation.** RNA in whole blood changes within minutes. The interval between venepuncture and the stabilising tube must be short and recorded.
3. **Cell composition.** Much of a whole-blood signature reflects which cells are present, not what each cell is doing. Record a full blood count on the same sample.
4. **Batch.** Reagent lot, extraction day, sequencing run and technician all leave fingerprints.

### The batch problem

Leek and colleagues showed that batch effects are widespread in high-throughput data and can be large enough to produce entirely spurious findings when batch is correlated with the outcome. The failure mode is simple: run all the cases in March and all the controls in June, and the "disease signature" is partly a March signature.

The defences, in order of strength:

1. **Randomise samples across batches.** Cases and controls in every batch.
2. **Record batch for every sample** as a variable, so it can be modelled.
3. **Include bridging samples**, the same control material in every run.
4. Only then use computational correction (ComBat, surrogate variable analysis, or batch as a covariate).

Computational correction cannot recover information that confounding destroyed. If batch and disease are perfectly correlated, no algorithm can separate them.

### Sample size

Power for a transcriptomic study depends on effect size and the number of tests, not on an intuition about "enough patients". For discovery, tens of samples per group may find a large interferon effect; for a prediction model that will generalise, hundreds are needed, across more than one site. Every signature that failed external validation had an internal validation that looked fine.

```match
{"prompt": "Match the design flaw to its consequence", "pairs": [["Cases and controls processed in different months", "Batch effect mistaken for disease signal"], ["Healthy volunteers as comparator", "Accuracy that collapses in a real clinic"], ["No full blood count recorded", "Cannot tell cell composition from cell activation"], ["Single-site derivation only", "Model fails on external validation"]]}
```

### How much harm batch effects do

Two examples show that the consequences do not stay inside the paper ([Yu et al 2024](https://doi.org/10.1186/s13059-024-03401-9)).

In one clinical trial, the RNA extraction solution was changed partway through. That technical change shifted the gene-based risk score, and **162 patients were misclassified, 28 of whom received an incorrect or unnecessary chemotherapy regimen**.

The second example is a widely reported biological conclusion: that differences between human and mouse exceed differences between tissues within a species. Reanalysis showed the human and mouse data were generated three years apart under different designs. After batch correction, samples clustered by tissue rather than by species. The original conclusion was a batch effect read as biology.

### Where batch effects enter the data

| Stage | Common sources |
| --- | --- |
| Study design | Samples not randomised to batches; a small biological effect that technical variation can swamp |
| Sample collection and storage | Centrifugal force, time and temperature before centrifugation, tube and anticoagulant type, freeze-thaw cycles |
| Running the experiment | RNA enrichment protocol, instrument and laboratory, signal drift over time and sample run order on mass spectrometry platforms |
| Data analysis | Pipeline and parameters, reference database, handling of missing values |

Two entries matter particularly for TB work. Time and temperature before centrifugation substantially change plasma protein and metabolite levels, so different habits between clinics are enough to create a batch effect. On liquid chromatography mass spectrometry platforms the signal drifts over a run, so **sample run order is itself a variable to randomise**, not only the day.

### The order of the defences

The authors rank the solutions in the order they should be applied, and stress that perfect randomisation is close to impossible in multi-centre or longitudinal studies. So:

1. Randomise as far as the study allows, and where it cannot, **record as many technical factors as possible**, because a variable that was never recorded cannot enter the model.
2. Establish standard operating procedures at the outset, for the wet laboratory and for the analysis, using the same software version with the same parameters.
3. Include replicate or reference samples in every batch.
4. Only then apply a correction algorithm, and assess the batch effect both before and after correction.

The last step carries a risk that is rarely discussed: **over-correction**. A correction algorithm has to capture the batch effect while preserving the biological signal, so it can overfit and cost both statistical power and generalisation to new data.

The authors also point to another route. The Quartet project found that most inter-laboratory variation was technical rather than biological, and proposed moving from absolute values to **ratios against a common reference material run in the same batch**. Ratio-based data are far more resistant to batch effects.

## See it in practice

- **Write the analysis plan before the first sample.** Which comparison, which covariates, which threshold rule. Pre-registration protects you from the temptation of the better-looking subgroup.
- **Keep a sample log with times, not just dates.** Venepuncture time, stabilisation time, freezer time.
- **Treat site as a variable, not a nuisance.** Multi-site is the only way to show generalisability, so plan for it rather than apologising for it later.
- **Store aliquots.** The platform you will want in three years does not exist yet.
- **Report STARD-style.** The reporting standards used for diagnostic accuracy in lesson 11-12 apply here too.

```reveal
[
 {"q": "Why does a full blood count belong in a transcriptomics study?", "a": "Because whole-blood expression is a weighted average over the cells present. A rise in a neutrophil gene may mean more neutrophils rather than more active ones, and only a cell count can distinguish the two."},
 {"q": "If you have already run cases and controls in separate batches, can ComBat fix it?", "a": "No. When batch and outcome are perfectly confounded, removing the batch effect also removes the disease effect. The data can describe the problem but cannot answer the question."}
]
```

## Take it away

- The comparator group should be the differential diagnosis, not healthy volunteers.
- Control time of day, time to RNA stabilisation, cell composition and batch, and record all four.
- Randomise samples across batches first; computational correction is the last defence, not the first.
- Longitudinal designs are stronger than cross-sectional ones for treatment response.
- Single-site derivation with internal validation routinely fails externally.
- A single change of RNA extraction solution misclassified 162 patients and sent 28 to an incorrect chemotherapy regimen, so batch effects are a safety issue, not just noise.
- Sample run order on mass spectrometry platforms also needs randomising, and correction algorithms can overcorrect, removing biological signal.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Batch effect | Noise | Systematic, non-biological difference between groups of samples processed together |
| Confounding | A bias | A variable related to both the exposure and the outcome, which makes the two inseparable |
| External validation | Testing it again | Testing the fixed model, unchanged, on data from a different site and population |

## Further reading

- Leek JT et al. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Gupta RK, Turner CT et al. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Zak DE et al. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Yu Y et al. Assessing and mitigating batch effects in large-scale omics studies. *Genome Biol* 2024. [PMID 39363244](https://pubmed.ncbi.nlm.nih.gov/39363244/) · [DOI](https://doi.org/10.1186/s13059-024-03401-9) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11447944/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Mann T et al. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Gillespie SH et al. Developing biomarker assays to accelerate tuberculosis drug development: defining target product profiles. *Lancet Microbe* 2024. [PMID 38735303](https://pubmed.ncbi.nlm.nih.gov/38735303/) · [DOI](https://doi.org/10.1016/S2666-5247%2824%2900085-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482786/)
