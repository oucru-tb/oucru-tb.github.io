# Evolution without horizontal gene transfer

> It cannot borrow resistance, so it must invent it, in every patient, every time.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Genome
**Prerequisites:** 02-04
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

*Staphylococcus aureus* picks up a resistance gene from a neighbour and becomes MRSA overnight. *Klebsiella* trades carbapenemases on plasmids. *M. tuberculosis* does none of this, and yet extensively drug-resistant TB exists. How does a bacterium that cannot borrow become resistant to everything?

## The concept

The MTBC is **clonal**. There is no meaningful horizontal gene transfer between strains: no conjugative plasmids carrying resistance, no transformation, no transduction that matters in practice. Every strain's genome is a direct copy of its parent's, with the mutations that happened in between.

Three consequences follow, and they run through everything else in TB genomics.

**1. The tree is real.** Because branches never merge, a phylogeny of MTBC is a true genealogy, not a network. This is why lineage assignment is stable and why SNP distances mean something: two isolates with four differences really do share a recent ancestor.

**2. Resistance must be invented each time, in each patient.** There is no resistance gene to acquire. Every resistance mutation arises by chance in the bacterial population inside one person, then is selected by the drug. This is why resistance is strongly linked to treatment history, drug exposure, and bacterial load, and why "primary" resistance means someone else's bacterium already did the inventing.

**3. Deletions are permanent markers.** A region once lost cannot be re-acquired from a neighbour. That is why regions of difference work as a family tree and why spoligotyping works at all.

```reveal
[
 {"q": "Why can a deletion be used as a phylogenetic marker but a point mutation at a resistance site cannot?", "a": "Deletions are essentially irreversible and vanishingly unlikely to recur identically, so they mark a single ancestral event. Resistance mutations at hotspots such as rpoB codon 450 arise repeatedly and independently, so they say nothing about ancestry."}
]
```

### But evolution still has room to move

Clonality does not mean stasis. Three forces operate:

- **Mutation.** The rate is low, roughly one genome-wide SNP every one to two years in vivo, but a lesion can hold a very large number of bacilli.
- **Reduced purifying selection.** MTBC shows unusually weak removal of mildly deleterious mutations. Combined with population bottlenecks at transmission, this means genetic drift carries much of the diversity, and a good deal of it has functional consequences. Diversity is not all adaptation.
- **Compensatory evolution.** A resistance mutation often costs fitness. Second mutations elsewhere, for example in *rpoA* or *rpoC* after *rpoB*, restore it. These are not resistance mutations but they decide whether a resistant strain can spread.

```match
{"prompt": "Match each observation to the mechanism that explains it.", "pairs": [["Lineage assignment is stable and unambiguous", "No recombination, so branches never merge"], ["XDR arises in a single patient over months", "Stepwise mutation under drug selection"], ["Much strain-to-strain diversity has functional effects", "Reduced purifying selection plus genetic drift"], ["A resistant strain starts transmitting well", "Compensatory mutations restoring fitness"], ["A region of difference never comes back", "No horizontal gene transfer to restore it"]]}
```

## See it in practice

- **Outbreak work.** A SNP distance can be interpreted as time since a common ancestor only because there is no recombination. In *Streptococcus pneumoniae*, by contrast, recombination makes the same calculation unsafe.
- **Resistance prediction.** Sequencing can predict resistance from chromosomal mutations alone. There is no plasmid to miss.
- **Infection control.** Resistance does not spread sideways between species or strains in a ward. It spreads the slow way, by one person infecting another with an already resistant strain.
- **Reading a phylogeny.** If a tree shows an isolate in an odd place, suspect contamination or mixed infection before suspecting recombination.

## Take it away

- The MTBC has no meaningful horizontal gene transfer, so it is strictly clonal.
- Phylogenies are true genealogies, which is what makes SNP distances and lineage calls interpretable.
- Resistance must arise de novo in each patient by mutation, then be selected by drug exposure.
- Drift and reduced purifying selection, not only adaptation, shape much of the diversity between strains.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Clonal | All the same | Descent without recombination, so lineages never merge |
| Purifying selection | Natural selection | Removal of harmful mutations; unusually weak in MTBC |
| Compensatory mutation | A second resistance mutation | A mutation that restores fitness lost to a resistance mutation |

## Further reading

- Hershberg R et al. High functional diversity in Mycobacterium tuberculosis driven by genetic drift and human demography. *PLoS Biol* 2008. [PMID 19090620](https://pubmed.ncbi.nlm.nih.gov/19090620/) · [DOI](https://doi.org/10.1371/journal.pbio.0060311)
- Comas I et al. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)
- Eldholm V et al. Evolution of extensively drug-resistant Mycobacterium tuberculosis from a susceptible ancestor in a single patient. *Genome Biol* 2014. [PMID 25418686](https://pubmed.ncbi.nlm.nih.gov/25418686/) · [DOI](https://doi.org/10.1186/s13059-014-0490-3)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Zhang H et al. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
