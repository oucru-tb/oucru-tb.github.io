# Xpert MTB/XDR and other molecular tests

> One cartridge tells you about rifampicin. The regimen needs more than one drug.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 11-06
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Xpert MTB/RIF Ultra tests one drug: rifampicin. For a patient found to have rifampicin-resistant TB, the next questions arrive immediately. Is isoniazid also resistant? Are the fluoroquinolones still usable, since they are the backbone of every modern regimen? If you wait for phenotypic DST on a culture, the answers arrive six to ten weeks later, and the patient has been on a regimen chosen blind.

There is also a quieter problem. **Isoniazid-resistant, rifampicin-susceptible TB** is more common worldwide than MDR-TB, and a rifampicin-only test is blind to it.

## The concept

### Xpert MTB/XDR

A second cartridge for the same instrument. From a sputum specimen, in about 90 minutes, it reports resistance to:

| Target drug | Genes examined |
| --- | --- |
| Isoniazid | *katG*, *inhA* promoter, *fabG1*, *oxyR-ahpC* |
| Fluoroquinolones | *gyrA*, *gyrB* |
| Ethionamide | *inhA* promoter region |
| Amikacin (and the other injectables) | *rrs*, *eis* promoter |

A Cochrane review of Xpert MTB/XDR found high sensitivity and specificity for isoniazid and fluoroquinolone resistance, with lower sensitivity for ethionamide and amikacin. WHO recommends it as an initial test for resistance in people with bacteriologically confirmed TB.

Note the pairing in the table: the *inhA* promoter appears twice. A mutation there raises isoniazid MIC modestly **and** causes ethionamide cross-resistance, because both drugs need InhA. A *katG* S315T mutation, by contrast, gives high-level isoniazid resistance and leaves ethionamide alone. One test result therefore carries two pieces of regimen information.

### Where it fits in the sequence

1. Xpert Ultra (or another rapid test) on everyone with presumed TB: is this TB, and is rifampicin resistant?
2. Xpert MTB/XDR, ideally reflexively, when TB is confirmed: isoniazid and fluoroquinolone status.
3. Culture plus phenotypic DST or sequencing for drugs the cartridges do not cover, especially bedaquiline, linezolid and clofazimine.

The gap at step 3 is the current frontier. No cartridge covers bedaquiline, the drug that regimens now depend on.

### Other molecular tests you will meet

- **Truenat MTB, MTB Plus and MTB-RIF Dx** (Molbio): battery-operated chip-based PCR, designed for peripheral laboratories with unreliable power. WHO recommends Truenat as an initial diagnostic test, with comparable accuracy to Xpert.
- **Loop-mediated isothermal amplification (TB-LAMP)**: needs no thermal cycler and reads visually. WHO positions it as a possible replacement for smear microscopy, not as a resistance test.
- **Moderate-complexity automated NAATs** (for example Abbott RealTime MTB RIF/INH, Roche cobas MTB-RIF/INH, Hain FluoroType): high-throughput platforms for reference laboratories, detecting rifampicin and isoniazid resistance.

### Reading a molecular resistance result carefully

Three habits prevent most errors:

1. **A mutation detected is a prediction, not a measurement.** Confidence depends on the mutation, and the WHO catalogue grades them.
2. **No mutation detected is not the same as susceptible.** The test covers only the regions it targets. Resistance from a gene outside the panel is invisible.
3. **Always read the result against the patient.** A rifampicin-resistant result in a low-prevalence setting with no risk factors deserves a confirmatory test on a second specimen, because even a highly specific test produces false positives when pre-test probability is low.

## See it in practice

```match
{"prompt": "Match each molecular result with what it implies for the regimen.", "pairs": [["inhA promoter mutation, no katG mutation", "Low-level isoniazid resistance and likely ethionamide cross-resistance"], ["katG S315T, no inhA mutation", "High-level isoniazid resistance; ethionamide probably still active"], ["gyrA D94G detected", "Fluoroquinolone resistance: a core drug of modern regimens is lost"], ["No mutation detected in the panel", "No resistance found in the regions tested; not proof of susceptibility"], ["rpoB resistance on Xpert, no risk factors, low-prevalence setting", "Confirm on a second specimen before committing to MDR treatment"]]}
```

```case
{"title": "Reflex testing changes the regimen", "start": "s1", "steps": {
 "s1": {"text": "A 29-year-old woman has Xpert Ultra: MTB detected, medium; rifampicin resistance detected. She has no prior TB treatment. The setting has moderate MDR prevalence. What do you request next?", "choices": [
  {"label": "Xpert MTB/XDR on the same or a fresh specimen, plus culture and DST", "next": "s2"},
  {"label": "Start the standard first-line regimen while waiting", "feedback": "Rifampicin resistance is already documented. Starting a first-line regimen now would be treating with, at best, two active drugs.", "correct": false}]},
 "s2": {"text": "Xpert MTB/XDR: isoniazid resistance detected (katG); fluoroquinolone resistance not detected. What does this allow?", "choices": [
  {"label": "A fluoroquinolone-containing short regimen can be considered", "next": "s3"},
  {"label": "Nothing: phenotypic DST is still needed before any decision", "feedback": "Phenotypic DST is still sent, but waiting 6 to 10 weeks to start treatment is not an option. Rapid results guide the initial regimen.", "correct": false}]},
 "s3": {"text": "Culture and phenotypic DST later confirm the pattern and add bedaquiline and linezolid susceptibility.", "end": "Rapid tests choose the starting regimen; culture-based testing confirms it and covers the drugs no cartridge reaches."}}}
```

## Take it away

- Xpert MTB/XDR adds isoniazid, fluoroquinolone, ethionamide and amikacin in about 90 minutes.
- The *inhA* promoter links isoniazid and ethionamide; *katG* S315T does not. One result, two regimen implications.
- Isoniazid-resistant, rifampicin-susceptible TB is common and invisible to a rifampicin-only test.
- Truenat, TB-LAMP and moderate-complexity NAATs fill different niches; only some report resistance.
- No cartridge covers bedaquiline. Culture-based or sequencing methods are still required.

## Check yourself

```reveal
[
 {"q": "Why does an inhA promoter mutation also predict ethionamide resistance?", "a": "Both isoniazid and ethionamide act through InhA. Over-expression of the target raises the MIC of both drugs."},
 {"q": "What does 'no mutation detected' mean on a molecular resistance test?", "a": "That no resistance mutation was found in the regions the test covers. Resistance mediated by genes outside the panel would not be seen."},
 {"q": "Why is Truenat especially useful in peripheral laboratories?", "a": "It is battery-operated and chip-based, so it runs where power is unreliable, with accuracy comparable to Xpert."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Xpert MTB/XDR | A test for XDR-TB status | A cartridge reporting isoniazid, fluoroquinolone, ethionamide and amikacin resistance |
| Reflex testing | An extra test ordered later | Testing triggered automatically by the first result, with no second request |
| Cross-resistance | Resistance to a whole class | Resistance to another drug sharing a target or activation pathway |
| No mutation detected | Susceptible | No targeted mutation found; the panel is limited |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Pillay S et al. Xpert MTB/XDR for detection of pulmonary tuberculosis and resistance to isoniazid, fluoroquinolones, ethionamide, and amikacin. *Cochrane Database Syst Rev* 2022. [PMID 35583175](https://pubmed.ncbi.nlm.nih.gov/35583175/) · [DOI](https://doi.org/10.1002/14651858.CD014841.pub2)
- Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis and rifampicin resistance in adults with presumptive pulmonary tuberculosis. *Cochrane Database Syst Rev* 2021. [PMID 33616229](https://pubmed.ncbi.nlm.nih.gov/33616229/) · [DOI](https://doi.org/10.1002/14651858.CD009593.pub5)
