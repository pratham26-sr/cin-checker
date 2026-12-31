# CIN Checker project setup, part 9

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 13:43:49 IST to 30 December 2026, 14:44:22 IST |
| Contains | 1 user messages, 13 replies, 55 tool calls |

[All conversations](../README.md) · [Part 8](cin-checker-project-setup-part-08.md) · [Part 10](cin-checker-project-setup-part-10.md)

---

## User message 63 · 30 December 2026, 13:44:15 IST



<pasted_content id="54b1">
Implement the following five approved corrections and one additional security improvement. This is implementation and testing only.

**Do not stage, commit, push, merge or deploy. Do not modify Production or Vercel settings.**

### 1. UX-4: Deduplicate identifiers across submissions

The current guard only protects identical submissions. It does not prevent the same identifiers from being requested again after the user changes the input.

Fix this.

Required behavior:
- Track identifiers that are currently being looked up, independently of the current input text.
- Keep earlier lookups running when the user edits the input.
- If a subsequent submission includes identifiers already being looked up, do not send those identifiers again.
- Send only identifiers that are neither already cached nor currently in flight.
- Correctly combine existing, in-flight and newly fetched results for the current submission.
- Ensure older requests completing after a newer submission cannot overwrite or corrupt the newer displayed results.
- Preserve the 25-lookup limit.
- Ensure the button and loading state recover correctly after success, failure or superseded submissions.

Test these sequences:
1. Submit A, then B, then A again while A is still running.
2. Submit A, empty the input, then submit A again.
3. Submit A, then A+B while A is running. Only B should be newly requested.
4. Submit A, then B, with B finishing before A.
5. Submit A, then B, with A failing.
6. Submit the same identifiers after the original lookup has completed. Verify that the intended cache behavior is preserved.

Do not merely change the existing `needed.every` condition. Review the overall request lifecycle and implement reliable in-flight deduplication.

### 2. T44 wording

Replace the conflicting phrase:

"The copy is not live, and some records are missing."

With:

"It is a dated copy, and some records are missing."

Check all relevant page text and tests for the old wording.

### 3. Failed lookup wording

Keep the current failed-lookup and rate-limit messages unchanged. Do not introduce further wording changes.

### 4. OUT-5 for LLPs

Keep the current shorter LLP explanation:

"The register's date is not usable."

Do not say that the year comes from the CIN for LLPs. An LLPIN does not encode a year.

Preserve the existing behavior for companies, including the approved explanatory message and CIN-18 warning.

### 5. Restore date test inputs

Restore both previously dropped test inputs:
- `9076-01-01`
- `1973`

Verify the date validation behavior against the approved OUT-5 requirement. Do not weaken existing date tests.

### 6. Bound oversized requests and responses

The review found that 900 small invalid entries (1,817 characters) can produce a 141,313-character response.

Investigate and address this request/response amplification risk.

- Inspect existing input limits and approved requirements before choosing limits.
- Apply reasonable server-side bounds to request size, entry count and individual identifier length.
- Keep the maximum of 25 actual register lookups.
- Preserve IN-14: an invalid entry must not prevent other valid entries in an otherwise acceptable request from being processed.
- Do not allow oversized input to generate disproportionately large responses.
- Return a clear, bounded error when an overall request exceeds the safe limits.
- Do not log submitted identifiers or secrets.

Add tests for oversized bodies, excessive entry counts, excessively long entries and mixed valid/invalid entries within the permitted bounds.

### Final verification

Run the full automated test suite and relevant browser regression tests.

Report:
- Files changed.
- How in-flight deduplication works.
- Results of all six UX-4 scenarios.
- Request-size and response-size limits introduced, and why.
- Restored date tests.
- Full test counts, including skipped tests.
- Any remaining requirement conflicts or risks.

Do not remove or weaken tests to make the suite pass.

**Git boundaries:** Leave all changes unstaged and uncommitted. Do not touch the chat export or export script. Do not push, merge or deploy.

Stop after the implementation and test report. Wait for review.
</pasted_content id="54b1">


*[30 December 2026, 13:44:18 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 13:43:49</summary>

````text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; current date **30 Dec 2026**). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable changes, tests alongside code, stop for approval at each phase.

**Assignment essentials:** web page where someone pastes CINs/LLPINs one per line → valid or not (and exactly what is wrong), Company or LLP, listed/unlisted, state, year, company type. Free host, no sign-in, clear on first use, phone and laptop, good on empty/wrong/very long input. Submit live link, public GitHub repo, every AI conversation unedited as `.md` in `ai-chats/` (plus share links for Claude.ai/ChatGPT; "Don't ask the AI to write out the chat for you"), video ~5 min/10 max, camera on, unscripted. Scoring: AI steering 35, architecture 20, functionality 20, presentation 15, design 10.

**CURRENT TASK (user's latest message, a READ-ONLY REVIEW; not finished, the final answer has not been given yet):**
"The implementation report is received. Do not make any further code or documentation changes yet. I want a read-only review of the actual working-tree changes before approving anything."
1. Show the complete `git status --short`.
2. Show the complete diff against HEAD, including new untracked files. "Do not omit files or truncate important changes."
3. For `requirements.md`, compare current with last committed version; identify every changed line and why; specifically the status-line change and the answered question.
4. Show the exact implementation of the UX-4 submission guard. Explain what happens if the user edits the input while a lookup is running and clicks Check again. Compare with the approved UX-4 wording.
5. Show the API response structure for valid, invalid, not-found and unavailable entries. Explain why submitted identifiers are repeated in responses and verify that no secrets or unrelated data are exposed.
6. Show the exact OUT-5 behavior for LLPs and explain how it follows the approved requirements.
7. Quote the approved wording and current implementation for T44 and failed-lookup messages. Identify any unresolved conflict.
8. Explain the 41/44 deliberate-mistake result: all three cases, mitigations, and evidence that the two remaining cases have no visible impact.
9. Confirm whether any tests were removed or weakened, and identify exactly which tests were rewritten.
10. Confirm that the chat export and export script remain untouched.

"Do not stage, commit, push, merge, deploy, or modify any files. Do not change Vercel settings. This is a review only. Stop after providing the evidence."

**Strict Git/deployment rules still in force (verbatim from earlier messages):** "Work ONLY on `hosting-test`." "Do not switch to `main`." "Do not merge into `main`." "Do not deploy to Production." "Do not modify production environment variables." "Do not overwrite or discard existing uncommitted work." "Do not commit unrelated files." "Keep the temporary hosting test endpoint until the full feature has been tested and reviewed. Do not remove it without reporting first." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass."

**API-key rules (verbatim):** "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." Also: "Read the API key from `.env` locally. Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary."

## 2. Key Technical Concepts

- Plain HTML/CSS/vanilla JS modules; Node.js 24 serverless function on Vercel Hobby, Mumbai `bom1`; Node built-in test runner; no dependencies.
- data.gov.in: `https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a?api-key=…&format=json&filters[CIN]=<id>&limit=2`; key is part of the URL, so never log addresses/error text; empty list = not found; 429 after ~90 lookups once; records up to 5 Aug 2026; Chhattisgarh companies missing; `CompanyClass` filled for all companies, blank for LLPs.
- Vercel: `regions` in vercel.json; previews protected by Vercel login; Hobby includes 1 free WAF rate-limit rule per project (not set up); request cancellation is opt-in (not enabled), so aborting in the browser doesn't stop the backend's work; never use `vercel curl` or "Share"; run Vercel CLI only from scratchpad `vercel-setup/`.
- The approved requirements are the **last committed version** (`git show HEAD:docs/requirements.md`, copy saved as scratchpad `approved.md`); section 16.4 does not exist there.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch **`hosting-test`** at `451cfd7` (= origin/hosting-test). `main` = origin/main = `be87d0a803b4f5e2b3302ff6d8fe88f9b124c30f` (production, https://cin-checker-inky.vercel.app; page files identical to `main`; `/api/lookup` 404 there). Nothing staged; no stashes.

**`git status --short` (item 1, just captured):**
```
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M package.json
 M public/index.html
 M public/js/app.js
 M public/js/list.js
 M public/js/results.js
 M public/styles.css
 M scripts/dev-server.js
 M tests/dev-server.test.js
 M tests/results.test.js
 M vercel.json
?? ai-chats/claude-code/          (contains only cin-checker-full-chat.md)
?? api/lookup.js
?? public/js/lookup.js
?? scripts/export_claude_chats.py
?? src/register.js
?? tests/app.test.js
?? tests/lookup-api.test.js
?? tests/lookup.test.js
?? tests/register.test.js
```

**Complete diff (item 2):** saved outside the project at `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\complete.diff` (2,387 lines, 21 files: 14 changed + 7 new). **Proof of completeness:** applied to a clean copy of the last commit it reproduced every project file exactly (ignoring CRLF/LF). It deliberately excludes the two untracked files that aren't mine (chat export, export script). Lines added/removed per file: CLAUDE.md 14/5, README.md 87/10, docs/architecture.md 69/30, docs/requirements.md 41/2, package.json 1/1, public/index.html 3/0, public/js/app.js 89/9, public/js/list.js 1/1, public/js/results.js 112/8, public/styles.css 26/1, scripts/dev-server.js 26/0, tests/dev-server.test.js 40/4, tests/results.test.js 229/0, vercel.json 2/1, api/lookup.js 79/0, public/js/lookup.js 33/0, src/register.js 143/0, tests/app.test.js 186/0, tests/lookup-api.test.js 204/0, tests/lookup.test.js 81/0, tests/register.test.js 281/0. (Command the user can run themselves: `git diff HEAD`, plus opening the new files. My plan was: put the full diff in that file, say so openly, and show per-file stats and the key code in the reply, because 2,387 lines are too long to read in chat.)

**requirements.md (item 3), every changed line vs HEAD:**
- Line 5 status line: old `… open in section 16.1. 29 December 2026 |` → new adds `Section 16.4 compares the finished register lookup with this document |` (pointer only).
- Line 819, section 16.3 item 1: old `1. Does the API work from a free host with servers in India? (REL-5)` → same text plus `**Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out` (the hosting test answered it).
- 39 new lines (824–862): section 16.4 "How the register lookup compares with this document": statement that everything above is approved wording unchanged; "Accepted by the developer" (DATA-6); "The limit of 25 (IN-11, IN-15, T42)" (corrects my earlier wrong draft); "Follows a later instruction from the developer" (two failed-lookup messages); "Where the approved text does not settle something" (OUT-5 for LLPs, OUT-3 unknown state code, T44, ST-4, UX-4); "Additions that nobody has asked for or approved yet" (no redirects, 35 s page wait, in-page memory of answers, tests T89, T90). No other line differs.

**UX-4 code (item 4), `public/js/app.js` ~lines 67–89 and 169–195:**
```js
// The same text is never sent twice at the same time, however often the button is pressed (UX-4).
async function checkOnce() {
  if (isBusy()) return;
  isDrawing = true;
  updateCheckButton();
  try {
    check();
    await nextPaint();
  } finally {
    isDrawing = false;
    updateCheckButton();
  }
}

// Changed text can be checked straight away. Only the text being looked up has to wait.
function isBusy() {
  return isDrawing || (currentLookup !== null && textBox.value === checkedText);
}

function updateCheckButton() {
  checkButton.disabled = isBusy();
  checkButton.textContent = isBusy() ? "Checking…" : "Check";
}

async function startLookup(identifiers) {
  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
  const isAsked = (identifier) => currentLookup?.identifiers.includes(identifier);
  if (needed.length > 0 && needed.every(isAsked)) return; // the lookup in progress will answer these (UX-4)
  cancelLookup();
  if (needed.length === 0) return;

  const lookup = { request: new AbortController(), identifiers: needed };
  currentLookup = lookup;
  const results = await lookUpRegister(needed, lookup.request); // never throws, and never waits for ever
  if (currentLookup !== lookup) return; // a newer check has replaced this one, so ignore the reply
  currentLookup = null;
  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
  for (const result of results) registerResults.set(result.identifier, result);
  showRegisterSummary();
  // Only the entries already on the page...
  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
    if (entry.lookup === "needed") fillEntry(resultList.children[position], entry);
  });
}

function cancelLookup() {
  currentLookup?.request.abort();
  currentLookup = null;
  updateCheckButton();
}
```
`handleTextChange` also calls `updateCheckButton()`; `clearResults()` (used by errors and "Try an example") calls `cancelLookup()`. Approved wording: "**UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running."
Behaviour when the text is edited mid-lookup: the button comes back at once; Check with no new identifiers (blank line added, line removed) → no new request, running lookup fills it in; with a new identifier → old request aborted, its reply ignored, all needed numbers (including those already in flight) sent again, while the backend still finishes the old one → those numbers may be asked twice at data.gov.in. This is a *different* submission, so it meets the literal wording. **Edge cases found while reasoning, NOT yet measured, that should be disclosed:** (a) check A, change to B and check, change back to A and check while the backend is still finishing the first A → A is sent again; (b) clear the box/press "Try an example" (cancels the lookup), paste A again and check → A sent again. In both the page had cancelled the first, but strictly read the backend may still be running it. Possible fix to offer: keep asking only for identifiers not already in flight instead of cancelling.

**API (item 5), `api/lookup.js` + `src/register.js`:** reply `{ results: [...] }`:
- found: `{identifier, outcome:"found", reason:null, record:{name,status,listing,state,year,dateIsWrong,companyClass}}` (real example: `{"identifier":"U14107ML2006PTC008239","outcome":"found","reason":null,"record":{"name":"MEGHALAYA ASTRO MINING PRIVATE LIMITED","status":"Strike Off","listing":"Unlisted","state":"Meghalaya","year":2008,"dateIsWrong":false,"companyClass":"Private"}}`)
- not found (real): `{"identifier":"ZZZ-9999","outcome":"not_found","reason":null,"record":null}`
- unavailable: `{"identifier":"AAA-0565","outcome":"unavailable","reason":"error"|"rate_limited","record":null}` (real local output with no key; log said `Register lookup: 1 of 1 unavailable (key_missing: 1)`)
- invalid: `{"identifier":<exactly what was sent>,"outcome":"invalid","reason":null,"record":null,"errors":[{code,message},…]}`; foreign number → `"not_supported"` with `FOREIGN_NOT_SUPPORTED`.
- Refusals: `{"error":"…"}` with 400 (empty/unreadable/more than 25 different valid), 413 (>2,000 characters), 415 (not JSON); 405 for other methods. `Cache-Control: no-store`, no CORS headers.
- Identifiers are repeated so the page/caller can match results to entries (results are matched by identifier, not position; valid lookups come first, rejected entries after). Register sends 16 fields; only 6 are used (no address, capital, etc.); all 7 record fields are used by the page. Minor point worth mentioning: many tiny invalid entries (e.g. 900 × `1`) give a much larger reply than the request, with no lookups; reply size not measured.

```js
// api/lookup.js core
const entries = readList(text).map((entry) => checkIdentifier(entry, currentYear));
const valid = entries.filter((entry) => entry.valid);
const identifiers = [...new Set(valid.map((entry) => entry.normalized))];
if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
logProblems(lookups);
const rejected = entries.filter((entry) => !entry.valid).map(describeRejected);
return reply(200, { results: [...lookups.map(hideTechnicalReason), ...rejected] });
```

**OUT-5 for LLPs (item 6), `public/js/results.js` getDetails:**
```js
if (kind === "LLPIN") {
  const whyMissing = record ? NOT_GIVEN : "An LLPIN does not contain this.";
  const whyNoYear = record?.dateIsWrong ? "The register's date is not usable." : whyMissing;
  return [ detail("Company or LLP", decoded.entity), detail("Listing", "Not applicable to LLPs"),
    registerDetail("State", record?.state, entry, result, whyMissing),
    registerDetail("Year of incorporation", record?.year, entry, result, whyNoYear),
    detail("Company type", "LLP") ];
}
function registerDetail(label, value, entry, result, whyMissing = null) {
  if (value) return detail(label, String(value), FROM_REGISTER);
  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
}
```
Result: Year "Not available", note "The register's date is not usable.", no source, plus "We found this record, but some details are missing from the register." Follows OUT-2 ("If a register value is blank or impossible, use the decoded value… If there is none, show "Not available""), table 5.1/section 8 (LLP year from register, else "Not available"), LLP-4 (decode nothing from an LLPIN), section 7 "blank or impossible". Only the shortened note wording is mine, since "so this year comes from the CIN" would be untrue. For companies the exact note is "The register's date is not usable, so this year comes from the CIN."

**T44 and messages (item 7):** T44 approved: `Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist`. DATA-3: "Never call the data live, real-time, current or up to date". Approved section 10 "Not found" message (used exactly, minus bold): "The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing." "live" appears on the page only there (results.js:129). Strictly T44 and section 10 conflict → unresolved, needs the user's decision (keep, or reword T44/message). Failed lookups approved: "The format is valid, but we could not check the register right now. Try again in a few minutes." / rate limited: "The format is valid, but the register is receiving too many requests right now. Try again in a few minutes." Shown: "The format is valid, but registration information could not be retrieved right now. Try again in a few minutes." / "…could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes." Reason: later instruction in the feature message: "If lookup fails, display a clear message that registration information could not be retrieved. Do not incorrectly label the company as invalid." UX-1 allows polished wording but not changed meaning. Needs the user's confirmation of which wording wins. "Register not checked" and "Missing details" messages match the approved text.

**41/44 (item 8):** `mut2.mjs` made 44 deliberate mistakes in a temporary copy; 3 were not caught:
1. Removing `if (isBusy()) return;` in `checkOnce()`: backed up by the button being turned off synchronously in the first click's handler, and by the `needed.every(isAsked)` guard, so still one request. Reachable only by calling the click handler directly.
2. `needed.every(isAsked)` → `needed.some(isAsked)`: a **real gap** (a new number added mid-lookup would stay on "Checking…" forever). Added test "a new number added during a lookup is looked up too" and confirmed on a temporary copy that it now fails with that mistake (12 pass, 1 fail).
3. `record = result?.outcome === "found" ? result.record : null` → `result?.record`: equivalent, because every not_found/unavailable/invalid result has `record: null` in register.js, api/lookup.js and public/js/lookup.js.
**The evidence that 1 and 3 have no visible effect was from reading the code only; it has not been measured.** I planned to run the mutated copies (repeated clicks in Chrome/fake page comparing requests and final page; comparing getDetails/getRegister outputs for all outcomes) and must either do that or say plainly it is by reasoning.

**Tests removed/weakened (item 9), evidence gathered:**
- Committed tests: identifiers and list unchanged; results.test.js only additions (229/0); dev-server.test.js: no test removed or changed, only 4 helper lines edited (create `api` folder and fake `api/lookup.js` in the temp copy, capture stderr, `send()` gained `content` and `extraHeaders`) and 4 new tests. HEAD's versions of identifiers/list/results tests run against the current code: 210 of 210 pass.
- Uncommitted tests (written earlier the same day, backup in scratchpad `fix-backup/tests`): run against current code, 18 of 314 fail, exactly those describing changed behaviour: register: T23, T24 (LLP no listing status), T37 blank details; lookup-api: "a company and an LLP", "an invalid CIN", "a foreign company number", "a web address", "an attempt to add a parameter", "values that are not text"; results: "shows the name and status…", "T37: says so when the register has no name or status", "T28: the CIN's details stay…", "blank register details and other spellings of "and"…", "T24: gives an LLP its state and year…", "T25", "T27", "a failed lookup is unavailable…", "the summary counts every outcome…".
- Rewritten/renamed: register.test.js: T24 renamed "no listing status or class"; "OUT-5: a date that cannot be right gives no year" replaced by 7 date cases + "today in India" test; changed bodies T23, T37, T34 (`currentYear`→`today`). lookup-api.test.js: "a company and an LLP" (two more record fields); the 5 cases moved from "refused" (400) to the new IN-14 group of 12 (200, own answer, still never sent to data.gov.in). results.test.js (uncommitted "the register" group): six replaced (listed above plus "T26 and T47"), five with changed bodies (T25, T27, failed lookup, VAL-2, summary). lookup.test.js unchanged.
- **Must disclose:** in the OUT-5 date test the old case of a registration date that is the *number* `1973` (not text) was dropped, and `9076-01-01` was replaced by `9999-12-31`. The code still handles a number (readText → null → treated as blank, year null), but no test now covers it. The combined "values that are not text" case was split into separate null/number/list/object cases.
- My temporary browser scripts (not in the repo) were also updated: page-lookup.mjs → page-fix.mjs expectations; regress2.mjs changes one selector to `.result > .result-details` because the new register box came first.

**Untouched files (item 10):** `ai-chats/claude-code/cin-checker-full-chat.md` (sha256 `04e478f462a0…`), `scripts/export_claude_chats.py` (`def2758b6977…`), `.env`, `docs/research.md`, `.gitignore` all identical to the fingerprints before the work; the whole project is byte-identical to my last report (`rev2.before` = `fix.after`).

**Other current file states:** `src/register.js` (`lookUpAll(identifiers,{apiKey,today=todayInIndia(),limits=LIMITS})`, `todayInIndia`, `isUsableDate` 1850-01-01..today, `dateIsWrong`, `companyClass`; 3 at once, 8 s, one retry after 1 s, 30 s total, stops on 429, `redirect:"error"`); `public/js/lookup.js` (35 s wait, never throws); `results.js` (`companyDetail` register-first with "The CIN indicates the … as …" note, "Class in the register" row, `getRegister` → `{state, details, messages}`, summary "Register: 22 found, 2 not found, 1 unavailable, 3 not checked."); `index.html` privacy note "Up to 25 valid numbers are sent through our server to data.gov.in, to look up names and other details. Nothing else you paste leaves your browser." and source note; `vercel.json` adds `api/lookup.js` maxDuration 40; `package.json` start uses `--env-file-if-exists=.env`; README says lookup not on the live site, needs its own Production key, repeated requests not limited; CLAUDE.md status updated (362 tests).

**Scratchpad** (`C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad`): `review/` (complete.diff, head/), `rev2.before`, `fix.before/after`, `approved.md`, `fix-backup/`, `sub.py`, `cdp.mjs`, `page-fix.mjs` (47 checks), `regress2.mjs` (82), `behave.mjs` (54), `fake-fix.mjs` (pretend register: ports 3000 and 3999, `?mode=normal|slow|down|limited`, returns request count), `hostile.mjs`, `mut2.mjs`, `live2.mjs`, `vercel-setup/`.

## 4. Errors and fixes

- My first list of "five deviations" was incomplete and the T42 entry misdescribed the approved text; I had also overwritten approved wording in requirements.md in place. User asked for a compliance review; I admitted it, and later restored the approved text from HEAD.
- UX-4 was broken (pressing Check n times sent n× requests); fixed with the guards above.
- Future dates later in the current year were accepted; fixed by comparing full dates with today in India.
- Research says "prefer the register"; I had shown the CIN's value first; reversed per the user's instruction.
- Layout: at 320 px with 200% text the name column was too narrow → `.register` padding `0.375rem 0 0.375rem 0.5rem`, `dt flex: 0 1 3.5rem`; grid gap tightened to `0.375rem 1rem`; class row placed under Company type (`nth-child(6){grid-column:5}`).
- README has CRLF line endings (scripts must handle this); a T34 test still used `currentYear`; quoting mistakes in temporary scripts; a wrong check for the word "PRIVATE".
- Earlier: avoid non-test files ending in `-test.js`; stop temporary servers after use.

## 5. Problem Solving / checks run and results

- `npm test`: **362 tests, 361 passed, 0 failed, 1 skipped** (file link, Windows EPERM), three identical runs, also in a clean copy. Per file: app 13, dev-server 18 (1 skipped), identifiers 97, list 68, lookup-api 33, lookup 12, register 46, results 75.
- Chrome with pretend register: 47/47 new, 82/82 regression, 53/54 oldest (the one failure expects the page never to mention a register; intended change).
- Hostile requests: mixed, 26 valid (400, 0 lookups), prototype tricks, deep nesting, filter injection, too large (413), form (415), GET (405), 900 tiny entries: no unwanted lookups, no leaks; server log contains 0 identifiers/key/addresses.
- Secret scan: 35 files, key in none, no token-like text; key not in Git history (earlier).
- Live data: T23/T24 earlier (0.8 s); T25–T29 and T53 in one submission of six (1,076 ms), all matching the approved expectations; key not in reply, page or log.
- Production: page files equal `main`; `/api/lookup` 404; no new Vercel deployments (last `vercel ls` during the compliance review); I changed nothing on Vercel.

Decided earlier: chats exported last, after full shipment (fix the export script's problems first: tool output labelled "USER", empty sections, file over 2 MB, etc.); leave out the partial trial export.

Unresolved, non-blocking: `ULL/FLC/PLN` meanings; official state list; data licence text; Hobby commercial use; Safari, Firefox, real phones, screen readers untested; WAF rate-limit rule; Production env key; removal of `api/hosting-check.js` later (report first); log says `key_missing`/`http_403` rather than "setup problem".

## 6. All user messages

From earlier summaries, condensed: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, limits (25), architecture approved, final decisions. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, independent review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, Step A, security audit, Step B push of `main` only ("Never include .env, chat exports, export scripts or temporary files."). 54–55. Vercel CLI/plugin setup ("Keep human confirmation enabled for all Vercel mutations.", "Pause for my approval whenever authentication or permissions are required."). 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62. Implement the full register lookup (strict Git rules above).

Since then:
63. Requirements compliance review before approving the five deviations and the commit: read-only; quote 16.4, compare each item, find other missed requirements, check README, confirm Git/production untouched; "Wait for my approval before making any changes."
64. Implement the approved corrections (UX-4, OUT-3, OUT-4, OUT-5, DATA-1, IN-14, section 8 "Not available"/"Not checked", keep the 25 limit, DATA-6 omission accepted, README/docs, tests, T25–T29 and T53 with real data); "Do not stage, commit, push, merge, or deploy anything."; "Stop after reporting the results and wait for my review."
65. **Latest:** the read-only review with 10 items (section 1 above); "This is a review only. Stop after providing the evidence."

(Automatic background-task notifications and system reminders were not user messages.)

## 7. Pending Tasks

For the current request: finish the evidence and give the final read-only review answer covering all 10 items, then stop. After the user's approval (not before): any further fixes, commit of the 21 project files (suggested `feat: add register lookup`, staged by name, never the chat export or export script) and push to `hosting-test` only, Preview test, WAF rule, Production key, merge to `main`, removal of hosting-check, chat export, video.

## 8. Current Work

I was gathering evidence for the review. Done: fingerprint, status, complete diff file with proof, requirements.md line-by-line comparison, UX-4/OUT-5/message code beside the approved wording, test comparison and running old test versions. Not yet done: (a) measuring the UX-4 scenarios (repeat clicks, blank line added, line removed, new number added, A→B→A, clear box then A again) by request count with `fake-fix.mjs`; (b) printing actual API responses for each outcome from the real backend with the pretend register, with reply headers and the reply size for many tiny invalid entries; (c) printing the actual LLP wrong-date output; (d) running the two remaining deliberate mistakes in temporary copies to show no visible difference; (e) final fingerprint showing that the project was not modified (`rev2.before` vs new), ports 3000/3999 free, nothing staged.

## 9. Optional Next Step

Complete steps (a)–(e) using only scratchpad copies (set `GIT_OPTIONAL_LOCKS=0`, never write in the project), then deliver the review answer item by item, disclosing: the complete diff is in the file above because of its length; the A→B→A / clear-and-repaste resend edge case; the dropped number-`1973` date test case; the T44 vs section 10 conflict and the failed-lookup wording needing the user's decision; and that earlier claims about the two uncaught mistakes were from reading the code until measured. Directly from the user's latest message: "I want a read-only review of the actual working-tree changes before approving anything." and "Do not stage, commit, push, merge, deploy, or modify any files. Do not change Vercel settings. This is a review only. Stop after providing the evidence."

**Style constraints in force:** plain language; short, clear sentences; markdown links for project file references, full absolute paths for scratchpad files; "Written for: …" line only when handing over a piece for another reader; they/them for unstated pronouns; no spawning agents unless asked; commit messages end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>` unless the user gives an exact message; never `git add .`; never edit files in `ai-chats/`; never write out the chat or a video script; don't modify `.env`, `.gitignore` or `docs/research.md`; scan staged content for the API key without printing it before each commit; keep experiments in the scratchpad.

If specific details from before compaction are needed, the full transcript is at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
````

</details>

### Claude · 30 December 2026, 13:44:21 IST

I'll start with the current code and the approved requirements, before choosing any design or limits.

<details>
<summary>Tool call 424 · Bash: Record the starting state and back up the project files outside the project · 13:44:23</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
git branch --show-current; git rev-parse --short HEAD; git status --short; echo "staged: $(git diff --cached --name-only | wc -l)"
git ls-files -co --exclude-standard | sort | xargs -d '\n' sha256sum > "$S/fix2.before"; sha256sum .env >> "$S/fix2.before"; cmp "$S/rev2.after" "$S/fix2.before" && echo "identical to the reviewed state"
rm -rf "$S/fix2-backup"; mkdir -p "$S/fix2-backup"; cp -r public src api tests scripts docs CLAUDE.md README.md package.json vercel.json "$S/fix2-backup/"; ls "$S/fix2-backup"; ls "$S"
```

**description:** `Record the starting state and back up the project files outside the project`

</details>

<details>
<summary>Tool call 425 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js · 13:44:24</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js`

</details>

<details>
<summary>Tool call 426 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js · 13:44:24</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js`

</details>

<details>
<summary>Tool call 427 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js · 13:44:25</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js`

</details>

<details>
<summary>Tool call 428 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 13:44:25</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

</details>

<details>
<summary>Tool call 429 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js · 13:44:26</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js`

</details>

<details>
<summary>Tool call 430 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js · 13:44:26</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js`

</details>

<details>
<summary>Tool call 431 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js · 13:44:27</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js`

</details>

<details>
<summary>Output of tool call 424 · 13:44:42</summary>

```text
hosting-test
451cfd7
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M package.json
 M public/index.html
 M public/js/app.js
 M public/js/list.js
 M public/js/results.js
 M public/styles.css
 M scripts/dev-server.js
 M tests/dev-server.test.js
 M tests/results.test.js
 M vercel.json
?? ai-chats/claude-code/
?? api/lookup.js
?? public/js/lookup.js
?? scripts/export_claude_chats.py
?? src/register.js
?? tests/app.test.js
?? tests/lookup-api.test.js
?? tests/lookup.test.js
?? tests/register.test.js
staged: 0
identical to the reviewed state
CLAUDE.md
README.md
api
docs
package.json
public
scripts
src
tests
vercel.json
README.before.md
__pycache__
apply.mjs
apply2.mjs
approved.md
architecture.before.md
audit.py
b1.txt
b2.txt
b3.txt
b4.txt
b5.txt
b6.txt
b7.txt
b8.txt
be.py
before
before.sha
before.txt
before2
behave.mjs
behave.out
big.mjs
big2.mjs
c.before
cdp.mjs
claude-backup
claude.mjs
docs1.py
docs2.py
docs3.py
docs4.py
err.mjs
exporttest
fake-copy.log
fake-copy.mjs
fake-fix.log
fake-fix.mjs
fake-review.log
fake-review.mjs
fake-start.log
fake-start.mjs
fe.py
feature.before.sha
feature.untracked.before
fix-backup
fix.after
fix.before
fix.mjs
fix2-backup
fix2.before
fix2.mjs
guard.mjs
h
hDELETE
hFOO
hGET
hOPTIONS
hPATCH
hPOST
hPUT
hostile.mjs
hosting-fake.mjs
hosting-real.mjs
lDELETE
lGET
lHEAD
lPOST
lPUT
layout.mjs
layout.mjs.final.json
layout.mjs.new.json
layout.mjs.old.json
links.mjs
linktest
live-server.log
live.mjs
live2.mjs
msgs.mjs
mut
mut-lookup.mjs
mut2
mut2.mjs
mut3
mutant-tests.mjs
mutant.mjs
mutate.mjs
mutate2.mjs
mutate3.mjs
nft
nokey.log
old-endpoint.js
page-fix.mjs
page-lookup.mjs
perf.mjs
plugin-review
polish.mjs
prepush.py
probe.mjs
probe2.mjs
public
pubsim
r.txt
r429.mjs
readme-example.mjs
regress.mjs
regress.out
regress2.mjs
replies.mjs
requirements.before.md
rev2.after
rev2.before
review
review.after
review.before
review.mjs
shots
shots.mjs
sub.py
t29.mjs
te.py
te2.py
third.mjs
untracked.before
ux4.mjs
vercel-guide
vercel-setup
xDELETE
xGET
xHEAD
xOPTIONS
xPATCH
xPOST
xPUT
```

</details>

<details>
<summary>Output of tool call 431 · 13:44:42</summary>

```text
1	// Validation and decoding rules, shared by the browser and the backend.
2	// Use only plain JavaScript here: no document, no process.env, no secrets.
3	// IDs such as CIN-1 refer to docs/requirements.md.
4	
5	import { STATES, COMPANY_TYPES, TYPE_NOTES } from "./codes.js";
6	
7	const CIN_LENGTH = 21;
8	const OLDEST_EXPECTED_YEAR = 1850; // our assumption, so it only causes a warning (CIN-15)
9	
10	// The sections of a CIN. Positions count from 1, as in the error messages.
11	const CIN_SECTIONS = [
12	  { code: "CIN_LISTING", from: 1, to: 1, pattern: /^[LU]$/, label: "", rule: "L (listed) or U (unlisted)" },
13	  { code: "CIN_INDUSTRY", from: 2, to: 6, pattern: /^[0-9]{5}$/, label: "industry code", rule: "5 digits" },
14	  { code: "CIN_STATE", from: 7, to: 8, pattern: /^[A-Z]{2}$/, label: "state code", rule: "2 letters" },
15	  { code: "CIN_YEAR", from: 9, to: 12, pattern: /^[0-9]{4}$/, label: "year", rule: "4 digits" },
16	  { code: "CIN_TYPE", from: 13, to: 15, pattern: /^[A-Z]{3}$/, label: "company type", rule: "3 letters" },
17	  { code: "CIN_NUMBER", from: 16, to: 21, pattern: /^[0-9]{6}$/, label: "registration number", rule: "6 digits" },
18	];
19	
20	const INVISIBLE = /[\p{Cc}\p{Cf}]/u; // control and formatting characters
21	const SPACE_OR_INVISIBLE = /[\s\p{Cc}\p{Cf}]/u;
22	
23	// Checks one CIN. "valid" is only about the format, not whether the company exists.
24	// Anything that is not text (null, a number, a list...) is invalid with NOT_TEXT.
25	// It is never converted to text, because ["L17110..."] would then pass as a CIN.
26	// currentYear comes from our own code (see currentYearInIndia), never from the user.
27	// errors make a CIN invalid. warnings only ask the user to look closer (CIN-16).
28	export function checkCin(original, currentYear) {
29	  if (!Number.isInteger(currentYear)) {
30	    throw new TypeError("checkCin needs the current year as a whole number");
31	  }
32	
33	  if (typeof original !== "string") {
34	    const error = { code: "NOT_TEXT", message: "This entry is not text, so it cannot be checked." };
35	    return { original, normalized: "", valid: false, errors: [error], warnings: [], decoded: null };
36	  }
37	
38	  const normalized = normalize(original);
39	  const errors = findCinErrors(normalized);
40	  const valid = errors.length === 0;
41	  const decoded = valid ? decodeCin(normalized) : null;
42	
43	  return {
44	    original,
45	    normalized,
46	    valid,
47	    errors,
48	    warnings: valid ? findCinWarnings(decoded, currentYear) : [],
49	    decoded,
50	  };
51	}
52	
53	// The year in India at a given moment (CIN-17). Never uses the computer's own time zone,
54	// because a server on UTC reaches each new year 5½ hours after India does.
55	export function currentYearInIndia(now = new Date()) {
56	  const options = { timeZone: "Asia/Kolkata", year: "numeric" };
57	  return Number(new Intl.DateTimeFormat("en-US", options).format(now));
58	}
59	
60	// Cleans up both ends (IN-4) and capitalises a-z (IN-5). Never changes the middle (IN-7).
61	// Returns "" for anything that is not text, so it never throws.
62	export function normalize(text) {
63	  if (typeof text !== "string") return "";
64	
65	  let start = 0;
66	  let end = text.length;
67	  while (start < end && SPACE_OR_INVISIBLE.test(text[start])) start++;
68	  while (end > start && SPACE_OR_INVISIBLE.test(text[end - 1])) end--;
69	
70	  // toUpperCase() on the whole text would also turn "ß" into "SS".
71	  return text.slice(start, end).replace(/[a-z]/g, (letter) => letter.toUpperCase());
72	}
73	
74	function findCinErrors(cin) {
75	  // [...cin] splits by character, so an emoji counts as 1. cin.length would say 2.
76	  const characters = [...cin];
77	  const errors = [];
78	
79	  if (characters.length !== CIN_LENGTH) {
80	    errors.push({
81	      code: "CIN_LENGTH",
82	      message: `A CIN has ${CIN_LENGTH} characters. This one has ${characters.length}.`,
83	    });
84	  }
85	
86	  const characterError = findCharacterError(characters);
87	  if (characterError) errors.push(characterError);
88	
89	  // With the wrong length, every later position has shifted, so checking
90	  // the sections would give misleading errors (CIN-10).
91	  if (characters.length !== CIN_LENGTH) return errors;
92	
93	  for (const section of CIN_SECTIONS) {
94	    const found = characters.slice(section.from - 1, section.to).join("");
95	    if (!section.pattern.test(found)) {
96	      errors.push({ code: section.code, message: sectionMessage(section, found) });
97	    }
98	  }
99	  return errors;
100	}
101	
102	function findCharacterError(characters) {
103	  const problems = [];
104	  characters.forEach((character, index) => {
105	    if (!/^[A-Z0-9]$/.test(character)) {
106	      problems.push(`${describe(character)} at position ${index + 1}`);
107	    }
108	  });
109	  if (problems.length === 0) return null;
110	
111	  // Name the first 3 only, so a badly wrong line still gives a short message.
112	  const extra = problems.length - 3;
113	  const list = problems.slice(0, 3).join(", ") + (extra > 0 ? `, and ${extra} more` : "");
114	  return { code: "CIN_CHARACTERS", message: `A CIN has only letters and digits. Found ${list}.` };
115	}
116	
117	function describe(character) {
118	  if (INVISIBLE.test(character)) return "an invisible character";
119	  if (/\s/.test(character)) return "a space";
120	  return `"${character}"`;
121	}
122	
123	function sectionMessage({ from, to, label, rule }, found) {
124	  const place = from === to ? `Position ${from}` : `Positions ${from}–${to} (${label})`;
125	  let message = `${place} must be ${rule}. Found "${found}".`;
126	
127	  if (rule.endsWith("digits")) {
128	    if (found.includes("O")) message += " Did you mean the number 0 instead of the letter O?";
129	    if (found.includes("I")) message += " Did you mean the number 1 instead of the letter I?";
130	  }
131	  return message;
132	}
133	
134	// Only call this with a CIN that has no errors.
135	// null means "we cannot say", so the page never has to guess.
136	function decodeCin(cin) {
137	  const stateCode = cin.slice(6, 8);
138	  const yearCode = cin.slice(8, 12);
139	  const typeCode = cin.slice(12, 15);
140	
141	  return {
142	    entity: "Company",
143	    listing: cin[0] === "L" ? "Listed" : "Unlisted",
144	    state: { code: stateCode, name: STATES[stateCode] ?? null },
145	    year: { code: yearCode, value: Number(yearCode) }, // even if it is in the future
146	    type: {
147	      code: typeCode,
148	      meaning: COMPANY_TYPES[typeCode] ?? null,
149	      note: TYPE_NOTES[typeCode] ?? null,
150	    },
151	  };
152	}
153	
154	// Reads the decoded details and never changes them.
155	function findCinWarnings({ state, year, type }, currentYear) {
156	  const warnings = [];
157	
158	  if (state.name === null) {
159	    warnings.push({
160	      code: "UNKNOWN_STATE_CODE",
161	      message: `State code "${state.code}" is not in our list. It may be new, so this does not make the CIN invalid.`,
162	    });
163	  }
164	  if (year.value > currentYear) {
165	    warnings.push({
166	      code: "FUTURE_YEAR",
167	      message: `The year ${year.code} is in the future. Check for a typing mistake.`,
168	    });
169	  }
170	  if (year.value < OLDEST_EXPECTED_YEAR) {
171	    warnings.push({
172	      code: "VERY_OLD_YEAR",
173	      message: `The year ${year.code} is unusually early. Check for a typing mistake.`,
174	    });
175	  }
176	  if (type.meaning === null) {
177	    warnings.push({
178	      code: "UNKNOWN_TYPE_CODE",
179	      message: `We do not have a confirmed meaning for company type "${type.code}". This does not make the CIN invalid.`,
180	    });
181	  }
182	  return warnings;
183	}
184	
185	// ---------- Any kind of entry ----------
186	
187	const MAX_LINE_LENGTH = 100;
188	
189	// \p{Pd} is every kind of dash, including the plain hyphen. U+2212 is the minus sign.
190	const LLPIN = /^[A-Z]{3}-[0-9]{4}$/;
191	const LLPIN_WRONG_SEPARATOR = /^([A-Z]{3})(\s*[\p{Pd}\u2212]?\s*)([0-9]{4})$/u;
192	const LLPIN_PARTS = /^(.*?)(\s*[\p{Pd}\u2212][\s\p{Pd}\u2212]*)(.*)$/su;
193	const ANY_DASH = /[\p{Pd}\u2212]/u;
194	
195	// How we decide what an entry is (ID-1). The FIRST match wins, so the order matters.
196	const RECOGNITION_RULES = [
197	  { type: "TOO_LONG", matches: (text, length) => length > MAX_LINE_LENGTH },
198	  { type: "MULTIPLE", matches: (text) => /[,;]/.test(text) || countCompleteIdentifiers(text) > 1 },
199	  { type: "LLPIN", matches: (text) => LLPIN.test(text) },
200	  { type: "CIN", matches: (text, length) => length === CIN_LENGTH },
201	  { type: "LLPIN", matches: (text, length) => LLPIN_WRONG_SEPARATOR.test(text) || (length <= 10 && ANY_DASH.test(text)) },
202	  { type: "CIN", matches: (text, length) => /^[LU][0-9]/.test(text) || looksLikeCin(text, length) },
203	  { type: "FOREIGN", matches: (text) => /^F[0-9]{5}$/.test(text) },
204	];
205	
206	// Checks one entry of any kind. Gives the same result as checkCin, plus "kind":
207	// "CIN", "LLPIN", "FOREIGN" or "UNKNOWN" (ID-3).
208	export function checkIdentifier(original, currentYear) {
209	  if (!Number.isInteger(currentYear)) {
210	    throw new TypeError("checkIdentifier needs the current year as a whole number");
211	  }
212	  // checkCin already reports NOT_TEXT, so that rule stays in one place.
213	  if (typeof original !== "string") return { kind: "UNKNOWN", ...checkCin(original, currentYear) };
214	
215	  const normalized = normalize(original);
216	  const length = [...normalized].length;
217	  const rule = RECOGNITION_RULES.find(({ matches }) => matches(normalized, length));
218	
219	  const reject = (kind, code, message) => (
220	    { kind, original, normalized, valid: false, errors: [{ code, message }], warnings: [], decoded: null }
221	  );
222	
223	  switch (rule?.type) {
224	    case "CIN":
225	      return { kind: "CIN", ...checkCin(original, currentYear) };
226	    case "LLPIN": {
227	      const error = findLlpinError(normalized);
228	      if (error) return reject("LLPIN", error.code, error.message);
229	      // An LLPIN contains no state, year or listing status, so we decode only this (LLP-4).
230	      return { kind: "LLPIN", original, normalized, valid: true, errors: [], warnings: [], decoded: { entity: "LLP" } };
231	    }
232	    case "TOO_LONG":
233	      return reject("UNKNOWN", "TOO_LONG",
234	        `This line has ${length.toLocaleString("en-US")} characters, which is too long for a CIN or LLPIN.`);
235	    case "MULTIPLE":
236	      return reject("UNKNOWN", "MULTIPLE_ON_LINE", "Enter one identifier per line, without commas or semicolons.");
237	    case "FOREIGN":
238	      return reject("FOREIGN", "FOREIGN_NOT_SUPPORTED",
239	        "This looks like a foreign company number, which this tool does not support.");
240	    default:
241	      return reject("UNKNOWN", "NOT_RECOGNISED",
242	        "This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).");
243	  }
244	}
245	
246	function countCompleteIdentifiers(text) {
247	  const isComplete = (part) => LLPIN.test(part) || findCinErrors(part).length === 0;
248	  return text.split(/\s+/).filter(isComplete).length;
249	}
250	
251	function looksLikeCin(text, length) {
252	  return length >= 18 && length <= 24 && /[A-Z]/.test(text) && /[0-9]/.test(text);
253	}
254	
255	// Suggests a correction but never applies it (LLP-2, LLP-3, LLP-6).
256	function findLlpinError(text) {
257	  if (LLPIN.test(text)) return null;
258	
259	  const almost = text.match(LLPIN_WRONG_SEPARATOR);
260	  if (!almost) return { code: "LLPIN_FORMAT", message: llpinFormatMessage(text) };
261	
262	  const [, letters, separator, digits] = almost;
263	  let problem = `An LLPIN needs a plain hyphen (-). Found "${separator}".`;
264	  if (separator === "") problem = "The hyphen is missing.";
265	  if (/\s/.test(separator)) problem = `An LLPIN has a plain hyphen (-) and no spaces. Found "${text}".`;
266	  return { code: "LLPIN_HYPHEN", message: `${problem} Did you mean ${letters}-${digits}?` };
267	}
268	
269	// Names every wrong part and shows what was entered (LLP-7).
270	// The text always contains a dash here, because of the recognition rules.
271	function llpinFormatMessage(text) {
272	  const [, first, separator, last] = text.match(LLPIN_PARTS);
273	  const problems = ["An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234."];
274	
275	  if (!/^[A-Z]{3}$/.test(first)) problems.push(`The first part must be 3 letters. ${foundText(first)}`);
276	  if (separator !== "-") problems.push(`The middle must be one plain hyphen (-). ${foundText(separator)}`);
277	  if (!/^[0-9]{4}$/.test(last)) {
278	    problems.push(`The last part must be 4 digits. ${foundText(last)}`);
279	    if (last.includes("O")) problems.push("Did you mean the number 0 instead of the letter O?");
280	    if (last.includes("I")) problems.push("Did you mean the number 1 instead of the letter I?");
281	  }
282	  return problems.join(" ");
283	}
284	
285	function foundText(part) {
286	  if (part === "") return "Found nothing.";
287	  const visible = [...part].filter((character) => !INVISIBLE.test(character)).join("");
288	  return `Found "${visible}"${visible === part ? "" : " with an invisible character"}.`;
289	}
290	
```

</details>

<details>
<summary>Output of tool call 428 · 13:44:42</summary>

```text
1	// Looks up companies and LLPs in the data.gov.in register. Backend only, because it uses the API key.
2	// The key is part of every request address. So never log or return an address or an error's
3	// own text: we use only our own short reasons, such as "timeout" (SEC-3).
4	// IDs such as API-5 refer to docs/requirements.md.
5	
6	import { setTimeout as wait } from "node:timers/promises";
7	
8	const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
9	
10	const LIMITS = {
11	  atOnce: 3, // API-3
12	  attemptMs: 8_000, // API-4
13	  retryDelayMs: 1_000, // API-5
14	  totalMs: 30_000, // API-7
15	};
16	
17	// Problems that may pass by themselves. Being rate limited is not one of them (API-5).
18	const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
19	
20	// Old names and spellings found in the register (OUT-6).
21	const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
22	const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
23	
24	// Looks up a list of different, valid, normalized identifiers. Gives one result for each,
25	// in the same order: { identifier, outcome, reason, record }.
26	// outcome is "found", "not_found" or "unavailable". It never throws because a lookup failed.
27	// today is a date such as "2026-12-30".
28	export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
29	  // Shared by every lookup in this submission.
30	  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
31	  const results = [];
32	  let next = 0;
33	
34	  // Each worker takes the next identifier as soon as it has finished one.
35	  // Three workers therefore mean never more than three requests at once.
36	  async function work() {
37	    while (next < identifiers.length) {
38	      const position = next++;
39	      const identifier = identifiers[position];
40	      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
41	    }
42	  }
43	  await Promise.all(Array.from({ length: limits.atOnce }, work));
44	  return results;
45	}
46	
47	// The date in India at a given moment. India is 5½ hours ahead of UTC all year (CIN-17).
48	export function todayInIndia(now = new Date()) {
49	  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
50	}
51	
52	async function lookUpOne(identifier, run) {
53	  const result = await tryOnce(identifier, run);
54	  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
55	  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
56	
57	  await wait(run.limits.retryDelayMs);
58	  return tryOnce(identifier, run);
59	}
60	
61	async function tryOnce(identifier, run) {
62	  if (!run.apiKey) return unavailable("key_missing");
63	  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
64	  const timeLeft = run.endsAt - Date.now();
65	  if (timeLeft <= 0) return unavailable("out_of_time");
66	
67	  const address = new URL(REGISTER_ADDRESS);
68	  address.search = new URLSearchParams({
69	    "api-key": run.apiKey,
70	    format: "json",
71	    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
72	    limit: "2", // one is normal, and two would show that something is wrong
73	  });
74	
75	  try {
76	    const response = await fetch(address, {
77	      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
78	      redirect: "error", // following a redirect could send the key to another site
79	    });
80	    if (response.status === 429) {
81	      run.rateLimited = true;
82	      return unavailable("rate_limited");
83	    }
84	    if (!response.ok) return unavailable(`http_${response.status}`);
85	    return readReply(await response.json(), identifier, run.today);
86	  } catch (error) {
87	    if (error?.name === "TimeoutError") return unavailable("timeout");
88	    if (error instanceof SyntaxError) return unavailable("unreadable_reply");
89	    return unavailable("connection_failed");
90	  }
91	}
92	
93	function readReply(reply, identifier, today) {
94	  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
95	  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };
96	
97	  const [found] = reply.records;
98	  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
99	  return { outcome: "found", reason: null, record: readRecord(found, today) };
100	}
101	
102	// Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
103	// A detail that is blank or cannot be right becomes null.
104	function readRecord(found, today) {
105	  const listing = readText(found.Listingstatus);
106	  const date = readText(found.CompanyRegistrationdate_date);
107	  const dateIsUsable = date !== null && isUsableDate(date, today);
108	  return {
109	    name: readText(found.CompanyName),
110	    status: readText(found.CompanyStatus),
111	    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
112	    state: readState(found.CompanyStateCode),
113	    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
114	    dateIsWrong: date !== null && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
115	    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
116	  };
117	}
118	
119	function readText(value) {
120	  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
121	}
122	
123	// The register writes states in lowercase, such as "tamil nadu".
124	function readState(value) {
125	  const name = readText(value)?.toLowerCase();
126	  if (!name) return null;
127	  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
128	  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
129	}
130	
131	// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
132	function isUsableDate(date, today) {
133	  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
134	
135	  const parsed = new Date(`${date}T00:00:00Z`);
136	  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
137	  // Dates written like this can be compared as text, because the largest part comes first.
138	  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
139	}
140	
141	function unavailable(reason) {
142	  return { outcome: "unavailable", reason, record: null };
143	}
144	
```

</details>

<details>
<summary>Output of tool call 427 · 13:44:42</summary>

```text
1	// The backend function behind POST /api/lookup. Vercel runs it when the page sends a request.
2	// Anyone can call this address without using our page, so it checks everything again (SEC-5).
3	//
4	// Request: { "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
5	// Reply:   { "results": [{ identifier, outcome, reason, record }, ...] }
6	//          outcome: "found", "not_found" or "unavailable"
7	//          reason:  null, or for "unavailable": "rate_limited" or "error"
8	//          record:  null, or for "found": the details from src/register.js
9	//
10	// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
11	// has the outcome "invalid" or "not_supported", and "errors" that say exactly what is wrong.
12	// Match results to entries by "identifier", not by position.
13	
14	import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
15	import { MAX_LOOKUPS } from "../public/js/list.js";
16	import { lookUpAll } from "../src/register.js";
17	
18	const MAX_REQUEST_LENGTH = 2_000; // 25 CINs need about 600 characters
19	
20	export async function POST(request) {
21	  // A form on another website cannot send JSON without permission, and we never give it.
22	  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
23	    return refuse(415, "Send the request as JSON.");
24	  }
25	  const text = await request.text();
26	  if (text.length > MAX_REQUEST_LENGTH) return refuse(413, "This request is too large.");
27	
28	  const currentYear = currentYearInIndia();
29	  const entries = readList(text).map((entry) => checkIdentifier(entry, currentYear));
30	  const valid = entries.filter((entry) => entry.valid);
31	  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
32	  if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
33	    return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
34	  }
35	
36	  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
37	  logProblems(lookups);
38	  const rejected = entries.filter((entry) => !entry.valid).map(describeRejected);
39	  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...rejected] });
40	}
41	
42	// Returns the list in the request, or an empty list if there is none.
43	function readList(text) {
44	  try {
45	    const list = JSON.parse(text)?.identifiers;
46	    return Array.isArray(list) ? list : [];
47	  } catch {
48	    return [];
49	  }
50	}
51	
52	// "identifier" is exactly what was sent, so that the sender can recognise it.
53	function describeRejected({ kind, original, errors }) {
54	  const outcome = kind === "FOREIGN" ? "not_supported" : "invalid"; // a foreign number is not "invalid" (ID-2)
55	  return { identifier: original, outcome, reason: null, record: null, errors };
56	}
57	
58	// Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
59	function logProblems(results) {
60	  const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);
61	  if (reasons.length === 0) return;
62	
63	  const counts = [...new Set(reasons)].map((reason) => `${reason}: ${reasons.filter((other) => other === reason).length}`);
64	  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
65	}
66	
67	// Visitors need to know only whether to wait because of the rate limit. The log has the rest.
68	function hideTechnicalReason(result) {
69	  if (result.outcome !== "unavailable" || result.reason === "rate_limited") return result;
70	  return { ...result, reason: "error" };
71	}
72	
73	function refuse(status, message) {
74	  return reply(status, { error: message });
75	}
76	
77	function reply(status, body) {
78	  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
79	}
80	
```

</details>

<details>
<summary>Output of tool call 425 · 13:44:42</summary>

```text
1	// Connects the page: reads the text box, checks it, and shows the results.
2	// The rules are in identifiers.js and list.js. The wording is in results.js.
3	// lookup.js asks our backend about the register, after the format results are on the page.
4	// Everything is added with textContent, so pasted text can never run as HTML (SEC-6).
5	
6	import { currentYearInIndia } from "./identifiers.js";
7	import { checkList } from "./list.js";
8	import { lookUpRegister } from "./lookup.js";
9	import {
10	  filterEntries,
11	  getDetails,
12	  getNextEntries,
13	  getRegister,
14	  getShownText,
15	  getStatus,
16	  needsAttention,
17	  splitInvisible,
18	  summarize,
19	  summarizeRegister,
20	} from "./results.js";
21	
22	const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
23	const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
24	const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
25	
26	const find = (id) => document.getElementById(id);
27	const textBox = find("identifiers");
28	const inputError = find("input-error");
29	const checkButton = find("check-button");
30	const exampleButton = find("example-button");
31	const results = find("results");
32	const resultsHeading = find("results-heading");
33	const attentionFilter = find("filter-attention");
34	const resultList = find("result-list");
35	const moreButton = find("more-button");
36	
37	let allEntries = []; // everything from the last check
38	let matchingEntries = []; // the entries that pass the filter
39	let shownCount = 0; // how many of those are on the page
40	let checkedText = null; // the exact text that gave the results on the page
41	let registerResults = new Map(); // identifier → what the register lookup gave
42	let currentLookup = null; // the lookup in progress, if any: { request, identifiers }
43	let isDrawing = false; // true from pressing Check until the results are on screen
44	
45	textBox.addEventListener("input", safely(handleTextChange));
46	checkButton.addEventListener("click", safely(checkOnce));
47	exampleButton.addEventListener("click", safely(fillExample));
48	moreButton.addEventListener("click", safely(showMore));
49	find("filter-all").addEventListener("change", safely(applyFilter));
50	attentionFilter.addEventListener("change", safely(applyFilter));
51	
52	// Wraps a function so that an unexpected error becomes a plain message.
53	// Results are hidden too, because they may be only half drawn.
54	function safely(action) {
55	  return async () => {
56	    try {
57	      await action();
58	    } catch (error) {
59	      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
60	      showInputError(UNEXPECTED_PROBLEM);
61	    }
62	  };
63	}
64	
65	// ---------- Checking ----------
66	
67	// The same text is never sent twice at the same time, however often the button is pressed (UX-4).
68	async function checkOnce() {
69	  if (isBusy()) return;
70	  isDrawing = true;
71	  updateCheckButton();
72	  try {
73	    check();
74	    await nextPaint();
75	  } finally {
76	    isDrawing = false;
77	    updateCheckButton();
78	  }
79	}
80	
81	// Changed text can be checked straight away. Only the text being looked up has to wait.
82	function isBusy() {
83	  return isDrawing || (currentLookup !== null && textBox.value === checkedText);
84	}
85	
86	function updateCheckButton() {
87	  checkButton.disabled = isBusy();
88	  checkButton.textContent = isBusy() ? "Checking…" : "Check";
89	}
90	
91	function check() {
92	  // The year is worked out on every check, because a page can stay open past New Year.
93	  const text = textBox.value;
94	  const { error, entries, identifiersToLookUp } = checkList(text, currentYearInIndia());
95	  if (error) {
96	    showInputError(error.message);
97	    return;
98	  }
99	
100	  clearInputError();
101	  // Answers are kept while the page is open, so correcting one line does not look up
102	  // the others again. Failed lookups are forgotten, so they get another try.
103	  registerResults = new Map([...registerResults].filter(([, { outcome }]) => outcome !== "unavailable"));
104	  allEntries = entries;
105	  showSummary();
106	  find("filter-all").checked = true;
107	  applyFilter();
108	
109	  checkedText = text; // only now, because everything above has worked
110	  setOutdated(false);
111	  results.hidden = false;
112	  resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
113	  resultsHeading.focus({ preventScroll: true });
114	
115	  // Not awaited, so the format results never wait for the register (REL-2).
116	  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
117	}
118	
119	function nextPaint() {
120	  return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
121	}
122	
123	// The user's text is never changed or removed (UX-3).
124	function showInputError(message) {
125	  clearResults();
126	  inputError.textContent = message;
127	  inputError.hidden = false;
128	  textBox.setAttribute("aria-invalid", "true");
129	  textBox.focus();
130	}
131	
132	function clearInputError() {
133	  inputError.hidden = true;
134	  inputError.textContent = "";
135	  textBox.removeAttribute("aria-invalid");
136	}
137	
138	// Old results stay while the user corrects the text, because they list the mistakes to fix.
139	// The browser fires "input" for typing, pasting, cutting and undoing, but not for our own changes.
140	function handleTextChange() {
141	  clearInputError();
142	  if (!results.hidden) setOutdated(textBox.value !== checkedText);
143	  updateCheckButton();
144	}
145	
146	function setOutdated(isOutdated) {
147	  find("outdated-notice").hidden = !isOutdated;
148	  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
149	}
150	
151	function clearResults() {
152	  cancelLookup();
153	  setOutdated(false);
154	  results.hidden = true;
155	  resultList.replaceChildren();
156	}
157	
158	function fillExample() {
159	  const wouldLoseText = textBox.value.trim() !== "" && textBox.value !== EXAMPLE;
160	  if (wouldLoseText && !window.confirm("Replace your text with the example?")) return;
161	  textBox.value = EXAMPLE;
162	  clearInputError();
163	  clearResults();
164	  textBox.focus();
165	}
166	
167	// ---------- The register ----------
168	
169	async function startLookup(identifiers) {
170	  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
171	  const isAsked = (identifier) => currentLookup?.identifiers.includes(identifier);
172	  if (needed.length > 0 && needed.every(isAsked)) return; // the lookup in progress will answer these (UX-4)
173	  cancelLookup();
174	  if (needed.length === 0) return;
175	
176	  const lookup = { request: new AbortController(), identifiers: needed };
177	  currentLookup = lookup;
178	  const results = await lookUpRegister(needed, lookup.request); // never throws, and never waits for ever
179	  if (currentLookup !== lookup) return; // a newer check has replaced this one, so ignore the reply
180	  currentLookup = null;
181	  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
182	
183	  for (const result of results) registerResults.set(result.identifier, result);
184	  showRegisterSummary();
185	  // Only the entries already on the page. The others will use registerResults when they are drawn.
186	  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
187	    if (entry.lookup === "needed") fillEntry(resultList.children[position], entry);
188	  });
189	}
190	
191	function cancelLookup() {
192	  currentLookup?.request.abort();
193	  currentLookup = null;
194	  updateCheckButton();
195	}
196	
197	function showRegisterSummary() {
198	  find("register-summary").textContent = summarizeRegister(allEntries, registerResults);
199	}
200	
201	// ---------- Showing results ----------
202	
203	function showSummary() {
204	  const formatNumber = (number) => number.toLocaleString("en-US");
205	  find("summary").textContent = summarize(allEntries);
206	  showRegisterSummary();
207	  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
208	  find("filter-attention-text").textContent =
209	    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
210	}
211	
212	// Filters every entry, then starts again from the first 100 matches (UX-7).
213	function applyFilter() {
214	  matchingEntries = filterEntries(allEntries, attentionFilter.checked);
215	  shownCount = 0;
216	  resultList.replaceChildren();
217	  find("nothing-to-show").hidden = matchingEntries.length > 0;
218	  showNextEntries();
219	}
220	
221	// Builds the next group away from the page, then adds it in one step (UX-6).
222	function showNextEntries() {
223	  const group = document.createDocumentFragment();
224	  const entries = getNextEntries(matchingEntries, shownCount);
225	  for (const entry of entries) group.append(drawEntry(entry));
226	  resultList.append(group);
227	  shownCount += entries.length;
228	
229	  const [shown, total] = [shownCount, matchingEntries.length].map((number) => number.toLocaleString("en-US"));
230	  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";
231	
232	  const next = getNextEntries(matchingEntries, shownCount).length;
233	  moreButton.hidden = next === 0;
234	  moreButton.textContent = `Show ${next} more`;
235	}
236	
237	// Moves the keyboard position to the first new result, because the button may disappear.
238	function showMore() {
239	  const firstNew = shownCount;
240	  showNextEntries();
241	  resultList.children[firstNew].focus({ preventScroll: true });
242	}
243	
244	function drawEntry(entry) {
245	  const item = createElement("li", `result result-${getStatus(entry).name}`);
246	  item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
247	  fillEntry(item, entry);
248	  return item;
249	}
250	
251	// Also used to fill an entry again when the register replies. The <li> itself stays,
252	// so the keyboard position is not lost.
253	function fillEntry(item, entry) {
254	  const result = registerResults.get(entry.normalized);
255	  item.replaceChildren();
256	
257	  const head = createElement("div", "result-head");
258	  head.append(createElement("span", "result-line", `Line ${entry.line}`));
259	  // <bdi> keeps right-to-left text from affecting the text around it.
260	  const shownText = createElement("bdi", "result-text");
261	  appendVisible(shownText, getShownText(entry));
262	  head.append(shownText);
263	  if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
264	  head.append(drawStatus(getStatus(entry)));
265	  item.append(head);
266	  if (shownText.querySelector(".invisible-character")) {
267	    item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
268	  }
269	
270	  if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));
271	
272	  const register = getRegister(entry, result);
273	  if (register) item.append(drawRegister(register));
274	
275	  const details = getDetails(entry, result);
276	  item.append(drawDetails(details), ...drawSources(details));
277	  if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
278	}
279	
280	function drawRegister({ state, details, messages }) {
281	  const box = createElement("div", `register register-${state}`);
282	  if (details.length > 0) box.append(drawDetails(details), ...drawSources(details));
283	  for (const message of messages) box.append(createElement("p", "", message));
284	  return box;
285	}
286	
287	function drawStatus({ name, label }) {
288	  const status = createElement("span", "result-status");
289	  const symbol = createElement("span", "result-symbol", STATUS_SYMBOLS[name]);
290	  symbol.ariaHidden = "true"; // screen readers read the label instead
291	  status.append(symbol, label);
292	  return status;
293	}
294	
295	function drawMessages(messages, className, prefix = "") {
296	  const list = createElement("ul", className);
297	  for (const { message } of messages) {
298	    const line = createElement("li", "", prefix);
299	    appendVisible(line, message); // a message can quote what the user typed
300	    list.append(line);
301	  }
302	  return list;
303	}
304	
305	// Adds text to an element, with a marked code in place of each invisible character (UX-9).
306	function appendVisible(element, text) {
307	  for (const part of splitInvisible(text)) {
308	    element.append(part.invisible ? createElement("span", "invisible-character", part.text) : part.text);
309	  }
310	}
311	
312	function drawDetails(details) {
313	  const list = createElement("dl", "result-details");
314	  for (const { label, value, note } of details) {
315	    const row = document.createElement("div");
316	    const description = createElement("dd", "", value);
317	    if (note) description.append(createElement("small", "", note));
318	    row.append(createElement("dt", "", label), description);
319	    list.append(row);
320	  }
321	  return list;
322	}
323	
324	// Says once where the details came from, such as "Decoded from CIN: listing, state" (DATA-1).
325	function drawSources(details) {
326	  const sources = new Set(details.map((detail) => detail.source).filter((source) => source !== null));
327	  return [...sources].map((source) => {
328	    const labels = details.filter((detail) => detail.source === source).map((detail) => detail.label.toLowerCase());
329	    return createElement("p", "result-source", `${source}: ${labels.join(", ")}`);
330	  });
331	}
332	
333	function createElement(tag, className, text = "") {
334	  const element = document.createElement(tag);
335	  if (className) element.className = className;
336	  element.textContent = text;
337	  return element;
338	}
339	
```

</details>

<details>
<summary>Output of tool call 429 · 13:44:42</summary>

```text
1	// Turns the entries from checkList() into the words shown on the page.
2	// This file never validates anything and never touches the page, so Node can test it.
3	// It returns plain text. The page must show it with textContent, never as HTML (SEC-6).
4	// IDs such as UX-6 refer to docs/requirements.md.
5	
6	import { normalize } from "./identifiers.js";
7	import { MAX_LOOKUPS } from "./list.js";
8	
9	const RESULTS_PER_STEP = 100; // UX-6
10	const MAX_SHOWN_CHARACTERS = 100; // IN-12
11	
12	const DECODED = "Decoded from CIN"; // DATA-1
13	const FROM_REGISTER = "From register";
14	const NOT_GIVEN = "The register does not give this.";
15	
16	// What an entry that is not valid appears to be (section 8).
17	const APPEARS_TO_BE = {
18	  CIN: "Entered as a CIN (company)",
19	  LLPIN: "Entered as an LLPIN (LLP)",
20	  FOREIGN: "Foreign company number",
21	  UNKNOWN: "Not recognised",
22	};
23	
24	// The label says "format" because we have not checked that the company or LLP exists.
25	export function getStatus(entry) {
26	  if (entry.valid) return { name: "valid", label: "Valid format" };
27	  if (entry.kind === "FOREIGN") return { name: "unsupported", label: "Not supported" };
28	  return { name: "invalid", label: "Invalid format" };
29	}
30	
31	// The details to show for one entry, in order. Each has { label, value, source, note }.
32	// source and note are null when there is nothing to say.
33	// result is what the register lookup gave, if there is one.
34	export function getDetails(entry, result) {
35	  const { kind, valid, decoded } = entry;
36	  if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];
37	
38	  const record = result?.outcome === "found" ? result.record : null;
39	  if (kind === "LLPIN") {
40	    const whyMissing = record ? NOT_GIVEN : "An LLPIN does not contain this.";
41	    const whyNoYear = record?.dateIsWrong ? "The register's date is not usable." : whyMissing;
42	    return [
43	      detail("Company or LLP", decoded.entity),
44	      detail("Listing", "Not applicable to LLPs"),
45	      registerDetail("State", record?.state, entry, result, whyMissing),
46	      registerDetail("Year of incorporation", record?.year, entry, result, whyNoYear),
47	      detail("Company type", "LLP"),
48	    ];
49	  }
50	
51	  const { entity, listing, state, year, type } = decoded;
52	  const details = [
53	    detail("Company or LLP", entity),
54	    companyDetail("Listing", record?.listing, listing, `The CIN indicates the listing as ${listing}.`),
55	    companyDetail("State", record?.state, state.name ?? notKnown(state.code),
56	      `The CIN indicates the state as ${state.name ?? `code ${state.code}`}.`),
57	    companyDetail("Year of incorporation", record?.year, year.code, `The CIN indicates the year as ${year.code}.`),
58	    detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
59	  ];
60	  if (record) {
61	    if (record.dateIsWrong) details[3].note = "The register's date is not usable, so this year comes from the CIN."; // OUT-5
62	    // Not the same thing as the type: a Section 8 company can be class "Private" (OUT-4).
63	    details.push(registerDetail("Class in the register", record.companyClass, entry, result, NOT_GIVEN));
64	  }
65	  return details;
66	}
67	
68	function detail(label, value, source = null, note = null) {
69	  return { label, value, source, note };
70	}
71	
72	// A detail that both can give. The register's value comes first, and a note gives the CIN's
73	// value if it is different (OUT-3). Without a register value, the CIN's is used (OUT-2).
74	function companyDetail(label, inRegister, inCin, noteIfDifferent) {
75	  if (!inRegister) return detail(label, inCin, DECODED);
76	  return detail(label, String(inRegister), FROM_REGISTER, isSame(inRegister, inCin) ? null : noteIfDifferent);
77	}
78	
79	// The register writes "and" where our state names have "&".
80	function isSame(inRegister, inCin) {
81	  const simplify = (value) => String(value).toLowerCase().replaceAll("&", "and");
82	  return simplify(inRegister) === simplify(inCin);
83	}
84	
85	// A detail that only the register can give.
86	function registerDetail(label, value, entry, result, whyMissing = null) {
87	  if (value) return detail(label, String(value), FROM_REGISTER);
88	  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
89	}
90	
91	// Never looked up, because of the limit of 25. That is not the same as looked up without success (ST-2).
92	function isPastLimit(entry, result) {
93	  return !result && entry.lookup === "limit_reached";
94	}
95	
96	function notKnown(code) {
97	  return `Not known (code ${code})`;
98	}
99	
100	// ---------- The register ----------
101	// Kept apart from the format: a lookup never makes an entry valid or invalid (VAL-2).
102	
103	// What the register says about one entry: { state, details, messages }, or null if the entry is not valid.
104	// state is "waiting", "found", "not_found", "unavailable" or "not_checked".
105	// details are the name and status, which are never left out once the answer is known (section 8).
106	export function getRegister(entry, result) {
107	  if (!entry.valid) return null;
108	  if (!result && !isPastLimit(entry, result)) {
109	    return { state: "waiting", details: [], messages: ["Checking the register…"] };
110	  }
111	
112	  const record = result?.outcome === "found" ? result.record : null;
113	  const details = [
114	    registerDetail("Name", record?.name, entry, result),
115	    registerDetail("Status", record?.status, entry, result),
116	  ];
117	  if (record) {
118	    const messages = hasMissingDetails(entry.kind, record)
119	      ? ["We found this record, but some details are missing from the register."]
120	      : [];
121	    return { state: "found", details, messages };
122	  }
123	  if (!result) {
124	    return { state: "not_checked", details, messages: [
125	      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
126	    ] };
127	  }
128	  if (result.outcome === "not_found") {
129	    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."];
130	    if (entry.decoded.state?.code === "CT") messages.push("The copy appears to have no Chhattisgarh companies."); // DATA-8
131	    return { state: "not_found", details, messages };
132	  }
133	  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
134	  return { state: "unavailable", details, messages: [
135	    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
136	  ] };
137	}
138	
139	// Details that LLPs do not have never count as missing (ST-3).
140	function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
141	  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
142	  return expected.some((value) => !value);
143	}
144	
145	// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
146	// results is a Map from identifier to lookup result.
147	export function summarizeRegister(entries, results) {
148	  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
149	  const count = (state) => states.filter((other) => other === state).length;
150	
151	  const waiting = count("waiting");
152	  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;
153	
154	  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
155	  const parts = Object.entries(labels)
156	    .filter(([state]) => count(state) > 0)
157	    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
158	  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up
159	
160	  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
161	  return `Register: ${parts.join(", ")}.${reassurance}`;
162	}
163	
164	// ---------- Showing entries ----------
165	
166	// The entry as the user typed it, without blank characters at the ends, and shortened
167	// if it is very long (IN-12). entry.original itself is never changed.
168	export function getShownText({ original, normalized }) {
169	  // normalize() removes only the ends and keeps the length of the rest. So we need
170	  // only find where the text starts. Its own rule decides what counts as blank.
171	  let start = 0;
172	  while (start < original.length && normalize(original[start]) === "") start++;
173	  const text = original.slice(start, start + normalized.length);
174	
175	  const characters = [...text]; // by character, so an emoji is never cut in half
176	  if (characters.length <= MAX_SHOWN_CHARACTERS) return text;
177	  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
178	}
179	
180	// Characters that look like nothing or like an ordinary space: control and formatting
181	// characters, unusual spaces, and others such as U+2800. An ordinary space is not included.
182	const INVISIBLE = /((?! )[\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800])/u;
183	
184	// Splits text into parts for the page. An invisible character becomes its code, so that the
185	// user can see it (UX-9). This is only for display: the text that is checked never changes.
186	export function splitInvisible(text) {
187	  // The brackets in INVISIBLE make split() keep the characters it splits at.
188	  return text.split(INVISIBLE).filter((part) => part !== "").map((part) => {
189	    if (!INVISIBLE.test(part)) return { text: part, invisible: false };
190	    const code = part.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
191	    return { text: `U+${code}`, invisible: true };
192	  });
193	}
194	
195	export function needsAttention(entry) {
196	  return !entry.valid || entry.warnings.length > 0;
197	}
198	
199	// Always give this ALL the entries, not only those on the page (UX-7).
200	export function filterEntries(entries, onlyNeedsAttention) {
201	  return onlyNeedsAttention ? entries.filter(needsAttention) : entries;
202	}
203	
204	// The next group to add to the page, after those already there (UX-6).
205	export function getNextEntries(entries, alreadyShown) {
206	  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
207	}
208	
209	// Such as "4 entries: 2 with a valid format, 2 with an invalid format. 1 repeat." (ST-4)
210	// Always give this ALL the entries. Repeats and warnings overlap with the other counts,
211	// so they come after the full stop.
212	export function summarize(entries) {
213	  const count = (matches) => entries.filter(matches).length;
214	  const valid = count((entry) => getStatus(entry).name === "valid");
215	  const invalid = count((entry) => getStatus(entry).name === "invalid");
216	  const unsupported = count((entry) => getStatus(entry).name === "unsupported");
217	  const repeats = count((entry) => entry.sameAsLine !== null);
218	  const warned = count((entry) => entry.warnings.length > 0);
219	
220	  const statuses = [];
221	  if (valid > 0) statuses.push(`${formatNumber(valid)} with a valid format`);
222	  if (invalid > 0) statuses.push(`${formatNumber(invalid)} with an invalid format`);
223	  if (unsupported > 0) statuses.push(`${formatNumber(unsupported)} not supported`);
224	
225	  let summary = `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}: ${statuses.join(", ")}.`;
226	  if (repeats > 0) summary += ` ${formatNumber(repeats)} ${repeats === 1 ? "repeat" : "repeats"}.`;
227	  if (warned > 0) summary += ` ${formatNumber(warned)} with a warning.`;
228	  return summary;
229	}
230	
231	function formatNumber(number) {
232	  return number.toLocaleString("en-US");
233	}
234	
```

</details>

<details>
<summary>Output of tool call 430 · 13:44:42</summary>

```text
1	// Checks everything the user submitted: lines, duplicates and limits.
2	// The rules for a single entry are in identifiers.js.
3	// This file only chooses which identifiers to look up. It never sends a request.
4	// IDs such as LIST-1 refer to docs/requirements.md, section 3.1.
5	
6	import { checkIdentifier, normalize } from "./identifiers.js";
7	
8	const MAX_INPUT_LENGTH = 50_000; // the same number as 50000
9	export const MAX_LOOKUPS = 25; // different valid identifiers, not lines. Shared with the backend
10	
11	// \r\n comes first, so that a Windows line ending counts once, not twice (LIST-1).
12	const LINE_ENDING = /\r\n|\r|\n/;
13	
14	// Always returns { error, entries, identifiersToLookUp } (LIST-13).
15	// "error" is about the whole input. Problems with one line stay in that line's entry.
16	// currentYear comes from our own code, so a bad one is our mistake and throws (LIST-12).
17	export function checkList(text, currentYear) {
18	  if (!Number.isInteger(currentYear)) {
19	    throw new TypeError("checkList needs the current year as a whole number");
20	  }
21	  if (typeof text !== "string") {
22	    return rejectInput("NOT_TEXT", "This input is not text, so it cannot be checked.");
23	  }
24	  if (text.length > MAX_INPUT_LENGTH) {
25	    const limit = MAX_INPUT_LENGTH.toLocaleString("en-US");
26	    return rejectInput("INPUT_TOO_LONG", `This text is too long to check. The limit is ${limit} characters.`);
27	  }
28	
29	  const lines = findFilledLines(text);
30	  if (lines.length === 0) {
31	    return rejectInput("EMPTY_INPUT", "Enter at least one CIN or LLPIN, one per line.");
32	  }
33	  return checkLines(lines, currentYear);
34	}
35	
36	function rejectInput(code, message) {
37	  return { error: { code, message }, entries: [], identifiersToLookUp: [] };
38	}
39	
40	// Numbers the lines before removing the blank ones, so the numbers still match
41	// what the user sees in the text box (LIST-2, LIST-4).
42	function findFilledLines(text) {
43	  return text
44	    .split(LINE_ENDING)
45	    .map((original, index) => ({ line: index + 1, original }))
46	    .filter(({ original }) => normalize(original) !== "");
47	}
48	
49	function checkLines(lines, currentYear) {
50	  const entries = [];
51	  const identifiersToLookUp = [];
52	  const firstEntries = new Map(); // normalized text → the first entry that has it
53	
54	  for (const { line, original } of lines) {
55	    const result = checkIdentifier(original, currentYear);
56	    const first = firstEntries.get(result.normalized);
57	
58	    let lookup = "none"; // invalid entries are never looked up
59	    if (first) {
60	      lookup = first.lookup; // a duplicate shares the first one's lookup (LIST-8)
61	    } else if (result.valid) {
62	      lookup = identifiersToLookUp.length < MAX_LOOKUPS ? "needed" : "limit_reached";
63	      if (lookup === "needed") identifiersToLookUp.push(result.normalized);
64	    }
65	
66	    const entry = { line, sameAsLine: first ? first.line : null, lookup, ...result };
67	    entries.push(entry);
68	    if (!first) firstEntries.set(result.normalized, entry);
69	  }
70	  return { error: null, entries, identifiersToLookUp };
71	}
72	
```

</details>

<details>
<summary>Output of tool call 426 · 13:44:42</summary>

```text
1	// Asks our backend to look up identifiers in the register. It never touches the page.
2	// The backend adds the API key, so nothing secret is here.
3	
4	const WAIT_LIMIT_MS = 35_000; // a little longer than the backend's own limit of 30 seconds
5	
6	// Gives one result for each identifier: { identifier, outcome, reason, record }.
7	// It never throws. If anything goes wrong, the results say "unavailable".
8	// "request" is an AbortController, so that the page can cancel the request.
9	export async function lookUpRegister(identifiers, request) {
10	  const timer = setTimeout(() => request.abort(), WAIT_LIMIT_MS);
11	  try {
12	    const response = await fetch("/api/lookup", {
13	      method: "POST",
14	      headers: { "Content-Type": "application/json" },
15	      body: JSON.stringify({ identifiers }),
16	      signal: request.signal,
17	    });
18	    if (!response.ok) return identifiers.map(unavailable);
19	
20	    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
21	    const { results } = await response.json();
22	    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
23	    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
24	  } catch {
25	    return identifiers.map(unavailable);
26	  } finally {
27	    clearTimeout(timer);
28	  }
29	}
30	
31	function unavailable(identifier) {
32	  return { identifier, outcome: "unavailable", reason: "error", record: null };
33	}
34	
```

</details>

### Claude · 30 December 2026, 13:44:44 IST

Next: the approved requirements and the current tests.

<details>
<summary>Tool call 432 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 13:44:44</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

</details>

<details>
<summary>Output of tool call 432 · 13:44:44</summary>

````text
1	# CIN Checker: MVP requirements
2	
3	| | |
4	|---|---|
5	| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026. Section 16.4 compares the finished register lookup with this document |
6	| Deadline | 31 December 2026, 11:59 PM IST |
7	| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
8	
9	This document says **what** the application must do. It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because later parts depend on them.
10	
11	## How to read this document
12	
13	**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.
14	
15	Each requirement shows where it came from:
16	
17	| Tag | Source |
18	|---|---|
19	| **[A]** | An explicit requirement in the original assignment |
20	| **[R]** | A technical decision backed by research |
21	| **[D]** | A decision approved by the developer |
22	
23	Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it. "R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.
24	
25	### Terms
26	
27	| Term | Meaning |
28	|---|---|
29	| Register | The Company Master Data dataset on data.gov.in. It is a dated copy of MCA's records, not the live register |
30	| Lookup | One request to the data.gov.in API for one identifier |
31	| Format validity | Whether the identifier is correctly formed. Checked without any outside data |
32	| Register existence | Whether the identifier has a record in the register copy. Needs a lookup |
33	| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer |
34	| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure and not an answer |
35	| Eligible | Has a valid format, so it can be looked up. Warnings don't matter |
36	| Not available | The detail should exist, but we could not get it |
37	| Not applicable | The detail does not exist for this kind of entity, such as listing status for an LLP |
38	| Decoded | Worked out from the characters of the CIN, without a lookup |
39	| Error | The identifier is not correctly formed. No lookup happens |
40	| Warning | Something looks unusual, but the identifier may be genuine. The lookup still happens |
41	
42	## 1. Objective and MVP scope
43	
44	A user pastes a list of CINs and LLPINs, one per line, and gets back what each one means [A]. The page should be good enough to go live on filesure.in, for chartered accountants, lawyers and business owners [A].
45	
46	**The assignment and our additions**
47	
48	| Part | Source |
49	|---|---|
50	| Validate each identifier and decode what it means | **[A]** The core of the task |
51	| Look up the register | **[D]** Our addition |
52	| Show the entity's name and status | **[D]** Our addition, from the register |
53	
54	The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
55	
56	**The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.
57	
58	### 1.1 Two separate answers
59	
60	The application answers two different questions and never mixes them:
61	
62	| | Format validity | Register existence |
63	|---|---|---|
64	| Question | Is it correctly formed? | Is there a record in the register copy? |
65	| How | Rules in sections 4 and 5 | A lookup |
66	| Possible answers | Valid format, Invalid format | Found, Not found, Register unavailable, Register not checked |
67	| Always available? | Yes | No |
68	| What it does **not** prove | That the company or LLP exists | "Not found" does not prove that it doesn't exist |
69	
70	- **VAL-1 (MUST) [D]** The words "valid" and "invalid" always mean **format** validity, and the page says so.
71	- **VAL-2 (MUST) [D]** A lookup result never changes format validity. An identifier that is not found is still "Valid format".
72	
73	### 1.2 Scope
74	
75	**In scope:**
76	
77	- One page with a text box and a results area
78	- Validation that works without the data.gov.in API
79	- Lookup of correctly formed identifiers in the register
80	- Clear labels showing where each value came from
81	
82	Section 13 lists what is out of scope.
83	
84	## 2. Supported identifiers
85	
86	| Identifier | Format | Example |
87	|---|---|---|
88	| CIN (companies) | 21 letters and digits | `L17110MH1973PLC019786` |
89	| LLPIN (limited liability partnerships) | 3 letters, a hyphen, 4 digits | `AAA-0565` |
90	
91	**ID-1 (MUST) [D]** The application decides which type each entry is, so that it can give relevant errors. After normalization (section 3), it uses the first rule that matches:
92	
93	| Order | Condition | Treated as |
94	|---|---|---|
95	| 1 | More than 100 characters | Too long |
96	| 2 | Contains a comma or semicolon, or two or more complete identifiers separated by spaces | More than one identifier on a line |
97	| 3 | 3 letters, hyphen, 4 digits | Valid LLPIN |
98	| 4 | Exactly 21 characters | CIN |
99	| 5 | 3 letters then 4 digits, with nothing, spaces or any kind of dash between them. Or up to 10 characters containing any kind of dash | LLPIN with errors |
100	| 6 | Starts with `L` or `U` then a digit, or is 18–24 characters with both letters and digits | CIN with errors |
101	| 7 | `F` followed by 5 digits | Foreign company number, not supported |
102	| 8 | Anything else | Not recognised |
103	
104	**The order matters**, because one entry can match several rules. For example, `AAA-0565,AAA-0566,AAA` has exactly 21 characters, but rule 2 comes before rule 4, so it is reported as several identifiers, not as a bad CIN.
105	
106	**ID-2 (MUST) [D]** A foreign company number is labelled "Not supported", never "Invalid format" or a CIN with errors. It is not looked up.
107	
108	**ID-3 (MUST) [D]** Every result says what kind of entry it is: `CIN`, `LLPIN`, `FOREIGN` or `UNKNOWN`. A mistyped CIN or LLPIN keeps its kind, so the page can say what it appears to be. `UNKNOWN` covers entries that are too long, contain several identifiers, are not text or are not recognised.
109	
110	## 3. Input handling
111	
112	| ID | Level | Requirement | Source |
113	|---|---|---|---|
114	| IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
115	| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
116	| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines "blank" | [D] |
117	| IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
118	| IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
119	| IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
120	| IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
121	| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as "Same as line 1". Never discard duplicates | [D] |
122	| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |
123	| IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
124	| IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
125	| IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
126	| IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
127	| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
128	| IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
129	| IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
130	| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |
131	
132	### 3.1 Checking a whole list (Phase D)
133	
134	One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:
135	
136	```
137	checkList(text, currentYear) → { error, entries, identifiersToLookUp }
138	```
139	
140	All rules here are MUST and [D].
141	
142	**Splitting into lines**
143	
144	| ID | Rule |
145	|---|---|
146	| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac). The exact pattern is below the table. No other character ends a line |
147	| LIST-2 | Line numbers are physical: they start at 1 and count blank lines |
148	| LIST-3 | Keep each entry's original text exactly as entered, without its line ending |
149	| LIST-4 | A line is blank if the existing `normalize()` returns empty text for it. There is no separate rule. Blank lines are skipped **before** looking for duplicates, so empty text is never used to compare entries |
150	
151	The splitting pattern. `\r\n` comes first, so that CRLF counts as one line ending, not two:
152	
153	```js
154	/\r\n|\r|\n/
155	```
156	
157	**What `normalize()` removes, checked on 29 December 2026:** all 25 characters JavaScript counts as whitespace, all 65 control characters, and the 43 invisible formatting characters up to U+FFFF. **It does not remove every character that looks empty.** For example, a line with only a Braille blank (U+2800) or a Hangul filler (U+3164) is not blank, and is reported as "Not recognised".
158	
159	**Checking entries**
160	
161	| ID | Rule |
162	|---|---|
163	| LIST-5 | Check every entry that is not blank with the existing `checkIdentifier()`, and keep its result unchanged. One invalid entry never stops the others. Results stay in the submitted order |
164	| LIST-6 | Two entries are duplicates if their **normalized** values are the same. Every duplicate points to the first occurrence, not the previous one. Invalid duplicates are marked too. `AAA0565` and `AAA-0565` are not duplicates |
165	
166	**Choosing lookups**
167	
168	| ID | Rule |
169	|---|---|
170	| LIST-7 | Only different, valid, normalized identifiers count towards the limit of 25 (IN-11). CINs and LLPINs share the limit. Invalid entries and duplicates never use a place |
171	| LIST-8 | Each entry has one lookup status, from the table below. A valid entry past the limit is still valid and decoded |
172	| LIST-9 | `identifiersToLookUp` contains **normalized text values**, each exactly once, in the order they first appeared, and never more than 25 |
173	
174	| Entry | `lookup` | In `identifiersToLookUp`? |
175	|---|---|---|
176	| Invalid, whether first or duplicate | `none` | No |
177	| Valid, first occurrence, among the first 25 | `needed` | Yes, once |
178	| Valid, first occurrence, after the first 25 | `limit_reached` | No |
179	| Valid duplicate | Same as its first occurrence | No, it shares the first one's lookup |
180	
181	`limit_reached` is shown to the user as "Register not checked — lookup limit reached" (IN-16).
182	
183	**Inputs and whole-list errors**
184	
185	The checks run in this order, and the first problem stops the rest:
186	
187	| Order | ID | Check | If it fails |
188	|---|---|---|---|
189	| 1 | LIST-12 | `currentYear` is a whole number | Throws a `TypeError`, whatever the text is, even if it is empty. This is a mistake in our own code, not a user error. It is the same rule as in `checkIdentifier()` |
190	| 2 | LIST-11 | The input is text | Error `NOT_TEXT`. Never convert it to text |
191	| 3 | LIST-10 | `text.length` is at most 50,000, checked **before** splitting. Line endings count, and CRLF counts as 2. Exactly 50,000 is accepted | Error `INPUT_TOO_LONG` |
192	| 4 | IN-2 | At least one line is not blank | Error `EMPTY_INPUT` |
193	
194	`text.length` counts most characters as 1, but emoji and some rare characters as 2 or more.
195	
196	**The result (LIST-13)** always has the same three parts:
197	
198	| Part | Normally | After a whole-list error |
199	|---|---|---|
200	| `error` | `null` | `{ code, message }` |
201	| `entries` | One result for each line that is not blank | `[]` |
202	| `identifiersToLookUp` | As in LIST-9 | `[]` |
203	
204	Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and `lookup`, plus everything `checkIdentifier()` returns: `kind`, `original`, `normalized`, `valid`, `errors`, `warnings` and `decoded`. Problems with one entry stay in that entry's `errors`, never in the whole-list `error`.
205	
206	### Why lookups are limited to 25 (IN-11)
207	
208	The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
209	
210	- The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
211	- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
212	- When the API is healthy, 25 lookups should take about 5 seconds.
213	
214	IN-13 is only a safety limit, to stop an enormous paste from freezing the page.
215	
216	### Notes
217	
218	**Why IN-5 is so narrow:** general "convert to uppercase" functions can change other characters. For example, `ß` becomes `SS`, which changes the length. Digits must be `0`–`9` only, not digits from other scripts.
219	
220	**Why IN-7 is strict:** removing inner spaces could join two identifiers into one. A clear error is safer.
221	
222	## 4. CIN validation
223	
224	The structure comes from an official MCA document [R 10.2]. MCA does not publish the allowed state or type codes there, so unknown codes only give warnings.
225	
226	### 4.1 Errors
227	
228	| ID | Position | Rule | Error code |
229	|---|---|---|---|
230	| CIN-1 | All | Exactly 21 characters | `CIN_LENGTH` |
231	| CIN-2 | All | Only letters `A`–`Z` and digits `0`–`9` | `CIN_CHARACTERS` |
232	| CIN-3 | 1 | `L` or `U` | `CIN_LISTING` |
233	| CIN-4 | 2–6 | 5 digits | `CIN_INDUSTRY` |
234	| CIN-5 | 7–8 | 2 letters | `CIN_STATE` |
235	| CIN-6 | 9–12 | 4 digits | `CIN_YEAR` |
236	| CIN-7 | 13–15 | 3 letters | `CIN_TYPE` |
237	| CIN-8 | 16–21 | 6 digits | `CIN_NUMBER` |
238	
239	All are MUST. Source: [A] "exactly what is wrong", [R 2.1, 10.2] for the rules.
240	
241	- **CIN-9 (MUST) [A]** Report **every** error, not only the first.
242	- **CIN-10 (MUST) [D]** If the length is wrong, report only `CIN_LENGTH` and `CIN_CHARACTERS`. A missing character shifts everything after it, so the other checks would give misleading errors.
243	- **CIN-11 (MUST) [D]** Do not claim to detect typing mistakes. A CIN has no known check digit, so a mistyped CIN can still have a valid format [R 2.1].
244	
245	### 4.2 Warnings
246	
247	These are built in Phase B. Phase A already accepts these CINs as valid.
248	
249	| ID | Condition | Warning code | Source |
250	|---|---|---|---|
251	| CIN-12 | State code is not in table 4.3 | `UNKNOWN_STATE_CODE` | [D] |
252	| CIN-13 | Type code is not in table 4.4, or its meaning is unconfirmed | `UNKNOWN_TYPE_CODE` | [D] |
253	| CIN-14 | Year is in the future | `FUTURE_YEAR` | [D] |
254	| CIN-15 | Year is before 1850. **This only warns, and never rejects a CIN** | `VERY_OLD_YEAR` | [D] |
255	
256	All are MUST.
257	
258	- **CIN-16 (MUST) [D]** Warnings never make an identifier invalid and never prevent a lookup.
259	- **CIN-17 (MUST) [D]** "Future" is judged using the current year **in India (IST)**. Servers often use UTC, which is 5½ hours behind. Without this rule, new CINs would get a false warning in the first hours of 2027.
260	- **CIN-18 (MUST) [D]** Every CIN with a valid format keeps its decoded year as a number, including future years such as 2099 and very old ones such as 1073. The warning explains the problem. The year is never hidden or changed.
261	- **1850 is an assumption.** The oldest CIN year in our sample is 1905 [R 2.5]. The limit is only meant to catch impossible years.
262	
263	### 4.3 Known state codes
264	
265	| Codes | State or UT | Codes | State or UT | Codes | State or UT |
266	|---|---|---|---|---|---|
267	| AN | Andaman & Nicobar Islands | HP | Himachal Pradesh | NL | Nagaland |
268	| AP | Andhra Pradesh | HR | Haryana | OR, OD | Odisha |
269	| AR | Arunachal Pradesh | JH | Jharkhand | PB | Punjab |
270	| AS | Assam | JK | Jammu & Kashmir | PY | Puducherry |
271	| BR | Bihar | KA | Karnataka | RJ | Rajasthan |
272	| CH | Chandigarh | KL | Kerala | SK | Sikkim |
273	| CT | Chhattisgarh | LD | Lakshadweep | TG, TS | Telangana |
274	| DD | Daman & Diu | LH | Ladakh | TN, TZ | Tamil Nadu |
275	| DL, DC | Delhi | MH, PN, MR, ME | Maharashtra | TR | Tripura |
276	| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, UW | Uttar Pradesh |
277	| GA | Goa | MN | Manipur | UR, UT | Uttarakhand |
278	| GJ | Gujarat | MP | Madhya Pradesh | WB, WR | West Bengal |
279	| | | MZ | Mizoram | | |
280	
281	Source: [R 2.3, 11.12].
282	
283	- **`CT` is supported, but not officially confirmed.** A real listed company from Raipur uses it in its CIN, `L27106CT1999PLC013756` [R 11.11], and a published secondary list agrees [R 2.3]. We found no official MCA list of state codes.
284	- **`CG` is treated as unknown.** Only one published list gives it, so it gives a warning and no state is shown.
285	
286	### 4.4 Known company type codes
287	
288	| Code | Meaning shown | Code | Meaning shown |
289	|---|---|---|---|
290	| PTC | Private limited company | SGC | State government company |
291	| PLC | Public limited company | FTC | Private subsidiary of a foreign company |
292	| OPC | One Person Company | GAP | Public guarantee and association company |
293	| NPL | Not-for-profit (Section 8) company | GAT | Private guarantee and association company |
294	| GOI | Union government company | ULT | Private company with unlimited liability |
295	
296	Source: [R 2.4].
297	
298	**`NPL` (MUST) [D]:** the code appears in the register, but its meaning comes from secondary sources only. Whenever the meaning is shown, also show this note: "This meaning comes from secondary sources, not from official data."
299	
300	`ULL`, `FLC` and `PLN` have unconfirmed meanings, so they give a warning and **no meaning is shown**.
301	
302	## 5. LLPIN validation
303	
304	| ID | Level | Rule | Error code | Source |
305	|---|---|---|---|---|
306	| LLP-1 | MUST | Exactly 3 letters, a hyphen, 4 digits | `LLPIN_FORMAT` | [R 3] |
307	| LLP-2 | MUST | If only the hyphen is missing, say so and suggest the corrected form | `LLPIN_HYPHEN` | [D] |
308	| LLP-3 | MUST | If another kind of dash was used, such as `–`, say that a plain hyphen is needed | `LLPIN_HYPHEN` | [D] |
309	| LLP-4 | MUST | Do not decode state, year or anything else from an LLPIN | n/a | [R 3] |
310	| LLP-6 | MUST | If there are spaces in place of the hyphen, or around it, the entry is **invalid**. Say so and suggest the corrected form. Never remove the spaces automatically, and keep the original entry | `LLPIN_HYPHEN` | [D] |
311	| LLP-7 | MUST | For any other LLPIN error, name **every** part that is wrong (the first part, the hyphen, the last part) and show what was actually entered | `LLPIN_FORMAT` | [A] "exactly what is wrong", [D] |
312	
313	### 5.1 LLP details that need a lookup
314	
315	An LLPIN is only a reference number, so most details must come from the register:
316	
317	| Detail | From the LLPIN alone | From the register | If not found or unavailable |
318	|---|---|---|---|
319	| Valid format, and errors | Yes | n/a | Still shown |
320	| Company or LLP | Yes: LLP | n/a | Still shown |
321	| Name | No | Yes | Not available |
322	| State | **No** | Yes | Not available |
323	| Year of incorporation | **No** | Yes, from the registration date | Not available |
324	| Listed/unlisted | No | No. The field is empty for LLPs | Not applicable to LLPs |
325	| Company type | LLP | No. The field is empty for LLPs | LLP |
326	| Status, such as Active | No | Yes | Not available |
327	
328	**LLP-5 (MUST) [D]** "Not available" and "Not applicable" are different. **Not available** means the detail exists but we could not get it. **Not applicable** means LLPs do not have it.
329	
330	### 5.2 Basis
331	
332	This format matched all 146 LLPs in our sample, but **we found no official definition of it**.
333	
334	Suggested corrections are shown to the user, never applied automatically.
335	
336	## 6. API lookup behaviour
337	
338	| ID | Level | Requirement | Source |
339	|---|---|---|---|
340	| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
341	| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
342	| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
343	| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
344	| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
345	| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
346	| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
347	| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
348	
349	**What each API response means:**
350	
351	| Response | Retry once? | Result |
352	|---|---|---|
353	| Success with one matching record | No | Record found |
354	| Success with an empty list | **No** | Not found in the register |
355	| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
356	| Timeout or connection failure | Yes | Register unavailable if the retry fails |
357	| HTTP 500, 502, 503 or 504 | Yes | Register unavailable if the retry fails |
358	| HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
359	| Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
360	
361	**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
362	
363	## 7. Result states
364	
365	Every identifier ends in exactly one state:
366	
367	| State | When | What is shown |
368	|---|---|---|
369	| **Invalid format** | One or more errors | Original entry and every error. No decoded values |
370	| **Not supported** | A foreign company number (ID-2) | Original entry and the explanation in section 10. No lookup |
371	| **Valid format, record found** | A record matched, and every applicable field has a usable value | All fields |
372	| **Valid format, record found with missing details** | A record matched, but an applicable field was blank or impossible | Available fields. Missing ones are labelled |
373	| **Valid format, not found in the available register** | The API answered with an empty list | Decoded CIN details, plus the explanation in section 10 |
374	| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
375	| **Valid format, register unavailable** | The lookup failed, or was stopped by API-6 or API-7 | Decoded CIN details, plus the explanation in section 10 |
376	
377	- **ST-1 (MUST) [D]** While a lookup is running, show "Checking the register…". This is temporary, not a final state.
378	- **ST-2 (MUST) [D]** Never mix up "not found", "unavailable" and "not checked". They mean: the API said no, the API failed, and we never asked.
379	- **ST-5 (MUST) [D]** The backend reports "rate limited" separately from other failures, and the page explains it. Never turn any failure into "not found".
380	- **ST-3 (MUST) [D]** Fields that do not apply to LLPs do not count as missing.
381	- **ST-4 (SHOULD) [D]** Show a summary above the results, such as "30 lines: 22 found, 2 not found, 1 unavailable, 3 not checked, 2 invalid".
382	
383	## 8. Required output fields
384	
385	The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
386	
387	| # | Detail | Company: found | Company: not found or unavailable | LLP: found | LLP: not found or unavailable |
388	|---|---|---|---|---|---|
389	| 1 | Validity | Valid format | Valid format | Valid format | Valid format |
390	| 2 | Exact error reason | None | None | None | None |
391	| 3 | Company or LLP | Company | Company | LLP | LLP |
392	| 4 | Listed/unlisted | Register | Decoded | Not applicable to LLPs | Not applicable to LLPs |
393	| 5 | State | Register | Decoded, if the code is known | Register | Not available |
394	| 6 | Year of incorporation | Register | Decoded, with a warning if it is in the future or before 1850 | Register | Not available |
395	| 7 | Company type | Register, plus decoded type | Decoded, if the code is known | LLP | LLP |
396	| + | Name | Register | Not available | Register | Not available |
397	| + | Status, such as Active or Strike Off | Register | Not available | Register | Not available |
398	
399	**When the register was not checked**, follow the "not found or unavailable" columns, but show "Not checked" in place of "Not available" [D].
400	
401	**For an invalid identifier**, show "Invalid format" (1) and every error (2). Details 4 to 7, the name and the status are not shown. For detail 3, show what it appears to be, such as "Entered as a CIN (company)", or "Not recognised".
402	
403	| ID | Level | Requirement | Source |
404	|---|---|---|---|
405	| OUT-1 | MUST | Take values from these API fields: name `CompanyName`; listing `Listingstatus`; state `CompanyStateCode`; year from `CompanyRegistrationdate_date`; type `CompanyClass` | [R 11.4] |
406	| OUT-2 | MUST | If a register value is blank or impossible, use the decoded value, labelled as decoded. If there is none, show "Not available" | [D] |
407	| OUT-3 | MUST | If the register and the CIN disagree on listing status, state or year, show the register value and a note giving the CIN's value | [R 7], note [D] |
408	| OUT-4 | MUST | For companies, show the register's class and the decoded type together. They describe different things: a Section 8 company may be class "Private" but type "Not-for-profit" | [D] |
409	| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN" | [R 11.14], [D] |
410	| OUT-6 | MUST | Show modern state names. For example, `orissa` becomes Odisha, `chattisgarh` becomes Chhattisgarh, `pondicherry` becomes Puducherry | [R 4.2] |
411	| OUT-7 | MUST | Do not use `CompanyIndian/Foreign Company`, which has inconsistent values | [R 11.4] |
412	| OUT-8 | MUST | Work out "Company or LLP" from the identifier's format, so it is available without a lookup | [A], method [R 3] |
413	| OUT-9 | MUST | Show the entity's name whenever the register provides it | [D] |
414	| OUT-10 | MUST | Show `CompanyStatus` when the register provides it, as at the date of the register copy. It never changes format validity: a struck-off company can have a valid CIN | [D] |
415	
416	## 9. Data provenance and freshness
417	
418	| ID | Level | Requirement | Source |
419	|---|---|---|---|
420	| DATA-1 | MUST | Label the name, the status and details 4 to 7 as "From register" or "Decoded from CIN". "Company or LLP", and the type "LLP", come from the identifier's format | [D] |
421	| DATA-2 | MUST | Explain that decoded values reflect the CIN's text and do not confirm that the company exists | [D] |
422	| DATA-3 | MUST | Never call the data live, real-time, current or up to date | [D] |
423	| DATA-4 | MUST | Never say that a company or LLP does not exist because it is absent from the register | [D] |
424	| DATA-5 | MUST | Say that the register copy had registrations up to **5 August 2026 when checked on 29 December 2026** | [R 11.3] |
425	| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published | [D] |
426	| DATA-7 | MUST | Credit the source: Ministry of Corporate Affairs, through data.gov.in | [R 4.2] |
427	| DATA-8 | SHOULD | If a CIN with state code `CT` is not found, explain that the register copy appears to have no Chhattisgarh companies | [R 11.11] |
428	
429	**Publication date and newest record are different things.** The copy was published on 13 October 2026, but its newest record is from 5 August 2026.
430	
431	## 10. Messages and user-facing behaviour
432	
433	**UX-1 (MUST) [D]** Messages use plain language, say what is wrong and where, and never show technical details such as status codes. Wording may be polished, but not its meaning.
434	
435	### Input messages
436	
437	These are about the whole input, not one entry (section 3.1).
438	
439	| Situation | Code | Message |
440	|---|---|---|
441	| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
442	| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
443	| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |
444	
445	### Error messages
446	
447	| Code | Example message |
448	|---|---|
449	| `CIN_LENGTH` | A CIN has 21 characters. This one has 20. |
450	| `CIN_CHARACTERS` | A CIN has only letters and digits. Found a space at position 7. |
451	| `CIN_LISTING` | Position 1 must be L (listed) or U (unlisted). Found "X". |
452	| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". |
453	| `CIN_STATE` | Positions 7–8 (state code) must be 2 letters. Found "M1". |
454	| `CIN_YEAR` | Positions 9–12 (year) must be 4 digits. Found "19A3". |
455	| `CIN_TYPE` | Positions 13–15 (company type) must be 3 letters. Found "P1C". |
456	| `CIN_NUMBER` | Positions 16–21 (registration number) must be 6 digits. Found "01978A". |
457	| `LLPIN_FORMAT` | An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA". The last part must be 4 digits. Found "056". |
458	| `LLPIN_HYPHEN` (missing) | The hyphen is missing. Did you mean AAA-0565? |
459	| `LLPIN_HYPHEN` (another dash) | An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565? |
460	| `LLPIN_HYPHEN` (spaces) | An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565? |
461	| `TOO_LONG` | This line has 5,000 characters, which is too long for a CIN or LLPIN. |
462	| `MULTIPLE_ON_LINE` | Enter one identifier per line, without commas or semicolons. |
463	| `FOREIGN_NOT_SUPPORTED` | This looks like a foreign company number, which this tool does not support. |
464	| `NOT_RECOGNISED` | This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234). |
465	| `NOT_TEXT` | This entry is not text, so it cannot be checked. |
466	
467	The values shown in quotes, and the suggested corrections, always come from the actual entry.
468	
469	**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
470	
471	### Warning messages
472	
473	| Code | Example message |
474	|---|---|
475	| `UNKNOWN_STATE_CODE` | State code "XX" is not in our list. It may be new, so this does not make the CIN invalid. |
476	| `UNKNOWN_TYPE_CODE` | We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid. |
477	| `FUTURE_YEAR` | The year 2099 is in the future. Check for a typing mistake. |
478	| `VERY_OLD_YEAR` | The year 1073 is unusually early. Check for a typing mistake. |
479	
480	### Lookup messages
481	
482	| State | Message |
483	|---|---|
484	| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
485	| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |
486	| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |
487	| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
488	| Missing details | We found this record, but some details are missing from the register. |
489	
490	### Page behaviour
491	
492	- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
493	- **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
494	- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
495	- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
496	- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
497	- **UX-8 (MUST) [D]** Always make clear whether the results belong to the current text or an earlier one. When the text differs from the text last checked successfully, keep the results, but change their heading from "Results" to "Previous results" and show: "Your text has changed. Press Check to update these results." If the text is changed back exactly, undo both.
498	- **UX-9 (MUST) [D]** Show a character that cannot be seen, such as U+2800, as a marked code. This is only for display: validation always uses the original text.
499	
500	### Design and first use
501	
502	| ID | Level | Requirement | Source |
503	|---|---|---|---|
504	| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
505	| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
506	| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
507	| DES-4 | MUST | The text box has a visible label and shows an example CIN and LLPIN | [D] |
508	| DES-5 | SHOULD | A "Try an example" button fills in a few sample identifiers | [D] |
509	| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |
510	
511	### Responsive design and mobile use
512	
513	"Responsive" means that the layout adapts to the screen size.
514	
515	| ID | Level | Requirement | Source |
516	|---|---|---|---|
517	| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
518	| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
519	| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
520	| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
521	| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
522	| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |
523	
524	## 11. Security and privacy
525	
526	| ID | Level | Requirement | Source |
527	|---|---|---|---|
528	| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
529	| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
530	| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
531	| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
532	| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
533	| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
534	| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
535	| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
536	
537	## 12. Performance and reliability
538	
539	| ID | Level | Requirement | Source |
540	|---|---|---|---|
541	| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
542	| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
543	| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
544	| REL-4 | MUST | One failed lookup does not affect other results | [D] |
545	| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
546	| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
547	| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
548	| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
549	
550	**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
551	
552	## 13. Out of scope for the MVP
553	
554	- Searching by company name
555	- Foreign company numbers, director numbers (DIN) or GST numbers
556	- Extra register details: capital, address, directors, charges or filings
557	- Live MCA data, scraping, or bypassing any captcha
558	- Paid data providers, including FileSure's API
559	- User accounts, saved history or a database
560	- File upload, or export to CSV or Excel
561	- Automatic correction of identifiers
562	- Decoding the industry code
563	- Caching, until the core application works
564	
565	## 14. Acceptance criteria and test scenarios
566	
567	**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
568	
569	### 14.1 Input
570	
571	| # | Test | Expected result |
572	|---|---|---|
573	| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
574	| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |
575	| T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
576	| T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
577	| T5 | 25 different valid identifiers | All validated and looked up |
578	| T6 | 30 different valid identifiers | 30 results. The first 25 are looked up. The last 5 say "Register not checked — lookup limit reached" and still show decoded CIN details |
579	| T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
580	| T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
581	| T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
582	| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |
583	| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |
584	| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
585	
586	**Whole list (section 3.1).** These run without the API:
587	
588	| # | Test | Expected result |
589	|---|---|---|
590	| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
591	| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
592	| T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, because `normalize()` keeps these characters. Each is an entry checked by `checkIdentifier()`, and is invalid with `NOT_RECOGNISED` |
593	| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
594	| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
595	| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
596	| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
597	| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
598	| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
599	| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
600	| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
601	| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
602	| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
603	| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
604	| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
605	| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
606	| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
607	| T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
608	| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
609	| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
610	
611	**Long result lists (UX-6 and UX-7):**
612	
613	| # | Test | Expected result |
614	|---|---|---|
615	| T87 | 250 entries | Shown as 100, then 100, then 50, in order, with none missing or repeated. The summary counts all 250 |
616	| T88 | 2,000 entries where only the last one is invalid | "Needs attention" shows that entry straight away |
617	
618	### 14.2 Validation without the API
619	
620	| # | Input | Expected result |
621	|---|---|---|
622	| T10 | `L17110MH1973PLC01978` | `CIN_LENGTH` only: 20 characters |
623	| T11 | `L17110MH1973PLC0197866` | `CIN_LENGTH` only: 22 characters |
624	| T12 | `X1711OMH19A3PLC019786` | Three errors: listing, industry and year |
625	| T13 | `L17110 MH1973PLC019786` | `CIN_LENGTH` and `CIN_CHARACTERS` |
626	| T14 | `U74999XX2020PTC123456` | Valid, with an unknown state warning |
627	| T15 | `U74999DL2020XYZ123456` | Valid, with an unknown type warning |
628	| T16 | `U74999DL2099PTC123456` | Valid. Year 2099 is kept, with a future year warning |
629	| T62 | `U74999DL1073PTC123456` | Valid. Year 1073 is kept, with a very old year warning |
630	| T17 | A CIN from 2027, at 1:00 AM IST on 1 January 2027 | No future year warning |
631	| T18 | `AAA0565` | `LLPIN_HYPHEN`, suggesting `AAA-0565` |
632	| T19 | `AAA–0565` with a long dash | `LLPIN_HYPHEN` |
633	| T20 | `AA-0565`, `AAA-056`, `AAA-O565` | `LLPIN_FORMAT` for each, naming the part that is wrong and showing what was entered |
634	| T21 | `hello` and `F06315` | "Not recognised" and "foreign company" |
635	| T22 | `L17110MH1973PLC019786, AAA-0565` on one line | `MULTIPLE_ON_LINE` |
636	| T59 | `null`, a number, a list or an object, passed directly to the validation code | `NOT_TEXT`, without crashing. A list holding a valid CIN is also invalid |
637	| T60 | State codes `CT` and `CG` | Both valid. `CT` is Chhattisgarh. `CG` has no state name, and gives an unknown state warning |
638	| T63 | `AAA 0565`, `AAA - 0565` | Invalid. `LLPIN_HYPHEN`, suggesting `AAA-0565`. The original entry is unchanged |
639	| T64 | `L17110MH1973PLC019786 AAA-0565` | `MULTIPLE_ON_LINE` only |
640	| T65 | `F06315` | Labelled "Not supported", with no CIN errors |
641	| T66 | Entries that match several recognition rules | The first matching rule in ID-1 wins |
642	| T61 | `U74999DL2020NPL123456` | Not-for-profit (Section 8) company, always with the note about its source |
643	
644	### 14.3 Lookups with the real API
645	
646	Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
647	
648	| # | Input | Expected result |
649	|---|---|---|
650	| T23 | `L17110MH1973PLC019786` | Found: Reliance Industries Limited, Listed, Maharashtra, 1973, Public |
651	| T24 | `AAA-0565` | Found: Terra Nova Supply Services LLP, Haryana, 2010. Listing "Not applicable". **Not** marked as missing details |
652	| T25 | `U99999MH2020PTC999999` | Not found. Decoded: Unlisted, Maharashtra, 2020, Private limited |
653	| T26 | `ZZZ-9999` | Not found. Name, state and year "Not available" |
654	| T27 | `L27106CT1999PLC013756` | Not found, although the company is real. Wording does not suggest otherwise. State is still decoded as Chhattisgarh |
655	| T28 | `U14107ML2006PTC008239` | Found. Year 2008 from the register, with a note that the CIN says 2006 |
656	| T29 | `U99999DL9999PLC905030` | Found with missing details. Year 9999 is decoded from the CIN, with a future year warning and a note that the register's date is not usable |
657	
658	**T23 also protects against a hidden bug.** A misspelled filter name makes the API return an empty list, which looks the same as "not found" [R 11.7].
659	
660	### 14.4 API failures (simulated)
661	
662	| # | Situation | Expected result |
663	|---|---|---|
664	| T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
665	| T31 | First attempt times out, second succeeds | Record found |
666	| T32 | Empty list | "Not found". Exactly one attempt |
667	| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
668	| T34 | HTTP 403, or no key set | One attempt or none. "Unavailable", without technical details |
669	| T35 | Record returned for a different CIN | Not shown. "Register unavailable" |
670	| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
671	| T37 | Company record with an empty state | Found with missing details. State decoded and labelled |
672	| T38 | 10 lookups | Never more than 3 at once |
673	
674	### 14.5 Security and deployment
675	
676	| # | Test | Expected result |
677	|---|---|---|
678	| T39 | Search the page's files and all browser traffic for the key | Not found |
679	| T40 | Search the logs for the key after a failed lookup | Not found |
680	| T41 | Search the Git history for the key | Not found |
681	| T42 | Send 26 identifiers straight to the backend, skipping the page | Never more than 25 lookups |
682	| T43 | Run T23 and T24 on the **public website** | Same results as on the developer's computer |
683	| T44 | Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist |
684	
685	### 14.6 Mobile and output details
686	
687	| # | Test | Expected result |
688	|---|---|---|
689	| T45 | Open the page 360 pixels wide and check T12, T23 and T24 | No sideways scrolling. Everything is readable and usable |
690	| T46 | Repeat T23 on a real phone, using mobile data | Works |
691	| T47 | Check `AAA-0565` with the API unavailable (simulated) | Valid format, LLP. Listing "Not applicable". Name, state and year "Not available" |
692	| T48 | Compare T23 and T24 with section 8 | All seven details, the name and the status are present, each with its source |
693	| T53 | `AAA-0072` | Found, with status "Strike Off". Still "Valid format". Seen in the third-party mirror only, so confirm it first |
694	| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
695	| T55 | Ask someone who has never seen the page to check a CIN | They succeed without help |
696	
697	### 14.7 Delivery
698	
699	| # | Test | Expected result |
700	|---|---|---|
701	| T49 | Open the public website in a private browser window | Works without signing in to anything |
702	| T50 | Open the GitHub repository in a private browser window | Visible, including `docs/` and `ai-chats/` |
703	| T51 | Open every file in `ai-chats/` | Each is Markdown, shows the developer's own messages in full, and matches its export. Every conversation is included |
704	| T52 | Check the video | Screen and camera are both visible, it is 10 minutes or less, and its link opens without special access |
705	
706	## 15. Delivery requirements
707	
708	| ID | Level | Requirement | Source |
709	|---|---|---|---|
710	| DEL-1 | MUST | The page is online, on a **free host** | [A] |
711	| DEL-2 | MUST | The link opens for anyone, **without signing in** | [A] |
712	| DEL-3 | MUST | All code is pushed to a public GitHub repository | [A] |
713	| DEL-4 | MUST | **Every** AI conversation about this task is included, unedited | [A] |
714	| DEL-5 | MUST | Each conversation is saved as **Markdown (`.md`)** in `ai-chats/`. PDFs and screenshots are not accepted | [A] |
715	| DEL-6 | MUST | Claude.ai and ChatGPT conversations also have share links | [A] |
716	| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
717	| DEL-8 | MUST | Everything is sent through the "Send your work" tab by Thursday 31 December 2026, 11:59 PM IST | [A] |
718	| DEL-9 | MUST | Research and requirements are documented in Markdown | [D] |
719	
720	**Without the AI chats and the video, the project is not reviewed** [A].
721	
722	### AI conversations
723	
724	- **Do not ask an AI to write out the chat.** The assignment treats that as a rewrite [A]. Use an export tool.
725	- Open each file and check that your own messages appear in full [A].
726	- Include conversations with **any** AI tool used for this task, including any used to plan or write prompts [A].
727	- Export last, so the final messages are included [D].
728	- Before publishing, search the files for the API key. **If it is there, do not edit the log.** Revoke or replace the key [D].
729	- The logs contain the developer's email address and Windows username. The developer accepts both becoming public [D].
730	
731	### Video
732	
733	The assignment asks for the story of the project [A]: what you built, how the parts connect, the decisions you made, how you steered the AI, what the AI got wrong, and how you fixed it.
734	
735	**Reading from a script disqualifies the project** [A], so this project will not include one. A few points on paper are allowed.
736	
737	### Build order [D]
738	
739	1. **Core page:** validation and decoding. This covers every assignment detail for CINs.
740	2. **Early hosting test:** put the core page online as soon as it works, and test one API lookup from there.
741	3. **Register integration:** name, status, and LLP state and year.
742	4. **Final deployment and full tests.**
743	
744	### How the project is scored
745	
746	| Area | Points |
747	|---|---|
748	| AI steering | 35 |
749	| System architecture | 20 |
750	| Functionality | 20 |
751	| Presentation | 15 |
752	| Design | 10 |
753	
754	Shortlisted candidates change their own page live, using AI tools. The code should therefore be simple to explain and easy to change.
755	
756	## 16. Decisions
757	
758	### 16.1 Still open
759	
760	| # | Question | Status |
761	|---|---|---|
762	| 1 | **How is the Claude Code conversation exported as Markdown?** (DEL-5) | Open. Try an export tool first. A script that copies the text exactly is the fallback, after asking FileSure whether it is acceptable |
763	
764	### 16.2 Approved proposals
765	
766	The developer approved all 46 proposals on 29 December 2026, with the conditions shown.
767	
768	| # | ID | Proposal | Condition |
769	|---|---|---|---|
770	| 1 | ID-1 | Use a fixed order of rules to tell CINs and LLPINs apart |  |
771	| 2 | IN-8 | Mark repeats with wording such as "Same as line 1" |  |
772	| 3 | IN-9 | Keep the submitted order and show line numbers |  |
773	| 4 | IN-12 | Treat a line over 100 characters as too long, and shorten it on screen | Shortened on screen only. The original is kept |
774	| 5 | IN-13 | Safety limit of 50,000 characters in total |  |
775	| 6 | IN-14 | One bad entry does not stop the others |  |
776	| 7 | IN-15 | The backend enforces the limits too |  |
777	| 8 | CIN-10 | When the length is wrong, show only length and character errors |  |
778	| 9 | CIN-11 | Don't claim to catch typing mistakes |  |
779	| 10 | CIN-13 | Warn for `ULL`, `FLC` and `PLN`, and show no meaning |  |
780	| 11 | CIN-15 | Warn for years before 1850 | Warns only, never rejects |
781	| 12 | CIN-17 | Use Indian time to decide what is a future year |  |
782	| 13 | LLP-2 | If the hyphen is missing, suggest the corrected form |  |
783	| 14 | LLP-3 | If a long dash was used, ask for a plain hyphen |  |
784	| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
785	| 16 | API-8 | Use a record only if its CIN matches the request |  |
786	| 17 | ST-1 | Show "Checking the register…" during lookups |  |
787	| 18 | ST-3 | "Not applicable" does not count as missing |  |
788	| 19 | ST-4 | Show a summary line above the results |  |
789	| 20 | OUT-2 | If a register value is missing, show the decoded one, labelled |  |
790	| 21 | OUT-3 | If the register and CIN disagree, add a note |  |
791	| 22 | OUT-4 | Show the register's class and the decoded type together |  |
792	| 23 | OUT-5 | Ignore register dates that are not real, in the future, or before 1850 | Keep the CIN's year and explain the difference |
793	| 24 | DATA-6 | Show the dataset's publication date from the API | Only if reliable. Not a sign of data coverage |
794	| 25 | UX-1 | Plain messages without technical details |  |
795	| 26 | UX-2 | Suggest 0 or 1 when `O` or `I` appears in a number |  |
796	| 27 | UX-3 | Keep the user's text after submitting |  |
797	| 28 | UX-4 | Prevent sending the same submission twice at once |  |
798	| 29 | UX-5 | Don't rely on colour alone, and support the keyboard |  |
799	| 30 | DES-4 | Label the text box and show example identifiers |  |
800	| 31 | DES-5 | Add a "Try an example" button |  |
801	| 32 | DES-6 | Don't use FileSure's logo or claim to be official |  |
802	| 33 | MOB-2 | No sideways scrolling at 360 pixels wide |  |
803	| 34 | MOB-3 | Results read from top to bottom on narrow screens |  |
804	| 35 | MOB-4 | Wrap long text instead of cutting it off |  |
805	| 36 | MOB-5 | Buttons at least 44 pixels high |  |
806	| 37 | MOB-6 | Text box text at least 16 pixels |  |
807	| 38 | SEC-5 | The backend validates every entry itself |  |
808	| 39 | SEC-6 | Show all input and register text as plain text |  |
809	| 40 | SEC-7 | Don't send registered addresses to the browser |  |
810	| 41 | SEC-8 | Don't store submitted identifiers |  |
811	| 42 | REL-3 | Validate 500 identifiers within 1 second | A target for local validation, not a guarantee |
812	| 43 | REL-4 | One failed lookup does not affect other results |  |
813	| 44 | n/a | Export the AI chats last |  |
814	| 45 | n/a | Search the chats for the API key before publishing. If found, replace the key and leave the chat unedited | Revoke or replace the key. Never edit the chat |
815	| 46 | n/a | The developer's email address and Windows username may appear in the public repository and AI chats | The Git name and email stay as they are, and existing commits are not rewritten |
816	
817	### 16.3 Not yet known
818	
819	1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out
820	2. What exact attribution text does the open data licence require? (DATA-7)
821	3. What do `ULL`, `FLC` and `PLN` officially mean?
822	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
823	
824	### 16.4 How the register lookup compares with this document
825	
826	Written on 30 December 2026. **Everything above this section is the approved wording, unchanged,** apart from the status line and the answer in section 16.3. This section is a record, not a new set of requirements.
827	
828	**Accepted by the developer**
829	
830	| ID | What the approved text asks for | What was built |
831	|---|---|---|
832	| DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
833	
834	**The limit of 25 (IN-11, IN-15, T42)**
835	
836	This follows the approved text. It is written down here because an earlier draft of this section described it wrongly. The page sends the first 25 different valid identifiers and marks the rest "Not checked". A request sent straight to the backend with more than 25 different valid identifiers is refused, with no lookups.
837	
838	**Follows a later instruction from the developer**
839	
840	| Approved message | Shown |
841	|---|---|
842	| "The format is valid, but we could not check the register right now." | "The format is valid, but registration information could not be retrieved right now." |
843	| "The format is valid, but the register is receiving too many requests right now." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests." |
844	
845	**Where the approved text does not settle something**
846	
847	| ID | The question | What the application does |
848	|---|---|---|
849	| OUT-5 | The explanation ends "so this year comes from the CIN". An LLP has no CIN | Shows "Not available" for an LLP, with "The register's date is not usable." |
850	| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
851	| T44 | T44 says that nothing on the page says "live". The approved "not found" message says "The copy is not live" | Uses the approved message, because it does not call the data live (DATA-3) |
852	| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |
853	| UX-4 | Whether changed text can be checked while a lookup is running | Yes. The older lookup is dropped. Only the same submission has to wait |
854	
855	**Additions that nobody has asked for or approved yet**
856	
857	- The backend never follows a redirect from data.gov.in, because that could send the key to another site.
858	- The page stops waiting for the backend after 35 seconds.
859	- The page remembers its own answers until it is closed or reloaded, so checking again repeats only failed lookups. Sharing answers between visitors is still deferred (REL-6).
860	- Test T89: when different text is checked during a lookup, only the newer answers are shown.
861	- Test T90: checking the same text again looks up only what failed.
862	
863	## 17. Where the assignment and research conflict
864	
865	None of these prevents us from meeting the assignment.
866	
867	| Assignment expects | Research found | How we handle it |
868	|---|---|---|
869	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
870	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
871	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
872	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
873	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
874	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
875	
876	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
877	
878	### Corrections to our own earlier documents
879	
880	| Earlier statement | Original assignment |
881	|---|---|
882	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
883	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
884	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
885	| Chat logs can be any text format | They must be Markdown |
886	
887	## 18. Assignment checklist
888	
889	Every requirement in the original assignment:
890	
891	| Original wording | Covered by | Tests |
892	|---|---|---|
893	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
894	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
895	| "Company or LLP" | OUT-8 | T47, T48 |
896	| "Listed or unlisted" | Section 8 | T23–T25 |
897	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
898	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
899	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
900	| "Research the CIN format yourself" | research.md | n/a |
901	| "any free host" | DEL-1 | T43 |
902	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
903	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
904	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
905	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
906	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
907	| "open for anyone, without signing in" | DEL-2 | T49 |
908	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
909	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
910	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
911	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
912	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
913	
````

</details>

<details>
<summary>Tool call 433 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\app.test.js · 13:44:45</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\app.test.js`

</details>

<details>
<summary>Output of tool call 433 · 13:44:45</summary>

```text
1	// Run with: npm test
2	// Runs the real app.js on a pretend page, because Node has no browser. The pretend page has
3	// only what app.js uses, so the design and real browsers still need checking by hand.
4	// fetch() is replaced, so no request is sent.
5	
6	import { beforeEach, describe, test } from "node:test";
7	import assert from "node:assert/strict";
8	
9	class FakeElement {
10	  constructor(tag = "") {
11	    Object.assign(this, { tag, className: "", value: "", hidden: false, disabled: false, checked: false, listeners: {}, children: [], ownText: "" });
12	  }
13	  get textContent() { return this.ownText + this.children.map((child) => child.textContent ?? child).join(""); }
14	  set textContent(text) { this.ownText = text; this.children = []; }
15	  append(...items) { this.children.push(...items.flatMap((item) => (item.tag === "fragment" ? item.children : [item]))); }
16	  replaceChildren(...items) { this.ownText = ""; this.children = []; this.append(...items); }
17	  querySelector() { return null; } // app.js uses it only to find invisible characters
18	  addEventListener(type, listener) { this.listeners[type] = listener; }
19	  setAttribute() {}
20	  removeAttribute() {}
21	  focus() {}
22	  scrollIntoView() {}
23	}
24	
25	const elements = {};
26	globalThis.document = {
27	  getElementById: (id) => (elements[id] ??= new FakeElement()),
28	  createElement: (tag) => new FakeElement(tag),
29	  createDocumentFragment: () => new FakeElement("fragment"),
30	};
31	globalThis.window = { confirm: () => true };
32	globalThis.requestAnimationFrame = (draw) => setTimeout(draw);
33	await import("../public/js/app.js");
34	
35	const textBox = elements.identifiers;
36	const button = elements["check-button"];
37	const CIN = "L17110MH1973PLC019786";
38	const LLPIN = "AAA-0565";
39	const record = { name: "A COMPANY", status: "Active", listing: null, state: "Goa", year: 2010, dateIsWrong: false, companyClass: null };
40	const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });
41	
42	let requests; // the lookups sent to our backend: { identifiers, answer(reply), fail() }
43	beforeEach(async () => {
44	  type("");
45	  await press(); // an empty check clears whatever the last test left behind
46	  requests = [];
47	  globalThis.fetch = (address, { body, signal }) => new Promise((resolve, reject) => {
48	    const { identifiers } = JSON.parse(body);
49	    signal.addEventListener("abort", () => reject(signal.reason));
50	    requests.push({
51	      identifiers,
52	      answer: (reply = Response.json({ results: identifiers.map(found) })) => { resolve(reply); return settle(); },
53	      fail: () => { reject(new TypeError("Failed to fetch")); return settle(); },
54	    });
55	  });
56	});
57	
58	const settle = () => new Promise((done) => setTimeout(done, 20)); // time for replies and drawing
59	function type(text) {
60	  textBox.value = text;
61	  textBox.listeners.input();
62	}
63	// Like a real browser, a button that is off ignores the click.
64	async function press() {
65	  if (!button.disabled) button.listeners.click();
66	  await settle();
67	}
68	const shownResults = () => elements["result-list"].textContent;
69	
70	// Each test uses its own numbers, because the page remembers the answers it already has.
71	describe("UX-4: the same submission is never sent twice while it is running", () => {
72	  test("repeated clicks during a slow lookup send one request", async () => {
73	    type("U74999DL2020PTC000001\nU74999DL2020PTC000002");
74	    for (let click = 0; click < 5; click++) await press();
75	    assert.equal(requests.length, 1);
76	    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
77	
78	    await requests[0].answer();
79	    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
80	    assert.match(shownResults(), /A COMPANY/);
81	  });
82	
83	  test("clicks that arrive before the button is turned off are ignored too", async () => {
84	    type("U74999DL2020PTC000003");
85	    for (let click = 0; click < 5; click++) button.listeners.click();
86	    await settle();
87	    button.listeners.click();
88	    await settle();
89	    assert.equal(requests.length, 1);
90	  });
91	
92	  test("adding a blank line does not send the same numbers again", async () => {
93	    type("U74999DL2020PTC000004\nU74999DL2020PTC000005");
94	    await press();
95	    type("U74999DL2020PTC000004\n\n U74999DL2020PTC000005 ");
96	    await press();
97	    assert.equal(requests.length, 1);
98	    await requests[0].answer();
99	    assert.equal(shownResults().match(/A COMPANY/g).length, 2);
100	    assert.equal(button.disabled, false);
101	  });
102	});
103	
104	describe("the button always comes back", () => {
105	  const endings = {
106	    "no connection": (request) => request.fail(),
107	    "the backend crashes": (request) => request.answer(new Response("", { status: 500 })),
108	    "a reply that makes no sense": (request) => request.answer(new Response("<html>")),
109	    "a reply that cannot be drawn": (request) => request.answer(Response.json({ results: request.identifiers.map((identifier) => ({ identifier, outcome: "found", record: 5 })) })),
110	  };
111	  let number = 100;
112	  for (const [name, end] of Object.entries(endings)) {
113	    test(name, async () => {
114	      type(`U74999DL2020PTC000${number++}`);
115	      await press();
116	      assert.equal(button.disabled, true);
117	      await end(requests[0]);
118	      assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
119	      assert.match(shownResults(), /Valid format/);
120	    });
121	  }
122	
123	  test("after a failed lookup, pressing Check tries again", async () => {
124	    type("U74999DL2020PTC000200");
125	    await press();
126	    await requests[0].fail();
127	    assert.match(shownResults(), /could not be retrieved/);
128	    await press();
129	    assert.equal(requests.length, 2);
130	    await requests[1].answer();
131	    assert.match(shownResults(), /A COMPANY/);
132	  });
133	
134	  test("entries with nothing to look up never turn it off", async () => {
135	    type("hello");
136	    await press();
137	    assert.deepEqual([requests.length, button.disabled], [0, false]);
138	  });
139	});
140	
141	test("T89: different text can be checked straight away, and only its answers are shown", async () => {
142	  type(CIN);
143	  await press();
144	  assert.equal(button.disabled, true);
145	  type(LLPIN);
146	  assert.equal(button.disabled, false); // changed text does not have to wait
147	  await press();
148	  assert.deepEqual(requests.map((request) => request.identifiers), [[CIN], [LLPIN]]);
149	
150	  await requests[0].answer(); // too late: this check has been replaced
151	  assert.doesNotMatch(shownResults(), /A COMPANY/);
152	  assert.equal(button.disabled, true); // the newer one is still running
153	  await requests[1].answer();
154	  assert.match(shownResults(), /AAA-0565.*A COMPANY/);
155	  assert.equal(button.disabled, false);
156	});
157	
158	test("a new number added during a lookup is looked up too", async () => {
159	  const [first, second] = ["U74999DL2020PTC000401", "U74999DL2020PTC000402"];
160	  type(first);
161	  await press();
162	  type(`${first}\n${second}`);
163	  await press();
164	  assert.deepEqual(requests.at(-1).identifiers, [first, second]);
165	  await requests.at(-1).answer();
166	  assert.equal(shownResults().match(/A COMPANY/g).length, 2);
167	  assert.doesNotMatch(shownResults(), /Checking the register/);
168	});
169	
170	test("T90: checking again asks only for what failed", async () => {
171	  const [first, second] = ["U74999DL2020PTC000301", "U74999DL2020PTC000302"];
172	  type(`${first}\n${second}`);
173	  await press();
174	  await requests[0].answer(Response.json({ results: [found(first)] }));
175	  await press();
176	  assert.deepEqual(requests[1].identifiers, [second]);
177	  await requests[1].answer();
178	});
179	
180	test("the format results are on the page before the register replies", async () => {
181	  type("L17110MH1973PLC019787");
182	  await press();
183	  assert.match(shownResults(), /Valid format.*Checking the register….*Maharashtra/);
184	  await requests[0].answer();
185	  assert.match(shownResults(), /Goa.*The CIN indicates the state as Maharashtra\./);
186	});
187	
```

</details>

<details>
<summary>Tool call 434 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 13:44:45</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

</details>

<details>
<summary>Output of tool call 434 · 13:44:45</summary>

```text
1	// Run with: npm test
2	// Tests the backend function as Vercel would call it. data.gov.in is never contacted, and the key is made up.
3	
4	import { afterEach, beforeEach, describe, test } from "node:test";
5	import assert from "node:assert/strict";
6	import * as backend from "../api/lookup.js";
7	
8	const CIN = "L17110MH1973PLC019786";
9	const LLPIN = "AAA-0565";
10	const KEY = "MADE-UP-KEY-123";
11	const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
12	
13	const realFetch = globalThis.fetch;
14	const realKey = process.env.DATA_GOV_IN_API_KEY;
15	const realError = console.error;
16	let requested;
17	let logs;
18	
19	beforeEach(() => {
20	  process.env.DATA_GOV_IN_API_KEY = KEY;
21	  logs = [];
22	  console.error = (...parts) => logs.push(parts.join(" "));
23	  fakeRegister((identifier) => found(identifier));
24	});
25	afterEach(() => {
26	  globalThis.fetch = realFetch;
27	  console.error = realError;
28	  if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
29	  else process.env.DATA_GOV_IN_API_KEY = realKey;
30	});
31	
32	const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
33	const found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "A COMPANY", CompanyStatus: "Active", Registered_Office_Address: "PRIVATE ADDRESS" }] });
34	
35	function fakeRegister(answer) {
36	  requested = [];
37	  globalThis.fetch = async (address) => {
38	    const identifier = new URL(address).searchParams.get("filters[CIN]");
39	    requested.push(identifier);
40	    return answer(identifier);
41	  };
42	}
43	
44	// Sends text exactly as given, and checks on every reply that nothing private is in it.
45	async function sendText(body, type = "application/json") {
46	  const response = await backend.POST(new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type }, body }));
47	  const text = await response.text();
48	  assert.doesNotMatch(text + logs.join(), /MADE-UP|api\.data\.gov\.in|PRIVATE/);
49	  assert.equal(response.headers.get("cache-control"), "no-store");
50	  assert.equal(response.headers.get("access-control-allow-origin"), null); // other websites cannot read it
51	  return { status: response.status, body: JSON.parse(text) };
52	}
53	const send = (identifiers) => sendText(JSON.stringify({ identifiers }));
54	
55	describe("accepted requests", () => {
56	  test("a company and an LLP", async () => {
57	    const { status, body } = await send([CIN, LLPIN]);
58	    assert.equal(status, 200);
59	    assert.deepEqual(body.results.map(({ identifier, outcome }) => [identifier, outcome]), [[CIN, "found"], [LLPIN, "found"]]);
60	    assert.deepEqual(Object.keys(body.results[0]), ["identifier", "outcome", "reason", "record"]);
61	    assert.deepEqual(Object.keys(body.results[0].record), ["name", "status", "listing", "state", "year", "dateIsWrong", "companyClass"]);
62	    assert.deepEqual(logs, []);
63	  });
64	
65	  test("T4: repeats are looked up once, after tidying", async () => {
66	    const { body } = await send([CIN, ` ${CIN.toLowerCase()} `, CIN]);
67	    assert.deepEqual(requested, [CIN]);
68	    assert.equal(body.results.length, 1);
69	  });
70	
71	  test("T38: 25 different identifiers, even with repeats, and never more than 3 at once", async () => {
72	    let running = 0;
73	    let most = 0;
74	    fakeRegister(async (identifier) => {
75	      most = Math.max(most, ++running);
76	      await new Promise((done) => setTimeout(done, 2));
77	      running--;
78	      return found(identifier);
79	    });
80	    const list = cins(25);
81	    assert.equal((await send([...list, list[0]])).status, 200);
82	    assert.equal(requested.length, 25);
83	    assert.equal(most, 3);
84	  });
85	});
86	
87	describe("refused requests never reach the register", () => {
88	  const cases = [
89	    ["T42: 26 different identifiers", JSON.stringify({ identifiers: cins(26) })],
90	    ["an empty list", '{"identifiers":[]}'],
91	    ["an empty request", ""],
92	    ["broken JSON", '{"identifiers":['],
93	    ["null", "null"],
94	    ["a list on its own", JSON.stringify([CIN])],
95	    ["text instead of a list", JSON.stringify({ identifiers: CIN })],
96	    ["26 different identifiers and an invalid one", JSON.stringify({ identifiers: [...cins(26), "hello"] })],
97	  ];
98	  for (const [name, body] of cases) {
99	    test(name, async () => {
100	      const reply = await sendText(body);
101	      assert.deepEqual(reply, { status: 400, body: { error: "Send between 1 and 25 valid CINs or LLPINs." } });
102	      assert.deepEqual(requested, []);
103	    });
104	  }
105	
106	  test("a request that is too large", async () => {
107	    assert.equal((await sendText(JSON.stringify({ identifiers: [CIN], extra: "x".repeat(2_000) }))).status, 413);
108	    assert.deepEqual(requested, []);
109	  });
110	
111	  test("a form sent by another website", async () => {
112	    const body = JSON.stringify({ identifiers: [CIN] });
113	    for (const type of ["text/plain", "application/x-www-form-urlencoded", "application/jsonx"]) {
114	      assert.equal((await sendText(body, type)).status, 415);
115	    }
116	    assert.deepEqual(requested, []);
117	  });
118	
119	  test("other methods: Vercel refuses what this file does not export", () => {
120	    assert.deepEqual(Object.keys(backend), ["POST"]);
121	  });
122	});
123	
124	describe("IN-14: an entry that is not valid gets its own answer, and never stops the others", () => {
125	  const rejected = {
126	    "an invalid CIN": ["L17110MH1973PLC01978", "invalid", ["CIN_LENGTH"]],
127	    "a CIN with several mistakes": ["X1711OMH19A3PLC019786", "invalid", ["CIN_LISTING", "CIN_INDUSTRY", "CIN_YEAR"]],
128	    "an invalid LLPIN": ["AAA0565", "invalid", ["LLPIN_HYPHEN"]],
129	    "a foreign company number": ["F06315", "not_supported", ["FOREIGN_NOT_SUPPORTED"]],
130	    "an attempt to add a parameter": [`${CIN}&limit=100`, "invalid", ["CIN_LENGTH", "CIN_CHARACTERS"]],
131	    "a web address": ["https://example.com", "invalid", ["NOT_RECOGNISED"]],
132	    "HTML": ["<img src=x onerror=alert(1)>", "invalid", ["NOT_RECOGNISED"]],
133	    "an empty entry": ["", "invalid", ["NOT_RECOGNISED"]],
134	    "IN-17: null": [null, "invalid", ["NOT_TEXT"]],
135	    "IN-17: a number": [5, "invalid", ["NOT_TEXT"]],
136	    "IN-17: a list holding a valid CIN": [[CIN], "invalid", ["NOT_TEXT"]],
137	    "IN-17: an object": [{ identifier: CIN }, "invalid", ["NOT_TEXT"]],
138	  };
139	  for (const [name, [entry, outcome, codes]] of Object.entries(rejected)) {
140	    test(name, async () => {
141	      const { status, body } = await send([CIN, entry, LLPIN]);
142	      assert.equal(status, 200);
143	      assert.deepEqual(requested, [CIN, LLPIN]); // the bad entry is never sent to data.gov.in
144	      assert.deepEqual(body.results.map((result) => result.outcome), ["found", "found", outcome]);
145	
146	      const { errors, ...result } = body.results[2];
147	      assert.deepEqual(result, { identifier: entry, outcome, reason: null, record: null });
148	      assert.deepEqual(errors.map((error) => error.code), codes);
149	      for (const { message } of errors) assert.ok(message.length > 0);
150	    });
151	  }
152	
153	  test("only bad entries: an answer for each, and no lookup at all", async () => {
154	    const { status, body } = await send(["hello", "F06315", "hello"]);
155	    assert.equal(status, 200);
156	    assert.deepEqual(body.results.map((result) => result.outcome), ["invalid", "not_supported", "invalid"]);
157	    assert.deepEqual(requested, []);
158	    assert.deepEqual(logs, []);
159	  });
160	
161	  test("IN-11: bad entries do not use a place in the limit of 25", async () => {
162	    const { status, body } = await send(["hello", ...cins(25), "AAA0565"]);
163	    assert.equal(status, 200);
164	    assert.equal(requested.length, 25);
165	    assert.equal(body.results.filter((result) => result.outcome === "found").length, 25);
166	  });
167	
168	  test("the log counts only real lookups, and never shows what was sent", async () => {
169	    fakeRegister(() => json({}, 403));
170	    await send([CIN, "SECRET TEXT", "F06315"]);
171	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (http_403: 1)"]);
172	  });
173	});
174	
175	test("extra fields in the request change nothing", async () => {
176	  await sendText(JSON.stringify({ identifiers: [CIN], url: "https://example.com", "api-key": "other", limit: 100 }));
177	  assert.deepEqual(requested, [CIN]);
178	});
179	
180	describe("failed lookups", () => {
181	  test("a missing key gives a normal reply, and the log says why", async () => {
182	    delete process.env.DATA_GOV_IN_API_KEY;
183	    const { status, body } = await send([CIN]);
184	    assert.equal(status, 200);
185	    assert.deepEqual(body.results, [{ identifier: CIN, outcome: "unavailable", reason: "error", record: null }]);
186	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (key_missing: 1)"]);
187	  });
188	
189	  test("the visitor is told about rate limiting", async () => {
190	    fakeRegister(() => json({}, 429));
191	    const { body } = await send([CIN]);
192	    assert.equal(body.results[0].reason, "rate_limited");
193	  });
194	
195	  test("some succeed and some fail", async () => {
196	    const [first, second, third] = cins(3);
197	    fakeRegister((identifier) => (identifier === second ? json({}, 403) : found(identifier)));
198	    const { status, body } = await send([first, second, third]);
199	    assert.equal(status, 200);
200	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "unavailable", "found"]);
201	    assert.deepEqual(logs, ["Register lookup: 1 of 3 unavailable (http_403: 1)"]);
202	    assert.doesNotMatch(logs.join(), /U74999/); // SEC-8: no identifiers in the log
203	  });
204	});
205	
```

</details>

<details>
<summary>Tool call 435 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js · 13:44:46</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js`

</details>

<details>
<summary>Output of tool call 435 · 13:44:46</summary>

```text
1	// Run with: npm test
2	// Tests the browser's side of the lookup. fetch() is replaced, so no request is sent.
3	
4	import { afterEach, describe, test } from "node:test";
5	import assert from "node:assert/strict";
6	import { readdir, readFile } from "node:fs/promises";
7	import { lookUpRegister } from "../public/js/lookup.js";
8	
9	const CIN = "L17110MH1973PLC019786";
10	const LLPIN = "AAA-0565";
11	const record = { name: "A COMPANY", status: "Active", listing: null, state: null, year: null };
12	const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });
13	const unavailable = (identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null });
14	
15	const realFetch = globalThis.fetch;
16	afterEach(() => { globalThis.fetch = realFetch; });
17	const lookUp = (reply, request = new AbortController()) => {
18	  globalThis.fetch = reply;
19	  return lookUpRegister([CIN, LLPIN], request);
20	};
21	
22	test("sends the identifiers to our own backend and nowhere else", async () => {
23	  let sent;
24	  await lookUp(async (...request) => { sent = request; return Response.json({ results: [] }); });
25	  const [address, { method, headers, body }] = sent;
26	  assert.deepEqual([address, method, headers], ["/api/lookup", "POST", { "Content-Type": "application/json" }]);
27	  assert.deepEqual(JSON.parse(body), { identifiers: [CIN, LLPIN] });
28	});
29	
30	test("matches replies by identifier, not by position", async () => {
31	  const results = await lookUp(async () => Response.json({ results: [found(LLPIN), found(CIN)] }));
32	  assert.deepEqual(results, [found(CIN), found(LLPIN)]);
33	});
34	
35	test("an identifier missing from the reply is unavailable", async () => {
36	  assert.deepEqual(await lookUp(async () => Response.json({ results: [found(CIN)] })), [found(CIN), unavailable(LLPIN)]);
37	});
38	
39	describe("any failure gives \"unavailable\" for every identifier, and never throws", () => {
40	  const cases = {
41	    "no connection": async () => { throw new TypeError("Failed to fetch"); },
42	    "the backend refuses": async () => Response.json({ error: "no" }, { status: 400 }),
43	    "the backend is missing": async () => new Response("Not found", { status: 404 }),
44	    "the backend crashes": async () => new Response("", { status: 500 }),
45	    "a web page instead of data": async () => new Response("<html>"),
46	    "no list of results": async () => Response.json({}),
47	  };
48	  for (const [name, reply] of Object.entries(cases)) {
49	    test(name, async () => assert.deepEqual(await lookUp(reply), [unavailable(CIN), unavailable(LLPIN)]));
50	  }
51	});
52	
53	// A request that never gets a reply, until it is cancelled.
54	const hang = (_, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
55	
56	test("cancelling the request ends the wait", async () => {
57	  const request = new AbortController();
58	  const waiting = lookUp(hang, request);
59	  request.abort();
60	  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
61	});
62	
63	test("never waits longer than 35 seconds", async (t) => {
64	  t.mock.timers.enable({ apis: ["setTimeout"] });
65	  const request = new AbortController();
66	  const waiting = lookUp(hang, request);
67	  t.mock.timers.tick(34_999);
68	  assert.equal(request.signal.aborted, false);
69	  t.mock.timers.tick(1);
70	  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
71	});
72	
73	test("T39: no file sent to the browser mentions the key or data.gov.in's API", async () => {
74	  const folder = new URL("../public/", import.meta.url);
75	  const files = (await readdir(folder, { recursive: true, withFileTypes: true })).filter((file) => file.isFile());
76	  assert.ok(files.length >= 7);
77	  for (const file of files) {
78	    const text = await readFile(`${file.parentPath}/${file.name}`, "utf8");
79	    assert.doesNotMatch(text, /DATA_GOV|api-key|api\.data\.gov\.in/, file.name);
80	  }
81	});
82	
```

</details>

<details>
<summary>Tool call 436 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 13:44:46</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

</details>

<details>
<summary>Output of tool call 436 · 13:44:46</summary>

```text
1	// Run with: npm test
2	// No test here contacts data.gov.in. fetch() is replaced with fake replies, and the key is made up.
3	// Numbers such as T33 refer to docs/requirements.md, section 14.
4	
5	import { afterEach, beforeEach, describe, test } from "node:test";
6	import assert from "node:assert/strict";
7	import { lookUpAll, todayInIndia } from "../src/register.js";
8	
9	const CIN = "L17110MH1973PLC019786";
10	const LLPIN = "AAA-0565";
11	const KEY = "MADE-UP-KEY-123";
12	const TODAY = "2026-12-30";
13	const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
14	
15	const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
16	
17	// What the register sends for one company, including details that must not be passed on.
18	const companyRecord = (identifier, changes = {}) => ({
19	  CIN: identifier,
20	  CompanyName: "RELIANCE INDUSTRIES LIMITED",
21	  CompanyStatus: "Active",
22	  Listingstatus: "Listed",
23	  CompanyStateCode: "maharashtra",
24	  CompanyRegistrationdate_date: "1973-05-08",
25	  CompanyClass: "Public",
26	  Registered_Office_Address: "PRIVATE ADDRESS",
27	  ...changes,
28	});
29	
30	const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
31	const found = (identifier, changes) => json({ status: "ok", total: 1, records: [companyRecord(identifier, changes)] });
32	const notFound = () => json({ status: "ok", total: 0, records: [] });
33	
34	const realFetch = globalThis.fetch;
35	let requested; // the identifier in each request, in order
36	
37	// answer(identifier, attempt, options) gives the fake reply. attempt counts from 1 for each identifier.
38	function fakeRegister(answer) {
39	  requested = [];
40	  globalThis.fetch = async (address, options) => {
41	    const identifier = new URL(address).searchParams.get("filters[CIN]");
42	    requested.push(identifier);
43	    return answer(identifier, requested.filter((other) => other === identifier).length, options);
44	  };
45	}
46	
47	// A request that never gets a reply, until our own time limit stops it.
48	function hang({ signal }) {
49	  return new Promise((_, reject) => {
50	    const keepAlive = setInterval(() => {}, 1_000); // or Node would exit while nothing is happening
51	    signal.addEventListener("abort", () => {
52	      clearInterval(keepAlive);
53	      reject(signal.reason);
54	    });
55	  });
56	}
57	
58	const lookUp = (identifiers, limits = FAST) => lookUpAll(identifiers, { apiKey: KEY, today: TODAY, limits });
59	const lookUpOne = async (identifier, limits) => (await lookUp([identifier], limits))[0];
60	const failure = (identifier, reason) => ({ identifier, outcome: "unavailable", reason, record: null });
61	
62	beforeEach(() => fakeRegister(() => assert.fail("this test did not expect a request")));
63	afterEach(() => { globalThis.fetch = realFetch; });
64	
65	describe("a record is found", () => {
66	  test("T23: gives only the details we show, never the address", async () => {
67	    fakeRegister((identifier) => found(identifier));
68	    assert.deepEqual(await lookUpOne(CIN), {
69	      identifier: CIN,
70	      outcome: "found",
71	      reason: null,
72	      record: {
73	        name: "RELIANCE INDUSTRIES LIMITED", status: "Active", listing: "Listed", state: "Maharashtra",
74	        year: 1973, dateIsWrong: false, companyClass: "Public",
75	      },
76	    });
77	  });
78	
79	  test("T24: an LLP has no listing status or class", async () => {
80	    const llp = { CompanyName: "TERRA NOVA SUPPLY SERVICES LLP", Listingstatus: "", CompanyClass: "", CompanyStateCode: "haryana", CompanyRegistrationdate_date: "2010-01-04" };
81	    fakeRegister((identifier) => found(identifier, llp));
82	    const { record } = await lookUpOne(LLPIN);
83	    assert.deepEqual(record, {
84	      name: "TERRA NOVA SUPPLY SERVICES LLP", status: "Active", listing: null, state: "Haryana",
85	      year: 2010, dateIsWrong: false, companyClass: null,
86	    });
87	  });
88	
89	  test("sends one exact request to the fixed address, with the key", async () => {
90	    let address;
91	    let options;
92	    globalThis.fetch = async (...request) => {
93	      [address, options] = request;
94	      return found(CIN);
95	    };
96	    await lookUpOne(CIN);
97	    assert.equal(address.origin + address.pathname, "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a");
98	    assert.deepEqual(Object.fromEntries(address.searchParams), { "api-key": KEY, format: "json", "filters[CIN]": CIN, limit: "2" });
99	    assert.equal(options.redirect, "error");
100	  });
101	
102	  test("OUT-6: tidies state names", async () => {
103	    const names = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry", "tamil nadu": "Tamil Nadu", "jammu and kashmir": "Jammu and Kashmir" };
104	    for (const [stored, shown] of Object.entries(names)) {
105	      fakeRegister((identifier) => found(identifier, { CompanyStateCode: stored }));
106	      assert.equal((await lookUpOne(CIN)).record.state, shown);
107	    }
108	  });
109	
110	  describe("OUT-5: registration dates", () => {
111	    const cases = {
112	      "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown"], year: null, isWrong: true },
113	      "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9999-12-31"], year: null, isWrong: true },
114	      "before 1850": { dates: ["1849-12-31", "1111-11-11", "0001-01-01"], year: null, isWrong: true },
115	      "blank, which is not the same as wrong": { dates: ["", " ", null, undefined], year: null, isWrong: false },
116	      "usable: today": { dates: ["2026-12-30"], year: 2026, isWrong: false },
117	      "usable: the first day of 1850": { dates: ["1850-01-01"], year: 1850, isWrong: false },
118	      "usable: 29 February in a leap year": { dates: ["2020-02-29"], year: 2020, isWrong: false },
119	    };
120	    for (const [name, { dates, year, isWrong }] of Object.entries(cases)) {
121	      test(name, async () => {
122	        for (const date of dates) {
123	          fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
124	          const { outcome, record } = await lookUpOne(CIN);
125	          assert.deepEqual([outcome, record.year, record.dateIsWrong], ["found", year, isWrong], String(date));
126	        }
127	      });
128	    }
129	
130	    test("CIN-17: \"today\" is the date in India, not the server's", () => {
131	      assert.equal(todayInIndia(new Date("2026-12-31T18:29:59Z")), "2026-12-31"); // 11:59 PM in India
132	      assert.equal(todayInIndia(new Date("2026-12-31T18:30:00Z")), "2027-01-01"); // midnight in India
133	    });
134	  });
135	
136	  test("T37: blank or missing details become null", async () => {
137	    const blank = { CompanyName: " ", CompanyStatus: "", Listingstatus: "NA", CompanyStateCode: null, CompanyRegistrationdate_date: undefined, CompanyClass: "" };
138	    fakeRegister((identifier) => found(identifier, blank));
139	    const { outcome, record } = await lookUpOne(CIN);
140	    assert.equal(outcome, "found");
141	    assert.deepEqual(record, { name: null, status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null });
142	  });
143	});
144	
145	test("T32: an empty list means not found, after exactly one request", async () => {
146	  fakeRegister(notFound);
147	  assert.deepEqual(await lookUpOne(CIN), { identifier: CIN, outcome: "not_found", reason: null, record: null });
148	  assert.equal(requested.length, 1);
149	});
150	
151	describe("temporary failures get one retry", () => {
152	  const failures = {
153	    timeout: (options) => hang(options),
154	    connection_failed: () => { throw new TypeError("fetch failed"); },
155	    http_500: () => json({}, 500),
156	    http_502: () => json({}, 502),
157	    http_503: () => json({}, 503),
158	    http_504: () => json({}, 504),
159	  };
160	  for (const [reason, fail] of Object.entries(failures)) {
161	    test(`T31: ${reason}, then success`, async () => {
162	      fakeRegister((identifier, attempt, options) => (attempt === 1 ? fail(options) : found(identifier)));
163	      assert.equal((await lookUpOne(CIN)).outcome, "found");
164	      assert.equal(requested.length, 2);
165	    });
166	
167	    test(`T30: ${reason} twice is unavailable, with no third request`, async () => {
168	      fakeRegister((identifier, attempt, options) => fail(options));
169	      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
170	      assert.equal(requested.length, 2);
171	    });
172	  }
173	
174	  test("API-4: the time limit also covers a reply that stops half way", async () => {
175	    fakeRegister((identifier, attempt, options) => ({ ok: true, status: 200, json: () => hang(options) }));
176	    assert.deepEqual(await lookUpOne(CIN), failure(CIN, "timeout"));
177	  });
178	
179	  test("API-5: waits before the retry", async () => {
180	    const times = [];
181	    fakeRegister(() => { times.push(performance.now()); return json({}, 503); });
182	    await lookUpOne(CIN, { ...FAST, retryDelayMs: 100 });
183	    assert.ok(times[1] - times[0] >= 95, `waited ${times[1] - times[0]} ms`);
184	  });
185	});
186	
187	describe("other failures are not retried", () => {
188	  const cases = [
189	    ["T34: a refused key", () => json({ error: "Key not authorised" }, 403), "http_403"],
190	    ["a bad request", () => json({}, 400), "http_400"],
191	    ["a web page instead of data", () => new Response("<html>blocked</html>"), "unreadable_reply"],
192	    ["an empty reply", () => new Response(""), "unreadable_reply"],
193	    ["null", () => json(null), "unexpected_reply"],
194	    ["an error inside a normal reply", () => json({ status: "error", records: [] }), "unexpected_reply"],
195	    ["no list of records", () => json({ status: "ok" }), "unexpected_reply"],
196	    ["an empty record", () => json({ status: "ok", records: [null] }), "unexpected_reply"],
197	    ["T35: a different company's record", () => found("U74999DL2020PTC999999"), "unexpected_reply"],
198	    ["two records", () => json({ status: "ok", records: [companyRecord(CIN), companyRecord(CIN)] }), "unexpected_reply"],
199	  ];
200	  for (const [name, answer, reason] of cases) {
201	    test(name, async () => {
202	      fakeRegister(answer);
203	      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
204	      assert.equal(requested.length, 1);
205	    });
206	  }
207	
208	  test("T34: with no key, no request is sent", async () => {
209	    for (const apiKey of [undefined, ""]) {
210	      const results = await lookUpAll([CIN, LLPIN], { apiKey, today: TODAY, limits: FAST });
211	      assert.deepEqual(results, [failure(CIN, "key_missing"), failure(LLPIN, "key_missing")]);
212	    }
213	  });
214	});
215	
216	describe("rate limiting", () => {
217	  test("T33: a 429 is never retried, stops the rest, and keeps earlier results", async () => {
218	    const list = cins(10);
219	    fakeRegister((identifier) => (identifier === list[2] ? json({}, 429) : found(identifier)));
220	    const results = await lookUp(list, { ...FAST, atOnce: 1 });
221	    assert.deepEqual(requested, list.slice(0, 3));
222	    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "found", ...Array(8).fill("unavailable")]);
223	    assert.ok(results.slice(2).every(({ reason }) => reason === "rate_limited"));
224	  });
225	
226	  test("API-6: a lookup waiting to retry does not send its retry", async () => {
227	    const [slow, refused] = cins(2);
228	    fakeRegister((identifier) => json({}, identifier === refused ? 429 : 503));
229	    const results = await lookUp([slow, refused], { ...FAST, retryDelayMs: 50 });
230	    assert.deepEqual(requested, [slow, refused]);
231	    assert.deepEqual(results.map(({ reason }) => reason), ["rate_limited", "rate_limited"]);
232	  });
233	});
234	
235	describe("several lookups", () => {
236	  test("T38: never more than 3 at once, and results keep their order", async () => {
237	    let running = 0;
238	    let most = 0;
239	    fakeRegister(async (identifier) => {
240	      most = Math.max(most, ++running);
241	      await new Promise((done) => setTimeout(done, Math.random() * 10));
242	      running--;
243	      return found(identifier);
244	    });
245	    const list = cins(25);
246	    const results = await lookUp(list, { ...FAST, attemptMs: 1_000 });
247	    assert.equal(most, 3);
248	    assert.equal(requested.length, 25);
249	    assert.deepEqual(results.map(({ identifier }) => identifier), list);
250	  });
251	
252	  test("REL-4: one failure does not affect the others", async () => {
253	    const [first, second, third] = cins(3);
254	    fakeRegister((identifier) => ({ [first]: () => found(identifier), [second]: () => json({}, 500), [third]: notFound })[identifier]());
255	    const results = await lookUp([first, second, third]);
256	    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "unavailable", "not_found"]);
257	  });
258	
259	  test("T36: when every request hangs, everything still stops at the total limit", async () => {
260	    fakeRegister((identifier, attempt, options) => hang(options));
261	    const startedAt = performance.now();
262	    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
263	    const took = performance.now() - startedAt;
264	    assert.ok(took < 600, `took ${took} ms`);
265	    assert.equal(results.length, 25);
266	    assert.ok(results.every(({ outcome }) => outcome === "unavailable"));
267	    assert.ok(requested.length < 25); // the last ones were never started
268	  });
269	
270	  test("API-7: the total limit also shortens a request that has just started", async () => {
271	    fakeRegister((identifier, attempt, options) => hang(options));
272	    const startedAt = performance.now();
273	    assert.deepEqual(await lookUpOne(CIN, { ...FAST, attemptMs: 5_000, totalMs: 100 }), failure(CIN, "timeout"));
274	    assert.ok(performance.now() - startedAt < 1_000);
275	  });
276	});
277	
278	test("T40: the key and the address never appear in results, even when an error contains them", async () => {
279	  globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
280	  assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
281	});
282	
```

</details>

<details>
<summary>Tool call 437 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\results.test.js · 13:44:47</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\results.test.js`

</details>

<details>
<summary>Output of tool call 437 · 13:44:47</summary>

```text
1	// Run with: npm test
2	// Numbers such as T87 refer to docs/requirements.md, section 14.
3	// Every entry here comes from the real checkList(), so these tests fail if its result changes.
4	
5	import { describe, test } from "node:test";
6	import assert from "node:assert/strict";
7	import { checkList } from "../public/js/list.js";
8	import {
9	  filterEntries,
10	  getDetails,
11	  getNextEntries,
12	  getRegister,
13	  getShownText,
14	  getStatus,
15	  needsAttention,
16	  splitInvisible,
17	  summarize,
18	  summarizeRegister,
19	} from "../public/js/results.js";
20	
21	const YEAR = 2026;
22	const CIN = "L17110MH1973PLC019786";
23	const LLPIN = "AAA-0565";
24	const INVALID = "L17110MH1973PLC01978"; // 20 characters
25	const FOREIGN = "F06315";
26	const WARNED = "U74999XX2099XYZ123456"; // unknown state, future year, unknown type
27	
28	const check = (...lines) => checkList(lines.join("\n"), YEAR).entries;
29	const checkOne = (line) => check(line)[0];
30	
31	const cin = (number) => `U74999DL2020PTC${String(number).padStart(6, "0")}`;
32	const cins = (count) => Array.from({ length: count }, (_, index) => cin(index + 1));
33	
34	// Shows details as "label: value", which is easier to read in a test.
35	const detailsOf = (line) => getDetails(checkOne(line)).map(({ label, value }) => `${label}: ${value}`);
36	const detailOf = (line, label) => getDetails(checkOne(line)).find((detail) => detail.label === label);
37	
38	describe("getStatus", () => {
39	  const cases = [
40	    ["a valid CIN", CIN, "valid", "Valid format"],
41	    ["a valid LLPIN", LLPIN, "valid", "Valid format"],
42	    ["a valid CIN with warnings", WARNED, "valid", "Valid format"],
43	    ["an invalid CIN", INVALID, "invalid", "Invalid format"],
44	    ["an invalid LLPIN", "AAA0565", "invalid", "Invalid format"],
45	    ["unrecognised text", "hello", "invalid", "Invalid format"],
46	    ["T65: a foreign number", FOREIGN, "unsupported", "Not supported"],
47	  ];
48	  for (const [name, line, status, label] of cases) {
49	    test(name, () => assert.deepEqual(getStatus(checkOne(line)), { name: status, label }));
50	  }
51	});
52	
53	describe("getDetails: valid entries", () => {
54	  test("a CIN shows every decoded detail, with its source", () => {
55	    const source = "Decoded from CIN";
56	    assert.deepEqual(getDetails(checkOne(CIN)), [
57	      { label: "Company or LLP", value: "Company", source: null, note: null },
58	      { label: "Listing", value: "Listed", source, note: null },
59	      { label: "State", value: "Maharashtra", source, note: null },
60	      { label: "Year of incorporation", value: "1973", source, note: null },
61	      { label: "Company type", value: "Public limited company", source, note: null },
62	    ]);
63	  });
64	
65	  test("an LLPIN never seems to contain a state, year or listing", () => {
66	    const note = "An LLPIN does not contain this.";
67	    assert.deepEqual(getDetails(checkOne(LLPIN)), [
68	      { label: "Company or LLP", value: "LLP", source: null, note: null },
69	      { label: "Listing", value: "Not applicable to LLPs", source: null, note: null },
70	      { label: "State", value: "Not available", source: null, note },
71	      { label: "Year of incorporation", value: "Not available", source: null, note },
72	      { label: "Company type", value: "LLP", source: null, note: null },
73	    ]);
74	  });
75	
76	  test("T14 to T16: unknown codes are shown, not guessed, and a future year is kept", () => {
77	    assert.deepEqual(detailsOf(WARNED), [
78	      "Company or LLP: Company",
79	      "Listing: Unlisted",
80	      "State: Not known (code XX)",
81	      "Year of incorporation: 2099",
82	      "Company type: Not known (code XYZ)",
83	    ]);
84	  });
85	
86	  test("T61: the note about NPL is always included", () => {
87	    const { value, note } = detailOf("U74999DL2020NPL123456", "Company type");
88	    assert.equal(value, "Not-for-profit (Section 8) company");
89	    assert.equal(note, "This meaning comes from secondary sources, not from official data.");
90	  });
91	
92	  test("year 0000 is shown in full", () => {
93	    assert.equal(detailOf("U74999DL0000PTC123456", "Year of incorporation").value, "0000");
94	  });
95	});
96	
97	describe("getDetails: entries that are not valid show only what they appear to be", () => {
98	  const cases = [
99	    ["a CIN", INVALID, "Entered as a CIN (company)"],
100	    ["an LLPIN", "AAA0565", "Entered as an LLPIN (LLP)"],
101	    ["a foreign number", FOREIGN, "Foreign company number"],
102	    ["unrecognised text", "hello", "Not recognised"],
103	    ["several identifiers", `${CIN}, ${LLPIN}`, "Not recognised"],
104	    ["a very long line", "x".repeat(5000), "Not recognised"],
105	  ];
106	  for (const [name, line, value] of cases) {
107	    test(name, () => assert.deepEqual(detailsOf(line), [`Company or LLP: ${value}`]));
108	  }
109	});
110	
111	describe("getShownText", () => {
112	  const shown = (line) => getShownText(checkOne(line));
113	
114	  test("T3: keeps the user's own lowercase letters, without the outer spaces", () => {
115	    assert.equal(shown(`  ${CIN.toLowerCase()}\t`), CIN.toLowerCase());
116	  });
117	
118	  test("keeps spaces inside the entry", () => {
119	    assert.equal(shown(" AAA  0565 "), "AAA  0565");
120	  });
121	
122	  test("T9: HTML stays exactly as typed", () => {
123	    assert.equal(shown("<b>test</b>"), "<b>test</b>");
124	  });
125	
126	  test("T8: shows 100 characters in full, and shortens 101", () => {
127	    assert.equal(shown("x".repeat(100)), "x".repeat(100));
128	    assert.equal(shown("x".repeat(101)), `${"x".repeat(100)}…`);
129	  });
130	
131	  test("T8: shortening does not change the entry", () => {
132	    const entry = checkOne("x".repeat(5000));
133	    getShownText(entry);
134	    assert.equal(entry.original, "x".repeat(5000));
135	  });
136	
137	  test("never cuts an emoji in half", () => {
138	    assert.equal(shown("😀".repeat(101)), `${"😀".repeat(100)}…`);
139	  });
140	
141	  test("an identifier after many blank characters is still visible", () => {
142	    for (const blank of [" ", "\t", "\u00A0", "\u200B", "\uFEFF"]) {
143	      assert.equal(shown(blank.repeat(500) + LLPIN), LLPIN);
144	    }
145	  });
146	});
147	
148	describe("splitInvisible", () => {
149	  const visible = (text) => ({ text, invisible: false });
150	  const code = (text) => ({ text, invisible: true });
151	
152	  test("an entry that is only U+2800 is shown as its code", () => {
153	    const entry = checkOne("\u2800");
154	    assert.deepEqual(splitInvisible(getShownText(entry)), [code("U+2800")]);
155	    assert.equal(entry.original, "\u2800"); // the entry itself still has the real character
156	    assert.equal(entry.errors[0].code, "NOT_RECOGNISED");
157	  });
158	
159	  test("shows where the character is, and every one of them", () => {
160	    assert.deepEqual(splitInvisible("L17\u2800\u2800MH"), [visible("L17"), code("U+2800"), code("U+2800"), visible("MH")]);
161	  });
162	
163	  test("covers other characters that cannot be seen", () => {
164	    const cases = {
165	      "\u3164": "U+3164", // Hangul filler
166	      "\u200B": "U+200B", // zero-width space
167	      "\u00A0": "U+00A0", // non-breaking space
168	      "\u202E": "U+202E", // reverses the direction of text
169	      "\t": "U+0009",
170	      "\u034F": "U+034F",
171	      "\u{E0041}": "U+E0041", // a code with 5 digits
172	    };
173	    for (const [character, name] of Object.entries(cases)) {
174	      assert.deepEqual(splitInvisible(`A${character}B`), [visible("A"), code(name), visible("B")]);
175	    }
176	  });
177	
178	  test("leaves everything that can be seen, and ordinary spaces, as they are", () => {
179	    for (const text of [CIN, "AAA  0565", "AAA–0565", "<b>test</b>", "₹ क 😀", "U+2800"]) {
180	      assert.deepEqual(splitInvisible(text), [visible(text)]);
181	    }
182	    assert.deepEqual(splitInvisible(""), []);
183	  });
184	
185	  test("a message that quotes an invisible character shows it too", () => {
186	    const { message } = checkOne("L17110\u2800MH1973PLC019786").errors[1];
187	    assert.deepEqual(splitInvisible(message), [
188	      visible('A CIN has only letters and digits. Found "'), code("U+2800"), visible('" at position 7.'),
189	    ]);
190	  });
191	});
192	
193	describe("the \"Needs attention\" filter", () => {
194	  test("includes entries that are not valid or have a warning, but not ordinary repeats", () => {
195	    const entries = check(CIN, CIN, LLPIN, INVALID, FOREIGN, "hello", WARNED);
196	    assert.deepEqual(entries.map(needsAttention), [false, false, false, true, true, true, true]);
197	    assert.deepEqual(filterEntries(entries, true).map((entry) => entry.line), [4, 5, 6, 7]);
198	  });
199	
200	  test("turned off, it gives every entry", () => {
201	    const entries = check(CIN, INVALID);
202	    assert.deepEqual(filterEntries(entries, false), entries);
203	  });
204	
205	  test("gives an empty list when nothing needs attention", () => {
206	    assert.deepEqual(filterEntries(check(CIN, LLPIN), true), []);
207	  });
208	
209	  test("T88: finds a problem on the last of 2,000 lines", () => {
210	    const entries = check(...cins(1999), INVALID);
211	    const firstShown = getNextEntries(filterEntries(entries, true), 0);
212	    assert.deepEqual(firstShown.map((entry) => entry.line), [2000]);
213	  });
214	});
215	
216	describe("T87: showing 100 results at a time", () => {
217	  test("250 entries come as 100, 100 and 50, with none missing or repeated", () => {
218	    const entries = check(...cins(250));
219	    const steps = [0, 100, 200].map((alreadyShown) => getNextEntries(entries, alreadyShown));
220	    assert.deepEqual(steps.map((step) => step.length), [100, 100, 50]);
221	    assert.deepEqual(steps.flat(), entries);
222	  });
223	
224	  test("gives nothing more after the last entry", () => {
225	    assert.equal(getNextEntries(check(...cins(100)), 0).length, 100);
226	    assert.deepEqual(getNextEntries(check(...cins(100)), 100), []);
227	  });
228	});
229	
230	describe("the register", () => {
231	  const REGISTER = "From register";
232	  const DECODED = "Decoded from CIN";
233	  const found = (changes = {}) => ({
234	    outcome: "found",
235	    reason: null,
236	    record: { name: "A COMPANY", status: "Active", listing: "Listed", state: "Maharashtra", year: 1973, dateIsWrong: false, companyClass: "Public", ...changes },
237	  });
238	  const foundLlp = (changes = {}) => found({ listing: null, companyClass: null, state: "Haryana", year: 2010, ...changes });
239	  const notFound = { outcome: "not_found", reason: null, record: null };
240	  const failed = { outcome: "unavailable", reason: "error", record: null };
241	  const rateLimited = { outcome: "unavailable", reason: "rate_limited", record: null };
242	  const MISSING_DETAILS = "We found this record, but some details are missing from the register.";
243	
244	  const registerOf = (line, result) => getRegister(checkOne(line), result);
245	  const detailWith = (line, result, label) => getDetails(checkOne(line), result).find((detail) => detail.label === label);
246	  const pastLimit = (line) => check(...cins(25), line).at(-1); // the 26th different identifier
247	  const bothAre = (value) => [
248	    { label: "Name", value, source: null, note: null },
249	    { label: "Status", value, source: null, note: null },
250	  ];
251	
252	  describe("name and status", () => {
253	    test("DATA-1: both are labelled \"From register\"", () => {
254	      for (const [line, result] of [[CIN, found()], [LLPIN, foundLlp()]]) {
255	        assert.deepEqual(registerOf(line, result), {
256	          state: "found",
257	          details: [
258	            { label: "Name", value: "A COMPANY", source: REGISTER, note: null },
259	            { label: "Status", value: "Active", source: REGISTER, note: null },
260	          ],
261	          messages: [],
262	        });
263	      }
264	    });
265	
266	    test("T26, T47 and T54: both say \"Not available\" when there is no record", () => {
267	      for (const line of [CIN, LLPIN]) {
268	        for (const result of [notFound, failed, rateLimited]) {
269	          assert.deepEqual(registerOf(line, result).details, bothAre("Not available"));
270	        }
271	      }
272	    });
273	
274	    test("T6: both say \"Not checked\" past the limit, never \"Not available\"", () => {
275	      for (const line of [CIN, LLPIN]) {
276	        const { state, details, messages } = getRegister(pastLimit(line));
277	        assert.equal(state, "not_checked");
278	        assert.deepEqual(details, bothAre("Not checked"));
279	        assert.deepEqual(messages, ["Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it."]);
280	      }
281	    });
282	
283	    test("ST-1: while waiting, nothing is said to be missing", () => {
284	      assert.deepEqual(registerOf(CIN), { state: "waiting", details: [], messages: ["Checking the register…"] });
285	    });
286	
287	    test("a name or status that the record does not have is \"Not available\", without a source", () => {
288	      const { details, messages } = registerOf(CIN, found({ name: null, status: null }));
289	      assert.deepEqual(details, bothAre("Not available"));
290	      assert.deepEqual(messages, [MISSING_DETAILS]);
291	    });
292	  });
293	
294	  describe("OUT-3: where the register and the CIN differ, the register's value comes first", () => {
295	    const cases = [
296	      ["T28: year", "U14107ML2006PTC008239", { year: 2008 }, "Year of incorporation", "2008", "The CIN indicates the year as 2006."],
297	      ["state", CIN, { state: "Goa" }, "State", "Goa", "The CIN indicates the state as Maharashtra."],
298	      ["listing", CIN, { listing: "Unlisted" }, "Listing", "Unlisted", "The CIN indicates the listing as Listed."],
299	      ["listing, the other way round", "U14107ML2006PTC008239", { listing: "Listed" }, "Listing", "Listed", "The CIN indicates the listing as Unlisted."],
300	      ["a state code we do not know", WARNED, { state: "Goa" }, "State", "Goa", "The CIN indicates the state as code XX."],
301	    ];
302	    for (const [name, line, changes, label, value, note] of cases) {
303	      test(name, () => assert.deepEqual(detailWith(line, found(changes), label), { label, value, source: REGISTER, note }));
304	    }
305	
306	    test("a future year in the CIN keeps its warning (CIN-18)", () => {
307	      const line = "U74999DL2099PTC123456";
308	      assert.equal(detailWith(line, found({ year: 2009 }), "Year of incorporation").note, "The CIN indicates the year as 2099.");
309	      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
310	    });
311	
312	    test("the same value needs no note, however \"and\" is written", () => {
313	      for (const { source, note } of getDetails(checkOne(CIN), found()).slice(1, 4)) assert.deepEqual([source, note], [REGISTER, null]);
314	      const state = detailWith("U74999JK2020PTC123456", found({ state: "Jammu and Kashmir" }), "State");
315	      assert.deepEqual([state.value, state.note], ["Jammu and Kashmir", null]);
316	    });
317	  });
318	
319	  test("OUT-2 and T37: a value the register does not have comes from the CIN, and is labelled so", () => {
320	    const blank = found({ listing: null, state: null, year: null });
321	    const values = getDetails(checkOne(CIN), blank).slice(1, 4);
322	    assert.deepEqual(values.map(({ value }) => value), ["Listed", "Maharashtra", "1973"]);
323	    for (const { source, note } of values) assert.deepEqual([source, note], [DECODED, null]);
324	    assert.deepEqual(registerOf(CIN, blank).messages, [MISSING_DETAILS]);
325	  });
326	
327	  describe("OUT-4: the register's class and the decoded type", () => {
328	    test("both are shown, each with its own source", () => {
329	      const line = "U74999DL2020NPL123456";
330	      const result = found({ companyClass: "Private" });
331	      const type = detailWith(line, result, "Company type");
332	      assert.deepEqual([type.value, type.source], ["Not-for-profit (Section 8) company", DECODED]);
333	      assert.deepEqual(detailWith(line, result, "Class in the register"), { label: "Class in the register", value: "Private", source: REGISTER, note: null });
334	    });
335	
336	    test("both are shown when they disagree, or when the type code is not known", () => {
337	      const values = (line) => [detailWith(line, found(), "Company type").value, detailWith(line, found(), "Class in the register").value];
338	      assert.deepEqual(values("U74999DL2020PTC123456"), ["Private limited company", "Public"]);
339	      assert.deepEqual(values("U74999DL2020PLN123456"), ["Not known (code PLN)", "Public"]);
340	    });
341	
342	    test("a blank class is \"Not available\"", () => {
343	      const { value, source, note } = detailWith(CIN, found({ companyClass: null }), "Class in the register");
344	      assert.deepEqual([value, source, note], ["Not available", null, "The register does not give this."]);
345	    });
346	
347	    test("there is no class for an LLP, or without a record", () => {
348	      assert.equal(detailWith(LLPIN, foundLlp(), "Class in the register"), undefined);
349	      for (const result of [undefined, notFound, failed]) assert.equal(detailWith(CIN, result, "Class in the register"), undefined);
350	    });
351	  });
352	
353	  describe("OUT-5: a register date that is not usable", () => {
354	    const wrongDate = { year: null, dateIsWrong: true };
355	
356	    test("T29: shows the CIN's year with its warning, and explains why", () => {
357	      const line = "U99999DL9999PLC905030";
358	      assert.deepEqual(detailWith(line, found(wrongDate), "Year of incorporation"), {
359	        label: "Year of incorporation",
360	        value: "9999",
361	        source: DECODED,
362	        note: "The register's date is not usable, so this year comes from the CIN.",
363	      });
364	      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
365	      assert.deepEqual(registerOf(line, found(wrongDate)).messages, [MISSING_DETAILS]);
366	    });
367	
368	    test("an LLP has no year to use instead", () => {
369	      const { value, source, note } = detailWith(LLPIN, foundLlp(wrongDate), "Year of incorporation");
370	      assert.deepEqual([value, source, note], ["Not available", null, "The register's date is not usable."]);
371	    });
372	  });
373	
374	  describe("LLPs", () => {
375	    test("T24: state and year come from the register, and nothing counts as missing (ST-3)", () => {
376	      const [, listing, state, year] = getDetails(checkOne(LLPIN), foundLlp());
377	      assert.equal(listing.value, "Not applicable to LLPs");
378	      assert.deepEqual(state, { label: "State", value: "Haryana", source: REGISTER, note: null });
379	      assert.deepEqual(year, { label: "Year of incorporation", value: "2010", source: REGISTER, note: null });
380	      assert.deepEqual(registerOf(LLPIN, foundLlp()).messages, []);
381	      assert.equal(detailWith(LLPIN, foundLlp({ state: null }), "State").note, "The register does not give this.");
382	    });
383	
384	    test("T26 and T47: without a record, state and year stay \"Not available\"", () => {
385	      for (const result of [undefined, notFound, failed]) {
386	        assert.deepEqual(getDetails(checkOne(LLPIN), result), getDetails(checkOne(LLPIN)));
387	      }
388	    });
389	
390	    test("ST-2: past the limit, state and year are \"Not checked\"", () => {
391	      const [, listing, state, year, type] = getDetails(pastLimit(LLPIN)).map(({ value }) => value);
392	      assert.deepEqual([listing, state, year, type], ["Not applicable to LLPs", "Not checked", "Not checked", "LLP"]);
393	    });
394	
395	    test("an answer from an earlier check is used, even past the limit", () => {
396	      assert.equal(getRegister(pastLimit(LLPIN), foundLlp()).state, "found");
397	      assert.equal(getDetails(pastLimit(LLPIN), notFound)[2].value, "Not available");
398	    });
399	  });
400	
401	  test("T25: \"not found\" never says that the company does not exist", () => {
402	    const { state, messages } = registerOf(CIN, notFound);
403	    assert.equal(state, "not_found");
404	    assert.deepEqual(messages, ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."]);
405	    assert.deepEqual(getDetails(checkOne(CIN), notFound), getDetails(checkOne(CIN))); // everything the CIN says stays
406	  });
407	
408	  test("T27: explains the missing Chhattisgarh companies", () => {
409	    assert.match(registerOf("L27106CT1999PLC013756", notFound).messages[1], /no Chhattisgarh companies/);
410	  });
411	
412	  test("a failed lookup is \"unavailable\", never \"not found\", and says if there were too many requests", () => {
413	    assert.equal(registerOf(CIN, failed).state, "unavailable");
414	    assert.match(registerOf(CIN, failed).messages[0], /^The format is valid, but registration information could not be retrieved right now\./);
415	    assert.match(registerOf(CIN, rateLimited).messages[0], /could not be retrieved right now, because .* too many requests\./);
416	    for (const result of [failed, rateLimited]) assert.doesNotMatch(registerOf(CIN, result).messages.join(), /not found|exist|invalid/i);
417	  });
418	
419	  test("shows which entries are waiting, and which are past the limit", () => {
420	    const entries = check(...cins(26), cin(1), cin(26));
421	    const states = entries.map((entry) => getRegister(entry).state);
422	    assert.deepEqual(states, [...Array(25).fill("waiting"), "not_checked", "waiting", "not_checked"]);
423	  });
424	
425	  test("entries that are not valid have nothing from the register", () => {
426	    for (const line of [INVALID, FOREIGN, "hello"]) assert.equal(registerOf(line, failed), null);
427	  });
428	
429	  test("VAL-2: no lookup result changes the format result", () => {
430	    const entry = checkOne(CIN);
431	    const before = structuredClone(entry);
432	    for (const result of [found(), notFound, failed, rateLimited]) {
433	      getRegister(entry, result);
434	      getDetails(entry, result);
435	      assert.deepEqual(getStatus(entry), { name: "valid", label: "Valid format" });
436	      assert.equal(needsAttention(entry), false);
437	    }
438	    assert.deepEqual(entry, before);
439	  });
440	
441	  test("the summary counts every outcome separately, including repeats", () => {
442	    const entries = check(...cins(26), cin(1), INVALID);
443	    assert.equal(summarizeRegister(entries, new Map()), "Checking the register for 26 entries…");
444	    assert.equal(summarizeRegister(check(CIN), new Map()), "Checking the register for 1 entry…");
445	
446	    const results = new Map(cins(25).map((identifier) => [identifier, found()]));
447	    assert.equal(summarizeRegister(entries, results), "Register: 26 found, 1 not checked.");
448	    results.set(cin(2), notFound).set(cin(3), failed);
449	    assert.equal(
450	      summarizeRegister(entries, results),
451	      "Register: 24 found, 1 not found, 1 unavailable, 1 not checked. The format results above are not affected.",
452	    );
453	    assert.equal(summarizeRegister(check(INVALID, "hello"), new Map()), "");
454	  });
455	});
456	
457	describe("summarize", () => {
458	  const cases = [
459	    ["one entry", [CIN], "1 entry: 1 with a valid format."],
460	    ["only invalid entries", ["hello", INVALID], "2 entries: 2 with an invalid format."],
461	    ["one repeat", [CIN, INVALID, CIN], "3 entries: 2 with a valid format, 1 with an invalid format. 1 repeat."],
462	    ["several repeats", [CIN, CIN, CIN], "3 entries: 3 with a valid format. 2 repeats."],
463	    [
464	      "everything at once",
465	      [CIN, LLPIN, INVALID, FOREIGN, WARNED, INVALID],
466	      "6 entries: 3 with a valid format, 2 with an invalid format, 1 not supported. 1 repeat. 1 with a warning.",
467	    ],
468	  ];
469	  for (const [name, lines, summary] of cases) {
470	    test(name, () => assert.equal(summarize(check(...lines)), summary));
471	  }
472	
473	  test("T87: counts every entry, not only the first 100", () => {
474	    assert.equal(summarize(check(...cins(250))), "250 entries: 250 with a valid format.");
475	    assert.match(summarize(check(...cins(2000))), /^2,000 entries: 2,000 with a valid format\.$/);
476	  });
477	});
478	
479	describe("rules for every kind of entry", () => {
480	  const lines = [CIN, ` ${LLPIN.toLowerCase()}`, INVALID, "AAA0565", FOREIGN, "hello", WARNED, CIN, "x".repeat(5000)];
481	
482	  test("nothing claims that a company or LLP is registered or exists", () => {
483	    const entries = check(...lines);
484	    const words = JSON.stringify([entries.map(getStatus), entries.map(getDetails), summarize(entries)]);
485	    assert.doesNotMatch(words, /regist|exist|verif|active|genuine|\blive\b/i);
486	  });
487	
488	  test("every detail is ready to show as text", () => {
489	    for (const detail of check(...lines).flatMap(getDetails)) {
490	      assert.deepEqual(Object.keys(detail), ["label", "value", "source", "note"]);
491	      assert.equal(typeof detail.value, "string");
492	      assert.notEqual(detail.value, "");
493	    }
494	  });
495	
496	  test("the entries from checkList() are never changed", () => {
497	    const entries = check(...lines);
498	    const before = structuredClone(entries);
499	    entries.forEach((entry) => [getStatus(entry), getDetails(entry), getShownText(entry), needsAttention(entry)]);
500	    filterEntries(entries, true);
501	    getNextEntries(entries, 0);
502	    summarize(entries);
503	    assert.deepEqual(entries, before);
504	  });
505	});
506	
```

</details>

<details>
<summary>Tool call 438 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\dev-server.test.js · 13:44:47</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\dev-server.test.js`

</details>

<details>
<summary>Output of tool call 438 · 13:44:47</summary>

```text
1	// Run with: npm test
2	// These tests run a copy of the server in a temporary folder with made-up files,
3	// so they never touch the project's own files or a server that is already running.
4	
5	import { after, before, describe, test } from "node:test";
6	import assert from "node:assert/strict";
7	import { spawn } from "node:child_process";
8	import { once } from "node:events";
9	import { copyFile, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
10	import { request } from "node:http";
11	import { tmpdir } from "node:os";
12	import { join } from "node:path";
13	import { fileURLToPath } from "node:url";
14	
15	const SERVER_FILE = fileURLToPath(new URL("../scripts/dev-server.js", import.meta.url));
16	const PAGE = "<!DOCTYPE html><p>₹ test page</p>"; // ₹ takes 3 bytes, so bytes and characters differ
17	const SCRIPT = "export const test = true;";
18	const SECRET = "MADE-UP SECRET";
19	// Stands in for the real backend function, and sends back what it received.
20	const FAKE_LOOKUP = `export async function POST(request) {
21	  const body = await request.text();
22	  if (body === "crash") throw new Error("${SECRET}");
23	  return Response.json({ method: request.method, type: request.headers.get("content-type"), body }, { status: 202 });
24	}`;
25	
26	let folder;
27	let server;
28	let port;
29	let errors = ""; // what the server printed as errors
30	
31	before(async () => {
32	  folder = await mkdtemp(join(tmpdir(), "cin-checker-"));
33	  for (const name of ["scripts", "public/js", "api", "outside"]) await mkdir(join(folder, name), { recursive: true });
34	  await copyFile(SERVER_FILE, join(folder, "scripts/dev-server.js"));
35	  await writeFile(join(folder, "package.json"), '{ "type": "module" }');
36	  await writeFile(join(folder, "public/index.html"), PAGE);
37	  await writeFile(join(folder, "public/js/app.js"), SCRIPT);
38	  await writeFile(join(folder, "api/lookup.js"), FAKE_LOOKUP);
39	  // Files outside public/ that must never be served.
40	  for (const name of ["secret.js", ".env", "outside/secret.js"]) await writeFile(join(folder, name), SECRET);
41	
42	  // Windows may give the drive letter as c: or C:. The server must work with either.
43	  const script = join(folder, "scripts/dev-server.js").replace(/^[A-Z]:/, (drive) => drive.toLowerCase());
44	  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "pipe"] });
45	  const [output] = await once(server.stdout, "data");
46	  server.stderr.on("data", (part) => { errors += part; });
47	  port = Number(String(output).match(/localhost:(\d+)/)[1]);
48	}, { timeout: 10_000 }); // so a server that cannot start fails the tests, not hangs them
49	
50	after(async () => {
51	  if (server) {
52	    server.kill();
53	    await once(server, "exit");
54	  }
55	  if (folder) await rm(folder, { recursive: true, force: true });
56	});
57	
58	// fetch() would tidy "/../" before sending it, so this sends the path exactly as given.
59	async function send(method, path, content, extraHeaders = {}) {
60	  const outgoing = request({ host: "127.0.0.1", port, method, path, headers: extraHeaders, agent: false }).end(content);
61	  const [response] = await once(outgoing, "response");
62	  let body = "";
63	  response.setEncoding("utf8");
64	  for await (const part of response) body += part;
65	  const { date, ...headers } = response.headers; // the date may change between two requests
66	  return { status: response.statusCode, headers, body };
67	}
68	
69	async function assertNotFound(path) {
70	  const { status, body } = await send("GET", path);
71	  assert.equal(status, 404, path);
72	  assert.equal(body, "Not found", path);
73	}
74	
75	describe("GET and HEAD", () => {
76	  test("GET / gives the page", async () => {
77	    const { status, headers, body } = await send("GET", "/");
78	    assert.equal(status, 200);
79	    assert.equal(body, PAGE);
80	    assert.equal(headers["content-type"], "text/html; charset=utf-8");
81	    assert.equal(headers["content-length"], String(Buffer.byteLength(PAGE)));
82	    assert.equal(headers["cache-control"], "no-store");
83	  });
84	
85	  test("GET gives a file in a folder, and ignores anything after ?", async () => {
86	    for (const path of ["/js/app.js", "/js/app.js?version=2"]) {
87	      const { status, headers, body } = await send("GET", path);
88	      assert.equal(status, 200);
89	      assert.equal(body, SCRIPT);
90	      assert.equal(headers["content-type"], "text/javascript; charset=utf-8");
91	    }
92	  });
93	
94	  test("HEAD gives the same status and headers as GET, without the body", async () => {
95	    for (const path of ["/", "/js/app.js", "/missing.js"]) {
96	      const get = await send("GET", path);
97	      const head = await send("HEAD", path);
98	      assert.equal(head.status, get.status);
99	      assert.deepEqual(head.headers, get.headers);
100	      assert.equal(head.body, "");
101	    }
102	  });
103	
104	  test("a missing file, a folder, a broken address and other file types are not found", async () => {
105	    await writeFile(join(folder, "public/notes.txt"), "not for the page");
106	    // On Windows, "app.js::$DATA" is another name for app.js.
107	    const paths = ["/missing.js", "/js", "/js/", "/%", "/%00.js", "/notes.txt", "/js/app.js::$DATA"];
108	    for (const path of paths) await assertNotFound(path);
109	  });
110	});
111	
112	describe("other methods", () => {
113	  for (const method of ["POST", "PUT", "DELETE", "PATCH", "OPTIONS"]) {
114	    test(`${method} is refused, and Allow lists the methods that work`, async () => {
115	      const { status, headers, body } = await send(method, "/");
116	      assert.equal(status, 405);
117	      assert.equal(headers.allow, "GET, HEAD");
118	      assert.equal(body, "Method not allowed");
119	    });
120	  }
121	});
122	
123	describe("/api/lookup", () => {
124	  test("POST runs the backend function and returns its reply", async () => {
125	    const { status, headers, body } = await send("POST", "/api/lookup", '{"identifiers":["₹"]}', { "Content-Type": "application/json" });
126	    assert.equal(status, 202);
127	    assert.equal(headers["content-type"], "application/json");
128	    assert.deepEqual(JSON.parse(body), { method: "POST", type: "application/json", body: '{"identifiers":["₹"]}' });
129	  });
130	
131	  test("other methods are refused", async () => {
132	    for (const method of ["GET", "PUT", "DELETE"]) {
133	      const { status, headers } = await send(method, "/api/lookup");
134	      assert.equal(status, 405);
135	      assert.equal(headers.allow, "POST");
136	    }
137	  });
138	
139	  test("a crash does not stop the server or show the error's text", async () => {
140	    const { status, body } = await send("POST", "/api/lookup", "crash");
141	    assert.equal(status, 500);
142	    assert.equal(body, "Something went wrong");
143	    assert.equal((await send("GET", "/")).status, 200);
144	    assert.doesNotMatch(errors, new RegExp(SECRET));
145	  });
146	
147	  test("the backend's own file is never served", () => assertNotFound("/api/lookup.js"));
148	});
149	
150	describe("files outside public/ are never served", () => {
151	  const cases = [
152	    ["plain", ["/../secret.js", "/../.env", "/js/../../secret.js"]],
153	    ["encoded", ["/..%2fsecret.js", "/%2e%2e/secret.js", "/%2e%2e%2f.env", "/..%5csecret.js"]],
154	    ["double-encoded", ["/..%252fsecret.js", "/%252e%252e%252fsecret.js", "/%252e%252e/secret.js"]],
155	  ];
156	  for (const [name, paths] of cases) {
157	    test(`${name} traversal`, async () => {
158	      for (const path of paths) await assertNotFound(path);
159	    });
160	  }
161	
162	  // Windows allows a folder link ("junction") without special permission. Other systems
163	  // ignore that word and create an ordinary link. A file link may need permission.
164	  const links = [
165	    ["folder", "outside", "linked-folder", "junction", "/linked-folder/secret.js"],
166	    ["file", "secret.js", "linked-file.js", "file", "/linked-file.js"],
167	  ];
168	  for (const [name, target, link, type, path] of links) {
169	    test(`a ${name} link to the outside`, async (t) => {
170	      try {
171	        await symlink(join(folder, target), join(folder, "public", link), type);
172	      } catch (error) {
173	        if (!["EPERM", "EACCES", "ENOSYS"].includes(error.code)) throw error;
174	        t.skip(`this computer does not allow ${name} links (${error.code})`);
175	        return;
176	      }
177	      await assertNotFound(path);
178	    });
179	  }
180	});
181	
```

</details>

<details>
<summary>Tool call 439 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\scripts\dev-server.js · 13:44:48</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\scripts\dev-server.js`

</details>

<details>
<summary>Output of tool call 439 · 13:44:48</summary>

```text
1	// Runs the page on your own computer: npm start
2	// Browsers refuse to load JavaScript modules from a double-clicked file, so we need a server.
3	// It is only for development. The real website uses the host's own server.
4	
5	import { createServer } from "node:http";
6	import { readFile, realpath } from "node:fs/promises";
7	import { extname, resolve, sep } from "node:path";
8	import { text } from "node:stream/consumers";
9	import { fileURLToPath } from "node:url";
10	import { POST as lookUp } from "../api/lookup.js";
11	
12	const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
13	// realpath() gives the true location: it follows links and uses the real upper and lower case.
14	const PUBLIC_FOLDER = await realpath(fileURLToPath(new URL("../public", import.meta.url)));
15	
16	const CONTENT_TYPES = {
17	  ".html": "text/html; charset=utf-8",
18	  ".css": "text/css; charset=utf-8",
19	  ".js": "text/javascript; charset=utf-8",
20	};
21	const PLAIN_TEXT = "text/plain; charset=utf-8";
22	
23	// Returns the true path of a file inside public/, or null for anything else.
24	// Without these checks, an address such as /..%2f.env could read our secrets.
25	async function findPublicFile(address) {
26	  let path;
27	  try {
28	    path = decodeURIComponent(address.split("?")[0]);
29	  } catch {
30	    return null; // a broken address, such as /%
31	  }
32	  const file = resolve(PUBLIC_FOLDER, `.${path === "/" ? "/index.html" : path}`);
33	  if (!isInsidePublic(file) || !(extname(file) in CONTENT_TYPES)) return null;
34	
35	  const realFile = await realpath(file); // throws if the file does not exist
36	  return isInsidePublic(realFile) ? realFile : null;
37	}
38	
39	function isInsidePublic(file) {
40	  return file.startsWith(PUBLIC_FOLDER + sep);
41	}
42	
43	// For HEAD, Node sends the same headers and leaves out the body by itself.
44	function send(response, status, headers, body) {
45	  response.writeHead(status, { ...headers, "Content-Length": Buffer.byteLength(body) });
46	  response.end(body);
47	}
48	
49	// Runs the real backend function, in the way that Vercel would.
50	async function sendLookup(request, response) {
51	  if (request.method !== "POST") {
52	    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "POST" }, "Method not allowed");
53	    return;
54	  }
55	  const reply = await lookUp(new Request("http://localhost/api/lookup", {
56	    method: "POST",
57	    headers: { "Content-Type": request.headers["content-type"] ?? "" },
58	    body: await text(request),
59	  }));
60	  send(response, reply.status, Object.fromEntries(reply.headers), await reply.text());
61	}
62	
63	const server = createServer(async (request, response) => {
64	  if (request.url === "/api/lookup") {
65	    try {
66	      await sendLookup(request, response);
67	    } catch (error) {
68	      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
69	      send(response, 500, { "Content-Type": PLAIN_TEXT }, "Something went wrong");
70	    }
71	    return;
72	  }
73	
74	  if (request.method !== "GET" && request.method !== "HEAD") {
75	    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "GET, HEAD" }, "Method not allowed");
76	    return;
77	  }
78	
79	  try {
80	    const file = await findPublicFile(request.url);
81	    if (file === null) throw new Error("not a public file");
82	
83	    const content = await readFile(file);
84	    // no-store makes the browser fetch every file again, so changes always appear.
85	    send(response, 200, { "Content-Type": CONTENT_TYPES[extname(file)], "Cache-Control": "no-store" }, content);
86	  } catch {
87	    send(response, 404, { "Content-Type": PLAIN_TEXT }, "Not found");
88	  }
89	});
90	
91	server.on("error", (error) => {
92	  const inUse = error.code === "EADDRINUSE";
93	  console.error(inUse ? `Port ${PORT} is already in use. Is the server already running?` : error.message);
94	  process.exitCode = 1;
95	});
96	
97	// 127.0.0.1 means that only this computer can open the page.
98	server.listen(PORT, "127.0.0.1", () => {
99	  console.log(`CIN Checker is running at http://localhost:${server.address().port}`);
100	  console.log("Press Ctrl+C to stop.");
101	});
102	
```

</details>

### Claude · 30 December 2026, 13:44:50 IST

Now the rest of the files that describe this behaviour, so the docs don't end up claiming things that aren't true.

<details>
<summary>Tool call 440 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 13:44:51</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

</details>

<details>
<summary>Output of tool call 440 · 13:44:51</summary>

````text
1	# CIN Checker: architecture
2	
3	| | |
4	|---|---|
5	| Status | **Approved.** 29 December 2026. Updated on 30 December 2026 to match the register lookup as built |
6	| Implements | [requirements.md](requirements.md) |
7	
8	## 1. Overview
9	
10	The application has two parts:
11	
12	1. **A web page** that validates and decodes identifiers inside the visitor's browser.
13	2. **One small backend function** that looks up valid identifiers in the government register.
14	
15	```
16	 Visitor's browser                         Our backend (Mumbai)         data.gov.in
17	┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
18	│ 1. Split text into lines     │          │                      │     │          │
19	│ 2. Validate and decode       │          │ 4. Check input again │     │          │
20	│    → show results at once    │          │ 5. Look up, at most  │     │          │
21	│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
22	│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
23	│ 6. Add name, status and      │ ◄─────── │                      │     │          │
24	│    LLP details to results    │          │                      │     │          │
25	└──────────────────────────────┘          └──────────────────────┘     └──────────┘
26	```
27	
28	**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
29	
30	## 2. Technology choices
31	
32	| Part | Choice | Why |
33	|---|---|---|
34	| Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
35	| Backend | One JavaScript function on Node.js 24 | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
36	| Validation rules | One shared JavaScript file | The page and backend use the **same** rules, so they cannot disagree |
37	| Tests | Node's built-in test runner | Nothing to install |
38	| Hosting | Vercel, free plan, Mumbai region | See section 7 |
39	| Installed packages | **None** | Less to learn, update or break |
40	
41	### Considered and rejected
42	
43	| Option | Why not |
44	|---|---|
45	| React or Next.js | Adds concepts and a build step that one page doesn't need |
46	| Express (a Node.js server framework) | Useful for many routes. We have one |
47	| TypeScript | Catches some mistakes, but adds a build step and more to learn before the deadline |
48	| A database | Nothing needs to be stored. Caching is deferred |
49	| Calling data.gov.in from the browser | Would expose the API key to every visitor |
50	
51	## 3. Files
52	
53	```
54	cin_checker/
55	├── public/                 Sent to the browser
56	│   ├── index.html          Page structure
57	│   ├── styles.css          Design
58	│   └── js/
59	│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
60	│       ├── list.js         Checks a whole list and chooses what to look up
61	│       ├── codes.js        Known state and company type codes
62	│       ├── results.js      Turns decoded and register details into the words to show
63	│       ├── lookup.js       Sends the identifiers to our backend and waits for the reply
64	│       └── app.js          Connects the page: reads input, shows results
65	├── api/
66	│   ├── lookup.js           The backend function: checks the request, returns results
67	│   └── hosting-check.js    Temporary: the early hosting test. To be removed
68	├── src/
69	│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
70	├── scripts/
71	│   └── dev-server.js       Runs the application on your own computer
72	├── tests/                  Automated tests
73	├── package.json            Project settings and commands. No dependencies
74	└── vercel.json             Hosting region and time limits
75	```
76	
77	- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
78	- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
79	- **Easy to change:** codes, limits and messages are each kept in one place.
80	
81	### How `list.js` and `identifiers.js` work together
82	
83	```
84	app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
85	       ◄── entries, and ──         ◄──── one result ────────
86	           identifiers to look up
87	```
88	
89	| File | Knows about | Does not know about |
90	|---|---|---|
91	| `identifiers.js` | One entry: what it is, whether it is valid, what it means | Other lines, duplicates or limits |
92	| `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
93	
94	- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. `app.js` passes that list to `lookup.js`, which sends it to the backend.
95	- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
96	- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
97	- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
98	
99	The exact rules and result are in [requirements.md](requirements.md), section 3.1.
100	
101	## 4. Request flow: one example
102	
103	A visitor pastes three lines:
104	
105	```
106	L17110MH1973PLC019786
107	AAA-0565
108	L17110MH1973PLC01978
109	```
110	
111	1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
112	2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
113	3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
114	4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
115	5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
116	6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
117	7. **Reply.** It returns only the fields we need, never the key or registered addresses.
118	8. **Combine.** Line 1 gains its name, status and class. Its listing, state and year now come from the register too. Line 2 gains its name, status, state and year. Each detail is labelled "From register" or "Decoded from CIN".
119	
120	**When the register and the CIN differ,** the register's value comes first, and a note gives the CIN's, such as "The CIN indicates the year as 2006." If the register has no usable value, the CIN's is used.
121	
122	**The same submission is never sent twice at once.** While its lookup is running, the Check button is off and says "Checking…". The code also ignores a click that arrives before the button is off, and starts no new lookup for a changed list that adds no new identifiers. The button comes back when the lookup finishes or fails, after 35 seconds at most.
123	
124	**Changed text can be checked straight away.** The page then cancels the older request and ignores its reply, so late answers never appear beside the wrong text. The backend still finishes the older request, so numbers in both lists may be looked up twice.
125	
126	**Checking the same text again** does not repeat successful lookups. The page remembers those answers until it is closed or reloaded. Failed lookups are tried again.
127	
128	## 5. The backend request
129	
130	`POST /api/lookup`
131	
132	```json
133	{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
134	```
135	
136	The reply has one result for each different valid identifier, and one for each entry that is not valid:
137	
138	```json
139	{
140	  "results": [
141	    {
142	      "identifier": "AAA-0565",
143	      "outcome": "found",
144	      "reason": null,
145	      "record": {
146	        "name": "TERRA NOVA SUPPLY SERVICES LLP", "status": "Active", "listing": null, "state": "Haryana",
147	        "year": 2010, "dateIsWrong": false, "companyClass": null
148	      }
149	    }
150	  ]
151	}
152	```
153	
154	| `outcome` | Meaning | `reason` | `record` |
155	|---|---|---|---|
156	| `found` | A matching record. A detail that is blank or impossible is `null` | `null` | The details above. `dateIsWrong` means that the register has a date, but it cannot be right |
157	| `not_found` | The register answered with no record | `null` | `null` |
158	| `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
159	| `invalid` | Not a correctly formed CIN or LLPIN. Never sent to data.gov.in | `null` | `null` |
160	| `not_supported` | A foreign company number. Never sent to data.gov.in | `null` | `null` |
161	
162	**One bad entry does not stop the others.** The last two outcomes also have `errors`, which say exactly what is wrong. Our page never causes them, because it sends only valid identifiers.
163	
164	The page needs to know only whether the rate limit was the reason. The exact reason, such as `timeout` or `http_403`, goes to the log as a count, without the identifier or the key.
165	
166	**Requests that are refused.** Our page never sends these, so they come from someone skipping it. No lookup happens:
167	
168	| Request | Reply |
169	|---|---|
170	| Not a POST request | 405 |
171	| Not sent as JSON | 415 |
172	| Longer than 2,000 characters | 413 |
173	| Empty, unreadable, or more than 25 different valid identifiers | 400 |
174	
175	Entries that `list.js` marks `limit_reached` are never sent. The page shows them as "Not checked".
176	
177	**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
178	
179	## 6. What can go wrong
180	
181	| Problem | What happens | Where |
182	|---|---|---|
183	| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
184	| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
185	| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
186	| The API key is missing or wrong | "Unavailable" for visitors, and `key_missing` or `http_403` in the log, without the key | `register.js`, `api/lookup.js` |
187	| A different company's record is returned | Discarded | `register.js` |
188	| data.gov.in redirects the request | Refused, because following it could send the key to another site | `register.js` |
189	| Our backend is down or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable" | `public/js/lookup.js` |
190	| Someone skips our page | Validated again. Never more than 25 lookups per request | `api/lookup.js` |
191	| Someone pastes code | Shown as plain text, never run | `app.js` |
192	
193	**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
194	
195	## 7. Hosting
196	
197	Checked in each provider's own documentation on 29 December 2026:
198	
199	| Host | Free backend code? | Runs in India? | Verdict |
200	|---|---|---|---|
201	| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
202	| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
203	| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
204	| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
205	| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |
206	
207	**Things to watch on Vercel:**
208	
209	- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
210	- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
211	- **Changing the API key needs a new deployment** to take effect [H10].
212	- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
213	
214	**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
215	
216	## 8. Build steps
217	
218	| Step | Result | Check before continuing | Status on 30 December 2026 |
219	|---|---|---|---|
220	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done |
221	| 2 | The page, on a laptop and a phone | It works with no backend | Done, and online. Not yet tried on a real phone |
222	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
223	| 4 | Full register integration | Tests T23–T38 pass | Built. Tested on the developer's computer only |
224	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | Not started |
225	
226	**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.
227	
228	## 9. Testing
229	
230	| Kind | How |
231	|---|---|
232	| Validation rules | Automated, using the examples in the requirements |
233	| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
234	| Real lookups | A few, run by hand |
235	| Speed | 500 identifiers timed locally, separately from lookups |
236	| Phone, first use and login-free access | By hand |
237	
238	## 10. Sources
239	
240	| Ref | Source | Updated |
241	|---|---|---|
242	| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
243	| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
244	| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
245	| H4 | [Cloudflare: placement](https://developers.cloudflare.com/workers/configuration/placement/) | 22 Dec 2026 |
246	| H5 | [Netlify: function configuration](https://docs.netlify.com/build/functions/optional-configuration/) | n/a |
247	| H6 | [Render: free plan](https://render.com/docs/free) | n/a |
248	| H7 | [Render: regions](https://render.com/docs/regions) | n/a |
249	| H8 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) | n/a |
250	| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
251	| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
252	| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
253	
````

</details>

<details>
<summary>Tool call 441 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md · 13:44:51</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md`

</details>

<details>
<summary>Output of tool call 441 · 13:44:51</summary>

````text
1	# CIN Checker
2	
3	Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you. It can also look up valid numbers in a copy of the government register. **That part is not on the live site yet.**
4	
5	## Live Demo
6	
7	### 👉 [cin-checker-inky.vercel.app](https://cin-checker-inky.vercel.app)
8	
9	No sign-in needed. Press **Try an example**, then **Check**. The live site checks the format only:
10	
11	| Input | Result |
12	|---|---|
13	| `L17110MH1973PLC019786` | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
14	| `AAA-0565` | Valid format: LLP |
15	| `L17110MH1973PLC01978` | Invalid format: A CIN has 21 characters. This one has 20. |
16	| `AAA0565` | Invalid format: The hyphen is missing. Did you mean AAA-0565? |
17	
18	> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The [register lookup](#register-lookup) is a separate answer, and it never makes a number valid or invalid.
19	
20	## Features
21	
22	**Checking**
23	
24	- Checks CINs and LLPINs together, up to 50,000 characters at a time
25	- Explains each mistake, including its position in a CIN, and suggests likely fixes, such as the number 0 instead of the letter O
26	- Reads the listing status, state, year of incorporation and company type from a valid CIN
27	- Warns about unknown state or company type codes and unlikely years, without marking the CIN invalid
28	- Says "Not known" or "Not available" instead of guessing. An LLPIN, for example, does not contain a state or year
29	
30	**Looking up the register** (not on the live site yet)
31	
32	- Adds the name and status of up to 25 different valid numbers per check, the class of a company, and the state and year of an LLP
33	- Shows the format results at once, without waiting for the register
34	- Labels every detail "From register" or "Decoded from CIN"
35	- When the two differ on listing, state or year, shows the register's value first and the CIN's in a note
36	- Keeps "not found", "could not be retrieved" and "not checked" apart
37	
38	**Working with long lists**
39	
40	- Keeps the original line numbers and points out repeated entries
41	- Shows a summary and a "Needs attention" filter for errors and warnings
42	- Shows results 100 at a time
43	- Marks results as out of date when the text changes
44	
45	**Using the page**
46	
47	- Reveals invisible characters that are often copied along with a number
48	- Adapts to phones and laptops, and works with a keyboard
49	- Checks the format in your browser. Only valid numbers are sent on for the lookup (see [Privacy](#privacy))
50	
51	## Register Lookup
52	
53	> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.
54	
55	The details come from the Company Master Data of the Ministry of Corporate Affairs, published on [data.gov.in](https://www.data.gov.in/).
56	
57	1. Your browser checks every line and shows the format results.
58	2. It sends up to 25 different valid numbers to this app's own backend, `/api/lookup`.
59	3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
60	4. The page adds the answers to the results.
61	
62	Each valid number gets one of four answers:
63	
64	| Answer | Meaning | Name and status |
65	|---|---|---|
66	| Found | The register copy has a record | Shown. A detail that the record does not have says "Not available" |
67	| Not found | The register copy has no record. **This does not mean that the company or LLP does not exist** | "Not available" |
68	| Could not be retrieved | The lookup failed, so we do not know | "Not available" |
69	| Not checked | It came after the first 25, so nobody asked the register | "Not checked" |
70	
71	**Where a company's details come from:**
72	
73	- **Listing, state and year** come from the register when it has them. If the CIN says something else, a note gives the CIN's value. If the register has no usable value, the CIN's is shown.
74	- **Company type** is decoded from the CIN. The register's own class, such as Private or Public, is shown beside it. They are different things: a not-for-profit company can have the class Private.
75	- **A registration date that is impossible, in the future or before 1850** is never shown. The year then comes from the CIN, and the page says so.
76	
77	**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
78	
79	**While a lookup is running,** the Check button is off, so the same list cannot be sent twice.
80	
81	### Limits of the data
82	
83	- It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
84	- Some records are missing. It appears to have no Chhattisgarh companies, for example.
85	- A status is as old as the copy, so it may have changed since.
86	- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
87	
88	For anything important, check with the [Ministry of Corporate Affairs](https://www.mca.gov.in/).
89	
90	### Privacy
91	
92	This describes the version with the lookup. The live site sends nothing you paste.
93	
94	- Everything you paste is checked in your browser. Text that is not a valid CIN or LLPIN never leaves it.
95	- Up to 25 different valid numbers per check go to this app's backend on Vercel, and from there to data.gov.in. Both services may keep their own records of requests.
96	- The app itself does not store the numbers or write them to its logs. The page remembers the answers only until you close or reload it.
97	
98	## Technologies Used
99	
100	- **HTML, CSS and JavaScript** (ES modules), with no framework or build step
101	- **Node.js 24** for the backend function, the local development server and the built-in test runner
102	- **Vercel** for hosting
103	
104	The project has no third-party packages.
105	
106	## How to Run Locally
107	
108	You need [Git](https://git-scm.com/) and [Node.js 24](https://nodejs.org/).
109	
110	```bash
111	git clone https://github.com/pratham26-sr/cin-checker.git
112	cd cin-checker
113	npm start
114	```
115	
116	Then open http://localhost:3000. There is nothing to install.
117	
118	Checking the format needs no setup. **To look up names as well,** you need an API key from [data.gov.in](https://www.data.gov.in/). Create a file named `.env` in the project folder with this line, then restart the app:
119	
120	```
121	DATA_GOV_IN_API_KEY=your-key-here
122	```
123	
124	Git ignores `.env`. Never commit the key or put it in the code. Without a key, the page still works and says that registration information could not be retrieved.
125	
126	To run the automated tests, which use pretend register answers and need no key:
127	
128	```bash
129	npm test
130	```
131	
132	## Project Structure
133	
134	```
135	cin-checker/
136	├── public/                 The website
137	│   ├── index.html          Page structure
138	│   ├── styles.css          Design
139	│   └── js/
140	│       ├── app.js          Connects the page to the code below
141	│       ├── list.js         Splits the text into lines, finds repeats, applies limits
142	│       ├── identifiers.js  CIN and LLPIN rules
143	│       ├── codes.js        State and company type codes
144	│       ├── lookup.js       Asks the backend about the register
145	│       └── results.js      Wording, summary and filter
146	├── api/
147	│   ├── lookup.js           Backend function: checks the request, returns the answers
148	│   └── hosting-check.js    Temporary connection test, to be removed
149	├── src/
150	│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
151	├── scripts/
152	│   └── dev-server.js       Local development server
153	├── tests/                  Automated tests
154	├── docs/
155	│   ├── research.md         Where the rules come from, with sources
156	│   ├── requirements.md     What the app must do
157	│   └── architecture.md     Design decisions
158	├── CLAUDE.md               Project instructions for the AI assistant
159	├── package.json            Project settings and commands
160	└── vercel.json             Hosting region and time limits
161	```
162	
163	## Deployment
164	
165	The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.
166	
167	**The register lookup is not deployed yet.** When it is, `api/lookup.js` will run as a backend function in Vercel's Mumbai region.
168	
169	| Environment | Address | Lookup |
170	|---|---|---|
171	| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the key, the page would work, but every lookup would fail |
172	| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |
173	
174	A new or changed key takes effect on the next deployment.
175	
176	## Disclaimer
177	
178	An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.
179	
````

</details>

<details>
<summary>Tool call 442 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html · 13:44:52</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html`

</details>

<details>
<summary>Tool call 443 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\vercel.json · 13:44:52</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\vercel.json`

</details>

<details>
<summary>Output of tool call 442 · 13:44:52</summary>

```text
1	<!DOCTYPE html>
2	<html lang="en-IN">
3	<head>
4	  <meta charset="utf-8">
5	  <meta name="viewport" content="width=device-width, initial-scale=1">
6	  <title>CIN Checker: check company and LLP numbers</title>
7	  <meta name="description" content="Paste Indian company (CIN) and LLP (LLPIN) numbers to see which are written correctly, what is wrong with the others, and what each one means.">
8	  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%238f3f9e'/%3E%3Cpath d='M9 17l5 5 9-12' fill='none' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
9	  <link rel="stylesheet" href="styles.css">
10	  <script type="module" src="js/app.js"></script>
11	</head>
12	<body>
13	  <header class="site-header">
14	    <p class="brand">
15	      <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
16	        <rect width="32" height="32" rx="8"/>
17	        <path d="M9 17l5 5 9-12"/>
18	      </svg>
19	      CIN Checker
20	    </p>
21	  </header>
22	
23	  <main>
24	    <section class="intro">
25	      <h1>Check your <em>CIN or LLPIN</em></h1>
26	      <p>Validate the format of Indian company and LLP identification numbers.</p>
27	    </section>
28	
29	    <section class="card checker" aria-label="Check numbers">
30	      <label class="checker-label" for="identifiers">CINs and LLPINs, one per line</label>
31	      <textarea id="identifiers" rows="7" spellcheck="false" autocomplete="off" autocapitalize="characters"
32	        aria-describedby="example input-error"></textarea>
33	      <p id="input-error" class="input-error" role="alert" hidden></p>
34	      <div class="checker-actions">
35	        <p id="example" class="hint">For example, <code>L17110MH1973PLC019786</code> or <code>AAA-0565</code></p>
36	        <button id="example-button" class="button button-quiet" type="button">Try an example</button>
37	        <button id="check-button" class="button button-main" type="button">Check</button>
38	      </div>
39	      <p class="privacy">Up to 25 valid numbers are sent through our server to data.gov.in, to look up names and other details. Nothing else you paste leaves your browser.</p>
40	      <noscript><p class="input-error">This page needs JavaScript. Please turn it on in your browser and reload.</p></noscript>
41	    </section>
42	
43	    <!-- Filled in by app.js -->
44	    <section id="results" class="results" aria-labelledby="results-heading" hidden>
45	      <div role="status">
46	        <p id="outdated-notice" class="outdated-notice" hidden>Your text has changed. Press Check to update these results.</p>
47	      </div>
48	      <h2 id="results-heading" tabindex="-1" aria-describedby="summary">Results</h2>
49	      <p id="summary" class="summary"></p>
50	      <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>
51	      <p id="register-summary" class="register-summary" role="status"></p>
52	
53	      <fieldset class="filter">
54	        <legend>Show</legend>
55	        <label><input type="radio" name="filter" id="filter-all" checked> <span id="filter-all-text"></span></label>
56	        <label><input type="radio" name="filter" id="filter-attention"> <span id="filter-attention-text"></span></label>
57	      </fieldset>
58	
59	      <p id="nothing-to-show" class="card nothing" hidden>Nothing needs attention. Every entry has a valid format and no warnings.</p>
60	      <ol id="result-list" class="card result-list"></ol>
61	      <div class="more">
62	        <p id="progress" role="status"></p>
63	        <button id="more-button" class="button button-quiet" type="button" hidden></button>
64	      </div>
65	      <p class="register-source">Details marked “From register” come from a dated copy of the Ministry of Corporate Affairs register, published on <a href="https://www.data.gov.in/">data.gov.in</a>. When checked on 29 December 2026, it had registrations up to 5 August 2026. Newer registrations and some older ones are missing, and details may have changed since. So “not found” does not mean that a company or LLP does not exist.</p>
66	    </section>
67	
68	    <section class="anatomy" aria-labelledby="anatomy-heading">
69	      <h2 id="anatomy-heading">What a CIN tells you</h2>
70	      <dl class="anatomy-parts">
71	        <div><dt>L</dt><dd>Listed, or U for unlisted</dd></div>
72	        <div><dt>17110</dt><dd>Industry code</dd></div>
73	        <div><dt>MH</dt><dd>State</dd></div>
74	        <div><dt>1973</dt><dd>Year of incorporation</dd></div>
75	        <div><dt>PLC</dt><dd>Company type</dd></div>
76	        <div><dt>019786</dt><dd>Registration number</dd></div>
77	      </dl>
78	      <p>These parts are read from the number itself. They do not show whether the company is registered or active.</p>
79	      <p>An LLPIN, such as <code>AAA-0565</code>, is only a reference number. It does not contain a state, a year or a listing status.</p>
80	    </section>
81	  </main>
82	
83	  <footer class="site-footer">
84	    <p>An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.</p>
85	  </footer>
86	</body>
87	</html>
88	
```

</details>

<details>
<summary>Output of tool call 443 · 13:44:52</summary>

```text
1	{
2	  "$schema": "https://openapi.vercel.sh/vercel.json",
3	  "regions": ["bom1"],
4	  "functions": {
5	    "api/hosting-check.js": { "maxDuration": 15 },
6	    "api/lookup.js": { "maxDuration": 40 }
7	  }
8	}
9	
```

</details>

<details>
<summary>Tool call 444 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\package.json · 13:44:53</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\package.json`

</details>

<details>
<summary>Output of tool call 444 · 13:44:53</summary>

```text
1	{
2	  "name": "cin-checker",
3	  "version": "0.1.0",
4	  "description": "Validates and explains Indian company (CIN) and LLP (LLPIN) numbers",
5	  "private": true,
6	  "type": "module",
7	  "engines": {
8	    "node": "24.x"
9	  },
10	  "scripts": {
11	    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
12	    "test": "node --test"
13	  }
14	}
15	
```

</details>

<details>
<summary>Tool call 445 · Grep: \blive\b|dated copy|same text|same submission|older lookup|dropped|abort|cancel · 13:44:54</summary>

**pattern:** `\blive\b|dated copy|same text|same submission|older lookup|dropped|abort|cancel`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`

**glob:** `{CLAUDE.md,README.md,docs/**,public/**,api/**,src/**,tests/**,scripts/*.js}`

**output_mode:** `content`

**-i:** `true`

</details>

<details>
<summary>Output of tool call 445 · 13:44:54</summary>

```text
CLAUDE.md:59:  - The Check button is off while the same text is being looked up (UX-4).
README.md:3:Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you. It can also look up valid numbers in a copy of the government register. **That part is not on the live site yet.**
README.md:5:## Live Demo
README.md:9:No sign-in needed. Press **Try an example**, then **Check**. The live site checks the format only:
README.md:30:**Looking up the register** (not on the live site yet)
README.md:53:> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.
README.md:83:- It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
README.md:92:This describes the version with the lookup. The live site sends nothing you paste.
README.md:171:| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the key, the page would work, but every lookup would fail |
api\hosting-check.js:47:      signal: AbortSignal.timeout(TIME_LIMIT_MS),
docs\architecture.md:34:| Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
docs\architecture.md:122:**The same submission is never sent twice at once.** While its lookup is running, the Check button is off and says "Checking…". The code also ignores a click that arrives before the button is off, and starts no new lookup for a changed list that adds no new identifiers. The button comes back when the lookup finishes or fails, after 35 seconds at most.
docs\architecture.md:124:**Changed text can be checked straight away.** The page then cancels the older request and ignores its reply, so late answers never appear beside the wrong text. The backend still finishes the older request, so numbers in both lists may be looked up twice.
docs\architecture.md:126:**Checking the same text again** does not repeat successful lookups. The page remembers those answers until it is closed or reloaded. Failed lookups are tried again.
docs\requirements.md:13:**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.
docs\requirements.md:29:| Register | The Company Master Data dataset on data.gov.in. It is a dated copy of MCA's records, not the live register |
docs\requirements.md:44:A user pastes a list of CINs and LLPINs, one per line, and gets back what each one means [A]. The page should be good enough to go live on filesure.in, for chartered accountants, lawyers and business owners [A].
docs\requirements.md:422:| DATA-3 | MUST | Never call the data live, real-time, current or up to date | [D] |
docs\requirements.md:484:| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
docs\requirements.md:493:- **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
docs\requirements.md:557:- Live MCA data, scraping, or bypassing any captcha
docs\requirements.md:683:| T44 | Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist |
docs\requirements.md:716:| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
docs\requirements.md:754:Shortlisted candidates change their own page live, using AI tools. The code should therefore be simple to explain and easy to change.
docs\requirements.md:797:| 28 | UX-4 | Prevent sending the same submission twice at once |  |
docs\requirements.md:851:| T44 | T44 says that nothing on the page says "live". The approved "not found" message says "The copy is not live" | Uses the approved message, because it does not call the data live (DATA-3) |
docs\requirements.md:853:| UX-4 | Whether changed text can be checked while a lookup is running | Yes. The older lookup is dropped. Only the same submission has to wait |
docs\requirements.md:861:- Test T90: checking the same text again looks up only what failed.
docs\requirements.md:902:| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
docs\research.md:11:| **VERIFIED** | Seen directly in a legal text, a live system response, a provider's own page, or real register records |
docs\research.md:174:**Main limitation: it is not live.** The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. **"Not found" must never be shown as "does not exist".**
docs\research.md:275:1. Does our own data.gov.in key work, and do the live field names match section 4.2?
public\index.html:65:      <p class="register-source">Details marked “From register” come from a dated copy of the Ministry of Corporate Affairs register, published on <a href="https://www.data.gov.in/">data.gov.in</a>. When checked on 29 December 2026, it had registrations up to 5 August 2026. Newer registrations and some older ones are missing, and details may have changed since. So “not found” does not mean that a company or LLP does not exist.</p>
public\js\app.js:67:// The same text is never sent twice at the same time, however often the button is pressed (UX-4).
public\js\app.js:152:  cancelLookup();
public\js\app.js:173:  cancelLookup();
public\js\app.js:176:  const lookup = { request: new AbortController(), identifiers: needed };
public\js\app.js:191:function cancelLookup() {
public\js\app.js:192:  currentLookup?.request.abort();
public\js\lookup.js:8:// "request" is an AbortController, so that the page can cancel the request.
public\js\lookup.js:10:  const timer = setTimeout(() => request.abort(), WAIT_LIMIT_MS);
public\js\results.js:129:    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."];
src\register.js:77:      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
tests\app.test.js:49:    signal.addEventListener("abort", () => reject(signal.reason));
tests\app.test.js:71:describe("UX-4: the same submission is never sent twice while it is running", () => {
tests\lookup.test.js:17:const lookUp = (reply, request = new AbortController()) => {
tests\lookup.test.js:53:// A request that never gets a reply, until it is cancelled.
tests\lookup.test.js:54:const hang = (_, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
tests\lookup.test.js:56:test("cancelling the request ends the wait", async () => {
tests\lookup.test.js:57:  const request = new AbortController();
tests\lookup.test.js:59:  request.abort();
tests\lookup.test.js:65:  const request = new AbortController();
tests\lookup.test.js:68:  assert.equal(request.signal.aborted, false);
tests\register.test.js:51:    signal.addEventListener("abort", () => {
tests\results.test.js:404:    assert.deepEqual(messages, ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."]);
```

</details>

<details>
<summary>Tool call 446 · Bash: Show my temporary browser tools, to reuse them for the six scenarios · 13:44:56</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; echo "=== cdp.mjs"; cat cdp.mjs; echo; echo "=== fake-fix.mjs"; cat fake-fix.mjs; echo; echo "=== page-fix.mjs"; cat page-fix.mjs; echo; echo "=== ux4.mjs"; cat ux4.mjs
```

**description:** `Show my temporary browser tools, to reuse them for the six scenarios`

</details>

<details>
<summary>Output of tool call 446 · 13:45:10</summary>

```text
=== cdp.mjs
// Drives real Chrome over its debugging connection, using only Node's built-ins.
import { spawn } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
export const S = path.dirname(process.argv[1]);
export async function launch() {
  const profile = path.join(S, "chrome-" + process.pid);
  const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new","--remote-debugging-port=0","--user-data-dir="+profile,"--no-first-run","--no-default-browser-check","--hide-scrollbars","about:blank"], { stdio: ["ignore","ignore","pipe"] });
  const url = await new Promise((ok, no) => { let b=""; chrome.stderr.on("data", d => { b+=d; const m=b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(()=>no(new Error("chrome did not start "+b)),20000); });
  const port = new URL(url).port;
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==="page");
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const waiting=new Map(); const log={console:[],exceptions:[],requests:[],dialogs:[]}; const once=[]; let dialogAnswer=true;
  const send=(method,params={})=>new Promise((ok,no)=>{ const i=++id; waiting.set(i,{ok,no,method}); ws.send(JSON.stringify({id:i,method,params})); });
  ws.onmessage=e=>{ const m=JSON.parse(e.data); if(m.id){const w=waiting.get(m.id);waiting.delete(m.id); m.error?w.no(new Error(w.method+" "+m.error.message)):w.ok(m.result);return;}
    if(m.method==="Runtime.consoleAPICalled") log.console.push(m.params.type+": "+m.params.args.map(a=>a.value??a.description).join(" "));
    if(m.method==="Runtime.exceptionThrown") log.exceptions.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);
    if(m.method==="Network.requestWillBeSent") log.requests.push(m.params.request.url.slice(0,80));
    if(m.method==="Page.javascriptDialogOpening"){ log.dialogs.push(m.params.message); send("Page.handleJavaScriptDialog",{accept:dialogAnswer}); }
    for(const o of [...once]) if(o.m===m.method){once.splice(once.indexOf(o),1);o.r();} };
  for (const d of ["Page","Runtime","Network"]) await send(d+".enable");
  const evaluate=async(expression)=>{ const r=await send("Runtime.evaluate",{expression,awaitPromise:true,returnByValue:true,userGesture:true}); if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text); return r.result.value; };
  const open=async(width,height,mobile=false)=>{ await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile}); const l=new Promise(r=>once.push({m:"Page.loadEventFired",r})); await send("Page.navigate",{url:"http://localhost:3000/"}); await l; await evaluate("new Promise(r=>setTimeout(r,150))"); };
  const shot=async(name,full=true)=>{ const r=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:full}); fs.writeFileSync(path.join(S,"shots",name),Buffer.from(r.data,"base64")); };
  const key=async(k,code,vk,text)=>{ await send("Input.dispatchKeyEvent",{type:"keyDown",key:k,code,windowsVirtualKeyCode:vk,...(text?{text}:{})}); await send("Input.dispatchKeyEvent",{type:"keyUp",key:k,code,windowsVirtualKeyCode:vk}); };
  return { send, evaluate, open, shot, key, log, answerDialogs:v=>dialogAnswer=v, close:async()=>{ try{await send("Browser.close");}catch{} ws.close(); chrome.kill(); } };
}

=== fake-fix.mjs
// Real local server and real backend code, with a made-up key and a pretend data.gov.in.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123";
const names = { "U99999DL9999PLC905030": ["BAD DATE LIMITED","Active","Unlisted","delhi","9999-12-31"], "U74999DL2019PTC000777": ["REALLY PUBLIC LIMITED","Active","Unlisted","delhi","2019-01-01","Public"], "U74999DL2019PLN000778": ["NIDHI LIMITED","Active","Unlisted","delhi","2019-01-01","Public"], "U74999DL2019PTC000779": ["BLANK STATE PRIVATE LIMITED","Active","","","2019-01-01"], "U74999DL2019PTC000780": ["","","Unlisted","delhi","2019-01-01"], "AAA-0777": ["ODD DATE LLP","Active","","haryana","1111-11-11"], "AAA-0778": ["BLANK DATE LLP","Active","","haryana",""], "L74999AN2019PLC000781": ["ISLAND LIMITED","Active","Listed","andaman and nicobar islands","2019-01-01"], "U74999DD2019PTC000782": ["MERGED UT PRIVATE LIMITED","Active","Unlisted","dadra and nagar haveli and daman and diu","2019-01-01"],  "L17110MH1973PLC019786": ["RELIANCE INDUSTRIES LIMITED","Active","Listed","maharashtra","1973-05-08"], "AAA-0565": ["TERRA NOVA SUPPLY SERVICES LLP","Active","","haryana","2010-01-04"], "U74999DL2020NPL123456": ["SECTION EIGHT FOUNDATION","Active","Unlisted","delhi","2020-01-01","Private"], "L74999MH2015PLC000900": ["MOVED LIMITED","Active","Unlisted","goa","2015-01-01","Public"], "U14107ML2006PTC008239": ["OLD YEAR PRIVATE LIMITED","Strike Off","Unlisted","meghalaya","2008-02-01"], "AAA-0009": ["<img src=x onerror=window.hacked=1>","<b>Active</b>","","orissa","2011-01-01"] };
const j = (b, s = 200) => new Response(JSON.stringify(b), { status: s }); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let mode = "normal", count = 0;
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"); count++;
  await sleep(mode === "slow" ? 1500 : 60); signal.throwIfAborted();
  if (mode === "down") throw new TypeError("fetch failed " + address);
  if (mode === "limited") return j({}, 429);
  if (id.startsWith("U99999MH")) return j({ error: "x" }, 403);
  if (/^U74999DL2020PTC/.test(id)) return j({ status: "ok", records: [{ CIN: id, CompanyName: "COMPANY " + id.slice(-3), CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01" }] });
  const n = names[id]; return j({ status: "ok", records: n ? [{ CIN: id, CompanyName: n[0], CompanyStatus: n[1], Listingstatus: n[2], CompanyStateCode: n[3], CompanyRegistrationdate_date: n[4], CompanyClass: n[5] ?? "Private", Registered_Office_Address: "HIDDEN-ADDRESS" }] : [] }); };
import { createServer } from "node:http"; createServer((q, s) => { const u = new URL(q.url, "http://x"); if (u.searchParams.has("mode")) mode = u.searchParams.get("mode"); s.end(String(count)); }).listen(3999, "127.0.0.1");
await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js");

=== page-fix.mjs
import { launch } from "./cdp.mjs";
const c = await launch(); let bad=0, n=0;
const ok=(name,cond,info="")=>{ n++; if(!cond) bad++; console.log((cond?"ok   ":"FAIL ")+name+(cond?"":"  -> "+JSON.stringify(info))); };
const E=c.evaluate, set=t=>E(`(()=>{const b=document.getElementById("identifiers");b.value=${JSON.stringify(t)};b.dispatchEvent(new Event("input",{bubbles:true}));return 0})()`);
const press=id=>E(`document.getElementById("${id}").click();(async()=>{const b=document.getElementById("check-button");do await new Promise(r=>setTimeout(r,30));while(b.disabled&&!/^Checking/.test(document.getElementById("register-summary").textContent))})()`);
const mode=async m=>Number(await (await fetch("http://127.0.0.1:3999/?mode="+m)).text()), count=async()=>Number(await (await fetch("http://127.0.0.1:3999/")).text());
const state=()=>E(`(()=>{const g=i=>document.getElementById(i);return {hidden:g("results").hidden,sum:g("summary").textContent,reg:g("register-summary").textContent,head:g("results-heading").textContent,focus:document.activeElement.id||document.activeElement.className,
 items:[...g("result-list").children].map(li=>({cls:li.className,status:li.querySelector(".result-status")?.textContent,box:li.querySelector(".register")?.className.replace("register register-","")??null,name:li.querySelector(".register-found dd")?.textContent??null,rows:[...li.querySelectorAll("dl > div")].map(d=>[...d.querySelectorAll("dt,dd")].flatMap(e=>[e.firstChild.textContent,...[...e.querySelectorAll("small")].map(x=>x.textContent)]).join(" | ")),src:[...li.querySelectorAll(".result-source")].map(e=>e.textContent),text:li.querySelector(".register")?.innerText??"",all:li.innerText}))}})()`);
const settle=async(ms=20000)=>{const t=Date.now();for(;;){const s=await state();if(!/^Checking/.test(s.reg))return s;if(Date.now()-t>ms)return s;await new Promise(r=>setTimeout(r,50));}};
const cin=i=>"U74999DL2020PTC"+String(i).padStart(6,"0"), cins=k=>Array.from({length:k},(_,i)=>cin(i+1));
const fresh=async m=>{await mode(m);await c.open(1280,900);};

// 1. waiting, then enriched
await fresh("slow");
await set("L17110MH1973PLC019786\nAAA-0565\nU14107ML2006PTC008239\nZZZ-9999\nU99999MH2001PTC000001\nWRONG\nL17110MH1973PLC019786");
await press("check-button"); let s=await state();
ok("format results appear before the register replies", !s.hidden&&s.items.length===7&&/^Checking the register for 6 entries…$/.test(s.reg)&&s.items[0].box==="waiting", s);
{const b4=await count(); const lab=await E(`(()=>{const b=document.getElementById("check-button");for(let i=0;i<10;i++)b.click();return [b.disabled,b.textContent]})()`); await new Promise(r=>setTimeout(r,200)); ok("UX-4: button off and says Checking…; ten more clicks send nothing", lab[0]&&lab[1]==="Checking…"&&await count()<=b4+3, [lab,b4,await count()]);}
ok("invalid entry has no register box while waiting", s.items[5].box===null, s.items[5]);
const statusesBefore=s.items.map(i=>i.status), sumBefore=s.sum; await c.shot("reg-waiting.png");
s=await settle();
ok("company found: name and status", s.items[0].name==="RELIANCE INDUSTRIES LIMITED"&&s.items[0].src[0]==="From register: name, status"&&/Active/.test(s.items[0].rows[1]), s.items[0]);
ok("LLP found: state and year from register", s.items[1].name==="TERRA NOVA SUPPLY SERVICES LLP"&&/Haryana/.test(s.items[1].all)&&/2010/.test(s.items[1].all)&&/From register: state, year of incorporation/.test(s.items[1].all), s.items[1]);
ok("T28: register year first, CIN year in a note, Strike Off shown", s.items[2].rows.includes("Year of incorporation | 2008 | The CIN indicates the year as 2006.")&&/Strike Off/.test(s.items[2].text), s.items[2]);
ok("button is back after the reply", !(await E(`document.getElementById("check-button").disabled`)));
ok("not found: worded as not proof", s.items[3].box==="not_found"&&/does not mean the company or LLP does not exist/.test(s.items[3].text)&&s.items[3].rows[0]==="Name | Not available"&&s.items[3].rows[1]==="Status | Not available", s.items[3]);
ok("partial failure: one unavailable, others kept", s.items[4].box==="unavailable"&&/could not be retrieved/.test(s.items[4].text), s.items[4]);
ok("unavailable and not-found entries stay valid", s.items[3].status===statusesBefore[3]&&s.items[4].status===statusesBefore[4]&&/Valid/.test(s.items[4].status), s.items.map(i=>i.status));
ok("the repeated line gets the same answer", s.items[6].name==="RELIANCE INDUSTRIES LIMITED", s.items[6]);
ok("format summary unchanged", s.sum===sumBefore&&s.items.every((i,k)=>i.status===statusesBefore[k]));
ok("register summary", s.reg==="Register: 4 found, 1 not found, 1 unavailable. The format results above are not affected.", s.reg);
ok("no address or technical reason on the page", !/HIDDEN-ADDRESS|http_403|data\.gov\.in\/resource|MADE-UP/.test(await E("document.documentElement.outerHTML")));
await c.shot("reg-done.png");

// 2. remembered answers; failed ones retried
let before=await count(); await press("check-button"); s=await settle(); let after=await count();
ok("checking again asks only for the failed one", after-before===1, [before,after]);

// 3. stale reply
await fresh("slow"); await set("L17110MH1973PLC019786"); await press("check-button"); await set("AAA-0565"); await press("check-button");
s=await settle(); await new Promise(r=>setTimeout(r,2500)); s=await state();
ok("a newer check wins over an older reply", s.items.length===1&&s.items[0].name==="TERRA NOVA SUPPLY SERVICES LLP", s);
// clearing while waiting
await fresh("slow"); await set("L17110MH1973PLC019786"); await press("check-button"); await set(""); await press("check-button"); await new Promise(r=>setTimeout(r,2500)); s=await state();
ok("a reply after an empty check does not bring results back", s.hidden&&s.items.length===0, s);
// editing while waiting
await fresh("slow"); await set("L17110MH1973PLC019786"); await press("check-button"); await set("L17110MH1973PLC019786 x"); s=await settle();
ok("editing while waiting: marked previous, still filled in", s.head==="Previous results"&&s.items[0].name==="RELIANCE INDUSTRIES LIMITED", s);

// 4. focus kept
await fresh("slow"); await set(cins(3).join("\n")); await press("check-button"); await E(`document.getElementById("result-list").children[1].focus();0`); await settle();
ok("keyboard position is kept when a reply arrives", await E(`document.activeElement===document.getElementById("result-list").children[1]`));

// 5. more than 25, filter, paging
await fresh("normal"); before=await count(); await set(cins(130).join("\n")); await press("check-button"); s=await settle(); after=await count();
ok("130 numbers: exactly 25 looked up", after-before===25, after-before);
ok("the 26th says it was not looked up", s.items[24].box==="found"&&s.items[25].box==="not_checked"&&s.items[25].rows[0]==="Name | Not checked"&&!/Not available/.test(s.items[25].all)&&s.reg==="Register: 25 found, 105 not checked.", [s.items[25],s.reg]);
await press("more-button"); s=await state(); ok("later groups drawn", s.items.length===130&&s.items[129].box==="not_checked");
await fresh("slow"); await set("WRONG\nL17110MH1973PLC019786\nU74999DL2099PTC123456"); await press("check-button"); await press("filter-attention"); s=await settle();
ok("filter used while waiting: right entries filled", s.items.length===2&&s.items[0].box===null&&s.items[1].box==="not_found", s.items);
await press("filter-all"); s=await state(); ok("answers there after changing the filter back", s.items[1].name==="RELIANCE INDUSTRIES LIMITED", s.items[1]);

// 6. HTML in register data
await fresh("normal"); await set("AAA-0009"); await press("check-button"); s=await settle(); await new Promise(r=>setTimeout(r,300));
ok("HTML from the register is shown as text and never runs", s.items[0].name.startsWith("<img")&&!(await E("window.hacked"))&&await E(`!document.querySelector("#results img,#results b")`), s.items[0]);
ok("orissa shown as Odisha", /Odisha/.test(s.items[0].all));

// 7. everything unavailable
await fresh("down"); await set("L17110MH1973PLC019786\nAAA-0565"); await press("check-button"); s=await settle();
ok("register down: clear message, both still valid", s.items.every(i=>i.box==="unavailable"&&/Valid/.test(i.status))&&s.reg==="Register: 2 unavailable. The format results above are not affected.", s);
await c.shot("reg-down.png");
await fresh("limited"); before=await count(); await set(cins(20).join("\n")); await press("check-button"); s=await settle(); after=await count();
ok("rate limited: stops early and says why", after-before<=3&&s.items.every(i=>/too many requests/.test(i.text)), [after-before,s.items[0]]);
await mode("normal"); await press("check-button"); s=await settle(); ok("works again on the next check", s.reg==="Register: 20 found.", s.reg);
// backend not reachable at all
await fresh("normal"); await c.send("Network.setBlockedURLs",{urls:["*/api/lookup"]}); await set("AAA-0565"); await press("check-button"); s=await settle();
ok("our own backend unreachable: format results usable", !s.hidden&&s.items[0].box==="unavailable"&&/Valid/.test(s.items[0].status), s); await c.send("Network.setBlockedURLs",{urls:[]});

// 8. nothing valid -> no request
c.log.requests.length=0; await set("WRONG\nALSO WRONG"); await press("check-button"); s=await state();
ok("nothing valid: no lookup request, no register summary", !c.log.requests.some(u=>/api/.test(u))&&s.reg==="", [c.log.requests,s.reg]);

// 9. layouts
for (const [w,h] of [[320,640],[375,740],[768,1024],[1280,800]]) { await c.open(w,h,w<700); await set("L17110MH1973PLC019786\nAAA-0565\nU14107ML2006PTC008239\nZZZ-9999\nU99999MH2001PTC000001\nU74999DL2020NPL123456\nU99999DL9999PLC905030\nWRONG"); await press("check-button"); await settle();
  const over=await E("document.documentElement.scrollWidth-innerWidth"); ok(`no sideways scrolling at ${w}px`, over<=0, over);
  await E(`document.documentElement.style.fontSize="200%";0`); const o2=await E("document.documentElement.scrollWidth-innerWidth"); ok(`also with 200% text at ${w}px`, o2<=0, o2); await E(`document.documentElement.style.fontSize="";0`);
  if(w===375||w===1280) await c.shot(`reg-${w}.png`); }
ok("only our own server was contacted", c.log.requests.every(u=>u.startsWith("http://localhost:3000/")||u.startsWith("data:")), c.log.requests.filter(u=>!u.startsWith("http://localhost:3000/")));
ok("no uncaught errors", c.log.exceptions.length===0, c.log.exceptions);
await fresh("normal"); await set(["L74999MH2015PLC000900","U99999DL9999PLC905030","U74999DL2020NPL123456","U74999DL2019PLN000778","AAA-0777","U74999DL2019PTC000779"].join("\n")); await press("check-button"); s=await settle();
const has=(i,row)=>s.items[i].rows.includes(row);
ok("OUT-3: listing and state from the register, CIN's in notes", has(0,"Listing | Unlisted | The CIN indicates the listing as Listed.")&&has(0,"State | Goa | The CIN indicates the state as Maharashtra."), s.items[0].rows);
ok("OUT-5 / T29: exact explanation, CIN year, warning kept", has(1,"Year of incorporation | 9999 | The register's date is not usable, so this year comes from the CIN.")&&/Warning: The year 9999 is in the future/.test(s.items[1].all), s.items[1]);
ok("OUT-4: class and type both shown", s.items[2].rows.some(r=>r.startsWith("Company type | Not-for-profit"))&&has(2,"Class in the register | Private")&&s.items[2].src.some(x=>x==="Decoded from CIN: company type"), s.items[2]);
ok("OUT-4: class shown when the type code is unknown", has(3,"Company type | Not known (code PLN)")&&has(3,"Class in the register | Public"), s.items[3].rows);
ok("LLP with a wrong date", has(4,"Year of incorporation | Not available | The register's date is not usable."), s.items[4].rows);
ok("T37: missing details are announced, CIN's state used", /some details are missing from the register/.test(s.items[5].text)&&has(5,"State | Delhi"), s.items[5]);
await c.shot("fix-1280.png"); await c.open(375,740,true); await set(["L74999MH2015PLC000900","U99999DL9999PLC905030","AAA-0777","ZZZ-9999"].join("\n")); await press("check-button"); await settle(); await c.shot("fix-375.png");
console.log("console:", [...new Set(c.log.console)]);
console.log(`${n-bad} of ${n} passed`); await c.close(); process.exit(bad?1:0);

=== ux4.mjs
import { launch } from "./cdp.mjs"; const c=await launch(),E=c.evaluate,w=ms=>new Promise(r=>setTimeout(r,ms)); const api=async q=>Number(await (await fetch("http://127.0.0.1:3999/"+(q??""))).text());
const put=t=>E(`(()=>{const b=document.getElementById("identifiers");b.value=${JSON.stringify(t)};b.dispatchEvent(new Event("input",{bubbles:true}));return 0})()`);
const real=async()=>{const p=await E(`(()=>{const e=document.getElementById("check-button");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);for(const type of ["mousePressed","mouseReleased"])await c.send("Input.dispatchMouseEvent",{type,x:p[0],y:p[1],button:"left",clickCount:1});await w(120);};
const btn=()=>E(`(()=>{const b=document.getElementById("check-button");return b.textContent+(b.disabled?" (off)":" (on)")})()`);
const done=async()=>{for(let i=0;i<200;i++){await w(100);if(!/^Checking/.test(await E(`document.getElementById("register-summary").textContent`)))break;} await w(3500);};
const A="U74999DL2020PTC0001", run=async(name,steps)=>{await api("?mode=slow");await c.open(1280,900);const b=await api();c.log.requests.length=0;const seen=[];for(const s of steps){if(s==="click"){await real();seen.push(await btn());}else await put(s);}await done();
  console.log(`${name}\n   page->backend: ${c.log.requests.filter(u=>/api\/lookup/.test(u)).length} | backend->data.gov.in: ${(await api())-b} | button after each click: ${seen.join(", ")} | end: ${await btn()} | ${await E(`document.getElementById("register-summary").textContent`)}`);};
const two=A+"01\n"+A+"02";
await run("1. same text, 6 real clicks",[two,"click","click","click","click","click","click"]);
await run("2. blank line and spaces added, click",[two,"click",A+"01\n\n "+A+"02 ","click"]);
await run("3. one line removed, click",[two,"click",A+"01","click"]);
await run("4. one new number added, click",[two,"click",two+"\n"+A+"03","click"]);
await run("5. A, then B, then back to A",[A+"01","click",A+"02","click",A+"01","click"]);
await run("6. A, box emptied and checked, then A again",[A+"01","click","","click",A+"01","click"]);
await c.close();
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 13:50:43 IST

Before designing, I'm checking two facts: what the dropped date inputs originally were, and what the largest reply is that a permitted request can cause today.

<details>
<summary>Tool call 447 · Bash: Check the original date test, how the dropped inputs behave now, and the largest replies possible today · 13:50:51</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
echo "== the original OUT-5 date test (before it was rewritten)"; grep -n -A12 "cannot be right" fix-backup/tests/register.test.js | head -40
echo; echo "== how the current code treats each dropped input"
cat > dates.mjs <<'E'
const { lookUpAll } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js");
for (const date of ["9076-01-01", 1973, "1973", 0, null, "", "1973-05-08", ["1973-05-08"], {}]) {
  globalThis.fetch = async () => new Response(JSON.stringify({ status: "ok", records: [{ CIN: "L17110MH1973PLC019786", CompanyRegistrationdate_date: date }] }));
  const [{ record }] = await lookUpAll(["L17110MH1973PLC019786"], { apiKey: "x", today: "2026-12-30" });
  console.log(JSON.stringify(date).padEnd(16), "year:", record.year, " dateIsWrong:", record.dateIsWrong);
}
E
node dates.mjs
echo; echo "== largest reply for one entry, by kind, and for a full request today"
cat > worst.mjs <<'E'
process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; console.error = () => {};
const { POST } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/lookup.js");
const send = async (ids) => { const body = JSON.stringify({ identifiers: ids }); const r = await POST(new Request("http://x/", { method: "POST", headers: { "Content-Type": "application/json" }, body })); const text = await r.text(); return { status: r.status, asked: Buffer.byteLength(body), reply: Buffer.byteLength(text), text }; };
const one = { "tiny number": 1, "one letter": "a", "bad LLPIN": "O-OI1", "CIN, everything wrong": "-OI--1-OI--1-1OI----O", "CIN, quotes": '"OI""1"OI""1"1OI""""O', "CIN, symbols": "€OI€€1€OI€€1€1OI€€€€O" };
for (const [name, entry] of Object.entries(one)) {
  const single = await send([entry]); const room = Math.floor((2000 - 18) / (Buffer.byteLength(JSON.stringify(entry)) + 1));
  let n = room, full; do { full = await send(Array(n--).fill(entry)); } while (full.status === 413);
  console.log(name.padEnd(24), "| 1 entry:", String(single.asked).padStart(4), "->", String(single.reply).padStart(5), "bytes | full request:", String(n + 1).padStart(4), "entries,", full.asked, "->", full.reply, "bytes", `(${Math.round(full.reply / full.asked)}x)`);
}
console.log(JSON.parse((await send([one["CIN, everything wrong"]])).text).results[0].errors.map((e) => e.code + ": " + e.message).join("\n"));
E
node worst.mjs
```

**description:** `Check the original date test, how the dropped inputs behave now, and the largest replies possible today`

</details>

<details>
<summary>Tool call 448 · Bash: Review the older browser regression scripts and look for the old wording in them · 13:50:53</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; echo "=== regress2.mjs"; head -c 9000 regress2.mjs; echo; echo "=== behave.mjs"; head -c 7000 behave.mjs; echo; grep -n "not live\|is not live" *.mjs | cut -c1-160
```

**description:** `Review the older browser regression scripts and look for the old wording in them`

</details>

<details>
<summary>Output of tool call 447 · 13:50:58</summary>

```text
== the original OUT-5 date test (before it was rewritten)
103:  test("OUT-5: a date that cannot be right gives no year", async () => {
104-    for (const date of ["1111-11-11", "9076-01-01", "2027-01-01", "2020-02-30", "1849-12-31", "08/05/1973", "", null, 1973]) {
105-      fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
106-      assert.equal((await lookUpOne(CIN)).record.year, null, String(date));
107-    }
108-  });
109-
110-  test("T37: blank or missing details become null", async () => {
111-    const blank = { CompanyName: " ", CompanyStatus: "", Listingstatus: "NA", CompanyStateCode: null, CompanyRegistrationdate_date: undefined };
112-    fakeRegister((identifier) => found(identifier, blank));
113-    const { outcome, record } = await lookUpOne(CIN);
114-    assert.equal(outcome, "found");
115-    assert.deepEqual(record, { name: null, status: null, listing: null, state: null, year: null });

== how the current code treats each dropped input
"9076-01-01"     year: null  dateIsWrong: true
1973             year: null  dateIsWrong: false
"1973"           year: null  dateIsWrong: true
0                year: null  dateIsWrong: false
null             year: null  dateIsWrong: false
""               year: null  dateIsWrong: false
"1973-05-08"     year: 1973  dateIsWrong: false
["1973-05-08"]   year: null  dateIsWrong: false
{}               year: null  dateIsWrong: false

== largest reply for one entry, by kind, and for a full request today
tiny number              | 1 entry:   19 ->   170 bytes | full request:  991 entries, 1999 -> 155600 bytes (78x)
one letter               | 1 entry:   21 ->   207 bytes | full request:  495 entries, 1997 -> 96043 bytes (48x)
bad LLPIN                | 1 entry:   25 ->   392 bytes | full request:  247 entries, 1993 -> 93626 bytes (47x)
CIN, everything wrong    | 1 entry:   41 ->  1112 bytes | full request:   82 entries, 1985 -> 90131 bytes (45x)
CIN, quotes              | 1 entry:   52 ->  1137 bytes | full request:   56 entries, 1977 -> 62957 bytes (32x)
CIN, symbols             | 1 entry:   63 ->  1162 bytes | full request:   43 entries, 1995 -> 49420 bytes (25x)
CIN_CHARACTERS: A CIN has only letters and digits. Found "-" at position 1, "-" at position 4, "-" at position 5, and 8 more.
CIN_LISTING: Position 1 must be L (listed) or U (unlisted). Found "-".
CIN_INDUSTRY: Positions 2–6 (industry code) must be 5 digits. Found "OI--1". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?
CIN_STATE: Positions 7–8 (state code) must be 2 letters. Found "-O".
CIN_YEAR: Positions 9–12 (year) must be 4 digits. Found "I--1". Did you mean the number 1 instead of the letter I?
CIN_TYPE: Positions 13–15 (company type) must be 3 letters. Found "-1O".
CIN_NUMBER: Positions 16–21 (registration number) must be 6 digits. Found "I----O". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 448 · 13:51:11</summary>

```text
=== regress2.mjs
import { launch } from "./cdp.mjs"; const c=await launch(),E=c.evaluate; let bad=0; const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,x,i="")=>{if(!x)bad++;console.log((x?"ok   ":"FAIL ")+n+(x?"":" -> "+JSON.stringify(i)))};
const cin=n=>"U74999DL2020PTC"+String(n).padStart(6,"0"), cins=n=>Array.from({length:n},(_,i)=>cin(i));
const st=async()=>JSON.parse(await E(`(()=>{const g=i=>document.getElementById(i),v=e=>e.getClientRects().length>0;return JSON.stringify({results:v(g("results")),notice:v(g("outdated-notice")),noticeText:g("outdated-notice").textContent,heading:g("results-heading").textContent,summary:g("summary").textContent,items:g("result-list").children.length,error:v(g("input-error"))?g("input-error").textContent:null,invalid:g("identifiers").getAttribute("aria-invalid"),text:g("identifiers").value,focus:document.activeElement.id,off:g("check-button").disabled,over:document.documentElement.scrollWidth-innerWidth})})()`));
const ready=()=>E(`(async()=>{do await new Promise(r=>setTimeout(r,30));while(document.getElementById("check-button").disabled)})()`);
const click=async id=>{await E(`document.getElementById("${id}").click();0`);await ready()};
const mouse=async id=>{const p=JSON.parse(await E(`(()=>{const e=document.getElementById("${id}");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])})()`));for(const type of ["mousePressed","mouseReleased"])await c.send("Input.dispatchMouseEvent",{type,x:p[0],y:p[1],button:"left",clickCount:1});await ready()};
const box=()=>E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.setSelectionRange(b.value.length,b.value.length)})()`), type=async t=>{await c.send("Input.insertText",{text:t});await wait(60)};
const key=async(k,code,vk,extra={})=>{await c.send("Input.dispatchKeyEvent",{type:"keyDown",key:k,code,windowsVirtualKeyCode:vk,...extra});await c.send("Input.dispatchKeyEvent",{type:"keyUp",key:k,code,windowsVirtualKeyCode:vk});await wait(60)};
const NOTICE="Your text has changed. Press Check to update these results.";
const current=s=>s.results&&!s.notice&&s.heading==="Results", old=s=>s.results&&s.notice&&s.noticeText===NOTICE&&s.heading==="Previous results";

console.log("== outdated notice"); await c.open(1280,800); await box(); let s=await st(); 
await type([...cins(149),"bad"].join("\n")); s=await st(); ok("typing before any check: no results, no notice",!s.results&&!s.notice,s);
await click("check-button"); s=await st(); ok("after a check: current, no notice",current(s)&&s.items===100,s); const sum=s.summary;
await box(); await type("x"); s=await st(); ok("typing: notice, heading 'Previous results', old list kept, cursor stays in the box",old(s)&&s.items===100&&s.summary===sum&&s.focus==="identifiers",s);
await click("filter-attention"); s=await st(); ok("notice stays with Needs attention",old(s)&&s.items===1,s); await click("filter-all"); s=await st(); ok("notice stays with All",old(s)&&s.items===100,s); await click("more-button"); s=await st(); ok("notice stays after Show more",old(s)&&s.items===150,s);
await click("check-button"); s=await st(); ok("new check removes the notice",current(s)&&s.summary.startsWith("150"),s);
for (const [n,f] of [["Backspace",()=>key("Backspace","Backspace",8)],["undo",()=>E(`document.execCommand("undo");0`)],["cut",()=>E(`document.getElementById("identifiers").setSelectionRange(0,5);document.execCommand("cut");0`)],["paste",()=>E(`document.execCommand("insertText",false,"AAA-0565\\n");0`)]]) { await box(); await f(); await wait(60); s=await st(); ok("notice after "+n,old(s),s); await click("check-button"); s=await st(); ok("  and gone after a check",current(s),s); }
await box(); await c.send("Input.insertText",{text:"\n"}); await E(`window.changes=0;new MutationObserver(l=>changes+=l.length).observe(document.querySelector("#results [role=status]"),{subtree:true,childList:true,attributes:true,characterData:true});0`); await type("a"); await type("b"); const n=await E("changes"); ok("further typing changes nothing in the announced area",n===0,n);

console.log("== try an example"); await box(); s=await st(); const before=s; c.answerDialogs(false); await click("example-button"); s=await st(); ok("Cancel keeps text, results and notice",c.log.dialogs.length===1&&JSON.stringify({...s,focus:0})===JSON.stringify({...before,focus:0}),[before,s]);
c.answerDialogs(true); await click("example-button"); s=await st(); ok("OK replaces the text and clears results and notice",c.log.dialogs.length===2&&s.text.startsWith("L17110MH")&&!s.results&&!s.notice&&s.items===0,s);
await click("check-button"); s=await st(); ok("checking the example: current results, no leftover notice",current(s)&&s.items===4,s);

console.log("== input errors"); await E(`document.getElementById("identifiers").value="";0`); await click("check-button"); s=await st(); ok("empty: error, no results or notice",/^Enter at least/.test(s.error)&&!s.results&&!s.notice&&s.invalid==="true",s);
await type("A"); s=await st(); ok("error goes when typing starts, without empty results appearing",s.error===null&&s.invalid===null&&!s.results&&!s.notice,s);
await E(`document.getElementById("identifiers").value="x".repeat(50001);0`); await click("check-button"); s=await st(); ok("too long: error, text kept",/50,000/.test(s.error)&&s.text.length===50001,s.error); await key("Backspace","Backspace",8); s=await st(); ok("too long: error goes when corrected",s.error===null,s.error);

console.log("== error while drawing"); await E(`document.getElementById("identifiers").value=${JSON.stringify(cins(50).join("\n"))};0`); await click("check-button"); await box(); await type("\nAAA-0565");
await E(`window.realCreate=document.createElement;let n=0;document.createElement=function(t){if(++n===200)throw new Error("simulated drawing failure");return realCreate.call(document,t)};0`); await click("check-button"); s=await st();
ok("friendly message, nothing half drawn, text kept, button on",/^Something went wrong/.test(s.error)&&!s.results&&s.items===0&&s.text.endsWith("AAA-0565")&&!s.off,s); ok("one console line, no stack trace",c.log.console.length===1&&!/\n|\.js/.test(c.log.console[0]),c.log.console);
await E(`document.createElement=realCreate;0`); await type(" "); s=await st(); ok("message goes when typing, no old results reappear",s.error===null&&!s.results,s); await click("check-button"); s=await st(); ok("next check works",current(s)&&s.items===51,s);

console.log("== final round"); const reset=async t=>{await c.open(1280,800);await box();if(t)await type(t);};
await reset(""); ok("heading and subtitle",await E('document.querySelector("h1").textContent')==="Check your CIN or LLPIN"&&await E('document.querySelector(".intro p").textContent')==="Validate the format of Indian company and LLP identification numbers.");
const strip=await E('document.querySelector(".anatomy").innerText'); ok("strip present; only mention of registration is that it is not shown",/What a CIN tells you/.test(strip)&&/do not show whether the company is registered or active/.test(strip)&&!/verified|official|live/i.test(strip),strip);
await reset("AAA-0565\nbad"); await click("check-button"); s=await st(); ok("checked: Results",current(s),s);
await type("x"); s=await st(); ok("edited: Previous results and notice",old(s),s); await key("Backspace","Backspace",8); s=await st(); ok("typed back exactly: Results, no notice, same list",current(s)&&s.items===2&&s.text==="AAA-0565\nbad",s);
await type(" "); s=await st(); ok("one extra space counts as a change",old(s),s); await E('document.execCommand("undo");0'); await wait(60); s=await st(); ok("undone: Results again",current(s),s);
await type("\nZZZ-9999"); await click("check-button"); s=await st(); ok("new check replaces the results",current(s)&&s.items===3,s); await box(); for(let i=0;i<9;i++)await key("Backspace","Backspace",8); s=await st(); ok("the older text no longer counts as checked",s.text==="AAA-0565\nbad"&&old(s),s);
await type("\nZZZ-9999"); s=await st(); ok("the newly checked text does",current(s),s);
// failed checks
await E('document.getElementById("identifiers").select()'); await key("Delete","Delete",46); s=await st(); ok("emptied box: still Previous results",old(s)&&s.text==="",s); await click("check-button"); s=await st(); ok("failed check: error, no results, no notice, heading reset",/^Enter at least/.test(s.error)&&!s.results&&!s.notice&&s.heading==="Results",s);
await type("AAA"); s=await st(); ok("typing after a failed check: error gone, no notice",s.error===null&&!s.results&&!s.notice&&s.heading==="Results",s); await click("check-button"); s=await st(); ok("then a good check works",current(s)&&s.items===1,s);
await E('window.realCreate=document.createElement;document.createElement=()=>{throw new Error("simulated")};0'); await type("B"); await click("check-button"); await E('document.createElement=realCreate;0'); s=await st(); ok("failure 
=== behave.mjs
import { launch } from "./cdp.mjs";
const c = await launch(); let bad=0;
const ok=(name,cond,info="")=>{ if(!cond) bad++; console.log((cond?"ok   ":"FAIL ")+name+(cond?"":"  -> "+JSON.stringify(info))); };
const E=c.evaluate, set=t=>E(`document.getElementById("identifiers").value=${JSON.stringify(t)};0`);
const press=id=>E(`document.getElementById("${id}").click();(async()=>{const b=document.getElementById("check-button");do await new Promise(r=>setTimeout(r,30));while(b.disabled)})()`);
const state=()=>E(`(()=>{const g=i=>document.getElementById(i);return {hidden:g("results").hidden,err:g("input-error").hidden?null:g("input-error").textContent,sum:g("summary").textContent,items:g("result-list").children.length,prog:g("progress").textContent,more:g("more-button").hidden?null:g("more-button").textContent,all:g("filter-all-text").textContent,att:g("filter-attention-text").textContent,focus:document.activeElement.id||document.activeElement.className,box:g("identifiers").value.length,nothing:!g("nothing-to-show").hidden,over:document.documentElement.scrollWidth-innerWidth}})()`);
const cin=n=>"U74999DL2020PTC"+String(n).padStart(6,"0"), cins=n=>Array.from({length:n},(_,i)=>cin(i));
const check=async t=>{await set(t);await press("check-button");return state();};
const clickAt=async(id,times=1)=>{const p=await E(`(()=>{const e=document.getElementById("${id}");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
  for(let i=1;i<=times;i++){ c.send("Input.dispatchMouseEvent",{type:"mousePressed",x:p[0],y:p[1],button:"left",clickCount:i}); c.send("Input.dispatchMouseEvent",{type:"mouseReleased",x:p[0],y:p[1],button:"left",clickCount:i}); } await E("new Promise(r=>setTimeout(r,800))"); };

await c.open(1280,800);
let s=await state(); ok("before use: no results, no error", s.hidden&&!s.err, s);
s=await check(""); ok("T1 empty", s.err==="Enter at least one CIN or LLPIN, one per line."&&s.hidden&&s.focus==="identifiers", s);
s=await check(" \n\t\n "); ok("T1 only blank lines, text kept", s.err&&s.box===5, s);
s=await check("L17110MH1973PLC019786"); ok("single CIN; error cleared; focus moves to results", !s.err&&!s.hidden&&s.items===1&&s.focus==="results-heading"&&s.sum==="1 entry: 1 with a valid format.", s);
s=await check("AAA-0565"); ok("single LLPIN", s.items===1&&s.prog==="Showing 1 of 1", s);
s=await check("x".repeat(50001)); ok("T57 too long: message, old results removed, all text kept", /50,000/.test(s.err)&&s.hidden&&s.items===0&&s.box===50001, s);
s=await check("x".repeat(50000)); ok("exactly 50,000 accepted, shortened on screen, no overflow", !s.err&&s.items===1&&s.over<=0&&(await E(`document.querySelector(".result-text").textContent.length`))===101, s);

// pagination + filter
const list=cins(250); list[249]="WRONG"; s=await check(list.join("\n"));
ok("T87 first 100 of 250, full summary", s.items===100&&s.prog==="Showing 100 of 250"&&s.more==="Show 100 more"&&s.sum==="250 entries: 249 with a valid format, 1 with an invalid format."&&s.all==="All (250)"&&s.att==="Needs attention (1)", s);
await press("more-button"); s=await state(); ok("200 shown, next is 50, focus on first new", s.items===200&&s.more==="Show 50 more"&&await E(`document.activeElement===document.getElementById("result-list").children[100]`), s);
await press("more-button"); s=await state(); ok("all 250, button gone, focus kept on a result", s.items===250&&s.more===null&&s.prog==="Showing 250 of 250"&&await E(`document.activeElement===document.getElementById("result-list").children[200]`), s);
ok("lines 1-250 in order, once each", await E(`[...document.querySelectorAll(".result-line")].every((e,i)=>e.textContent==="Line "+(i+1))`));
await press("filter-attention"); s=await state(); ok("T88 filter finds line 250, summary unchanged", s.items===1&&s.prog==="Showing 1 of 1"&&s.more===null&&/^250 entries/.test(s.sum)&&await E(`document.querySelector(".result-line").textContent`)==="Line 250", s);
await press("filter-all"); s=await state(); ok("back to all: first 100", s.items===100&&s.more==="Show 100 more", s);
const mixed=Array.from({length:500},(_,i)=>i%2?"bad"+i:cin(i)); s=await check(mixed.join("\n")); await press("filter-attention"); await press("more-button"); s=await state();
ok("paging inside the filter: 200 of 250, only invalid", s.items===200&&s.prog==="Showing 200 of 250"&&s.more==="Show 50 more"&&await E(`!document.querySelector(".result-valid")`), s);
s=await check("AAA-0565"); ok("new check resets the filter to All", s.items===1&&await E(`document.getElementById("filter-all").checked`), s);
await press("filter-attention"); s=await state(); ok("nothing needs attention message", s.nothing&&s.items===0&&s.prog==="", s);

// security
const evil=['<img src=x onerror="window.hacked=1">','<script>window.hacked=1</script>','"><svg onload=window.hacked=1>','javascript:window.hacked=1','AAA-<b>x</b>','ev\u202Eil','AAA–<i>'];
s=await check(evil.join("\n")); await E("new Promise(r=>setTimeout(r,300))");
ok("pasted HTML never runs and creates no elements", !(await E("window.hacked"))&&await E(`!document.querySelector("#results img,#results script,#results svg,#results b,#results i")`));
ok("shown exactly as typed", await E(`JSON.stringify([...document.querySelectorAll(".result-text")].map(e=>e.textContent))`)===JSON.stringify(evil.map(x=>x.replace("\u202E","U+202E"))));
const words=await E(`document.getElementById("results").innerText+document.querySelector(".intro").innerText`);
ok("only registration wording is the disclaimer", (words.match(/regist|verif|\blive\b|genuine/gi)||[]).length===1&&/does not confirm that the company or LLP is registered/.test(words), words.match(/.{20}(regist|verif).{20}/gi));

// unexpected error + recovery
await set("AAA-0565"); await E(`window.realIntl=Intl.DateTimeFormat;Intl.DateTimeFormat=function(){throw new Error("simulated failure")};0`); await press("check-button"); s=await state();
ok("unexpected error: friendly message, text kept, button usable", /^Something went wrong/.test(s.err)&&!/simulated|at |js/.test(s.err)&&s.box===8&&s.hidden&&!(await E(`document.getElementById("check-button").disabled`)), s);
ok("console has no stack trace", c.log.console.length===1&&!/\n|app\.js|at /.test(c.log.console[0]), c.log.console);
await E(`Intl.DateTimeFormat=window.realIntl;0`); await press("check-button"); s=await state(); ok("works again afterwards", !s.err&&s.items===1, s);
// new year on an open page
await set("U74999DL2027PTC123456"); await press("check-button"); const w26=await E(`document.querySelectorAll(".result-warnings li").length`);
await E(`Intl.DateTimeFormat=function(){return{format:()=>"2027"}};0`); await press("check-button"); const w27=await E(`document.querySelectorAll(".result-warnings li").length`); await E(`Intl.DateTimeFormat=window.realIntl;0`);
ok("open page crossing New Year: 2027 warning disappears", w26===1&&w27===0,[w26,w27]);

// double click with real mouse events
await set(cins(2272).join("
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 13:52:15**

The restored `1973` input exposes a small OUT-5 gap, since the page never explains the register's unusable date, and the reply can grow to 78× the request size. Next I'll build the page to show one record per identifier, whether it is waiting or holds its answer.



<details>
<summary>Tool call 449 · Bash: Replace the page's lookup handling with per-identifier tracking, and update the approved T44 wording · 13:52:33</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/edit1.py" <<'E'
# Replaces exact text, once each, and keeps the file's own line endings.
import io, sys
P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"
def edit(name, pairs):
    raw = io.open(P + name, "rb").read().decode("utf-8"); crlf = "\r\n" in raw; text = raw.replace("\r\n", "\n")
    for old, new in pairs:
        assert text.count(old) == 1, (name, text.count(old), old[:70])
        text = text.replace(old, new)
    io.open(P + name, "wb").write((text.replace("\n", "\r\n") if crlf else text).encode("utf-8")); print("edited", name, "CRLF" if crlf else "LF")

edit("public/js/app.js", [
('''const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
''', '''const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
const WAITING = { outcome: "waiting" }; // in place of an answer, while an identifier is being looked up
'''),
('''let registerResults = new Map(); // identifier → what the register lookup gave
let currentLookup = null; // the lookup in progress, if any: { request, identifiers }
let isDrawing = false; // true from pressing Check until the results are on screen
''', '''let isDrawing = false; // true from pressing Check until the results are on screen

// identifier → WAITING, or the answer from the register. It covers everything asked about since the
// page was opened, whatever is in the text box now. Nothing in here is asked about again (UX-4).
const registerResults = new Map();
'''),
('''// The same text is never sent twice at the same time, however often the button is pressed (UX-4).
async function checkOnce() {''', '''// Pressing the button again does nothing until the first press has finished.
async function checkOnce() {'''),
('''// Changed text can be checked straight away. Only the text being looked up has to wait.
function isBusy() {
  return isDrawing || (currentLookup !== null && textBox.value === checkedText);
}

function updateCheckButton() {
  checkButton.disabled = isBusy();
  checkButton.textContent = isBusy() ? "Checking…" : "Check";
}
''', '''// Changed text can be checked straight away. Only text that still waits for the register cannot.
function isBusy() {
  const isWaiting = (entry) => registerResults.get(entry.normalized) === WAITING;
  return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));
}

function updateCheckButton() {
  const busy = isBusy();
  checkButton.disabled = busy;
  checkButton.textContent = busy ? "Checking…" : "Check";
}
'''),
('''  registerResults = new Map([...registerResults].filter(([, { outcome }]) => outcome !== "unavailable"));
''', '''  registerResults.forEach(({ outcome }, identifier) => {
    if (outcome === "unavailable") registerResults.delete(identifier);
  });
'''),
('''function clearResults() {
  cancelLookup();
  setOutdated(false);
  results.hidden = true;
  resultList.replaceChildren();
}
''', '''// Lookups that are still running carry on, and their answers are remembered. With no entries
// left, those answers have nothing to fill in, so they cannot bring old results back.
function clearResults() {
  allEntries = [];
  matchingEntries = [];
  shownCount = 0;
  checkedText = null;
  setOutdated(false);
  results.hidden = true;
  resultList.replaceChildren();
  updateCheckButton();
}
'''),
('''async function startLookup(identifiers) {
  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
  const isAsked = (identifier) => currentLookup?.identifiers.includes(identifier);
  if (needed.length > 0 && needed.every(isAsked)) return; // the lookup in progress will answer these (UX-4)
  cancelLookup();
  if (needed.length === 0) return;

  const lookup = { request: new AbortController(), identifiers: needed };
  currentLookup = lookup;
  const results = await lookUpRegister(needed, lookup.request); // never throws, and never waits for ever
  if (currentLookup !== lookup) return; // a newer check has replaced this one, so ignore the reply
  currentLookup = null;
  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off

  for (const result of results) registerResults.set(result.identifier, result);
  showRegisterSummary();
  // Only the entries already on the page. The others will use registerResults when they are drawn.
  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
    if (entry.lookup === "needed") fillEntry(resultList.children[position], entry);
  });
}

function cancelLookup() {
  currentLookup?.request.abort();
  currentLookup = null;
  updateCheckButton();
}
''', '''// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
// an earlier check is waiting for one and this check will share it. So there is never more than one
// request at a time for an identifier, and two replies can never disagree about it (UX-4).
async function startLookup(identifiers) {
  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
  if (needed.length === 0) return;

  for (const identifier of needed) registerResults.set(identifier, WAITING);
  const answers = await lookUpRegister(needed); // never throws, and never waits for ever
  for (const answer of answers) registerResults.set(answer.identifier, answer);
  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
  showAnswers(needed);
}

// Fills in the entries on the page that were waiting for these answers. There may be none, because
// the user may have checked something else since. Entries drawn later will use registerResults.
function showAnswers(identifiers) {
  const isAnswered = (entry) => identifiers.includes(entry.normalized);
  if (!allEntries.some(isAnswered)) return;

  showRegisterSummary();
  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
    if (isAnswered(entry)) fillEntry(resultList.children[position], entry);
  });
}
'''),
])

edit("public/js/lookup.js", [
('''// "request" is an AbortController, so that the page can cancel the request.
export async function lookUpRegister(identifiers, request) {''', '''// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
// because the backend would finish it anyway and its answers are still useful (UX-4).
export async function lookUpRegister(identifiers, request = new AbortController()) {'''),
])

edit("public/js/results.js", [
('''// result is what the register lookup gave, if there is one.
export function getDetails(entry, result) {''', '''// result is what the register lookup gave, if there is one. Its outcome is "waiting" until the reply.
export function getDetails(entry, result) {'''),
('''  if (!entry.valid) return null;
  if (!result && !isPastLimit(entry, result)) {
    return''', '''  if (!entry.valid) return null;
  if (isWaiting(entry, result)) {
    return'''),
('''function notKnown(code) {''', '''// An entry past the limit can be waiting too, if an earlier check has already asked about it.
function isWaiting(entry, result) {
  return result ? result.outcome === "waiting" : !isPastLimit(entry, result);
}

function notKnown(code) {'''),
('''does not mean the company or LLP does not exist. The copy is not live, and some records are missing."];''',
 '''does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."];'''),
])
E
python -X utf8 "$S/edit1.py"
```

**description:** `Replace the page's lookup handling with per-identifier tracking, and update the approved T44 wording`

</details>

<details>
<summary>Output of tool call 449 · 13:52:36</summary>

```text
edited public/js/app.js LF
edited public/js/lookup.js LF
edited public/js/results.js LF
```

</details>

### Claude · 30 December 2026, 13:52:38 IST

Now the existing tests, unmodified, against the new page code. Only two should fail: the old wording, and the test that expected A to be resent.

<details>
<summary>Tool call 450 · Bash: Run the unmodified page tests against the new page code · 13:52:40</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; time (node --test tests/app.test.js tests/results.test.js tests/lookup.test.js 2>&1 | grep -E "^\s*(✖|not ok)|^ℹ (tests|pass|fail)|AssertionError|expected|actual|^\s+[+-] " | head -60)
```

**description:** `Run the unmodified page tests against the new page code`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 450 · 13:54:49</summary>

```text
✖ a new number added during a lookup is looked up too (86.7075ms)
  ✖ T25: "not found" never says that the company does not exist (1.6006ms)
✖ the register (13.9613ms)
ℹ tests 100
ℹ pass 98
ℹ fail 2
✖ failing tests:
✖ a new number added during a lookup is looked up too (86.7075ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  -   'U74999DL2020PTC000401',
    actual: [ 'U74999DL2020PTC000402' ],
    expected: [ 'U74999DL2020PTC000401', 'U74999DL2020PTC000402' ],
✖ T25: "not found" never says that the company does not exist (1.6006ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  +   'The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing.'
  -   'The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing.'
    actual: [ 'The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing.' ],
    expected: [ 'The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing.' ],

real	0m36.645s
user	0m0.279s
sys	0m0.217s
```

</details>

**Progress note · 13:54:53**

The 36-second delay comes from tests that leave a lookup unanswered, so I'll make them answer every lookup. Next I'm checking Vercel's body limit at its source to decide whether an early refusal is worth it.



<details>
<summary>Tool call 451 · Bash: Check Vercel's documented request size limit, and measure the size of a normal page visit · 13:54:55</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p vercel-limits; for u in "https://vercel.com/docs/functions/limitations.md" "https://vercel.com/docs/functions/limitations"; do curl -s -L -m 30 -o vercel-limits/page.txt -w "%{http_code} %{content_type}\n" "$u"; grep -n -i -E "4\.5 ?MB|payload size|FUNCTION_PAYLOAD_TOO_LARGE|last_updated|last updated" vercel-limits/page.txt | cut -c1-400 | head -12; [ -s vercel-limits/page.txt ] && grep -q -i "4.5" vercel-limits/page.txt && break; done
echo; echo "== size of one normal page visit, for comparison"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public"; wc -c index.html styles.css js/*.js
```

**description:** `Check Vercel's documented request size limit, and measure the size of a normal page visit`

**timeout:** `90000`

</details>

<details>
<summary>Output of tool call 451 · 13:55:15</summary>

```text
200 text/markdown; charset=utf-8
216:Vercel Functions accept request bodies up to **4.5 MB** by default. Request bodies up to **20 MiB** are available in **Public Beta** for the Node.js, Python, and Bun runtimes.
226:When enabled, Routing Middleware receives headers and metadata but cannot access request bodies. Functions and Routing Middleware using the [Edge runtime](/docs/functions/runtimes/edge) keep the **4.5 MB** limit. Switch to the Node.js runtime to use larger bodies.
230:Requests exceeding the applicable limit return [413: `FUNCTION_PAYLOAD_TOO_LARGE`](/docs/errors/function_payload_too_large).
238:Function responses are limited to **4.5 MB**, except for [streamed responses](/docs/functions/streaming-functions). Responses over the limit return [500: `FUNCTION_RESPONSE_PAYLOAD_TOO_LARGE`](/docs/errors/function_response_payload_too_large).

== size of one normal page visit, for comparison
 5095 index.html
10174 styles.css
13502 js/app.js
 1989 js/codes.js
12199 js/identifiers.js
 2970 js/list.js
 1563 js/lookup.js
11535 js/results.js
59027 total
```

</details>

**Progress note · 13:55:23**

Vercel accepts request bodies up to 4.5 MB, so refusing oversized requests early makes sense, with a typical page visit at 59,027 bytes as the benchmark. I'm turning to the backend limits and the OUT-5 fix next.



<details>
<summary>Tool call 452 · Bash: Add the request limits, fix the wrong-date explanation, and check how each date is now treated · 13:55:32</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit2.py"; cat >> "$S/edit2.py" <<'E'
edit("api/lookup.js", [
('''const MAX_REQUEST_LENGTH = 2_000; // 25 CINs need about 600 characters
''', '''// Limits for one request (IN-15). Our page needs far less: 25 CINs are about 600 bytes.
const MAX_REQUEST_BYTES = 2_000;
const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
'''),
('''  const text = await request.text();
  if (text.length > MAX_REQUEST_LENGTH) return refuse(413, "This request is too large.");

  const currentYear = currentYearInIndia();
  const entries = readList(text).map((entry) => checkIdentifier(entry, currentYear));
''', '''  const text = await readText(request);
  if (text === null) {
    return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
  }

  // Explaining what is wrong with an entry takes much more text than the entry itself. Without this
  // limit, a small request with hundreds of bad entries would get a very large reply.
  const list = readList(text);
  if (list.length > MAX_ENTRIES) return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`);

  // An entry longer than 100 characters is not valid either (IN-12), and never stops the others.
  const currentYear = currentYearInIndia();
  const entries = list.map((entry) => checkIdentifier(entry, currentYear));
'''),
('''// Returns the list in the request, or an empty list if there is none.
''', '''// Returns the text of the request, or null if it is too large. Most requests say how large they
// are, so those are refused without reading them.
async function readText(request) {
  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;
  const text = await request.text();
  return Buffer.byteLength(text) > MAX_REQUEST_BYTES ? null : text;
}

// Returns the list in the request, or an empty list if there is none.
'''),
])

edit("src/register.js", [
('''  const listing = readText(found.Listingstatus);
  const date = readText(found.CompanyRegistrationdate_date);
  const dateIsUsable = date !== null && isUsableDate(date, today);
''', '''  const listing = readText(found.Listingstatus);
  const givenDate = found.CompanyRegistrationdate_date;
  const date = readText(givenDate);
  const dateIsUsable = date !== null && isUsableDate(date, today);
'''),
('''    dateIsWrong: date !== null && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
''', '''    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
'''),
('''function readText(value) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}
''', '''function readText(value) {
  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
}

function isBlank(value) {
  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
}
'''),
])
E
python -X utf8 "$S/edit2.py" && git diff --no-index --stat "$S/fix2-backup/api/lookup.js" api/lookup.js; git diff --no-index "$S/fix2-backup/src/register.js" src/register.js; sed -n 14,75p api/lookup.js; cd "$S" && node dates.mjs
```

**description:** `Add the request limits, fix the wrong-date explanation, and check how each date is now treated`

</details>

<details>
<summary>Output of tool call 452 · 13:55:34</summary>

```text
edited api/lookup.js LF
edited src/register.js LF
warning: in the working copy of 'C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix2-backup/api/lookup.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'api/lookup.js', LF will be replaced by CRLF the next time Git touches it
 .../scratchpad/fix2-backup/api => api}/lookup.js   | 26 ++++++++++++++++++----
 1 file changed, 22 insertions(+), 4 deletions(-)
warning: in the working copy of 'C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix2-backup/src/register.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/register.js', LF will be replaced by CRLF the next time Git touches it
diff --git a/C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix2-backup/src/register.js b/src/register.js
index 078ada0..d1b12de 100644
--- a/C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix2-backup/src/register.js
+++ b/src/register.js
@@ -103,7 +103,8 @@ function readReply(reply, identifier, today) {
 // A detail that is blank or cannot be right becomes null.
 function readRecord(found, today) {
   const listing = readText(found.Listingstatus);
-  const date = readText(found.CompanyRegistrationdate_date);
+  const givenDate = found.CompanyRegistrationdate_date;
+  const date = readText(givenDate);
   const dateIsUsable = date !== null && isUsableDate(date, today);
   return {
     name: readText(found.CompanyName),
@@ -111,13 +112,17 @@ function readRecord(found, today) {
     listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
     state: readState(found.CompanyStateCode),
     year: dateIsUsable ? Number(date.slice(0, 4)) : null,
-    dateIsWrong: date !== null && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
+    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
     companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
   };
 }
 
 function readText(value) {
-  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
+  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
+}
+
+function isBlank(value) {
+  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
 }
 
 // The register writes states in lowercase, such as "tamil nadu".
import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
import { MAX_LOOKUPS } from "../public/js/list.js";
import { lookUpAll } from "../src/register.js";

// Limits for one request (IN-15). Our page needs far less: 25 CINs are about 600 bytes.
const MAX_REQUEST_BYTES = 2_000;
const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats

export async function POST(request) {
  // A form on another website cannot send JSON without permission, and we never give it.
  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
    return refuse(415, "Send the request as JSON.");
  }
  const text = await readText(request);
  if (text === null) {
    return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
  }

  // Explaining what is wrong with an entry takes much more text than the entry itself. Without this
  // limit, a small request with hundreds of bad entries would get a very large reply.
  const list = readList(text);
  if (list.length > MAX_ENTRIES) return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`);

  // An entry longer than 100 characters is not valid either (IN-12), and never stops the others.
  const currentYear = currentYearInIndia();
  const entries = list.map((entry) => checkIdentifier(entry, currentYear));
  const valid = entries.filter((entry) => entry.valid);
  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
  if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
    return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
  }

  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
  logProblems(lookups);
  const rejected = entries.filter((entry) => !entry.valid).map(describeRejected);
  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...rejected] });
}

// Returns the text of the request, or null if it is too large. Most requests say how large they
// are, so those are refused without reading them.
async function readText(request) {
  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;
  const text = await request.text();
  return Buffer.byteLength(text) > MAX_REQUEST_BYTES ? null : text;
}

// Returns the list in the request, or an empty list if there is none.
function readList(text) {
  try {
    const list = JSON.parse(text)?.identifiers;
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// "identifier" is exactly what was sent, so that the sender can recognise it.
function describeRejected({ kind, original, errors }) {
  const outcome = kind === "FOREIGN" ? "not_supported" : "invalid"; // a foreign number is not "invalid" (ID-2)
  return { identifier: original, outcome, reason: null, record: null, errors };
}

"9076-01-01"     year: null  dateIsWrong: true
1973             year: null  dateIsWrong: true
"1973"           year: null  dateIsWrong: true
0                year: null  dateIsWrong: true
null             year: null  dateIsWrong: false
""               year: null  dateIsWrong: false
"1973-05-08"     year: 1973  dateIsWrong: false
["1973-05-08"]   year: null  dateIsWrong: true
{}               year: null  dateIsWrong: true
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 13:56:28 IST

`1973` now counts as a wrong date rather than a blank one, and real dates still work. Next, the tests: the six scenarios, the restored inputs, the limits and T44.

<details>
<summary>Tool call 453 · Bash: Add the new tests and run the whole suite · 13:57:11</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit3.py"; cat >> "$S/edit3.py" <<'E'
edit("tests/app.test.js", [
('''import { beforeEach, describe, test } from "node:test";''', '''import { afterEach, beforeEach, describe, test } from "node:test";'''),
('''const settle = () => new Promise((done) => setTimeout(done, 20)); // time for replies and drawing
''', '''// Nothing cancels a lookup, so any that are left would keep Node waiting for their time limit.
afterEach(() => Promise.all(requests.map((request) => request.answer())));

const settle = () => new Promise((done) => setTimeout(done, 20)); // time for replies and drawing
'''),
('''  await requests[0].answer(); // too late: this check has been replaced
''', '''  await requests[0].answer(); // for the older check: remembered, but not shown
'''),
('''  type(`${first}\\n${second}`);
  await press();
  assert.deepEqual(requests.at(-1).identifiers, [first, second]);
  await requests.at(-1).answer();
''', '''  type(`${first}\\n${second}`);
  await press();
  assert.deepEqual(requests.map((request) => request.identifiers), [[first], [second]]);
  for (const request of requests) await request.answer();
'''),
('''describe("the button always comes back", () => {''', '''// A, B and so on are numbers. Each test uses new ones, because the page remembers its answers.
describe("UX-4: a number that is being looked up is never asked about again", () => {
  let next = 1;
  const newNumbers = (count) => Array.from({ length: count }, () => `U74999MH2021PTC${String(next++).padStart(6, "0")}`);
  const ownerOf = (number) => `OWNER OF ${number}`; // a different name for each number, so a mix-up would show
  const answer = (request) => request.answer(Response.json({
    results: request.identifiers.map((number) => ({ ...found(number), record: { ...record, name: ownerOf(number) } })),
  }));
  const check = (...lines) => { type(lines.join("\\n")); return press(); };

  const sent = () => requests.map((request) => request.identifiers);
  const summary = () => elements["register-summary"].textContent;
  // What the user sees: the owner or state of each entry, and the button.
  function page() {
    assert.equal(button.disabled, button.textContent === "Checking…");
    const states = { waiting: /Checking the register…/, failed: /could not be retrieved/, "not checked": /lookup limit reached/ };
    const entries = elements["result-list"].children.map(({ textContent }) => textContent.match(/OWNER OF \\w{21}/)?.[0]
      ?? Object.keys(states).find((state) => states[state].test(textContent)));
    return [entries, button.textContent];
  }

  test("1. A, then B, then A again while A is running", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await check(a);
    assert.deepEqual(sent(), [[a], [b]]);
    assert.deepEqual(page(), [["waiting"], "Checking…"]);

    await answer(requests[1]); // B is no longer on the page
    assert.deepEqual(page(), [["waiting"], "Checking…"]);
    await answer(requests[0]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
  });

  test("2. A, then an empty box, then A again", async () => {
    const [a] = newNumbers(1);
    await check(a);
    await check("");
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
    await check(a);
    assert.deepEqual(sent(), [[a]]);
    assert.deepEqual(page(), [["waiting"], "Checking…"]);
    await answer(requests[0]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
  });

  test("2. the same, when the answer arrives while the box is empty", async () => {
    const [a] = newNumbers(1);
    await check(a);
    await check("");
    await answer(requests[0]);
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]); // old results do not come back
    await check(a);
    assert.deepEqual(sent(), [[a]]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]); // remembered, so shown at once
  });

  test("3. A, then A and B: only B is asked about, and each answer reaches its own entry", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(a, b);
    assert.deepEqual(sent(), [[a], [b]]);
    assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);

    await answer(requests[0]);
    assert.deepEqual(page(), [[ownerOf(a), "waiting"], "Checking…"]);
    assert.equal(summary(), "Checking the register for 1 entry…");
    await answer(requests[1]);
    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
    assert.equal(summary(), "Register: 2 found.");
  });

  test("4. A, then B, and B finishes first", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await answer(requests[1]);
    assert.deepEqual(page(), [[ownerOf(b)], "Check"]);
    await answer(requests[0]); // late, so it must not change what is shown
    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);

    await check(a);
    assert.deepEqual(sent(), [[a], [b]]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
  });

  test("5. A, then B, and A fails: B is not affected, and A can be tried again", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await requests[0].fail();
    assert.deepEqual(page(), [["waiting"], "Checking…"]);
    await answer(requests[1]);
    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);

    await check(a, b);
    assert.deepEqual(sent(), [[a], [b], [a]]);
    await answer(requests[2]);
    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
  });

  test("5. A fails after the user has come back to it", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await check(a);
    await requests[0].fail();
    assert.deepEqual(page(), [["failed"], "Check"]);
    await press();
    assert.deepEqual(sent(), [[a], [b], [a]]);
  });

  test("6. the same numbers after the lookup has finished: nothing is asked again", async () => {
    const [a, b, c] = newNumbers(3);
    await check(a, b);
    await answer(requests[0]);
    await press();
    await check(b, a);
    assert.deepEqual(sent(), [[a, b]]);
    assert.deepEqual(page(), [[ownerOf(b), ownerOf(a)], "Check"]);
    await check(a, b, c);
    assert.deepEqual(sent(), [[a, b], [c]]); // a new number is still looked up
  });

  test("IN-11: each check still covers at most 25 numbers, including those that are running", async () => {
    const numbers = newNumbers(60);
    await check(...numbers.slice(0, 25));
    await check(...numbers.slice(20)); // 40 numbers. The first 5 are running, so 20 are new
    assert.deepEqual(sent(), [numbers.slice(0, 25), numbers.slice(25, 45)]);
    for (const request of requests) await answer(request);
    assert.deepEqual(page(), [[...numbers.slice(20, 45).map(ownerOf), ...Array(15).fill("not checked")], "Check"]);
  });

  test("a number past the limit of 25 shows the lookup that an earlier check started", async () => {
    const [early, ...others] = newNumbers(26);
    await check(early);
    await check(...others, early);
    assert.deepEqual(sent(), [[early], others]);
    assert.equal(page()[0][25], "waiting"); // not "not checked", because we are asking
    await answer(requests[0]);
    assert.equal(page()[0][25], ownerOf(early));
  });

  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {
    const [a] = newNumbers(1);
    await check(a);
    elements["example-button"].listeners.click();
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
    await answer(requests[0]);
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
  });
});

describe("the button always comes back", () => {'''),
])

edit("tests/register.test.js", [
('''"2020-13-01", "0000-00-00", "08/05/1973", "unknown"], year: null, isWrong: true },''',
 '''"2020-13-01", "0000-00-00", "08/05/1973", "unknown", "1973", 1973], year: null, isWrong: true },'''),
('''dates: ["2026-12-31", "2027-01-01", "9999-12-31"], year: null, isWrong: true },''',
 '''dates: ["2026-12-31", "2027-01-01", "9076-01-01", "9999-12-31"], year: null, isWrong: true },'''),
])

edit("tests/results.test.js", [
('''import assert from "node:assert/strict";
''', '''import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
'''),
('''This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."]);''',
 '''This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."]);'''),
('''      assert.deepEqual([value, source, note], ["Not available", null, "The register's date is not usable."]);
    });
''', '''      assert.deepEqual([value, source, note], ["Not available", null, "The register's date is not usable."]);
    });

    test("nothing about an LLP says that a detail comes from a CIN", () => {
      for (const result of [undefined, foundLlp(), foundLlp(wrongDate), foundLlp({ year: null }), notFound, failed]) {
        assert.doesNotMatch(JSON.stringify([getDetails(checkOne(LLPIN), result), registerOf(LLPIN, result)]), /\\bCIN\\b/);
      }
    });
'''),
('''    assert.match(registerOf(CIN, failed).messages[0], /^The format is valid, but registration information could not be retrieved right now\\./);
    assert.match(registerOf(CIN, rateLimited).messages[0], /could not be retrieved right now, because .* too many requests\\./);
''', '''    assert.deepEqual(registerOf(CIN, failed).messages, ["The format is valid, but registration information could not be retrieved right now. Try again in a few minutes."]);
    assert.deepEqual(registerOf(CIN, rateLimited).messages, ["The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes."]);
'''),
('''  test("shows which entries are waiting, and which are past the limit", () => {''', '''  test("T44 and DATA-3: nothing calls the data live, or says that a company or LLP does not exist", async () => {
    const page = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
    const results = [undefined, { outcome: "waiting" }, found(), found({ name: null, year: null, dateIsWrong: true }), foundLlp(), notFound, failed, rateLimited];
    const words = [CIN, LLPIN, "L27106CT1999PLC013756"].flatMap((line) => (
      results.map((result) => JSON.stringify([registerOf(line, result), getDetails(checkOne(line), result)]))));

    for (const text of [page, ...words]) {
      assert.doesNotMatch(text, /\\blive\\b|real-time|\\bcurrent\\b|up to date/i);
      const rest = text.replace(/does not mean (that )?(a|the) company or LLP does not exist/g, "");
      assert.doesNotMatch(rest, /exist/i);
    }
  });

  test("ST-1: an entry past the limit is waiting too, if an earlier check has asked about it", () => {
    for (const line of [CIN, LLPIN]) assert.equal(getRegister(pastLimit(line), { outcome: "waiting" }).state, "waiting");
    assert.equal(summarizeRegister(check(CIN), new Map([[CIN, { outcome: "waiting" }]])), "Checking the register for 1 entry…");
  });

  test("shows which entries are waiting, and which are past the limit", () => {'''),
])

edit("tests/lookup-api.test.js", [
('''test("extra fields in the request change nothing", async () => {''', '''describe("IN-15: limits on one request", () => {
  const TOO_LARGE = { status: 413, body: { error: "This request is too large. The limit is 2,000 bytes." } };
  const TOO_MANY = { status: 400, body: { error: "Send at most 50 entries at a time." } };
  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces

  test("2,000 bytes are accepted, and 2,001 are not", async () => {
    assert.deepEqual(await sendText(ofSize(2_001)), TOO_LARGE);
    assert.deepEqual(requested, []);
    assert.equal((await sendText(ofSize(2_000))).status, 200);
    assert.deepEqual(requested, [CIN]);
  });

  test("an enormous request gets the same short reply", async () => {
    assert.deepEqual(await sendText(ofSize(4_000_000)), TOO_LARGE);
    assert.deepEqual(await send(Array(100_000).fill(CIN)), TOO_LARGE);
    assert.deepEqual(requested, []);
  });

  test("the size is counted in bytes, not characters", async () => {
    const withRupees = (count) => JSON.stringify({ identifiers: [CIN], note: "₹".repeat(count) }); // ₹ takes 3 bytes
    assert.equal((await sendText(withRupees(600))).status, 200);
    assert.deepEqual(await sendText(withRupees(700)), TOO_LARGE);
  });

  test("a request that says it is too large is refused without reading it", async () => {
    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
    assert.equal((await backend.POST(request)).status, 413);
    assert.equal(request.bodyUsed, false);
  });

  test("50 entries are accepted, and 51 are not, even if some are valid", async () => {
    assert.equal((await send(Array(50).fill(1))).body.results.length, 50);
    assert.deepEqual(await send([CIN, ...Array(50).fill(1)]), TOO_MANY);
    assert.deepEqual(await send(Array(51).fill(CIN)), TOO_MANY); // repeats count as entries too
    assert.deepEqual(requested, []);
  });

  test("a small request can no longer cause a very large reply", async () => {
    const manyTiny = await send(Array(900).fill(1)); // once gave a reply of 141,313 characters
    assert.deepEqual(manyTiny, TOO_MANY);
    assert.ok(sizeOf(manyTiny) < 100);

    // The longest explanation one entry can get: every part is wrong, with every hint.
    const largest = await send(Array(50).fill('"OI""1"OI""1"1OI""""O'));
    assert.equal(largest.status, 200);
    assert.equal(largest.body.results[0].errors.length, 7);
    assert.ok(sizeOf(largest) < 60_000, `${sizeOf(largest)} bytes`); // about the size of the page itself
  });

  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
    const { status, body } = await send([CIN, "x".repeat(100), "x".repeat(101), "x".repeat(1_500), LLPIN]);
    assert.equal(status, 200);
    assert.deepEqual(requested, [CIN, LLPIN]);
    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "found", "invalid", "invalid", "invalid"]);
    const codes = body.results.slice(2).map(({ errors }) => errors.map((error) => error.code));
    assert.deepEqual(codes, [["NOT_RECOGNISED"], ["TOO_LONG"], ["TOO_LONG"]]);
  });

  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
    const mistakes = Array.from({ length: 25 }, (_, index) => `WRONG ${index}`);
    const { status, body } = await send(cins(25).flatMap((cin, index) => [mistakes[index], cin]));
    const identifiers = (wanted) => body.results.filter(({ outcome }) => outcome === wanted).map(({ identifier }) => identifier);
    assert.equal(status, 200);
    assert.equal(requested.length, 25);
    assert.deepEqual(identifiers("found"), cins(25));
    assert.deepEqual(identifiers("invalid"), mistakes);
  });

  test("a refusal never repeats or logs what was sent", async () => {
    for (const body of [JSON.stringify({ identifiers: ["SECRET TEXT", ...Array(50).fill(CIN)] }), '{"identifiers":["SECRET TEXT"]}'.padEnd(2_001)]) {
      assert.doesNotMatch(JSON.stringify(await sendText(body)), /SECRET|L17110/);
      assert.deepEqual(logs, []);
    }
  });
});

test("extra fields in the request change nothing", async () => {'''),
])
E
python -X utf8 "$S/edit3.py" && time (npm test 2>&1 | grep -E "^\s*(✖|not ok)|^ℹ|AssertionError|Error:|expected|actual|^\s+[+-] " | head -80)
```

**description:** `Add the new tests and run the whole suite`

**timeout:** `300000`

</details>

<details>
<summary>Output of tool call 453 · 13:57:26</summary>

```text
edited tests/app.test.js LF
edited tests/register.test.js LF
edited tests/results.test.js LF
edited tests/lookup-api.test.js LF
ℹ tests 385
ℹ suites 57
ℹ pass 384
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 4397.7298

real	0m5.414s
user	0m0.151s
sys	0m0.167s
```

</details>

**Progress note · 13:57:41**

All 385 tests pass now, 384 run and 1 skipped, in 5 seconds. Since I wrote the new tests myself, I'm also checking them against the old code and the old tests against the new code.



<details>
<summary>Tool call 454 · Bash: Run old tests on new code and new tests on old code, and list anything removed from the tests · 13:57:45</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$S"
mk(){ rm -rf "$1"; mkdir -p "$1"; cp "$P/package.json" "$1/"; for d in public src api scripts; do cp -r "$2/$d" "$1/"; done; cp -r "$3/tests" "$1/"; }
show(){ (cd "$1"; node --test 2>&1 | grep -E "^\s*✖|^ℹ (tests|pass|fail|skipped)" | sed '/failing tests/,$d' ; ); }
mk cross1 "$P" fix2-backup; mk cross2 fix2-backup "$P"
echo "=== PREVIOUS tests on the NEW code"; show cross1
echo; echo "=== NEW tests on the PREVIOUS code"; show cross2
echo; echo "=== tests that existed before and are gone now (by name)"
names(){ grep -ohE "^\s*(test|describe)\((\"([^\"\\\\]|\\\\.)*\"|\`[^\`]*\`|name)" "$1"/tests/*.js | sed -E 's/^\s+//' | sort; }
names fix2-backup > names.old; names "$P" > names.new; comm -23 names.old names.new; echo "(end of list)"
echo; echo "=== every line removed from an existing test file"; for f in app register results lookup-api lookup dev-server identifiers list; do diff "fix2-backup/tests/$f.test.js" "$P/tests/$f.test.js" | grep '^<' | sed "s/^/$f: /"; done
```

**description:** `Run old tests on new code and new tests on old code, and list anything removed from the tests`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 454 · 13:58:37</summary>

```text
=== PREVIOUS tests on the NEW code
✖ a new number added during a lookup is looked up too (78.3747ms)
  ✖ T25: "not found" never says that the company does not exist (1.9812ms)
✖ the register (22.5951ms)
ℹ tests 362
ℹ pass 359
ℹ fail 2
ℹ skipped 1

=== NEW tests on the PREVIOUS code
  ✖ 1. A, then B, then A again while A is running (149.0796ms)
  ✖ 2. A, then an empty box, then A again (165.3535ms)
  ✖ 2. the same, when the answer arrives while the box is empty (196.4431ms)
  ✖ 3. A, then A and B: only B is asked about, and each answer reaches its own entry (120.2552ms)
  ✖ 4. A, then B, and B finishes first (233.0079ms)
  ✖ 5. A fails after the user has come back to it (196.6416ms)
  ✖ IN-11: each check still covers at most 25 numbers, including those that are running (132.3316ms)
  ✖ a number past the limit of 25 shows the lookup that an earlier check started (117.0113ms)
✖ UX-4: a number that is being looked up is never asked about again (1923.4478ms)
✖ a new number added during a lookup is looked up too (133.887ms)
  ✖ 2,000 bytes are accepted, and 2,001 are not (3.759ms)
  ✖ an enormous request gets the same short reply (15.9455ms)
  ✖ the size is counted in bytes, not characters (11.833ms)
  ✖ a request that says it is too large is refused without reading it (2.5159ms)
  ✖ 50 entries are accepted, and 51 are not, even if some are valid (12.0441ms)
  ✖ a small request can no longer cause a very large reply (1329.4404ms)
  ✖ a refusal never repeats or logs what was sent (3.1854ms)
✖ IN-15: limits on one request (1391.4097ms)
    ✖ not a real date (12.303ms)
  ✖ OUT-5: registration dates (63.108ms)
✖ a record is found (149.4406ms)
  ✖ T25: "not found" never says that the company does not exist (2.6995ms)
  ✖ T44 and DATA-3: nothing calls the data live, or says that a company or LLP does not exist (48.0428ms)
  ✖ ST-1: an entry past the limit is waiting too, if an earlier check has asked about it (0.8396ms)
✖ the register (83.8086ms)
ℹ tests 385
ℹ pass 364
ℹ fail 20
ℹ skipped 1

=== tests that existed before and are gone now (by name)
(end of list)

=== every line removed from an existing test file
app: < import { beforeEach, describe, test } from "node:test";
app: <   await requests[0].answer(); // too late: this check has been replaced
app: <   assert.deepEqual(requests.at(-1).identifiers, [first, second]);
app: <   await requests.at(-1).answer();
register: <       "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown"], year: null, isWrong: true },
register: <       "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9999-12-31"], year: null, isWrong: true },
results: <     assert.deepEqual(messages, ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."]);
results: <     assert.match(registerOf(CIN, failed).messages[0], /^The format is valid, but registration information could not be retrieved right now\./);
results: <     assert.match(registerOf(CIN, rateLimited).messages[0], /could not be retrieved right now, because .* too many requests\./);
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 13:58:52**

No test was removed, and 20 of the new tests fail on the old code, so they catch the bugs. I'm also running thousands of random sequences against a model of the expected page, since six hand-written ones can miss odd orderings.



<details>
<summary>Tool call 455 · Bash: Compare the page with an independent model over thousands of random click, edit and reply orders · 13:59:15</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat > random-ux4.mjs <<'E'
// Random use of the real app.js on a pretend page. After every step, the page is compared with a separate model.
// usage: node random-ux4.mjs <folder with public/> <sequences> <first seed>
import assert from "node:assert/strict"; import { pathToFileURL } from "node:url"; import { resolve } from "node:path";
const [folder, sequences, firstSeed = 1] = process.argv.slice(2), base = pathToFileURL(resolve(folder) + "/public/js/").href;
const realTimeout = globalThis.setTimeout; let lastTimer; // the 35-second limit is triggered by hand
globalThis.setTimeout = (run, ms, ...rest) => (ms === 35_000 ? ((lastTimer = run), 0) : ms ? realTimeout(run, ms, ...rest) : setImmediate(run, ...rest));
class El { constructor(tag = "") { Object.assign(this, { tag, className: "", value: "", hidden: false, disabled: false, checked: false, listeners: {}, children: [], own: "" }); }
  get textContent() { return this.own + this.children.map((c) => c.textContent ?? c).join(""); } set textContent(t) { this.own = t; this.children = []; }
  append(...i) { this.children.push(...i.flatMap((x) => (x.tag === "fragment" ? x.children : [x]))); } replaceChildren(...i) { this.own = ""; this.children = []; this.append(...i); }
  querySelector() { return null; } addEventListener(t, l) { this.listeners[t] = l; } setAttribute() {} removeAttribute() {} focus() {} scrollIntoView() {} }
const el = {}; globalThis.document = { getElementById: (id) => (el[id] ??= new El()), createElement: (t) => new El(t), createDocumentFragment: () => new El("fragment") };
globalThis.window = { confirm: () => true }; globalThis.requestAnimationFrame = (d) => setImmediate(d);
const problems = []; console.error = (...m) => problems.push(m.join(" "));
let pending = [], sentNow = [];
globalThis.fetch = (_, { body, signal }) => new Promise((ok, no) => { const ids = JSON.parse(body).identifiers; signal.addEventListener("abort", () => no(signal.reason)); const r = { ids, ok, no, timeUp: lastTimer }; pending.push(r); sentNow.push(ids); });
await import(base + "app.js"); const { checkList } = await import(base + "list.js");
const settle = async () => { for (let i = 0; i < 12; i++) await new Promise(setImmediate); };
const rec = (id) => ({ name: `OWNER OF ${id}`, status: "Active", listing: "Unlisted", state: "Delhi", year: 2020, dateIsWrong: false, companyClass: "Private" });
let steps = 0, checks = 0, late = 0, shared = 0;
for (let seed = Number(firstSeed); seed < Number(firstSeed) + Number(sequences); seed++) {
  let x = seed * 2654435761 % 4294967296; const rnd = () => ((x = (x * 1664525 + 1013904223) % 4294967296) / 4294967296), pick = (a) => a[Math.floor(rnd() * a.length)];
  const pool = Array.from({ length: seed % 5 === 0 ? 70 : 6 }, (_, i) => `U${String(seed % 100000).padStart(5, "0")}DL2020PTC${String(i).padStart(6, "0")}`);
  // The model: written from the requirements, not from app.js.
  const known = new Map(), running = new Map(); let shown = null, onlyBad = false;
  const answerOf = (id) => (running.has(id) ? "waiting" : known.get(id));
  const compare = (what) => { const ctx = `seed ${seed}, after ${what}`; checks++;
    const list = shown?.entries ?? []; const visible = list.filter((e) => !onlyBad || !e.valid || e.warnings.length).slice(0, 100);
    assert.equal(el.results.hidden, shown === null, ctx);
    const page = el["result-list"].children.slice(0, 100).map(({ textContent: t }) => t.match(/OWNER OF \w{21}/)?.[0] ?? (/Checking the register…/.test(t) ? "waiting" : /could not be retrieved/.test(t) ? "failed" : /is not in the register copy/.test(t) ? "missing" : /lookup limit reached/.test(t) ? "not checked" : "nothing"));
    assert.deepEqual(page, visible.map((e) => (!e.valid ? "nothing" : answerOf(e.normalized) ?? "not checked")), ctx);
    const waits = shown !== null && el.identifiers.value === shown.text && list.some((e) => answerOf(e.normalized) === "waiting");
    assert.deepEqual([el["check-button"].disabled, el["check-button"].textContent], [waits, waits ? "Checking…" : "Check"], ctx);
    if (shown && !waits && el.identifiers.value === shown.text) assert.doesNotMatch(el["register-summary"].textContent, /^Checking/, ctx);
    const all = pending.flatMap((r) => r.ids); assert.equal(new Set(all).size, all.length, ctx + ": an identifier is in two running requests"); };
  const type = (t) => { el.identifiers.value = t; el.identifiers.listeners.input(); };
  const end = async (r, how) => { pending = pending.filter((o) => o !== r); if (!shown?.entries.some((e) => r.ids.includes(e.normalized))) late++;
    const value = (id) => (how === "ok" ? `OWNER OF ${id}` : how === "missing" ? "missing" : "failed"); for (const id of r.ids) { running.delete(id); known.set(id, value(id)); }
    if (how === "ok") r.ok(Response.json({ results: r.ids.map((id) => ({ identifier: id, outcome: "found", reason: null, record: rec(id) })) })); else if (how === "missing") r.ok(Response.json({ results: r.ids.map((id) => ({ identifier: id, outcome: "not_found", reason: null, record: null })) }));
    else if (how === "part") { known.set(r.ids[0], `OWNER OF ${r.ids[0]}`); r.ok(Response.json({ results: [{ identifier: r.ids[0], outcome: "found", reason: null, record: rec(r.ids[0]) }] })); }
    else if (how === "crash") r.ok(new Response("", { status: 500 })); else if (how === "time") r.timeUp(); else r.no(new TypeError("Failed to fetch")); await settle(); };
  for (let s = 0; s < 30; s++, steps++) { const op = rnd(); sentNow = [];
    if (op < 0.3) { const n = Math.floor(rnd() * (pool.length > 6 ? 45 : 5)); const lines = Array.from({ length: n }, () => (rnd() < 0.1 ? "WRONG" : rnd() < 0.1 ? "" : rnd() < 0.1 ? ` ${pick(pool).toLowerCase()} ` : pick(pool))); type(rnd() < 0.15 && shown ? shown.text : lines.join("\n")); compare("typing"); }
    else if (op < 0.62) { const text = el.identifiers.value, off = el["check-button"].disabled; for (let k = 0; k < 1 + Math.floor(rnd() * 3); k++) if (!el["check-button"].disabled) el["check-button"].listeners.click(); await settle();
      if (off) { assert.deepEqual(sentNow, []); continue; }
      const { error, entries, identifiersToLookUp } = checkList(text, 2026);
      if (error) { shown = null; assert.deepEqual(sentNow, [], `seed ${seed}`); }
      else { for (const [id, v] of known) if (v === "failed") known.delete(id); const need = identifiersToLookUp.filter((id) => !known.has(id) && !running.has(id)); shared += identifiersToLookUp.filter((id) => running.has(id)).length;
        assert.deepEqual(sentNow, need.length ? [need] : [], `seed ${seed}: sent`); assert.ok(need.length <= 25); for (const id of need) running.set(id, true); shown = { text, entries }; onlyBad = false; }
      compare("pressing Check"); }
    else if (op < 0.92) { if (pending.length) { const how = pick(["ok", "ok", "ok", "missing", "part", "crash", "time", "fail"]); await end(pick(pending), how); compare("a reply: " + how); } }
    else if (op < 0.96) { if (shown) { onlyBad = !onlyBad; el["filter-attention"].checked = onlyBad; el["filter-attention"].listeners.change(); compare("the filter"); } }
    else { el["example-button"].listeners.click(); shown = null; type(""); compare("the example, then clearing"); } }
  while (pending.length) await end(pending[0], "ok"); compare("everything has finished"); assert.equal(el["check-button"].textContent, "Check");
}
assert.deepEqual(problems, []);
console.log(`${sequences} sequences, ${steps} steps, ${checks} comparisons: all agree. ${shared} numbers shared a running lookup, ${late} replies arrived for text no longer shown. 0 console errors.`);
E
echo "== new code"; time node random-ux4.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 6000 1
echo "== previous code, to show that this check can fail"; node random-ux4.mjs fix2-backup 200 1 2>&1 | grep -E "AssertionError|seed|Error" | head -4
```

**description:** `Compare the page with an independent model over thousands of random click, edit and reply orders`

**timeout:** `500000`

</details>

<details>
<summary>Output of tool call 455 · 13:59:36</summary>

```text
== new code
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

AssertionError [ERR_ASSERTION]: seed 1, after typing

false !== true

    at compare (file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/random-ux4.mjs:28:12)
    at file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/random-ux4.mjs:42:292 {
  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: false,
  expected: true,
  operator: 'strictEqual',
  diff: 'simple'
}

Node.js v24.16.0

real	0m0.108s
user	0m0.000s
sys	0m0.016s
== previous code, to show that this check can fail
AssertionError [ERR_ASSERTION]: seed 1, after typing
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 13:59:39 IST

That's a mistake in my harness, not the app: my pretend page starts with the results visible, while the real page starts with them hidden. Fixing that.

<details>
<summary>Tool call 456 · Bash: Rerun the random comparison with the corrected pretend page · 13:59:42</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; python -X utf8 - <<'E'
p="random-ux4.mjs"; s=open(p,encoding="utf-8").read()
s=s.replace('await import(base + "app.js");','document.getElementById("results").hidden = true; await import(base + "app.js");',1)
s=s.replace('  for (let s = 0; s < 30; s++, steps++) {','  type(""); el["check-button"].listeners.click(); await settle(); compare("starting with an empty box");\n  for (let s = 0; s < 30; s++, steps++) {',1)
open(p,"w",encoding="utf-8").write(s)
E
echo "== new code"; time node random-ux4.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 6000 1 2>&1 | tail -25
echo "== previous code, to show that this check can fail"; node random-ux4.mjs fix2-backup 200 1 2>&1 | grep -E "AssertionError|agree" | head -4
```

**description:** `Rerun the random comparison with the corrected pretend page`

**timeout:** `500000`

</details>

<details>
<summary>Output of tool call 456 · 13:59:53</summary>

```text
== new code
    'OWNER OF U00005DL2020PTC000003',
    'OWNER OF U00005DL2020PTC000065',
    'OWNER OF U00005DL2020PTC000057',
    'OWNER OF U00005DL2020PTC000038',
    'OWNER OF U00005DL2020PTC000050',
    'OWNER OF U00005DL2020PTC000046',
    'nothing',
    'OWNER OF U00005DL2020PTC000049',
    'nothing',
    'OWNER OF U00005DL2020PTC000046',
    'OWNER OF U00005DL2020PTC000006',
    'OWNER OF U00005DL2020PTC000004',
    'OWNER OF U00005DL2020PTC000041',
    'OWNER OF U00005DL2020PTC000060',
    'OWNER OF U00005DL2020PTC000069',
    'OWNER OF U00005DL2020PTC000059',
    'nothing',
    'OWNER OF U00005DL2020PTC000012',
    'OWNER OF U00005DL2020PTC000026'
  ],
  operator: 'deepStrictEqual',
  diff: 'simple'
}

Node.js v24.16.0

real	0m0.232s
user	0m0.030s
sys	0m0.000s
== previous code, to show that this check can fail
AssertionError [ERR_ASSERTION]: seed 2: sent
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 13:59:55 IST

The comparison disagrees for one of the longer lists. I need to see exactly where, because this could be a real bug.

<details>
<summary>Tool call 457 · Bash: Show where the page and the model disagree · 13:59:57</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; node random-ux4.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 1 5 2>&1 | grep -nE "seed|^\+ |^- |^\s+[+-]  |waiting|not checked|failed|missing" | head -20
```

**description:** `Show where the page and the model disagree`

</details>

<details>
<summary>Output of tool call 457 · 14:00:44</summary>

```text
5:AssertionError [ERR_ASSERTION]: seed 5, after pressing Check
6:+ actual - expected
9:-   'OWNER OF U00005DL2020PTC000034',
10:-   'OWNER OF U00005DL2020PTC000009',
11:-   'OWNER OF U00005DL2020PTC000057',
12:-   'OWNER OF U00005DL2020PTC000014',
13:-   'OWNER OF U00005DL2020PTC000026',
14:-   'OWNER OF U00005DL2020PTC000015',
15:-   'OWNER OF U00005DL2020PTC000001',
17:-   'OWNER OF U00005DL2020PTC000052',
18:-   'OWNER OF U00005DL2020PTC000000',
19:-   'OWNER OF U00005DL2020PTC000033',
20:-   'OWNER OF U00005DL2020PTC000060',
21:-   'OWNER OF U00005DL2020PTC000003',
22:-   'OWNER OF U00005DL2020PTC000065',
23:-   'OWNER OF U00005DL2020PTC000057',
24:-   'OWNER OF U00005DL2020PTC000038',
25:-   'OWNER OF U00005DL2020PTC000050',
26:-   'OWNER OF U00005DL2020PTC000046',
28:-   'OWNER OF U00005DL2020PTC000049',
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 14:00:49 IST

Again my pretend page: in a real browser, "All" and "Needs attention" are linked radio buttons, so choosing one turns the other off. Mine were separate. I'll link them as a browser does.

<details>
<summary>Tool call 458 · Bash: Rerun the random comparison with linked filter buttons · 14:00:51</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; python -X utf8 - <<'E'
p="random-ux4.mjs"; s=open(p,encoding="utf-8").read()
s=s.replace('document.getElementById("results").hidden = true; await import','document.getElementById("results").hidden = true; Object.defineProperty(document.getElementById("filter-all"), "checked", { set(on) { if (on) document.getElementById("filter-attention").checked = false; } }); await import',1)
open(p,"w",encoding="utf-8").write(s)
E
echo "== new code"; time node random-ux4.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 6000 1 2>&1 | grep -E "agree|seed|Error|^\+ |^- " | head -20
echo "== previous code, to show that this check can fail"; for s in 1 2 3 4; do node random-ux4.mjs fix2-backup 1 $s 2>&1 | grep -E "AssertionError|agree" | head -1; done
```

**description:** `Rerun the random comparison with linked filter buttons`

**timeout:** `560000`

</details>

<details>
<summary>Output of tool call 458 · 14:01:44</summary>

```text
== new code
6000 sequences, 180000 steps, 139724 comparisons: all agree. 5666 numbers shared a running lookup, 3571 replies arrived for text no longer shown. 0 console errors.

real	0m41.318s
user	0m0.186s
sys	0m0.124s
== previous code, to show that this check can fail
1 sequences, 30 steps, 24 comparisons: all agree. 1 numbers shared a running lookup, 0 replies arrived for text no longer shown. 0 console errors.
AssertionError [ERR_ASSERTION]: seed 2: sent
1 sequences, 30 steps, 19 comparisons: all agree. 0 numbers shared a running lookup, 0 replies arrived for text no longer shown. 0 console errors.
1 sequences, 30 steps, 17 comparisons: all agree. 0 numbers shared a running lookup, 0 replies arrived for text no longer shown. 0 console errors.
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:01:55**

All 6,000 sequences now agree with the reference, and the old code fails the same check. Next I'll make deliberate mistakes in temporary copies to see whether the project's tests catch them.



<details>
<summary>Tool call 459 · Bash: Make 45 deliberate mistakes in temporary copies and see which ones the tests catch · 14:02:14</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat > mut4.mjs <<'E'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { spawnSync } from "node:child_process";
const P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", M = "mut4dir/";
const A = "public/js/app.js", R = "public/js/results.js", L = "api/lookup.js", G = "src/register.js", K = "public/js/lookup.js";
const list = [
 [A, "sends an empty request", "  if (needed.length === 0) return;\n", ""],
 [A, "running numbers are not marked", "  for (const identifier of needed) registerResults.set(identifier, WAITING);\n", ""],
 [A, "asks about everything again", "identifiers.filter((identifier) => !registerResults.has(identifier))", "[...identifiers]"],
 [A, "failed lookups are never forgotten", 'if (outcome === "unavailable") registerResults.delete(identifier);', ""],
 [A, "a check forgets everything", 'if (outcome === "unavailable") registerResults.delete(identifier);', "registerResults.delete(identifier);"],
 [A, "a check forgets running lookups", 'if (outcome === "unavailable") registerResults', 'if (outcome === "unavailable" || outcome === "waiting") registerResults'],
 [A, "clearing keeps the old entries", "  allEntries = [];\n  matchingEntries", "  matchingEntries"],
 [A, "clearing keeps the filtered entries", "  matchingEntries = [];\n  shownCount = 0;\n  checkedText", "  checkedText"],
 [A, "clearing keeps the checked text", "  shownCount = 0;\n  checkedText = null;\n", "  shownCount = 0;\n"],
 [A, "clearing does not update the button", "  resultList.replaceChildren();\n  updateCheckButton();\n", "  resultList.replaceChildren();\n"],
 [A, "a reply does not update the button", "  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off\n", ""],
 [A, "the button is updated after drawing", "  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off\n  showAnswers(needed);", "  showAnswers(needed);\n  updateCheckButton();"],
 [A, "answers fill every entry", "const isAnswered = (entry) => identifiers.includes(entry.normalized);", "const isAnswered = () => true;"],
 [A, "answers skip entries past the limit", "if (isAnswered(entry)) fillEntry", 'if (isAnswered(entry) && entry.lookup === "needed") fillEntry'],
 [A, "late replies rewrite the summary", "  if (!allEntries.some(isAnswered)) return;\n", ""],
 [A, "the summary is not updated", "  if (!allEntries.some(isAnswered)) return;\n\n  showRegisterSummary();", "  if (!allEntries.some(isAnswered)) return;\n"],
 [A, "fills entries that are not drawn yet", "matchingEntries.slice(0, shownCount).forEach", "matchingEntries.forEach"],
 [A, "changed text must wait too", "(textBox.value === checkedText && allEntries.some(isWaiting))", "allEntries.some(isWaiting)"],
 [A, "the button is on unless everything waits", "allEntries.some(isWaiting)", "allEntries.every(isWaiting)"],
 [A, "the button ignores running lookups", "return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));", "return isDrawing;"],
 [A, "the button ignores drawing", "return isDrawing || (", "return ("],
 [A, "no second check inside the click", "  if (isBusy()) return;\n", ""],
 [R, "a running lookup is not waiting", 'result ? result.outcome === "waiting" : !isPastLimit(entry, result)', "!result && !isPastLimit(entry, result)"],
 [R, "past the limit always waits", ": !isPastLimit(entry, result)", ": true"],
 [R, "the old T44 wording", "It is a dated copy, and some", "The copy is not live, and some"],
 [R, "an LLP's year comes from the CIN", '"The register\'s date is not usable." : whyMissing', '"The register\'s date is not usable, so this year comes from the CIN." : whyMissing'],
 [R, "other failure wording", "could not be retrieved right now", "could not be loaded right now"],
 [L, "no entry limit", "  if (list.length > MAX_ENTRIES) return refuse", "  if (false) return refuse"],
 [L, "51 entries", "2 * MAX_LOOKUPS;", "2 * MAX_LOOKUPS + 1;"],
 [L, "49 entries", "2 * MAX_LOOKUPS;", "2 * MAX_LOOKUPS - 1;"],
 [L, "2,001 bytes", "MAX_REQUEST_BYTES = 2_000", "MAX_REQUEST_BYTES = 2_001"],
 [L, "1,999 bytes", "MAX_REQUEST_BYTES = 2_000", "MAX_REQUEST_BYTES = 1_999"],
 [L, "characters, not bytes", "Buffer.byteLength(text) >", "text.length >"],
 [L, "stated size ignored", '  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;\n', ""],
 [L, "real size ignored", "return Buffer.byteLength(text) > MAX_REQUEST_BYTES ? null : text;", "return text;"],
 [L, "one bad entry refuses all", "if (entries.length === 0 ||", "if (entries.length === 0 || valid.length < entries.length ||"],
 [L, "a refusal repeats what was sent", "return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`)", "return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time. ${list[0]}`)"],
 [L, "26 lookups", "identifiers.length > MAX_LOOKUPS", "identifiers.length > MAX_LOOKUPS + 1"],
 [G, "a number counts as blank", "dateIsWrong: !isBlank(givenDate) &&", "dateIsWrong: date !== null &&"],
 [G, "blank text counts as wrong", '|| (typeof value === "string" && value.trim() === "")', ""],
 [G, "a missing date counts as wrong", "value === undefined || ", ""],
 [G, "null counts as wrong", "value === null || ", ""],
 [G, "future dates allowed", " && date <= today", ""],
 [G, "1849 allowed", 'OLDEST_EXPECTED_DATE = "1850-01-01"', 'OLDEST_EXPECTED_DATE = "1000-01-01"'],
 [K, "no time limit of its own", "request = new AbortController()", "request"],
];
let caught = 0; const missed = [];
for (const [file, name, from, to] of list) {
  rmSync(M, { recursive: true, force: true }); mkdirSync(M); for (const d of ["public", "src", "api", "scripts", "tests"]) cpSync(P + d, M + d, { recursive: true }); cpSync(P + "package.json", M + "package.json");
  const text = readFileSync(M + file, "utf8"); if (text.split(from).length !== 2) throw new Error(`"${name}": found ${text.split(from).length - 1} times`); writeFileSync(M + file, text.replace(from, () => to));
  const tests = file === A || file === K ? ["app", "lookup"] : file === R ? ["results", "app"] : file === L ? ["lookup-api"] : ["register"];
  const run = spawnSync(process.execPath, ["--test", "--test-force-exit", ...tests.map((t) => `tests/${t}.test.js`)], { cwd: M, encoding: "utf8", timeout: 60_000 });
  const failed = [...new Set([...(run.stdout ?? "").split("failing tests")[0].matchAll(/✖ (.+?) \(/g)].map((m) => m[1]))]; const ok = run.status !== 0; ok ? caught++ : missed.push(name);
  console.log((ok ? "caught  " : "MISSED  ") + file.split("/").at(-1).padEnd(12) + name.padEnd(42) + (failed[0] ?? "").slice(0, 80));
}
rmSync(M, { recursive: true, force: true }); console.log(`\n${caught} of ${list.length} caught. Missed: ${missed.join("; ") || "none"}`);
E
node mut4.mjs
```

**description:** `Make 45 deliberate mistakes in temporary copies and see which ones the tests catch`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 459 · 14:04:35</summary>

```text
caught  app.js      sends an empty request                    adding a blank line does not send the same numbers again
caught  app.js      running numbers are not marked            repeated clicks during a slow lookup send one request
caught  app.js      asks about everything again               adding a blank line does not send the same numbers again
caught  app.js      failed lookups are never forgotten        5. A, then B, and A fails: B is not affected, and A can be tried again
caught  app.js      a check forgets everything                adding a blank line does not send the same numbers again
caught  app.js      a check forgets running lookups           adding a blank line does not send the same numbers again
MISSED  app.js      clearing keeps the old entries            
MISSED  app.js      clearing keeps the filtered entries       
MISSED  app.js      clearing keeps the checked text           
caught  app.js      clearing does not update the button       4. A, then B, and B finishes first
caught  app.js      a reply does not update the button        repeated clicks during a slow lookup send one request
MISSED  app.js      the button is updated after drawing       
MISSED  app.js      answers fill every entry                  
caught  app.js      answers skip entries past the limit       2. A, then an empty box, then A again
MISSED  app.js      late replies rewrite the summary          
caught  app.js      the summary is not updated                3. A, then A and B: only B is asked about, and each answer reaches its own entry
MISSED  app.js      fills entries that are not drawn yet      
caught  app.js      changed text must wait too                1. A, then B, then A again while A is running
caught  app.js      the button is on unless everything waits  3. A, then A and B: only B is asked about, and each answer reaches its own entry
caught  app.js      the button ignores running lookups        repeated clicks during a slow lookup send one request
MISSED  app.js      the button ignores drawing                
caught  app.js      no second check inside the click          4. A, then B, and B finishes first
caught  results.js  a running lookup is not waiting           1. A, then B, then A again while A is running
caught  results.js  past the limit always waits               IN-11: each check still covers at most 25 numbers, including those that are runn
caught  results.js  the old T44 wording                       T25: "not found" never says that the company does not exist
caught  results.js  an LLP's year comes from the CIN          an LLP has no year to use instead
caught  results.js  other failure wording                     5. A fails after the user has come back to it
caught  lookup.js   no entry limit                            50 entries are accepted, and 51 are not, even if some are valid
caught  lookup.js   51 entries                                50 entries are accepted, and 51 are not, even if some are valid
caught  lookup.js   49 entries                                50 entries are accepted, and 51 are not, even if some are valid
caught  lookup.js   2,001 bytes                               2,000 bytes are accepted, and 2,001 are not
caught  lookup.js   1,999 bytes                               2,000 bytes are accepted, and 2,001 are not
caught  lookup.js   characters, not bytes                     the size is counted in bytes, not characters
caught  lookup.js   stated size ignored                       a request that says it is too large is refused without reading it
caught  lookup.js   real size ignored                         a request that is too large
caught  lookup.js   one bad entry refuses all                 an invalid CIN
caught  lookup.js   a refusal repeats what was sent           50 entries are accepted, and 51 are not, even if some are valid
caught  lookup.js   26 lookups                                T42: 26 different identifiers
caught  register.js a number counts as blank                  not a real date
caught  register.js blank text counts as wrong                T24: an LLP has no listing status or class
caught  register.js a missing date counts as wrong            blank, which is not the same as wrong
caught  register.js null counts as wrong                      blank, which is not the same as wrong
caught  register.js future dates allowed                      in the future, even later this year
caught  register.js 1849 allowed                              before 1850
caught  lookup.js   no time limit of its own                  repeated clicks during a slow lookup send one request

37 of 45 caught. Missed: clearing keeps the old entries; clearing keeps the filtered entries; clearing keeps the checked text; the button is updated after drawing; answers fill every entry; late replies rewrite the summary; fills entries that are not drawn yet; the button ignores drawing
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:04:45**

37 of 45 mutants are caught, but two catches look suspicious since scenario 4 shouldn't fail for that mistake, so I'm checking whether a test is failing for the wrong reason.



<details>
<summary>Tool call 460 · Bash: Repeat the page tests on an idle and on a busy computer, looking for unreliable tests · 14:04:48</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"
echo "== the real code, app tests only, 25 runs one after another"; f=0; for i in $(seq 25); do node --test tests/app.test.js > "$S/run.txt" 2>&1 || { f=$((f+1)); grep -E "^\s*✖" "$S/run.txt" | sort -u | head -2; }; done; echo "failed runs: $f of 25"
echo "== the same with the computer kept busy, 25 runs"; for k in 1 2 3 4 5 6 7 8 9 10 11 12; do node -e "const e=Date.now()+60000;while(Date.now()<e);" & done; f=0; for i in $(seq 25); do node --test tests/app.test.js > "$S/run.txt" 2>&1 || { f=$((f+1)); grep -E "^\s*✖|actual|expected|^\s+[+-] " "$S/run.txt" | sort -u | head -6; }; done; echo "failed runs: $f of 25"; wait
```

**description:** `Repeat the page tests on an idle and on a busy computer, looking for unreliable tests`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 460 · 14:09:10</summary>

```text
== the real code, app tests only, 25 runs one after another
failed runs: 0 of 25
== the same with the computer kept busy, 25 runs
    actual: [
    actual: [ [ 'U74999DL2020PTC000401' ] ],
    actual: [ [ 'U74999MH2021PTC000001' ] ],
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    actual: [ [ 'U74999MH2021PTC000076' ] ],
    actual: [ false, [ 'waiting' ], 'Check' ],
    actual: [ 0, true ],
    actual: [ [ 'OWNER OF U74999MH2021PTC000013', 'OWNER OF U74999MH2021PTC000014' ], 'Check' ],
    actual: [ [ 'U74999DL2020PTC000401' ] ],
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    actual: [ [ 'U74999MH2021PTC000011' ], [ 'U74999MH2021PTC000011' ] ],
    actual: [ [ 'U74999MH2021PTC000076' ] ],
    actual: [
    actual: [ [ 'U74999DL2020PTC000401' ] ],
    actual: [ [ 'U74999MH2021PTC000001' ] ],
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    actual: [ [ 'U74999MH2021PTC000076' ] ],
    actual: [ [ 'failed' ], 'Check' ],
    actual: [
    actual: [ 0, true ],
    actual: [ [ 'OWNER OF U74999MH2021PTC000013', 'OWNER OF U74999MH2021PTC000014' ], 'Check' ],
    actual: [ [ 'U74999DL2020PTC000401', 'U74999DL2020PTC000402' ] ],
    actual: [ [ 'U74999MH2021PTC000001' ] ],
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    actual: [
    actual: [ 0, true ],
    actual: [ [ 'U74999DL2020PTC000401' ] ],
    actual: [ [ 'U74999MH2021PTC000001' ] ],
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    actual: [ [ 'failed' ], 'Check' ],
    actual: [ [ 'U74999DL2020PTC000401' ] ],
    expected: [ [ 'U74999DL2020PTC000401' ], [ 'U74999DL2020PTC000402' ] ],
  + actual - expected
  -     'U74999DL2020PTC000402'
  -   [
  -   ]
    actual: [ [ 'OWNER OF U74999MH2021PTC000004' ], 'Checking…' ],
    expected: [ [ 'OWNER OF U74999MH2021PTC000004' ], 'Check' ],
  +   'Checking…'
  + actual - expected
  -   'Check'
  ✖ 2. the same, when the answer arrives while the box is empty (197.4071ms)
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    expected: [ [ 'U74999MH2021PTC000005' ], [ 'U74999MH2021PTC000006' ] ],
  + actual - expected
  -     'U74999MH2021PTC000006'
  -   [
  -   ]
    actual: [ [ 'U74999MH2021PTC000002' ], [ 'U74999MH2021PTC000001' ] ],
    expected: [ [ 'U74999MH2021PTC000001' ], [ 'U74999MH2021PTC000002' ] ],
  +     'U74999MH2021PTC000001'
  +     'U74999MH2021PTC000002'
  + actual - expected
  -     'U74999MH2021PTC000001'
    actual: [ false, [ 'OWNER OF U74999MH2021PTC000004' ], 'Check' ],
    expected: [ true, [], 'Check' ],
  +     'OWNER OF U74999MH2021PTC000004'
  +   [
  +   ],
  +   false,
    actual: [ [ 'waiting' ], 'Check' ],
    expected: [ [ 'failed' ], 'Check' ],
  +     'waiting'
  + actual - expected
  -     'failed'
  ✖ 5. A fails after the user has come back to it (204.5481ms)
    actual: [ [ 'U74999MH2021PTC000005' ] ],
    expected: [ [ 'U74999MH2021PTC000005' ], [ 'U74999MH2021PTC000006' ] ],
  + actual - expected
  -     'U74999MH2021PTC000006'
  -   [
  -   ]
failed runs: 12 of 25
```

</details>

**Progress note · 14:09:34**

The page tests fail in 12 of 25 runs on a busy machine because they wait a fixed 20 milliseconds, not because the app is broken. I'm changing them to wait for the work to finish instead.



<details>
<summary>Tool call 461 · Bash: Make the page tests independent of timing, then repeat them on a busy computer · 14:09:39</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit4.py"; cat >> "$S/edit4.py" <<'E'
edit("tests/app.test.js", [
('''const settle = () => new Promise((done) => setTimeout(done, 20)); // time for replies and drawing
''', '''// Waits until replies have been handled. It counts turns of Node's event loop, not milliseconds,
// so a busy computer cannot make a test fail.
async function settle() {
  for (let turn = 0; turn < 20; turn++) await new Promise((done) => setImmediate(done));
}
'''),
('''// Like a real browser, a button that is off ignores the click.
async function press() {
  if (!button.disabled) button.listeners.click();
  await settle();
}
''', '''// Like a real browser, a button that is off ignores the click. Ends when the results are drawn.
async function press() {
  if (!button.disabled) await button.listeners.click();
}
'''),
('''    for (let click = 0; click < 5; click++) button.listeners.click();
    await settle();
    button.listeners.click();
    await settle();
    assert.equal(requests.length, 1);
''', '''    await Promise.all(Array.from({ length: 5 }, () => button.listeners.click()));
    await button.listeners.click();
    assert.equal(requests.length, 1);
'''),
('''    elements["example-button"].listeners.click();
''', '''    await elements["example-button"].listeners.click();
'''),
])
E
python -X utf8 "$S/edit4.py"
busy(){ for k in $(seq 12); do node -e "const e=Date.now()+$1;while(Date.now()<e);" & done; }
echo "== page tests on a busy computer, 60 runs"; busy 100000; f=0; for i in $(seq 60); do node --test tests/app.test.js > "$S/run.txt" 2>&1 || { f=$((f+1)); grep -E "^\s*✖|actual|expected" "$S/run.txt" | sort -u | head -5; }; done; echo "failed runs: $f of 60"; wait
echo "== the previous version of the page tests and code, busy computer, 15 runs"; busy 60000; f=0; for i in $(seq 15); do (cd "$S/fix2-backup" && node --test tests/app.test.js > "$S/run.txt" 2>&1) || f=$((f+1)); done; echo "failed runs: $f of 15"; wait
```

**description:** `Make the page tests independent of timing, then repeat them on a busy computer`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 461 · 14:14:24</summary>

```text
edited tests/app.test.js LF
== page tests on a busy computer, 60 runs
failed runs: 0 of 60
== the previous version of the page tests and code, busy computer, 15 runs
failed runs: 8 of 15
```

</details>

### Claude · 30 December 2026, 14:14:28 IST

Fixed: 0 failures in 60 runs. The version you reviewed had the same weakness (8 of 15 failed under the same load). Now the whole suite under load, in case other test files share the problem.

<details>
<summary>Tool call 462 · Bash: Repeat the whole test suite on a busy computer · 14:14:30</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"
for k in $(seq 12); do node -e "const e=Date.now()+200000;while(Date.now()<e);" & done; f=0; for i in $(seq 15); do npm test > "$S/run.txt" 2>&1 || { f=$((f+1)); grep -E "^\s*✖|AssertionError|took|waited|actual|expected" "$S/run.txt" | sort -u | head -8; }; done; echo "full suite, busy computer: failed runs: $f of 15"; tail -9 "$S/run.txt" | head -8; wait
```

**description:** `Repeat the whole test suite on a busy computer`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 462 · 14:18:20</summary>

```text
full suite, busy computer: failed runs: 0 of 15
✔ rules for every kind of entry (5.6825ms)
ℹ tests 385
ℹ suites 57
ℹ pass 384
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
```

</details>

**Progress note · 14:19:01**

All 15 pass under load. Four of the deliberate mistakes had no test, and `clearResults()` can be simplified from four variables to one, so I'll go back to the uncaught mistakes and tighten that up.



<details>
<summary>Tool call 463 · Bash: Simplify clearing, add the four missing tests, then repeat the deliberate mistakes and random sequences · 14:19:14</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit5.py"; cat >> "$S/edit5.py" <<'E'
edit("public/js/app.js", [
('''// Lookups that are still running carry on, and their answers are remembered. With no entries
// left, those answers have nothing to fill in, so they cannot bring old results back.
function clearResults() {
  allEntries = [];
  matchingEntries = [];
  shownCount = 0;
  checkedText = null;
  setOutdated(false);
''', '''// Lookups that are still running carry on, and their answers are remembered.
function clearResults() {
  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back
  setOutdated(false);
'''),
])
edit("tests/app.test.js", [
('''let requests; // the lookups sent to our backend: { identifiers, answer(reply), fail() }
beforeEach(async () => {
''', '''let problems = []; // what app.js reports in the console, which should be nothing
console.error = (message) => problems.push(message);

let requests; // the lookups sent to our backend: { identifiers, answer(reply), fail() }
beforeEach(async () => {
'''),
('''afterEach(() => Promise.all(requests.map((request) => request.answer())));
''', '''afterEach(async () => {
  await Promise.all(requests.map((request) => request.answer()));
  assert.deepEqual(problems.splice(0), []);
});
'''),
('''    await answer(requests[1]);
    assert.deepEqual(page(), [[ownerOf(b)], "Check"]);
    await answer(requests[0]); // late, so it must not change what is shown
    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
''', '''    await answer(requests[1]);
    assert.deepEqual(page(), [[ownerOf(b)], "Check"]);

    // A late answer for something else. Nothing is even drawn again, so a screen reader stays quiet.
    const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
    const before = drawn();
    await answer(requests[0]);
    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
    drawn().forEach((children, position) => assert.equal(children, before[position]));
'''),
('''  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {''',
'''  test("T87: answers also reach entries that are not on the page yet", async () => {
    const [a, b] = newNumbers(2);
    await check(a, ...Array(99).fill("WRONG"), b, a);
    await answer(requests[0]);
    assert.equal(page()[0].length, 100);
    await elements["more-button"].listeners.click();
    assert.deepEqual(page()[0].filter(Boolean), [ownerOf(a), ownerOf(b), ownerOf(a)]);
  });

  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {'''),
('''  test("entries with nothing to look up never turn it off", async () => {
    type("hello");
    await press();
    assert.deepEqual([requests.length, button.disabled], [0, false]);
  });
''', '''  test("a reply that breaks the drawing", async () => {
    type("U74999DL2020PTC000201");
    await press();
    const name = { toString: 1, valueOf: 1 }; // cannot become text, so drawing it throws an error
    await requests[0].answer(Response.json({ results: [{ identifier: requests[0].identifiers[0], outcome: "found", record: { name } }] }));
    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
    assert.equal(problems.splice(0).length, 1);
  });

  test("entries with nothing to look up turn it off only while they are drawn", async () => {
    type("hello");
    const drawing = button.listeners.click();
    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
    await drawing;
    assert.deepEqual([requests.length, button.disabled], [0, false]);
  });
'''),
])
E
python -X utf8 "$S/edit5.py" && npm test 2>&1 | grep -E "^\s*(✖|not ok)|^ℹ (tests|pass|fail|skipped|duration)|AssertionError|actual|expected|^\s+[+-] " | head -40
cd "$S" && python -X utf8 - <<'E'
p="mut4.mjs"; s=open(p,encoding="utf-8").read()
import re
s=s.replace(''' [A, "clearing keeps the old entries", "  allEntries = [];\\n  matchingEntries", "  matchingEntries"],\n''',''' [A, "clearing keeps the old entries", "  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back\\n", ""],\n''')
s=re.sub(r' \[A, "clearing keeps the filtered entries".*\n','',s); s=re.sub(r' \[A, "clearing keeps the checked text".*\n','',s)
open(p,"w",encoding="utf-8").write(s)
E
node mut4.mjs | grep -vE "^caught" ; node mut4.mjs | grep -E "no second|past the limit$|clearing"; time node random-ux4.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 6000 50001 2>&1 | grep -E "agree|seed|Error" | head
```

**description:** `Simplify clearing, add the four missing tests, then repeat the deliberate mistakes and random sequences`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 463 · 14:22:45</summary>

```text
edited public/js/app.js LF
edited tests/app.test.js LF
ℹ tests 387
ℹ pass 386
ℹ fail 0
ℹ skipped 1
ℹ duration_ms 2111.9633
MISSED  app.js      no second check inside the click          

42 of 43 caught. Missed: no second check inside the click
caught  app.js      clearing keeps the old entries            2. A, then an empty box, then A again
caught  app.js      clearing does not update the button       the example replaces the text during a lookup: the button comes back, and old re
MISSED  app.js      no second check inside the click          
42 of 43 caught. Missed: no second check inside the click
6000 sequences, 180000 steps, 140109 comparisons: all agree. 6065 numbers shared a running lookup, 3650 replies arrived for text no longer shown. 0 console errors.

real	0m47.015s
user	0m0.122s
sys	0m0.123s
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:22:55**

42 of 43 checks now catch the bug; the last one, an extra check inside the click handler, has no visible effect. Next I'm running all six scenarios in real Chrome with real mouse clicks.



<details>
<summary>Tool call 464 · Bash: Run all six scenarios in real Chrome with real clicks, counting requests and lookups · 14:23:24</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat > fake-flight.mjs <<'E'
// Real local server and real backend code, with a made-up key. The pretend data.gov.in has a delay and an outcome for each number, and keeps a list of every lookup.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123"; let plan = {}, log = []; const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const j = (b, s = 200) => new Response(JSON.stringify(b), { status: s });
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"); const entry = { id, start: Date.now(), end: null, overlaps: log.filter((e) => e.id === id && !e.end).length }; log.push(entry); const { ms = 60, fail } = plan[id] ?? {};
  await sleep(ms); entry.end = Date.now(); signal.throwIfAborted(); if (fail) return j({}, 403); return j({ status: "ok", records: [{ CIN: id, CompanyName: "OWNER OF " + id, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
import { createServer } from "node:http"; createServer((q, s) => { const u = new URL(q.url, "http://x"); if (u.searchParams.has("plan")) { plan = JSON.parse(u.searchParams.get("plan")); log = []; } s.end(JSON.stringify(log)); }).listen(3999, "127.0.0.1");
await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js");
E
cat > six.mjs <<'E'
import { launch } from "./cdp.mjs"; const c = await launch(), E = c.evaluate, w = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0, n = 0;
const ok = (name, cond, info = "") => { n++; if (!cond) bad++; console.log((cond ? "   ok   " : "   FAIL ") + name + (cond ? "" : "  -> " + JSON.stringify(info))); };
const api = async (plan) => JSON.parse(await (await fetch("http://127.0.0.1:3999/" + (plan ? "?plan=" + encodeURIComponent(JSON.stringify(plan)) : ""))).text());
const id = (k) => `U74999DL2020PTC0000${String(k).padStart(2, "0")}`, [A, B, C] = [id(1), id(2), id(3)], owner = (x) => "OWNER OF " + x;
const put = async (t) => { await E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.select();return 0})()`); if (t) await c.send("Input.insertText", { text: t }); else await c.key("Delete", "Delete", 46); await w(40); };
const click = async (times = 1) => { const p = await E(`(()=>{const e=document.getElementById("check-button");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (let i = 0; i < times; i++) for (const type of ["mousePressed", "mouseReleased"]) await c.send("Input.dispatchMouseEvent", { type, x: p[0], y: p[1], button: "left", clickCount: 1 }); await w(120); };
const see = () => E(`(()=>{const g=i=>document.getElementById(i),b=g("check-button");return {shown:!g("results").hidden,entries:[...g("result-list").children].map(li=>(li.innerText.match(/OWNER OF \\w{21}/)??li.innerText.match(/Checking the register|could not be retrieved|lookup limit reached/)??["nothing"])[0]),button:b.textContent+(b.disabled?" (off)":""),register:g("register-summary").textContent,heading:g("results-heading").textContent,error:g("input-error").hidden?null:g("input-error").textContent}})()`);
const start = async (plan) => { await c.open(1280, 900); await api(plan); await E(`window.sent=[];window.realFetch=fetch;window.fetch=(...a)=>{sent.push(JSON.parse(a[1].body).identifiers);return realFetch(...a)};0`); };
const sent = () => E("sent"); const end = async () => { const log = await api(); return { lookups: log.map((e) => e.id), overlaps: Math.max(0, ...log.map((e) => e.overlaps)) }; };
const until = async (test, ms = 9000) => { const t = Date.now(); let s; do { s = await see(); if (test(s)) return s; await w(40); } while (Date.now() - t < ms); return s; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b); const waiting = "Checking the register", off = "Checking… (off)";

console.log("1. A, then B, then A again while A is running"); await start({ [A]: { ms: 2500 }, [B]: { ms: 900 } });
await put(A); await click(3); let s = await see(); ok("A is waiting, and the button is off", same([s.entries, s.button], [[waiting], off]), s);
await put(B); s = await see(); ok("changed text: button on, old results marked", s.button === "Check" && s.heading === "Previous results", s);
await click(3); await put(A); await click(3); s = await see(); ok("A again: still waiting, button off", same([s.entries, s.button, s.heading], [[waiting], off, "Results"]), s);
s = await until((x) => x.button === "Check"); ok("A's own answer is shown, and the button is back", same([s.entries, s.register], [[owner(A)], "Register: 1 found."]), s);
let r = await end(); ok("9 clicks sent only [A] and [B]", same(await sent(), [[A], [B]]), await sent()); ok("data.gov.in was asked once for each", same(r.lookups, [A, B]) && r.overlaps === 0, r);

console.log("2. A, then an empty box, then A again"); await start({ [A]: { ms: 2500 } });
await put(A); await click(); await put(""); await click(); s = await see(); ok("empty box: message, no results, button on", s.error === "Enter at least one CIN or LLPIN, one per line." && !s.shown && s.button === "Check", s);
await put(A); await click(); s = await see(); ok("A again: waiting, button off, message gone", same([s.shown, s.entries, s.button, s.error], [true, [waiting], off, null]), s);
s = await until((x) => x.button === "Check"); r = await end(); ok("answered, after one request and one lookup", same([s.entries, await sent(), r.lookups], [[owner(A)], [[A]], [A]]), [s, r]);

console.log("3. A, then A and B while A is running"); await start({ [A]: { ms: 1500 }, [B]: { ms: 2500 } });
await put(A); await click(); await put(A + "\n" + B); await click(); ok("only B is newly requested", same(await sent(), [[A], [B]]), await sent());
s = await until((x) => x.entries[0] !== waiting); ok("A is filled in first, while B still waits", same([s.entries, s.button, s.register], [[owner(A), waiting], off, "Checking the register for 1 entry…"]), s);
s = await until((x) => x.button === "Check"); r = await end(); ok("both answered, one lookup each", same([s.entries, s.register, r.lookups], [[owner(A), owner(B)], "Register: 2 found.", [A, B]]), [s, r]);

console.log("4. A, then B, and B finishes before A"); await start({ [A]: { ms: 2500 }, [B]: { ms: 60 } });
await put(A); await click(); await put(B); await click(); s = await until((x) => x.button === "Check"); ok("B is shown while A still runs", same(s.entries, [owner(B)]) && (await api()).some((e) => !e.end), s);
await E(`window.changes=0;new MutationObserver(l=>changes+=l.length).observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});0`);
await w(3200); s = await see(); ok("A's late answer has arrived and changed nothing at all on the page", (await api()).every((e) => e.end) && same(s.entries, [owner(B)]) && await E("changes") === 0, [s, await E("changes")]);
await put(A); await click(); s = await see(); ok("going back to A shows it at once, without a request", same([s.entries, s.button, await sent()], [[owner(A)], "Check", [[A], [B]]]), s);

console.log("5. A, then B, and A fails"); await start({ [A]: { ms: 1200, fail: true }, [B]: { ms: 2500 } });
await put(A); await click(); await put(B); await click(); await w(1500); s = await see(); ok("A has failed: B still waits, and nothing about A is shown", same([s.entries, s.button], [[waiting], off]) && (await api())[0].end, s);
s = await until((x) => x.button === "Check"); ok("B is answered normally", same([s.entries, s.register], [[owner(B)], "Register: 1 found."]), s);
await api({ [A]: { ms: 800 } }); await put(A + "\n" + B); await click(); ok("A alone is tried again", same(await sent(), [[A], [B], [A]]), await sent()); s = await until((x) => x.button === "Check"); ok("and now succeeds", same(s.entries, [owner(A), owner(B)]), s);
await start({ [A]: { ms: 1500, fail: true }, [B]: { ms: 60 } }); await put(A); await click(); await put(B); await click(); await put(A); await click(); s = await until((x) => x.button === "Check"); ok("A fails after coming back to it: a clear message, and the button is back", same([s.entries, s.register], [["could not be retrieved"], "Register: 1 unavailable. The format results above are not affected."]), s);

console.log("6. The same numbers after the lookup has finished"); await start({});
await put(A + "\n" + B); await click(); await until((x) => x.button === "Check"); await click(); await put(B + "\n\n " + A.toLowerCase()); await click(); s = await see();
ok("shown at once from memory, in the new order", same([s.entries, s.button], [[owner(B), owner(A)], "Check"]), s); r = await end(); ok("no second request or lookup", same([await sent(), r.lookups], [[[A, B]], [A, B]]), r);
await put([A, B, C].join("\n")); await click(); await until((x) => x.button === "Check"); ok("a new number is still looked up, alone", same(await sent(), [[A, B], [C]]), await sent());

console.log("The limit of 25, with lookups running"); const many = Array.from({ length: 45 }, (_, i) => id(i + 10)); await start(Object.fromEntries(many.map((x) => [x, { ms: 250 }])));
await put(many.slice(0, 25).join("\n")); await click(); await put(many.slice(15).join("\n")); await click(); ok("25, then only the 15 that are new", same(await sent(), [many.slice(0, 25), many.slice(25, 40)]), (await sent()).map((x) => x.length));
s = await until((x) => x.button === "Check", 15000); r = await end(); ok("25 answered, 5 past the limit", s.register === "Register: 25 found, 5 not checked." && r.lookups.length === 40 && new Set(r.lookups).size === 40, [s.register, r.lookups.length]);
console.log("Reload during a lookup"); await start({ [A]: { ms: 1500 } }); await put(A); await click(); await c.open(1280, 900); s = await see(); ok("a reloaded page starts clean, with the button on", !s.shown && s.button === "Check", s);
ok("no errors or console messages", c.log.exceptions.length === 0 && c.log.console.length === 0, [c.log.exceptions, c.log.console]);
console.log(`\n${n - bad} of ${n} passed`); await c.close(); process.exit(bad ? 1 : 0);
E
netstat -ano | grep -E ":(3000|3999) .*LISTEN" && echo "PORT IN USE"; node fake-flight.mjs > fake-flight.log 2>&1 & FP=$!; sleep 2; node six.mjs; kill $FP; sleep 1; rm -rf chrome-*; cat fake-flight.log | tail -4
```

**description:** `Run all six scenarios in real Chrome with real clicks, counting requests and lookups`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 464 · 14:24:09</summary>

```text
1. A, then B, then A again while A is running
   ok   A is waiting, and the button is off
   FAIL changed text: button on, old results marked  -> {"shown":true,"entries":["Checking the register"],"button":"Checking… (off)","register":"Checking the register for 1 entry…","heading":"Previous results","error":null}
   ok   A again: still waiting, button off
   ok   A's own answer is shown, and the button is back
   FAIL 9 clicks sent only [A] and [B]  -> [["U74999DL2020PTC000001"]]
   FAIL data.gov.in was asked once for each  -> {"lookups":["U74999DL2020PTC000001"],"overlaps":0}
2. A, then an empty box, then A again
   ok   empty box: message, no results, button on
   ok   A again: waiting, button off, message gone
   ok   answered, after one request and one lookup
3. A, then A and B while A is running
   ok   only B is newly requested
   ok   A is filled in first, while B still waits
   ok   both answered, one lookup each
4. A, then B, and B finishes before A
   ok   B is shown while A still runs
   FAIL A's late answer has arrived and changed nothing at all on the page  -> [{"shown":true,"entries":["OWNER OF U74999DL2020PTC000002"],"button":"Check","register":"Register: 1 found.","heading":"Results","error":null},1]
   ok   going back to A shows it at once, without a request
5. A, then B, and A fails
   ok   A has failed: B still waits, and nothing about A is shown
   ok   B is answered normally
   ok   A alone is tried again
   ok   and now succeeds
   ok   A fails after coming back to it: a clear message, and the button is back
6. The same numbers after the lookup has finished
   ok   shown at once from memory, in the new order
   ok   no second request or lookup
   ok   a new number is still looked up, alone
The limit of 25, with lookups running
   ok   25, then only the 15 that are new
   ok   25 answered, 5 past the limit
Reload during a lookup
   ok   a reloaded page starts clean, with the button on
   ok   no errors or console messages

23 of 27 passed
CIN Checker is running at http://localhost:3000
Press Ctrl+C to stop.
Register lookup: 1 of 1 unavailable (http_403: 1)
Register lookup: 1 of 1 unavailable (http_403: 1)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 14:24:22 IST

Two things need explaining before I trust this: in scenario 1 the button stayed off after an edit, and in scenario 4 something on the page changed once. I'll record exactly what happens.

<details>
<summary>Tool call 465 · Bash: Record every click, edit and page change in the two unexplained cases · 14:24:27</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed '/^console.log("1\. A, then B/,$d' six.mjs > dbg.mjs; cat >> dbg.mjs <<'E'
const watch = () => E(`window.t0=performance.now();window.seen=[];new MutationObserver(l=>l.forEach(m=>seen.push([Math.round(performance.now()-t0),m.type,m.target.id||m.target.className||m.target.nodeName,m.attributeName,m.target.textContent.slice(0,40)]))).observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});document.addEventListener("click",e=>seen.push([Math.round(performance.now()-t0),"CLICK",e.target.id||e.target.className||e.target.nodeName]),true);document.getElementById("identifiers").addEventListener("input",()=>seen.push([Math.round(performance.now()-t0),"INPUT"]));(function f(){requestAnimationFrame(()=>{window.frames=(window.frames||0)+1;f()})})();0`);
const only = async (what) => { for (const x of (await E("seen")).filter((m) => what.test(JSON.stringify(m)))) console.log("  ", JSON.stringify(x)); };
for (const times of [3, 1, 3]) { console.log(`== ${times} click(s) on A, then edit to B`); await start({ [A]: { ms: 2500 }, [B]: { ms: 900 } }); await put(A); await watch(); await click(times); await put(B); await w(400); const s = await see(); console.log("   button:", s.button, "| frames drawn:", await E("window.frames")); await only(/CLICK|INPUT|check-button/); }
console.log("== scenario 4: what changes while A's late answer arrives"); await start({ [A]: { ms: 2500 }, [B]: { ms: 60 } }); await put(A); await click(); await put(B); await click(); await until((x) => x.button === "Check"); await watch(); await w(3200); await only(/./);
await c.close();
E
node fake-flight.mjs > fake-flight.log 2>&1 & FP=$!; sleep 2; node dbg.mjs; kill $FP; sleep 1; rm -rf chrome-*
```

**description:** `Record every click, edit and page change in the two unexplained cases`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 465 · 14:24:55</summary>

```text
== 3 click(s) on A, then edit to B
   button: Check | frames drawn: [object Window]11111
   [9,"CLICK","check-button"]
   [71,"attributes","check-button","disabled","Checking…"]
   [71,"childList","check-button",null,"Checking…"]
   [78,"CLICK","result result-valid"]
   [83,"CLICK","result result-valid"]
   [194,"attributes","check-button","disabled","Checking…"]
   [194,"childList","check-button",null,"Checking…"]
   [219,"attributes","check-button","disabled","Check"]
   [219,"childList","check-button",null,"Check"]
   [219,"INPUT"]
== 1 click(s) on A, then edit to B
   button: Check | frames drawn: [object Window]111111111111111111111111111111111111
   [6,"CLICK","check-button"]
   [10,"attributes","check-button","disabled","Checking…"]
   [10,"childList","check-button",null,"Checking…"]
   [13,"attributes","check-button","disabled","Checking…"]
   [13,"childList","check-button",null,"Checking…"]
   [146,"attributes","check-button","disabled","Check"]
   [146,"childList","check-button",null,"Check"]
   [146,"INPUT"]
== 3 click(s) on A, then edit to B
   button: Check | frames drawn: [object Window]1111111111111111111111111111111111111
   [9,"CLICK","check-button"]
   [13,"attributes","check-button","disabled","Checking…"]
   [13,"childList","check-button",null,"Checking…"]
   [21,"CLICK","result result-valid"]
   [26,"CLICK","result result-valid"]
   [36,"attributes","check-button","disabled","Checking…"]
   [36,"childList","check-button",null,"Checking…"]
   [159,"attributes","check-button","disabled","Check"]
   [159,"childList","check-button",null,"Check"]
   [159,"INPUT"]
== scenario 4: what changes while A's late answer arrives
   [2201,"childList","check-button",null,"Check"]
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:25:07**

Both failures are explained, and neither points to a fault in the results: Scenario 1 was my script clicking before Chrome had drawn the button, and Scenario 4 changed only the button's label to the same text. I'll make the script wait for the button and watch the results area instead.



<details>
<summary>Tool call 466 · Bash: Run the six scenarios in Chrome three times with the corrected script · 14:25:09</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; python -X utf8 - <<'E'
p="six.mjs"; s=open(p,encoding="utf-8").read()
def r(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
r('''await put(B); s = await see(); ok("changed text: button on, old results marked"''','''await put(B); s = await until((x) => x.button === "Check", 1000); ok("changed text: button on within a second, old results marked"''')
r('''observe(document.body,{subtree''','''observe(document.getElementById("results"),{subtree''')
r('''A's late answer has arrived and changed nothing at all on the page''','''A's late answer has arrived and nothing in the results was touched''')
open(p,"w",encoding="utf-8").write(s)
E
for i in 1 2 3; do node fake-flight.mjs > fake-flight.log 2>&1 & FP=$!; sleep 2; echo "=== run $i"; if [ $i = 1 ]; then node six.mjs; else node six.mjs | grep -E "FAIL|passed"; fi; kill $FP; sleep 1; done; rm -rf chrome-*
```

**description:** `Run the six scenarios in Chrome three times with the corrected script`

**timeout:** `500000`

</details>

<details>
<summary>Output of tool call 466 · 14:26:36</summary>

```text
=== run 1
1. A, then B, then A again while A is running
   ok   A is waiting, and the button is off
   ok   changed text: button on within a second, old results marked
   ok   A again: still waiting, button off
   ok   A's own answer is shown, and the button is back
   ok   9 clicks sent only [A] and [B]
   ok   data.gov.in was asked once for each
2. A, then an empty box, then A again
   ok   empty box: message, no results, button on
   ok   A again: waiting, button off, message gone
   ok   answered, after one request and one lookup
3. A, then A and B while A is running
   ok   only B is newly requested
   ok   A is filled in first, while B still waits
   ok   both answered, one lookup each
4. A, then B, and B finishes before A
   ok   B is shown while A still runs
   ok   A's late answer has arrived and nothing in the results was touched
   ok   going back to A shows it at once, without a request
5. A, then B, and A fails
   ok   A has failed: B still waits, and nothing about A is shown
   ok   B is answered normally
   ok   A alone is tried again
   ok   and now succeeds
   ok   A fails after coming back to it: a clear message, and the button is back
6. The same numbers after the lookup has finished
   ok   shown at once from memory, in the new order
   ok   no second request or lookup
   ok   a new number is still looked up, alone
The limit of 25, with lookups running
   ok   25, then only the 15 that are new
   ok   25 answered, 5 past the limit
Reload during a lookup
   ok   a reloaded page starts clean, with the button on
   ok   no errors or console messages

27 of 27 passed
=== run 2
27 of 27 passed
=== run 3
   FAIL A again: still waiting, button off  -> {"shown":true,"entries":["Checking the register"],"button":"Checking… (off)","register":"Checking the register for 1 entry…","heading":"Previous results","error":null}
   FAIL A's own answer is shown, and the button is back  -> {"shown":true,"entries":["Checking the register"],"button":"Check","register":"Checking the register for 1 entry…","heading":"Previous results","error":null}
25 of 27 passed
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:26:43**

Run 3 failed because my script clicked before the previous results had finished drawing. I'll make each edit wait until the button reads "Check" again and then repeat the test ten times.



<details>
<summary>Tool call 467 · Bash: Repeat the corrected Chrome scenarios ten times · 14:26:45</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; python -X utf8 - <<'E'
import re
p="six.mjs"; s=open(p,encoding="utf-8").read()
s=s.replace('await w(40); };\nconst click','await w(40); if (await E("document.getElementById(\'results\').hidden||true")) await until((x) => x.button === "Check", 2000); };\nconst click',1)
assert 'x.button === "Check", 2000); };\nconst click' in s
# "until" and "see" must exist before put is first called, and they do: put is only called later.
open(p,"w",encoding="utf-8").write(s)
E
sed -i 's/if (await E("document.getElementById(.results.).hidden||true")) //' six.mjs; grep -n "^const put" six.mjs | cut -c1-330
for i in $(seq 10); do node fake-flight.mjs > fake-flight.log 2>&1 & FP=$!; sleep 1.5; echo "run $i: $(node six.mjs | grep -E 'FAIL|passed' | tr '\n' ' ')"; kill $FP; sleep 0.7; done; rm -rf chrome-*
```

**description:** `Repeat the corrected Chrome scenarios ten times`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 467 · 14:31:24</summary>

```text
5:const put = async (t) => { await E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.select();return 0})()`); if (t) await c.send("Input.insertText", { text: t }); else await c.key("Delete", "Delete", 46); await w(40); await until((x) => x.button === "Check", 2000); };
run 1: 27 of 27 passed 
run 2: 27 of 27 passed 
run 3: 27 of 27 passed 
run 4: 27 of 27 passed 
run 5: 27 of 27 passed 
run 6: 27 of 27 passed 
run 7: 27 of 27 passed 
run 8: 27 of 27 passed 
run 9: 27 of 27 passed 
run 10: 27 of 27 passed
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 14:31:29 IST

Stable: 27 of 27 in ten runs out of ten. Now the same script on the previous code, to confirm it detects the old problem, and then the older browser regression checks on the new code.

<details>
<summary>Tool call 468 · Bash: Confirm the scenario script catches the old problem, then run the three older browser regression scripts · 14:31:33</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed 's#file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js#file:///'"$S"'/fix2-backup/scripts/dev-server.js#' fake-flight.mjs > fake-flight-old.mjs
node fake-flight-old.mjs > ff.log 2>&1 & FP=$!; sleep 2; echo "== six scenarios on the PREVIOUS code"; node six.mjs | grep -E "FAIL|passed" | cut -c1-210; kill $FP; sleep 1
node fake-fix.mjs > fake-fix.log 2>&1 & FP=$!; sleep 2
echo "== page-fix (register behaviour) on the new code"; node page-fix.mjs | grep -vE "^ok "; curl -s "http://127.0.0.1:3999/?mode=normal" > /dev/null
echo "== regress2 (page regression) on the new code"; node regress2.mjs > regress2.out 2>&1; grep -E "FAIL|passed|problems|failed" regress2.out | cut -c1-300; grep -c "^ok" regress2.out; tail -2 regress2.out | cut -c1-200
echo "== behave (oldest checks) on the new code"; node behave.mjs > behave2.out 2>&1; grep -E "FAIL" behave2.out | cut -c1-260; grep -c "^ok" behave2.out; tail -2 behave2.out | cut -c1-200
kill $FP; sleep 1; rm -rf chrome-*; echo "== server log"; sort fake-fix.log | uniq -c | sort -rn | head -8
```

**description:** `Confirm the scenario script catches the old problem, then run the three older browser regression scripts`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 468 · 14:33:34</summary>

```text
== six scenarios on the PREVIOUS code
   FAIL 9 clicks sent only [A] and [B]  -> [["U74999DL2020PTC000001"],["U74999DL2020PTC000002"],["U74999DL2020PTC000001"]]
   FAIL data.gov.in was asked once for each  -> {"lookups":["U74999DL2020PTC000001","U74999DL2020PTC000002","U74999DL2020PTC000001"],"overlaps":1}
   FAIL answered, after one request and one lookup  -> [{"shown":true,"entries":["OWNER OF U74999DL2020PTC000001"],"button":"Check","register":"Register: 1 found.","heading":"Results","error":null},{"lookups":[
   FAIL only B is newly requested  -> [["U74999DL2020PTC000001"],["U74999DL2020PTC000001","U74999DL2020PTC000002"]]
   FAIL A is filled in first, while B still waits  -> {"shown":true,"entries":["OWNER OF U74999DL2020PTC000001","OWNER OF U74999DL2020PTC000002"],"button":"Check","register":"Register: 2 found.","heading":"Resu
   FAIL both answered, one lookup each  -> [{"shown":true,"entries":["OWNER OF U74999DL2020PTC000001","OWNER OF U74999DL2020PTC000002"],"button":"Check","register":"Register: 2 found.","heading":"Results","erro
   FAIL going back to A shows it at once, without a request  -> {"shown":true,"entries":["Checking the register"],"button":"Checking… (off)","register":"Checking the register for 1 entry…","heading":"Result
   FAIL 25, then only the 15 that are new  -> [25,25]
   FAIL 25 answered, 5 past the limit  -> ["Register: 25 found, 5 not checked.",50]
18 of 27 passed
== page-fix (register behaviour) on the new code
console: []
47 of 47 passed
== regress2 (page regression) on the new code
ok   failed check: error, no results, no notice, heading reset
ok   typing after a failed check: error gone, no notice
82
ok   no unexpected page errors
failures: 0
== behave (oldest checks) on the new code
FAIL only registration wording is the disclaimer  -> ["etails marked “From register” come from a date","f Corporate Affairs register, published on dat","cember 2026, it had registrations up to 5 Augu"]
53
ok   without JavaScript, a message appears
failures: 1
== server log
      4 Register lookup: 1 of 7 unavailable (http_403: 1)
      1 Register lookup: 20 of 20 unavailable (rate_limited: 20)
      1 Register lookup: 2 of 2 unavailable (connection_failed: 2)
      1 Register lookup: 1 of 5 unavailable (http_403: 1)
      1 Register lookup: 1 of 1 unavailable (http_403: 1)
      1 Press Ctrl+C to stop.
      1 CIN Checker is running at http://localhost:3000
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:33:45**

The same script fails 9 of its 27 checks on the old code, and the older regression suites still pass except for one known failure. Next I'll run the backend limits over real HTTP and search for the largest possible reply within those limits.



<details>
<summary>Tool call 469 · Bash: Search for the largest possible reply, and send hostile requests to the local server over HTTP · 14:34:02</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat > biggest.mjs <<'E'
// Finds the largest reply that a permitted request (at most 50 entries and 2,000 bytes) can cause.
import { checkIdentifier } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/identifiers.js";
const bytes = (v) => Buffer.byteLength(JSON.stringify(v)), best = new Map(); let tried = 0;
const consider = (entry) => { tried++; const r = checkIdentifier(entry, 2026); if (r.valid) return; const q = bytes(entry), size = bytes({ identifier: entry, outcome: r.kind === "FOREIGN" ? "not_supported" : "invalid", reason: null, record: null, errors: r.errors }); if (q <= 400 && size > (best.get(q)?.size ?? 0)) best.set(q, { size, entry }); };
const sets = ["OI", "OI1", "OI-", 'OI"', "OI€", "OI1-\"€", "OI\\", "OI\u0001a", "OI\u{1F600}", "OI\ud800", "LUOI10A-", "\u2028OI", "\u0085OI", "– −OI1", "ABC-0565OI "];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
for (let i = 0; i < 3_000_000; i++) { const set = [...pick(sets)]; const n = Math.random() < 0.7 ? 21 : 1 + Math.floor(Math.random() * 100); let t = ""; for (let k = 0; k < n; k++) t += pick(set); consider(t); }
for (const e of [1, 1e20, -1e20, 1e-6, 1.7976931348623157e308, null, true, [], {}, [[]], "F06315", "f06315", "", "a", "-", "AAA                    0565"]) consider(e);
for (const [q, { entry }] of [...best]) if (typeof entry === "string") for (let i = 0; i < 3000; i++) { const c = [...entry]; c[Math.floor(Math.random() * c.length)] = pick([..."OI1-\"€\\\u0001\ud800"]); consider(c.join("")); }
// Best way to spend 1,982 bytes on at most 50 entries (each costs its size and a comma).
const options = [...best].map(([q, { size, entry }]) => ({ cost: q + 1, gain: size + 1, entry })); const room = 2000 - '{"identifiers":[]}'.length + 1;
let row = new Array(room + 1).fill(0), from = []; for (let n = 1; n <= 50; n++) { const nextRow = row.slice(), how = new Array(room + 1).fill(null); for (const o of options) for (let b = o.cost; b <= room; b++) if (row[b - o.cost] + o.gain > nextRow[b]) { nextRow[b] = row[b - o.cost] + o.gain; how[b] = o; } row = nextRow; from.push(how); }
let b = room, entries = []; for (let n = 49; n >= 0; n--) { const o = from[n][b]; if (o) { entries.push(o.entry); b -= o.cost; } }
process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; const { POST } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/lookup.js"); const body = JSON.stringify({ identifiers: entries });
const r = await POST(new Request("http://x/", { method: "POST", headers: { "Content-Type": "application/json" }, body })); const text = await r.text();
console.log(`${tried.toLocaleString("en-US")} entries tried. Worst request found: ${entries.length} entries, ${Buffer.byteLength(body)} bytes -> status ${r.status}, ${Buffer.byteLength(text).toLocaleString("en-US")} bytes`);
E
node biggest.mjs
cat > http.mjs <<'E'
import { request } from "node:http"; import { once } from "node:events";
const send = async (body, { type = "application/json", chunked = false, method = "POST" } = {}) => { const headers = { "Content-Type": type }; if (!chunked) headers["Content-Length"] = Buffer.byteLength(body); const q = request({ host: "127.0.0.1", port: 3000, path: "/api/lookup", method, headers, agent: false }); if (chunked) for (let i = 0; i < body.length; i += 65536) q.write(body.slice(i, i + 65536)); q.end(chunked ? undefined : body); const [s] = await once(q, "response"); let t = ""; s.setEncoding("utf8"); for await (const p of s) t += p; return { status: s.statusCode, text: t }; };
const asked = async () => Number(await (await fetch("http://127.0.0.1:3999/")).text()); const j = (x) => JSON.stringify({ identifiers: x }), CIN = "L17110MH1973PLC019786", cin = (i) => `U74999DL2020PTC${String(i).padStart(6, "0")}`;
const cases = { "900 tiny entries (the case from the review)": [j(Array(900).fill(1))], "51 short entries, one valid": [j([CIN, ...Array(50).fill("x")])], "2,001 bytes": [j([CIN]).padEnd(2001)], "4 MB, size stated": [j([CIN]).padEnd(4e6)], "4 MB, size not stated (chunked)": [j([CIN]).padEnd(4e6), { chunked: true }], "100,000 CINs": [j(Array(1e5).fill(CIN))],
  "900 levels of nesting": [`{"identifiers":[${"[".repeat(900)}${"]".repeat(900)}]}`], "50 entries of every kind": [j([CIN, "AAA-0565", ...Array.from({ length: 12 }, (_, i) => cin(i)), "x".repeat(101), "WRONG", "F06315", null, 5, [CIN], { a: 1 }, "", ...Array(26).fill("a,b")])], "26 valid": [j(Array.from({ length: 26 }, (_, i) => cin(i)))], "not JSON at all": ["identifiers=" + CIN], "a form": [j([CIN]), { type: "text/plain" }], "GET": ["", { method: "GET" }] };
for (const [name, [body, options]] of Object.entries(cases)) { const b4 = await asked(); const r = await send(body, options); console.log(name.padEnd(46), String(Buffer.byteLength(body)).padStart(8), "bytes ->", r.status, String(Buffer.byteLength(r.text)).padStart(6), "bytes | lookups:", (await asked()) - b4, r.status === 200 ? "" : "| " + r.text); if (/MADE-UP|api\.data|HIDDEN|node:|at /.test(r.text)) console.log("  LEAK?"); }
E
node fake-fix.mjs > fake-fix.log 2>&1 & FP=$!; sleep 2; echo; node http.mjs; kill $FP; echo "== server log:"; cat fake-fix.log
```

**description:** `Search for the largest possible reply, and send hostile requests to the local server over HTTP`

**timeout:** `600000`

</details>

<details>
<summary>Tool call 470 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\shots\fix-375.png · 14:34:03</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\shots\fix-375.png`

</details>

<details>
<summary>Output of tool call 469 · 14:35:47</summary>

```text
3,990,016 entries tried. Worst request found: 50 entries, 2000 bytes -> status 200, 61,779 bytes

900 tiny entries (the case from the review)        1817 bytes -> 400     46 bytes | lookups: 0 | {"error":"Send at most 50 entries at a time."}
  LEAK?
51 short entries, one valid                         241 bytes -> 400     46 bytes | lookups: 0 | {"error":"Send at most 50 entries at a time."}
  LEAK?
2,001 bytes                                        2001 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
4 MB, size stated                               4000000 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
4 MB, size not stated (chunked)                 4000000 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
100,000 CINs                                    2400017 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
900 levels of nesting                              1818 bytes -> 200   1969 bytes | lookups: 0 
50 entries of every kind                            661 bytes -> 200   9231 bytes | lookups: 14 
26 valid                                            641 bytes -> 400     55 bytes | lookups: 0 | {"error":"Send between 1 and 25 valid CINs or LLPINs."}
not JSON at all                                      33 bytes -> 400     55 bytes | lookups: 0 | {"error":"Send between 1 and 25 valid CINs or LLPINs."}
a form                                               41 bytes -> 415     37 bytes | lookups: 0 | {"error":"Send the request as JSON."}
GET                                                   0 bytes -> 405     18 bytes | lookups: 0 | Method not allowed
== server log:
CIN Checker is running at http://localhost:3000
Press Ctrl+C to stop.
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 470 · 14:35:47</summary>

*[Image: image/png, 354 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Automatic message from Claude Code · 14:35:47</summary>

```text
[Image: original 375x4291, displayed at 225x2576. Multiply coordinates by 1.67 to map to original image.]
```

</details>

**Progress note · 14:36:04**

The false "LEAK?" alarm came from my pattern matching "at most" instead of "at ", and my 60,000-byte size ceiling is too low, since a permitted request produced a 61,779-byte reply. I'm finding what makes the reply larger so the test uses the real worst case.



<details>
<summary>Tool call 471 · Bash: Show what the largest possible reply is made of, and how it depends on the entry limit · 14:36:07</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat >> biggest.mjs <<'E'
const count = new Map(); for (const e of entries) count.set(JSON.stringify(e), (count.get(JSON.stringify(e)) ?? 0) + 1); console.log("made of:"); for (const [e, n] of count) { const { size } = best.get(Buffer.byteLength(e)); console.log(`  ${n} x ${e} (${Buffer.byteLength(e)} bytes -> ${size})`); }
const shape = JSON.parse(text).results[0]; console.log(shape.errors.map((e) => e.code).join(", ")); console.log(JSON.stringify(shape));
for (const limit of [30, 35, 40, 50]) console.log(`with at most ${limit} entries: about ${(Math.max(...[...best.values()].map((b) => b.size)) * 0 + row.length * 0 + Math.round(from.length && (() => { let r = new Array(room + 1).fill(0); for (let n = 0; n < limit; n++) { const x = r.slice(); for (const o of options) for (let b = o.cost; b <= room; b++) x[b] = Math.max(x[b], r[b - o.cost] + o.gain); r = x; } return r[room]; })())).toLocaleString("en-US")} bytes`);
E
node biggest.mjs
```

**description:** `Show what the largest possible reply is made of, and how it depends on the entry limit`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 471 · 14:37:30</summary>

```text
4,002,016 entries tried. Worst request found: 50 entries, 2000 bytes -> status 200, 61,779 bytes
made of:
  31 x "OOOOIII1OOOIOIIO" (28 bytes -> 1213)
  17 x "IOIOIaO1I\u0001OO\u0001\u0001O\u0001\u0001\u0001I\u0001O" (58 bytes -> 1273)
  1 x "OIOIIII1OIIOI" (31 bytes -> 1219)
  1 x "OIaIOaa1Oa\u0001I\u0001\u0001aO\u0001\u0001OII" (48 bytes -> 1253)
CIN_CHARACTERS, CIN_LISTING, CIN_INDUSTRY, CIN_STATE, CIN_YEAR, CIN_TYPE, CIN_NUMBER
{"identifier":"OOOOIII1OOOIOIIO","outcome":"invalid","reason":null,"record":null,"errors":[{"code":"CIN_CHARACTERS","message":"A CIN has only letters and digits. Found an invisible character at position 13, an invisible character at position 15, an invisible character at position 16, and 2 more."},{"code":"CIN_LISTING","message":"Position 1 must be L (listed) or U (unlisted). Found \"O\"."},{"code":"CIN_INDUSTRY","message":"Positions 2–6 (industry code) must be 5 digits. Found \"OOOII\". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?"},{"code":"CIN_STATE","message":"Positions 7–8 (state code) must be 2 letters. Found \"I1\"."},{"code":"CIN_YEAR","message":"Positions 9–12 (year) must be 4 digits. Found \"OOOI\". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?"},{"code":"CIN_TYPE","message":"Positions 13–15 (company type) must be 3 letters. Found \"O\"."},{"code":"CIN_NUMBER","message":"Positions 16–21 (registration number) must be 6 digits. Found \"IIO\". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?"}]}
with at most 30 entries: about 38,624 bytes
with at most 35 entries: about 44,426 bytes
with at most 40 entries: about 50,206 bytes
with at most 50 entries: about 61,766 bytes
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 14:37:52**

The longest explanations come from invisible characters; the true ceiling is about 62 KB, not 155 KB. I'm making the test use that worst case and rechecking the false alarm.



<details>
<summary>Tool call 472 · Bash: Use the true worst case in the size test, rerun everything, and repeat the leak check with a correct pattern · 14:37:59</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit6.py"; cat >> "$S/edit6.py" <<'E'
edit("tests/lookup-api.test.js", [
('''    // The longest explanation one entry can get: every part is wrong, with every hint.
    const largest = await send(Array(50).fill('"OI""1"OI""1"1OI""""O'));
    assert.equal(largest.status, 200);
    assert.equal(largest.body.results[0].errors.length, 7);
    assert.ok(sizeOf(largest) < 60_000, `${sizeOf(largest)} bytes`); // about the size of the page itself
''', '''    // Close to the longest explanation an entry can get: every part of this CIN is wrong, with every
    // hint, and it has characters that cannot be seen (U+200B).
    const largest = await send(Array(50).fill("OOI\\u200BOI\\u200B1OIOI1\\u200B1OIOI\\u200BO"));
    assert.equal(largest.status, 200);
    assert.equal(largest.body.results[0].errors.length, 7);
    assert.ok(sizeOf(largest) < 63_000, `${sizeOf(largest)} bytes`); // about as much as loading the page once
'''),
])
E
python -X utf8 "$S/edit6.py"; cat > "$S/size.mjs" <<'E'
process.env.DATA_GOV_IN_API_KEY = "x"; const { POST } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/lookup.js");
const body = JSON.stringify({ identifiers: Array(50).fill("OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO") }); const r = await POST(new Request("http://x/", { method: "POST", headers: { "Content-Type": "application/json" }, body })); console.log("the test's worst case:", Buffer.byteLength(body), "bytes ->", Buffer.byteLength(await r.text()), "bytes");
E
node "$S/size.mjs"; wc -c public/index.html public/styles.css public/js/*.js | tail -1; npm test 2>&1 | grep -E "^\s*(✖|not ok)|^ℹ (tests|pass|fail|skipped)|AssertionError"
cd "$S"; sed -i 's#|node:|at /#|node:|\\n +at |file:|[A-Z]:\\\\\\\\#' http.mjs; node fake-fix.mjs > fake-fix.log 2>&1 & FP=$!; sleep 2; node http.mjs | grep -cE "LEAK"; kill $FP
```

**description:** `Use the true worst case in the size test, rerun everything, and repeat the leak check with a correct pattern`

**timeout:** `120000`

</details>

<details>
<summary>Tool call 473 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js · 14:38:00</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js`

**offset:** `20`

**limit:** `200`

</details>

<details>
<summary>Output of tool call 472 · 14:38:10</summary>

```text
edited tests/lookup-api.test.js LF
the test's worst case: 1617 bytes -> 60913 bytes
58938 total
ℹ tests 387
ℹ pass 386
ℹ fail 0
ℹ skipped 1
file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/http.mjs:6
for (const [name, [body, options]] of Object.entries(cases)) { const b4 = await asked(); const r = await send(body, options); console.log(name.padEnd(46), String(Buffer.byteLength(body)).padStart(8), "bytes ->", r.status, String(Buffer.byteLength(r.text)).padStart(6), "bytes | lookups:", (await asked()) - b4, r.status === 200 ? "" : "| " + r.text); if (/MADE-UP|api\.data|HIDDEN|node:|\n +at |file:|[A-Z]:\\\\.test(r.text)) console.log("  LEAK?"); }
                                                                                                                                                                                                                                                                                                                                                                   ^

SyntaxError: Invalid regular expression: missing /
    at compileSourceTextModule (node:internal/modules/esm/utils:318:16)
    at ModuleLoader.moduleStrategy (node:internal/modules/esm/translators:90:18)
    at #translate (node:internal/modules/esm/loader:435:20)
    at afterLoad (node:internal/modules/esm/loader:491:29)
    at ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:496:12)
    at #getOrCreateModuleJobAfterResolve (node:internal/modules/esm/loader:549:36)
    at afterResolve (node:internal/modules/esm/loader:597:52)
    at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:603:12)
    at node:internal/modules/esm/loader:622:32
    at TracingChannel.tracePromise (node:diagnostics_channel:362:14)

Node.js v24.16.0
0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
[This command modified 1 file you've previously read: tests\lookup-api.test.js. Call Read before editing.]
```

</details>

<details>
<summary>Output of tool call 473 · 14:38:11</summary>

```text
20	} from "./results.js";
21	
22	const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
23	const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
24	const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
25	const WAITING = { outcome: "waiting" }; // in place of an answer, while an identifier is being looked up
26	
27	const find = (id) => document.getElementById(id);
28	const textBox = find("identifiers");
29	const inputError = find("input-error");
30	const checkButton = find("check-button");
31	const exampleButton = find("example-button");
32	const results = find("results");
33	const resultsHeading = find("results-heading");
34	const attentionFilter = find("filter-attention");
35	const resultList = find("result-list");
36	const moreButton = find("more-button");
37	
38	let allEntries = []; // everything from the last check
39	let matchingEntries = []; // the entries that pass the filter
40	let shownCount = 0; // how many of those are on the page
41	let checkedText = null; // the exact text that gave the results on the page
42	let isDrawing = false; // true from pressing Check until the results are on screen
43	
44	// identifier → WAITING, or the answer from the register. It covers everything asked about since the
45	// page was opened, whatever is in the text box now. Nothing in here is asked about again (UX-4).
46	const registerResults = new Map();
47	
48	textBox.addEventListener("input", safely(handleTextChange));
49	checkButton.addEventListener("click", safely(checkOnce));
50	exampleButton.addEventListener("click", safely(fillExample));
51	moreButton.addEventListener("click", safely(showMore));
52	find("filter-all").addEventListener("change", safely(applyFilter));
53	attentionFilter.addEventListener("change", safely(applyFilter));
54	
55	// Wraps a function so that an unexpected error becomes a plain message.
56	// Results are hidden too, because they may be only half drawn.
57	function safely(action) {
58	  return async () => {
59	    try {
60	      await action();
61	    } catch (error) {
62	      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
63	      showInputError(UNEXPECTED_PROBLEM);
64	    }
65	  };
66	}
67	
68	// ---------- Checking ----------
69	
70	// Pressing the button again does nothing until the first press has finished.
71	async function checkOnce() {
72	  if (isBusy()) return;
73	  isDrawing = true;
74	  updateCheckButton();
75	  try {
76	    check();
77	    await nextPaint();
78	  } finally {
79	    isDrawing = false;
80	    updateCheckButton();
81	  }
82	}
83	
84	// Changed text can be checked straight away. Only text that still waits for the register cannot.
85	function isBusy() {
86	  const isWaiting = (entry) => registerResults.get(entry.normalized) === WAITING;
87	  return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));
88	}
89	
90	function updateCheckButton() {
91	  const busy = isBusy();
92	  checkButton.disabled = busy;
93	  checkButton.textContent = busy ? "Checking…" : "Check";
94	}
95	
96	function check() {
97	  // The year is worked out on every check, because a page can stay open past New Year.
98	  const text = textBox.value;
99	  const { error, entries, identifiersToLookUp } = checkList(text, currentYearInIndia());
100	  if (error) {
101	    showInputError(error.message);
102	    return;
103	  }
104	
105	  clearInputError();
106	  // Answers are kept while the page is open, so correcting one line does not look up
107	  // the others again. Failed lookups are forgotten, so they get another try.
108	  registerResults.forEach(({ outcome }, identifier) => {
109	    if (outcome === "unavailable") registerResults.delete(identifier);
110	  });
111	  allEntries = entries;
112	  showSummary();
113	  find("filter-all").checked = true;
114	  applyFilter();
115	
116	  checkedText = text; // only now, because everything above has worked
117	  setOutdated(false);
118	  results.hidden = false;
119	  resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
120	  resultsHeading.focus({ preventScroll: true });
121	
122	  // Not awaited, so the format results never wait for the register (REL-2).
123	  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
124	}
125	
126	function nextPaint() {
127	  return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
128	}
129	
130	// The user's text is never changed or removed (UX-3).
131	function showInputError(message) {
132	  clearResults();
133	  inputError.textContent = message;
134	  inputError.hidden = false;
135	  textBox.setAttribute("aria-invalid", "true");
136	  textBox.focus();
137	}
138	
139	function clearInputError() {
140	  inputError.hidden = true;
141	  inputError.textContent = "";
142	  textBox.removeAttribute("aria-invalid");
143	}
144	
145	// Old results stay while the user corrects the text, because they list the mistakes to fix.
146	// The browser fires "input" for typing, pasting, cutting and undoing, but not for our own changes.
147	function handleTextChange() {
148	  clearInputError();
149	  if (!results.hidden) setOutdated(textBox.value !== checkedText);
150	  updateCheckButton();
151	}
152	
153	function setOutdated(isOutdated) {
154	  find("outdated-notice").hidden = !isOutdated;
155	  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
156	}
157	
158	// Lookups that are still running carry on, and their answers are remembered.
159	function clearResults() {
160	  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back
161	  setOutdated(false);
162	  results.hidden = true;
163	  resultList.replaceChildren();
164	  updateCheckButton();
165	}
166	
167	function fillExample() {
168	  const wouldLoseText = textBox.value.trim() !== "" && textBox.value !== EXAMPLE;
169	  if (wouldLoseText && !window.confirm("Replace your text with the example?")) return;
170	  textBox.value = EXAMPLE;
171	  clearInputError();
172	  clearResults();
173	  textBox.focus();
174	}
175	
176	// ---------- The register ----------
177	
178	// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
179	// an earlier check is waiting for one and this check will share it. So there is never more than one
180	// request at a time for an identifier, and two replies can never disagree about it (UX-4).
181	async function startLookup(identifiers) {
182	  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
183	  if (needed.length === 0) return;
184	
185	  for (const identifier of needed) registerResults.set(identifier, WAITING);
186	  const answers = await lookUpRegister(needed); // never throws, and never waits for ever
187	  for (const answer of answers) registerResults.set(answer.identifier, answer);
188	  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
189	  showAnswers(needed);
190	}
191	
192	// Fills in the entries on the page that were waiting for these answers. There may be none, because
193	// the user may have checked something else since. Entries drawn later will use registerResults.
194	function showAnswers(identifiers) {
195	  const isAnswered = (entry) => identifiers.includes(entry.normalized);
196	  if (!allEntries.some(isAnswered)) return;
197	
198	  showRegisterSummary();
199	  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
200	    if (isAnswered(entry)) fillEntry(resultList.children[position], entry);
201	  });
202	}
203	
204	function showRegisterSummary() {
205	  find("register-summary").textContent = summarizeRegister(allEntries, registerResults);
206	}
207	
208	// ---------- Showing results ----------
209	
210	function showSummary() {
211	  const formatNumber = (number) => number.toLocaleString("en-US");
212	  find("summary").textContent = summarize(allEntries);
213	  showRegisterSummary();
214	  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
215	  find("filter-attention-text").textContent =
216	    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
217	}
218	
219	// Filters every entry, then starts again from the first 100 matches (UX-7).
```

</details>

**Progress note · 14:38:41**

The code reads cleanly, and I'm now updating four outdated statements plus the new limits in section 16.4 of requirements.md, leaving the approved sections above it untouched.



<details>
<summary>Tool call 474 · Bash: Correct the documents that describe the old behaviour and record the decisions and limits · 14:39:03</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit7.py"; cat >> "$S/edit7.py" <<'E'
edit("docs/architecture.md", [
('''**The same submission is never sent twice at once.** While its lookup is running, the Check button is off and says "Checking…". The code also ignores a click that arrives before the button is off, and starts no new lookup for a changed list that adds no new identifiers. The button comes back when the lookup finishes or fails, after 35 seconds at most.

**Changed text can be checked straight away.** The page then cancels the older request and ignores its reply, so late answers never appear beside the wrong text. The backend still finishes the older request, so numbers in both lists may be looked up twice.

**Checking the same text again** does not repeat successful lookups. The page remembers those answers until it is closed or reloaded. Failed lookups are tried again.
''', '''### When the text changes during a lookup (UX-4)

`app.js` keeps one record for each number it has asked about since the page was opened: "waiting", or its answer. The record does not depend on what is in the text box now. Pressing Check sends only the numbers that have no record yet:

| The number | What happens |
|---|---|
| Has no record | It is sent, and its record becomes "waiting" |
| Is waiting | It is not sent again. This check shares the lookup that is already running |
| Has an answer | It is not sent again. The answer is shown at once |
| Failed earlier | Its record is removed when Check is pressed, so it gets another try |

- **Earlier lookups are never cancelled,** because the backend would finish them anyway.
- **A late answer cannot replace newer results.** It goes into the record of its own number, and only entries with that number are drawn again.
- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It comes back when the last of those answers arrives or fails, after 35 seconds at most. Changed text can be checked straight away.

**What this does not cover:** another tab, a reloaded page and another visitor each have their own memory. After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
'''),
('''| Longer than 2,000 characters | 413 |
| Empty, unreadable, or more than 25 different valid identifiers | 400 |
''', '''| Larger than 2,000 bytes. One that states its size is refused without being read | 413 |
| More than 50 entries | 400 |
| Empty, unreadable, or more than 25 different valid identifiers | 400 |

**Why there is a limit of 50 entries:** explaining a mistake takes much more text than the mistake itself. Before this limit, a request of 1,817 characters with 900 tiny entries got a reply of 141,313. Now it gets a short refusal. 50 leaves room for 25 valid numbers and as many mistakes or repeats. The largest reply we could cause within the limits was 61,779 bytes, about as much as loading the page once.

**An entry longer than 100 characters** is invalid, as on the page (IN-12). It gets its own answer and does not stop the others.
'''),
('''| Someone skips our page | Validated again. Never more than 25 lookups per request | `api/lookup.js` |
''', '''| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request | `api/lookup.js` |
'''),
])

edit("README.md", [
('''**While a lookup is running,** the Check button is off, so the same list cannot be sent twice.
''', '''**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, only new numbers are sent. Those already being looked up are not asked about twice.
'''),
])

edit("CLAUDE.md", [
('''  - The Check button is off while the same text is being looked up (UX-4).
''', '''  - `app.js` keeps one record for each number: waiting, or its answer. A number that has a record is never sent again, even if the text has changed since (UX-4). See `docs/architecture.md`, section 4.
'''),
('''One bad entry gets its own answer and does not stop the others (IN-14). `src/register.js`''',
 '''One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries. `src/register.js`'''),
('''On 30 December 2026 there were 362 tests: 361 passed and 1 was skipped,''', '''On 30 December 2026 there were 387 tests: 386 passed and 1 was skipped,'''),
])

edit("docs/requirements.md", [
('''**Accepted by the developer**

| ID | What the approved text asks for | What was built |
|---|---|---|
| DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
''', '''**Decided by the developer on 30 December 2026**

| ID | The question | Decision |
|---|---|---|
| DATA-6 (SHOULD) | The approved text asks for the dataset's publication date, and to stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
| UX-4 | Whether changed text can be checked while a lookup is running | Yes. Earlier lookups keep running, and their answers are remembered until the page is closed or reloaded. A number that is being looked up, or already has an answer, is not sent again. Failed lookups get another try. Sharing answers between visitors is still deferred (REL-6) |
| OUT-5 | The approved explanation ends "so this year comes from the CIN". An LLPIN contains no year | An LLP shows "Not available", with "The register's date is not usable." |

**Messages changed by the developer on 30 December 2026.** Section 10 still has the first wording:

| Approved message | Shown |
|---|---|
| "The format is valid, but we could not check the register right now." | "The format is valid, but registration information could not be retrieved right now." |
| "The format is valid, but the register is receiving too many requests right now." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests." |
| "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page says "live" |
'''),
('''**Follows a later instruction from the developer**

| Approved message | Shown |
|---|---|
| "The format is valid, but we could not check the register right now." | "The format is valid, but registration information could not be retrieved right now." |
| "The format is valid, but the register is receiving too many requests right now." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests." |

''', '''**Limits on one request to the backend (IN-15)**

The developer asked for these limits. The first two numbers are our choice, and easy to change. The page itself sends at most 25 valid numbers, about 600 bytes.

| Limit | Why | If a request goes over it |
|---|---|---|
| 2,000 bytes | 50 CINs need about 1,200 | Refused, with no lookups |
| 50 entries | Room for 25 valid numbers and as many mistakes or repeats. T56 has 35. Without this limit, a very small request could cause a very large reply | Refused, with no lookups |
| 100 characters in one entry | The same rule as on the page (IN-12) | Only that entry is invalid. The others continue (IN-14) |

'''),
('''| OUT-5 | The explanation ends "so this year comes from the CIN". An LLP has no CIN | Shows "Not available" for an LLP, with "The register's date is not usable." |
''', '''| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
'''),
('''| T44 | T44 says that nothing on the page says "live". The approved "not found" message says "The copy is not live" | Uses the approved message, because it does not call the data live (DATA-3) |
''', ''),
('''| UX-4 | Whether changed text can be checked while a lookup is running | Yes. The older lookup is dropped. Only the same submission has to wait |
''', ''),
('''- The page remembers its own answers until it is closed or reloaded, so checking again repeats only failed lookups. Sharing answers between visitors is still deferred (REL-6).
- Test T89: when different text is checked during a lookup, only the newer answers are shown.
- Test T90: checking the same text again looks up only what failed.
''', '''- Test T89: when different text is checked during a lookup, only the newer answers are shown.
- Test T90: checking the same text again looks up only what failed.
'''),
])
E
python -X utf8 "$S/edit7.py"
echo "== requirements.md: which lines differ from the committed version, above section 16.4?"; diff <(git show HEAD:docs/requirements.md | tr -d '\r') <(tr -d '\r' < docs/requirements.md) | grep -E "^[0-9]"
echo "== old wording left anywhere?"; grep -rn "not live" public src api tests docs README.md CLAUDE.md | cut -c1-200
grep -rnE "2,000 characters|cannot be sent twice|older lookup is dropped|cancels the older|ignores its reply" docs README.md CLAUDE.md public api src tests | cut -c1-160
```

**description:** `Correct the documents that describe the old behaviour and record the decisions and limits`

</details>

<details>
<summary>Output of tool call 474 · 14:39:17</summary>

```text
edited docs/architecture.md LF
edited README.md CRLF
edited CLAUDE.md LF
edited docs/requirements.md LF
== requirements.md: which lines differ from the committed version, above section 16.4?
5c5
819c819
822a823,871
== old wording left anywhere?
docs/requirements.md:484:| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and 
docs/requirements.md:842:| "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page 
docs/research.md:174:**Main limitation: it is not live.** The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. **"Not foun
```

</details>

**Progress note · 14:39:24**

Only two lines differ from the committed version above section 16.4 (lines 5 and 819). The introduction still claims no new requirements, though it now records your decisions, so I'm reading the whole section next.



<details>
<summary>Tool call 475 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 14:39:24</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `817`

**limit:** `58`

</details>

<details>
<summary>Output of tool call 475 · 14:39:24</summary>

```text
817	### 16.3 Not yet known
818	
819	1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out
820	2. What exact attribution text does the open data licence require? (DATA-7)
821	3. What do `ULL`, `FLC` and `PLN` officially mean?
822	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
823	
824	### 16.4 How the register lookup compares with this document
825	
826	Written on 30 December 2026. **Everything above this section is the approved wording, unchanged,** apart from the status line and the answer in section 16.3. This section is a record, not a new set of requirements.
827	
828	**Decided by the developer on 30 December 2026**
829	
830	| ID | The question | Decision |
831	|---|---|---|
832	| DATA-6 (SHOULD) | The approved text asks for the dataset's publication date, and to stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
833	| UX-4 | Whether changed text can be checked while a lookup is running | Yes. Earlier lookups keep running, and their answers are remembered until the page is closed or reloaded. A number that is being looked up, or already has an answer, is not sent again. Failed lookups get another try. Sharing answers between visitors is still deferred (REL-6) |
834	| OUT-5 | The approved explanation ends "so this year comes from the CIN". An LLPIN contains no year | An LLP shows "Not available", with "The register's date is not usable." |
835	
836	**Messages changed by the developer on 30 December 2026.** Section 10 still has the first wording:
837	
838	| Approved message | Shown |
839	|---|---|
840	| "The format is valid, but we could not check the register right now." | "The format is valid, but registration information could not be retrieved right now." |
841	| "The format is valid, but the register is receiving too many requests right now." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests." |
842	| "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page says "live" |
843	
844	**The limit of 25 (IN-11, IN-15, T42)**
845	
846	This follows the approved text. It is written down here because an earlier draft of this section described it wrongly. The page sends the first 25 different valid identifiers and marks the rest "Not checked". A request sent straight to the backend with more than 25 different valid identifiers is refused, with no lookups.
847	
848	**Limits on one request to the backend (IN-15)**
849	
850	The developer asked for these limits. The first two numbers are our choice, and easy to change. The page itself sends at most 25 valid numbers, about 600 bytes.
851	
852	| Limit | Why | If a request goes over it |
853	|---|---|---|
854	| 2,000 bytes | 50 CINs need about 1,200 | Refused, with no lookups |
855	| 50 entries | Room for 25 valid numbers and as many mistakes or repeats. T56 has 35. Without this limit, a very small request could cause a very large reply | Refused, with no lookups |
856	| 100 characters in one entry | The same rule as on the page (IN-12) | Only that entry is invalid. The others continue (IN-14) |
857	
858	**Where the approved text does not settle something**
859	
860	| ID | The question | What the application does |
861	|---|---|---|
862	| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
863	| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
864	| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |
865	
866	**Additions that nobody has asked for or approved yet**
867	
868	- The backend never follows a redirect from data.gov.in, because that could send the key to another site.
869	- The page stops waiting for the backend after 35 seconds.
870	- Test T89: when different text is checked during a lookup, only the newer answers are shown.
871	- Test T90: checking the same text again looks up only what failed.
872	
873	## 17. Where the assignment and research conflict
874	
```

</details>

<details>
<summary>Tool call 476 · Grep: 16\.4|new requirement|UX-4|387 tests|50 entries · 14:39:24</summary>

**pattern:** `16\.4|new requirement|UX-4|387 tests|50 entries`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**output_mode:** `content`

</details>

<details>
<summary>Output of tool call 476 · 14:39:24</summary>

```text
57:  - Approved behaviour is in `docs/requirements.md`. Section 16.4 there records the differences, and nothing in it is a new requirement.
59:  - `app.js` keeps one record for each number: waiting, or its answer. A number that has a record is never sent again, even if the text has changed since (UX-4). See `docs/architecture.md`, section 4.
60:  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries. `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total, and it stops when rate limited.
64:- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 387 tests: 386 passed and 1 was skipped, because Windows did not allow a link to a single file.
```

</details>

**Progress note · 14:39:44**

I'm updating the introduction and the matching line in CLAUDE.md, and adding a note that the limits of 25 numbers and 3 at a time apply per check, so separate lists checked in quick succession run side by side.



<details>
<summary>Tool call 477 · Bash: Finish the document corrections and show them in context · 14:39:49</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit8.py"; cat >> "$S/edit8.py" <<'E'
edit("docs/requirements.md", [
('''apart from the status line and the answer in section 16.3. This section is a record, not a new set of requirements.
''', '''apart from the status line and the answer in section 16.3. This section records where the application differs from it, and what the developer has decided since. Where the two disagree, follow this section.
'''),
])
edit("docs/architecture.md", [
('''**What this does not cover:** another tab, a reloaded page and another visitor each have their own memory. After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
''', '''**What this does not cover:**

- Another tab, a reloaded page and another visitor each have their own memory.
- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
'''),
])
edit("CLAUDE.md", [
('''Section 16.4 there records the differences, and nothing in it is a new requirement.''', '''Section 16.4 there records the differences and the developer's later decisions, and comes first where the two disagree.'''),
('''A number that has a record is never sent again, even if the text has changed since (UX-4). See''', '''A number with a record is not sent again, even if the text has changed since (UX-4). A failed one loses its record at the next check. See'''),
])
E
python -X utf8 "$S/edit8.py"; sed -n 53,66p CLAUDE.md; echo ...; sed -n 118,152p docs/architecture.md; grep -n "While a lookup is running" README.md
```

**description:** `Finish the document corrections and show them in context`

</details>

<details>
<summary>Output of tool call 477 · 14:41:34</summary>

````text
edited docs/requirements.md LF
edited docs/architecture.md LF
edited CLAUDE.md LF
  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
- **Hosting test:** done on 30 December 2026. Vercel's Mumbai servers can reach data.gov.in. `api/hosting-check.js` is temporary: report before removing it.
- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
  - `public/js/lookup.js` sends up to 25 valid numbers to our backend. It never throws: a failure becomes `unavailable`.
  - Approved behaviour is in `docs/requirements.md`. Section 16.4 there records the differences and the developer's later decisions, and comes first where the two disagree.
  - The register's listing, state and year come first, with the CIN's value in a note (OUT-3). The register's class is shown beside the decoded type (OUT-4).
  - `app.js` keeps one record for each number: waiting, or its answer. A number with a record is not sent again, even if the text has changed since (UX-4). A failed one loses its record at the next check. See `docs/architecture.md`, section 4.
  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries. `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total, and it stops when rate limited.
  - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid.
  - The key is part of every data.gov.in address. Never log or return an address or an error's own message.
- **Run it:** `npm start`, then open http://localhost:3000. It reads `.env` if there is one. `scripts/dev-server.js` is for development only.
- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 387 tests: 386 passed and 1 was skipped, because Windows did not allow a link to a single file.
- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover the design. `tests/app.test.js` runs the real `app.js` on a small pretend page.
- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
...
8. **Combine.** Line 1 gains its name, status and class. Its listing, state and year now come from the register too. Line 2 gains its name, status, state and year. Each detail is labelled "From register" or "Decoded from CIN".

**When the register and the CIN differ,** the register's value comes first, and a note gives the CIN's, such as "The CIN indicates the year as 2006." If the register has no usable value, the CIN's is used.

### When the text changes during a lookup (UX-4)

`app.js` keeps one record for each number it has asked about since the page was opened: "waiting", or its answer. The record does not depend on what is in the text box now. Pressing Check sends only the numbers that have no record yet:

| The number | What happens |
|---|---|
| Has no record | It is sent, and its record becomes "waiting" |
| Is waiting | It is not sent again. This check shares the lookup that is already running |
| Has an answer | It is not sent again. The answer is shown at once |
| Failed earlier | Its record is removed when Check is pressed, so it gets another try |

- **Earlier lookups are never cancelled,** because the backend would finish them anyway.
- **A late answer cannot replace newer results.** It goes into the record of its own number, and only entries with that number are drawn again.
- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It comes back when the last of those answers arrives or fails, after 35 seconds at most. Changed text can be checked straight away.

**What this does not cover:**

- Another tab, a reloaded page and another visitor each have their own memory.
- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.

## 5. The backend request

`POST /api/lookup`

```json
{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
```

The reply has one result for each different valid identifier, and one for each entry that is not valid:

79:**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, only new numbers are sent. Those already being looked up are not asked about twice.
````

</details>

### Claude · 30 December 2026, 14:41:38 IST

One correction to my own wording: only your decisions should override the approved text, not everything in that section. Then the final verification pass on exactly the files as they now stand.

<details>
<summary>Tool call 478 · Bash: Final verification: whole suite, clean copy, all browser checks and hostile requests · 14:41:48</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit9.py"; cat >> "$S/edit9.py" <<'E'
edit("docs/requirements.md", [
('''This section records where the application differs from it, and what the developer has decided since. Where the two disagree, follow this section.
''', '''This section records where the application differs from it. The developer's decisions below replace the older text. Everything else here is only a record.
'''),
])
edit("CLAUDE.md", [
('''Section 16.4 there records the differences and the developer's later decisions, and comes first where the two disagree.''', '''Section 16.4 there records the differences. The developer's decisions in it replace the older text.'''),
])
E
python -X utf8 "$S/edit9.py"
echo "== full suite, 3 runs"; for i in 1 2 3; do npm test > "$S/final$i.txt" 2>&1; echo "exit $? | $(grep -E '^ℹ (tests|pass|fail|cancelled|skipped|todo)' "$S/final$i.txt" | sed 's/ℹ //' | tr '\n' ',')"; done
grep -E "SKIP|# " "$S/final3.txt" | head -3
echo "== per file"; for f in tests/*.test.js; do echo "$(basename $f): $(node --test $f 2>&1 | grep -E '^ℹ (tests|pass|fail|skipped)' | sed 's/ℹ //' | tr '\n' ',')"; done
echo "== in a clean copy, without .env or anything untracked by us"; rm -rf "$S/clean"; mkdir "$S/clean"; cp -r public src api scripts tests package.json "$S/clean/"; (cd "$S/clean" && npm test 2>&1 | grep -E "^ℹ (tests|pass|fail|skipped)" | tr '\n' ' '); echo
cd "$S"; node fake-flight.mjs > ff.log 2>&1 & FP=$!; sleep 2; echo "== six scenarios in Chrome: $(node six.mjs | grep -E 'FAIL|passed')"; kill $FP; sleep 1
node fake-fix.mjs > fake-fix.log 2>&1 & FP=$!; sleep 2; echo "== register behaviour: $(node page-fix.mjs | grep -E 'FAIL|passed')"; curl -s "http://127.0.0.1:3999/?mode=normal" >/dev/null; node regress2.mjs > r2.out 2>&1; echo "== page regression: $(grep -c '^ok' r2.out) ok, $(grep -c '^FAIL' r2.out) failed"; node behave.mjs > b.out 2>&1; echo "== oldest checks: $(grep -c '^ok' b.out) ok, failed: $(grep '^FAIL' b.out | cut -c1-60)"
python -X utf8 - <<'E'
s=open("http.mjs",encoding="utf-8").read(); i=s.index("if (/MADE-UP"); j=s.index('console.log("  LEAK?");',i)
s=s[:i]+r'if (["MADE-UP","api.data","HIDDEN","node:","file:","\n    at "].some((x) => r.text.includes(x))) '+s[j:]; open("http.mjs","w",encoding="utf-8").write(s)
E
node http.mjs > http.out; echo "== hostile requests: $(grep -c 'bytes ->' http.out) sent, private data in $(grep -c LEAK http.out) replies"; kill $FP; rm -rf chrome-* clean; netstat -ano | grep -E ":(3000|3999) .*LISTEN" || echo "ports 3000 and 3999 free"
```

**description:** `Final verification: whole suite, clean copy, all browser checks and hostile requests`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 478 · 14:44:19</summary>

```text
edited docs/requirements.md LF
edited CLAUDE.md LF
== full suite, 3 runs
exit 0 | tests 387,pass 386,fail 0,cancelled 0,skipped 1,todo 0,
exit 0 | tests 387,pass 386,fail 0,cancelled 0,skipped 1,todo 0,
exit 0 | tests 387,pass 386,fail 0,cancelled 0,skipped 1,todo 0,
  ﹣ a file link to the outside (3.0952ms) # this computer does not allow file links (EPERM)
== per file
app.test.js: tests 26,pass 26,fail 0,skipped 0,
dev-server.test.js: tests 18,pass 17,fail 0,skipped 1,
identifiers.test.js: tests 97,pass 97,fail 0,skipped 0,
list.test.js: tests 68,pass 68,fail 0,skipped 0,
lookup-api.test.js: tests 42,pass 42,fail 0,skipped 0,
lookup.test.js: tests 12,pass 12,fail 0,skipped 0,
register.test.js: tests 46,pass 46,fail 0,skipped 0,
results.test.js: tests 78,pass 78,fail 0,skipped 0,
== in a clean copy, without .env or anything untracked by us
ℹ tests 387 ℹ pass 386 ℹ fail 0 ℹ skipped 1 
== six scenarios in Chrome: 27 of 27 passed
== register behaviour: 47 of 47 passed
== page regression: 82 ok, 0 failed
== oldest checks: 53 ok, failed: FAIL only registration wording is the disclaimer  -> ["etail
== hostile requests: 12 sent, private data in 0 replies
ports 3000 and 3999 free
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

*[30 December 2026, 14:44:22 IST: Claude Code shortened its working memory here. The conversation itself continues.]*
