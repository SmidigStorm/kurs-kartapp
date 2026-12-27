# Sources

Where the rules come from. Text in quotation marks is the wording of the source. The full research is in
two reports from 2026-11-22: "Best practice for writing Gherkin feature files as requirements" and
"Ready-made agent skills for writing and reviewing Gherkin".

## The model (CAP, RULE)

- Seb Rose, 2021: "Each feature file describes some capability of the system being developed."
  https://cucumber.io/blog/bdd/gherkin-rules/
- Gherkin reference: "The purpose of the Rule keyword is to represent one business rule that should be
  implemented. It provides additional information for a feature."
  https://cucumber.io/docs/gherkin/reference/
- Seb Rose, 2021: "Without its examples, a rule may be ambiguous. Without a rule, an example lacks
  context."
- Cucumber docs: "If you have lots and lots of scenarios in one feature, you might actually be describing
  more than one feature." https://cucumber.io/docs/bdd/who-does-what/
- Seb Rose, 2020, on user stories: "Stories helped us decide what we want (and how to deliver it).
  Features document what we've got."
  https://cucumber.io/blog/bdd/user-stories-and-bdd-features-are-not-stories/
- The split test in CAP-2 ("each part is still a meaningful capability") and the rule that every example
  is below a `Rule` are this skill's own. The sources give signals for a split (size, focus, a background
  that does not fit) and leave `Rule` optional.

## The need, not the design (NEED)

- The NEED rules are this skill's own. They come from a decision of the owner on 2026-12-20: a requirement
  named "see the learning map as a metro map" stated a design choice as the need. The rules apply to the
  name of the requirement and to its rules what STEP-5 and the "declarative steps" of the Cucumber docs
  say for steps.

## Real data (EX-2, EX-3, EX-8)

- Cucumber docs: "Good BDD examples are concrete rather than abstract. They mention names of people and
  places, exact dates and amounts, and anything that is relevant to the problem domain of the software."
  https://cucumber.io/docs/bdd/examples/
- Gherkin reference: "Make your Background section vivid. Use colourful names, and try to tell a story."
- Seb Rose, the BRIEF principles, 2019: "Real data", and "Essential: The purpose of a scenario is to
  illustrate how a rule should behave. Any parts of a scenario that don't directly contribute to this
  purpose are incidental and should be removed."
  https://cucumber.io/blog/bdd/keep-your-scenarios-brief/
- Dan North, 2007: "The givens should define all of, and no more than, the required context".
  https://dannorth.net/blog/whats-in-a-story/
- Liz Keogh, 2011: an abstract Given-When-Then "is not a scenario. It's acceptance criteria".
  https://lizkeogh.com/2011/06/20/acceptance-criteria-vs-scenarios/

## Which examples (EX-4)

- Gojko Adzic, "Given-When-Then With Style": simple examples, then counter-examples, then the important
  boundaries. Boundaries are "situations when the meaning of a concept changes".
- Matt Wynne, 2015: "When the outcome (Then) is unclear, you don't have an example, you have a question."
  https://cucumber.io/blog/bdd/example-mapping-introduction/
- Matt Wynne, 2015: "A rule with many examples might be over-complex."

## Steps, background, outline (STEP, BG, OUT)

- Andrew Knight, "BDD 101: Writing Good Gherkin", 2017, and his guidelines for AI agents, 2026. The
  guidelines are in this folder as `knight-gherkin-guidelines.md` (MIT, copyright Pandy Knight, licence in
  `knight-LICENSE.txt`).
- Gherkin reference, on Background: keep it short, and "consider breaking up your set of scenarios into
  more Rules or more Features" when scenarios need different backgrounds.
- Cucumber docs, "Writing better Gherkin": declarative steps.
  https://cucumber.io/docs/bdd/better-gherkin/
