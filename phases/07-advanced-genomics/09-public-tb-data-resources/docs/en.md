# Public TB data resources

> Which database answers which question, and what each one quietly leaves out.

**Phase:** 07 Advanced genomics and data-driven tools
**Type:** Genome
**Prerequisites:** 06-10
**Time:** ~45 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A question such as "has this lineage been reported in Vietnam before?" or "is this *katG* variant already described as resistant?" usually has an answer in a public database. Knowing which database holds which kind of answer saves weeks.

## The concept

### What kind of resource answers what

| Resource type | Answers |
| --- | --- |
| Sequence archives | Give me the raw reads from that published study |
| Strain and typing databases | Has this spoligotype or lineage been seen, and where |
| Resistance catalogues and tools | Does this variant confer resistance |
| Clinical data platforms | Link genomes to treatment and outcome |

### Strain and typing databases

A review of molecular typing methods, databases and software describes the long-running SpolDB and SITVIT series developed at the Pasteur Institute of Guadeloupe, which now hold data for **more than 128,000 strains of the *M. tuberculosis* complex from 160 countries**, with SITVITEXTEND and SITVITGeno under development ([Couvin 2025](https://doi.org/10.1093/femsre/fuaf017)). Resources of this kind answer the question a single study cannot: whether what you are looking at is locally novel or globally common.

The same review catalogues the software around them, and the list is a map of the field:

- **SpolPred and SpolPred2**, predicting spoligotypes from sequence; SpolPred2 is integrated into TB-Profiler.
- **SpoTyping**, in silico spoligotyping from reads; **Galru**, spoligotyping from long reads; **Miru-Hero** for repeat units.
- **TBDB**, the repository of scripts and data behind TB-Profiler.
- **TB-Annotator**, for reconstructing global TB history.
- **tbvar**, a variome resource.
- **TB Portals**, a platform for sharing and analysing global drug-resistant TB data.

TB Portals is worth singling out because it links genomes to clinical data, which most sequence archives do not.

### Sequence archives

Raw sequencing reads from published studies are deposited in the public archives, and a paper that does not give an accession number is a paper whose analysis nobody can repeat. Checking for the accession is part of reading a genomics paper (lesson 07-10).

Archive data carry a caveat worth stating: a collection deposited by a referral laboratory is enriched for resistance and for unusual strains, which is the selective sampling problem of lesson 07-05. Reusing public data inherits whatever bias was in the original collection.

### What is still missing

The review arguing for investment in genomic surveillance notes that integration of sequencing into **routine** surveillance remains limited, even where capacity exists ([Mboowa 2025](https://doi.org/10.3390/pathogens14100975)). The gap is not a lack of databases; it is that most sequencing happens inside projects, and project data reach the public archives late, in batches, without clinical context.

For a programme, that suggests two habits: deposit promptly, and record the metadata that makes the sequence usable, which means at minimum the year, the geographic origin, the specimen type and whether the patient had been treated before.

### Using a public resource well

- **Check what the collection is.** Surveillance, referral, outbreak or research, because each has a different sampling frame.
- **Check the version.** Catalogues and lineage definitions are updated; a result from an old version may not reproduce.
- **Cite the resource**, both the database and the paper describing it.
- **Do not assume absence means absence.** A variant not in a database may simply never have been sequenced in that setting.

### What a self-updating resource looks like

Nextstrain is a concrete example of how an open data resource behaves once it is automated ([Andrews et al 2026](https://doi.org/10.1093/bioinformatics/btag705)). The platform maintains phylogenetic analyses for 22 pathogens, of which *M. tuberculosis* is the only bacterium and the rest are viruses. The tuberculosis analysis is updated weekly, builds a single tree from about 1,100 samples, and draws its data from the raw read archive.

The tuberculosis pipeline differs from the viral ones in that it starts from raw reads rather than assembled genomes. The steps run as follows: fetch the metadata for every *M. tuberculosis* sample with Illumina data in the archive, currently about 170,000; select a representative subset of about 1,000; download reads for that subset only; align them to a reference genome; mask the sites known to be hard to genotype in *M. tuberculosis* (lesson 04-07); build a maximum likelihood tree; and run TB-Profiler to assign a lineage and predict resistance for each sample.

**Two features of this pipeline are worth remembering for any public resource.**

First, **what the site shows is a selected subset, not the whole dataset**. About 1,000 samples out of roughly 170,000 available is a small fraction, and the authors give the technical reason: bacteria carry far more mutations than viruses, so displaying thousands of samples becomes slow. How the subset is chosen decides the picture a viewer sees, exactly as the sampling frame principle above says.

Second, **how a database grants access decides whether it can be automated at all**. The authors state plainly that they rely on public archives with an application programming interface, because a database behind a login, or one that only allows manual downloads through a graphical interface, needs a person at the keyboard for every update. That is the difference between a resource you can look things up in and a resource you can run surveillance on.

The platform also carries submitter names through into its metadata and displays them in the interface, along with terms of use for data whose resharing is restricted. Crediting the people who generated the data is part of reusing it, not a courtesy added afterwards.

## See it in practice

A new isolate carries a variant not listed in any resistance catalogue.

The first check is whether the variant appears in a strain or variome database at all, which tells you whether it is genuinely rare or merely uncurated. If it has been seen repeatedly without an associated phenotype, nobody has done the phenotypic work; if it has never been seen, it may be new in this setting or may be an artefact of the pipeline. Either way the report says uncertain, and the next step is a phenotypic test rather than a search for a different database that will give a more comfortable answer.

## Take it away

- Different resources answer different questions: sequence archives, typing databases, resistance catalogues and clinical data platforms.
- The SpolDB and SITVIT series hold data on more than 128,000 strains from 160 countries, answering whether a type is locally novel or globally common.
- The software ecosystem around them includes SpolPred2, SpoTyping, Galru, TBDB, TB-Annotator, tbvar and TB Portals.
- Public data inherit the sampling bias of the collection they came from, so check what the collection was before reusing it.
- Integration of sequencing into routine surveillance remains limited, and prompt deposition with usable metadata is what changes that.
- Nextstrain’s self-updating tuberculosis analysis builds its tree from about 1,000 of some 170,000 samples with read data, so what is displayed is a selected subset.
- A database with an application programming interface can be automated; one that allows only manual downloads needs a person for every update.

## Check yourself

```quiz
[
 {"q": "Which resource links genomes to clinical information?", "options": ["SITVIT2", "TB Portals", "SpoTyping", "Sequence Read Archive"], "answer": 1, "explain": "Most sequence archives hold reads without treatment or outcome data."},
 {"q": "What does a strain database with 128,000 strains from 160 countries let you answer?", "options": ["Whether this patient is infecting other people now", "Whether this strain type is rare or globally common", "Which drugs should be chosen for this patient", "Whether this patient will be cured or fail treatment"], "answer": 1, "explain": "That is the question a single study cannot answer from its own data."},
 {"q": "Why must you check what a public collection is before reusing it?", "options": ["To cite its name and year of publication correctly", "Its sampling frame passes its bias on to your results", "Most public collections are protected by copyright", "Files downloaded from public archives are often corrupted"], "answer": 1, "explain": "Surveillance, referral, outbreak and research collections have different sampling frames. For example, referral-laboratory collections are enriched for resistant strains."},
 {"q": "A variant is absent from every resistance catalogue. What does that mean?", "options": ["The strain is susceptible; the report states no resistance", "Its meaning is uncertain; say so and test the phenotype", "The strain is resistant; the report advises a new regimen", "The catalogue is wrong; the report should use another one"], "answer": 1, "explain": "Absence from a database is not absence from the world; it may never have been sequenced in that setting. The variant may be genuinely rare, not yet curated, or an artefact."}
]
```

## Key terms

```flashcards
[
 {"front": "SITVIT", "back": "A long-running strain and typing database series from the Pasteur Institute of Guadeloupe, holding data on more than 128,000 M. tuberculosis complex strains from 160 countries."},
 {"front": "TBDB", "back": "The repository of scripts and data used to generate the files that TB-Profiler runs on."},
 {"front": "TB Portals", "back": "A platform for sharing and analysing global drug-resistant TB data, which links genomes to clinical information."},
 {"front": "Accession number", "back": "The identifier under which raw reads are deposited in a public archive. A paper without one cannot be reproduced."},
 {"front": "Sampling frame of a collection", "back": "Whether a deposited collection came from surveillance, referral, an outbreak or research. Reusing public data inherits whatever bias the original collection had."}
]
```

## Further reading

- Couvin D et al. Molecular typing of Mycobacterium tuberculosis: a review of current methods, databases, softwares, and analytical tools. *FEMS Microbiol Rev* 2025. [PMID 40287399](https://pubmed.ncbi.nlm.nih.gov/40287399/) · [DOI](https://doi.org/10.1093/femsre/fuaf017)
- Mboowa G. Reimagining Tuberculosis Control in the Era of Genomics: The Case for Global Investment in Mycobacterium tuberculosis Genomic Surveillance. *Pathogens* 2025. [PMID 41156587](https://pubmed.ncbi.nlm.nih.gov/41156587/) · [DOI](https://doi.org/10.3390/pathogens14100975)
- Andrews KR et al. Nextstrain automates real-time phylogenetic analysis of open data for endemic and emerging pathogens. *Bioinformatics* 2026. [PMID 42788655](https://pubmed.ncbi.nlm.nih.gov/42788655/) · [DOI](https://doi.org/10.1093/bioinformatics/btag705) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13661271/)
