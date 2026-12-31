# Proteomics and metabolomics

> Measuring what is actually there, and learning that pathways cross species but molecules do not.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Bench
**Prerequisites:** 08-03
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A genome says what is possible and a transcriptome says what is being transcribed. Neither says which proteins are present and active, or what the metabolism is actually producing.

Proteomics and metabolomics measure those directly, and they have become the main route to non-sputum biomarkers.

## The concept

### What each measures

| Approach | Measures | Typical platform |
| --- | --- | --- |
| Proteomics | Which proteins are present, and in what amounts | Mass spectrometry |
| Metabolomics | Small molecules: amino acids, sugars, nucleotides | Mass spectrometry or nuclear magnetic resonance |
| Lipidomics | Lipids specifically, a subdiscipline of metabolomics | Liquid chromatography with tandem mass spectrometry |

Lipids deserve separate treatment in tuberculosis for two reasons: the bacterial envelope is built largely of unusual lipids, and the host's lipid metabolism changes markedly during infection.

### The state of host lipidomics

A scoping review registered on the Open Science Framework, following PRISMA-ScR and the Joanna Briggs Institute framework, mapped 48 primary studies published between 2014 and 2026 ([Gombe 2026](https://doi.org/10.3389/fcimb.2026.1918433)). What it found describes the field honestly:

| Finding | Value |
| --- | --- |
| Research based in low- and middle-income countries | 85.4%, with China, India and South Africa as hubs |
| Blood-based matrices (plasma or serum) | 64.6% |
| Truly non-invasive matrices (urine, exhaled breath) | 14.6% |
| Liquid chromatography with tandem mass spectrometry | 77.1% |
| Most frequently implicated lipid classes | Glycerophospholipids 68.8%, sphingolipids 43.8% |

Two things stand out. The research is concentrated where the disease is, which is unusual and encouraging. And despite the goal being a non-sputum test, **only one study in seven uses a truly non-invasive sample**, so most of the work still requires a blood draw.

### The animal model problem

The second review asked whether animal models reproduce the human metabolic response, and the answer should change how such studies are read ([Caudron 2025](https://doi.org/10.3389/fmolb.2025.1688882)). Of 80 eligible metabolomics studies, nine used animal models, predominantly mice. Quality was assessed with QUDOMICS and STAIR, and differential metabolites were compared across species in MetaboAnalyst.

The headline number: animal models captured only **4.7% of human tuberculosis-associated differential metabolites**, with the best overlap, **3.8%, in mouse lung tissue**.

That is very low, and it has a direct implication: **a biomarker discovered in a mouse is unlikely to be the same molecule in a human.**

But the review's second finding is the more useful one. Despite the poor concordance at the level of individual metabolites, **conserved disruptions appeared in the same pathways**: amino acid metabolism, glutathione metabolism and one-carbon metabolism. Interspecies variation was influenced by host species, sample matrix, infection protocol and analytical method.

The lesson generalises: **in cross-species work, pathways travel and molecules do not.** A mouse experiment can tell you which process is disturbed; it cannot hand you a human biomarker.

### Why these studies are hard to compare

Both reviews point at the same obstacles:

- **Matrix.** Plasma, serum, urine, breath and tissue give different answers, and sample handling changes the metabolome quickly.
- **Platform.** Mass spectrometry methods differ in which molecules they detect at all.
- **Design.** Case-control with healthy controls flatters any marker, exactly as in lesson 07-10.
- **Fragmented evidence base**, which is why neither review could pool results quantitatively.

```media
{"items": [{"kind": "image", "src": "media/arginine-metabolites-species.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12568366/", "title": "Changes in metabolites around arginine in TB, by species and sample type", "note": "H is human, G guinea pig, M mouse; the box colour is the sample type. Compare arrows within one metabolite: some rise in one sample type and fall in another. Studies cannot be pooled without regard to species and sample.", "credit": "Caudron R et al., Front Mol Biosci 2025;12:1688882, Figure 6. CC BY 4.0.", "w": 1045, "h": 780}]}
```

### Where it connects to the clinic

The target product profiles of lesson 07-06 apply here unchanged: 90% sensitivity and 70% specificity for triage, 80% and 98% for a non-sputum diagnostic. A lipid or protein signature is judged by the same bar as a transcriptomic one, and the umbrella review of lesson 07-08 found host proteins among the classes with the strongest detection evidence.

### An example using strains from Vietnam

Most descriptions of Mtb metabolism are built on a single strain, H37Rv. A study that measured metabolism in 14 clinical isolates from Vietnam shows the limits of that ([Cheyne et al 2026](https://doi.org/10.1128/spectrum.02887-25)).

The strains belong to three lineages: lineage 1, an ancient lineage, and the modern lineages 2, the Beijing family, and 4. All had been sequenced, giving 5,258 single nucleotide polymorphisms relative to H37Rv, of which 3,501 were non-synonymous. Metabolism was measured by liquid chromatography-mass spectrometry across 43 targeted and 266 untargeted metabolites.

The main finding: **the three lineages have separate metabolic profiles**, with lineage 1 clearly apart from the two modern lineages, while lineages 2 and 4 overlapped once untargeted metabolites were included. The differences concentrate in three groups: peptidoglycan synthesis intermediates, namely L-lysine, aminoadipic acid, diaminopimelic acid, D-alanyl-D-alanine and UDP-GlcNAc; nitrogen metabolism; and ergothioneine, a histidine derivative with antioxidant activity.

The low ergothioneine in lineage 1 stands out, because ergothioneine is needed for oxidative stress tolerance and persistence. The authors make an important point: they **found no mutations in the genes for ergothioneine biosynthesis**, so this difference cannot be explained from the sequence. That is exactly why metabolites have to be measured rather than read off the genome.

There are three limits, stated by the authors. The bacteria were grown under low oxidative stress, so it is unknown how the differences behave under stress. Gene expression was not measured, so the link between genome and metabolome is missing. And the targeted panel covers only part of the metabolic pathways.

The practical consequence for drug work: if a target sits in peptidoglycan synthesis, as D-cycloserine does, drug potency may differ between lineages. A drug validated on H37Rv need not behave the same against the strains circulating where another lineage predominates.

## See it in practice

A mouse study reports a metabolite that distinguishes infected from uninfected animals with near-perfect separation, and proposes it as a diagnostic biomarker.

The separation is probably real in mice and unlikely to transfer: only about one human differential metabolite in twenty appears in animal models. The defensible claim is about the pathway, so the question to ask is whether that metabolite sits in amino acid, glutathione or one-carbon metabolism, where disruptions are conserved. Validation in human samples, in the matrix the test would actually use, is what would turn this into a biomarker.

## Take it away

- Proteomics and metabolomics measure what is present and active, which neither the genome nor the transcriptome reports.
- In host lipidomics, 85.4% of research comes from low- and middle-income countries, but only 14.6% uses truly non-invasive samples.
- Glycerophospholipids and sphingolipids are the most frequently implicated lipid classes.
- Animal models captured only 4.7% of human tuberculosis-associated differential metabolites, best in mouse lung tissue at 3.8%.
- Conserved disruptions appeared in amino acid, glutathione and one-carbon metabolism, so pathways transfer between species and individual molecules do not.
- Three Mtb lineages have separate metabolic profiles, so a description built on H37Rv alone is not enough.
- Low ergothioneine in lineage 1 came with no mutation in its biosynthesis genes, so metabolic differences cannot be read off the sequence.

## Check yourself

```quiz
[
 {"q": "Animal models captured only 4.7% of human TB-associated differential metabolites. What follows?", "options": ["Animal models are useless and should be dropped from TB research", "A marker found in mice is unlikely to be the same in humans", "Human studies are not needed, as mouse data are much cleaner", "The analysis was flawed, as animals and humans should agree"], "answer": 1, "explain": "Conserved disruptions appeared in amino acid, glutathione and one-carbon metabolism. Even so, the pathway involved may still transfer."},
 {"q": "Despite the goal of a non-sputum test, what proportion of lipidomics studies used truly non-invasive samples?", "options": ["64.6%", "14.6%", "77.1%", "85.4%"], "answer": 1, "explain": "Blood-based matrices accounted for 64.6%, so most work still requires a blood draw."},
 {"q": "Which lipid classes were most frequently implicated?", "options": ["Mycolic acids and trehalose esters", "Glycerophospholipids, sphingolipids", "Cholesterol and cholesteryl esters", "Free fatty acids and triglycerides"], "answer": 1, "explain": "Glycerophospholipids appeared in 68.8% of studies and sphingolipids in 43.8%."},
 {"q": "Why can these studies not be pooled quantitatively?", "options": ["Too few studies have been published so far", "Samples, platforms and designs differ too widely", "The authors have not made their data public", "Metabolite measurements always give random results"], "answer": 1, "explain": "Sample handling also changes the metabolome quickly, which adds variation between studies."}
]
```

## Key terms

```flashcards
[
 {"front": "Metabolomics", "back": "Measuring small molecules such as amino acids, sugars and nucleotides, usually by mass spectrometry or nuclear magnetic resonance."},
 {"front": "Lipidomics", "back": "The lipid-focused part of metabolomics. Relevant in tuberculosis because the bacterial envelope is lipid-rich and host lipid metabolism changes during infection."},
 {"front": "Matrix", "back": "The sample type: plasma, serum, urine, breath or tissue. Different matrices give different answers, and handling changes the metabolome quickly."},
 {"front": "Cross-species concordance", "back": "How far results in one species reproduce in another. Only 4.7% of human differential metabolites appeared in animal models."},
 {"front": "Conserved pathway disruption", "back": "The same metabolic pathway disturbed across species even when the individual metabolites differ. Amino acid, glutathione and one-carbon metabolism in tuberculosis."}
]
```

## Further reading

- Gombe JO et al. Lipidomics for tuberculosis biomarker discovery: a scoping review of human, animal, ex vivo, and in vitro evidence. *Front Cell Infect Microbiol* 2026. [PMID 43207702](https://pubmed.ncbi.nlm.nih.gov/43207702/) · [DOI](https://doi.org/10.3389/fcimb.2026.1918433)
- Caudron R et al. Animal models in tuberculosis metabolomics: a systematic review of current evidence and the road to translational relevance. *Front Mol Biosci* 2025. [PMID 41169614](https://pubmed.ncbi.nlm.nih.gov/41169614/) · [DOI](https://doi.org/10.3389/fmolb.2025.1688882)
- Cheyne A et al. Metabolomics profiling reveals changes in peptidoglycan and redox metabolism between ancient and modern Mycobacterium tuberculosis. *Microbiol Spectr* 2026. [PMID 42400480](https://pubmed.ncbi.nlm.nih.gov/42400480/) · [DOI](https://doi.org/10.1128/spectrum.02887-25) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13436370/)
