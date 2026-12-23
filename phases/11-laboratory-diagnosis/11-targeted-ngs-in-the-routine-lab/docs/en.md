# Targeted NGS in the routine laboratory

> Breadth from the specimen, without waiting for a culture. That is the whole promise.

**Phase:** 11 Laboratory diagnosis
**Type:** Genome
**Prerequisites:** 11-10
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A patient with MDR-TB needs a regimen today. The cartridges cover rifampicin, isoniazid, fluoroquinolones and amikacin. They do not cover bedaquiline, linezolid, clofazimine, delamanid or pretomanid, which is to say they do not cover the drugs that the regimen is actually built from. Whole-genome sequencing would cover all of them, but it needs a culture, so the answer arrives weeks later.

Targeted next-generation sequencing is the attempt to get genome-wide breadth from the specimen directly, without waiting for a culture.

## The concept

### How tNGS works

1. **Amplify** a panel of resistance-associated genes directly from the sputum DNA, by PCR or by hybridisation capture.
2. **Sequence** the amplicons deeply, typically to hundreds or thousands of reads per position.
3. **Compare** each variant found against the WHO mutation catalogue and report a predicted phenotype for each drug.

The whole process runs from a decontaminated specimen in about one to two days, depending on the platform and batching.

### What tNGS adds over a cartridge

| | Cartridge (Xpert XDR) | tNGS |
| --- | --- | --- |
| Drugs covered | 4 | Typically 10 to 15, including bedaquiline, linezolid, clofazimine |
| Mutation detail | Presence of a probe-defined pattern | The exact variant, named |
| Heteroresistance | Limited | Detectable down to a few percent, with deep coverage |
| Turnaround | About 90 minutes | 1 to 2 days |
| Infrastructure | Minimal | Sequencer, bioinformatics, trained staff |

A systematic review and meta-analysis of tNGS for drug-resistant TB found high accuracy for rifampicin and isoniazid, good accuracy for fluoroquinolones, and progressively less data for the newer drugs, reflecting how recently resistance to them has been catalogued. WHO has since issued recommendations on the use of targeted NGS for detecting drug resistance.

### Depth of coverage and heteroresistance

This is where tNGS earns its keep. Within one patient, a minority subpopulation may already carry a resistance mutation. A phenotypic test at a single critical concentration may miss it; a probe-based assay often will too. With a thousand reads over a position, a variant present in 5% of the population is visible.

Whether a 5% variant should change the regimen is a separate, and unsettled, question. Report it, and discuss it, rather than silently applying a threshold.

```media
{"items": [{"kind": "image", "src": "media/tngs-depth-vs-ct.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13670635/", "title": "tNGS depth by the amount of bacteria in the specimen", "note": "Each dot is one specimen. The vertical axis is the Ct value: higher means fewer bacteria. As Ct rises, depth falls, and the three samples that could not be interpreted (red) all have a high Ct. Low depth also means losing the ability to see minority variants.", "credit": "Iannucci I et al., Genome Med 2026;18:152, Figure 1. CC BY 4.0.", "w": 1400, "h": 922}]}
```

### The limits you must state in a report

1. **Panel-limited.** A resistance mechanism outside the panel is invisible, exactly as for a cartridge.
2. **Catalogue-limited.** A variant not in the WHO catalogue is reported as "uncertain significance", which is honest but unhelpful at the bedside. Most rare variants fall here.
3. **Specimen-limited.** Paucibacillary specimens may not yield enough DNA for adequate depth across every target. Coverage must be reported per gene, not as a single average.
4. **It does not replace culture.** Viability, phenotype for unlisted drugs, and strain storage all still need a culture.

## See it in practice

```match
{"prompt": "Match each question with the test best suited to answer it today.", "pairs": [["Is this TB, right now, at a health centre?", "Xpert Ultra or Truenat"], ["Is the fluoroquinolone still usable, within two hours?", "Xpert MTB/XDR"], ["Is bedaquiline resistance present, without waiting for culture?", "Targeted NGS from the specimen"], ["Are these two patients linked by transmission?", "Whole-genome sequencing from culture"], ["Are viable bacilli still present at month 5?", "Culture"]]}
```

```case
{"title": "A variant of uncertain significance", "start": "s1", "steps": {
 "s1": {"text": "tNGS on a sputum specimen reports an Rv0678 variant not listed in the WHO catalogue, at 100% of reads. Bedaquiline is planned. What do you report?", "choices": [
  {"label": "Report the variant, state that its significance is uncertain, and flag that Rv0678 is a bedaquiline resistance gene", "next": "s2"},
  {"label": "Report bedaquiline resistance", "feedback": "The catalogue does not support that call. Over-calling resistance removes a drug the patient may need.", "correct": false},
  {"label": "Omit it, since it is not in the catalogue", "feedback": "Silence loses information the clinician needs, especially in a gene known to mediate bedaquiline resistance.", "correct": false}]},
 "s2": {"text": "The clinical team asks what to do. What is reasonable?", "choices": [
  {"label": "Use bedaquiline with close monitoring, and send a culture for phenotypic bedaquiline DST", "next": "s3"},
  {"label": "Drop bedaquiline from the regimen", "feedback": "Dropping a core drug on an uncertain variant may weaken the regimen more than the risk it avoids. Monitor and confirm instead.", "correct": false}]},
 "s3": {"text": "Phenotypic DST four weeks later shows bedaquiline susceptibility.", "end": "Report uncertainty as uncertainty. Then resolve it with the test that can."}}}
```

## Take it away

- tNGS sequences a panel of resistance genes directly from the specimen, in one to two days.
- It covers far more drugs than any cartridge, including bedaquiline, linezolid and clofazimine.
- Deep coverage makes minority resistant subpopulations (heteroresistance) visible.
- Accuracy is high for rifampicin and isoniazid and thinner for the newest drugs, mirroring the catalogue.
- Report coverage per gene, name variants of uncertain significance, and keep sending cultures.

## Check yourself

```reveal
[
 {"q": "What does tNGS offer that a cartridge cannot?", "a": "Breadth (10 to 15 drugs including the new ones), the exact variant name, and detection of minority resistant subpopulations through deep coverage."},
 {"q": "Why does a report need per-gene coverage rather than an average?", "a": "A paucibacillary specimen may give deep coverage over one target and almost none over another. An average hides the gene where the result is unreliable."},
 {"q": "Does tNGS remove the need for culture?", "a": "No. Viability, phenotypic testing for drugs outside the panel, and isolate storage for later work all still require culture."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Targeted NGS | Whole-genome sequencing | Deep sequencing of a chosen panel of genes, done from the specimen |
| Depth of coverage | Total reads | Reads at a given position, which sets the smallest detectable subpopulation |
| Variant of uncertain significance | Probably harmless | A variant with insufficient evidence to predict phenotype either way |
| Heteroresistance | Mixed infection | A mixed population of one strain's susceptible and resistant variants |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Schwab TC et al. Targeted next-generation sequencing to diagnose drug-resistant tuberculosis: a systematic review and meta-analysis. *Lancet Infect Dis* 2024. [PMID 38795712](https://pubmed.ncbi.nlm.nih.gov/38795712/) · [DOI](https://doi.org/10.1016/S1473-3099(24)00263-9)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Jung S. Targeted Next-Generation Sequencing in Drug-Resistant Tuberculosis: WHO Guidance and Practical Implementation Priorities. *Biomedicines* 2026. [PMID 41595629](https://pubmed.ncbi.nlm.nih.gov/41595629/) · [DOI](https://doi.org/10.3390/biomedicines14010093) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12839338/)
- Wang M. Nanopore Sequencing in Mycobacterial Diagnostics: Clinical and Laboratory Roles of mNGS and tNGS. *Diagnostics (Basel)* 2026. [PMID 42351509](https://pubmed.ncbi.nlm.nih.gov/42351509/) · [DOI](https://doi.org/10.3390/diagnostics16121850) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13297816/)
