# Reading a VCF without code

> The file does not say "resistant". It says where the sample differs, and how sure the pipeline is.

**Phase:** 04 Genomics concepts for TB
**Type:** Genome
**Prerequisites:** 04-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

A colleague sends you a file called `isolate_4471.vcf` and asks whether the strain is resistant. You open it and find a header of forty lines beginning with `##`, then a table whose columns are named CHROM, POS, ID, REF, ALT, QUAL, FILTER, INFO, FORMAT.

Nothing in that file says "resistant". But everything needed to answer the question is in it, and you can read it without writing a line of code.

## The concept

A VCF file (Variant Call Format) lists the positions where the sample differs from the reference genome, and nothing else. Positions that match the reference are absent. A VCF for one *M. tuberculosis* isolate typically holds between 500 and 2,000 lines.

```media
{"items": [{"kind": "image", "src": "media/vcf-example.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3137218/", "title": "An example VCF file: header, body, and how each variant type is written", "note": "Panel a marks the boundary between the header (lines starting with ##) and the body. Panels b to f put an alignment next to the matching VCF line. The example uses the human genome and two diploid samples; a M. tuberculosis file has the same structure.", "credit": "Danecek P et al., Bioinformatics 2011;27:2156-2158, Figure 1. CC BY-NC 2.5.", "w": 642, "h": 554}]}
```

### The header

Every line starting with `##` is metadata. Three of them matter:

- `##reference=` names the reference genome. For *M. tuberculosis* this should be H37Rv, accession NC_000962.3. If it names anything else, coordinates will not match the published mutation catalogue and nothing downstream can be trusted.
- `##contig=<ID=...,length=4411532>` confirms the chromosome and its length. H37Rv is 4,411,532 base pairs.
- `##FILTER=<ID=...>` lines define the filter labels used in the table below.

The single line starting with `#CHROM` is the column header of the table.

### The eight fixed columns

| Column | What it holds | What to check |
| --- | --- | --- |
| CHROM | chromosome name | one value only for TB |
| POS | position on the reference, counting from 1 | compare with the catalogue |
| ID | an identifier, usually `.` | ignore |
| REF | the base or bases in the reference | |
| ALT | the base or bases in this sample | |
| QUAL | confidence that a variant exists here | higher is better |
| FILTER | `PASS`, or the name of a failed filter | anything but `PASS` needs a reason |
| INFO | key=value pairs about the site | depth and allele fraction live here |

After these come FORMAT and one column per sample, which hold the genotype and the per-sample depths.

### The three fields that answer most questions

- **DP, depth.** How many sequencing reads covered this position. Below about 10 a call is unreliable; typical TB sequencing gives 50 to 100.
- **AF or AD, allele fraction or allele depth.** What proportion of those reads carried the alternative base. Close to 1.0 means the whole population carries it. A value around 0.3 means a mixed population: this is where heteroresistance and mixed infection appear (lesson 04-08).
- **FILTER.** A call marked anything other than `PASS` was flagged by the pipeline. Common labels are low depth, low quality, strand bias, or a position inside a masked repetitive region (lesson 04-07).

### Reading a line

```
NC_000962.3  761155  .  C  T  4821  PASS  DP=87;AF=1.00
```

Position 761,155, reference C, this sample T, 87 reads, all of them carrying T, passed every filter. Position 761,155 is in *rpoB*, and this change is the codon 450 substitution associated with rifampicin resistance. The same information presented as a sentence by TB-Profiler comes from exactly this line.

Now a different line:

```
NC_000962.3  2155168  .  C  G  310  PASS  DP=64;AF=0.28
```

Position 2,155,168 is in *katG*. 28% of 64 reads carry the alternative base. This is a minority resistant population, and a phenotypic test on a single colony may well report susceptible.

### Why the same sample gives two different VCF files

The FILTER column has no fixed meaning. It carries the meaning given to it by the pipeline that produced the file, and pipelines set different thresholds. A benchmark study records the thresholds three common pipelines use ([Le Meur et al 2026](https://doi.org/10.1099/mgen.0.001829)):

| Pipeline | Requirement to keep a variant |
| --- | --- |
| MTBseq | at least 75 percent of reads carrying the variant, and at least 4 reads in each direction |
| TB-Profiler | at least 90 percent of reads carrying the variant, and at least 3 reads in each direction |
| Genotube | at least 80 percent of reads carrying the variant, a minimum of 5 reads, quality above 30 |

Read the AF field in the example above in the light of this table. A variant at an allele fraction of 0.85 is kept by MTBseq and Genotube but dropped by TB-Profiler, whose threshold is 0.90. Same sample, same reads, two different conclusions, and neither is technically wrong.

This explains three things readers of VCF files keep meeting:

- **A variant present in one file and absent from another.** The cause is usually the allele fraction threshold, not a sequencing error.
- **Different total variant counts.** A stricter threshold yields fewer variants and fewer false calls, at the cost of more missed ones, exactly the trade-off described in lesson 04-07.
- **A resistance variant at intermediate frequency disappearing when the pipeline changes.** This is the dangerous case, since it bears directly on the heteroresistance of lesson 04-08.

So when reading a VCF file, the header and the name of the pipeline matter as much as the data. If you intend to compare two files, check that both were produced by the same pipeline with the same thresholds, or accept that a difference you find may only reflect software configuration.

### A clean VCF file can still come from a ruined sample

There is one limit the file itself does not reveal: a VCF says what the pipeline concluded, not what the original reads contained. In a study sequencing directly from sputum, samples overwhelmed by environmental bacteria still showed about 95 percent of reads mapping to the tuberculosis genome after taxonomic filtering ([Walter et al 2026](https://doi.org/10.1099/mgen.0.001806)). The quality metric usually printed alongside a report therefore looked fine while most of the original data came from another organism.

So when an unexpected result needs checking, ask for the taxonomic composition of the whole read set, not only for the VCF file and the mapping rate.

## See it in practice

- **Always check the reference first.** A VCF built against a different reference, or against a different version of H37Rv, gives positions that look plausible and are wrong. This is the most common silent error.
- **An empty ALT column means no variant.** A VCF with very few lines usually means a failed run or heavy filtering, not a sample identical to H37Rv.
- **Do not read indels the way you read substitutions.** An insertion or deletion is written with the base before it included in both REF and ALT, so the position given is one before the change itself.
- **A variant absent from the file is not the same as a reference base.** It may also be a position with no coverage. Coverage is reported separately, and a region with zero depth produces no lines at all.

## Take it away

- A VCF lists only the differences from the reference, so what is absent carries no information by itself.
- Check `##reference=` before anything else; the catalogue positions assume H37Rv NC_000962.3.
- DP tells you how much evidence there is, allele fraction tells you what proportion of the population carries the variant, and FILTER tells you whether the pipeline trusted the call.
- An allele fraction well below 1.0 at a resistance position is a finding, not noise.
- Allele fraction thresholds differ between pipelines, from 75 to 90 percent, so the same data can produce two different VCF files.
- A variant at an allele fraction of 0.85 is kept by one pipeline and dropped by another, with neither being technically wrong.

## Check yourself

```quiz
[
 {"q": "A VCF file for a TB isolate has only 12 lines. What is the most likely explanation?", "options": ["The strain is almost identical to H37Rv", "The run failed or filters were too strict", "The strain is susceptible to all TB drugs", "The file lists only resistance genes"], "answer": 1, "explain": "A typical TB isolate differs from H37Rv at 500 to 2,000 positions, even within the same lineage. Twelve lines points to a technical problem."},
 {"q": "A variant in rpoB has DP=92 and AF=0.31, FILTER=PASS. What does this mean?", "options": ["A sequencing error repeated in about a third of the reads", "About a third of the bacterial population has the mutation", "The variant failed quality control and should be removed", "About a third of the sample is NTM DNA from the culture"], "answer": 1, "explain": "Depth is high and the call passed every filter, so the intermediate allele fraction is biological: a minority resistant population."},
 {"q": "Why does the ##reference= line matter more than any other header line?", "options": ["It sets the version of the VCF file format", "A reference other than H37Rv shifts every position", "It names the sequencing machine that was used", "It controls which filters are applied to the file"], "answer": 1, "explain": "Positions in the WHO catalogue are coordinates on H37Rv NC_000962.3. Against another reference the same mutation appears at a different number, or an unrelated position matches by chance."},
 {"q": "A position in katG produces no line at all in the VCF. What can you conclude?", "options": ["The position certainly matches the reference", "It matches the reference or has no coverage", "The position has been deleted in this strain", "There was a variant, but it was filtered out"], "answer": 1, "explain": "Absence from a VCF is ambiguous. Coverage has to be checked separately before concluding that a position is wild type."}
]
```

## Key terms

```flashcards
[
 {"front": "VCF", "back": "Variant Call Format: a text file listing the positions where a sample differs from the reference genome, with evidence for each."},
 {"front": "DP", "back": "Depth: the number of sequencing reads covering a position. Below about 10, a variant call is unreliable."},
 {"front": "Allele fraction", "back": "The proportion of reads at a position that carry the alternative allele. Near 1.0 means the whole population; an intermediate value means a mixed population."},
 {"front": "FILTER column", "back": "PASS, or the name of the filter the call failed. Non-PASS calls were flagged by the pipeline and need a reason before use."},
 {"front": "NC_000962.3", "back": "The accession of the H37Rv reference genome, 4,411,532 base pairs. Catalogue positions assume it."}
]
```

## Further reading

- Marin M et al. Benchmarking the empirical accuracy of short-read sequencing across the M. tuberculosis genome. *Bioinformatics* 2022 (correction *Bioinformatics* 2023;39:btad107). [PMID 35020793](https://pubmed.ncbi.nlm.nih.gov/35020793/) · [DOI](https://doi.org/10.1093/bioinformatics/btac023)
- Meehan CJ et al. Whole genome sequencing of Mycobacterium tuberculosis: current standards and open issues. *Nat Rev Microbiol* 2019. [PMID 31209399](https://pubmed.ncbi.nlm.nih.gov/31209399/) · [DOI](https://doi.org/10.1038/s41579-019-0214-5)
- Kohl TA et al. MTBseq: a comprehensive pipeline for whole genome sequence analysis of Mycobacterium tuberculosis complex isolates. *PeerJ* 2018. [PMID 30479891](https://pubmed.ncbi.nlm.nih.gov/30479891/) · [DOI](https://doi.org/10.7717/peerj.5895)
- Le Meur A et al. Maketube: improving the benchmark of variant calling in clonal bacteria using realistic in silico genomes, the case of Mycobacterium tuberculosis. *Microb Genom* 2026. [PMID 43152855](https://pubmed.ncbi.nlm.nih.gov/43152855/) · [DOI](https://doi.org/10.1099/mgen.0.001829) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13847011/)
- Walter KS et al. Optimizing culture-free approaches to recover high-quality Mycobacterium tuberculosis genomic variation. *Microb Genom* 2026. [PMID 42611044](https://pubmed.ncbi.nlm.nih.gov/42611044/) · [DOI](https://doi.org/10.1099/mgen.0.001806) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13485273/)
