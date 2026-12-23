# Virulence factors: ESX-1 and PDIM

> One deleted region made BCG safe, and gave us a diagnostic test as a bonus.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Learn
**Prerequisites:** 02-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

BCG is *M. bovis* that someone passaged 230 times until it stopped causing disease. What exactly did it lose? The answer turned out to be one short stretch of DNA, and that answer rewrote how we think about mycobacterial virulence.

## The concept

### ESX-1 and the RD1 region

**RD1** is a region of difference, about 9.5 kilobases, present in virulent MTBC members and absent from BCG and from *M. microti*. It encodes part of **ESX-1**, a type VII secretion system, and two famous secreted proteins, **ESAT-6** and **CFP-10**.

The decisive experiment was a knock-in rather than a knock-out: putting RD1 back into BCG and into *M. microti*. The result was a change in colony morphology towards that of virulent bacilli, localisation of three RD1-encoded proteins in the cell wall, ESAT-6 and CFP-10 in culture supernatant, more vigorous growth in immunodeficient mice with splenomegaly and granuloma formation, and partial reversal of attenuation in immunocompetent mice. Knocking in five other RD loci did nothing. One region, most of the attenuation.

What ESX-1 does for the bacterium: it damages the phagosomal membrane, allowing contact with the cytosol, which drives inflammation, cell death and spread to new cells.

**This also explains a diagnostic test.** IGRA uses ESAT-6 and CFP-10 as antigens. BCG lacks RD1, so BCG vaccination does not cause a positive IGRA. Most NTM lack it too, with exceptions including *M. kansasii*, *M. marinum* and *M. szulgai*.

### PDIM

**Phthiocerol dimycocerosate (PDIM)** is a surface lipid. The very first genetic screen in *M. tuberculosis* found genes for PDIM biosynthesis and transport among those required for survival in mice. Later work showed PDIM levels correlate directly with the ability to escape the phagosome and to induce host cell necrosis and macroautophagy, so the bacterium gets out of the cell and spreads.

A practical warning: **PDIM is lost readily on laboratory passage.** A PDIM-negative subculture behaves differently in infection models. Laboratories that work with virulent strains check PDIM status, because an unexplained loss of virulence is often this.

```match
{"prompt": "Match each factor to what it does.", "pairs": [["ESX-1 / RD1", "Damages the phagosomal membrane; absent from BCG"], ["ESAT-6 and CFP-10", "Secreted antigens used in IGRA"], ["PDIM", "Surface lipid enabling phagosomal escape and host cell exit"], ["Loss of RD1", "A main reason BCG is attenuated"], ["Loss of PDIM on passage", "A common cause of unexplained loss of virulence in the laboratory"]]}
```

### How ESX-1 and PDIM actually damage the phagosome, and how the cell fights back

A 2025 review sets out the mechanism in more detail than this lesson has so far.

**PDIM works partly through its shape.** This hydrophobic lipid adopts a **conical shape**, and that geometry promotes phagocytosis of the bacillus. A virulence factor here is not only a toxin or an enzyme; a physical property of a molecule is itself a mechanism.

**ESX-1 and PDIM damage the phagosomal membrane together.** The type VII secretion effector EsxA, better known as ESAT-6, and the lipid PDIM both contribute to that damage. Neither alone accounts for it.

**The host has a repair system, and the bacterium interferes with it.** Three findings from the review:

- When the phagosomal membrane is damaged, **cytosolic stress granules form and plug the breaks**, stabilising the membrane until the full repair machinery is active.
- **Endoplasmic reticulum proteins associated with repair are recruited to the mycobacterial phagosome in an ESX-1-dependent way**, which suggests the repair response is triggered by the same system that caused the damage.
- Exposure of **sphingomyelin on the cytosolic face is also ESX-1-dependent**.

The useful way to hold this: the phagosome is not simply breached. Damage and repair happen at once, and the outcome of an infected macrophage depends on which process wins. That is why the same virulence factors appear in experiments both as drivers of bacterial escape and as triggers of host defence.

*Source: Warner DF et al. Mycobacterium tuberculosis biology, pathogenicity and interaction with the host. 2025. [PMID 40588584](https://pubmed.ncbi.nlm.nih.gov/40588584/)*

```media
{"items": [{"kind": "image", "src": "media/phagosome-damage-repair.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/", "title": "Phagosome membrane damage by M. tuberculosis and the repair responses of the macrophage", "note": "ESX-1 and PDIM damage the membrane. The cell responds with stress granules that plug the breach and with repair systems such as ESCRT-III. If repair fails, the bacteria reach the cytosol.", "credit": "Warner DF et al., Nat Rev Microbiol 2025;23:788-804, Figure 5. CC BY 4.0.", "w": 800, "h": 453}]}
```

### ESX-1 and PDIM work as a pair

The two best-known virulence factors are usually taught separately. They act on the same problem from two directions: getting out of the phagosome, and stopping the cell from repairing the damage ([Shariq 2025](https://doi.org/10.1080/08830185.2025.2531828)).

**Breaking out.** The ESX-1 type VII secretion system releases EsxA (ESAT-6), EspA and EspB, which rupture the phagosomal membrane and give the bacillus access to the cytosol. Rupture is not silent: it exposes host glycans, galectins are recruited to the damaged membrane, and stress granules form.

**Stopping the repair.** This is where the lipids come in.

- **PDIM** inhibits autophagy and LC3-associated phagocytosis by suppressing recruitment of NADPH oxidase (NOX2) and the production of reactive oxygen species.
- **CspA** blocks LC3 lipidation, which impairs LC3-associated phagocytosis and phagosome maturation.
- **EsxG and EsxH** interfere with ESCRT-mediated repair of the damaged phagosomal membrane.
- Cytosolic bacilli are ubiquitinated by host E3 ligases and marked for selective autophagy, but the organism manipulates autophagic flux and escapes degradation.

**The consequences for the cell.** Bacterial DNA in the cytosol activates the cGAS–STING axis, which drives type I interferon signalling and inflammasome activation, hence IL-1β and IL-18 release, necrosis and pyroptosis. Each of these favours spread. Exosomes released during infection carry bacterial components to distant cells and shape the systemic immune response.

This is why a strain lacking RD1 or lacking PDIM looks avirulent in a model: the two factors must act together for the sequence to work.

## See it in practice

- **Reading an IGRA result.** A positive IGRA in a BCG-vaccinated person reflects infection, not vaccination, because BCG lacks the antigens. A positive result in someone with *M. kansasii* disease may not.
- **BCG safety.** The same deletion that makes BCG safe also limits what it can teach the immune system. That trade-off is the central problem in TB vaccine design.
- **Laboratory work.** If a virulent strain stops behaving virulently in your model, check PDIM before blaming the model.
- **Drug and vaccine targets.** ESX-1 and PDIM are attractive because they are required for virulence rather than for growth, so blocking them should disarm rather than kill.

## Take it away

- RD1 encodes part of ESX-1 and the antigens ESAT-6 and CFP-10; its loss is the main reason BCG is attenuated.
- Putting RD1 back into BCG partially restores virulence; putting back five other RD loci does not.
- ESAT-6 and CFP-10 are the antigens that make IGRA independent of BCG vaccination.
- PDIM is a surface lipid needed for phagosomal escape and host cell exit, and it is easily lost on passage.

## Check yourself

```reveal
[
 {"q": "Why does BCG vaccination not cause a positive IGRA but can cause a positive tuberculin skin test?", "a": "IGRA uses ESAT-6 and CFP-10, encoded in RD1, which BCG lacks. Tuberculin PPD is a crude mixture of shared antigens, so BCG can cross-react."},
 {"q": "A laboratory strain loses virulence in mice after several months of passage. What is the first thing to check?", "a": "PDIM status. PDIM is readily lost in culture and its loss impairs phagosomal escape and host cell exit."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| RD1 | A gene | A region of about 9.5 kb encoding part of ESX-1, deleted in BCG |
| ESX-1 | A toxin | A type VII secretion system that damages the phagosomal membrane |
| PDIM | A waxy coat | Phthiocerol dimycocerosate, a surface lipid required for phagosomal escape |

## Further reading

- Pym AS et al. Loss of RD1 contributed to the attenuation of the live tuberculosis vaccines Mycobacterium bovis BCG and Mycobacterium microti. *Mol Microbiol* 2002. [PMID 12410828](https://pubmed.ncbi.nlm.nih.gov/12410828/) · [DOI](https://doi.org/10.1046/j.1365-2958.2002.03237.x)
- Quigley J et al. The cell wall lipid PDIM contributes to phagosomal escape and host cell exit of Mycobacterium tuberculosis. *mBio* 2017. [PMID 28270579](https://pubmed.ncbi.nlm.nih.gov/28270579/) · [DOI](https://doi.org/10.1128/mBio.00148-17)
- Cole ST et al. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Shariq M et al. Phagosomal escape and sabotage: The role of ESX-1 and PDIMs in Mycobacterium tuberculosis pathogenesis. *Int Rev Immunol* 2025. [PMID 40679498](https://pubmed.ncbi.nlm.nih.gov/40679498/) · [DOI](https://doi.org/10.1080/08830185.2025.2531828)
- Warner DF et al. Mycobacterium tuberculosis biology, pathogenicity and interaction with the host. *Nat Rev Microbiol* 2025. [PMID 40588584](https://pubmed.ncbi.nlm.nih.gov/40588584/) · [DOI](https://doi.org/10.1038/s41579-025-01201-x) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/)
- Malik AA et al. Mechanisms of immune evasion by Mycobacterium tuberculosis: the impact of T7SS and cell wall lipids on host defenses. *Crit Rev Biochem Mol Biol* 2024. [PMID 39378051](https://pubmed.ncbi.nlm.nih.gov/39378051/) · [DOI](https://doi.org/10.1080/10409238.2024.2411264)
