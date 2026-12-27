# The screens of a change

`design.md` starts with the screens: which screens exist, which states each has, and which
components they use. Write it before the wireframe. It is a specification, not a visual design:
nothing about colour, space or type.

## Where it comes from

- **The flow.** Each activity is something that the person does. It happens on a screen.
- **The feature files.** Each `When` that a person does happens on a screen. Each `Then` that a
  person sees is shown on a screen.
- **The app.** The pages and the components in `frontend/src/` exist already.
  Use what exists. A new component that does the work of an old one is a fault.
- **The glossary.** Name each thing with the term of `glossary.yaml`.

## The shape

```markdown
## Screens

| Screen | Route | Who | Activity of the flow | What it is for |
|---|---|---|---|---|
| The list of reports | `#reports` | Road user | REQ-1 | see all reports, with the newest first |

### States

**The list of reports**

| State | When | What is shown |
|---|---|---|
| With content | somebody has reported an incident | each report with its type, description and time |
| Empty | nobody has reported an incident | a text that says so |
| Loading | the reports are on their way | a text that says so |
| Error | the backend does not answer | a text that says so |

### Components

| Component | New, changed or reused | Notes |
|---|---|---|
| `IncidentIcon` | reused | |

### Assumptions

- Each thing that you invented and did not get from an activity or a rule. The owner corrects it.
```

## The four states

Think about each screen with content, empty, loading and with an error, and each state that a rule
names. A state can be "not applicable", with the reason. Do not leave it out: a state that is not
in the list is the state that is built wrong.

## After each level

Update the tables when the wireframe or the front-end design adds a screen or a state. The tables
and the pictures must agree.
