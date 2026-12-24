# A short history from Koch to BPaLM

> Every TB tool we use was a response to a failure of the one before it.

**Phase:** 01 TB in one week
**Type:** Learn
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

New staff often see TB care as a fixed set of rules: four drugs, six months, sputum tests. Without the history it is hard to see why those rules exist, why some are changing fast, and why drug resistance follows every new drug. History is the quickest way to understand today's guidelines.

## The concept

```order
{"prompt": "Put these milestones in time order.", "items": ["Koch identifies the tubercle bacillus (1882)", "First use of BCG vaccine (1921)", "Streptomycin tested in the first randomised controlled trial (1948)", "Isoniazid enters use (1952)", "Short-course rifampicin-based treatment proven in trials (1970s)", "WHO declares TB a global emergency (1993)", "Xpert MTB/RIF endorsed by WHO (2010)", "WHO recommends the 6-month BPaLM regimen for MDR/RR-TB (2022)"], "explain": "Notice the pattern: each new drug was followed by resistance when used alone, which led to combination therapy."}
```

| Era | Key change | Lesson for today |
| --- | --- | --- |
| Before 1940s | Sanatoria, rest, collapse therapy | Isolation and nutrition helped, but half of people with active TB died |
| 1944 to 1952 | Streptomycin, PAS, isoniazid | Single drugs selected resistance within months; combinations prevented it |
| 1960s to 1980s | Rifampicin and pyrazinamide allow 6-month treatment | Rifampicin is the backbone; losing it (RR-TB) changes everything |
| 1990s | DOTS strategy, HIV epidemic, MDR-TB outbreaks | Programmes, not just drugs, decide outcomes |
| 2010s | Xpert, bedaquiline, delamanid | Rapid molecular diagnosis and the first new TB drugs in 40 years |
| 2020s | BPaLM, 4-month regimens, BDLLfxC (2025), genomic DST | Treatment for drug-resistant TB fell from about 2 years to 6 months |

The **24 March 1882** lecture in which Robert Koch announced the bacillus is remembered each year as World TB Day.

```media
{"items": [{"kind": "image", "src": "media/drug-timeline.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8154215/", "title": "Discovery of anti-TB drugs (above the line) and emergence of resistance (below)", "note": "Most TB drugs date from the 1940s to the early 1960s, followed by a gap of several decades. The years shown are those of publication or approval, so they may differ by a few years from the start of wide use.", "credit": "Singh V et al., Acc Chem Res 2021;54:2361-2376, Figure 1. CC BY 4.0.", "w": 697, "h": 220}]}
```

### Why the regimen has not got much shorter

A 2026 review of the evolution of TB treatment frames the history as a paradox. TB chemotherapy was once a triumph of modern medicine. Yet **the frontline regimen is largely unchanged from its introduction more than fifty years ago** and still needs a minimum of six months of multidrug treatment for durable cure. New drugs active against drug-resistant disease are appearing, but **building them into shorter, more effective regimens has proved difficult**.

The review's central argument explains why. Combination chemotherapy was developed empirically, driven by two goals: prevent resistance-based treatment failure, and keep toxicity tolerable. Pursuing those goals uncovered something the developers had not set out to find. **What determines treatment duration is not antimicrobial potency alone.** Other properties of a drug matter: how it distributes into a lesion, what the physiology of that lesion does to it, and whether the bacterial populations present are replicating or persistent.

This reframes a question that recurs throughout this library. "Why six months?" is not answered by how well a drug kills bacteria in a test tube. It is answered by where the drug goes, what state the bacteria are in when it arrives, and which subpopulation survives.

It also explains why a new drug with excellent laboratory activity does not automatically shorten treatment, and why regimen trials, not single-drug trials, are the only way to find out.

*Source: Waller NJE, Rhee KY. From Empirical Discovery to Targeted Therapy: The Evolution of Tuberculosis Treatment. Cold Spring Harb Perspect Med 2026. [PMID 42045064](https://pubmed.ncbi.nlm.nih.gov/42045064/)*

### The surgical era, and why it is worth remembering

Between Koch's discovery in 1882 and streptomycin in 1944 there was no drug that worked, and the treatment of TB was mechanical ([Mousavi-Sagharchi 2025](https://doi.org/10.1016/j.jiph.2024.102649)).

- **Sanatoria.** Hermann Brehmer, himself ill with TB, proposed sanatorium care based on rest, altitude and graded exercise in 1854, before the organism was known.
- **Collapse therapy.** Carlo Forlanini proposed artificial pneumothorax in 1882, the same year Koch identified the bacillus: deliberately collapsing the affected lung to close cavities. Thoracoplasty followed in 1885, apicolysis in 1891, paravertebral thoracoplasty in 1912. Plombage and cavernostomy were used in the same spirit.
- **Why collapse made sense.** Cavities are oxygen-rich and support rapid bacterial growth. Closing them removes that niche. The reasoning was sound even without a drug; the cost was an invasive operation, lifelong restrictive lung disease and a mortality of its own.

Two things carry forward. First, patients treated in that era are the reason post-TB lung disease was described long before it had a name. Second, the logic that a cavity is a privileged site for the bacillus is the same logic behind modern discussions of drug penetration into cavity walls.

### How the era after BPaLM is being prepared

This history does not stop at BPaLM. A 2026 review surveys the anti-TB agents in development between 2020 and 2025 ([Pan 2026](https://doi.org/10.1186/s43556-026-00610-5)). Several are next generations of the drugs already in use. TBAJ-876 is a new-generation diarylquinoline, the same class as bedaquiline, with stronger antimycobacterial activity and a possibly better safety profile; a phase I trial in healthy volunteers found favourable pharmacokinetics. Sudapyridine is likewise a bedaquiline derivative acting on ATP synthase and has entered late-stage clinical evaluation. TBI-166 is a structural analogue of clofazimine designed to keep the activity while reducing skin discolouration.

Another group aims at new targets. DprE1 inhibitors such as BTZ043, PBTZ169, TBA-7371 and OPC-167832 are active against both susceptible and multidrug-resistant strains, and BTZ043 is in phase II trials. Ganfeborole, a benzoxaborole, inhibits the leucyl-tRNA synthetase of *M. tuberculosis* and showed marked early bactericidal activity in a phase IIa trial in previously untreated, rifampicin-susceptible patients.

The review also states the barriers that slow this work: limited industrial investment, complex and costly formulation, and difficulty enrolling patients. The phase 2a trial of PBTZ169 was terminated because recruitment was too slow. The forty-year gap between rifampicin and bedaquiline was therefore not only a gap in scientific understanding.

## See it in practice

- The rule "never add a single drug to a failing regimen" comes straight from the streptomycin era.
- The 1948 British Medical Research Council streptomycin trial is often cited as the first modern randomised controlled trial. TB research still shapes how trials are run.
- Today's shortened regimens rest on decades of trials. Each new regimen is tested against the one before, usually in non-inferiority trials (Phase 12).

## Take it away

- Monotherapy breeds resistance. Combination therapy is the core rule of TB treatment.
- Rifampicin made 6-month treatment possible; rifampicin resistance defines the DR-TB pathway.
- Programmes (case finding, adherence support, supply chains) matter as much as drugs.
- The last 15 years changed diagnosis and DR-TB treatment more than the 40 years before.
- The next generation of drugs is already in clinical trials: derivatives of bedaquiline and clofazimine, and agents aimed at new targets such as DprE1 and leucyl-tRNA synthetase.

## Check yourself

```reveal
[
 {"q": "Why did early streptomycin-only treatment often fail after initial improvement?", "a": "Resistant mutants that exist by chance in a large bacterial population were selected. After a few months they replaced the susceptible bacteria."},
 {"q": "What made 6-month treatment possible?", "a": "Adding rifampicin and pyrazinamide, which kill slowly replicating and semi-dormant bacilli, to isoniazid-based regimens."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Monotherapy | Fine for a short time | Giving one effective drug, which selects resistant mutants |
| DOTS | Watching patients swallow pills | A five-part WHO strategy (commitment, diagnosis, drugs, observed treatment, monitoring) from the 1990s |
| Short-course treatment | Any short regimen | Rifampicin-based 6-month treatment for drug-susceptible TB, now also 4-month options |

## Further reading

- Daniel TM. The history of tuberculosis. *Respir Med* 2006. [PMID 16949809](https://pubmed.ncbi.nlm.nih.gov/16949809/) · [DOI](https://doi.org/10.1016/j.rmed.2006.08.006)
- Medical Research Council. Streptomycin treatment of pulmonary tuberculosis. *BMJ* 1948. [PMID 18890300](https://pubmed.ncbi.nlm.nih.gov/18890300/)
- Pan Z, et al. Recent advances in antituberculosis drugs and therapeutics: from mechanistic breakthroughs to clinical translation. *Mol Biomed* 2026. [PMID 42859361](https://pubmed.ncbi.nlm.nih.gov/42859361/) · [DOI](https://doi.org/10.1186/s43556-026-00610-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13653915/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Waller NJE, Rhee KY. From Empirical Discovery to Targeted Therapy: The Evolution of Tuberculosis Treatment. *Cold Spring Harb Perspect Med* 2026. [PMID 42045064](https://pubmed.ncbi.nlm.nih.gov/42045064/) · [DOI](https://doi.org/10.1101/cshperspect.a041821) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13224853/)
- Mousavi-Sagharchi SMA et al. Historical examination of tuberculosis; from ancient affliction to modern challenges. *J Infect Public Health* 2025. [PMID 39826381](https://pubmed.ncbi.nlm.nih.gov/39826381/) · [DOI](https://doi.org/10.1016/j.jiph.2024.102649)
