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

- **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
- **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
- **Validation rules:** complete, in four phases.
  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
  - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
  - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
- **Core page:** complete, and online at https://cin-checker-inky.vercel.app from the `main` branch. The version there checks format only.
  - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
  - `public/js/app.js` reads the text box, calls `checkList()` and draws the results. Add text only with `textContent` or as plain text, never as HTML.
  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
- **Hosting test:** done on 30 December 2026. Vercel's Mumbai servers can reach data.gov.in. `api/hosting-check.js` is temporary: report before removing it.
- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
  - `public/js/lookup.js` sends up to 25 valid numbers to our backend. It never throws: a failure becomes `unavailable`.
  - Approved behaviour is in `docs/requirements.md`. Its section 16.4 is only a record of what changed, why, and what the developer decided. The limits of 600 bytes for one register record and 30,000 for one reply are final.
  - The register's listing, state and year come first, with the CIN's value in a note (OUT-3). The register's class is shown beside the decoded type (OUT-4).
  - `app.js` keeps one record for each number: waiting, or its answer. The page does not send a number with a record again, even if the text has changed since (UX-4). After a lost connection the browser itself may repeat a request, which the page cannot prevent. A number whose lookup failed loses its record at the next check. See `docs/architecture.md`, section 4.
  - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).
  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, start times at least 500 ms apart including retries (API-10), 8 seconds each, one retry, 30 seconds in total. The spacing covers one run of the backend, not all visitors together. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
  - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid. The page explains two reasons for `unavailable`: `rate_limited` and `record_too_large` (ST-5).
  - The key is part of every data.gov.in address. Never log or return an address or an error's own message.
- **Run it:** `npm start`, then open http://localhost:3000. It reads `.env` if there is one. `scripts/dev-server.js` is for development only.
- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 420 tests: 419 passed and 1 was skipped, because Windows did not allow a link to a single file. Tests of exact timing use `tests/pretend-clock.js`, because a busy computer makes real timers late.
- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover the design. `tests/app.test.js` runs the real `app.js` on a small pretend page.
- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.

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
| `public/js/` | Page code, and the validation rules shared by the browser and the backend |
| `api/` | The backend function that receives lookup requests |
| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
| `scripts/` | Tools for running the application locally |
| `tests/` | Automated tests, mainly for validation rules |

Folders are created when their phase starts. `docs/architecture.md` lists the planned files.
