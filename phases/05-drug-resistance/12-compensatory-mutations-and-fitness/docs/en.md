# Compensatory mutations and fitness

> Resistance costs the bacterium something, until a second mutation pays the bill.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Resistance mutations usually damage something the bacterium needs. *rpoB* S450L sits in RNA polymerase, the enzyme that transcribes every gene. A strain carrying it should grow more slowly and transmit less well than its drug-susceptible neighbours.

For a while that was the hope: drug-resistant TB would be self-limiting, because resistance costs fitness. It has not worked out that way, and the reason is the subject of this lesson.

## The concept

### Fitness cost, and how it is paid off

A **fitness cost** is the reduction in growth rate, survival or transmissibility that a mutation imposes. Early work showed that resistance mutations in *M. tuberculosis* do carry such costs ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)).

A **compensatory mutation** is a second mutation, elsewhere in the genome, that restores function without reversing the resistance. The classic pair:

| Mutation | Where | Effect |
| --- | --- | --- |
| *rpoB* S450L | beta subunit of RNA polymerase | rifampicin resistance, impaired transcription |
| *rpoC* or *rpoA* substitutions | other subunits of the same enzyme | restore polymerase function, resistance unchanged |

The resistant strain is then nearly as fit as a susceptible one, and the selective disadvantage that was supposed to contain it disappears. Compensation is a form of **epistasis**: the effect of the second mutation depends entirely on the presence of the first.

### Why this matters for transmission

Compensated resistant strains transmit. Acquisition of compensatory mutations following resistance-conferring mutations such as *rpoB* S450L has been linked to higher transmission rates, and compensatory mutations are thought to act through structural changes in the polymerase complex ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)).

Two consequences follow for how drug-resistant TB behaves as an epidemic:

- **Primary, not acquired, resistance dominates where compensation is common.** Most patients with multidrug-resistant TB in high-burden settings were infected with a resistant strain; they did not generate it during their own treatment.
- **Controlling drug-resistant TB is an infection-control problem as much as a treatment-adherence problem.** Blaming resistance on poor adherence misreads the epidemiology where compensated strains circulate.

The *rpoC* mutations Lys71Asn and Glu49Gly were present in the discordant Beijing-lineage isolates described in lesson 05-11, alongside their *rpoB* resistance mutations ([Chen 2026](https://doi.org/10.1128/spectrum.03261-25)). Compensation is visible in routine sequencing data, if the pipeline reports it.

```media
{"items": [{"kind": "image", "src": "media/compensatory-mutation-positions.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13055236/", "title": "Positions of putative compensatory mutations in rpoA, rpoB and rpoC in 206 rifampicin-resistant isolates from Hunan, China", "note": "Far more isolates carry a mutation in rpoC (44) than in rpoB (11) or rpoA (8). In this study compensated strains did not cluster more often (21.7% against 32.8%, P = 0.113). The evidence on transmission is therefore mixed.", "credit": "He W et al., Microbiol Spectr 2026;14:e0259725, Figure 2. CC BY 4.0.", "w": 787, "h": 460}]}
```

### Lineage 2 and the fitness question

Lineage 2, the East Asian or Beijing lineage, is associated with high virulence, increased transmissibility and the spread of multidrug-resistant strains ([Atavliyeva 2024](https://doi.org/10.3389/fmicb.2024.1384791)). Whether lineage 2 acquires compensatory mutations more readily, or simply has more opportunity because it circulates where resistance is common, is not settled. Association in observational data does not separate the two, and sampling in high-burden settings is uneven.

The broader evolutionary picture is that lineage-level differences in the *M. tuberculosis* complex reflect long-standing ecological and demographic history as much as any single genetic property ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Treat "lineage 2 is more transmissible" as a statistical association reported across several settings, not as a mechanism established for an individual strain.

### What to do with a compensatory mutation in a report

It does not change the regimen. It changes the interpretation:

- It indicates the resistance is **established and stable**, not a recent laboratory artefact.
- It raises the prior that the strain is **transmitted rather than acquired**, which makes contact investigation more important.
- It argues against expecting the resistant population to be outcompeted if drug pressure is removed.

### Compensation beyond *rpoA* and *rpoC*

S450L makes RNA polymerase pause and terminate too often. Mutations in **NusG** reduce pausing and restore growth in bacteria carrying S450L, and they are under positive selection in clinical isolates ([Eckartt 2024](https://doi.org/10.1038/s41586-024-07206-5)). This gives a mechanism to "fitness cost", which used to be measured mainly as growth rate.

For isoniazid, a small study suggests that mutations in the 5' region of *sodA* may compensate for *katG* S315T ([Bastolla 2025](https://doi.org/10.1093/gbe/evaf120)); see reading 05-02.

### Data from Vietnam

In 173 rifampicin- or isoniazid-resistant strains collected in 2009, of which 123 were multidrug-resistant ([Nguyen 2025](https://doi.org/10.1111/tmi.14104)):

- **19.5%** of multidrug-resistant strains carried a compensatory mutation in *rpoA*, *rpoB* or *rpoC*.
- The proportion was **21.1%** in Beijing genotypes against **3.3%** in East African-Indian genotypes (odds ratio 7.7; 95% CI 1.0 to 61.2). The interval is very wide.
- Strains with S450L carried *rpoA* or *rpoC* mutations more often than strains with other *rpoB* mutations (odds ratio 5.4; 95% CI 1.4 to 21.1).

The strains date from 2009 and were selected by resistance pattern, so these figures should not be read as current prevalence. Another genomic analysis from Vietnam also found the Beijing lineage to be the main driver of resistance evolution and transmission, with different lineages following characteristic mutational pathways ([Silcocks 2023](https://doi.org/10.1128/spectrum.02562-23)).

### Host immunity is part of the calculation

Fitness always refers to a particular environment. Low-fitness *rpoB* mutations are more common in advanced HIV infection, possibly because immune pressure is weaker ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). A mutant that "loses" in the test tube can still cause disease in someone with weakened immunity.

## See it in practice

A sequencing report on a new patient, never treated before, shows *rpoB* S450L with *rpoC* G594E, lineage 2.

Read it this way. The patient has primary multidrug-resistant TB: they were infected with a resistant strain rather than generating it. The compensatory mutation means the strain is fit and transmits, so contact investigation is a priority and should not be deferred. And no part of this result should be read as a failure of adherence by this patient, who has not yet been treated.

## Take it away

- Resistance mutations usually impose a fitness cost, which should limit the spread of resistant strains.
- Compensatory mutations, typically in *rpoC* or *rpoA* for *rpoB* resistance, restore function without reversing resistance.
- Compensated strains transmit, so primary resistance dominates in settings where compensation is common.
- Compensation is epistasis: the second mutation's effect depends on the first, which is why mutation-by-mutation catalogues cannot capture it.
- A compensatory mutation does not change the regimen; it changes the priority given to contact investigation.
- NusG mutations also compensate for rifampicin resistance; checking only *rpoA* and *rpoC* is not enough.
- In a 2009 strain collection from Vietnam, 19.5% of multidrug-resistant strains carried compensatory mutations, more often in Beijing genotypes.

## Check yourself

```quiz
[
 {"q": "What does a compensatory mutation do?", "options": ["Reverses the resistance mutation", "Restores the function damaged by the resistance mutation while leaving resistance intact", "Causes resistance to a second drug", "Repairs the DNA"], "answer": 1, "explain": "For rpoB resistance these are usually in rpoC or rpoA, other subunits of the same polymerase."},
 {"q": "Why does compensation change how drug-resistant TB spreads?", "options": ["It makes the bacteria resistant to more drugs", "It removes the fitness disadvantage, so resistant strains transmit as well as susceptible ones", "It makes the disease milder", "It shortens the incubation period"], "answer": 1, "explain": "Primary resistance then dominates: most patients are infected with a resistant strain rather than generating one."},
 {"q": "A treatment-naive patient has rpoB S450L with rpoC G594E. What follows?", "options": ["Poor adherence caused the resistance", "This is primary resistance in a fit, transmissible strain, so contact investigation is a priority", "The result is a laboratory error", "The regimen should include rifampicin"], "answer": 1, "explain": "The patient has not been treated, so resistance cannot have been acquired during their own treatment."},
 {"q": "Why can a mutation-by-mutation catalogue not capture compensation?", "options": ["Compensatory mutations are too rare", "The effect of the second mutation depends on the first, which is epistasis", "They occur outside coding regions", "They are not detected by sequencing"], "answer": 1, "explain": "An rpoC substitution alone means little; alongside rpoB S450L it means a fit, transmissible resistant strain."}
]
```

## Key terms

```flashcards
[
 {"front": "Fitness cost", "back": "The reduction in growth, survival or transmissibility imposed by a mutation. Most resistance mutations carry one."},
 {"front": "Compensatory mutation", "back": "A second mutation elsewhere in the genome that restores function without reversing resistance. For rpoB resistance these are usually in rpoC or rpoA."},
 {"front": "Epistasis", "back": "The effect of one mutation depending on the presence of another. Compensation is the clearest example in TB, and it lies outside mutation-by-mutation catalogues."},
 {"front": "Primary resistance", "back": "Resistance present in the strain that infected the patient, as opposed to resistance acquired during that patient's own treatment."},
 {"front": "Lineage 2", "back": "The East Asian or Beijing lineage, associated in several settings with higher transmissibility and with the spread of multidrug-resistant strains."},
 {"front": "NusG", "back": "A transcription factor. Mutations at its interface with RNA polymerase reduce pausing and compensate for S450L."}
]
```

## Further reading

- Atavliyeva S et al. Genetic diversity, evolution and drug resistance of Mycobacterium tuberculosis lineage 2. *Front Microbiol* 2024. [PMID 38827149](https://pubmed.ncbi.nlm.nih.gov/38827149/) · [DOI](https://doi.org/10.3389/fmicb.2024.1384791)
- Chen Y-L et al. Phenotypic discordance in rifampicin resistance detection among Mycobacterium tuberculosis isolates from China: insights from whole-genome sequencing and a structured literature review. *Microbiol Spectr* 2026. [PMID 42405793](https://pubmed.ncbi.nlm.nih.gov/42405793/) · [DOI](https://doi.org/10.1128/spectrum.03261-25)
- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Eckartt KA et al. Compensatory evolution in NusG improves fitness of drug-resistant M. tuberculosis. *Nature* 2024. [PMID 38509362](https://pubmed.ncbi.nlm.nih.gov/38509362/) · [DOI](https://doi.org/10.1038/s41586-024-07206-5)
- Bastolla U et al. Fitness Effect of the Isoniazid Resistance Mutation S315T of the Catalase-Peroxidase Enzyme KatG of Mycobacterium tuberculosis. *Genome Biol Evol* 2025. [PMID 40580943](https://pubmed.ncbi.nlm.nih.gov/40580943/) · [DOI](https://doi.org/10.1093/gbe/evaf120)
- Nguyen QH et al. Multi-drug resistance and compensatory mutations in Mycobacterium tuberculosis in Vietnam. *Trop Med Int Health* 2025. [PMID 40078052](https://pubmed.ncbi.nlm.nih.gov/40078052/) · [DOI](https://doi.org/10.1111/tmi.14104)
- Silcocks M et al. Evolution and transmission of antibiotic resistance is driven by Beijing lineage *Mycobacterium tuberculosis* in Vietnam. *Microbiol Spectr* 2023. [PMID 37971428](https://pubmed.ncbi.nlm.nih.gov/37971428/) · [DOI](https://doi.org/10.1128/spectrum.02562-23)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812) (abstract only read so far)
