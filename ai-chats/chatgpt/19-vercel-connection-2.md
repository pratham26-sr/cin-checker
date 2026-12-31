# Vercel Connection (2)

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 30 December 2026, 13:28:08 IST |
| Messages | 10 from the user, 11 from ChatGPT |
| Share link | <https://chatgpt.com/share/6b35f0fa-7328-83ee-afbd-bc2fb6b0198a> |
| Conversation ID | `6b34b990-a3dc-83ee-a101-674433d6adc5` |

Exported with a browser extension on 31 December 2026. The export does not contain times for single messages. Everything below the line is the export, unchanged.

---

ASSISTANT

Paste this into Claude Code. This authorizes **corrective implementation and testing only**—not committing, pushing, or deploying.

> **writing · standard**
>
> We need to implement the approved requirements corrections identified in the latest audit of the CIN Checker.
>
> **This is implementation and testing only. Do not stage, commit, push, merge, or deploy anything.** Leave all changes unstaged and uncommitted.
>
> ## 1. Before making changes
>
> - Inspect the current working tree and relevant source files.
> - Read the **last committed version** of `requirements.md` to establish the approved requirements. Do not treat recently edited Section 16.4 as approved wording.
> - Inspect the current implementation and existing tests before changing anything.
> - Do not modify the chat export or export script. Keep both excluded from all changes.
>
> ## 2. Required corrections
>
> ### A. UX-4 — Prevent duplicate submissions (MUST)
>
> Prevent the same submission from being sent multiple times while a lookup is running.
>
> - Disable or otherwise guard the Check action while a submission is in progress.
> - Ensure repeated clicks cannot trigger additional backend requests.
> - Restore the ability to submit when the current operation finishes or fails.
> - Handle errors without leaving the interface permanently locked.
>
> Add a regression test that simulates repeated clicks during a slow lookup and verifies that only one submission is sent.
>
> ### B. OUT-3 — Register value must be primary (MUST)
>
> Follow the approved wording:
>
> "If the register and the CIN disagree on listing status, state or year, show the register value and a note giving the CIN's value."
>
> The register value must be the primary displayed value. The decoded CIN value must appear in a note.
>
> For example, if the register says the year is 2008 but the CIN encodes 2006:
> - Primary year: 2008 (register value).
> - Note: "The CIN indicates the year as 2006."
>
> Apply the same principle to listing status and state wherever applicable. Do not silently discard either value.
>
> Add tests for disagreements in year, state and listing status.
>
> ### C. OUT-4 — Show register class and decoded type together (MUST)
>
> Follow the approved wording:
>
> "For companies, show the register's class and the decoded type together. They describe different things: a Section 8 company may be class 'Private' but type 'Not-for-profit'."
>
> Do not replace or discard the register's class with the decoded type.
>
> Display both clearly, for example:
> - Class in the register: Private
> - Decoded type: Not-for-profit
>
> Add tests confirming that both values are displayed when available.
>
> ### D. OUT-5 — Explain unusable register dates (MUST)
>
> Follow the approved wording:
>
> "Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: 'The register's date is not usable, so this year comes from the CIN'."
>
> Implement all these conditions:
> - Reject impossible dates.
> - Reject future dates.
> - Reject dates before 1850.
> - Show the decoded CIN year instead.
> - Preserve the applicable CIN-18 warning.
> - Display the exact explanatory message specified above.
>
> Add tests for each invalid-date category and a valid register date.
>
> ### E. DATA-1 — Label register-sourced company name (MUST)
>
> The approved requirement says the company name and status must be labelled as coming from the register.
>
> The status already has a register-source indication, but the company name does not.
>
> Add a clear "From register" label to the company name as well. Ensure the source label is understandable and consistent for both name and status.
>
> Add or update tests.
>
> ### F. IN-14 — Invalid entries must not block valid entries (MUST)
>
> A single invalid identifier must not prevent other valid identifiers in the same backend request from being processed.
>
> Currently, the backend rejects the entire request if it contains an invalid entry. Correct this.
>
> - Validate entries individually on the backend.
> - Process valid identifiers normally.
> - Return a clear per-entry outcome for invalid identifiers.
> - Do not send invalid identifiers to data.gov.in.
> - Preserve the existing maximum of 25 lookups.
> - Do not weaken validation or security controls.
>
> Add tests covering a mixed request containing valid and invalid identifiers. Verify that valid entries are still looked up and invalid entries receive an appropriate outcome.
>
> ## 3. Clarify output behavior against approved requirements
>
> Inspect the last committed requirements, particularly Section 8, before changing this behavior.
>
> Resolve these two issues based on the actual approved wording:
>
> 1. When no register record exists, determine whether the company name and status must explicitly display "Not available". Do not silently omit a required output.
> 2. For identifiers beyond the 25-lookup limit, distinguish "Not checked" from "Not available". An identifier that was never looked up must not appear to have been checked and found unavailable.
>
> Make the implementation, requirements documentation and tests consistent with the approved wording. If the wording genuinely conflicts, report the exact conflict rather than inventing a new requirement.
>
> ## 4. Preserve the 25-lookup limit (T42)
>
> Keep the existing maximum of 25 lookups.
>
> Do not change the backend to accept more than 25 lookups. Ensure the frontend's handling of entries beyond the limit is consistent with the approved requirements and clearly communicates that they were not checked.
>
> Correct Section 16.4 if it currently describes an unapproved or contradictory behavior. Do not present newly written wording as previously approved.
>
> ## 5. DATA-6 — Dataset publication date
>
> For now, the omission of a publication-date display is accepted as a SHOULD-level deviation.
>
> Do not add an invented or hardcoded publication date. Keep any dataset coverage information accurate and clearly distinguish it from a publication date or a guarantee of data freshness.
>
> ## 6. README and documentation
>
> Update `README.md` and relevant documentation so they accurately describe the implementation.
>
> In particular:
> - Do not imply that the register lookup is already live on Production.
> - Explain that Production requires its own `DATA_GOV_IN_API_KEY` configuration before lookups can work there.
> - Mention the limitation that repeated requests are not yet protected by a configured hosting-level rate limit.
> - Ensure the documented output behavior reflects the corrections above.
> - Keep the Preview/Production distinction accurate.
>
> Do not claim that a feature has been tested on Vercel unless it actually has.
>
> ## 7. Testing
>
> After implementation:
>
> 1. Run the complete automated test suite.
> 2. Run relevant frontend and backend regression tests.
> 3. Run the existing security and malicious-input tests.
> 4. Run the outstanding real-data checks T25–T29 and T53, if they can be performed safely with a small number of requests. Do not generate unnecessary API traffic or expose the API key.
> 5. Report any skipped tests and explain why.
> 6. Check that no secrets, identifiers or sensitive request data are exposed in logs or browser responses.
>
> Do not weaken, delete or rewrite existing tests merely to make them pass.
>
> ## 8. Final report — no Git operations
>
> When finished, report:
>
> - Every file changed and why.
> - How each required correction was implemented.
> - Any requirement ambiguity that remains unresolved.
> - Automated test results, including passed, failed and skipped counts.
> - Results of T25–T29 and T53, including any that could not be run.
> - Any remaining known risks or deviations.
> - Confirmation that the chat export and export script were left untouched.
> - Confirmation that all changes remain unstaged and uncommitted.
>
> **Strict boundaries:**
> - Do not stage files.
> - Do not commit.
> - Do not push.
> - Do not merge into `main`.
> - Do not deploy to Vercel.
> - Do not modify Production settings or environment variables.
> - Do not modify the chat export or export script.
>
> Stop after reporting the results and wait for my review.

Once Claude finishes, share its report and changed-file summary here. We'll review the actual diff before approving any Git operation.

---

USER

continuing from previous chat

---

ASSISTANT

Yes, we're continuing the **FileSure CIN Checker** development from where we left off.

The immediate next step is to give Claude Code the corrective implementation prompt I just prepared.

Our current boundaries remain:

- **Production (`main`\) stays untouched.**
- All corrective work happens on `hosting-test`.
- Claude can modify code, documentation and tests.
- No staging, committing, pushing, merging or deploying without your approval.
- The chat export and export script must remain untouched.

The corrections we asked Claude to implement are UX-4, OUT-3, OUT-4, OUT-5, DATA-1 and IN-14, plus the output/documentation clarifications.

**Send the prompt to Claude and paste its response here.** I'll review its implementation report and then we'll inspect the actual changes before approving anything.

---

USER

All six corrections (A–F) are in and tested, and the approved wording is restored. Nothing is staged, committed, pushed or deployed.

## How each correction works

|               | What happens now                                                                                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. UX-4**   | Check turns off and says "Checking…" while the same text is being looked up. Five clicks during a slow lookup send one request. The button comes back after success or failure, within about 35 seconds. |
| **B. OUT-3**  | The register's listing, state and year come first. A note gives the CIN's value, such as "The CIN indicates the year as 2006."                                                                           |
| **C. OUT-4**  | "Class in the register" is shown with "Company type", which is labelled as decoded from the CIN.                                                                                                         |
| **D. OUT-5**  | Impossible, future and pre-1850 dates are rejected, with your exact explanation and the CIN's warning kept. The old code also accepted dates later this year; that's fixed.                              |
| **E. DATA-1** | Name and status are both labelled "From register".                                                                                                                                                       |
| **F. IN-14**  | Each bad entry gets its own answer listing what is wrong. Valid entries are still looked up, and bad ones never reach data.gov.in.                                                                       |

**Section 3:** the approved text settles both questions.

- **No record, or a failed lookup:** name and status say "Not available".
- **Past the limit of 25:** they say "Not checked", and so do an LLP's state and year.

**T42 and DATA-6:** the limit of 25 is unchanged, and I added no publication date.

## Test results

- **Automated:** 362 tests: 361 passed, 0 failed and 1 skipped. The skipped one needs a file link, which Windows blocks on this computer.
- **Older tests:** the last committed CIN, list and wording tests all pass unchanged (210 of 210). I did rewrite some of today's uncommitted tests, because they checked the behaviour you asked me to change.
- **Deliberate mistakes:** the tests caught 41 of 44. I added a test for one of the others and confirmed it works. The other two make no visible difference.
- **Chrome:** 47 new checks and 82 regression checks passed. In the oldest set, 53 of 54 passed; the other one expects the page never to mention a register.
- **Security:** hostile requests made no unwanted lookups. The key and technical details appeared in no reply or log, and logs contain no identifiers. Replies do repeat the numbers that were sent, so they can be matched.

**Real data:** I sent one submission of six numbers, and all six matched.

| Test                        | Result                                                         |
| --------------------------- | -------------------------------------------------------------- |
| T25 `U99999MH2020PTC999999` | Not found; CIN details still shown                             |
| T26 `ZZZ-9999`              | Not found; name, state and year "Not available"                |
| T27 `L27106CT1999PLC013756` | Not found, with the note about missing Chhattisgarh companies  |
| T28 `U14107ML2006PTC008239` | Found: 2008, with a note that the CIN says 2006                |
| T29 `U99999DL9999PLC905030` | Found: 9999 with its warning and the unusable date explanation |
| T53 `AAA-0072`              | Found: "Strike Off", still "Valid format"                      |

## Files changed in this task

- **Backend:** api/lookup.js for F, and src/register.js for C and D.
- **Page:** app.js for A. results.js, index.html and styles.css for wording, labels and layout.
- **Tests:** app.test.js is new and runs the real page code. I also updated `register.test.js`, `lookup-api.test.js` and `results.test.js`.
- **requirements.md:** the approved text is back, except for the status line and one answered question. Section 16.4 is now only a record of differences.
- **README.md, architecture.md, CLAUDE.md:** these now say the lookup isn't live, Production needs its own key, and repeated requests aren't limited.

## Unclear in the approved wording

1. **OUT-5 and LLPs:** "so this year comes from the CIN" can't apply to an LLP. It shows "Not available" and "The register's date is not usable."
2. **T44 and the "not found" message:** T44 says nothing on the page may say "live", but the approved message says "The copy is not live". I used the approved message.
3. **Failed lookups:** I kept your later wording, "could not be retrieved".

## Remaining risks

- **Vercel:** the lookup hasn't run there yet.
- **Shared quota:** there is no hosting rate limit. Changing the text during a lookup can also look up the same numbers twice.
- **Log wording:** a missing or refused key is logged as `key_missing` or `http_403`, not described "as a setup problem".
- **Not tested:** Safari, Firefox, real phones and screen readers.

## Git status

- You're on `hosting-test`, still at `451cfd7`, with nothing staged. There are 14 changed and 7 new project files.
- The chat export and export script are untouched.
- `main` is still at `be87d0a`, and `/api/lookup` doesn't exist in Production. I changed nothing on Vercel.

I've stopped here for your review.

---

ASSISTANT

Good. This is a substantial improvement, and the six corrections appear to have been implemented and tested. However, **I would not approve a commit yet.** There are a few things we should verify in the actual code rather than relying only on Claude's summary.

### My review

(Looks good so far) The following are encouraging:

- UX-4 prevents repeated clicks from sending duplicate requests for the same text.
- OUT-3 now correctly prioritizes register values.
- OUT-4 preserves both company class and decoded type.
- OUT-5 handles invalid dates.
- IN-14 allows valid entries to proceed alongside invalid ones.
- The real-data tests demonstrate that the register lookup and discrepancy handling work.

### Four things I want to inspect

1\. **Duplicate submissions:** Claude says changing the text during a lookup can trigger another lookup. We should inspect whether this is acceptable under UX-4 or whether the requirement demands a broader submission lock.

2\. **Requirements changes:** It says `requirements.md` has the approved text restored, except for a status line and one answered question. I want to see exactly what those changes are and confirm they don't silently alter approved requirements.

3\. **Security and privacy:** The API response repeats submitted identifiers. We should verify that this is intentional, necessary for matching results, and does not expose anything beyond what the user submitted.

4\. **Unresolved wording:** OUT-5 for LLPs, T44's "copy is not live" wording, and failed-lookup wording need to be compared against the last committed requirements. We shouldn't invent new interpretations.

### Next step: inspect the actual diff

Give Claude this prompt:

> **writing · standard**
>
> The implementation report is received. Do not make any further code or documentation changes yet.
>
> I want a read-only review of the actual working-tree changes before approving anything.
>
> 1. Show the complete `git status --short`.
> 2. Show the complete diff against HEAD, including new untracked files. Do not omit files or truncate important changes.
> 3. For `requirements.md`, compare the current version with the last committed version. Identify every changed line and explain why it changed. Specifically identify the status-line change and the answered question mentioned in your report.
> 4. Show the exact implementation of the UX-4 submission guard. Explain what happens if the user edits the input while a lookup is running and clicks Check again. Compare this behavior with the approved UX-4 wording.
> 5. Show the API response structure for valid, invalid, not-found and unavailable entries. Explain why submitted identifiers are repeated in responses and verify that no secrets or unrelated data are exposed.
> 6. Show the exact OUT-5 behavior for LLPs and explain how it follows the approved requirements.
> 7. Quote the approved wording and current implementation for T44 and failed-lookup messages. Identify any unresolved conflict.
> 8. Explain the 41/44 deliberate-mistake test result. Identify all three cases, their mitigations and the evidence that the two remaining cases have no visible impact.
> 9. Confirm whether any tests were removed or weakened, and identify exactly which tests were rewritten.
> 10. Confirm that the chat export and export script remain untouched.
>
> Do not stage, commit, push, merge, deploy, or modify any files. Do not change Vercel settings.
>
> This is a review only. Stop after providing the evidence.

**Why this step matters:** passing tests tells us the implementation behaves as tested; inspecting the diff tells us whether it implements the requirements we actually approved.

Once you share Claude's read-only review, we'll decide whether the code is ready for a Preview deployment. Production remains untouched.

---

USER

**My recommendation: don't approve yet.** This review found one case where UX-4 isn't fully met (section 4) and a small gap in one test I rewrote (section 9). File fingerprints from before and after are identical, so nothing in the project changed.

## 1. `git status --short`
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
?? ai-chats/claude-code/
?? api/lookup.js
?? public/js/lookup.js
?? scripts/export_claude_chats.py
?? src/register.js
?? tests/app.test.js
?? tests/lookup-api.test.js
?? tests/lookup.test.js
?? tests/register.test.js

```

## 2. Complete diff

It's 2,387 lines, too long to read here, so I saved it untruncated outside the project, in a temporary folder:

`C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\complete.diff`

Applying it to a clean copy of the last commit reproduces every project file. It leaves out only your chat export and export script, which I haven't changed.

| Changed                    | + / −   | New                        | +   |
| -------------------------- | ------- | -------------------------- | --- |
| `CLAUDE.md`                | 14 / 5  | `api/lookup.js`            | 79  |
| `README.md`                | 87 / 10 | `public/js/lookup.js`      | 33  |
| `docs/architecture.md`     | 69 / 30 | `src/register.js`          | 143 |
| `docs/requirements.md`     | 41 / 2  | `tests/app.test.js`        | 186 |
| `package.json`             | 1 / 1   | `tests/lookup-api.test.js` | 204 |
| `public/index.html`        | 3 / 0   | `tests/lookup.test.js`     | 81  |
| `public/js/app.js`         | 89 / 9  | `tests/register.test.js`   | 281 |
| `public/js/list.js`        | 1 / 1   |                            |     |
| `public/js/results.js`     | 112 / 8 |                            |     |
| `public/styles.css`        | 26 / 1  |                            |     |
| `scripts/dev-server.js`    | 26 / 0  |                            |     |
| `tests/dev-server.test.js` | 40 / 4  |                            |     |
| `tests/results.test.js`    | 229 / 0 |                            |     |
| `vercel.json`              | 2 / 1   |                            |     |

## 3. `requirements.md`: every changed line

| Line                    | Change                                                                                                                                                                                                        | Why                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 5 (status line)         | Added: "Section 16.4 compares the finished register lookup with this document"                                                                                                                                | Points to the new section                  |
| 819 (answered question) | After "Does the API work from a free host with servers in India? (REL-5)", added: "**Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out" | Your hosting test answered it              |
| 824–862                 | New section 16.4 (39 lines)                                                                                                                                                                                   | Records differences from the approved text |

Section 16.4 contains:

- the DATA-6 deviation you accepted
- how the limit of 25 works, correcting my earlier mistake
- the two reworded failure messages
- five points the approved text doesn't settle: OUT-5, OUT-3, T44, ST-4 and UX-4
- five additions nobody has approved yet

No other line differs. The UX-4 row says "Only the same submission has to wait", which section 4 shows isn't always true.

## 4. UX-4 guard
```js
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

function isBusy() {
  return isDrawing || (currentLookup !== null && textBox.value === checkedText);
}

function updateCheckButton() {
  checkButton.disabled = isBusy();
  checkButton.textContent = isBusy() ? "Checking…" : "Check";
}

// at the start of startLookup():
  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
  const isAsked = (identifier) => currentLookup?.identifiers.includes(identifier);
  if (needed.length > 0 && needed.every(isAsked)) return; // the lookup in progress will answer these (UX-4)
  cancelLookup();

```

If the user edits the text, the button turns on again straight away. I measured what happens next with real clicks in Chrome, during a slow lookup:

| What the user does                                     | Requests from page to backend                              | Meets UX-4?                      |
| ------------------------------------------------------ | ---------------------------------------------------------- | -------------------------------- |
| Same text, 6 clicks                                    | 1                                                          | Yes                              |
| Adds blank lines or spaces                             | 1                                                          | Yes                              |
| Removes a line                                         | 1                                                          | Yes                              |
| Adds a new number                                      | 2; the numbers already being looked up are asked for again | Yes, it's a different submission |
| **Checks A, then B, then A again**                     | 3; A is sent twice                                         | **No, read strictly**            |
| **Checks A, empties the box and checks, then A again** | 2; A is sent twice                                         | **No, read strictly**            |

**Approved wording:** "Prevent the same submission from being sent twice while it is running."

In the last two cases the page drops the first lookup, but the backend is still working on it when A is sent again. The README, `architecture.md`, section 16.4 and a comment in `app.js` therefore claim too much.

**Suggested fix:** keep older lookups running, and ask only for numbers not already being looked up. That would cover the last three rows.

## 5. API response structure

These are real replies from the backend code, using a pretend register:
```json
{"identifier":"L17110MH1973PLC019786","outcome":"found","reason":null,"record":{"name":"A COMPANY","status":"Active","listing":"Listed","state":"Maharashtra","year":1973,"dateIsWrong":false,"companyClass":"Public"}}
{"identifier":"ZZZ-9999","outcome":"not_found","reason":null,"record":null}
{"identifier":"U74999DL2020PTC000001","outcome":"unavailable","reason":"error","record":null}
{"identifier":"L17110MH1973PLC01978","outcome":"invalid","reason":null,"record":null,"errors":[{"code":"CIN_LENGTH","message":"A CIN has 21 characters. This one has 20."}]}
{"identifier":"F06315","outcome":"not_supported","reason":null,"record":null,"errors":[{"code":"FOREIGN_NOT_SUPPORTED","message":"This looks like a foreign company number, which this tool does not support."}]}

```

- **Why identifiers are repeated:** answers are matched by identifier, not position, so none can land on the wrong line. A bad entry comes back exactly as sent, and only to the sender.
- **Privacy check:** the pretend register filled its unused fields, such as the address and capital, with marked text, and added a pretend key. None of it reached a reply or the log.
- **Minor finding:** 900 tiny bad entries (1,817 characters) produce a 141,313-character reply. No lookups happen, so the risk is low.

## 6. OUT-5 for LLPs
```js
const whyMissing = record ? NOT_GIVEN : "An LLPIN does not contain this.";
const whyNoYear = record?.dateIsWrong ? "The register's date is not usable." : whyMissing;

```

| Register date | Year shown              | Note                                 |
| ------------- | ----------------------- | ------------------------------------ |
| `1111-11-11`  | Not available           | "The register's date is not usable." |
| Blank         | Not available           | "The register does not give this."   |
| `2010-01-04`  | 2010, from the register | None                                 |

- **OUT-5** says not to show a bad date, and it isn't shown.
- **OUT-2** covers what to show instead: "If there is none, show "Not available"". An LLPIN contains no year.
- **The explanation** drops "so this year comes from the CIN", because that would be false for an LLP. The approved text doesn't give LLP wording, so this needs your confirmation.

## 7. T44 and failed-lookup messages

**T44:** "Nothing says "live" or claims that a company or LLP does not exist"

- **Approved and shown, word for word:** "…This does not mean the company or LLP does not exist. The copy is not live, and some records are missing."
- **Unresolved conflict:** the approved message uses the word T44 bans. It's the only "live" on the page.
- **Suggestion:** say "It is a dated copy, and some records are missing." UX-1 allows polishing wording if the meaning stays the same.

**Failed lookups:**

|              | Approved                                                                          | Shown                                                                                                                                      |
| ------------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Failed       | "The format is valid, but we could not check the register right now."             | "The format is valid, but registration information could not be retrieved right now."                                                      |
| Rate limited | "The format is valid, but the register is receiving too many requests right now." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests." |

Both still end "Try again in a few minutes." The new wording follows your later instruction to say that "registration information could not be retrieved". The meaning is the same, but please confirm which you want. The "not checked" and "missing details" messages match the approved text exactly.

## 8. The 41 of 44 result

| Mistake the tests missed                    | Outcome                                                                                                                                                                                   |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `needed.every` changed to `needed.some`     | **A real gap in the tests.** A newly added number could stay on "Checking…" for ever. I added a test and confirmed it catches this                                                        |
| `if (isBusy()) return;` removed             | **No visible effect.** With 8 rapid real clicks and 20 more, both versions sent one request, and the page was identical at all three points I compared. The button is already off by then |
| The `"found"` check removed in `getDetails` | **No effect.** All 279 combinations of entry and outcome gave the same result, because only `found` ever carries a record                                                                 |

Yesterday's "no visible difference" came partly from reading the code. These tests now back it up.

## 9. Tests removed or weakened

- **Committed tests:** none were removed or changed. Four setup lines in `dev-server.test.js` changed to support the new lookup tests.
- **One small weakening:** when I rewrote the OUT-5 date test, I dropped two of its nine inputs: `9076-01-01` and the number `1973`. The earlier version still passes on the current code, but both should go back in.

**Rewritten, all uncommitted and written for this feature:**

- **`register.test.js`:** T23, T24, T37, OUT-5 (now seven tests), and one setting in T34.
- **`lookup-api.test.js`:** "a company and an LLP". Five cases that expected the whole request to be refused now expect an answer per entry: an invalid CIN, a foreign number, non-text values, an added parameter and a web address. They still require that nothing bad is looked up.
- **`results.test.js`:** name and status shown, T37, T28, blank details, T24, T25, T27, failed lookup, VAL-2 (extended) and the summary. T26/T47 was only renamed.

Run against the current code, 18 of the earlier versions fail, all because they check behaviour you asked me to change. I also updated my temporary Chrome scripts, including one regression check that was measuring the new name box by mistake.

## 10. Chat export and script

Both are untouched. Their fingerprints match those taken before the register work began: `04e478f4…` for the export and `def2758b…` for the script.

Nothing is staged. `hosting-test` is at `451cfd7`, `main` is at `be87d0a`, and I didn't touch Vercel.

## Decisions for you

1. **UX-4:** shall I make the fix in section 4 and correct the four statements? I recommend yes.
2. **T44:** use "It is a dated copy, and some records are missing."? I recommend yes.
3. **Failed lookups:** keep the wording shown now? I recommend yes.
4. **OUT-5 for LLPs:** accept the shorter explanation? I recommend yes.
5. **Tests:** restore the two dropped dates? I recommend yes.

---

ASSISTANT

Claude's review is useful. It has identified a genuine UX-4 gap, and I agree with its recommendation to fix it before approval.

**My recommendation: approve the five corrective actions below, but do not approve a commit.**

### Decisions

| Item | Decision |
|--------|--------|
| 1. UX-4 | **Fix.** Prevent the same identifiers from being looked up again while an earlier request for them is still running. |
| 2. T44 | **Change wording** to: "It is a dated copy, and some records are missing." |
| 3. Failed lookups | **Keep current wording.** It communicates the intended meaning and is consistent with the later wording decision. |
| 4. OUT-5 for LLPs | **Accept the shorter explanation.** An LLPIN has no encoded year, so saying the year comes from the CIN would be incorrect. |
| 5. Tests | **Restore both dropped date inputs:** `9076-01-01` and `1973`. |

A couple of important details:

- For UX-4, the guard must work across different submissions, not just repeated clicks on identical text. If A is running, then the user checks B and subsequently A again, A's identifiers must not be sent a second time.
- Do not cancel an earlier backend request merely because the user edits the input. Keep track of in-flight identifiers and reuse their eventual results.
- If a new submission contains both in-flight and new identifiers, only send the new ones. Make sure the UI can correctly combine the results.
- The 25-lookup limit must still apply.
- Do not accidentally leave the interface stuck on "Checking…" when requests finish, fail or are superseded.

One additional issue should be addressed: Claude found that 900 small invalid entries can generate a 141 KB response. We should prevent oversized requests and response amplification without violating IN-14 or the 25-lookup rule.

### Prompt for Claude

> **writing · standard**
>
> Implement the following five approved corrections and one additional security improvement. This is implementation and testing only.
>
> **Do not stage, commit, push, merge or deploy. Do not modify Production or Vercel settings.**
>
> ### 1. UX-4: Deduplicate identifiers across submissions
>
> The current guard only protects identical submissions. It does not prevent the same identifiers from being requested again after the user changes the input.
>
> Fix this.
>
> Required behavior:
> - Track identifiers that are currently being looked up, independently of the current input text.
> - Keep earlier lookups running when the user edits the input.
> - If a subsequent submission includes identifiers already being looked up, do not send those identifiers again.
> - Send only identifiers that are neither already cached nor currently in flight.
> - Correctly combine existing, in-flight and newly fetched results for the current submission.
> - Ensure older requests completing after a newer submission cannot overwrite or corrupt the newer displayed results.
> - Preserve the 25-lookup limit.
> - Ensure the button and loading state recover correctly after success, failure or superseded submissions.
>
> Test these sequences:
> 1. Submit A, then B, then A again while A is still running.
> 2. Submit A, empty the input, then submit A again.
> 3. Submit A, then A+B while A is running. Only B should be newly requested.
> 4. Submit A, then B, with B finishing before A.
> 5. Submit A, then B, with A failing.
> 6. Submit the same identifiers after the original lookup has completed. Verify that the intended cache behavior is preserved.
>
> Do not merely change the existing `needed.every` condition. Review the overall request lifecycle and implement reliable in-flight deduplication.
>
> ### 2. T44 wording
>
> Replace the conflicting phrase:
>
> "The copy is not live, and some records are missing."
>
> With:
>
> "It is a dated copy, and some records are missing."
>
> Check all relevant page text and tests for the old wording.
>
> ### 3. Failed lookup wording
>
> Keep the current failed-lookup and rate-limit messages unchanged. Do not introduce further wording changes.
>
> ### 4. OUT-5 for LLPs
>
> Keep the current shorter LLP explanation:
>
> "The register's date is not usable."
>
> Do not say that the year comes from the CIN for LLPs. An LLPIN does not encode a year.
>
> Preserve the existing behavior for companies, including the approved explanatory message and CIN-18 warning.
>
> ### 5. Restore date test inputs
>
> Restore both previously dropped test inputs:
> - `9076-01-01`
> - `1973`
>
> Verify the date validation behavior against the approved OUT-5 requirement. Do not weaken existing date tests.
>
> ### 6. Bound oversized requests and responses
>
> The review found that 900 small invalid entries (1,817 characters) can produce a 141,313-character response.
>
> Investigate and address this request/response amplification risk.
>
> - Inspect existing input limits and approved requirements before choosing limits.
> - Apply reasonable server-side bounds to request size, entry count and individual identifier length.
> - Keep the maximum of 25 actual register lookups.
> - Preserve IN-14: an invalid entry must not prevent other valid entries in an otherwise acceptable request from being processed.
> - Do not allow oversized input to generate disproportionately large responses.
> - Return a clear, bounded error when an overall request exceeds the safe limits.
> - Do not log submitted identifiers or secrets.
>
> Add tests for oversized bodies, excessive entry counts, excessively long entries and mixed valid/invalid entries within the permitted bounds.
>
> ### Final verification
>
> Run the full automated test suite and relevant browser regression tests.
>
> Report:
> - Files changed.
> - How in-flight deduplication works.
> - Results of all six UX-4 scenarios.
> - Request-size and response-size limits introduced, and why.
> - Restored date tests.
> - Full test counts, including skipped tests.
> - Any remaining requirement conflicts or risks.
>
> Do not remove or weaken tests to make the suite pass.
>
> **Git boundaries:** Leave all changes unstaged and uncommitted. Do not touch the chat export or export script. Do not push, merge or deploy.
>
> Stop after the implementation and test report. Wait for review.

After Claude finishes, bring me its report. We'll inspect the new diff and then decide whether the Preview deployment is safe.

---

USER

All six changes are done and the full test suite passes. Nothing is staged, committed, pushed or deployed, and the chat export and export script are untouched. No requests went to data.gov.in in this round: the tests used a pretend register.

## Files changed (13)

- **Code:** app.js, lookup.js, results.js, api/lookup.js, src/register.js
- **Tests:** app.test.js, lookup-api.test.js, register.test.js, results.test.js
- **Documents:** architecture.md, requirements.md (section 16.4 only), CLAUDE.md, README.md

To review only this round, open `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\this-round.diff`.

## How in-flight deduplication works

The page keeps one record per number, whatever is in the text box: "waiting", or its answer (app.js:181).

- **Sending:** pressing Check sends only numbers with no record. A waiting number shares the lookup that is already running.
- **Late answers:** an answer fills only entries with that same number, so an old reply cannot change newer results.
- **Failures:** a failed number loses its record at the next check, so it gets another try.
- **Button:** it is off only while the text in the box is still waiting, for 35 seconds at most.

## The six UX-4 scenarios

All six pass in the automated tests and with real clicks in Chrome.

| Sequence                        | Requests sent         | Result                                                |
| ------------------------------- | --------------------- | ----------------------------------------------------- |
| 1. A, B, then A again           | A, B                  | The second A shared the running lookup                |
| 2. A, empty, then A again       | A                     | Same                                                  |
| 3. A, then A+B                  | A, B                  | Only B was new, and each answer reached its own entry |
| 4. B finishes before A          | A, B                  | A's late answer changed nothing in B's results        |
| 5. A fails after B is submitted | A, B, then A on retry | B was not affected                                    |
| 6. Same numbers after finishing | None                  | Saved answers appear at once                          |

## Request and response limits

| Limit                                    | Why                                       | If exceeded                  |
| ---------------------------------------- | ----------------------------------------- | ---------------------------- |
| 2,000 bytes (was 2,000 characters)       | 25 CINs need about 600 bytes              | Refused with a 64-byte reply |
| 50 entries (new)                         | Room for 25 valid numbers and 25 mistakes | Refused with a 46-byte reply |
| 100 characters per entry (existing rule) | Same as on the page                       | Only that entry is invalid   |
| 25 lookups (unchanged)                   | Approved limit                            | Refused with no lookups      |

- **The 900-entry request** now gets 46 bytes back instead of 141,313.
- **Replies have no separate size limit;** the request limits keep them small. The largest I could cause was about 62 KB, roughly the same as loading the page once.

## Wording and dates

- **T44:** the new wording is in, and the old phrase is gone from the page and tests.
- **Unchanged:** the failed-lookup and rate-limit messages, and the LLP explanation.
- **Restored dates:** `9076-01-01` and `1973` are both rejected as unusable.
- **A bug this exposed:** if the register sent 1973 as a number instead of text, it was treated as blank, so the OUT-5 explanation was missing. That is fixed.

## Test counts

**387 tests: 386 passed, 0 failed, 1 skipped.** The skipped one needs a file link, which Windows does not allow here. There were 362 before.

- **Browser checks:** 27 of 27 for UX-4, and 47 of 47 and 82 of 82 for the rest of the page. An older set passes 53 of 54; the one failure expects the page never to mention the register.
- **Existing tests:** none were removed.
  - Two expectations changed to match your decisions: the T44 wording, and sending only the new number.
  - One button test was renamed and extended.
  - The failed-lookup and rate-limit messages are now compared word for word.
- **Unreliable page tests fixed:** they failed in about half the runs when the computer was busy. They then passed 60 of 60 runs.

## Remaining risks

- Another tab, a reload, another visitor or a lost connection can still repeat a lookup.
- The limit of 25 is per check, so two different lists checked quickly can run side by side.
- Nothing limits how often someone can send requests until the Vercel firewall rule exists.
- `api/lookup.js` has not run on Vercel, and I did not repeat the real-data tests.
- Safari, Firefox, real phones and screen readers are untested.

## Questions for you

1. Are 2,000 bytes and 50 entries acceptable? I recommend keeping them. 35 entries would cut the largest reply to about 44 KB, but leave room for only 10 mistakes beside 25 valid numbers.
2. Should I update section 10 of the requirements? It still has the old wording of three messages, and only section 16.4 records the change. I recommend yes.
3. Do you approve two additions you have not decided on yet? The backend never follows redirects, which protects the key, and the page stops waiting after 35 seconds. I recommend both.

I've stopped here for your review.

---

ASSISTANT

This is much closer. The six changes address the issues we identified, and the test results are encouraging. I still recommend **one final corrective/documentation pass before approving a commit**.

### My decisions

| Question | Decision |
|--------|--------|
| 1. 2,000-byte request / 50-entry limit | (Accept) Keep both. |
| 2. Update Section 10 | (Approve) Yes. The requirements should describe the actual approved messages, not leave conflicting wording in the main section. |
| 3. Never follow redirects | (Approve) Yes. This is an important protection when sending a secret API key to an external service. |
| 4. 35-second page timeout | (Approve with a condition) Yes, provided timeout handling does not create duplicate lookups or leave stale in-flight state. |

### Two things I want checked

**1. The 62 KB response**

The 2,000-byte request limit is sensible, but a 62 KB response is still worth examining. Ask Claude to identify exactly what creates that response and confirm it is bounded for every accepted request, including 50 invalid entries.

**2. The 35-second timeout and in-flight records**

The page must not wait forever, but it must also not incorrectly assume a timed-out browser request means the backend stopped processing. The deduplication behavior must remain safe if the user retries after the browser timeout.

### Final prompt for Claude

> **writing · standard**
>
> The latest implementation and test report is received. Apply the following final corrections and verification. Do not stage, commit, push, merge or deploy.
>
> ### 1. Keep the request limits
>
> Keep:
> - Maximum request body: 2,000 bytes.
> - Maximum entries: 50.
> - Maximum identifier length: 100 characters.
> - Maximum actual register lookups: 25.
>
> Add or verify boundary tests:
> - Exactly 2,000 bytes.
> - More than 2,000 bytes.
> - Exactly 50 entries.
> - 51 entries.
> - 25 valid identifiers mixed with 25 invalid identifiers.
> - Multibyte Unicode input, ensuring the limit measures actual UTF-8 bytes rather than JavaScript string length.
>
> Do not change IN-14 behavior for acceptable requests.
>
> ### 2. Bound and verify response size
>
> The reported largest response is approximately 62 KB, and there is currently no separate response-size limit.
>
> Investigate exactly what generates this response.
>
> - Establish the maximum possible response size for every accepted request.
> - Ensure invalid-entry error messages cannot create disproportionate response amplification.
> - Avoid echoing unnecessarily large user-supplied values.
> - Keep responses understandable and preserve per-entry matching.
> - Add a test that exercises the worst accepted request and verifies the response remains within a documented, reasonable bound.
>
> Do not simply assume the 2,000-byte request limit guarantees a safe response size.
>
> ### 3. Update requirements Section 10
>
> Update Section 10 to reflect the approved current messages.
>
> The main requirements section must not contradict the implementation or leave old messages appearing to be approved.
>
> Keep Section 16.4 as a record of differences, not as a substitute for accurate requirements.
>
> Show the exact wording changes in your final report.
>
> ### 4. Never follow redirects
>
> Keep the approved no-redirect behavior.
>
> Inspect the actual outbound request implementation and verify:
> - Redirects are not followed.
> - The API key cannot be forwarded to a redirected destination.
> - Redirect responses are handled safely as failures.
> - No key or sensitive request information appears in logs or browser responses.
>
> Add or retain tests for redirect responses.
>
> ### 5. 35-second browser timeout
>
> Keep the 35-second browser timeout, subject to these conditions:
>
> - The interface recovers after the timeout.
> - The user receives a clear unavailable/retry message.
> - A timed-out browser request is not assumed to mean that the backend stopped processing.
> - In-flight deduplication remains correct if the user retries.
> - A late response cannot overwrite newer results.
> - A timeout does not permanently leave an identifier marked as waiting.
> - Do not introduce duplicate backend lookups merely because the browser stopped waiting.
>
> Inspect the interaction between the 35-second browser timeout and the backend's actual maximum execution time. Explain any difference.
>
> Add regression tests for timeout followed by retry and late response handling.
>
> ### 6. Final verification
>
> Run:
> - Full automated tests.
> - Relevant browser tests.
> - Security and malicious-input tests.
> - Request and response boundary tests.
> - Redirect tests.
> - Timeout and deduplication tests.
>
> Do not contact data.gov.in for this round.
>
> Report:
> 1. Every file changed.
> 2. Exact Section 10 wording changes.
> 3. Maximum response-size evidence.
> 4. Redirect protection evidence.
> 5. Timeout and retry behavior.
> 6. Full test counts, including skipped tests.
> 7. Any remaining limitations.
>
> **Strict boundaries:** Do not stage, commit, push, merge, deploy or modify Vercel settings. Do not touch the chat export or export script. Leave everything unstaged and uncommitted.
>
> Stop and wait for review.

After that report, we'll do the final source review. If everything checks out, we can consider a controlled Preview deployment on `hosting-test`. **Production remains untouched until we separately approve a release.**

---

USER

All six corrections are done, and the full test suite passes. Nothing is staged, committed, pushed or deployed, and `main` is unchanged. I didn't contact data.gov.in, change any Vercel settings, or touch the chat export or its script.

I also fixed a bug: when the browser gave up at 35 seconds and you tried again, the backend ran the same lookup twice and the late answer was thrown away.

## 1. Files changed (12)

- **Code:** api/lookup.js, src/register.js, public/js/lookup.js, public/js/app.js
- **Tests:** app, lookup, lookup-api, register
- **Documents:** requirements.md, architecture.md, CLAUDE.md, README.md

## 2. Section 10 wording

A script compared all 31 messages in Section 10 with what the code shows: no differences.

| Message                | Before                                                                                                        | Now                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Not found              | "The copy is not live, and some records are missing."                                                         | "It is a dated copy, and some records are missing."                                                                                                                    |
| Unavailable            | "The format is valid, but we could not check the register right now. Try again in a few minutes."             | "The format is valid, but registration information could not be retrieved right now. Try again in a few minutes."                                                      |
| Rate limited           | "The format is valid, but the register is receiving too many requests right now. Try again in a few minutes." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes." |
| Unusable date, company | Not listed                                                                                                    | "The register's date is not usable, so this year comes from the CIN."                                                                                                  |
| Unusable date, LLP     | Not listed                                                                                                    | "The register's date is not usable."                                                                                                                                   |
| UX-2 hint              | "Did you mean the number 0?" or "…1?"                                                                         | "Did you mean the number 0 instead of the letter O?" or "Did you mean the number 1 instead of the letter I?"                                                           |
| `CIN_INDUSTRY` example | Without the hint                                                                                              | Ends with the 0/O hint                                                                                                                                                 |

- **UX-4 before:** "Prevent the same submission from being sent twice while it is running."
- **UX-4 now:** "Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded."
- **UX-10 (new):** "If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results."

**Outside Section 10, please check these too:**

- New rules IN-18 (request limits), API-9 (redirects) and SEC-9 (reply size), and a redirect row in the API response table.
- One added sentence each in OUT-5 and DATA-6, and an updated status line.
- Tests T91–T94 are new, and T89 and T90 moved out of Section 16.4.
- Section 16.4 is now only a record of what changed.

## 3. Maximum response size

The 62 KB came mostly from explanations: one 31-byte entry with 7 mistakes got a 1,217-byte answer. I also found a worse case: damaged register records with very long text could turn a 617-byte request into about 1 MB.

| Request                                      | Before                | Now                           |
| -------------------------------------------- | --------------------- | ----------------------------- |
| 50 entries with as many mistakes as possible | about 62,000 bytes    | about 18,500 bytes            |
| 25 CINs with damaged register records        | about 1,000,000 bytes | 2,363 bytes                   |
| Largest possible reply                       | no limit              | **29,522 bytes** (calculated) |

- A search of 2 million random entries found nothing above 28,729 bytes. The documented limit is 30,000.
- Every entry that is not valid still gets its position and all its mistake codes. Only the longer explanations stop after 5,000 bytes, and long entries are cut at 100 characters.
- Tiny requests can still get many times their own size back: 117 bytes got 8,554.

## 4. Redirect protection

I tested 301, 302, 303, 307 and 308 with real requests between two local servers.

- The other site was contacted 0 times, and the result was "unavailable".
- The key was not in any log or reply.
- With redirects switched on as a control, the other site did receive the key, so the test can detect the problem.
- A redirect counts as a failed connection, so data.gov.in itself is asked once more.

## 5. Timeout and retry

| After | What ends                                      |
| ----- | ---------------------------------------------- |
| 30 s  | The backend's lookups (measured: 30.05 s)      |
| 35 s  | The page's waiting: message shown, button back |
| 40 s  | The backend itself, stopped by Vercel          |
| 60 s  | The browser's request                          |

The 5 seconds between the first two are for a slow connection. The backend does not stop when the page does, so trying again sends nothing new while the first request is open. A late answer is shown and changes no other result.

## 6. Tests

**407 tests: 406 passed, 0 failed, 1 skipped.** The skipped one needs a file link that Windows did not allow.

- **Request limits:** exactly 2,000 and 2,001 bytes, 50 and 51 entries, 25 valid with 25 invalid, and 2-, 3- and 4-byte characters.
- **Chrome:** 28 time-limit checks with real waiting all passed, as did 156 repeated page checks. One older script passed 53 of 54; it still expects the page never to mention the register.
- **Hostile requests:** all 12 were handled safely, with no key in the logs.
- **Existing tests I changed:**
  - The 35-second test moved to the page tests.
  - The approximate byte test and the old reply-size test became stricter.
  - One expected result gained `position`.

## 7. Remaining limitations

- `api/lookup.js` has not run on Vercel, and I did not repeat the real-data tests.
- Safari, Firefox, real phones and screen readers are untested.
- Repeated requests are not limited until a Vercel firewall rule exists.
- A lost connection, a reload or another tab can still repeat a lookup.
- If a connection dies silently, a retry may wait until the 60-second mark before a new request can be sent.

## Questions for you

1. Do you approve the numbers I chose? They are 60 seconds, 30,000 bytes per reply, 5,000 bytes of explanations, 100 repeated characters and 600 bytes per register record. Section 16.4 lists them as not yet confirmed.
2. Do you approve the additions outside Section 10?

The full diff of this round is in `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\this-round.diff`. I'm stopping here for your review.

---

ASSISTANT

This is a good result. The implementation is becoming more robust, especially the discovery and correction of the 1 MB response-amplification case.

My decision: **approve the safeguards in principle, but not yet approve the entire requirements additions or a commit.** There are a few details to settle.

## 1. Decisions on the numbers

| Limit | Decision | Reason |
|--------|--------|--------|
| 60-second browser request | (Accept) | Gives time for the backend to finish after the page stops waiting. |
| 30,000-byte response | (Conditional) | Accept if 29,522 bytes is a genuine calculated upper bound. |
| 5,000-byte explanations | (Accept) | Reasonable protection against oversized error messages. |
| 100 characters per entry | (Accept) | Consistent with the existing input validation. |
| 600 bytes per register record | (Conditional) | Need to verify how truncation affects actual register fields and displayed information. |

Two important points:

- Two million random tests are useful, but they do not establish a mathematical maximum. I want the 29,522-byte calculation explained.
- The 600-byte record limit must not silently truncate important information such as company name, status, state or year.

## 2. Additions outside Section 10

I approve these technical protections:

- IN-18: request limits.
- API-9: redirect protection.
- SEC-9: bounded response size.
- The 35-second timeout and 60-second request lifecycle.
- The corresponding regression tests.

However, I want the exact wording of the new requirements checked against the existing requirements before treating them as formally approved.

The stronger UX-4 wording is also acceptable: a number should not be looked up again while it is already in flight or has a cached answer.

## 3. One final read-only check

Give Claude this prompt:

> **writing · standard**
>
> The latest implementation report is received.
>
> My decisions:
> - Accept the 60-second browser request timeout.
> - Accept the 5,000-byte explanation limit.
> - Accept the 100-character entry limit.
> - Accept the 600-byte register-record limit provisionally.
> - Accept the 30,000-byte response limit provisionally, subject to verification of the claimed 29,522-byte maximum.
> - Approve the technical protections for IN-18, API-9 and SEC-9 in principle.
> - Accept the stronger UX-4 behavior.
>
> Do not make any further changes yet.
>
> Perform a read-only review of the current implementation.
>
> 1. **Response-size proof**
>    - Show how the 29,522-byte maximum was calculated.
>    - Identify every variable-length field in the response.
>    - Explain how UTF-8 encoding, JSON escaping, error messages and arrays are accounted for.
>    - Establish whether 29,522 is a genuine upper bound or an observed estimate.
>    - If it is only an estimate, say so clearly.
>
> 2. **600-byte register record limit**
>    - Identify exactly which fields are subject to this limit.
>    - Explain what happens when a field or record exceeds the limit.
>    - Verify that company name, status, listing status, state, year, class and date cannot be silently corrupted or misleadingly truncated.
>    - Show the relevant tests.
>
> 3. **Timeout lifecycle**
>    - Explain the relationship between the 30-second backend limit, 35-second page timeout, 40-second Vercel execution limit and 60-second browser request timeout.
>    - Verify that a retry cannot duplicate a still-running lookup under normal operation.
>    - Explain what happens after a network failure or reload.
>
> 4. **Requirements additions**
>    - Show the exact new wording for IN-18, API-9, SEC-9 and UX-10.
>    - Identify any other new requirements introduced in this round.
>    - Confirm that Section 10 and Section 16.4 do not contradict each other.
>
> 5. **Final diff and test integrity**
>    - Show the current git status.
>    - Confirm no committed tests were removed or weakened.
>    - Identify all changed test expectations.
>    - Confirm the chat export and export script remain untouched.
>    - Confirm main and Production remain unchanged.
>
> Do not edit any files, stage, commit, push, merge or deploy. Do not contact data.gov.in or modify Vercel settings.
>
> Stop after presenting the evidence.

## Where we stand

We are close to the final review. Once these checks pass, I would be comfortable moving to a controlled **Preview deployment on `hosting-test`**, followed by real-data testing.

We will still keep Production separate. No merging into `main` until Preview has been verified.

---

USER

when are making it live on production

---

ASSISTANT

We'll make FileSure live on Production **after the Preview deployment passes our final checks**, not immediately.

Here is the remaining sequence:

1. **Finish the code review**
   
   Verify Claude's latest findings: response-size bound, record truncation, timeout handling and requirements consistency.
2. **Commit and push `hosting-test`**
   
   Only after you approve the final diff.
3. **Deploy to Vercel Preview**
   
   Test the actual hosted API, register lookups, errors, security and frontend behavior.
4. **Prepare Production**
   
   Configure `DATA_GOV_IN_API_KEY` as a Production-only Vercel secret. Verify settings without exposing the key.
5. **Merge into `main` and deploy Production**
   
   Only after Preview passes and you explicitly approve the release.
6. **Verify the live website**
   
   Test the Production URL and confirm register lookup works.

**My estimate:** If the remaining review and Preview tests go smoothly, we could potentially make it live within 1–2 days. That's an estimate, not a commitment.

Your existing Production website stays untouched until the final release approval.

The important thing is that we don't rush the first public deployment of FileSure.

---

USER

1-2 days? deadline is 31st december 10:30pm

---

ASSISTANT

You're right. I was being too conservative with that estimate. We have a hard deadline of **31 December 2026, 10:30 PM IST**.

We should work backwards from that deadline and prioritize getting FileSure live safely, rather than spending another day on minor refinements.

## Revised launch plan

1. **Today, 30 December — Final code review**
   
   Finish the current read-only review, resolve any genuine blockers and approve the implementation.
2. **30 December — Commit and Preview deployment**
   
   Push `hosting-test`, deploy Preview and test the actual Vercel API, including real register lookups.
3. **31 December — Production preparation**
   
   Configure the Production API secret, verify environment settings and review the final release.
4. **31 December — Production launch**
   
   Merge into `main`, deploy and verify the live website well before 10:30 PM.

## Our priority

We should distinguish between:

- **Launch blockers:** broken lookups, exposed API key, incorrect results, duplicate requests, failed deployment.
- **Post-launch improvements:** Firefox/Safari testing, screen-reader refinements and additional optimizations.

We shouldn't delay launch for non-critical improvements, but we must not compromise security or correctness.

**Target: Production live by 31 December, preferably several hours before 10:30 PM.**

Let's finish Claude's final review now and keep moving.

---

USER

The 29,522-byte maximum holds, and I found no error in the code. The review did find a gap in my documented calculation, some inaccurate wording, and one behaviour I had not known about. I changed nothing: all 36 project files and Git's own records are identical to before the review.

## Problems found (none fixed)

1. **The calculation in architecture.md is incomplete.** It misses one case, but also counts some bytes twice, so its total is still a safe maximum.
2. **Chrome can send a request again by itself** after a lost connection. UX-4 says "never", which the page cannot guarantee then.
3. **SEC-9 and test T94 say "every entry" gets a result with a position.** Only entries that are not valid do. Valid numbers are matched by the number itself, and repeats share one result.
4. **The 5,000 and 600 byte limits are only in Section 16.4,** which claims that the sections above it include everything.
5. **"Larger ones must be damaged" is an assumption written as a fact.** It is in the code comment and both documents.
6. **A record over 600 bytes tells the user to try again in a few minutes,** which can never help.
7. **"Not confirmed yet" is out of date** after your decisions today.

## 1. Response-size proof

**29,522 is a genuine upper bound, not an estimate.** The complete calculation gives a slightly lower one:

| Part of the reply                                                      | Bytes      |
| ---------------------------------------------------------------------- | ---------- |
| Start, end and 49 commas                                               | 63         |
| 25 results with a record: 57 fixed + 600                               | 16,425     |
| 25 entries that are not valid: 89 fixed + 155 for all 7 codes          | 6,100      |
| All numbers and entries, repeated once: 2,000 − 18 wrapper − 49 commas | 1,933      |
| "…" on cut entries: 2 extra bytes each, at most 18 entries             | 36         |
| Explanations: 5,000, minus at least 152 for codes already counted      | 4,848      |
| **Total**                                                              | **29,405** |

- **My mistake:** an entry with many spaces around it is cut at 100 characters but can still have 7 codes. I had left out those 36 bytes, and counted the 152 twice.
- **Observed:** the largest real reply I could cause is 28,835 bytes, not the 28,729 I reported before. The true maximum is between 28,835 and 29,405.
- **Scope:** this is the reply's JSON text, without HTTP headers. It holds while the limits and error codes stay the same.

**Fields that vary in length:**

| Field                   | Limit                                                            |
| ----------------------- | ---------------------------------------------------------------- |
| `results`               | 50 items, at most 25 of them valid                               |
| `identifier`, valid     | 8 or 21 characters                                               |
| `identifier`, not valid | 100 characters plus "…"                                          |
| `position`              | 2 digits                                                         |
| `outcome`, `reason`     | Fixed words                                                      |
| `record`                | 600 bytes in total                                               |
| `errors`                | 7 items                                                          |
| `code`                  | Fixed words                                                      |
| `message`               | 5,000 bytes for all explanations together, including their codes |

- **UTF-8:** both sides are measured in bytes. Invalid bytes in a request become a 3-byte character before the limit is checked.
- **JSON escaping:** I checked all 1,114,112 Unicode characters. None takes more room in the reply than its shortest form in a request.
- **Entries that are not text** can grow (`1e20` becomes 21 digits), but they have one code instead of seven, so they stay below the values above.

## 2. The 600-byte record limit

It covers the whole record as JSON: name, status, listing, state, year, `dateIsWrong` and class, including field names. The date itself is never sent, only the year.

**Over the limit,** the whole record is refused. The page shows the CIN's own details, labelled "Decoded from CIN", and the log says `unexpected_reply`.

**Nothing is cut or changed silently:**

- Of 60,000 random records, 51,402 were shown exactly as sent (without blanks at the ends), 8,598 were refused whole, and 0 were altered.
- Register replies cut off half-way (238 cases) always gave "unavailable".
- State is the only text changed on purpose: capital letters and three modern names. All 37 names in 3 spellings came out right.
- A year is used only from a real date between 1850 and today. Otherwise the CIN's year is shown with a note.

**Is 600 enough?** A name can have 399 letters even with long values elsewhere. The longest of 74 real names in my logs has 58. Two web searches found no official maximum; I did not read the results in full, which included [MCA's FAQs](https://www.mca.gov.in/Ministry/pdf/SpicePlusFAQS_20112020.pdf) and the [naming rules](https://ca2013.com/rule-8-companies-incorporation-rules-2014/).

**Main test,** register.test.js:102:
```js
assert.equal((await lookUpName("X".repeat(room))).outcome, "found");
assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "unexpected_reply"));
assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "unexpected_reply")); // 3 bytes each
assert.equal(requested.length, 1); // trying again would not help

```

Others: state names, dates, missing details, largest records, damaged records.

## 3. Timeout lifecycle

| Limit | Counted from               | What ends                                              |
| ----- | -------------------------- | ------------------------------------------------------ |
| 30 s  | The backend starts         | Its lookups; then it replies (measured: 30.05–30.07 s) |
| 35 s  | The page sends the request | Only the page's waiting                                |
| 40 s  | The backend starts         | The backend itself, stopped by Vercel                  |
| 60 s  | The page sends the request | The browser's request                                  |

**Normal operation: a retry cannot duplicate a running lookup.** A number can be sent again only after its request has ended. That means either the backend has replied, or 60 seconds have passed and Vercel has already stopped it. The one exception is a request that takes over 20 seconds to arrive.

All 28 real-time Chrome checks passed. A comparison with an independent model, including 1,727 retries during an open request, found no difference.

**After a failure** (each pretend lookup took 6 seconds):

| What happens                                  | What the user sees                                            | Lookups              |
| --------------------------------------------- | ------------------------------------------------------------- | -------------------- |
| Offline when pressing Check                   | Message at once; trying again works                           | 1                    |
| Connection lost, first use of that connection | Message at once; trying again sends a new request             | 2, overlapping 3.3 s |
| Connection lost, connection used before       | Nothing. **Chrome re-sent the request itself**                | 2, overlapping 4.1 s |
| Connection dies silently                      | Message at 35 s, request closed at 60 s                       | No overlap           |
| Page reloaded                                 | Text and results are gone; checking again sends a new request | 2, overlapping 2.7 s |

Duplicates only use more of the shared data.gov.in limit. They do not affect results. I saw Chrome's re-sending on this computer and have not tested it on Vercel.

## 4. Requirements additions

**Exact wording:**

> **IN-18** Refuse a request to the backend that has more than **2,000 bytes** or more than **50 entries**, without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most

> **API-9** Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure

> **SEC-9** A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains mistakes is limited, and an entry that is not valid is repeated only up to 100 characters. Every entry still gets its own result, with its position in the request

> **UX-10** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.

**Also new or changed in this round:**

- UX-4 (rewritten) and the UX-2 wording.
- A redirect row in the API response table.
- The LLP sentence in OUT-5 and the "Not built" note in DATA-6.
- Two date messages in Section 10.
- Tests T91–T94; T89 and T90 moved out of Section 16.4.

**Section 10 and Section 16.4 do not contradict each other.** All 14 comparisons agree, and all 31 messages in Section 10 match the page.

## 5. Final diff and test integrity

**Git status:** branch `hosting-test` at `451cfd7`, nothing staged.
```
 M CLAUDE.md                 M public/js/results.js       ?? ai-chats/claude-code/
 M README.md                 M public/styles.css          ?? api/lookup.js
 M docs/architecture.md      M scripts/dev-server.js      ?? public/js/lookup.js
 M docs/requirements.md      M tests/dev-server.test.js   ?? scripts/export_claude_chats.py
 M package.json              M tests/results.test.js      ?? src/register.js
 M public/index.html         M vercel.json                ?? tests/app.test.js
 M public/js/app.js                                       ?? tests/lookup-api.test.js
 M public/js/list.js                                      ?? tests/lookup.test.js
                                                          ?? tests/register.test.js

```

**Tests now:** 407 tests, 406 passed, 0 failed, 1 skipped.

**No committed test was removed or weakened.** Every committed test name still exists, and no expected result changed.

- `identifiers` and `list` are identical, and `results` only gained tests.
- `dev-server` changed only in its set-up. Its 14 server tests cannot start without that change, because the local server now loads `api/lookup.js`.
- With only that file added, the committed tests give the same result as on the committed code: 223 passed, 1 skipped.

**Changed expectations, all in tests not committed yet:**

| Test                    | Before                        | Now                                              |
| ----------------------- | ----------------------------- | ------------------------------------------------ |
| Browser's request limit | Ends at 35 s                  | Ends at 60 s; the 35 s is tested on the page     |
| IN-14 result            | No position                   | `position: 2`                                    |
| Bytes, not characters   | 600 × ₹ accepted, 700 refused | Exactly 2,000 and 2,001 bytes, with é, ₹ and 😀  |
| Largest reply           | Under 63,000 bytes            | At most 20,000 for mistakes only, 30,000 overall |

- **Chat export and script:** untouched. Both were last changed on 29 December, and their contents match all 8 records I saved on 30 December.
- **`main` and Production:** unchanged. GitHub has `main` at `be87d0a`. All 7 live page files match it, and the lookup is not there (404).

I did not contact data.gov.in or Vercel's settings. I'm stopping here for your review.

---

ASSISTANT

This is a useful review. My assessment: **the response-size proof is now credible, the 600-byte record protection is fail-closed, and the test-integrity report is reassuring.** I don't see a reason to reopen the implementation logic based on this report.

However, I would **not approve the current diff yet**. There are documentation and requirement-accuracy issues that should be corrected before approval.

### What needs correcting

1\. **UX-4 — remove the absolute guarantee.** The page can prevent its own duplicate submissions while a request is active, but it cannot guarantee that Chrome won't retry a request after a connection failure. Document that limitation accurately. Don't claim duplicate lookups are impossible.

2\. **SEC-9 / T94 — correct the result-position wording.** Invalid entries receive individual results with positions. Valid identifiers are matched by identifier, and repeated identifiers share a result. The requirement should describe that distinction rather than promising a separate positional result for every entry.

3\. **Move the limits into the appropriate requirements.** The 2,000-byte request limit, 50-entry limit, 5,000-byte explanation limit and 600-byte record limit should not exist only in Section 16.4 if that section claims the preceding requirements are complete. Put each limit in its relevant normative section and retain Section 16.4 as supporting implementation detail.

4\. **Correct the 600-byte assumption.** Replace "larger ones must be damaged" with factual wording: the limit is a defensive response-size restriction; a larger record is rejected because the application cannot safely accept it under its configured limit. We have not established that every larger record is damaged.

5\. **Correct the over-limit message.** Asking the user to retry in a few minutes is misleading when the same record will always exceed the limit. Give it a distinct message explaining that the register response could not be safely processed. Keep the CIN-decoded details visible.

6\. **Remove stale "Not confirmed yet" wording.** Update it to reflect the decisions already made.

### What I would retain

- The 29,405-byte calculated upper bound, with 30,000 bytes as the enforced cap.
- The 600-byte whole-record rejection rather than silently truncating fields.
- The existing timeout values, including the distinction between the page's 35-second waiting period and the 60-second request lifecycle.
- The current test coverage and existing committed test expectations.
- The current branch and deployment boundaries.

One important distinction: **the browser retry behaviour is a documented limitation, not necessarily a release blocker.** The report says duplicates consume additional data.gov.in capacity but don't change results. We should be transparent about that rather than promising a guarantee the browser cannot provide.

### Prompt for Claude

> **writing · standard**
>
> Make a narrowly scoped correction pass based on the latest read-only review.
>
> **Do not change application behaviour unless a correction below explicitly requires it. Do not refactor unrelated code.**
>
> 1. Rewrite UX-4 so it accurately describes the duplicate-request protection the page controls, without claiming that Chrome or the browser transport can never resend a request after a connection failure. Explicitly document the observed automatic retry limitation and its possible effect on upstream request usage.
>
> 2. Correct SEC-9 and T94. Distinguish between:
>    - Invalid entries, which receive individual results with their request positions.
>    - Valid identifiers, which are matched by identifier, with repeated identifiers sharing a result.
>    Do not promise a separate positional result for every entry.
>
> 3. Move the 2,000-byte request limit and 50-entry limit into the appropriate normative request requirements. Move the 5,000-byte explanation limit and 600-byte whole-record limit into their appropriate normative response/security requirements. Section 16.4 should provide implementation detail, not be the sole location of requirements that the preceding sections claim to contain.
>
> 4. Replace the unsupported assertion that records larger than 600 bytes must be damaged. State only what is established: records exceeding the configured whole-record size limit are rejected rather than truncated or partially displayed.
>
> 5. Give the over-600-byte record case an accurate, non-retry-oriented user message. It must not suggest that waiting a few minutes will resolve a deterministic size-limit rejection. Preserve the CIN-decoded information and existing result semantics.
>
> 6. Replace stale "Not confirmed yet" wording with wording consistent with the decisions already made.
>
> 7. Update affected tests and documentation only as necessary. Do not weaken existing tests or remove committed test coverage.
>
> **Verification required:**
> - Run the complete test suite.
> - Confirm the response-size calculation and 30,000-byte cap remain valid.
> - Confirm no record fields are silently truncated.
> - Confirm Section 10 and Section 16.4 remain consistent.
> - Confirm all user-facing messages still match the requirements.
> - Show the exact diff and list every changed file.
> - Report Git status and confirm `main`, Production, chat exports and the export script remain untouched.
>
> Do not stage, commit, push, merge, deploy, change Vercel settings or contact data.gov.in. Stop after reporting the results.

After Claude completes this pass, share its report and diff summary. Then we can make the final implementation approval decision and move to the Preview deployment. **No commit or deployment is approved yet.**

---

USER

i put the effort on max so it is taking time

---

ASSISTANT

That's fine. Keep it on Max for this review. We want Claude to catch subtle requirement and documentation inconsistencies, not just finish quickly.

**Don't interrupt it or start another task in parallel.** Let it complete the correction and verification pass.

While it works:

- No need to change anything manually.
- Don't approve any Git operation.
- Keep the deadline in mind, but don't sacrifice the final review just to save a few minutes.

When Claude finishes, share its report here. I'll review the changes and help decide whether we're ready for Preview deployment.

---

USER

All seven corrections are done, and nothing is staged or committed. The complete suite has 410 tests: 409 passed, 0 failed and 1 was skipped, because Windows doesn't allow a file link here. Only correction 5 changes what the application does.

## Please decide

1. **Is this new message right?** I wrote it for records over 600 bytes: "The format is valid, but the register's details for this identifier are too long for this tool to show. Trying again is unlikely to help."
2. **Can the 30,000-byte limit become final?** You accepted it if the claimed maximum of 29,522 bytes was verified. That figure was wrong: it counted some mistake codes twice and left out the "…" after shortened entries. The correct maximum is **29,405 bytes**, so the limit still holds. I left both 30,000 and 600 marked as provisional.

## What changed

| # | Result                                                                                                                                                                                            |
| - | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 | UX-4 promises only what the page controls. After a lost connection, Chrome may repeat the request by itself, or the user may check again. Each repeat can use up to 50 more data.gov.in requests. |
| 2 | In SEC-9 and T94, each invalid entry gets its own result and position. A valid identifier is matched by the identifier itself, and repeats share one result.                                      |
| 3 | The 2,000-byte and 50-entry limits were already in IN-18. The 5,000-byte and 600-byte limits are now in SEC-9. Section 16.4 keeps only the reasons and your decisions.                            |
| 4 | "Must be damaged" is gone. A larger record is refused whole, never cut or partly shown.                                                                                                           |
| 5 | There is a new reason, `record_too_large`, with the message above. The result is still "unavailable", and everything decoded from the CIN stays.                                                  |
| 6 | "Not confirmed yet" is replaced by your decision on each limit.                                                                                                                                   |
| 7 | I added three tests, and changed existing ones only where needed.                                                                                                                                 |

**Changes beyond your list:**

- IN-18 now also says that more than 25 different valid identifiers are refused. The code already did this, but only section 16.4 said so.
- I corrected the size calculation in `architecture.md`.
- One README sentence, two code comments and two test titles repeated the old "never twice" claim, so I reworded them.

Pressing Check again still asks about a too-large record again, as for any failed lookup. I left that unchanged.

## Verification

- **Reply size:** I rechecked every part of the calculation. 63,271 random requests to the real backend code, with a pretend register, never exceeded it. The largest reply I found had 28,855 bytes.
- **No cut fields:** of 60,000 random records, 51,428 came back complete (apart from spaces at the ends) and 8,572 were refused whole.
- **Sections 10 and 16.4:** all 46 comparisons between them, the other requirements and the code agree.
- **Messages:** all 32 messages compared match the requirements word for word.
- **Existing tests:** no committed test was removed or weakened. Two tests in uncommitted files now expect `record_too_large`, because of correction 5.
- **Chrome:** it repeated a request by itself again after a lost connection. The new message displays correctly at laptop and phone widths.
- **One outdated check:** a temporary browser script of mine still fails, because it expects wording from before the lookup existed.
- **Not tested:** Vercel, Safari, Firefox and real phones.

## Untouched

- **`main` and Production:** `main` is still `be87d0a`, here and on GitHub. The live page's files are identical to `main`, and the lookup is not online.
- **Private files:** the chat export, the export script and `.env` are byte-for-byte the same. The API key is in none of the project files.
- **Outside services:** I did not contact data.gov.in or change anything on Vercel.

## Git status

The branch is `hosting-test` at `451cfd7`, with 0 files staged. The list includes uncommitted work from earlier rounds:
```
 M CLAUDE.md                    M public/js/app.js        M tests/dev-server.test.js
 M README.md                    M public/js/list.js       M tests/results.test.js
 M docs/architecture.md         M public/js/results.js    M vercel.json
 M docs/requirements.md         M public/styles.css
 M package.json                 M scripts/dev-server.js
 M public/index.html
?? ai-chats/claude-code/       ?? src/register.js         ?? tests/lookup.test.js
?? api/lookup.js               ?? tests/app.test.js       ?? tests/register.test.js
?? public/js/lookup.js         ?? tests/lookup-api.test.js
?? scripts/export_claude_chats.py

```

## The 12 files changed in this pass

| File                             | Lines   |
| -------------------------------- | ------- |
| src/register.js                  | +3 −3   |
| api/lookup.js                    | +6 −3   |
| public/js/results.js             | +5 −0   |
| public/js/app.js (comments only) | +4 −3   |
| tests/register.test.js           | +20 −5  |
| tests/lookup-api.test.js         | +20 −6  |
| tests/results.test.js            | +15 −5  |
| tests/app.test.js (titles only)  | +2 −2   |
| docs/requirements.md             | +44 −20 |
| docs/architecture.md             | +21 −15 |
| CLAUDE.md                        | +5 −5   |
| README.md                        | +1 −1   |

## Exact diff

These are all the changed lines, without the unchanged lines around them. The version with context is in `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\correction-pass.diff`.

**src/register.js**
```diff
@@ -17,2 +17,2 @@ export const LIMITS = {
-// The record of Reliance takes about 150 bytes. One this large is damaged, and would make our own
-// reply very large (SEC-9).
+// The most that the details of one company or LLP may take in our reply (SEC-9). Those of Reliance take
+// 153 bytes. A larger record is refused whole: it is never cut, and no part of it is shown.
@@ -105 +105 @@ function readReply(reply, identifier, today) {
-  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("unexpected_reply");
+  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("record_too_large");

```

**api/lookup.js**
```diff
@@ -7 +7 @@
-//          reason:  null, or for "unavailable": "rate_limited" or "error"
+//          reason:  null, or for "unavailable": "rate_limited", "record_too_large" or "error"
@@ -116 +116,4 @@ function logProblems(results) {
-// Visitors need to know only whether to wait because of the rate limit. The log has the rest.
+// The page explains these two reasons: waiting helps with the first, but not with the second (ST-5).
+const REASONS_FOR_VISITORS = new Set(["rate_limited", "record_too_large"]);
+
+// Every other reason becomes "error". The log has the real one.
@@ -118 +121 @@ function hideTechnicalReason(result) {
-  if (result.outcome !== "unavailable" || result.reason === "rate_limited") return result;
+  if (result.outcome !== "unavailable" || REASONS_FOR_VISITORS.has(result.reason)) return result;

```

**public/js/results.js**
```diff
@@ -137,0 +138,5 @@ export function getRegister(entry, result) {
+  if (result.reason === "record_too_large") { // waiting does not make it smaller, so never suggest that (ST-5)
+    return { state: "unavailable", details, messages: [
+      "The format is valid, but the register's details for this identifier are too long for this tool to show. Trying again is unlikely to help.",
+    ] };
+  }

```

**public/js/app.js**
```diff
@@ -45 +45 @@ let isDrawing = false; // true from pressing Check until the results are on scre
-// page was opened, whatever is in the text box now. Nothing in here is asked about again (UX-4).
+// page was opened, whatever is in the text box now. The page does not ask about these again (UX-4).
@@ -183,2 +183,3 @@ function fillExample() {
-// are in a request that is still open, and this check will share its answer. So there is never more
-// than one request at a time for an identifier, and two replies can never disagree about it (UX-4).
+// are in a request that is still open, and this check will share its answer. So the page never has two
+// open requests for the same identifier, and two replies can never disagree about it (UX-4).
+// After a lost connection the browser may still repeat a request by itself. We cannot prevent that.

```

**tests/register.test.js**
```diff
@@ -102 +102 @@ describe("a record is found", () => {
-  test("SEC-9: a record of more than 600 bytes is not used, because real ones have about 150", async () => {
+  test("SEC-9: a record of more than 600 bytes is refused whole", async () => {
@@ -110 +110 @@ describe("a record is found", () => {
-    assert.ok(room > 450); // far more than any real name needs
+    assert.ok(room > 450); // so a very long name still fits
@@ -113,3 +113,18 @@ describe("a record is found", () => {
-    assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "unexpected_reply"));
-    assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "unexpected_reply")); // 3 bytes each
-    assert.equal(requested.length, 1); // trying again would not help
+    assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "record_too_large"));
+    assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "record_too_large")); // 3 bytes each
+    assert.equal(requested.length, 1); // never retried, because the limit would refuse the same record again
+  });
+
+  test("SEC-9: no detail is ever cut: it is given in full, or the whole record is refused", async () => {
+    const textOf = (length) => "X".padEnd(length, "x"); // written like a state name, so it needs no tidying
+    const fields = { CompanyName: "name", CompanyStatus: "status", CompanyStateCode: "state", CompanyClass: "companyClass" };
+    for (const [field, detail] of Object.entries(fields)) {
+      const lookUpText = (text) => {
+        fakeRegister((identifier) => found(identifier, { [field]: text }));
+        return lookUpOne(CIN);
+      };
+      const { record } = await lookUpText("X");
+      const room = 600 - Buffer.byteLength(JSON.stringify(record)) + 1; // the X takes 1 byte
+      assert.deepEqual((await lookUpText(textOf(room))).record, { ...record, [detail]: textOf(room) });
+      assert.deepEqual(await lookUpText(textOf(room + 1)), failure(CIN, "record_too_large"));
+    }

```

**tests/lookup-api.test.js**
```diff
@@ -276 +276 @@ describe("SEC-9: the size of a reply", () => {
-  // The largest record that we accept, which has 600 bytes. A real one has about 150.
+  // The largest record that we accept, which has 600 bytes. Reliance's has 153.
@@ -289 +289 @@ describe("SEC-9: the size of a reply", () => {
-  test("25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
+  test("T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
@@ -295,0 +296,12 @@ describe("SEC-9: the size of a reply", () => {
+
+    const [valid, notValid] = [reply.body.results.slice(0, 25), reply.body.results.slice(25)];
+    assert.deepEqual(valid.map(({ identifier, position }) => [identifier, position]), cins(25).map((cin) => [cin, undefined]));
+    assert.deepEqual(notValid.map(({ position }) => position), Array.from({ length: 25 }, (_, index) => 26 + index));
+    for (const { errors } of notValid) assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
+  });
+
+  test("each entry that is not valid has its own result and position, but repeats of a valid number share one", async () => {
+    const { results } = (await send([CIN, "hello", ` ${CIN.toLowerCase()} `, "hello", LLPIN, CIN])).body;
+    assert.deepEqual(results.map(({ identifier, position }) => [identifier, position]), [
+      [CIN, undefined], [LLPIN, undefined], ["hello", 2], ["hello", 4],
+    ]);
@@ -329,2 +341,2 @@ describe("SEC-9: the size of a reply", () => {
-  test("a damaged record with very long texts is not passed on", async () => {
-    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000) }] }));
+  test("T95: a record that is too large is refused whole after one attempt, and the page is told why", async () => {
+    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000), CompanyStatus: "Active" }] }));
@@ -332 +344,3 @@ describe("SEC-9: the size of a reply", () => {
-    assert.ok(reply.body.results.every(({ outcome, reason }) => outcome === "unavailable" && reason === "error"));
+    const refused = (identifier) => ({ identifier, outcome: "unavailable", reason: "record_too_large", record: null });
+    assert.deepEqual(reply.body.results, cins(25).map(refused)); // not even the status is passed on
+    assert.equal(requested.length, 25);
@@ -334 +348 @@ describe("SEC-9: the size of a reply", () => {
-    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (unexpected_reply: 25)"]);
+    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (record_too_large: 25)"]);

```

**tests/results.test.js**
```diff
@@ -242,0 +243 @@ describe("the register", () => {
+  const tooLarge = { outcome: "unavailable", reason: "record_too_large", record: null };
@@ -269 +270 @@ describe("the register", () => {
-        for (const result of [notFound, failed, rateLimited]) {
+        for (const result of [notFound, failed, rateLimited, tooLarge]) {
@@ -375 +376 @@ describe("the register", () => {
-      for (const result of [undefined, foundLlp(), foundLlp(wrongDate), foundLlp({ year: null }), notFound, failed]) {
+      for (const result of [undefined, foundLlp(), foundLlp(wrongDate), foundLlp({ year: null }), notFound, failed, tooLarge]) {
@@ -392 +393 @@ describe("the register", () => {
-      for (const result of [undefined, notFound, failed]) {
+      for (const result of [undefined, notFound, failed, tooLarge]) {
@@ -425,0 +427,9 @@ describe("the register", () => {
+  test("T95: a record that is too large keeps everything from the CIN, and nothing suggests waiting", () => {
+    const { state, messages } = registerOf(CIN, tooLarge);
+    assert.equal(state, "unavailable");
+    assert.deepEqual(messages, ["The format is valid, but the register's details for this identifier are too long for this tool to show. Trying again is unlikely to help."]);
+    assert.doesNotMatch(messages.join(), /minute|later|right now|not found|exist|invalid/i);
+    assert.deepEqual(getDetails(checkOne(CIN), tooLarge), getDetails(checkOne(CIN)));
+    assert.equal(summarizeRegister(check(CIN), new Map([[CIN, tooLarge]])), "Register: 1 unavailable. The format results above are not affected.");
+  });
+
@@ -428 +438 @@ describe("the register", () => {
-    const results = [undefined, { outcome: "waiting" }, found(), found({ name: null, year: null, dateIsWrong: true }), foundLlp(), notFound, failed, rateLimited];
+    const results = [undefined, { outcome: "waiting" }, found(), found({ name: null, year: null, dateIsWrong: true }), foundLlp(), notFound, failed, rateLimited, tooLarge];
@@ -457 +467 @@ describe("the register", () => {
-    for (const result of [found(), notFound, failed, rateLimited]) {
+    for (const result of [found(), notFound, failed, rateLimited, tooLarge]) {

```

**tests/app.test.js**
```diff
@@ -96 +96 @@ const shownResults = () => elements["result-list"].textContent;
-describe("UX-4: the same submission is never sent twice while it is running", () => {
+describe("UX-4: the page never sends the same submission twice while it is running", () => {
@@ -128 +128 @@ describe("UX-4: the same submission is never sent twice while it is running", ()
-describe("UX-4: a number that is being looked up is never asked about again", () => {
+describe("UX-4: the page never asks again about a number that is being looked up", () => {

```

**docs/requirements.md**
```diff
@@ -33 +33 @@ Checked against the original assignment on 29 December 2026. Section 18 maps eve
-| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer |
+| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer. A record over the size limit (SEC-9) is reported this way too, because we refuse it |
@@ -131 +131 @@ Section 13 lists what is out of scope.
-| IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes** or more than **50 entries**, without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |
+| IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes**, more than **50 entries** or more than **25 different valid identifiers** (IN-11), without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |
@@ -355,0 +356 @@ Suggested corrections are shown to the user, never applied automatically.
+| Success with one matching record, but its details are over the size limit (SEC-9) | No | Register unavailable, reason: record too large. No part of it is used. Log it as too large |
@@ -378 +379 @@ Every identifier ends in exactly one state:
-| **Valid format, register unavailable** | The lookup failed, or was stopped by API-6 or API-7 | Decoded CIN details, plus the explanation in section 10 |
+| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
@@ -382 +383 @@ Every identifier ends in exactly one state:
-- **ST-5 (MUST) [D]** The backend reports "rate limited" separately from other failures, and the page explains it. Never turn any failure into "not found".
+- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
@@ -489,0 +491 @@ The values shown in quotes, and the suggested corrections, always come from the
+| Register unavailable: record too large | The format is valid, but the register's details for this identifier are too long for this tool to show. Trying again is unlikely to help. |
@@ -498 +500,5 @@ The values shown in quotes, and the suggested corrections, always come from the
-- **UX-4 (MUST) [D]** Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
+- **UX-4 (MUST) [D]** The page never sends a number again while its request is still open, or once it has an answer, even if the text has changed. So pressing Check again does not send a second request for the same numbers while the first is open. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
+  - **What the page cannot prevent:** after a lost connection, our backend may still be working on the request. The same numbers can then be looked up twice at once, in two ways:
+    - The browser may send the same request again by itself, without telling the page. We saw Chrome do this in a local test on 30 December 2026.
+    - If the browser reports the failure instead, the request has ended for the page, so the user can check the same numbers again.
+  - **What it can cost:** each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share (section 12). See [architecture.md](architecture.md), section 4.
@@ -504 +510 @@ The values shown in quotes, and the suggested corrections, always come from the
-- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.
+- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds, so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.
@@ -542 +548,14 @@ The values shown in quotes, and the suggested corrections, always come from the
-| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains mistakes is limited, and an entry that is not valid is repeated only up to 100 characters. Every entry still gets its own result, with its position in the request | [D], numbers proposed (section 16.4) |
+| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes** of JSON text, whatever was sent. The limits for its parts are below this table | [D], provisional (section 16.4) |
+
+**The parts of a reply (SEC-9).** All of this is MUST and [D]:
+
+| Part | Limit | Past the limit |
+|---|---|---|
+| All details from one register record, counted as the JSON text that we send | **600 bytes**, provisional (section 16.4) | The whole record is refused. It is never cut, and no part of it is shown. The page explains this with its own message (ST-5) |
+| All explanations of mistakes together | **5,000 bytes** | A mistake that no longer fits has only its code, such as `CIN_STATE`. No mistake is left out |
+| The text of one entry that is not valid | **100 characters** | The rest becomes "…" |
+
+Which result belongs to which entry:
+
+- **An entry that is not valid** gets its own result, with its position in the request, even if the same entry was sent twice. So does a foreign company number, which is "Not supported" (ID-2).
+- **A valid identifier** is matched by the identifier itself, and its result has no position. Repeats share one result.
@@ -680,0 +700 @@ Expected results come from our tests on 29 December 2026. They may change when t
+| T95 | The details of a record are over the size limit (SEC-9) | Exactly one attempt. The message says that the details are too long, and does not suggest waiting. No part of the record is shown. Everything decoded from the CIN stays |
@@ -701 +721 @@ Expected results come from our tests on 29 December 2026. They may change when t
-| T94 | Send the backend the request that gives the largest reply (SEC-9) | At most 30,000 bytes. Every entry still has its position and what is wrong |
+| T94 | Send the backend 25 valid identifiers whose records have the largest size, and 25 entries with every possible mistake (SEC-9) | At most 30,000 bytes. Each entry that is not valid has its own result, with its position and the code of every mistake. Each valid identifier has one result, without a position |
@@ -844 +864 @@ The developer approved all 46 proposals on 29 December 2026, with the conditions
-Written on 30 December 2026. **This section is only a record.** The current requirements are in the sections above, which already include every change listed here.
+Written on 30 December 2026. **This section is only a record.** The current requirements are in the sections above, which already include every change and every limit listed here. This section adds the reasons, the developer's decisions and some details of how the application works.
@@ -850 +870 @@ Written on 30 December 2026. **This section is only a record.** The current requ
-| UX-4 | The same submission is not sent twice while it is running. It did not say whether changed text can be checked during a lookup | It can. A number that is being looked up, or already has an answer, is not sent again. Sharing answers between visitors is still deferred (REL-6) |
+| UX-4 | The same submission is not sent twice while it is running. It did not say whether changed text can be checked during a lookup | It can. The page does not send a number again while its request is open, or once it has an answer. Sharing answers between visitors is still deferred (REL-6) |
@@ -856 +876,4 @@ Written on 30 December 2026. **This section is only a record.** The current requ
-| SEC-9 | No limit for the size of a reply | There must be one. We chose the numbers, see below |
+| SEC-9 | No limit for the size of a reply | 30,000 bytes, with limits for its parts |
+| ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
+
+On 30 December 2026 the developer accepted the stronger UX-4, and approved API-9, IN-18 and SEC-9 in principle.
@@ -864,0 +888 @@ Written on 30 December 2026. **This section is only a record.** The current requ
+| Register unavailable: record too large | The same words as for any other failure, with the advice to try again in a few minutes | "The format is valid, but the register's details for this identifier are too long for this tool to show. Trying again is unlikely to help." |
@@ -873 +897 @@ Written on 30 December 2026. **This section is only a record.** The current requ
-| 25 different valid numbers (IN-11) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
+| 25 different valid numbers (IN-11, IN-18) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
@@ -876 +900 @@ Written on 30 December 2026. **This section is only a record.** The current requ
-**Numbers that we chose. The developer has not confirmed them yet**
+**Limits that we proposed, and the developer's decision on 30 December 2026**
@@ -878,7 +902,7 @@ Written on 30 December 2026. **This section is only a record.** The current requ
-| Number | What it limits | Why this number |
-|---|---|---|
-| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so nothing should still be running by then |
-| 30,000 bytes | One reply (SEC-9) | The sum of the limits below. The calculation is in [architecture.md](architecture.md), section 5 |
-| 5,000 bytes | All explanations of mistakes in one reply | Enough to explain 25 ordinary mistakes in full. After that, a mistake has only its code, such as `CIN_STATE` |
-| 100 characters | How much of an entry that is not valid is repeated | The longest entry that we accept (IN-12) |
-| 600 bytes | The details of one company or LLP | Those of Reliance take 153. Larger ones must be damaged, and count as a failed lookup |
+| Limit | What it limits | Why this number | Decision |
+|---|---|---|---|
+| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so it has normally ended by then. The exceptions are in [architecture.md](architecture.md), section 4 | Accepted |
+| 5,000 bytes | All explanations of mistakes in one reply (SEC-9) | Enough to explain 25 ordinary mistakes in full | Accepted |
+| 100 characters | How much of an entry that is not valid is repeated (SEC-9) | The longest entry that we accept (IN-12) | Accepted |
+| 600 bytes | All details from one register record (SEC-9) | Those of Reliance take 153. Its name has 27 characters, and one with 474 would still fit | Accepted provisionally |
+| 30,000 bytes | One reply (SEC-9) | The other limits allow at most 29,405. The calculation is in [architecture.md](architecture.md), section 5 | Accepted provisionally, if the largest possible reply is verified |

```

**docs/architecture.md**
```diff
@@ -154 +154 @@ There are four time limits, each longer than the one before:
-- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has stopped the backend by then, so the same lookup does not run twice at once.
+- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
@@ -159,0 +160,3 @@ There are four time limits, each longer than the one before:
+- **After a lost connection, the browser may also send the request again by itself,** without telling the page. Chrome does this if that connection had been used before and no reply has begun. It can do it more than once [H14].
+  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
+  - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 60 seconds above.
@@ -193 +196 @@ The reply has one result for each different valid identifier, and one for each e
-| `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
+| `unavailable` | The lookup failed, so we don't know. Or the record is too large, so we refuse it | `rate_limited`, `record_too_large` or `error` | `null` |
@@ -212 +215 @@ Our page never causes these two, because it sends only valid identifiers.
-The page needs to know only whether the rate limit was the reason. The exact reason, such as `timeout` or `http_403`, goes to the log as a count, without the identifier or the key.
+The page explains two reasons to the visitor: `rate_limited`, because waiting helps, and `record_too_large`, because it does not. Any other reason, such as `timeout` or `http_403`, becomes `error`. The log has the exact reason as a count, without the identifier or the key.
@@ -238 +241 @@ Explaining a mistake takes far more text than the mistake itself. A CIN of 21 ch
-| 25 valid CINs, when a pretend register answers with texts of 10,000 characters | About 1,000,000 bytes | 2,363 bytes |
+| 25 valid CINs, when a pretend register answers with texts of 10,000 characters | About 1,000,000 bytes | 2,638 bytes |
@@ -244 +247 @@ The reply has three limits of its own:
-- **600 bytes for one record.** Reliance's takes 153. A larger one must be damaged, so it counts as a failed lookup.
+- **600 bytes for one record.** Reliance's takes 153. A larger one is refused whole: it is never cut, and no part of it is shown.
@@ -246 +249 @@ The reply has three limits of its own:
-**With these, a reply never has more than 30,000 bytes.** The largest one needs 25 valid CINs and 25 entries with 7 mistakes:
+**With these, a reply never has more than 30,000 bytes.** The most that the limits allow is 25 valid CINs with the largest records, and 25 entries with all 7 mistakes:
@@ -248 +251 @@ The reply has three limits of its own:
-| Part of the reply | Bytes |
+| Part of the reply | Bytes, at most |
@@ -250,6 +253,7 @@ The reply has three limits of its own:
-| 25 results with a record: 600 for the record and 81 around it | 17,025 |
-| 25 results that are not valid: 247 each, with all 7 codes | 6,175 |
-| The text of those 25 entries. The request has no room for more | 1,308 |
-| All explanations | 5,000 |
-| The beginning and the end | 14 |
-| **Total, at most** | **29,522** |
+| The beginning, the end and 49 commas between the 50 results | 63 |
+| 25 results with a record: 600 for the record and 57 around it | 16,425 |
+| 25 results that are not valid: 155 for all 7 codes and 89 around them | 6,100 |
+| The text of all 50 entries, repeated once. The other 67 of the request's 2,000 bytes are its frame and commas | 1,933 |
+| "…" after an entry that is cut: 2 more bytes each. A request has room for 18 such entries | 36 |
+| All explanations: 5,000, minus the codes in them (at least 152 bytes), which the third row already counts | 4,848 |
+| **Total** | **29,405** |
@@ -257 +261 @@ The reply has three limits of its own:
-We also searched 2 million random entries for the largest reply they could cause. It had about 28,700 bytes.
+This is a calculated limit, not a measurement. The largest reply that our search found had 28,855 bytes. An entry that is not text, such as the number `1e20`, can become longer in the reply, but it has one code instead of 7, so it stays below these values.
@@ -267 +271,2 @@ We also searched 2 million random entries for the largest reply they could cause
-| A record belongs to a different company, or is damaged and very large | Not used. The number is "unavailable" | `register.js` |
+| A record belongs to a different company | Not used. The number is "unavailable" | `register.js` |
+| The details of a record take more than 600 bytes | The whole record is refused after one attempt. The number is "unavailable", and the page says that the details are too long, without suggesting to wait | `register.js`, `results.js` |
@@ -336,0 +342 @@ Checked in each provider's own documentation on 29 December 2026:
+| H14 | [Chromium source: `ShouldResendRequest()`](https://github.com/chromium/chromium/blob/fd974def10e5a1f9e535294afbd949de2be03316/net/http/http_network_transaction.cc#L2531), "we resend a request only if we reused a keep-alive connection" | 24 Dec 2026 |

```

**CLAUDE.md**
```diff
@@ -57 +57 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
-  - Approved behaviour is in `docs/requirements.md`. Its section 16.4 is only a record of what changed, and lists the numbers that the developer has not confirmed yet.
+  - Approved behaviour is in `docs/requirements.md`. Its section 16.4 is only a record of what changed, why, and what the developer decided. Two limits are accepted provisionally: 600 bytes for one register record, and 30,000 for one reply.
@@ -59 +59 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
-  - `app.js` keeps one record for each number: waiting, or its answer. A number with a record is not sent again, even if the text has changed since (UX-4). A failed one loses its record at the next check. See `docs/architecture.md`, section 4.
+  - `app.js` keeps one record for each number: waiting, or its answer. The page does not send a number with a record again, even if the text has changed since (UX-4). After a lost connection the browser itself may repeat a request, which the page cannot prevent. A failed one loses its record at the next check. See `docs/architecture.md`, section 4.
@@ -61,2 +61,2 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
-  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9).
-  - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid.
+  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
+  - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid. The page explains two reasons for `unavailable`: `rate_limited` and `record_too_large` (ST-5).
@@ -65 +65 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
-- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 407 tests: 406 passed and 1 was skipped, because Windows did not allow a link to a single file.
+- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.

```

**README.md**
```diff
@@ -79 +79 @@ Each valid number gets one of four answers:
-**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, only new numbers are sent. Those already being looked up are not asked about twice. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.
+**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.

```

I've stopped here and will wait for your two decisions.

---

ASSISTANT

Both corrections are acceptable. I'd approve them with one small wording refinement.

### 1. New message

(Approved with minor wording refinement)

The proposed message is accurate, but "Trying again is unlikely to help" is slightly ambiguous.

I'd use:

> The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue.

This explains that:

- The CIN format is valid.
- The register returned details.
- The application rejected the record because of its configured limit.
- Retrying won't fix the size issue.

Keep the outcome as `unavailable`, and preserve the CIN-decoded details. Repeated checks can remain possible; the message simply sets the right expectation.

### 2. The 30,000-byte limit

(Approved)

The revised calculation supports the limit:

| Item | Bytes |
|--------|--------|
| Calculated maximum | 29,405 |
| Enforced limit | 30,000 |
| Safety margin | 595 |

The calculation accounts for the previously missed shortened-entry suffixes and avoids double-counting explanation codes.

I accept:

- **30,000 bytes** as the final response limit.
- **600 bytes** as the final whole-register-record limit.

The 600-byte limit is a defensive application constraint, not a claim about the maximum legitimate MCA record size. Oversized records must continue to be rejected whole.

### Next step

Ask Claude to make only that small message refinement, update the corresponding test and documentation, and rerun the full suite.

Then share the final report. If everything remains clean, I'll recommend approving the implementation for **commit, push to `hosting-test`, and Preview deployment**.

Production remains untouched. We are not approving a merge or Production deployment yet.

---

