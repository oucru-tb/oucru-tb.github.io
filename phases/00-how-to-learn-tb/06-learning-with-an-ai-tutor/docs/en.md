# Learning with an AI tutor

> A tutor you check, never a source you quote.

**Phase:** 00 How to learn TB
**Type:** Learn
**Prerequisites:** 00-05
**Time:** ~35 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A colleague asks a chatbot for the current MDR-TB regimen. It answers fluently, with a confident paragraph, a plausible reference and a dose. The regimen it names was superseded three years ago, the reference does not exist, and the dose is wrong for a child.

Language models are now part of how people learn medicine, including this compendium. Used carelessly they produce confident, well-written error. Used carefully they are the best study partner most of us will ever have. The difference is entirely in how you use them.

## The concept

### What they are good at, and why

A language model predicts text. That makes it genuinely useful for things where **you can check the answer**, and risky for things where you cannot.

Good uses in TB learning:

- **Explaining a concept at a level you choose.** "Explain why rifampicin resistance is almost always in an 81 bp region, to someone who knows basic genetics."
- **Rephrasing something you half understand**, then telling it which part you did not follow.
- **Generating practice questions** on a topic, then arguing with its answers.
- **Translating terminology** between bioinformatics, microbiology and the clinic — the subject of lesson 00-05.
- **Drafting**, then editing: a summary, a teaching slide, a letter.
- **Finding the name of something you can describe but cannot name.** "The test where you add a dye and the mycobacteria stay red after acid alcohol."

### What they are bad at, and why

- **References.** Models generate plausible-looking citations that do not exist, or attach a real DOI to the wrong paper. Never cite a reference a model gave you without resolving it yourself in PubMed. The citation-checking habit from lesson 00-03 applies directly.
- **Current guidelines.** Training data has a cutoff, and TB guidance changes faster than that cutoff. Anything about regimens, doses or diagnostic algorithms must come from the current WHO module or your national guideline.
- **Doses and thresholds.** These are exactly the facts that sound confident and are easy to get subtly wrong.
- **Local epidemiology.** Numbers for your province are not in any training set.
- **Agreeing with you.** Models tend to accept a premise you supply. If you ask "why does X cause Y", you will often get an answer even when X does not cause Y.

### The habit that makes it safe

Use a model as a **tutor you check**, never as a source you quote.

1. Ask it to explain, not to decide.
2. Ask for its reasoning, then look for the step you can test.
3. Verify every factual claim that would change what you do: the guideline from the guideline, the paper from PubMed, the local number from your programme.
4. State the premise you are unsure of, explicitly: "I think, but am not sure, that this patient's Xpert was Ultra. Does that change your answer?"
5. Ask it to argue the opposite case. This is the single most useful prompt in learning: "What is the strongest argument that this conclusion is wrong?"

### Patient data

Do not put identifiable patient data into a general-purpose model. Names, dates of birth, record numbers, photographs and unusual combinations of details are all identifying. Describe the clinical problem without them. This is a rule of information governance, not a matter of personal judgement, and your institution almost certainly has a policy on it.

### How to use it with this compendium

Reasonable: ask it to quiz you on a lesson you have read; ask it to explain a figure in your own words; ask it to compare two regimens *and then check that comparison against lesson 13-06*.

Not reasonable: ask it what the current regimen is and act on the answer.

## See it in practice

You ask a model about treatment for a pregnant woman with MDR-TB. It gives a clear answer naming BPaLM.

Check it against lesson 13-06 and the current Module 4 guidelines: pretomanid data in pregnancy are limited, and BPaLM is not the usual first choice. The model's answer was fluent, structured and wrong in the way that matters. The useful follow-up is not to abandon the tool but to ask: "What evidence exists for pretomanid in pregnancy, and what does WHO say?" — and then go and read what WHO says.

## Take it away

- Use a model to explain, rehearse and rephrase; not to decide, and not as a source.
- Never cite a reference a model produced without resolving it yourself.
- Guidelines, doses, thresholds and local numbers come from the guideline, not the model.
- Ask it to argue against its own answer.
- Keep identifiable patient data out of general-purpose models.

## Key terms

**Hallucinated citation**, **training cutoff**, **premise acceptance**, **information governance**, **verification**.


## Check yourself

## Further reading

- WHO consolidated guidelines on tuberculosis, Module 4: treatment. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240107243)
