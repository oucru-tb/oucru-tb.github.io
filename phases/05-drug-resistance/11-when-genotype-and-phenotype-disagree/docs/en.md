# When genotype and phenotype disagree

> Disagreement is information. The kind of disagreement tells you what to do next.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Bench
**Prerequisites:** 05-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The genotype says resistant and the culture says susceptible. Or the reverse. The clinical team wants one answer and the honest reply is that the two tests measured different things.

Disagreement is not a failure of the laboratory. It is informative, and the kind of disagreement tells you what to do.

## The concept

### Five reasons the two can differ

**1. Borderline minimum inhibitory concentration.** The strain truly carries a resistance mutation, but the MIC sits close to the critical concentration. The phenotypic result then flips between runs. This is the commonest reason for a genotype-resistant, phenotype-susceptible pair.

**2. The mutation is outside what the assay examines.** A hotspot assay sees only its probes. *rpoB* I491F lies outside the RRDR, so Xpert reports susceptible on a genuinely resistant strain (lesson 05-03).

**3. The mechanism is not in the gene.** Efflux, tolerance and uncharacterised mechanisms produce phenotypic resistance with a clean genotype. This is why 29.5% of bedaquiline-resistant isolates carried no candidate mutation (lesson 05-06).

**4. Heteroresistance.** A minority resistant population is detected by sequencing as a low allele fraction but not by phenotypic testing, which reports the dominant population (lesson 05-05).

**5. Silent mutations and probe failure.** A synonymous change disturbs probe binding and the assay reports resistance where the protein is unchanged (lesson 05-03).

```media
{"items": [{"kind": "image", "src": "media/heteroresistance-population-profile.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9559723/", "title": "Fraction of bacteria that survive as drug concentration rises", "note": "The grey line is a susceptible strain: most cells die at the MIC. The blue line is a heteroresistant population, which declines slowly because resistant cells are mixed in. A test at one concentration cannot tell this line from the other two.", "credit": "Singh A et al., Front Cell Infect Microbiol 2022;12:938032, Figure 1. CC BY 4.0.", "w": 1400, "h": 1108}]}
```

### What real discordance looks like

A study of 265 clinical isolates tested in parallel on Löwenstein-Jensen medium and the MGIT 960 system between 2016 and 2023 found **11.7% discordance (31 of 265)**: 17 Löwenstein-Jensen resistant and MGIT susceptible, 14 the reverse ([Chen 2026](https://doi.org/10.1128/spectrum.03261-25)). Note that both arms were phenotypic: two culture methods disagreed with each other.

On retesting, the discrepancy **persisted in 59% (16 of 27)**, so most of it was not random error. Whole-genome sequencing of 10 discordant isolates found that **all 10 carried *rpoB* mutations associated with rifampicin resistance**, mostly within the RRDR, including Leu452Pro in 5 of 10 and Asp435Tyr in 1 of 10, plus compound patterns such as Asp435Tyr with Asn437Asp and Leu430Pro with Asn437Asp.

Three further observations from that study matter:

- All 10 belonged to the **East Asian/Beijing lineage** and shared a synonymous *rpoB* Ala1075Ala.
- Putative **compensatory *rpoC* mutations** (Lys71Asn, Glu49Gly) were present, which is the subject of lesson 05-12.
- The literature review in the same paper confirmed that Leu452Pro recurs in discordant phenotypes.

So in this series, when the phenotypic methods disagreed, the genotype was right every time. That is one series in one country, on a lineage known for borderline rifampicin phenotypes, so it should not be generalised into a rule that genotype always wins. What it does establish is that discordance of this kind usually marks a real resistance mutation with an MIC near the breakpoint.

### How to resolve a discordant result

1. **Name the mutation.** A result without the specific change cannot be resolved at all.
2. **Check whether it is a known disputed mutation.** L430P, D435Y, H445L, H445N, H445S, L452P and I491F are the ones most often named ([Soidah 2025](https://doi.org/10.3390/pathogens15010016)).
3. **Measure the MIC** rather than repeating a categorical test. If the MIC sits just above wild type, both results were correct about different things.
4. **Check the allele fraction.** A low fraction points to heteroresistance.
5. **Decide which error is worse for this patient.** Treating a resistant strain as susceptible risks failure, acquired resistance and transmission. Treating a susceptible strain as resistant risks months of unnecessary second-line toxicity. For rifampicin, the first error is usually the more serious.

### More data on rifampicin discordance

A 2026 systematic review gathers the studies on borderline *rpoB* mutations ([Mukhtar 2026](https://doi.org/10.1016/j.tube.2026.102812)). Three of the original studies stand out:

- **South Africa.** L430P was found in 32 of 230 rifampicin-monoresistant isolates (13.9%) but in only 10 of 889 multidrug-resistant ones (1.1%). Of 10 L430P isolates tested by culture, 7 were susceptible at the critical concentration of 0.5 µg/mL.
- **California.** Among 3,330 isolates, 16 had different molecular and culture results. Five patients had failed treatment or relapsed.
- **Bangladesh.** Borderline mutations were in transmission clusters about as often as common ones (35.6% against 34.5%).

So when a strain is **resistant to rifampicin alone and still susceptible to isoniazid**, a borderline mutation is more likely. A "susceptible" culture result in that setting should be checked against the mutation name.

### Bedaquiline discordance follows a different pattern

With bedaquiline, results disagree in both directions. In the South African study ([Roberts 2024](https://doi.org/10.1016/s2666-5247%2824%2900053-3)):

- **Abnormal genotype, susceptible phenotype.** 26 of 77 isolates with truncated MmpR5 (34%) were classed as susceptible, because the minimum inhibitory concentration sits near the 0.25 mg/L cut-off.
- **No mutation, resistant phenotype.** 8 of 32 bedaquiline-resistant isolates (25%) had no *mmpR5* mutation. The other candidate genes did not explain them either.

For rifampicin, sequencing all of *rpoB* therefore usually settles the disagreement. For bedaquiline, the minimum inhibitory concentration has to be measured.

## See it in practice

Xpert reports rifampicin resistance. MGIT reports susceptible. Sequencing finds *rpoB* L452P.

L452P is a disputed mutation, and in the series above it was the commonest finding among discordant isolates. The strain is resistant with an MIC near the breakpoint. MGIT at the standard critical concentration calls such strains susceptible, which is a known limitation and not an error by the laboratory. Treat as rifampicin-resistant, and record the specific mutation in the report so that the next clinician does not repeat the investigation.

## Take it away

- Genotype and phenotype measure different things, so disagreement is informative rather than a failure.
- The five routine causes are borderline MIC, mutation outside the assay's window, non-genetic mechanism, heteroresistance and probe failure from a silent change.
- In a 265-isolate series, 11.7% of isolates were discordant between two culture methods, the discrepancy persisted on retesting in 59%, and all 10 sequenced discordant isolates carried a resistance-associated *rpoB* mutation.
- L452P recurred in that series and is one of the named disputed mutations.
- Resolve discordance by naming the mutation, measuring the MIC and checking the allele fraction, then weigh which error harms this patient more.
- In one South African study L430P was more common in rifampicin-monoresistant (13.9%) than in multidrug-resistant isolates (1.1%).
- Bedaquiline results disagree in both directions, so the minimum inhibitory concentration has to be measured.

## Check yourself

```quiz
[
 {"q": "In the 265-isolate series, what did sequencing show about the discordant isolates?", "options": ["None of them carried a rifampicin resistance mutation", "All 10 isolates sequenced carried rpoB mutations", "About half of the isolates carried an rpoB mutation", "Only isolates resistant on MGIT carried rpoB mutations"], "answer": 1, "explain": "Leu452Pro in 5 of 10. The discordance marked real resistance with an MIC near the breakpoint."},
 {"q": "Genotype shows a resistance mutation at 12% allele fraction; phenotype is susceptible. What is the most likely explanation?", "options": ["Sequencing error: mutations below 50% are always false", "Heteroresistance: a minority population is resistant", "Silent mutation: present in the gene without any effect", "Contaminated culture: the mutation belongs to an NTM"], "answer": 1, "explain": "Phenotypic testing reports the dominant population. The minority is what expands under treatment."},
 {"q": "Two culture methods disagree and the discrepancy persists on retesting. What does that suggest?", "options": ["Random error from one laboratory run to the next", "A real property: an MIC near the critical concentration", "A labelling mistake between two samples in transit", "Contamination of the culture with other bacteria"], "answer": 1, "explain": "In that series the discrepancy persisted in 59% of retested isolates, which rules out random error for most of them."},
 {"q": "For rifampicin, which error is usually more serious?", "options": ["Treating a susceptible strain as resistant", "Treating a resistant strain as susceptible", "The two errors are equally serious", "Neither, if the patient improves"], "answer": 1, "explain": "It risks treatment failure, acquired resistance and ongoing transmission. The opposite error costs unnecessary second-line toxicity."}
]
```

## Key terms

```flashcards
[
 {"front": "Discordance", "back": "Disagreement between two susceptibility results for the same isolate, whether between genotype and phenotype or between two phenotypic methods."},
 {"front": "Disputed mutation", "back": "A resistance mutation that phenotypic testing at the critical concentration often misses because the MIC sits just above wild type. L430P, D435Y, H445L/N/S, L452P and I491F are the ones most often named."},
 {"front": "L452P", "back": "An rpoB substitution recurrently found in isolates with discordant rifampicin phenotypes; it was present in 5 of 10 sequenced discordant isolates in one series."},
 {"front": "Allele fraction", "back": "The proportion of sequencing reads carrying a mutation. A low fraction points to heteroresistance rather than a fully resistant population."},
 {"front": "Löwenstein-Jensen and MGIT", "back": "Solid and liquid culture systems for susceptibility testing. They can disagree with each other, independently of any genotypic result."}
]
```

## Further reading

- Chen Y-L et al. Phenotypic discordance in rifampicin resistance detection among Mycobacterium tuberculosis isolates from China: insights from whole-genome sequencing and a structured literature review. *Microbiol Spectr* 2026. [PMID 42405793](https://pubmed.ncbi.nlm.nih.gov/42405793/) · [DOI](https://doi.org/10.1128/spectrum.03261-25)
- Soidah S et al. Beyond Hotspot Mutations: Diagnostic Relevance of High Frequency, Low Frequency, and Disputed rpoB Variants in Rifampicin-Resistant Mycobacterium tuberculosis. *Pathogens* 2025. [PMID 41599000](https://pubmed.ncbi.nlm.nih.gov/41599000/) · [DOI](https://doi.org/10.3390/pathogens15010016)
- Mukhtar M, Aspatwar A. Low-fitness rpoB mutations in rifampicin-resistant Mycobacterium tuberculosis: Host immunity, compensatory evolution, and diagnostic challenges. *Tuberculosis (Edinb)* 2026. [PMID 42892239](https://pubmed.ncbi.nlm.nih.gov/42892239/) · [DOI](https://doi.org/10.1016/j.tube.2026.102812)
- Roberts LW et al. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [PMID 38851206](https://pubmed.ncbi.nlm.nih.gov/38851206/) · [DOI](https://doi.org/10.1016/s2666-5247%2824%2900053-3)
