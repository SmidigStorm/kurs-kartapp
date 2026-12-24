---
name: sdd-implement
description: "Use when a work item has a list of tasks and must be built. The user asks to implement ITEM-2, to build the tasks, to continue, or to make the examples pass. Last of four steps: spec, plan, tasks, implement. Builds each task with the test first, runs all checks and marks the item as done."
---

# Implement

Build the tasks in `tasks.md`, one at a time, until all examples of the item pass.

First read `../sdd-spec/references/work-items.md`.

## 1. Check

Stop if `tasks.md` does not exist. `/sdd-tasks` comes first. Stop if there are changes that are not committed and
do not belong to this item. Show them to the pair.

Do the check of the rules. Set `Status: In Progress` in `item.md`.

To continue earlier work, run `npm run test:e2e -- --grep "@ITEM-<n>\b"`. The test results show what is done.

## 2. Build each task

1. Write the test. Run it. It must fail because the behaviour is missing, not because of an error in the test.
2. Write the smallest code that makes the test pass.
3. Clean the new code. Run the proof of the task again.
4. Mark the task in `tasks.md`. Commit: `ITEM-<n>: <task>`.

Do not make a test weaker so that it passes. Do not skip a test. Do not change an example to agree with the code.

## 3. Run all checks

`npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e`. All must pass. No example of the item can be skipped: a
skipped example has a step with no code.

## 4. If something fails

| Problem | Action |
|---|---|
| The code is wrong | Correct it. Stop after three attempts and show the error |
| The example does not agree with its rule | Correct the example, and tell the pair |
| The rule seems wrong | Build the rule. Tell the pair about the doubt first in your report |
| The plan does not agree with the code | Stop and tell the pair why |

## 5. Finish

Set `Status: Done` and commit. Tell the pair what you built, the test results, and what they must know.
Recommend that they try it with `npm run dev` and look at `npm run requirements`.
