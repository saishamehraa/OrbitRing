# OrbitRing Demo Script & Strategy

## Recommended Video Structure
**30 sec** — Problem ("Teams debate decisions without evidence")
**10 sec** — Quick Orbit Validation (`orbitring inspect`)
**50 sec** — Live analysis ("Reduce checkout friction")
**30 sec** — Evidence layer + Orbit integration
**45 sec** — Alternative futures + recommendation
**15 sec** — Repository structure (`agent.yaml`, `SKILL.md`, Orbit integration)

---

## 1. Introduction (0:00 - 0:30)

**Action:** Show the OrbitRing architecture diagram.

**Script:**
"Engineering teams spend hours debating solutions, but often discover the consequences only after code is merged. Welcome to OrbitRing. OrbitRing is an Engineering Decision Intelligence Agent powered by GitLab Orbit that helps developers evaluate architectural choices before implementation by combining repository intelligence, consequence analysis, and evidence-backed recommendations."

---

## 2. Orbit Context Validation (0:30 - 0:40)

**Action:** Run `orbitring inspect` in the terminal and show the output for 2-3 seconds:
```text
ORBITRING SCHEMA INSPECTOR

Status: Connected

Tables Found: 4

File
Directory
gl_definition
gl_edge
```

**Script:**
"Before analysis begins, OrbitRing verifies connectivity to the GitLab Orbit knowledge graph and discovers the available repository context."

---

## 3. The Problem & Validation Ring (0:40 - 1:25)

**Action:** Open the OrbitRing dashboard. Enter the goal: 'Reduce checkout friction' and click Analyze.

**Script:**
"Let's say a developer wants to reduce checkout friction by modifying authentication behavior. Without repository context, that may seem like the right place to optimize. OrbitRing uses GitLab Orbit graph data together with consequence-analysis heuristics to evaluate the assumption, identify related components, and surface evidence about where friction may actually originate. The goal is to help teams validate assumptions before investing engineering effort."

---

## 4. Evidence Before Decisions (1:25 - 1:55)

**Action:** Scroll down and open the Evidence Layer and UI Simulation.

**Script:**
"OrbitRing traces impacted files, services, and architectural relationships from GitLab Orbit and presents supporting evidence for each path. The Evidence Layer helps developers understand which repository assets are involved, what dependencies may be affected, and how architectural relationships influence the recommendation. This transforms architectural discussions from opinion-driven debates into evidence-backed discussions."

---

## 5. Alternative Futures & Recommendation (1:55 - 2:45)

**Action:** Scroll to the generated alternatives and click the recommended Option 3.

**Script:**
"Instead of returning a single answer, OrbitRing generates multiple implementation paths. Each option is evaluated across factors such as security, performance, compliance, cost, and implementation complexity. Based on the Orbit evidence, it recommends the strongest path. This allows teams to compare trade-offs and understand the consequences of different engineering decisions before committing to a solution."

---

## 6. Conclusion (2:45 - 3:00)

**Action:** Show the repository structure on screen:
```text
agents/
  orbitring/
    agent.yaml
    AGENT.md

skills/
  orbitring_consequence_review/
    SKILL.md

orbitring_flow/
```

**Script:**
"OrbitRing is packaged as a reusable GitLab Duo Agent with supporting skills and Orbit-powered analysis workflows. AI has made software creation faster. OrbitRing helps make software decisions smarter."

---

## 7. Common Questions for Judges

**Q: How does Orbit actually help?**
> "Orbit provides repository context and dependency relationships. OrbitRing uses that context to validate assumptions, identify impacted components, and support consequence analysis with evidence from the codebase."

**Q: Is OrbitRing generating code?**
> "No. OrbitRing operates before implementation. Its purpose is helping teams choose the right solution before writing code."

**Q: Why isn't a normal AI chatbot enough?**
> "A chatbot gives answers. OrbitRing evaluates alternatives. It helps teams compare possible implementation paths and understand trade-offs before committing engineering effort."

**Q: Why couldn't I just query Orbit directly?**
> "Orbit gives repository intelligence. OrbitRing adds a decision layer on top of that intelligence. Orbit tells us what exists and how things relate. OrbitRing helps determine which engineering path is most appropriate given those relationships."
