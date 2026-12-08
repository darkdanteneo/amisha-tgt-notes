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

- **Minimax:** MAX chooses a move assuming its opponent MIN will choose the response least favourable to MAX. Evaluate final states, then pass the minimum and maximum values up the game tree.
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

- An artificial neuron combines inputs `xᵢ` with weights `wᵢ` and bias `b`: `z=Σwᵢxᵢ+b`. An activation function `φ` turns this into output `y=φ(z)`.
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

## 9. Applied AI distinctions and paper practice

- **Supervised image classification:** labeled images (for example, “apple”/“orange”) train a model to assign a class to a new image. It predicts a label; it does not necessarily locate the object or explain its decision.
- **Learned visual features:** a deep vision model learns intermediate patterns from data (edges/textures/shapes in early-to-later representations, approximately). Hand-designed features are specified by a person; learned features are adjusted during training. This distinction is about how representations are obtained, not a guarantee of accuracy.
- **Convolutional neural network (CNN; paper Q77):** a common deep-learning architecture for image recognition. Convolutional filters reuse local weights across an image to detect spatial patterns; successive layers can learn increasingly complex features from training examples. A classifier can then map the learned representation to labels. CNNs are one common approach, not the only deep-learning architecture; the key contrast is learned hierarchical features versus manually specified features or hand-written rules.
- **Deep reinforcement learning (DRL):** an agent learns a policy through interaction. For a maze: state = current cell/obstacles; actions = up/down/left/right; reward = positive at goal, negative for collision or excessive steps; a deep network can estimate action values/policy. Unlike supervised classification, feedback is reward over action sequences rather than a correct class label for every state.
- **Deep Q-network (DQN; Q33):** Q-learning estimates `Q(s,a)`, the expected discounted return from taking action `a` in state `s` and then following a policy. A deep neural network approximates this action-value function from a high-dimensional state (for example, recent game-frame pixels); its outputs give an estimated value for each available action. The agent may choose the highest-valued action while sometimes exploring.
  - A simplified one-step training target is `y = r + γ maxₐ′ Q_target(s′,a′)` for a nonterminal next state; for a terminal state, `y = r`. Here `r` is observed reward and `γ` discounts later rewards. The network is trained to reduce the difference between its current `Q(s,a)` and this target. DQN's replay buffer and separate target network help stabilize training; they do not change the basic idea of approximating action values.
  - **Small trace:** in state `s`, the network estimates Up=1.2 and Right=0.7, so greedy choice is Up. If Up gives reward `−1` and reaches terminal state, the target is `−1`; the selected action's estimate is adjusted toward that target. With a nonterminal next state, include the discounted best next-state value.
- **DQN update worked example:** suppose `Q(s,Right)=0.4`, the agent receives `r=1`, the next state is nonterminal, `γ=0.9`, and the target network estimates `maxₐ′Q_target(s′,a′)=2`. The one-step target is `y=1+0.9×2=2.8`; the temporal-difference error is `δ=y−Q(s,Right)=2.4`. A gradient update moves the selected estimate toward 2.8; it does not simply set every network weight or all action values to 2.8. For a terminal transition with reward 1, the target is 1. Experience replay samples older transitions to reduce sequential correlation; the target network is held fixed for a period to make targets less rapidly moving. These are stabilizing devices in the original DQN, not definitions of all deep RL.
- **CNN versus fully connected image network:** a convolution layer applies a small learned filter at many image locations, sharing weights and preserving local spatial neighborhoods; pooling or striding can reduce spatial dimensions. A fully connected layer connects each input activation to each output unit, which can require many parameters and discards explicit locality after flattening. Example: a `5×5` filter on a `32×32` single-channel image with stride 1 and no padding produces `28×28` activations; one filter has 25 weights plus (usually) one bias, shared at every location. A dense layer from 1024 inputs to 100 outputs has 102,400 weights plus biases. This illustrates parameter sharing, not a guaranteed accuracy advantage. CNNs commonly learn edge/texture-like early representations and combinations in later layers, but representations depend on data, architecture and training.
- **Keep task and architecture distinct:** a CNN is an architecture often used for vision; supervised learning supplies labeled examples such as `(image, species)`; reinforcement learning supplies state/action/reward transitions; deep RL can use a CNN to encode image states and a Q-learning or policy objective to select actions. A classifier trained on labeled plant photos is not thereby an RL agent. A DQN can accept pixels, but DQN is not synonymous with CNN: it is a value-learning algorithm that may use a convolutional network as its function approximator.
- Keep terms separate: a neural network is a model family; deep learning uses multi-layer representations; reinforcement learning is a learning setup; deep RL combines the last two.

- **Syllabus check:** AI/history/applications, intelligent systems, search and game play, propositional/predicate logic, WFFs, neural networks/Hopfield, genetic algorithms, expert systems and NLP are covered in §§1–10.

**July 2026 paper practice (Q33, Q70, Q77).** Q33 asks for DQN's key principle: a deep network approximates action-value functions for high-dimensional states, trained from rewards/returns. Q77's image-recognition cue is hierarchical feature learning through convolutional layers: describe a CNN as a common architecture, not the definition of every deep model. Given labeled photos, identify supervised classification; for an agent receiving state/action/reward feedback, trace one transition. Do not infer that any one technique is automatically human-like intelligence.

**Recall:** What differs between a label and a reward? What does “deep” refer to here? **Scenario:** A school wants to flag likely plant species in garden photographs; state the training evidence needed and one limitation.

## 10. Worked transfer examples

- **Minimax with alpha–beta bounds:** evaluate left to right. Root is MAX; its children A and B are MIN; each MIN has MAX children.

```text
                         MAX
                   /             \\
                 A: MIN          B: MIN
                /      \\        /      \\
             MAX      MAX      MAX      MAX
            /  \\    /  \\    /  \\    /  \\
           3    5   6    9   1    2  [0   -1 pruned]
```

  At A, the MAX nodes return `max(3,5)=5` and `max(6,9)=9`; A returns `min(5,9)=5`, so root's `α=5`. At B's first MAX node, `max(1,2)=2`; B now has `β=2`. Because `β≤α` (`2≤5`), the second B branch cannot make B exceed 2, so prune its leaves. Root chooses A with value 5. Without pruning, the second branch would return `max(0,−1)=0`, B would return 0, and the root choice would still be A. Pruning changes explored work, not the minimax result; node order affects how much is pruned.
- **Unification:** unify `Knows(x, Mother(y), y)` with `Knows(Ana, Mother(Bo), z)`. Matching predicate/arity gives `x=Ana`; matching the second arguments gives `y=Bo`; the third gives `z=Bo`. Substitution `{x/Ana, y/Bo, z/Bo}` makes both terms identical. In contrast, trying to unify `x` with `f(x)` fails the occurs check: a variable cannot contain a term that recursively contains itself.
- **Quantifier scope in English:** “Every student has some mentor” can be represented as `∀x(Student(x) → ∃y(Mentor(y) ∧ Advises(y,x)))`; different students may have different mentors. “There is one mentor who advises every student” is `∃y(Mentor(y) ∧ ∀x(Student(x) → Advises(y,x)))`. These formulas are not equivalent: with students Ana and Bo and separate mentors M1/M2, the first can be true while the second is false. The quantifier order controls whether the witness may depend on `x`.
- **One genetic-algorithm generation:** maximize `f(x)=x²` for 4-bit unsigned `x`. Starting population and fitness: `0011` (`x=3`, `f=9`), `0101` (`5`, `25`), `1001` (`9`, `81`), `1100` (`12`, `144`). Select the two fittest parents `1100` and `1001`; cut after bit 2: `11|00` and `10|01` produce children `1101` (`13`, fitness 169) and `1000` (`8`, fitness 64). If mutation flips the third bit of `1101`, it becomes `1111` (`15`, fitness 225). This generation improves the best fitness from 144 to 225, but selection/crossover/mutation are stochastic and one successful generation does not prove a global optimum generally.
- **Neuron sum and activations:** let inputs `(x₁,x₂,x₃)=(1,0,1)`, weights `(0.5,−1,0.75)`, bias `b=−0.5`. Then `z=Σwᵢxᵢ+b=(0.5)(1)+(−1)(0)+(0.75)(1)−0.5=0.75`. ReLU outputs `max(0,z)=0.75`; a step activation at threshold 0 outputs 1; sigmoid outputs `1/(1+e^(−0.75))≈0.679`. The weighted sum is the same, but activation choice changes the output scale and interpretation.

**Sources:** [AIMA 4e contents](https://aima.cs.berkeley.edu/~russell/aima/global-index.html), learning chapters; Mnih et al., [“Human-level control through deep reinforcement learning,” Nature 518, 529–533 (2015)](https://www.nature.com/articles/nature14236), especially abstract/methods on DQN and action-value approximation; Kavukcuoglu et al., [“Learning Convolutional Feature Hierarchies for Visual Recognition” (NeurIPS 2010)](https://proceedings.neurips.cc/paper_files/paper/2010/file/a01610228fe998f515a72dd730294d87-Paper.pdf); local syllabus 1(h); evidence [C08](../final_notes_support/evidence/C08.md).
## Exam quick checks

- BFS expands shallowest; DFS deepest. `b,d,m` determine search resources.
- Greedy uses `h`; A* uses `g+h`. A heuristic is an estimate, not an oracle.
- Minimax assumes rational opposing choices; alpha–beta prunes without changing the minimax result.
- `∀`/`∃` scope and implication direction are frequent logic traps.
- **PYQ cue:**
  - they remain required syllabus.
