# CRISPR screens in macrophages

> The screen is only as good as the selection. The library is the easy part.

**Phase:** 10 Host-pathogen interaction
**Type:** Genome
**Prerequisites:** 10-03
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

TnSeq asks which bacterial genes matter. The mirror question is which **host** genes matter, and until recently there was no equivalent tool. You could knock out one gene in a mouse and wait a year, or you could test candidates one at a time in cells.

CRISPR screening does to the host genome what TnSeq does to the bacterial one.

## The concept

### How a pooled screen works

A library of guide RNAs, typically several per gene across the whole genome, is delivered to macrophages expressing Cas9. Each cell loses one gene. The pool is infected, a selection is applied, and the guides in the surviving or sorted cells are sequenced. Guides enriched or depleted point to host genes that help or hinder the bacterium.

The hard part is not the library. It is the **selection**: you must turn the biology you care about into something that separates cells physically.

| Selection | What it finds |
| --- | --- |
| Cell survival after infection | Host genes controlling infection-induced death |
| Sorting on a fluorescent reporter bacterium | Genes affecting bacterial burden per cell |
| Sorting on a phagosome damage reporter, such as galectin recruitment | Genes maintaining or repairing membrane integrity |
| Sorting on a bacterial stress reporter | Genes that impose a particular stress on Mtb |

```media
{"items": [{"kind": "image", "src": "media/crispr-macrophage-screen.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11784855/", "title": "A genome-wide CRISPR screen in macrophages infected with M. tuberculosis", "note": "Read left to right: guide library into THP-1 cells, differentiation into macrophages, infection, staining for a reporter, then sorting on the signal. The last step is the selection. The blue population is sequenced and compared with the orange one.", "credit": "Jani C et al., Sci Adv 2025;11:eadr6166, Figure 2. CC BY-NC 4.0. Panel A only, cropped.", "w": 785, "h": 157}]}
```

### Two results worth knowing

**Phagosome membrane integrity.** Jani and colleagues used a genome-wide CRISPR screen to find host factors needed to repair Mtb-damaged phagosomal membranes. **VPS18**, a component of the HOPS and CORVET trafficking complexes, was among the top hits. It colocalised with Mtb shortly after infection; VPS18-knockout macrophages showed more phagosomal damage without impaired autophagy; Mtb grew better in them; and, strikingly, **pyrazinamide was less effective** in those cells. A host gene that changes how well a first-line drug works is a direct bridge from cell biology to treatment.

**A screen that reads bacterial state, not bacterial number.** Kalam and colleagues engineered a multi-fluorescent Mtb strain reporting survival, active replication, and stressed non-replicating states, then ran a genome-wide CRISPR screen for host factors that shift Mtb between these phenotypes. Prioritising **MMGT1**, they found that MMGT1-deficient macrophages pushed Mtb towards persistence, upregulated lipid metabolism genes and accumulated **lipid droplets**. Blocking triacylglycerol synthesis reduced both droplet formation and persistence, and an orphan G protein-coupled receptor, **GPR156**, drove droplet accumulation in the knockout cells.

Notice the design choice: the screen selected on bacterial **phenotype**, not on bacterial count. That is how you find genes that change what the bacterium is doing rather than how much of it there is, and it connects directly to the dormancy and persistence biology in lesson 02-08.

```match
{"prompt": "Match the screen selection to the question it answers", "pairs": [["Sort on galectin recruitment", "Which host genes maintain phagosome membrane integrity"], ["Sort on a replication reporter in Mtb", "Which host genes push Mtb into persistence"], ["Select surviving cells", "Which host genes control infection-induced cell death"], ["Sort on total bacterial fluorescence", "Which host genes change bacterial burden per cell"]]}
```

### When the selection is a cytokine, not life or death

The three examples above sort cells by what the bacterium is doing. A recent screen sorted instead on **the macrophage's own inflammatory response**, and shows how the selection decides which question gets answered ([Roberts et al 2026](https://doi.org/10.1016/j.isci.2026.118353)).

The authors put a genome-wide knockout library targeting about 20,000 genes into Cas9-expressing mouse macrophages, infected them with Mtb, and 24 hours later stained intracellularly for two central early mediators, TNF and iNOS. Cells were sorted into two populations, TNF positive iNOS negative and TNF positive iNOS positive, regardless of whether an individual cell was infected.

The result was 295 genes altering sorting into the first population and 184 into the second. The lists contained known components of Toll-like receptor and NOD2 signalling and *Tnf* itself, so the method caught what it should. The most strongly enriched gene set was unexpected: 19 genes encoding components of mitochondrial respiratory chain complex I, suggesting mitochondrial function is needed for full TNF production during Mtb infection.

The main mechanistic finding runs against the familiar intuition. Type I interferon signalling has long been seen as harmful in TB, but at this early stage, loss of *Ifnar1* or *Ifnar2* reduced TNF production, so type I interferon signalling **increases** the early antibacterial response. The transcription factor IRF2 does the opposite: it restrains these responses.

There are two methodological lessons here.

First, **the selection decides the question**. A survival screen answers a question about cell death; a cytokine screen answers a question about inflammatory regulation. Neither answers for the other.

Second, the authors themselves flag a limit readers easily miss: the two sorted populations are not independent. A gene that restrains iNOS without affecting TNF will enrich cells in the TNF positive iNOS positive gate and therefore deplete them from the TNF positive iNOS negative gate, even though it is not a TNF regulator. The two lists must be read together, and every hit still needs individual validation. Comparison with an earlier screen in LPS-stimulated dendritic cells also showed most genes did not overlap, reflecting the different cell type and stimulus.

## See it in practice

- **The screen is only as good as the selection.** Most failed screens had a selection that did not separate the phenotype cleanly.
- **Validate individually.** A hit is a guide enrichment. The evidence is an independent knockout, ideally with complementation.
- **Watch for essential genes.** Cells that lose a gene needed for their own survival drop out regardless of infection, producing false hits.
- **Cell line, not patient.** Screens are usually done in immortalised or iPSC-derived macrophages, whose behaviour differs from primary human cells, let alone from a lesion.
- **Ask whether the hit changes drug effect.** The VPS18 result shows this is a question worth asking of every host-factor hit.

## Take it away

- CRISPR screens do for the host genome what TnSeq does for the bacterial one, testing all genes in one pooled experiment.
- The selection step, not the library, determines what a screen can find.
- VPS18 was identified as required for repairing Mtb-damaged phagosomal membranes, and its loss made pyrazinamide less effective.
- Screening on bacterial phenotype rather than number identified MMGT1, whose loss drove lipid droplet accumulation via GPR156 and pushed Mtb towards persistence.
- Hits require individual validation, and essential host genes are a common source of artefacts.
- A screen sorted on TNF and iNOS showed type I interferon signalling increases the early antibacterial response, while IRF2 restrains it.
- When sorting on two markers at once, the two hit lists are not independent and must be read together.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Pooled screen | Testing every gene | One mixed population in which each cell lacks a different gene, read out by guide sequencing |
| Selection | The experiment | The step that physically separates cells by phenotype; it defines what the screen can detect |
| Hit | A gene that matters | A guide enrichment or depletion that has passed a statistical threshold and still needs validation |

## Further reading

- Jani C et al. VPS18 contributes to phagosome membrane integrity in Mycobacterium tuberculosis-infected macrophages. *Sci Adv* 2025. [PMID 39888996](https://pubmed.ncbi.nlm.nih.gov/39888996/) · [DOI](https://doi.org/10.1126/sciadv.adr6166)
- Kalam H et al. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Sassetti CM, Rubin EJ. Genetic requirements for mycobacterial survival during infection. *Proc Natl Acad Sci U S A* 2003. [PMID 14569030](https://pubmed.ncbi.nlm.nih.gov/14569030/) · [DOI](https://doi.org/10.1073/pnas.2134250100)
- Roberts AW et al. Genome-wide screen in Mycobacterium tuberculosis infected macrophages reveals innate regulation of antibacterial mediators by IRF2. *iScience* 2026. [PMID 43225500](https://pubmed.ncbi.nlm.nih.gov/43225500/) · [DOI](https://doi.org/10.1016/j.isci.2026.118353) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13890525/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Srivastava K, Pandit B. Genome-wide CRISPR screens and their applications in infectious disease. *Front Genome Ed* 2023. [PMID 37794981](https://pubmed.ncbi.nlm.nih.gov/37794981/) · [DOI](https://doi.org/10.3389/fgeed.2023.1243731) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10546192/)
- Li J et al. Host-directed therapeutic targets in macrophages and their ligands against mycobacteria tuberculosis. *Infect Immun* 2025. [PMID 40853278](https://pubmed.ncbi.nlm.nih.gov/40853278/) · [DOI](https://doi.org/10.1128/iai.00063-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12519779/)
