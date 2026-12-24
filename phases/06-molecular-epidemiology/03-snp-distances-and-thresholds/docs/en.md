# SNP distances and thresholds

> A small SNP distance makes transmission possible, not proven.

**Phase:** 06 Molecular epidemiology and transmission
**Type:** Genome
**Prerequisites:** 06-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two patients in the same apartment block both have MDR-TB. Is one infecting the other, or did they catch it separately? Contact tracing, outbreak declarations and resources hang on the answer. WGS gives a number, the SNP distance, that is easy to compute and easy to over-interpret.

## The concept

A **SNP distance** is the number of single-nucleotide differences between two genomes, after excluding regions that are hard to sequence (repetitive PE/PPE genes, mobile elements) and usually resistance-associated positions.

*M. tuberculosis* evolves slowly: roughly **0.3 to 0.5 SNPs per genome per year** in many studies. So:

- Isolates from a direct transmission event within a few years usually differ by **0 to 5 SNPs**.
- Commonly used thresholds: **≤5 SNPs** for "likely recent transmission" and **≤12 SNPs** as an outer limit for possible linkage (Walker et al., 2013).
- Above about 12 SNPs, recent direct transmission is unlikely.

Move the slider to see how a distance is usually interpreted:

```calc
snp
```

### Differences build up on both branches

A SNP distance measures the difference between two isolates, not the mutations gained by one of them. Since their most recent common ancestor, both isolates have kept gaining mutations. So:

**Expected distance ≈ rate × (years on the first branch + years on the second branch)**

For example, two isolates split from their common ancestor 3 years ago and each gains 0.5 SNPs per year. The expected distance is 0.5 × (3 + 3) = 3 SNPs. This is an average. Two pairs with the same separation time can still differ by 0 or by 6 SNPs, because mutations arise at random.

The rate is not a constant either. A meta-analysis of 27 studies estimated 0.55 SNPs per genome per year in clinical isolates (95% confidence interval 0.45 to 0.65). The prediction interval for a new study is much wider, from 0.12 to 0.98 (Wang et al., 2025). Menardo et al. (2019) also found that estimated rates differ between lineages and between datasets.

### Where the 5 and 12 SNP thresholds come from

Walker et al. (2013) compared distances between pairs of isolates whose relationship was already known:

| Type of pair | Pairs 5 SNPs apart or fewer |
| --- | --- |
| Same patient or same household | 109 of 114 (96%) |
| Community cluster, clear epidemiological link | 69 of 69 |
| Community cluster, possible link | 11 of 13 |
| Community cluster, no link found | 62 of 75 (83%) |

The first three rows show that linked pairs nearly always have small distances. The last row is often overlooked: most pairs with no link found also have small distances. The link may have been missed by the investigation, or both cases may belong to a longer chain.

Large and small distances are therefore not equally informative. A distance above 12 SNPs is good evidence to **rule out** recent direct transmission. A distance of 5 SNPs or fewer shows only that transmission **may** have happened. The authors themselves saw ruling out as the greater benefit of sequencing.

Why thresholds are only guides:

1. The clock is not constant: latency may slow evolution, active disease may speed it.
2. Within-host diversity: a patient can carry several closely related variants, and one colony is not the whole population.
3. Pipelines differ: masking choices, depth filters and the reference used can change distances by several SNPs.
4. Unsampled cases: two isolates 2 SNPs apart may both have been infected by a third person never sequenced.

```media
{"items": [{"kind": "image", "src": "media/snp-threshold-data.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3556524/", "title": "The data behind the 5 and 12 SNP thresholds: distances between related isolates (A) and rate of change over time (B)", "note": "Plot A: nearly all pairs from the same patient or household fall below the 5 SNP line. Above the 12 SNP line, direct transmission is unlikely. There are exceptions, so the thresholds are a guide only.", "credit": "Walker TM et al., Lancet Infect Dis 2013;13:137-146, Figure 2. CC BY 4.0.", "w": 754, "h": 328}]}
```

### Same data, different pipeline, different answer

Walter et al. (2020) analysed one outbreak with five pipelines. The median distance between pairs ranged from 1 to 42 SNPs. With one pipeline, 80.7% of pairs were 5 SNPs apart or fewer. With two others, fewer than 0.5% were. Before filtering, 39.8% to 71.0% of false positive errors fell in PE/PPE genes, although these make up only about 6% of the genome.

So a threshold from one study should not be applied to distances from another pipeline. Distances from two laboratories should not be compared directly until the data have been reanalysed with the same pipeline.

### The right threshold also depends on the setting

A simulation study looked for the threshold needed to keep 95% of true transmission pairs (Menardo, 2022). It was 10 SNPs when latency was long, 6 when intermediate and 5 when short. When only 25% of cases were sampled, 8 SNPs were needed. When every case was sampled, 4 were enough. These numbers come from a model and are not practice recommendations. They show that no single threshold is right everywhere.

Another approach drops the fixed threshold and estimates the probability of transmission from SNP distance, sampling dates and mutation rate together (Stimson et al., 2019). This is closer to the investigator's real question: how many transmissions lie between two cases.

```vn
{"en": "Vietnamese isolates have been used to show that **the pathway to resistance is not the same in every lineage.** A genomic study of a diverse Vietnamese collection found lineage-specific differences in how often resistance was acquired and how readily resistant strains were transmitted, with different lineages taking characteristic mutational routes.\n\nTwo practical consequences for anyone reading genomes here. First, a resistance prediction tool trained mostly on one lineage may behave differently on local isolates. Second, when you interpret a cluster, the lineage is part of the story, not a label to be dropped once the SNP distance is calculated.", "vi": "Các chủng phân lập ở Việt Nam đã được dùng để cho thấy **con đường dẫn tới kháng thuốc không giống nhau ở mọi lineage.** Một nghiên cứu hệ gen trên một bộ sưu tập đa dạng của Việt Nam đã tìm thấy khác biệt theo lineage về tần suất xuất hiện kháng thuốc và mức độ dễ lây lan của các chủng kháng thuốc, với mỗi lineage đi theo những lối đột biến đặc trưng riêng.\n\nCó hai hệ quả thực tế cho người đọc hệ gen ở đây. Thứ nhất, một công cụ dự đoán kháng thuốc được huấn luyện chủ yếu trên một lineage có thể hành xử khác đi trên các chủng tại chỗ. Thứ hai, khi bạn diễn giải một cụm lây truyền, lineage là một phần của câu chuyện chứ không phải cái nhãn để bỏ đi sau khi đã tính xong khoảng cách SNP."}
```

### Using SNP distance to separate relapse from reinfection

When TB returns after treatment, sequencing the old and new isolates helps to separate two possibilities. Relapse is the same strain becoming active again. Reinfection is infection with a different strain. According to the review by Meehan et al. (2019), studies commonly use these cut-offs:

| Distance between the two episodes | Usual reading |
| --- | --- |
| Under 6 or under 10 SNPs | Relapse |
| Over 100 SNPs | Reinfection |
| In between | Distance alone does not settle it |

Researchers chose these cut-offs themselves, and there is no common standard. Where TB is common, reinfection with a strain very similar to the first is still possible.

### Why thresholds are harder to use where TB is common

In low-burden countries, SNP distances usually fall into two separate groups: linked pairs are very close and unlinked pairs are far apart. Where TB is common, distances form a continuum with no clear dividing point. Inference within one household or institution is also hard, because many people carry almost identical strains (Meehan et al., 2019).

In high-burden settings, most cases linked by genomics have no known close contact (Brown et al., 2026). Failing to find a contact is therefore not enough to reject a cluster.

### A large cluster often starts with few people

Superspreading means that most secondary cases come from a small number of people. The review by Brown et al. (2026) gives examples:

- In a classic experiment, guinea pigs breathed air from the rooms of 61 patients. Of these, 53 (87%) caused no infections, while one patient caused 14.
- In Australia, about 10% of source cases caused about 75% of infections.
- From the sizes of genomic clusters in several places, an estimated 2% to 31% of source cases caused 80% of transmission.

When you investigate a cluster, look both for people who are highly infectious and for places where many people meet. These figures may overstate the effect, because large outbreaks are more likely to be found and studied closely.

## See it in practice

```case
{"title": "The apartment block", "start": "s1", "steps": {
 "s1": {"text": "Patient A (diagnosed in March) and patient B (diagnosed in September) live in the same block. WGS shows both are Lineage 2, MDR-TB, 2 SNPs apart. What can you conclude?", "choices": [
  {"label": "A infected B", "feedback": "SNP distance has no direction, and a third person could have infected both.", "correct": false},
  {"label": "They are probably part of the same recent transmission network", "next": "s2"}]},
 "s2": {"text": "Contact interviews find both visit the same café every evening. Patient C, a café worker, was treated for TB last year but was never sequenced. What next?", "choices": [
  {"label": "Stop: genomics already answered the question", "feedback": "Genomics suggests a link; epidemiology finds the route and other cases.", "correct": false},
  {"label": "Retrieve C's stored isolate for sequencing and screen café staff and regulars", "next": "s3"}]},
 "s3": {"text": "C's isolate is 1 SNP from A and 2 from B. Screening finds two more cases.", "end": "Genomics + epidemiology together found a café-centred cluster."}}}
```

### When you report a SNP distance

The number is usable only with this information:

1. The pipeline, the reference genome and the regions excluded.
2. The proportion of the genome covered in both isolates. Missing data makes the distance falsely small when missing positions are skipped.
3. The sampling date of each isolate, because distance grows with time.
4. The proportion of cases in the area that were sequenced.
5. Epidemiological data: home, workplace, duration of cough, contacts.
6. A conclusion at the right strength, such as "consistent with recent transmission" rather than "A infected B".

## Take it away

- MTB gains roughly 0.3 to 0.5 SNPs per year, so recent transmission pairs are usually ≤5 SNPs apart.
- ≤12 SNPs is a common outer limit for possible linkage.
- Large distances rule out recent transmission better than small distances confirm it.
- The pipeline can change distances greatly, so compare only distances computed the same way.
- SNP distance has no direction and cannot exclude unsampled intermediaries.
- Always combine genomic distances with epidemiological data.
- Where TB is common, SNP distances form a continuum, so thresholds separate cases less clearly.

## Check yourself

```reveal
[
 {"q": "Two isolates differ by 25 SNPs. Is recent direct transmission likely?", "a": "No. At about 0.5 SNPs per year, 25 SNPs implies decades of separate evolution."},
 {"q": "Why are PE/PPE genes usually masked?", "a": "They are repetitive and GC-rich, so short reads map poorly there, which creates false SNPs."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| SNP distance | Proof of who infected whom | Count of single-base differences, an indicator of how recently two strains shared an ancestor |
| Molecular clock | A fixed rate | Average substitution rate, which varies between patients and lineages |
| Masking | Hiding data | Excluding unreliable regions so they do not create false differences |

## Further reading

- Walker TM et al. Whole-genome sequencing to delineate Mycobacterium tuberculosis outbreaks. *Lancet Infect Dis* 2013. [PMID 23158499](https://pubmed.ncbi.nlm.nih.gov/23158499/) · [DOI](https://doi.org/10.1016/S1473-3099(12)70277-3)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Silcocks M et al. Evolution and transmission of antibiotic resistance is driven by Beijing lineage Mycobacterium tuberculosis in Vietnam. *Microbiol Spectr* 2023. [PMID 37971428](https://pubmed.ncbi.nlm.nih.gov/37971428/) · [DOI](https://doi.org/10.1128/spectrum.02562-23)
- Wang JL et al. Clinical Mycobacterium tuberculosis isolates exhibit a molecular clock rate below 1 SNP per genome per year. *Front Microbiol* 2025. [PMID 40584032](https://pubmed.ncbi.nlm.nih.gov/40584032/) · [DOI](https://doi.org/10.3389/fmicb.2025.1591792) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12202658/)
- Walter KS et al. Genomic variant-identification methods may alter Mycobacterium tuberculosis transmission inferences. *Microb Genom* 2020. [DOI](https://doi.org/10.1099/mgen.0.000418) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7641424/)
- Menardo F et al. The molecular clock of Mycobacterium tuberculosis. *PLoS Pathog* 2019. [DOI](https://doi.org/10.1371/journal.ppat.1008067) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6759198/)
- Menardo F. Understanding drivers of phylogenetic clustering and terminal branch lengths distribution in epidemics of Mycobacterium tuberculosis. *eLife* 2022. [DOI](https://doi.org/10.7554/eLife.76780) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9239681/)
- Stimson J et al. Beyond the SNP threshold: identifying outbreak clusters using inferred transmissions. *Mol Biol Evol* 2019. [DOI](https://doi.org/10.1093/molbev/msy242) (abstract only read so far)
- Brown TS et al. Understanding and exploiting superspreading to disrupt Mycobacterium tuberculosis transmission. *Lancet Infect Dis* 2026. [DOI](https://doi.org/10.1016/S1473-3099%2826%2900168-4)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Lan Y et al. Integrating genomic and spatial analyses to describe tuberculosis transmission: a scoping review. *Lancet Microbe* 2025. [PMID 40228509](https://pubmed.ncbi.nlm.nih.gov/40228509/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101094) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12371702/)
