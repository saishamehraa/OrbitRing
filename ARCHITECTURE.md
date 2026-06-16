# Architecture

**OrbitRing is an Engineering Consequence Intelligence Platform that helps teams validate assumptions, compare possible futures, and choose the best engineering path using repository context from GitLab Orbit.**

Internally, OrbitRing is powered by a 6-Ring architecture and an Evidence Foundation. It transforms engineering decisions into an evidence-backed workflow:

`Intent → Validation → Options → Consequences → Decision → Evidence`

---

## GitLab Orbit Context Graph

OrbitRing uses GitLab Orbit as its contextual reasoning engine.

Orbit provides:
- Service relationships
- Dependency mappings
- Ownership information
- Architectural boundaries
- Repository intelligence

This context powers:
- Validation Ring
- Future Ring
- Consequence Ring
- Evidence Layer

Without Orbit:
`AI guesses.`

With Orbit:
`AI reasons.`

---

## Decision Intelligence Flow

OrbitRing does not review code after decisions are made.

OrbitRing participates in engineering decisions before implementation begins.

```mermaid
graph TD

A[Developer Goal]

A --> R1[Intent Ring]

R1 --> R2[Validation Ring]

R2 -->|Validated Intent| R3[Future Ring]
R2 -->|Goal Mismatch Detected| R3

R3 --> O1[Option 1]
R3 --> O2[Option 2]
R3 --> O3[Option 3]
R3 --> O4[Option 4]

O1 --> R4[Context Ring]
O2 --> R4
O3 --> R4
O4 --> R4

R4 --> R5[Consequence Ring]

R5 --> R6[Decision Ring]

E[Evidence Layer]
E --> R6

R6 --> F[Recommended Future]

F --> V[Consequence Visualization Engine]

V --> V1[Architecture Impact]
V --> V2[Blast Radius]
V --> V3[Dependency Changes]
V --> V4[Implementation Plan]
```

---

## The 6 Rings of OrbitRing

### Ring 1 — Intent Ring
Understand what humans want to achieve (e.g., "Reduce checkout friction").

### Ring 2 — Validation Ring
Determine whether the goal itself is valid. Validates assumptions against repository telemetry and architecture context to ensure the team is solving the right problem.

### Ring 3 — Future Ring
Generate alternative approaches. Creates Option 1, Option 2, Option 3, etc., providing a spectrum of potential architectural futures.

### Ring 4 — Context Ring
Apply Orbit repository intelligence to understand the current environment, dependencies, and boundaries.

### Ring 5 — Consequence Ring
Simulate the impacts of each Option. Calculates scores for:
- Security Impact
- Compliance Status
- Performance / Latency
- Cost Impact (FinOps)
- Developer Complexity

### Ring 6 — Decision Ring
Rank the alternatives and provide a clear recommendation based on the combined metrics.

## The Foundation — Evidence Layer
Support every recommendation with traceable proof. Explains *why* a decision was made by pointing to:
- Concrete files (e.g., `CheckoutGateway.ts`)
- Dependent services
- Historical incidents
- Telemetry data

---

## Technical Implementation

OrbitRing is packaged for GitLab Duo Agent Platform integration using an **Agent, Skill, and Flow** architecture. 

### 1. The CLI Agent Flow
The core decision engine is an autonomous Python flow wrapped in a CLI:
* `orbitring review --goal "<goal>"` — Executes the full 6-Ring analysis pipeline.
* `orbitring inspect` — Dynamically connects to the local GitLab Orbit graph and discovers the schema structure.

### 2. Orbit DuckDB Introspection
Instead of hardcoding graph structures, OrbitRing uses a `duckdb` connection to natively query the `orbit-graph.duckdb` artifact produced by GitLab Orbit. OrbitRing discovers graph tables such as `gl_definition`, `File`, and `gl_edge` and uses repository relationship data to support evidence generation and consequence analysis.

### 3. GitLab AI Catalog Skill
OrbitRing is packaged with `skills/orbitring_consequence_review/SKILL.md`, providing a reusable skill specification for future GitLab Duo Agent Platform integration that could be invoked within future Merge Request or Issue-based workflows.
