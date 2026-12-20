# TB meningitis: the diagnosis you cannot wait for

> Treat on suspicion. The stage at which you start decides the outcome.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Tuberculous meningitis kills or disables a large share of the people who get it, and the single strongest predictor of outcome is how far the disease has advanced when treatment starts. Yet it is the form of TB where confirmation is hardest: the bacterial load in cerebrospinal fluid is tiny, culture takes weeks, and every rapid test is insensitive.

This produces a specific clinical trap. The clinician waits for confirmation, and the patient deteriorates while waiting. In TB meningitis, **the decision to treat usually has to be made before the diagnosis is confirmed.**

## The concept

### How it presents

The classic course is **subacute**: one to three weeks of headache, fever and malaise, then vomiting, confusion, cranial nerve palsies (the sixth nerve most often), and finally coma. A purely acute presentation happens, and so does a very indolent one.

Features that should make you think of TB rather than bacterial meningitis:

- A history measured in weeks, not hours.
- Cranial nerve palsies, especially VI, III or VII.
- Hyponatraemia.
- A chest radiograph showing TB, particularly a miliary pattern.
- HIV infection, or a known TB contact.
- Stroke in a young person with fever.

### The CSF

| Finding | Typical in TB meningitis |
| --- | --- |
| Appearance | Clear or slightly opalescent |
| White cells | Tens to a few hundred per mm³, lymphocyte-predominant (neutrophils early) |
| Protein | Raised, often markedly |
| Glucose | Low, with a low CSF:plasma ratio |
| Smear for AFB | Positive in a minority; yield rises steeply with volume and careful examination |
| Xpert Ultra | Recommended as the initial test on CSF; a negative result does not exclude |
| Culture | The reference standard, but weeks away |

**Volume is the single thing you control.** Sensitivity of every CSF test rises with the volume centrifuged. Send the largest volume that is safe, and say on the request that TB is suspected.

### Staging, which drives prognosis

The British Medical Research Council grades are still used:

| Grade | Description |
| --- | --- |
| I | Alert, no focal neurological signs |
| II | Reduced consciousness without coma, or focal signs |
| III | Coma or dense neurological deficit |

Outcome worsens sharply with grade, which is the argument for treating on suspicion.

### Treatment principles

- **Start on suspicion.** Do not wait for confirmation in a patient who is deteriorating.
- **Corticosteroids.** Dexamethasone improved survival in a randomised trial in adolescents and adults, and adjunctive steroids are standard in HIV-negative patients.
- **Duration is long**, typically 12 months, and the drugs that penetrate the CSF best are not the ones with the best lung activity.
- **Intensified regimens** with higher-dose rifampicin and a fluoroquinolone were tested in a randomised trial in Vietnam and did not improve survival overall, so intensification is not routine.
- **Watch for hydrocephalus, stroke and hyponatraemia**, which cause much of the disability.

A detailed treatment discussion is in lesson 13-12.

```vn
{"en": "Much of what the world knows about treating TB meningitis was learned in Viet Nam. The randomised trial that established **adjunctive dexamethasone** enrolled adolescents and adults in Ho Chi Minh City, and the trial of **intensified therapy** with higher-dose rifampicin and levofloxacin, which found no overall survival benefit, was also conducted here.\n\nBoth results are now in guidance used worldwide. If you work on TB meningitis in Viet Nam, you are working in the setting that produced the current standard of care, and in the setting where the next question will probably be answered.", "vi": "Phần lớn những gì thế giới biết về điều trị lao màng não được học từ Việt Nam. Thử nghiệm ngẫu nhiên xác lập vai trò của **dexamethasone bổ trợ** đã tuyển trẻ vị thành niên và người lớn tại Thành phố Hồ Chí Minh, và thử nghiệm **phác đồ tăng cường** với rifampicin liều cao kèm levofloxacin, vốn không tìm thấy lợi ích sống còn nói chung, cũng được thực hiện ở đây.\n\nCả hai kết quả nay đều nằm trong các hướng dẫn được dùng trên toàn thế giới. Nếu bạn làm về lao màng não ở Việt Nam, bạn đang làm việc ngay trong bối cảnh đã tạo ra chuẩn mực chăm sóc hiện hành, và cũng là bối cảnh nơi câu hỏi tiếp theo nhiều khả năng sẽ được trả lời."}
```

## See it in practice

```case
{"title": "Headache for two weeks", "start": "s1", "steps": {
 "s1": {"text": "A 28-year-old man has had headache and fever for 12 days, and this morning could not abduct his right eye. He is drowsy but rousable. What is your first priority?", "choices": [
  {"label": "Lumbar puncture with a large volume for TB testing, and start treatment on suspicion", "next": "s2"},
  {"label": "Wait for CSF culture before any treatment", "feedback": "Culture takes weeks and outcome worsens sharply with each stage of deterioration. Treatment starts on suspicion.", "correct": false},
  {"label": "Treat as bacterial meningitis only", "feedback": "A two-week history with a sixth nerve palsy fits TB meningitis. Bacterial cover may be given too, but TB treatment should not wait.", "correct": false}]},
 "s2": {"text": "CSF: 180 white cells, 85% lymphocytes, protein 2.1 g/L, glucose low. Xpert Ultra on CSF: MTB not detected. What now?", "choices": [
  {"label": "Continue TB treatment: a negative Xpert does not exclude TB meningitis", "next": "s3"},
  {"label": "Stop TB treatment: Xpert is negative", "feedback": "Xpert Ultra is recommended as the initial CSF test precisely because it is fast, but its sensitivity on CSF is limited. The CSF profile here is classic.", "correct": false}]},
 "s3": {"text": "He is MRC grade II. Dexamethasone is added. CSF culture grows M. tuberculosis three weeks later.", "end": "Treatment started on grade II rather than grade III. That decision, not the culture, determined the outcome."}}}
```

```order
{"prompt": "Put the usual sequence of untreated TB meningitis in order.", "items": ["Headache, fever and malaise for one to three weeks", "Vomiting and personality change", "Cranial nerve palsies, especially the sixth", "Reduced consciousness", "Coma, stroke or hydrocephalus"], "explain": "The point of knowing the sequence is to intervene early in it. Outcome tracks the stage at which treatment begins."}
```

## Take it away

- Outcome in TB meningitis depends mostly on the stage at which treatment starts.
- Treat on suspicion; do not wait for confirmation in a deteriorating patient.
- Send the largest safe volume of CSF: sensitivity of every test rises with volume.
- Xpert Ultra is the recommended initial CSF test, but a negative result does not exclude the diagnosis.
- Adjunctive dexamethasone improved survival in a randomised trial; intensified antibiotic regimens did not.

## Check yourself

```reveal
[
 {"q": "Why is CSF volume so important in suspected TB meningitis?", "a": "Because the bacillary load is very low. Smear, Xpert and culture all become more sensitive as the volume centrifuged increases."},
 {"q": "Which features point away from ordinary bacterial meningitis?", "a": "A subacute history over weeks, cranial nerve palsies, hyponatraemia, a TB-compatible chest film, HIV infection, and stroke with fever in a young person."},
 {"q": "Did intensifying the antibiotic regimen improve survival in TB meningitis?", "a": "No. A randomised trial of intensified therapy with higher-dose rifampicin and a fluoroquinolone did not improve survival overall, so it is not routine."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Lymphocytic meningitis | Viral meningitis | A profile that includes TB, and TB is the one that kills if missed |
| MRC grade | Severity of symptoms | A defined neurological staging that predicts outcome |
| Negative Xpert on CSF | TB excluded | Insufficient evidence: sensitivity on CSF is limited |
| Subacute | Mild | Slower onset, but with the highest mortality of any form of TB |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- Wilkinson RJ et al. Tuberculous meningitis. *Nat Rev Neurol* 2017. [PMID 28884751](https://pubmed.ncbi.nlm.nih.gov/28884751/) · [DOI](https://doi.org/10.1038/nrneurol.2017.120)
- Thwaites GE et al. Dexamethasone for the treatment of tuberculous meningitis in adolescents and adults. *N Engl J Med* 2004. [PMID 15496623](https://pubmed.ncbi.nlm.nih.gov/15496623/) · [DOI](https://doi.org/10.1056/NEJMoa040573)
- Heemskerk AD et al. Intensified antituberculosis therapy in adults with tuberculous meningitis. *N Engl J Med* 2016. [PMID 26760084](https://pubmed.ncbi.nlm.nih.gov/26760084/) · [DOI](https://doi.org/10.1056/NEJMoa1507062)
