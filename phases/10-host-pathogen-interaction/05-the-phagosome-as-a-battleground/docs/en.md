# The phagosome, where the bacterium's fate is decided

> What happens in that compartment decides the infection, and decides whether your drugs work.

**Phase:** 10 Host-pathogen interaction
**Type:** Learn
**Prerequisites:** 03-02
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A macrophage swallows a bacterium and places it in a phagosome, which it then acidifies, loads with hydrolases and fuses with lysosomes. That sequence kills most bacteria. *M. tuberculosis* has spent millions of years learning not to be most bacteria.

What happens in that compartment decides the infection, and it also decides whether your drugs work.

## The concept

### What the macrophage tries to do

1. **Acidify.** Vacuolar ATPase pumps protons in, dropping pH towards 4.5.
2. **Mature and fuse.** The phagosome acquires Rab GTPases in sequence and fuses with lysosomes.
3. **Starve.** Iron and other metals are withdrawn by transporters such as NRAMP1.
4. **Attack.** Reactive oxygen and nitrogen species, antimicrobial peptides, hydrolases.
5. **Autophagy.** Damaged compartments and their contents are targeted for degradation.

### What Mtb does about it

- **Blocks maturation.** Mtb arrests phagosome maturation, keeping pH nearer 6.2 than 4.5.
- **Damages the membrane.** ESX-1, from lesson 02-09, permeabilises the phagosomal membrane, which allows contact with the cytosol, releases bacterial DNA to cytosolic sensors, and in some settings allows escape.
- **Exploits lipids.** Lipid droplets in the macrophage become a carbon source, and lesson 10-04 showed that driving droplet accumulation pushes Mtb towards persistence.
- **Rewires host metabolism.** Infected macrophages shift towards glycolysis, a Warburg-like change. Smulan and colleagues showed Mtb downregulates **SIRT3**, an NAD-dependent mitochondrial deacetylase; this perturbs tricarboxylic acid cycle, electron transport chain and glycolytic enzymes, raises reactive oxygen species, reduces antioxidant scavenging, and triggers mitochondrial stress and macrophage death. *Sirt3*-deficient mice had greater bacterial burden and immune pathology, and so did mice lacking SIRT3 only in macrophages.

```media
{"items": [{"kind": "image", "src": "media/macrophage-fate-pathways.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618155/", "title": "What can happen to a macrophage after it takes up M. tuberculosis", "note": "Bacterial factors are in red-brown, host factors in blue. ESX-1 appears on many branches: it damages the phagosome membrane and the plasma membrane and is linked to several kinds of cell death. Membrane damage also triggers autophagy, which mostly protects the host.", "credit": "Warner DF et al., Nat Rev Microbiol 2025;23:788-804, Figure 4. CC BY 4.0.", "w": 800, "h": 719}]}
```

### Two routes for recruiting macrophages

The bacteria need new macrophages to keep growing. Work in zebrafish describes two routes, one after the other ([Cambier 2014](https://doi.org/10.1016/j.cell.2014.11.024)).

| Stage | Bacterial factor | Host factor |
| --- | --- | --- |
| Just after entry | Phenolic glycolipid | CCL2 |
| Granuloma formation | ESX-1 and ESAT-6 | MMP9 from epithelium |

Both host factors have supporting evidence in people. MMP9 is raised in epithelium around lung granulomas, and high MMP9 accompanies more severe TB meningitis.

**The type I interferon signal.** When ESAT-6 makes the phagosome membrane leaky, bacterial DNA reaches the cytosol and triggers DNA sensing, which raises type I interferon. Mice lacking the receptor for it are better protected, and in people a type I interferon signature goes with active TB.

### Why membrane integrity is the pivot

If the phagosome holds, the bacterium is contained in a hostile but sealed box. If it is damaged, the contents meet the cytosol, cytosolic sensing and cell death pathways engage, and the balance shifts.

Jani and colleagues' screen in lesson 10-04 identified VPS18 as required to repair that damage, and showed pyrazinamide was less effective when repair failed. Pyrazinamide's activity depends on an acidic environment, so a host gene that governs compartment integrity governs drug action too.

### The clinical thread

This is the cell-biological explanation of things you already know clinically:

| Cell biology | Clinical consequence |
| --- | --- |
| Phagosome maturation arrest | The bacterium survives in the cell that was meant to kill it |
| ESX-1 membrane damage | Virulence; BCG lacks RD1 and is attenuated, lesson 02-09 |
| Lipid droplets and persistence | A subpopulation that drugs kill slowly, lesson 02-08 |
| Macrophage death | Release of bacteria, tissue damage, necrosis |

```reveal
[
 {"q": "Why does phagosome pH matter for pyrazinamide?", "a": "Pyrazinamide's activity depends on an acidic environment. If the compartment's integrity or acidification changes, so does the drug's effect, which is why a host trafficking gene altered pyrazinamide efficacy."},
 {"q": "Why does Mtb damaging the phagosome membrane cut both ways?", "a": "Damage gives the bacterium access to cytosolic nutrients and routes, but it also exposes bacterial DNA to cytosolic sensors and triggers host responses including cell death. Virulence here is a balance, not a one-way advantage."}
]
```

### From membrane damage to cell lysis

Damage to the phagosome membrane is only the first step. The last step is rupture of the plasma membrane, which lets the bacteria leave the macrophage corpse and spread to neighbouring cells. This last step was long seen as the passive consequence of a cell swelling until it bursts. Work in human macrophages shows it has an executioner ([Sætra et al 2026](https://doi.org/10.1126/sciadv.aei8773)).

The membrane protein **NINJ1** is that executioner. On Mtb infection of macrophages derived from induced pluripotent stem cells, NINJ1 shifted from monomers and dimers into higher-order oligomers, clustering into bright puncta at the plasma membrane over 3 to 20 hours. Once started the process was fast, and the membrane lost its integrity within the next 5 minutes. Knocking out NINJ1, or blocking oligomerisation with glycine, markedly reduced lactate dehydrogenase release, that is, reduced plasma membrane rupture. Loss of NINJ1 also reduced bacterial spread, while cytokine secretion stayed largely intact.

Two mechanistic findings stand out.

First, **Mtb-induced rupture does not run through any of the familiar regulated cell death pathways**. The authors inhibited apoptosis, pyroptosis, necroptosis and ferroptosis, singly and then in combination. None prevented NINJ1 oligomerisation or membrane rupture. With classical cell death stimuli NINJ1 still oligomerised, but it was genuinely required for rupture only in pyroptosis and in the late stage of apoptosis.

Second, the trigger lies on the bacterial side: **NINJ1 oligomerised only when Mtb carried an intact ESX-1 secretion system**. That is a direct link between the virulence factor of lesson 02-09 and tissue damage in the clinic.

The methodological lesson is that inhibiting one pathway and still seeing cells die does not show the pathway is irrelevant. Several pathways have to be inhibited together, and the final step itself has to be measured, before concluding that the cell ruptures by another mechanism.

## See it in practice

- **The compartment is a drug environment.** When a drug works in broth and not in cells, ask about pH, lipid content and penetration into the compartment, not only about efflux.
- **Macrophage death is an outcome to measure, not a nuisance.** Which death pathway, and when, changes whether bacteria are contained or released.
- **Mouse knockouts remain the test.** Smulan and colleagues confirmed a cell-culture mechanism with whole-animal and macrophage-specific knockouts, which is the standard to expect.
- **Metabolic rewiring is bidirectional.** The macrophage changes its metabolism to fight; the bacterium changes the macrophage's metabolism to survive. Correlative data cannot tell you which, which is the subject of lesson 10-09.

## Take it away

- The macrophage acidifies, matures, starves and attacks; Mtb arrests maturation, damages the membrane through ESX-1, and uses host lipids.
- Mtb downregulates SIRT3, reprogramming mitochondrial metabolism, raising reactive oxygen species and promoting macrophage death; SIRT3-deficient mice have higher bacterial burden and worse pathology.
- Phagosome membrane integrity is the pivot: VPS18 is required for repair, and losing it reduced pyrazinamide efficacy.
- The compartment is simultaneously an immune environment and a drug environment.
- The protein NINJ1 executes plasma membrane rupture in Mtb-infected macrophages, and losing it reduces bacterial spread.
- This rupture requires the ESX-1 secretion system but does not run through the familiar regulated cell death pathways.

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Phagosome maturation | Digestion | The ordered acquisition of markers and fusion with lysosomes that makes the compartment bactericidal |
| Warburg effect | Cancer metabolism | A shift towards glycolysis even when oxygen is available; seen in activated and infected macrophages |
| Permeabilisation | Escape | Making the membrane leaky, which may or may not lead to full cytosolic escape |

## Further reading

- Smulan LJ et al. Sirtuin 3 downregulation in Mycobacterium tuberculosis-infected macrophages reprograms mitochondrial metabolism and promotes cell death. *mBio* 2021. [PMID 33531400](https://pubmed.ncbi.nlm.nih.gov/33531400/) · [DOI](https://doi.org/10.1128/mBio.03140-20)
- Jani C et al. VPS18 contributes to phagosome membrane integrity in Mycobacterium tuberculosis-infected macrophages. *Sci Adv* 2025. [PMID 39888996](https://pubmed.ncbi.nlm.nih.gov/39888996/) · [DOI](https://doi.org/10.1126/sciadv.adr6166)
- Kalam H et al. Identification of host regulators of Mycobacterium tuberculosis phenotypes uncovers a role for the MMGT1-GPR156 lipid droplet axis in persistence. *Cell Host Microbe* 2023. [PMID 37269834](https://pubmed.ncbi.nlm.nih.gov/37269834/) · [DOI](https://doi.org/10.1016/j.chom.2023.05.009)
- Penn BH et al. An Mtb-human protein-protein interaction map identifies a switch between host antiviral and antibacterial responses. *Mol Cell* 2018. [PMID 30118682](https://pubmed.ncbi.nlm.nih.gov/30118682/) · [DOI](https://doi.org/10.1016/j.molcel.2018.07.010)
- Cambier CJ et al. Host evasion and exploitation schemes of Mycobacterium tuberculosis. *Cell* 2014. [PMID 25525872](https://pubmed.ncbi.nlm.nih.gov/25525872/) · [DOI](https://doi.org/10.1016/j.cell.2014.11.024)
- Russell DG et al. How macrophage heterogeneity affects tuberculosis disease and therapy. *Nat Rev Immunol* 2025. [PMID 39774813](https://pubmed.ncbi.nlm.nih.gov/39774813/) · [DOI](https://doi.org/10.1038/s41577-024-01124-3)
- Sætra RSR et al. NINJ1 mediates lysis of Mycobacterium tuberculosis-infected human macrophages. *Sci Adv* 2026. [PMID 43159496](https://pubmed.ncbi.nlm.nih.gov/43159496/) · [DOI](https://doi.org/10.1126/sciadv.aei8773) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13850567/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Dupuy P et al. From Phagosomes to Niches: Macrophage Biology in Tuberculosis Revisited. *Cold Spring Harb Perspect Med* 2026. [PMID 41184126](https://pubmed.ncbi.nlm.nih.gov/41184126/) · [DOI](https://doi.org/10.1101/cshperspect.a041819) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13065343/)
- Li J et al. Autophagy in mycobacterial infections: molecular mechanisms, host-pathogen interactions, and therapeutic opportunities. *Front Cell Infect Microbiol* 2025. [PMID 40851798](https://pubmed.ncbi.nlm.nih.gov/40851798/) · [DOI](https://doi.org/10.3389/fcimb.2025.1640647) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367789/)
- Shariq M et al. Exploring the multilayered response of TB bacterium Mycobacterial tuberculosis to lysosomal injury. *FEMS Microbiol Rev* 2025. [PMID 40891899](https://pubmed.ncbi.nlm.nih.gov/40891899/) · [DOI](https://doi.org/10.1093/femsre/fuaf040) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13223741/)
