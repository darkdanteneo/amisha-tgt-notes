# 06. Software Engineering

> **Syllabus focus:** software process; life-cycle paradigms; requirements and feasibility; design principles; verification/validation; test levels and techniques.

## 1. Software engineering and process

- **Software** = programs + data/configuration + documentation needed to operate and maintain them.
- **Software engineering (SE)** = systematic, disciplined, measurable development and maintenance of software.
- A **process** organizes work into activities, deliverables, roles and quality checks.
- Typical life cycle:

```mermaid
flowchart LR
  R[Requirements] --> F[Feasibility and planning] --> D[Design] --> C[Construction] --> T[Testing] --> U[Deployment] --> M[Maintenance]
  T -. feedback .-> D
  M -. change requests .-> R
```

- Plain-text life cycle:
  1. Requirements → feasibility/plan → design.
  2. Build → test → deploy → maintain.
  - Test findings and maintenance requests feed earlier stages.
- **Paradigm** = broad way of organizing development (plan-driven, iterative/evolutionary, risk-driven, prototype-driven, object-oriented).
- Select a model using requirement stability, risk, user feedback, delivery deadlines and cost of change.

## 2. Life-cycle models

| Model | Main cycle | Best fit | Main limitation |
|---|---|---|---|
| Waterfall | Requirements → design → build → test → release, mostly in sequence | Stable, well-understood requirements; regulated milestones | Late feedback; changes cause rework |
| Incremental | Deliver a usable core, then add tested feature increments | Prioritize early value; scope can be partitioned | Integration and architecture must be managed across increments |
| Spiral | Repeat planning → risk analysis → engineering/prototype → evaluation | Large, uncertain or high-risk work | Risk analysis takes expertise; costly for small projects |
| Evolutionary | Repeated versions improve as understanding grows | Requirements are expected to change | Architecture can degrade without refactoring and control |
| Prototyping | Build a quick model to clarify requirements/interface | Users cannot yet state needs precisely | **Throwaway** prototype is discarded; **evolutionary** prototype becomes the product. A quick model is not automatically production quality. |
| Object-oriented | Model collaborating objects/classes; often delivered iteratively | Domain has meaningful entities and reusable components | Poor object boundaries create coupling; OO is a design/development approach, not one fixed schedule |

- **Spiral loop:** set objectives/alternatives → identify and reduce risks → develop and verify → review with stakeholders → plan next loop.
- **Incremental vs. iterative:** incremental adds pieces; iterative revises/refines a version. A project can be both.

## 3. Requirements and feasibility

- A **requirement** states a needed service, constraint or quality; it should be clear, traceable, testable and consistent.
- **Functional:** what the system does. Example: “A teacher can record attendance for a dated class.”
- **Non-functional:** quality/constraint on how it works. Example: “An authorized teacher can retrieve a class register within 2 s under 100 concurrent users.”
- Common quality areas: performance, reliability, usability, security, maintainability, compatibility, legal/regulatory constraints.
- **Feasibility study** asks whether the proposed system is practical:
  - **Technical:** skills, hardware, software, integration and security capability.
  - **Economic:** development/operation cost versus expected benefit.
  - **Operational:** users, workflow, support and organizational fit.
  - **Schedule:** can it be delivered by the required date?
  - **Legal:** privacy, licenses, contracts and applicable law.
- Requirement trace:

| Requirement | Design element | Acceptance test |
|---|---|---|
| Teacher records one class/date attendance | Class register form + validated attendance service | Submit a valid roster; confirm each selected learner is stored once for that class/date |
| Only authorized staff can edit | Role check at server/API boundary | Unauthenticated and read-only users cannot change attendance |

## 4. Design concepts and principles

- **Design process:** transform validated requirements into architecture, components, interfaces, data structures and detailed algorithms.
- **Abstraction:** show essential behavior while hiding lower-level detail.
- **Decomposition/modularity:** split a system into components with defined responsibilities and interfaces.
- **Information hiding:** keep internal representation private; expose stable operations.
- **High cohesion:** one module’s elements serve a closely related purpose.
- **Low coupling:** modules depend as little as practical on one another.
- Good design aims for understandable boundaries, testability, change isolation, reuse where appropriate and traceability to requirements.
- Example: `AttendanceService.save(record)` checks permissions and rules; the UI does not write directly to database tables.

## 5. Verification, validation and testing

- **Verification:** “Are we building the product right?” Check work products against specification (reviews, inspections, static checks, tests).
- **Validation:** “Are we building the right product?” Confirm the product meets user needs in its intended context.
- Defect vocabulary (causal chain):
  - **Error/mistake:** human action or misunderstanding.
  - **Fault/defect/bug:** flaw introduced into an artifact or code.
  - **Failure:** observable incorrect behavior when a fault is activated under particular conditions.
- **Unit test:** a small component in isolation; often written by its developer.
- **Integration test:** interfaces/interactions between combined units. Integration strategies include incremental top-down or bottom-up builds.
- **White-box testing:** derive tests from internal control/data structure; examples: statement and branch coverage.
- **Black-box testing:** derive tests from required inputs/outputs without relying on internal code; use equivalence classes and boundary values.
- Testing finds evidence of defects; passing a finite test set does not prove absence of every defect.

| Requirement | Black-box test | White-box check |
|---|---|---|
| Attendance percentage is in 0–100% | Test 0, 100, below 0 and above 100 | Check both validation branches and error path execute |

- **Coverage mini-example:** if code has `if score >= 40`, test one value below and one at/above 40 for branch coverage; test 39 and 40 to target the boundary.

## Exam quick checks

- Prototype is a learning aid; clarify whether it is **throwaway** or **evolutionary**.
- Spiral is **risk-driven**; waterfall is sequential; incremental work delivers staged pieces.
- Functional = service; non-functional = quality/constraint.
- Verification evaluates conformance to specification; validation evaluates fitness for user need.
- Unit ≠ integration; white-box ≠ black-box.
- **PYQ cue:** the 2026 memory-based index lists three Software Process items and one each on Design Concepts and Testing.
  - Treat this as a single-paper practice signal, not a reliable future weighting.

## Syllabus check

- [x] Software process and SE paradigm
- [x] Waterfall, incremental, spiral, evolutionary, prototyping and object-oriented approaches
- [x] Functional/non-functional requirements and feasibility
- [x] Design process, principles and modular design
- [x] Verification/validation, error/fault/bug/failure
- [x] Unit/integration and white-box/black-box testing

## Sources

- [HPU B.Sc. Computer Science syllabus, 2018–19 (COMP308 Software Engineering)](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf) — local historical course comparator; not the recruitment syllabus.
- [IEEE Computer Society, SWEBOK Guide v4.0a](https://www.computer.org/education/bodies-of-knowledge/software-engineering) — requirements, design, construction, testing and maintenance knowledge areas.
- [HPRCA Computer Teacher 2026 memory-based topic index](https://aipyqs.in/exams/hp-exams/computer-teacher/pyq) — one non-official paper index; use only as a practice cue.
