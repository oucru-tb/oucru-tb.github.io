# Bedaquiline and Rv0678

> A gene that predicts badly, for the drug a regimen can least afford to lose.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Bedaquiline is in every regimen for multidrug-resistant TB and is the backbone of the six-month all-oral regimens. Resistance to it is rising. And unlike rifampicin, sequencing cannot reliably tell you whether a strain is resistant.

This lesson is about a gene that predicts poorly, and what to do when the test you have is not good enough.

## The concept

### How bedaquiline works and how resistance arises

Bedaquiline inhibits the **c subunit of mycobacterial ATP synthase**, encoded by ***atpE***, and the cell cannot make ATP. Resistance follows two very different routes:

| Route | Gene | Mechanism | Frequency |
| --- | --- | --- | --- |
| Target | *atpE* | the drug no longer binds | rare in clinical isolates |
| Efflux regulation | ***Rv0678*** (also called *mmpR5*) | loss of a repressor, so the MmpS5-MmpL5 efflux pump is overexpressed and the drug is pumped out | the great majority |

*pepQ* mutations contribute a smaller share. A systematic review of 40 studies and 25,234 samples from patients with multidrug- and extensively drug-resistant TB found the resistance-associated mutations were, in order, in **Rv0678, atpE and pepQ** ([Sakhi 2026](https://doi.org/10.1186/s12879-026-13171-3)).

Because Rv0678 is a repressor, resistance arises from **loss of function**, exactly as for *pncA*: frameshifts, insertions, deletions and stop codons anywhere in the gene all work. That is why no short probe set can cover it.

### Clofazimine cross-resistance

The MmpS5-MmpL5 pump also exports **clofazimine**. An Rv0678 loss-of-function mutation therefore compromises both drugs at once ([Islam 2023](https://doi.org/10.3389/fmed.2023.1304857)). This is one of the most consequential cross-resistances in current regimens, because clofazimine is a common companion drug in longer regimens for multidrug-resistant TB.

### Why sequencing is not enough here

A systematic review and individual-isolate meta-analysis assembled 18 studies and 975 isolates that carried at least one candidate mutation in *mmpR5* (Rv0678), *atpE*, *atpB* or *pepQ*; 201 of them, 20.6%, were phenotypically resistant ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)). The results are sobering:

- **84 of 285 phenotypically resistant isolates, 29.5%, carried no candidate gene mutation at all.** Almost a third of resistance is invisible to these genes.
- Treating **any mutation** as resistance gave **sensitivity 69%** and **positive predictive value 14%**. Most mutations found are not associated with resistance.
- **13 mutations, all in mmpR5, had a significant association** with a resistant minimum inhibitory concentration.
- Gradient-boosted machine classifiers reached a c statistic of only **0.73 (95% CI 0.70 to 0.76)**.
- Structurally, frameshifts clustered in the α1 helix DNA-binding domain, and substitutions in the α2 and α3 hinge region and the α4 helix-binding domain.

The authors' conclusion states the practical position plainly: sequencing candidate genes is insufficiently sensitive to diagnose clinical bedaquiline resistance, but where specific mutations are identified, some should be assumed to indicate resistance, and genomic tools are most likely to be effective combined with rapid phenotypic diagnostics ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)). The study was limited by selective sampling and by considering single loci as causative.

### Resistance is not evenly distributed

The global review found marked regional variation: highest in the Eastern Mediterranean region and lowest in the Western Pacific, and across continents highest in Africa and lowest in the Americas ([Sakhi 2026](https://doi.org/10.1186/s12879-026-13171-3)). Reported rates were higher in Iran, Moldova and Armenia and lower in Italy and the Philippines among the countries analysed, though sample sizes varied widely between them.

## See it in practice

A patient on a bedaquiline-containing regimen is not converting. Sequencing finds an Rv0678 frameshift.

What to conclude: a frameshift in a repressor is a loss-of-function change, and frameshifts in this gene cluster in the DNA-binding domain, so this is among the mutations to act on. Assume clofazimine is compromised too. Request phenotypic testing with minimum inhibitory concentrations, because the genotype alone is not sufficient evidence, and this is exactly the combination the evidence supports.

The mirror case: a patient failing a bedaquiline regimen with **no** mutation in any candidate gene. Nearly a third of resistant isolates look like this. A clean sequencing result does not rule out resistance, and phenotypic testing is still needed.

## Take it away

- Bedaquiline inhibits ATP synthase; most clinical resistance comes not from the target gene *atpE* but from loss of the Rv0678 repressor, which switches on an efflux pump.
- The same pump exports clofazimine, so Rv0678 mutations compromise both drugs.
- Sequencing has about 69% sensitivity and 14% positive predictive value when any mutation is treated as resistance, and 29.5% of resistant isolates carry no candidate mutation.
- Thirteen specific mmpR5 mutations are significantly associated with resistance; these are the ones to act on.
- Genotype and phenotype must be combined for bedaquiline. A clean genotype is not reassurance.

## Check yourself

```quiz
[
 {"q": "Where does most clinical bedaquiline resistance arise?", "options": ["In atpE, the target gene", "In Rv0678, a repressor whose loss switches on an efflux pump", "In rpoB", "In pncA"], "answer": 1, "explain": "Target-gene mutations in atpE are rare in clinical isolates; efflux regulation dominates."},
 {"q": "Which other drug does an Rv0678 mutation compromise?", "options": ["Linezolid", "Clofazimine", "Levofloxacin", "Pyrazinamide"], "answer": 1, "explain": "The MmpS5-MmpL5 pump exports both bedaquiline and clofazimine."},
 {"q": "A patient fails a bedaquiline regimen and sequencing finds no candidate gene mutation. What does this mean?", "options": ["Bedaquiline resistance is excluded", "Resistance is still possible: 29.5% of phenotypically resistant isolates carry no candidate mutation", "The sequencing failed", "The patient is not adherent"], "answer": 1, "explain": "This is why phenotypic testing remains necessary for bedaquiline in a way it does not for rifampicin."},
 {"q": "Treating any candidate mutation as resistance gives a positive predictive value of about 14%. What follows?", "options": ["Sequencing should not be done", "Most mutations found are not associated with resistance, so the specific mutation must be checked against the catalogue", "The assay is faulty", "All mutations should trigger a regimen change"], "answer": 1, "explain": "Thirteen specific mmpR5 mutations were significantly associated with resistance. The rest were not."}
]
```

## Key terms

```flashcards
[
 {"front": "atpE", "back": "The gene encoding the c subunit of ATP synthase, bedaquiline's target. Mutations here cause resistance but are rare in clinical isolates."},
 {"front": "Rv0678 (mmpR5)", "back": "A transcriptional repressor of the MmpS5-MmpL5 efflux pump. Loss of function switches the pump on and is the commonest route to bedaquiline resistance."},
 {"front": "MmpS5-MmpL5", "back": "An efflux pump that exports both bedaquiline and clofazimine, which is why Rv0678 mutations compromise the two drugs together."},
 {"front": "Positive predictive value", "back": "The proportion of positive test results that are true. For any-mutation bedaquiline genotyping it is about 14%, so most mutations found do not mean resistance."},
 {"front": "Candidate gene", "back": "A gene known to be associated with resistance and therefore sequenced. For bedaquiline these are mmpR5, atpE, atpB and pepQ, and together they miss nearly a third of resistance."}
]
```

## Further reading

- Sakhi H et al. Global mapping of bedaquiline-resistant Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 42104268](https://pubmed.ncbi.nlm.nih.gov/42104268/) · [DOI](https://doi.org/10.1186/s12879-026-13171-3)
- Nimmo C et al. Opportunities and limitations of genomics for diagnosing bedaquiline-resistant tuberculosis: a systematic review and individual isolate meta-analysis. *Lancet Microbe* 2024. [PMID 38215766](https://pubmed.ncbi.nlm.nih.gov/38215766/) · [DOI](https://doi.org/10.1016/S2666-5247(23)00317-8)
- Islam MM et al. Molecular mechanisms of resistance and treatment efficacy of clofazimine and bedaquiline against Mycobacterium tuberculosis. *Front Med (Lausanne)* 2023. [PMID 38274444](https://pubmed.ncbi.nlm.nih.gov/38274444/) · [DOI](https://doi.org/10.3389/fmed.2023.1304857)
