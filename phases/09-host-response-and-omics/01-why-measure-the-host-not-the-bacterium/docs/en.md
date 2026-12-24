# Why measure the host, not the bacterium

> In a paucibacillary person the bacterium whispers and the immune system shouts.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 03-04
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every test in Phase 11 looks for the bacterium. Smear looks for it, culture grows it, Xpert amplifies its DNA. All of them fail in the same situations: the person cannot produce sputum, the bacilli are too few, the disease is outside the lung, or the person is a child. And none of them can tell you that someone who feels perfectly well will fall ill in six months.

The host leaves a different trace, and it is everywhere in the blood.

## The concept

An infection is a conversation. The bacterium is one speaker, and in a paucibacillary person it whispers. The immune system is the other speaker, and it shouts. Measuring the host means listening to the louder speaker.

### What "host response" means in practice

| Layer | What is measured | Typical sample |
| --- | --- | --- |
| Transcriptome | mRNA abundance of thousands of genes | 2.5 mL whole blood in a stabilising tube |
| Proteome | Circulating proteins, dozens to thousands | Serum or plasma |
| Metabolome | Small molecules: lipids, amino acids, sugars | Serum or plasma |
| Cellular | Which cells are present, and what they express | Whole blood, PBMC, tissue |
| Epigenome | Chromatin marks and DNA methylation | Sorted cells |

### Three questions the host response can answer that the bacterium cannot

1. **Is this person going to become ill?** Bacterial tests are negative in incipient disease by definition. Host signatures are not.
2. **Is this person's disease getting better?** Culture conversion takes weeks and is a crude binary. Host signatures move continuously.
3. **How much disease is there?** The 393-transcript signature described by Berry and colleagues in 2010 correlated with the radiological extent of disease and reverted towards the healthy profile after treatment.

### The discovery that opened the field

Berry and colleagues profiled whole blood in TB patients, people with latent infection, and healthy controls. They found a 393-transcript signature for active TB, and an 86-transcript subset that separated TB from other inflammatory and infectious diseases. The dominant biology was not what most immunologists expected: a **neutrophil-driven, interferon-inducible** profile, with both type I (IFN-alpha/beta) and type II (IFN-gamma) signalling. A subset of latently infected people had signatures that looked like active disease.

That last observation reframed latent infection from a binary state into a spectrum, which is what Phase 03 lesson 04 describes.

```media
{"items": [{"kind": "image", "src": "media/blood-signature-pathways.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3734176/", "title": "Blood gene expression in TB, sarcoidosis, pneumonia, lung cancer and healthy controls", "note": "Each column is a person, each row a transcript; red is raised, blue is lowered. The middle cluster, which holds the interferon genes, is raised in TB (green) but also in sarcoidosis (grey). The interferon response is prominent in TB but not unique to it.", "credit": "Bloom CI et al., PLoS One 2013;8:e70630, Figure 2. CC BY 4.0.", "w": 1383, "h": 1500}]}
```

```quiz
[
 {"q": "A person with HIV has a CD4 count of 60 and a negative sputum Xpert, but you still suspect TB. Why might a host-response signature help here?", "options": ["It detects bacterial DNA more sensitively than Xpert", "It measures the immune reaction, which does not depend on how many bacilli are in the sample", "It replaces the need for culture confirmation", "It is unaffected by HIV"], "answer": 1, "explain": "Host signatures are independent of bacillary load in the specimen. Note that HIV does change the signature, which is one reason signatures must be validated separately in people living with HIV."},
 {"q": "The 393-transcript signature reverted towards the healthy profile after treatment. What does that make it potentially useful for?", "options": ["Diagnosing drug resistance", "Monitoring treatment response", "Identifying the lineage", "Screening contacts"], "answer": 1, "explain": "A measurement that falls as disease resolves is a candidate treatment-response marker, which is why these signatures are studied as endpoints in trials."},
 {"q": "Some people with latent infection had signatures resembling active TB. What does this suggest?", "options": ["Their IGRA was falsely positive", "Latent infection is a spectrum, and some of these people have subclinical disease", "The signature is unreliable", "They were co-infected with a virus"], "answer": 1, "explain": "This observation was one of the main pieces of evidence that reframed latent infection as a continuum rather than a binary state."},
 {"q": "Why is it not enough to show that a signature separates TB patients from healthy controls?", "options": ["Healthy controls are hard to recruit", "In a real clinic the comparison group is people with other illnesses causing the same symptoms, and interferon signatures are shared with many of them", "Healthy controls have no RNA", "Regulators do not accept case-control designs"], "answer": 1, "explain": "The clinically relevant question is discrimination against the differential diagnosis, not against health. The 86-transcript subset was derived precisely to address this."}
]
```

### Where each class of biomarker stands

[Mann 2026](https://doi.org/10.1016/j.lanmic.2026.101580) bring together 46 systematic reviews and rank biomarkers by the maturity of evidence for **detecting disease**.

| Biomarker class | State of the evidence | Main limitation |
| --- | --- | --- |
| Host proteins, led by C-reactive protein | Most mature; pooled sensitivity 74 to 86%, specificity 67 to 68% | Poor specificity against people with symptoms of other diseases |
| Host transcriptomic signatures | Strong; sensitivity about 80 to 90%, specificity 60 to 70% | Lower specificity in people with HIV; no commercial product |
| Next-generation urine lipoarabinomannan | Strong; sensitivity 71% in people with HIV, 58% in people without | Lot-to-lot variability |
| Immune cell phenotype | Weak to moderate | Needs a specialist laboratory |
| Bacterial DNA in blood | Weak | Very low concentration limits sensitivity |
| Metabolites, microRNA, breath | Early stage | Little independent validation |

There is a general pattern. Host markers tend to be **sensitive but not specific**, because many diseases switch on the same inflammatory pathways. Bacterial markers tend to be **specific but not sensitive**, because their concentration in blood and urine is low.

The reviews of disease detection drew almost entirely on people with symptoms. None reported accuracy separately for people without symptoms.

## See it in practice

- **A host signature is not a TB test in the ordinary sense.** It does not detect *M. tuberculosis*. It detects the body reacting to something, and the specificity comes from which genes move and by how much.
- **Interferon signatures are not specific to TB.** They appear in lupus, in viral infection, and in some cancers. Any signature meant for clinical use has to be benchmarked against the other diseases it will meet in a real clinic, not just against healthy controls.
- **The sample is easy and the logistics are hard.** Blood in a PAXgene or Tempus tube is simple to take, but needs a cold chain and a sequencing or PCR platform. That is why most of this field lives in research, and why translating it into a device is a separate problem (lesson 09-10).

```reveal
[
 {"q": "Why does a host-response test work in a person whose sputum is smear-negative and culture-negative?", "a": "Because it does not measure the bacterium at all. A small number of bacilli can still drive a large, measurable immune response, so the signal does not depend on bacterial load in the sample."},
 {"q": "Berry's signature was neutrophil-driven. Why was that surprising?", "a": "TB immunology had focused on T cells and macrophages. Finding that the blood signal was dominated by interferon-inducible genes expressed largely in neutrophils showed that the circulating signal reflects a different compartment than the granuloma."}
]
```

## Take it away

- Host-response measurement listens to the immune system instead of the bacterium, which is why it works when bacterial load is low.
- It can answer three questions bacterial tests cannot: who will progress, whether treatment is working, and how extensive disease is.
- Berry 2010 found a 393-transcript blood signature for active TB, dominated by interferon-inducible, neutrophil-expressed genes, with an 86-transcript subset that discriminated TB from other diseases.
- Interferon signatures are shared with other diseases, so specificity must be shown against realistic comparators.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Host response | The immune system fighting back | Any measurable change in the host's molecules or cells caused by the infection |
| Signature | A list of genes | A defined set of measurements plus a rule for combining them into one score |
| Transcriptome | Which genes are switched on | The abundance of RNA transcripts at one moment in one sample |

## Further reading

- WHO. Target product profile for a diagnostic test to predict progression to tuberculosis disease (incipient TB). 2024. [WHO](https://www.who.int/publications/i/item/9789240092013)
- Berry MPR et al. An interferon-inducible neutrophil-driven blood transcriptional signature in human tuberculosis. *Nature* 2010. [PMID 20725040](https://pubmed.ncbi.nlm.nih.gov/20725040/) · [DOI](https://doi.org/10.1038/nature09247)
- Sweeney TE et al. Genome-wide expression for diagnosis of pulmonary tuberculosis: a multicohort analysis. *Lancet Respir Med* 2016. [PMID 26907218](https://pubmed.ncbi.nlm.nih.gov/26907218/) · [DOI](https://doi.org/10.1016/S2213-2600(16)00048-5)
- Zak DE et al. A blood RNA signature for tuberculosis disease risk: a prospective cohort study. *Lancet* 2016. [PMID 27017310](https://pubmed.ncbi.nlm.nih.gov/27017310/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01316-1)
- Mann T et al. Biomarkers for tuberculosis detection, progression, and treatment optimisation: an umbrella review of systematic reviews. *Lancet Microbe* 2026. [PMID 43044621](https://pubmed.ncbi.nlm.nih.gov/43044621/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101580)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Shaw JA, Walzl G. Host Biomarkers in Tuberculosis. *Cold Spring Harb Perspect Med* 2026. [PMID 41997732](https://pubmed.ncbi.nlm.nih.gov/41997732/) · [DOI](https://doi.org/10.1101/cshperspect.a041833) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847526/)
