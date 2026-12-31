# The WHO mutation catalogue

> The step that turns a mutation into a clinical statement, and the one nobody names.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sequencing pipeline reports a mutation. Something has to decide whether that mutation means the patient should change treatment. That something is the **WHO mutation catalogue**, and it is the piece of the chain people most often forget to name.

## The concept

### What the catalogue is

The catalogue is a list of mutations in resistance-associated genes, each graded by how strongly the evidence links it to phenotypic resistance. The grading comes from matching genotype to phenotype across tens of thousands of isolates, using statistical thresholds, not from expert opinion alone.

The grades are five:

| Grade | Meaning |
| --- | --- |
| 1 | Associated with resistance |
| 2 | Associated with resistance, interim |
| 3 | Uncertain significance |
| 4 | Not associated with resistance, interim |
| 5 | Not associated with resistance |

**Grade 3 is the largest category for most drugs**, and it is the one that causes trouble. "Uncertain" does not mean susceptible and does not mean resistant; it means the evidence is insufficient. A report that silently treats grade 3 as susceptible is making a clinical decision that the catalogue declined to make.

```media
{"items": [{"kind": "image", "src": "media/who-rpob-grading-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12844990/", "title": "How WHO grades confidence in a mutation, using rpoB", "note": "PPV is positive predictive value. \"Solo\" counts resistant isolates that carry only the mutation in question. Rare mutations seldom reach the required count, so they often stop at interim or uncertain. Uncertain does not mean harmless.", "credit": "Soidah S et al., Pathogens 2025;15:16, Figure 3. CC BY 4.0.", "w": 750, "h": 644}]}
```

### Why the edition matters

The catalogue is revised. Mutations move between grades as data accumulate, and most movement is from grade 3 upward as rarer variants finally reach the threshold of evidence. A result produced against one edition is not interchangeable with a result produced against a later one.

This is why lesson 04-10 insists that the catalogue edition be recorded with every report, and why stored reads are worth keeping: when the catalogue is revised, re-analysis gives an updated answer without re-sequencing.

### How well does catalogue-based prediction work

Two recent meta-analyses give the current position.

A systematic review and meta-analysis of six maintained open-access tools found pooled performance for TB-Profiler of 95.4% sensitivity and about 97% specificity for rifampicin, and 92.0% sensitivity for isoniazid; pyrazinamide sensitivity ranged from 49.9% to 80.6% across tools, and data on newer drugs were too scarce to assess ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)).

A second meta-analysis, of 28 drug-level evaluations from seven tools, pooled sensitivity at **0.930 (95% CI 0.907 to 0.948)** and specificity at **0.962 (95% CI 0.929 to 0.981)** ([Peng 2026](https://doi.org/10.3390/microorganisms14081824)). By drug:

| Drug | Pooled sensitivity |
| --- | --- |
| Rifampicin | 0.960 (95% CI 0.934 to 0.976) |
| Isoniazid | 0.933 (95% CI 0.906 to 0.953) |
| Pyrazinamide | 0.860 (95% CI 0.800 to 0.904) |

The same analysis compared algorithm types and found pooled sensitivity of 0.920 for rule-based tools against 0.899 for machine-learning ones. The difference is small and the comparison is exploratory, so it does not establish that one approach beats the other.

The pattern across both reviews is consistent and worth carrying: **rifampicin and isoniazid prediction is good enough to act on; pyrazinamide is not; newer drugs have too little data to assess.**

```media
{"items": [{"kind": "image", "src": "media/wgs-tools-first-line-accuracy.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13463831/", "title": "Sensitivity (top) and specificity (bottom) of six tools that predict resistance from genomes", "note": "Each colour is one tool and the dotted line is the WHO minimum target. For rifampicin (RIF) the tools are nearly equal. For pyrazinamide (PYR) sensitivity varies widely and mostly misses the target.", "credit": "Dewaele K et al., J Clin Microbiol 2026;64:e0032126, Figure 2. CC BY 4.0.", "w": 748, "h": 361}]}
```

### What the catalogue cannot do

- It grades mutations one at a time. **Epistasis**, where two mutations together behave differently from either alone, is outside its design.
- It cannot grade a mutation nobody has seen before. Novel variants arrive as grade 3 by default.
- It says nothing about how far above the breakpoint the minimum inhibitory concentration sits, which is what lesson 05-08 was about.

### Why so many mutations stay at grade 3

Grading a mutation needs enough isolates that carry it. Data on Rv0678 (*mmpR5*) from South Africa show why that is hard. The study found 73 different variants of the gene ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)):

| Isolates carrying the variant | Variants | Share |
| --- | --- | --- |
| Only 1 | 48 | 66% |
| Exactly 2 | 10 | 14% |
| 3 or more | 15 | 21% |

For a variant seen once, statistics cannot separate the effect of the mutation from chance. One complementary approach groups variants by their effect on the protein, for example pooling all truncating mutations. Pooled this way, the rise in minimum inhibitory concentration is clear, but the authors themselves do not recommend using predicted truncation for direct clinical interpretation yet ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)).

The *embB* gene is the opposite case. In the study of 159 isolates from China, the six mutations significantly associated with ethambutol resistance (M306I, M306L, M306V, G406A, G406D, Q497R) were all already grade 1 in the catalogue ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)). Mutations that recur often gather evidence early.

### The catalogue is anchored to the phenotype, so it inherits the phenotypic threshold

Every grade in the catalogue is derived by matching mutations against phenotypic drug susceptibility results. Those phenotypic results in turn depend on the critical concentration or epidemiological cut-off chosen, as lesson 05-08 sets out. When the phenotypic threshold is off, catalogue and phenotype disagree even though neither is wrong.

A study in Chennai shows this with data. The authors sequenced 28 wild-type strains whose minimum inhibitory concentrations sat above the WHO cut-off but at or below the one they observed, and checked them against the second edition of the WHO mutation catalogue. None carried a known resistance mutation ([Dusthackeer et al 2026](https://doi.org/10.3389/fmicb.2026.1739149)). Judged on phenotype at the WHO cut-off alone, these 28 strains would look resistant with no catalogue explanation.

The reverse happens too. In the eastern Ethiopia study, eight strains carried *embB* variants while remaining phenotypically susceptible to ethambutol, and the sensitivity of genome-based prediction for streptomycin was only 27.8 percent ([Abdela et al 2026](https://doi.org/10.1099/mgen.0.001902)).

When the two results disagree, the first question is not which one is wrong, but at what concentration the phenotype was measured and which version of the catalogue was used.

## See it in practice

A report lists *katG* S315T (grade 1), *gyrA* A90V (grade 1) and *pncA* V139A (grade 3), with catalogue edition and pipeline version recorded.

Act on the two grade 1 calls. For the grade 3 call, say explicitly in the report that the significance is uncertain and that pyrazinamide susceptibility is undetermined by sequencing; if the regimen depends on pyrazinamide, request phenotypic testing. Keep the reads, because a later catalogue edition may reclassify V139A, and re-analysis is cheap.

## Take it away

- The WHO catalogue is what turns a mutation into a clinical statement, and its edition belongs in every report.
- Grades run 1 to 5; grade 3, uncertain significance, is the largest category for most drugs and must not be read as susceptible.
- Pooled sensitivity across tools is about 0.93 overall, 0.96 for rifampicin, 0.93 for isoniazid and 0.86 for pyrazinamide.
- Rule-based and machine-learning tools performed similarly (0.920 against 0.899) in an exploratory comparison.
- The catalogue grades mutations individually, so epistasis and novel variants fall outside it.
- Of 73 Rv0678 variants in South Africa, 66% were seen in a single isolate, which is why many variants of this gene struggle to leave grade 3.
- The catalogue is anchored to phenotypic results, so a shifted phenotypic threshold alone can make catalogue and phenotype disagree.

## Check yourself

```quiz
[
 {"q": "A mutation is graded 3 in the catalogue. How should the report read it?", "options": ["As susceptible, since resistance is not proven", "As resistant, so as to keep the patient safe", "As uncertain, because the evidence is insufficient", "As a sequencing error that need not be reported"], "answer": 2, "explain": "Treating grade 3 as susceptible makes a clinical decision the catalogue declined to make."},
 {"q": "Pooled sensitivity across tools was 0.96 for rifampicin and 0.86 for pyrazinamide. What follows?", "options": ["Predictions for both drugs can be acted on in the same way", "Rifampicin can be acted on; pyrazinamide needs checking", "Sequencing results should not be used for either of these drugs", "Pyrazinamide is more reliable, because pncA is shorter than rpoB"], "answer": 1, "explain": "This pattern is consistent across both meta-analyses and reflects how mutations are distributed in rpoB and pncA."},
 {"q": "Why should the catalogue edition be recorded with every report?", "options": ["Only to complete the paperwork for an audit", "A mutation's grade can change between editions", "Each edition needs a different type of sequencer", "Each new edition deletes all previous mutations"], "answer": 1, "explain": "This is also why stored reads are valuable: re-analysis under a newer edition is cheap."},
 {"q": "What is epistasis, and why does it limit the catalogue?", "options": ["Two mutations in one codon; the catalogue cannot read such codons", "Two mutations that interact; the catalogue grades each one alone", "A mutation in non-coding DNA; the catalogue covers only genes", "A sequencing artefact; the catalogue has no means to filter it"], "answer": 1, "explain": "Compensatory mutations are the clearest TB example, and they are the subject of lesson 05-12."}
]
```

## Key terms

```flashcards
[
 {"front": "WHO mutation catalogue", "back": "The graded list of mutations in resistance-associated genes that converts a sequencing result into a susceptible or resistant call."},
 {"front": "Grade 3", "back": "Uncertain significance. The evidence is insufficient to decide. Not the same as susceptible, and the largest category for most drugs."},
 {"front": "Catalogue edition", "back": "The version of the catalogue used to interpret a result. Mutations move between grades across editions, so the edition belongs in the report."},
 {"front": "Epistasis", "back": "Two mutations together producing an effect different from either alone. The catalogue grades mutations individually, so epistasis lies outside it."},
 {"front": "Re-analysis", "back": "Running stored reads against a newer catalogue edition. Gives an updated interpretation without re-sequencing the isolate."}
]
```

## Further reading

- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Peng B et al. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824)
- Roberts LW et al. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3)
- Li MC et al. The implications of mutations in multiple genes associated with ethambutol resistance among multidrug-resistant tuberculosis isolates from China. *BMC Microbiol* 2025. [PMID 40025456](https://pubmed.ncbi.nlm.nih.gov/40025456/) · [DOI](https://doi.org/10.1186/s12866-025-03821-y)
- Dusthackeer A et al. Wild-type MIC distribution and evaluation of epidemiological cut-offs of second-line TB-drugs. *Front Microbiol* 2026. [PMID 41889647](https://pubmed.ncbi.nlm.nih.gov/41889647/) · [DOI](https://doi.org/10.3389/fmicb.2026.1739149) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13013479/)
- Abdela MG et al. Whole-genome sequencing-based genomic diversity, drug resistance and genomic clustering of Mycobacterium tuberculosis in eastern Ethiopia. *Microb Genom* 2026. [PMID 43147054](https://pubmed.ncbi.nlm.nih.gov/43147054/) · [DOI](https://doi.org/10.1099/mgen.0.001902) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13844042/)
