# The front-end design

One HTML file that shows the chosen direction as the app will look: its colours, its type and its
components. A person can click through it.

## What it is, and what it is not

It is a picture of the design that can be clicked. It is not the app, and it does not import the
React components. The implementation builds the screens from the real components in
`frontend/src/`. For that reason the design must use only what the app has:

- **Colours.** Copy the `:root` block at the top of `frontend/src/index.css` into the file as it is.
  Use only those variables. Do not write a new colour in the design.
- **Type.** Chakra Petch, with the system type as the fallback. The file loads no font from another
  address.
- **Components.** Before you draw a part, read the component that the app has for it
  (`frontend/src/incidents/`, `frontend/src/navigation/`, `frontend/src/pages/`). Copy its markup
  and its CSS. Name the element with the component: `data-component="ReportList"`.
- **A new component.** If the design needs a part that the app does not have, it is a decision.
  Write it in `## Decisions` of `design.md`, and mark the element `data-component="new: <name>"`.
- **Icons.** The icons in `frontend/src/incidents/icons/`, as inline SVG.
- **The map.** Draw a simple grey background. Do not copy `oslo.svg`, because it is large.

## What it shows

- Each screen and each state of `## Screens` in `design.md`. A control at the top changes the
  screen and the state. The empty state and the error state are where a design is decided.
- The texts in English, with the terms of the glossary and the data of the examples. Use only
  the invented persons of the feature files.
- The moves of the flow work: a click on a button goes to the next screen. Data is in the
  file. No server call and no storage.

## The file

- `openspec/changes/<name>/design/prototype.html`, committed.
- One complete HTML document. CSS and JavaScript are in the file. No build step, no library, no
  request to another address.
- The controls for the screen and the state are in a bar that is clearly not a part
  of the design: grey, with the label "Prototype".
- Buttons, links, headings and landmarks as the app has them. The keyboard focus is visible, and
  the contrast of the text is sufficient.

## Before you show it

Read it one time against `design.md`: each screen and each state is there, each part names its
component, and no colour is new.
