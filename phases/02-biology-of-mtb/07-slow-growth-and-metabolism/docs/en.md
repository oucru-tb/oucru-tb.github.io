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

### Redundancy is the reason this organism is hard to starve

A 2026 review asks a question worth sitting with: why does an obligate human pathogen, after millennia of co-evolution with one host, still carry duplicate ways of doing the same job?

Complete redundancy should not survive evolution. If two genes do exactly the same thing, one of them drifts into a pseudogene. Redundancy persists when the overlap is only partial, when each copy has a divergent secondary function. That asymmetry buys **phenotypic plasticity**: an essential function keeps working while the environment changes around it.

*M. tuberculosis* keeps this redundancy at several levels, and energy metabolism is the clearest example. The bacterium meets very different niches inside one person, inside a macrophage and outside one, in a caseous centre and in a well-oxygenated lesion edge. Redundant routes in energy metabolism mirror that heterogeneity directly.

For drug development this cuts both ways. A target with a redundant backup will not kill the bacterium when it is inhibited, which is why many biochemically attractive targets fail. On the other hand, the conditions that force the bacterium onto one particular route also remove its alternatives, and a drug given at that moment has no backup to overcome.

*Source: Silva M et al. Essential redundancies fuel Mycobacterium tuberculosis adaptation to the host. 2026. [PMID 41348814](https://pubmed.ncbi.nlm.nih.gov/41348814/)*

```media
{"items": [{"kind": "image", "src": "media/energy-redundancy.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12680188/", "title": "Redundant pathways in M. tuberculosis energy metabolism, and their inhibitors", "note": "Many steps are served by two or more enzymes, such as the NADH dehydrogenases and the terminal oxidases. ATP synthase, by contrast, has no substitute, and it is the target of bedaquiline.", "credit": "Silva M et al., PLoS Pathog 2025;21:e1013749, Figure 1. CC BY 4.0.", "w": 1400, "h": 910}]}
```

### Nitrogen and sulfur, the two elements usually left out

Discussions of mycobacterial metabolism stay on carbon. Nitrogen and sulfur explain two things carbon does not: how the bacterium builds amino acids inside a host cell, and how it survives the oxidative burst ([Farnia 2026, chapter 6](https://doi.org/10.1007/978-3-031-96883-9_6)).

**A split tricarboxylic acid cycle.** The cycle in *M. tuberculosis* is branched into an oxidative and a reductive arm. Under hypoxia or when carbohydrate is scarce, flux shifts to the reductive arm, which conserves carbon while keeping redox balance. The organism also replaces the usual α-ketoglutarate dehydrogenase with Kgd. The glyoxylate shunt, through isocitrate lyase and malate synthase, runs alongside and conserves carbon during lipid catabolism. Fumarase (fumC) sits in the reductive arm and is being examined as a drug target.

**Nitrogen.** Ammonium enters through the transporter AMtb, whose activity is controlled by the PII protein GlnK. Under nitrogen limitation GlnK binds ATP and 2-oxoglutarate and stays in the cytosol, leaving uptake open; when nitrogen is plentiful it binds ADP, moves to the membrane and shuts the transporter down. The bacterium prefers amino acids such as asparagine and aspartate over inorganic ammonium, which fits the nutrient composition of the host cell, and it co-metabolises several nitrogen sources at once, just as it does with carbon. Alanine dehydrogenase works in both directions, using alanine and assimilating ammonium.

**Sulfur.** The sulfate assimilation pathway produces cysteine, the precursor of the low-molecular-weight thiols mycothiol and ergothioneine. These are the organism's main antioxidants against the oxidative stress of the macrophage. The trans-sulfuration pathway converts methionine to cysteine, which links methylation to antioxidant capacity.

The pattern across all three elements is the same one seen with carbon: several sources used at once, and pathways that can be rerouted rather than switched off.

### Redundancy is the point, not an accident

A genome that has been shrinking for millennia still keeps duplicate functions. That looks wasteful until you look at where the bacillus has to live ([Silva 2025](https://doi.org/10.1371/journal.ppat.1013749)).

- **Pure redundancy does not survive evolution.** If two gene products did exactly the same thing, one would accumulate loss-of-function mutations. What is conserved instead is *partial* overlap: two enzymes share a core function but differ in a secondary one, or in the conditions under which each works best.
- **The advantage is phenotypic plasticity.** An essential cellular function keeps working when the environment changes, because a different member of the pair takes over.
- **Energy metabolism is the clearest case.** The host niches the bacillus occupies differ sharply in oxygen, pH, nutrients and redox state, from the airway to the inside of an activated macrophage to the centre of a caseous lesion. Redundant energy-generating routes let one genome cover all of them.
- **The consequence for drug development is uncomfortable.** A target with a redundant partner can be inhibited without killing the organism, because the alternative route carries the load. This is one reason compounds that look potent against a purified enzyme fail in a macrophage or a mouse. It also argues for inhibiting both members of a redundant pair, or for picking targets where no partner exists.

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
