# Key resistance genes

> The [WHO mutation catalogue, 3rd edition (2026)](https://www.who.int/publications/i/item/9789240124653) is the reference for grading individual mutations. This table lists the main genes only.

| Drug | Main genes | Classic mutations | Notes |
| --- | --- | --- | --- |
| Rifampicin | *rpoB* | S450L, H445Y, D435V (in the 81-bp RRDR) | Some "borderline" mutations (e.g. L430P, H445N) give low-level resistance that MGIT can miss |
| Isoniazid | *katG*, *inhA* promoter, *fabG1* | *katG* S315T; *inhA* c.-777C>T (c.-15C>T) | *inhA* mutations also give ethionamide cross-resistance |
| Ethambutol | *embB* | M306V/I, G406, Q497 | Phenotypic DST for ethambutol is unreliable |
| Pyrazinamide | *pncA* | Many, scattered along the gene | Loss-of-function mutations anywhere in *pncA* |
| Fluoroquinolones | *gyrA*, *gyrB* | *gyrA* A90V, S91P, D94G/N/Y | D94G gives high-level moxifloxacin resistance |
| Bedaquiline | *Rv0678* (*mmpR5*), *atpE*, *pepQ* | Diverse *Rv0678* insertions and deletions | Also raises clofazimine MIC |
| Linezolid | *rplC*, *rrl* | *rplC* C154R | Rare but rising |
| Delamanid, pretomanid | *ddn*, *fgd1*, *fbiA-D* | Diverse | Catalogue evidence still limited |
| Aminoglycosides | *rrs*, *eis* promoter | *rrs* A1401G | *eis* promoter gives kanamycin, not amikacin, resistance |

```match
{"prompt": "Match each mutation to the drug it affects.", "pairs": [["rpoB S450L", "Rifampicin"], ["katG S315T", "Isoniazid"], ["gyrA D94G", "Fluoroquinolones"], ["Rv0678 frameshift", "Bedaquiline"], ["rrs A1401G", "Amikacin"]]}
```

## Sources

- Phelan JE et al. Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. *Genome Med* 2019. [PMID 31234910](https://pubmed.ncbi.nlm.nih.gov/31234910/) · [DOI](https://doi.org/10.1186/s13073-019-0650-x)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
