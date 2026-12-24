# Trained immunity and BCG

> BCG is a hundred years old, and we are still learning how it works.

**Phase:** 03 Host, transmission and immunity
**Type:** Learn
**Prerequisites:** 03-06
**Time:** ~50 minutes
**Status:** Draft
**Reviewer:** To be assigned

## The problem

BCG is given to most newborns in high-burden countries, including Viet Nam. It clearly protects young children from the worst forms of TB, yet adolescents and adults still get pulmonary TB at high rates. Why does protection vary so much, and how could we do better?

## The concept

**What BCG protects against.** A systematic review of randomised trials found that BCG protection is strongest in infants and in children tested to exclude prior infection or sensitisation, with high protection against miliary and meningeal TB. Protection against pulmonary TB varied widely between trials and was lower at latitudes nearer the equator and in people already sensitised ([Mangtani 2014](https://doi.org/10.1093/cid/cit790)).

**Trained immunity.** Innate immune cells can keep a long-lasting "memory" after certain stimuli such as BCG. This memory is stored as epigenetic and metabolic reprogramming, not as antigen-specific receptors, and makes the cells respond more strongly to later challenges ([Netea 2020](https://doi.org/10.1038/s41577-020-0285-6)). In mice, BCG that reached the bone marrow reprogrammed haematopoietic stem cells to produce macrophages that protected better against *M. tuberculosis* ([Kaufmann 2018](https://doi.org/10.1016/j.cell.2017.12.031)).

**Route matters.** In rhesus macaques, giving BCG intravenously instead of into the skin produced many more antigen-specific T cells in lung tissue, and most animals were highly protected against later challenge ([Darrah 2020](https://doi.org/10.1038/s41586-019-1817-8)). This is a research finding about how protection can be achieved, not a recommendation to give BCG intravenously to people.

**New vaccines.** The protein-adjuvant vaccine M72/AS01E reduced progression to pulmonary TB by about half in IGRA-positive adults in a phase 2b trial ([Tait 2019](https://doi.org/10.1056/NEJMoa1909953)). Larger trials are needed to confirm this (lesson 14-08).

| Kind of memory | Cells | Specific? | How it is stored |
| --- | --- | --- | --- |
| Adaptive memory | T and B cells | Yes, to one antigen | Expanded clones with specific receptors |
| Trained immunity | Monocytes, macrophages, NK cells, their progenitors | No | Epigenetic and metabolic changes |

```media
{"items": [{"kind": "image", "src": "media/bcg-trained-immunity.jpg", "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7227382/", "title": "BCG induces TB-specific immunity and non-specific trained immunity", "note": "After BCG, monocytes and NK cells release more cytokines when they meet other microbes such as S. aureus and C. albicans. In monocytes this is linked to epigenetic changes at cytokine genes.", "credit": "Covián C et al., Front Immunol 2020;11:970, Figure 1. CC BY 4.0.", "w": 708, "h": 562}]}
```

```reveal
[
 {"q": "Why might BCG work less well against pulmonary TB in tropical countries?", "a": "One explanation from the trials is prior exposure to environmental mycobacteria, which may mask or block BCG's effect. Mangtani 2014 found lower efficacy at lower latitudes and in previously sensitised people."}
]
```

### What the systematic review of BCG's non-specific effects found

A 2025 systematic review searched MEDLINE and Scopus for the immune mechanisms behind BCG's heterologous or non-specific effects, meaning protection against pathogens other than *M. tuberculosis*. It screened 1,032 records and included 67.

Three findings are worth carrying:

- **Trained immunity is the leading explanation but not the only one.** Innate cells, and the haematopoietic stem and progenitor cells they come from, undergo epigenetic and metabolic reprogramming that lets them respond more strongly to later, unrelated stimuli.
- **Other mechanisms are in play.** Granulopoiesis and cross-reactive adaptive immunity may also contribute. A finding attributed to trained immunity may have another explanation.
- **The mechanism may differ by pathogen,** and the effects are influenced by several endogenous and exogenous variables.

The last point is the one that matters for interpreting BCG trials. If the mechanism varies by pathogen, and if host and environmental factors modify it, then a non-specific effect measured in one population should not be assumed to appear in another. The review discusses the quality of the available data explicitly, which is a signal to read individual claims about BCG's non-specific benefits with the same caution.

*Source: Torracinta L et al. Immune mechanisms mediating the heterologous effects of BCG vaccination: a systematic review. 2025. [PMID 40458396](https://pubmed.ncbi.nlm.nih.gov/40458396/)*

### BCG-infected cells can pass epigenetic changes to other cells

Most work on trained immunity describes changes inside the cell that met the stimulus. A study in human cells asked a different question: do BCG-infected cells alter cells that never encountered the bacterium ([Ellinger et al 2026](https://doi.org/10.1111/tra.70060))?

The team used a transwell system in which BCG-infected macrophages and naive monocytes never touch but can exchange soluble factors and extracellular vesicles. Macrophages differentiating from those monocytes showed DNA methylation patterns different from controls, which included monocytes co-cultured with untreated macrophages, with *S. aureus*-infected macrophages, and with macrophages exposed to hydrogen peroxide. The methylation changes came with a trend toward lower *M. tuberculosis* burden in vitro. Extracellular vesicles released by BCG-infected macrophages also carried a distinct protein cargo, enriched in tuberculosis-related pathways.

Integrating the vesicle protein data with the recipient cells' methylation data, the team identified a TNF-centred network enriched in phagosome and tuberculosis pathways. That fits TNF's established role in controlling *M. tuberculosis*, but here TNF appears as a node in signalling between cells rather than as a cytokine secreted by the recipient cell itself.

The result needs reading at its true weight. The reduction in bacterial burden was a trend, the integration of the two datasets was exploratory, and the authors state that studies with purified vesicles are needed to separate the contribution of vesicles from that of other soluble mediators.

What is worth keeping is the direction of the question: if a training signal can pass between cells, BCG's reach extends beyond the cells that actually met the bacterium.

## See it in practice

```media
{"items": [{"kind": "link", "href": "https://www.cycif.org/data/tuberculosis-granulomas-2022", "title": "Explore a real granuloma, cell by cell", "note": "A multiplexed imaging atlas of human TB granulomas. You can pan, zoom and switch markers in the browser.", "credit": "CyCIF / Laboratory of Systems Pharmacology, Harvard Medical School"}]}
```

- **Clinic.** A BCG scar does not rule out TB. BCG can make the TST positive but does not affect IGRA (lesson 03-07).
- **Disseminated BCG disease** in an infant should prompt testing for HIV and primary immunodeficiency (lesson 03-06).
- **Research.** Trained immunity is being studied to explain BCG's effects beyond TB and to design better vaccines.

```vn
{"en": "**BCG in Viet Nam is delivered through the Expanded Programme on Immunization, not by the TB service.** Decision 162/QĐ-BYT sets out the practical detail: 0.05 mg intradermally into the outer aspect of the left upper arm, at the junction of the upper third and lower two thirds below the deltoid, raising a wheal of 4 to 5 mm. It is given to newborns and infants under one year, and to HIV-positive children **only if they have no clinical features of HIV/AIDS**.\n\nAbsolute contraindications are congenital immunodeficiency and symptomatic HIV disease. Prematurity, an acute infection and the period after measles or influenza are relative contraindications.\n\nThe guideline also states what to expect afterwards, which matters because worried parents will ask. A small swelling appears at 3 to 4 weeks, discharges, crusts and leaves a small pale scar. **BCG lymphadenitis occurs in under 1%**, usually within six months, on the same side as the injection; it is soft and mobile, may discharge for months and heals by itself. It is treated locally, **not with systemic anti-TB drugs**.", "vi": "**BCG tại Việt Nam do Chương trình Tiêm chủng mở rộng thực hiện, không phải do hệ thống chống lao.** Quyết định 162/QĐ-BYT nêu chi tiết thực hành: tiêm trong da 0,05 mg vào mặt ngoài chếch sau cánh tay trái, ở vùng giữa 1/3 trên và 2/3 dưới, phía dưới cơ Delta, tạo nốt sẩn đường kính 4 đến 5 mm. Chỉ định cho trẻ sơ sinh và trẻ dưới 01 tuổi, và cho trẻ nhiễm HIV **chỉ khi chưa có triệu chứng lâm sàng của HIV/AIDS**.\n\nChống chỉ định tuyệt đối là suy giảm miễn dịch bẩm sinh và nhiễm HIV đã có triệu chứng. Chống chỉ định tương đối gồm trẻ đẻ non thiếu tháng, đang nhiễm khuẩn cấp tính, và giai đoạn sau một bệnh cấp tính như cúm hoặc sởi.\n\nHướng dẫn cũng mô tả diễn biến sau tiêm, điều này quan trọng vì cha mẹ chắc chắn sẽ hỏi. Sau khoảng 3 đến 4 tuần, chỗ tiêm nổi nốt sưng nhỏ, rò dịch, đóng vảy rồi để lại sẹo nhỏ màu trắng. **Viêm hạch do BCG gặp ở dưới 1%**, thường trong 6 tháng đầu, ở cùng bên tiêm; hạch mềm, di động, có thể rò kéo dài vài tháng rồi tự lành. Xử trí tại chỗ, **không dùng thuốc chống lao toàn thân**."}
```

## Take it away

- BCG protects infants and young children well against severe TB.
- Protection against adult pulmonary TB is variable.
- Trained immunity is innate memory stored as epigenetic and metabolic changes.
- Route and dose change BCG's effect in animal models.
- New vaccines like M72/AS01E show promise but need confirmation.
- Signals from BCG-infected macrophages can alter DNA methylation in cells that never met the bacterium, but the evidence is so far exploratory and in vitro.

## Check yourself

```reveal
[
 {"q": "How is trained immunity different from adaptive memory?", "a": "It is non-specific, lives in innate cells and their progenitors, and is stored as epigenetic and metabolic changes rather than antigen-specific receptors."},
 {"q": "Does a BCG scar mean a person cannot have TB?", "a": "No. BCG mainly protects young children against severe forms; adults with BCG scars still get pulmonary TB."}
]
```

## Key terms

| Term | What people often say | What it actually means |
| --- | --- | --- |
| Trained immunity | Innate immune memory | Long-term functional reprogramming of innate cells after a stimulus such as BCG |
| BCG | The TB vaccine | Live attenuated *M. bovis* strain, lacking the RD1 region |
| Sensitisation | Prior exposure | Immune response to environmental mycobacteria that may reduce BCG's effect |

## Further reading

- Mangtani P et al. Protection by BCG vaccine against tuberculosis: a systematic review of randomized controlled trials. *Clin Infect Dis* 2014. [PMID 24336911](https://pubmed.ncbi.nlm.nih.gov/24336911/) · [DOI](https://doi.org/10.1093/cid/cit790)
- Netea MG et al. Defining trained immunity and its role in health and disease. *Nat Rev Immunol* 2020. [PMID 32132681](https://pubmed.ncbi.nlm.nih.gov/32132681/) · [DOI](https://doi.org/10.1038/s41577-020-0285-6)
- Kaufmann E et al. BCG educates hematopoietic stem cells to generate protective innate immunity against tuberculosis. *Cell* 2018. [PMID 29328912](https://pubmed.ncbi.nlm.nih.gov/29328912/) · [DOI](https://doi.org/10.1016/j.cell.2017.12.031)
- Darrah PA et al. Prevention of tuberculosis in macaques after intravenous BCG immunization. *Nature* 2020. [PMID 31894150](https://pubmed.ncbi.nlm.nih.gov/31894150/) · [DOI](https://doi.org/10.1038/s41586-019-1817-8)
- Tait DR et al. Final analysis of a trial of M72/AS01E vaccine to prevent tuberculosis. *N Engl J Med* 2019. [PMID 31661198](https://pubmed.ncbi.nlm.nih.gov/31661198/) · [DOI](https://doi.org/10.1056/NEJMoa1909953)
- Bộ Y tế Việt Nam. *Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao*, ban hành kèm Quyết định số 162/QĐ-BYT ngày 19/01/2024. (Viet Nam national TB guideline)
- Ellinger L et al. Epigenetic Crosstalk Between BCG-Infected Macrophages and Naive Monocytes: Potential Role of the Extracellular Vesicles. *Traffic* 2026. [PMID 43081668](https://pubmed.ncbi.nlm.nih.gov/43081668/) · [DOI](https://doi.org/10.1111/tra.70060) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13798133/)

### Recent reviews

> Chosen from titles and abstracts, not yet read in full. Read the full text before citing one of these for a specific statement or figure.

- Torracinta L et al. Immune mechanisms mediating the heterologous effects of BCG vaccination: a systematic review. *Front Immunol* 2025. [PMID 40458396](https://pubmed.ncbi.nlm.nih.gov/40458396/) · [DOI](https://doi.org/10.3389/fimmu.2025.1567111) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12127298/)
- Hilligan KL et al. Deconvoluting the interplay of innate and adaptive immunity in BCG-induced nonspecific and TB-specific host resistance. *J Exp Med* 2025. [PMID 40100096](https://pubmed.ncbi.nlm.nih.gov/40100096/) · [DOI](https://doi.org/10.1084/jem.20240496) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11917170/)
