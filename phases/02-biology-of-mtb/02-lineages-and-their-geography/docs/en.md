# Lineages and their geography

> A lineage is a permanent address on the family tree, written by human migration.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Genome
**Prerequisites:** 02-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sequencing report comes back: "Lineage 2.2.1 (Beijing)". A colleague says that means the strain is more dangerous. Another says lineage is just a label, like a surname. Who is right, and what should you do differently because of it?

## The concept

The human-adapted members of the MTBC fall into **lineages**: deep branches of the family tree, each one defined by mutations and deletions that are shared by everything below it and by nothing above it. Because *M. tuberculosis* does not swap DNA with its neighbours, these branches never merge again. A lineage is therefore a permanent address, not a changing trait.

| Lineage | Common name | Where it is common |
| --- | --- | --- |
| L1 | Indo-Oceanic | South and South-East Asia, East Africa coast |
| L2 | East-Asian (includes the Beijing family) | East and South-East Asia, Central Asia, Russia |
| L3 | East-African-Indian (CAS) | East Africa, India, Central Asia |
| L4 | Euro-American | Europe, Americas, Africa; the most widely spread lineage |
| L5, L6 | *M. africanum* West African 1 and 2 | West Africa only |
| L7 | Ethiopian | Ethiopia and Ethiopian diaspora |
| L8, L9, L10 | Recently described | East Africa (L8), East Africa and the Horn (L9, L10) |

Lineages 1, 5, 6 and 7 are often called **ancient** or **early-branching**; lineages 2, 3 and 4 are called **modern**. "Modern" here means a position on the tree, not a recent origin.

Why are lineages where they are? A whole-genome study of 259 MTBC strains dated the common ancestor to roughly 70,000 years ago and found the pathogen's spread tracking the out-of-Africa migration of modern humans, then expanding with population density in the Neolithic. The geography of lineages is largely the geography of old human movement.

```media
{"items": [{"kind": "image", "src": "media/mtbc-lineages-tree.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10906988/", "title": "Phylogenetic network of the M. tuberculosis complex with lineages 1 to 9 and animal-adapted strains", "note": "Each colour is a lineage. Arrows mark deletions: TbD1 is lost on the branch shared by lineages 2, 3 and 4; RD9 is lost on the branch that holds M. africanum and the animal-adapted strains. Lineage 10 was described recently and is not shown.", "credit": "Orgeur M et al., FEMS Microbiol Rev 2024;48:fuae006, Figure 3. CC BY 4.0. Panel B only, cropped.", "w": 699, "h": 581}]}
```

```order
{"prompt": "Put these in the order they are usually placed on the MTBC tree, from the earliest branch to the most recently branching.", "items": ["M. africanum (L5, L6)", "Lineage 1 (Indo-Oceanic)", "Lineage 3 (East-African-Indian)", "Lineage 2 (East-Asian)", "Lineage 4 (Euro-American)"]}
```

### Does lineage change what the bacterium does?

This is where careful reading matters. There is good evidence that lineages differ in some measurable ways, and weak or contested evidence for others.

**Reasonably well supported:**

- **Mutation rate.** Whether lineage 2 mutates faster is unsettled. [Ford 2013](https://doi.org/10.1038/ng.2656) found that lineage 2 strains acquired resistance faster than lineage 4 strains in vitro, attributed this to a higher mutation rate, and reported that the in vitro rates correlated with rates estimated from clinical isolates. [Werngren and Hoffner 2003](https://doi.org/10.1128/JCM.41.4.1520-1524.2003) found no higher rate of rifampicin resistance in Beijing strains, and [Castro 2020](https://doi.org/10.1093/molbev/msz214) found minimal differences in mutation rate between three strains, one of them Beijing.
- **Host-population match.** In a cosmopolitan city, lineages spread much more readily in patient populations they are historically associated with than in others, and cases that crossed that line were enriched for people with impaired immunity.
- **Genetic drift, not only selection.** MTBC is under strongly reduced purifying selection, so much of the diversity between lineages is likely to have functional consequences without having been selected for.

**Contested or setting-specific:** reported differences in transmissibility, in rate of progression to disease, and in severity. These findings often do not reproduce across settings, because lineage is tangled with where people live, how crowded they are, and how late they present.

### What the newest lineage reviews add

Two recent reviews sharpen several points in this lesson.

**The tree is still growing.** Ten human-associated lineages are now recognised. L1 to L4 are *M. tuberculosis* sensu stricto, with L2 and L4 the most widely disseminated. L5, L6 and L9 belong to *M. africanum*; L10, described in 2024 from an analysis of more than 100,000 MTBC genomes, is a deeply branching Central African lineage. The two L10 genomes shared 375 lineage-specific SNPs, 243 of which were absent from the 102,001-genome reference set. L8, found in 2020 in isolates from Rwanda and Uganda, retains an intact *cobF* region that *M. canettii* has and every other major lineage has lost, which makes it a window onto the transition from smooth tubercle bacilli to the obligate pathogen.

Two practical consequences: new lineages are still being found wherever genomic sampling has been thin, and a laboratory that has not updated its typing database will silently misassign them.

**Beijing and transmission, with a number.** A meta-analysis of 46 studies and 42,700 patients from 27 countries found Beijing strains more likely than non-Beijing strains to fall into transmission-related clusters (odds ratio 1.81, 95% CI 1.28 to 2.57; [Karmakar 2019](https://doi.org/10.1016/j.jinf.2019.09.016)). This is a real but moderate effect. The studies differed widely (I² = 94%), so its size varies between settings, and clustering is a proxy for recent transmission, not a direct measurement of it.

**One deletion with a functional story.** The split between the lineages historically called ancestral and those called modern is marked by TbD1, a region lost in lineages 2, 3 and 4. That loss may itself be part of their success, by altering how the bacterium responds to the low oxygen inside a granuloma.

**Names are not yet harmonised.** Lineage, sublineage, family, genotype and clade have not been used consistently for equivalent phylogenetic levels. Read any lineage claim together with the method that produced it.

*Sources: Valencia-Trujillo D et al. Lineage Diversity in the Mycobacterium tuberculosis Complex. 2026. [PMID 43093074](https://pubmed.ncbi.nlm.nih.gov/43093074/) · Sweeney MI et al. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/)*

### How common is the Beijing lineage, really

A systematic review and meta-analysis of 356 genotyping studies gives the clearest numbers so far, and also shows how much the answer depends on the method used ([Yang 2026](https://doi.org/10.1016/j.jgar.2026.09.010)).

- **Global pooled prevalence: 41%** (95% CI 38–43%) of genotyped isolates. Heterogeneity was extreme (I² = 99.8%) and publication bias was present, so this figure is a summary of a very uneven literature rather than a reliable global constant.
- **The Western Pacific has the highest share, 63%**, and the Eastern Mediterranean the lowest, 6%. WHO region was the main source of heterogeneity. Viet Nam sits in the region with the highest share, which is consistent with the local studies cited earlier in this lesson.
- **The method changes the answer.** Whole-genome sequencing reported 47% prevalence, low-resolution typing methods 31%. The older spoligotyping and MIRU-VNTR literature therefore understates Beijing. When comparing two papers on Beijing prevalence, the typing method is the first thing to check.
- **A temporal peak of 48% in 2014–2018 fell to 42% in 2019–2024**, which the authors link tentatively to disruption of TB services during COVID-19 rather than to a real change in the organism.

### Lineage 1: the most cases and the least study

Counted by global case numbers, lineage 1 comes first, followed by lineage 4, lineage 2 and lineage 3 ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). Lineage 1 dominates in India and the Philippines, two countries with a very large TB burden. Most of what is known about TB nevertheless comes from lineage 2 and lineage 4 strains. Lineage 1 also circulates in Viet Nam, so these differences are worth knowing.

| Feature of lineage 1 | Evidence | How firm |
| --- | --- | --- |
| TbD1 region intact | Genomics | Certain; it is a classification marker |
| Lower virulence | Experimental models | Cannot be carried straight over to patients |
| More extrapulmonary TB, especially bone | Over 12,000 patients in 8 countries; the ancestral form of EsxM helps the bacteria reach bone in a zebrafish model | A population-level association with an experimental mechanism behind it |
| Higher pretomanid MIC, greater susceptibility to bedaquiline | In vitro testing | Clinical meaning unknown |
| Slower transmission per unit time but a longer infectious period | Phylodynamic models | Depends on model assumptions |

The two features in the last row offset each other, so the effective reproductive number of lineage 1 is close to that of other lineages. The longer infectious period has led to the hypothesis that lineage 1 causes more asymptomatic TB. That has not been shown.

**Matching between lineage and human population.** An analysis of more than 5,000 cases and 28,000 contacts in New York, Amsterdam and Hamburg supports the idea that each lineage spreads better in the population it has long lived with. Migration and social mixing within communities could produce a similar pattern.

## See it in practice

- A lineage call on a sequencing report tells you where the strain sits on the tree. It does not by itself change the regimen. The resistance prediction in the same report does.
- Lineage is useful for outbreak work: two isolates in different lineages cannot be part of the same recent transmission chain, whatever the epidemiology suggests.
- In a reference laboratory, a lineage that is rare for your country is worth a second look: it may point to importation, or to a mix-up between samples.

## Take it away

- Lineages are permanent branches of the MTBC tree, defined by shared mutations and deletions.
- Their geography follows ancient human migration, not modern borders.
- Lineage 2 is repeatedly associated with multidrug resistance. Whether a higher mutation rate explains this is unsettled, because laboratory studies disagree.
- Lineage alone does not change treatment. Use it for epidemiology, not for prescribing.
- Lineage 1 causes the most TB cases worldwide and is associated with extrapulmonary TB, especially of bone, yet it is studied less than lineages 2 and 4.

## Check yourself

```reveal
[
 {"q": "Two isolates from the same household are called lineage 2.2.1 and lineage 4.3.3. Could one have infected the other?", "a": "No. Different lineages mean different ancestral branches, so they cannot be part of one recent transmission chain. Look for two separate sources, or a laboratory mix-up."},
 {"q": "A report says Beijing lineage. Should the regimen change?", "a": "Not on the lineage alone. Act on the drug-resistance prediction and the phenotypic result. Some studies measured a higher mutation rate in lineage 2 and others did not, so the lineage is not a reason to change drugs."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Lineage | Strain | A deep branch of the MTBC tree defined by shared, irreversible markers |
| Beijing | A dangerous strain | A large sublineage within lineage 2, common in East Asia |
| Modern lineage | Recently evolved | A position on the tree (L2, L3, L4), not a date of origin |

## Further reading

- Comas I et al. Out-of-Africa migration and Neolithic coexpansion of Mycobacterium tuberculosis with modern humans. *Nat Genet* 2013. [PMID 23995134](https://pubmed.ncbi.nlm.nih.gov/23995134/) · [DOI](https://doi.org/10.1038/ng.2744)
- Gagneux S et al. Variable host-pathogen compatibility in Mycobacterium tuberculosis. *Proc Natl Acad Sci U S A* 2006. [PMID 16477032](https://pubmed.ncbi.nlm.nih.gov/16477032/) · [DOI](https://doi.org/10.1073/pnas.0511240103)
- Ford CB et al. Mycobacterium tuberculosis mutation rate estimates from different lineages predict substantial differences in the emergence of drug-resistant tuberculosis. *Nat Genet* 2013. [PMID 23749189](https://pubmed.ncbi.nlm.nih.gov/23749189/) · [DOI](https://doi.org/10.1038/ng.2656)
- Werngren J, Hoffner SE. Drug-susceptible Mycobacterium tuberculosis Beijing genotype does not develop mutation-conferred resistance to rifampin at an elevated rate. *J Clin Microbiol* 2003. [PMID 12682139](https://pubmed.ncbi.nlm.nih.gov/12682139/) · [DOI](https://doi.org/10.1128/JCM.41.4.1520-1524.2003)
- Castro RAD et al. The Genetic Background Modulates the Evolution of Fluoroquinolone-Resistance in Mycobacterium tuberculosis. *Mol Biol Evol* 2020. [PMID 31532481](https://pubmed.ncbi.nlm.nih.gov/31532481/) · [DOI](https://doi.org/10.1093/molbev/msz214)
- Hershberg R et al. High functional diversity in Mycobacterium tuberculosis driven by genetic drift and human demography. *PLoS Biol* 2008. [PMID 19090620](https://pubmed.ncbi.nlm.nih.gov/19090620/) · [DOI](https://doi.org/10.1371/journal.pbio.0060311)
- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Karmakar M et al. Hyper transmission of Beijing lineage Mycobacterium tuberculosis: Systematic review and meta-analysis. *J Infect* 2019. [PMID 31585190](https://pubmed.ncbi.nlm.nih.gov/31585190/) · [DOI](https://doi.org/10.1016/j.jinf.2019.09.016)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Valencia-Trujillo D et al. Lineage Diversity in the Mycobacterium tuberculosis Complex: Implications for Transmission, Diagnosis, Drug Resistance, and Genomic Surveillance. *Pathogens* 2026. [PMID 43093074](https://pubmed.ncbi.nlm.nih.gov/43093074/) · [DOI](https://doi.org/10.3390/pathogens15111168) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13806609/)
- Yang R et al. Global emergence and expansion of the Beijing lineage of Mycobacterium tuberculosis: A systematic review and meta-analysis. *J Glob Antimicrob Resist* 2026. [PMID 42815830](https://pubmed.ncbi.nlm.nih.gov/42815830/) · [DOI](https://doi.org/10.1016/j.jgar.2026.09.010)
- Sweeney MI et al. Understanding Mycobacterium tuberculosis through its genomic diversity and evolution. *PLoS Pathog* 2025. [PMID 40019877](https://pubmed.ncbi.nlm.nih.gov/40019877/) · [DOI](https://doi.org/10.1371/journal.ppat.1012956) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11870338/)
