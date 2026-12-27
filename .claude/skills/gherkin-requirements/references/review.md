# Review

A review says where the feature files break the rules in `rules.md`, and what to write in place of the
faulty text. It changes no file unless the person asked for that.

## Procedure

1. **Read the language first.** `product.md`, each `domain.md` and each `glossary.yaml` in scope. Without
   them you cannot judge the words.
2. **Parse the files.** Run the tool of the repository (`grimoire build`) or a Gherkin parser. The build
   writes the site to the `output` folder of `grimoire.yaml`. When git ignores that folder, the build does
   not change the files under review. When git does not ignore it, build a copy in a temporary folder.
   Each error of the parser or of the tool is a FILE-8 finding, and it is the first finding for its file.
   When another rule names the same fault, name that id in the text (an id used twice is FILE-2). When
   the build stops on the first error, fix nothing: parse each file alone with a Gherkin parser, so that
   you see the errors of all the files. A form that the parser and the tool accept, and that no rule
   covers, is not a finding.
3. **Make the cast list.** Each named person in the files, the files where the person is, and the part and
   the facts that each file gives the person. When the repository keeps a cast list, check against it.
4. **Check each file** against the rules, in this order, because an early fault makes later ones:
   1. CAP: is the requirement one capability? Must it be split?
   2. NEED: does the name, a rule or an example state a design choice, a device or a technical means as
      if it were the need? Propose the need in its place, and say where the design detail goes (NEED-7).
   3. RULE: is each rule a sentence that can be true or false, with its limit? Is each example below a rule?
   4. EX: does each example show one rule, with real data and an outcome that can be checked? Which
      examples are missing (EX-4)?
   5. STEP, BG, OUT: the steps, the background, the outlines.
   6. LANG, FILE: the words and the conventions.
5. **Check the files against each other.** A review of one file at a time does not find these:
   - two requirements that are the same capability, or that overlap,
   - a rule that is written in two requirements,
   - a rule that lies in the wrong requirement (RULE-8), or a requirement in the wrong domain (CAP-6),
   - one word that means two things, or two words for one thing,
   - an id that is used twice,
   - persons whose names, parts or facts change from file to file (use the cast list).
6. **Write the report** in the format below.

## What to report, and what to leave

- Report a fault only with the rule id, the place and the text. No fault without a quote. The ids are in
  `rules.md`.
- For each fault, write the text that must replace it. A finding with no proposal is half a finding.
- When the fault is that something is not agreed, write the question. The proposal is then a draft that
  makes the question concrete, with a placeholder for each value that nobody has stated (RULE-6). Never
  invent the answer.
- Do not report taste. If no rule covers it, leave it.
- A MUST fault is a fault. A SHOULD fault is a proposal. Keep them apart.
- One finding is one rule id at one place. A place is the `Feature` line, one `Rule` line, one example,
  one `Background` or one `Examples` table. When the same fault is on several lines of one place, it is
  one finding, and you list each line. When it is in two places, it is two findings. A finding across the
  files is one finding for each group of files that the fault joins.
- Count each fault once, under the first rule id in the order of step 4. Name the other ids in the text.
  When the fix of one fault removes another fault, report only the first, and say what else it fixes.
  Then two reviewers of the same files give the same counts.

## Format of the report

Write the report in the spoken language of the person who asked. Write each proposed text in the spoken
language of the files. Start with the table, then the findings across the files, then the findings per
file, then the open questions. When the person asks for another order, use that order.

- Put the files in this order: a file with a FILE-8 finding first, then a file with a CAP finding, then
  by the number of MUST findings, most first.
- In a file, put the MUST findings first and then the SHOULD findings, each in the order of step 4.
- "Missing examples" in the table is the number of examples that EX-4 asks for and that are not in the
  file.

The content of this sample is invented, for a library. Take each line, each place and each count of a
real report from the files that you read.

```markdown
## Summary

| Requirement | Split? | MUST | SHOULD | Missing examples |
| --- | --- | --- | --- | --- |
| REQ-2 Låne en bok | no | 2 | 1 | 1 |
| REQ-5 Reservere og hente en bok | yes: 2 capabilities | 1 | 0 | 0 |

## Across the files

- **LANG-1** "lån" (REQ-2) and "utlån" (REQ-3, REQ-6) are used for the same thing. Choose one.

## REQ-2 Låne en bok (`utlan/lane-bok.feature`)

1. **OUT-2 MUST**, line 17: `Så <resultat>`
   The whole step is a placeholder, so the outline does not say what happens.
   Write one example per outcome, for instance:
   `Så er lånet avvist`

2. **EX-4 SHOULD**, rule REQ-2.1: no example for the fifth loan, the last one inside the limit.
   Add: "Det femte lånet går gjennom".

## Open questions

- REQ-2.2: can a member borrow a book that another member has reserved?
  Draft: not agreed. `Regel: En reservert bok kan bare lånes av medlemmet som reserverte den, i <antall dager> etter at den kom inn`
```

End with the open questions. They go to the person. When the person asked you to change the files, write
each question also as a comment in its feature file (FILE-9).
