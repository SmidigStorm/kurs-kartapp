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
| `npm run requirements` | Shows the requirements and the last test results in Grimoire, on http://localhost:4173 |

## How the code is organised

```
contract/    The incident types and the validation, used by the backend and the frontend
backend/     HTTP API (Hono) and SQLite database (Drizzle)
frontend/    React app with a Leaflet map
features/    The requirements, in Gherkin
openspec/    One folder for each change: the proposal, the flow, the design and the tasks
e2e/         The code that runs the requirements in a browser (Playwright)
tools/       Grimoire, which shows the requirements
```

A report goes through these files: `ReportForm.tsx` → `api.ts` → `routes.ts` → `repository.ts`.

## Build an extension with your agent

Start with this wish:

> "There are too many dots. I only want to see the types I care about."

[OpenSpec](https://github.com/Fission-AI/OpenSpec) takes a wish to working code, one step at a time, and Grimoire shows the
requirements on the way. Both are already in this repository, so you install nothing. Run the skills in Claude Code:

| Skill | What it does | What you do |
|---|---|---|
| `/openspec-new-change <wish>` | Makes a folder for the change | Say what you want |
| `/openspec-continue-change` | Writes the next part: the proposal, the flow, the requirements, the design and the tasks | Run it one time for each part, answer the questions and read the result |
| `/openspec-apply-change` | Builds it, with the test first | Try the result |
| `/openspec-verify-change` | Compares the code with the tasks and the design | Correct what is missing |
| `/openspec-archive-change` | Closes the change | |

The changes are in `openspec/changes/`, and the requirements are in `features/`. Run `npm run requirements` to read them.

Work on your own branch. Do not push to this repository. [SPEC.md](SPEC.md) has more wishes in section 7.

## If something does not work

- **A port is in use.** The app uses 3001 and 5173. The tests use 3101 and 5174. Stop the program that uses the port.
