# How TB drugs work

> Each drug hits a different target in a different bacterial population; together they sterilise.

**Phase:** 05 Drug resistance: mechanisms to prediction
**Type:** Learn
**Prerequisites:** 02-07
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Why does TB treatment need several drugs for months, when a urinary infection needs one drug for days? Why does rifampicin resistance change everything while ethambutol resistance changes little? The answers lie in drug targets and in the different bacterial populations inside a patient.

## The concept

| Drug | Target | Main action |
| --- | --- | --- |
| Isoniazid (H) | Mycolic acid synthesis (InhA), after activation by KatG | Rapid killing of actively dividing bacilli (early bactericidal) |
| Rifampicin (R) | RNA polymerase (RpoB) | Kills dividing and semi-dormant bacilli; key sterilising drug |
| Pyrazinamide (Z) | Activated by PncA to pyrazinoic acid; acts best at acid pH | Sterilises bacilli in acidic, inflamed sites, mainly in the first 2 months |
| Ethambutol (E) | Arabinogalactan synthesis (EmbB) | Mainly protects companion drugs from resistance |
| Fluoroquinolones (Lfx, Mfx) | DNA gyrase (GyrA, GyrB) | Bactericidal; key in DR-TB |
| Bedaquiline (B) | ATP synthase (AtpE) | Bactericidal and sterilising; backbone of DR-TB regimens |
| Linezolid (L) | Ribosome (23S rRNA, RplC) | Protein synthesis inhibitor; strong but toxic |
| Pretomanid, delamanid | Nitroimidazoles, activated by Ddn | Cell-wall synthesis and respiratory poisoning |
| Clofazimine (C) | Uncertain; redox cycling, membrane | Slow-acting, sterilising; skin discolouration |

**Populations inside a patient:** rapidly dividing bacilli in cavity walls (killed fast by isoniazid), slowly dividing bacilli in acidic or caseous environments (rifampicin, pyrazinamide, bedaquiline), and near-dormant **persisters** that tolerate drugs without genetic resistance. The long continuation phase targets these survivors.

```match
{"prompt": "Match each drug to its target.", "pairs": [["Rifampicin", "RNA polymerase"], ["Isoniazid", "Mycolic acid synthesis (InhA)"], ["Bedaquiline", "ATP synthase"], ["Moxifloxacin", "DNA gyrase"], ["Linezolid", "Ribosome"]]}
```

## See it in practice

- **Prodrugs** (isoniazid, pyrazinamide, pretomanid, delamanid, ethionamide) need bacterial activation; mutations in the activating enzyme (katG, pncA, ddn, ethA) cause resistance.
- The **intensive phase** (first 2 months) uses more drugs to kill quickly and prevent resistance; the **continuation phase** sterilises.
- Drug **tolerance** (persisters) is not resistance: those bacteria are killed by the same drug with time.

## Take it away

- Each drug has a specific target; prodrugs need bacterial activation.
- Rifampicin and bedaquiline are sterilising backbones; isoniazid kills fast early.
- Different bacterial populations explain multi-drug, multi-month treatment.
- Tolerance and resistance are different.

## Check yourself

```reveal
[
 {"q": "Why is ethambutol called a 'companion' drug?", "a": "Its main role in first-line treatment is to protect rifampicin and isoniazid from resistance, especially if isoniazid resistance is undetected."},
 {"q": "What is a prodrug, and why does it matter for resistance?", "a": "A drug activated by a bacterial enzyme. Loss-of-function mutations in that enzyme cause resistance, often anywhere in the gene (e.g. pncA)."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Sterilising activity | Killing bacteria fast | Killing the slow, persistent bacilli that cause relapse |
| Prodrug | A weaker drug | A drug that must be activated by a bacterial enzyme |
| Persister | A resistant mutant | A drug-tolerant, slow-growing bacterium without resistance mutations |

## Further reading

- Dartois VA, Rubin EJ. Anti-tuberculosis treatment strategies and drug development. *Nat Rev Microbiol* 2022. [PMID 35478222](https://pubmed.ncbi.nlm.nih.gov/35478222/) · [DOI](https://doi.org/10.1038/s41579-022-00731-y)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Centis R et al. Update on Tuberculosis Treatment and Drug Regimens. *Cold Spring Harb Perspect Med* 2026. [PMID 41912288](https://pubmed.ncbi.nlm.nih.gov/41912288/) · [DOI](https://doi.org/10.1101/cshperspect.a041826) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13138320/)
- Gopalaswamy R, Subbian S. The power of resistance: mechanisms of antimicrobial resistance in Mycobacterium tuberculosis and its impact on tuberculosis management. *Clin Microbiol Rev* 2026 (correction: Clin Microbiol Rev. 2026 Jun 11;39(2):e0009326). [PMID 41498549](https://pubmed.ncbi.nlm.nih.gov/41498549/) · [DOI](https://doi.org/10.1128/cmr.00194-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12981108/)
- Kufa M et al. Revolutionizing tuberculosis treatment: Breakthroughs, challenges, and hope on the horizon. *Acta Pharm Sin B* 2025. [PMID 40370552](https://pubmed.ncbi.nlm.nih.gov/40370552/) · [DOI](https://doi.org/10.1016/j.apsb.2025.01.023) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12069392/)
