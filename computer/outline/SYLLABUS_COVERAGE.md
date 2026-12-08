# Computer syllabus coverage checklist

Checklist against the supplied [HPRCA Teacher (Computer) syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf), Section 1(a–n), plus the shared B.Ed. and General Awareness sections. Each heading maps to one final-notes chapter. The checks describe the content required before marking a clause covered; outlines provide the original-source map.

## [a. Computer Networks](01_computer_networks.md)

- Evolution and purpose of computer networks; basic communication/network terms.
- Components: sender, receiver, message, medium and protocol; bandwidth versus data rate with units/examples.
- IP-address basics; circuit versus packet switching and use cases.
- Wired and wireless transmission media; properties, strengths and limits.
- Modem, Ethernet card/NIC, RJ45 connector, repeater, hub, switch and router: role and layer-level comparison.
- Bus, star, ring and tree topology: diagrams, strengths/failure points.
- HTTP, FTP, SMTP, TCP/IP, HTTPS and Telnet: purpose, relation and security limitation.
- PYQ/local-curriculum bridge: OSI seven-layer stack mapped approximately to TCP/IP; distinguish LAN/MAN/WAN/PAN and analog/digital signal terms.

## [b. Internet Technology and Web Page Design](02_internet_web_design.md)

- Web services: WWW, domain name/DNS, URL, website, browser, web server and hosting; browser–server request path.
- HTML document structure; heading/text styles; ordered/unordered lists; images; tables; internal/external hyperlinks; form tags/controls.
- CSS definition and inline/internal/external types; border, background, font and text properties.
- JavaScript variables, user input, operators, selection/loops, break/continue, functions, recursion/iteration, arrays/memory, client-side form validation.
- JavaScript Date, String, Boolean, Window and Document objects; cookies, DOM, event handling.
- PHP tools/runtime, scope, syntax, variables/constants/types, expressions, local/global scope, precedence/associativity, HTML forms, controls and request handling.
- PHP control flow including conditional/switch/loops/goto/break/continue; functions and value/reference parameters; indexed/associative arrays and traversal; library functions.
- String create/access/search/replace/format/join/split; regex purpose and `preg_match`, `preg_replace`, `preg_split` examples.
- Basic DB-backed web flow with INSERT/UPDATE/DELETE/SELECT; safely retrieve and render records into HTML (include parameterized-query/security cue).
- Worked form should demonstrate multiple controls (e.g., radio, checkbox, select, textarea) and PHP request handling.

## [c. Data Structure & Algorithms](03_data_structures_algorithms.md)

- Data structures, types and operation-oriented examples; abstract data type (PYQ Q7) as behavior/operations independent of implementation; basic algorithm specification and correctness idea.
- Time/space complexity; best/average/worst cases; Big-O, Ω and Θ.
- Arrays; stacks (LIFO, operations/applications); queues (FIFO, variants/operations/applications); linked-list forms, operations and uses.
- Binary trees, BST property/operations, AVL rotations/rebalancing.
- Linear/binary search with preconditions and trace.
- Bubble, selection, insertion and quick sort: trace, stability/in-place status and complexity.
- Graph representations; BFS/DFS; shortest-path algorithm(s) with assumptions; minimum spanning tree and Kruskal/Prim with worked edge selection.
- Procedural examples: linked-list operation trace, AVL insertion/rotation, and at least one pass of each named sort.

## [d. Operating Systems](04_operating_systems.md)

- Purpose/functions and types; multiprogramming, multitasking, multiprocessing, time-sharing and distributed OS distinctions.
- Process/states and Process Control Block (PCB); context switch.
- Scheduler types, scheduling criteria and named CPU algorithms; comparison/worked Gantt-chart example.
- Deadlock definition and four conditions; prevention, avoidance, detection and recovery; safe-state example.
- Address binding; swapping; contiguous allocation/partitions; paging and segmentation with address translation examples.
- Virtual-memory purpose; demand paging/page faults; page replacement algorithms with reference-string trace.
- Memory-allocation/fragmentation example; distinguish deadlock detection for single-instance and multiple-instance resource types.

## [e. Database Management System](05_database_management_systems.md)

- Database/DBMS concepts, architecture/levels, schemas/instances and data independence.
- Relational concepts: relation, attribute, tuple, domain, degree, cardinality; candidate/primary/alternate/foreign keys.
- ER/EER entities, attributes, relationships, cardinalities, participation, weak entities, specialization/generalization and diagram.
- Entity/referential/domain constraints and examples.
- Relational algebra operations and short query translations; relational calculus (tuple/domain) at syllabus depth.
- Normalization: functional dependencies, 1NF–3NF/BCNF, lossless/dependency-preserving intuition, worked decomposition.
- SQL DDL/DML/DCL; math/date/aggregate functions; filtering, joining, grouping, ordering and manipulation queries against a small example schema.
- Worked EER specialization/generalization, tuple/domain calculus, `GROUP BY`/`HAVING`, and PYQ-adjacent ACID/atomicity/rollback/recovery examples.

## [f. Software Engineering](06_software_engineering.md)

- Software process and engineering paradigm; requirements, design/build/test/maintenance lifecycle view.
- Waterfall, incremental, spiral, evolutionary, prototyping and object-oriented lifecycle models: sequence, fit, strengths/risks.
- Functional/nonfunctional requirements and feasibility-study types.
- Design process/principles and modularity; cohesion/coupling examples.
- Verification versus validation; distinguish error, fault, bug and failure.
- Unit/integration, white-box/black-box testing, purpose and small test-case examples.

## [g. Computer System Architecture](07_computer_system_architecture.md)

- Logic gates and Boolean algebra; simplify expressions/K-maps; design combinational and sequential circuits.
- Flip-flops, integrated circuits, decoders, multiplexers, registers, counters and memory units.
- Binary/octal/decimal/hexadecimal conversion; representation/arithmetic examples.
- RTL, bus/memory transfers; arithmetic, logic and shift micro-operations with notation/examples.
- Stored-program organization, instruction codes, registers/instructions, timing/control, instruction cycle, memory-reference instruction, I/O and interrupts.
- CPU general-register and stack organization; instruction formats and addressing modes.
- I/O: peripherals/interfaces, asynchronous transfer, transfer modes, priority interrupts, DMA and serial communication.
- PYQ/depth bridge: content-addressable memory lookup; fixed/floating-point and character encoding examples, labeled as supporting context.

## [h. Artificial Intelligence (AI)](08_artificial_intelligence.md)

- Definition, history/growth, applications, intelligent systems/agents.
- Search as problem solving; blind search, generate-and-test, hill climbing, best-first; compare state-space examples.
- Game playing, minimax and alpha-beta pruning with a small tree trace.
- Knowledge representation and logic: proposition/predicate logic, well-formed formulas, quantifiers, rule systems, procedural/declarative distinction.
- Forward reasoning, conflict resolution, backward reasoning and structured knowledge representations.
- Hopfield network; single/multilayer neural network distinctions.
- Genetic algorithm cycle and operators; worked encoding example, use cases and limitations/problems.
- Expert systems: skill versus knowledge, properties, knowledge engineering, inference, forward/backward chaining, tools, uses and future/limits.
- NLP, language parsing, syntax/semantics, top-down/bottom-up parsing distinction.

## [i. Office Automation Tools](09_office_automation_tools.md)

- Word processor: basics, find/replace, spellcheck, autocorrect, language/thesaurus; character/paragraph/page formatting, indents, lists, headers/footers, tables, mail merge, macros.
- Spreadsheet: purpose/interface; formatting/protection/restricted data; formulas/functions/ranges/autofill; sort/filter/validation/subtotal; charts/pivots; goal seek/scenarios.
- Presentation software: purpose/interface; create/edit slides; text/graphics/multimedia; effects, insertion, master slide/views, animations, action buttons.
- Include realistic step sequences and examples; labels can differ by LibreOffice/Microsoft Office versions.

## [j. Computers Fundamentals and Problem Solving Techniques](10_computer_fundamentals_and_problem_solving.md)

- Computer characteristics/capabilities/limitations, evolution/generations/types, block diagram and components.
- Input/output devices; instruction set, registers, processor speed and processor types.
- Main memory organization; RAM, ROM, PROM, EPROM, cache and PC-specification terms.
- Secondary media: magnetic tape/disk, optical disk, SSD, flash memory and USB drives; compare access/volatility/use.
- Program planning: define problem, design, debug, programming-error classes and documentation.
- Flowcharts, decision tables, algorithms and structured programming; top-down versus bottom-up methods.

## [k. Programming Languages](11_programming_languages.md)

- Python: program structure, interpreter/shell, indentation, identifiers/keywords/literals/strings/operators, I/O, selection/loops/control statements.
- Python built-in structures: numbers, strings, lists, tuples, dictionaries, date/time and modules; functions and argument types.
- Advanced Python: objects/classes, inheritance, regex, event-driven and GUI programming.
- C: tokens, identifiers, data types, sequence/subprogram control, arrays, structures/unions/strings/pointers/functions/file handling.
- C++: tokens, identifiers, variables/constants/types/operators/control/functions/parameter passing/virtual functions/classes/objects/constructors/destructors/overloading/inheritance/polymorphism.
- Make function need/benefits, C/C++ fundamentals, parameter passing and one short traceable language example explicit.
- Provide short runnable/traceable examples, distinctions and likely error/output traces; state language-standard/version where behavior depends on it.

## [l. Society, Law and Ethics](12_society_law_ethics.md)

- Digital footprints, net/communication etiquette and social-media etiquette.
- Data protection; copyright/patent/trademark; plagiarism/infringement; free/open-source software.
- Cybercrime examples: hacking, eavesdropping, phishing/fraud email, ransomware, trolling and cyberbullying.
- Cyber safety: safe browsing, identity protection, confidentiality; malware virus/Trojan/adware distinctions.
- E-waste: safe disposal/reuse/recycling and user responsibilities.
- Information Technology Act (India): purpose, scope, key provisions named only when verified from official consolidated law and amendments.
- Technology and society: gender/disability access and inclusive teaching/use of computers.
- Define cybercrime directly; state the core FOSS freedoms and provide a teaching/access example.

## [m. Cloud Computing](13_cloud_computing.md)

- Definition, roots/evolution, essential characteristics and reference architecture.
- Deployment models: public/private/community/hybrid; service models: IaaS/PaaS/SaaS; responsibility/use examples.
- Virtualization benefits/risks; server, OS, platform, CPU, network, application, memory and I/O virtualization.
- Service platform categories: compute, storage, database, application, queue, email, notification, media, CDN, analytics, deployment/management, IAM; add case studies without vendor lock-in.
- Cloud technologies; security issues/threats, data/information security, vulnerability assessment tools, privacy/security controls.
- Name server/hardware, OS/container and I/O virtualization; give authorized cloud/workload/infrastructure-as-code assessment-tool categories and sample findings.

## [n. Theory of Computation and Compilers](14_theory_of_computation_compilers.md)

- Formal languages, computational versus non-computational problem examples, diagonal argument and Russell’s paradox (with the logical distinction made clear).
- DFA/NFA, conversion/equivalence, regular languages/grammars/expressions, closure/property checks, pumping lemma and nonregular proof, lexical-analysis role.
- PDA/NPDA, CFG, CNF/GNF, ambiguity, parse/derivation trees, PDA–CFG equivalence and CFL properties.
- Turing machine and variants, universal TM, models of computation, Church–Turing thesis, recursive/RE languages, context-sensitive languages, unrestricted grammars, Chomsky hierarchy and simple TM constructions.
- Compiler pipeline; connect lexical analysis and parsing to formal-language sections and show one compact source-to-token/parse example.
- PYQ/depth examples: `|Σ|ⁿ` count, regular grammar, parse tree, CFG–NPDA equivalence, CFL closures, CNF/GNF, input buffering and constant-propagation trace.

## Shared sections from the supplied syllabus

- **One-year B.Ed.:** Learning and Teaching; Assessment for Learning; Lesson Planning; Assessment and Evaluation; ICT in Teaching-Learning Process; Guidance and Counselling; Methods and Approaches; Teaching of LSRW Skills. Covered in the [shared B.Ed. notes](../../chemistry/final_notes/bed/README.md); check against the local syllabus copy before reuse.
- **General Awareness:** General Knowledge including Himachal Pradesh; Current Affairs; Everyday Science; Logical Reasoning; Social Science (Class 10); General English (Class 10); General Hindi (Class 10). Covered in the [shared HP GK notes](../../chemistry/final_notes/hpgk/README.md); refresh Current Affairs near the exam.

