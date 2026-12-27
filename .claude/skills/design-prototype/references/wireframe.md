# The wireframe

One HTML file with low fidelity on purpose. It lets the owner decide what is on each screen and in
which order, before colour and components take the attention.

## What it answers

Before you draw, name these from the flow and from `design.md`:

- who is on the screen, and what she does there;
- the screens in the order that the person meets them;
- the information and the actions that each screen must have;
- the questions that this wireframe must settle: where the page is, what is grouped with what,
  where the primary action is.

## Real words

Use the real labels, the terms of the glossary and the data of the examples: the place "Majorstuen",
not "Item 1". Write the texts in English, as the app does. A box with lines in it settles
nothing. No lorem ipsum.

## Directions

When the layout is not settled, draw two or three directions. Two directions differ in a product
decision:

- where the page is beside the pages that exist;
- the grouping and the order;
- where the primary action is;
- how dense the content is;
- an overview, or one step at a time.

A different colour, or a card that moved a little, is not a direction. Give each direction a short
name and one sentence about what it costs. Mark one as recommended, with the reason. Put the
directions in one file with a selector at the top that works with the keyboard. Each direction
shows the same content and the same task. When the owner already chose a structure, draw only that.

## The activities of the flow

Show each activity of the flow as its own moment: "Next" and "Back", a tab for each moment, or
the moments below each other in order. Below each moment, name the requirement that it shows, with
its id and its name. A moment that no requirement of the flow describes is a gap: draw it only as
an assumption with a note, and name it in `## Open` of `design.md`.

## Not finished, on purpose

- Grey tones only, the system type, plain borders, simple blocks.
- No brand colour, gradient, shadow, illustration or decorative image. An image is a box with a
  label.
- Small radius and plain space: enough order to see the hierarchy.
- A label at the top says it: "Structure only. The look comes at the next level."
- A note only for an assumption, an open question, or behaviour that the page cannot show.

Not finished is not careless: the type can be read, the space is even, nothing overflows.

## Only the behaviour that the review needs

The selector of directions and the moves between moments work. A link, a tab or a part that opens
works when it is a part of the flow. No animation, no storage, no pretended server. Remove a
control that has no purpose in the review.

## The file

- `openspec/changes/<name>/design/wireframe.html`, committed.
- One complete HTML document. CSS and JavaScript are in the file. No build step, no library, no
  request to another address.
- Landmarks, headings, lists and buttons. The keyboard focus is visible.
- It works at the width of a desktop. Draw no separate layout for a phone: the behaviour on a
  device is a detail of the build.

Before you show it, read it one time: each direction shows each moment, each moment names its requirement,
and the selector and the moves work.

## Credit

Adapted from the skill `html-wireframe` in
[plannotator/effective-html](https://github.com/plannotator/effective-html), commit `5ce160a`.
Copyright (c) 2026 plannotator. Used under the MIT License: permission is granted, free of charge,
to use, copy, modify, merge, publish and distribute the software, provided that the copyright
notice and the permission notice are included. The software is provided "as is", without warranty
of any kind.
