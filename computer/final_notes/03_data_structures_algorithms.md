# 3. Data Structures and Algorithms


## 3.1 Foundations and complexity

- **Data structure:** way to organize data for operations; choose by required access/update pattern.
- **Abstract data type (ADT; 2026 PYQ Q7):**
  - logical description of values and allowed operations, independent of representation
  - e.g., stack operations `push/pop/peek` can be implemented by an array or linked list.
- Data structure types:
  - **Primitive:** integer, character, Boolean, etc.
  - **Composite/non-primitive:** arrays, records/structures, lists, trees, graphs.
  - **Linear:** one ordered sequence, such as array/list/stack/queue.
  - **Nonlinear:** hierarchy or network, such as tree/graph.
- **Algorithm:** finite, unambiguous steps that transform input to output; should be correct, terminate and use feasible resources.
- **Input size `n`:** parameter measuring problem scale; analyze growth as `n` becomes large, ignoring machine-dependent constants.
- **Asymptotic notation:**
  - `O(g(n))`: asymptotic upper bound (commonly worst-case growth).
  - `Ω(g(n))`: asymptotic lower bound.
  - `Θ(g(n))`: matching upper and lower order.
  - Typical growth: `1 < log n < n < n log n < n² < 2ⁿ < n!`.
- **Complexity cases:** best, average and worst case may differ; report assumptions (input order, pivot, graph representation).
- **Space complexity:** auxiliary memory as a function of input; distinguish total storage from extra working space.

## 3.2 Core structures and operations

| Structure | Rule / operations | Typical cost |
|---|---|---|
| Array | Contiguous indexed sequence; access `A[i]` | Index `O(1)`; search `O(n)`; middle insert/delete `O(n)` shifts |
| Stack | Last in, first out (LIFO): `push` adds, `pop` removes and `peek` reads the top item | `O(1)` with top pointer |
| Queue | First in, first out (FIFO): `enqueue` adds at rear; `dequeue` removes at front | `O(1)` with head/tail; circular array prevents wasted prefix |
| Singly linked list | Node = data + next; traverse from head | Search/index `O(n)`; insert/delete `O(1)` when position/node link is known |
| Doubly linked list | Node has `prev` and `next` | Two-way traversal/deletion easier; extra pointer space |
- **Stack uses:** call stack/recursion, expression parsing, undo, DFS. **Queue uses:** scheduling, buffering, BFS, printer line.
- **Stack with a singly linked list:** keep `top` at the head; `push(x)` prepends a node and `pop()` removes the head, both O(1). A `next` link is sufficient; a doubly linked list or array is not required for this LIFO behavior.
- **Stack storage trade-off:** a fixed-capacity array has low per-item overhead and fast contiguous storage, but pushing at capacity causes overflow unless capacity is increased. A resizable array grows by allocating/copying (amortized O(1) push, occasional O(n) growth). A linked stack allocates one node per push, so it grows until allocation fails and has pointer/allocation overhead; it has no fixed array limit unless the program imposes one.
- **Circular queue (array length `N`):** `front` and `rear` wrap using modulo `N`; empty/full must be disambiguated by a count or reserved slot.
- **Linked-list caution:**
  - deleting a node in a singly linked list generally needs its predecessor
  - a node alone is not enough unless it is not the tail and data-copy method is allowed.
- **Operation trace:** start `A → C → D`; insert B after A by setting `B.next=C`, then `A.next=B` → `A → B → C → D`. Delete C by setting `B.next=D` → `A → B → D`.

```mermaid
flowchart LR
  subgraph Stack[LIFO stack]
    S3[top / push-pop] --> S2[item] --> S1[bottom]
  end
  subgraph Queue[FIFO queue]
    Q0[front / dequeue] --> Q1[item] --> Q2[item] --> Q3[rear / enqueue]
  end
  subgraph List[Linked list]
    H[head] --> N1[data | next] --> N2[data | next] --> N3[NULL]
  end
```

```text
Stack: top → newest → … → bottom        Queue: front → oldest → … → rear
List: head → [data,next] → [data,next] → NULL
```

## 3.3 Trees, BST and AVL

- **Binary tree:** each node has at most two children; root has depth 0; height = maximum edge count from node to leaf (some texts count nodes—state convention).
- For a binary tree of height `h`, maximum nodes `2^(h+1)−1`; in a perfect tree, leaves `2^h`.
- **Traversals:** `N` = visit node, `L` = traverse its left subtree, `R` = traverse its right subtree. Preorder: `N-L-R`; inorder: `L-N-R`; postorder: `L-R-N`. Level-order uses a queue.
- **Binary search tree (BST):** keys in left subtree `< node` and right subtree `> node` (duplicate policy must be defined).
  - Search/insert/delete are `O(h)`: average/balanced `O(log n)`, skewed worst `O(n)`.
  - Delete cases: leaf → remove; one child → splice child upward; two children → replace by inorder successor/predecessor, then delete replacement node.
- **AVL tree:** self-balancing BST named for Adelson-Velsky and Landis; balance factor `BF = height(left) − height(right)`; valid AVL node has `BF ∈ {−1,0,+1}`.
  - Imbalance repairs after insertion/deletion:

```text
LL: right-rotate(z)       RR: left-rotate(z)
       z                         z
      /                           \
     y                             y
    /                               \
   x                                 x

LR: left-rotate(y),       RL: right-rotate(y),
    then right-rotate(z)      then left-rotate(z)
```

- Rotations preserve inorder key order; AVL height is `O(log n)`, so search/insert/delete remain logarithmic.
- **LL insertion trace:** insert `30, 20, 10` →
  ```text
      30          20
     /           /  \
    20    →     10  30
   /
  10
  ```
  At 30, `BF=+2` (left-heavy); LL case → right-rotate 30. Inorder stays `10,20,30`.

## 3.4 Searching and sorting

| Algorithm | Core idea | Best | Average | Worst | Stable? |
|---|---|---:|---:|---:|---|
| Linear search | Examine each item | `O(1)` | `O(n)` | `O(n)` | — |
| Binary search | Halve sorted search interval | `O(1)` | `O(log n)` | `O(log n)` | — |
| Bubble sort | Repeated adjacent swaps | `O(n)` with early-stop flag | `O(n²)` | `O(n²)` | Yes (usual form) |
| Selection sort | Select minimum for each next slot | `O(n²)` | `O(n²)` | `O(n²)` | Usually no |
| Insertion sort | Insert next item into sorted prefix | `O(n)` | `O(n²)` | `O(n²)` | Yes |
| Quicksort | Partition around pivot; recurse | `O(n log n)` | `O(n log n)` | `O(n²)` | Usually no |

- Binary search precondition: data is sorted under the same comparison order.
- **Trace example:** `A=[3,7,9,12,18]`, target `12`: mid index 2 gives 9; search right `[12,18]`; mid index 3 gives 12 → found in 2 comparisons.
- **Insertion-sort pass:** `[5,2,4,1]` → insert 2: `[2,5,4,1]` → insert 4: `[2,4,5,1]` → insert 1: `[1,2,4,5]`.
- **One-pass traces** (start `[5,1,4,2]`): bubble left-to-right → `[1,4,2,5]` (largest reaches end):
  - selection first pass → `[1,5,4,2]` (minimum placed first)
  - quicksort Lomuto pivot `3` on `[4,2,7,3]` → `[2,3,7,4]` (pivot fixed at index 1).
- **Quicksort pseudocode (Lomuto-style; pivot choice affects worst case):**

```text
QUICKSORT(A, lo, hi):
    if lo >= hi: return
    p = PARTITION(A, lo, hi)     // items ≤ pivot left; greater right
    QUICKSORT(A, lo, p - 1)
    QUICKSORT(A, p + 1, hi)
```

- Recursion uses `O(log n)` stack on balanced partitions, `O(n)` in a maximally skewed recursion; in-place partition uses constant additional array space.

## 3.5 Graphs: BFS, DFS, shortest paths and MST

- **Graph `G=(V,E)`:** vertices and edges; directed/undirected, weighted/unweighted. Adjacency list uses `O(V+E)` space; matrix uses `O(V²)`.
- **Breadth-first search (BFS):** uses a queue and explores by increasing edge count. It finds shortest paths in an unweighted graph; time `O(V+E)` with adjacency lists.
- **Depth-first search (DFS):** uses recursion or a stack to explore deeply before backtracking. It helps find components and cycles; time `O(V+E)`.
- Mark vertices when enqueued/pushed to avoid repeated work. For disconnected graphs, restart traversal at each unvisited vertex.
- **Weighted shortest paths:**
  - Dijkstra: nonnegative edge weights; greedy selection of nearest unsettled vertex; heap implementation `O((V+E)log V)`.
  - Negative edge weights: Dijkstra is invalid; Bellman–Ford handles them and detects reachable negative cycles (`O(VE)`).
  - Shortest-path tree is not a minimum spanning tree; objectives differ.
- **Minimum spanning tree (MST):** connected, undirected, weighted graph; spans all vertices with `V−1` edges and minimum total weight; a tree has no cycle.
  - **Kruskal:** sort edges ascending; add an edge only if it joins two components (disjoint-set/union-find); stop after `V−1` edges. `O(E log E)`.
  - **Prim:** grow one tree; repeatedly add minimum edge crossing from included to not-yet-included vertex; priority queue typically `O(E log V)`.
- **Worked MST:** edges `AB=1, BC=2, AC=3, CD=4, BD=5`.
  - Kruskal selects `AB(1), BC(2)`, skips `AC(3)` (would create a cycle), then selects `CD(4)`.
  - Total weight = `1+2+4=7`; `V=4`, so the MST has `3` edges.
- **Traversal / shortest-path example:** undirected edges `A-B(1), A-C(4), B-C(2), B-D(5), C-D(1)`; visit neighbors alphabetically.
  - BFS from A: `A, B, C, D`; DFS from A (recursive alphabetical): `A, B, C, D` (a different neighbor order can change DFS order).
  - Dijkstra from A: initialize `d(A)=0`, others `∞`:
    - settle A → `d(B)=1,d(C)=4`
    - settle B → improve `d(C)=3,d(D)=6`
    - settle C → improve `d(D)=4`
    - final distances `A0,B1,C3,D4`.
  - Shortest path to D is `A→B→C→D`, length `1+2+1=4`.

| Settled vertex | Relaxed result after step | Current distances `(A,B,C,D)` |
|---|---|---|
| Start | — | `(0,∞,∞,∞)` |
| A | B=1, C=4 | `(0,1,4,∞)` |
| B | C=3, D=6 | `(0,1,3,6)` |
| C | D=4 | `(0,1,3,4)` |
| D | none | `(0,1,3,4)` |

```mermaid
flowchart LR
  A((A)) ---|1| B((B))
  B ---|2| C((C))
  A ---|3| C
  C ---|4| D((D))
  B ---|5| D
  style A fill:#e7f5ff
  style B fill:#e7f5ff
  style C fill:#e7f5ff
  style D fill:#e7f5ff
```

```text
MST edges: A—1—B—2—C—4—D; total weight 7 (AC=3 is skipped to avoid a cycle).
```

## 3.6 Linked-list edge cases and queue traces

- **Singly linked-list insertion at head:** set `new.next = head`, then `head = new`; this also works for an empty list (`head = NULL`). If the tail pointer exists and the list was empty, set `tail = new` too.
- **Delete head:** if empty, report no node; otherwise save old head, set `head = head.next`, free/remove old head, and if new head is null set tail null. Delete an interior node only after locating its predecessor: `prev.next = target.next`. Tail deletion in a singly linked list requires a predecessor search.
- **Doubly linked list:** insert `x` between `a` and `b` by setting `x.prev=a`, `x.next=b`, then repairing `a.next=x` and `b.prev=x` when those neighbors exist. Removing `x` joins its neighbors and updates head/tail at boundaries. Circular lists connect tail to head (and in a doubly circular list, head.prev to tail); terminate traversal after returning to the starting node, not at null.
- **Array implementation choices:** fixed arrays have predictable storage but fixed capacity; resizable arrays grow by allocating a larger block and copying, giving amortized O(1) append under geometric growth but O(n) on a resize; linked implementations grow node by node with pointer overhead and no contiguous indexing.
- **Circular queue trace (`N=4`, count-based full/empty):** start `front=0,count=0`. Enqueue A,B,C → occupied indices 0,1,2. Dequeue A,B → `front=2,count=1`; enqueue D,E,F writes indices 3,0,1 (wraparound), resulting queue order `C,D,E,F`, count 4. One more enqueue is overflow; one more dequeue would then eventually expose empty.
- **Interrupt FIFO model:** if several equal-priority interrupt requests are already pending, a FIFO queue services the earliest-arrived request first. Real interrupt controllers can use priority, masking, nesting or coalescing; FIFO is a model of pending order, not a universal hardware rule.

| Operation | Logical queue | front | count |
|---|---|---:|---:|
| start | `[]` | 0 | 0 |
| enqueue A,B,C | `[A,B,C]` | 0 | 3 |
| dequeue A,B | `[C]` | 2 | 1 |
| enqueue D,E,F | `[C,D,E,F]` | 2 | 4 |

## 3.7 July 2026 paper practice

- **Q7:** a stack is an ADT specified by LIFO operations; it may be implemented by a fixed array, resizable array or linked nodes.
- **Q15:** inserting `X` before head `A` must first preserve the existing chain: `X.next=A`, then `head=X`. Reversing the order loses the old list.
- **Q27/Q34–35/Q64/Q76:** trace push/pop or enqueue/dequeue from the stated end; check stack overflow/underflow and circular-queue full/empty convention. A fixed array stack has an explicit capacity; a linked stack grows node by node until memory allocation fails. A FIFO model does not override an explicitly higher-priority interrupt/service rule.
- **Q27:** FIFO directly supports arrival-order service for pending, equal-priority interrupts; if priority or masking is specified, that policy can take precedence.
- Candidate-response choices are not answer-key evidence; questions are used to set practice level only.

## 3.8 Worked variants: AVL, sorting, search and queues

- **AVL LR rotation:** insert `30,10,20`. Before repair:

```text
    30(z)             30(z)             20
    /                 /                 / \\
  10(y)     →        20(x)      →      10  30
      \\              /
      20(x)          10
```

  At `z=30`, `BF=+2`; its left child has `BF=−1`, so rotate left at 10, then right at 30. Inorder remains `10,20,30`.
- **AVL RL rotation:** insert `10,30,20`. The root 10 has `BF=−2` and its right child 30 has `BF=+1`; rotate right at 30, then left at 10. The result is root 20 with children 10 and 30. Inorder remains `10,20,30`.
- **Complete quicksort trace:** Lomuto partition uses the last item as pivot and moves values `≤ pivot` left. For `[4,2,7,3,1]`, pivot 1 swaps into index 0 → `[1,2,7,3,4]`; recurse right. Pivot 4 scans 2,7,3 and ends at index 3 → `[1,2,3,4,7]`; recurse on `[2,3]`, pivot 3 remains in place. Sorted result `[1,2,3,4,7]`. Each partition fixes its pivot; equal keys follow the stated `≤` rule.
- **Binary-search failure:** in sorted `[2,5,8,12,16,23]`, search for 15 with inclusive `lo=0, hi=5`: mid 2 is 8, so `lo=3`; mid 4 is 16, so `hi=3`; mid 3 is 12, so `lo=4`. Now `lo>hi`, hence not found. The interval shrinks each iteration; unsorted data invalidates this reasoning.
- **Circular queue underflow:** with count-based state and `N=4`, initial `(front,count)=(0,0)`. Dequeue reports underflow and leaves state unchanged. Enqueue A,B,C,D yields count 4; enqueue E reports overflow. Dequeue A,B,C,D advances front modulo 4 and returns to count 0; the next dequeue again underflows. Testing `count` avoids confusing full and empty when front equals rear.
- **Prim on the chapter graph:** use `AB=1, BC=2, AC=3, CD=4, BD=5`, start at A. Cut choices are `AB(1)`, then `BC(2)` (the other crossing edge is `AC=3`), then `CD(4)` (crossing `BD=5`). Total `7`, with `V−1=3` edges. This matches Kruskal's MST; Prim grows one connected tree while Kruskal merges components.

## Syllabus check

- §1(c) is covered in §§3.1–3.8: ADTs, complexity, linear/nonlinear structures, stacks, queues, lists, trees/AVL, searching/sorting, graph traversals, shortest paths and MST.

## Sources

- Pat Morin, [Open Data Structures](https://opendatastructures.org/), edition 0.1G, Chs. 1–3, 6–7 and 11–12 (local PDF/text are in `computer/raw_data/02_primary_references/`).
- [OpenDSA](https://opendsa.org/home/books), AVL, sorting and graph modules; local syllabus §1(c), pp. 1–2; paper Q7, Q15, Q27, Q34–35, Q64, Q76. See [C03 evidence](../final_notes_support/evidence/C03.md).
