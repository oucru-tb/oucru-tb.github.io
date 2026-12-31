# Lineage typing

> Four names for the same strain, three naming systems, and none of them changes the regimen.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A report says "lineage 2.2.1". Another says "Beijing". A third says "East Asian". A fourth says "SIT1". These may all describe the same isolate, and none of them tells you by itself what the strain will do in a patient.

## The concept

### What a lineage is

The *M. tuberculosis* complex is **genetically conserved**: any two strains differ at a tiny fraction of the genome, and there is essentially no horizontal gene transfer. Because of that, the complex splits into a small number of deep branches that have been separate for thousands of years. These are the **lineages**.

| Lineage | Common name | Broad distribution |
| --- | --- | --- |
| L1 | Indo-Oceanic | South and Southeast Asia, East Africa |
| L2 | East Asian (includes Beijing) | East and Southeast Asia, former Soviet Union |
| L3 | Central Asian | South Asia, East Africa |
| L4 | Euro-American | global, the most widespread |
| L5, L6 | *M. africanum* | West Africa |
| L7 to L10 | more recently described | geographically restricted |

Animal-adapted members, including *M. bovis*, sit on their own branches of the same complex. Lineages differ in phylogeographic distribution, host association, transmission, drug-resistance patterns, phenotypic traits and diagnostic relevance ([Valencia-Trujillo 2026](https://doi.org/10.3390/pathogens15111168)).

### How lineage is assigned

Because there is no recombination, a single nucleotide change that happens once on a branch is inherited by everything below it and is never transferred sideways. Such a change is a **phylogenetic SNP**, and a small panel of them, a **SNP barcode**, places an isolate on the tree with high confidence.

This is why lineage comes free with sequencing: once reads are mapped, the barcode positions are read directly. Assignment by spoligotype or MIRU is an approximation of the same thing with much less information ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)).

### Why the names disagree

Three naming systems grew up separately and are still used side by side:

- **Spoligotype families** such as Beijing, Haarlem, LAM, with SIT numbers from the SITVIT database.
- **Lineage numbers** L1 to L10, from phylogenomics, with sublineages such as 2.2.1 and 4.3.3.
- **Regional names** such as East Asian and Euro-American.

The mapping is close but not exact. Beijing corresponds broadly to lineage 2 but the match is not one-to-one, which is one of the inconsistencies between historical and genomic nomenclature that the literature is still working to harmonise ([Valencia-Trujillo 2026](https://doi.org/10.3390/pathogens15111168)). When a report gives one name, note which system it is using.

### What lineage does and does not predict

Lineage-associated variation has been described in transmission, drug resistance, cell envelope composition, diagnostic interpretation and genomic surveillance ([Valencia-Trujillo 2026](https://doi.org/10.3390/pathogens15111168)). Specific examples worth knowing:

- **Lineage 2** is associated with higher transmissibility and with the spread of multidrug-resistant strains in several settings.
- **Lineage 1** has been associated with a higher proportion of extrapulmonary disease in some series.
- **Lineage 4** is the most geographically widespread, which is itself a feature: it travelled with European expansion.

Two cautions apply to all of these. First, **these are population-level associations**, measured across thousands of patients, and they do not predict what will happen to one person. Second, lineage is **confounded with geography, host population and health system**, because lineages are not randomly distributed. A study finding worse outcomes with lineage 2 in one country has not separated the strain from everything else that differs in the places where lineage 2 circulates.

A practical use that is not confounded: lineage affects how well some diagnostic and typing methods perform, since discriminatory power of spoligotyping and MIRU-VNTR differs by lineage ([Valencia-Trujillo 2026](https://doi.org/10.3390/pathogens15111168)).

```media
{"items": [{"kind": "image", "src": "media/vietnam-lineages-map.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13830128/", "title": "Phylogeny of 287 isolates from Viet Nam (A) and lineage proportions by province (B)", "note": "Blue is lineage 2, pink is lineage 1, red is lineage 4. Lineage 2 dominates at every site sampled. The isolates come from the VQUIN MDR trial, that is, households of people with multidrug-resistant TB, so they do not represent all TB in Viet Nam.", "credit": "Solomon OE et al., Sci Rep 2026;16:41088, Figure 4. CC BY 4.0.", "w": 1400, "h": 724}]}
```

### Beijing sublineages and recurrence: a cohort in Hanoi

Sublineages within the Beijing family may also differ. [Hang 2015](https://doi.org/10.1016/j.tube.2015.02.040) followed people with new smear-positive pulmonary TB in Hanoi, enrolled from 2007 to 2009. Of 413 with a typed strain, 36.8% had ancient Beijing and 21.3% had modern Beijing.

| Strain group | Recurrence within 16 months of treatment | Adjusted hazard ratio (95% CI) |
| --- | --- | --- |
| Non-Beijing | 6/165 (3.6%) | Reference |
| Ancient Beijing | 13/143 (9.1%) | Not statistically significant |
| Modern Beijing | 9/80 (11.3%) | 3.29 (1.17 to 9.27) |

**Treatment failure gave a different answer.** After adjustment the associated factor was rifampicin resistance (odds ratio 6.64; 95% CI 1.48 to 29.73), not the Beijing sublineage.

Read these figures with care:

- There were only 30 recurrences, so the intervals are wide. The difference between ancient and modern Beijing was not statistically significant.
- The study could not separate relapse from reinfection.
- Patients took an 8-month regimen with rifampicin only in the first 2 months. The result may not carry over to today's 6-month regimen.

### SNP barcodes have grown over time

The barcode is not a fixed set. The first widely used one, built by Coll and colleagues from 1,601 genomes, held 62 SNPs and distinguished the major human lineages and 55 sublineages. Napier and colleagues then analysed 35,298 genomes and expanded this to a 90-SNP barcode covering 90 lineages, sublineages or species, animal-adapted species included. More recently, Shitikov and Bespiatykh integrated the published schemes across more than 10,000 genomes, identified 169 lineages and sublineages plus nine animal-adapted species across five hierarchical levels, and proposed a set of 213 barcoding SNPs ([Valencia-Trujillo et al 2026](https://doi.org/10.3390/pathogens15111168)).

The list of lineages is not closed either. In 2024, an analysis of more than 100,000 genomes found a previously unrecognised Central African branch, proposed as *M. africanum* lineage 10. Its two genomes shared 375 lineage-specific SNPs, 243 of which were absent from the 102,001-genome reference dataset.

A lineage call is therefore tied to the version of the tool and barcode used. The review's authors propose that every study report four elements with a lineage assignment: the genotyping method, the hierarchical level assigned, the marker set or bioinformatic tool applied, and the historical family name where one applies. Where no direct correspondence between a historical name and the genomic classification can be established, both should be reported without implying equivalence.

## See it in practice

A report gives "lineage 4.3.3 (LAM)". A colleague asks whether this strain is more dangerous.

The honest answer is that the lineage tells you where the strain sits on the tree and makes it comparable with other isolates, but it does not change the management of this patient. Drug susceptibility does. The lineage becomes useful when you are comparing isolates in a cluster, interpreting a typing result, or describing what circulates locally.

## Take it away

- The *M. tuberculosis* complex is conserved and does not recombine, so phylogenetic SNPs define stable lineages.
- A small SNP barcode assigns lineage reliably from sequencing data at no extra cost.
- Three naming systems coexist, spoligotype families, lineage numbers and regional names, and they map onto each other only approximately.
- Lineage is associated with transmission, resistance patterns and diagnostic performance at population level, but is confounded with geography and host population.
- Lineage does not change the management of an individual patient; drug susceptibility does.
- In a Hanoi cohort, modern Beijing strains were associated with recurrence but not independently with treatment failure.
- SNP barcodes have grown from 62 to 90 and then 213 SNPs, so a lineage call should be reported together with the tool and marker set used.

## Check yourself

```quiz
[
 {"q": "Why are phylogenetic SNPs reliable markers of lineage?", "options": ["They arise so often that every strain carries many of them", "Without recombination, each change stays within its branch", "They are under drug selection, so they are always retained", "They lie in repeat regions, which are the easiest to read"], "answer": 1, "explain": "No horizontal transfer means no sideways movement of the marker, so the barcode is stable."},
 {"q": "Does 'Beijing' mean exactly the same as 'lineage 2'?", "options": ["Yes, they are two identical names for the very same group", "Broadly, but not one-to-one; they come from different systems", "No; Beijing is a resistance pattern, lineage 2 a genotype", "No, because Beijing is a sublineage that belongs to lineage 4"], "answer": 1, "explain": "This mismatch between historical and genomic nomenclature is still being harmonised. Beijing is a spoligotype family, while lineage 2 is a genomic lineage."},
 {"q": "A study reports worse outcomes with lineage 2 in one country. What is the main limitation?", "options": ["A sample from one country is always too small to conclude", "Lineage is confounded by geography, host and health system", "There is no method that can determine lineage accurately", "TB treatment outcomes have no definition shared by countries"], "answer": 1, "explain": "Lineages are not randomly distributed, so the strain cannot be separated from everything else that differs where it circulates."},
 {"q": "Does the lineage on a report change management of this patient?", "options": ["Yes, lineage 2 needs a longer regimen to avoid relapse", "No, management depends on drug susceptibility", "Yes, lineage 1 always needs extrapulmonary screening", "Yes, but this applies only to children under 5"], "answer": 1, "explain": "Population-level associations do not predict the course of one person's illness. Lineage is useful for comparison and surveillance."}
]
```

## Key terms

```flashcards
[
 {"front": "Lineage", "back": "A deep branch of the M. tuberculosis complex, separated for thousands of years. L1 to L10 in humans, with L5 and L6 being M. africanum."},
 {"front": "Phylogenetic SNP", "back": "A single nucleotide change that arose once on a branch and is inherited by everything below it. Stable because the complex does not recombine."},
 {"front": "SNP barcode", "back": "A small panel of phylogenetic SNPs that assigns an isolate to its lineage and sublineage directly from sequencing data."},
 {"front": "Beijing", "back": "A spoligotype family corresponding broadly to lineage 2. The match is not one-to-one, which is a known inconsistency between historical and genomic nomenclature."},
 {"front": "Confounding by geography", "back": "Lineages are not randomly distributed, so a difference attributed to lineage may reflect the population, setting or health system where that lineage circulates."}
]
```

## Further reading

- Valencia-Trujillo D et al. Lineage Diversity in the Mycobacterium tuberculosis Complex: Implications for Transmission, Diagnosis, Drug Resistance, and Genomic Surveillance. *Pathogens* 2026. [PMID 43093074](https://pubmed.ncbi.nlm.nih.gov/43093074/) · [DOI](https://doi.org/10.3390/pathogens15111168)
- Couvin D et al. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017)
- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
