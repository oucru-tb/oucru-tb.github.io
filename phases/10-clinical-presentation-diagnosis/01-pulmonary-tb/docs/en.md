# Pulmonary TB: how it actually presents

> The classic presentation is one presentation. Many people with TB do not have it.

**Phase:** 10 Clinical TB: presentation and diagnosis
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

## Take it away

- The classic presentation is one of many; a substantial fraction of people with TB report no symptoms.
- Subclinical disease contributes to transmission, which is why screening finds cases clinics miss.
- Risk factors change your pre-test probability and how you read a negative result.
- Chest examination is often normal, so it cannot be used to rule out TB.
- Duration of cough is a trigger for testing, not a gate that must be passed.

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
