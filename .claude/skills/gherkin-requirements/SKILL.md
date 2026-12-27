---
name: gherkin-requirements
description: Write and review requirements as Gherkin feature files that a subject expert can read. Use when someone asks to write, draft, split, improve or review a requirement, a feature file, rules, scenarios, examples or acceptance criteria in Gherkin, or mentions .feature files, Cucumber, BDD, Example Mapping, Egenskap, Regel, Eksempel or kravfil. Covers the model (one requirement is one capability, its rules are what applies to it), examples with real data, step writing, and a review with a fixed report.
---

# Gherkin requirements

A feature file here is a requirement first and a test second. The reader is a subject expert who does not
program. Write so that the expert can say "correct" or "wrong" to each line.

## The model

Three levels, and each has one job.

| Level | Gherkin | What it is | Test |
| --- | --- | --- | --- |
| Requirement | `Feature` | One capability of the system: one thing that the system lets someone do. It is one activity of a flow. | Can a subject expert ask for it, and get it, on its own? |
| Rule | `Rule` | One thing that applies to that capability: a constraint, a limit or a policy. | Can a subject expert say "true" or "false" to the sentence? |
| Example | `Example` or `Scenario` | One concrete case that shows one rule, with real data. | Does it show the rule, or the edge of the rule? |

One feature file is one requirement, and one requirement is one activity of a flow: one thing that a
person does on the way to a result (`references/flow.md`). A flow has no steps of its own.

Three rules follow from the model. They are the most important rules in this skill.

1. **Split a requirement when each part is still a meaningful capability.** If you can cut a requirement
   in two and a subject expert can ask for each part on its own, they are two requirements and two files.
   A rule is not a capability: "a member can have five loans" is a rule of "Borrow an item", not a
   requirement of its own.
2. **Examples are vivid, not generic.** An example has a named person, real dates and real amounts from
   the domain. "A user has some loans" is not an example. "Kari has 5 loans" is.
3. **A requirement is the need, not the design.** It says what the system must do for a person. The form
   that the product gives it (a map, a card, a switch), how a person operates it, and how it is built are
   design, and they are not in the feature file. The test: can the design change while the person still
   gets what she asked for? Then the design is not a part of the requirement. See `NEED` in the rules.

## Before you write or review

1. Read `references/rules.md`. It has every rule with an id. You cite the ids in a review.
2. Read the files that give the language of the product, if they are there: `product.md`, the
   `domain.md` of the folder, and each `glossary.yaml` from the folder up to the root.
3. Read two or three feature files that are already there. Use their spoken language, their cast of
   persons and their words.
4. When the work gives a person something new to do, read `references/flow.md` and agree on the
   flow before you write a rule. One feature file is one activity of a flow. The user type that does
   the activity is a tag on the feature.

## To write a requirement

Work in this order. Do not write examples before the rules are agreed.

1. **Name the capability.** Verb and object, in the words of the domain: "Tilby plass", "Skrive ut en
   pasient". Apply the split test from the model. If the material holds more than one capability, say so
   and propose the files. Name what the person gets, not the form of the solution (NEED-1).
2. **List the rules as sentences.** Take them from the material that you were given. When the material
   describes a design (a screen, a sketch, a prototype), write the need that the design answers, and leave
   the design out (NEED-2 to NEED-4). Tell the person which design details you left out. Show the list to the
   person and wait for a yes, unless they told you to continue without it. When you continue without a
   yes, put `@draft` on each rule that nobody agreed to (RULE-9).
3. **Write the examples for each rule**: the rule in effect, the rule not in effect, and each side of each
   limit. See `EX-4` in the rules.
4. **Check the file** against `references/rules.md`, and run the tool of the repository if it has one
   (for example `grimoire build`) to make sure that it builds (FILE-8). When the build stops on an error in
   another file, parse your file alone with a Gherkin parser, and report the other error.
5. **Report**: the file or files, the rules with `@draft`, and a list of open questions.

Do not invent a rule, a limit or an outcome. When the material does not say what happens, that is an open
question. Write each open question in the feature file as a comment below the description of the feature
(FILE-9), and list it in your reply too. The site then shows the requirement as not ready for development.
The rules of a feature file are only rules that are agreed or marked `@draft`.

## To review

Read `references/review.md` and follow it. In short: read the language files first, parse the files,
make the cast list, check each file against the rules, check the files against each other, and give the
fixed report. Do not change a file
during a review unless the person asked for that.

## Reference files

- `references/rules.md`: the rules, each with an id and a level (MUST or SHOULD).
- `references/flow.md`: the flow, which comes before the rules: the files `flows.yaml` and
  `users.yaml`, a flow in a flow, the user types, and the rules FLOW-1 to FLOW-8.
- `references/review.md`: the review procedure and the format of the report.
- `references/example.md`: one requirement written well, and the same content written badly, with the
  faults named.
- `references/sources.md`: where each rule comes from, with the words of the source.
- `references/knight-gherkin-guidelines.md`: Andrew Knight's guidelines for AI agents (MIT), unchanged.
  Read it for formatting and step detail. Where it and `rules.md` disagree, `rules.md` wins. The
  differences are listed at the end of `rules.md`.
