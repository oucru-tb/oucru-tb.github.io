# New drug classes

> How a class develops, told through the search for a better linezolid.

**Phase:** 08 Functional genomics and drug discovery
**Type:** Learn
**Prerequisites:** 08-08
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

Linezolid is part of the regimen that cures extensively drug-resistant tuberculosis. It also causes **myelosuppression and mitochondrial toxicity**, serious enough that doses are reduced or the drug is stopped ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818), lesson 11-06).

The obvious response is to find a better oxazolidinone. This lesson follows that search, as a case study in how a new drug class develops.

## The concept

### Why a class, not a drug

Linezolid is a **repurposed oxazolidinone**, developed for other bacteria and brought into tuberculosis treatment ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818)). Once a scaffold is known to work, the chemistry of lesson 08-06 can produce relatives, each a different point in the trade-off between efficacy and toxicity.

A systematic search of the literature identified eight oxazolidinones besides linezolid: **sutezolid, tedizolid, delpazolid, eperezolid, radezolid, contezolid, posizolid and TBI-223**, with 32 preclinical and 21 clinical studies between them ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818)).

```media
{"items": [{"kind": "image", "src": "media/oxazolidinone-structures.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11207443/", "title": "Structures of linezolid and seven other oxazolidinones studied for TB", "note": "The five-membered ring with oxygen and nitrogen is shared by the whole class. The groups on either side vary, and that is where differences in potency and toxicity come from. Radezolid is not shown.", "credit": "Chen RH et al., Pharmaceutics 2024;16:818, Figure 1. CC BY 4.0.", "w": 773, "h": 337}]}
```

### Where each one stands

| Compound | Status |
| --- | --- |
| Linezolid | In use; expected to remain the mainstay |
| Sutezolid | Completed early phase 2, better safety, equal or superior efficacy |
| Delpazolid | Completed early phase 2, better safety, equal or superior efficacy |
| Tedizolid | Promising preliminary results |
| TBI-223 | Promising preliminary results |
| Contezolid, radezolid | Positive preclinical outcomes |
| Eperezolid, posizolid | **Did not** give positive preclinical outcomes |

**All the novel oxazolidinones except posizolid and eperezolid gave positive preclinical results** ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818)). Two of eight failed before reaching people, and the remaining six are spread across preclinical and early clinical stages. That is the normal shape of a drug class.

The review's conclusion is worth stating plainly: **linezolid is expected to continue as the mainstay**, with renewed interest in drug monitoring ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818)). A class with six viable relatives has not yet replaced its first member.

### The two oxazolidinones furthest ahead

According to [Marais 2026](https://doi.org/10.1016/j.lanmic.2026.101442), in the PanACEA SUDOCU-01 trial sutezolid showed strong bactericidal activity and was better tolerated than linezolid. In DECODE-01 the optimal dose of delpazolid was identified as 1,200 mg a day. Both remain in phase 2, so there are no data showing that they can replace linezolid in a regimen.

### Therapeutic drug monitoring as the alternative answer

Linezolid has **complex pharmacokinetics that differ between patients**, which makes it a good candidate for drug monitoring and dose optimisation ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818)).

Monitoring is currently used to measure **trough concentrations** as a way of detecting toxicity. The review argues for a shift to **proactive monitoring for dose optimisation rather than toxicity detection**, which would guide dosing while avoiding toxicity in the first place ([Chen 2024](https://doi.org/10.3390/pharmaceutics16060818)).

This is a general point. When a drug's problem is that the same dose produces different exposures in different people, measuring the exposure can be an alternative to replacing the drug.

### The other new classes

Beyond oxazolidinones ([Cross 2025](https://doi.org/10.1097/QCO.0000000000001156)):

- **Diarylquinolines.** Bedaquiline, and the next-generation analogues of lesson 08-08. Resistance is thought to be mediated by mutations in **Rv0678**, a regulator of the MmpL5-MmpS5 efflux pump system (lesson 05-06). Bedaquiline resistance is **expected to increase with expanded global use**, outcomes of bedaquiline-resistant tuberculosis are poor, and this underlines the need for careful stewardship and continued development of new classes ([Cross 2025](https://doi.org/10.1097/QCO.0000000000001156)).
- **Nitroimidazoles.** Delamanid and pretomanid, developed after certain nitroimidazole derivatives were found active. Pretomanid is the core of BPaL and BPaLM (lesson 11-06).
- **Higher-dose rifamycins**, a different strategy: using an existing drug better rather than finding a new one.

### What counts as success

The trials that defined current practice measured different things ([Cross 2025](https://doi.org/10.1097/QCO.0000000000001156)):

- **SHINE** showed four months of standard treatment was as effective as six for non-severe, smear-negative, drug-susceptible tuberculosis in children, which improved adherence and reduced treatment burden, and informed WHO recommendations.
- Combinations of **bedaquiline, linezolid, a fluoroquinolone and pyrazinamide**, with or without a fifth drug, are highly effective for multidrug-resistant tuberculosis.

Shortening is a form of success distinct from higher cure rates. A regimen that cures the same proportion in four months rather than six has improved treatment.

### A different route: change the delivery, not the drug

Everything above looks for new molecules. There is another route under way: keep the active compound, or nearly so, and change the formulation into a **long-acting injectable**. A consensus report from an expert workshop convened by Medicines for Malaria Venture and the Gates Foundation sets out where this stands for tuberculosis and malaria ([Long-acting Injectable Workshop Group 2026](https://doi.org/10.12688/gatesopenres.16401.1)).

The case comes from HIV. Replacing daily tablets with injections of cabotegravir plus rilpivirine every two months was a major advance, and twice-yearly lenacapavir for pre-exposure prophylaxis was transformative for people who struggle with adherence. The question is whether the same can be done for tuberculosis, where standard treatment is still at least six months of daily tablets.

The current vision for tuberculosis is **a one to two month oral induction phase, then a long-acting injectable covering at least two months, for a total treatment duration of at most four months**.

The technical problems are not small.

- The current hypothesis is that **at least two drugs with long half-lives must be present in caseous lesions simultaneously throughout the dosing interval** in order to kill the tolerant populations. The continuation phase therefore needs compounds that are both potent and able to penetrate lesions.
- The physicochemical requirements are **the opposite of those for an oral drug**. Low aqueous solubility, a drawback in oral development, is an advantage here because it prolongs retention in the depot at the injection site.
- Long-acting injectables show flip-flop pharmacokinetics, meaning **the absorption rate from the injection site, not elimination, determines how long the drug persists**. This is the largest source of uncertainty in going from animals to humans, and the experts recommend presenting predicted doses as a range spanning best and worst case assumptions.
- Other practical requirements include injectability through a 22 to 25 gauge needle, no cold chain, stability in tropical climates, and no severe injection site reactions.

One risk specific to this form is also noted: as concentrations fall at the end of a dosing interval, bacteria may be exposed to subtherapeutic levels for a long stretch, which favours the emergence of resistance.

## See it in practice

A programme asks whether to replace linezolid with sutezolid in its multidrug-resistant tuberculosis regimen.

Sutezolid completed early phase 2 with better safety and equal or superior efficacy, which is encouraging but is not a phase 3 result, and the regimen it would enter was built around linezolid. The reviews expect linezolid to remain the mainstay. The practical improvement available now is proactive therapeutic drug monitoring to optimise the linezolid dose rather than only to detect toxicity.

## Take it away

- Linezolid causes myelosuppression and mitochondrial toxicity, which motivated a search for better oxazolidinones.
- Eight were identified; posizolid and eperezolid failed preclinically, and sutezolid and delpazolid completed early phase 2 with better safety and equal or superior efficacy.
- Linezolid is still expected to remain the mainstay, with renewed interest in drug monitoring.
- Its pharmacokinetics differ between patients, so proactive monitoring for dose optimisation, not only toxicity detection, is proposed.
- Bedaquiline resistance, mediated by Rv0678 mutations, is expected to increase with expanded use, and outcomes are poor, which is why new classes are still needed.
- Long-acting injectables are another route: the same active compound in a different formulation, with a vision of one to two months oral then injectable, at most four months in total.
- Their physicochemical requirements are the opposite of an oral drug, and falling concentrations at the end of a dosing interval are a resistance risk.

## Check yourself

```quiz
[
 {"q": "Eight oxazolidinones besides linezolid were identified. What happened to them?", "options": ["All eight reached phase 3 and now await approval", "Six did well in preclinical work, and two did not", "None of the eight gave positive preclinical results", "All eight have replaced linezolid in regimens"], "answer": 1, "explain": "Two of eight failed before reaching people; the rest are spread across preclinical and early clinical stages. The two that failed were posizolid and eperezolid; sutezolid and delpazolid completed early phase 2."},
 {"q": "What change in therapeutic drug monitoring of linezolid do the reviews propose?", "options": ["Stopping it, as drug levels are unrelated to toxicity", "Monitoring to optimise the dose, not only to find toxicity", "Monitoring only children, as adults tolerate it well", "Measuring only peak levels, as troughs carry no meaning"], "answer": 1, "explain": "Optimising the dose avoids toxicity rather than detecting it after it occurs."},
 {"q": "Why is bedaquiline resistance a concern despite the drug's effectiveness?", "options": ["The drug is no longer produced in many countries", "It will grow with wider use, and outcomes are poor", "It affects only children who have severe TB", "It spreads to other bacteria on a plasmid"], "answer": 1, "explain": "This is why stewardship and continued development of new classes are both needed. This resistance usually comes through mutations in Rv0678."},
 {"q": "What did the SHINE trial establish, and why does it count as success?", "options": ["That adding a new drug raises the cure rate in children", "That 4 months is as good as 6 in children with mild TB", "That children need longer treatment than adults to stay well", "That linezolid can be left out of regimens for children"], "answer": 1, "explain": "Shortening is a form of success distinct from raising the cure rate. This applies to drug-susceptible, smear-negative disease; the shorter course improves adherence."}
]
```

## Key terms

```flashcards
[
 {"front": "Repurposed drug", "back": "A drug developed for another indication and brought into tuberculosis treatment. Linezolid is the main example."},
 {"front": "Linezolid toxicity", "back": "Myelosuppression and mitochondrial toxicity, serious enough to force dose reduction or stopping, which drives the search for alternative oxazolidinones."},
 {"front": "Therapeutic drug monitoring", "back": "Measuring drug concentrations in a patient. Currently used for linezolid trough levels to detect toxicity; proposed as proactive dose optimisation instead."},
 {"front": "Rv0678", "back": "A regulator of the MmpL5-MmpS5 efflux pump system. Mutations in it are thought to mediate bedaquiline resistance."},
 {"front": "Treatment shortening", "back": "A form of success distinct from higher cure rates. SHINE showed four months was as effective as six in children with non-severe, smear-negative disease."}
]
```

## Further reading

- Chen RH et al. New Oxazolidinones for Tuberculosis: Are Novel Treatments on the Horizon? *Pharmaceutics* 2024. [PMID 38931939](https://pubmed.ncbi.nlm.nih.gov/38931939/) · [DOI](https://doi.org/10.3390/pharmaceutics16060818)
- Cross GB. New drugs for the management of tuberculosis. *Curr Opin Infect Dis* 2025. [PMID 40990707](https://pubmed.ncbi.nlm.nih.gov/40990707/) · [DOI](https://doi.org/10.1097/QCO.0000000000001156)
- Marais BJ et al. Advances in tuberculosis treatment: novel regimens, new drug pipelines, host-directed therapies, and updated management guidelines. *Lancet Microbe* 2026. [PMID 42526491](https://pubmed.ncbi.nlm.nih.gov/42526491/) · [DOI](https://doi.org/10.1016/j.lanmic.2026.101442)
- Long-acting Injectable Workshop Group. Long-acting injectables for global health: drug development considerations and applications in malaria and tuberculosis. *Gates Open Res* 2026. [PMID 42892766](https://pubmed.ncbi.nlm.nih.gov/42892766/) · [DOI](https://doi.org/10.12688/gatesopenres.16401.1) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13668881/)
