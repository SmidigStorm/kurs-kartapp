# Work items

One wish is one work item. The work item is a Markdown file: `.sdd/ITEM-<n>/item.md`. Use the next free number.

| File | Content | Written by |
|---|---|---|
| `.sdd/ITEM-<n>/item.md` | The wish, the story, the rules, the assumptions | `sdd-spec` |
| `features/<capability>.feature` | The same rules with their examples | `sdd-spec` |
| `.sdd/ITEM-<n>/plan.md` | How to build it | `sdd-plan` |
| `.sdd/ITEM-<n>/tasks.md` | The changes, in order | `sdd-tasks` |

## Template for `item.md`

```markdown
# ITEM-<n>: <title>

Status: Todo

Feature file: `features/<capability>.feature`

## Wish

> <the words of the person who asked>

## Story

As a <who>, I want <what>, so that <why>.

## Rules

- REQ-<n>.1: <the text of the rule>

## Assumptions

- <a guess that the pair told you to make>
```

`Status` is `Backlog`, `Todo`, `In Progress` or `Done`. Omit a section that has no content.

## The branch

The pair uses one branch for all its work.

- On `main`: create a branch, change to it, and tell the pair its name. Make a short name from the git user.
- On a different branch: stay there.

Do not push. Do not merge.

## The check of the rules

The rules are in `item.md` and in the feature file. Each skill after `sdd-spec` compares the ids and the texts.

- They agree: continue. Say nothing.
- They disagree: stop. Show the two texts and ask which one is correct. Then correct the other file.
