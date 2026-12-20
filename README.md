# OUCRU TB Course: tuberculosis from biology to the bedside

[Tiếng Việt](README.vi.md)

A free, bilingual (English and Vietnamese) course on tuberculosis for bioinformaticians, microbiologists and clinicians. It runs from the biology of *M. tuberculosis* through the laboratory and the clinic to public health. This is a knowledge course: no programming is needed.

> 156 lessons · 14 phases · about 160 hours · English and Vietnamese

**Status:** early draft. 27 lessons are written in both languages (all of Phase 01, the immunology core of Phase 03 and pilot lessons). Every written lesson cites PubMed-indexed papers or official WHO documents; the rest are planned. See [ROADMAP.md](ROADMAP.md).

## Open the website

No server is needed. Open `site/index.html` in any browser (double-click it). After editing lessons, run `python scripts/build_site.py` to refresh the site, then reload the page.

To publish later on GitHub Pages, push to a repository and enable Pages with "GitHub Actions" as the source; `.github/workflows/pages.yml` builds and deploys the `site/` folder. On a free GitHub plan the repository must be public for Pages to work.

## Choose your track

Everyone starts with Phases 00 to 03, then follows one track and meets again at the capstones.

| Track | You will be able to | Path |
| --- | --- | --- |
| Bioinformatician | Explain and critically judge TB WGS and tNGS results, and discuss them with lab and clinical colleagues | [bioinformatician.json](learning-paths/bioinformatician.json) |
| Microbiologist | Choose and interpret phenotypic and molecular DST, understand lab QA, and read a WGS report critically | [microbiologist.json](learning-paths/microbiologist.json) |
| Clinician | Diagnose and manage drug-susceptible, drug-resistant, HIV-associated, paediatric and latent TB using current WHO guidance | [clinician.json](learning-paths/clinician.json) |
| Cell biology & immunology | Explain how M. tuberculosis meets innate and adaptive immunity, why inflammation must be balanced, and how vaccines and tissue studies work | [immunologist.json](learning-paths/immunologist.json) |

## Contents

| # | Phase | Lessons | Tracks |
| --- | --- | --- | --- |
| 00 | [How to learn TB](phases/00-how-to-learn-tb/README.md) | 6 | All tracks |
| 01 | [TB in one week](phases/01-tb-in-one-week/README.md) | 8 | All tracks |
| 02 | [Biology of M. tuberculosis](phases/02-biology-of-mtb/README.md) | 12 | All tracks |
| 03 | [Host, transmission and immunity](phases/03-host-transmission-immunity/README.md) | 16 | All tracks |
| 04 | [Genomics concepts for TB](phases/04-genomics-concepts/README.md) | 12 | Bioinformatician, Microbiologist |
| 05 | [Drug resistance: mechanisms to prediction](phases/05-drug-resistance/README.md) | 12 | All tracks |
| 06 | [Molecular epidemiology and transmission](phases/06-molecular-epidemiology/README.md) | 10 | Bioinformatician, Microbiologist |
| 07 | [Advanced genomics and data-driven tools](phases/07-advanced-genomics/README.md) | 10 | Bioinformatician |
| 08 | [Functional genomics and drug discovery](phases/08-functional-genomics-drug-discovery/README.md) | 10 | Bioinformatician |
| 09 | [Laboratory diagnosis](phases/09-laboratory-diagnosis/README.md) | 14 | Microbiologist, Clinician |
| 10 | [Clinical TB: presentation and diagnosis](phases/10-clinical-presentation-diagnosis/README.md) | 12 | Clinician |
| 11 | [Treatment and care](phases/11-treatment-and-care/README.md) | 16 | Clinician |
| 12 | [Public health and research](phases/12-public-health-research/README.md) | 12 | All tracks |
| 13 | [Capstones](phases/13-capstones/README.md) | 6 | All tracks |

## How each lesson works

Each lesson has the same sections: The problem, The concept, See it in practice, Take it away, Check yourself, Key terms and Further reading. Lesson types are Learn (concepts), Bench (lab results), Genome (genomic reports) and Case (patient vignettes). See [LESSON_TEMPLATE.md](LESSON_TEMPLATE.md).

## Important

This course is for education. It does not replace national or local guidelines or clinical judgement. Every clinical lesson states the guideline version it follows. All patient cases are synthetic or from openly licensed published cases.

## Contributing and review

See [CONTRIBUTING.md](CONTRIBUTING.md) and [REVIEWERS.md](REVIEWERS.md). Text is licensed under [CC BY 4.0](LICENSE).

The structure of this course is inspired by [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch).
