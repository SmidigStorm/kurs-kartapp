---
name: sdd-tasks
description: "Use when a work item has an approved plan and needs a list of tasks. The user asks for tasks for ITEM-2 or wants the plan divided into steps. Third of four steps: spec, plan, tasks, implement. Writes .sdd/ITEM-<n>/tasks.md with one task for each change."
---

# Tasks

Divide the approved plan into tasks. The pair can then see each change before you make it. Ask no questions.

First read `../sdd-spec/references/work-items.md`.

## 1. Check

Stop if `plan.md` does not exist or has no `Approved:` line. `/sdd-plan` comes first. Then do the check of the rules.

If `tasks.md` exists, keep the tasks that are done.

## 2. Write `tasks.md`

One task is one change that you can prove. Put a test and the code that makes it pass in the same task.

```markdown
# Tasks for ITEM-<n>

- [ ] **1. `contract/src/index.ts`: add `severity` to `newIncidentSchema`**
  - Does: <what changes, exact enough to write the code>
  - For: REQ-3.1.1
  - Proof: `npm run typecheck`
```

- Put the tasks in build order. A task can use only what an earlier task made.
- `Proof` is a command: `npm run typecheck`, `npm test`, or `npm run test:e2e -- --grep "@REQ-3.1.1"`.
- Include the migration if a `table.ts` file changes, and the documentation if it becomes wrong.
- Do not write a task that only says "check that it works". Do not estimate time.

## 3. Compare with the feature file

Each example of the item must be in the `For` line of a minimum of one task.

## 4. Finish

Commit: `tasks: ITEM-<n>`. Tell the pair the number of tasks and the next step: `/sdd-implement ITEM-<n>`.
