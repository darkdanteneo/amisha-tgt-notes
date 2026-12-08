# Computer raw-source map: Chapters 11–14

**Use:** source map for the Computer notes; it records primary/free references and syllabus coverage. It is not a verbatim textbook copy. Explanations are paraphrased and examples are written for revision.

## Chapter 11 — Programming Languages

| Source | Relevant material |
|---|---|
| [Python Tutorial](https://docs.python.org/3/tutorial/) | Interpreter, syntax, core types, flow control, functions, modules and structures. |
| [Python classes](https://docs.python.org/3/tutorial/classes.html), [regex HOWTO](https://docs.python.org/3/howto/regex.html), [re](https://docs.python.org/3/library/re.html), [datetime](https://docs.python.org/3/library/datetime.html), [Tkinter](https://docs.python.org/3/library/tkinter.html) | Classes/inheritance, regex, date-time, event-driven GUI. |
| [WG14 C11 public committee draft N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) | C types, arrays/pointers, functions, structs/unions, I/O/files. Public committee draft, not current printed ISO copy. |
| [C++ working draft](https://eel.is/c++draft/), cppreference [classes](https://en.cppreference.com/w/cpp/language/classes), [virtual functions](https://en.cppreference.com/w/cpp/language/virtual) | Classes/objects, constructors/destructors, access, overloading, inheritance, virtual dispatch. Working draft may include newer facilities; notes use syllabus fundamentals. |

## Chapter 12 — Society, Law and Ethics

| Source | Relevant material |
|---|---|
| [India Code: current Information Technology Act, 2000 text](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=a2000-21.pdf&type=actfile) | Electronic records/signatures, selected cyber offences, privacy and intermediary provisions; current consolidated text records the later §66A omission. |
| [Supreme Court judgment: Shreya Singhal v. Union of India](https://cdnbbsr.s3waas.gov.in/s3ec0490f1f4972d133619a60c30f3559e/documents/aor_notice_circular/35.pdf) | Section 66A was struck down in 2015. |
| IP India [Copyright Act](https://ipindia.gov.in/acts/copyright-act-1957), [Patents Act](https://ipindia.gov.in/acts/patent-act-1970), [Trade Marks Act](https://ipindia.gov.in/acts/trademark-act-1999) | General distinction and relation to software/media. |
| [MoEFCC E-Waste Rules, 2022](https://moef.gov.in/uploads/2022/11/E-Waste-Management-Rules-2022.pdf), [amendment index](https://moef.gov.in/index.php/rules-regulations-3) | Responsible reuse/recycling; amendments may update rules. |
| [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI accessibility principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/) | Text alternatives, captions, keyboard access, contrast and accessible content. |

## Chapter 13 — Cloud Computing

| Source | Relevant material |
|---|---|
| [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final), §2 | Definition, five characteristics, IaaS/PaaS/SaaS, four deployment models. |
| [NIST SP 500-292 Cloud Computing Reference Architecture](https://csrc.nist.gov/pubs/sp/500/292/final) | Actors, architecture and orchestration. |
| [NIST SP 500-322](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-322.pdf) | Evaluation of services against essential cloud characteristics. |
| [AWS shared responsibility](https://aws.amazon.com/compliance/shared-responsibility-model/), [CISA Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture) | Responsibility boundaries and security controls; provider-specific details change. |

## Chapter 14 — Theory of Computation and Compilers

| Source | Relevant material |
|---|---|
| [OpenDSA Formal Languages and Automata](https://opendsa.org/OpenDSA/Books/PIFLAS23/html/) | Formal languages, DFA/NFA/regex, pumping lemma, CFG/derivations/ambiguity, CNF/GNF, PDA, TM, hierarchy. |
| [OpenDSA recognizer overview](https://opendsa.org/OpenDSA/Books/Catalog/html/FLOverview.html) | Finite automata/PDA/TM memory contrast and lexical-analysis link. |
| [Stanford CS143](https://web.stanford.edu/class/cs143/), [course syllabus](https://web.stanford.edu/class/cs143/syllabus.html), [Lecture 15: global constant propagation](https://web.stanford.edu/class/cs143/lectures/lecture15.pdf) | Lexical analysis, parsing, semantic/type analysis, IR, runtime, code generation and optimization; Lecture 15 defines the `⊥` / constant / `⊤` value lattice used in the PYQ-style loop note. |
| [HPU M.Sc. Data Science syllabus](https://www.hpuniv.ac.in/upload/syllabus/6221b54ab1ea6MasterofScienceM.Sc.inDataScience.pdf) | DSAI-104 / DSAI-201 higher-level local comparator; not binding HPRCA scope. |

## PYQ evidence and scope limits

- Supplied syllabus: [local PDF](00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf).
- HPRCA Computer Teacher exam: **3 July 2026**, Post Code **26032**. [Himexam paper page](https://himexam.com/hprca-computer-teacher-question-paper-2026-post-code-26032-pdf/) links to a Google Drive mirror; treat it as secondary until matched to HPRCA primary copy.
- The [HPRCA notice site](https://hprca.hp.gov.in/) published a final-answer-key notice for the 26032 Computer Teacher exam on 27 July 2026. Use the official final key for answer disputes.
- [AiPYQs topic index](https://aipyqs.in/exams/hp-exams/computer-teacher/pyq) reports one memory-based 2026 paper / 120 questions. It is secondary, not an official question book or validated frequency study; use only as broad emphasis evidence.
- Computer syllabus also includes B.Ed. and General Awareness after the 14 technical headings. Existing shared notes cover these sections; the Computer outline links them instead of duplicating.
- HPU B.Sc. Computer Science 2018–19 is historical. HPU current postgraduate offerings include newer M.Tech./MCA/Data Science courses; no directly matching current M.Sc. Computer Science syllabus was established here. Do not imply university breadth is HPRCA-required.

