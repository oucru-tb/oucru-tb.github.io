# How resistance emerges in a patient

> The resistant mutants were already there. Treatment only decides which ones survive.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Genome
**Prerequisites:** 02-10
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A man starts standard treatment for drug-susceptible TB. Three and a half years later he has extensively drug-resistant disease. Nobody infected him a second time. You can watch the whole thing happen in his sequence data, and what you see is not a single step but a crowd of competing clones.

## The concept

```media
{"items": [{"kind": "image", "src": "media/treatment-kinetics.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8154215/", "title": "Three courses of the bacterial population after treatment starts", "note": "Susceptible bacteria (green) fall quickly. Persisters (purple) fall slowly, which is why treatment is long. If the regimen is too weak, resistant bacteria (red) are selected and take over. This is a schematic, not measured data.", "credit": "Singh V et al., Acc Chem Res 2021;54:2361-2376, Figure 3. CC BY 4.0.", "w": 780, "h": 454}]}
```

### The arithmetic of resistance

A cavity can hold around 10^8 to 10^9 bacilli. The chance of a spontaneous mutation conferring resistance at any one locus is roughly 10^-6 to 10^-8 per cell division, depending on the drug. Multiply those and the conclusion is uncomfortable: **in a large cavitary lesion, bacilli resistant to any single drug almost certainly already exist before the first dose.**

This is the entire logic of combination therapy. The chance of one cell being resistant to two drugs with independent mechanisms is the product of the two probabilities, roughly 10^-12 to 10^-16, which exceeds the bacterial population. So:

- **Effective combination therapy prevents resistance.**
- **Adding one drug to a failing regimen creates it.** The new drug meets a population already resistant to the others, and selects for resistance to itself. This is why "never add a single drug to a failing regimen" is the oldest rule in TB treatment.

```calc
pre-test-probability
```

### Watching it happen

Nine serial isolates from one patient over 3.5 years showed a dramatic turnover of competing lineages inside that person. For most drugs, resistance to the same drug **arose independently in more than one clone**, and only one of those clones ultimately prevailed and displaced the others. Almost all the mutations found were either resistance mutations or hitchhikers sitting in the genetic background of one. On top of that, the efflux-associated *iniBAC* operon was progressively up-regulated, a gradual gain in fitness under drugs that is not a mutation at all.

Two lessons follow. First, within-host diversity is real: a single colony picked from a plate may not represent the population. Second, this turnover of mutations and hitchhikers complicates transmission inference whenever resistance is evolving inside a transmission chain.

```media
{"items": [{"kind": "image", "src": "media/within-patient-resistance.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4223161/", "title": "Treatment courses and the appearance of resistance mutations in one patient", "note": "Horizontal bars show when each drug was given. Dashed lines mark available isolates. Boxed mutations are those that eventually became fixed; unboxed mutations were transient.", "credit": "Eldholm V et al., Genome Biol 2014;15:490, Figure 1. CC BY 4.0.", "w": 778, "h": 253}]}
```

### Why some strains get there faster

Bacterial genotype may matter, but the evidence is inconsistent. In [Ford 2013](https://doi.org/10.1038/ng.2656), lineage 2 strains acquired resistance faster than lineage 4 strains in vitro, which the authors attributed to a higher mutation rate. Their stochastic model predicted that a patient infected with a drug-susceptible lineage 2 strain is substantially more likely to already harbour multidrug-resistant bacteria at diagnosis. Other laboratory studies did not find a higher rate in Beijing strains, the main sublineage of lineage 2 ([Werngren and Hoffner 2003](https://doi.org/10.1128/JCM.41.4.1520-1524.2003); [Castro 2020](https://doi.org/10.1093/molbev/msz214)).

```order
{"prompt": "Put these events in the usual order as resistance emerges in one patient.", "items": ["A large bacterial population, containing rare pre-existing resistant mutants", "Drug exposure that is uneven, for example through poor adherence or poor penetration", "Selective survival of the resistant subpopulation", "Competing resistant clones, with one eventually prevailing", "Compensatory mutations restoring fitness, allowing onward transmission"]}
```

### Heteroresistance is the stage before resistance

A 2026 review argues that heteroresistance deserves to be treated as a defined stage in its own right rather than as a laboratory oddity. **Heteroresistance means susceptible and resistant subpopulations coexisting within one bacterial population in one patient.**

The clinically important property follows directly from the definition. Because the resistant subpopulation is a small fraction of the whole, it is **easily missed in routine diagnosis**. A phenotypic drug susceptibility test reports the behaviour of the majority. A molecular test reports the variant it can detect above its own threshold. Both can return "susceptible" while a resistant minority is already present.

The review covers both genetic and phenotypic mechanisms, meaning that a mixed population can arise through mutation under selection, and also through differences in physiological state that do not involve a mutation at all. These two routes have different consequences: one is heritable and will be fixed if selection continues, the other is reversible.

Why this belongs in this lesson. Heteroresistance is the moment captured between a fully susceptible population and a fully resistant one. It is the precursor stage of treatment failure and relapse, and it is the point at which a regimen change can still prevent the resistant subpopulation from taking over. After it is fixed, the opportunity is gone.

The practical question for a laboratory is what proportion its methods can detect, because any result of "susceptible" is really "no resistant subpopulation above our limit of detection".

*Source: Liu S et al. Heteroresistance in Mycobacterium tuberculosis: from molecular mechanisms to advanced detection. 2026. [PMID 42558156](https://pubmed.ncbi.nlm.nih.gov/42558156/)*

### HIV and mutations with a high fitness cost

Mutations in *rpoB* do not all cost the bacterium the same. S450L barely affects growth and so dominates among strains that spread. Many others slow growth. A 2026 systematic review of 21 studies asked whether these less fit mutations persist more easily in patients with weakened immunity ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)).

| Study | With HIV | Without HIV | Comment |
| --- | --- | --- | --- |
| 312 genomes from 9 countries | 72.3% carried a low-fitness *rpoB* mutation | 51.4% | Adjusted odds ratio 4.58 (95% CI 1.69 to 12.44) |
| Ethiopia | 80.0% | 14.3% | p = 0.041; small sample |
| Uganda | | | No statistically significant difference |

The result suggests that when immunity is weak there is less pressure removing unfit strains. The evidence is thin and inconsistent, so it is not yet a rule.

**What it means for testing.** Some of these are borderline mutations that raise the rifampicin MIC only slightly. L430P, for example, was found in 13.9% of rifampicin-monoresistant isolates but 1.1% of multidrug-resistant ones. Of 10 L430P isolates tested, 7 read as susceptible at 0.5 µg/ml. A "susceptible" phenotypic result therefore does not rule out a mutation that matters. Nor are these mutations dead ends: in Bangladesh, 35.6% of isolates with borderline mutations were in transmission clusters, against 34.5% of those with common mutations.

## See it in practice

- **Monotherapy is not only one drug in a prescription.** Functional monotherapy happens when a regimen contains only one drug the strain is still susceptible to, or when only one drug reaches the lesion.
- **A single colony is not the patient.** For resistance questions, test a sweep or several colonies, or use a method that reads the population.
- **Mixed signals in sequencing.** Heteroresistance, where a mutation is present in a fraction of reads, is not noise. It is the population mid-competition.
- **Act on the result you have.** A phenotypic or genotypic result that says resistant is actionable; a result that says susceptible early in a failing course deserves a repeat.

## Take it away

- Resistant mutants pre-exist in large lesions; combination therapy exists to stop them being selected.
- Never add a single drug to a failing regimen.
- Within one patient, resistance to the same drug can arise in several competing clones before one prevails.
- Lineage 2 strains acquired resistance faster in one laboratory study, but others did not confirm a higher mutation rate.
- *rpoB* mutations with a high fitness cost may be more common in patients with HIV, but studies disagree.

## Check yourself

```reveal
[
 {"q": "Why does adding a single new drug to a failing four-drug regimen cause resistance to the new drug?", "a": "Because the population is already resistant to the other three. The new drug is therefore functional monotherapy, and the rare mutants resistant to it are selected."},
 {"q": "A sequencing report shows katG S315T in 23% of reads. What does this mean?", "a": "Heteroresistance: a resistant subpopulation is present but has not yet taken over. Treat as resistant, and expect it to rise if the drug pressure continues."},
 {"q": "Phenotypic testing reads rifampicin susceptible but sequencing finds rpoB L430P. Can the mutation be ignored?", "a": "No. L430P is a borderline mutation that raises the MIC only slightly. In one study 7 of 10 isolates with it read as susceptible at 0.5 µg/ml. Check it against the WHO mutation catalogue and seek expert advice before choosing the regimen."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Acquired resistance | The patient failed | Resistance selected during treatment from pre-existing or new mutants |
| Functional monotherapy | One drug given | Only one drug in the regimen is still active against this strain |
| Heteroresistance | A laboratory error | A mixture of resistant and susceptible bacilli in one patient |

## Further reading

- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Eldholm V et al. Evolution of extensively drug-resistant Mycobacterium tuberculosis from a susceptible ancestor in a single patient. *Genome Biol* 2014. [PMID 25418686](https://pubmed.ncbi.nlm.nih.gov/25418686/) · [DOI](https://doi.org/10.1186/s13059-014-0490-3)
- Ford CB et al. Mycobacterium tuberculosis mutation rate estimates from different lineages predict substantial differences in the emergence of drug-resistant tuberculosis. *Nat Genet* 2013. [PMID 23749189](https://pubmed.ncbi.nlm.nih.gov/23749189/) · [DOI](https://doi.org/10.1038/ng.2656)
- Werngren J, Hoffner SE. Drug-susceptible Mycobacterium tuberculosis Beijing genotype does not develop mutation-conferred resistance to rifampin at an elevated rate. *J Clin Microbiol* 2003. [PMID 12682139](https://pubmed.ncbi.nlm.nih.gov/12682139/) · [DOI](https://doi.org/10.1128/JCM.41.4.1520-1524.2003)
- Castro RAD et al. The Genetic Background Modulates the Evolution of Fluoroquinolone-Resistance in Mycobacterium tuberculosis. *Mol Biol Evol* 2020. [PMID 31532481](https://pubmed.ncbi.nlm.nih.gov/31532481/) · [DOI](https://doi.org/10.1093/molbev/msz214)
- Mukhtar M et al. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Zhang H et al. In Host Mutational Adaptation of Mycobacterium Tuberculosis Complex Strains During Tuberculosis Infection. *J Infect Dis* 2026. [PMID 42047497](https://pubmed.ncbi.nlm.nih.gov/42047497/) · [DOI](https://doi.org/10.1093/infdis/jiag209) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600426/)
- Liu S et al. Heteroresistance in Mycobacterium tuberculosis: from molecular mechanisms and advanced detection to clinical implications. *Front Cell Infect Microbiol* 2026. [PMID 42558156](https://pubmed.ncbi.nlm.nih.gov/42558156/) · [DOI](https://doi.org/10.3389/fcimb.2026.1894646) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13437350/)
