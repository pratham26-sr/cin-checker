# CIN Checker

## Objective

A web application that accepts multiple CIN/LLPIN numbers, one per line, and validates them. It is being built for the FileSure AI Builder Internship assignment.

### Required by the assignment

For each identifier:

- Whether it is valid and, if not, exactly what is wrong
- Whether it is a company or an LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type

The page must handle empty, wrong and very long input, and be clear on first use, on phones and laptops.

### Additional features (our choice, not in the assignment)

These exist only on the `hosting-test` branch. They are not in Production.

- Looking up identifiers in the data.gov.in register
- Company/LLP name
- Status, such as Active or Strike Off

The core must work without these. Checking the format and finding a register record are always reported separately.

## Deliverables

Deadline: **31 December 2026, 11:59 PM IST**

1. Working page on a free public host, open to anyone without signing in
2. Public GitHub repository
3. Every AI conversation about this task, unedited, as Markdown files in `ai-chats/`
4. An unscripted, interview-style video, about 5 minutes and 10 at most

We also keep Markdown documentation in `docs/`. This is our choice, not an assignment requirement.

## Current status

- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit it without the register lookup.
- **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
- **Build order:** core page (done), then an early hosting test with a real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
- **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
- **Validation rules:** complete, in four phases.
  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
  - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
  - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It also chooses up to 25 identifiers to look up, but sends no requests, and Production does not use that list. Use it for the full text a user submits.
- **Core page:** complete, and in Production. It checks format only and never claims that a company or LLP is registered.
  - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
  - `public/js/app.js` reads the text box, calls `checkList()` and draws the results. Add text only with `textContent` or as plain text, never as HTML.
  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
- **Run it:** `npm start`, then open http://localhost:3000. `scripts/dev-server.js` is for development only.
- **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026, as did new checks of the live page on 31 December 2026. There is no permanent browser test suite.
- **Register lookup:** an optional experiment, only on the `hosting-test` branch. It is not in Production, so the page shows no names or statuses, and no state or year for LLPs. It was not released because data.gov.in answered only 10 of 25 identifiers in each of two tests on 30 December 2026, then refused more (HTTP 429). Do not merge or release it without the developer's approval.
- **Not tested:** Safari, Firefox, real phones and screen readers.

Update this section when the phase changes.

## About the developer

The developer is learning JavaScript and backend development and is not an experienced software engineer. AI helps build the application, but the developer must understand and be able to explain the code, architecture, validation logic and important technical decisions.

## Claude's role

Act as a senior software engineer and technical collaborator.

- Explain important technical decisions.
- Never assume an unfamiliar concept is understood; explain it in plain language.
- Avoid unnecessary complexity.
- Do not introduce a technology without explaining why it is needed.
- Prefer maintainable, modular code.
- Identify edge cases before implementing.

## Accuracy rules

- Never invent CIN/LLPIN validation rules or company information.
- Record every validation rule in `docs/` with its source before implementing it.
- Clearly label statements as **verified** (with a source) or **assumption**.
- When a field cannot be determined, the application must say so rather than guess.

## Workflow

- Get the developer's approval before moving to a new phase.
- Never edit, trim or clean up files in `ai-chats/`. If a log contains something sensitive, raise it with the developer.
- Keep secrets such as API keys out of the repository. Use a `.env` file, which git ignores.

## Directory guide

| Directory | Purpose |
|---|---|
| `docs/` | Research with sources, requirements, architecture decisions |
| `ai-chats/` | Complete, unedited AI conversation logs |
| `public/` | Files sent to the browser as they are. Never put secrets here |
| `public/js/` | Page code and the validation rules |
| `api/` | Only on `hosting-test`: the backend function that receives lookup requests |
| `src/` | Only on `hosting-test`: backend code that talks to data.gov.in and uses the API key. Empty on `main` |
| `scripts/` | Tools for running the application locally |
| `tests/` | Automated tests, mainly for validation rules |

`docs/architecture.md` lists the Production files in section 3, and the extra lookup files in section 5.
