# From screen to lead compound

> Why almost every compound that kills the bacterium in a dish never becomes a drug.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 08-05
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A screen identifies a compound that kills *M. tuberculosis*. It is almost never a drug. It may be insoluble, toxic, cleared from the blood in minutes, unable to reach a granuloma, or chemically unstable.

Turning a hit into a lead is a chemistry problem, and the main tool for it is redesigning the molecule's backbone.

## The concept

### From hit to lead

| Stage | What it means |
| --- | --- |
| Hit | A compound with measurable activity in a screen |
| Lead | A compound with activity plus acceptable properties, worth optimising |
| Candidate | A molecule ready for formal preclinical development |

Most of the work between hit and candidate is improving everything other than potency: absorption, half-life, tissue penetration, toxicity, and whether resistance arises easily.

### Scaffold hopping

The central medicinal chemistry tool in this phase is **scaffold hopping**: modifying the molecular backbone of an active compound to produce an entirely new chemotype ([Kovar 2025](https://doi.org/10.1021/acs.jmedchem.5c01100)).

The principle behind it is that **structurally distinct compounds can keep the same activity and affinity for a target if they preserve the key ligand-target interactions** of the original molecule. What matters is the pattern of contacts with the protein, not the skeleton that holds them in place.

Four degrees of modification are recognised:

| Degree | What changes |
| --- | --- |
| Heterocyclic replacement | Substituting, adding or removing heteroatoms, or swapping one heterocycle for a similar one. The simplest form, common in structure-activity studies, with a relatively high success rate |
| Pseudoring structures | Ring-opening and ring-closing |
| Peptidomimetics and pseudopeptides | Replacing a peptide with a non-peptide that presents the same groups |
| Topology and shape-based overhauls | Rebuilding the molecular shape entirely |

Heterocyclic replacement retains the spatial arrangement of the original, which is why it succeeds most often. The later degrees change more and risk more.

### Why a chemist would want to change the backbone

The review lists what scaffold hopping has delivered in tuberculosis ([Kovar 2025](https://doi.org/10.1021/acs.jmedchem.5c01100)):

- **Improved pharmacokinetics**, so the drug lasts long enough at the right concentration.
- **Enhanced efficacy.**
- **Reduced toxicity.**
- **Resistance circumvention**, because a different chemotype binding the same pocket may not be affected by the mutation that defeated the first.

That last point is worth dwelling on. Resistance is not only a property of the target; it is a property of the specific interaction between a compound and that target. A new scaffold making different contacts can remain active against a resistant strain.

The review also notes that resistance can emerge through mechanisms unrelated to direct drug exposure, such as cross-resistance or intrinsic bacterial adaptability, so compounds can lose effectiveness even against agents not yet widely used.

### Where it has been applied

Successful case studies in tuberculosis have targeted **energy metabolism, cell wall synthesis, proteasome function and respiratory processes** ([Kovar 2025](https://doi.org/10.1021/acs.jmedchem.5c01100)), which are the pathways of lesson 08-05 seen from the chemistry side.

Both traditional medicinal chemistry and **in silico** methods are used, the computational route searching large libraries for molecules that present the same interaction pattern on a different skeleton.

```media
{"items": [{"kind": "image", "src": "media/scaffold-hop-q203.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12557394/", "title": "Scaffold hopping from Q203 (telacebec) to TB47 and ND-1543", "note": "The part in red is the scaffold being swapped; the rest of Q203 and TB47 is almost unchanged. The right-hand box shows that TB47 keeps the key hydrogen bond with QcrB. Both new compounds have a higher MIC than Q203, so a new scaffold does not automatically mean a more potent drug.", "credit": "Kovar O et al., J Med Chem 2025;68:20903-20929, Figure 2. CC BY 4.0.", "w": 1400, "h": 542}]}
```

### What a tuberculosis compound must do that others need not

- **Penetrate the envelope**, or act outside it.
- **Reach the bacterium inside a granuloma**, including in necrotic, poorly vascularised tissue.
- **Act on slowly replicating or non-replicating bacteria**, which most antibacterial screens do not select for.
- **Combine safely** with the other drugs of a regimen, since tuberculosis is never treated with one drug.
- **Tolerate months of dosing**, so a toxicity acceptable in a five-day course may not be acceptable here.

## See it in practice

A compound shows excellent activity against *M. tuberculosis* in broth but no effect in an infected macrophage model.

The likely explanations are a failure to enter the host cell or to reach the compartment where the bacteria sit, inactivation inside the cell, or a target that is not essential under intracellular conditions (lesson 08-01). Chemistry can address the first two, by scaffold hopping toward a molecule with the physicochemical properties needed for cell entry. If the target is not essential inside the host, no chemistry will fix it.

## Take it away

- A hit becomes a lead by improving everything other than potency: absorption, half-life, penetration, toxicity and resistance liability.
- Scaffold hopping rebuilds a molecule's backbone while preserving the key ligand-target interactions, producing a new chemotype with the same activity.
- The four degrees run from heterocyclic replacement, the simplest and most successful, to complete topology overhauls.
- It has delivered better pharmacokinetics, higher efficacy, lower toxicity and circumvention of resistance in tuberculosis programmes.
- A tuberculosis compound must also cross the envelope, reach the granuloma, act on slow-growing bacteria and tolerate months of dosing in combination.

## Check yourself

```quiz
[
 {"q": "What is the principle behind scaffold hopping?", "options": ["Any change to a molecule improves it", "Structurally distinct compounds can keep activity for the same target if they preserve the key ligand-target interactions", "Larger molecules bind better", "Changing the backbone always reduces toxicity"], "answer": 1, "explain": "What matters is the pattern of contacts with the protein, not the skeleton holding them in place."},
 {"q": "Which degree of scaffold hopping has the highest success rate, and why?", "options": ["Topology overhaul, because it changes the most", "Heterocyclic replacement, because it retains the spatial arrangement of the original", "Peptidomimetics, because peptides bind well", "All are equally successful"], "answer": 1, "explain": "The later degrees change more of the molecule and carry more risk."},
 {"q": "How can a new scaffold circumvent resistance to the original compound?", "options": ["It binds a different target", "Resistance is a property of the specific compound-target interaction, so different contacts may be unaffected by the mutation", "It is given at a higher dose", "It is not metabolised"], "answer": 1, "explain": "The compound still binds the same pocket, but through contacts the mutation does not disrupt."},
 {"q": "A compound works in broth but not in infected macrophages. Which explanation can chemistry not fix?", "options": ["Failure to enter the host cell", "Inactivation inside the cell", "The target is not essential under intracellular conditions", "Poor solubility"], "answer": 2, "explain": "Entry and stability are physicochemical problems; a target that is dispensable in the host is not."}
]
```

## Key terms

```flashcards
[
 {"front": "Hit and lead", "back": "A hit has measurable activity in a screen; a lead has activity plus acceptable properties and is worth optimising."},
 {"front": "Scaffold hopping", "back": "Modifying a compound's molecular backbone to make a new chemotype, keeping activity by preserving the key ligand-target interactions."},
 {"front": "Heterocyclic replacement", "back": "The simplest degree of scaffold hopping: swapping heteroatoms or similar heterocycles while keeping the spatial arrangement. The highest success rate."},
 {"front": "Resistance circumvention", "back": "A new chemotype binding the same pocket through different contacts may remain active against a strain resistant to the original compound."},
 {"front": "Tuberculosis-specific requirements", "back": "Crossing the envelope, reaching the granuloma, acting on slow-growing bacteria, combining safely, and tolerating months of dosing."}
]
```

## Further reading

- Kovar O et al. Scaffold Hopping in Tuberculosis Drug Discovery: Principles, Applications, and Case Studies. *J Med Chem* 2025. [PMID 41055946](https://pubmed.ncbi.nlm.nih.gov/41055946/) · [DOI](https://doi.org/10.1021/acs.jmedchem.5c01100)
