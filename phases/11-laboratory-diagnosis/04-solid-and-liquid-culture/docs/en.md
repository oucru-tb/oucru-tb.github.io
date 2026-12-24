# Culture: still the reference standard

> Culture is slow because it is waiting for something alive. That wait is the point.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Molecular tests answer in two hours. Culture takes two to six weeks. So why does every national TB programme still run culture laboratories?

Because culture is the only routine method that gives you a **living organism**. From that organism you can measure susceptibility to any drug, including ones no cartridge covers; you can identify the species; you can sequence the whole genome; and you can say whether viable bacteria are still present at month 5. No molecular test does any of those things.

## The concept

### Decontamination: the necessary compromise

Sputum is full of fast-growing flora that would smother a mycobacterium on any medium. The standard solution, NALC-NaOH, uses N-acetyl-L-cysteine to liquefy mucus and sodium hydroxide to kill the flora.

The compromise is blunt: **NaOH also kills mycobacteria.** Typical protocols lose 20 to 50% of viable bacilli. Pushing the NaOH concentration or the exposure time up to control contamination costs you sensitivity; pulling it down raises the contamination rate. A well-run laboratory watches its contamination rate as a quality indicator, with roughly 3 to 5% as the usual target for liquid culture. Both a very high and a very low rate are warnings: high means under-decontamination, and near-zero usually means the mycobacteria are being killed as well.

### Solid and liquid media

| | Solid (Löwenstein-Jensen, Middlebrook 7H10/7H11) | Liquid (MGIT 960 and similar) |
| --- | --- | --- |
| Time to detection | 3 to 6 weeks | 1 to 3 weeks |
| Sensitivity | Lower | Higher |
| Contamination | Easier to see and discard | Harder; a contaminated tube may flag as positive |
| Colony morphology | Visible: rough, buff, cording | Not visible |
| Cost and safety | Cheap, needs less equipment | Needs an instrument; a positive tube is a high-risk aerosol source |

Meta-analysis of MGIT 960 against solid media showed higher and faster recovery with liquid culture, which is why WHO recommends liquid culture with rapid species identification as the reference standard where it can be run safely.

The practical answer in most reference laboratories is **both**: one liquid tube for speed and sensitivity, one solid slope as a backup against contamination and for morphology.

### How MGIT works

The tube contains a fluorescent indicator quenched by dissolved oxygen. As mycobacteria grow, they consume oxygen, the quenching falls away, and the tube fluoresces. The instrument reads every hour and flags the tube when growth is detected. A flagged tube is not yet a result: it must be checked by acid-fast smear and identified, because contaminants also consume oxygen.

### Automated liquid culture systems

Automated systems differ in the signal they use to detect growth ([Kisa 2026](https://doi.org/10.1007/s10096-026-05688-x)).

| System | Signal |
| --- | --- |
| BACTEC MGIT 960 | Oxygen consumption makes an indicator fluoresce |
| BacT/ALERT MP | Carbon dioxide production changes the colour of a sensor |
| VersaTREK | Oxygen consumption changes the pressure in the bottle |

All three show only that something is growing. Deciding whether it is *M. tuberculosis*, a nontuberculous mycobacterium or a contaminant is a separate step (lesson 11-05).

### What culture is used for today

1. **Species identification** when the smear is positive but the picture is unusual, and in all NTM work.
2. **Phenotypic drug susceptibility testing**, especially for drugs with no reliable molecular marker.
3. **Treatment monitoring**: culture conversion at month 2 and especially the month-5 or later result, which defines treatment failure.
4. **Difficult or paucibacillary disease**: a negative molecular test does not exclude TB, and culture adds cases.
5. **Surveillance and research**: storing isolates for sequencing and outbreak work.

```media
{"items": [{"kind": "image", "src": "media/mgit-to-sequencing.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12645293/", "title": "From a positive MGIT culture to a whole-genome sequence", "note": "The ten steps show that culture is still the source of DNA for sequencing. Note step 3, checking that a positive tube holds TB bacteria and not a contaminant, and step 5, heat inactivation before the sample leaves the biosafety area.", "credit": "Conceição EC et al., Microb Genom 2025;11:None, Figure 5. CC BY 4.0.", "w": 735, "h": 441}]}
```

### From a positive MGIT tube to sequencing

Sequencing used to require subculturing the isolate onto fresh medium to get enough bacteria. That step adds weeks to turnaround and loses population diversity, so heteroresistance can be missed. Many laboratories now extract DNA straight from the first positive MGIT tube.

[Conceição et al. 2025](https://doi.org/10.1099/mgen.0.001565) systematically reviewed 15 studies doing this and reanalysed 1,065 sequencing files from the 11 studies using Illumina. The main results:

| Measure | Value |
| --- | --- |
| Files passing all quality control thresholds | 96.1% |
| Median genome coverage | 65-fold |
| Reads mapping to the TB genome | 91.2% |

Failures were mostly coverage below 5-fold or breadth below 0.90. The only factor clearly associated with quality was the number of sequencing cycles; heat inactivation and DNA extraction method made no consistent difference.

The authors propose dropping the term "early positive culture", whose definition is inconsistent, in favour of "clinical primary culture": any workflow using the first MGIT-positive culture, with 0 to 7 days of extra incubation before DNA extraction.

### The steps that decide quality

From that review, the proposed workflow runs as follows, each step for a concrete reason:

1. **Confirm that the positive tube really holds *M. tuberculosis***, by antigen test or smear, before going further. This is quality control, not paperwork.
2. **Heat inactivation.** Most studies used 95°C for 15 minutes to 2 hours; the authors propose 80°C for 60 minutes, because prolonged high temperature degrades DNA.
3. **A saline wash before extraction.** NALC-NaOH decontamination lyses human and commensal cells, so their DNA pellets with the bacilli and gets sequenced along with them unless washed away. Only 7 of 15 studies did this.
4. **Take the aliquot after vortexing**, and take only part of the tube, so the rest still serves susceptibility testing and storage.
5. **Standardise the DNA input to library preparation.** The commonest kit needs only 1 nanogram.

One finding is worth noting: no study reported DNA purity or integrity, only concentration. When reading a paper on sequencing from culture, a methods section missing these is normal, and also a real limitation.

### Where the studies were done, and what that means for high-burden settings

Of the 15 studies, most samples came from high-income, low-burden countries. Only two were done in middle-income, high-burden countries, China and South Africa. The workflow is proven feasible, but largely in the settings least like a high-burden laboratory.

## See it in practice

```order
{"prompt": "Put the steps of processing a sputum specimen for culture in order.", "items": ["Add NALC-NaOH and mix; liquefy and decontaminate for a fixed time", "Neutralise with phosphate buffer to stop the NaOH", "Centrifuge in sealed buckets to concentrate the bacilli", "Resuspend the deposit in a small volume of buffer", "Inoculate a liquid tube and a solid slope; make a concentrated smear"], "explain": "Timing the decontamination step precisely matters: an extra few minutes of NaOH exposure can be the difference between a positive and a negative culture."}
```

```match
{"prompt": "A laboratory's liquid-culture contamination rate changes. Match each rate with the likely cause.", "pairs": [["12% contaminated", "Under-decontamination, or specimens delayed in transport"], ["0.2% contaminated", "Over-decontamination: mycobacteria are being killed too"], ["4% contaminated", "Within the usual target range"], ["Sudden rise in one week only", "A batch or technique problem: reagents, buffer pH, or a new staff member"]]}
```

```vn
{"en": "**Decision 162/QĐ-BYT names liquid culture as the preferred method and culture as the gold standard.** The guideline states that liquid medium (BACTEC MGIT) should be preferred over solid Löwenstein-Jensen because it returns a result faster, that a positive culture is the **gold standard for diagnosing TB** and the substrate for subsequent drug susceptibility testing, and that culture can be performed on **every type of specimen except blood**, in laboratories with assured quality.\n\nFor monitoring, the guideline is equally direct: **culture is the best way to follow and judge treatment**, and should be used wherever a facility is equipped for it. The practical reading for a Vietnamese laboratory is that liquid culture is not a luxury for research; it is what the national standard asks for, both to confirm the diagnosis and to classify the outcome at the end of treatment.", "vi": "**Quyết định 162/QĐ-BYT xác định nuôi cấy môi trường lỏng là phương pháp ưu tiên và nuôi cấy là tiêu chuẩn vàng.** Hướng dẫn nêu rõ ưu tiên nuôi cấy trên môi trường lỏng (BACTEC MGIT) hơn môi trường đặc Löwenstein-Jensen vì cho kết quả nhanh hơn; nuôi cấy mọc vi khuẩn lao là **tiêu chuẩn vàng để chẩn đoán bệnh lao** và là nền để làm kháng sinh đồ tiếp theo; và nuôi cấy thực hiện được với **tất cả các loại bệnh phẩm trừ máu**, tại cơ sở xét nghiệm bảo đảm chất lượng.\n\nVề theo dõi điều trị, hướng dẫn cũng nói thẳng: **nuôi cấy là cách tốt nhất để theo dõi và đánh giá kết quả điều trị**, nên thực hiện ở những cơ sở đủ điều kiện. Với một phòng xét nghiệm tại Việt Nam, điều này có nghĩa nuôi cấy lỏng không phải thứ xa xỉ dành cho nghiên cứu; đó là điều chuẩn quốc gia yêu cầu, vừa để khẳng định chẩn đoán vừa để đánh giá kết quả khi kết thúc điều trị."}
```

## Take it away

- Culture is the only routine source of a live isolate, and so the basis for phenotypic DST, identification and sequencing.
- Decontamination is a compromise: too harsh loses bacilli, too gentle loses tubes to contamination.
- The contamination rate is a quality indicator in both directions; around 3 to 5% is the usual liquid-culture target.
- Liquid culture is faster and more sensitive; solid culture adds morphology and a contamination backup.
- Culture conversion, especially at month 5 and beyond, is what defines treatment failure.
- Sequencing straight from the first positive MGIT tube avoids subculture, which costs time and can lose heteroresistance.

## Check yourself

```reveal
[
 {"q": "Why is a flagged MGIT tube not yet a positive TB result?", "a": "Anything that consumes oxygen makes the tube flag. The tube must be smeared for acid-fast bacilli and identified before it means TB."},
 {"q": "A laboratory reports a contamination rate near zero. Why is that a concern?", "a": "It usually means decontamination is too harsh, so mycobacteria are being killed along with the flora, and culture sensitivity is quietly falling."},
 {"q": "Name one thing culture can do that no current molecular test can.", "a": "Tell you whether viable organisms are still present, which is what treatment monitoring at month 5 depends on. Phenotypic susceptibility to drugs without reliable markers is another."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Decontamination | Making the specimen safe | Killing faster-growing flora so mycobacteria can grow; the specimen stays infectious |
| MGIT flag | TB confirmed | Oxygen consumption detected; needs smear and identification |
| Contamination rate | A nuisance statistic | A two-sided quality indicator for the decontamination step |
| Culture conversion | Cure | The point at which cultures become and stay negative; a monitoring milestone |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO. Technical manual for drug susceptibility testing of medicines used in the treatment of tuberculosis. 2018. [WHO](https://www.who.int/publications-detail-redirect/9789241514842)
- Cruciani M et al. Meta-analysis of BACTEC MGIT 960 and BACTEC 460 TB, with or without solid media, for detection of mycobacteria. *J Clin Microbiol* 2004. [PMID 15131224](https://pubmed.ncbi.nlm.nih.gov/15131224/) · [DOI](https://doi.org/10.1128/JCM.42.5.2321-2325.2004)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Kisa O. Current laboratory diagnostics for tuberculosis: from conventional approaches to next-generation molecular and immunological technologies. *Eur J Clin Microbiol Infect Dis* 2026. [PMID 42836916](https://pubmed.ncbi.nlm.nih.gov/42836916/) · [DOI](https://doi.org/10.1007/s10096-026-05688-x)
- Conceição EC et al. Mycobacterium tuberculosis cultured in MGIT media for whole-genome sequencing application: a systematic literature review and meta-analysis. *Microb Genom* 2025. [PMID 41277813](https://pubmed.ncbi.nlm.nih.gov/41277813/) · [DOI](https://doi.org/10.1099/mgen.0.001565) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12645293/)
