# 5. Database Management Systems

> Syllabus anchor: database concepts, DBMS architecture/data independence; relational model, ER/EER, constraints and keys; relational algebra/calculus; normalization; SQL DDL/DML/DCL, functions and data manipulation.

## 5.1 Database and DBMS concepts

- Database terms:
  - **Data:** recorded facts.
  - **Database:** organized related data.
  - **DBMS:** software to define, store, query, update and protect databases.
- **Why DBMS:** controlled redundancy, shared access, integrity rules, security, concurrency/recovery, data independence.
  - It does not remove all redundancy or guarantee correct data automatically.
- **Schema** = design/structure; **instance** = current data at a time.
- **Data models:** hierarchical (tree), network (graph-like records), relational (tables), object/object-relational; relational is central to this syllabus.
- **DBMS components:** query processor/parser/optimizer/executor, storage/buffer manager, transaction/concurrency/recovery services, catalog/data dictionary and authorization.
- **Transaction / ACID (PYQ):** Q1 tests atomicity/recovery; Q59 tests durability.
  - **Atomicity:** all-or-none.
  - **Consistency:** preserve constraints.
  - **Isolation:** control concurrent effects.
  - **Durability:** retain committed changes after failure.
  - **Bank-transfer example:** debit Alice and credit Bob together; if either step fails, rollback cancels both.
  - A write-ahead log (WAL) records changes before data pages; crash recovery replays durable log records. See [paper evidence](../raw_data/00_syllabus_and_pyqs/pyq_topic_evidence.md#observed-question-style-examples-paraphrased-locate-by-q-number), PostgreSQL [transaction rollback/atomicity](https://www.postgresql.org/docs/current/tutorial-transactions.html) and [WAL recovery](https://www.postgresql.org/docs/current/wal-intro.html).

  ```sql
  BEGIN;
  UPDATE Account SET balance = balance - 100 WHERE name = 'Alice';
  UPDATE Account SET balance = balance + 100 WHERE name = 'Bob';
  ROLLBACK; -- if a step fails; COMMIT if both succeed
  ```
- **Three-schema architecture:**
  - **External level:** user/application views.
  - **Conceptual/logical level:** whole database entities/relationships/constraints.
  - **Internal/physical level:** files, indexes and storage layout.
- **Data independence:**
  - **Physical:** change internal storage/indexing without changing conceptual or external schema.
  - **Logical:** change conceptual schema without changing user views/programs (harder to achieve).

```mermaid
flowchart TB
  U1[External view: registrar] --> M[External-conceptual mapping]
  U2[External view: instructor] --> M
  M --> C[Conceptual schema: Student / Course / Enrollment]
  C --> P[Conceptual-internal mapping]
  P --> I[Internal files, pages, indexes]
```

```text
User views → external/conceptual mapping → logical schema → conceptual/internal mapping → files & indexes
```

## 5.2 Relational model, terms, keys and constraints

- **Relation** = table; **tuple** = row; **attribute** = column; **domain** = allowed values for an attribute.
- **Degree** = number of attributes:
  - **cardinality** = number of tuples. Relation is a set in theory
  - SQL tables may retain duplicate rows unless constrained/`DISTINCT` is used.
- **Keys:**

| Key | Meaning |
|---|---|
| Superkey | Attribute set uniquely identifies a tuple; may include extra attributes |
| Candidate key | Minimal superkey |
| Primary key | Candidate key selected as main identifier; unique and not null |
| Alternate key | Candidate key not selected as primary |
| Foreign key | Attribute(s) referencing a key in another/same relation; enforces referential integrity |
| Composite key | Key formed from multiple attributes |
- **Integrity constraints:**
  - domain/type/range
  - key uniqueness
  - entity integrity (primary key not NULL)
  - referential integrity (foreign key matches referenced key or allowed NULL)
  - `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` in SQL.
- A foreign key does not have to be unique; uniqueness is added only for one-to-one rules.

## 5.3 ER and Enhanced ER modeling

- ER model terms:
  - **Entity:** distinguishable thing.
  - **Entity set/type:** collection of the same kind of entity.
  - **Attribute:** property; simple/composite, single/multivalued or stored/derived.
  - **Relationship:** association among entities.
- **Cardinality:** 1:1, 1:N, M:N; **participation:** total (every entity participates) vs partial (some may not).
- **ER notation (common Chen style):**
  - rectangle entity
  - diamond relationship
  - oval attribute
  - underline key
  - double oval multivalued
  - dashed oval derived
  - double line total participation. Crow's-foot notation uses line ends for cardinality.
- **Example:** Student and Course are M:N through Enrollment; Grade belongs to the relationship/associative entity.
- **EER extensions:**
  - **Specialization:** top-down split supertype into subtypes (Person → Student/Teacher).
  - **Generalization:** bottom-up combine related types.
  - **Inheritance:** subtype gets supertype attributes/relationships and may add its own.
  - Constraints: **disjoint/overlapping** membership; **total/partial** coverage.

```mermaid
flowchart TB
  subgraph SP [Specialization: top down]
    P[PERSON supertype] --> ISA{ISA}
    ISA --> S[STUDENT subtype]
    ISA --> T[TEACHER subtype]
  end
  subgraph GE [Generalization: bottom up]
    S2[STUDENT] --> G[shared supertype PERSON]
    T2[TEACHER] --> G
  end
```

```text
Specialization: PERSON → STUDENT / TEACHER; generalization: STUDENT + TEACHER → PERSON.
```

```mermaid
erDiagram
  STUDENT ||--o{ ENROLLMENT : takes
  COURSE ||--o{ ENROLLMENT : includes
  STUDENT {
    int student_id PK
    string name
    string department
  }
  COURSE {
    string course_id PK
    string title
  }
  ENROLLMENT {
    int student_id PK
    string course_id PK
    string grade
  }
```

```text
STUDENT (1) ──< ENROLLMENT >── (1) COURSE
Student↔Course is many-to-many; Enrollment resolves it and stores grade.
```

## 5.4 Relational algebra and relational calculus

- **Relational algebra:** procedural-style sequence of operations over relations; each operation returns a relation (closure property).

| Operation | Symbol | Meaning |
|---|---|---|
| Selection | `σ_condition(R)` | Choose rows satisfying predicate |
| Projection | `π_attributes(R)` | Choose columns; duplicate tuples removed in pure algebra |
| Union / difference / intersection | `R ∪ S`, `R−S`, `R∩S` | Require union-compatible schemas |
| Cartesian product | `R × S` | Pair every row of R with every row of S |
| Rename | `ρ_new(R)` | Rename relation/attributes |
| Join | `R ⋈_condition S` | Combine related tuples; theta/equi/natural joins are variants |
| Division | `R ÷ S` | Find tuples associated with every tuple in S (relational “for all” pattern) |
- **Worked expression:**
  - Student names of CS majors with grade A in course C1
  - `π_name( σ_dept='CS'(Student) ⋈ σ_course_id='C1' ∧ grade='A'(Enrollment) )`.
  - Apply selections to reduce rows, join on `student_id`, then project names.
- **Relational calculus:** declarative predicate-based query language; specifies *what* rows satisfy a logical condition, not the operation sequence.
  - Assume `Student(student_id, name, department)`. Tuple calculus: `{s.name | Student(s) ∧ s.department='CS'}` (names of CS students).
  - Domain calculus: `{n | ∃i∃d (Student(i,n,d) ∧ d='CS')}`; variables range over column values.
  - Safe/range-restricted expressions return finite results; calculus and algebra have equivalent expressive power for basic relational queries.

## 5.5 Functional dependencies and normalization

- **Functional dependency (FD) `X → Y`:**
  - any two rows equal on X must be equal on Y
  - X is determinant. **Closure `X⁺`** is all attributes implied by FDs
  - use it to test superkeys/candidate keys.
- **Why normalize:**
  - reduce update, insertion and deletion anomalies
  - preserve facts with less redundancy. A decomposition should be lossless
  - dependency preservation is desirable.
- **Anomalies:**
  - update the same fact in many rows (update anomaly)
  - inability to add a fact until an unrelated fact exists (insertion anomaly)
  - deleting one row accidentally removes another fact (deletion anomaly).
- **Normal forms:**
  - **1NF:** each cell holds one atomic value per chosen domain; no repeating groups.
  - **2NF:** 1NF + every non-prime attribute fully depends on each candidate key (no partial dependency on part of a composite key).
  - **3NF:** for every nontrivial FD `X→A`, X is a superkey or A is prime; informally remove transitive non-key dependencies.
  - **BCNF:** for every nontrivial FD `X→Y`, X is a superkey; stricter than 3NF.
- **Worked normalization:** `Enroll(StudentID, StudentName, CourseID, CourseName, Grade)`, key `(StudentID, CourseID)`.
  - FDs: `StudentID→StudentName`; `CourseID→CourseName`; `(StudentID,CourseID)→Grade`.
  - StudentName and CourseName depend on only part of composite key → violates 2NF; repeated facts cause update anomalies.
  - Decompose into `Student(StudentID PK, StudentName)`, `Course(CourseID PK, CourseName)`, `Enrollment(StudentID FK, CourseID FK, Grade, PK(StudentID,CourseID))`.
  - In each relation, the non-key attributes depend on the whole key; with the stated FDs, the decomposition is lossless and in BCNF.

```mermaid
flowchart LR
  R[Enroll: StudentID, StudentName, CourseID, CourseName, Grade] --> S[Student: StudentID PK, StudentName]
  R --> C[Course: CourseID PK, CourseName]
  R --> E[Enrollment: StudentID FK, CourseID FK, Grade]
```

```text
Before: Enroll(StudentID, StudentName, CourseID, CourseName, Grade)
After:  Student(StudentID, StudentName) + Course(CourseID, CourseName)
        + Enrollment(StudentID, CourseID, Grade)
```

## 5.6 SQL commands, functions and queries

- **SQL command families:**

| Class | Purpose | Examples |
|---|---|---|
| DDL | Define schema/objects | `CREATE`, `ALTER`, `DROP` |
| DML | Read/change rows | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| DCL | Privileges | `GRANT`, `REVOKE` |
| TCL | Transaction control (useful adjacent term) | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |
- SQL dialects vary; type names, identity syntax, date functions and privilege details differ by DBMS.
- **Example schema and constraints:**

```sql
CREATE TABLE Student (
  student_id INTEGER PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  department VARCHAR(30) CHECK (department <> '')
);
CREATE TABLE Course (
  course_id VARCHAR(10) PRIMARY KEY,
  title VARCHAR(100) NOT NULL
);
CREATE TABLE Enrollment (
  student_id INTEGER REFERENCES Student(student_id),
  course_id VARCHAR(10) REFERENCES Course(course_id),
  grade CHAR(2),
  PRIMARY KEY (student_id, course_id)
);
```

- **Core manipulation:**

```sql
INSERT INTO Student(student_id, name, department) VALUES (7, 'Asha', 'CS');
SELECT name FROM Student WHERE department = 'CS' ORDER BY name;
UPDATE Student SET department = 'IT' WHERE student_id = 7;
DELETE FROM Student WHERE student_id = 7;
```

- `SELECT` structure: `SELECT [DISTINCT] columns FROM tables JOIN ... ON ... WHERE row_condition GROUP BY groups HAVING group_condition ORDER BY sort_columns`.
- **Math functions:** `ABS(x)`, `ROUND(x,n)`, `POWER(x,y)`, `SQRT(x)` (names can vary by dialect).
- **Date/time examples:**
  - `CURRENT_DATE`, `CURRENT_TIMESTAMP`, `EXTRACT(YEAR FROM order_date)`
  - MySQL also has functions such as `YEAR(date)`/`DATE_ADD()`. Syntax differs by DBMS—do not mix dialects blindly.
- **Aggregates:** `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`; `GROUP BY` forms groups; `HAVING` filters groups after aggregation; `WHERE` filters rows before aggregation.
- **Worked group query:**

```sql
SELECT course_id, COUNT(*) AS enrolments
FROM Enrollment
GROUP BY course_id
HAVING COUNT(*) >= 2;
```

  `WHERE` filters rows before grouping; `HAVING` keeps only groups meeting the aggregate condition.
- **NULL:**
  - unknown/missing, not zero/empty string
  - test with `IS NULL`, not `= NULL`
  - most aggregates ignore NULL
  - `COUNT(column)` ignores null values, while `COUNT(*)` counts rows.
- **Join example:**

```sql
SELECT s.name, e.grade
FROM Student AS s
JOIN Enrollment AS e ON e.student_id = s.student_id
WHERE e.course_id = 'CS101' AND e.grade = 'A';
```

- A key's `UNIQUE` constraint prevents duplicates:
  - a `FOREIGN KEY` enforces matching referenced rows
  - `CHECK` validates a row predicate. Always include a key condition in targeted `UPDATE`/`DELETE` unless a whole-table change is intended.

## Coverage check and practice

- All syllabus items—database concepts, architecture, data independence, relational vocabulary/keys, ER/EER, constraints, algebra/calculus, normalization, SQL families, functions and manipulation—are explicitly represented.
- **Practice:**
  - identify a candidate key
  - translate an ER M:N relationship
  - convert algebra to SQL
  - compute attribute closure
  - decompose a relation to 3NF
  - write a grouped query with `HAVING`
  - classify DDL/DML/DCL.
- **PYQ cue (secondary memory-based index):**
  - database concepts (4), relational-model topics (2) and SQL (1) are tagged in the 2026 recall index
  - counts are unverified practice cues.
- See the [source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits) for PYQ scope.

## Sources

- [HPRCA Computer Teacher syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) (heading 1(e)).
- [HPU B.Sc. Computer Science syllabus](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf), COMP202TH Database Management System (2018–19 comparator).
- [PostgreSQL official tutorial](https://www.postgresql.org/docs/current/tutorial.html) (§2 SQL; §3 views, foreign keys, transactions); [official SQL language reference](https://www.postgresql.org/docs/current/sql.html).
- [A Practical Introduction to Databases (OER)](https://runestone.academy/ns/books/published/practical_db/front-matter/preface.html) (ER design, relational theory, algebra and normalization); source/PYQ notes: [Computer source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits).
