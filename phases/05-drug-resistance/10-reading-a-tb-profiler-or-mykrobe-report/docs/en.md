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

```vn
{"en": "Vietnamese cohorts have shown that the strain matters for what happens after treatment ends. In a prospective cohort in southern Viet Nam, **relapse was strongly associated with the Beijing genotype** and with isoniazid resistance, after adjustment. A separate cohort in Hanoi found the modern Beijing sublineage associated with recurrence within 16 months.\n\nWhen you read a resistance report here, the lineage line is not decoration. It belongs in the conversation about follow-up.", "vi": "Các đoàn hệ ở Việt Nam đã cho thấy chủng vi khuẩn có ý nghĩa với những gì xảy ra sau khi kết thúc điều trị. Trong một đoàn hệ tiến cứu ở miền Nam Việt Nam, **tái phát gắn chặt với genotype Beijing** và với kháng isoniazid, sau khi đã hiệu chỉnh. Một đoàn hệ khác ở Hà Nội tìm thấy phân dòng Beijing hiện đại liên quan với tái phát trong vòng 16 tháng.\n\nKhi bạn đọc một phiếu kết quả kháng thuốc ở đây, dòng ghi lineage không phải để trang trí. Nó thuộc về cuộc trao đổi về việc theo dõi sau điều trị."}
```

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
| Bedaquiline | *Rv0678* | c.138_139insG | 0.12 | 3 |

```case
{"title": "Interpreting the report", "start": "s1", "steps": {
 "s1": {"text": "First look at QC. Depth 74x, 98% mapped. Is the report usable?", "choices": [
  {"label": "Yes, QC is adequate", "next": "s2"},
  {"label": "No, depth must be over 200x", "feedback": "For culture-based WGS, around 20x to 30x or more is commonly considered sufficient for variant calling. 74x is good.", "correct": false}]},
 "s2": {"text": "The gyrA D94G mutation has frequency 0.35. What does this most likely mean?", "choices": [
  {"label": "A sequencing error, ignore it", "feedback": "A grade 1 mutation at 35% with good depth is unlikely to be noise.", "correct": false},
  {"label": "Heteroresistance: a mix of fluoroquinolone-susceptible and resistant bacilli", "next": "s3"}]},
 "s3": {"text": "Heteroresistance can become full resistance under treatment, so it is treated as resistant. What about the Rv0678 insertion at 12%, grade 3?", "choices": [
  {"label": "Report as confirmed bedaquiline resistance", "feedback": "Grade 3 means uncertain significance, and 12% is a minority population. It should be flagged, not called resistant.", "correct": false},
  {"label": "Flag as uncertain and request phenotypic bedaquiline DST", "next": "s4"}]},
 "s4": {"text": "A clinician-friendly summary: pre-XDR-TB (rifampicin, isoniazid and fluoroquinolone resistance, the last as a mixed population). A possible bedaquiline-related change of uncertain significance is present; phenotypic DST requested. Lineage 2 (Beijing).", "end": "QC → lineage → graded mutations → frequency → a summary with confidence."}}}
```

## Take it away

- Check QC before trusting any call.
- Use the WHO grade: only "associated with resistance" grades are reported as resistance.
- Frequencies between about 10% and 90% suggest heteroresistance or mixed infection.
- Rv0678 and other new-drug genes often carry uncertain variants: confirm with phenotypic DST.
- Translate the result into what the clinician should do and how confident we are.

## Check yourself

```quiz
[
 {"q": "Many reads do not map to MTBC. What is a likely cause?", "options": ["High-level resistance", "Contamination or NTM", "Lineage 4", "Too much depth"], "answer": 1, "explain": "Unmapped reads often come from contaminating organisms, human DNA or NTM."},
 {"q": "Two different lineages are called in one sample. This suggests…", "options": ["A new lineage", "Mixed infection or contamination", "Drug resistance", "Nothing important"], "answer": 1, "explain": "One person can carry two strains, or a lab cross-contamination occurred."}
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

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Dewaele K et al. Open-access genomic drug resistance prediction tools for Mycobacterium tuberculosis: a systematic review and meta-analysis. *J Clin Microbiol* 2026. [PMID 42506927](https://pubmed.ncbi.nlm.nih.gov/42506927/) · [DOI](https://doi.org/10.1128/jcm.00321-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13463831/)
- Areeya HB et al. Machine learning models for whole genome based prediction of drug resistance in Mycobacterium tuberculosis: a systematic review. *BMC Infect Dis* 2026. [PMID 43150308](https://pubmed.ncbi.nlm.nih.gov/43150308/) · [DOI](https://doi.org/10.1186/s12879-026-14318-y) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13846143/)
- Peng B et al. Algorithmic Determinants of Performance Heterogeneity in Whole-Genome Sequencing-Based Prediction of Drug Resistance in Mycobacterium tuberculosis: A Systematic Review and Meta-Analysis. *Microorganisms* 2026. [PMID 42655168](https://pubmed.ncbi.nlm.nih.gov/42655168/) · [DOI](https://doi.org/10.3390/microorganisms14081824) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13515934/)
