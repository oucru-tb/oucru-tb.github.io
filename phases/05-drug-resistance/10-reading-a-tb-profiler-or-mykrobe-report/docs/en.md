# Reading a TB-Profiler or Mykrobe report

> Read the QC first, the confidence grade second, and the drug list last.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Genome
**Prerequisites:** 05-09
**Time:** ~75 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

WGS reports are arriving at the bedside. A report that says "Pre-XDR-TB" will change a patient's regimen. But the same report may rest on low coverage, a mixed infection, or a mutation of uncertain meaning. You need to read it like a lab result, not like a verdict.

## The concept

Tools such as **TB-Profiler** and **Mykrobe** take sequencing reads, compare them with the H37Rv reference, and look up known resistance mutations. Most now grade mutations using the [WHO mutation catalogue](https://www.who.int/publications/i/item/9789240124653). A report has four parts:

| Part | What to check | Warning signs |
| --- | --- | --- |
| Quality control | Median depth, % reads mapped to MTBC, % genome covered | Depth below about 20x, many unmapped reads (contamination or NTM), gaps in key genes |
| Lineage | Main lineage and sub-lineage, e.g. lineage 2.2.1 (Beijing) | More than one lineage called suggests mixed infection |
| Resistance mutations | Drug, gene, change, estimated frequency, WHO grade | Frequency between about 10% and 90% (heteroresistance); "uncertain significance" grade |
| Summary type | Sensitive, RR, MDR, pre-XDR, XDR, other | Summary may hide a low-confidence call |

WHO catalogue grades, simplified:

1. Associated with resistance
2. Associated with resistance, interim
3. Uncertain significance
4. Not associated with resistance, interim
5. Not associated with resistance

Only grades 1 and 2 are usually reported as resistance.

### Additional rules: when the mutation is not in the table

The WHO catalogue is more than a lookup table. It also has additional rules that apply to mutations never listed before. In the second edition, these mutations are grade 2:

- Any mutation that changes the protein in the rifampicin resistance-determining region of *rpoB* (codons 426 to 452).
- Loss-of-function mutations, such as a frameshift or a premature stop codon, in *katG* (isoniazid), *pncA* (pyrazinamide), *Rv0678* and *pepQ* (bedaquiline and clofazimine), the genes that activate delamanid and pretomanid, *ethA* (ethionamide), *gid* (streptomycin) and *tlyA* (capreomycin).

There is one important exception. *Rv0678* regulates an efflux pump that is partly encoded by *mmpL5*. When *mmpL5* has also lost its function, the pump does not work and *Rv0678* mutations do not cause resistance. One gene masking the effect of another is called epistasis.

Skipping these rules misses resistance. Laurent et al. (2025) stress that every part of the catalogue must be applied when prediction tools are evaluated. Check which catalogue edition and software version the report names. The third edition (2026) must also be used with its additional rules.

### What "no mutation detected" means

The sensitivity of prediction differs widely between drugs:

| Drug | Sensitivity with the WHO catalogue, second edition | Source |
| --- | --- | --- |
| Rifampicin | 99% | Laurent et al., 2025: TB-Profiler 6.3.0, data from China |
| Levofloxacin | 95% | As above |
| Isoniazid | 89% | As above |
| Pyrazinamide | 81% | As above |
| Bedaquiline | 49.4% (specificity 98.7%) | Adlard et al., 2025 |

For rifampicin, finding no mutation is strong evidence that the drug still works. For bedaquiline, about half of the resistant isolates were missed in that study. A report should say "no mutation associated with bedaquiline resistance detected", not "susceptible to bedaquiline".

### The frequency threshold changes the result

Mutations in the second edition were graded using variants present in at least 75% of reads. When Adlard et al. lowered this threshold to 25%, sensitivity for bedaquiline rose by 10.2 percentage points. Part of bedaquiline resistance therefore sits in minority populations and can be filtered out by software. When a patient responds poorly and the report lists no mutation, ask the bioinformatics team which frequency threshold was used and what the depth was at the new-drug genes.

```vn
{"en": "Vietnamese cohorts have shown that the strain matters for what happens after treatment ends. In a prospective cohort in southern Viet Nam, **relapse was strongly associated with the Beijing genotype** and with isoniazid resistance, after adjustment. A separate cohort in Hanoi followed 430 newly diagnosed patients. In the 16 months after treatment, TB recurred in 11.3% of those with the modern Beijing sublineage, 9.1% with the ancient Beijing sublineage and 3.6% with other strains. After adjustment, the hazard of recurrence with the modern sublineage was 3.29 times that of non-Beijing strains (95% CI 1.17 to 9.27). These patients received the older 8-month regimen, so the figures may differ with current regimens.\n\nWhen you read a resistance report here, the lineage line is not decoration. It belongs in the conversation about follow-up.", "vi": "Các đoàn hệ ở Việt Nam đã cho thấy chủng vi khuẩn có ý nghĩa với những gì xảy ra sau khi kết thúc điều trị. Trong một đoàn hệ tiến cứu ở miền Nam Việt Nam, **tái phát gắn chặt với genotype Beijing** và với kháng isoniazid, sau khi đã hiệu chỉnh. Một đoàn hệ khác ở Hà Nội tìm thấy phân dòng Beijing hiện đại liên quan với tái phát trong vòng 16 tháng.\n\nKhi bạn đọc một phiếu kết quả kháng thuốc ở đây, dòng ghi lineage không phải để trang trí. Nó thuộc về cuộc trao đổi về việc theo dõi sau điều trị."}
```

### The same loss of *Rv0678* can give different phenotypic results

A loss-of-function mutation in *Rv0678* does not always give a resistant phenotypic result. Roberts et al. (2024) studied 505 isolates from South Africa and compared them with a large dataset that included minimum inhibitory concentrations:

- Of 32 bedaquiline-resistant isolates, 21 (66%) had a truncated *Rv0678* gene or an interrupted promoter.
- In the comparison dataset, 51 of 77 isolates with a truncated gene (66%) were classed as resistant. The rest (34%) were classed as susceptible.
- The median minimum inhibitory concentration was 0.25 mg/L in isolates with a disrupted gene and 0.06 mg/L in isolates with an intact one.

The value 0.25 mg/L sits exactly at the cut-off between susceptible and resistant. A small variation in the test is enough to move a result from "resistant" to "susceptible". When the genomic report and the phenotypic test disagree, ask for the minimum inhibitory concentration, not only for the category.

The study also shows a blind spot in software. Some isolates lose *Rv0678* because IS6110 has been inserted into it. Standard variant calling can miss this kind of change. Isolates with truncated *mmpL5* were all susceptible to bedaquiline, which fits the exception described above.

### Sources of error to raise with the bioinformatics team

- **Contaminating reads.** DNA from other bacteria can create false variants and change frequencies. Reads that are not MTBC need to be removed before variant calling.
- **Quirks of the reference strain.** H37Rv belongs to lineage 4 and carries some variants of its own. *gyrA* S95T is the common example: it is present in most other strains and does not cause fluoroquinolone resistance.
- **The detection limit for minority populations.** Pipelines set very different limits, from 10% to 75%. A culture may also fail to represent the whole population in the sputum.

These three points come from the review by Meehan et al. (2019).

## See it in practice

Example report (synthetic):

| Field | Value |
| --- | --- |
| Median depth | 74x |
| Reads mapped to MTBC | 98.2% |
| Lineage | lineage2.2.1 (Beijing) |
| Drug-resistance type | Pre-XDR-TB |

| Drug | Gene | Change | Frequency | WHO grade |
| --- | --- | --- | --- | --- |
| Rifampicin | *rpoB* | p.Ser450Leu | 1.00 | 1 |
| Isoniazid | *katG* | p.Ser315Thr | 1.00 | 1 |
| Ethambutol | *embB* | p.Met306Val | 1.00 | 1 |
| Fluoroquinolones | *gyrA* | p.Asp94Gly | 0.35 | 1 |
| Bedaquiline | *Rv0678* | c.138_139insG | 0.12 | 2, by the additional rules |

```case
{"title": "Interpreting the report", "start": "s1", "steps": {
 "s1": {"text": "First look at QC. Depth 74x, 98% mapped. Is the report usable?", "choices": [
  {"label": "Yes, QC is adequate", "next": "s2"},
  {"label": "No, depth must be over 200x", "feedback": "For culture-based WGS, around 20x to 30x or more is commonly considered sufficient for variant calling. 74x is good.", "correct": false}]},
 "s2": {"text": "The gyrA D94G mutation has frequency 0.35. What does this most likely mean?", "choices": [
  {"label": "A sequencing error, ignore it", "feedback": "A grade 1 mutation at 35% with good depth is unlikely to be noise.", "correct": false},
  {"label": "Heteroresistance: a mix of fluoroquinolone-susceptible and resistant bacilli", "next": "s3"}]},
 "s3": {"text": "Heteroresistance can become full resistance under treatment, so it is treated as resistant. What about the Rv0678 frameshift insertion at 12%?", "choices": [
  {"label": "Ignore it, because this mutation is not listed in the table", "feedback": "The WHO catalogue has additional rules: loss-of-function mutations in Rv0678 are grade 2 even when the individual mutation is not listed.", "correct": false},
  {"label": "Report as confirmed bedaquiline resistance", "feedback": "Grade 2 is interim evidence, and 12% is a minority population. Report it with its level of certainty and confirm with phenotypic testing.", "correct": false},
  {"label": "Report as associated with bedaquiline resistance, interim, in a minority population; check mmpL5 and request phenotypic DST", "next": "s4"}]},
 "s4": {"text": "A clinician-friendly summary: pre-XDR-TB (rifampicin, isoniazid and fluoroquinolone resistance, the last as a mixed population). An Rv0678 frameshift is present in about 12% of the population, associated with bedaquiline and clofazimine resistance at the interim level of evidence; phenotypic DST requested. Lineage 2 (Beijing).", "end": "QC → lineage → graded mutations → frequency → a summary with confidence."}}}
```

## Take it away

- Check QC before trusting any call.
- Use the WHO grade: only "associated with resistance" grades are reported as resistance.
- Frequencies between about 10% and 90% suggest heteroresistance or mixed infection.
- Loss-of-function mutations in *Rv0678* are grade 2 under the additional WHO rules. Many other variants in new-drug genes remain uncertain. Both need phenotypic DST.
- No mutation detected does not mean susceptible, least of all for bedaquiline.
- Translate the result into what the clinician should do and how confident we are.
- Loss of *Rv0678* often puts the minimum inhibitory concentration right at the cut-off, so genomic and phenotypic results can disagree.

## Check yourself

```quiz
[
 {"q": "Many reads do not map to MTBC. What is a likely cause?", "options": ["High-level resistance", "Contamination or NTM", "Lineage 4", "Too much depth"], "answer": 1, "explain": "Unmapped reads often come from contaminating organisms, human DNA or NTM."},
 {"q": "Two different lineages are called in one sample. This suggests…", "options": ["A new lineage of M. tuberculosis", "Mixed infection or contamination", "A strain resistant to several drugs", "Recombination between two lineages"], "answer": 1, "explain": "One person can carry two strains, or a lab cross-contamination occurred."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Depth | Quality of the DNA | Average number of reads covering each position |
| Heteroresistance | A lab error | A mix of resistant and susceptible bacilli in one sample |
| WHO grade | Absolute truth | Strength of evidence linking a mutation to resistance, updated with each catalogue edition |

## Further reading

- [WHO mutation catalogue, 3rd edition (2026)](https://www.who.int/publications/i/item/9789240124653)
- Phelan JE et al. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019 (TB-Profiler). [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Hunt M et al. Antibiotic resistance prediction for Mycobacterium tuberculosis from genome sequence data with Mykrobe. *Wellcome Open Res* 2019. [PMID 32055708](https://pubmed.ncbi.nlm.nih.gov/32055708/) · [DOI](https://doi.org/10.12688/wellcomeopenres.15603.1)
- Huyen MNT et al. Tuberculosis relapse in Vietnam is significantly associated with Mycobacterium tuberculosis Beijing genotype infections. *J Infect Dis* 2013. [PMID 23408848](https://pubmed.ncbi.nlm.nih.gov/23408848/) · [DOI](https://doi.org/10.1093/infdis/jit048)
- Hang NTL et al. Sublineages of Mycobacterium tuberculosis Beijing genotype strains and unfavorable outcomes of anti-tuberculosis treatment. *Tuberculosis (Edinb)* 2015. [PMID 25732626](https://pubmed.ncbi.nlm.nih.gov/25732626/) · [DOI](https://doi.org/10.1016/j.tube.2015.02.040)
- Adlard D et al. An improved catalogue for whole-genome sequencing prediction of bedaquiline resistance in Mycobacterium tuberculosis using a reproducible algorithmic approach. *Microb Genom* 2025. [DOI](https://doi.org/10.1099/mgen.0.001429) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12177157/)
- Laurent S et al. All parts of the WHO Mycobacterium tuberculosis mutation catalog need to be applied when evaluating its performance. *Microbiol Spectr* 2025. [DOI](https://doi.org/10.1128/spectrum.02157-24) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12054046/)
- Roberts LW et al. MmpR5 protein truncation and bedaquiline resistance in Mycobacterium tuberculosis isolates from South Africa: a genomic analysis. *Lancet Microbe* 2024. [DOI](https://doi.org/10.1016/S2666-5247%2824%2900053-3)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26)
- Areeya HB et al. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y)
- Peng B et al. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824)
