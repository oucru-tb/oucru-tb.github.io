# The biology behind TST and IGRA

> Both tests ask the same question: do your T cells remember TB?

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A medical student vaccinated with BCG has a 12 mm skin test. A man with HIV and miliary TB has a negative IGRA. Both results make sense once you know what the tests measure.

## The concept

Both tests detect **T-cell memory** of mycobacterial antigens. Neither detects bacteria.

| | Tuberculin skin test (TST) | Interferon-gamma release assay (IGRA) |
| --- | --- | --- |
| Antigen | PPD: a crude mix of over 200 mycobacterial proteins | ESAT-6 and CFP-10 (and in some tests TB7.7), encoded in the RD1 region |
| Where | Injected into the skin; induration read at 48 to 72 hours | Blood incubated with antigens in the lab; IFN-γ measured |
| BCG cross-reaction | Yes, especially if BCG given after infancy or repeated | No: RD1 is deleted from all BCG strains |
| Most NTM cross-reaction | Yes | No, except *M. kansasii*, *M. marinum*, *M. szulgai* |
| Visits | Two | One |

**RD1** (region of difference 1) is present in *M. tuberculosis* but lost from all BCG strains during their development. That is why IGRAs are more specific in BCG-vaccinated people.

Both tests can be **falsely negative** when T cells are depleted or anergic: advanced HIV, severe TB itself, malnutrition, steroids, young infants.

```reveal
[
 {"q": "Why might a BCG-vaccinated student have a positive TST but negative IGRA?", "a": "PPD shares antigens with BCG, while ESAT-6 and CFP-10 are absent from BCG. The TST reaction may be from BCG, not TB infection."},
 {"q": "Why can IGRA be negative in miliary TB with advanced HIV?", "a": "The test needs functioning T cells to release IFN-γ. Severe immune suppression or overwhelming disease can blunt the response."}
]
```

## See it in practice

```media
{"items": [{"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Mantoux_test.jpg", "href": "https://commons.wikimedia.org/wiki/File:Mantoux_test.jpg", "title": "Reading a Mantoux test", "note": "Measure the induration across the forearm, not the redness.", "credit": "Public domain, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/IDR%2B.jpg", "href": "https://commons.wikimedia.org/wiki/File:IDR%2B.jpg", "title": "A positive tuberculin skin test, 15 mm", "note": "The induration is read between 48 and 72 hours.", "credit": "Grook Da Oger, CC BY-SA 3.0, Wikimedia Commons"}, {"kind": "image", "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png", "href": "https://commons.wikimedia.org/wiki/File:Interferon-gamma-based-in-vitro-assays-IGRA-A-Mycobacterium-tuberculosis.png", "title": "How an IGRA works", "note": "A published diagram of the assay: peptides specific to MTBC stimulate the patient’s T cells, and released IFN-γ is measured.", "credit": "Chloé Albert-Vega,Dina M. Tawfik, Sophie Trouillet-Assant, L, CC BY-SA 4.0, Wikimedia Commons"}]}
```

- Neither test separates infection from disease, and neither predicts well who will progress. Their main use is to find people with TB infection who may benefit from preventive treatment.
- Newer skin tests using ESAT-6 and CFP-10 antigens (TBST) are endorsed by WHO as an alternative to TST and IGRA.
- A negative test never rules out active TB in a sick patient.

## Take it away

- TST and IGRA measure T-cell memory, not bacteria.
- IGRA antigens come from RD1, absent from BCG, so IGRA avoids BCG cross-reaction.
- Both can be negative in severe immune suppression and in active TB.
- Neither distinguishes infection from disease.

## Check yourself

```quiz
[
 {"q": "Which antigens does an IGRA use?", "options": ["PPD", "ESAT-6 and CFP-10", "Lipoarabinomannan", "Mycolic acids"], "answer": 1, "explain": "ESAT-6 and CFP-10 are encoded in RD1."},
 {"q": "A negative IGRA in a patient with cough, fever and a cavity on X-ray means…", "options": ["TB is excluded", "TB is still likely; test sputum", "The patient has NTM", "BCG has worked"], "answer": 1, "explain": "IGRA is not a diagnostic test for active TB."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| IGRA | Blood test for TB disease | Blood test for T-cell memory of TB antigens |
| RD1 | A gene for drug resistance | A genome region present in M. tuberculosis but deleted from BCG |
| Anergy | Being tired | Failure of T cells to respond to antigens they should recognise |

## Further reading

- Pai M et al. Gamma interferon release assays for detection of Mycobacterium tuberculosis infection. *Clin Microbiol Rev* 2014. [PMID 24396134](https://pubmed.ncbi.nlm.nih.gov/24396134/) · [DOI](https://doi.org/10.1128/CMR.00034-13)
- WHO consolidated guidelines on tuberculosis, Module 3: diagnosis, tests for TB infection. 2022. [WHO](https://www.who.int/publications/i/item/9789240056084)
