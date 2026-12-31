# Phylodynamics in plain words

> Turning genetic distance into dates, and reporting the uncertainty that comes with them.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-04
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A phylogeny shows which isolates are related, and a cluster definition shows which are close. Neither tells you when the common ancestor lived, how long an epidemic has been growing, or whether a cluster is expanding or dying out.

Those are questions about time, and answering them requires one extra assumption: that mutations accumulate at a roughly known rate.

## The concept

### The molecular clock

If mutations accumulate steadily, then the number of differences between two genomes is a measure of the time since they diverged. Calibrating that measure is the whole of phylodynamics.

A systematic review and meta-analysis of 27 studies, registered as PROSPERO CRD42024595161, estimated the pooled rate at **0.63 SNPs per genome per year (95% CI 0.51 to 0.75)**, with substantial heterogeneity (I² = 92.7%, p < 0.001) and a 95% prediction interval of 0.04 to 1.22 ([Wang 2025](https://doi.org/10.3389/fmicb.2025.1591792)). Three findings from that review matter in practice:

| Finding | Value |
| --- | --- |
| Clinical strains | 0.55 SNPs per year (95% CI 0.45 to 0.65) |
| Model strains | 1.14 SNPs per year (95% CI 0.68 to 1.60) |
| Transmission against reactivation | no significant difference (p = 0.497) |

The difference between clinical and model strains was significant on meta-regression (p = 0.006), so laboratory passage and macaque or mouse work give higher rates than clinical isolates do. **Use the clinical figure for clinical questions.**

The authors' conclusion is the usable one: the rate in clinical strains is **below 1 SNP per genome per year**. That is the number behind the 12-SNP and 5-SNP thresholds of lesson 06-05: at roughly half a SNP a year, 12 SNPs is on the order of two decades of divergence and 5 SNPs on the order of a decade, including the time spent latent in both patients.

```media
{"items": [{"kind": "image", "src": "media/clock-rates.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6759198/", "title": "Estimated molecular clock rates for different lineages and data sets of M. tuberculosis", "note": "Each point is an estimate and the vertical bar is its 95% interval. The y axis is logarithmic. Many bars are long and estimates differ between lineages, so SNPs should not be converted to years with one fixed number.", "credit": "Menardo F et al., PLoS Pathog 2019;15:e1008067, Figure 2. CC BY 4.0.", "w": 1400, "h": 1078}]}
```

### What the prediction interval means

The 95% prediction interval of 0.04 to 1.22 is wider than the confidence interval, and it is the one to quote when applying the rate to a new outbreak. The confidence interval says where the average rate lies; the prediction interval says what rate the next study might find. With heterogeneity at I² = 92.7%, a single cluster can plausibly be evolving two or three times faster or slower than the pooled estimate.

The practical consequence: **a date estimated from a molecular clock carries wide uncertainty, and reporting it without that uncertainty is misleading.**

### What phylodynamics adds

With a calibrated clock, a dated phylogeny supports inferences the tree alone does not:

- **Time of the most recent common ancestor.** When did this cluster begin? A cluster whose ancestor dates to the 1990s is a long-established lineage; one dating to three years ago is an active outbreak.
- **Population size over time.** Whether the number of infections carrying this lineage has been growing, flat or shrinking.
- **Effective reproduction number.** Estimated from how the tree branches, which can be compared with the number from case notifications.
- **Importation against local transmission.** Whether the lineage arrived recently from elsewhere or has been circulating locally for decades.

```media
{"items": [{"kind": "image", "src": "media/effective-population-size.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12804184/", "title": "Effective population size of M. tuberculosis lineages in Botswana, estimated over time", "note": "Each line is a lineage, the shading is uncertainty, and the y axis is logarithmic. A rising line suggests that the lineage was spreading. Uncertainty is very wide in the distant past. The HIV milestones coincide in time; the plot alone does not prove cause.", "credit": "Wang Q et al., Sci Rep 2025;16:1813, Figure 2. CC BY 4.0.", "w": 669, "h": 367}]}
```

### The main limitation

Reactivation. If mutations accumulate at the same rate in latent as in active infection, which the review found no evidence against (the reactivation comparison gave p = 0.497), then a long latent period adds SNPs without any transmission occurring. A patient who reactivates after fifteen years will differ from their original source by roughly 8 SNPs, enough to fall outside a 5-SNP cluster definition despite being a genuine, if old, transmission link. This is the same bias that makes clusters look smaller in low-incidence settings.

Sampling is the other limitation: a phylogeny of 30% of cases dates the ancestor of what was sampled, not of the epidemic.

### Using a model to validate the SNP threshold itself

The 5 SNP and 12 SNP thresholds were originally set from contact investigation data: people looked at how far apart the strains of two patients with a known contact were. That approach inherits every limitation of contact investigation, including recall bias and differing levels of detail between programmes.

A Dutch team used phylodynamics as an alternative reference. They analysed 2,008 genomes collected nationally between 2015 and 2019, split them into genetic clusters within a 20 SNP range, then used the phybreak model to infer transmission events from sequences and sampling dates. The result was 79 clusters with a median size of 4 strains. A 4 SNP threshold captured 98 percent of the inferred transmission events while discarding pairs with no transmission link; beyond 12 SNPs transmission was effectively excluded ([Van der Roest et al 2025](https://doi.org/10.1038/s41598-025-94646-2)).

The methodological point worth noting is the choice of model. TransPhylo links every observed case into a single transmission tree and assumes that all cases, observed and unobserved, share the same time-to-detection and generation time distributions. That assumption does not fit settings where many patients were infected in another country. phybreak instead assumes a source population of unobserved cases that can give rise to several smaller transmission trees. Which model is chosen is not a technical detail: it decides which results count as plausible.

## See it in practice

A dated phylogeny puts the common ancestor of a 20-isolate cluster at 2009, with a 95% credible interval from 2004 to 2014.

The width of that interval is the honest part of the answer. Reported as "this cluster began in 2009", the estimate implies a precision the data do not support. Reported with its interval, it still answers the operational question: the cluster is at least a decade old, so it is not a recent introduction and the control question is why local transmission has continued for that long.

## Take it away

- A molecular clock converts genetic distance into time, and is what lets a phylogeny answer questions about dates and growth.
- The pooled rate across 27 studies was 0.63 SNPs per genome per year, but clinical strains gave 0.55 and model strains 1.14, so use the clinical figure.
- The clinical rate is below 1 SNP per genome per year, which is the basis for the 12-SNP and 5-SNP cluster thresholds.
- Heterogeneity was I² = 92.7% and the prediction interval ran from 0.04 to 1.22, so clock-based dates carry wide uncertainty that must be reported.
- Long latency adds SNPs without transmission, so reactivated cases fall outside tight cluster definitions despite being genuine links.
- Phylodynamics can validate the SNP thresholds themselves, in place of contact investigation data; the model's assumptions decide the result.

## Check yourself

```quiz
[
 {"q": "Which mutation rate should be used when dating a cluster of clinical isolates?", "options": ["The pooled rate of 0.63 SNPs per year", "The clinical-strain rate of 0.55 per year", "The model-strain rate of 1.14 per year", "Any rate, because they do not differ"], "answer": 1, "explain": "Clinical and model strains differed significantly on meta-regression (p = 0.006). Use the figure that matches the material."},
 {"q": "Heterogeneity was I² = 92.7% and the prediction interval ran from 0.04 to 1.22. What follows for a new outbreak?", "options": ["The pooled rate applies exactly to any new cluster", "Dates derived from the clock carry wide uncertainty", "The molecular clock cannot be used for TB at all", "The studies that were pooled were all of poor quality"], "answer": 1, "explain": "The interval must be reported with the date; a bare year implies a precision the data do not support."},
 {"q": "Why does long latency make a genuine transmission link fall outside a 5-SNP cluster definition?", "options": ["Bacteria stop mutating completely during latent infection", "Mutations keep accumulating through years of latency", "Laboratories often misread sequences from old strains", "Latent bacteria become another lineage on reactivation"], "answer": 1, "explain": "The review found no significant difference in rate between transmission and reactivation (p = 0.497). A case reactivating after fifteen years may differ by about 8 SNPs."},
 {"q": "A phylogeny built from 30% of notified cases dates a cluster's ancestor to 2009. What does that date describe?", "options": ["The moment the epidemic began in the community", "The common ancestor of the sampled isolates only", "The date on which the first case was notified", "The year this strain first appeared in the world"], "answer": 1, "explain": "Sampling limits every phylodynamic inference: the tree knows only what was sequenced. That ancestor may be younger than the epidemic itself."}
]
```

## Key terms

```flashcards
[
 {"front": "Molecular clock", "back": "The assumption that mutations accumulate at a roughly steady rate, which converts genetic distance into elapsed time. In clinical M. tuberculosis the rate is below 1 SNP per genome per year."},
 {"front": "Prediction interval", "back": "The range in which the next study's estimate is expected to fall. Wider than the confidence interval, and the one to quote when applying a pooled rate to a new outbreak."},
 {"front": "Time of the most recent common ancestor", "back": "The estimated date at which the sampled isolates last shared an ancestor. Distinguishes a long-established lineage from an active outbreak."},
 {"front": "Effective reproduction number from a tree", "back": "The average number of secondary infections, estimated from the branching pattern of a dated phylogeny rather than from case notifications."},
 {"front": "Latency bias", "back": "SNPs accumulating during latent infection without transmission, so a reactivated case falls outside a tight cluster definition despite a genuine link to its source."}
]
```

## Further reading

- Wang JL et al. Clinical Mycobacterium tuberculosis isolates exhibit a molecular clock rate below 1 SNP per genome per year. *Front Microbiol* 2025. [PMID 40584032](https://pubmed.ncbi.nlm.nih.gov/40584032/) · [DOI](https://doi.org/10.3389/fmicb.2025.1591792)
- Van der Roest BR et al. Phylodynamic assessment of SNP distances from whole genome sequencing for determining Mycobacterium tuberculosis transmission. *Sci Rep* 2025. [PMID 40155671](https://pubmed.ncbi.nlm.nih.gov/40155671/) · [DOI](https://doi.org/10.1038/s41598-025-94646-2) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11953417/)
