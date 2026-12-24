# Why there is no good correlate of protection

> More activated T cells meant more disease, not less. That is the whole problem in one result.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-15
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

For measles we can measure an antibody titre and say whether a person is protected. For TB, after a century of BCG and decades of research, we cannot. There is no blood test that says "this person is protected". Understanding why is understanding what is hard about TB vaccines.

## The concept

A **correlate of protection** is a measurable immune marker that predicts protection reliably enough to be used in place of a clinical endpoint. TB has none. Here is why.

### IFN-gamma is necessary but not sufficient

Children with defects in the IL-12 / IFN-gamma axis get severe mycobacterial disease, so the pathway is clearly necessary. But measuring more IFN-gamma does not predict protection. In the MVA85A efficacy trial, a case-control analysis of 53 infant TB cases and 205 matched controls found that **BCG-specific IFN-gamma-secreting T cells were associated with reduced risk**, but modestly (OR 0.502, 95% CI 0.29 to 0.86, p=0.013, with a false discovery rate of 0.14).

More striking was what went the other way: the frequency of **activated HLA-DR+ CD4+ T cells was associated with increased risk** of TB (OR 1.828, 95% CI 1.25 to 2.68, p=0.002), and the same association appeared independently in *M. tuberculosis*-infected adolescents (OR 1.387, 95% CI 1.068 to 1.801).

Read that again. More activated T cells meant **more** disease, not less. Immune activation is a marker of what the bacterium is doing, not of how well you are fighting it.

```media
{"items": [{"kind": "image", "src": "media/correlates-hazard.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4832066/", "title": "Cumulative hazard of TB by baseline immune response in infants, MVA85A trial", "note": "Infants with many activated HLA-DR+ CD4+ T cells (top left, yellow line) tended to develop TB earlier. For the BCG ELISpot response (top right) the trend is reversed. The figure includes only infants who developed TB, so it shows when disease occurred, not how often.", "credit": "Fletcher HA et al., Nat Commun 2016;7:11290, Figure 5. CC BY 4.0.", "w": 788, "h": 654}]}
```

### What does predict disease

A prospective cohort of South African adolescents identified a **16-gene blood RNA signature** that predicted progression from infection to disease, with reasonable performance in the 12 months before diagnosis and poorer performance further out. This is a correlate of **risk**, not of protection. It tells you who is heading towards disease; it does not tell you who is safe.

### The trials that framed the problem

- **BCG** protects well against disseminated disease in infants and variably against adult pulmonary disease, and we still cannot say why protection varies.
- **MVA85A** boosted immune responses measurably and did not prevent disease.
- **H4:IC31 and BCG revaccination** were tested for prevention of sustained *M. tuberculosis* infection in adolescents. BCG revaccination reduced sustained conversion; the vaccine did not reach significance for the primary endpoint. The trial redefined the endpoint itself, measuring infection rather than disease.
- **M72/AS01E** showed about 50% efficacy against pulmonary TB in people already infected, which is the most encouraging modern result, and it too has no identified correlate.

```order
{"prompt": "Put these in order, from what we can measure confidently to what we cannot measure at all.", "items": ["Whether a person has been infected (IGRA, TST)", "Whether a person is at raised risk of progressing in the next year (RNA signature)", "Whether a vaccine boosted a particular immune response", "Whether a person is protected against future disease"]}
```

### The Th1 hypothesis, finally measured

For thirty years the working assumption was that antigen-specific Th1 cytokines, meaning interferon gamma, interleukin-2 and tumour necrosis factor alpha, and especially polyfunctional T cells making more than one of them, would turn out to be the correlate of protection. A 2026 systematic review and meta-analysis tested that assumption against prospective human data.

From 1,268 records, 10 studies qualified. In the primary analysis of progression to active TB disease across 6 studies, the pooled odds ratios for interferon gamma, interleukin-2, tumour necrosis factor alpha and polyfunctional responses were **all close to 1.0, in the range 0.97 to 1.11**, with confidence intervals spanning the null and heterogeneity of **I² = 0%**.

That last figure deserves attention. Low heterogeneity with a null result is not a failure to detect an effect through noise. The studies agree with each other, and what they agree on is the absence of an association.

The secondary analysis of sustained IGRA conversion across 5 studies found a consistent but modest trend: pooled odds ratios 1.13 for interferon gamma and 1.07 for interleukin-2, with confidence intervals still including 1.0.

The authors' conclusion is the one this lesson rests on: peripheral Th1 cytokine magnitude, singly or as a polyfunctional profile, is **not a reliable standalone correlate of protection**. These responses track immune activation from recent antigen exposure, which is a marker of infection risk, not of protection. The field has to look beyond cytokine levels in blood.

*Sources: Lin T et al. Antigen-specific Th1 cytokine markers and protection against tuberculosis: a systematic review and meta-analysis. 2026. [PMID 41798754](https://pubmed.ncbi.nlm.nih.gov/41798754/) · Wang J et al. Immune correlates of protection as a game changer in tuberculosis vaccine development. 2024. [PMID 39478007](https://pubmed.ncbi.nlm.nih.gov/39478007/)*

### Why replacing IFN-gamma with another marker is not enough either

A 2026 review surveys the routes tried as replacements for IFN-gamma ([Zhang 2026](https://doi.org/10.3390/vaccines14100896)). The first is polyfunctional T cells, which secrete IFN-gamma, TNF-alpha and interleukin-2 at the same time. Several studies link these responses to vaccine-induced immunity, but the link has not held consistently across trials, so they have not been accepted as a correlate of protection.

The second is where the immune response sits. *M. tuberculosis* enters through the airway, yet almost every vaccine trial measures responses in peripheral blood because samples are easy to obtain. Blood measurements may not represent immunity in lung tissue, where tissue-resident memory T cells act. Excessive immune activation also contributes to tissue damage, so a stronger response does not mean better protection.

The third is trained immunity. The review states plainly that trained immunity has not been validated as a correlate of protection against TB disease in humans, that the assays are not standardised across laboratories, and that excessive innate activation may drive immunopathology rather than control.

The review's conclusion is that no single immune parameter is likely to serve as a correlate of protection for TB. A more realistic framework spans several dimensions at once: the magnitude and functional quality of antigen-specific T-cell responses, their anatomical localisation, the contribution of trained innate immunity, and antibody functions beyond titre. Establishing such a correlate will require prospective evaluation inside efficacy trials, harmonised assays, and regulatory consensus on what counts as acceptable evidence.

## See it in practice

- **Every TB vaccine trial needs a clinical endpoint.** Without a correlate, there is no shortcut: you must follow thousands of people for years and count cases.
- **A vaccine that raises IFN-gamma has not been shown to work.** Immunogenicity is not efficacy. MVA85A is the standing proof.
- **IGRA measures infection, not protection.** A positive IGRA in a vaccinated person says nothing about whether the vaccine worked.
- **Correlates of risk are still useful.** A signature that flags people likely to progress could target preventive treatment, which is a different and more achievable goal.

```reveal
[
 {"q": "Why can a vaccine raise IFN-gamma responses yet fail to protect?", "a": "Because IFN-gamma is necessary for control but its quantity does not track protection. Protection probably depends on the right cells in the right tissue at the right time, which a blood assay does not capture."},
 {"q": "What is the practical difference between a correlate of risk and a correlate of protection?", "a": "A correlate of risk identifies people likely to develop disease, which helps target prevention. A correlate of protection would let a trial read out immunologically instead of waiting for cases. Only the first exists in TB."}
]
```

## Take it away

- TB has no accepted correlate of protection, which is why vaccine trials remain long and expensive.
- IFN-gamma is necessary for control but its level does not predict protection.
- Activated HLA-DR+ CD4+ T cells predict increased, not decreased, risk of disease.
- A 16-gene blood RNA signature is a correlate of risk, useful for targeting prevention rather than for licensing vaccines.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Correlate of protection | An immune marker | A marker that predicts protection well enough to replace a clinical endpoint |
| Correlate of risk | The same thing | A marker predicting who will progress to disease; does not identify the protected |
| Immunogenicity | Efficacy | Whether a vaccine provokes a measurable immune response, which is not the same as whether it works |

## Further reading

- Fletcher HA et al. T-cell activation is an immune correlate of risk in BCG vaccinated infants. *Nat Commun* 2016. [PMID 27068708](https://pubmed.ncbi.nlm.nih.gov/27068708/) · [DOI](https://doi.org/10.1038/ncomms11290)
- Zak DE et al. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Nemes E et al. Prevention of M. tuberculosis infection with H4:IC31 vaccine or BCG revaccination. *N Engl J Med* 2018. [PMID 29996082](https://pubmed.ncbi.nlm.nih.gov/29996082/) · [DOI](https://doi.org/10.1056/NEJMoa1714021)
- Tait DR et al. Final analysis of a trial of M72/AS01E vaccine to prevent tuberculosis. *N Engl J Med* 2019. [PMID 31661198](https://pubmed.ncbi.nlm.nih.gov/31661198/) · [DOI](https://doi.org/10.1056/NEJMoa1909953)
- Mangtani P et al. Protection by BCG vaccine against tuberculosis: a systematic review of randomized controlled trials. *Clin Infect Dis* 2014. [PMID 24336911](https://pubmed.ncbi.nlm.nih.gov/24336911/) · [DOI](https://doi.org/10.1093/cid/cit790)
- Zhang Z, et al. Advancing Tuberculosis Vaccination: Immunological Insights and Emerging Strategies for Improved Protection. *Vaccines* 2026. [PMID 42931425](https://pubmed.ncbi.nlm.nih.gov/42931425/) · [DOI](https://doi.org/10.3390/vaccines14100896) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13709725/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Wang J et al. Immune correlates of protection as a game changer in tuberculosis vaccine development. *NPJ Vaccines* 2024. [PMID 39478007](https://pubmed.ncbi.nlm.nih.gov/39478007/) · [DOI](https://doi.org/10.1038/s41541-024-01004-w) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11526030/)
- Lefrançais E et al. Finding and filling the knowledge gaps in mechanisms of T cell-mediated TB immunity to inform vaccine design. *Nat Rev Immunol* 2025. [PMID 40514544](https://pubmed.ncbi.nlm.nih.gov/40514544/) · [DOI](https://doi.org/10.1038/s41577-025-01192-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12720485/)
- Lin T et al. Antigen-specific Th1 cytokine markers and protection against tuberculosis: a systematic review and meta-analysis stratified by progression to active disease and sustained IGRA conversion. *Front Cell Infect Microbiol* 2026 (correction: Front Cell Infect Microbiol. 2026 Jun 17;16:1838266). [PMID 41798754](https://pubmed.ncbi.nlm.nih.gov/41798754/) · [DOI](https://doi.org/10.3389/fcimb.2026.1780600) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12963246/)
