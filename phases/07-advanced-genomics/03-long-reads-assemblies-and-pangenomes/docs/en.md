# Long reads, assemblies and pangenomes

> Everything a reference genome cannot show you, and why the numbers disagree.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 04-07
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every analysis in phase 04 mapped reads to H37Rv, a laboratory strain isolated in 1905. Anything a clinical isolate carries that H37Rv does not carry is invisible to that approach, and anything H37Rv carries that the isolate lacks shows up as missing coverage rather than as a real deletion.

Long reads and pangenomes are the two ways out.

## The concept

### What long reads add

Short reads cannot span a repeat longer than the read. That is why PE/PPE genes, insertion sequences and structural rearrangements are the parts of the genome that short-read pipelines mask (lesson 04-07). Long reads span them, which makes two things possible:

- **De novo assembly**: building the genome from the reads themselves rather than placing them on a reference, so sequence absent from H37Rv is recovered.
- **Structural variant calling**: large deletions, insertions and inversions seen directly rather than inferred from coverage.

### What a pangenome is

A pangenome is the complete gene repertoire across all sequenced members of a species, divided by how widely each gene is shared:

| Compartment | Definition |
| --- | --- |
| Core | Present in essentially every strain; the essential functions |
| Soft core | Present in at least 95% of strains |
| Accessory | Present in a subset, often lineage-specific, geographically restricted, or associated with resistance or virulence |

A review of the *M. tuberculosis* pangenome describes a **highly conserved structure**, with core genome estimates ranging from **1,166 to 3,767 genes** depending on thresholds and methods ([Negrete-Paz 2025](https://doi.org/10.3389/fmicb.2025.1695567)). That range is more than threefold, and the reason matters.

```media
{"items": [{"kind": "image", "src": "media/pangenome-core-accessory.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12580352/", "title": "The M. tuberculosis pangenome: a shared core and the accessory genes of each strain", "note": "The core holds the genes that every strain has. Each petal is the accessory genome of one strain. Adding strains can enlarge the accessory part. The pictures around it are possible applications.", "credit": "Negrete-Paz AM et al., Front Microbiol 2025;16:1695567, Figure 2. CC BY 4.0.", "w": 1400, "h": 1090}]}
```

### Why the estimates disagree

The review attributes the disagreement over whether the pangenome is open or closed primarily to **methodology rather than biology**: different pipelines (Roary, BPGA, Panaroo), different core inclusion criteria (95% to 100% presence), and different datasets.

The pipeline biases are specific and instructive:

| Pipeline | Characteristic bias |
| --- | --- |
| Roary | Conservative similarity thresholds fragment repetitive gene families, inflating the accessory genome |
| BPGA | Clustering may merge divergent PE/PPE family members inappropriately |
| Panaroo | Stringent error correction reduces false positives but can exclude genuine rare variants in a highly clonal population |

For a clonal organism like *M. tuberculosis*, that last point is the serious one: the correction designed to clean up noisy pangenomes can delete the real rare variation that a clonal species has.

The lesson generalises beyond pangenomes. **When two papers report different numbers for the same quantity, check whether they used the same pipeline and the same thresholds before concluding that they disagree about biology.**

### What pangenomes are used for

The review identifies three application areas where the approach has shown real value: molecular epidemiology, drug resistance prediction, and virulence profiling. The common thread is that each depends on sequence that a single reference does not contain. The authors describe a shift toward diversity-inclusive approaches, and name integration of machine learning and standardisation of analytical protocols as the priorities.

Standardisation is the one to watch. Until pipelines and thresholds are agreed, pangenome sizes from different studies are not comparable.

## See it in practice

A paper reports that the *M. tuberculosis* core genome contains 1,200 genes. Another reports 3,700.

Before treating this as a scientific controversy, look at the methods: which pipeline, what presence threshold, how many strains and from which lineages. A 95% threshold on a diverse global collection and a 100% threshold on a regional one will not give the same answer, and neither number is wrong. The useful question is which definition suits your own analysis, not which paper is right.

## Take it away

- Mapping to H37Rv hides everything a clinical isolate carries that the reference does not; long reads and pangenomes are the two routes around that.
- Long reads span repeats, allowing de novo assembly and direct structural variant calling.
- A pangenome divides genes into core, soft core (at least 95% of strains) and accessory compartments.
- Core genome estimates for *M. tuberculosis* range from 1,166 to 3,767 genes, and the disagreement is methodological, not biological.
- Roary, BPGA and Panaroo each have characteristic biases, so pangenome sizes are not comparable across studies until protocols are standardised.

## Check yourself

```quiz
[
 {"q": "Why do long reads matter for PE/PPE genes and insertion sequences?", "options": ["They are more accurate per base", "They span repeats that short reads cannot, allowing de novo assembly and direct structural variant calling", "They are cheaper", "They avoid the need for a catalogue"], "answer": 1, "explain": "Short-read pipelines mask these regions, which is why they are invisible in a standard analysis."},
 {"q": "Core genome estimates range from 1,166 to 3,767 genes. What explains the range?", "options": ["Real biological differences between collections", "Differences in pipeline, core inclusion threshold and dataset composition", "Sequencing errors", "Different species being included"], "answer": 1, "explain": "The review attributes the open-or-closed controversy primarily to methodology rather than biology."},
 {"q": "Which pipeline bias is most serious for a clonal organism like M. tuberculosis?", "options": ["Roary fragmenting repetitive families", "Panaroo's stringent error correction excluding genuine rare variants", "BPGA merging PE/PPE members", "All are equally harmless"], "answer": 1, "explain": "The correction designed to clean noisy pangenomes can delete the real rare variation a clonal species carries."},
 {"q": "Two papers report different core genome sizes. What is the first thing to check?", "options": ["Which journal is more reputable", "The pipeline, presence threshold, strain number and lineages used", "Which was published more recently", "Whether the authors disagree in the discussion"], "answer": 1, "explain": "Until protocols are standardised, pangenome sizes from different studies are not comparable, and neither number need be wrong."}
]
```

## Key terms

```flashcards
[
 {"front": "De novo assembly", "back": "Building a genome from the reads themselves rather than placing them on a reference. Recovers sequence absent from the reference."},
 {"front": "Pangenome", "back": "The complete gene repertoire across all sequenced members of a species, divided into core, soft core and accessory compartments."},
 {"front": "Soft core genome", "back": "Genes present in at least 95% of strains. Where the threshold is set changes the core size substantially."},
 {"front": "Accessory genome", "back": "Genes present in only a subset of strains, often lineage-specific, geographically restricted, or associated with resistance or virulence."},
 {"front": "Pipeline bias", "back": "A systematic effect of the analysis tool on the result. Roary fragments repetitive families, BPGA can merge divergent PE/PPE members, Panaroo can exclude genuine rare variants."}
]
```

## Further reading

- Negrete-Paz AM et al. Beyond H37Rv: Mycobacterium tuberculosis pangenome structure and applications. *Front Microbiol* 2025. [PMID 41190272](https://pubmed.ncbi.nlm.nih.gov/41190272/) · [DOI](https://doi.org/10.3389/fmicb.2025.1695567)
