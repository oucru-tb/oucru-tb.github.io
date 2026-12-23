# Vocabulary for mixed teams

> The same word means three different things, and the gap is where patients get hurt.

**Phase:** 00 How to read about TB
**Type:** Learn
**Prerequisites:** 00-01
**Time:** ~40 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

In a TB meeting, a bioinformatician says "we found resistance", a microbiologist says "the isolate is resistant", and a clinician says "the patient has resistant TB". These are three different claims, and the gap between them is where patients get the wrong treatment.

The same words mean different things in the three disciplines. This lesson is a translation table.

## The concept

### Words that mean different things

| Word | To a bioinformatician | To a microbiologist | To a clinician |
| --- | --- | --- | --- |
| **Resistance** | A variant in a gene associated with resistance in a catalogue | Growth above the critical concentration in a validated assay | A patient whose regimen will fail unless it is changed |
| **Sensitivity** | Of a variant caller: what fraction of true variants are found | Of a test: what fraction of true cases are detected | Of a patient: a susceptible organism, confusingly also called "sensitive" |
| **Coverage** | Depth of sequencing reads at a position | How much of the specimen the method examines | What proportion of the eligible population received the service |
| **Positive** | A variant call passing filters | Growth, or a detected signal | A diagnosis, with consequences for a person |
| **Sample** | A sequenced dataset | A specimen from a patient | The patient episode |
| **Strain** | A genome or an assembly | A culture isolate | Usually the infection as a whole |
| **Clone** | Identical sequences | Colonies from one organism | Rarely used |

"Sensitive" is the worst offender. In the laboratory and clinic it means the organism is killed by the drug. In diagnostics it means the test detects disease. These are unrelated. When in doubt, say **susceptible** for the organism and **sensitivity of the test** for the test.

### Words that look technical but are not standardised

- **Mixed infection**, **heteroresistance** and **within-host diversity** overlap and are used loosely. Say what you measured: two lineages in one specimen, or a minority variant at 12% allele frequency.
- **Failure** has a WHO programme definition. Do not use it loosely for "not getting better".
- **Cluster** means statistically linked in genomics, epidemiologically linked in field work, and geographically close in a surveillance report.

### How to avoid the mistake

Three habits prevent most of the confusion:

1. **State the evidence, not the conclusion.** "A *katG* S315T mutation was found" rather than "isoniazid-resistant". The second is an interpretation; say it separately, with its basis.
2. **Name the method with the result.** "Resistant by MGIT at the critical concentration" and "predicted resistant by the WHO catalogue, version 2" are different claims with different error rates.
3. **Say what you will do, and let the others correct you.** "So I will treat this as rifampicin-resistant and start the shorter regimen" invites the microbiologist to say that the result needs confirmation.

### The asymmetry worth remembering

A genomic prediction of **resistance** is usually more reliable than a genomic prediction of **susceptibility**, because catalogues are built from known resistance mutations, and an unlisted variant is not the same as no resistance. Clinicians commonly read a report's "susceptible" as a guarantee. It is an absence of evidence of resistance in the regions examined.

## See it in practice

A sequencing report says: *rpoB* L430P detected; predicted rifampicin resistant. The phenotypic MGIT result says rifampicin susceptible.

Both are correct, and neither is a laboratory error. L430P is one of the borderline *rpoB* mutations that confer low-level resistance, often missed at the critical concentration. The useful conversation is not "which test is wrong" but "what does the patient need", and the answer is usually to treat as rifampicin-resistant. Lesson 05-11 covers this case in depth.

## Take it away

- The same word means different things in bioinformatics, microbiology and the clinic.
- Say **susceptible** for the organism; reserve **sensitivity** for a test.
- State the evidence and the method with any result, not just the conclusion.
- Genomic resistance predictions are stronger than genomic susceptibility predictions.
- When a genotype and a phenotype disagree, the question is what the patient needs, not which machine is right.

## Key terms

**Susceptible versus sensitive**, **critical concentration**, **allele frequency**, **cluster**, **predicted resistance**.


## Check yourself

## Further reading

- WHO. Catalogue of mutations in Mycobacterium tuberculosis complex and their association with drug resistance. Latest edition. [WHO](https://www.who.int/publications/i/item/9789240124653)
- Van Deun A et al. Rifampin drug resistance tests for tuberculosis: challenging the gold standard. *J Clin Microbiol* 2013. [PMID 23761144](https://pubmed.ncbi.nlm.nih.gov/23761144/) · [DOI](https://doi.org/10.1128/JCM.00553-13)
