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

- Plain-text block: Input/peripherals ↔ input/output (I/O) interface ↔ central processing unit (CPU: control unit + arithmetic logic unit (ALU) + registers) ↔ primary memory. Secondary storage retains programs/data without power.
- **Instruction set** = operations the processor can execute; registers are small, fast CPU storage locations; processor speed depends on more than clock frequency alone.
- **System software** manages hardware/resources and supports programs (OS, drivers, language tools); **application software** performs user tasks (browser, word processor, school attendance app). Utility tools support maintenance/security; classifications can overlap by packaging/context.
- Processor examples: general-purpose CPU:
  - many-core graphics processing unit (GPU) for parallel data operations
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
- **ROM as a combinational lookup (paper Q61):** model a fixed ROM's address lines as inputs and its stored word as output. The read result is a fixed function of the **current address**; with the same address, the same data appears regardless of earlier addresses, and no clock/state history is needed for this read. This is the combinational-circuit interpretation in the question. A clocked register or state element whose output depends on prior state is sequential. The classification describes the ROM's read behavior as a truth-table/lookup circuit; it does not claim every physical memory cell is a flip-flop.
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

$$
\text{CPU time} = \frac{\text{instruction count} \times \text{average CPI}}{\text{clock rate}}
$$

- CPI means average clock cycles per instruction. Example: `2×10⁹` instructions, CPI `1.5`, clock `3×10⁹ Hz` → CPU time ≈ `1 s` (ignores memory stalls/other system time unless included in CPI/model).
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

## 7. PC specification and end-to-end problem design

- Read a PC specification as a set of related facts: processor model/architecture and core count; clock frequency; cache; instruction-set compatibility; register/word width where listed; RAM capacity/type; storage type/capacity; graphics; operating system and I/O. Clock rate is cycles/s, not instructions/s; instruction set lists supported operations/addressing conventions; registers hold current operands, addresses and state.
- **Worked storage/capacity check:** a memory with 16 address lines and 8 bits per location has `2^16 × 8 = 524,288 bits = 65,536 bytes = 64 KiB`. This describes capacity, not access speed or storage technology.
- **End-to-end example — class average:**
  1. Requirements: input 0–100 marks for each learner; output each learner's mean and class mean; reject missing/out-of-range marks; preserve original scores.
  2. Algorithm: validate → sum marks per learner → divide by count → aggregate class → display/export.
  3. Pseudocode: `FOR each learner: IF any score invalid THEN report error ELSE mean=sum(scores)/count; OUTPUT learner,mean`.
  4. Structure: top-down decomposition into input, validation, calculation, report; bottom-up reuse of tested `valid_score()` and `mean()` functions.
  5. Test: 0 and 100 accepted, −1 and 101 rejected; single learner; empty class; missing score. For an empty class, report “no average available” and do not divide by zero. Check a known case `(80, 100) → 90`.
  6. Document input range, missing-value policy, formula and output fields.
- Cache quick link: see [Chapter 07 cache/timing practice](07_computer_system_architecture.md#7-cache-load-and-associative-memory-practice) for miss assumptions, latency units, multicycle loads and the Q21 ambiguity.

- **Syllabus check:** evolution/types, computer blocks, system/application software, processor/specification terms, memory/storage, algorithms, pseudocode, flowcharts, decision tables, structured/top-down/bottom-up design, testing, debugging and documentation are covered above.

**July 2026 paper practice (Q4, Q45, Q61; Q21/Q66 cross-reference).** Identify the CPU, clock, registers/ISA and memory/storage facts in a sample PC specification; explain why GHz alone cannot rank two systems. For Q61, treat a fixed ROM as a current-address-to-output lookup: no previous state or clock determines the read result. Classify SSD/flash/tape by access and volatility, and trace the 64 KiB example. For cache timing, use C07 and preserve the conflicting Q21 values for review.

**Recall:** Distinguish processor clock from instruction completion rate. What is the edge case for an empty class? **Scenario:** Specify input, output, validation, test and documentation for class averages.

**Sources:** [OpenStax §5.1](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization); [OpenStax §3.2](https://openstax.org/books/introduction-computer-science/pages/3-2-algorithm-design-and-discovery); local syllabus 1(j); evidence [C10](../final_notes_support/evidence/C10.md).
## Exam quick checks

- RAM is volatile; ROM/PROM/EPROM/EEPROM and storage technologies have different write/erase properties.
- `2¹⁰ = 1024`; distinguish byte (`8 bits`) from bit; use KiB/MiB where binary capacity is intended.
- Sequence/selection/iteration are the core structured-control forms.
- Test boundaries `39` and `40` for a pass threshold of 40; test invalid range separately.

## Worked problem-solving and size comparison

A program must accept a student's mark and report Pass for 40–100 and Fail for 0–39. Values outside 0–100 are invalid. For a decision table, the cases are `mark < 0 or mark > 100 → Invalid`, `0 ≤ mark < 40 → Fail`, and `40 ≤ mark ≤ 100 → Pass`. Test −1, 0, 39, 40, 100 and 101. In a flowchart, read the mark, test the valid range first, then test the pass threshold, print the result and stop. This order prevents 101 being accepted as Pass.

A 32 GiB drive contains `32 × 2^30 = 34,359,738,368` bytes by the binary definition. A 32 GB advertised drive uses `32 × 10^9` bytes under decimal units. Both values describe capacity, and neither is a guarantee of free space. For an uncompressed 4 MiB file, an ideal 8 Mbit/s connection has a lower-bound transfer time of `(4 × 2^20 × 8)/(8 × 10^6) ≈ 4.19 s`; protocol overhead and throughput variations increase real time.

Clock rate alone is insufficient to rank processors: architecture, work per cycle, core count, memory behavior and workload matter. Similarly, SSD versus HDD comparison must name the workload and distinguish latency, throughput, endurance and cost per capacity.
