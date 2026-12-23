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

Pyrazinamide enters the bacterium and is converted to **pyrazinoic acid** by the enzyme **pyrazinamidase, encoded by *pncA***. The acid accumulates and acidifies the cytoplasm, which is why the drug works mainly on semi-dormant bacilli in acidic conditions, and why it shortens treatment so effectively even though it looks weak in a standard culture.

Resistance is caused overwhelmingly by **loss-of-function mutations scattered across the whole of *pncA* and its promoter** ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)). This is the key difference from *rpoB*:

| | Rifampicin | Pyrazinamide |
| --- | --- | --- |
| Gene | *rpoB* | *pncA* |
| Pattern | a few recurring substitutions in one 81 bp window | hundreds of different mutations anywhere in the gene |
| Prediction | a short probe set works | needs the whole gene, and novel mutations are hard to grade |

Any change that destroys enzyme function will do: missense, frameshift, insertion, deletion, premature stop. Because almost every new patient can carry a new mutation, catalogues accumulate many variants of uncertain significance for pyrazinamide.

Phenotypic testing is also hard, because the assay must be run at acid pH, where *M. tuberculosis* grows poorly and inoculum effects are large. Both routes are weak, which is unusual.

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

## See it in practice

A sequencing report on a multidrug-resistant isolate gives: *pncA* W68R (uncertain significance), *embB* M306V.

What this supports:

- Treat ethambutol as unreliable. In a multidrug-resistant regimen it was not going to be a core drug anyway.
- *pncA* W68R is a missense change in a gene where loss of function is the rule, so pyrazinamide resistance is plausible but not established. If the regimen depends on pyrazinamide, phenotypic testing is worth requesting despite its limitations.
- Expect slower culture conversion if pyrazinamide resistance is real, and set the clinical team's expectations accordingly, without concluding that the outcome will be worse.

## Take it away

- Pyrazinamide is a prodrug activated by PncA; it works in acidic conditions on semi-dormant bacilli, which is why it shortens treatment.
- *pncA* mutations are scattered across the whole gene, so prediction needs full-gene sequencing and still produces many variants of uncertain significance.
- Pooled evidence links pyrazinamide resistance to roughly halved rates of culture conversion but not to significantly worse overall outcome.
- Ethambutol resistance centres on *embB* codon 306 and is graded rather than binary, which is why laboratories disagree.
- embB306 substitutions also mark a strain under drug pressure, independent of ethambutol itself.

## Check yourself

```quiz
[
 {"q": "Why is genotypic prediction harder for pyrazinamide than for rifampicin?", "options": ["pncA is longer than rpoB", "Resistance mutations are scattered across the whole of pncA rather than concentrated in one short region", "pncA is on a plasmid", "Pyrazinamide has no genetic resistance mechanism"], "answer": 1, "explain": "Any loss-of-function change will do, so catalogues fill with variants of uncertain significance."},
 {"q": "What did the meta-analysis find about pyrazinamide resistance and outcome?", "options": ["Worse overall outcome and faster conversion", "No significant difference in overall outcome, but roughly halved rates of culture conversion", "Better outcome", "No effect on either"], "answer": 1, "explain": "Seven cohorts, five in the meta-analysis. The adjusted hazard ratio for conversion was 0.44."},
 {"q": "Why do laboratories disagree about ethambutol susceptibility?", "options": ["The drug is unstable", "embB306 substitutions raise the minimum inhibitory concentration to around the critical concentration, so results sit at the boundary", "Ethambutol has no genetic target", "Media differ in pH"], "answer": 1, "explain": "Resistance is graded rather than binary, so a borderline strain falls on either side depending on the run."},
 {"q": "Why does pyrazinamide shorten treatment despite looking weak in standard culture?", "options": ["It is given at high dose", "Its active form works in acidic conditions on semi-dormant bacilli that other drugs reach poorly", "It blocks rifampicin efflux", "It kills faster than isoniazid"], "answer": 1, "explain": "Standard culture is not acidic, so the assay underestimates what the drug does inside lesions."}
]
```

## Key terms

```flashcards
[
 {"front": "pncA", "back": "The gene encoding pyrazinamidase, which converts pyrazinamide to pyrazinoic acid. Resistance comes from loss-of-function mutations scattered across the whole gene."},
 {"front": "Pyrazinoic acid", "back": "The active form of pyrazinamide. It acidifies the cytoplasm, which is why the drug acts on semi-dormant bacilli in acidic conditions."},
 {"front": "embB M306V", "back": "The commonest ethambutol-resistance substitution. Raises the minimum inhibitory concentration to around the critical concentration, so results are borderline and laboratories disagree."},
 {"front": "Variant of uncertain significance", "back": "A mutation seen in a resistance gene whose effect on susceptibility has not been established. Common in pncA because so many different mutations occur."},
 {"front": "Sputum culture conversion", "back": "The point at which sputum cultures become negative on treatment. A measure of how fast a regimen clears bacteria, distinct from the final treatment outcome."}
]
```

## Further reading

- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Edwar GT et al. Association of pyrazinamide resistance to treatment outcome in adult drug-resistant tuberculosis patients: a systematic review and meta-analysis. *J Clin Tuberc Other Mycobact Dis* 2026. [PMID 43068210](https://pubmed.ncbi.nlm.nih.gov/43068210/) · [DOI](https://doi.org/10.1016/j.jctube.2026.100649)
