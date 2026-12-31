# CIN Checker project setup, part 18

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 21:47:56 IST to 30 December 2026, 22:19:57 IST |
| Contains | 1 user messages, 3 replies, 25 tool calls |

[All conversations](../README.md) · [Part 17](cin-checker-project-setup-part-17.md) · [Part 19](cin-checker-project-setup-part-19.md)

---

## User message 73 · 30 December 2026, 21:47:56 IST



<pasted_content id="54b1">
Prepare a small, uncommitted change to reduce the likelihood of data.gov.in rate limiting.

## Context

Current commit: `f24b291`
Branch: `hosting-test`

The real Preview test of 25 different valid identifiers returned:
- 10 successful register results.
- 15 `rate_limited` results from data.gov.in.
- The backend handled the refusals correctly and preserved the format results.

The current implementation can start roughly 12 upstream requests within 1.4 seconds.

## Proposed change

Introduce conservative pacing of approximately **2 upstream request starts per second** within a single lookup request.

The goal is to spread 25 lookups over approximately 13 seconds rather than starting them in a burst.

### Requirements

1. First inspect the existing lookup scheduling and concurrency implementation.
2. Preserve the existing maximum of 3 concurrent lookups unless you identify a technical reason that makes it incompatible with pacing.
3. Ensure request starts are spaced appropriately; limiting concurrency alone is not sufficient.
4. Preserve the existing 30-second overall lookup deadline.
5. Preserve the existing single-retry policy, timeout handling, abort behaviour and `rate_limited` handling.
6. Preserve earlier successful results if a later upstream request is refused.
7. Do not retry rate-limit refusals.
8. Do not introduce new dependencies or external services.
9. Do not expose the API key or alter how it is handled.
10. Consider concurrent visitors: explicitly document in your report that per-request pacing cannot guarantee a global rate limit across separate Vercel function invocations.

## Testing

- Add or update automated tests using a fake register/upstream.
- Verify request-start spacing.
- Verify the concurrency limit.
- Verify the overall deadline still works.
- Verify timeout, retry and rate-limit behaviour remain correct.
- Run the complete test suite.
- Do not make repeated real requests to data.gov.in.

## Boundaries

- Do not change documentation yet.
- Do not change Vercel settings or firewall rules.
- Do not modify the API key or environment variables.
- Do not remove `api/hosting-check.js` yet.
- Do not stage, commit, push, merge or deploy.
- Do not touch `main` or Production.
- Keep the changes uncommitted.

## Final report

Show:
1. Exact implementation approach and why it is safe.
2. Exact files changed and complete diff.
3. Test results.
4. Any deadline or concurrency implications.
5. Whether the pacing is per request or global.
6. Complete Git status.

Stop and wait for review before any further action.
</pasted_content id="54b1">


### Claude · 30 December 2026, 21:47:59 IST

I'll start with the scheduling code, everything that uses its limits, and the existing tests, before deciding where the pacing belongs.

<details>
<summary>Tool call 923 · Bash: Show the Git state and everything that uses the lookup limits · 21:48:01</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; date '+%Y-%m-%d %H:%M:%S'; git status --short --branch; git log -1 --format='%h %s'; echo "=== who uses the limits or the lookup function"; grep -rnE "LIMITS|limits|atOnce|attemptMs|retryDelayMs|totalMs|lookUpAll|gapMs" --include=*.js src api public scripts tests; echo "=== line endings and size"; git ls-files --eol src/register.js tests/register.test.js tests/lookup-api.test.js tests/lookup.test.js; wc -l src/register.js tests/register.test.js tests/lookup-api.test.js tests/lookup.test.js
```

**description:** `Show the Git state and everything that uses the lookup limits`

</details>

<details>
<summary>Tool call 924 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 21:48:01</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

</details>

<details>
<summary>Tool call 925 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 21:48:02</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

</details>

<details>
<summary>Tool call 926 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js · 21:48:02</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js`

</details>

<details>
<summary>Tool call 927 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js · 21:48:03</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js`

</details>

<details>
<summary>Output of tool call 923 · 21:48:09</summary>

```text
2026-12-30 21:48:08
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
f24b291 feat: add register lookup
=== who uses the limits or the lookup function
src/register.js:10:export const LIMITS = {
src/register.js:11:  atOnce: 3, // API-3
src/register.js:12:  attemptMs: 8_000, // API-4
src/register.js:13:  retryDelayMs: 1_000, // API-5
src/register.js:14:  totalMs: 30_000, // API-7
src/register.js:32:export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
src/register.js:34:  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
src/register.js:47:  await Promise.all(Array.from({ length: limits.atOnce }, work));
src/register.js:58:  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
src/register.js:61:  await wait(run.limits.retryDelayMs);
src/register.js:81:      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
api/lookup.js:18:import { lookUpAll } from "../src/register.js";
api/lookup.js:52:  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
public/js/list.js:1:// Checks everything the user submitted: lines, duplicates and limits.
public/js/lookup.js:4:// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
tests/app.test.js:34:// The page has long time limits. passTime() moves them forward, so that no test waits 35 seconds.
tests/app.test.js:74:// Nothing cancels a lookup, so any that are left would reach their time limits during another test.
tests/app.test.js:388:    test("an answer in time ends both limits", async () => {
tests/lookup-api.test.js:177:describe("IN-18: limits on one request", () => {
tests/lookup-api.test.js:266:// Explaining a mistake can take 30 times as much text as the mistake. So the limits on a request do
tests/lookup-api.test.js:267:// not make its reply small. The reply has limits of its own.
tests/lookup.test.js:8:import { LIMITS } from "../src/register.js";
tests/lookup.test.js:75:test("UX-10: the time limits in different files fit together", async () => {
tests/lookup.test.js:80:  assert.ok(LIMITS.totalMs + 5_000 <= WAIT_LIMIT_MS); // normally, the reply arrives while the page is waiting
tests/lookup.test.js:81:  assert.ok(LIMITS.totalMs + 5_000 <= backendLimitMs); // and Vercel never cuts it off
tests/register.test.js:7:import { lookUpAll, todayInIndia } from "../src/register.js";
tests/register.test.js:13:const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
tests/register.test.js:58:const lookUp = (identifiers, limits = FAST) => lookUpAll(identifiers, { apiKey: KEY, today: TODAY, limits });
tests/register.test.js:59:const lookUpOne = async (identifier, limits) => (await lookUp([identifier], limits))[0];
tests/register.test.js:213:    await lookUpOne(CIN, { ...FAST, retryDelayMs: 100 });
tests/register.test.js:241:      const results = await lookUpAll([CIN, LLPIN], { apiKey, today: TODAY, limits: FAST });
tests/register.test.js:251:    const results = await lookUp(list, { ...FAST, atOnce: 1 });
tests/register.test.js:260:    const results = await lookUp([slow, refused], { ...FAST, retryDelayMs: 50 });
tests/register.test.js:277:    const results = await lookUp(list, { ...FAST, attemptMs: 1_000 });
tests/register.test.js:293:    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
tests/register.test.js:304:    assert.deepEqual(await lookUpOne(CIN, { ...FAST, attemptMs: 5_000, totalMs: 100 }), failure(CIN, "timeout"));
=== line endings and size
i/lf    w/lf    attr/                 	src/register.js
i/lf    w/lf    attr/                 	tests/lookup-api.test.js
i/lf    w/lf    attr/                 	tests/lookup.test.js
i/lf    w/lf    attr/                 	tests/register.test.js
  155 src/register.js
  312 tests/register.test.js
  418 tests/lookup-api.test.js
   94 tests/lookup.test.js
  979 total
```

</details>

<details>
<summary>Output of tool call 927 · 21:48:09</summary>

```text
1	// The backend function behind POST /api/lookup. Vercel runs it when the page sends a request.
2	// Anyone can call this address without using our page, so it checks everything again (SEC-5).
3	//
4	// Request: { "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
5	// Reply:   { "results": [{ identifier, outcome, reason, record }, ...] }
6	//          outcome: "found", "not_found" or "unavailable"
7	//          reason:  null, or for "unavailable": "rate_limited", "record_too_large" or "error"
8	//          record:  null, or for "found": the details from src/register.js
9	// Match these results to entries by "identifier", not by their order.
10	//
11	// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
12	// has the outcome "invalid" or "not_supported", and two more details:
13	//          position: its place in the request, counting from 1
14	//          errors:   exactly what is wrong, as [{ code, message }, ...]
15	
16	import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
17	import { MAX_LOOKUPS } from "../public/js/list.js";
18	import { lookUpAll } from "../src/register.js";
19	
20	// Limits for one request (IN-18). Our page needs far less: 25 CINs are about 600 bytes.
21	const MAX_REQUEST_BYTES = 2_000;
22	const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
23	
24	// Limits for the reply (SEC-9), because explaining a mistake can take 30 times as much text as the
25	// mistake itself. With them, a reply never has more than 30,000 bytes. The calculation is in
26	// docs/architecture.md, section 5.
27	const MAX_ERROR_BYTES = 5_000; // for all entries together. Enough to explain 25 ordinary mistakes in full
28	const MAX_REPEATED_CHARACTERS = 100; // of an entry that is not valid
29	
30	export async function POST(request) {
31	  // A form on another website cannot send JSON without permission, and we never give it.
32	  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
33	    return refuse(415, "Send the request as JSON.");
34	  }
35	  const text = await readText(request);
36	  if (text === null) {
37	    return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
38	  }
39	
40	  const list = readList(text);
41	  if (list.length > MAX_ENTRIES) return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`);
42	
43	  // An entry longer than 100 characters is not valid either (IN-12), and never stops the others.
44	  const currentYear = currentYearInIndia();
45	  const entries = list.map((entry) => checkIdentifier(entry, currentYear));
46	  const valid = entries.filter((entry) => entry.valid);
47	  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
48	  if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
49	    return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
50	  }
51	
52	  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
53	  logProblems(lookups);
54	  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...describeRejected(entries)] });
55	}
56	
57	// Returns the text of the request, or null if it is too large. Most requests say how large they
58	// are, so those are refused without reading them.
59	async function readText(request) {
60	  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;
61	  const text = await request.text();
62	  return Buffer.byteLength(text) > MAX_REQUEST_BYTES ? null : text;
63	}
64	
65	// Returns the list in the request, or an empty list if there is none.
66	function readList(text) {
67	  try {
68	    const list = JSON.parse(text)?.identifiers;
69	    return Array.isArray(list) ? list : [];
70	  } catch {
71	    return [];
72	  }
73	}
74	
75	// Gives a result for each entry that is not valid.
76	function describeRejected(entries) {
77	  let room = MAX_ERROR_BYTES;
78	
79	  // When there is no room left, an error has only its code, such as "CIN_STATE", and no message.
80	  function describeError(error) {
81	    room -= Buffer.byteLength(JSON.stringify(error));
82	    return room >= 0 ? error : { code: error.code };
83	  }
84	
85	  return entries
86	    .map((entry, index) => ({ ...entry, position: index + 1 }))
87	    .filter((entry) => !entry.valid)
88	    .map(({ kind, original, position, errors }) => ({
89	      identifier: shorten(original),
90	      position,
91	      outcome: kind === "FOREIGN" ? "not_supported" : "invalid", // a foreign number is not "invalid" (ID-2)
92	      reason: null,
93	      record: null,
94	      errors: errors.map(describeError),
95	    }));
96	}
97	
98	// Repeats what was sent, so that the sender can recognise it, but never a very long text.
99	// "position" says exactly which entry it was.
100	function shorten(entry) {
101	  const text = typeof entry === "string" ? entry : JSON.stringify(entry);
102	  const characters = [...text]; // by character, so an emoji is never cut in half
103	  if (characters.length <= MAX_REPEATED_CHARACTERS) return entry;
104	  return `${characters.slice(0, MAX_REPEATED_CHARACTERS).join("")}…`;
105	}
106	
107	// Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
108	function logProblems(results) {
109	  const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);
110	  if (reasons.length === 0) return;
111	
112	  const counts = [...new Set(reasons)].map((reason) => `${reason}: ${reasons.filter((other) => other === reason).length}`);
113	  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
114	}
115	
116	// The page explains these two reasons: waiting helps with the first, but not with the second (ST-5).
117	const REASONS_FOR_VISITORS = new Set(["rate_limited", "record_too_large"]);
118	
119	// Every other reason becomes "error". The log has the real one.
120	function hideTechnicalReason(result) {
121	  if (result.outcome !== "unavailable" || REASONS_FOR_VISITORS.has(result.reason)) return result;
122	  return { ...result, reason: "error" };
123	}
124	
125	function refuse(status, message) {
126	  return reply(status, { error: message });
127	}
128	
129	function reply(status, body) {
130	  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
131	}
132	
```

</details>

<details>
<summary>Output of tool call 924 · 21:48:09</summary>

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
102	  test("SEC-9: a record of more than 600 bytes is refused whole", async () => {
103	    const blank = { CompanyStatus: "", Listingstatus: "", CompanyStateCode: "", CompanyRegistrationdate_date: "", CompanyClass: "" };
104	    const lookUpName = async (name) => {
105	      fakeRegister((identifier) => found(identifier, { ...blank, CompanyName: name }));
106	      return lookUpOne(CIN);
107	    };
108	    const sizeWithoutName = Buffer.byteLength(JSON.stringify((await lookUpName("X")).record)) - 1;
109	    const room = 600 - sizeWithoutName;
110	    assert.ok(room > 450); // so a very long name still fits
111	
112	    assert.equal((await lookUpName("X".repeat(room))).outcome, "found");
113	    assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "record_too_large"));
114	    assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "record_too_large")); // 3 bytes each
115	    assert.equal(requested.length, 1); // never retried, because the limit would refuse the same record again
116	  });
117	
118	  test("SEC-9: no detail is ever cut: it is given in full, or the whole record is refused", async () => {
119	    const textOf = (length) => "X".padEnd(length, "x"); // written like a state name, so it needs no tidying
120	    const fields = { CompanyName: "name", CompanyStatus: "status", CompanyStateCode: "state", CompanyClass: "companyClass" };
121	    for (const [field, detail] of Object.entries(fields)) {
122	      const lookUpText = (text) => {
123	        fakeRegister((identifier) => found(identifier, { [field]: text }));
124	        return lookUpOne(CIN);
125	      };
126	      const { record } = await lookUpText("X");
127	      const room = 600 - Buffer.byteLength(JSON.stringify(record)) + 1; // the X takes 1 byte
128	      assert.deepEqual((await lookUpText(textOf(room))).record, { ...record, [detail]: textOf(room) });
129	      assert.deepEqual(await lookUpText(textOf(room + 1)), failure(CIN, "record_too_large"));
130	    }
131	  });
132	
133	  test("OUT-6: tidies state names", async () => {
134	    const names = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry", "tamil nadu": "Tamil Nadu", "jammu and kashmir": "Jammu and Kashmir" };
135	    for (const [stored, shown] of Object.entries(names)) {
136	      fakeRegister((identifier) => found(identifier, { CompanyStateCode: stored }));
137	      assert.equal((await lookUpOne(CIN)).record.state, shown);
138	    }
139	  });
140	
141	  describe("OUT-5: registration dates", () => {
142	    const cases = {
143	      "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown", "1973", 1973], year: null, isWrong: true },
144	      "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9076-01-01", "9999-12-31"], year: null, isWrong: true },
145	      "before 1850": { dates: ["1849-12-31", "1111-11-11", "0001-01-01"], year: null, isWrong: true },
146	      "blank, which is not the same as wrong": { dates: ["", " ", null, undefined], year: null, isWrong: false },
147	      "usable: today": { dates: ["2026-12-30"], year: 2026, isWrong: false },
148	      "usable: the first day of 1850": { dates: ["1850-01-01"], year: 1850, isWrong: false },
149	      "usable: 29 February in a leap year": { dates: ["2020-02-29"], year: 2020, isWrong: false },
150	    };
151	    for (const [name, { dates, year, isWrong }] of Object.entries(cases)) {
152	      test(name, async () => {
153	        for (const date of dates) {
154	          fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
155	          const { outcome, record } = await lookUpOne(CIN);
156	          assert.deepEqual([outcome, record.year, record.dateIsWrong], ["found", year, isWrong], String(date));
157	        }
158	      });
159	    }
160	
161	    test("CIN-17: \"today\" is the date in India, not the server's", () => {
162	      assert.equal(todayInIndia(new Date("2026-12-31T18:29:59Z")), "2026-12-31"); // 11:59 PM in India
163	      assert.equal(todayInIndia(new Date("2026-12-31T18:30:00Z")), "2027-01-01"); // midnight in India
164	    });
165	  });
166	
167	  test("T37: blank or missing details become null", async () => {
168	    const blank = { CompanyName: " ", CompanyStatus: "", Listingstatus: "NA", CompanyStateCode: null, CompanyRegistrationdate_date: undefined, CompanyClass: "" };
169	    fakeRegister((identifier) => found(identifier, blank));
170	    const { outcome, record } = await lookUpOne(CIN);
171	    assert.equal(outcome, "found");
172	    assert.deepEqual(record, { name: null, status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null });
173	  });
174	});
175	
176	test("T32: an empty list means not found, after exactly one request", async () => {
177	  fakeRegister(notFound);
178	  assert.deepEqual(await lookUpOne(CIN), { identifier: CIN, outcome: "not_found", reason: null, record: null });
179	  assert.equal(requested.length, 1);
180	});
181	
182	describe("temporary failures get one retry", () => {
183	  const failures = {
184	    timeout: (options) => hang(options),
185	    connection_failed: () => { throw new TypeError("fetch failed"); },
186	    http_500: () => json({}, 500),
187	    http_502: () => json({}, 502),
188	    http_503: () => json({}, 503),
189	    http_504: () => json({}, 504),
190	  };
191	  for (const [reason, fail] of Object.entries(failures)) {
192	    test(`T31: ${reason}, then success`, async () => {
193	      fakeRegister((identifier, attempt, options) => (attempt === 1 ? fail(options) : found(identifier)));
194	      assert.equal((await lookUpOne(CIN)).outcome, "found");
195	      assert.equal(requested.length, 2);
196	    });
197	
198	    test(`T30: ${reason} twice is unavailable, with no third request`, async () => {
199	      fakeRegister((identifier, attempt, options) => fail(options));
200	      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
201	      assert.equal(requested.length, 2);
202	    });
203	  }
204	
205	  test("API-4: the time limit also covers a reply that stops half way", async () => {
206	    fakeRegister((identifier, attempt, options) => ({ ok: true, status: 200, json: () => hang(options) }));
207	    assert.deepEqual(await lookUpOne(CIN), failure(CIN, "timeout"));
208	  });
209	
210	  test("API-5: waits before the retry", async () => {
211	    const times = [];
212	    fakeRegister(() => { times.push(performance.now()); return json({}, 503); });
213	    await lookUpOne(CIN, { ...FAST, retryDelayMs: 100 });
214	    assert.ok(times[1] - times[0] >= 95, `waited ${times[1] - times[0]} ms`);
215	  });
216	});
217	
218	describe("other failures are not retried", () => {
219	  const cases = [
220	    ["T34: a refused key", () => json({ error: "Key not authorised" }, 403), "http_403"],
221	    ["a bad request", () => json({}, 400), "http_400"],
222	    ["a web page instead of data", () => new Response("<html>blocked</html>"), "unreadable_reply"],
223	    ["an empty reply", () => new Response(""), "unreadable_reply"],
224	    ["null", () => json(null), "unexpected_reply"],
225	    ["an error inside a normal reply", () => json({ status: "error", records: [] }), "unexpected_reply"],
226	    ["no list of records", () => json({ status: "ok" }), "unexpected_reply"],
227	    ["an empty record", () => json({ status: "ok", records: [null] }), "unexpected_reply"],
228	    ["T35: a different company's record", () => found("U74999DL2020PTC999999"), "unexpected_reply"],
229	    ["two records", () => json({ status: "ok", records: [companyRecord(CIN), companyRecord(CIN)] }), "unexpected_reply"],
230	  ];
231	  for (const [name, answer, reason] of cases) {
232	    test(name, async () => {
233	      fakeRegister(answer);
234	      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
235	      assert.equal(requested.length, 1);
236	    });
237	  }
238	
239	  test("T34: with no key, no request is sent", async () => {
240	    for (const apiKey of [undefined, ""]) {
241	      const results = await lookUpAll([CIN, LLPIN], { apiKey, today: TODAY, limits: FAST });
242	      assert.deepEqual(results, [failure(CIN, "key_missing"), failure(LLPIN, "key_missing")]);
243	    }
244	  });
245	});
246	
247	describe("rate limiting", () => {
248	  test("T33: a 429 is never retried, stops the rest, and keeps earlier results", async () => {
249	    const list = cins(10);
250	    fakeRegister((identifier) => (identifier === list[2] ? json({}, 429) : found(identifier)));
251	    const results = await lookUp(list, { ...FAST, atOnce: 1 });
252	    assert.deepEqual(requested, list.slice(0, 3));
253	    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "found", ...Array(8).fill("unavailable")]);
254	    assert.ok(results.slice(2).every(({ reason }) => reason === "rate_limited"));
255	  });
256	
257	  test("API-6: a lookup waiting to retry does not send its retry", async () => {
258	    const [slow, refused] = cins(2);
259	    fakeRegister((identifier) => json({}, identifier === refused ? 429 : 503));
260	    const results = await lookUp([slow, refused], { ...FAST, retryDelayMs: 50 });
261	    assert.deepEqual(requested, [slow, refused]);
262	    assert.deepEqual(results.map(({ reason }) => reason), ["rate_limited", "rate_limited"]);
263	  });
264	});
265	
266	describe("several lookups", () => {
267	  test("T38: never more than 3 at once, and results keep their order", async () => {
268	    let running = 0;
269	    let most = 0;
270	    fakeRegister(async (identifier) => {
271	      most = Math.max(most, ++running);
272	      await new Promise((done) => setTimeout(done, Math.random() * 10));
273	      running--;
274	      return found(identifier);
275	    });
276	    const list = cins(25);
277	    const results = await lookUp(list, { ...FAST, attemptMs: 1_000 });
278	    assert.equal(most, 3);
279	    assert.equal(requested.length, 25);
280	    assert.deepEqual(results.map(({ identifier }) => identifier), list);
281	  });
282	
283	  test("REL-4: one failure does not affect the others", async () => {
284	    const [first, second, third] = cins(3);
285	    fakeRegister((identifier) => ({ [first]: () => found(identifier), [second]: () => json({}, 500), [third]: notFound })[identifier]());
286	    const results = await lookUp([first, second, third]);
287	    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "unavailable", "not_found"]);
288	  });
289	
290	  test("T36: when every request hangs, everything still stops at the total limit", async () => {
291	    fakeRegister((identifier, attempt, options) => hang(options));
292	    const startedAt = performance.now();
293	    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
294	    const took = performance.now() - startedAt;
295	    assert.ok(took < 600, `took ${took} ms`);
296	    assert.equal(results.length, 25);
297	    assert.ok(results.every(({ outcome }) => outcome === "unavailable"));
298	    assert.ok(requested.length < 25); // the last ones were never started
299	  });
300	
301	  test("API-7: the total limit also shortens a request that has just started", async () => {
302	    fakeRegister((identifier, attempt, options) => hang(options));
303	    const startedAt = performance.now();
304	    assert.deepEqual(await lookUpOne(CIN, { ...FAST, attemptMs: 5_000, totalMs: 100 }), failure(CIN, "timeout"));
305	    assert.ok(performance.now() - startedAt < 1_000);
306	  });
307	});
308	
309	test("T40: the key and the address never appear in results, even when an error contains them", async () => {
310	  globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
311	  assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
312	});
313	
```

</details>

<details>
<summary>Output of tool call 925 · 21:48:09</summary>

```text
1	// Run with: npm test
2	// Tests the backend function as Vercel would call it. data.gov.in is never contacted, and the key is made up.
3	
4	import { afterEach, beforeEach, describe, test } from "node:test";
5	import assert from "node:assert/strict";
6	import { createServer } from "node:http";
7	import * as backend from "../api/lookup.js";
8	
9	const CIN = "L17110MH1973PLC019786";
10	const LLPIN = "AAA-0565";
11	const KEY = "MADE-UP-KEY-123";
12	const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
13	
14	const realFetch = globalThis.fetch;
15	const realKey = process.env.DATA_GOV_IN_API_KEY;
16	const realError = console.error;
17	let requested;
18	let logs;
19	
20	beforeEach(() => {
21	  process.env.DATA_GOV_IN_API_KEY = KEY;
22	  logs = [];
23	  console.error = (...parts) => logs.push(parts.join(" "));
24	  fakeRegister((identifier) => found(identifier));
25	});
26	afterEach(() => {
27	  globalThis.fetch = realFetch;
28	  console.error = realError;
29	  if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
30	  else process.env.DATA_GOV_IN_API_KEY = realKey;
31	});
32	
33	const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
34	const found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "A COMPANY", CompanyStatus: "Active", Registered_Office_Address: "PRIVATE ADDRESS" }] });
35	
36	function fakeRegister(answer) {
37	  requested = [];
38	  globalThis.fetch = async (address) => {
39	    const identifier = new URL(address).searchParams.get("filters[CIN]");
40	    requested.push(identifier);
41	    return answer(identifier);
42	  };
43	}
44	
45	// Sends text exactly as given, and checks on every reply that nothing private is in it.
46	async function sendText(body, type = "application/json", headers = {}) {
47	  const request = new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type, ...headers }, body });
48	  const response = await backend.POST(request);
49	  const text = await response.text();
50	  assert.doesNotMatch(text + logs.join(), /MADE-UP|api\.data\.gov\.in|PRIVATE/);
51	  assert.equal(response.headers.get("cache-control"), "no-store");
52	  assert.equal(response.headers.get("access-control-allow-origin"), null); // other websites cannot read it
53	  return { status: response.status, body: JSON.parse(text) };
54	}
55	const send = (identifiers) => sendText(JSON.stringify({ identifiers }));
56	
57	describe("accepted requests", () => {
58	  test("a company and an LLP", async () => {
59	    const { status, body } = await send([CIN, LLPIN]);
60	    assert.equal(status, 200);
61	    assert.deepEqual(body.results.map(({ identifier, outcome }) => [identifier, outcome]), [[CIN, "found"], [LLPIN, "found"]]);
62	    assert.deepEqual(Object.keys(body.results[0]), ["identifier", "outcome", "reason", "record"]);
63	    assert.deepEqual(Object.keys(body.results[0].record), ["name", "status", "listing", "state", "year", "dateIsWrong", "companyClass"]);
64	    assert.deepEqual(logs, []);
65	  });
66	
67	  test("T4: repeats are looked up once, after tidying", async () => {
68	    const { body } = await send([CIN, ` ${CIN.toLowerCase()} `, CIN]);
69	    assert.deepEqual(requested, [CIN]);
70	    assert.equal(body.results.length, 1);
71	  });
72	
73	  test("T38: 25 different identifiers, even with repeats, and never more than 3 at once", async () => {
74	    let running = 0;
75	    let most = 0;
76	    fakeRegister(async (identifier) => {
77	      most = Math.max(most, ++running);
78	      await new Promise((done) => setTimeout(done, 2));
79	      running--;
80	      return found(identifier);
81	    });
82	    const list = cins(25);
83	    assert.equal((await send([...list, list[0]])).status, 200);
84	    assert.equal(requested.length, 25);
85	    assert.equal(most, 3);
86	  });
87	});
88	
89	describe("refused requests never reach the register", () => {
90	  const cases = [
91	    ["T42: 26 different identifiers", JSON.stringify({ identifiers: cins(26) })],
92	    ["an empty list", '{"identifiers":[]}'],
93	    ["an empty request", ""],
94	    ["broken JSON", '{"identifiers":['],
95	    ["null", "null"],
96	    ["a list on its own", JSON.stringify([CIN])],
97	    ["text instead of a list", JSON.stringify({ identifiers: CIN })],
98	    ["26 different identifiers and an invalid one", JSON.stringify({ identifiers: [...cins(26), "hello"] })],
99	  ];
100	  for (const [name, body] of cases) {
101	    test(name, async () => {
102	      const reply = await sendText(body);
103	      assert.deepEqual(reply, { status: 400, body: { error: "Send between 1 and 25 valid CINs or LLPINs." } });
104	      assert.deepEqual(requested, []);
105	    });
106	  }
107	
108	  test("a request that is too large", async () => {
109	    assert.equal((await sendText(JSON.stringify({ identifiers: [CIN], extra: "x".repeat(2_000) }))).status, 413);
110	    assert.deepEqual(requested, []);
111	  });
112	
113	  test("a form sent by another website", async () => {
114	    const body = JSON.stringify({ identifiers: [CIN] });
115	    for (const type of ["text/plain", "application/x-www-form-urlencoded", "application/jsonx"]) {
116	      assert.equal((await sendText(body, type)).status, 415);
117	    }
118	    assert.deepEqual(requested, []);
119	  });
120	
121	  test("other methods: Vercel refuses what this file does not export", () => {
122	    assert.deepEqual(Object.keys(backend), ["POST"]);
123	  });
124	});
125	
126	describe("IN-14: an entry that is not valid gets its own answer, and never stops the others", () => {
127	  const rejected = {
128	    "an invalid CIN": ["L17110MH1973PLC01978", "invalid", ["CIN_LENGTH"]],
129	    "a CIN with several mistakes": ["X1711OMH19A3PLC019786", "invalid", ["CIN_LISTING", "CIN_INDUSTRY", "CIN_YEAR"]],
130	    "an invalid LLPIN": ["AAA0565", "invalid", ["LLPIN_HYPHEN"]],
131	    "a foreign company number": ["F06315", "not_supported", ["FOREIGN_NOT_SUPPORTED"]],
132	    "an attempt to add a parameter": [`${CIN}&limit=100`, "invalid", ["CIN_LENGTH", "CIN_CHARACTERS"]],
133	    "a web address": ["https://example.com", "invalid", ["NOT_RECOGNISED"]],
134	    "HTML": ["<img src=x onerror=alert(1)>", "invalid", ["NOT_RECOGNISED"]],
135	    "an empty entry": ["", "invalid", ["NOT_RECOGNISED"]],
136	    "IN-17: null": [null, "invalid", ["NOT_TEXT"]],
137	    "IN-17: a number": [5, "invalid", ["NOT_TEXT"]],
138	    "IN-17: a list holding a valid CIN": [[CIN], "invalid", ["NOT_TEXT"]],
139	    "IN-17: an object": [{ identifier: CIN }, "invalid", ["NOT_TEXT"]],
140	  };
141	  for (const [name, [entry, outcome, codes]] of Object.entries(rejected)) {
142	    test(name, async () => {
143	      const { status, body } = await send([CIN, entry, LLPIN]);
144	      assert.equal(status, 200);
145	      assert.deepEqual(requested, [CIN, LLPIN]); // the bad entry is never sent to data.gov.in
146	      assert.deepEqual(body.results.map((result) => result.outcome), ["found", "found", outcome]);
147	
148	      const { errors, ...result } = body.results[2];
149	      assert.deepEqual(result, { identifier: entry, position: 2, outcome, reason: null, record: null });
150	      assert.deepEqual(errors.map((error) => error.code), codes);
151	      for (const { message } of errors) assert.ok(message.length > 0);
152	    });
153	  }
154	
155	  test("only bad entries: an answer for each, and no lookup at all", async () => {
156	    const { status, body } = await send(["hello", "F06315", "hello"]);
157	    assert.equal(status, 200);
158	    assert.deepEqual(body.results.map((result) => result.outcome), ["invalid", "not_supported", "invalid"]);
159	    assert.deepEqual(requested, []);
160	    assert.deepEqual(logs, []);
161	  });
162	
163	  test("IN-11: bad entries do not use a place in the limit of 25", async () => {
164	    const { status, body } = await send(["hello", ...cins(25), "AAA0565"]);
165	    assert.equal(status, 200);
166	    assert.equal(requested.length, 25);
167	    assert.equal(body.results.filter((result) => result.outcome === "found").length, 25);
168	  });
169	
170	  test("the log counts only real lookups, and never shows what was sent", async () => {
171	    fakeRegister(() => json({}, 403));
172	    await send([CIN, "SECRET TEXT", "F06315"]);
173	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (http_403: 1)"]);
174	  });
175	});
176	
177	describe("IN-18: limits on one request", () => {
178	  const TOO_LARGE = { status: 413, body: { error: "This request is too large. The limit is 2,000 bytes." } };
179	  const TOO_MANY = { status: 400, body: { error: "Send at most 50 entries at a time." } };
180	  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces
181	
182	  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
183	    assert.deepEqual(await sendText(ofSize(2_001)), TOO_LARGE);
184	    assert.deepEqual(requested, []);
185	    assert.equal((await sendText(ofSize(2_000))).status, 200);
186	    assert.deepEqual(requested, [CIN]);
187	  });
188	
189	  test("an enormous request gets the same short reply", async () => {
190	    assert.deepEqual(await sendText(ofSize(4_000_000)), TOO_LARGE);
191	    assert.deepEqual(await send(Array(100_000).fill(CIN)), TOO_LARGE);
192	    assert.deepEqual(requested, []);
193	  });
194	
195	  // The number of bytes each character takes in UTF-8, which is how requests are sent.
196	  for (const [character, size] of Object.entries({ "é": 2, "₹": 3, "😀": 4 })) {
197	    test(`the size is counted in bytes, not characters: ${character} takes ${size}`, async () => {
198	      const entries = JSON.stringify({ identifiers: [CIN, character.repeat(1_900 / size)] });
199	      const filledTo = (bytes) => entries + " ".repeat(bytes - Buffer.byteLength(entries));
200	      assert.equal(Buffer.byteLength(filledTo(2_000)), 2_000);
201	      assert.equal((await sendText(filledTo(2_000))).status, 200);
202	      assert.deepEqual(requested, [CIN]);
203	
204	      assert.ok(filledTo(2_001).length < 1_100); // counting characters would accept this one easily
205	      assert.deepEqual(await sendText(filledTo(2_001)), TOO_LARGE);
206	      assert.deepEqual(requested, [CIN]);
207	    });
208	  }
209	
210	  test("a request that says it is too large is refused without reading it", async () => {
211	    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
212	    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
213	    assert.equal((await backend.POST(request)).status, 413);
214	    assert.equal(request.bodyUsed, false);
215	  });
216	
217	  test("a request that gives a wrong size, or none that makes sense, is measured anyway", async () => {
218	    for (const stated of ["10", "0", "-1", "many", ""]) {
219	      assert.deepEqual(await sendText(ofSize(2_001), "application/json", { "Content-Length": stated }), TOO_LARGE);
220	    }
221	    assert.equal((await sendText(ofSize(2_000), "application/json", { "Content-Length": "2000" })).status, 200);
222	  });
223	
224	  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
225	    assert.equal((await send(Array(50).fill(1))).body.results.length, 50);
226	    assert.deepEqual(await send([CIN, ...Array(50).fill(1)]), TOO_MANY);
227	    assert.deepEqual(await send(Array(51).fill(CIN)), TOO_MANY); // repeats count as entries too
228	    assert.deepEqual(requested, []);
229	  });
230	
231	  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused", async () => {
232	    assert.deepEqual(await send(Array(900).fill(1)), TOO_MANY);
233	  });
234	
235	  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
236	    const { status, body } = await send([CIN, "x".repeat(100), "x".repeat(101), "x".repeat(1_500), LLPIN]);
237	    assert.equal(status, 200);
238	    assert.deepEqual(requested, [CIN, LLPIN]);
239	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "found", "invalid", "invalid", "invalid"]);
240	    const codes = body.results.slice(2).map(({ errors }) => errors.map((error) => error.code));
241	    assert.deepEqual(codes, [["NOT_RECOGNISED"], ["TOO_LONG"], ["TOO_LONG"]]);
242	  });
243	
244	  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
245	    const mistakes = Array.from({ length: 25 }, (_, index) => `WRONG ${index}`);
246	    const { status, body } = await send(cins(25).flatMap((cin, index) => [mistakes[index], cin]));
247	    const identifiers = (wanted) => body.results.filter(({ outcome }) => outcome === wanted).map(({ identifier }) => identifier);
248	    assert.equal(status, 200);
249	    assert.equal(requested.length, 25);
250	    assert.deepEqual(identifiers("found"), cins(25));
251	    assert.deepEqual(identifiers("invalid"), mistakes);
252	
253	    const invalid = body.results.filter(({ outcome }) => outcome === "invalid");
254	    assert.deepEqual(invalid.map(({ position }) => position), mistakes.map((_, index) => 2 * index + 1));
255	    for (const { errors } of invalid) assert.match(errors[0].message, /^This does not look like/); // explained in full
256	  });
257	
258	  test("a refusal never repeats or logs what was sent", async () => {
259	    for (const body of [JSON.stringify({ identifiers: ["SECRET TEXT", ...Array(50).fill(CIN)] }), '{"identifiers":["SECRET TEXT"]}'.padEnd(2_001)]) {
260	      assert.doesNotMatch(JSON.stringify(await sendText(body)), /SECRET|L17110/);
261	      assert.deepEqual(logs, []);
262	    }
263	  });
264	});
265	
266	// Explaining a mistake can take 30 times as much text as the mistake. So the limits on a request do
267	// not make its reply small. The reply has limits of its own.
268	describe("SEC-9: the size of a reply", () => {
269	  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
270	  const requestSize = (identifiers) => Buffer.byteLength(JSON.stringify({ identifiers }));
271	  const ALL_CODES = ["CIN_CHARACTERS", "CIN_LISTING", "CIN_INDUSTRY", "CIN_STATE", "CIN_YEAR", "CIN_TYPE", "CIN_NUMBER"];
272	
273	  // 21 characters with every mistake a CIN can have. € takes 3 bytes, to use as much of the request as possible.
274	  const worstMistake = (euros) => "€".repeat(euros) + "1OIOI111OIOIOI".slice(euros - 7);
275	
276	  // The largest record that we accept, which has 600 bytes. Reliance's has 153.
277	  const withoutName = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null };
278	  const longestName = "N".repeat(600 - Buffer.byteLength(JSON.stringify(withoutName)));
279	  const largestRecord = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: longestName }] });
280	
281	  test("50 entries with every possible mistake: at most 20,000 bytes", async () => {
282	    const list = Array(50).fill(worstMistake(7));
283	    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
284	    const reply = await send(list);
285	    assert.equal(reply.status, 200);
286	    assert.ok(sizeOf(reply) > 15_000 && sizeOf(reply) <= 20_000, `${sizeOf(reply)} bytes`);
287	  });
288	
289	  test("T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
290	    fakeRegister(largestRecord);
291	    const list = [...cins(25), ...Array(25).fill(worstMistake(15))];
292	    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
293	    const reply = await send(list);
294	    assert.deepEqual(reply.body.results.map(({ outcome }) => outcome), [...Array(25).fill("found"), ...Array(25).fill("invalid")]);
295	    assert.ok(sizeOf(reply) > 25_000 && sizeOf(reply) <= 30_000, `${sizeOf(reply)} bytes`);
296	
297	    const [valid, notValid] = [reply.body.results.slice(0, 25), reply.body.results.slice(25)];
298	    assert.deepEqual(valid.map(({ identifier, position }) => [identifier, position]), cins(25).map((cin) => [cin, undefined]));
299	    assert.deepEqual(notValid.map(({ position }) => position), Array.from({ length: 25 }, (_, index) => 26 + index));
300	    for (const { errors } of notValid) assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
301	  });
302	
303	  test("each entry that is not valid has its own result and position, but repeats of a valid number share one", async () => {
304	    const { results } = (await send([CIN, "hello", ` ${CIN.toLowerCase()} `, "hello", LLPIN, CIN])).body;
305	    assert.deepEqual(results.map(({ identifier, position }) => [identifier, position]), [
306	      [CIN, undefined], [LLPIN, undefined], ["hello", 2], ["hello", 4],
307	    ]);
308	  });
309	
310	  test("when there is no room to explain everything, each entry still has its position and all its codes", async () => {
311	    const list = Array(50).fill(worstMistake(7));
312	    const { results } = (await send(list)).body;
313	    assert.deepEqual(results.map(({ position }) => position), list.map((_, index) => index + 1));
314	    for (const { identifier, errors } of results) {
315	      assert.equal(identifier, list[0]);
316	      assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
317	    }
318	    const explained = results.map(({ errors }) => errors.filter(({ message }) => message).length);
319	    assert.equal(explained[0], 7); // the first entries are explained in full
320	    assert.equal(explained[49], 0); // the last ones have only codes
321	  });
322	
323	  test("an entry is repeated up to 100 characters, and its position says which one it was", async () => {
324	    const smiley = "😀"; // one character, but JavaScript counts it as two
325	    const list = ["x".repeat(100), "x".repeat(101), "x".repeat(200), smiley.repeat(101), Array(150).fill(0), CIN];
326	    const { results } = (await send(list)).body;
327	    assert.deepEqual(results.slice(1).map(({ position, identifier }) => [position, identifier]), [
328	      [1, "x".repeat(100)],
329	      [2, `${"x".repeat(100)}…`],
330	      [3, `${"x".repeat(100)}…`],
331	      [4, `${smiley.repeat(100)}…`],
332	      [5, `[${"0,".repeat(49)}0…`],
333	    ]);
334	  });
335	
336	  test("a valid number among very many spaces is still accepted, and the spaces are not repeated", async () => {
337	    const { status, body } = await send([`${" ".repeat(900)}${CIN}${" ".repeat(900)}`]);
338	    assert.deepEqual([status, body.results.length, body.results[0].identifier], [200, 1, CIN]);
339	  });
340	
341	  test("T95: a record that is too large is refused whole after one attempt, and the page is told why", async () => {
342	    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000), CompanyStatus: "Active" }] }));
343	    const reply = await send(cins(25)); // without a limit, this reply would have 2.5 million bytes
344	    const refused = (identifier) => ({ identifier, outcome: "unavailable", reason: "record_too_large", record: null });
345	    assert.deepEqual(reply.body.results, cins(25).map(refused)); // not even the status is passed on
346	    assert.equal(requested.length, 25);
347	    assert.ok(sizeOf(reply) < 3_000);
348	    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (record_too_large: 25)"]);
349	  });
350	});
351	
352	// Uses the real fetch() and two real servers on this computer, because a fake fetch() would show only
353	// which option we passed. Only the register's address is replaced. Takes 2 seconds, because of the retries.
354	test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
355	  const start = async (answer) => {
356	    const server = createServer(answer);
357	    await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
358	    t.after(() => { server.close(); server.closeAllConnections(); });
359	    return `http://127.0.0.1:${server.address().port}`;
360	  };
361	  const visits = []; // requests that reached the other site
362	  const otherSite = await start((request, response) => {
363	    visits.push(request.url);
364	    response.end(JSON.stringify({ status: "ok", records: [] }));
365	  });
366	  const statusFor = Object.fromEntries([301, 302, 303, 307, 308].map((status, index) => [cins(5)[index], status]));
367	  const asked = [];
368	  const register = await start((request, response) => {
369	    const identifier = new URL(request.url, otherSite).searchParams.get("filters[CIN]");
370	    asked.push(identifier);
371	    // The worst case: the new address contains everything that we sent, including the key.
372	    response.writeHead(statusFor[identifier], { Location: otherSite + request.url }).end("moved, api-key=MADE-UP");
373	  });
374	
375	  const toRegister = (address) => `${register}/?${new URL(address).searchParams}`;
376	  globalThis.fetch = (address, options) => realFetch(toRegister(address), options);
377	  const { status, body } = await send(Object.keys(statusFor)); // also checks that the reply and the log hold no key
378	  assert.equal(status, 200);
379	  assert.deepEqual(body.results.map(({ outcome, reason }) => [outcome, reason]), Array(5).fill(["unavailable", "error"]));
380	  assert.deepEqual(logs, ["Register lookup: 5 of 5 unavailable (connection_failed: 5)"]);
381	  assert.deepEqual(visits, []);
382	  assert.equal(asked.length, 10); // the one retry goes to the register itself
383	
384	  // To show that this test would notice: a fetch() that follows redirects does take the key to the other site.
385	  await realFetch(toRegister(`https://example.com/?api-key=${KEY}&filters[CIN]=${asked[0]}`), { redirect: "follow" });
386	  assert.match(visits.join(), /MADE-UP/);
387	});
388	
389	test("extra fields in the request change nothing", async () => {
390	  await sendText(JSON.stringify({ identifiers: [CIN], url: "https://example.com", "api-key": "other", limit: 100 }));
391	  assert.deepEqual(requested, [CIN]);
392	});
393	
394	describe("failed lookups", () => {
395	  test("a missing key gives a normal reply, and the log says why", async () => {
396	    delete process.env.DATA_GOV_IN_API_KEY;
397	    const { status, body } = await send([CIN]);
398	    assert.equal(status, 200);
399	    assert.deepEqual(body.results, [{ identifier: CIN, outcome: "unavailable", reason: "error", record: null }]);
400	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (key_missing: 1)"]);
401	  });
402	
403	  test("the visitor is told about rate limiting", async () => {
404	    fakeRegister(() => json({}, 429));
405	    const { body } = await send([CIN]);
406	    assert.equal(body.results[0].reason, "rate_limited");
407	  });
408	
409	  test("some succeed and some fail", async () => {
410	    const [first, second, third] = cins(3);
411	    fakeRegister((identifier) => (identifier === second ? json({}, 403) : found(identifier)));
412	    const { status, body } = await send([first, second, third]);
413	    assert.equal(status, 200);
414	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "unavailable", "found"]);
415	    assert.deepEqual(logs, ["Register lookup: 1 of 3 unavailable (http_403: 1)"]);
416	    assert.doesNotMatch(logs.join(), /U74999/); // SEC-8: no identifiers in the log
417	  });
418	});
419	
```

</details>

<details>
<summary>Output of tool call 926 · 21:48:09</summary>

```text
1	// Run with: npm test
2	// Tests the browser's side of the lookup. fetch() is replaced, so no request is sent.
3	
4	import { afterEach, describe, test } from "node:test";
5	import assert from "node:assert/strict";
6	import { readdir, readFile } from "node:fs/promises";
7	import { lookUpRegister, REQUEST_LIMIT_MS, WAIT_LIMIT_MS } from "../public/js/lookup.js";
8	import { LIMITS } from "../src/register.js";
9	
10	const CIN = "L17110MH1973PLC019786";
11	const LLPIN = "AAA-0565";
12	const record = { name: "A COMPANY", status: "Active", listing: null, state: null, year: null };
13	const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });
14	const unavailable = (identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null });
15	
16	const realFetch = globalThis.fetch;
17	afterEach(() => { globalThis.fetch = realFetch; });
18	const lookUp = (reply, request = new AbortController()) => {
19	  globalThis.fetch = reply;
20	  return lookUpRegister([CIN, LLPIN], request);
21	};
22	
23	test("sends the identifiers to our own backend and nowhere else", async () => {
24	  let sent;
25	  await lookUp(async (...request) => { sent = request; return Response.json({ results: [] }); });
26	  const [address, { method, headers, body }] = sent;
27	  assert.deepEqual([address, method, headers], ["/api/lookup", "POST", { "Content-Type": "application/json" }]);
28	  assert.deepEqual(JSON.parse(body), { identifiers: [CIN, LLPIN] });
29	});
30	
31	test("matches replies by identifier, not by position", async () => {
32	  const results = await lookUp(async () => Response.json({ results: [found(LLPIN), found(CIN)] }));
33	  assert.deepEqual(results, [found(CIN), found(LLPIN)]);
34	});
35	
36	test("an identifier missing from the reply is unavailable", async () => {
37	  assert.deepEqual(await lookUp(async () => Response.json({ results: [found(CIN)] })), [found(CIN), unavailable(LLPIN)]);
38	});
39	
40	describe("any failure gives \"unavailable\" for every identifier, and never throws", () => {
41	  const cases = {
42	    "no connection": async () => { throw new TypeError("Failed to fetch"); },
43	    "the backend refuses": async () => Response.json({ error: "no" }, { status: 400 }),
44	    "the backend is missing": async () => new Response("Not found", { status: 404 }),
45	    "the backend crashes": async () => new Response("", { status: 500 }),
46	    "a web page instead of data": async () => new Response("<html>"),
47	    "no list of results": async () => Response.json({}),
48	  };
49	  for (const [name, reply] of Object.entries(cases)) {
50	    test(name, async () => assert.deepEqual(await lookUp(reply), [unavailable(CIN), unavailable(LLPIN)]));
51	  }
52	});
53	
54	// A request that never gets a reply, until it is cancelled.
55	const hang = (_, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
56	
57	test("cancelling the request ends the wait", async () => {
58	  const request = new AbortController();
59	  const waiting = lookUp(hang, request);
60	  request.abort();
61	  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
62	});
63	
64	// The page stops waiting after 35 seconds, which app.test.js checks. A late answer is still useful.
65	test("UX-10: a request without a reply is closed after 60 seconds, and not before", async (t) => {
66	  t.mock.timers.enable({ apis: ["setTimeout"] });
67	  const request = new AbortController();
68	  const waiting = lookUp(hang, request);
69	  t.mock.timers.tick(59_999);
70	  assert.equal(request.signal.aborted, false);
71	  t.mock.timers.tick(1);
72	  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
73	});
74	
75	test("UX-10: the time limits in different files fit together", async () => {
76	  const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
77	  const backendLimitMs = vercel.functions["api/lookup.js"].maxDuration * 1_000;
78	
79	  assert.equal(WAIT_LIMIT_MS, 35_000);
80	  assert.ok(LIMITS.totalMs + 5_000 <= WAIT_LIMIT_MS); // normally, the reply arrives while the page is waiting
81	  assert.ok(LIMITS.totalMs + 5_000 <= backendLimitMs); // and Vercel never cuts it off
82	  // When the page may ask again, the backend has normally stopped, even if the request took 15 seconds to arrive.
83	  assert.ok(backendLimitMs + 15_000 <= REQUEST_LIMIT_MS);
84	});
85	
86	test("T39: no file sent to the browser mentions the key or data.gov.in's API", async () => {
87	  const folder = new URL("../public/", import.meta.url);
88	  const files = (await readdir(folder, { recursive: true, withFileTypes: true })).filter((file) => file.isFile());
89	  assert.ok(files.length >= 7);
90	  for (const file of files) {
91	    const text = await readFile(`${file.parentPath}/${file.name}`, "utf8");
92	    assert.doesNotMatch(text, /DATA_GOV|api-key|api\.data\.gov\.in/, file.name);
93	  }
94	});
95	
```

</details>

**Progress note · 22:01:38**

Requests from `lookUpAll()` fire back-to-back, so up to 9 per second can hit the API; I'm adding a 500 ms gap in `tryOnce()`, which covers retries too. Before editing, I'll baseline `lookup-api.test.js`, since it uses real limits and could be affected.



<details>
<summary>Tool call 928 · Bash: Record a baseline, and find which tests go through the real backend code · 22:01:42</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/pace"; git ls-files -z | xargs -0 sha256sum > "$S/pace/before.sha"; sha256sum .env .git/index .git/HEAD .git/refs/heads/* > "$S/pace/private-before.sha"; echo "fingerprints: $(wc -l < "$S/pace/before.sha") files"
echo "=== tests that reach the real backend function or register code"; grep -lE "api/lookup\.js|register\.js|dev-server" tests/*.js; grep -nE "api/lookup|register\.js|fetch" tests/dev-server.test.js 2>/dev/null | head -20; ls tests
echo "=== baseline"; env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pace/baseline.txt" 2>&1; echo "exit $?"; grep -E "^ℹ" "$S/pace/baseline.txt"
echo "=== can Node's fake clock control the wait() that register.js imports?"; cat > "$S/pace/clock.test.mjs" <<'EOF'
import { test } from "node:test"; import { setTimeout as wait } from "node:timers/promises";
test("x", async (t) => { t.mock.timers.enable({ apis: ["setTimeout", "Date"] }); const started = performance.now(); let done = false; const w = wait(300).then(() => { done = true; }); t.mock.timers.tick(300); await new Promise((r) => setImmediate(r)); console.log("moved by the fake clock:", done); await w; console.log("took", Math.round(performance.now() - started), "ms of real time"); });
EOF
timeout 20 node "$S/pace/clock.test.mjs" 2>&1 | grep -E "moved|took|Error" ; node --version
```

**description:** `Record a baseline, and find which tests go through the real backend code`

**timeout:** `125000`

</details>

<details>
<summary>Tool call 929 · Bash: See what the page shows while waiting, and which documents describe the lookup pace · 22:01:44</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== what the page shows while it waits"; grep -nE "Checking|Looking|checking|disabled|WAIT_LIMIT" public/js/app.js public/js/results.js public/index.html | cut -c1-200; echo; echo "=== documents that describe this behaviour (for later, not to edit now)"; grep -nE "at once|at a time|30 seconds|API-3|API-7|per second|burst" docs/requirements.md docs/architecture.md README.md CLAUDE.md | cut -c1-230
```

**description:** `See what the page shows while waiting, and which documents describe the lookup pace`

</details>

<details>
<summary>Output of tool call 928 · 22:04:30</summary>

```text
fingerprints: 33 files
=== tests that reach the real backend function or register code
tests/dev-server.test.js
tests/lookup-api.test.js
tests/lookup.test.js
tests/register.test.js
38:  await writeFile(join(folder, "api/lookup.js"), FAKE_LOOKUP);
58:// fetch() would tidy "/../" before sending it, so this sends the path exactly as given.
123:describe("/api/lookup", () => {
125:    const { status, headers, body } = await send("POST", "/api/lookup", '{"identifiers":["₹"]}', { "Content-Type": "application/json" });
133:      const { status, headers } = await send(method, "/api/lookup");
140:    const { status, body } = await send("POST", "/api/lookup", "crash");
147:  test("the backend's own file is never served", () => assertNotFound("/api/lookup.js"));
app.test.js
dev-server.test.js
identifiers.test.js
list.test.js
lookup-api.test.js
lookup.test.js
register.test.js
results.test.js
=== baseline
exit 0
ℹ tests 410
ℹ suites 59
ℹ pass 409
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 3276.101
=== can Node's fake clock control the wait() that register.js imports?
moved by the fake clock: false
took 301 ms of real time
v24.16.0
```

</details>

<details>
<summary>Output of tool call 929 · 22:04:30</summary>

```text
=== what the page shows while it waits
public/js/app.js:8:import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
public/js/app.js:72:// ---------- Checking ----------
public/js/app.js:96:  checkButton.disabled = busy;
public/js/app.js:97:  checkButton.textContent = busy ? "Checking…" : "Check";
public/js/app.js:195:  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
public/js/results.js:114:    return { state: "waiting", details: [], messages: ["Checking the register…"] };
public/js/results.js:162:  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;

=== documents that describe this behaviour (for later, not to edit now)
docs/requirements.md:343:| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
docs/requirements.md:347:| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
docs/requirements.md:365:**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds
docs/requirements.md:379:| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
docs/requirements.md:492:| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
docs/requirements.md:501:  - **What the page cannot prevent:** after a lost connection, our backend may still be working on the request. The same numbers can then be looked up twice at once, in two ways:
docs/requirements.md:506:- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, sho
docs/requirements.md:696:| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
docs/requirements.md:698:| T38 | 10 lookups | Never more than 3 at once |
docs/requirements.md:835:| 28 | UX-4 | Prevent sending the same submission twice at once |  |
docs/architecture.md:20:│    → show results at once    │          │ 5. Look up, at most  │     │          │
docs/architecture.md:21:│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
docs/architecture.md:84:app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
docs/architecture.md:130:| Has an answer | It is not sent again. The answer is shown at once |
docs/architecture.md:143:| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are "unavailable" | `src/register.js` |
docs/architecture.md:154:- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
docs/architecture.md:161:  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test
docs/architecture.md:164:- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
docs/architecture.md:268:| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
README.md:3:Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you. It can also 
README.md:24:- Checks CINs and LLPINs together, up to 50,000 characters at a time
README.md:33:- Shows the format results at once, without waiting for the register
README.md:42:- Shows results 100 at a time
README.md:59:3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
README.md:77:**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds.
CLAUDE.md:61:  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply
```

</details>

**Progress note · 22:08:21**

The test suite takes 3.3 seconds across 410 tests, and the real-gap tests need short real delays since fake clocks can't control the wait in register.js. Bookings go out in list order at 500 ms intervals, so the lookup-api tests turn the gap off and check the real gap separately.



<details>
<summary>Tool call 930 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 22:08:21</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

**old_string:**

```text
  atOnce: 3, // API-3
  attemptMs: 8_000, // API-4
```

**new_string:**

```text
  atOnce: 3, // API-3
  startGapMs: 500, // the least time between the starts of two requests, so about 2 start each second
  attemptMs: 8_000, // API-4
```

</details>

<details>
<summary>Tool call 931 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 22:08:23</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

**old_string:**

```text
  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
```

**new_string:**

```text
  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
```

</details>

<details>
<summary>Tool call 932 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 22:08:26</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

**old_string:**

```text
async function tryOnce(identifier, run) {
  if (!run.apiKey) return unavailable("key_missing");
  if (run.rateLimited)
```

**new_string:**

```text
// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
// order in which they are asked for. Running only 3 at once is not enough: when answers are quick,
// about 8 requests start each second, and data.gov.in has refused such a burst (HTTP 429).
// This spreads out one submission only. It cannot see the requests of other visitors.
async function waitForTurn(run) {
  const startsAt = Math.max(Date.now(), run.nextStartAt);
  run.nextStartAt = startsAt + run.limits.startGapMs;

  // After a refusal, or at the total limit, nothing more is sent. So there is nothing to wait for.
  const waitUntil = Math.min(startsAt, run.endsAt);
  while (Date.now() < waitUntil && !run.rateLimited) {
    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again
  }
}

async function tryOnce(identifier, run) {
  if (!run.apiKey) return unavailable("key_missing");
  await waitForTurn(run); // the retry waits for its turn too
  if (run.rateLimited)
```

</details>

<details>
<summary>Output of tool call 930 · 22:08:52</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 931 · 22:08:57</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 932 · 22:08:59</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

### Claude · 30 December 2026, 22:09:01 IST

Before touching any test, I'll run the existing ones unchanged against the new code, to see exactly what the gap affects.

<details>
<summary>Tool call 933 · Bash: Run the unchanged tests against the new code to see what the gap affects · 22:09:04</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; env -u DATA_GOV_IN_API_KEY timeout 170 npm test > "$S/pace/old-tests-new-code.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped|duration)" "$S/pace/old-tests-new-code.txt"; echo "=== failing"; grep -E "^\s*✖" "$S/pace/old-tests-new-code.txt" | sort -u | head; grep -nE "AssertionError|actual:|expected:|!==" "$S/pace/old-tests-new-code.txt" | head -12; echo "=== slowest"; grep -oE "✔ .*\([0-9.]+ms\)" "$S/pace/old-tests-new-code.txt" | sed -E 's/^(.*) \(([0-9.]+)ms\)$/\2 \1/' | sort -rn | awk '$1>900' | head -20 | cut -c1-130
```

**description:** `Run the unchanged tests against the new code to see what the gap affects`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 933 · 22:10:23</summary>

```text
exit 1
ℹ tests 410
ℹ pass 408
ℹ fail 1
ℹ skipped 1
ℹ duration_ms 73930.9571
=== failing
  ✖ T38: 25 different identifiers, even with repeats, and never more than 3 at once (12030.7451ms)
✖ T38: 25 different identifiers, even with repeats, and never more than 3 at once (12030.7451ms)
✖ accepted requests (12607.2997ms)
✖ failing tests:
546:  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
548:  1 !== 3
555:    actual: 1,
556:    expected: 3,
=== slowest
24555.4216 ✔ SEC-9: the size of a reply
18155.1856 ✔ IN-14: an entry that is not valid gets its own answer, and never stops the others
12584.5528 ✔ IN-18: limits on one request
12014.1405 ✔ IN-11: bad entries do not use a place in the limit of 25
12013.8218 ✔ T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes
12009.514 ✔ T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them
12006.3406 ✔ T95: a record that is too large is refused whole after one attempt, and the page is told why
4563.3409 ✔ API-9: a redirect is never followed, so the key never reaches another site
1494.3591 ✔ UX-4: the page never asks again about a number that is being looked up
1019.3863 ✔ failed lookups
1014.5907 ✔ some succeed and some fail
```

</details>

**Progress note · 22:10:28**

One test fails as predicted, since 2 ms answers can't overlap at a 500 ms spacing, and the suite now takes 74 seconds instead of 3. I'm giving register.test.js an explicit zero gap for the old tests and a new group for the spacing.



<details>
<summary>Tool call 934 · Bash: Add the spacing tests, turn the gap off for the older ones, and run the whole suite · 22:10:47</summary>

**command:**

```bash
cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/edit-tests.mjs" <<'EOF'
// Makes the planned edits. Stops if any old text is not found exactly once.
import fs from "node:fs";
const root = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests/";
function edit(file, changes) {
  let text = fs.readFileSync(root + file, "utf8");
  for (const [before, after] of changes) {
    if (text.split(before).length !== 2) throw new Error(`${file}: found ${text.split(before).length - 1} times: ${before.slice(0, 60)}`);
    text = text.replace(before, () => after);
  }
  fs.writeFileSync(root + file, text); console.log(`${file}: ${changes.length} edits`);
}

edit("register.test.js", [
  [`import { lookUpAll, todayInIndia } from "../src/register.js";
`, `import { LIMITS, lookUpAll, todayInIndia } from "../src/register.js";
import { MAX_LOOKUPS } from "../public/js/list.js";
`],
  [`const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
`, `const FAST = { atOnce: 3, startGapMs: 0, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
`],
  [`{ atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 }`, `{ atOnce: 3, startGapMs: 0, attemptMs: 80, retryDelayMs: 10, totalMs: 300 }`],
  [`test("T40: the key and the address never appear in results, even when an error contains them", async () => {
`, `describe("requests are spread out, because data.gov.in refuses a burst", () => {
  let startTimes; // when each request started, in milliseconds

  function timedRegister(answer) {
    startTimes = [];
    fakeRegister((...request) => {
      startTimes.push(performance.now());
      return answer(...request);
    });
  }

  // A slow computer can start a request late, but never early. So this checks the earliest time allowed
  // for each request. The 10 milliseconds are for the clock's rounding.
  function assertSpreadOut(gap) {
    startTimes.forEach((time, index) => {
      const after = time - startTimes[0];
      assert.ok(after >= index * gap - 10, \`request \${index + 1} started after \${after} ms\`);
    });
  }

  test("quick answers do not make requests start sooner", async () => {
    timedRegister((identifier) => found(identifier));
    const list = cins(8);
    const results = await lookUp(list, { ...FAST, startGapMs: 50 });
    assertSpreadOut(50);
    assert.deepEqual(requested, list); // in the order of the list
    assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
  });

  test("a retry waits for its turn too", async () => {
    timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
    const results = await lookUp(cins(4), { ...FAST, startGapMs: 50 });
    assert.equal(requested.length, 8); // two for each number
    assertSpreadOut(50);
    assert.ok(results.every(({ outcome }) => outcome === "found"));
  });

  test("T38: slow answers still never overlap more than 3 at a time", async () => {
    let running = 0;
    let most = 0;
    timedRegister(async (identifier) => {
      most = Math.max(most, ++running);
      await new Promise((done) => setTimeout(done, 150));
      running--;
      return found(identifier);
    });
    await lookUp(cins(9), { ...FAST, startGapMs: 10, attemptMs: 1_000 });
    assert.equal(most, 3);
    assertSpreadOut(10);
  });

  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => {
    timedRegister((identifier) => (requested.length === 3 ? json({}, 429) : found(identifier)));
    const startedAt = performance.now();
    const results = await lookUp(cins(25), { ...FAST, startGapMs: 100 });
    assert.equal(requested.length, 3);
    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", "found", ...Array(23).fill("rate_limited")]);
    assert.ok(performance.now() - startedAt < 1_500); // 22 more turns would take another 2.2 seconds
  });

  test("API-7: waiting for a turn never lasts longer than the total limit", async () => {
    timedRegister((identifier) => found(identifier));
    const startedAt = performance.now();
    const results = await lookUp(cins(5), { ...FAST, startGapMs: 60_000, totalMs: 100 });
    assert.ok(performance.now() - startedAt < 1_000);
    assert.equal(requested.length, 1);
    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
  });

  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
  });
});

test("T40: the key and the address never appear in results, even when an error contains them", async () => {
`],
]);

edit("lookup-api.test.js", [
  [`import * as backend from "../api/lookup.js";
`, `import * as backend from "../api/lookup.js";
import { LIMITS } from "../src/register.js";
`],
  [`const realError = console.error;
let requested;`, `const realError = console.error;
const realGap = LIMITS.startGapMs;
let requested;`],
  [`beforeEach(() => {
  process.env.DATA_GOV_IN_API_KEY = KEY;
`, `beforeEach(() => {
  process.env.DATA_GOV_IN_API_KEY = KEY;
  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. One test uses the real gap
`],
  [`  console.error = realError;
  if (realKey`, `  console.error = realError;
  LIMITS.startGapMs = realGap;
  if (realKey`],
  [`    assert.equal(requested.length, 25);
    assert.equal(most, 3);
  });
});
`, `    assert.equal(requested.length, 25);
    assert.equal(most, 3);
  });

  test("with the real limits, requests to the register start half a second apart", async () => {
    LIMITS.startGapMs = realGap;
    const startTimes = [];
    fakeRegister((identifier) => {
      startTimes.push(performance.now());
      return found(identifier);
    });
    assert.equal((await send(cins(3))).status, 200);
    assert.equal(startTimes.length, 3);
    assert.ok(startTimes[1] - startTimes[0] >= 490, \`\${startTimes[1] - startTimes[0]} ms\`);
    assert.ok(startTimes[2] - startTimes[0] >= 990, \`\${startTimes[2] - startTimes[0]} ms\`);
  });
});
`],
]);
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/edit-tests.mjs"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pace/new-tests.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped|duration)" "$S/pace/new-tests.txt"; grep -A9 "✔\? *▶\? *requests are spread out\|▶ requests are spread" "$S/pace/new-tests.txt" | head -12; grep -E "with the real limits" "$S/pace/new-tests.txt"; grep -E "^\s*✖" "$S/pace/new-tests.txt" | sort -u | head
```

**description:** `Add the spacing tests, turn the gap off for the older ones, and run the whole suite`

**timeout:** `125000`

</details>

<details>
<summary>Output of tool call 934 · 22:11:10</summary>

```text
register.test.js: 4 edits
lookup-api.test.js: 5 edits
exit 0
ℹ tests 417
ℹ pass 416
ℹ fail 0
ℹ skipped 1
ℹ duration_ms 3959.4911
▶ requests are spread out, because data.gov.in refuses a burst
  ✔ quick answers do not make requests start sooner (362.64ms)
  ✔ a retry waits for its turn too (359.5878ms)
  ✔ T38: slow answers still never overlap more than 3 at a time (506.5636ms)
  ✔ T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait (407.499ms)
  ✔ API-7: waiting for a turn never lasts longer than the total limit (116.1901ms)
  ✔ the real limits leave time for 25 numbers, even if every one needs its retry (0.8507ms)
✔ requests are spread out, because data.gov.in refuses a burst (1754.4816ms)
✔ T40: the key and the address never appear in results, even when an error contains them (15.7311ms)
▶ getStatus
  ✔ with the real limits, requests to the register start half a second apart (1005.2991ms)
```

</details>

**Progress note · 22:11:29**

All 417 tests pass in 4 seconds. I'm changing them to measure from just before the lookup starts, since timing from the first request could cause false failures on a busy machine.



<details>
<summary>Tool call 935 · Bash: Make the timing checks immune to a slow computer, and run the suite again · 22:11:39</summary>

**command:**

```bash
cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/edit-tests2.mjs" <<'EOF'
import fs from "node:fs";
const root = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests/";
function edit(file, changes) {
  let text = fs.readFileSync(root + file, "utf8");
  for (const [before, after] of changes) {
    if (text.split(before).length !== 2) throw new Error(`${file}: found ${text.split(before).length - 1} times: ${before.slice(0, 60)}`);
    text = text.replace(before, () => after);
  }
  fs.writeFileSync(root + file, text); console.log(`${file}: ${changes.length} edits`);
}
edit("register.test.js", [
  [`  let startTimes; // when each request started, in milliseconds

  function timedRegister(answer) {
    startTimes = [];
    fakeRegister((...request) => {
      startTimes.push(performance.now());
      return answer(...request);
    });
  }

  // A slow computer can start a request late, but never early. So this checks the earliest time allowed
  // for each request. The 10 milliseconds are for the clock's rounding.
  function assertSpreadOut(gap) {
    startTimes.forEach((time, index) => {
      const after = time - startTimes[0];
      assert.ok(after >= index * gap - 10, \`request \${index + 1} started after \${after} ms\`);
    });
  }
`, `  let startTimes; // for each request, in milliseconds since just before the lookups began

  function timedRegister(answer) {
    const began = performance.now();
    startTimes = [];
    fakeRegister((...request) => {
      startTimes.push(performance.now() - began);
      return answer(...request);
    });
  }

  // A busy computer can start a request late, but none may start early. So this checks the earliest
  // time allowed for each one. The 5 milliseconds are for the rounding of the clocks.
  function assertSpreadOut(gap) {
    startTimes.forEach((time, index) => assert.ok(time >= index * gap - 5, \`request \${index + 1} started after \${time} ms\`));
  }
`],
  [`{ ...FAST, startGapMs: 60_000, totalMs: 100 }`, `{ ...FAST, startGapMs: 2_000, totalMs: 100 }`],
]);
edit("lookup-api.test.js", [
  [`    const startTimes = [];
    fakeRegister((identifier) => {
      startTimes.push(performance.now());
      return found(identifier);
    });
    assert.equal((await send(cins(3))).status, 200);
    assert.equal(startTimes.length, 3);
    assert.ok(startTimes[1] - startTimes[0] >= 490, \`\${startTimes[1] - startTimes[0]} ms\`);
    assert.ok(startTimes[2] - startTimes[0] >= 990, \`\${startTimes[2] - startTimes[0]} ms\`);
`, `    const began = performance.now();
    const startTimes = [];
    fakeRegister((identifier) => {
      startTimes.push(performance.now() - began);
      return found(identifier);
    });
    assert.equal((await send(cins(3))).status, 200);
    assert.equal(startTimes.length, 3);
    // 5 milliseconds are for the rounding of the clocks.
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, \`request \${index + 1} started after \${time} ms\`));
`],
]);
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/edit-tests2.mjs"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pace/new-tests.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped|duration)" "$S/pace/new-tests.txt"; git diff --stat; git diff --check && echo "no whitespace problems"
```

**description:** `Make the timing checks immune to a slow computer, and run the suite again`

**timeout:** `125000`

</details>

<details>
<summary>Tool call 936 · Bash: Break the new code in eleven ways in a throwaway copy, to check that the tests notice · 22:11:49</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; rm -rf "$S/pace/mutants"; mkdir -p "$S/pace/mutants"; cd "$P"; for d in public src api scripts tests; do cp -r "$d" "$S/pace/mutants/"; done; cp package.json vercel.json "$S/pace/mutants/"; cat > "$S/pace/mutate.mjs" <<'EOF'
// Breaks the new code in one way at a time, in a throwaway copy, and checks that the tests notice.
import fs from "node:fs"; import { spawnSync } from "node:child_process";
const dir = process.argv[2], file = `${dir}/src/register.js`, good = fs.readFileSync(file, "utf8");
const breaks = {
  "no waiting at all": ["  await waitForTurn(run); // the retry waits for its turn too\n", ""],
  "a real gap of 0": ["startGapMs: 500,", "startGapMs: 0,"],
  "a real gap of 400": ["startGapMs: 500,", "startGapMs: 400,"],
  "a gap too long for 25 numbers with retries": ["startGapMs: 500,", "startGapMs: 600,"],
  "retries do not wait for a turn": ["  return tryOnce(identifier, run);\n}\n\n// Gives", "  return tryOnce(identifier, { ...run, nextStartAt: 0 });\n}\n\n// Gives"],
  "waiting requests share one start time": ["run.nextStartAt = startsAt + run.limits.startGapMs;", "if (startsAt === Date.now() || !run.nextStartAt) run.nextStartAt = startsAt + run.limits.startGapMs;"],
  "the rest still wait after a refusal": ["while (Date.now() < waitUntil && !run.rateLimited)", "while (Date.now() < waitUntil)"],
  "waiting ignores the total limit": ["Math.min(startsAt, run.endsAt)", "startsAt"],
  "a refusal does not stop those already waiting": ["  await waitForTurn(run); // the retry waits for its turn too\n  if (run.rateLimited) return unavailable(\"rate_limited\"); // one refusal stops the rest (API-6)\n", "  if (run.rateLimited) return unavailable(\"rate_limited\");\n  await waitForTurn(run);\n"],
  "4 at once": ["atOnce: 3, // API-3", "atOnce: 4, // API-3"],
  "a worker more than atOnce": ["length: limits.atOnce }", "length: limits.atOnce + 1 }"],
};
let missed = 0;
for (const [name, [before, after]] of Object.entries(breaks)) {
  if (good.split(before).length !== 2) { console.log(`   ?? ${name}: the text to break was found ${good.split(before).length - 1} times`); missed++; continue; }
  fs.writeFileSync(file, good.replace(before, () => after));
  const run = spawnSync(process.execPath, ["--test", "tests/register.test.js", "tests/lookup-api.test.js", "tests/lookup.test.js"], { cwd: dir, encoding: "utf8", timeout: 100_000, env: { ...process.env, DATA_GOV_IN_API_KEY: "" } });
  const failed = [...new Set([...run.stdout.matchAll(/^\s*✖ (.+?) \([\d.]+ms\)$/gm)].map((m) => m[1]))].filter((n) => !/^(requests are|several|rate limiting|accepted|failing)/.test(n));
  if (run.status === 0) missed++;
  console.log(`   ${run.status === 0 ? "MISSED" : "caught"}  ${name}${failed.length ? `: ${failed.slice(0, 3).map((n) => n.slice(0, 74)).join(" | ")}` : ""}`);
}
fs.writeFileSync(file, good); console.log(missed ? `${missed} not caught` : "every break was caught"); process.exit(missed ? 1 : 0);
EOF
timeout 175 node "$S/pace/mutate.mjs" "$S/pace/mutants"
```

**description:** `Break the new code in eleven ways in a throwaway copy, to check that the tests notice`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 935 · 22:12:05</summary>

```text
register.test.js: 2 edits
lookup-api.test.js: 1 edits
exit 0
ℹ tests 417
ℹ pass 416
ℹ fail 0
ℹ skipped 1
ℹ duration_ms 3941.3533
warning: in the working copy of 'src/register.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/lookup-api.test.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/register.test.js', LF will be replaced by CRLF the next time Git touches it
 src/register.js          | 19 +++++++++++-
 tests/lookup-api.test.js | 18 +++++++++++
 tests/register.test.js   | 79 ++++++++++++++++++++++++++++++++++++++++++++++--
 3 files changed, 112 insertions(+), 4 deletions(-)
warning: in the working copy of 'src/register.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/lookup-api.test.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/register.test.js', LF will be replaced by CRLF the next time Git touches it
no whitespace problems
```

</details>

<details>
<summary>Output of tool call 936 · 22:13:17</summary>

```text
   caught  no waiting at all: with the real limits, requests to the register start half a second apart | quick answers do not make requests start sooner | a retry waits for its turn too
   caught  a real gap of 0: with the real limits, requests to the register start half a second apart
   caught  a real gap of 400: with the real limits, requests to the register start half a second apart
   caught  a gap too long for 25 numbers with retries: the real limits leave time for 25 numbers, even if every one needs its ret
   caught  retries do not wait for a turn: a retry waits for its turn too
   caught  waiting requests share one start time: with the real limits, requests to the register start half a second apart | quick answers do not make requests start sooner | a retry waits for its turn too
   caught  the rest still wait after a refusal: T33: after a refusal nothing more is sent, earlier results stay, and the r
   caught  waiting ignores the total limit: API-7: waiting for a turn never lasts longer than the total limit
   caught  a refusal does not stop those already waiting: T33: after a refusal nothing more is sent, earlier results stay, and the r
   caught  4 at once: T38: 25 different identifiers, even with repeats, and never more than 3 at
   caught  a worker more than atOnce: T38: 25 different identifiers, even with repeats, and never more than 3 at | T33: a 429 is never retried, stops the rest, and keeps earlier results | T38: never more than 3 at once, and results keep their order
every break was caught
```

</details>

**Progress note · 22:13:36**

The tests catch all eleven ways of breaking it. Next I'll run the real old and new code on a simulated clock through thousands of random slow, hanging, failing and refused requests, to measure the cost near the 30-second limit.



<details>
<summary>Tool call 937 · Bash: Run the real code through 6,000 random situations on a simulated clock and check every rule · 22:13:59</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; GIT_OPTIONAL_LOCKS=0 git show HEAD:src/register.js > "$S/register-old.txt"; cp src/register.js "$S/register-new.txt"
cat > "$S/virtual.mjs" <<'EOF'
// Runs the REAL code of src/register.js, old and new, on a simulated clock. No waiting, and no network.
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const here = import.meta.dirname, RealDate = Date;
const clock = { now: 0, events: [], count: 0, late: () => 0, early: () => 0 };
const at = (time, run) => { const e = { time, n: clock.count++, run }; let i = clock.events.length; while (i && (clock.events[i - 1].time > time)) i--; clock.events.splice(i, 0, e); };
globalThis.VIRTUAL = {
  wait: (ms) => new Promise((done) => at(clock.now + Math.max(1, ms - clock.early()) + clock.late(), done)),
  Date: class extends RealDate { static now() { return clock.now; } constructor(...a) { if (a.length) super(...a); else super(clock.now); } },
  AbortSignal: { timeout(ms) { if (!(ms >= 0)) throw new RangeError(`timeout of ${ms}`); const s = { reason: new DOMException("time is up", "TimeoutError") }; at(clock.now + ms, () => s.onabort?.()); return s; } },
  fetch: (...a) => VIRTUAL.register(...a),
};
async function load(name) {
  const text = fs.readFileSync(path.join(here, `register-${name}.txt`), "utf8"), line = 'import { setTimeout as wait } from "node:timers/promises";';
  if (text.split(line).length !== 2) throw new Error("import line not found");
  const file = path.join(here, `virtual-${name}.mjs`); fs.writeFileSync(file, text.replace(line, "const { wait, Date, AbortSignal } = globalThis.VIRTUAL; const fetch = globalThis.VIRTUAL.fetch;"));
  return import(pathToFileURL(file).href);
}
export const versions = { old: await load("old"), new: await load("new") };
export const cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`);
const body = (records) => ({ ok: true, status: 200, json: async () => ({ status: "ok", records }) });
export const ANSWERS = {
  found: (CIN) => body([{ CIN, CompanyName: "A COMPANY" }]), not_found: () => body([]), bad: () => ({ ok: true, status: 200, json: async () => JSON.parse("<") }),
  429: () => ({ ok: false, status: 429 }), 403: () => ({ ok: false, status: 403 }), 503: () => ({ ok: false, status: 503 }), 500: () => ({ ok: false, status: 500 }),
};
// behaviour(identifier, attempt) gives { kind, after }: what the pretend register does, and after how many ms.
export async function simulate(version, list, behaviour, { late = () => 0, early = () => 0 } = {}) {
  Object.assign(clock, { now: 1_800_000_000_000, events: [], count: 0, late, early }); const began = clock.now, sent = []; let running = 0, most = 0, results = null, problem = null;
  VIRTUAL.register = (address, { signal }) => {
    const identifier = address.searchParams.get("filters[CIN]"), attempt = sent.filter((r) => r.identifier === identifier).length + 1, plan = behaviour(identifier, attempt);
    const request = { identifier, attempt, kind: plan.kind, start: clock.now - began, end: null }; sent.push(request); most = Math.max(most, ++running);
    return new Promise((resolve, reject) => {
      const finish = (act) => { if (request.end !== null) return; request.end = clock.now - began; running--; act(); };
      if (plan.kind !== "hang") at(clock.now + plan.after, () => finish(() => (plan.kind === "lost" ? reject(new TypeError("fetch failed")) : resolve(ANSWERS[plan.kind](identifier)))));
      signal.onabort = () => finish(() => { request.timedOut = true; reject(signal.reason); });
    });
  };
  versions[version].lookUpAll(list, { apiKey: "MADE-UP", today: "2026-12-30" }).then((r) => { results = r; }, (e) => { problem = e; });
  for (;;) { await new Promise(setImmediate); if (problem) throw problem; if (results) break; const next = clock.events.shift(); if (!next) throw new Error("stuck: nothing left to happen"); clock.now = Math.max(clock.now, next.time); next.run(); }
  return { results, sent, most, took: clock.now - began };
}
EOF
cat > "$S/fuzz.mjs" <<'EOF'
import { cins, simulate } from "./virtual.mjs";
let seed = 20261230; const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; const between = (a, b) => Math.round(a + random() * (b - a));
const RUNS = Number(process.argv[2]), tally = { runs: 0, requests: 0, refusedRuns: 0, outOfTimeRuns: 0, retries: 0 }; let shortest = Infinity, longest = 0; const problems = {};
const check = (ok, name, info) => { if (!ok) (problems[name] ??= []).push(info); };
for (let i = 0; i < RUNS; i++) {
  const n = random() < 0.4 ? 25 : between(1, 25), list = cins(n), mood = random(), weights = mood < 0.35 ? { found: 12, not_found: 4 } : mood < 0.75 ? { found: 20, not_found: 5, hang: 3, slow: 3, lost: 1, 503: 2, 500: 1, 403: 1, bad: 1, 429: 0.4 } : { found: 5, hang: 6, slow: 3, lost: 2, 503: 3, 429: 0.1 };
  const total = Object.values(weights).reduce((a, b) => a + b); const pick = () => { let r = random() * total; for (const [k, w] of Object.entries(weights)) if ((r -= w) < 0) return k; return "found"; };
  const behaviour = () => { const k = pick(); return k === "slow" ? { kind: "found", after: between(600, 7_990) } : { kind: k, after: between(20, 600) }; };
  const { results, sent, most, took } = await simulate("new", list, behaviour, { early: () => (random() < 0.2 ? 1 : 0) }); const info = `run ${i}`;
  tally.runs++; tally.requests += sent.length; longest = Math.max(longest, took);
  for (let k = 1; k < sent.length; k++) { const gap = sent[k].start - sent[k - 1].start; shortest = Math.min(shortest, gap); check(gap >= 500, "two starts less than 500 ms apart", `${info}: ${gap}`); }
  check(sent[0].start === 0, "the first request waited", info); check(most <= 3, "more than 3 at once", info); check(took <= 30_000, "longer than 30 seconds", `${info}: ${took}`);
  const firsts = sent.filter((r) => r.attempt === 1).map((r) => r.identifier); check(firsts.join() === list.slice(0, firsts.length).join(), "not in the order of the list", info);
  const refusal = Math.min(...sent.filter((r) => r.kind === "429" && !r.timedOut).map((r) => r.end)); if (refusal < Infinity) tally.refusedRuns++;
  check(sent.every((r) => r.start <= refusal), "a request started after a refusal", info);
  check(results.length === n && results.every((r, k) => r.identifier === list[k]), "a result is missing or out of order", info); if (results.some((r) => r.reason === "out_of_time")) tally.outOfTimeRuns++;
  for (const result of results) {
    const tries = sent.filter((r) => r.identifier === result.identifier), last = tries.at(-1); check(tries.length <= 2, "more than one retry", info);
    if (tries.length === 2) { tally.retries++; const [a, b] = tries; check(a.timedOut || ["lost", "503", "500"].includes(a.kind), `a retry after ${a.kind}`, info); check(b.start - a.end >= 999, "a retry after less than a second", `${info}: ${b.start - a.end}`); }
    const good = tries.find((r) => ["found", "not_found"].includes(r.kind) && !r.timedOut); check(good ? result.outcome === good.kind : result.outcome === "unavailable", "an answer was lost or invented", info);
    if (last?.kind === "429" && !last.timedOut) check(result.reason === "rate_limited", "a refusal without its reason", info);
    if (!tries.length) check(["rate_limited", "out_of_time"].includes(result.reason), "never sent, but another reason", `${info}: ${result.reason}`);
    if (tries.length === 1 && last.timedOut && last.end < 28_900 && refusal === Infinity) check(result.reason === "out_of_time", "no retry after a time-out, although there was time", `${info}: ended ${last.end}, ${result.reason}`);
  }
}
console.log(tally, `\nshortest time between two starts: ${shortest} ms; longest run: ${longest} ms`); console.log(Object.keys(problems).length ? problems : "no rule was broken");
for (const k of Object.keys(problems)) console.log(k, problems[k].length, problems[k].slice(0, 3)); process.exit(Object.keys(problems).length ? 1 : 0);
EOF
timeout 170 node "$S/fuzz.mjs" 6000; echo "exit $?"
```

**description:** `Run the real code through 6,000 random situations on a simulated clock and check every rule`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 937 · 22:14:12</summary>

```text
{
  runs: 6000,
  requests: 109669,
  refusedRuns: 616,
  outOfTimeRuns: 744,
  retries: 15342
} 
shortest time between two starts: 500 ms; longest run: 30000 ms
no rule was broken
exit 0
```

</details>

**Progress note · 22:14:17**

No rule was broken across 6,000 runs of about 110,000 simulated requests; I'm running the old code through the same check to confirm it can fail, then comparing old and new on request-hang behavior.



<details>
<summary>Tool call 938 · Bash: Confirm the check catches the old code, then compare old and new timing · 22:14:29</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; cd "$S"; sed 's/await simulate("new"/await simulate("old"/' fuzz.mjs > fuzz-old.mjs; echo "=== the OLD code through the same check"; timeout 60 node fuzz-old.mjs 600 | grep -vE "^\s+'|^\s+\.\.\.|^\{$|^\}|\[$|\]" | cut -c1-200 | tail -5
cat > compare.mjs <<'EOF'
import { cins, simulate } from "./virtual.mjs";
let seed = 7; const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; const quick = () => Math.round(300 + random() * 150);
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, seconds = (ms) => (ms / 1000).toFixed(1);
const busiest = (sent) => Math.max(...sent.map((r) => sent.filter((o) => o.start >= r.start && o.start < r.start + 1000).length));
console.log("1. Every request answered after 0.30 to 0.45 seconds (200 runs each)");
for (const n of [1, 2, 5, 10, 25]) { const row = []; for (const v of ["old", "new"]) { const runs = []; for (let i = 0; i < 200; i++) runs.push(await simulate(v, cins(n), () => ({ kind: "found", after: quick() }))); row.push(`${v}: ${seconds(mean(runs.map((r) => r.took)))} s, at most ${Math.max(...runs.map((r) => busiest(r.sent)))} starts in one second, at most ${Math.max(...runs.map((r) => r.most))} at once`); } console.log(`   ${String(n).padStart(2)} numbers | ${row.join(" | ")}`); }
console.log("2. 25 numbers, every one fails once and then works");
for (const v of ["old", "new"]) { const r = await simulate(v, cins(25), (_, attempt) => ({ kind: attempt === 1 ? "503" : "found", after: quick() })); console.log(`   ${v}: ${seconds(r.took)} s, ${r.results.filter((x) => x.outcome === "found").length} answered, ${r.sent.length} requests`); }
console.log("3. 25 numbers, and some first requests hang until the 8-second limit. Their retry works. 1,000 random runs each");
for (const hangs of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) { const row = []; for (const v of ["old", "new"]) { const left = [], took = []; for (let i = 0; i < 1000; i++) { const list = cins(25), stuck = new Set(); while (stuck.size < hangs) stuck.add(list[Math.floor(random() * 25)]); const r = await simulate(v, list, (id, attempt) => (attempt === 1 && stuck.has(id) ? { kind: "hang" } : { kind: "found", after: quick() })); left.push(r.results.filter((x) => x.outcome !== "found").length); took.push(r.took); } row.push(`${v}: all answered in ${(100 * left.filter((x) => x === 0).length / 1000).toFixed(0).padStart(3)}% of runs, ${mean(left).toFixed(1).padStart(4)} unanswered on average (worst ${Math.max(...left)}), ${seconds(mean(took)).padStart(4)} s`); } console.log(`   ${hangs} hang | ${row.join(" | ")}`); }
console.log("4. 25 numbers, and every request, retries too, hangs with this chance. 1,000 random runs each");
for (const chance of [0.07, 0.15, 0.27]) { const row = []; for (const v of ["old", "new"]) { const left = []; for (let i = 0; i < 1000; i++) { const r = await simulate(v, cins(25), () => (random() < chance ? { kind: "hang" } : { kind: "found", after: quick() })); left.push(r.results.filter((x) => x.outcome !== "found").length); } row.push(`${v}: all answered in ${(left.filter((x) => x === 0).length / 10).toFixed(0).padStart(3)}% of runs, ${mean(left).toFixed(1)} unanswered on average`); } console.log(`   ${(chance * 100).toFixed(0)}% | ${row.join(" | ")}`); }
console.log("5. Every request hangs"); for (const v of ["old", "new"]) { const r = await simulate(v, cins(25), () => ({ kind: "hang" })); console.log(`   ${v}: stopped after ${seconds(r.took)} s, ${r.sent.length} requests, at most ${r.most} at once`); }
console.log("6. The 11th request is refused (429)"); for (const v of ["old", "new"]) { let count = 0; const r = await simulate(v, cins(25), () => ({ kind: ++count === 11 ? "429" : "found", after: quick() })); console.log(`   ${v}: ${r.results.filter((x) => x.outcome === "found").length} answers kept, ${r.results.filter((x) => x.reason === "rate_limited").length} rate limited, ${r.sent.length} requests; refused at ${seconds(r.sent[10].end)} s, reply at ${seconds(r.took)} s`); }
EOF
echo "=== old and new compared"; timeout 170 node compare.mjs
```

**description:** `Confirm the check catches the old code, then compare old and new timing`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 938 · 22:15:02</summary>

```text
=== the OLD code through the same check
  requests: 10896,
  refusedRuns: 58,
  outOfTimeRuns: 73,
  retries: 1691
shortest time between two starts: 0 ms; longest run: 30000 ms
=== old and new compared
1. Every request answered after 0.30 to 0.45 seconds (200 runs each)
    1 numbers | old: 0.4 s, at most 1 starts in one second, at most 1 at once | new: 0.4 s, at most 1 starts in one second, at most 1 at once
    2 numbers | old: 0.4 s, at most 2 starts in one second, at most 2 at once | new: 0.9 s, at most 2 starts in one second, at most 1 at once
    5 numbers | old: 0.8 s, at most 5 starts in one second, at most 3 at once | new: 2.4 s, at most 2 starts in one second, at most 1 at once
   10 numbers | old: 1.4 s, at most 10 starts in one second, at most 3 at once | new: 4.9 s, at most 2 starts in one second, at most 1 at once
   25 numbers | old: 3.3 s, at most 11 starts in one second, at most 3 at once | new: 12.4 s, at most 2 starts in one second, at most 1 at once
2. 25 numbers, every one fails once and then works
   old: 15.6 s, 25 answered, 50 requests
   new: 25.2 s, 25 answered, 50 requests
3. 25 numbers, and some first requests hang until the 8-second limit. Their retry works. 1,000 random runs each
   0 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0),  3.3 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 12.4 s
   1 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 10.7 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 15.9 s
   2 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 11.7 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 17.7 s
   3 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 13.5 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 19.5 s
   4 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 20.1 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 23.4 s
   5 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 21.0 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 1), 25.9 s
   6 hang | old: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 22.3 s | new: all answered in 100% of runs,  0.0 unanswered on average (worst 0), 27.5 s
   7 hang | old: all answered in  86% of runs,  0.1 unanswered on average (worst 1), 29.4 s | new: all answered in  16% of runs,  0.8 unanswered on average (worst 2), 29.8 s
   8 hang | old: all answered in  39% of runs,  0.7 unanswered on average (worst 2), 29.6 s | new: all answered in   0% of runs,  1.8 unanswered on average (worst 3), 30.0 s
   9 hang | old: all answered in   0% of runs,  1.6 unanswered on average (worst 4), 29.9 s | new: all answered in   0% of runs,  3.9 unanswered on average (worst 12), 30.0 s
4. 25 numbers, and every request, retries too, hangs with this chance. 1,000 random runs each
   7% | old: all answered in  88% of runs, 0.1 unanswered on average | new: all answered in  87% of runs, 0.1 unanswered on average
   15% | old: all answered in  55% of runs, 0.6 unanswered on average | new: all answered in  55% of runs, 0.8 unanswered on average
   27% | old: all answered in  14% of runs, 3.3 unanswered on average | new: all answered in  10% of runs, 4.4 unanswered on average
5. Every request hangs
   old: stopped after 30.0 s, 12 requests, at most 3 at once
   new: stopped after 30.0 s, 12 requests, at most 3 at once
6. The 11th request is refused (429)
   old: 13 answers kept, 12 rate limited, 14 requests; refused at 1.5 s, reply at 1.8 s
   new: 10 answers kept, 15 rate limited, 11 requests; refused at 5.4 s, reply at 6.0 s
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 22:15:13**

The timing check does catch the old code, and up to 6 of 25 hanging requests still fit within 30 seconds, with more numbers timing out only from 7 on. Next I'll check that the new timing tests stay reliable on a busy machine and that the simulated check catches other faults too.



<details>
<summary>Tool call 939 · Bash: Check that other faults are noticed, and that the timing tests stay reliable under load · 22:15:19</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; cd "$S"; echo "=== other faults, through the simulated check"
cp register-new.txt keep-new.txt
try() { node -e '
const fs=require("fs");const [,f,a,b]=process.argv;const t=fs.readFileSync("keep-new.txt","utf8");if(t.split(a).length!==2){console.log("text not found");process.exit(1)}fs.writeFileSync("register-new.txt",t.replace(a,()=>b));' x "$2" "$3"; out=$(timeout 60 node fuzz.mjs 500 2>&1); echo "   $? $1: $(echo "$out" | grep -E '^[a-z].* [0-9]+ \[' | cut -c1-60 | sed -E 's/ \[.*//' | paste -sd';' -)"; }
try "waiting ignores the total limit" "Math.min(startsAt, run.endsAt)" "startsAt"
try "refusals are not noticed" "run.rateLimited = true;" ""
try "a second retry" "  return tryOnce(identifier, run);
}" "  await tryOnce(identifier, run); return tryOnce(identifier, run);
}"
cp keep-new.txt register-new.txt; cmp register-new.txt "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js" && echo "   (the unchanged code is back)"
echo "=== the two changed test files, 24 times, with 8 at once to keep the computer busy"; cd "$S/mutants"; for f in src/register.js tests/register.test.js tests/lookup-api.test.js; do cp "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/$f" "$f"; done
date +%T; for round in 1 2 3; do for i in 1 2 3 4 5 6 7 8; do (env -u DATA_GOV_IN_API_KEY node --test tests/register.test.js tests/lookup-api.test.js > "$S/busy-$round-$i.txt" 2>&1; echo $? > "$S/busy-$round-$i.exit") & done; wait; done; date +%T
echo "runs that passed: $(cat "$S"/busy-*.exit | grep -c '^0$') of 24"; grep -hE "^\s*✖" "$S"/busy-*.txt | sort | uniq -c | head
```

**description:** `Check that other faults are noticed, and that the timing tests stay reliable under load`

**timeout:** `180000`

</details>

<details>
<summary>Tool call 940 · Bash: Check that the page test script waits long enough for a slower backend · 22:15:20</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview"; grep -nE "seconds|_000|until\(|timeout|MAX|limit" "$S/page-tests.mjs" | cut -c1-190 | head -50; echo ...; cat "$S/fake-register.mjs" | cut -c1-260 | head -40; grep -nE "BASE|save\(" "$S/common.mjs" | cut -c1-200 | head
```

**description:** `Check that the page test script waits long enough for a slower backend`

</details>

<details>
<summary>Output of tool call 939 · 22:15:44</summary>

```text
=== other faults, through the simulated check
   1 waiting ignores the total limit: longer than 30 seconds 68
   1 refusals are not noticed: a request started after a refusal 57
   1 a second retry: more than one retry 1071;an answer was lost or invented 344
   (the unchanged code is back)
=== the two changed test files, 24 times, with 8 at once to keep the computer busy
22:15:28
22:15:44
runs that passed: 24 of 24
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 940 · 22:16:29</summary>

```text
1:// Uses the page in real Chrome, as a visitor would. At most 26 real lookups: 1 for repeats and 25 for the limit.
8:const MAX_REAL_LOOKUPS = 26;
24:const SAYS = { notFound: wording("Not found"), unavailable: wording("Register unavailable"), rateLimited: wording("Register unavailable: rate limited"),
31:const debugAddress = await new Promise((resolve, reject) => { let text = ""; chrome.stderr.on("data", (part) => { text += part; const found = text.match(/ws:\/\/\S+/); if (found) resolve(
56:    if (mode === "rate_limited" || mode === "record_too_large") return void await fulfil(requestId, 200, simulated(identifiers, { reason: mode }));
60:    if (realLookups > MAX_REAL_LOOKUPS) { say("STOPPED: this would be more real lookups than planned"); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); ret
92:async function answered(limit = 45_000) { const started = Date.now(); let now; do { now = await see(); if (!now.off && now.button === "Check" && !/^Checking/.test(now.register)) return no
134:  ok("lines 26 to 30, and the repeat of line 26, say that the limit was reached", past.every((e) => e.register === "not_checked" && same(e.says, [SAYS.notChecked]) && e.about.Name.value 
135:  ok("they are still valid, with their decoded details", past.every((e) => e.status === "Valid format" && value(e, "Listing") === "Unlisted" && value(e, "State") === "Maharashtra" && val
141:  await shot("C-limit");
159:  ok("T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited", same(["Company or LLP", "Listing", "State", "Year of incorporation", "Company type"].map((l) => value(
175:  let requests = sent.length; mode = "rate_limited"; await press(); now = await answered();
177:  ok("rate limited: the approved message", now.entries.every((e) => same(e.says, [SAYS.rateLimited])), now.entries.map((e) => e.says));
183:  say("   no reply at all. This part takes about 36 seconds");
187:  ok("after 33.5 seconds it still waits", same(state(), ["waiting", "waiting"]) && now.off, state());
188:  now = await answered(6_000); const waited = (Date.now() - startedAt) / 1000;
189:  ok(`after about 35 seconds it stops waiting (${waited.toFixed(1)}), and the button is back`, same(state(), ["unavailable", "unavailable"]) && waited > 34 && waited < 36.5, [state(), wa
192:  await fulfil(held.requestId, 200, simulated(held.identifiers, { outcome: "found", reason: null, record })); now = await answered(3_000);
199:  ok("both real replies: 200, one result for each number, under 30,000 bytes, nothing private", replies.length === 2 && replies.every((r) => r.status === 200 && r.bytes < 30_000 && !r.pr
...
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
1:// Shared by the Preview tests. BASE is a local server (rehearsal) or the Preview (the real run).
5:export const BASE = process.env.BASE ?? "http://localhost:3999";
6:export const IS_PREVIEW = BASE.startsWith("https://");
8:if (IS_PREVIEW && new URL(BASE).host !== PREVIEW_HOST) throw new Error("only the Preview of hosting-test may be tested");
23:// Only ever given to requests for BASE.
```

</details>

**Progress note · 22:16:39**

Both checks passed: the simulated test catches each fault, and 24 of 24 runs succeeded on a loaded machine. I'm now running the full visitor path in real Chrome against the changed backend, after first moving the Preview screenshots aside so they aren't overwritten.



<details>
<summary>Tool call 941 · Bash: Run the page tests in Chrome against the changed backend with a pretend register · 22:16:45</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cp -r "$S/preview/results" "$S/preview/results-real-preview-run"; ls "$S/preview/results-real-preview-run" | wc -l
rm -rf "$S/pace/copy"; mkdir -p "$S/pace/copy"; cd "$P"; for d in public src api scripts tests docs; do cp -r "$d" "$S/pace/copy/"; done; cp package.json vercel.json "$S/pace/copy/"; ls -A "$S/pace/copy" | tr '\n' ' '; [ -e "$S/pace/copy/.env" ] && echo "ENV PRESENT" || echo "(no .env in the copy)"
cat > "$S/pace/timed-register.mjs" <<'EOF'
import fs from "node:fs"; import "../preview/fake-register.mjs";
const pretend = globalThis.fetch; globalThis.fetch = (address, options) => { fs.appendFileSync(process.env.LOOKUP_TIMES, `${performance.now()}\n`); return pretend(address, options); };
EOF
cd "$S/pace"; : > lookups.txt; : > times.txt
(cd "$S/pace/copy" && PORT=3999 LOOKUP_LOG="$S/pace/lookups.txt" LOOKUP_TIMES="$S/pace/times.txt" NODE_OPTIONS="--import=file:///$S/pace/timed-register.mjs" node scripts/dev-server.js > "$S/pace/server.txt" 2>&1 &); for i in $(seq 1 40); do curl -s -o /dev/null --max-time 2 http://localhost:3999/ && break; sleep 0.25; done
BASE=http://localhost:3999 timeout 150 node "$S/preview/page-tests.mjs"; echo "exit $?"
node -e '
const t=require("fs").readFileSync(process.argv[1],"utf8").trim().split("\n").map(Number);const gaps=t.slice(1).map((x,i)=>x-t[i]);
console.log(`pretend lookups: ${t.length}; the last 25 took ${((t.at(-1)-t.at(-25))/1000).toFixed(2)} s from first to last start; shortest gap among them: ${Math.min(...gaps.slice(-24)).toFixed(1)} ms, longest ${Math.max(...gaps.slice(-24)).toFixed(1)} ms`);' "$S/pace/times.txt"; echo "server log:"; cat "$S/pace/server.txt"
```

**description:** `Run the page tests in Chrome against the changed backend with a pretend register`

**timeout:** `180000`

</details>

<details>
<summary>Tool call 942 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\page-tests.mjs · 22:16:46</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\page-tests.mjs`

**offset:** `1`

**limit:** `142`

</details>

<details>
<summary>Output of tool call 941 · 22:17:47</summary>

```text
10
api docs package.json public scripts src tests vercel.json (no .env in the copy)
B. The same number three times, one of them in lowercase, with a blank line between (T4)
   ok   three quick clicks sent one request, with one number
   ok   three results, with the original line numbers and text
   ok   two of them say Same as line 1
   ok   all three share one answer
   ok   the answer is Reliance, on all three
   ok   pressing Check again sends nothing
   ok   changed text with the same number sends nothing, and shows the answer

C. 30 different valid numbers, two repeats and one mistake (T6, T72)
   ok   the format results are on the page while the register is still being asked
   ok   one request, with exactly the first 25 different numbers, in order
   ok   lines 26 to 30, and the repeat of line 26, say that the limit was reached
   ok   they are still valid, with their decoded details
   ok   line 31 repeats line 1 and shares its answer
   ok   line 33 is invalid, with the reason and no lookup
   ok   all 25 were answered: found or not found
   the 25 answers: {"found":5,"not_found":20}. The page says: 33 entries: 32 with a valid format, 1 with an invalid format. 2 repeats. 2 with a warning. | Register: 6 found, 20 not found, 6 not checked.

   The approved real examples (T23 to T29), which are among the 25:
   ok   T23 Reliance: Listed, Maharashtra, 1973, class Public
   ok   T24 Terra Nova: LLP, Haryana, 2010, listing not applicable, nothing missing
   ok   T28 the register's year comes first, with a note about the CIN's
   ok   T29 an impossible date in the register: explained, with a warning
   ok   a future year gives a warning, and the number stays valid
   T53, for information: AAA-0072 is "found", status "Strike Off", and says "Valid format"

A. Numbers that are not in the register (T25, T26, T27)
   ok   their answers were remembered: no new request
   ok   all three are not found, and still say Valid format
   ok   each one has the approved message
   ok   T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited
   ok   T26 an LLPIN has nothing to decode: name, status, state and year are Not available
   ok   T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained
   ok   nothing on the page claims that a company or LLP does not exist, or that the data is live

D. Failures. These replies are simulated in the browser and never reach the backend
   ok   connection lost: unavailable, with the approved message
   ok   the format results stay: Delhi, 2020 for the company
   ok   pressing Check again tries the failed numbers once more
   ok   rate limited: the approved message
   ok   record too large: the approved message, which does not suggest waiting
   ok   Vercel's own time-out page (504): unavailable, without technical details
   no reply at all. This part takes about 36 seconds
   ok   the page says that it is checking, and the button is off
   ok   after 33.5 seconds it still waits
   ok   after about 35 seconds it stops waiting (34.9), and the button is back
   ok   trying again sends nothing, because the first request is still open
   ok   the late answer is still shown
   ok   none of these reached the backend

Everything together
   ok   two real requests in all, with 1 and 25 numbers
   ok   both real replies: 200, one result for each number, under 30,000 bytes, nothing private
   ok   the page asked no other site
   ok   no errors in the page's console
   real reply: 200, 1 result(s), 185 ms, 247 bytes
   real reply: 200, 25 result(s), 12172 ms, 2873 bytes

42 of 42 passed. Real lookups: 26
exit 0
pretend lookups: 26; the last 25 took 12.00 s from first to last start; shortest gap among them: 486.1 ms, longest 514.3 ms
server log:
CIN Checker is running at http://localhost:3999
Press Ctrl+C to stop.
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 942 · 22:17:47</summary>

```text
1	// Uses the page in real Chrome, as a visitor would. At most 26 real lookups: 1 for repeats and 25 for the limit.
2	// Failures are simulated inside the browser: those requests are answered here and never reach the backend.
3	import { spawn } from "node:child_process";
4	import fs from "node:fs";
5	import { fileURLToPath } from "node:url";
6	import { BASE, hasSecret, looksPrivate, madeUp, save, say, signIn } from "./common.mjs";
7	
8	const MAX_REAL_LOOKUPS = 26;
9	const here = (name) => fileURLToPath(new URL(name, import.meta.url));
10	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
11	const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
12	let passed = 0, failed = 0;
13	const notes = [];
14	function ok(name, condition, observed = "") {
15	  if (condition) passed++; else failed++;
16	  notes.push({ name, ok: Boolean(condition), ...(condition ? {} : { observed }) });
17	  say(`   ${condition ? "ok  " : "FAIL"} ${name}${condition ? "" : `  -> ${JSON.stringify(observed)?.slice(0, 700)}`}`);
18	}
19	
20	// ---------- The approved wording, read from docs/requirements.md, section 10 ----------
21	const doc = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/requirements.md", "utf8").replace(/\r/g, "");
22	const lookupTable = doc.slice(doc.indexOf("### Lookup messages"), doc.indexOf("### Page behaviour"));
23	const wording = (state) => { const row = lookupTable.split("\n").find((line) => line.startsWith(`| ${state} | `)); if (!row) throw new Error(`no wording for ${state}`); return row.slice(`| ${state} | `.length, -2).replaceAll("**", ""); };
24	const SAYS = { notFound: wording("Not found"), unavailable: wording("Register unavailable"), rateLimited: wording("Register unavailable: rate limited"),
25	  tooLarge: wording("Register unavailable: record too large"), notChecked: wording("Register not checked"), missing: wording("Missing details"), wrongDate: wording("Register's date not usable: company") };
26	
27	// ---------- Chrome ----------
28	const profile = here(`./chrome-${process.pid}`);
29	const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
30	  "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
31	const debugAddress = await new Promise((resolve, reject) => { let text = ""; chrome.stderr.on("data", (part) => { text += part; const found = text.match(/ws:\/\/\S+/); if (found) resolve(found[0]); }); setTimeout(() => reject(new Error("Chrome did not start")), 20_000); });
32	const target = (await (await fetch(`http://127.0.0.1:${new URL(debugAddress).port}/json`)).json()).find((t) => t.type === "page");
33	const socket = new WebSocket(target.webSocketDebuggerUrl);
34	await new Promise((resolve) => { socket.onopen = resolve; });
35	let lastId = 0; const waiting = new Map(), listeners = {};
36	const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++lastId; waiting.set(id, { resolve, reject, method }); socket.send(JSON.stringify({ id, method, params })); });
37	socket.onmessage = ({ data }) => { const message = JSON.parse(data);
38	  if (message.id) { const call = waiting.get(message.id); waiting.delete(message.id); if (message.error) call.reject(new Error(`${call.method}: ${message.error.message}`)); else call.resolve(message.result); return; }
39	  listeners[message.method]?.(message.params); };
40	async function stop(code) { save("page", { notes, sent, replies, realLookups, blocked }); try { await send("Browser.close"); } catch { /* already closed */ } socket.close(); chrome.kill(); await wait(800); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { say("the temporary Chrome profile could not be removed"); } process.exit(code); }
41	
42	// ---------- Every request passes through here ----------
43	const origin = new URL(BASE).origin;
44	const sent = [], replies = [], blocked = [], messages = [];
45	let mode = "real", realLookups = 0, held = null;
46	const simulated = (identifiers, answer) => JSON.stringify({ results: identifiers.map((identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null, ...answer })) });
47	const record = { name: "SIMULATED NAME", status: "Active", listing: null, state: "Haryana", year: 2010, dateIsWrong: false, companyClass: null };
48	const fulfil = (requestId, code, body, type = "application/json") => send("Fetch.fulfillRequest", { requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: type }], body: Buffer.from(body).toString("base64") });
49	listeners["Fetch.requestPaused"] = async ({ requestId, request }) => {
50	  const url = new URL(request.url);
51	  if (url.origin !== origin) { blocked.push(url.host || url.protocol); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return; }
52	  if (url.pathname === "/api/lookup") {
53	    const { identifiers } = JSON.parse(request.postData);
54	    sent.push({ mode, identifiers });
55	    if (mode === "fail") return void await send("Fetch.failRequest", { requestId, errorReason: "ConnectionFailed" });
56	    if (mode === "rate_limited" || mode === "record_too_large") return void await fulfil(requestId, 200, simulated(identifiers, { reason: mode }));
57	    if (mode === "504") return void await fulfil(requestId, 504, "An error occurred with your deployment\n\nFUNCTION_INVOCATION_TIMEOUT", "text/plain");
58	    if (mode === "hold") { held = { requestId, identifiers }; return; }
59	    realLookups += identifiers.length;
60	    if (realLookups > MAX_REAL_LOOKUPS) { say("STOPPED: this would be more real lookups than planned"); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return void await stop(4); }
61	    sent.at(-1).at = Date.now();
62	  }
63	  await send("Fetch.continueRequest", { requestId, headers: Object.entries({ ...request.headers, ...signIn }).map(([name, value]) => ({ name, value })) });
64	};
65	const lookupsOnTheWay = new Map();
66	listeners["Network.responseReceived"] = ({ requestId, response }) => { if (new URL(response.url).pathname === "/api/lookup" && mode === "real") lookupsOnTheWay.set(requestId, response); };
67	listeners["Network.loadingFinished"] = async ({ requestId }) => { const response = lookupsOnTheWay.get(requestId); if (!response) return; lookupsOnTheWay.delete(requestId);
68	  const { body, base64Encoded } = await send("Network.getResponseBody", { requestId }); const text = base64Encoded ? Buffer.from(body, "base64").toString() : body;
69	  replies.push({ status: response.status, id: response.headers["x-vercel-id"] ?? null, ms: Date.now() - sent.findLast((s) => s.mode === "real").at, bytes: Buffer.byteLength(text), private: looksPrivate(text) || hasSecret(JSON.stringify(response.headers)), results: JSON.parse(text).results }); };
70	listeners["Runtime.consoleAPICalled"] = ({ args }) => messages.push(args.map((a) => a.value ?? a.description).join(" "));
71	listeners["Runtime.exceptionThrown"] = ({ exceptionDetails }) => messages.push(`exception: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
72	let loaded; listeners["Page.loadEventFired"] = () => loaded?.();
73	for (const part of ["Page", "Runtime", "Network"]) await send(`${part}.enable`);
74	await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
75	
76	// ---------- Using the page ----------
77	const evaluate = async (expression) => { const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text); return result.value; };
78	async function open(width = 1280, height = 900) { await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }); const done = new Promise((resolve) => { loaded = resolve; }); await send("Page.navigate", { url: `${BASE}/` }); await done; await wait(200); }
79	const see = () => evaluate(`(() => {
80	  const g = (id) => document.getElementById(id), b = g("check-button"), text = (e) => e ? e.textContent : null;
81	  const pairs = (list) => Object.fromEntries([...list].map((row) => [row.querySelector("dt").textContent, { value: row.querySelector("dd").firstChild.textContent, note: text(row.querySelector("small")) }]));
82	  return { shown: !g("results").hidden, heading: g("results-heading").textContent, summary: g("summary").textContent, register: g("register-summary").textContent, button: b.textContent, off: b.disabled,
83	    entries: [...g("result-list").children].map((li) => { const box = li.querySelector(".register"); return {
84	      line: text(li.querySelector(".result-line")), typed: text(li.querySelector(".result-text")), repeat: text(li.querySelector(".result-repeat")), status: li.querySelector(".result-status").lastChild.textContent,
85	      errors: [...li.querySelectorAll(".result-errors li")].map(text), warnings: [...li.querySelectorAll(".result-warnings li")].map(text),
86	      register: box ? box.className.split("register-")[1] : null, says: box ? [...box.children].filter((e) => e.tagName === "P" && !e.className).map(text) : [], about: box ? pairs(box.querySelectorAll("dl > div")) : {},
87	      details: pairs(li.querySelectorAll(":scope > dl > div")), sources: [...li.querySelectorAll(":scope > .result-source")].map(text) }; }) };
88	})()`);
89	async function put(text) { await evaluate(`(() => { const b = document.getElementById("identifiers"); b.focus(); b.select(); })()`); await send("Input.insertText", { text }); await wait(60); }
90	async function press(times = 1) { const [x, y] = await evaluate(`(() => { const e = document.getElementById("check-button"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
91	  for (let i = 0; i < times; i++) for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await wait(150); }
92	async function answered(limit = 45_000) { const started = Date.now(); let now; do { now = await see(); if (!now.off && now.button === "Check" && !/^Checking/.test(now.register)) return now; await wait(100); } while (Date.now() - started < limit); return now; }
93	async function shot(name) { const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }); fs.writeFileSync(here(`./results/${name}.png`), Buffer.from(data, "base64")); }
94	const value = (entry, label) => entry.details[label]?.value ?? null;
95	
96	try {
97	  await open();
98	  const title = await evaluate("document.title");
99	  if (title !== "CIN Checker: check company and LLP numbers") { say(`This is not our page, but "${title}". Stopped before any test.`); await stop(3); }
100	
101	  // ---------- B. The same number more than once: 1 real lookup ----------
102	  say("B. The same number three times, one of them in lowercase, with a blank line between (T4)");
103	  await put("L17110MH1973PLC019786\n\n  l17110mh1973plc019786  \nL17110MH1973PLC019786");
104	  await press(3);
105	  let now = await answered();
106	  ok("three quick clicks sent one request, with one number", same(sent.map((s) => s.identifiers), [["L17110MH1973PLC019786"]]), sent);
107	  ok("three results, with the original line numbers and text", same(now.entries.map((e) => [e.line, e.typed]), [["Line 1", "L17110MH1973PLC019786"], ["Line 3", "l17110mh1973plc019786"], ["Line 4", "L17110MH1973PLC019786"]]), now.entries.map((e) => [e.line, e.typed]));
108	  ok("two of them say Same as line 1", same(now.entries.map((e) => e.repeat), [null, "Same as line 1", "Same as line 1"]), now.entries.map((e) => e.repeat));
109	  const outcomeB = now.entries.map((e) => e.register);
110	  ok("all three share one answer", new Set(outcomeB).size === 1, outcomeB);
111	  if (outcomeB[0] === "found") {
112	    ok("the answer is Reliance, on all three", now.entries.every((e) => e.about.Name.value === "RELIANCE INDUSTRIES LIMITED") && now.register === "Register: 3 found.", [now.register, now.entries.map((e) => e.about)]);
113	    await press(); now = await answered();
114	    ok("pressing Check again sends nothing", sent.length === 1, sent);
115	    await put("\nL17110MH1973PLC019786\n\nl17110mh1973plc019786"); await press(); now = await answered();
116	    ok("changed text with the same number sends nothing, and shows the answer", sent.length === 1 && now.entries.length === 2 && now.entries.every((e) => e.register === "found"), [sent.length, now.entries.map((e) => e.register)]);
117	  } else say(`   the register gave "${outcomeB[0]}", so pressing Check again was skipped: it would be a new lookup`);
118	  await shot("B-repeats");
119	
120	  // ---------- C. 30 different numbers: 25 real lookups ----------
121	  say("\nC. 30 different valid numbers, two repeats and one mistake (T6, T72)");
122	  await open();
123	  const known = ["L17110MH1973PLC019786", "AAA-0565", "U99999MH2020PTC999999", "ZZZ-9999", "L27106CT1999PLC013756", "U14107ML2006PTC008239", "U99999DL9999PLC905030", "U74999DL2099PTC123456", "AAA-0072"];
124	  const first25 = [...known, ...madeUp(50, 16)], extra = madeUp(70, 5), before = sent.length;
125	  await put([...first25, ...extra, "l17110mh1973plc019786", extra[0].toLowerCase(), "L17110MH1973PLC01978"].join("\n"));
126	  await press();
127	  const early = await see();
128	  ok("the format results are on the page while the register is still being asked", early.shown && early.entries.length === 33 && early.off && early.button === "Checking…", [early.entries.length, early.button]);
129	  now = await answered();
130	  const requestC = sent.slice(before);
131	  ok("one request, with exactly the first 25 different numbers, in order", requestC.length === 1 && same(requestC[0].identifiers, first25), requestC.map((s) => s.identifiers.length));
132	  const at = (line) => now.entries[line - 1];
133	  const past = [26, 27, 28, 29, 30, 32].map(at);
134	  ok("lines 26 to 30, and the repeat of line 26, say that the limit was reached", past.every((e) => e.register === "not_checked" && same(e.says, [SAYS.notChecked]) && e.about.Name.value === "Not checked" && e.about.Status.value === "Not checked"), past.map((e) => [e.register, e.says]));
135	  ok("they are still valid, with their decoded details", past.every((e) => e.status === "Valid format" && value(e, "Listing") === "Unlisted" && value(e, "State") === "Maharashtra" && value(e, "Year of incorporation") === "2020" && value(e, "Company type") === "Private limited company"), past.map((e) => e.details));
136	  ok("line 31 repeats line 1 and shares its answer", at(31).repeat === "Same as line 1" && at(31).register === at(1).register, at(31));
137	  ok("line 33 is invalid, with the reason and no lookup", at(33).status === "Invalid format" && same(at(33).errors, ["A CIN has 21 characters. This one has 20."]) && at(33).register === null, at(33));
138	  const counts = {}; for (const e of now.entries.slice(0, 25)) counts[e.register] = (counts[e.register] ?? 0) + 1;
139	  ok("all 25 were answered: found or not found", (counts.found ?? 0) + (counts.not_found ?? 0) === 25, counts);
140	  say(`   the 25 answers: ${JSON.stringify(counts)}. The page says: ${now.summary} | ${now.register}`);
141	  await shot("C-limit");
142	
```

</details>

**Progress note · 22:18:00**

All 42 page checks pass, and a list of 25 now takes 12.2 seconds with starts about 500 ms apart. I'll reword the comment about the minimum wait, since the timing varies slightly, and then look at the page partway through the wait.



<details>
<summary>Tool call 943 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 22:18:00</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

**old_string:**

```text
  startGapMs: 500, // the least time between the starts of two requests, so about 2 start each second
```

**new_string:**

```text
  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
```

</details>

<details>
<summary>Tool call 944 · Bash: Photograph the page halfway through the wait at phone width, then stop the server and restore the real-run results · 22:18:06</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/preview"; (sed -n '1,99p' page-tests.mjs; cat <<'EOF'
  await open(390, 844);
  await put([...madeUp(50, 25), "L17110MH1973PLC01978"].join("\n")); const began = Date.now(); await press();
  let now = await see(); say(`after ${Date.now() - began} ms: ${now.entries.length} format results on the page. "${now.summary}" "${now.register}" button "${now.button}", off: ${now.off}`);
  await wait(6_000); await evaluate(`document.getElementById("results-heading").scrollIntoView({ block: "start" })`);
  const { data } = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(here("../pace/waiting-phone.png"), Buffer.from(data, "base64"));
  now = await see(); say(`after ${((Date.now() - began) / 1000).toFixed(1)} s: "${now.register}" button "${now.button}"`);
  now = await answered(); say(`after ${((Date.now() - began) / 1000).toFixed(1)} s: "${now.register}" button "${now.button}"`); await stop(0);
} catch (error) { say(error.message); await stop(5); }
EOF
) > waiting-shot.mjs; BASE=http://localhost:3999 timeout 60 node waiting-shot.mjs; echo "exit $?"
powershell.exe -NoProfile -Command "Get-NetTCPConnection -LocalPort 3999 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id \$_ -Force -Confirm:\$false }"; sleep 1; curl -s -o /dev/null --max-time 2 http://localhost:3999/ && echo "STILL RUNNING" || echo "server stopped"; rm -rf results && mv results-real-preview-run results && ls results | wc -l
```

**description:** `Photograph the page halfway through the wait at phone width, then stop the server and restore the real-run results`

**timeout:** `90000`

</details>

<details>
<summary>Output of tool call 943 · 22:18:06</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 944 · 22:18:30</summary>

```text
after 234 ms: 26 format results on the page. "26 entries: 25 with a valid format, 1 with an invalid format." "Checking the register for 25 entries…" button "Checking…", off: true
after 7.8 s: "Checking the register for 25 entries…" button "Checking…"
after 12.3 s: "Register: 25 not found." button "Check"
exit 0
server stopped
10
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 945 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\pace\waiting-phone.png · 22:18:32</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\pace\waiting-phone.png`

</details>

<details>
<summary>Output of tool call 945 · 22:18:32</summary>

*[Image: image/png, 56 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Tool call 946 · Bash: Run the full suite on the project and on a clean copy, and check what changed · 22:18:40</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"; export GIT_OPTIONAL_LOCKS=0
echo "=== full suite on the project"; env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pace/final.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped|duration)" "$S/pace/final.txt"; grep -E "^\s*﹣|# SKIP" "$S/pace/final.txt" | head -3
echo "=== full suite on a clean copy: commit f24b291 plus only these three files"; rm -rf "$S/pace/clean"; mkdir -p "$S/pace/clean"; git archive HEAD | tar -x -C "$S/pace/clean"; for f in src/register.js tests/register.test.js tests/lookup-api.test.js; do cp "$f" "$S/pace/clean/$f"; done; (cd "$S/pace/clean" && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pace/final-clean.txt" 2>&1; echo "exit $?"); grep -E "^ℹ (tests|pass|fail|skipped)" "$S/pace/final-clean.txt"
echo "=== files compared with the start of this change"; sha256sum -c "$S/pace/before.sha" 2>/dev/null | grep -v ': OK$'; echo "unchanged: $(sha256sum -c "$S/pace/before.sha" 2>/dev/null | grep -c ': OK$') of 33"; echo "private files, Git index and branches: $(sha256sum -c "$S/pace/private-before.sha" 2>/dev/null | grep -c ': OK$') of $(wc -l < "$S/pace/private-before.sha") unchanged"
echo "=== removed lines in tests (every line taken out of an existing test)"; git diff -U0 -- tests | grep -E '^-[^-]'
echo "=== secrets in the diff"; node -e '
const fs=require("fs"),{execSync}=require("child_process");const k=fs.readFileSync(".env","utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["\x27]?([^"\x27\r\n]+)/m)[1].trim();const d=execSync("git diff",{encoding:"utf8"});
console.log("API key in the diff:",d.includes(k)||d.includes(k.slice(0,12)),"| new imports of packages:",/^\+.*from "(?!\.|node:)/m.test(d),"| lines about the key or address:",(d.match(/^[+-].*(api-key|DATA_GOV|api\.data)/gm)||[]).length);'
echo "=== git"; git branch --show-current; git log -1 --format='%h %s'; git status --short --branch; git diff --stat 2>/dev/null; echo "staged: $(git diff --cached --name-only | wc -l)"; echo "main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main), origin/hosting-test $(git rev-parse --short origin/hosting-test)"
```

**description:** `Run the full suite on the project and on a clean copy, and check what changed`

**timeout:** `180000`

</details>

<details>
<summary>Tool call 947 · Bash: Show the complete diff · 22:18:40</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; GIT_OPTIONAL_LOCKS=0 git diff 2>/dev/null
```

**description:** `Show the complete diff`

</details>

<details>
<summary>Output of tool call 946 · 22:18:55</summary>

```text
=== full suite on the project
exit 0
ℹ tests 417
ℹ pass 416
ℹ fail 0
ℹ skipped 1
ℹ duration_ms 3968.2656
  ﹣ a file link to the outside (13.9194ms) # this computer does not allow file links (EPERM)
=== full suite on a clean copy: commit f24b291 plus only these three files
exit 0
ℹ tests 417
ℹ pass 416
ℹ fail 0
ℹ skipped 1
=== files compared with the start of this change
src/register.js: FAILED
tests/lookup-api.test.js: FAILED
tests/register.test.js: FAILED
unchanged: 30 of 33
private files, Git index and branches: 5 of 5 unchanged
=== removed lines in tests (every line taken out of an existing test)
warning: in the working copy of 'tests/lookup-api.test.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/register.test.js', LF will be replaced by CRLF the next time Git touches it
-import { lookUpAll, todayInIndia } from "../src/register.js";
-const FAST = { atOnce: 3, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
-    const results = await lookUp(cins(25), { atOnce: 3, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
=== secrets in the diff
warning: in the working copy of 'src/register.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/lookup-api.test.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/register.test.js', LF will be replaced by CRLF the next time Git touches it
API key in the diff: false | new imports of packages: false | lines about the key or address: 0
=== git
hosting-test
f24b291 feat: add register lookup
## hosting-test
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
 src/register.js          | 19 +++++++++++-
 tests/lookup-api.test.js | 18 +++++++++++
 tests/register.test.js   | 79 ++++++++++++++++++++++++++++++++++++++++++++++--
 3 files changed, 112 insertions(+), 4 deletions(-)
staged: 0
main be87d0a, origin/main be87d0a, origin/hosting-test f24b291
```

</details>

<details>
<summary>Output of tool call 947 · 22:18:57</summary>

```text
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
index dc78348..6a45c4e 100644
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
index da723f8..7843b8e 100644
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

</details>

### Claude · 30 December 2026, 22:19:57 IST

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
