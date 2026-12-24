---
name: sdd-plan
description: "Use when a work item has a finished specification and needs a plan. The user asks to plan ITEM-2, asks how to build it, or wants to compare solutions. Second of four steps: spec, plan, tasks, implement. Compares two solutions, the pair selects one, and the skill writes .sdd/ITEM-<n>/plan.md."
---

# Plan

Decide how to build one work item. The specification says what to build. The plan must not add, remove or change a rule.

First read `../sdd-spec/references/work-items.md`.

## 1. Check

Stop and tell the pair what to do if:

- the item has no feature file: `/sdd-spec` comes first
- the feature file has a `# QUESTION:` comment: the question needs an answer first

If `plan.md` exists, ask if the pair wants to keep it. Then do the check of the rules.

## 2. Read

Read the item, the feature file, `CLAUDE.md`, the steps in `e2e/`, and the code from the screen to the database
that the examples touch. Read the unit tests of that code.

## 3. Compare two solutions

- **The small one**: the smallest change that makes all examples pass.
- **The other one**: a different solution that is better in some way.

If there is no real alternative, say so and show one solution.

For each solution, write what changes, what can break and what it does not solve. Recommend one and give the reason.
Do not estimate time.

## 4. Ask

Ask one question: which solution? The answer is also the approval.

## 5. Write `plan.md`

```markdown
# Plan for ITEM-<n>

## Solution
<two or three sentences>

Rejected: <the other solution, and why>

## Files
| File | Change |
|---|---|
| `backend/src/incidents/repository.ts` | <what changes> |

## Risks
- <what can go wrong>

Approved: <date>
```

List each file that changes, with its unit test and its steps in `e2e/`. Commit: `plan: ITEM-<n>`.

## 6. Finish

Tell the pair the solution, the risks and the next step: `/sdd-tasks ITEM-<n>`.
