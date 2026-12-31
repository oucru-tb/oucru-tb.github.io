# Gene expression inside the host

> What the bacterium is actually doing in there, read off a transcription machine of its own design.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 08-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A gene list says what the bacterium can do. It does not say what the bacterium is doing inside a granuloma, in a macrophage, or under the drug pressure of a regimen.

Reading transcription is how that question is answered, and in mycobacteria the machinery doing the transcribing is not the one in the textbooks.

## The concept

### Mycobacterial transcription is its own system

Most descriptions of bacterial transcription are assembled from studies across many species, which reveals the conserved core and hides what is specific to one organism. A review of mycobacterial transcription lists the features that make this organism distinct ([Hazra 2025](https://doi.org/10.1128/jb.00154-25)):

- **Extreme GC bias** in the genome.
- A **complex RNA polymerase**.
- A transcriptome dominated by **short transcripts**.
- **Extensive use of sigma factors**.
- Constant transcriptional response to host stress.

Three mechanistic differences from *E. coli* matter for interpretation:

| Feature | Consequence |
| --- | --- |
| Faster promoter escape | Transcription initiates and moves on more quickly |
| More degenerate promoter consensus | Higher adaptability and robust expression, possibly helping evade host immune responses |
| CarD and RbpA cooperate to stabilise the open complex | Needed at promoters lacking a well-defined −35 element |

The sigma factor point is the practically important one. A bacterium with many sigma factors can switch whole programmes of gene expression at once, and that is exactly what adaptation to a changing host environment requires.

```media
{"items": [{"kind": "image", "src": "media/rnap-rbpa-card.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12288462/", "title": "RbpA and CarD help regulate the M. tuberculosis RNA polymerase", "note": "Panel A: without RbpA, RNA polymerase bound to sigma factor B assembles into an inactive complex of eight units. RbpA blocks this and takes the enzyme to its active form. Panel B: where RbpA (purple) and CarD (dark green) sit on the open complex.", "credit": "Hazra N and Mukhopadhyay J, J Bacteriol 2025;207:e0015425, Figure 5. CC BY 4.0.", "w": 683, "h": 684}]}
```

### Reading expression inside the host

Measuring transcription in a patient's sputum, in infected macrophages or in animal tissue is technically hard for the same reason as metagenomics (lesson 07-02): the bacterial RNA is a tiny fraction of the total, dominated by host RNA, and bacterial transcripts are not polyadenylated so they cannot be enriched the easy way.

What such studies have established is the general shape: inside the host the organism shifts toward **lipid catabolism and away from carbohydrate metabolism**, induces stress responses, and slows replication. That phenotypic state, rather than any single gene, is what makes treatment take months.

### Essential redundancy

The second review addresses a puzzle that makes all of this harder to interpret ([Silva 2025](https://doi.org/10.1371/journal.ppat.1013749)). Complete functional redundancy should not survive evolution, because one of two fully overlapping genes would accumulate mutations until it was lost. What persists is **partial overlap**: two gene products that share a main function but diverge in secondary ones.

That asymmetry buys **phenotypic plasticity**, so an essential cellular function can continue when the environment changes. Despite being an obligate pathogen that has co-evolved with humans for millennia, *M. tuberculosis* keeps redundant functions at several levels, and these mirror the heterogeneity of the intracellular and extracellular niches it occupies in the host. Energy metabolism is the clearest example.

For drug development the consequence is uncomfortable and important: **a redundant target can be inhibited without any effect**, because the alternative route takes over. This is a second reason, beyond the vulnerability argument of lesson 08-02, why an essential gene is not automatically a good target.

It also explains a pattern in transposon data. A gene may appear dispensable in a screen simply because its partner covers for it, and only a double disruption reveals that the function is essential.

### What this changes in practice

- A target should be checked for redundancy before a programme commits to it.
- Expression data from broth describes a state the organism is not in during treatment.
- A transcriptional response is a shift between programmes, not the switching on of one gene, because sigma factors act on many genes at once.

### In the lung, the bacterium is not dormant

The picture of a shift to lipid catabolism and slower replication is a summary of many studies, most of them in macrophages or sputum. A study that measured bacterial gene expression directly in rabbit lungs shows the picture needs to be stated more precisely ([Bhargavi et al 2026](https://doi.org/10.3389/fimmu.2026.1875227)).

Rabbits were infected with strain HN878 by aerosol, and at four weeks the lungs held solid granulomas with dense cellular infiltrate and a bacterial load of about 7 log10 colony-forming units. Bacterial RNA was extracted from lung homogenate and compared with RNA from the same strain grown in broth. Of 1,118 transcripts changed at least 1.5-fold, 575 were up and 543 down, and 107 still changed at a 3-fold threshold.

The surprise is in the direction. **Genes of the DosR regulon, associated with hypoxia-driven dormancy, were down-regulated**, including *hspX*, *narK2*, *sigF* and *whiB1*. At the same time, genes for protein synthesis, cell envelope remodelling and transport were up. The authors conclude that in acute infection the bacteria in the lung are metabolically active and replicating, rather than moving in a straight line toward dormancy.

Lipid metabolism is likewise not simply increased. Mycolic acid synthesis and fatty acid elongation genes including *kasA*, *kasB* and *inhA* were down-regulated, while mycolic acid modification enzymes stayed level or rose. In the PDIM pathway, *pks12*, *pks13* and *ppsA* were up but *fadD26* was down, which the authors read as partial activation rather than genuinely increased PDIM synthesis. In other words, the bacteria cut the biosynthesis that pays for growth and keep the part that remodels the envelope.

One limit, stated by the authors, applies to every study of this kind: RNA extracted from a whole lung pools every lesion and hides the differences between granulomas. What is measured is an average over bacterial populations sitting in very different microenvironments.

## See it in practice

A compound inhibits its purified enzyme target completely in vitro, but has no effect on bacterial growth.

Redundancy is the first thing to check: does the organism have a second enzyme covering the same step, particularly in energy metabolism? The informative experiment is whether the compound works against a strain in which the alternative route is knocked down, and whether the target is still redundant under host-relevant conditions rather than in rich broth. Failure to enter the cell is the other common explanation, given the impermeable envelope.

## Take it away

- Mycobacterial transcription differs from the textbook bacterial account: extreme GC bias, a complex polymerase, many short transcripts and extensive sigma factor use.
- Promoter escape is faster and the promoter consensus more degenerate than in *E. coli*, with CarD and RbpA stabilising open complexes at weak promoters.
- Inside the host the organism shifts toward lipid catabolism, induces stress responses and slows replication.
- Complete redundancy does not survive evolution, but partial overlap does, and it provides the phenotypic plasticity to adapt to heterogeneous host niches.
- A redundant target can be fully inhibited with no effect on growth, so redundancy must be checked before committing to a target.
- In acute rabbit lung infection the DosR genes fall while protein synthesis genes rise, so the bacteria are active rather than dormant.
- RNA from a whole lung averages over many microenvironments and hides the differences between granulomas.

## Check yourself

```quiz
[
 {"q": "Why does extensive sigma factor use matter for adaptation?", "options": ["It lets the bacteria divide faster inside macrophages", "One sigma factor can switch many genes at the same time", "It raises GC content, which makes the genome stable", "It protects ribosomes from decay when oxygen is low"], "answer": 1, "explain": "That is what adaptation to a changing host environment requires."},
 {"q": "Why does complete functional redundancy not survive evolution?", "options": ["Keeping two identical genes costs the cell too much energy", "One of the two gathers mutations until its function is lost", "Bacterial genomes are too small to hold any repeated genes", "Bacteria always delete the second copy right after doubling"], "answer": 1, "explain": "Partial overlap, with divergent secondary functions, is what provides phenotypic plasticity. What persists over time is partial overlap."},
 {"q": "A compound fully inhibits its purified target but does not stop bacterial growth. What should be checked first?", "options": ["Whether the assay on the purified protein was wrong", "Whether a second enzyme covers the very same step", "Whether the test strain was already resistant to it", "Whether the compound had degraded during storage"], "answer": 1, "explain": "Failure to enter the cell is the other common explanation, given the impermeable envelope."},
 {"q": "Why can a gene look dispensable in a transposon screen when its function is essential?", "options": ["The transposon avoids it because of its sequence", "A redundant partner gene takes over its function", "Sequencing was too shallow to show the insertions", "The gene is so short that insertions are rare"], "answer": 1, "explain": "This is the same redundancy that makes a fully inhibited target have no effect on growth."}
]
```

## Key terms

```flashcards
[
 {"front": "Sigma factor", "back": "The RNA polymerase subunit that recognises promoters. Mycobacteria use many, allowing whole programmes of gene expression to be switched at once."},
 {"front": "Promoter escape", "back": "The transition from initiation to elongation. Faster in mycobacterial RNA polymerase than in E. coli."},
 {"front": "CarD and RbpA", "back": "Factors that cooperatively stabilise the unstable mycobacterial open promoter complex, needed where the −35 element is poorly defined."},
 {"front": "Partial functional overlap", "back": "Two gene products sharing a main function but differing in secondary ones. This asymmetry is what allows redundancy to persist through evolution."},
 {"front": "Phenotypic plasticity", "back": "The ability of an essential cellular function to continue as the environment changes, provided by redundancy. It mirrors the heterogeneity of host niches."}
]
```

## Further reading

- Hazra N, Mukhopadhyay J. Recent advances in mycobacterial transcription: insights beyond the general pathway. *J Bacteriol* 2025. [PMID 40552809](https://pubmed.ncbi.nlm.nih.gov/40552809/) · [DOI](https://doi.org/10.1128/jb.00154-25)
- Silva M et al. Essential redundancies fuel Mycobacterium tuberculosis adaptation to the host. *PLoS Pathog* 2025. [PMID 41348814](https://pubmed.ncbi.nlm.nih.gov/41348814/) · [DOI](https://doi.org/10.1371/journal.ppat.1013749)
- Bhargavi G et al. Genome-wide transcriptional landscape of Mycobacterium tuberculosis during acute lung infection. *Front Immunol* 2026. [PMID 42729219](https://pubmed.ncbi.nlm.nih.gov/42729219/) · [DOI](https://doi.org/10.3389/fimmu.2026.1875227) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13561785/)
