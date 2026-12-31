# MICs and critical concentrations

> Resistance is a comparison between two numbers, and the report usually shows neither.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Bench
**Prerequisites:** 05-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A laboratory reports "rifampicin resistant" and another reports "minimum inhibitory concentration 0.5 µg/mL". The second is more informative, and both come from the same bacteria.

Resistance is not a property an organism has or lacks. It is a comparison between how much drug it takes to stop the organism and how much drug the patient can safely receive. The numbers behind that comparison are what this lesson is about.

## The concept

### Minimum inhibitory concentration

The **minimum inhibitory concentration (MIC)** is the lowest drug concentration that prevents visible growth under defined conditions. It is a continuous measurement, usually reported on a doubling dilution series: 0.125, 0.25, 0.5, 1, 2, 4 µg/mL.

Two consequences follow from the doubling series. There is no such thing as an MIC of 0.3 µg/mL; the value is whichever tested concentration first prevented growth. And a one-step difference between two runs is within normal measurement variation, which is why single MIC values are read with care.

### Three cut-off values that are often confused

| Term | What it is based on | What it answers |
| --- | --- | --- |
| **Epidemiological cut-off (ECOFF)** | the MIC distribution of wild-type strains | is this strain wild type, or has it changed? |
| **Critical concentration** | the concentration used in the standard test to separate susceptible from resistant | what does the routine assay call it? |
| **Clinical breakpoint** | the MIC above which treatment at the usual dose is likely to fail | will this drug work in this patient? |

The three can coincide, and often do, but they answer different questions. A strain just above the ECOFF has a genuine change from wild type, which may or may not matter clinically. **Borderline resistance** means exactly this: above wild type, below or around the critical concentration.

For new drugs, ECOFFs are often all that exist, because there are not yet enough treated patients to define a clinical breakpoint.

```media
{"items": [{"kind": "image", "src": "media/pretomanid-mic-distribution.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13811102/", "title": "Pretomanid MICs of 335 clinical isolates in China", "note": "Most isolates sit at 0.06 and 0.125 mg/L. The red arrow marks 0.25 mg/L, which the authors give as the 99th percentile. A small group at 16 mg/L or more stands apart. The value comes from one laboratory and does not yet qualify as a formal ECOFF.", "credit": "Zheng H et al., Ann Clin Microbiol Antimicrob 2026;25:46, Figure 3. CC BY 4.0. Panel A only, cropped.", "w": 752, "h": 439}]}
```

### Why categorical reporting loses information

"Resistant" collapses a continuous measurement into one of two labels. Three things are lost:

- **How far above the cut-off.** An MIC one dilution above is a different proposition from one eight dilutions above.
- **Whether a higher dose might work.** High-dose isoniazid for *inhA* promoter mutants, and high-dose moxifloxacin for low-level *gyrA* substitutions, both depend on knowing the MIC.
- **Trend within a patient.** A rise from 0.25 to 2 µg/mL over months is a signal even if both values are called susceptible.

### How well do MIC methods perform

A diagnostic accuracy meta-analysis of the Sensititre MYCOTB plate, which measures MICs for many drugs at once, pooled 14 studies and 1,728 isolates ([Daniel Raj 2026](https://doi.org/10.1128/jcm.00813-26)):

| Drug | Sensitivity | Specificity |
| --- | --- | --- |
| Rifampicin | 0.976 (95% CI 0.94 to 0.99) | 0.958 (95% CI 0.84 to 0.98) |
| Isoniazid | 0.977 (95% CI 0.95 to 0.99) | 0.957 (95% CI 0.83 to 0.99) |

Amikacin, kanamycin and ofloxacin showed good accuracy with specificity above 0.98. Ethambutol, streptomycin, ethionamide and rifabutin were moderate. **Cycloserine, moxifloxacin and para-aminosalicylic acid performed inconsistently** despite excellent specificity above 0.97; after sensitivity analysis, pooled sensitivity was 0.801 for moxifloxacin and 0.76 for para-aminosalicylic acid, while **cycloserine remained at 0.436** (95% CI 0.190 to 0.725). Heterogeneity persisted.

Read that last row carefully. A test that detects fewer than half of truly resistant isolates is not a test you can rely on to exclude cycloserine resistance.

### Why new drugs have no test

Drug susceptibility testing has historically been developed years after a drug reaches patients. A framework paper argues for building susceptibility testing into drug development itself, with early-stage resistance profiling and ECOFFs defined before wide rollout, and for structured partnerships between drug developers, diagnostic manufacturers, regulators, funders and policymakers ([Saluzzo 2026](https://doi.org/10.1016/S1473-3099%2825%2900547-X)). The gap this closes is the one seen with bedaquiline: resistance emerging in programmes before any routine test existed to detect it.

### Two examples where the cut-off decides the result

**Bedaquiline.** Among 1,961 isolates in the CRyPTIC dataset, the median minimum inhibitory concentration was 0.06 mg/L in isolates with no truncated protein and 0.25 mg/L in those with truncated MmpR5. The epidemiological cut-off is also 0.25 mg/L. So 34% of isolates with truncated MmpR5 were classed as susceptible, although their inhibitory concentration had risen ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)).

**Ethambutol.** A Chinese study measured 159 multidrug-resistant isolates on Sensititre plates. Of 50 isolates at 4 µg/mL, 47 carried mutations in the associated genes. With a cut-off of 4 µg/mL they count as susceptible; with 2 µg/mL they count as resistant, and agreement with genotype improves ([Li 2025](https://doi.org/10.1186/s12866-025-03821-y)).

Both examples lead to the same habit: when a value sits at the cut-off or one step from it, report the value and the mutation name with it.

### The minimum inhibitory concentration is only half of the comparison

The other half is the drug concentration in the patient. At the same isoniazid dose, the area under the curve in fast acetylators is about half that in slow acetylators (19.5 against 40.4 µg·h/mL) ([Miyahara 2026](https://doi.org/10.1002/bcp.70931)). A borderline minimum inhibitory concentration therefore means different things in two patients. Reading 05-02 covers the NAT2 gene and reading 13-10 covers measuring drug levels.

### Epidemiological cut-offs can differ between settings

An epidemiological cut-off is derived from the distribution of minimum inhibitory concentrations across wild-type strains, so it depends on the strain set that was measured. A team in Chennai measured seven second-line drugs against wild-type strains and strains resistant to first-line drugs using broth dilution, then compared the observed cut-offs with those WHO recommends ([Dusthackeer et al 2026](https://doi.org/10.3389/fmicb.2026.1739149)).

Five drugs deviated. Bedaquiline came out one dilution higher and clofazimine two dilutions higher; delamanid and levofloxacin one dilution lower; moxifloxacin differed only marginally. Linezolid and pretomanid matched the WHO values.

The verification step is worth noting. The authors sequenced the whole genomes of 28 wild-type strains whose minimum inhibitory concentrations sat above the WHO cut-off but at or below the one they observed, and checked them against the WHO mutation catalogue. None carried a known resistance mutation. Applying the WHO cut-offs to this strain set would therefore have misclassified 28 wild-type strains as resistant.

## See it in practice

Two isolates are both reported "moxifloxacin resistant" by a critical-concentration method. Sequencing shows one carries *gyrA* A90V and the other D94G. MIC testing gives 1 µg/mL and 8 µg/mL.

The first may still respond to high-dose moxifloxacin; the second will not. The categorical report made them look identical. This is the practical case for reporting the number alongside the label, and for reading the pooled sensitivity of 0.801 for moxifloxacin on the MIC plate as a reason to interpret a susceptible result there with caution.

## Take it away

- MIC is a continuous measurement on a doubling series; one dilution of difference is within normal variation.
- ECOFF, critical concentration and clinical breakpoint answer different questions and should not be used interchangeably.
- Borderline resistance means above wild type but near the critical concentration, which is where phenotypic and genotypic results disagree most.
- The Sensititre MYCOTB plate performs well for rifampicin and isoniazid (sensitivity about 0.98) but poorly for cycloserine (pooled sensitivity 0.436).
- New drugs reach patients before susceptibility tests exist; building test development into drug development is the proposed fix.
- When a value sits at the cut-off, moving the cut-off one step can flip the conclusion; bedaquiline and ethambutol are two examples.

## Check yourself

```quiz
[
 {"q": "Why is there no such thing as a reported MIC of 0.3 µg/mL?", "options": ["The laboratory always rounds results to the nearest integer", "MICs come from a doubling dilution series, which skips 0.3", "A value of 0.3 is below the detection limit of all assays", "A level of 0.3 is too low to inhibit any bacterial strain"], "answer": 1, "explain": "0.125, 0.25, 0.5, 1, 2, 4 and so on. One step of difference between runs is normal variation."},
 {"q": "What does an ECOFF tell you?", "options": ["Whether treatment will succeed or fail", "Whether the strain differs from wild type", "The safe dose of the drug for the patient", "The drug level reached in the blood"], "answer": 1, "explain": "It is based on the wild-type MIC distribution alone. A clinical breakpoint needs outcome data."},
 {"q": "The Sensititre MYCOTB plate had pooled sensitivity of 0.436 for cycloserine. What follows for practice?", "options": ["Cycloserine resistance is rare and needs no testing", "A susceptible result does not exclude resistance", "The plate should not be used for any drug at all", "A resistant result is usually a false positive"], "answer": 1, "explain": "Fewer than half of truly resistant isolates are detected. Specificity was excellent, so a resistant result is believable; a susceptible one is not."},
 {"q": "Two isolates are both 'moxifloxacin resistant' but have MICs of 1 and 8 µg/mL. Why does the difference matter?", "options": ["It does not matter, as both are reported as resistant", "A higher dose may still work for the 1 µg/mL strain", "The 8 µg/mL strain must be the result of a laboratory error", "Only the patient with the 1 µg/mL strain needs a change"], "answer": 1, "explain": "This is the information a categorical report discards, and the reason for giving the number alongside the label."}
]
```

## Key terms

```flashcards
[
 {"front": "Minimum inhibitory concentration", "back": "The lowest drug concentration preventing visible growth under defined conditions. Measured on a doubling dilution series, so one step of difference is within normal variation."},
 {"front": "ECOFF", "back": "Epidemiological cut-off: the upper limit of the wild-type MIC distribution. It says whether a strain has changed from wild type, not whether treatment will fail."},
 {"front": "Critical concentration", "back": "The single drug concentration used in a standard susceptibility test to separate susceptible from resistant."},
 {"front": "Clinical breakpoint", "back": "The MIC above which treatment at the usual dose is likely to fail. Requires outcome data, which new drugs do not yet have."},
 {"front": "Borderline resistance", "back": "An MIC above wild type but at or near the critical concentration. The zone where phenotypic and genotypic results disagree most often."}
]
```

## Further reading

- D DR et al. MIC-based tuberculosis drug susceptibility testing using Sensititre MYCOTB: a diagnostic accuracy meta-analysis. *J Clin Microbiol* 2026. [PMID 42623427](https://pubmed.ncbi.nlm.nih.gov/42623427/) · [DOI](https://doi.org/10.1128/jcm.00813-26)
- Saluzzo F et al. Future-proofing tuberculosis therapy: framework for concurrent drug and resistance testing development. *Lancet Infect Dis* 2026. [PMID 42223242](https://pubmed.ncbi.nlm.nih.gov/42223242/) · [DOI](https://doi.org/10.1016/S1473-3099%2825%2900547-X)
- Roberts LW et al. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3)
- Li MC et al. The implications of mutations in multiple genes associated with ethambutol resistance among multidrug-resistant tuberculosis isolates from China. *BMC Microbiol* 2025. [PMID 40025456](https://pubmed.ncbi.nlm.nih.gov/40025456/) · [DOI](https://doi.org/10.1186/s12866-025-03821-y)
- Miyahara R et al. Implementation pathway of NAT2 genotype-guided isoniazid dosing in tuberculosis. *Br J Clin Pharmacol* 2026. [PMID 43069663](https://pubmed.ncbi.nlm.nih.gov/43069663/) · [DOI](https://doi.org/10.1002/bcp.70931)
- Dusthackeer A et al. Wild-type MIC distribution and evaluation of epidemiological cut-offs of second-line TB-drugs. *Front Microbiol* 2026. [PMID 41889647](https://pubmed.ncbi.nlm.nih.gov/41889647/) · [DOI](https://doi.org/10.3389/fmicb.2026.1739149) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13013479/)
