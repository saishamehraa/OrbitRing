# OrbitRing Demo Script

## 1. Introduction (0:00 - 0:30)
* **Action:** Show the OrbitRing Agent Architecture Diagram (`docs/orbitring-architecture.png`).
* **Script:** "Welcome to OrbitRing. Engineering decisions have consequences, but developers often can't see them until after code is merged. OrbitRing is a Decision Intelligence Agent powered by GitLab Orbit that lets developers simulate the impact of architectural choices before writing a single line of code."

## 2. The Problem & Validation Ring (0:30 - 1:15)
* **Action:** Open the OrbitRing dashboard. Type the goal: `"Reduce checkout friction."` and click Analyze.
* **Script:** "Let's say a developer wants to reduce checkout friction by removing authentication middleware. Without Orbit, this might sound like a good idea. But OrbitRing combines Orbit graph context with consequence-analysis heuristics. It discovers that Authentication only accounts for 4% of latency, while the Payment Gateway causes 82%. OrbitRing instantly flags the original intent as flawed, avoiding 3 weeks of wasted engineering effort."

## 3. The Future Ring (1:15 - 2:00)
* **Action:** Scroll down to Act 2 — Explore Possible Futures.
* **Script:** "Instead of just saying no, OrbitRing generates alternative futures. Here we see four options, each scored on Security, Compliance, Performance, Cost, and Complexity based on real repository data. OrbitRing evaluates each option across security, performance, cost, compliance, and implementation complexity before recommending the strongest path."

## 4. Decision & Evidence (2:00 - 2:45)
* **Action:** Click on "Option 3" and open the Evidence Layer and UI Simulation.
* **Script:** "OrbitRing traces impacted files, services, and architectural dependencies from GitLab Orbit and presents evidence supporting each recommendation. It provides a full Evidence Layer citing dependent services and historical incidents (like INC-402). It even provides a Visual Impact Simulation so product managers can see exactly how the user flow will change."

## 5. Conclusion (2:45 - 3:00)
* **Action:** Show the repository structure with `agent.yaml` and `SKILL.md`.
* **Script:** "OrbitRing isn't just a prototype; it's a fully defined GitLab AI Agent ready for the Catalog. By moving decision intelligence to the very beginning of the development lifecycle, OrbitRing ensures engineering teams build the right thing, the first time."
