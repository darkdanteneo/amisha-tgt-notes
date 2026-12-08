# 4. Operating Systems


## 4.1 Role, functions and types

- **Operating system (OS):** system software that manages hardware/resources and provides services/interface for application programs and users.
- **Main functions:** process and central processing unit (CPU) management; memory allocation/protection; files and input/output (I/O) devices; secondary storage; security, error handling, networking and user interface.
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
- **Process control block (PCB):** stores the process identifier (PID), state, program counter, CPU registers, scheduling priority/queue links, memory-management data, accounting information, open files and I/O status.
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
| First come, first served (FCFS) | Earliest arrival | No | Simple/fair arrival order; convoy effect |
| Shortest job first (SJF) | Shortest next CPU burst | No | Minimum average wait when burst lengths known; long jobs may starve |
| Shortest remaining time first (SRTF) | Shortest remaining time | Yes | Preemptive SJF; needs burst estimate; may starve long work |
| Highest response ratio next (HRRN) | Largest `(waiting + service)/service` ratio | No | Non-preemptive; waiting raises a long job's ratio, reducing starvation risk |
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
- **Starvation comparison:** SJF can repeatedly defer a long job when short jobs arrive; SRTF can repeatedly preempt a long job. HRRN uses `(waiting time + estimated service time) / estimated service time`, so the ratio increases with waiting; this reduces indefinite postponement but does not mean every implementation guarantees fairness under every tie/workload.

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
  - Repeated first-fit choices scan from the start; small remainders can accumulate among early holes, so a later large request may fail despite substantial total free memory. Coalescing adjacent released holes is a separate operation; first-fit does not automatically guarantee it.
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
  - Removes external fragmentation; the last allocated page can have internal fragmentation. The page table and translation lookaside buffer (TLB, a cache of recent translations) add overhead.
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
| First in, first out (FIFO) | Oldest loaded page | Simple; can show Belady's anomaly (more frames may increase faults) |
| Least recently used (LRU) | Least recently used | Uses past recency as future heuristic; stack property, implementation overhead |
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

## 4.7 Scheduling trace with arrival times and Round Robin

- **SRTF example:** P1 arrives at 0 with burst 7; P2 arrives at 2 with burst 4; P3 arrives at 4 with burst 1. At each arrival choose the shortest remaining time; ties keep the running/earlier process (stated tie rule).

```text
time: 0       2       4  5       7          12
      |  P1   |  P2   |P3|  P2   |    P1    |
```

  Completion: P1=12, P2=7, P3=5. Turnaround = completion−arrival: P1=12, P2=5, P3=1. Waiting = turnaround−burst: P1=5, P2=1, P3=0. Response = first start−arrival: P1=0, P2=0, P3=0. If a new process ties the remaining burst, the tie policy can change the chart.
- **Round Robin example:** all arrive at 0; P1=5, P2=3, P3=1, quantum `q=2`, no context-switch cost.

```text
0 P1 2 P2 4 P3 5 P1 7 P2 8 P1 9
```

  Completion P1=9, P2=8, P3=5; waits P1=4, P2=5, P3=4; responses P1=0, P2=2, P3=4. Smaller `q` can improve response but increases switching overhead.
- **Priority and starvation:** with larger number = higher priority and preemptive policy, state that convention before scheduling. An aging rule gradually raises a waiting process's priority; without aging, low-priority work may starve.

## 4.8 July 2026 paper practice and Windows I/O distinctions

- **Q9:** show each placement/release step for first/best/worst fit, then split a logical address into page and offset. FIFO/LRU/Optimal replacement counts need the reference string, frame count and initial state; annotate hit vs fault.
- In the Q9 pattern, first-fit can leave small fragments near the beginning of the free list after repeated allocations; total free space can still be unusable when no single hole is large enough.
- **Q39/Q71:** make a Gantt chart first, then compute completion, turnaround, waiting and response separately. Do not use turnaround−burst for response time.
- **Q39:** both SJF and SRTF can starve long jobs; HRRN's waiting-sensitive response ratio is designed to mitigate starvation. State the policy assumptions before choosing.
- **Q6:** `ExitProcess` ends the calling process and all its threads; a DLL calling it terminates the host process too. Returning from a thread routine ends that thread, not necessarily the process.
- **Q20/Q46:** `WriteConsole` is for console handles and writes character data; it can fail for a redirected file/pipe handle. `WriteFile` accepts a byte buffer and can target files, pipes and supported devices. For either API, check success and the returned `lpNumberOfCharsWritten`/`lpNumberOfBytesWritten`; a successful call may write fewer units than requested, so loop if complete output is required. Character counts and byte counts differ for multibyte encodings.
- **`WriteFile` parameter names:** prototype order includes `hFile`, `lpBuffer`, input `nNumberOfBytesToWrite`, output pointer `lpNumberOfBytesWritten`, and optional `lpOverlapped`. The asked-for byte count is `nNumberOfBytesToWrite`; `lpNumberOfBytesWritten` receives how many bytes actually completed (and can be NULL in applicable cases, such as certain asynchronous operations). Do not confuse the requested input count with the returned count.
- The local paper is a candidate-response copy, so its selected options do not establish correctness.

### Windows process and console APIs: distinctions and safe call pattern

- A **process** owns a virtual address space and resources; **threads** execute within that process. `ExitProcess(exitCode)` terminates the calling process and all its threads, performs DLL process-detach notifications, and returns the exit code to the environment. It is process-wide even when called by one thread. Returning from a thread procedure or calling `ExitThread` ends that thread; other threads may continue. A DLL should not casually call `ExitProcess`, since this terminates the host application too.
- `WriteConsoleW` writes UTF-16 character data to a console output handle. It expects a console handle and can fail when standard output is redirected to a file or pipe. `WriteFile` writes bytes to a file, pipe, communications device, or supported handle; for a console handle it is byte-oriented and encoding must be handled deliberately. To support redirection robustly, inspect the handle type and use console-character output for a console, byte output for redirected streams (with a chosen encoding such as UTF-8).
- Counts are easy to confuse. In `WriteFile(hFile, buffer, nNumberOfBytesToWrite, &written, NULL)`, `nNumberOfBytesToWrite` is the requested **input byte count**; `written` receives the **actual output byte count**. In `WriteConsoleW`, the requested and returned counts are `DWORD` character counts, not byte counts. For non-ASCII text, character count and encoded byte count are not interchangeable.
- Both calls return a success indicator. Check it and inspect the returned count; a successful write may be partial. Advance the buffer by the number completed and continue until all data is written, or handle an error. A zero-byte completion while data remains must not cause an infinite loop.
- `WriteFile` with a non-null `OVERLAPPED` structure is asynchronous/overlapped I/O only when the handle was opened for overlapped I/O; completion is reported later through the supported completion mechanism. With a synchronous handle, pass `NULL` for `lpOverlapped`. An optional bytes-written pointer may be `NULL` in particular overlapped cases, but ordinary synchronous code should supply it and check the result.

**Worked API selection question:** A program prints `L"Hello"` to the actual console. Use `WriteConsoleW`; check its return value and character count. The same program's stdout is redirected to `output.txt`. `WriteConsoleW` may fail because the handle is no longer a console; use `WriteFile` with the bytes encoded for the chosen output format. If `WriteFile` is asked for 12 bytes and reports 5 written, continue from byte offset 5 with the remaining 7. These counts describe bytes, not wide characters.

**Worked process/thread question:** Process P contains threads T1 and T2. T1 calls `ExitProcess(0)`: both threads and P terminate. If T1 instead returns from its thread routine, that ends T1 only; T2 can keep P alive. This distinction is independent of whether the process was launched from a console or GUI.

These details follow the current Microsoft Learn Win32 API references (Windows desktop API; exact console behavior may vary by handle type and redirection). See [C04 evidence](../final_notes_support/evidence/C04.md) for the source mapping and scope.

## 4.9 Worked variants: scheduling, Banker and memory

- **SRTF with arrivals and a tie:** P1 `(arrival=0, burst=3)`, P2 `(1,3)`, P3 `(2,1)`. On equal remaining time, select the newly arrived process. P1 runs `0–2` (remaining 1); P3 ties and preempts and runs `2–3`; P1 runs `3–4`; P2 runs `4–7`. Completion times `(4,7,3)`. For P1/P2/P3, turnaround `completion−arrival=(4,6,1)`, waiting `turnaround−burst=(1,3,0)`, response `first start−arrival=(0,3,0)`. The chart spans 7 CPU units, matching total bursts `3+3+1`.
- **Banker's request decision:** use the standard five-process, three-resource state below; vectors are `(A,B,C)`.

| Process | Allocation | Max | Need = Max−Allocation |
|---|---:|---:|---:|
| P0 | (0,1,0) | (7,5,3) | (7,4,3) |
| P1 | (2,0,0) | (3,2,2) | (1,2,2) |
| P2 | (3,0,2) | (9,0,2) | (6,0,0) |
| P3 | (2,1,1) | (2,2,2) | (0,1,1) |
| P4 | (0,0,2) | (4,3,3) | (4,3,1) |

  With `Available=(3,3,2)`, consider P1 requesting `(1,0,2)`. It is within Need and Available, so tentatively grant: P1 allocation `(3,0,2)`, Need `(0,2,0)`, Available `(2,3,0)`. Safety test: P1 can finish, returning `(3,0,2)` → Work `(5,3,2)`; then P3 finishes → `(7,4,3)`; P4 → `(7,4,5)`; P0 → `(7,5,5)`; P2 → all finish. Safe sequence `P1,P3,P4,P0,P2`; therefore grant is safe. If either request exceeds Need or Available, reject/defer before safety testing.
- **Paging translation with nonzero offset:** page size `1,024 B`; logical byte address `3,217` gives page `floor(3217/1024)=3`, offset `3217−3×1024=145`. If page table entry 3 maps to frame 9, physical address `9×1024+145=9,361`. Check offset is within `0..1023`.
- **Segmentation translation and fault:** segment table entries are `(base,limit)`: code `(4000,900)`, data `(9000,600)`. Logical `(segment 1, offset 599)` is valid because `599<600`; physical address `9000+599=9599`. Offset 600 is out of bounds (limit is a length, so valid offsets are 0 through 599) and traps; never translate it to 9600 as if valid.
- **Replacement table:** references `1,2,3,1,4,5`, three initially empty frames. FIFO evicts oldest-loaded; LRU evicts least recently used. `F` denotes fault and `H` hit.

| Ref | FIFO frames after reference | FIFO | LRU frames after reference | LRU |
|---:|---|:---:|---|:---:|
| 1 | 1,–,– | F | 1,–,– | F |
| 2 | 1,2,– | F | 1,2,– | F |
| 3 | 1,2,3 | F | 1,2,3 | F |
| 1 | 1,2,3 | H | 1,2,3 | H |
| 4 | 4,2,3 | F | 1,4,3 | F |
| 5 | 4,5,3 | F | 1,4,5 | F |

  Both policies fault 5 times in this trace. At reference 4, FIFO removes 1 (oldest load), while LRU removes 2 (least recently used). On reference 5 they remove 2 and 3 respectively. State the replacement rule and frame order before counting; a hit does not replace a page.

## Syllabus check

- §1(d) is covered in §§4.1–4.9: OS types, processes, scheduling, deadlocks, binding/allocation, paging, segmentation, virtual memory and replacement.

## Sources

- Arpaci-Dusseau & Arpaci-Dusseau, [OSTEP v1.10](https://pages.cs.wisc.edu/~remzi/OSTEP/), Chs. 4–7 and 13–23; UIC [Operating Systems Course Notes](https://www.cs.uic.edu/~jbell/CourseNotes/).
- Microsoft Learn: [ExitProcess](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-exitprocess), [WriteConsole](https://learn.microsoft.com/en-us/windows/console/writeconsole), [WriteFile](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-writefile).
- Local syllabus §1(d), pp. 1–2; July paper Q6, Q9, Q20, Q39, Q46, Q71. See [C04 evidence](../final_notes_support/evidence/C04.md).
