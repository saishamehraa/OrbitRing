# OrbitRing Demo Script & Strategy

## Recommended Video Structure
**30 sec** — Problem ("Teams debate decisions without evidence")
**60 sec** — Live analysis ("Reduce checkout friction")
**45 sec** — Alternative futures + recommendation
**30 sec** — Evidence layer + Orbit integration
**15 sec** — Repository structure (`agent.yaml`, `SKILL.md`, Orbit integration)

---

## 1. Introduction (0:00 - 0:30)

**Action:** Show the OrbitRing architecture diagram.

**Script:**
"Welcome to OrbitRing. Engineering decisions have consequences, but developers often can't see them until after code is merged. OrbitRing is an Engineering Decision Intelligence workflow powered by GitLab Orbit that helps developers evaluate architectural choices before implementation by combining repository intelligence, consequence analysis, and evidence-backed recommendations."

---

## 2. The Problem & Validation Ring (0:30 - 1:15)

**Action:** Open the OrbitRing dashboard. Enter the goal: 'Reduce checkout friction' and click Analyze.

**Script:**
"Let's say a developer wants to reduce checkout friction by modifying authentication behavior. Without repository context, that may seem like the right place to optimize. OrbitRing uses GitLab Orbit graph data together with consequence-analysis heuristics to evaluate the assumption, identify related components, and surface evidence about where friction may actually originate. The goal is to help teams validate assumptions before investing engineering effort."

---

## 3. The Future Ring (1:15 - 2:00)

**Action:** Scroll to the generated alternatives.

**Script:**
"Instead of returning a single answer, OrbitRing generates multiple implementation paths. Each option is evaluated across factors such as security, performance, compliance, cost, and implementation complexity. This allows teams to compare trade-offs and understand the consequences of different engineering decisions before committing to a solution."

---

## 4. Decision & Evidence (2:00 - 2:45)

**Action:** Open the recommended option and Evidence section.

**Script:**
"OrbitRing traces impacted files, services, and architectural relationships from GitLab Orbit and presents supporting evidence for each recommendation. The Evidence Layer helps developers understand why a recommendation was made, which repository assets were involved, and what dependencies may be affected. This transforms architectural discussions from opinion-driven debates into evidence-backed decisions."

---

## 5. Conclusion (2:45 - 3:00)

**Action:** Show the repository structure, including agent.yaml and SKILL.md.

**Script:**
"OrbitRing demonstrates how GitLab Orbit can move beyond code understanding and become a foundation for engineering decision intelligence. By validating assumptions, exploring alternatives, analyzing consequences, and presenting evidence, OrbitRing helps teams make better architectural decisions earlier in the software development lifecycle."

---

## 6. Common Questions for Judges

**Q: How does Orbit actually help?**
> "Orbit provides repository context and dependency relationships. OrbitRing uses that context to validate assumptions, identify impacted components, and support consequence analysis with evidence from the codebase."

**Q: Is OrbitRing generating code?**
> "No. OrbitRing operates before implementation. Its purpose is helping teams choose the right solution before writing code."

**Q: Why isn't a normal AI chatbot enough?**
> "A chatbot gives answers. OrbitRing evaluates alternatives. It helps teams compare possible implementation paths and understand trade-offs before committing engineering effort."
