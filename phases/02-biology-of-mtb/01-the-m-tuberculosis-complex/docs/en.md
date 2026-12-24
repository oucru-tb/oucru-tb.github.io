# The M. tuberculosis complex

> The tubercle bacilli are one species in many coats: nearly identical genomes, different hosts.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Learn
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A lab report says "MTBC detected". A vet reports *M. bovis* in cattle near a village. A child vaccinated with BCG develops a lymph node abscess. To act on each of these you need to know what belongs to the *M. tuberculosis* complex and how its members differ.

## The concept

The **MTBC** is a group of mycobacteria whose genomes are more than 99.9% identical at the nucleotide level, yet adapted to different hosts.

| Member | Main host | Notes |
| --- | --- | --- |
| *M. tuberculosis* (lineages 1 to 4, 7, 8, 9, 10) | Humans | Causes most human TB worldwide |
| *M. africanum* (lineages 5 and 6) | Humans | Mainly West Africa |
| *M. bovis* | Cattle, many mammals | Zoonotic TB through unpasteurised milk or contact; naturally resistant to pyrazinamide |
| *M. bovis* BCG | (Vaccine strain) | Attenuated by loss of RD1; can cause local or disseminated disease in immunocompromised people |
| *M. caprae*, *M. microti*, *M. pinnipedii*, *M. orygis*, *M. mungi* | Goats, voles, seals, antelopes, mongooses | Rare in humans |

Members are separated by **regions of difference (RDs)**: chunks of DNA deleted in some members. Deletions only accumulate, so RDs work like a family tree.

**Mycobacteria outside the complex** (nontuberculous mycobacteria, NTM, such as *M. avium* complex, *M. abscessus*, *M. kansasii*) live in soil and water, are not spread person to person in most cases, and need different treatment.

```match
{"prompt": "Match each organism to its key feature.", "pairs": [["M. bovis", "Naturally resistant to pyrazinamide; zoonotic"], ["BCG", "Live attenuated vaccine strain lacking RD1"], ["M. africanum", "Human-adapted, mainly in West Africa"], ["M. avium complex", "Environmental NTM, not part of the MTBC"], ["M. tuberculosis lineage 2", "Includes the Beijing family"]]}
```

```media
{"items": [{"kind": "image", "src": "media/mtbc-hosts.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4339235/", "title": "Phylogeny, geographic range and hosts of members of the M. tuberculosis complex", "note": "Blue arrowheads mark deleted regions of difference; RD9, for example, is lost in every branch except M. tuberculosis. Branch lengths do not reflect real genetic distance, and dashed branches are uncertain.", "credit": "Brites D and Gagneux S, Immunol Rev 2015;264:6-24, Figure 2. CC BY 3.0.", "w": 606, "h": 459}]}
```

```vn
{"en": "Viet Nam carries two large lineage groups side by side: **Lineage 2 (East-Asian, which includes the Beijing family)** and **Lineage 1 (Indo-Oceanic)**, with Lineage 4 (Euro-American) present but less common. This is not a curiosity of classification. A study of 187 Vietnamese adults with TB meningitis and 237 with uncomplicated pulmonary TB found the Euro-American lineage significantly **less likely to cause meningitis** than other lineages in that population, and reported an interaction between host TLR-2 genotype and the East-Asian/Beijing lineage.\n\nSo in this country the question \"which lineage?\" is not only a typing exercise. It is connected to where the disease goes in the body.", "vi": "Việt Nam cùng lúc mang hai nhóm lineage (dòng) lớn: **Lineage 2 (East-Asian, bao gồm họ Beijing)** và **Lineage 1 (Indo-Oceanic)**, còn Lineage 4 (Euro-American) có mặt nhưng ít gặp hơn. Đây không phải chuyện phân loại cho vui. Một nghiên cứu trên 187 người lớn Việt Nam mắc lao màng não và 237 người mắc lao phổi không biến chứng cho thấy lineage Euro-American **ít gây lao màng não hơn** một cách có ý nghĩa so với các lineage khác trong quần thể đó, và ghi nhận có tương tác giữa kiểu gen TLR-2 của ký chủ với lineage East-Asian/Beijing.\n\nVì vậy ở nước ta, câu hỏi \"lineage nào?\" không chỉ là một bài tập định type. Nó gắn với việc bệnh sẽ đi tới đâu trong cơ thể."}
```

### How much zoonotic TB is there, really?

Textbooks mention *M. bovis* in humans and move on. A 2026 systematic review and meta-analysis of 75 studies published between 2002 and 2026 put numbers on it.

| Question | Pooled estimate (95% CI) |
| --- | --- |
| *M. bovis* among humans tested | 3.1% (2.1 to 4.3%) |
| *M. caprae* among humans tested | 6.9% (0.6 to 24.9%) |
| *M. tuberculosis* found in animals | 4.4% (2.1 to 7.4%) |
| TB risk with occupational exposure | 17.1% (10.7 to 24.7%) |
| TB risk with behavioural exposure, such as drinking raw milk | 39.7% (29.0 to 50.8%) |

Two points matter for practice. First, the estimates were comparable across income levels and regions, so a laboratory cannot assume zoonotic TB is only a problem elsewhere. Second, the review assembled molecular evidence of genetically identical MTBC isolates in humans and in animals, which is the strongest evidence that transmission crosses the species boundary rather than two populations being infected separately.

The very wide confidence interval for *M. caprae* reflects few studies, not a precise finding. Read it as "we do not yet know".

*Source: Shah T et al. Cross-species infection of the *Mycobacterium tuberculosis* complex at the human-animal interface: a systematic review and meta-analysis. 2026. [PMID 43143552](https://pubmed.ncbi.nlm.nih.gov/43143552/)*

### Ten human lineages, and where each one sits

The complex now counts ten human-adapted lineages, and their geography is not random ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)).

- **L4** occurs worldwide. **L1** and **L3** cluster around the Indian Ocean. **L2** dominates East Asia and is also common in regions with a heavy multidrug-resistant burden: Eastern Europe, Central Asia and South Africa.
- **The other six are African.** L5 and L6, historically called *M. africanum*, occur mainly in West Africa. L7 is almost confined to Ethiopia. L8, L9 and L10, all described recently, come from the Great Lakes region, the Horn of Africa and Central Africa.
- **Africa is the likely origin.** It is the only continent where all ten lineages occur, it holds the widest *M. bovis* diversity, and the nearest known relatives of the complex, *M. canettii* and the other smooth mycobacteria, are tied to the Horn of Africa. The globally common lineages L1 to L4 were then reintroduced into Africa, L1 to L3 mostly from Asia and L4 from Europe.
- **The age of the complex is still contested.** Ancient DNA from samples 250 to about 1,000 years old supports an origin under 6,000 years ago. Comparisons with human mitochondrial and Y-chromosome phylogeography support a much longer coevolution. The uncertainty in the molecular clock means the question will stay open until much older samples are recovered.

For Viet Nam this matters because the country sits where L1, L2 and L4 all circulate, so lineage is a variable in local studies rather than a constant.

### Which species actually causes zoonotic TB

About 140,000 people a year develop TB acquired from animals ([Goig 2025](https://doi.org/10.1038/s41579-025-01159-w)). *M. bovis* is usually assumed to be the only cause, but that does not hold everywhere.

- **In South Asia the main cause is *M. orygis*.** In studies of patients of South Asian origin, *M. orygis* is found more often and *M. bovis* is rare.
- **Human-to-human transmission of *M. bovis* is rare.** Most patients are infected directly from animals or from unpasteurised milk, so source finding should start with the herd and the food.

For the laboratory, a test that only separates *M. tuberculosis* from *M. bovis* will miss *M. orygis*. Firm identification needs specific regions of difference or whole-genome sequencing.

## See it in practice

- Molecular tests such as Xpert detect MTBC, not *M. tuberculosis* specifically. Species identification (for example by WGS or specific PCR) matters when *M. bovis* is suspected, because pyrazinamide will not work.
- BCG disease (BCGitis or disseminated BCG) in infants with HIV or primary immunodeficiency is treated without pyrazinamide.
- One Health: bovine TB control (milk pasteurisation, cattle testing) prevents zoonotic TB.

## Take it away

- MTBC members are nearly identical genetically but adapted to different hosts.
- *M. tuberculosis* and *M. africanum* cause human TB; *M. bovis* is zoonotic and pyrazinamide resistant.
- Regions of difference distinguish members; BCG lacks RD1.
- NTM are outside the complex and are managed differently.
- In South Asia, *M. orygis* rather than *M. bovis* is the main cause of zoonotic TB.

## Check yourself

```reveal
[
 {"q": "Why does it matter if the organism is M. bovis rather than M. tuberculosis?", "a": "M. bovis is intrinsically resistant to pyrazinamide, so the standard regimen must be adapted, and an animal or milk source should be sought."},
 {"q": "Is 'MTBC detected' on Xpert enough to exclude NTM disease?", "a": "It shows MTBC is present. NTM can coexist rarely, but an Xpert-negative, culture-positive mycobacterium suggests NTM."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| MTBC | M. tuberculosis | The complex of closely related species and lineages that cause tuberculosis in humans and animals |
| Region of difference | A mutation | A block of DNA deleted in some MTBC members, used for classification |
| NTM | Weak TB | Environmental mycobacteria outside the MTBC with different epidemiology and treatment |

## Further reading

- Brites D, Gagneux S. Co-evolution of Mycobacterium tuberculosis and Homo sapiens. *Immunol Rev* 2015. [PMID 25703549](https://pubmed.ncbi.nlm.nih.gov/25703549/) · [DOI](https://doi.org/10.1111/imr.12264)
- Brosch R et al. A new evolutionary scenario for the Mycobacterium tuberculosis complex. *PNAS* 2002. [PMID 11891304](https://pubmed.ncbi.nlm.nih.gov/11891304/) · [DOI](https://doi.org/10.1073/pnas.052548299)
- Caws M et al. The influence of host and bacterial genotype on the development of disseminated disease with Mycobacterium tuberculosis. *PLoS Pathog* 2008. [PMID 18369480](https://pubmed.ncbi.nlm.nih.gov/18369480/) · [DOI](https://doi.org/10.1371/journal.ppat.1000034)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Goig GA et al. Ecology, global diversity and evolutionary mechanisms in the Mycobacterium tuberculosis complex. *Nat Rev Microbiol* 2025. [PMID 40133503](https://pubmed.ncbi.nlm.nih.gov/40133503/) · [DOI](https://doi.org/10.1038/s41579-025-01159-w)
- Shah T et al. Cross-species infection of the Mycobacterium tuberculosis complex at the human-animal interface: a systematic review and meta-analysis. *Infect Dis Poverty* 2026. [PMID 43143552](https://pubmed.ncbi.nlm.nih.gov/43143552/) · [DOI](https://doi.org/10.1186/s40249-026-01518-6) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13839816/)
