# CIN Checker project setup, part 20

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 23:31:23 IST to 31 December 2026, 00:01:30 IST |
| Contains | 5 user messages, 22 replies, 43 tool calls |

[All conversations](../README.md) · [Part 19](cin-checker-project-setup-part-19.md) · [Part 21](cin-checker-project-setup-part-21.md)

---

## User message 76 · 30 December 2026, 23:31:23 IST



<pasted_content id="54b1">
I approve committing the reviewed changes.

Perform ONLY the following Git operations:

### 1. Stage exactly these eight files

- `CLAUDE.md`
- `README.md`
- `docs/architecture.md`
- `docs/requirements.md`
- `src/register.js`
- `tests/lookup-api.test.js`
- `tests/register.test.js`
- `tests/pretend-clock.js`

Do not use `git add .` or `git add -A`.

### 2. Verify the staged changes
- Run `git diff --cached`.
- Confirm that only the eight approved files are staged.
- Confirm `.env`, `ai-chats/claude-code/`, and `scripts/export_claude_chats.py` are not staged.
- Confirm there are no unexpected changes.

### 3. Commit
Use this exact commit message:

`feat: space out register requests`

### 4. Strict restrictions
- Do not push.
- Do not merge.
- Do not deploy.
- Do not switch branches.
- Do not modify `main` or Production.
- Do not make any additional code or documentation changes.
- Do not delete or modify any untracked files.

### 5. Report
After committing, show:
1. Commit hash and message.
2. Files included in the commit.
3. Final `git status`.
4. Confirmation that the current branch is still `hosting-test`.
5. Confirmation that nothing was pushed or deployed.

Stop after the report.
</pasted_content id="54b1">


### Claude · 30 December 2026, 23:31:41 IST

I'll first confirm that the files are still exactly the ones you reviewed and that you're on the right branch. Only then will I stage the eight files, by name.

<details>
<summary>Tool call 1016 · Bash: Confirm the reviewed state, then stage exactly the eight approved files by name · 23:31:45</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"
changed=$(sha256sum -c "$S/all-before.sha" 2>&1 | grep -vc ": OK$"); branch=$(git branch --show-current); staged=$(git diff --cached --name-only | wc -l); head=$(git rev-parse --short HEAD)
echo "before: files changed since your review: $changed; branch: $branch; staged: $staged; last commit: $head"; echo "active Git hooks: $(ls .git/hooks | grep -vc '\.sample$')"; echo "earlier commit messages, in full:"; git log -3 --format="   [%h] %B" | sed '/^$/d'
if [ "$changed" = 0 ] && [ "$branch" = hosting-test ] && [ "$staged" = 0 ] && [ "$head" = f24b291 ]; then
  git add -- CLAUDE.md README.md docs/architecture.md docs/requirements.md src/register.js tests/lookup-api.test.js tests/register.test.js tests/pretend-clock.js 2>&1 | grep -v "will be replaced by"
  echo; echo "=== staged now"; git diff --cached --name-status; git diff --cached --shortstat
else echo "STOPPED: something is not as reviewed. Nothing was staged."; fi
```

**description:** `Confirm the reviewed state, then stage exactly the eight approved files by name`

</details>

<details>
<summary>Output of tool call 1016 · 23:31:52</summary>

```text
before: files changed since your review: 0; branch: hosting-test; staged: 0; last commit: f24b291
active Git hooks: 0
earlier commit messages, in full:
   [f24b291] feat: add register lookup
   [451cfd7] test: add temporary Mumbai hosting check
Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
   [be87d0a] docs: add README

=== staged now
M	CLAUDE.md
M	README.md
M	docs/architecture.md
M	docs/requirements.md
M	src/register.js
M	tests/lookup-api.test.js
A	tests/pretend-clock.js
M	tests/register.test.js
 8 files changed, 203 insertions(+), 16 deletions(-)
```

</details>

### Claude · 30 December 2026, 23:31:54 IST

Exactly eight files are staged. Now the full `git diff --cached`, as you asked, plus checks for anything that shouldn't be there.

<details>
<summary>Tool call 1017 · Bash: Show the complete staged diff · 23:31:55</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; git diff --cached | tr -d '\r'
```

**description:** `Show the complete staged diff`

</details>

<details>
<summary>Output of tool call 1017 · 23:31:55</summary>

```text
<persisted-output>
Output too large (30KB). Full output saved to: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tool-results\bu1ktzuz9.txt

Preview (first 2KB):
diff --git a/CLAUDE.md b/CLAUDE.md
index e8393d2..06e830d 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -58,11 +58,11 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - The register's listing, state and year come first, with the CIN's value in a note (OUT-3). The register's class is shown beside the decoded type (OUT-4).
   - `app.js` keeps one record for each number: waiting, or its answer. The page does not send a number with a record again, even if the text has changed since (UX-4). After a lost connection the browser itself may repeat a request, which the page cannot prevent. A number whose lookup failed loses its record at the next check. See `docs/architecture.md`, section 4.
   - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).
-  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
...
</persisted-output>
```

Claude Code kept the full output in a separate file. This is that file:

```text
diff --git a/CLAUDE.md b/CLAUDE.md
index e8393d2..06e830d 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -58,11 +58,11 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - The register's listing, state and year come first, with the CIN's value in a note (OUT-3). The register's class is shown beside the decoded type (OUT-4).
   - `app.js` keeps one record for each number: waiting, or its answer. The page does not send a number with a record again, even if the text has changed since (UX-4). After a lost connection the browser itself may repeat a request, which the page cannot prevent. A number whose lookup failed loses its record at the next check. See `docs/architecture.md`, section 4.
   - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).
-  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
+  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, start times at least 500 ms apart including retries (API-10), 8 seconds each, one retry, 30 seconds in total. The spacing covers one run of the backend, not all visitors together. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
   - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid. The page explains two reasons for `unavailable`: `rate_limited` and `record_too_large` (ST-5).
   - The key is part of every data.gov.in address. Never log or return an address or an error's own message.
 - **Run it:** `npm start`, then open http://localhost:3000. It reads `.env` if there is one. `scripts/dev-server.js` is for development only.
-- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.
+- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 420 tests: 419 passed and 1 was skipped, because Windows did not allow a link to a single file. Tests of exact timing use `tests/pretend-clock.js`, because a busy computer makes real timers late.
 - **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover the design. `tests/app.test.js` runs the real `app.js` on a small pretend page.
 - **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
 
diff --git a/README.md b/README.md
index 1dd8e28..8c7b7c0 100644
--- a/README.md
+++ b/README.md
@@ -56,7 +56,7 @@ The details come from the Company Master Data of the Ministry of Corporate Affai
 
 1. Your browser checks every line and shows the format results.
 2. It sends up to 25 different valid numbers to this app's own backend, `/api/lookup`.
-3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
+3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.
 4. The page adds the answers to the results.
 
 Each valid number gets one of four answers:
@@ -74,7 +74,7 @@ Each valid number gets one of four answers:
 - **Company type** is decoded from the CIN. The register's own class, such as Private or Public, is shown beside it. They are different things: a not-for-profit company can have the class Private.
 - **A registration date that is impossible, in the future or before 1850** is never shown. The year then comes from the CIN, and the page says so.
 
-**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
+**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds, even if some numbers still have no answer. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
 
 **While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.
 
@@ -83,7 +83,7 @@ Each valid number gets one of four answers:
 - It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
 - Some records are missing. It appears to have no Chhattisgarh companies, for example.
 - A status is as old as the copy, so it may have changed since.
-- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
+- All visitors share one API key, so heavy use can make lookups unavailable for a while. The half second between requests applies to each check, not to all visitors together. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
 
 For anything important, check with the [Ministry of Corporate Affairs](https://www.mca.gov.in/).
 
diff --git a/docs/architecture.md b/docs/architecture.md
index 1fa221b..4336f94 100644
--- a/docs/architecture.md
+++ b/docs/architecture.md
@@ -113,7 +113,7 @@ L17110MH1973PLC01978
 3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
 4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
 5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
-6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
+6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
 7. **Reply.** It returns only the fields we need, never the key or registered addresses.
 8. **Combine.** Line 1 gains its name, status and class. Its listing, state and year now come from the register too. Line 2 gains its name, status, state and year. Each detail is labelled "From register" or "Decoded from CIN".
 
@@ -161,7 +161,7 @@ There are four time limits, each longer than the one before:
   - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
   - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 60 seconds above.
 - A request that needs more than 20 seconds just to reach the backend could still be running after 60.
-- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
+- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check. Different lists checked quickly one after another run side by side.
 
 ## 5. The backend request
 
@@ -275,7 +275,7 @@ This is a calculated limit, not a measurement. The largest reply that our search
 | Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |
 | Someone pastes code | Shown as plain text, never run | `app.js` |
 
-**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
+**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run of the backend knows only its own requests. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
 
 ## 7. Hosting
 
diff --git a/docs/requirements.md b/docs/requirements.md
index a448946..11a54f4 100644
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -209,8 +209,8 @@ Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and
 The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
 
 - The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
-- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
-- When the API is healthy, 25 lookups should take about 5 seconds.
+- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
+- With quick answers, 25 lookups take about 12.5 seconds (section 6).
 
 IN-13 is only a safety limit, to stop an enormous paste from freezing the page.
 
@@ -347,6 +347,7 @@ Suggested corrections are shown to the user, never applied automatically.
 | API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
 | API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
 | API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
+| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |
 
 **What each API response means:**
 
@@ -362,7 +363,11 @@ Suggested corrections are shown to the user, never applied automatically.
 | HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
 | Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
 
-**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
+**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**.
+
+**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The number of 500 ms is our judgement, because no limit is documented. It applies to one submission, which is one run of the backend. It is **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.
+
+**How long 25 identifiers take:** about **12.5 seconds** for the first attempts if answers are quick, because the last request starts 12 seconds after the first. Retries and slow answers add to that. The 30 seconds of API-7 remain the actual limit, so some results may be "Register unavailable" if requests take too long.
 
 ## 7. Result states
 
@@ -573,7 +578,7 @@ Which result belongs to which entry:
 | REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
 | REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
 
-**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
+**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so several people using the application together could still cause a block.
 
 ## 13. Out of scope for the MVP
 
@@ -698,6 +703,7 @@ Expected results come from our tests on 29 December 2026. They may change when t
 | T38 | 10 lookups | Never more than 3 at once |
 | T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. "Register unavailable" |
 | T95 | The details of a record are over the size limit (SEC-9) | Exactly one attempt. The message says that the details exceed the size limit, and does not suggest waiting. No part of the record is shown. Everything decoded from the CIN stays |
+| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |
 
 **Checking again (UX-4) and waiting too long (UX-10), also simulated:**
 
@@ -872,6 +878,7 @@ Written on 30 December 2026. **This section is only a record.** The current requ
 | OUT-5 | The explanation "so this year comes from the CIN" was for every entry, but an LLPIN contains no year | An LLP shows "Not available", with a shorter explanation |
 | DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
 | API-9 | Nothing about redirects | Never followed |
+| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
 | IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
 | SEC-9 | No limit for the size of a reply | 30,000 bytes, with limits for its parts |
 | ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
diff --git a/src/register.js b/src/register.js
index 62f25ea..ab82168 100644
--- a/src/register.js
+++ b/src/register.js
@@ -9,6 +9,7 @@ const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82
 
 export const LIMITS = {
   atOnce: 3, // API-3
+  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
   attemptMs: 8_000, // API-4
   retryDelayMs: 1_000, // API-5
   totalMs: 30_000, // API-7
@@ -31,7 +32,7 @@ const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
 // today is a date such as "2026-12-30".
 export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
   // Shared by every lookup in this submission.
-  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
+  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
   const results = [];
   let next = 0;
 
@@ -62,8 +63,24 @@ async function lookUpOne(identifier, run) {
   return tryOnce(identifier, run);
 }
 
+// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
+// order in which they are asked for. Running only 3 at once is not enough: when answers are quick,
+// about 8 requests start each second, and data.gov.in has refused such a burst (HTTP 429).
+// This spreads out one submission only. It cannot see the requests of other visitors.
+async function waitForTurn(run) {
+  const startsAt = Math.max(Date.now(), run.nextStartAt);
+  run.nextStartAt = startsAt + run.limits.startGapMs;
+
+  // After a refusal, or at the total limit, nothing more is sent. So there is nothing to wait for.
+  const waitUntil = Math.min(startsAt, run.endsAt);
+  while (Date.now() < waitUntil && !run.rateLimited) {
+    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again
+  }
+}
+
 async function tryOnce(identifier, run) {
   if (!run.apiKey) return unavailable("key_missing");
+  await waitForTurn(run); // the retry waits for its turn too
   if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
   const timeLeft = run.endsAt - Date.now();
   if (timeLeft <= 0) return unavailable("out_of_time");
diff --git a/tests/lookup-api.test.js b/tests/lookup-api.test.js
index dc78348..53f0b5c 100644
--- a/tests/lookup-api.test.js
+++ b/tests/lookup-api.test.js
@@ -5,6 +5,8 @@ import { afterEach, beforeEach, describe, test } from "node:test";
 import assert from "node:assert/strict";
 import { createServer } from "node:http";
 import * as backend from "../api/lookup.js";
+import { LIMITS } from "../src/register.js";
+import { onPretendClock } from "./pretend-clock.js";
 
 const CIN = "L17110MH1973PLC019786";
 const LLPIN = "AAA-0565";
@@ -14,11 +16,13 @@ const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL202
 const realFetch = globalThis.fetch;
 const realKey = process.env.DATA_GOV_IN_API_KEY;
 const realError = console.error;
+const realGap = LIMITS.startGapMs;
 let requested;
 let logs;
 
 beforeEach(() => {
   process.env.DATA_GOV_IN_API_KEY = KEY;
+  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. Two tests use the real gap
   logs = [];
   console.error = (...parts) => logs.push(parts.join(" "));
   fakeRegister((identifier) => found(identifier));
@@ -26,6 +30,7 @@ beforeEach(() => {
 afterEach(() => {
   globalThis.fetch = realFetch;
   console.error = realError;
+  LIMITS.startGapMs = realGap;
   if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
   else process.env.DATA_GOV_IN_API_KEY = realKey;
 });
@@ -84,6 +89,36 @@ describe("accepted requests", () => {
     assert.equal(requested.length, 25);
     assert.equal(most, 3);
   });
+
+  test("with the real limits, requests to the register start half a second apart", async () => {
+    LIMITS.startGapMs = realGap;
+    const began = performance.now();
+    const startTimes = [];
+    fakeRegister((identifier) => {
+      startTimes.push(performance.now() - began);
+      return found(identifier);
+    });
+    assert.equal((await send(cins(3))).status, 200);
+    assert.equal(startTimes.length, 3);
+    // 5 milliseconds are for the rounding of the clocks.
+    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
+  });
+
+  // On a pretend clock, a busy computer cannot make a request late. So this also checks the latest time allowed.
+  test("T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds", async (t) => {
+    LIMITS.startGapMs = realGap;
+    const startTimes = [];
+    fakeRegister(async (identifier) => {
+      startTimes.push(Date.now());
+      await new Promise((done) => setTimeout(done, 450)); // a usual answer
+      return found(identifier);
+    });
+    const { result, took } = await onPretendClock(t, () => send(cins(25)));
+    assert.equal(result.status, 200);
+    assert.deepEqual(requested, cins(25));
+    startTimes.forEach((time, index) => assert.ok(time >= index * 500 && time <= index * 500 + 50, `request ${index + 1} started after ${time} ms`));
+    assert.ok(took >= 12_400 && took <= 12_600, `took ${took} ms`);
+  });
 });
 
 describe("refused requests never reach the register", () => {
diff --git a/tests/pretend-clock.js b/tests/pretend-clock.js
new file mode 100644
index 0000000..225ed41
--- /dev/null
+++ b/tests/pretend-clock.js
@@ -0,0 +1,29 @@
+// A pretend clock for tests about waiting. The test itself moves it forward, so 12 seconds pass in a
+// moment, and a busy computer cannot make anything late. Not a test file: the tests import it.
+
+import assert from "node:assert/strict";
+import { syncBuiltinESMExports } from "node:module";
+
+const STEP_MS = 10;
+
+// Runs work() on the pretend clock until it is done. Gives its result, and how many pretend
+// milliseconds it took. The clock starts at 0, so inside work() Date.now() is the time since the start.
+export async function onPretendClock(t, work) {
+  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
+  syncBuiltinESMExports(); // or the wait() that src/register.js imports from Node would use the real clock
+  try {
+    let took = null;
+    const finish = () => { took = Date.now(); };
+    const result = work();
+    result.then(finish, finish);
+    while (took === null) {
+      await new Promise(setImmediate); // lets everything happen that is due at this moment
+      assert.ok(Date.now() < 60_000, "still not done after 60 pretend seconds");
+      t.mock.timers.tick(STEP_MS);
+    }
+    return { result: await result, took };
+  } finally {
+    t.mock.timers.reset();
+    syncBuiltinESMExports();
+  }
+}
diff --git a/tests/register.test.js b/tests/register.test.js
index da723f8..6c98d62 100644
--- a/tests/register.test.js
+++ b/tests/register.test.js
@@ -4,13 +4,15 @@
 
 import { afterEach, beforeEach, describe, test } from "node:test";
 import assert from "node:assert/strict";
-import { lookUpAll, todayInIndia } from "../src/register.js";
+import { LIMITS, lookUpAll, todayInIndia } from "../src/register.js";
+import { MAX_LOOKUPS } from "../public/js/list.js";
+import { onPretendClock } from "./pretend-clock.js";
 
 const CIN = "L17110MH1973PLC019786";
 const LLPIN = "AAA-0565";
 const KEY = "MADE-UP-KEY-123";
 const TODAY = "2026-12-30";
-const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
+const FAST = { atOnce: 3, startGapMs: 0, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
 
 const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
 
@@ -290,7 +292,7 @@ describe("several lookups", () => {
   test("T36: when every request hangs, everything still stops at the total limit", async () => {
     fakeRegister((identifier, attempt, options) => hang(options));
     const startedAt = performance.now();
-    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
+    const results = await lookUp(cins(25), { atOnce: 3, startGapMs: 0, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
     const took = performance.now() - startedAt;
     assert.ok(took < 600, `took ${took} ms`);
     assert.equal(results.length, 25);
@@ -306,6 +308,103 @@ describe("several lookups", () => {
   });
 });
 
+describe("requests are spread out, because data.gov.in refuses a burst", () => {
+  let startTimes; // for each request, in milliseconds since just before the lookups began
+
+  function timedRegister(answer) {
+    const began = Date.now();
+    startTimes = [];
+    fakeRegister((...request) => {
+      startTimes.push(Date.now() - began);
+      return answer(...request);
+    });
+  }
+
+  // No request may start before its turn. The 5 milliseconds are for the rounding of the clocks.
+  // A busy computer can start one late, so on the real clock this does not check for that. Nothing can be
+  // late on the pretend clock, so the tests that use it also say how late a request may be.
+  function assertSpreadOut(gap, maxLate = Infinity) {
+    startTimes.forEach((time, index) => {
+      const late = time - index * gap;
+      assert.ok(late >= -5 && late <= maxLate, `request ${index + 1} started after ${time} ms`);
+    });
+  }
+
+  // These use the real limits. Answers of 1,400 milliseconds are the harder case: a new request can still
+  // start every 500, but only while 3 run at once and the gap is counted from start to start.
+  const answerTimes = { "quick answers do not make requests start sooner": 0, "slower answers do not make them start later": 1_400 };
+  for (const [name, answerMs] of Object.entries(answerTimes)) {
+    test(`T96: ${name}`, async (t) => {
+      const list = cins(25);
+      const { result: results } = await onPretendClock(t, () => {
+        timedRegister(async (identifier) => {
+          await new Promise((done) => setTimeout(done, answerMs));
+          return found(identifier);
+        });
+        return lookUp(list, LIMITS);
+      });
+      assertSpreadOut(500, 50);
+      assert.deepEqual(requested, list); // in the order of the list
+      assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
+    });
+  }
+
+  test("T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit", async (t) => {
+    const { result: results, took } = await onPretendClock(t, () => {
+      timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
+      return lookUp(cins(25), LIMITS);
+    });
+    assert.equal(requested.length, 50); // two for each number
+    assertSpreadOut(500, 50);
+    assert.ok(took < LIMITS.totalMs, `took ${took} ms`);
+    assert.ok(results.every(({ outcome }) => outcome === "found"));
+  });
+
+  test("a retry waits for its turn too", async () => {
+    timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
+    const results = await lookUp(cins(4), { ...FAST, startGapMs: 50 });
+    assert.equal(requested.length, 8); // two for each number
+    assertSpreadOut(50);
+    assert.ok(results.every(({ outcome }) => outcome === "found"));
+  });
+
+  test("T38: slow answers still never overlap more than 3 at a time", async () => {
+    let running = 0;
+    let most = 0;
+    timedRegister(async (identifier) => {
+      most = Math.max(most, ++running);
+      await new Promise((done) => setTimeout(done, 150));
+      running--;
+      return found(identifier);
+    });
+    await lookUp(cins(9), { ...FAST, startGapMs: 10, attemptMs: 1_000 });
+    assert.equal(most, 3);
+    assertSpreadOut(10);
+  });
+
+  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => {
+    timedRegister((identifier) => (requested.length === 3 ? json({}, 429) : found(identifier)));
+    const startedAt = performance.now();
+    const results = await lookUp(cins(25), { ...FAST, startGapMs: 100 });
+    assert.equal(requested.length, 3);
+    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", "found", ...Array(23).fill("rate_limited")]);
+    assert.ok(performance.now() - startedAt < 1_500); // 22 more turns would take another 2.2 seconds
+  });
+
+  test("API-7: waiting for a turn never lasts longer than the total limit", async () => {
+    timedRegister((identifier) => found(identifier));
+    const startedAt = performance.now();
+    const results = await lookUp(cins(5), { ...FAST, startGapMs: 2_000, totalMs: 100 });
+    assert.ok(performance.now() - startedAt < 1_000);
+    assert.equal(requested.length, 1);
+    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
+  });
+
+  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
+    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
+  });
+});
+
 test("T40: the key and the address never appear in results, even when an error contains them", async () => {
   globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
   assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);

```

</details>

<details>
<summary>Tool call 1018 · Bash: Compare the staged content with the reviewed files and look for secrets · 23:32:01</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"
node -e '
const { execFileSync } = require("child_process"), fs = require("fs"), crypto = require("crypto"); const git = (...a) => execFileSync("git", a, { maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
const approved = ["CLAUDE.md", "README.md", "docs/architecture.md", "docs/requirements.md", "src/register.js", "tests/lookup-api.test.js", "tests/register.test.js", "tests/pretend-clock.js"].sort();
const staged = git("diff", "--cached", "--name-only").toString().trim().split("\n").sort(); console.log("staged files are exactly the eight approved ones:", JSON.stringify(staged) === JSON.stringify(approved));
const reviewed = Object.fromEntries(fs.readFileSync(process.argv[1], "utf8").trim().split("\n").map((l) => { const [h, f] = l.split(/ [ *]/); return [f, h]; })); const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
for (const f of staged) { const inGit = git("show", ":" + f), onDisk = fs.readFileSync(f), same = inGit.equals(onDisk), sameText = inGit.toString().replaceAll("\r\n", "\n") === onDisk.toString().replaceAll("\r\n", "\n"); console.log("  ", f.padEnd(27), "as reviewed:", sha(onDisk) === reviewed[f], "| staged content equals the file:", same ? "yes" : sameText ? "yes (only the Windows line endings differ, as before)" : "NO"); }
const key = fs.readFileSync(".env", "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*"?([^"\r\n]+)/m)[1].trim(), diff = git("diff", "--cached").toString(); console.log("the API key in the staged changes:", diff.includes(key) || diff.includes(encodeURIComponent(key)) ? "FOUND" : "no");
console.log("not staged:", [".env", "ai-chats/claude-code/", "scripts/export_claude_chats.py"].map((p) => `${p} ${staged.some((f) => f === p || f.startsWith(p)) ? "IS STAGED" : "ok"}`).join(", "));' "$S/all-before.sha"
echo "changes left outside the commit in tracked files: $(git diff --name-only 2>/dev/null | wc -l)"; git check-ignore -q .env && echo ".env is ignored by Git"
```

**description:** `Compare the staged content with the reviewed files and look for secrets`

</details>

<details>
<summary>Output of tool call 1018 · 23:32:07</summary>

```text
staged files are exactly the eight approved ones: true
   CLAUDE.md                   as reviewed: true | staged content equals the file: yes
   README.md                   as reviewed: true | staged content equals the file: yes (only the Windows line endings differ, as before)
   docs/architecture.md        as reviewed: true | staged content equals the file: yes
   docs/requirements.md        as reviewed: true | staged content equals the file: yes
   src/register.js             as reviewed: true | staged content equals the file: yes
   tests/lookup-api.test.js    as reviewed: true | staged content equals the file: yes
   tests/pretend-clock.js      as reviewed: true | staged content equals the file: yes
   tests/register.test.js      as reviewed: true | staged content equals the file: yes
the API key in the staged changes: no
not staged: .env ok, ai-chats/claude-code/ ok, scripts/export_claude_chats.py ok
changes left outside the commit in tracked files: 0
.env is ignored by Git
```

</details>

### Claude · 30 December 2026, 23:32:13 IST

Every staged file matches what you reviewed, byte for byte. The diff was too long to show in one piece, so I'll read the rest of it before I commit.

<details>
<summary>Tool call 1019 · Read: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\… · 23:32:13</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tool-results\bu1ktzuz9.txt`

</details>

<details>
<summary>Output of tool call 1019 · 23:32:14</summary>

```text
1	diff --git a/CLAUDE.md b/CLAUDE.md
2	index e8393d2..06e830d 100644
3	--- a/CLAUDE.md
4	+++ b/CLAUDE.md
5	@@ -58,11 +58,11 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
6	   - The register's listing, state and year come first, with the CIN's value in a note (OUT-3). The register's class is shown beside the decoded type (OUT-4).
7	   - `app.js` keeps one record for each number: waiting, or its answer. The page does not send a number with a record again, even if the text has changed since (UX-4). After a lost connection the browser itself may repeat a request, which the page cannot prevent. A number whose lookup failed loses its record at the next check. See `docs/architecture.md`, section 4.
8	   - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).
9	-  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
10	+  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, start times at least 500 ms apart including retries (API-10), 8 seconds each, one retry, 30 seconds in total. The spacing covers one run of the backend, not all visitors together. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
11	   - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid. The page explains two reasons for `unavailable`: `rate_limited` and `record_too_large` (ST-5).
12	   - The key is part of every data.gov.in address. Never log or return an address or an error's own message.
13	 - **Run it:** `npm start`, then open http://localhost:3000. It reads `.env` if there is one. `scripts/dev-server.js` is for development only.
14	-- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.
15	+- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 420 tests: 419 passed and 1 was skipped, because Windows did not allow a link to a single file. Tests of exact timing use `tests/pretend-clock.js`, because a busy computer makes real timers late.
16	 - **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover the design. `tests/app.test.js` runs the real `app.js` on a small pretend page.
17	 - **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
18	 
19	diff --git a/README.md b/README.md
20	index 1dd8e28..8c7b7c0 100644
21	--- a/README.md
22	+++ b/README.md
23	@@ -56,7 +56,7 @@ The details come from the Company Master Data of the Ministry of Corporate Affai
24	 
25	 1. Your browser checks every line and shows the format results.
26	 2. It sends up to 25 different valid numbers to this app's own backend, `/api/lookup`.
27	-3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
28	+3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.
29	 4. The page adds the answers to the results.
30	 
31	 Each valid number gets one of four answers:
32	@@ -74,7 +74,7 @@ Each valid number gets one of four answers:
33	 - **Company type** is decoded from the CIN. The register's own class, such as Private or Public, is shown beside it. They are different things: a not-for-profit company can have the class Private.
34	 - **A registration date that is impossible, in the future or before 1850** is never shown. The year then comes from the CIN, and the page says so.
35	 
36	-**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
37	+**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds, even if some numbers still have no answer. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
38	 
39	 **While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.
40	 
41	@@ -83,7 +83,7 @@ Each valid number gets one of four answers:
42	 - It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
43	 - Some records are missing. It appears to have no Chhattisgarh companies, for example.
44	 - A status is as old as the copy, so it may have changed since.
45	-- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
46	+- All visitors share one API key, so heavy use can make lookups unavailable for a while. The half second between requests applies to each check, not to all visitors together. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
47	 
48	 For anything important, check with the [Ministry of Corporate Affairs](https://www.mca.gov.in/).
49	 
50	diff --git a/docs/architecture.md b/docs/architecture.md
51	index 1fa221b..4336f94 100644
52	--- a/docs/architecture.md
53	+++ b/docs/architecture.md
54	@@ -113,7 +113,7 @@ L17110MH1973PLC01978
55	 3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
56	 4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
57	 5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
58	-6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
59	+6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
60	 7. **Reply.** It returns only the fields we need, never the key or registered addresses.
61	 8. **Combine.** Line 1 gains its name, status and class. Its listing, state and year now come from the register too. Line 2 gains its name, status, state and year. Each detail is labelled "From register" or "Decoded from CIN".
62	 
63	@@ -161,7 +161,7 @@ There are four time limits, each longer than the one before:
64	   - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
65	   - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 60 seconds above.
66	 - A request that needs more than 20 seconds just to reach the backend could still be running after 60.
67	-- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
68	+- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check. Different lists checked quickly one after another run side by side.
69	 
70	 ## 5. The backend request
71	 
72	@@ -275,7 +275,7 @@ This is a calculated limit, not a measurement. The largest reply that our search
73	 | Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |
74	 | Someone pastes code | Shown as plain text, never run | `app.js` |
75	 
76	-**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
77	+**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run of the backend knows only its own requests. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
78	 
79	 ## 7. Hosting
80	 
81	diff --git a/docs/requirements.md b/docs/requirements.md
82	index a448946..11a54f4 100644
83	--- a/docs/requirements.md
84	+++ b/docs/requirements.md
85	@@ -209,8 +209,8 @@ Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and
86	 The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
87	 
88	 - The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
89	-- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
90	-- When the API is healthy, 25 lookups should take about 5 seconds.
91	+- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
92	+- With quick answers, 25 lookups take about 12.5 seconds (section 6).
93	 
94	 IN-13 is only a safety limit, to stop an enormous paste from freezing the page.
95	 
96	@@ -347,6 +347,7 @@ Suggested corrections are shown to the user, never applied automatically.
97	 | API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
98	 | API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
99	 | API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
100	+| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |
101	 
102	 **What each API response means:**
103	 
104	@@ -362,7 +363,11 @@ Suggested corrections are shown to the user, never applied automatically.
105	 | HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
106	 | Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
107	 
108	-**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
109	+**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**.
110	+
111	+**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The number of 500 ms is our judgement, because no limit is documented. It applies to one submission, which is one run of the backend. It is **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.
112	+
113	+**How long 25 identifiers take:** about **12.5 seconds** for the first attempts if answers are quick, because the last request starts 12 seconds after the first. Retries and slow answers add to that. The 30 seconds of API-7 remain the actual limit, so some results may be "Register unavailable" if requests take too long.
114	 
115	 ## 7. Result states
116	 
117	@@ -573,7 +578,7 @@ Which result belongs to which entry:
118	 | REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
119	 | REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
120	 
121	-**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
122	+**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so several people using the application together could still cause a block.
123	 
124	 ## 13. Out of scope for the MVP
125	 
126	@@ -698,6 +703,7 @@ Expected results come from our tests on 29 December 2026. They may change when t
127	 | T38 | 10 lookups | Never more than 3 at once |
128	 | T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. "Register unavailable" |
129	 | T95 | The details of a record are over the size limit (SEC-9) | Exactly one attempt. The message says that the details exceed the size limit, and does not suggest waiting. No part of the record is shown. Everything decoded from the CIN stays |
130	+| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |
131	 
132	 **Checking again (UX-4) and waiting too long (UX-10), also simulated:**
133	 
134	@@ -872,6 +878,7 @@ Written on 30 December 2026. **This section is only a record.** The current requ
135	 | OUT-5 | The explanation "so this year comes from the CIN" was for every entry, but an LLPIN contains no year | An LLP shows "Not available", with a shorter explanation |
136	 | DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
137	 | API-9 | Nothing about redirects | Never followed |
138	+| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
139	 | IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
140	 | SEC-9 | No limit for the size of a reply | 30,000 bytes, with limits for its parts |
141	 | ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
142	diff --git a/src/register.js b/src/register.js
143	index 62f25ea..ab82168 100644
144	--- a/src/register.js
145	+++ b/src/register.js
146	@@ -9,6 +9,7 @@ const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82
147	 
148	 export const LIMITS = {
149	   atOnce: 3, // API-3
150	+  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
151	   attemptMs: 8_000, // API-4
152	   retryDelayMs: 1_000, // API-5
153	   totalMs: 30_000, // API-7
154	@@ -31,7 +32,7 @@ const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
155	 // today is a date such as "2026-12-30".
156	 export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
157	   // Shared by every lookup in this submission.
158	-  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
159	+  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
160	   const results = [];
161	   let next = 0;
162	 
163	@@ -62,8 +63,24 @@ async function lookUpOne(identifier, run) {
164	   return tryOnce(identifier, run);
165	 }
166	 
167	+// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
168	+// order in which they are asked for. Running only 3 at once is not enough: when answers are quick,
169	+// about 8 requests start each second, and data.gov.in has refused such a burst (HTTP 429).
170	+// This spreads out one submission only. It cannot see the requests of other visitors.
171	+async function waitForTurn(run) {
172	+  const startsAt = Math.max(Date.now(), run.nextStartAt);
173	+  run.nextStartAt = startsAt + run.limits.startGapMs;
174	+
175	+  // After a refusal, or at the total limit, nothing more is sent. So there is nothing to wait for.
176	+  const waitUntil = Math.min(startsAt, run.endsAt);
177	+  while (Date.now() < waitUntil && !run.rateLimited) {
178	+    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again
179	+  }
180	+}
181	+
182	 async function tryOnce(identifier, run) {
183	   if (!run.apiKey) return unavailable("key_missing");
184	+  await waitForTurn(run); // the retry waits for its turn too
185	   if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
186	   const timeLeft = run.endsAt - Date.now();
187	   if (timeLeft <= 0) return unavailable("out_of_time");
188	diff --git a/tests/lookup-api.test.js b/tests/lookup-api.test.js
189	index dc78348..53f0b5c 100644
190	--- a/tests/lookup-api.test.js
191	+++ b/tests/lookup-api.test.js
192	@@ -5,6 +5,8 @@ import { afterEach, beforeEach, describe, test } from "node:test";
193	 import assert from "node:assert/strict";
194	 import { createServer } from "node:http";
195	 import * as backend from "../api/lookup.js";
196	+import { LIMITS } from "../src/register.js";
197	+import { onPretendClock } from "./pretend-clock.js";
198	 
199	 const CIN = "L17110MH1973PLC019786";
200	 const LLPIN = "AAA-0565";
201	@@ -14,11 +16,13 @@ const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL202
202	 const realFetch = globalThis.fetch;
203	 const realKey = process.env.DATA_GOV_IN_API_KEY;
204	 const realError = console.error;
205	+const realGap = LIMITS.startGapMs;
206	 let requested;
207	 let logs;
208	 
209	 beforeEach(() => {
210	   process.env.DATA_GOV_IN_API_KEY = KEY;
211	+  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. Two tests use the real gap
212	   logs = [];
213	   console.error = (...parts) => logs.push(parts.join(" "));
214	   fakeRegister((identifier) => found(identifier));
215	@@ -26,6 +30,7 @@ beforeEach(() => {
216	 afterEach(() => {
217	   globalThis.fetch = realFetch;
218	   console.error = realError;
219	+  LIMITS.startGapMs = realGap;
220	   if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
221	   else process.env.DATA_GOV_IN_API_KEY = realKey;
222	 });
223	@@ -84,6 +89,36 @@ describe("accepted requests", () => {
224	     assert.equal(requested.length, 25);
225	     assert.equal(most, 3);
226	   });
227	+
228	+  test("with the real limits, requests to the register start half a second apart", async () => {
229	+    LIMITS.startGapMs = realGap;
230	+    const began = performance.now();
231	+    const startTimes = [];
232	+    fakeRegister((identifier) => {
233	+      startTimes.push(performance.now() - began);
234	+      return found(identifier);
235	+    });
236	+    assert.equal((await send(cins(3))).status, 200);
237	+    assert.equal(startTimes.length, 3);
238	+    // 5 milliseconds are for the rounding of the clocks.
239	+    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
240	+  });
241	+
242	+  // On a pretend clock, a busy computer cannot make a request late. So this also checks the latest time allowed.
243	+  test("T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds", async (t) => {
244	+    LIMITS.startGapMs = realGap;
245	+    const startTimes = [];
246	+    fakeRegister(async (identifier) => {
247	+      startTimes.push(Date.now());
248	+      await new Promise((done) => setTimeout(done, 450)); // a usual answer
249	+      return found(identifier);
250	+    });
251	+    const { result, took } = await onPretendClock(t, () => send(cins(25)));
252	+    assert.equal(result.status, 200);
253	+    assert.deepEqual(requested, cins(25));
254	+    startTimes.forEach((time, index) => assert.ok(time >= index * 500 && time <= index * 500 + 50, `request ${index + 1} started after ${time} ms`));
255	+    assert.ok(took >= 12_400 && took <= 12_600, `took ${took} ms`);
256	+  });
257	 });
258	 
259	 describe("refused requests never reach the register", () => {
260	diff --git a/tests/pretend-clock.js b/tests/pretend-clock.js
261	new file mode 100644
262	index 0000000..225ed41
263	--- /dev/null
264	+++ b/tests/pretend-clock.js
265	@@ -0,0 +1,29 @@
266	+// A pretend clock for tests about waiting. The test itself moves it forward, so 12 seconds pass in a
267	+// moment, and a busy computer cannot make anything late. Not a test file: the tests import it.
268	+
269	+import assert from "node:assert/strict";
270	+import { syncBuiltinESMExports } from "node:module";
271	+
272	+const STEP_MS = 10;
273	+
274	+// Runs work() on the pretend clock until it is done. Gives its result, and how many pretend
275	+// milliseconds it took. The clock starts at 0, so inside work() Date.now() is the time since the start.
276	+export async function onPretendClock(t, work) {
277	+  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
278	+  syncBuiltinESMExports(); // or the wait() that src/register.js imports from Node would use the real clock
279	+  try {
280	+    let took = null;
281	+    const finish = () => { took = Date.now(); };
282	+    const result = work();
283	+    result.then(finish, finish);
284	+    while (took === null) {
285	+      await new Promise(setImmediate); // lets everything happen that is due at this moment
286	+      assert.ok(Date.now() < 60_000, "still not done after 60 pretend seconds");
287	+      t.mock.timers.tick(STEP_MS);
288	+    }
289	+    return { result: await result, took };
290	+  } finally {
291	+    t.mock.timers.reset();
292	+    syncBuiltinESMExports();
293	+  }
294	+}
295	diff --git a/tests/register.test.js b/tests/register.test.js
296	index da723f8..6c98d62 100644
297	--- a/tests/register.test.js
298	+++ b/tests/register.test.js
299	@@ -4,13 +4,15 @@
300	 
301	 import { afterEach, beforeEach, describe, test } from "node:test";
302	 import assert from "node:assert/strict";
303	-import { lookUpAll, todayInIndia } from "../src/register.js";
304	+import { LIMITS, lookUpAll, todayInIndia } from "../src/register.js";
305	+import { MAX_LOOKUPS } from "../public/js/list.js";
306	+import { onPretendClock } from "./pretend-clock.js";
307	 
308	 const CIN = "L17110MH1973PLC019786";
309	 const LLPIN = "AAA-0565";
310	 const KEY = "MADE-UP-KEY-123";
311	 const TODAY = "2026-12-30";
312	-const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
313	+const FAST = { atOnce: 3, startGapMs: 0, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
314	 
315	 const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
316	 
317	@@ -290,7 +292,7 @@ describe("several lookups", () => {
318	   test("T36: when every request hangs, everything still stops at the total limit", async () => {
319	     fakeRegister((identifier, attempt, options) => hang(options));
320	     const startedAt = performance.now();
321	-    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
322	+    const results = await lookUp(cins(25), { atOnce: 3, startGapMs: 0, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
323	     const took = performance.now() - startedAt;
324	     assert.ok(took < 600, `took ${took} ms`);
325	     assert.equal(results.length, 25);
326	@@ -306,6 +308,103 @@ describe("several lookups", () => {
327	   });
328	 });
329	 
330	+describe("requests are spread out, because data.gov.in refuses a burst", () => {
331	+  let startTimes; // for each request, in milliseconds since just before the lookups began
332	+
333	+  function timedRegister(answer) {
334	+    const began = Date.now();
335	+    startTimes = [];
336	+    fakeRegister((...request) => {
337	+      startTimes.push(Date.now() - began);
338	+      return answer(...request);
339	+    });
340	+  }
341	+
342	+  // No request may start before its turn. The 5 milliseconds are for the rounding of the clocks.
343	+  // A busy computer can start one late, so on the real clock this does not check for that. Nothing can be
344	+  // late on the pretend clock, so the tests that use it also say how late a request may be.
345	+  function assertSpreadOut(gap, maxLate = Infinity) {
346	+    startTimes.forEach((time, index) => {
347	+      const late = time - index * gap;
348	+      assert.ok(late >= -5 && late <= maxLate, `request ${index + 1} started after ${time} ms`);
349	+    });
350	+  }
351	+
352	+  // These use the real limits. Answers of 1,400 milliseconds are the harder case: a new request can still
353	+  // start every 500, but only while 3 run at once and the gap is counted from start to start.
354	+  const answerTimes = { "quick answers do not make requests start sooner": 0, "slower answers do not make them start later": 1_400 };
355	+  for (const [name, answerMs] of Object.entries(answerTimes)) {
356	+    test(`T96: ${name}`, async (t) => {
357	+      const list = cins(25);
358	+      const { result: results } = await onPretendClock(t, () => {
359	+        timedRegister(async (identifier) => {
360	+          await new Promise((done) => setTimeout(done, answerMs));
361	+          return found(identifier);
362	+        });
363	+        return lookUp(list, LIMITS);
364	+      });
365	+      assertSpreadOut(500, 50);
366	+      assert.deepEqual(requested, list); // in the order of the list
367	+      assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
368	+    });
369	+  }
370	+
371	+  test("T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit", async (t) => {
372	+    const { result: results, took } = await onPretendClock(t, () => {
373	+      timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
374	+      return lookUp(cins(25), LIMITS);
375	+    });
376	+    assert.equal(requested.length, 50); // two for each number
377	+    assertSpreadOut(500, 50);
378	+    assert.ok(took < LIMITS.totalMs, `took ${took} ms`);
379	+    assert.ok(results.every(({ outcome }) => outcome === "found"));
380	+  });
381	+
382	+  test("a retry waits for its turn too", async () => {
383	+    timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
384	+    const results = await lookUp(cins(4), { ...FAST, startGapMs: 50 });
385	+    assert.equal(requested.length, 8); // two for each number
386	+    assertSpreadOut(50);
387	+    assert.ok(results.every(({ outcome }) => outcome === "found"));
388	+  });
389	+
390	+  test("T38: slow answers still never overlap more than 3 at a time", async () => {
391	+    let running = 0;
392	+    let most = 0;
393	+    timedRegister(async (identifier) => {
394	+      most = Math.max(most, ++running);
395	+      await new Promise((done) => setTimeout(done, 150));
396	+      running--;
397	+      return found(identifier);
398	+    });
399	+    await lookUp(cins(9), { ...FAST, startGapMs: 10, attemptMs: 1_000 });
400	+    assert.equal(most, 3);
401	+    assertSpreadOut(10);
402	+  });
403	+
404	+  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => {
405	+    timedRegister((identifier) => (requested.length === 3 ? json({}, 429) : found(identifier)));
406	+    const startedAt = performance.now();
407	+    const results = await lookUp(cins(25), { ...FAST, startGapMs: 100 });
408	+    assert.equal(requested.length, 3);
409	+    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", "found", ...Array(23).fill("rate_limited")]);
410	+    assert.ok(performance.now() - startedAt < 1_500); // 22 more turns would take another 2.2 seconds
411	+  });
412	+
413	+  test("API-7: waiting for a turn never lasts longer than the total limit", async () => {
414	+    timedRegister((identifier) => found(identifier));
415	+    const startedAt = performance.now();
416	+    const results = await lookUp(cins(5), { ...FAST, startGapMs: 2_000, totalMs: 100 });
417	+    assert.ok(performance.now() - startedAt < 1_000);
418	+    assert.equal(requested.length, 1);
419	+    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
420	+  });
421	+
422	+  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
423	+    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
424	+  });
425	+});
426	+
427	 test("T40: the key and the address never appear in results, even when an error contains them", async () => {
428	   globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
429	   assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
430	
```

</details>

### Claude · 30 December 2026, 23:32:16 IST

I've read the whole staged diff. It is exactly what you reviewed, with nothing unexpected in it, so I'm committing with your exact message.

<details>
<summary>Tool call 1020 · Bash: Commit the eight staged files with the approved message · 23:32:17</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; [ "$(git branch --show-current)" = hosting-test ] && [ "$(git diff --cached --name-only | wc -l)" = 8 ] && git commit -m "feat: space out register requests"; echo "exit code: $?"
```

**description:** `Commit the eight staged files with the approved message`

</details>

<details>
<summary>Output of tool call 1020 · 23:32:27</summary>

```text
[hosting-test a3d0a1a] feat: space out register requests
 8 files changed, 203 insertions(+), 16 deletions(-)
 create mode 100644 tests/pretend-clock.js
exit code: 0
```

</details>

<details>
<summary>Tool call 1021 · Bash: Report the commit and confirm that nothing else changed · 23:32:32</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"
echo "=== the commit"; git log -1 --format="hash:    %H%nmessage: %B" | sed '/^$/d'; echo "lines in the message: $(git log -1 --format=%B | sed '/^$/d' | wc -l)"
echo "=== files in it"; git show --name-status --format= HEAD
echo "=== status"; git status; echo "=== branch: $(git branch --show-current)"
echo "=== nothing pushed"; echo "origin/hosting-test is still $(git rev-parse --short origin/hosting-test); commits here that GitHub does not have: $(git rev-list --count origin/hosting-test..HEAD)"; echo "main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main)"
echo "=== files after the commit"; sha256sum -c "$S/all-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/project files changed on disk: /'; sha256sum -c "$S/private-before.sha" 2>/dev/null | grep -E "env|heads/main|HEAD"
```

**description:** `Report the commit and confirm that nothing else changed`

</details>

<details>
<summary>Output of tool call 1021 · 23:32:42</summary>

```text
=== the commit
hash:    a3d0a1a51173f99857f496ac0f99e92e8cb3b485
message: feat: space out register requests
lines in the message: 1
=== files in it
M	CLAUDE.md
M	README.md
M	docs/architecture.md
M	docs/requirements.md
M	src/register.js
M	tests/lookup-api.test.js
A	tests/pretend-clock.js
M	tests/register.test.js
=== status
On branch hosting-test
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	ai-chats/claude-code/
	scripts/export_claude_chats.py

nothing added to commit but untracked files present (use "git add" to track)
=== branch: hosting-test
=== nothing pushed
origin/hosting-test is still f24b291; commits here that GitHub does not have: 1
main be87d0a, origin/main be87d0a
=== files after the commit
project files changed on disk: 0
.env: OK
.git/HEAD: OK
.git/refs/heads/main: OK
```

</details>

### Claude · 30 December 2026, 23:32:49 IST

The commit is made on `hosting-test`, and nothing was pushed or deployed.

**1. Commit**
- Hash: `a3d0a1a51173f99857f496ac0f99e92e8cb3b485` (short: `a3d0a1a`)
- Message: `feat: space out register requests`, exactly as you gave it

**2. Files in the commit** (8 files, 203 lines added, 16 removed)
```
M  CLAUDE.md
M  README.md
M  docs/architecture.md
M  docs/requirements.md
M  src/register.js
M  tests/lookup-api.test.js
A  tests/pretend-clock.js
M  tests/register.test.js
```
Before committing, I read the full `git diff --cached`. Only the eight approved files were staged, they matched what you reviewed, and the API key was not in them. `.env`, `ai-chats/claude-code/` and `scripts/export_claude_chats.py` were not staged.

**3. Final `git status`**
```
On branch hosting-test
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	ai-chats/claude-code/
	scripts/export_claude_chats.py

nothing added to commit but untracked files present (use "git add" to track)
```

**4. Branch:** still `hosting-test`.

**5. Nothing pushed or deployed**
- I ran no push, merge or deployment. The new commit exists only on your computer, and `origin/hosting-test` is still at `f24b291`.
- `main` and `origin/main` are both still at `be87d0a`, so Production is unchanged.
- The untracked files were not modified or deleted.

Your decision on releasing the lookup before you submit is still open.

## User message 77 · 30 December 2026, 23:34:45 IST



<pasted_content id="54b1">
The commit `a3d0a1a` has been reviewed and approved.

Push the current `hosting-test` branch to `origin`.

Before pushing:
- Confirm the current branch is `hosting-test`.
- Confirm HEAD is `a3d0a1a`.
- Confirm the working tree has no modified or staged files.
- Confirm the only untracked files are `ai-chats/claude-code/` and `scripts/export_claude_chats.py`.

Then push using:

`git push origin hosting-test`

After pushing, verify:
- `origin/hosting-test` points to `a3d0a1a`.
- `main` and `origin/main` remain unchanged.
- No Production deployment or merge occurred.

Do not modify files, create commits, merge branches, or deploy anything.

Report the result and stop.
</pasted_content id="54b1">


### Claude · 30 December 2026, 23:34:59 IST

Checking your four conditions first, and exactly what the push would send.

<details>
<summary>Tool call 1022 · Bash: Confirm the four conditions and show what the push would send · 23:35:03</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "branch:            $(git branch --show-current)"; echo "HEAD:              $(git rev-parse --short HEAD)  $(git log -1 --format=%s)"
echo "modified files:    $(git diff --name-only 2>/dev/null | wc -l)"; echo "staged files:      $(git diff --cached --name-only | wc -l)"; echo "untracked:"; git status --porcelain | sed 's/^/   /'
echo "other local states: stashes $(git stash list | wc -l), merge or rebase in progress: $(ls -d .git/MERGE_HEAD .git/rebase-merge .git/rebase-apply 2>/dev/null | wc -l)"
echo; echo "before the push:   origin/hosting-test $(git rev-parse --short origin/hosting-test), main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main)"
git merge-base --is-ancestor origin/hosting-test HEAD && echo "the push only adds commits, and rewrites nothing"; echo "commits to be sent:"; git log --oneline origin/hosting-test..HEAD | sed 's/^/   /'; echo "remotes: $(git remote | tr '\n' ' ')"
```

**description:** `Confirm the four conditions and show what the push would send`

</details>

<details>
<summary>Output of tool call 1022 · 23:37:04</summary>

```text
branch:            hosting-test
HEAD:              a3d0a1a  feat: space out register requests
modified files:    0
staged files:      0
untracked:
   ?? ai-chats/claude-code/
   ?? scripts/export_claude_chats.py
other local states: stashes 0, merge or rebase in progress: 0

before the push:   origin/hosting-test f24b291, main be87d0a, origin/main be87d0a
the push only adds commits, and rewrites nothing
commits to be sent:
   a3d0a1a feat: space out register requests
remotes: origin
```

</details>

### Claude · 30 December 2026, 23:37:05 IST

All four conditions hold, and the push sends only commit `a3d0a1a`.

<details>
<summary>Tool call 1023 · Bash: Push the hosting-test branch to origin · 23:37:06</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GCM_INTERACTIVE=never GIT_TERMINAL_PROMPT=0; date "+%d %b %Y %H:%M:%S"; git push origin hosting-test 2>&1 | sed -E 's#https://[^ ]*github\.com/#github.com/#'; echo "exit code: ${PIPESTATUS[0]}"
```

**description:** `Push the hosting-test branch to origin`

**timeout:** `90000`

</details>

<details>
<summary>Output of tool call 1023 · 23:37:58</summary>

```text
30 Dec 2026 23:37:54
To github.com/pratham26-sr/cin-checker.git
   f24b291..a3d0a1a  hosting-test -> hosting-test
exit code: 0
```

</details>

### Claude · 30 December 2026, 23:38:00 IST

The push went through. Now I'll verify it on GitHub itself, not only in my local copy, and check that Production wasn't touched.

<details>
<summary>Tool call 1024 · Bash: Verify the branches on GitHub, the deployments and the live page · 23:38:06</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0 GCM_INTERACTIVE=never GIT_TERMINAL_PROMPT=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"
echo "=== GitHub's own answer"; git ls-remote --heads origin | sed -E 's/^([0-9a-f]{7})[0-9a-f]*\s+refs\/heads\//   \1  /'
echo "=== local copy"; echo "   HEAD $(git rev-parse --short HEAD), origin/hosting-test $(git rev-parse --short origin/hosting-test), main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main), branch $(git branch --show-current)"
echo "   merge commits on main or hosting-test: $(git rev-list --merges --count main hosting-test)"
echo "=== files on disk"; git status --porcelain | sed 's/^/   /'; sha256sum -c "$S/all-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/   changed since the review: /'
repo=$(git config --get remote.origin.url | sed -E 's#^.*github\.com[/:]##; s#\.git$##')
echo "=== deployments that GitHub lists publicly, newest first"; curl -s --max-time 20 "https://api.github.com/repos/$repo/deployments?per_page=6" | node -e 'let t = ""; process.stdin.on("data", (d) => t += d).on("end", () => { const j = JSON.parse(t); if (!Array.isArray(j)) return console.log("   no list:", j.message); for (const d of j) console.log("  ", new Date(Date.parse(d.created_at) + 19800000).toISOString().slice(0, 19).replace("T", " "), "|", d.environment, "|", d.sha.slice(0, 7), "|", d.ref.slice(0, 12)); });'
echo "=== the live page"; for f in index.html js/app.js js/list.js js/results.js js/identifiers.js; do p=$([ $f = index.html ] && echo "" || echo $f); curl -s --max-time 20 "https://cin-checker-inky.vercel.app/$p" -o "$S/live.part"; git show "origin/main:public/$f" | cmp -s - "$S/live.part" && echo "   same as main: $f" || echo "   DIFFERENT: $f"; done; echo "   /api/lookup on the live site: HTTP $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 https://cin-checker-inky.vercel.app/api/lookup)"; date "+%H:%M:%S"
```

**description:** `Verify the branches on GitHub, the deployments and the live page`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1024 · 23:38:16</summary>

```text
=== GitHub's own answer
   a3d0a1a  hosting-test
   be87d0a  main
=== local copy
   HEAD a3d0a1a, origin/hosting-test a3d0a1a, main be87d0a, origin/main be87d0a, branch hosting-test
   merge commits on main or hosting-test: 0
=== files on disk
   ?? ai-chats/claude-code/
   ?? scripts/export_claude_chats.py
   changed since the review: 0
=== deployments that GitHub lists publicly, newest first
=== the live page
   same as main: index.html
   same as main: js/app.js
   same as main: js/list.js
   same as main: js/results.js
   same as main: js/identifiers.js
   /api/lookup on the live site: HTTP 404
23:38:16
```

</details>

**Progress note · 23:38:22**

GitHub and the live site both show `main` and Production unchanged, but GitHub's deployment list is empty, so I'll check the status Vercel attaches to the commits instead.



<details>
<summary>Tool call 1025 · Bash: Read the public Vercel status of both commits · 23:38:25</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; repo=$(git config --get remote.origin.url | sed -E 's#^.*github\.com[/:]##; s#\.git$##')
for c in a3d0a1a main; do full=$(git rev-parse $c); echo "=== $c ($(git rev-parse --short $c))"; curl -s --max-time 20 "https://api.github.com/repos/$repo/commits/$full/status" | node -e 'let t = ""; process.stdin.on("data", (d) => t += d).on("end", () => { const j = JSON.parse(t), india = (s) => new Date(Date.parse(s) + 19800000).toISOString().slice(0, 19).replace("T", " "); if (!j.statuses) return console.log("   ", j.message); if (!j.statuses.length) console.log("   no status"); for (const s of j.statuses) console.log("  ", s.context, "|", s.state, "|", s.description, "| updated", india(s.updated_at)); });'; curl -s --max-time 20 "https://api.github.com/repos/$repo/commits/$full/check-runs" | node -e 'let t = ""; process.stdin.on("data", (d) => t += d).on("end", () => { const j = JSON.parse(t); for (const s of j.check_runs ?? []) console.log("   check:", s.name, "|", s.status, "|", s.conclusion, "|", s.completed_at); });'; done; date "+%H:%M:%S"
```

**description:** `Read the public Vercel status of both commits`

**timeout:** `90000`

</details>

<details>
<summary>Output of tool call 1025 · 23:38:32</summary>

```text
=== a3d0a1a (a3d0a1a)
   Vercel | success | Deployment has completed | updated 2026-12-30 23:38:03
   check: Vercel Preview Comments | completed | success | 2026-12-30T18:08:03Z
=== main (be87d0a)
   Vercel | success | Deployment has completed | updated 2026-12-30 11:04:10
23:38:32
```

</details>

### Claude · 30 December 2026, 23:38:40 IST

**`hosting-test` is pushed: GitHub now has commit `a3d0a1a` on that branch, and `main` and Production are unchanged.**

**Before the push**, all four conditions held:
- The branch was `hosting-test`.
- HEAD was `a3d0a1a`.
- No files were modified or staged.
- The only untracked files were `ai-chats/claude-code/` and `scripts/export_claude_chats.py`.

**The push:** `git push origin hosting-test` sent only that one commit (`f24b291..a3d0a1a`).

**After the push:**

| Check | Result |
|---|---|
| `origin/hosting-test` | `a3d0a1a`, confirmed on GitHub itself |
| `main` and `origin/main` | Both still `be87d0a` |
| Merges | None |
| Production | Not redeployed. The last deployment of `main` was on 30 December at 11:04 AM IST. The live page's files still match `main`, and the live site has no `/api/lookup` |
| Files on disk | Unchanged |

**Automatic Preview:** the push made Vercel build a private Preview of this branch, which finished at 11:38 PM IST. This happens on every push to the branch. I didn't start any deployment myself.

That Preview now includes the 500 ms pacing, but nobody has tested it there. The check would send at least 25 real lookups to data.gov.in and use your Vercel sign-in, so I won't run it without your approval.

## User message 78 · 30 December 2026, 23:42:37 IST



<pasted_content id="54b1">
Before we decide whether to release the register lookup to Production, determine whether it is actually required by the FileSure assignment.

### Inspect
1. Find the original FileSure assignment instructions, brief, evaluation criteria, and any submission requirements available in this project or repository.
2. Identify exactly what the evaluator expects the CIN Checker to do.
3. Determine whether:
   - CIN/LLPIN format validation alone is sufficient.
   - Live MCA/data.gov.in register lookup is explicitly required.
   - LLP state/year information or company registration details are required.
4. Distinguish mandatory requirements from optional enhancements.

### Report
- Quote or reference the exact relevant requirements.
- Give a clear verdict: mandatory, optional, or unclear.
- Explain whether the current Production version satisfies the mandatory requirements.
- List any genuine submission gaps.

### Restrictions
- Do not modify files.
- Do not make real API requests.
- Do not change Git branches.
- Do not commit, push, merge, or deploy.
- Do not change Vercel settings.

Stop after the assessment. Do not guess if the original assignment brief is unavailable; tell me what source is missing.
</pasted_content id="54b1">


### Claude · 30 December 2026, 23:42:42 IST

I'll look for the original brief in two places: the repository, and the messages you sent me in this conversation, where you may have pasted it.

<details>
<summary>Tool call 1026 · Bash: Look for the original brief in the project and see how the documents describe it · 23:42:46</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "=== is there a file with the brief in the project? (all branches, and files not in Git)"; { git ls-tree -r --name-only main; git ls-tree -r --name-only hosting-test; git ls-files --others --exclude-standard; } | sort -u | tr '\n' ' '; echo; find . -path ./.git -prune -o -type f \( -iname "*.pdf" -o -iname "*.docx" -o -iname "*.eml" -o -iname "*.txt" -o -iname "*brief*" -o -iname "*assignment*" \) -print
echo; echo "=== was one ever in Git and deleted?"; git log --all --diff-filter=D --name-only --format="%h %s" | head
echo; echo "=== where the project's documents quote or describe the assignment"; grep -nE "assignment|FileSure|\[A\]" README.md CLAUDE.md docs/requirements.md docs/architecture.md docs/research.md | tr -d '\r' | cut -c1-330
```

**description:** `Look for the original brief in the project and see how the documents describe it`

</details>

<details>
<summary>Output of tool call 1026 · 23:42:49</summary>

```text
=== is there a file with the brief in the project? (all branches, and files not in Git)
.gitignore CLAUDE.md README.md ai-chats/.gitkeep ai-chats/claude-code/cin-checker-full-chat.md api/hosting-check.js api/lookup.js docs/.gitkeep docs/architecture.md docs/requirements.md docs/research.md package.json public/.gitkeep public/index.html public/js/app.js public/js/codes.js public/js/identifiers.js public/js/list.js public/js/lookup.js public/js/results.js public/styles.css scripts/dev-server.js scripts/export_claude_chats.py src/.gitkeep src/register.js tests/.gitkeep tests/app.test.js tests/dev-server.test.js tests/identifiers.test.js tests/list.test.js tests/lookup-api.test.js tests/lookup.test.js tests/pretend-clock.js tests/register.test.js tests/results.test.js vercel.json 

=== was one ever in Git and deleted?

=== where the project's documents quote or describe the assignment
README.md:178:An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.
CLAUDE.md:5:A web application that accepts multiple CIN/LLPIN numbers, one per line, and validates them. It is being built for the FileSure AI Builder Internship assignment.
CLAUDE.md:7:### Required by the assignment
CLAUDE.md:20:### Additional features (our choice, not in the assignment)
CLAUDE.md:37:We also keep Markdown documentation in `docs/`. This is our choice, not an assignment requirement.
CLAUDE.md:42:- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
docs/requirements.md:7:| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
docs/requirements.md:19:| **[A]** | An explicit requirement in the original assignment |
docs/requirements.md:23:Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it. "R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.
docs/requirements.md:44:A user pastes a list of CINs and LLPINs, one per line, and gets back what each one means [A]. The page should be good enough to go live on filesure.in, for chartered accountants, lawyers and business owners [A].
docs/requirements.md:46:**The assignment and our additions**
docs/requirements.md:50:| Validate each identifier and decode what it means | **[A]** The core of the task |
docs/requirements.md:54:The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
docs/requirements.md:56:**The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.
docs/requirements.md:114:| IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
docs/requirements.md:115:| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
docs/requirements.md:126:| IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
docs/requirements.md:127:| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
docs/requirements.md:209:The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
docs/requirements.md:240:All are MUST. Source: [A] "exactly what is wrong", [R 2.1, 10.2] for the rules.
docs/requirements.md:242:- **CIN-9 (MUST) [A]** Report **every** error, not only the first.
docs/requirements.md:312:| LLP-7 | MUST | For any other LLPIN error, name **every** part that is wrong (the first part, the hyphen, the last part) and show what was actually entered | `LLPIN_FORMAT` | [A] "exactly what is wrong", [D] |
docs/requirements.md:394:The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
docs/requirements.md:421:| OUT-8 | MUST | Work out "Company or LLP" from the identifier's format, so it is available without a lookup | [A], method [R 3] |
docs/requirements.md:521:| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
docs/requirements.md:522:| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
docs/requirements.md:523:| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
docs/requirements.md:526:| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |
docs/requirements.md:534:| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
docs/requirements.md:572:| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
docs/requirements.md:589:- Paid data providers, including FileSure's API
docs/requirements.md:738:| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
docs/requirements.md:754:| DEL-1 | MUST | The page is online, on a **free host** | [A] |
docs/requirements.md:755:| DEL-2 | MUST | The link opens for anyone, **without signing in** | [A] |
docs/requirements.md:756:| DEL-3 | MUST | All code is pushed to a public GitHub repository | [A] |
docs/requirements.md:757:| DEL-4 | MUST | **Every** AI conversation about this task is included, unedited | [A] |
docs/requirements.md:758:| DEL-5 | MUST | Each conversation is saved as **Markdown (`.md`)** in `ai-chats/`. PDFs and screenshots are not accepted | [A] |
docs/requirements.md:759:| DEL-6 | MUST | Claude.ai and ChatGPT conversations also have share links | [A] |
docs/requirements.md:760:| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
docs/requirements.md:761:| DEL-8 | MUST | Everything is sent through the "Send your work" tab by Thursday 31 December 2026, 11:59 PM IST | [A] |
docs/requirements.md:764:**Without the AI chats and the video, the project is not reviewed** [A].
docs/requirements.md:768:- **Do not ask an AI to write out the chat.** The assignment treats that as a rewrite [A]. Use an export tool.
docs/requirements.md:769:- Open each file and check that your own messages appear in full [A].
docs/requirements.md:770:- Include conversations with **any** AI tool used for this task, including any used to plan or write prompts [A].
docs/requirements.md:777:The assignment asks for the story of the project [A]: what you built, how the parts connect, the decisions you made, how you steered the AI, what the AI got wrong, and how you fixed it.
docs/requirements.md:779:**Reading from a script disqualifies the project** [A], so this project will not include one. A few points on paper are allowed.
docs/requirements.md:783:1. **Core page:** validation and decoding. This covers every assignment detail for CINs.
docs/requirements.md:806:| 1 | **How is the Claude Code conversation exported as Markdown?** (DEL-5) | Open. Try an export tool first. A script that copies the text exactly is the fallback, after asking FileSure whether it is acceptable |
docs/requirements.md:845:| 32 | DES-6 | Don't use FileSure's logo or claim to be official |  |
docs/requirements.md:925:## 17. Where the assignment and research conflict
docs/requirements.md:927:None of these prevents us from meeting the assignment.
docs/requirements.md:942:| Earlier statement | Original assignment |
docs/requirements.md:944:| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
docs/requirements.md:951:Every requirement in the original assignment:
docs/architecture.md:28:**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
docs/architecture.md:297:- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
docs/research.md:18:- **The register sample.** To check rules against real data, we retrieved 1,940 records: 1,792 companies, 146 LLPs and 2 foreign companies. They came from a public third-party mirror of the government dataset [S1]. Its records for FileSure and Swiggy use the same CINs that FileSure publishes [S2]. The sample 
docs/research.md:113:The five digits are described as a National Industrial Classification (NIC) code [S5]. The assignment does not ask for industry, so we recommend checking only that it is five digits. The register shows no NIC code for Reliance ("NA").
docs/research.md:174:**Main limitation: it is not live.** The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. **"Not found" must never be shown as "does not exist".**
docs/research.md:207:Edge cases to settle in the requirements: lowercase input, spaces around or inside an identifier, an LLPIN without its hyphen, duplicates, very long lines, a limit on identifiers per request, and lookalikes such as the letter `O` for zero. Foreign company numbers such as `F06315` also exist and are outside t
docs/research.md:215:| **FileSure API** [S2] | ₹5 per lookup plus 18% GST | Companies and LLPs, "refreshed daily". Free test keys work only for a fixed list of samples |
docs/research.md:222:**FileSure set this assignment and sells an MCA data API.** Its data is fresher than data.gov.in, so it is a natural upgrade to mention in the video. Its terms promise no uptime or accuracy guarantee. You could ask FileSure whether candidates may have access, but the project should not depend on the answer.
docs/research.md:298:| S2 | FileSure API: [home](https://api.filesure.in/), [pricing](https://api.filesure.in/pricing.html), [data](https://api.filesure.in/data.html), [terms](https://api.filesure.in/legal/terms.html) | Provider | Data page: 10 Aug 2026; terms: 3 Jun 2026 |
docs/research.md:546:- **Real entities can also be absent.** A company and an LLP shown as recent on FileSure's site (`U46620TS2026PTC220864` and `ADA-9936`) returned the same empty result.
docs/research.md:600:**Yes, with conditions.** An MVP (minimum viable product) is the smallest version that meets the assignment. The API supplies every required field for companies, and every field that applies to LLPs, at no charge so far.
```

</details>

<details>
<summary>Tool call 1027 · Bash: Find messages in this conversation that may contain the original brief · 23:42:51</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; cat > "$S/find-brief.mjs" <<'EOF'
// Read only. Finds the messages in this conversation that may contain FileSure's own words.
import fs from "node:fs"; import readline from "node:readline";
const file = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; let n = 0;
for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
  let r; try { r = JSON.parse(line); } catch { continue; } if (r.type !== "user" || r.isMeta || r.isSidechain || r.isCompactSummary) continue;
  const c = r.message?.content; if (Array.isArray(c) && c.some((b) => b.type === "tool_result")) continue; const text = (typeof c === "string" ? c : (c ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n")).replace(/<(ide_[a-z_]+|system-reminder)>[\s\S]*?<\/\1>/g, "").trim();
  if (!text || /^(This session is being continued|\[SYSTEM NOTIFICATION|<task-notification)/.test(text)) continue; n++; const images = Array.isArray(c) ? c.filter((b) => b.type === "image" || b.type === "document").length : 0;
  const words = ["FileSure", "assignment", "unscripted", "camera", "one per line", "listed or unlisted", "deadline", "31 December", "evaluat", "what is wrong", "ai-chats", "sign", "stipend", "intern"].filter((w) => text.toLowerCase().includes(w.toLowerCase()));
  if (words.length >= 3 || images) console.log(`message ${n} | ${r.timestamp} | ${text.length} characters${images ? ` | ${images} attachment(s)` : ""} | ${words.join(", ")}`);
}
EOF
node "$S/find-brief.mjs"
```

**description:** `Find messages in this conversation that may contain the original brief`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1027 · 23:42:55</summary>

```text
message 1 | 2026-12-29T05:36:21.710Z | 2367 characters | FileSure, assignment, one per line, deadline, 31 December, ai-chats, sign, intern
message 10 | 2026-12-29T10:06:31.008Z | 2008 characters | FileSure, assignment, ai-chats, sign
message 11 | 2026-12-29T10:20:14.219Z | 6415 characters | FileSure, assignment, camera, one per line, listed or unlisted, 31 December, what is wrong, ai-chats, sign, intern
message 39 | 2026-12-29T14:05:32.281Z | 2313 characters | 1 attachment(s) | FileSure
message 76 | 2026-12-30T17:52:23.264Z | 1672 characters | FileSure, assignment, ai-chats, sign
message 79 | 2026-12-30T18:12:37.858Z | 1266 characters | FileSure, assignment, evaluat, sign
```

</details>

### Claude · 30 December 2026, 23:42:59 IST

The brief isn't a file in the project, but message 11 of this conversation looks like the original text. I'll read it in full, with the messages around it, so I can tell FileSure's words from yours.

<details>
<summary>Tool call 1028 · Bash: Read the three messages that describe the assignment · 23:43:03</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; cat > "$S/show-messages.mjs" <<'EOF'
// Read only. Shows chosen messages of this conversation in full.
import fs from "node:fs"; import readline from "node:readline"; const wanted = new Set(process.argv.slice(2).map(Number));
const file = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; let n = 0;
for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
  let r; try { r = JSON.parse(line); } catch { continue; } if (r.type !== "user" || r.isMeta || r.isSidechain || r.isCompactSummary) continue;
  const c = r.message?.content; if (Array.isArray(c) && c.some((b) => b.type === "tool_result")) continue; const text = (typeof c === "string" ? c : (c ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n")).replace(/<(ide_[a-z_]+|system-reminder)>[\s\S]*?<\/\1>/g, "").trim();
  if (!text || /^(This session is being continued|\[SYSTEM NOTIFICATION|<task-notification)/.test(text)) continue; n++;
  if (wanted.has(n)) console.log(`\n################ message ${n}, ${r.timestamp}, attachments: ${Array.isArray(c) ? c.filter((b) => b.type !== "text").map((b) => b.type).join(", ") || "none" : "none"}\n${text}`);
}
EOF
node "$S/show-messages.mjs" 1 10 11
```

**description:** `Read the three messages that describe the assignment`

**timeout:** `120000`

</details>

<details>
<summary>Tool call 1029 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 23:43:04</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `40`

**limit:** `66`

</details>

<details>
<summary>Tool call 1030 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 23:43:05</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `920`

**limit:** `75`

</details>

<details>
<summary>Output of tool call 1028 · 23:43:07</summary>

```text
################ message 1, 2026-12-29T05:36:21.710Z, attachments: none
<pasted_content id="54b1">
We are starting a software project called CIN Checker.

I am building this project for the FileSure AI Builder Internship assignment.

## Project objective

Build a web application that accepts multiple CIN/LLPIN numbers (one per line) and validates them.

For each submitted identifier, the application should eventually report:

- Whether the identifier is valid.
- Exact validation errors, if invalid.
- Company/LLP name.
- Listed/unlisted status.
- State.
- Incorporation year.
- Company type.

The application must handle empty inputs, incorrect formats, long inputs, and multiple identifiers.

## Assignment deliverables

1. Publicly deployed working application.
2. Public GitHub repository.
3. Complete, unedited AI conversation logs inside an `ai-chats` directory.
4. Markdown documentation.
5. A 5–10 minute interview-style video explaining the project.

Deadline: 31 December 2026, 11:59 PM IST.

## My background

I am learning JavaScript and backend development. I am not an experienced software engineer.

I will use AI to help build this application, but I must understand the code, architecture, validation logic, and important technical decisions.

## Your role

Act as a senior software engineer and technical collaborator.

- Explain important technical decisions.
- Never assume I understand an unfamiliar concept.
- Avoid unnecessary complexity.
- Don't introduce technologies without explaining why.
- Prefer maintainable, modular code.
- Identify edge cases before implementation.
- Never invent CIN/LLPIN validation rules or company information.
- Clearly distinguish verified facts from assumptions.

## Working rules

We are currently in the initial setup and research phase.

DO NOT start implementing the application.

First, inspect the existing workspace and establish a clean project structure.

Create:
- CLAUDE.md containing the project context and working rules.
- docs/ directory for research, requirements and architecture.
- ai-chats/ directory for conversation records.
- src/, public/ and tests/ directories.
- A basic .gitignore.

Do not create application logic, UI, or placeholder implementations.

After setting up the structure, explain:
1. What you created.
2. Why each directory exists.
3. What we should do next.

Wait for my approval before proceeding to research.
</pasted_content id="54b1">

################ message 10, 2026-12-29T10:06:31.008Z, attachments: none
<pasted_content id="54b1">
I have now provided the complete original FileSure CIN Checker assignment.

Please review the assignment against the existing `docs/requirements.md`.

Do not implement anything.

### Required changes

1. Verify that every explicit assignment requirement is represented.
2. Make the distinction between format validity and register existence explicit.
3. Ensure all seven individual output details are covered:
   - Validity
   - Exact error reason
   - Company or LLP
   - Listed/unlisted
   - State
   - Year of incorporation
   - Company type
4. For LLPs, correctly handle fields that cannot be decoded from LLPIN and require register lookup.
5. Include responsive design and mobile usability requirements.
6. Include empty input, malformed input, very long input, multiple identifiers and oversized submissions.
7. Include the requirement that the live website must be accessible without signing in.
8. Include the public GitHub repository requirement.
9. Include the unedited AI conversation export requirement and the `ai-chats/` directory.
10. Include the 5–10 minute demonstration video requirement, without creating a scripted presentation.
11. Preserve the 25-identifier initial limit as a proposal, not an original assignment requirement. Explain its rationale and ensure oversized input is handled gracefully without silently truncating it.
12. Preserve our API reliability, security and provenance requirements.

### Classification

Clearly distinguish:
- Explicit assignment requirements
- Research-backed technical decisions
- User-approved decisions
- Remaining proposals

### Project status

If the requirements are consistent, update `CLAUDE.md` to reflect that research is complete and requirements are under review or approved, as appropriate.

Do not modify `docs/research.md`.
Do not write application code.
Do not install dependencies.
Do not commit anything.

Report the changes and remaining open decisions, then stop for review.
</pasted_content id="54b1">

################ message 11, 2026-12-29T10:20:14.219Z, attachments: none
<pasted_content id="54b1">
CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time.
The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:
- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long
What to send
1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:
- What you built. Open the page and use it, the way a customer would.
- How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- The decisions you made. What did you choose, and why? What did you decide against?
- How you steered the AI. What did you ask for, and where did you have to change its direction?
- What the AI got wrong. Show us a real example.
- How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at
- Does it work? We’ll paste in tricky numbers.
- Is it well designed? Would a first-time visitor understand it and enjoy it?
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- Do you understand what you built? Can you explain it simply?
</pasted_content id="54b1">

<pasted_content id="54b1">
I've pasted the original assignment above. Please use it to complete the requirements reconciliation.

My decisions:

1. Approve the proposed maximum of 25 identifiers per submission. Reject larger submissions with a clear message and preserve the user's input.
2. Internal spaces are an input error. Do not silently normalize or remove them.
3. Defer caching until the core application works.
4. Show company status, such as Active or Strike Off, when the register provides it.
5. Approve the 30-second total lookup limit per submission.
6. Approve stopping further lookups when the API returns a rate-limit response.
7. Keep the company/LLP name as an output field whenever available.

Please:
- Reconcile every requirement against the original assignment.
- Identify anything missing or interpreted incorrectly.
- Keep the seven required output details and the entity name.
- Preserve the distinction between format validity, register existence, API failure, not applicable and not available.
- Review all remaining [P] proposals. List any that require a decision rather than silently treating them as approved.
- Keep the research evidence and its verification labels intact.
- Update `docs/requirements.md` and the status in `CLAUDE.md` to reflect the approved requirements.

Do not write application code, install dependencies, choose a tech stack, or commit anything yet.

When finished, give me a concise summary of the final requirements, any remaining unresolved decisions, and confirmation that no implementation work was started.
</pasted_content id="54b1">
```

</details>

<details>
<summary>Output of tool call 1030 · 23:43:07</summary>

```text
920	|---|---|---|
921	| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
922	| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
923	| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |
924	
925	## 17. Where the assignment and research conflict
926	
927	None of these prevents us from meeting the assignment.
928	
929	| Assignment expects | Research found | How we handle it |
930	|---|---|---|
931	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
932	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
933	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
934	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
935	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
936	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
937	
938	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
939	
940	### Corrections to our own earlier documents
941	
942	| Earlier statement | Original assignment |
943	|---|---|
944	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
945	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
946	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
947	| Chat logs can be any text format | They must be Markdown |
948	
949	## 18. Assignment checklist
950	
951	Every requirement in the original assignment:
952	
953	| Original wording | Covered by | Tests |
954	|---|---|---|
955	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
956	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
957	| "Company or LLP" | OUT-8 | T47, T48 |
958	| "Listed or unlisted" | Section 8 | T23–T25 |
959	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
960	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
961	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
962	| "Research the CIN format yourself" | research.md | n/a |
963	| "any free host" | DEL-1 | T43 |
964	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
965	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
966	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
967	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
968	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
969	| "open for anyone, without signing in" | DEL-2 | T49 |
970	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
971	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
972	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
973	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
974	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
975	
```

</details>

<details>
<summary>Output of tool call 1029 · 23:43:07</summary>

```text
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
```

</details>

**Progress note · 23:43:45**

The brief is message 11 of this conversation, and section 18 of docs/requirements.md maps its exact wording. To judge Production against it, I'll next pull live evidence from the page using FileSure's example numbers, with every API address blocked.



<details>
<summary>Tool call 1031 · Bash: Search the brief for anything that asks for a lookup, and view the earlier Chrome setup · 23:43:48</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; echo "=== words in the brief that would point to a lookup"; node "$S/final/show-messages.mjs" 11 | sed -n '/^CIN checker/,/Can you explain it simply/p' > "$S/final/brief.txt"; wc -w "$S/final/brief.txt" | sed 's/ .*/ words in the brief/'; for w in "look up" lookup register registry "data.gov" API MCA "master data" database live name status director "exists" "real company" record; do printf '   %-13s %s\n' "$w" "$(grep -oiE "[^.]{0,60}\b$w\b[^.]{0,50}" "$S/final/brief.txt" | tr '\n' '|' | cut -c1-330)"; done
echo; echo "=== the start of my earlier Chrome script, to reuse"; sed -n '1,75p' "$S/preview/page-tests.mjs" | cut -c1-260
```

**description:** `Search the brief for anything that asks for a lookup, and view the earlier Chrome setup`

</details>

<details>
<summary>Tool call 1032 · Bash: Read the live version's page structure and its LLP wording from main · 23:43:49</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo "=== the live page's structure (from main)"; git show main:public/index.html | grep -nE "id=|<button|<p|<h[1-3]|placeholder" | cut -c1-260; echo; echo "=== how main describes an LLP"; git show main:public/js/results.js | sed -n '20,75p' | cut -c1-240
```

**description:** `Read the live version's page structure and its LLP wording from main`

</details>

<details>
<summary>Output of tool call 1031 · 23:43:56</summary>

```text
=== words in the brief that would point to a lookup
891 words in the brief
   look up       
   lookup        
   register      
   registry      
   data.gov      
   API           
   MCA           aster data, directors, financials, filings and the original MCA documents|
   master data   holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original |
   database      
   live           Design it as if it were going live on filesure| Live link to the page| A video where you show us your project, as you would in a live interview|The video: show us your project, as you would in a live interview|The next round: live, with your AI tools|creen, and we ask you to change something in your own page, live, using whatev
   name          
   status        
   director      
   exists        
   real company  
   record        

=== the start of my earlier Chrome script, to reuse
// Uses the page in real Chrome, as a visitor would. At most 26 real lookups: 1 for repeats and 25 for the limit.
// Failures are simulated inside the browser: those requests are answered here and never reach the backend.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { BASE, hasSecret, looksPrivate, madeUp, save, say, signIn } from "./common.mjs";

const MAX_REAL_LOOKUPS = 26;
const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let passed = 0, failed = 0;
const notes = [];
function ok(name, condition, observed = "") {
  if (condition) passed++; else failed++;
  notes.push({ name, ok: Boolean(condition), ...(condition ? {} : { observed }) });
  say(`   ${condition ? "ok  " : "FAIL"} ${name}${condition ? "" : `  -> ${JSON.stringify(observed)?.slice(0, 700)}`}`);
}

// ---------- The approved wording, read from docs/requirements.md, section 10 ----------
const doc = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/requirements.md", "utf8").replace(/\r/g, "");
const lookupTable = doc.slice(doc.indexOf("### Lookup messages"), doc.indexOf("### Page behaviour"));
const wording = (state) => { const row = lookupTable.split("\n").find((line) => line.startsWith(`| ${state} | `)); if (!row) throw new Error(`no wording for ${state}`); return row.slice(`| ${state} | `.length, -2).replaceAll("**", ""); };
const SAYS = { notFound: wording("Not found"), unavailable: wording("Register unavailable"), rateLimited: wording("Register unavailable: rate limited"),
  tooLarge: wording("Register unavailable: record too large"), notChecked: wording("Register not checked"), missing: wording("Missing details"), wrongDate: wording("Register's date not usable: company") };

// ---------- Chrome ----------
const profile = here(`./chrome-${process.pid}`);
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const debugAddress = await new Promise((resolve, reject) => { let text = ""; chrome.stderr.on("data", (part) => { text += part; const found = text.match(/ws:\/\/\S+/); if (found) resolve(found[0]); }); setTimeout(() => reject(new Error("Chrome did not start"))
const target = (await (await fetch(`http://127.0.0.1:${new URL(debugAddress).port}/json`)).json()).find((t) => t.type === "page");
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => { socket.onopen = resolve; });
let lastId = 0; const waiting = new Map(), listeners = {};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++lastId; waiting.set(id, { resolve, reject, method }); socket.send(JSON.stringify({ id, method, params })); });
socket.onmessage = ({ data }) => { const message = JSON.parse(data);
  if (message.id) { const call = waiting.get(message.id); waiting.delete(message.id); if (message.error) call.reject(new Error(`${call.method}: ${message.error.message}`)); else call.resolve(message.result); return; }
  listeners[message.method]?.(message.params); };
async function stop(code) { save("page", { notes, sent, replies, realLookups, blocked }); try { await send("Browser.close"); } catch { /* already closed */ } socket.close(); chrome.kill(); await wait(800); try { fs.rmSync(profile, { recursive: true, force: tru

// ---------- Every request passes through here ----------
const origin = new URL(BASE).origin;
const sent = [], replies = [], blocked = [], messages = [];
let mode = "real", realLookups = 0, held = null;
const simulated = (identifiers, answer) => JSON.stringify({ results: identifiers.map((identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null, ...answer })) });
const record = { name: "SIMULATED NAME", status: "Active", listing: null, state: "Haryana", year: 2010, dateIsWrong: false, companyClass: null };
const fulfil = (requestId, code, body, type = "application/json") => send("Fetch.fulfillRequest", { requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: type }], body: Buffer.from(body).toString("base64") });
listeners["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const url = new URL(request.url);
  if (url.origin !== origin) { blocked.push(url.host || url.protocol); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return; }
  if (url.pathname === "/api/lookup") {
    const { identifiers } = JSON.parse(request.postData);
    sent.push({ mode, identifiers });
    if (mode === "fail") return void await send("Fetch.failRequest", { requestId, errorReason: "ConnectionFailed" });
    if (mode === "rate_limited" || mode === "record_too_large") return void await fulfil(requestId, 200, simulated(identifiers, { reason: mode }));
    if (mode === "504") return void await fulfil(requestId, 504, "An error occurred with your deployment\n\nFUNCTION_INVOCATION_TIMEOUT", "text/plain");
    if (mode === "hold") { held = { requestId, identifiers }; return; }
    realLookups += identifiers.length;
    if (realLookups > MAX_REAL_LOOKUPS) { say("STOPPED: this would be more real lookups than planned"); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return void await stop(4); }
    sent.at(-1).at = Date.now();
  }
  await send("Fetch.continueRequest", { requestId, headers: Object.entries({ ...request.headers, ...signIn }).map(([name, value]) => ({ name, value })) });
};
const lookupsOnTheWay = new Map();
listeners["Network.responseReceived"] = ({ requestId, response }) => { if (new URL(response.url).pathname === "/api/lookup" && mode === "real") lookupsOnTheWay.set(requestId, response); };
listeners["Network.loadingFinished"] = async ({ requestId }) => { const response = lookupsOnTheWay.get(requestId); if (!response) return; lookupsOnTheWay.delete(requestId);
  const { body, base64Encoded } = await send("Network.getResponseBody", { requestId }); const text = base64Encoded ? Buffer.from(body, "base64").toString() : body;
  replies.push({ status: response.status, id: response.headers["x-vercel-id"] ?? null, ms: Date.now() - sent.findLast((s) => s.mode === "real").at, bytes: Buffer.byteLength(text), private: looksPrivate(text) || hasSecret(JSON.stringify(response.headers)), resu
listeners["Runtime.consoleAPICalled"] = ({ args }) => messages.push(args.map((a) => a.value ?? a.description).join(" "));
listeners["Runtime.exceptionThrown"] = ({ exceptionDetails }) => messages.push(`exception: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
let loaded; listeners["Page.loadEventFired"] = () => loaded?.();
for (const part of ["Page", "Runtime", "Network"]) await send(`${part}.enable`);
await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
```

</details>

<details>
<summary>Output of tool call 1032 · 23:43:59</summary>

```text
=== the live page's structure (from main)
14:    <p class="brand">
17:        <path d="M9 17l5 5 9-12"/>
25:      <h1>Check your <em>CIN or LLPIN</em></h1>
26:      <p>Validate the format of Indian company and LLP identification numbers.</p>
31:      <textarea id="identifiers" rows="7" spellcheck="false" autocomplete="off" autocapitalize="characters"
33:      <p id="input-error" class="input-error" role="alert" hidden></p>
35:        <p id="example" class="hint">For example, <code>L17110MH1973PLC019786</code> or <code>AAA-0565</code></p>
36:        <button id="example-button" class="button button-quiet" type="button">Try an example</button>
37:        <button id="check-button" class="button button-main" type="button">Check</button>
39:      <noscript><p class="input-error">This page needs JavaScript. Please turn it on in your browser and reload.</p></noscript>
43:    <section id="results" class="results" aria-labelledby="results-heading" hidden>
45:        <p id="outdated-notice" class="outdated-notice" hidden>Your text has changed. Press Check to update these results.</p>
47:      <h2 id="results-heading" tabindex="-1" aria-describedby="summary">Results</h2>
48:      <p id="summary" class="summary"></p>
49:      <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>
53:        <label><input type="radio" name="filter" id="filter-all" checked> <span id="filter-all-text"></span></label>
54:        <label><input type="radio" name="filter" id="filter-attention"> <span id="filter-attention-text"></span></label>
57:      <p id="nothing-to-show" class="card nothing" hidden>Nothing needs attention. Every entry has a valid format and no warnings.</p>
58:      <ol id="result-list" class="card result-list"></ol>
60:        <p id="progress" role="status"></p>
61:        <button id="more-button" class="button button-quiet" type="button" hidden></button>
66:      <h2 id="anatomy-heading">What a CIN tells you</h2>
75:      <p>These parts are read from the number itself. They do not show whether the company is registered or active.</p>
76:      <p>An LLPIN, such as <code>AAA-0565</code>, is only a reference number. It does not contain a state, a year or a listing status.</p>
81:    <p>An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.</p>

=== how main describes an LLP

// The label says "format" because we have not checked that the company or LLP exists.
export function getStatus(entry) {
  if (entry.valid) return { name: "valid", label: "Valid format" };
  if (entry.kind === "FOREIGN") return { name: "unsupported", label: "Not supported" };
  return { name: "invalid", label: "Invalid format" };
}

// The details to show for one entry, in order. Each has { label, value, source, note }.
// source and note are null when there is nothing to say.
export function getDetails({ kind, valid, decoded }) {
  if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];

  if (kind === "LLPIN") {
    const note = "An LLPIN does not contain this.";
    return [
      detail("Company or LLP", decoded.entity),
      detail("Listing", "Not applicable to LLPs"),
      detail("State", "Not available", null, note),
      detail("Year of incorporation", "Not available", null, note),
      detail("Company type", "LLP"),
    ];
  }

  const { entity, listing, state, year, type } = decoded;
  return [
    detail("Company or LLP", entity),
    detail("Listing", listing, DECODED),
    detail("State", state.name ?? notKnown(state.code), DECODED),
    detail("Year of incorporation", year.code, DECODED),
    detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
  ];
}

function detail(label, value, source = null, note = null) {
  return { label, value, source, note };
}

function notKnown(code) {
  return `Not known (code ${code})`;
}

// The entry as the user typed it, without blank characters at the ends, and shortened
// if it is very long (IN-12). entry.original itself is never changed.
export function getShownText({ original, normalized }) {
  // normalize() removes only the ends and keeps the length of the rest. So we need
  // only find where the text starts. Its own rule decides what counts as blank.
  let start = 0;
  while (start < original.length && normalize(original[start]) === "") start++;
  const text = original.slice(start, start + normalized.length);

  const characters = [...text]; // by character, so an emoji is never cut in half
  if (characters.length <= MAX_SHOWN_CHARACTERS) return text;
  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
}
```

</details>

**Progress note · 23:44:09**

I'm checking the live page against each item in the brief at laptop and phone window sizes, since the brief itself never mentions lookups, registers, or company status.



<details>
<summary>Tool call 1033 · Bash: Test the live page in Chrome against each item of the brief, with all API addresses blocked · 23:44:28</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; cat > "$S/live-check.mjs" <<'EOF'
// Uses the live page in real Chrome like a visitor. Only the page's own files may load: every address with /api/ and every other website is blocked.
import { spawn } from "node:child_process"; import fs from "node:fs"; import { fileURLToPath } from "node:url";
const LIVE = "https://cin-checker-inky.vercel.app", here = (n) => fileURLToPath(new URL(n, import.meta.url)), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = here(`./chrome-${process.pid}`), chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const ws = await new Promise((ok, no) => { let t = ""; chrome.stderr.on("data", (p) => { t += p; const m = t.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error("Chrome did not start")), 20000); });
const page = (await (await fetch(`http://127.0.0.1:${new URL(ws).port}/json`)).json()).find((t) => t.type === "page"), socket = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => { socket.onopen = r; });
let id = 0; const calls = new Map(), on = {}; const send = (method, params = {}) => new Promise((ok, no) => { calls.set(++id, { ok, no, method }); socket.send(JSON.stringify({ id, method, params })); });
socket.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { const c = calls.get(m.id); calls.delete(m.id); return m.error ? c.no(new Error(`${c.method}: ${m.error.message}`)) : c.ok(m.result); } on[m.method]?.(m.params); };
const allowed = [], blocked = [], problems = []; let loaded;
on["Fetch.requestPaused"] = ({ requestId, request }) => { const u = new URL(request.url); if (u.origin === LIVE && !u.pathname.startsWith("/api")) { allowed.push(u.pathname); return send("Fetch.continueRequest", { requestId }); } blocked.push(request.url.slice(0, 80)); return send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); };
on["Page.loadEventFired"] = () => loaded?.(); on["Runtime.exceptionThrown"] = ({ exceptionDetails: e }) => problems.push(e.exception?.description ?? e.text);
for (const p of ["Page", "Runtime"]) await send(`${p}.enable`); await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
const run = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result.value; };
const open = async (width, height, mobile) => { await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile }); const done = new Promise((r) => { loaded = r; }); await send("Page.navigate", { url: LIVE }); await done; await wait(300); };
const check = async (text) => { await run(`(() => { const box = document.getElementById("identifiers"); box.value = ${JSON.stringify(text)}; box.dispatchEvent(new Event("input", { bubbles: true })); document.getElementById("check-button").click(); })()`); await wait(500); };
const seen = (what) => run(`(() => { const e = document.getElementById(${JSON.stringify(what)}); return e.hidden || e.closest("[hidden]") ? null : e.innerText; })()`), items = () => run(`[...document.querySelectorAll("#result-list > li")].map((li) => li.innerText.replace(/\\s*\\n\\s*/g, " | "))`);
const picture = async (name) => { const { contentSize: s } = await send("Page.getLayoutMetrics").then((m) => ({ contentSize: m.cssContentSize })); const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: s.width, height: Math.min(s.height, 2600), scale: 1 } }); fs.writeFileSync(here(name), Buffer.from(data, "base64")); };
try {
  await open(1366, 768, false); console.log("A. FileSure's own two examples");
  await check("L17110MH1973PLC019786\nAAA-1234"); console.log("   summary:", await seen("summary")); for (const t of await items()) console.log("   -", t); await picture("live-laptop.png");
  console.log("\nB. The company types that the brief names"); await check(["U74999DL2020PTC000001", "U74999KA2021OPC000002", "U74999DL1995GOI000003", "U74999TN1998SGC000004"].join("\n")); for (const t of await items()) console.log("   -", t);
  console.log("\nC. Tricky numbers"); const tricky = ["L17110MH1973PLC01978", "L1711OMH1973PLC019786", "X17110MH1973PLC019786", "L17110ZZ1973PLC019786", "L17110MH2099PLC019786", "L17110MH1973XYZ019786", "l17110mh1973plc019786", "   L17110MH1973PLC019786   ", "L17110 MH1973PLC019786", "AAA1234", "AAA–1234", "AA-1234", "F06315", "hello", "L17110MH1973PLC019786, AAA-1234"]; await check(tricky.join("\n")); const got = await items(); tricky.forEach((t, i) => console.log(`   ${JSON.stringify(t)}\n      ${got[i]?.slice(0, 420)}`));
  console.log("\nD. Empty, wrong and very long input"); await check(""); console.log("   empty:", await seen("input-error")); await check("  \n\n  "); console.log("   only blank lines:", await seen("input-error")); await check("x".repeat(5000)); console.log("   one line of 5,000 characters:", (await items())[0]?.slice(0, 330)); await check("L17110MH1973PLC019786\n".repeat(2273)); console.log("   more than 50,000 characters:", await seen("input-error")); await check(Array.from({ length: 2000 }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`).join("\n")); console.log("   2,000 different numbers:", (await seen("summary"))?.replace(/\n/g, " "), "|", (await seen("progress")));
  console.log("\nE. Phone, 360 pixels wide"); await open(360, 780, true); await check("L17110MH1973PLC019786\nAAA-1234\nL17110MH1973PLC01978\nhello"); console.log("   sideways scrolling:", await run("document.scrollingElement.scrollWidth > innerWidth")); console.log("   smallest button height:", await run("Math.min(...[...document.querySelectorAll('button')].filter((b) => b.offsetHeight).map((b) => b.offsetHeight))"), "pixels"); await picture("live-phone.png");
  console.log("\nF. What the page loaded:", [...new Set(allowed)].join(", ")); console.log("   blocked, because it was an API or another website:", blocked.length ? blocked.join(", ") : "nothing was even tried"); console.log("   script errors:", problems.length ? problems : "none");
} finally { try { await send("Browser.close"); } catch { /* closed */ } socket.close(); chrome.kill(); await wait(800); fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); }
EOF
timeout 110 node "$S/live-check.mjs"
```

**description:** `Test the live page in Chrome against each item of the brief, with all API addresses blocked`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1033 · 23:44:52</summary>

```text
A. FileSure's own two examples
   summary: 2 entries: 2 with a valid format.
   - Line 1 | L17110MH1973PLC019786 | ✓Valid format | Company or LLP | Company | Listing | Listed | State | Maharashtra | Year of incorporation | 1973 | Company type | Public limited company | Decoded from CIN: listing, state, year of incorporation, company type
   - Line 2 | AAA-1234 | ✓Valid format | Company or LLP | LLP | Listing | Not applicable to LLPs | State | Not available | An LLPIN does not contain this. | Year of incorporation | Not available | An LLPIN does not contain this. | Company type | LLP

B. The company types that the brief names
   - Line 1 | U74999DL2020PTC000001 | ✓Valid format | Company or LLP | Company | Listing | Unlisted | State | Delhi | Year of incorporation | 2020 | Company type | Private limited company | Decoded from CIN: listing, state, year of incorporation, company type
   - Line 2 | U74999KA2021OPC000002 | ✓Valid format | Company or LLP | Company | Listing | Unlisted | State | Karnataka | Year of incorporation | 2021 | Company type | One Person Company | Decoded from CIN: listing, state, year of incorporation, company type
   - Line 3 | U74999DL1995GOI000003 | ✓Valid format | Company or LLP | Company | Listing | Unlisted | State | Delhi | Year of incorporation | 1995 | Company type | Union government company | Decoded from CIN: listing, state, year of incorporation, company type
   - Line 4 | U74999TN1998SGC000004 | ✓Valid format | Company or LLP | Company | Listing | Unlisted | State | Tamil Nadu | Year of incorporation | 1998 | Company type | State government company | Decoded from CIN: listing, state, year of incorporation, company type

C. Tricky numbers
   "L17110MH1973PLC01978"
      Line 1 | L17110MH1973PLC01978 | ✕Invalid format | A CIN has 21 characters. This one has 20. | Company or LLP | Entered as a CIN (company)
   "L1711OMH1973PLC019786"
      Line 2 | L1711OMH1973PLC019786 | ✕Invalid format | Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O? | Company or LLP | Entered as a CIN (company)
   "X17110MH1973PLC019786"
      Line 3 | X17110MH1973PLC019786 | ✕Invalid format | Position 1 must be L (listed) or U (unlisted). Found "X". | Company or LLP | Entered as a CIN (company)
   "L17110ZZ1973PLC019786"
      Line 4 | L17110ZZ1973PLC019786 | ✓Valid format | Company or LLP | Company | Listing | Listed | State | Not known (code ZZ) | Year of incorporation | 1973 | Company type | Public limited company | Decoded from CIN: listing, state, year of incorporation, company type | Warning: State code "ZZ" is not in our list. It may be new, so this does not make the CIN invalid.
   "L17110MH2099PLC019786"
      Line 5 | L17110MH2099PLC019786 | ✓Valid format | Company or LLP | Company | Listing | Listed | State | Maharashtra | Year of incorporation | 2099 | Company type | Public limited company | Decoded from CIN: listing, state, year of incorporation, company type | Warning: The year 2099 is in the future. Check for a typing mistake.
   "L17110MH1973XYZ019786"
      Line 6 | L17110MH1973XYZ019786 | ✓Valid format | Company or LLP | Company | Listing | Listed | State | Maharashtra | Year of incorporation | 1973 | Company type | Not known (code XYZ) | Decoded from CIN: listing, state, year of incorporation, company type | Warning: We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid.
   "l17110mh1973plc019786"
      Line 7 | l17110mh1973plc019786 | ✓Valid format | Company or LLP | Company | Listing | Listed | State | Maharashtra | Year of incorporation | 1973 | Company type | Public limited company | Decoded from CIN: listing, state, year of incorporation, company type
   "   L17110MH1973PLC019786   "
      Line 8 | L17110MH1973PLC019786 | Same as line 7 | ✓Valid format | Company or LLP | Company | Listing | Listed | State | Maharashtra | Year of incorporation | 1973 | Company type | Public limited company | Decoded from CIN: listing, state, year of incorporation, company type
   "L17110 MH1973PLC019786"
      Line 9 | L17110 MH1973PLC019786 | ✕Invalid format | A CIN has 21 characters. This one has 22. | A CIN has only letters and digits. Found a space at position 7. | Company or LLP | Entered as a CIN (company)
   "AAA1234"
      Line 10 | AAA1234 | ✕Invalid format | The hyphen is missing. Did you mean AAA-1234? | Company or LLP | Entered as an LLPIN (LLP)
   "AAA–1234"
      Line 11 | AAA–1234 | ✕Invalid format | An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-1234? | Company or LLP | Entered as an LLPIN (LLP)
   "AA-1234"
      Line 12 | AA-1234 | ✕Invalid format | An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA". | Company or LLP | Entered as an LLPIN (LLP)
   "F06315"
      Line 13 | F06315 | –Not supported | This looks like a foreign company number, which this tool does not support. | Company or LLP | Foreign company number
   "hello"
      Line 14 | hello | ✕Invalid format | This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234). | Company or LLP | Not recognised
   "L17110MH1973PLC019786, AAA-1234"
      Line 15 | L17110MH1973PLC019786, AAA-1234 | ✕Invalid format | Enter one identifier per line, without commas or semicolons. | Company or LLP | Not recognised

D. Empty, wrong and very long input
   empty: Enter at least one CIN or LLPIN, one per line.
   only blank lines: Enter at least one CIN or LLPIN, one per line.
   one line of 5,000 characters: Line 1 | xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx… | ✕Invalid format | This line has 5,000 characters, which is too long for a CIN or LLPIN. | Company or LLP | Not recognised
   more than 50,000 characters: This text is too long to check. The limit is 50,000 characters.
   2,000 different numbers: 2,000 entries: 2,000 with a valid format. | Showing 100 of 2,000

E. Phone, 360 pixels wide
   sideways scrolling: false
   smallest button height: 46 pixels

F. What the page loaded: /, /styles.css, /js/app.js, /js/identifiers.js, /js/list.js, /js/results.js, /js/codes.js
   blocked, because it was an API or another website: nothing was even tried
   script errors: none
```

</details>

### Claude · 30 December 2026, 23:44:54 IST

The live page handles every item in the brief, and it never tried to reach an API. I'll look at both screenshots too, because the brief also judges how the page looks on a phone and a laptop.

<details>
<summary>Tool call 1034 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\final\live-laptop.png · 23:44:55</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\final\live-laptop.png`

</details>

<details>
<summary>Output of tool call 1034 · 23:44:55</summary>

*[Image: image/png, 284 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Tool call 1035 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\final\live-phone.png · 23:44:55</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\final\live-phone.png`

</details>

<details>
<summary>Output of tool call 1035 · 23:44:56</summary>

*[Image: image/png, 400 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Automatic message from Claude Code · 23:44:56</summary>

```text
[Image: original 720x5200, displayed at 357x2576. Multiply coordinates by 2.02 to map to original image.]
```

</details>

<details>
<summary>Tool call 1036 · Bash: Quote the submission rules, check the chats folder on GitHub and confirm nothing changed · 23:44:59</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"
echo "=== the brief's exact words on what must be sent"; grep -nE "Live link|Code repository|full AI chats|Markdown|Claude Code, Cursor|counts as not sent|not reviewed|Send your work|About 5 minutes|script|every|Every conversation|rewrite" "$S/brief.txt" | cut -c1-700
echo; echo "=== what is in ai-chats on GitHub"; for b in origin/main origin/hosting-test; do echo "$b: $(git ls-tree -r --name-only $b ai-chats | tr '\n' ' ')"; done
echo; echo "=== still nothing changed by this assessment"; git status --short --branch; echo "HEAD $(git rev-parse --short HEAD), main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main)"; sha256sum -c "$S/all-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/project files changed: /'; ls -d "$S"/chrome-* 2>/dev/null | wc -l | sed 's/^/Chrome profiles left behind: /'; date "+%d %b %Y %H:%M"
```

**description:** `Quote the submission rules, check the chats folder on GitHub and confirm nothing changed`

</details>

<details>
<summary>Output of tool call 1036 · 23:45:03</summary>

```text
=== the brief's exact words on what must be sent
4:FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
8:There is one task. It takes about 3 hours. Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time.
25:1. Live link to the page. It must open for anyone, without signing in.
26:2. Code repository. A public GitHub link, with all your code pushed.
27:3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into tha
28:4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
29:Without the AI chats and the video, the project is not reviewed.
31:Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
40:Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
42:If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

=== what is in ai-chats on GitHub
origin/main: ai-chats/.gitkeep 
origin/hosting-test: ai-chats/.gitkeep 

=== still nothing changed by this assessment
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
HEAD a3d0a1a, main be87d0a, origin/main be87d0a
project files changed: 0
Chrome profiles left behind: 0
30 Dec 2026 23:45
```

</details>

### Claude · 30 December 2026, 23:45:53 IST

**Verdict: the register lookup is optional, because FileSure's brief never asks for it.** The live site meets every mandatory requirement for CINs. One point is unclear: state and year for LLPs. The real submission gaps are the AI chats and the video.

## Source
The brief is not a file in the repository. I used the full text you pasted here on 29 December, which you called the complete original. [docs/requirements.md, section 18](docs/requirements.md#L949) maps its wording to our requirements.

**Missing:** I have not seen FileSure's own page or its "Send your work" tab. Please check that tab for extra fields or instructions.

## What the brief asks for
> "Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:
> - Valid or not (and if not, exactly what is wrong)
> - Company or LLP
> - Listed or unlisted
> - State
> - Year of incorporation
> - Company type (public, private, one-person company, government company, …)
>
> Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …)."

## Mandatory or optional?

| Question | Verdict | Reason |
|---|---|---|
| Is format validation alone enough? | **No** | The page must also decode the details above. The live site does both |
| Is an MCA or data.gov.in lookup required? | **Optional** | The brief never mentions a lookup, a register, an API or data.gov.in. "MCA documents" and "master data" appear only where FileSure describes its own business |
| Are name, status or other registration details required? | **Optional** | None of them is mentioned |
| Are state and year required for LLPs? | **Unclear** | The list covers LLPINs without an exception, but an LLPIN contains neither. The brief doesn't say what to show |

Two hints also point to "optional", though this is my reading. "Research the CIN format yourself" suggests decoding, and GitHub Pages, which the brief accepts, cannot run a backend.

## Does the live site meet the mandatory requirements?
I tested the live page in Chrome with all API addresses blocked.

| Brief | Live page |
|---|---|
| List, one per line | Met. I tried 2,000 numbers at once |
| Valid or not, and exactly what is wrong | Met, for example "Did you mean the number 0 instead of the letter O?" |
| Company or LLP | Met |
| Listing, state, year and type for CINs | Met, including every company type the brief names |
| The same details for LLPs | Type is "LLP", and listing is "Not applicable to LLPs". State and year say "Not available. An LLPIN does not contain this." |
| Input that is "empty, wrong, or very long" | Met. Each case gets a clear message |
| "On a phone as well as on a laptop" | Works in Chrome at both sizes, but not tried on a real phone |
| Opens without signing in, public repository | Met |

## Submission gaps
The brief says: **"Without the AI chats and the video, the project is not reviewed."**

1. **AI chats: missing on GitHub.**
   - The brief wants "every conversation you had with AI for this task, unedited", as Markdown in `ai-chats`. The trial export has only about 14 of your roughly 75 messages.
   - For Claude Code, it says to "export the chat history into that same folder". Chats from Claude.ai or ChatGPT also need share links.
   - AI steering is the largest part of the score (35 points), and FileSure reads the chats "to see how you prompt".
2. **Video: not recorded.** "About 5 minutes, 10 at most", with your screen shared and camera on, and not read from a script.
3. **Sending it:** everything goes through the "Send your work" tab by 31 December, 11:59 PM India time.

## What this means for the release
Releasing the lookup is your choice, not a requirement. For this brief, its main benefit is filling in state and year for LLPs that are in the register copy. I would still release it if the Preview check passes, but not if it puts the chats or the video at risk.

I changed no files, branches or settings, and made no API requests.

## User message 79 · 30 December 2026, 23:51:00 IST

Have we done preview test with 25 identifiers after pacing

*[30 December 2026, 23:51:05 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 23:46:26</summary>

```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, AskUserQuestion, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; it is now **30 Dec 2026, about 23:50 IST**). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable steps, stop for approval at each phase. The user now wants to **finish and submit, not polish**.

**CURRENT TASK: latest user message (81), verbatim:**

"Before we decide whether to release the register lookup to Production, determine whether it is actually required by the FileSure assignment.

### Inspect
1. Find the original FileSure assignment instructions, brief, evaluation criteria, and any submission requirements available in this project or repository.
2. Identify exactly what the evaluator expects the CIN Checker to do.
3. Determine whether:
   - CIN/LLPIN format validation alone is sufficient.
   - Live MCA/data.gov.in register lookup is explicitly required.
   - LLP state/year information or company registration details are required.
4. Distinguish mandatory requirements from optional enhancements.

### Report
- Quote or reference the exact relevant requirements.
- Give a clear verdict: mandatory, optional, or unclear.
- Explain whether the current Production version satisfies the mandatory requirements.
- List any genuine submission gaps.

### Restrictions
- Do not modify files.
- Do not make real API requests.
- Do not change Git branches.
- Do not commit, push, merge, or deploy.
- Do not change Vercel settings.

Stop after the assessment. Do not guess if the original assignment brief is unavailable; tell me what source is missing."

**All investigation is finished; only the written report to the user is still missing** (see sections 5, 8 and 9).

**Standing rules still in force (verbatim from user messages):**
- "Pause for my approval whenever authentication or permissions are required." "Keep human confirmation enabled for all Vercel mutations." "Do not modify package dependencies…; ask me first." Also: "Do not: … Change production settings. … Disable deployment protection."
- "Work ONLY on `hosting-test`." "Do not switch to `main`." "Do not merge into `main`." "Do not deploy to Production." "Do not modify production environment variables." "Do not overwrite or discard existing uncommitted work." "Do not commit unrelated files." "Keep the temporary hosting test endpoint until the full feature has been tested and reviewed. Do not remove it without reporting first." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass."
- "Do not change Vercel settings or firewall rules." "Do not modify the API key or environment variables." "Do not remove `api/hosting-check.js` yet." "Do not make repeated real requests to data.gov.in."
- From message 78: "Do not introduce new features or unnecessary refinements." "Accept the current 500 ms per-invocation pacing implementation. Do not modify `src/register.js`." "Do not change tests unless you discover an actual defect." "Do not make further refinements just for theoretical edge cases." "Ensure documentation does not incorrectly promise global pacing across different visitors or invocations." "Do not perform real requests to data.gov.in during testing." "Do not modify `main` or Production." "Do not modify or delete: `.env`, `ai-chats/claude-code/`, `scripts/export_claude_chats.py`". "Do not use `git add .` or `git add -A`."
- API key: "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." "Read the API key from `.env` locally. Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary." "Never include .env, chat exports, export scripts or temporary files." "Do not log submitted identifiers or secrets."
- Never to be committed: `ai-chats/claude-code/`, `scripts/export_claude_chats.py`, `.env`, any key, secret, credential or private chat export. "Do not delete or modify these files."

## 2. Key Technical Concepts

- Plain HTML/CSS/vanilla JS modules; Node.js 24 function on Vercel Hobby, Mumbai `bom1`; Node built-in test runner; no dependencies. Vercel deploys Production from `main` and builds a private Preview automatically on every push to another branch.
- Lookup (only on `hosting-test`): 25 different numbers, 50 entries, 2,000 bytes per request; 3 at once; 8 s per attempt; one retry after 1 s; 30 s total; start times 500 ms apart incl. retries (API-10, per submission/backend run, not global); stop on 429; no redirects; 600 bytes per record; reply ≤ 30,000 bytes. Time limits 30 s backend < 35 s page < 40 s Vercel < 60 s browser request.
- Pretend clock for exact-timing tests: `t.mock.timers.enable({ apis: ["setTimeout", "Date"] })` plus `syncBuiltinESMExports()` so the named import `wait` from `node:timers/promises` is mocked too.
- Opening the login-protected Preview: `vercel env run --scope first-byte3 --project cin-checker -- <command>` gives a 12-hour development OIDC token, sent in header `x-vercel-trusted-oidc-idp-token`; user approved use of their sign-in only for one earlier test round, so **ask again** before another Preview run. Never use `-e preview` or `vercel curl`.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch **`hosting-test`**. **HEAD = origin/hosting-test = `a3d0a1a`** ("feat: space out register requests", full hash `a3d0a1a51173f99857f496ac0f99e92e8cb3b485`, 8 files, +203/−16). **main = origin/main = `be87d0a`** (Production https://cin-checker-inky.vercel.app, format checks/decoding only, no `api/`). Working tree clean except untracked `ai-chats/claude-code/` and `scripts/export_claude_chats.py`. Nothing staged.

- **Committed in `a3d0a1a`:** `src/register.js` (pacing, sha256 `b2ff6ca5…c67fe74`), `tests/register.test.js` (T96 tests, spread-out block), `tests/lookup-api.test.js` (two real-gap tests), `tests/pretend-clock.js` (new helper `onPretendClock(t, work)` → `{ result, took }`), `docs/requirements.md` (API-10 at line 350, reasons at 366–370, capacity note 581, T96 at 706, change record 881, lines 212–213), `docs/architecture.md` (116, 164, 278), `README.md` (59, 77, 86; CRLF), `CLAUDE.md` (61, 65: 420 tests).
- **docs/requirements.md passages relevant to the current task:** line 19 "[A] = An explicit requirement in the original assignment"; line 23 "Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it"; lines 46–56: "Look up the register | [D] Our addition", "Show the entity's name and status | [D] Our addition", "**The assignment never asks for a lookup.** We add one because an LLPIN contains no state or year, although the assignment asks for both. … **The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself."; section 17 (line 925) "State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show 'Not available'"; section 18 (line 949–974) maps the original wording to requirements; delivery rules DEL-1 to DEL-8 (lines 754–764); section 16.1 (line 806): how to export the Claude Code chat is still open.
- **Original brief:** not a file in the project (searched all branches, untracked files, deleted files). It is the text the user pasted in message 11 of this conversation (29 Dec 2026, 15:50 IST), after stating in message 10 "I have now provided the complete original FileSure CIN Checker assignment." A copy is in the scratchpad `final/brief.txt` (891 words). **Key verbatim quotes:**
  - "The task: build a CIN checker. Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means: - Valid or not (and if not, exactly what is wrong) - Company or LLP - Listed or unlisted - State - Year of incorporation - Company type (public, private, one-person company, government company, …)"
  - "Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …)." Also "one task, about 3 hours".
  - "FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents." (only a description of FileSure; the only place where MCA/master data appear)
  - "How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions… Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge: How clear and pleasant it is to use, the first time, with no instructions; Layout, typography, spacing and colour; How it looks and works on a phone as well as on a laptop; What it shows when the input is empty, wrong, or very long"
  - "What to send: 1. Live link to the page. It must open for anyone, without signing in. 2. Code repository. A public GitHub link, with all your code pushed. 3. Your full AI chats. Every conversation you had with AI for this task, unedited… For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository… We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don't ask the AI to write out the chat for you: that is a rewrite, not the chat. … a chat we can't read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder. 4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most."
  - "**Without the AI chats and the video, the project is not reviewed.**"
  - "Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time."
  - Video: screen shared, camera on; story of the project (what you built, how the parts connect, decisions, how you steered the AI, what the AI got wrong, how you fixed it); "don't ask AI to write a script"; "If you read from a script, we can't take your project forward".
  - "What we look at: Does it work? We'll paste in tricky numbers. Is it well designed? … How do you prompt? … Do you understand what you built?"
- **Scratchpad** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\final\`: `brief.txt`, `show-messages.mjs` (prints chosen conversation messages), `chat-facts.mjs` (chat-record facts), `live-check.mjs` (Chrome test of the live page), `live-laptop.png` and `live-phone.png` (screenshots of the live page, **not yet viewed**), `all-before.sha` (36 project files; still matched after commit/push), `private-before.sha` (.env, main and HEAD still OK; index/hosting-test changed by the approved commit), `no-network.mjs`, `independent.mjs`. Other folders: `fix/`, `pace/` (`late.mjs`, `mutate.mjs`, `mutants/`), `preview/`.
- **Memory (outside the project):** I created `finish-not-polish.md` and added its line to `MEMORY.md`; `approval-gates.md` unchanged.

## 4. Errors and fixes

- A test I wrote last round ("quick answers do not make requests start sooner") failed in 7 of 12 runs on an extremely overloaded computer: after a stall several turns are due together and a later number can overtake an earlier one (harmless in the app). Fixed by moving it onto the pretend clock with all checks kept, 25 numbers, real 500 ms gap and an upper bound.
- "About 5 seconds" was outdated in two places in requirements.md (213 and 365), both corrected.
- A comment "One test uses the real gap" became untrue and was corrected to "Two tests".
- I nearly reported that the temporary `api/hosting-check.js` could be triggered by anyone in Production; reading it showed that it answers 404 outside Preview, so removing it is only cleanup.
- My first comparison of the trial chat export undercounted because of `<pasted_content>` wrapper tags; corrected.
- Two older tests (T36, T38) each failed once in 25 runs under extreme overload only; left alone and reported.

## 5. Problem Solving / checks and results

**Message 77 (pacing tests and docs):** done, reported. 420 tests: 419 passed, 0 failed, 1 skipped (a file link that Windows does not allow, EPERM; only concerns the local dev server; the folder-link version passes). 20 of 20 deliberate faults caught; T96 tests passed in all 143 runs under load.
**Message 78 (final review):** done, reported "ready to commit". Three full runs identical, with a guard that blocks outside connections (none attempted). Code limits match documents; no document promises global pacing. Two parallel submissions with a pretend register: 12.5 s each, about 4 starts per second together. **Outdated sentences left for release time (six places):** README.md:53, 167, 172; CLAUDE.md:55; docs/architecture.md:299, 308 (they say the lookup has not run on Vercel; it ran on Preview on 30 Dec before pacing).
**Message 79 (commit):** done, exactly eight files, message exactly `feat: space out register requests` with no extra lines.
**Message 80 (push):** done; GitHub confirmed `a3d0a1a` on hosting-test and `be87d0a` on main; live files identical to main; `/api/lookup` on the live site is 404; last main deployment 30 Dec 11:04 IST; Vercel built a Preview automatically (completed 23:38:03 IST), which has the pacing but is untested there.

**Submission facts found (read-only):** repository page opens without sign-in (HTTP 200, main and hosting-test); live page opens without sign-in; Git contains no AI chats (only `ai-chats/.gitkeep`); the trial export `ai-chats/claude-code/cin-checker-full-chat.md` (29 Dec ~18:30, 153,000 characters) contains only about messages 13–26 of roughly 75+; Claude Code's own record (`…\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl`, one session, from the first message on 29 Dec) is complete; the API key appears 0 times in it, in the 44 helper/result files and in the trial export; a full Markdown export would be about 7.1 MB plus 2.3 MB for 19 helper-agent transcripts; `scripts/export_claude_chats.py` writes to `ai-chats/claude-code/transcripts` and `raw`, leaves out thinking blocks and images.

**Message 81 (current assessment), evidence gathered:**
- Word search of the brief: no mention of look up/lookup, register, registry, data.gov, API, database, name, status, director search, "exists", or record lookup.
- **Live page tested in real Chrome** (all `/api` addresses and other sites blocked; nothing was even tried; only `/`, `styles.css` and 5 js files loaded; no script errors):
  - FileSure's own examples: `L17110MH1973PLC019786` → Valid format, Company, Listed, Maharashtra, 1973, Public limited company. `AAA-1234` → Valid format, LLP, "Not applicable to LLPs", State "Not available" and Year "Not available", each with "An LLPIN does not contain this.", type LLP. The page also says: "An LLPIN, such as AAA-0565, is only a reference number. It does not contain a state, a year or a listing status."
  - Types PTC/OPC/GOI/SGC → Private limited, One Person Company, Union government, State government company, with Unlisted, state and year.
  - 15 tricky entries handled with exact messages (20 characters; letter O instead of 0; wrong first letter; unknown state code ZZ, year 2099 and type XYZ stay valid with a warning; lowercase and surrounding spaces accepted; "Same as line 7"; inner space; missing or wrong hyphen with a suggestion; `AA-1234`; `F06315` not supported; "hello"; two on one line).
  - Empty or blank input: "Enter at least one CIN or LLPIN, one per line."; one 5,000-character line: too long; more than 50,000 characters: "This text is too long to check. The limit is 50,000 characters."; 2,000 numbers: "Showing 100 of 2,000".
  - 360-pixel phone width: no sideways scrolling, smallest button 46 pixels high.

## 6. All user messages

Condensed from earlier summaries: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, the pasted original assignment brief with decisions (25 identifiers, internal spaces are errors, defer caching, show status, 30 s limit, stop on rate limit, keep the name), architecture approved, final decisions. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, independent review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, Step A, security audit, Step B push of `main` only. 54–55. Vercel CLI/plugin setup and approval of CLI sign-in ("Let me complete any browser-based authentication myself."). 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62. Implement the full register lookup. 63. Requirements compliance review. 64. Implement approved corrections. 65. Read-only review. 66. UX-4 deduplication, T44 wording, bounded requests/responses. 67. Final corrections. 68. Decisions (60 s, 5,000 bytes, 100 characters, stronger UX-4 accepted; IN-18, API-9, SEC-9 approved in principle). 69. Narrow correction pass. 70. `record_too_large` message. 71. Documentation correction; 30,000 and 600 bytes final. 72. Pre-commit review. 73. Three wording corrections and commit `feat: add register lookup` (keep "approved in principle" in requirements.md: "Do not change it"). 74. Approval to push f24b291 to hosting-test only. 75. Controlled Preview test plan, plus the answer "Yes, use my sign-in (Recommended)" for that round. 76. Uncommitted pacing change (~2 starts per second).
77. "Make only the two corrections identified in the review" (upper-bound pacing tests; documentation of the 500 ms pacing; no change to `src/register.js`; six-point report): done.
78. Final review stage: review uncommitted changes, run tests, Git safety, six-point report; restrictions quoted in section 1; "Stop after reporting. Do not take any further action.": done.
79. "I approve committing the reviewed changes." Stage exactly eight named files, verify with `git diff --cached`, commit with the exact message `feat: space out register requests`; "Do not push. Do not merge. Do not deploy. Do not switch branches. Do not modify `main` or Production. Do not make any additional code or documentation changes. Do not delete or modify any untracked files.": done.
80. "The commit `a3d0a1a` has been reviewed and approved. Push the current `hosting-test` branch to `origin`." with pre- and post-checks; "Do not modify files, create commits, merge branches, or deploy anything. Report the result and stop.": done.
81. **Latest:** determine whether the register lookup is required by the assignment (verbatim in section 1).

## 7. Pending Tasks

1. **Write the assessment report for message 81, then stop.** Nothing else is authorised.

Later, only with explicit approval:
- **Submission items:** full unedited AI chat export as Markdown in `ai-chats/` on `main` (last; method still open; scan for the key and private data; include chats from any other AI tool and share links for Claude.ai/ChatGPT chats; user must check their own messages appear in full); video (about 5 minutes, 10 at most, camera on, unscripted; never write a script for it); try the live page on a real phone; send everything through FileSure's "Send your work" tab.
- **Only if the lookup is released to Production (optional):** Preview check with 25 real numbers (needs approval for real lookups and the Vercel sign-in); remove `api/hosting-check.js` with its `vercel.json` entry and mentions (README.md:148, 172; CLAUDE.md:54; architecture.md:67); update the outdated status sentences and README lines 3, 9, 30, 53, 92, 167, 171–172; firewall rate-limit rule for paths starting with `/api/lookup` (recommended); API key in Production settings; merge to `main` (deploys); check T23 and T24 on the live site.

## 8. Current Work

I located the original brief (pasted in message 11; not a project file), read it in full together with sections 1, 17 and 18 of `docs/requirements.md`, searched it for any request for a lookup (none), and tested the live Production page in Chrome against every item of the brief (all results in section 5). The last tool run succeeded. No project file was changed, no API request was made, and no branch, commit, push or setting was touched during this assessment.

## 9. Optional Next Step

Deliver the assessment, following the user's words: "Quote or reference the exact relevant requirements. Give a clear verdict: mandatory, optional, or unclear. Explain whether the current Production version satisfies the mandatory requirements. List any genuine submission gaps." and "Stop after the assessment." (Optionally first look at the two screenshots and confirm `git status` is unchanged.) Planned content:

- **Source:** the brief is available as the user's pasted copy (message 11, 29 Dec 2026). Not available to me: FileSure's own page and the "Send your work" tab, so I cannot compare the copy with the original or rule out extra form fields; the user should check that tab.
- **Verdict: the register lookup is optional.** The brief never mentions it; it asks what each number "means" and says "Research the CIN format yourself"; it names GitHub Pages as an acceptable host, which serves static files only (supporting inference, not a stated rule). Our own requirements.md:54 already says "The assignment never asks for a lookup."
- **The three questions:** (a) Format validation alone: not enough, because the page must also decode company/LLP, listing, state, year and type; validation plus decoding is enough for CINs, and Production does both. (b) Live MCA/data.gov.in lookup: not required. (c) Company name, status and registration details: not requested. LLP state/year: **unclear** on this one point, because the brief lists State and Year for "each one" without an exception, but an LLPIN does not contain them and the brief does not say what to show; Production answers "Not available" with the reason, and only the lookup could fill them in.
- **Mandatory versus optional table**, and Production's result for each mandatory item with the live-test evidence.
- **Genuine gaps:** AI chats and video (without them "the project is not reviewed"), then sending through the "Send your work" tab; real phone not tried yet. None of these depends on the lookup.
- Then a short recommendation for the user's decision, and stop.

**Style constraints in force:** plain language; short, clear sentences; lead with the outcome; markdown links for project file references (relative to project root), full absolute paths for scratchpad files; they/them for unstated pronouns; no spawning agents unless asked; never edit files in `ai-chats/`; never write out the chat or a video script; do not modify `.env`, `.gitignore` or `docs/research.md`; keep experiments in the scratchpad; set `GIT_OPTIONAL_LOCKS=0` for read-only Git; run tests with `env -u DATA_GOV_IN_API_KEY`.

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

</details>

### Claude · 30 December 2026, 23:51:11 IST

I'll check the record of the earlier Preview test so the answer is exact.

<details>
<summary>Tool call 1037 · Bash: List the earlier Preview test files and the message viewer · 23:51:12</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; ls -la --time-style="+%d %b %H:%M" preview final 2>/dev/null; echo; echo "=== the helper that prints chosen messages"; head -c 2500 final/show-messages.mjs
```

**description:** `List the earlier Preview test files and the message viewer`

</details>

<details>
<summary>Output of tool call 1037 · 23:51:13</summary>

```text
final:
total 1054
drwxr-xr-x 1 PRATHAM 197121      0 30 Dec 23:44 .
drwxr-xr-x 1 PRATHAM 197121      0 30 Dec 23:23 ..
-rw-r--r-- 1 PRATHAM 197121   3075 30 Dec 23:23 all-before.sha
-rw-r--r-- 1 PRATHAM 197121   4795 30 Dec 23:43 brief.txt
-rw-r--r-- 1 PRATHAM 197121   5600 30 Dec 23:27 chat-facts.mjs
-rw-r--r-- 1 PRATHAM 197121   1522 30 Dec 23:42 find-brief.mjs
-rw-r--r-- 1 PRATHAM 197121   2057 30 Dec 23:25 independent.mjs
-rw-r--r-- 1 PRATHAM 197121   6623 30 Dec 23:44 live-check.mjs
-rw-r--r-- 1 PRATHAM 197121 290478 30 Dec 23:44 live-laptop.png
-rw-r--r-- 1 PRATHAM 197121 543518 30 Dec 23:44 live-phone.png
-rw-r--r-- 1 PRATHAM 197121   4401 30 Dec 23:26 live.html
-rw-r--r-- 1 PRATHAM 197121  12199 30 Dec 23:38 live.part
drwxr-xr-x 1 PRATHAM 197121      0 30 Dec 23:27 main
-rw-r--r-- 1 PRATHAM 197121   4401 30 Dec 23:26 main.html
-rw-r--r-- 1 PRATHAM 197121    630 30 Dec 23:24 net.log
-rw-r--r-- 1 PRATHAM 197121   1149 30 Dec 23:24 no-network.mjs
-rw-r--r-- 1 PRATHAM 197121    406 30 Dec 23:23 private-before.sha
-rw-r--r-- 1 PRATHAM 197121  30771 30 Dec 23:24 run-1.txt
-rw-r--r-- 1 PRATHAM 197121  30765 30 Dec 23:24 run-2.txt
-rw-r--r-- 1 PRATHAM 197121  30759 30 Dec 23:24 run-3.txt
-rw-r--r-- 1 PRATHAM 197121   1223 30 Dec 23:43 show-messages.mjs

preview:
total 251
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 22:18 .
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 23:23 ..
-rw-r--r-- 1 PRATHAM 197121  7922 30 Dec 21:30 api-tests.mjs
-rw-r--r-- 1 PRATHAM 197121  2986 30 Dec 21:25 before.sha
-rw-r--r-- 1 PRATHAM 197121  2284 30 Dec 21:30 common.mjs
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 21:43 docs
-rw-r--r-- 1 PRATHAM 197121  1980 30 Dec 21:34 failing-tests.mjs
-rw-r--r-- 1 PRATHAM 197121  2020 30 Dec 21:34 fake-failing.mjs
-rw-r--r-- 1 PRATHAM 197121  1585 30 Dec 21:30 fake-register.mjs
-rw-r--r-- 1 PRATHAM 197121  1368 30 Dec 21:41 find-history.mjs
-rw-r--r-- 1 PRATHAM 197121  1007 30 Dec 21:41 find-history2.mjs
-rw-r--r-- 1 PRATHAM 197121  1666 30 Dec 21:41 find-history3.mjs
-rw-r--r-- 1 PRATHAM 197121  1381 30 Dec 21:42 find-history4.mjs
-rw-r--r-- 1 PRATHAM 197121   825 30 Dec 21:26 find-rules.mjs
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 21:39 logs
-rw-r--r-- 1 PRATHAM 197121   533 30 Dec 21:33 lookups-local.log
-rw-r--r-- 1 PRATHAM 197121  2704 30 Dec 21:40 match-logs.mjs
-rw-r--r-- 1 PRATHAM 197121 23254 30 Dec 21:32 page-tests.mjs
-rw-r--r-- 1 PRATHAM 197121  1696 30 Dec 21:25 private-before.sha
-rw-r--r-- 1 PRATHAM 197121  1900 30 Dec 21:40 read-logs.mjs
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 22:16 results
-rw-r--r-- 1 PRATHAM 197121   469 30 Dec 21:35 server-failing.txt
-rw-r--r-- 1 PRATHAM 197121    70 30 Dec 21:32 server-local.txt
-rw-r--r-- 1 PRATHAM 197121 29772 30 Dec 21:35 test-commit.txt
-rw-r--r-- 1 PRATHAM 197121 29766 30 Dec 21:43 test-without-check.txt
-rw-r--r-- 1 PRATHAM 197121 11697 30 Dec 22:18 waiting-shot.mjs
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 21:43 without-check

=== the helper that prints chosen messages
// Read only. Shows chosen messages of this conversation in full.
import fs from "node:fs"; import readline from "node:readline"; const wanted = new Set(process.argv.slice(2).map(Number));
const file = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; let n = 0;
for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
  let r; try { r = JSON.parse(line); } catch { continue; } if (r.type !== "user" || r.isMeta || r.isSidechain || r.isCompactSummary) continue;
  const c = r.message?.content; if (Array.isArray(c) && c.some((b) => b.type === "tool_result")) continue; const text = (typeof c === "string" ? c : (c ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n")).replace(/<(ide_[a-z_]+|system-reminder)>[\s\S]*?<\/\1>/g, "").trim();
  if (!text || /^(This session is being continued|\[SYSTEM NOTIFICATION|<task-notification)/.test(text)) continue; n++;
  if (wanted.has(n)) console.log(`\n################ message ${n}, ${r.timestamp}, attachments: ${Array.isArray(c) ? c.filter((b) => b.type !== "text").map((b) => b.type).join(", ") || "none" : "none"}\n${text}`);
}
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 1038 · Bash: Show commit times and what the documents say about Preview tests · 23:51:14</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; git log --format="%h %ad %s" --date=format:"%d %b %H:%M:%S" -4 hosting-test; echo; git status --short --branch; echo; grep -nE "Preview" docs/requirements.md docs/architecture.md README.md CLAUDE.md | cut -c1-330; date "+%d %b %Y %H:%M"
```

**description:** `Show commit times and what the documents say about Preview tests`

</details>

<details>
<summary>Output of tool call 1038 · 23:51:18</summary>

```text
a3d0a1a 30 Dec 23:32:27 feat: space out register requests
f24b291 30 Dec 18:22:24 feat: add register lookup
451cfd7 30 Dec 11:35:01 test: add temporary Mumbai hosting check
be87d0a 30 Dec 11:04:03 docs: add README

## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py

docs/architecture.md:299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in 
docs/architecture.md:311:**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.
README.md:172:| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |
CLAUDE.md:67:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
30 Dec 2026 23:51
```

</details>

<details>
<summary>Tool call 1039 · Bash: List the earlier Preview results and show the two messages about that test · 23:51:21</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; ls -la --time-style="+%d %b %H:%M" preview/results preview/logs | head -40; echo; node final/show-messages.mjs 75 76 | cut -c1-900 | head -150
```

**description:** `List the earlier Preview results and show the two messages about that test`

</details>

<details>
<summary>Output of tool call 1039 · 23:51:25</summary>

```text
preview/logs:
total 67
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 21:39 .
drwxr-xr-x 1 PRATHAM 197121     0 30 Dec 22:18 ..
-rw-r--r-- 1 PRATHAM 197121   202 30 Dec 21:39 invocations.err
-rw-r--r-- 1 PRATHAM 197121 13847 30 Dec 21:39 invocations.jsonl
-rw-r--r-- 1 PRATHAM 197121   202 30 Dec 21:39 requests.err
-rw-r--r-- 1 PRATHAM 197121 30625 30 Dec 21:39 requests.jsonl
-rw-r--r-- 1 PRATHAM 197121   201 30 Dec 21:39 runtime.err
-rw-r--r-- 1 PRATHAM 197121   601 30 Dec 21:39 runtime.jsonl

preview/results:
total 2368
drwxr-xr-x 1 PRATHAM 197121       0 30 Dec 22:16 .
drwxr-xr-x 1 PRATHAM 197121       0 30 Dec 22:18 ..
-rw-r--r-- 1 PRATHAM 197121  380113 30 Dec 22:16 A-not-found.png
-rw-r--r-- 1 PRATHAM 197121  338562 30 Dec 22:16 B-repeats.png
-rw-r--r-- 1 PRATHAM 197121 1487518 30 Dec 22:16 C-limit.png
-rw-r--r-- 1 PRATHAM 197121   34992 30 Dec 22:16 C-part1.png
-rw-r--r-- 1 PRATHAM 197121   60860 30 Dec 22:16 C-part2.png
-rw-r--r-- 1 PRATHAM 197121   59376 30 Dec 22:16 C-part3.png
-rw-r--r-- 1 PRATHAM 197121    5151 30 Dec 22:16 local-api.json
-rw-r--r-- 1 PRATHAM 197121   10027 30 Dec 22:16 local-page.json
-rw-r--r-- 1 PRATHAM 197121    5730 30 Dec 22:16 preview-api.json
-rw-r--r-- 1 PRATHAM 197121   10435 30 Dec 22:16 preview-page.json


################ message 75, 2026-12-30T16:54:39.680Z, attachments: none
<pasted_content id="54b1">
Make only the two corrections identified in the review. Do not commit, push, deploy, or change Production.

### 1. Strengthen the pacing tests

In `tests/register.test.js` and `tests/lookup-api.test.js`:

- Existing tests verify that requests do not start earlier than the scheduled 500 ms intervals.
- Add a reasonable upper-bound check in the controlled fake-register tests, so they verify that requests start approximately 500 ms apart, not merely that they don't start too early.
- Keep the tests tolerant of normal timer delays and a busy Windows machine. Avoid flaky, overly tight timing assertions.
- Do not weaken or remove existing tests.
- Ensure the tests still verify request ordering, retry pacing, maximum concurrency, rate-limit stopping behaviour, and the total deadline.

### 2. Update requirements and documentation

`requirements.md:365` currently expects approximately 5 seconds for 25 identifiers. Update it to reflect the new pacing.

Document these points clearly:
- Requests to data.gov.in start at least 500 ms apart within one lookup submission (approximately 2 starts per second).
- Retries also follow this spacing.
- This is per backend invocation, not a global rate limit across visitors or simultaneous Vercel function runs.
- The expected duration for 25 identifiers is approximately 12.5 seconds for initial attempts, assuming quick responses. Retries and slow upstream responses can increase the duration.
- The existing 30-second total deadline remains the actual limit; some results may become unavailable if requests take too long.

Update the appropriate existing documentation rather than creating unnecessary new sections or duplicating content.

### Constraints

- Do not change the application implementation in `src/register.js`.
- Do not change API limits, retry behaviour, timeout values, concurrency, or error messages.
- Do not add dependencies or external services.
- Do not make real requests to data.gov.in.
- Do not change Vercel settings or the temporary hosting-check endpoint.
- Do not stage, commit, push, merge, or deploy anything.
- Leave `ai-chats/claude-code/` and `scripts/export_claude_chats.py` untouched.

### Verification and report

1. Run the complete test suite.
2. Report the exact test count and pass/fail/skip counts.
3. Show the complete diff for every changed file.
4. Explain how the upper-bound timing assertions avoid flakiness.
5. Confirm that `src/register.js` is unchanged.
6. Show `git status --short` and confirm nothing is staged.

Stop after reporting. Wait for my review.
</pasted_content id="54b1">

################ message 76, 2026-12-30T17:52:23.264Z, attachments: none
<pasted_content id="54b1">
We are at the final review stage for the FileSure CIN Checker assignment.

I want to finish the current work and prepare for submission. Do not introduce new features or unnecessary refinements.

### 1. Final review
- Review all current uncommitted changes.
- Verify the pacing implementation, fake-clock tests, and documentation are consistent.
- Accept the current 500 ms per-invocation pacing implementation. Do not modify `src/register.js`.
- Do not change tests unless you discover an actual defect.
- Do not make further refinements just for theoretical edge cases.
- Ensure documentation does not incorrectly promise global pacing across different visitors or invocations.

### 2. Verify tests
- Run the complete test suite.
- Report the exact number of passed, failed, and skipped tests.
- Explain any skipped tests.
- Do not perform real requests to data.gov.in during testing.

### 3. Git safety
- Do not stage, commit, push, merge, or deploy anything.
- Keep the current branch as `hosting-test`.
- Do not modify `main` or Production.
- Do not modify or delete:
  - `.env`
  - `ai-chats/claude-code/`
  - `scripts/export_claude_chats.py`

### 4. Final report
Provide:
1. Files changed and a concise explanation of each change.
2. Any inconsistencies or actual defects found.
3. Full test results.
4. Current Git status and confirmation that nothing was staged or committed.
5. Whether the current changes are ready for me to approve and commit.
6. Any remaining steps required before Production release, clearly separated from submission requirements.

Stop after reporting. Do not take any further action.
</pasted_content id="54b1">
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 1040 · Bash: List every past command that reached a Preview address, with times · 23:51:26</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > final/preview-history.mjs <<'EOF'
// Read only. Finds (1) my report after the Preview test and (2) every command that could have reached a Preview address, with its time.
import fs from "node:fs"; import readline from "node:readline";
const file = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl";
const ist = (t) => new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
const runs = [], reports = [];
for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
  let r; try { r = JSON.parse(line); } catch { continue; } if (r.type !== "assistant" || r.isSidechain) continue;
  for (const b of r.message?.content ?? []) {
    if (b.type === "tool_use") { const s = JSON.stringify(b.input ?? {}); if (/vercel(\.cmd)?\s+env\s+run|trusted-oidc|vercel curl|vc curl/.test(s) && b.name !== "Write") runs.push([ist(r.timestamp), b.name, (b.input.description ?? "").slice(0, 160)]); }
    if (b.type === "text" && /Preview/.test(b.text) && b.text.length > 1200) reports.push([ist(r.timestamp), b.text]);
  }
}
console.log("commands that used the Vercel sign-in or a Preview address:"); for (const x of runs) console.log("  ", x.join(" | "));
console.log("\nlong replies that mention Preview:"); for (const [t, x] of reports) console.log("  ", t, "|", x.slice(0, 160).replace(/\n/g, " "));
EOF
node final/preview-history.mjs
```

**description:** `List every past command that reached a Preview address, with times`

</details>

<details>
<summary>Output of tool call 1040 · 23:51:29</summary>

```text
commands that used the Vercel sign-in or a Preview address:
   30/12/2026, 11:08:01 | Bash | Read official Vercel documentation on rate limiting, logs, Node versions and protected previews
   30/12/2026, 21:28:31 | PowerShell | Read the help for running a command with a short-lived token, and list variable names
   30/12/2026, 21:36:13 | PowerShell | Send the 14 planned requests to the Preview backend, with one real lookup
   30/12/2026, 21:36:59 | PowerShell | Use the Preview page in Chrome, with at most 26 real lookups
   30/12/2026, 23:51:26 | Bash | List every past command that reached a Preview address, with times

long replies that mention Preview:
   29/12/2026, 22:48:33 | # Early hosting test: plan  Nothing has been created, pushed or deployed. I checked the Vercel points below in its official documentation today.  **The main ide
   29/12/2026, 22:55:26 | # Step A report  **Step A is done: the endpoint found Reliance Industries Limited from your computer.** This doesn't yet show that it works from Vercel, which i
   30/12/2026, 11:17:20 | # Step C: register lookup readiness  **There is no register lookup in the app yet, only an approved design and a small test endpoint.** The design suits Vercel.
   30/12/2026, 11:36:33 | Steps 1 and 2 are done: the preview is running in Mumbai, and nobody can open it without logging in to Vercel.  | | | |---|---| | **Commit** | `451cfd7` (`451cf
   30/12/2026, 11:45:49 | The preview has been redeployed and is **Ready**. I haven't called the hosting-check endpoint.  **Preview URL:** https://cin-checker-git-hosting-test-first-byte
   30/12/2026, 12:34:25 | The register lookup is built and works on your computer, but it hasn't run on Vercel yet. Nothing is committed, pushed or deployed, and production is unchanged.
   30/12/2026, 18:16:36 | **The commit is complete, but I recommend three small wording corrections first (section 3).** It should contain 21 files. I tested a clean copy of the last com
   30/12/2026, 18:23:14 | The register lookup is committed locally on `hosting-test`. Nothing was pushed, merged or deployed.  ## Commit  - **Hash:** `f24b291` (`f24b29163462b50b400d77f9
   30/12/2026, 18:26:53 | Commit `f24b291` is pushed, and its Preview deployment is **Ready**. That means Vercel built and published it; the lookup itself hasn't been tested there yet.  
   30/12/2026, 21:45:59 | The Preview passed every scenario I could test there except one: with 25 numbers, only 10 got a register answer. data.gov.in refused the other 15 as "too many r
   30/12/2026, 22:19:57 | The change is ready for review and uncommitted: within one check, requests to data.gov.in now start about 2 per second. All tests pass, and none of them contact
   30/12/2026, 23:18:38 | Documentation written for: FileSure's reviewers and other readers of the public repository.  Both corrections are done and uncommitted. The full suite passes, `
   30/12/2026, 23:29:02 | **The current changes are ready to commit.** I found no defects in the pacing, its tests or its documentation, and this review changed no project files.  ## 1. 
   30/12/2026, 23:38:40 | **`hosting-test` is pushed: GitHub now has commit `a3d0a1a` on that branch, and `main` and Production are unchanged.**  **Before the push**, all four conditions
   30/12/2026, 23:45:53 | **Verdict: the register lookup is optional, because FileSure's brief never asks for it.** The live site meets every mandatory requirement for CINs. One point is
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 1041 · Bash: Read the earlier Preview test report and the pacing report · 23:51:34</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > final/show-replies.mjs <<'EOF'
// Read only. Prints my replies sent at the given IST times.
import fs from "node:fs"; import readline from "node:readline"; const wanted = process.argv.slice(2);
const file = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl";
const ist = (t) => new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
  let r; try { r = JSON.parse(line); } catch { continue; } if (r.type !== "assistant" || r.isSidechain) continue;
  for (const b of r.message?.content ?? []) if (b.type === "text" && wanted.includes(ist(r.timestamp).slice(-8))) console.log(`\n######## ${ist(r.timestamp)}\n${b.text}`);
}
EOF
node final/show-replies.mjs 21:45:59 22:19:57
```

**description:** `Read the earlier Preview test report and the pacing report`

</details>

<details>
<summary>Tool call 1042 · Bash: Read the saved results of the earlier Preview test · 23:51:35</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; node -e '
const fs=require("fs"); for (const f of ["preview-page.json","preview-api.json"]) { const j=JSON.parse(fs.readFileSync("preview/results/"+f,"utf8")); console.log("== "+f); console.log(JSON.stringify(j,null,1).slice(0,5200)); }'
```

**description:** `Read the saved results of the earlier Preview test`

</details>

<details>
<summary>Tool call 1043 · Bash: Check what the earlier 25-number scenario does, in case it is reused · 23:51:37</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; grep -nE "lookup|25|limit|real" preview/page-tests.mjs | cut -c1-260 | head -60; echo; sed -n 1,60p preview/common.mjs | cut -c1-300
```

**description:** `Check what the earlier 25-number scenario does, in case it is reused`

</details>

<details>
<summary>Output of tool call 1041 · 23:51:38</summary>

````text
######## 30/12/2026, 21:45:59
The Preview passed every scenario I could test there except one: with 25 numbers, only 10 got a register answer. data.gov.in refused the other 15 as "too many requests" (HTTP 429). Our code handled the refusal as the requirements say, but visitors with longer lists will notice it.

Nothing changed in the project, Git, Vercel's settings or Production.

## Results
"Real" means the request reached the deployed backend.

| Scenario | Method | Expected | Observed | Status |
|---|---|---|---|---|
| **A.** Company, LLP and Chhattisgarh company not in the register | Preview, real | "Not in the register copy", with no claim that it doesn't exist; decoded details stay | As expected for all three | PASS |
| **B.** Same CIN three times on the page | Preview, real | Three results, one lookup | One request, even after three quick clicks | PASS |
| **B.** Same LLPIN three times, sent directly to the backend | Preview, real | One shared result | One result | PASS |
| **C.** 30 different numbers pasted | Preview, real | First 25 sent, other 5 "lookup limit reached" | As expected | PASS |
| **C.** All 25 looked up | Preview, real | 25 is low enough to avoid a block ([requirements.md:212](docs/requirements.md#L212)) | 10 answered, 15 refused | **FAIL** |
| **C.** Exactly 50 entries; exactly 2,000 bytes | Preview, real, no lookups | Accepted | 200 for both | PASS |
| **C.** 26 valid numbers, 51 entries, 2,001 bytes, 100,000 bytes | Preview, real, no lookups | 400, 400, 413, 413 | As expected | PASS |
| **C.** Not JSON, broken JSON, empty list, GET | Preview, real, no lookups | 415, 400, 400, 405 | As expected | PASS |
| **D.** data.gov.in refuses more requests | Preview, real, unplanned | Stop, keep earlier answers, explain | As expected | PASS |
| **D.** Timeouts, server errors and lost connections at data.gov.in | Preview | One retry, then "unavailable"; stop after 30 seconds | No safe way to cause these there | NOT TESTED |
| **D.** The same failures | Local, pretend register | Same as above | All 8 failure cases correct; 25 hanging lookups stopped at 30.0 seconds | PASS (local only) |
| **D.** Page gets an error, no reply or a late reply | Preview page, replies simulated in the browser | Approved messages; format results stay | As expected; it stopped waiting after 34.9 seconds | PASS (simulated) |
| **E.** Duplicate requests | Preview, real | None | 16 test requests, 16 function runs | PASS |
| **E.** Limit on requests per visitor | Read the settings | A firewall rule before Production | No rule exists | NOT TESTED |

The automated tests also pass locally: 409 passed and 1 skipped, as before.

## The failed test
- **What happened:** the backend sent roughly 12 requests in 1.4 seconds before it was refused. I worked that out from the code, because the logs don't count them.
- **What visitors see:** all format results stay correct. Lines 11 to 25 say the register is receiving too many requests and to try again in a few minutes.
- **Why it's new:** the largest earlier real run I can find through this backend had 6 numbers. In our research, 60 lookups in 69 seconds were not refused.
- **Still unknown:** whether data.gov.in counts speed, our key or the server's address, and how long a refusal lasts. I didn't repeat the test.

## Logs and secrets
- **Function runs:** 17, all in Mumbai with no crashes. They are my 16 requests plus one check of `/api/lookup.js`.
- **Statuses:** 200 (7), 400 (4), 405 (2), 413 (3) and 415 (1), all as planned.
- **Duration:** 6–33 ms without a lookup, and 0.8–1.4 seconds with lookups.
- **Messages:** only one, `Register lookup: 15 of 25 unavailable (rate_limited: 15)`.
- **Secrets:** no API key, login token or submitted number appears in these logs. I can't see the dashboard's Network details from the command line.

## Who enforces which limit
- **Our code:** 2,000 bytes, 50 entries and 25 different numbers per request; 3 lookups at once; 30 seconds in total; stopping when refused.
- **`vercel.json`:** 40 seconds per run, and the Mumbai region.
- **Nobody yet:** how many requests one visitor can send. This needs a Vercel firewall rule, and the free plan allows one.

The rule should cover every address that starts with `/api/lookup`, because `/api/lookup.js` also reaches the function.

## Temporary endpoint
- **Why it exists:** [api/hosting-check.js](api/hosting-check.js) was made to prove that Mumbai can reach data.gov.in.
- **Still needed?** No, `/api/lookup` has now shown that itself.
- **Remove before Production?** Yes, together with its entry in [vercel.json](vercel.json), because Vercel reports an error for an entry without a file.
- **What depends on it:** no tests; the full suite passes on a copy without it. It is mentioned in [README.md:148](README.md#L148), [README.md:172](README.md#L172), [CLAUDE.md:54](CLAUDE.md#L54) and [architecture.md:67](docs/architecture.md#L67).

## Before Production
**Blockers for the lookup:**
1. Add the firewall rule.
2. Add the API key to the Production settings, then redeploy.
3. Remove the temporary endpoint.

**Recommended fixes:**
1. **Slow the lookups to about 2 per second.** A list of 25 would take about 13 seconds instead of 1.5, and format results would still appear at once. I expect this to help but can't promise it, so it needs one more Preview run. Several visitors at once could still be refused.
2. **Update the documents.** [README.md:53](README.md#L53), [README.md:172](README.md#L172), [CLAUDE.md:55](CLAUDE.md#L55), [architecture.md:299](docs/architecture.md#L299) and [architecture.md:308](docs/architecture.md#L308) still say the lookup hasn't run on Vercel.

## Git
Branch `hosting-test`, commit `f24b291`. Nothing is staged or modified, and `main` is still `be87d0a`.

```
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

## Your decision
Shall I prepare the slower lookups as a small, uncommitted change for you to review? I recommend it, because anyone who pastes more than about 10 valid numbers may hit this limit. If time gets short, the current version is still safe to use, because it tells visitors what happened.

######## 30/12/2026, 22:19:57
The change is ready for review and uncommitted: within one check, requests to data.gov.in now start about 2 per second. All tests pass, and none of them contacted data.gov.in. Whether this pace is slow enough for data.gov.in is still unknown until we do one real Preview run.

## 1. Approach and why it is safe
Before each request, the code books the next free start time, 500 ms after the previous one, and waits for it. The wait is in `tryOnce()`, which every request goes through, so retries are spaced too.

- **No shared start times:** booking a time happens in one step, so two requests can't get the same one.
- **List order:** numbers are looked up from the top, so if the register refuses midway, the first ones already have answers.
- **After a refusal:** nothing more is sent, earlier answers stay, and the remaining numbers don't wait. The reply can come up to about 1 second later than before.
- **Unchanged:** the limit of 3 at once, the 8-second timeout, the single retry, the 30-second deadline and how the key is handled. Nothing was added to the project's dependencies.

## 2. Files and complete diff
Three files changed. The only application code is in [src/register.js](src/register.js).

```diff
diff --git a/src/register.js b/src/register.js
--- a/src/register.js
+++ b/src/register.js
@@ -9,6 +9,7 @@ const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82
 
 export const LIMITS = {
   atOnce: 3, // API-3
+  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
   attemptMs: 8_000, // API-4
   retryDelayMs: 1_000, // API-5
   totalMs: 30_000, // API-7
@@ -31,7 +32,7 @@ const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
 // today is a date such as "2026-12-30".
 export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
   // Shared by every lookup in this submission.
-  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
+  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
   const results = [];
   let next = 0;
 
@@ -62,8 +63,24 @@ async function lookUpOne(identifier, run) {
   return tryOnce(identifier, run);
 }
 
+// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
+// order in which they are asked for. Running only 3 at once is not enough: when answers are quick,
+// about 8 requests start each second, and data.gov.in has refused such a burst (HTTP 429).
+// This spreads out one submission only. It cannot see the requests of other visitors.
+async function waitForTurn(run) {
+  const startsAt = Math.max(Date.now(), run.nextStartAt);
+  run.nextStartAt = startsAt + run.limits.startGapMs;
+
+  // After a refusal, or at the total limit, nothing more is sent. So there is nothing to wait for.
+  const waitUntil = Math.min(startsAt, run.endsAt);
+  while (Date.now() < waitUntil && !run.rateLimited) {
+    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again
+  }
+}
+
 async function tryOnce(identifier, run) {
   if (!run.apiKey) return unavailable("key_missing");
+  await waitForTurn(run); // the retry waits for its turn too
   if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
   const timeLeft = run.endsAt - Date.now();
   if (timeLeft <= 0) return unavailable("out_of_time");
diff --git a/tests/lookup-api.test.js b/tests/lookup-api.test.js
--- a/tests/lookup-api.test.js
+++ b/tests/lookup-api.test.js
@@ -5,6 +5,7 @@ import { afterEach, beforeEach, describe, test } from "node:test";
 import assert from "node:assert/strict";
 import { createServer } from "node:http";
 import * as backend from "../api/lookup.js";
+import { LIMITS } from "../src/register.js";
 
 const CIN = "L17110MH1973PLC019786";
 const LLPIN = "AAA-0565";
@@ -14,11 +15,13 @@ const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL202
 const realFetch = globalThis.fetch;
 const realKey = process.env.DATA_GOV_IN_API_KEY;
 const realError = console.error;
+const realGap = LIMITS.startGapMs;
 let requested;
 let logs;
 
 beforeEach(() => {
   process.env.DATA_GOV_IN_API_KEY = KEY;
+  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. One test uses the real gap
   logs = [];
   console.error = (...parts) => logs.push(parts.join(" "));
   fakeRegister((identifier) => found(identifier));
@@ -26,6 +29,7 @@ beforeEach(() => {
 afterEach(() => {
   globalThis.fetch = realFetch;
   console.error = realError;
+  LIMITS.startGapMs = realGap;
   if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
   else process.env.DATA_GOV_IN_API_KEY = realKey;
 });
@@ -84,6 +88,20 @@ describe("accepted requests", () => {
     assert.equal(requested.length, 25);
     assert.equal(most, 3);
   });
+
+  test("with the real limits, requests to the register start half a second apart", async () => {
+    LIMITS.startGapMs = realGap;
+    const began = performance.now();
+    const startTimes = [];
+    fakeRegister((identifier) => {
+      startTimes.push(performance.now() - began);
+      return found(identifier);
+    });
+    assert.equal((await send(cins(3))).status, 200);
+    assert.equal(startTimes.length, 3);
+    // 5 milliseconds are for the rounding of the clocks.
+    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
+  });
 });
 
 describe("refused requests never reach the register", () => {
diff --git a/tests/register.test.js b/tests/register.test.js
--- a/tests/register.test.js
+++ b/tests/register.test.js
@@ -4,13 +4,14 @@
 
 import { afterEach, beforeEach, describe, test } from "node:test";
 import assert from "node:assert/strict";
-import { lookUpAll, todayInIndia } from "../src/register.js";
+import { LIMITS, lookUpAll, todayInIndia } from "../src/register.js";
+import { MAX_LOOKUPS } from "../public/js/list.js";
 
 const CIN = "L17110MH1973PLC019786";
 const LLPIN = "AAA-0565";
 const KEY = "MADE-UP-KEY-123";
 const TODAY = "2026-12-30";
-const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
+const FAST = { atOnce: 3, startGapMs: 0, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
 
 const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
 
@@ -290,7 +291,7 @@ describe("several lookups", () => {
   test("T36: when every request hangs, everything still stops at the total limit", async () => {
     fakeRegister((identifier, attempt, options) => hang(options));
     const startedAt = performance.now();
-    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
+    const results = await lookUp(cins(25), { atOnce: 3, startGapMs: 0, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
     const took = performance.now() - startedAt;
     assert.ok(took < 600, `took ${took} ms`);
     assert.equal(results.length, 25);
@@ -306,6 +307,78 @@ describe("several lookups", () => {
   });
 });
 
+describe("requests are spread out, because data.gov.in refuses a burst", () => {
+  let startTimes; // for each request, in milliseconds since just before the lookups began
+
+  function timedRegister(answer) {
+    const began = performance.now();
+    startTimes = [];
+    fakeRegister((...request) => {
+      startTimes.push(performance.now() - began);
+      return answer(...request);
+    });
+  }
+
+  // A busy computer can start a request late, but none may start early. So this checks the earliest
+  // time allowed for each one. The 5 milliseconds are for the rounding of the clocks.
+  function assertSpreadOut(gap) {
+    startTimes.forEach((time, index) => assert.ok(time >= index * gap - 5, `request ${index + 1} started after ${time} ms`));
+  }
+
+  test("quick answers do not make requests start sooner", async () => {
+    timedRegister((identifier) => found(identifier));
+    const list = cins(8);
+    const results = await lookUp(list, { ...FAST, startGapMs: 50 });
+    assertSpreadOut(50);
+    assert.deepEqual(requested, list); // in the order of the list
+    assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
+  });
+
+  test("a retry waits for its turn too", async () => {
+    timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
+    const results = await lookUp(cins(4), { ...FAST, startGapMs: 50 });
+    assert.equal(requested.length, 8); // two for each number
+    assertSpreadOut(50);
+    assert.ok(results.every(({ outcome }) => outcome === "found"));
+  });
+
+  test("T38: slow answers still never overlap more than 3 at a time", async () => {
+    let running = 0;
+    let most = 0;
+    timedRegister(async (identifier) => {
+      most = Math.max(most, ++running);
+      await new Promise((done) => setTimeout(done, 150));
+      running--;
+      return found(identifier);
+    });
+    await lookUp(cins(9), { ...FAST, startGapMs: 10, attemptMs: 1_000 });
+    assert.equal(most, 3);
+    assertSpreadOut(10);
+  });
+
+  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => {
+    timedRegister((identifier) => (requested.length === 3 ? json({}, 429) : found(identifier)));
+    const startedAt = performance.now();
+    const results = await lookUp(cins(25), { ...FAST, startGapMs: 100 });
+    assert.equal(requested.length, 3);
+    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", "found", ...Array(23).fill("rate_limited")]);
+    assert.ok(performance.now() - startedAt < 1_500); // 22 more turns would take another 2.2 seconds
+  });
+
+  test("API-7: waiting for a turn never lasts longer than the total limit", async () => {
+    timedRegister((identifier) => found(identifier));
+    const startedAt = performance.now();
+    const results = await lookUp(cins(5), { ...FAST, startGapMs: 2_000, totalMs: 100 });
+    assert.ok(performance.now() - startedAt < 1_000);
+    assert.equal(requested.length, 1);
+    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
+  });
+
+  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
+    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
+  });
+});
+
 test("T40: the key and the address never appear in results, even when an error contains them", async () => {
   globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
   assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
```

## 3. Test results
**Full suite:** 417 tests, 416 passed and 1 skipped (Windows doesn't allow a file link, as before). Seven tests are new. The result is the same on a clean copy of the commit plus these three files.

**Existing tests:** no check was changed or removed.
- I first ran them unchanged against the new code, and only one failed. It needs 3 lookups to overlap, which its 2 ms pretend answers can't do when requests start 500 ms apart.
- The older tests now run with the gap switched off, which also keeps the suite at 4 seconds instead of 74. New tests cover the gap.

**Extra checks with temporary scripts, not in the project:**
- **Random situations:** 6,000 runs of the real code on a simulated clock, with slow, hanging, failing and refused requests. None broke the spacing, the limit of 3, the 30 seconds, the retry rule or the refusal rule.
- **Deliberate faults:** I broke the code in 11 ways, and the tests caught every one.
- **Real Chrome with a pretend register:** all 42 page checks passed. A list of 25 took 12.2 seconds, with starts 500 ms apart, give or take 14 ms.

## 4. Deadline and concurrency
These are simulated times, with each answer taking 0.30 to 0.45 seconds:

| Numbers | Before | After |
|---|---|---|
| 1 | 0.4 s | 0.4 s |
| 2 | 0.4 s | 0.9 s |
| 5 | 0.8 s | 2.4 s |
| 10 | 1.4 s | 4.9 s |
| 25 | 3.3 s | 12.4 s |

- **While visitors wait:** all format results appear at once, and the page says "Checking the register for 25 entries…".
- **If every number needs its retry:** 25 numbers take 25.2 seconds, still within the 30.
- **If requests hang:** up to 6 hanging requests out of 25 still fit almost every time. From 7 on, more numbers run out of time than before: with 8, about 1.8 go unanswered instead of 0.7.
- **3 at once still fits:** usually only one request runs at a time now. The other two places matter when requests hang, because the rest can continue.

## 5. Per request, not global
**The pacing covers one lookup request only. It cannot guarantee an overall limit.** Each request to our backend keeps its own schedule, and separate Vercel function runs don't share one. Two visitors at once can cause about 4 starts per second, and five can cause about 10, all with the same API key.

A true overall limit would need shared storage, which means an external service. The planned firewall rule limits each visitor, not the total.

## 6. Git status
Branch `hosting-test`, commit `f24b291`. Nothing is staged, and `main` is still `be87d0a`.

```
## hosting-test
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

## For your review
If you commit this, [requirements.md:365](docs/requirements.md#L365) becomes out of date. It expects about 5 seconds for 25 numbers, and the pacing rule itself isn't in the documents yet.

If you approve the change, I suggest committing it, pushing only `hosting-test`, and doing one Preview run with 25 numbers. I'll wait for your review.
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

<details>
<summary>Output of tool call 1042 · 23:51:41</summary>

```text
== preview-page.json
{
 "notes": [
  {
   "name": "three quick clicks sent one request, with one number",
   "ok": true
  },
  {
   "name": "three results, with the original line numbers and text",
   "ok": true
  },
  {
   "name": "two of them say Same as line 1",
   "ok": true
  },
  {
   "name": "all three share one answer",
   "ok": true
  },
  {
   "name": "the answer is Reliance, on all three",
   "ok": true
  },
  {
   "name": "pressing Check again sends nothing",
   "ok": true
  },
  {
   "name": "changed text with the same number sends nothing, and shows the answer",
   "ok": true
  },
  {
   "name": "the format results are on the page while the register is still being asked",
   "ok": true
  },
  {
   "name": "one request, with exactly the first 25 different numbers, in order",
   "ok": true
  },
  {
   "name": "lines 26 to 30, and the repeat of line 26, say that the limit was reached",
   "ok": true
  },
  {
   "name": "they are still valid, with their decoded details",
   "ok": true
  },
  {
   "name": "line 31 repeats line 1 and shares its answer",
   "ok": true
  },
  {
   "name": "line 33 is invalid, with the reason and no lookup",
   "ok": true
  },
  {
   "name": "all 25 were answered: found or not found",
   "ok": false,
   "observed": {
    "found": 5,
    "not_found": 5,
    "unavailable": 15
   }
  },
  {
   "name": "T23 Reliance: Listed, Maharashtra, 1973, class Public",
   "ok": true
  },
  {
   "name": "T24 Terra Nova: LLP, Haryana, 2010, listing not applicable, nothing missing",
   "ok": true
  },
  {
   "name": "T28 the register's year comes first, with a note about the CIN's",
   "ok": true
  },
  {
   "name": "T29 an impossible date in the register: explained, with a warning",
   "ok": true
  },
  {
   "name": "a future year gives a warning, and the number stays valid",
   "ok": true
  },
  {
   "name": "their answers were remembered: no new request",
   "ok": true
  },
  {
   "name": "all three are not found, and still say Valid format",
   "ok": true
  },
  {
   "name": "each one has the approved message",
   "ok": true
  },
  {
   "name": "T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited",
   "ok": true
  },
  {
   "name": "T26 an LLPIN has nothing to decode: name, status, state and year are Not available",
   "ok": true
  },
  {
   "name": "T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained",
   "ok": true
  },
  {
   "name": "nothing on the page claims that a company or LLP does not exist, or that the data is live",
   "ok": true
  },
  {
   "name": "connection lost: unavailable, with the approved message",
   "ok": true
  },
  {
   "name": "the format results stay: Delhi, 2020 for the company",
   "ok": true
  },
  {
   "name": "pressing Check again tries the failed numbers once more",
   "ok": true
  },
  {
   "name": "rate limited: the approved message",
   "ok": true
  },
  {
   "name": "record too large: the approved message, which does not suggest waiting",
   "ok": true
  },
  {
   "name": "Vercel's own time-out page (504): unavailable, without technical details",
   "ok": true
  },
  {
   "name": "the page says that it is checking, and the button is off",
   "ok": true
  },
  {
   "name": "after 33.5 seconds it still waits",
   "ok": true
  },
  {
   "name": "after about 35 seconds it stops waiting (34.9), and the button is back",
   "ok": true
  },
  {
   "name": "trying again sends nothing, because the first request is still open",
   "ok": true
  },
  {
   "name": "the late answer is still shown",
   "ok": true
  },
  {
   "name": "none of these reached the backend",
   "ok": true
  },
  {
   "name": "two real requests in all, with 1 and 25 numbers",
   "ok": true
  },
  {
   "name": "both real replies: 200, one result for each number, under 30,000 bytes, nothing private",
   "ok": true
  },
  {
   "name": "the page asked no other site",
   "ok": true
  },
  {
   "name": "no errors in the page's console",
   "ok": true
  }
 ],
 "sent": [
  {
   "mode": "real",
   "identifiers": [
    "L17110MH1973PLC019786"
   ],
   "at": 1798646828027
  },
  {
   "mode": "real",
   "identifiers": [
    "L17110MH1973PLC019786",
    "AAA-0565",
    "U99999MH2020PTC999999",
    "ZZZ-9999",
    "L27106CT1999PLC013756",
    "U14107ML2006PTC008239",
    "U99999DL9999PLC905030",
    "U74999DL2099PTC123456",
    "AAA-0072",
    "U99999MH2020PTC999950",
    "U99999MH2020PTC999951",
    "U99999MH2020PTC999952",
    "U99999MH2020PTC999953",
    "U99999MH2020PTC999954",
    "U99999MH2020PTC999955",
    "U99999MH2020PTC999956",
    "U99999MH2020PTC999957",
    "U99999MH2020PTC999958",
    "U99999MH2020PTC999959",
    "U99999MH2020PTC999960",
    "U99999MH2020PTC999961",
    "U99999MH2020PTC999962",
    "U99999MH2020PTC999963",
    "U99999MH2020PTC999964",
    "U99999MH2020PTC999965"
   ],
   "at": 1798646832332
  },
  {
   "mode": "fail",
   "identifiers": [
    "U74999DL2020PTC000001",
    "AAA-0565"
   ]
  },
  {
   "mode": "rate_limited",
   "identifiers": [
    "U74999DL2020PTC000001",
    "AAA-0565"
   ]
  },
  {
   "mode": "record_too_large",
   "identifiers": [
    "U74999DL2020PTC000001",
    "AAA-0565"
   ]
  },
  {
   "mode": "504",
  
== preview-api.json
[
 {
  "name": "C1. 26 different valid numbers",
  "sentBytes": 641,
  "status": 400,
  "ms": 90,
  "replyBytes": 55,
  "id": "bom1::bom1::tc5bx-1798646792484-c7423e370cbf",
  "at": "2026-12-30T16:06:34.384Z",
  "lookups": 0,
  "reply": "{\"error\":\"Send between 1 and 25 valid CINs or LLPINs.\"}",
  "problems": []
 },
 {
  "name": "C2. 51 entries",
  "sentBytes": 228,
  "status": 400,
  "ms": 50,
  "replyBytes": 46,
  "id": "bom1::bom1::gflbv-1798646792833-7c917b1c04a5",
  "at": "2026-12-30T16:06:34.696Z",
  "lookups": 0,
  "reply": "{\"error\":\"Send at most 50 entries at a time.\"}",
  "problems": []
 },
 {
  "name": "C3. 2,001 bytes",
  "sentBytes": 2001,
  "status": 413,
  "ms": 69,
  "replyBytes": 64,
  "id": "bom1::bom1::d6pmc-1798646793147-f3f643e7950e",
  "at": "2026-12-30T16:06:35.029Z",
  "lookups": 0,
  "reply": "{\"error\":\"This request is too large. The limit is 2,000 bytes.\"}",
  "problems": []
 },
 {
  "name": "C4. exactly 2,000 bytes",
  "sentBytes": 2000,
  "status": 200,
  "ms": 70,
  "replyBytes": 308,
  "id": "bom1::bom1::z2lvt-1798646793481-fbf087ac7b5f",
  "at": "2026-12-30T16:06:35.377Z",
  "lookups": 0,
  "reply": "{\"results\":[{\"identifier\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx…\",\"position\":1,\"outcome\":\"invalid\",\"reason\":null,\"record\":null,\"errors\":[{\"code\":\"TOO_LONG\",\"message\":\"This line has 1,980 characters, which is too long for a CIN or LLPIN.\"}]}]}",
  "problems": []
 },
 {
  "name": "C5. exactly 50 entries, all with a missing hyphen",
  "sentBytes": 517,
  "status": 200,
  "ms": 62,
  "replyBytes": 9004,
  "id": "bom1::bom1::zmvgs-1798646793816-273587d8bdb9",
  "at": "2026-12-30T16:06:35.690Z",
  "lookups": 0,
  "reply": "{\"results\":[{\"identifier\":\"AAA0565\",\"position\":1,\"outcome\":\"invalid\",\"reason\":null,\"record\":null,\"errors\":[{\"code\":\"LLPIN_HYPHEN\",\"message\":\"The hyphen is missing. Did you mean AAA-0565?\"}]},{\"identifier\":\"AAA0565\",\"position\":2,\"outcome\":\"invalid\",\"reason\":null,\"record\":null,\"errors\":[{\"code\":\"LLPIN…",
  "problems": []
 },
 {
  "name": "C6. 50 entries with 7 mistakes each: size of the reply",
  "sentBytes": 1217,
  "status": 200,
  "ms": 67,
  "replyBytes": 17360,
  "id": "bom1::bom1::8kl92-1798646794129-3e8ab82b4adc",
  "at": "2026-12-30T16:06:36.010Z",
  "lookups": 0,
  "reply": "{\"results\":[{\"identifier\":\"X1711OM1 9A3P1C01978A\",\"position\":1,\"outcome\":\"invalid\",\"reason\":null,\"record\":null,\"errors\":[{\"code\":\"CIN_CHARACTERS\",\"message\":\"A CIN has only letters and digits. Found a space at position 9.\"},{\"code\":\"CIN_LISTING\",\"message\":\"Position 1 must be L (listed) or U (unlisted…",
  "problems": []
 },
 {
  "name": "C7. 100,000 bytes",
  "sentBytes": 100000,
  "status": 413,
  "ms": 102,
  "replyBytes": 64,
  "id": "bom1::bom1::scdjb-1798646794464-f1b49dc7c86e",
  "at": "2026-12-30T16:06:36.377Z",
  "lookups": 0,
  "reply": "{\"error\":\"This request is too large. The limit is 2,000 bytes.\"}",
  "problems": []
 },
 {
  "name": "C8. 2,001 bytes, but only about 720 characters",
  "sentBytes": 2001,
  "status": 413,
  "ms": 59,
  "replyBytes": 64,
  "id": "bom1::bom1::sg97v-1798646794827-9d2fb3724ea0",
  "at": "2026-12-30T16:06:36.700Z",
  "lookups": 0,
  "reply": "{\"error\":\"This request is too large. The limit is 2,000 bytes.\"}",
  "problems": []
 },
 {
  "name": "C9. not sent as JSON",
  "sentBytes": 28,
  "status": 415,
  "ms": 56,
  "replyBytes": 37,
  "id": "bom1::bom1::z2lvt-1798646795147-79aa80ac4756",
  "at": "2026-12-30T16:06:37.017Z",
  "lookups": 0,
  "reply": "{\"error\":\"Send the request as JSON.\"}",
  "problems": []
 },
 {
  "name": "C10. broken JSON",
  "sentBytes": 16,
  "status": 400,
  "ms": 53,
  "replyBytes": 55,
  "id": "bom1::bom1::p4kv2-1798646795467-aef9ab2b865b",
  "at": "2026-12-30T16:06:37.334Z",
  "lookups": 0,
  "reply": "{\"error\":\"Send between 1 and 25 valid CINs or LLPINs.\"}",
  "problems": []
 },
 {
  "name": "C11. an empty list",
  "sentBytes": 18,
  "status": 400,
  "ms": 53,
  "replyBytes": 55,
  "id": "bom1::bom1::rb4r8-1798646795776-dba2795f8aaa",
  "at": "2026-12-30T16:06:37.644Z",
  "lookups": 0,
  "reply": "{\"error\":\"Send between 1 and 25 valid CINs or LLPINs.\"}",
  "problems": []
 },
 {
  "name": "C12. GET instead of POST",
  "sentBytes": 0,
  "status": 405,
  "ms": 50,
  "replyBytes": 0,
  "id": "bom1::bom1::8bx5n-1798646796091-d666b15cb178",
  "at": "2026-12-30T16:06:37.956Z",
  "lookups": 0,
  "reply": "",
  "problems": []
 },
 {
  "name": "C13. five different bad entries",
  "sentBytes": 51,
  "status": 200,
  "ms": 50,
  "replyBytes": 969,
  "id": "bom1::bom1::d6pmc-1798646796396-ac7a14011993",
  "at": "2026-12-30T16:06:38.260Z",
  "lookups": 0,
  "reply": "{\"results\":[{\"identifier\":\"AAA0565\",\"position\":1,\"outcome\":\"invalid\",\"reason\":null,\"record\":null,\"errors\":[{\"code\":\"LLPIN_HYPHEN\",\"message\":\"The hyphen is missing. Did you mean AAA-0565?\"}]},{\"identifier\":5,\"position\":2,\"outcome\":\"invalid\",\"reason\":null,\"record\":null,\"errors\":[{\"code\":\"NOT_TEXT\",\"me…",
  "problems": []
 },
 {
  "name":
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 1043 · 23:51:41</summary>

```text
1:// Uses the page in real Chrome, as a visitor would. At most 26 real lookups: 1 for repeats and 25 for the limit.
22:const lookupTable = doc.slice(doc.indexOf("### Lookup messages"), doc.indexOf("### Page behaviour"));
23:const wording = (state) => { const row = lookupTable.split("\n").find((line) => line.startsWith(`| ${state} | `)); if (!row) throw new Error(`no wording for ${state}`); return row.slice(`| ${state} | `.length, -2).replaceAll("**", ""); };
24:const SAYS = { notFound: wording("Not found"), unavailable: wording("Register unavailable"), rateLimited: wording("Register unavailable: rate limited"),
40:async function stop(code) { save("page", { notes, sent, replies, realLookups, blocked }); try { await send("Browser.close"); } catch { /* already closed */ } socket.close(); chrome.kill(); await wait(800); try { fs.rmSync(profile, { recursive: true, force: 
45:let mode = "real", realLookups = 0, held = null;
52:  if (url.pathname === "/api/lookup") {
56:    if (mode === "rate_limited" || mode === "record_too_large") return void await fulfil(requestId, 200, simulated(identifiers, { reason: mode }));
59:    realLookups += identifiers.length;
60:    if (realLookups > MAX_REAL_LOOKUPS) { say("STOPPED: this would be more real lookups than planned"); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return void await stop(4); }
65:const lookupsOnTheWay = new Map();
66:listeners["Network.responseReceived"] = ({ requestId, response }) => { if (new URL(response.url).pathname === "/api/lookup" && mode === "real") lookupsOnTheWay.set(requestId, response); };
67:listeners["Network.loadingFinished"] = async ({ requestId }) => { const response = lookupsOnTheWay.get(requestId); if (!response) return; lookupsOnTheWay.delete(requestId);
69:  replies.push({ status: response.status, id: response.headers["x-vercel-id"] ?? null, ms: Date.now() - sent.findLast((s) => s.mode === "real").at, bytes: Buffer.byteLength(text), private: looksPrivate(text) || hasSecret(JSON.stringify(response.headers)), r
92:async function answered(limit = 45_000) { const started = Date.now(); let now; do { now = await see(); if (!now.off && now.button === "Check" && !/^Checking/.test(now.register)) return now; await wait(100); } while (Date.now() - started < limit); return now
101:  // ---------- B. The same number more than once: 1 real lookup ----------
117:  } else say(`   the register gave "${outcomeB[0]}", so pressing Check again was skipped: it would be a new lookup`);
120:  // ---------- C. 30 different numbers: 25 real lookups ----------
124:  const first25 = [...known, ...madeUp(50, 16)], extra = madeUp(70, 5), before = sent.length;
125:  await put([...first25, ...extra, "l17110mh1973plc019786", extra[0].toLowerCase(), "L17110MH1973PLC01978"].join("\n"));
131:  ok("one request, with exactly the first 25 different numbers, in order", requestC.length === 1 && same(requestC[0].identifiers, first25), requestC.map((s) => s.identifiers.length));
134:  ok("lines 26 to 30, and the repeat of line 26, say that the limit was reached", past.every((e) => e.register === "not_checked" && same(e.says, [SAYS.notChecked]) && e.about.Name.value === "Not checked" && e.about.Status.value === "Not checked"), past.map
135:  ok("they are still valid, with their decoded details", past.every((e) => e.status === "Valid format" && value(e, "Listing") === "Unlisted" && value(e, "State") === "Maharashtra" && value(e, "Year of incorporation") === "2020" && value(e, "Company type") 
137:  ok("line 33 is invalid, with the reason and no lookup", at(33).status === "Invalid format" && same(at(33).errors, ["A CIN has 21 characters. This one has 20."]) && at(33).register === null, at(33));
138:  const counts = {}; for (const e of now.entries.slice(0, 25)) counts[e.register] = (counts[e.register] ?? 0) + 1;
139:  ok("all 25 were answered: found or not found", (counts.found ?? 0) + (counts.not_found ?? 0) === 25, counts);
140:  say(`   the 25 answers: ${JSON.stringify(counts)}. The page says: ${now.summary} | ${now.register}`);
141:  await shot("C-limit");
143:  say("\n   The approved real examples (T23 to T29), which are among the 25:");
151:  // ---------- A. Not found: the same page, so no new lookup ----------
152:  say("\nA. Numbers that are not in the register (T25, T26, T27)");
159:  ok("T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited", same(["Company or LLP", "Listing", "State", "Year of incorporation", "Company type"].map((l) => value(company, l)), ["Company", "Unlisted", "Maharashtra", "2020", "Private 
161:  ok("T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained", value(chhattisgarh, "State") === "Chhattisgarh" && chhattisgarh.says.some((s) => /appears to have no Chhattisgarh companies/.test(s)), chhattisgarh.says);
163:  const claims = all.split(/(?<=[.!?])\s+/).filter((s) => /not exist|no such|fake|doesn.t exist|\blive\b|real-time|up to date/i.test(s) && !/does not mean/.test(s));
167:  // ---------- D. Failures, simulated inside the browser: 0 lookups ----------
170:  const two = ["U74999DL2020PTC000001", "AAA-0565"], realBefore = realLookups;
175:  let requests = sent.length; mode = "rate_limited"; await press(); now = await answered();
177:  ok("rate limited: the approved message", now.entries.every((e) => same(e.says, [SAYS.rateLimited])), now.entries.map((e) => e.says));
194:  ok("none of these reached the backend", realLookups === realBefore, realLookups - realBefore);
198:  ok("two real requests in all, with 1 and 25 numbers", same(sent.filter((s) => s.mode === "real").map((s) => s.identifiers.length), [1, 25]), sent.filter((s) => s.mode === "real").map((s) => s.identifiers.length));
199:  ok("both real replies: 200, one result for each number, under 30,000 bytes, nothing private", replies.length === 2 && replies.every((r) => r.status === 200 && r.bytes < 30_000 && !r.private) && same(replies.map((r) => r.results.length), [1, 25]), replies
202:  for (const r of replies) say(`   real reply: ${r.status}, ${r.results.length} result(s), ${r.ms} ms, ${r.bytes} bytes`);
204:say(`\n${passed} of ${passed + failed} passed. Real lookups: ${realLookups}`);

// Shared by the Preview tests. BASE is a local server (rehearsal) or the Preview (the real run).
// The sign-in token and the API key are only ever compared. say() removes them from anything it prints.
import fs from "node:fs";

export const BASE = process.env.BASE ?? "http://localhost:3999";
export const IS_PREVIEW = BASE.startsWith("https://");
const PREVIEW_HOST = "cin-checker-git-hosting-test-first-byte3.vercel.app";
if (IS_PREVIEW && new URL(BASE).host !== PREVIEW_HOST) throw new Error("only the Preview of hosting-test may be tested");

const TOKEN = IS_PREVIEW ? process.env.VERCEL_OIDC_TOKEN ?? "" : "";
if (IS_PREVIEW && !TOKEN) { console.log("no sign-in token was given, so nothing was sent"); process.exit(2); }
const KEY = /^\s*DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m.exec(fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8"))[1].trim();

const secrets = [KEY, KEY.slice(0, 16), KEY.slice(-16), encodeURIComponent(KEY), Buffer.from(KEY).toString("base64").slice(0, 24),
  TOKEN, ...TOKEN.split(".").slice(1)].filter((text) => text.length > 11);
export const hasSecret = (text) => secrets.some((secret) => text.toLowerCase().includes(secret.toLowerCase()));
export const looksPrivate = (text) => hasSecret(text) || /api-key|api\.data\.gov\.in|DATA_GOV|Registered_Office|Bearer |x-vercel-(protection|trusted|oidc)/i.test(text);
export function say(text = "") {
  let clean = String(text);
  for (const secret of secrets) clean = clean.replaceAll(secret, "[REMOVED]");
  console.log(clean);
}
// Only ever given to requests for BASE.
export const signIn = TOKEN ? { "x-vercel-trusted-oidc-idp-token": TOKEN } : {};
export const save = (name, data) => {
  const text = JSON.stringify(data, null, 1);
  if (hasSecret(text)) throw new Error("a secret would have been saved, so nothing was written");
  fs.writeFileSync(new URL(`./results/${IS_PREVIEW ? "preview" : "local"}-${name}.json`, import.meta.url), text);
};
fs.mkdirSync(new URL("./results/", import.meta.url), { recursive: true });

// Well-formed test numbers that we made up. U99999MH2020PTC999999 (T25) is known not to be in the register.
export const madeUp = (from, count) => Array.from({ length: count }, (_, i) => `U99999MH2020PTC9999${String(from + i).padStart(2, "0")}`);
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 23:52:06 IST

**No.** The only Preview test with 25 numbers ran at 21:37 on 30 December, before the pacing, and it failed. Ten numbers got an answer, and data.gov.in refused the other 15 as "too many requests". We added the pacing to fix that.

Since then, the pacing has only been tested on your computer with a pretend register. The paced version (`a3d0a1a`) has been on the Preview since 23:38, but nothing has been run there. So we don't know yet whether 2 requests per second is slow enough for data.gov.in.

**If you're still considering releasing the lookup, I recommend one Preview run first.** If you've decided to submit without it, you can skip this test. The run would be:

- **Numbers:** the same 25 as in the failed test, sent once through the Preview page.
- **Real requests:** 25 lookups to data.gov.in. The backend retries a failed lookup once, so there could be a few more.
- **Access:** your Vercel sign-in, because the Preview is private.

**How to read the result:**
- **Pass:** data.gov.in refuses none of the 25, and the list takes about 13 seconds. This only shows that one visitor at a time works; several at once could still be refused.
- **Fail:** it refuses any of them. I would then leave the lookup out and submit the current live version, because the brief doesn't require a lookup.

Shall I run it once, using your Vercel sign-in?

## User message 80 · 30 December 2026, 23:53:10 IST



<pasted_content id="54b1">
Run the one final controlled Preview test for the paced register lookup.

### Target
- Preview deployment for commit `a3d0a1a`.
- Use the existing Vercel Preview URL.
- Authenticate using my existing Vercel session if required.

### Test
1. Locate the exact same 25 identifiers used in the failed Preview test on 30 December at 21:37.
2. Verify that the Preview is running commit `a3d0a1a`.
3. Submit those 25 identifiers together, exactly once, through the Preview UI.
4. Do not manually send additional API requests.
5. Allow the application's existing retry logic to operate normally.

### Record
- Number of successful register lookups.
- Number of not-found results.
- Number of rate-limited results.
- Number of other unavailable results.
- Total time taken.
- Whether earlier successful results were preserved when failures occurred.
- Any browser or Vercel runtime errors.

### Evaluation
- **Pass:** All 25 lookups complete without upstream rate limiting, and the overall duration is approximately 13 seconds, allowing reasonable variation.
- **Fail:** Any lookup receives an upstream rate-limit response.
- If the result is mixed or another error occurs, report it accurately rather than calling it a pass.

### Strict restrictions
- Run this test only once.
- Do not repeat it, even if it fails.
- Do not modify source code, tests, documentation or configuration.
- Do not change Vercel environment variables or firewall settings.
- Do not commit, push, merge or deploy.
- Do not expose API keys, authentication tokens or private credentials.
- Keep `main` and Production untouched.

### Final report
Provide the test results, elapsed time, errors, and your recommendation on whether the lookup is safe to release to Production.

Stop after reporting. Do not make further changes.
</pasted_content id="54b1">


### Claude · 30 December 2026, 23:53:35 IST

You've approved one run, so I'll make sure it can't go wrong or happen twice. First I'll find the 25 numbers and the commands I used last time.

<details>
<summary>Tool call 1044 · Bash: Find the 25 numbers of the failed test and read the browser script used then · 23:53:38</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; date "+%d %b %Y %H:%M:%S"; node -e '
const j=JSON.parse(require("fs").readFileSync("preview/results/preview-page.json","utf8")); const real=j.sent.filter(s=>s.mode==="real");
for (const s of real) console.log(new Date(s.at).toLocaleString("en-GB",{timeZone:"Asia/Kolkata",hour12:false}), "|", s.identifiers.length, "numbers, all different:", new Set(s.identifiers).size===s.identifiers.length);
console.log(real[1].identifiers.join("\n"));
console.log(Object.keys(j)); for (const r of j.replies ?? []) console.log(JSON.stringify({status:r.status,ms:r.ms,bytes:r.bytes,outcomes:(r.results??[]).map(x=>x.reason??x.outcome)}));'; echo; echo "=== the whole browser test used last time"; cat preview/page-tests.mjs
```

**description:** `Find the 25 numbers of the failed test and read the browser script used then`

</details>

<details>
<summary>Tool call 1045 · Bash: Read the helpers and the exact commands used for the earlier Preview test · 23:53:42</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat preview/common.mjs | sed -n 28,80p; echo "=== fake register"; cat preview/fake-register.mjs; echo; echo "=== log scripts"; cat preview/match-logs.mjs preview/read-logs.mjs | cut -c1-600; cat > final/old-commands.mjs <<'EOF'
// Read only. Prints the commands I ran between 21:25 and 21:45 IST on 30 December.
import fs from "node:fs"; import readline from "node:readline";
const file = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl";
const from = Date.parse("2026-12-30T21:25:00+05:30"), to = Date.parse("2026-12-30T21:45:00+05:30");
for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) {
  let r; try { r = JSON.parse(line); } catch { continue; } const at = Date.parse(r.timestamp); if (r.type !== "assistant" || at < from || at > to) continue;
  for (const b of r.message?.content ?? []) if (b.type === "tool_use" && /vercel/i.test(JSON.stringify(b.input)) && b.name !== "Write") console.log(`\n## ${new Date(at).toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })} ${b.name}: ${b.input.description ?? ""}\n${(b.input.command ?? "").slice(0, 1800)}`);
}
EOF
echo; echo "=== commands used last time"; node final/old-commands.mjs
```

**description:** `Read the helpers and the exact commands used for the earlier Preview test`

</details>

<details>
<summary>Output of tool call 1044 · 23:54:01</summary>

```text
30 Dec 2026 23:54:00
30/12/2026, 21:37:08 | 1 numbers, all different: true
30/12/2026, 21:37:12 | 25 numbers, all different: true
L17110MH1973PLC019786
AAA-0565
U99999MH2020PTC999999
ZZZ-9999
L27106CT1999PLC013756
U14107ML2006PTC008239
U99999DL9999PLC905030
U74999DL2099PTC123456
AAA-0072
U99999MH2020PTC999950
U99999MH2020PTC999951
U99999MH2020PTC999952
U99999MH2020PTC999953
U99999MH2020PTC999954
U99999MH2020PTC999955
U99999MH2020PTC999956
U99999MH2020PTC999957
U99999MH2020PTC999958
U99999MH2020PTC999959
U99999MH2020PTC999960
U99999MH2020PTC999961
U99999MH2020PTC999962
U99999MH2020PTC999963
U99999MH2020PTC999964
U99999MH2020PTC999965
[ 'notes', 'sent', 'replies', 'realLookups', 'blocked' ]
{"status":200,"ms":1529,"bytes":247,"outcomes":["found"]}
{"status":200,"ms":1553,"bytes":3114,"outcomes":["found","found","not_found","not_found","not_found","found","found","not_found","found","not_found","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited","rate_limited"]}

=== the whole browser test used last time
// Uses the page in real Chrome, as a visitor would. At most 26 real lookups: 1 for repeats and 25 for the limit.
// Failures are simulated inside the browser: those requests are answered here and never reach the backend.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { BASE, hasSecret, looksPrivate, madeUp, save, say, signIn } from "./common.mjs";

const MAX_REAL_LOOKUPS = 26;
const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let passed = 0, failed = 0;
const notes = [];
function ok(name, condition, observed = "") {
  if (condition) passed++; else failed++;
  notes.push({ name, ok: Boolean(condition), ...(condition ? {} : { observed }) });
  say(`   ${condition ? "ok  " : "FAIL"} ${name}${condition ? "" : `  -> ${JSON.stringify(observed)?.slice(0, 700)}`}`);
}

// ---------- The approved wording, read from docs/requirements.md, section 10 ----------
const doc = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/requirements.md", "utf8").replace(/\r/g, "");
const lookupTable = doc.slice(doc.indexOf("### Lookup messages"), doc.indexOf("### Page behaviour"));
const wording = (state) => { const row = lookupTable.split("\n").find((line) => line.startsWith(`| ${state} | `)); if (!row) throw new Error(`no wording for ${state}`); return row.slice(`| ${state} | `.length, -2).replaceAll("**", ""); };
const SAYS = { notFound: wording("Not found"), unavailable: wording("Register unavailable"), rateLimited: wording("Register unavailable: rate limited"),
  tooLarge: wording("Register unavailable: record too large"), notChecked: wording("Register not checked"), missing: wording("Missing details"), wrongDate: wording("Register's date not usable: company") };

// ---------- Chrome ----------
const profile = here(`./chrome-${process.pid}`);
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const debugAddress = await new Promise((resolve, reject) => { let text = ""; chrome.stderr.on("data", (part) => { text += part; const found = text.match(/ws:\/\/\S+/); if (found) resolve(found[0]); }); setTimeout(() => reject(new Error("Chrome did not start")), 20_000); });
const target = (await (await fetch(`http://127.0.0.1:${new URL(debugAddress).port}/json`)).json()).find((t) => t.type === "page");
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => { socket.onopen = resolve; });
let lastId = 0; const waiting = new Map(), listeners = {};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++lastId; waiting.set(id, { resolve, reject, method }); socket.send(JSON.stringify({ id, method, params })); });
socket.onmessage = ({ data }) => { const message = JSON.parse(data);
  if (message.id) { const call = waiting.get(message.id); waiting.delete(message.id); if (message.error) call.reject(new Error(`${call.method}: ${message.error.message}`)); else call.resolve(message.result); return; }
  listeners[message.method]?.(message.params); };
async function stop(code) { save("page", { notes, sent, replies, realLookups, blocked }); try { await send("Browser.close"); } catch { /* already closed */ } socket.close(); chrome.kill(); await wait(800); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { say("the temporary Chrome profile could not be removed"); } process.exit(code); }

// ---------- Every request passes through here ----------
const origin = new URL(BASE).origin;
const sent = [], replies = [], blocked = [], messages = [];
let mode = "real", realLookups = 0, held = null;
const simulated = (identifiers, answer) => JSON.stringify({ results: identifiers.map((identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null, ...answer })) });
const record = { name: "SIMULATED NAME", status: "Active", listing: null, state: "Haryana", year: 2010, dateIsWrong: false, companyClass: null };
const fulfil = (requestId, code, body, type = "application/json") => send("Fetch.fulfillRequest", { requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: type }], body: Buffer.from(body).toString("base64") });
listeners["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const url = new URL(request.url);
  if (url.origin !== origin) { blocked.push(url.host || url.protocol); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return; }
  if (url.pathname === "/api/lookup") {
    const { identifiers } = JSON.parse(request.postData);
    sent.push({ mode, identifiers });
    if (mode === "fail") return void await send("Fetch.failRequest", { requestId, errorReason: "ConnectionFailed" });
    if (mode === "rate_limited" || mode === "record_too_large") return void await fulfil(requestId, 200, simulated(identifiers, { reason: mode }));
    if (mode === "504") return void await fulfil(requestId, 504, "An error occurred with your deployment\n\nFUNCTION_INVOCATION_TIMEOUT", "text/plain");
    if (mode === "hold") { held = { requestId, identifiers }; return; }
    realLookups += identifiers.length;
    if (realLookups > MAX_REAL_LOOKUPS) { say("STOPPED: this would be more real lookups than planned"); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return void await stop(4); }
    sent.at(-1).at = Date.now();
  }
  await send("Fetch.continueRequest", { requestId, headers: Object.entries({ ...request.headers, ...signIn }).map(([name, value]) => ({ name, value })) });
};
const lookupsOnTheWay = new Map();
listeners["Network.responseReceived"] = ({ requestId, response }) => { if (new URL(response.url).pathname === "/api/lookup" && mode === "real") lookupsOnTheWay.set(requestId, response); };
listeners["Network.loadingFinished"] = async ({ requestId }) => { const response = lookupsOnTheWay.get(requestId); if (!response) return; lookupsOnTheWay.delete(requestId);
  const { body, base64Encoded } = await send("Network.getResponseBody", { requestId }); const text = base64Encoded ? Buffer.from(body, "base64").toString() : body;
  replies.push({ status: response.status, id: response.headers["x-vercel-id"] ?? null, ms: Date.now() - sent.findLast((s) => s.mode === "real").at, bytes: Buffer.byteLength(text), private: looksPrivate(text) || hasSecret(JSON.stringify(response.headers)), results: JSON.parse(text).results }); };
listeners["Runtime.consoleAPICalled"] = ({ args }) => messages.push(args.map((a) => a.value ?? a.description).join(" "));
listeners["Runtime.exceptionThrown"] = ({ exceptionDetails }) => messages.push(`exception: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
let loaded; listeners["Page.loadEventFired"] = () => loaded?.();
for (const part of ["Page", "Runtime", "Network"]) await send(`${part}.enable`);
await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

// ---------- Using the page ----------
const evaluate = async (expression) => { const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text); return result.value; };
async function open(width = 1280, height = 900) { await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }); const done = new Promise((resolve) => { loaded = resolve; }); await send("Page.navigate", { url: `${BASE}/` }); await done; await wait(200); }
const see = () => evaluate(`(() => {
  const g = (id) => document.getElementById(id), b = g("check-button"), text = (e) => e ? e.textContent : null;
  const pairs = (list) => Object.fromEntries([...list].map((row) => [row.querySelector("dt").textContent, { value: row.querySelector("dd").firstChild.textContent, note: text(row.querySelector("small")) }]));
  return { shown: !g("results").hidden, heading: g("results-heading").textContent, summary: g("summary").textContent, register: g("register-summary").textContent, button: b.textContent, off: b.disabled,
    entries: [...g("result-list").children].map((li) => { const box = li.querySelector(".register"); return {
      line: text(li.querySelector(".result-line")), typed: text(li.querySelector(".result-text")), repeat: text(li.querySelector(".result-repeat")), status: li.querySelector(".result-status").lastChild.textContent,
      errors: [...li.querySelectorAll(".result-errors li")].map(text), warnings: [...li.querySelectorAll(".result-warnings li")].map(text),
      register: box ? box.className.split("register-")[1] : null, says: box ? [...box.children].filter((e) => e.tagName === "P" && !e.className).map(text) : [], about: box ? pairs(box.querySelectorAll("dl > div")) : {},
      details: pairs(li.querySelectorAll(":scope > dl > div")), sources: [...li.querySelectorAll(":scope > .result-source")].map(text) }; }) };
})()`);
async function put(text) { await evaluate(`(() => { const b = document.getElementById("identifiers"); b.focus(); b.select(); })()`); await send("Input.insertText", { text }); await wait(60); }
async function press(times = 1) { const [x, y] = await evaluate(`(() => { const e = document.getElementById("check-button"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  for (let i = 0; i < times; i++) for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await wait(150); }
async function answered(limit = 45_000) { const started = Date.now(); let now; do { now = await see(); if (!now.off && now.button === "Check" && !/^Checking/.test(now.register)) return now; await wait(100); } while (Date.now() - started < limit); return now; }
async function shot(name) { const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }); fs.writeFileSync(here(`./results/${name}.png`), Buffer.from(data, "base64")); }
const value = (entry, label) => entry.details[label]?.value ?? null;

try {
  await open();
  const title = await evaluate("document.title");
  if (title !== "CIN Checker: check company and LLP numbers") { say(`This is not our page, but "${title}". Stopped before any test.`); await stop(3); }

  // ---------- B. The same number more than once: 1 real lookup ----------
  say("B. The same number three times, one of them in lowercase, with a blank line between (T4)");
  await put("L17110MH1973PLC019786\n\n  l17110mh1973plc019786  \nL17110MH1973PLC019786");
  await press(3);
  let now = await answered();
  ok("three quick clicks sent one request, with one number", same(sent.map((s) => s.identifiers), [["L17110MH1973PLC019786"]]), sent);
  ok("three results, with the original line numbers and text", same(now.entries.map((e) => [e.line, e.typed]), [["Line 1", "L17110MH1973PLC019786"], ["Line 3", "l17110mh1973plc019786"], ["Line 4", "L17110MH1973PLC019786"]]), now.entries.map((e) => [e.line, e.typed]));
  ok("two of them say Same as line 1", same(now.entries.map((e) => e.repeat), [null, "Same as line 1", "Same as line 1"]), now.entries.map((e) => e.repeat));
  const outcomeB = now.entries.map((e) => e.register);
  ok("all three share one answer", new Set(outcomeB).size === 1, outcomeB);
  if (outcomeB[0] === "found") {
    ok("the answer is Reliance, on all three", now.entries.every((e) => e.about.Name.value === "RELIANCE INDUSTRIES LIMITED") && now.register === "Register: 3 found.", [now.register, now.entries.map((e) => e.about)]);
    await press(); now = await answered();
    ok("pressing Check again sends nothing", sent.length === 1, sent);
    await put("\nL17110MH1973PLC019786\n\nl17110mh1973plc019786"); await press(); now = await answered();
    ok("changed text with the same number sends nothing, and shows the answer", sent.length === 1 && now.entries.length === 2 && now.entries.every((e) => e.register === "found"), [sent.length, now.entries.map((e) => e.register)]);
  } else say(`   the register gave "${outcomeB[0]}", so pressing Check again was skipped: it would be a new lookup`);
  await shot("B-repeats");

  // ---------- C. 30 different numbers: 25 real lookups ----------
  say("\nC. 30 different valid numbers, two repeats and one mistake (T6, T72)");
  await open();
  const known = ["L17110MH1973PLC019786", "AAA-0565", "U99999MH2020PTC999999", "ZZZ-9999", "L27106CT1999PLC013756", "U14107ML2006PTC008239", "U99999DL9999PLC905030", "U74999DL2099PTC123456", "AAA-0072"];
  const first25 = [...known, ...madeUp(50, 16)], extra = madeUp(70, 5), before = sent.length;
  await put([...first25, ...extra, "l17110mh1973plc019786", extra[0].toLowerCase(), "L17110MH1973PLC01978"].join("\n"));
  await press();
  const early = await see();
  ok("the format results are on the page while the register is still being asked", early.shown && early.entries.length === 33 && early.off && early.button === "Checking…", [early.entries.length, early.button]);
  now = await answered();
  const requestC = sent.slice(before);
  ok("one request, with exactly the first 25 different numbers, in order", requestC.length === 1 && same(requestC[0].identifiers, first25), requestC.map((s) => s.identifiers.length));
  const at = (line) => now.entries[line - 1];
  const past = [26, 27, 28, 29, 30, 32].map(at);
  ok("lines 26 to 30, and the repeat of line 26, say that the limit was reached", past.every((e) => e.register === "not_checked" && same(e.says, [SAYS.notChecked]) && e.about.Name.value === "Not checked" && e.about.Status.value === "Not checked"), past.map((e) => [e.register, e.says]));
  ok("they are still valid, with their decoded details", past.every((e) => e.status === "Valid format" && value(e, "Listing") === "Unlisted" && value(e, "State") === "Maharashtra" && value(e, "Year of incorporation") === "2020" && value(e, "Company type") === "Private limited company"), past.map((e) => e.details));
  ok("line 31 repeats line 1 and shares its answer", at(31).repeat === "Same as line 1" && at(31).register === at(1).register, at(31));
  ok("line 33 is invalid, with the reason and no lookup", at(33).status === "Invalid format" && same(at(33).errors, ["A CIN has 21 characters. This one has 20."]) && at(33).register === null, at(33));
  const counts = {}; for (const e of now.entries.slice(0, 25)) counts[e.register] = (counts[e.register] ?? 0) + 1;
  ok("all 25 were answered: found or not found", (counts.found ?? 0) + (counts.not_found ?? 0) === 25, counts);
  say(`   the 25 answers: ${JSON.stringify(counts)}. The page says: ${now.summary} | ${now.register}`);
  await shot("C-limit");

  say("\n   The approved real examples (T23 to T29), which are among the 25:");
  ok("T23 Reliance: Listed, Maharashtra, 1973, class Public", at(1).register === "found" && at(1).about.Name.value === "RELIANCE INDUSTRIES LIMITED" && same(["Listing", "State", "Year of incorporation", "Class in the register"].map((l) => value(at(1), l)), ["Listed", "Maharashtra", "1973", "Public"]), at(1));
  ok("T24 Terra Nova: LLP, Haryana, 2010, listing not applicable, nothing missing", at(2).register === "found" && at(2).about.Name.value === "TERRA NOVA SUPPLY SERVICES LLP" && value(at(2), "State") === "Haryana" && value(at(2), "Year of incorporation") === "2010" && value(at(2), "Listing") === "Not applicable to LLPs" && at(2).says.length === 0, at(2));
  ok("T28 the register's year comes first, with a note about the CIN's", at(6).register === "found" && value(at(6), "Year of incorporation") === "2008" && at(6).details["Year of incorporation"].note === "The CIN indicates the year as 2006.", at(6));
  ok("T29 an impossible date in the register: explained, with a warning", at(7).register === "found" && at(7).says.includes(SAYS.missing) && value(at(7), "Year of incorporation") === "9999" && at(7).details["Year of incorporation"].note === SAYS.wrongDate && at(7).warnings.some((w) => w.includes("9999 is in the future")), at(7));
  ok("a future year gives a warning, and the number stays valid", at(8).status === "Valid format" && at(8).warnings.some((w) => w.includes("2099 is in the future")), at(8));
  say(`   T53, for information: AAA-0072 is "${at(9).register}", status "${at(9).about.Status?.value}", and says "${at(9).status}"`);

  // ---------- A. Not found: the same page, so no new lookup ----------
  say("\nA. Numbers that are not in the register (T25, T26, T27)");
  const beforeA = sent.length;
  await put(["U99999MH2020PTC999999", "ZZZ-9999", "L27106CT1999PLC013756"].join("\n")); await press(); now = await answered();
  ok("their answers were remembered: no new request", sent.length === beforeA, sent.slice(beforeA));
  const [company, llp, chhattisgarh] = now.entries;
  ok("all three are not found, and still say Valid format", now.entries.every((e) => e.register === "not_found" && e.status === "Valid format") && now.register === "Register: 3 not found.", [now.register, now.entries.map((e) => [e.register, e.status])]);
  ok("each one has the approved message", now.entries.every((e) => e.says[0] === SAYS.notFound), now.entries.map((e) => e.says));
  ok("T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited", same(["Company or LLP", "Listing", "State", "Year of incorporation", "Company type"].map((l) => value(company, l)), ["Company", "Unlisted", "Maharashtra", "2020", "Private limited company"]) && company.sources.some((s) => s.startsWith("Decoded from CIN: ")), [company.details, company.sources]);
  ok("T26 an LLPIN has nothing to decode: name, status, state and year are Not available", [llp.about.Name.value, llp.about.Status.value, value(llp, "State"), value(llp, "Year of incorporation")].every((v) => v === "Not available") && value(llp, "Listing") === "Not applicable to LLPs" && value(llp, "Company or LLP") === "LLP", llp);
  ok("T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained", value(chhattisgarh, "State") === "Chhattisgarh" && chhattisgarh.says.some((s) => /appears to have no Chhattisgarh companies/.test(s)), chhattisgarh.says);
  const all = await evaluate("document.body.innerText");
  const claims = all.split(/(?<=[.!?])\s+/).filter((s) => /not exist|no such|fake|doesn.t exist|\blive\b|real-time|up to date/i.test(s) && !/does not mean/.test(s));
  ok("nothing on the page claims that a company or LLP does not exist, or that the data is live", claims.length === 0, claims);
  await shot("A-not-found");

  // ---------- D. Failures, simulated inside the browser: 0 lookups ----------
  say("\nD. Failures. These replies are simulated in the browser and never reach the backend");
  await open();
  const two = ["U74999DL2020PTC000001", "AAA-0565"], realBefore = realLookups;
  const state = () => now.entries.map((e) => e.register);
  mode = "fail"; await put(two.join("\n")); await press(); now = await answered();
  ok("connection lost: unavailable, with the approved message", same(state(), ["unavailable", "unavailable"]) && now.entries.every((e) => same(e.says, [SAYS.unavailable])), now.entries.map((e) => e.says));
  ok("the format results stay: Delhi, 2020 for the company", value(now.entries[0], "State") === "Delhi" && value(now.entries[0], "Year of incorporation") === "2020" && now.entries.every((e) => e.status === "Valid format") && now.register === "Register: 2 unavailable. The format results above are not affected.", [now.register, now.entries[0].details]);
  let requests = sent.length; mode = "rate_limited"; await press(); now = await answered();
  ok("pressing Check again tries the failed numbers once more", sent.length === requests + 1 && same(sent.at(-1).identifiers, two), sent.slice(requests));
  ok("rate limited: the approved message", now.entries.every((e) => same(e.says, [SAYS.rateLimited])), now.entries.map((e) => e.says));
  mode = "record_too_large"; await press(); now = await answered();
  ok("record too large: the approved message, which does not suggest waiting", now.entries.every((e) => same(e.says, [SAYS.tooLarge])) && !/few minutes/.test(SAYS.tooLarge), now.entries.map((e) => e.says));
  mode = "504"; await press(); now = await answered();
  ok("Vercel's own time-out page (504): unavailable, without technical details", now.entries.every((e) => same(e.says, [SAYS.unavailable])), now.entries.map((e) => e.says));

  say("   no reply at all. This part takes about 36 seconds");
  mode = "hold"; requests = sent.length; await press(); const startedAt = Date.now(); now = await see();
  ok("the page says that it is checking, and the button is off", same(state(), ["waiting", "waiting"]) && now.off && now.button === "Checking…", [state(), now.button]);
  await wait(33_500 - (Date.now() - startedAt)); now = await see();
  ok("after 33.5 seconds it still waits", same(state(), ["waiting", "waiting"]) && now.off, state());
  now = await answered(6_000); const waited = (Date.now() - startedAt) / 1000;
  ok(`after about 35 seconds it stops waiting (${waited.toFixed(1)}), and the button is back`, same(state(), ["unavailable", "unavailable"]) && waited > 34 && waited < 36.5, [state(), waited]);
  await press(); now = await see();
  ok("trying again sends nothing, because the first request is still open", sent.length === requests + 1 && same(state(), ["waiting", "waiting"]), [sent.length - requests, state()]);
  await fulfil(held.requestId, 200, simulated(held.identifiers, { outcome: "found", reason: null, record })); now = await answered(3_000);
  ok("the late answer is still shown", same(state(), ["found", "found"]) && now.entries.every((e) => e.about.Name.value === "SIMULATED NAME"), state());
  ok("none of these reached the backend", realLookups === realBefore, realLookups - realBefore);

  // ---------- Afterwards ----------
  say("\nEverything together");
  ok("two real requests in all, with 1 and 25 numbers", same(sent.filter((s) => s.mode === "real").map((s) => s.identifiers.length), [1, 25]), sent.filter((s) => s.mode === "real").map((s) => s.identifiers.length));
  ok("both real replies: 200, one result for each number, under 30,000 bytes, nothing private", replies.length === 2 && replies.every((r) => r.status === 200 && r.bytes < 30_000 && !r.private) && same(replies.map((r) => r.results.length), [1, 25]), replies.map((r) => [r.status, r.bytes, r.private, r.results.length]));
  ok("the page asked no other site", blocked.length === 0, blocked);
  ok("no errors in the page's console", messages.length === 0, messages);
  for (const r of replies) say(`   real reply: ${r.status}, ${r.results.length} result(s), ${r.ms} ms, ${r.bytes} bytes`);
} catch (error) { failed++; say(`   the test itself stopped: ${error.message}`); }
say(`\n${passed} of ${passed + failed} passed. Real lookups: ${realLookups}`);
await stop(failed ? 1 : 0);
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 1045 · 23:54:16</summary>

```text
  fs.writeFileSync(new URL(`./results/${IS_PREVIEW ? "preview" : "local"}-${name}.json`, import.meta.url), text);
};
fs.mkdirSync(new URL("./results/", import.meta.url), { recursive: true });

// Well-formed test numbers that we made up. U99999MH2020PTC999999 (T25) is known not to be in the register.
export const madeUp = (from, count) => Array.from({ length: count }, (_, i) => `U99999MH2020PTC9999${String(from + i).padStart(2, "0")}`);
=== fake register
// For the rehearsal only: a pretend data.gov.in for the real backend code. Nothing leaves this computer.
// It writes down every lookup, so that the rehearsal can count them.
import fs from "node:fs";
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123456789";
const LOG = process.env.LOOKUP_LOG;
const company = (CIN, CompanyName, CompanyStatus, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass) =>
  ({ CIN, CompanyName, CompanyStatus, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass, Registered_Office_Address: "PRIVATE" });
const records = {
  "L17110MH1973PLC019786": company("L17110MH1973PLC019786", "RELIANCE INDUSTRIES LIMITED", "Active", "Listed", "maharashtra", "1973-05-08", "Public"),
  "AAA-0565": company("AAA-0565", "TERRA NOVA SUPPLY SERVICES LLP", "Active", "", "haryana", "2010-01-19", ""),
  "U14107ML2006PTC008239": company("U14107ML2006PTC008239", "A PRETEND COMPANY", "Active", "Unlisted", "meghalaya", "2008-02-01", "Private"),
  "U99999DL9999PLC905030": company("U99999DL9999PLC905030", "ANOTHER PRETEND COMPANY", "Active", "Unlisted", "delhi", "9999-12-31", "Public"),
  "AAA-0072": company("AAA-0072", "A PRETEND LLP", "Strike Off", "", "delhi", "2009-06-01", ""),
};
globalThis.fetch = async (address) => {
  const identifier = new URL(address).searchParams.get("filters[CIN]");
  fs.appendFileSync(LOG, `${identifier}\n`);
  await new Promise((resolve) => setTimeout(resolve, 120));
  return new Response(JSON.stringify({ status: "ok", records: records[identifier] ? [records[identifier]] : [] }));
};

=== log scripts
import fs from "node:fs"; import path from "node:path";
const dir = path.join(import.meta.dirname), read = (n) => fs.readFileSync(path.join(dir, "logs", `${n}.jsonl`), "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
const inv = read("invocations").sort((a, b) => a.timestamp.localeCompare(b.timestamp)), req = read("requests").sort((a, b) => a.timestamp.localeCompare(b.timestamp));
const api = JSON.parse(fs.readFileSync(path.join(dir, "results", "preview-api.json"), "utf8")), page = JSON.parse(fs.readFileSync(path.join(dir, "results", "preview-page.json"), "utf8"));
const list = (v) => Array.isArray(v) ? v : Object.values(v).find(Array.isArray); const tests = list(api);
const short = (id) => String(id ?? "").split("::").pop(); const mine = new Map();
for (const t of tests) mine.set(short(t.id ?? t.vercelId), t.name ?? t.test); page.replies.forEach((r, i) => mine.set(short(r.id), `page request ${i + 1} (${r.results.length} number(s))`));
const ist = (t) => new Date(Date.parse(t) + 5.5 * 3600e3).toISOString().slice(11, 23);
console.log(`requests I recorded: ${mine.size} (keys of one test: ${Object.keys(tests[0]).join(", ")})\n\n${inv.length} invocations, in order (IST):`);
for (const r of inv) console.log(`  ${ist(r.timestamp)} ${r.requestMethod.padEnd(4)} ${r.requestPath} ${r.httpStatus} | function ${String(r.functionDurationMs).padStart(5)} ms | ${r.functionStartType.padEnd(7)} cold ${r.coldStartDurationMs} | ${r.functionRegion} ${r.runtime} | ${r.peakMemoryMb} MB | error "${r.errorCode}" | ${mine.get(r.requestId) ?? "NOT ONE OF MY RECORDED REQUESTS"} | ${r.requestHostname === "cin-checker-git-hosting-test-first-byte3.vercel.app" ? "" : r.requestHostname}`);
const ids = inv.map((r) => r.requestId); console.log(`\nsame request id twice: ${ids.length - new Set(ids).size}; recorded requests without an invocation: ${[...mine].filter(([id]) => !ids.includes(id)).map(([id, n]) => `${n} [${id}]`).join("; ") || "none"}`);
const tally = {}; for (const r of req) { const k = `${r.environment} | ${r.requestMethod} ${r.requestPath} ${r.httpStatus} | firewall: ${r.wafAction} | ${/Headless/.test(r.clientUserAgent) ? "Chrome test" : /node|undici/i.test(r.clientUserAgent) ? "script" : "OTHER: " + r.clientUserAgent.slice(0, 60)}`; tally[k] = (tally[k] ?? 0) + 1; }
console.log(`\nall ${req.length} requests in the last 30 minutes (${ist(req[0].timestamp)} to ${ist(req.at(-1).timestamp)}):`); for (const [k, n] of Object.entries(tally).sort()) console.log(`  ${n} x ${k}`);
console.log("hosting-check opened:", req.filter((r) => /hosting-check/.test(r.requestPath)).length, "time(s); Production requests:", req.filter((r) => r.environment === "production").length);
// Reads the saved Vercel logs. Never prints a secret: it only says whether one is there.
import fs from "node:fs"; import path from "node:path";
const here = import.meta.dirname, env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8");
const key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)?.[1]?.trim();
if (!key || key.length < 20) throw new Error("could not read the key to search for");
const forms = [key, encodeURIComponent(key), Buffer.from(key).toString("base64").replace(/=+$/, ""), key.slice(0, 16), key.slice(-16)];
const suspects = { "the API key, whole or in part": (t) => forms.some((f) => t.includes(f)), "a login token (JWT)": (t) => /eyJ[\w-]{10,}\.[\w-]{10,}/.test(t),
  "an api-key parameter": (t) => /api[-_]?key\s*["']?\s*[=:]/i.test(t), "the register's address": (t) => /api\.data\.gov\.in/i.test(t),
  "a bearer or cookie value": (t) => /bearer\s+\S{8,}|_vercel_jwt|set-cookie/i.test(t), "a submitted CIN or LLPIN": (t) => /\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b|\b[A-Z]{3}-\d{4}\b/.test(t) };
const hide = (t) => { for (const f of forms) t = t.split(f).join("[KEY]"); return t.replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]"); };
for (const name of ["runtime", "invocations", "requests"]) {
  const text = fs.readFileSync(path.join(here, "logs", `${name}.jsonl`), "utf8"), err = fs.readFileSync(path.join(here, "logs", `${name}.err`), "utf8");
  const rows = text.split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
  console.log(`\n=== ${name}: ${rows.length} record(s); fields: ${[...new Set(rows.flatMap(Object.keys))].join(", ")}`);
  for (const [what, test] of Object.entries(suspects)) console.log(`   ${test(text + err) ? "FOUND  " : "absent "} ${what}`);
  if (name === "runtime") rows.forEach((r) => console.log("  ", hide(JSON.stringify(r))));
  else console.log("   first record:", hide(JSON.stringify(rows[0])));
}

=== commands used last time

## 21:25:19 Skill: 


## 21:25:23 Bash: Record the starting state of the project before testing
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/preview"; date '+%Y-%m-%d %H:%M:%S %z'; git status --short --branch 2>/dev/null; echo "HEAD $(git rev-parse --short HEAD), main $(git rev-parse --short main), origin/hosting-test $(git rev-parse --short origin/hosting-test), staged $(git diff --cached --name-only | wc -l)"; { git ls-files; git ls-files --others --exclude-standard; } | sort | xargs -d '\n' sha256sum > "$S/preview/before.sha"; { sha256sum .env; find .git -maxdepth 1 -type f -print0 | xargs -0 sha256sum; find .git/refs .git/logs -type f -print0 | xargs -0 sha256sum; } > "$S/preview/private-before.sha"; echo "fingerprints: $(wc -l < "$S/preview/before.sha") project files, $(wc -l < "$S/preview/private-before.sha") private files and Git records"; ls "$S/vercel-guide" 2>/dev/null | tr '\n' ' '

## 21:25:24 Bash: Read the saved Vercel documentation about opening protected previews
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/vercel-guide" 2>/dev/null && for f in cli_curl.md; do [ -f "$f" ] && { echo "=== $f ($(wc -l < "$f") lines)"; cat "$f" | cut -c1-600; }; done

## 21:25:57 Bash: Find the developer's own earlier rules about Vercel access
T="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-rules.mjs" <<'EOF'
// Prints the developer's own messages that set rules about Vercel access.
import fs from "node:fs"; import readline from "node:readline";
const rl = readline.createInterface({ input: fs.createReadStream(process.argv[2]) }); let n = 0;
for await (const line of rl) { n++; let o; try { o = JSON.parse(line); } catch { continue; }
  if (o.type !== "user" || o.isMeta || o.isCompactSummary) continue;
  const c = o.message?.content; const parts = typeof c === "string" ? [c] : (c ?? []).filter((p) => p.type === "text").map((p) => p.text);
  for (const t of parts) { if (/session is being continued|Base directory for this skill/.test(t)) continue;
    if (/whenever authentication|human confirmation|Vercel (CLI|plugin)|bypass|OIDC|protection/i.test(t)) console.log(`--- line ${n}, ${o.timestamp}\n${t.slice(0, 5000)}\n`); }
}
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-rules.mjs" "$T"; echo "=== memory"; cat "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/memory/approval-gates.md"

## 21:26:01 PowerShell: Read how the Preview is protected, without changing anything
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"CLI " + ((vercel --version 2>$null) | Select-Object -Last 1)
$raw = vercel api "/v9/projects/cin-checker" --non-interactive 2>$null | Out-String
$p = $raw.Substring($raw.IndexOf('{')) | ConvertFrom-Json
"login needed for: " + $p.ssoProtection.deploymentType
"an automation bypass exists already: " + [bool]($p.protectionBypass -and @($p.protectionBypass.PSObject.Properties).Count -gt 0)
"trusted sources: " + ($p.trustedSources | ConvertTo-Json -Compress -Depth 6)
"oidc: " + ($p.oidcTokenConfig | ConvertTo-Json -Compress)
"settings last changed: " + [DateTimeOffset]::FromUnixTimeMilliseconds($p.updatedAt).ToOffset([TimeSpan]::FromMinutes(330)).ToString('dd MMM HH:mm:ss')
"fields that mention protection, oidc or trust: " + (($p.PSObject.Properties.Name | Where-Object { $_ -match 'protect|oidc|trust|bypass|firewall|security|log' }) -join ', ')

## 21:26:55 Bash: Read Vercel's documentation about protected previews, logs and the firewall
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/preview/docs" && cd "$S/preview/docs"; get(){ curl -sSL -m 30 -w "%{http_code} $1\n" "https://vercel.com/docs/$1.md" -o "$(echo "$1" | tr / _).md"; }; for p in deployment-protection/methods-to-bypass-deployment-protection/trusted-sources deployment-protection/methods-to-bypass-deployment-protection oidc cli/env cli/logs cli/firewall logs/runtime vercel-firewall/vercel-waf/rate-limiting; do get "$p"; done; ls -la | awk '{print $5, $9}'; echo "=== trusted sources"; grep -nE "development|default|header|token|create|setting" deployment-protection_methods-to-bypass-deployment-protection_trusted-sources.md | cut -c1-420 | head -50

## 21:27:13 Bash: Read how the short-lived token works and how the logs command works
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; echo "=== env run / OIDC token"; grep -nE "env run|OIDC|12 hour|valid for|expire|writ(e|ing) to disk|without writing|development" cli_env.md oidc.md | cut -c1-330 | head -40; echo; echo "=== vercel logs"; sed -n '20,200p' cli_logs.md | cut -c1-420

## 21:27:15 Bash: Read what Vercel's runtime logs show and which firewall commands only read
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; echo "=== runtime logs: what is kept, for how long, and what is shown"; grep -nEi "hobby|retention|1 hour|outgoing|external api|url|query|header|duration|request id|search param|redact|sensitive" logs_runtime.md | cut -c1-420 | head -60; echo; echo "=== firewall commands that only read"; grep -nE "^#+ |vercel firewall [a-z-]+( [a-z-]+)?" cli_firewall.md | cut -c1-150 | head -90

## 21:27:22 PowerShell: Read which details the log commands can show
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
"=== help: requests"; cmd /c "vercel logs requests --help 2>&1" | Out-String -Width 220
"=== help: function-invocations"; cmd /c "vercel logs function-invocations --help 2>&1" | Out-String -Width 220

## 21:27:25 PowerShell: Read the last hour of logs before testing, and the firewall command's help
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"=== function runs in the last hour, before my tests"
cmd /c "vercel logs function-invocations --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1000 | ForEach-Object { $_.Substring(0, [Math]::Min(6000, $_.Length)) }
"=== runtime messages in the last hour"
cmd /c "vercel logs runtime --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1000 | ForEach-Object { $_.Substring(0, [Math]::Min(4000, $_.Length)) }
"=== firewall help"; cmd /c "vercel firewall status --help 2>&1" | Out-String -Width 200

## 21:27:26 Bash: Read what one log entry contains and which rate limits the free plan offers
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; echo "=== what one log entry shows"; sed -n '205,240p' logs_runtime.md | cut -c1-520; echo "=== rate limit on the free plan"; grep -nEi "hobby|per project|included|1,000,000|window|key" vercel-firewall_vercel-waf_rate-limiting.md | cut -c1-360 | head -30

## 21:27:41 PowerShell: Read the last hour of logs and the current firewall settings, reading only
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
"=== function runs in the last hour, before my tests"
cmd /c "vercel logs function-invocations --scope first-byte3 --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1500 | ForEach-Object { $_.Substring(0, [Math]::Min(7000, $_.Length)) }
"=== runtime messages in the last hour"
cmd /c "vercel logs runtime --scope first-byte3 --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1500 | ForEach-Object { $_.Substring(0, [Math]::Min(4000, $_.Length)) }
"=== firewall settings"
cmd /c "vercel firewall status --scope first-byte3 --project cin-checker --json 2>&1" | Out-String -Width 1500 | ForEach-Object { $_.Substring(0, [Math]::Min(5000, $_.Length)) }
"files here: " + ((Get-ChildItem -Force | Select-Object -ExpandProperty Name) -join ', ')

## 21:28:31 PowerShell: Read the help for running a command with a short-lived token, and list variable names
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
cmd /c "vercel env run --help 2>&1" | Out-String -Width 200
"=== names and places of the project's variables (no values)"
cmd /c "vercel env ls --scope first-byte3 --project cin-checker --non-interactive 2>&1" | Out-String -Width 220 | ForEach-Object { $_.Substring(0, [Math]::Min(1500, $_.Length)) }

## 21:28:34 Bash: Read how long the short-lived token is valid and what it allows
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; curl -sSL -m 30 "https://vercel.com/docs/oidc/access-other-services.md" -o oidc_access.md; curl -sSL -m 30 "https://vercel.com/docs/oidc/reference.md" -o oidc_reference.md; grep -nEi "local development|12 hours|valid for|expire|lifetime|TTL|refresh" oidc_access.md oidc_reference.md | cut -c1-420 | head -24; echo "=== where the header goes"; sed -n '35,70p' deployment-protection_methods-to-bypass-deployment-protection_trusted-sources.md | cut -c1-500

## 21:35:29 AskUserQuestion: 


## 21:36:13 PowerShell: Send the 14 planned requests to the Preview backend, with one real lookup
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"started " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
$env:BASE = 'https://cin-checker-git-hosting-test-first-byte3.vercel.app'
cmd /c "vercel env run --scope first-byte3 --project cin-checker -- node ..\preview\api-tests.mjs 2>&1" | ForEach-Object { "$_" }
"exit $LASTEXITCODE"
Remove-Item Env:BASE
"files here: " + ((Get-ChildItem -Force | Select-Object -ExpandProperty Name) -join ', ')
"ended " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')

## 21:36:59 PowerShell: Use the Preview page in Chrome, with at most 26 real lookups
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"started " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
$env:BASE = 'https://cin-checker-git-hosting-test-first-byte3.vercel.app'
cmd /c "vercel env run --scope first-byte3 --project cin-checker -- node ..\preview\page-tests.mjs 2>&1" | ForEach-Object { "$_" }
"exit $LASTEXITCODE"
Remove-Item Env:BASE
"ended " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')

## 21:38:12 PowerShell: Check the options for reading runtime log messages
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
cmd /c "vercel logs runtime --help 2>&1" | ForEach-Object { "$_" } | Select-Object -First 60

## 21:39:23 PowerShell: Save the Preview's runtime messages, invocations and requests to temporary files
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
New-Item -ItemType Directory -Force ..\preview\logs | Out-Null
cmd /c "vercel logs runtime --scope first-byte3 --project cin-checker --since 1h --limit 1000 --json --records-only > ..\preview\logs\runtime.jsonl 2> ..\preview\logs\runtime.err"
"runtime: exit $LASTEXITCODE, " + (Get-Item ..\preview\logs\runtime.jsonl).Length + " bytes"
cmd /c "vercel logs function-invocations --scope first-byte3 --project cin-checker --since 30m --limit 1000 --json --records-only > ..\preview\logs\invocations.jsonl 2> ..\preview\logs\invocations.err"
"function-invocations: exit $LASTEXITCODE, " + (Get-Item ..\preview\logs\invocations.jsonl).Length + " bytes"
cmd /c "vercel logs requests --scope first-byte3 --project cin-checker --since 30m --limit 1000 --json --records-only > ..\preview\logs\requests.jsonl 2> ..\preview\logs\requests.err"
"requests: exit $LASTEXITCODE, " + (Get-Item ..\preview\logs\requests.jsonl).Length + " bytes"

## 21:40:05 Bash: Read the saved logs, search them for secrets and show their structure
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/preview/read-logs.mjs" <<'EOF'
// Reads the saved Vercel logs. Never prints a secret: it only says whether one is there.
import fs from "node:fs"; import path from "node:path";
const here = import.meta.dirname, env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8");
const key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)?.[1]?.trim();
if (!key || key.length < 20) throw new Error("could not read the key to search for");
const forms = [key, encodeURIComponent(key), Buffer.from(key).toString("base64").replace(/=+$/, ""), key.slice(0, 16), key.slice(-16)];
const suspects = { "the API key, whole or in part": (t) => forms.some((f) => t.includes(f)), "a login token (JWT)": (t) => /eyJ[\w-]{10,}\.[\w-]{10,}/.test(t),
  "an api-key parameter": (t) => /api[-_]?key\s*["']?\s*[=:]/i.test(t), "the register's address": (t) => /api\.data\.gov\.in/i.test(t),
  "a bearer or cookie value": (t) => /bearer\s+\S{8,}|_vercel_jwt|set-cookie/i.test(t), "a submitted CIN or LLPIN": (t) => /\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b|\b[A-Z]{3}-\d{4}\b/.test(t) };
const hide = (t) => { for (const f of forms) t = t.split(f).join("[KEY]"); return t.replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]"); };
for (const name of ["runtime", "invocations", "requests"]) {
  const text = fs.readFileSync(path.join(here, "logs", `${name}.jsonl`), "utf8"), err = fs.readFileSync(path.join(here, "logs", `${name}.err`), "utf8");
  const rows = text.split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
  console.log(`\n=== ${name}: ${rows.length} record(s); fields: ${[...new Set(rows.flatMap(Object.keys))].join(", ")}`);
  for (const [what, test] of Object.entries(suspects)) console.log(`   ${te

## 21:40:20 Bash: Match every Vercel invocation to a test request, and look for duplicates or errors
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/preview/match-logs.mjs" <<'EOF'
import fs from "node:fs"; import path from "node:path";
const dir = path.join(import.meta.dirname), read = (n) => fs.readFileSync(path.join(dir, "logs", `${n}.jsonl`), "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
const inv = read("invocations").sort((a, b) => a.timestamp.localeCompare(b.timestamp)), req = read("requests").sort((a, b) => a.timestamp.localeCompare(b.timestamp));
const api = JSON.parse(fs.readFileSync(path.join(dir, "results", "preview-api.json"), "utf8")), page = JSON.parse(fs.readFileSync(path.join(dir, "results", "preview-page.json"), "utf8"));
const list = (v) => Array.isArray(v) ? v : Object.values(v).find(Array.isArray); const tests = list(api);
const short = (id) => String(id ?? "").split("::").pop(); const mine = new Map();
for (const t of tests) mine.set(short(t.id ?? t.vercelId), t.name ?? t.test); page.replies.forEach((r, i) => mine.set(short(r.id), `page request ${i + 1} (${r.results.length} number(s))`));
const ist = (t) => new Date(Date.parse(t) + 5.5 * 3600e3).toISOString().slice(11, 23);
console.log(`requests I recorded: ${mine.size} (keys of one test: ${Object.keys(tests[0]).join(", ")})\n\n${inv.length} invocations, in order (IST):`);
for (const r of inv) console.log(`  ${ist(r.timestamp)} ${r.requestMethod.padEnd(4)} ${r.requestPath} ${r.httpStatus} | function ${String(r.functionDurationMs).padStart(5)} ms | ${r.functionStartType.padEnd(7)} cold ${r.coldStartDurationMs} | ${r.functionRegion} ${r.runtime} | ${r.peakMemoryMb} MB | error "${r.errorCode}" | ${mine.get(r.requestId) ?? "NOT ONE OF MY RECORDED REQUESTS"} | ${r.requestHostname === "cin-checker-git-hosting-test-first-byte3.vercel.app" ? "" : r.r

## 21:41:55 Grep: 


## 21:41:55 Read: 


## 21:42:57 Bash: Run all tests on a throwaway copy without the temporary endpoint
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S" && rm -rf preview/without-check && cp -r pre/copy-commit preview/without-check && cd preview/without-check && rm api/hosting-check.js && node -e '
const fs=require("fs");const j=JSON.parse(fs.readFileSync("vercel.json","utf8"));delete j.functions["api/hosting-check.js"];fs.writeFileSync("vercel.json",JSON.stringify(j,null,2)+"\n");console.log("vercel.json without the entry:",JSON.stringify(j.functions));' && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > ../test-without-check.txt 2>&1; echo "all tests on a copy WITHOUT the temporary endpoint: exit $?"; grep -E "^ℹ (tests|pass|fail|skipped)" ../test-without-check.txt; echo "=== tests that mention it or read vercel.json"; grep -rnE "hosting|vercel\.json" "$S/pre/copy-commit/tests" | cut -c1-200

## 21:42:59 Bash: Check two facts for the report in Vercel's public documentation
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs" 2>/dev/null && ls; for u in https://vercel.com/docs/errors/error-list.md https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting.md; do f="$(basename $u)"; curl -sL --max-time 30 -o "$f" -w "%{http_code} %{size_download} bytes $u\n" "$u"; done; echo "=== a functions entry without a file"; grep -nEi -A8 "unmatched function pattern" error-list.md | head -30; echo "=== rate limiting on the free plan"; grep -nEi "hobby|fixed window|counting key|per project|10 ?s|minimum|included" rate-limiting.md | cut -c1-260 | head -30

## 21:43:25 Bash: Compare files, Git, GitHub and Production with the state before the tests
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "=== project files compared with the start of this round (21:25)"; sha256sum -c "$S/preview/before.sha" 2>&1 | grep -vc ': OK$' | sed 's/^/   changed or missing: /'; sha256sum -c "$S/preview/before.sha" 2>/dev/null | grep -c ': OK$' | sed 's/^/   unchanged: /'
echo "=== private files (.env, Git index, branches)"; sha256sum -c "$S/preview/private-before.sha" 2>/dev/null | grep -v ': OK$' | sed 's/^/   CHANGED /'; sha256sum -c "$S/preview/private-before.sha" 2>/dev/null | grep -c ': OK$' | sed 's/^/   unchanged: /'
echo "=== git"; echo "branch: $(git branch --show-current)"; echo "commit: $(git log -1 --format='%H %s')"; git status --short --branch; echo "staged: $(git diff --cached --name-only | wc -l), changed tracked files: $(git diff --name-only | wc -l), stashes: $(git stash list | wc -l)"
echo "main: $(git rev-parse --short main), origin/main: $(git rev-parse --short origin/main), origin/hosting-test: $(git rev-parse --short origin/hosting-test)"
echo "=== GitHub"; git ls-remote origin | cut -c1-7,41-
echo "=== Production compared with main"; for f in index.html styles.css js/app.js js/codes.js js/identifiers.js js/list.js js/results.js; do p=$f; [ "$f" = index.html ] && p=""; a=$(curl -s --max-time 20 "https://cin-checker-inky.vercel.app/$p" | sha256sum | cut -c1-16); b=$(git show "main:public/$f" | sha256sum | cut -c1-16); [ "$a" = "$b" ] && echo "   same    $f" || echo "   DIFFERS $f"; done
for p in js/lookup.js api/lookup api/hosting-check; do echo "   $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "https://cin-checker-inky.vercel.app/$p")  $p on Production"; done
echo "=== leftovers"; ls -d .verce

## 21:43:29 PowerShell: Check that Vercel's settings are unchanged and nothing is still running
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
"=== firewall"
cmd /c "vercel firewall status --scope first-byte3 --project cin-checker 2>&1" | ForEach-Object { "$_" } | Select-Object -First 40
"=== environment variable names (never values)"
cmd /c "vercel env ls --scope first-byte3 --project cin-checker 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'DATA_GOV|No Environment|name|Error' }
"=== deployments"
cmd /c "vercel ls cin-checker --scope first-byte3 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'https|Error' } | Select-Object -First 8
"=== still running"
"servers on 3998/3999/3000: " + @(Get-NetTCPConnection -LocalPort 3998,3999,3000 -State Listen -ErrorAction SilentlyContinue).Count
"headless Chrome: " + @(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -match '--headless' }).Count
"VERCEL_OIDC_TOKEN set in this shell: " + [bool]$env:VERCEL_OIDC_TOKEN

## 21:44:54 Grep:
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 23:54:45 IST

I have the exact 25 numbers from the failed run. Next I'll confirm which commit the Preview is serving. This only reads information and sends nothing to the app.

<details>
<summary>Tool call 1046 · PowerShell: Read which commit the Preview address serves, and recent function runs · 23:54:50</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
$ist = { param($ms) [DateTimeOffset]::FromUnixTimeMilliseconds($ms).ToOffset([TimeSpan]::FromMinutes(330)).ToString('dd MMM HH:mm:ss') }
$raw = vercel api "/v13/deployments/cin-checker-git-hosting-test-first-byte3.vercel.app" --scope first-byte3 --non-interactive 2>$null | Out-String
$d = $raw.Substring($raw.IndexOf('{')) | ConvertFrom-Json
"=== the deployment that the Preview address opens now"
"id:       " + $d.id
"address:  " + $d.url
"state:    " + $d.readyState
"target:   " + $(if ($d.target) { $d.target } else { 'preview (no target)' })
"commit:   " + $d.meta.githubCommitSha
"branch:   " + $d.meta.githubCommitRef
"message:  " + $d.meta.githubCommitMessage
"regions:  " + ($d.regions -join ', ')
"created:  " + (& $ist $d.createdAt) + ", ready: " + (& $ist $d.ready)
"aliases:  " + ($d.alias -join ', ')
"=== recent deployments"
cmd /c "vercel ls cin-checker --scope first-byte3 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'https|Error' } | Select-Object -First 5
"=== function runs in the last hour, before the test"
cmd /c "vercel logs function-invocations --scope first-byte3 --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | ForEach-Object { "$_" } | Select-Object -First 12
"files here: " + ((Get-ChildItem -Force | Select-Object -ExpandProperty Name) -join ', ')
```

**description:** `Read which commit the Preview address serves, and recent function runs`

</details>

<details>
<summary>Tool call 1047 · Bash: Cross-check with GitHub and record the starting state of the project · 23:54:55</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/paced/results" "$S/paced/logs"
echo "=== GitHub's own record of the deployment for this commit"
url="$(git remote get-url origin | sed -E 's#(git@github.com:|https://github.com/)##; s#\.git$##')"
curl -sS -m 25 -A "node" "https://api.github.com/repos/$url/deployments?sha=$(git rev-parse a3d0a1a)" -o "$S/paced/gh.json"; node -e '
const d=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")); for (const x of d) console.log(x.id, x.sha.slice(0,7), x.ref.slice(0,7), x.environment, x.created_at)' "$S/paced/gh.json"
echo "=== starting state"; date "+%d %b %Y %H:%M:%S"; git status --short --branch; for r in HEAD origin/hosting-test main origin/main; do echo "$r $(git rev-parse --short $r)"; done
{ git ls-files; git ls-files --others --exclude-standard; } | sort | xargs -d '\n' sha256sum > "$S/paced/before.sha"; { sha256sum .env; find .git -maxdepth 1 -type f -print0 | xargs -0 sha256sum; find .git/refs .git/logs -type f -print0 | xargs -0 sha256sum; } > "$S/paced/private-before.sha"; echo "fingerprints taken: $(wc -l < "$S/paced/before.sha") project files, $(wc -l < "$S/paced/private-before.sha") private files and Git records"
echo "=== is the working copy exactly commit a3d0a1a?"; git diff --quiet a3d0a1a && echo "yes, no tracked file differs"
echo "=== how the local server starts, and how it was started for the rehearsal"; grep -n '"start"' package.json; grep -nE "PORT|listen|env" scripts/dev-server.js | head; grep -n "startGapMs" src/register.js
```

**description:** `Cross-check with GitHub and record the starting state of the project`

</details>

<details>
<summary>Output of tool call 1046 (error) · 23:55:02</summary>

```text
Exit code 1
now 2026-12-30 23:54:54
=== the deployment that the Preview address opens now
id:       dpl_HBYi4r8Tm4v311pGfaq7E2uskgMu
address:  cin-checker-4a943htko-first-byte3.vercel.app
state:    READY
target:   preview (no target)
commit:   a3d0a1a51173f99857f496ac0f99e92e8cb3b485
branch:   hosting-test
message:  feat: space out register requests
regions:  bom1
created:  30 Dec 23:37:57, ready: 30 Dec 23:38:02
aliases:  cin-checker-git-hosting-test-first-byte3.vercel.app
=== recent deployments
  17m     first-byte3/cin-checker     https://cin-checker-4a943htko-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  5h      first-byte3/cin-checker     https://cin-checker-23vbqqqn1-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  12h     first-byte3/cin-checker     https://cin-checker-icargegid-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  12h     first-byte3/cin-checker     https://cin-checker-6xhfsji3z-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  13h     first-byte3/cin-checker     https://cin-checker-6dteh1dk1-first-byte3.vercel.app     ● Ready     Production (Current)     2s           pratham26-sr     
=== function runs in the last hour, before the test

{"status":"error","reason":"plan_upgrade_required","message":"Function invocations in this window require Observability Plus.","hint":"Check whether Observability Plus is disabled for this project or the team needs a subscription. Enable it if already subscribed. Otherwise, Subscribe with `vercel buy addon observability-plus`.","retryable":false,"userActionRequired":true,"data":{"httpStatus":402,"serverMessage":"Observability Plus is required for function invocations that start more than 30 minutes ago.","code":"payment_required"},"cliVersion":"69.11.1","invocationId":"1052ab6f-f281-4b4b-8360-14520f697fbc"}
files here:
```

</details>

<details>
<summary>Output of tool call 1047 · 23:55:17</summary>

```text
=== GitHub's own record of the deployment for this commit
=== starting state
30 Dec 2026 23:55:16
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
HEAD a3d0a1a
origin/hosting-test a3d0a1a
main be87d0a
origin/main be87d0a
fingerprints taken: 36 project files, 19 private files and Git records
=== is the working copy exactly commit a3d0a1a?
yes, no tracked file differs
=== how the local server starts, and how it was started for the rehearsal
11:    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
12:const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
24:// Without these checks, an address such as /..%2f.env could read our secrets.
93:  console.error(inUse ? `Port ${PORT} is already in use. Is the server already running?` : error.message);
98:server.listen(PORT, "127.0.0.1", () => {
12:  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
66:// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
72:  run.nextStartAt = startsAt + run.limits.startGapMs;
```

</details>

**Progress note · 23:55:38**

Vercel's record shows the Preview address serves commit a3d0a1a in Mumbai. I'll run a single-request script against a local pretend register first, since the real attempt gets only one try.



<details>
<summary>Tool call 1048 · Bash: Write the single-request test script and rehearse it locally with a pretend register · 23:56:28</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/paced" && cp ../preview/common.mjs common.mjs
cat > fake-register.mjs <<'EOF'
// For the rehearsal only: a pretend data.gov.in for the real backend code. Nothing leaves this computer.
// SCENE: all (every number answered), refuse (HTTP 429 from the 11th request on), broken (one number always fails).
import fs from "node:fs";
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123456789";
const { LOOKUP_LOG, SCENE } = process.env; const began = Date.now(); let count = 0;
const company = (CIN, CompanyName, CompanyStatus, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass) => ({ CIN, CompanyName, CompanyStatus, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass, Registered_Office_Address: "PRIVATE" });
const records = {
  "L17110MH1973PLC019786": company("L17110MH1973PLC019786", "RELIANCE INDUSTRIES LIMITED", "Active", "Listed", "maharashtra", "1973-05-08", "Public"),
  "AAA-0565": company("AAA-0565", "TERRA NOVA SUPPLY SERVICES LLP", "Active", "", "haryana", "2010-01-19", ""),
  "U14107ML2006PTC008239": company("U14107ML2006PTC008239", "A PRETEND COMPANY", "Active", "Unlisted", "meghalaya", "2008-02-01", "Private"),
  "U99999DL9999PLC905030": company("U99999DL9999PLC905030", "ANOTHER PRETEND COMPANY", "Active", "Unlisted", "delhi", "9999-12-31", "Public"),
  "AAA-0072": company("AAA-0072", "A PRETEND LLP", "Strike Off", "", "delhi", "2009-06-01", ""),
};
globalThis.fetch = async (address) => {
  const identifier = new URL(address).searchParams.get("filters[CIN]"); count++;
  fs.appendFileSync(LOOKUP_LOG, `${Date.now() - began} ${identifier}\n`);
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (SCENE === "refuse" && count >= 11) return new Response("{}", { status: 429 });
  if (SCENE === "broken" && identifier === "U99999MH2020PTC999955") return new Response("{}", { status: 503 });
  return new Response(JSON.stringify({ status: "ok", records: records[identifier] ? [records[identifier]] : [] }));
};
EOF
cat > one-run.mjs <<'EOF'
// The one approved run: the same 25 numbers as in the failed Preview test of 30 December, 21:37, sent once through the page.
// Only ONE request to /api/lookup can leave the browser, and only with exactly these 25 numbers. Every other /api address is blocked.
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { BASE, IS_PREVIEW, hasSecret, looksPrivate, save, say, signIn } from "./common.mjs";

const COMMIT = "a3d0a1a51173f99857f496ac0f99e92e8cb3b485", PROJECT = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker";
const here = (name) => fileURLToPath(new URL(name, import.meta.url)), wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ist = (ms) => new Date(ms).toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" });
const LOCK = here("./results/ALREADY-RUN.txt");
if (IS_PREVIEW && fs.existsSync(LOCK)) { say("The approved run has already happened. Nothing was sent."); process.exit(9); }

const before = JSON.parse(fs.readFileSync(here("../preview/results/preview-page.json"), "utf8"));
const LIST = before.sent.find((s) => s.mode === "real" && s.identifiers.length === 25).identifiers;
const oldResults = before.replies.find((r) => r.results.length === 25).results;
if (LIST.length !== 25 || new Set(LIST).size !== 25) throw new Error("not 25 different numbers");

// ---------- Chrome ----------
const profile = here(`./chrome-${process.pid}`);
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const debugAddress = await new Promise((resolve, reject) => { let text = ""; chrome.stderr.on("data", (part) => { text += part; const found = text.match(/ws:\/\/\S+/); if (found) resolve(found[0]); }); setTimeout(() => reject(new Error("Chrome did not start")), 20_000); });
const target = (await (await fetch(`http://127.0.0.1:${new URL(debugAddress).port}/json`)).json()).find((t) => t.type === "page");
const socket = new WebSocket(target.webSocketDebuggerUrl); await new Promise((resolve) => { socket.onopen = resolve; });
let lastId = 0; const waiting = new Map(), listeners = {};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++lastId; waiting.set(id, { resolve, reject, method }); socket.send(JSON.stringify({ id, method, params })); });
socket.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { const call = waiting.get(m.id); waiting.delete(m.id); if (m.error) call.reject(new Error(`${call.method}: ${m.error.message}`)); else call.resolve(m.result); return; } listeners[m.method]?.(m.params); };
async function stop(code) { try { await send("Browser.close"); } catch { /* already closed */ } socket.close(); chrome.kill(); await wait(800); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { say("the temporary Chrome profile could not be removed"); } process.exit(code); }

// ---------- Every request passes through here ----------
const origin = new URL(BASE).origin, sent = [], blocked = [], loadedFiles = [], errors = []; let reply = null, armed = false;
listeners["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const url = new URL(request.url), refuse = async (why) => { blocked.push(`${why}: ${request.method} ${url.host}${url.pathname}`); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); };
  if (url.origin !== origin) return void await refuse("another site");
  if (url.pathname.startsWith("/api")) {
    if (!armed || sent.length || request.method !== "POST" || url.pathname !== "/api/lookup") return void await refuse("not the one approved request");
    const { identifiers } = JSON.parse(request.postData); if (!same(identifiers, LIST)) return void await refuse("not the 25 numbers");
    sent.push({ identifiers, at: Date.now() });
  } else loadedFiles.push(url.pathname);
  await send("Fetch.continueRequest", { requestId, headers: Object.entries({ ...request.headers, ...signIn }).map(([name, value]) => ({ name, value })) });
};
let lookup = null; const isLookup = (address) => new URL(address).pathname === "/api/lookup";
listeners["Network.responseReceived"] = ({ requestId, response }) => { if (isLookup(response.url)) lookup = { requestId, response }; else if (response.status >= 400) errors.push(`HTTP ${response.status} for ${new URL(response.url).pathname}`); };
listeners["Network.loadingFinished"] = async ({ requestId }) => { if (requestId !== lookup?.requestId) return; const at = Date.now(); const { body, base64Encoded } = await send("Network.getResponseBody", { requestId }); const text = base64Encoded ? Buffer.from(body, "base64").toString() : body;
  let results = null; try { results = JSON.parse(text).results; } catch { /* not JSON */ }
  reply = { status: lookup.response.status, id: lookup.response.headers["x-vercel-id"] ?? null, at, bytes: Buffer.byteLength(text), private: looksPrivate(text) || hasSecret(JSON.stringify(lookup.response.headers)), results }; };
listeners["Network.loadingFailed"] = ({ errorText, type }) => errors.push(`request failed: ${type} ${errorText}`);
listeners["Runtime.consoleAPICalled"] = ({ type, args }) => errors.push(`console.${type}: ${args.map((a) => a.value ?? a.description).join(" ")}`);
listeners["Runtime.exceptionThrown"] = ({ exceptionDetails }) => errors.push(`exception: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
listeners["Log.entryAdded"] = ({ entry }) => errors.push(`browser ${entry.level}: ${entry.text}`);
let loaded; listeners["Page.loadEventFired"] = () => loaded?.();
for (const part of ["Page", "Runtime", "Network", "Log"]) await send(`${part}.enable`);
await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
const evaluate = async (expression) => { const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text); return result.value; };
const see = () => evaluate(`(() => { const g = (id) => document.getElementById(id), b = g("check-button"), text = (e) => e ? e.textContent : null;
  const pairs = (list) => Object.fromEntries([...list].map((row) => [row.querySelector("dt").textContent, row.querySelector("dd").firstChild.textContent]));
  return { shown: !g("results").hidden, summary: g("summary").textContent, register: g("register-summary").textContent, button: b.textContent, off: b.disabled,
    entries: [...g("result-list").children].map((li) => { const box = li.querySelector(".register"); return { typed: text(li.querySelector(".result-text")), status: li.querySelector(".result-status").lastChild.textContent, register: box ? box.className.split("register-")[1] : null,
      says: box ? [...box.children].filter((e) => e.tagName === "P" && !e.className).map(text) : [], about: box ? pairs(box.querySelectorAll("dl > div")) : {}, details: pairs(li.querySelectorAll(":scope > dl > div")) }; }) }; })()`);

try {
  // ---------- Checks before anything is sent ----------
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  const ready = new Promise((resolve) => { loaded = resolve; }); await send("Page.navigate", { url: `${BASE}/` }); await ready; await wait(400);
  const problems = [], title = await evaluate("document.title"); if (title !== "CIN Checker: check company and LLP numbers") problems.push(`the page is "${title}"`);
  const plain = (text) => text.replaceAll("\r", ""); let checked = 0;
  for (const path of new Set(loadedFiles)) { const file = path === "/" ? "index.html" : path.slice(1); let expected; try { expected = execFileSync("git", ["-C", PROJECT, "show", `${COMMIT}:public/${file}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], env: { ...process.env, GIT_OPTIONAL_LOCKS: "0" } }); } catch { problems.push(`${path} is not in the commit`); continue; }
    const got = await (await fetch(`${BASE}${path}`, { headers: signIn, redirect: "error" })).text(); if (plain(got) === plain(expected)) checked++; else problems.push(`${path} differs from the commit`); }
  if (!loadedFiles.includes("/js/lookup.js")) problems.push("the page has no lookup");
  await evaluate(`(() => { const b = document.getElementById("identifiers"); b.focus(); b.select(); })()`); await send("Input.insertText", { text: LIST.join("\n") }); await wait(150);
  if (await evaluate(`document.getElementById("identifiers").value`) !== LIST.join("\n")) problems.push("the text box does not hold the 25 numbers");
  const start = await see(); if (start.off || start.button !== "Check") problems.push(`the button says "${start.button}"`);
  if (sent.length || blocked.length || errors.length) problems.push(JSON.stringify({ sent: sent.length, blocked, errors }));
  if (problems.length) { say(`STOPPED BEFORE SENDING ANYTHING: ${problems.join("; ")}`); await stop(3); }
  say(`before sending: the page's ${checked} files are the same as in commit ${COMMIT.slice(0, 7)}; 25 different numbers are in the text box; nothing sent yet`);

  // ---------- The one check ----------
  await evaluate(`(() => { const seen = window.__seen = [], now = () => performance.timeOrigin + performance.now(), g = (id) => document.getElementById(id);
    g("check-button").addEventListener("click", () => seen.push([now(), "click", 0]), true);
    new MutationObserver(() => { const last = seen.at(-1), text = g("register-summary").textContent, count = g("result-list").children.length; if (!last || last[1] !== text || last[2] !== count) seen.push([now(), text, count]); }).observe(document.body, { subtree: true, childList: true, characterData: true }); })()`);
  const [x, y] = await evaluate(`(() => { const e = document.getElementById("check-button"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  if (IS_PREVIEW) fs.writeFileSync(LOCK, new Date().toISOString(), { flag: "wx" });
  armed = true; for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
  await wait(1_000); const during = await see(); const began = Date.now(); let now = during;
  while (Date.now() - began < 62_000) { now = await see(); if (reply && !now.off && now.button === "Check" && !/^Checking/.test(now.register)) break; if (!sent.length) break; await wait(100); }
  await wait(3_000); now = await see(); // anything sent afterwards would be blocked and recorded
  const seen = await evaluate("window.__seen"), timing = await evaluate(`performance.getEntriesByType("resource").filter((e) => new URL(e.name).pathname === "/api/lookup").map((e) => ({ duration: Math.round(e.duration), firstByte: Math.round(e.responseStart - e.startTime) }))`);
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }); fs.writeFileSync(here(`./results/${IS_PREVIEW ? "preview" : `local-${process.env.SCENE}`}.png`), Buffer.from(data, "base64"));

  // ---------- What happened ----------
  const click = seen.find((s) => s[1] === "click")?.[0], after = (test) => { const s = seen.find((e) => e[1] !== "click" && test(e)); return s ? (s[0] - click) / 1000 : null; };
  const formatShown = after((s) => s[2] === 25), answersShown = after((s) => s[2] === 25 && s[1] && !/^Checking/.test(s[1]));
  const results = reply?.results ?? [], tally = {}; for (const r of results) { const k = r.reason ?? r.outcome; tally[k] = (tally[k] ?? 0) + 1; }
  const found = tally.found ?? 0, notFound = tally.not_found ?? 0, limited = tally.rate_limited ?? 0, other = 25 - found - notFound - limited;
  const answered = (r) => r.outcome === "found" || r.outcome === "not_found", firstBad = results.findIndex((r) => !answered(r));
  const pageAgrees = now.entries.length === 25 && results.length === 25 && now.entries.every((e, i) => e.typed === LIST[i] && results[i].identifier === LIST[i] && e.register === results[i].outcome && e.status === "Valid format" && (e.register !== "found" || e.about.Name === (results[i].record.name ?? "Not available")));
  const answeredBefore = oldResults.map((r, i) => [r, results[i]]).filter(([old]) => answered(old));
  save("one-run", { base: BASE, commit: COMMIT, clickedAt: click, sent, reply, tally, seen, timing, blocked, errors, during: { summary: during.summary, register: during.register, button: during.button, off: during.off, entries: during.entries.map((e) => [e.typed, e.status, e.register]) }, final: now });
  say(`\nclicked Check once at ${ist(click)} IST`);
  say(`requests to /api/lookup: ${sent.length}, with ${sent[0]?.identifiers.length ?? 0} numbers; blocked: ${blocked.length ? blocked.join("; ") : "none"}`);
  say(`reply: HTTP ${reply?.status ?? "none"}, ${results.length} results, ${reply?.bytes ?? 0} bytes, private data in it: ${reply ? (reply.private ? "YES" : "no") : "-"}, id ${reply?.id ?? "-"}`);
  say(`found ${found} | not found ${notFound} | rate limited ${limited} | other unavailable ${other}   ${JSON.stringify(tally)}`);
  say(`time from the click: format results ${formatShown?.toFixed(2)} s, register answers ${answersShown?.toFixed(2)} s; the request itself took ${timing.map((t) => (t.duration / 1000).toFixed(2)).join(", ")} s`);
  say(`while waiting: "${during.register}", button "${during.button}" ${during.off ? "(off)" : "(on)"}, ${during.entries.length} format results on the page`);
  say(`at the end: ${now.summary} | ${now.register}`);
  say(`page and reply agree on every number: ${pageAgrees ? "yes" : "NO"}`);
  say(firstBad < 0 ? "no number failed, so there was nothing to preserve" : `first failure: number ${firstBad + 1}; numbers answered before it and still on the page: ${now.entries.slice(0, firstBad).filter((e) => e.register === "found" || e.register === "not_found").length} of ${firstBad}; format results on the page: ${now.entries.filter((e) => e.status === "Valid format").length} of 25`);
  say(`the ${answeredBefore.length} numbers answered in the failed test: ${answeredBefore.filter(([old, r]) => r && old.outcome === r.outcome && same(old.record, r.record)).length} have the same answer now`);
  say(`browser errors: ${errors.length ? errors.join(" | ") : "none"}`);
  for (const [i, e] of now.entries.entries()) say(`   ${String(i + 1).padStart(2)} ${e.typed.padEnd(21)} ${(e.register ?? "-").padEnd(12)} ${results[i]?.reason ?? ""} ${e.about.Name ?? ""}`);
  const usual = answersShown !== null && answersShown >= 12 && answersShown <= 16; // decided before the run: 24 gaps of 0.5 s, plus the last answer and some variation
  say(`\nRESULT: ${limited ? "FAIL: data.gov.in refused at least one lookup" : reply?.status === 200 && found + notFound === 25 && pageAgrees && usual ? "PASS" : "NEITHER A PASS NOR A FAIL: see above"}`);
  await stop(0);
} catch (error) { say(`the test script itself stopped: ${error.message}`); try { save("one-run-stopped", { sent, reply, blocked, errors }); } catch { /* nothing to save */ } await stop(1); }
EOF
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
for scene in all refuse broken; do
  rm -f "$S/paced/lookups-$scene.log"
  env -u DATA_GOV_IN_API_KEY PORT=3999 SCENE=$scene LOOKUP_LOG="$S/paced/lookups-$scene.log" node --import "file:///$S/paced/fake-register.mjs" scripts/dev-server.js > "$S/paced/server-$scene.txt" 2>&1 & server=$!
  sleep 1.5; echo "################ rehearsal: $scene"; env -u DATA_GOV_IN_API_KEY SCENE=$scene BASE=http://localhost:3999 node "$S/paced/one-run.mjs"; echo "script exit $?"
  kill $server; wait $server 2>/dev/null
  node -e 'const t=require("fs").readFileSync(process.argv[1],"utf8").trim().split("\n").map(l=>Number(l.split(" ")[0]));const g=t.slice(1).map((x,i)=>x-t[i]);console.log(`pretend register: ${t.length} requests, gaps ${Math.min(...g)} to ${Math.max(...g)} ms`)' "$S/paced/lookups-$scene.log"; tail -n 3 "$S/paced/server-$scene.txt"; mv -f "$S/paced/results/local-one-run.json" "$S/paced/results/rehearsal-$scene.json"
done
```

**description:** `Write the single-request test script and rehearse it locally with a pretend register`

**timeout:** `200000`

</details>

<details>
<summary>Output of tool call 1048 · 23:57:39</summary>

```text
################ rehearsal: all
before sending: the page's 8 files are the same as in commit a3d0a1a; 25 different numbers are in the text box; nothing sent yet

clicked Check once at 23:56:41 IST
requests to /api/lookup: 1, with 25 numbers; blocked: none
reply: HTTP 200, 25 results, 2873 bytes, private data in it: no, id -
found 5 | not found 20 | rate limited 0 | other unavailable 0   {"found":5,"not_found":20}
time from the click: format results 0.06 s, register answers 12.42 s; the request itself took 12.35 s
while waiting: "Checking the register for 25 entries…", button "Checking…" (off), 25 format results on the page
at the end: 25 entries: 25 with a valid format. 2 with a warning. | Register: 5 found, 20 not found.
page and reply agree on every number: yes
no number failed, so there was nothing to preserve
the 10 numbers answered in the failed test: 7 have the same answer now
browser errors: none
    1 L17110MH1973PLC019786 found         RELIANCE INDUSTRIES LIMITED
    2 AAA-0565              found         TERRA NOVA SUPPLY SERVICES LLP
    3 U99999MH2020PTC999999 not_found     Not available
    4 ZZZ-9999              not_found     Not available
    5 L27106CT1999PLC013756 not_found     Not available
    6 U14107ML2006PTC008239 found         A PRETEND COMPANY
    7 U99999DL9999PLC905030 found         ANOTHER PRETEND COMPANY
    8 U74999DL2099PTC123456 not_found     Not available
    9 AAA-0072              found         A PRETEND LLP
   10 U99999MH2020PTC999950 not_found     Not available
   11 U99999MH2020PTC999951 not_found     Not available
   12 U99999MH2020PTC999952 not_found     Not available
   13 U99999MH2020PTC999953 not_found     Not available
   14 U99999MH2020PTC999954 not_found     Not available
   15 U99999MH2020PTC999955 not_found     Not available
   16 U99999MH2020PTC999956 not_found     Not available
   17 U99999MH2020PTC999957 not_found     Not available
   18 U99999MH2020PTC999958 not_found     Not available
   19 U99999MH2020PTC999959 not_found     Not available
   20 U99999MH2020PTC999960 not_found     Not available
   21 U99999MH2020PTC999961 not_found     Not available
   22 U99999MH2020PTC999962 not_found     Not available
   23 U99999MH2020PTC999963 not_found     Not available
   24 U99999MH2020PTC999964 not_found     Not available
   25 U99999MH2020PTC999965 not_found     Not available

RESULT: PASS
script exit 0
pretend register: 25 requests, gaps 492 to 509 ms
CIN Checker is running at http://localhost:3999
Press Ctrl+C to stop.
################ rehearsal: refuse
before sending: the page's 8 files are the same as in commit a3d0a1a; 25 different numbers are in the text box; nothing sent yet

clicked Check once at 23:57:03 IST
requests to /api/lookup: 1, with 25 numbers; blocked: none
reply: HTTP 200, 25 results, 3053 bytes, private data in it: no, id -
found 5 | not found 5 | rate limited 15 | other unavailable 0   {"found":5,"not_found":5,"rate_limited":15}
time from the click: format results 0.06 s, register answers 6.11 s; the request itself took 6.05 s
while waiting: "Checking the register for 25 entries…", button "Checking…" (off), 25 format results on the page
at the end: 25 entries: 25 with a valid format. 2 with a warning. | Register: 5 found, 5 not found, 15 unavailable. The format results above are not affected.
page and reply agree on every number: yes
first failure: number 11; numbers answered before it and still on the page: 10 of 10; format results on the page: 25 of 25
the 10 numbers answered in the failed test: 7 have the same answer now
browser errors: none
    1 L17110MH1973PLC019786 found         RELIANCE INDUSTRIES LIMITED
    2 AAA-0565              found         TERRA NOVA SUPPLY SERVICES LLP
    3 U99999MH2020PTC999999 not_found     Not available
    4 ZZZ-9999              not_found     Not available
    5 L27106CT1999PLC013756 not_found     Not available
    6 U14107ML2006PTC008239 found         A PRETEND COMPANY
    7 U99999DL9999PLC905030 found         ANOTHER PRETEND COMPANY
    8 U74999DL2099PTC123456 not_found     Not available
    9 AAA-0072              found         A PRETEND LLP
   10 U99999MH2020PTC999950 not_found     Not available
   11 U99999MH2020PTC999951 unavailable  rate_limited Not available
   12 U99999MH2020PTC999952 unavailable  rate_limited Not available
   13 U99999MH2020PTC999953 unavailable  rate_limited Not available
   14 U99999MH2020PTC999954 unavailable  rate_limited Not available
   15 U99999MH2020PTC999955 unavailable  rate_limited Not available
   16 U99999MH2020PTC999956 unavailable  rate_limited Not available
   17 U99999MH2020PTC999957 unavailable  rate_limited Not available
   18 U99999MH2020PTC999958 unavailable  rate_limited Not available
   19 U99999MH2020PTC999959 unavailable  rate_limited Not available
   20 U99999MH2020PTC999960 unavailable  rate_limited Not available
   21 U99999MH2020PTC999961 unavailable  rate_limited Not available
   22 U99999MH2020PTC999962 unavailable  rate_limited Not available
   23 U99999MH2020PTC999963 unavailable  rate_limited Not available
   24 U99999MH2020PTC999964 unavailable  rate_limited Not available
   25 U99999MH2020PTC999965 unavailable  rate_limited Not available

RESULT: FAIL: data.gov.in refused at least one lookup
script exit 0
pretend register: 11 requests, gaps 497 to 505 ms
CIN Checker is running at http://localhost:3999
Press Ctrl+C to stop.
Register lookup: 15 of 25 unavailable (rate_limited: 15)
################ rehearsal: broken
before sending: the page's 8 files are the same as in commit a3d0a1a; 25 different numbers are in the text box; nothing sent yet

clicked Check once at 23:57:19 IST
requests to /api/lookup: 1, with 25 numbers; blocked: none
reply: HTTP 200, 25 results, 2878 bytes, private data in it: no, id -
found 5 | not found 19 | rate limited 0 | other unavailable 1   {"found":5,"not_found":19,"error":1}
time from the click: format results 0.05 s, register answers 12.92 s; the request itself took 12.86 s
while waiting: "Checking the register for 25 entries…", button "Checking…" (off), 25 format results on the page
at the end: 25 entries: 25 with a valid format. 2 with a warning. | Register: 5 found, 19 not found, 1 unavailable. The format results above are not affected.
page and reply agree on every number: yes
first failure: number 15; numbers answered before it and still on the page: 14 of 14; format results on the page: 25 of 25
the 10 numbers answered in the failed test: 7 have the same answer now
browser errors: none
    1 L17110MH1973PLC019786 found         RELIANCE INDUSTRIES LIMITED
    2 AAA-0565              found         TERRA NOVA SUPPLY SERVICES LLP
    3 U99999MH2020PTC999999 not_found     Not available
    4 ZZZ-9999              not_found     Not available
    5 L27106CT1999PLC013756 not_found     Not available
    6 U14107ML2006PTC008239 found         A PRETEND COMPANY
    7 U99999DL9999PLC905030 found         ANOTHER PRETEND COMPANY
    8 U74999DL2099PTC123456 not_found     Not available
    9 AAA-0072              found         A PRETEND LLP
   10 U99999MH2020PTC999950 not_found     Not available
   11 U99999MH2020PTC999951 not_found     Not available
   12 U99999MH2020PTC999952 not_found     Not available
   13 U99999MH2020PTC999953 not_found     Not available
   14 U99999MH2020PTC999954 not_found     Not available
   15 U99999MH2020PTC999955 unavailable  error Not available
   16 U99999MH2020PTC999956 not_found     Not available
   17 U99999MH2020PTC999957 not_found     Not available
   18 U99999MH2020PTC999958 not_found     Not available
   19 U99999MH2020PTC999959 not_found     Not available
   20 U99999MH2020PTC999960 not_found     Not available
   21 U99999MH2020PTC999961 not_found     Not available
   22 U99999MH2020PTC999962 not_found     Not available
   23 U99999MH2020PTC999963 not_found     Not available
   24 U99999MH2020PTC999964 not_found     Not available
   25 U99999MH2020PTC999965 not_found     Not available

RESULT: NEITHER A PASS NOR A FAIL: see above
script exit 0
pretend register: 26 requests, gaps 486 to 515 ms
CIN Checker is running at http://localhost:3999
Press Ctrl+C to stop.
Register lookup: 1 of 25 unavailable (http_503: 1)
```

</details>

### Claude · 30 December 2026, 23:57:44 IST

All three rehearsals reported the right result: pass, refused and mixed. Each time exactly one request left the page. Now the one real run on the Preview.

<details>
<summary>Tool call 1049 · PowerShell: Run the approved Preview test once, with the 25 numbers, through the page · 23:57:47</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"function runs in the last 25 minutes, before the test:"
cmd /c "vercel logs function-invocations --scope first-byte3 --project cin-checker --since 25m --limit 200 --json --records-only 2>nul" | Measure-Object -Line | ForEach-Object { "   " + $_.Lines }
"already run: " + (Test-Path ..\paced\results\ALREADY-RUN.txt)
"started " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
$env:BASE = 'https://cin-checker-git-hosting-test-first-byte3.vercel.app'
cmd /c "vercel env run --scope first-byte3 --project cin-checker -- node ..\paced\one-run.mjs 2>&1" | ForEach-Object { "$_" }
"script exit $LASTEXITCODE"
Remove-Item Env:BASE
"ended " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
"already run: " + (Test-Path ..\paced\results\ALREADY-RUN.txt)
"login token left in this shell: " + [bool]$env:VERCEL_OIDC_TOKEN
exit 0
```

**description:** `Run the approved Preview test once, with the 25 numbers, through the page`

**timeout:** `200000`

</details>

<details>
<summary>Output of tool call 1049 · 23:58:24</summary>

```text
function runs in the last 25 minutes, before the test:
   0
already run: False
started 2026-12-30 23:58:05

before sending: the page's 8 files are the same as in commit a3d0a1a; 25 different numbers are in the text box; nothing sent yet

clicked Check once at 23:58:11 IST
requests to /api/lookup: 1, with 25 numbers; blocked: none
reply: HTTP 200, 25 results, 3114 bytes, private data in it: no, id bom1::bom1::d6pmc-1798655289010-86fceb00c976
found 5 | not found 5 | rate limited 15 | other unavailable 0   {"found":5,"not_found":5,"rate_limited":15}
time from the click: format results 0.08 s, register answers 6.59 s; the request itself took 6.51 s
while waiting: "Checking the register for 25 entries…", button "Checking…" (off), 25 format results on the page
at the end: 25 entries: 25 with a valid format. 2 with a warning. | Register: 5 found, 5 not found, 15 unavailable. The format results above are not affected.
page and reply agree on every number: yes
first failure: number 11; numbers answered before it and still on the page: 10 of 10; format results on the page: 25 of 25
the 10 numbers answered in the failed test: 10 have the same answer now
browser errors: none
    1 L17110MH1973PLC019786 found         RELIANCE INDUSTRIES LIMITED
    2 AAA-0565              found         TERRA NOVA SUPPLY SERVICES LLP
    3 U99999MH2020PTC999999 not_found     Not available
    4 ZZZ-9999              not_found     Not available
    5 L27106CT1999PLC013756 not_found     Not available
    6 U14107ML2006PTC008239 found         MEGHALAYA ASTRO MINING PRIVATE LIMITED
    7 U99999DL9999PLC905030 found         COVENTRY GIT-O-MATEE (HARYANA) LTD.
    8 U74999DL2099PTC123456 not_found     Not available
    9 AAA-0072              found         ANNAPURNA EDUCARE LLP
   10 U99999MH2020PTC999950 not_found     Not available
   11 U99999MH2020PTC999951 unavailable  rate_limited Not available
   12 U99999MH2020PTC999952 unavailable  rate_limited Not available
   13 U99999MH2020PTC999953 unavailable  rate_limited Not available
   14 U99999MH2020PTC999954 unavailable  rate_limited Not available
   15 U99999MH2020PTC999955 unavailable  rate_limited Not available
   16 U99999MH2020PTC999956 unavailable  rate_limited Not available
   17 U99999MH2020PTC999957 unavailable  rate_limited Not available
   18 U99999MH2020PTC999958 unavailable  rate_limited Not available
   19 U99999MH2020PTC999959 unavailable  rate_limited Not available
   20 U99999MH2020PTC999960 unavailable  rate_limited Not available
   21 U99999MH2020PTC999961 unavailable  rate_limited Not available
   22 U99999MH2020PTC999962 unavailable  rate_limited Not available
   23 U99999MH2020PTC999963 unavailable  rate_limited Not available
   24 U99999MH2020PTC999964 unavailable  rate_limited Not available
   25 U99999MH2020PTC999965 unavailable  rate_limited Not available

RESULT: FAIL: data.gov.in refused at least one lookup
script exit 0
ended 2026-12-30 23:58:24
already run: True
login token left in this shell: False
```

</details>

### Claude · 30 December 2026, 23:58:56 IST

The run is done and the result is clear. Now I'll read Vercel's own logs for that request and confirm that nothing in the project or Production changed.

<details>
<summary>Tool call 1050 · PowerShell: Save Vercel's logs for the test and check that its settings are unchanged · 23:59:01</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
foreach ($kind in 'runtime', 'function-invocations', 'requests') {
  cmd /c "vercel logs $kind --scope first-byte3 --project cin-checker --since 25m --limit 1000 --json --records-only > ..\paced\logs\$kind.jsonl 2> ..\paced\logs\$kind.err"
  "${kind}: exit $LASTEXITCODE, " + (Get-Item "..\paced\logs\$kind.jsonl").Length + " bytes"
}
"=== deployments (newest first)"
cmd /c "vercel ls cin-checker --scope first-byte3 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'https|Error' } | Select-Object -First 5
"=== firewall settings and variable names (never values)"
cmd /c "vercel firewall status --scope first-byte3 --project cin-checker 2>&1" | ForEach-Object { "$_" } | Where-Object { $_.Trim() } | Select-Object -First 14
cmd /c "vercel env ls --scope first-byte3 --project cin-checker 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'DATA_GOV|No Environment|Error' }
"=== left running: headless Chrome " + @(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -match '--headless' }).Count + ", local servers " + @(Get-NetTCPConnection -LocalPort 3999,3000 -State Listen -ErrorAction SilentlyContinue).Count
exit 0
```

**description:** `Save Vercel's logs for the test and check that its settings are unchanged`

**timeout:** `180000`

</details>

<details>
<summary>Tool call 1051 · Bash: Confirm the project, GitHub and Production are unchanged, and look up earlier limit measurements · 23:59:06</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; date "+%d %b %Y %H:%M:%S"
echo "=== project compared with the start"; sha256sum -c "$S/paced/before.sha" 2>/dev/null | grep -vc ': OK$' | sed 's/^/   project files changed: /'; sha256sum -c "$S/paced/private-before.sha" 2>/dev/null | grep -vc ': OK$' | sed 's/^/   .env, Git index, branches changed: /'
git status --short --branch; echo "staged: $(git diff --cached --name-only | wc -l)"; echo "=== GitHub"; git ls-remote origin | cut -c1-7,41-
echo "=== Production compared with main"; for f in index.html styles.css js/app.js js/codes.js js/identifiers.js js/list.js js/results.js; do p=$f; [ "$f" = index.html ] && p=""; a=$(curl -s --max-time 20 "https://cin-checker-inky.vercel.app/$p" | sha256sum | cut -c1-16); b=$(git show "main:public/$f" | sha256sum | cut -c1-16); [ "$a" = "$b" ] && echo "   same    $f" || echo "   DIFFERS $f"; done; echo "   $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 https://cin-checker-inky.vercel.app/js/lookup.js)  js/lookup.js on Production"
echo "=== what our research measured about data.gov.in's limit"; grep -nEi "429|rate.?limit|per second|69 seconds|60 (lookups|requests)|in a row|refus" docs/research.md | cut -c1-420
echo "=== what the requirements now say about the pace"; grep -nE "API-10|burst|429|2 per second|half a second|500 ms" docs/requirements.md docs/architecture.md README.md | cut -c1-420
```

**description:** `Confirm the project, GitHub and Production are unchanged, and look up earlier limit measurements`

</details>

<details>
<summary>Tool call 1052 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\paced\results\preview.png · 23:59:07</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\paced\results\preview.png`

</details>

<details>
<summary>Output of tool call 1050 · 23:59:28</summary>

```text
now 2026-12-30 23:59:12
runtime: exit 0, 601 bytes
function-invocations: exit 0, 926 bytes
requests: exit 0, 21457 bytes
=== deployments (newest first)
  21m     first-byte3/cin-checker     https://cin-checker-4a943htko-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  6h      first-byte3/cin-checker     https://cin-checker-23vbqqqn1-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  12h     first-byte3/cin-checker     https://cin-checker-icargegid-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  12h     first-byte3/cin-checker     https://cin-checker-6xhfsji3z-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  13h     first-byte3/cin-checker     https://cin-checker-6dteh1dk1-first-byte3.vercel.app     ● Ready     Production (Current)     2s           pratham26-sr     
=== firewall settings and variable names (never values)

  Firewall        Enabled
  Bypass          Requires Pro or Enterprise
  Mitigations     Active
  Attack Mode     Off
  IP Blocks       0
  Rules           0 active, 0 inactive (0 total)
  Bot Protection  Off
  AI Bots         Allow
  OWASP           Off
 DATA_GOV_IN_API_KEY        Hidden    Secret    Preview         12h ago    
=== left running: headless Chrome 0, local servers 0
```

</details>

<details>
<summary>Output of tool call 1051 · 23:59:57</summary>

```text
30 Dec 2026 23:59:53
=== project compared with the start
   project files changed: 0
   .env, Git index, branches changed: 0
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
staged: 0
=== GitHub
be87d0a	HEAD
a3d0a1a	refs/heads/hosting-test
be87d0a	refs/heads/main
=== Production compared with main
   same    index.html
   same    styles.css
   same    js/app.js
   same    js/codes.js
   same    js/identifiers.js
   same    js/list.js
   same    js/results.js
   404  js/lookup.js on Production
=== what our research measured about data.gov.in's limit
17:- `mca.gov.in` and `www.data.gov.in` refused automated page access (HTTP 403). We did not try to bypass this, so no page on either site was read directly.
167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
242:| Rate limits | Unknown, so look up valid identifiers only, remove duplicates, run a few at a time and cap the batch size |
266:| **data.gov.in key is delayed or refused** | No names or LLP details | Register today; test it before building the lookup |
276:2. What are the rate limits?
406:### 10.7 Are there documented rate limits?
408:**No official documentation was found.** The API's error responses carry no rate-limit headers (**VERIFIED**). Everything else is UNVERIFIED:
410:- Two projects handle HTTP 429, "too many requests", so some limit probably exists [S14][S22].
414:The application should therefore look up only a few identifiers at once, and treat HTTP 429 as "register temporarily unavailable".
448:| 5 | Read `updated_date` and the response headers | Data date and rate limits |
482:| 8 | Rate limits | None documented, but **a limit exists** | Limit VERIFIED; threshold unknown |
557:### 11.9 Test 8: rate limits
562:| **Response headers** | `x-ratelimit-limit: -1` and `x-ratelimit-remaining: 0` on successful responses. These don't describe the limit we hit | VERIFIED |
563:| **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
565:| **Second measurement** | 60 lookups in 69 seconds did **not** trigger it | VERIFIED |
609:| Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
617:| All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
=== what the requirements now say about the pace
docs/requirements.md:212:- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
docs/requirements.md:346:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
docs/requirements.md:350:| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |
docs/requirements.md:359:| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
docs/requirements.md:368:**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The number of 500 ms is our judgement, because no limit is documented. It applies to one submission, which is one run of the backend. It is **not** a limit for all visitors together: each run spaces out only its o
docs/requirements.md:581:**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so severa
docs/requirements.md:698:| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
docs/requirements.md:706:| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |
docs/requirements.md:881:| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
docs/architecture.md:116:6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
docs/architecture.md:164:- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check. Different lists checked quickly one after another run side by side.
docs/architecture.md:269:| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
docs/architecture.md:278:**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run of the backend knows only its own requests. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, w
README.md:59:3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.
```

</details>

<details>
<summary>Output of tool call 1052 · 23:59:57</summary>

*[Image: image/png, 405 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Automatic message from Claude Code · 23:59:57</summary>

```text
[Image: original 1280x8332, displayed at 396x2576. Multiply coordinates by 3.23 to map to original image.]
```

</details>

### Claude · 31 December 2026, 00:00:00 IST

The page and the project look as they should. Last checks: what Vercel logged for this one request, and what `main` tells readers about the lookup, since that matters if it isn't released.

<details>
<summary>Tool call 1053 · Bash: Read the saved Vercel logs safely, and what main says about the lookup · 00:00:11</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/paced"; cat > read-logs.mjs <<'EOF'
// Reads the saved Vercel logs of the one run. Never prints a secret: it only says whether one is there.
import fs from "node:fs";
const key = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const forms = [key, encodeURIComponent(key), Buffer.from(key).toString("base64").replace(/=+$/, ""), key.slice(0, 16), key.slice(-16)];
const suspects = { "API key": (t) => forms.some((f) => t.includes(f)), "login token": (t) => /eyJ[\w-]{10,}\.[\w-]{10,}/.test(t), "register address": (t) => /api\.data\.gov\.in/i.test(t), "submitted CIN or LLPIN": (t) => /\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b|\b[A-Z]{3}-\d{4}\b/.test(t) };
const ist = (t) => new Date(Date.parse(t) + 5.5 * 3600e3).toISOString().slice(11, 23), run = JSON.parse(fs.readFileSync("results/preview-one-run.json", "utf8")), myId = run.reply.id.split("::").pop();
const load = (kind) => { const text = fs.readFileSync(`logs/${kind}.jsonl`, "utf8"); console.log(`\n=== ${kind}: secrets or numbers in it: ${Object.entries(suspects).filter(([, t]) => t(text + fs.readFileSync(`logs/${kind}.err`, "utf8"))).map(([n]) => n).join(", ") || "none"}`); return text.split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l)); };
for (const r of load("runtime")) console.log("  ", ist(r.timestamp ?? r.time), r.level ?? "", JSON.stringify(r.message ?? r.text ?? r).slice(0, 300), "| request is mine:", JSON.stringify(r).includes(myId), "| deployment:", r.deploymentId ?? "-");
for (const r of load("function-invocations")) console.log("  ", ist(r.timestamp), r.requestMethod, r.requestPath, "HTTP", r.httpStatus, "| function", r.functionDurationMs, "ms |", r.functionStartType, "start, cold", r.coldStartDurationMs, "ms |", r.functionRegion, r.runtime, "| error:", JSON.stringify(r.errorCode), "| mine:", r.requestId === myId, "| deployment:", r.deploymentId ?? "-");
const tally = {}; const requests = load("requests"); for (const r of requests) { const k = `${r.environment} ${r.requestMethod} ${r.requestPath} ${r.httpStatus} ${/Headless/.test(r.clientUserAgent) ? "(Chrome test)" : /node|undici/i.test(r.clientUserAgent) ? "(comparison with the commit)" : /curl/.test(r.clientUserAgent) ? "(curl check)" : "(other)"}`; tally[k] = (tally[k] ?? 0) + 1; }
console.log(`   ${requests.length} requests in 25 minutes; to /api: ${requests.filter((r) => /^\/api/.test(r.requestPath)).length}; status 400 or higher: ${requests.filter((r) => r.httpStatus >= 400).map((r) => `${r.httpStatus} ${r.requestPath}`).join(", ") || "none"}`); for (const [k, n] of Object.entries(tally).sort()) console.log(`   ${n} x ${k}`);
console.log("\n=== the page during the check"); for (const [at, text, count] of run.seen) console.log(`   ${((at - run.clickedAt) / 1000).toFixed(2)} s | ${count} results | ${text}`); console.log("   request timing", JSON.stringify(run.timing), "| browser errors", JSON.stringify(run.errors));
EOF
node read-logs.mjs
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo; echo "=== what main tells readers about the register lookup"; for f in README.md CLAUDE.md docs/architecture.md docs/requirements.md; do echo "--- $f on main"; git show main:$f | grep -nEi "lookup|look up|register|data\.gov" | cut -c1-260 | head -$([ $f = README.md ] && echo 40 || echo 12); done
```

**description:** `Read the saved Vercel logs safely, and what main says about the lookup`

</details>

<details>
<summary>Tool call 1054 · Bash: Compare both runs and re-read our earlier measurements of the limit · 00:00:14</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n '553,572p' docs/research.md | cut -c1-700; echo ...; node -e '
const fs=require("fs"); const S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/"; const a=JSON.parse(fs.readFileSync(S+"preview/results/preview-page.json","utf8")).replies.find(r=>r.results.length===25), b=JSON.parse(fs.readFileSync(S+"paced/results/preview-one-run.json","utf8")).reply;
const first=(r)=>r.results.findIndex(x=>x.reason==="rate_limited")+1; console.log("first refused number: without pacing", first(a), "| with pacing", first(b)); console.log("time to the reply: without pacing", a.ms, "ms | with pacing", b.at - JSON.parse(fs.readFileSync(S+"paced/results/preview-one-run.json","utf8")).sent[0].at, "ms");'
```

**description:** `Compare both runs and re-read our earlier measurements of the limit`

</details>

<details>
<summary>Output of tool call 1053 · 00:00:17</summary>

```text
=== runtime: secrets or numbers in it: none
   23:58:15.478 error "Register lookup: 15 of 25 unavailable (rate_limited: 15)" | request is mine: true | deployment: dpl_HBYi4r8Tm4v311pGfaq7E2uskgMu

=== function-invocations: secrets or numbers in it: none
   23:58:09.010 POST /api/lookup HTTP 200 | function 6037 ms | cold start, cold 418 ms | bom1 nodejs24.x | error: "" | mine: true | deployment: dpl_HBYi4r8Tm4v311pGfaq7E2uskgMu

=== requests: secrets or numbers in it: none
   37 requests in 25 minutes; to /api: 2; status 400 or higher: 404 /api/lookup
   1 x preview GET / 200 (Chrome test)
   1 x preview GET / 200 (comparison with the commit)
   1 x preview GET /js/app.js 200 (Chrome test)
   1 x preview GET /js/app.js 200 (comparison with the commit)
   1 x preview GET /js/codes.js 200 (Chrome test)
   1 x preview GET /js/codes.js 200 (comparison with the commit)
   1 x preview GET /js/identifiers.js 200 (Chrome test)
   1 x preview GET /js/identifiers.js 200 (comparison with the commit)
   1 x preview GET /js/list.js 200 (Chrome test)
   1 x preview GET /js/list.js 200 (comparison with the commit)
   1 x preview GET /js/lookup.js 200 (Chrome test)
   1 x preview GET /js/lookup.js 200 (comparison with the commit)
   1 x preview GET /js/results.js 200 (Chrome test)
   1 x preview GET /js/results.js 200 (comparison with the commit)
   1 x preview GET /styles.css 200 (Chrome test)
   1 x preview GET /styles.css 200 (comparison with the commit)
   1 x preview POST /api/lookup 200 (Chrome test)
   1 x production GET / 200 (Chrome test)
   1 x production GET / 200 (curl check)
   1 x production GET / 304 (Chrome test)
   1 x production GET /api/lookup 404 (curl check)
   1 x production GET /js/app.js 200 (Chrome test)
   1 x production GET /js/app.js 200 (curl check)
   1 x production GET /js/app.js 304 (Chrome test)
   1 x production GET /js/codes.js 200 (Chrome test)
   1 x production GET /js/codes.js 304 (Chrome test)
   1 x production GET /js/identifiers.js 200 (Chrome test)
   1 x production GET /js/identifiers.js 200 (curl check)
   1 x production GET /js/identifiers.js 304 (Chrome test)
   1 x production GET /js/list.js 200 (Chrome test)
   1 x production GET /js/list.js 200 (curl check)
   1 x production GET /js/list.js 304 (Chrome test)
   1 x production GET /js/results.js 200 (Chrome test)
   1 x production GET /js/results.js 200 (curl check)
   1 x production GET /js/results.js 304 (Chrome test)
   1 x production GET /styles.css 200 (Chrome test)
   1 x production GET /styles.css 304 (Chrome test)

=== the page during the check
   0.00 s | 0 results | click
   0.08 s | 25 results | Checking the register for 25 entries…
   6.59 s | 25 results | Register: 5 found, 5 not found, 15 unavailable. The format results above are not affected.
   request timing [{"duration":6507,"firstByte":6505}] | browser errors []

=== what main tells readers about the register lookup
--- README.md on main
18:> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The app does not look anything up in a government register.
93:The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
--- CLAUDE.md on main
22:- Looking up identifiers in the data.gov.in register
26:The core must work without these. Checking the format and finding a register record are always reported separately.
43:- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
49:  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the f
50:- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
57:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
97:| `api/` | The backend function that receives lookup requests |
98:| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
--- docs/architecture.md on main
13:2. **One small backend function** that looks up valid identifiers in the government register.
16: Visitor's browser                         Our backend (Mumbai)         data.gov.in
20:│    → show results at once    │          │ 5. Look up, at most  │     │          │
21:│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
49:| Calling data.gov.in from the browser | Would expose the API key to every visitor |
60:│       ├── list.js         Checks a whole list and chooses what to look up
62:│       ├── results.js      Combines decoded and register details
65:│   └── lookup.js           The backend function: checks the request, returns results
67:│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
84:           identifiers to look up
92:- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
111:3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
--- docs/requirements.md on main
29:| Register | The Company Master Data dataset on data.gov.in. It is a dated copy of MCA's records, not the live register |
30:| Lookup | One request to the data.gov.in API for one identifier |
32:| Register existence | Whether the identifier has a record in the register copy. Needs a lookup |
33:| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer |
34:| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure and not an answer |
38:| Decoded | Worked out from the characters of the CIN, without a lookup |
39:| Error | The identifier is not correctly formed. No lookup happens |
40:| Warning | Something looks unusual, but the identifier may be genuine. The lookup still happens |
51:| Look up the register | **[D]** Our addition |
52:| Show the entity's name and status | **[D]** Our addition, from the register |
54:The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
56:**The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.
```

</details>

<details>
<summary>Output of tool call 1054 · 00:00:21</summary>

```text
- **Evidence:** none of the 154 datasets listed under the Ministry of Corporate Affairs mentions LLPs in its title. The only two titles on the platform matching "LLP" are statistics, not registers.
- **The company catalog:** it holds 128 datasets, and **only one is active**: the one we use. The others are old copies dated 2015 to 2021.
- **Status:** VERIFIED for titles. We did not open every dataset. This is not a problem, because LLPs are in the company dataset.

### 11.9 Test 8: rate limits

| | Finding | Status |
|---|---|---|
| **Documented** | No official limit found | n/a |
| **Response headers** | `x-ratelimit-limit: -1` and `x-ratelimit-remaining: 0` on successful responses. These don't describe the limit we hit | VERIFIED |
| **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
| **Recovery** | Working again when next checked, within minutes. The exact time was not measured | VERIFIED |
| **Second measurement** | 60 lookups in 69 seconds did **not** trigger it | VERIFIED |

- **Limitation:** the threshold is unknown and is not a simple fixed number per minute. We stopped rather than keep testing a public service.

### 11.10 Problem found: requests sometimes hang

Successful lookups usually took 0.3 to 0.6 seconds. Some requests never answered:

...
first refused number: without pacing 11 | with pacing 11
time to the reply: without pacing 1553 ms | with pacing 6507 ms
```

</details>

### Claude · 31 December 2026, 00:01:07 IST

The evidence is complete. I'll save one note to my own memory, outside your project, so this one-time run is never repeated by accident.

<details>
<summary>Tool call 1055 · Read: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md · 00:01:08</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md`

</details>

<details>
<summary>Output of tool call 1055 · 00:01:08</summary>

```text
1	---
2	name: finish-not-polish
3	description: "Final stage of CIN Checker (from 30 December 2026): finish and submit, no new features and no refinements for theoretical edge cases"
4	metadata:
5	  node_type: memory
6	  type: feedback
7	  originSessionId: 3c759f69-3eb9-4efb-8191-9ae5bbc523eb
8	  modified: 2026-12-30T17:58:29.459Z
9	---
10	
11	From 30 December 2026 the developer wants to finish CIN Checker and submit it. Do not add features or refinements, and do not refine for theoretical edge cases. Change tests only for an actual defect. The 500 ms pacing for each run of the backend is accepted, and `src/register.js` stays as it is.
12	
13	**Why:** the deadline is 31 December 2026, 11:59 PM IST, and each extra round costs the developer review time.
14	
15	**How to apply:** report a real defect or a false statement in the documents, but not small imperfections. Always keep what the submission needs separate from what only a Production release needs. Approvals still apply, see [[approval-gates]].
16	
```

</details>

<details>
<summary>Tool call 1056 · Write: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md · 00:01:11</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md`

**content:**

```text
---
name: paced-preview-test
description: The single approved Preview test of the paced register lookup is used up and failed (30 December 2026, 23:58 IST); do not run it again
metadata:
  type: project
---

The developer approved exactly one real Preview test of the paced lookup (commit `a3d0a1a`, 25 numbers). It ran on 30 December 2026 at 23:58 IST and **failed**: data.gov.in refused the 11th number, so 10 were answered and 15 were rate limited. The test without pacing, at 21:37 the same day, was also refused at the 11th number. So starting 2 requests per second did not fix the limit.

**Why:** the developer said "Run this test only once. Do not repeat it, even if it fails." Real requests also use up the shared data.gov.in limit.

**How to apply:** do not repeat the test or send other real requests without new approval. I recommended submitting the current Production version without the lookup, because FileSure's brief never asks for one. The developer has not decided yet, so ask before acting on it. See [[finish-not-polish]] and [[approval-gates]].

```

</details>

<details>
<summary>Output of tool call 1056 · 00:01:12</summary>

```text
File created successfully at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md
```

</details>

<details>
<summary>Tool call 1057 · Edit: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md · 00:01:13</summary>

**replace_all:** `false`

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md`

**old_string:** `- [Finish, not polish](finish-not-polish.md) — final stage from 30 December 2026: no new features or refinements, separate submission from release steps`

**new_string:**

```text
- [Finish, not polish](finish-not-polish.md) — final stage from 30 December 2026: no new features or refinements, separate submission from release steps
- [Paced Preview test](paced-preview-test.md) — the one approved real test failed at the 11th number; do not repeat it, release decision still open
```

</details>

<details>
<summary>Output of tool call 1057 · 00:01:13</summary>

```text
The file C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md has been updated successfully. (note: the file had been modified on disk since you last read it — the edit applied cleanly, but the file contains other changes not in your context. Read it before edits that depend on surrounding content.)
```

</details>

<details>
<summary>Tool call 1058 · Bash: Check the memory index, the Git state and one sentence on main · 00:01:17</summary>

**command:**

```bash
cat "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/memory/MEMORY.md"; echo "---"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; git status --short --branch; echo "HEAD $(git rev-parse --short HEAD), main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main)"; echo "--- CLAUDE.md on main, lines 50 and 57"; git show main:CLAUDE.md | sed -n '50p;57p' | cut -c1-300
```

**description:** `Check the memory index, the Git state and one sentence on main`

</details>

<details>
<summary>Output of tool call 1058 · 00:01:23</summary>

```text
- [Approval gates](approval-gates.md) — what needs the developer's approval first: Git, Vercel, approved wording, chat export
- [Finish, not polish](finish-not-polish.md) — final stage from 30 December 2026: no new features or refinements, separate submission from release steps
- [Paced Preview test](paced-preview-test.md) — the one approved real test failed at the 11th number; do not repeat it, release decision still open
---
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
HEAD a3d0a1a, main be87d0a, origin/main be87d0a
--- CLAUDE.md on main, lines 50 and 57
- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
```

</details>

### Claude · 31 December 2026, 00:01:30 IST

**The test failed, so I don't recommend releasing the lookup to Production.** data.gov.in refused the 11th number, exactly where it did in the first test. The pacing didn't fix the problem.

## Result
I submitted the same 25 numbers once through the Preview page, at 23:58 on 30 December. Vercel confirmed that the Preview was running `a3d0a1a`.

| | Result |
|---|---|
| Found in the register | 5 |
| Not found | 5 |
| Rate limited | 15 |
| Other unavailable | 0 |
| Total time | 6.6 seconds from the click |
| Earlier results kept | Yes, all 10, and all 25 format results |
| Browser errors | None |
| Vercel errors | No crash or timeout: one function run, HTTP 200 |

- **Why 15, and why only 6.6 seconds:** after data.gov.in refused number 11, the backend stopped as designed. It marked the remaining numbers as rate limited too.
- **Vercel's log:** it has one message, written by our own code: `Register lookup: 15 of 25 unavailable (rate_limited: 15)`. It contains no key, token or submitted number.

## What this means
I expected the slower pace to help, and it didn't. The first 10 lookups took about 5 seconds instead of 1.5, but the refusal came at the same number. So the limit seems to depend on how many lookups are sent, not just how fast. That is my reading, not a documented rule.

We don't know how long a refusal lasts, or whether it counts our key or Vercel's servers. On 29 December, 60 lookups in 69 seconds from your computer were not refused ([docs/research.md:565](docs/research.md#L565)).

## Is it safe to release?
**No. It does no harm, but it isn't reliable.** Format results stay correct, and nothing crashed or leaked. But:

- **Long lists:** anyone who pastes more than about 10 valid numbers will probably get incomplete register results.
- **Several visitors:** everyone shares one key, so one person's check could use up the limit for the next, including FileSure's reviewers.

Allowing only 10 numbers per check might help, but it needs code changes and more real tests. I wouldn't start that on deadline day.

## Recommendation
**Submit the current live version and leave the lookup on `hosting-test`.** The brief never asks for a lookup. The cost is that LLPs keep showing "Not available" for state and year, with the reason.

The README on `main` already says the app doesn't look anything up. The `main` version of [CLAUDE.md](CLAUDE.md) is out of date, though: it says the page runs only on your computer and hosting hasn't started. I can correct that if you approve.

The project, `main`, Production and Vercel's settings are unchanged. Before the real run, I rehearsed on your computer with a pretend register, which sent nothing to data.gov.in.

**Your decision:** shall we submit without the lookup? If so, what remains is the AI chats, the video and sending everything to FileSure.
