# The biology behind TST and IGRA

> Both tests ask the same question: do your T cells remember TB?

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A medical student vaccinated with BCG has a 12 mm skin test. A man with HIV and miliary TB has a negative IGRA. Both results make sense once you know what the tests measure.

## The concept

Both tests detect **T-cell memory** of mycobacterial antigens. Neither detects bacteria.

| | Tuberculin skin test (TST) | Interferon-gamma release assay (IGRA) |
| --- | --- | --- |
| Antigen | PPD: a crude mix of over 200 mycobacterial proteins | ESAT-6 and CFP-10 (and in some tests TB7.7), encoded in the RD1 region |
| Where | Injected into the skin; induration read at 48 to 72 hours | Blood incubated with antigens in the lab; IFN-γ measured |
| BCG cross-reaction | Yes, especially if BCG given after infancy or repeated | No: RD1 is deleted from all BCG strains |
| Most NTM cross-reaction | Yes | No, except *M. kansasii*, *M. marinum*, *M. szulgai* |
| Visits | Two | One |

**RD1** (region of difference 1) is present in *M. tuberculosis* but lost from all BCG strains during their development. That is why IGRAs are more specific in BCG-vaccinated people.

Both tests can be **falsely negative** when T cells are depleted or anergic: advanced HIV, severe TB itself, malnutrition, steroids, young infants.

```media
{"items": [{"kind": "image", "src": "media/igra-principle.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6198655/", "title": "How the two types of IGRA work: ELISA measures interferon-gamma (A), ELISPOT counts the cells that release it (B)", "note": "Both incubate blood cells with TB antigens. Type A measures the amount of interferon-gamma in plasma. Type B counts spots, each from one responding T cell.", "credit": "Albert-Vega C et al., Front Immunol 2018;9:2367, Figure 1. CC BY 4.0.", "w": 773, "h": 486}]}
```

```reveal
[
 {"q": "Why might a BCG-vaccinated student have a positive TST but negative IGRA?", "a": "PPD shares antigens with BCG, while ESAT-6 and CFP-10 are absent from BCG. The TST reaction may be from BCG, not TB infection."},
 {"q": "Why can IGRA be negative in miliary TB with advanced HIV?", "a": "The test needs functioning T cells to release IFN-γ. Severe immune suppression or overwhelming disease can blunt the response."}
]
```

### Eight new IGRAs, measured against the established ones

Several commercial interferon-gamma release assays are now on the market, and a laboratory choosing between them needs comparative data rather than manufacturer claims. A systematic review and meta-analysis, searching to December 2025, screened 3,039 records and included 39 reports covering **eight new IGRAs**: STANDARD E TB-Feron, LIAISON XL Analyzer, Ichroma IGRA-TB, STANDARD F TB-Feron, VIDAS TB-IGRA, ASACIR.TB, Wantai CLIA and AdvanSure I3 TB-IGRA.

Two results are worth carrying:

- **STANDARD E TB-Feron** versus QFT-Plus: sensitivity 2.8% lower (95% CI −11.8 to 6.2) and specificity 3.6% lower (95% CI −10.0 to 2.7), neither statistically significant, with agreement kappa 0.802 (95% CI 0.729 to 0.874).
- **LIAISON XL Analyzer** versus QFT-Plus or QFT-GIT: specificity 0.1% higher (95% CI −6.2 to 6.4), agreement kappa 0.846 (95% CI 0.814 to 0.878).

How to read those numbers. The confidence intervals cross zero in both directions, so the honest statement is that these two tests have not been shown to differ from the established assays, not that they have been shown to be equivalent. The width of the intervals reflects how few head-to-head studies exist. For the other six tests the evidence was thinner still.

Kappa around 0.80 to 0.85 means good but not perfect agreement. In practice a proportion of patients will be positive on one platform and negative on another, which matters when a laboratory changes supplier mid-cohort.

*Source: Apriani L et al. Diagnostic Performance of New Commercial Interferon-Gamma Release Assays: An Updated Systematic Review and Meta-analysis. 2026. [PMID 41738388](https://pubmed.ncbi.nlm.nih.gov/41738388/)*

### What happens when you repeat an IGRA

Repeat testing is common in contact investigation and in occupational screening, and the result often changes. A meta-analysis of 244 studies quantifies how often, and what predicts it ([Wang 2025](https://doi.org/10.1093/cid/ciae357)).

- **Reversion is three times as common as conversion.** Pooled frequency of conversion 7.3% (95% CI 6.1–8.5%), of reversion 22.8% (20.1–25.7%).
- **Almost half of conversions are transient.** 46.0% of conversion events (95% CI 35.7–56.4%) reverted again on further testing, as did 19.6% of reversion events.
- **Borderline results are unstable.** A result in the borderline-positive or borderline-negative range carried about a fourfold higher odds of both conversion (OR 4.15) and reversion (OR 4.06). This is the single most useful predictor at the bedside: a value just over the cut-off should not be treated like a value far above it.
- **Other associations.** BCG vaccination was associated with lower odds of conversion (OR 0.70); smoking with lower odds of reversion (OR 0.44); female sex with lower odds of both (OR 0.66 and 0.46).
- **Indeterminate results almost never become positive.** Only 1.2% (95% CI 0.1–3.5%) changed from indeterminate to positive, and the proportion changing to negative rose with the interval, reaching 72.6% beyond six months. The authors conclude that retesting people with an indeterminate result is probably not indicated.

One open question the authors leave explicitly open: whether people whose IGRA reverts would still benefit from TB preventive treatment. There is no evidence yet either way.

### Quantitative IGRA values do not separate disease from infection

An IGRA report always carries a number, such as an interferon-gamma concentration or a spot count. A common question is whether a higher number means a greater chance of active tuberculosis.

A retrospective study in Japan tested this in 10,745 people aged 65 and over who had an IGRA between 2015 and 2024 at two hospitals, including 310 with microbiologically confirmed active disease and 1,158 with latent infection ([Mutoh et al 2026](https://doi.org/10.1128/spectrum.02763-25)). The quantitative values of the two groups overlapped substantially.

For QuantiFERON-TB Gold Plus, the area under the curve across all patients was only 0.462 for the TB1 antigen and 0.470 for TB2, which is close to no discrimination at all. Restricted to IGRA-positive people, these rose to 0.630 and 0.645. For T-SPOT.TB the result differed between hospitals: at one, the area under the curve among IGRA-positive cases was 0.679 for ESAT-6 and 0.670 for CFP-10; at the other, the all-patient values were unusually low, 0.367 and 0.362, an inverse association.

The authors' conclusion is clear: in elderly people, quantitative IGRA values alone cannot distinguish active tuberculosis from latent infection, although they may assist risk stratification in selected situations. The number on the report answers a question about immune memory, not about whether the patient has tuberculosis now.

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/mantoux.jpg", "href": "https://commons.wikimedia.org/wiki/File:Mantoux_test.jpg", "title": "Reading a Mantoux test", "note": "Measure the induration across the forearm, not the redness.", "credit": "Public domain, Wikimedia Commons", "w": 700, "h": 475}]}
```

- Neither test separates infection from disease, and neither predicts well who will progress. Their main use is to find people with TB infection who may benefit from preventive treatment.
- Newer skin tests using ESAT-6 and CFP-10 antigens (TBST) are endorsed by WHO as an alternative to TST and IGRA.
- A negative test never rules out active TB in a sick patient.

```vn
{"en": "**Viet Nam uses a single tuberculin cut-off, and it is lower than the one most textbooks teach.** Decision 162/QĐ-BYT defines a Mantoux test as **positive when the transverse diameter of the induration is 5 mm or more**, and negative below 5 mm, for everyone. There are no 10 mm or 15 mm tiers.\n\nThe guideline is equally specific about technique, which is where most false results are made:\n\n- 0.1 ml of PPD, intradermally, into the upper third of the **left** volar forearm, with a 27-gauge needle on a single-use 1 ml syringe.\n- Inject within **20 minutes** of drawing up.\n- Read at 48 to 72 hours, and **preferably at 65 to 72 hours**, which is a narrower window than the usual advice.\n- Discard an opened vial after **one month**, or earlier if it changes colour.\n\nThe guideline also recognises the newer antigen-based skin tests (Diaskintest, C-Tb, C-TST) and IGRAs (QuantiFERON, T-SPOT), but notes that the National TB Programme currently works with TST and IGRA, and will issue detailed instructions for the others once approved.", "vi": "**Việt Nam dùng một ngưỡng tuberculin duy nhất, và ngưỡng đó thấp hơn mức mà phần lớn sách giáo khoa dạy.** Quyết định 162/QĐ-BYT quy định phản ứng Mantoux **dương tính khi đường kính ngang của cục sẩn từ 5 mm trở lên**, âm tính khi dưới 5 mm, áp dụng cho mọi đối tượng. Không có các mốc 10 mm hay 15 mm.\n\nHướng dẫn cũng rất cụ thể về kỹ thuật, vốn là nơi phát sinh phần lớn kết quả sai:\n\n- Tiêm trong da 0,1 ml Tuberculin PPD vào 1/3 trên mặt trước cẳng tay **trái**, dùng kim cỡ 27 gauge trên bơm tiêm nhựa 1 ml dùng một lần.\n- Tiêm trong vòng **20 phút** sau khi lấy thuốc vào bơm tiêm.\n- Đọc kết quả sau 48 đến 72 giờ, và **nên đọc ở thời điểm 65 đến 72 giờ**, tức là khoảng hẹp hơn khuyến cáo thường gặp.\n- Hủy lọ đã mở nắp sau **01 tháng**, hoặc sớm hơn nếu sinh phẩm đổi màu.\n\nHướng dẫn cũng công nhận các test da thế hệ mới dùng kháng nguyên đặc hiệu (Diaskintest, Cy-Tb, C-TST) và IGRA (QuantiFERON, T-SPOT), nhưng nêu rõ Chương trình Chống lao hiện làm việc với TST và IGRA, và sẽ có hướng dẫn chi tiết cho các kỹ thuật còn lại sau khi được Bộ Y tế phê duyệt."}
```

## Take it away

- TST and IGRA measure T-cell memory, not bacteria.
- IGRA antigens come from RD1, absent from BCG, so IGRA avoids BCG cross-reaction.
- Both can be negative in severe immune suppression and in active TB.
- Neither distinguishes infection from disease.
- Quantitative IGRA values do not separate active disease from latent infection; the number reports immune memory, not current disease.

## Check yourself

```quiz
[
 {"q": "Which antigens does an IGRA use?", "options": ["PPD", "ESAT-6 and CFP-10", "Lipoarabinomannan", "Mycolic acids"], "answer": 1, "explain": "ESAT-6 and CFP-10 are encoded in RD1."},
 {"q": "A negative IGRA in a patient with cough, fever and a cavity on X-ray means…", "options": ["TB has been ruled out", "TB is still likely; test sputum", "The patient has NTM, not TB", "BCG has protected the patient"], "answer": 1, "explain": "IGRA is not a diagnostic test for active TB."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| IGRA | Blood test for TB disease | Blood test for T-cell memory of TB antigens |
| RD1 | A gene for drug resistance | A genome region present in M. tuberculosis but deleted from BCG |
| Anergy | Being tired | Failure of T cells to respond to antigens they should recognise |

## Further reading

- Pai M et al. Gamma interferon release assays for detection of Mycobacterium tuberculosis infection. *Clin Microbiol Rev* 2014. [PMID 24396134](https://pubmed.ncbi.nlm.nih.gov/24396134/) · [DOI](https://doi.org/10.1128/CMR.00034-13)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis, tests for TB infection. 2022. [WHO](https://www.who.int/publications/i/item/9789240056084)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Mutoh Y et al. Diagnostic utility of quantitative interferon-gamma release assays in elderly patients with tuberculosis. *Microbiol Spectr* 2026. [PMID 41665373](https://pubmed.ncbi.nlm.nih.gov/41665373/) · [DOI](https://doi.org/10.1128/spectrum.02763-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12955447/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Apriani L et al. Diagnostic Performance of New Commercial Interferon-Gamma Release Assays for Mycobacterium tuberculosis Infection: An Updated Systematic Review and Meta-analysis. *Clin Infect Dis* 2026. [PMID 41738388](https://pubmed.ncbi.nlm.nih.gov/41738388/) · [DOI](https://doi.org/10.1093/cid/ciag102) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13341243/)
- Wang MS et al. Conversion or Reversion of Interferon γ Release Assays for Mycobacterium tuberculosis Infection: A Systematic Review and Meta-analysis. *Clin Infect Dis* 2025. [PMID 38954503](https://pubmed.ncbi.nlm.nih.gov/38954503/) · [DOI](https://doi.org/10.1093/cid/ciae357)
