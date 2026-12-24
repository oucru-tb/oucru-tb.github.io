# Shorter treatment for children

> Children with limited disease carry fewer bacteria, and need less treatment.

**Phase:** 13 Treatment and care
**Type:** Case
**Prerequisites:** 12-08
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

For decades children were treated like small adults: the same six-month regimen, scaled by weight. That was safe, but it ignored something true about childhood TB. Most children with TB have **paucibacillary disease**: a few thousand organisms in a small node or a limited infiltrate, not the 10⁸ bacilli in an adult's cavity. If the bacterial burden drives how long you must treat, children with mild disease should need less.

Proving that took a trial, because "should need less" has killed people in other diseases.

## The concept

### What counts as non-severe TB in a child

The SHINE trial defined it carefully, and the definition is now the gate for the shorter regimen:

- peripheral lymph node TB; **or**
- intrathoracic TB limited to hilar lymphadenopathy or uncomplicated non-cavitary disease confined to one lobe, **without** miliary pattern;
- smear-negative on respiratory samples;
- no severe malnutrition, no severe pneumonia at presentation.

Anything else — cavitation, miliary disease, smear positivity, TB meningitis, bone or abdominal TB — is severe and gets the full six months.

```media
{"items": [{"kind": "image", "src": "media/child-cxr-severe-nonsevere.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13274902/", "title": "Chest X-rays of children read as severe (top row) and non-severe (bottom row)", "note": "The top row was called severe because of airway compression. The bottom row shows uncomplicated intrathoracic nodes or consolidation of less than one lobe. These films were chosen because software scores disagreed with the readers, so do not use such scores to judge severity.", "credit": "Palmer M et al., PLOS Glob Public Health 2026;6:e0006547, Figure 6. CC BY 4.0.", "w": 1400, "h": 780}]}
```

### What the trial showed

SHINE randomised 1,204 children under 16 with non-severe, symptomatic, presumed drug-susceptible TB to four months or six months of standard treatment. 11% were living with HIV; about 14% were bacteriologically confirmed.

- Unfavourable outcome at 72 weeks: **16 of 573 (3%) on four months versus 18 of 575 (3%) on six months**; adjusted difference −0.3 percentage points (95% CI −1.9 to 1.3). Non-inferiority was shown.
- Adverse events were similar; there were fewer in the four-month arm in the second half of treatment, as you would expect from giving less drug.
- The result held in children with HIV and in those with confirmed disease, though these subgroups were small.

### Why this matters beyond four months

The deeper point is that **treatment duration should track bacterial burden, not diagnosis label**. Childhood TB was the first place this could be tested cleanly, because paucibacillary disease is common and definable there. The same logic is now being tested in adults with minimal disease.

### Older children and children with drug-resistant TB

The 4-month regimen with rifapentine and moxifloxacin is conditionally recommended from the age of 12 ([Marais 2026](https://doi.org/10.1016/j.lanmic.2026.101442)). It is not the SHINE regimen: the drugs differ and it is not limited to non-severe disease.

For rifampicin-resistant TB, BPaLM is not used under the age of 12 ([Marais 2026](https://doi.org/10.1016/j.lanmic.2026.101442)). BDLLfxC is the 6-month option for children. WHO recommends it for all ages. BEAT-TB enrolled children from 6 years of age ([Conradie 2026](https://doi.org/10.1056/NEJMoa2503687)), so the evidence in younger children is indirect.

### Diagnosis remains the hard part

Shortening treatment presupposes you know what you are treating. In children, bacteriological confirmation succeeds in a minority: respiratory samples are hard to get, and the bacillary load is low. Stool Xpert Ultra, gastric aspirate, induced sputum and nasopharyngeal aspirate all help, and WHO treatment decision algorithms let you start treatment without confirmation. But a child treated on clinical grounds for "non-severe TB" who actually has something else will look like a treatment success either way. Keep the diagnosis under review.

### Dosing and formulations

Dispersible, fruit-flavoured fixed-dose combinations for children exist for both the intensive and continuation phases, with weight bands. They matter more than they sound: crushing adult tablets gives unreliable doses and children refuse them. This course does not give doses; use the current national or WHO dosing tables.

### Treatment decision algorithms do not transport unchanged

A treatment decision algorithm is built from one population's data. Moved elsewhere, its performance can change completely.

One study took a risk-score algorithm derived from children in Pakistan and applied it to 10,486 children evaluated for presumptive TB in Bangladesh, of whom 1,791 (17.1%) were diagnosed with TB ([Brooks et al. 2026](https://doi.org/10.1093/ofid/ofag787)).

| How it was applied | Sensitivity | Specificity |
| --- | --- | --- |
| Pakistan scores and threshold, unchanged | 98.9% | 16.0% |
| Same scores, threshold re-set on the Bangladesh data | 80.0% | 75.4% |
| Scores and threshold both re-derived in Bangladesh | 77.7% | 78.3% |

To see what that means in practice, take 1,000 children evaluated, of whom clinicians diagnosed 171 with TB. The unchanged algorithm would classify about 865 as needing treatment, including about 697 not diagnosed with TB. After the threshold was re-set, the figure fell to about 341, including about 204 not diagnosed with TB.

The cause lies in the differences between the populations. In Pakistan, weight below the 5th percentile was present in 11.2% of children without TB, a family history of TB in 6.5% and a radiograph suggestive of TB in 0.2%. In Bangladesh those three features were present in 55.3%, 41.4% and 8.8% of children without TB. When the features that earn points are common among children who do not have the disease, the score stops discriminating.

The practical lesson: **a borrowed algorithm needs its threshold calibrated on local data before use, and monitoring afterwards**. Re-setting the threshold alone, without building a new model, captured most of the improvement.

One limitation the authors state plainly: only 4.1% of the children were bacteriologically confirmed, so the reference standard was mostly a clinical diagnosis made from the same variables the model uses. That makes reported accuracy higher than it would be against true disease. The same limitation applies to the WHO algorithms.

### Formulations decide whether a child can take the drugs

Formulation is not a secondary detail. A qualitative study in KwaZulu-Natal, South Africa interviewed caregivers of eight children treated for drug-resistant TB with both adult tablets and child-friendly formulations ([Seepamore et al. 2026](https://doi.org/10.5334/aogh.5233)).

With adult tablets, caregivers had to crush, split and mix the drugs themselves, then find a way to get the child to take them: hiding them in food, pleading, threatening, and sometimes holding the child down. The study records the strain this put on the caregiver-child relationship, on top of the burden on time and money. Caregivers and children preferred the child-friendly formulations, which were easier to prepare and to give, even though every formulation had side effects.

The authors conclude that child-friendly formulations should be widely available and become the standard of care. For this reading, that is a reminder that a shorter regimen helps only if the child can actually swallow the drugs for its whole duration.

## See it in practice

A 4-year-old has a cough for three weeks, a positive contact history with her father (smear-positive pulmonary TB), a chest X-ray showing right hilar lymphadenopathy with no cavitation, and a negative stool Xpert Ultra. She is well nourished and not breathless.

This is non-severe intrathoracic TB. She is eligible for four months of treatment. You still want her father's DST result: if he has rifampicin-resistant TB, everything changes, and she needs an entirely different assessment.

```vn
{"en": "**Viet Nam has adopted the four-month paediatric regimen, with three conditions that must all hold.** Decision 162/QĐ-BYT calls it **regimen A2a: 2HRZE/2RH**, for children from **three months to 16 years** with non-severe TB.\n\nAll three criteria must be met:\n\n1. Chest X-ray showing **limited disease**, without cavitation or miliary pattern.\n2. Bacteriology that is **Xpert negative, trace, very low or low**, or AFB smear negative.\n3. **Mild clinical features** with no danger signs and no severe malnutrition.\n\nIf any one fails, the child takes the six-month regimen A2. The guideline's point is that these criteria are a package, not a menu: a child with mild symptoms but a cavity on the film is not eligible. In a busy district hospital that is the mistake to guard against.", "vi": "**Việt Nam đã áp dụng phác đồ 4 tháng cho trẻ em, với ba điều kiện phải đồng thời thỏa mãn.** Quyết định 162/QĐ-BYT gọi đây là **phác đồ A2a: 2HRZE/2RH**, dùng cho trẻ từ **03 tháng đến 16 tuổi** mắc lao thể không nặng.\n\nCả ba tiêu chuẩn đều phải đạt:\n\n1. Xquang ngực cho thấy **tổn thương khu trú**, không có hang, không có hình ảnh lao kê.\n2. Kết quả vi sinh **Xpert âm tính, trace, rất thấp hoặc thấp**, hoặc nhuộm soi AFB âm tính.\n3. **Triệu chứng lâm sàng nhẹ**, không có dấu hiệu nguy hiểm, không suy dinh dưỡng nặng.\n\nThiếu một tiêu chuẩn thì trẻ dùng phác đồ 6 tháng A2. Ý của hướng dẫn là ba tiêu chuẩn này đi thành bộ, không phải để chọn lựa: một trẻ triệu chứng nhẹ nhưng có hang trên phim thì không đủ điều kiện. Ở một bệnh viện tuyến huyện đông bệnh nhân, đó chính là sai sót cần đề phòng."}
```

## Take it away

- Children with non-severe, drug-susceptible TB can be treated for four months rather than six (SHINE).
- The definition of "non-severe" is specific: node disease or limited non-cavitary intrathoracic disease, smear-negative, not severely malnourished.
- Severe disease, TB meningitis, osteoarticular TB and miliary TB all keep the longer course.
- The principle underneath is that duration should follow bacterial burden.
- Always check the source case's drug susceptibility before treating a child as drug-susceptible.
- A treatment decision algorithm needs its threshold calibrated locally; keeping another setting’s threshold can drop specificity to 16%.
- Child-friendly formulations decide whether a child finishes the course, so they belong in the treatment plan.

## Key terms

**Paucibacillary**, **non-severe TB**, **treatment decision algorithm**, **dispersible fixed-dose combination**.


## Check yourself

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 5: management of tuberculosis in children and adolescents. 2022. [WHO](https://www.who.int/publications/b/63875)
- Turkova A et al. Shorter treatment for nonsevere tuberculosis in African and Indian children (SHINE). *N Engl J Med* 2022. [PMID 35263517](https://pubmed.ncbi.nlm.nih.gov/35263517/) · [DOI](https://doi.org/10.1056/NEJMoa2104535)
- Marais BJ et al. The natural history of childhood intra-thoracic tuberculosis: a critical review of literature from the pre-chemotherapy era. *Int J Tuberc Lung Dis* 2004. [PMID 15141729](https://pubmed.ncbi.nlm.nih.gov/15141729/)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Marais BJ et al. Advances in tuberculosis treatment: novel regimens, new drug pipelines, host-directed therapies, and updated management guidelines. *Lancet Microbe* 2026. [PMID 42526491](https://pubmed.ncbi.nlm.nih.gov/42526491/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101442)
- Conradie F et al. A Pragmatic Trial of a 6-Month Strategy for Rifampicin-Resistant Tuberculosis. *N Engl J Med* 2026. [PMID 42341301](https://pubmed.ncbi.nlm.nih.gov/42341301/) · [DOI](https://doi.org/10.1056/NEJMoa2503687)
- Brooks MB et al. Transportability of Treatment Decision-Making Algorithms for Children at Risk of Tuberculosis. *Open Forum Infect Dis* 2026. [PMID 43151757](https://pubmed.ncbi.nlm.nih.gov/43151757/) · [DOI](https://doi.org/10.1093/ofid/ofag787) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13843487/)
- Seepamore B et al. "I Would Have to Hold Him and Pin Him Down": Caregiver Experiences of Administering Drug-Resistant Tuberculosis Treatment to Children in KwaZulu-Natal, South Africa. *Ann Glob Health* 2026. [PMID 42491692](https://pubmed.ncbi.nlm.nih.gov/42491692/) · [DOI](https://doi.org/10.5334/aogh.5233) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13378431/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Marais BJ, Schaaf HS. Pediatric Tuberculosis: Epidemiology, Disease Spectrum, Diagnosis, and Management. *Cold Spring Harb Perspect Med* 2026. [PMID 41184127](https://pubmed.ncbi.nlm.nih.gov/41184127/) · [DOI](https://doi.org/10.1101/cshperspect.a041805) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13138322/)
- Owusu SK. Childhood Tuberculosis-Advances in Treatment and Prevention. *Pediatr Pulmonol* 2025. [PMID 39777908](https://pubmed.ncbi.nlm.nih.gov/39777908/) · [DOI](https://doi.org/10.1002/ppul.27375)
- Prodanuk M et al. Adverse Events of First-Line Therapy for Pediatric Tuberculosis: A Systematic Review and Meta-Analysis. *Clin Infect Dis* 2026. [PMID 40127187](https://pubmed.ncbi.nlm.nih.gov/40127187/) · [DOI](https://doi.org/10.1093/cid/ciaf152)
