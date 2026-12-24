# How TB drugs work

> Each drug hits a different target in a different bacterial population; together they sterilise.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Learn
**Prerequisites:** 02-07
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Why does TB treatment need several drugs for months, when a urinary infection needs one drug for days? Why does rifampicin resistance change everything while ethambutol resistance changes little? The answers lie in drug targets and in the different bacterial populations inside a patient.

## The concept

| Drug | Target | Main action |
| --- | --- | --- |
| Isoniazid (H) | Mycolic acid synthesis (InhA), after activation by KatG | Rapid killing of actively dividing bacilli (early bactericidal) |
| Rifampicin (R) | RNA polymerase (RpoB) | Kills dividing and slowly metabolising bacilli; key sterilising drug |
| Pyrazinamide (Z) | Activated by PncA to pyrazinoic acid; acts best at acid pH | Sterilises bacilli in acidic, inflamed sites, mainly in the first 2 months |
| Ethambutol (E) | Arabinogalactan synthesis (EmbB) | Mainly protects companion drugs from resistance |
| Fluoroquinolones (Lfx, Mfx) | DNA gyrase (GyrA, GyrB) | Bactericidal; key in DR-TB |
| Bedaquiline (B) | ATP synthase (AtpE) | Bactericidal and sterilising; backbone of DR-TB regimens |
| Linezolid (L) | Ribosome (23S rRNA, RplC) | Protein synthesis inhibitor; strong but toxic |
| Pretomanid, delamanid | Nitroimidazoles, activated by Ddn | Cell-wall synthesis and respiratory poisoning |
| Clofazimine (C) | Not fully understood; redox cycling that generates reactive oxygen species, membrane | Slow-acting, sterilising; skin discolouration |

**Populations inside a patient:** rapidly dividing bacilli in cavity walls (killed fast by isoniazid), slowly dividing bacilli in acidic or caseous environments (rifampicin, pyrazinamide, bedaquiline), and near-dormant **persisters** that tolerate drugs without genetic resistance. The long continuation phase targets these survivors.

```media
{"items": [{"kind": "image", "src": "media/drug-gene-mechanism-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12449273/", "title": "From drug to resistance gene to mechanism", "note": "Read across each row. Most drugs lose effect because the target changes. Prodrugs such as isoniazid and pyrazinamide lose effect because the bacterium no longer activates them. The map is simplified; for example, it leaves out Rv0678 for bedaquiline.", "credit": "Roshdi Maleki M, Infect Drug Resist 2025;18:4901-4915, Figure 2. CC BY-NC 4.0.", "w": 753, "h": 570}]}
```

```match
{"prompt": "Match each drug to its target.", "pairs": [["Rifampicin", "RNA polymerase"], ["Isoniazid", "Mycolic acid synthesis (InhA)"], ["Bedaquiline", "ATP synthase"], ["Moxifloxacin", "DNA gyrase"], ["Linezolid", "Ribosome"]]}
```

### Five layers to ask about any drug

The table above answers only the first question: where the drug binds. A drug can bind its target perfectly in a test tube and still fail in a patient, because four further layers decide the result.

| Layer | Question | Example | Reading |
| --- | --- | --- | --- |
| Target and activation | Is the drug activated, and does it bind? | KatG activates isoniazid; pyrazinoic acid binds PanD | 05-02 to 05-07 |
| Concentration inside the bacterium | Is the drug pumped out or broken down? | The MmpS5-MmpL5 pump exports bedaquiline; CinA cleaves the isoniazid-NAD adduct ([Kreutzfeldt 2022](https://doi.org/10.1038/s41467-022-29832-1)) | 05-02, 05-06 |
| State of the bacterium | Is it dividing or metabolising slowly? | Bacilli in caseum tolerate many first- and second-line drugs ([Sarathy 2018](https://doi.org/10.1128/aac.02266-17)) | 02-08 |
| Concentration at the lesion | Does the drug reach where bacteria hide? | Rifampicin accumulates in caseum ([Prideaux 2015](https://doi.org/10.1038/nm.3937)); isoniazid penetrates lesions poorly ([Strydom 2019](https://doi.org/10.1371/journal.pmed.1002773)) | 03-03 |
| The patient | How do host genes and immunity change the effect? | NAT2 genotype strongly affects isoniazid exposure; pyrazinamide dampens inflammation ([Krug 2023](https://doi.org/10.1038/s41467-023-43937-1)) | 13-10, 10-10 |

Susceptibility testing measures only the first two layers. The other three help explain why a patient infected with a susceptible strain can take every dose and still relapse.

### Macrophages take part in how drugs work

Most tubercle bacilli live inside macrophages. The state of that cell shapes drug effect in two directions.

- **The cell helps the drug.** Isoniazid and pyrazinamide switch on autophagy in mouse macrophages infected with *M. tuberculosis*. This does not happen when the strain carries a *katG* mutation (isoniazid resistance) or a *pncA* mutation (pyrazinamide resistance). In fruit flies lacking the autophagy gene *atg7* and infected with *M. marinum*, the drugs no longer protected the animal ([Kim 2012](https://doi.org/10.1016/j.chom.2012.03.008)).
- **The cell blunts the drug.** Activated macrophages taken from mouse lung hold bacteria that are less susceptible to isoniazid and rifampicin than those in resting macrophages. Bacteria under immune stress slow down, and so tolerate drugs better ([Russell 2025](https://doi.org/10.1038/s41577-024-01124-3)).

The two findings do not contradict each other, because they measure different stages and different cell states. Both come from cells and animals, and are not a basis for changing a patient's treatment. Reading 03-02 covers macrophage types in more detail.

### A known target can still leave the mechanism disputed: the bedaquiline case

Bedaquiline binds the AtpE subunit of ATP synthase. Even so, when the drug is placed on living bacteria the oxygen consumption rate rises, the opposite of what an ATP synthase inhibitor should do. Two explanations circulated for years: either bedaquiline is also an uncoupler that dissipates the proton gradient across the membrane by itself, or mycobacteria lack the feedback that slows the electron transport chain when ATP synthase is blocked.

A study using remission spectroscopy to measure cytochromes directly inside respiring bacterial suspensions found no evidence of uncoupling, protonophoric or ionophoric ([Harrison et al 2025](https://doi.org/10.1038/s41467-025-65928-0)). The actual mechanism is different: bedaquiline inhibits ATP synthase, the proton-motive force rises, that force slows the main respiratory supercomplex, and within less than a second electron flux is redirected to the cytochrome bd oxidase. That enzyme consumes oxygen faster, so the measured oxygen consumption rate goes up. The same approach applied to human cells detected no inhibition of mitochondrial function, although such inhibition is seen in isolated systems.

The lesson for a reader is not specific to bedaquiline. One drug can give opposite results in isolated enzymes, inverted membrane vesicles and intact living cells, because the drug meets a different physiological context in each system.

## See it in practice

- **Prodrugs** (isoniazid, pyrazinamide, pretomanid, delamanid, ethionamide) need bacterial activation; mutations in the activating enzyme (katG, pncA, ddn, ethA) cause resistance.
- The **intensive phase** (first 2 months) uses more drugs to kill quickly and prevent resistance; the **continuation phase** sterilises.
- **Cytochrome bd oxidase** is already present in bacteria grown in plentiful oxygen, so the electron redirection route is available the moment ATP synthase is blocked ([Harrison et al 2025](https://doi.org/10.1038/s41467-025-65928-0)).
- Drug **tolerance** (persisters) is not resistance: those bacteria are killed by the same drug with time.

## Take it away

- Each drug has a specific target; prodrugs need bacterial activation.
- Rifampicin and bedaquiline are sterilising backbones; isoniazid kills fast early.
- Different bacterial populations explain multi-drug, multi-month treatment.
- Tolerance and resistance are different.
- Understanding a drug takes five layers: target, concentration inside the bacterium, bacterial state, concentration at the lesion, and the patient. Susceptibility testing measures only the first two.
- Macrophages can help drugs through autophagy and can also make bacteria drug-tolerant; the evidence so far comes from cells and animals.
- A confirmed target does not mean the mechanism is settled; isolated enzymes and living cells can give opposite results.

## Check yourself

```reveal
[
 {"q": "Why is ethambutol called a 'companion' drug?", "a": "Its main role in first-line treatment is to protect rifampicin and isoniazid from resistance, especially if isoniazid resistance is undetected."},
 {"q": "What is a prodrug, and why does it matter for resistance?", "a": "A drug activated by a bacterial enzyme. Loss-of-function mutations in that enzyme cause resistance, often anywhere in the gene (e.g. pncA)."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Sterilising activity | Killing bacteria fast | Killing the slow, persistent bacilli that cause relapse |
| Prodrug | A weaker drug | A drug that must be activated by a bacterial enzyme |
| Persister | A resistant mutant | A drug-tolerant, slow-growing bacterium without resistance mutations |

## Further reading

- Dartois VA, Rubin EJ. Anti-tuberculosis treatment strategies and drug development. *Nat Rev Microbiol* 2022. [PMID 35478222](https://pubmed.ncbi.nlm.nih.gov/35478222/) · [DOI](https://doi.org/10.1038/s41579-022-00731-y)
- Kreutzfeldt KM et al. CinA mediates multidrug tolerance in Mycobacterium tuberculosis. *Nat Commun* 2022. [PMID 35459278](https://pubmed.ncbi.nlm.nih.gov/35459278/) · [DOI](https://doi.org/10.1038/s41467-022-29832-1)
- Sarathy JP et al. Extreme Drug Tolerance of Mycobacterium tuberculosis in Caseum. *Antimicrob Agents Chemother* 2018. [PMID 29203492](https://pubmed.ncbi.nlm.nih.gov/29203492/) · [DOI](https://doi.org/10.1128/aac.02266-17)
- Prideaux B et al. The association between sterilizing activity and drug distribution into tuberculosis lesions. *Nat Med* 2015. [PMID 26343800](https://pubmed.ncbi.nlm.nih.gov/26343800/) · [DOI](https://doi.org/10.1038/nm.3937)
- Strydom N et al. Tuberculosis drugs' distribution and emergence of resistance in patient's lung lesions: A mechanistic model and tool for regimen and dose optimization. *PLoS Med* 2019. [PMID 30939136](https://pubmed.ncbi.nlm.nih.gov/30939136/) · [DOI](https://doi.org/10.1371/journal.pmed.1002773)
- Krug S et al. Inhibition of host PARP1 contributes to the anti-inflammatory and antitubercular activity of pyrazinamide. *Nat Commun* 2023. [PMID 38071218](https://pubmed.ncbi.nlm.nih.gov/38071218/) · [DOI](https://doi.org/10.1038/s41467-023-43937-1)
- Kim JJ et al. Host cell autophagy activated by antibiotics is required for their effective antimycobacterial drug action. *Cell Host Microbe* 2012. [PMID 22607799](https://pubmed.ncbi.nlm.nih.gov/22607799/) · [DOI](https://doi.org/10.1016/j.chom.2012.03.008)
- Russell DG et al. How macrophage heterogeneity affects tuberculosis disease and therapy. *Nat Rev Immunol* 2025. [PMID 39774813](https://pubmed.ncbi.nlm.nih.gov/39774813/) · [DOI](https://doi.org/10.1038/s41577-024-01124-3)
- Harrison SH et al. Remission spectroscopy resolves the mechanism of action of bedaquiline within living mycobacteria. *Nat Commun* 2025. [PMID 41290674](https://pubmed.ncbi.nlm.nih.gov/41290674/) · [DOI](https://doi.org/10.1038/s41467-025-65928-0) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12695928/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Zhang Y et al. Progress of anti-tuberculosis drug targets and novel therapeutic strategies. *Front Microbiol* 2025. [PMID 40980328](https://pubmed.ncbi.nlm.nih.gov/40980328/) · [DOI](https://doi.org/10.3389/fmicb.2025.1637254)
- Kufa M et al. Revolutionizing tuberculosis treatment: Breakthroughs, challenges, and hope on the horizon. *Acta Pharm Sin B* 2025. [PMID 40370552](https://pubmed.ncbi.nlm.nih.gov/40370552/) · [DOI](https://doi.org/10.1016/j.apsb.2025.01.023)
