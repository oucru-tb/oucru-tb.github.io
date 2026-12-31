# Nanopore sequencing for TB

> A small, cheap sequencer that is excellent for some questions and not yet enough for others.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 07-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Nanopore sequencers are small, cheap to buy and produce data as the sample runs rather than at the end of a batch. That makes them attractive for a national TB laboratory that cannot justify an Illumina machine.

The question is what they are good enough for.

## The concept

### How nanopore differs

DNA passes through a protein pore and the change in ionic current is read as a sequence. Three consequences follow:

| Property | Consequence |
| --- | --- |
| Reads are long | Spans repeats and structural variants that short reads cannot resolve |
| Data stream in real time | A run can be stopped once enough coverage is reached |
| Per-base error is higher | Matters most for homopolymers and for low-frequency variants |

The devices differ in scale: MinION is the portable one, GridION a benchtop, PromethION the high-throughput platform, Flongle the small single-use flow cell.

```media
{"items": [{"kind": "image", "src": "media/nanopore-principle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13604371/", "title": "How nanopore sequencing works", "note": "A motor protein unwinds double-stranded DNA and feeds one strand through the pore. Each group of nucleotides changes the electric current in its own way, and software turns the signal into sequence. Because the molecule is read directly, reads can be very long.", "credit": "Azamfirei L et al., Biomedicines 2026;14:1910, Figure 1. CC BY 4.0.", "w": 1400, "h": 883}]}
```

### Two very different uses

A review of nanopore in mycobacterial diagnostics, covering 35 records with searches refreshed in April 2026, separates the two clearly ([Wang 2026](https://doi.org/10.3390/diagnostics16121850)):

- **Metagenomic sequencing** reads everything in the sample. It is most useful for broad organism detection and diagnostic rescue in unresolved pulmonary and extrapulmonary presentations, particularly when first-line testing is negative, discordant or low-yield, or when mixed infection is suspected.
- **Targeted sequencing** reads a defined panel. It aligns better with predefined TB confirmation and resistance workflows, because fixed regions allow more standardised interpretation.

Agreement with reference methods is **strongest for rifampicin and isoniazid targets**. For nontuberculous mycobacteria, the evidence is stronger for detection and species identification than for deciding whether the organism is causing disease, which is the clinical question that matters there.

### How accurate, by device

A separate systematic review and meta-analysis included 32 studies: 13 on detection only, 15 on susceptibility only, 4 on both. No study used Flongle or PromethION. Detection studies all used GridION, susceptibility studies all used MinION ([Carandang 2025](https://doi.org/10.1038/s41598-025-90089-x)).

| Measure | GridION, detecting M. tuberculosis |
| --- | --- |
| Sensitivity | 88.61% (95% CI 83.81 to 92.12) |
| Specificity | 93.18% (85.32 to 96.98) |
| Positive predictive value | 94.71% (89.99 to 97.27) |
| Negative predictive value | 84.33% (72.02 to 91.84) |
| Area under the curve | 0.932 |

For susceptibility, MinION performed well for **pyrazinamide and rifampicin** and **underperformed for isoniazid and ethambutol**. Studies on bedaquiline, pretomanid and linezolid were lacking, the same gap as for targeted sequencing generally.

Two cautions from the authors are worth carrying: subgroup and sensitivity analyses should be interpreted with caution because of the small number of studies and their uneven distribution, and a negative predictive value of 84% means a negative nanopore result does not exclude TB in a patient with a convincing clinical picture.

### The limitations a laboratory meets

The diagnostics review lists what actually goes wrong in implementation: pre-analytical variation, contamination control, host background interfering with the signal, inconsistent bioinformatics, and limited workforce capacity. Host background is the specific problem for metagenomic use on sputum, where human DNA can outnumber mycobacterial DNA by orders of magnitude.

### Choosing

| Question | Approach |
| --- | --- |
| Is this TB, and is it resistant? | Targeted, with catalogue-based reporting |
| First-line tests negative, patient still unwell | Metagenomic, as diagnostic rescue |
| Which species is this mycobacterium? | Either; evidence is good for identification |
| Is this NTM causing disease? | Sequencing does not answer this |

### Nanopore against Illumina on routine cultures

A hospital validation study shows what nanopore can do today and where it still goes wrong, starting from positive MGIT cultures ([Baker et al 2026](https://doi.org/10.1128/spectrum.01402-26)).

The authors processed 264 positive MGIT cultures, mostly from sputum, and sequenced them on nanopore and Illumina in parallel. The biggest practical problem was DNA quantity: **66 percent of samples fell below the DNA input that the PCR-free nanopore workflow requires**, so a PCR-amplified workflow had to be used. Median DNA concentration was 12.4 nanograms per microlitre, against 0.5 with their previous extraction method.

Across the 240 samples with data from both platforms:

- **Species assignment agreed for 98.3 percent**, with 21 distinct mycobacterial species detected. Every disagreement was explainable by mixed infection.
- **Lineage assignment agreed completely** across the 42 TB samples of sufficient quality, covering all four main lineages and 20 sub-lineages.
- **The mean cross-platform SNP distance was 0.3**, with 81 percent of samples showing no SNP differences at all and a maximum of 7.
- **Reliable species identification was reached after 6 hours of sequencing** in 98.3 percent of samples, while resistance prediction needed longer runs for sufficient depth.

One wrong result is worth memorising. **54.8 percent of nanopore genomes were called delamanid-resistant** while Illumina called them susceptible. The cause was a 62 base pair deletion in a tandem repeat downstream of *fbiC*, starting seven bases before the end of the gene. A rule in the WHO mutation catalogue treats any loss-of-function variant in that gene as resistance, so the software returned resistant, even though the deletion does not affect the coding sequence.

This is an example of an error that comes not from mis-sequencing but from **a technical property of the platform meeting an automated interpretation rule**. The SNPs that differed between platforms were also not scattered at random but clustered in particular regions, so masking those regions is the fix.

## See it in practice

A laboratory buys a MinION to replace culture-based susceptibility testing for all drugs.

That is more than the evidence supports. The device performs well for rifampicin and pyrazinamide, less well for isoniazid and ethambutol, and has essentially no data for bedaquiline, pretomanid or linezolid. A defensible plan reports the drugs with good agreement, flags the rest as requiring confirmation, and keeps a phenotypic pathway for the drugs the regimen actually depends on.

## Take it away

- Nanopore gives long reads and real-time data at a low purchase price, with higher per-base error than short-read platforms.
- Metagenomic nanopore is for diagnostic rescue when first-line tests fail; targeted nanopore is for TB confirmation and resistance, where fixed regions allow standardised interpretation.
- Agreement is strongest for rifampicin and isoniazid targets; in nontuberculous mycobacteria it supports identification rather than a diagnosis of disease.
- GridION detected M. tuberculosis with 88.61% sensitivity and 93.18% specificity; MinION performed well for pyrazinamide and rifampicin and less well for isoniazid and ethambutol.
- Implementation fails on pre-analytical variation, contamination, host background, inconsistent bioinformatics and workforce, not on the sequencer.
- On MGIT cultures, nanopore and Illumina agreed on species in 98.3 percent of samples and differed by 0.3 SNPs on average.
- A deletion in a tandem repeat after fbiC made over half the nanopore genomes falsely called delamanid-resistant through an automated interpretation rule.

## Check yourself

```quiz
[
 {"q": "When is metagenomic nanopore sequencing most useful in a TB laboratory?", "options": ["When routine resistance results are needed for every case", "When first tests are negative or discordant, or infection is mixed", "When strains from a local transmission cluster must be compared", "When rifampicin resistance on Xpert has to be confirmed again"], "answer": 1, "explain": "Targeted sequencing is the one aligned with predefined confirmation and resistance workflows."},
 {"q": "Nanopore detection of M. tuberculosis had a negative predictive value of 84.33%. What follows clinically?", "options": ["A negative result is enough to rule out TB and stop other tests", "A negative result does not exclude TB if suspicion is high", "The test should be avoided, as positive results are often wrong", "Specificity is low, so the positive threshold must be raised"], "answer": 1, "explain": "Roughly one negative in six would be wrong in the populations studied."},
 {"q": "For which drugs did MinION underperform in the meta-analysis?", "options": ["Pyrazinamide and rifampicin", "Isoniazid and ethambutol", "Bedaquiline and linezolid", "All drugs equally"], "answer": 1, "explain": "Bedaquiline, pretomanid and linezolid were not underperforming; studies on them were simply lacking."},
 {"q": "What is the specific obstacle to metagenomic nanopore sequencing of sputum?", "options": ["Reads too short to identify a species", "Human DNA swamping the TB signal", "The high price of each flow cell", "The lack of any mutation catalogue"], "answer": 1, "explain": "Pre-analytical variation, contamination control, inconsistent bioinformatics and workforce are the other implementation constraints."}
]
```

## Key terms

```flashcards
[
 {"front": "Nanopore sequencing", "back": "Reading DNA from the change in ionic current as it passes through a protein pore. Gives long reads and real-time data at a higher per-base error rate."},
 {"front": "Metagenomic sequencing", "back": "Sequencing everything in the sample. Used as diagnostic rescue when first-line tests are negative, discordant or low-yield, or when mixed infection is suspected."},
 {"front": "Host background", "back": "Human DNA swamping the pathogen signal in a clinical sample. The main obstacle to metagenomic sequencing of sputum."},
 {"front": "Negative predictive value", "back": "The probability that a negative result is truly negative. At 84% for nanopore detection, a negative does not exclude TB in a convincing clinical picture."},
 {"front": "Flow cell scale", "back": "Flongle, MinION, GridION and PromethION differ in throughput. The published TB evidence comes from MinION and GridION only."}
]
```

## Further reading

- Wang M. Nanopore Sequencing in Mycobacterial Diagnostics: Clinical and Laboratory Roles of mNGS and tNGS. *Diagnostics (Basel)* 2026. [PMID 42351509](https://pubmed.ncbi.nlm.nih.gov/42351509/) · [DOI](https://doi.org/10.3390/diagnostics16121850)
- Carandang THDC et al. Diagnostic accuracy of nanopore sequencing for detecting Mycobacterium tuberculosis and drug-resistant strains: a systematic review and meta-analysis. *Sci Rep* 2025 (correction: Sci Rep. 2025 May 26;15(1):18418). [PMID 40185766](https://pubmed.ncbi.nlm.nih.gov/40185766/) · [DOI](https://doi.org/10.1038/s41598-025-90089-x)
- Baker CS et al. Validation of an optimized Oxford Nanopore sequencing workflow versus Illumina for mycobacteria from primary MGIT culture. *Microbiol Spectr* 2026. [PMID 42622428](https://pubmed.ncbi.nlm.nih.gov/42622428/) · [DOI](https://doi.org/10.1128/spectrum.01402-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13689354/)
