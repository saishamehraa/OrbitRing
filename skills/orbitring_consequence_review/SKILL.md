---
name: orbitring_consequence_review
description: Validates engineering assumptions, generates alternative implementation paths, evaluates consequences using GitLab Orbit context, and recommends the best option with evidence.
---

# OrbitRing Decision Intelligence Skill

## When to use this skill

Use this skill when:

* A developer proposes a significant architectural or implementation change.
* A user asks "what happens if we change X?"
* An issue or merge request requires consequence analysis.
* Multiple implementation approaches exist and tradeoff analysis is needed.
* A `~consequence-review` label is applied.

## What this skill does

OrbitRing does not review code after a decision is made.
OrbitRing participates in engineering decisions before implementation begins.

The skill:

1. Extracts the developer's intent.
2. Validates assumptions using GitLab Orbit context.
3. Generates alternative implementation options.
4. Evaluates consequences for each option.
5. Recommends the optimal path.
6. Supports recommendations with evidence.

## Instructions
1. Extract the primary goal or architectural intent from the user's prompt or the Issue description.
2. Execute the OrbitRing Flow CLI locally to validate the goal and generate consequences.
3. Run the command: `orbitring review --goal "<extracted_goal>"`
4. Parse the terminal output and format it as a clean Markdown response.
5. Post the resulting Decision Intelligence Report back to the user.

## Expected Output

The skill produces:

* Validation Report
* Alternative Options
* Consequence Analysis
* Recommended Option
* Evidence Summary
* Implementation Guidance
