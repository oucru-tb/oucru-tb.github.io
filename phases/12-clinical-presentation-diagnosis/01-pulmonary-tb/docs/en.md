# Pulmonary TB: how it actually presents

> The classic presentation is one presentation. Many people with TB do not have it.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 01-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

"Cough for more than two weeks" is the sentence most of us learned. It is a useful screening question and a poor description of the disease. People with pulmonary TB arrive coughing for three days or for three years; coughing blood or not coughing at all; thin and febrile, or working normally and feeling fine. In prevalence surveys, a large share of people found to have bacteriologically confirmed TB report no symptoms at all when asked.

So the clinical skill is not recognising the classic case. It is knowing how wide the presentation can be, and keeping a low threshold for testing.

## The concept

### What patients actually report

| Feature | How often, roughly | What it tells you |
| --- | --- | --- |
| Cough, often productive | The commonest symptom, but absent in a substantial minority | Non-specific; duration matters less than it used to |
| Weight loss | Common | A red flag; also the symptom patients notice last |
| Night sweats | Common but non-specific | Drenching sweats are more suggestive |
| Fever | Common, often low grade and evening | Absence does not exclude |
| Haemoptysis | Less common | Dramatic, so over-weighted; often from an old cavity or bronchiectasis, not active disease |
| Chest pain, breathlessness | Variable | Suggests pleural involvement or extensive disease |
| No symptoms at all | A substantial fraction of prevalent cases | The reason screening finds people clinics do not |

Analyses of prevalence surveys suggest that people with subclinical disease, who would not report symptoms in a clinic, contribute materially to transmission. This has two consequences. First, symptom screening alone misses people. Second, a person who says they feel well can still be infectious.

```media
{"items": [{"kind": "image", "src": "media/subclinical-proportion.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10727500/", "title": "Subclinical TB in prevalence surveys, including Viet Nam", "note": "Chart A: in both Vietnamese surveys (2007 and 2018), more than half of the people with TB reported no symptoms. Chart B: some of them were still smear-positive. Chart D is a model estimate of the transmission they cause, with very wide uncertainty.", "credit": "Emery JC et al., eLife 2023;12:e82469, Figure 3. CC BY 4.0.", "w": 694, "h": 815}]}
```

### Who is at higher risk, and why it matters at the bedside

Risk factors are not a formality. They change your pre-test probability and therefore how you read a negative test.

- **HIV**, which raises risk many-fold and changes the presentation.
- **Recent contact** with an infectious case, especially a household contact.
- **Diabetes**, undernutrition, silicosis, chronic kidney disease.
- **Smoking, alcohol use disorder, indoor air pollution.**
- **Treatment with TNF inhibitors or corticosteroids**, and other immunosuppression.
- **Prison, mining, crowded housing, migration from a high-incidence setting.**
- **Age**: children under five and older adults.

### Examination findings are unreliable, and that is the point

Chest signs in pulmonary TB are often normal or minimal, even with extensive radiographic disease. A normal examination is not reassuring. What is worth recording is what changes management: weight and body mass index, temperature, respiratory rate, oxygen saturation, lymph nodes, signs of pleural effusion, and the signs of the diseases on your differential.

### From suspicion to a test

The clinical reasoning is short: *could this be TB?* If yes, send a rapid molecular test on the best specimen you can get, ask for an HIV test, and look for extrapulmonary involvement. Duration of cough is a trigger, not a gate.

### Asymptomatic TB: name, frequency and course

Since 2024, WHO has used the term "asymptomatic TB". It means bacteriologically confirmed pulmonary TB in a person who reports no cough, fever, night sweats or weight loss. Many studies still say "subclinical TB" for the same group.

[Duarte et al. 2026](https://doi.org/10.1093/cid/ciag150) reviewed prevalence surveys and make four points:

- **Frequency:** about 30 to 50% of bacteriologically confirmed cases have no symptoms when found. Some surveys report 50 to 60%.
- **Infectiousness:** a substantial share of this group is smear positive.
- **Lung damage:** imaging and immune tests show that the disease is active.
- **Course:** about 20 to 30% progress to symptomatic TB within 2 years. The rest may stay stable or regress on their own.

People without symptoms often have few bacteria and struggle to produce sputum. A negative test on a poor sample is therefore not enough to rule out TB when the chest film is abnormal.

### Why diagnosis comes late

According to [Trajman et al. 2025](https://doi.org/10.1016/S0140-6736%2824%2902479-6), the time from first symptoms to diagnosis ranges from 1 to 12 months. Delay happens on both sides:

| Side | Usual reasons | What helps |
| --- | --- | --- |
| Patient | Mild, slowly growing symptoms; blamed on smoking or hard work; fear of stigma; fear of cost | Ask actively, explain that TB can be cured |
| Health service | Repeated antibiotic courses without a test; waiting for two weeks of cough; trust in a normal chest examination | Send a molecular test at the first visit for people at risk |

In people at high risk, symptoms of any duration are enough to test. The two-week mark only makes sense for screening the general community.

One detail is easily missed: fluoroquinolone antibiotics. They act on *M. tuberculosis*, so they can ease symptoms for a while and delay diagnosis. If TB is still on your mind, collect sputum before giving one.

### Presentation changes with the person

| Group | What differs |
| --- | --- |
| Children | Poor weight gain, lethargy, less activity; cavities and positive smears are uncommon |
| Older people | Tiredness, poor appetite, confusion; cough and fever may be unclear |
| People with HIV, CD4 still high | Like people without HIV: upper-lobe disease, possibly a cavity |
| People with HIV, low CD4 | Fast course, high fever, mediastinal nodes, chest film may be normal; spreads easily |

In advanced HIV, TB can look like sepsis. In high-burden countries, almost half of inpatients with both HIV and TB have *M. tuberculosis* in the blood ([Meintjes and Maartens 2024](https://doi.org/10.1056/NEJMra2308181)). This group needs a urine LAM test as well, not sputum alone.

### Undernutrition: a large risk factor that few ask about

Undernutrition contributes to about 2.2 million TB cases a year worldwide, about one fifth of the total. It both raises the risk of TB and results from it. Weight and body mass index at the first visit therefore serve three purposes: judging risk, calculating doses and setting a baseline for response.

### Signs that need urgent referral

Most people with pulmonary TB are treated as outpatients. These signs need urgent care alongside TB testing:

- Heavy coughing of blood, or repeated bleeding over a short time.
- Breathlessness at rest, low oxygen saturation, fast breathing.
- Sudden chest pain with breathlessness: think of pneumothorax.
- Persistent headache, vomiting, confusion or a stiff neck: think of TB meningitis.
- Low blood pressure or altered consciousness in a person with HIV.

## See it in practice

```case
{"title": "Three people with a cough", "start": "s1", "steps": {
 "s1": {"text": "A 24-year-old student has coughed for 10 days, no weight loss, no fever, no risk factors, and feels well. Does she need a TB test?", "choices": [
  {"label": "Assess risk, treat the likely cause, and test if she does not improve or if risk factors emerge", "next": "s2"},
  {"label": "No test: under two weeks of cough", "feedback": "Duration is a trigger, not a rule. But with no risk factors and a short, mild illness, immediate testing is not required: the plan must include review.", "correct": false},
  {"label": "Test everyone with any cough", "feedback": "Pre-test probability matters. Testing everyone with a 10-day cough and no risk factors generates more false positives than cases found.", "correct": false}]},
 "s2": {"text": "A 51-year-old man with diabetes has coughed for 3 weeks and lost 5 kg. Chest examination is normal. What now?", "choices": [
  {"label": "Rapid molecular test on sputum, HIV test, chest radiograph", "next": "s3"},
  {"label": "Reassure: the chest examination is normal", "feedback": "Chest signs are frequently normal in pulmonary TB, even with extensive radiographic disease.", "correct": false}]},
 "s3": {"text": "A 36-year-old man is found through contact screening. He has no symptoms at all. Xpert Ultra on sputum: MTB detected, medium. What does this mean?", "choices": [
  {"label": "He has bacteriologically confirmed TB despite feeling well, and may be infectious", "end": "Symptoms are a screening tool, not the disease. Subclinical disease is common and contributes to transmission."}]}}}
```

```match
{"prompt": "Match each feature with how much weight it deserves.", "pairs": [["Haemoptysis", "Dramatic but often from an old cavity or bronchiectasis"], ["Normal chest examination", "Does not reduce the probability of TB"], ["No symptoms on direct questioning", "Common in prevalent TB; does not exclude infectious disease"], ["Weight loss with 3 weeks of cough in a person with diabetes", "Test now"], ["Cough for 10 days, no risk factors, feeling well", "Assess, treat the likely cause, and review"]]}
```

```vn
{"en": "**Viet Nam's suspect definition is wider than \"cough for two weeks\".** Decision 162/QĐ-BYT opens the diagnostic pathway through any one of three doors: clinical symptoms, a risk condition, or an abnormal chest X-ray.\n\nFor adults the symptom door is **cough lasting more than two weeks**, with or without weight loss, fever or night sweats, poor appetite, fatigue, chest pain, breathlessness or haemoptysis. For children it is at least two weeks of cough or wheeze, weight loss or failure to gain weight, fever, fatigue, poor appetite or night sweats, **or pneumonia that has not responded to two weeks of appropriate antibiotics**.\n\nThe risk-condition door lists household and close contacts, previous TB, HIV and other immunosuppression, diabetes, chronic kidney disease, malnourished or unvaccinated children, people in prisons, people who use drugs, alcohol or tobacco, and health workers. Note that the guideline names **older people and men** as high-risk in their own right, on the strength of the 2017 national prevalence survey.", "vi": "**Định nghĩa người nghi mắc lao của Việt Nam rộng hơn \"ho trên hai tuần\".** Quyết định 162/QĐ-BYT mở quy trình chẩn đoán qua một trong ba cửa: triệu chứng lâm sàng, tình trạng bệnh lý hoặc yếu tố nguy cơ, và hình ảnh Xquang ngực bất thường.\n\nỞ người lớn, cửa triệu chứng là **ho kéo dài trên 02 tuần**, kèm hoặc không kèm sụt cân, sốt, ra mồ hôi đêm, chán ăn, mệt mỏi, đau ngực, khó thở hoặc ho ra máu. Ở trẻ em là ho hoặc khò khè từ 02 tuần trở lên, sụt cân hoặc không tăng cân, sốt, mệt mỏi, chán ăn hoặc ra mồ hôi trộm, **hoặc viêm phổi không đáp ứng sau 02 tuần dùng kháng sinh phù hợp**.\n\nCửa yếu tố nguy cơ gồm người tiếp xúc hộ gia đình và tiếp xúc gần, tiền sử mắc lao, nhiễm HIV và các tình trạng suy giảm miễn dịch khác, đái tháo đường, bệnh thận mạn, trẻ suy dinh dưỡng hoặc chưa tiêm BCG, người ở trại giam, người sử dụng ma túy, rượu bia, thuốc lá, và nhân viên y tế. Đáng chú ý, hướng dẫn xếp **người cao tuổi và nam giới** thành nhóm nguy cơ cao riêng, dựa trên kết quả điều tra dịch tễ lao toàn quốc năm 2017."}
```

## Take it away

- The classic presentation is one of many; a substantial fraction of people with TB report no symptoms.
- Subclinical disease contributes to transmission, which is why screening finds cases clinics miss.
- Risk factors change your pre-test probability and how you read a negative result.
- Chest examination is often normal, so it cannot be used to rule out TB.
- Duration of cough is a trigger for testing, not a gate that must be passed.
- In people at high risk, symptoms of any duration are enough reason to test for TB.

## Check yourself

```reveal
[
 {"q": "Why has 'cough for two weeks' become a weaker rule than it used to be?", "a": "Because prevalence surveys show many people with bacteriologically confirmed TB report little or no cough, and because rapid molecular testing makes a lower threshold affordable."},
 {"q": "A patient feels completely well but Xpert on sputum is positive. Can they transmit?", "a": "Yes. Subclinical disease is a recognised state with detectable bacteria, and analyses of prevalence survey data suggest it contributes meaningfully to transmission."},
 {"q": "Why record weight and BMI rather than just 'looks thin'?", "a": "Weight is an objective baseline that drives dosing, nutritional support and monitoring of response, and weight gain is one of the earliest signs of a response."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Chronic cough | The definition of TB | One trigger among several for testing |
| Subclinical TB | Latent infection | Bacteriologically detectable disease without reported symptoms |
| Risk factor | An administrative box | A change in pre-test probability that alters how you read a result |
| Normal examination | TB excluded | A common finding in confirmed pulmonary TB |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 2: screening, systematic screening for tuberculosis disease. 2021. [WHO](https://www.who.int/publications/i/item/9789240022676)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Emery JC et al. Estimating the contribution of subclinical tuberculosis disease to transmission: an individual patient data analysis from prevalence surveys. *eLife* 2023. [PMID 38109277](https://pubmed.ncbi.nlm.nih.gov/38109277/) · [DOI](https://doi.org/10.7554/eLife.82469)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Duarte BB et al. Asymptomatic Tuberculosis Across the Disease Spectrum: A Scoping Review of Epidemiology, Diagnosis, and Public Health Implications. *Clin Infect Dis* 2026. [PMID 41974031](https://pubmed.ncbi.nlm.nih.gov/41974031/) · [DOI](https://doi.org/10.1093/cid/ciag150) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075819/)
- Trajman A et al. Tuberculosis. *Lancet* 2025. [PMID 40057344](https://pubmed.ncbi.nlm.nih.gov/40057344/) · [DOI](https://doi.org/10.1016/S0140-6736%2824%2902479-6)
- Meintjes G, Maartens G. HIV-Associated Tuberculosis. *N Engl J Med* 2024. [PMID 39047241](https://pubmed.ncbi.nlm.nih.gov/39047241/) · [DOI](https://doi.org/10.1056/NEJMra2308181)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Pillay T et al. Tuberculosis. *Ann Intern Med* 2026. [PMID 42704895](https://pubmed.ncbi.nlm.nih.gov/42704895/) · [DOI](https://doi.org/10.7326/ANNALS-26-03002)
