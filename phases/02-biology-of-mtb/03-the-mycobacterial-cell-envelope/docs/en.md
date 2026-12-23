# The mycobacterial cell envelope

> One waxy barrier explains the stain, the slow culture and half the drug list.

**Phase:** 02 Biology of M. tuberculosis
**Type:** Learn
**Prerequisites:** 02-01
**Time:** ~55 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Why does a Gram stain fail on this organism? Why does the culture take six weeks? Why do beta-lactams, which work on almost everything, work so poorly here? Four of the most practical facts about TB come from one structure: the cell envelope.

## The concept

Mycobacteria build an envelope unlike that of Gram-positive or Gram-negative bacteria. From the inside out:

1. **Plasma membrane.** An ordinary bacterial lipid bilayer.
2. **Peptidoglycan.** The load-bearing mesh, as in other bacteria, but covalently linked to the layer above.
3. **Arabinogalactan.** A branched sugar polymer that bridges peptidoglycan to the mycolic acids. This is the layer that **ethambutol** attacks, through the arabinosyl transferases EmbA, EmbB and EmbC.
4. **Mycolic acids.** Very long branched fatty acids, 60 to 90 carbons, packed side by side into a second membrane of extraordinary low permeability. **Isoniazid** blocks their synthesis through InhA, after activation by the catalase-peroxidase KatG.
5. **Free lipids and the capsule.** Trehalose dimycolate ("cord factor"), sulfolipids, PDIM, phenolic glycolipids, plus a loose outer layer of polysaccharides and proteins that touches the host cell first.

This is a chemistry-heavy organism. Of the roughly 4,000 genes in the genome, an unusually large share encode enzymes for making and breaking lipids. That was one of the first conclusions drawn when the genome was sequenced.

```media
{"items": [{"kind": "image", "src": "media/cell-envelope.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9810820/", "title": "The layers of the mycobacterial cell envelope", "note": "From the inside out: cell membrane, peptidoglycan, arabinogalactan, the mycolic acid layer, and the capsule. The long wavy chains are the mycolic acids. This is the barrier that makes the bacterium acid-fast, slow to stain and hard for many antibiotics to cross.", "credit": "Xu X et al., Front Microbiol 2022;13:1056608, Figure 1A (cropped). CC BY 4.0.", "w": 820, "h": 677}]}
```

### What the envelope explains

| Observation at work | The envelope reason |
| --- | --- |
| Gram stain is useless | The waxy mycolate layer blocks the crystal violet and iodine complex from behaving as in other bacteria |
| Acid-fast staining works | Hot carbolfuchsin penetrates the mycolate layer, and once inside it resists acid-alcohol decolourisation |
| Culture takes weeks | Nutrients cross a very low permeability barrier slowly, which contributes to slow growth |
| Beta-lactams underperform | Poor penetration plus a chromosomal beta-lactamase, BlaC |
| Clumping and cord formation | Trehalose dimycolate on the surface makes bacilli stick side to side |
| Isoniazid and ethambutol work at all | Both attack envelope synthesis, a pathway with no human counterpart |

```match
{"prompt": "Match each drug or stain to the envelope component it acts on or reveals.", "pairs": [["Isoniazid", "Mycolic acid synthesis (InhA)"], ["Ethambutol", "Arabinogalactan synthesis (Emb)"], ["Ziehl-Neelsen stain", "The mycolate barrier that holds carbolfuchsin"], ["Trehalose dimycolate", "Cord formation on microscopy"], ["Pyrazinamide", "Not an envelope drug; it acts after conversion to pyrazinoic acid"]]}
```

### The envelope is not a fixed wall

Textbook diagrams make the envelope look like a finished building. It behaves more like a building under constant renovation. A 2026 review of membrane remodelling in mycobacteria pulls the evidence together.

Two numbers set the scale. Phosphatidylinositol mannosides make up more than half the lipid mass of the plasma membrane. Triacylglycerides, usually described as storage lipids, account for roughly 2.5% of mycomembrane lipids and sit in the space between the two leaflets.

Under the conditions a bacillus meets inside a granuloma, which are low oxygen, nutrient limitation and acid pH, the envelope changes in a recurring pattern:

- **Synthesis is throttled.** The fatty acid synthase systems FAS-I and FAS-II, which supply mycolic acid precursors, are repressed under starvation and gradual hypoxia.
- **Existing lipids are redistributed rather than replaced.** Free mycolic acids accumulate while trehalose monomycolate and trehalose dimycolate fall, consistent with the bacterium cannibalising its own surface lipids for carbon.
- **What remains is packed tighter.** The cyclopropane synthases *pcaA* and *cmaA2* are upregulated even while most mycolate genes are switched off. Cyclopropanation lowers cell wall fluidity and raises resistance to oxidative stress.
- **Neutral lipids build up.** Triacylglycerides and wax esters accumulate in dormancy models and inside macrophages. This is not incidental: mutants that cannot make triacylglycerides, or cannot accumulate wax esters, are measurably less drug tolerant.
- **Where new material goes changes.** In growing bacilli, mycolates are inserted mainly at the poles. Under glucose starvation, insertion shifts to the sidewalls, and the cells take up less propidium iodide, which means the envelope has become less permeable.

Two surface lipids deserve separate mention. Losing phthiocerol dimycocerosate makes the bacillus take up hydrophobic probes more readily, more sensitive to detergent and to vancomycin, unable to develop starvation-induced drug tolerance, and attenuated in animals. Sulfolipid-1 has a role that is easy to overlook in a laboratory: it induces cough, and therefore acts on transmission.

One practical boundary for the laboratory: glycopeptidolipids are made by many nontuberculous mycobacteria, including *M. abscessus* and *M. smegmatis*. Members of the *M. tuberculosis* complex do not make them at all.

*Source: Sakarin I, Maceren JP, Seeliger JC. Adapting Architecture: Lipid Membrane Remodeling in Mycobacteria. Annu Rev Microbiol 2026;80:331-353. [PMID 42552248](https://pubmed.ncbi.nlm.nih.gov/42552248/)*

### What the envelope lipids actually do, step by step

Lipids make up close to 40% of the dry weight of the bacillus, and each class has a defined job at a defined stage of infection ([Radhakrishnan 2026](https://doi.org/10.1128/mbio.03959-25)).

| Stage | Lipid | Effect |
| --- | --- | --- |
| On inhalation | Surface lipids | Inhibit pulmonary surfactant function and mask pathogen-associated molecular patterns, so uptake happens into permissive macrophage subsets |
| Inside the cell | Mannose-capped lipoarabinomannan | Blocks phagolysosome fusion |
| Inside the cell | PDIM and trehalose dimycolate | Promote phagosomal escape and subvert vesicular trafficking |
| Inside the cell | Several classes | Modulate autophagy to the bacterium's advantage |
| In the lesion | Several classes | Drive granuloma development, foam cell formation and caseation |
| Transmission | Phenolic glycolipids and sulfolipids | Stimulate neuronal pathways and trigger cough, which spreads aerosol |
| Treatment | The envelope as a whole | Acts as a permeability barrier to antibiotics; resistant strains show altered lipid composition and architecture |

The cough point deserves attention. It places a bacterial lipid directly upstream of the act that transmits the disease, which makes lipid biosynthesis and transport a target not only for treating a patient but for interrupting transmission.

## See it in practice

- When a smear is reported as "no AFB seen" but the clinical picture is strong, remember that staining depends on an intact mycolate layer: partly treated bacilli and some NTM stain weakly.
- Cording seen in a liquid culture is a classic clue to MTBC, but it is not proof. Confirm with an identification test.
- New drugs increasingly target this chemistry. Bedaquiline is the exception that proves the point: it attacks ATP synthase, not the envelope, which is why it works on bacilli that are barely growing.

## Take it away

- The envelope has four layers plus a capsule, and the mycolic acid layer is the key barrier.
- It explains acid-fastness, slow growth, clumping and poor beta-lactam activity.
- Isoniazid and ethambutol both act on envelope synthesis.
- A large part of the genome is devoted to lipid metabolism, which is unusual for a bacterium.

## Check yourself

```reveal
[
 {"q": "A technician asks why we do not simply Gram stain sputum to look for TB.", "a": "The mycolate layer prevents normal Gram behaviour, so bacilli appear as faint ghosts or not at all. Acid-fast staining is designed for this envelope."},
 {"q": "Why might a very large beta-lactam dose with clavulanate still be used in some regimens?", "a": "Clavulanate inhibits BlaC, the chromosomal beta-lactamase. Combined with a carbapenem it can overcome one of the two obstacles, although penetration remains a limit."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Acid-fast | Hard to kill | Retains carbolfuchsin against acid-alcohol because of the mycolate layer |
| Cord factor | A toxin | Trehalose dimycolate, a surface lipid that makes bacilli grow in serpentine cords |
| Mycolic acid | Any mycobacterial fat | Very long branched fatty acids forming the outer permeability barrier |

## Further reading

- Jackson M. The mycobacterial cell envelope - lipids. *Cold Spring Harb Perspect Med* 2014. [PMID 25104772](https://pubmed.ncbi.nlm.nih.gov/25104772/) · [DOI](https://doi.org/10.1101/cshperspect.a021105)
- Cole ST et al. Deciphering the biology of Mycobacterium tuberculosis from the complete genome sequence. *Nature* 1998. [PMID 9634230](https://pubmed.ncbi.nlm.nih.gov/9634230/) · [DOI](https://doi.org/10.1038/31159)
- Koul A et al. The challenge of new drug discovery for tuberculosis. *Nature* 2011. [PMID 21270886](https://pubmed.ncbi.nlm.nih.gov/21270886/) · [DOI](https://doi.org/10.1038/nature09657)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Sakarin I et al. Adapting Architecture: Lipid Membrane Remodeling in Mycobacteria. *Annu Rev Microbiol* 2026. [PMID 42552248](https://pubmed.ncbi.nlm.nih.gov/42552248/) · [DOI](https://doi.org/10.1146/annurev-micro-042424-042401)
- Radhakrishnan SK, Sundaramurthy V. The lipid language of tuberculosis: Mycobacterium tuberculosis surface molecules in host interaction and drug resistance. *mBio* 2026. [PMID 41627032](https://pubmed.ncbi.nlm.nih.gov/41627032/) · [DOI](https://doi.org/10.1128/mbio.03959-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12977573/)
- Meyer FM, Bramkamp M. Cell wall synthesizing complexes in Mycobacteriales. *Curr Opin Microbiol* 2024. [PMID 38653035](https://pubmed.ncbi.nlm.nih.gov/38653035/) · [DOI](https://doi.org/10.1016/j.mib.2024.102478)
