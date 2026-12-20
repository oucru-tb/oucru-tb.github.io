# Principles of TB treatment

> Every rule defends against one fact: the resistant mutants are already there.

**Phase:** 13 Treatment and care
**Type:** Learn
**Prerequisites:** 05-01
**Time:** ~60 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Every rule in TB treatment looks arbitrary until you know what it is defending against. Why several drugs? Why so long? Why never add a single drug to a failing regimen? Why does stopping early matter so much?

There is one answer underneath all of them: **the bacterial population is not uniform, and resistant mutants are already there before you give the first dose.**

## The concept

### Mutants exist before treatment starts

Resistance to a TB drug arises by spontaneous chromosomal mutation. The rate is roughly one in 10⁶ to 10⁸ cell divisions, depending on the drug. A cavity can hold 10⁸ or more organisms.

Multiply those together and the conclusion is unavoidable: in a large lesion, **mutants resistant to any single drug are already present on day one.** You do not create them; you select them.

This gives the first principle.

> **Never treat with one drug. Never add a single drug to a failing regimen.**

Because mutations to different drugs are independent events, the chance of an organism being resistant to two drugs at once is the product of two small numbers, which is vanishingly small. Combination therapy works by arithmetic.

### Bacterial subpopulations explain the duration

Not every organism is metabolically the same. A useful teaching model divides them into:

| Population | Where | Which drugs act |
| --- | --- | --- |
| Rapidly growing, extracellular | Cavity walls, high oxygen | Isoniazid above all; rifampicin |
| Slow or intermittently growing | Caseous material, variable pH | Rifampicin, with its ability to hit sudden bursts of metabolism |
| Acidic, intracellular | Inside macrophages | Pyrazinamide |
| Dormant, non-replicating | Various | Almost nothing acts reliably |

Two distinct jobs follow:

- **Killing**, which happens fast and makes the person non-infectious and clinically better within weeks. Isoniazid does most of this.
- **Sterilising**, which means eliminating the slow and intermittently dividing organisms that cause relapse if they survive. Rifampicin and pyrazinamide do this.

**Feeling better is not the same as being cured.** The gap between symptomatic improvement at two weeks and sterilisation at months is the entire reason treatment lasts as long as it does, and the entire reason people stop early.

### Why the phases exist

The standard structure, an intensive phase followed by a continuation phase, reflects this. The intensive phase kills the large rapidly dividing population quickly and protects the companion drugs from resistance. The continuation phase finishes the sterilising work on the small residual population.

### The three things that produce resistance

1. **Monotherapy**, including the hidden kind: adding one drug to a failing regimen, or a regimen in which only one drug is actually effective because the others are already resisted.
2. **Interrupted or irregular treatment**, which repeatedly exposes the population to sub-killing conditions.
3. **Inadequate drug concentrations**, from wrong doses, malabsorption or interactions.

Every operational rule in a TB programme, fixed-dose combinations, supervision, free drugs, adherence support, is built to prevent one of these three.

### What the clinician actually has to get right

- An effective regimen, chosen on the susceptibility result where one exists.
- Enough drugs in it that no single resistance mutation can defeat it.
- Long enough to sterilise, not just to relieve symptoms.
- Taken, which is a separate problem from being prescribed.

This lesson gives no doses or regimens. Those are in lessons 13-02 onwards and in current national and WHO guidance.

## See it in practice

```calc
mono
```

```case
{"title": "A regimen that is failing", "start": "s1", "steps": {
 "s1": {"text": "A man on a four-drug regimen is still culture-positive at month 4. His isolate is resistant to isoniazid and rifampicin. A colleague suggests adding one new drug. What do you say?", "choices": [
  {"label": "No: adding one drug to a failing regimen is functional monotherapy and will select resistance to the new drug too", "next": "s2"},
  {"label": "Yes: any extra drug helps", "feedback": "If the existing regimen is not working, the new drug is effectively alone against the population. You will lose it within weeks.", "correct": false},
  {"label": "Extend the current regimen by three months", "feedback": "Time does not fix a regimen the organism is resistant to. The composition has to change.", "correct": false}]},
 "s2": {"text": "What should happen instead?", "choices": [
  {"label": "Build a new regimen with several drugs likely to be effective, based on the susceptibility result and treatment history", "next": "s3"},
  {"label": "Stop treatment and wait for more results", "feedback": "He has active disease. Stopping while waiting lets the disease progress and lets him transmit.", "correct": false}]},
 "s3": {"text": "A regimen is built on the susceptibility result, and he converts to culture-negative.", "end": "The rule is not a ritual. One drug added alone is one drug lost."}}}
```

```match
{"prompt": "Match each bacterial population to the drug that acts on it.", "pairs": [["Rapidly growing, extracellular", "Isoniazid"], ["Acidic, intracellular", "Pyrazinamide"], ["Slow, intermittently growing", "Rifampicin"], ["Dormant, non-replicating", "Almost nothing acts reliably"]]}
```

## Take it away

- Resistant mutants exist before treatment begins; combination therapy prevents their selection.
- Never add a single drug to a failing regimen: that is monotherapy by another name.
- Killing relieves symptoms in weeks; sterilising prevents relapse and takes months.
- The phases of treatment correspond to those two jobs.
- Resistance is produced by monotherapy, interrupted treatment, and inadequate concentrations.

## Check yourself

```reveal
[
 {"q": "Why does combination therapy prevent resistance?", "a": "Mutations to different drugs are independent events. The probability of an organism carrying resistance to two drugs at once is the product of two very small numbers, so no pre-existing mutant survives the combination."},
 {"q": "Why does treatment last months when people feel better in weeks?", "a": "Early improvement reflects killing of the large, rapidly dividing population. Relapse comes from slow and intermittently dividing organisms, and eliminating those is the sterilising work that takes months."},
 {"q": "A patient has missed treatment repeatedly. Why does that select resistance?", "a": "Each interruption exposes the population to drug concentrations below the killing threshold, which is the condition under which resistant organisms have an advantage."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| Bactericidal activity | Cure | Rapid killing, which relieves symptoms and reduces infectiousness |
| Sterilising activity | Disinfection | Eliminating the slow-growing organisms that would otherwise cause relapse |
| Functional monotherapy | Giving one drug | A regimen in which only one drug is actually effective |
| Intensive phase | The important part | The phase that kills fast and protects companion drugs |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Mitchison DA. The action of antituberculosis drugs in short-course chemotherapy. *Tubercle* 1985. [PMID 3931319](https://pubmed.ncbi.nlm.nih.gov/3931319/) · [DOI](https://doi.org/10.1016/0041-3879(85)90040-6)
- Dorman SE et al. Four-month rifapentine regimens with or without moxifloxacin for tuberculosis (Study 31/A5349). *N Engl J Med* 2021. [PMID 33951360](https://pubmed.ncbi.nlm.nih.gov/33951360/) · [DOI](https://doi.org/10.1056/NEJMoa2033400)
