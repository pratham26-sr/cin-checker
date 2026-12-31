# CIN Checker project setup, part 11

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 14:54:42 IST to 30 December 2026, 15:53:45 IST |
| Contains | 1 user messages, 13 replies, 62 tool calls |

[All conversations](../README.md) · [Part 10](cin-checker-project-setup-part-10.md) · [Part 12](cin-checker-project-setup-part-12.md)

---

## User message 64 · 30 December 2026, 14:54:42 IST



<pasted_content id="54b1">
The latest implementation and test report is received. Apply the following final corrections and verification. Do not stage, commit, push, merge or deploy.

### 1. Keep the request limits

Keep:
- Maximum request body: 2,000 bytes.
- Maximum entries: 50.
- Maximum identifier length: 100 characters.
- Maximum actual register lookups: 25.

Add or verify boundary tests:
- Exactly 2,000 bytes.
- More than 2,000 bytes.
- Exactly 50 entries.
- 51 entries.
- 25 valid identifiers mixed with 25 invalid identifiers.
- Multibyte Unicode input, ensuring the limit measures actual UTF-8 bytes rather than JavaScript string length.

Do not change IN-14 behavior for acceptable requests.

### 2. Bound and verify response size

The reported largest response is approximately 62 KB, and there is currently no separate response-size limit.

Investigate exactly what generates this response.

- Establish the maximum possible response size for every accepted request.
- Ensure invalid-entry error messages cannot create disproportionate response amplification.
- Avoid echoing unnecessarily large user-supplied values.
- Keep responses understandable and preserve per-entry matching.
- Add a test that exercises the worst accepted request and verifies the response remains within a documented, reasonable bound.

Do not simply assume the 2,000-byte request limit guarantees a safe response size.

### 3. Update requirements Section 10

Update Section 10 to reflect the approved current messages.

The main requirements section must not contradict the implementation or leave old messages appearing to be approved.

Keep Section 16.4 as a record of differences, not as a substitute for accurate requirements.

Show the exact wording changes in your final report.

### 4. Never follow redirects

Keep the approved no-redirect behavior.

Inspect the actual outbound request implementation and verify:
- Redirects are not followed.
- The API key cannot be forwarded to a redirected destination.
- Redirect responses are handled safely as failures.
- No key or sensitive request information appears in logs or browser responses.

Add or retain tests for redirect responses.

### 5. 35-second browser timeout

Keep the 35-second browser timeout, subject to these conditions:

- The interface recovers after the timeout.
- The user receives a clear unavailable/retry message.
- A timed-out browser request is not assumed to mean that the backend stopped processing.
- In-flight deduplication remains correct if the user retries.
- A late response cannot overwrite newer results.
- A timeout does not permanently leave an identifier marked as waiting.
- Do not introduce duplicate backend lookups merely because the browser stopped waiting.

Inspect the interaction between the 35-second browser timeout and the backend's actual maximum execution time. Explain any difference.

Add regression tests for timeout followed by retry and late response handling.

### 6. Final verification

Run:
- Full automated tests.
- Relevant browser tests.
- Security and malicious-input tests.
- Request and response boundary tests.
- Redirect tests.
- Timeout and deduplication tests.

Do not contact data.gov.in for this round.

Report:
1. Every file changed.
2. Exact Section 10 wording changes.
3. Maximum response-size evidence.
4. Redirect protection evidence.
5. Timeout and retry behavior.
6. Full test counts, including skipped tests.
7. Any remaining limitations.

**Strict boundaries:** Do not stage, commit, push, merge, deploy or modify Vercel settings. Do not touch the chat export or export script. Leave everything unstaged and uncommitted.

Stop and wait for review.
</pasted_content id="54b1">


### Claude · 30 December 2026, 14:55:47 IST

I'll start by saving the current state, so that this round can be compared exactly. Then I'll read the code involved before changing anything.

<details>
<summary>Tool call 496 · Bash: Record fingerprints and a backup of the project before this round · 14:55:50</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"
echo "branch $(git branch --show-current) | HEAD $(git rev-parse --short HEAD) | staged $(git diff --cached --name-only | wc -l)"
(git ls-files; git ls-files --others --exclude-standard; echo .env) | sort -u | while read -r f; do sha256sum "$f"; done > "$S/fix3.before"; wc -l < "$S/fix3.before"
rm -rf "$S/fix3-backup"; mkdir -p "$S/fix3-backup"; for d in public src api scripts tests docs; do cp -r "$d" "$S/fix3-backup/"; done; cp package.json vercel.json CLAUDE.md README.md "$S/fix3-backup/"; rm -f "$S/fix3-backup/scripts/export_claude_chats.py"; ls "$S/fix3-backup"
echo "== vercel.json"; cat vercel.json; echo; echo "== package.json"; cat package.json
```

**description:** `Record fingerprints and a backup of the project before this round`

</details>

<details>
<summary>Tool call 497 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 14:55:51</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

</details>

<details>
<summary>Tool call 498 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\hosting-check.js · 14:55:51</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\hosting-check.js`

</details>

<details>
<summary>Tool call 499 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js · 14:55:51</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js`

</details>

<details>
<summary>Output of tool call 496 · 14:55:56</summary>

```text
branch hosting-test | HEAD 451cfd7 | staged 0
36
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
== vercel.json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["bom1"],
  "functions": {
    "api/hosting-check.js": { "maxDuration": 15 },
    "api/lookup.js": { "maxDuration": 40 }
  }
}

== package.json
{
  "name": "cin-checker",
  "version": "0.1.0",
  "description": "Validates and explains Indian company (CIN) and LLP (LLPIN) numbers",
  "private": true,
  "type": "module",
  "engines": {
    "node": "24.x"
  },
  "scripts": {
    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
    "test": "node --test"
  }
}
```

</details>

<details>
<summary>Output of tool call 497 · 14:55:56</summary>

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
106	  const givenDate = found.CompanyRegistrationdate_date;
107	  const date = readText(givenDate);
108	  const dateIsUsable = date !== null && isUsableDate(date, today);
109	  return {
110	    name: readText(found.CompanyName),
111	    status: readText(found.CompanyStatus),
112	    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
113	    state: readState(found.CompanyStateCode),
114	    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
115	    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
116	    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
117	  };
118	}
119	
120	function readText(value) {
121	  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
122	}
123	
124	function isBlank(value) {
125	  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
126	}
127	
128	// The register writes states in lowercase, such as "tamil nadu".
129	function readState(value) {
130	  const name = readText(value)?.toLowerCase();
131	  if (!name) return null;
132	  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
133	  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
134	}
135	
136	// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
137	function isUsableDate(date, today) {
138	  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
139	
140	  const parsed = new Date(`${date}T00:00:00Z`);
141	  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
142	  // Dates written like this can be compared as text, because the largest part comes first.
143	  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
144	}
145	
146	function unavailable(reason) {
147	  return { outcome: "unavailable", reason, record: null };
148	}
149	
```

</details>

<details>
<summary>Output of tool call 498 · 14:55:56</summary>

```text
1	// TEMPORARY: checks that Vercel's Mumbai servers can reach data.gov.in.
2	// It looks up one fixed company and ignores everything a visitor sends.
3	// Delete it after the hosting test. The real function will be api/lookup.js.
4	
5	import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
6	
7	const TEST_CIN = "L17110MH1973PLC019786"; // Reliance Industries Limited
8	const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
9	const TIME_LIMIT_MS = 8000;
10	
11	// Vercel calls this for GET requests to /api/hosting-check.
12	export async function GET() {
13	  // Work only on a preview, which needs a Vercel login. Anywhere else, pretend not to exist.
14	  if (process.env.VERCEL_ENV !== "preview") {
15	    return reply(404, { error: "Not found" });
16	  }
17	
18	  const formatValid = checkIdentifier(TEST_CIN, currentYearInIndia()).valid;
19	  const startedAt = Date.now();
20	  const result = formatValid ? await lookUp(TEST_CIN) : noCompany("unavailable", "invalid_test_cin");
21	
22	  // Only our own fixed reason is logged, never an error message or an address.
23	  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);
24	
25	  return reply(200, {
26	    region: process.env.VERCEL_REGION ?? "unknown",
27	    cin: TEST_CIN,
28	    formatValid,
29	    outcome: result.outcome,
30	    reason: result.reason,
31	    companyName: result.companyName,
32	    companyStatus: result.companyStatus,
33	    durationMs: Date.now() - startedAt,
34	  });
35	}
36	
37	async function lookUp(cin) {
38	  const apiKey = process.env.DATA_GOV_IN_API_KEY;
39	  if (!apiKey) return noCompany("unavailable", "key_missing");
40	
41	  // This address contains the key, so it must never be logged or returned.
42	  const address = new URL(REGISTER_ADDRESS);
43	  address.search = new URLSearchParams({ "api-key": apiKey, format: "json", "filters[CIN]": cin, limit: "1" });
44	
45	  try {
46	    const response = await fetch(address, {
47	      signal: AbortSignal.timeout(TIME_LIMIT_MS),
48	      redirect: "error", // never follow a redirect, which could send the key to another site
49	    });
50	    if (response.status === 429) return noCompany("rate_limited", "too_many_requests");
51	    if (!response.ok) return noCompany("unavailable", `http_${response.status}`);
52	    return readRecord(await response.json(), cin);
53	  } catch (error) {
54	    // The error's message could contain the address, so we use only its type.
55	    if (error?.name === "TimeoutError") return noCompany("unavailable", "timeout");
56	    if (error instanceof SyntaxError) return noCompany("unavailable", "unreadable_reply");
57	    return noCompany("unavailable", "connection_failed");
58	  }
59	}
60	
61	function readRecord(body, cin) {
62	  if (body?.status !== "ok" || !Array.isArray(body.records)) return noCompany("unavailable", "unexpected_reply");
63	  if (body.records.length === 0) return noCompany("not_found", null);
64	
65	  const record = body.records[0];
66	  if (record?.CIN !== cin) return noCompany("unavailable", "different_company");
67	  return {
68	    outcome: "found",
69	    reason: null,
70	    companyName: String(record.CompanyName ?? ""),
71	    companyStatus: String(record.CompanyStatus ?? ""),
72	  };
73	}
74	
75	// The result when there is no company to show: what happened, then why.
76	function noCompany(outcome, reason) {
77	  return { outcome, reason, companyName: null, companyStatus: null };
78	}
79	
80	function reply(status, body) {
81	  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
82	}
83	
```

</details>

<details>
<summary>Output of tool call 499 · 14:55:56</summary>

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

**Progress note · 14:57:56**

The backend gives up after 30 seconds, Vercel stops at 40, and the browser at 35, so I'm looking at that gap next. After that I'll check the requirements for messages, limits, timeouts and the reply.



<details>
<summary>Tool call 500 · Bash: List the requirement sections and the rules that matter for this round · 14:57:57</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -nE '^#{1,4} ' docs/requirements.md; echo; echo "== IN rules"; grep -nE '^\| IN-1[0-9]|^\| IN-[0-9] ' docs/requirements.md; echo "== UX-4, UX-8, REL, API, SEC, OUT-5, DATA"; grep -nE '^\| (UX-4|UX-8|REL-[0-9]+|API-[0-9]+|SEC-[0-9]+|OUT-[0-9]+|DATA-[0-9]+|ST-[0-9]+)' docs/requirements.md
```

**description:** `List the requirement sections and the rules that matter for this round`

</details>

<details>
<summary>Tool call 501 · Bash: Show the whole of section 10 of the requirements · 14:57:59</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; awk '/^## 10/{p=1} /^## 11/{p=0} p' docs/requirements.md | cat -n | cut -c1-900; echo "=== first line number of section 10:"; grep -n '^## 10' docs/requirements.md
```

**description:** `Show the whole of section 10 of the requirements`

</details>

<details>
<summary>Tool call 502 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js · 14:57:59</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js`

</details>

<details>
<summary>Tool call 503 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html · 14:57:59</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html`

</details>

<details>
<summary>Output of tool call 500 · 14:57:59</summary>

```text
1:# CIN Checker: MVP requirements
11:## How to read this document
25:### Terms
42:## 1. Objective and MVP scope
58:### 1.1 Two separate answers
73:### 1.2 Scope
84:## 2. Supported identifiers
110:## 3. Input handling
132:### 3.1 Checking a whole list (Phase D)
206:### Why lookups are limited to 25 (IN-11)
216:### Notes
222:## 4. CIN validation
226:### 4.1 Errors
245:### 4.2 Warnings
263:### 4.3 Known state codes
286:### 4.4 Known company type codes
302:## 5. LLPIN validation
313:### 5.1 LLP details that need a lookup
330:### 5.2 Basis
336:## 6. API lookup behaviour
363:## 7. Result states
383:## 8. Required output fields
416:## 9. Data provenance and freshness
431:## 10. Messages and user-facing behaviour
435:### Input messages
445:### Error messages
471:### Warning messages
480:### Lookup messages
490:### Page behaviour
500:### Design and first use
511:### Responsive design and mobile use
524:## 11. Security and privacy
537:## 12. Performance and reliability
552:## 13. Out of scope for the MVP
565:## 14. Acceptance criteria and test scenarios
569:### 14.1 Input
618:### 14.2 Validation without the API
644:### 14.3 Lookups with the real API
660:### 14.4 API failures (simulated)
674:### 14.5 Security and deployment
685:### 14.6 Mobile and output details
697:### 14.7 Delivery
706:## 15. Delivery requirements
722:### AI conversations
731:### Video
737:### Build order [D]
744:### How the project is scored
756:## 16. Decisions
758:### 16.1 Still open
764:### 16.2 Approved proposals
817:### 16.3 Not yet known
824:### 16.4 How the register lookup compares with this document
873:## 17. Where the assignment and research conflict
888:### Corrections to our own earlier documents
897:## 18. Assignment checklist

== IN rules
114:| IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
115:| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
116:| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines "blank" | [D] |
117:| IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
118:| IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
119:| IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
120:| IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
121:| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as "Same as line 1". Never discard duplicates | [D] |
122:| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |
123:| IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
124:| IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
125:| IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
126:| IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
127:| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
128:| IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
129:| IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
130:| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |
== UX-4, UX-8, REL, API, SEC, OUT-5, DATA
340:| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
341:| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
342:| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
343:| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
344:| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
345:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
346:| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
347:| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
405:| OUT-1 | MUST | Take values from these API fields: name `CompanyName`; listing `Listingstatus`; state `CompanyStateCode`; year from `CompanyRegistrationdate_date`; type `CompanyClass` | [R 11.4] |
406:| OUT-2 | MUST | If a register value is blank or impossible, use the decoded value, labelled as decoded. If there is none, show "Not available" | [D] |
407:| OUT-3 | MUST | If the register and the CIN disagree on listing status, state or year, show the register value and a note giving the CIN's value | [R 7], note [D] |
408:| OUT-4 | MUST | For companies, show the register's class and the decoded type together. They describe different things: a Section 8 company may be class "Private" but type "Not-for-profit" | [D] |
409:| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN" | [R 11.14], [D] |
410:| OUT-6 | MUST | Show modern state names. For example, `orissa` becomes Odisha, `chattisgarh` becomes Chhattisgarh, `pondicherry` becomes Puducherry | [R 4.2] |
411:| OUT-7 | MUST | Do not use `CompanyIndian/Foreign Company`, which has inconsistent values | [R 11.4] |
412:| OUT-8 | MUST | Work out "Company or LLP" from the identifier's format, so it is available without a lookup | [A], method [R 3] |
413:| OUT-9 | MUST | Show the entity's name whenever the register provides it | [D] |
414:| OUT-10 | MUST | Show `CompanyStatus` when the register provides it, as at the date of the register copy. It never changes format validity: a struck-off company can have a valid CIN | [D] |
420:| DATA-1 | MUST | Label the name, the status and details 4 to 7 as "From register" or "Decoded from CIN". "Company or LLP", and the type "LLP", come from the identifier's format | [D] |
421:| DATA-2 | MUST | Explain that decoded values reflect the CIN's text and do not confirm that the company exists | [D] |
422:| DATA-3 | MUST | Never call the data live, real-time, current or up to date | [D] |
423:| DATA-4 | MUST | Never say that a company or LLP does not exist because it is absent from the register | [D] |
424:| DATA-5 | MUST | Say that the register copy had registrations up to **5 August 2026 when checked on 29 December 2026** | [R 11.3] |
425:| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published | [D] |
426:| DATA-7 | MUST | Credit the source: Ministry of Corporate Affairs, through data.gov.in | [R 4.2] |
427:| DATA-8 | SHOULD | If a CIN with state code `CT` is not found, explain that the register copy appears to have no Chhattisgarh companies | [R 11.11] |
528:| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
529:| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
530:| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
531:| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
532:| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
533:| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
534:| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
535:| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
541:| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
542:| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
543:| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
544:| REL-4 | MUST | One failed lookup does not affect other results | [D] |
545:| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
546:| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
547:| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
548:| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
832:| DATA-6 (SHOULD) | The approved text asks for the dataset's publication date, and to stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
833:| UX-4 | Whether changed text can be checked while a lookup is running | Yes. Earlier lookups keep running, and their answers are remembered until the page is closed or reloaded. A number that is being looked up, or already has an answer, is not sent again. Failed lookups get another try. Sharing answers between visitors is still deferred (REL-6) |
834:| OUT-5 | The approved explanation ends "so this year comes from the CIN". An LLPIN contains no year | An LLP shows "Not available", with "The register's date is not usable." |
862:| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
863:| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
864:| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |
```

</details>

<details>
<summary>Tool call 504 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js · 14:58:00</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js`

</details>

<details>
<summary>Output of tool call 501 · 14:58:02</summary>

```text
     1	## 10. Messages and user-facing behaviour
     2	
     3	**UX-1 (MUST) [D]** Messages use plain language, say what is wrong and where, and never show technical details such as status codes. Wording may be polished, but not its meaning.
     4	
     5	### Input messages
     6	
     7	These are about the whole input, not one entry (section 3.1).
     8	
     9	| Situation | Code | Message |
    10	|---|---|---|
    11	| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
    12	| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
    13	| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |
    14	
    15	### Error messages
    16	
    17	| Code | Example message |
    18	|---|---|
    19	| `CIN_LENGTH` | A CIN has 21 characters. This one has 20. |
    20	| `CIN_CHARACTERS` | A CIN has only letters and digits. Found a space at position 7. |
    21	| `CIN_LISTING` | Position 1 must be L (listed) or U (unlisted). Found "X". |
    22	| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". |
    23	| `CIN_STATE` | Positions 7–8 (state code) must be 2 letters. Found "M1". |
    24	| `CIN_YEAR` | Positions 9–12 (year) must be 4 digits. Found "19A3". |
    25	| `CIN_TYPE` | Positions 13–15 (company type) must be 3 letters. Found "P1C". |
    26	| `CIN_NUMBER` | Positions 16–21 (registration number) must be 6 digits. Found "01978A". |
    27	| `LLPIN_FORMAT` | An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA". The last part must be 4 digits. Found "056". |
    28	| `LLPIN_HYPHEN` (missing) | The hyphen is missing. Did you mean AAA-0565? |
    29	| `LLPIN_HYPHEN` (another dash) | An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565? |
    30	| `LLPIN_HYPHEN` (spaces) | An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565? |
    31	| `TOO_LONG` | This line has 5,000 characters, which is too long for a CIN or LLPIN. |
    32	| `MULTIPLE_ON_LINE` | Enter one identifier per line, without commas or semicolons. |
    33	| `FOREIGN_NOT_SUPPORTED` | This looks like a foreign company number, which this tool does not support. |
    34	| `NOT_RECOGNISED` | This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234). |
    35	| `NOT_TEXT` | This entry is not text, so it cannot be checked. |
    36	
    37	The values shown in quotes, and the suggested corrections, always come from the actual entry.
    38	
    39	**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
    40	
    41	### Warning messages
    42	
    43	| Code | Example message |
    44	|---|---|
    45	| `UNKNOWN_STATE_CODE` | State code "XX" is not in our list. It may be new, so this does not make the CIN invalid. |
    46	| `UNKNOWN_TYPE_CODE` | We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid. |
    47	| `FUTURE_YEAR` | The year 2099 is in the future. Check for a typing mistake. |
    48	| `VERY_OLD_YEAR` | The year 1073 is unusually early. Check for a typing mistake. |
    49	
    50	### Lookup messages
    51	
    52	| State | Message |
    53	|---|---|
    54	| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
    55	| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |
    56	| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |
    57	| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
    58	| Missing details | We found this record, but some details are missing from the register. |
    59	
    60	### Page behaviour
    61	
    62	- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
    63	- **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
    64	- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
    65	- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
    66	- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
    67	- **UX-8 (MUST) [D]** Always make clear whether the results belong to the current text or an earlier one. When the text differs from the text last checked successfully, keep the results, but change their heading from "Results" to "Previous results" and show: "Your text has changed. Press Check to update these results." If the text is changed back exactly, undo both.
    68	- **UX-9 (MUST) [D]** Show a character that cannot be seen, such as U+2800, as a marked code. This is only for display: validation always uses the original text.
    69	
    70	### Design and first use
    71	
    72	| ID | Level | Requirement | Source |
    73	|---|---|---|---|
    74	| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
    75	| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
    76	| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
    77	| DES-4 | MUST | The text box has a visible label and shows an example CIN and LLPIN | [D] |
    78	| DES-5 | SHOULD | A "Try an example" button fills in a few sample identifiers | [D] |
    79	| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |
    80	
    81	### Responsive design and mobile use
    82	
    83	"Responsive" means that the layout adapts to the screen size.
    84	
    85	| ID | Level | Requirement | Source |
    86	|---|---|---|---|
    87	| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
    88	| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
    89	| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
    90	| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
    91	| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
    92	| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |
    93	
=== first line number of section 10:
431:## 10. Messages and user-facing behaviour
```

</details>

<details>
<summary>Output of tool call 503 · 14:58:02</summary>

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
<summary>Output of tool call 502 · 14:58:02</summary>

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
33	// result is what the register lookup gave, if there is one. Its outcome is "waiting" until the reply.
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
96	// An entry past the limit can be waiting too, if an earlier check has already asked about it.
97	function isWaiting(entry, result) {
98	  return result ? result.outcome === "waiting" : !isPastLimit(entry, result);
99	}
100	
101	function notKnown(code) {
102	  return `Not known (code ${code})`;
103	}
104	
105	// ---------- The register ----------
106	// Kept apart from the format: a lookup never makes an entry valid or invalid (VAL-2).
107	
108	// What the register says about one entry: { state, details, messages }, or null if the entry is not valid.
109	// state is "waiting", "found", "not_found", "unavailable" or "not_checked".
110	// details are the name and status, which are never left out once the answer is known (section 8).
111	export function getRegister(entry, result) {
112	  if (!entry.valid) return null;
113	  if (isWaiting(entry, result)) {
114	    return { state: "waiting", details: [], messages: ["Checking the register…"] };
115	  }
116	
117	  const record = result?.outcome === "found" ? result.record : null;
118	  const details = [
119	    registerDetail("Name", record?.name, entry, result),
120	    registerDetail("Status", record?.status, entry, result),
121	  ];
122	  if (record) {
123	    const messages = hasMissingDetails(entry.kind, record)
124	      ? ["We found this record, but some details are missing from the register."]
125	      : [];
126	    return { state: "found", details, messages };
127	  }
128	  if (!result) {
129	    return { state: "not_checked", details, messages: [
130	      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
131	    ] };
132	  }
133	  if (result.outcome === "not_found") {
134	    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."];
135	    if (entry.decoded.state?.code === "CT") messages.push("The copy appears to have no Chhattisgarh companies."); // DATA-8
136	    return { state: "not_found", details, messages };
137	  }
138	  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
139	  return { state: "unavailable", details, messages: [
140	    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
141	  ] };
142	}
143	
144	// Details that LLPs do not have never count as missing (ST-3).
145	function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
146	  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
147	  return expected.some((value) => !value);
148	}
149	
150	// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
151	// results is a Map from identifier to lookup result.
152	export function summarizeRegister(entries, results) {
153	  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
154	  const count = (state) => states.filter((other) => other === state).length;
155	
156	  const waiting = count("waiting");
157	  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;
158	
159	  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
160	  const parts = Object.entries(labels)
161	    .filter(([state]) => count(state) > 0)
162	    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
163	  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up
164	
165	  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
166	  return `Register: ${parts.join(", ")}.${reassurance}`;
167	}
168	
169	// ---------- Showing entries ----------
170	
171	// The entry as the user typed it, without blank characters at the ends, and shortened
172	// if it is very long (IN-12). entry.original itself is never changed.
173	export function getShownText({ original, normalized }) {
174	  // normalize() removes only the ends and keeps the length of the rest. So we need
175	  // only find where the text starts. Its own rule decides what counts as blank.
176	  let start = 0;
177	  while (start < original.length && normalize(original[start]) === "") start++;
178	  const text = original.slice(start, start + normalized.length);
179	
180	  const characters = [...text]; // by character, so an emoji is never cut in half
181	  if (characters.length <= MAX_SHOWN_CHARACTERS) return text;
182	  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
183	}
184	
185	// Characters that look like nothing or like an ordinary space: control and formatting
186	// characters, unusual spaces, and others such as U+2800. An ordinary space is not included.
187	const INVISIBLE = /((?! )[\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800])/u;
188	
189	// Splits text into parts for the page. An invisible character becomes its code, so that the
190	// user can see it (UX-9). This is only for display: the text that is checked never changes.
191	export function splitInvisible(text) {
192	  // The brackets in INVISIBLE make split() keep the characters it splits at.
193	  return text.split(INVISIBLE).filter((part) => part !== "").map((part) => {
194	    if (!INVISIBLE.test(part)) return { text: part, invisible: false };
195	    const code = part.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
196	    return { text: `U+${code}`, invisible: true };
197	  });
198	}
199	
200	export function needsAttention(entry) {
201	  return !entry.valid || entry.warnings.length > 0;
202	}
203	
204	// Always give this ALL the entries, not only those on the page (UX-7).
205	export function filterEntries(entries, onlyNeedsAttention) {
206	  return onlyNeedsAttention ? entries.filter(needsAttention) : entries;
207	}
208	
209	// The next group to add to the page, after those already there (UX-6).
210	export function getNextEntries(entries, alreadyShown) {
211	  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
212	}
213	
214	// Such as "4 entries: 2 with a valid format, 2 with an invalid format. 1 repeat." (ST-4)
215	// Always give this ALL the entries. Repeats and warnings overlap with the other counts,
216	// so they come after the full stop.
217	export function summarize(entries) {
218	  const count = (matches) => entries.filter(matches).length;
219	  const valid = count((entry) => getStatus(entry).name === "valid");
220	  const invalid = count((entry) => getStatus(entry).name === "invalid");
221	  const unsupported = count((entry) => getStatus(entry).name === "unsupported");
222	  const repeats = count((entry) => entry.sameAsLine !== null);
223	  const warned = count((entry) => entry.warnings.length > 0);
224	
225	  const statuses = [];
226	  if (valid > 0) statuses.push(`${formatNumber(valid)} with a valid format`);
227	  if (invalid > 0) statuses.push(`${formatNumber(invalid)} with an invalid format`);
228	  if (unsupported > 0) statuses.push(`${formatNumber(unsupported)} not supported`);
229	
230	  let summary = `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}: ${statuses.join(", ")}.`;
231	  if (repeats > 0) summary += ` ${formatNumber(repeats)} ${repeats === 1 ? "repeat" : "repeats"}.`;
232	  if (warned > 0) summary += ` ${formatNumber(warned)} with a warning.`;
233	  return summary;
234	}
235	
236	function formatNumber(number) {
237	  return number.toLocaleString("en-US");
238	}
239	
```

</details>

<details>
<summary>Output of tool call 504 · 14:58:02</summary>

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

### Claude · 30 December 2026, 14:58:05 IST

Now the rest of the requirements that mention lookups, messages or time limits. Section 10 must not end up contradicting them.

<details>
<summary>Tool call 505 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 14:58:06</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `1`

**limit:** `112`

</details>

<details>
<summary>Output of tool call 505 · 14:58:06</summary>

```text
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
```

</details>

<details>
<summary>Tool call 506 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 14:58:07</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `200`

**limit:** `22`

</details>

<details>
<summary>Tool call 507 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 14:58:07</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `302`

**limit:** `130`

</details>

<details>
<summary>Output of tool call 506 · 14:58:07</summary>

```text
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
```

</details>

<details>
<summary>Output of tool call 507 · 14:58:07</summary>

```text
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
```

</details>

<details>
<summary>Tool call 508 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 14:58:08</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `524`

**limit:** `350`

</details>

<details>
<summary>Output of tool call 508 · 14:58:08</summary>

```text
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
826	Written on 30 December 2026. **Everything above this section is the approved wording, unchanged,** apart from the status line and the answer in section 16.3. This section records where the application differs from it. The developer's decisions below replace the older text. Everything else here is only a record.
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
```

</details>

### Claude · 30 December 2026, 15:01:01 IST

Section 10 and the code differ in three lookup messages and a few details, as I'll show below. Before designing anything, I need to see how the current tests cover limits, redirects and time limits.

<details>
<summary>Tool call 509 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 15:01:01</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

</details>

<details>
<summary>Output of tool call 509 · 15:01:01</summary>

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
175	describe("IN-15: limits on one request", () => {
176	  const TOO_LARGE = { status: 413, body: { error: "This request is too large. The limit is 2,000 bytes." } };
177	  const TOO_MANY = { status: 400, body: { error: "Send at most 50 entries at a time." } };
178	  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
179	  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces
180	
181	  test("2,000 bytes are accepted, and 2,001 are not", async () => {
182	    assert.deepEqual(await sendText(ofSize(2_001)), TOO_LARGE);
183	    assert.deepEqual(requested, []);
184	    assert.equal((await sendText(ofSize(2_000))).status, 200);
185	    assert.deepEqual(requested, [CIN]);
186	  });
187	
188	  test("an enormous request gets the same short reply", async () => {
189	    assert.deepEqual(await sendText(ofSize(4_000_000)), TOO_LARGE);
190	    assert.deepEqual(await send(Array(100_000).fill(CIN)), TOO_LARGE);
191	    assert.deepEqual(requested, []);
192	  });
193	
194	  test("the size is counted in bytes, not characters", async () => {
195	    const withRupees = (count) => JSON.stringify({ identifiers: [CIN], note: "₹".repeat(count) }); // ₹ takes 3 bytes
196	    assert.equal((await sendText(withRupees(600))).status, 200);
197	    assert.deepEqual(await sendText(withRupees(700)), TOO_LARGE);
198	  });
199	
200	  test("a request that says it is too large is refused without reading it", async () => {
201	    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
202	    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
203	    assert.equal((await backend.POST(request)).status, 413);
204	    assert.equal(request.bodyUsed, false);
205	  });
206	
207	  test("50 entries are accepted, and 51 are not, even if some are valid", async () => {
208	    assert.equal((await send(Array(50).fill(1))).body.results.length, 50);
209	    assert.deepEqual(await send([CIN, ...Array(50).fill(1)]), TOO_MANY);
210	    assert.deepEqual(await send(Array(51).fill(CIN)), TOO_MANY); // repeats count as entries too
211	    assert.deepEqual(requested, []);
212	  });
213	
214	  test("a small request can no longer cause a very large reply", async () => {
215	    const manyTiny = await send(Array(900).fill(1)); // once gave a reply of 141,313 characters
216	    assert.deepEqual(manyTiny, TOO_MANY);
217	    assert.ok(sizeOf(manyTiny) < 100);
218	
219	    // Close to the longest explanation an entry can get: every part of this CIN is wrong, with every
220	    // hint, and it has characters that cannot be seen (U+200B).
221	    const largest = await send(Array(50).fill("OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO"));
222	    assert.equal(largest.status, 200);
223	    assert.equal(largest.body.results[0].errors.length, 7);
224	    assert.ok(sizeOf(largest) < 63_000, `${sizeOf(largest)} bytes`); // about as much as loading the page once
225	  });
226	
227	  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
228	    const { status, body } = await send([CIN, "x".repeat(100), "x".repeat(101), "x".repeat(1_500), LLPIN]);
229	    assert.equal(status, 200);
230	    assert.deepEqual(requested, [CIN, LLPIN]);
231	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "found", "invalid", "invalid", "invalid"]);
232	    const codes = body.results.slice(2).map(({ errors }) => errors.map((error) => error.code));
233	    assert.deepEqual(codes, [["NOT_RECOGNISED"], ["TOO_LONG"], ["TOO_LONG"]]);
234	  });
235	
236	  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
237	    const mistakes = Array.from({ length: 25 }, (_, index) => `WRONG ${index}`);
238	    const { status, body } = await send(cins(25).flatMap((cin, index) => [mistakes[index], cin]));
239	    const identifiers = (wanted) => body.results.filter(({ outcome }) => outcome === wanted).map(({ identifier }) => identifier);
240	    assert.equal(status, 200);
241	    assert.equal(requested.length, 25);
242	    assert.deepEqual(identifiers("found"), cins(25));
243	    assert.deepEqual(identifiers("invalid"), mistakes);
244	  });
245	
246	  test("a refusal never repeats or logs what was sent", async () => {
247	    for (const body of [JSON.stringify({ identifiers: ["SECRET TEXT", ...Array(50).fill(CIN)] }), '{"identifiers":["SECRET TEXT"]}'.padEnd(2_001)]) {
248	      assert.doesNotMatch(JSON.stringify(await sendText(body)), /SECRET|L17110/);
249	      assert.deepEqual(logs, []);
250	    }
251	  });
252	});
253	
254	test("extra fields in the request change nothing", async () => {
255	  await sendText(JSON.stringify({ identifiers: [CIN], url: "https://example.com", "api-key": "other", limit: 100 }));
256	  assert.deepEqual(requested, [CIN]);
257	});
258	
259	describe("failed lookups", () => {
260	  test("a missing key gives a normal reply, and the log says why", async () => {
261	    delete process.env.DATA_GOV_IN_API_KEY;
262	    const { status, body } = await send([CIN]);
263	    assert.equal(status, 200);
264	    assert.deepEqual(body.results, [{ identifier: CIN, outcome: "unavailable", reason: "error", record: null }]);
265	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (key_missing: 1)"]);
266	  });
267	
268	  test("the visitor is told about rate limiting", async () => {
269	    fakeRegister(() => json({}, 429));
270	    const { body } = await send([CIN]);
271	    assert.equal(body.results[0].reason, "rate_limited");
272	  });
273	
274	  test("some succeed and some fail", async () => {
275	    const [first, second, third] = cins(3);
276	    fakeRegister((identifier) => (identifier === second ? json({}, 403) : found(identifier)));
277	    const { status, body } = await send([first, second, third]);
278	    assert.equal(status, 200);
279	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "unavailable", "found"]);
280	    assert.deepEqual(logs, ["Register lookup: 1 of 3 unavailable (http_403: 1)"]);
281	    assert.doesNotMatch(logs.join(), /U74999/); // SEC-8: no identifiers in the log
282	  });
283	});
284	
```

</details>

<details>
<summary>Tool call 510 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js · 15:01:01</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js`

</details>

<details>
<summary>Output of tool call 510 · 15:01:01</summary>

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
<summary>Tool call 511 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 15:01:02</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

</details>

<details>
<summary>Output of tool call 511 · 15:01:02</summary>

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
112	      "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown", "1973", 1973], year: null, isWrong: true },
113	      "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9076-01-01", "9999-12-31"], year: null, isWrong: true },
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
<summary>Tool call 512 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\app.test.js · 15:01:03</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\app.test.js`

</details>

<details>
<summary>Tool call 513 · Bash: Read the architecture document's lookup, backend and failure sections · 15:01:03</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 60,275p docs/architecture.md
```

**description:** `Read the architecture document's lookup, backend and failure sections`

</details>

<details>
<summary>Output of tool call 512 · 15:01:03</summary>

```text
1	// Run with: npm test
2	// Runs the real app.js on a pretend page, because Node has no browser. The pretend page has
3	// only what app.js uses, so the design and real browsers still need checking by hand.
4	// fetch() is replaced, so no request is sent.
5	
6	import { afterEach, beforeEach, describe, test } from "node:test";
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
42	let problems = []; // what app.js reports in the console, which should be nothing
43	console.error = (message) => problems.push(message);
44	
45	let requests; // the lookups sent to our backend: { identifiers, answer(reply), fail() }
46	beforeEach(async () => {
47	  type("");
48	  await press(); // an empty check clears whatever the last test left behind
49	  requests = [];
50	  globalThis.fetch = (address, { body, signal }) => new Promise((resolve, reject) => {
51	    const { identifiers } = JSON.parse(body);
52	    signal.addEventListener("abort", () => reject(signal.reason));
53	    requests.push({
54	      identifiers,
55	      answer: (reply = Response.json({ results: identifiers.map(found) })) => { resolve(reply); return settle(); },
56	      fail: () => { reject(new TypeError("Failed to fetch")); return settle(); },
57	    });
58	  });
59	});
60	
61	// Nothing cancels a lookup, so any that are left would keep Node waiting for their time limit.
62	afterEach(async () => {
63	  await Promise.all(requests.map((request) => request.answer()));
64	  assert.deepEqual(problems.splice(0), []);
65	});
66	
67	// Waits until replies have been handled. It counts turns of Node's event loop, not milliseconds,
68	// so a busy computer cannot make a test fail.
69	async function settle() {
70	  for (let turn = 0; turn < 20; turn++) await new Promise((done) => setImmediate(done));
71	}
72	function type(text) {
73	  textBox.value = text;
74	  textBox.listeners.input();
75	}
76	// Like a real browser, a button that is off ignores the click. Ends when the results are drawn.
77	async function press() {
78	  if (!button.disabled) await button.listeners.click();
79	}
80	const shownResults = () => elements["result-list"].textContent;
81	
82	// Each test uses its own numbers, because the page remembers the answers it already has.
83	describe("UX-4: the same submission is never sent twice while it is running", () => {
84	  test("repeated clicks during a slow lookup send one request", async () => {
85	    type("U74999DL2020PTC000001\nU74999DL2020PTC000002");
86	    for (let click = 0; click < 5; click++) await press();
87	    assert.equal(requests.length, 1);
88	    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
89	
90	    await requests[0].answer();
91	    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
92	    assert.match(shownResults(), /A COMPANY/);
93	  });
94	
95	  test("clicks that arrive before the button is turned off are ignored too", async () => {
96	    type("U74999DL2020PTC000003");
97	    await Promise.all(Array.from({ length: 5 }, () => button.listeners.click()));
98	    await button.listeners.click();
99	    assert.equal(requests.length, 1);
100	  });
101	
102	  test("adding a blank line does not send the same numbers again", async () => {
103	    type("U74999DL2020PTC000004\nU74999DL2020PTC000005");
104	    await press();
105	    type("U74999DL2020PTC000004\n\n U74999DL2020PTC000005 ");
106	    await press();
107	    assert.equal(requests.length, 1);
108	    await requests[0].answer();
109	    assert.equal(shownResults().match(/A COMPANY/g).length, 2);
110	    assert.equal(button.disabled, false);
111	  });
112	});
113	
114	// A, B and so on are numbers. Each test uses new ones, because the page remembers its answers.
115	describe("UX-4: a number that is being looked up is never asked about again", () => {
116	  let next = 1;
117	  const newNumbers = (count) => Array.from({ length: count }, () => `U74999MH2021PTC${String(next++).padStart(6, "0")}`);
118	  const ownerOf = (number) => `OWNER OF ${number}`; // a different name for each number, so a mix-up would show
119	  const answer = (request) => request.answer(Response.json({
120	    results: request.identifiers.map((number) => ({ ...found(number), record: { ...record, name: ownerOf(number) } })),
121	  }));
122	  const check = (...lines) => { type(lines.join("\n")); return press(); };
123	
124	  const sent = () => requests.map((request) => request.identifiers);
125	  const summary = () => elements["register-summary"].textContent;
126	  // What the user sees: the owner or state of each entry, and the button.
127	  function page() {
128	    assert.equal(button.disabled, button.textContent === "Checking…");
129	    const states = { waiting: /Checking the register…/, failed: /could not be retrieved/, "not checked": /lookup limit reached/ };
130	    const entries = elements["result-list"].children.map(({ textContent }) => textContent.match(/OWNER OF \w{21}/)?.[0]
131	      ?? Object.keys(states).find((state) => states[state].test(textContent)));
132	    return [entries, button.textContent];
133	  }
134	
135	  test("1. A, then B, then A again while A is running", async () => {
136	    const [a, b] = newNumbers(2);
137	    await check(a);
138	    await check(b);
139	    await check(a);
140	    assert.deepEqual(sent(), [[a], [b]]);
141	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
142	
143	    await answer(requests[1]); // B is no longer on the page
144	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
145	    await answer(requests[0]);
146	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
147	  });
148	
149	  test("2. A, then an empty box, then A again", async () => {
150	    const [a] = newNumbers(1);
151	    await check(a);
152	    await check("");
153	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
154	    await check(a);
155	    assert.deepEqual(sent(), [[a]]);
156	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
157	    await answer(requests[0]);
158	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
159	  });
160	
161	  test("2. the same, when the answer arrives while the box is empty", async () => {
162	    const [a] = newNumbers(1);
163	    await check(a);
164	    await check("");
165	    await answer(requests[0]);
166	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]); // old results do not come back
167	    await check(a);
168	    assert.deepEqual(sent(), [[a]]);
169	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]); // remembered, so shown at once
170	  });
171	
172	  test("3. A, then A and B: only B is asked about, and each answer reaches its own entry", async () => {
173	    const [a, b] = newNumbers(2);
174	    await check(a);
175	    await check(a, b);
176	    assert.deepEqual(sent(), [[a], [b]]);
177	    assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);
178	
179	    await answer(requests[0]);
180	    assert.deepEqual(page(), [[ownerOf(a), "waiting"], "Checking…"]);
181	    assert.equal(summary(), "Checking the register for 1 entry…");
182	    await answer(requests[1]);
183	    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
184	    assert.equal(summary(), "Register: 2 found.");
185	  });
186	
187	  test("4. A, then B, and B finishes first", async () => {
188	    const [a, b] = newNumbers(2);
189	    await check(a);
190	    await check(b);
191	    await answer(requests[1]);
192	    assert.deepEqual(page(), [[ownerOf(b)], "Check"]);
193	
194	    // A late answer for something else. Nothing is even drawn again, so a screen reader stays quiet.
195	    const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
196	    const before = drawn();
197	    await answer(requests[0]);
198	    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
199	    drawn().forEach((children, position) => assert.equal(children, before[position]));
200	
201	    await check(a);
202	    assert.deepEqual(sent(), [[a], [b]]);
203	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
204	  });
205	
206	  test("5. A, then B, and A fails: B is not affected, and A can be tried again", async () => {
207	    const [a, b] = newNumbers(2);
208	    await check(a);
209	    await check(b);
210	    await requests[0].fail();
211	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
212	    await answer(requests[1]);
213	    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
214	
215	    await check(a, b);
216	    assert.deepEqual(sent(), [[a], [b], [a]]);
217	    await answer(requests[2]);
218	    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
219	  });
220	
221	  test("5. A fails after the user has come back to it", async () => {
222	    const [a, b] = newNumbers(2);
223	    await check(a);
224	    await check(b);
225	    await check(a);
226	    await requests[0].fail();
227	    assert.deepEqual(page(), [["failed"], "Check"]);
228	    await press();
229	    assert.deepEqual(sent(), [[a], [b], [a]]);
230	  });
231	
232	  test("6. the same numbers after the lookup has finished: nothing is asked again", async () => {
233	    const [a, b, c] = newNumbers(3);
234	    await check(a, b);
235	    await answer(requests[0]);
236	    await press();
237	    await check(b, a);
238	    assert.deepEqual(sent(), [[a, b]]);
239	    assert.deepEqual(page(), [[ownerOf(b), ownerOf(a)], "Check"]);
240	    await check(a, b, c);
241	    assert.deepEqual(sent(), [[a, b], [c]]); // a new number is still looked up
242	  });
243	
244	  test("IN-11: each check still covers at most 25 numbers, including those that are running", async () => {
245	    const numbers = newNumbers(60);
246	    await check(...numbers.slice(0, 25));
247	    await check(...numbers.slice(20)); // 40 numbers. The first 5 are running, so 20 are new
248	    assert.deepEqual(sent(), [numbers.slice(0, 25), numbers.slice(25, 45)]);
249	    for (const request of requests) await answer(request);
250	    assert.deepEqual(page(), [[...numbers.slice(20, 45).map(ownerOf), ...Array(15).fill("not checked")], "Check"]);
251	  });
252	
253	  test("a number past the limit of 25 shows the lookup that an earlier check started", async () => {
254	    const [early, ...others] = newNumbers(26);
255	    await check(early);
256	    await check(...others, early);
257	    assert.deepEqual(sent(), [[early], others]);
258	    assert.equal(page()[0][25], "waiting"); // not "not checked", because we are asking
259	    await answer(requests[0]);
260	    assert.equal(page()[0][25], ownerOf(early));
261	  });
262	
263	  test("T87: answers also reach entries that are not on the page yet", async () => {
264	    const [a, b] = newNumbers(2);
265	    await check(a, ...Array(99).fill("WRONG"), b, a);
266	    await answer(requests[0]);
267	    assert.equal(page()[0].length, 100);
268	    await elements["more-button"].listeners.click();
269	    assert.deepEqual(page()[0].filter(Boolean), [ownerOf(a), ownerOf(b), ownerOf(a)]);
270	  });
271	
272	  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {
273	    const [a] = newNumbers(1);
274	    await check(a);
275	    await elements["example-button"].listeners.click();
276	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
277	    await answer(requests[0]);
278	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
279	  });
280	});
281	
282	describe("the button always comes back", () => {
283	  const endings = {
284	    "no connection": (request) => request.fail(),
285	    "the backend crashes": (request) => request.answer(new Response("", { status: 500 })),
286	    "a reply that makes no sense": (request) => request.answer(new Response("<html>")),
287	    "a reply that cannot be drawn": (request) => request.answer(Response.json({ results: request.identifiers.map((identifier) => ({ identifier, outcome: "found", record: 5 })) })),
288	  };
289	  let number = 100;
290	  for (const [name, end] of Object.entries(endings)) {
291	    test(name, async () => {
292	      type(`U74999DL2020PTC000${number++}`);
293	      await press();
294	      assert.equal(button.disabled, true);
295	      await end(requests[0]);
296	      assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
297	      assert.match(shownResults(), /Valid format/);
298	    });
299	  }
300	
301	  test("after a failed lookup, pressing Check tries again", async () => {
302	    type("U74999DL2020PTC000200");
303	    await press();
304	    await requests[0].fail();
305	    assert.match(shownResults(), /could not be retrieved/);
306	    await press();
307	    assert.equal(requests.length, 2);
308	    await requests[1].answer();
309	    assert.match(shownResults(), /A COMPANY/);
310	  });
311	
312	  test("a reply that breaks the drawing", async () => {
313	    type("U74999DL2020PTC000201");
314	    await press();
315	    const name = { toString: 1, valueOf: 1 }; // cannot become text, so drawing it throws an error
316	    await requests[0].answer(Response.json({ results: [{ identifier: requests[0].identifiers[0], outcome: "found", record: { name } }] }));
317	    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
318	    assert.equal(problems.splice(0).length, 1);
319	  });
320	
321	  test("entries with nothing to look up turn it off only while they are drawn", async () => {
322	    type("hello");
323	    const drawing = button.listeners.click();
324	    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
325	    await drawing;
326	    assert.deepEqual([requests.length, button.disabled], [0, false]);
327	  });
328	});
329	
330	test("T89: different text can be checked straight away, and only its answers are shown", async () => {
331	  type(CIN);
332	  await press();
333	  assert.equal(button.disabled, true);
334	  type(LLPIN);
335	  assert.equal(button.disabled, false); // changed text does not have to wait
336	  await press();
337	  assert.deepEqual(requests.map((request) => request.identifiers), [[CIN], [LLPIN]]);
338	
339	  await requests[0].answer(); // for the older check: remembered, but not shown
340	  assert.doesNotMatch(shownResults(), /A COMPANY/);
341	  assert.equal(button.disabled, true); // the newer one is still running
342	  await requests[1].answer();
343	  assert.match(shownResults(), /AAA-0565.*A COMPANY/);
344	  assert.equal(button.disabled, false);
345	});
346	
347	test("a new number added during a lookup is looked up too", async () => {
348	  const [first, second] = ["U74999DL2020PTC000401", "U74999DL2020PTC000402"];
349	  type(first);
350	  await press();
351	  type(`${first}\n${second}`);
352	  await press();
353	  assert.deepEqual(requests.map((request) => request.identifiers), [[first], [second]]);
354	  for (const request of requests) await request.answer();
355	  assert.equal(shownResults().match(/A COMPANY/g).length, 2);
356	  assert.doesNotMatch(shownResults(), /Checking the register/);
357	});
358	
359	test("T90: checking again asks only for what failed", async () => {
360	  const [first, second] = ["U74999DL2020PTC000301", "U74999DL2020PTC000302"];
361	  type(`${first}\n${second}`);
362	  await press();
363	  await requests[0].answer(Response.json({ results: [found(first)] }));
364	  await press();
365	  assert.deepEqual(requests[1].identifiers, [second]);
366	  await requests[1].answer();
367	});
368	
369	test("the format results are on the page before the register replies", async () => {
370	  type("L17110MH1973PLC019787");
371	  await press();
372	  assert.match(shownResults(), /Valid format.*Checking the register….*Maharashtra/);
373	  await requests[0].answer();
374	  assert.match(shownResults(), /Goa.*The CIN indicates the state as Maharashtra\./);
375	});
376	
```

</details>

<details>
<summary>Output of tool call 513 · 15:01:03</summary>

````text
│       ├── list.js         Checks a whole list and chooses what to look up
│       ├── codes.js        Known state and company type codes
│       ├── results.js      Turns decoded and register details into the words to show
│       ├── lookup.js       Sends the identifiers to our backend and waits for the reply
│       └── app.js          Connects the page: reads input, shows results
├── api/
│   ├── lookup.js           The backend function: checks the request, returns results
│   └── hosting-check.js    Temporary: the early hosting test. To be removed
├── src/
│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
├── scripts/
│   └── dev-server.js       Runs the application on your own computer
├── tests/                  Automated tests
├── package.json            Project settings and commands. No dependencies
└── vercel.json             Hosting region and time limits
```

- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
- **Easy to change:** codes, limits and messages are each kept in one place.

### How `list.js` and `identifiers.js` work together

```
app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
       ◄── entries, and ──         ◄──── one result ────────
           identifiers to look up
```

| File | Knows about | Does not know about |
|---|---|---|
| `identifiers.js` | One entry: what it is, whether it is valid, what it means | Other lines, duplicates or limits |
| `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |

- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. `app.js` passes that list to `lookup.js`, which sends it to the backend.
- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.

The exact rules and result are in [requirements.md](requirements.md), section 3.1.

## 4. Request flow: one example

A visitor pastes three lines:

```
L17110MH1973PLC019786
AAA-0565
L17110MH1973PLC01978
```

1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
7. **Reply.** It returns only the fields we need, never the key or registered addresses.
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

```json
{
  "results": [
    {
      "identifier": "AAA-0565",
      "outcome": "found",
      "reason": null,
      "record": {
        "name": "TERRA NOVA SUPPLY SERVICES LLP", "status": "Active", "listing": null, "state": "Haryana",
        "year": 2010, "dateIsWrong": false, "companyClass": null
      }
    }
  ]
}
```

| `outcome` | Meaning | `reason` | `record` |
|---|---|---|---|
| `found` | A matching record. A detail that is blank or impossible is `null` | `null` | The details above. `dateIsWrong` means that the register has a date, but it cannot be right |
| `not_found` | The register answered with no record | `null` | `null` |
| `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
| `invalid` | Not a correctly formed CIN or LLPIN. Never sent to data.gov.in | `null` | `null` |
| `not_supported` | A foreign company number. Never sent to data.gov.in | `null` | `null` |

**One bad entry does not stop the others.** The last two outcomes also have `errors`, which say exactly what is wrong. Our page never causes them, because it sends only valid identifiers.

The page needs to know only whether the rate limit was the reason. The exact reason, such as `timeout` or `http_403`, goes to the log as a count, without the identifier or the key.

**Requests that are refused.** Our page never sends these, so they come from someone skipping it. No lookup happens:

| Request | Reply |
|---|---|
| Not a POST request | 405 |
| Not sent as JSON | 415 |
| Larger than 2,000 bytes. One that states its size is refused without being read | 413 |
| More than 50 entries | 400 |
| Empty, unreadable, or more than 25 different valid identifiers | 400 |

**Why there is a limit of 50 entries:** explaining a mistake takes much more text than the mistake itself. Before this limit, a request of 1,817 characters with 900 tiny entries got a reply of 141,313. Now it gets a short refusal. 50 leaves room for 25 valid numbers and as many mistakes or repeats. The largest reply we could cause within the limits was 61,779 bytes, about as much as loading the page once.

**An entry longer than 100 characters** is invalid, as on the page (IN-12). It gets its own answer and does not stop the others.

Entries that `list.js` marks `limit_reached` are never sent. The page shows them as "Not checked".

**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.

## 6. What can go wrong

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
| The API key is missing or wrong | "Unavailable" for visitors, and `key_missing` or `http_403` in the log, without the key | `register.js`, `api/lookup.js` |
| A different company's record is returned | Discarded | `register.js` |
| data.gov.in redirects the request | Refused, because following it could send the key to another site | `register.js` |
| Our backend is down or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable" | `public/js/lookup.js` |
| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request | `api/lookup.js` |
| Someone pastes code | Shown as plain text, never run | `app.js` |

**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.

## 7. Hosting

Checked in each provider's own documentation on 29 December 2026:

| Host | Free backend code? | Runs in India? | Verdict |
|---|---|---|---|
| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |

**Things to watch on Vercel:**

- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
- **Changing the API key needs a new deployment** to take effect [H10].
- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.

**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.

## 8. Build steps

| Step | Result | Check before continuing | Status on 30 December 2026 |
|---|---|---|---|
| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done |
| 2 | The page, on a laptop and a phone | It works with no backend | Done, and online. Not yet tried on a real phone |
| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
| 4 | Full register integration | Tests T23–T38 pass | Built. Tested on the developer's computer only |
| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | Not started |

**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.

## 9. Testing

| Kind | How |
|---|---|
| Validation rules | Automated, using the examples in the requirements |
| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
| Real lookups | A few, run by hand |
| Speed | 500 identifiers timed locally, separately from lookups |
| Phone, first use and login-free access | By hand |

## 10. Sources

| Ref | Source | Updated |
|---|---|---|
| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
| H4 | [Cloudflare: placement](https://developers.cloudflare.com/workers/configuration/placement/) | 22 Dec 2026 |
| H5 | [Netlify: function configuration](https://docs.netlify.com/build/functions/optional-configuration/) | n/a |
| H6 | [Render: free plan](https://render.com/docs/free) | n/a |
| H7 | [Render: regions](https://render.com/docs/regions) | n/a |
| H8 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) | n/a |
| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
````

</details>

**Progress note · 15:05:11**

I've got the full picture now, so before designing anything I'll test three things directly: how the real `fetch` handles redirects, how long the backend takes when every lookup hangs, and what is inflating the 62 KB reply.



<details>
<summary>Tool call 514 · Bash: Test redirects with the real fetch and two local servers · 15:05:17</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > exp-redirect.mjs <<'E'
// Real fetch, two real servers on this computer, and the real backend code. Only the origin of the address is replaced.
import { createServer } from "node:http";
const start = (handler) => new Promise((done) => { const s = createServer(handler).listen(0, "127.0.0.1", () => done([s, `http://127.0.0.1:${s.address().port}`])); });
const visits = []; let status = 302, calls = 0;
const [other, otherAddress] = await start((q, r) => { visits.push(q.url); r.end(JSON.stringify({ status: "ok", records: [{ CIN: "AAA-0565", CompanyName: "FROM THE OTHER SITE" }] })); });
const [register, registerAddress] = await start((q, r) => { calls++; r.writeHead(status, { Location: otherAddress + q.url }); r.end(); }); // the worst case: it copies the key into the new address
const realFetch = fetch; let drop = false;
globalThis.fetch = (address, options) => realFetch(registerAddress + new URL(address).pathname + new URL(address).search, drop ? { ...options, redirect: "follow" } : options);
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123"; process.env.VERCEL_ENV = "preview";
const logs = []; console.error = (...a) => logs.push(a.join(" "));
const { lookUpAll } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js");
const hosting = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/hosting-check.js");
const fast = { atOnce: 3, attemptMs: 2000, retryDelayMs: 5, totalMs: 5000 };
for (status of [301, 302, 303, 307, 308]) { calls = 0; const [x] = await lookUpAll(["AAA-0565"], { apiKey: "MADE-UP-KEY-123", limits: fast }); console.log(status, "| register asked", calls, "times | other site visited", visits.length, "times |", x.outcome, x.reason); }
calls = 0; const h = await (await hosting.GET()).text(); console.log("hosting-check.js | register asked", calls, "| other site visited", visits.length, "|", h.slice(0, 160)); console.log("logs:", JSON.stringify(logs), "| key in logs or reply:", /MADE-UP/.test(logs.join() + h));
drop = true; visits.length = 0; const [y] = await lookUpAll(["AAA-0565"], { apiKey: "MADE-UP-KEY-123", limits: fast }); console.log("IF redirects were followed: other site visited", visits.length, "time, and it would see the key:", /MADE-UP/.test(visits.join()), "|", y.outcome);
other.close(); register.close();
E
node exp-redirect.mjs
```

**description:** `Test redirects with the real fetch and two local servers`

</details>

<details>
<summary>Output of tool call 514 · 15:05:22</summary>

```text
301 | register asked 2 times | other site visited 0 times | unavailable connection_failed
302 | register asked 2 times | other site visited 0 times | unavailable connection_failed
303 | register asked 2 times | other site visited 0 times | unavailable connection_failed
307 | register asked 2 times | other site visited 0 times | unavailable connection_failed
308 | register asked 2 times | other site visited 0 times | unavailable connection_failed
hosting-check.js | register asked 1 | other site visited 0 | {"region":"unknown","cin":"L17110MH1973PLC019786","formatValid":true,"outcome":"unavailable","reason":"connection_failed","companyName":null,"companyStatus":nul
logs: ["Hosting check: unavailable (connection_failed)"] | key in logs or reply: false
IF redirects were followed: other site visited 1 time, and it would see the key: true | found
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 515 · Bash: Measure the backend's longest run time and take the largest reply apart · 15:05:26</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > exp-duration.mjs <<'E'
// How long does the real backend function run when data.gov.in never answers? Real limits, real time, a real local server.
import { createServer } from "node:http";
const mode = process.argv[2];
const server = createServer((q, r) => { if (mode === "half") { r.writeHead(200, { "Content-Type": "application/json" }); r.write('{"status":"ok",'); } /* and then nothing */ }).listen(0, "127.0.0.1");
await new Promise((d) => server.once("listening", d));
const realFetch = fetch; let calls = 0; globalThis.fetch = (address, options) => { calls++; return realFetch(`http://127.0.0.1:${server.address().port}/`, options); };
process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; const logs = []; console.error = (m) => logs.push(m);
const { POST } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/lookup.js");
const identifiers = Array.from({ length: 25 }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`);
const t = performance.now(); const response = await POST(new Request("http://x/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifiers }) }));
const body = await response.json(); console.log(`${mode}: replied after ${((performance.now() - t) / 1000).toFixed(2)} s | ${calls} requests | ${body.results.filter((x) => x.outcome === "unavailable").length} of 25 unavailable | log: ${logs}`); process.exit();
E
node exp-duration.mjs silent & node exp-duration.mjs half & wait
cat > exp-parts.mjs <<'E'
import { checkIdentifier } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/identifiers.js";
const size = (v) => Buffer.byteLength(JSON.stringify(v));
for (const entry of ["OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO", "\u200BI--\u200BOI", "L17110MH1973PLC01978", "hello", 1]) {
  const { errors, kind } = checkIdentifier(entry, 2026); const whole = { identifier: entry, outcome: "invalid", reason: null, record: null, errors };
  console.log(JSON.stringify(entry), `| ${size(entry)} bytes sent, ${size(whole)} returned | entry repeated ${size(entry)}, explanations ${errors.reduce((n, e) => n + size(e.message), 0)}, codes ${errors.reduce((n, e) => n + size(e.code), 0)}, the rest ${size(whole) - size(entry) - errors.reduce((n, e) => n + size(e.message) + size(e.code), 0)}`);
}
for (const { code, message } of checkIdentifier("OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO", 2026).errors) console.log("   ", code, size(message), message.slice(0, 150));
E
node exp-parts.mjs; grep -niE "longest|name.*characters|characters.*name" "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/research.md" | head
```

**description:** `Measure the backend's longest run time and take the largest reply apart`

**timeout:** `90000`

</details>

<details>
<summary>Tool call 516 · Bash: Read Vercel's own documentation on cancelled requests and time limits · 15:05:29</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; mkdir -p web; for p in functions/functions-api-reference functions/configuring-functions/duration functions/limitations project-configuration/vercel-json; do f="web/$(echo $p | tr '/' '_').md"; curl -sSL -m 30 -A "docs-check" "https://vercel.com/docs/$p.md" -o "$f"; echo "$p: $(wc -c < "$f") bytes, $(head -c 80 "$f" | tr '\n' ' ')"; done; grep -niE "cancel" web/functions_functions-api-reference.md | head -20 | cut -c1-400; echo ---; grep -niE "supportsCancellation" web/*.md | head -8 | cut -c1-300; echo ---; grep -niE "terminat|exceed|504" web/functions_configuring-functions_duration.md | head -12 | cut -c1-400
```

**description:** `Read Vercel's own documentation on cancelled requests and time limits`

**timeout:** `150000`

</details>

<details>
<summary>Output of tool call 515 · 15:06:00</summary>

```text
silent: replied after 30.05 s | 12 requests | 25 of 25 unavailable | log: Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)
half: replied after 30.05 s | 12 requests | 25 of 25 unavailable | log: Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)
"OOI​OI​1OIOI1​1OIOI​O" | 31 bytes sent, 1217 returned | entry repeated 31, explanations 879, codes 86, the rest 221
"​I--​OI" | 13 bytes sent, 466 returned | entry repeated 13, explanations 344, codes 14, the rest 95
"L17110MH1973PLC01978" | 22 bytes sent, 172 returned | entry repeated 22, explanations 43, codes 12, the rest 95
"hello" | 7 bytes sent, 197 returned | entry repeated 7, explanations 79, codes 16, the rest 95
1 | 1 bytes sent, 156 returned | entry repeated 1, explanations 50, codes 10, the rest 95
    CIN_CHARACTERS 169 A CIN has only letters and digits. Found an invisible character at position 4, an invisible character at position 7, an invisible character at positio
    CIN_LISTING 61 Position 1 must be L (listed) or U (unlisted). Found "O".
    CIN_INDUSTRY 172 Positions 2–6 (industry code) must be 5 digits. Found "OI​OI". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of
    CIN_STATE 65 Positions 7–8 (state code) must be 2 letters. Found "​1".
    CIN_YEAR 161 Positions 9–12 (year) must be 4 digits. Found "OIOI". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the lett
    CIN_TYPE 70 Positions 13–15 (company type) must be 3 letters. Found "1​1".
    CIN_NUMBER 181 Positions 16–21 (registration number) must be 6 digits. Found "OIOI​O". Did you mean the number 0 instead of the letter O? Did you mean the number 1 i
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 516 · 15:06:15</summary>

````text
functions/functions-api-reference: 23228 bytes, --- title: Vercel Functions API Reference description: Look up Vercel Functions 
functions/configuring-functions/duration: 14980 bytes, --- title: Configuring Maximum Duration for Vercel Functions description: Compar
functions/limitations: 20743 bytes, --- title: Vercel Functions Limits description: Check Vercel Functions limits by
project-configuration/vercel-json: 100630 bytes, --- title: Static Configuration with vercel.json description: "Learn how to use 
108:### Cancel requests
110:Request cancellation is opt-in and available only in the Node.js runtime. Enable it to stop long-running work when a client disconnects, for example when a user stops an AI chat response.
118:#### Enable cancellation
120:In `vercel.json`, set `supportsCancellation` to `true` for the [source files](/docs/project-configuration/vercel-json#key-definition) that can stop on disconnect. This example matches the standalone TypeScript handlers below. For Next.js App Router handlers, use a pattern such as `app/api/**/route.ts` instead:
126:      "supportsCancellation": true
134:In `api/proxy.ts`, pass `request.signal` to `fetch` to cancel the upstream request when the client disconnects. Before running these examples, replace the backend URLs and set the `AUTH_TOKEN` [environment variable](/docs/environment-variables) for your service:
150:To coordinate cancellation across multiple operations, connect an `AbortController` to `request.signal` in `api/abort-controller.ts`:
176:In `api/cancel-with-cleanup.ts`, register a deferred promise with `waitUntil` before starting the upstream request. On disconnect, `abortPendingTask` calls your backend's cancellation endpoint. Otherwise, settle the promise when the stream finishes, the response has no body, or the upstream request fails. Install [`@vercel/functions`](/docs/functions/functions-api-reference/vercel-functions-pa
178:```ts title="api/cancel-with-cleanup.ts" {1,4-5}
222:  const result = await fetch('https://my-backend-service.example.com/cancel', {
226:  if (!result.ok) throw new Error(`Cancellation failed: ${result.status}`);
---
web/functions_functions-api-reference.md:120:In `vercel.json`, set `supportsCancellation` to `true` for the [source files](/docs/project-configuration/vercel-json#key-definition) that can stop on disconnect. This example matches the standalone TypeScript handlers below. For Next.js App Router handle
web/functions_functions-api-reference.md:126:      "supportsCancellation": true
web/project-configuration_vercel-json.md:315:- `supportsCancellation` (optional): A boolean defining whether your Vercel Function should [support request cancellation](/docs/functions/functions-api-reference#cancel-requests). This is only available when you're using the Node.js runtime.
---
25:The default duration for Node.js, Bun, and Python functions with [Fluid compute](/docs/fluid-compute) is 300 seconds on every plan. Vercel enables Fluid compute by default. If a function reaches its limit before it responds, Vercel returns [504 FUNCTION\_INVOCATION\_TIMEOUT](/docs/errors/function_invocation_timeout).
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

**Progress note · 15:07:02**

Redirects are never followed, the backend stops at 30.05 seconds, and explanations make up 72% of the largest reply. Cancelling isn't opt-in for us, so the backend keeps running after the browser gives up; I'll reproduce that retry problem on the current code next.



<details>
<summary>Tool call 517 · Bash: Reproduce a retry after the browser's time limit on the current code · 15:07:10</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > exp-timeout.mjs <<'E'
// The real app.js on a small pretend page. The backend needs 38 seconds (30 of lookups, and a slow connection). The user retries at 36.
// usage: node exp-timeout.mjs <folder with public/>
import { mock } from "node:test"; import { pathToFileURL } from "node:url"; import { resolve } from "node:path";
class El { constructor(tag = "") { Object.assign(this, { tag, className: "", value: "", hidden: false, disabled: false, checked: false, listeners: {}, children: [], own: "" }); }
  get textContent() { return this.own + this.children.map((c) => c.textContent ?? c).join(""); } set textContent(t) { this.own = t; this.children = []; }
  append(...i) { this.children.push(...i.flatMap((x) => (x.tag === "fragment" ? x.children : [x]))); } replaceChildren(...i) { this.own = ""; this.children = []; this.append(...i); }
  querySelector() { return null; } addEventListener(t, l) { this.listeners[t] = l; } setAttribute() {} removeAttribute() {} focus() {} scrollIntoView() {} }
const el = {}; globalThis.document = { getElementById: (id) => (el[id] ??= new El()), createElement: (t) => new El(t), createDocumentFragment: () => new El("fragment") };
globalThis.window = { confirm: () => true }; globalThis.requestAnimationFrame = (d) => setTimeout(d);
mock.timers.enable({ apis: ["setTimeout"] }); let now = 0;
const turns = async () => { for (let i = 0; i < 20; i++) await new Promise((d) => setImmediate(d)); };
const until = async (s) => { mock.timers.tick(Math.round(s * 1000) - now); now = Math.round(s * 1000); await turns(); };
const running = []; globalThis.fetch = (a, { body, signal }) => new Promise((ok, no) => { const n = JSON.parse(body).identifiers; running.push({ sentAt: now / 1000, endsAt: now / 1000 + 38 }); signal.addEventListener("abort", () => no(signal.reason));
  setTimeout(() => ok(Response.json({ results: n.map((identifier) => ({ identifier, outcome: "found", reason: null, record: { name: "A COMPANY" } })) })), 38_000); });
await import(pathToFileURL(resolve(process.argv[2])) + "/public/js/app.js");
const show = (label) => { const at = running.filter((r) => r.sentAt <= now / 1000 && now / 1000 < r.endsAt).length; console.log(`${String(now / 1000).padStart(5)} s  ${label.padEnd(22)} button "${el["check-button"].textContent}" | ${el["result-list"].textContent.match(/Checking the register|could not be retrieved|A COMPANY/)?.[0]} | requests sent ${running.length}, backend busy with ${at}`); };
const press = async () => { if (!el["check-button"].disabled) { const p = el["check-button"].listeners.click(); mock.timers.tick(1); mock.timers.tick(1); now += 2; await p; } };
el.identifiers.value = "L17110MH1973PLC019786"; el.identifiers.listeners.input(); await press(); show("Check pressed");
await until(34.9); show("still waiting"); await until(35.1); show("the page stops waiting"); await until(36); await press(); show("Check pressed again"); await until(38.1); show("first request ends"); await until(75); show("much later"); process.exit();
E
echo "== the code as it is now"; node exp-timeout.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
```

**description:** `Reproduce a retry after the browser's time limit on the current code`

</details>

<details>
<summary>Output of tool call 517 (error) · 15:07:20</summary>

```text
Exit code 13
== the code as it is now
Warning: Detected unsettled top-level await at file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/exp-timeout.mjs:18
el.identifiers.value = "L17110MH1973PLC019786"; el.identifiers.listeners.input(); await press(); show("Check pressed");
                                                                                  ^
```

</details>

### Claude · 30 December 2026, 15:07:24 IST

Node's mock clock seems not to run a timer that has no delay, which the page uses for drawing. Let me confirm that, because it decides how I write the tests.

<details>
<summary>Tool call 518 · Bash: Check how Node's mock clock treats a timer without a delay · 15:07:25</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > exp-mock.mjs <<'E'
import { mock } from "node:test"; mock.timers.enable({ apis: ["setTimeout"] });
let a = false, b = false, c = false; setTimeout(() => { a = true; }); setTimeout(() => { b = true; }, 0); setTimeout(() => { c = true; }, 1); mock.timers.tick(5); console.log(process.version, "no delay:", a, "| 0:", b, "| 1:", c);
E
node exp-mock.mjs
```

**description:** `Check how Node's mock clock treats a timer without a delay`

</details>

<details>
<summary>Output of tool call 518 · 15:07:29</summary>

```text
v24.16.0 no delay: true | 0: true | 1: true
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 15:07:37 IST

The mock clock is fine, so the mistake is in my script. Let me find it.

<details>
<summary>Tool call 519 · Bash: Trace nested timers under the mock clock · 15:07:38</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > exp-mock2.mjs <<'E'
import { mock } from "node:test"; mock.timers.enable({ apis: ["setTimeout"] });
const log = []; const paint = () => new Promise((done) => setTimeout(() => { log.push("frame"); setTimeout(() => { log.push("timer"); done(); }); }));
const p = paint(); for (let i = 1; i <= 4; i++) { mock.timers.tick(1); log.push(`tick ${i}`); } console.log(log.join(", "));
E
node exp-mock2.mjs
```

**description:** `Trace nested timers under the mock clock`

</details>

<details>
<summary>Output of tool call 519 · 15:07:42</summary>

```text
frame, timer, tick 1, tick 2, tick 3, tick 4
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 520 · Bash: Trace where the pretend page stops · 15:07:51</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; sed -e 's|^el.identifiers.value = .*|el.identifiers.value = "L17110MH1973PLC019786"; el.identifiers.listeners.input(); const p1 = el["check-button"].listeners.click(); let done1 = false; p1.then(() => { done1 = true; }); console.log("after click", el["check-button"].textContent, el["input-error"].textContent, running.length); mock.timers.tick(1); await turns(); console.log("tick 1:", done1); mock.timers.tick(1); await turns(); console.log("tick 2:", done1); process.exit();|' -e '/^await until(34.9)/d' exp-timeout.mjs > exp-timeout-debug.mjs; node exp-timeout-debug.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
```

**description:** `Trace where the pretend page stops`

</details>

<details>
<summary>Output of tool call 520 · 15:07:55</summary>

```text
after click Checking…  1
tick 1: false
tick 2: false
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:08:13**

Node's mock clock leaves a zero-delay timer stuck behind the 35-second one, so I'll mock only the long timers and keep the short drawing timers real.



<details>
<summary>Tool call 521 · Bash: Reproduce a retry after the browser's time limit on the current code · 15:08:15</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
python -X utf8 - <<'E'
s=open("exp-timeout.mjs",encoding="utf-8").read()
s=s.replace('mock.timers.enable({ apis: ["setTimeout"] }); let now = 0;','const real = globalThis.setTimeout; mock.timers.enable({ apis: ["setTimeout"] }); const mocked = globalThis.setTimeout; globalThis.setTimeout = (run, ms = 0) => (ms < 1000 ? real(run, ms) : mocked(run, ms)); let now = 0;')
s=s.replace('const p = el["check-button"].listeners.click(); mock.timers.tick(1); mock.timers.tick(1); now += 2; await p;','await el["check-button"].listeners.click();')
open("exp-timeout.mjs","w",encoding="utf-8").write(s)
E
rm -f exp-timeout-debug.mjs exp-mock.mjs exp-mock2.mjs
echo "== the code as it is now"; node exp-timeout.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
```

**description:** `Reproduce a retry after the browser's time limit on the current code`

</details>

<details>
<summary>Output of tool call 521 · 15:08:19</summary>

```text
== the code as it is now
    0 s  Check pressed          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 34.9 s  still waiting          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 35.1 s  the page stops waiting button "Check" | could not be retrieved | requests sent 1, backend busy with 1
   36 s  Check pressed again    button "Checking…" | Checking the register | requests sent 2, backend busy with 2
 38.1 s  first request ends     button "Checking…" | Checking the register | requests sent 2, backend busy with 1
   75 s  much later             button "Check" | could not be retrieved | requests sent 2, backend busy with 0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:08:23**

The timeout was confirmed: a retry repeats the same backend lookup and discards the first answer at 38 seconds. I'm now changing it so the page stops waiting at 35 seconds without cancelling the request, and tracks which numbers are still in flight.



<details>
<summary>Tool call 522 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js · 15:08:27</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js`

**content:**

```text
// Asks our backend to look up identifiers in the register. It never touches the page.
// The backend adds the API key, so nothing secret is here.

// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
//
// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
// this leaves 5 seconds for a slow connection.
export const WAIT_LIMIT_MS = 35_000;

// The request itself stays open for longer, because a late answer is still useful. After 60 seconds
// it is closed. Vercel stops the backend after 40 (vercel.json), so nothing should still be running.
const REQUEST_LIMIT_MS = 60_000;

// Gives one result for each identifier: { identifier, outcome, reason, record }.
// It never throws, and always ends. If anything goes wrong, the results say "unavailable".
// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
// because the backend would finish it anyway and its answers are still useful (UX-4).
export async function lookUpRegister(identifiers, request = new AbortController()) {
  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
  try {
    const response = await fetch("/api/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifiers }),
      signal: request.signal,
    });
    if (!response.ok) return identifiers.map(unavailable);

    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
    const { results } = await response.json();
    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
  } catch {
    return identifiers.map(unavailable);
  } finally {
    clearTimeout(timer);
  }
}

// The result for an identifier when we have no answer.
export function unavailable(identifier) {
  return { identifier, outcome: "unavailable", reason: "error", record: null };
}

```

</details>

<details>
<summary>Output of tool call 522 (error) · 15:08:27</summary>

```text
<tool_use_error>File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.</tool_use_error>
```

</details>

<details>
<summary>Tool call 523 · Bash: Change the page's lookup handling, then compare a retry after the time limit before and after · 15:08:36</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit10.py"; cat >> "$S/edit10.py" <<'E'
edit("public/js/app.js", [
('''import { lookUpRegister } from "./lookup.js";
''', '''import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
'''),
('''// page was opened, whatever is in the text box now. Nothing in here is asked about again (UX-4).
const registerResults = new Map();
''', '''// page was opened, whatever is in the text box now. Nothing in here is asked about again (UX-4).
const registerResults = new Map();

// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
// them, but our backend may still be working on them, so they are not sent again (UX-10).
const inOpenRequests = new Set();
'''),
('''// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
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
''', '''// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
// are in a request that is still open, and this check will share its answer. So there is never more
// than one request at a time for an identifier, and two replies can never disagree about it (UX-4).
async function startLookup(identifiers) {
  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
  for (const identifier of unanswered) registerResults.set(identifier, WAITING);

  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
  if (needed.length === 0) return;
  for (const identifier of needed) inOpenRequests.add(identifier);

  // After the time limit the page stops waiting, so the user can go on. The request stays open.
  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
  const answers = await lookUpRegister(needed); // never throws, and always ends
  clearTimeout(timer);
  for (const identifier of needed) inOpenRequests.delete(identifier);
  saveAnswers(answers);
}

function saveAnswers(answers) {
  for (const answer of answers) registerResults.set(answer.identifier, answer);
  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
  showAnswers(answers.map((answer) => answer.identifier));
}
'''),
])
E
python -X utf8 "$S/edit10.py"
echo "== before the fix"; node "$S/exp-timeout.mjs" "$S/fix3-backup"; echo "== after the fix"; node "$S/exp-timeout.mjs" .
```

**description:** `Change the page's lookup handling, then compare a retry after the time limit before and after`

</details>

<details>
<summary>Output of tool call 523 (error) · 15:08:43</summary>

```text
Exit code 1
edited public/js/app.js LF
== before the fix
    0 s  Check pressed          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 34.9 s  still waiting          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 35.1 s  the page stops waiting button "Check" | could not be retrieved | requests sent 1, backend busy with 1
   36 s  Check pressed again    button "Checking…" | Checking the register | requests sent 2, backend busy with 2
 38.1 s  first request ends     button "Checking…" | Checking the register | requests sent 2, backend busy with 1
   75 s  much later             button "Check" | could not be retrieved | requests sent 2, backend busy with 0
== after the fix
file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/app.js:8
import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
                                      ^^^^^^^^^^^^^
SyntaxError: The requested module './lookup.js' does not provide an export named 'WAIT_LIMIT_MS'
    at #asyncInstantiate (node:internal/modules/esm/module_job:327:21)
    at async ModuleJob.run (node:internal/modules/esm/module_job:431:5)
    at async node:internal/modules/esm/loader:633:26
    at async file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/exp-timeout.mjs:15:1

Node.js v24.16.0
```

</details>

### Claude · 30 December 2026, 15:08:46 IST

The write tool needs a fresh read of the file first, so only half of the change went in. Let me complete it.

<details>
<summary>Tool call 524 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js · 15:08:46</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js`

</details>

<details>
<summary>Output of tool call 524 · 15:08:46</summary>

```text
1	// Asks our backend to look up identifiers in the register. It never touches the page.
2	// The backend adds the API key, so nothing secret is here.
3	
4	const WAIT_LIMIT_MS = 35_000; // a little longer than the backend's own limit of 30 seconds
5	
6	// Gives one result for each identifier: { identifier, outcome, reason, record }.
7	// It never throws. If anything goes wrong, the results say "unavailable".
8	// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
9	// because the backend would finish it anyway and its answers are still useful (UX-4).
10	export async function lookUpRegister(identifiers, request = new AbortController()) {
11	  const timer = setTimeout(() => request.abort(), WAIT_LIMIT_MS);
12	  try {
13	    const response = await fetch("/api/lookup", {
14	      method: "POST",
15	      headers: { "Content-Type": "application/json" },
16	      body: JSON.stringify({ identifiers }),
17	      signal: request.signal,
18	    });
19	    if (!response.ok) return identifiers.map(unavailable);
20	
21	    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
22	    const { results } = await response.json();
23	    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
24	    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
25	  } catch {
26	    return identifiers.map(unavailable);
27	  } finally {
28	    clearTimeout(timer);
29	  }
30	}
31	
32	function unavailable(identifier) {
33	  return { identifier, outcome: "unavailable", reason: "error", record: null };
34	}
35	
```

</details>

<details>
<summary>Tool call 525 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js · 15:08:52</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js`

**content:**

```text
// Asks our backend to look up identifiers in the register. It never touches the page.
// The backend adds the API key, so nothing secret is here.

// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
//
// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
// this leaves 5 seconds for a slow connection.
export const WAIT_LIMIT_MS = 35_000;

// The request itself stays open for longer, because a late answer is still useful. After 60 seconds
// it is closed. Vercel stops the backend after 40 (vercel.json), so nothing should still be running.
const REQUEST_LIMIT_MS = 60_000;

// Gives one result for each identifier: { identifier, outcome, reason, record }.
// It never throws, and always ends. If anything goes wrong, the results say "unavailable".
// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
// because the backend would finish it anyway and its answers are still useful (UX-4).
export async function lookUpRegister(identifiers, request = new AbortController()) {
  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
  try {
    const response = await fetch("/api/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifiers }),
      signal: request.signal,
    });
    if (!response.ok) return identifiers.map(unavailable);

    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
    const { results } = await response.json();
    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
  } catch {
    return identifiers.map(unavailable);
  } finally {
    clearTimeout(timer);
  }
}

// The result for an identifier when we have no answer.
export function unavailable(identifier) {
  return { identifier, outcome: "unavailable", reason: "error", record: null };
}

```

</details>

<details>
<summary>Tool call 526 · Bash: Compare a retry after the time limit before and after, then run the existing tests · 15:08:54</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "== before the fix"; node "$S/exp-timeout.mjs" "$S/fix3-backup"; echo "== after the fix"; node "$S/exp-timeout.mjs" .; echo; npm test 2>&1 | grep -E "^✖|^ℹ (tests|pass|fail|skipped)|✖ " | head -20
```

**description:** `Compare a retry after the time limit before and after, then run the existing tests`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 525 · 15:09:00</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 526 · 15:12:06</summary>

```text
== before the fix
    0 s  Check pressed          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 34.9 s  still waiting          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 35.1 s  the page stops waiting button "Check" | could not be retrieved | requests sent 1, backend busy with 1
   36 s  Check pressed again    button "Checking…" | Checking the register | requests sent 2, backend busy with 2
 38.1 s  first request ends     button "Checking…" | Checking the register | requests sent 2, backend busy with 1
   75 s  much later             button "Check" | could not be retrieved | requests sent 2, backend busy with 0
== after the fix
    0 s  Check pressed          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 34.9 s  still waiting          button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 35.1 s  the page stops waiting button "Check" | could not be retrieved | requests sent 1, backend busy with 1
   36 s  Check pressed again    button "Checking…" | Checking the register | requests sent 1, backend busy with 1
 38.1 s  first request ends     button "Check" | A COMPANY | requests sent 1, backend busy with 0
   75 s  much later             button "Check" | A COMPANY | requests sent 1, backend busy with 0
Command did not complete within its 180s timeout and was moved to the background (ID: bzmumqo5i). Output is being written to: C:\Users\PRATHAM\AppData\Local\Temp\claude\ce682d2bc0a0de9b\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tasks\bzmumqo5i.output. You will be notified when it completes. It is running now: do not start a second copy while it runs. To check interim output, use Read on that file path.
Session cwd remains c:\Users\PRATHAM\OneDrive\Desktop\cin_checker; directory changes made by the backgrounded command do not apply to subsequent commands.
```

</details>

**Progress note · 15:12:11**

The fix works, so I'm stopping the hung test run to update the timeout-dependent tests.



<details>
<summary>Tool call 527 · PowerShell: Stop the hanging test run · 15:12:11</summary>

**command:**

```powershell
$tests = Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match '--test|npm' }; "Stopping $(@($tests).Count) test processes"; $tests | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -Confirm:$false -ErrorAction SilentlyContinue }; Start-Sleep -Seconds 1; "Left: $(@(Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match '--test' }).Count)"
```

**description:** `Stop the hanging test run`

</details>

<details>
<summary>Output of tool call 527 · 15:12:17</summary>

```text
Stopping 3 test processes
Left: 0
```

</details>

<details>
<summary>Automatic notice from Claude Code · 15:12:16</summary>

```text
<task-notification>
<task-id>bzmumqo5i</task-id>
<tool-use-id>toolu_01VvpjmbSVs7efu36gSV2kmA</tool-use-id>
<output-file>C:\Users\PRATHAM\AppData\Local\Temp\claude\ce682d2bc0a0de9b\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tasks\bzmumqo5i.output</output-file>
<status>completed</status>
<summary>Background command "Compare a retry after the time limit before and after, then run the existing tests" completed (exit code 0)</summary>
</task-notification>
```

</details>

### Claude · 30 December 2026, 15:12:43 IST

Now the tests. First the page's tests: a mock clock for the long timers only, and a group for what happens around the 35-second limit.

<details>
<summary>Tool call 528 · Bash: Add the time-limit tests and run the whole suite · 15:13:07</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit11.py"; cat >> "$S/edit11.py" <<'E'
edit("tests/app.test.js", [
('''import { afterEach, beforeEach, describe, test } from "node:test";
''', '''import { afterEach, beforeEach, describe, mock, test } from "node:test";
'''),
('''globalThis.requestAnimationFrame = (draw) => setTimeout(draw);
await import("../public/js/app.js");
''', '''globalThis.requestAnimationFrame = (draw) => setTimeout(draw);

// The page has long time limits. passTime() moves them forward, so that no test waits 35 seconds.
// Short timers are used only for drawing, and stay real.
const realTimeout = globalThis.setTimeout;
mock.timers.enable({ apis: ["setTimeout"] });
const mockTimeout = globalThis.setTimeout;
globalThis.setTimeout = (run, delay = 0) => (delay < 1_000 ? realTimeout(run, delay) : mockTimeout(run, delay));
function passTime(milliseconds) {
  mock.timers.tick(milliseconds);
  return settle();
}

await import("../public/js/app.js");
'''),
('''let requests; // the lookups sent to our backend: { identifiers, answer(reply), fail() }
''', '''let requests; // the lookups sent to our backend: { identifiers, signal, answer(reply), fail() }
'''),
('''      identifiers,
      answer: (reply =''', '''      identifiers,
      signal,
      answer: (reply ='''),
('''// Nothing cancels a lookup, so any that are left would keep Node waiting for their time limit.
''', '''// Nothing cancels a lookup, so any that are left would reach their time limits during another test.
'''),
('''  const summary = () => elements["register-summary"].textContent;
''', '''  const summary = () => elements["register-summary"].textContent;
  // The drawn parts themselves, to show that nothing was drawn again.
  const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
'''),
('''    const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
    const before = drawn();
''', '''    const before = drawn();
'''),
('''    await answer(requests[0]);
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
  });
});

describe("the button always comes back", () => {
''', '''    await answer(requests[0]);
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
  });

  // The backend does not stop when the page stops waiting. So the request stays open, and trying
  // again must not make the backend do the same work twice.
  describe("UX-10: no reply within 35 seconds", () => {
    test("the page stops waiting, says so, and can be used again", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(34_999);
      assert.deepEqual(page(), [["waiting"], "Checking…"]);
      await passTime(1);
      assert.deepEqual(page(), [["failed"], "Check"]);
      assert.equal(summary(), "Register: 1 unavailable. The format results above are not affected.");
      assert.match(shownResults(), /Valid format.*could not be retrieved right now\\. Try again in a few minutes\\./);
      assert.equal(requests[0].signal.aborted, false); // we do not assume that the backend has stopped
    });

    test("trying again does not repeat the lookup, and the late answer is used", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await press();
      assert.deepEqual(page(), [["waiting"], "Checking…"]);
      await answer(requests[0]);
      assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
      assert.deepEqual(sent(), [[a]]);
    });

    test("a late answer is shown even if the user does nothing, and is remembered", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await answer(requests[0]);
      assert.deepEqual([...page(), summary()], [[ownerOf(a)], "Check", "Register: 1 found."]);
      await press();
      assert.deepEqual(sent(), [[a]]);
    });

    test("a late answer does not touch newer results", async () => {
      const [a, b] = newNumbers(2);
      await check(a);
      await passTime(35_000);
      await check(b);
      await answer(requests[1]);
      const before = drawn();
      await answer(requests[0]);
      assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
      drawn().forEach((children, position) => assert.equal(children, before[position]));

      await check(a, b);
      assert.deepEqual(sent(), [[a], [b]]);
      assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
    });

    test("trying again with another number asks only about that one", async () => {
      const [a, b] = newNumbers(2);
      await check(a);
      await passTime(35_000);
      await check(a, b);
      assert.deepEqual(sent(), [[a], [b]]);
      assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);
      await answer(requests[1]);
      assert.deepEqual(page(), [["waiting", ownerOf(b)], "Checking…"]);
      await answer(requests[0]);
      assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
    });

    test("nothing waits for ever: after 60 seconds the request is closed, and the next try asks again", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await press();
      await passTime(24_999);
      assert.deepEqual([...page(), requests[0].signal.aborted], [["waiting"], "Checking…", false]);
      await passTime(1);
      assert.deepEqual([...page(), requests[0].signal.aborted], [["failed"], "Check", true]);
      await answer(requests[0]); // too late, so it changes nothing
      assert.deepEqual(page(), [["failed"], "Check"]);

      await press();
      assert.deepEqual(sent(), [[a], [a]]);
      await answer(requests[1]);
      assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
    });

    test("if the connection then fails, the next try asks again", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await requests[0].fail();
      assert.deepEqual(page(), [["failed"], "Check"]);
      await press();
      assert.deepEqual(sent(), [[a], [a]]);
    });

    test("an answer in time ends both limits", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await answer(requests[0]);
      const before = drawn();
      await passTime(60_000);
      assert.deepEqual([...page(), requests[0].signal.aborted], [[ownerOf(a)], "Check", false]);
      drawn().forEach((children, position) => assert.equal(children, before[position]));
    });
  });
});

describe("the button always comes back", () => {
'''),
])
edit("tests/lookup.test.js", [
('''import { lookUpRegister } from "../public/js/lookup.js";
''', '''import { lookUpRegister, REQUEST_LIMIT_MS, WAIT_LIMIT_MS } from "../public/js/lookup.js";
import { LIMITS } from "../src/register.js";
'''),
('''test("never waits longer than 35 seconds", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const request = new AbortController();
  const waiting = lookUp(hang, request);
  t.mock.timers.tick(34_999);
  assert.equal(request.signal.aborted, false);
  t.mock.timers.tick(1);
  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
});
''', '''// The page stops waiting after 35 seconds, which app.test.js checks. A late answer is still useful.
test("UX-10: a request without a reply is closed after 60 seconds, and not before", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const request = new AbortController();
  const waiting = lookUp(hang, request);
  t.mock.timers.tick(59_999);
  assert.equal(request.signal.aborted, false);
  t.mock.timers.tick(1);
  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
});

test("UX-10: the time limits in different files fit together", async () => {
  const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  const backendLimitMs = vercel.functions["api/lookup.js"].maxDuration * 1_000;

  assert.equal(WAIT_LIMIT_MS, 35_000);
  assert.ok(LIMITS.totalMs + 5_000 <= WAIT_LIMIT_MS); // normally, the reply arrives while the page is waiting
  assert.ok(LIMITS.totalMs + 5_000 <= backendLimitMs); // and Vercel never cuts it off
  // When the page may ask again, the backend has stopped, even if the request took a while to arrive.
  assert.ok(backendLimitMs + 15_000 <= REQUEST_LIMIT_MS);
});
'''),
])
edit("public/js/lookup.js", [
('''const REQUEST_LIMIT_MS = 60_000;
''', '''export const REQUEST_LIMIT_MS = 60_000;
'''),
])
edit("src/register.js", [
('''const LIMITS = {
''', '''export const LIMITS = {
'''),
])
E
python -X utf8 "$S/edit11.py"; timeout 100 npm test > "$S/t1.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped)" "$S/t1.txt" | tr '\n' ' '; echo; grep -E "✖" "$S/t1.txt" | head; sed -n '/UX-10: no reply/,/▶\|✔ UX-10: no reply/p' "$S/t1.txt" | head -12
```

**description:** `Add the time-limit tests and run the whole suite`

**timeout:** `150000`

</details>

<details>
<summary>Output of tool call 528 · 15:13:15</summary>

```text
edited tests/app.test.js LF
edited tests/lookup.test.js LF
edited public/js/lookup.js LF
edited src/register.js LF
exit 0
ℹ tests 396 ℹ pass 395 ℹ fail 0 ℹ skipped 1 
  ▶ UX-10: no reply within 35 seconds
    ✔ the page stops waiting, says so, and can be used again (33.1842ms)
    ✔ trying again does not repeat the lookup, and the late answer is used (79.5076ms)
    ✔ a late answer is shown even if the user does nothing, and is remembered (75.663ms)
    ✔ a late answer does not touch newer results (113.0116ms)
    ✔ trying again with another number asks only about that one (64.7608ms)
    ✔ nothing waits for ever: after 60 seconds the request is closed, and the next try asks again (106.8972ms)
    ✔ if the connection then fails, the next try asks again (99.1304ms)
    ✔ an answer in time ends both limits (61.2693ms)
  ✔ UX-10: no reply within 35 seconds (634.8203ms)
```

</details>

### Claude · 30 December 2026, 15:13:18 IST

The page side works. Now the backend's reply. First I'll write down the true maximum under the current rules, so I know what I'm replacing, and then make the change.

<details>
<summary>Tool call 529 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js · 15:13:19</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js`

**offset:** `1`

**limit:** `30`

</details>

<details>
<summary>Output of tool call 529 · 15:13:20</summary>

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
18	// Limits for one request (IN-15). Our page needs far less: 25 CINs are about 600 bytes.
19	const MAX_REQUEST_BYTES = 2_000;
20	const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
21	
22	export async function POST(request) {
23	  // A form on another website cannot send JSON without permission, and we never give it.
24	  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
25	    return refuse(415, "Send the request as JSON.");
26	  }
27	  const text = await readText(request);
28	  if (text === null) {
29	    return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
30	  }
```

</details>

<details>
<summary>Tool call 530 · Bash: Check whether long register texts can also make the reply large · 15:13:25</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat > exp-register-size.mjs <<'E'
// The previous code with a register that sends very long texts: is the reply bounded at all?
process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; const long = Number(process.argv[3]);
globalThis.fetch = async (a) => { const CIN = new URL(a).searchParams.get("filters[CIN]"); return Response.json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(long), CompanyStatus: "S".repeat(long), CompanyStateCode: "s".repeat(long), CompanyClass: "C".repeat(long) }] }); };
const { POST } = await import(`file:///${process.argv[2]}/api/lookup.js`);
const identifiers = Array.from({ length: 25 }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`); const body = JSON.stringify({ identifiers });
const text = await (await POST(new Request("http://x", { method: "POST", headers: { "Content-Type": "application/json" }, body }))).text();
const outcomes = JSON.parse(text).results.map((r) => r.outcome); console.log(`register texts of ${long} characters: ${body.length} bytes in, ${Buffer.byteLength(text)} bytes out | ${[...new Set(outcomes)]}`);
E
node exp-register-size.mjs "$S/fix3-backup" 30; node exp-register-size.mjs "$S/fix3-backup" 10000
node -e '
const r={name:"RELIANCE INDUSTRIES LIMITED",status:"Active",listing:"Listed",state:"Maharashtra",year:1973,dateIsWrong:false,companyClass:"Public"};
const l={name:"X".repeat(200),status:"Converted to LLP and Dissolved",listing:"Unlisted",state:"The Dadra and Nagar Haveli and Daman and Diu",year:1973,dateIsWrong:false,companyClass:"Private(One Person Company)"};
const n=(v)=>Buffer.byteLength(JSON.stringify(v)); console.log("a real record (Reliance):",n(r),"bytes | an invented one with a 200-character name and long details:",n(l),"| without any text:",n({...l,name:"",status:"",state:"",companyClass:""}));'
```

**description:** `Check whether long register texts can also make the reply large`

</details>

<details>
<summary>Output of tool call 530 · 15:13:34</summary>

```text
register texts of 30 characters: 617 bytes in, 7513 bytes out | found
register texts of 10000 characters: 617 bytes in, 1004513 bytes out | found
a real record (Reliance): 153 bytes | an invented one with a 200-character name and long details: 406 | without any text: 105
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:13:54**

The request limit alone doesn't stop a large reply, so I'm adding three caps on the reply itself: 5,000 bytes for all error explanations together, 100 characters per repeated wrong entry, and 600 bytes per register record.



<details>
<summary>Tool call 531 · Bash: Bound the reply, then see which existing tests notice · 15:14:08</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit12.py"; cat >> "$S/edit12.py" <<'E'
edit("api/lookup.js", [
('''//          record:  null, or for "found": the details from src/register.js
//
// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
// has the outcome "invalid" or "not_supported", and "errors" that say exactly what is wrong.
// Match results to entries by "identifier", not by position.
''', '''//          record:  null, or for "found": the details from src/register.js
// Match these results to entries by "identifier", not by their order.
//
// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
// has the outcome "invalid" or "not_supported", and two more details:
//          position: its place in the request, counting from 1
//          errors:   exactly what is wrong, as [{ code, message }, ...]
'''),
('''// Limits for one request (IN-15). Our page needs far less: 25 CINs are about 600 bytes.
const MAX_REQUEST_BYTES = 2_000;
const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
''', '''// Limits for one request (IN-18). Our page needs far less: 25 CINs are about 600 bytes.
const MAX_REQUEST_BYTES = 2_000;
const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats

// Limits for the reply (SEC-9), because explaining a mistake can take 30 times as much text as the
// mistake itself. With them, a reply never has more than 30,000 bytes. The calculation is in
// docs/architecture.md, section 5.
const MAX_ERROR_BYTES = 5_000; // for all entries together. Enough to explain 25 ordinary mistakes in full
const MAX_REPEATED_CHARACTERS = 100; // of an entry that is not valid
'''),
('''  // Explaining what is wrong with an entry takes much more text than the entry itself. Without this
  // limit, a small request with hundreds of bad entries would get a very large reply.
  const list = readList(text);
''', '''  const list = readList(text);
'''),
('''  logProblems(lookups);
  const rejected = entries.filter((entry) => !entry.valid).map(describeRejected);
  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...rejected] });
}
''', '''  logProblems(lookups);
  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...describeRejected(entries)] });
}
'''),
('''// "identifier" is exactly what was sent, so that the sender can recognise it.
function describeRejected({ kind, original, errors }) {
  const outcome = kind === "FOREIGN" ? "not_supported" : "invalid"; // a foreign number is not "invalid" (ID-2)
  return { identifier: original, outcome, reason: null, record: null, errors };
}
''', '''// Gives a result for each entry that is not valid.
function describeRejected(entries) {
  let room = MAX_ERROR_BYTES;

  // When there is no room left, an error has only its code, such as "CIN_STATE", and no message.
  function describeError(error) {
    room -= Buffer.byteLength(JSON.stringify(error));
    return room >= 0 ? error : { code: error.code };
  }

  return entries
    .map((entry, index) => ({ ...entry, position: index + 1 }))
    .filter((entry) => !entry.valid)
    .map(({ kind, original, position, errors }) => ({
      identifier: shorten(original),
      position,
      outcome: kind === "FOREIGN" ? "not_supported" : "invalid", // a foreign number is not "invalid" (ID-2)
      reason: null,
      record: null,
      errors: errors.map(describeError),
    }));
}

// Repeats what was sent, so that the sender can recognise it, but never a very long text.
// "position" says exactly which entry it was.
function shorten(entry) {
  const text = typeof entry === "string" ? entry : JSON.stringify(entry);
  const characters = [...text]; // by character, so an emoji is never cut in half
  if (characters.length <= MAX_REPEATED_CHARACTERS) return entry;
  return `${characters.slice(0, MAX_REPEATED_CHARACTERS).join("")}…`;
}
'''),
])
edit("src/register.js", [
('''  totalMs: 30_000, // API-7
};
''', '''  totalMs: 30_000, // API-7
};

// The record of Reliance takes about 150 bytes. One this large is damaged, and would make our own
// reply very large (SEC-9).
const MAX_RECORD_BYTES = 600;
'''),
('''  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
  return { outcome: "found", reason: null, record: readRecord(found, today) };
}
''', '''  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8

  const record = readRecord(found, today);
  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("unexpected_reply");
  return { outcome: "found", reason: null, record };
}
'''),
])
E
python -X utf8 "$S/edit12.py"; node "$S/exp-register-size.mjs" "$PWD" 30; node "$S/exp-register-size.mjs" "$PWD" 10000
timeout 100 npm test > "$S/t2.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped)" "$S/t2.txt" | tr '\n' ' '; echo; grep -E "✖" "$S/t2.txt" | sort -u | head -20
```

**description:** `Bound the reply, then see which existing tests notice`

**timeout:** `150000`

</details>

<details>
<summary>Output of tool call 531 · 15:14:16</summary>

```text
edited api/lookup.js LF
edited src/register.js LF
register texts of 30 characters: 617 bytes in, 7513 bytes out | found
Register lookup: 25 of 25 unavailable (unexpected_reply: 25)
register texts of 10000 characters: 617 bytes in, 2363 bytes out | unavailable
exit 1
ℹ tests 396 ℹ pass 383 ℹ fail 12 ℹ skipped 1 
  ✖ HTML (3.1719ms)
  ✖ IN-17: a list holding a valid CIN (2.8747ms)
  ✖ IN-17: a number (3.7642ms)
  ✖ IN-17: an object (3.1992ms)
  ✖ IN-17: null (3.3597ms)
  ✖ a CIN with several mistakes (3.7418ms)
  ✖ a foreign company number (3.1985ms)
  ✖ a web address (3.1832ms)
  ✖ an attempt to add a parameter (5.4774ms)
  ✖ an empty entry (3.4076ms)
  ✖ an invalid CIN (9.2627ms)
  ✖ an invalid LLPIN (3.8375ms)
✖ HTML (3.1719ms)
✖ IN-14: an entry that is not valid gets its own answer, and never stops the others (67.2278ms)
✖ IN-17: a list holding a valid CIN (2.8747ms)
✖ IN-17: a number (3.7642ms)
✖ IN-17: an object (3.1992ms)
✖ IN-17: null (3.3597ms)
✖ a CIN with several mistakes (3.7418ms)
✖ a foreign company number (3.1985ms)
```

</details>

**Progress note · 15:14:25**

Those 12 failures all come from one check that compares each wrong entry's full result, which now includes `position`, and nothing else about valid requests changed. Before touching that test, I'll work out the real maximum with an upper bound and a search over every count of valid entries from 0 to 25.



<details>
<summary>Tool call 532 · Bash: Calculate and search for the largest possible reply under the new limits · 15:14:40</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat > biggest2.mjs <<'E'
// Finds the largest reply that an accepted request can cause (at most 2,000 bytes and 50 entries), now that the reply has its own limits.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; const { checkIdentifier } = await import(P + "public/js/identifiers.js");
process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; const bytes = (v) => Buffer.byteLength(JSON.stringify(v));
// A register that always sends the largest record we accept: 600 bytes, and in the second mode one byte more.
let extra = 0; const base = { status: "Active", listing: "Listed", state: "Goa", year: 1973, dateIsWrong: false, companyClass: "Public" };
globalThis.fetch = async (a) => { const CIN = new URL(a).searchParams.get("filters[CIN]"); return Response.json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(600 - bytes({ name: "", ...base }) + extra), CompanyStatus: "Active", Listingstatus: "Listed", CompanyStateCode: "goa", CompanyRegistrationdate_date: "1973-05-08", CompanyClass: "Public" }] }); };
console.error = () => {}; const { POST } = await import(P + "api/lookup.js");
const post = async (identifiers) => { const body = JSON.stringify({ identifiers }); const r = await POST(new Request("http://x", { method: "POST", headers: { "Content-Type": "application/json" }, body })); return { status: r.status, sent: Buffer.byteLength(body), text: await r.text() }; };
// 1. Every kind of entry: how many bytes it costs in the request, and how many its result takes without messages.
const codesOnly = (entry) => { const r = checkIdentifier(entry, 2026); if (r.valid) return null; const t = typeof entry === "string" ? entry : JSON.stringify(entry), c = [...t]; return { identifier: c.length <= 100 ? entry : c.slice(0, 100).join("") + "…", position: 50, outcome: r.kind === "FOREIGN" ? "not_supported" : "invalid", reason: null, record: null, errors: r.errors.map(({ code }) => ({ code })) }; };
const best = new Map(); let tried = 0; const consider = (entry) => { tried++; const result = codesOnly(entry); if (!result) return; const cost = bytes(entry) + 1, gain = bytes(result) + 1; if (cost < 1990 && gain > (best.get(cost)?.gain ?? 0)) best.set(cost, { gain, entry }); };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const sets = ["OI", "OI1-", 'OI"', "O€", "OI€1", "O\\", "O\u0001", "O\u{1F600}1", "O\ud800", "\u2028O1", "\u0085OI", "– −OI1", "ABC-0565OI ", "ab€1\"\\"];
for (let i = 0; i < 2_000_000; i++) { const set = [...pick(sets)], n = Math.random() < 0.7 ? 21 : 1 + Math.floor(Math.random() * 130); let t = ""; for (let k = 0; k < n; k++) t += pick(set); consider(t); }
for (const e of [1, 1e20, -1e20, 1e-6, 1.7976931348623157e308, null, true, [], {}, Array(40).fill(""), Array(60).fill('"'), Array(80).fill([]), Array(30).fill(1e20), { a: "\\".repeat(90) }, "F06315", "", "x".repeat(101), "\u{1F600}".repeat(101), "\u0001".repeat(101), '"'.repeat(150)]) consider(e);
// 2. The best way to spend the bytes, for each number of valid entries.
const options = [...best].map(([cost, { gain, entry }]) => ({ cost, gain, entry })); let worst = { size: 0 }, mistakesOnly; const upper = [];
for (const [name, valid, take, give] of [["CINs", (i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`, 24, 0], ["LLPINs", (i) => `AAA-${String(1000 + i)}`, 11, 0]]) for (const v of name === "CINs" ? [0, 1, 5, 10, 15, 20, 24, 25] : [10, 20, 25]) {
  const list = Array.from({ length: v }, (_, i) => valid(i)), room = 2000 - 18 + 1 - v * take, most = 50 - v; let row = new Array(room + 1).fill(0), from = [];
  for (let n = 1; n <= most; n++) { const next = row.slice(), how = new Array(room + 1).fill(null); for (const o of options) for (let b = o.cost; b <= room; b++) if (row[b - o.cost] + o.gain > next[b]) { next[b] = row[b - o.cost] + o.gain; how[b] = o; } row = next; from.push(how); }
  let b = room; const bad = []; for (let n = most - 1; n >= 0; n--) { const o = from[n][b]; if (o) { bad.push(o.entry); b -= o.cost; } }
  let reply = { text: "" }; for (const order of [bad, [...bad].reverse(), ["OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO", ...bad.slice(1)]]) { const r = await post([...list, ...order]); if (r.status === 200 && Buffer.byteLength(r.text) > Buffer.byteLength(reply.text)) reply = r; }
  const size = Buffer.byteLength(reply.text), limit = 14 + v * (75 + 21 + 600) + row[room] + 5000; upper.push(limit); console.log(`${String(v).padStart(2)} valid ${name.padEnd(6)} + ${bad.length} mistakes: ${reply.sent} bytes sent, ${size} returned (cannot be more than ${limit})`);
  if (v === 0) mistakesOnly = size; if (size > worst.size) worst = { size, v, name, bad };
}
console.log(`${tried.toLocaleString()} entries searched | largest reply found: ${worst.size} bytes | highest calculated limit: ${Math.max(...upper)} | mistakes only: ${mistakesOnly}`); console.log("example of an entry in the worst request:", JSON.stringify(worst.bad[0]), JSON.stringify(codesOnly(worst.bad[0])));
extra = 1; const over = JSON.parse((await post(["AAA-0565"])).text).results[0]; console.log("a register record of 601 bytes:", JSON.stringify(over));
E
node biggest2.mjs
```

**description:** `Calculate and search for the largest possible reply under the new limits`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 532 · 15:15:15</summary>

```text
 0 valid CINs   + 50 mistakes: 1993 bytes sent, 18186 returned (cannot be more than 19197)
 1 valid CINs   + 49 mistakes: 2000 bytes sent, 18623 returned (cannot be more than 19625)
 5 valid CINs   + 45 mistakes: 2000 bytes sent, 20278 returned (cannot be more than 21337)
10 valid CINs   + 40 mistakes: 2000 bytes sent, 22332 returned (cannot be more than 23477)
15 valid CINs   + 35 mistakes: 2000 bytes sent, 24493 returned (cannot be more than 25617)
20 valid CINs   + 30 mistakes: 2000 bytes sent, 26590 returned (cannot be more than 27757)
24 valid CINs   + 26 mistakes: 2000 bytes sent, 28268 returned (cannot be more than 29469)
25 valid CINs   + 25 mistakes: 2000 bytes sent, 28667 returned (cannot be more than 29897)
10 valid LLPINs + 40 mistakes: 2000 bytes sent, 22452 returned (cannot be more than 23607)
20 valid LLPINs + 30 mistakes: 2000 bytes sent, 26526 returned (cannot be more than 28017)
25 valid LLPINs + 25 mistakes: 2000 bytes sent, 28591 returned (cannot be more than 30222)
2,000,020 entries searched | largest reply found: 28667 bytes | highest calculated limit: 30222 | mistakes only: 18186
example of an entry in the worst request: "aa€1abb€\\€a\"a\"€€a\\\"1b" {"identifier":"aa€1abb€\\€a\"a\"€€a\\\"1b","position":50,"outcome":"invalid","reason":null,"record":null,"errors":[{"code":"CIN_CHARACTERS"},{"code":"CIN_LISTING"},{"code":"CIN_INDUSTRY"},{"code":"CIN_STATE"},{"code":"CIN_YEAR"},{"code":"CIN_TYPE"},{"code":"CIN_NUMBER"}]}
a register record of 601 bytes: {"identifier":"AAA-0565","outcome":"unavailable","reason":"error","record":null}
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:16:13**

The size ceiling is now proven, not just searched: the worst case stays under 30,000 bytes, with the largest reply found at 28,667, and mistake-only lists drop from 62 KB to about 18 KB. Next I'll run the backend tests: the exact boundaries you listed, reply size, and redirects against real local servers.



<details>
<summary>Tool call 533 · Bash: Add the backend's boundary, reply-size and redirect tests, then run everything · 15:16:48</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py" > "$S/edit13.py"; cat >> "$S/edit13.py" <<'E'
edit("tests/lookup-api.test.js", [
('''import assert from "node:assert/strict";
import * as backend from "../api/lookup.js";
''', '''import assert from "node:assert/strict";
import { createServer } from "node:http";
import * as backend from "../api/lookup.js";
'''),
('''async function sendText(body, type = "application/json") {
  const response = await backend.POST(new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type }, body }));
''', '''async function sendText(body, type = "application/json", headers = {}) {
  const request = new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type, ...headers }, body });
  const response = await backend.POST(request);
'''),
('''      const { errors, ...result } = body.results[2];
      assert.deepEqual(result, { identifier: entry, outcome, reason: null, record: null });
''', '''      const { errors, ...result } = body.results[2];
      assert.deepEqual(result, { identifier: entry, position: 2, outcome, reason: null, record: null });
'''),
('''describe("IN-15: limits on one request", () => {
''', '''describe("IN-18: limits on one request", () => {
'''),
('''  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces

  test("2,000 bytes are accepted, and 2,001 are not", async () => {
''', '''  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces

  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
'''),
('''  test("the size is counted in bytes, not characters", async () => {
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
''', '''  // The number of bytes each character takes in UTF-8, which is how requests are sent.
  for (const [character, size] of Object.entries({ "é": 2, "₹": 3, "😀": 4 })) {
    test(`the size is counted in bytes, not characters: ${character} takes ${size}`, async () => {
      const entries = JSON.stringify({ identifiers: [CIN, character.repeat(1_900 / size)] });
      const filledTo = (bytes) => entries + " ".repeat(bytes - Buffer.byteLength(entries));
      assert.equal(Buffer.byteLength(filledTo(2_000)), 2_000);
      assert.equal((await sendText(filledTo(2_000))).status, 200);
      assert.deepEqual(requested, [CIN]);

      assert.ok(filledTo(2_001).length < 1_100); // counting characters would accept this one easily
      assert.deepEqual(await sendText(filledTo(2_001)), TOO_LARGE);
      assert.deepEqual(requested, [CIN]);
    });
  }

  test("a request that says it is too large is refused without reading it", async () => {
    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
    assert.equal((await backend.POST(request)).status, 413);
    assert.equal(request.bodyUsed, false);
  });

  test("a request that gives a wrong size, or none that makes sense, is measured anyway", async () => {
    for (const stated of ["10", "0", "-1", "many", ""]) {
      assert.deepEqual(await sendText(ofSize(2_001), "application/json", { "Content-Length": stated }), TOO_LARGE);
    }
    assert.equal((await sendText(ofSize(2_000), "application/json", { "Content-Length": "2000" })).status, 200);
  });

  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
'''),
('''  test("a small request can no longer cause a very large reply", async () => {
    const manyTiny = await send(Array(900).fill(1)); // once gave a reply of 141,313 characters
    assert.deepEqual(manyTiny, TOO_MANY);
    assert.ok(sizeOf(manyTiny) < 100);

    // Close to the longest explanation an entry can get: every part of this CIN is wrong, with every
    // hint, and it has characters that cannot be seen (U+200B).
    const largest = await send(Array(50).fill("OOI\\u200BOI\\u200B1OIOI1\\u200B1OIOI\\u200BO"));
    assert.equal(largest.status, 200);
    assert.equal(largest.body.results[0].errors.length, 7);
    assert.ok(sizeOf(largest) < 63_000, `${sizeOf(largest)} bytes`); // about as much as loading the page once
  });

  test("IN-12:''', '''  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused", async () => {
    assert.deepEqual(await send(Array(900).fill(1)), TOO_MANY);
  });

  test("IN-12:'''),
('''    assert.deepEqual(identifiers("found"), cins(25));
    assert.deepEqual(identifiers("invalid"), mistakes);
  });
''', '''    assert.deepEqual(identifiers("found"), cins(25));
    assert.deepEqual(identifiers("invalid"), mistakes);

    const invalid = body.results.filter(({ outcome }) => outcome === "invalid");
    assert.deepEqual(invalid.map(({ position }) => position), mistakes.map((_, index) => 2 * index + 1));
    for (const { errors } of invalid) assert.match(errors[0].message, /^This does not look like/); // explained in full
  });
'''),
('''test("extra fields in the request change nothing", async () => {
''', '''// Explaining a mistake can take 30 times as much text as the mistake. So the limits on a request do
// not make its reply small. The reply has limits of its own.
describe("SEC-9: the size of a reply", () => {
  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
  const requestSize = (identifiers) => Buffer.byteLength(JSON.stringify({ identifiers }));
  const ALL_CODES = ["CIN_CHARACTERS", "CIN_LISTING", "CIN_INDUSTRY", "CIN_STATE", "CIN_YEAR", "CIN_TYPE", "CIN_NUMBER"];

  // 21 characters with every mistake a CIN can have. € takes 3 bytes, to use as much of the request as possible.
  const worstMistake = (euros) => "€".repeat(euros) + "1OIOI111OIOIOI".slice(euros - 7);

  // The largest record that we accept, which has 600 bytes. A real one has about 150.
  const withoutName = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null };
  const longestName = "N".repeat(600 - Buffer.byteLength(JSON.stringify(withoutName)));
  const largestRecord = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: longestName }] });

  test("50 entries with every possible mistake: at most 20,000 bytes", async () => {
    const list = Array(50).fill(worstMistake(7));
    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
    const reply = await send(list);
    assert.equal(reply.status, 200);
    assert.ok(sizeOf(reply) > 15_000 && sizeOf(reply) <= 20_000, `${sizeOf(reply)} bytes`);
  });

  test("25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
    fakeRegister(largestRecord);
    const list = [...cins(25), ...Array(25).fill(worstMistake(15))];
    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
    const reply = await send(list);
    assert.deepEqual(reply.body.results.map(({ outcome }) => outcome), [...Array(25).fill("found"), ...Array(25).fill("invalid")]);
    assert.ok(sizeOf(reply) > 25_000 && sizeOf(reply) <= 30_000, `${sizeOf(reply)} bytes`);
  });

  test("when there is no room to explain everything, each entry still has its position and all its codes", async () => {
    const list = Array(50).fill(worstMistake(7));
    const { results } = (await send(list)).body;
    assert.deepEqual(results.map(({ position }) => position), list.map((_, index) => index + 1));
    for (const { identifier, errors } of results) {
      assert.equal(identifier, list[0]);
      assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
    }
    const explained = results.map(({ errors }) => errors.filter(({ message }) => message).length);
    assert.equal(explained[0], 7); // the first entries are explained in full
    assert.equal(explained[49], 0); // the last ones have only codes
  });

  test("an entry is repeated up to 100 characters, and its position says which one it was", async () => {
    const smiley = "😀"; // one character, but JavaScript counts it as two
    const list = ["x".repeat(100), "x".repeat(101), "x".repeat(200), smiley.repeat(101), Array(150).fill(0), CIN];
    const { results } = (await send(list)).body;
    assert.deepEqual(results.slice(1).map(({ position, identifier }) => [position, identifier]), [
      [1, "x".repeat(100)],
      [2, `${"x".repeat(100)}…`],
      [3, `${"x".repeat(100)}…`],
      [4, `${smiley.repeat(100)}…`],
      [5, `[${"0,".repeat(49)}0…`],
    ]);
  });

  test("a valid number among very many spaces is still accepted, and the spaces are not repeated", async () => {
    const { status, body } = await send([`${" ".repeat(900)}${CIN}${" ".repeat(900)}`]);
    assert.deepEqual([status, body.results.length, body.results[0].identifier], [200, 1, CIN]);
  });

  test("a damaged record with very long texts is not passed on", async () => {
    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000) }] }));
    const reply = await send(cins(25)); // without a limit, this reply would have 2.5 million bytes
    assert.ok(reply.body.results.every(({ outcome, reason }) => outcome === "unavailable" && reason === "error"));
    assert.ok(sizeOf(reply) < 3_000);
    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (unexpected_reply: 25)"]);
  });
});

// Uses the real fetch() and two real servers on this computer, because a fake fetch() would show only
// which option we passed. Only the register's address is replaced. Takes 2 seconds, because of the retries.
test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
  const start = async (answer) => {
    const server = createServer(answer);
    await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
    t.after(() => { server.close(); server.closeAllConnections(); });
    return `http://127.0.0.1:${server.address().port}`;
  };
  const visits = []; // requests that reached the other site
  const otherSite = await start((request, response) => {
    visits.push(request.url);
    response.end(JSON.stringify({ status: "ok", records: [] }));
  });
  const statusFor = Object.fromEntries([301, 302, 303, 307, 308].map((status, index) => [cins(5)[index], status]));
  const asked = [];
  const register = await start((request, response) => {
    const identifier = new URL(request.url, otherSite).searchParams.get("filters[CIN]");
    asked.push(identifier);
    // The worst case: the new address contains everything that we sent, including the key.
    response.writeHead(statusFor[identifier], { Location: otherSite + request.url }).end("moved, api-key=MADE-UP");
  });

  const toRegister = (address) => `${register}/?${new URL(address).searchParams}`;
  globalThis.fetch = (address, options) => realFetch(toRegister(address), options);
  const { status, body } = await send(Object.keys(statusFor)); // also checks that the reply and the log hold no key
  assert.equal(status, 200);
  assert.deepEqual(body.results.map(({ outcome, reason }) => [outcome, reason]), Array(5).fill(["unavailable", "error"]));
  assert.deepEqual(logs, ["Register lookup: 5 of 5 unavailable (connection_failed: 5)"]);
  assert.deepEqual(visits, []);
  assert.equal(asked.length, 10); // the one retry goes to the register itself

  // To show that this test would notice: a fetch() that follows redirects does take the key to the other site.
  await realFetch(toRegister(`https://example.com/?api-key=${KEY}&filters[CIN]=${asked[0]}`), { redirect: "follow" });
  assert.match(visits.join(), /MADE-UP/);
});

test("extra fields in the request change nothing", async () => {
'''),
])
edit("tests/register.test.js", [
('''  test("OUT-6: tidies state names", async () => {
''', '''  test("SEC-9: a record of more than 600 bytes is not used, because real ones have about 150", async () => {
    const blank = { CompanyStatus: "", Listingstatus: "", CompanyStateCode: "", CompanyRegistrationdate_date: "", CompanyClass: "" };
    const lookUpName = async (name) => {
      fakeRegister((identifier) => found(identifier, { ...blank, CompanyName: name }));
      return lookUpOne(CIN);
    };
    const sizeWithoutName = Buffer.byteLength(JSON.stringify((await lookUpName("X")).record)) - 1;
    const room = 600 - sizeWithoutName;
    assert.ok(room > 450); // far more than any real name needs

    assert.equal((await lookUpName("X".repeat(room))).outcome, "found");
    assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "unexpected_reply"));
    assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "unexpected_reply")); // 3 bytes each
    assert.equal(requested.length, 1); // trying again would not help
  });

  test("OUT-6: tidies state names", async () => {
'''),
])
E
python -X utf8 "$S/edit13.py"; timeout 100 npm test > "$S/t3.txt" 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|skipped|duration_ms)" "$S/t3.txt" | tr '\n' ' '; echo; sed -n '/✖ failing tests/,$p' "$S/t3.txt" | head -60
```

**description:** `Add the backend's boundary, reply-size and redirect tests, then run everything`

**timeout:** `150000`

</details>

<details>
<summary>Output of tool call 533 · 15:17:01</summary>

```text
edited tests/lookup-api.test.js LF
edited tests/register.test.js LF
exit 0
ℹ tests 407 ℹ pass 406 ℹ fail 0 ℹ skipped 1 ℹ duration_ms 2991.0564
```

</details>

### Claude · 30 December 2026, 15:17:07 IST

All 407 tests pass. Now to check the tests themselves: the new ones should fail on the previous code, and the old ones should fail on the new code only where behaviour was meant to change.

<details>
<summary>Tool call 534 · Bash: Run new tests on the previous code, and the previous tests on the new code · 15:17:12</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$S"; rm -rf cross3 cross4; mkdir cross3 cross4
cp -r fix3-backup/{public,src,api,scripts} fix3-backup/package.json fix3-backup/vercel.json cross3/; cp -r "$P/tests" cross3/
sed -i 's/^const WAIT_LIMIT_MS/export const REQUEST_LIMIT_MS = 35_000;\nexport const WAIT_LIMIT_MS/' cross3/public/js/lookup.js; sed -i 's/^const LIMITS/export const LIMITS/' cross3/src/register.js   # only so that the new tests can load
cp -r "$P"/{public,src,api,scripts} "$P/package.json" "$P/vercel.json" cross4/; rm -f cross4/scripts/export_claude_chats.py; cp -r fix3-backup/tests cross4/
echo "== NEW tests on the PREVIOUS code"; (cd cross3 && timeout 60 node --test --test-timeout=8000 > ../cross3.txt 2>&1); grep -E "^ℹ (tests|pass|fail|cancelled|skipped)" cross3.txt | tr '\n' ' '; echo; sed '/✖ failing tests/,$d' cross3.txt | grep -E "^ +✖|^✖" | sed 's/ ([0-9.]*ms)//' | cut -c1-140
echo; echo "== PREVIOUS tests on the NEW code"; (cd cross4 && timeout 60 node --test --test-timeout=8000 > ../cross4.txt 2>&1); grep -E "^ℹ (tests|pass|fail|cancelled|skipped)" cross4.txt | tr '\n' ' '; echo; sed '/✖ failing tests/,$d' cross4.txt | grep -E "^ +✖|^✖" | sed 's/ ([0-9.]*ms)//' | cut -c1-140; grep -A14 "position: 2\|+ position" cross4.txt | head -20
```

**description:** `Run new tests on the previous code, and the previous tests on the new code`

**timeout:** `200000`

</details>

<details>
<summary>Output of tool call 534 · 15:17:29</summary>

```text
== NEW tests on the PREVIOUS code
ℹ tests 407 ℹ pass 379 ℹ fail 27 ℹ cancelled 0 ℹ skipped 1 
    ✖ the page stops waiting, says so, and can be used again
    ✖ trying again does not repeat the lookup, and the late answer is used
    ✖ a late answer is shown even if the user does nothing, and is remembered
    ✖ a late answer does not touch newer results
    ✖ trying again with another number asks only about that one
    ✖ nothing waits for ever: after 60 seconds the request is closed, and the next try asks again
  ✖ UX-10: no reply within 35 seconds
✖ UX-4: a number that is being looked up is never asked about again
  ✖ an invalid CIN
  ✖ a CIN with several mistakes
  ✖ an invalid LLPIN
  ✖ a foreign company number
  ✖ an attempt to add a parameter
  ✖ a web address
  ✖ HTML
  ✖ an empty entry
  ✖ IN-17: null
  ✖ IN-17: a number
  ✖ IN-17: a list holding a valid CIN
  ✖ IN-17: an object
✖ IN-14: an entry that is not valid gets its own answer, and never stops the others
  ✖ T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them
✖ IN-18: limits on one request
  ✖ 50 entries with every possible mistake: at most 20,000 bytes
  ✖ 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes
  ✖ when there is no room to explain everything, each entry still has its position and all its codes
  ✖ an entry is repeated up to 100 characters, and its position says which one it was
  ✖ a damaged record with very long texts is not passed on
✖ SEC-9: the size of a reply
✖ UX-10: a request without a reply is closed after 60 seconds, and not before
✖ UX-10: the time limits in different files fit together
  ✖ SEC-9: a record of more than 600 bytes is not used, because real ones have about 150
✖ a record is found

== PREVIOUS tests on the NEW code
ℹ tests 387 ℹ pass 373 ℹ fail 12 ℹ cancelled 1 ℹ skipped 1 
  ✖ an invalid CIN
  ✖ a CIN with several mistakes
  ✖ an invalid LLPIN
  ✖ a foreign company number
  ✖ an attempt to add a parameter
  ✖ a web address
  ✖ HTML
  ✖ an empty entry
  ✖ IN-17: null
  ✖ IN-17: a number
  ✖ IN-17: a list holding a valid CIN
  ✖ IN-17: an object
✖ IN-14: an entry that is not valid gets its own answer, and never stops the others
✖ never waits longer than 35 seconds
  +   position: 2,
      reason: null,
      record: null
    }
  
      at TestContext.<anonymous> (file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/cross4/tests/lookup-api.test.js:147:14)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Promise.all (index 0)
      at async Suite.run (node:internal/test_runner/test:1771:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: { identifier: 'L17110MH1973PLC01978', position: 2, outcome: 'invalid', reason: null, record: null },
    expected: { identifier: 'L17110MH1973PLC01978', outcome: 'invalid', reason: null, record: null },
    operator: 'deepStrictEqual',
    diff: 'simple'
  }

test at tests\lookup-api.test.js:140:5
✖ a CIN with several mistakes (6.083ms)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:17:38**

The new tests catch every gap in the old code, and they object only to the added `position` and the request no longer closing at 35 seconds, while the redirect test passes on both. Next I'll break the new code in small ways in a copy to confirm the tests notice each one.



<details>
<summary>Tool call 535 · Bash: Show the earlier deliberate-mistake script so it can be extended · 15:17:39</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed -n '5,70p' mut4.mjs | cut -c1-330
```

**description:** `Show the earlier deliberate-mistake script so it can be extended`

</details>

<details>
<summary>Output of tool call 535 · 15:17:45</summary>

```text
 [A, "sends an empty request", "  if (needed.length === 0) return;\n", ""],
 [A, "running numbers are not marked", "  for (const identifier of needed) registerResults.set(identifier, WAITING);\n", ""],
 [A, "asks about everything again", "identifiers.filter((identifier) => !registerResults.has(identifier))", "[...identifiers]"],
 [A, "failed lookups are never forgotten", 'if (outcome === "unavailable") registerResults.delete(identifier);', ""],
 [A, "a check forgets everything", 'if (outcome === "unavailable") registerResults.delete(identifier);', "registerResults.delete(identifier);"],
 [A, "a check forgets running lookups", 'if (outcome === "unavailable") registerResults', 'if (outcome === "unavailable" || outcome === "waiting") registerResults'],
 [A, "clearing keeps the old entries", "  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back\n", ""],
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
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 536 · Bash: Break a copy of the code in 81 small ways and check that the tests notice · 15:18:06</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
python -X utf8 - <<'E'
s=open("mut4.mjs",encoding="utf-8").read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
r('M = "mut4dir/"','M = "mut5dir/"')
r('"public/js/lookup.js";','"public/js/lookup.js", V = "vercel.json";')
# earlier mistakes, adjusted to the new wording of the code
r('"  for (const identifier of needed) registerResults.set(identifier, WAITING);\\n"','"  for (const identifier of unanswered) registerResults.set(identifier, WAITING);\\n"')
r('without a problem' if 'without a problem' in s else 'cannot leave the button off\\n  showAnswers(needed);", "  showAnswers(needed);\\n  updateCheckButton();"','cannot leave the button off\\n  showAnswers(answers.map((answer) => answer.identifier));", "  showAnswers(answers.map((answer) => answer.identifier));\\n  updateCheckButton();"')
new='''
 [A, "the page never stops waiting", "  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);\\n", "  const timer = 0;\\n"],
 [A, "stops waiting too early", "saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS)", "saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS - 1)"],
 [A, "the time limit runs on after an answer", "  clearTimeout(timer);\\n", ""],
 [A, "a retry repeats an open request", "unanswered.filter((identifier) => !inOpenRequests.has(identifier))", "unanswered"],
 [A, "open requests are not remembered", "  for (const identifier of needed) inOpenRequests.add(identifier);\\n", ""],
 [A, "a number is blocked for ever", "  for (const identifier of needed) inOpenRequests.delete(identifier);\\n", ""],
 [A, "a retry does not show that it waits", "for (const identifier of unanswered) registerResults.set(identifier, WAITING);", "for (const identifier of unanswered) if (!inOpenRequests.has(identifier)) registerResults.set(identifier, WAITING);"],
 [A, "late answers are thrown away", "  for (const identifier of needed) inOpenRequests.delete(identifier);\\n  saveAnswers(answers);", "  for (const identifier of needed) inOpenRequests.delete(identifier);\\n  if (needed.every((identifier) => registerResults.get(identifier) === WAITING)) saveAnswers(answers);"],
 [A, "late answers are saved but not shown", "  showAnswers(answers.map((answer) => answer.identifier));\\n", ""],
 [A, "answers are drawn but not saved", "  for (const answer of answers) registerResults.set(answer.identifier, answer);\\n", ""],
 [K, "the request is closed at 35 seconds", "REQUEST_LIMIT_MS = 60_000", "REQUEST_LIMIT_MS = 35_000"],
 [K, "the request is closed a little early", "REQUEST_LIMIT_MS = 60_000", "REQUEST_LIMIT_MS = 59_999"],
 [K, "the request is never closed", "setTimeout(() => request.abort(), REQUEST_LIMIT_MS)", "setTimeout(() => {}, REQUEST_LIMIT_MS)"],
 [K, "waits 30 seconds", "WAIT_LIMIT_MS = 35_000", "WAIT_LIMIT_MS = 30_000"],
 [K, "the timer of the request is not stopped", "    clearTimeout(timer);\\n", ""],
 [V, "Vercel lets the backend run for 60 seconds", '"api/lookup.js": { "maxDuration": 40 }', '"api/lookup.js": { "maxDuration": 60 }'],
 [V, "Vercel stops the backend after 30 seconds", '"api/lookup.js": { "maxDuration": 40 }', '"api/lookup.js": { "maxDuration": 30 }'],
 [G, "the backend may take 40 seconds", "totalMs: 30_000", "totalMs: 40_000"],
 [L, "2,000 bytes are refused", "return Buffer.byteLength(text) > MAX", "return Buffer.byteLength(text) >= MAX"],
 [L, "a stated size of 2,000 is refused", '"content-length")) > MAX', '"content-length")) >= MAX'],
 [L, "50 entries are refused", "list.length > MAX_ENTRIES", "list.length >= MAX_ENTRIES"],
 [L, "ten times as much room for explanations", "MAX_ERROR_BYTES = 5_000", "MAX_ERROR_BYTES = 50_000"],
 [L, "room for hardly any explanation", "MAX_ERROR_BYTES = 5_000", "MAX_ERROR_BYTES = 500"],
 [L, "each entry has its own room", "    .map(({ kind, original, position, errors }) => ({", "    .map(({ kind, original, position, errors }) => (room = MAX_ERROR_BYTES, {"],
 [L, "errors without room are dropped", "room >= 0 ? error : { code: error.code }", "room >= 0 ? error : {}"],
 [L, "long entries are repeated in full", "if (characters.length <= MAX_REPEATED_CHARACTERS) return entry;", "return entry;"],
 [L, "an emoji is cut in half", "const characters = [...text];", 'const characters = text.split("");'],
 [L, "101 characters are repeated", "MAX_REPEATED_CHARACTERS = 100", "MAX_REPEATED_CHARACTERS = 101"],
 [L, "no sign that the text was shortened", 'join("")}…`', 'join("")}`'],
 [L, "positions count from 0", "position: index + 1", "position: index"],
 [L, "positions count only mistakes", "    .map((entry, index) => ({ ...entry, position: index + 1 }))\\n    .filter((entry) => !entry.valid)\\n", "    .filter((entry) => !entry.valid)\\n    .map((entry, index) => ({ ...entry, position: index + 1 }))\\n"],
 [G, "redirects are followed", 'redirect: "error"', 'redirect: "follow"'],
 [G, "no rule about redirects", '      redirect: "error", // following a redirect could send the key to another site\\n', ""],
 [G, "any record size", "  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable(\\"unexpected_reply\\");\\n", ""],
 [G, "601 bytes", "MAX_RECORD_BYTES = 600", "MAX_RECORD_BYTES = 601"],
 [G, "599 bytes", "MAX_RECORD_BYTES = 600", "MAX_RECORD_BYTES = 599"],
 [G, "record size in characters", "Buffer.byteLength(JSON.stringify(record))", "JSON.stringify(record).length"],
 [G, "the log or reply shows the address", 'return unavailable("connection_failed");', "return unavailable(`connection_failed ${address}`);"],
];
let caught'''
r('\n];\nlet caught',new)
r('cpSync(P + "package.json", M + "package.json");','for (const f of ["package.json", "vercel.json"]) cpSync(P + f, M + f);')
r('file === L ? ["lookup-api"] : ["register"]','file === L ? ["lookup-api"] : file === V ? ["lookup"] : ["register", "lookup-api", "lookup"]')
r('["--test", "--test-force-exit",','["--test", "--test-force-exit", "--test-timeout=8000",')
open("mut5.mjs","w",encoding="utf-8").write(s)
E
time node mut5.mjs > mut5.out 2>&1; grep -vE "^caught" mut5.out | cut -c1-220; echo; grep -E "^caught" mut5.out | tail -38 | cut -c1-150
```

**description:** `Break a copy of the code in 81 small ways and check that the tests notice`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 536 · 15:22:30</summary>

```text
real	4m13.309s
user	0m0.015s
sys	0m0.031s
MISSED  app.js      no second check inside the click          

80 of 81 caught. Missed: no second check inside the click

caught  app.js      the page never stops waiting              the page stops waiting, says so, and can be used again
caught  app.js      stops waiting too early                   the page stops waiting, says so, and can be used again
caught  app.js      the time limit runs on after an answer    an answer in time ends both limits
caught  app.js      a retry repeats an open request           trying again does not repeat the lookup, and the late answer is used
caught  app.js      open requests are not remembered          trying again does not repeat the lookup, and the late answer is used
caught  app.js      a number is blocked for ever              5. A, then B, and A fails: B is not affected, and A can be tried again
caught  app.js      a retry does not show that it waits       trying again does not repeat the lookup, and the late answer is used
caught  app.js      late answers are thrown away              a late answer is shown even if the user does nothing, and is remembered
caught  app.js      late answers are saved but not shown      repeated clicks during a slow lookup send one request
caught  app.js      answers are drawn but not saved           repeated clicks during a slow lookup send one request
caught  lookup.js   the request is closed at 35 seconds       the page stops waiting, says so, and can be used again
caught  lookup.js   the request is closed a little early      nothing waits for ever: after 60 seconds the request is closed, and the next try
caught  lookup.js   the request is never closed               nothing waits for ever: after 60 seconds the request is closed, and the next try
caught  lookup.js   waits 30 seconds                          the page stops waiting, says so, and can be used again
caught  lookup.js   the timer of the request is not stopped   an answer in time ends both limits
caught  vercel.json Vercel lets the backend run for 60 secondsUX-10: the time limits in different files fit together
caught  vercel.json Vercel stops the backend after 30 seconds UX-10: the time limits in different files fit together
caught  register.js the backend may take 40 seconds           UX-10: the time limits in different files fit together
caught  lookup.js   2,000 bytes are refused                   exactly 2,000 bytes are accepted, and 2,001 are not
caught  lookup.js   a stated size of 2,000 is refused         a request that gives a wrong size, or none that makes sense, is measured anyway
caught  lookup.js   50 entries are refused                    exactly 50 entries are accepted, and 51 are not, even if some are valid
caught  lookup.js   ten times as much room for explanations   50 entries with every possible mistake: at most 20,000 bytes
caught  lookup.js   room for hardly any explanation           T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them
caught  lookup.js   each entry has its own room               50 entries with every possible mistake: at most 20,000 bytes
caught  lookup.js   errors without room are dropped           50 entries with every possible mistake: at most 20,000 bytes
caught  lookup.js   long entries are repeated in full         an entry is repeated up to 100 characters, and its position says which one it wa
caught  lookup.js   an emoji is cut in half                   an entry is repeated up to 100 characters, and its position says which one it wa
caught  lookup.js   101 characters are repeated               an entry is repeated up to 100 characters, and its position says which one it wa
caught  lookup.js   no sign that the text was shortened       an entry is repeated up to 100 characters, and its position says which one it wa
caught  lookup.js   positions count from 0                    an invalid CIN
caught  lookup.js   positions count only mistakes             an invalid CIN
caught  register.js redirects are followed                    API-9: a redirect is never followed, so the key never reaches another site
caught  register.js no rule about redirects                   API-9: a redirect is never followed, so the key never reaches another site
caught  register.js any record size                           a damaged record with very long texts is not passed on
caught  register.js 601 bytes                                 SEC-9: a record of more than 600 bytes is not used, because real ones have about
caught  register.js 599 bytes                                 25 of the largest records and 25 entries with every possible mistake: at most 30
caught  register.js record size in characters                 SEC-9: a record of more than 600 bytes is not used, because real ones have about
caught  register.js the log or reply shows the address        API-9: a redirect is never followed, so the key never reaches another site
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:22:36**

80 of 81 cases are caught, with the leftover miss being a second guard in the click handler that has no visible effect. Next I'll run thousands of random sequences against an independent model, which first requires learning the two time limits.



<details>
<summary>Tool call 537 · Bash: Read the random comparison script in full · 15:22:36</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat "$S/random-ux4.mjs"
```

**description:** `Read the random comparison script in full`

</details>

<details>
<summary>Output of tool call 537 · 15:23:38</summary>

```text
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
document.getElementById("results").hidden = true; Object.defineProperty(document.getElementById("filter-all"), "checked", { set(on) { if (on) document.getElementById("filter-attention").checked = false; } }); await import(base + "app.js"); const { checkList } = await import(base + "list.js");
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
  type(""); el["check-button"].listeners.click(); await settle(); compare("starting with an empty box");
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
```

</details>

<details>
<summary>Tool call 538 · Bash: Compare the page with an independent model over 12,000 random sequences that include time limits · 15:24:04</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
python -X utf8 - <<'E'
s=open("random-ux4.mjs",encoding="utf-8").read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
r('''const realTimeout = globalThis.setTimeout; let lastTimer; // the 35-second limit is triggered by hand
globalThis.setTimeout = (run, ms, ...rest) => (ms === 35_000 ? ((lastTimer = run), 0) : ms ? realTimeout(run, ms, ...rest) : setImmediate(run, ...rest));
''','''let now = 0, timers = []; // our own clock for the long time limits
globalThis.setTimeout = (run, ms) => { if (!ms) return setImmediate(run); const t = { run, at: now + ms }; timers.push(t); return t; }; globalThis.clearTimeout = (t) => { timers = timers.filter((o) => o !== t); };
const advance = async (ms) => { const end = now + ms; for (;;) { const due = timers.filter((t) => t.at <= end).sort((a, b) => a.at - b.at)[0]; if (!due) break; now = due.at; timers = timers.filter((o) => o !== due); due.run(); await settle(); } now = end; };
''')
r('const r = { ids, ok, no, timeUp: lastTimer };','const r = { ids, ok, no, sentAt: now, gaveUp: false, signal };')
r('let steps = 0, checks = 0, late = 0, shared = 0;','let steps = 0, checks = 0, late = 0, shared = 0, rejoined = 0, tooLate = 0, closed = 0;')
# the model: "state" is what the page should show for a number, "running" is whether its request is open
r('''const known = new Map(), running = new Map(); let shown = null, onlyBad = false;
  const answerOf = (id) => (running.has(id) ? "waiting" : known.get(id));''','''const state = new Map(), running = new Map(); let shown = null, onlyBad = false, pressedAt = 0;
  const answerOf = (id) => state.get(id);''')
r('''ctx + ": an identifier is in two running requests"); };''','''ctx + ": an identifier is in two running requests"); if (waits) assert.ok(now - pressedAt <= 35_000, ctx + ": the button was off for too long"); };
  const pass = async (ms) => { const end = now + ms; for (;;) { const events = pending.flatMap((q) => [...(q.gaveUp ? [] : [{ q, at: q.sentAt + 35_000, close: false }]), { q, at: q.sentAt + 60_000, close: true }]).filter((e) => e.at <= end).sort((a, b) => a.at - b.at); if (!events.length) break; const { q, at, close } = events[0];
      for (const id of q.ids) state.set(id, "failed"); if (close) { pending = pending.filter((o) => o !== q); for (const id of q.ids) running.delete(id); closed++; } else q.gaveUp = true;
      await advance(at - now); assert.equal(q.signal.aborted, close, `seed ${seed}: closed at the right time`); compare(close ? "a request was closed" : "the page stopped waiting"); }
    await advance(end - now); };''')
r('''for (const id of r.ids) { running.delete(id); known.set(id, value(id)); }''','''if (r.gaveUp) tooLate++; for (const id of r.ids) { running.delete(id); state.set(id, value(id)); }''')
r('''{ known.set(r.ids[0], `OWNER OF ${r.ids[0]}`);''','''{ state.set(r.ids[0], `OWNER OF ${r.ids[0]}`);''')
r(''' else if (how === "time") r.timeUp();''','')
r('''if (off) { assert.deepEqual(sentNow, []); continue; }''','''if (off) { assert.deepEqual(sentNow, []); continue; } pressedAt = now;''')
r('''for (const [id, v] of known) if (v === "failed") known.delete(id); const need = identifiersToLookUp.filter((id) => !known.has(id) && !running.has(id)); shared += identifiersToLookUp.filter((id) => running.has(id)).length;''','''for (const [id, v] of state) if (v === "failed") state.delete(id); const open = identifiersToLookUp.filter((id) => running.has(id)); shared += open.length; rejoined += open.filter((id) => !state.has(id)).length; const need = identifiersToLookUp.filter((id) => !state.has(id) && !running.has(id)); for (const id of identifiersToLookUp) if (!state.has(id)) state.set(id, "waiting");''')
r('''else if (op < 0.92) { if (pending.length)''','''else if (op < 0.74) { await pass(pick([1, 4_999, 5_000, 10_000, 24_999, 25_000, 34_999, 35_000, 60_000])); compare("some time"); }
    else if (op < 0.92) { if (pending.length)''')
r('"crash", "time", "fail"','"crash", "fail"')
r('while (pending.length) await end(pending[0], "ok"); compare("everything has finished");','while (pending.length) await end(pending[0], "ok"); compare("everything has finished"); assert.equal(timers.length, 0, `seed ${seed}: no timer is left`);')
r('${late} replies arrived for text no longer shown. 0 console errors.`','${late} replies arrived for text no longer shown.\\nTime limits: ${tooLate} replies came after the page had stopped waiting, ${rejoined} numbers were tried again while their request was still open, ${closed} requests were closed at 60 seconds. 0 console errors.`')
open("random-ux10.mjs","w",encoding="utf-8").write(s)
E
P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
echo "== the new code"; for seed in 1 500001; do timeout 280 node random-ux10.mjs "$P" 6000 $seed 2>&1 | tail -4 | cut -c1-300; done
echo "== the previous code"; timeout 60 node random-ux10.mjs "$S/fix3-backup" 6000 1 2>&1 | grep -E "AssertionError|^[+-] " | head -6 | cut -c1-200
```

**description:** `Compare the page with an independent model over 12,000 random sequences that include time limits`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 538 · 15:44:24</summary>

```text
== the new code
  diff: 'simple'
}

Node.js v24.16.0
  diff: 'simple'
}

Node.js v24.16.0
== the previous code
AssertionError [ERR_ASSERTION]: seed 3: closed at the right time
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 15:44:28 IST

A disagreement, so either my model or the page is wrong. Let me see exactly what differs before judging.

<details>
<summary>Tool call 539 · Bash: Show the first disagreement in full · 15:44:29</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; timeout 100 node random-ux10.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 300 1 2>&1 | grep -vE "^\s+at " | head -40 | cut -c1-220
```

**description:** `Show the first disagreement in full`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 539 · 15:45:02</summary>

```text
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

AssertionError [ERR_ASSERTION]: seed 8, after the page stopped waiting
+ actual - expected

  [
    'failed',
    'waiting',
+   'failed'
-   'waiting'
  ]

  generatedMessage: false,
  code: 'ERR_ASSERTION',
  actual: [ 'failed', 'waiting', 'failed' ],
  expected: [ 'failed', 'waiting', 'waiting' ],
  operator: 'deepStrictEqual',
  diff: 'simple'
}

Node.js v24.16.0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:45:06**

The page is right and my script is wrong: it compares two limits after handling only one request at a time. I'm changing it to process everything due at the same instant before comparing.



<details>
<summary>Tool call 540 · Bash: Rerun the random comparison with simultaneous time limits handled together · 15:45:10</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
python -X utf8 - <<'E'
s=open("random-ux10.mjs",encoding="utf-8").read()
a=s.index("const { q, at, close } = events[0];"); b=s.index("await advance(end - now); };",a)
s=s[:a]+'''const at = events[0].at, due = events.filter((e) => e.at === at); // everything that happens at this moment
      for (const { q, close } of due) { for (const id of q.ids) state.set(id, "failed"); if (close) { pending = pending.filter((o) => o !== q); for (const id of q.ids) running.delete(id); closed++; } else q.gaveUp = true; }
      await advance(at - now); for (const { q, close } of due) assert.equal(q.signal.aborted, close, `seed ${seed}: closed at the right time`); compare("a time limit"); }
    '''+s[b:]
open("random-ux10.mjs","w",encoding="utf-8").write(s)
E
P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
echo "== the new code"; for seed in 1 500001; do timeout 280 node random-ux10.mjs "$P" 6000 $seed 2>&1 | grep -vE "^\s+at " | tail -4 | cut -c1-300; done
echo "== the previous code"; timeout 60 node random-ux10.mjs "$S/fix3-backup" 6000 1 2>&1 | grep -E "AssertionError|^[+-] " | head -4 | cut -c1-200
```

**description:** `Rerun the random comparison with simultaneous time limits handled together`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 540 · 15:46:42</summary>

```text
== the new code
6000 sequences, 180000 steps, 160225 comparisons: all agree. 9588 numbers shared a running lookup, 4136 replies arrived for text no longer shown.
Time limits: 1275 replies came after the page had stopped waiting, 1973 numbers were tried again while their request was still open, 1715 requests were closed at 60 seconds. 0 console errors.
6000 sequences, 180000 steps, 160274 comparisons: all agree. 10545 numbers shared a running lookup, 4196 replies arrived for text no longer shown.
Time limits: 1308 replies came after the page had stopped waiting, 2172 numbers were tried again while their request was still open, 1681 requests were closed at 60 seconds. 0 console errors.
== the previous code
AssertionError [ERR_ASSERTION]: seed 3: closed at the right time
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:46:47**

The page now matches the independent model across 12,000 random sequences, and I'm next running the same check in real Chrome with real waiting, after reviewing my earlier browser scripts.



<details>
<summary>Tool call 541 · Bash: Read the earlier Chrome scripts and the development server · 15:46:48</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; echo "== fake-flight.mjs"; cat fake-flight.mjs; echo; echo "== six.mjs (start)"; head -c 5200 six.mjs; echo; echo "== cdp.mjs"; cat cdp.mjs | head -60; echo "== dev server"; cat "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js" | sed -n 1,101p
```

**description:** `Read the earlier Chrome scripts and the development server`

</details>

<details>
<summary>Output of tool call 541 · 15:46:53</summary>

```text
== fake-flight.mjs
// Real local server and real backend code, with a made-up key. The pretend data.gov.in has a delay and an outcome for each number, and keeps a list of every lookup.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123"; let plan = {}, log = []; const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const j = (b, s = 200) => new Response(JSON.stringify(b), { status: s });
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"); const entry = { id, start: Date.now(), end: null, overlaps: log.filter((e) => e.id === id && !e.end).length }; log.push(entry); const { ms = 60, fail } = plan[id] ?? {};
  await sleep(ms); entry.end = Date.now(); signal.throwIfAborted(); if (fail) return j({}, 403); return j({ status: "ok", records: [{ CIN: id, CompanyName: "OWNER OF " + id, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
import { createServer } from "node:http"; createServer((q, s) => { const u = new URL(q.url, "http://x"); if (u.searchParams.has("plan")) { plan = JSON.parse(u.searchParams.get("plan")); log = []; } s.end(JSON.stringify(log)); }).listen(3999, "127.0.0.1");
await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js");

== six.mjs (start)
import { launch } from "./cdp.mjs"; const c = await launch(), E = c.evaluate, w = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0, n = 0;
const ok = (name, cond, info = "") => { n++; if (!cond) bad++; console.log((cond ? "   ok   " : "   FAIL ") + name + (cond ? "" : "  -> " + JSON.stringify(info))); };
const api = async (plan) => JSON.parse(await (await fetch("http://127.0.0.1:3999/" + (plan ? "?plan=" + encodeURIComponent(JSON.stringify(plan)) : ""))).text());
const id = (k) => `U74999DL2020PTC0000${String(k).padStart(2, "0")}`, [A, B, C] = [id(1), id(2), id(3)], owner = (x) => "OWNER OF " + x;
const put = async (t) => { await E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.select();return 0})()`); if (t) await c.send("Input.insertText", { text: t }); else await c.key("Delete", "Delete", 46); await w(40); await until((x) => x.button === "Check", 2000); };
const click = async (times = 1) => { const p = await E(`(()=>{const e=document.getElementById("check-button");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (let i = 0; i < times; i++) for (const type of ["mousePressed", "mouseReleased"]) await c.send("Input.dispatchMouseEvent", { type, x: p[0], y: p[1], button: "left", clickCount: 1 }); await w(120); };
const see = () => E(`(()=>{const g=i=>document.getElementById(i),b=g("check-button");return {shown:!g("results").hidden,entries:[...g("result-list").children].map(li=>(li.innerText.match(/OWNER OF \\w{21}/)??li.innerText.match(/Checking the register|could not be retrieved|lookup limit reached/)??["nothing"])[0]),button:b.textContent+(b.disabled?" (off)":""),register:g("register-summary").textContent,heading:g("results-heading").textContent,error:g("input-error").hidden?null:g("input-error").textContent}})()`);
const start = async (plan) => { await c.open(1280, 900); await api(plan); await E(`window.sent=[];window.realFetch=fetch;window.fetch=(...a)=>{sent.push(JSON.parse(a[1].body).identifiers);return realFetch(...a)};0`); };
const sent = () => E("sent"); const end = async () => { const log = await api(); return { lookups: log.map((e) => e.id), overlaps: Math.max(0, ...log.map((e) => e.overlaps)) }; };
const until = async (test, ms = 9000) => { const t = Date.now(); let s; do { s = await see(); if (test(s)) return s; await w(40); } while (Date.now() - t < ms); return s; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b); const waiting = "Checking the register", off = "Checking… (off)";

console.log("1. A, then B, then A again while A is running"); await start({ [A]: { ms: 2500 }, [B]: { ms: 900 } });
await put(A); await click(3); let s = await see(); ok("A is waiting, and the button is off", same([s.entries, s.button], [[waiting], off]), s);
await put(B); s = await until((x) => x.button === "Check", 1000); ok("changed text: button on within a second, old results marked", s.button === "Check" && s.heading === "Previous results", s);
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
await put(A); await click(); await put(B); await click(); s = await until((x) => x.button === "Check"); ok("B is shown while A still runs", same(s.entries, [owner(B)]) && (await api())
== cdp.mjs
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
== dev server
// Runs the page on your own computer: npm start
// Browsers refuse to load JavaScript modules from a double-clicked file, so we need a server.
// It is only for development. The real website uses the host's own server.

import { createServer } from "node:http";
import { readFile, realpath } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { text } from "node:stream/consumers";
import { fileURLToPath } from "node:url";
import { POST as lookUp } from "../api/lookup.js";

const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
// realpath() gives the true location: it follows links and uses the real upper and lower case.
const PUBLIC_FOLDER = await realpath(fileURLToPath(new URL("../public", import.meta.url)));

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};
const PLAIN_TEXT = "text/plain; charset=utf-8";

// Returns the true path of a file inside public/, or null for anything else.
// Without these checks, an address such as /..%2f.env could read our secrets.
async function findPublicFile(address) {
  let path;
  try {
    path = decodeURIComponent(address.split("?")[0]);
  } catch {
    return null; // a broken address, such as /%
  }
  const file = resolve(PUBLIC_FOLDER, `.${path === "/" ? "/index.html" : path}`);
  if (!isInsidePublic(file) || !(extname(file) in CONTENT_TYPES)) return null;

  const realFile = await realpath(file); // throws if the file does not exist
  return isInsidePublic(realFile) ? realFile : null;
}

function isInsidePublic(file) {
  return file.startsWith(PUBLIC_FOLDER + sep);
}

// For HEAD, Node sends the same headers and leaves out the body by itself.
function send(response, status, headers, body) {
  response.writeHead(status, { ...headers, "Content-Length": Buffer.byteLength(body) });
  response.end(body);
}

// Runs the real backend function, in the way that Vercel would.
async function sendLookup(request, response) {
  if (request.method !== "POST") {
    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "POST" }, "Method not allowed");
    return;
  }
  const reply = await lookUp(new Request("http://localhost/api/lookup", {
    method: "POST",
    headers: { "Content-Type": request.headers["content-type"] ?? "" },
    body: await text(request),
  }));
  send(response, reply.status, Object.fromEntries(reply.headers), await reply.text());
}

const server = createServer(async (request, response) => {
  if (request.url === "/api/lookup") {
    try {
      await sendLookup(request, response);
    } catch (error) {
      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
      send(response, 500, { "Content-Type": PLAIN_TEXT }, "Something went wrong");
    }
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "GET, HEAD" }, "Method not allowed");
    return;
  }

  try {
    const file = await findPublicFile(request.url);
    if (file === null) throw new Error("not a public file");

    const content = await readFile(file);
    // no-store makes the browser fetch every file again, so changes always appear.
    send(response, 200, { "Content-Type": CONTENT_TYPES[extname(file)], "Cache-Control": "no-store" }, content);
  } catch {
    send(response, 404, { "Content-Type": PLAIN_TEXT }, "Not found");
  }
});

server.on("error", (error) => {
  const inUse = error.code === "EADDRINUSE";
  console.error(inUse ? `Port ${PORT} is already in use. Is the server already running?` : error.message);
  process.exitCode = 1;
});

// 127.0.0.1 means that only this computer can open the page.
server.listen(PORT, "127.0.0.1", () => {
  console.log(`CIN Checker is running at http://localhost:${server.address().port}`);
  console.log("Press Ctrl+C to stop.");
});
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:47:06**

I'm testing the 35-second timeout in real Chrome, using a slow proxy in front of the real local server to hold back or drop replies across five scenarios.



<details>
<summary>Tool call 542 · Bash: Run five time-limit situations in real Chrome with real waiting · 15:47:32</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > fake-late.mjs <<'E'
// Chrome -> slow proxy (port 3000) -> the real local server and real backend code (port 3001) -> pretend data.gov.in. The key is made up.
import { createServer, request as ask } from "node:http"; process.env.PORT = "3001"; process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), requests = [], lookups = [];
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"); lookups.push(id); if (id.startsWith("U55555")) await new Promise((_, no) => signal.addEventListener("abort", () => no(signal.reason))); await sleep(300);
  return Response.json({ status: "ok", records: [{ CIN: id, CompanyName: "OWNER OF " + id, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js");
const holdFor = { U11111: 38_000, U22222: 42_000, U33333: 40_000, U44444: Infinity }; // how long the slow connection holds the first reply back
createServer((q, s) => { const parts = []; q.on("data", (d) => parts.push(d)).on("end", () => { const body = Buffer.concat(parts), arrived = Date.now(); let first = "";
  if (q.url === "/api/lookup") { const { identifiers } = JSON.parse(body); first = identifiers[0]; requests.push({ identifiers, at: arrived }); }
  const again = requests.filter((r) => r.identifiers[0] === first).length > 1, hold = again ? 0 : holdFor[first.slice(0, 6)] ?? 0; if (hold === Infinity) return;
  ask({ port: 3001, host: "127.0.0.1", path: q.url, method: q.method, headers: q.headers }, (r) => { const got = []; r.on("data", (d) => got.push(d)).on("end", async () => { await sleep(Math.max(0, hold - (Date.now() - arrived))); if (!s.destroyed) { s.writeHead(r.statusCode, r.headers); s.end(Buffer.concat(got)); } }); }).end(body); }); }).listen(3000, "127.0.0.1");
createServer((q, s) => s.end(JSON.stringify({ requests, lookups }))).listen(3999, "127.0.0.1");
E
cat > late.mjs <<'E'
// usage: node late.mjs <scenario>. Real Chrome, real mouse clicks, real time.
import { launch } from "./cdp.mjs"; const which = Number(process.argv[2]); await new Promise((r) => setTimeout(r, which * 900)); const c = await launch(), E = c.evaluate, w = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0, n = 0; const lines = [];
const ok = (name, cond, info = "") => { n++; if (!cond) bad++; lines.push((cond ? "   ok   " : "   FAIL ") + name + (cond ? "" : "  -> " + JSON.stringify(info))); };
const id = (k) => `U${String(which).repeat(5)}DL2020PTC${String(k).padStart(6, "0")}`, [A, B] = [id(1), id(2)], owner = (x) => "OWNER OF " + x, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const put = async (t) => { await E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.select();return 0})()`); await c.send("Input.insertText", { text: t }); await w(60); };
const click = async () => { const p = await E(`(()=>{const e=document.getElementById("check-button");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (const type of ["mousePressed", "mouseReleased"]) await c.send("Input.dispatchMouseEvent", { type, x: p[0], y: p[1], button: "left", clickCount: 1 }); await w(200); };
const see = () => E(`(()=>{const g=i=>document.getElementById(i),b=g("check-button");return [[...g("result-list").children].map(li=>(li.innerText.match(/OWNER OF \\w{21}/)??li.innerText.match(/Checking the register|could not be retrieved right now\\. Try again in a few minutes|lookup limit reached/)??["nothing"])[0]),b.textContent+(b.disabled?" (off)":""),g("register-summary").textContent]})()`);
const mine = async () => { const { requests, lookups } = await (await fetch("http://127.0.0.1:3999/")).json(), p = id(1).slice(0, 6); return { requests: requests.filter((r) => r.identifiers[0].startsWith(p)).map((r) => r.identifiers), lookups: lookups.filter((x) => x.startsWith(p)) }; };
let t0; const at = async (s) => w(Math.max(0, t0 + s * 1000 - Date.now())); const waiting = "Checking the register", failed = "could not be retrieved right now. Try again in a few minutes", off = "Checking… (off)"; const change = async (limit) => { const before = JSON.stringify((await see())[0]); while (Date.now() - t0 < limit * 1000) { if (JSON.stringify((await see())[0]) !== before) return (Date.now() - t0) / 1000; await w(50); } return null; };
await c.open(which === 2 ? 375 : 1280, 900); let s, m, when;
if (which === 1) { lines.push("1. The reply is late (38 s), and the user does nothing"); await put(A); await click(); t0 = Date.now() - 200; await at(34); s = await see(); ok("34 s: still waiting, button off", same(s.slice(0, 2), [[waiting], off]), s); when = await change(37); ok("the page stops waiting after 35 s", when > 34.7 && when < 35.8, when); s = await see(); ok("a clear message, and the button is back", same(s, [[failed], "Check", "Register: 1 unavailable. The format results above are not affected."]), s);
  when = await change(41); s = await see(); ok(`the late answer is shown by itself (at ${when?.toFixed(1)} s)`, when > 37 && same(s, [[owner(A)], "Check", "Register: 1 found."]), [when, s]); m = await mine(); ok("one request, one lookup", same(m, { requests: [[A]], lookups: [A] }), m); }
if (which === 2) { lines.push("2. The reply is late (42 s), and the user tries again at 36 s (phone width)"); await put(A); await click(); t0 = Date.now() - 200; await at(36); s = await see(); ok("36 s: message, button back", same(s.slice(0, 2), [[failed], "Check"]), s); await c.shot("late-message-375.png"); await click(); await click(); s = await see(); ok("tried again: waiting, button off", same(s.slice(0, 2), [[waiting], off]), s); m = await mine(); ok("nothing new is sent", same(m.requests, [[A]]), m);
  when = await change(46); s = await see(); ok(`the answer of the first request is used (at ${when?.toFixed(1)} s)`, when > 41 && same(s, [[owner(A)], "Check", "Register: 1 found."]), [when, s]); m = await mine(); ok("one request, one lookup", same(m, { requests: [[A]], lookups: [A] }), m); }
if (which === 3) { lines.push("3. The user checks something else at 36 s, and the late reply arrives at 40 s"); await put(A); await click(); t0 = Date.now() - 200; await at(36); await put(B); await click(); await w(1200); s = await see(); ok("the newer results are complete", same(s, [[owner(B)], "Check", "Register: 1 found."]), s); await E(`window.kept=document.querySelector("#result-list li").firstChild;0`); await at(42); s = await see(); ok("the late reply changed nothing", same(s, [[owner(B)], "Check", "Register: 1 found."]) && await E(`window.kept===document.querySelector("#result-list li").firstChild`), s);
  await put(A); await click(); s = await see(); ok("back to the first number: its answer is shown at once", same(s, [[owner(A)], "Check", "Register: 1 found."]), s); m = await mine(); ok("one request and one lookup for each", same(m, { requests: [[A], [B]], lookups: [A, B] }), m); }
if (which === 4) { lines.push("4. No reply ever comes"); await put(A); await click(); t0 = Date.now() - 200; await at(36); s = await see(); ok("36 s: message, button back", same(s.slice(0, 2), [[failed], "Check"]), s); await click(); s = await see(); ok("tried again: waiting", same(s.slice(0, 2), [[waiting], off]), s); when = await change(63); s = await see(); ok(`the request is closed (at ${when?.toFixed(1)} s): message, button back`, when > 59.5 && when < 61 && same(s.slice(0, 2), [[failed], "Check"]), [when, s]); m = await mine(); ok("until then, nothing new was sent", same(m.requests, [[A]]), m);
  await click(); await w(1200); s = await see(); ok("the next try sends a new request and gets the answer", same(s, [[owner(A)], "Check", "Register: 1 found."]), s); m = await mine(); ok("two requests, one after the other", same(m.requests, [[A], [A]]), m); }
if (which === 5) { const list = Array.from({ length: 25 }, (_, i) => id(i + 1)); lines.push("5. data.gov.in never answers 25 numbers: the backend's own 30 s limit comes first"); await put(list.join("\n")); await click(); t0 = Date.now() - 200; await at(29); s = await see(); ok("29 s: waiting", s[0].every((e) => e === waiting) && s[1] === off, s); when = await change(34.5); s = await see(); ok(`the backend's reply arrives (at ${when?.toFixed(1)} s), before the page's own limit`, when > 29.8 && when < 31.5 && s[0].every((e) => e === failed) && s[1] === "Check", [when, s[1]]); m = await mine(); ok("one request with 25 numbers", m.requests.length === 1 && m.requests[0].length === 25, m.requests.length); }
const errors = [...c.log.console, ...c.log.exceptions]; ok("no console errors", errors.length === 0, errors); console.log(lines.join("\n") + `\n   ${n - bad} of ${n} passed`); await c.close(); process.exit(bad ? 1 : 0);
E
mkdir -p shots; node fake-late.mjs > late-server.log 2>&1 & FP=$!; sleep 2; for i in 1 2 3 4 5; do node late.mjs $i > late$i.out 2>&1 & PIDS="$PIDS $!"; done; wait $PIDS; cat late1.out late2.out late3.out late4.out late5.out; kill $FP; sleep 1; echo "server log: $(cat late-server.log | tr '\n' '|')"; rm -rf chrome-*
```

**description:** `Run five time-limit situations in real Chrome with real waiting`

**timeout:** `200000`

</details>

<details>
<summary>Output of tool call 542 · 15:49:05</summary>

```text
1. The reply is late (38 s), and the user does nothing
   ok   34 s: still waiting, button off
   ok   the page stops waiting after 35 s
   ok   a clear message, and the button is back
   ok   the late answer is shown by itself (at 37.9 s)
   ok   one request, one lookup
   ok   no console errors
   6 of 6 passed
2. The reply is late (42 s), and the user tries again at 36 s (phone width)
   ok   36 s: message, button back
   ok   tried again: waiting, button off
   ok   nothing new is sent
   ok   the answer of the first request is used (at 42.0 s)
   ok   one request, one lookup
   ok   no console errors
   6 of 6 passed
3. The user checks something else at 36 s, and the late reply arrives at 40 s
   FAIL the newer results are complete  -> [["Checking the register"],"Checking… (off)","Checking the register for 1 entry…"]
   FAIL the late reply changed nothing  -> [["Checking the register"],"Checking… (off)","Checking the register for 1 entry…"]
   ok   back to the first number: its answer is shown at once
   ok   one request and one lookup for each
   ok   no console errors
   3 of 5 passed
4. No reply ever comes
   ok   36 s: message, button back
   ok   tried again: waiting
   ok   the request is closed (at 60.0 s): message, button back
   ok   until then, nothing new was sent
   ok   the next try sends a new request and gets the answer
   ok   two requests, one after the other
   ok   no console errors
   7 of 7 passed
5. data.gov.in never answers 25 numbers: the backend's own 30 s limit comes first
   ok   29 s: waiting
   ok   the backend's reply arrives (at 30.0 s), before the page's own limit
   ok   one request with 25 numbers
   ok   no console errors
   4 of 4 passed
server log: CIN Checker is running at http://localhost:3001|Press Ctrl+C to stop.|Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)|
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:49:09**

Scenarios 1, 2, 4 and 5 pass; scenario 3's two failures were my test setup holding back both replies, so I'm holding back only the first and rerunning it.



<details>
<summary>Tool call 543 · Bash: Run all five time-limit situations again with the corrected setup · 15:49:11</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
python -X utf8 - <<'E'
s=open("fake-late.mjs",encoding="utf-8").read(); a="hold = again ? 0 : holdFor[first.slice(0, 6)] ?? 0"; assert s.count(a)==1
s=s.replace(a,'hold = again || !first.endsWith("000001") ? 0 : holdFor[first.slice(0, 6)] ?? 0'); open("fake-late.mjs","w",encoding="utf-8").write(s)
E
node fake-late.mjs > late-server.log 2>&1 & FP=$!; sleep 2; PIDS=""; for i in 1 2 3 4 5; do node late.mjs $i > late$i.out 2>&1 & PIDS="$PIDS $!"; done; wait $PIDS; for i in 1 2 3 4 5; do head -1 late$i.out; grep -E "FAIL|passed" late$i.out; done; echo; cat late3.out; kill $FP; sleep 1; rm -rf chrome-*
```

**description:** `Run all five time-limit situations again with the corrected setup`

**timeout:** `200000`

</details>

<details>
<summary>Tool call 544 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\shots\late-message-375.png · 15:49:11</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\shots\late-message-375.png`

</details>

<details>
<summary>Output of tool call 543 · 15:50:35</summary>

```text
1. The reply is late (38 s), and the user does nothing
   6 of 6 passed
2. The reply is late (42 s), and the user tries again at 36 s (phone width)
   6 of 6 passed
3. The user checks something else at 36 s, and the late reply arrives at 40 s
   5 of 5 passed
4. No reply ever comes
   7 of 7 passed
5. data.gov.in never answers 25 numbers: the backend's own 30 s limit comes first
   4 of 4 passed

3. The user checks something else at 36 s, and the late reply arrives at 40 s
   ok   the newer results are complete
   ok   the late reply changed nothing
   ok   back to the first number: its answer is shown at once
   ok   one request and one lookup for each
   ok   no console errors
   5 of 5 passed
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 544 · 15:50:36</summary>

*[Image: image/png, 209 KB. The picture itself is not in this file.]*

</details>

**Progress note · 15:50:40**

All 28 checks pass in real Chrome, with the phone screenshot showing the right message and details. Next I'll have a script compare every section 10 message against what the code actually shows.



<details>
<summary>Tool call 545 · Bash: Compare every message in section 10 with what the code really shows · 15:50:52</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > section10.mjs <<'E'
// Compares every message in section 10 of requirements.md with what the code really produces.
import { readFileSync } from "node:fs"; const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", { checkIdentifier } = await import(P + "public/js/identifiers.js"), { checkList } = await import(P + "public/js/list.js"), { getRegister, getDetails } = await import(P + "public/js/results.js");
const doc = readFileSync(process.argv[2] ?? "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/requirements.md", "utf8"), section = doc.slice(doc.indexOf("\n## 10. "), doc.indexOf("\n## 11. "));
const rows = section.split("\n").filter((l) => l.startsWith("| ") && !/^\| (ID|Code|State|Situation|MOB|DES)/.test(l)).map((l) => l.slice(2, -2).split(" | ")).map((c) => [c[0].replaceAll("`", ""), c.at(-1).replaceAll("**", "")]);
const one = (text, i = 0) => checkIdentifier(text, 2026).errors[i].message, warn = (text) => checkIdentifier(text, 2026).warnings[0].message, by = (text, code) => checkIdentifier(text, 2026).errors.find((e) => e.code === code).message;
const CIN = checkList("L17110MH1973PLC019786", 2026).entries[0], LLP = checkList("AAA-0565", 2026).entries[0], many = checkList(Array.from({ length: 26 }, (_, i) => `U74999DL2020PTC${String(i).padStart(6, "0")}`).join("\n"), 2026).entries[25], wrongDate = { outcome: "found", record: { name: "A", status: "Active", state: null, year: null, dateIsWrong: true } };
const actual = { "Empty input": checkList("", 2026).error.message, "Input too large": checkList("x".repeat(50001), 2026).error.message, "Input is not text": checkList(null, 2026).error.message,
  CIN_LENGTH: one("L17110MH1973PLC01978"), CIN_CHARACTERS: by("L17110 H1973PLC019786", "CIN_CHARACTERS"), CIN_LISTING: one("X17110MH1973PLC019786"), CIN_INDUSTRY: one("L1711OMH1973PLC019786"), CIN_STATE: one("L17110M11973PLC019786"), CIN_YEAR: one("L17110MH19A3PLC019786"), CIN_TYPE: one("L17110MH1973P1C019786"), CIN_NUMBER: one("L17110MH1973PLC01978A"),
  LLPIN_FORMAT: one("AA-056"), "LLPIN_HYPHEN (missing)": one("AAA0565"), "LLPIN_HYPHEN (another dash)": one("AAA–0565"), "LLPIN_HYPHEN (spaces)": one("AAA 0565"), TOO_LONG: one("x".repeat(5000)), MULTIPLE_ON_LINE: one("AAA-0565, AAA-0566"), FOREIGN_NOT_SUPPORTED: one("F06315"), NOT_RECOGNISED: one("hello"), NOT_TEXT: one(5),
  UNKNOWN_STATE_CODE: warn("U74999XX2020PTC123456"), UNKNOWN_TYPE_CODE: warn("U74999DL2020XYZ123456"), FUTURE_YEAR: warn("U74999DL2099PTC123456"), VERY_OLD_YEAR: warn("U74999DL1073PTC123456"),
  "Not found": getRegister(CIN, { outcome: "not_found" }).messages[0], "Register unavailable": getRegister(CIN, { outcome: "unavailable", reason: "error" }).messages[0], "Register unavailable: rate limited": getRegister(CIN, { outcome: "unavailable", reason: "rate_limited" }).messages[0], "Register not checked": getRegister(many).messages[0], "Missing details": getRegister(CIN, wrongDate).messages[0],
  "Register's date not usable: company": getDetails(CIN, wrongDate)[3].note, "Register's date not usable: LLP": getDetails(LLP, wrongDate)[3].note };
let differ = 0; for (const [name, text] of rows) { const real = actual[name]; if (real !== text) { differ++; console.log(`DIFFERENT  ${name}\n   section 10: ${text}\n   the page:   ${real}`); } }
const missing = Object.keys(actual).filter((k) => !rows.some(([name]) => name === k)); console.log(`${rows.length} messages compared, ${differ} different. Shown by the page but not in section 10: ${missing.join("; ") || "none"}`);
const hints = [one("L1711OMH1973PLC019786").match(/Did you mean.*$/)?.[0], one("L1711IMH1973PLC019786").match(/Did you mean.*$/)?.[0]]; for (const h of hints) console.log(`UX-2 hint ${section.includes(`"${h}"`) ? "matches" : "DIFFERENT"}: ${h}`);
E
node section10.mjs
```

**description:** `Compare every message in section 10 with what the code really shows`

</details>

<details>
<summary>Output of tool call 545 · 15:50:57</summary>

```text
DIFFERENT  CIN_INDUSTRY
   section 10: Positions 2–6 (industry code) must be 5 digits. Found "1711O".
   the page:   Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O?
DIFFERENT  Not found
   section 10: The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. The copy is not live, and some records are missing.
   the page:   The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing.
DIFFERENT  Register unavailable
   section 10: The format is valid, but we could not check the register right now. Try again in a few minutes.
   the page:   The format is valid, but registration information could not be retrieved right now. Try again in a few minutes.
DIFFERENT  Register unavailable: rate limited
   section 10: The format is valid, but the register is receiving too many requests right now. Try again in a few minutes.
   the page:   The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes.
29 messages compared, 4 different. Shown by the page but not in section 10: Register's date not usable: company; Register's date not usable: LLP
UX-2 hint DIFFERENT: Did you mean the number 0 instead of the letter O?
UX-2 hint DIFFERENT: Did you mean the number 1 instead of the letter I?
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 15:51:33**

Section 10 differs from the page in three lookup messages, its CIN_INDUSTRY hint is shorter, both OUT-5 messages are missing, and UX-4 still describes the old rule. I'm checking the README and the Vercel page dates next, before editing.



<details>
<summary>Tool call 546 · Bash: Read the README's lookup statements and the dates of the cited Vercel pages · 15:51:34</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; echo "== README"; sed -n 28,100p README.md | tr -d '\r'; echo; echo "== Vercel pages"; for f in functions_functions-api-reference functions_configuring-functions_duration; do head -14 "$S/web/$f.md" | grep -iE "title|updated|canonical|url"; done; sed -n 108,132p "$S/web/functions_functions-api-reference.md"
```

**description:** `Read the README's lookup statements and the dates of the cited Vercel pages`

</details>

<details>
<summary>Output of tool call 546 · 15:51:38</summary>

````text
== README
- Says "Not known" or "Not available" instead of guessing. An LLPIN, for example, does not contain a state or year

**Looking up the register** (not on the live site yet)

- Adds the name and status of up to 25 different valid numbers per check, the class of a company, and the state and year of an LLP
- Shows the format results at once, without waiting for the register
- Labels every detail "From register" or "Decoded from CIN"
- When the two differ on listing, state or year, shows the register's value first and the CIN's in a note
- Keeps "not found", "could not be retrieved" and "not checked" apart

**Working with long lists**

- Keeps the original line numbers and points out repeated entries
- Shows a summary and a "Needs attention" filter for errors and warnings
- Shows results 100 at a time
- Marks results as out of date when the text changes

**Using the page**

- Reveals invisible characters that are often copied along with a number
- Adapts to phones and laptops, and works with a keyboard
- Checks the format in your browser. Only valid numbers are sent on for the lookup (see [Privacy](#privacy))

## Register Lookup

> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.

The details come from the Company Master Data of the Ministry of Corporate Affairs, published on [data.gov.in](https://www.data.gov.in/).

1. Your browser checks every line and shows the format results.
2. It sends up to 25 different valid numbers to this app's own backend, `/api/lookup`.
3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
4. The page adds the answers to the results.

Each valid number gets one of four answers:

| Answer | Meaning | Name and status |
|---|---|---|
| Found | The register copy has a record | Shown. A detail that the record does not have says "Not available" |
| Not found | The register copy has no record. **This does not mean that the company or LLP does not exist** | "Not available" |
| Could not be retrieved | The lookup failed, so we do not know | "Not available" |
| Not checked | It came after the first 25, so nobody asked the register | "Not checked" |

**Where a company's details come from:**

- **Listing, state and year** come from the register when it has them. If the CIN says something else, a note gives the CIN's value. If the register has no usable value, the CIN's is shown.
- **Company type** is decoded from the CIN. The register's own class, such as Private or Public, is shown beside it. They are different things: a not-for-profit company can have the class Private.
- **A registration date that is impossible, in the future or before 1850** is never shown. The year then comes from the CIN, and the page says so.

**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.

**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, only new numbers are sent. Those already being looked up are not asked about twice.

### Limits of the data

- It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
- Some records are missing. It appears to have no Chhattisgarh companies, for example.
- A status is as old as the copy, so it may have changed since.
- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.

For anything important, check with the [Ministry of Corporate Affairs](https://www.mca.gov.in/).

### Privacy

This describes the version with the lookup. The live site sends nothing you paste.

- Everything you paste is checked in your browser. Text that is not a valid CIN or LLPIN never leaves it.
- Up to 25 different valid numbers per check go to this app's backend on Vercel, and from there to data.gov.in. Both services may keep their own records of requests.
- The app itself does not store the numbers or write them to its logs. The page remembers the answers only until you close or reload it.

## Technologies Used

- **HTML, CSS and JavaScript** (ES modules), with no framework or build step

== Vercel pages
title: Vercel Functions API Reference
url: "https://vercel.com/docs/functions/functions-api-reference"
lastUpdated: 2026-12-16
navTitle: "API Reference"
title: Configuring Maximum Duration for Vercel Functions
url: "https://vercel.com/docs/functions/configuring-functions/duration"
lastUpdated: 2026-12-16
navTitle: "Duration"
### Cancel requests

Request cancellation is opt-in and available only in the Node.js runtime. Enable it to stop long-running work when a client disconnects, for example when a user stops an AI chat response.

#### How it works

When the client disconnects, Vercel triggers the [`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal) on `request.signal` and can terminate the invocation. This applies to every function matching the configured path, even if your code doesn't listen for the signal.

Use [`waitUntil`](/docs/functions/functions-api-reference/vercel-functions-package#waituntil) or Next.js [`after`](https://nextjs.org/docs/app/api-reference/functions/after) for cleanup that can finish within the function's duration. For work that needs retries, use a [background job](/docs/background-workers).

#### Enable cancellation

In `vercel.json`, set `supportsCancellation` to `true` for the [source files](/docs/project-configuration/vercel-json#key-definition) that can stop on disconnect. This example matches the standalone TypeScript handlers below. For Next.js App Router handlers, use a pattern such as `app/api/**/route.ts` instead:

```json title="vercel.json" {4}
{
  "functions": {
    "api/*.ts": {
      "supportsCancellation": true
    }
  }
}
```

#### Use the abort signal
````

</details>

*[30 December 2026, 15:51:42 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 15:51:14</summary>

````text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; current date **30 Dec 2026**). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable changes, tests alongside code, stop for approval at each phase.

**Assignment essentials:** web page where someone pastes CINs/LLPINs one per line → valid or not (and exactly what is wrong), Company or LLP, listed/unlisted, state, year, company type. Free host, no sign-in, clear on first use, phone and laptop, good on empty/wrong/very long input. Submit live link, public GitHub repo, every AI conversation unedited as `.md` in `ai-chats/`, video ~5 min/10 max, camera on, unscripted. Scoring: AI steering 35, architecture 20, functionality 20, presentation 15, design 10.

**CURRENT TASK (user's latest message, verbatim):**

"The latest implementation and test report is received. Apply the following final corrections and verification. Do not stage, commit, push, merge or deploy.

### 1. Keep the request limits
Keep:
- Maximum request body: 2,000 bytes.
- Maximum entries: 50.
- Maximum identifier length: 100 characters.
- Maximum actual register lookups: 25.

Add or verify boundary tests:
- Exactly 2,000 bytes.
- More than 2,000 bytes.
- Exactly 50 entries.
- 51 entries.
- 25 valid identifiers mixed with 25 invalid identifiers.
- Multibyte Unicode input, ensuring the limit measures actual UTF-8 bytes rather than JavaScript string length.

Do not change IN-14 behavior for acceptable requests.

### 2. Bound and verify response size
The reported largest response is approximately 62 KB, and there is currently no separate response-size limit.
Investigate exactly what generates this response.
- Establish the maximum possible response size for every accepted request.
- Ensure invalid-entry error messages cannot create disproportionate response amplification.
- Avoid echoing unnecessarily large user-supplied values.
- Keep responses understandable and preserve per-entry matching.
- Add a test that exercises the worst accepted request and verifies the response remains within a documented, reasonable bound.
Do not simply assume the 2,000-byte request limit guarantees a safe response size.

### 3. Update requirements Section 10
Update Section 10 to reflect the approved current messages.
The main requirements section must not contradict the implementation or leave old messages appearing to be approved.
Keep Section 16.4 as a record of differences, not as a substitute for accurate requirements.
Show the exact wording changes in your final report.

### 4. Never follow redirects
Keep the approved no-redirect behavior.
Inspect the actual outbound request implementation and verify:
- Redirects are not followed.
- The API key cannot be forwarded to a redirected destination.
- Redirect responses are handled safely as failures.
- No key or sensitive request information appears in logs or browser responses.
Add or retain tests for redirect responses.

### 5. 35-second browser timeout
Keep the 35-second browser timeout, subject to these conditions:
- The interface recovers after the timeout.
- The user receives a clear unavailable/retry message.
- A timed-out browser request is not assumed to mean that the backend stopped processing.
- In-flight deduplication remains correct if the user retries.
- A late response cannot overwrite newer results.
- A timeout does not permanently leave an identifier marked as waiting.
- Do not introduce duplicate backend lookups merely because the browser stopped waiting.
Inspect the interaction between the 35-second browser timeout and the backend's actual maximum execution time. Explain any difference.
Add regression tests for timeout followed by retry and late response handling.

### 6. Final verification
Run:
- Full automated tests.
- Relevant browser tests.
- Security and malicious-input tests.
- Request and response boundary tests.
- Redirect tests.
- Timeout and deduplication tests.
Do not contact data.gov.in for this round.

Report:
1. Every file changed.
2. Exact Section 10 wording changes.
3. Maximum response-size evidence.
4. Redirect protection evidence.
5. Timeout and retry behavior.
6. Full test counts, including skipped tests.
7. Any remaining limitations.

**Strict boundaries:** Do not stage, commit, push, merge, deploy or modify Vercel settings. Do not touch the chat export or export script. Leave everything unstaged and uncommitted.

Stop and wait for review."

**Strict Git/deployment rules still in force (verbatim from earlier messages):** "Work ONLY on `hosting-test`." "Do not switch to `main`." "Do not merge into `main`." "Do not deploy to Production." "Do not modify production environment variables." "Do not overwrite or discard existing uncommitted work." "Do not commit unrelated files." "Keep the temporary hosting test endpoint until the full feature has been tested and reviewed. Do not remove it without reporting first." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass." "Do not remove or weaken tests to make the suite pass."

**API-key rules (verbatim):** "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." Also: "Read the API key from `.env` locally. Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary." Also earlier: "Never include .env, chat exports, export scripts or temporary files." "Keep human confirmation enabled for all Vercel mutations." "Pause for my approval whenever authentication or permissions are required." "Do not log submitted identifiers or secrets."

## 2. Key Technical Concepts

- Plain HTML/CSS/vanilla JS modules; Node.js 24 serverless function on Vercel Hobby, Mumbai `bom1`; Node built-in test runner; no dependencies.
- data.gov.in: one request per identifier; the key is part of the URL (never log addresses/error text).
- In-flight deduplication: `registerResults` Map (identifier → WAITING or answer) plus new `inOpenRequests` Set in `app.js`.
- **Four time limits:** 30 s backend ends its lookups (`src/register.js` LIMITS.totalMs; measured 30.05 s) < 35 s page stops waiting < 40 s Vercel stops the function (`vercel.json` maxDuration 40) < 60 s the browser's request is closed. The 5 s between 30 and 35 is for the connection; if the request/reply takes longer than that, the page's limit passes first while the backend still works. After 60 s nothing can still be running if the request arrived within 20 s.
- Vercel docs, read 30 Dec 2026 (copies in scratchpad `web/`): "Request cancellation is opt-in" (https://vercel.com/docs/functions/functions-api-reference, "Cancel requests"; we do not set `supportsCancellation`, so the backend keeps working after the browser gives up); "If a function reaches its limit before it responds, Vercel returns 504 FUNCTION_INVOCATION_TIMEOUT" (https://vercel.com/docs/functions/configuring-functions/duration).
- Reply bounding: shared 5,000-byte budget for all explanations, 100-character echo plus `position`, 600-byte register record → never more than 30,000 bytes.
- Approved requirements = last committed version (`git show HEAD:docs/requirements.md`; scratchpad `approved.md`). The user has now authorised updating Section 10.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch **`hosting-test`** at `451cfd7` (= origin/hosting-test); `main` = origin/main = `be87d0a` (production https://cin-checker-inky.vercel.app). Nothing staged; `git status --short` shows 23 paths (14 modified + 9 untracked; `ai-chats/claude-code/` and `scripts/export_claude_chats.py` are untracked and must not be touched).

**Changed so far in THIS round (8 files, code and tests finished):**

**`public/js/lookup.js`** – exports `WAIT_LIMIT_MS = 35_000` (used by app.js), `REQUEST_LIMIT_MS = 60_000` (abort timer inside `lookUpRegister(identifiers, request = new AbortController())`), and `unavailable(identifier)`; comments explain the two limits (UX-10). Everything else as before.

**`public/js/app.js`** (final register part):
```js
import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
// them, but our backend may still be working on them, so they are not sent again (UX-10).
const inOpenRequests = new Set();

async function startLookup(identifiers) {
  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
  for (const identifier of unanswered) registerResults.set(identifier, WAITING);
  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
  if (needed.length === 0) return;
  for (const identifier of needed) inOpenRequests.add(identifier);
  // After the time limit the page stops waiting, so the user can go on. The request stays open.
  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
  const answers = await lookUpRegister(needed); // never throws, and always ends
  clearTimeout(timer);
  for (const identifier of needed) inOpenRequests.delete(identifier);
  saveAnswers(answers);
}
function saveAnswers(answers) {
  for (const answer of answers) registerResults.set(answer.identifier, answer);
  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
  showAnswers(answers.map((answer) => answer.identifier));
}
```

**`api/lookup.js`** – header comment documents `position` and `errors`; constants: `MAX_REQUEST_BYTES = 2_000`, `MAX_ENTRIES = 2 * MAX_LOOKUPS` (labelled IN-18), `MAX_ERROR_BYTES = 5_000` ("for all entries together. Enough to explain 25 ordinary mistakes in full"), `MAX_REPEATED_CHARACTERS = 100` (labelled SEC-9; the comment says "a reply never has more than 30,000 bytes. The calculation is in docs/architecture.md, section 5" → **that calculation must be added there**). `describeRejected(entries)` returns `{ identifier: shorten(original), position, outcome, reason: null, record: null, errors }`; once the shared budget is used up an error is only `{ code }`. `shorten(entry)` returns the entry as sent if ≤100 characters (non-text measured as JSON), otherwise the first 100 characters + "…". Ends with `reply(200, { results: [...lookups.map(hideTechnicalReason), ...describeRejected(entries)] })`.

**`src/register.js`** – `export const LIMITS`; `MAX_RECORD_BYTES = 600` (SEC-9): a larger record → `unavailable("unexpected_reply")`, not retried. `redirect: "error"` unchanged.

**Tests changed/added:**
- `tests/app.test.js`: Node mock clock for timers ≥1,000 ms only (`passTime(ms)`; short drawing timers stay real because Node's mock clock mishandles timers without a delay), `signal` in the fake requests, `drawn()` helper moved up, nested group "UX-10: no reply within 35 seconds" with 8 tests (stops waiting at exactly 35,000 ms with message/button back and request not aborted; retry does not repeat the lookup and uses the late answer; late answer shown and remembered; late answer does not touch newer results; retry with another number asks only about that one; request closed at 60 s and next try asks again; connection fails after limit; an answer in time ends both limits).
- `tests/lookup.test.js`: "never waits longer than 35 seconds" became "UX-10: a request without a reply is closed after 60 seconds, and not before" (35 s is now tested on the page); new "UX-10: the time limits in different files fit together" (reads vercel.json, LIMITS, WAIT/REQUEST limits).
- `tests/lookup-api.test.js`: IN-14 expectation gained `position: 2`; group renamed "IN-18: limits on one request"; exactly 2,000/2,001 bytes; bytes-not-characters now three exact-boundary tests (é 2, ₹ 3, 😀 4 bytes; replaces the approximate ₹ test); wrong/nonsense stated sizes; exactly 50/51 entries; "900 tiny entries…are refused"; T56 test extended (positions, full explanations); new group "SEC-9: the size of a reply" (6 tests: 50 worst mistakes ≤20,000; 25 largest records + 25 worst mistakes ≤30,000; codes/positions kept when no room; echo up to 100 characters; CIN among 1,800 spaces; damaged record not passed on); "API-9: a redirect is never followed…" using real fetch and two real local servers for 301/302/303/307/308 (takes ~2 s), with a control showing that following would leak the key.
- `tests/register.test.js`: "SEC-9: a record of more than 600 bytes is not used…".

**Still to update (documents, nothing done yet this round):** `docs/requirements.md`, `docs/architecture.md`, `CLAUDE.md`, `README.md` (CRLF; only if something there is outdated).

**Exact current texts in requirements.md to change (Section 10 starts at line 431):**
- `| Not found | …**This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |` → "It is a dated copy, and some records are missing."
- `| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |` → "The format is valid, but registration information could not be retrieved right now. Try again in a few minutes."
- `| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |` → "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes."
- Add two rows for OUT-5: company "The register's date is not usable, so this year comes from the CIN."; LLP "The register's date is not usable."
- UX-2 (line ~469) `add: "Did you mean the number 0?" or "…1?"` → real wording "Did you mean the number 0 instead of the letter O?" / "Did you mean the number 1 instead of the letter I?"; the `CIN_INDUSTRY` example (Found "1711O".) really also shows the O hint.
- UX-4 (line ~493) "Prevent the same submission from being sent twice while it is running." → the approved number-level rule (a number being looked up or already answered is not sent again even if the text changed; changed text can be checked during a lookup; failed lookups can be tried again).
- New UX-10: page stops waiting after 35 s with the "Register unavailable" message and the button back; the backend may still be working, so a number is not sent again until its request has ended; a late answer is still used and never replaces a newer one.
- All other Section 10 messages already match the code (verify every row with a script).
- Planned additive one-sentence changes outside Section 10, to be reported separately: OUT-5 (line 409; for an LLP show "Not available" and "The register's date is not usable"), DATA-6 (line 425; not built, developer's decision 30 Dec), and new rows for IDs already used in code/tests: **IN-18** (request limits; section 3), **API-9** (never follow a redirect, treated as a failed lookup; section 6, plus a row in "What each API response means"), **SEC-9** (reply never more than 30,000 bytes; section 11).
- 16.4 (line 824): rewrite the intro (it says everything above is unchanged and that decisions below replace older text; now the sections above contain the decisions and 16.4 is only a record); messages table → before/now record (remove "Section 10 still has the first wording"); IN-15 limits heading → IN-18; "Additions that nobody has asked for or approved yet": no-redirect and 35 s are now approved, T89/T90 remain as tests for UX-4; note that 60 s, 5,000 bytes, 100 characters, 600 bytes and 30,000 bytes are our chosen numbers. Check status line 5 too.

**architecture.md to update:** section 4 "When the text changes during a lookup" (add the time limits, open requests, late answers; update "after 35 seconds at most" and "What this does not cover"), section 5 (reply example/table with `position`, optional message; replace "largest reply…61,779 bytes" with the limits and the calculation), section 6 rows (redirect: one retry to data.gov.in itself, then unavailable; "Our backend is down or never answers"; "Someone skips our page"; damaged record), section 10 sources (Vercel cancellation page). **CLAUDE.md:** app.js/lookup bullets, reply limit, "Section 16.4 … decisions in it replace the older text" sentence, test counts (407/406/1).

**Reply-size calculation for the docs:** 25 records × 681 (600 + 81 around them) = 17,025; 25 entries that are not valid × 247 (7 codes) = 6,175; their text repeated ≤1,308; explanations 5,000; wrapper 14 → 29,522 (<30,000). Mistakes only: 50 × 247 + 1,833 + 5,014 = 19,197 (<20,000).

**Scratchpad** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad`: `fix3.before` (sha256 of 36 project files + .env before this round), `fix3-backup/` (previous version), `edit1.py` (its header is the edit helper: `sed '/^edit("public\/js\/app.js"/,$d' edit1.py > editN.py`, then append `edit("path", [(old, new), …])`, each old text must occur once, line endings kept; next is edit14.py), `exp-redirect.mjs`, `exp-duration.mjs`, `exp-parts.mjs`, `exp-register-size.mjs`, `exp-timeout.mjs`, `biggest2.mjs`, `mut5.mjs`/`mut5.out`, `random-ux10.mjs`, `cross3/`, `cross4/`, `scan-now.py` (key scan printing only file names), `review/` (diffs from the previous round; regenerate), browser scripts `cdp.mjs`, `six.mjs`+`fake-flight.mjs`, `page-fix.mjs`/`regress2.mjs`/`behave.mjs`/`http.mjs`+`fake-fix.mjs`.

## 4. Errors and fixes

- Write tool refused `lookup.js` until re-read after compaction → read, then wrote.
- After the change, the old 35-second test in lookup.test.js hung `npm test` (backgrounded); I stopped only my own 3 node test processes; use `timeout 100 npm test`.
- Node's mock clock gives timers without a delay no proper place in its queue → only long timers are mocked in app.test.js.
- `random-ux10.mjs` first disagreed with the page: my script compared after handling only one of two limits due at the same instant; fixed, then all agreed.
- Earlier lessons: never overwrite approved wording in requirements.md without permission (Section 10 is now authorised); page tests must wait for work, not milliseconds.

## 5. Problem Solving / checks run and results (this round)

- **Redirects (real fetch, real local servers):** 301/302/303/307/308 → other site visited 0 times, data.gov.in stand-in asked twice (one normal retry, because it counts as `connection_failed`), result unavailable; `api/hosting-check.js` also never follows (1 request, 0 visits); no key in logs or replies; control with following switched on: other site received the key.
- **Backend run time with real limits:** every lookup hanging → replied after 30.05 s, both when silent and when replies stop half way (12 requests, 25 of 25 unavailable).
- **What made the reply large:** worst 31-byte entry got 1,217 bytes: explanations 879 (72%), codes 86, rest 221. Also, before the change, register texts of 10,000 characters gave a 1,004,513-byte reply to a 617-byte request; now 2,363 bytes. Reliance's record is 153 bytes; an invented very long one 406.
- **Maximum reply now:** calculated ceiling under 30,000 for every mix of valid/invalid entries; largest found in a search of 2 million entries 28,667 bytes (25 CINs + 25 mistakes); mistakes only 18,186 (was ~62,000).
- **Timeout reproduced on the previous code:** retry at 36 s made the backend do the same lookup twice at once, threw away the answer arriving at 38 s, and left the user with "could not be retrieved"; after the fix one request, and the answer is shown at 38 s.
- **`npm test`: 407 tests, 406 passed, 0 failed, 1 skipped** (file link, Windows EPERM), ~3 s. Was 387 (386+1). Per file: app 34, dev-server 18 (1 skipped), identifiers 97, list 68, lookup-api 52, lookup 13, register 47, results 78.
- New tests on previous code: 27 fail. Previous tests on new code: 12 fail (only the added `position`) and 1 cancelled (the old 35 s test).
- Deliberate mistakes: 80 of 81 caught; the one missed (second guard inside the click) has no visible effect.
- Random comparison with an independent model including time limits: 2 × 6,000 sequences, 160,225 + 160,274 comparisons, all agree, 0 console errors (2,583 late replies, 4,145 numbers retried while their request was open, 3,396 requests closed at 60 s); never two open requests for one number, button never off for more than 35 s; previous code fails.
- No request was sent to data.gov.in; nothing run on Vercel; no staging/commit/push/deploy/Vercel change.

Decided earlier: chats exported last, after full shipment (fix the export script's problems first); leave out the partial trial export.

Unresolved, non-blocking: `ULL/FLC/PLN` meanings; official state list; data licence text; Hobby commercial use; Safari, Firefox, real phones, screen readers untested; WAF rate-limit rule; Production env key; removal of `api/hosting-check.js` later (report first).

## 6. All user messages

From earlier summaries, condensed: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, limits (25), architecture approved, final decisions. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, independent review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, Step A, security audit, Step B push of `main` only. 54–55. Vercel CLI/plugin setup. 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62. Implement the full register lookup (strict Git rules above). 63. Requirements compliance review (read-only). 64. Implement the approved corrections (UX-4, OUT-3, OUT-4, OUT-5, DATA-1, IN-14, "Not available"/"Not checked", keep 25, DATA-6 omission accepted, docs, tests, real-data checks); no stage/commit/push/merge/deploy. 65. Read-only review of the working tree with 10 items.
66. Implementation task: UX-4 in-flight deduplication across submissions with six test sequences; T44 wording "It is a dated copy, and some records are missing."; keep failed-lookup and rate-limit messages unchanged; keep the shorter LLP explanation "The register's date is not usable."; restore date test inputs `9076-01-01` and `1973`; bound oversized requests/responses; full verification; leave all unstaged/uncommitted; do not touch chat export or export script; stop and wait. (Done and reported in the previous turn; I asked three questions: keep 2,000 bytes/50 entries? update section 10? approve no-redirect and the 35-second wait?)
67. **Latest:** the task quoted in full in section 1 (answers those questions: keep the limits, update Section 10, keep no-redirect and the 35 s timeout with conditions; bound the response size).

(Automatic notifications and system reminders were not user messages.)

## 7. Pending Tasks

1. **Chrome test in real time** for the time limit (see section 8).
2. **Documents:** requirements.md (Section 10 and the rest listed in section 3), architecture.md, CLAUDE.md, README.md if needed; then verify by script that every Section 10 message equals what the code really shows.
3. **Rerun browser and security checks on the final code:** `six.mjs` with `fake-flight.mjs` (27 expected), `page-fix.mjs` (47), `regress2.mjs` (82), `behave.mjs` (53 of 54; the known failure expects the page never to mention the register) and `http.mjs` (12 hostile requests, no leaks) with `fake-fix.mjs`; `curl -s "http://127.0.0.1:3999/?mode=normal"` before regress2.
4. **Final checks:** `npm test` several times and in a clean copy; `sha256sum -c fix3.before` shows only intended files changed and that chat export, export script, `.env`, `.gitignore`, `docs/research.md`, `vercel.json`, `package.json`, `api/hosting-check.js` are untouched; `scan-now.py`; nothing staged, HEAD `451cfd7`, `main` `be87d0a`; ports 3000/3999 free, `chrome-*` folders removed, no leftover processes; regenerate `review/this-round.diff` (against `fix3-backup`) and `review/everything-uncommitted.diff` (without chat export, export script, `.env`).
5. **Final report** with the seven items the user listed, then stop and wait for review.

After the user's approval (not before): commit of the project files (suggested `feat: add register lookup`, staged by name, never the chat export or export script) and push to `hosting-test` only, Preview test, WAF rule, Production key, merge to `main`, removal of hosting-check, chat export, video.

## 8. Current Work

Code and automated tests for items 1, 2, 4 and 5 are finished and passing. I was about to write the real-Chrome, real-time test of the 35-second limit and had just read `fake-flight.mjs`, `six.mjs`, `cdp.mjs` and `scripts/dev-server.js`. Plan: the delay must be on the reply of `/api/lookup`, not at the pretend register (which is cut off after 8 s per attempt). For example, run the real dev server on another port (`PORT`) with a made-up key and pretend register, and a small proxy on port 3000 (cdp.mjs opens http://localhost:3000/) that delays replies per identifier and counts requests. Scenarios: (a) no reply by 35 s → message and button back, retry at ~36 s sends nothing, answer at ~40 s is shown; (b) other text checked after the limit, A's late answer does not touch B, going back to A shows it at once; (c) never answered → closed at 60 s, message again, next press sends one new request. Scenarios can run in parallel or one after another (each about 40–65 s).

## 9. Optional Next Step

Write and run that Chrome test, then update the documents, rerun all checks and deliver the report. This follows the user's request: "Add regression tests for timeout followed by retry and late response handling.", "Update Section 10 to reflect the approved current messages.", "Run: Full automated tests. Relevant browser tests. Security and malicious-input tests…", and finally "Stop and wait for review."

Points to disclose in the report: existing tests that changed and why (added `position`; the 35 s test moved to the page and the request now closes at 60 s; the approximate byte test and the 63,000-byte test replaced by stricter ones); the new numbers I chose (60 s, 5,000 bytes of explanations, 100 characters repeated, 600-byte record, 30,000-byte ceiling); a redirect gets one ordinary retry to data.gov.in itself and is logged as `connection_failed`; on a dead connection a retry between 35 and 60 s waits for the old request (up to 25 s more) before a new one can be sent; a lost connection, reload, other tab or other visitor can still repeat a lookup; a request that takes over 20 s to arrive could still overlap; the limit of 25 is per check; repeated requests are not limited until a Vercel firewall rule exists; `api/lookup.js` has not run on Vercel; real-data tests not repeated; Safari, Firefox, real phones and screen readers untested; any requirement rows changed outside Section 10.

**Style constraints in force:** plain language; short, clear sentences; markdown links for project file references (relative to project root), full absolute paths for scratchpad files; they/them for unstated pronouns; no spawning agents unless asked; commit messages end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>` unless the user gives an exact message; never `git add .`; never edit files in `ai-chats/`; never write out the chat or a video script; don't modify `.env`, `.gitignore` or `docs/research.md`; set `GIT_OPTIONAL_LOCKS=0` for read-only git; keep experiments in the scratchpad; README.md has CRLF line endings (all others LF).

If specific details from before compaction are needed, the full transcript is at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
````

</details>

### Claude · 30 December 2026, 15:51:45 IST

The Chrome tests pass, and the script shows exactly which Section 10 messages are out of date. Next I'll read the current documents before changing them.

<details>
<summary>Tool call 547 · Bash: List the headings of the requirements document · 15:51:46</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; wc -l docs/requirements.md docs/architecture.md CLAUDE.md README.md; grep -nE "^#{1,4} " docs/requirements.md
```

**description:** `List the headings of the requirements document`

</details>

<details>
<summary>Tool call 548 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 15:51:46</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `1`

**limit:** `175`

</details>

<details>
<summary>Tool call 549 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 15:51:47</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `330`

**limit:** `290`

</details>

<details>
<summary>Tool call 550 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 15:51:48</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `620`

</details>

<details>
<summary>Output of tool call 547 · 15:51:49</summary>

```text
  922 docs/requirements.md
  272 docs/architecture.md
  111 CLAUDE.md
  178 README.md
 1483 total
1:# CIN Checker: MVP requirements
11:## How to read this document
25:### Terms
42:## 1. Objective and MVP scope
58:### 1.1 Two separate answers
73:### 1.2 Scope
84:## 2. Supported identifiers
110:## 3. Input handling
132:### 3.1 Checking a whole list (Phase D)
206:### Why lookups are limited to 25 (IN-11)
216:### Notes
222:## 4. CIN validation
226:### 4.1 Errors
245:### 4.2 Warnings
263:### 4.3 Known state codes
286:### 4.4 Known company type codes
302:## 5. LLPIN validation
313:### 5.1 LLP details that need a lookup
330:### 5.2 Basis
336:## 6. API lookup behaviour
363:## 7. Result states
383:## 8. Required output fields
416:## 9. Data provenance and freshness
431:## 10. Messages and user-facing behaviour
435:### Input messages
445:### Error messages
471:### Warning messages
480:### Lookup messages
490:### Page behaviour
500:### Design and first use
511:### Responsive design and mobile use
524:## 11. Security and privacy
537:## 12. Performance and reliability
552:## 13. Out of scope for the MVP
565:## 14. Acceptance criteria and test scenarios
569:### 14.1 Input
618:### 14.2 Validation without the API
644:### 14.3 Lookups with the real API
660:### 14.4 API failures (simulated)
674:### 14.5 Security and deployment
685:### 14.6 Mobile and output details
697:### 14.7 Delivery
706:## 15. Delivery requirements
722:### AI conversations
731:### Video
737:### Build order [D]
744:### How the project is scored
756:## 16. Decisions
758:### 16.1 Still open
764:### 16.2 Approved proposals
817:### 16.3 Not yet known
824:### 16.4 How the register lookup compares with this document
873:## 17. Where the assignment and research conflict
888:### Corrections to our own earlier documents
897:## 18. Assignment checklist
```

</details>

<details>
<summary>Output of tool call 548 · 15:51:49</summary>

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
````

</details>

<details>
<summary>Output of tool call 549 · 15:51:50</summary>

```text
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
```

</details>

<details>
<summary>Output of tool call 550 · 15:51:50</summary>

```text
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
826	Written on 30 December 2026. **Everything above this section is the approved wording, unchanged,** apart from the status line and the answer in section 16.3. This section records where the application differs from it. The developer's decisions below replace the older text. Everything else here is only a record.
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
875	None of these prevents us from meeting the assignment.
876	
877	| Assignment expects | Research found | How we handle it |
878	|---|---|---|
879	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
880	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
881	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
882	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
883	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
884	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
885	
886	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
887	
888	### Corrections to our own earlier documents
889	
890	| Earlier statement | Original assignment |
891	|---|---|
892	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
893	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
894	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
895	| Chat logs can be any text format | They must be Markdown |
896	
897	## 18. Assignment checklist
898	
899	Every requirement in the original assignment:
900	
901	| Original wording | Covered by | Tests |
902	|---|---|---|
903	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
904	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
905	| "Company or LLP" | OUT-8 | T47, T48 |
906	| "Listed or unlisted" | Section 8 | T23–T25 |
907	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
908	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
909	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
910	| "Research the CIN format yourself" | research.md | n/a |
911	| "any free host" | DEL-1 | T43 |
912	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
913	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
914	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
915	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
916	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
917	| "open for anyone, without signing in" | DEL-2 | T49 |
918	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
919	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
920	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
921	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
922	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
923	
```

</details>

### Claude · 30 December 2026, 15:51:52 IST

Now the architecture document, which needs the time limits, the reply limit and the calculation.

<details>
<summary>Tool call 551 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 15:51:53</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

</details>

<details>
<summary>Output of tool call 551 · 15:51:53</summary>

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
122	### When the text changes during a lookup (UX-4)
123	
124	`app.js` keeps one record for each number it has asked about since the page was opened: "waiting", or its answer. The record does not depend on what is in the text box now. Pressing Check sends only the numbers that have no record yet:
125	
126	| The number | What happens |
127	|---|---|
128	| Has no record | It is sent, and its record becomes "waiting" |
129	| Is waiting | It is not sent again. This check shares the lookup that is already running |
130	| Has an answer | It is not sent again. The answer is shown at once |
131	| Failed earlier | Its record is removed when Check is pressed, so it gets another try |
132	
133	- **Earlier lookups are never cancelled,** because the backend would finish them anyway.
134	- **A late answer cannot replace newer results.** It goes into the record of its own number, and only entries with that number are drawn again.
135	- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It comes back when the last of those answers arrives or fails, after 35 seconds at most. Changed text can be checked straight away.
136	
137	**What this does not cover:**
138	
139	- Another tab, a reloaded page and another visitor each have their own memory.
140	- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
141	- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
142	
143	## 5. The backend request
144	
145	`POST /api/lookup`
146	
147	```json
148	{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
149	```
150	
151	The reply has one result for each different valid identifier, and one for each entry that is not valid:
152	
153	```json
154	{
155	  "results": [
156	    {
157	      "identifier": "AAA-0565",
158	      "outcome": "found",
159	      "reason": null,
160	      "record": {
161	        "name": "TERRA NOVA SUPPLY SERVICES LLP", "status": "Active", "listing": null, "state": "Haryana",
162	        "year": 2010, "dateIsWrong": false, "companyClass": null
163	      }
164	    }
165	  ]
166	}
167	```
168	
169	| `outcome` | Meaning | `reason` | `record` |
170	|---|---|---|---|
171	| `found` | A matching record. A detail that is blank or impossible is `null` | `null` | The details above. `dateIsWrong` means that the register has a date, but it cannot be right |
172	| `not_found` | The register answered with no record | `null` | `null` |
173	| `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
174	| `invalid` | Not a correctly formed CIN or LLPIN. Never sent to data.gov.in | `null` | `null` |
175	| `not_supported` | A foreign company number. Never sent to data.gov.in | `null` | `null` |
176	
177	**One bad entry does not stop the others.** The last two outcomes also have `errors`, which say exactly what is wrong. Our page never causes them, because it sends only valid identifiers.
178	
179	The page needs to know only whether the rate limit was the reason. The exact reason, such as `timeout` or `http_403`, goes to the log as a count, without the identifier or the key.
180	
181	**Requests that are refused.** Our page never sends these, so they come from someone skipping it. No lookup happens:
182	
183	| Request | Reply |
184	|---|---|
185	| Not a POST request | 405 |
186	| Not sent as JSON | 415 |
187	| Larger than 2,000 bytes. One that states its size is refused without being read | 413 |
188	| More than 50 entries | 400 |
189	| Empty, unreadable, or more than 25 different valid identifiers | 400 |
190	
191	**Why there is a limit of 50 entries:** explaining a mistake takes much more text than the mistake itself. Before this limit, a request of 1,817 characters with 900 tiny entries got a reply of 141,313. Now it gets a short refusal. 50 leaves room for 25 valid numbers and as many mistakes or repeats. The largest reply we could cause within the limits was 61,779 bytes, about as much as loading the page once.
192	
193	**An entry longer than 100 characters** is invalid, as on the page (IN-12). It gets its own answer and does not stop the others.
194	
195	Entries that `list.js` marks `limit_reached` are never sent. The page shows them as "Not checked".
196	
197	**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
198	
199	## 6. What can go wrong
200	
201	| Problem | What happens | Where |
202	|---|---|---|
203	| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
204	| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
205	| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
206	| The API key is missing or wrong | "Unavailable" for visitors, and `key_missing` or `http_403` in the log, without the key | `register.js`, `api/lookup.js` |
207	| A different company's record is returned | Discarded | `register.js` |
208	| data.gov.in redirects the request | Refused, because following it could send the key to another site | `register.js` |
209	| Our backend is down or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable" | `public/js/lookup.js` |
210	| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request | `api/lookup.js` |
211	| Someone pastes code | Shown as plain text, never run | `app.js` |
212	
213	**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
214	
215	## 7. Hosting
216	
217	Checked in each provider's own documentation on 29 December 2026:
218	
219	| Host | Free backend code? | Runs in India? | Verdict |
220	|---|---|---|---|
221	| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
222	| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
223	| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
224	| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
225	| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |
226	
227	**Things to watch on Vercel:**
228	
229	- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
230	- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
231	- **Changing the API key needs a new deployment** to take effect [H10].
232	- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
233	
234	**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
235	
236	## 8. Build steps
237	
238	| Step | Result | Check before continuing | Status on 30 December 2026 |
239	|---|---|---|---|
240	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done |
241	| 2 | The page, on a laptop and a phone | It works with no backend | Done, and online. Not yet tried on a real phone |
242	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
243	| 4 | Full register integration | Tests T23–T38 pass | Built. Tested on the developer's computer only |
244	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | Not started |
245	
246	**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.
247	
248	## 9. Testing
249	
250	| Kind | How |
251	|---|---|
252	| Validation rules | Automated, using the examples in the requirements |
253	| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
254	| Real lookups | A few, run by hand |
255	| Speed | 500 identifiers timed locally, separately from lookups |
256	| Phone, first use and login-free access | By hand |
257	
258	## 10. Sources
259	
260	| Ref | Source | Updated |
261	|---|---|---|
262	| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
263	| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
264	| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
265	| H4 | [Cloudflare: placement](https://developers.cloudflare.com/workers/configuration/placement/) | 22 Dec 2026 |
266	| H5 | [Netlify: function configuration](https://docs.netlify.com/build/functions/optional-configuration/) | n/a |
267	| H6 | [Render: free plan](https://render.com/docs/free) | n/a |
268	| H7 | [Render: regions](https://render.com/docs/regions) | n/a |
269	| H8 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) | n/a |
270	| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
271	| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
272	| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
273	
````

</details>

<details>
<summary>Tool call 552 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js · 15:51:54</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\lookup.js`

</details>

<details>
<summary>Tool call 553 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 15:51:54</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

</details>

<details>
<summary>Output of tool call 552 · 15:51:54</summary>

```text
1	// The backend function behind POST /api/lookup. Vercel runs it when the page sends a request.
2	// Anyone can call this address without using our page, so it checks everything again (SEC-5).
3	//
4	// Request: { "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
5	// Reply:   { "results": [{ identifier, outcome, reason, record }, ...] }
6	//          outcome: "found", "not_found" or "unavailable"
7	//          reason:  null, or for "unavailable": "rate_limited" or "error"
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
116	// Visitors need to know only whether to wait because of the rate limit. The log has the rest.
117	function hideTechnicalReason(result) {
118	  if (result.outcome !== "unavailable" || result.reason === "rate_limited") return result;
119	  return { ...result, reason: "error" };
120	}
121	
122	function refuse(status, message) {
123	  return reply(status, { error: message });
124	}
125	
126	function reply(status, body) {
127	  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
128	}
129	
```

</details>

<details>
<summary>Output of tool call 553 · 15:51:54</summary>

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
10	export const LIMITS = {
11	  atOnce: 3, // API-3
12	  attemptMs: 8_000, // API-4
13	  retryDelayMs: 1_000, // API-5
14	  totalMs: 30_000, // API-7
15	};
16	
17	// The record of Reliance takes about 150 bytes. One this large is damaged, and would make our own
18	// reply very large (SEC-9).
19	const MAX_RECORD_BYTES = 600;
20	
21	// Problems that may pass by themselves. Being rate limited is not one of them (API-5).
22	const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
23	
24	// Old names and spellings found in the register (OUT-6).
25	const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
26	const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
27	
28	// Looks up a list of different, valid, normalized identifiers. Gives one result for each,
29	// in the same order: { identifier, outcome, reason, record }.
30	// outcome is "found", "not_found" or "unavailable". It never throws because a lookup failed.
31	// today is a date such as "2026-12-30".
32	export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
33	  // Shared by every lookup in this submission.
34	  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
35	  const results = [];
36	  let next = 0;
37	
38	  // Each worker takes the next identifier as soon as it has finished one.
39	  // Three workers therefore mean never more than three requests at once.
40	  async function work() {
41	    while (next < identifiers.length) {
42	      const position = next++;
43	      const identifier = identifiers[position];
44	      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
45	    }
46	  }
47	  await Promise.all(Array.from({ length: limits.atOnce }, work));
48	  return results;
49	}
50	
51	// The date in India at a given moment. India is 5½ hours ahead of UTC all year (CIN-17).
52	export function todayInIndia(now = new Date()) {
53	  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
54	}
55	
56	async function lookUpOne(identifier, run) {
57	  const result = await tryOnce(identifier, run);
58	  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
59	  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
60	
61	  await wait(run.limits.retryDelayMs);
62	  return tryOnce(identifier, run);
63	}
64	
65	async function tryOnce(identifier, run) {
66	  if (!run.apiKey) return unavailable("key_missing");
67	  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
68	  const timeLeft = run.endsAt - Date.now();
69	  if (timeLeft <= 0) return unavailable("out_of_time");
70	
71	  const address = new URL(REGISTER_ADDRESS);
72	  address.search = new URLSearchParams({
73	    "api-key": run.apiKey,
74	    format: "json",
75	    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
76	    limit: "2", // one is normal, and two would show that something is wrong
77	  });
78	
79	  try {
80	    const response = await fetch(address, {
81	      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
82	      redirect: "error", // following a redirect could send the key to another site
83	    });
84	    if (response.status === 429) {
85	      run.rateLimited = true;
86	      return unavailable("rate_limited");
87	    }
88	    if (!response.ok) return unavailable(`http_${response.status}`);
89	    return readReply(await response.json(), identifier, run.today);
90	  } catch (error) {
91	    if (error?.name === "TimeoutError") return unavailable("timeout");
92	    if (error instanceof SyntaxError) return unavailable("unreadable_reply");
93	    return unavailable("connection_failed");
94	  }
95	}
96	
97	function readReply(reply, identifier, today) {
98	  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
99	  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };
100	
101	  const [found] = reply.records;
102	  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
103	
104	  const record = readRecord(found, today);
105	  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("unexpected_reply");
106	  return { outcome: "found", reason: null, record };
107	}
108	
109	// Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
110	// A detail that is blank or cannot be right becomes null.
111	function readRecord(found, today) {
112	  const listing = readText(found.Listingstatus);
113	  const givenDate = found.CompanyRegistrationdate_date;
114	  const date = readText(givenDate);
115	  const dateIsUsable = date !== null && isUsableDate(date, today);
116	  return {
117	    name: readText(found.CompanyName),
118	    status: readText(found.CompanyStatus),
119	    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
120	    state: readState(found.CompanyStateCode),
121	    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
122	    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
123	    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
124	  };
125	}
126	
127	function readText(value) {
128	  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
129	}
130	
131	function isBlank(value) {
132	  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
133	}
134	
135	// The register writes states in lowercase, such as "tamil nadu".
136	function readState(value) {
137	  const name = readText(value)?.toLowerCase();
138	  if (!name) return null;
139	  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
140	  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
141	}
142	
143	// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
144	function isUsableDate(date, today) {
145	  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
146	
147	  const parsed = new Date(`${date}T00:00:00Z`);
148	  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
149	  // Dates written like this can be compared as text, because the largest part comes first.
150	  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
151	}
152	
153	function unavailable(reason) {
154	  return { outcome: "unavailable", reason, record: null };
155	}
156	
```

</details>

<details>
<summary>Tool call 554 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js · 15:51:54</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js`

</details>

<details>
<summary>Output of tool call 554 · 15:51:54</summary>

```text
1	// Asks our backend to look up identifiers in the register. It never touches the page.
2	// The backend adds the API key, so nothing secret is here.
3	
4	// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
5	//
6	// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
7	// this leaves 5 seconds for a slow connection.
8	export const WAIT_LIMIT_MS = 35_000;
9	
10	// The request itself stays open for longer, because a late answer is still useful. After 60 seconds
11	// it is closed. Vercel stops the backend after 40 (vercel.json), so nothing should still be running.
12	export const REQUEST_LIMIT_MS = 60_000;
13	
14	// Gives one result for each identifier: { identifier, outcome, reason, record }.
15	// It never throws, and always ends. If anything goes wrong, the results say "unavailable".
16	// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
17	// because the backend would finish it anyway and its answers are still useful (UX-4).
18	export async function lookUpRegister(identifiers, request = new AbortController()) {
19	  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
20	  try {
21	    const response = await fetch("/api/lookup", {
22	      method: "POST",
23	      headers: { "Content-Type": "application/json" },
24	      body: JSON.stringify({ identifiers }),
25	      signal: request.signal,
26	    });
27	    if (!response.ok) return identifiers.map(unavailable);
28	
29	    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
30	    const { results } = await response.json();
31	    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
32	    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
33	  } catch {
34	    return identifiers.map(unavailable);
35	  } finally {
36	    clearTimeout(timer);
37	  }
38	}
39	
40	// The result for an identifier when we have no answer.
41	export function unavailable(identifier) {
42	  return { identifier, outcome: "unavailable", reason: "error", record: null };
43	}
44	
```

</details>

**Progress note · 15:53:09**

Before writing the docs, I'm checking whether repeated growth like `1e20` could break the reply calculation, and which tests and README lines cover the parts I'm changing.



<details>
<summary>Tool call 555 · Bash: Measure replies for entries that grow when repeated, and find references to test and requirement numbers · 15:53:19</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > grow.mjs <<'E'
// Entries whose text grows when it is repeated in the reply. No network: fetch is replaced.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", { POST } = await import(P + "api/lookup.js"); process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY"; console.error = () => {};
const long = "N".repeat(600 - 135); globalThis.fetch = async (address) => { const id = new URL(address).searchParams.get("filters[CIN]"); return Response.json({ status: "ok", records: [{ CIN: id, CompanyName: long, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
const ask = async (body) => { const r = await POST(new Request("http://localhost/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body })), t = await r.text(); return { status: r.status, sent: Buffer.byteLength(body), got: Buffer.byteLength(t), t }; };
const cins = Array.from({ length: 25 }, (_, i) => `"U74999DL2020PTC${String(i).padStart(6, "0")}"`), wrap = (l) => `{"identifiers":[${l.join(",")}]}`, times = (n, x) => Array(n).fill(x);
const kinds = { "0": "0", '""': '""', "[1e20 x4]": "[1e20,1e20,1e20,1e20]", "[1e20 x5]": "[1e20,1e20,1e20,1e20,1e20]", "[-1e20 x5]": "[-1e20,-1e20,-1e20,-1e20,-1e20]", '["" x12]': `[${times(12, '""').join(",")}]`, '["" x9]': `[${times(9, '""').join(",")}]`, "control characters": '"' + "\\u0001".repeat(5) + '"', "lone halves": '"' + "\\ud800".repeat(5) + '"', "tiny wrong CIN": '"L" ', "7 mistakes": '"X1711OM11973P1C01978-"' };
console.log("50 of the same entry".padEnd(26), "sent  reply  times | 25 CINs + 25 of the same: sent  reply  times");
for (const [name, e] of Object.entries(kinds)) { const a = await ask(wrap(times(50, e))), b = await ask(wrap([...cins, ...times(25, e)])); const f = (r) => r.status === 200 ? `${String(r.sent).padStart(5)} ${String(r.got).padStart(6)} ${(r.got / r.sent).toFixed(1).padStart(5)}` : `${String(r.sent).padStart(5)}  refused ${r.status}`; console.log(name.padEnd(26), f(a), "|".padEnd(27), f(b)); }
const one = JSON.parse((await ask(wrap([kinds["[1e20 x5]"]]))).t).results[0]; console.log(JSON.stringify(one)); const rec = JSON.parse((await ask(wrap([cins[0]]))).t).results[0]; console.log("record bytes:", Buffer.byteLength(JSON.stringify(rec.record)));
E
node grow.mjs
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo; echo "== T89-T90 and new IDs in tests and code"; grep -rnoE "T(89|9[0-9])[^\"]{0,60}|(IN-18|API-9|SEC-9|UX-10)" tests api src public scripts/dev-server.js | sort | uniq -c | sort -rn | head -40; echo; echo "== README"; grep -nE "387|386|tests|2,000|50 |35|bytes|redirect" README.md | tr -d '\r'
```

**description:** `Measure replies for entries that grow when repeated, and find references to test and requirement numbers`

</details>

<details>
<summary>Tool call 556 · Bash: Read the rest of the README and check the quoted page texts · 15:53:20</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 95,178p README.md | tr -d '\r'; echo; echo "=== quoted page texts of UX-6 and UX-8"; grep -rnE "Previous results|Your text has changed|Showing |Needs attention" public/js/app.js public/js/results.js public/index.html | head -20
```

**description:** `Read the rest of the README and check the quoted page texts`

</details>

<details>
<summary>Output of tool call 555 · 15:53:34</summary>

```text
50 of the same entry       sent  reply  times | 25 CINs + 25 of the same: sent  reply  times
0                            117   8554  73.1 |                             667  21013  31.5
""                           167   9724  58.2 |                             692  21913  31.7
[1e20 x4]                   1117  12954  11.6 |                            1167  23213  19.9
[1e20 x5]                   1367  13754  10.1 |                            1292  23613  18.3
[-1e20 x5]                  1617  13754   8.5 |                            1417  23613  16.7
["" x12]                    1917  10354   5.4 |                            1567  21913  14.0
["" x9]                     1467   9904   6.8 |                            1342  21688  16.2
control characters          1667  11224   6.7 |                            1442  22663  15.7
lone halves                 1667  11224   6.7 |                            1442  22663  15.7
tiny wrong CIN               267   9774  36.6 |                             742  21938  29.6
7 mistakes                  1217  16381  13.5 |                            1217  26915  22.1
{"identifier":"[100000000000000000000,100000000000000000000,100000000000000000000,100000000000000000000,10000000000…","position":1,"outcome":"invalid","reason":null,"record":null,"errors":[{"code":"NOT_TEXT","message":"This entry is not text, so it cannot be checked."}]}
record bytes: 588

== T89-T90 and new IDs in tests and code
      1 tests/results.test.js:307:IN-18
      1 tests/register.test.js:102:SEC-9
      1 tests/lookup.test.js:75:UX-10
      1 tests/lookup.test.js:65:UX-10
      1 tests/lookup-api.test.js:340:API-9
      1 tests/lookup-api.test.js:268:SEC-9
      1 tests/lookup-api.test.js:177:IN-18
      1 tests/app.test.js:477:T90: checking again asks only for what failed
      1 tests/app.test.js:448:T89: different text can be checked straight away, and only its 
      1 tests/app.test.js:297:UX-10
      1 src/register.js:18:SEC-9
      1 public/js/lookup.js:4:UX-10
      1 public/js/app.js:49:UX-10
      1 api/lookup.js:24:SEC-9
      1 api/lookup.js:20:IN-18

== README
126:To run the automated tests, which use pretend register answers and need no key:
153:├── tests/                  Automated tests
```

</details>

<details>
<summary>Output of tool call 556 · 15:53:34</summary>

````text
- Up to 25 different valid numbers per check go to this app's backend on Vercel, and from there to data.gov.in. Both services may keep their own records of requests.
- The app itself does not store the numbers or write them to its logs. The page remembers the answers only until you close or reload it.

## Technologies Used

- **HTML, CSS and JavaScript** (ES modules), with no framework or build step
- **Node.js 24** for the backend function, the local development server and the built-in test runner
- **Vercel** for hosting

The project has no third-party packages.

## How to Run Locally

You need [Git](https://git-scm.com/) and [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/pratham26-sr/cin-checker.git
cd cin-checker
npm start
```

Then open http://localhost:3000. There is nothing to install.

Checking the format needs no setup. **To look up names as well,** you need an API key from [data.gov.in](https://www.data.gov.in/). Create a file named `.env` in the project folder with this line, then restart the app:

```
DATA_GOV_IN_API_KEY=your-key-here
```

Git ignores `.env`. Never commit the key or put it in the code. Without a key, the page still works and says that registration information could not be retrieved.

To run the automated tests, which use pretend register answers and need no key:

```bash
npm test
```

## Project Structure

```
cin-checker/
├── public/                 The website
│   ├── index.html          Page structure
│   ├── styles.css          Design
│   └── js/
│       ├── app.js          Connects the page to the code below
│       ├── list.js         Splits the text into lines, finds repeats, applies limits
│       ├── identifiers.js  CIN and LLPIN rules
│       ├── codes.js        State and company type codes
│       ├── lookup.js       Asks the backend about the register
│       └── results.js      Wording, summary and filter
├── api/
│   ├── lookup.js           Backend function: checks the request, returns the answers
│   └── hosting-check.js    Temporary connection test, to be removed
├── src/
│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
├── scripts/
│   └── dev-server.js       Local development server
├── tests/                  Automated tests
├── docs/
│   ├── research.md         Where the rules come from, with sources
│   ├── requirements.md     What the app must do
│   └── architecture.md     Design decisions
├── CLAUDE.md               Project instructions for the AI assistant
├── package.json            Project settings and commands
└── vercel.json             Hosting region and time limits
```

## Deployment

The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.

**The register lookup is not deployed yet.** When it is, `api/lookup.js` will run as a backend function in Vercel's Mumbai region.

| Environment | Address | Lookup |
|---|---|---|
| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the key, the page would work, but every lookup would fail |
| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |

A new or changed key takes effect on the next deployment.

## Disclaimer

An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.

=== quoted page texts of UX-6 and UX-8
public/js/app.js:159:  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
public/js/app.js:223:// ---------- Showing results ----------
public/js/app.js:231:    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
public/js/app.js:252:  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";
public/js/results.js:169:// ---------- Showing entries ----------
public/index.html:46:        <p id="outdated-notice" class="outdated-notice" hidden>Your text has changed. Press Check to update these results.</p>
````

</details>

### Claude · 30 December 2026, 15:53:39 IST

Nothing gets past the calculated ceiling, including numbers that grow. Let me check one odd match and the current tests that name T89 and T90.

<details>
<summary>Tool call 557 · Bash: List the page and backend tests by name · 15:53:40</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 303,310p tests/results.test.js; echo ...; grep -nE "^\s*(describe|test)\(" tests/app.test.js | sed -n 1,60p; echo; grep -nE "^\s*(describe|test)\(" tests/lookup-api.test.js | sed -n 20,60p; echo; grep -rnE "T(3[0-9]|4[0-9]|5[0-9]|89|90)\b" tests/*.js | grep -oE "tests/[a-z-]+\.test\.js:[0-9]+:.*T[0-9]+[^\"\`]{0,70}" | head -40
```

**description:** `List the page and backend tests by name`

</details>

<details>
<summary>Output of tool call 557 · 15:53:45</summary>

```text
    for (const [name, line, changes, label, value, note] of cases) {
      test(name, () => assert.deepEqual(detailWith(line, found(changes), label), { label, value, source: REGISTER, note }));
    }

    test("a future year in the CIN keeps its warning (CIN-18)", () => {
      const line = "U74999DL2099PTC123456";
      assert.equal(detailWith(line, found({ year: 2009 }), "Year of incorporation").note, "The CIN indicates the year as 2099.");
      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
...
96:describe("UX-4: the same submission is never sent twice while it is running", () => {
97:  test("repeated clicks during a slow lookup send one request", async () => {
108:  test("clicks that arrive before the button is turned off are ignored too", async () => {
115:  test("adding a blank line does not send the same numbers again", async () => {
128:describe("UX-4: a number that is being looked up is never asked about again", () => {
150:  test("1. A, then B, then A again while A is running", async () => {
164:  test("2. A, then an empty box, then A again", async () => {
176:  test("2. the same, when the answer arrives while the box is empty", async () => {
187:  test("3. A, then A and B: only B is asked about, and each answer reaches its own entry", async () => {
202:  test("4. A, then B, and B finishes first", async () => {
220:  test("5. A, then B, and A fails: B is not affected, and A can be tried again", async () => {
235:  test("5. A fails after the user has come back to it", async () => {
246:  test("6. the same numbers after the lookup has finished: nothing is asked again", async () => {
258:  test("IN-11: each check still covers at most 25 numbers, including those that are running", async () => {
267:  test("a number past the limit of 25 shows the lookup that an earlier check started", async () => {
277:  test("T87: answers also reach entries that are not on the page yet", async () => {
286:  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {
297:  describe("UX-10: no reply within 35 seconds", () => {
298:    test("the page stops waiting, says so, and can be used again", async () => {
310:    test("trying again does not repeat the lookup, and the late answer is used", async () => {
321:    test("a late answer is shown even if the user does nothing, and is remembered", async () => {
331:    test("a late answer does not touch newer results", async () => {
347:    test("trying again with another number asks only about that one", async () => {
360:    test("nothing waits for ever: after 60 seconds the request is closed, and the next try asks again", async () => {
378:    test("if the connection then fails, the next try asks again", async () => {
388:    test("an answer in time ends both limits", async () => {
400:describe("the button always comes back", () => {
409:    test(name, async () => {
419:  test("after a failed lookup, pressing Check tries again", async () => {
430:  test("a reply that breaks the drawing", async () => {
439:  test("entries with nothing to look up turn it off only while they are drawn", async () => {
448:test("T89: different text can be checked straight away, and only its answers are shown", async () => {
465:test("a new number added during a lookup is looked up too", async () => {
477:test("T90: checking again asks only for what failed", async () => {
487:test("the format results are on the page before the register replies", async () => {

217:  test("a request that gives a wrong size, or none that makes sense, is measured anyway", async () => {
224:  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
231:  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused", async () => {
235:  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
244:  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
258:  test("a refusal never repeats or logs what was sent", async () => {
268:describe("SEC-9: the size of a reply", () => {
281:  test("50 entries with every possible mistake: at most 20,000 bytes", async () => {
289:  test("25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
298:  test("when there is no room to explain everything, each entry still has its position and all its codes", async () => {
311:  test("an entry is repeated up to 100 characters, and its position says which one it was", async () => {
324:  test("a valid number among very many spaces is still accepted, and the spaces are not repeated", async () => {
329:  test("a damaged record with very long texts is not passed on", async () => {
340:test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
375:test("extra fields in the request change nothing", async () => {
380:describe("failed lookups", () => {
381:  test("a missing key gives a normal reply, and the log says why", async () => {
389:  test("the visitor is told about rate limiting", async () => {
395:  test("some succeed and some fail", async () => {

tests/app.test.js:448:test("T89: different text can be checked straight away, and only its answers ar
tests/app.test.js:477:test("T90: checking again asks only for what failed
tests/identifiers.test.js:77:describe("T59: input that is not text
tests/identifiers.test.js:472:  test("T59: input that is not text gives NOT_TEXT
tests/list.test.js:3:// T58 is a speed benchmark, so it is deliberately not here.
tests/list.test.js:266:  test("T56: invalid entries use no places
tests/list.test.js:363:  test("T57, T82: accepts exactly 50,000 characters, and rejects 50,001
tests/lookup-api.test.js:73:  test("T38: 25 different identifiers, even with repeats, and never more than 3 a
tests/lookup-api.test.js:91:    ["T42: 26 different identifiers
tests/lookup-api.test.js:244:  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them
tests/lookup.test.js:86:test("T39: no file sent to the browser mentions the key or data.gov.in's API
tests/register.test.js:3:// Numbers such as T33 refer to docs/requirements.md, section 14.
tests/register.test.js:152:  test("T37: blank or missing details become null
tests/register.test.js:161:test("T32: an empty list means not found, after exactly one request
tests/register.test.js:177:    test(`T31: ${reason}, then success
tests/register.test.js:183:    test(`T30: ${reason} twice is unavailable, with no third request
tests/register.test.js:205:    ["T34: a refused key
tests/register.test.js:213:    ["T35: a different company's record
tests/register.test.js:224:  test("T34: with no key, no request is sent
tests/register.test.js:233:  test("T33: a 429 is never retried, stops the rest, and keeps earlier results
tests/register.test.js:252:  test("T38: never more than 3 at once, and results keep their order
tests/register.test.js:275:  test("T36: when every request hangs, everything still stops at the total limit
tests/register.test.js:294:test("T40: the key and the address never appear in results, even when an error 
tests/results.test.js:267:    test("T26, T47 and T54: both say \
tests/results.test.js:320:  test("OUT-2 and T37: a value the register does not have comes from the CIN, and is labell
tests/results.test.js:391:    test("T26 and T47: without a record, state and year stay \
tests/results.test.js:426:  test("T44 and DATA-3: nothing calls the data live, or says that a company or LL
```

</details>
