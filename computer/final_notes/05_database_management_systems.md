# 5. Database Management Systems


## 5.1 Database and DBMS concepts

- Database terms:
  - **Data:** recorded facts.
  - **Database:** organized related data.
  - **Database management system (DBMS):** software to define, store, query, update and protect databases.
- **Why DBMS:** controlled redundancy, shared access, integrity rules, security, concurrency/recovery, data independence.
  - It does not remove all redundancy or guarantee correct data automatically.
- **Schema** = design/structure; **instance** = current data at a time.
- **Data models:** hierarchical (tree), network (graph-like records), relational (tables), object/object-relational; relational is central to this syllabus.
- **DBMS components:** query processor/parser/optimizer/executor, storage/buffer manager, transaction/concurrency/recovery services, catalog/data dictionary and authorization.
- **Transaction / ACID:**
  - **Atomicity:** all operations in a transaction happen, or none do.
  - **Consistency:** a valid transaction preserves defined database constraints.
  - **Isolation:** concurrent transactions do not interfere beyond the chosen isolation level.
  - **Durability:** committed changes survive failure.
  - **Bank-transfer example:** debit Alice and credit Bob together; if either step fails, rollback cancels both.
  - A write-ahead log (WAL) records changes before data pages are written; crash recovery uses the log to redo committed work and undo incomplete transactions.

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

## 5.3 Entity–relationship (ER) and enhanced ER (EER) modeling

- ER model terms:
  - **Entity:** distinguishable thing.
  - **Entity set/type:** collection of the same kind of entity.
  - **Attribute:** property; simple/composite, single/multivalued or stored/derived.
  - **Relationship:** association among entities.
- **Cardinality:** 1:1, 1:N, M:N; **participation:** total (every entity participates) vs partial (some may not).
- **ER notation (common Chen style):**
  - single rectangle = strong entity; **double rectangle = weak entity** (it lacks a full key of its own and is identified through an owner entity plus its partial key)
  - single diamond = relationship; **double diamond = identifying relationship** for a weak entity
  - single oval = attribute; underline marks a key attribute
  - double oval = multivalued attribute; dashed oval = derived attribute; double line = total participation. Crow's-foot notation uses line ends for cardinality.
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
| Data definition language (DDL) | Define schema/objects | `CREATE`, `ALTER`, `DROP` |
| Data manipulation language (DML) | Read/change rows | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| Data control language (DCL) | Privileges | `GRANT`, `REVOKE` |
| Transaction control language (TCL) | Transaction control (useful adjacent term) | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |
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

## 5.7 Worked relational expressions and key closure

Use relations `Student(id,name,dept)` with rows `(1,Asha,CS)`, `(2,Dev,IT)`, `(3,Noor,CS)` and `Enroll(id,course,grade)` rows `(1,DB,A)`, `(1,OS,B)`, `(3,DB,A)`.

- **Selection:** `σ_dept='CS'(Student)` returns rows for Asha and Noor.
- **Projection:** `π_dept(Student)` returns `{CS, IT}` in pure relational algebra; duplicate `CS` is removed. SQL `SELECT dept FROM Student` can return `CS, IT, CS`; use `SELECT DISTINCT dept` to remove duplicates.
- **Join:** `Student ⋈ Student.id=Enroll.id Enroll` associates each enrollment with its student. Then `π_name(σ_course='DB' ∧ grade='A'(Student ⋈ Enroll))` returns `{Asha, Noor}`.
- **Division / “all” query:** if `Takes(student,course)` and `Required(course)`, `Takes ÷ Required` returns students who took every required course. With only DB required, Asha and Noor qualify; with DB and OS required, only Asha does.
- **Tuple vs domain calculus:** tuple variable `s` denotes a whole row, e.g. `{s.name | Student(s) ∧ s.dept='CS'}`. Domain variables range over individual attribute values, e.g. `{n | ∃i∃d(Student(i,n,d) ∧ d='CS')}`. Both are declarative; algebra lists operations.
- **Attribute closure trace:** relation `R(A,B,C,D)` with FDs `A→B`, `B→C`, `AC→D`. Start `A⁺={A}`; `A→B` gives `{A,B}`; then `B→C` gives `{A,B,C}`; `AC→D` now applies, yielding `{A,B,C,D}`. Thus A is a superkey; since it is a single attribute, it is minimal and a candidate key.

## 5.8 Transaction schedules and SQL semantics

- **Failure boundary:** before commit, a crash during a transfer must recover to the state before the transaction (undo incomplete effects). After commit, a durable commit must survive restart (redo logged committed changes if not yet on data pages). WAL requires relevant log records to be durable before dirty data pages; exact implementation/configuration matters.
- **Schedule anomalies (two sessions):**

| Phenomenon | Session 1 | Session 2 | Observation |
|---|---|---|---|
| Dirty read | `UPDATE account SET balance=50 WHERE id=1` (uncommitted) | `SELECT balance ...` sees 50 | Session 2 read a value that may be rolled back |
| Non-repeatable read | `SELECT balance` → 100 | `UPDATE ... SET balance=80; COMMIT` | Session 1 repeats same row query and sees 80 |
| Phantom | `SELECT * FROM student WHERE marks>80` returns 2 rows | inserts qualifying student; `COMMIT` | Session 1 repeats predicate and sees an additional row |

- Isolation levels constrain which anomalies can occur, but SQL engine implementations differ. PostgreSQL `READ COMMITTED` takes a new snapshot per statement; PostgreSQL `REPEATABLE READ` uses snapshot isolation and prevents phantom reads in its implementation; `SERIALIZABLE` adds checks to make committed executions equivalent to a serial order (transactions may need retry after serialization failure). Do not generalize these exact mechanics to every DBMS.
- **SQL-standard isolation matrix:** `READ UNCOMMITTED` permits dirty, non-repeatable and phantom reads; `READ COMMITTED` prevents dirty reads; `REPEATABLE READ` prevents dirty and non-repeatable reads but may allow phantoms; `SERIALIZABLE` prevents all three. An implementation may provide stronger behavior: PostgreSQL's `REPEATABLE READ` prevents phantoms, so label engine behavior separately from the standard minimum guarantees.
- **NULL/aggregate check:** for values `10, NULL, 20`, `COUNT(*)=3`, `COUNT(amount)=2`, `AVG(amount)=15`. `amount = NULL` is unknown; use `IS NULL`. `WHERE` removes rows before grouping; `HAVING` filters formed groups.
- **Dialect cue:** `CURRENT_DATE` and standard `EXTRACT` are broadly portable; date arithmetic and identity-column syntax differ. Label PostgreSQL/MySQL/etc. when using engine-specific syntax.

## 5.9 July 2026 paper practice

- **Q1/Q59:** atomicity is all-or-nothing recovery; durability concerns committed data after failure. WAL and rollback/redo support recovery, while a commit must be distinguished from a mid-transaction failure.
- **Q12:** the paper wording asks for the SQL-standard level where dirty and non-repeatable reads are prevented but phantoms may occur: `REPEATABLE READ`. PostgreSQL's level named `REPEATABLE READ` is stronger and prevents phantoms in its implementation; follow the question's stated phenomenon rather than assuming identical implementations.
- **Q24/Q74:** evaluate algebra in order: select qualifying rows, join on key, project requested attributes; projection removes duplicates in pure algebra. Compare with the declarative predicate view of calculus.
- **Q44:** a weak entity is drawn with a double rectangle in common Chen notation; its identifying relationship is a double diamond. It uses its owner's key plus a partial key for identification. Do not confuse this with an M:N associative table or EER specialization constraints.
- **Q58:** `ALTER TABLE Student ADD COLUMN email VARCHAR(120);` changes the table definition (schema). `UPDATE Student SET email='asha@example.org' WHERE student_id=7;` changes row values. `ALTER` is DDL; `UPDATE` is DML. Check NULL with `IS NULL`, and keep aggregate row filters (`WHERE`) separate from group filters (`HAVING`).
- Official final answer key is not cached locally; candidate responses are not used as correctness evidence.

## 5.10 Worked key, decomposition and query variants

### Multiple candidate keys by closure

Let `R(Student, Course, Instructor)` have FDs `(Student,Course)→Instructor` and `Instructor→Course`.

| Set tested | Closure trace | Result |
|---|---|---|
| `{Student,Course}` | add Instructor by first FD | all attributes; superkey |
| `{Student,Instructor}` | add Course by second FD | all attributes; superkey |
| `{Instructor}` | add Course only | not a key |
| `{Student}` | no FD applies | not a key |

Neither `Student` nor `Course` nor `Instructor` alone determines all attributes. Thus the two minimal superkeys, and only candidate keys, are `{Student,Course}` and `{Student,Instructor}`. All three attributes are prime because each occurs in at least one candidate key.

### 3NF but not BCNF, and decomposition checks

For the same relation and FDs, `Instructor→Course` violates BCNF: Instructor is not a superkey. It satisfies 3NF because Course is prime. This is a concrete case where the 3NF and BCNF answers differ.

Decompose on that violation into `IC(Instructor,Course)` and `SI(Student,Instructor)`.

- **Lossless:** the intersection is `{Instructor}`. Since `Instructor→Course`, the intersection determines all of `IC`; the binary lossless-join test therefore succeeds. Joining the projections cannot invent a student/instructor pairing because each Instructor has only one Course under the stated FD.
- **Dependency preservation:** `Instructor→Course` is enforceable inside `IC`. The other FD `(Student,Course)→Instructor` is not enforceable from either component alone: Course is not in `SI`, and Student is not in `IC`. So this BCNF decomposition is lossless but not dependency-preserving.
- A 3NF synthesis can retain a relation containing `(Student,Course,Instructor)` for the FD `(Student,Course)→Instructor`, plus `IC` for `Instructor→Course`; it preserves both dependencies and is lossless, though it does not remove the BCNF violation in the retained relation.

For any proposed binary decomposition `R→R1,R2`, first find the common attributes `X=R1∩R2`. The lossless test is `X→R1` or `X→R2` under the projected FDs. Losslessness and dependency preservation are separate properties; neither implies the other.

### Nested SQL: correlated, `IN`, and universal condition

Suppose `Enrollment(student_id, course_id, grade)` contains one row per student/course. Return CS students enrolled in any course with an A:

```sql
SELECT s.student_id, s.name
FROM Student AS s
WHERE s.department = 'CS'
  AND EXISTS (
    SELECT 1
    FROM Enrollment AS e
    WHERE e.student_id = s.student_id
      AND e.grade = 'A'
  );
```

The inner query is correlated: for each outer student it checks a matching enrollment. Equivalent `IN` form is possible when the subquery returns student IDs. `EXISTS` avoids duplicate student rows even if several courses have grade A.

To return students who took every required course, use double `NOT EXISTS`:

```sql
SELECT s.student_id
FROM Student AS s
WHERE NOT EXISTS (
  SELECT 1 FROM Required AS r
  WHERE NOT EXISTS (
    SELECT 1 FROM Enrollment AS e
    WHERE e.student_id = s.student_id
      AND e.course_id = r.course_id
  )
);
```

Read it inside out: there is no required course for which this student lacks an enrollment. If `Required` is empty, every student qualifies (vacuous truth), matching relational division. `NOT IN` can behave unexpectedly if its subquery contains NULL; `NOT EXISTS` makes the match condition explicit.

### Concurrent schedule: conflict and lost update

Initial `balance=100`. Two transactions each read 100 and subtract 10:

```text
T1: R(balance=100)       W(balance=90)
T2:        R(balance=100)       W(balance=90)
```

If both commit, final balance is 90, although two withdrawals should leave 80: one update was lost. The conflict graph has edges `T1→T2` from T1's read before T2's write and `T2→T1` from T2's read before T1's write; the cycle proves this schedule is not conflict-serializable. A row lock held through update/commit, serializable execution with retry, or an atomic statement such as `UPDATE Account SET balance = balance - 10 WHERE id=1` can prevent this particular lost-update pattern, depending on engine isolation and application handling. A transaction should also check affected-row count and enforce a nonnegative-balance condition where required.

## Syllabus check

- §1(e) is covered in §§5.1–5.9: DBMS architecture/independence, ACID/recovery, relational model, ER/EER, algebra/calculus, dependencies/normalization, SQL/CRUD and isolation concepts.

## Sources

- Painter-Wakefield, [A Practical Introduction to Databases](https://runestone.academy/ns/books/published/practical_db/index.html), release 0.1.2 (2023), CC BY-SA 4.0; [Database System Concepts author slides](https://www.db-book.com/slides-dir/).
- PostgreSQL docs: [SQL](https://www.postgresql.org/docs/current/sql.html), [transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [WAL](https://www.postgresql.org/docs/current/wal-intro.html).
- PostgreSQL [`ALTER TABLE`](https://www.postgresql.org/docs/current/sql-altertable.html) reference for schema-changing forms such as `ADD COLUMN`.
- Local syllabus §1(e), pp. 1–2; July paper Q1, Q12, Q24, Q44, Q58–59, Q74. See [C05 evidence](../final_notes_support/evidence/C05.md).
