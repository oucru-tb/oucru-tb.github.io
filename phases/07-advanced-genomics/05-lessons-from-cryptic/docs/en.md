# Lessons from CRyPTIC

> What it takes to build the dataset that every catalogue and model depends on.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 07-04
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every mutation catalogue and every prediction model needs the same raw material: large numbers of isolates with both a genome and a carefully measured phenotype. Until recently that material did not exist at scale, because phenotypic susceptibility testing is slow, expensive and difficult to standardise between laboratories.

CRyPTIC was the project that built it, and what it taught applies well beyond itself.

## The concept

### What CRyPTIC did

The Comprehensive Resistance Prediction for Tuberculosis consortium collected clinical isolates from **23 countries** and measured minimum inhibitory concentrations for a panel of drugs using a **single broth microdilution plate**, alongside whole-genome sequencing. Its delamanid analysis alone covered **15,211 clinical strains** ([Islam 2026](https://doi.org/10.1002/hsr2.72481)), and it contributed more than 100 bedaquiline-resistant isolates to the global evidence base ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)).

Three design choices account for most of its value:

| Choice | Why it mattered |
| --- | --- |
| One standardised plate, one method | Minimum inhibitory concentrations comparable across countries, not just resistant-or-susceptible calls |
| Quantitative phenotype | Variants can be associated with a shift in concentration, not only with crossing a threshold |
| Open data | Anyone can re-analyse, and later catalogues and models were built on it |

The 2023 WHO mutation catalogue rests substantially on this kind of paired data. Without it, there is nothing to curate.

```media
{"items": [{"kind": "image", "src": "media/cryptic-data-flow.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9363010/", "title": "How CRyPTIC paired sequencing with the MIC of the same isolate", "note": "The left branch is sequencing, the right is the 96-well plate. Each plate was read in three independent ways: by a scientist, by software and by volunteers. Quality control removed 2,922 isolates and left 12,289.", "credit": "The CRyPTIC Consortium, PLoS Biol 2022;20:e3001721, Figure 1. CC BY 4.0.", "w": 1400, "h": 1301}]}
```

### Lesson one: a threshold throws information away

Phenotypic testing usually reports resistant or susceptible against a critical concentration. CRyPTIC reported the concentration itself. That distinction is what allows a variant to be recognised as causing a small shift in minimum inhibitory concentration, which matters for drugs where the critical concentration sits close to the wild-type distribution, and it is the basis for the epidemiological cut-off idea of lesson 05-03.

### Lesson two: heteroresistance is common and easily hidden

In the bedaquiline analysis, eligibility for earlier work had been limited by **excluding heteroresistant mutations present at a frequency below 75%**, which are common in *mmpR5* ([Nimmo 2024](https://doi.org/10.1016/S2666-5247%2823%2900317-8)). Mixed populations are not a rare curiosity; they are a routine feature of clinical samples, and a cut-off chosen for bioinformatic tidiness can remove exactly the isolates that would explain emerging resistance.

### Lesson three: the limits that remain

Even with data of this quality, the meta-analysis of open-access prediction tools names three methodological problems that persist ([Dewaele 2026](https://doi.org/10.1128/jcm.00321-26)):

- **Lineage bias.** Training sets are not representative of global lineage diversity, and specificity was lower in L1- and L2-dominant datasets than in L3- and L4-dominant ones, though the authors showed this effect was small and largely confounded by rifampicin resistance prevalence.
- **Data leakage.** Related isolates appearing in both training and test sets, which inflates apparent accuracy.
- **Selective sampling.** Collections enriched for resistance do not represent the patients a tool will be used on.

Its overall verdict is worth quoting carefully: current open-access tools achieve **clinically useful accuracy as rule-out tests** for rifampicin, isoniazid and fluoroquinolone resistance, while performance for second-line drugs is limited by data scarcity. "Rule-out" is the operative phrase: a predicted-susceptible result is trustworthy; a predicted-resistant result in a low-prevalence setting needs confirmation.

The machine learning review reaches the same place from the other direction, asking for external validation and prospective testing before deployment ([Areeya 2026](https://doi.org/10.1186/s12879-026-14318-y)).

### What this means for a new drug

For bedaquiline, pretomanid, linezolid and delamanid, the paired data simply do not exist at CRyPTIC scale yet. In the delamanid work, resistance in the CRyPTIC collection was found in 0.56% of isolates ([Islam 2026](https://doi.org/10.1002/hsr2.72481)), which is the other half of the problem: when resistance is rare, even 15,000 isolates yield few resistant ones to learn from.

That is why catalogues mark so many new-drug variants as uncertain, and why the honest answer for these drugs is still a phenotypic test.

### Reusing open data: what it buys, and where to be careful

The value of an open dataset lies in the analyses other people run on it. Two recent papers show both sides.

**The gain.** One group found the *embB* Q445R variant in 129 clinical isolates, then tested its effect experimentally: the variant raised the ethambutol minimum inhibitory concentration from 4 to 8 µg/mL, while D1024N changed nothing. The group then took that hypothesis to the CRyPTIC dataset of 10,523 isolates and reports that adding Q445R to the variant panel raised molecular diagnostic sensitivity from 88.21 to 90.66 percent, picked up 55 further resistant isolates, and that the variant did not co-occur with any *embB* mutation that WHO has confirmed as resistance-associated ([Yao et al 2026](https://doi.org/10.1007/s00284-026-05266-6)). No single laboratory holds 10,000 isolates of its own; open data makes testing at that scale possible.

**The caution.** Another group reanalysed CRyPTIC's rifampicin data and describes three data-preparation hazards they had to correct: rifampicin conflated with rifabutin in the drug codes, affecting 24.6 percent of the records they checked; isolates with no mutation record treated as confirmed wild type; and a cluster of records with biologically implausible per-gene mutation counts. After correction only 239 isolates had both a valid phenotype and mutation data, 0.53 percent of the rifampicin-phenotyped pool ([Vijayakumar et al 2026](https://doi.org/10.1177/15578100261508662)). The authors do not conclude that the dataset is wrong; they conclude that any reanalysis of a public resistance dataset needs a provenance check before the modelling starts.

Only the abstracts of these two papers have been read, so the figures should be checked against the full texts before being quoted onward. The point does not depend on the exact figures: **downloading a file is not the same as understanding it**. Before analysing, you need to know what each column means, what a blank value means, and what share of isolates actually carry both kinds of data the analysis requires.

## See it in practice

A catalogue lists a bedaquiline *mmpR5* variant as uncertain. A colleague suggests treating it as susceptible because it is not graded as resistant.

That reverses what uncertain means. The variant may be absent from the catalogue because it was filtered out as heteroresistant below the frequency cut-off, or because too few isolates carried it to reach a grading. Neither is evidence of susceptibility. The correct course is to report it as uncertain and request phenotypic testing.

## Take it away

- CRyPTIC paired whole genomes with standardised minimum inhibitory concentrations from 23 countries, 15,211 strains in its delamanid analysis, and released the data openly.
- Reporting the concentration rather than a resistant-or-susceptible call lets small shifts in minimum inhibitory concentration be attributed to variants.
- Heteroresistance below a 75% frequency cut-off was excluded from earlier bedaquiline analyses, and such mutations are common in *mmpR5*.
- Lineage bias, data leakage and selective sampling still limit how far prediction tools generalise.
- Current open-access tools are clinically useful as rule-out tests for rifampicin, isoniazid and fluoroquinolones, and limited by data scarcity for second-line drugs.
- Open data makes it possible to test a hypothesis across tens of thousands of isolates, which no single laboratory can do.
- Reanalysing public data needs a provenance check first, because drug codes, blank values and implausible records can all distort the result.

## Check yourself

```quiz
[
 {"q": "Why was reporting minimum inhibitory concentrations, rather than resistant-or-susceptible calls, so valuable?", "options": ["Measuring MICs is faster than calling resistance", "It shows small shifts that do not cross the threshold", "With MICs, the isolates no longer need sequencing", "WHO requires every study to report MICs in this way"], "answer": 1, "explain": "It matters most where the critical concentration sits close to the wild-type distribution."},
 {"q": "What was the consequence of excluding heteroresistant mutations below 75% frequency?", "options": ["Cleaner data, without losing any important information", "Loss of mmpR5 variants relevant to bedaquiline", "Higher sensitivity of the catalogue for every drug", "No effect, because mixed populations are very rare"], "answer": 1, "explain": "Mixed populations are routine in clinical samples, not a rare curiosity."},
 {"q": "Current open-access prediction tools are described as clinically useful rule-out tests. What does that imply?", "options": ["Positive and negative results can both be acted on", "Trust a susceptible result; confirm a resistant one if rare", "They can fully replace phenotypic susceptibility testing", "Trust only a resistant result; repeat every susceptible one"], "answer": 1, "explain": "Performance for second-line drugs remains limited by data scarcity."},
 {"q": "Resistance to delamanid was found in 0.56% of CRyPTIC isolates. Why is that a problem for prediction?", "options": ["Delamanid no longer works against most of the isolates", "There are too few resistant isolates to learn a rule from", "Such a low figure shows that the assay must have failed", "It shows that delamanid resistance is not possible"], "answer": 1, "explain": "This is why catalogues mark so many new-drug variants uncertain, and why a phenotypic test remains the honest answer."}
]
```

## Key terms

```flashcards
[
 {"front": "Broth microdilution plate", "back": "A standardised plate measuring minimum inhibitory concentrations for a panel of drugs at once. CRyPTIC used one method across 23 countries, making results comparable."},
 {"front": "Quantitative phenotype", "back": "Reporting the minimum inhibitory concentration itself rather than a resistant-or-susceptible call. Allows variants causing small shifts to be recognised."},
 {"front": "Heteroresistance cut-off", "back": "A frequency threshold below which mixed-population variants are discarded. Earlier bedaquiline analyses excluded variants below 75%, which are common in mmpR5."},
 {"front": "Data leakage", "back": "Related isolates appearing in both training and test sets, which inflates a model's apparent accuracy."},
 {"front": "Rule-out test", "back": "A test whose negative result can be trusted. Current genomic prediction tools are rule-out tests for rifampicin, isoniazid and fluoroquinolone resistance."}
]
```

## Further reading

- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Areeya HB et al. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y)
- Yao J et al. Integration of Molecular Simulations and Experimental Validation to Assess the Effects of Mycobacterium tuberculosis embB Q445R and D1024N Mutations on Ethambutol Resistance. *Curr Microbiol* 2026. [PMID 43217761](https://pubmed.ncbi.nlm.nih.gov/43217761/) · [DOI](https://doi.org/10.1007/s00284-026-05266-6) (abstract only read so far)
- Vijayakumar K et al. Exploiting RNA-Polymerase Fitness Costs in Rifampicin-Resistant Mycobacterium tuberculosis: A Real-World Genotype-Phenotype Mechanistic Study Using CRyPTIC Data. *OMICS* 2026. [PMID 43052226](https://pubmed.ncbi.nlm.nih.gov/43052226/) · [DOI](https://doi.org/10.1177/15578100261508662) (abstract only read so far)
