# Rules

MUST is a rule that a file must follow. SHOULD is a rule to follow unless there is a reason that you can
state. Cite the id in a review.

## CAP: the requirement is one capability

- **CAP-1 MUST** A `Feature` is one capability of the system: one thing that the system lets a person or
  another system do. Not a screen, a component, a user story or an issue. Judge the content, not the
  name. A file with one capability and a name with no verb ("Application deadline") breaks LANG-6, not
  CAP-1. A file whose rules all change the outcome of a capability in another file is not a capability
  (CAP-3).
- **CAP-2 MUST** Split the requirement when each part is still a meaningful capability. Apply two tests to
  each part. Both must give yes:
  1. Can a subject expert ask for part A, and get it, without part B?
  2. Does part A have its own trigger? A person or another system starts it, at a time that it chooses,
     and gets a result from it.

  If both are yes, they are two requirements in two files.
- **CAP-3 MUST NOT** Do not split off a part that is not a capability on its own. A part with no trigger of
  its own is a rule: it changes the outcome of a capability that something else started. A limit, an error
  message, a receipt that is sent because of the action, or a mark that the system sets, is a rule.
  Examples: "The referrer gets a receipt when the referral is received" has no trigger of its own, so it is
  a rule of "Receive a referral". "The patient reads the treatment plan in the patient portal" has its own
  trigger (the patient opens the portal), so it is a capability.
- **CAP-4 SHOULD** Look for these signals of a requirement that holds more than one capability:
  - The name has "and" ("og") between two verbs or two objects.
  - The rules fall in groups that do not use the same words or the same state.
  - A `Background` fits only some of the rules.
  - There are more than about six rules or twelve examples.

  A signal is not a fault. When a signal fires and the split test of CAP-2 gives no, keep one requirement.
  When the name has two verbs, name it with the verb of the capability.
- **CAP-5 SHOULD** Write one or two sentences under the name that say what the capability is for. Do not
  write a user story there ("As a ... I want ... so that ..."). A story is for planning work. A feature
  file says what the system does now.
- **CAP-6 MUST** One `Feature` in one file. The file lies in the folder of the domain that owns the
  capability.
- **CAP-7 SHOULD** A behaviour that several capabilities use, and that passes the tests of CAP-2, is a
  requirement of its own. The others name it in their description and do not repeat its rules. A rule that
  applies to several capabilities, and has no trigger of its own, is written once, in the requirement that
  it belongs to most. The others name that rule by its id in their description.

## NEED: the requirement is the need, not the design

A requirement says what the system must do for a person. How the system shows it, and how it is built,
is design. The design can change while the need stays the same.

- **NEED-1 MUST** Name the requirement after what the person gets, not after the form that the product
  gives it. "Se hva jeg har lært" is a need. "Se læringskartet som metrokart" names a design: the metro
  map is one way to show it. The test: can the team replace the design with a different one, and the
  person still gets what she asked for? If yes, the design is not a part of the requirement.
- **NEED-2 MUST NOT** Do not write a design choice as a rule, in the title of the rule or in the text below
  it. A design choice is: a visual form (map, card, table, column, colour, icon, filled or hollow mark),
  a component (switch, banner, panel, dialog, menu), a layout (left, right, above, below), and how a
  person operates it (click, hover, focus, first touch and second touch, scroll). Write what the person
  can see or do: "Personen ser hvilke noder hun har lært", not "En node personen har lært, er fylt".
- **NEED-3 MUST NOT** Do not write a rule or an example for a device or a screen size (phone, touch
  screen, narrow screen). That the product works on each device is a quality of the design, not a
  requirement of its own.
- **NEED-4 MUST NOT** Do not write the technical means as the need: where the data is stored, a file, a
  format, an address, a protocol, a status code. Write the outcome that the subject expert asks for:
  "Søkemotorer finner læringskartet", not "Læringskartet står i sitemapen". A technical thing is a part
  of the requirement only when the subject expert asks for it by name, and the rule is about it.
- **NEED-5 MUST** Keep what the subject expert must agree to, also when it looks like a detail:
  - a limit or a number that changes what the person gets ("the list has at most four nodes", "an
    invitation lasts seven days"),
  - who can see or do what,
  - the order or the choice that the system makes for the person ("the easiest node comes first"),
  - a text that the person reads, when the wording itself is agreed.
- **NEED-6 SHOULD** When you cannot tell if a detail is a decision about the product or a choice of the
  design, ask. Write it as an open question (FILE-9). The test of NEED-1 gives the answer in most cases.
- **NEED-7 SHOULD** A design choice that leaves a requirement is not lost. It goes where the repository
  keeps its design: a design document of the change, a record of a design decision, or the prototype.
  The requirement does not point to it.
- **NEED-8 SHOULD** A test can check a design detail without an example in a feature file. An example is
  for a rule that a subject expert agreed to. When a rule leaves the requirement because it is design,
  its examples leave too, and the tests that prove the design stay as plain tests.

## RULE: a rule is what applies to the capability

- **RULE-1 MUST** Each example is below a `Rule`. A requirement with examples and no rule has not said
  what it requires.
- **RULE-2 MUST** A rule is one full sentence that a subject expert can call true or false: "A member can
  have at most five loans at a time", "Bare en lege kan ordinere". Not a heading ("Loan limits"), and not
  a question.
- **RULE-3 MUST** A rule is general. It names no person and no single case. The examples below it are
  specific.
- **RULE-4 SHOULD** Put the real limit in the rule: "within 10 working days", "at most 20 modules". A
  rule that says "within the deadline" hides what the expert must agree to.
- **RULE-5 MUST** One rule is one constraint. Two constraints in one sentence are two rules, unless one
  has no meaning without the other. Look for "and", "but", "and then" and lists. The test: can an expert
  agree to one part and not to the other? If yes, there are two rules. Two conditions joined with "or" that
  give the same outcome ("a patient with an exemption card or under 16 pays nothing") are one rule.
- **RULE-6 MUST NOT** Do not invent a rule. When the material implies a rule and does not state it, ask.
  You can add a draft of the rule to the question, to make the question concrete. Write each value that
  nobody has stated as a placeholder in angle brackets, `<number of days>`, and mark the draft "Draft: not
  agreed". Never fill in a value that nobody has stated.
- **RULE-7 SHOULD** Put the rules in the order that a reader meets them: the normal case first, then the
  limits, then what happens when something is wrong.
- **RULE-8 MUST** A rule lies in the requirement whose outcome it changes. A rule in REQ-4 that changes
  only what happens when a person does the action of REQ-2 belongs in REQ-2. Move it, and keep its id
  free (FILE-3): the rule gets the next free id in REQ-2. A rule that changes the outcome of several
  requirements follows CAP-7.
- **RULE-9 MUST** When you write a file without a yes to its rules (step 2 of writing in `SKILL.md`), put
  the tag `@draft` on each rule that nobody agreed to. A reader then sees which rules are proposals. A
  review does not count `@draft` as a fault. It lists each rule with `@draft` in the open questions.

## EX: an example shows one rule with real data

- **EX-1 MUST** One example shows one rule. An example that needs two rules to explain its outcome belongs
  to neither. Make the rule that it is really about, or split the example.

  The test for each `Then`, `And` and `But` step in the outcome: read the sentence of the rule. Does the
  step show the outcome that the rule names, or show it in a different form (the message that says the
  loan is refused, the task that asks for the approval that the rule requires)? Then the step belongs to
  the example. Does the step show a consequence that the sentence of the rule does not name (a warning to
  a third person, an entry in a log, a count that changes)? Then the step shows a second rule. Remove the
  step, or report the second rule (RULE-6).
- **EX-2 MUST** Use real, concrete data: a named person, a real date, a real amount, a real name of a
  thing in the domain. Not "a user", "some value", "a valid date", "User A", "foo" or "test".
  The person whose case the example is about has a name. A person who only acts can be named by the role
  ("the nurse", "the head of department"), and so can a person when the rule is about the role ("Only a
  doctor can prescribe"). After the first step with the name, "she" or the role is correct.
- **EX-3 MUST** Keep a value only when the rule needs it. The test: does the outcome change when this
  value changes? If yes, the value is essential and must be concrete. If no, remove it. Keep at most one
  such value when it makes the story easy to read. A password, an internal id, a time of day or a year is
  noise unless the rule is about it.
- **EX-4 SHOULD** Give each rule these examples:
  - one where the rule is in effect, in its simplest form,
  - one where the rule gives the other outcome,
  - one on each side of each limit in the rule: the last case inside the limit and the first case outside
    it. For "at most five loans", the fifth loan is accepted and the sixth is refused. For "within 7 days",
    day 7 is inside and day 8 is outside. Count the limit in the outcome, not in the state in `Given`.
  - for a rule that calculates a value, one example for each way that the calculation can go, and one
    where a date or an amount crosses a boundary (a weekend, the end of a month, a rounding).

  Two or three examples are normal. An obvious rule can have one. More than about ten, or examples of
  different shapes, means that more than one rule is there.
- **EX-5 MUST** The name of an example says what is special about this case: "The sixth loan is refused".
  Not "Happy path", "Test 2" or the rule again.
- **EX-6 MUST** The outcome is something that a person can see or check: what changed, what the person
  sees, what the system says. Not "it works" or "the request is handled correctly".
- **EX-7 MUST** The data is true to the domain and true to itself. A date that is called a Monday is a
  Monday. A sum is the sum of its parts. A deadline of ten working days is counted right. A person has the
  same facts in every file. Check the world of the product: its own rules, its dates and its cast. When
  the data seems wrong for the real domain (a law, a real register), that is an open question, not a
  fault.
- **EX-8 SHOULD** Use a small, fixed cast of persons across the product, and give each a part: the same
  patient, the same nurse, the same doctor. A reader then knows them. Take names that fit the place where
  the product is used.
- **EX-9 MUST NOT** Do not make the example depend on data that changes outside it: today's date, the
  number of rows in a real system, a real customer id.
- **EX-10 MUST** An example with no agreed outcome is a question, not an example. Report it as an open
  question.

## STEP: the steps of an example

- **STEP-1 MUST** One `When` in an example: the one thing that happens. Two actions are two examples, or
  the first action is a state and belongs in `Given`.
- **STEP-2 MUST** `Given` is a state, not a list of actions: "Kari has 5 loans", not "Kari logs in, opens
  the catalogue and borrows five books".
- **STEP-3 MUST** `Then` is the outcome and only the outcome. No new action in `Then`.
- **STEP-4 MUST** Keep the order Given, When, Then. Do not start a second round in the same example.
- **STEP-5 MUST** Say what happens, not how a person does it on a screen. No button, field, page, click,
  selector, endpoint, table or status code, unless the rule is about that thing.
- **STEP-6 MUST** Write in the third person, with the name or the role: "Kari borrows", "the member
  borrows". Not "I".
- **STEP-7 SHOULD** Write in the present tense, and write the outcome as a fact: "the loan is refused".
- **STEP-8 SHOULD** Three to five steps in an example. More than seven means too much detail or more than
  one rule.
- **STEP-9 SHOULD** Use `And` for one more state or one more outcome. Use `But` only for an outcome that
  the reader may not expect. Each step says one thing. Do not use the `*` keyword: the reader must see if
  the step is a state, an action or an outcome.
- **STEP-10 SHOULD** Put a value in double quotes when it is a text that the system holds or shows: a
  name, a message, a title. Write numbers and dates without quotes.
- **STEP-11 SHOULD** Use a data table in a step for a list of things, and a doc string for a text of more
  than one line.
- **STEP-12 MUST** Each step is a sentence. "And frikort: <frikort>" is a label, not a step. Write "And
  Kari has an exemption card" or "And Kari has no exemption card".

## BG: background

- **BG-1 MUST** A `Background` holds only a state that every example in its scope needs. A `Background`
  below a `Rule` is for that rule alone.
- **BG-2 SHOULD** At most four lines. It must fit on the screen with the first example.
- **BG-3 MUST NOT** Do not hide in the `Background` a value that decides the outcome of an example. This
  applies to a `Background` below a `Rule` too. A general limit, such as a number of days or a price, goes
  in the sentence of the rule (RULE-4). A specific case, such as a date, a person or an appointment, goes
  in each example that it decides. The `Background` keeps only the state that does not decide an
  outcome.
- **BG-4 SHOULD** When a `Background` fits only some rules, see CAP-4.

## OUT: scenario outline

- **OUT-1 MUST** Use an outline only when the same rule applies in the same way and only values change.
- **OUT-2 MUST NOT** Do not put a whole step in a placeholder (`Then <outcome>`). The step text must say
  what kind of thing happens. If the rows need different steps, they are different examples. This is also
  true for a part of a step: when one row says "a task" and another says "no task", the rows show different
  outcomes and are different examples.
- **OUT-3 SHOULD** Give each `Examples` table a name when there is more than one, and group the rows by
  what they show ("Inside the limit", "Outside the limit").
- **OUT-4 SHOULD** Each row shows something that no other row shows. Keep the limits and their neighbours.
  Remove rows that only repeat.

## LANG: the language of the domain

- **LANG-1 MUST** Use the terms of the glossary, and one term for one thing. Do not change between "order"
  and "purchase" for the same thing.
- **LANG-2 MUST NOT** Do not use a word that the glossary lists under `avoid`, in the sense of the term.
  - The ban is for that sense only. When "time" is under `avoid` for "Appointment", "an hour" is still
    "time". Report a hit only when the word means the thing that the term names.
  - A glossary applies to its folder and to all folders below it. When two glossaries disagree, the one
    nearest to the file wins, as for the links in Grimoire.
  - The ban applies to every step and to every text that the system holds or shows, in quotes too. It does
    not apply to a text that a person writes in the example, such as a note or a message from a patient.
  - A term that two glossaries define with different meanings is a LANG-1 finding across the files.
- **LANG-3 SHOULD** When a word that matters is not in the glossary, propose an entry: term, definition,
  and the forms of the word that the text uses.
- **LANG-4 MUST** Write the whole file in one spoken language, the language of the other files.
- **LANG-5 MUST** No technical word that the subject expert does not use.
- **LANG-6 MUST** Name the `Feature` with a verb and an object in the words of the domain: "Borrow an
  item", "Tilby plass". A noun alone ("Application deadline", "Søknadsfrist") does not say what the system
  lets a person do.

## FILE: the conventions of the repository

Follow the conventions of the repository when it has them. These are the conventions of Grimoire.

- **FILE-1 MUST** The first line is `# language: <code>` when the file is not in English.
- **FILE-2 MUST** The requirement has an id as a tag above `Feature`: `@REQ-12`. Each rule has an id above
  `Rule`: `@REQ-12.1`. The id of a rule starts with the id of its requirement. Each id is used once in the
  repository.
- **FILE-3 MUST NOT** Do not use an id again after a requirement or a rule is removed. Take the next free
  number.
- **FILE-4 SHOULD** Put the tag of the issue that asked for the change on the thing that changed: the
  feature, the rule, the example or the `Examples` table. When `grimoire.yaml` has the key `changes`
  (a repository that uses OpenSpec), the issue is a change folder and its tag is the name of the change:
  `@add-day-permit` for the folder `add-day-permit`. For an archived change, leave out the date in
  front of the folder name. The tag can stand in the same four places.
- **FILE-5 MUST** The file name is the name of the `Feature` in lower case with hyphens, with ASCII
  letters: `tilby-plass.feature`. You can leave out small words ("en", "et", "ei", "a", "the") and the end
  of a long name after the object. Keep the verb and the object as they are, and write them in full.
  "Klargjøre rom mellom to opphold" is `klargjore-rom.feature`.
- **FILE-6 SHOULD** No comment lines. If a thing needs a comment, the text is not clear. An open question
  (FILE-9) is the one comment that a file can have.
- **FILE-7 SHOULD** Indent with two spaces, one blank line between blocks, no blank line between steps,
  lines of at most 120 characters. Align the columns of a table.
- **FILE-8 MUST** The tool of the repository builds the file without an error. A file can be valid
  Gherkin and still stop the build, for example when an id is used twice (FILE-2). Report the message of
  the tool.
- **FILE-9 MUST** Write an open question as a comment below the description of the feature:
  `# QUESTION: <text>`, or `# SPØRSMÅL: <text>` in a Norwegian file. The question can continue on the
  comment lines directly below. The line after the question can name who finds the answer: `# Owner: <name>`
  or `# Ansvarlig: <name>`. Put one blank line between two questions. When the question is answered,
  delete the comment and write the answer as a rule or an example.

  ```gherkin
  Feature: Renew a permit
    A driver renews a permit before it ends.

    # QUESTION: Can a permit be renewed after it has ended, or must the driver
    # buy a new one?
    # Owner: Parking office
  ```

These keys of `grimoire.yaml` change what the tool reads. Look for them before you write a tag.

| Key | What it does |
| --- | --- |
| `changes: <folder>` | Each folder there is an issue, and its name is the issue tag (FILE-4). |
| `results: <file>` | A test report in the Cucumber JSON format. The site shows the result of each example. |
| `manual: [<tags>]` | The tags of an example that a person checks by hand. The default is `@manual` and `@manuell`. With `results`, such an example with no result in the report shows as manual, not as not run. The tag can stand on the feature, the rule, the example or the `Examples` table. |

## Where these rules differ from Andrew Knight's guidelines

`knight-gherkin-guidelines.md` is in this folder, unchanged. It is good on formatting and steps. On these
points this file wins:

| Knight's guidelines | This skill | Why |
| --- | --- | --- |
| No `Rule` keyword. A feature holds scenarios. | Each example is below a `Rule` (RULE-1). | The rule is what the expert agrees to. Examples alone do not say what is required. |
| A feature is named after "the behavior area". | A feature is one capability, with a split test (CAP-1, CAP-2). | An area can hold many capabilities. |
| A user story under `Feature` ("As a ... I want ..."). | A short purpose, no story (CAP-5). | A story plans work. The file says what the system does. |
| Concrete data is SHOULD. | Concrete data is MUST, with a test for noise (EX-2, EX-3). | Generic examples do not find the cases that people disagree on. |
| Under 10 steps. | Three to five steps (STEP-8). | The reader is a subject expert. |
| Proper English. | The spoken language of the product (LANG-4). | Requirements are read by the people of the domain. |
| No ids. | Ids as tags (FILE-2, FILE-3). | A rule must have an address that stays. |
| No `Background` when only one scenario needs it. | A `Background` below a `Rule` is for that rule (BG-1). | A rule with several examples can share a state. |
