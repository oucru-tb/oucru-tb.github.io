# Biosafety and the TB laboratory

> The risk is not the bacterium on the bench. It is the aerosol you cannot see.

**Phase:** 11 Laboratory diagnosis
**Type:** Bench
**Prerequisites:** 01-02
**Time:** ~50 minutes
**Guideline version:** WHO TB laboratory biosafety manual, 2012
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A laboratory technologist in a busy district hospital develops TB. Nobody can point to a spill or an accident. This is the usual story: laboratory-acquired TB rarely comes from a dramatic event. It comes from months of opening sputum pots on an open bench, vortexing a culture without waiting, or using a centrifuge with no sealed buckets.

Biosafety in a TB laboratory is not a folder on a shelf. It is a set of habits built on one fact: *M. tuberculosis* is transmitted by inhaling aerosol, and routine laboratory work generates aerosol.

## The concept

WHO's TB laboratory biosafety manual replaced the old "BSL-2 / BSL-3" label system with a **risk-based** approach. You ask what the procedure does, not what the building is called. Three levels of TB laboratory are described:

| Level | Typical work | Main controls |
| --- | --- | --- |
| Low risk | Direct smear microscopy, Xpert and similar cartridge tests on unprocessed sputum | Directional airflow, good ventilation, no aerosol-generating steps on the open bench |
| Moderate risk | Processing and concentrating specimens, direct DST on processed specimen | Biological safety cabinet (BSC), sealed centrifuge buckets, trained staff |
| High risk (TB-containment) | Culture manipulation, identification, phenotypic DST on cultures | Negative pressure room, ≥6 to 12 air changes per hour, BSC, controlled access, respirators |

The logic behind the ranking is **bacillary load and aerosol potential**. An unprocessed sputum specimen contains at most around 10⁴ to 10⁶ bacilli per millilitre, and the smear or Xpert step does little to aerosolise it. A positive liquid culture can contain 10⁸ bacilli per millilitre, and a single vortex can throw a cloud of them into the room.

### The hierarchy of controls

Order matters. A respirator is the last line, not the first.

1. **Eliminate or substitute.** Can the test be done without culture? A molecular test on raw sputum removes the highest-risk step entirely. This is the biggest safety gain of the Xpert era.
2. **Engineering controls.** Directional airflow (air moving from clean to dirty areas and out), a certified biological safety cabinet, centrifuges with sealed safety buckets, autoclaves.
3. **Administrative controls.** Standard operating procedures, specimen flow in one direction, limits on who enters, a schedule that lets aerosol settle, annual medical surveillance of staff.
4. **Personal protective equipment.** A fit-tested respirator (N95 or FFP2), gown, gloves. It protects one person, only if worn correctly.

### Where the aerosol actually comes from

- Opening a tube that has been shaken during transport. (Let tubes stand before opening.)
- Vortexing or pipetting vigorously. (Wait 15 to 20 minutes after vortexing before opening.)
- Centrifuging without sealed buckets. (A broken tube inside an open rotor is a room-wide release.)
- Flaming a loop with a wet inoculum, which spatters.
- Opening a culture plate or MGIT tube outside a cabinet.

A biological safety cabinet protects the worker only when airflow is intact: it must be certified annually, not blocked by stacked tubes, and not placed opposite a door or a fan.

## See it in practice

```match
{"prompt": "Match each procedure with the minimum containment WHO's risk-based approach expects.", "pairs": [["Ziehl-Neelsen smear from raw sputum", "Low-risk laboratory, open bench with directional airflow"], ["NALC-NaOH digestion and centrifugation", "Moderate-risk laboratory, BSC and sealed centrifuge buckets"], ["Subculturing a positive MGIT tube", "TB-containment laboratory, negative pressure and BSC"], ["Loading an Xpert cartridge with unprocessed sputum", "Low-risk laboratory, no BSC required"], ["Phenotypic DST on a culture isolate", "TB-containment laboratory"]]}
```

```case
{"title": "A broken tube in the centrifuge", "start": "s1", "steps": {
 "s1": {"text": "You hear a dull knock during centrifugation of processed sputum. The rotor has open buckets. What is the first thing you do?", "choices": [
  {"label": "Leave the lid closed, leave the room, and post a sign; wait at least 30 minutes", "next": "s2"},
  {"label": "Open the lid at once to see what broke", "feedback": "Opening releases whatever aerosol was generated straight into your breathing zone. The first action is always to contain and wait.", "correct": false},
  {"label": "Switch the centrifuge off and keep working at the next bench", "feedback": "The aerosol does not stay inside the machine when the buckets are open. The room must be cleared.", "correct": false}]},
 "s2": {"text": "Thirty minutes later, what do you wear to go back in?", "choices": [
  {"label": "A fit-tested respirator, gown and gloves; clean up with the spill kit", "next": "s3"},
  {"label": "A surgical mask is enough for a settled aerosol", "feedback": "A surgical mask filters what you breathe out, not what you breathe in. TB needs a fit-tested N95 or FFP2.", "correct": false}]},
 "s3": {"text": "After the clean-up, what else must happen?", "choices": [
  {"label": "Record the incident and review whether sealed buckets should be mandatory", "end": "Containment, time, PPE, then a recorded review. The lasting fix is the sealed bucket, not the clean-up."}]}}}
```

A practical rule of thumb for any new procedure: ask "could this put a droplet in the air, and if it did, where would the air carry it?" If you cannot answer the second half, you do not yet know whether your airflow is safe.

## Take it away

- WHO classifies TB laboratories by **risk of the procedure**, not by a building label.
- Risk rises with bacillary load and with aerosol generation. Culture work is the high-risk step.
- Controls work in order: eliminate, engineer, administer, then PPE.
- Molecular tests on unprocessed sputum are a safety intervention as well as a diagnostic one.
- A BSC with blocked airflow, or an uncertified one, is furniture.

## Check yourself

```reveal
[
 {"q": "Why did WHO move away from calling TB laboratories 'BSL-2' or 'BSL-3'?", "a": "Because the risk comes from what is done, not where it is done. A laboratory doing only smears and Xpert does not need containment, while the same building doing culture does."},
 {"q": "Your centrifuge has no sealed safety buckets. What is the correct response?", "a": "Stop processing specimens in it. Sealed buckets are an engineering control, and no amount of PPE or care substitutes for them."},
 {"q": "Name one administrative control that costs nothing.", "a": "Scheduling: leaving the cabinet to run for a few minutes after aerosol-generating work, and keeping specimen flow one-directional. Both are free and both reduce exposure."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| BSL-3 | A level of danger a sample has | A set of building and practice requirements; WHO now describes TB laboratories by risk level instead |
| Biological safety cabinet | A fume hood | A cabinet with HEPA-filtered, directional airflow that protects the worker and the specimen |
| Fit testing | Checking that a mask is on | A measured test that the specific respirator model seals on that person's face |
| Aerosol | Visible spray | Droplet nuclei small enough to stay airborne for hours; invisible |

## Further reading

- WHO. Tuberculosis laboratory biosafety manual. 2012. [WHO](https://www.who.int/publications/i/item/9789241504638)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240089488)
- Pai M et al. Tuberculosis. *Nat Rev Dis Primers* 2016. [PMID 27784885](https://pubmed.ncbi.nlm.nih.gov/27784885/) · [DOI](https://doi.org/10.1038/nrdp.2016.76)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Dhawan S et al. Risk factors and mitigation strategies of laboratory-acquired infections in research and clinical laboratories worldwide: a systematic review. *Lancet Microbe* 2025. [PMID 40609561](https://pubmed.ncbi.nlm.nih.gov/40609561/) · [DOI](https://doi.org/10.1016/j.lanmic.2025.101157)
- Blacksell SD et al. Laboratory-acquired infections and pathogen escapes worldwide between 2000 and 2021: a scoping review. *Lancet Microbe* 2024. [PMID 38101440](https://pubmed.ncbi.nlm.nih.gov/38101440/) · [DOI](https://doi.org/10.1016/S2666-5247%2823%2900319-1)
