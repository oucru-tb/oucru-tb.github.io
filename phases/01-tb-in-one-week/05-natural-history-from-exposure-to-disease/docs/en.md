# Natural history: from exposure to disease

> TB is a spectrum, not a switch: most infected people never get sick, and some sick people never feel it.

**Phase:** 01 TB in one week
**Type:** Learn
**Prerequisites:** 01-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A nurse asks: "My IGRA is positive. Do I have TB?" A father asks why his child got sick but he did not. Answering both requires a clear picture of what happens after someone breathes in *M. tuberculosis*.

## The concept

```order
{"prompt": "Order the possible course after exposure.", "items": ["Exposure: inhaling droplet nuclei from a person with infectious TB", "Infection: bacteria establish in the lung and immune memory develops", "Most people contain the infection for life", "Some progress, mostly within the first 2 years", "Subclinical disease: bacteria detectable, few or no symptoms", "Symptomatic disease: cough, fever, weight loss, night sweats"], "explain": "Progression is not one-way. People can move back and forth between subclinical and symptomatic states, and some clear the infection."}
```

| State | Bacteria detectable? | Symptoms? | Infectious? |
| --- | --- | --- | --- |
| Exposed, not infected | No | No | No |
| TB infection | No (only immune evidence, IGRA or TST) | No | No |
| Subclinical TB | Yes (culture or molecular test) | None or not noticed | Can be |
| Symptomatic TB | Yes, usually | Yes | Often, especially with cavities |

Useful numbers, all approximate:

- About **one quarter** of the world's population has immune evidence of TB infection (modelling estimate, Houben and Dodd 2016). Many of them may no longer carry live bacteria.
- The lifetime risk of disease after infection is often quoted as **5 to 10%**, with most disease in the **first 2 years**.
- Without treatment, about **70%** of people with smear-positive pulmonary TB die within 10 years (Tiemersma et al., 2011).

Risk of progression is much higher in young children, people with HIV, undernutrition, diabetes, silicosis, or on immunosuppressive drugs.

```media
{"items": [{"kind": "image", "src": "media/tb-spectrum-states.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7619501/", "title": "The TB spectrum, from exposure to symptomatic disease", "note": "The figure sets each state against culture, imaging, TST or IGRA, and symptoms. Most exposed people control the infection; about 5 to 10% progress to disease. The boundaries between states are conventions, not sharp biological steps.", "credit": "Saraiva M et al., Nat Immunol 2026;27:1104-1118, Figure 1. CC BY 4.0.", "w": 1400, "h": 1062}]}
```

### What drives the cycle, from the bacterium's side

A 2025 review covering what has been learnt since the first *M. tuberculosis* genome in 1998 describes the natural history as a **cycle of transmission, infection and disease** in an obligate human host, and asks what the bacterium does to keep that cycle turning.

Two themes from it belong in this lesson.

**Survival, evasion and subversion are separate strategies.** Surviving means withstanding what the host does; evading means not being detected; subverting means using host machinery for the bacterium's own purposes. The review groups the bacterium's adaptations against specific innate effectors: granulocytes, damage to the phagosome and its repair, autophagy, and the several forms of host cell death. Which form of cell death occurs is itself part of the outcome, not a side effect.

**Asymptomatic infection and transmission are now recognised as central, not marginal.** This is why the lesson's spectrum has no sharp line at "disease". The review argues that laboratory and clinical research must intersect far more than they do, and that the environmental context in which natural infection occurs has to be part of the analysis rather than controlled away.

The authors are explicit about what is not known, which is useful for a library: the field still cannot integrate host, bacterium and environment into one account, and that integration is what intervention strategies will require.

*Source: Warner DF et al. Mycobacterium tuberculosis biology, pathogenicity and interaction with the host. 2025. [PMID 40588584](https://pubmed.ncbi.nlm.nih.gov/40588584/)*

### What the prospective cohorts can now predict

Large contact cohorts have begun to turn the spectrum from a description into a risk estimate ([Araújo-Pereira 2026](https://doi.org/10.1093/cid/ciag125)).

- **Exposure is not the whole story.** In a RePORT-Brazil study of 592 pulmonary TB cases and 1,784 contacts, smoking and older age in the index case, and close contact, were each independently associated with a positive IGRA in the contact. In RePORT-India the prevalence of infection among contacts rose with age, from 47% in children under 6 to 78% in those aged 15 to 45.
- **Nutrition and metabolic state matter.** A body mass index below 18.5 was associated with a 1.88 to 3-fold higher risk of progression to incident TB in a cohort of 857 contacts. Diabetes in the contact and in the index case was associated with higher infection prevalence and with IGRA conversion, which argues for screening contacts for diabetes as part of the investigation.
- **Resisters are measurable.** RePORT-India identified roughly 6% to 8% of contacts who stayed test-negative despite sustained exposure.
- **Prognostic tests are close to the target.** The WHO target product profile for a TB prognostic test asks for at least 75% sensitivity and specificity. Cytokine combinations measured in IGRA supernatants, such as IP-10 with CCL19, or IL-8 with IL-10 and CCL3, have exceeded 80% for both. Metabolomic signatures perform less well. None of this has yet been made practical in a low-resource setting.

### Risk is concentrated in the first months

Studies that follow contacts show when, and in whom, the risk is highest ([Araújo-Pereira 2026](https://doi.org/10.1093/cid/ciag125)).

- **Close contacts have 8 to 16 times the TB incidence** of the general population. Some 30% to 70% of close contacts become infected.
- **Children under 5 are at high risk and progress fast.** A pooled analysis of more than 130,000 children in 34 countries found that 19% of infected children under 5 developed disease within 2 years, and 83% of those cases appeared within 90 days of exposure. Preventive treatment cut the risk by 91%. A child contact should be assessed now, not at the next visit.
- **A positive IGRA or tuberculin skin test predicts poorly.** People who test positive carry a higher risk (hazard ratio 1.61 for IGRA and 1.72 for the skin test), yet only about 2.5% to 2.7% develop disease over 2 years.
- **A negative IGRA does not remove the risk.** Among more than 60,000 IGRA-negative contacts in Singapore, 150 still developed TB. Diabetes, a smear-positive index case, and exposure in dormitories or nursing homes were the associated factors.
- **Reversion from positive to negative is common.** It does not prove the bacteria have been cleared.

Most TB in the community occurs in people with no recorded close contact. Contact investigation is necessary, but it does not replace case finding in the wider population.

## See it in practice

```media
{"items": [{"kind": "image", "src": "media/cxr-ghon.jpg", "href": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_of_a_Ghon%E2%80%99s_focus.jpg", "title": "A Ghon focus", "note": "The peripheral lesion of primary infection. With the draining lymph node it forms the Ghon complex.", "credit": "Basem Abbas Al Ubaidi, CC BY 4.0, Wikimedia Commons", "w": 264, "h": 323}, {"kind": "image", "src": "media/cxr-advanced.jpg", "href": "https://commons.wikimedia.org/wiki/File:Tuberculosis-x-ray-1.jpg", "title": "Advanced bilateral pulmonary TB", "note": "Extensive bilateral infiltrates with cavitation. A patient like this is highly infectious.", "credit": "Unknown author, Public domain, Wikimedia Commons", "w": 590, "h": 542}]}
```

- A positive IGRA or TST means infection at some time. It does not prove live bacteria or disease, and it cannot predict who will progress well.
- Prevalence surveys in Asia found many people with confirmed TB who did not report symptoms. This is why screening with X-ray is used.
- Children under 5 who are infected progress fast and often to severe forms, so they are a priority for contact tracing and preventive treatment.

```vn
{"en": "**The national guideline puts the same arithmetic in plain terms.** Decision 162/QĐ-BYT states that about **10%** of immunocompetent people infected in childhood will progress to disease at some point in life, and that HIV raises that risk roughly **20-fold**.\n\nIt also states the number that governs infection control at the bedside: infectiousness **falls sharply after two to four weeks of effective treatment**. That single sentence is the justification for the whole Vietnamese approach of finding and treating early rather than isolating for long periods, and it is the answer to give a family who ask how long the patient must stay apart from the children.", "vi": "**Hướng dẫn quốc gia diễn đạt cùng phép tính đó bằng ngôn ngữ đơn giản.** Quyết định 162/QĐ-BYT nêu rõ khoảng **10%** số người có miễn dịch bình thường nhiễm lao từ nhỏ sẽ chuyển thành bệnh lao vào một thời điểm nào đó trong đời, và nhiễm HIV làm nguy cơ này tăng khoảng **20 lần**.\n\nHướng dẫn cũng nêu con số chi phối việc kiểm soát lây nhiễm tại giường bệnh: khả năng lây **giảm mạnh sau 2 đến 4 tuần điều trị hiệu quả**. Chỉ một câu đó đã là cơ sở cho toàn bộ cách tiếp cận của Việt Nam, tức là phát hiện và điều trị sớm thay vì cách ly kéo dài, và cũng là câu trả lời cho gia đình khi họ hỏi người bệnh phải ở riêng với trẻ nhỏ trong bao lâu."}
```

## Take it away

- Exposure, infection and disease are different states.
- Most infected people never get sick; risk is highest early and in immunocompromised people.
- Subclinical TB is common and can transmit.
- Untreated TB is often fatal.
- In infected children under 5, 83% of cases appear within 90 days of exposure. Assess child contacts at once.

## Check yourself

```reveal
[
 {"q": "A healthy 30-year-old has a positive IGRA and a normal chest X-ray. What state is this most likely?", "a": "TB infection without disease. Preventive treatment may be offered depending on risk factors and national policy."},
 {"q": "Why are recent contacts a priority for evaluation?", "a": "Most progression to disease happens within 2 years of infection."},
 {"q": "A contact with a negative IGRA asks whether follow-up is still needed. What do you say?", "a": "Yes. A negative IGRA lowers the risk but does not remove it. People with diabetes, or exposed to a smear-positive case, should know the symptoms and have a return visit."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| TB infection | Latent TB, harmless | Immune evidence of infection without disease; a reservoir for future cases |
| Subclinical TB | Not real TB | Confirmed disease without reported symptoms |
| Progression | Inevitable | Moving from infection to disease, in a minority, mostly early |

## Further reading

- Houben RMGJ, Dodd PJ. The global burden of latent tuberculosis infection. *PLoS Med* 2016. [PMID 27780211](https://pubmed.ncbi.nlm.nih.gov/27780211/) · [DOI](https://doi.org/10.1371/journal.pmed.1002152)
- Drain PK et al. Incipient and subclinical tuberculosis. *Clin Microbiol Rev* 2018. [PMID 30021818](https://pubmed.ncbi.nlm.nih.gov/30021818/) · [DOI](https://doi.org/10.1128/CMR.00021-18)
- Tiemersma EW et al. Natural history of tuberculosis. *PLoS One* 2011. [PMID 21483732](https://pubmed.ncbi.nlm.nih.gov/21483732/) · [DOI](https://doi.org/10.1371/journal.pone.0017601)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Araújo-Pereira M et al. From Exposure to Disease: Predicting Tuberculosis Progression. *Clin Infect Dis* 2026. [PMID 41974032](https://pubmed.ncbi.nlm.nih.gov/41974032/) · [DOI](https://doi.org/10.1093/cid/ciag125) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075818/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Duarte BB et al. Asymptomatic Tuberculosis Across the Disease Spectrum: A Scoping Review of Epidemiology, Diagnosis, and Public Health Implications. *Clin Infect Dis* 2026. [PMID 41974031](https://pubmed.ncbi.nlm.nih.gov/41974031/) · [DOI](https://doi.org/10.1093/cid/ciag150) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13075819/)
- Warner DF et al. Mycobacterium tuberculosis biology, pathogenicity and interaction with the host. *Nat Rev Microbiol* 2025. [PMID 40588584](https://pubmed.ncbi.nlm.nih.gov/40588584/) · [DOI](https://doi.org/10.1038/s41579-025-01201-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/)
