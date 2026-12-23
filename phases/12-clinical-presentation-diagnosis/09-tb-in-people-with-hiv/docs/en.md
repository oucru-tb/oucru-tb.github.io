# Tuberculosis in people with HIV

> Different presentation, different tests, and a deterioration that is not failure.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~65 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

HIV changes TB in every respect that matters clinically: who gets it, how it looks, which tests work, when to start which drugs, and what happens after treatment begins. A clinician who manages TB the same way in a person with advanced HIV will miss the diagnosis, mistime antiretroviral therapy, and be surprised by a deterioration that was predictable.

## The concept

### Why risk is so high

HIV depletes CD4 T cells, the cells on which the granuloma depends. Containment fails, so both recent infection and long-contained infection progress. Risk rises as CD4 count falls, and remains elevated even on effective antiretroviral therapy, though much reduced.

### How the disease looks different

| Feature | Preserved CD4 | Advanced immunosuppression |
| --- | --- | --- |
| Chest radiograph | Upper zone infiltrates, cavities | Lower or diffuse changes, lymphadenopathy, sometimes a normal film |
| Sputum smear | More often positive | More often negative |
| Extrapulmonary and disseminated disease | Less common | Common |
| Mycobacteraemia | Rare | Frequent in advanced disease |
| TST and IGRA | More often positive | Often negative; a negative result means little |

**A normal chest radiograph does not exclude TB in advanced HIV.** This single fact accounts for a large share of missed diagnoses.

### Tests that are specifically useful

- **Xpert MTB/RIF Ultra** on sputum, and on extrapulmonary samples, as the initial test.
- **Urine LF-LAM.** A lateral flow urine test for a mycobacterial cell wall antigen. It is insensitive in general but its sensitivity rises as CD4 falls, so it is recommended in seriously ill people with HIV and in those with low CD4 counts. A trial of LAM-guided treatment reported reduced mortality in hospitalised adults with HIV.
- **Mycobacterial blood culture** in people who are very unwell with advanced disease.

```media
{"items": [{"kind": "image", "src": "media/hiv-tb-diagnostic-pathway.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13517121/", "title": "Choosing TB tests in people with HIV by clinical situation", "note": "The three columns are three situations: inpatients or severe illness, outpatients, and suspected extrapulmonary TB. In column A tests are done in parallel and treatment is not delayed for results. This is the review authors’ scheme, not a national guideline.", "credit": "Cuéllar-Nevárez GE et al., Trop Med Infect Dis 2026;11:213, Figure 1. CC BY 4.0.", "w": 1400, "h": 764}]}
```

### Timing antiretroviral therapy

This is the question that comes up at every bedside. Two randomised trials settled the shape of the answer: starting antiretroviral therapy early during TB treatment improves survival, and the sickest patients, those with the lowest CD4 counts, benefit most from starting early.

The exception is **TB meningitis**, where early antiretroviral therapy has not shown benefit and carries the risk of a devastating inflammatory reaction in a closed space. The timing there is handled differently and cautiously.

### IRIS: the deterioration that is not failure

Immune reconstitution inflammatory syndrome is a clinical worsening caused by the returning immune response, not by uncontrolled infection. It comes in two forms:

- **Paradoxical IRIS**: a person already on TB treatment deteriorates after antiretroviral therapy starts, with fever, enlarging nodes, worsening infiltrates or new effusions.
- **Unmasking IRIS**: TB that was present but unrecognised becomes apparent after antiretroviral therapy starts.

Case definitions for use in resource-limited settings exist precisely because IRIS is easily mistaken for treatment failure or for drug resistance. The practical point: before concluding that TB treatment has failed in someone who has just started antiretroviral therapy, consider IRIS, check adherence, and check the drug susceptibility result.

### Other things that go wrong

- **Drug interactions.** Rifampicin induces metabolism of several antiretrovirals. Regimens must be checked against current guidance every time.
- **Overlapping toxicity.** Hepatitis, rash and peripheral neuropathy can come from either set of drugs.
- **Co-trimoxazole preventive therapy** reduces mortality in people with HIV and TB and is part of standard care.

## See it in practice

```case
{"title": "Fever, CD4 of 60", "start": "s1", "steps": {
 "s1": {"text": "A 35-year-old man newly diagnosed with HIV, CD4 60, has had fever and weight loss for a month. He has no cough. Chest radiograph: normal. What do you do?", "choices": [
  {"label": "Send sputum or another sample for Xpert Ultra, send urine LF-LAM, and consider mycobacterial blood culture", "next": "s2"},
  {"label": "Exclude TB because the chest film is normal", "feedback": "A normal film is common in advanced HIV with TB, including disseminated disease. It excludes nothing.", "correct": false},
  {"label": "Start antiretroviral therapy immediately and investigate later", "feedback": "Starting antiretrovirals before looking for TB risks unmasking IRIS in someone with undiagnosed disseminated TB.", "correct": false}]},
 "s2": {"text": "Urine LF-LAM is positive. TB treatment starts. When should antiretroviral therapy begin?", "choices": [
  {"label": "Early during TB treatment, because his CD4 is very low", "next": "s3"},
  {"label": "After completing six months of TB treatment", "feedback": "Randomised trials showed that delaying antiretroviral therapy until TB treatment ends costs lives, most of all at low CD4 counts.", "correct": false}]},
 "s3": {"text": "Three weeks after starting antiretrovirals he develops fever and enlarging cervical nodes. Xpert from the node: MTB detected, rifampicin resistance not detected. What is this?", "choices": [
  {"label": "Paradoxical IRIS: continue both treatments and manage symptomatically", "next": "s4"},
  {"label": "TB treatment failure: change the regimen", "feedback": "There is no rifampicin resistance and he is adherent. Deterioration shortly after antiretrovirals start, with this picture, is IRIS.", "correct": false}]},
 "s4": {"text": "The reaction settles over several weeks. He completes TB treatment and stays on antiretroviral therapy.", "end": "Recognising IRIS prevented an unnecessary regimen change and an unnecessary label of resistance."}}}
```

```match
{"prompt": "Match each situation to its correct interpretation.", "pairs": [["Normal chest film, CD4 60, fever for a month", "TB is not excluded; investigate further"], ["Worsening 3 weeks after antiretrovirals start, no resistance", "Paradoxical IRIS"], ["TB found only after antiretrovirals start", "Unmasking IRIS"], ["Negative IGRA in advanced HIV", "Carries little weight"]]}
```

```vn
{"en": "**Viet Nam lowers the threshold for investigating TB in people living with HIV in three concrete ways.** Decision 162/QĐ-BYT adds to the four-symptom screen a rule that **CRP above 5 mg/L counts as a positive TB symptom screen**; it includes **urine LF-LAM**, with separate indications for inpatients and outpatients; and it accepts an Xpert Ultra **trace** result as bacteriological confirmation.\n\nOn treatment, the standard regimen A1 is used, including in people living with HIV. But the four-month regimen **A1a is excluded when the CD4 count is below 100 cells/mm³**, which is exactly the group in which it is most tempting to shorten treatment.\n\nPut those together and the national position is clear: investigate earlier, accept weaker bacteriological evidence, and do not shorten treatment in the most immunosuppressed. Each of the three moves trades specificity for the chance to treat before the patient dies.", "vi": "**Việt Nam hạ ngưỡng khởi động chẩn đoán lao ở người nhiễm HIV theo ba cách rất cụ thể.** Quyết định 162/QĐ-BYT bổ sung vào bộ 4 triệu chứng một quy định: **CRP trên 5 mg/L được tính là sàng lọc triệu chứng lao dương tính**; đưa vào **LF-LAM nước tiểu**, với chỉ định riêng cho người bệnh nội trú và ngoại trú; và chấp nhận kết quả **trace** trên Xpert Ultra là bằng chứng vi khuẩn khẳng định lao.\n\nVề điều trị, phác đồ chuẩn A1 vẫn được dùng, kể cả ở người nhiễm HIV. Nhưng phác đồ 4 tháng **A1a bị loại trừ khi số lượng CD4 dưới 100 tế bào/mm³**, đúng ở nhóm mà việc rút ngắn điều trị trông hấp dẫn nhất.\n\nGhép ba điều đó lại, quan điểm quốc gia khá rõ: khởi động chẩn đoán sớm hơn, chấp nhận bằng chứng vi khuẩn yếu hơn, và không rút ngắn điều trị ở người suy giảm miễn dịch nặng nhất. Cả ba lựa chọn đều đánh đổi độ đặc hiệu để lấy cơ hội điều trị trước khi người bệnh tử vong."}
```

## Take it away

- A normal chest radiograph does not exclude TB in advanced HIV.
- Urine LF-LAM is recommended in seriously ill people with HIV and in those with low CD4 counts, where its sensitivity is highest.
- Antiretroviral therapy should start early during TB treatment, and the lowest CD4 counts benefit most. TB meningitis is the exception.
- Deterioration after antiretrovirals start is often IRIS, not failure. Check adherence and susceptibility before changing anything.
- Rifampicin interacts with several antiretrovirals; check the combination against current guidance every time.

## Check yourself

```reveal
[
 {"q": "Why is a negative IGRA unhelpful in advanced HIV?", "a": "Both TST and IGRA depend on a T-cell response that is depleted. A negative result reflects the immune state, not the absence of infection."},
 {"q": "Why does urine LF-LAM work better the sicker the patient is?", "a": "Its sensitivity rises with disseminated, high-burden disease and falling CD4, which is exactly the group in which rapid treatment matters most."},
 {"q": "How do you tell IRIS from treatment failure?", "a": "Timing in relation to starting antiretrovirals, adherence, and the drug susceptibility result. IRIS is an inflammatory worsening on effective treatment and has published case definitions."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| IRIS | An allergic reaction | Clinical worsening caused by a recovering immune response |
| Unmasking IRIS | New infection | TB that was already present becoming apparent as immunity returns |
| LF-LAM | A general TB test | A urine antigen test whose value is concentrated in advanced HIV disease |
| Normal chest film | No pulmonary TB | Common in advanced HIV; excludes nothing |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- Abdool Karim SS et al. Integration of antiretroviral therapy with tuberculosis treatment (SAPiT). *N Engl J Med* 2011. [PMID 22010915](https://pubmed.ncbi.nlm.nih.gov/22010915/) · [DOI](https://doi.org/10.1056/NEJMoa1014181)
- Blanc FX et al. Earlier versus later start of antiretroviral therapy in HIV-infected adults with tuberculosis (CAMELIA). *N Engl J Med* 2011. [PMID 22010913](https://pubmed.ncbi.nlm.nih.gov/22010913/) · [DOI](https://doi.org/10.1056/NEJMoa1013911)
- Meintjes G et al. Tuberculosis-associated immune reconstitution inflammatory syndrome: case definitions for use in resource-limited settings. *Lancet Infect Dis* 2008. [PMID 18652998](https://pubmed.ncbi.nlm.nih.gov/18652998/) · [DOI](https://doi.org/10.1016/S1473-3099(08)70184-1)
- Gupta-Wright A et al. Rapid urine-based screening for tuberculosis in HIV-positive patients admitted to hospital in Africa (STAMP). *Lancet* 2018. [PMID 30032978](https://pubmed.ncbi.nlm.nih.gov/30032978/) · [DOI](https://doi.org/10.1016/S0140-6736(18)31267-4)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Cuéllar-Nevárez GE et al. Current and Emerging Diagnostic Approaches for Tuberculosis in People Living with HIV: Challenges and Future Perspectives. *Trop Med Infect Dis* 2026. [PMID 42646790](https://pubmed.ncbi.nlm.nih.gov/42646790/) · [DOI](https://doi.org/10.3390/tropicalmed11080213) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13517121/)
- Maartens G. The changing landscape of diagnosing HIV-associated tuberculosis. *S Afr Med J* 2026. [PMID 42563647](https://pubmed.ncbi.nlm.nih.gov/42563647/) · [DOI](https://doi.org/10.7196/SAMJ.2026.v116i6b.3965)
- Boyles T et al. Empiric tuberculosis treatment in hospitalised adults with advanced HIV disease in Africa: applying the therapeutic threshold to clinical practice. *Lancet Infect Dis* 2026. [PMID 42508442](https://pubmed.ncbi.nlm.nih.gov/42508442/) · [DOI](https://doi.org/10.1016/S1473-3099%2826%2900351-8)
