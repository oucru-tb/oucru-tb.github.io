# Spread of drug-resistant strains

> Whether resistance is made or caught decides what your programme should spend money on.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-05
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

If drug resistance arose mainly during treatment, improving adherence would solve it. If resistant strains spread between people, infection control and rapid diagnosis matter more.

The answer differs by setting, and genomics is the only way to tell them apart.

## The concept

### Acquired against primary resistance

**Acquired resistance** arises in a patient during treatment, through selection of resistant mutants under inadequate drug exposure. **Primary resistance** is present in the strain that infected the patient.

Genomics separates them. A treatment-naive patient with a resistance mutation has primary resistance by definition. Within a cluster, resistance mutations shared by every member and present on the ancestral branch arose once, before the cluster spread; resistance appearing in a single tip arose in that patient.

The practical consequence is a different response:

| Finding | Response |
| --- | --- |
| Acquired resistance | review regimen, dosing, adherence and drug quality |
| Primary resistance | find the source, investigate contacts, review infection control |

As compensatory mutations show (lesson 05-12), resistant strains need not be less fit, so primary resistance can dominate.

```media
{"items": [{"kind": "image", "src": "media/resistance-nodes-tips.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10714959/", "title": "Where isoniazid, rifampicin and streptomycin resistance mutations arose on the phylogeny", "note": "Blue dots are mutations on tips, seen in one isolate only, which fits resistance arising in that patient. Red dots are mutations on internal nodes, inherited by several isolates, which fits resistance that has been transmitted.", "credit": "Silcocks M et al., Microbiol Spectr 2023;11:e0256223, Figure 3. CC BY 4.0.", "w": 772, "h": 755}]}
```

### The Beijing lineage as a case study

A systematic review and meta-analysis of 356 genotyping studies published before the end of 2024 estimated a **global pooled Beijing lineage prevalence of 41% (95% CI 38 to 43)** ([Yang 2026](https://doi.org/10.1016/j.jgar.2026.09.010)). The authors themselves urge caution: heterogeneity was I² = 99.8% and publication bias was present, so the single global figure is close to meaningless on its own. The subgroup results carry the information:

| Subgroup | Prevalence |
| --- | --- |
| Western Pacific region | 63% |
| Eastern Mediterranean region | 6% |
| Whole-genome sequencing | 47% |
| Low-resolution genotyping | 31% |
| 2014 to 2018 | 48% |
| 2019 to 2024 | 42% |

Two of those rows matter more than the headline. **WHO region was the primary source of heterogeneity**, so Beijing prevalence is a statement about place. And **high-resolution genotyping reported 47% against 31% for low-resolution methods**, which means much of the older literature underestimated Beijing because of how it was measured, not because Beijing was rarer. The authors conclude that whole-genome sequencing should be the reference method.

The apparent decline from 48% to 42% after 2018 is attributed by the authors to possible COVID-19 disruptions, which is a hypothesis about data collection as much as about biology.

For Vietnam and the region, the 63% Western Pacific figure is the relevant one: Beijing is the majority of what circulates, so finding it in a patient says little by itself.

### Ancient and modern Beijing strains in Hanoi

The Beijing family is not uniform. In a cohort of 430 people with new pulmonary TB in Hanoi ([Hang 2015](https://doi.org/10.1016/j.tube.2015.02.040)), isoniazid and streptomycin resistance were more common with **ancient** Beijing strains. Recurrence after treatment was associated with **modern** Beijing strains, and the association held after adjusting for resistance. A sublineage can therefore carry more resistance without being the one linked to recurrence. Reporting simply "Beijing" hides this. The detailed figures and limits are in lesson 06-02.

### Why resistant strains spread

Three factors, in combination:

- **Fitness restored by compensation.** The transmission disadvantage is paid off (lesson 05-12).
- **Diagnostic delay.** Where drug susceptibility testing is slow or not done, a resistant patient spends months on a regimen that does not work while remaining infectious.
- **Gaps in the cascade.** A narrative review of drug-resistant TB as a priority pathogen identifies persisting gaps in diagnosis, drug susceptibility testing and treatment, notes that progress toward End TB targets was set back by lower detection during the COVID-19 pandemic, and highlights the substantial post-disease burden that drug-resistant TB leaves behind ([Yapa 2025](https://doi.org/10.1128/cmr.00064-25)).

Each gap lengthens the infectious period, and the infectious period is what drives transmission.

### When a single sublineage carries most of the resistance

The link between lineage and drug resistance is usually clearest at sublineage rather than lineage level. A study in eastern Ethiopia sequenced 257 archived strains collected between 2018 and 2020 from both pulmonary and extrapulmonary patients ([Abdela et al 2026](https://doi.org/10.1099/mgen.0.001902)). Lineage 4 accounted for 59.5 percent and lineage 3 for 30.7 percent, but sublineage L4.2.2.2 alone contributed disproportionately to the resistant strains: it was significantly associated with rifampicin and isoniazid resistance, and its multidrug-resistant strains fell within genomic clusters.

That pattern is the signature of transmission rather than of resistance acquired repeatedly and independently. At a 10 SNP threshold the study identified 39 clusters covering 48.6 percent of strains, with a recent transmission index of 33.5 percent. Resistance mutations were found in 19.8 percent of strains, including 3.5 percent multidrug-resistant tuberculosis.

The study also compared genome-based prediction with phenotypic drug susceptibility testing, and the agreement was uneven across drugs. For rifampicin and isoniazid, sensitivity was 100 percent and specificity 99.6 percent. For streptomycin, sensitivity fell to 27.8 percent. This is why resistance results inferred from the genome have to be read drug by drug, as lesson 05-09 sets out.

## See it in practice

A national survey finds that 70% of multidrug-resistant cases are in patients never treated for TB before.

That is a measurement of primary resistance, and it says the epidemic is driven by transmission rather than by treatment failure. The implied priorities are rapid universal drug susceptibility testing at diagnosis, infection control in health facilities and congregate settings, and contact investigation around resistant cases. Adherence support remains necessary for the patients already on treatment, but it is not what will change the trajectory of this epidemic.

## Take it away

- Acquired resistance arises during a patient's treatment; primary resistance was in the strain that infected them, and genomics distinguishes the two.
- The distinction determines the response: regimen and adherence against infection control and contact investigation.
- Pooled global Beijing prevalence was 41%, but with I² = 99.8% and publication bias the regional figures matter more: 63% in the Western Pacific against 6% in the Eastern Mediterranean.
- Whole-genome sequencing reported 47% Beijing against 31% by low-resolution methods, so older estimates were biased downward by method.
- Resistant strains spread because compensation restores fitness, diagnosis is delayed and the care cascade leaks, all of which lengthen the infectious period.
- Resistance often concentrates in one sublineage and within genomic clusters, the signature of transmission rather than of repeatedly acquired resistance.

## Check yourself

```quiz
[
 {"q": "A treatment-naive patient has a rifampicin resistance mutation. What does this show?", "options": ["Resistance acquired on treatment", "Primary resistance, by definition", "An error in the molecular test", "The result of poor adherence"], "answer": 1, "explain": "They were infected with a resistant strain. The response is contact investigation and infection control, not adherence support."},
 {"q": "Pooled global Beijing prevalence was 41% with I² = 99.8%. How should the figure be used?", "options": ["As the prevalence to expect in any country, even without data", "With caution, because regions differ so widely from each other", "As evidence that the Beijing lineage is slowly declining", "Not at all, because a high I² makes a meta-analysis invalid"], "answer": 1, "explain": "WHO region was the primary source of heterogeneity, and publication bias was present. It was 63% in the Western Pacific but only 6% in the Eastern Mediterranean."},
 {"q": "Whole-genome sequencing reported 47% Beijing against 31% for low-resolution methods. What follows?", "options": ["The Beijing lineage really is becoming more common", "Older estimates were too low because of the method", "Sequencing wrongly labels many other strains Beijing", "The two methods measure two different lineages"], "answer": 1, "explain": "The authors conclude that whole-genome sequencing should be treated as the reference method."},
 {"q": "A survey finds 70% of multidrug-resistant cases are in treatment-naive patients. What are the implied priorities?", "options": ["Adherence support first, since resistance follows default", "Rapid testing for every case, and control of transmission", "Longer regimens for all patients with susceptible disease", "Larger stocks of second-line drugs, and less new testing"], "answer": 1, "explain": "The epidemic is driven by transmission. Adherence support still matters for patients on treatment, but it will not change the trajectory. Control of transmission includes infection control and contact investigation."}
]
```

## Key terms

```flashcards
[
 {"front": "Acquired resistance", "back": "Resistance that arises in a patient during treatment, through selection of resistant mutants under inadequate drug exposure."},
 {"front": "Primary resistance", "back": "Resistance already present in the strain that infected the patient. A treatment-naive patient with a resistance mutation has primary resistance by definition."},
 {"front": "Ancestral branch", "back": "The part of a cluster's phylogeny before it spread. A resistance mutation there arose once and was transmitted; a mutation at a single tip arose in that patient."},
 {"front": "I²", "back": "A measure of heterogeneity between studies in a meta-analysis. At 99.8% a pooled estimate carries almost no information on its own."},
 {"front": "Infectious period", "back": "The time a patient remains able to transmit. Lengthened by diagnostic delay and by gaps in the care cascade, and the main driver of transmission."}
]
```

## Further reading

- Yang R et al. Global emergence and expansion of the Beijing lineage of Mycobacterium tuberculosis: A systematic review and meta-analysis. *J Glob Antimicrob Resist* 2026. [PMID 42815830](https://pubmed.ncbi.nlm.nih.gov/42815830/) · [DOI](https://doi.org/10.1016/j.jgar.2026.09.010)
- Yapa HM et al. Drug-resistant tuberculosis: a priority pathogen for enhanced public health research and practice. *Clin Microbiol Rev* 2025. [PMID 41186421](https://pubmed.ncbi.nlm.nih.gov/41186421/) · [DOI](https://doi.org/10.1128/cmr.00064-25)
- Abdela MG et al. Whole-genome sequencing-based genomic diversity, drug resistance and genomic clustering of Mycobacterium tuberculosis in eastern Ethiopia. *Microb Genom* 2026. [PMID 43147054](https://pubmed.ncbi.nlm.nih.gov/43147054/) · [DOI](https://doi.org/10.1099/mgen.0.001902) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13844042/)
