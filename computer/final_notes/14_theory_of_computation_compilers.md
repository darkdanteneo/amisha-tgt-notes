# 14. Theory of Computation and Compilers

## Formal language and computation

- Formal-language terms:
  - **Alphabet** Σ: finite symbol set, e.g. {0,1}.
  - **String:** finite sequence; ε has length 0.
  - **Σ\*:** all finite strings including ε.
  - **Language:** L ⊆ Σ\*.
- For alphabet size |Σ|=k, the number of strings of length n is |Σⁿ|=kⁿ. Example: Σ={0,1}, n=3 → 2³=8 strings.
- **Decision problem:** yes/no for each encoded input. **Decidable:** algorithm/TM halts on every input and answers correctly.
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

- **DFA:** M=(Q,Σ,δ,q₀,F); exactly one next state for each state/symbol.
- **NFA:** δ returns a set of possible next states; ε-NFA also allows moves without consuming input. Accept if any path ends in a final state.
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

- **CFG:** G=(V,Σ,P,S): nonterminals V, terminals Σ, productions P, start S.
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

- PDA adds stack; move depends on state, input/ε and stack top, then changes state/stack.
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

## Exam traps

- NFA accepts if any path succeeds; DFA has one next state per input symbol.
- Pumping proof must handle every legal split.
- Grammar ambiguity means multiple parse trees for a string, not merely alternate derivation orders.
- Recognizable ≠ decidable; TM may loop.
- Lexer uses finite-state patterns; nested balanced structure generally needs a parser/stack.
- Compiler stages may be combined in implementation; their conceptual responsibilities stay distinct.

## Sources

- [OpenDSA Formal Languages and Automata](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/) and [recognizer overview](https://opendsa.org/OpenDSA/Books/Catalog/html/FLOverview.html): automata, pumping, CFG/CNF/GNF, PDA, TM.
- [Stanford CS143](https://web.stanford.edu/class/cs143/): lexical analysis, parsing, semantic analysis, runtime and code generation; [Lecture 15: global constant propagation](https://web.stanford.edu/class/cs143/lectures/lecture15.pdf) supports the `⊥`/constant/`⊤` lattice example.
- [HPU M.Sc. Data Science syllabus](https://www.hpuniv.ac.in/upload/syllabus/6221b54ab1ea6MasterofScienceM.Sc.inDataScience.pdf): DSAI-104 / DSAI-201 as higher-level local comparator, not HPRCA requirement.

