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

```media
{"items": [{"kind": "image", "src": "media/rv0678-variant-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11072239/", "title": "Substitutions linked to bedaquiline resistance on the protein MmpR5, encoded by Rv0678", "note": "The purple positions are spread over many parts of the protein, mostly in the DNA-binding domain. There is no single hot spot as in rpoB, so a rapid test built on a few mutations is hard to make.", "credit": "Nimmo C et al., Lancet Microbe 2024;5:e164-e172, Figure 3. CC BY 4.0.", "w": 1400, "h": 704}]}
```

### Resistance is not evenly distributed

The global review found marked regional variation: highest in the Eastern Mediterranean region and lowest in the Western Pacific, and across continents highest in Africa and lowest in the Americas ([Sakhi 2026](https://doi.org/10.1186/s12879-026-13171-3)). Reported rates were higher in Iran, Moldova and Armenia and lower in Italy and the Philippines among the countries analysed, though sample sizes varied widely between them.

### How the drug binds ATP synthase

Structures of *M. smegmatis* ATP synthase show bedaquiline held tightly in pockets at the **interface between subunits a and c**, causing large changes in the enzyme's shape ([Guo 2021](https://doi.org/10.1038/s41586-020-3004-3)). This fits the finding that target-level resistance concentrates in *atpE*, which encodes subunit c.

### Bacteria respond by rerouting respiration

Bedaquiline does not kill at once. When ATP synthase is blocked, the bacterium increases respiration and switches between its two terminal oxidases to hold its ATP level. That flexibility creates an opening for combinations: as the electron transport chain runs harder, clofazimine generates more reactive oxygen species and kills faster, both in the test tube and in macrophages ([Lamprecht 2016](https://doi.org/10.1038/ncomms12393)).

After exposure to bedaquiline, bacteria also stimulate ATP synthesis and activate the transcription factors Rv0324 and Rv0880, which contribute to tolerance ([Goossens 2020](https://doi.org/10.1128/cmr.00141-20)).

```media
{"items": [{"kind": "image", "src": "media/electron-transport-drug-targets.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12069392/", "title": "The electron transport chain of M. tuberculosis and where drugs act", "note": "The two terminal enzymes are cytochrome bcc/aa₃ and cytochrome bd; the bacterium shifts between these branches when bedaquiline blocks ATP synthase on the right. Clofazimine acts at the start of the chain, at NDH-2.", "credit": "Kufa M et al., Acta Pharm Sin B 2025;15:1311-1332, Figure 10. CC BY 4.0.", "w": 790, "h": 399}]}
```

### Inside the MmpS5-MmpL5 pump

The pump is built from **three MmpL5 molecules** in a ring, interleaved with MmpS5, and has a stalk about 130 Å long reaching outside the membrane ([Xiong 2025](https://doi.org/10.1038/s41467-025-60365-5)). Its native job is to export siderophores, the molecules that capture iron. Knowing the structure opens a route to pump inhibitors.

### When one mutation cancels another

Loss of Rv0678 causes resistance only if the pump still works. If the strain has also lost *mmpL5* or *mmpS5* function, an Rv0678 mutation may **no longer matter**, and the strain may even be more susceptible than usual. An analysis of more than 31,000 genomes raised this possibility, although minimum inhibitory concentrations were not measured in the double mutants ([Vargas 2021](https://doi.org/10.1128/aac.01164-21)).

This matters for Vietnam. In that dataset just over half of the lineage 1.1.1.1 isolates carried a mutation that disables *mmpL5* ([Vargas 2021](https://doi.org/10.1128/aac.01164-21)), and a Vietnamese study identified lineage 1.1.1.1 as endemic to Vietnam ([Nguyen 2025](https://doi.org/10.1111/tmi.14104)). When reading an Rv0678 mutation, check *mmpL5* and *mmpS5* as well.

### Bedaquiline resistance is often a modest shift

In South Africa the median minimum inhibitory concentration was 0.25 mg/L in isolates with a disrupted MmpR5 protein, against 0.06 mg/L in wild type, and the two distributions overlapped. A truncated protein or an interrupted promoter was found in 21 of 32 bedaquiline-resistant isolates (66%). Compared with their closest relative on the tree, truncated isolates had a 4.2-fold higher minimum inhibitory concentration (median) ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)). The authors recommend reporting the minimum inhibitory concentration rather than only "susceptible" or "resistant".

The full text of this study adds four points that help when reading a report ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)):

- **A truncated protein does not always mean a "resistant" result.** Of 77 truncated isolates with a measurement, 51 (66%) were classed as resistant at the 0.25 mg/L cut-off and 26 (34%) as susceptible. Many sit right at the cut-off, so a two-way result wavers.
- **Some mutations are IS6110 insertions.** Among 505 isolates, this element interrupted the gene in 12 and the promoter in 4. A pipeline that looks only for single-nucleotide changes will miss them.
- **Resistance arose many times independently.** There were 31 different mutations, and 53 of 64 mutated isolates (83%) acquired theirs independently. The study saw no resistant strain spreading widely in South Africa in 2019 to 2020.
- **Losing the pump makes bacteria more susceptible.** Four isolates with truncated MmpL5 had a median minimum inhibitory concentration of only 0.008 mg/L. This fits the section "When one mutation cancels another" above, but rests on four isolates, and none had both genes broken.

### What bedaquiline resistance means for the patient

A retrospective South African study compared 82 patients with bedaquiline-resistant TB with matched controls whose strains were bedaquiline-susceptible (cited in [Abadie 2026](https://doi.org/10.1097/COH.0000000000001003)):

- Median time to sustained sputum culture conversion was **175 days**, against **32 days** in controls.
- At 18 months only 52% of patients with bedaquiline resistance were alive and free of TB.
- 78% had taken bedaquiline before, so the others may have been infected with a resistant strain from the start.
- Continued bedaquiline use went with lower mortality (adjusted hazard ratio 0.74; 95% CI 0.62 to 0.88). This is observational, so it does not prove the drug still works and is **not a treatment recommendation**.

Newer drugs of the same class (TBAJ-587, TBAJ-876) are in trials. Their ability to restore efficacy once bacteria are bedaquiline-resistant has not been shown ([Marais 2026](https://doi.org/10.1016/j.lanmic.2026.101442)).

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
- Read an Rv0678 mutation together with *mmpL5* and *mmpS5*: when the pump is already broken, the mutation may not cause resistance.
- A third of isolates with truncated MmpR5 were still classed as susceptible at 0.25 mg/L, because the minimum inhibitory concentration sits near the cut-off.
- A pipeline must also look for IS6110 insertions in Rv0678.

## Check yourself

```quiz
[
 {"q": "Where does most clinical bedaquiline resistance arise?", "options": ["In atpE, the gene that encodes the drug target", "In Rv0678, the repressor of an efflux pump", "In rpoB, the gene that encodes RNA polymerase", "In pncA, the gene for a drug-activating enzyme"], "answer": 1, "explain": "Target-gene mutations in atpE are rare in clinical isolates; efflux regulation dominates."},
 {"q": "Which other drug does an Rv0678 mutation compromise?", "options": ["Linezolid", "Clofazimine", "Levofloxacin", "Pyrazinamide"], "answer": 1, "explain": "The MmpS5-MmpL5 pump exports both bedaquiline and clofazimine."},
 {"q": "A patient fails a bedaquiline regimen and sequencing finds no candidate gene mutation. What does this mean?", "options": ["Bedaquiline resistance is excluded, so the regimen can stay", "It may still be resistant; many such isolates carry no known mutation", "The sequencing failed, because resistant isolates always show one", "The patient is not taking the drugs, so no more tests are needed"], "answer": 1, "explain": "This is why phenotypic testing remains necessary for bedaquiline in a way it does not for rifampicin. This was 29.5% of phenotypically resistant isolates."},
 {"q": "Treating any candidate mutation as resistance gives a positive predictive value of about 14%. What follows?", "options": ["Sequencing should be abandoned, as results are always wrong", "Each specific mutation must be checked in the catalogue", "Every mutation should be regarded as an assay error", "The regimen should change as soon as any mutation is seen"], "answer": 1, "explain": "Thirteen specific mmpR5 mutations were significantly associated with resistance. The rest were not. Most of the mutations found are not associated with resistance."}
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
- Guo H et al. Structure of mycobacterial ATP synthase bound to the tuberculosis drug bedaquiline. *Nature* 2021. [PMID 33299175](https://pubmed.ncbi.nlm.nih.gov/33299175/) · [DOI](https://doi.org/10.1038/s41586-020-3004-3) (abstract only read so far)
- Lamprecht DA et al. Turning the respiratory flexibility of Mycobacterium tuberculosis against itself. *Nat Commun* 2016. [PMID 27506290](https://pubmed.ncbi.nlm.nih.gov/27506290/) · [DOI](https://doi.org/10.1038/ncomms12393)
- Goossens SN et al. Mechanisms of Drug-Induced Tolerance in Mycobacterium tuberculosis. *Clin Microbiol Rev* 2020. [PMID 33055230](https://pubmed.ncbi.nlm.nih.gov/33055230/) · [DOI](https://doi.org/10.1128/cmr.00141-20)
- Xiong Z et al. Structure and assembly of the MmpL5/MmpS5 efflux transporter from Mycobacterium tuberculosis. *Nat Commun* 2025. [PMID 40442140](https://pubmed.ncbi.nlm.nih.gov/40442140/) · [DOI](https://doi.org/10.1038/s41467-025-60365-5)
- Vargas R et al. Role of Epistasis in Amikacin, Kanamycin, Bedaquiline, and Clofazimine Resistance in Mycobacterium tuberculosis Complex. *Antimicrob Agents Chemother* 2021. [PMID 34460306](https://pubmed.ncbi.nlm.nih.gov/34460306/) · [DOI](https://doi.org/10.1128/aac.01164-21)
- Nguyen QH et al. Multi-drug resistance and compensatory mutations in Mycobacterium tuberculosis in Vietnam. *Trop Med Int Health* 2025. [PMID 40078052](https://pubmed.ncbi.nlm.nih.gov/40078052/) · [DOI](https://doi.org/10.1111/tmi.14104)
- Roberts LW et al. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3)
- Abadie M, Kay A. HIV-associated drug-resistant TB: expanded treatment options and emerging threats. *Curr Opin HIV AIDS* 2026. [PMID 41461035](https://pubmed.ncbi.nlm.nih.gov/41461035/) · [DOI](https://doi.org/10.1097/COH.0000000000001003)
- Marais BJ et al. Advances in tuberculosis treatment: novel regimens, new drug pipelines, host-directed therapies, and updated management guidelines. *Lancet Microbe* 2026. [PMID 42526491](https://pubmed.ncbi.nlm.nih.gov/42526491/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101442)
