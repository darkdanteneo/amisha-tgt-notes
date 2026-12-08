# Computer paper topic-depth audit

The local 3 July 2026, post 26032 paper contains 85 technical questions. The [Q1–42](PYQ_AUDIT_01_42.md) and [Q43–85](PYQ_AUDIT_43_85.md) maps associate each with notes. These maps were prepared during drafting and are not an independent blind solve. The official final key is not locally available.

| Area | Example paper questions | Notes and surrounding coverage |
|---|---|---|
| Transactions, ER, relational algebra and SQL | 1, 12, 24, 44, 58, 59, 74 | [DBMS](../final_notes/05_database_management_systems.md) includes transaction schedules, keys, normalization, decomposition and SQL examples. |
| C/C++ syntax and object-oriented concepts | 2, 14, 17, 18, 42, 47, 48, 50, 68 | [Programming](../final_notes/11_programming_languages.md) includes conditions, arrays, strings, functions, classes and dispatch examples. Runtime verification is outstanding. |
| Java abstraction and inner classes | 37, 78 | Programming has an introductory paper-driven bridge with an inner-class example. Further Java variants may require additional material. |
| Network layers, DNS, DNSSEC and MTU | 3, 26, 32, 40, 54, 75, 85 | [Networks](../final_notes/01_computer_networks.md) includes layers, subnetting, DNS, packet size and device selection. Some question outcomes depend on missing conditions. |
| Web, JavaScript and search | 10, 16, 25, 41, 43, 52, 57, 67 | [Web](../final_notes/02_internet_web_design.md) covers URL, forms, events, objects and dynamic pages. Search-engine stages are introductory and provider implementation may change. |
| ADTs, stacks, queues and lists | 7, 15, 27, 34, 35, 64, 76 | [Data structures](../final_notes/03_data_structures_algorithms.md) covers operations and worked edge cases, plus AVL and graph traces. |
| OS scheduling and memory | 9, 39, 71 | [OS](../final_notes/04_operating_systems.md) has allocation, scheduling, page replacement and deadlock examples. |
| Windows process and console APIs | 6, 20, 46 | OS covers the specific functions and related distinctions as an introductory bridge. It does not provide comprehensive Windows API coverage. |
| Computer architecture and memory | 21, 28, 29, 38, 45, 61, 66, 82 | [Architecture](../final_notes/07_computer_system_architecture.md) and [fundamentals](../final_notes/10_computer_fundamentals_and_problem_solving.md) include CPU, instruction, logic and memory examples. Q21 gives conflicting clock figures. |
| Software process, robustness and Git | 11, 22, 55, 62, 73 | [Software engineering](../final_notes/06_software_engineering.md) contains process and test scenarios; Git commands are introductory. |
| Automata, grammars and compilers | 5, 8, 13, 19, 30, 31, 51, 69, 81, 83, 84 | [Theory and compilers](../final_notes/14_theory_of_computation_compilers.md) has automata construction, grammar, lexer and optimization traces. Q83 lacks a loop guard. |
| AI and machine learning | 33, 70, 77 | [AI](../final_notes/08_artificial_intelligence.md) explains search and neural examples, with introductory DQN and CNN bridges. |
| Cloud services and providers | 36, 60, 72 | [Cloud](../final_notes/13_cloud_computing.md) includes models, deployment and shared-responsibility scenarios. Vendor-specific comparison is introductory and time-sensitive. |
| Office tools | 49, 53, 63, 79, 80 | [Office](../final_notes/09_office_automation_tools.md) covers formatting, spreadsheets, printing and versions. Q49 is ambiguous about column width versus count. |
| Computer fundamentals | 4, 38, 45, 61, 66 | Fundamentals and architecture cover system software, CPU and memory. |
| Digital citizenship and malware | 23, 56, 65 | [Society and ethics](../final_notes/12_society_law_ethics.md) covers security scenarios; LinkedIn details are a short, changeable example. |

No completely unrepresented paper topic is known from the existing maps. Core topics have rules and worked examples. The Java, Windows API, Git, search, vendor-cloud and deep-learning topics are narrower bridges. A fresh independent solve of all 85 and comparison with the final key remain open.

During this review, the OS SRTF example's tie rule was corrected to match its trace. The automata example was corrected to describe strings ending in 01, and the GNF example now generates the empty-suffix case as intended.

## Follow-up expansion

The paper-driven bridge topics were expanded after this audit. Chapter 11 now includes Java interfaces, abstract classes and nested-class examples. Chapter 04 compares Windows process/thread termination and console/file output. Chapter 06 adds a Git workflow with staging, branches and conflict concepts. Chapter 02 develops search discovery, crawling, indexing, serving and indexing controls. Chapter 08 adds DQN and CNN calculations. Chapter 13 adds a dated Azure service map and a provider comparison. The associated paper questions are still subject to the original wording and final-key limitations. Java and C/C++ code examples were syntax-reviewed without execution because the compilers were unavailable.
