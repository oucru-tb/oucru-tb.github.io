# Isoniazid, katG and inhA

> One drug, two routes to resistance, and only one of them touches ethionamide.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A report says the isolate carries *katG* S315T. The patient is on a standard regimen. Does isoniazid still do anything, and does it matter which mutation it is?

Isoniazid is the only first-line drug whose resistance has two genetically distinct routes with different clinical consequences. Reading the gene name is not enough; the position matters.

## The concept

### Isoniazid is a prodrug, and KatG is what switches it on

Isoniazid enters the cell as an inactive compound. The mycobacterial enzyme **catalase-peroxidase, encoded by *katG***, activates it. The activated drug forms an adduct with NAD, and that adduct inhibits **InhA**, the enoyl-ACP reductase of the fatty acid synthase II pathway. Without InhA the bacterium cannot make mycolic acids, and the cell envelope fails.

So the pathway has three parts, and resistance can arise at two of them:

| Step | Gene | What a mutation does |
| --- | --- | --- |
| Activation | *katG* | The drug is never switched on |
| Target | *inhA* and its promoter | The target is overproduced or binds the adduct less well |

KatG is bifunctional. Its **peroxidase** activity activates isoniazid; its **catalase** activity protects the bacterium from the hydrogen peroxide released by phagocytes. The enzyme carries an unusual protein-derived cofactor, methionine-tyrosine-tryptophan (MYW), whose hydroperoxylated form shifts the balance between the two activities: the modified form suppresses catalase activity and enhances peroxidase activity, and the modification is reversible at body temperature or in micromolar hydrogen peroxide ([Liu 2024](https://doi.org/10.1080/10409238.2025.2470630)). This is why a strain cannot simply discard KatG: losing it costs the bacterium its defence against oxidative stress.

### The two routes, and why the distinction is clinical

**Route 1, *katG* S315T.** A single substitution at codon 315 that cripples isoniazid activation while preserving most catalase activity. This is the commonest isoniazid-resistance mutation worldwide and typically gives **high-level resistance**. Because catalase is preserved, the strain is thought to pay little fitness cost, the usual explanation for why S315T spreads. New data that question this are discussed below.

**Route 2, the *inhA* promoter, usually C-15T.** This mutation lies in the promoter of *mabA-inhA* and raises InhA production. More target means the same amount of drug is diluted out. This usually gives **low-level isoniazid resistance** and, importantly, **cross-resistance to ethionamide and prothionamide**, which are activated by a different enzyme but hit the same target.

Mutations in the *katG* coding sequence outside codon 315, and mutations within *inhA* itself rather than its promoter, occur but are much less common ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

```media
{"items": [{"kind": "image", "src": "media/inha-promoter-versus-gene.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9887390/", "title": "Where inhA mutations sit: the promoter (yellow) and the coding region (blue)", "note": "C(-15)T lies in the yellow part, ahead of the gene. It raises the amount of InhA and does not change the protein. Mutations in the blue part change the InhA protein itself.", "credit": "Rossini NO and Dias MVB, Genet Mol Biol 2023;46:e20220261, Figure 4. CC BY 4.0. Panel C only, cropped.", "w": 666, "h": 247}]}
```

### Why the route changes what you do

- **S315T.** High-level resistance. Isoniazid, even at high dose, is expected to contribute almost nothing. Ethionamide is unaffected.
- **inhA C-15T alone.** Low-level resistance. High-dose isoniazid may retain some activity, and this is the basis for its use in some regimens. Ethionamide and prothionamide should be considered compromised.
- **Both together.** Expect high-level resistance plus ethionamide cross-resistance.

This is the clearest example in TB of why a resistance report should name the mutation, not just the drug.

### What the gene does not tell you

About 10 to 15% of phenotypically isoniazid-resistant isolates carry neither *katG* nor *inhA* mutations. Efflux, other activation-pathway genes and uncharacterised mechanisms account for some of these. A genotypic report that says "no resistance mutation detected" for isoniazid is therefore weaker evidence of susceptibility than the same statement for rifampicin.

### Isoniazid kills fast, then stalls

When dividing cultures are exposed to isoniazid, 99% to 99.9% of cells die within 3 days. The survivors are slowly dividing or non-dividing cells with a distinctive stress-response signature, called **persisters** ([Vilchèze 2019](https://doi.org/10.1016/j.jmb.2019.02.016)). With continued culture, the population that regrows is made of resistant mutants. The killing curve therefore has three phases: a fast fall, a plateau, then a rise.

These are test-tube data. They fit isoniazid's role in patients: strong killing in the first days, limited contribution to sterilisation.

### The active form can itself be destroyed

Isoniazid works only while its adduct with NAD is intact. The bacterial protein **CinA** makes bacteria tolerant to isoniazid, ethionamide, delamanid and pretomanid, most likely by cleaving their adducts with NAD. When *cinA* was deleted, isoniazid killed faster in activated macrophages, in a caseum mimic and in chronic mouse infection ([Kreutzfeldt 2022](https://doi.org/10.1038/s41467-022-29832-1)). This mechanism leaves *katG* and *inhA* unchanged, so a genotypic report cannot show it.

### Is S315T really free for the bacterium?

The common view is that S315T preserves catalase activity and so costs almost nothing. A 2025 study reopens the question. In 145 genomes from Russian hospitals the authors inferred 11 independent appearances of S315T and **5 reversions** to the original form, an unusually high reversion rate. The mutant enzyme also had reduced catalase and peroxidase activity ([Bastolla 2025](https://doi.org/10.1093/gbe/evaf120)).

A reasonable reading today: S315T does carry a cost, far smaller than losing KatG altogether, and mutations in *sodA* or *ahpC* may offset it. The evidence comes from one small dataset and needs replication.

### Isoniazid resistance opens a weakness to bedaquiline

Loss of catalase activity lets reactive oxygen species build up and makes DNA more vulnerable. Across 12,289 clinical isolates from 23 countries, bedaquiline minimum inhibitory concentrations were **lower** in multidrug-resistant isolates than in the others ([Ofori-Anyinam 2024](https://doi.org/10.1038/s41467-024-53933-8)). Resistance to one drug that increases susceptibility to another is called **collateral sensitivity**. This is a population-level laboratory difference, not a basis for choosing drugs for an individual patient.

### High-dose isoniazid: evidence from trials in people

Two stages of the same phase 2 trial measured early bactericidal activity directly over 7 days:

| Mutation | Dose | Result |
| --- | --- | --- |
| *inhA* | 10 to 15 mg/kg | Bactericidal activity similar to the standard dose in drug-susceptible disease ([Wasserman 2020](https://doi.org/10.1164/rccm.202002-0264ed)) |
| *katG* | 15 and 20 mg/kg | Negligible activity, except in a few slow acetylators with the highest drug concentrations ([Gausi 2024](https://doi.org/10.1164/rccm.202311-2004oc)) |

Isoniazid was about 10-fold less potent against *katG*-mutated than *inhA*-mutated strains ([Gausi 2024](https://doi.org/10.1164/rccm.202311-2004oc)). The mutation therefore has to be known before high-dose isoniazid is considered.

### An *ahpC* mutation does not always mean resistance

Many molecular assays, including Xpert MTB/XDR, examine the region upstream of *ahpC* as an indirect marker of isoniazid resistance. Mutations there compensate for lost *katG* function; they do not cause resistance. The *ahpC* c-54t mutation in particular can occur in isolates that remain isoniazid-susceptible and gives **systematic false-resistant results** ([Szél 2025](https://doi.org/10.1128/aac.00265-25)). When a report shows only an *ahpC* mutation, look for an accompanying *katG* mutation or do phenotypic testing.

### The patient's NAT2 gene sets how much isoniazid is in the blood

The liver enzyme N-acetyltransferase 2 (NAT2) inactivates isoniazid. People with two decreased-function alleles clear the drug slowly; people with two fully functional alleles clear it fast. A 2026 review summarises the difference ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)):

| Measure | Fast acetylators | Slow acetylators |
| --- | --- | --- |
| Median half-life | about 1.2 hours | about 3.3 hours |
| 24-hour area under the curve, geometric mean | 19.5 µg·h/mL | 40.4 µg·h/mL |
| Main risk | too little drug | drug-induced liver injury |

- **Treatment failure.** In a meta-analysis of 13 trials, fast acetylators had 2.0 times the risk of microbiological failure (95% CI 1.5 to 2.7) and 2.0 times the risk of acquired resistance (95% CI 1.1 to 3.4). The association with relapse was weaker and unclear.
- **Liver injury.** The odds in slow acetylators were about 3 times higher (3.15; 95% CI 2.58 to 3.84).

A randomised trial in 172 Japanese patients adjusted the dose by genotype. Among slow acetylators, liver injury occurred in 0% with adjusted dosing and 77.8% with the standard dose. Among fast acetylators, early failure at week 8 was 15% against 39.5%. Only 16 slow acetylators took part, so the estimate is very imprecise ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)).

The two bodies that write pharmacogenetic guidance, CPIC and DPWG, do not yet give NAT2-based isoniazid doses for TB ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)). Dosing in Vietnam still follows national guidance. NAT2 genotype helps explain why two patients with the same strain and the same dose can have different results. Reading 13-10 covers measuring drug levels in blood.

## See it in practice

A sequencing report shows *inhA* C-15T and no *katG* mutation, on an isolate that is rifampicin-susceptible.

Read it this way: isoniazid resistance is likely to be low level, so the isolate is isoniazid-resistant TB (Hr-TB), not multidrug-resistant. Ethionamide and prothionamide should be assumed compromised. The regimen follows national guidance for isoniazid-resistant TB, and the point to flag to the clinical team is the ethionamide cross-resistance, which the drug name alone would not have revealed.

## Take it away

- Isoniazid is a prodrug activated by KatG; the activated form inhibits InhA and blocks mycolic acid synthesis.
- *katG* S315T blocks activation, gives high-level resistance, and costs the strain far less than losing KatG altogether.
- *inhA* promoter C-15T raises target production, gives low-level resistance, and brings cross-resistance to ethionamide and prothionamide.
- A report naming only "isoniazid resistant" loses the information that changes the regimen.
- A negative isoniazid genotype is weaker reassurance than a negative rifampicin genotype, because 10 to 15% of resistance is not explained by the two known genes.
- High-dose isoniazid is active in people against *inhA*-mutated strains but has negligible activity against *katG*-mutated strains.
- Bacteria can also tolerate isoniazid through CinA without carrying any resistance mutation.
- Fast acetylators (NAT2) have low isoniazid exposure and more failure; slow acetylators have more liver injury. Neither CPIC nor DPWG yet gives genotype-based doses for TB.

## Check yourself

```quiz
[
 {"q": "Why is isoniazid called a prodrug?", "options": ["It is given before the other drugs in the regimen", "It becomes active only after KatG has activated it", "It is a precursor used in making rifampicin", "It works only for prevention and not for treatment"], "answer": 1, "explain": "The activated drug forms an adduct with NAD that inhibits InhA and blocks mycolic acid synthesis."},
 {"q": "An isolate carries inhA C-15T only. Which drug should also be assumed compromised?", "options": ["Rifampicin", "Ethionamide", "Bedaquiline", "Amikacin"], "answer": 1, "explain": "Ethionamide and prothionamide act on InhA, the same target, so raising InhA production compromises them too."},
 {"q": "Why does katG S315T spread so successfully?", "options": ["The mutation makes the bacterium divide twice as fast", "It blocks drug activation but keeps catalase activity", "It passes from one bacterium to another on a plasmid", "It occurs only in lineage 2, the most transmissible one"], "answer": 1, "explain": "Losing KatG entirely would leave the bacterium defenceless against the oxidative burst; S315T avoids that trade-off. The fitness cost is therefore small."},
 {"q": "A genotypic report finds no isoniazid resistance mutation. How should this be read?", "options": ["Certainly susceptible, as all resistance mechanisms are known", "Reassuring, but weaker than the same result for rifampicin", "Of no value, because the genotypic test must have failed", "Probably resistant, so isoniazid should be dropped at once"], "answer": 1, "explain": "Efflux and uncharacterised mechanisms account for part of the gap, so a negative isoniazid genotype carries less weight. About 10 to 15% of isoniazid resistance is not explained by katG and inhA."}
]
```

## Key terms

```flashcards
[
 {"front": "Prodrug", "back": "A compound that is inactive as given and must be chemically altered inside the target cell before it works. Isoniazid, pyrazinamide, ethionamide and pretomanid are all prodrugs."},
 {"front": "KatG", "back": "Mycobacterial catalase-peroxidase. Its peroxidase activity activates isoniazid; its catalase activity protects against the oxidative burst of phagocytes."},
 {"front": "katG S315T", "back": "The commonest isoniazid-resistance mutation. Blocks drug activation while keeping catalase activity, so resistance is high level and the fitness cost is small."},
 {"front": "inhA C-15T", "back": "A promoter mutation that raises InhA production. Low-level isoniazid resistance with cross-resistance to ethionamide and prothionamide."},
 {"front": "Hr-TB", "back": "Isoniazid-resistant, rifampicin-susceptible tuberculosis. A distinct category with its own recommended regimen."},
 {"front": "Collateral sensitivity", "back": "Resistance to one drug that increases susceptibility to another. Example: loss of catalase activity and bedaquiline."}
]
```

## Further reading

- Liu A. Catalase-peroxidase (KatG): a potential frontier in tuberculosis drug development. *Crit Rev Biochem Mol Biol* 2024. [PMID 40013498](https://pubmed.ncbi.nlm.nih.gov/40013498/) · [DOI](https://doi.org/10.1080/10409238.2025.2470630)
- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Vilchèze C, Jacobs WR. The Isoniazid Paradigm of Killing, Resistance, and Persistence in Mycobacterium tuberculosis. *J Mol Biol* 2019. [PMID 30797860](https://pubmed.ncbi.nlm.nih.gov/30797860/) · [DOI](https://doi.org/10.1016/j.jmb.2019.02.016)
- Kreutzfeldt KM et al. CinA mediates multidrug tolerance in Mycobacterium tuberculosis. *Nat Commun* 2022. [PMID 35459278](https://pubmed.ncbi.nlm.nih.gov/35459278/) · [DOI](https://doi.org/10.1038/s41467-022-29832-1)
- Bastolla U et al. Fitness Effect of the Isoniazid Resistance Mutation S315T of the Catalase-Peroxidase Enzyme KatG of Mycobacterium tuberculosis. *Genome Biol Evol* 2025. [PMID 40580943](https://pubmed.ncbi.nlm.nih.gov/40580943/) · [DOI](https://doi.org/10.1093/gbe/evaf120)
- Ofori-Anyinam B et al. Catalase activity deficiency sensitizes multidrug-resistant Mycobacterium tuberculosis to the ATP synthase inhibitor bedaquiline. *Nat Commun* 2024. [PMID 39537610](https://pubmed.ncbi.nlm.nih.gov/39537610/) · [DOI](https://doi.org/10.1038/s41467-024-53933-8)
- Wasserman S, Furin J. Clarity with INHindsight: High-Dose Isoniazid for Drug-Resistant Tuberculosis with *inhA* Mutations. *Am J Respir Crit Care Med* 2020. [PMID 32078783](https://pubmed.ncbi.nlm.nih.gov/32078783/) · [DOI](https://doi.org/10.1164/rccm.202002-0264ed)
- Gausi K et al. High-Dose Isoniazid Lacks EARLY Bactericidal Activity against Isoniazid-resistant Tuberculosis Mediated by katG Mutations: A Randomized Phase II Clinical Trial. *Am J Respir Crit Care Med* 2024. [PMID 38564365](https://pubmed.ncbi.nlm.nih.gov/38564365/) · [DOI](https://doi.org/10.1164/rccm.202311-2004oc)
- Szél V et al. The *ahpC* c-54t compensatory mutation is not always a valid surrogate for isoniazid resistance in *Mycobacterium tuberculosis*. *Antimicrob Agents Chemother* 2025. [PMID 40261011](https://pubmed.ncbi.nlm.nih.gov/40261011/) · [DOI](https://doi.org/10.1128/aac.00265-25)
- Miyahara R et al. Implementation pathway of NAT2 genotype-guided isoniazid dosing in tuberculosis. *Br J Clin Pharmacol* 2026. [PMID 43069663](https://pubmed.ncbi.nlm.nih.gov/43069663/) · [DOI](https://doi.org/10.1002/bcp.70931)
