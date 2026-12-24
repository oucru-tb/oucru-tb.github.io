# Infection of the macrophage

> The cell meant to kill TB is the cell TB lives in.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Most bacteria swallowed by a macrophage are dead within hours. *M. tuberculosis* not only survives inside macrophages, it uses them to spread. Knowing how explains why TB is slow, chronic and hard to treat, and why some host-directed therapies are being tested.

## The concept

```order
{"prompt": "Order the events after an alveolar macrophage meets M. tuberculosis.", "items": ["Bacillus reaches the alveolus in a droplet nucleus", "Alveolar macrophage engulfs it into a phagosome", "The bacillus blocks phagosome maturation and acidification", "ESX-1 damages the phagosome membrane, giving access to the cytosol", "Bacteria multiply slowly inside the cell", "The macrophage dies, often by necrosis, releasing bacteria to infect new cells"]}
```

Key bacterial tricks:

| Trick | Effect |
| --- | --- |
| Cell-wall lipids (e.g. PDIM, trehalose dimycolate) | Modulate recognition and help evade killing |
| Block of phagosome–lysosome fusion | Bacteria avoid acid and digestive enzymes |
| ESX-1 secretion system (secretes ESAT-6, CFP-10) | Ruptures the phagosome, triggers cell death that favours spread |
| Resistance to reactive oxygen and nitrogen species | Survives the macrophage's chemical weapons |
| Slow growth | Lies low, giving the host little early alarm |

The macrophage fights back with **autophagy**, acidification, nitric oxide and help from T cells (IFN-γ activation). **Apoptosis** (tidy cell death) tends to help the host; **necrosis** tends to help the bacterium spread.

```media
{"items": [{"kind": "image", "src": "media/phagosome-maturation.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13752722/", "title": "A phagosome that matures and kills the bacteria (A) versus one that the bacteria arrest (B)", "note": "In A, the phagosome swaps Rab5 for Rab7, acidifies and fuses with lysosomes. In B, bacterial factors block this switch and the bacteria survive. Panel C lists the readouts that separate the two.", "credit": "Shariq M et al., Front Tuberc 2026;4:1969123, Figure 2. CC BY 4.0.", "w": 1400, "h": 784}]}
```

### The macrophage is shaped by the tissue it lives in

A 2025 review makes a point that changes how to read any macrophage experiment: macrophages are the most common tissue-resident immune cells, and in health they differentiate **in a largely predictable, tissue-specific way**. An alveolar macrophage is not a peritoneal macrophage with a different address. The local metabolic environment of the organ shapes what the cell becomes.

Chronic infection with a human-adapted pathogen adds another layer of complexity to that differentiation, and the mycobacteria make a good test case because they span a range: *M. tuberculosis*, which is highly specific to humans, infects many organs yet produces tissue-specific disease patterns, while environmental mycobacteria infect humans only accidentally.

The review's proposal is that tissue tropism is only partly explained by how the organism is acquired and by its own characteristics. **Evolutionary convergence between the pathogen and the macrophages of the target organ, driven by that organ's metabolic features**, probably contributes to both resistance to infection and immunopathology.

Two consequences for this lesson. First, results from a monocyte-derived macrophage in culture may not transfer to an alveolar macrophage in a lung, because the differentiation signals are absent. Second, when a mycobacterial species shows a preference for a particular organ, part of the explanation may lie in the metabolism of that organ's resident macrophages rather than in the bacterium alone.

*Source: Macrophage Differentiation and Metabolic Adaptation in Mycobacterial Infections. 2025. [PMID 40014665](https://pubmed.ncbi.nlm.nih.gov/40014665/)*

### Not one macrophage, but two lineages

Textbooks speak of "the macrophage" as a single cell type. The lung holds two separate lineages, and they handle *M. tuberculosis* differently ([Russell 2025](https://doi.org/10.1038/s41577-024-01124-3)).

**Alveolar macrophages** are embryonically derived and self-renewing. They sit in the airways and outnumber interstitial macrophages in the healthy lung. **Interstitial macrophages** are recruited from blood monocytes and sit in the lung tissue.

- **Who is infected first.** In mice given aerosolised bacteria, almost every infected cell at 48 hours is an alveolar macrophage. By three weeks the infected population has broadened to neutrophils and recruited monocyte-derived macrophages.
- **They run on different fuel.** Even before infection, alveolar macrophages are committed to oxidative phosphorylation and fatty acid oxidation, while interstitial macrophages are more glycolytic. Glycolysis supports the microbicidal programme, which is one reason the two lineages control the bacillus to different degrees. In mice, metformin raises glycolysis in alveolar macrophages and improves bacterial control.
- **The first ten days favour the bacillus.** Early alveolar macrophages run an antioxidant, cell-protective programme driven by NRF2 that limits inflammation, and limiting inflammation also limits killing. A higher proportion of pro-inflammatory CD38-positive alveolar macrophages goes with better control.
- **Which death matters.** Apoptosis restricts the bacillus; necrosis spreads it. Mice whose myeloid cells cannot undergo apoptosis carry a higher bacterial burden and more inflammation, and drugs that release the brake on apoptosis improve clearance. Virulent strains actively push the cell towards necrosis, using ESX-1, ESAT-6 and PDIM to damage the phagosomal membrane.

The practical consequence is that a host-directed therapy is not one intervention. Pushing a macrophage towards glycolysis or towards apoptosis helps only if it reaches the lineage that is actually carrying the bacteria at that stage of disease.

### The bacterium chooses its macrophages

*M. tuberculosis* carries none of the classic virulence factors such as a polysaccharide capsule, toxins or flagella. It relies on steering macrophages ([Cambier 2014](https://doi.org/10.1016/j.cell.2014.11.024)). In the zebrafish model this takes two steps:

1. **Hiding.** The surface lipid PDIM masks the molecules that Toll-like receptors usually recognise, so strongly microbicidal macrophages are not called in.
2. **Recruiting.** A second lipid, phenolic glycolipid, makes the host release CCL2. This draws in macrophages that let the bacteria grow, and they then carry the bacteria across the epithelium into deeper tissue.

Not every strain makes phenolic glycolipid. It is present in many W-Beijing strains that caused outbreaks in North America, but it is not essential for virulence.

### Two kinds of cell death, two consequences

| Kind of death | Cell membrane | What it means for the bacteria |
| --- | --- | --- |
| Apoptosis | Intact | Bacteria stay inside the dead cell and are taken up by new macrophages |
| Necrosis | Ruptured | Bacteria are released and multiply very fast in caseum |

Apoptosis does not always favour the host. In early granulomas, newly arrived macrophages engulf dead cells and become the next place for the bacteria to grow. ESX-1 both triggers cell death and draws in new macrophages through the enzyme MMP9 made by nearby epithelium.

## See it in practice

- The ESX-1 region (RD1) is missing in BCG, one reason BCG is attenuated, and the source of the IGRA antigens (03-07).
- Zebrafish larvae infected with *M. marinum* let researchers watch granuloma formation in real time.
- Host-directed therapies aim to tip macrophages toward killing, but none is standard care yet (08-10).

```media
{"items": [{"kind": "image", "src": "media/mtb-in-macrophages.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10573496/", "title": "M. tuberculosis in alveolar macrophages and lung tissue from patients, Ziehl-Neelsen and immunofluorescence", "note": "Black arrows mark acid-fast bacilli; double arrows mark clumps growing in cords. Nuclei are blue in the fluorescence images. Scale bars are 10 µm. The samples come from patients treated before surgery.", "credit": "Ufimtseva EG and Eremeeva NI, Int J Mol Sci 2023;24:14942, Figure 1. CC BY 4.0. Panel a only, cropped.", "w": 731, "h": 334}]}
```

## Take it away

- *M. tuberculosis* survives and grows inside macrophages by blocking phagosome maturation and using ESX-1.
- Activated macrophages (via IFN-γ from T cells) kill better.
- Necrotic death of infected macrophages helps spread; this seeds the granuloma.
- In the zebrafish model the bacterium uses PDIM to avoid microbicidal macrophages and phenolic glycolipid to recruit permissive ones.

## Check yourself

```reveal
[
 {"q": "Why is BCG attenuated?", "a": "Mainly because it lost the RD1 region encoding ESX-1, which the bacillus needs to escape the phagosome and spread between cells."},
 {"q": "Which host signal from T cells activates macrophages?", "a": "Interferon-gamma (IFN-γ), with TNF."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Phagosome | The bacteria's grave | The vacuole holding engulfed bacteria; M. tuberculosis stops it from maturing |
| ESX-1 | A toxin | A secretion system that exports ESAT-6 and CFP-10 and helps the bacillus escape and spread |
| Autophagy | Cell starvation | The cell's recycling pathway, which can also capture and kill intracellular bacteria |

## Further reading

- Cambier CJ, Falkow S, Ramakrishnan L. Host evasion and exploitation schemes of Mycobacterium tuberculosis. *Cell* 2014. [PMID 25525872](https://pubmed.ncbi.nlm.nih.gov/25525872/) · [DOI](https://doi.org/10.1016/j.cell.2014.11.024)
- Russell DG et al. How macrophage heterogeneity affects tuberculosis disease and therapy. *Nat Rev Immunol* 2025. [PMID 39774813](https://pubmed.ncbi.nlm.nih.gov/39774813/) · [DOI](https://doi.org/10.1038/s41577-024-01124-3)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Lösslein AK, Henneke P. Macrophage Differentiation and Metabolic Adaptation in Mycobacterial Infections. *Annu Rev Immunol* 2025. [PMID 40014665](https://pubmed.ncbi.nlm.nih.gov/40014665/) · [DOI](https://doi.org/10.1146/annurev-immunol-082323-120757)
