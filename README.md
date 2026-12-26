# Vektor

A small practice app for a course in agentic development. You see a map, put a dot on it, and report a traffic
incident at that place. All data is invented.

## Start

You need Node 20.19 or later, Git and Claude Code.

```bash
npm install
npx playwright install chromium
npm run verify-setup
npm run reset
npm run dev
```

`verify-setup` must end with PASS. It tells you how to correct each fault. Then open http://localhost:5173.

## Commands

| Command | What it does |
|---|---|
| `npm run verify-setup` | Checks your computer |
| `npm run dev` | Starts the app |
| `npm run reset` | Makes the database again with eight example incidents. Stop the app first |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style and finds common errors |
| `npm run format` | Corrects the format and the simple lint errors |
| `npm test` | Runs the unit and integration tests |
| `npm run test:e2e` | Runs the requirements as tests in a browser |
| `npm run requirements` | Shows the requirements and the last test results on http://localhost:4173 |

## How the code is organised

```
contract/    The incident types and the validation, used by the backend and the frontend
backend/     HTTP API (Hono) and SQLite database (Drizzle)
frontend/    React app with a Leaflet map
features/    The requirements, in Gherkin
specs/       One folder for each wish: the spec, the plan and the tasks
e2e/         The code that runs the requirements in a browser (Playwright)
tools/       The requirements viewer, one built file
```

A report goes through these files: `ReportForm.tsx` → `api.ts` → `routes.ts` → `repository.ts`.

## Build an extension with your agent

Start with this wish:

> "There are too many dots. I only want to see the types I care about."

[Spec Kit](https://github.com/github/spec-kit) takes a wish to working code. It is already in this repository, so you
install nothing. Run the skills in Claude Code, one after the other:

| Skill | What it does | What you do |
|---|---|---|
| `/speckit-specify <wish>` | Writes the rules and the examples | Read them |
| `/speckit-clarify` | Asks about what is not clear | Answer the questions |
| `/speckit-plan` | Decides how to build it | Read the plan |
| `/speckit-tasks` | Lists each change | Read the list |
| `/speckit-implement` | Builds it, with the test first | Try the result |
| `/speckit-converge` | Compares the code with the spec, and adds tasks for what is missing | Run implement again if there are new tasks |

The files are in `specs/`, and the requirements are also in `features/`. The principles that the agent follows are in
`.specify/memory/constitution.md`.

Work on your own branch. Do not push to this repository. [SPEC.md](SPEC.md) has more wishes in section 7.

## If something does not work

- **A port is in use.** The app uses 3001 and 5173. The tests use 3101 and 5174. Stop the program that uses the port.
