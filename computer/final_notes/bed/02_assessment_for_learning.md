# Assessment for Learning

> B.Ed. unit 2A — use evidence during learning to decide what happens next.

## 1. Formative assessment cycle

**Assessment for learning** elicits evidence against a clear learning intention and uses it to improve the next teaching/learning step. It is defined by its use, not by whether a quiz is short or graded.

1. Share a focused **learning intention**: “Trace a loop and predict its output.”
2. Make **success criteria** visible: initialise correctly; record condition and update; list output in order; explain termination.
3. Elicit evidence (question, observation, draft, trace table, exit ticket).
4. Compare evidence with criteria and identify the specific gap.
5. Give actionable feedback and adapt instruction.
6. Recheck with a parallel task; record whether performance is now independent.

| Evidence | What it can reveal | Useful next move |
|---|---|---|
| Hinge question | Whether many learners share one misconception | Pause progression and reteach that step |
| Trace table | First incorrect state or skipped condition | Model the transition at that row |
| Think-aloud | Learner’s reasoning, not only answer | Ask a prompt that tests the rule they used |
| Exit ticket | Individual end-of-lesson evidence | Group follow-up by misconception next lesson |
| Self/peer check | Ability to use criteria | Teach respectful, evidence-linked feedback; teacher verifies |

Feedback states what meets the criterion, what is missing, and the next action. “Good work” or a mark alone gives little direction. Feedback should be timely, understandable and achievable.

## 2. Baseline, formative, self and peer assessment

- **Baseline/diagnostic check:** before or at the start of a sequence; finds prerequisites and starting points (e.g., ask students to update a variable without using a loop).
- **Formative:** during teaching; informs immediate adjustment. A final task can still inform later remediation, but its role in that later lesson is formative.
- **Self-assessment (assessment as learning):** learner compares work to criteria, identifies a gap and chooses a next step. It develops metacognition; it is not an excuse to transfer teacher grading responsibility.
- **Peer assessment:** students use taught criteria to offer evidence-based feedback. Model sentence frames (“The trace changes here because…”) and protect dignity; teacher checks quality.
- **Summative (assessment of learning):** summarizes achievement after a defined period; often used for reporting or certification.

| Dimension | For learning | As learning | Of learning |
|---|---|---|---|
| Main agent/use | Teacher adapts instruction | Learner regulates own learning | Teacher/institution reports attainment |
| Typical evidence | Hinge question, observation | Self-check, peer critique, reflection | End-unit test, practical, project |
| Key question | What should we teach next? | What is my gap and next step? | What has been achieved? |

## 3. Worked trace-table exit ticket and response plan

**Learning intention:** trace a `while` loop and state why it ends. Success: initial state, condition, updated state and output are all correct.

```python
n = 1
while n < 5:
    print(n)
    n += 2
```

**Exit ticket:** fill `n before test | condition | printed? | n after update` and state the final value.

| n before test | `n < 5` | Printed | n after update |
|---:|---|---|---:|
| 1 | True | 1 | 3 |
| 3 | True | 3 | 5 |
| 5 | False | — | 5 |

Expected output `1, 3`; final value 5. The condition is checked before each pass; 5 is not printed.

**Teacher response to sample evidence (24 learners):**

| Response pattern | Count | Instructional decision |
|---|---:|---|
| Full trace and termination explanation correct | 15 | Extend: change start/step and predict before running |
| Correct output but says “loop runs while n is 5” | 5 | Reteach condition as a gate checked before the body; use a number line |
| Omits update or repeats n=1 | 3 | Model state changes and require one row per pass |
| Blank / syntax-focused answer only | 1 | Confer privately: check prerequisite understanding and access/language barrier; give a scaffolded parallel task |

Numbers above are an illustrative class dataset, not a claim about a real class. Reassess the two target misconceptions with a new loop; do not infer mastery from a corrected example alone.

## 4. Formative tools and quality safeguards

- Questioning: ask all learners to commit to a prediction before revealing output; use wait time and cold-call sensitively.
- Rubric/checklist: a few observable criteria, shared before performance.
- Portfolio/draft: compare versions and note feedback used.
- Practical observation: record specific behaviour (e.g. “tests with boundary value 0”), not a personality label (“careless”).
- Keep low-stakes evidence private where possible; provide accessible response modes and avoid publicly ranking errors.

## Syllabus check

Baseline checks, formative evidence, intentions/criteria, feedback, rubric, peer/self-assessment and follow-up are addressed with a worked exit-ticket cycle.

## July 2026 paper practice

No distinct B.Ed. section appears in the supplied July 2026 Computer paper. Practice: use the worked exit ticket, explain what the response distribution indicates, and state the reteaching and recheck decision.

## Sources

- [HPRCA Computer syllabus](../../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.txt), p. 5, Section 2.
- Chemistry shared-theory baseline: [Assessment for Learning and Evaluation](../../../chemistry/final_notes/bed/02_assessment_for_learning_and_evaluation.md), formative cycle, feedback and self/peer assessment.
- Topic checklist: [Chemistry outline](../../../chemistry/bed_outline/02_assessment_for_learning_and_evaluation.md).
