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

### Why rifampicin resistance stands for multidrug resistance

Rifampicin resistance rarely occurs alone. By the time it appears, isoniazid resistance is usually already present, so in most settings rifampicin resistance predicts multidrug resistance well enough that WHO treats rifampicin-resistant and multidrug-resistant TB as one programmatic category, **MDR/RR-TB**. This is a statement about epidemiology, not about the gene.

### Disputed mutations: where the disagreements come from

A set of *rpoB* substitutions produce resistance that phenotypic testing at the standard critical concentration often fails to detect. L430P, D435Y, H445L, H445N, H445S, L452P and I491F are the ones most often named. Two different problems are mixed here:

- **Borderline resistance.** The strain is resistant, but its minimum inhibitory concentration sits just above the wild type and below the critical concentration used in the test. These strains are associated with poor outcomes when treated as susceptible, which is why lowering the breakpoint has been proposed.
- **Mutations outside the RRDR.** **I491F** sits beyond the 81 base-pair window. Hotspot-based tests such as Xpert MTB/RIF and line probe assays do not look there, so the result is a false "susceptible". This mutation is common in parts of southern Africa and has driven documented outbreaks.

The review by Soidah and colleagues makes the general point: hotspot-based detection limits sensitivity to non-canonical variants, and a combined genomic and phenotypic framework is needed to close the gap ([Soidah 2025](https://doi.org/10.3390/pathogens15010016)). Targeted or whole-genome sequencing covers the whole gene, which is the practical answer where it is available.

### Silent mutations and what the report should say

Synonymous changes within the RRDR do not cause resistance; some molecular assays nonetheless flag them, because they disturb probe binding. A report that names the nucleotide change allows this to be resolved; a report that says only "rifampicin resistance detected" does not ([Roshdi Maleki 2025](https://doi.org/10.2147/IDR.S542287)).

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

## Check yourself

```quiz
[
 {"q": "Where do almost all rifampicin-resistance mutations lie?", "options": ["Throughout rpoB", "In an 81 base-pair region of rpoB called the RRDR", "In katG", "In the promoter of rpoB"], "answer": 1, "explain": "Codons 426 to 452 in M. tuberculosis numbering, with S450L the commonest."},
 {"q": "An isolate carries rpoB I491F. What will Xpert MTB/RIF report?", "options": ["Rifampicin resistant", "Rifampicin susceptible, because I491F lies outside the region the assay examines", "Invalid result", "Indeterminate"], "answer": 1, "explain": "This false-susceptible result has driven documented outbreaks in parts of southern Africa. Sequencing the whole gene avoids it."},
 {"q": "S450L and S531L refer to…", "options": ["Two different mutations", "The same mutation in M. tuberculosis and E. coli numbering", "A mutation in rpoB and one in katG", "Two codons of the same gene"], "answer": 1, "explain": "Older literature uses E. coli numbering. Check which system a paper or report is using before comparing."},
 {"q": "Why is rifampicin resistance used as a proxy for multidrug resistance?", "options": ["rpoB mutations also cause isoniazid resistance", "Rifampicin resistance almost always arises after isoniazid resistance is already present", "Rifampicin and isoniazid share a target", "WHO has no test for isoniazid"], "answer": 1, "explain": "It is an epidemiological observation, not a genetic link. The two genes are unrelated."}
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
