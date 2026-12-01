# 09. Office Automation Tools

> **Syllabus focus:** word processing, formatting, mail merge/macros; spreadsheets and analysis tools; presentation design and delivery.

## 1. Word processing

- **Purpose:** create, revise, format, store and print/export text documents (letters, reports, notices and labels).
- Common interface: menus/ribbon/toolbars, document canvas, rulers, status bar and navigation pane; names and placement vary by suite/version.
- **MS Word 2021 exam cue:**
  - `File` is for document tasks such as New/Open/Recent/Save/Print
  - page margins are set from the layout controls. Text font, size, bold, italics and underline are in `Home` → `Font`.
- **Typical workflow:** create/open → enter/edit → format → review → save/export/print.
- Editing: select, insert/delete, cut/copy/paste, undo/redo, find/replace, spell-check, AutoCorrect, language and thesaurus.
- Formatting scopes:
  - Character: font, size, emphasis, color, case, text effects.
  - Paragraph: alignment, line/paragraph spacing, indentation, tabs, bullets/numbering, borders/shading.
  - Page/section: margins, orientation, size, columns, page/section breaks, headers/footers, numbering.
- Tables: create rows/columns; format, align, sort, merge/split cells, repeat header row and control page breaks.
- **Mail merge:**
  1. Combine a main document, recipient data source and merge fields.
  2. Preview; filter/sort recipients.
  3. Generate personalized letters, labels or email output.
- **Macro:** recorded or scripted sequence of actions; automates repetitive work. Enable only trusted macros because executable macros can carry malware.
- Example: prepare 40 certificates from a template and a spreadsheet; use merge fields for learner name, class and date.

## 2. Spreadsheets

- **Purpose:** organize tabular data, recalculate results, analyze/summarize records and communicate patterns with charts.
- Common interface: workbook title/menu or ribbon, formula bar, name box, grid, row/column headers, sheet tabs, status bar and toolbar; labels vary by product/version.
- Workbook contains sheets; sheet is a grid of cells addressed by column/row (e.g. `B4`). A range may be `B2:B20`.
- **Formula starts with `=`**; operator precedence and parentheses matter.
- References:
  - Relative `B2`: changes when copied.
  - Absolute `$B$2`: row and column fixed.
  - Mixed `$B2` or `B$2`: lock one dimension.
- Example grade sheet:

| Cell | Contents / formula | Meaning |
|---|---|---|
| `B2:D2` | scores 74, 81, 68 | three marks |
| `E2` | `=SUM(B2:D2)` | total = 223 |
| `F2` | `=AVERAGE(B2:D2)` | mean = 74.33… |
| `G2` | `=IF(F2>=40,"Pass","Review")` | conditional result |

- Common functions: `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `IF`, date functions; syntax varies slightly by product/locale.
- **AutoFill:** extend a series/formula; check references shift as intended.
- Format cells by number/date/currency/percent; use borders, styles, conditional formatting and freeze panes to improve reading.
- **Protect sheet/workbook:** restrict accidental edits; protection is not a substitute for encryption or secure access control.
- **Sort:** reorder records by one or more keys; include the full table so rows remain intact.
- **Filter:** show rows matching criteria without deleting hidden records.
- **Data validation:** constrain entries (e.g. score 0–100) with list, range or date rules.
- **Subtotal:** group by a sorted field and calculate aggregates per group.
- **Chart:** choose type for the comparison (bar = categories; line = trend; scatter = relationship); label units and avoid misleading axes.
- **Pivot table:**
  - summarize/group a data source by dragging fields into row, column, values and filter areas
  - it summarizes source records but does not replace cleaning them.
- **Goal Seek:** change one input to reach a target formula result; **Scenario:** save/compare sets of inputs and outputs.
- Example: let `F2=AVERAGE(B2:D2)`; Goal Seek can find the score needed in `D2` for `F2=75`, while keeping other marks fixed.
- **Macro:** automate a repeated spreadsheet sequence; document assumptions and review recorded code.

## 3. Presentation tools

- **Purpose:** communicate a structured message to an audience through visual slides; use readable text, relevant visuals and a clear sequence.
- Typical interface: slide thumbnails, slide canvas, menus/ribbon, notes pane and status bar; tools vary by version.
- **MS PowerPoint exam cue:**
  - select text and use `Home` → `Font` to change its font style
  - `Design` controls themes, while `Transitions` and `Animations` control slide/object effects.
- A **presentation** contains slides; theme/layout/master control shared design and content placement.
- Workflow: outline audience/message → select a consistent theme → add concise text/figures/media → check slide order and contrast → rehearse/show/export.
- Edit text, images, shapes, charts, audio/video; align and group objects; use speaker notes and handouts when needed.
- **Slide master:** shared fonts, background, placeholders, headers/footers/numbering; editing it updates linked layouts.
- Views: Normal (edit), Outline (text hierarchy), Slide Sorter (sequence), Notes/handout, Slide Show (delivery); names vary by application.
- **Transition:** effect between slides. **Animation:** effect on an object within a slide. Use sparingly to support sequence, not distract.
- **Action button/hyperlink:** navigate to a slide, file, URL or trigger an action during presentation.
- Multimedia: check file embedding/link paths, format compatibility, audio level, subtitles/alt text, and room/network availability.

## Fast tool-selection map

- Common reporting workflow:

```mermaid
flowchart LR
  S[Source records] --> C[Calc: clean, validate, calculate]
  C --> P[Pivot / chart summary]
  P --> W[Writer: report or mail merge]
  P --> I[Impress: explain results]
  W --> D[Review, protect, export]
  I --> D
```

- Plain-text flow: source records → validate/calculate in spreadsheet → summarize/chart → use results in a report or presentation → review and export.

| Need | Best feature |
|---|---|
| Personalize a repeated document | Mail merge |
| Recalculate results when marks change | Formula + cell references |
| Restrict valid values | Data validation |
| Summarize many rows by category | Pivot table / subtotal |
| Find one input that reaches a target output | Goal Seek |
| Compare alternative input sets | Scenarios |
| Keep slide styles consistent | Slide master/theme |

## Exam quick checks

- `=$B$2*C4`: copied formula keeps `$B$2` fixed, changes `C4` relatively.
- Sort changes order; filter hides nonmatching rows; neither is the same as deleting data.
- Transition = between slides; animation = on slide object.
- **PYQ cue:** the memory-based 2026 index lists one Word, two formatting, one spreadsheet and one PowerPoint question; counts describe one non-official paper only.

## Syllabus check

- [x] Word editing, find/replace, spelling, AutoCorrect, language and thesaurus
- [x] Character/paragraph/page formats, lists, headers/footers, tables
- [x] Mail merge and macro concept/safety
- [x] Spreadsheet interface, formatting/protection, formulas/functions/ranges/AutoFill
- [x] Sort/filter/validation/subtotals/charts/pivots/Goal Seek/scenarios
- [x] Presentation editing, text/graphics/media, master, views, transitions/animations/action buttons

## Sources

- [LibreOffice Getting Started Guide, 25.2](https://books.libreoffice.org/en/GS252/GS25200-Preface.html) — official, freely available suite guide; Writer/Calc/Impress concepts map across office suites.
- [LibreOffice Calc guide: Pivot Tables](https://books.libreoffice.org/en/CG252/CG25210-PivotTables.html) and [Data Analysis](https://books.libreoffice.org/en/CG252/CG25211-DataAnalysis.html) — pivot tables, goal seek, scenarios and related tools.
- [LibreOffice Calc online help](https://help.libreoffice.org/latest/en/text/scalc/guide/main.html) — formulas, references, sorting/filtering, validity, scenarios, protection and macros.
- [HPU B.Sc. Computer Science syllabus, 2018–19 (COMP102 Office Automation Tools)](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf) — historical comparison.
- [HPRCA Computer Teacher 2026 memory-based topic index](https://aipyqs.in/exams/hp-exams/computer-teacher/pyq) — one non-official paper index.
