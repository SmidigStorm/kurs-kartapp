---
name: design-prototype
description: Design the screens of an OpenSpec change in two levels. Level 1 is a wireframe in grey tones that shows the concept only. Level 2 is a front-end design in the colours and components of the app. Use when a change in openspec/changes/ has screens, when the user asks for a wireframe, a prototype, a mock-up or a design, and at the design step of the schema grimoire. A change with no screen does not use this skill.
---

# Design prototype

A change with screens gets its design in two levels, and the owner approves each level:

1. **Wireframe.** Grey tones, real words, no colour and no design. It settles the concept: what
   is on each screen, in which order, and where the primary action is.
2. **Front-end design.** The direction that the wireframe chose, in the colours, the type and the
   components of the app. It can be clicked.

The result is `design.md` in the change folder, with the files in `design/` beside it.

## Three rules

**The flow and the requirements decide what happens. The design decides how it looks.** The
wireframe draws the activities of the flow (`features/flows.yaml`): each activity is a
requirement or a sub-flow, and the requirement names the user type that does it. The front-end
design shows the rules and the examples of the feature files. A design does not show behaviour that
no rule describes. If the design needs such behaviour, it is a gap in the requirements: name it,
and send it back to the requirements step.

**The design choice lives in the design, not in the requirements.** A visual form, a component, a
layout or the behaviour on a device is recorded in `design.md` (NEED-7 of the skill
`gherkin-requirements`).

**The repository holds the result.** Each design file is in the change folder and is committed. A
Claude artifact is a second view of the same file, for the owner to read and to comment on. The
file is the source.

## Where the two levels are in the flow

| Step of the schema | Level | Needs |
|---|---|---|
| after `flow`, before or during `requirements` | 1: wireframe | the activities of the flow, with a yes from the owner |
| `design`, after `requirements` | 2: front-end design | the feature files of the change, with no open question |

The wireframe can come before the rules are complete, because it draws the activities. Use it in
the interview: a person finds a missing activity faster in a picture than in a list.

## Before you start

1. Find the change: `openspec status --change "<name>"`. Stop if there is no `proposal.md`.
2. Read `flow.md` and `requirements.md` of the change, and the flows and the feature files that
   they list.
3. No activity and no example has a person who does or sees something on a screen: there is no design.
   Do not write a `design.md` for the screens. Say so and stop.
4. Read the pages in `frontend/src/pages/`, the components in `frontend/src/incidents/` and
   `frontend/src/navigation/`, the colours at the top of `frontend/src/index.css`, and the part
   "Pages and design" of `SPEC.md`.

## Level 1: the wireframe

1. Write the screens into `design.md` first: `references/ui-intent.md`.
2. Draw `openspec/changes/<name>/design/wireframe.html`: `references/wireframe.md`. One direction,
   or two or three when the layout or the order really differs. Mark one as recommended, with the
   reason.
3. Show it to the owner (see "Show a design file").
4. Ask in the chat: which direction, and revise or continue. Ask about one screen at a time.
5. Write each round in `design.md` below `## Feedback` before you change the file: the date, and
   each note in the words of the owner. Then revise, show again, and ask again.
6. The level is done only when the owner chooses a direction and says continue.

## Level 2: the front-end design

1. Build `openspec/changes/<name>/design/prototype.html` from the chosen direction:
   `references/prototype.md`. It does not open the layout again.
2. It shows each screen and each state of `design.md`, with a control to change the state.
3. Show it, ask, record and revise as in level 1. The level is done only when the owner says
   continue.

## Show a design file

- Open the file from the repository in a browser: it is one file with no build step.
- When this session can publish Claude artifacts, publish the file also as a private artifact, and
  give the owner the link. Read the guidance of the artifact server before the first publish.
  Publish each new version to the same artifact, so that the link stays the same. Before you
  revise, read the comments that the owner left on the artifact: each comment is a note of the
  round.
- Write the link of each artifact in `design.md`. The artifact is private to the owner: a second
  person reads the design in the pull request.
- Do not publish a design that contains personal data or a secret. Use the invented persons of the
  feature files.

## Record and close

Write into `design.md`, in English:

- `## Screens`: the tables of `references/ui-intent.md`, updated to agree with the last design.
- `## Wireframe`: the directions that were shown, the direction that the owner chose, and the
  reason in the words of the owner. Each direction that lost, with its reason.
- `## Front-end design`: what the design settled, the file, and the link of the artifact.
- `## Decisions`: each design choice, with the alternatives.
- `## Feedback`: every round.
- `## Open`: each gap in the requirements that the design found.

Commit `design.md` and `design/`. The tasks step reads `design.md`: each UI task names the screen
and the state that it builds. The front-end design is a reference. The implementation uses the
real components of the app, and no test compares it with the design pixel by pixel.

## Reference files

- `references/ui-intent.md`: how to list the screens, their states and their components.
- `references/wireframe.md`: how to draw the wireframe.
- `references/prototype.md`: how to build the front-end design from the tokens and the components
  of the app.
