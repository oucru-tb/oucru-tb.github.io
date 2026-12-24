# Heteroresistance and mixed infections

> The report says yes or no. The bacteria in the patient do not.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-06
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A resistance report says yes or no. The bacteria in the patient do not.

Within one person there may be a susceptible majority and a resistant minority, or two unrelated strains acquired separately, or a population drifting towards resistance under treatment. All three produce the same thing in the data: a variant present in some reads and not others.

Deciding what that means is one of the few places where the sequence alone cannot answer the question.

## The concept

### Three different biological situations

| | **Heteroresistance** | **Mixed infection** | **Microevolution** |
| --- | --- | --- | --- |
| What it is | one strain, some bacteria carry a resistance mutation | two or more distinct strains in one person | one strain diversifying within the host |
| Genomic signature | mixed calls at resistance sites only | mixed calls at many lineage-defining sites across the genome | a few mixed calls, often transient |
| Typical cause | mutation under drug pressure, or transmission of a mixture | reinfection, or exposure in a high-burden setting | ordinary within-host diversity |
| Clinical meaning | treatment may fail if the minority expands | the resistant strain may dominate later | usually none |

The discriminator is **where** the mixed calls sit. Mixed calls scattered across lineage-defining positions mean two strains. Mixed calls confined to a resistance gene, on a clean single-lineage background, mean heteroresistance.

### What the data actually show

Nimmo and colleagues followed within-host diversity through treatment in cohorts from KwaZulu-Natal, most with baseline rifampicin resistance, sequencing cultures at intervals to month six. The findings are worth stating precisely:

- **Baseline heteroresistance was most common for bedaquiline**, found in 6 of 10 isolates carrying a bedaquiline resistance-associated variant (60%), and for fluoroquinolones, 9 of 62 (13%).
- **Heterozygous resistance variants usually persisted or became fixed:** 17 of 20 patients (85%) with sequential isolates.
- **New resistance variants emerged during treatment in 9 of 286 patients (3%).**
- **Low-frequency variants preceding emergent resistance could be detected in only one case.** Predicting which minority variants will matter remains unsolved.
- Baseline overall genetic diversity was associated with cavitary disease, with not taking antiretroviral therapy in people with HIV, and with lineage 2 infection, but it did **not** predict six-month outcome.

The practical reading: a minority resistance variant is usually not noise, and usually does not disappear. But the converse, that you can see resistance coming in the data before it arrives, is not supported.

```media
{"items": [{"kind": "image", "src": "media/allele-frequency-competition.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7884073/", "title": "Resistance mutation frequencies shifting between two samples in five patients", "note": "Each line is one mutation. In the first two panels, several low-frequency mutations coexist, then one takes over the population and the rest vanish. That is the signature of clones competing inside one patient.", "credit": "Vargas R et al., eLife 2021;10:e61805, Figure 2. CC BY 4.0. Panel A only, cropped.", "w": 701, "h": 313}]}
```

### Why culture hides it

A positive culture is the product of weeks of selection in a drug-free bottle. If a resistant minority carries a fitness cost, it may be out-competed and vanish. If the medium happens to favour it, it may take over. Either way the proportions in the bottle are not the proportions in the lung.

This is one of the strongest arguments for direct-from-sample sequencing in patients where heteroresistance matters.

### The technical mimics

Before calling heteroresistance, three artefacts must be excluded:

- **Index hopping.** A low-frequency variant matching another sample on the same flow cell. Check the run manifest.
- **Contamination.** Non-MTBC reads mapping into a resistance gene. Check the contaminant fraction.
- **Misalignment.** A mixed call at the edge of a repeat or an indel. Look at the pile-up.

A mixed call at 3 to 10% in a single gene, with no supporting evidence, is more often technical than biological. The same call at 30% with good depth, clean metrics and a clinical reason to expect it, is usually real.

```calc
snp-distance
```

### From patient to data: four rounds of sampling

The population seen in the data is what remains after several rounds of selection ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)):

1. Sputum does not represent all the bacteria in the patient, because different lesions can hold different populations.
2. The cultured isolate probably does not represent the population in sputum.
3. The DNA that is sequenced may not represent the culture.
4. The pipeline reports only variants above its own detection limit.

A resistant population of 1% or more is considered clinically relevant, while whole-genome pipelines usually set detection limits at 10% or higher. A result of "no heteroresistance detected" therefore does not exclude a minority resistant population. The ability to recognise mixed infection also depends on the ratio of the two strains and on the number of SNPs that separate them.

### Most low-frequency variants in routine data are artefacts

This lesson says that a non-fixed variant can be a genuine biological finding. The other half of the statement needs saying too: most such variants in routine data are **not** genuine.

One study tested this in a way that is rarely possible. The authors had a complete genome of each patient's own isolate, so they could map short reads from later isolates to that patient's own genome rather than to H37Rv ([García-Marín et al 2026](https://doi.org/10.1038/s41467-026-73869-5)).

The result across five patients with serial isolates: of the non-fixed variants detected by mapping to the common reference with the standard mask, **524 of 640, or 82 percent, were false positives**. The median share of non-fixed variants that could be validated was 5.1 percent per patient. A stricter filter helped but did not solve it: 69.7 percent were still false positives.

Most striking: some false calls reached an allele frequency of 0.85. A high frequency is therefore **no reassurance that a variant is real**.

At the scale of transmission clusters, using a reference genome from the cluster itself reduced non-fixed variant calls **ten-fold** against the pipeline using a common reference, and five-fold against the pipeline using a refined mask. Once that noise was removed, the remaining non-fixed variation became usable: the authors incorporated it into 31 of 77 clusters and improved epidemiological resolution in 18.

The practical consequence for a laboratory: a low-frequency variant in a routine report is a **hypothesis, not a conclusion**. Before acting on it as heteroresistance, rule out the technical causes described above, and if a treatment decision depends on it, obtain an independent test.

## See it in practice

- **Report the allele fraction, always.** "*rv0678* frameshift, 42% of 88 reads" is interpretable. "*rv0678* frameshift detected" is not.
- **Check lineage-defining positions before concluding heteroresistance.** If several are mixed, this is a mixed infection, which is a different clinical problem.
- **Treat a minority bedaquiline or fluoroquinolone variant as important.** These are the drugs on which a short regimen depends, and the data show such variants usually persist.
- **Do not raise the calling threshold to make the problem go away.** It hides true minority populations along with the artefacts.
- **Consider a direct-from-sample test when the answer changes the regimen,** because culture may have already distorted the proportions.

```case
{"title": "A mixed call in rv0678", "start": "s1", "steps": {"s1": {"text": "A patient on a bedaquiline-containing regimen has a follow-up isolate. Sequencing shows an rv0678 frameshift at 38% of 74 reads. Lineage-defining positions are all clean and fixed. Contaminant fraction 1.2%. No other sample on the run carries this variant.", "choices": [{"label": "Dismiss it; under 50% is not resistance", "next": "s2"}, {"label": "Report it as probable bedaquiline heteroresistance and alert the clinical team", "next": "s3"}, {"label": "Call it a mixed infection", "next": "s4"}]}, "s2": {"text": "This is the error the data argues against. In the KwaZulu-Natal cohort, 85% of patients with heterozygous resistance variants showed persistence or fixation on later isolates. A 38% rv0678 variant on a patient taking bedaquiline is a warning, not noise.", "choices": [{"label": "Reconsider", "next": "s3"}]}, "s3": {"text": "Correct. The clean lineage background rules out mixed infection, the low contaminant fraction and absent neighbour match rule out the main artefacts, and the drug pressure explains the biology. Repeat sampling and phenotypic MIC testing should follow.", "end": true}, "s4": {"text": "A mixed infection would show mixed calls at many lineage-defining positions across the genome, not at one resistance locus on an otherwise clean single-lineage background.", "choices": [{"label": "Reconsider", "next": "s3"}]}}}
```

## Take it away

- Mixed calls can mean heteroresistance, mixed infection or within-host microevolution, and the distinguishing feature is where in the genome they sit.
- Mixed calls at many lineage-defining positions mean two strains; mixed calls confined to a resistance gene on a clean background mean heteroresistance.
- In a South African treatment cohort, baseline heteroresistance was found for bedaquiline in 6 of 10 isolates with a resistance variant (60%) and for fluoroquinolones in 9 of 62 (13%).
- Heterozygous resistance variants persisted or became fixed in 85% of patients with sequential isolates; new resistance emerged in 3%.
- Low-frequency variants could be seen before emergent resistance in only one case, so predicting emergence from sequence remains unsolved.
- Index hopping, contamination and misalignment must be excluded before a mixed call is called biological.
- A resistant population of 1% is already clinically relevant, but whole-genome sequencing usually detects only about 10% or more.
- Mapping to a common reference with the standard mask, 82 percent of non-fixed variants in serial isolates were false positives.
- Some false calls reached an allele frequency of 0.85, so a high frequency does not guarantee a variant is real.
- A reference close to the isolates reduced non-fixed calls ten-fold, and only then did the remainder become usable for transmission analysis.

## Key terms

- **Heteroresistance** — coexistence of susceptible and resistant bacteria of the same strain within one patient.
- **Mixed infection** — infection with two or more genetically distinct strains.
- **Microevolution** — small genetic changes accumulating within one host over time.
- **Lineage-defining position** — a genome position whose allele marks membership of a lineage.

## Further reading

- Nimmo C et al. Dynamics of within-host Mycobacterium tuberculosis diversity and heteroresistance during treatment. *EBioMedicine* 2020 (correction *EBioMedicine* 2021;66:103295). [PMID 32361247](https://pubmed.ncbi.nlm.nih.gov/32361247/) · [DOI](https://doi.org/10.1016/j.ebiom.2020.102747)
- Phelan JE et al. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019. [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Jouet A et al. Deep amplicon sequencing for culture-free prediction of susceptibility or resistance to 13 anti-tuberculous drugs. *Eur Respir J* 2021 (correction *Eur Respir J* 2022;60:2052338). [PMID 32943401](https://pubmed.ncbi.nlm.nih.gov/32943401/) · [DOI](https://doi.org/10.1183/13993003.02338-2020)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- García-Marín AM et al. Complete genomes reveal a refined map of Mycobacterium tuberculosis genetic diversity across evolutionary scales. *Nat Commun* 2026. [PMID 42251028](https://pubmed.ncbi.nlm.nih.gov/42251028/) · [DOI](https://doi.org/10.1038/s41467-026-73869-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13396471/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Liu S et al. Heteroresistance in Mycobacterium tuberculosis: from molecular mechanisms and advanced detection to clinical implications. *Front Cell Infect Microbiol* 2026. [PMID 42558156](https://pubmed.ncbi.nlm.nih.gov/42558156/) · [DOI](https://doi.org/10.3389/fcimb.2026.1894646)
- Du X et al. Screening for heterogeneous drug resistance in tuberculosis and its impact on clinical prognosis: A comprehensive review. *iScience* 2026. [PMID 41797898](https://pubmed.ncbi.nlm.nih.gov/41797898/) · [DOI](https://doi.org/10.1016/j.isci.2026.115049)
