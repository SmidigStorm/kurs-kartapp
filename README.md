# Traffic incident map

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
e2e/         The code that runs the requirements in a browser (Playwright)
tools/       The requirements viewer, one built file
```

A report goes through these files: `ReportForm.tsx` → `api.ts` → `routes.ts` → `repository.ts`.

## Build an extension with your agent

Start with this wish:

> "There are too many dots. I only want to see the types I care about."

Four skills take a wish to working code. Run them in Claude Code, one after the other:

| Skill | What it does | What you do |
|---|---|---|
| `/sdd-spec <wish>` | Writes the rules and the examples | Answer the questions |
| `/sdd-plan ITEM-1` | Compares two solutions | Select one |
| `/sdd-tasks ITEM-1` | Lists each change | Read the list |
| `/sdd-implement ITEM-1` | Builds it, with the test first | Try the result |

Tired of questions? Say "make up the rest". The skill then marks each guess with `@assumption`.

Work on your own branch. Do not push to this repository. [SPEC.md](SPEC.md) has more wishes in section 7.

## If something does not work

- **The map is grey.** Your network blocks OpenStreetMap. The dots and the form still work. To use a different tile
  server, start the app with the environment variable `VITE_TILE_URL`.
- **A port is in use.** The app uses 3001 and 5173. The tests use 3101 and 5174. Stop the program that uses the port.
