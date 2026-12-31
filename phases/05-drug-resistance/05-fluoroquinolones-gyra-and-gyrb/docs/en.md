# Fluoroquinolones, gyrA and gyrB

> The drug that matters most in a resistant regimen, and the one most easily lost to a hidden subpopulation.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Levofloxacin and moxifloxacin are group A drugs: without one of them, a regimen for multidrug-resistant TB loses much of its strength. Fluoroquinolone resistance is therefore the single genotype result that most often changes a regimen, and it is also the one where a small resistant subpopulation can hide behind a susceptible result.

## The concept

### What fluoroquinolones do

Fluoroquinolones target the bacterial **type II topoisomerases**. They do not simply block the enzyme: they **stabilise the DNA strand breaks the enzyme generates**, converting a normal catalytic intermediate into a permanent lesion, and at the same time deprive the cell of the enzyme's activity ([Collins 2024](https://doi.org/10.1021/acsinfecdis.4c00128)). The bacterium is killed by its own topoisomerase.

Most bacteria have two type II topoisomerases, gyrase and topoisomerase IV. ***M. tuberculosis* has only gyrase**, encoded by *gyrA* and *gyrB*. That is why there is a single target, and why resistance in TB is concentrated in so few codons.

```media
{"items": [{"kind": "image", "src": "media/gyrase-cleavage-balance.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11019561/", "title": "Two ways to upset the balance of DNA cutting and joining by gyrase", "note": "Fluoroquinolones belong to the right branch, the poisons: they hold the enzyme after it has cut DNA, so breaks build up and the cell dies. The left branch is drugs that only stop the enzyme. The figure covers bacteria in general; M. tuberculosis has no topoisomerase IV.", "credit": "Collins JA and Osheroff N, ACS Infect Dis 2024;10:1097-1115, Figure 4. CC BY 4.0.", "w": 1400, "h": 565}]}
```

### Where the mutations are

Resistance substitutions cluster in the **quinolone resistance determining region** of *gyrA*, chiefly at **codons 90, 91 and 94**:

| Substitution | Typical level |
| --- | --- |
| **D94G** | high; the commonest and the one with most cross-resistance |
| D94N, D94Y, D94H, D94A | moderate to high |
| A90V | low to moderate |
| S91P | low to moderate |

*gyrB* mutations occur (N538D, E540V among others) but are much less common.

**Cross-resistance is the rule, not the exception.** A *gyrA* mutation affects levofloxacin and moxifloxacin together. The level differs: some low-level substitutions leave moxifloxacin with activity at a higher dose while levofloxacin is lost. This is the main reason that a report should name the substitution.

### Heteroresistance: the subpopulation problem

**Heteroresistance** means resistant and susceptible bacteria coexist in the same patient. Fluoroquinolone resistance is the setting where this matters most, because a small resistant subpopulation can expand under treatment and turn a multidrug-resistant infection into an extensively drug-resistant one ([Singh 2022](https://doi.org/10.3389/fcimb.2022.938032)).

Detection depends on the method:

- **Phenotypic testing** reports the dominant population; a 5% resistant minority is invisible.
- **Line probe assays** can show both a wild-type and a mutant band, which is a visible signal of heteroresistance.
- **Sequencing** reports the fraction of reads carrying the mutation, so a 15% allele fraction is a number you can act on. This is why the allele fraction belongs in the report.

Fluoroquinolone-resistant substitutions occur in a few codons of gyrase, which is what makes rapid DNA-based detection of these minority populations feasible ([Singh 2022](https://doi.org/10.3389/fcimb.2022.938032)).

### Tolerance is not resistance

The same review draws a distinction worth keeping. **Tolerance** is a state in which bacteria are not killed even though their growth is blocked. Fluoroquinolone killing, as opposed to growth inhibition, involves accumulation of reactive oxygen species. In *M. tuberculosis* that stress-induced reactive oxygen comes from NADH-mediated reductive stress rather than from a surge in respiration as in *E. coli* ([Singh 2022](https://doi.org/10.3389/fcimb.2022.938032)). A tolerant population is not detected by susceptibility testing at all, because its minimum inhibitory concentration is unchanged.

### Why *M. tuberculosis* is naturally less susceptible to fluoroquinolones

Fluoroquinolones hold on to gyrase through a "bridge" made of a magnesium ion and its surrounding water molecules. Crystal structures of *M. tuberculosis* gyrase with five fluoroquinolones show **fewer contacts** in this bridge, consistent with the low intrinsic susceptibility of the bacterium ([Blower 2016](https://doi.org/10.1073/pnas.1525047113)).

The same study found that the drugs bind in almost the same way despite very different potency. What tracked with potency was the **stability of the three-part complex** of drug, gyrase and DNA: the harder it is to come apart, the stronger the drug. These are data from purified protein, and offer one explanation of why moxifloxacin and levofloxacin differ in potency while sharing a target.

```media
{"items": [{"kind": "image", "src": "media/fluoroquinolone-magnesium-bridge.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11019561/", "title": "The magnesium and water bridge between a fluoroquinolone and gyrase", "note": "The orange ball is a magnesium ion and the green balls are water molecules. In many bacteria the bridge holds on to two amino acids, a serine and an aspartic or glutamic acid. Gyrase of M. tuberculosis offers fewer contacts, so the grip is weaker than drawn here.", "credit": "Collins JA and Osheroff N, ACS Infect Dis 2024;10:1097-1115, Figure 6. CC BY 4.0.", "w": 803, "h": 792}]}
```

### Mechanisms beyond gyrase

The protein **MfpA** resembles a stretch of DNA in shape and charge. It binds gyrase directly and inhibits it, and is regarded as an intrinsic defence ([Roshdi Maleki 2026](https://doi.org/10.2147/idr.s568121)). It leaves no mutation in *gyrA* or *gyrB*. How much MfpA contributes to resistance in patients is unclear.

### From blood level to lesion

Moxifloxacin concentrates in cellular regions but diffuses poorly into caseum ([Prideaux 2015](https://doi.org/10.1038/nm.3937)). On the other hand, bacteria in rabbit caseum remain fairly susceptible to it: 2 µM kills 90% ([Sarathy 2018](https://doi.org/10.1128/aac.02266-17)). The net result depends on both.

### Phenotypic resistance without a mutation in the quinolone resistance-determining region

If all resistance sat in a few codons of *gyrA* and *gyrB*, a molecular test aimed at those codons would be enough. A small study suggests that assumption is not entirely safe. The team measured gemifloxacin minimum inhibitory concentrations by the resazurin method in 60 clinical strains, 40 susceptible to first-line drugs and 20 multidrug-resistant. Six strains, or 10 percent, were resistant at an epidemiological cut-off of 8 µg/mL or above, two of them otherwise first-line susceptible. Sanger sequencing of *gyrA* codons 90, 91 and 94 and *gyrB* codons 500 to 540 in all six resistant strains found no mutation ([Hekmatpour et al 2026](https://doi.org/10.1128/spectrum.03710-25)).

The result needs to be read at its true weight. The sample is small, only six resistant strains were sequenced, and only across preselected segments rather than the whole of both genes, so mutations outside those segments are not excluded. The authors themselves class the work as hypothesis-generating and propose alternative mechanisms such as efflux or altered permeability. Gemifloxacin is also no longer used clinically because of toxicity.

The direction of the reasoning still holds: a negative molecular result in the quinolone resistance-determining region lowers the probability of resistance without excluding it, and phenotypic testing keeps a role of its own.

## See it in practice

A sequencing report on a rifampicin-resistant isolate gives *gyrA* A90V at an allele fraction of 22%.

Three things follow. The substitution is a low-to-moderate one, so moxifloxacin may retain some activity where levofloxacin does not; the regimen choice should take the specific substitution into account rather than writing off the class. The allele fraction of 22% says a resistant subpopulation is already expanding, so phenotypic testing may well return susceptible and should not override this. And the finding should trigger a review of adherence and of drug exposure, because that is how the subpopulation was selected.

## Take it away

- Fluoroquinolones kill by stabilising the DNA breaks that gyrase itself generates; *M. tuberculosis* has gyrase only, so there is one target.
- Resistance concentrates in *gyrA* codons 90, 91 and 94, with D94G the commonest and highest level.
- Cross-resistance within the class is the rule, but the level varies, so the substitution matters for the choice between levofloxacin and moxifloxacin.
- Heteroresistance matters most here: a minority resistant population expands under treatment, and only sequencing with reported allele fractions reliably shows it.
- Tolerance is a separate phenomenon: bacteria survive without any change in minimum inhibitory concentration, so susceptibility testing cannot see it.
- Fluoroquinolone potency tracks with the stability of the drug, gyrase and DNA complex, not only with where the drug binds.
- A negative molecular result in the quinolone resistance-determining region lowers the probability of fluoroquinolone resistance without excluding it.

## Check yourself

```quiz
[
 {"q": "Why does M. tuberculosis have only one fluoroquinolone target?", "options": ["It lacks DNA replication", "It has gyrase but no topoisomerase IV", "The drug only enters one compartment", "Topoisomerase IV is not essential"], "answer": 1, "explain": "Most bacteria have both. The single target is why resistance concentrates in so few codons of gyrA."},
 {"q": "A report gives gyrA D94G. What should be assumed about the class?", "options": ["Only levofloxacin is affected; moxifloxacin can replace it", "High-level resistance affecting levofloxacin and moxifloxacin", "Only moxifloxacin is affected; levofloxacin can replace it", "Very low-level resistance, with no meaning for treatment"], "answer": 1, "explain": "Lower-level substitutions such as A90V can leave moxifloxacin with some activity; D94G does not."},
 {"q": "Why can phenotypic testing report susceptible when sequencing shows a resistance mutation at 20% allele fraction?", "options": ["The sequencing is wrong; fractions under 50% are errors", "Phenotypic testing reflects only the dominant population", "The mutation is silent, so it does not cause resistance", "The drug concentration in the phenotypic test was too low"], "answer": 1, "explain": "This is heteroresistance. The minority population is what expands under treatment."},
 {"q": "What distinguishes tolerance from resistance?", "options": ["Tolerance is passed on to later generations; resistance is not", "Tolerance leaves the MIC unchanged; bacteria just are not killed", "Tolerance occurs only with fluoroquinolones, resistance with all", "There is no difference, because both raise the MIC equally"], "answer": 1, "explain": "Susceptibility testing measures growth inhibition, so a tolerant population is not detected at all."}
]
```

## Key terms

```flashcards
[
 {"front": "Gyrase", "back": "The type II topoisomerase of M. tuberculosis, encoded by gyrA and gyrB. The only target of fluoroquinolones in this organism, which lacks topoisomerase IV."},
 {"front": "QRDR", "back": "Quinolone resistance determining region: the part of gyrA where almost all resistance substitutions occur, chiefly codons 90, 91 and 94."},
 {"front": "gyrA D94G", "back": "The commonest fluoroquinolone-resistance substitution, giving high-level resistance and the broadest cross-resistance within the class."},
 {"front": "Heteroresistance", "back": "Resistant and susceptible bacteria coexisting in one patient. Phenotypic testing reports the dominant population; sequencing reports the allele fraction."},
 {"front": "Tolerance", "back": "Survival of bacteria that are not killed although their growth is blocked. The minimum inhibitory concentration is unchanged, so susceptibility testing cannot detect it."}
]
```

## Further reading

- Collins JA, Osheroff N. Gyrase and Topoisomerase IV: Recycling Old Targets for New Antibacterials to Combat Fluoroquinolone Resistance. *ACS Infect Dis* 2024. [PMID 38564341](https://pubmed.ncbi.nlm.nih.gov/38564341/) · [DOI](https://doi.org/10.1021/acsinfecdis.4c00128)
- Singh A et al. Fluoroquinolone heteroresistance, antimicrobial tolerance, and lethality enhancement. *Front Cell Infect Microbiol* 2022. [PMID 36250047](https://pubmed.ncbi.nlm.nih.gov/36250047/) · [DOI](https://doi.org/10.3389/fcimb.2022.938032)
- Blower TR et al. Crystal structure and stability of gyrase-fluoroquinolone cleaved complexes from Mycobacterium tuberculosis. *Proc Natl Acad Sci U S A* 2016. [PMID 26792525](https://pubmed.ncbi.nlm.nih.gov/26792525/) · [DOI](https://doi.org/10.1073/pnas.1525047113)
- Roshdi Maleki M. A Comprehensive Review of Genetic Mechanisms of *Mycobacterium tuberculosis* Resistance to Injectable Agents, Second-Line Drugs, and Novel Therapeutics. *Infect Drug Resist* 2026. [PMID 41877900](https://pubmed.ncbi.nlm.nih.gov/41877900/) · [DOI](https://doi.org/10.2147/idr.s568121)
- Prideaux B et al. The association between sterilizing activity and drug distribution into tuberculosis lesions. *Nat Med* 2015. [PMID 26343800](https://pubmed.ncbi.nlm.nih.gov/26343800/) · [DOI](https://doi.org/10.1038/nm.3937)
- Sarathy JP et al. Extreme Drug Tolerance of Mycobacterium tuberculosis in Caseum. *Antimicrob Agents Chemother* 2018. [PMID 29203492](https://pubmed.ncbi.nlm.nih.gov/29203492/) · [DOI](https://doi.org/10.1128/aac.02266-17)
- Hekmatpour N et al. Gemifloxacin resistance in Mycobacterium tuberculosis without QRDR mutations in gyrA or gyrB: evidence for non-canonical resistance mechanisms. *Microbiol Spectr* 2026. [PMID 42294717](https://pubmed.ncbi.nlm.nih.gov/42294717/) · [DOI](https://doi.org/10.1128/spectrum.03710-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13339805/)
