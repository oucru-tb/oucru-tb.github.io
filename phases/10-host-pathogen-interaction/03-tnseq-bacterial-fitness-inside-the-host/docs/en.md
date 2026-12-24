# TnSeq: measuring bacterial fitness inside the host

> "Required for virulence" is meaningless without a model and a time point.

**Phase:** 10 Host-pathogen interaction
**Type:** Genome
**Prerequisites:** 10-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A bacterial gene is "required for virulence" only in a setting. Required in broth, required in a macrophage, and required in a mouse lung are three different claims, and the third is the one that matters for disease. Testing them one gene at a time would take a career.

Transposon sequencing tests all of them at once.

## The concept

### How it works

A transposon inserts randomly into the genome, creating a library of mutants in which, between them, nearly every non-essential gene is disrupted in some bacterium. Infect with the whole library, wait, recover the bacteria, and sequence the insertion sites. A gene whose mutants have disappeared was needed for survival in that setting. A gene whose mutants are over-represented was a liability.

The elegance is that the readout is **relative abundance**, so every mutant is competing against every other in the same animal, which removes between-animal variation.

```media
{"items": [{"kind": "image", "src": "media/tnseq-fitness-input-output.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11237515/", "title": "How TnSeq measures the fitness of each mutant", "note": "Look at the two charts in column 4. Mutants in genes B and C are plentiful at the start and almost gone after selection, so those genes are needed in that condition. Mutants in gene D increase, so losing it is an advantage.", "credit": "Torres M et al., mBio 2024;15:e0039024, Figure 2. CC BY 4.0. Panel A only, cropped.", "w": 747, "h": 376}]}
```

### What it found

Sassetti and Rubin mutated virtually every non-essential gene of *M. tuberculosis* and measured the effect of each disruption on growth during infection. They identified **194 genes specifically required for growth in vivo**. The behaviour of those mutants gave a picture of the changing environment the bacterium meets as infection proceeds, and a surprisingly large fraction were unique to mycobacteria and close relatives.

That last point has a practical edge: genes with no counterpart in other bacteria are attractive drug targets, because inhibiting them is less likely to disturb the microbiota.

### The saturating library and a methodological correction

DeJesus and colleagues built a fully saturated library in *M. tuberculosis* and, in analysing it, discovered something the field had assumed away. The Himar1 transposon had been believed to insert with equal probability at every TA dinucleotide. It does not: a previously unknown sequence bias rendered about **9% of potential TA sites less permissive for insertion**.

Accounting for this bias with a hidden Markov model let them assess features with as few as **2 TA sites**, producing an essentiality catalogue that covered small open reading frames, non-coding RNAs, methylation sites and promoters, and that identified essential regions not corresponding to any known feature.

This is a good example of a general lesson: an assumption built into a method becomes invisible, and correcting it changes conclusions about every small feature previously called essential by gap alone.

```media
{"items": [{"kind": "image", "src": "media/tnseq-saturation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5241402/", "title": "Pooling libraries approaches saturation", "note": "Grey bars show the fraction of TA sites with an insertion in each data set; the black line is the running total. After about twelve sets the curve flattens at just over 0.8. What remains is essential regions and sites that rarely accept an insertion.", "credit": "DeJesus MA et al., mBio 2017;8:e02133-16, Figure 1. CC BY 4.0.", "w": 566, "h": 640}]}
```

```case
{"title": "Interpreting a TnSeq hit", "steps": [{"text": "A gene's mutants are strongly depleted in mouse lung at week 4 but not in broth. What is the claim you can make?", "options": [{"label": "The gene is required in vivo but not for growth in vitro", "next": 1, "ok": true}, {"label": "The gene is essential", "next": 2}, {"label": "The gene is a drug target", "next": 2}]}, {"text": "Correct. Now the same mutants are depleted at week 4 but present at week 1. What does that add?", "options": [{"label": "The requirement appears as the environment changes, probably with the onset of adaptive immunity", "next": 3, "ok": true}, {"label": "The mutants grew back", "next": 2}]}, {"text": "Too strong. 'Essential' conventionally means required for growth in standard medium, and a drug target needs much more evidence than a fitness defect.", "options": [{"label": "Go back", "next": 0}]}, {"text": "Yes. The time course is the most informative part of a TnSeq experiment, because it maps when each pressure is applied.", "options": []}]}
```

### How saturated is a saturated library

[DeJesus et al. 2017](https://doi.org/10.1128/mBio.02133-16) combined 14 independent libraries in strain H37Rv, 35,314,576 insertions in all. The *M. tuberculosis* genome has 74,602 TA sites, and after pooling, 84.3% of them carried at least one insertion. Individual libraries reached only 42 to 64% saturation.

Earlier studies used libraries saturated to about 50 to 60%. At that level, a non-essential region can lack insertions by chance alone. As a result, 538 small open reading frames, about 13% of genes, have 5 or fewer TA sites and were effectively left out of the analysis.

When the identified essential regions are set aside, the rest reaches 92.5% saturation. The remaining 7.5% of empty sites points to many small essential features holding only 1 to 4 TA sites.

### Bottlenecks: how to spot them and how to reduce them

[Torres et al. 2024](https://doi.org/10.1128/mbio.00390-24) set out this problem in detail. A bottleneck happens when only a small part of the library establishes the infection. Mutants then disappear by chance, not for lack of fitness.

Losses in some models are enormous. More than 99.9% of an infecting dose of *Vibrio cholerae* is lost in a rabbit model, and more than 99.9% of *Listeria monocytogenes* does not survive passage into the mouse stomach.

Signs that a bottleneck is at work:

- Too high a share of genes called necessary for colonisation. Torres et al. excluded studies reporting more than 20%, because such a figure is hard to believe biologically.
- Results that differ widely between animals in the same group.

For reference, across the studies they selected, an average of 5.7% of the genome gave a fitness benefit for colonising a host, about 7.2% in animal hosts.

Ways to reduce a bottleneck:

1. Split the library into smaller sub-pools, each with fewer mutants, and infect with them separately.
2. Use more animals, and treat each animal as a replicate.
3. Compare the input library with the output at an early time point to measure the loss.
4. Report the estimated bottleneck size in the paper.

### Other things that distort the result

- **The medium the library was built in.** Genes needed in that medium have no mutants from the start. If the medium lacked tryptophan, for example, the tryptophan synthesis genes will be called essential in every later condition.
- **Effects on neighbouring genes.** One insertion can affect other genes in the same operon. In many bacteria this is small, but it still needs checking before a conclusion about a single gene.
- **Libraries stored a long time.** Some mutants decline during freezing and recovery.

### Redundancy hides what is really needed

[Silva et al. 2025](https://doi.org/10.1371/journal.ppat.1013749) analyse redundancy in the energy metabolism of *M. tuberculosis*. The clearest example is the two terminal enzymes of the respiratory chain: the cytochrome bc1-aa3 complex and cytochrome bd oxidase. Inactivating cytochrome bd oxidase alone has no apparent effect. Only inactivating both at once costs the bacteria their viability.

TnSeq switches off one gene at a time, so a redundant system like this looks unnecessary. To see the need at pathway level you have to switch off several genes together, with double knockouts or with CRISPR-based transcriptional silencing.

Silva et al. make another point: which genes are needed in a living host depends on the host's own genetics. When such experiments were extended across genetically diverse mice, the list of genes needed for survival changed with them.

## See it in practice

- **Say which condition.** "Required for virulence" without a model and a time point is not a result.
- **A fitness defect is not a drug target.** It is a starting point. Lesson 08 covers what else a target needs.
- **Bottlenecks destroy information.** If only a few hundred bacteria establish infection, the library is sampled randomly and apparent depletion may be founder effect. Report the bottleneck size.
- **Redundancy hides genes.** Two genes doing the same job will both look dispensable singly. TnSeq finds single-gene requirements, not pathways.

## Take it away

- TnSeq disrupts nearly every non-essential gene at once and reads out which mutants disappear in a given condition.
- Sassetti and Rubin found 194 genes specifically required for mycobacterial growth in vivo, many with no counterpart in other bacteria.
- DeJesus and colleagues showed the Himar1 transposon has a sequence bias making about 9% of TA sites less permissive, and corrected for it with a hidden Markov model.
- The corrected analysis extended essentiality calls to small genes, non-coding RNAs, methylation sites and promoters.
- Results are condition-specific, bottleneck-sensitive, and blind to redundancy.
- The pooled library of DeJesus et al. reached 84.3% of TA sites, against 50 to 60% in earlier studies.
- Redundancy makes TnSeq miss what is needed at pathway level.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Essential gene | A gene the bacterium needs | A gene required for growth in a specified condition, usually standard medium unless stated |
| Fitness defect | The mutant is sick | Reduced relative abundance of a mutant compared with the rest of the library in that condition |
| Bottleneck | Few bacteria | A reduction in population size that randomly removes library members, mimicking selection |

## Further reading

- Sassetti CM, Rubin EJ. Genetic requirements for mycobacterial survival during infection. *Proc Natl Acad Sci U S A* 2003. [PMID 14569030](https://pubmed.ncbi.nlm.nih.gov/14569030/) · [DOI](https://doi.org/10.1073/pnas.2134250100)
- DeJesus MA et al. Comprehensive essentiality analysis of the Mycobacterium tuberculosis genome via saturating transposon mutagenesis. *mBio* 2017. [PMID 28096490](https://pubmed.ncbi.nlm.nih.gov/28096490/) · [DOI](https://doi.org/10.1128/mBio.02133-16)
- Kalam H et al. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Torres M et al. Shedding light on bacteria-host interactions with the aid of TnSeq approaches. *mBio* 2024. [PMID 38722161](https://pubmed.ncbi.nlm.nih.gov/38722161/) · [DOI](https://doi.org/10.1128/mbio.00390-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11237515/)
- Silva M et al. Essential redundancies fuel Mycobacterium tuberculosis adaptation to the host. *PLoS Pathog* 2025. [PMID 41348814](https://pubmed.ncbi.nlm.nih.gov/41348814/) · [DOI](https://doi.org/10.1371/journal.ppat.1013749) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12680188/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Nolan LM et al. Throwing a spotlight on genomic dark matter: The power and potential of transposon-insertion sequencing. *J Biol Chem* 2025. [PMID 40378959](https://pubmed.ncbi.nlm.nih.gov/40378959/) · [DOI](https://doi.org/10.1016/j.jbc.2025.110231) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12173739/)
