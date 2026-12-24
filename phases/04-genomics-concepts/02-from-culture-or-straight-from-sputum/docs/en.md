# From culture, or straight from the sample

> Six weeks and a clean genome, or two days and a 60% chance of an answer.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Sequencing from culture is reliable and slow. Sequencing straight from sputum is fast and unreliable. Neither sentence is a slogan: both describe a measurable trade-off that a laboratory has to choose between, usually for each sample rather than once for the whole service.

The reason is arithmetic. A sputum sample is mostly human DNA and mouth bacteria. The *M. tuberculosis* fraction can be under 1%, sometimes under 0.1%. A culture is almost pure *M. tuberculosis*.

## The concept

### What culture buys you

| | **From culture** | **Direct from sample** |
| --- | --- | --- |
| Time to result | 2 to 6 weeks for growth, then 1 to 3 days | hours to 2 days |
| *M. tuberculosis* DNA fraction | 95%+ | often under 1% |
| Success rate | very high | depends on bacterial load |
| Risk of selection | the culture may not represent the whole population | sample is what the patient produced |
| Cost per usable genome | low | higher, because many runs fail |

Culture is an amplifier. Six weeks of growth converts a few hundred bacilli into billions, which is exactly what a sequencer wants.

```media
{"items": [{"kind": "image", "src": "media/direct-vs-culture-reads.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5405248/", "title": "Where the reads come from when sequencing directly from specimens (a) and after MGIT culture (b)", "note": "Each bar is one sample; blue is the M. tuberculosis complex. After culture nearly all reads are TB. Sequenced directly, many samples are mostly human DNA (red) or nasopharyngeal flora (green).", "credit": "Votintseva AA et al., J Clin Microbiol 2017;55:1285-1298, Figure 2. CC BY 4.0.", "w": 660, "h": 352}]}
```

### What culture costs you

Two things, and the second is underappreciated.

**Time.** Six weeks is too late to guide the first regimen.

**Selection.** Growth in a bottle is a selective environment. If the patient carries a mixture of a drug-susceptible majority and a resistant minority, the bottle may favour one of them. A resistant subpopulation that is 3% in sputum may be 60% after culture, or may be lost entirely. This matters for heteroresistance (lesson 04-08) and is one reason direct sequencing is more than a convenience.

### What determines success without culture

The single best predictor is bacterial load, which in practice means the smear grade or the Xpert semi-quantitative category.

- **Smear-positive, high load:** direct sequencing often works.
- **Smear-negative, Xpert "very low":** usually not enough DNA.

Votintseva and colleagues extracted DNA directly from 40 smear-positive respiratory samples. *M. tuberculosis* was identified in all 39 from which DNA was successfully extracted, but only 24 (62%) gave enough data for a susceptibility prediction. Every prediction that was made matched the reference laboratory phenotype, and the phylogenetic placement matched the cultured isolate.

Note what that study did **not** test: smear-negative samples, extrapulmonary samples, and samples from a routine service rather than a research laboratory.

### Enrichment: the middle road

If you cannot increase the *M. tuberculosis* DNA, you can remove the rest or pull out what you want.

- **Differential lysis** destroys human cells and washes away their DNA before breaking open the mycobacteria.
- **Target capture** uses biotinylated probes complementary to the *M. tuberculosis* genome to physically fish out its DNA.
- **Targeted amplification** (lesson 04-11) gives up the whole genome and amplifies only the genes that matter, which is why it works at loads where whole-genome sequencing does not. Jouet and colleagues predicted a susceptibility phenotype culture-free for 76.7% of possible drug-sample combinations in 1,494 difficult sputum samples from the Democratic Republic of the Congo.

```match
{"prompt": "Match the sample to the sensible approach", "pairs": [["Smear 3+ sputum, MDR suspected, result needed this week", "Direct targeted sequencing"], ["Smear-negative sputum, routine surveillance", "Culture, then whole-genome sequencing"], ["Positive culture bottle from a reference laboratory", "Whole-genome sequencing from culture"], ["CSF with very low bacillary load", "Neither; use Xpert Ultra and treat"]]}
```

### Contamination is the hidden cost

Direct sequencing means sequencing everything in the sample. If the pipeline does not remove non-mycobacterial reads, some of them will map, badly, onto the reference genome and produce variants that do not exist. Goig and colleagues showed that even slight contamination can introduce hundreds of false positive and false negative SNPs. Lesson 04-04 covers this.

### Why sequencing straight from the specimen is still hard

Culture-free sequencing removes the wait for growth and the selection bias that culture introduces. The main obstacle is that most reads come from the patient and from commensal bacteria. Depth on the *M. tuberculosis* genome may then be too low for reliable variant calling, even in specimens with a high bacterial load ([Meehan 2019](https://doi.org/10.1038/s41579-019-0214-5)). Remedies include better cell lysis, selective enrichment of mycobacterial DNA or depletion of human DNA, followed by filtering of residual reads during analysis.

### Hybrid capture: enriching tuberculosis DNA from a specimen

Sequencing directly from a specimen runs into the fact that tuberculosis DNA is a tiny fraction of the total DNA present. **Hybrid capture** addresses this with biotinylated RNA probes that bind the target DNA so it can be pulled out separately.

One study measured how accurate this is ([Walter et al 2026](https://doi.org/10.1099/mgen.0.001806)). The authors mixed DNA from two well-characterised strains in set proportions, then diluted the mixture into human DNA so that tuberculosis DNA made up 0.01 to 0.3 percent of the total, corresponding to smear grades 1+ to 3+.

**Results in the prepared mixtures.** Even at 0.01 percent, 97 percent of captured reads were still assigned to the genus *Mycobacterium*, and mean coverage was high. Outside the PE/PPE families, variant recall was 91 percent or better and precision 97 percent or better. Observed minor allele frequencies correlated closely with the input frequencies, so information about mixed populations survives the procedure.

**Two clear limits.** First, inside the PE/PPE families both recall and precision fall sharply, with precision of just 0.39 and 0.50 for the two strains. Second, the probes are designed from previously characterised sequence, so a strain from the same lineage as the design sequence performs better than one from another lineage. This is a new form of reference bias: bias at the point of collection, before any analysis.

**In real specimens the problem is different.** Among seven paired sputum and culture samples from the same patients, four captured sputum samples were overwhelmed by environmental bacteria, which lesson 04-04 takes up.

The authors' conclusion is cautious: hybrid capture recovers accurate genomes without culture, but agreement on minority variants between cultured and captured samples remains low, and larger studies are needed before it replaces culture in practice.

## See it in practice

- **Decide per sample, not per laboratory.** The smear grade is on the report already. Use it.
- **Expect a failure rate and plan for it.** A direct workflow that succeeds 60% of the time is useful if the fallback is culture, and dangerous if the fallback is nothing.
- **Never report "susceptible" from a failed direct run.** No data is not evidence of susceptibility. Report "insufficient data" and wait for culture.
- **Keep a culture in parallel for anything that will be used for surveillance or transmission analysis.** Direct runs that fail leave gaps in a phylogeny, and gaps have a pattern: low-load, often HIV-positive, often children.
- **Count the enrichment step in the turnaround time.** Target capture adds a working day.

```case
{"title": "Which route for this sample?", "start": "s1", "steps": {"s1": {"text": "A 34-year-old man, previously treated, smear 3+ sputum, Xpert MTB/RIF Ultra positive with rifampicin resistance detected. The clinician wants a full resistance profile as fast as possible.", "choices": [{"label": "Send for culture and whole-genome sequencing only", "next": "s2"}, {"label": "Do targeted deep sequencing directly on the sputum, and set up culture in parallel", "next": "s3"}, {"label": "Treat empirically and sequence nothing", "next": "s4"}]}, "s2": {"text": "Correct eventually, but slow. You will have a full profile in four to six weeks. The patient needs a second-line regimen now, and the choice between a bedaquiline-containing short regimen and an individualised one depends on fluoroquinolone status.", "choices": [{"label": "Add a direct test", "next": "s3"}]}, "s3": {"text": "This is the better route. The high smear grade predicts enough DNA for a direct method. Targeted sequencing gives fluoroquinolone and second-line calls within days; the parallel culture provides phenotypic confirmation and a genome for surveillance.", "end": true}, "s4": {"text": "In a previously treated patient with confirmed rifampicin resistance, empirical treatment without knowing fluoroquinolone status risks giving an effective-looking regimen with only two active drugs.", "choices": [{"label": "Reconsider", "next": "s3"}]}}}
```

## Take it away

- Culture concentrates *M. tuberculosis* DNA from under 1% of a sputum sample to over 95%, which is why it still underpins most sequencing.
- The price is six weeks and a selection step that can distort the proportions of a mixed population.
- Direct whole-genome sequencing worked for 62% of smear-positive samples in the Oxford study and is much less likely to work when the smear is negative.
- Enrichment by differential lysis, target capture or targeted amplification is the practical middle road; targeted amplicon sequencing predicted culture-free phenotypes for 76.7% of drug-sample combinations in difficult Congolese sputa.
- A failed direct run means no information, never "susceptible".
- Hybrid capture still recovers accurate genomes when tuberculosis DNA is 0.01 percent of the total, with recall of 91 percent or better outside the PE/PPE families.
- Probes are designed from known sequence, so strains from a lineage other than the design sequence perform less well.

## Key terms

- **Bacillary load** — how many organisms are in the sample; approximated by smear grade or Xpert category.
- **Differential lysis** — destroying host cells first so their DNA can be washed away.
- **Target capture** — using probes to physically enrich the DNA of interest.
- **Enrichment** — any step that raises the proportion of the DNA you want.

## Further reading

- Votintseva AA et al. Same-day diagnostic and surveillance data for tuberculosis via whole-genome sequencing of direct respiratory samples. *J Clin Microbiol* 2017. [PMID 28275074](https://pubmed.ncbi.nlm.nih.gov/28275074/) · [DOI](https://doi.org/10.1128/JCM.02483-16)
- Jouet A et al. Deep amplicon sequencing for culture-free prediction of susceptibility or resistance to 13 anti-tuberculous drugs. *Eur Respir J* 2021 (correction *Eur Respir J* 2022;60:2052338). [PMID 32943401](https://pubmed.ncbi.nlm.nih.gov/32943401/) · [DOI](https://doi.org/10.1183/13993003.02338-2020)
- Goig GA et al. Contaminant DNA in bacterial sequencing experiments is a major source of false genetic variability. *BMC Biol* 2020. [PMID 32122347](https://pubmed.ncbi.nlm.nih.gov/32122347/) · [DOI](https://doi.org/10.1186/s12915-020-0748-z)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Walter KS et al. Optimizing culture-free approaches to recover high-quality Mycobacterium tuberculosis genomic variation. *Microb Genom* 2026. [PMID 42611044](https://pubmed.ncbi.nlm.nih.gov/42611044/) · [DOI](https://doi.org/10.1099/mgen.0.001806) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13485273/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Chen Y et al. Transforming tuberculosis diagnosis with clinical metagenomics: progress and roadblocks. *J Clin Microbiol* 2025. [PMID 40970697](https://pubmed.ncbi.nlm.nih.gov/40970697/) · [DOI](https://doi.org/10.1128/jcm.00537-25)
- Conceição EC et al. Mycobacterium tuberculosis cultured in MGIT media for whole-genome sequencing application: a systematic literature review and meta-analysis. *Microb Genom* 2025. [PMID 41277813](https://pubmed.ncbi.nlm.nih.gov/41277813/) · [DOI](https://doi.org/10.1099/mgen.0.001565)
