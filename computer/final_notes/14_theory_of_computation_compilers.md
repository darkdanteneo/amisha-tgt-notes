# 14. Theory of Computation and Compilers

## Formal language and computation

- Formal-language terms:
  - **Alphabet** Σ: finite symbol set, e.g. {0,1}.
  - **String:** finite sequence; ε has length 0.
  - **Σ\*:** all finite strings including ε.
  - **Language:** L ⊆ Σ\*.
- For alphabet size |Σ|=k, the number of strings of length n is |Σⁿ|=kⁿ. Example: Σ={0,1}, n=3 → 2³=8 strings.
- **Decision problem:** asks a yes/no question for each encoded input. It is **decidable** if an algorithm or Turing machine (TM) halts on every input and answers correctly.
- **Recognizable / recursively enumerable:** machine accepts members but may run forever on nonmembers.
- Undecidable examples: no algorithm solves halting for every program/input; some formal-language equivalence questions are also undecidable.

### Diagonal idea: no universal halting decider

- Assume H(P,x) always decides whether program P halts on x.
- Construct D(P): if H(P,P) says “halts,” loop forever; otherwise halt.
- Ask H(D,D): either answer makes D do the opposite; contradiction.
- Thus no total halting decider exists. This does not mean computers cannot simulate programs.

### Russell's paradox

- Define R = {x | x ∉ x}, all sets not members of themselves.
- If R ∈ R, definition implies R ∉ R; if R ∉ R, definition implies R ∈ R.
- Contradiction warns against unrestricted set formation; it illustrates self-reference, not an executable algorithm.

## Chomsky hierarchy

| Type | Production form (standard shorthand) | Language class | Recognizer |
|---|---|---|---|
| 3 | A → aB or A → a (right-linear; left-linear gives same class) | Regular | DFA/NFA |
| 2 | A → γ; one nonterminal on left | Context-free | PDA |
| 1 | non-contracting α → β, with standard ε exception | Context-sensitive | Linear-bounded automaton |
| 0 | unrestricted | Recursively enumerable | Turing machine |

- Containment: Regular ⊊ CFL ⊊ CSL ⊊ recursively enumerable.
- Finite state handles regular patterns; PDA stack handles nested matching; TM has unbounded tape.
- Type 0 recognizes may not halt on nonmembers; decidable languages are a proper subset of recognizable languages.

~~~mermaid
flowchart BT
  R[Regular / DFA-NFA]
  C[Context-free / PDA]
  S[Context-sensitive / LBA]
  E[Recursively enumerable / TM]
  R --> C --> S --> E
~~~

- Text fallback: regular ⊂ context-free ⊂ context-sensitive ⊂ TM-recognizable; each class permits greater memory/grammar power.

## Regular languages: DFA, NFA and regular expressions

- **Deterministic finite automaton (DFA):** M=(Q,Σ,δ,q₀,F); exactly one next state for each state/symbol.
- **Nondeterministic finite automaton (NFA):** δ returns a set of possible next states; ε-NFA also allows moves without consuming input. Accept if any path ends in a final state.
- Every NFA has equivalent DFA; subset construction treats each set of NFA states as a DFA state.
- **Example: binary strings ending in 01**

| State | input 0 | input 1 | Final? |
|---|---|---|---|
| q0: no useful suffix | q1 | q0 | no |
| q1: suffix 0 | q1 | q2 | no |
| q2: suffix 01 | q1 | q0 | yes |

~~~mermaid
stateDiagram-v2
  [*] --> q0
  q0 --> q1: 0
  q0 --> q0: 1
  q1 --> q1: 0
  q1 --> q2: 1
  q2 --> q1: 0
  q2 --> q0: 1
~~~

- Trace 1101: q0→q0→q0→q1→q2; accept. Trace 1010: q0→q0→q1→q2→q1; reject.
- Equivalent right-linear grammar (each production has at most one nonterminal, at the right end):

~~~text
S → 0A | 1S
A → 0A | 1B
B → 0A | 1S | ε
~~~

- A derivation may stop with ε only from B, the DFA's accepting state; this generates exactly strings ending in 01.
- **Regex:** union |, concatenation, Kleene star *; parentheses group; ε is empty string; ∅ is empty language.
- Example: (0|1)*01 describes binary strings ending in 01; it is the same language as the DFA above.
- Regular languages are closed under union, concatenation, star, intersection, complement and reversal.
- Regular grammar, automata and regex describe exactly the regular class.

### Pumping lemma: necessary property of regular languages

- If L is regular, a pumping length p exists so each s∈L, |s|≥p can be split s=xyz with |xy|≤p, |y|>0 and xyⁱz∈L for every i≥0.
- **Show L={0ⁿ1ⁿ | n≥0} is not regular**
  1. Assume regular with pumping length p; choose s=0ᵖ1ᵖ.
  2. Since |xy|≤p, y contains one or more 0s only.
  3. Pump i=0: xz has fewer 0s than 1s, so xz∉L.
  4. Contradiction. Lemma disproves regularity; it does not prove regularity.

## Context-free grammars, derivations and normal forms

- **Context-free grammar (CFG):** G=(V,Σ,P,S), with nonterminals V, terminals Σ, productions P and start symbol S.
- Example S→aSb | ε generates {aⁿbⁿ | n≥0}; derivation S⇒aSb⇒aaSbb⇒aabb.
- Parse tree for that derivation of `aabb`:

~~~text
             S
         ┌───┼───┐
         a   S   b
           ┌─┼─┐
           a S b
             |
             ε
~~~

- Reading terminal leaves left-to-right gives `aabb` (ε contributes no symbol).
- **Ambiguity:** a string has multiple parse trees/leftmost derivations.
  - E→E+E | E*E | id is ambiguous for id+id*id.
  - Encode precedence/associativity:

~~~text
E → E + T | T
T → T * F | F
F → (E) | id
~~~

- **Chomsky Normal Form (CNF):** A→BC or A→a; optional S→ε when ε is included. Remove ε/unit/useless rules, replace terminals in long RHS, binarize.
- **Greibach Normal Form (GNF):** A→aA₁…Aₖ, k≥0; each production begins with terminal. Transform by substitution/removing left recursion, then terminal-first form.
- Normal forms preserve language with careful handling of ε/start symbol.
- Tiny examples: `S→ab` becomes CNF `S→AB, A→a, B→b`; `S→aS | b` is already GNF and generates `a*b`.

### Context-free language properties

- CFLs are closed under union, concatenation, Kleene star and intersection with a regular language.
- CFLs are **not** closed under general intersection or complement; e.g. intersecting `aⁱbⁱc*` with `a*bⁱcⁱ` gives `{aⁿbⁿcⁿ}`, which is not context-free.
- A CFL pumping lemma gives a necessary condition for context-freeness tests; satisfying it alone does not prove that a language is context-free.

## Pushdown automata

- A pushdown automaton (PDA) adds a stack. Each move depends on the state, input or ε, and stack top; it can change the state and stack.
- Nondeterministic PDA recognizes exactly context-free languages.
- **CFG–NPDA equivalence:**
  - every CFG can be converted to an equivalent NPDA, and every NPDA has an equivalent CFG
  - both characterize exactly the CFLs. A CFG-to-NPDA may push the start symbol, nondeterministically expand variables by productions, match terminals against input, then accept when input and stack are exhausted.
- Example `{aⁿbⁿ}`: CFG `S→aSb | ε`:
  - equivalent PDA pushes one marker per `a`, switches to the `b` phase, pops one per `b`, and accepts when only the bottom marker remains at end.
- Acceptance may be final-state or empty-stack; these conventions are equivalent in power, but do not mix them in one trace.
- **Balanced parentheses:** push marker at (, pop at ); accept at end if stack returns to bottom marker; reject underflow or leftover marker.
- **aⁿbⁿ:** push one marker per a; switch to b phase; pop one per b; accept at end with bottom marker.
- A finite automaton cannot count arbitrary matching a/b totals; the stack supplies needed memory.

| Input step | Symbol | Stack (bottom at left) | Meaning |
|---:|---|---|---|
| 0 | — | Z | bottom marker |
| 1 | a | ZA | push for first a |
| 2 | a | ZAA | push for second a |
| 3 | b | ZA | pop one A |
| 4 | b | Z | pop one A; accept at end |

## Turing machines and language classes

- Deterministic TM has finite control, unbounded tape, read/write head and transition function; each step reads, writes, moves L/R (optionally S), and changes state.
- **Recognizer:** accepts members; may loop on nonmembers. **Decider:** halts on every input.
- **Universal TM:** reads encoding of a machine and input, then simulates it.
- Multi-tape, nondeterministic and other standard TM variants do not increase computability power, though efficiency may change.
- **Church–Turing thesis:** every effectively computable algorithm can be computed by a TM; foundational thesis, not a theorem inside the model.
- **Recursive/decidable:** TM halts and accepts/rejects every input. **Recursively enumerable:** accepts members; may not halt on nonmembers.
- Context-sensitive languages use a linear-bounded machine; unrestricted grammars characterize TM-recognizable languages (Type 0).
- **Unary increment TM:** input 111 represents 3; scan right over each 1; on first blank write 1 and halt → 1111.

| State/action | Read 1 | Read blank |
|---|---|---|
| scan right | keep 1, move R, remain scanning | write 1, halt |

- **TM construction for 0ⁿ1ⁿ (mark-and-match):**
  1. First check order 0*1*: once a 1 is seen, any later 0 causes reject; return to left end.
  2. Find first unmarked 0; replace it by X. Move right to first unmarked 1; replace it by Y. If absent, reject.
  3. Return left and repeat. If no unmarked 0 remains, scan to ensure no unmarked 1 remains; accept.
  4. Empty input is accepted (n=0); every nonempty accepted string has equal matched counts and correct order.
- The tape marks store progress; finite control stores phase. State transitions can be written as (state,read) → (state,write,move).

## Compilers and lexical analysis

- Compiler translates source to target code with diagnostics; interpreter executes source/IR directly. Implementations may combine both.
- **Conceptual pipeline**

~~~mermaid
flowchart LR
  S[Source chars] --> L[Lexical analysis]
  L --> P[Parsing / syntax tree]
  P --> T[Semantic checks / types]
  T --> I[Intermediate representation]
  I --> O[Optimization]
  O --> G[Code generation]
  G --> X[Assembler / linker / executable]
  L --> E[Diagnostics]
  P --> E
  T --> E
~~~

- Text fallback: characters → tokens → syntax tree → semantic/type checks → intermediate code → optimization → target code → assembly/link.
- **Lexical analyzer/scanner:** characters → lexemes → tokens (token type plus optional attribute).
  - Patterns are often written as regex and recognized by finite automata.
  - Example sum = a + 12; → ID(sum), ASSIGN, ID(a), PLUS, INT(12), SEMI.
  - Longest-match and rule priority resolve overlaps; reserved words are distinguished from identifiers.
  - Whitespace/comments may be discarded; line/column are retained for diagnostics.
- **Input buffering:**
  - read source in blocks instead of one character at a time, reducing I/O overhead. A common two-buffer design alternates blocks
  - `lexemeBegin` marks a token's start and `forward` scans ahead. Sentinels at buffer ends trigger refill
  - true end-of-file must be distinguished from a sentinel. Lookahead/retract lets a scanner finish a lexeme without losing the next character.
- Compiler stages and shared data:
  - Parser checks grammar and builds a tree.
  - Semantic analysis checks declarations, types and scope.
  - Symbol table stores name attributes.
  - Later stages build/optimize IR and generate code.
- **Constant propagation (optimization):**
  - track each variable as `⊥` (unreachable/no information yet), a constant `c`, or `⊤` (not one fixed constant / varying)
  - joining different constants gives `⊤`.
  - Example: before a loop `i=0`:
    - after one iteration `i=1`
    - the loop-entry merge joins 0 and 1 → `⊤`. The update `i=i+1` keeps `⊤`
    - after the loop, `i` is not a compile-time constant.
- Errors: lexical (invalid character), syntax (illegal token sequence), semantic (undeclared name/type mismatch), runtime (failure during execution).

## Left recursion, FIRST/FOLLOW and a predictive parse

- **Direct left recursion:** `A → Aα` has the same nonterminal at the left edge of its RHS. Standard removal (when a non-left-recursive alternative exists): `A→Aα₁|…|β₁|…` becomes `A→β₁A′|…`, `A′→α₁A′|…|ε`.
- **Indirect left recursion:** `A ⇒⁺ Aα` through one or more productions, even if no single rule begins with A. Detect by substituting earlier nonterminals or building left-corner dependencies; inspect reachable chains, not only each RHS's first symbol.
- Paper Q51 grammars: S1 has direct recursion `A→ABA`; S2 has indirect recursion because `A⇒Dd⇒Aad`; S3 (`A→aA|a`, `B→bB|b`) starts with terminals and is not left-recursive. This conclusion follows the printed productions, independent of candidate selections.
- **FIRST(X):** terminals that can begin a string derived from X; include ε when X can derive empty. For a sequence, keep scanning right while preceding symbols are nullable. **FOLLOW(A):** terminals that may immediately follow A in a sentential form; include `$` in FOLLOW(start); for `A→αBβ`, add FIRST(β) minus ε to FOLLOW(B), and if β is nullable (or absent), add FOLLOW(A).
- **Worked Q69 grammar:** `S→AB; A→a|ε; B→b`.
  - `FIRST(A)={a,ε}`; `FIRST(B)={b}`; therefore `FIRST(S)={a,b}` because A may vanish.
  - `FOLLOW(S)={$}`; B is at the end of `S→AB`, so `FOLLOW(B)={$}`; `B` follows A, so `FOLLOW(A)` includes `FIRST(B)={b}`.
  - Predictive parse `b`: stack `S$`, input `b$`; expand `S→AB`, then choose `A→ε` because lookahead is `b`, then `B→b`; match `b`, accept at `$`. An LL(1) table puts `A→a` under lookahead `a` and `A→ε` under `b` via FOLLOW(A); no conflict.

## Loop constant-propagation fixed point

- Use lattice values `⊥` (unreachable/no paths yet), constant `c`, and `⊤` (not one known constant). Join preserves equal constants (`0 ⊔ 0 = 0`) but different values widen (`0 ⊔ 1 = ⊤`). Transfer of `i=i+1` maps constant 0 to 1 and maps `⊤` to `⊤`.
- For an unknown-iteration loop initialized with `i=0`, the loop header joins entry value 0 with back-edge value 1: `0 ⊔ 1 = ⊤`; iterate again and the back-edge remains `⊤`. At a reachable exit, `i` is therefore not a single compile-time constant (`⊤`). A known exactly-once loop could produce 1; a zero-iteration path can preserve 0. State the loop/exit assumption.
- The paper's Q83 wording gives initialization and increment but not a guard/iteration count; under the standard conservative loop fixed-point analysis, the answer is `⊤`, not the first-iteration value. The response-sheet “Chosen Option” is unverified and must not override the trace.

**July 2026 paper practice (Q5, Q8, Q13, Q19, Q30–31, Q51, Q69, Q81, Q83–84).** Q5: two-symbol alphabet and length 3 gives `2³=8`; “up to 3” instead sums lengths 0–3 and gives 15. Q8: compiler aims to translate source correctly/efficiently to target machine code; optimization and diagnostics are phases/qualities, not the entire goal. Q13: `a*` includes ε and any count of a, but no b. Q19: transition function maps current state/input symbol to next state(s). Q30: NFA accepts if at least one path reaches final state. Q31: lexical analyzer is scanner; Q81: input buffering reduces per-character I/O overhead; Q84: lexical recognition is a finite-automaton application. Q51/Q69/Q83 are traced above. The response copy shows candidate-selected C on Q69; hand-calculated FIRST/FOLLOW values support the option stating FIRST(A) includes ε and FOLLOW(A) includes b. Q83 candidate selection is also unverified.

**Syllabus check:** alphabets/counting, undecidability/Russell, DFA/NFA/regex/grammar/closure/pumping, CFG/PDA/normal forms, TM/hierarchy, compiler stages/scanner/buffers/FIRST-FOLLOW/recursion/dataflow are covered above.

**Recall:** When can ε be in FIRST? What distinguishes a recognizer from a decider? **Scenario:** predictively parse `b` with the grammar above and explain why the loop value is not constant.

**Sources:** [OpenDSA Formal Languages and Automata](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/); [Stanford CS143](https://web.stanford.edu/class/cs143/); [Stanford constant propagation lecture](https://web.stanford.edu/class/cs143/lectures/lecture15.pdf); evidence [C14](../final_notes_support/evidence/C14.md).
## Exam traps

- NFA accepts if any path succeeds; DFA has one next state per input symbol.
- Pumping proof must handle every legal split.
- Grammar ambiguity means multiple parse trees for a string, not merely alternate derivation orders.
- Recognizable ≠ decidable; TM may loop.
- Lexer uses finite-state patterns; nested balanced structure generally needs a parser/stack.
- Compiler stages may be combined in implementation; their conceptual responsibilities stay distinct.

## Worked automata and grammar transformations

### NFA subset construction, including the empty-set trap

Take an NFA over `{0,1}` with start `q0`, final `q2`, and transitions:

| NFA state | on 0 | on 1 |
|---|---|---|
| q0 | {q0,q1} | {q0} |
| q1 | ∅ | {q2} |
| q2 | ∅ | ∅ |

The initial DFA state is `{q0}`. For each subset and input, union the destinations of every member. A subset is accepting exactly when it contains `q2`.

| DFA subset | on 0 | on 1 | Accept? |
|---|---|---|---|
| `{q0}` | `{q0,q1}` | `{q0}` | no |
| `{q0,q1}` | `{q0,q1}` | `{q0,q2}` | no |
| `{q0,q2}` | `{q0,q1}` | `{q0}` | yes |

No reachable transition produces the empty subset in this example. In other NFAs, include `∅` as a DFA state when reached; it loops to itself on every symbol. Trace `01`: `{q0}→{q0,q1}→{q0,q2}`, so accept. Trace `00`: `{q0}→{q0,q1}→{q0,q1}`, so reject. This NFA accepts strings ending in `01`.

### CNF conversion with nullable and unit productions

Consider `S→AB | B`, `A→a | ε`, `B→b`. First identify nullable variables: A is nullable, and S is nullable only if a RHS can vanish; here neither RHS vanishes because B is not nullable. Add variants with nullable A omitted: from `S→AB`, add `S→B`. Remove `A→ε`, leaving `A→a`. Now eliminate unit rule `S→B` by copying B's non-unit production `B→b` into S and removing `S→B`.

Result:

```text
S → AB | b
A → a
B → b
```

This is CNF: each rule is variable-to-two-variables or variable-to-one-terminal. It generates `{ab,b}`, exactly as the original grammar did. For a grammar that generates ε, introduce a fresh start `S0→S | ε` and preserve ε only in that start rule; ensure the fresh start does not occur on any RHS. In longer RHSs, replace terminals by dedicated variables (e.g. `X_a→a`) and split more than two variables into binary rules.

### GNF and left-recursion edge checks

`S→aS | b` is GNF because each right side begins with a terminal and then has zero or more variables; it generates `a*b`. By contrast, `S→Sa | b` is left-recursive and not GNF. Substituting the nonrecursive alternative yields `S→b | bA`, `A→aA | a`, which is GNF and still generates `ba*`, including the string `b`. This small case shows the transformation idea, not a universal one-step recipe: nullable and mutually recursive variables may require ordered substitution and fresh variables, followed by checking language preservation and ε handling.

## PDA, TM, and compiler traces

### PDA trace and rejection cases

For `{aⁿbⁿ | n≥0}`, use stack bottom `Z` and marker `A`. In the a-phase, push A for each `a`; on the first `b`, switch to b-phase and pop one A; pop one per further b. Reject an `a` after the b-phase begins, a `b` when top is Z, or end-of-input with A remaining. Accept at end with Z exposed (empty input is accepted for n=0).

| Input consumed | State | Stack (bottom→top) | Explanation |
|---|---|---|---|
| ε | a-phase | Z | n=0; accept at end |
| a | a-phase | ZA | push |
| aa | a-phase | ZAA | push |
| aab | b-phase | ZA | pop |
| aabb | b-phase | Z | pop; accept at end |

`aabbb` rejects when the third b sees Z; `aaba` rejects because an a arrives after switching phases. A PDA transition must state both the current input (or ε) and stack top; “push/pop” without the phase and end condition is not a complete trace.

### TM transition table for unary increment

For input `111`, a machine that scans right and appends one `1` has transitions `(q,1)→(q,1,R)` and `(q,□)→(halt,1,S)`. Tape/head trace: `111□` (head on first 1) → `111□` (head on blank) → `1111□` (halt). It halts on this input and computes 3→4. A recognizer/decider question is different: a recognizer may loop on a nonmember, while a decider must halt on every input.

### One input through compiler stages

Input: `sum = a + 12;` with `a` and `sum` declared integers. The responsibilities can be traced as:

| Stage | Result / check |
|---|---|
| Scanner | `ID(sum), ASSIGN, ID(a), PLUS, INT(12), SEMI`; records source locations |
| Parser | Assignment node whose expression is `a + 12`; rejects missing semicolon or malformed operand order |
| Semantic analysis | Resolves both names; checks integer addition and assignment compatibility |
| IR generation | For example `t1 := a + 12; sum := t1` |
| Optimization | May fold `2+3` to `5`, but cannot fold `a+12` unless a reaching constant value for a is known |
| Code generation | Selects target instructions/registers for addition, temporary/result storage and assignment |
| Assembler/linker | Encodes instructions and resolves external symbols/libraries into executable form |

If `a` is undeclared, that is a semantic error even though tokenization and grammar parsing succeed. If `+` is illegally doubled, the scanner may emit two PLUS tokens and the parser reports a syntax error. This separates stage responsibilities while recognizing that real toolchains may combine stages.

### Dataflow loop: fixed point by repeated iteration

For `i=0; while (condition) { i=i+1; }`, use values `⊥`, constants, and `⊤`; `⊥` means no reachable flow yet, while `⊤` means varying/not one known constant. At the loop header, start with entry value 0. Transfer through the body gives 1; merge entry and back edge: `0 ⊔ 1=⊤`. Transfer from `⊤` through `i=i+1` remains `⊤`, so the next merge is `0⊔⊤=⊤`; the analysis has reached a fixed point. The exit value is not constant under unknown iteration count. If the guard guarantees exactly one iteration, a path-sensitive or sufficiently precise analysis can infer 1; if it can run zero times, exit may merge 0 and 1. Always state the guard/path assumption before claiming a particular constant.
