# Culture: still the reference standard

> Culture is slow because it is waiting for something alive. That wait is the point.

**Phase:** 09 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 09-02
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Molecular tests answer in two hours. Culture takes two to six weeks. So why does every national TB programme still run culture laboratories?

Because culture is the only routine method that gives you a **living organism**. From that organism you can measure susceptibility to any drug, including ones no cartridge covers; you can identify the species; you can sequence the whole genome; and you can say whether viable bacteria are still present at month 5. No molecular test does any of those things.

## The concept

### Decontamination: the necessary compromise

Sputum is full of fast-growing flora that would smother a mycobacterium on any medium. The standard solution, NALC-NaOH, uses N-acetyl-L-cysteine to liquefy mucus and sodium hydroxide to kill the flora.

The compromise is blunt: **NaOH also kills mycobacteria.** Typical protocols lose 20 to 50% of viable bacilli. Pushing the NaOH concentration or the exposure time up to control contamination costs you sensitivity; pulling it down raises the contamination rate. A well-run laboratory watches its contamination rate as a quality indicator, with roughly 3 to 5% as the usual target for liquid culture. Both a very high and a very low rate are warnings: high means under-decontamination, and near-zero usually means the mycobacteria are being killed as well.

### Solid and liquid media

| | Solid (Löwenstein-Jensen, Middlebrook 7H10/7H11) | Liquid (MGIT 960 and similar) |
| --- | --- | --- |
| Time to detection | 3 to 6 weeks | 1 to 3 weeks |
| Sensitivity | Lower | Higher |
| Contamination | Easier to see and discard | Harder; a contaminated tube may flag as positive |
| Colony morphology | Visible: rough, buff, cording | Not visible |
| Cost and safety | Cheap, needs less equipment | Needs an instrument; a positive tube is a high-risk aerosol source |

Meta-analysis of MGIT 960 against solid media showed higher and faster recovery with liquid culture, which is why WHO recommends liquid culture with rapid species identification as the reference standard where it can be run safely.

The practical answer in most reference laboratories is **both**: one liquid tube for speed and sensitivity, one solid slope as a backup against contamination and for morphology.

### How MGIT works

The tube contains a fluorescent indicator quenched by dissolved oxygen. As mycobacteria grow, they consume oxygen, the quenching falls away, and the tube fluoresces. The instrument reads every hour and flags the tube when growth is detected. A flagged tube is not yet a result: it must be checked by acid-fast smear and identified, because contaminants also consume oxygen.

### What culture is used for today

1. **Species identification** when the smear is positive but the picture is unusual, and in all NTM work.
2. **Phenotypic drug susceptibility testing**, especially for drugs with no reliable molecular marker.
3. **Treatment monitoring**: culture conversion at month 2 and especially the month-5 or later result, which defines treatment failure.
4. **Difficult or paucibacillary disease**: a negative molecular test does not exclude TB, and culture adds cases.
5. **Surveillance and research**: storing isolates for sequencing and outbreak work.

## See it in practice

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/9/9e/M-tuberculosis-on-Lowenstein-Jensen.jpg", "href": "https://commons.wikimedia.org/wiki/File:M-tuberculosis-on-Lowenstein-Jensen.jpg", "title": "Colonies on Löwenstein-Jensen medium", "note": "Dry, heaped-up, buff-coloured colonies. This morphology is one of the clues that a culture is MTBC rather than an NTM.", "credit": "Agarwal et al, CC BY 2.0, Wikimedia Commons"}]}
```

```order
{"prompt": "Put the steps of processing a sputum specimen for culture in order.", "items": ["Add NALC-NaOH and mix; liquefy and decontaminate for a fixed time", "Neutralise with phosphate buffer to stop the NaOH", "Centrifuge in sealed buckets to concentrate the bacilli", "Resuspend the deposit in a small volume of buffer", "Inoculate a liquid tube and a solid slope; make a concentrated smear"], "explain": "Timing the decontamination step precisely matters: an extra few minutes of NaOH exposure can be the difference between a positive and a negative culture."}
```

```match
{"prompt": "A laboratory's liquid-culture contamination rate changes. Match each rate with the likely cause.", "pairs": [["12% contaminated", "Under-decontamination, or specimens delayed in transport"], ["0.2% contaminated", "Over-decontamination: mycobacteria are being killed too"], ["4% contaminated", "Within the usual target range"], ["Sudden rise in one week only", "A batch or technique problem: reagents, buffer pH, or a new staff member"]]}
```

## Take it away

- Culture is the only routine source of a live isolate, and so the basis for phenotypic DST, identification and sequencing.
- Decontamination is a compromise: too harsh loses bacilli, too gentle loses tubes to contamination.
- The contamination rate is a quality indicator in both directions; around 3 to 5% is the usual liquid-culture target.
- Liquid culture is faster and more sensitive; solid culture adds morphology and a contamination backup.
- Culture conversion, especially at month 5 and beyond, is what defines treatment failure.

## Check yourself

```reveal
[
 {"q": "Why is a flagged MGIT tube not yet a positive TB result?", "a": "Anything that consumes oxygen makes the tube flag. The tube must be smeared for acid-fast bacilli and identified before it means TB."},
 {"q": "A laboratory reports a contamination rate near zero. Why is that a concern?", "a": "It usually means decontamination is too harsh, so mycobacteria are being killed along with the flora, and culture sensitivity is quietly falling."},
 {"q": "Name one thing culture can do that no current molecular test can.", "a": "Tell you whether viable organisms are still present, which is what treatment monitoring at month 5 depends on. Phenotypic susceptibility to drugs without reliable markers is another."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Decontamination | Making the specimen safe | Killing faster-growing flora so mycobacteria can grow; the specimen stays infectious |
| MGIT flag | TB confirmed | Oxygen consumption detected; needs smear and identification |
| Contamination rate | A nuisance statistic | A two-sided quality indicator for the decontamination step |
| Culture conversion | Cure | The point at which cultures become and stay negative; a monitoring milestone |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO. Technical manual for drug susceptibility testing of medicines used in the treatment of tuberculosis. 2018. [WHO](https://www.who.int/publications-detail-redirect/9789241514842)
- Cruciani M et al. Meta-analysis of BACTEC MGIT 960 and BACTEC 460 TB, with or without solid media, for detection of mycobacteria. *J Clin Microbiol* 2004. [PMID 15131224](https://pubmed.ncbi.nlm.nih.gov/15131224/) · [DOI](https://doi.org/10.1128/JCM.42.5.2321-2325.2004)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)
