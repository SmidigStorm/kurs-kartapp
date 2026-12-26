# Vektor Constitution

## Core Principles

### I. The requirements are in `features/`

- `spec.md` explains the wish. The rules and the examples MUST also be in a Gherkin file in `features/`, because the
  end-to-end tests and the requirements viewer read them there.
- The specify step MUST write the feature file together with `spec.md`. The two files MUST say the same.
- When a later step changes a rule or an example, it MUST change both files.
- `features/README.md` has the format, the tags and the rules for good examples.

### II. Tests are not optional

- Each example in `features/` MUST run as an end-to-end test. An example that is skipped is not done.
- `tasks.md` MUST have test tasks. The test comes before the code, and it MUST fail because the behaviour is missing.
- Nobody makes a test weaker so that it passes.

### III. A change is done when all checks pass

`npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e` MUST all pass.

### IV. Small and simple

- Build the smallest change that makes the examples pass.
- Declare each value that the backend and the frontend share one time, in `contract/`.
- Follow the structure and the rules in `CLAUDE.md`.

## Limits

- The app runs on Node 20.19 or later. Packages MUST NOT compile native code during installation.
- All data is invented. The app has no login and does not use the internet.
- The browser shows text from people as text, never as HTML.

## Workflow

- One wish is one folder in `specs/`. Work on your own branch. Do not push.
- The people decide what the app does. The agent asks when a wish is not clear, and does not guess.

## Governance

This constitution comes before other instructions about how to work in this repository. Change it with
`/speckit-constitution`. A new principle gives a new minor version, and a removed principle a new major version.

**Version**: 1.0.0 | **Ratified**: 2026-12-26 | **Last Amended**: 2026-12-26
