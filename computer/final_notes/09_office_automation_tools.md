# 09. Office Automation Tools

> **Syllabus focus:** word processing, formatting, mail merge/macros; spreadsheets and analysis tools; presentation design and delivery.

## 1. Word processing

  **Purpose:** create, revise, format, store and print/export text documents (letters, reports, notices and labels).
  Common interface: menus/ribbon/toolbars, document canvas, rulers, status bar and navigation pane; names and placement vary by suite/version.
  **MS Word 2021 exam cue:**
    `File` is for document tasks such as New/Open/Recent/Save/Print
    page margins are set from the layout controls. Text font, size, bold, italics and underline are in `Home` → `Font`.
  **Typical workflow:** create/open → enter/edit → format → review → save/export/print.
  Editing: select, insert/delete, cut/copy/paste, undo/redo, find/replace, spell check, AutoCorrect, language and thesaurus.
  Formatting scopes:
    Character: font, size, emphasis, color, case, text effects.
    Paragraph: alignment, line/paragraph spacing, indentation, tabs, bullets/numbering, borders/shading.
    Page/section: margins, orientation, size, columns, page/section breaks, headers/footers, numbering.
  Tables: create rows/columns; format, align, sort, merge/split cells, repeat header row and control page breaks.
  **Mail merge:**
  1. Combine a main document, recipient data source and merge fields.
  2. Preview; filter/sort recipients.
  3. Generate personalized letters, labels or email output.
  **Macro:** recorded or scripted sequence of actions; automates repetitive work. Enable only trusted macros because executable macros can carry malware.
  Example: prepare 40 certificates from a template and a spreadsheet; use merge fields for learner name, class and date.

## 2. Spreadsheets

  **Purpose:** organize tabular data, recalculate results, analyze/summarize records and communicate patterns with charts.
  Common interface: workbook title/menu or ribbon, formula bar, name box, grid, row/column headers, sheet tabs, status bar and toolbar; labels vary by product/version.
  Workbook contains sheets; sheet is a grid of cells addressed by column/row (e.g. `B4`). A range may be `B2:B20`.
  **Formula starts with `=`**; operator precedence and parentheses matter.
  References:
    Relative `B2`: changes when copied.
    Absolute `$B$2`: row and column fixed.
    Mixed `$B2` or `B$2`: lock one dimension.
  Example grade sheet:

| Cell | Contents / formula | Meaning |
| --- | --- | --- |
| `B2:D2` | scores 74, 81, 68 | three marks |
| `E2` | `=SUM(B2:D2)` | total = 223 |
| `F2` | `=AVERAGE(B2:D2)` | mean = 74.33… |
| `G2` | `=IF(F2>=40,"Pass","Review")` | conditional result |

  Common functions: `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `IF`, date functions; syntax varies slightly by product/locale.
  **AutoFill:** extend a series/formula; check references shift as intended.
  Format cells by number/date/currency/percent; use borders, styles, conditional formatting and freeze panes to improve reading.
  **Protect sheet/workbook:** restrict accidental edits; protection is not a substitute for encryption or secure access control.
  **Sort:** reorder records by one or more keys; include the full table so rows remain intact.
  **Filter:** show rows matching criteria without deleting hidden records.
  **Data validation:** constrain entries (e.g. score 0–100) with list, range or date rules.
  **Subtotal:** group by a sorted field and calculate aggregates per group.
  **Chart:** choose type for the comparison (bar = categories; line = trend; scatter = relationship); label units and avoid misleading axes.
  **Pivot table:**
    summarize/group a data source by dragging fields into row, column, values and filter areas
    it summarizes source records but does not replace cleaning them.
  **Goal Seek:** change one input to reach a target formula result; **Scenario:** save/compare sets of inputs and outputs.
  Example: let `F2=AVERAGE(B2:D2)`; Goal Seek can find the score needed in `D2` for `F2=75`, while keeping other marks fixed.
  **Macro:** automate a repeated spreadsheet sequence; document assumptions and review recorded code.

## 3. Presentation tools

  **Purpose:** communicate a structured message to an audience through visual slides; use readable text, relevant visuals and a clear sequence.
  Typical interface: slide thumbnails, slide canvas, menus/ribbon, notes pane and status bar; tools vary by version.
  **MS PowerPoint exam cue:**
    select text and use `Home` → `Font` to change its font style
    `Design` controls themes, while `Transitions` and `Animations` control slide/object effects.
  A **presentation** contains slides; theme/layout/master control shared design and content placement.
  Workflow: outline audience/message → select a consistent theme → add concise text/figures/media → check slide order and contrast → rehearse/show/export.
  Edit text, images, shapes, charts, audio/video; align and group objects; use speaker notes and handouts when needed.
  **Slide master:** shared fonts, background, placeholders, headers/footers/numbering; editing it updates linked layouts.
  Views: Normal (edit), Outline (text hierarchy), Slide Sorter (sequence), Notes/handout, Slide Show (delivery); names vary by application.
  **Transition:** effect between slides. **Animation:** effect on an object within a slide. Use sparingly to support sequence, not distract.
  **Action button/hyperlink:** navigate to a slide, file, URL or trigger an action during presentation.
  Multimedia: check file embedding/link paths, format compatibility, audio level, subtitles/alt text, and room/network availability.

## Fast tool selection map

  Common reporting workflow:

```mermaid
flowchart LR
  S[Source records]   > C[Calc: clean, validate, calculate]
  C   > P[Pivot / chart summary]
  P   > W[Writer: report or mail merge]
  P   > I[Impress: explain results]
  W   > D[Review, protect, export]
  I   > D
```

  Plain text flow: source records → validate/calculate in spreadsheet → summarize/chart → use results in a report or presentation → review and export.

| Need | Best feature |
| --- | --- |
| Personalize a repeated document | Mail merge |
| Recalculate results when marks change | Formula + cell references |
| Restrict valid values | Data validation |
| Summarize many rows by category | Pivot table / subtotal |
| Find one input that reaches a target output | Goal Seek |
| Compare alternative input sets | Scenarios |
| Keep slide styles consistent | Slide master/theme |

## 4. Spreadsheet analysis trace and version limits

Use a small marks table (`Class, Learner, Test1, Test2`): first validate marks as whole numbers 0–100; add `Total=SUM(Test1:Test2)` and `Mean=AVERAGE(Test1:Test2)`; sort the entire table by class then learner; filter one class; add subtotals by class; build a PivotTable with Class in Rows, Learner in Values (count) and Mean in Values (average); chart class averages with labeled axis. Filtering hides rows; sorting reorders full records; neither removes source records.
- Formula copy check: in `E2`, `=$B$1*C2`, copying down to `E3` keeps `$B$1` fixed and changes `C2` to `C3`. Mixed references lock only the row or column. Verify the result before filling a large range.
- Goal Seek changes one input cell to make one formula equal a target. Scenario analysis stores multiple input sets for comparison. They answer different what-if questions.
- **Microsoft Excel worksheet capacity (Excel 2016, 2019, 2021, 2024 and Microsoft 365 support page):** 1,048,576 rows × 16,384 columns (last column XFD). Capacity is not practical data-processing performance; memory and model limits may constrain use sooner.
- **Read Q49's wording carefully:** “maximum number of columns” in current Excel is **16,384**; none of its options (150, 255, 275, 120) is correct under that reading. “Maximum size for a column” could instead mean column **width**, whose Excel limit is **255 characters**; that would make option B plausible but answers a different quantity. Excel 97–2003 worksheets had 256 columns. Since the paper says neither “count” nor “width” and gives no version, the stem/options do not establish one unambiguous answer. Do not present 255 as the modern column count.
- **Selective printing (Q63, Word 2021):** choose `File → Print`, open the `Print All Pages`/settings menu, choose `Custom Print`, then enter `2,4,6-8` in the `Pages` box and select `Print`. Commas separate individual pages/ranges; a hyphen marks a consecutive range. Check preview before printing.

- **Syllabus check:** editing/proofing, formatting, mail merge/macros, spreadsheet formulas/analysis and presentation authoring/delivery are covered above.

**July 2026 paper practice (Q49, Q53, Q63, Q79, Q80).** Q49 is ambiguous: current column count is 16,384, while 255 is the maximum width in characters; legacy Excel 97–2003 had 256 columns. Q63's printed example is `2,4,6-8` in Word 2021 Custom Print. For other Word command locations, name the stated release; PowerPoint Home→Font formats selected text, while Design themes and Transitions are different command areas.

**Recall:** Why sort the full rectangular dataset? When choose Goal Seek over scenarios? **Scenario:** Correct an invalid score, summarize class results, and prepare personalized certificates with a mail merge.

**Sources:** [LibreOffice Getting Started 25.2](https://books.libreoffice.org/en/GS252/GS25200-Preface.html); [Calc Guide: Pivot Tables](https://books.libreoffice.org/en/CG252/CG25210-PivotTables.html); Microsoft Excel [specifications and limits](https://support.microsoft.com/en-us/excel/excel-specifications-and-limits) and [legacy worksheet compatibility](https://support.microsoft.com/en-us/office/worksheet-compatibility-issues); [Microsoft Word printing](https://support.microsoft.com/en-gb/word/print-a-document-in-word); evidence [C09](../final_notes_support/evidence/C09.md).
## Exam quick checks

  `=$B$2*C4`: copied formula keeps `$B$2` fixed, changes `C4` relatively.
  Sort changes order; filter hides nonmatching rows; neither is the same as deleting data.
  Transition = between slides; animation = on slide object.
  **PYQ cue:** the memory based 2026 index lists one Word, two formatting, one spreadsheet and one PowerPoint question; counts describe one non official paper only.

## Worked spreadsheet analysis

Suppose `A2=8`, `B2=50`, and the tax rate 5% is in `E1`. Enter `=A2*B2*(1+$E$1)` in C2. The result is 420. Copy it to C3 and relative references become `A3` and `B3`, while `$E$1` stays fixed. `$A2` fixes the column only and `A$2` fixes the row only. Check percentage versus decimal input and the spreadsheet's rounding/display settings.

Apply whole-number validation between 0 and 100 to a marks range. A filter can show only marks below 40 while leaving other records in the sheet. A PivotTable can group those records by class and calculate count or average; refresh it after the underlying data changes. Choose a column chart for comparing class totals and a line chart for values over time.

For price 50 and cost 30, use `profit = quantity*(price-cost)`. With quantity in B2 and formula `=B2*(50-30)` in C2, Goal Seek can set C2 to 1000 by changing B2, yielding quantity 50 under this linear model. A scenario stores a combination of inputs for comparison; Goal Seek varies a selected input to reach a specified formula result.
