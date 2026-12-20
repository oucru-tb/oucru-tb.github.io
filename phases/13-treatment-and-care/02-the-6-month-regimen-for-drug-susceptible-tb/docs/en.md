# The six-month regimen for drug-susceptible TB

> The most successful treatment in infectious diseases, and its one weakness.

**Phase:** 13 Treatment and care
**Type:** Learn
**Prerequisites:** 13-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

The six-month regimen is the most successful treatment in infectious diseases. It cures the great majority of drug-susceptible TB, costs little, and is used everywhere.

It also has a weakness that has nothing to do with the drugs: **six months is a very long time to take four tablets a day when you feel well after three weeks.**

## The concept

### The structure

The standard regimen for drug-susceptible pulmonary TB has two phases:

| Phase | Length | Drugs | Job |
| --- | --- | --- | --- |
| Intensive | 2 months | Isoniazid, rifampicin, pyrazinamide, ethambutol | Kill the large rapidly dividing population; protect the companion drugs |
| Continuation | 4 months | Isoniazid, rifampicin | Sterilise the slow and intermittently dividing population |

This is often written **2HRZE / 4HR**. The number is months, the letters are the drugs.

Doses are by weight and are not given here. Use current national or WHO dosing tables.

### Why each drug is in there

- **Isoniazid (H)**: the most powerful early bactericidal drug. It is what makes the patient non-infectious quickly.
- **Rifampicin (R)**: the sterilising backbone. Lose rifampicin and the regimen changes completely, which is why rifampicin resistance defines MDR/RR-TB.
- **Pyrazinamide (Z)**: works in the acidic intracellular environment, and shortening treatment from nine months to six depended on it.
- **Ethambutol (E)**: the companion drug. Its main job is to protect the others against undetected isoniazid resistance.

### Fixed-dose combinations

Most programmes use fixed-dose combination tablets. The reason is not convenience. **A patient cannot selectively stop one drug** if all four are in one tablet, which removes one route to acquired resistance.

### What to do before starting

1. Confirm bacteriologically where possible, with a rapid molecular test that also reports rifampicin.
2. Record a baseline weight, and weigh at every visit: doses are weight-based.
3. Check HIV status.
4. Check for diabetes, pregnancy, liver disease, kidney disease, and other drugs the person takes.
5. Record a baseline symptom and, where indicated, laboratory assessment, so later changes can be interpreted.

### Monitoring during treatment

- Sputum smear or culture at the end of the intensive phase, and later as the national programme specifies.
- Weight at every visit. Weight gain is one of the best simple signs of response.
- Ask about adverse effects at every visit, specifically: nausea, jaundice, rash, visual change, joint pain, tingling in the feet.
- Adherence support throughout, not just at the start.

### What the six months buys

The regimen succeeded because it balanced three things: efficacy, tolerability and relapse. Shorter versions with the same drugs relapse more. That is why the alternatives, discussed in lesson 13-03, had to replace drugs rather than just cut the duration.

## See it in practice

```order
{"prompt": "Put the steps of starting a patient on the six-month regimen in order.", "items": ["Confirm bacteriologically with a rapid test that also reports rifampicin", "Check HIV status and other conditions, and record baseline weight", "Start weight-based 2HRZE with adherence support", "Check sputum and weight at the end of the intensive phase", "Continue 4HR and complete six months"], "explain": "Each step exists to prevent a specific failure: missed resistance, wrong dose, early loss to follow-up, or an unrecognised lack of response."}
```

```case
{"title": "\"I am better, can I stop?\"", "start": "s1", "steps": {
 "s1": {"text": "At week 6 a man says he feels completely well and wants to stop. What do you tell him?", "choices": [
  {"label": "Explain that feeling well reflects killing of the fast-growing bacteria, and the remaining slow ones cause relapse if treatment stops", "next": "s2"},
  {"label": "Agree, since he is no longer infectious", "feedback": "Non-infectious is not cured. Stopping now leaves the slow-growing population, which is what relapse comes from.", "correct": false},
  {"label": "Tell him he must continue, without explaining why", "feedback": "Instruction without explanation is the weakest form of adherence support. He will stop anyway, just without telling you.", "correct": false}]},
 "s2": {"text": "He asks what will actually happen if he stops. What is the honest answer?", "choices": [
  {"label": "A real chance of relapse, and if it relapses it can come back resistant, which means longer and harder treatment", "next": "s3"},
  {"label": "Nothing, probably", "feedback": "This is both untrue and unhelpful: it removes his reason to continue.", "correct": false}]},
 "s3": {"text": "He completes six months and is cured.", "end": "The conversation at week 6 is part of the treatment, not an interruption to it."}}}
```

## Take it away

- The standard regimen is 2HRZE / 4HR, with doses by weight.
- Isoniazid kills fastest; rifampicin and pyrazinamide do the sterilising work that sets the duration.
- Ethambutol's job is to protect the others against undetected isoniazid resistance.
- Fixed-dose combinations exist to prevent selective non-adherence to one drug.
- Weight at every visit is both a dosing requirement and a good marker of response.

## Check yourself

```reveal
[
 {"q": "Why is losing rifampicin so serious?", "a": "Rifampicin is the sterilising backbone. Without it the regimen cannot be short, which is why rifampicin resistance defines a different disease category with a different treatment."},
 {"q": "What is ethambutol actually for?", "a": "It is a companion drug. Its main role is to protect the regimen if isoniazid resistance is present but undetected."},
 {"q": "Why are fixed-dose combinations preferred?", "a": "They make it impossible to take some drugs and not others, which removes a route to acquired resistance, and they simplify dosing."}
]
```

## Key terms

| Term | Common misreading | What it means |
| --- | --- | --- |
| 2HRZE / 4HR | A product name | Months and drug initials for the two phases |
| Companion drug | A filler | A drug included mainly to protect the others from resistance |
| Fixed-dose combination | A convenience | A safeguard against partial adherence |
| Smear conversion | Cure | A milestone of response, not the end of treatment |

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
- WHO operational handbook on tuberculosis, Module 3: diagnosis. Latest edition. [WHO](https://www.who.int/publications/b/72768)
- Mitchison DA. The action of antituberculosis drugs in short-course chemotherapy. *Tubercle* 1985. [PMID 3931319](https://pubmed.ncbi.nlm.nih.gov/3931319/) · [DOI](https://doi.org/10.1016/0041-3879(85)90040-6)
- Dorman SE et al. Four-month rifapentine regimens with or without moxifloxacin for tuberculosis (Study 31/A5349). *N Engl J Med* 2021. [PMID 33951360](https://pubmed.ncbi.nlm.nih.gov/33951360/) · [DOI](https://doi.org/10.1056/NEJMoa2033400)
