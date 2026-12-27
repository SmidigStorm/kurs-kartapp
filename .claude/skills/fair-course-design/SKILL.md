---
name: fair-course-design
description: This skill should be used when the user asks to "design a course", "create a syllabus", "write a lesson plan", "create a facilitator guide", "plan a class", "document a course", "create course design", "FAIR-by-Design", "backward design", "training design", "course agenda", or wants to structure a training program before creating slides. Provides the FAIR-by-Design methodology adapted for the Storm course management system with 4C integration and Slidev slide composition.
---

# FAIR Course Design

Structure and document training courses before creating slides. Apply the FAIR-by-Design methodology (backward instructional design) adapted for the Storm course management system with 4C methodology integration and Slidev slide composition.

## When to Use

- Design a new course or class from scratch
- Document an existing course that lacks formal design documents
- Plan learning structure before creating slides
- Create session-level lesson plans with 4C methodology mapping
- Write a facilitator guide for course delivery

## Course Design Folder Structure

Course material lives under `kurs/` in the vitki and stormrepo repositories, and every path below is relative to `kurs/`. Design documents live alongside `slides.md` in the course project folder:

```
courses/{course-name}/
├── slides.md                          # Slidev presentation (composed from library)
├── syllabus.md                        # Course-level design document
├── design/
│   ├── facilitator-guide.md           # Delivery preparation and facilitation notes
│   └── sessions/
│       ├── 01-session-name.md         # Session/module lesson plans
│       ├── 02-session-name.md
│       └── ...
└── pages/                             # Slidev extra pages (if any)
```

## Workflow: Six Stages

Follow the FAIR-by-Design stages in order. Each stage has clear deliverables.

### Stage 1: Prepare
Gather requirements and constraints.
- Clarify course type, duration, format, and target audience
- Identify source materials (books, frameworks, existing content)

### Stage 2: Discover
Audit existing slide library for reusable content.
- Search `library/` for relevant topics (Storm's full slide library is in stormrepo `kurs/library/`; copy a topic over when a course needs it)
- List existing topics and slides available for import
- Identify gaps where new topic files need to be created

### Stage 3: Design
Create the syllabus using backward design.

**Backward design sequence:**
1. Define learning outcomes (use Bloom's taxonomy verbs — see `references/fair-methodology.md`)
2. Define evidence of learning (exercises, discussions, observable outputs)
3. Plan the agenda — map sessions to modules, assign timing and 4C phases

**Deliverable:** `syllabus.md` — use template from `references/templates.md`

Key elements to include:
- Add YAML frontmatter with RDA metadata (title, author, targetGroup, learningOutcome, etc.)
- Create a content concept map showing how topics build on each other
- Build a timed agenda with sessions mapped to modules and 4C phases
- Write module overview entries linking to session lesson plans

### Stage 4: Produce
Create detailed session plans and facilitator guide.

**For each session/module**, create `design/sessions/NN-session-name.md` — use template from `references/templates.md`:
- Write learning objectives (SMART, Bloom's verbs)
- Build activity plan table: Duration | Topic | 4C Phase | Method | Activity | Resources
- Map slide imports — identify which topic files and slide numbers to use
- Detail activities with setup and debrief instructions
- Define assessment approach (formative or summative)

**Create `design/facilitator-guide.md`** — use template from `references/templates.md`:
- Prepare pre-training checklists (digital materials, physical setup, virtual setup)
- Write session-by-session facilitator notes
- Detail activity facilitation with group size variations
- Plan contingencies for timing and technical issues

**Create new topic files** in the slide library as needed:
- Follow existing slide frontmatter conventions (slide_number, title, category, topic, language, fourC, framework, difficulty)
- Place in `library/slides-en/{Category}/` or `library/slides-no/{Category}/`

**Compose `slides.md`** using hash notation imports from the library.

### Stage 5: Publish
Prepare for delivery.
- Build and test with Slidev (`slidev slides.md`)
- Verify all slide imports resolve correctly
- For each delivery: copy the standard course to `deliveries/<yyyy-mm>-<kunde>-<kurs>/`, and tailor it there. The `deliveries/` folder is in the vitki repository only
- Fibery is the system of record for courses and deliveries. There is no settled routine for how to record them. Ask Storm what to record before you write to Fibery, and use the skill `storm-fibery-crm`

### Stage 6: Verify
Improve after delivery.
- Fill in reflection sections in each session lesson plan
- Update facilitator guide with learnings
- Capture feedback in the delivery folder's README. Ask Storm if the feedback must also go into Fibery. Copy improvements worth keeping back into `courses/`
- Create improvement tasks for slides or activities

## 4C Integration

Map every session's activities to the 4C methodology (Training from the Back of the Room):

| 4C Phase | Purpose | Typical Duration | Activity Types |
|---|---|---|---|
| **Connections** | Activate prior knowledge | 10-15 min | Opening question, pair share, gallery walk |
| **Concepts** | Present new information | 20-30 min | Lecture, slides, demonstration, storytelling |
| **Concrete Practice** | Apply through doing | 15-30 min | Exercise, simulation, group work, case study |
| **Conclusions** | Reflect and consolidate | 10-15 min | Debrief, reflection, action planning, quiz |

Design each session to cycle through all four phases. Longer sessions may include multiple Concepts → Concrete Practice cycles.

## Slide Library Integration

Reference slide imports in session lesson plans, then translate to `slides.md`:

```markdown
## Slide Imports (in session lesson plan)

library/slides-en/Organization-Design/star-model.md    # slides #1-3: Galbraith's Star Model
library/slides-en/Team-Development/team-topologies.md   # slides #2,5: Team types overview
```

Translate these references to Slidev imports in `slides.md`:

```markdown
---
src: ../../library/slides-en/Organization-Design/star-model.md#1-3
---

---
src: ../../library/slides-en/Team-Development/team-topologies.md#2,5
---
```

## Quick Start

To design a new course:

1. Create the folder: `courses/{course-name}/`
2. Create `design/sessions/` subdirectory
3. Start with `syllabus.md` — use the template from `references/templates.md`
4. Create session lesson plans in `design/sessions/`
5. Create `design/facilitator-guide.md`
6. Compose `slides.md` from the slide imports identified in session plans

## Additional Resources

### Reference Files

- **`references/fair-methodology.md`** — Backward design principles, Bloom's taxonomy verbs, FAIR-to-Storm hierarchy mapping, 4C-to-FAIR lesson plan mapping, and RDA metadata specification
- **`references/templates.md`** — Ready-to-use markdown templates for syllabus, session lesson plan, and facilitator guide
