# Ethambutol and pyrazinamide

> Two drugs in every regimen, and the two results people trust least.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Pyrazinamide and ethambutol are in almost every regimen and are the two drugs whose susceptibility results people trust least. Phenotypic testing for pyrazinamide is notoriously unreliable, and genotypic prediction for both is the weakest of the first-line drugs.

This lesson is about why, and what to do with a result you only half believe.

## The concept

### Pyrazinamide: a prodrug that only works in acid

Pyrazinamide enters the bacterium and is converted to **pyrazinoic acid** by the enzyme **pyrazinamidase, encoded by *pncA***. In the classic hypothesis the acid accumulates and acidifies the cytoplasm; the molecular target is described below. The drug works mainly on slowly metabolising bacilli in acidic conditions, which is thought to be why it shortens treatment so effectively even though it looks weak in a standard culture.

Resistance is caused overwhelmingly by **loss-of-function mutations scattered across the whole of *pncA* and its promoter** ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)). This is the key difference from *rpoB*:

| | Rifampicin | Pyrazinamide |
| --- | --- | --- |
| Gene | *rpoB* | *pncA* |
| Pattern | a few recurring substitutions in one 81 bp window | hundreds of different mutations anywhere in the gene |
| Prediction | a short probe set works | needs the whole gene, and novel mutations are hard to grade |

Any change that destroys enzyme function will do: missense, frameshift, insertion, deletion, premature stop. Because almost every new patient can carry a new mutation, catalogues accumulate many variants of uncertain significance for pyrazinamide.

Phenotypic testing is also hard, because the assay must be run at acid pH, where *M. tuberculosis* grows poorly and inoculum effects are large. Both routes are weak, which is unusual.

```media
{"items": [{"kind": "image", "src": "media/pnca-mutations-scattered.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9887390/", "title": "Mutations in pncA are spread along the whole gene", "note": "Compare with the rpoB map in lesson 05-03: no short stretch holds most of the mutations. Red marks insertions and deletions. This is why the whole gene must be sequenced and a short set of probes is not enough.", "credit": "Rossini NO and Dias MVB, Genet Mol Biol 2023;46:e20220261, Figure 6. CC BY 4.0. Panel A only, cropped.", "w": 666, "h": 530}]}
```

### What pyrazinamide resistance actually costs the patient

A systematic review and meta-analysis of seven cohort studies in adults with drug-resistant TB found that pyrazinamide resistance was **not significantly associated with overall treatment outcome** (OR 0.77, 95% CI 0.38 to 1.53) but **was consistently associated with delayed sputum culture conversion** ([Edwar 2026](https://doi.org/10.1016/j.jctube.2026.100649)):

| Measure | Pooled estimate |
| --- | --- |
| Crude hazard ratio for culture conversion, phenotypic testing | 0.50 (95% CI 0.39 to 0.71) |
| Crude hazard ratio, genotypic testing | 0.51 (95% CI 0.35 to 0.75) |
| Adjusted hazard ratio, genotypic testing | 0.44 (95% CI 0.29 to 0.68) |

Read it carefully: conversion is slower, roughly half the rate, but the final outcome in these cohorts was not significantly different. Five studies entered the meta-analysis, which is a small evidence base.

### Ethambutol: a shifting target, not an on-off switch

Ethambutol inhibits **arabinosyl transferases**, encoded by the ***embCAB* operon**, which build the arabinan of arabinogalactan and lipoarabinomannan. Resistance comes mostly from substitutions in ***embB*, above all at codon 306** (M306V, M306I, M306L), with contributions from codons 406 and 497 and from *embA* promoter changes ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

Two features make ethambutol awkward:

- **Resistance is graded, not binary.** embB306 substitutions raise the minimum inhibitory concentration to around the critical concentration, so the same strain can test resistant in one laboratory and susceptible in another.
- **embB306 mutations occur in strains that still test susceptible**, and they are associated with the development of further resistance. They are a marker of a strain under drug pressure as much as of ethambutol resistance itself.

### Pyrazinoic acid makes the bacterium destroy the drug's own target

The classic hypothesis held that pyrazinoic acid acidifies the cytoplasm. Recent work supports a more specific target: **PanD**, the enzyme that makes beta-alanine, needed for coenzyme A synthesis.

- Pyrazinoic acid binds the active site of PanD, and resistance mutations in *panD* make it bind more weakly and leave sooner ([Sun 2020](https://doi.org/10.1038/s41467-019-14238-3)).
- Pyrazinoic acid is itself only a weak enzyme inhibitor. Its main effect is to trigger degradation of PanD by the bacterium's own **ClpC1-ClpP** system ([Gopal 2020](https://doi.org/10.1038/s41467-020-15516-1)).

In other words, pyrazinamide acts as a **target degrader**, a strategy now pursued across several disease areas. This also explains why *clpC1* mutations cause resistance to pyrazinoic acid: 8 of 9 sequenced resistant strains with wild-type *panD* carried one ([Yee 2017](https://doi.org/10.1128/aac.02342-16)). All of this is laboratory evidence.

The clinical contribution of these genes is still small. In 296 isolates, mostly extensively drug-resistant, *pncA* alone gave 90% sensitivity and 65% specificity; adding *rpsA* and *panD* could raise sensitivity by about 2% ([Ramirez-Busby 2017](https://doi.org/10.1038/s41598-017-03452-y)).

### Pyrazinamide depends on where the bacteria hide

- **In human macrophages (in vitro):** pyrazinamide accumulates and works best against bacteria in acidified phagosomes. Bedaquiline increases pyrazinamide accumulation through an effect on the host cell ([Santucci 2021](https://doi.org/10.1038/s41467-021-24127-3)).
- **In lesions of C3HeB/FeJ mice:** caseum has a pH of 7.5, a range where pyrazinamide is almost inactive in standard culture ([Irwin 2016](https://doi.org/10.1021/acsinfecdis.5b00127)).
- **In rabbits:** the drug still kills bacteria in necrotic lesions, but slowly ([Blanc 2018](https://doi.org/10.1084/jem.20180518)).

These findings do not fully agree. Human caseum pH also varies: one study of 10 patients taking pyrazinamide measured a median of 5.5, whereas most mature lesions are described as near neutral ([Sarathy 2020](https://doi.org/10.1128/cmr.00159-19)). "Pyrazinamide works in acid" is therefore true but incomplete.

```media
{"items": [{"kind": "image", "src": "media/pyrazinamide-acid-cycle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11361689/", "title": "The path of pyrazinamide (PZA) and pyrazinoic acid (POA) across the bacterial membrane", "note": "Inside the cell PZA becomes POA, which is pumped out. In an acidic setting POA picks up a hydrogen ion, becomes HPOA and moves back in. This loop explains why the drug depends on how acidic the surroundings are.", "credit": "Requena D et al., PLoS One 2024;19:e0309352, Figure 1. CC BY 4.0. Panel A only, cropped.", "w": 1272, "h": 657}]}
```

### Ethambutol occupies the place of both substrates

Structures of the EmbA-EmbB and EmbC-EmbC complexes show ethambutol sitting exactly where both the sugar donor and the acceptor need to bind, with most resistance mutations close by ([Zhang 2020](https://doi.org/10.1126/science.aba9102)).

A single mutation usually raises the minimum inhibitory concentration only modestly. Among 159 multidrug-resistant isolates from China, 109 of 114 ethambutol-resistant isolates had at least one mutation in the associated regions, and high-level resistance went with **several mutations together**. Sequencing embB300-500 plus the *embC*-*embA* intergenic region was 91.2% accurate ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)).

```media
{"items": [{"kind": "image", "src": "media/embb-ethambutol-inhibition.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7305291/", "title": "EmbB adds arabinose to the cell wall, and ethambutol blocks the step", "note": "Part A shows where arabinogalactan sits in the wall. In part B, look at the NV12 band on the chromatogram: it appears when EmbB is present and fades when ethambutol is added. A fainter band means the enzyme made less product.", "credit": "Zhang L et al., Protein Cell 2020;11:505-517, Figure 1. CC BY 4.0.", "w": 750, "h": 312}]}
```

### Each *embB* mutation raises the inhibitory concentration by a different amount

The full text of the study of 159 multidrug-resistant isolates from China gives the minimum inhibitory concentration for each mutation ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)):

| *embB* mutation | Isolates | Median minimum inhibitory concentration (µg/mL) |
| --- | --- | --- |
| M306V | 31 | 8 |
| M306I | 26 | 4 |
| G406A | 10 | 8 |
| Q497R | 9 | 8 |
| G406D | 5 | 4 |

The study called values above 2 µg/mL resistant, so M306I sits right next to the cut-off. Two isolates with M306I were still classed as susceptible, at 2 µg/mL.

How much is sequenced also changes the result:

| Region examined | Sensitivity | Specificity |
| --- | --- | --- |
| embB300-500 | 86.8% | 95.6% |
| All of *embB* | 91.2% | 88.9% |
| All of *embB* plus the *embC*-*embA* intergenic region | 95.6% | 84.4% |

Looking more widely finds more resistant isolates, at the price of more false-resistant results. A *ubiA* mutation on its own was seen only in susceptible isolates, so it should not be read as ethambutol resistance by itself ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)). All isolates were multidrug-resistant, so these proportions do not apply to TB patients in general.

### Pyrazinamide may need help from the host cell

Pyrazinamide has almost no activity at neutral pH in a test tube. Yet in mouse macrophages cultured at neutral pH it still triggered autophagy and reduced bacterial numbers. This did not happen with a resistant *pncA* mutant ([Kim 2012](https://doi.org/10.1016/j.chom.2012.03.008)). The authors propose that autophagy moves bacteria into more acidic compartments, where the drug works well. These are cell data and have not been confirmed in people.

## See it in practice

A sequencing report on a multidrug-resistant isolate gives: *pncA* W68R (uncertain significance), *embB* M306V.

What this supports:

- Treat ethambutol as unreliable. In a multidrug-resistant regimen it was not going to be a core drug anyway.
- *pncA* W68R is a missense change in a gene where loss of function is the rule, so pyrazinamide resistance is plausible but not established. If the regimen depends on pyrazinamide, phenotypic testing is worth requesting despite its limitations.
- Expect slower culture conversion if pyrazinamide resistance is real, and set the clinical team's expectations accordingly, without concluding that the outcome will be worse.

## Take it away

- Pyrazinamide is a prodrug activated by PncA; it works in acidic conditions on slowly metabolising bacilli, which is why it shortens treatment.
- *pncA* mutations are scattered across the whole gene, so prediction needs full-gene sequencing and still produces many variants of uncertain significance.
- Pooled evidence links pyrazinamide resistance to roughly halved rates of culture conversion but not to significantly worse overall outcome.
- Ethambutol resistance centres on *embB* codon 306 and is graded rather than binary, which is why laboratories disagree.
- embB306 substitutions also mark a strain under drug pressure, independent of ethambutol itself.
- Pyrazinoic acid binds PanD and triggers its degradation; *panD* and *clpC1* mutations cause resistance but are far rarer than *pncA* mutations.
- High-level ethambutol resistance usually takes several mutations together.
- *embB* M306V had a median minimum inhibitory concentration of 8 µg/mL but M306I only 4 µg/mL, next to the cut-off; the mutation name helps predict when laboratories will disagree.

## Check yourself

```quiz
[
 {"q": "Why is genotypic prediction harder for pyrazinamide than for rifampicin?", "options": ["pncA is longer than rpoB, so it is hard to sequence fully", "Resistance mutations are scattered all over pncA", "pncA is carried on a plasmid, so it is often lost", "Pyrazinamide resistance has no genetic basis at all"], "answer": 1, "explain": "Any loss-of-function change will do, so catalogues fill with variants of uncertain significance."},
 {"q": "What did the meta-analysis find about pyrazinamide resistance and outcome?", "options": ["Overall outcome was worse, and culture conversion was faster", "Overall outcome was similar, but culture conversion was slower", "Overall outcome was better, and culture conversion was faster", "Neither overall outcome nor culture conversion was affected"], "answer": 1, "explain": "Seven cohorts, five in the meta-analysis. The adjusted hazard ratio for conversion was 0.44."},
 {"q": "Why do laboratories disagree about ethambutol susceptibility?", "options": ["The drug is unstable, so its level in the medium falls", "embB306 mutations bring the MIC close to the breakpoint", "Ethambutol has no target, so it cannot be measured", "Each laboratory uses media with a different pH value"], "answer": 1, "explain": "Resistance is graded rather than binary, so a borderline strain falls on either side depending on the run."},
 {"q": "Why does pyrazinamide shorten treatment despite looking weak in standard culture?", "options": ["It is given at a high dose, so it kills every bacillus", "It acts on slowly metabolising bacilli in acidic conditions", "It blocks efflux, so rifampicin levels in the cell increase", "It kills dividing bacilli even faster than isoniazid does"], "answer": 1, "explain": "Standard culture is not acidic, so the assay underestimates what the drug does inside lesions."}
]
```

## Key terms

```flashcards
[
 {"front": "pncA", "back": "The gene encoding pyrazinamidase, which converts pyrazinamide to pyrazinoic acid. Resistance comes from loss-of-function mutations scattered across the whole gene."},
 {"front": "Pyrazinoic acid", "back": "The active form of pyrazinamide. It binds PanD and triggers its degradation. The drug acts mainly on slowly metabolising bacilli in acidic conditions."},
 {"front": "embB M306V", "back": "The commonest ethambutol-resistance substitution. Raises the minimum inhibitory concentration to around the critical concentration, so results are borderline and laboratories disagree."},
 {"front": "Variant of uncertain significance", "back": "A mutation seen in a resistance gene whose effect on susceptibility has not been established. Common in pncA because so many different mutations occur."},
 {"front": "Sputum culture conversion", "back": "The point at which sputum cultures become negative on treatment. A measure of how fast a regimen clears bacteria, distinct from the final treatment outcome."},
 {"front": "PanD", "back": "The enzyme that makes beta-alanine for coenzyme A. Pyrazinoic acid binds it and triggers its degradation."}
]
```

## Further reading

- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Edwar GT et al. Association of pyrazinamide resistance to treatment outcome in adult drug-resistant tuberculosis patients: a systematic review and meta-analysis. *J Clin Tuberc Other Mycobact Dis* 2026. [PMID 43068210](https://pubmed.ncbi.nlm.nih.gov/43068210/) · [DOI](https://doi.org/10.1016/j.jctube.2026.100649)
- Sun Q et al. The molecular basis of pyrazinamide activity on Mycobacterium tuberculosis PanD. *Nat Commun* 2020. [PMID 31953389](https://pubmed.ncbi.nlm.nih.gov/31953389/) · [DOI](https://doi.org/10.1038/s41467-019-14238-3)
- Gopal P et al. Pyrazinamide triggers degradation of its target aspartate decarboxylase. *Nat Commun* 2020. [PMID 32245967](https://pubmed.ncbi.nlm.nih.gov/32245967/) · [DOI](https://doi.org/10.1038/s41467-020-15516-1)
- Yee M et al. Missense Mutations in the Unfoldase ClpC1 of the Caseinolytic Protease Complex Are Associated with Pyrazinamide Resistance in Mycobacterium tuberculosis. *Antimicrob Agents Chemother* 2017. [PMID 27872068](https://pubmed.ncbi.nlm.nih.gov/27872068/) · [DOI](https://doi.org/10.1128/aac.02342-16)
- Ramirez-Busby SM et al. A Multinational Analysis of Mutations and Heterogeneity in PZase, RpsA, and PanD Associated with Pyrazinamide Resistance in M/XDR Mycobacterium tuberculosis. *Sci Rep* 2017. [PMID 28630430](https://pubmed.ncbi.nlm.nih.gov/28630430/) · [DOI](https://doi.org/10.1038/s41598-017-03452-y)
- Santucci P et al. Intracellular localisation of Mycobacterium tuberculosis affects efficacy of the antibiotic pyrazinamide. *Nat Commun* 2021. [PMID 34155215](https://pubmed.ncbi.nlm.nih.gov/34155215/) · [DOI](https://doi.org/10.1038/s41467-021-24127-3)
- Irwin SM et al. Bedaquiline and Pyrazinamide Treatment Responses Are Affected by Pulmonary Lesion Heterogeneity in *Mycobacterium tuberculosis* Infected C3HeB/FeJ Mice. *ACS Infect Dis* 2016. [PMID 27227164](https://pubmed.ncbi.nlm.nih.gov/27227164/) · [DOI](https://doi.org/10.1021/acsinfecdis.5b00127)
- Blanc L et al. Impact of immunopathology on the antituberculous activity of pyrazinamide. *J Exp Med* 2018. [PMID 30018074](https://pubmed.ncbi.nlm.nih.gov/30018074/) · [DOI](https://doi.org/10.1084/jem.20180518)
- Sarathy JP, Dartois V. Caseum: a Niche for Mycobacterium tuberculosis Drug-Tolerant Persisters. *Clin Microbiol Rev* 2020. [PMID 32238365](https://pubmed.ncbi.nlm.nih.gov/32238365/) · [DOI](https://doi.org/10.1128/cmr.00159-19)
- Zhang L et al. Structures of cell wall arabinosyltransferases with the anti-tuberculosis drug ethambutol. *Science* 2020. [PMID 32327601](https://pubmed.ncbi.nlm.nih.gov/32327601/) · [DOI](https://doi.org/10.1126/science.aba9102) (abstract only read so far)
- Li MC et al. The implications of mutations in multiple genes associated with ethambutol resistance among multidrug-resistant tuberculosis isolates from China. *BMC Microbiol* 2025. [PMID 40025456](https://pubmed.ncbi.nlm.nih.gov/40025456/) · [DOI](https://doi.org/10.1186/s12866-025-03821-y)
- Kim JJ et al. Host cell autophagy activated by antibiotics is required for their effective antimycobacterial drug action. *Cell Host Microbe* 2012. [PMID 22607799](https://pubmed.ncbi.nlm.nih.gov/22607799/) · [DOI](https://doi.org/10.1016/j.chom.2012.03.008)
