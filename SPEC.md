# Specification: Vektor, a traffic incident map

Status: approved. The base app is built. Section 8 lists what must be true before the course.

## 1. Purpose

Developers use this repository to practise development together with AI agents. They get a small app
that works. Then they extend it with their agents.

The app must be small enough to understand quickly. Things that are missing are missing on purpose:
they are work for the participants.

## 2. How the repository is used

- Participants work in pairs. Each pair runs the full app on its own computer, with its own database.
- All pairs build the same first extension (section 7). Then each pair selects extensions from the wish
  list, or makes its own.
- Pairs work in their local clone. They do not push to this repository.

## 3. The base app

The words the app uses:

| Term | Meaning |
|---|---|
| Incident | Something on the road that other people should know about |
| Report | What a person writes about an incident: type, description and position |
| Dot | The mark on the map that shows where an incident is |
| Type | Accident, Queue, Roadworks or Obstruction |

An incident has these fields:

| Field | Rule |
|---|---|
| `id` | Made by the server |
| `type` | `ACCIDENT`, `QUEUE`, `ROADWORKS` or `OBSTRUCTION` |
| `description` | Text, 1 to 500 characters after spaces at the start and the end are removed |
| `latitude`, `longitude` | The position of the dot: -90 to 90, and -180 to 180 |
| `reportedAt` | Time in UTC, set by the server |

### Requirements

These requirements become the feature files in `features/`. The end-to-end tests run them.

```gherkin
@REQ-1
Feature: See incidents on the map
  A road user sees where incidents are, and reads what others reported.

  @REQ-1.1
  Rule: Each reported incident is a dot at its position

    @REQ-1.1.1
    Example: Two incidents give two dots
      Given an "Accident" is reported at "Carl Berners plass"
      And "Roadworks" is reported at "Majorstuen"
      When Kari opens the map
      Then she sees a dot for "Accident" at "Carl Berners plass"
      And she sees a dot for "Roadworks" at "Majorstuen"

    @REQ-1.1.2
    Example: No incidents
      Given no incidents are reported
      When Kari opens the map
      Then she sees the map with no dots

  @REQ-1.2
  Rule: A dot opens the report

    @REQ-1.2.1
    Example: Kari reads a report
      Given an "Accident" is reported at "Carl Berners plass" with the description "Two cars, left lane closed"
      And Kari has the map open
      When she selects the dot at "Carl Berners plass"
      Then she sees the type "Accident"
      And she sees the description "Two cars, left lane closed"
      And she sees when it was reported

  @REQ-1.3
  Rule: The list shows all reports, with the newest first

    @REQ-1.3.1
    Example: Two reports in the list
      Given an "Accident" is reported at "Carl Berners plass"
      And "Roadworks" is reported at "Majorstuen"
      When Kari opens the list of reports
      Then she sees "Roadworks" above "Accident" in the list

    @REQ-1.3.2
    Example: Kari opens a report from the list
      Given an "Accident" is reported at "Carl Berners plass" with the description "Two cars, left lane closed"
      And Kari has the list of reports open
      When she selects "Two cars, left lane closed" in the list
      Then she sees the map
      And she sees the description "Two cars, left lane closed"

  @REQ-1.4
  Rule: The front page shows how many incidents are reported

    @REQ-1.4.1
    Example: Two incidents are reported
      Given an "Accident" is reported at "Carl Berners plass"
      And "Roadworks" is reported at "Majorstuen"
      When Kari opens the front page
      Then she sees "2 traffic incidents"
```

```gherkin
@REQ-2
Feature: Report an incident
  A road user puts a dot on the map and writes what happened there.

  @REQ-2.1
  Rule: A report belongs to the place that the person selected on the map

    @REQ-2.1.1
    Example: Ola reports an obstruction
      Given Ola has the map open
      When he selects "Sinsenkrysset" on the map
      And he reports an "Obstruction" with the description "Tree across the road"
      Then he sees a dot for "Obstruction" at "Sinsenkrysset"

    @REQ-2.1.2
    Example: Ola cancels
      Given Ola has selected "Sinsenkrysset" on the map
      When he cancels the report
      Then there is no dot at "Sinsenkrysset"
      And no incident is saved

  @REQ-2.2
  Rule: A report must have a type and a description

    @REQ-2.2.1
    Example: The description is empty
      Given Ola has selected "Sinsenkrysset" on the map
      When he tries to report an "Obstruction" with no description
      Then he is told that the description is missing
      And no incident is saved

    @REQ-2.2.2
    Example: The type is not selected
      Given Ola has selected "Sinsenkrysset" on the map
      When he tries to report "Tree across the road" with no type
      Then he is told that the type is missing
      And no incident is saved

  @REQ-2.3
  Rule: A saved report stays

    @REQ-2.3.1
    Example: The map is opened again
      Given Ola has reported an "Obstruction" at "Sinsenkrysset"
      When he opens the map again
      Then he sees a dot for "Obstruction" at "Sinsenkrysset"
```

### Not in the base app

Edit, delete, filter, search, severity, confirmation, expiry, photos, login, users, live updates and
sharing between computers.

## 4. Technical design

TypeScript in all parts, in one npm workspace:

| Folder | Content |
|---|---|
| `contract/` | Incident types and the request and response schemas (Zod). Each value is declared here once |
| `backend/` | HTTP API with Hono. SQLite through Drizzle |
| `frontend/` | React and Vite. Map with Leaflet |
| `features/` | The requirements as Gherkin |
| `e2e/` | Test steps, run with Playwright through playwright-bdd |
| `tools/requirements-viewer/` | The requirements viewer, one built file (section 6) |

API:

| Call | Result |
|---|---|
| `GET /api/incidents` | All incidents, newest first |
| `POST /api/incidents` | Makes an incident. Returns 201, or 400 with one message for each field that is wrong |

### Node 20

The app must install, run and pass all tests on Node 20.19 or later. Current major versions of some
packages need Node 22, so use these lines: Vitest 4, Hono 4 and `@hono/node-server` 2.1
or earlier (2.2 needs Node 22). Run the backend with `tsx`,
because Node 20 cannot run TypeScript files directly. Commit `package-lock.json`.

Installation must not compile native code. The SQLite package is libSQL: npm installs its prebuilt binary,
and the same binary works on all versions of Node. `better-sqlite3` has no version with prebuilt binaries for both
Node 20 and Node 26. libSQL has no binary for Windows on ARM.

### Map

- The map of Oslo is one file in the repository, `frontend/src/map/oslo.svg`. It has streets, rails and water, and it
  has no place names. The app needs no tile server and no internet connection.
- The data comes from OpenStreetMap, under the ODbL licence. Show "© OpenStreetMap contributors" on the map, with a
  link to the copyright page.
- The map stops at the edge of the file: latitude 59.84 to 60.00, longitude 10.50 to 11.00.

### Pages and design

- The address has the page: `#map`, `#reports` and `#about`. With no `#`, the app shows the front page.
- The map is behind all pages. A report and the form open in a panel on top of the map.
- The design is a light head-up display: white, black and one magenta. Do not add more colours for decoration.
- An icon shows the type of an incident, so that nobody must tell colours apart.

### Data and security

- All incidents are invented. No personal data, no login.
- The servers listen on `localhost` only.
- The browser shows a description as text, never as HTML.
- Reports stay in the local SQLite file, which git ignores. The app does not use the internet.
- No keys or passwords in the repository.

## 5. Commands

| Command | What it does |
|---|---|
| `npm run verify-setup` | Checks the computer and prints PASS or FAIL, with a fix for each fault |
| `npm run dev` | Starts the backend and the frontend |
| `npm run reset` | Makes the database again with about eight example incidents |
| `npm run typecheck` | Checks the types |
| `npm run lint`, `npm run format` | Checks the code with Biome, or corrects it |
| `npm test` | Unit and integration tests |
| `npm run test:e2e` | Runs the feature files in a browser and writes the test report |
| `npm run requirements` | Opens the requirements viewer on localhost |

The end-to-end tests use their own database. They must not change the database of the developer.

## 6. Setup for agents

The repository contains:

- **`CLAUDE.md`**, short: what the app is, the folders, the commands, and the rule that a change is done
  only when the tests pass.
- **Spec Kit 1.5.1**, installed with `specify init --here --integration claude --script sh`. The skills are in
  `.claude/skills/speckit-*`, and the participants install nothing. The scripts use bash. On Windows, Git Bash runs them.
- **A constitution** in `.specify/memory/constitution.md`. It tells Spec Kit to write the requirements in `features/`
  also, and to always write tests.
- **`features/README.md`**: the format of the feature files, with the id tags and the open questions that the viewer reads.
- **The requirements viewer**, a neutral version of Grimoire. It reads `features/`, runs only on the
  local computer, and shows each requirement with its rules, examples, open questions and test results.

Changes that are necessary in the viewer:

- Remove the logo, the colours, the examples and the names from the version it is copied from.
- Add English text. That version has Norwegian text only.
- Read requirements from `features/` and the test report from `results/cucumber.json`.

No MCP server is set up in the repository. Participants connect one themselves.

## 7. Extensions

The wishes are short and not fully clear on purpose. The pair uses `/speckit-specify` and
`/speckit-clarify` to find out what they mean.

**First extension, for all pairs**

> "There are too many dots. I only want to see the types I care about."

**Wish list**

| Wish | What makes it interesting |
|---|---|
| "I need to see which incidents are serious." | New field, existing data, colours that all can tell apart |
| "Is it still there? Let people confirm it." | Counting, and what stops one person from confirming many times |
| "Old incidents should go away by themselves." | Time, and different rules for each type |
| "I wrote something wrong and want to fix it." | Edit and delete with no users in the app |
| "What is near me?" | Distance, position in the browser, and a person who says no to sharing it |
| "Five people reported the same accident." | When two reports are the same incident |
| "I want to see new incidents without reloading." | Live updates |
| "Our other system needs these incidents." | Export or an MCP server on top of the API |

## 8. Done

The base app is ready when:

1. A fresh clone on Node 20.19 and on the current LTS gets PASS from `npm run verify-setup`.
2. `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e` pass on both versions.
3. The requirements viewer shows REQ-1 and REQ-2 with all examples passed.
4. Somebody has built the first extension with Spec Kit, from the wish to passing tests, in a
   separate clone. That solution is not in this repository.
5. Installation is tested on macOS, Windows and Linux.
