# What genomics can and cannot prove

> Strong at excluding a link, weak at establishing one, and silent about direction.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-05
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

"Whole-genome sequencing proved that patient A infected patient B." That sentence appears in papers, in press releases and occasionally in court. It is almost always stronger than the data allow.

Genomics is very good at excluding links and only moderately good at establishing them. This lesson is about where the line sits.

## The concept

### What genomics can do well

- **Exclude transmission.** Two isolates 300 SNPs apart were not part of the same recent chain. This is a strong negative, and it is the most reliable thing sequencing provides.
- **Rank hypotheses.** Given several candidate sources, the genetically closest is the most likely, other things being equal.
- **Distinguish relapse from reinfection.** Isolates from the same patient at two time points that differ by many SNPs indicate a new infection, not a return of the old one.
- **Detect laboratory cross-contamination.** An unexpected identical match between isolates processed on the same day is a laboratory event until proved otherwise.
- **Show that a cluster exists at all**, which is the starting point for an investigation.

### What genomics cannot do

- **Prove direction.** If A and B carry identical isolates, A may have infected B, B may have infected A, or both may have been infected by C.
- **Exclude an unsampled intermediate.** In a setting where a minority of cases are sequenced, an apparently direct link usually has unsampled people in between.
- **Date an infection precisely.** The molecular clock is slow and variable, so SNP distances give wide intervals, not dates.
- **Replace epidemiology.** A genetic link with no plausible contact is a hypothesis in need of an explanation, not a finding.

A comparative review of transmission inference in tuberculous and non-tuberculous mycobacteria makes the methodological point directly: much of the field has relied on what the authors call canonical fact, assumptions carried forward without testing, rather than explicit hypothesis testing, and ecological and evolutionary concepts have not been widely applied to these organisms in their natural habitats ([Guégan 2025](https://doi.org/10.1128/cmr.00228-24)). Read "WGS proved transmission" as a claim that has usually not been tested against alternatives.

### The household assumption, tested

Household contact studies assume that a contact who develops TB was infected by the household index patient. A prospective cohort in Lima, Peru sequenced isolates from index patients and their household contacts and found that **109 of 175 index-contact pairs (62%) were within-household transmission** at a threshold of 12 SNPs or fewer ([Huang 2026](https://doi.org/10.1093/ije/dyag042)). The accompanying systematic review of 22 studies, in settings with TB incidence from 6.7 to 845 per 100,000 person-years, found that settings with incidence at or below 250 per 100,000 consistently reported linkage proportions of 61% or more, while high-burden settings were much more variable.

So roughly four in ten household pairs in that Lima cohort were not linked: those contacts were infected in the community. In lower-burden settings the household assumption holds reasonably well; in high-burden settings its contribution is unclear. Studies that assume household transmission without checking will misclassify outcomes, and that misclassification biases results.

```media
{"items": [{"kind": "image", "src": "media/household-pairs-vietnam.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13830128/", "title": "SNP distances between 30 pairs of isolates from patients and household contacts in Viet Nam", "note": "Red: 16 pairs (53%) differ by more than 12 SNPs, which rules out household transmission. Green: 12 pairs (40%) differ by fewer than 6 SNPs, which fits household transmission. The number of pairs is small and covers only households of people with rifampicin-resistant TB.", "credit": "Solomon OE et al., Sci Rep 2026;16:41088, Figure 3. CC BY 4.0.", "w": 915, "h": 1015}]}
```

### Relapse against reinfection, and the effect of follow-up

Recurrent TB may be relapse of the original strain or reinfection with a new one. Genotyping separates them, but the answer depends on how long patients are followed. A systematic review and meta-analysis found that with **less than 2 years of follow-up the pooled reinfection proportion was 22%, rising to 34% (95% CI 26 to 42) when follow-up was at least 2 years**, with an adjusted odds ratio of 1.94 ([Zhou 2026](https://doi.org/10.3390/pathogens15111115)). Shorter follow-up was associated with an observed reinfection proportion nearly 12 percentage points lower.

The same review notes that current sequencing-based research is concentrated in Asia (50%, with China alone 36%) and lacks data from the Americas, so the pooled figures carry the geography of the studies that produced them.

### When a negative conclusion is solid enough

Genomics is strong at negative conclusions, but a negative conclusion is solid only when several independent measures support it. A study in the state of Mato Grosso do Sul, Brazil, shows how this is done. The team sequenced 2,362 lineage 4 strains collected between 2008 and 2024, of which 505 came from incarcerated people found through symptom-independent active screening ([da Silva et al 2026](https://doi.org/10.1016/j.lanmic.2026.101407)).

The question was whether people with asymptomatic tuberculosis transmit less than those with symptoms. The team answered with four different measures: the proportion in a genomic cluster at a 12 SNP threshold, time-scaled haplotypic density, the local branching index, and the number of secondary infections inferred from Bayesian transmission trees. None showed a statistically significant difference: clustering was 76.9 percent in the symptomatic group and 85.5 percent in the asymptomatic group, and the median number of secondary infections was 0.37 against 0.44. The result held when the threshold was tightened to 6 SNPs.

The agreement between four measures resting on different assumptions is what makes the conclusion credible. Even so, the authors state the limits: only 53.1 percent of notified cases over the period had a sequenced strain, and asymptomatic people had lower bacterial loads, so they are more easily missed by culture.

## See it in practice

Two patients in one ward have isolates 0 SNPs apart. The infection control team asks for confirmation that transmission occurred on the ward.

What can be said: the isolates are indistinguishable, which is consistent with a direct epidemiological link, and inconsistent with the two infections being unrelated. What cannot be said: who infected whom, whether it happened on this ward or before admission, or whether a third person was the source. Before anything else, check the dates the two specimens were processed in the laboratory; cross-contamination produces exactly this result and is the one alternative that sequencing itself can help exclude.

## Take it away

- Genomics excludes transmission strongly and establishes it only weakly.
- It cannot give direction, cannot exclude unsampled intermediates and cannot date an infection precisely.
- In a Lima cohort, 62% of index-household contact pairs were genetically linked; in settings with incidence at or below 250 per 100,000 linkage was consistently 61% or more, while high-burden settings varied widely.
- Pooled reinfection in recurrent TB was 22% with under 2 years of follow-up and 34% with 2 years or more.
- Sequencing-based transmission research is concentrated in Asia and thin in the Americas, so pooled estimates carry that geography.
- A negative conclusion holds when several independent measures agree, and the share of cases sequenced must still be stated.

## Check yourself

```quiz
[
 {"q": "Two isolates are 0 SNPs apart. What can be concluded?", "options": ["Patient A infected patient B at some recent point in time", "A link is possible, but direction and timing are unknown", "They are unrelated, since linked strains differ by some SNPs", "Both patients relapsed from an earlier episode of disease"], "answer": 1, "explain": "Check laboratory processing dates too: cross-contamination produces this exact result."},
 {"q": "What is the strongest thing sequencing contributes to a transmission investigation?", "options": ["Proving who infected whom in a cluster", "Excluding links between distant isolates", "Finding the exact date of infection", "Replacing the tracing of contacts"], "answer": 1, "explain": "A negative is reliable; a positive ranks hypotheses rather than settling them."},
 {"q": "Pooled reinfection in recurrent TB was 22% with under 2 years of follow-up and 34% with 2 years or more. What does this show?", "options": ["Reinfection is rare everywhere, whatever the burden", "Short follow-up underestimates how common reinfection is", "Relapse rises with time, whereas reinfection falls", "Studies with short follow-up misclassified all outcomes"], "answer": 1, "explain": "Reinfection accumulates over time, so a 1-year study sees fewer events. The adjusted odds ratio was 1.94."},
 {"q": "In the Lima cohort, 62% of index-household contact pairs were genetically linked. What follows?", "options": ["All the household contacts were infected at home", "About four in ten were probably infected elsewhere", "Household transmission hardly ever takes place", "Sequencing was unreliable, as it should show 100%"], "answer": 1, "explain": "In settings with incidence at or below 250 per 100,000 linkage was consistently 61% or more; high-burden settings varied widely."}
]
```

## Key terms

```flashcards
[
 {"front": "Unsampled intermediate", "back": "A person in a transmission chain whose isolate was not sequenced. Where sampling is incomplete, an apparently direct link usually has people in between."},
 {"front": "Relapse against reinfection", "back": "Recurrent TB caused by the original strain or by a new one. Sequencing distinguishes them, and the measured proportion depends on how long patients are followed."},
 {"front": "Household transmission assumption", "back": "The assumption that a household contact who develops TB was infected by the index patient. It held for 62% of pairs in a Lima cohort."},
 {"front": "Cross-contamination", "back": "Laboratory transfer of bacteria between specimens, which produces identical isolates with no epidemiological link. Always check processing dates for an unexpected perfect match."},
 {"front": "Canonical fact", "back": "An assumption carried forward in a field without being tested against alternatives. Transmission inference in mycobacteria has relied on several."}
]
```

## Further reading

- Zhou S et al. Impact of Follow-Up Duration and Geographical Distribution of Whole-Genome Sequencing Studies on Estimates of Exogenous Reinfection in Recurrent Tuberculosis: A Systematic Review and Meta-Analysis. *Pathogens* 2026. [PMID 43093020](https://pubmed.ncbi.nlm.nih.gov/43093020/) · [DOI](https://doi.org/10.3390/pathogens15111115)
- Guégan J-F et al. Canonical fact versus hypothesis testing to decipher transmission of non-tuberculous and tuberculous mycobacteria: a comparative review. *Clin Microbiol Rev* 2025. [PMID 41051210](https://pubmed.ncbi.nlm.nih.gov/41051210/) · [DOI](https://doi.org/10.1128/cmr.00228-24)
- Huang CC et al. Quantifying within-household tuberculosis transmission: a systematic review and prospective cohort study. *Int J Epidemiol* 2026. [PMID 41964650](https://pubmed.ncbi.nlm.nih.gov/41964650/) · [DOI](https://doi.org/10.1093/ije/dyag042)
- da Silva KE et al. Comparison of phylogenetic metrics of transmission between symptomatic and asymptomatic tuberculosis in individuals who were incarcerated in Brazil in 2008-24: a retrospective genomic epidemiology study. *Lancet Microbe* 2026. [PMID 42276094](https://pubmed.ncbi.nlm.nih.gov/42276094/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101407) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482504/)
