# 4. Operating Systems

> Syllabus anchor: functions/types; multiprocessing, multitasking, multiprogramming, time-sharing and distributed systems; PCB/process; CPU scheduling; deadlocks; address binding, swapping, allocation, paging, segmentation and virtual memory.

## 4.1 Role, functions and types

- **Operating system (OS):** system software that manages hardware/resources and provides services/interface for application programs and users.
- **Main functions:** process/CPU management, memory allocation/protection, file and device/I/O management, secondary storage, security/access control, error handling, networking and user interface.
- **Types / operating modes:**
  - **Batch:** jobs run in batches with little/no interaction while executing.
  - **Multiprogramming:** keep multiple jobs in memory; switch CPU when one waits for I/O to improve CPU use.
  - **Multitasking:** rapid scheduling/interleaving creates responsive concurrent tasks for a user.
  - **Time-sharing:** interactive multiuser extension; each ready process receives a time slice.
  - **Multiprocessing:** two or more processors/cores execute tasks in parallel.
  - **Distributed OS/system:** networked computers coordinate and present shared services/resources; no single shared physical memory is implied.
  - **Real-time OS:** correctness includes meeting timing constraints; hard vs soft deadline consequences differ.
- **Exam distinction:**
  - multiprogramming is primarily utilization
  - multitasking/time-sharing are responsiveness and interactivity
  - multiprocessing is hardware parallelism
  - distributed computing spans machines.

## 4.2 Process and Process Control Block

- **Program:** passive stored instructions. **Process:** executing instance with state, memory and resources.
- Typical states: new → ready → running → waiting/blocked → ready → terminated.
  - Preemption: running → ready.
  - I/O request: running → waiting.
  - I/O completion: waiting → ready.
- **PCB (Process Control Block) stores:** PID/state, program counter, CPU registers, scheduling priority/queue links, memory-management data, accounting information, open files and I/O status.
- **Context switch:** save outgoing process state in its PCB, choose another ready process, restore its state; overhead does no user-process work.

```mermaid
stateDiagram-v2
  [*] --> New
  New --> Ready: admitted
  Ready --> Running: dispatch
  Running --> Ready: preempt / time slice
  Running --> Waiting: I/O or event wait
  Waiting --> Ready: event completes
  Running --> Terminated: exit
  Terminated --> [*]
```

```text
New → Ready ⇄ Running → Terminated
           ↑    ↓
           └── Waiting (I/O/event) ──┘
```

## 4.3 CPU scheduling

- **Scheduler goal:** select a ready process; a dispatcher performs the context switch and transfers the CPU.
- **Criteria:** CPU utilization and throughput (maximize); turnaround, waiting and response time (minimize); fairness/starvation control.
- **Definitions:**
  - `Turnaround = completion time − arrival time`.
  - `Waiting = turnaround − CPU burst time` (single-burst model).
  - `Response = first CPU start − arrival time`.
- **Algorithms:**

| Policy | Selects | Preemptive? | Strength / risk |
|---|---|---|---|
| FCFS | Earliest arrival | No | Simple/fair arrival order; convoy effect |
| SJF | Shortest next CPU burst | No | Minimum average wait when burst lengths known; long jobs may starve |
| SRTF | Shortest remaining time | Yes | Preemptive SJF; needs burst estimate; may starve long work |
| Priority | Highest priority | Either | Supports importance; low priority can starve; aging helps |
| Round Robin | Circular ready queue, quantum `q` | Yes | Responsive/fair; tiny `q` causes high context-switch overhead |
- **Example (FCFS):** all arrive at 0; bursts P1=5, P2=3, P3=1.
  - Gantt: `0 | P1 | 5 | P2 | 8 | P3 | 9`.
  - Waiting times = `0, 5, 8`; average = `13/3 = 4.33` time units.
  - Turnaround times = `5, 8, 9`; average = `22/3 = 7.33`.
- On the same set, non-preemptive SJF runs P3→P2→P1: `0|P3|1|P2|4|P1|9`:
  - waits `0,1,4`, average `5/3 = 1.67`. It minimizes mean wait for this known-burst case, but an unknown long job can wait indefinitely.
- Timeline sketches:

```text
FCFS: |   P1   | P2 | P3 |
time: 0        5    8    9
SJF:  |P3| P2  |   P1   |
time: 0  1    4        9
```
- With arrivals, don't schedule a process before its arrival. A tie-breaking rule must be stated when choices tie.

## 4.4 Deadlocks

- **Deadlock:** a set of processes wait forever for resources/events that only members of the set can cause.
- **Four necessary Coffman conditions** (all must hold simultaneously):
  1. **Mutual exclusion:** a resource is non-shareable.
  2. **Hold and wait:** process holds resource(s) while requesting more.
  3. **No preemption:** resources are released voluntarily.
  4. **Circular wait:** circular chain of processes each waiting for next-held resource.
- **Handling approaches:**
  - **Prevention:** structurally break at least one necessary condition (e.g., impose a total resource order to prevent cycles).
  - **Avoidance:** grant request only if allocation leaves system in a **safe state**; requires maximum-claim information. Banker's algorithm is classic.
  - **Detection and recovery:** allow deadlock, detect it, then preempt, roll back or terminate selected process(es).
    - **One instance per resource type:** a cycle in the wait-for graph is necessary and sufficient for deadlock.
    - **Multiple instances:**
      - a cycle in a resource-allocation graph alone is not sufficient
      - use `Available`, `Allocation` and `Request`. Set `Work=Available`
      - mark zero-allocation processes finishable
      - repeatedly finish an unfinished process with `Request ≤ Work`, then add its allocation to `Work`. Remaining unfinished processes are deadlocked.
  - **Ignore:** acceptable only when system assumptions make handling cost exceed expected harm; not the same as prevention.
- **Safe vs unsafe:**
  - safe means a sequence exists in which every process can finish with currently available plus released resources
  - unsafe means no such guarantee, not necessarily already deadlocked.
- **Banker's safety check:**
  - `Need = Max − Allocation`
  - repeatedly find unfinished process with `Need ≤ Available`, assume it finishes, then add its Allocation to Available. If all can finish, state is safe.
- **Small safety example:**
  - Available `(A,B)=(1,1)`
  - P1 needs `(1,0)` and holds `(1,1)`
  - P2 needs `(0,1)` and holds `(1,0)`. P1 can finish first → Available `(2,2)` → P2 can finish: safe sequence `P1,P2`.

## 4.5 Memory management and address translation

- **Address binding:** map program addresses to physical memory at compile time (fixed location), load time (relocatable), or execution/run time (dynamic hardware translation).
- **Swapping:** move a process image between memory and backing store to free RAM; transfer time is costly.
- **Contiguous allocation:** each process gets one contiguous region; fixed partitions can waste internal space; variable partitions can create external holes.
  - First-fit, best-fit and worst-fit choose free holes by different policies; compaction can reduce external fragmentation but moves data.
- **Allocation trace:**
  - Holes `[100,500,200,300,600] KB`, request `212 KB`:
    - First-fit uses 500, leaving 288 KB.
    - Best-fit uses 300, leaving 88 KB.
    - Worst-fit uses 600, leaving 388 KB.
  - Holes `100+150+250=500 KB` cannot satisfy a contiguous `300 KB` request: **external fragmentation**.
  - A `212 KB` process in a fixed `300 KB` partition wastes `88 KB`: **internal fragmentation**.
- **Paging:** divide virtual space into fixed-size pages and physical memory into equal-size frames; page table maps page→frame.
  - Logical address `(p,d)`: page `p = floor(address/page_size)`; offset `d = address mod page_size`.
  - Physical address = `frame[p] × page_size + d`.
  - Removes external fragmentation; last allocated page can have internal fragmentation; page table/TLB add overhead.
- **Worked translation:** page size `1024 B`, logical address `2050` → page `2`, offset `2`; if page table maps page 2 to frame 5, physical address = `5×1024+2 = 5122`.
- **Segmentation:**
  - variable-sized logical units (code/data/stack)
  - address `(segment, offset)` translated using base+limit
  - supports logical protection/sharing but may cause external fragmentation.
- Paging vs segmentation:

| Feature | Paging | Segmentation |
|---|---|---|
| Unit | Fixed-size page/frame | Variable-size logical segment |
| Programmer view | Usually invisible | Reflects modules/regions |
| Fragmentation | Internal possible; no external holes in frame allocation | External possible |
| Address check | Page number + offset | Segment number + offset < limit |

## 4.6 Virtual memory, demand paging and page replacement

- **Virtual memory:** lets a process address a logical space larger than available RAM; only active portions need reside in memory.
- **Demand paging:**
  - load a page on first access. A missing-page reference causes a page fault
  1. Trap to OS; validate reference and locate page on backing store.
  2. Find free frame or select victim; if dirty, write victim back.
  3. Read required page into frame; update page table/TLB; restart instruction.
- **Page replacement policies:**

| Policy | Victim rule | Key cue |
|---|---|---|
| FIFO | Oldest loaded page | Simple; can show Belady's anomaly (more frames may increase faults) |
| LRU | Least recently used | Uses past recency as future heuristic; stack property, implementation overhead |
| Optimal | Page used farthest in future | Minimum faults; theoretical benchmark, needs future knowledge |
- **Mini-trace:**
  - references `1,2,3,1,4,5` with 3 frames: first three fault
  - `1` hits
  - `4` faults. FIFO evicts oldest `1`
  - LRU evicts least recently used `2`. This illustrates policy difference (fault counts are both 5 over this short trace).
- **Thrashing:** excessive faults/swapping leave little time for useful execution; reduce degree of multiprogramming or allocate working sets appropriately.

```text
Virtual address (page, offset) → page table/TLB → frame + same offset → physical address
                               missing page → fault → fetch/replacement → restart instruction
```

```mermaid
flowchart LR
  VA[Virtual address p=2, offset=2] --> PT[Page table: page 2 → frame 5]
  PT --> PA[Physical address 5×1024+2 = 5122]
  PT -. absent entry .-> PF[Page fault → load page → update table]
```

## Coverage check and PYQ practice

- Explicitly covers each listed scheduling, deadlock and memory concept; includes formula-based schedule and paging translation.
- **Practice:**
  - draw process states
  - calculate FCFS/SJF/RR Gantt times
  - detect circular wait
  - run Banker's safety test
  - translate page/offset
  - compare paging/segmentation
  - count FIFO/LRU/Optimal faults.
- **PYQ cue (secondary memory-based index):**
  - OS types (3), PCB (1), CPU scheduling (2) and memory management (1) are tagged in the 2026 recall index
  - counts are unverified.
- PYQ mapping/source limitations: [source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits).

## Sources

- [HPRCA Computer Teacher syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) (heading 1(d)).
- [OSTEP — Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) (free, author-hosted chapters: process, CPU scheduling, segmentation, paging and virtual memory).
- [HPU B.Sc. Computer Science syllabus](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf), COMP205TH OS and COMP201TH architecture; HPU Data Science syllabus (DSAI systems topics) is supplementary, not this exam's boundary.
- PYQ evidence/scope: [Computer source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits).
