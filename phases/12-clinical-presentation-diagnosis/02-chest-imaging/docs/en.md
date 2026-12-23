# Chest imaging: what the film can and cannot say

> A chest radiograph moves your suspicion. It never ends the question.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The chest radiograph is the most over-read and under-used test in TB. Over-read, because "TB-like changes" is written on reports that could describe five other diseases, and patients are started on treatment on the strength of a shadow. Under-used, because radiography is a superb triage tool: it is sensitive, fast, and it finds people whom symptom screening misses.

The fix is to be clear about what the film can and cannot do. **A chest radiograph can raise or lower your suspicion. It cannot confirm TB.**

## The concept

### Patterns and what they suggest

| Pattern | Typical setting | Caution |
| --- | --- | --- |
| Upper lobe or apical infiltrate, often with cavitation | Post-primary (reactivation) TB in adults | Also seen in NTM disease, chronic aspergillosis, some pneumonias |
| Hilar or mediastinal lymphadenopathy | Primary TB, especially children | Also lymphoma, sarcoidosis, metastases |
| Miliary pattern: fine nodules through both lungs | Disseminated TB | Also metastases, fungal disease, pneumoconiosis |
| Pleural effusion, usually unilateral | Pleural TB | Also empyema, malignancy, heart failure |
| Tree-in-bud nodules | Endobronchial spread | Better seen on CT; also NTM and other infections |
| Fibrosis, volume loss, traction bronchiectasis, calcification | Old, healed disease | Easily misread as active disease |

The last row is the one that causes harm. Many people carry the scars of treated TB for life. A patient with fibrotic upper-lobe change and a cough may have bronchiectasis, a new infection, aspergillosis or recurrent TB, and the film alone cannot tell you which.

```media
{"items": [{"kind": "image", "src": "media/cxr-cavity-followup.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11449295/", "title": "A right upper lobe cavity followed for five years", "note": "A: a thick-walled cavity (arrows). B: two years later it has healed with fibrosis. C and D: five years later, a round opacity in the old cavity is a fungal ball, with an air crescent on CT. A new abnormality in an old scar is not automatically relapse.", "credit": "Pattamapaspong N et al., BJR Open 2024;6:tzae031, Figure 2. CC BY 4.0.", "w": 755, "h": 752}]}
```

```media
{"items": [{"kind": "image", "src": "media/ct-tree-in-bud-cavity.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11449295/", "title": "Tree-in-bud nodules, a cavity and traction bronchiectasis on CT", "note": "Black arrowheads mark small nodules joined to branching airways, like buds on a twig. The white arrowhead in B is a cavity; the arrows are dilated bronchi. These signs suggest spread through the airways, but other infections can look the same.", "credit": "Pattamapaspong N et al., BJR Open 2024;6:tzae031, Figure 4. CC BY 4.0.", "w": 755, "h": 356}]}
```

### Where radiography is weakest

- **People living with HIV**, especially with low CD4, often have atypical films: lower zone disease, lymphadenopathy, or a normal radiograph with culture-positive TB.
- **Children**, in whom films are hard to read, inter-reader agreement is poor and lymphadenopathy is subtle.
- **Early or paucibacillary disease**, where the film may be normal.

### Computer-aided detection

Software that reads chest radiographs and returns an abnormality score is now recommended by WHO for screening and triage in people aged 15 and over, in place of human reading where qualified readers are scarce. An individual patient data meta-analysis found that deep-learning software performed comparably to trained human readers as a triage test for pulmonary TB, with accuracy varying between products and between settings.

Two practical points follow:

1. The **threshold is a choice, not a property of the software.** Lowering it increases sensitivity and the number sent for confirmatory testing. The right threshold depends on the prevalence and on the cost of each confirmatory test.
2. CAD is a **triage** test. Everyone above the threshold still needs a rapid molecular test.

### CT, and when it earns its cost

CT is more sensitive for tree-in-bud change, small cavities, mediastinal nodes and complications, and it is the usual way spinal, abdominal and pericardial disease is characterised. It does not confirm TB either, and it should not replace getting a specimen.

## See it in practice

```match
{"prompt": "Match each radiographic pattern with its most useful next step.", "pairs": [["Upper lobe cavity in an adult with cough", "Sputum for rapid molecular test and culture"], ["Fibrosis and volume loss in someone treated 10 years ago", "Do not assume relapse: get a specimen and consider other causes of cough"], ["Miliary nodules with headache", "Treat urgently and examine the CSF"], ["Unilateral pleural effusion", "Pleural fluid plus pleural biopsy; fluid alone has low yield"], ["Normal film in a person with HIV and CD4 of 70", "A normal film does not exclude TB: test regardless"]]}
```

```case
{"title": "An old scar or a new disease?", "start": "s1", "steps": {
 "s1": {"text": "A 60-year-old woman treated for TB 15 years ago now has 6 weeks of cough. Her film shows upper-zone fibrosis and volume loss, similar to films from 5 years ago. What do you do?", "choices": [
  {"label": "Send sputum for a rapid molecular test and culture, and compare with the old films", "next": "s2"},
  {"label": "Start TB treatment: the film shows TB changes", "feedback": "Those changes are the scars of old disease. Starting treatment without a specimen risks treating bronchiectasis, aspergillosis or a bacterial infection with four TB drugs.", "correct": false}]},
 "s2": {"text": "Xpert Ultra: MTB not detected. Culture pending. What does the old film comparison add?", "choices": [
  {"label": "Unchanged appearance over 5 years argues against new active disease", "next": "s3"},
  {"label": "Nothing: old films are not useful", "feedback": "Comparison with previous imaging is one of the most useful things you can do with a chest radiograph in a person with post-TB scarring.", "correct": false}]},
 "s3": {"text": "CT shows bronchiectasis in the fibrotic areas. Sputum grows mixed flora; culture for mycobacteria is negative.", "end": "Post-TB bronchiectasis, not relapse. The old films were the key."}}}
```

```vn
{"en": "**Decision 162/QĐ-BYT makes the film an entry point in its own right, and allows software to help read it.** In the national guideline an abnormal chest X-ray suggestive of TB puts a person into the diagnostic pathway even with no symptoms at all, which is what makes X-ray screening of contacts and high-risk groups worth doing.\n\nThe guideline tabulates the patterns to look for: infiltrates and nodules, especially in the upper lobes and the apical segment of the lower lobe; cavitation; miliary shadowing; pleural effusion; hilar and mediastinal lymphadenopathy; fibrosis, calcification and volume loss in old disease. It notes that in people living with HIV and in young children the film is often atypical or normal, so a normal film does not close the question.\n\nIt also states that **software using artificial intelligence may be used to support chest X-ray reading**. In Viet Nam, computer-aided detection is not an experimental extra; it is named in the standard.", "vi": "**Quyết định 162/QĐ-BYT xem phim Xquang là một cửa vào độc lập, và cho phép dùng phần mềm hỗ trợ đọc phim.** Trong hướng dẫn quốc gia, hình ảnh Xquang ngực bất thường nghi lao đủ để đưa một người vào quy trình chẩn đoán ngay cả khi hoàn toàn không có triệu chứng, và đó chính là lý do sàng lọc bằng Xquang cho người tiếp xúc và nhóm nguy cơ cao là việc đáng làm.\n\nHướng dẫn lập bảng các hình thái cần tìm: thâm nhiễm và nốt, nhất là ở thùy trên và phân thùy đỉnh của thùy dưới; hang; hình ảnh lao kê; tràn dịch màng phổi; hạch rốn phổi và trung thất; xơ, vôi hóa và co kéo trong tổn thương cũ. Hướng dẫn lưu ý ở người nhiễm HIV và trẻ nhỏ, phim thường không điển hình hoặc bình thường, nên phim bình thường không loại trừ được bệnh.\n\nHướng dẫn cũng nêu **có thể sử dụng phần mềm trí tuệ nhân tạo hỗ trợ đọc phim Xquang ngực**. Tại Việt Nam, phần mềm hỗ trợ chẩn đoán không phải thứ thử nghiệm thêm vào; nó được nêu tên trong chuẩn quốc gia."}
```

## Take it away

- The chest radiograph raises or lowers suspicion; it never confirms TB.
- Old, healed disease is the most harmful misreading; compare with previous films whenever possible.
- Films are least reliable in people with HIV and in children.
- WHO recommends computer-aided detection for screening and triage in people aged 15 and over.
- The CAD threshold is a programme decision that trades sensitivity against confirmatory testing cost.

## Check yourself

```reveal
[
 {"q": "Why is a previous chest radiograph often the most valuable investigation?", "a": "Because post-TB scarring is permanent and looks like disease. Stability over years argues against active disease; a new change argues for it."},
 {"q": "What does a 'normal' chest radiograph mean in a person with advanced HIV and suspected TB?", "a": "Very little. Radiographs are frequently atypical or normal at low CD4 counts, and culture-positive TB occurs with a normal film."},
 {"q": "If a CAD threshold is lowered, what happens?", "a": "Sensitivity rises and more people are referred for confirmatory molecular testing, which costs more per case found. The right point depends on prevalence and resources."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| TB-like changes | A diagnosis | A pattern consistent with TB and with several other diseases |
| Miliary | Severe TB only | A fine nodular pattern with a differential of its own |
| CAD | An automated diagnosis | A triage score; confirmatory testing still follows |
| Post-TB change | Active disease | Permanent scarring from disease that has already been treated |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 2: screening, systematic screening for tuberculosis disease. 2021. [WHO](https://www.who.int/publications/i/item/9789240022676)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Tavaziva G et al. Chest X-ray analysis with deep learning-based software as a triage test for pulmonary tuberculosis: an individual patient data meta-analysis of diagnostic accuracy. *Clin Infect Dis* 2022. [PMID 34286831](https://pubmed.ncbi.nlm.nih.gov/34286831/) · [DOI](https://doi.org/10.1093/cid/ciab639)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Bomanji JB et al. Imaging Modalities in Tuberculosis. *Cold Spring Harb Perspect Med* 2026. [PMID 41912289](https://pubmed.ncbi.nlm.nih.gov/41912289/) · [DOI](https://doi.org/10.1101/cshperspect.a041827) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13322062/)
- Pattamapaspong N et al. Imaging of thoracic tuberculosis: pulmonary and extrapulmonary. *BJR Open* 2024. [PMID 39363908](https://pubmed.ncbi.nlm.nih.gov/39363908/) · [DOI](https://doi.org/10.1093/bjro/tzae031) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11449295/)
- Lawal IO et al. Updates on tuberculosis imaging. *Semin Nucl Med* 2026. [PMID 42025532](https://pubmed.ncbi.nlm.nih.gov/42025532/) · [DOI](https://doi.org/10.1053/j.semnuclmed.2026.04.005)
