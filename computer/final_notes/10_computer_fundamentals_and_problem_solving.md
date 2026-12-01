# 10. Computer Fundamentals and Problem-Solving Techniques

> **Syllabus focus:** computer evolution and components; processors, memory and storage; planning a program; algorithms, pseudocode, flowcharts, decision tables, structured design and debugging.

## 1. Computer system basics

- **Computer:** programmable electronic system that accepts input, processes data under stored instructions, produces output and stores results.
- Core characteristics: speed, repeatability, accuracy when inputs/program are correct, automation, storage and versatility.
- Limits: no independent judgment or guaranteed truth; output depends on data, program, sensors, power, security and human design.
- Input/output examples:
  - Input: keyboard, mouse, scanner, camera, microphone and sensors.
  - Output: display, printer, speakers and actuators.
  - Multifunction I/O interfaces can serve both directions.
- Types named in the syllabus:
  - **Microcomputer:** personal devices, workstations and embedded systems.
  - **Minicomputer:** historical midrange/multiuser class; present roles are often served by servers.
  - **Mainframe:** high-volume, reliable transaction/I-O service for many users.
  - **Supercomputer:** very high parallel numerical throughput.
- Block view:

```mermaid
flowchart LR
  I[Input devices] --> U[Input / I-O interface]
  U --> C[CPU: Control + ALU + registers]
  M[(Primary memory)] <--> C
  C --> O[Output / I-O interface] --> D[Output devices]
  S[(Secondary storage)] <--> U
```

- Plain-text block: Input/peripherals ↔ I/O interface ↔ CPU (control + ALU + registers) ↔ primary memory; secondary storage retains programs/data without power.
- **Instruction set** = operations the processor can execute; registers are small, fast CPU storage locations; processor speed depends on more than clock frequency alone.
- Processor examples: general-purpose CPU:
  - many-core GPU for parallel data operations
  - microcontroller integrating CPU, memory and I/O for embedded control. Core count/architecture and workload affect performance.

## 2. Computer generations (conventional classification)

| Generation | Dominant hardware idea | Typical association |
|---|---|---|
| First | Vacuum tubes | Large, hot, high-power early electronic machines |
| Second | Transistors | Smaller and more reliable than tube systems |
| Third | Integrated circuits | More compact, higher integration, operating systems/multiprogramming expand |
| Fourth | Microprocessors / VLSI | Personal computers and embedded devices |
| Fifth* | AI-oriented, massively parallel and advanced processing | Textbook label varies; not a universally agreed hardware boundary |

- Generations are a teaching scheme; technology eras overlap.

## 3. Memory and storage

- **Memory hierarchy:** registers → cache → main memory → secondary storage; moving downward usually increases capacity and access latency while reducing cost per bit.
- **RAM:** volatile read/write working memory; data normally lost when power is removed.
- **ROM:**
  - non-volatile memory used for fixed/firmware data
  - ordinary ROM is read during normal operation and retains contents without power. Programmable variants include:
  - PROM is programmed once.
  - EPROM is erased by ultraviolet exposure and reprogrammed.
  - EEPROM is electrically erasable/reprogrammable; flash is a block-erasable EEPROM technology.
- **Cache:** small, fast memory holding likely reused instructions/data; locality helps reduce average access time.
- Main-memory organization: addressed locations store bytes/words; address width, word width and access time describe different properties.
  - `k` address bits select `2ᵏ` locations.
  - If each location contains `w` bits, capacity = `w·2ᵏ` bits.
  - Example: 16 address lines with 8-bit locations → `2¹⁶ × 1 byte = 65,536 bytes = 64 KiB`.
- Storage comparison:

| Medium | Technology | Volatile? | Typical property |
|---|---|---|---|
| Magnetic tape | Magnetic, sequential access | No | Low cost/archive; slow random access |
| Hard disk | Magnetic rotating platters | No | Large capacity; mechanical latency |
| Optical disc | Laser reads/writes optical media | No | Removable distribution/archive; capacity varies |
| SSD / flash | Non-volatile semiconductor cells | No | Fast access, no moving parts; write/erase endurance is finite |
| USB flash drive | Removable flash storage | No | Portable; protect against loss, malware and wear |

- Typical PC specification list: processor model/architecture and core count, clock/cache, installed RAM and type, storage capacity/type, graphics, display, operating system, ports/networking and battery or power requirements.
  - Compare each against workload:
  - no one number describes the whole computer.

## 4. Processor speed and performance

- Clock rate = cycles/second (Hz); one cycle is not necessarily one completed instruction.
- Useful idealized relation:

\[
\text{CPU time} = \frac{\text{instruction count} \times \text{average CPI}}{\text{clock rate}}
\]

- Example: `2×10⁹` instructions, CPI `1.5`, clock `3×10⁹ Hz` → CPU time ≈ `1 s` (ignores memory stalls/other system time unless included in CPI/model).
- Performance also depends on instruction count, CPI, parallelism, memory/I-O waits, workload and software; GHz alone is not a complete ranking.

## 5. Planning a computer program

- Problem-solving sequence: define input/output and constraints → decompose → choose algorithm/data representation → trace/test → implement → debug → document/maintain.
- **Algorithm:** finite, ordered, unambiguous steps that transform valid input to output and terminate for the specified domain.
- **Pseudocode:** language-neutral structured description; state initial values, conditions, loops and outputs.
- **Flowchart symbols:** oval = start/end; parallelogram = I/O; rectangle = process; diamond = decision; arrows = control flow; connector avoids long crossing lines.
- **Decision table:** rows/columns list condition combinations and corresponding actions; useful when many business rules interact.
- **Structured programming:** sequence, selection and iteration, using limited, clear entry/exit structure; functions/modules make reasoning and testing easier.
- **Top-down design:** refine a whole task into subproblems/modules. **Bottom-up:** build/test low-level reusable components first, then integrate. They can be combined.
- Worked algorithm — pass rule:

```text
INPUT score
IF score < 0 OR score > 100 THEN
    OUTPUT "Invalid score"
ELSE IF score >= 40 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Review"
END IF
```

- Trace: `score=39` → valid, `<40` → Review; `score=40` → valid, `≥40` → Pass; `score=101` → Invalid score.
- Equivalent decision table (`—` = condition not needed):

| Rule | Score in 0–100? | Score ≥ 40? | Action |
|---|---|---|---|
| R1 | No | — | Invalid score |
| R2 | Yes | Yes | Pass |
| R3 | Yes | No | Review |

- Equivalent flow:

```mermaid
flowchart TD
  A([Start]) --> B[/Read score/]
  B --> C{0 ≤ score ≤ 100?}
  C -- No --> X[/Invalid score/]
  C -- Yes --> D{score ≥ 40?}
  D -- Yes --> E[/Pass/]
  D -- No --> F[/Review/]
  X --> Z([End])
  E --> Z
  F --> Z
```

- Text fallback: Start → read score → validate 0–100 → invalid message if false → else test ≥40 → Pass/Review → End.

## 6. Errors, debugging and documentation

- **Syntax error:** violates language grammar; detected by parser/compiler.
- **Runtime error:** arises during execution (e.g., invalid file access or division by zero in languages that trap it).
- **Logic error:** program runs but produces wrong result; use tracing, test cases, assertions and boundary checks.
- **Debugging:** reproduce → isolate → inspect state/trace → identify cause → fix → regression-test; changing code without retesting can introduce another defect.
- Test normal, boundary, invalid and exceptional inputs; retain the failing case as a regression test.
- Documentation:
  - Comments/docstrings explain intent and interfaces.
  - User documentation explains operation.
  - Technical documentation records design, data and maintenance.
  - Update docs when behavior changes.

## Exam quick checks

- RAM is volatile; ROM/PROM/EPROM/EEPROM and storage technologies have different write/erase properties.
- `2¹⁰ = 1024`; distinguish byte (`8 bits`) from bit; use KiB/MiB where binary capacity is intended.
- Sequence/selection/iteration are the core structured-control forms.
- Test boundaries `39` and `40` for a pass threshold of 40; test invalid range separately.
- **PYQ cue:** memory-based index reports one Fundamentals introduction item and three Memory items. No count is a full exam blueprint.

## Syllabus check

- [x] Computer definition, traits, limitations, generations/types and block system
- [x] I/O, instruction-set/register/processor-speed concepts
- [x] RAM/ROM variants/cache and named secondary-storage media
- [x] Problem planning, algorithms, pseudocode, flowchart and decision table
- [x] Structured, top-down and bottom-up approaches
- [x] Debugging, programming errors and documentation

## Sources

- [HPBOSE Class XI Computer Science syllabus](https://hpbose.org/Admin/Upload/Syll.CS.11.17.05.2024.pdf) — official school-level source for fundamentals and supporting context.
- [OpenStax, Introduction to Computer Science: Computer Systems Organization](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization) — open overview of hardware/software organization.
- [HPU M.Sc. Data Science & AI syllabus](https://hpuniv.ac.in/upload/syllabus/6221b54ab1ea6MasterofScienceM.Sc.inDataScience.pdf) — local advanced course comparator that includes algorithms/program planning; not an HPRCA requirement.
- [HPRCA Computer Teacher 2026 memory-based topic index](https://aipyqs.in/exams/hp-exams/computer-teacher/pyq) — one non-official paper index.
