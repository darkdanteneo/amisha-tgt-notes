# 5. Logical Reasoning

> **Core rule:** Write the rule / relation before choosing an answer. In a finite series or ambiguous wording, more than one pattern may fit; use the simplest rule consistent with every term and the options.

## Quick moves for timed questions

| Cue in the question | First move | Check before answering |
|---|---|---|
| Immediately before / after | Find the rarer neighbour; check the other two positions.<br>For consonant–consonant–vowel, scan vowels and look two places left. | Skip incomplete windows at the ends; count matching positions. |
| Letter clusters or codes | Write successive signed shifts.<br>For shuffled digit codes, match repeated letters to repeated code digits across examples. | Use direct position alignment only if the question or all examples establish the order. |
| Linear boxes or seating | Number slots; place absolute positions; keep immediate-neighbour clues as blocks.<br>Test candidate slots against the tightest clue. | Two people between means three steps. Stop once the requested result is fixed across all surviving arrangements. |
| Circular seating | Anchor one person at slot 0; number clockwise.<br>Facing inward: left adds, right subtracts. Facing outward reverses the signs. | Wrap modulo the number of seats.<br>For mixed facing, use the facing of the person named as the reference. |
| Digits changed one by one | Write each output below its original digit. Tally output digits only if the question asks about repetition. | Count distinct repeated digits or repeated positions as requested. Follow any special rule for 0, 9 or out-of-range outputs in the stem. |
| Must / could / cannot | Must: try one counterexample. Could: build one valid case. Cannot: show every allowed case fails or derive a contradiction. | Test the option against every stated clue. |
| Argument or graph | Find the conclusion and its supporting evidence. For a chart, check units and denominator before arithmetic. | A true statement can be irrelevant. Compare approximate values only when the gap clearly separates the options. |

- **During practice:**
  - Record accuracy and time by question type.
  - If a first pass gives no usable rule or placement, flag the item and return after quick questions when the test interface permits.
  - Set your time budget from the paper's instructions and your own timed attempts.
- See [LSAC's suggested reasoning approach](https://www.lsac.org/lsat/taking-lsat/test-format/logical-reasoning/suggested-approach-logical-reasoning) for judging options against the actual question. The placement, coding and digit examples below use local HPRCA formats.

## Number, letter and symbol series

### Arithmetic, geometric, difference and ratio patterns

- **Arithmetic:** constant difference `d`; nth term `a_n = a₁ + (n−1)d`.
- **Geometric:** constant ratio `r`; nth term `a_n = a₁r^(n−1)`.
- Check first differences, second differences, ratios, squares / cubes, primes, alternating operations and digit sums.
- Example: `3, 7, 11, 15, ?` → +4 each → **19**.
- Example: `2, 6, 18, 54, ?` → ×3 → **162**.
- Difference example: `2, 6, 12, 20, 30, ?`; differences `4,6,8,10`, next `12` → **42**.

### Alternating, interleaved and missing-term sequences

- Separate odd-position and even-position terms when the pattern alternates.
- Example: `2, 10, 4, 20, 6, 30, ?` → odd terms 2,4,6,**8**; even terms 10,20,30.
- Example: `1, 4, 2, 8, 3, 12, ?` → pairs `(n,4n)` → **4**.
- Missing term: test the same rule across the gap from both sides; avoid a rule that explains only the values before the blank.

### Letter positions, reversals and mixed sequences

- State convention: `A=1, B=2, …, Z=26`; wraparound after Z only if question implies it.
- Letter shift example: `C, F, I, L, ?` → +3 positions → **O**.
- Reverse-position example: `A↔Z, B↔Y`; position sum is 27.
- Mixed example: `A1, C3, E5, ?` → letters +2 and numbers +2 → **G7**.
- Convert letters to positions when letter arithmetic is unclear; check reversal, alternating direction and word length.

### Wrong-term identification and ambiguous patterns

- Example: `2, 5, 10, 17, 25, 37`; intended `n²+1` gives `2,5,10,17,26,37`, so **25** is wrong.
- A short list can fit many formulas; explain intended rule and identify the one term that violates it.
- If two simple rules fit equally well and options do not resolve the ambiguity, flag the item rather than inventing a unique answer.

![Number-line difference check and alphabet positions](images/05_series_strip.svg)

## Analogies, classification and coding

### Word, numerical and letter analogies

- Identify relation and direction: instrument → quantity, cause → effect, part → whole, worker → tool, object → function, category → member.
- Example: `thermometer : temperature :: barometer : ?` → **pressure** (instrument measures quantity).
- Number analogy: `4 : 16 :: 7 : ?` → square → **49**. Check that the same operation applies in both pairs.
- Letter analogy: `A : C :: D : ?` → +2 → **F**.

### Odd-one-out and common-relationship tests

- Find a property shared by three / more choices and explain why the outlier differs.
- Example: `square, triangle, circle, cube` → **cube** (3D; others 2D). State the classification dimension.
- Number example: `9, 16, 25, 30` → **30** (others perfect squares).
- Distractor rule: choose a natural, consistent category; do not switch classification midway.

### Letter shifts, substitutions, symbol and relationship coding

- Check shift size, direction, position-specific shift, reversal, alphabet position, substitution table and word order.
- Example: `CAT → DBU` shifts each letter +1; `DOG → **EPH**`.
- Example: if each code letter is previous alphabet letter, `LION → **KHNM**`.
- Relationship code: assign each symbol a precise operation first (e.g., `A + B` means A is parent of B); then translate left-to-right and distinguish “A is B's…” from “B is A's…”.
- Verify a proposed code on all given examples; one matching pair is not enough.

### Worked examples and distractors

1. `ACE : BDF :: MOQ : ?` → each letter +1 → **NPR**.
2. `3 : 12 :: 5 : ?` if rule is `n × (n+1)`, answer **30**; if only one pair is given, alternative rules may exist. Use choices / stated rule.
3. Analogy order matters: `bird : nest :: bee : hive`; reversing the first pair would reverse the relation.

## Relationships and spatial reasoning

### Family trees, generations and coded relations

- Draw a tree with each generation on a separate row; use only gender / relation explicitly given.
- Example: A is B's mother's brother → A is B's **maternal uncle**. If gender is unknown, say “parent's sibling,” not aunt / uncle.
- Example: P is Q's daughter; Q is R's son → P is R's **granddaughter**.
- For coded relations, decode one symbol at a time, preserving direction and generation.

![Worked family tree: P is Q's daughter and Q is R's son; P is R's granddaughter](images/05_family_tree_example.svg)

### Directions, turns, distance and displacement

- Draw compass: N up, E right, S down, W left. Right / left are relative to current facing direction, not page observer.
- Example: walk 3 km north then 4 km east. Distance = **7 km**; displacement = `√(3²+4²)=5 km` northeast.
- For turns: update facing after each turn, then plot movement. North → right faces east → right faces south.

![Compass axes and a worked 3–4–5 displacement example](images/05_direction_grid.svg)

### Ranking, ordering, age, seating and box arrangements

- Translate comparisons into inequalities / a row. If A taller than B and B taller than C, `A>B>C`; A is 1st / tallest, C 3rd / shortest.
- **Ranking from both ends:**
  - Left rank `L`, right rank `R`: total `N = L + R − 1`.
  - Example: 7th from left and 9th from right → `7+9−1=15`.
- Seating: mark seats and direction faced; “left of” depends on facing. Fix one anchor only if arrangement is rotationally equivalent.
- Ordering / boxes: use a grid or slots; record each clue once; propagate direct constraints; test remaining possibilities.
- Ages: assign variables; “A is 4 years older than B” → `A=B+4`; sum / ratio clues form equations.

### Clocks, calendars, mirror images, rotations and paper folding

- Clock angle at `h:m`: hour hand `30h + 0.5m` degrees; minute hand `6m` degrees. Smaller angle `min(|difference|, 360−|difference|)`.
- Example at 3:30: hour hand 105°, minute hand 180°; smaller angle = **75°**.
- **Leap years:**
  - Divisible by 4; century years must be divisible by 400.
  - 2000 was a leap year; 1900 was not.
  - Common year: 365 days; leap year: 366.
- Mirror image reverses left–right across the mirror plane; top–bottom stays fixed. Water reflection reverses top–bottom.
- Rotation: track a marked corner / arrow and count quarter-turns; clockwise and anticlockwise are opposite.
- Paper folding: each fold maps a point across the fold line; after unfolding, hole count generally multiplies by 2 per independent fold (unless holes align / lie on fold).

### Maps, orientation and data-sufficiency exercises

- Use north arrow / scale / legend; keep map direction separate from traveller's facing direction.
- **Data sufficiency:**
  - Decide whether the statements are enough; calculating everything may be unnecessary.
  - Test statement I alone, II alone, then both together.
  - Do not assume unstated values.
- Example: “What is x?” (I) `x+y=8`; (II) `y=3` → I alone insufficient, II alone insufficient, together `x=5` → both together sufficient.
- For distance / direction, a route's total distance and net displacement answer different questions.

## Deduction and argument

### Statements, conclusions, premises and validity

- Premise = given statement; conclusion = claim said to follow. Validity asks whether the conclusion must follow **if premises are true**, not whether premises match real life.
- Example: All metals conduct; copper is a metal; therefore copper conducts (valid form).
- A conclusion is definite only if it is true in every case allowed by the premises. Avoid outside knowledge.

### Syllogisms, Venn diagrams and existence assumptions

- **Translate statements into sets:**
  - **All A are B:** A lies inside B.
  - **No A are B:** sets are disjoint.
  - **Some A are B:** overlap exists.
  - **Some A are not B:** at least one A lies outside B.
- “All A are B” does not mean all B are A; nor does it prove that A exists unless the exam explicitly uses existential import.
- Example: All roses are flowers; some flowers fade quickly. No conclusion that some roses fade quickly (the “some” may be non-roses).

![Venn diagrams for inclusion and overlap](images/05_venn_sets.svg)

### Conditional statements, converse and contrapositive

- **Conditional forms:**
  - `P → Q`: if P, then Q.
  - Converse: `Q → P` (not equivalent).
  - Inverse: `¬P → ¬Q` (not equivalent).
  - Contrapositive: `¬Q → ¬P` (logically equivalent).
- Valid rules: modus ponens (`P→Q`, P ⇒ Q); modus tollens (`P→Q`, ¬Q ⇒ ¬P).
- Invalid affirming consequent: `P→Q`, Q ⇒ P. Invalid denying antecedent: `P→Q`, ¬P ⇒ ¬Q.
- Example: If it rains, the road is wet. Road wet does not prove rain; a sprinkler may have made it wet.

### Assumptions, inference, cause and effect, course of action

- **Assumption:** unstated idea required for argument to work. Ask: if it were false, would the reasoning weaken?
- **Inference:** conclusion supported by text / data; stronger than speculation, narrower than what could be true.
- **Cause vs correlation:** two variables changing together does not prove one causes the other; check time order, mechanism and confounders.
- Course of action should address stated problem, be feasible, proportionate and within authority; avoid extreme action unsupported by the stem.
- Example: “A school has repeated water interruptions” → check supply / storage and provide safe water promptly; closing all schools indefinitely is not a proportionate first response without further evidence.

### Data sufficiency and counterexample practice

- To reject “all A are B,” one valid counterexample `A and not B` is enough. To prove existence, need at least one witness.
- For “some A are B,” a single overlap is sufficient; a diagram with disjoint sets is a counterexample.
- Counterexample: “All birds fly.” Penguin is a bird that does not fly → universal claim false.
- Use only information given; do not fill a gap with a stereotype or familiar fact unless the stem permits general knowledge.

## Counting and data interpretation

### Counting rules, permutations, combinations and probability

- Fundamental counting principle: if stage 1 has `m` choices and stage 2 has `n`, total ordered outcomes `m×n`.
- Permutations (order matters): `nPᵣ = n!/(n−r)!`; combinations (order does not): `nCᵣ = n!/[r!(n−r)!]`.
- Example: arrange 3 of 5 different books: `5P3=5×4×3=60`. Choose 3 of 5 for a team: `5C3=10`.
- Probability for equally likely outcomes: `P(E)=favourable/total`; `0≤P≤1`. Complement `P(not E)=1−P(E)`.
- Fair die: P(even)=3/6=1/2. Two independent coin tosses: P(two heads)=1/2×1/2=1/4. Without replacement events are usually dependent.

### Ratios, percentages and tables

- Ratio `a:b` compares quantities with same units; simplify by common factor. Keep order: boys:girls differs from girls:boys.
- Percentage change `=(new−old)/old ×100%`; percentage point change is direct difference of percentages.
- Example: price rises from ₹80 to ₹100 → `(20/80)×100=25%` increase. A rise from 20% to 25% is +5 percentage points, or 25% relative increase.
- Weighted total / average: multiply each value by its frequency, add, divide by total frequency.
- Read table headings, units, total row and date; distinguish raw count from percent.

### Bar, line and pie charts; graphical comparisons

- Bar chart: compare categories; bars have gaps. Histogram: continuous intervals; adjacent bars touch.
- Line graph: change across ordered time / continuous variable; inspect axis scale and missing periods.
- Pie chart: sector angle `= category/total × 360°`; percentage `= angle/360 ×100%`.
- Example: 72° slice = `72/360=20%` of total. If total is 250, category count = `0.2×250=50`.
- For trend comparisons use same scale; beware truncated axes that exaggerate differences.

### Worked examples and exam-style problems

1. A shop sells 30, 42 and 48 notebooks on three days. Mean = `(30+42+48)/3 = 40`.
2. Red:blue balls = 3:5 and total = 64. One ratio part = 64/8=8; red = **24**, blue = **40**.
3. A bag has 4 red and 6 blue balls; one drawn, not replaced; second drawn. P(two red) = `(4/10)×(3/9)=2/15`.
4. A fair spinner has 8 equal sectors, 3 green. P(not green)=`5/8`.
5. Monthly values 10, 15, 15, 20: median = `(15+15)/2=15`; mode 15; range = `20−10=10`.

## Worked drills: trace each clue

### Seven-box puzzle: eliminate positions before filling

Seven boxes A, C, E, F, G, H and I are stacked top to bottom:

- C is 3rd; one box lies between C and G; G is not on top.
- I is immediately below H.
- A is immediately above F; F is at an even position.

![Seven-box elimination for the HPRCA practice puzzle](images/05_boxes_trace.svg)

- Number slots from the top. C = 3, so G must be 1 or 5; “not on top” eliminates 1 → **G = 5**.
- F can be 2, 4 or 6. F = 4 would put A in C's occupied slot 3; F = 6 would put A in G's occupied slot 5. Thus **F = 2, A = 1**.
- H must be immediately above I. Only slots 6–7 remain for that pair; E = 4.
- Final order: **A, F, C, E, G, H, I**. Second from top = **F**.
- Each clue is used once; all seven labels occupy one slot. The requested position is unique.

### Independent seating and harder box variant

**Five people face north.** E is in the middle; C sits immediately right of E; B is at the right end; D sits immediately left of A.

- Fix E3, C4, B5; D/A must fill 1/2 in that order.
- Left to right: **D – A – E – C – B**. Facing direction matters; “right” is the person's right, which is page-right when facing north.

**Seven-box variant.** Boxes A–G go in slots 1–7 from top to bottom. C is 4th; E is immediately above C; G is at the top; D is at the bottom; A is immediately above F and F is even; B is even.

- Place G1, E3, C4, D7. A/F can only be a consecutive pair in remaining slots.
- F=2 would put A in occupied slot 1; F=4 is C; F=6 gives A5. Therefore F6, A5; B2.
- Unique order: **G – B – E – C – A – F – D**. Verify every clue against the filled row.

### Letter windows, code intersections and alphabet sorting

**Consonant window (Chemistry Teacher 26018, GA Q8):** count a consonant only when its immediate left and right neighbours also satisfy the rule.

`W Q K M Z B N J A N X S Y N U X N O I`

- Scan triples, not isolated letters: `N-J-A` qualifies; `Y-N-U` qualifies; `X-N-O` qualifies.
- Exactly **3**. Vowels are A, E, I, O, U; Y counts as a consonant here.

**Common-word code (Computer Teacher 26032, GA Q8):**

- `conflict of interest` → `tg pu bv`; `interest in investment` → `kb tg cn`.
- The only shared word is `interest`; the only shared code is **tg** → `interest = tg`.

**Letter-pair analogy (Computer 26032, GA Q21):**

- `QKT → UOX` and `FJM → JNQ`: add 4 to each letter position.
- Apply to `BGL`: B→F, G→K, L→P → **FKP**. Check all three positions.

**Shift then sort (Computer 26032, GA Q31):**

- `TRANQUIL`, each letter one step back: `S Q Z M P T H K`.
- Sort alphabetically: `H K M P Q S T Z`; 5th from left = **Q**.

**Letter-cluster odd one out (Chemistry 26018, GA Q22):**

- Options: FRI, ZLX, XJV, AMY. In ZLX, XJV and AMY, each letter advances **+12**, wrapping after Z (`Z+12=L`).
- FRI gives F→R (+12) but R+12 wraps to D, not I. **FRI** is the outlier.

### Coded family relations: separate given facts from assumptions

For `M + K × L ÷ P − R`, where `+ = sister`, `× = wife`, `÷ = father`, `− = brother`:

1. M is K's sister.
2. K is L's wife.
3. L is P's father.
4. P is R's brother.

- Standard exam convention treats K as the mother of P / R and L as R's father; then M is R's **maternal aunt** (mother K's sister).
- Strictly, the symbols state only “wife of” and “father of P”; they do not independently prove K is R's mother. If assumptions are not allowed, report the most specific stated relation instead of overclaiming.
- Direction check: `A ÷ B` means **A is B's father**, not the reverse.

### Rank from both ends

- Formula: `class size = rank from top + rank from bottom − 1` because the student is counted at both ends.
- Computer 26032 GA Q35: Shahid is 67th from top and 29th from bottom → `67 + 29 − 1 = 95` students.

### Bar chart and cumulative table

Practice counts: library loans by month are Jan 20, Feb 30, Mar 50, Apr 40.

![Worked bar chart for reading a scale, difference and cumulative share](images/05_reasoning_bar_chart.svg)

| Month | Count | Cumulative count |
|---|---:|---:|
| Jan | 20 | 20 |
| Feb | 30 | 50 |
| Mar | 50 | 100 |
| Apr | 40 | 140 |

- Total = **140**. Through March = **100**, so share = `100/140 × 100 ≈ 71.4%`.
- March exceeds February by **20**; relative rise uses February as denominator: `20/30 × 100 ≈ 66.7%`.
- Read axis units / scale first; distinguish a count difference from percentage change and state the denominator.

### Paper-folding trace

- One vertical fold reflects the punch across the crease. One punch away from the fold → **2** holes when opened; a punch on the crease stays in the same position.
- Each additional independent fold can double holes only when they do not overlap or lie on a fold. Track the crease and punch position; do not multiply blindly.

![One vertical fold reflects a punched point into a matching hole](images/05_paper_fold.svg)

### Three timed TGT formats

| Paper and item | Short solution |
|---|---|
| Non-Medical 25002, file 1, Q114 | `TORN → 5987`, `RONS → 7845`. Both have R/O/N, so the shared digits 5/7/8 belong to those letters. S occurs only in RONS and 4 only in its code. **S = 4**. Reading RONS position by position would give 5 and conflict with TORN's mapping. |
| Medical 25003, file 1, Q120 | Transform `3 2 5 6 7 4 1 → 4 0 6 4 8 2 2` using odd +1, even −2. Tally the output: two **distinct** digits recur (4 and 2). **Answer: 2**. |
| Non-Medical 25002, file 6, Q13 | Inward-facing clockwise slots 0–5: I0, K2 (one between from I's left), H5 (three left from K), U4 (right of H), J1 (U three right of J), V3 (remaining slot). Counting left from V gives U, H, I. **Answer: 2 between**. |

![Clockwise seat numbering and the two intervening seats from V's left](images/05_circle_seating.svg)

**Try before reading the key**

1. Shuffled codes: `MINT → 5832`, `TINS → 8327`. Which digit codes S?
2. Apply odd +1 and even −2 to `7354261`. How many distinct output digits occur at least twice?
3. Six people face inwards. From A, B is second to the left and C is immediately to the right. Counting from B's left, how many people are between B and C?

**Key:** 1. **7** (only digit unique to TINS). 2. **2** (output `8462042`; 4 and 2 recur). 3. **2** (A0, B2, C5, with slots 3 and 4 between).

Sources: [25002 file 1](../../raw_data/00_syllabus_and_pyqs/HPRCA_TGT_NonMed_25002_2025_1.pdf), [25002 file 6](../../raw_data/00_syllabus_and_pyqs/HPRCA_TGT_NonMed_25002_2025_6.pdf), [25003 file 1](../../raw_data/00_syllabus_and_pyqs/HPRCA_TGT_Med_25003_2025_1.pdf).

## Previous-paper mapping

### Question stems, diagram inspection and source-page locations

- **Work from the original page:**
  - Record post code, paper date, question number, full stem, options and any diagram / table.
  - Check the question: “must be true,” “could be true,” “closest” or “data sufficient.”
- Diagram questions: inspect labels, arrowheads, scale, orientation and whether figure is mirrored / rotated; extracted text often omits this evidence.

### Distinguish candidate selections from marked or verified keys

- The local [Teacher Chemistry 26018 response sheet](../../raw_data/00_syllabus_and_pyqs/HPRCA_CBSE_Chemistry_Teacher_2026_PostCode_26018.pdf) is a different post code and must be treated as practice-style material only, not a forecast.
- The [Computer Teacher 26032 searchable paper](../../../computer/raw_data/00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.txt) is also a different post code; use the PDF for page / layout confirmation.
- Candidate response, keyed option and official final answer are distinct. Verify any answer against a reliable reasoning chain; flag ambiguous series / syllogism conventions.
- Local source leads: [reasoning outline](../../hpgk_outline/05_logical_reasoning.md), [IndiaBIX reasoning index](../../raw_data/05_general_awareness_hp/extra_notes/Logical_Reasoning_IndiaBIX.md), [deduction notes](../../raw_data/05_general_awareness_hp/extra_notes/Logical_Deduction_IndiaBIX.md), [local reasoning overview](../../raw_data/05_general_awareness_hp/specialized_topics/Logical_reasoning.md), [extracted worked-reference](../../extracted_reference/05_general_awareness_hp/02_reasoning_english_hindi.md). These are supporting practice sources, not authenticated exam keys.

### Static question trace

| Paper / General Awareness item | Note coverage | Answer / limitation |
|---|---|---|
| Chemistry Teacher 26018 Q8, PDF p. 38 | Letter windows | 3 qualifying consonants; Y counts as a consonant. |
| Chemistry Teacher 26018 Q19, PDF p. 42 | Coded relations | Maternal aunt under the usual family-puzzle convention; strict wording does not prove K is R's mother. |
| Chemistry Teacher 26018 Q22, PDF p. 43 | Alphabet cluster | FRI is the outlier; the other three advance each letter by +12 with wraparound. |
| Chemistry Teacher 26018 Q30, PDF p. 46 | Seven-box arrangement | F is second; clue elimination gives a unique order. |
| Computer Teacher 26032 Q8, PDF p. 34 | Common-word coding | `interest = tg` by intersection. |
| Computer Teacher 26032 Q21, PDF p. 38 | Letter analogy | +4 per letter; BGL → FKP. |
| Computer Teacher 26032 Q31, PDF p. 42 | Shift then sort | Fifth letter is Q. |
| Computer Teacher 26032 Q35, PDF p. 43 | Rank from both ends | `67+29−1 = 95` students. |

### Coverage check

- [x] Number / letter / symbol series: arithmetic, geometric, difference, alternating, interleaved, mixed letters, missing / wrong terms and ambiguity.
- [x] Word / number / letter analogies, classification, coding / decoding and worked examples.
- [x] Family relations, directions, rank, age / ordering / seating, clocks, calendars, mirrors / rotations / folds, maps and data sufficiency.
- [x] Validity, syllogisms / Venn, existence caveat, conditionals / converse / contrapositive, assumptions, inference, cause / effect and action selection.
- [x] Counting, permutations / combinations, probability, ratios, percentages, tables, bar / line / pie interpretation and worked problems.
- [x] Previous-paper traces and 8 diagrams covering series, directions, sets, family tree, box grid, bar chart, paper fold and circular seating.
