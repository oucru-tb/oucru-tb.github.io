# What interaction means and how to study it

> Studying one side at a time is studying half a conversation.

**Phase:** 10 Host-pathogen interaction
**Type:** Learn
**Prerequisites:** 09-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Phase 09 measured the host. Phases 02 and 04 measured the bacterium. Both are incomplete, because the thing that determines outcome is neither of them alone. A bacterial gene is only virulent in a particular host cell; a host gene is only protective against a particular strain.

Studying one side at a time is studying half a conversation.

## The concept

### What "interaction" actually means

The word is used loosely. Three distinct meanings, which need different experiments:

| Meaning | Example | The experiment that tests it |
| --- | --- | --- |
| Physical contact | An Mtb protein binds a human protein | Affinity purification, mass spectrometry, structural work |
| Reciprocal regulation | Mtb changes macrophage gene expression and vice versa | Dual RNA-seq, time course |
| Statistical interaction | A bacterial genotype matters only in a particular host genotype | Both genotypes measured in the same population |

The third is the strict statistical sense: the effect of one factor depends on the level of the other. It is also the rarest, because it needs both sides genotyped in enough people.

```media
{"items": [{"kind": "image", "src": "media/interaction-scales.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13098198/", "title": "Host and pathogen interaction at three scales: cell, tissue, organism", "note": "Top row: cells exposed to the same infection end differently, with replication, clearance or persistence. Bottom row: those differences carry up to tissue and whole body. When you say interaction, say which scale you measured.", "credit": "Redondo JA et al., mSystems 2026;11:e0180425, Figure 1. CC BY 4.0.", "w": 736, "h": 662}]}
```

### The physical map

Penn and colleagues used affinity tag purification with mass spectrometry to build a map of **187 Mtb-human protein-protein interactions involving 34 secreted Mtb proteins**. One pairing proved functional: the secreted Mtb protein **LpqN** binds the human ubiquitin ligase **CBL**. An *lpqN* mutant was attenuated in macrophages, and removing CBL restored its growth. Separately, CBL-deficient macrophages were more resistant to viral infection, showing that CBL regulates a switch between antibacterial and antiviral immunity.

That is a complete chain: a map, a hypothesis from the map, a genetic test of the hypothesis, and a mechanism of broader importance.

### Which models allow which questions

| Model | Allows | Does not allow |
| --- | --- | --- |
| Macrophage cell line | Scale, screens, cheap genetics | Tissue structure, adaptive immunity |
| Primary human macrophages | Human genetic variation | Standardisation, large screens |
| Mouse | In vivo, genetics, cost | Human-like necrotic granulomas in common strains |
| C3HeB/FeJ mouse | Necrotic, hypoxic lesions | Still a mouse |
| Zebrafish larva | Live imaging of granuloma formation | Lungs, adaptive immunity at larval stage |
| Macaque | The full human spectrum, latency and disease | Cost, ethics, numbers |

Scanga and Flynn's review sets out why non-human primates recapitulate the full spectrum of human outcomes, including latency, and why that makes them the reference model despite the cost. Kramnik's work identified the **sst1** locus, which is why the C3HeB/FeJ mouse forms necrotic lesions that ordinary laboratory strains do not, and which is the reason mouse drug studies are not all equivalent.

```match
{"prompt": "Match the question to the right model", "pairs": [["Does this bacterial gene matter inside a human macrophage?", "Primary human macrophages"], ["Does this drug penetrate a necrotic lesion?", "C3HeB/FeJ mouse"], ["How does a granuloma form, watched live?", "Zebrafish larva"], ["Does this vaccine prevent infection across the full disease spectrum?", "Macaque"]]}
```

### One example that runs through all three meanings

The clearest way to see how the three meanings differ is to follow one body of work through all of them. The study of how Mtb causes cough is such an example ([Naqvi et al 2026](https://doi.org/10.1038/s41564-026-02533-x)).

Cough is both a sign of disease and the route of transmission. The authors asked why some Mtb strains activate sensory neurons more strongly than others. Strain HN878, a lineage 2 or Beijing strain, carries an intact *pks1-15* gene and so makes **phenolic glycolipid**, while lineage 4 strains such as Erdman and H37Rv carry a frameshift mutation in that gene and make none.

**Binding and activation.** Lipid extract from HN878 activated nociceptive neurons more strongly than extract from Erdman. Purified phenolic glycolipid raised intracellular calcium in mouse dorsal root ganglion neurons, in nodose ganglion neurons, and in human dorsal root ganglion neurons.

**Genetic evidence.** An HN878 strain deleted for *pks1-15* lost most of its neuron-activating capacity, and the complemented strain regained it. This is exactly the standard set out above: a binding partner is only a hypothesis until a genetic test is done, here both deletion and complementation.

**Structure-activity relationship.** By synthesising analogues, the authors showed the saccharide chain carries the activity, while the lipid part of the molecule is dispensable. Trisaccharide and tetrasaccharide forms activated neurons at picomolar to nanomolar concentrations, while monosaccharide and disaccharide forms needed far higher concentrations.

**Organism-level evidence.** Nebulised purified phenolic glycolipid significantly increased the number of coughs in guinea pigs at the higher dose. Mass spectrometry of lung homogenate from guinea pigs infected with HN878 found phenolic glycolipid in the picomolar range, the same range that activated neurons in culture.

**Mechanism and a point of intervention.** Activation lagged capsaicin by about 50 to 100 seconds, suggesting a diffusible mediator. That mediator is extracellular ATP, released through pannexin channels and acting on neuronal P2X3 purinergic receptors. Blocking that receptor with gefapixant abolished the effect.

Note that a protein interaction map alone would have given none of these conclusions. The chain of reasoning here runs from a difference between strains, through a purified molecule, through deletion and complementation, to a measurable outcome in a living animal, and then to a drug that blocks the mechanism.

## See it in practice

- **State which sense of interaction you mean.** Reviewers and readers will otherwise assume the strictest one.
- **A binding partner is a hypothesis.** Affinity purification generates candidates, many of which are abundance artefacts. The functional genetics is the evidence.
- **Choose the model from the question, not from the budget.** Where budget decides, say so in the limitations rather than overclaiming.
- **Mouse strain is a variable to report.** A result in C57BL/6 and a result in C3HeB/FeJ can differ because of lesion structure, not because one experiment was wrong.

## Take it away

- Interaction has three meanings: physical binding, reciprocal regulation, and statistical dependence between host and bacterial genotype.
- Penn and colleagues mapped 187 Mtb-human protein interactions and showed LpqN binds CBL, which governs a switch between antibacterial and antiviral immunity.
- Each model answers a different question; cell lines give scale, zebrafish give live imaging, C3HeB/FeJ mice give necrotic lesions, macaques give the full spectrum.
- The sst1 locus explains why only some mouse strains form necrotic, human-like lesions, so strain must be reported as part of the result.
- The full evidence chain for phenolic glycolipid and cough runs from a difference between strains, through deletion and complementation, to measured coughs in guinea pigs.
- Neuronal activation works through extracellular ATP and the P2X3 receptor, and blocking that receptor with gefapixant abolishes it.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Interaction | Things affecting each other | Depending on context: physical binding, reciprocal regulation, or statistical dependence between two factors |
| Attenuated | Weakened | A mutant that grows less well than wild type in a defined model, which is a model-specific claim |
| Interactome | A network | A set of measured candidate binding partners, with a false-positive rate that depends on the method |

## Further reading

- Penn BH et al. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Scanga CA, Flynn JL. Modeling tuberculosis in nonhuman primates. *Cold Spring Harb Perspect Med* 2014. [PMID 25213189](https://pubmed.ncbi.nlm.nih.gov/25213189/) · [DOI](https://doi.org/10.1101/cshperspect.a018564)
- Kramnik I et al. Genetic control of resistance to experimental infection with virulent Mycobacterium tuberculosis. *Proc Natl Acad Sci U S A* 2000. [PMID 10890913](https://pubmed.ncbi.nlm.nih.gov/10890913/) · [DOI](https://doi.org/10.1073/pnas.150227197)
- Tobin DM et al. Host genotype-specific therapies can optimize the inflammatory response to mycobacterial infections. *Cell* 2012. [PMID 22304914](https://pubmed.ncbi.nlm.nih.gov/22304914/) · [DOI](https://doi.org/10.1016/j.cell.2011.12.023)
- Naqvi KF et al. Mycobacterial phenolic glycolipid triggers ATP-mediated neuronal signalling and cough. *Nat Microbiol* 2026. [PMID 43078934](https://pubmed.ncbi.nlm.nih.gov/43078934/) · [DOI](https://doi.org/10.1038/s41564-026-02533-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13811848/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Warner DF et al. Mycobacterium tuberculosis biology, pathogenicity and interaction with the host. *Nat Rev Microbiol* 2025. [PMID 40588584](https://pubmed.ncbi.nlm.nih.gov/40588584/) · [DOI](https://doi.org/10.1038/s41579-025-01201-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/)
- Chai Q et al. Host-pathogen interactions in tuberculosis: from immunological mechanisms to translational applications. *Cell Insight* 2026. [PMID 42598086](https://pubmed.ncbi.nlm.nih.gov/42598086/) · [DOI](https://doi.org/10.1016/j.cellin.2026.100352) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13471215/)
- Reichmann MT et al. A co-evolutionary perspective on humans and Mycobacterium tuberculosis in the era of systems biology. *Elife* 2026. [PMID 41499279](https://pubmed.ncbi.nlm.nih.gov/41499279/) · [DOI](https://doi.org/10.7554/eLife.108175) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12779266/)
