# 08. Artificial Intelligence

> **Syllabus focus:** AI and agents; search; knowledge representation/reasoning; neural networks; genetic algorithms; expert systems; natural-language processing.

## 1. AI and intelligent agents

- **Artificial intelligence (AI):** study/design of systems that perceive, reason or learn to achieve goals.
- **Short history:**
  - Turing’s 1950 paper framed machine intelligence as a research question
  - the 1956 Dartmouth workshop helped establish “artificial intelligence” as a field
  - symbolic search and theorem proving grew early, expert systems expanded in the 1970s–80s, statistical learning gained prominence, and data/compute advances drove modern deep-learning systems.
    - These are phases, not a single replacement sequence.
- **Growth/applications:**
  - increasingly capable models support vision, speech, translation, recommendations, medical/industrial decision support and robotics
  - performance is task/data dependent and can reproduce bias or fail outside training conditions.
- Typical tasks: search, inference, planning, language processing, pattern recognition and decision-making.
- An **agent** perceives an environment through sensors and affects it through actuators; its agent function maps percept history to action.
- **Rational agent:** chooses an action expected to maximize a performance measure, given its percepts and available knowledge (not necessarily omniscient or always successful).

```mermaid
flowchart LR
  E[Environment] -->|percepts| S[Sensors]
  S --> A[Agent: state / rules / search]
  A --> X[Actuators]
  X -->|actions| E
```

- Example: room-cleaning agent senses location/dirt, selects move or suck, and scores cleanliness with low time/energy.
- Intelligent system may use rules, search, optimization, a learned model or a combination; AI does not mean human-level intelligence.

## 2. Problem formulation and search

- Define a search problem by: **initial state**, **actions**, **transition model**, **goal test** and (if needed) **path cost**.
- Search tree nodes represent candidate paths; **branching factor `b`**, solution depth `d`, and maximum depth `m` affect cost.
- **Generate-and-test:** generate a candidate → test constraints/goal → accept or generate another; may be inefficient if candidates are numerous.
- **Blind/uninformed search** uses no estimate of distance to goal beyond the problem definition.

| Method | Selection rule | Complete? | Main cost / caveat |
|---|---|---|---|
| Breadth-first (BFS) | Shallowest frontier node first | Yes for finite branching; optimal for equal step-cost | Time/memory `O(bᵈ)`; large frontier |
| Depth-first (DFS) | Deepest frontier node first | Not in infinite-depth spaces without safeguards | `O(bᵐ)` time, about `O(bm)` memory; may follow a bad branch |
| Depth-limited | DFS up to limit `ℓ` | Only if goal lies within limit | Avoids infinite descent; may cut off solution |
| Iterative deepening | Repeat depth-limited DFS with limits 0,1,… | Yes with finite branching | Repeats shallow work; memory near DFS |
| Uniform-cost | Lowest accumulated path cost `g(n)` | Yes if step costs are positive | Useful when step costs differ |

- **Heuristic `h(n)`** estimates remaining cost/distance to goal; a good heuristic guides the search but must match the problem.
- **Greedy best-first:** select lowest `h(n)`; can be fast, but is not generally optimal and can be incomplete in infinite spaces.
- **A*** (`f(n)=g(n)+h(n)`) is a useful comparison: with an admissible/consistent heuristic under standard conditions, it can find an optimal path:
  - it is additional context to the listed best-first topic.
- **Hill climbing:**
  - move to a neighboring state with a better evaluation
  - may stop at a local maximum, plateau or ridge. Random restart/sideways moves can help but do not guarantee a global optimum.

## 3. Game search: minimax and alpha–beta

- **Minimax:** MAX assumes MIN chooses the response that minimizes MAX’s utility; evaluate terminal states and propagate min/max values upward.
- **Alpha–beta pruning:**
  - `α` = best value MAX can guarantee
  - `β` = best value MIN can guarantee. Prune when `α ≥ β`
  - the chosen move is unchanged, though node order affects pruning.
- Worked tree: left MIN returns `min(3,5)=3`:
  - right MIN sees first leaf `2`, so its value can be at most 2. Root already has `α=3`
  - prune the remaining right leaf. MAX selects left with value 3.

```text
                 MAX = 3
               /         \
         MIN = 3          MIN ≤ 2
          /  \             /   \
         3    5            2   [pruned]
```

## 4. Knowledge representation and reasoning

- **Knowledge** is organized information about objects, facts, relations, rules or procedures:
  - it lets an intelligent system infer consequences, choose actions and explain conclusions rather than treating each input as unrelated data.
- A representation needs a syntax (legal forms) and semantics (what a form means); a **well-formed formula (WFF)** obeys its grammar.
- **Propositional logic:** statements are true/false; operators include `¬`, `∧`, `∨`, `→`, `↔`.
  - `P→Q` is false only when `P` is true and `Q` false.
  - Modus ponens: `P`, `P→Q` ⟹ `Q`.
- **Predicate/first-order logic:** predicates describe objects/relations; variables are bound by quantifiers.
  - `∀x (Human(x) → Mortal(x))`; `Human(Socrates)` ⟹ `Mortal(Socrates)`.
  - `∀` means “for all”; `∃` means “there exists.” Scope matters: `∀x∃y Likes(x,y)` is not the same as `∃y∀x Likes(x,y)`.
- **Rule-based representation:** `IF conditions THEN conclusion/action`; e.g. `IF fever AND positive_test THEN isolate_case`.
- **Procedural knowledge** tells how to do something; **declarative knowledge** states facts/relations.
- Structured forms: semantic networks (nodes/relations), frames (slots/defaults), rules, logic; each has trade-offs in expressiveness and efficient inference.
- Reasoning patterns:
  - **Forward chaining:** data/facts → fire matching rules → new facts until goal/no rule.
  - **Backward chaining:** start with goal → seek rules that prove it → test subgoals against facts.
  - **Conflict resolution:** when several rules match, use priority/specificity/recency or a stated strategy.

## 5. Neural networks

- Artificial neuron: weighted sum `z=Σwᵢxᵢ+b`; activation `y=φ(z)`.
- **Single-layer perceptron:** input → output units; learns a linear decision boundary, so cannot represent non-linearly separable XOR without additional structure.
- **Multilayer network:**
  - input → one/more hidden layers → output
  - nonlinear activations allow more complex mappings
  - weights are adjusted during training (often gradient-based backpropagation).
- Structure comparison:

```mermaid
flowchart LR
  subgraph SL[Single-layer perceptron]
    X1[x1] --> Y[y]
    X2[x2] --> Y
  end
  subgraph ML[Multilayer network]
    A1[x1] --> H1[Hidden units]
    A2[x2] --> H1
    H1 --> Z[Output units]
  end
```

- In a single-layer perceptron, inputs connect directly to output units; a multilayer network inserts one or more hidden layers.
- **Hopfield network:**
  - recurrent, fully connected associative-memory model with symmetric weights (usually `wᵢᵢ=0`)
  - state updates can settle into stored attractors. Spurious minima/limited capacity are caveats.
- Avoid treating all neural networks as the same architecture; the syllabus names Hopfield, single-layer and multilayer models.

## 6. Genetic algorithms

- Population of encoded candidate solutions; each candidate is a **chromosome**; a fitness function scores it.
- Cycle: initialize → evaluate fitness → select parents → crossover → mutate → replace/retain population → stop at criterion.
- Worked operator trace: maximize `f(x)=x` for `0≤x≤15` using 4-bit chromosomes. Parents `0101` (5) and `1011` (11), cut after bit 2: `01|01 × 10|11 → 0111` (7) and `1001` (9):
  - mutation may flip `0111→1111` (15). Selection favors larger fitness, but crossover/mutation remain stochastic.
- **Selection** biases reproduction; **crossover** recombines; **mutation** maintains variation and may escape premature convergence.
- GA is stochastic: it may find a strong solution, but does not guarantee the global optimum in a fixed number of generations.

## 7. Expert systems and knowledge engineering

- **Expert system** applies a narrow domain’s stored knowledge and inference procedure to advise/solve; it does not automatically replace a human expert.
- **Characteristics:**
  - specialized domain, explicit knowledge base, inference using rules/heuristics, consistent advice, and an explanation trail
  - performance is bounded by the encoded knowledge and case.
- Core components:
  - Knowledge base (facts/rules), working memory (case facts), inference engine (matches/fires rules), user interface.
  - Explanation facility (why/how conclusion), knowledge-acquisition/editor tools (capture/update expert knowledge).
- **Knowledge engineering:** elicit, represent, validate, test, document and maintain domain knowledge with experts.
- **Expertise model:** domain knowledge says what is known; problem-solving skill/heuristics say how an expert applies it to a case. Both are needed for useful advice.
- **Forward chaining** is data-driven; **backward chaining** is goal-driven. Rule firing requires conflict resolution when multiple rules match.
- **Expert-system tools/shells:**
  - a shell provides an inference engine, editor/knowledge representation and explanation facility but no completed domain knowledge
  - examples of rule-based environments include CLIPS. A full system combines the shell with a domain knowledge base.
- Applications: configuration, diagnosis, troubleshooting, eligibility/advisory tasks and narrow planning.
  - Future systems can combine rule-based explanations with machine learning and current information, but need validation, privacy controls and human oversight.
- Strengths: consistent application and explanation in constrained cases.
  - Limits: knowledge-acquisition bottleneck, brittle/out-of-domain behavior, stale/conflicting rules and no general human understanding.

## 8. Natural-language processing (NLP)

- NLP enables computation over human language; a simple analysis chain is tokenization → morphology/lexical analysis → syntax → semantics → context/discourse/pragmatics.
- **Parsing** tests whether tokens can be organized by a grammar and builds a parse structure.
- **Top-down parsing:** start with start symbol and expand grammar rules toward input; may explore unneeded branches.
- **Bottom-up parsing:** combine input tokens into larger grammatical units until the start symbol is reached; may build structures that do not lead to a complete parse.
- Syntax is structure; semantics is meaning. Ambiguity can arise in both.

## Exam quick checks

- BFS expands shallowest; DFS deepest. `b,d,m` determine search resources.
- Greedy uses `h`; A* uses `g+h`. A heuristic is an estimate, not an oracle.
- Minimax assumes rational opposing choices; alpha–beta prunes without changing the minimax result.
- `∀`/`∃` scope and implication direction are frequent logic traps.
- **PYQ cue:**
  - the one-paper memory-based index lists AI introduction (1) and neural networks (2). Search, KR, GA, expert systems and NLP show no indexed question in that paper
  - they remain required syllabus.

## Syllabus check

- [x] AI introduction, history and intelligent-system/agent idea
- [x] Generate-test, blind/heuristic search, hill climbing, best-first and game search
- [x] Propositional/predicate logic, WFF, quantifiers, rules, knowledge forms and inference
- [x] Hopfield, single-layer/multilayer neural networks
- [x] Genetic algorithm and operators
- [x] Expert-system components, chaining, engineering, tools, use and limits
- [x] NLP, parsing, syntax/semantics, top-down/bottom-up

## Sources

- [Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 4th Global Edition site](https://aima.cs.berkeley.edu/~russell/aima/global-index.html) — chapter map for agents, search, logic, neural learning and NLP; publisher text is not reproduced here.
- [AIMA Python code and pseudocode resources](https://aima.cs.berkeley.edu/python/readme.html) — authors’ companion code.
- [HPU B.Tech IT syllabus](https://hpuniv.ac.in/upload/syllabus/619cb0a1aa823InformationTechnologyB.Tech..pdf) — local comparator explicitly mapping Hopfield/GA learning, expert systems and NLP parsing topics.
- [NPTEL Machine Learning course](https://www.nptel.ac.in/courses/106106202) — course outline includes genetic algorithms and Hopfield networks; use its lecture sequence for further study.
- [HPU M.Sc. Data Science & AI syllabus](https://hpuniv.ac.in/upload/syllabus/6221b54ab1ea6MasterofScienceM.Sc.inDataScience.pdf) — local advanced-course comparator; not an HPRCA requirement.
- [HPRCA Computer Teacher 2026 memory-based topic index](https://aipyqs.in/exams/hp-exams/computer-teacher/pyq) — one non-official paper index.
