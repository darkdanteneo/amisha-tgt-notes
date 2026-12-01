# 3. Data Structures and Algorithms

> Syllabus anchor: structure types, algorithms/complexity/asymptotic notation; arrays, stacks, queues, linked lists, binary tree/BST/AVL; linear/binary search; bubble/selection/insertion/quick sort; BFS/DFS, shortest paths, Kruskal and Prim MST.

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
| Stack | LIFO: `push`, `pop`, `peek` | `O(1)` with top pointer |
| Queue | FIFO: `enqueue`, `dequeue`, `front` | `O(1)` with head/tail; circular array prevents wasted prefix |
| Singly linked list | Node = data + next; traverse from head | Search/index `O(n)`; insert/delete `O(1)` when position/node link is known |
| Doubly linked list | Node has `prev` and `next` | Two-way traversal/deletion easier; extra pointer space |
- **Stack uses:** call stack/recursion, expression parsing, undo, DFS. **Queue uses:** scheduling, buffering, BFS, printer line.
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
- **Traversals:** preorder `N-L-R`; inorder `L-N-R`; postorder `L-R-N`; level-order uses a queue.
- **Binary search tree (BST):** keys in left subtree `< node` and right subtree `> node` (duplicate policy must be defined).
  - Search/insert/delete are `O(h)`: average/balanced `O(log n)`, skewed worst `O(n)`.
  - Delete cases: leaf → remove; one child → splice child upward; two children → replace by inorder successor/predecessor, then delete replacement node.
- **AVL tree:** self-balancing BST; balance factor `BF = height(left) − height(right)`; valid AVL node has `BF ∈ {−1,0,+1}`.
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
- **BFS:** queue; explores by increasing edge count; shortest path in an unweighted graph; time `O(V+E)` with adjacency lists.
- **DFS:** recursion or explicit stack; explores deeply before backtracking; components/cycle detection/traversal; time `O(V+E)`.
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

## Coverage check and exam traps

- Every syllabus-listed structure, sort/search method, graph traversal, shortest-path family and MST algorithm is named and compared.
- **Practice:** calculate `O/Θ`, trace a search/sort pass, perform BST delete, identify AVL rotation, run BFS/DFS with adjacency order stated, compute Dijkstra distances, and show why Kruskal skips a cycle-forming edge.
- **PYQ cue (secondary memory-based index):**
  - data-structure types (1), stack (3), queue (2), linked lists (1) are tagged in the 2026 recall index
  - counts are unverified and do not reduce the need to study untagged syllabus topics.
- **Traps:**
  - binary search needs sorted data
  - BFS—not DFS—gives unweighted shortest paths
  - Dijkstra needs nonnegative weights
  - a tree on `V` vertices has `V−1` edges
  - BST can degrade to linear height without balancing.

## Sources

- [HPRCA Computer Teacher syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) (heading 1(c)).
- [OpenDSA interactive open textbook](https://opendsa.org/) and [Open Data Structures (CC-licensed)](https://opendatastructures.org/).
- [HPU B.Sc. Computer Science syllabus](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf), COMP302TH and programming/architecture units; [HPU M.Sc. Data Science syllabus](https://hpuniv.ac.in/upload/syllabus/6221b54ab1ea6MasterofScienceM.Sc.inDataScience.pdf), DSAI-104 (current course document includes a dedicated DSA section).
- PYQ theme source and limits: [source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits).
