# The flow comes before the rules

A flow is what people do, one activity after the other, to get a result. An activity of a flow is a
requirement, or a different flow. A flow has no steps of its own: it is a name, what starts it,
its result, and activities in an order.

**One feature file is one activity of a flow.** This is so because one requirement is one
capability: one thing that a person can do, named with a verb. That is also what an activity is. A
second list of steps gives each thing two names, and the two names change apart.

Agree on the flow before you write a rule. Then a design choice does not become the name of a
requirement, because no activity of a person has that name.

## When to write one

- Write or change a flow when the change gives a person something new to do, or changes the order
  of what she does.
- Do not change a flow for a correction that changes no activity: a wrong text, a bug, a limit
  that moves.

## The file

The flows are in `flows.yaml` in the root of the requirements folder. A flow belongs to the
product, and no domain owns it: a flow can have requirements from each domain. The site shows the
domains that a flow touches.

```yaml
flows:
  - name: Borrow an item
    trigger: A member finds an item that she wants to read
    outcome: The member has the item at home and knows when to return it
    activities: [REQ-4, become-a-member, REQ-1, REQ-7]

  - name: Become a member
    id: become-a-member
    activities: [REQ-10, REQ-11]
```

| Key | Necessary | Content |
| --- | --- | --- |
| `name` | yes | The result, with a verb and an object: "Borrow an item". |
| `id` | no | The id that a different flow uses to name this flow. Without it, the id comes from the name. |
| `trigger` | no | What starts the flow. |
| `outcome` | no | What the person has when the flow is done. |
| `activities` | yes | The ids of the requirements and of the sub-flows, in the order that a person does them. |

An id in `activities` is the id of a requirement, or the id of a flow. The id of a rule is an
error. A flow cannot be a part of itself.

## A flow in a flow

A box in a flow can be a different flow. Use a sub-flow when some activities make a result of
their own, or when two flows have the same activities. A flow that is in no other flow is a
top-level flow. The site shows the flows as a tree: a top-level flow opens to show its sub-flows.

A flow has no minimum number of activities. A flow of two activities is correct.

## Who does an activity

The user type is on the requirement, not on the flow. A flow can have activities of more than one
user type: the leader invites, and the member answers. The flow has no lanes. Each box shows the
user types of its requirement as labels.

The user types of the product are in `users.yaml` in the root of the requirements folder:

```yaml
users:
  - name: Member
    description: A person who borrows items.
  - name: Librarian
    tag: "@staff"
```

A feature names each user type that does it with the tag of the user type. Without `tag`, the tag
comes from the name: `@member`.

```gherkin
@REQ-1 @member
Feature: Borrow an item
```

A requirement has one or more user types. When the product has a `users.yaml`, a requirement with
no user type gives a warning.

## An activity that has no requirement yet

Write the requirement first, with no rules: a feature file with its id, its user type, its name
and one sentence about what the person gets. Then put its id in the flow.

```gherkin
@REQ-9 @member
Feature: Return an item
  A member gives an item back before it is due.
```

The site shows a requirement with no rules as a gap in the flow. It has an id, a place in the flow
and a page, and a change can get it as its work.

## Rules

- **FLOW-1 (MUST)** An activity is a requirement or a flow. One feature file is one activity. Do
  not write a step that is not a requirement.
- **FLOW-2 (MUST)** The name of a requirement says what the person does, with one verb: "Choose
  what to learn next". A name that says what the system shows ("See the map as a metro map") is a
  design. Change the name of the requirement.
- **FLOW-3 (MUST)** One requirement is one activity. A requirement that includes two activities is
  divided into two requirements.
- **FLOW-4 (MUST)** The activities are in the order that a person does them. A flow has one main
  path and no branches. A different path is a different flow. What can go wrong in an activity is a
  rule of its requirement.
- **FLOW-5 (MUST)** Do not hide a gap. An activity that is missing gets a requirement with no
  rules. Do not put a different requirement in its place.
- **FLOW-6 (MUST)** The person agrees on the flow before you write a rule for a new activity.
- **FLOW-7 (MUST)** The user type is on the requirement. Do not write who does an activity in the
  flow, and do not make one flow for each user type when the people work together.
- **FLOW-8 (SHOULD)** A requirement can be in more than one flow. A requirement that is in no flow
  has no place in what a person does: find its flow, or ask if the requirement is necessary.

## How to write one

1. Ask what the result is, and what starts the work.
2. Ask what happens first, and then what happens next, until the person has the result. For each
   activity, ask which type of person does it.
3. For each activity, find the requirement that is this activity. If there is none, write it with
   no rules. If a requirement includes two activities, propose to divide it.
4. Find the activities that make a result of their own, or that a different flow also has. Propose
   a sub-flow for them.
5. Write the file and show it in Grimoire: the page Flows.
6. Get a yes on the flow. Then write the rules, one activity at a time.
