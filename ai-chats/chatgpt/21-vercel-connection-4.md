# Vercel Connection (4)

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 30 December 2026, 21:20:15 IST |
| Messages | 10 from the user, 11 from ChatGPT |
| Share link | <https://chatgpt.com/share/6b35f120-9a04-83ee-9766-06e65f7fdad8> |
| Conversation ID | `6b352837-8e98-83ec-ba1f-96f8d8237c1f` |

Exported with a browser extension on 31 December 2026. The export does not contain times for single messages. Everything below the line is the export, unchanged.

---

ASSISTANT

Follow these steps in Vercel:

### Open the function logs

1. Go to [Vercel Dashboard](<https://vercel.com/dashboard>)\.
2. Open your **CIN Checker** project.
3. Click **Deployments** in the top navigation/sidebar.
4. Find the Preview deployment associated with commit `f24b291`.
5. Click that deployment.
6. Open the **Functions** tab (or **Functions** section).
7. Select **`/api/lookup`**.
8. Open its **Logs** or **Runtime Logs** view.

### Apply filters

If the logs view has filters, use:

- **Environment:** Preview
- **Function:** `/api/lookup`
- **Time range:** Last 1 hour (or custom range around your test at approximately 20:54 IST).

### What to share

Send me a screenshot showing:

- Invocation timestamp
- Function status (success/error)
- HTTP status, if available
- Any error messages

**Privacy:** Before sharing, check that no API key, authorization header, or secret appears in the screenshot. Don't click or expose environment variables.

If you can't find the Functions tab, send me a screenshot of your deployment details page and I'll guide you from there.

---

USER

continuing here.

---

ASSISTANT

Yes, let's continue from the exact point we stopped.

**Current FileSure status (30 December, \~9:20 PM IST):**

- (Preview lookup working) Reliance and Terra Nova found; invalid CIN rejected; future-year warning displayed.
- Commit `f24b291` is pushed to `hosting-test`.
- Vercel Preview deployment is Ready.
- `main` and Production remain untouched at `be87d0a`.
- API key remains Preview-only.

### Our immediate next step: inspect Vercel Runtime Logs

Go to:

1. [Vercel Dashboard](<https://vercel.com/dashboard>)
2. Open **CIN Checker**.
3. Click **Logs** in the project navigation.
4. Select **Runtime Logs** \(not Build Logs).
5. Set environment to **Preview**.
6. Filter for function/path `/api/lookup`.
7. Set time range around when you ran the example lookup.

Look for successful invocations, HTTP status, errors and unexpected repeated requests.

**Send me a screenshot of the logs.** Hide any secrets or authorization headers.

We'll verify the logs before moving to broader Preview testing. No code changes, commits or Production deployment yet.

---

USER

Skip to content

Find
F

Logs
Filters

Timeline

Combobox Menu
Last 30 minutes

Environment
1

Route

Request Path

Status Code

Error Code

Start Type

Host

Request Method

Region

Function Region

Runtime

User Agent

Deployment ID

Avatar for pratham26-sr
pratham26-sr

Logs
environment:preview 

Time
Status
Method
Route
Dec 30 20:59:36.25
200
POST
/api/lookup
No more logs to show within selected timeline

Logs
Details

POST
200
Invocation
Network

Compute
Invocation

Timestamp
Dec 30, 2026 20:59:36.254

Invocation ID
hvc_bom1_164fa3a0_5116629d7f6c465c9cbbdabae85d27ce

Duration
506ms

Time to First Byte
501ms
Instance

Start Type
Cold

Cold Start Duration
398ms

Active CPU
185ms

Billed Duration
504ms

Memory Used
188 MB / 2048 MB
HTTP

Status
200
OK

Method
POST

Path
/api/lookup

Domain
cin-checker-git-hosting-test-first-byte3.vercel.app

Request ID
tft5f-1798644576254-3e45b452c8f1
Routing

Route
/api/lookup

Path Type
Streaming Function
Client

User Agent
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36
Execution

Source
function

Runtime
nodejs24.x

Function Region
bom1

Edge Region
bom1
Deployment

Environment
preview

Deployment ID
dpl_vUXcthjAVzQeR1bq8ZFsBrXzRBRh

Project ID
prj_PmlqN8oRrRuREPYQL6XY0R2Q4U0X
21:03:00

---

ASSISTANT

Excellent. This is a **successful Vercel Preview backend invocation**.

(HTTP 200 — Success)

### Log verification

| Check | Observed | Result |
|--------|--------|--------|
| Route | `POST /api/lookup` | (Pass) |
| HTTP status | 200 OK | (Pass) |
| Environment | Preview | (Pass) |
| Function region | Mumbai (`bom1`\) | (Pass) |
| Runtime | Node.js 24 | (Pass) |
| Duration | 506 ms | (Pass) |
| Cold start | 398 ms | (Pass) |

The invocation confirms that:

- Vercel routed the request to the correct backend function.
- The function started and completed successfully.
- The Preview deployment is running on the intended Node.js runtime in Mumbai.

### One remaining check

This log does **not** establish whether the API key was absent from all logs, or whether there were duplicate invocations.

Please do one more thing:

1. Keep the same invocation selected.
2. Open **Network** in the details panel.
3. Check whether request or response headers expose any API key or authorization value.
4. Don't copy or share secret values if you see any.

Also, don't worry about the `Cold` start; that's normal for a function that hasn't recently been used.

### My assessment

The first real Preview lookup has passed both the user-facing test and the backend invocation test.

Next we'll check secret handling and then decide whether additional Preview tests are needed. **No Production deployment yet.**

---

USER

no api keys exposed. all good

---

ASSISTANT

Great. That confirms the inspected invocation's Network details did not expose the API key.

(Preview smoke test passed)

### Current verification status

- [x] Preview deployment Ready.
- [x] `/api/lookup` successfully invoked.
- [x] HTTP 200 OK.
- [x] Correct Mumbai region (`bom1`\).
- [x] Node.js 24 runtime.
- [x] Reliance lookup successful.
- [x] Terra Nova LLP lookup successful.
- [x] Invalid CIN rejected.
- [x] Future-year warning displayed.
- [x] No API key visible in inspected Network details.

This is a successful **smoke test**, not yet a complete production-readiness assessment.

### What I recommend next

Before Production, we should test a few failure scenarios on Preview:

1. Identifier not found.
2. Multiple repeated identifiers.
3. Too many identifiers / oversized request.
4. Upstream timeout or unavailable response.
5. Rate limiting and duplicate-request behaviour.

Then review the temporary `/api/hosting-check` endpoint and remove it before the Production merge.

**Important:** Keep `main` and Production untouched for now. We still need to verify the remaining safeguards and prepare the Production-only API key configuration.

---

USER

okay then give a prompt for this

---

ASSISTANT

Give Claude this prompt. It will perform a **Preview failure-scenario test review**, without changing code or touching Production.

> **writing · standard**
>
> The initial Vercel Preview smoke test passed.
>
> Commit: `f24b291`
> Branch: `hosting-test`
> Preview deployment: `https://cin-checker-git-hosting-test-first-byte3.vercel.app`
>
> The following have already been verified:
> - `/api/lookup` returned HTTP 200.
> - Function ran in Mumbai (`bom1`) on Node.js 24.
> - Reliance Industries lookup succeeded.
> - Terra Nova Supply Services LLP lookup succeeded.
> - Invalid CIN was rejected.
> - Future-year warning displayed correctly.
> - No API key was visible in the inspected invocation's Network details.
>
> ## Objective
>
> Prepare and execute a controlled Preview test plan for the remaining failure scenarios.
>
> ### 1. First inspect the implementation and approved requirements
>
> Read:
> - `docs/requirements.md`
> - `docs/architecture.md`
> - `api/lookup.js`
> - `src/register.js`
> - `public/js/lookup.js`
> - Relevant tests.
>
> Identify the exact expected behaviour for each scenario before testing. Do not invent expected outcomes.
>
> ### 2. Test these scenarios on Preview
>
> Use the existing Preview deployment. Test only with appropriate test identifiers and bounded requests.
>
> **A. Identifier not found**
> - Submit a correctly formatted identifier that is not present in the register.
> - Confirm the result says not found without claiming that the company or LLP does not exist.
> - Confirm decoded identifier details remain available.
>
> **B. Repeated identifiers**
> - Submit the same valid identifier more than once.
> - Check the displayed results and whether the frontend avoids unnecessary duplicate lookups.
> - Check the backend behaviour against the approved requirements.
>
> **C. Request limits**
> - Test the maximum allowed number of identifiers.
> - Test more than the allowed number.
> - Test an oversized request.
> - Confirm the server rejects invalid requests safely and returns the expected response.
>
> **D. Upstream failure**
> - Inspect whether a safe, controlled way exists to test timeout or unavailable upstream responses.
> - Do not deliberately overload data.gov.in or generate repeated real upstream requests.
> - Prefer existing automated tests or controlled mocks for failure simulation.
> - If Preview cannot safely simulate the failure, report it as not tested rather than pretending it passed.
>
> **E. Rate limiting and duplicate requests**
> - Inspect the implementation and current Vercel configuration.
> - Determine which limits are enforced by the application and which require Vercel configuration.
> - Do not generate high-volume traffic.
> - Do not change Vercel settings.
>
> ### 3. Logs and secrets
>
> After the Preview tests:
> - Inspect `/api/lookup` Runtime Logs.
> - Check statuses, duration and unexpected duplicate invocations.
> - Check that no API key or authorization secret appears in inspected logs.
> - Do not expose, copy or print any secret value.
>
> ### 4. Temporary endpoint review
>
> Inspect `api/hosting-check.js` and its `vercel.json` configuration.
>
> Do not remove it yet. Report:
> - Why it exists.
> - Whether it is still needed.
> - Whether it should be removed before Production.
> - Any tests or documentation that depend on it.
>
> ### 5. Final report
>
> Provide a table with each scenario, test method, expected result, observed result and PASS / FAIL / NOT TESTED status.
>
> Also report:
> - Any bugs or release blockers.
> - Which tests were real Preview tests and which were local mocked tests.
> - Any recommended fixes.
> - Complete Git status.
> - Current branch and commit.
>
> ## Strict boundaries
>
> - Do not edit code or documentation.
> - Do not stage, commit, push, merge or deploy.
> - Do not change Vercel settings or environment variables.
> - Do not contact data.gov.in except for the minimal real lookups necessary for safe Preview testing.
> - Do not expose the API key.
> - Do not touch `main` or Production.
> - Do not remove the temporary endpoint.
>
> Stop after the report and wait for my approval.

**Important:** This keeps Claude in testing and auditing mode. We will decide on fixes only after seeing the results.

---

USER

The Preview passed every scenario I could test there except one: with 25 numbers, only 10 got a register answer. data.gov.in refused the other 15 as "too many requests" (HTTP 429). Our code handled the refusal as the requirements say, but visitors with longer lists will notice it.

Nothing changed in the project, Git, Vercel's settings or Production.

## Results

"Real" means the request reached the deployed backend.

| Scenario                                                           | Method                                         | Expected                                                                              | Observed                                                                | Status            |
| ------------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------- |
| **A.** Company, LLP and Chhattisgarh company not in the register   | Preview, real                                  | "Not in the register copy", with no claim that it doesn't exist; decoded details stay | As expected for all three                                               | PASS              |
| **B.** Same CIN three times on the page                            | Preview, real                                  | Three results, one lookup                                                             | One request, even after three quick clicks                              | PASS              |
| **B.** Same LLPIN three times, sent directly to the backend        | Preview, real                                  | One shared result                                                                     | One result                                                              | PASS              |
| **C.** 30 different numbers pasted                                 | Preview, real                                  | First 25 sent, other 5 "lookup limit reached"                                         | As expected                                                             | PASS              |
| **C.** All 25 looked up                                            | Preview, real                                  | 25 is low enough to avoid a block (requirements.md:212)                               | 10 answered, 15 refused                                                 | **FAIL**          |
| **C.** Exactly 50 entries; exactly 2,000 bytes                     | Preview, real, no lookups                      | Accepted                                                                              | 200 for both                                                            | PASS              |
| **C.** 26 valid numbers, 51 entries, 2,001 bytes, 100,000 bytes    | Preview, real, no lookups                      | 400, 400, 413, 413                                                                    | As expected                                                             | PASS              |
| **C.** Not JSON, broken JSON, empty list, GET                      | Preview, real, no lookups                      | 415, 400, 400, 405                                                                    | As expected                                                             | PASS              |
| **D.** data.gov.in refuses more requests                           | Preview, real, unplanned                       | Stop, keep earlier answers, explain                                                   | As expected                                                             | PASS              |
| **D.** Timeouts, server errors and lost connections at data.gov.in | Preview                                        | One retry, then "unavailable"; stop after 30 seconds                                  | No safe way to cause these there                                        | NOT TESTED        |
| **D.** The same failures                                           | Local, pretend register                        | Same as above                                                                         | All 8 failure cases correct; 25 hanging lookups stopped at 30.0 seconds | PASS (local only) |
| **D.** Page gets an error, no reply or a late reply                | Preview page, replies simulated in the browser | Approved messages; format results stay                                                | As expected; it stopped waiting after 34.9 seconds                      | PASS (simulated)  |
| **E.** Duplicate requests                                          | Preview, real                                  | None                                                                                  | 16 test requests, 16 function runs                                      | PASS              |
| **E.** Limit on requests per visitor                               | Read the settings                              | A firewall rule before Production                                                     | No rule exists                                                          | NOT TESTED        |

The automated tests also pass locally: 409 passed and 1 skipped, as before.

## The failed test

- **What happened:** the backend sent roughly 12 requests in 1.4 seconds before it was refused. I worked that out from the code, because the logs don't count them.
- **What visitors see:** all format results stay correct. Lines 11 to 25 say the register is receiving too many requests and to try again in a few minutes.
- **Why it's new:** the largest earlier real run I can find through this backend had 6 numbers. In our research, 60 lookups in 69 seconds were not refused.
- **Still unknown:** whether data.gov.in counts speed, our key or the server's address, and how long a refusal lasts. I didn't repeat the test.

## Logs and secrets

- **Function runs:** 17, all in Mumbai with no crashes. They are my 16 requests plus one check of `/api/lookup.js`.
- **Statuses:** 200 (7), 400 (4), 405 (2), 413 (3) and 415 (1), all as planned.
- **Duration:** 6–33 ms without a lookup, and 0.8–1.4 seconds with lookups.
- **Messages:** only one, `Register lookup: 15 of 25 unavailable (rate_limited: 15)`.
- **Secrets:** no API key, login token or submitted number appears in these logs. I can't see the dashboard's Network details from the command line.

## Who enforces which limit

- **Our code:** 2,000 bytes, 50 entries and 25 different numbers per request; 3 lookups at once; 30 seconds in total; stopping when refused.
- **`vercel.json`:** 40 seconds per run, and the Mumbai region.
- **Nobody yet:** how many requests one visitor can send. This needs a Vercel firewall rule, and the free plan allows one.

The rule should cover every address that starts with `/api/lookup`, because `/api/lookup.js` also reaches the function.

## Temporary endpoint

- **Why it exists:** api/hosting-check.js was made to prove that Mumbai can reach data.gov.in.
- **Still needed?** No, `/api/lookup` has now shown that itself.
- **Remove before Production?** Yes, together with its entry in vercel.json, because Vercel reports an error for an entry without a file.
- **What depends on it:** no tests; the full suite passes on a copy without it. It is mentioned in README.md:148, README.md:172, CLAUDE.md:54 and architecture.md:67.

## Before Production

**Blockers for the lookup:**

1. Add the firewall rule.
2. Add the API key to the Production settings, then redeploy.
3. Remove the temporary endpoint.

**Recommended fixes:**

1. **Slow the lookups to about 2 per second.** A list of 25 would take about 13 seconds instead of 1.5, and format results would still appear at once. I expect this to help but can't promise it, so it needs one more Preview run. Several visitors at once could still be refused.
2. **Update the documents.** README.md:53, README.md:172, CLAUDE.md:55, architecture.md:299 and architecture.md:308 still say the lookup hasn't run on Vercel.

## Git

Branch `hosting-test`, commit `f24b291`. Nothing is staged or modified, and `main` is still `be87d0a`.
```
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py

```

## Your decision

Shall I prepare the slower lookups as a small, uncommitted change for you to review? I recommend it, because anyone who pastes more than about 10 valid numbers may hit this limit. If time gets short, the current version is still safe to use, because it tells visitors what happened.

---

ASSISTANT

**Yes. I approve preparing the slower lookup change.**

The 25-number test exposed a real usability issue. The application handled the upstream refusal safely, but a user shouldn't routinely get 15 unavailable results when submitting a list of 25.

I agree with trying approximately **2 upstream request starts per second**. However, this is a mitigation, not a guaranteed fix: separate Preview invocations may still overlap and trigger the upstream limit.

Give Claude this prompt:

> **writing · standard**
>
> Prepare a small, uncommitted change to reduce the likelihood of data.gov.in rate limiting.
>
> ## Context
>
> Current commit: `f24b291`
> Branch: `hosting-test`
>
> The real Preview test of 25 different valid identifiers returned:
> - 10 successful register results.
> - 15 `rate_limited` results from data.gov.in.
> - The backend handled the refusals correctly and preserved the format results.
>
> The current implementation can start roughly 12 upstream requests within 1.4 seconds.
>
> ## Proposed change
>
> Introduce conservative pacing of approximately **2 upstream request starts per second** within a single lookup request.
>
> The goal is to spread 25 lookups over approximately 13 seconds rather than starting them in a burst.
>
> ### Requirements
>
> 1. First inspect the existing lookup scheduling and concurrency implementation.
> 2. Preserve the existing maximum of 3 concurrent lookups unless you identify a technical reason that makes it incompatible with pacing.
> 3. Ensure request starts are spaced appropriately; limiting concurrency alone is not sufficient.
> 4. Preserve the existing 30-second overall lookup deadline.
> 5. Preserve the existing single-retry policy, timeout handling, abort behaviour and `rate_limited` handling.
> 6. Preserve earlier successful results if a later upstream request is refused.
> 7. Do not retry rate-limit refusals.
> 8. Do not introduce new dependencies or external services.
> 9. Do not expose the API key or alter how it is handled.
> 10. Consider concurrent visitors: explicitly document in your report that per-request pacing cannot guarantee a global rate limit across separate Vercel function invocations.
>
> ## Testing
>
> - Add or update automated tests using a fake register/upstream.
> - Verify request-start spacing.
> - Verify the concurrency limit.
> - Verify the overall deadline still works.
> - Verify timeout, retry and rate-limit behaviour remain correct.
> - Run the complete test suite.
> - Do not make repeated real requests to data.gov.in.
>
> ## Boundaries
>
> - Do not change documentation yet.
> - Do not change Vercel settings or firewall rules.
> - Do not modify the API key or environment variables.
> - Do not remove `api/hosting-check.js` yet.
> - Do not stage, commit, push, merge or deploy.
> - Do not touch `main` or Production.
> - Keep the changes uncommitted.
>
> ## Final report
>
> Show:
> 1. Exact implementation approach and why it is safe.
> 2. Exact files changed and complete diff.
> 3. Test results.
> 4. Any deadline or concurrency implications.
> 5. Whether the pacing is per request or global.
> 6. Complete Git status.
>
> Stop and wait for review before any further action.

**One important decision:** We should test this change locally first. Only after reviewing the implementation and tests should we approve one controlled 25-identifier Preview test.

---

USER

The change is ready for review and uncommitted: within one check, requests to data.gov.in now start about 2 per second. All tests pass, and none of them contacted data.gov.in. Whether this pace is slow enough for data.gov.in is still unknown until we do one real Preview run.

## 1. Approach and why it is safe

Before each request, the code books the next free start time, 500 ms after the previous one, and waits for it. The wait is in `tryOnce()`, which every request goes through, so retries are spaced too.

- **No shared start times:** booking a time happens in one step, so two requests can't get the same one.
- **List order:** numbers are looked up from the top, so if the register refuses midway, the first ones already have answers.
- **After a refusal:** nothing more is sent, earlier answers stay, and the remaining numbers don't wait. The reply can come up to about 1 second later than before.
- **Unchanged:** the limit of 3 at once, the 8-second timeout, the single retry, the 30-second deadline and how the key is handled. Nothing was added to the project's dependencies.

## 2. Files and complete diff

Three files changed. The only application code is in src/register.js.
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

- **Random situations:** 6,000 runs of the real code on a simulated clock, with slow, hanging, failing and refused requests. None broke the spacing, the limit of 3, the 30 seconds, the retry rule or the refusal rule.
- **Deliberate faults:** I broke the code in 11 ways, and the tests caught every one.
- **Real Chrome with a pretend register:** all 42 page checks passed. A list of 25 took 12.2 seconds, with starts 500 ms apart, give or take 14 ms.

## 4. Deadline and concurrency

These are simulated times, with each answer taking 0.30 to 0.45 seconds:

| Numbers | Before | After  |
| ------- | ------ | ------ |
| 1       | 0.4 s  | 0.4 s  |
| 2       | 0.4 s  | 0.9 s  |
| 5       | 0.8 s  | 2.4 s  |
| 10      | 1.4 s  | 4.9 s  |
| 25      | 3.3 s  | 12.4 s |

- **While visitors wait:** all format results appear at once, and the page says "Checking the register for 25 entries…".
- **If every number needs its retry:** 25 numbers take 25.2 seconds, still within the 30.
- **If requests hang:** up to 6 hanging requests out of 25 still fit almost every time. From 7 on, more numbers run out of time than before: with 8, about 1.8 go unanswered instead of 0.7.
- **3 at once still fits:** usually only one request runs at a time now. The other two places matter when requests hang, because the rest can continue.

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

If you commit this, requirements.md:365 becomes out of date. It expects about 5 seconds for 25 numbers, and the pacing rule itself isn't in the documents yet.

If you approve the change, I suggest committing it, pushing only `hosting-test`, and doing one Preview run with 25 numbers. I'll wait for your review.

---

ASSISTANT

I've reviewed the change. **I approve the pacing approach in principle, but I would make two small corrections before approving the commit.**

The core implementation in `src/register.js` is sound:

- The shared `nextStartAt` schedules requests 500 ms apart within one lookup run. JavaScript executes the booking step synchronously, so concurrent workers cannot book the same slot.
- Retries pass through the same scheduler.
- The 30-second deadline is still checked after waiting, so a request won't be sent after the deadline.
- A rate-limit response stops waiting requests from proceeding.
- The code correctly acknowledges that this is per invocation, not a global limit across visitors.

### Two things to fix

**1. The new timing tests only prove a minimum gap, not a 500 ms gap.**

For example:

```js
time >= index * gap - 5
```

would also pass if requests started 5 seconds apart. That proves requests don't start too early, but not that the scheduler actually achieves approximately two starts per second.

Ask Claude to add a reasonable upper-bound check under the controlled fake-register tests. Keep it tolerant of normal timer delays; don't make it flaky on a busy machine.

**2. Update the requirements and documentation before committing.**

`requirements.md:365` still promises approximately 5 seconds for 25 numbers. The new expected duration is approximately 12.5 seconds for initial attempts, with retries potentially increasing it. Document:

- The 500 ms minimum spacing between request starts.
- That this pacing applies to one lookup request only.
- That it does not guarantee a global limit across simultaneous visitors.
- The revised expected duration for 25 identifiers.

### One important qualification

The claim that 25 identifiers with retries take about 25.2 seconds is based on the simulated response times. It is not a guarantee for slow or timing-out upstream requests. The 30-second deadline remains the actual limit, and some results can become unavailable when requests take too long.

### My recommendation

(Approve after corrections)

The implementation is a sensible mitigation for the burst that triggered the 429 responses. It doesn't prove that data.gov.in will accept 25 requests at this pace, but one controlled Preview run is a reasonable next step.

**Don't commit or push yet.** First ask Claude to make only the timing-test and documentation corrections, run the full suite, and report the diff. Then we can review the final changes and decide whether to commit and perform the one Preview test.

---

USER

give the prompt

---

ASSISTANT

Give Claude this prompt:

> **writing · standard**
>
> Make only the two corrections identified in the review. Do not commit, push, deploy, or change Production.
>
> ### 1. Strengthen the pacing tests
>
> In `tests/register.test.js` and `tests/lookup-api.test.js`:
>
> - Existing tests verify that requests do not start earlier than the scheduled 500 ms intervals.
> - Add a reasonable upper-bound check in the controlled fake-register tests, so they verify that requests start approximately 500 ms apart, not merely that they don't start too early.
> - Keep the tests tolerant of normal timer delays and a busy Windows machine. Avoid flaky, overly tight timing assertions.
> - Do not weaken or remove existing tests.
> - Ensure the tests still verify request ordering, retry pacing, maximum concurrency, rate-limit stopping behaviour, and the total deadline.
>
> ### 2. Update requirements and documentation
>
> `requirements.md:365` currently expects approximately 5 seconds for 25 identifiers. Update it to reflect the new pacing.
>
> Document these points clearly:
> - Requests to data.gov.in start at least 500 ms apart within one lookup submission (approximately 2 starts per second).
> - Retries also follow this spacing.
> - This is per backend invocation, not a global rate limit across visitors or simultaneous Vercel function runs.
> - The expected duration for 25 identifiers is approximately 12.5 seconds for initial attempts, assuming quick responses. Retries and slow upstream responses can increase the duration.
> - The existing 30-second total deadline remains the actual limit; some results may become unavailable if requests take too long.
>
> Update the appropriate existing documentation rather than creating unnecessary new sections or duplicating content.
>
> ### Constraints
>
> - Do not change the application implementation in `src/register.js`.
> - Do not change API limits, retry behaviour, timeout values, concurrency, or error messages.
> - Do not add dependencies or external services.
> - Do not make real requests to data.gov.in.
> - Do not change Vercel settings or the temporary hosting-check endpoint.
> - Do not stage, commit, push, merge, or deploy anything.
> - Leave `ai-chats/claude-code/` and `scripts/export_claude_chats.py` untouched.
>
> ### Verification and report
>
> 1. Run the complete test suite.
> 2. Report the exact test count and pass/fail/skip counts.
> 3. Show the complete diff for every changed file.
> 4. Explain how the upper-bound timing assertions avoid flakiness.
> 5. Confirm that `src/register.js` is unchanged.
> 6. Show `git status --short` and confirm nothing is staged.
>
> Stop after reporting. Wait for my review.

---

USER

ok sending this, but i think claude is doing the same thing over and over, it is taking time. you sure we are on the right track?

---

ASSISTANT

Yes, **we're on the right technical track, but I think we're getting too deep into repeated verification.** Your concern is valid.

Let me separate what actually matters from what we're spending time on.

### What we've already established

1. The CIN/LLPIN validation works.
2. The data.gov.in lookup works from Vercel Preview.
3. The API handles invalid inputs, duplicates, oversized requests, upstream failures and rate-limit responses.
4. We observed a real HTTP 429 when looking up 25 identifiers.
5. The new pacing implementation has passed its automated tests and simulated checks.

We have enough evidence to justify trying the pacing mitigation. We don't need another enormous testing exercise.

### What I want us to do now

I suggest we make this the final code-review cycle:

1. Claude makes the two small corrections: timing-test quality and documentation.
2. We review the diff once.
3. If correct, commit and push to `hosting-test`.
4. Perform **one controlled Preview test with 25 identifiers**.
5. If it succeeds, record the result and move towards the remaining release checks.

If the Preview test still gets HTTP 429, we stop and reassess. We don't keep changing the same code and repeating tests blindly.

### One thing I want you to remember

We're building a working internship project, not trying to mathematically prove every possible behaviour of an external government API.

There is always uncertainty when depending on an external service. Our job is to:

- Handle failures correctly.
- Protect the application from unreasonable requests.
- Give users honest feedback.
- Test the important real-world scenarios.
- Ship a reliable product.

**My recommendation:** Send the prompt you've prepared. Let Claude finish this one correction cycle, and then we move forward. No more expanding the scope unless we discover an actual defect.

---

USER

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

should i send this or not

---

ASSISTANT

**Yes, send it.** The prompt is clear and tightly scoped.

I'd make just one small adjustment: add this under the timing-test instructions:

> Do not introduce long-running timing tests unnecessarily. Use the smallest number of requests needed to verify the spacing, and keep the test suite reasonably fast.

One technical caution: upper-bound timing assertions can become flaky on a busy machine. Claude should use a generous tolerance and avoid asserting that every individual interval is exactly 500 ms.

Otherwise, send it as written. **After this review, let's stop refining tests and move to the Preview run.**

---

USER

im giving the prompt as it is. lets run this final time

---

ASSISTANT

Agreed. Send it as it is.

Let's make this the final correction cycle:

1. Claude makes only the requested changes.
2. We review the complete diff and test report.
3. If everything checks out, we commit and push to `hosting-test`.
4. We run the one controlled Preview test with 25 identifiers.

No more unnecessary test expansion or repeated rewrites. We'll focus on getting FileSure ready for the deadline while protecting the working Production version.

Send me Claude's report when it's finished.

---

