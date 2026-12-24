# OUCRU TB Knowledge Library: tuberculosis from biology to the bedside

[Tiếng Việt](README.vi.md)

A free, bilingual (English and Vietnamese) knowledge library on tuberculosis for bioinformaticians, microbiologists and clinicians. It runs from the biology of *M. tuberculosis* through the laboratory and the clinic to public health. This is a knowledge course: no programming is needed.

> 177 readings · 15 phases · about 160 hours · English and Vietnamese

**Status:** early draft. 27 readings are written in both languages (all of Phase 01, the immunology core of Phase 03 and pilot readings). Every written lesson cites PubMed-indexed papers or official WHO documents; the rest are planned. See [ROADMAP.md](ROADMAP.md).

## Open the website

No server is needed. Open `site/index.html` in any browser (double-click it). After editing a reading, run `python scripts/build_site.py` to refresh the site, then reload the page.

To publish later on GitHub Pages, push to a repository and enable Pages with "GitHub Actions" as the source; `.github/workflows/pages.yml` builds and deploys the `site/` folder. On a free GitHub plan the repository must be public for Pages to work.

## Choose a track for your role

Everyone starts with the same shared core, phases 00 to 03, then follows the readings chosen for their job.

| Role | Who it is for | Readings | Path |
| --- | --- | --- | --- |
| TB physician | Doctors who diagnose and treat TB in TB, respiratory, infectious disease, HIV or paediatric clinics, from district to provincial level. | 85 | [tb-physician.json](learning-paths/tb-physician.json) |
| TB laboratory scientist | Microbiologists and laboratory technicians working in TB culture, molecular or reference laboratories. | 52 | [lab-scientist.json](learning-paths/lab-scientist.json) |
| Genomics bioinformatician | Bioinformaticians and data scientists who analyse M. tuberculosis sequencing data for resistance, surveillance or research. | 63 | [genomics-bioinformatician.json](learning-paths/genomics-bioinformatician.json) |
| Immunology and cell biology researcher | Laboratory scientists and PhD students studying host–pathogen interaction, immune responses, biomarkers or vaccines. | 37 | [immunology-researcher.json](learning-paths/immunology-researcher.json) |
| Clinical research and trial staff | Research physicians, study coordinators and trial staff who design, run or interpret TB diagnostic and treatment studies. | 40 | [clinical-researcher.json](learning-paths/clinical-researcher.json) |
| TB programme and public health officer | Staff of national and provincial TB programmes, epidemiologists and public health officers who plan screening, prevention and surveillance. | 35 | [programme-officer.json](learning-paths/programme-officer.json) |

## Contents

| # | Phase | Readings | Tracks |
| --- | --- | --- | --- |
| 00 | [How to read about TB](phases/00-how-to-learn-tb/README.md) | 6 | All tracks |
| 01 | [TB in one week](phases/01-tb-in-one-week/README.md) | 8 | All tracks |
| 02 | [Biology of M. tuberculosis](phases/02-biology-of-mtb/README.md) | 12 | All tracks |
| 03 | [Host, transmission and immunity](phases/03-host-transmission-immunity/README.md) | 16 | All tracks |
| 04 | [Genomics concepts for TB](phases/04-genomics-concepts/README.md) | 12 | Bioinformatician, Microbiologist |
| 05 | [Drug resistance: mechanisms to prediction](phases/05-drug-resistance/README.md) | 12 | All tracks |
| 06 | [Molecular epidemiology and transmission](phases/06-molecular-epidemiology/README.md) | 10 | Bioinformatician, Microbiologist |
| 07 | [Advanced genomics and data-driven tools](phases/07-advanced-genomics/README.md) | 10 | Bioinformatician |
| 08 | [Functional genomics and drug discovery](phases/08-functional-genomics-drug-discovery/README.md) | 10 | Bioinformatician |
| 09 | [Host response and omics](phases/09-host-response-and-omics/README.md) | 10 | Immunology researcher, Bioinformatician, Clinical researcher |
| 10 | [Host-pathogen interaction](phases/10-host-pathogen-interaction/README.md) | 10 | Immunology researcher, Bioinformatician |
| 11 | [Laboratory diagnosis](phases/11-laboratory-diagnosis/README.md) | 14 | Microbiologist, Clinician |
| 12 | [Clinical TB: presentation and diagnosis](phases/12-clinical-presentation-diagnosis/README.md) | 12 | Clinician |
| 13 | [Treatment and care](phases/13-treatment-and-care/README.md) | 16 | Clinician |
| 14 | [Public health and research](phases/14-public-health-research/README.md) | 12 | All tracks |

## How each reading works

Each reading has the same sections: The problem, The concept, See it in practice, Take it away, Check yourself, Key terms and Further reading. Lesson types are Learn (concepts), Bench (lab results), Genome (genomic reports) and Case (patient vignettes). See [LESSON_TEMPLATE.md](LESSON_TEMPLATE.md).

## Important

This library is for education. It does not replace national or local guidelines or clinical judgement. Every clinical reading states the guideline version it follows. All patient cases are synthetic or from openly licensed published cases.

## Contributing and review

See [CONTRIBUTING.md](CONTRIBUTING.md) and [REVIEWERS.md](REVIEWERS.md). Text is licensed under [CC BY 4.0](LICENSE).

The structure of this library is inspired by [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch).
