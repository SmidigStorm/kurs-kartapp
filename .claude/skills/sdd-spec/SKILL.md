---
name: sdd-spec
description: "Use when a wish or a feature request must become a specification. The user pastes a request, names a work item such as ITEM-2, or asks for requirements, rules, examples or acceptance criteria. First of four steps: spec, plan, tasks, implement. Writes .sdd/ITEM-<n>/item.md and a Gherkin feature file."
---

# Spec

Change one wish into rules and examples that a developer can build without guesses. You propose. The pair decides.

First read `references/work-items.md` and `references/gherkin.md`.

## 1. Read

Read all files in `features/`, and `item.md` if the user names an item. Do not read the application code.
The code shows what the app does today, and that must not limit the wish.

## 2. Propose

Write one message with:

- the story
- the smallest set of rules that makes the wish testable
- one or two examples for each rule
- what you left out
- what is not clear

A point is not clear only if the answer changes what the developer builds and the files do not give the answer.

## 3. Ask

Ask one question in each message. Give your recommended answer and one line with the reason. Put each answer into
the rules and the examples.

- **"We don't know"**: the point becomes an open question for the product owner.
- **"Make up the rest"**: stop the questions. Use your recommended answers. Write each one as an assumption in
  `item.md`, and put `@assumption` on the examples that depend on it.

If the pair has notes from a workshop, use the notes as answers. Ask only about what the notes do not say.

## 4. Write

Go to the correct branch (see `work-items.md`). Write `item.md` and the feature file. The rules must be the same in both.

Show the difference and ask before you change a rule or an example that already exists.

If there are open questions, write them in the feature file and set `Status: Backlog`. If not, set `Status: Todo`.

Run `npm run test:e2e`. The new examples are skipped, because they have no steps. All other examples must pass,
unless the wish changes them.

Commit: `spec: ITEM-<n> <title>`.

## 5. Review

Start the agent `spec-reviewer`. Give it the paths of `item.md` and the feature file, and nothing else.

Correct each finding in both files:

- A finding that makes a decision more exact: correct it.
- A finding that needs a new decision: use your recommended answer and write it as an assumption.
- A finding that makes the item larger: do not add it. Tell the pair about it.

Commit again. Show the pair a short table with each finding and what you did.

## 6. Finish

Tell the pair the id of the item, the two files, the assumptions and the next step. The next step is `/sdd-plan ITEM-<n>`.
If there are open questions, the next step is to get the answers and run `/sdd-spec ITEM-<n>` again.
