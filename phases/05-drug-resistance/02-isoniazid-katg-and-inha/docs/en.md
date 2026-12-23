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

**Route 1, *katG* S315T.** A single substitution at codon 315 that cripples isoniazid activation while preserving most catalase activity. This is the commonest isoniazid-resistance mutation worldwide and typically gives **high-level resistance**. Because catalase is preserved, the strain pays little fitness cost, which is why S315T spreads.

**Route 2, the *inhA* promoter, usually C-15T.** This mutation lies in the promoter of *mabA-inhA* and raises InhA production. More target means the same amount of drug is diluted out. This usually gives **low-level isoniazid resistance** and, importantly, **cross-resistance to ethionamide and prothionamide**, which are activated by a different enzyme but hit the same target.

Mutations in the *katG* coding sequence outside codon 315, and mutations within *inhA* itself rather than its promoter, occur but are much less common ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

### Why the route changes what you do

- **S315T.** High-level resistance. Isoniazid at any dose is not expected to contribute. Ethionamide is unaffected.
- **inhA C-15T alone.** Low-level resistance. High-dose isoniazid may retain some activity, and this is the basis for its use in some regimens. Ethionamide and prothionamide should be considered compromised.
- **Both together.** Expect high-level resistance plus ethionamide cross-resistance.

This is the clearest example in TB of why a resistance report should name the mutation, not just the drug.

### What the gene does not tell you

About 10 to 15% of phenotypically isoniazid-resistant isolates carry neither *katG* nor *inhA* mutations. Efflux, other activation-pathway genes and uncharacterised mechanisms account for some of these. A genotypic report that says "no resistance mutation detected" for isoniazid is therefore weaker evidence of susceptibility than the same statement for rifampicin.

## See it in practice

A sequencing report shows *inhA* C-15T and no *katG* mutation, on an isolate that is rifampicin-susceptible.

Read it this way: isoniazid resistance is likely to be low level, so the isolate is isoniazid-resistant TB (Hr-TB), not multidrug-resistant. Ethionamide and prothionamide should be assumed compromised. The regimen follows national guidance for isoniazid-resistant TB, and the point to flag to the clinical team is the ethionamide cross-resistance, which the drug name alone would not have revealed.

## Take it away

- Isoniazid is a prodrug activated by KatG; the activated form inhibits InhA and blocks mycolic acid synthesis.
- *katG* S315T blocks activation, gives high-level resistance, and costs the strain little because catalase activity is preserved.
- *inhA* promoter C-15T raises target production, gives low-level resistance, and brings cross-resistance to ethionamide and prothionamide.
- A report naming only "isoniazid resistant" loses the information that changes the regimen.
- A negative isoniazid genotype is weaker reassurance than a negative rifampicin genotype, because 10 to 15% of resistance is not explained by the two known genes.

## Check yourself

```quiz
[
 {"q": "Why is isoniazid called a prodrug?", "options": ["It is given before other drugs", "It is inactive until KatG activates it inside the bacterium", "It is a precursor of rifampicin", "It only works in children"], "answer": 1, "explain": "The activated drug forms an adduct with NAD that inhibits InhA and blocks mycolic acid synthesis."},
 {"q": "An isolate carries inhA C-15T only. Which drug should also be assumed compromised?", "options": ["Rifampicin", "Ethionamide", "Bedaquiline", "Amikacin"], "answer": 1, "explain": "Ethionamide and prothionamide act on InhA, the same target, so raising InhA production compromises them too."},
 {"q": "Why does katG S315T spread so successfully?", "options": ["It makes the bacterium grow faster", "It blocks drug activation while preserving catalase activity, so the fitness cost is small", "It is transmitted on a plasmid", "It only occurs in lineage 2"], "answer": 1, "explain": "Losing KatG entirely would leave the bacterium defenceless against the oxidative burst; S315T avoids that trade-off."},
 {"q": "A genotypic report finds no isoniazid resistance mutation. How should this be read?", "options": ["Isoniazid susceptibility is certain", "Reassuring but weaker than the same result for rifampicin, since 10 to 15% of resistance is unexplained by katG and inhA", "The test failed", "The isolate must be retested by sequencing"], "answer": 1, "explain": "Efflux and uncharacterised mechanisms account for part of the gap, so a negative isoniazid genotype carries less weight."}
]
```

## Key terms

```flashcards
[
 {"front": "Prodrug", "back": "A compound that is inactive as given and must be chemically altered inside the target cell before it works. Isoniazid, pyrazinamide, ethionamide and pretomanid are all prodrugs."},
 {"front": "KatG", "back": "Mycobacterial catalase-peroxidase. Its peroxidase activity activates isoniazid; its catalase activity protects against the oxidative burst of phagocytes."},
 {"front": "katG S315T", "back": "The commonest isoniazid-resistance mutation. Blocks drug activation while keeping catalase activity, so resistance is high level and the fitness cost is small."},
 {"front": "inhA C-15T", "back": "A promoter mutation that raises InhA production. Low-level isoniazid resistance with cross-resistance to ethionamide and prothionamide."},
 {"front": "Hr-TB", "back": "Isoniazid-resistant, rifampicin-susceptible tuberculosis. A distinct category with its own recommended regimen."}
]
```

## Further reading

- Liu A. Catalase-peroxidase (KatG): a potential frontier in tuberculosis drug development. *Crit Rev Biochem Mol Biol* 2024. [PMID 40013498](https://pubmed.ncbi.nlm.nih.gov/40013498/) · [DOI](https://doi.org/10.1080/10409238.2025.2470630)
- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
