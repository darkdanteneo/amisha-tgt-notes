# 14. Theory of Computation and Compilers

**Syllabus:** [HPRCA Teacher (Computer) syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf), §1(n).

## Original HPRCA heading

### THEORY OF COMPUTATION AND COMPILERS

#### Theory of Computation

##### Formal Language, Non-Computational Problems, Diagonal Argument, Russels’s Paradox

#### Regular Language Models

##### Deterministic Finite Automaton (DFA), Non-Deterministic Finite Automaton (NDFA), Equivalence of DFA and NDFA

##### Regular Languages, Regular Grammars, Regular Expressions, Properties of Regular Language, Pumping Lemma, Non Regular Languages, Lexical Analysis

#### Context Free Language

##### Pushdown Automaton (PDA), Non-Deterministic Pushdown Automaton (NPDA), Context Free Grammar

##### Chomsky Normal Form, Greibach Normal Form, Ambiguity, Parse Tree Representation of Derivation Trees

##### Equivalence of PDA’s and Context Free Grammars; Properties of Context Free Language

#### Turing Machines (TM)

##### Standard Turing Machine and its Variations; Universal Turing Machines

##### Models of Computation and Church-Turing Thesis

##### Recursive and Recursively Enumerable Languages

##### Context-Sensitive Languages, Unrestricted Grammars, Chomsky Hierarchy of Languages, Construction of TM for Simple Problems

## 14.1 Formal languages and limits of computation

- Alphabets/strings (counting strings by |Σ|ⁿ), formal languages, computational/non-computational problems, diagonal argument, Russell's paradox
- Decidable, recognizable/recursively enumerable languages; halting problem
- **Refer:** [final notes](../final_notes/14_theory_of_computation_compilers.md); [OpenDSA Formal Languages and Automata](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/).

## 14.2 Regular languages and lexical analysis

- DFA, NFA and equivalence; regular languages/grammars/expressions and properties
- Pumping lemma; non-regular language examples
- Lexical analysis: lexeme, token, pattern, scanner and input buffering/sentinels
- **Refer:** [final notes](../final_notes/14_theory_of_computation_compilers.md); [OpenDSA regular language chapters](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/); [Stanford CS143 lexical analysis](https://web.stanford.edu/class/cs143/).

## 14.3 Context-free languages

- CFGs, derivations, parse trees, ambiguity and precedence
- PDA/NPDA; CFG–NPDA correspondence; parse-tree construction
- Chomsky Normal Form (CNF), Greibach Normal Form (GNF), equivalence and closure/non-closure properties
- **Refer:** [final notes](../final_notes/14_theory_of_computation_compilers.md); [OpenDSA CFG chapters](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/).

## 14.4 Turing machines and hierarchy

- Standard, universal and variant Turing machines
- Church–Turing thesis; recursive and recursively enumerable languages
- Context-sensitive/unrestricted grammars; Chomsky hierarchy
- Construct Turing machines for simple language problems
- **Refer:** [final notes](../final_notes/14_theory_of_computation_compilers.md); [OpenDSA TM chapters](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/).

## 14.5 Compiler organization

- Lexical, syntax and semantic analysis; symbol table; intermediate code; optimization (constant propagation/data-flow example); code generation
- **Refer:** [final notes](../final_notes/14_theory_of_computation_compilers.md); [Stanford CS143](https://web.stanford.edu/class/cs143/).

