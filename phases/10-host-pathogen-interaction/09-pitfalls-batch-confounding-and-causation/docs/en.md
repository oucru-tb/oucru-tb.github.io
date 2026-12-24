# Pitfalls: batch, confounding and causation

> "Mtb induces glycolysis" is four words of causation supported by a correlation.

**Phase:** 10 Host-pathogen interaction
**Type:** Learn
**Prerequisites:** 09-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

"Mtb infection induces glycolysis in macrophages." Four words of causation in a sentence supported by a correlation. Did the bacterium drive the shift, did the macrophage shift in order to fight, or did a third factor move both? The experiment as usually done cannot say.

This lesson is the one to carry out of the phase, because it applies to every result in it.

## The concept

### Three ways a correlation arises

| Pattern | Example |
| --- | --- |
| A causes B | Mtb downregulates SIRT3, which reprograms mitochondrial metabolism |
| B causes A | Metabolic state of the macrophage determines whether Mtb replicates |
| C causes both | Infection dose varies between wells, driving both bacterial burden and host response |

Infection biology is unusually prone to the third, because almost everything scales with how many bacteria entered the cell.

### What raises a correlation to a cause

1. **Intervene on one side.** Knock out the host gene, delete the bacterial gene, add the inhibitor. The LpqN and CBL work did this; so did the VPS18 and MMGT1 screens.
2. **Dose-response.** An effect that scales with the perturbation is harder to explain away.
3. **Rescue.** Restoring the gene restores the phenotype, which excludes an off-target effect.
4. **Temporal ordering.** In dual RNA-seq, which transcriptome moved first.
5. **A second, independent system.** The same result in primary cells and in an animal.

Rescue is the step most often skipped and the one reviewers should ask for.

### Specific traps in this phase

**Multiplicity of infection.** A difference between conditions may simply be a difference in how many bacteria got in. Report it, and where possible analyse per infected cell.

**Survivor bias.** Cells that died are absent from your data. If a treatment kills the most heavily infected cells, the survivors look healthier and less infected, and nothing you measure caused that.

**Batch, again.** Lesson 09-03 applies to every layer here.

**Reverse causation in human studies.** A plasma marker measured at diagnosis may be a consequence of disease, not a cause of it. Only pre-diagnosis samples, as in the GC6-74 metabolomics cohort, can separate the two.

**Selection by sorting.** Discussed in lessons 10-02 and 10-04 and worth repeating: the population you analysed is the population that survived to be sorted.

```case
{"title": "Is it causal?", "steps": [{"text": "Infected macrophages show higher glycolytic gene expression than uninfected ones in the same well. What is the first alternative explanation to exclude?", "options": [{"label": "That infected and uninfected cells differ in ways unrelated to infection, including which cells took up bacteria in the first place", "next": 1, "ok": true}, {"label": "Sequencing error", "next": 2}, {"label": "The glycolysis genes are misannotated", "next": 2}]}, {"text": "Right. You repeat with heat-killed bacteria and still see the shift. What does that tell you?", "options": [{"label": "The shift can be driven by bacterial components without live infection, so it is not caused by intracellular replication", "next": 3, "ok": true}, {"label": "The experiment failed", "next": 2}]}, {"text": "Those are technical concerns, not the main confounder here. The cells that phagocytose readily may already differ from those that do not.", "options": [{"label": "Go back", "next": 0}]}, {"text": "Correct, and that is a useful narrowing. The next step would be a bacterial mutant lacking the relevant component, with rescue by complementation.", "options": []}]}
```

### Where batch effects come from

[Yu et al. 2024](https://doi.org/10.1186/s13059-024-03401-9) group the sources of batch effects by stage of a study:

| Stage | Common sources |
| --- | --- |
| Design | Samples not randomised across batches; selection by a feature such as age, sex or outcome |
| Collection and storage | Centrifugation force, time and temperature before spinning, storage conditions |
| Preparation | Reagent lots, the person pipetting, the RNA enrichment protocol |
| Measurement | Sequencer, depth, run quality, laboratory |

Two things worth remembering from this paper:

- Batch effects are more dangerous the smaller the biological effect you are looking for. A large difference still shows through the noise; a small one does not.
- Single-cell data suffers more than bulk data, because RNA input is low, the share of zero counts is high and cell-to-cell variation is large.

### When batch matches the comparison exactly

The worst case is one group per batch. No correction algorithm can then separate batch from biology, because the two move together. Yu et al. offer a fix at the design stage: include a reference sample in every batch, and express each study sample as a ratio to that reference.

Two examples in the paper show what is at stake:

- In a clinical trial, changing the RNA extraction solution shifted a gene expression risk score. As a result, 162 patients were classified incorrectly, and 28 of them received an inappropriate or unnecessary chemotherapy regimen.
- One report held that gene expression differs more between humans and mice than between tissues within a species. Reanalysis showed that the data for the two species were generated three years apart under different designs. After batch correction, samples clustered by tissue rather than by species.

### How to check your own data

1. Plot a principal component analysis. If samples cluster by batch rather than by biological group, batch is driving the data.
2. Plot relative log expression to see samples that sit apart from the rest.
3. Test whether principal components correlate with technical variables such as run date, operator and reagent lot.
4. Run the same reference sample in every batch and watch how far it drifts.

Note that correction can also remove real biological signal. When the comparison groups are spread unevenly across batches, over-correction removes exactly the difference you are after. Report results before and after correction.

### Design it away instead of correcting later

- Randomise samples across batches, and balance the comparison groups within each batch.
- Record collection date, processing date, reagent lot, operator and instrument. What you do not record you cannot check later.
- Keep the protocol fixed through the study, or, if it must change, change it mid-batch and record it.
- In longitudinal studies, process all samples from one person in the same batch, or time and batch will coincide.

### The same error when reading biomarker studies

[Mann et al. 2026](https://doi.org/10.1016/j.lanmic.2026.101580) assessed 46 systematic reviews of TB biomarkers: 40 on detection, 7 on progression and 6 on treatment monitoring. Their main conclusion is that most primary studies were at high risk of selection bias, and that accuracy estimates varied widely.

Selection bias here is a form of confounding. When cases and controls are recruited in two different places, the marker may simply be telling those places apart. The authors call for studies comparing markers head to head in one representative population.

When you read a biomarker study, ask:

1. Where were the controls recruited, and did they go through the same sampling procedure as the cases?
2. Were samples from both groups processed in the same batch?
3. Was the cut-off chosen on this same dataset, or tested again in an independent one?
4. Are results reported in the population where the test would be used, not only in people with obvious disease?

## See it in practice

- **Write the causal claim as a sentence with an arrow.** If you cannot, you do not have one.
- **Report multiplicity of infection and bacterial burden per cell.** Always.
- **Ask for the rescue.** In your own work and when reviewing others'.
- **Use pre-diagnosis samples for human causal questions.** Cross-sectional markers at diagnosis cannot distinguish cause from consequence.
- **Say "associated with" when that is what you have.** It costs nothing and protects the reader.

## Take it away

- A correlation in infection biology has three explanations, and the third, a shared cause such as infection dose, is especially common.
- Intervention, dose-response, rescue, temporal ordering and a second system are what raise correlation towards causation.
- Rescue by complementation is the most frequently omitted control.
- Survivor bias, sorting selection and reverse causation are the specific traps of host-pathogen work.
- Human markers measured at diagnosis cannot separate cause from consequence; only pre-diagnosis sampling can.
- When batch coincides exactly with the comparison groups, no algorithm can separate them; only the design can.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Multiplicity of infection | The dose | The ratio of bacteria to cells at the start, which scales almost every downstream measurement |
| Rescue, complementation | A control | Restoring the deleted gene and showing the phenotype returns, excluding off-target effects |
| Reverse causation | A confounder | The outcome causing the measured exposure, rather than the other way round |

## Further reading

- Leek JT et al. Tackling the widespread and critical impact of batch effects in high-throughput data. *Nat Rev Genet* 2010. [PMID 20838408](https://pubmed.ncbi.nlm.nih.gov/20838408/) · [DOI](https://doi.org/10.1038/nrg2825)
- Smulan LJ et al. Sirtuin 3 downregulation in Mycobacterium tuberculosis-infected macrophages reprograms mitochondrial metabolism and promotes cell death. *mBio* 2021. [PMID 33531400](https://pubmed.ncbi.nlm.nih.gov/33531400/) · [DOI](https://doi.org/10.1128/mBio.03140-20)
- Penn BH et al. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Jani C et al. VPS18 contributes to phagosome membrane integrity in Mycobacterium tuberculosis-infected macrophages. *Sci Adv* 2025. [PMID 39888996](https://pubmed.ncbi.nlm.nih.gov/39888996/) · [DOI](https://doi.org/10.1126/sciadv.adr6166)
- Yu Y et al. Assessing and mitigating batch effects in large-scale omics studies. *Genome Biol* 2024. [PMID 39363244](https://pubmed.ncbi.nlm.nih.gov/39363244/) · [DOI](https://doi.org/10.1186/s13059-024-03401-9) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11447944/)
- Mann T et al. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
