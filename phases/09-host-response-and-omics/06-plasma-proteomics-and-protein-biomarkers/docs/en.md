# Plasma proteomics and protein biomarkers

> RNA is a plan. Protein is what a strip test can read.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

RNA is a plan. Protein is the thing that acts, the thing that circulates, and the thing a cheap test can measure at the bedside. A lateral flow strip reads protein. No one has built a lateral flow strip that reads a transcriptome.

If the goal is a test that works in a district hospital, protein is where the field has to end up.

## The concept

### Two ways to measure the plasma proteome

| Approach | How it works | Range |
| --- | --- | --- |
| Mass spectrometry | Proteins digested to peptides, separated, identified by mass | Unbiased discovery; hundreds to a few thousand proteins |
| Affinity platforms (Olink, SomaScan) | Binders, antibodies or aptamers, with a nucleic-acid readout | Thousands of pre-chosen proteins, very sensitive |

### The dynamic range problem

Plasma protein concentrations span about ten orders of magnitude. Albumin and immunoglobulins make up most of the mass; the cytokines and tissue-leakage proteins that carry the disease signal sit far below. Mass spectrometry tends to see the abundant proteins and miss the interesting ones, which is why depletion or enrichment steps, and affinity platforms, are so widely used.

This has a practical consequence you should carry into any proteomics paper: **the proteins reported are the proteins the method could see**. Absence from a list is not evidence of absence in plasma.

### What has been found in TB

Candidate plasma protein markers for active TB and for progression recur across studies: acute-phase proteins such as C-reactive protein and serum amyloid A, complement components, interferon-inducible proteins such as IP-10 (CXCL10), and markers of tissue remodelling such as matrix metalloproteinases.

Two honest observations:

- **C-reactive protein is cheap, available, and already useful.** WHO recommends CRP at a 5 mg/L threshold as a screening tool for TB in people living with HIV. It is not specific, but it is a real, deployed, protein-based host marker, and the fancier candidates have to beat it.
- **Many multi-protein panels have not outperformed CRP by enough to justify their cost.** That is the benchmark to ask about when reading a new panel.

```media
{"items": [{"kind": "image", "src": "media/crp-saa-children.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12276249/", "title": "CRP and serum amyloid A in children’s plasma, by certainty of TB diagnosis", "note": "The three groups on the left all have symptoms: confirmed TB, unconfirmed TB and unlikely TB. All are higher than healthy children but overlap heavily with one another. These proteins signal inflammation and cannot alone separate TB from other respiratory illness.", "credit": "Fossati A et al., Nat Commun 2025;16:6657, Figure 3. CC BY 4.0. Panel a only, cropped.", "w": 460, "h": 275}]}
```

### Protein and RNA do not agree

Correlation between transcript level and the corresponding plasma protein is modest. The reasons are biological, not technical: translation is regulated, proteins have different half-lives, and a plasma protein may have been secreted by a tissue that was never sampled for RNA. A transcriptomic signature therefore does not translate directly into a protein test; the protein version has to be discovered on its own.

```calc
pre-test-probability
```

### C-reactive protein: accuracy depends on the population

According to [Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580), pooled sensitivity of C-reactive protein is 74 to 86% and specificity 67 to 68%. In people with HIV, one review reported 93% sensitivity but only 59% specificity. It is the only protein biomarker with an existing point-of-care device that uses finger-prick blood.

Most other proteins and multi-protein panels are at an earlier stage. Their performance usually falls when moving from case-control designs to studies of a single consecutive group, and is also lower in children. Many proteins decline during treatment, but evidence that they predict long-term outcome is scarce and inconsistent.

### What the evidence actually holds

A systematic review swept the literature on blood protein biomarkers for TB screening and set out the full picture ([Gaeddert et al 2024](https://doi.org/10.1128/jcm.00786-24)). The authors screened 4,651 records, included 65 studies with 16,010 participants from 17 countries, and assessed 156 host proteins in total.

The most memorable number is not any marker's sensitivity but how thin the evidence is. Of 102 individual proteins assessed in adults with pulmonary TB, **72% rest on a single study**. Half the studies used a case-control design, and only 19 of 47 used people with other respiratory disease as the comparator, which is the group a clinic actually sees. Most studies chose the cut-off after seeing the results, so the reported performance is the best achievable on that very dataset.

Heterogeneity was so high that only C-reactive protein could be pooled. At a 10 mg/L cut-off, pooled sensitivity was 86% (95% CI 80 to 95) and pooled specificity 67% (95% CI 54 to 79). In people with HIV, pooled sensitivity was 93% (90 to 95) and specificity only 59% (40 to 78). None of these meets the target product profile's minimum specificity of 70%.

Restricting to studies at low risk of bias, four individual proteins held up in adults with pulmonary TB: **C-reactive protein, IP-10, NCAM-1 and serum amyloid A**. In children only five studies were eligible, and the markers meeting the criteria largely did not match those in adults.

Two observations from the authors are worth carrying into any new paper you read. First, multi-protein signature performance appears to **plateau around an area under the curve of 0.90**, so adding markers to an already good panel rarely raises accuracy. Second, most studies used frozen serum or plasma, while a point-of-care test needs fresh capillary blood from a finger-prick, and the difference between those specimens has not been validated properly.

## See it in practice

- **Ask what the comparator was, again.** Acute-phase proteins rise in any inflammation, so a panel validated against healthy controls tells you little.
- **Ask whether it beat CRP.** Alone and in combination with symptoms.
- **Mind the pre-analytical details.** Serum versus plasma, tube type, time to centrifugation and freeze-thaw cycles all change measured concentrations, often more than disease does.
- **A protein marker can become a strip test.** That is its advantage over RNA, and the reason the field invests in it despite worse discovery performance.

```reveal
[
 {"q": "Why does a strong transcript signature not guarantee a usable protein test?", "a": "Because transcript and protein levels correlate only modestly. Translation, protein half-life and the tissue of origin all intervene, so protein candidates have to be discovered and validated independently."},
 {"q": "Why is CRP the benchmark rather than a historical curiosity?", "a": "Because it is cheap, point-of-care, and already recommended by WHO for TB screening in people with HIV at a 5 mg/L threshold. A new panel that does not clearly beat it will not be adopted."}
]
```

## Take it away

- Protein is what a cheap bedside test can measure, which is why host-marker work ultimately aims at protein.
- Mass spectrometry gives unbiased discovery; affinity platforms give sensitivity on pre-chosen targets. Each sees a different slice of the proteome.
- Plasma spans ten orders of magnitude in concentration, so what a study reports is partly a property of its method.
- Recurrent TB candidates include CRP, serum amyloid A, complement, IP-10 and matrix metalloproteinases, and CRP at 5 mg/L is already WHO-recommended for screening in people with HIV.
- Transcript and protein levels correlate only modestly, so a protein test must be developed on its own evidence.
- In a systematic review of 65 studies covering 156 proteins, 72% of proteins rest on a single study, and only C-reactive protein had enough data to pool.
- The proteins that held up in low-bias studies were C-reactive protein, IP-10, NCAM-1 and serum amyloid A, and multi-protein panels plateau around an AUC of 0.90.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Dynamic range | How sensitive it is | The ratio between the highest and lowest concentrations a method can measure in one run |
| Acute-phase protein | A TB marker | A protein whose concentration changes in any systemic inflammation, not specifically in TB |
| Depletion | Cleaning the sample | Removing the most abundant proteins so that rarer ones become detectable |

## Further reading

- WHO. High-priority target product profiles for new tuberculosis diagnostics. 2014. [WHO](https://www.who.int/publications/i/item/WHO-HTM-TB-2014.18)
- Weiner J et al. Metabolite changes in blood predict the onset of tuberculosis. *Nat Commun* 2018. [PMID 30523338](https://pubmed.ncbi.nlm.nih.gov/30523338/) · [DOI](https://doi.org/10.1038/s41467-018-07635-7)
- Sweeney TE et al. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Gupta RK, Turner CT et al. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Mann T et al. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)
- Gaeddert M et al. Host blood protein biomarkers to screen for tuberculosis disease: a systematic review and meta-analysis. *J Clin Microbiol* 2024. [PMID 39445833](https://pubmed.ncbi.nlm.nih.gov/39445833/) · [DOI](https://doi.org/10.1128/jcm.00786-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11559064/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Alfarafisa NM et al. Systemic Host Proteomic Signatures as Dynamic Markers for Monitoring Pulmonary Tuberculosis Treatment Response. *Infect Drug Resist* 2026. [PMID 42631269](https://pubmed.ncbi.nlm.nih.gov/42631269/) · [DOI](https://doi.org/10.2147/IDR.S627174) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13496254/)
- Pandey D, Ghosh D. Proteomics-based host-specific biomarkers for tuberculosis: The future of TB diagnosis. *J Proteomics* 2024. [PMID 38942234](https://pubmed.ncbi.nlm.nih.gov/38942234/) · [DOI](https://doi.org/10.1016/j.jprot.2024.105245)
