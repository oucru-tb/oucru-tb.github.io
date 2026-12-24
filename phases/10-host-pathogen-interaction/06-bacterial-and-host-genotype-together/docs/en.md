# Bacterial and host genotype together

> Does the benefit of dexamethasone depend on the patient’s genotype? The idea was raised, and then put to a randomised trial, in Viet Nam.

**Phase:** 10 Host-pathogen interaction
**Type:** Learn
**Prerequisites:** 10-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Two patients receive the same regimen for the same disease. One recovers; one dies. Suppose the difference is neither the drug nor the bacterium alone, but a mismatch between the patient's immune genotype and the amount of inflammation their infection provokes.

If that is true, then the right treatment is different for different patients, and you need both genotypes to know which.

## The concept

### Statistical interaction, done properly

Lesson 10-01 defined the strict sense: the effect of the bacterial genotype depends on the host genotype. Testing it needs three things that rarely come together.

1. A cohort large enough, with a clinically important outcome.
2. Host genotyping.
3. Bacterial genotyping from the same patients.

Where these exist, the results have been among the most consequential in TB.

### The LTA4H story

Tobin and colleagues worked in zebrafish infected with *M. marinum* and found that susceptibility could come from **either too little or too much** acute inflammation. The locus controlling the balance was **leukotriene A4 hydrolase (LTA4H)**, which sits at the branch point between pro-inflammatory leukotriene B4 and anti-inflammatory lipoxins.

- Excess lipoxins: inadequate inflammation, too little TNF, susceptibility.
- Excess leukotriene B4: hyperinflammation, too much TNF, susceptibility.

Both extremes converge on dysregulated TNF, and each extreme responds to a different drug. The authors then found a single nucleotide polymorphism in the **LTA4H promoter** that regulates its transcriptional activity in humans.

In **tuberculous meningitis**, that polymorphism was associated with inflammatory cell recruitment, with patient survival, and with **response to adjunctive anti-inflammatory therapy**. This suggested that the benefit of dexamethasone depends in part on genotype: clearest in TT, uncertain in CC and CT.

**A randomised trial then tested the idea.** LAST ACT ([Donovan 2026](https://doi.org/10.1038/s41591-025-04138-z)) enrolled HIV-negative adults with tuberculous meningitis in Viet Nam and randomised 613 people with CC or CT genotype to dexamethasone or placebo. Death or a new neurological event within 12 months occurred in 35.4% and 35.7% (hazard ratio 0.99, 96% CI 0.748 to 1.31). Neither non-inferiority nor superiority of placebo was established, so the trial does not support withholding dexamethasone on the basis of CC or CT genotype. All 89 people with TT genotype received dexamethasone, and their outcomes were not significantly better. Because nobody with TT received placebo, the trial cannot say how much dexamethasone helps that group.

```media
{"items": [{"kind": "image", "src": "media/lta4h-trial-survival.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13004695/", "title": "A trial of dexamethasone by LTA4H genotype in adults with TB meningitis in Viet Nam, published in 2026", "note": "The trial randomised 613 HIV-negative people with CC or CT genotype. The placebo and dexamethasone curves almost coincide. The confidence interval of the hazard ratio reaches the 0.75 margin, so placebo was not shown to be non-inferior. The result does not confirm the idea of choosing corticosteroids by genotype.", "credit": "Donovan J et al., Nat Med 2026;32:849-858, Figure 3. CC BY 4.0.", "w": 704, "h": 978}]}
```

```vn
{"en": "**The human part of this work was done in Viet Nam.** The tuberculous meningitis cohort came from Pham Ngoc Thach Hospital and the Hospital for Tropical Diseases in Ho Chi Minh City, with Vietnamese investigators among the authors. It is one of the clearest examples of a laboratory mechanism, found in a fish, being tested against survival in Vietnamese patients, and it connects directly to the dexamethasone trial in lesson 12-03 and to the treatment lesson 13-12. The hypothesis then went to a randomised trial, LAST ACT, also in Viet Nam, which did not support choosing by genotype who can go without dexamethasone. The practical lesson for a lab here is that a TBM cohort with stored DNA, careful outcome data and the strain available is a globally scarce resource.", "vi": "**Phần nghiên cứu trên người của công trình này được thực hiện tại Việt Nam.** Đoàn hệ lao màng não đến từ Bệnh viện Phạm Ngọc Thạch và Bệnh viện Bệnh Nhiệt đới ở TP. Hồ Chí Minh, với các nhà nghiên cứu Việt Nam trong nhóm tác giả. Đây là một trong những ví dụ rõ nhất về việc một cơ chế phòng thí nghiệm, tìm ra trên cá, được kiểm chứng bằng chính tỷ lệ sống của bệnh nhân Việt Nam, và nó nối thẳng với thử nghiệm dexamethasone ở bài 12-03 và bài điều trị 13-12. Điều rút ra trên thực tế cho một phòng nghiên cứu ở đây là: một đoàn hệ lao màng não có lưu DNA, có dữ liệu kết cục cẩn thận và có sẵn chủng vi khuẩn là nguồn tài nguyên khan hiếm trên toàn thế giới."}
```

### Bacterial genotype matters too, and in Viet Nam specifically

Caws and colleagues showed that host and bacterial genotype together influenced whether infection became disseminated. Silcocks and colleagues showed that the evolution and transmission of antibiotic resistance in Viet Nam is driven by the Beijing lineage, and Huyen and colleagues linked the Beijing genotype to relapse. In the Hanoi cohort of [Hang 2015](https://doi.org/10.1016/j.tube.2015.02.040), only the modern Beijing sublineage was associated with recurrence (adjusted hazard ratio 3.29; 95% CI 1.17 to 9.27). The ancient sublineage was not, and neither sublineage was independently associated with treatment failure.

So the two sides are both doing work, and a study that genotypes only one of them is estimating a main effect while the interaction sits unmeasured.

### A different design: choosing the right comparison group

A study in Uganda shows that how the question is framed decides whether an interaction can be seen at all ([Stein et al 2026](https://doi.org/10.1093/infdis/jiag218)).

In Kampala the **L4-Uganda** sub-lineage diverged recently from lineage 4 and is found only in Uganda and a few neighbouring countries, while older L4 sub-lineages have coexisted with the local population far longer. The authors took 276 culture-confirmed pulmonary TB cases who had both human genotype data and bacterial lineage data, and ran a genome-wide association study with the outcome **infection with L4-Uganda versus infection with non-Uganda L4**. This case-only design is a classic one for studying interaction, because bacterial isolates can only be obtained from people with active disease.

Ten single nucleotide polymorphisms reached p below 10 to the minus 6 and another 81 reached the suggestive threshold. The sample was small, so no locus reached genome-wide significance, and the authors say so plainly. The value of the study lies in several independent kinds of evidence pointing the same way: the chromosome 12 locus sits in *SLC8B1* and carries a signature of recent natural selection, present only in African populations, that is, exactly the populations exposed to L4-Uganda; the loci on chromosomes 1 and 16 are eQTLs for genes whose expression changes when macrophages meet Mtb; and one of those genes also appears in the CRISPR screen of lesson 10-04.

The study also replicated published findings. *SLC11A1*, also called *NRAMP1*, and *TLR2* were both associated with L4-Uganda infection. *TLR2* had previously been reported as associated with Beijing lineage infection in Vietnam. This is the explanation for why so many TB genetic findings fail to replicate across populations: the effect of a host gene depends on which lineage circulates there.

The design lesson is in the sensitivity analysis. When the authors folded lineage 3 into the comparison group, every one of the strongest signals fell to a level that would not have been noticed. Lineage 3 diverged very long ago, so including it made the comparison group heterogeneous and erased the effect. The comparison group has to follow the evolutionary hypothesis, not whatever samples happen to be available.

## See it in practice

- **Store the strain and the DNA together.** A cohort with outcomes but no isolate, or isolates but no host DNA, cannot test an interaction later.
- **Interaction needs much larger samples than main effects.** Powering a study for interaction, rather than discovering one post hoc, is the difference between a finding and a hypothesis.
- **Beware the subgroup.** Most reported gene-by-treatment interactions do not replicate. The LTA4H result came with a mechanism and an animal model, not only a p value, and the randomised trial still did not support using it to withhold treatment. A plausible mechanism is a reason to run a trial, not a substitute for one.
- **Report lineage.** In Viet Nam that means at least distinguishing Beijing from non-Beijing, since the evidence above ties lineage to relapse and resistance.

```reveal
[
 {"q": "Why do both too little and too much inflammation cause susceptibility in the LTA4H model?", "a": "Because the protective window is bounded on both sides. Too little TNF fails to control the bacteria; too much TNF causes mitochondrial damage and necrosis of infected macrophages, releasing bacteria into a permissive environment."},
 {"q": "Why is it insufficient to genotype only the patient?", "a": "Because an interaction is a property of the pair. Without the bacterial genotype you estimate the average effect of the host variant across all strains, which can be near zero even when the effect is large within each strain group."}
]
```

## Take it away

- A true host-pathogen interaction needs both genotypes measured in the same cohort, with a clinically important outcome.
- LTA4H controls the balance between pro-inflammatory leukotriene B4 and anti-inflammatory lipoxins, and both extremes converge on dysregulated TNF.
- A human LTA4H promoter polymorphism was associated with survival in tuberculous meningitis and with response to adjunctive anti-inflammatory therapy in a cohort in Viet Nam. The 2026 randomised trial did not establish that people with CC or CT genotype can safely go without dexamethasone.
- In Viet Nam, Beijing lineage strains are linked to relapse, to unfavourable outcomes and to the spread of resistance, so lineage belongs in the analysis.
- A Ugandan study shows the effect of a host gene depends on the infecting lineage, which is why many genetic findings fail to replicate across populations.
- The comparison group must follow the evolutionary hypothesis: folding in a long-diverged lineage erased every signal.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Gene-by-treatment interaction | Personalised medicine | The treatment effect differs by genotype, which requires a specific statistical test, not a subgroup glance |
| Promoter polymorphism | A mutation | A sequence variant that changes how much a gene is transcribed, rather than changing the protein |
| Main effect | The result | The average effect of one factor across all levels of the other, which can hide opposing effects |

## Further reading

- Tobin DM et al. Host genotype-specific therapies can optimize the inflammatory response to mycobacterial infections. *Cell* 2012. [PMID 22304914](https://pubmed.ncbi.nlm.nih.gov/22304914/) · [DOI](https://doi.org/10.1016/j.cell.2011.12.023)
- Donovan J et al. Genotype-stratified adjunctive dexamethasone for tuberculous meningitis in HIV-negative adults: a randomized controlled phase 3 trial. *Nat Med* 2026. [PMID 41540106](https://pubmed.ncbi.nlm.nih.gov/41540106/) · [DOI](https://doi.org/10.1038/s41591-025-04138-z)
- Caws M et al. The influence of host and bacterial genotype on the development of disseminated disease with Mycobacterium tuberculosis. *PLoS Pathog* 2008. [PMID 18369480](https://pubmed.ncbi.nlm.nih.gov/18369480/) · [DOI](https://doi.org/10.1371/journal.ppat.1000034)
- Silcocks M et al. Evolution and transmission of antibiotic resistance is driven by Beijing lineage Mycobacterium tuberculosis in Vietnam. *Microbiol Spectr* 2023. [PMID 37971428](https://pubmed.ncbi.nlm.nih.gov/37971428/) · [DOI](https://doi.org/10.1128/spectrum.02562-23)
- Huyen MNT et al. Tuberculosis relapse in Vietnam is significantly associated with Mycobacterium tuberculosis Beijing genotype infections. *J Infect Dis* 2013. [PMID 23408848](https://pubmed.ncbi.nlm.nih.gov/23408848/) · [DOI](https://doi.org/10.1093/infdis/jit048)
- Hang NTL et al. Sublineages of Mycobacterium tuberculosis Beijing genotype strains and unfavorable outcomes of anti-tuberculosis treatment. *Tuberculosis (Edinb)* 2015. [PMID 25732626](https://pubmed.ncbi.nlm.nih.gov/25732626/) · [DOI](https://doi.org/10.1016/j.tube.2015.02.040)
- Stein CM et al. Human genetic variation associates with infection by derived Ugandan M. tuberculosis lineage. *J Infect Dis* 2026. [PMID 41999581](https://pubmed.ncbi.nlm.nih.gov/41999581/) · [DOI](https://doi.org/10.1093/infdis/jiag218) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13600372/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Palittapongarnpim P et al. Genomic Interactions Between Mycobacterium tuberculosis and Humans. *Annu Rev Genomics Hum Genet* 2024. [PMID 38640230](https://pubmed.ncbi.nlm.nih.gov/38640230/) · [DOI](https://doi.org/10.1146/annurev-genom-021623-101844)
- Reichmann MT et al. A co-evolutionary perspective on humans and Mycobacterium tuberculosis in the era of systems biology. *Elife* 2026. [PMID 41499279](https://pubmed.ncbi.nlm.nih.gov/41499279/) · [DOI](https://doi.org/10.7554/eLife.108175) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12779266/)
