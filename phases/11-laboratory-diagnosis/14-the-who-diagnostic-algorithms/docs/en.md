# The WHO diagnostic algorithms

> A test answers a question. An algorithm decides which question to ask next.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-12
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Each previous lesson in this phase described one test. A patient does not arrive with a test; they arrive with a cough, or a fever, or a lymph node. The algorithm is the thing that turns a menu of tests into a sequence of decisions, and it is where good tests are most often wasted: a cartridge used on the wrong patient, a culture never sent, a resistance result that arrives after the regimen was fixed.

## The concept

### The one rule that changed everything

**A rapid molecular diagnostic test, not smear microscopy, is the initial test for everyone with presumed TB.** WHO states this for adults and children, pulmonary and extrapulmonary disease, with or without HIV. Everything else in the algorithm follows from it.

The reason is arithmetic. Smear misses about half of pulmonary TB and all resistance. A molecular test finds more cases and reports rifampicin in the same run.

### The core sequence

1. **Presumptive TB** → rapid molecular test (Xpert Ultra, Truenat, or another recommended test) on the best available specimen.
2. **TB detected** → act on the rifampicin result immediately, and send for further resistance testing: Xpert MTB/XDR, LPA, tNGS or culture-based DST.
3. **TB detected, rifampicin resistance detected** → start an appropriate regimen; confirm where pre-test probability is low; test fluoroquinolone status urgently.
4. **TB not detected, but clinical suspicion persists** → do not stop. Repeat on a better specimen, send culture, consider other specimen types, and consider treating on clinical grounds in a seriously ill patient.
5. **Culture and DST in parallel** for everyone where resources allow, and always in previously treated patients and treatment failures.

### Recent changes in the choice of first test

The principle of the algorithm has not changed, but step 1 has more options ([Walzl 2026](https://doi.org/10.1016/j.lanmic.2026.101435), [Horne 2026](https://doi.org/10.1002/14651858.cd016396)).

| Situation | Option |
| --- | --- |
| District level or above, sputum available | Xpert Ultra or Truenat |
| Peripheral level without an Xpert machine | A near point-of-care molecular test; sensitivity about 7.5 percentage points below Xpert Ultra |
| Adults and adolescents who cannot produce sputum | Tongue swab, under the WHO recommendation of [March 2026](https://www.who.int/news/item/24-03-2026-who-recommends-new-diagnostic-tools-to-help-end-tb) |
| Very limited resources | Pooled sputum |
| People with HIV who have symptoms or severe illness | Molecular test and LF-LAM in parallel |

Near point-of-care tests do not report rifampicin resistance. If one is used at step 1, a positive result must be linked at once to a resistance test at step 2.

### Where the algorithm branches

| Group | Change to the sequence |
| --- | --- |
| Person living with HIV, seriously ill or low CD4 | Add urine LF-LAM; do not wait for sputum; treat early |
| Child | Accept non-sputum specimens (stool, gastric aspirate, nasopharyngeal aspirate); accept a trace result as positive; a negative test does not exclude TB |
| Extrapulmonary suspicion | Xpert Ultra is recommended on CSF, lymph node and some other specimens; send the largest volume possible; always send culture and histology where tissue is available |
| Previously treated, contact of a resistant case, or failing treatment | Resistance testing is not optional; start it at the same time as diagnosis |
| Screening (for example contacts, prisons, people with HIV) | Screening tools differ from diagnostic tools: symptoms, chest radiography, computer-aided detection and C-reactive protein triage first, then a confirmatory molecular test |

### Three recurring algorithm failures

1. **The test that is not sent.** A clinician stops after one negative Xpert on a poor specimen. The algorithm says repeat and culture.
2. **The result that arrives too late to matter.** Resistance testing started only after treatment failure. Reflex testing on the same specimen avoids this.
3. **A positive result treated as the end of the work-up.** TB detected is the beginning: resistance, HIV status, extent of disease and contacts all follow.

### Reading an algorithm as a bioinformatician or microbiologist

An algorithm encodes the pre-test probability of each step. The same Xpert result means different things at step 1 and step 4, because the population reaching step 4 is different. This is the same reasoning as predictive value, applied in sequence, and it explains why confirmatory testing is written into some branches and not others.

```media
{"items": [{"kind": "image", "src": "media/sensitivity-by-population.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/", "title": "The sensitivity of one test changes with the people tested and the reference standard", "note": "In the table, Xpert sensitivity against culture is 85% in people seeking care but 73% in people with cough found in a community survey. The “Novel” test is hypothetical. When you read an algorithm, ask which population the numbers came from.", "credit": "Kendall EA et al., Lancet Microbe 2025;6:101237, Figure 3. CC BY 4.0.", "w": 1400, "h": 568}]}
```

### An algorithm judged as a test

An algorithm has a sensitivity and a specificity too, and needs validating somewhere other than where it was built. The two WHO treatment decision algorithms for children are the clearest example, because they were re-evaluated on an independent dataset of 1,886 children in 11 countries ([Olbrich et al. 2025](https://doi.org/10.1371/journal.pmed.1004610)).

The result: sensitivity 84.3% for the algorithm using chest X-ray and 90.6% for the one without, but specificity only 50.6% and 30.8%. The right reading is not "the algorithm is poor" but "the algorithm is deliberately tilted towards missing few, accepting overtreatment".

Three things to ask of any algorithm:

1. **Which error is it optimised against?** An algorithm for young children prioritises not missing cases, because a miss kills. A community screening algorithm prioritises not running too many confirmatory tests.
2. **Which population do the numbers come from?** In that study, specificity ranged from 25.5% to 73.2% across the component studies. Same algorithm, very different results by setting.
3. **Which step was not evaluated?** That study could not evaluate the initial triage step, since the data were retrospective. The unevaluated part of an algorithm is often the part deciding who enters it.

### The algorithm and the person using it

Agreement between algorithm and local clinician was 85.4%. The disagreement clustered in the unlikely-TB group. Algorithm and experienced clinician agree on the easy cases and differ on the hard ones, exactly where the decision matters.

Hence a principle that holds for any algorithm, adult diagnosis included: an algorithm raises the floor, not the ceiling. It keeps inexperienced settings from missing cases, but does not replace thinking in a complex case.

### When to depart from the algorithm

Some situations justify a documented departure:

- The person is severely ill and cannot wait, so empirical treatment starts first.
- A different diagnosis is more likely and the algorithm is obscuring it, such as NTM lung disease or lung cancer.
- A result does not fit the whole picture, such as an isolated rifampicin-resistant result where resistance is rare, which needs confirming before the regimen changes.
- The person has been treated for TB before, so the pre-test probability of resistance is quite different.

## See it in practice

```order
{"prompt": "Put the diagnostic steps in the order WHO's algorithm expects.", "items": ["Identify a person with presumed TB", "Collect the best available specimen", "Rapid molecular test as the initial test", "Act on the rifampicin result and send further resistance testing", "Send culture and DST, especially if the molecular test was negative but suspicion persists"], "explain": "The step most often skipped is the last one. A negative rapid test in a patient you are still worried about is not an end point."}
```

```case
{"title": "Still coughing after a negative test", "start": "s1", "steps": {
 "s1": {"text": "A 38-year-old woman has coughed for 6 weeks, lost weight, and has an abnormal chest radiograph. Xpert Ultra on one specimen: MTB not detected. What next?", "choices": [
  {"label": "Repeat on a good-quality specimen and send culture", "next": "s2"},
  {"label": "Reassure her that TB is excluded", "feedback": "A single negative rapid test does not exclude TB, particularly with compatible symptoms and radiology. The algorithm continues.", "correct": false},
  {"label": "Start TB treatment immediately", "feedback": "She is not seriously ill and further testing is feasible. Empirical treatment is for patients who cannot wait.", "correct": false}]},
 "s2": {"text": "The repeat Xpert is also negative. Culture is pending. She is not severely ill. What now?", "choices": [
  {"label": "Investigate alternative diagnoses while awaiting culture, and review her", "next": "s3"},
  {"label": "Declare her TB-free and discharge", "feedback": "Culture is pending and adds cases beyond molecular testing. Review is part of the algorithm.", "correct": false}]},
 "s3": {"text": "Culture grows M. tuberculosis at 3 weeks; DST shows a fully susceptible strain.", "end": "Culture found what two molecular tests missed. That is exactly why the algorithm keeps it."}}}
```

```vn
{"en": "**Viet Nam has its own numbered algorithms, and two national twists worth knowing.** Decision 162/QĐ-BYT contains eight diagnostic algorithms (Sơ đồ 1 to 8) covering adults, children, people living with HIV, extrapulmonary disease and drug-resistant TB. They follow the WHO logic you have just learned, with the molecular test first.\n\nTwo details are specific to the national guideline. First, **software using artificial intelligence may be used to assist chest X-ray reading**, which the guideline states explicitly rather than leaving to local practice. Second, the three entry doors to investigation are written into the suspect definition: clinical symptoms, a risk condition, **or** an abnormal chest X-ray alone. A person with no symptoms at all enters the pathway on the film.\n\nWhen you apply an algorithm in Viet Nam, check it against the numbered sơ đồ rather than the WHO figure, because the two differ in the detail that decides the next test.", "vi": "**Việt Nam có hệ thống sơ đồ đánh số riêng, kèm hai điểm đặc thù đáng nhớ.** Quyết định 162/QĐ-BYT gồm tám sơ đồ chẩn đoán (Sơ đồ 1 đến 8) bao phủ người lớn, trẻ em, người nhiễm HIV, lao ngoài phổi và lao kháng thuốc. Các sơ đồ này theo đúng logic của WHO mà bạn vừa đọc, với xét nghiệm sinh học phân tử đứng đầu.\n\nHai chi tiết mang tính đặc thù quốc gia. Thứ nhất, **có thể sử dụng phần mềm trí tuệ nhân tạo hỗ trợ đọc phim Xquang ngực**, điều mà hướng dẫn nêu rõ chứ không để tuyến dưới tự quyết. Thứ hai, ba cửa vào quy trình chẩn đoán được viết thẳng vào định nghĩa người nghi mắc lao: triệu chứng lâm sàng, tình trạng bệnh lý hoặc yếu tố nguy cơ, **hoặc** chỉ riêng hình ảnh bất thường nghi lao trên Xquang ngực. Một người hoàn toàn không có triệu chứng vẫn vào quy trình nhờ phim chụp.\n\nKhi áp dụng một sơ đồ tại Việt Nam, hãy đối chiếu với sơ đồ đánh số trong hướng dẫn quốc gia thay vì hình trong tài liệu WHO, vì hai bên khác nhau đúng ở chi tiết quyết định xét nghiệm kế tiếp."}
```

## Take it away

- A rapid molecular test is the initial diagnostic test for everyone with presumed TB.
- Resistance testing should be reflexive, not a later request after failure.
- A negative rapid test does not exclude TB: repeat, culture, consider other specimens, and reassess.
- The algorithm branches for HIV, children, extrapulmonary disease and previously treated patients.
- Screening and diagnosis are different tasks with different tools.
- An algorithm raises the floor, not the ceiling: it keeps inexperienced settings from missing cases, but does not replace thinking in hard ones.

## Check yourself

```reveal
[
 {"q": "Why does WHO put a molecular test, not smear, first?", "a": "Smear misses about half of pulmonary TB and reports nothing about resistance. A molecular test finds more cases and gives the rifampicin result in the same run."},
 {"q": "Why does the same Xpert result mean something different at step 1 and step 4 of an algorithm?", "a": "Because the pre-test probability differs. The population reaching step 4 has already been filtered, so predictive values change."},
 {"q": "What is the most common algorithm failure you can personally prevent?", "a": "Stopping after one negative test on a poor specimen. Repeating on a good specimen and sending culture is usually within reach."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Algorithm | A bureaucratic flowchart | An encoding of pre-test probability and sequence of decisions |
| Initial test | The first test available | The test WHO recommends be done first, which is a rapid molecular test |
| Reflex testing | Testing on request | Testing triggered automatically by the previous result |
| Presumptive TB | Confirmed TB | A person with symptoms, signs or risk factors warranting testing |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
- Kay AW et al. Xpert MTB/RIF Ultra assay for tuberculosis disease and rifampicin resistance in children. *Cochrane Database Syst Rev* 2025. [PMID 41128098](https://pubmed.ncbi.nlm.nih.gov/41128098/) · [DOI](https://doi.org/10.1002/14651858.CD013359.pub4)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Walzl G et al. Advances in tuberculosis diagnostics and biomarkers, 2020-26: scientific evidence, recommendations, gaps, and developmental priorities. *Lancet Microbe* 2026. [PMID 42526490](https://pubmed.ncbi.nlm.nih.gov/42526490/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101435)
- Horne DJ et al. Near point-of-care nucleic acid amplification tests (NPOC-NAATs) using respiratory specimens for detection of pulmonary tuberculosis. *Cochrane Database Syst Rev* 2026. [PMID 42852683](https://pubmed.ncbi.nlm.nih.gov/42852683/) · [DOI](https://doi.org/10.1002/14651858.cd016396)
- Olbrich L et al. Diagnostic accuracy of the WHO tuberculosis treatment decision algorithms for children with presumptive tuberculosis: An individual participant data meta-analysis. *PLoS Med* 2025. [PMID 41252347](https://pubmed.ncbi.nlm.nih.gov/41252347/) · [DOI](https://doi.org/10.1371/journal.pmed.1004610) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12626314/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Léveillé N et al. A review of tuberculosis diagnostic guidelines: identification of areas of consensus and divergence to support diagnostic access decision-making. *J Clin Microbiol* 2026. [PMID 43012554](https://pubmed.ncbi.nlm.nih.gov/43012554/) · [DOI](https://doi.org/10.1128/jcm.01206-25)
- Kendall EA et al. Whom tuberculosis tests detect and why it matters: implications for diagnostic algorithms. *Lancet Microbe* 2025. [PMID 41115442](https://pubmed.ncbi.nlm.nih.gov/41115442/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101237) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829553/)
