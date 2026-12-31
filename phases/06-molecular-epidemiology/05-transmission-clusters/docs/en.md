# Transmission clusters

> A cluster is a threshold, a time window and a catchment. None of them is in the bacteria.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two isolates are 3 SNPs apart. The surveillance system calls them a cluster. A cluster is then treated as evidence of recent transmission, and the number of clusters becomes a programme indicator.

Each step in that chain is a choice, and the choices are usually invisible in the final report.

## The concept

### What a cluster is, and what it is not

A **transmission cluster** is a group of isolates within a defined genetic distance of each other. Clustering is a property of a dataset and a threshold, not of the bacteria. Change the threshold, the sampling window or the geographical catchment, and the clusters change.

Three decisions define every cluster:

| Decision | Typical choice | Effect of changing it |
| --- | --- | --- |
| Threshold | 5 or 12 SNPs | lower is more specific, higher is more sensitive |
| Time window | 2 to 5 years | longer finds more clusters, including older links |
| Catchment | district, country | wider finds more links but dilutes local meaning |

The **clustered proportion**, the share of cases falling in any cluster, is often used as a proxy for recent transmission. It is heavily dependent on the sampling fraction: sequence half the cases and you miss half the links, so the clustered proportion falls even though transmission has not changed.

```media
{"items": [{"kind": "image", "src": "media/community-clusters.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "Eleven community transmission clusters drawn from SNP distances", "note": "Each blue circle is a group of patients with identical isolates. Numbers inside are the year of diagnosis counted from the first case. Each black dot is one SNP. Clusters 6 and 9 have very different shapes, though both are called clusters.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 4. CC BY 4.0.", "w": 624, "h": 573}]}
```

### Clusters in space

Sequencing alone gives relatedness but not location. A scoping review identified **142 studies published between 1994 and 2024** that combined pathogen genetics with location data, and found that genome sequencing has largely replaced lower-resolution genotyping since 2020 ([Lan 2025](https://doi.org/10.1016/j.lanmic.2025.101094)). The studies addressed four questions, which are a useful checklist for reading any such analysis:

1. How are cases and transmission clusters geographically distributed?
2. Do spatially concentrated clusters exist, and where?
3. Where concentration occurs, which host, pathogen or environmental factors contribute?
4. Is there a relationship between spatial proximity of cases and genetic similarity of their isolates?

Question 4 is the one that validates the whole approach. Where proximity and genetic similarity track each other, local transmission is the likely explanation; where they do not, the cluster may reflect a social network rather than a neighbourhood.

### Superspreading: why clusters are uneven

Transmission is not evenly distributed between people. Most secondary infections are attributable to a small proportion of individuals, a pattern known as **superspreading** ([Brown 2026](https://doi.org/10.1016/S1473-3099%2826%2900168-4)).

The historical evidence is striking. Studies in a purpose-built ward at the Baltimore Veterans Administration Hospital in the 1950s and 1960s exposed guinea pigs to air from patients' rooms and found that a small subset of patients caused the overwhelming majority of infections, while **most patients caused none**. One "remarkably infectious" patient with laryngeal tuberculosis infected 15 guinea pigs in a single month ([Brown 2026](https://doi.org/10.1016/S1473-3099%2826%2900168-4)).

The drivers are multifactorial: variation in individual infectiousness, differences in contact behaviour and networks, and the susceptibility of the people exposed. The authors propose the idea of **superspreading niches**, where an infectious individual meets a network of unusually susceptible contacts, as a focus for intervention.

Two consequences for reading cluster data:

- **A large cluster does not mean a long chain.** It may be one superspreading event, which is an entirely different problem for control.
- **Most cases generate no onward transmission**, so an isolate that sits alone on the tree is the common outcome, not a failure of surveillance.

### How uneven, in numbers

The review by [Brown 2026](https://doi.org/10.1016/s1473-3099%2826%2900168-4) collects studies that measured the unevenness directly.

| Data source | Result |
| --- | --- |
| Guinea pigs exposed to ward air, United States | 7 patients caused 35 of 48 culturable infections (73%) |
| Guinea pigs, follow-on study in the United States | 53 of 61 patients (87%) caused no infection; one patient caused 14 |
| Ultra-deep sequencing of one large outbreak | 2 patients linked to 36 of 48 secondary cases (about 75%) |
| Contact investigation | about 10% of source cases caused about 75% of infections |
| Cluster size distributions across many outbreaks | 2 to 31% of source cases caused 80% of transmission |

The range of 2 to 31% is wide partly because each method measures something different. Contact investigation counts people **infected**. Genomic clustering counts only people who **became ill**, so it reflects both the infectiousness of the source and the susceptibility of contacts.

### Biases to remember when inferring superspreading from clusters

- **Detection bias.** Large clusters are more likely to be found and to be investigated thoroughly.
- **Missing data.** In high-burden settings it is rare to sequence every case in a transmission network.
- **Little variation.** Isolates within an outbreak are often nearly identical, so it is hard to tell who infected whom.
- **Infected people who are not ill are missed.** They have no isolate to sequence.

### Why most transmission happens outside the household

In high-burden settings most genomically linked cases have no known close contact. Mathematical models offer one explanation, **contact saturation**. A patient quickly infects the people they live with, and further exposure at home adds no new infections. A person who is highly infectious, infectious for longer and has a wide contact network goes on to infect many people outside the household. This may help to explain why large trials of household contact screening have not shown a substantial epidemiological effect.

It is not yet possible to predict reliably who is a superspreader. A patient with cavities and high-grade smear positivity may still cause few infections if their network is small or their contacts are not susceptible.

### Why a cluster is a hypothesis

Two isolates close together are consistent with direct transmission, with transmission through an unsampled intermediate, or with both patients having been infected from the same source years earlier. Genomics ranks these possibilities; it does not choose between them. That is the subject of lesson 06-06.

## See it in practice

A programme reports that its clustered proportion fell from 42% to 28% after a new intervention.

Before crediting the intervention, ask what changed in the method. Did the sampling fraction fall, perhaps because fewer cultures were available? Did the time window shorten? Did the threshold change? Any of the three produces that drop with no change in transmission at all. If none did, the finding is worth taking seriously, and the spatial analyses in the review give a way to check whether the remaining clusters are where the intervention was not delivered.

## Take it away

- A cluster is defined by a threshold, a time window and a catchment, all of which are choices.
- The clustered proportion depends strongly on the sampling fraction, so it is not comparable between programmes that sequence different shares of cases.
- 142 studies between 1994 and 2024 combined genetics with location, and sequencing replaced lower-resolution genotyping from 2020.
- Superspreading means most secondary infections come from few people, and most people infect nobody; a large cluster may be one event, not a chain.
- A cluster is a hypothesis about transmission, not a demonstration of it.
- Depending on the method, 2 to 31% of source cases cause 80% of transmission; genomic clusters miss people who are infected but not ill.

## Check yourself

```quiz
[
 {"q": "A programme's clustered proportion falls from 42% to 28%. What should be checked first?", "options": ["Whether transmission in the community really fell", "Whether sampling, time window or threshold changed", "Whether the laboratory changed its reagent supplier", "Whether a larger share of patients were cured"], "answer": 1, "explain": "Any of the three produces that drop with no change in transmission."},
 {"q": "What did the Baltimore guinea pig studies show?", "options": ["All patients were equally likely to infect others", "A few patients caused the great majority of infections", "Air filtration prevented every single transmission", "Guinea pigs did not get TB despite long exposure"], "answer": 1, "explain": "One patient with laryngeal tuberculosis infected 15 guinea pigs in a single month."},
 {"q": "A cluster of 20 isolates is found. What does superspreading imply about interpreting it?", "options": ["It must be a long chain over many generations", "It may be one superspreading event, not a chain", "It is only an artefact of how samples were chosen", "It proves that local treatment quality was poor"], "answer": 1, "explain": "Chain and single event call for different interventions: contact tracing of one index case against sustained local transmission."},
 {"q": "Which question validates combining genetics with location data?", "options": ["Whether the number of cases in the area rises each year", "Whether cases that live close have similar isolates", "Whether the number of clusters exceeds what was expected", "Whether the main lineage matches neighbouring countries"], "answer": 1, "explain": "Where the two track each other, local transmission is likely; where they do not, the cluster may follow a social network."}
]
```

## Key terms

```flashcards
[
 {"front": "Transmission cluster", "back": "A group of isolates within a defined genetic distance. A property of the dataset and the threshold, not of the bacteria."},
 {"front": "Clustered proportion", "back": "The share of cases falling in any cluster, used as a proxy for recent transmission. Strongly dependent on the sampling fraction."},
 {"front": "Sampling fraction", "back": "The proportion of cases sequenced. Sequence half the cases and you miss half the links, which lowers the clustered proportion without any change in transmission."},
 {"front": "Superspreading", "back": "Most secondary infections being attributable to a small proportion of infectious individuals, while most individuals infect nobody."},
 {"front": "Superspreading niche", "back": "A setting where an infectious individual meets a network of unusually susceptible contacts; proposed as a focus for targeted intervention."}
]
```

## Further reading

- Lan Y et al. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094)
- Brown TS et al. Understanding and exploiting superspreading to disrupt Mycobacterium tuberculosis transmission. *Lancet Infect Dis* 2026. [PMID 42134384](https://pubmed.ncbi.nlm.nih.gov/42134384/) · [DOI](https://doi.org/10.1016/S1473-3099%2826%2900168-4)
