# FAIR Course Design Templates

Use these templates when creating course design documents. Copy and adapt to the specific course.

## Template: Syllabus

Create as `syllabus.md` in the course folder.

```markdown
---
title: "[Course Title]"
author: "[Author Name]"
version: "v1"
type: "[class | workshop | training | webinar | masterclass]"
duration: "[e.g., 2-day, half-day, 4 hours]"
primaryLanguage: "[en | no]"
expertiseLevel: "[beginner | intermediate | advanced | mixed]"
targetGroup: "[Target audience description]"
accessCost: "[Free | Paid]"
license: "CC-BY-4.0"
keywords: []
date: "[YYYY-MM-DD]"
---

# [Course Title]

## Description

[2-3 paragraph description of what the course covers, why it matters, and what makes it unique.]

## Target Audience

[Who is this course for? What roles, experience levels, and contexts?]

## Prerequisites

[What participants should know or have done before attending. Use "None" if no prerequisites.]

## Learning Outcomes

Upon completion, participants will be able to:

1. [Verb from Bloom's taxonomy] + [specific observable outcome]
2. [Verb from Bloom's taxonomy] + [specific observable outcome]
3. [Verb from Bloom's taxonomy] + [specific observable outcome]
4. [Verb from Bloom's taxonomy] + [specific observable outcome]

## Content Concept Map

[Describe the logical flow of the course. Which concepts build on which? Optional: include a mermaid diagram.]

```mermaid
graph TD
    A[Foundation Concept] --> B[Building Block 1]
    A --> C[Building Block 2]
    B --> D[Advanced Topic]
    C --> D
```

## Agenda

### Day 1 (if multi-day) / Full Agenda

| Time | Session | Module | 4C Phase | Duration |
|------|---------|--------|----------|----------|
| 09:00 | Opening & Connections | [Module name] | Connections | 30 min |
| 09:30 | [Topic] | [Module name] | Concepts | 60 min |
| 10:30 | Break | — | — | 15 min |
| 10:45 | [Activity] | [Module name] | Concrete Practice | 45 min |
| 11:30 | [Topic] | [Module name] | Concepts | 60 min |
| 12:30 | Lunch | — | — | 60 min |
| 13:30 | [Activity] | [Module name] | Concrete Practice | 60 min |
| 14:30 | Break | — | — | 15 min |
| 14:45 | [Topic] | [Module name] | Concepts | 45 min |
| 15:30 | Reflection & Conclusions | [Module name] | Conclusions | 30 min |
| 16:00 | End | — | — | — |

### Day 2 (if applicable)

| Time | Session | Module | 4C Phase | Duration |
|------|---------|--------|----------|----------|
| ... | ... | ... | ... | ... |

## Modules Overview

### Module 1: [Module Title]
- **Goal:** [One sentence describing what this module achieves]
- **Sessions:** [List of sessions/topics in this module]
- **Lesson plan:** `design/sessions/01-[session-name].md`

### Module 2: [Module Title]
- **Goal:** [One sentence]
- **Sessions:** [List]
- **Lesson plan:** `design/sessions/02-[session-name].md`

[Repeat for each module]

## Resources and Materials

- **Slides:** `slides.md` (Slidev presentation composed from topic library)
- **Facilitator guide:** `design/facilitator-guide.md`
- **Session plans:** `design/sessions/`
- **Handouts:** [List any participant handouts]
- **Activities:** [List exercises, simulations, group work]

## Sources and References

- [Book/Article/Framework references used in the course]
- [Author attributions]

## Certification

[Description of any certificate, badge, or attestation participants receive. "None" if not applicable.]
```

---

## Template: Session Lesson Plan

Create one per session/module in `design/sessions/NN-session-name.md`.

```markdown
# Session: [Session Title]

**Module:** [Parent module name]
**Duration:** [Total session time, e.g., 90 min]
**Aim:** [One sentence describing the session goal]

## Learning Objectives

After this session, participants will be able to:

1. [Bloom's verb] + [specific outcome]
2. [Bloom's verb] + [specific outcome]

## Session Plan

| Duration | Topic | 4C | Method / Key Points | Activity | Resources |
|----------|-------|----|---------------------|----------|-----------|
| 10 min | Welcome & Hook | Connections | [Opening question or activity to activate prior knowledge] | [Activity name] | — |
| 20 min | [Core concept 1] | Concepts | [Key points to cover, teaching method] | Lecture + discussion | Slides: `library/slides-en/[topic].md#1-3` |
| 15 min | [Practice activity] | Concrete Practice | [What participants do] | [Exercise name] | [Handout/template] |
| 20 min | [Core concept 2] | Concepts | [Key points] | Lecture + discussion | Slides: `library/slides-en/[topic].md#4-6` |
| 15 min | [Practice activity] | Concrete Practice | [What participants do] | [Exercise name] | [Materials] |
| 10 min | Summary & Reflection | Conclusions | [Debrief method] | [Reflection activity] | — |

## Slide Imports

Topic files to import for this session:

```
library/slides-en/[Category]/[topic].md    # slides #X-Y: [description]
library/slides-en/[Category]/[topic].md    # slides #Z: [description]
```

New topics needed (not yet in library):
- [ ] `library/slides-en/[Category]/[new-topic].md` — [what it should cover]

## Activities Detail

### [Activity Name]
- **Type:** [Group exercise / Individual reflection / Pair work / Simulation / Discussion]
- **Duration:** [time]
- **Setup:** [What to prepare]
- **Instructions:** [Step-by-step for participants]
- **Debrief:** [Key discussion points after]

## Assessment

- **Type:** [Formative / Summative]
- **Method:** [How learning is assessed — discussion, exercise output, quiz, peer review]
- **When:** [During which activity]

## Facilitator Notes

[Tips, common questions, timing adjustments, group size considerations]

## Reflection (post-delivery)

> Fill in after delivering this session.

- **What worked well:**
- **What to improve:**
- **Timing accuracy:** [On time / Ran over / Finished early]
- **Participant engagement:** [High / Medium / Low]
```

---

## Template: Facilitator Guide

Create as `design/facilitator-guide.md` in the course folder.

```markdown
# Facilitator Guide: [Course Title]

**Version:** v1
**Last updated:** [YYYY-MM-DD]

## Pre-Training Checklist

### Materials (Digital)
- [ ] Slides built and tested (`slides.md`)
- [ ] All slide imports verified (run `slidev slides.md`)
- [ ] Handouts prepared and printed/shared
- [ ] Activity materials ready (templates, worksheets)
- [ ] Timer/clock visible

### Materials (Physical) — for in-person delivery
- [ ] Projector and screen
- [ ] Flip charts and markers
- [ ] Sticky notes (multiple colors)
- [ ] Name tags
- [ ] Printed handouts

### Virtual Setup — for online delivery
- [ ] Video conferencing link shared
- [ ] Breakout rooms configured
- [ ] Digital whiteboard prepared (Miro/Mural/FigJam)
- [ ] Shared documents accessible to all

### Room Setup
- [ ] [Describe table/seating arrangement]
- [ ] [Any flip chart pre-writing needed]
- [ ] [Materials placed on tables]

## Session-by-Session Facilitator Notes

### Session 1: [Title]
- **Lesson plan:** `design/sessions/01-[name].md`
- **Key transitions:** [How to transition from this session to the next]
- **Common questions:** [FAQ and suggested answers]
- **Timing tips:** [Where to cut if running over, where to expand if ahead]

### Session 2: [Title]
- **Lesson plan:** `design/sessions/02-[name].md`
- ...

[Repeat for each session]

## Activity Facilitation Details

### [Activity Name]
- **Preparation:** [What to set up before]
- **Group formation:** [How to split into groups — random, by role, self-select]
- **Time management:** [Warnings at what intervals]
- **Debrief approach:** [Gallery walk, group share-out, written reflection]
- **Variations:**
  - Small group (<8): [Adjustment]
  - Large group (>20): [Adjustment]
  - Virtual: [Adjustment]

## Contingency Plans

| Situation | Response |
|-----------|----------|
| Running 15+ min behind | [What to cut or compress] |
| Low energy after lunch | [Energizer activity] |
| Participant much more/less experienced | [How to adapt] |
| Technical issues with slides | [Backup plan] |

## Post-Training

- [ ] Capture feedback (delivery README; ask Storm about Fibery)
- [ ] Update session reflection notes
- [ ] Note any slide improvements needed
- [ ] Update facilitator guide with learnings
```
