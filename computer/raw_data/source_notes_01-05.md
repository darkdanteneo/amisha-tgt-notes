# Computer Source Notes — Chapters 1–5

Purpose: map the first five official Computer Teacher syllabus headings to reliable source material, identify the evidence base used in the concise notes, and record limitations. The HPRCA syllabus remains the scope authority; HPU and HPU/other university outlines are comparators for explanations and practice depth, not additions to the recruitment syllabus by default.

## Core scope source

- [Local copy: HPRCA Teacher (Computer) syllabus PDF](00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) — §1(a)–(e), pp. 1–2.
- [Original workspace syllabus](../syllabus.pdf) — identical five-page HPRCA document; includes common B.Ed. and General Awareness sections on pp. 4–5.
- The written Computer subject portion contains 14 headings (a–n); Chapters 1–5 follow headings (a)–(e) in their original order. No reordering or removal of listed subtopics is intended.

## Official local syllabus comparators

- [HPU B.Sc. Computer Science CBCS syllabus, effective 2018–19](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf) — historical comparator, not a claim about the current undergraduate curriculum.
  - COMP101TH: Problem Solving Using Computer; COMP102TH: Office Automation Tools.
  - COMP201TH: Computer System Architecture; COMP202TH: Database Management System; COMP203TH: PHP Programming; COMP204TH: Computer Networks; COMP205TH: Operating System.
  - COMP302TH: Data Structure and File Processing; COMP304TH: Web Technologies; COMP308TH: Software Engineering.
- [HPU M.Sc. Data Science and AI syllabus (2021–22)](https://hpuniv.ac.in/upload/syllabus/6221b54ab1ea6MasterofScienceM.Sc.inDataScience.pdf) — supporting comparator for fundamentals, C, networking/web, DSA, DBMS, AI; not a general M.Sc. Computer Science degree.
- [HPU M.Tech. Computer Science CBCS syllabus (2025–26; admitted 2025 onward)](https://hpuniv.ac.in/upload/686e087cdbf37MTechCBCS2025.pdf) — current postgraduate comparator; use only where its detailed topic matches an HPRCA heading.
- [HPU syllabus catalogue](https://hpuniv.ac.in/content/syllabus.php) — catalogue indicates the current HPU computer-program offerings. A broad HPU M.Sc. Computer Science syllabus was not located; do not label Data Science/M.Tech as M.Sc. CS.
- [HPBOSE Class XI Computer Science syllabus](https://hpbose.org/Admin/Upload/Syll.CS.11.17.05.2024.pdf) — foundations and network/web basics; school-level bridge, not the exam's full technical syllabus.

## Topic-by-topic reference map

### 1. Computer Networks

- **Exam heading:** `computer/syllabus.pdf`, §1(a).
- **Local final note:** [Chapter 1](../final_notes/01_computer_networks.md).
- **University comparator:** HPU B.Sc. COMP204TH: Computer Networks; network layers, services, media, IP and security.
- **Primary standards:** [ITU-T X.200 OSI reference model](https://www.itu.int/rec/T-REC-X.200/en/); [IETF RFC 1122 Internet layers](https://www.rfc-editor.org/rfc/rfc1122.html); [RFC 9293 TCP](https://www.rfc-editor.org/rfc/rfc9293.html); [RFC 791 IPv4](https://www.rfc-editor.org/rfc/rfc791); [RFC 8200 IPv6](https://www.rfc-editor.org/rfc/rfc8200); [RFC 9110 HTTP](https://www.rfc-editor.org/rfc/rfc9110.html); [RFC 959 FTP](https://www.rfc-editor.org/rfc/rfc959); [RFC 5321 SMTP](https://www.rfc-editor.org/rfc/rfc5321); [RFC 8446 TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446).
- **Coverage checks:** network/device distinctions; address versus MAC; media comparison; topology and mesh-link formula; data-capacity units/formula; packet/frame/segment encapsulation; OSI-to-TCP/IP mapping; service/security contrasts.

### 2. Internet Technology and Web Page Design

- **Exam heading:** `computer/syllabus.pdf`, §1(b).
- **Local final note:** [Chapter 2](../final_notes/02_internet_web_design.md).
- **University comparators:** HPU B.Sc. COMP203TH: PHP Programming; COMP304TH: Web Technologies; HPBOSE Class XI Computer Science.
- **Primary documentation:** [WHATWG HTML Living Standard](https://html.spec.whatwg.org/multipage/); [MDN HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content); [MDN CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics); [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide); [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction); [PHP Manual](https://www.php.net/manual/en/).
- **Coverage checks:** every named HTML element, CSS application mode/property family, JS syntax/object/web API, PHP type/scope/parameter/array/regex function, form and CRUD operation in the exam heading has a corresponding explanation and compact example.

### 3. Data Structures and Algorithms

- **Exam heading:** `computer/syllabus.pdf`, §1(c).
- **Local final note:** [Chapter 3](../final_notes/03_data_structures_algorithms.md).
- **Open texts:** [OpenDSA](https://opendsa.org/); [Open Data Structures (CC BY)](https://opendatastructures.org/).
- **University comparators:** HPU B.Sc. COMP302TH: Data Structure and File Processing; HPU M.Sc. Data Science DSAI-104: Data Structure and Algorithms.
- **Coverage checks:** asymptotic best/average/worst cues; arrays, stack, queue, linked list, tree/BST/AVL; each named sort/search; BFS/DFS; shortest-path assumptions; MST/Kruskal/Prim and worked trace.

### 4. Operating Systems

- **Exam heading:** `computer/syllabus.pdf`, §1(d).
- **Local final note:** [Chapter 4](../final_notes/04_operating_systems.md).
- **Open text:** [OSTEP — Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) (author-hosted/free chapters on processes, CPU scheduling, segmentation, paging and virtual memory).
- **University comparator:** HPU B.Sc. COMP205TH: Operating System; supporting HPU M.Tech. 2025–26 topics only where aligned to the exam heading.
- **Coverage checks:** distinctions among OS modes; process/PCB/state/context switch; scheduler criteria and formulas; required CPU policies and a calculation; deadlock conditions/handling/safe state; binding, swapping, contiguous allocation, paging, segmentation, demand paging and replacement.

### 5. Database Management System

- **Exam heading:** `computer/syllabus.pdf`, §1(e).
- **Local final note:** [Chapter 5](../final_notes/05_database_management_systems.md).
- **University comparator:** HPU B.Sc. COMP202TH: Database Management System.
- **Open technical references:** [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html); [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html); [PostgreSQL WAL introduction](https://www.postgresql.org/docs/current/wal-intro.html); [PostgreSQL SQL Language](https://www.postgresql.org/docs/current/sql.html); [A Practical Introduction to Databases (OER)](https://runestone.academy/ns/books/published/practical_db/front-matter/preface.html).
- **Coverage checks:** three-schema/data independence; transaction/ACID and rollback/recovery; relational terms/key types/constraints; ER/EER; algebra and tuple/domain calculus; FD/closure and 1NF–BCNF; SQL command families, queries, functions, NULL and CRUD examples.

## PYQ evidence and limits

- **Target-post paper copy located:** the local [PDF](00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.pdf) and searchable [text extraction](00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.txt) are candidate-response copies linked by a third-party page for HPRCA Computer Teacher, Post Code **26032**, held **3 July 2026**: [Himexam post and paper link](https://himexam.com/hprca-computer-teacher-question-paper-2026-post-code-26032-pdf/). This is not an HPRCA-hosted original.
- **Official final-key notice located:** [HPRCA notice page](https://hprca.hp.gov.in/ViewPDF.aspx?fn=dKuXMg1BFFNTOwmS7koYpMhGlPaYOWkPzrun4W%2FnYlA%3D) lists the final answer-key link for the 3 July Computer Teacher examination on 27 July 2026. The final key itself is not cached here; colored-option guidance and candidate “Chosen Option” fields in the local paper copy are not proof of correctness.
- **Independent searchable index:** [AiPYQs topic index](https://aipyqs.in/exams/hp-exams/computer-teacher/pyq) reports 120 memory-based questions from one 2026 paper and 109 topic labels. It is candidate-recalled, not an official transcript; its counts are not treated as verified weighting.
- For these chapters, that index labels network data-communication terminology (1), devices (1), protocols (3); web services (5), JavaScript (4), JS objects (1); data-structure types (1), stacks (3), queues (2), linked lists (1); OS types (3), PCB (1), CPU scheduling (2), memory management (1); DB concepts (4), relational model (2), SQL (1). Counts are those displayed by the third-party recall index only; use them to select practice questions, not to predict marks or skip untagged content.
- **Use in notes:** PYQ material informs practice-style prompts and cross-checks, not syllabus scope. No reproduced question bank, invented per-chapter counts, answer-key claims or inferred frequency guarantees are included in these five chapters.
- **Remaining verification limit:** the question PDF is a third-party linked copy rather than an official HPRCA-hosted file, and the official final answer key is not cached locally. Q1/Q3/Q59 evidence is used to select practice coverage, not to validate the paper's marked answers. See [paper evidence notes](00_syllabus_and_pyqs/pyq_topic_evidence.md#observed-question-style-examples-paraphrased-locate-by-q-number).

## Copyright and retrieval note

- The local workspace contains the syllabus and a third-party linked candidate-response paper copy. Shell-level direct network downloads were unavailable in this environment; web search/opening provided primary-source text and stable URLs.
- Public standards, official documentation, open texts and HPU/HPBOSE/HPRCA material are linked at source. Copyrighted recommended books are bibliographic leads, not copied into the notes. Chapter text is concise original explanation with source attribution, not book transcription.
