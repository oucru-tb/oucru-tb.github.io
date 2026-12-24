# Line probe assays: reading the strip

> On an LPA, the band that is missing tells you more than the bands that are there.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-07
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Before Xpert, a reference laboratory that wanted drug resistance results in days rather than months had one practical option: the line probe assay. Many laboratories still run them, and for good reasons. An LPA reports several genes at once on a strip you can look at, it covers both isoniazid and rifampicin, and the second-line version covers fluoroquinolones and injectables. But an LPA is also the test most often misread, because the answer is a pattern of bands and the reading is partly visual.

## The concept

### How an LPA works

1. DNA is extracted from a smear-positive specimen or a culture isolate.
2. A multiplex PCR amplifies the target regions, with biotin-labelled primers.
3. The amplicons are hybridised to a nitrocellulose strip carrying immobilised probes.
4. A colorimetric reaction turns bound probes into visible bands.

Each strip has two kinds of probe:

- **Wild-type (WT) probes**, covering the normal sequence in overlapping segments.
- **Mutation (MUT) probes**, matching specific common mutations.

### Reading the strip: the two patterns that mean resistance

| Pattern | Interpretation |
| --- | --- |
| All WT bands present, no MUT band | No resistance mutation detected in that region |
| A WT band **missing**, no MUT band | Resistance inferred: the sequence differs from wild type, but the exact change is not one of the MUT probes |
| A WT band missing **and** a MUT band present | Resistance, with the specific mutation identified |
| A MUT band present with all WT bands present | Usually a mixed population (heteroresistance), or an artefact: repeat |

The second row is the one people misread. **A missing band is a positive finding.** It means the probe did not bind because the sequence changed. Trainees often read a missing band as "nothing there".

```media
{"items": [{"kind": "image", "src": "media/lpa-strip-patterns.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6169422/", "title": "Two GenoType MTBDRplus strips: rifampicin and isoniazid resistant (A) and susceptible (B)", "note": "Check the control bands at the top first. On strip A, rpoB WT8 is missing and rpoB MUT3 is present; katG WT is missing and katG MUT2 is present. Strip B has every WT band and no MUT band.", "credit": "Javed H et al., Front Microbiol 2018;9:2265, Figure 1. CC BY 4.0.", "w": 714, "h": 575}]}
```

### The main assays

| Assay | Covers | Specimen |
| --- | --- | --- |
| First-line LPA (for example GenoType MTBDRplus, Nipro NTM+MDRTB) | *rpoB* (rifampicin), *katG* and *inhA* (isoniazid) | Smear-positive sputum or culture |
| Second-line LPA (GenoType MTBDRsl) | *gyrA*, *gyrB* (fluoroquinolones), *rrs*, *eis* (injectables) | Smear-positive sputum or culture |

Meta-analysis found first-line LPAs highly accurate for rifampicin and somewhat less sensitive for isoniazid, and a Cochrane review of MTBDRsl found good accuracy for fluoroquinolone resistance with lower sensitivity for injectables.

### Where LPAs still earn their place

- **Smear-negative specimens are a limitation**: LPAs are validated on smear-positive specimens and on cultures. Xpert works on smear-negative specimens too.
- **Breadth per run**: one strip gives several genes, and isoniazid resistance is reported directly, which a rifampicin-only cartridge cannot do.
- **Batching**: for a reference laboratory running many MDR work-ups a week, LPA batches are efficient.
- **Infrastructure**: an LPA needs separate rooms for extraction, amplification and hybridisation to avoid amplicon contamination, plus trained readers. This is the real cost.

In most national algorithms, LPAs have shifted from the front line to the reference laboratory, with Xpert MTB/RIF Ultra and Xpert MTB/XDR doing the rapid work at the periphery, and sequencing increasingly taking over the breadth role.

### Accuracy drug by drug

[Lin et al. 2022](https://doi.org/10.1016/j.cca.2022.06.020) pooled the studies of LPAs:

| Purpose | Datasets | Sensitivity | Specificity |
| --- | --- | --- | --- |
| Rifampicin resistance | 131 | 96% | 99% |
| Isoniazid resistance | 116 | 91% | 99% |
| Multidrug-resistant TB | 42 | 93% | 100% |
| Second-line injectable resistance | 9 | 83% | 98% |
| Extensively drug-resistant TB | 9 | 60% | 100% |
| Detecting *M. tuberculosis* | 74 | 89% | 94% |

Two things to take from this table:

- **Specificity is high, so a resistant result can be trusted.** Sensitivity is lower, so "resistance not detected" does not rule resistance out.
- **The pooled figure for extensively drug-resistant TB rests on little data.** There were only 9 datasets, and the studies used the older definition of extensively drug-resistant TB.

The studies varied a lot, so a pooled number is only an average. A laboratory learns its own accuracy through external quality assessment.

### What smear-negative specimens do to the result

The same analysis compared two groups of specimens. Sensitivity for detecting *M. tuberculosis* was 93% in smear-positive and 79% in smear-negative specimens. Sensitivity for isoniazid resistance was 88% and 79%. For rifampicin there were only three smear-negative datasets, too few for a conclusion.

In practice, smear-negative specimens often give faint bands or lose bands at several positions. The laboratory should then report "indeterminate" and repeat from a cultured isolate, not force a reading.

### Why isoniazid sensitivity is lower than rifampicin

Rifampicin resistance sits in one short stretch of *rpoB*. Isoniazid resistance is spread over more genes. In the review by [Nguyen et al. 2026](https://doi.org/10.1016/j.lanmic.2026.101362), mutations at position 315 of *katG* account for about 64% of isoniazid-resistant strains worldwide, and mutations at position -15 of the *inhA* promoter for about 19%. The rest lie outside the positions the strip targets.

The two genes also mean different things for treatment:

| Abnormal band | Usual level of isoniazid resistance | What else it means |
| --- | --- | --- |
| *katG* | High | Raising the isoniazid dose is usually not enough |
| *inhA* promoter | Low | Possible cross-resistance to ethionamide |
| Both | High | Both isoniazid and ethionamide are lost |

Lesson 05-02 explains the mechanism behind each.

### Checks before you release a result

1. Are the conjugate control and the amplification control bands clear? If not, the strip is invalid.
2. Is the *M. tuberculosis* complex band there? If not, do not read the resistance section.
3. Is each gene's control band there? If one gene lacks it, draw no conclusion about the related drug.
4. Compare each wild-type and mutant band with the strength of the amplification control. A band fainter than this control is usually not counted as positive.
5. A second person reads the strip independently. If the two disagree, repeat the test.
6. The negative control must be clean. Bands there mean the whole batch may be contaminated with amplified product.

Working time from specimen to result is about 5 to 6 hours ([Kisa 2026](https://doi.org/10.1007/s10096-026-05688-x)). Patients usually wait longer, because laboratories collect samples to run in a batch.

## See it in practice

```match
{"prompt": "Match each band pattern on a first-line LPA strip with its interpretation.", "pairs": [["All rpoB WT bands present, no MUT band", "No rifampicin resistance mutation detected"], ["rpoB WT8 missing, MUT3 (S531L) present", "Rifampicin resistance with an identified mutation"], ["katG WT missing, no MUT band", "Isoniazid resistance inferred; the exact mutation is not on the strip"], ["MUT band present with all WT bands present", "Possible mixed population or artefact: repeat the test"], ["Conjugate control band missing", "Invalid strip: the colorimetric step failed"]]}
```

```case
{"title": "A missing band", "start": "s1", "steps": {
 "s1": {"text": "A technologist reports an MTBDRplus strip as 'no resistance detected'. On review, one katG WT band is absent and no MUT band is present. What is the correct interpretation?", "choices": [
  {"label": "Isoniazid resistance is inferred from the missing wild-type band", "next": "s2"},
  {"label": "No resistance, since no mutation band appeared", "feedback": "A missing WT band is itself the resistance finding. It means the sequence has changed from wild type, even though the change is not one of the MUT probes.", "correct": false}]},
 "s2": {"text": "How should this be reported to the clinician?", "choices": [
  {"label": "Isoniazid resistance detected, mutation not identified; consider sequencing", "next": "s3"},
  {"label": "Resistance to all first-line drugs", "feedback": "Only the isoniazid region showed a change. The rifampicin result is read separately.", "correct": false}]},
 "s3": {"text": "Sequencing later shows an uncommon katG mutation.", "end": "Missing bands matter. The strip told the truth; the first reading did not."}}}
```

```vn
{"en": "**In Viet Nam the LPA isoniazid result changes the regimen, not just the record.** Decision 162/QĐ-BYT makes the pattern of isoniazid resistance an explicit criterion for the shorter MDR regimens. Where the strain carries mutations in **both** *inhA* and *katG*, the shorter all-oral regimens C1a and C2a are **excluded**, because high-level isoniazid resistance and likely ethionamide cross-resistance undermine two of their drugs at once.\n\nThat single line is why a Vietnamese laboratory reporting a first-line LPA should always state **which** gene carries the mutation, not simply \"isoniazid resistance detected\". A report that stops at the drug name withholds the information the clinician needs to pick the regimen.", "vi": "**Tại Việt Nam, kết quả LPA về isoniazid làm thay đổi phác đồ, chứ không chỉ để ghi hồ sơ.** Quyết định 162/QĐ-BYT đưa kiểu đột biến kháng isoniazid thành tiêu chuẩn rõ ràng khi chọn phác đồ MDR ngắn hạn. Nếu chủng mang đột biến ở **cả hai** gene *inhA* và *katG* thì **không dùng** phác đồ ngắn hạn toàn đường uống C1a và C2a, vì kháng isoniazid mức độ cao kèm nhiều khả năng kháng chéo với ethionamide sẽ làm suy yếu đồng thời hai thuốc trong phác đồ.\n\nChính một dòng đó là lý do phòng xét nghiệm tại Việt Nam khi trả kết quả LPA hàng một luôn phải ghi rõ đột biến nằm ở **gene nào**, chứ không chỉ ghi \"phát hiện kháng isoniazid\". Một phiếu kết quả dừng ở tên thuốc là đã giữ lại đúng thông tin mà bác sĩ cần để chọn phác đồ."}
```

## Take it away

- An LPA reads a pattern of wild-type and mutation bands, not a single answer.
- A **missing wild-type band is a positive resistance finding**, with the mutation unidentified.
- First-line LPAs cover rifampicin and isoniazid; MTBDRsl covers fluoroquinolones and injectables.
- LPAs are validated on smear-positive specimens and cultures, which is their main limitation against Xpert.
- The real cost is infrastructure: separated rooms, strict workflow, trained readers.
- Specificity for resistance is very high, but sensitivity is lower for isoniazid than for rifampicin, so "resistance not detected" does not rule out isoniazid resistance.

## Check yourself

```reveal
[
 {"q": "Why can an LPA report resistance without naming the mutation?", "a": "Because the wild-type probe failed to bind, which shows the sequence changed, while no mutation probe matched the specific change present."},
 {"q": "Why must LPA work be split across separate rooms?", "a": "To prevent amplicon contamination. Billions of copies of target DNA are generated, and carry-over into the extraction area produces false positives."},
 {"q": "Why has the LPA moved from the front line to the reference laboratory?", "a": "Xpert works on smear-negative specimens, needs far less infrastructure and gives a faster answer at the periphery. The LPA keeps a role for batched, broader resistance work-ups."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Missing WT band | Nothing found | A positive resistance finding: the sequence differs from wild type |
| MUT band | Any mutation | One specific mutation the strip is designed to detect |
| Heteroresistance | A failed test | A mixed bacterial population with both susceptible and resistant organisms |
| Amplicon contamination | Dirty bench | Carry-over of PCR product causing systematic false positives |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Nathavitharana RR et al. Accuracy of line probe assays for the diagnosis of pulmonary and multidrug-resistant tuberculosis: a systematic review and meta-analysis. *Eur Respir J* 2017. [PMID 28100546](https://pubmed.ncbi.nlm.nih.gov/28100546/) · [DOI](https://doi.org/10.1183/13993003.01075-2016)
- Theron G et al. GenoType MTBDRsl assay for resistance to second-line anti-tuberculosis drugs. *Cochrane Database Syst Rev* 2016. [PMID 27605387](https://pubmed.ncbi.nlm.nih.gov/27605387/) · [DOI](https://doi.org/10.1002/14651858.CD010705.pub3)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Lin M et al. Systematic evaluation of line probe assays for the diagnosis of tuberculosis and drug-resistant tuberculosis. *Clin Chim Acta* 2022. [PMID 35792161](https://pubmed.ncbi.nlm.nih.gov/35792161/) · [DOI](https://doi.org/10.1016/j.cca.2022.06.020)
- Nguyen TM et al. Molecular diagnostic tests for isoniazid-resistant tuberculosis: a scoping review. *Lancet Microbe* 2026. [PMID 41871590](https://pubmed.ncbi.nlm.nih.gov/41871590/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101362)
- Kisa O. Current laboratory diagnostics for tuberculosis: from conventional approaches to next-generation molecular and immunological technologies. *Eur J Clin Microbiol Infect Dis* 2026. [PMID 42836916](https://pubmed.ncbi.nlm.nih.gov/42836916/) · [DOI](https://doi.org/10.1007/s10096-026-05688-x)
