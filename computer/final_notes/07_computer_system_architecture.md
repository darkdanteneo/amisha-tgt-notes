# 07. Computer System Architecture

> **Syllabus focus:** digital logic, Boolean simplification, combinational/sequential circuits, number systems, register-transfer/micro-operations, stored-program organization, CPU and I/O.

## 1. Digital logic and Boolean algebra

- A **digital computer** stores/processes information as discrete symbols (usually binary 0/1); Boolean variables and logic circuits implement those operations.
- A **bit** is 0 or 1; Boolean variables model two-valued logic.
- Gate truth tables (1 = true/high):

| A | B | AND `AB` | OR `A+B` | XOR `A⊕B` | NAND | NOR |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

- `NOT A = Ā`; NAND = `¬(AB)`; NOR = `¬(A+B)`.
- NAND and NOR are **universal gates**: either alone can construct NOT, AND and OR.
- Boolean identities:
  - Identity: `A+0=A`, `A·1=A`; null: `A+1=1`, `A·0=0`.
  - Idempotent: `A+A=A`, `AA=A`; complement: `A+Ā=1`, `AĀ=0`.
  - De Morgan: `¬(A+B)=ĀB̄`; `¬(AB)=Ā+B̄`.
  - Absorption: `A+AB=A`; `A(A+B)=A`.
- **Karnaugh map (K-map) simplification:** a visual method for combining truth-table entries to simplify a Boolean expression.
  - place truth-table 1s in Gray-code order
  - combine adjacent groups of `1,2,4,8,…` cells, using the largest groups and wraparound edges. Each group removes variables that change.

| `A\B` | `B=0` | `B=1` |
|---|---:|---:|
| `A=0` | 0 | 1 |
| `A=1` | 0 | 1 |

- Here `F(A,B)=Σm(1,3)=B`; `A` changes within the group and drops out.

### Four-variable K-map worked check

For `F(A,B,C,D)=Σm(0,2,5,7,8,10,13,15)`, place minterms in Gray order (`00,01,11,10`) on both axes:

| `AB \\ CD` | `00` | `01` | `11` | `10` |
|---|---:|---:|---:|---:|
| `00` | 1 | 0 | 0 | 1 |
| `01` | 0 | 1 | 1 | 0 |
| `11` | 0 | 1 | 1 | 0 |
| `10` | 1 | 0 | 0 | 1 |

- The four corner cells are adjacent through both map edges: `A` and `C` vary, leaving `B'D'`.
- The central 2×2 block has `B=1,D=1`, leaving `BD`.
- Therefore `F=B'D'+BD` (XNOR of `B` and `D`), which is 1 exactly when `B=D`.

## 2. Combinational and sequential circuits

- **Combinational output** depends only on current inputs; **sequential output** also depends on stored state/clock.
- Half adder: `Sum=A⊕B`; `Carry=AB`.
- Full adder: `Sum=A⊕B⊕Cin`; `Cout=AB + Cin(A⊕B)`.
- Full-adder block view (the internal implementation may use XOR/AND/OR gates):

```mermaid
flowchart LR
  A[A] --> FA[Full adder]
  B[B] --> FA
  C[Carry-in] --> FA
  FA --> S[Sum]
  FA --> O[Carry-out]
```

- **Multiplexer (MUX):** selects one of `2ⁿ` input lines using `n` select bits; e.g. 4-to-1 MUX has 4 data inputs and 2 selects.
- **Decoder:** maps an `n`-bit code to at most `2ⁿ` distinct output lines; useful for address/instruction selection.
- **Flip-flops** store one bit, usually triggered by a clock edge:

| Flip-flop | Characteristic behavior (on active clock) | Common use |
|---|---|---|
| SR | `S=1,R=0` set; `S=0,R=1` reset; `S=R=0` hold; `S=R=1` forbidden/invalid in basic NOR form | simple storage/control |
| D | `Q(next)=D` | register bit |
| JK | `00` hold, `01` reset, `10` set, `11` toggle | counters/control |
| T | `T=0` hold; `T=1` toggle | binary counter |

- `n` flip-flops form an `n`-bit register; a counter sequences through states (mod-`2ⁿ` for an `n`-bit binary counter).
- Integrated circuits combine gates/storage; SSI/MSI/LSI/VLSI describe increasing integration scale (labels are approximate and era-dependent).

## 3. Number systems and representation

- Positional value: `(dₖ…d₀)ᵦ = Σ dᵢbⁱ`, where radix `b` and digits satisfy `0 ≤ dᵢ < b`.
- Radices: binary 2, octal 8, decimal 10, hexadecimal 16 (`A–F` = 10–15).
- Convert base-`b` integer to decimal by place values; convert decimal integer to base `b` by repeated division and reading remainders upward.
- Example: `101101₂ = 1·32+0·16+1·8+1·4+0·2+1 = 45₁₀`.
- Example: `45₁₀ → 101101₂` (remainders from repeated ÷2); group binary digits in threes for octal (`101 101₂=55₈`) and fours for hex (`0010 1101₂=2D₁₆`).
- Binary arithmetic example: `1011₂ + 0110₂ = 10001₂` (`11+6=17`).
- **Unsigned `n`-bit range:** `0…2ⁿ−1`. Two’s-complement signed range: `−2ⁿ⁻¹…2ⁿ⁻¹−1`; negate by invert bits + 1.

### HPU depth context: fixed/floating-point and text representation

> These are included in the HPU B.Sc. Computer Science comparator; the HPRCA number-system clause itself requires base conversion.

- **Fixed-point:**
  - the binary-point position is fixed. With 4 fractional bits, stored bits `10100110` mean `1010.0110₂`
  - range and precision depend on the chosen integer/fraction widths.
- **Floating-point:**
  - stores sign, exponent and significand/fraction
  - the exponent scales the point. A normalized binary value is `(-1)^s × 1.f × 2^(e−bias)`.
    - It offers wider range than same-width fixed-point but finite significand precision causes rounding. IEEE binary32 uses `1 sign | 8 exponent | 23 fraction` bits.
- **Text/character encoding:**
  - a character set assigns characters numeric codes
  - an encoding maps those codes to bytes/code units. ASCII is a 7-bit set (`A = 0x41`)
  - Unicode assigns code points (also `A = U+0041`) and UTF-8/UTF-16/UTF-32 encode them. UTF-8 preserves ASCII byte values for the first 128 code points.

## 4. Register transfer and micro-operations

- **Register-transfer language (RTL)** expresses data movement and operation in a clock step.
  - `R2 ← R1`: copy register `R1` to `R2`.
  - `DR ← M[AR]`: read memory word at address register `AR` into data register `DR`.
  - `M[AR] ← DR`: write `DR` to memory at `AR`.
- Common CPU registers: `PC` (next instruction address), `IR` (current instruction), `AR/MAR` (address), `DR/MDR` (memory data), accumulator/general registers, status/flag register.
- **Memory unit:**
  - addressable locations store instructions/data
  - address lines select a location and data lines carry the word. `MAR` holds the address
  - `MDR` holds data read/written. With `k` address bits and `w` data bits per word, capacity is `2ᵏ × w` bits.
- **Associative/content-addressable memory (CAM; 2026 paper Q82):**
  - search by stored content rather than by supplied address
  - hardware compares the search argument against words in parallel for a fast lookup.
    - In the classic registers, the **argument register** holds the search pattern, the **key register** is a bit mask (`1` = compare that bit, `0` = ignore it), and the **match register** flags matching words
  - a selector returns a match. Example: `argument=10110`, `key=11100` compares the first three bits only. CAMs support fast tag lookup, such as in associative caches/TLBs.
- **ALU** = arithmetic-logic unit; it performs selected arithmetic/logic operations on register operands.
- **Bus:** shared set of lines carrying address, data or control; selection logic decides which source can drive it at a time.
- Micro-operation classes:
  - Arithmetic: `R3←R1+R2`, increment, decrement.
  - Logic: `R3←R1∧R2`, OR, XOR, complement.
  - Shift: logical shift fills vacated bit with 0; arithmetic right shift preserves sign bit; rotate recirculates shifted-out bits.

## 5. Stored-program organization and instruction cycle

- **Stored-program principle:** instructions and data are represented in memory; CPU fetches and executes instructions.
- High-level cycle:

```mermaid
flowchart LR
  F[Fetch instruction] --> D[Decode opcode/addressing] --> E[Fetch operands / execute] --> W[Write result / update flags]
  W --> F
  E --> I{Interrupt pending?}
  I -- yes --> S[Save state; service interrupt; return]
  S --> F
```

- Plain-text cycle: `PC → memory → IR → decode → operand/execute → result/flags → next PC`; a pending enabled interrupt may save state and branch to a service routine.
- Basic fetch sequence example: `AR←PC`; `IR←M[AR]`; `PC←PC+1`; decode `IR`; obtain operand; execute; store result.
- **Instruction code** contains opcode + operand/address fields. Instruction formats may be zero-, one-, two- or three-address; fields depend on ISA.
- **Addressing modes:**
  - immediate (constant in instruction), direct (address supplied), indirect (address field points to address), register, register-indirect, indexed/base+offset, relative (`PC+offset`)
  - exact names depend on architecture.

Worked comparison: with `PC=200`, displacement `+12`, `R2=1000`, and `M[1012]=44`, immediate `#12` means operand 12; direct address `1012` means read `M[1012]=44`; register-indirect `(R2)` means read `M[1000]`; base+offset `12(R2)` means read `M[1012]`; PC-relative `12(PC)` uses the architecture's defined PC point (often the already advanced PC), so identify that convention first. Indirect addressing uses the address field to locate a pointer, then reads the operand at that pointer.
- **Memory-reference instructions** access an operand in memory:
  - non-memory-reference operations work on CPU state. I/O instructions exchange data/control with peripheral interfaces.
- **Timing/control unit** sequences register transfers and enables the selected operation; hardwired or microprogrammed control are common implementation choices.

### 5.1 General-register organization

- A register file contains general registers `R0…Rn−1`:
  - selection logic chooses source register(s), an ALU performs the selected operation, and the result is written to a destination register.
- An illustrative 2-read/1-write datapath:

```mermaid
flowchart LR
  RF[Register file R0...Rn-1] -->|SELA| A[Source bus A]
  RF -->|SELB| B[Source bus B]
  A --> ALU[ALU / shift unit]
  B --> ALU
  ALU -->|result bus| RF
  CTRL[Control: SELA, SELB, operation, SELD] --> RF
  CTRL --> ALU
```

- Example control step `R3 ← R1 + R2`: select `R1`/`R2` as ALU inputs, set operation to ADD, then select `R3` for write-back; exact signal names/ports vary by design.

### Multi-cycle instruction datapath trace

Assume a simple CPU and instruction `ADD R3, [R1+8]` (add a memory operand to `R3`). Exact register names and cycle boundaries vary by ISA; this trace exposes the transfers:

| Step | Register transfers / action |
|---|---|
| Fetch 1 | `MAR ← PC` |
| Fetch 2 | `MDR ← M[MAR]`; `PC ← PC+1` |
| Fetch 3 | `IR ← MDR` |
| Decode | Decode opcode and fields; preserve `R1` and `R3` as source values |
| Address | `MAR ← R1 + 8` (base plus displacement) |
| Operand read | `MDR ← M[MAR]` |
| Execute | `Y ← R3`; `Z ← Y + MDR` (temporary ALU result) |
| Write-back | `R3 ← Z`; update arithmetic flags if this ISA specifies them |

If `PC=400`, `R1=1000`, `R3=7`, and `M[1008]=5`, effective address is 1008 and write-back sets `R3=12`; fetch advanced `PC` to 401. A design with a different memory latency inserts wait cycles before read data is available. Do not treat these table rows as universal clock cycles unless the question defines each row as one cycle.

### 5.2 Stack organization and PUSH/POP

- A **stack** is last in, first out (LIFO): the newest item is removed first. The **stack pointer (SP)** identifies its top. A CPU may use a small register stack or a stack in memory.
- Example, **downward-growing memory stack with SP pointing to the top**:
  - `PUSH X: SP ← SP−1; M[SP] ← X`.
  - `POP D: D ← M[SP]; SP ← SP+1`.
  - If the convention is upward-growing or SP points to the next free slot, adapt the update order.

```text
Higher addresses
   older items
SP → newest item (top)
   free space
Lower addresses  ← PUSH grows this way
```

- Tracing example: start with `SP=1000`; `PUSH A` stores at 999 and sets `SP=999`; `POP R0` loads from 999 and restores `SP=1000`.

## 6. Input/output organization

- Peripheral interface typically exposes data, status and control registers; it handles device-specific timing and signaling.
- **Asynchronous transfer** occurs without a shared fixed clock:
  - Strobe: a control pulse indicates valid data; source/receiver timing assumptions can cause loss.
  - Handshake: request/acknowledge signals coordinate transfer; more robust but uses extra control steps.
- CPU–device transfer methods:

| Method | Who moves data? | CPU role | Best fit / trade-off |
|---|---|---|---|
| Programmed/polling I/O | CPU | repeatedly checks ready flag | simple; wastes CPU time while waiting |
| Interrupt-driven I/O | CPU on request | device interrupts when ready | less polling; context/interrupt overhead |
| Direct memory access (DMA) | DMA controller | sets up block transfer and handles completion | efficient large transfers; needs bus arbitration |

**DMA vs interrupt trace:** for an input block, CPU programs DMA with device, starting memory address, direction and transfer count; DMA requests the bus and transfers data between device and memory, updating address/count; on completion (or configured error) it raises an interrupt; CPU saves context, handles status, acknowledges, then returns. The interrupt reports completion; the CPU does not copy each byte. In interrupt-driven programmed I/O, the CPU moves data in the handler.

- **Priority interrupt:** when several requests occur, arbitration selects the highest priority; masking, priority encoder or daisy chain are common mechanisms.
- **Serial communication:**
  - bits sent sequentially over one/few lines
  - can be synchronous (shared timing) or asynchronous (start/stop framing). Parallel sends multiple bits at once but uses more wires and can face skew.

## 7. Cache, load and associative-memory practice

- A **representative** multicore cache layout has private L1 instruction and data caches per core, often a private L2, and a shared last-level cache (LLC). Actual products vary: some share L2, some have separate/shared LLC slices. Cache copies are transparent to the instruction-set programmer, while coherence keeps shared-memory observations consistent.
- If a problem states latency in nanoseconds and clock rate in GHz, convert carefully: `1 GHz = 1 cycle/ns`; thus `10 ns × 1 GHz = 10 cycles`. If it asks for *additional* access time over a baseline, subtract baseline only when the wording defines that baseline. Never silently reconcile contradictory given values.
- Illustrative multicycle `LOAD R1, 12(R2)` with initial `PC=400`, `R2=1000`: fetch instruction from `M[400]` into IR and advance `PC=401`; decode base+offset; calculate `EA=1000+12=1012`; read `M[1012]` into MDR; write MDR to `R1`. If `M[1012]=73`, final `R1=73`. A memory fault before write-back leaves `R1` unchanged in this simple trace.
- **CAM/key-mask trace:** argument `10110`, key `11100` means compare only first three bit positions. Stored word `10101` matches those selected bits; `10001` does not. A zero mask bit is “don't compare,” not a required zero.

- **Syllabus check:** gates/Boolean/K-maps, combinational and sequential circuits, ICs, decoders/MUXes, registers/counters/memory, base conversion, register transfer/micro-operations and CPU/I-O are covered above.

**July 2026 paper practice (Q21, Q28, Q66, Q82).** Q21 states DRAM access time `60 ns`, processor clock period `10 ns`, and CPU frequency `1 GHz`; period and frequency conflict (`10 ns` implies `100 MHz`; `1 GHz` implies `1 ns`). Access time divided by stated period gives `60/10=6` cycles (option C); using stated frequency gives `60/1=60` cycles (option D). Neither yields candidate-marked A (10 cycles) from the listed data without an unstated adjustment. Keep both interpretations visible; candidate selections are not an official key. Hand-trace the load above and sketch private split L1/shared LLC as one possible organization.

**Recall:** What does the CAM key register mask? Why can cache levels differ across processors? **Scenario:** A load from `R2+offset` faults: which register should not yet receive the fetched value?

**Sources:** [OpenStax §5.1](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization); [Nand2Tetris](https://www.nand2tetris.org/); local syllabus 1(g); evidence [C07](../final_notes_support/evidence/C07.md).
## Exam quick checks

- `k` address lines select `2ᵏ` distinct addresses; memory with `2ᵏ` words of `n` bits stores `n·2ᵏ` bits.
- `4:1 MUX` has 2 select lines; `3-to-8 decoder` has 3 input lines and up to 8 outputs.
- Flip-flop = state element; combinational logic has no memory of prior input.
- DMA moves blocks with much less CPU data-copy work than programmed I/O.
