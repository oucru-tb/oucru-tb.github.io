# Phenotypic DST: asking the bacterium directly

> A critical concentration separates wild type from mutant. It does not predict what happens in a patient.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-04
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A sequencing report says a strain carries *rpoB* L430P. The WHO catalogue grades it as associated with resistance, but only at low confidence. The MGIT result says susceptible. Which do you believe, and what do you give the patient?

Questions like this are why phenotypic drug susceptibility testing still exists. It is the only method that asks the bacterium directly whether it grows in the presence of a drug. It is also slow, variable between laboratories, and for several important drugs barely standardised at all.

## The concept

### The critical concentration

Phenotypic DST does not measure how resistant a strain is. It applies **one fixed concentration** of drug, the **critical concentration (CC)**, and asks whether growth occurs.

The critical concentration is chosen to separate wild-type strains, which have never been exposed to the drug, from strains carrying resistance mutations. It is set from the distribution of MICs in wild-type populations, not from the drug level in a patient's blood. A result of "resistant" therefore means "grows above the concentration that separates it from wild type", and not "this drug will fail".

WHO's technical report on critical concentrations sets these values for each drug and medium, and they are revised as data accumulate. Using the wrong concentration, or the right one on the wrong medium, invalidates the result.

### The methods

| Method | Principle | Notes |
| --- | --- | --- |
| Proportion method on solid medium (LJ, 7H10/7H11) | Resistant if ≥1% of the population grows at the CC | The historical reference; 3 to 4 weeks after a culture |
| MGIT 960 liquid DST | Growth in a drug-containing tube compared with a 1:100 diluted control | 1 to 2 weeks; the usual routine method |
| Broth microdilution MIC (EUCAST reference method) | A full MIC in 7H9 broth | Gives the whole MIC distribution, not a binary answer; the EUCAST reference method for MTBC |

The EUCAST subcommittee established broth microdilution in Middlebrook 7H9 as the reference method for MIC determination in MTBC, which is the basis for setting epidemiological cut-off values and clinical breakpoints.

### Where phenotypic DST is reliable, and where it is not

| Drug | Phenotypic DST |
| --- | --- |
| Rifampicin, isoniazid | Reliable and reproducible |
| Fluoroquinolones | Reliable |
| Bedaquiline, linezolid, clofazimine | Possible but less standardised; critical concentrations are close to the wild-type MIC distribution, so reproducibility is lower |
| Pyrazinamide | Notoriously difficult: it only works at acid pH, which also inhibits growth; high rates of false resistance |
| Ethambutol | Borderline reproducibility |

Pyrazinamide is the classic example of a drug where a molecular result on *pncA* is often more trustworthy than the phenotype.

### The disputed mutations: when genotype beats phenotype

Some *rpoB* mutations (511Pro, 516Tyr, 526Asn, 526Leu, 533Pro, 572Phe) raise the MIC only modestly, so they often test **susceptible** at the critical concentration. Van Deun and colleagues showed that patients carrying these strains had the same poor outcomes on rifampicin-based retreatment as those with classic mutations. The genotype was right and the phenotype was wrong.

The practical lesson is not "molecular is better" but: **a discordant result is information, not an error.** Read it against the drug, the mutation and the patient, and when a core drug is in question, take the result that errs toward the patient's safety.

```media
{"items": [{"kind": "image", "src": "media/disputed-rpob-mic.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6694172/", "title": "Rifampicin MIC in strains with disputed rpoB mutations", "note": "The dashed line is the critical concentration of 1 µg/mL used at the time of the study. S450L strains (brown) sit well to the right and are read as resistant. Most L430P, D435Y, L452P and I491F strains sit to the left and are read as susceptible. Mutation names here use M. tuberculosis numbering.", "credit": "Torrea G et al., Sci Rep 2019;9:11826, Figure 1. CC BY 4.0. Panel A only, cropped.", "w": 660, "h": 439}]}
```

## See it in practice

```match
{"prompt": "Match each drug with the main caveat for its phenotypic DST.", "pairs": [["Rifampicin", "Reliable, but disputed rpoB mutations can test susceptible"], ["Pyrazinamide", "Needs acid pH, which inhibits growth; frequent false resistance"], ["Bedaquiline", "Critical concentration close to the wild-type MIC distribution; less reproducible"], ["Isoniazid", "Reliable and reproducible at the critical concentration"], ["Ethambutol", "Borderline reproducibility between laboratories"]]}
```

```case
{"title": "Genotype says resistant, phenotype says susceptible", "start": "s1", "steps": {
 "s1": {"text": "A previously treated patient has Xpert: rifampicin resistance detected. MGIT DST reports rifampicin susceptible. Sequencing shows rpoB L511P. What is the most likely explanation?", "choices": [
  {"label": "A disputed mutation that raises the MIC only modestly, so it tests susceptible at the critical concentration", "next": "s2"},
  {"label": "The Xpert result was a false positive", "feedback": "Possible in principle, but sequencing confirmed a real rpoB mutation. This is the classic disputed-mutation pattern.", "correct": false},
  {"label": "Laboratory contamination of the MGIT tube", "feedback": "Contamination would not produce a clean susceptible result that disagrees with two molecular tests in a consistent, well-described way.", "correct": false}]},
 "s2": {"text": "How should this patient be managed?", "choices": [
  {"label": "Treat as rifampicin-resistant TB", "next": "s3"},
  {"label": "Treat as rifampicin-susceptible, since the phenotype is the reference standard", "feedback": "Patients with these mutations had the same poor outcomes on rifampicin-based retreatment as those with classic mutations. The phenotype is the less reliable result here.", "correct": false}]},
 "s3": {"text": "The patient starts an MDR regimen and responds.", "end": "The reference standard is not always right. Know which mutations are disputed and why."}}}
```

```vn
{"en": "**The national guideline says plainly which phenotypic results to trust.** Decision 162/QĐ-BYT recognises phenotypic DST for first-line drugs, second-line drugs, high-dose isoniazid, pyrazinamide, and the newer agents **bedaquiline, linezolid, clofazimine, delamanid and pretomanid** in liquid medium.\n\nIt is equally plain about the limits. Phenotypic testing for **ethambutol is unreliable** and its result should be interpreted with caution. Pyrazinamide testing requires acid medium and a laboratory with assured quality. And because liquid DST for the newer drugs takes weeks, the guideline expects rapid molecular testing to drive the initial regimen, with phenotypic DST confirming or correcting it later.\n\nFor a Vietnamese laboratory this sets the order of work: report the molecular result fast, then follow with phenotypic DST for the drugs where it still decides something.", "vi": "**Hướng dẫn quốc gia nói rõ kết quả kháng sinh đồ kiểu hình nào đáng tin.** Quyết định 162/QĐ-BYT công nhận kháng sinh đồ kiểu hình cho thuốc hàng một, thuốc hàng hai, isoniazid liều cao, pyrazinamid, và các thuốc mới **bedaquiline, linezolid, clofazimine, delamanid và pretomanid** trên môi trường lỏng.\n\nHướng dẫn cũng nói rõ giới hạn. Kháng sinh đồ kiểu hình với **ethambutol có độ tin cậy thấp**, cần thận trọng khi diễn giải. Xét nghiệm pyrazinamid đòi hỏi môi trường acid và phòng xét nghiệm bảo đảm chất lượng. Và vì kháng sinh đồ lỏng cho thuốc mới mất nhiều tuần, hướng dẫn kỳ vọng xét nghiệm sinh học phân tử nhanh sẽ quyết định phác đồ ban đầu, còn kháng sinh đồ kiểu hình để khẳng định hoặc hiệu chỉnh về sau.\n\nVới phòng xét nghiệm tại Việt Nam, điều này định ra thứ tự công việc: trả kết quả sinh học phân tử thật nhanh, sau đó mới đến kháng sinh đồ kiểu hình cho những thuốc mà nó còn quyết định được điều gì."}
```

## Take it away

- Phenotypic DST is a binary test at a single critical concentration, not a measure of how resistant a strain is.
- The critical concentration is derived from wild-type MIC distributions, not from blood levels.
- It is reliable for rifampicin, isoniazid and fluoroquinolones; much less so for pyrazinamide, ethambutol and the newer drugs.
- Disputed *rpoB* mutations test susceptible but are clinically resistant.
- Discordance between genotype and phenotype is information. Decide with the drug, the mutation and the patient in view.

## Check yourself

```reveal
[
 {"q": "What does 'resistant at the critical concentration' actually mean?", "a": "That the strain grows at a concentration chosen to separate wild-type from mutant populations. It is a statement about the MIC distribution, not a prediction of blood levels."},
 {"q": "Why is pyrazinamide DST so unreliable?", "a": "The drug is only active at acid pH, and that same acid pH suppresses mycobacterial growth, so the test runs near the edge of viability. Molecular testing of pncA is often preferred."},
 {"q": "Why does a disputed rpoB mutation matter clinically?", "a": "It raises the MIC only modestly, so phenotypic DST calls it susceptible, yet patients fail rifampicin-based treatment at the same rate as those with classic mutations."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Critical concentration | The concentration achieved in blood | The concentration that separates wild-type from mutant populations |
| Proportion method | A percentage of resistance | Resistant if at least 1% of the population grows at the critical concentration |
| Disputed mutation | A doubtful finding | A real resistance mutation that phenotypic testing often misses |
| Discordance | A laboratory error | A result that must be interpreted, often with clinical weight toward the molecular result |

## Further reading

- WHO. Technical report on critical concentrations for drug susceptibility testing of medicines used in the treatment of drug-resistant tuberculosis. 2018. [WHO](https://www.who.int/publications-detail-redirect/WHO-CDS-TB-2018.5)
- WHO. Technical manual for drug susceptibility testing of medicines used in the treatment of tuberculosis. 2018. [WHO](https://www.who.int/publications-detail-redirect/9789241514842)
- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Van Deun A et al. Rifampin drug resistance tests for tuberculosis: challenging the gold standard. *J Clin Microbiol* 2013. [PMID 23761144](https://pubmed.ncbi.nlm.nih.gov/23761144/) · [DOI](https://doi.org/10.1128/JCM.00553-13)
- Schön T et al. Antimicrobial susceptibility testing of Mycobacterium tuberculosis complex isolates: the EUCAST broth microdilution reference method for MIC determination. *Clin Microbiol Infect* 2020. [PMID 32750539](https://pubmed.ncbi.nlm.nih.gov/32750539/) · [DOI](https://doi.org/10.1016/j.cmi.2020.07.036)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- D DR et al. MIC-based tuberculosis drug susceptibility testing using Sensititre MYCOTB: a diagnostic accuracy meta-analysis. *J Clin Microbiol* 2026. [PMID 42623427](https://pubmed.ncbi.nlm.nih.gov/42623427/) · [DOI](https://doi.org/10.1128/jcm.00813-26) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13556204/)
- Sanchini A et al. Exploring diagnostic methods for drug-resistant tuberculosis: A comprehensive overview. *Tuberculosis (Edinb)* 2024. [PMID 38850839](https://pubmed.ncbi.nlm.nih.gov/38850839/) · [DOI](https://doi.org/10.1016/j.tube.2024.102522)
