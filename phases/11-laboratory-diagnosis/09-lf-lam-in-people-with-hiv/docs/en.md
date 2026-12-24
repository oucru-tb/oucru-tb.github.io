# LF-LAM: a urine test that saves lives

> Judge a test by what happens without it, not by its sensitivity alone.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 03-16
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A man with advanced HIV is admitted, breathless and wasted, with a CD4 count of 40. He cannot produce sputum. Chest radiography is non-specific. He may well die within days if TB is not treated, and he may well die anyway if treatment is delayed waiting for a specimen he cannot give.

This is the clinical situation LF-LAM was made for. It is not a better TB test than Xpert. It is a test that works when the patient cannot give you what Xpert needs.

## The concept

### What LF-LAM detects

Lipoarabinomannan is a lipoglycan of the mycobacterial cell wall. In active TB it is shed and filtered into urine. The lateral flow assay (Alere Determine TB LAM Ag) is a strip dipped into unprocessed urine, read by eye at 25 minutes against a reference card. No instrument, no electricity, no laboratory.

### Its accuracy is poor, and that is not the point

In people with HIV, pooled sensitivity is roughly 40% overall, rising as CD4 falls, and specificity is around 90%. In people without HIV, performance is poor enough that it is not recommended.

A test with 40% sensitivity looks useless until you ask what it is competing against. For a patient who cannot expectorate, the alternative is not Xpert; it is **no microbiological test at all**. LF-LAM converts some of those patients into diagnosed, treated patients on the day of admission.

### The evidence that matters is about mortality, not accuracy

Two randomised trials asked the question that counts.

- The **LAM-RCT** trial randomised HIV-positive hospital inpatients to LF-LAM-guided treatment or not, and found a reduction in 8-week mortality.
- The **STAMP** trial randomised HIV-positive inpatients to urine-based screening (LF-LAM plus urine Xpert) in addition to sputum testing, and **did not show a significant reduction in overall 56-day mortality**: 18% against 21% (adjusted difference -2.8 percentage points, 95% CI -5.8 to 0.3). Mortality was lower in three prespecified subgroups: CD4 below 100, severe anaemia, and clinically suspected TB. The authors describe these subgroup analyses as underpowered.

This is unusual in TB diagnostics: most tests are judged on accuracy alone, and this one has been tested against survival.

```media
{"items": [{"kind": "image", "src": "media/stamp-mortality.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6078909/", "title": "Deaths over 56 days in the STAMP trial", "note": "Chart A is everyone in the trial: the difference is not statistically significant (p = 0.086). Charts B (CD4 below 100) and D (haemoglobin below 8 g/dL) are the sicker groups, where the red intervention line falls below. The benefit is clearer in high-risk patients.", "credit": "Gupta-Wright A et al., Lancet 2018;392:292-301, Figure 3. CC BY 4.0.", "w": 756, "h": 867}]}
```

### A close reading of LAM-RCT

[Peter 2016](https://doi.org/10.1016/s0140-6736%2815%2901092-2) randomised 2,659 hospital inpatients with HIV and symptoms of tuberculosis at ten hospitals in four African countries. The main analysis included 2,528.

| Outcome | LF-LAM group | Control group |
| --- | --- | --- |
| Death by week 8 | 261 of 1,257 (21%) | 317 of 1,271 (25%) |

The absolute reduction was 4 percentage points (95% confidence interval 1 to 7). That is about 25 people tested to prevent one death. The adjusted risk ratio was 0.83 (0.73 to 0.96).

Three points matter when reading it. The trial was not blinded. Of those screened, 29% had already started empirical treatment and were excluded. The trial used the old reference card and counted only grade 2 or higher on that card as positive.

### Sensitivity by CD4 count

[Meintjes 2024](https://doi.org/10.1056/nejmra2308181) set out the sensitivity of LF-LAM by degree of immunosuppression:

| CD4 (cells/mm³) | Sensitivity |
| --- | --- |
| Above 200 | 16% |
| 101 to 199 | 24% |
| 100 or below | 54% |

Sensitivity is also higher in inpatients (52%) than in outpatients (29%). These figures explain why recommendations give priority to people with low CD4 counts and severe illness.

### Newer assays

FujiLAM is more sensitive but varies between production lots. In a study in four African countries its sensitivity was 60%, against 40% for Alere LAM. In a seven-country study sensitivity was 54.4% and specificity only 85.2%. The second version has a pooled specificity of 95% (92 to 96), but a pooled sensitivity of 56% with a very wide interval, 33 to 76% ([Kisa 2026](https://doi.org/10.1007/s10096-026-05688-x)). WHO has not recommended FujiLAM.

### A negative result is not enough to withhold treatment

[Boyles 2026](https://doi.org/10.1016/s1473-3099%2826%2900351-8) apply the **therapeutic threshold**, the probability of disease above which the benefit of treatment exceeds its risk. Among severely ill inpatients with advanced HIV, about 40 to 50% have tuberculosis. With a pre-test probability of 50% and a negative likelihood ratio of 0.6, a negative LF-LAM lowers the probability only to about 38%. That is still far above the threshold, which may be as low as 5%.

In the ATLAS trial, in people with HIV and sepsis, 51.6% were diagnosed with tuberculosis. Immediate treatment reduced deaths in that group but not in all participants taken together. LF-LAM plus sputum Xpert missed 17 of 54 people with tuberculosis in the blood (32%).

The authors propose considering early empirical treatment, in parallel with testing and reassessment. This is their opinion. Current WHO guidance recommends empirical treatment only when there is no response to 3 to 5 days of broad-spectrum antibiotics.

### Who should be tested, per WHO

LF-LAM is recommended for people living with HIV who have:

- Signs or symptoms of TB (pulmonary or extrapulmonary), or
- Advanced HIV disease, or are seriously ill, or
- A CD4 count at or below 200 cells/mm³ if an inpatient, and at or below 100 cells/mm³ if an outpatient, regardless of symptoms.

### Reading the strip

Grade 1 and above on the current reference card counts as positive. Two cautions:

1. **Faint bands** are the usual source of disagreement; two readers and a good light matter.
2. A positive result is an indication to **start treatment and keep looking** for microbiological confirmation, not to stop testing. The specificity is around 90%, so false positives occur.

```media
{"items": [{"kind": "image", "src": "media/lf-lam-reference-card.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13753829/", "title": "An LF-LAM strip beside the reference card", "note": "Row A is the reference card with its positive and negative grades. Rows B and C are the same urine before and after concentration with an experimental method. Compare the patient line in B and C to see how a faint line leads to disagreement.", "credit": "Ahmed K et al., J Clin Microbiol 2026;64:e0155925, Figure 1. CC BY 4.0.", "w": 1400, "h": 714}]}
```

## See it in practice

```case
{"title": "Admitted and breathless", "start": "s1", "steps": {
 "s1": {"text": "A man with HIV, CD4 40, is admitted severely ill and cannot produce sputum. What is your first microbiological step?", "choices": [
  {"label": "Send urine for LF-LAM now, and continue to seek a specimen for Xpert", "next": "s2"},
  {"label": "Wait until he can produce sputum", "feedback": "Waiting is the decision with the highest mortality. LF-LAM needs only urine and is read in 25 minutes.", "correct": false},
  {"label": "Treat empirically without any test", "feedback": "Empirical treatment may still be needed, but a test that takes 25 minutes and needs only urine should be done first or alongside.", "correct": false}]},
 "s2": {"text": "LF-LAM is positive at grade 2. What do you do?", "choices": [
  {"label": "Start TB treatment today and keep looking for microbiological confirmation", "next": "s3"},
  {"label": "Start treatment and cancel further testing", "feedback": "Specificity is around 90%, and you still need drug-resistance information. Confirmation work continues.", "correct": false}]},
 "s3": {"text": "Induced sputum two days later is Xpert-positive, rifampicin susceptible.", "end": "LF-LAM bought two days of treatment. In advanced HIV disease, those days are the intervention."}}}
```

```match
{"prompt": "Match each patient with whether WHO recommends LF-LAM.", "pairs": [["Inpatient with HIV, CD4 80, severely ill", "Recommended"], ["Outpatient with HIV, CD4 60, no symptoms", "Recommended"], ["Outpatient with HIV, CD4 500, no symptoms", "Not recommended"], ["HIV-negative adult with chronic cough", "Not recommended"], ["Inpatient with HIV, CD4 180, symptoms of TB", "Recommended"]]}
```

```vn
{"en": "**LF-LAM is in the national guideline, with its own appendices.** Decision 162/QĐ-BYT includes urine LF-LAM for people living with HIV and sets out separate indications for **inpatients** and **outpatients** (Phụ lục 2a and 2b). It is an addition to molecular testing, never a replacement: the guideline keeps Xpert as the initial test and uses LF-LAM to catch the disseminated disease that sputum-based testing misses.\n\nThe guideline pairs it with another rule that widens the net for the same population: in people living with HIV, **CRP above 5 mg/L counts as a positive TB symptom screen**, alongside the four-symptom screen. Together these two rules mean that in a Vietnamese HIV clinic the threshold for investigating TB is deliberately set lower than elsewhere, because the consequence of missing it is death within weeks.", "vi": "**LF-LAM nằm trong hướng dẫn quốc gia, kèm phụ lục riêng.** Quyết định 162/QĐ-BYT đưa xét nghiệm LF-LAM nước tiểu vào cho người nhiễm HIV, với chỉ định riêng cho **người bệnh nội trú** và **ngoại trú** (Phụ lục 2a và 2b). Đây là xét nghiệm bổ sung cho xét nghiệm sinh học phân tử, không thay thế: hướng dẫn vẫn giữ Xpert là xét nghiệm ban đầu và dùng LF-LAM để bắt những ca lao lan tỏa mà xét nghiệm đờm bỏ sót.\n\nHướng dẫn ghép LF-LAM với một quy định khác cũng mở rộng diện sàng lọc trên cùng nhóm này: ở người nhiễm HIV, **CRP trên 5 mg/L được tính là sàng lọc triệu chứng lao dương tính**, bên cạnh bộ 4 triệu chứng. Hai quy định này cùng nhau có nghĩa là tại phòng khám HIV ở Việt Nam, ngưỡng để khởi động chẩn đoán lao được hạ xuống một cách có chủ ý, vì cái giá của việc bỏ sót là người bệnh tử vong trong vài tuần."}
```

## Take it away

- LF-LAM detects a mycobacterial cell wall lipoglycan in unprocessed urine, read by eye in 25 minutes.
- Sensitivity is around 40% in people with HIV and rises as CD4 falls; it is not recommended in HIV-negative people.
- LAM-RCT showed lower 8-week mortality in inpatients with HIV and TB symptoms. STAMP, which screened all inpatients with HIV, showed no significant overall reduction, only signals in high-risk subgroups. This mortality evidence supports its use despite modest accuracy.
- A positive result means start treatment and keep seeking confirmation, not stop testing.
- Its value is that it needs no sputum, no instrument and no laboratory.
- In severely ill people with advanced HIV, a negative LF-LAM does not exclude tuberculosis, because the post-test probability stays high.

## Check yourself

```reveal
[
 {"q": "Why does a test with 40% sensitivity earn a WHO recommendation?", "a": "Because in its target group the comparator is often no microbiological test at all, and in the LAM-RCT randomised trial using it reduced 8-week mortality. The STAMP trial did not show a significant overall reduction, but high-risk subgroups appeared to benefit."},
 {"q": "Why does LF-LAM perform better as CD4 falls?", "a": "More disseminated disease, higher bacillary burden and renal involvement all increase LAM shedding into urine."},
 {"q": "A patient with HIV, CD4 500, has a cough. Should you order LF-LAM?", "a": "No. Performance in less immunosuppressed people is poor. Use a rapid molecular test on sputum."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| LAM | A TB antigen in blood | A cell-wall lipoglycan detected in urine |
| Lateral flow assay | A laboratory test | A dipstick read by eye, needing no instrument |
| Grade 1 | Borderline, ignore | Positive on the current reference card |
| Low sensitivity | Useless test | Useless only if a better test can actually be performed on this patient |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Peter JG et al. Effect on mortality of point-of-care, urine-based lipoarabinomannan testing to guide tuberculosis treatment initiation in HIV-positive hospital inpatients. *Lancet* 2016. [PMID 26970721](https://pubmed.ncbi.nlm.nih.gov/26970721/) · [DOI](https://doi.org/10.1016/S0140-6736(15)01092-2)
- Gupta-Wright A et al. Rapid urine-based screening for tuberculosis in HIV-positive patients admitted to hospital in Africa (STAMP). *Lancet* 2018. [PMID 30032978](https://pubmed.ncbi.nlm.nih.gov/30032978/) · [DOI](https://doi.org/10.1016/S0140-6736(18)31267-4)
- Bjerrum S et al. Lateral flow urine lipoarabinomannan assay for detecting active tuberculosis in people living with HIV. *Cochrane Database Syst Rev* 2019. [PMID 31633805](https://pubmed.ncbi.nlm.nih.gov/31633805/) · [DOI](https://doi.org/10.1002/14651858.CD011420.pub3)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Boyles T et al. Empiric tuberculosis treatment in hospitalised adults with advanced HIV disease in Africa: applying the therapeutic threshold to clinical practice. *Lancet Infect Dis* 2026. [PMID 42508442](https://pubmed.ncbi.nlm.nih.gov/42508442/) · [DOI](https://doi.org/10.1016/s1473-3099%2826%2900351-8)
- Meintjes G et al. HIV-Associated Tuberculosis. *N Engl J Med* 2024. [PMID 39047241](https://pubmed.ncbi.nlm.nih.gov/39047241/) · [DOI](https://doi.org/10.1056/nejmra2308181)
- Kisa O. Current laboratory diagnostics for tuberculosis: from conventional approaches to next-generation molecular and immunological technologies. *Eur J Clin Microbiol Infect Dis* 2026. [PMID 42836916](https://pubmed.ncbi.nlm.nih.gov/42836916/) · [DOI](https://doi.org/10.1007/s10096-026-05688-x)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Bjerrum S et al. Parallel use of low-complexity automated nucleic acid amplification tests and lateral flow urine lipoarabinomannan assays to detect tuberculosis disease in adults and adolescents living with HIV. *Cochrane Database Syst Rev* 2025. [PMID 40492485](https://pubmed.ncbi.nlm.nih.gov/40492485/) · [DOI](https://doi.org/10.1002/14651858.CD016070.pub2) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12150366/)
- Taye B et al. FujiLAM assays for tuberculosis detection in people with HIV: a systematic review and meta-analysis. *BMC Infect Dis* 2025. [PMID 41388257](https://pubmed.ncbi.nlm.nih.gov/41388257/) · [DOI](https://doi.org/10.1186/s12879-025-12055-2) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12699939/)
- Cuéllar-Nevárez GE et al. Current and Emerging Diagnostic Approaches for Tuberculosis in People Living with HIV: Challenges and Future Perspectives. *Trop Med Infect Dis* 2026. [PMID 42646790](https://pubmed.ncbi.nlm.nih.gov/42646790/) · [DOI](https://doi.org/10.3390/tropicalmed11080213) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13517121/)
