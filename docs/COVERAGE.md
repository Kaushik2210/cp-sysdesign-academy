# Content coverage

Legend: **Complete** = module as specified, all code/solutions executed; **Partial** = some lessons or less depth than specified; **Planned** = not started. Updated honestly after each phase.

## Platform

| Area | Status | Notes |
| --- | --- | --- |
| Static site, lessons, sidebar, TOC, progress, notes, bookmarks | Complete | |
| Code runner (Python/JS in browser) | Complete | Pyodide via CDN, JS in a Worker |
| C++/Java execution | Partial | Needs `NEXT_PUBLIC_JUDGE0_URL` |
| Problem judge, quizzes, SM-2 review queue | Complete | Hidden tests ship to the client |
| Visualizers | Complete (14 visualizers) | All 9 spec topics done: binary search, sorting (bubble, insertion, merge, quick), BFS and DFS on a grid, Dijkstra, union-find, segment tree, 0/1 knapsack, KMP, two pointers (plus sliding window). Every visualizer is linked from a lesson. Gallery at /visualizers/. |
| Animated concept explanations | Partial | Every published lesson has an animated example. Across 520 lessons there are 819 authored walkthroughs, and 8 lessons embed editable algorithm visualizers. Expanded coverage includes range queries, graph and tree algorithms, consistency, distributed coordination, and microservice resilience and evolution. |
| Diagrams (Mermaid, React Flow) | Complete | |
| Search (Cmd/K), learning paths, dashboard, achievements | Complete | |
| Hiring market page | Complete | 21 sourced findings (8 high-confidence), checked 2026-10-26; mostly US data, stale quickly |
| Zero-to-elite roadmap | Complete | 10 phases with 561 trackable steps and 2 entries for planned content |
| Sitemap, link checker, validator (incl. MDX compile) | Complete | |
| Playwright e2e | Complete | Smoke tests cover navigation, progress, core interactions and published lessons. Runs in CI. |
| Interactive sandboxes | Complete | 5 simulators: consistent hashing, rate limiter, cache eviction, load balancer, design canvas; all unit tested, experiments verified against the simulators |
| Pattern library | Complete | 38 patterns, each linked to a published lesson |
| Template library | Complete | 13 templates with test fixtures, including binary lifting for LCA, a segment tree, Dinic maximum flow and the number theoretic transform (Python and Java run locally, C++ in CI). |
| Glossary | Complete | 240 cross-linked system design terms (spec: 200+) |
| Interview playbook | Complete | 5 lessons, 25-question bank across 4 kinds, scoring rubric |
| Mock interview tool | Complete | Timer, phase prompts, rubric self-scoring and history; no AI grader, scores are self-reported |
| Numbers cheat sheet | Complete | Latency scale, powers of two, sizes, rules of thumb, 3 estimators |
| Trade-off cheat sheets | Complete | 14 side-by-side sheets, each validated to cover exactly its options |
| Problem ladder | Complete | 25 Codeforces problems in six bands from 800 to 2400+, with a practice cue and academy lesson per problem. |
| PDF per module | Partial | print CSS only |

## Track 1: Competitive Programming

| Module | Status | Lessons |
| --- | --- | --- |
| 1 How CP works | Complete (4 lessons) | 4 |
| 2 Language setup, fast I/O | Complete (5, including interactive problems with a local judge) | 5 |
| 3 Math basics | Complete (15, including the Josephus problem, sampling, the pigeonhole principle, segmented sieving, compressed subarray GCDs, permutation ranking with Lehmer codes, Zeckendorf representation with Fibonacci coding, Pisano periods, and Wilson's theorem with factorials near the modulus) | 15 |
| 4 Complexity analysis | Complete (7, including Karatsuba multiplication and Freivalds’ verification) | 7 |
| 5 Arrays, strings, windows | Complete (5) | 5 |
| 6 Sorting and binary search | Complete (13, including ratio optimisation with Dinkelbach, parallel binary search, dominance counting, CDQ time splits, fractional cascading, pair-sum selection, quickselect, and median of medians) | 13 |
| 7 Stacks and queues | Complete (6, including noncommutative queue aggregation) | 6 |
| 8 Hashing | Complete (6, including majority voting, heavy hitters, and Zobrist state hashing) | 7 |
| 9 Recursion and bitmasks | Complete (10, including the method of Four Russians, Gray codes, exact cover with Algorithm X, permutation generation and iterative deepening A*) | 10 |
| 10 Greedy | Complete (10, including degree sequences, parity invariants, slope trick, Huffman coding, and simulated annealing which is a heuristic with no guarantee) | 10 |
| 11 Graphs: shortest paths and connectivity | Partial (11 lessons: Dijkstra, union-find, minimum spanning tree, topological sort, Bellman-Ford, bipartite graphs, bridges, strongly connected components, 2-SAT, maximum flow, min-cost flow; matching and assignment have their own module) | 11 |
| 12 Range queries and segment trees | Partial (segment tree, Fenwick tree, sparse table, lazy propagation, persistent segment trees, two-dimensional Fenwick range queries, wavelet trees, segment tree beats, implicit segment trees, disjoint sparse tables, square-root decomposition with sorted blocks, merge sort trees, and sqrt trees) | 13 |
| 13 Dynamic programming | Partial (12 lessons: 0/1 knapsack, longest increasing subsequence, coin change, edit distance and LCS, grid paths, bitmask DP, interval DP, digit DP, the convex hull trick, divide and conquer optimisation, chromatic number by subset DP, counting linear extensions; see module 19 for Li Chao trees, Knuth optimisation, and the Aliens trick) | 12 |
| 14 String matching | Partial (5 lessons: KMP, Z-function, Manacher, suffix arrays with LCP, and borders and periods; suffix automaton in module 18 and palindromic tree in module 23) | 5 |
| 15 Trees and ancestors | Partial (11 lessons: Prüfer codes, LCA with binary lifting, Euler tours and subtree queries, tree DP and the diameter, rerooting, heavy-light decomposition, centroid decomposition, offline path differences, Tarjan’s offline LCA, strict second-best spanning trees, and Kruskal reconstruction trees; virtual trees and link-cut trees are in module 22) | 11 |
| 16 Heaps and ordered sets | Partial (heap internals and k-way merge, two heaps and the running median with lazy deletion, order statistics with Fenwick trees, randomized treaps with rank and selection, monotone radix heaps, leftist heaps, indexed min-heaps, dynamic MEX, k shortest walks, offline minimum extraction, skip lists, van Emde Boas trees, pairing heaps, and x-fast and y-fast tries) | 14 |
| 17 Number theory II | Partial (extended Euclid and linear congruences, the Chinese remainder theorem for any moduli, binomial coefficients modulo a prime with Lucas and Catalan, deterministic 64-bit Miller–Rabin, Pollard rho factorization, Euler’s totient function, Möbius inversion, Tonelli–Shanks modular square roots, primitive roots, Euclidean floor sums, Gaussian elimination modulo a prime, baby-step giant-step discrete logarithms, continued fractions with the Stern-Brocot tree, Lucy's sublinear prime counting, Dirichlet convolution, Lucas's and Kummer's theorems on base-p digits, the Jacobi symbol with Solovay-Strassen, Brent's cycle detection, and Carmichael numbers with Korselt's criterion) | 19 |
| 18 Tries and string automata | Partial (4 lessons: maximum XOR tries, Aho–Corasick, suffix automata, and distinct substring counts by length; see module 23 for palindromic trees, persistent tries, and suffix trees) | 4 |
| 19 Dynamic programming II | Partial (sum over subsets, broken profile DP for tilings, Knuth's optimisation, the Li Chao tree, the Aliens trick with a concavity proof, SMAWK with leftmost ties, plug DP for frontier connectivity, probability and expectation DP, path counting and optimization on DAGs, bitset subset sums with witnesses, absorbing Markov chains, and Steiner trees) | 12 |
| 20 Matching and assignment | Partial (8 lessons with runnable Python, including minimum DAG path cover, stable matching, and minimum edge cover. One embedded judge problem for weighted assignment. Tutte matrix matching sizes are included.) | 8 |
| 21 Graphs II | Partial (22 lessons with runnable Python and animated walkthroughs: Euler paths, Floyd-Warshall with min-plus matrix powers, functional graphs with binary lifting, 0–1 BFS, directed minimum arborescences, dominators, and offline connectivity with rollback DSU, biconnected components, and Johnson’s all-pairs shortest paths, bridge-tree failure queries, difference constraints, A* search, bidirectional BFS, spanning-tree counting with the matrix-tree theorem, Stoer–Wagner global minimum cuts, Gomory-Hu trees, Borůvka's algorithm, flows with lower bounds, push-relabel max flow, and chordal graphs with perfect elimination orderings, Karger's randomised minimum cut, and tournament graphs) | 22 |
| 22 Advanced trees | Complete for its planned scope (11 lessons: small-to-large merging, Mo's algorithm for arrays and trees, virtual trees, tree isomorphism with hashing, link-cut trees, Cartesian trees, Euler tour trees, partially persistent union-find, additive potentials, and interval trees, with four embedded judge problems; no top trees) | 11 |
| 23 Advanced strings | Partial (palindromic trees and occurrence propagation, persistent binary tries for range XOR, suffix trees from suffix arrays and LCP, longest common substring with generalized suffix arrays, FM-index backward search, Lyndon factorization, lexicographic substring selection, minimum palindrome partitions with series links, De Bruijn sequences, and minimum cyclic rotation) | 10 |
| 24 Game theory and counting | Partial (Nim and Sprague–Grundy, inclusion–exclusion, matrix powers and GF(2), FFT and NTT, Burnside’s lemma and necklaces, Berlekamp–Massey recurrence recovery, Kitamasa evaluation, XOR linear bases, ranked subset convolution, retrograde solving for games with cycles, Lagrange interpolation for polynomial sums, Stirling and partition numbers, Walsh-Hadamard transforms, the reflection principle, the simplex method, the LGV lemma, alpha-beta pruning, and Wythoff's game) | 18 |
| 25 Computational geometry | Partial (Orientation and segment intersection, monotone-chain convex hull, orthogonal sweep line, closest pair, rotating calipers, convex polygon point queries, convex Minkowski sums, minimum enclosing circles, lattice-point counting with Pick’s theorem, rectangle union area, half-plane intersection, k-d trees, ear-clipping triangulation, the Shamos-Hoey intersection sweep, and Manhattan minimum spanning trees) | 15 |
| 26 Contest strategy | Partial (virtual contests and time triage, upsolving, editorials and rating bands, shrinking failing stress cases) | 3 |

## Track 2: System Design

| Module | Status | Lessons |
| --- | --- | --- |
| 1 What is system design | Complete (4) | 4 |
| 2 Networking and APIs | Complete (16: zero-copy data paths, event loops, range and conditional requests, port exhaustion, bufferbloat, TCP slow start and congestion control, Nagle with delayed ACK; connection pool sizing checked against Erlang C; includes serialization formats and schema evolution, offset against keyset pagination, and signed retried webhooks) | 16 |
| 3 Estimation | Complete (4; calculator is a runnable Python estimator, not a widget) | 4 |
| 4 Databases I | Complete (4) | 4 |
| 5 Load balancing | Complete (6, including shuffle sharding with a blast-radius simulation and rendezvous, jump and Maglev hashing) | 6 |
| 6 Caching | Complete (6, including request coalescing and negative caching) | 6 |
| 7 Databases II | Complete (11; two-phase locking with deadlock detection compared with no locking and early release; consistent hashing links to the interactive hash-ring sandbox; B-trees against LSM trees, MVCC with write skew, zero-downtime schema migrations, hinted handoff with read repair, and shard-key choice each have a runnable model) | 11 |
| 8 Queues and streaming | Complete (7, including event time and watermarks, and deficit-round-robin fair queueing) | 7 |
| 9 Storage | Complete (9, including content-defined chunking, write-ahead logging with a crash-recovery model, columnar storage measured against rows, and star schemas against a wide table, and erasure coding compared with replication) | 9 |
| 10 Scalability and rate limiting | Complete (14; static stability against launch-on-failure after a zone loss; work stealing against static and central queues; cuckoo filters with deletion measured against a Bloom filter; cell-based architecture measures blast radius against spare capacity; metastable failures reproduce a retry storm that outlives its spike; queueing and Little's law is a runnable simulation; the rate limiter links to the interactive simulator; probabilistic data structures and cloud cost modelling are runnable demos, the cost prices being invented, and false sharing) | 14 |
| 11 Distributed systems theory | Complete (9: chain replication with a crash-and-reconfigure model; consistency models and PACELC, logical and vector clocks, failure detection and gossip, peer-to-peer lookup with Kademlia, two-phase commit and sagas, hybrid logical clocks, Merkle-tree anti-entropy, CRDTs; no consensus lesson yet, see module 12) | 9 |
| 12 Consensus and coordination | Complete (7: priority inversion with inheritance, Raft log compaction with snapshots and InstallSnapshot catch-up, consensus and majorities, Raft leader election, Raft log replication and safety, leases and fencing tokens, and Paxos with a randomized safety simulation; a Raft follower implementation exercise is attached to the log replication lesson) | 7 |
| 13 Microservice patterns | Complete (7: graceful shutdown and connection draining, service boundaries and availability, retry amplification and circuit breakers, CQRS and event sourcing, evolving APIs and events, API gateways and service meshes, service discovery and health checks) | 7 |
| 14 Search systems | Complete (6: inverted indexes and text analysis, TF-IDF and BM25 ranking, scatter-gather and tail latency, vector search and ANN, learning to rank, bitmap indexes and Roaring bitmaps; typeahead is covered by the autocomplete case study in module 18) | 6 |
| 15 Security | Complete (7: tokenization and PII with a frequency attack; passwords, sessions and MFA; tokens, OAuth 2.0 and JWT; TLS, encryption at rest and key management; web and API attacks; software supply chain security; cloud IAM and least privilege) | 7 |
| 16 Observability and reliability | Complete (10: time series compression; coordinated omission in load tests; logs, metrics and traces; trace sampling; gray failure with peer outlier detection; shadow traffic with differential comparison; infrastructure as code with plan, apply and drift; SLOs, error budgets and burn-rate alerts; safe deployments, canaries and feature flags; backups, disaster recovery and chaos engineering. See module 24 for incident telemetry and capacity testing) | 10 |
| 17 Case studies: core services | Partial (19: URL shortener, distributed key-value store, chat system, notification system, news feed, web crawler, payment system, video streaming, ride-hailing, maps and navigation, social graph and friend recommendations, collaborative editor, email service, web search engine, proximity service, calendar and meeting scheduler, multiplayer game backend, e-learning platform, paste sharing and expiry) | 19 |
| 18 Case studies: data and transactions | Partial (14: ticket booking, search autocomplete, file storage and sync, metrics and monitoring, distributed message queue, hotel booking, e-commerce checkout and inventory, stock exchange matching engine, ad click aggregation, real-time leaderboard, unique ID generator, distributed job scheduler, feature flag service, data pipeline for analytics; no further case studies planned in this module) | 14 |
| 19 Case studies: realtime and caching | Partial (distributed cache placement and stale-fill protection, multi-device presence and reconnect recovery, distributed rate-limiter service and regional quota budgets, game matchmaking and leased reservations, live spectator fan-out, resumable keyspace watches, mergeable unique counts, and loop-free regional event bridging) | 8 |
| 20 Case studies: media and collaboration | Partial (photo publication, derivative processing and deletion, live streaming origin and encoder failover, resumable uploads and finalization, large consistent data exports, live rewind with safe retention, and generation-safe CDN invalidation) | 6 |
| 21 Case studies: data serving and workflows | Partial (time-series storage with revisioned compaction, distributed log search with bounded scans, durable workflows with replay and idempotent activities, change data capture and replay, filtered vector search and model migration, webhook delivery and replay, lakehouse catalog commits and retention, schema registry compatibility, replayable incremental views, and replay-safe search index rebuilds) | 10 |
| 22 Case studies: regional reliability | Partial (regional writer ownership, replication gaps, fenced promotion, tenant cell isolation and moves, capacity-aware failover and shedding, fair multi-tenant queues, scoped tenant restore, session-consistent reads, database connection leasing across failover, online shard splits, erasure-coded object repair, and managed DNS rollouts) | 10 |
| 23 Case studies: trust and governance | Partial (revision-aware authorization decisions and tamper-evident audit logs, replay-safe data erasure, time-limited privileged access, and versioned retention with legal holds) | 5 |
| 24 Case studies: platform operations | Partial (progressive delivery, fenced metric callbacks, credential rotation, incident telemetry under backpressure, backlog-aware worker scaling, workload placement, artifact provenance gates, durable workflow versioning, safe proxy configuration rollout, live-safe data backfills, and capacity testing under open-loop load) | 10 |
| 25 Case studies: billing and data quality | Partial (idempotent usage metering, versioned corrections, settlement reconciliation, snapshot-bound quality gates, prepaid budget reservations, and versioned rate snapshots) | 5 |
| 26 ML platform case studies | Partial (point-in-time feature storage, staged model deployment, recommendation serving and experiment evaluation, recoverable distributed training, model decision review queues, layout-aware document ingestion, and quota-safe model evaluation) | 7 |
| 27 Object-oriented design and patterns | Complete (3: SOLID principles in practice, creational and structural patterns, behavioural patterns; examples are in Python, so patterns that dissolve into functions there are called out) | 3 |
| 28 LLD case studies | Partial (parking lot, LRU cache, vending machine, elevator system, rate limiter, library management, expense splitter, logger, in-memory file system invariants, tic-tac-toe state transitions, ticket booking hold and confirmation rules, chess move validation and king safety, bounded task execution, and timing wheels for connection deadlines) | 14 |
| 29 Designing AI-powered systems | Complete for its planned scope (7: serving large language models with a batching and cost simulation; paged key-value cache allocation with a block-pool simulation; retrieval-augmented generation with a chunking and hybrid-retrieval experiment; agent reliability with compounding-error, retry and budget simulations; evaluation and monitoring with statistical power, judge-bias and cost-tail simulations; fine-tuning with a toy low-rank adapter experiment; multimodal pipelines with a resolution and cost model. Training infrastructure is covered by the distributed training case study in module 26) | 7 |

## Known gaps and caveats

- `furtherReading` and problem-ladder URLs were written from memory. `pnpm check-external` on 2026-11-19 found two dead links (both fixed). It cannot verify LeetCode and SPOJ links (they return 403 to bots) or about 35 sites whose certificates this authoring machine does not trust, so those remain unchecked.
- C++ reference solutions are verified only in CI (no `g++` on the authoring machine); Python, JS and Java run locally via `pnpm verify`.
- Problems are scaled down (tests ship to the browser); editorials state real-scale constraints.
- Lessons per module are 4-5, below the 4-10 target for some modules; practice problems per lesson are about 1 embedded plus external ladder links, not 3-8 embedded.
