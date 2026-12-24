# Contributing / Đóng góp

## Writing a reading

1. Pick a reading marked ⬚ in [ROADMAP.md](ROADMAP.md) and tell the team you are on it.
2. Follow [LESSON_TEMPLATE.md](LESSON_TEMPLATE.md). Write `docs/en.md` and `docs/vi.md` together.
3. Set `**Status:** Draft` in both files and fill `quiz.json`.
4. Run `python scripts/build_site.py`, open `site/index.html` in a browser and check the reading, its quiz and its interactive blocks.
5. Ask a reviewer from [REVIEWERS.md](REVIEWERS.md) to check content. After sign-off, add a line to [reviews.txt](reviews.txt). If the content changes later, delete the line until it is reviewed again.
6. Update the EN, VI and Reviewed columns in `ROADMAP.md`.

## Style

- Short sentences, plain words. Define every abbreviation the first time.
- Lead with the point. One idea per paragraph.
- Use tables for comparisons and diagrams for processes.
- Vietnamese text leads with Vietnamese, in the register of Vietnamese medical writing: clear, concise, no abbreviations. English goes in brackets at first mention only for a difficult term. Use National TB Programme wording where it exists.

## Viết bài

1. Chọn một bài đánh dấu ⬚ trong [ROADMAP.md](ROADMAP.md).
2. Làm theo [LESSON_TEMPLATE.vi.md](LESSON_TEMPLATE.vi.md), viết đồng thời `docs/en.md` và `docs/vi.md`.
3. Đặt `**Trạng thái:** Bản nháp` và điền `quiz.json`.
4. Chạy `python scripts/build_site.py`, mở `site/index.html` để kiểm tra.
5. Nhờ người duyệt trong [REVIEWERS.md](REVIEWERS.md) kiểm tra. Sau khi duyệt, thêm một dòng vào [reviews.txt](reviews.txt). Nếu nội dung thay đổi về sau, xóa dòng đó cho đến khi bài được duyệt lại.

## Terminology rule for Vietnamese text

In the Vietnamese version, key scientific terms always stay in **English**, followed by the Vietnamese term in brackets when one exists.

- First mention in a reading: `granuloma (u hạt)`, `alveolar macrophage (đại thực bào phế nang)`, `sensitivity (độ nhạy)`.
- Later mentions: the English term only, e.g. `granuloma`.
- If there is no accepted Vietnamese term, write the English term alone, e.g. `phagosome`, `cytokine`.
- Abbreviations stay as they are: IGRA, MDR-TB, WGS.
- Everyday words stay in Vietnamese (bệnh lao, phổi, người bệnh).
- Quiz questions follow the same rule, so a reader meets the English term even before reading the text.
