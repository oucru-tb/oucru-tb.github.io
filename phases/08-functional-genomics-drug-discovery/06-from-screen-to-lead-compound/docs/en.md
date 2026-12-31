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

### The funnel, with real numbers

The clearest way to understand the path from screen to lead is to watch how many compounds survive each step. A screen aimed at the trehalose recycling pathway of Mtb shows every step ([Vande Voorde et al 2026](https://doi.org/10.3390/antibiotics15080743)).

The selection was designed so that the pathway of interest became a condition of survival: bacteria were grown in minimal medium with trehalose as the only carbon source, so only a compound that blocks trehalose uptake can stop growth. The readout was reduction of resazurin, which changes colour while cells are still metabolically active.

| Step | Compounds left |
| --- | --- |
| Primary screen in *M. smegmatis* | 50,000 |
| More than 50 percent growth inhibition | 168, a hit rate of 0.34 percent |
| Still selective after counter-screening against glucose and rich medium | 57 |
| Reordered and confirmed in *M. smegmatis* | 39 |
| Confirmed in Mtb | 23 |
| Not toxic to human cells | 13 |
| Both potent, with 50 percent inhibitory concentration 3 to 10 micromolar, and non-toxic | 6 |
| More than 1 log10 reduction in intracellular burden when used alone | 9 |

Note the **counter-screen** at the third step. Any compound that inhibited growth in every medium was dropped, because that is a general poison and not an inhibitor of the pathway of interest. Without this step, the hit list would consist mostly of cytotoxic compounds.

Another confirmation step is worth learning from. The authors compared wild type, a transposon knockout of the LpqY-SugABC transporter, and a complemented strain. Losing the transporter made the bacteria die faster under isoniazid, rifampicin and bedaquiline, but not under moxifloxacin. That is genetic evidence that the pathway really is tied to drug tolerance, and the reason to keep pursuing the compounds found.

Even so, 6 compounds that are potent and non-toxic in vitro are still a long way from a drug. They have no pharmacokinetic data, no animal testing, and micromolar potency is far too weak for a lead compound.

## See it in practice

A compound shows excellent activity against *M. tuberculosis* in broth but no effect in an infected macrophage model.

The likely explanations are a failure to enter the host cell or to reach the compartment where the bacteria sit, inactivation inside the cell, or a target that is not essential under intracellular conditions (lesson 08-01). Chemistry can address the first two, by scaffold hopping toward a molecule with the physicochemical properties needed for cell entry. If the target is not essential inside the host, no chemistry will fix it.

## Take it away

- A hit becomes a lead by improving everything other than potency: absorption, half-life, penetration, toxicity and resistance liability.
- Scaffold hopping rebuilds a molecule's backbone while preserving the key ligand-target interactions, producing a new chemotype with the same activity.
- The four degrees run from heterocyclic replacement, the simplest and most successful, to complete topology overhauls.
- It has delivered better pharmacokinetics, higher efficacy, lower toxicity and circumvention of resistance in tuberculosis programmes.
- A tuberculosis compound must also cross the envelope, reach the granuloma, act on slow-growing bacteria and tolerate months of dosing in combination.
- A screen of 50,000 compounds left 23 confirmed in Mtb, and 6 that were both potent and non-toxic to human cells.
- The counter-screen in another medium is what removes general cytotoxins; without it the hit list is close to useless.

## Check yourself

```quiz
[
 {"q": "What is the principle behind scaffold hopping?", "options": ["Any change made to a molecule increases its activity", "A new scaffold stays active if key target contacts are kept", "The larger a molecule is, the more tightly it will bind", "Changing the backbone always makes a drug less toxic"], "answer": 1, "explain": "What matters is the pattern of contacts with the protein, not the skeleton holding them in place."},
 {"q": "Which degree of scaffold hopping has the highest success rate, and why?", "options": ["Topology overhaul, as the new molecule differs most", "Heterocyclic replacement, as the 3D shape is retained", "Peptidomimetics, as peptides always bind targets well", "All are equal, as only the target affects activity"], "answer": 1, "explain": "The later degrees change more of the molecule and carry more risk."},
 {"q": "How can a new scaffold circumvent resistance to the original compound?", "options": ["It binds a target quite different from the original", "It contacts the target at points left unmutated", "It is given at a much higher dose than the original", "The patient's body cannot metabolise the new scaffold"], "answer": 1, "explain": "The compound still binds the same pocket, but through contacts the mutation does not disrupt."},
 {"q": "A compound works in broth but not in infected macrophages. Which explanation can chemistry not fix?", "options": ["The compound cannot enter the host cell", "The compound is inactivated inside the cell", "The target is not essential inside the cell", "The compound dissolves poorly in water"], "answer": 2, "explain": "Entry and stability are physicochemical problems; a target that is dispensable in the host is not."}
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
- Vande Voorde R et al. A trehalose-based phenotypic screen identifies candidate inhibitors of Mycobacterium tuberculosis recycling pathway. *Antibiotics (Basel)* 2026. [PMID 42650667](https://pubmed.ncbi.nlm.nih.gov/42650667/) · [DOI](https://doi.org/10.3390/antibiotics15080743) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13509902/)
