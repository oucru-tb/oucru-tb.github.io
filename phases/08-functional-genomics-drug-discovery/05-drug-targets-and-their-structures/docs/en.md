# Drug targets and their structures

> Which of the essential proteins has a pocket a molecule can actually bind.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 08-02
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Lesson 08-01 narrowed four thousand genes to a few hundred essential ones. Lesson 08-02 ranked them by vulnerability and lesson 08-03 warned that redundancy can make a perfect inhibitor useless.

What remains is a structural question: of the genes that survive those filters, which encode a protein that a small molecule can actually bind?

## The concept

### What makes a protein druggable

A drug has to reach the target and bind it tightly enough to matter. In practice that means:

- **A defined binding pocket**, usually an enzyme active site or a cofactor site, rather than a flat protein surface.
- **A target the compound can reach**, which in this organism means crossing a famously impermeable envelope, unless the target is outside the cytoplasm.
- **No close human homologue**, or at least a pocket different enough to avoid inhibiting the human counterpart.
- **No redundancy** covering the same step.

The envelope point explains a repeated pattern in tuberculosis drug discovery. A target such as **DprE1** is attractive partly because drugs acting on it **disrupt cell wall integrity without having to enter the cytoplasm** ([Zhang 2025](https://doi.org/10.3389/fmicb.2025.1637254)). Avoiding the permeability barrier is itself a design advantage.

### Where the existing drugs bind

Knowing the binding site explains the resistance mutations of phase 05 directly ([Zhang 2025](https://doi.org/10.3389/fmicb.2025.1637254)):

| Drug | Target | Binding site | Key residues |
| --- | --- | --- | --- |
| Isoniazid | InhA | NADH-binding site and the isoniazid adduct | Ser94, Tyr158, Ile21 |
| Rifampicin | RpoB | Rifampicin pocket in RNA polymerase | Ser531, His526, Asp516 |
| Ethambutol | EmbB | Arabinosyl transferase active site | Met306 |
| Fluoroquinolones | GyrA | Quinolone resistance-determining region | — |

The RpoB residues are the ones a TB-Profiler report names most often (lesson 05-10). They are not arbitrary positions: they line the pocket the drug sits in, which is why changing them abolishes binding while leaving the enzyme functional.

### The main target pathways

The reviews group current and emerging targets into a small number of processes ([Zhang 2025](https://doi.org/10.3389/fmicb.2025.1637254), [Zhang 2024](https://doi.org/10.3389/fmed.2024.1455715)):

| Pathway | Examples |
| --- | --- |
| Cell wall synthesis | DprE1, MmpL3, InhA, KasA, EmbB |
| Nucleic acid replication and transcription | RNA polymerase, DNA gyrase, thymidylate kinase |
| Energy metabolism | ATP synthase, the cytochrome bc1/aa3 complex |
| Other | Chorismate mutase, HGPRT, and host ferroptosis-related proteins |

**MmpL3** is a transmembrane transporter carrying mycolic acid precursors from the cytoplasm to the cell wall; losing its function disrupts cell wall synthesis and stops growth.

**Energy metabolism** is the pathway bedaquiline exploits, by inhibiting ATP synthase (lesson 05-06). That it works at all answers a question the redundancy argument raises: this step is not redundant.

Peptidoglycan modification is a newer line, with the reviews suggesting that inhibiting the enzymes responsible could contribute to **shortening treatment**, which is the goal that matters most.

```media
{"items": [{"kind": "image", "src": "media/cell-wall-drug-targets.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11533868/", "title": "Targets in cell wall synthesis and the compounds that inhibit them", "note": "Targets are in black, inhibitors in red. Find InhA, MmpL3 and DprE1 from the table above. Isoniazid and ethambutol are first-line drugs; many of the others are still investigational.", "credit": "Zhang X et al., Front Med (Lausanne) 2024;11:1455715, Figure 1. CC BY 4.0.", "w": 767, "h": 535}]}
```

### Beyond conventional small molecules

The same reviews cover three other strategies: **antimicrobial peptides**, **host-directed therapies** (lesson 08-10), and **nanoparticle-based drug delivery**. Delivery is worth noting as a separate problem from target choice. A compound that binds its target perfectly but cannot reach the bacterium inside a granuloma has not solved the clinical problem.

### Reading a target paper

1. Which pathway, and is it already drugged? A new inhibitor of a validated target is a different proposition from a new target.
2. Is it essential, and under which conditions (lesson 08-01)?
3. Is it vulnerable to partial inhibition (lesson 08-02)?
4. Is it redundant (lesson 08-03)?
5. Is there a structure, and a pocket?
6. Can the compound reach it?

### What a real binding pocket looks like

Asking whether a protein has a binding pocket sounds simple, but real structures are more complicated. An analysis of 21 crystal structures of the **cytochrome P450 CYP125** family shows this ([Masinga et al 2025](https://doi.org/10.3390/ijms26178531)). CYP125A1 works in Mtb cholesterol metabolism, and cholesterol is an important carbon source for the bacterium inside macrophages, so the enzyme has long been treated as a target.

Of the 21 structures, 71 percent are in the closed conformation, that is with a ligand bound alongside the heme, and the rest are open with heme only.

**The shape of the cavity decides what counts as a substrate.** The active site cavity of CYP125A1 is shaped like a letter box, lined with hydrophobic residues, then narrows into a funnel toward the heme. Because of that shape, cholesterol and cholest-4-en-3-one are substrates, since their long alkyl side chain reaches down the narrow funnel to the heme iron, while androstenedione is not, because it lacks that chain.

**The cavity shrinks when a ligand binds.** Average surface area falls by about 69 square angstroms and volume by about 82 cubic angstroms from the open to the closed form. This is the opposite of human drug-metabolising P450 enzymes: CYP3A4 expands greatly on binding ketoconazole or erythromycin. That difference is the basis for designing an inhibitor that binds the bacterial enzyme and not its human counterpart.

**Flexibility is a parameter too.** The root-mean-square difference across 19 CYP125A1 structures is about 0.6 angstroms, so the enzyme is fairly rigid compared with some other P450s such as CYP102A1 at 4.4 angstroms. A rigid target is easier to design against than one that changes shape with every ligand.

What to take away when reading a paper about a target: the question does not stop at whether a structure exists, but what that structure says about the shape of the cavity, how much it moves on binding, and how different it is from the human counterpart.

## See it in practice

A paper proposes a new enzyme as a drug target because knocking it out kills the bacterium in culture.

That establishes essentiality under one condition and nothing else. The questions remaining are whether partial inhibition is enough, whether a parallel route exists under host conditions, whether the protein has a bindable pocket, and whether a compound can cross the envelope to reach it. Knockout lethality is the first of six filters, not a conclusion.

## Take it away

- Druggability needs a defined binding pocket, reachability, no close human homologue, and no redundant alternative route.
- DprE1 is attractive partly because drugs acting on it work without entering the cytoplasm, avoiding the permeability barrier.
- The resistance mutations of phase 05 are positions lining the drug's binding pocket: Ser531, His526 and Asp516 in RpoB, Ser94 and Tyr158 in InhA, Met306 in EmbB.
- Current targets cluster in cell wall synthesis, nucleic acid replication and transcription, and energy metabolism.
- Antimicrobial peptides, host-directed therapy and nanoparticle delivery are the main strategies beyond conventional small molecules.
- The shape of the active site cavity decides what is a substrate: the letter-box cavity of CYP125A1 narrowing into a funnel admits only molecules with a long side chain.
- The CYP125A1 cavity shrinks on ligand binding, the opposite of human drug-metabolising P450 enzymes, which is a basis for selective inhibitor design.

## Check yourself

```quiz
[
 {"q": "Why is DprE1 attractive as a drug target beyond its essentiality?", "options": ["It has no human homologue, so its inhibitors are never toxic", "Drugs can act on it without having to enter the cytoplasm", "It is the most abundant protein, so drugs bind it easily", "It lies outside the bacterium, free in the infected tissue"], "answer": 1, "explain": "The impermeable envelope is a recurring obstacle in tuberculosis drug discovery."},
 {"q": "Why are Ser531, His526 and Asp516 the common rifampicin resistance positions?", "options": ["They are mutation hotspots that formed purely by chance", "They line the rifampicin pocket, and the enzyme still works", "They lie outside the gene, so changes there do no harm", "They control the pump that removes rifampicin from the cell"], "answer": 1, "explain": "A mutation that abolished enzyme function would kill the bacterium, so the viable ones are those that spare it."},
 {"q": "Which pathway does bedaquiline exploit, and what does its success show?", "options": ["Cell wall synthesis; that drugs can cross the envelope", "Energy metabolism; that this step has no backup", "Nucleic acid replication; that gyrase is essential", "Protein synthesis; that the ribosome is vulnerable"], "answer": 1, "explain": "Redundancy is the reason many fully inhibited targets have no effect, so a drug that works tells you the step has no alternative. Bedaquiline inhibits ATP synthase."},
 {"q": "A knockout kills the bacterium in culture. What has this established?", "options": ["That the protein is a good target for a new drug", "That the gene is essential under one condition only", "That resistance to drugs against it cannot arise", "That a compound inhibiting it will work in patients"], "answer": 1, "explain": "Knockout lethality is the first of six filters, not a conclusion. Vulnerability, redundancy, a binding pocket and reachability all remain to be checked."}
]
```

## Key terms

```flashcards
[
 {"front": "Druggability", "back": "Whether a protein has a pocket a small molecule can bind, is reachable by that molecule, lacks a close human homologue, and has no redundant alternative."},
 {"front": "DprE1", "back": "An enzyme in arabinogalactan precursor synthesis. Attractive as a target partly because drugs acting on it do not need to enter the cytoplasm."},
 {"front": "MmpL3", "back": "A transmembrane transporter carrying mycolic acid precursors to the cell wall. Loss of function disrupts cell wall synthesis and stops growth."},
 {"front": "Binding pocket residues", "back": "The amino acids lining the site where a drug sits. Changing them abolishes binding while leaving the enzyme functional, which is why they are the common resistance positions."},
 {"front": "Delivery", "back": "Getting the compound to the bacterium, including inside a granuloma. A separate problem from target choice, addressed by approaches such as nanoparticle carriers."}
]
```

## Further reading

- Zhang Y et al. Progress of anti-tuberculosis drug targets and novel therapeutic strategies. *Front Microbiol* 2025. [PMID 40980328](https://pubmed.ncbi.nlm.nih.gov/40980328/) · [DOI](https://doi.org/10.3389/fmicb.2025.1637254)
- Zhang X et al. The progress of Mycobacterium tuberculosis drug targets. *Front Med (Lausanne)* 2024. [PMID 39497852](https://pubmed.ncbi.nlm.nih.gov/39497852/) · [DOI](https://doi.org/10.3389/fmed.2024.1455715)
- Masinga N, Nelson DR, Syed K. Structure-function analysis of Mycobacterium tuberculosis drug target cytochrome P450 125 (CYP125) enzyme family. *Int J Mol Sci* 2025. [PMID 40943450](https://pubmed.ncbi.nlm.nih.gov/40943450/) · [DOI](https://doi.org/10.3390/ijms26178531) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12429392/)
