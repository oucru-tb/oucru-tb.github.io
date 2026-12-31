# Combining genomic and contact data

> Two datasets answering different halves of the question, usually filed in different buildings.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The laboratory sends a cluster. The field team sends a contact list. The two arrive separately, often weeks apart, and nobody is responsible for putting them together.

Genomic data and contact data answer different halves of the same question. Used separately, each misleads in a predictable way.

## The concept

### What each source contributes

| Source | Strength | Characteristic failure |
| --- | --- | --- |
| Genomic | shows which infections are related, excludes unrelated ones | silent on who met whom, and on direction |
| Contact | shows who met whom, and when | assumes that contact implies transmission |

A **genetic link with no contact** means either an unsampled intermediate, a contact nobody disclosed, or a shared setting neither patient thought to mention. A **contact with no genetic link** means the contact did not result in transmission, which is equally useful: it stops an investigation going further down that path.

### The four combinations, and what each one means

| | Genetic link | No genetic link |
| --- | --- | --- |
| **Contact known** | strongest evidence of transmission | contact did not transmit; look elsewhere |
| **No contact known** | missing link: unsampled case or undisclosed setting | unrelated infections |

Only the top-left cell supports a transmission claim, and even there direction remains open.

```media
{"items": [{"kind": "image", "src": "media/cluster-investigation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "Investigating one cluster with three kinds of data: genetic (A), contact (B) and time (C)", "note": "Panel A shows which isolates are close. Panel B shows who shared a home or a pub. Panel C shows who had symptoms and was infectious, and when. Patient P076 is central in all three, which is what makes the conclusion stronger.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 5. CC BY 4.0.", "w": 627, "h": 489}]}
```

### Testing the household assumption

The Lima cohort described in lesson 06-06 is the clearest worked example of combining the two. Index patients and their household contacts were followed for a year and their isolates sequenced; **109 of 175 pairs (62%) were genetically linked** at 12 SNPs or fewer. The accompanying systematic review of 22 studies spanned settings with incidence from 6.7 to 845 per 100,000 person-years and found linkage of 61% or more wherever incidence was at or below 250 per 100,000, with high-burden settings much more variable ([Huang 2026](https://doi.org/10.1093/ije/dyag042)).

The methodological point generalises: where contacts can also be infected in the community, assuming household transmission introduces misclassification, and that misclassification biases studies of preventive interventions toward the null, making real effects look smaller.

### Adding place

Location is the third data source, and it has been used increasingly. A scoping review found 142 studies between 1994 and 2024 combining pathogen genetics with location data, with genome sequencing largely replacing lower-resolution genotyping from 2020 ([Lan 2025](https://doi.org/10.1016/j.lanmic.2025.101094)). The questions those studies asked, listed in lesson 06-05, are a template for an investigation: where are the cases, are clusters spatially concentrated, what explains the concentration, and does spatial proximity track genetic similarity.

Where proximity and genetic similarity move together, a neighbourhood explanation is plausible. Where a cluster is genetically tight but spatially dispersed, the connection is more likely to be a social network, a workplace, a transport route or a health facility, and the contact investigation should be directed accordingly.

### Making it work in practice

- **Agree a protocol before the cluster appears.** Who is told, who interviews, what the thresholds are, and who holds the combined dataset.
- **Interview with the genomic result in hand.** A contact investigator told "these three are genetically linked" asks different questions than one working blind.
- **Record the settings, not only the names.** A shared bar, clinic waiting room or minibus route will not appear in a household contact list.
- **Protect identity.** Combined genomic, contact and location data on a rare strain can identify an individual, which is the privacy issue discussed in lesson 04-12.

### When the second data source is active screening

Contact data is not the only source that can be joined to genomic data. In the Brazilian study described in lesson 06-06, the second source was a systematic screening programme in the state's three largest prisons, where every incarcerated person was asked about symptoms with a standard questionnaire, had a chest X-ray and had sputum tested with Xpert MTB/RIF, whatever their symptoms ([da Silva et al 2026](https://doi.org/10.1016/j.lanmic.2026.101407)).

The design solves a specific problem. Relying on passively detected cases, the asymptomatic group barely appears in the data at all, because people without symptoms do not present for care. Any comparison between the two groups then carries a diagnostic bias. The authors therefore restricted the comparison to the 505 people found by active screening rather than using all 2,362 strains.

Joining the two sources also showed the relation between prison and community. Strains from incarcerated people and from the community were interspersed across the phylogeny instead of forming separate clades. Clustering was 83.8 percent among currently incarcerated people, 75.9 percent among those previously incarcerated and 71.1 percent among those never incarcerated. Incarceration history was a strong predictor of a strain's epidemic success, while symptom status was not.

## See it in practice

A cluster of five isolates, all within 4 SNPs, spans three districts. Contact investigation finds no links between the patients.

Spatial dispersal with genetic tightness points away from neighbourhood transmission. Ask what the five patients have in common that a household contact list would not record: the same employer, the same dialysis unit, the same prison at different times, the same commuting route. The genomic result has told you a connection exists; its job now is to tell the field team that it is worth looking for.

## Take it away

- Genomic data show which infections are related; contact data show who met whom. Neither answers the other's question.
- Four combinations of genetic link and known contact exist, and only one supports a transmission claim.
- In the Lima cohort, 62% of index-household contact pairs were genetically linked; assuming all of them were biases intervention studies toward the null.
- Linkage was 61% or more where incidence was at or below 250 per 100,000, and much more variable in high-burden settings.
- A genetically tight but spatially dispersed cluster points to a shared setting rather than a neighbourhood.
- Symptom-independent active screening is a second data source that makes comparisons possible where passive diagnosis would never generate the groups.

## Check yourself

```quiz
[
 {"q": "A genetic link exists but contact investigation finds no contact. What does that mean?", "options": ["The genetic result is wrong, as spread needs known contact", "There may be an unsampled case or an undisclosed contact", "The patients are unrelated, and the investigation can stop", "Direct transmission is proven, so nothing more is needed"], "answer": 1, "explain": "The genomic result tells the field team that a connection is worth looking for."},
 {"q": "Which combination supports a transmission claim?", "options": ["Known contact without a genetic link", "Genetic link with a known contact", "Neither contact nor genetic link", "Any genetic link, whatever the contact"], "answer": 1, "explain": "Even then, direction remains open: who infected whom is not shown by either source."},
 {"q": "A cluster is genetically tight but spans three districts with no household links. What should be looked for?", "options": ["Nothing, because three districts can only be a coincidence", "A shared setting, such as a workplace or a clinic", "A laboratory error, since clusters stay in one district", "A second round of sequencing of these same isolates"], "answer": 1, "explain": "Settings of this kind never appear in a household contact list, which is why they must be asked about directly."},
 {"q": "Why does assuming household transmission bias studies of preventive interventions?", "options": ["It makes the intervention's effect look larger than it is", "It counts community infections, which hides real effects", "It excludes too many of the households from the study", "It changes the sequencing results of the isolates"], "answer": 1, "explain": "Real effects then look smaller than they are. In the Lima cohort about four in ten pairs were not linked."}
]
```

## Key terms

```flashcards
[
 {"front": "Genetic link without contact", "back": "Related isolates in patients with no known contact. Indicates an unsampled case, an undisclosed contact, or a shared setting neither patient mentioned."},
 {"front": "Contact without genetic link", "back": "A known contact whose isolates are unrelated. Useful evidence that this contact did not transmit."},
 {"front": "Non-differential misclassification", "back": "Assuming transmission where it did not occur, in a way unrelated to exposure status. It biases intervention studies toward the null."},
 {"front": "Spatially dispersed cluster", "back": "A genetically tight cluster whose patients live far apart, pointing to a shared setting or social network rather than a neighbourhood."},
 {"front": "Combined dataset", "back": "Genomic, contact and location data held together. Powerful for investigation and capable of identifying individuals, so it needs a governance protocol."}
]
```

## Further reading

- Lan Y et al. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094)
- Huang CC et al. Quantifying within-household tuberculosis transmission: a systematic review and prospective cohort study. *Int J Epidemiol* 2026. [PMID 41964650](https://pubmed.ncbi.nlm.nih.gov/41964650/) · [DOI](https://doi.org/10.1093/ije/dyag042)
- da Silva KE et al. Comparison of phylogenetic metrics of transmission between symptomatic and asymptomatic tuberculosis in individuals who were incarcerated in Brazil in 2008-24: a retrospective genomic epidemiology study. *Lancet Microbe* 2026. [PMID 42276094](https://pubmed.ncbi.nlm.nih.gov/42276094/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101407) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13482504/)
