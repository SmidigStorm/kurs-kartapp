# Feature files

The feature file is the requirement and the test. Grimoire shows it: `npm run requirements`.

Each feature file is in the folder of its domain, for example `features/incidents/edit-report.feature`. A new domain is a
new folder with a `domain.md`. `flows.yaml` has what people do: features in an order.

```gherkin
@REQ-3 @road-user @edit-report
Feature: Edit a report
  A road user corrects a report that is wrong.

  # QUESTION: Can a person edit a report that somebody else wrote?
  # Owner: Product owner

  @REQ-3.1
  Rule: An edited report must have a type and a description

    @REQ-3.1.1
    Example: Ola corrects the description
      Given an "Accident" is reported at "Majorstuen" with the description "Two cras"
      And Ola has the map open
      When he changes the description at "Majorstuen" to "Two cars"
      Then he sees the description "Two cars"
```

## Tags

- `@REQ-3` is on the feature. Use the next free number in `features/`.
- `@REQ-3.1` is on the rule. `@REQ-3.1.1` is on the example.
- `@road-user`, `@operator` or `@crew` is on the feature. It says who does this. The user types are in `users.yaml`.
- `@edit-report` is the name of a folder in `openspec/changes/`. It is on the feature, the rule or the example that the
  change adds. Use it only when the work has a folder there.
- `@assumption` is on each example that depends on a guess.
- Do not change or use again an id that is in use.

## One feature is one capability

Give the feature and the file the name of the capability: `edit-report.feature`. Do not use the name of the change.

If the wish changes a capability that has a feature file, change that file. Put the tag of the change on what is new.

## Open questions

Write each open question as a comment below the description of the feature. Use the format in the example:
`# QUESTION:` and then, on the next line, `# Owner:`. Grimoire shows the feature as not ready.
Remove the comment when the question has an answer. The answer becomes a rule or an example.

## Good examples

- Use the steps that the other feature files have. Write a new step only for new behaviour.
- Use real values: "Ola", "Majorstuen", "Accident". Do not write "a user" or "a place".
- Write what the person does and sees. Do not write buttons, fields, addresses or code names.
- Use one `When` in each example.
- Write a `Then` that a person can check on the screen.
- Write an example for the unhappy path of a rule, if the rule has one. The person must see a result.
- Write an example for the empty case when the app shows a list or a set of dots.
- Do not write an example that only says that something is absent. It also passes on an empty page.
