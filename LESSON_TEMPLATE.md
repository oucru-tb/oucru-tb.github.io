# Reading template

[Tiếng Việt](LESSON_TEMPLATE.vi.md)

Copy a reading's folder and fill it in. Every reading ships in **English and Vietnamese together**.

## Folder

| Path | What it holds |
| --- | --- |
| `docs/en.md` | The reading in English |
| `docs/vi.md` | The same reading in Vietnamese (required) |
| `cases/` | Longer patient, lab or genome-report vignettes with model answers |
| `quiz.json` | 3 to 6 questions: 1 `pre`, 1 to 4 `check`, 1 `post`, each with English and Vietnamese text |
| `takeaways/` | One-page summary, checklist or decision aid |

## Header block

```markdown
# Reading title

> One-line idea that sticks

**Phase:** 02 Biology of M. tuberculosis
**Type:** Learn | Bench | Genome | Case
**Prerequisites:** 02-01
**Time:** ~60 minutes
**Guideline version:** WHO consolidated guidelines, Module 4, 2025 (clinical readings only)
**Status:** Planned | Draft
**Reviewer:** name, once signed off
```

`Status` drives the website and roadmap: `Planned` shows a placeholder, `Draft` shows the reading with an "AI-written, not reviewed" badge. A line in `reviews.txt` marks it as reviewed.

## Sections, in order

1. **The problem**: a concrete situation where not knowing this hurts a patient, a lab or a programme.
2. **The concept**: the mechanism, with a diagram or table. No guideline yet.
3. **See it in practice**: how the lab, the clinic or WHO guidance handles it.
4. **Take it away**: 3 to 6 bullet points the learner keeps.
5. **Check yourself**: a `reveal` block with questions and hidden answers.
6. **Key terms**: table of `Term | What people often say | What it actually means`. The website turns it into flashcards automatically.
7. **Further reading**: 2 to 5 sources, WHO documents first.

## Interactive blocks

Write a fenced code block with one of these names and JSON inside. The website turns it into an interactive component. Text inside is in the language of the file.

| Block | What the learner does | JSON shape |
| --- | --- | --- |
| `quiz` | Multiple choice with explanations | `[{"q": "...", "options": ["..."], "answer": 0, "explain": "..."}]` |
| `reveal` | Opens hidden answers | `[{"q": "...", "a": "..."}]` |
| `flashcards` | Flips cards | `[{"front": "...", "back": "..."}]` |
| `order` | Puts steps in the right order | `{"prompt": "...", "items": ["first", "second", "..."], "explain": "..."}` |
| `match` | Matches pairs from a dropdown | `{"prompt": "...", "pairs": [["left", "right"]], "explain": "..."}` |
| `case` | Branching patient case | `{"title": "...", "start": "s1", "steps": {"s1": {"text": "...", "choices": [{"label": "...", "next": "s2"}, {"label": "...", "feedback": "Why not", "correct": false}]}, "s2": {"text": "...", "end": "Outcome"}}}` |
| `calc` | Built-in calculator by name | `accuracy` (PPV/NPV from sensitivity, specificity, prevalence) or `snp` (SNP distance interpretation) |

In a `case`, a choice with `next` moves on. A choice with only `feedback` shows the feedback and lets the learner try again.

## quiz.json

```json
{
  "lesson": "02-03",
  "questions": [
    {
      "stage": "pre",
      "q": {"en": "...", "vi": "..."},
      "options": {"en": ["...", "..."], "vi": ["...", "..."]},
      "answer": 1,
      "explain": {"en": "...", "vi": "..."}
    }
  ]
}
```

## Rules

- Knowledge library: no programming exercises.
- Clinical readings state the guideline version and never give doses without the source.
- Patient cases are synthetic or from openly licensed published cases. Never real records.
- Images need a licence that allows reuse (CC BY or similar) and a credit line.
- Run `python scripts/build_site.py` after editing to refresh the website.

## Terminology rule for Vietnamese text

Vietnamese text leads with **Vietnamese**. English goes in brackets only for a difficult term, or one the learner will meet again in the English literature.

- A familiar term is written in Vietnamese alone: `đột biến`, `nuôi cấy`, `độ nhạy`, `độ đặc hiệu`, `kháng sinh đồ`, `đại thực bào`.
- A difficult term carries the English in brackets at first mention: `lao đa kháng (MDR-TB)`, `u hạt (granuloma)`, `miễn dịch huấn luyện (trained immunity)`. Later mentions use the Vietnamese alone.
- If there is no accepted Vietnamese term, write the English alone, e.g. `phagosome`, `cytokine`.
- Drug names, regimen names and organisation names stay as they are: rifampicin, BPaLM, WHO.
- Prefer the wording used by the Ministry of Health, the National TB Programme or Vietnamese medical textbooks.
- Quiz questions follow the same rule.

## Figures

Do not draw your own diagrams. Use published figures instead: take them only from open-access papers under a CC BY or CC BY-NC licence, save the file in `site/media/`, and show it with a `media` block that carries the figure's title, a note in the lesson's language, the `credit` line (authors, journal, year, figure number, licence, and "cropped" if you cropped it) and `href` pointing at the article. A figure from a journal that is not open access may only be linked, never copied in.
