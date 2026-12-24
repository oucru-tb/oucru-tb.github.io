# Pharmacokinetics and drug monitoring

> The dose is not the exposure, and it is the exposure that cures.

**Phase:** 13 Treatment and care
**Type:** Bench
**Prerequisites:** 13-08
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two people take the same dose of the same drug and end up with concentrations that differ three-fold. One is cured; the other fails and their strain acquires resistance. The dose was not wrong; the exposure was.

Pharmacokinetics is how the dose becomes a concentration. Pharmacodynamics is how the concentration becomes killing. TB treatment is unusually sensitive to both, because the drugs have to reach bacteria inside a necrotic, poorly vascularised lesion.

## The concept

### The exposure that matters for each drug

Different drugs kill according to different parts of the concentration curve:

- **Rifampicin and the fluoroquinolones** are driven by **AUC/MIC**: total exposure relative to how resistant the organism is. For rifampicin, higher exposure gives faster killing, which is the basis of the high-dose rifampicin trials and of the rifapentine regimen.
- **Isoniazid** is driven by **Cmax/MIC** for early bactericidal activity.
- **Linezolid** toxicity tracks trough concentration and duration, which is why dose reduction rather than stopping often works.

The MIC is the other half of every one of these ratios. A strain with a borderline MIC is not resistant, but it needs more drug to be killed.

### Why exposures vary so much

- **NAT2 acetylator status.** Isoniazid is cleared by N-acetyltransferase 2. Fast acetylators have substantially lower exposure than slow acetylators at the same dose. Fast acetylator genotypes are common in several Asian populations.
- **Malabsorption.** HIV enteropathy, uncontrolled diabetes, diarrhoea, and short bowel.
- **Weight and body composition.** Dosing by weight band is a blunt instrument at the extremes.
- **Drug interactions.** Rifampicin induces CYP3A4 and reduces exposure to many co-administered drugs, including bedaquiline, some antiretrovirals, hormonal contraceptives and anticoagulants. This runs in both directions.
- **Food.** Rifampicin absorption falls with food; rifapentine absorption rises with it.

```media
{"items": [{"kind": "image", "src": "media/child-drug-exposure-by-weight.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9155615/", "title": "Exposure to four first-line drugs in children, by weight band", "note": "Red dashed lines are adult reference values. Children within one weight band differ widely. The lightest group, 4 to 7.9 kg, has low rifampicin and pyrazinamide exposure; ethambutol is below the reference in almost every band.", "credit": "Chabala C et al., Clin Infect Dis 2022;74:1767-1775, Figure 1. CC BY 4.0.", "w": 728, "h": 599}]}
```

### What therapeutic drug monitoring is for

TDM measures the person's actual concentration and lets you adjust the dose. It is not routine. Use it when:

- treatment is failing or culture conversion is slow, and adherence looks genuine;
- the person has diabetes, HIV with advanced disease, or a malabsorption syndrome;
- renal or hepatic impairment complicates dosing;
- a drug with narrow margins, such as linezolid, is causing toxicity;
- there is a complicated interacting regimen.

Practically, a limited sampling strategy — typically concentrations at 2 and 6 hours after the dose — gives a workable estimate of peak and of whether absorption is delayed rather than reduced.

### Dosing isoniazid by *NAT2* genotype

The two metaboliser groups differ widely ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)):

| | Rapid metabolisers | Slow metabolisers |
| --- | --- | --- |
| Median half-life | about 1.2 hours | about 3.3 hours |
| AUC over 24 hours | 19.5 µg·h/mL | 40.4 µg·h/mL |
| Main risk | Microbiological failure and acquired resistance, each about twofold higher | Liver injury, odds ratio about 3 |

A randomised trial in Japan with 172 patients tested dosing by genotype: 7.5 mg/kg for rapid, 5 mg/kg for intermediate and 2.5 mg/kg for slow metabolisers. Among slow metabolisers none had liver injury, against 77.8% on the standard dose. Among rapid metabolisers, early failure at week 8 was 15% against 39.5%.

The result is promising, but only 16 participants were slow metabolisers, so the estimate is uncertain. No international pharmacogenetic guideline yet gives isoniazid doses by *NAT2*.

### Does drug monitoring improve outcomes?

[Noeriman 2026](https://doi.org/10.1007/s40262-025-01609-x) reviewed 31 studies, 29 published and 2 protocols. They found no published trial of implementing therapeutic drug monitoring.

| Outcome | Monitored | Not monitored |
| --- | --- | --- |
| Mean time to culture conversion | 34 days | 49 days |
| Mean treatment duration | 32 weeks | 36 weeks |
| Treatment success | 95% | 93%, not a significant difference |

These three figures come from **one** retrospective study of 170 people with TB and diabetes. Two other studies found longer conversion or longer treatment in the monitored group. Selection bias may explain this: clinicians tend to measure concentrations in people who respond slowly or have other illnesses.

### The limits

TDM targets in TB are derived mostly from observational work and pharmacokinetic modelling, not from randomised trials showing that dose adjustment improves cure. Do not treat a target range as a law. Use TDM to find the person whose concentration is far outside what you expected, and act on that.

### Ethambutol: a complete worked example of dose, exposure and outcome

Ethambutol has been in use for over 50 years, yet until recently lacked pharmacokinetic data from large populations. Study 31/A5349 sampled every drug in the regimen, allowing a model built on 1,493 participants and 3,077 plasma samples ([Alkhafaji et al. 2026](https://doi.org/10.1093/infdis/jiag431)).

Three factors increased clearance, meaning lower exposure at the same dose: **diabetes** (13.1% higher clearance), **higher body weight** and **higher creatinine clearance**. This is a concrete instance of what this reading says above: comorbidity and renal function shift exposure in predictable directions.

The relationship with outcomes runs in two opposite directions:

- **Efficacy.** Lower exposure was associated with earlier and more frequent TB-related unfavourable outcomes. The exposure estimated to reach a 95% durable cure rate was 8.88 µg·h/mL in the 6-month control regimen, but 25.6 µg·h/mL in the 4-month rifapentine regimen.
- **Toxicity.** Each 5 µg·h/mL increase in the area under the curve raised the odds of a grade 3 or higher adverse event by 30% (unadjusted odds ratio 1.30; 95% confidence interval 1.06 to 1.59).

The striking point is that **the target exposure belongs to the regimen, not to the drug**. The same drug at the same dose needs an almost threefold higher threshold for efficacy when it sits inside the 4-month regimen. Simulations showed that reducing the dose in the middle and highest weight bands, from 1,200 to 1,000 mg and from 1,600 to 1,200 mg, could lower toxicity while preserving efficacy in the control regimen, but risked falling short in the rifapentine regimen.

In this trial, ocular adverse events occurred in 1.8% of participants, that is 29 people; one had bilateral optic neuropathy and one a grade 3 decline in visual acuity in the left eye. Both had exposures close to the cohort median, and both resolved.

### Therapeutic drug monitoring in extrapulmonary tuberculosis

Intestinal TB is a setting where exposure is likely to be low, because the disease sits in the organ that absorbs the drugs. A prospective cohort study in China monitored isoniazid and rifampicin concentrations in 81 people with intestinal TB and compared them with 40 people treated earlier without monitoring ([Fu et al. 2026](https://doi.org/10.2147/IDR.S660849)).

Subtherapeutic concentrations were common: 35.8% for isoniazid and 59.3% for rifampicin. Dose adjustment was required in 62 of 81 people, 14 for isoniazid, 33 for rifampicin and 15 for both.

| Outcome | With monitoring | Without |
| --- | --- | --- |
| Treatment success | 95.1% | 82.5% |
| Adverse drug reactions | 12.3% | 27.5% |

The risk difference for success was 12.6 percentage points (95% confidence interval 1.3 to 27.3).

Read this at its proper weight. The comparison group was a historical cohort treated in an earlier period, there were only 11 unfavourable-outcome events, and the authors state plainly that these are associations in a non-randomised comparison, not causal effects. The study strengthens the case for monitoring in people responding slowly or suspected of malabsorption; it does not show that monitoring raises cure rates.

## See it in practice

A 52-year-old man with poorly controlled type 2 diabetes is still culture-positive at month 3 on a standard regimen. Pill counts and his family both say he takes his drugs. DST on the month-3 isolate shows full susceptibility.

This is exactly the TDM indication. Measuring rifampicin and isoniazid at 2 and 6 hours may show low peaks with normal timing (reduced absorption) or low peaks with delayed timing (slow absorption). The first argues for a dose increase; the second usually does not. Either way, you have learned something that repeating the DST would never have told you.

## Take it away

- The same dose gives very different exposures in different people.
- Rifampicin and fluoroquinolones are AUC/MIC-driven; isoniazid peak matters for early killing; linezolid toxicity tracks trough.
- NAT2 acetylator status, malabsorption, weight and interactions explain most of the variation.
- Use TDM for slow responders with good adherence, diabetes, HIV, malabsorption, organ impairment and linezolid toxicity.
- Targets are modelled, not proven by trials; use TDM to find the outlier, not to fine-tune everybody.
- The target exposure belongs to the regimen: ethambutol’s threshold in the 4-month regimen is nearly three times that in the standard one.
- In intestinal TB, more than half of patients had subtherapeutic rifampicin concentrations.

## Key terms

**AUC/MIC**, **Cmax**, **trough concentration**, **NAT2 acetylator status**, **limited sampling strategy**.


## Check yourself

## Further reading

- WHO operational handbook on tuberculosis, Module 4: treatment — drug-resistant tuberculosis treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107267)
- Alsultan A, Peloquin CA. Therapeutic drug monitoring in the treatment of tuberculosis: an update. *Drugs* 2014. [PMID 24846578](https://pubmed.ncbi.nlm.nih.gov/24846578/) · [DOI](https://doi.org/10.1007/s40265-014-0222-8)
- Peloquin CA. Therapeutic drug monitoring in the treatment of tuberculosis. *Drugs* 2002. [PMID 12381217](https://pubmed.ncbi.nlm.nih.gov/12381217/) · [DOI](https://doi.org/10.2165/00003495-200262150-00001)
- Jeon CY, Murray MB. Diabetes mellitus increases the risk of active tuberculosis: a systematic review of 13 observational studies. *PLoS Med* 2008. [PMID 18630984](https://pubmed.ncbi.nlm.nih.gov/18630984/) · [DOI](https://doi.org/10.1371/journal.pmed.0050152)
- Miyahara R et al. Implementation pathway of NAT2 genotype-guided isoniazid dosing in tuberculosis. *Br J Clin Pharmacol* 2026. [PMID 43069663](https://pubmed.ncbi.nlm.nih.gov/43069663/) · [DOI](https://doi.org/10.1002/bcp.70931)
- Noeriman AR et al. Therapeutic Drug Monitoring for Improving Tuberculosis Treatment Outcomes: A Scoping Review of Clinical Studies. *Clin Pharmacokinet* 2026. [PMID 41566098](https://pubmed.ncbi.nlm.nih.gov/41566098/) · [DOI](https://doi.org/10.1007/s40262-025-01609-x)
- Alkhafaji S et al. Ethambutol Population Pharmacokinetics and Pharmacodynamics From a Phase 3 Confirmatory Trial for the Treatment of Tuberculosis. *J Infect Dis* 2026. [PMID 42813385](https://pubmed.ncbi.nlm.nih.gov/42813385/) · [DOI](https://doi.org/10.1093/infdis/jiag431) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13629508/)
- Fu A et al. Therapeutic Drug Monitoring and Treatment Outcomes in Intestinal Tuberculosis: A Prospective Cohort Study with Historical Controls. *Infect Drug Resist* 2026. [PMID 43190138](https://pubmed.ncbi.nlm.nih.gov/43190138/) · [DOI](https://doi.org/10.2147/IDR.S660849) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13867757/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Metarfi Y et al. Therapeutic drug monitoring in anti-tuberculosis treatment: a systematic review. *J Antimicrob Chemother* 2025. [PMID 40256853](https://pubmed.ncbi.nlm.nih.gov/40256853/) · [DOI](https://doi.org/10.1093/jac/dkaf126)
- Cevik M et al. A systematic review on the effect of diabetes mellitus on the pharmacokinetics of TB drugs. *Int J Tuberc Lung Dis* 2024. [PMID 39188008](https://pubmed.ncbi.nlm.nih.gov/39188008/) · [DOI](https://doi.org/10.5588/ijtld.23.0507)
