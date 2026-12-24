# Monitoring treatment response

> Each monitoring test answers a slightly different question from the one you are asking.

**Phase:** 13 Treatment and care
**Type:** Bench
**Prerequisites:** 13-02
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

You have started treatment. Now you need to answer two questions, repeatedly, for months: **is it working**, and **is it harming them**. This lesson is about the first. The tests you have are imperfect, and each one answers a slightly different question than the one you are asking.

## The concept

### What each monitoring test actually tells you

| Test | Question it answers | What it cannot do |
| --- | --- | --- |
| Symptoms and weight | Is the person getting better? | Improve early even when treatment is failing microbiologically |
| Smear microscopy | Are there acid-fast bacilli in the sputum? | Distinguish live from dead bacilli; smear can stay positive while culture turns negative |
| Culture | Are there viable organisms? | Give an answer for 2 to 6 weeks |
| Chest X-ray | How much damage is there? | Resolve quickly; scarring persists and is not failure |
| Xpert / molecular tests | Is MTB DNA present? | Be used for monitoring: DNA from dead bacilli persists for months |

The last row is a common and expensive error. **Do not use Xpert to monitor treatment.** It will stay positive and you will frighten everybody.

```media
{"items": [{"kind": "image", "src": "media/bacillary-load-endpoints.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6615592/", "title": "Bacterial load in sputum during treatment and the points used to judge it", "note": "The dashed line is the detection limit of culture. The grey zone below it is what the test cannot see: a negative culture does not mean no bacilli. The curves that rise after month 6 are early and late relapse.", "credit": "Davies G et al., PLoS Med 2019;16:e1002851, Figure 2. CC BY 3.0 IGO.", "w": 1400, "h": 918}]}
```

### Culture conversion

Culture conversion is defined as two consecutive negative cultures taken at least 30 days apart, dated to the first of them. It is the standard intermediate marker in DR-TB programmes and in trials.

The important caveat comes from a systematic review of sputum monitoring: **two-month culture conversion is a modest predictor of relapse**. Pooled sensitivity for predicting relapse was around 40% and specificity around 80%. In other words, most people who relapse had converted at two months.

So culture conversion is useful for the individual as reassurance and for the programme as a monitoring indicator, but it cannot be used to decide that an individual is cured, nor to shorten their treatment.

### Biomarkers in place of culture: ready yet?

No. [McClean 2026](https://doi.org/10.1016/j.ijid.2026.109306) reviewed 678 biomarkers from 41 studies against WHO criteria. No biomarker measured **during treatment** met the minimum threshold for predicting long-term outcome. Culture remains the reference test, although it is slow and predicts relapse only moderately.

### What monitoring schedule looks like

- **Drug-susceptible TB:** sputum smear or culture at the end of the intensive phase, and at the end of treatment; weight at every visit, with dose adjusted when weight bands change.
- **Drug-resistant TB:** monthly culture through treatment, which is what makes culture conversion measurable; plus the safety monitoring in the next lesson.

### When to suspect failure

Suspect failure when culture remains positive at month 4 or later, when a culture that had converted becomes positive again on two occasions, or when the person deteriorates clinically with a positive smear or culture.

Before concluding resistance, check the three things that look identical to resistance:

1. **Adherence.** Pill counts, video-observed therapy records, honest conversation.
2. **Absorption.** Vomiting, severe diarrhoea, short bowel, uncontrolled diabetes, HIV enteropathy. This is the case for therapeutic drug monitoring.
3. **The right diagnosis.** Is some of this chronic lung disease, aspergilloma, bronchiectasis, or nontuberculous mycobacteria rather than failing TB?

Then repeat DST.

### Post-treatment

A person who completes treatment should be told what recurrence looks like and to come back early. Routine culture surveillance after cure is not recommended, but symptom-based return is.

## See it in practice

A woman on the standard six-month regimen has a positive smear at the end of month 2 but her culture from the same sample is negative, she has gained 4 kg and her cough has stopped.

This is a smear that is detecting dead bacilli. The culture is the test that matters. Continue the continuation phase; do not extend treatment or call it failure on the smear alone.

```vn
{"en": "**The national guideline fixes both the monitoring schedule and the words you may use to report the outcome.** Decision 162/QĐ-BYT tabulates what to test and when for each regimen (Bảng 4 to 11), and it requires **AFB smear before and during treatment even when the diagnosis was made by molecular test**, precisely so that response can be followed.\n\nIts definition of a bacteriological response is specific: **two consecutive negative cultures taken at least seven days apart** (for drug-susceptible TB, two negative smears may serve).\n\nThe outcome categories are the vocabulary your cohort report must use:\n\n| Vietnamese | Meaning |\n| --- | --- |\n| Khỏi | Cured: completed treatment with bacteriological confirmation of cure |\n| Hoàn thành điều trị | Treatment completed, without that confirmation |\n| Thất bại | Failure |\n| Chết | Died, from any cause, during treatment |\n| Không theo dõi được | Lost to follow-up: treatment interrupted for two consecutive months or more |\n| Không đánh giá | Not evaluated, including transfer out |\n| Điều trị thành công | Treatment success: cured plus completed |\n\nThose seven words are what the national programme counts. Using them loosely in a study makes the study impossible to compare with the programme's own data.", "vi": "**Hướng dẫn quốc gia quy định cả lịch theo dõi lẫn thuật ngữ được dùng để báo cáo kết quả điều trị.** Quyết định 162/QĐ-BYT lập bảng xét nghiệm nào làm vào thời điểm nào cho từng phác đồ (Bảng 4 đến 11), và yêu cầu **làm nhuộm soi AFB trước và trong quá trình điều trị ngay cả khi chẩn đoán ban đầu bằng xét nghiệm sinh học phân tử**, chính là để theo dõi đáp ứng.\n\nĐịnh nghĩa đáp ứng về vi khuẩn học rất cụ thể: **hai lần nuôi cấy âm tính liên tiếp, cách nhau ít nhất 07 ngày** (với lao nhạy cảm thuốc, có thể dùng hai lần soi đờm âm tính).\n\nCác nhóm kết quả điều trị chính là bộ từ vựng mà báo cáo thuần tập của bạn phải dùng:\n\n| Thuật ngữ | Ý nghĩa |\n| --- | --- |\n| Khỏi | Hoàn thành điều trị và có bằng chứng vi khuẩn học khẳng định khỏi |\n| Hoàn thành điều trị | Hoàn thành phác đồ nhưng không có bằng chứng đó |\n| Thất bại | Điều trị thất bại |\n| Chết | Tử vong do bất kỳ nguyên nhân nào trong quá trình điều trị |\n| Không theo dõi được | Gián đoạn điều trị từ 02 tháng liên tiếp trở lên |\n| Không đánh giá | Không đánh giá được, gồm cả chuyển đi nơi khác |\n| Điều trị thành công | Tổng của khỏi và hoàn thành điều trị |\n\nBảy thuật ngữ đó là những gì chương trình chống lao quốc gia thống kê. Dùng chúng một cách lỏng lẻo trong nghiên cứu sẽ khiến nghiên cứu không thể so sánh được với số liệu của chương trình."}
```

## Take it away

- Monitor with culture, not with molecular tests; Xpert stays positive after the bacteria are dead.
- Culture conversion means two negatives at least 30 days apart, dated to the first.
- Two-month conversion predicts relapse only modestly; it is not proof of cure for an individual.
- Before calling failure resistance, exclude non-adherence, malabsorption and the wrong diagnosis.
- Persisting X-ray shadowing is usually scarring, not active disease.

## Key terms

**Culture conversion**, **treatment failure**, **relapse versus reinfection**, **malabsorption**.


## Check yourself

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- WHO. Definitions and reporting framework for tuberculosis, 2013 revision (updated). [WHO](https://www.who.int/publications/i/item/9789241505345)
- Horne DJ et al. Sputum monitoring during tuberculosis treatment for predicting outcome: systematic review and meta-analysis. *Lancet Infect Dis* 2010. [PMID 20510279](https://pubmed.ncbi.nlm.nih.gov/20510279/) · [DOI](https://doi.org/10.1016/S1473-3099(10)70071-2)
- Mitchison DA. The action of antituberculosis drugs in short-course chemotherapy. *Tubercle* 1985. [PMID 3931319](https://pubmed.ncbi.nlm.nih.gov/3931319/) · [DOI](https://doi.org/10.1016/0041-3879(85)90040-6)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- McClean MCW et al. The biomarker landscape for measuring treatment effect in tuberculosis clinical trials: a systematic review. *Int J Infect Dis* 2026. [PMID 43132382](https://pubmed.ncbi.nlm.nih.gov/43132382/) · [DOI](https://doi.org/10.1016/j.ijid.2026.109306)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Gillespie SH, Sabiiti W. Tuberculosis molecular bacterial load assay in the management of tuberculosis. *Curr Opin Infect Dis* 2025. [PMID 39705386](https://pubmed.ncbi.nlm.nih.gov/39705386/) · [DOI](https://doi.org/10.1097/QCO.0000000000001084)
