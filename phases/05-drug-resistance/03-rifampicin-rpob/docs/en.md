# Rifampicin and rpoB

> One short region explains almost all of it, and the exceptions are the ones that hurt.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Xpert MTB/RIF reports rifampicin resistance. The culture comes back rifampicin-susceptible. One of the two is wrong, or both are right and the question was badly posed.

Rifampicin resistance is the best understood resistance in TB and still produces disagreements every week in busy laboratories. The reason lies in the geography of one gene.

## The concept

### One gene, one short region

Rifampicin binds the **beta subunit of RNA polymerase**, encoded by ***rpoB***, and blocks transcription. Resistance is almost entirely caused by substitutions in an 81 base-pair stretch of that gene, the **rifampicin resistance determining region (RRDR)**, covering codons 426 to 452 in the *M. tuberculosis* numbering now in standard use.

Three substitutions dominate: **S450L**, **H445Y/D** and **D435V**. S450L alone accounts for the largest share worldwide and gives high-level resistance. Structural work shows why the effect varies: each substitution either removes a hydrogen bond that rifampicin needs or introduces steric hindrance in the binding pocket, and how much it does so sets the level of resistance ([Soidah 2025](https://doi.org/10.3390/pathogens15010016)).

Codon numbering is a recurring source of confusion. Older papers use *Escherichia coli* numbering, where the same position is 531 rather than 450. S450L and S531L are the same mutation.

```media
{"items": [{"kind": "image", "src": "media/rpob-rrdr-codon-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12844990/", "title": "Map of rpoB codons linked to rifampicin resistance", "note": "The green RRDR is a very small part of the gene. Red marks common substitutions, at codons 435, 445 and 450. Yellow marks disputed mutations. Codons 170 and 491 lie outside the RRDR, so tests that cover only that stretch miss them.", "credit": "Soidah S et al., Pathogens 2025;15:16, Figure 1. CC BY 4.0.", "w": 787, "h": 416}]}
```

```media
{"items": [{"kind": "image", "src": "media/rifampicin-binding-s450l-h445y.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12844990/", "title": "S450L and H445Y remove the bond between rifampicin and RNA polymerase", "note": "Compare left with right in each row. On the left, the green dashed line is the hydrogen bond that holds rifampicin in place. On the right, the substituted amino acid removes that bond and also crowds the drug.", "credit": "Soidah S et al., Pathogens 2025;15:16, Figure 6. CC BY 4.0.", "w": 788, "h": 706}]}
```

### Why rifampicin resistance stands for multidrug resistance

Rifampicin resistance rarely occurs alone. By the time it appears, isoniazid resistance is usually already present, so in most settings rifampicin resistance predicts multidrug resistance well enough that WHO treats rifampicin-resistant and multidrug-resistant TB as one programmatic category, **MDR/RR-TB**. This is a statement about epidemiology, not about the gene.

### Disputed mutations: where the disagreements come from

A set of *rpoB* substitutions produce resistance that phenotypic testing at the standard critical concentration often fails to detect. L430P, D435Y, H445L, H445N, H445S, L452P and I491F are the ones most often named. Two different problems are mixed here:

- **Borderline resistance.** The strain is resistant, but its minimum inhibitory concentration sits just above the wild type and below the critical concentration used in the test. These strains are associated with poor outcomes when treated as susceptible, which is why lowering the breakpoint has been proposed.
- **Mutations outside the RRDR.** **I491F** sits beyond the 81 base-pair window. Hotspot-based tests such as Xpert MTB/RIF and line probe assays do not look there, so the result is a false "susceptible". This mutation is common in parts of southern Africa and has driven documented outbreaks.

The review by Soidah and colleagues makes the general point: hotspot-based detection limits sensitivity to non-canonical variants, and a combined genomic and phenotypic framework is needed to close the gap ([Soidah 2025](https://doi.org/10.3390/pathogens15010016)). Targeted or whole-genome sequencing covers the whole gene, which is the practical answer where it is available.

### Silent mutations and what the report should say

Synonymous changes within the RRDR do not cause resistance; some molecular assays nonetheless flag them, because they disturb probe binding. A report that names the nucleotide change allows this to be resolved; a report that says only "rifampicin resistance detected" does not ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

### Rifampicin resistance disrupts the rhythm of transcription, and NusG helps repair it

Why does S450L weaken the bacterium? The mutant RNA polymerase **pauses and terminates transcription too often**. In *M. tuberculosis* the factor NusG promotes pausing, which makes the problem worse. In a genome-wide CRISPRi gene-silencing screen, rifampicin-resistant bacteria proved unusually dependent on NusG. In clinical isolates, mutations at the interface between NusG and RNA polymerase are under positive selection; they reduce pausing and restore growth ([Eckartt 2024](https://doi.org/10.1038/s41586-024-07206-5)).

Compensatory mutations are therefore not limited to *rpoA* and *rpoC*. A pipeline that checks only those two genes will miss NusG. Reading 05-12 continues the story of compensation.

### Rifampicin tolerance in strains that are still susceptible

A group in Ho Chi Minh City measured how long rifampicin takes to kill 90% of a bacterial population, in 119 isoniazid-susceptible and 84 isoniazid-resistant isolates. Isoniazid resistance was associated with greater rifampicin tolerance: the odds ratio was 2.68 for medium versus low tolerance and 4.42 for high versus low ([Vijay 2024](https://doi.org/10.7554/elife.93243)).

All these isolates would be reported as rifampicin-susceptible. The study suggests that isoniazid-resistant TB deserves closer attention for emerging rifampicin resistance. It does not show that measuring tolerance improves outcomes.

### Susceptibility also comes in degrees

In a study of pretreatment isolates, patients who later relapsed had a mean rifampicin minimum inhibitory concentration of 0.0695 µg/ml, against 0.0453 µg/ml in those who were cured. Both values are far below the standard resistance breakpoint of 1.0 µg/ml used in the study ([Colangeli 2018](https://doi.org/10.1056/nejmoa1715849)). "Susceptible" is therefore a range, not a uniform state.

### When immunity is weak, unfit mutants can survive

A 2026 systematic review of 21 studies found that low-fitness *rpoB* mutations other than S450L were more common in advanced HIV infection, especially at codons 430, 435, 441 and 445. The authors propose that weakened immunity relaxes the selection against these strains ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)).

The original studies in this review do not fully agree:

- In 312 genomes of drug-resistant strains from nine countries, low-fitness variants were found in 72.3% of people with HIV and 51.4% of those without. The adjusted odds ratio was 4.58 (95% CI 1.69 to 12.44).
- A small study in Ethiopia pointed the same way (80.0% against 14.3%).
- A study in Uganda found **no** significant difference.

The authors state that causation has not been shown ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). In practice, borderline mutations deserve a closer search in people with HIV.

### Borderline mutations still transmit

Poor fitness in the laboratory does not mean a strain will disappear by itself. Among 394 multidrug-resistant isolates from Bangladesh, borderline *rpoB* mutations were found in transmission clusters about as often as common ones: 35.6% against 34.5% (Lempens and colleagues, cited in [Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)).

In Ho Chi Minh City, a study of 200 people with both TB and HIV found that 16 of 18 rifampicin-resistant isolates (88.9%) carried a mutation in the RRDR (Mai and colleagues, cited in [Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). The other two are a reminder that tests covering only this region can miss resistance. The sample is small, so the proportion does not represent the whole country.

## See it in practice

A rapid test reports rifampicin resistance with "probe E missing"; the laboratory sequences the gene and finds a synonymous change at codon 441.

The probe failed because the sequence changed, not because the protein changed. The strain is rifampicin-susceptible. Without sequencing, this patient would have started a second-line regimen for an infection that first-line drugs would have cured.

The mirror case is worse: a true I491F strain reported as susceptible by Xpert, treated with first-line drugs, failing after months.

## Take it away

- Rifampicin resistance is caused by *rpoB* substitutions, almost all within the 81 base-pair RRDR; S450L, H445Y/D and D435V dominate.
- S450L and S531L are the same mutation in two numbering systems.
- Rifampicin resistance stands in for multidrug resistance programmatically because the two almost always travel together, not because of anything in the gene.
- Disputed mutations cover two distinct problems: borderline minimum inhibitory concentrations missed by phenotypic testing, and mutations such as I491F that lie outside the window hotspot assays examine.
- A report that names the nucleotide change resolves ambiguities that "resistance detected" cannot.
- S450L makes RNA polymerase pause too often; mutations in *nusG*, not only in *rpoA* and *rpoC*, can compensate.
- Rifampicin-susceptible strains still differ in tolerance and in minimum inhibitory concentration, and the latter is associated with relapse.
- Low-fitness *rpoB* mutations are more common with HIV in some studies, but causation is unproven; borderline strains still transmit.

## Check yourself

```quiz
[
 {"q": "Where do almost all rifampicin-resistance mutations lie?", "options": ["Spread evenly along the whole rpoB gene", "In an 81 base-pair region of rpoB (RRDR)", "In the katG gene and its promoter region", "In the promoter region upstream of rpoB"], "answer": 1, "explain": "Codons 426 to 452 in M. tuberculosis numbering, with S450L the commonest."},
 {"q": "An isolate carries rpoB I491F. What will Xpert MTB/RIF report?", "options": ["Resistant, because the assay detects every rpoB mutation", "Susceptible, because I491F lies outside the region examined", "Invalid, because the probes cannot bind to the DNA at all", "Indeterminate, because I491F only partly weakens the signal"], "answer": 1, "explain": "This false-susceptible result has driven documented outbreaks in parts of southern Africa. Sequencing the whole gene avoids it."},
 {"q": "S450L and S531L refer to…", "options": ["Two different mutations within the rpoB gene", "One mutation under two numbering systems", "One mutation in rpoB and another one in katG", "Two mutations that always occur together"], "answer": 1, "explain": "Older literature uses E. coli numbering. Check which system a paper or report is using before comparing. S450L uses M. tuberculosis numbering and S531L uses E. coli numbering."},
 {"q": "Why is rifampicin resistance used as a proxy for multidrug resistance?", "options": ["rpoB mutations also cause isoniazid resistance directly", "It usually arises after isoniazid resistance", "Rifampicin and isoniazid both act on the same enzyme", "WHO has not recommended any test for isoniazid resistance"], "answer": 1, "explain": "It is an epidemiological observation, not a genetic link. The two genes are unrelated."}
]
```

## Key terms

```flashcards
[
 {"front": "RRDR", "back": "Rifampicin resistance determining region: an 81 base-pair stretch of rpoB, codons 426 to 452, that contains almost all resistance-conferring substitutions."},
 {"front": "S450L (= S531L)", "back": "The commonest rifampicin-resistance mutation, giving high-level resistance. The two names are the M. tuberculosis and E. coli numbering of the same position."},
 {"front": "Disputed mutation", "back": "An rpoB substitution that confers resistance which phenotypic testing at the critical concentration often misses, because the minimum inhibitory concentration sits just above wild type."},
 {"front": "I491F", "back": "A resistance mutation outside the RRDR. Hotspot-based assays such as Xpert do not examine that position, so the result is a false susceptible."},
 {"front": "MDR/RR-TB", "back": "The programmatic category combining rifampicin-resistant and multidrug-resistant TB, used because rifampicin resistance almost always comes with isoniazid resistance."}
]
```

## Further reading

- Soidah S et al. Beyond Hotspot Mutations: Diagnostic Relevance of High Frequency, Low Frequency, and Disputed rpoB Variants in Rifampicin-Resistant Mycobacterium tuberculosis. *Pathogens* 2025. [PMID 41599000](https://pubmed.ncbi.nlm.nih.gov/41599000/) · [DOI](https://doi.org/10.3390/pathogens15010016)
- Roshdi Maleki M. Genetic Analysis of Molecular Mechanisms of Drug Resistance in Mycobacterium tuberculosis Against Four Major First-Line Anti-Tuberculosis Drugs (Isoniazid, Rifampin, Ethambutol, and Pyrazinamide). *Infect Drug Resist* 2025. [PMID 40979939](https://pubmed.ncbi.nlm.nih.gov/40979939/) · [DOI](https://doi.org/10.2147/IDR.S542287)
- Eckartt KA et al. Compensatory evolution in NusG improves fitness of drug-resistant M. tuberculosis. *Nature* 2024. [PMID 38509362](https://pubmed.ncbi.nlm.nih.gov/38509362/) · [DOI](https://doi.org/10.1038/s41586-024-07206-5)
- Vijay S et al. Rifampicin tolerance and growth fitness among isoniazid-resistant clinical *Mycobacterium tuberculosis* isolates from a longitudinal study. *Elife* 2024. [PMID 39250422](https://pubmed.ncbi.nlm.nih.gov/39250422/) · [DOI](https://doi.org/10.7554/elife.93243)
- Colangeli R et al. Bacterial Factors That Predict Relapse after Tuberculosis Therapy. *N Engl J Med* 2018. [PMID 30157391](https://pubmed.ncbi.nlm.nih.gov/30157391/) · [DOI](https://doi.org/10.1056/nejmoa1715849)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812)
