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

## 6. Paper applications: robustness and Git

- **Robust input path:** validate at the boundary (type, range, length and authorization), return a useful error, preserve a safe state, and log diagnostic context without secrets or student personal data.
- Validation rejects malformed input before the operation; exception/error handling manages expected operational failures (for example, database unavailable). A controlled failure stops the unsafe action, rolls back partial work where possible, and gives an actionable message. Logging records time, operation, error class and correlation ID; do not log passwords or full sensitive records.
- Example: attendance score `105` is rejected as out of range; a database timeout is caught, the save is not reported as successful, and the user receives a retry message. A protected log records a request ID and timeout, not the student's whole record.
- **Git command distinctions:** `git init` creates repository metadata in the current directory; `git clone URL` obtains a remote repository and working copy; `git fetch` downloads remote refs/objects without merging into the current branch; `git pull` fetches and then integrates the selected upstream (often merge, or rebase if configured). Inspect status/diff and resolve conflicts before committing.

### School-system miniature trace

| Requirement | Design response | Test evidence |
|---|---|---|
| Teacher records attendance for class/date | UI → authorization check → attendance service → database transaction | valid roster saves once; duplicate submit is handled; unauthorized edit denied |
| Register opens within 2 seconds for 100 concurrent users | indexed class/date query + measured service objective | load test measures p95 response under stated load |
| No partial save on outage | transaction and explicit error path | simulate failed write; verify no success message and no half-record |

### Git: working tree, index, commits and remotes

Git is a distributed version-control system. Each clone normally contains the repository's commit history; a remote such as `origin` is a named connection, not the central database that owns all history. A commit records a snapshot and metadata in the local repository. The **working tree** is the checked-out files; the **index/staging area** is the proposed content for the next commit; `HEAD` names the current commit (usually through the current branch).

```text
edit files → inspect diff → stage selected changes → inspect staged diff → commit
                  working tree       index               local history
```

| Command | Effect / safe mental model |
|---|---|
| `git status` | Shows branch and differences among working tree, index and current commit. |
| `git diff` | Shows unstaged working-tree changes; `git diff --staged` (also `--cached`) shows what the next commit would contain. |
| `git add path` | Copies the current content of that path into the index; editing it again means the index and working tree differ. |
| `git commit -m "..."` | Records the staged snapshot locally. Unstaged edits are not included. |
| `git log --oneline --decorate --graph` | Compact view of local history and branch labels. |
| `git switch -c feature/report` | Creates and checks out a branch at the current commit. A branch is a movable name for a commit. |
| `git merge feature/report` | Integrates the named branch into the current branch, usually creating a merge commit when histories diverged. |
| `git fetch origin` | Downloads remote objects and updates remote-tracking refs such as `origin/main`; does not update local branch/worktree by itself. |
| `git pull` | Fetches then integrates the configured upstream; integration behavior depends on options/configuration (merge or rebase). |
| `git push origin feature/report` | Requests that commits be sent to the remote and its branch ref updated; permissions and server policy can reject it. |

**Worked selection example.** A developer edits `attendance.php` and `README.md`, but wants a focused code commit first:

```sh
git status
git diff -- attendance.php
git add attendance.php
git diff --staged
git commit -m "Validate attendance entries"
git status
```

Only the version of `attendance.php` staged at `git add` time is included; the README edit stays unstaged. If attendance.php is edited after staging, inspect both `git diff` and `git diff --staged` before committing. This makes the index useful for building a deliberate commit from only part of the working tree.

**Branch and collaboration trace.** Start from an updated base (`git fetch origin`, inspect `git log origin/main`, then `git switch -c feature/export origin/main` where appropriate). Commit coherent changes locally, fetch again before integration, and integrate current `origin/main` according to team policy. A merge preserves both lineages with a merge commit; rebase replays local commits on a new base and changes their commit IDs. Avoid rebasing commits other people already depend on unless the team explicitly coordinates it. Push the feature branch and open the team's review process; branch protection and pull-request rules are hosting-platform policies, not Git guarantees.

**Conflict scenario.** Two branches change the same lines. `git merge` or `git pull` may stop with conflict markers. Inspect each file, decide the intended combined content, remove markers, run relevant checks, `git add` the resolved paths, then complete the merge commit (or continue the rebase with `git rebase --continue`). A conflict is a request for a human resolution; Git cannot infer product intent. Before pulling into a dirty working tree, inspect `git status` and commit, stash or otherwise safely handle local edits; exact safeguards and messages vary by Git version/configuration.

- **Do not confuse:** `git add` stages; `git commit` records locally; `git push` publishes commits; `git fetch` obtains remote history; `git pull` integrates after fetching. A Git commit is not automatically backed up to a remote.
- **Version and host caveat:** Core commands above are longstanding Git concepts; newer Git releases may add options, and defaults (notably `pull` reconciliation) vary by version and user/repository configuration. Hosting services add review, access-control and branch-protection behavior beyond Git itself. Check `git --version`, local `git help <command>`, and team policy before relying on a particular flag/default.

- **Syllabus check:** lifecycle and model choices, requirements/feasibility, design/modularity, V&V, defect vocabulary, unit/integration and black-/white-box methods are covered above. Evolving needs enter through controlled change requests: assess impact on requirements, design, tests, cost and schedule, baseline/approve, update trace links, then regression-test. Maintenance continues after deployment: corrective (fix), adaptive (environment change), perfective (improve), preventive (reduce future risk).

**July 2026 paper practice (Q22, Q55, Q11, Q62, Q73).** Choose a risk-driven spiral for a high-uncertainty, high-impact school rollout and incremental delivery for a stable core with prioritized add-ons; both choices should state assumptions. Write a measurable requirement, map it to a module and acceptance test. For invalid score `105`, reject and log safely; for service outage, handle the exception and fail without partial success. For a teammate's existing hosted project, clone; to inspect new remote commits without integration, fetch; to integrate upstream, pull.

**Recall:** Name two feasibility dimensions; contrast verification with validation. **Scenario:** Show requirement→component→acceptance evidence for an offline-capable attendance form.

**Sources:** [SWEBOK v4](https://www.computer.org/education/bodies-of-knowledge/software-engineering), Requirements, Design, Testing and Maintenance knowledge areas; local syllabus 1(f); paper evidence [C06](../final_notes_support/evidence/C06.md).
## Exam quick checks

- Prototype is a learning aid; clarify whether it is **throwaway** or **evolutionary**.
- Spiral is **risk-driven**; waterfall is sequential; incremental work delivers staged pieces.
- Functional = service; non-functional = quality/constraint.
- Verification evaluates conformance to specification; validation evaluates fitness for user need.
- Unit ≠ integration; white-box ≠ black-box.

## Worked practice — selecting a process and designing tests

A school asks for an attendance system. Teachers need a usable register quickly, and later want reports and parent alerts after feedback. An **incremental** plan can release register entry first, then reporting and alerts, with tests and feedback at each release. A spiral model adds explicit repeated risk analysis, useful if a later release must integrate with an unfamiliar external service. A plan with stable, fully agreed requirements and strict phase sign-off may fit waterfall.

For a marks field that accepts whole numbers 0–100, partition inputs into valid integers, below range, above range and non-integers/non-numeric values. Boundary tests include −1, 0, 1, 99, 100 and 101. Also try blank and `50.5`. State the specification for blank input. For `if (mark >= 0 && mark <= 100)`, test 0 for the true outcome, −1 for a false first comparison and 101 for a false second comparison. Branch coverage checks both outcomes of the decision, while the separate boundary tests exercise edge values.

A developer misunderstands the upper bound (**error**) and writes `mark < 100` (**fault/bug**). A test with 100 returns rejection (**failure**). In integration testing, a stub simulates a called lower module and a driver calls the module under test. Top-down integration commonly uses stubs for missing lower modules, and bottom-up commonly uses drivers for missing callers.
