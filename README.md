# 🪐 OrbitRing

### Explore possible futures. Choose the best one with evidence.

<p align="center">
  <img src="https://img.shields.io/badge/GitLab-Orbit%20Powered-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white" alt="GitLab Orbit" />
  <img src="https://img.shields.io/badge/AI-Consequence%20Intelligence-blue?style=for-the-badge" alt="AI" />
  <img src="https://img.shields.io/badge/Category-Consequence%20Intelligence-black?style=for-the-badge" alt="Category" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

> **OrbitRing is an Engineering Consequence Intelligence Platform that uses GitLab Orbit to validate assumptions, generate alternative futures, and help teams choose the best engineering path with evidence.**

> **Most AI tools generate answers.**
> **OrbitRing generates choices.**
> 
> **Most AI tools optimize execution.**
> **OrbitRing optimizes decisions.**

---

**Category:** Engineering Consequence Intelligence  
**Mission:** Help teams validate assumptions, compare alternatives, and choose the best engineering future using repository context and evidence.

---

# 🚨 The Problem & Why Now?

Modern engineering teams spend countless hours discussing, reviewing, and debating changes. The challenge isn't writing code. The challenge is understanding whether we're solving the right problem in the first place. 

AI has dramatically accelerated software creation, but it has not accelerated engineering decision-making. Teams can generate code in seconds yet still spend days debating architecture, risk, compliance, and operational consequences.

Today, teams ask:
* What will break?
* Is this secure?
* Will this pass compliance?
* What is the blast radius?

But they rarely ask:
> **Are we solving the right problem?**

This leads to weeks of wasted effort, unnecessary architecture changes, expensive incidents, and avoidable technical debt.

### Built For
• Software Engineers  
• Staff Engineers  
• Security Teams  
• Platform Teams  
• Engineering Managers  
• Architects  
• CTOs  

---

# ⚡ Existing AI Tools

Current AI developer tools help teams:
✅ Generate code  
✅ Review pull requests  
✅ Scan for vulnerabilities  
✅ Create documentation  

But all of them operate **after a decision has already been made.**

---

# 🧠 OrbitRing

![OrbitRing Architecture](docs/orbitring-architecture.png)

OrbitRing introduces a new category: **Engineering Consequence Intelligence**.

Instead of asking: *"What should I build?"*  
OrbitRing asks: *"Which future should we choose?"*

Before code is written, merged, or deployed, OrbitRing:
* Validates assumptions
* Generates alternatives
* Simulates consequences
* Explains tradeoffs
* Recommends the optimal path
* Provides evidence for every recommendation

### How It Works

```text
 Developer Intent
        │
        ▼
 Validation Ring
        │
        ▼
   Future Ring
        │
 ┌──────┼──────┐
 ▼      ▼      ▼
 A      B      C
        │
        ▼
Consequence Ring
        │
        ▼
  Decision Ring
        │
        ▼
 Evidence Layer
        │
        ▼
Recommended Future
```

---

# 🔄 The OrbitRing Principle

```text
Traditional AI
--------------
Question
   ↓
Answer

OrbitRing
---------
Intent
   ↓
Options
   ↓
Evidence
   ↓
Decision
```

---

# 🌌 Why GitLab Orbit?

Could OrbitRing work with a simple repository parser?

**No.**

OrbitRing depends on understanding relationships, dependencies, ownership, architecture boundaries, and system-wide consequences. GitLab Orbit provides the repository intelligence required to reason about engineering decisions.

### Without Orbit
```text
AI guesses.
```

### With Orbit
```text
AI reasons using repository context.
```

Orbit powers:
* Validation Ring
* Future Ring
* Context Ring
* Consequence Ring
* Evidence Layer

Without Orbit, recommendations become assumptions.  
With Orbit, recommendations become evidence-backed decisions.

## GitLab Orbit Integration

OrbitRing dynamically queries repository relationships exposed through GitLab Orbit to support validation, consequence analysis, and evidence generation workflows. It uses Orbit through:

- Orbit Local
- DuckDB graph storage
- Schema discovery
- Knowledge graph traversal
- Repository relationship analysis
- Dependency-aware consequence evaluation

Example:

```bash
orbitring inspect
orbitring review --goal "Reduce checkout friction"
```

---

## Developer Impact

OrbitRing helps teams:

- Validate assumptions before implementation
- Explore multiple engineering paths
- Understand architectural trade-offs
- Reduce avoidable rework and technical debt
- Make evidence-backed decisions using GitLab Orbit context

---

# 🎭 Illustrative Analysis Example

The following example demonstrates how OrbitRing evaluates a hypothetical engineering goal using repository context and consequence-analysis workflows.

## Act 1 — Validate The Problem

![Dashboard](demo/screenshot-1.png)

### Developer Goal
```text
Reduce checkout friction
```

### OrbitRing Response
```text
Goal Partially Valid

Authentication contributes:
4%

Primary Bottleneck:
Payment Gateway Latency
```

### Immediate Outcome
```text
Estimated wasted effort avoided:
3 weeks
```

---

## Act 2 — Explore Possible Futures

![Options](demo/screenshot-2.png)

Prevent teams from spending weeks implementing the wrong solution.

OrbitRing doesn't reject ideas. OrbitRing explores futures.

| Option   | Description           | Status      |
| -------- | --------------------- | ----------- |
| Option 1 | Remove Authentication | Rejected    |
| Option 2 | Token Exchange        | Viable      |
| Option 3 | Session Optimization  | Recommended |
| Option 4 | Behavior-Based Trust  | Viable      |

Every option receives:
* Security Score
* Compliance Score
* Performance Score
* Cost Impact
* Complexity Score

Tradeoffs become visible instantly.

---

## Act 3 — Make The Decision

![Decision](demo/screenshot-3.png)

OrbitRing recommends:

### ✅ Option 3 — Session Optimization

Confidence Score: **91%**

Why?
* Lowest implementation effort
* 24% latency reduction
* No security regression
* No compliance violations
* Minimal operational risk

---

# 🔍 Evidence Layer

OrbitRing never says: *"Trust me."*  
OrbitRing says: *"Here's the evidence."*

Every recommendation is backed by:

### Repository Intelligence
* Source files
* Services
* APIs
* Dependencies
* Ownership mappings

### Operational & Architectural Intelligence
* Historical incidents & Telemetry data
* Cost projections
* Dependency graphs & Blast radius analysis
* Trust boundaries & System interactions

---

# 🏗️ The 6 Rings of Choice Architecture

### 1️⃣ Intent Ring
Capture human intent.

### 2️⃣ Validation Ring
Determine whether the proposed goal aligns with reality.

### 3️⃣ Future Ring
Generate alternative engineering futures.

### 4️⃣ Context Ring
Apply GitLab Orbit repository intelligence.

### 5️⃣ Consequence Ring
Calculate impacts, tradeoffs, and blast radius.

### 6️⃣ Decision Ring
Recommend the optimal path.

### 🧩 Evidence Foundation
Support every recommendation with verifiable evidence.

---

# 🏆 Why OrbitRing Is Different

Traditional AI:
Question → Answer

OrbitRing:
Goal → Validation → Options → Evidence → Decision

Traditional tools help teams build faster.

OrbitRing helps teams avoid building the wrong thing.

---

# ⚙️ Installation & Orbit Setup

OrbitRing MVP is designed to run against **Orbit Local** using a DuckDB knowledge graph. This provides the repository intelligence required without needing enterprise GitLab access.

1. **Clone & Install OrbitRing**
   ```bash
   git clone https://gitlab.com/gitlab-ai-hackathon/transcend/39209404.git
   cd OrbitRing
   
   pip install -r requirements.txt
   npm install
   ```

2. **Index Your Repository with Orbit Local**
   Install the Orbit CLI and index a sample repository to generate the DuckDB graph:
   ```bash
   orbit index ./sample-project
   ```

3. **Configure Environment**
   Create a `.env.local` file at the root:
   ```env
   VITE_ORBIT_LOCAL_DB_PATH=./orbit-graph.duckdb
   VITE_ENABLE_MOCK_ORBIT=true # Set to false to run live DuckDB queries
   ```

4. **Run the OS**
   ```bash
   python app.py
   ```
   *Then open `http://localhost:8000` in your browser.*

---

# 🚀 Future Vision

OrbitRing evolves into an Engineering Decision Operating System capable of:
* Architecture Intelligence
* Security & Compliance Intelligence
* FinOps Intelligence
* AI Agent Governance

A future where engineering teams don't just ship code.

They validate assumptions, explore possible futures, and choose the best path before code is ever written.

---


