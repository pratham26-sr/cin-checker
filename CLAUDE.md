# CIN Checker

## Objective

A web application that accepts multiple CIN/LLPIN numbers, one per line, and validates them. It is being built for the FileSure AI Builder Internship assignment.

For each submitted identifier, the application should eventually report:

- Whether the identifier is valid
- Exact validation errors, if invalid
- Company/LLP name
- Listed/unlisted status
- State
- Incorporation year
- Company type

It must handle empty inputs, incorrect formats, long inputs and multiple identifiers.

## Deliverables

Deadline: **31 December 2026, 11:59 PM IST**

1. Publicly deployed working application
2. Public GitHub repository
3. Complete, unedited AI conversation logs in `ai-chats/`
4. Markdown documentation
5. A 5–10 minute interview-style video explaining the project

## Current status

- **Phase:** setup complete; research not started, awaiting the developer's approval.
- **Tech stack:** not decided.
- **Do not write application logic, UI or placeholder implementations yet.**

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
| `src/` | Application code, including validation logic |
| `public/` | Files sent to the browser as they are (HTML, CSS, images) |
| `tests/` | Automated tests, mainly for validation rules |
