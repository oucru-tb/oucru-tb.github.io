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

```media
{"items": [{"kind": "image", "src": "media/clonal-vs-canettii.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10906988/", "title": "The M. tuberculosis complex is a very tight cluster compared with M. canettii", "note": "The lineages of the M. tuberculosis complex sit close together because they differ very little. M. canettii strains are far apart, with criss-crossing connections near the base that point to gene exchange between strains.", "credit": "Orgeur M et al., FEMS Microbiol Rev 2024;48:fuae006, Figure 3. CC BY 4.0. Panel A only, cropped.", "w": 699, "h": 363}]}
```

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

### What the bacterium actually changes inside one person

A 2026 meta-analysis gives the clearest picture so far of in-host evolution. The authors assembled **5,882 high-quality genomes from 1,044 patients** who each had more than one isolate sequenced, then looked for genes mutated far more often than chance would allow across unrelated patients. Convergent evolution of that kind is strong evidence of selection rather than drift.

They identified **21 genes, 25 operons and 27 promoter regions** enriched for mutations. The list falls into two groups:

- **Drug resistance**, including loci for first-line, second-line and last-line drugs, plus candidate drug-tolerance genes such as *prpR*, *fadD11*, *ndhA*, *fadE5* and the *mce1* operon.
- **Virulence**, specifically regulators (*phoR*, *whiB6*, *mycP1*) and effectors (*espK*, *eccE1*) of the ESX-1 locus. The bacterium is not only dodging drugs; it is adjusting how it interacts with the immune system during a single infection.

One finding is directly clinical: **fluoroquinolone resistance was acquired more often during treatment than resistance to other drugs**. The authors offer two explanations, both plausible in Viet Nam. Fluoroquinolones are used empirically for community-acquired infections, so the bacterium often meets the drug before anyone suspects TB; and heteroresistance to fluoroquinolones is more common, giving selection a resistant minority to work on.

The study counted only fixed variants and excluded heterozygous ones, so mutations still on their way to fixation were not included. The true rate of adaptation is therefore likely higher than reported.

*Source: Zhang H et al. In-host mutational adaptation of Mycobacterium tuberculosis complex strains during tuberculosis. 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/)*

### Why lineage 2 keeps turning up in multidrug-resistant outbreaks

Clonality explains how resistance arises, but not why some genotypes spread it further than others ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)).

- **The scale of the problem is regional.** About 3% of new TB cases worldwide are multidrug-resistant, but in parts of Eastern Europe and Central Asia up to 40% of newly diagnosed cases and 60% of retreatment cases are.
- **Poor programme performance is the main driver**, but bacterial factors contribute. L2 is repeatedly associated with multidrug-resistant disease. One hypothesis is a higher mutation rate; laboratory studies testing it have given contradictory results: [Ford 2013](https://doi.org/10.1038/ng.2656) found a higher rate in lineage 2 than in lineage 4, whereas [Werngren and Hoffner 2003](https://doi.org/10.1128/JCM.41.4.1520-1524.2003) and [Castro 2020](https://doi.org/10.1093/molbev/msz214) did not find a higher rate in Beijing strains. A second hypothesis, not mutually exclusive, is that the fitness cost of a resistance mutation is lower in L2 than in other genotypes, so resistant L2 strains keep transmitting.
- **Some genotypes are named because they spread.** W148 (L2.2.1) is distributed across Eastern Europe and Central Asia; the Central Asia Outbreak strain, the Beijing W strain of the first reported multidrug-resistant outbreak, the Ural genotype (L4.3.3) and LAM4/KZN (L4.3.3) are others. There is no formal definition of a "dominant multidrug-resistant genotype", so the term describes an observation, not a category.
- **Measuring transmission has its own pitfalls.** SNP clustering and terminal branch lengths both depend on the molecular clock rate and on how densely a setting was sampled, so comparing clustering rates between lineages or between studies is not straightforward.
- **One patient can carry more than one genotype.** Within-host diversity comes from microevolution of a single strain and from polyclonal infection, whether simultaneous or by later superinfection. Both produce mixed signals in sequencing data, and they need different clinical interpretations.

### Structural change: what SNP analysis does not see

No horizontal gene transfer does not mean strains differ only one nucleotide at a time. An analysis of complete genomes from 151 strains found 2,601 variable regions totalling 1.3 million base pairs, of which IS6110 insertions accounted for 455,000 ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Under biofilm growth conditions the bacteria also select large duplications of about 120,000 base pairs.

Short-read sequencing usually leaves these regions out because reads cannot be aligned there reliably. Two strains that are "0 SNPs apart" can therefore still differ in genome structure.

### The effect of a resistance mutation depends on the background

How much a resistance mutation changes transmission depends on the strain that carries it. This is called epistasis. Work in Georgia, formerly a hot spot of multidrug-resistant TB, showed the following ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)):

- In lineage 2, some multidrug-resistant genotypes transmitted **as well as** susceptible lineage 2 strains.
- In lineage 4, multidrug resistance always came with **reduced** transmission.
- The genotypes that transmitted well tended to carry *rpoB* S450L, which has a low growth cost in the laboratory, together with compensatory mutations in RNA polymerase.

In India most TB is caused by lineages 1 and 3, yet most multidrug-resistant TB is linked to lineage 2. It is not known whether lineages 2 and 4 are biologically suited to multidrug resistance or whether the pattern reflects history and incomplete surveillance elsewhere.

### Evolution inside a patient happens site by site

Bacterial foci in the lung mix little. In macaques infected with barcoded strains, each granuloma grew almost independently. Drift therefore matters a great deal within each focus, and one sputum sample reflects only the lesions that open into the airways. Extrapulmonary TB, including meningitis, is not passed on and is regarded as an evolutionary dead end.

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
- The same resistance mutation can reduce transmission in one lineage and not in another.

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
- Ford CB et al. Mycobacterium tuberculosis mutation rate estimates from different lineages predict substantial differences in the emergence of drug-resistant tuberculosis. *Nat Genet* 2013. [PMID 23749189](https://pubmed.ncbi.nlm.nih.gov/23749189/) · [DOI](https://doi.org/10.1038/ng.2656)
- Werngren J, Hoffner SE. Drug-susceptible Mycobacterium tuberculosis Beijing genotype does not develop mutation-conferred resistance to rifampin at an elevated rate. *J Clin Microbiol* 2003. [PMID 12682139](https://pubmed.ncbi.nlm.nih.gov/12682139/) · [DOI](https://doi.org/10.1128/JCM.41.4.1520-1524.2003)
- Castro RAD et al. The Genetic Background Modulates the Evolution of Fluoroquinolone-Resistance in Mycobacterium tuberculosis. *Mol Biol Evol* 2020. [PMID 31532481](https://pubmed.ncbi.nlm.nih.gov/31532481/) · [DOI](https://doi.org/10.1093/molbev/msz214)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Zhang H et al. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
