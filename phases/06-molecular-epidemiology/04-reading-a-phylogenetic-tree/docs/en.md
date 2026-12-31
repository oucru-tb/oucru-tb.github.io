# Reading a phylogenetic tree

> A tree is a hypothesis drawn as a picture. Most of its parts are easy to misread.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A paper shows a phylogenetic tree with your country's isolates in it. Everyone nods. Few readers could say what the branch lengths mean, what the numbers at the nodes are, or why the tree would look different if the authors had rooted it elsewhere.

A tree is a hypothesis drawn as a picture. This lesson is about reading it as a hypothesis.

## The concept

### The parts of a tree

- **Tips** are the sequenced isolates.
- **Internal nodes** are inferred common ancestors. Nobody sequenced them.
- **Branch length** usually means **genetic distance**, the number of substitutions per site, unless the axis says time.
- **The root** is where the tree is anchored, often using an outgroup such as *M. canettii* or a distant lineage.
- **Topology** is the branching order, which is the part that carries the evolutionary claim.

```media
{"items": [{"kind": "image", "src": "media/hcmc-rr-phylogeny.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13312105/", "title": "Phylogeny of rifampicin-resistant TB isolates from Ho Chi Minh City", "note": "Read it from the inside out: the root is in the centre, internal nodes are shared ancestors, and each tip is one isolate. Branch colours are lineages 1, 2 and 4. The outer ring is the resistance category. The scale bar shows that branch length is genetic distance, not time.", "credit": "Spies R et al., Lancet Reg Health West Pac 2026;71:101906, Figure 3. CC BY 4.0.", "w": 785, "h": 785}]}
```

### Four rules for reading one

**1. The vertical axis means nothing.** Tips can be rotated around any node without changing the tree. Two isolates drawn next to each other may be distant; only the path along branches counts.

**2. Branch length is not time unless the tree says so.** A standard phylogram shows substitutions. A **time-scaled tree**, produced by a different kind of analysis, shows time, and the difference changes every interpretation.

**3. Support values are not confidence in the whole tree.** Bootstrap values or posterior probabilities at a node say how often that split appeared when the data were resampled. A value of 95 at one node says nothing about a node elsewhere, and low support means the branching order there is not resolved.

**4. Trees are only as good as their sampling.** A clade that looks like an outbreak may simply be the part of the population that was sequenced. Sampling fraction is the first thing to check, and sampling in high-burden settings is uneven.

### Why TB trees behave well

Two properties make *M. tuberculosis* unusually tractable:

- **No recombination.** In organisms that recombine, different genes give different trees. Here the whole genome tells one story.
- **A slow, fairly regular clock.** Substitutions accumulate at a low rate, which makes shallow branches short and interpretable.

That is why a single tree can carry lineage assignment, outbreak structure and resistance evolution at once ([Sweeney 2025](https://doi.org/10.1371/journal.ppat.1012956)).

### What recent sequencing has added

Large-scale genome sequencing has added new phylogenetic lineages within the complex, a deeper understanding of host tropism among the animal-adapted lineages, and a clearer picture of the evolutionary dynamics of antimicrobial resistance and transmission ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). A tree drawn ten years ago may be missing branches that are now described.

### Trees of what

The same isolates give different trees depending on what is compared:

| Input | Shows |
| --- | --- |
| Core genome SNPs | the standard choice: positions present in all isolates, repetitive regions masked |
| Whole genome including accessory regions | more data, more alignment artefacts |
| A single gene | usually too little signal, and prone to selection |

**Resistance genes should be excluded from the alignment used to build a transmission tree.** They are under strong selection, so similarity at those positions reflects shared drug pressure rather than shared ancestry, and including them pulls unrelated resistant strains together.

### From tree shape to transmission rate

There are three ways to get transmission information out of genomes ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)).

| Method | What it measures | Limits |
| --- | --- | --- |
| Clustering at a SNP threshold | Share of strains in a cluster | Changes with the molecular clock and sampling density |
| Terminal branch length | Time from the last observed transmission to sampling | Same limits |
| Phylodynamic modelling | Transmission rate and effective reproductive number | Needs explicit assumptions about evolution, sampling and transmission |

The first two are simple but should not be used for direct comparison between lineages or settings. A district that sequences 80% of its cases will show more clustering than one that sequences 10%, even if transmission is the same.

### A fifth rule: branch lengths depend on the sites that were thrown away

The four rules above all assume that the genetic distance drawn on the tree is the real distance. In fact that distance is computed only over the positions the pipeline kept.

A study that completely sequenced 216 genomes and compared the result with a standard analysis found a median of 312 polymorphic sites missed per pair of strains, 88 percent of them in regions the standard pipeline discards ([García-Marín et al 2026](https://doi.org/10.1038/s41467-026-73869-5)). Computing the evolutionary rate on the complete data gave a value 1.44 times higher than the standard analysis. The same set of strains can therefore produce branches of different lengths purely because the filters differ.

Choosing the reference genome has a comparable effect. Analysing 3,359 Chinese lineage 2 strains against a lineage-matched reference instead of H37Rv raised the alignment rate from 98.72 percent to 99.52 percent and reduced the number of clusters at a 5 SNP threshold from 285 to 273 ([Chen et al 2026](https://doi.org/10.1099/mgen.0.001688)). The cluster structure changed although no strain had been added.

So when reading a tree, look in the methods for three things: the reference genome, the list of masked regions, and the quality thresholds. Two trees built from the same strains but differing in these three choices cannot be compared directly.

## See it in practice

A manuscript shows a tree in which 12 isolates from one district form a clade with 100% bootstrap support, and concludes there is an ongoing outbreak.

Questions to ask before accepting that. What fraction of district cases were sequenced; a clade of 12 out of 20 sequenced from 400 cases means something different from 12 out of 400. What are the pairwise SNP distances within the clade; high support for a clade says the grouping is robust, not that the isolates are closely related. Were resistance genes masked. And is the tree time-scaled; if not, nothing in it dates the transmission.

## Take it away

- A tree is a hypothesis: tips are isolates, internal nodes are inferred ancestors, topology carries the claim.
- Vertical position and tip order mean nothing; only paths along branches do.
- Branch length is substitutions unless the tree is explicitly time-scaled.
- Support values apply to one node at a time and say nothing about relatedness.
- Exclude resistance genes from transmission trees, and always ask what fraction of cases was sampled.
- Clustering rate and terminal branch length depend on sampling density, so they cannot be compared directly between settings.
- Branch lengths and cluster structure shift with the reference genome, the masked regions and the quality thresholds; look for all three in the methods.

## Check yourself

```quiz
[
 {"q": "Two isolates are drawn next to each other at the tips of a tree. What does that tell you?", "options": ["They are the two most closely related strains in the tree", "Nothing by itself; only the path along the branches counts", "They were taken from one patient at two different times", "They both carry exactly the same drug resistance mutation"], "answer": 1, "explain": "Vertical position carries no information in a phylogeny. Tips can be rotated around any node without changing the meaning."},
 {"q": "Why should resistance genes be excluded when building a transmission tree?", "options": ["They are hard to sequence and contain many read errors", "Similarity there reflects drug pressure, not ancestry", "They are too short to hold any information for a tree", "They lie in repeats, so reads cannot be placed uniquely"], "answer": 1, "explain": "Keeping them pulls unrelated resistant strains together and invents clusters."},
 {"q": "A node has 100% bootstrap support. What does that mean?", "options": ["The isolates found below it differ by only a few SNPs", "That grouping appeared in every resampling of the data", "The whole tree is correct, including all other nodes", "The tree has been scaled to real calendar time"], "answer": 1, "explain": "Support is about the robustness of a grouping, not about genetic distance. Pairwise SNP distances answer the relatedness question."},
 {"q": "What makes M. tuberculosis phylogenies unusually reliable?", "options": ["Its genome is small enough to be processed completely", "It does not recombine, and its clock is fairly regular", "It has many plasmids, which provide extra markers", "It mutates very fast, so strains are easy to tell apart"], "answer": 1, "explain": "In recombining organisms different genes give different trees; that problem does not arise here."}
]
```

## Key terms

```flashcards
[
 {"front": "Topology", "back": "The branching order of a tree. This is the part that carries the evolutionary claim; rotating tips around a node changes nothing."},
 {"front": "Branch length", "back": "Usually genetic distance in substitutions per site. It means time only in a tree explicitly described as time-scaled."},
 {"front": "Bootstrap support", "back": "How often a particular split appeared when the data were resampled. It applies to one node and is not a measure of relatedness."},
 {"front": "Core genome", "back": "The positions present in all isolates compared, with repetitive regions masked. The standard input for a TB phylogeny."},
 {"front": "Sampling fraction", "back": "The proportion of cases in a population that were sequenced. A clade can only be interpreted against it."}
]
```

## Further reading

- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Sweeney MI et al. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. *PLoS Pathog* 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/) · [DOI](https://doi.org/10.1371/journal.ppat.1012956)
- García-Marín AM et al. Complete genomes reveal hidden diversity and recombination in the Mycobacterium tuberculosis complex. *Nat Commun* 2026. [PMID 42251028](https://pubmed.ncbi.nlm.nih.gov/42251028/) · [DOI](https://doi.org/10.1038/s41467-026-73869-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13396471/)
- Chen H et al. Hybrid sequencing reveals incompleteness of the H37Rv reference genome and highlights lineage-specific genomic variation. *Microb Genom* 2026. [PMID 42224013](https://pubmed.ncbi.nlm.nih.gov/42224013/) · [DOI](https://doi.org/10.1099/mgen.0.001688) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13225438/)
