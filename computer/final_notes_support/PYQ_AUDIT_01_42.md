# Technical paper coverage audit: Q1–Q42

## Method and evidence limits

- Compared the first 42 technical stems in the local searchable text for HPRCA Teacher (Computer), post code 26032, 3 July 2026 Shift 2: `computer/raw_data/00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.txt`; the supplied PDF is `hprca_computer_teacher_paper_26032_2026.pdf` in the same folder.
- Paraphrased each stem and mapped it to the existing chapter/section. **Covered** means the notes teach the principle needed; **Gap fixed** identifies a clear omission now added in the owned Chapter 1–5 files; **Gap** is an unresolved note omission or an ambiguous stem.
- This is a coverage audit, not a verified answer key. Candidate “Chosen Option” fields are ignored. The official final key is not cached locally.

| Q | Question focus (paraphrased) | Notes location | Coverage / gap |
|---:|---|---|---|
| 1 | Mechanism for atomicity when a transaction fails midway | Ch. 05, §§5.1, 5.8–5.9 | Covered: WAL/recovery and rollback explain all-or-nothing outcome. |
| 2 | C++ `if` body when condition is false | Ch. 11, C++ control flow; Java/C++ paper practice | Covered: conditional selection and false-branch trace are explicit. |
| 3 | Strength of OSI model | Ch. 01, §§1.5, 1.8 | Covered: seven-layer model is a clear reference framework; TCP/IP mapping is explained. |
| 4 | Primary function of system software | Ch. 10, §§1, 7 | Covered: system software manages hardware and supports applications, contrasted with application software. |
| 5 | Count length-3 strings over `{0,1}` | Ch. 14, Formal language and computation | Covered: `|Σ|ⁿ`; worked result is `2³ = 8`. |
| 6 | Effect of a DLL calling `ExitProcess` | Ch. 04, §4.8 | Covered: ends host process and may bypass normal DLL/CRT cleanup. |
| 7 | Meaning of an abstract data type | Ch. 03, §§3.1, 3.7 | Covered: logical values/operations are separate from implementation. |
| 8 | Primary goal of compiler construction | Ch. 14, Compilers and lexical analysis | Covered: translate source correctly into target code; optimization is one phase/goal, not the sole purpose. |
| 9 | Long-term tendency of first-fit variable partitions | Ch. 04, §§4.5, 4.8 | **Gap fixed:** notes now say repeated first-fit may leave small early holes; coalescing is separate and free space may be externally fragmented. |
| 10 | JavaScript’s role alongside HTML and CSS | Ch. 02, §§2.1, 2.4–2.5 | Covered: JavaScript responds to events and updates DOM; HTML structures, CSS presents. |
| 11 | Role of software architecture in development | Ch. 06, Design concepts and principles | Covered: architecture guides design/implementation decisions and establishes components/interfaces. |
| 12 | Isolation level that prevents dirty/non-repeatable reads but may allow phantoms | Ch. 05, §§5.8–5.9 | Covered with caveat: SQL-standard minimum is distinguished from PostgreSQL’s stronger Repeatable Read behavior. |
| 13 | Regex for zero or more `a` symbols | Ch. 14, Regular languages: DFA/NFA/regular expressions | Covered: Kleene star; `a*` includes ε and repetitions of `a`. |
| 14 | Encapsulation in object-oriented programming | Ch. 11, C++ classes and access control | Covered: restrict direct state access and expose methods. |
| 15 | Essential pointer update to prepend singly linked-list node | Ch. 03, §§3.2, 3.6–3.7 | Covered: set new node’s next to old head before replacing head; empty-list case included. |
| 16 | Identify item outside Google Search’s three stages | Ch. 02, §§2.1, 2.9 and July practice | Covered: crawling, indexing and serving are named separately from a user’s search/query. |
| 17 | Element count/index range for `double data[10]` | Ch. 11, C++ arrays; July practice | Covered: fixed array has ten elements indexed 0–9; element count is not byte size. |
| 18 | Why use a function for repeated calculations | Ch. 11, functions and worked C++ example | Covered: modular reuse is shown with a repeated calculation. |
| 19 | Role of a finite-state-machine transition function | Ch. 14, Regular languages and FSM simulation | Covered: maps current state and input symbol to next state(s). |
| 20 | Why use `WriteConsole` instead of `WriteFile` for console output | Ch. 04, §4.8 | Covered: console character output vs byte-oriented general handle I/O; redirected handles and returned counts noted. |
| 21 | DRAM access cycles from 60 ns access time and processor timing | Ch. 07, §7, July practice | **Gap / ambiguous stem:** paper states 10 ns clock period and 1 GHz execution rate, which imply different periods. Notes flag the conflict but do not yet show both calculations (`60/10 = 6`; `60/1 = 60` cycles) and assumptions. Official key/clarified wording needed. |
| 22 | Distinction of software engineering from traditional engineering | Ch. 06, Software engineering and process; syllabus check | Covered: change management/evolving requirements are highlighted while systematic processes are shared. |
| 23 | LinkedIn feature for showcasing work | Ch. 12, Digital citizenship and footprint | Covered: professional social-profile portfolio example addresses showcasing work. |
| 24 | Result of relational-algebra projection | Ch. 05, §§5.4, 5.7, 5.9 | Covered: projection selects attributes and removes duplicate tuples in pure relational algebra; SQL contrast included. |
| 25 | Mutation after `Object.freeze()` | Ch. 02, §2.9 and July practice | Covered with caveat: shallow freeze blocks own-property mutation; sloppy script ignores assignment, strict mode throws. |
| 26 | DNSSEC SERVFAIL when child RRSIG is valid but parent DS is missing | Ch. 01, §§1.7–1.8 | **Gap fixed:** publish the matching DS at the parent to anchor child DNSKEY; distinguishes insecure unsigned delegation from a broken expected signed chain. |
| 27 | What FIFO queue property supports for interrupts | Ch. 03, §§3.2, 3.6–3.7 | **Gap fixed:** equal-priority pending interrupts are processed in arrival order; priority/masking can override FIFO. |
| 28 | ALU roles across a multicycle load-word datapath | Ch. 07, §§5, 7 | Covered: fetch/PC increment, base+offset effective address, memory read, register write-back sequence. |
| 29 | Opcode field vs addressing-mode field | Ch. 07, Stored-program organization and instruction cycle | Covered: opcode identifies operation; addressing mode determines how operands are accessed. |
| 30 | Acceptance condition for an NFA/FSM input | Ch. 14, Regular languages: DFA/NFA/regular expressions | Covered: at least one computation path reaches an accepting state. |
| 31 | Another name for lexical analyzer | Ch. 14, Compilers and lexical analysis | Covered: lexer/scanner terminology and tokenization are explicit. |
| 32 | Preventing transit fragmentation across a backbone | Ch. 01, §1.7 IPv4/IPv6 Path MTU | Covered: DF, MTU, ICMP feedback and source packet sizing are explained; IPv6 transit rule distinguished. |
| 33 | Principle behind DQN deep reinforcement learning | Ch. 08, §9 Applied AI distinctions and paper practice | **Gap fixed:** defines `Q(s,a)`, deep-network approximation for high-dimensional states, reward/discounted next-value target, and a small action-value trace; sourced to the original DQN paper. |
| 34 | Data structure for callers served in arrival order | Ch. 03, §§3.2, 3.6–3.7 | Covered: FIFO queue trace and call-center application. |
| 35 | Sufficient linked-list implementation for a stack | Ch. 03, §§3.2, 3.6 | **Gap fixed:** singly linked list with top at head supports O(1) push/pop; doubly linked list is unnecessary. |
| 36 | Azure’s cloud-service distinction versus other providers | Ch. 13, Cloud service categories and examples; Paper Q36 note | **Gap fixed:** Microsoft Learn’s current Azure hybrid-options page documents Azure Arc for supported resources outside Azure and Azure Local for Azure-consistent infrastructure at customer sites (checked 5 Dec 2026). This supports hybrid capability, not uniqueness over competitors; the broad comparison remains an exam-stem characterization. |
| 37 | Data abstraction in Java | Ch. 11, C++ quick traces and Java paper bridge | Covered: simplified interface hides implementation; Java interface/abstract-class example included. |
| 38 | Main components of a CPU | Ch. 07, Register transfer and micro-operations | Covered: ALU and control/timing unit roles are described; CPU diagram distinguishes memory and I/O. |
| 39 | Scheduling policies that can suffer starvation | Ch. 04, §§4.3, 4.7–4.8 | **Gap fixed:** SJF/SRTF starvation risk and HRRN’s waiting-sensitive ratio are now compared. |
| 40 | DNS record for a domain’s mail exchanger | Ch. 01, §§1.5, 1.7–1.8 | Covered: MX record and preference ordering are in the DNS table. |
| 41 | Advantage of DHTML buttons over static HTML buttons | Ch. 02, §§2.4–2.5, 2.9, July practice | **Gap fixed:** DHTML named as HTML/CSS/DOM/JavaScript working together for dynamic browser updates without a full page reload. |
| 42 | C++ control statement for multiple discrete values | Ch. 11, C++ control flow; July practice | Covered: `switch` selection and contrast with loops are explicit. |

## Unresolved follow-up

- **Q21 (Ch. 07):** calculate both interpretations and retain the contradiction: `60 ns / 10 ns per cycle = 6 cycles`; `1 GHz` implies `1 ns per cycle`, giving `60 cycles`. The paper gives both `period = 10 ns` and `frequency = 1 GHz`; do not silently choose one.
- **Q36 wording:** evidence supports Azure hybrid/multicloud capability, but the comparison in the exam stem is not exclusive or timeless; treat it as a broad product-positioning statement, not a general ranking of providers.
- **Answer-key verification:** official final key is not archived locally; all paraphrased question stems and coverage findings are independent of candidate selected options.
