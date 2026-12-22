# Slow growth and metabolism

> Eighteen hours to divide, and it eats our cholesterol while it waits.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Learn
**Prerequisites:** 02-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

*E. coli* divides every 20 minutes. *M. tuberculosis* takes 18 to 24 hours at its fastest, and that single fact shapes everything downstream: six weeks of culture, six months of treatment, a disease that takes years to declare itself.

## The concept

Slow growth is not laziness. It is the price of a particular way of making a living.

**Why it is slow:**

- **A low-permeability envelope.** Nutrients cross the mycolate barrier slowly. The wall that protects also starves.
- **Expensive chemistry.** Building 60 to 90 carbon mycolic acids consumes a great deal of energy and carbon per cell.
- **A single ribosomal RNA operon.** Fast-growing bacteria carry several; *M. tuberculosis* has one, capping how quickly it can build ribosomes.

**What it eats inside us.** The textbook picture of a bacterium picking one sugar at a time does not apply. Metabolite profiling with labelled carbon showed that *M. tuberculosis* **co-catabolises several carbon sources at the same time**, routing each one to a different metabolic fate through glycolysis, the pentose phosphate pathway or the TCA cycle, and growing faster for it. This is unusual: most bacteria use catabolite repression and grow in two phases.

**Host lipids are food.** The bacterium imports and breaks down **host cholesterol** through the *mce4* transporter. This is not needed to establish infection or to grow in resting macrophages, but it is essential for persistence in the lungs of chronically infected mice and for growth inside interferon-gamma-activated macrophages. In other words, when the immune system cuts off the easy nutrients, cholesterol is what keeps the bacterium alive.

```match
{"prompt": "Match each feature to its consequence.", "pairs": [["Low-permeability envelope", "Slow nutrient uptake and slow growth"], ["Single rRNA operon", "A ceiling on ribosome production"], ["Co-catabolism of carbon sources", "Faster monophasic growth, unlike classical diauxie"], ["mce4 cholesterol import", "Persistence in activated macrophages"], ["Fatty acid beta-oxidation genes induced in the phagosome", "Lipids, not sugars, fuel intracellular life"]]}
```

### What the bacterium's transcriptome tells us about where it lives

Reading what *M. tuberculosis* switches on inside a macrophage is a way of sampling the phagosome without a probe. That experiment showed an environment that is **nitrosative, oxidative, functionally hypoxic, poor in carbohydrate, and damaging to the cell envelope**: iron scavenging goes up, respiration shifts from aerobic towards anaerobic, a dormancy regulon switches on, fatty acid activation and beta-oxidation genes rise, and envelope repair genes rise too.

## See it in practice

- **Culture time.** Solid media take 3 to 8 weeks; liquid MGIT shortens this but cannot beat the organism's doubling time. Time to positivity is a crude measure of bacterial load.
- **Treatment length.** Drugs that kill replicating bacilli work quickly; the rest of the six months is spent on slowly replicating and non-replicating populations.
- **Why new drug targets look odd.** Bedaquiline targets ATP synthase precisely because energy metabolism matters even when the bacterium is barely dividing.
- **Why cholesterol pathways attract drug developers.** Blocking cholesterol catabolism should not affect acute growth but should undermine persistence.

## Take it away

- The doubling time of 18 to 24 hours comes from a low-permeability envelope, expensive lipid chemistry and a single rRNA operon.
- *M. tuberculosis* co-catabolises several carbon sources at once, which is unusual among bacteria.
- Host cholesterol, imported through mce4, is needed for persistence rather than for initial growth.
- Intracellular transcriptomes describe a hypoxic, nitrosative, carbohydrate-poor phagosome.

## Check yourself

```reveal
[
 {"q": "Why does shortening treatment below four months remain hard?", "a": "Because killing the replicating population is the easy part. Slowly replicating and non-replicating bacilli, living on lipids in a hypoxic environment, are what the long tail of treatment is aimed at."},
 {"q": "A drug blocks cholesterol catabolism. What would you expect in a mouse model?", "a": "Little effect on early growth, but impaired persistence in the chronic phase and poorer growth inside activated macrophages."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Slow grower | Weak bacterium | A doubling time of 18 to 24 hours set by envelope, chemistry and ribosome supply |
| Co-catabolism | Eating anything | Using several carbon sources simultaneously, each routed to a different fate |
| mce4 | A virulence gene | A transporter system that imports host cholesterol |

## Further reading

- de Carvalho LPS et al. Metabolomics of Mycobacterium tuberculosis reveals compartmentalized co-catabolism of carbon substrates. *Chem Biol* 2010. [PMID 21035735](https://pubmed.ncbi.nlm.nih.gov/21035735/) · [DOI](https://doi.org/10.1016/j.chembiol.2010.08.009)
- Pandey AK, Sassetti CM. Mycobacterial persistence requires the utilization of host cholesterol. *Proc Natl Acad Sci U S A* 2008. [PMID 18334639](https://pubmed.ncbi.nlm.nih.gov/18334639/) · [DOI](https://doi.org/10.1073/pnas.0711159105)
- Schnappinger D et al. Transcriptional adaptation of Mycobacterium tuberculosis within macrophages: insights into the phagosomal environment. *J Exp Med* 2003. [PMID 12953091](https://pubmed.ncbi.nlm.nih.gov/12953091/) · [DOI](https://doi.org/10.1084/jem.20030846)
- Cole ST et al. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Yadav V et al. Redox metabolism at the host-pathogen interface in Mycobacterium tuberculosis. *J Exp Med* 2026. [PMID 43043362](https://pubmed.ncbi.nlm.nih.gov/43043362/) · [DOI](https://doi.org/10.1084/jem.20260044)
- Farnia P et al. A Key Metabolic Protein in Active Mycobacterium tuberculosis: Insights into Carbon, Nitrogen, and Sulfur Metabolism. *Adv Exp Med Biol* 2026. [PMID 41207940](https://pubmed.ncbi.nlm.nih.gov/41207940/) · [DOI](https://doi.org/10.1007/978-3-031-96883-9_6)
- Silva M et al. Essential redundancies fuel Mycobacterium tuberculosis adaptation to the host. *PLoS Pathog* 2025. [PMID 41348814](https://pubmed.ncbi.nlm.nih.gov/41348814/) · [DOI](https://doi.org/10.1371/journal.ppat.1013749) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12680188/)
