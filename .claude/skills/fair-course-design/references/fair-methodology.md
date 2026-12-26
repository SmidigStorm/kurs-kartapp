# FAIR-by-Design Methodology Reference

Adapted from the FAIR-by-Design Methodology (Skills4EOSC) for the Storm course management system.

## Origin

The FAIR-by-Design Methodology was developed as part of the Skills4EOSC project to create learning materials that are Findable, Accessible, Interoperable, and Reusable. The methodology uses backward instructional design and progressive content development.

- GitHub: https://github.com/FAIR-by-Design-Methodology/templates
- Documentation: https://fair-by-design-methodology.github.io/FAIR-by-Design_ToT/latest/

## The Six Stages (Summary)

The operational workflow for each stage is in SKILL.md. This table provides a quick reference:

| Stage | Purpose | Key Output |
|---|---|---|
| 1. Prepare | Establish requirements and constraints | Scope definition |
| 2. Discover | Audit existing materials for reuse | Gap analysis |
| 3. Design | Backward design: outcomes → assessments → activities | `syllabus.md` |
| 4. Produce | Create lesson plans, facilitator guide, slides | `design/` folder, `slides.md` |
| 5. Publish | Build, test, ask Storm what to record in Fibery | Deliverable course |
| 6. Verify | Post-delivery feedback and improvement | Updated design docs |

## Backward Design

The core design principle. Work in reverse order:

1. **Define desired outcomes** — What should participants be able to DO after the course?
2. **Design evidence of learning** — How will learning be observed? (exercises, discussions, observable outputs)
3. **Plan learning activities** — What activities get participants to the outcomes?

This sequence ensures every activity serves a learning outcome, and every outcome has evidence.

## Hierarchy Mapping

How FAIR-by-Design concepts map to the Storm course system:

| FAIR-by-Design | Storm System | Storage |
|---|---|---|
| Course | Course | `courses/{name}/` |
| Section | Day or major theme block | Section in syllabus |
| Module | Session or time block | Module in syllabus, session lesson plan |
| Learning Unit | Individual lesson/activity | Part of session lesson plan |
| Learning Object | Slide(s) from topic file | Topic file in `library/` |

## Bloom's Taxonomy Verbs

Use these when writing SMART learning objectives:

| Level | Verbs |
|---|---|
| **Remember** | define, list, recall, identify, name, recognize |
| **Understand** | describe, explain, summarize, classify, compare, interpret |
| **Apply** | use, implement, demonstrate, solve, execute, operate |
| **Analyze** | differentiate, organize, relate, compare, deconstruct, examine |
| **Evaluate** | judge, critique, justify, argue, assess, defend |
| **Create** | design, construct, develop, formulate, propose, produce |

## 4C-to-FAIR Lesson Plan Mapping

How Training from the Back of the Room (4C) phases map to FAIR lesson plan sections:

| 4C Phase | Purpose | FAIR Lesson Plan Section |
|---|---|---|
| **Connections** | Activate prior knowledge, connect to topic | Welcome/Introduction + The Hook |
| **Concepts** | Present new information | Training/Content delivery |
| **Concrete Practice** | Apply learning through activities | Guided Practice + Activities |
| **Conclusions** | Reflect, summarize, plan next steps | Summary + Assessment |

## RDA Syllabus Metadata

Based on the RDA Minimal Metadata for Learning Resources. These fields are pre-populated in the syllabus template (`references/templates.md`).

| Field | Description | Required |
|---|---|---|
| title | Course name | Yes |
| author | Creator(s) | Yes |
| description | Brief synopsis | Yes |
| targetGroup | Intended audience | Yes |
| learningOutcome | What participants achieve | Yes |
| expertiseLevel | beginner/intermediate/advanced | Yes |
| primaryLanguage | Two-letter code (en, no) | Yes |
| duration | Total course duration | Yes |
| type | Course/Workshop/Webinar/Masterclass | Yes |
| prerequisites | Prior knowledge needed | No |
| accessCost | Fee information | No |
| license | Content license | No |
| keywords | Searchable tags | No |
| version | Version identifier | No |
