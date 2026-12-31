# CRISPRi in mycobacteria

> A dial instead of a switch, which is what makes essential genes studiable at last.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 08-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Transposon screens break genes at random, which means they cannot study the genes that matter most. A mutant lacking an essential gene does not survive to be counted, so essentiality is measured by absence and nothing is learnt about what the gene does.

What is needed is a dial, not a switch.

## The concept

### How CRISPR interference works

Standard CRISPR uses Cas9 to cut DNA. CRISPR interference uses a **catalytically inactive Cas9 (dCas9)**, which still binds where its guide RNA directs it but cannot cut. Bound at or near a promoter, it physically obstructs RNA polymerase, so transcription of that gene is reduced.

The consequences are exactly what mycobacterial genetics needed ([Wei 2026](https://doi.org/10.1016/j.engmic.2026.100309)):

- **No double-strand break**, so the approach bypasses host DNA repair pathways and the toxicity that comes with cutting.
- **Reversible**, because removing the inducer restores expression.
- **Tunable**, because the degree of knockdown can be adjusted.
- Therefore it permits work on **essential genes that are otherwise difficult to manipulate genetically**.

The review states plainly that among Cas9-derived applications, CRISPR interference has achieved the greatest impact in mycobacteria. Its counterpart, **CRISPR activation**, has progressed much more slowly: activating transcription requires efficient recruitment of RNA polymerase by heterologous activation domains, whose activity is often highly context-dependent in mycobacteria.

### Vulnerability, not just essentiality

Tunable knockdown measures something a deletion cannot: **how much a gene's activity must fall before the bacterium suffers**. Some essential genes tolerate substantial knockdown; others are crippled by a small reduction.

That difference matters directly for drug discovery. A target whose activity must be almost completely abolished before growth is affected demands near-total inhibition from a drug, which is a hard pharmacological requirement. A target that is sensitive to partial knockdown is a better prospect. This is why CRISPR interference screens are used to prioritise targets, not merely to identify them.

### What still limits the technology

The review names the barriers ([Wei 2026](https://doi.org/10.1016/j.engmic.2026.100309)):

| Barrier | Detail |
| --- | --- |
| PAM accessibility | Cas9 only binds next to a protospacer adjacent motif. Even where a PAM is compatible with GC-rich mycobacterial genomes, effective regulation needs precise positioning relative to the promoter, so usable sites are far fewer than PAM frequency suggests |
| Guide specificity | Suboptimal guides compromise specificity, particularly when several loci are manipulated at once |
| Host compatibility and delivery | Getting the system into the organism efficiently |
| Editing toxicity | For nuclease-active Cas9, balancing editing efficiency against genomic stability remains the obstacle for large-scale engineering |

The field's response is to widen the toolbox: **Cas12-family systems** expand programmable engineering in mycobacteria, and **miniature Cas12 effectors with protein engineering** improve regulatory flexibility. The direction of travel is toward multiplex and dynamic regulation, controlling several genes at once and over time.

### Where it sits among the other tools

| Tool | What it gives |
| --- | --- |
| Transposon insertion sequencing | Genome-wide, random, measures fitness contribution |
| CRISPR interference | Targeted or genome-wide, tunable, works on essential genes |
| ORBIT and recombineering | Precise edits, including point mutations and tags ([Stamilla 2025](https://doi.org/10.1002/mbo3.70206)) |
| Conditional promoters | Switch an individual gene down without a CRISPR system |

They are complementary. A transposon screen generates a list; CRISPR interference ranks it by vulnerability; recombineering builds the precise mutant needed to test a mechanism.

### Vulnerability changes with the strain

Everything above assumes vulnerability is a fixed property of a gene. It is not. A genome-scale CRISPR interference screen shows that drug resistance mutations themselves change how vulnerable other pathways are ([Wang et al 2026](https://doi.org/10.1038/s41467-026-73952-x)).

The authors built five isogenic drug-resistant strains, each carrying a clinically common resistance mutation: RpoB S450L for rifampicin, RplC C154R for linezolid, GyrA D94Y for levofloxacin, and AtpE A63P and a frameshift in Rv0678 for bedaquiline. Each was screened with a library of 22,996 guide RNAs targeting 3,991 protein-coding genes, grown alongside its drug-susceptible parent as an internal control.

The number of genes that became more vulnerable than in the susceptible parent was 278 in the AtpE bedaquiline-resistant strain, 272 in the rifampicin-resistant strain, 245 in the Rv0678 bedaquiline-resistant strain, 205 in the levofloxacin-resistant strain and 137 in the linezolid-resistant strain. Of these, 254 genes were vulnerable in one strain only, while 12 were vulnerable in all five.

Two points matter in practice.

First, the functional categories affected were much the same in every resistant strain, namely protein synthesis, nucleotide metabolism, respiration and amino acid metabolism, but **their ranking differed**. Protein synthesis was the most vulnerable category in three strains, nucleotide metabolism in the AtpE bedaquiline-resistant strain, and amino acid metabolism in the rifampicin-resistant strain. The enzymes that charge amino acids onto tRNA were more vulnerable in most resistant strains, so the authors propose them as high-value targets.

Second, two mutations conferring resistance to the same drug need not have the same consequences. The two bedaquiline-resistant strains, one with a target mutation in AtpE and one with an Rv0678 mutation, had different vulnerability profiles. In other words, **resistance is not one uniform state**, and a new drug aimed at a weakness that comes with resistance has to be tested against the resistant genotype it is meant for.

## See it in practice

A CRISPR interference screen finds that knocking down gene A by 50% stops growth, while gene B requires 95% knockdown before any effect appears.

Both genes are essential, and gene A is the better drug target. A compound against gene A need only inhibit half its activity to be effective, while a compound against gene B must achieve near-complete inhibition, which usually means higher concentrations, a narrower safety margin, and a lower chance of reaching a useful dose in a patient.

```media
{"items": [{"kind": "image", "src": "media/crispri-lung-screen.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13170276/", "title": "A CRISPR interference screen in lung cells from infected mice", "note": "Read the three columns: preparing lung cells, preparing the bacterial library, sequencing. The result comes from comparing the abundance of each guide RNA before (Input) and after (Output) the bacteria live in lung cells. A guide that drops out points to a gene the bacterium needs in that setting.", "credit": "Theriault ME et al., mBio 2026;17:e0061026, Figure 1. CC BY 4.0.", "w": 735, "h": 589}]}
```

## Take it away

- CRISPR interference uses catalytically inactive Cas9 to block transcription without cutting DNA, giving reversible, tunable knockdown.
- Because it makes no double-strand break, it bypasses DNA repair pathways and allows work on essential genes.
- It measures vulnerability, how far activity must fall before growth suffers, which ranks targets rather than merely listing them.
- CRISPR activation has progressed far more slowly, because activation domains are context-dependent in mycobacteria.
- PAM accessibility, guide specificity, delivery and editing toxicity remain the barriers, and Cas12-family and miniature effectors are the response.
- Resistance mutations change how vulnerable other pathways are, so vulnerability is not a fixed property of a gene.
- tRNA synthetases were more vulnerable in most resistant strains, while the two bedaquiline resistance mechanisms gave different profiles.

## Check yourself

```quiz
[
 {"q": "Why does CRISPR interference work on essential genes when transposon mutagenesis does not?", "options": ["It cuts DNA more precisely and spares the nearby genes", "It lowers expression only partly, so bacteria survive", "It acts faster, before the bacteria are able to divide", "It targets only the non-essential genes of the bacterium"], "answer": 1, "explain": "A mutant lacking an essential gene does not survive to be counted in a transposon pool."},
 {"q": "Gene A needs 50% knockdown to stop growth; gene B needs 95%. Which is the better drug target?", "options": ["Gene B, as needing more knockdown means it is more essential", "Gene A, as inhibiting half of its activity is enough", "Neither, because both of them stop growth in the end", "Gene B, as resistance to its inhibitors is less likely"], "answer": 1, "explain": "Near-total inhibition usually means higher concentrations, a narrower safety margin and a lower chance of a useful dose."},
 {"q": "Why has CRISPR activation progressed more slowly than CRISPR interference in mycobacteria?", "options": ["Raising gene expression is not useful for research", "It must recruit RNA polymerase, which is harder to do", "The dCas9 protein cannot be put into mycobacteria", "It needs longer guide RNAs, which are hard to make"], "answer": 1, "explain": "Interference only needs to obstruct polymerase, which is a simpler requirement than recruiting it."},
 {"q": "Why are usable CRISPR target sites fewer than PAM frequency suggests?", "options": ["PAM sites are rare in genomes rich in GC", "A site must also be well placed near the promoter", "Cas9 cannot get into mycobacterial cells at all", "Guides for many of the sites are hard to synthesise"], "answer": 1, "explain": "Suboptimal guide selection also compromises specificity, especially when several loci are manipulated at once."}
]
```

## Key terms

```flashcards
[
 {"front": "dCas9", "back": "Catalytically inactive Cas9. Binds where its guide directs but cannot cut, so it blocks transcription without producing a double-strand break."},
 {"front": "CRISPR interference", "back": "Using dCas9 to reduce transcription of a chosen gene. Reversible and tunable, and the approach with the greatest impact in mycobacteria."},
 {"front": "Vulnerability", "back": "How far a gene's activity must fall before the bacterium suffers. A gene sensitive to partial knockdown is a better drug target than one needing near-total inhibition."},
 {"front": "PAM", "back": "The protospacer adjacent motif that Cas9 must bind next to. Its distribution, plus the need for precise positioning relative to the promoter, limits usable target sites."},
 {"front": "CRISPR activation", "back": "Increasing transcription of a target gene. Slower to develop in mycobacteria because heterologous activation domains are highly context-dependent."}
]
```

## Further reading

- Wei W et al. CRISPR-Cas gene regulation in mycobacteria: From single-gene targeting to dynamic network rewiring. *Eng Microbiol* 2026. [PMID 43068270](https://pubmed.ncbi.nlm.nih.gov/43068270/) · [DOI](https://doi.org/10.1016/j.engmic.2026.100309)
- Stamilla A et al. Uncovering Insights Into the Biology of Mycobacterium tuberculosis Using Genetic Tools. *Microbiologyopen* 2025. [PMID 41423823](https://pubmed.ncbi.nlm.nih.gov/41423823/) · [DOI](https://doi.org/10.1002/mbo3.70206)
- Wang X et al. Genome scale CRISPRi reveals both shared and strain-specific vulnerabilities in genetically diverse drug-resistant Mycobacterium tuberculosis. *Nat Commun* 2026. [PMID 42248880](https://pubmed.ncbi.nlm.nih.gov/42248880/) · [DOI](https://doi.org/10.1038/s41467-026-73952-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13402693/)
