# Preclinical models

> No animal reproduces human tuberculosis, so every preclinical result is partial.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 08-06
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A compound has survived the filters of lessons 08-05 and 08-06. Before anyone gives it to a person, it has to work in an animal.

Which animal, and what counts as working? The honest answer is that **no model reproduces the full picture of human tuberculosis** ([Nangpal 2025](https://doi.org/10.3389/fcimb.2025.1572547)), so every preclinical result is a partial answer.

## The concept

### The models, and what each gives up

| Model | Strengths | What it lacks |
| --- | --- | --- |
| Macrophage infection, in vitro and ex vivo | Cheap, fast, well suited to studying bacterial physiology | No tissue architecture, no granuloma |
| Mouse (BALB/c, C57BL/6) | Immunological reagents abundant, genetics tractable, used for drug efficacy, pharmacokinetics and vaccines | Granuloma structure differs from human; **no necrotic cores** |
| Mouse (C3HeB/FeJ) | Forms necrotic, caseous lesions | Still a mouse; more variable |
| Guinea pig (Dunkin Hartley) | Highly susceptible; **forms necrotic cores like humans**; inexpensive | Few immunological reagents |
| Rabbit | Cavitary disease | Expensive, fewer reagents |
| Non-human primate | Closest to human disease, including the latent to active spectrum | Cost and ethical constraints |

The necrotic core is the recurring dividing line. In human disease, granulomas with a caseous centre are where bacteria persist and where drugs penetrate poorly. A model without them cannot test whether a compound reaches those bacteria. BALB/c and C57BL/6 mice, the workhorses, **fail to develop necrotic and hypoxic granulomas** ([Nangpal 2025](https://doi.org/10.3389/fcimb.2025.1572547)); C3HeB/FeJ and guinea pigs do.

This explains the C3HeB/FeJ strain's place in the field. Its susceptibility traces to the **sst1 locus** on chromosome 1, identified by Kramnik and colleagues from a cross with resistant C57BL/6 mice; sst1 controls granuloma formation and lung necrosis, and the *Ipr1* gene within it is responsible ([Nangpal 2025](https://doi.org/10.3389/fcimb.2025.1572547), lesson 10-07).

```media
{"items": [{"kind": "image", "src": "media/mouse-necrotic-granuloma.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9211424/", "title": "A centrally necrotic granuloma in the lung of a mouse overexpressing interleukin-13", "note": "The letter n marks necrosis and c a cellular lesion. Panel C shows the fibrous cuff in blue, panel D the rim of macrophages in brown. This is a genetically modified BALB/c line, not in the table above. It shows the structure that ordinary BALB/c mice do not form.", "credit": "Walter K et al., Antimicrob Agents Chemother 2022;66:e0158821, Figure 1. CC BY 4.0.", "w": 666, "h": 534}]}
```

### Beyond animals

Three-dimensional tissue models, **lung-on-chip** infection models, in vitro granuloma models and **organoids** are newer systems ([Nangpal 2025](https://doi.org/10.3389/fcimb.2025.1572547)). Organoids are self-organising multicellular aggregates grown from stem cells that reproduce the structure and cellular heterogeneity of human tissue.

Their current limit is that reproducing a **caseous central core and hypoxic conditions** together requires systems more elaborate than those in routine use ([Nangpal 2025](https://doi.org/10.3389/fcimb.2025.1572547)). For now they complement animals rather than replace them.

### Using genetic variation deliberately

Mouse **genetic reference populations** are panels of strains whose genomes are known. Infecting them and measuring disease across the panel allows **quantitative trait locus mapping**: finding the genomic regions associated with a tuberculosis phenotype ([Meade 2025](https://doi.org/10.1016/j.tim.2024.06.007)).

This is the mouse counterpart of the human genome-wide association studies of lesson 10-02, with the advantage that the exposure, the strain and the dose are controlled. These resources have identified host-pathogen interactions that human studies could not resolve ([Meade 2025](https://doi.org/10.1016/j.tim.2024.06.007)).

For drug development, the relevant implication is that **a drug's effect depends on host genotype**. A compound tested in one inbred strain has been tested in one host background.

### Beyond killing bacteria

Cure is not the only endpoint. More than half of people with microbiologically cured tuberculosis have **post-tuberculosis lung disease**, and the number of tuberculosis survivors worldwide was estimated at **155 million in 2020** ([Ofori-Anyinam 2026](https://doi.org/10.1128/iai.00523-24)). Standard regimens eliminate the bacterium but rarely restore lung health.

This has a direct consequence for preclinical work: a model is needed in which **tissue damage** is an endpoint alongside bacterial load, and the C3HeB/FeJ mouse is proposed for exactly that, because it produces the necrotic lesions that damage follows from ([Ofori-Anyinam 2026](https://doi.org/10.1128/iai.00523-24)). Host-directed therapies (lesson 08-10) are the intervention class being tested against it.

### Reading a preclinical result

1. Which model, and does it form necrotic lesions?
2. What was measured: bacterial load at the end of treatment, relapse after treatment stops, or tissue damage?
3. Was the compound given alone or in combination? Tuberculosis is never treated with one drug.
4. For how long, at what exposure, and does that exposure resemble what a person would get?
5. One host genotype or several?

### In vitro models have pitfalls of their own

The list of models above leans toward animals, but one in vitro model accepted by a regulator also matters in TB drug development. The **hollow fiber system** grows bacteria in the extracapillary space of a cartridge while drug is infused into the intracapillary space along the concentration-time curve seen in humans. This makes it possible to study the link between pharmacokinetics and killing without animals, and the European Medicines Agency has qualified the system to support anti-TB drug development.

A study of the system's technical conditions shows that results depend on something few would think of: **the material the fibres are made of** ([Sanz-García et al 2026](https://doi.org/10.1016/j.isci.2026.115292)). The authors tested ten anti-TB drugs, namely bedaquiline, clarithromycin, delamanid, ethambutol, isoniazid, linezolid, moxifloxacin, pretomanid, rifampicin and rifapentine, plus the three-drug BPaL combination, across the three common fibre materials polysulfone, polyvinylidene fluoride and cellulose.

Results differed sharply between drugs. Ethambutol and linezolid were within the compatibility range on all three fibre types. Isoniazid worked with polysulfone and cellulose but not polyvinylidene fluoride. Clarithromycin and moxifloxacin worked only with polysulfone. Rifampicin and rifapentine could only be used with cellulose. Pretomanid and delamanid were outside the range on every fibre. Bedaquiline failed with polysulfone and polyvinylidene fluoride. Broadly, the more hydrophilic the drug the easier the fit, while lipophilic drugs bound to the fibres or failed to cross the semipermeable membrane.

The second point matters even more to anyone reading a paper that uses this system. Most studies report drug concentrations only in the intracapillary space, while **the bacteria sit in the extracapillary space**, and the two concentrations are not the same. The authors treat measurement in the extracapillary space as a required verification step, and recommend that every study run drug-fibre compatibility tests without bacteria before the main experiment.

This is an instance of a general rule: every model carries its own set of technical pitfalls, and a reader has to know where a model can go wrong before trusting the numbers it produces.

## See it in practice

A compound sterilises the lungs of BALB/c mice after four weeks.

That is a real result, but BALB/c mice do not form necrotic granulomas. The compound has not been shown to reach bacteria in a caseous, hypoxic lesion, which is where the hardest-to-kill organisms in a person sit. The next step is a model that produces such lesions, usually C3HeB/FeJ mice or guinea pigs, and an endpoint of relapse after treatment stops rather than bacterial load at its end.

## Take it away

- No model reproduces the full picture of human tuberculosis; every preclinical result is partial.
- BALB/c and C57BL/6 mice do not form necrotic or hypoxic granulomas, so they cannot test whether a compound reaches bacteria in caseous lesions.
- C3HeB/FeJ mice and guinea pigs do form necrotic cores; C3HeB/FeJ susceptibility maps to the sst1 locus and the *Ipr1* gene within it.
- Mouse genetic reference populations allow quantitative trait locus mapping of tuberculosis phenotypes, and show that drug effect depends on host genotype.
- Over half of cured patients have post-tuberculosis lung disease, with 155 million survivors estimated in 2020, so tissue damage is an endpoint alongside bacterial load.
- The hollow fiber system is qualified by the European Medicines Agency, but drug compatibility with the fibre material differs sharply between drugs.
- The bacteria sit in the extracapillary space, so drug concentration has to be measured there and not only in the intracapillary space.

## Check yourself

```quiz
[
 {"q": "Why can a result in BALB/c mice not settle whether a compound reaches persistent bacteria?", "options": ["BALB/c mice are naturally resistant to TB infection", "They do not form necrotic, hypoxic granulomas as people do", "The dose given to mice cannot be controlled precisely", "They clear all of the bacteria within a few weeks"], "answer": 1, "explain": "C3HeB/FeJ mice and guinea pigs form necrotic cores and are used for that question."},
 {"q": "What does the sst1 locus control, and in which strain does it matter?", "options": ["Drug metabolism in the liver of guinea pigs", "Granuloma necrosis, in C3HeB/FeJ mice", "Antibody production in BCG-vaccinated rabbits", "Bacterial growth rate, in every species"], "answer": 1, "explain": "It was mapped to chromosome 1 from a cross with resistant C57BL/6 mice; the Ipr1 gene within it is responsible."},
 {"q": "Why is post-tuberculosis lung disease relevant to preclinical drug testing?", "options": ["It shows which drug belongs in the first regimen", "Over half of cured patients are left with lung damage", "It occurs only in resistant TB, the hardest group to treat", "Current regimens already prevent it almost completely"], "answer": 1, "explain": "Standard regimens eliminate the bacterium but rarely restore lung health. Tissue damage must therefore be an endpoint alongside bacterial load."},
 {"q": "What do mouse genetic reference populations add that human association studies cannot?", "options": ["Sample sizes far larger than in human studies", "Control over the exposure, the strain and the dose", "Immune responses identical to those in humans", "A lower sequencing cost for each of the samples"], "answer": 1, "explain": "This is the mouse counterpart of a genome-wide association study, with the exposure held constant."}
]
```

## Key terms

```flashcards
[
 {"front": "Necrotic granuloma", "back": "A lesion with a caseous, hypoxic centre where bacteria persist and drugs penetrate poorly. The dividing line between tuberculosis models."},
 {"front": "C3HeB/FeJ", "back": "A mouse strain that forms necrotic, caseous lesions. Its susceptibility maps to the sst1 locus on chromosome 1, which controls granuloma formation and lung necrosis."},
 {"front": "Genetic reference population", "back": "A panel of mouse strains with known genomes. Infecting the panel allows quantitative trait locus mapping of tuberculosis phenotypes under controlled exposure."},
 {"front": "Post-tuberculosis lung disease", "back": "Lasting respiratory impairment after microbiological cure. Affects over half of survivors, an estimated 155 million people worldwide in 2020."},
 {"front": "Organoid", "back": "A self-organising multicellular aggregate grown from stem cells that reproduces human tissue structure. Limited for tuberculosis by the difficulty of reproducing a caseous core and hypoxia together."}
]
```

## Further reading

- Nangpal P et al. Model systems to study Mycobacterium tuberculosis infections: an overview of scientific potential and impediments. *Front Cell Infect Microbiol* 2025. [PMID 40406522](https://pubmed.ncbi.nlm.nih.gov/40406522/) · [DOI](https://doi.org/10.3389/fcimb.2025.1572547)
- Meade RK, Smith CM. Immunological roads diverged: mapping tuberculosis outcomes in mice. *Trends Microbiol* 2025. [PMID 39034171](https://pubmed.ncbi.nlm.nih.gov/39034171/) · [DOI](https://doi.org/10.1016/j.tim.2024.06.007)
- Ofori-Anyinam B et al. Post-TB lung disease: pathogenesis, host-directed therapies, and the C3HeB/FeJ model for pre-clinical advances. *Infect Immun* 2026. [PMID 41661106](https://pubmed.ncbi.nlm.nih.gov/41661106/) · [DOI](https://doi.org/10.1128/iai.00523-24)
- Sanz-García F et al. An assay toolkit for anti-tuberculosis drugs in the hollow fiber system. *iScience* 2026. [PMID 41940336](https://pubmed.ncbi.nlm.nih.gov/41940336/) · [DOI](https://doi.org/10.1016/j.isci.2026.115292) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13049661/)
