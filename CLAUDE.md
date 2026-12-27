# Vektor, a traffic incident map

A small app. A person puts a dot on a map and reports a traffic incident at that place. All data is invented.

## Folders

| Folder | Content |
|---|---|
| `contract/` | The incident types and the validation (Zod). The backend and the frontend both use them |
| `backend/src/incidents/` | `routes.ts` (HTTP), `repository.ts` (the only code that uses the table), `table.ts`, `examples.ts` |
| `backend/src/db/` | Opens, migrates and resets the SQLite database |
| `frontend/src/incidents/` | The form, the report, the list, the dots, and the calls to the API |
| `frontend/src/map/` | The map. It knows positions, but not incidents. `oslo.svg` is large: do not read it |
| `frontend/src/navigation/`, `pages/` | The menu, the front page and the About page |
| `features/` | The requirements. Each example runs as a test in a browser |
| `e2e/` | `steps/` connects the examples to `MapPage.ts`. `places.ts` has the position of each place name |
| `openspec/changes/` | One folder for each change that is planned with OpenSpec |
| `tools/grimoire/` | Grimoire, which shows the requirements. One built file: do not read it |

## Commands

- `npm run dev`: start the app on http://localhost:5173
- `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:e2e`: the checks
- `npm run format`: correct the format and the simple lint errors
- `npm run test:e2e -- --grep "@REQ-1.2.1"`: one example
- `npm run db:generate`: make a migration after a change to a `table.ts` file
- `npm run reset`: make the database again with example incidents
- `npm run requirements`: show the requirements, the flows and the test results in Grimoire

## Rules

- A change is done only when all four checks pass.
- Change the requirement in `features/` before you change the behaviour. `features/README.md` has the format.
- Use the skills `openspec*`, `gherkin-requirements` and `design-prototype` only when the user asks for OpenSpec or Grimoire,
  or names the skill.
- Run OpenSpec as `npx openspec`. The skills write `openspec`, but it is installed in this repository only.
- Declare each value that the backend and the frontend share one time, in `contract/`.
- Show text from people as text, never as HTML.
- Use the colours at the top of `index.css`. Show a type with its icon, not with a colour.
- Do not add a package that needs a later version than Node 20.19 or that compiles native code during installation.
