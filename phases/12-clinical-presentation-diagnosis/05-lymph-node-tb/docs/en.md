# Lymph node tuberculosis

> A slow painless lump, and the sample that decides everything.

**Phase:** 12 Clinical TB: presentation and diagnosis
**Type:** Case
**Prerequisites:** 12-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A young woman comes with a painless lump in her neck that has been there for two months. She has no fever, no cough, no weight loss. She feels well.

Peripheral lymph node TB is the most common form of extrapulmonary TB in most settings, and it is the one most likely to be sent away with a course of antibiotics, or straight to an operating theatre for excision, before anyone thinks of TB. The disease is slow, and the slowness is what disguises it.

## The concept

### How it presents

- **Site.** The cervical chain, by a long way, especially the posterior triangle and supraclavicular nodes. Axillary and inguinal nodes are less common.
- **Course.** Weeks to months of painless enlargement. Matted nodes. Later, fluctuance, overlying skin discoloration, and a discharging sinus ("collar-stud abscess").
- **Systemic symptoms are often absent.** Fewer than half have fever or weight loss. Their absence is not reassuring.
- **The chest film is usually normal** in adults with isolated peripheral node TB.

```media
{"items": [{"kind": "image", "src": "media/cervical-node-ct.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13676446/", "title": "TB of the cervical lymph nodes on CT", "note": "Arrows mark a chain of enlarged nodes on the right of the neck. The centre of each node is darker than the rim because it is necrotic. The nodes lie in a chain and begin to merge, matching the clinical description above.", "credit": "Habib Y et al., Cureus 2026;18:e116443, Figure 2. CC BY 4.0.", "w": 1400, "h": 1376}]}
```

### How to get the diagnosis

The single most important rule: **get tissue or aspirate, and send it for both microbiology and histology.**

| Approach | What it gives | Limits |
| --- | --- | --- |
| Fine-needle aspiration (FNA) | Quick, cheap, outpatient. Material for Xpert, culture and cytology | Needs enough material; dry taps happen |
| Core biopsy | Architecture plus abundant material | Slightly more invasive |
| Excision biopsy | The most material; sometimes therapeutic | Risk of a sinus if TB is unsuspected and the wound is closed |

Three things are repeatedly got wrong:

1. **The sample goes only to histology.** Granulomas are not a species. Without culture or a molecular test, you cannot tell TB from a nontuberculous mycobacterium, and you have no drug susceptibility.
2. **The sample goes only in formalin.** Formalin destroys the sample for culture. Always split the sample: fresh or saline for microbiology, formalin for histology.
3. **Nobody asks for Xpert.** WHO recommends Xpert MTB/RIF or Ultra as an initial diagnostic test on lymph node aspirate and biopsy material.

### What the pathologist sees

Caseating granulomas with Langhans giant cells are strongly suggestive in a high-burden setting, but non-caseating granulomas also occur, and sarcoidosis, NTM disease, fungal infection, cat-scratch disease and lymphoma all enter the differential. Acid-fast bacilli are seen in a minority.

```media
{"items": [{"kind": "image", "src": "media/node-histology-afb-negative.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13688662/", "title": "Histology of abdominal lymph node TB: granulomas and necrosis but no bacilli seen", "note": "Panels a and b are haematoxylin and eosin: epithelioid granulomas with necrosis. Panel c is Ziehl-Neelsen: no acid-fast bacilli. A negative stain does not exclude TB, so tissue should also go for culture and molecular testing.", "credit": "Morii M et al., Case Rep Gastroenterol 2026;20:370-376, Figure 2. CC BY 4.0.", "w": 1400, "h": 1047}]}
```

### Treatment and what happens during it

Standard six-month treatment cures most peripheral node TB. Two features surprise clinicians who have not met them before:

- **Nodes may enlarge, new nodes may appear, or an abscess may form during effective treatment.** This is a paradoxical reaction, not failure, and not resistance. It is common, it settles, and it is not by itself a reason to change the regimen.
- **A residual node may persist at the end of treatment.** A stable, shrinking, painless node is not evidence of failure.

Both are why response is judged clinically over time, not by node size on one day.

## See it in practice

```case
{"title": "A neck lump for two months", "start": "s1", "steps": {
 "s1": {"text": "A 24-year-old woman has a 3 cm painless posterior cervical node, present for two months. No fever, no weight loss, chest film normal. What do you do first?", "choices": [
  {"label": "Fine-needle aspiration, splitting the sample for Xpert, culture and cytology", "next": "s2"},
  {"label": "Two weeks of amoxicillin and review", "feedback": "A two-month painless node in a high-burden setting is not a pyogenic infection. Antibiotics delay the diagnosis.", "correct": false},
  {"label": "Excision biopsy in formalin only", "feedback": "Formalin destroys the sample for culture, so you lose species identification and drug susceptibility.", "correct": false}]},
 "s2": {"text": "Xpert Ultra on the aspirate: MTB detected, rifampicin resistance not detected. Cytology: caseating granulomas. Treatment starts. At week 8 the node is larger and a new node has appeared. What is this?", "choices": [
  {"label": "A paradoxical reaction: continue the same regimen and reassess", "next": "s3"},
  {"label": "Treatment failure: switch to a second-line regimen", "feedback": "Rifampicin resistance was not detected and she is adherent. Node enlargement during effective treatment is common and is not failure.", "correct": false}]},
 "s3": {"text": "By month 6 the nodes have shrunk to a small firm remnant. She is well.", "end": "A residual node at the end of treatment is not failure. Response is judged clinically over time."}}}
```

```match
{"prompt": "Match each sample destination to what it can deliver.", "pairs": [["Fresh or saline, to microbiology", "Xpert, culture and drug susceptibility"], ["Formalin, to histology", "Granulomas and tissue architecture"], ["Formalin only", "No species, no drug susceptibility"], ["Nothing sent", "No diagnosis"]]}
```

## Take it away

- Peripheral lymph node TB is slow, painless and often has no systemic symptoms. Their absence is not reassuring.
- Always split the sample: fresh or saline for microbiology, formalin for histology.
- Xpert MTB/RIF or Ultra is recommended as an initial test on lymph node aspirate and biopsy material.
- Granulomas alone do not identify a species and give no drug susceptibility.
- Nodes may enlarge during effective treatment. That is a paradoxical reaction, not failure.

## Check yourself

```reveal
[
 {"q": "Why is a sample placed only in formalin a problem?", "a": "Formalin kills the organism, so culture and often molecular testing are lost. Without them you cannot separate TB from NTM disease and have no drug susceptibility result."},
 {"q": "A node gets bigger at month 2 of treatment. What should you think first?", "a": "A paradoxical reaction, which is common and settles. Check adherence and the rifampicin resistance result, but do not change the regimen on node size alone."},
 {"q": "Does a normal chest radiograph argue against lymph node TB?", "a": "No. In adults with isolated peripheral node TB the chest film is usually normal."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Scrofula | An old word with no modern use | The historical name for cervical lymph node TB |
| Collar-stud abscess | A pyogenic abscess | A caseous node that has broken through the deep fascia into the subcutaneous tissue |
| Paradoxical reaction | Treatment failure | Clinical worsening on effective treatment, driven by the immune response |
| Matted nodes | Several separate lumps | Nodes stuck together by inflammation, a classic TB sign |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Fontanilla JM, Barnes A, von Reyn CF. Current diagnosis and management of peripheral tuberculous lymphadenitis. *Clin Infect Dis* 2011. [PMID 21865192](https://pubmed.ncbi.nlm.nih.gov/21865192/) · [DOI](https://doi.org/10.1093/cid/cir454)
- Daley CL et al. Treatment of nontuberculous mycobacterial pulmonary disease: an official ATS/ERS/ESCMID/IDSA clinical practice guideline. *Clin Infect Dis* 2020. [PMID 32628747](https://pubmed.ncbi.nlm.nih.gov/32628747/) · [DOI](https://doi.org/10.1093/cid/ciaa241)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Chen ZK et al. Exploring the accuracy of the Xpert MTB/RIF assay in detecting lymph node tuberculosis: A systematic review and meta-analysis. *PLoS One* 2025. [PMID 40333873](https://pubmed.ncbi.nlm.nih.gov/40333873/) · [DOI](https://doi.org/10.1371/journal.pone.0321507) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12057916/)
- Biswas C et al. The Effect of Add-On Corticosteroids on Treatment Outcomes in Lymph Node Tuberculosis: A Systematic Review and Meta-Analysis. *Trop Med Int Health* 2026. [PMID 41387332](https://pubmed.ncbi.nlm.nih.gov/41387332/) · [DOI](https://doi.org/10.1111/tmi.70065)
