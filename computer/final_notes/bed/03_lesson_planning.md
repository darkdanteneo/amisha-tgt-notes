# Lesson Planning

> B.Ed. unit 3 — a flexible plan that aligns outcomes, teaching activity and evidence.

## 1. Levels and components

- **Annual plan:** distributes curriculum and time across the year.
- **Unit plan:** sequences related outcomes, prerequisites, lessons and assessment.
- **Daily lesson plan:** concrete, teachable route for one class; adapt it in response to evidence rather than follow it mechanically.
- Plan backwards: intended learning → acceptable evidence → learning experiences and resources.
- Outcomes should be observable and bounded: “Given a trace table, the learner will correctly trace all iterations of a loop and justify the stop condition,” not “understand loops.”
- Include prerequisite check, content sequence, examples, learner activity, inclusive access, time, resources, assessment, closure and next step.

## 2. Worked 45-minute Computer lesson: tracing a counted loop

**Class:** introductory secondary programming. **Outcome:** learners trace `for` loops, predict output, and explain how range endpoints control repetition. **Prerequisites:** variable, assignment, print, ordered sequence. **Materials:** board/projector or paper trace cards; optional offline Python interpreter.

| Time | Teacher action | Learner action | Evidence / decision |
|---:|---|---|---|
| 0–4 min | State outcome and success criteria; ask: “How many times does `range(1,5)` supply a value?” | Commit to a prediction on paper | Baseline response identifies inclusive-stop misconception |
| 4–8 | Recall sequence/variable and show a number line 1…5 | Mark included/excluded endpoint | Check prerequisite; quickly reteach if needed |
| 8–16 | Model one iteration at a time; think aloud while completing trace table | Follow with fingers/markers and ask questions | Observe if learners update state and output in correct order |
| 16–25 | Give guided task `range(2, 8, 2)`; prompt “start, stop, step?” | Pairs fill trace rows; rotate reader and recorder | Check tables; group a short reteach if stop is included |
| 25–35 | Assign individual transfer: predict `for k in range(5, 0, -2): print(k)` | Complete output and explain termination | Independent assessment against 3 criteria |
| 35–41 | Compare prediction with optional interpreter output; address differences without treating execution as explanation | Test prediction and revise explanation | Ask learner to name which row changed their thinking |
| 41–45 | Exit ticket: choose a range for four values starting at zero; summarize one rule | Submit response and confidence note | Sort for next lesson: endpoint, step, or sequence gap |

**Worked transfer:** `range(5, 0, -2)` supplies 5, 3, 1; stop value 0 is excluded. Direction is negative, so the sequence decreases.

### Inclusive adaptations and offline fallback

- Provide a large-print, high-contrast trace table, verbally describe the board, permit keyboard access or a partner scribe, and give extra processing time without reducing the core reasoning outcome.
- Preteach “start,” “stop,” “step,” “iteration” with a small vocabulary card. Offer a partially filled first row, then fade it.
- If devices, electricity or internet are unavailable, use numbered cards as values and a learner as the loop controller; mark each pass on paper. The learning objective remains tracing and explaining, not operating a particular device.
- For extension, compare positive and negative step and construct the range for a stated output.

## 3. Planning models and principles

- Herbartian sequence is commonly recalled as preparation → presentation → association/comparison → generalisation → application. It can guide a lesson but should not become a rigid script.
- A constructivist plan elicits prior ideas, presents a meaningful problem, supports inquiry, invites learner explanation and revisits the concept after evidence.
- Align objectives, activities and assessment: if the objective is to debug, an assessment that only asks definitions is insufficient.
- Sequence concrete/visible cases before abstractions when useful; plan transitions and realistic timing; identify likely misconception and response in advance.
- Reflection after class: Which evidence showed independent learning? Who had access barriers? What should be retaught, extended or changed?

## Syllabus check

Plan includes measurable objectives, prerequisites, diagnostic, demonstration, guided/independent practice, inclusion, timing, assessment, closure and offline fallback.

## July 2026 paper practice

The supplied paper has no separately identified B.Ed. questions. Practice: defend why the lesson checks an initial prediction, then assess independently, and how the offline version preserves the same outcome.

## Sources

- [HPRCA Computer syllabus](../../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.txt), p. 5, Section 2.
- Chemistry shared-theory baseline: [Lesson Planning](../../../chemistry/final_notes/bed/04_lesson_planning.md), planning levels, objectives, Herbartian and constructivist models.
- Topic checklist: [Chemistry outline](../../../chemistry/bed_outline/04_lesson_planning.md).
