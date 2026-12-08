# Learning and Teaching

> B.Ed. unit 1 — Computer-teaching applications of the shared learning theory.

## 1. Learning: meaning, domains and conditions

- **Learning** is a relatively lasting change in knowledge, skill, attitude or behaviour that results from experience or practice. A temporary performance change due to fatigue or illness is not, by itself, learning. **Maturation** is growth-related readiness; it can enable learning but is not the same process.
- Learning is active, purposeful, continuous, individual and social. Learners interpret new material through prior knowledge, language, confidence and classroom relationships.
- **Factors:** learner (prior knowledge, attention, motivation, health, language); teacher (content knowledge, clarity, expectations, feedback); task (difficulty, sequence, relevance); environment (time, access, noise, safety, peer climate). Address barriers and check what learners can do instead of assigning fixed “learning styles.”

| Domain | Increasingly demanding evidence | Computer example |
|---|---|---|
| Cognitive | Remember → understand → apply → analyse → evaluate → create | Name loop parts → explain condition → trace → debug → justify choice → design an algorithm |
| Affective | Receive → respond → value → organise → act consistently | Listen to safe lab rules → follow them → explain why privacy matters |
| Psychomotor | Imitation → manipulation → precision → articulation → naturalisation | Observe keyboard shortcut → practise → use accurately during a task |

Revised cognitive taxonomy includes factual, conceptual, procedural and metacognitive knowledge. Write objectives with observable verbs, not “know computers.”

## 2. Learning theories as teaching decisions

| Theory | Learning mechanism | Computer classroom move |
|---|---|---|
| Thorndike | Practice and satisfying consequences strengthen useful stimulus–response connections; readiness matters | Short loop-tracing practice with specific correction; do not drill before variables and conditions are understood |
| Pavlov | Associations form through repeated pairing; extinction/generalisation can follow | Predictable, low-stakes first coding task helps counter learned fear from repeated public failure |
| Skinner | Consequences shape operant behaviour; reinforcement increases a behaviour | Praise a clear debugging strategy; immediate hints in small steps. Negative reinforcement removes an aversive condition and is not punishment |
| Köhler / Gestalt | Insight follows restructuring the whole problem | Ask learners to redraw a confusing nested loop as a trace table and find the pattern |
| Piaget | Schemas change through assimilation and accommodation; readiness and active construction matter | Surface and revise the schema “assignment means equality” using `x = x + 1` versus `x == 1` |
| Bruner | Enactive → iconic → symbolic; discovery and spiral revisiting | Move from counters, to flowchart, to code; revisit selection with richer conditions later |
| Ausubel | New ideas are meaningfully anchored to prior concepts; advance organisers prepare links | Preview variable → condition → repetition concept map before iteration |
| Gagné | Prerequisite hierarchy and planned instructional events | Gain attention, recall variables, model a trace, guide practice, give feedback, assess, then transfer to new data |
| Vygotsky | Social mediation and zone of proximal development (ZPD); scaffold then fade | Pair trace: teacher supplies a partly completed table, prompts peer explanation, then removes prompts |
| Bandura | Observational learning: attention, retention, reproduction, motivation | Teacher verbalises a debugging trace; learners imitate, then explain their own strategy |
| Kolb | Experience → reflection → concept → experimentation | Run a short program, compare predicted and actual output, state the rule, test a variant |

The ZPD is what a learner can do with suitable support beyond present independent performance. Scaffolding may be a cue, worked example, checklist or peer model; remove it as competence grows.

## 3. Transfer, motivation and reinforcement

- **Transfer** is the effect of prior learning on a new task: positive (Python loops help understand repetition in pseudocode), negative (a syntax habit from one language causes an error in another), or negligible. Near transfer uses similar contexts; far transfer requires abstraction and deliberate application.
- Promote transfer: identify the shared principle, compare cases, practise varied examples, ask learners to explain when a rule applies, and revisit it later.
- **Intrinsic motivation** comes from interest/mastery; **extrinsic motivation** from grades, praise or other outcomes. Support autonomy (choice), competence (achievable challenge and feedback), and belonging (respectful collaboration). Rewards can help briefly but should not replace meaningful purpose.
- Reinforcement increases a behaviour; punishment aims to reduce it. Positive adds a consequence; negative removes an aversive condition. Both positive and negative reinforcement increase behaviour. Prefer teaching the desired behaviour and giving informative feedback over humiliation or threats.

## 4. Individual differences and inclusive practice

- Learners differ in prior access to devices, pace, language, disability, confidence, interests and opportunities to practise. Diagnose the actual obstacle; do not assume a gender, disability or fixed style predicts ability.
- Offer keyboard-accessible materials, readable contrast, captions/transcripts, screen-reader-friendly documents, extra processing time where needed, clear vocabulary, multiple ways to respond and structured peer roles.
- Use flexible grouping; rotate the operator role so one confident student does not monopolise the machine. Maintain high expectations with adjustable scaffolds.

## 5. Worked Computer-classroom case: loop misconception

**Prompt:** A learner says `for i in range(1, 5):` prints 1 through 5. Ask for a prediction and trace before correcting.

| Pass | `i` supplied by `range(1, 5)` | Output so far |
|---:|---:|---|
| 1 | 1 | 1 |
| 2 | 2 | 1, 2 |
| 3 | 3 | 1, 2, 3 |
| 4 | 4 | 1, 2, 3, 4 |
| stop | 5 is excluded | 1, 2, 3, 4 |

1. **Elicit** the learner’s range rule and ask them to mark start, stop and step.
2. **Model** a number line and one trace row per pass; contrast `range(1, 5)` with `range(1, 6)`.
3. **Guide** a near example (`range(2, 7, 2)`) with a partner and fade the prompt.
4. **Check transfer:** ask the learner to choose a range for five repetitions starting at zero and explain the stop value.
5. Record independent accuracy later; a corrected response after teacher prompting is evidence of assisted, not yet independent, mastery.

## Syllabus check

Learning stages/conditions, motivation, transfer, reinforcement, constructivist/social learning and individual differences are covered above. The worked diagnosis demonstrates feedback, scaffold fading and assessment of independence.

## July 2026 paper practice

The supplied post-code 26032 paper contains no separately labelled B.Ed. section; no technical question is mislabelled as a pedagogy item. Practice: have a learner predict a loop’s output, identify their misconception, and choose a scaffold plus a transfer check.

## Sources

- [HPRCA Computer syllabus, supplied local searchable copy](../../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.txt), p. 5, Section 2.
- Chemistry shared-theory baseline: [Learning and Teaching](../../../chemistry/final_notes/bed/01_learning_and_teaching.md); headings 1–4 and classroom implications.
- Topic checklist: [Chemistry B.Ed. outline](../../../chemistry/bed_outline/01_learning_and_teaching.md).
