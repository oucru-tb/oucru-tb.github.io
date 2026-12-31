# Tn-seq and gene essentiality

> Breaking every gene on purpose to find out which ones the bacterium cannot do without.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 02-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The *M. tuberculosis* genome was published more than two decades ago, and **many of its genes still have no known function** ([Winkler 2023](https://doi.org/10.1111/mmi.15103)). Sequencing produces gene lists far faster than experiments confirm what the genes do, and that gap is the reason a drug target cannot simply be read off a genome.

Functional genomics closes the gap by breaking genes on purpose and seeing what happens.

## The concept

### Why mycobacteria are difficult

Two properties have held the field back ([Stamilla 2025](https://doi.org/10.1002/mbo3.70206)): a **slow replication rate**, so every experiment takes weeks rather than hours, and an **impermeable cell envelope**, which limits how efficiently DNA can be introduced. Techniques that are routine in *E. coli* needed to be rebuilt for this organism.

### Transposon insertion sequencing

A transposon inserts itself at random positions in the genome, disrupting whatever gene it lands in. Make a library of hundreds of thousands of such mutants, grow them together under a chosen condition, then sequence across the insertion sites and count how often each one appears.

The logic is comparative ([Nolan 2025](https://doi.org/10.1016/j.jbc.2025.110231)): **the abundance of each mutant, relative to the starting library, estimates how much that gene contributed to fitness under that condition.**

| Observation | Interpretation |
| --- | --- |
| No insertions recovered in a gene | Essential under this condition |
| Insertions depleted | Contributes to fitness |
| Insertions unchanged | Dispensable here |
| Insertions enriched | Disruption is advantageous here |

Four variants were published in 2009, named TraDIS, Tn-seq, INSeq and HITS. They differ only in the transposon used and in how the sequencing library is prepared; the underlying idea is the same ([Nolan 2025](https://doi.org/10.1016/j.jbc.2025.110231)).

The approach has reshaped understanding of pathogenesis, biofilm development, polymicrobial interactions and antimicrobial resistance across bacteria.

```media
{"items": [{"kind": "image", "src": "media/tnseq-workflow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12173739/", "title": "The steps of transposon insertion sequencing", "note": "Each bacterium in the library carries one transposon (red) inserted at random. DNA is fragmented, transposon-containing pieces are amplified, sequenced and mapped to the reference genome. Stretches of the genome ring with no insertions may hold essential genes.", "credit": "Nolan LM et al., J Biol Chem 2025;301:110231, Figure 1. CC BY 4.0.", "w": 748, "h": 276}]}
```

### "Essential" is conditional

This is the point that is most often lost. A gene called essential is essential **under the condition tested**. A gene dispensable in rich broth may be required in a macrophage, in a mouse, or under acid or hypoxic stress. Likewise a gene essential in the laboratory may be dispensable in the host, where metabolites are available that the medium does not supply.

The practical consequence for drug discovery: a target list from standard culture conditions is a starting point, not a conclusion, and the interesting experiment is usually the comparison between conditions.

### The genetic toolkit around it

The review of genetic tools traces the progression ([Stamilla 2025](https://doi.org/10.1002/mbo3.70206)):

- **Homologous recombination approaches**, allelic exchange and specialised transduction, which established targeted mutagenesis but were inefficient.
- **Phage-derived recombineering**, such as the Che9c RecET system, which substantially improved precision and throughput.
- **Hybrid systems such as ORBIT**, combining oligonucleotide-mediated recombineering with Bxb1 integrase, enabling rapid and versatile genome engineering across mycobacterial species.
- **Conditional expression systems**, such as TetR and Pip-based promoters, which allow an essential gene to be switched down rather than deleted, so its function and its value as a drug target can be assessed.
- **CRISPR-Cas technologies**, the subject of lesson 08-02.

Conditional expression deserves emphasis. An essential gene cannot be deleted, so for a long time essential genes, which are exactly the interesting drug targets, were the hardest to study. Turning expression down instead of off solved that.

### Arrayed libraries

Pooled libraries measure fitness in competition. **Arrayed libraries**, where each mutant is kept in its own well, allow any phenotype to be measured individually, including ones invisible in a pooled competition such as changes in morphology or in drug susceptibility ([Winkler 2023](https://doi.org/10.1111/mmi.15103)).

### When every screen is gathered in one place

Dozens of transposon screens have been published, each analysed its own way, so they can hardly be compared. One group collected them into a single database, **MtbTnDB** ([Jinich et al 2025](https://doi.org/10.1111/mmi.15370)).

The database holds 158 comparisons between an experimental and a control condition, drawn from 21 publications and from the FLUTE database. Of these, 47 are in culture, spanning many carbon sources and stresses including antibiotics, low oxygen, acidic pH, nitrosative stress, iron limitation and amino acid starvation; 109 are in mice; and two use macrophage and dendritic cell infection. All raw data were reprocessed with one statistical method, the resampling test in the TRANSIT tool, so that every screen is comparable with every other.

Standardising this way shows three things that a reader of any single screen cannot see.

**Reanalysis changes the answer.** Compared with the original publications, about 2 percent of conditional essentiality calls change, half in each direction. One mouse screen had 403 genes called essential in the original data that were not called essential after reprocessing.

**Batch effects are real and visible.** Dimensionality reduction split the screens into two clusters, one almost entirely from a single study, including its C57BL/6 arm, a mouse strain that also appears in other studies. Comparison showed a nearly ten-fold difference in bacterial load at the same timepoint after infection between two studies using the same library and the same mouse strain from the same vendor.

**Conditional essentiality is very unevenly distributed.** There are 2,285 genes never called conditionally essential in any screen. At the other end, the PDIM biosynthesis genes appear in at least 76 screens, but the authors warn these are likely false positives, since losing PDIM biosynthesis is an advantage in culture and those genes drop out of the library.

The database also has a co-essentiality mode, which finds gene pairs with similar profiles across all screens. Genes in the same genomic neighbourhood tend to have similar profiles, and clusters of genes with similar profiles tend to share functional categories, so this is a way to predict function for genes that still have none.

## See it in practice

A transposon screen in standard broth reports 600 essential genes. A colleague proposes taking all 600 as drug targets.

Essential in broth is not the same as essential in a patient, and essentiality is not the same as druggability. The useful next steps are to repeat the screen under host-relevant conditions, compare the gene sets, and then ask of the survivors which have a structure that a small molecule could bind (lesson 08-05). The screen has narrowed 4,000 genes to 600, which is what it is for.

## Take it away

- Many *M. tuberculosis* genes still have no known function, and functional genomics closes the gap between sequence and function.
- Slow growth and an impermeable envelope made mycobacterial genetics harder than in model organisms.
- Transposon insertion sequencing estimates each gene's fitness contribution by comparing mutant abundance before and after selection.
- TraDIS, Tn-seq, INSeq and HITS share one idea and differ only in transposon and library preparation.
- Essentiality is always conditional, and conditional expression systems made essential genes, the most interesting drug targets, studiable at last.
- The MtbTnDB database gathers 158 comparisons from transposon screens and reprocesses them with one method, making conditions comparable.
- Reprocessing changes about 2 percent of essentiality calls, and batch effects between studies are large enough to be visible on dimensionality reduction.

## Check yourself

```quiz
[
 {"q": "In a transposon screen, what does it mean when no insertions are recovered in a gene?", "options": ["The gene is missing from the strain tested", "The gene is essential in the condition tested", "The transposon never inserts in that region", "The bacterium does not need the gene to grow"], "answer": 1, "explain": "Mutants lacking an essential gene cannot grow, so they are absent from the pool after selection."},
 {"q": "Why is a list of essential genes from standard broth only a starting point for drug discovery?", "options": ["Experiments done in broth always give the wrong result", "A gene essential in broth may not be needed in the host", "Transposons insert at random, so the list always changes", "The genome is so large that few genes can be screened"], "answer": 1, "explain": "Essentiality is also not the same as druggability, which is a separate question."},
 {"q": "What problem do conditional expression systems such as TetR-based promoters solve?", "options": ["They speed up growth, which shortens the experiments", "They let an essential gene be studied without deleting it", "They make sequencing of promoter regions more accurate", "They help transposons insert into the essential genes"], "answer": 1, "explain": "Essential genes are exactly the interesting drug targets, and for a long time they were the hardest to study."},
 {"q": "What can an arrayed library measure that a pooled library cannot?", "options": ["How well all the mutants compete in a single flask", "The phenotype of each single mutant, such as cell shape", "Whether each gene is essential in one culture condition", "The exact site of each insertion on the chromosome"], "answer": 1, "explain": "Each mutant occupies its own well, so any phenotype can be measured individually."}
]
```

## Key terms

```flashcards
[
 {"front": "Transposon insertion sequencing", "back": "Making a library of random transposon mutants, growing them under a condition, and sequencing across insertion sites to estimate each gene's contribution to fitness."},
 {"front": "Conditional essentiality", "back": "A gene is essential only under the condition tested. Genes dispensable in broth may be required in a macrophage, and the reverse."},
 {"front": "ORBIT", "back": "A hybrid genome engineering system combining oligonucleotide-mediated recombineering with Bxb1 integrase, enabling rapid work across mycobacterial species."},
 {"front": "Conditional expression system", "back": "A promoter, such as TetR or Pip-based, that allows an essential gene to be switched down rather than deleted, so its function and target value can be assessed."},
 {"front": "Arrayed library", "back": "A mutant library in which each mutant occupies its own well, so phenotypes invisible in a pooled competition can be measured individually."}
]
```

## Further reading

- Stamilla A et al. Uncovering Insights Into the Biology of Mycobacterium tuberculosis Using Genetic Tools. *Microbiologyopen* 2025. [PMID 41423823](https://pubmed.ncbi.nlm.nih.gov/41423823/) · [DOI](https://doi.org/10.1002/mbo3.70206)
- Nolan LM et al. Throwing a spotlight on genomic dark matter: The power and potential of transposon-insertion sequencing. *J Biol Chem* 2025. [PMID 40378959](https://pubmed.ncbi.nlm.nih.gov/40378959/) · [DOI](https://doi.org/10.1016/j.jbc.2025.110231)
- Winkler KR et al. High-throughput functional genomics: A (myco)bacterial perspective. *Mol Microbiol* 2023. [PMID 37278255](https://pubmed.ncbi.nlm.nih.gov/37278255/) · [DOI](https://doi.org/10.1111/mmi.15103)
- Jinich A et al. The Mycobacterium tuberculosis transposon sequencing database (MtbTnDB): a large-scale guide to genetic conditional essentiality. *Mol Microbiol* 2025. [PMID 40527579](https://pubmed.ncbi.nlm.nih.gov/40527579/) · [DOI](https://doi.org/10.1111/mmi.15370) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12242109/)
