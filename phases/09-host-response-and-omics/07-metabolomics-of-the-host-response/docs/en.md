# Metabolomics of the host response

> Something is already different a year before diagnosis, and the blood chemistry shows it.

**Phase:** 09 Host response and omics
**Type:** Learn
**Prerequisites:** 09-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A person who will develop TB in a year looks healthy, has a normal chest radiograph, and has no bacilli anyone can find. Something must already be different. If the immune system has begun to respond, the metabolic cost of that response should show up in the blood long before anything else does.

That is the hypothesis metabolomics tests, and it has been answered with real data.

## The concept

### What a metabolome is

The set of small molecules in a sample: amino acids, lipids, sugars, nucleotides, bile acids, and the products of both human and microbial metabolism. Measured by mass spectrometry, usually after chromatographic separation, giving hundreds to a few thousand named compounds plus many unidentified features.

Two properties make it different from transcriptomics:

- **It is closer to phenotype.** Transcripts say what the cell intends; metabolites say what actually happened, including the contribution of diet, drugs and the gut microbiota.
- **It is more easily perturbed by irrelevant things.** Time since the last meal, time of day, and storage conditions move the metabolome, sometimes more than disease.

### The GC6-74 result

Weiner and colleagues analysed serum and plasma from HIV-negative, TB-exposed people across sub-Saharan Africa, comparing those who progressed to TB 3 to 24 months after exposure with those who stayed well.

They derived a **trans-African metabolic biosignature** that identified future progressors in blinded test samples and in external datasets, with a performance of about **69% sensitivity at 75% specificity within 5 months of diagnosis**. Metabolic changes were detectable as early as **12 months before diagnosis**.

The interpretation the authors drew matters more than the numbers: these changes are consistent with **subclinical disease developing before active TB manifests**. The metabolome was not predicting a future event out of nothing; it was detecting a process already under way.

That is the same conclusion the transcriptomic meta-analysis reached by a different route, and the agreement between two independent molecular layers is what makes it convincing.

### What the metabolites were

Progression was associated with changes in amino acid metabolism, particularly tryptophan, in lipid and fatty acid species, and in markers consistent with inflammation and tissue breakdown. Tryptophan catabolism, through the enzyme IDO1, connects directly to the immunoregulatory microenvironment McCaffrey and colleagues mapped in human granulomas, where IDO1-positive, PD-L1-positive myeloid cells sat in an IFN-gamma-depleted zone.

```media
{"items": [{"kind": "image", "src": "media/metabolites-before-tb.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6283869/", "title": "Six blood metabolites in the months before a TB diagnosis", "note": "The horizontal axis is time to diagnosis, with 0 at diagnosis. The purple line is people who went on to develop TB; the green line is the median of controls. Kynurenine, a breakdown product of tryptophan, climbs as diagnosis approaches, while glutamine falls.", "credit": "Weiner J et al., Nat Commun 2018;9:5208, Figure 5. CC BY 4.0.", "w": 720, "h": 513}]}
```

```order
{"prompt": "Put these in the order they become detectable before a TB diagnosis", "items": ["Metabolic changes in serum, up to about 12 months before", "Blood transcriptomic signature rising, strongest within 3 to 6 months", "Symptoms reported by the person", "Radiographic abnormality", "Positive sputum culture"]}
```

### Monitoring treatment with metabolites

Predicting progression is one application. The second, closer to practice, is checking whether treatment is working in people who cannot produce sputum, who have extrapulmonary TB, or who are children. A comprehensive literature review has collected the available evidence ([Nguyen et al 2026](https://doi.org/10.3390/diagnostics16091278)).

Fifteen studies across nine countries met the inclusion criteria, using plasma or urine, mostly on liquid chromatography mass spectrometry platforms. They reported 700 metabolites in total. The authors grouped findings into four comparisons: baseline versus end of treatment, baseline versus intensive phase, intensive phase versus end of treatment, and treatment failure versus cure.

What stands out is how few metabolites recurred across studies. The baseline versus end of treatment group covered nine studies and 219 metabolites, but only eight appeared in two or more studies: 4-pyridoxate, glutamine, glycochenodeoxycholate, lysine, N1,N12-diacetylspermine, nicotinamide, quinolinic acid and trigonelline. The intensive phase versus end of treatment group had no recurrent metabolite at all. The failure versus cure group had one recurrent urinary metabolite.

The recurrent signals converge on four pathways: amino acid metabolism, particularly the tryptophan and kynurenine axis; vitamin and cofactor metabolism; lipid remodelling and bile acid metabolism; and polyamine metabolism together with fatty acid beta-oxidation.

Two warnings from the authors deserve close reading. First, **plasma and urine metabolites barely overlap**, so the specimen must be chosen for the intended use from the start, not switched later. Second, **methodological quality is weak**: of seven studies that built prediction models, six were at high risk of bias, mainly from small sample sizes relative to model complexity and from missing internal or external validation. Of the remaining eight studies, only three were at low risk of bias, and the common problem was incomplete adjustment for HIV status, diabetes and drug resistance.

Lipids and bile acids carry a further limitation. They shift with diet, liver function and antibiotic exposure, so they cannot be read alone and must sit alongside other clinical indicators.

### Tryptophan: from biomarker to therapeutic target

The tryptophan and kynurenine axis appears in both prediction studies and treatment monitoring studies, so it is now being examined as a target for intervention and not only as a marker ([Collins et al 2026](https://doi.org/10.1093/infdis/jiaf510), abstract only read so far).

Infection with *Mycobacterium tuberculosis* upregulates host indoleamine 2,3-dioxygenase 1 (IDO1), so more tryptophan is converted to kynurenine. In TB disease this shows as a raised plasma kynurenine to tryptophan ratio, which falls again with effective treatment. That is the basis for using it both as a diagnostic marker and as a marker of treatment response.

Kynurenine and its downstream metabolites create an immunosuppressive microenvironment in granulomas that helps the bacterium evade the host response. In non-human primates, IDO inhibition increased T-cell trafficking into the granuloma core, reduced bacterial burden and decreased immunopathology. That is the argument for host-directed therapy, but clinical trials are still needed to test it, and there is no recommendation for practice.

## See it in practice

- **Standardise collection or lose the signal.** Fasting status, time of day, tube type and the interval before freezing must be fixed by protocol, not left to the clinic's routine.
- **The gut microbiota is in your data.** Many serum metabolites are microbial products. Antibiotics, including TB treatment itself, change them.
- **Treat unidentified features honestly.** Most mass-spectrometry features are never assigned a chemical identity. A predictive model may depend on features nobody can name, which is acceptable for prediction and useless for mechanism.
- **Use it alongside, not instead of.** The practical value of metabolomics in TB so far is that it corroborates and extends transcriptomics, and points at tryptophan and lipid pathways that connect to known granuloma biology.

## Take it away

- The metabolome is the small-molecule layer, closer to phenotype than RNA and more easily disturbed by diet, time of day and storage.
- Weiner and colleagues derived a trans-African signature that identified future TB progressors, with about 69% sensitivity at 75% specificity within 5 months of diagnosis.
- Metabolic changes were detectable up to 12 months before diagnosis, consistent with subclinical disease already in progress rather than prediction of a random future event.
- Implicated pathways include tryptophan and lipid metabolism, linking to the IDO1-high immunoregulatory zone described in human granulomas.
- In a review of 15 treatment monitoring studies, few metabolites recurred across studies, and plasma metabolites barely overlapped with urinary ones.
- The kynurenine to tryptophan ratio rises in TB disease and falls with effective treatment, making it both a monitoring marker and a candidate target for host-directed therapy.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Metabolome | The body's chemistry | The measurable small molecules in a defined sample at one moment, including diet and microbial products |
| Feature | A metabolite | A mass-to-charge and retention time pair, which may or may not ever be identified as a known compound |
| Subclinical disease | Latent infection | Disease that is already present and progressing, but has not yet produced symptoms or a positive routine test |

## Further reading

- Weiner J et al. Metabolite changes in blood predict the onset of tuberculosis. *Nat Commun* 2018. [PMID 30523338](https://pubmed.ncbi.nlm.nih.gov/30523338/) · [DOI](https://doi.org/10.1038/s41467-018-07635-7)
- McCaffrey EF et al. The immunoregulatory landscape of human tuberculosis granulomas. *Nat Immunol* 2022 (correction: *Nat Immunol* 2022;23:814). [PMID 35058616](https://pubmed.ncbi.nlm.nih.gov/35058616/) · [DOI](https://doi.org/10.1038/s41590-021-01121-x)
- Gupta RK, Turner CT et al. Concise whole blood transcriptional signatures for incipient tuberculosis: a systematic review and patient-level pooled meta-analysis. *Lancet Respir Med* 2020. [PMID 31958400](https://pubmed.ncbi.nlm.nih.gov/31958400/) · [DOI](https://doi.org/10.1016/S2213-2600(19)30282-6)
- Nguyen HTT et al. Metabolomic Biomarkers for Monitoring Tuberculosis Treatment Response: A Comprehensive Literature Review. *Diagnostics (Basel)* 2026. [PMID 42121982](https://pubmed.ncbi.nlm.nih.gov/42121982/) · [DOI](https://doi.org/10.3390/diagnostics16091278) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13162725/)
- Collins JM et al. Targeting Tryptophan Metabolism for Tuberculosis Biomarkers and Host-Directed Therapy. *J Infect Dis* 2026. [PMID 41037490](https://pubmed.ncbi.nlm.nih.gov/41037490/) · [DOI](https://doi.org/10.1093/infdis/jiaf510) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12573232/) (abstract only read so far)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Stasiak P et al. The Kynurenine Pathway in Tuberculosis: Focus on Immunometabolic Regulation, Compartment-Specific Biology, and Therapeutic Potential. *Life (Basel)* 2026. [PMID 42653038](https://pubmed.ncbi.nlm.nih.gov/42653038/) · [DOI](https://doi.org/10.3390/life16081350) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13514684/)
