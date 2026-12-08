# Computer Science raw data and source register

## Local source files

### Exam syllabus and question papers

- [HPRCA Teacher (Computer) syllabus PDF](00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) — exact supplied document; source wording and page structure preserved.
- [Searchable syllabus extraction](00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.txt) — text extraction for clause mapping; inspect the PDF for original layout.
- [HPRCA Computer Teacher paper, post code 26032, 3 July 2026](00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.pdf) — downloaded from the third-party-distributed Google Drive copy linked by Himexam; not hosted by HPRCA in this folder.
- [Searchable 2026 paper extraction](00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.txt) — question and response-sheet text; answers/green highlights are not treated as a validated official key.
- [HPBOSE Class 11 Computer Science model paper 2024](00_syllabus_and_pyqs/hpbose_class11_computer_science_model_paper_2024.pdf) and [text extraction](00_syllabus_and_pyqs/hpbose_class11_computer_science_model_paper_2024.txt).
- [HPBOSE Class 12 Computer Science model paper 2024](00_syllabus_and_pyqs/hpbose_class12_computer_science_model_paper_2024.pdf) and [text extraction](00_syllabus_and_pyqs/hpbose_class12_computer_science_model_paper_2024.txt).
- [2026 paper/topic evidence note](00_syllabus_and_pyqs/pyq_topic_evidence.md) — actual paper layout, observed question themes, and explicitly qualified one-paper topic-count signals.

### Open primary reference

- [Open Data Structures (in Java), Pat Morin, Edition 0.1G](02_primary_references/open_data_structures_morin_java.pdf) — openly available book; local [searchable extraction](02_primary_references/open_data_structures_morin_java.txt). Use its asymptotic analysis, array/list, stack/queue, search-tree, sorting and graph chapters as a rigorous reference. Attribute the book and follow its open-content licence when reusing its material; the final notes are original concise explanations, not copied chapters.

### Wider official syllabi

- [HPBOSE Class 11 Computer Science syllabus, 2024](01_official_syllabi/hpbose_class11_computer_science.pdf) and [text extraction](01_official_syllabi/hpbose_class11_computer_science.txt).
- [HPBOSE Class 12 Computer Science syllabus, 2024](01_official_syllabi/hpbose_class12_computer_science.pdf) and [text extraction](01_official_syllabi/hpbose_class12_computer_science.txt).
- [HPU syllabus catalogue](https://hpuniv.ac.in/content/syllabus.php) — lists a newer M.Tech Computer Science syllabus dated 4 Nov 2026, but that linked PDF was not retrievable during this pass. HPU B.Sc. Computer Science 2018–19 and inspected M.Tech Computer Science 2025–26 are comparison sources, not the HPRCA exam syllabus. The HPU PDF host denied direct local download; official PDFs remain linked in source maps.
  - HPU lists updated NEP B.Sc. Artificial Intelligence and B.Sc. Data Science syllabi for 2026–27. The detailed HPU Computer Science B.Sc. CBCS syllabus used here is historical (2018–19); it is not treated as the current complete undergraduate curriculum.

## Authoritative technical sources

Use official standards, documentation, university course material and open educational resources where possible. The chapter source maps in this folder state which source supports each topic; prefer stable conceptual references for foundations and current official documents for software versions, Indian law and security practice.

- **Network standards:** IETF RFC Editor, [RFC 791 (IPv4)](https://www.rfc-editor.org/rfc/rfc791), [RFC 9293 (TCP)](https://www.rfc-editor.org/rfc/rfc9293), [RFC 9110 (HTTP Semantics)](https://www.rfc-editor.org/rfc/rfc9110), [RFC 959 (FTP)](https://www.rfc-editor.org/rfc/rfc959), [RFC 5321 (SMTP)](https://www.rfc-editor.org/rfc/rfc5321), and [RFC 8446 (TLS 1.3)](https://www.rfc-editor.org/rfc/rfc8446).
- **Web platform:** [WHATWG HTML Living Standard](https://html.spec.whatwg.org/), [W3C CSS](https://www.w3.org/Style/CSS/), [MDN Web Docs](https://developer.mozilla.org/), [PHP manual](https://www.php.net/manual/en/), [MySQL reference manual](https://dev.mysql.com/doc/refman/8.4/en/).
- **Languages:** [Python documentation](https://docs.python.org/3/), [C11 public committee draft N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf), [C++ working draft](https://eel.is/c++draft/).
- **Open learning sources:** [OpenDSA books and visualizations](https://opendsa.org/home/books) (data structures, algorithms, automata); [MIT Computation Structures](https://computationstructures.org/) (logic and computer architecture); [OSTEP chapter materials](https://pages.cs.wisc.edu/~remzi/OSTEP/) (processes, scheduling and virtual memory). Consult linked licensed originals; do not copy entire textbooks into this folder.
- **Database:** [PostgreSQL documentation](https://www.postgresql.org/docs/current/), [SQLite documentation](https://www.sqlite.org/docs.html), plus the HPU syllabus bibliography (Elmasri/Navathe; Ramakrishnan/Gehrke; Silberschatz/Korth/Sudarshan).
- **Cloud and security:** NIST [SP 800-145 cloud definition](https://csrc.nist.gov/pubs/sp/800/145/final), [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework), and provider documentation only for illustrative service examples (never treat one vendor’s service names as universal categories).
- **Law and privacy:** official [India Code: Information Technology Act, 2000](https://www.indiacode.nic.in/handle/123456789/1999), [Digital Personal Data Protection Act, 2023](https://www.indiacode.nic.in/handle/123456789/2203), and current MeitY Rules/notifications where relevant; distinguish enacted law, rules, proposed amendments and teaching simplifications.
- **Software engineering and AI:** ACM/IEEE [CS2023 curriculum report](https://csed.acm.org/), [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/), and university course materials such as [Stanford CS221](https://cs221.stanford.edu/).

## Extraction and limitations

- Searchable `.txt` files are extracted from local PDFs with PyMuPDF; line breaks, symbols, tables and option-highlight colors can be imperfect. Check the PDF for layout-dependent details.
- HPRCA's official homepage lists the final answer-key link for the 3 July 2026 Computer Teacher exam, dated 27 July 2026. The key itself is not included as a local file. Do not treat third-party response-sheet markings or memory-based topic counts as an official answer key.
- Topic-level PYQ frequencies come from one third-party memory-based compilation, even where corroborated by the downloaded question-paper copy. They indicate what was recalled in that paper only.
- The detailed source links and source-to-clause mappings are in [`source_notes_01-05.md`](source_notes_01-05.md), [`source_notes_06-10.md`](source_notes_06-10.md), and [`source_notes_11-14.md`](source_notes_11-14.md).

