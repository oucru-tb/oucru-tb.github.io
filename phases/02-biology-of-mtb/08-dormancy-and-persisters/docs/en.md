# Dormancy and persisters

> Not dead, not dividing, and not visible on your culture plate.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Learn
**Prerequisites:** 02-07
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A patient finishes six months of fully supervised treatment, with negative cultures from month two. Two years later the disease returns, and sequencing shows the same strain. Nobody failed. Something survived. What was it doing all that time?

## The concept

"Dormancy" is one word used for several different states, and the differences matter.

| State | What it means | How you would detect it |
| --- | --- | --- |
| Actively replicating | Dividing, high metabolic activity | Grows on culture, killed by isoniazid |
| Slowly replicating | Dividing occasionally | Grows on culture, needs longer drug exposure |
| Non-replicating but metabolically active | Not dividing, still making RNA and ATP | May need resuscitation factors; tolerant to many drugs |
| Dormant or non-culturable | Deeply quiescent | Not seen on standard culture at all |

**The Wayne model** is the classic laboratory system. Gradually depleting oxygen in a gently stirred culture takes bacilli through two distinct stages of non-replicating persistence: a microaerophilic stage where turbidity rises without new colony-forming units, and an anaerobic stage below about 0.06% dissolved oxygen where even that stops. Drug susceptibility differs between the two stages, which is the point: the same organism is a different drug target depending on what it is doing.

**The DosR regulon.** Low, non-toxic concentrations of nitric oxide and limited oxygen together switch on a 48-gene regulon and reversibly shut down aerobic respiration and growth. Oxygen and nitric oxide compete at what is probably a heme-containing terminal oxidase, which senses both and signals the regulon. This is a direct physiological link between the immune response and bacterial quiescence: the macrophage's own nitric oxide helps put the bacterium to sleep rather than killing it.

**Heterogeneity, not a switch.** Time-lapse microscopy of single cells showed that replication and ribosomal activity vary between individual bacilli even in standard growth, and that stress amplifies this. In chronically infected mouse lungs there is a subpopulation of **non-growing but metabolically active** bacilli. That subpopulation is nearly absent in mice lacking interferon-gamma and is still present after isoniazid treatment. This is one possible explanation for relapse after treatment, but it has not been shown directly in humans.

**Invisible to culture.** In sputum from untreated patients, 80 to 99.99% of the bacilli that could be grown were detectable **only** when resuscitation-promoting factors were added. These cells are invisible to a standard colony count, and their proportion rises during chemotherapy.

```media
{"items": [{"kind": "image", "src": "media/persistence-resuscitation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13799164/", "title": "Bacterial programmes during non-replicating persistence and resuscitation", "note": "Hypoxia, nutrient limitation and nitric oxide activate regulators such as DosR. When conditions change, resuscitation-promoting factors help remodel the cell wall so that growth resumes. The authors caution that several of these mechanisms are not fully validated in humans.", "credit": "Zhang L et al., Antibiotics (Basel) 2026;15:1048, Figure 2. CC BY 4.0.", "w": 1400, "h": 808}]}
```

```order
{"prompt": "Put these in order, from the easiest to the hardest population to kill with isoniazid.", "items": ["Actively replicating bacilli", "Slowly replicating bacilli", "Non-replicating but metabolically active bacilli", "Deeply quiescent, resuscitation-dependent bacilli"]}
```

### Dormancy has an address: the biofilm

Most teaching about dormancy describes single bacilli slowing down. A 2026 review argues that an important part of the picture is bacilli living in **structured multicellular communities inside a self-produced extracellular matrix**, that is, biofilms.

The mechanism is physical as much as metabolic. The matrix restricts how much antibiotic reaches the cells inside it and shields them from immune effectors. Inside the aggregate, oxygen, nutrients and pH vary from the edge to the core, so one biofilm contains a spread of physiological states, and the slow-growing or non-replicating cells sit where the drug concentration is lowest. Tolerance here is not a mutation. It is position plus physiology.

Evidence from experiment and from clinical material supports biofilm-like communities inside TB lesions, and links this growth mode to chronicity, treatment failure and relapse.

What follows for therapy is a different kind of strategy: combinations and peptide-antibiotic approaches designed to disrupt the architecture itself, so that the drug reaches the cells, rather than only raising the dose of a drug that cannot get in.

*Source: Garcia LS et al. Biofilm Associated Persistence and Drug Tolerance in Mycobacteria Within Host Microenvironments. 2026. [PMID 41806111](https://pubmed.ncbi.nlm.nih.gov/41806111/)*

### Reactivation as a threshold, not an event

A recent framework proposes reading reactivation as the point where bacterial resuscitation potential exceeds local containment capacity, rather than as a single moment of bacterial "awakening" or a simple consequence of immunosuppression ([Zhang 2025](https://doi.org/10.3390/antibiotics15111048)).

**On the bacterial side**, resuscitation potential is built from metabolic remodelling, resuscitation-promoting factors, cell-wall turnover and metal acquisition.

**On the host side**, containment capacity depends on adaptive and innate immunity, immunometabolic control, cytokine networks, ageing, comorbid disease and epigenetic regulation.

**In between sits the lesion**, which is not uniform: hypoxia, necrosis, vascular dysfunction, fibrosis, extracellular-vesicle communication and crosstalk between cells all vary from one granuloma to the next in the same person.

Two cautions from the authors, which matter for how this is used:

- The balance they describe has **not been validated prospectively in humans** and there is **no numerical clinical cut-off**. It is a way of organising the evidence, not a test.
- The pathogen-, host- and lesion-directed approaches they discuss are **research priorities, not alternatives** to TB preventive treatment for eligible people or to antimicrobial treatment of TB disease.

Used that way, the framework explains something the two-state model cannot: why reactivation happens in one granuloma while the others in the same lung stay contained.

### Counting cell by cell: how many bacilli can still regrow

Colony counts say how many bacilli grew. They do not say whether the rest are dead. [Manina 2015](https://doi.org/10.1016/j.chom.2014.11.016) put a fluorescent reporter under a ribosomal RNA promoter and followed single bacilli under the microscope once good growth conditions returned.

| Condition | Result |
| --- | --- |
| Stationary-phase culture | Only 14% regrew |
| Mouse lung, acute infection | 75% regrew |
| Mouse lung, chronic infection | 5% regrew, after a longer lag |
| Mice lacking interferon-gamma | Nearly all regrew |

**After isoniazid in vitro**, 32% of bacilli lysed, 42% lost membrane integrity and 26% stayed intact. Of the original bacilli, only 0.3% regrew. About 2.1% did not grow but remained metabolically active, and 23.6% neither grew nor showed activity.

Two points follow. First, bacilli that were not growing but still active outnumbered those that regrew about sevenfold, so colony counts underestimate survivors. Second, most survivors came from cells that were **dividing** before the drug, because non-dividing cells were only about 4% of the population. The idea that every persister was already dormant is therefore not accurate.

These figures come from culture and mice. There is no equivalent measurement from human lung lesions.

### Tolerance has several mechanisms and may come before resistance

Not replicating is only one route to drug tolerance ([Datta 2024](https://doi.org/10.1111/febs.17142)).

- **Efflux pumps.** Efflux genes make up about 2.5% of the bacterial gene set. Inside macrophages these pumps become more active even in dividing bacilli. Inhibitors such as verapamil reduce tolerance in the laboratory and in mice but are not in clinical use for this.
- **Redox changes in the macrophage.** The acid phagolysosome produces groups of bacilli with different redox states. In experimental models chloroquine blocks this acidification and makes the bacteria more susceptible to drugs.
- **Cell wall permeability.** The mycolic acid layer slows drug entry.

A tolerant population survives longer under treatment, which gives resistance mutations more time to appear. Tolerance can therefore be a step before resistance. The host-directed approaches above are research directions, not treatment indications.

## See it in practice

- **Culture-negative does not mean bacteria-free.** A negative culture at month two is a good prognostic marker, not proof of sterilisation.
- **Drug tolerance is not drug resistance.** A tolerant population has no resistance mutation; it survives because of its physiological state. Sequencing will not show it.
- **Why regimens use several drugs.** Rifampicin and pyrazinamide retain activity against slowly replicating and acidic-environment populations that isoniazid does not reach.
- **Why bedaquiline matters.** Targeting ATP synthase hits bacilli that still need energy but are not dividing.

```reveal
[
 {"q": "A patient relapses with a genetically identical strain. Is this resistance?", "a": "Not necessarily. Relapse with a drug-susceptible identical strain usually reflects persistence of a tolerant subpopulation, not resistance. Check susceptibility, but do not assume failure of adherence."},
 {"q": "Why might colony counts in sputum underestimate the bacterial load?", "a": "Because a large fraction of viable bacilli require resuscitation-promoting factors to grow and do not form colonies on standard media."}
]
```

## Take it away

- Dormancy covers several states, from slow replication to non-culturable quiescence.
- The Wayne model shows two distinct non-replicating stages with different drug susceptibility.
- Nitric oxide and hypoxia jointly induce the DosR regulon and reversibly stop growth.
- Much of the viable population in sputum is invisible to standard culture and grows only with resuscitation factors.
- After isoniazid in vitro, bacilli that were not growing but still active outnumbered those able to regrow about sevenfold.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Dormancy | Dead bacteria | A set of non-replicating states, some still metabolically active |
| Tolerance | Resistance | Survival because of physiological state, with no resistance mutation |
| Rpf | A growth medium | Resuscitation-promoting factor, a secreted protein that restores growth of quiescent bacilli |

## Further reading

- Wayne LG, Hayes LG. An in vitro model for sequential study of shiftdown of Mycobacterium tuberculosis through two stages of nonreplicating persistence. *Infect Immun* 1996. [PMID 8675308](https://pubmed.ncbi.nlm.nih.gov/8675308/) · [DOI](https://doi.org/10.1128/iai.64.6.2062-2069.1996)
- Voskuil MI et al. Inhibition of respiration by nitric oxide induces a Mycobacterium tuberculosis dormancy program. *J Exp Med* 2003. [PMID 12953092](https://pubmed.ncbi.nlm.nih.gov/12953092/) · [DOI](https://doi.org/10.1084/jem.20030205)
- Manina G, Dhar N, McKinney JD. Stress and host immunity amplify Mycobacterium tuberculosis phenotypic heterogeneity and induce nongrowing metabolically active forms. *Cell Host Microbe* 2015. [PMID 25543231](https://pubmed.ncbi.nlm.nih.gov/25543231/) · [DOI](https://doi.org/10.1016/j.chom.2014.11.016)
- Mukamolova GV et al. Resuscitation-promoting factors reveal an occult population of tubercle bacilli in sputum. *Am J Respir Crit Care Med* 2010. [PMID 19875686](https://pubmed.ncbi.nlm.nih.gov/19875686/) · [DOI](https://doi.org/10.1164/rccm.200905-0661OC)
- Datta D et al. Actionable mechanisms of drug tolerance and resistance in Mycobacterium tuberculosis. *FEBS J* 2024. [PMID 38676952](https://pubmed.ncbi.nlm.nih.gov/38676952/) · [DOI](https://doi.org/10.1111/febs.17142)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Garcia LS et al. Biofilm Associated Persistence and Drug Tolerance in Mycobacteria Within Host Microenvironments. *APMIS* 2026. [PMID 41806111](https://pubmed.ncbi.nlm.nih.gov/41806111/) · [DOI](https://doi.org/10.1111/apm.70166) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12974664/)
- Zhang L et al. From Bacterial Persistence to Granuloma Failure: Mechanisms of LTBI Reactivation as a Framework for Tuberculosis Prevention and Treatment. *Antibiotics (Basel)* 2026. [PMID 43090087](https://pubmed.ncbi.nlm.nih.gov/43090087/) · [DOI](https://doi.org/10.3390/antibiotics15111048) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13799164/)
