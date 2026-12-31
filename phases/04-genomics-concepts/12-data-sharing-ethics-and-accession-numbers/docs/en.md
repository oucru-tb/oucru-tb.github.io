# Data sharing, ethics and accession numbers

> Two papers, the same cost. One can be built on; the other cannot.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-01
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A paper reports 340 *M. tuberculosis* genomes from a national survey. You want to compare your 60 local isolates against them. The methods section gives a project accession. You download the reads, and your analysis starts where theirs ended.

A different paper from the same year reports 280 genomes and gives no accession at all. Its conclusions cannot be checked and its data cannot be reused. The two papers cost about the same to produce.

## The concept

### Accession numbers, and what each one points to

Sequencing data goes into one of two mirrored archives: the **European Nucleotide Archive (ENA)** in Europe, or the **Sequence Read Archive (SRA)** at NCBI. Submitting to one makes the data available through the other.

The identifiers nest:

| Prefix | Level | What it is |
| --- | --- | --- |
| PRJEB / PRJNA | Project (BioProject) | the whole study |
| SAMEA / SAMN | Sample (BioSample) | one isolate, with its metadata |
| ERX / SRX | Experiment | one library preparation |
| ERR / SRR | Run | one set of reads, the file you download |

A paper that gives only a project accession is usable. One that gives run accessions for each isolate is better, because it links each genome to the isolate it came from.

### Metadata is what makes the data reusable

Reads without context answer almost nothing. The minimum useful metadata for a TB genome: country and, where it does not identify anyone, region; year of collection; whether the isolate came from a new or previously treated episode; drug susceptibility results if available; and the sequencing platform and library preparation.

Sequencing data from an isolate is **not** human genomic data, which is the usual reason a dataset is restricted. But the metadata can still identify a person: a rare resistance pattern, a precise location and a date together can single out one patient in a district. This is why location is usually reported at province or country level, not finer.

### The FAIR principles in one line each

- **Findable:** the data has a persistent identifier and is indexed.
- **Accessible:** it can be retrieved with an open, free protocol.
- **Interoperable:** it uses formats and vocabularies others already use.
- **Reusable:** it carries enough metadata and a clear licence for someone else to use it.

Depositing reads in ENA with complete BioSample metadata satisfies all four with no extra work. The common failure is the last one: data deposited but with metadata so thin nobody can use it.

### Who benefits, and who has historically not

A review of data sharing in collaborative human genomic research in low- and middle-income countries screened 2,061 articles and included 11 ([Ekusai-Sebatta 2026](https://doi.org/10.1371/journal.pone.0354471)). The study concerns human genomic data rather than bacterial data, so the specific consent issues do not transfer directly. What does transfer is the pattern of concerns it documents:

- **Ethical:** informed consent, data misuse, mistrust.
- **Social:** stigma and discrimination.
- **Legal:** data ownership and data protection.
- **Barriers:** mistrust and inequity within collaborations, and over-regulation.

"Inequity within collaborations" is the one most often met in TB genomics. Samples are collected in a high-burden country, sequenced elsewhere, analysed elsewhere, and published with the collecting site in the middle of the author list. The data is shared; the capacity is not.

```media
{"items": [{"kind": "image", "src": "media/data-provenance-pathway.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13817699/", "title": "Four steps for sharing pathogen genomes while keeping credit with those who produced them", "note": "The steps are: describe where the data came from, attach identifiers and permitted uses, share while the data stay with the host institution, then verify and give credit. The authors say the first two can begin now with accessible tools.", "credit": "Uberoi D et al., Bull World Health Organ 2026;104:827-835, Figure 1. CC BY 3.0 IGO.", "w": 1400, "h": 608}]}
```

### The opportunity that already exists

The COVID-19 pandemic expanded sequencing capacity in many low- and middle-income countries: public health institutions acquired platforms and local people learned to run real-time pathogen surveillance ([Mboowa 2026](https://doi.org/10.3390/pathogens14100975)). That capacity now exists and is under-used for TB. Where it is used, genomics supports rapid detection of resistant strains and high-resolution mapping of transmission.

The barriers named are concrete: sequencing cost, laboratory infrastructure, shortage of bioinformatics staff, and fragmented or absent policy frameworks for data governance.

Economic evidence is more encouraging than it used to be. A multi-country analysis of targeted sequencing for drug resistance found it cost-saving and health-improving in India, cost-effective in South Africa at an incremental cost-effectiveness ratio of about USD 15,619 per disability-adjusted life year averted against a willingness-to-pay threshold of USD 21,165, and less favourable in Georgia under the conditions studied. Halving the per-test cost made it cost-effective in all three.

### Equitable data sharing, and why it is unfinished

Depositing data in a public archive is the right thing to do, but who benefits from that data is a question without a settled answer. A policy analysis from the pathogen data-sharing group of the Global Alliance for Genomics and Health sets out where matters stand ([Uberoi et al 2026](https://doi.org/10.2471/BLT.25.295479)).

**The problem.** Scientists in low- and middle-income countries generate data that is critical for surveillance and for developing vaccines and diagnostics, yet often have little control over how it is used and receive few benefits. Unlike physical specimens, which pass between identifiable parties, sequence data uploaded to an open repository can be downloaded immediately by anyone. The paper's example: African countries shared SARS-CoV-2 genomic data from 2020, but by April 2021 had received less than 2 percent of global vaccine doses.

**The existing international frameworks all have gaps.** The Nagoya Protocol was designed for physical specimens under bilateral agreements, which does not fit digital data that copies instantly. WHO's Pandemic Influenza Preparedness framework covers influenza only and contains loopholes that let manufacturers obtain sequence data from other repositories and avoid benefit-sharing obligations. The Cali Fund sets contributions at 0.1 percent of revenue or 1 percent of profits for commercial users, but exempts research institutions and public databases, so the contribution of the people who generated the data goes unrewarded. WHO's pathogen access and benefit-sharing system is still under negotiation, with its deadline extended to May 2027.

**The visible consequence.** With no assurance, some countries withhold data in the hope of better terms, and that slows outbreak response. The paper cites two cases: Indonesia's refusal to share H5N1 samples in 2006 and Brazil's legal restrictions on sharing biological samples during the 2016 Zika outbreak.

**The authors' proposal is institutional action now, without waiting for a treaty.** Five strategies: establish benefit-sharing governance structures; embed equity in contracts; track data provenance and use; monitor compliance; and ensure attribution and recognition.

The last of these bears directly on this lesson: accession numbers and metadata are not only how someone else reproduces an analysis, they are the only way to trace a dataset back to the people who produced it.

## See it in practice

- **Register the project before you sequence.** An accession obtained at submission time, not at manuscript time, means the identifiers are in the paper from the first draft.
- **Deposit raw reads, not only the consensus or the variant calls.** Reads can be re-analysed when the catalogue changes (lesson 04-10); a VCF cannot.
- **Fill in the BioSample fields.** Country, year, new or retreatment, and drug susceptibility results, as far as they can be given without identifying anyone.
- **Agree authorship and data use at the start of a collaboration**, not when the manuscript is drafted. This is the single practical step that addresses the inequity the review describes.
- **Check the national framework.** Some countries require approval before exporting pathogen sequence data, even though it carries no human genome.

## Take it away

- ENA and SRA mirror each other; accessions nest from project to sample to experiment to run, and run accessions are the most useful to report.
- Bacterial sequence is not human genomic data, but metadata that is too precise can still identify a patient.
- FAIR is usually satisfied by depositing reads with complete BioSample metadata; thin metadata is the common failure.
- The reported barriers to genomic surveillance are cost, infrastructure, bioinformatics staffing and absent data governance policy, not the technology itself.
- Capacity built for COVID-19 sequencing exists in many high-burden countries and is under-used for TB.
- African countries shared SARS-CoV-2 genomic data from 2020 but had received less than 2 percent of global vaccine doses by April 2021.
- The existing international frameworks were designed for physical specimens rather than sequence data, and WHO’s benefit-sharing system is still under negotiation.
- Attribution and provenance tracking are things an institution can implement now, without waiting for a treaty.

## Check yourself

```quiz
[
 {"q": "A paper reports 280 TB genomes with no accession number. What is lost?", "options": ["Nothing, because the paper's conclusions still stand", "Nobody can check the conclusions or reuse the data", "Only the ability to cite the paper somewhere else", "The original bacterial isolates are lost as well"], "answer": 1, "explain": "Without an accession, nobody can reanalyse the data or combine it with their own. The isolates still exist, but the published genomes are effectively unavailable."},
 {"q": "Why deposit raw reads rather than only the variant calls?", "options": ["Raw reads take up much less storage space", "Raw reads can be re-analysed in the future", "Raw reads need no quality checks before use", "Variant lists are not allowed to be published"], "answer": 1, "explain": "A VCF is the output of one pipeline version against one catalogue edition. Reads can be re-run against a later edition; a VCF is frozen. This lets results be updated when the pipeline or the catalogue changes."},
 {"q": "Bacterial sequence contains no human genome. Why is metadata still a privacy concern?", "options": ["It is not a concern, since bacteria hold no human data", "A rare pattern plus place and date can identify a person", "The patient's own DNA can be inferred from the bacterium", "Public archives always publish the names of the patients"], "answer": 1, "explain": "Identification comes from the combination, not from the sequence. This is why location is normally reported at province or country level."},
 {"q": "Which accession is most useful to report for each isolate in a paper?", "options": ["The project accession (PRJEB/PRJNA)", "The run accession (ERR/SRR)", "The experiment accession (ERX/SRX)", "The name of the repository"], "answer": 1, "explain": "The run accession points to the actual read file and links each genome to the isolate it came from. A project accession alone leaves the reader to work out which reads belong to which isolate."}
]
```

## Key terms

```flashcards
[
 {"front": "ENA and SRA", "back": "The European Nucleotide Archive and the NCBI Sequence Read Archive. They mirror each other, so data submitted to one is retrievable from the other."},
 {"front": "Run accession (ERR/SRR)", "back": "The identifier of one set of sequencing reads, the file that can actually be downloaded. The most useful accession to report per isolate."},
 {"front": "BioSample", "back": "The record describing one isolate and its metadata: country, year, treatment history, drug susceptibility, platform. What makes deposited reads reusable."},
 {"front": "FAIR principles", "back": "Findable, Accessible, Interoperable, Reusable. Depositing reads with complete metadata satisfies all four."},
 {"front": "Inequity within collaborations", "back": "A documented barrier to data sharing: samples collected in one country, sequenced, analysed and published elsewhere, so data moves but capacity does not."}
]
```

## Further reading

- Mboowa G. Reimagining Tuberculosis Control in the Era of Genomics: The Case for Global Investment in Mycobacterium tuberculosis Genomic Surveillance. *Pathogens* 2025. [PMID 41156587](https://pubmed.ncbi.nlm.nih.gov/41156587/) · [DOI](https://doi.org/10.3390/pathogens14100975)
- Ekusai-Sebatta D et al. Context of data sharing practices in collaborative human genomic research in low and middle income countries: A systematic review. *PLoS One* 2026. [PMID 42566494](https://pubmed.ncbi.nlm.nih.gov/42566494/) · [DOI](https://doi.org/10.1371/journal.pone.0354471)
- European Nucleotide Archive. How to submit raw reads. [link](https://ena-docs.readthedocs.io/en/latest/submit/reads.html)
- NCBI Sequence Read Archive. Submission quick start. [link](https://www.ncbi.nlm.nih.gov/sra/docs/submit/)
- Wilkinson MD et al. The FAIR Guiding Principles for scientific data management and stewardship. *Sci Data* 2016. DOI 10.1038/sdata.2016.18. [link](https://doi.org/10.1038/sdata.2016.18)
- Uberoi D et al. Operationalizing equity in pathogen genomic data sharing. *Bull World Health Organ* 2026. [PMID 43115521](https://pubmed.ncbi.nlm.nih.gov/43115521/) · [DOI](https://doi.org/10.2471/BLT.25.295479) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13817699/)
