<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img alt="Madhav Thesiya — systems, backend and applied AI" src="assets/hero-light.svg" width="100%">
</picture>

I'm a pre-final-year B.Tech ICT student at Dhirubhai Ambani University (formerly DA-IICT). I build backend and systems software, measure it, and write down where it loses. I'm looking for **Summer 2027 internships** in backend, systems, quant/low-latency and applied-AI engineering.

Read my [résumé](https://drive.google.com/file/d/1mKPEDM6XPiRPFPnKwPCZdZzkkjHU4xbu/view?usp=sharing), connect on [LinkedIn](https://www.linkedin.com/in/madhavthesiya), or [email me](mailto:madhavthesiya07@gmail.com).

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/rule-dark.svg"><img alt="" src="assets/rule-light.svg" width="100%"></picture><br>Selected work

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/title-kosh-dark.svg"><img alt="Kosh" src="assets/title-kosh-light.svg" width="440"></picture>

<sub>C++17, epoll, lock-free rings. Solo project, released.</sub><br>
A Redis-compatible server I wrote from scratch, one event loop per core: **694k pipelined GET/s on 4 cores, 1.4× Redis 8 with I/O threads**. I also wrote its load tester. When I froze Redis for one second, memtier, a popular tool, said the slowest 1% of requests took 1.43 ms or more. Mine said 713 ms or more, and the arithmetic says 700. [Code](https://github.com/madhavthesiya/kosh) and [how it was measured](https://github.com/madhavthesiya/kosh/blob/main/bench/results/open-loop/README.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stall-dark.svg">
  <img alt="Chart: Redis frozen for one second during a load test. kosh-loadgen, which I wrote, measured 713 ms at the 99th percentile, within 2% of the theoretical 700 ms; memtier, a popular tool, reported 1.43 ms for the same freeze." src="assets/stall-light.svg" width="100%">
</picture>

> **Where it loses:** four separate Redis processes still beat it at 4 and 8 cores.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/title-sevak-dark.svg"><img alt="SEVAK" src="assets/title-sevak-light.svg" width="440"></picture>

<sub>Java, Spring Boot, PostgreSQL, React. Solo project, live.</sub><br>
A home-services marketplace where the database enforces the rules: an exclusion constraint refused **216 double-booking attempts** in a 50-user load test, and on **1M bookings** the home page query fell from **2,334 to 8 ms**. [Code](https://github.com/madhavthesiya/sevak) and [live demo](https://sevak-tau.vercel.app)

> **Where it loses:** row-level security adds 0.3–0.8 ms to every private page.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/title-aura-dark.svg"><img alt="AURA" src="assets/title-aura-light.svg" width="440"></picture>

<sub>Python, LangGraph, PostgreSQL, Qdrant. Team of 10, in use at DAU.</sub><br>
The university's official AI assistant, used by 2,000+ students. I wrote the structured planner that cut each public request from **7 LLM calls to 2**, and the evaluation harness behind a retrieval fix that moved the right chunk from outside the top 30 to **rank 6**. [Repository](https://github.com/Aura-DAU/aura)

> **Still open:** retrieval misses some answers, and finding out why is my current work.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/title-rft-dark.svg"><img alt="Resumable File Transfer" src="assets/title-rft-light.svg" width="440"></picture>

<sub>C11, POSIX sockets, epoll. Team project, complete.</sub><br>
File transfer that survives broken connections, tested across three physical machines: resuming from checkpoints cut redundant traffic under faults **20×**, with **zero CRC mismatches in 2.9M transfers**. [Code and findings](https://github.com/madhavthesiya/resumable-file-transfer)

> **Where the measurements lied:** testing on one machine over loopback overstated one optimisation 2.6× and understated another 3.1×.

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/rule-dark.svg"><img alt="" src="assets/rule-light.svg" width="100%"></picture><br>Also built, and what's next

- **[DAU Programming Club Platform](https://github.com/ProgrammingClub-DAU/website)**: practice and leaderboards for 140+ students; I led a team of 6. First sync cut from 5.3 s to 0.39 s.
- **[ShunyaLink](https://github.com/madhavthesiya/shunyalink)**: link platform, built solo; Redis caching cut p95 from 90 to 35 ms at 566 req/s.
- **[Adamant](https://github.com/vaishcodescape/adamant)**: team-built agent that repairs failing CI; I built the checks that stop it faking a green build.
- **[ThreatLens](https://github.com/Shane07p/ThreatLens)**, in progress with a team: GraphRAG for threat intelligence; retrieval and evaluation under way.
- **HFT trading engine**, planned: C++ order matching, market data and latency measurement.
- **Also planned:** LoadLab for Kosh, a security-focused ShunyaLink, DPO/LoRA research for AURA.

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/rule-dark.svg"><img alt="" src="assets/rule-light.svg" width="100%"></picture><br>Contests and clubs

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/contests-dark.svg">
  <img alt="Codeforces Expert, max rating 1709. LeetCode Knight, max rating 2041. CodeChef 4-star, max rating 1826. ICPC India 2026 online preliminary, rank 562 of 4,055 teams." src="assets/contests-light.svg" width="100%">
</picture>

Top 750 in India on [Codeforces](https://codeforces.com/profile/madhavthesiya), top 1.9% on [LeetCode](https://leetcode.com/u/madhavthesiya/), 4 stars on [CodeChef](https://www.codechef.com/users/madhav_thesiya), and 2,000+ problems solved. Associate core member of the **Programming Club** (10 contests co-organised) and founding core member of the **Quant Club** at DAU.

<details>
<summary><b>Toolbox</b></summary>
<br>

**Systems** C++17, C11, Linux, epoll, POSIX sockets, pthreads, lock-free queues<br>
**Backend** Java, Spring Boot, FastAPI, PostgreSQL, Redis, Nginx<br>
**Applied AI** Python, LangGraph, hybrid retrieval (dense + BM25 + RRF), Qdrant, pgvector<br>
**Tooling** Docker, GitHub Actions, k6, Prometheus, TypeScript, React, Next.js

</details>
