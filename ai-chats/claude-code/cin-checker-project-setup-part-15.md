# CIN Checker project setup, part 15

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 18:02:56 IST to 30 December 2026, 18:16:36 IST |
| Contains | 1 user messages, 10 replies, 47 tool calls |

[All conversations](../README.md) · [Part 14](cin-checker-project-setup-part-14.md) · [Part 16](cin-checker-project-setup-part-16.md)

---

## User message 69 · 30 December 2026, 18:02:56 IST



<pasted_content id="54b1">
The final documentation corrections are approved. We are now moving to the pre-commit review for the `hosting-test` branch.

I want you to prepare the exact set of files that should be committed, but **do not stage or commit anything yet**.

### 1. Review the complete changes

- Inspect every modified and untracked file.
- Compare the changes against the approved requirements in `docs/requirements.md`.
- Check that implementation, tests, documentation and deployment configuration are consistent.
- Identify accidental changes, unrelated edits, missing files, generated files, secrets or debugging code.
- Do not silently modify anything during this review.

### 2. Explicit exclusions

These must never be included in the commit:

- `ai-chats/claude-code/`
- `scripts/export_claude_chats.py`
- `.env`
- Any API key, secret, credential or private chat export.

Do not delete or modify these files.

### 3. Git and branch safety

- Confirm the current branch is `hosting-test`.
- Confirm `main` remains at `be87d0a`.
- Confirm no files are currently staged.
- Do not switch branches.
- Do not stage, commit, push, merge or deploy.
- Do not modify Vercel settings or contact data.gov.in.

### 4. Final report

Provide:

1. Every file you recommend committing, with a brief reason.
2. Every file you recommend excluding, with a reason.
3. Any concerns, inconsistencies or unresolved issues.
4. The complete proposed commit diff, grouped by file.
5. Confirmation that no secrets or private files are included.
6. Complete `git status --short --branch`.
7. Confirmation that `main` and Production remain untouched.

**Important:** Do not stage anything. Do not commit anything. Do not push or deploy. Stop after presenting the review and wait for my explicit approval.
</pasted_content id="54b1">


### Claude · 30 December 2026, 18:03:20 IST

I'll treat this as a strictly read-only review: nothing in the project gets written, and my notes stay in the scratchpad. First, the baseline, the full list of files, and how large the proposed commit is.

<details>
<summary>Tool call 788 · Bash: Record the baseline and list every changed, untracked and ignored file · 18:03:25</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/pre"; date "+%A %d %B %Y %H:%M %Z"; { git ls-files; git ls-files --others --exclude-standard; } | sort -u > "$S/pre/files.txt"; xargs -d '\n' sha256sum < "$S/pre/files.txt" > "$S/pre/before.sha"; diff "$S/doc/after.sha" "$S/pre/before.sha" && echo "files: identical to the end of the last report"; { sha256sum .env; find .git/logs .git/refs -type f -exec sha256sum {} +; sha256sum .git/index .git/HEAD .git/config; } | sort -k2 > "$S/pre/private-before.sha"; diff "$S/doc/private-after.sha" "$S/pre/private-before.sha" && echo "private files and Git records: identical to the end of the last report"; echo "=== branch and refs"; git branch --show-current; for r in HEAD main origin/main origin/hosting-test; do echo "$r $(git rev-parse --short $r)"; done; git branch -vv; git stash list | wc -l | sed 's/$/ stashes/'; echo "staged: $(git diff --cached --name-only | wc -l)"; echo "=== status, with every untracked file"; git status --short --branch --untracked-files=all; echo "=== ignored files that exist"; git status --short --ignored --untracked-files=normal | grep '^!!'; echo "=== .gitignore"; cat .gitignore
```

**description:** `Record the baseline and list every changed, untracked and ignored file`

</details>

<details>
<summary>Tool call 789 · Bash: Measure every change and list all committed files and settings · 18:03:28</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; echo "=== commits on this branch that main does not have"; git log --oneline main..HEAD; git diff --stat main HEAD; echo "=== size of each change against the last commit"; git diff --numstat HEAD 2>/dev/null; echo "--- new files (lines, bytes)"; git ls-files --others --exclude-standard | while IFS= read -r f; do printf "%6s lines %8s bytes  %s\n" "$(wc -l < "$f")" "$(wc -c < "$f")" "$f"; done; echo "=== all committed files"; git ls-files; echo "=== file modes and settings"; git diff --summary HEAD 2>/dev/null; git config --get core.autocrlf; git config --get core.filemode; ls -la .gitattributes .vercelignore .env.example .nvmrc .node-version 2>&1 | sed 's/^ls: cannot access/missing:/'; ls .vercel 2>/dev/null
```

**description:** `Measure every change and list all committed files and settings`

</details>

<details>
<summary>Output of tool call 788 · 18:03:29</summary>

```text
Wednesday 30 December 2026 18:03 IST
files: identical to the end of the last report
private files and Git records: identical to the end of the last report
=== branch and refs
hosting-test
HEAD 451cfd7
main be87d0a
origin/main be87d0a
origin/hosting-test 451cfd7
* hosting-test 451cfd7 test: add temporary Mumbai hosting check
  main         be87d0a docs: add README
0 stashes
staged: 0
=== status, with every untracked file
## hosting-test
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
?? ai-chats/claude-code/cin-checker-full-chat.md
?? api/lookup.js
?? public/js/lookup.js
?? scripts/export_claude_chats.py
?? src/register.js
?? tests/app.test.js
?? tests/lookup-api.test.js
?? tests/lookup.test.js
?? tests/register.test.js
=== ignored files that exist
!! .env
=== .gitignore
# Installed packages (recreated by npm install)
node_modules/

# Generated output
dist/
build/
coverage/

# Secrets and local settings
.env
.env.*
!.env.example
.claude/settings.local.json

# Logs and operating system files
*.log
.DS_Store
Thumbs.db

# Note: ai-chats/ must stay tracked. The conversation logs are a deliverable.
```

</details>

<details>
<summary>Output of tool call 789 (error) · 18:03:32</summary>

```text
Exit code 2
=== commits on this branch that main does not have
451cfd7 test: add temporary Mumbai hosting check
 api/hosting-check.js | 82 ++++++++++++++++++++++++++++++++++++++++++++++++++++
 vercel.json          |  7 +++++
 2 files changed, 89 insertions(+)
=== size of each change against the last commit
15	5	CLAUDE.md
87	10	README.md
160	31	docs/architecture.md
107	13	docs/requirements.md
1	1	package.json
3	0	public/index.html
112	9	public/js/app.js
1	1	public/js/list.js
122	8	public/js/results.js
26	1	public/styles.css
26	0	scripts/dev-server.js
40	4	tests/dev-server.test.js
264	0	tests/results.test.js
2	1	vercel.json
--- new files (lines, bytes)
  3538 lines   180593 bytes  ai-chats/claude-code/cin-checker-full-chat.md
   131 lines     6085 bytes  api/lookup.js
    43 lines     2076 bytes  public/js/lookup.js
   419 lines    11745 bytes  scripts/export_claude_chats.py
   155 lines     6820 bytes  src/register.js
   493 lines    21097 bytes  tests/app.test.js
   418 lines    21847 bytes  tests/lookup-api.test.js
    94 lines     4673 bytes  tests/lookup.test.js
   312 lines    15396 bytes  tests/register.test.js
=== all committed files
.gitignore
CLAUDE.md
README.md
ai-chats/.gitkeep
api/hosting-check.js
docs/.gitkeep
docs/architecture.md
docs/requirements.md
docs/research.md
package.json
public/.gitkeep
public/index.html
public/js/app.js
public/js/codes.js
public/js/identifiers.js
public/js/list.js
public/js/results.js
public/styles.css
scripts/dev-server.js
src/.gitkeep
tests/.gitkeep
tests/dev-server.test.js
tests/identifiers.test.js
tests/list.test.js
tests/results.test.js
vercel.json
=== file modes and settings
true
false
missing: '.gitattributes': No such file or directory
missing: '.vercelignore': No such file or directory
missing: '.env.example': No such file or directory
missing: '.nvmrc': No such file or directory
missing: '.node-version': No such file or directory
```

</details>

### Claude · 30 December 2026, 18:03:43 IST

The proposed commit is 21 files: 14 modified and 7 new. I'll inspect them in groups, starting with the code that runs on Vercel and its configuration.

<details>
<summary>Tool call 790 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 18:03:44</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

</details>

<details>
<summary>Output of tool call 790 · 18:03:44</summary>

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
17	// The most that the details of one company or LLP may take in our reply (SEC-9). Those of Reliance take
18	// 153 bytes. A larger record is refused whole: it is never cut, and no part of it is shown.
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
105	  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("record_too_large");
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
<summary>Tool call 791 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js · 18:03:44</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\lookup.js`

</details>

<details>
<summary>Output of tool call 791 · 18:03:44</summary>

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

<details>
<summary>Tool call 792 · Bash: Read the configuration, small changes and the temporary hosting endpoint · 18:03:46</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; echo "=== vercel.json now"; cat vercel.json; echo; echo "=== diff"; git diff HEAD -- vercel.json package.json public/js/list.js public/index.html scripts/dev-server.js 2>/dev/null; echo "=== package.json now"; cat package.json; echo; echo "=== api/hosting-check.js (already committed)"; cat api/hosting-check.js
```

**description:** `Read the configuration, small changes and the temporary hosting endpoint`

</details>

<details>
<summary>Tool call 793 · Bash: Read the complete local development server · 18:03:47</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && cat scripts/dev-server.js
```

**description:** `Read the complete local development server`

</details>

<details>
<summary>Output of tool call 792 · 18:03:49</summary>

```text
=== vercel.json now
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["bom1"],
  "functions": {
    "api/hosting-check.js": { "maxDuration": 15 },
    "api/lookup.js": { "maxDuration": 40 }
  }
}

=== diff
diff --git a/package.json b/package.json
index aec16a2..41da12d 100644
--- a/package.json
+++ b/package.json
@@ -8,7 +8,7 @@
     "node": "24.x"
   },
   "scripts": {
-    "start": "node scripts/dev-server.js",
+    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
     "test": "node --test"
   }
 }
diff --git a/public/index.html b/public/index.html
index 9ae09fb..6f11edc 100644
--- a/public/index.html
+++ b/public/index.html
@@ -36,6 +36,7 @@
         <button id="example-button" class="button button-quiet" type="button">Try an example</button>
         <button id="check-button" class="button button-main" type="button">Check</button>
       </div>
+      <p class="privacy">Up to 25 valid numbers are sent through our server to data.gov.in, to look up names and other details. Nothing else you paste leaves your browser.</p>
       <noscript><p class="input-error">This page needs JavaScript. Please turn it on in your browser and reload.</p></noscript>
     </section>
 
@@ -47,6 +48,7 @@
       <h2 id="results-heading" tabindex="-1" aria-describedby="summary">Results</h2>
       <p id="summary" class="summary"></p>
       <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>
+      <p id="register-summary" class="register-summary" role="status"></p>
 
       <fieldset class="filter">
         <legend>Show</legend>
@@ -60,6 +62,7 @@
         <p id="progress" role="status"></p>
         <button id="more-button" class="button button-quiet" type="button" hidden></button>
       </div>
+      <p class="register-source">Details marked “From register” come from a dated copy of the Ministry of Corporate Affairs register, published on <a href="https://www.data.gov.in/">data.gov.in</a>. When checked on 29 December 2026, it had registrations up to 5 August 2026. Newer registrations and some older ones are missing, and details may have changed since. So “not found” does not mean that a company or LLP does not exist.</p>
     </section>
 
     <section class="anatomy" aria-labelledby="anatomy-heading">
diff --git a/public/js/list.js b/public/js/list.js
index 2748693..e10b7e9 100644
--- a/public/js/list.js
+++ b/public/js/list.js
@@ -6,7 +6,7 @@
 import { checkIdentifier, normalize } from "./identifiers.js";
 
 const MAX_INPUT_LENGTH = 50_000; // the same number as 50000
-const MAX_LOOKUPS = 25; // different valid identifiers, not lines
+export const MAX_LOOKUPS = 25; // different valid identifiers, not lines. Shared with the backend
 
 // \r\n comes first, so that a Windows line ending counts once, not twice (LIST-1).
 const LINE_ENDING = /\r\n|\r|\n/;
diff --git a/scripts/dev-server.js b/scripts/dev-server.js
index a9deae2..92bcf3d 100644
--- a/scripts/dev-server.js
+++ b/scripts/dev-server.js
@@ -5,7 +5,9 @@
 import { createServer } from "node:http";
 import { readFile, realpath } from "node:fs/promises";
 import { extname, resolve, sep } from "node:path";
+import { text } from "node:stream/consumers";
 import { fileURLToPath } from "node:url";
+import { POST as lookUp } from "../api/lookup.js";
 
 const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
 // realpath() gives the true location: it follows links and uses the real upper and lower case.
@@ -44,7 +46,31 @@ function send(response, status, headers, body) {
   response.end(body);
 }
 
+// Runs the real backend function, in the way that Vercel would.
+async function sendLookup(request, response) {
+  if (request.method !== "POST") {
+    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "POST" }, "Method not allowed");
+    return;
+  }
+  const reply = await lookUp(new Request("http://localhost/api/lookup", {
+    method: "POST",
+    headers: { "Content-Type": request.headers["content-type"] ?? "" },
+    body: await text(request),
+  }));
+  send(response, reply.status, Object.fromEntries(reply.headers), await reply.text());
+}
+
 const server = createServer(async (request, response) => {
+  if (request.url === "/api/lookup") {
+    try {
+      await sendLookup(request, response);
+    } catch (error) {
+      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
+      send(response, 500, { "Content-Type": PLAIN_TEXT }, "Something went wrong");
+    }
+    return;
+  }
+
   if (request.method !== "GET" && request.method !== "HEAD") {
     send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "GET, HEAD" }, "Method not allowed");
     return;
diff --git a/vercel.json b/vercel.json
index d219b94..49a9145 100644
--- a/vercel.json
+++ b/vercel.json
@@ -2,6 +2,7 @@
   "$schema": "https://openapi.vercel.sh/vercel.json",
   "regions": ["bom1"],
   "functions": {
-    "api/hosting-check.js": { "maxDuration": 15 }
+    "api/hosting-check.js": { "maxDuration": 15 },
+    "api/lookup.js": { "maxDuration": 40 }
   }
 }
=== package.json now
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

=== api/hosting-check.js (already committed)
// TEMPORARY: checks that Vercel's Mumbai servers can reach data.gov.in.
// It looks up one fixed company and ignores everything a visitor sends.
// Delete it after the hosting test. The real function will be api/lookup.js.

import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";

const TEST_CIN = "L17110MH1973PLC019786"; // Reliance Industries Limited
const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
const TIME_LIMIT_MS = 8000;

// Vercel calls this for GET requests to /api/hosting-check.
export async function GET() {
  // Work only on a preview, which needs a Vercel login. Anywhere else, pretend not to exist.
  if (process.env.VERCEL_ENV !== "preview") {
    return reply(404, { error: "Not found" });
  }

  const formatValid = checkIdentifier(TEST_CIN, currentYearInIndia()).valid;
  const startedAt = Date.now();
  const result = formatValid ? await lookUp(TEST_CIN) : noCompany("unavailable", "invalid_test_cin");

  // Only our own fixed reason is logged, never an error message or an address.
  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);

  return reply(200, {
    region: process.env.VERCEL_REGION ?? "unknown",
    cin: TEST_CIN,
    formatValid,
    outcome: result.outcome,
    reason: result.reason,
    companyName: result.companyName,
    companyStatus: result.companyStatus,
    durationMs: Date.now() - startedAt,
  });
}

async function lookUp(cin) {
  const apiKey = process.env.DATA_GOV_IN_API_KEY;
  if (!apiKey) return noCompany("unavailable", "key_missing");

  // This address contains the key, so it must never be logged or returned.
  const address = new URL(REGISTER_ADDRESS);
  address.search = new URLSearchParams({ "api-key": apiKey, format: "json", "filters[CIN]": cin, limit: "1" });

  try {
    const response = await fetch(address, {
      signal: AbortSignal.timeout(TIME_LIMIT_MS),
      redirect: "error", // never follow a redirect, which could send the key to another site
    });
    if (response.status === 429) return noCompany("rate_limited", "too_many_requests");
    if (!response.ok) return noCompany("unavailable", `http_${response.status}`);
    return readRecord(await response.json(), cin);
  } catch (error) {
    // The error's message could contain the address, so we use only its type.
    if (error?.name === "TimeoutError") return noCompany("unavailable", "timeout");
    if (error instanceof SyntaxError) return noCompany("unavailable", "unreadable_reply");
    return noCompany("unavailable", "connection_failed");
  }
}

function readRecord(body, cin) {
  if (body?.status !== "ok" || !Array.isArray(body.records)) return noCompany("unavailable", "unexpected_reply");
  if (body.records.length === 0) return noCompany("not_found", null);

  const record = body.records[0];
  if (record?.CIN !== cin) return noCompany("unavailable", "different_company");
  return {
    outcome: "found",
    reason: null,
    companyName: String(record.CompanyName ?? ""),
    companyStatus: String(record.CompanyStatus ?? ""),
  };
}

// The result when there is no company to show: what happened, then why.
function noCompany(outcome, reason) {
  return { outcome, reason, companyName: null, companyStatus: null };
}

function reply(status, body) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
```

</details>

<details>
<summary>Output of tool call 793 · 18:03:49</summary>

```text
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
```

</details>

**Progress note · 18:04:00**

I found one item: the comment in public/js/lookup.js still claims nothing should be running after 60 seconds, which contradicts our corrected docs. I'm leaving it as is and moving on to the page code.



<details>
<summary>Tool call 794 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js · 18:04:00</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js`

</details>

<details>
<summary>Tool call 795 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js · 18:04:00</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js`

</details>

<details>
<summary>Output of tool call 794 · 18:04:01</summary>

```text
1	// Connects the page: reads the text box, checks it, and shows the results.
2	// The rules are in identifiers.js and list.js. The wording is in results.js.
3	// lookup.js asks our backend about the register, after the format results are on the page.
4	// Everything is added with textContent, so pasted text can never run as HTML (SEC-6).
5	
6	import { currentYearInIndia } from "./identifiers.js";
7	import { checkList } from "./list.js";
8	import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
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
45	// page was opened, whatever is in the text box now. The page does not ask about these again (UX-4).
46	const registerResults = new Map();
47	
48	// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
49	// them, but our backend may still be working on them, so they are not sent again (UX-10).
50	const inOpenRequests = new Set();
51	
52	textBox.addEventListener("input", safely(handleTextChange));
53	checkButton.addEventListener("click", safely(checkOnce));
54	exampleButton.addEventListener("click", safely(fillExample));
55	moreButton.addEventListener("click", safely(showMore));
56	find("filter-all").addEventListener("change", safely(applyFilter));
57	attentionFilter.addEventListener("change", safely(applyFilter));
58	
59	// Wraps a function so that an unexpected error becomes a plain message.
60	// Results are hidden too, because they may be only half drawn.
61	function safely(action) {
62	  return async () => {
63	    try {
64	      await action();
65	    } catch (error) {
66	      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
67	      showInputError(UNEXPECTED_PROBLEM);
68	    }
69	  };
70	}
71	
72	// ---------- Checking ----------
73	
74	// Pressing the button again does nothing until the first press has finished.
75	async function checkOnce() {
76	  if (isBusy()) return;
77	  isDrawing = true;
78	  updateCheckButton();
79	  try {
80	    check();
81	    await nextPaint();
82	  } finally {
83	    isDrawing = false;
84	    updateCheckButton();
85	  }
86	}
87	
88	// Changed text can be checked straight away. Only text that still waits for the register cannot.
89	function isBusy() {
90	  const isWaiting = (entry) => registerResults.get(entry.normalized) === WAITING;
91	  return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));
92	}
93	
94	function updateCheckButton() {
95	  const busy = isBusy();
96	  checkButton.disabled = busy;
97	  checkButton.textContent = busy ? "Checking…" : "Check";
98	}
99	
100	function check() {
101	  // The year is worked out on every check, because a page can stay open past New Year.
102	  const text = textBox.value;
103	  const { error, entries, identifiersToLookUp } = checkList(text, currentYearInIndia());
104	  if (error) {
105	    showInputError(error.message);
106	    return;
107	  }
108	
109	  clearInputError();
110	  // Answers are kept while the page is open, so correcting one line does not look up
111	  // the others again. Failed lookups are forgotten, so they get another try.
112	  registerResults.forEach(({ outcome }, identifier) => {
113	    if (outcome === "unavailable") registerResults.delete(identifier);
114	  });
115	  allEntries = entries;
116	  showSummary();
117	  find("filter-all").checked = true;
118	  applyFilter();
119	
120	  checkedText = text; // only now, because everything above has worked
121	  setOutdated(false);
122	  results.hidden = false;
123	  resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
124	  resultsHeading.focus({ preventScroll: true });
125	
126	  // Not awaited, so the format results never wait for the register (REL-2).
127	  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
128	}
129	
130	function nextPaint() {
131	  return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
132	}
133	
134	// The user's text is never changed or removed (UX-3).
135	function showInputError(message) {
136	  clearResults();
137	  inputError.textContent = message;
138	  inputError.hidden = false;
139	  textBox.setAttribute("aria-invalid", "true");
140	  textBox.focus();
141	}
142	
143	function clearInputError() {
144	  inputError.hidden = true;
145	  inputError.textContent = "";
146	  textBox.removeAttribute("aria-invalid");
147	}
148	
149	// Old results stay while the user corrects the text, because they list the mistakes to fix.
150	// The browser fires "input" for typing, pasting, cutting and undoing, but not for our own changes.
151	function handleTextChange() {
152	  clearInputError();
153	  if (!results.hidden) setOutdated(textBox.value !== checkedText);
154	  updateCheckButton();
155	}
156	
157	function setOutdated(isOutdated) {
158	  find("outdated-notice").hidden = !isOutdated;
159	  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
160	}
161	
162	// Lookups that are still running carry on, and their answers are remembered.
163	function clearResults() {
164	  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back
165	  setOutdated(false);
166	  results.hidden = true;
167	  resultList.replaceChildren();
168	  updateCheckButton();
169	}
170	
171	function fillExample() {
172	  const wouldLoseText = textBox.value.trim() !== "" && textBox.value !== EXAMPLE;
173	  if (wouldLoseText && !window.confirm("Replace your text with the example?")) return;
174	  textBox.value = EXAMPLE;
175	  clearInputError();
176	  clearResults();
177	  textBox.focus();
178	}
179	
180	// ---------- The register ----------
181	
182	// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
183	// are in a request that is still open, and this check will share its answer. So the page never has two
184	// open requests for the same identifier, and two replies can never disagree about it (UX-4).
185	// After a lost connection the browser may still repeat a request by itself. We cannot prevent that.
186	async function startLookup(identifiers) {
187	  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
188	  for (const identifier of unanswered) registerResults.set(identifier, WAITING);
189	
190	  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
191	  if (needed.length === 0) return;
192	  for (const identifier of needed) inOpenRequests.add(identifier);
193	
194	  // After the time limit the page stops waiting, so the user can go on. The request stays open.
195	  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
196	  const answers = await lookUpRegister(needed); // never throws, and always ends
197	  clearTimeout(timer);
198	  for (const identifier of needed) inOpenRequests.delete(identifier);
199	  saveAnswers(answers);
200	}
201	
202	function saveAnswers(answers) {
203	  for (const answer of answers) registerResults.set(answer.identifier, answer);
204	  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
205	  showAnswers(answers.map((answer) => answer.identifier));
206	}
207	
208	// Fills in the entries on the page that were waiting for these answers. There may be none, because
209	// the user may have checked something else since. Entries drawn later will use registerResults.
210	function showAnswers(identifiers) {
211	  const isAnswered = (entry) => identifiers.includes(entry.normalized);
212	  if (!allEntries.some(isAnswered)) return;
213	
214	  showRegisterSummary();
215	  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
216	    if (isAnswered(entry)) fillEntry(resultList.children[position], entry);
217	  });
218	}
219	
220	function showRegisterSummary() {
221	  find("register-summary").textContent = summarizeRegister(allEntries, registerResults);
222	}
223	
224	// ---------- Showing results ----------
225	
226	function showSummary() {
227	  const formatNumber = (number) => number.toLocaleString("en-US");
228	  find("summary").textContent = summarize(allEntries);
229	  showRegisterSummary();
230	  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
231	  find("filter-attention-text").textContent =
232	    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
233	}
234	
235	// Filters every entry, then starts again from the first 100 matches (UX-7).
236	function applyFilter() {
237	  matchingEntries = filterEntries(allEntries, attentionFilter.checked);
238	  shownCount = 0;
239	  resultList.replaceChildren();
240	  find("nothing-to-show").hidden = matchingEntries.length > 0;
241	  showNextEntries();
242	}
243	
244	// Builds the next group away from the page, then adds it in one step (UX-6).
245	function showNextEntries() {
246	  const group = document.createDocumentFragment();
247	  const entries = getNextEntries(matchingEntries, shownCount);
248	  for (const entry of entries) group.append(drawEntry(entry));
249	  resultList.append(group);
250	  shownCount += entries.length;
251	
252	  const [shown, total] = [shownCount, matchingEntries.length].map((number) => number.toLocaleString("en-US"));
253	  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";
254	
255	  const next = getNextEntries(matchingEntries, shownCount).length;
256	  moreButton.hidden = next === 0;
257	  moreButton.textContent = `Show ${next} more`;
258	}
259	
260	// Moves the keyboard position to the first new result, because the button may disappear.
261	function showMore() {
262	  const firstNew = shownCount;
263	  showNextEntries();
264	  resultList.children[firstNew].focus({ preventScroll: true });
265	}
266	
267	function drawEntry(entry) {
268	  const item = createElement("li", `result result-${getStatus(entry).name}`);
269	  item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
270	  fillEntry(item, entry);
271	  return item;
272	}
273	
274	// Also used to fill an entry again when the register replies. The <li> itself stays,
275	// so the keyboard position is not lost.
276	function fillEntry(item, entry) {
277	  const result = registerResults.get(entry.normalized);
278	  item.replaceChildren();
279	
280	  const head = createElement("div", "result-head");
281	  head.append(createElement("span", "result-line", `Line ${entry.line}`));
282	  // <bdi> keeps right-to-left text from affecting the text around it.
283	  const shownText = createElement("bdi", "result-text");
284	  appendVisible(shownText, getShownText(entry));
285	  head.append(shownText);
286	  if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
287	  head.append(drawStatus(getStatus(entry)));
288	  item.append(head);
289	  if (shownText.querySelector(".invisible-character")) {
290	    item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
291	  }
292	
293	  if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));
294	
295	  const register = getRegister(entry, result);
296	  if (register) item.append(drawRegister(register));
297	
298	  const details = getDetails(entry, result);
299	  item.append(drawDetails(details), ...drawSources(details));
300	  if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
301	}
302	
303	function drawRegister({ state, details, messages }) {
304	  const box = createElement("div", `register register-${state}`);
305	  if (details.length > 0) box.append(drawDetails(details), ...drawSources(details));
306	  for (const message of messages) box.append(createElement("p", "", message));
307	  return box;
308	}
309	
310	function drawStatus({ name, label }) {
311	  const status = createElement("span", "result-status");
312	  const symbol = createElement("span", "result-symbol", STATUS_SYMBOLS[name]);
313	  symbol.ariaHidden = "true"; // screen readers read the label instead
314	  status.append(symbol, label);
315	  return status;
316	}
317	
318	function drawMessages(messages, className, prefix = "") {
319	  const list = createElement("ul", className);
320	  for (const { message } of messages) {
321	    const line = createElement("li", "", prefix);
322	    appendVisible(line, message); // a message can quote what the user typed
323	    list.append(line);
324	  }
325	  return list;
326	}
327	
328	// Adds text to an element, with a marked code in place of each invisible character (UX-9).
329	function appendVisible(element, text) {
330	  for (const part of splitInvisible(text)) {
331	    element.append(part.invisible ? createElement("span", "invisible-character", part.text) : part.text);
332	  }
333	}
334	
335	function drawDetails(details) {
336	  const list = createElement("dl", "result-details");
337	  for (const { label, value, note } of details) {
338	    const row = document.createElement("div");
339	    const description = createElement("dd", "", value);
340	    if (note) description.append(createElement("small", "", note));
341	    row.append(createElement("dt", "", label), description);
342	    list.append(row);
343	  }
344	  return list;
345	}
346	
347	// Says once where the details came from, such as "Decoded from CIN: listing, state" (DATA-1).
348	function drawSources(details) {
349	  const sources = new Set(details.map((detail) => detail.source).filter((source) => source !== null));
350	  return [...sources].map((source) => {
351	    const labels = details.filter((detail) => detail.source === source).map((detail) => detail.label.toLowerCase());
352	    return createElement("p", "result-source", `${source}: ${labels.join(", ")}`);
353	  });
354	}
355	
356	function createElement(tag, className, text = "") {
357	  const element = document.createElement(tag);
358	  if (className) element.className = className;
359	  element.textContent = text;
360	  return element;
361	}
362	
```

</details>

<details>
<summary>Output of tool call 795 · 18:04:01</summary>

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
138	  if (result.reason === "record_too_large") { // waiting does not make it smaller, so never suggest that (ST-5)
139	    return { state: "unavailable", details, messages: [
140	      "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue.",
141	    ] };
142	  }
143	  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
144	  return { state: "unavailable", details, messages: [
145	    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
146	  ] };
147	}
148	
149	// Details that LLPs do not have never count as missing (ST-3).
150	function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
151	  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
152	  return expected.some((value) => !value);
153	}
154	
155	// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
156	// results is a Map from identifier to lookup result.
157	export function summarizeRegister(entries, results) {
158	  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
159	  const count = (state) => states.filter((other) => other === state).length;
160	
161	  const waiting = count("waiting");
162	  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;
163	
164	  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
165	  const parts = Object.entries(labels)
166	    .filter(([state]) => count(state) > 0)
167	    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
168	  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up
169	
170	  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
171	  return `Register: ${parts.join(", ")}.${reassurance}`;
172	}
173	
174	// ---------- Showing entries ----------
175	
176	// The entry as the user typed it, without blank characters at the ends, and shortened
177	// if it is very long (IN-12). entry.original itself is never changed.
178	export function getShownText({ original, normalized }) {
179	  // normalize() removes only the ends and keeps the length of the rest. So we need
180	  // only find where the text starts. Its own rule decides what counts as blank.
181	  let start = 0;
182	  while (start < original.length && normalize(original[start]) === "") start++;
183	  const text = original.slice(start, start + normalized.length);
184	
185	  const characters = [...text]; // by character, so an emoji is never cut in half
186	  if (characters.length <= MAX_SHOWN_CHARACTERS) return text;
187	  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
188	}
189	
190	// Characters that look like nothing or like an ordinary space: control and formatting
191	// characters, unusual spaces, and others such as U+2800. An ordinary space is not included.
192	const INVISIBLE = /((?! )[\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800])/u;
193	
194	// Splits text into parts for the page. An invisible character becomes its code, so that the
195	// user can see it (UX-9). This is only for display: the text that is checked never changes.
196	export function splitInvisible(text) {
197	  // The brackets in INVISIBLE make split() keep the characters it splits at.
198	  return text.split(INVISIBLE).filter((part) => part !== "").map((part) => {
199	    if (!INVISIBLE.test(part)) return { text: part, invisible: false };
200	    const code = part.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
201	    return { text: `U+${code}`, invisible: true };
202	  });
203	}
204	
205	export function needsAttention(entry) {
206	  return !entry.valid || entry.warnings.length > 0;
207	}
208	
209	// Always give this ALL the entries, not only those on the page (UX-7).
210	export function filterEntries(entries, onlyNeedsAttention) {
211	  return onlyNeedsAttention ? entries.filter(needsAttention) : entries;
212	}
213	
214	// The next group to add to the page, after those already there (UX-6).
215	export function getNextEntries(entries, alreadyShown) {
216	  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
217	}
218	
219	// Such as "4 entries: 2 with a valid format, 2 with an invalid format. 1 repeat." (ST-4)
220	// Always give this ALL the entries. Repeats and warnings overlap with the other counts,
221	// so they come after the full stop.
222	export function summarize(entries) {
223	  const count = (matches) => entries.filter(matches).length;
224	  const valid = count((entry) => getStatus(entry).name === "valid");
225	  const invalid = count((entry) => getStatus(entry).name === "invalid");
226	  const unsupported = count((entry) => getStatus(entry).name === "unsupported");
227	  const repeats = count((entry) => entry.sameAsLine !== null);
228	  const warned = count((entry) => entry.warnings.length > 0);
229	
230	  const statuses = [];
231	  if (valid > 0) statuses.push(`${formatNumber(valid)} with a valid format`);
232	  if (invalid > 0) statuses.push(`${formatNumber(invalid)} with an invalid format`);
233	  if (unsupported > 0) statuses.push(`${formatNumber(unsupported)} not supported`);
234	
235	  let summary = `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}: ${statuses.join(", ")}.`;
236	  if (repeats > 0) summary += ` ${formatNumber(repeats)} ${repeats === 1 ? "repeat" : "repeats"}.`;
237	  if (warned > 0) summary += ` ${formatNumber(warned)} with a warning.`;
238	  return summary;
239	}
240	
241	function formatNumber(number) {
242	  return number.toLocaleString("en-US");
243	}
244	
```

</details>

<details>
<summary>Tool call 796 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html · 18:04:01</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html`

</details>

<details>
<summary>Output of tool call 796 · 18:04:01</summary>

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
<summary>Tool call 797 · Bash: Read the style changes, and the lines removed from the page code · 18:04:02</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; git diff HEAD -- public/styles.css 2>/dev/null; echo "=================== what app.js looked like in the last commit, removed lines only"; git diff -U0 HEAD -- public/js/app.js public/js/results.js 2>/dev/null | grep -E '^(-[^-]|diff)'
```

**description:** `Read the style changes, and the lines removed from the page code`

</details>

<details>
<summary>Output of tool call 797 · 18:04:05</summary>

```text
diff --git a/public/styles.css b/public/styles.css
index ea1a71f..47bdf57 100644
--- a/public/styles.css
+++ b/public/styles.css
@@ -122,6 +122,7 @@ textarea:focus-visible { outline-offset: -3px; }
 
 .checker-actions { display: grid; gap: 0.625rem; padding: 0.875rem 1rem 1rem; }
 .hint { color: var(--muted); font-size: 0.9375rem; }
+.privacy { padding: 0 1rem 1rem; color: var(--muted); font-size: 0.8125rem; }
 
 .button {
   min-height: 2.875rem; /* 46px, easy to tap (MOB-5) */
@@ -134,6 +135,7 @@ textarea:focus-visible { outline-offset: -3px; }
 }
 .button-main { background: var(--orchid); color: #fff; }
 .button-main:hover { background: var(--orchid-dark); }
+.button:disabled { opacity: 0.6; cursor: default; }
 .button-quiet { background: #fff; color: var(--orchid-dark); }
 .button-quiet:hover { background: var(--lilac); }
 
@@ -154,6 +156,10 @@ h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.015em; }
 
 .summary { margin-top: 0.375rem; font-size: 1.0625rem; font-weight: 600; }
 .format-note { margin-top: 0.25rem; color: var(--muted); }
+.register-summary { margin-top: 0.75rem; font-weight: 600; }
+.register-summary:empty { display: none; }
+.register-source { margin-top: 1.25rem; color: var(--muted); font-size: 0.875rem; }
+.register-source a { color: var(--orchid-dark); }
 
 .filter {
   display: flex;
@@ -220,12 +226,30 @@ h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.015em; }
   color: var(--warn);
 }
 
+/* What the register says. Room for three lines, so that little moves when the reply arrives. */
+.register {
+  min-height: 5.75rem;
+  margin-top: 0.625rem;
+  padding: 0.375rem 0 0.375rem 0.5rem;
+  border-left: 3px solid var(--line);
+  color: var(--muted);
+  font-size: 0.9375rem;
+  overflow-wrap: anywhere;
+}
+.register-found { border-color: var(--orchid); color: var(--ink); }
+
 .result-details { margin-top: 0.625rem; }
 /* The value sits beside its label, or below it when enlarged text leaves too little room. */
 .result-details > div { display: flex; flex-wrap: wrap; gap: 0 0.75rem; padding: 0.3rem 0; }
 .result-details dt { flex: 0 1 9rem; color: var(--muted); font-size: 0.875rem; }
 .result-details dd { flex: 1 1 6rem; min-width: 0; overflow-wrap: anywhere; }
 .result-source, .result-hidden-note { margin-top: 0.375rem; color: var(--muted); font-size: 0.8125rem; }
+/* The name and status, one above the other at every width. The name stands out. */
+.register .result-details { display: block; margin: 0; }
+.register .result-details > div { display: flex; padding: 0; align-items: baseline; }
+.register .result-details dt { flex: 0 1 3.5rem; } /* the value still moves below when there is little room */
+.register-found .result-details > div:first-child dd { font-size: 1.0625rem; font-weight: 700; }
+.register .result-source { margin: 0; }
 .result-details small { display: block; color: var(--muted); font-size: 0.8125rem; line-height: 1.35; }
 
 .more { display: grid; justify-items: center; gap: 0.625rem; padding-top: 1rem; color: var(--muted); }
@@ -264,8 +288,9 @@ h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.015em; }
   .result-status { order: 0; }
 
   /* Fixed columns, so that the same detail lines up from one result to the next. */
-  .result-details { display: grid; grid-template-columns: 1fr 1fr 1.1fr 1.2fr 1.7fr; gap: 1rem; }
+  .result-details { display: grid; grid-template-columns: 1fr 1fr 1.1fr 1.2fr 1.7fr; gap: 0.375rem 1rem; }
   .result-details > div { display: block; padding: 0; }
+  .result-details > div:nth-child(6) { grid-column: 5; } /* the register's class, under the company type */
   .result-details > div:only-child { grid-column: 1 / -1; display: flex; align-items: baseline; }
   .result-details dt { flex: none; }
 
=================== what app.js looked like in the last commit, removed lines only
diff --git a/public/js/app.js b/public/js/app.js
-// The button stays off until the results are on screen, so a double click checks once (UX-4).
-  checkButton.disabled = true;
-    checkButton.disabled = false;
-  const { error, entries } = checkList(text, currentYearInIndia());
-  const status = getStatus(entry);
-  const item = createElement("li", `result result-${status.name}`);
-  head.append(drawStatus(status));
-  const details = getDetails(entry);
-  return item;
diff --git a/public/js/results.js b/public/js/results.js
-export function getDetails({ kind, valid, decoded }) {
-    const note = "An LLPIN does not contain this.";
-      detail("State", "Not available", null, note),
-      detail("Year of incorporation", "Not available", null, note),
-  return [
-    detail("Listing", listing, DECODED),
-    detail("State", state.name ?? notKnown(state.code), DECODED),
-    detail("Year of incorporation", year.code, DECODED),
```

</details>

### Claude · 30 December 2026, 18:04:17 IST

The page code matches its comments and has no debugging code. Now the tests, in full.

<details>
<summary>Tool call 798 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 18:04:18</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

</details>

<details>
<summary>Output of tool call 798 · 18:04:18</summary>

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
<summary>Tool call 799 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 18:04:18</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

</details>

<details>
<summary>Output of tool call 799 · 18:04:18</summary>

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
<summary>Tool call 800 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js · 18:04:19</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup.test.js`

</details>

<details>
<summary>Output of tool call 800 · 18:04:19</summary>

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
82	  // When the page may ask again, the backend has stopped, even if the request took a while to arrive.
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

<details>
<summary>Tool call 801 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\app.test.js · 18:04:19</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\app.test.js`

</details>

<details>
<summary>Output of tool call 801 · 18:04:19</summary>

```text
1	// Run with: npm test
2	// Runs the real app.js on a pretend page, because Node has no browser. The pretend page has
3	// only what app.js uses, so the design and real browsers still need checking by hand.
4	// fetch() is replaced, so no request is sent.
5	
6	import { afterEach, beforeEach, describe, mock, test } from "node:test";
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
33	
34	// The page has long time limits. passTime() moves them forward, so that no test waits 35 seconds.
35	// Short timers are used only for drawing, and stay real.
36	const realTimeout = globalThis.setTimeout;
37	mock.timers.enable({ apis: ["setTimeout"] });
38	const mockTimeout = globalThis.setTimeout;
39	globalThis.setTimeout = (run, delay = 0) => (delay < 1_000 ? realTimeout(run, delay) : mockTimeout(run, delay));
40	function passTime(milliseconds) {
41	  mock.timers.tick(milliseconds);
42	  return settle();
43	}
44	
45	await import("../public/js/app.js");
46	
47	const textBox = elements.identifiers;
48	const button = elements["check-button"];
49	const CIN = "L17110MH1973PLC019786";
50	const LLPIN = "AAA-0565";
51	const record = { name: "A COMPANY", status: "Active", listing: null, state: "Goa", year: 2010, dateIsWrong: false, companyClass: null };
52	const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });
53	
54	let problems = []; // what app.js reports in the console, which should be nothing
55	console.error = (message) => problems.push(message);
56	
57	let requests; // the lookups sent to our backend: { identifiers, signal, answer(reply), fail() }
58	beforeEach(async () => {
59	  type("");
60	  await press(); // an empty check clears whatever the last test left behind
61	  requests = [];
62	  globalThis.fetch = (address, { body, signal }) => new Promise((resolve, reject) => {
63	    const { identifiers } = JSON.parse(body);
64	    signal.addEventListener("abort", () => reject(signal.reason));
65	    requests.push({
66	      identifiers,
67	      signal,
68	      answer: (reply = Response.json({ results: identifiers.map(found) })) => { resolve(reply); return settle(); },
69	      fail: () => { reject(new TypeError("Failed to fetch")); return settle(); },
70	    });
71	  });
72	});
73	
74	// Nothing cancels a lookup, so any that are left would reach their time limits during another test.
75	afterEach(async () => {
76	  await Promise.all(requests.map((request) => request.answer()));
77	  assert.deepEqual(problems.splice(0), []);
78	});
79	
80	// Waits until replies have been handled. It counts turns of Node's event loop, not milliseconds,
81	// so a busy computer cannot make a test fail.
82	async function settle() {
83	  for (let turn = 0; turn < 20; turn++) await new Promise((done) => setImmediate(done));
84	}
85	function type(text) {
86	  textBox.value = text;
87	  textBox.listeners.input();
88	}
89	// Like a real browser, a button that is off ignores the click. Ends when the results are drawn.
90	async function press() {
91	  if (!button.disabled) await button.listeners.click();
92	}
93	const shownResults = () => elements["result-list"].textContent;
94	
95	// Each test uses its own numbers, because the page remembers the answers it already has.
96	describe("UX-4: the page never sends the same submission twice while it is running", () => {
97	  test("repeated clicks during a slow lookup send one request", async () => {
98	    type("U74999DL2020PTC000001\nU74999DL2020PTC000002");
99	    for (let click = 0; click < 5; click++) await press();
100	    assert.equal(requests.length, 1);
101	    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
102	
103	    await requests[0].answer();
104	    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
105	    assert.match(shownResults(), /A COMPANY/);
106	  });
107	
108	  test("clicks that arrive before the button is turned off are ignored too", async () => {
109	    type("U74999DL2020PTC000003");
110	    await Promise.all(Array.from({ length: 5 }, () => button.listeners.click()));
111	    await button.listeners.click();
112	    assert.equal(requests.length, 1);
113	  });
114	
115	  test("adding a blank line does not send the same numbers again", async () => {
116	    type("U74999DL2020PTC000004\nU74999DL2020PTC000005");
117	    await press();
118	    type("U74999DL2020PTC000004\n\n U74999DL2020PTC000005 ");
119	    await press();
120	    assert.equal(requests.length, 1);
121	    await requests[0].answer();
122	    assert.equal(shownResults().match(/A COMPANY/g).length, 2);
123	    assert.equal(button.disabled, false);
124	  });
125	});
126	
127	// A, B and so on are numbers. Each test uses new ones, because the page remembers its answers.
128	describe("UX-4: the page never asks again about a number that is being looked up", () => {
129	  let next = 1;
130	  const newNumbers = (count) => Array.from({ length: count }, () => `U74999MH2021PTC${String(next++).padStart(6, "0")}`);
131	  const ownerOf = (number) => `OWNER OF ${number}`; // a different name for each number, so a mix-up would show
132	  const answer = (request) => request.answer(Response.json({
133	    results: request.identifiers.map((number) => ({ ...found(number), record: { ...record, name: ownerOf(number) } })),
134	  }));
135	  const check = (...lines) => { type(lines.join("\n")); return press(); };
136	
137	  const sent = () => requests.map((request) => request.identifiers);
138	  const summary = () => elements["register-summary"].textContent;
139	  // The drawn parts themselves, to show that nothing was drawn again.
140	  const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
141	  // What the user sees: the owner or state of each entry, and the button.
142	  function page() {
143	    assert.equal(button.disabled, button.textContent === "Checking…");
144	    const states = { waiting: /Checking the register…/, failed: /could not be retrieved/, "not checked": /lookup limit reached/ };
145	    const entries = elements["result-list"].children.map(({ textContent }) => textContent.match(/OWNER OF \w{21}/)?.[0]
146	      ?? Object.keys(states).find((state) => states[state].test(textContent)));
147	    return [entries, button.textContent];
148	  }
149	
150	  test("1. A, then B, then A again while A is running", async () => {
151	    const [a, b] = newNumbers(2);
152	    await check(a);
153	    await check(b);
154	    await check(a);
155	    assert.deepEqual(sent(), [[a], [b]]);
156	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
157	
158	    await answer(requests[1]); // B is no longer on the page
159	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
160	    await answer(requests[0]);
161	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
162	  });
163	
164	  test("2. A, then an empty box, then A again", async () => {
165	    const [a] = newNumbers(1);
166	    await check(a);
167	    await check("");
168	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
169	    await check(a);
170	    assert.deepEqual(sent(), [[a]]);
171	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
172	    await answer(requests[0]);
173	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
174	  });
175	
176	  test("2. the same, when the answer arrives while the box is empty", async () => {
177	    const [a] = newNumbers(1);
178	    await check(a);
179	    await check("");
180	    await answer(requests[0]);
181	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]); // old results do not come back
182	    await check(a);
183	    assert.deepEqual(sent(), [[a]]);
184	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]); // remembered, so shown at once
185	  });
186	
187	  test("3. A, then A and B: only B is asked about, and each answer reaches its own entry", async () => {
188	    const [a, b] = newNumbers(2);
189	    await check(a);
190	    await check(a, b);
191	    assert.deepEqual(sent(), [[a], [b]]);
192	    assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);
193	
194	    await answer(requests[0]);
195	    assert.deepEqual(page(), [[ownerOf(a), "waiting"], "Checking…"]);
196	    assert.equal(summary(), "Checking the register for 1 entry…");
197	    await answer(requests[1]);
198	    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
199	    assert.equal(summary(), "Register: 2 found.");
200	  });
201	
202	  test("4. A, then B, and B finishes first", async () => {
203	    const [a, b] = newNumbers(2);
204	    await check(a);
205	    await check(b);
206	    await answer(requests[1]);
207	    assert.deepEqual(page(), [[ownerOf(b)], "Check"]);
208	
209	    // A late answer for something else. Nothing is even drawn again, so a screen reader stays quiet.
210	    const before = drawn();
211	    await answer(requests[0]);
212	    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
213	    drawn().forEach((children, position) => assert.equal(children, before[position]));
214	
215	    await check(a);
216	    assert.deepEqual(sent(), [[a], [b]]);
217	    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
218	  });
219	
220	  test("5. A, then B, and A fails: B is not affected, and A can be tried again", async () => {
221	    const [a, b] = newNumbers(2);
222	    await check(a);
223	    await check(b);
224	    await requests[0].fail();
225	    assert.deepEqual(page(), [["waiting"], "Checking…"]);
226	    await answer(requests[1]);
227	    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
228	
229	    await check(a, b);
230	    assert.deepEqual(sent(), [[a], [b], [a]]);
231	    await answer(requests[2]);
232	    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
233	  });
234	
235	  test("5. A fails after the user has come back to it", async () => {
236	    const [a, b] = newNumbers(2);
237	    await check(a);
238	    await check(b);
239	    await check(a);
240	    await requests[0].fail();
241	    assert.deepEqual(page(), [["failed"], "Check"]);
242	    await press();
243	    assert.deepEqual(sent(), [[a], [b], [a]]);
244	  });
245	
246	  test("6. the same numbers after the lookup has finished: nothing is asked again", async () => {
247	    const [a, b, c] = newNumbers(3);
248	    await check(a, b);
249	    await answer(requests[0]);
250	    await press();
251	    await check(b, a);
252	    assert.deepEqual(sent(), [[a, b]]);
253	    assert.deepEqual(page(), [[ownerOf(b), ownerOf(a)], "Check"]);
254	    await check(a, b, c);
255	    assert.deepEqual(sent(), [[a, b], [c]]); // a new number is still looked up
256	  });
257	
258	  test("IN-11: each check still covers at most 25 numbers, including those that are running", async () => {
259	    const numbers = newNumbers(60);
260	    await check(...numbers.slice(0, 25));
261	    await check(...numbers.slice(20)); // 40 numbers. The first 5 are running, so 20 are new
262	    assert.deepEqual(sent(), [numbers.slice(0, 25), numbers.slice(25, 45)]);
263	    for (const request of requests) await answer(request);
264	    assert.deepEqual(page(), [[...numbers.slice(20, 45).map(ownerOf), ...Array(15).fill("not checked")], "Check"]);
265	  });
266	
267	  test("a number past the limit of 25 shows the lookup that an earlier check started", async () => {
268	    const [early, ...others] = newNumbers(26);
269	    await check(early);
270	    await check(...others, early);
271	    assert.deepEqual(sent(), [[early], others]);
272	    assert.equal(page()[0][25], "waiting"); // not "not checked", because we are asking
273	    await answer(requests[0]);
274	    assert.equal(page()[0][25], ownerOf(early));
275	  });
276	
277	  test("T87: answers also reach entries that are not on the page yet", async () => {
278	    const [a, b] = newNumbers(2);
279	    await check(a, ...Array(99).fill("WRONG"), b, a);
280	    await answer(requests[0]);
281	    assert.equal(page()[0].length, 100);
282	    await elements["more-button"].listeners.click();
283	    assert.deepEqual(page()[0].filter(Boolean), [ownerOf(a), ownerOf(b), ownerOf(a)]);
284	  });
285	
286	  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {
287	    const [a] = newNumbers(1);
288	    await check(a);
289	    await elements["example-button"].listeners.click();
290	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
291	    await answer(requests[0]);
292	    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
293	  });
294	
295	  // The backend does not stop when the page stops waiting. So the request stays open, and trying
296	  // again must not make the backend do the same work twice.
297	  describe("UX-10: no reply within 35 seconds", () => {
298	    test("the page stops waiting, says so, and can be used again", async () => {
299	      const [a] = newNumbers(1);
300	      await check(a);
301	      await passTime(34_999);
302	      assert.deepEqual(page(), [["waiting"], "Checking…"]);
303	      await passTime(1);
304	      assert.deepEqual(page(), [["failed"], "Check"]);
305	      assert.equal(summary(), "Register: 1 unavailable. The format results above are not affected.");
306	      assert.match(shownResults(), /Valid format.*could not be retrieved right now\. Try again in a few minutes\./);
307	      assert.equal(requests[0].signal.aborted, false); // we do not assume that the backend has stopped
308	    });
309	
310	    test("trying again does not repeat the lookup, and the late answer is used", async () => {
311	      const [a] = newNumbers(1);
312	      await check(a);
313	      await passTime(35_000);
314	      await press();
315	      assert.deepEqual(page(), [["waiting"], "Checking…"]);
316	      await answer(requests[0]);
317	      assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
318	      assert.deepEqual(sent(), [[a]]);
319	    });
320	
321	    test("a late answer is shown even if the user does nothing, and is remembered", async () => {
322	      const [a] = newNumbers(1);
323	      await check(a);
324	      await passTime(35_000);
325	      await answer(requests[0]);
326	      assert.deepEqual([...page(), summary()], [[ownerOf(a)], "Check", "Register: 1 found."]);
327	      await press();
328	      assert.deepEqual(sent(), [[a]]);
329	    });
330	
331	    test("a late answer does not touch newer results", async () => {
332	      const [a, b] = newNumbers(2);
333	      await check(a);
334	      await passTime(35_000);
335	      await check(b);
336	      await answer(requests[1]);
337	      const before = drawn();
338	      await answer(requests[0]);
339	      assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
340	      drawn().forEach((children, position) => assert.equal(children, before[position]));
341	
342	      await check(a, b);
343	      assert.deepEqual(sent(), [[a], [b]]);
344	      assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
345	    });
346	
347	    test("trying again with another number asks only about that one", async () => {
348	      const [a, b] = newNumbers(2);
349	      await check(a);
350	      await passTime(35_000);
351	      await check(a, b);
352	      assert.deepEqual(sent(), [[a], [b]]);
353	      assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);
354	      await answer(requests[1]);
355	      assert.deepEqual(page(), [["waiting", ownerOf(b)], "Checking…"]);
356	      await answer(requests[0]);
357	      assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
358	    });
359	
360	    test("nothing waits for ever: after 60 seconds the request is closed, and the next try asks again", async () => {
361	      const [a] = newNumbers(1);
362	      await check(a);
363	      await passTime(35_000);
364	      await press();
365	      await passTime(24_999);
366	      assert.deepEqual([...page(), requests[0].signal.aborted], [["waiting"], "Checking…", false]);
367	      await passTime(1);
368	      assert.deepEqual([...page(), requests[0].signal.aborted], [["failed"], "Check", true]);
369	      await answer(requests[0]); // too late, so it changes nothing
370	      assert.deepEqual(page(), [["failed"], "Check"]);
371	
372	      await press();
373	      assert.deepEqual(sent(), [[a], [a]]);
374	      await answer(requests[1]);
375	      assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
376	    });
377	
378	    test("if the connection then fails, the next try asks again", async () => {
379	      const [a] = newNumbers(1);
380	      await check(a);
381	      await passTime(35_000);
382	      await requests[0].fail();
383	      assert.deepEqual(page(), [["failed"], "Check"]);
384	      await press();
385	      assert.deepEqual(sent(), [[a], [a]]);
386	    });
387	
388	    test("an answer in time ends both limits", async () => {
389	      const [a] = newNumbers(1);
390	      await check(a);
391	      await answer(requests[0]);
392	      const before = drawn();
393	      await passTime(60_000);
394	      assert.deepEqual([...page(), requests[0].signal.aborted], [[ownerOf(a)], "Check", false]);
395	      drawn().forEach((children, position) => assert.equal(children, before[position]));
396	    });
397	  });
398	});
399	
400	describe("the button always comes back", () => {
401	  const endings = {
402	    "no connection": (request) => request.fail(),
403	    "the backend crashes": (request) => request.answer(new Response("", { status: 500 })),
404	    "a reply that makes no sense": (request) => request.answer(new Response("<html>")),
405	    "a reply that cannot be drawn": (request) => request.answer(Response.json({ results: request.identifiers.map((identifier) => ({ identifier, outcome: "found", record: 5 })) })),
406	  };
407	  let number = 100;
408	  for (const [name, end] of Object.entries(endings)) {
409	    test(name, async () => {
410	      type(`U74999DL2020PTC000${number++}`);
411	      await press();
412	      assert.equal(button.disabled, true);
413	      await end(requests[0]);
414	      assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
415	      assert.match(shownResults(), /Valid format/);
416	    });
417	  }
418	
419	  test("after a failed lookup, pressing Check tries again", async () => {
420	    type("U74999DL2020PTC000200");
421	    await press();
422	    await requests[0].fail();
423	    assert.match(shownResults(), /could not be retrieved/);
424	    await press();
425	    assert.equal(requests.length, 2);
426	    await requests[1].answer();
427	    assert.match(shownResults(), /A COMPANY/);
428	  });
429	
430	  test("a reply that breaks the drawing", async () => {
431	    type("U74999DL2020PTC000201");
432	    await press();
433	    const name = { toString: 1, valueOf: 1 }; // cannot become text, so drawing it throws an error
434	    await requests[0].answer(Response.json({ results: [{ identifier: requests[0].identifiers[0], outcome: "found", record: { name } }] }));
435	    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
436	    assert.equal(problems.splice(0).length, 1);
437	  });
438	
439	  test("entries with nothing to look up turn it off only while they are drawn", async () => {
440	    type("hello");
441	    const drawing = button.listeners.click();
442	    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
443	    await drawing;
444	    assert.deepEqual([requests.length, button.disabled], [0, false]);
445	  });
446	});
447	
448	test("T89: different text can be checked straight away, and only its answers are shown", async () => {
449	  type(CIN);
450	  await press();
451	  assert.equal(button.disabled, true);
452	  type(LLPIN);
453	  assert.equal(button.disabled, false); // changed text does not have to wait
454	  await press();
455	  assert.deepEqual(requests.map((request) => request.identifiers), [[CIN], [LLPIN]]);
456	
457	  await requests[0].answer(); // for the older check: remembered, but not shown
458	  assert.doesNotMatch(shownResults(), /A COMPANY/);
459	  assert.equal(button.disabled, true); // the newer one is still running
460	  await requests[1].answer();
461	  assert.match(shownResults(), /AAA-0565.*A COMPANY/);
462	  assert.equal(button.disabled, false);
463	});
464	
465	test("a new number added during a lookup is looked up too", async () => {
466	  const [first, second] = ["U74999DL2020PTC000401", "U74999DL2020PTC000402"];
467	  type(first);
468	  await press();
469	  type(`${first}\n${second}`);
470	  await press();
471	  assert.deepEqual(requests.map((request) => request.identifiers), [[first], [second]]);
472	  for (const request of requests) await request.answer();
473	  assert.equal(shownResults().match(/A COMPANY/g).length, 2);
474	  assert.doesNotMatch(shownResults(), /Checking the register/);
475	});
476	
477	test("T90: checking again asks only for what failed", async () => {
478	  const [first, second] = ["U74999DL2020PTC000301", "U74999DL2020PTC000302"];
479	  type(`${first}\n${second}`);
480	  await press();
481	  await requests[0].answer(Response.json({ results: [found(first)] }));
482	  await press();
483	  assert.deepEqual(requests[1].identifiers, [second]);
484	  await requests[1].answer();
485	});
486	
487	test("the format results are on the page before the register replies", async () => {
488	  type("L17110MH1973PLC019787");
489	  await press();
490	  assert.match(shownResults(), /Valid format.*Checking the register….*Maharashtra/);
491	  await requests[0].answer();
492	  assert.match(shownResults(), /Goa.*The CIN indicates the state as Maharashtra\./);
493	});
494	
```

</details>

**Progress note · 18:04:27**

The tests use only made-up keys, but one comment in tests/lookup.test.js repeats the outdated claim I flagged earlier. I'm reviewing the two changed test files next, then the documents in full.



<details>
<summary>Tool call 802 · Bash: Read the changes in the two committed test files · 18:04:27</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; git diff HEAD -- tests/dev-server.test.js 2>/dev/null; git diff -U1 HEAD -- tests/results.test.js 2>/dev/null
```

**description:** `Read the changes in the two committed test files`

</details>

<details>
<summary>Tool call 803 · Bash: Read the requirements, part 1 · 18:04:28</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && sed -n '1,260p' docs/requirements.md
```

**description:** `Read the requirements, part 1`

</details>

<details>
<summary>Tool call 804 · Bash: Read the requirements, part 2 · 18:04:29</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && sed -n '260,565p' docs/requirements.md
```

**description:** `Read the requirements, part 2`

</details>

<details>
<summary>Output of tool call 802 · 18:04:30</summary>

```text
diff --git a/tests/dev-server.test.js b/tests/dev-server.test.js
index 223f212..0af438b 100644
--- a/tests/dev-server.test.js
+++ b/tests/dev-server.test.js
@@ -16,25 +16,34 @@ const SERVER_FILE = fileURLToPath(new URL("../scripts/dev-server.js", import.met
 const PAGE = "<!DOCTYPE html><p>₹ test page</p>"; // ₹ takes 3 bytes, so bytes and characters differ
 const SCRIPT = "export const test = true;";
 const SECRET = "MADE-UP SECRET";
+// Stands in for the real backend function, and sends back what it received.
+const FAKE_LOOKUP = `export async function POST(request) {
+  const body = await request.text();
+  if (body === "crash") throw new Error("${SECRET}");
+  return Response.json({ method: request.method, type: request.headers.get("content-type"), body }, { status: 202 });
+}`;
 
 let folder;
 let server;
 let port;
+let errors = ""; // what the server printed as errors
 
 before(async () => {
   folder = await mkdtemp(join(tmpdir(), "cin-checker-"));
-  for (const name of ["scripts", "public/js", "outside"]) await mkdir(join(folder, name), { recursive: true });
+  for (const name of ["scripts", "public/js", "api", "outside"]) await mkdir(join(folder, name), { recursive: true });
   await copyFile(SERVER_FILE, join(folder, "scripts/dev-server.js"));
   await writeFile(join(folder, "package.json"), '{ "type": "module" }');
   await writeFile(join(folder, "public/index.html"), PAGE);
   await writeFile(join(folder, "public/js/app.js"), SCRIPT);
+  await writeFile(join(folder, "api/lookup.js"), FAKE_LOOKUP);
   // Files outside public/ that must never be served.
   for (const name of ["secret.js", ".env", "outside/secret.js"]) await writeFile(join(folder, name), SECRET);
 
   // Windows may give the drive letter as c: or C:. The server must work with either.
   const script = join(folder, "scripts/dev-server.js").replace(/^[A-Z]:/, (drive) => drive.toLowerCase());
-  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "inherit"] });
+  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "pipe"] });
   const [output] = await once(server.stdout, "data");
+  server.stderr.on("data", (part) => { errors += part; });
   port = Number(String(output).match(/localhost:(\d+)/)[1]);
 }, { timeout: 10_000 }); // so a server that cannot start fails the tests, not hangs them
 
@@ -47,8 +56,8 @@ after(async () => {
 });
 
 // fetch() would tidy "/../" before sending it, so this sends the path exactly as given.
-async function send(method, path) {
-  const outgoing = request({ host: "127.0.0.1", port, method, path, agent: false }).end();
+async function send(method, path, content, extraHeaders = {}) {
+  const outgoing = request({ host: "127.0.0.1", port, method, path, headers: extraHeaders, agent: false }).end(content);
   const [response] = await once(outgoing, "response");
   let body = "";
   response.setEncoding("utf8");
@@ -111,6 +120,33 @@ describe("other methods", () => {
   }
 });
 
+describe("/api/lookup", () => {
+  test("POST runs the backend function and returns its reply", async () => {
+    const { status, headers, body } = await send("POST", "/api/lookup", '{"identifiers":["₹"]}', { "Content-Type": "application/json" });
+    assert.equal(status, 202);
+    assert.equal(headers["content-type"], "application/json");
+    assert.deepEqual(JSON.parse(body), { method: "POST", type: "application/json", body: '{"identifiers":["₹"]}' });
+  });
+
+  test("other methods are refused", async () => {
+    for (const method of ["GET", "PUT", "DELETE"]) {
+      const { status, headers } = await send(method, "/api/lookup");
+      assert.equal(status, 405);
+      assert.equal(headers.allow, "POST");
+    }
+  });
+
+  test("a crash does not stop the server or show the error's text", async () => {
+    const { status, body } = await send("POST", "/api/lookup", "crash");
+    assert.equal(status, 500);
+    assert.equal(body, "Something went wrong");
+    assert.equal((await send("GET", "/")).status, 200);
+    assert.doesNotMatch(errors, new RegExp(SECRET));
+  });
+
+  test("the backend's own file is never served", () => assertNotFound("/api/lookup.js"));
+});
+
 describe("files outside public/ are never served", () => {
   const cases = [
     ["plain", ["/../secret.js", "/../.env", "/js/../../secret.js"]],
diff --git a/tests/results.test.js b/tests/results.test.js
index a0ac901..2405c55 100644
--- a/tests/results.test.js
+++ b/tests/results.test.js
@@ -6,2 +6,3 @@ import { describe, test } from "node:test";
 import assert from "node:assert/strict";
+import { readFile } from "node:fs/promises";
 import { checkList } from "../public/js/list.js";
@@ -11,2 +12,3 @@ import {
   getNextEntries,
+  getRegister,
   getShownText,
@@ -16,2 +18,3 @@ import {
   summarize,
+  summarizeRegister,
 } from "../public/js/results.js";
@@ -227,2 +230,263 @@ describe("T87: showing 100 results at a time", () => {
 
+describe("the register", () => {
+  const REGISTER = "From register";
+  const DECODED = "Decoded from CIN";
+  const found = (changes = {}) => ({
+    outcome: "found",
+    reason: null,
+    record: { name: "A COMPANY", status: "Active", listing: "Listed", state: "Maharashtra", year: 1973, dateIsWrong: false, companyClass: "Public", ...changes },
+  });
+  const foundLlp = (changes = {}) => found({ listing: null, companyClass: null, state: "Haryana", year: 2010, ...changes });
+  const notFound = { outcome: "not_found", reason: null, record: null };
+  const failed = { outcome: "unavailable", reason: "error", record: null };
+  const rateLimited = { outcome: "unavailable", reason: "rate_limited", record: null };
+  const tooLarge = { outcome: "unavailable", reason: "record_too_large", record: null };
+  const MISSING_DETAILS = "We found this record, but some details are missing from the register.";
+
+  const registerOf = (line, result) => getRegister(checkOne(line), result);
+  const detailWith = (line, result, label) => getDetails(checkOne(line), result).find((detail) => detail.label === label);
+  const pastLimit = (line) => check(...cins(25), line).at(-1); // the 26th different identifier
+  const bothAre = (value) => [
+    { label: "Name", value, source: null, note: null },
+    { label: "Status", value, source: null, note: null },
+  ];
+
+  describe("name and status", () => {
+    test("DATA-1: both are labelled \"From register\"", () => {
+      for (const [line, result] of [[CIN, found()], [LLPIN, foundLlp()]]) {
+        assert.deepEqual(registerOf(line, result), {
+          state: "found",
+          details: [
+            { label: "Name", value: "A COMPANY", source: REGISTER, note: null },
+            { label: "Status", value: "Active", source: REGISTER, note: null },
+          ],
+          messages: [],
+        });
+      }
+    });
+
+    test("T26, T47 and T54: both say \"Not available\" when there is no record", () => {
+      for (const line of [CIN, LLPIN]) {
+        for (const result of [notFound, failed, rateLimited, tooLarge]) {
+          assert.deepEqual(registerOf(line, result).details, bothAre("Not available"));
+        }
+      }
+    });
+
+    test("T6: both say \"Not checked\" past the limit, never \"Not available\"", () => {
+      for (const line of [CIN, LLPIN]) {
+        const { state, details, messages } = getRegister(pastLimit(line));
+        assert.equal(state, "not_checked");
+        assert.deepEqual(details, bothAre("Not checked"));
+        assert.deepEqual(messages, ["Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it."]);
+      }
+    });
+
+    test("ST-1: while waiting, nothing is said to be missing", () => {
+      assert.deepEqual(registerOf(CIN), { state: "waiting", details: [], messages: ["Checking the register…"] });
+    });
+
+    test("a name or status that the record does not have is \"Not available\", without a source", () => {
+      const { details, messages } = registerOf(CIN, found({ name: null, status: null }));
+      assert.deepEqual(details, bothAre("Not available"));
+      assert.deepEqual(messages, [MISSING_DETAILS]);
+    });
+  });
+
+  describe("OUT-3: where the register and the CIN differ, the register's value comes first", () => {
+    const cases = [
+      ["T28: year", "U14107ML2006PTC008239", { year: 2008 }, "Year of incorporation", "2008", "The CIN indicates the year as 2006."],
+      ["state", CIN, { state: "Goa" }, "State", "Goa", "The CIN indicates the state as Maharashtra."],
+      ["listing", CIN, { listing: "Unlisted" }, "Listing", "Unlisted", "The CIN indicates the listing as Listed."],
+      ["listing, the other way round", "U14107ML2006PTC008239", { listing: "Listed" }, "Listing", "Listed", "The CIN indicates the listing as Unlisted."],
+      ["a state code we do not know", WARNED, { state: "Goa" }, "State", "Goa", "The CIN indicates the state as code XX."],
+    ];
+    for (const [name, line, changes, label, value, note] of cases) {
+      test(name, () => assert.deepEqual(detailWith(line, found(changes), label), { label, value, source: REGISTER, note }));
+    }
+
+    test("a future year in the CIN keeps its warning (CIN-18)", () => {
+      const line = "U74999DL2099PTC123456";
+      assert.equal(detailWith(line, found({ year: 2009 }), "Year of incorporation").note, "The CIN indicates the year as 2099.");
+      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
+    });
+
+    test("the same value needs no note, however \"and\" is written", () => {
+      for (const { source, note } of getDetails(checkOne(CIN), found()).slice(1, 4)) assert.deepEqual([source, note], [REGISTER, null]);
+      const state = detailWith("U74999JK2020PTC123456", found({ state: "Jammu and Kashmir" }), "State");
+      assert.deepEqual([state.value, state.note], ["Jammu and Kashmir", null]);
+    });
+  });
+
+  test("OUT-2 and T37: a value the register does not have comes from the CIN, and is labelled so", () => {
+    const blank = found({ listing: null, state: null, year: null });
+    const values = getDetails(checkOne(CIN), blank).slice(1, 4);
+    assert.deepEqual(values.map(({ value }) => value), ["Listed", "Maharashtra", "1973"]);
+    for (const { source, note } of values) assert.deepEqual([source, note], [DECODED, null]);
+    assert.deepEqual(registerOf(CIN, blank).messages, [MISSING_DETAILS]);
+  });
+
+  describe("OUT-4: the register's class and the decoded type", () => {
+    test("both are shown, each with its own source", () => {
+      const line = "U74999DL2020NPL123456";
+      const result = found({ companyClass: "Private" });
+      const type = detailWith(line, result, "Company type");
+      assert.deepEqual([type.value, type.source], ["Not-for-profit (Section 8) company", DECODED]);
+      assert.deepEqual(detailWith(line, result, "Class in the register"), { label: "Class in the register", value: "Private", source: REGISTER, note: null });
+    });
+
+    test("both are shown when they disagree, or when the type code is not known", () => {
+      const values = (line) => [detailWith(line, found(), "Company type").value, detailWith(line, found(), "Class in the register").value];
+      assert.deepEqual(values("U74999DL2020PTC123456"), ["Private limited company", "Public"]);
+      assert.deepEqual(values("U74999DL2020PLN123456"), ["Not known (code PLN)", "Public"]);
+    });
+
+    test("a blank class is \"Not available\"", () => {
+      const { value, source, note } = detailWith(CIN, found({ companyClass: null }), "Class in the register");
+      assert.deepEqual([value, source, note], ["Not available", null, "The register does not give this."]);
+    });
+
+    test("there is no class for an LLP, or without a record", () => {
+      assert.equal(detailWith(LLPIN, foundLlp(), "Class in the register"), undefined);
+      for (const result of [undefined, notFound, failed]) assert.equal(detailWith(CIN, result, "Class in the register"), undefined);
+    });
+  });
+
+  describe("OUT-5: a register date that is not usable", () => {
+    const wrongDate = { year: null, dateIsWrong: true };
+
+    test("T29: shows the CIN's year with its warning, and explains why", () => {
+      const line = "U99999DL9999PLC905030";
+      assert.deepEqual(detailWith(line, found(wrongDate), "Year of incorporation"), {
+        label: "Year of incorporation",
+        value: "9999",
+        source: DECODED,
+        note: "The register's date is not usable, so this year comes from the CIN.",
+      });
+      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
+      assert.deepEqual(registerOf(line, found(wrongDate)).messages, [MISSING_DETAILS]);
+    });
+
+    test("an LLP has no year to use instead", () => {
+      const { value, source, note } = detailWith(LLPIN, foundLlp(wrongDate), "Year of incorporation");
+      assert.deepEqual([value, source, note], ["Not available", null, "The register's date is not usable."]);
+    });
+
+    test("nothing about an LLP says that a detail comes from a CIN", () => {
+      for (const result of [undefined, foundLlp(), foundLlp(wrongDate), foundLlp({ year: null }), notFound, failed, tooLarge]) {
+        assert.doesNotMatch(JSON.stringify([getDetails(checkOne(LLPIN), result), registerOf(LLPIN, result)]), /\bCIN\b/);
+      }
+    });
+  });
+
+  describe("LLPs", () => {
+    test("T24: state and year come from the register, and nothing counts as missing (ST-3)", () => {
+      const [, listing, state, year] = getDetails(checkOne(LLPIN), foundLlp());
+      assert.equal(listing.value, "Not applicable to LLPs");
+      assert.deepEqual(state, { label: "State", value: "Haryana", source: REGISTER, note: null });
+      assert.deepEqual(year, { label: "Year of incorporation", value: "2010", source: REGISTER, note: null });
+      assert.deepEqual(registerOf(LLPIN, foundLlp()).messages, []);
+      assert.equal(detailWith(LLPIN, foundLlp({ state: null }), "State").note, "The register does not give this.");
+    });
+
+    test("T26 and T47: without a record, state and year stay \"Not available\"", () => {
+      for (const result of [undefined, notFound, failed, tooLarge]) {
+        assert.deepEqual(getDetails(checkOne(LLPIN), result), getDetails(checkOne(LLPIN)));
+      }
+    });
+
+    test("ST-2: past the limit, state and year are \"Not checked\"", () => {
+      const [, listing, state, year, type] = getDetails(pastLimit(LLPIN)).map(({ value }) => value);
+      assert.deepEqual([listing, state, year, type], ["Not applicable to LLPs", "Not checked", "Not checked", "LLP"]);
+    });
+
+    test("an answer from an earlier check is used, even past the limit", () => {
+      assert.equal(getRegister(pastLimit(LLPIN), foundLlp()).state, "found");
+      assert.equal(getDetails(pastLimit(LLPIN), notFound)[2].value, "Not available");
+    });
+  });
+
+  test("T25: \"not found\" never says that the company does not exist", () => {
+    const { state, messages } = registerOf(CIN, notFound);
+    assert.equal(state, "not_found");
+    assert.deepEqual(messages, ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."]);
+    assert.deepEqual(getDetails(checkOne(CIN), notFound), getDetails(checkOne(CIN))); // everything the CIN says stays
+  });
+
+  test("T27: explains the missing Chhattisgarh companies", () => {
+    assert.match(registerOf("L27106CT1999PLC013756", notFound).messages[1], /no Chhattisgarh companies/);
+  });
+
+  test("a failed lookup is \"unavailable\", never \"not found\", and says if there were too many requests", () => {
+    assert.equal(registerOf(CIN, failed).state, "unavailable");
+    assert.deepEqual(registerOf(CIN, failed).messages, ["The format is valid, but registration information could not be retrieved right now. Try again in a few minutes."]);
+    assert.deepEqual(registerOf(CIN, rateLimited).messages, ["The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes."]);
+    for (const result of [failed, rateLimited]) assert.doesNotMatch(registerOf(CIN, result).messages.join(), /not found|exist|invalid/i);
+  });
+
+  test("T95: a record that is too large keeps everything from the CIN, and nothing suggests waiting", () => {
+    const { state, messages } = registerOf(CIN, tooLarge);
+    assert.equal(state, "unavailable");
+    assert.deepEqual(messages, ["The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue."]);
+    assert.doesNotMatch(messages.join(), /minute|later|right now|not found|exist|invalid/i);
+    assert.deepEqual(getDetails(checkOne(CIN), tooLarge), getDetails(checkOne(CIN)));
+    assert.equal(summarizeRegister(check(CIN), new Map([[CIN, tooLarge]])), "Register: 1 unavailable. The format results above are not affected.");
+  });
+
+  test("T44 and DATA-3: nothing calls the data live, or says that a company or LLP does not exist", async () => {
+    const page = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
+    const results = [undefined, { outcome: "waiting" }, found(), found({ name: null, year: null, dateIsWrong: true }), foundLlp(), notFound, failed, rateLimited, tooLarge];
+    const words = [CIN, LLPIN, "L27106CT1999PLC013756"].flatMap((line) => (
+      results.map((result) => JSON.stringify([registerOf(line, result), getDetails(checkOne(line), result)]))));
+
+    for (const text of [page, ...words]) {
+      assert.doesNotMatch(text, /\blive\b|real-time|\bcurrent\b|up to date/i);
+      const rest = text.replace(/does not mean (that )?(a|the) company or LLP does not exist/g, "");
+      assert.doesNotMatch(rest, /exist/i);
+    }
+  });
+
+  test("ST-1: an entry past the limit is waiting too, if an earlier check has asked about it", () => {
+    for (const line of [CIN, LLPIN]) assert.equal(getRegister(pastLimit(line), { outcome: "waiting" }).state, "waiting");
+    assert.equal(summarizeRegister(check(CIN), new Map([[CIN, { outcome: "waiting" }]])), "Checking the register for 1 entry…");
+  });
+
+  test("shows which entries are waiting, and which are past the limit", () => {
+    const entries = check(...cins(26), cin(1), cin(26));
+    const states = entries.map((entry) => getRegister(entry).state);
+    assert.deepEqual(states, [...Array(25).fill("waiting"), "not_checked", "waiting", "not_checked"]);
+  });
+
+  test("entries that are not valid have nothing from the register", () => {
+    for (const line of [INVALID, FOREIGN, "hello"]) assert.equal(registerOf(line, failed), null);
+  });
+
+  test("VAL-2: no lookup result changes the format result", () => {
+    const entry = checkOne(CIN);
+    const before = structuredClone(entry);
+    for (const result of [found(), notFound, failed, rateLimited, tooLarge]) {
+      getRegister(entry, result);
+      getDetails(entry, result);
+      assert.deepEqual(getStatus(entry), { name: "valid", label: "Valid format" });
+      assert.equal(needsAttention(entry), false);
+    }
+    assert.deepEqual(entry, before);
+  });
+
+  test("the summary counts every outcome separately, including repeats", () => {
+    const entries = check(...cins(26), cin(1), INVALID);
+    assert.equal(summarizeRegister(entries, new Map()), "Checking the register for 26 entries…");
+    assert.equal(summarizeRegister(check(CIN), new Map()), "Checking the register for 1 entry…");
+
+    const results = new Map(cins(25).map((identifier) => [identifier, found()]));
+    assert.equal(summarizeRegister(entries, results), "Register: 26 found, 1 not checked.");
+    results.set(cin(2), notFound).set(cin(3), failed);
+    assert.equal(
+      summarizeRegister(entries, results),
+      "Register: 24 found, 1 not found, 1 unavailable, 1 not checked. The format results above are not affected.",
+    );
+    assert.equal(summarizeRegister(check(INVALID, "hello"), new Map()), "");
+  });
+});
+
 describe("summarize", () => {
```

</details>

<details>
<summary>Output of tool call 804 · 18:04:30</summary>

```text
- **CIN-17 (MUST) [D]** "Future" is judged using the current year **in India (IST)**. Servers often use UTC, which is 5½ hours behind. Without this rule, new CINs would get a false warning in the first hours of 2027.
- **CIN-18 (MUST) [D]** Every CIN with a valid format keeps its decoded year as a number, including future years such as 2099 and very old ones such as 1073. The warning explains the problem. The year is never hidden or changed.
- **1850 is an assumption.** The oldest CIN year in our sample is 1905 [R 2.5]. The limit is only meant to catch impossible years.

### 4.3 Known state codes

| Codes | State or UT | Codes | State or UT | Codes | State or UT |
|---|---|---|---|---|---|
| AN | Andaman & Nicobar Islands | HP | Himachal Pradesh | NL | Nagaland |
| AP | Andhra Pradesh | HR | Haryana | OR, OD | Odisha |
| AR | Arunachal Pradesh | JH | Jharkhand | PB | Punjab |
| AS | Assam | JK | Jammu & Kashmir | PY | Puducherry |
| BR | Bihar | KA | Karnataka | RJ | Rajasthan |
| CH | Chandigarh | KL | Kerala | SK | Sikkim |
| CT | Chhattisgarh | LD | Lakshadweep | TG, TS | Telangana |
| DD | Daman & Diu | LH | Ladakh | TN, TZ | Tamil Nadu |
| DL, DC | Delhi | MH, PN, MR, ME | Maharashtra | TR | Tripura |
| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, UW | Uttar Pradesh |
| GA | Goa | MN | Manipur | UR, UT | Uttarakhand |
| GJ | Gujarat | MP | Madhya Pradesh | WB, WR | West Bengal |
| | | MZ | Mizoram | | |

Source: [R 2.3, 11.12].

- **`CT` is supported, but not officially confirmed.** A real listed company from Raipur uses it in its CIN, `L27106CT1999PLC013756` [R 11.11], and a published secondary list agrees [R 2.3]. We found no official MCA list of state codes.
- **`CG` is treated as unknown.** Only one published list gives it, so it gives a warning and no state is shown.

### 4.4 Known company type codes

| Code | Meaning shown | Code | Meaning shown |
|---|---|---|---|
| PTC | Private limited company | SGC | State government company |
| PLC | Public limited company | FTC | Private subsidiary of a foreign company |
| OPC | One Person Company | GAP | Public guarantee and association company |
| NPL | Not-for-profit (Section 8) company | GAT | Private guarantee and association company |
| GOI | Union government company | ULT | Private company with unlimited liability |

Source: [R 2.4].

**`NPL` (MUST) [D]:** the code appears in the register, but its meaning comes from secondary sources only. Whenever the meaning is shown, also show this note: "This meaning comes from secondary sources, not from official data."

`ULL`, `FLC` and `PLN` have unconfirmed meanings, so they give a warning and **no meaning is shown**.

## 5. LLPIN validation

| ID | Level | Rule | Error code | Source |
|---|---|---|---|---|
| LLP-1 | MUST | Exactly 3 letters, a hyphen, 4 digits | `LLPIN_FORMAT` | [R 3] |
| LLP-2 | MUST | If only the hyphen is missing, say so and suggest the corrected form | `LLPIN_HYPHEN` | [D] |
| LLP-3 | MUST | If another kind of dash was used, such as `–`, say that a plain hyphen is needed | `LLPIN_HYPHEN` | [D] |
| LLP-4 | MUST | Do not decode state, year or anything else from an LLPIN | n/a | [R 3] |
| LLP-6 | MUST | If there are spaces in place of the hyphen, or around it, the entry is **invalid**. Say so and suggest the corrected form. Never remove the spaces automatically, and keep the original entry | `LLPIN_HYPHEN` | [D] |
| LLP-7 | MUST | For any other LLPIN error, name **every** part that is wrong (the first part, the hyphen, the last part) and show what was actually entered | `LLPIN_FORMAT` | [A] "exactly what is wrong", [D] |

### 5.1 LLP details that need a lookup

An LLPIN is only a reference number, so most details must come from the register:

| Detail | From the LLPIN alone | From the register | If not found or unavailable |
|---|---|---|---|
| Valid format, and errors | Yes | n/a | Still shown |
| Company or LLP | Yes: LLP | n/a | Still shown |
| Name | No | Yes | Not available |
| State | **No** | Yes | Not available |
| Year of incorporation | **No** | Yes, from the registration date | Not available |
| Listed/unlisted | No | No. The field is empty for LLPs | Not applicable to LLPs |
| Company type | LLP | No. The field is empty for LLPs | LLP |
| Status, such as Active | No | Yes | Not available |

**LLP-5 (MUST) [D]** "Not available" and "Not applicable" are different. **Not available** means the detail exists but we could not get it. **Not applicable** means LLPs do not have it.

### 5.2 Basis

This format matched all 146 LLPs in our sample, but **we found no official definition of it**.

Suggested corrections are shown to the user, never applied automatically.

## 6. API lookup behaviour

| ID | Level | Requirement | Source |
|---|---|---|---|
| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |

**What each API response means:**

| Response | Retry once? | Result |
|---|---|---|
| Success with one matching record | No | Record found |
| Success with one matching record, but its details are over the size limit (SEC-9) | No | Register unavailable, reason: record too large. No part of it is used. Log it as too large |
| Success with an empty list | **No** | Not found in the register |
| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
| Timeout or connection failure | Yes | Register unavailable if the retry fails |
| Redirect to another address | Yes, but only to data.gov.in itself | Register unavailable if the retry fails. The other address is never asked |
| HTTP 500, 502, 503 or 504 | Yes | Register unavailable if the retry fails |
| HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
| Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |

**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.

## 7. Result states

Every identifier ends in exactly one state:

| State | When | What is shown |
|---|---|---|
| **Invalid format** | One or more errors | Original entry and every error. No decoded values |
| **Not supported** | A foreign company number (ID-2) | Original entry and the explanation in section 10. No lookup |
| **Valid format, record found** | A record matched, and every applicable field has a usable value | All fields |
| **Valid format, record found with missing details** | A record matched, but an applicable field was blank or impossible | Available fields. Missing ones are labelled |
| **Valid format, not found in the available register** | The API answered with an empty list | Decoded CIN details, plus the explanation in section 10 |
| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |

- **ST-1 (MUST) [D]** While a lookup is running, show "Checking the register…". This is temporary, not a final state.
- **ST-2 (MUST) [D]** Never mix up "not found", "unavailable" and "not checked". They mean: the API said no, the API failed, and we never asked.
- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
- **ST-3 (MUST) [D]** Fields that do not apply to LLPs do not count as missing.
- **ST-4 (SHOULD) [D]** Show a summary above the results, such as "30 lines: 22 found, 2 not found, 1 unavailable, 3 not checked, 2 invalid".

## 8. Required output fields

The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].

| # | Detail | Company: found | Company: not found or unavailable | LLP: found | LLP: not found or unavailable |
|---|---|---|---|---|---|
| 1 | Validity | Valid format | Valid format | Valid format | Valid format |
| 2 | Exact error reason | None | None | None | None |
| 3 | Company or LLP | Company | Company | LLP | LLP |
| 4 | Listed/unlisted | Register | Decoded | Not applicable to LLPs | Not applicable to LLPs |
| 5 | State | Register | Decoded, if the code is known | Register | Not available |
| 6 | Year of incorporation | Register | Decoded, with a warning if it is in the future or before 1850 | Register | Not available |
| 7 | Company type | Register, plus decoded type | Decoded, if the code is known | LLP | LLP |
| + | Name | Register | Not available | Register | Not available |
| + | Status, such as Active or Strike Off | Register | Not available | Register | Not available |

**When the register was not checked**, follow the "not found or unavailable" columns, but show "Not checked" in place of "Not available" [D].

**For an invalid identifier**, show "Invalid format" (1) and every error (2). Details 4 to 7, the name and the status are not shown. For detail 3, show what it appears to be, such as "Entered as a CIN (company)", or "Not recognised".

| ID | Level | Requirement | Source |
|---|---|---|---|
| OUT-1 | MUST | Take values from these API fields: name `CompanyName`; listing `Listingstatus`; state `CompanyStateCode`; year from `CompanyRegistrationdate_date`; type `CompanyClass` | [R 11.4] |
| OUT-2 | MUST | If a register value is blank or impossible, use the decoded value, labelled as decoded. If there is none, show "Not available" | [D] |
| OUT-3 | MUST | If the register and the CIN disagree on listing status, state or year, show the register value and a note giving the CIN's value | [R 7], note [D] |
| OUT-4 | MUST | For companies, show the register's class and the decoded type together. They describe different things: a Section 8 company may be class "Private" but type "Not-for-profit" | [D] |
| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN". An LLPIN contains no year, so for an LLP show "Not available" and explain: "The register's date is not usable" | [R 11.14], [D] |
| OUT-6 | MUST | Show modern state names. For example, `orissa` becomes Odisha, `chattisgarh` becomes Chhattisgarh, `pondicherry` becomes Puducherry | [R 4.2] |
| OUT-7 | MUST | Do not use `CompanyIndian/Foreign Company`, which has inconsistent values | [R 11.4] |
| OUT-8 | MUST | Work out "Company or LLP" from the identifier's format, so it is available without a lookup | [A], method [R 3] |
| OUT-9 | MUST | Show the entity's name whenever the register provides it | [D] |
| OUT-10 | MUST | Show `CompanyStatus` when the register provides it, as at the date of the register copy. It never changes format validity: a struck-off company can have a valid CIN | [D] |

## 9. Data provenance and freshness

| ID | Level | Requirement | Source |
|---|---|---|---|
| DATA-1 | MUST | Label the name, the status and details 4 to 7 as "From register" or "Decoded from CIN". "Company or LLP", and the type "LLP", come from the identifier's format | [D] |
| DATA-2 | MUST | Explain that decoded values reflect the CIN's text and do not confirm that the company exists | [D] |
| DATA-3 | MUST | Never call the data live, real-time, current or up to date | [D] |
| DATA-4 | MUST | Never say that a company or LLP does not exist because it is absent from the register | [D] |
| DATA-5 | MUST | Say that the register copy had registrations up to **5 August 2026 when checked on 29 December 2026** | [R 11.3] |
| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published. **Not built,** which the developer accepted on 30 December 2026 (section 16.4) | [D] |
| DATA-7 | MUST | Credit the source: Ministry of Corporate Affairs, through data.gov.in | [R 4.2] |
| DATA-8 | SHOULD | If a CIN with state code `CT` is not found, explain that the register copy appears to have no Chhattisgarh companies | [R 11.11] |

**Publication date and newest record are different things.** The copy was published on 13 October 2026, but its newest record is from 5 August 2026.

## 10. Messages and user-facing behaviour

**UX-1 (MUST) [D]** Messages use plain language, say what is wrong and where, and never show technical details such as status codes. Wording may be polished, but not its meaning.

### Input messages

These are about the whole input, not one entry (section 3.1).

| Situation | Code | Message |
|---|---|---|
| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |

### Error messages

| Code | Example message |
|---|---|
| `CIN_LENGTH` | A CIN has 21 characters. This one has 20. |
| `CIN_CHARACTERS` | A CIN has only letters and digits. Found a space at position 7. |
| `CIN_LISTING` | Position 1 must be L (listed) or U (unlisted). Found "X". |
| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O? |
| `CIN_STATE` | Positions 7–8 (state code) must be 2 letters. Found "M1". |
| `CIN_YEAR` | Positions 9–12 (year) must be 4 digits. Found "19A3". |
| `CIN_TYPE` | Positions 13–15 (company type) must be 3 letters. Found "P1C". |
| `CIN_NUMBER` | Positions 16–21 (registration number) must be 6 digits. Found "01978A". |
| `LLPIN_FORMAT` | An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA". The last part must be 4 digits. Found "056". |
| `LLPIN_HYPHEN` (missing) | The hyphen is missing. Did you mean AAA-0565? |
| `LLPIN_HYPHEN` (another dash) | An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565? |
| `LLPIN_HYPHEN` (spaces) | An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565? |
| `TOO_LONG` | This line has 5,000 characters, which is too long for a CIN or LLPIN. |
| `MULTIPLE_ON_LINE` | Enter one identifier per line, without commas or semicolons. |
| `FOREIGN_NOT_SUPPORTED` | This looks like a foreign company number, which this tool does not support. |
| `NOT_RECOGNISED` | This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234). |
| `NOT_TEXT` | This entry is not text, so it cannot be checked. |

The values shown in quotes, and the suggested corrections, always come from the actual entry.

**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0 instead of the letter O?" or "Did you mean the number 1 instead of the letter I?"

### Warning messages

| Code | Example message |
|---|---|
| `UNKNOWN_STATE_CODE` | State code "XX" is not in our list. It may be new, so this does not make the CIN invalid. |
| `UNKNOWN_TYPE_CODE` | We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid. |
| `FUTURE_YEAR` | The year 2099 is in the future. Check for a typing mistake. |
| `VERY_OLD_YEAR` | The year 1073 is unusually early. Check for a typing mistake. |

### Lookup messages

| State | Message |
|---|---|
| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** It is a dated copy, and some records are missing. |
| Register unavailable | The format is valid, but registration information could not be retrieved right now. Try again in a few minutes. |
| Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |
| Register unavailable: record too large | The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue. |
| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
| Missing details | We found this record, but some details are missing from the register. |
| Register's date not usable: company | The register's date is not usable, so this year comes from the CIN. |
| Register's date not usable: LLP | The register's date is not usable. |

### Page behaviour

- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
- **UX-4 (MUST) [D]** The page never sends a number again while its request is still open, or once it has an answer, even if the text has changed. So pressing Check again does not send a second request for the same numbers while the first is open. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
  - **What the page cannot prevent:** after a lost connection, our backend may still be working on the request. The same numbers can then be looked up twice at once, in two ways:
    - The browser may send the same request again by itself, without telling the page. We saw Chrome do this in a local test on 30 December 2026.
    - If the browser reports the failure instead, the request has ended for the page, so the user can check the same numbers again.
  - **What it can cost:** each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share (section 12). See [architecture.md](architecture.md), section 4.
- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
- **UX-8 (MUST) [D]** Always make clear whether the results belong to the current text or an earlier one. When the text differs from the text last checked successfully, keep the results, but change their heading from "Results" to "Previous results" and show: "Your text has changed. Press Check to update these results." If the text is changed back exactly, undo both.
- **UX-9 (MUST) [D]** Show a character that cannot be seen, such as U+2800, as a marked code. This is only for display: validation always uses the original text.
- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds, so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.

### Design and first use

| ID | Level | Requirement | Source |
|---|---|---|---|
| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
| DES-4 | MUST | The text box has a visible label and shows an example CIN and LLPIN | [D] |
| DES-5 | SHOULD | A "Try an example" button fills in a few sample identifiers | [D] |
| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |

### Responsive design and mobile use

"Responsive" means that the layout adapts to the screen size.

| ID | Level | Requirement | Source |
|---|---|---|---|
| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |

## 11. Security and privacy

| ID | Level | Requirement | Source |
|---|---|---|---|
| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes** of JSON text, whatever was sent. The limits for its parts are below this table | [D] |

**The parts of a reply (SEC-9).** All of this is MUST and [D]:

| Part | Limit | Past the limit |
|---|---|---|
| All details from one register record, counted as the JSON text that we send | **600 bytes** | The whole record is refused. It is never cut, and no part of it is shown. The page explains this with its own message (ST-5) |
| All explanations of mistakes together | **5,000 bytes** | A mistake that no longer fits has only its code, such as `CIN_STATE`. No mistake is left out |
| The text of one entry that is not valid | **100 characters** | The rest becomes "…" |

Which result belongs to which entry:

- **An entry that is not valid** gets its own result, with its position in the request, even if the same entry was sent twice. So does a foreign company number, which is "Not supported" (ID-2).
- **A valid identifier** is matched by the identifier itself, and its result has no position. Repeats share one result.

## 12. Performance and reliability

| ID | Level | Requirement | Source |
```

</details>

<details>
<summary>Tool call 805 · Bash: Read the requirements, part 3 · 18:04:30</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && sed -n '565,967p' docs/requirements.md
```

**description:** `Read the requirements, part 3`

</details>

<details>
<summary>Output of tool call 803 · 18:04:30</summary>

````text
# CIN Checker: MVP requirements

| | |
|---|---|
| Status | **Approved.** 29 December 2026. Updated on 30 December 2026 with the developer's later decisions. Section 16.4 records what changed. One question about exporting chats is open in section 16.1 |
| Deadline | 31 December 2026, 11:59 PM IST |
| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |

This document says **what** the application must do. It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because later parts depend on them.

## How to read this document

**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.

Each requirement shows where it came from:

| Tag | Source |
|---|---|
| **[A]** | An explicit requirement in the original assignment |
| **[R]** | A technical decision backed by research |
| **[D]** | A decision approved by the developer |

Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it. "R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.

### Terms

| Term | Meaning |
|---|---|
| Register | The Company Master Data dataset on data.gov.in. It is a dated copy of MCA's records, not the live register |
| Lookup | One request to the data.gov.in API for one identifier |
| Format validity | Whether the identifier is correctly formed. Checked without any outside data |
| Register existence | Whether the identifier has a record in the register copy. Needs a lookup |
| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer. A record over the size limit (SEC-9) is reported this way too, because we refuse it |
| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure and not an answer |
| Eligible | Has a valid format, so it can be looked up. Warnings don't matter |
| Not available | The detail should exist, but we could not get it |
| Not applicable | The detail does not exist for this kind of entity, such as listing status for an LLP |
| Decoded | Worked out from the characters of the CIN, without a lookup |
| Error | The identifier is not correctly formed. No lookup happens |
| Warning | Something looks unusual, but the identifier may be genuine. The lookup still happens |

## 1. Objective and MVP scope

A user pastes a list of CINs and LLPINs, one per line, and gets back what each one means [A]. The page should be good enough to go live on filesure.in, for chartered accountants, lawyers and business owners [A].

**The assignment and our additions**

| Part | Source |
|---|---|
| Validate each identifier and decode what it means | **[A]** The core of the task |
| Look up the register | **[D]** Our addition |
| Show the entity's name and status | **[D]** Our addition, from the register |

The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.

**The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.

### 1.1 Two separate answers

The application answers two different questions and never mixes them:

| | Format validity | Register existence |
|---|---|---|
| Question | Is it correctly formed? | Is there a record in the register copy? |
| How | Rules in sections 4 and 5 | A lookup |
| Possible answers | Valid format, Invalid format | Found, Not found, Register unavailable, Register not checked |
| Always available? | Yes | No |
| What it does **not** prove | That the company or LLP exists | "Not found" does not prove that it doesn't exist |

- **VAL-1 (MUST) [D]** The words "valid" and "invalid" always mean **format** validity, and the page says so.
- **VAL-2 (MUST) [D]** A lookup result never changes format validity. An identifier that is not found is still "Valid format".

### 1.2 Scope

**In scope:**

- One page with a text box and a results area
- Validation that works without the data.gov.in API
- Lookup of correctly formed identifiers in the register
- Clear labels showing where each value came from

Section 13 lists what is out of scope.

## 2. Supported identifiers

| Identifier | Format | Example |
|---|---|---|
| CIN (companies) | 21 letters and digits | `L17110MH1973PLC019786` |
| LLPIN (limited liability partnerships) | 3 letters, a hyphen, 4 digits | `AAA-0565` |

**ID-1 (MUST) [D]** The application decides which type each entry is, so that it can give relevant errors. After normalization (section 3), it uses the first rule that matches:

| Order | Condition | Treated as |
|---|---|---|
| 1 | More than 100 characters | Too long |
| 2 | Contains a comma or semicolon, or two or more complete identifiers separated by spaces | More than one identifier on a line |
| 3 | 3 letters, hyphen, 4 digits | Valid LLPIN |
| 4 | Exactly 21 characters | CIN |
| 5 | 3 letters then 4 digits, with nothing, spaces or any kind of dash between them. Or up to 10 characters containing any kind of dash | LLPIN with errors |
| 6 | Starts with `L` or `U` then a digit, or is 18–24 characters with both letters and digits | CIN with errors |
| 7 | `F` followed by 5 digits | Foreign company number, not supported |
| 8 | Anything else | Not recognised |

**The order matters**, because one entry can match several rules. For example, `AAA-0565,AAA-0566,AAA` has exactly 21 characters, but rule 2 comes before rule 4, so it is reported as several identifiers, not as a bad CIN.

**ID-2 (MUST) [D]** A foreign company number is labelled "Not supported", never "Invalid format" or a CIN with errors. It is not looked up.

**ID-3 (MUST) [D]** Every result says what kind of entry it is: `CIN`, `LLPIN`, `FOREIGN` or `UNKNOWN`. A mistyped CIN or LLPIN keeps its kind, so the page can say what it appears to be. `UNKNOWN` covers entries that are too long, contain several identifiers, are not text or are not recognised.

## 3. Input handling

| ID | Level | Requirement | Source |
|---|---|---|---|
| IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines "blank" | [D] |
| IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
| IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
| IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
| IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as "Same as line 1". Never discard duplicates | [D] |
| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |
| IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
| IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
| IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
| IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
| IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
| IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |
| IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes**, more than **50 entries** or more than **25 different valid identifiers** (IN-11), without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |

### 3.1 Checking a whole list (Phase D)

One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:

```
checkList(text, currentYear) → { error, entries, identifiersToLookUp }
```

All rules here are MUST and [D].

**Splitting into lines**

| ID | Rule |
|---|---|
| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac). The exact pattern is below the table. No other character ends a line |
| LIST-2 | Line numbers are physical: they start at 1 and count blank lines |
| LIST-3 | Keep each entry's original text exactly as entered, without its line ending |
| LIST-4 | A line is blank if the existing `normalize()` returns empty text for it. There is no separate rule. Blank lines are skipped **before** looking for duplicates, so empty text is never used to compare entries |

The splitting pattern. `\r\n` comes first, so that CRLF counts as one line ending, not two:

```js
/\r\n|\r|\n/
```

**What `normalize()` removes, checked on 29 December 2026:** all 25 characters JavaScript counts as whitespace, all 65 control characters, and the 43 invisible formatting characters up to U+FFFF. **It does not remove every character that looks empty.** For example, a line with only a Braille blank (U+2800) or a Hangul filler (U+3164) is not blank, and is reported as "Not recognised".

**Checking entries**

| ID | Rule |
|---|---|
| LIST-5 | Check every entry that is not blank with the existing `checkIdentifier()`, and keep its result unchanged. One invalid entry never stops the others. Results stay in the submitted order |
| LIST-6 | Two entries are duplicates if their **normalized** values are the same. Every duplicate points to the first occurrence, not the previous one. Invalid duplicates are marked too. `AAA0565` and `AAA-0565` are not duplicates |

**Choosing lookups**

| ID | Rule |
|---|---|
| LIST-7 | Only different, valid, normalized identifiers count towards the limit of 25 (IN-11). CINs and LLPINs share the limit. Invalid entries and duplicates never use a place |
| LIST-8 | Each entry has one lookup status, from the table below. A valid entry past the limit is still valid and decoded |
| LIST-9 | `identifiersToLookUp` contains **normalized text values**, each exactly once, in the order they first appeared, and never more than 25 |

| Entry | `lookup` | In `identifiersToLookUp`? |
|---|---|---|
| Invalid, whether first or duplicate | `none` | No |
| Valid, first occurrence, among the first 25 | `needed` | Yes, once |
| Valid, first occurrence, after the first 25 | `limit_reached` | No |
| Valid duplicate | Same as its first occurrence | No, it shares the first one's lookup |

`limit_reached` is shown to the user as "Register not checked — lookup limit reached" (IN-16).

**Inputs and whole-list errors**

The checks run in this order, and the first problem stops the rest:

| Order | ID | Check | If it fails |
|---|---|---|---|
| 1 | LIST-12 | `currentYear` is a whole number | Throws a `TypeError`, whatever the text is, even if it is empty. This is a mistake in our own code, not a user error. It is the same rule as in `checkIdentifier()` |
| 2 | LIST-11 | The input is text | Error `NOT_TEXT`. Never convert it to text |
| 3 | LIST-10 | `text.length` is at most 50,000, checked **before** splitting. Line endings count, and CRLF counts as 2. Exactly 50,000 is accepted | Error `INPUT_TOO_LONG` |
| 4 | IN-2 | At least one line is not blank | Error `EMPTY_INPUT` |

`text.length` counts most characters as 1, but emoji and some rare characters as 2 or more.

**The result (LIST-13)** always has the same three parts:

| Part | Normally | After a whole-list error |
|---|---|---|
| `error` | `null` | `{ code, message }` |
| `entries` | One result for each line that is not blank | `[]` |
| `identifiersToLookUp` | As in LIST-9 | `[]` |

Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and `lookup`, plus everything `checkIdentifier()` returns: `kind`, `original`, `normalized`, `valid`, `errors`, `warnings` and `decoded`. Problems with one entry stay in that entry's `errors`, never in the whole-list `error`.

### Why lookups are limited to 25 (IN-11)

The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**

- The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
- When the API is healthy, 25 lookups should take about 5 seconds.

IN-13 is only a safety limit, to stop an enormous paste from freezing the page.

### Notes

**Why IN-5 is so narrow:** general "convert to uppercase" functions can change other characters. For example, `ß` becomes `SS`, which changes the length. Digits must be `0`–`9` only, not digits from other scripts.

**Why IN-7 is strict:** removing inner spaces could join two identifiers into one. A clear error is safer.

## 4. CIN validation

The structure comes from an official MCA document [R 10.2]. MCA does not publish the allowed state or type codes there, so unknown codes only give warnings.

### 4.1 Errors

| ID | Position | Rule | Error code |
|---|---|---|---|
| CIN-1 | All | Exactly 21 characters | `CIN_LENGTH` |
| CIN-2 | All | Only letters `A`–`Z` and digits `0`–`9` | `CIN_CHARACTERS` |
| CIN-3 | 1 | `L` or `U` | `CIN_LISTING` |
| CIN-4 | 2–6 | 5 digits | `CIN_INDUSTRY` |
| CIN-5 | 7–8 | 2 letters | `CIN_STATE` |
| CIN-6 | 9–12 | 4 digits | `CIN_YEAR` |
| CIN-7 | 13–15 | 3 letters | `CIN_TYPE` |
| CIN-8 | 16–21 | 6 digits | `CIN_NUMBER` |

All are MUST. Source: [A] "exactly what is wrong", [R 2.1, 10.2] for the rules.

- **CIN-9 (MUST) [A]** Report **every** error, not only the first.
- **CIN-10 (MUST) [D]** If the length is wrong, report only `CIN_LENGTH` and `CIN_CHARACTERS`. A missing character shifts everything after it, so the other checks would give misleading errors.
- **CIN-11 (MUST) [D]** Do not claim to detect typing mistakes. A CIN has no known check digit, so a mistyped CIN can still have a valid format [R 2.1].

### 4.2 Warnings

These are built in Phase B. Phase A already accepts these CINs as valid.

| ID | Condition | Warning code | Source |
|---|---|---|---|
| CIN-12 | State code is not in table 4.3 | `UNKNOWN_STATE_CODE` | [D] |
| CIN-13 | Type code is not in table 4.4, or its meaning is unconfirmed | `UNKNOWN_TYPE_CODE` | [D] |
| CIN-14 | Year is in the future | `FUTURE_YEAR` | [D] |
| CIN-15 | Year is before 1850. **This only warns, and never rejects a CIN** | `VERY_OLD_YEAR` | [D] |

All are MUST.

- **CIN-16 (MUST) [D]** Warnings never make an identifier invalid and never prevent a lookup.
- **CIN-17 (MUST) [D]** "Future" is judged using the current year **in India (IST)**. Servers often use UTC, which is 5½ hours behind. Without this rule, new CINs would get a false warning in the first hours of 2027.
````

</details>

<details>
<summary>Output of tool call 805 · 18:04:30</summary>

```text
<persisted-output>
Output too large (29.5KB). Full output saved to: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tool-results\bofdsbx9r.txt

Preview (first 2KB):
| ID | Level | Requirement | Source |
|---|---|---|---|
| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
| REL-4 | MUST | One failed lookup does not affect other results | [D] |
| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |

**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.

## 13. Out of scope for the MVP

- Searching by company name
- Foreign company numbers, director numbers (DIN) or GST numbers
- Extra register details: capital, address, directors, charges or filings
- Live MCA data, scraping, or bypassing any captcha
- Paid data providers, including FileSure's API
- User accounts, saved history or a database
- File upload, or export to CSV or Excel
- Automatic correction of identifiers
- Decoding the industry code
- Caching, until the core application works

...
</persisted-output>
```

Claude Code kept the full output in a separate file. This is that file:

```text
| ID | Level | Requirement | Source |
|---|---|---|---|
| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
| REL-4 | MUST | One failed lookup does not affect other results | [D] |
| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |

**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.

## 13. Out of scope for the MVP

- Searching by company name
- Foreign company numbers, director numbers (DIN) or GST numbers
- Extra register details: capital, address, directors, charges or filings
- Live MCA data, scraping, or bypassing any captcha
- Paid data providers, including FileSure's API
- User accounts, saved history or a database
- File upload, or export to CSV or Excel
- Automatic correction of identifiers
- Decoding the industry code
- Caching, until the core application works

## 14. Acceptance criteria and test scenarios

**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.

### 14.1 Input

| # | Test | Expected result |
|---|---|---|
| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |
| T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
| T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
| T5 | 25 different valid identifiers | All validated and looked up |
| T6 | 30 different valid identifiers | 30 results. The first 25 are looked up. The last 5 say "Register not checked — lookup limit reached" and still show decoded CIN details |
| T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
| T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
| T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |
| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |
| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |

**Whole list (section 3.1).** These run without the API:

| # | Test | Expected result |
|---|---|---|
| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
| T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, because `normalize()` keeps these characters. Each is an entry checked by `checkIdentifier()`, and is invalid with `NOT_RECOGNISED` |
| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
| T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |

**Long result lists (UX-6 and UX-7):**

| # | Test | Expected result |
|---|---|---|
| T87 | 250 entries | Shown as 100, then 100, then 50, in order, with none missing or repeated. The summary counts all 250 |
| T88 | 2,000 entries where only the last one is invalid | "Needs attention" shows that entry straight away |

### 14.2 Validation without the API

| # | Input | Expected result |
|---|---|---|
| T10 | `L17110MH1973PLC01978` | `CIN_LENGTH` only: 20 characters |
| T11 | `L17110MH1973PLC0197866` | `CIN_LENGTH` only: 22 characters |
| T12 | `X1711OMH19A3PLC019786` | Three errors: listing, industry and year |
| T13 | `L17110 MH1973PLC019786` | `CIN_LENGTH` and `CIN_CHARACTERS` |
| T14 | `U74999XX2020PTC123456` | Valid, with an unknown state warning |
| T15 | `U74999DL2020XYZ123456` | Valid, with an unknown type warning |
| T16 | `U74999DL2099PTC123456` | Valid. Year 2099 is kept, with a future year warning |
| T62 | `U74999DL1073PTC123456` | Valid. Year 1073 is kept, with a very old year warning |
| T17 | A CIN from 2027, at 1:00 AM IST on 1 January 2027 | No future year warning |
| T18 | `AAA0565` | `LLPIN_HYPHEN`, suggesting `AAA-0565` |
| T19 | `AAA–0565` with a long dash | `LLPIN_HYPHEN` |
| T20 | `AA-0565`, `AAA-056`, `AAA-O565` | `LLPIN_FORMAT` for each, naming the part that is wrong and showing what was entered |
| T21 | `hello` and `F06315` | "Not recognised" and "foreign company" |
| T22 | `L17110MH1973PLC019786, AAA-0565` on one line | `MULTIPLE_ON_LINE` |
| T59 | `null`, a number, a list or an object, passed directly to the validation code | `NOT_TEXT`, without crashing. A list holding a valid CIN is also invalid |
| T60 | State codes `CT` and `CG` | Both valid. `CT` is Chhattisgarh. `CG` has no state name, and gives an unknown state warning |
| T63 | `AAA 0565`, `AAA - 0565` | Invalid. `LLPIN_HYPHEN`, suggesting `AAA-0565`. The original entry is unchanged |
| T64 | `L17110MH1973PLC019786 AAA-0565` | `MULTIPLE_ON_LINE` only |
| T65 | `F06315` | Labelled "Not supported", with no CIN errors |
| T66 | Entries that match several recognition rules | The first matching rule in ID-1 wins |
| T61 | `U74999DL2020NPL123456` | Not-for-profit (Section 8) company, always with the note about its source |

### 14.3 Lookups with the real API

Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.

| # | Input | Expected result |
|---|---|---|
| T23 | `L17110MH1973PLC019786` | Found: Reliance Industries Limited, Listed, Maharashtra, 1973, Public |
| T24 | `AAA-0565` | Found: Terra Nova Supply Services LLP, Haryana, 2010. Listing "Not applicable". **Not** marked as missing details |
| T25 | `U99999MH2020PTC999999` | Not found. Decoded: Unlisted, Maharashtra, 2020, Private limited |
| T26 | `ZZZ-9999` | Not found. Name, state and year "Not available" |
| T27 | `L27106CT1999PLC013756` | Not found, although the company is real. Wording does not suggest otherwise. State is still decoded as Chhattisgarh |
| T28 | `U14107ML2006PTC008239` | Found. Year 2008 from the register, with a note that the CIN says 2006 |
| T29 | `U99999DL9999PLC905030` | Found with missing details. Year 9999 is decoded from the CIN, with a future year warning and a note that the register's date is not usable |

**T23 also protects against a hidden bug.** A misspelled filter name makes the API return an empty list, which looks the same as "not found" [R 11.7].

### 14.4 API failures (simulated)

| # | Situation | Expected result |
|---|---|---|
| T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
| T31 | First attempt times out, second succeeds | Record found |
| T32 | Empty list | "Not found". Exactly one attempt |
| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
| T34 | HTTP 403, or no key set | One attempt or none. "Unavailable", without technical details |
| T35 | Record returned for a different CIN | Not shown. "Register unavailable" |
| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
| T37 | Company record with an empty state | Found with missing details. State decoded and labelled |
| T38 | 10 lookups | Never more than 3 at once |
| T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. "Register unavailable" |
| T95 | The details of a record are over the size limit (SEC-9) | Exactly one attempt. The message says that the details exceed the size limit, and does not suggest waiting. No part of the record is shown. Everything decoded from the CIN stays |

**Checking again (UX-4) and waiting too long (UX-10), also simulated:**

| # | Situation | Expected result |
|---|---|---|
| T89 | Different text is checked while a lookup is running | Only the results for the new text are shown, and the late answer does not change them |
| T90 | The same text is checked again after some lookups failed | Only the failed ones are looked up again |
| T91 | No answer after 35 seconds, and the user tries again | "Register unavailable", and the page can be used again. Trying again does not repeat the lookup. The late answer is shown |

### 14.5 Security and deployment

| # | Test | Expected result |
|---|---|---|
| T39 | Search the page's files and all browser traffic for the key | Not found |
| T40 | Search the logs for the key after a failed lookup | Not found |
| T41 | Search the Git history for the key | Not found |
| T42 | Send 26 identifiers straight to the backend, skipping the page | Never more than 25 lookups |
| T43 | Run T23 and T24 on the **public website** | Same results as on the developer's computer |
| T44 | Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist |
| T93 | Send 2,000 and 2,001 bytes, and 50 and 51 entries, straight to the backend (IN-18) | 2,000 bytes and 50 entries are accepted. 2,001 and 51 are refused, with no lookups |
| T94 | Send the backend 25 valid identifiers whose records have the largest size, and 25 entries with every possible mistake (SEC-9) | At most 30,000 bytes. Each entry that is not valid has its own result, with its position and the code of every mistake. Each valid identifier has one result, without a position |

### 14.6 Mobile and output details

| # | Test | Expected result |
|---|---|---|
| T45 | Open the page 360 pixels wide and check T12, T23 and T24 | No sideways scrolling. Everything is readable and usable |
| T46 | Repeat T23 on a real phone, using mobile data | Works |
| T47 | Check `AAA-0565` with the API unavailable (simulated) | Valid format, LLP. Listing "Not applicable". Name, state and year "Not available" |
| T48 | Compare T23 and T24 with section 8 | All seven details, the name and the status are present, each with its source |
| T53 | `AAA-0072` | Found, with status "Strike Off". Still "Valid format". Seen in the third-party mirror only, so confirm it first |
| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
| T55 | Ask someone who has never seen the page to check a CIN | They succeed without help |

### 14.7 Delivery

| # | Test | Expected result |
|---|---|---|
| T49 | Open the public website in a private browser window | Works without signing in to anything |
| T50 | Open the GitHub repository in a private browser window | Visible, including `docs/` and `ai-chats/` |
| T51 | Open every file in `ai-chats/` | Each is Markdown, shows the developer's own messages in full, and matches its export. Every conversation is included |
| T52 | Check the video | Screen and camera are both visible, it is 10 minutes or less, and its link opens without special access |

## 15. Delivery requirements

| ID | Level | Requirement | Source |
|---|---|---|---|
| DEL-1 | MUST | The page is online, on a **free host** | [A] |
| DEL-2 | MUST | The link opens for anyone, **without signing in** | [A] |
| DEL-3 | MUST | All code is pushed to a public GitHub repository | [A] |
| DEL-4 | MUST | **Every** AI conversation about this task is included, unedited | [A] |
| DEL-5 | MUST | Each conversation is saved as **Markdown (`.md`)** in `ai-chats/`. PDFs and screenshots are not accepted | [A] |
| DEL-6 | MUST | Claude.ai and ChatGPT conversations also have share links | [A] |
| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
| DEL-8 | MUST | Everything is sent through the "Send your work" tab by Thursday 31 December 2026, 11:59 PM IST | [A] |
| DEL-9 | MUST | Research and requirements are documented in Markdown | [D] |

**Without the AI chats and the video, the project is not reviewed** [A].

### AI conversations

- **Do not ask an AI to write out the chat.** The assignment treats that as a rewrite [A]. Use an export tool.
- Open each file and check that your own messages appear in full [A].
- Include conversations with **any** AI tool used for this task, including any used to plan or write prompts [A].
- Export last, so the final messages are included [D].
- Before publishing, search the files for the API key. **If it is there, do not edit the log.** Revoke or replace the key [D].
- The logs contain the developer's email address and Windows username. The developer accepts both becoming public [D].

### Video

The assignment asks for the story of the project [A]: what you built, how the parts connect, the decisions you made, how you steered the AI, what the AI got wrong, and how you fixed it.

**Reading from a script disqualifies the project** [A], so this project will not include one. A few points on paper are allowed.

### Build order [D]

1. **Core page:** validation and decoding. This covers every assignment detail for CINs.
2. **Early hosting test:** put the core page online as soon as it works, and test one API lookup from there.
3. **Register integration:** name, status, and LLP state and year.
4. **Final deployment and full tests.**

### How the project is scored

| Area | Points |
|---|---|
| AI steering | 35 |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |

Shortlisted candidates change their own page live, using AI tools. The code should therefore be simple to explain and easy to change.

## 16. Decisions

### 16.1 Still open

| # | Question | Status |
|---|---|---|
| 1 | **How is the Claude Code conversation exported as Markdown?** (DEL-5) | Open. Try an export tool first. A script that copies the text exactly is the fallback, after asking FileSure whether it is acceptable |

### 16.2 Approved proposals

The developer approved all 46 proposals on 29 December 2026, with the conditions shown.

| # | ID | Proposal | Condition |
|---|---|---|---|
| 1 | ID-1 | Use a fixed order of rules to tell CINs and LLPINs apart |  |
| 2 | IN-8 | Mark repeats with wording such as "Same as line 1" |  |
| 3 | IN-9 | Keep the submitted order and show line numbers |  |
| 4 | IN-12 | Treat a line over 100 characters as too long, and shorten it on screen | Shortened on screen only. The original is kept |
| 5 | IN-13 | Safety limit of 50,000 characters in total |  |
| 6 | IN-14 | One bad entry does not stop the others |  |
| 7 | IN-15 | The backend enforces the limits too |  |
| 8 | CIN-10 | When the length is wrong, show only length and character errors |  |
| 9 | CIN-11 | Don't claim to catch typing mistakes |  |
| 10 | CIN-13 | Warn for `ULL`, `FLC` and `PLN`, and show no meaning |  |
| 11 | CIN-15 | Warn for years before 1850 | Warns only, never rejects |
| 12 | CIN-17 | Use Indian time to decide what is a future year |  |
| 13 | LLP-2 | If the hyphen is missing, suggest the corrected form |  |
| 14 | LLP-3 | If a long dash was used, ask for a plain hyphen |  |
| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
| 16 | API-8 | Use a record only if its CIN matches the request |  |
| 17 | ST-1 | Show "Checking the register…" during lookups |  |
| 18 | ST-3 | "Not applicable" does not count as missing |  |
| 19 | ST-4 | Show a summary line above the results |  |
| 20 | OUT-2 | If a register value is missing, show the decoded one, labelled |  |
| 21 | OUT-3 | If the register and CIN disagree, add a note |  |
| 22 | OUT-4 | Show the register's class and the decoded type together |  |
| 23 | OUT-5 | Ignore register dates that are not real, in the future, or before 1850 | Keep the CIN's year and explain the difference |
| 24 | DATA-6 | Show the dataset's publication date from the API | Only if reliable. Not a sign of data coverage |
| 25 | UX-1 | Plain messages without technical details |  |
| 26 | UX-2 | Suggest 0 or 1 when `O` or `I` appears in a number |  |
| 27 | UX-3 | Keep the user's text after submitting |  |
| 28 | UX-4 | Prevent sending the same submission twice at once |  |
| 29 | UX-5 | Don't rely on colour alone, and support the keyboard |  |
| 30 | DES-4 | Label the text box and show example identifiers |  |
| 31 | DES-5 | Add a "Try an example" button |  |
| 32 | DES-6 | Don't use FileSure's logo or claim to be official |  |
| 33 | MOB-2 | No sideways scrolling at 360 pixels wide |  |
| 34 | MOB-3 | Results read from top to bottom on narrow screens |  |
| 35 | MOB-4 | Wrap long text instead of cutting it off |  |
| 36 | MOB-5 | Buttons at least 44 pixels high |  |
| 37 | MOB-6 | Text box text at least 16 pixels |  |
| 38 | SEC-5 | The backend validates every entry itself |  |
| 39 | SEC-6 | Show all input and register text as plain text |  |
| 40 | SEC-7 | Don't send registered addresses to the browser |  |
| 41 | SEC-8 | Don't store submitted identifiers |  |
| 42 | REL-3 | Validate 500 identifiers within 1 second | A target for local validation, not a guarantee |
| 43 | REL-4 | One failed lookup does not affect other results |  |
| 44 | n/a | Export the AI chats last |  |
| 45 | n/a | Search the chats for the API key before publishing. If found, replace the key and leave the chat unedited | Revoke or replace the key. Never edit the chat |
| 46 | n/a | The developer's email address and Windows username may appear in the public repository and AI chats | The Git name and email stay as they are, and existing commits are not rewritten |

### 16.3 Not yet known

1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out
2. What exact attribution text does the open data licence require? (DATA-7)
3. What do `ULL`, `FLC` and `PLN` officially mean?
4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?

### 16.4 What changed for the register lookup

Written on 30 December 2026. **This section is only a record.** The current requirements are in the sections above, which already include every change and every limit listed here. This section adds the reasons, the developer's decisions and some details of how the application works.

**Decided by the developer**

| ID | First approved version, 29 December | Now |
|---|---|---|
| UX-4 | The same submission is not sent twice while it is running. It did not say whether changed text can be checked during a lookup | It can. The page does not send a number again while its request is open, or once it has an answer. Sharing answers between visitors is still deferred (REL-6) |
| UX-10 | Nothing about how long the page waits | 35 seconds. The backend may still be working after that, so a number is not sent again while its request is open |
| OUT-5 | The explanation "so this year comes from the CIN" was for every entry, but an LLPIN contains no year | An LLP shows "Not available", with a shorter explanation |
| DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
| API-9 | Nothing about redirects | Never followed |
| IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
| SEC-9 | No limit for the size of a reply | 30,000 bytes, with limits for its parts |
| ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |

On 30 December 2026 the developer accepted the stronger UX-4, and approved API-9, IN-18 and SEC-9 in principle.

**Messages in section 10**

| Message | First wording | Now |
|---|---|---|
| Not found | "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page says "live" |
| Register unavailable | "…but we could not check the register right now." | "…but registration information could not be retrieved right now." |
| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
| Register unavailable: record too large | None. This message is new: it explains the size limit, and says that trying again will not resolve the issue | "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue." |
| A letter instead of a digit (UX-2) | "Did you mean the number 0?" or "…1?" | "Did you mean the number 0 instead of the letter O?" and the same for 1 and I. Only the wording changed, as UX-1 allows |

**Why one request to the backend has these limits**

| Limit | Why | If a request goes over it |
|---|---|---|
| 2,000 bytes (IN-18) | 50 CINs need about 1,200 | Refused, with no lookups |
| 50 entries (IN-18) | Room for 25 valid numbers and as many mistakes or repeats. T56 has 35. Without it, a very small request could cause a very large reply | Refused, with no lookups |
| 25 different valid numbers (IN-11, IN-18) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
| 100 characters in one entry (IN-12) | The same rule as on the page | Only that entry is invalid. The others continue (IN-14) |

**Limits that we proposed, and the developer's decision on 30 December 2026**

| Limit | What it limits | Why this number | Decision |
|---|---|---|---|
| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so it has normally ended by then. The exceptions are in [architecture.md](architecture.md), section 4 | Accepted |
| 5,000 bytes | All explanations of mistakes in one reply (SEC-9) | Enough to explain 25 ordinary mistakes in full | Accepted |
| 100 characters | How much of an entry that is not valid is repeated (SEC-9) | The longest entry that we accept (IN-12) | Accepted |
| 600 bytes | All details from one register record (SEC-9) | Those of Reliance take 153. Its name has 27 characters, and one with 474 would still fit | Accepted as final |
| 30,000 bytes | One reply (SEC-9) | The other limits allow at most 29,405. The calculation is in [architecture.md](architecture.md), section 5 | Accepted as final, after the largest possible reply was verified |

**Where the requirements leave something open**

| ID | The question | What the application does |
|---|---|---|
| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |

## 17. Where the assignment and research conflict

None of these prevents us from meeting the assignment.

| Assignment expects | Research found | How we handle it |
|---|---|---|
| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |

**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.

### Corrections to our own earlier documents

| Earlier statement | Original assignment |
|---|---|
| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
| Markdown documentation is a deliverable | Not requested. We keep it by choice |
| Chat logs can be any text format | They must be Markdown |

## 18. Assignment checklist

Every requirement in the original assignment:

| Original wording | Covered by | Tests |
|---|---|---|
| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
| "Company or LLP" | OUT-8 | T47, T48 |
| "Listed or unlisted" | Section 8 | T23–T25 |
| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
| "Research the CIN format yourself" | research.md | n/a |
| "any free host" | DEL-1 | T43 |
| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
| "open for anyone, without signing in" | DEL-2 | T49 |
| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |

```

</details>

### Claude · 30 December 2026, 18:04:37 IST

The last part was cut off in the display. I'll read the rest in two pieces.

<details>
<summary>Tool call 806 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 18:04:38</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `576`

**limit:** `190`

</details>

<details>
<summary>Output of tool call 806 · 18:04:38</summary>

```text
576	**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
577	
578	## 13. Out of scope for the MVP
579	
580	- Searching by company name
581	- Foreign company numbers, director numbers (DIN) or GST numbers
582	- Extra register details: capital, address, directors, charges or filings
583	- Live MCA data, scraping, or bypassing any captcha
584	- Paid data providers, including FileSure's API
585	- User accounts, saved history or a database
586	- File upload, or export to CSV or Excel
587	- Automatic correction of identifiers
588	- Decoding the industry code
589	- Caching, until the core application works
590	
591	## 14. Acceptance criteria and test scenarios
592	
593	**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
594	
595	### 14.1 Input
596	
597	| # | Test | Expected result |
598	|---|---|---|
599	| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
600	| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |
601	| T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
602	| T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
603	| T5 | 25 different valid identifiers | All validated and looked up |
604	| T6 | 30 different valid identifiers | 30 results. The first 25 are looked up. The last 5 say "Register not checked — lookup limit reached" and still show decoded CIN details |
605	| T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
606	| T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
607	| T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
608	| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |
609	| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |
610	| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
611	
612	**Whole list (section 3.1).** These run without the API:
613	
614	| # | Test | Expected result |
615	|---|---|---|
616	| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
617	| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
618	| T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, because `normalize()` keeps these characters. Each is an entry checked by `checkIdentifier()`, and is invalid with `NOT_RECOGNISED` |
619	| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
620	| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
621	| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
622	| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
623	| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
624	| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
625	| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
626	| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
627	| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
628	| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
629	| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
630	| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
631	| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
632	| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
633	| T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
634	| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
635	| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
636	
637	**Long result lists (UX-6 and UX-7):**
638	
639	| # | Test | Expected result |
640	|---|---|---|
641	| T87 | 250 entries | Shown as 100, then 100, then 50, in order, with none missing or repeated. The summary counts all 250 |
642	| T88 | 2,000 entries where only the last one is invalid | "Needs attention" shows that entry straight away |
643	
644	### 14.2 Validation without the API
645	
646	| # | Input | Expected result |
647	|---|---|---|
648	| T10 | `L17110MH1973PLC01978` | `CIN_LENGTH` only: 20 characters |
649	| T11 | `L17110MH1973PLC0197866` | `CIN_LENGTH` only: 22 characters |
650	| T12 | `X1711OMH19A3PLC019786` | Three errors: listing, industry and year |
651	| T13 | `L17110 MH1973PLC019786` | `CIN_LENGTH` and `CIN_CHARACTERS` |
652	| T14 | `U74999XX2020PTC123456` | Valid, with an unknown state warning |
653	| T15 | `U74999DL2020XYZ123456` | Valid, with an unknown type warning |
654	| T16 | `U74999DL2099PTC123456` | Valid. Year 2099 is kept, with a future year warning |
655	| T62 | `U74999DL1073PTC123456` | Valid. Year 1073 is kept, with a very old year warning |
656	| T17 | A CIN from 2027, at 1:00 AM IST on 1 January 2027 | No future year warning |
657	| T18 | `AAA0565` | `LLPIN_HYPHEN`, suggesting `AAA-0565` |
658	| T19 | `AAA–0565` with a long dash | `LLPIN_HYPHEN` |
659	| T20 | `AA-0565`, `AAA-056`, `AAA-O565` | `LLPIN_FORMAT` for each, naming the part that is wrong and showing what was entered |
660	| T21 | `hello` and `F06315` | "Not recognised" and "foreign company" |
661	| T22 | `L17110MH1973PLC019786, AAA-0565` on one line | `MULTIPLE_ON_LINE` |
662	| T59 | `null`, a number, a list or an object, passed directly to the validation code | `NOT_TEXT`, without crashing. A list holding a valid CIN is also invalid |
663	| T60 | State codes `CT` and `CG` | Both valid. `CT` is Chhattisgarh. `CG` has no state name, and gives an unknown state warning |
664	| T63 | `AAA 0565`, `AAA - 0565` | Invalid. `LLPIN_HYPHEN`, suggesting `AAA-0565`. The original entry is unchanged |
665	| T64 | `L17110MH1973PLC019786 AAA-0565` | `MULTIPLE_ON_LINE` only |
666	| T65 | `F06315` | Labelled "Not supported", with no CIN errors |
667	| T66 | Entries that match several recognition rules | The first matching rule in ID-1 wins |
668	| T61 | `U74999DL2020NPL123456` | Not-for-profit (Section 8) company, always with the note about its source |
669	
670	### 14.3 Lookups with the real API
671	
672	Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
673	
674	| # | Input | Expected result |
675	|---|---|---|
676	| T23 | `L17110MH1973PLC019786` | Found: Reliance Industries Limited, Listed, Maharashtra, 1973, Public |
677	| T24 | `AAA-0565` | Found: Terra Nova Supply Services LLP, Haryana, 2010. Listing "Not applicable". **Not** marked as missing details |
678	| T25 | `U99999MH2020PTC999999` | Not found. Decoded: Unlisted, Maharashtra, 2020, Private limited |
679	| T26 | `ZZZ-9999` | Not found. Name, state and year "Not available" |
680	| T27 | `L27106CT1999PLC013756` | Not found, although the company is real. Wording does not suggest otherwise. State is still decoded as Chhattisgarh |
681	| T28 | `U14107ML2006PTC008239` | Found. Year 2008 from the register, with a note that the CIN says 2006 |
682	| T29 | `U99999DL9999PLC905030` | Found with missing details. Year 9999 is decoded from the CIN, with a future year warning and a note that the register's date is not usable |
683	
684	**T23 also protects against a hidden bug.** A misspelled filter name makes the API return an empty list, which looks the same as "not found" [R 11.7].
685	
686	### 14.4 API failures (simulated)
687	
688	| # | Situation | Expected result |
689	|---|---|---|
690	| T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
691	| T31 | First attempt times out, second succeeds | Record found |
692	| T32 | Empty list | "Not found". Exactly one attempt |
693	| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
694	| T34 | HTTP 403, or no key set | One attempt or none. "Unavailable", without technical details |
695	| T35 | Record returned for a different CIN | Not shown. "Register unavailable" |
696	| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
697	| T37 | Company record with an empty state | Found with missing details. State decoded and labelled |
698	| T38 | 10 lookups | Never more than 3 at once |
699	| T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. "Register unavailable" |
700	| T95 | The details of a record are over the size limit (SEC-9) | Exactly one attempt. The message says that the details exceed the size limit, and does not suggest waiting. No part of the record is shown. Everything decoded from the CIN stays |
701	
702	**Checking again (UX-4) and waiting too long (UX-10), also simulated:**
703	
704	| # | Situation | Expected result |
705	|---|---|---|
706	| T89 | Different text is checked while a lookup is running | Only the results for the new text are shown, and the late answer does not change them |
707	| T90 | The same text is checked again after some lookups failed | Only the failed ones are looked up again |
708	| T91 | No answer after 35 seconds, and the user tries again | "Register unavailable", and the page can be used again. Trying again does not repeat the lookup. The late answer is shown |
709	
710	### 14.5 Security and deployment
711	
712	| # | Test | Expected result |
713	|---|---|---|
714	| T39 | Search the page's files and all browser traffic for the key | Not found |
715	| T40 | Search the logs for the key after a failed lookup | Not found |
716	| T41 | Search the Git history for the key | Not found |
717	| T42 | Send 26 identifiers straight to the backend, skipping the page | Never more than 25 lookups |
718	| T43 | Run T23 and T24 on the **public website** | Same results as on the developer's computer |
719	| T44 | Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist |
720	| T93 | Send 2,000 and 2,001 bytes, and 50 and 51 entries, straight to the backend (IN-18) | 2,000 bytes and 50 entries are accepted. 2,001 and 51 are refused, with no lookups |
721	| T94 | Send the backend 25 valid identifiers whose records have the largest size, and 25 entries with every possible mistake (SEC-9) | At most 30,000 bytes. Each entry that is not valid has its own result, with its position and the code of every mistake. Each valid identifier has one result, without a position |
722	
723	### 14.6 Mobile and output details
724	
725	| # | Test | Expected result |
726	|---|---|---|
727	| T45 | Open the page 360 pixels wide and check T12, T23 and T24 | No sideways scrolling. Everything is readable and usable |
728	| T46 | Repeat T23 on a real phone, using mobile data | Works |
729	| T47 | Check `AAA-0565` with the API unavailable (simulated) | Valid format, LLP. Listing "Not applicable". Name, state and year "Not available" |
730	| T48 | Compare T23 and T24 with section 8 | All seven details, the name and the status are present, each with its source |
731	| T53 | `AAA-0072` | Found, with status "Strike Off". Still "Valid format". Seen in the third-party mirror only, so confirm it first |
732	| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
733	| T55 | Ask someone who has never seen the page to check a CIN | They succeed without help |
734	
735	### 14.7 Delivery
736	
737	| # | Test | Expected result |
738	|---|---|---|
739	| T49 | Open the public website in a private browser window | Works without signing in to anything |
740	| T50 | Open the GitHub repository in a private browser window | Visible, including `docs/` and `ai-chats/` |
741	| T51 | Open every file in `ai-chats/` | Each is Markdown, shows the developer's own messages in full, and matches its export. Every conversation is included |
742	| T52 | Check the video | Screen and camera are both visible, it is 10 minutes or less, and its link opens without special access |
743	
744	## 15. Delivery requirements
745	
746	| ID | Level | Requirement | Source |
747	|---|---|---|---|
748	| DEL-1 | MUST | The page is online, on a **free host** | [A] |
749	| DEL-2 | MUST | The link opens for anyone, **without signing in** | [A] |
750	| DEL-3 | MUST | All code is pushed to a public GitHub repository | [A] |
751	| DEL-4 | MUST | **Every** AI conversation about this task is included, unedited | [A] |
752	| DEL-5 | MUST | Each conversation is saved as **Markdown (`.md`)** in `ai-chats/`. PDFs and screenshots are not accepted | [A] |
753	| DEL-6 | MUST | Claude.ai and ChatGPT conversations also have share links | [A] |
754	| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
755	| DEL-8 | MUST | Everything is sent through the "Send your work" tab by Thursday 31 December 2026, 11:59 PM IST | [A] |
756	| DEL-9 | MUST | Research and requirements are documented in Markdown | [D] |
757	
758	**Without the AI chats and the video, the project is not reviewed** [A].
759	
760	### AI conversations
761	
762	- **Do not ask an AI to write out the chat.** The assignment treats that as a rewrite [A]. Use an export tool.
763	- Open each file and check that your own messages appear in full [A].
764	- Include conversations with **any** AI tool used for this task, including any used to plan or write prompts [A].
765	- Export last, so the final messages are included [D].
```

</details>

<details>
<summary>Tool call 807 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 18:04:39</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `766`

**limit:** `202`

</details>

<details>
<summary>Output of tool call 807 · 18:04:39</summary>

```text
766	- Before publishing, search the files for the API key. **If it is there, do not edit the log.** Revoke or replace the key [D].
767	- The logs contain the developer's email address and Windows username. The developer accepts both becoming public [D].
768	
769	### Video
770	
771	The assignment asks for the story of the project [A]: what you built, how the parts connect, the decisions you made, how you steered the AI, what the AI got wrong, and how you fixed it.
772	
773	**Reading from a script disqualifies the project** [A], so this project will not include one. A few points on paper are allowed.
774	
775	### Build order [D]
776	
777	1. **Core page:** validation and decoding. This covers every assignment detail for CINs.
778	2. **Early hosting test:** put the core page online as soon as it works, and test one API lookup from there.
779	3. **Register integration:** name, status, and LLP state and year.
780	4. **Final deployment and full tests.**
781	
782	### How the project is scored
783	
784	| Area | Points |
785	|---|---|
786	| AI steering | 35 |
787	| System architecture | 20 |
788	| Functionality | 20 |
789	| Presentation | 15 |
790	| Design | 10 |
791	
792	Shortlisted candidates change their own page live, using AI tools. The code should therefore be simple to explain and easy to change.
793	
794	## 16. Decisions
795	
796	### 16.1 Still open
797	
798	| # | Question | Status |
799	|---|---|---|
800	| 1 | **How is the Claude Code conversation exported as Markdown?** (DEL-5) | Open. Try an export tool first. A script that copies the text exactly is the fallback, after asking FileSure whether it is acceptable |
801	
802	### 16.2 Approved proposals
803	
804	The developer approved all 46 proposals on 29 December 2026, with the conditions shown.
805	
806	| # | ID | Proposal | Condition |
807	|---|---|---|---|
808	| 1 | ID-1 | Use a fixed order of rules to tell CINs and LLPINs apart |  |
809	| 2 | IN-8 | Mark repeats with wording such as "Same as line 1" |  |
810	| 3 | IN-9 | Keep the submitted order and show line numbers |  |
811	| 4 | IN-12 | Treat a line over 100 characters as too long, and shorten it on screen | Shortened on screen only. The original is kept |
812	| 5 | IN-13 | Safety limit of 50,000 characters in total |  |
813	| 6 | IN-14 | One bad entry does not stop the others |  |
814	| 7 | IN-15 | The backend enforces the limits too |  |
815	| 8 | CIN-10 | When the length is wrong, show only length and character errors |  |
816	| 9 | CIN-11 | Don't claim to catch typing mistakes |  |
817	| 10 | CIN-13 | Warn for `ULL`, `FLC` and `PLN`, and show no meaning |  |
818	| 11 | CIN-15 | Warn for years before 1850 | Warns only, never rejects |
819	| 12 | CIN-17 | Use Indian time to decide what is a future year |  |
820	| 13 | LLP-2 | If the hyphen is missing, suggest the corrected form |  |
821	| 14 | LLP-3 | If a long dash was used, ask for a plain hyphen |  |
822	| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
823	| 16 | API-8 | Use a record only if its CIN matches the request |  |
824	| 17 | ST-1 | Show "Checking the register…" during lookups |  |
825	| 18 | ST-3 | "Not applicable" does not count as missing |  |
826	| 19 | ST-4 | Show a summary line above the results |  |
827	| 20 | OUT-2 | If a register value is missing, show the decoded one, labelled |  |
828	| 21 | OUT-3 | If the register and CIN disagree, add a note |  |
829	| 22 | OUT-4 | Show the register's class and the decoded type together |  |
830	| 23 | OUT-5 | Ignore register dates that are not real, in the future, or before 1850 | Keep the CIN's year and explain the difference |
831	| 24 | DATA-6 | Show the dataset's publication date from the API | Only if reliable. Not a sign of data coverage |
832	| 25 | UX-1 | Plain messages without technical details |  |
833	| 26 | UX-2 | Suggest 0 or 1 when `O` or `I` appears in a number |  |
834	| 27 | UX-3 | Keep the user's text after submitting |  |
835	| 28 | UX-4 | Prevent sending the same submission twice at once |  |
836	| 29 | UX-5 | Don't rely on colour alone, and support the keyboard |  |
837	| 30 | DES-4 | Label the text box and show example identifiers |  |
838	| 31 | DES-5 | Add a "Try an example" button |  |
839	| 32 | DES-6 | Don't use FileSure's logo or claim to be official |  |
840	| 33 | MOB-2 | No sideways scrolling at 360 pixels wide |  |
841	| 34 | MOB-3 | Results read from top to bottom on narrow screens |  |
842	| 35 | MOB-4 | Wrap long text instead of cutting it off |  |
843	| 36 | MOB-5 | Buttons at least 44 pixels high |  |
844	| 37 | MOB-6 | Text box text at least 16 pixels |  |
845	| 38 | SEC-5 | The backend validates every entry itself |  |
846	| 39 | SEC-6 | Show all input and register text as plain text |  |
847	| 40 | SEC-7 | Don't send registered addresses to the browser |  |
848	| 41 | SEC-8 | Don't store submitted identifiers |  |
849	| 42 | REL-3 | Validate 500 identifiers within 1 second | A target for local validation, not a guarantee |
850	| 43 | REL-4 | One failed lookup does not affect other results |  |
851	| 44 | n/a | Export the AI chats last |  |
852	| 45 | n/a | Search the chats for the API key before publishing. If found, replace the key and leave the chat unedited | Revoke or replace the key. Never edit the chat |
853	| 46 | n/a | The developer's email address and Windows username may appear in the public repository and AI chats | The Git name and email stay as they are, and existing commits are not rewritten |
854	
855	### 16.3 Not yet known
856	
857	1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out
858	2. What exact attribution text does the open data licence require? (DATA-7)
859	3. What do `ULL`, `FLC` and `PLN` officially mean?
860	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
861	
862	### 16.4 What changed for the register lookup
863	
864	Written on 30 December 2026. **This section is only a record.** The current requirements are in the sections above, which already include every change and every limit listed here. This section adds the reasons, the developer's decisions and some details of how the application works.
865	
866	**Decided by the developer**
867	
868	| ID | First approved version, 29 December | Now |
869	|---|---|---|
870	| UX-4 | The same submission is not sent twice while it is running. It did not say whether changed text can be checked during a lookup | It can. The page does not send a number again while its request is open, or once it has an answer. Sharing answers between visitors is still deferred (REL-6) |
871	| UX-10 | Nothing about how long the page waits | 35 seconds. The backend may still be working after that, so a number is not sent again while its request is open |
872	| OUT-5 | The explanation "so this year comes from the CIN" was for every entry, but an LLPIN contains no year | An LLP shows "Not available", with a shorter explanation |
873	| DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
874	| API-9 | Nothing about redirects | Never followed |
875	| IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
876	| SEC-9 | No limit for the size of a reply | 30,000 bytes, with limits for its parts |
877	| ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
878	
879	On 30 December 2026 the developer accepted the stronger UX-4, and approved API-9, IN-18 and SEC-9 in principle.
880	
881	**Messages in section 10**
882	
883	| Message | First wording | Now |
884	|---|---|---|
885	| Not found | "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page says "live" |
886	| Register unavailable | "…but we could not check the register right now." | "…but registration information could not be retrieved right now." |
887	| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
888	| Register unavailable: record too large | None. This message is new: it explains the size limit, and says that trying again will not resolve the issue | "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue." |
889	| A letter instead of a digit (UX-2) | "Did you mean the number 0?" or "…1?" | "Did you mean the number 0 instead of the letter O?" and the same for 1 and I. Only the wording changed, as UX-1 allows |
890	
891	**Why one request to the backend has these limits**
892	
893	| Limit | Why | If a request goes over it |
894	|---|---|---|
895	| 2,000 bytes (IN-18) | 50 CINs need about 1,200 | Refused, with no lookups |
896	| 50 entries (IN-18) | Room for 25 valid numbers and as many mistakes or repeats. T56 has 35. Without it, a very small request could cause a very large reply | Refused, with no lookups |
897	| 25 different valid numbers (IN-11, IN-18) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
898	| 100 characters in one entry (IN-12) | The same rule as on the page | Only that entry is invalid. The others continue (IN-14) |
899	
900	**Limits that we proposed, and the developer's decision on 30 December 2026**
901	
902	| Limit | What it limits | Why this number | Decision |
903	|---|---|---|---|
904	| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so it has normally ended by then. The exceptions are in [architecture.md](architecture.md), section 4 | Accepted |
905	| 5,000 bytes | All explanations of mistakes in one reply (SEC-9) | Enough to explain 25 ordinary mistakes in full | Accepted |
906	| 100 characters | How much of an entry that is not valid is repeated (SEC-9) | The longest entry that we accept (IN-12) | Accepted |
907	| 600 bytes | All details from one register record (SEC-9) | Those of Reliance take 153. Its name has 27 characters, and one with 474 would still fit | Accepted as final |
908	| 30,000 bytes | One reply (SEC-9) | The other limits allow at most 29,405. The calculation is in [architecture.md](architecture.md), section 5 | Accepted as final, after the largest possible reply was verified |
909	
910	**Where the requirements leave something open**
911	
912	| ID | The question | What the application does |
913	|---|---|---|
914	| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
915	| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
916	| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |
917	
918	## 17. Where the assignment and research conflict
919	
920	None of these prevents us from meeting the assignment.
921	
922	| Assignment expects | Research found | How we handle it |
923	|---|---|---|
924	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
925	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
926	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
927	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
928	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
929	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
930	
931	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
932	
933	### Corrections to our own earlier documents
934	
935	| Earlier statement | Original assignment |
936	|---|---|
937	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
938	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
939	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
940	| Chat logs can be any text format | They must be Markdown |
941	
942	## 18. Assignment checklist
943	
944	Every requirement in the original assignment:
945	
946	| Original wording | Covered by | Tests |
947	|---|---|---|
948	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
949	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
950	| "Company or LLP" | OUT-8 | T47, T48 |
951	| "Listed or unlisted" | Section 8 | T23–T25 |
952	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
953	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
954	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
955	| "Research the CIN format yourself" | research.md | n/a |
956	| "any free host" | DEL-1 | T43 |
957	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
958	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
959	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
960	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
961	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
962	| "open for anyone, without signing in" | DEL-2 | T49 |
963	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
964	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
965	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
966	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
967	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
```

</details>

<details>
<summary>Tool call 808 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 18:04:39</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

</details>

<details>
<summary>Output of tool call 808 · 18:04:39</summary>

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
131	| Failed earlier | Its record is removed when Check is pressed, so it gets another try. If its request is still open, the page waits for that one instead (see below) |
132	
133	- **Earlier lookups are never cancelled,** because the backend would finish them anyway.
134	- **A late answer cannot replace newer results.** It goes into the record of its own number, and only entries with that number are drawn again.
135	- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It comes back when the last of those answers arrives or fails, after 35 seconds at most. Changed text can be checked straight away.
136	
137	### When the reply takes too long (UX-10)
138	
139	There are four time limits, each longer than the one before:
140	
141	| After | What ends | Set in |
142	|---|---|---|
143	| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are "unavailable" | `src/register.js` |
144	| 35 seconds | The page stops waiting, shows "unavailable" and turns the Check button back on | `public/js/lookup.js` |
145	| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |
146	| 60 seconds | The page closes the request | `public/js/lookup.js` |
147	
148	**Why the page waits longer than the backend works:** the request and the reply need time to travel. When we made every lookup hang, the backend replied after 30.05 seconds, so its own reply normally comes first. The page's limit is reached only if the connection takes about 5 seconds or more, or if the backend is stuck.
149	
150	**When the page stops waiting, the backend does not stop.** Vercel can tell a function that the visitor has gone, but only if we turn that on [H13], and we do not. So the page keeps the request open, and remembers which numbers are in it:
151	
152	- **Trying again** does not send those numbers a second time. The page waits for the open request.
153	- **A late answer is still used.** It is shown if its number is on the page, and remembered if not. It changes no other result.
154	- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
155	
156	### What this does not cover
157	
158	- Another tab, a reloaded page and another visitor each have their own memory.
159	- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
160	- **After a lost connection, the browser may also send the request again by itself,** without telling the page. Chrome does this if that connection had been used before and no reply has begun. It can do it more than once [H14].
161	  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
162	  - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 60 seconds above.
163	- A request that needs more than 20 seconds just to reach the backend could still be running after 60.
164	- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
165	
166	## 5. The backend request
167	
168	`POST /api/lookup`
169	
170	```json
171	{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
172	```
173	
174	The reply has one result for each different valid identifier, and one for each entry that is not valid:
175	
176	```json
177	{
178	  "results": [
179	    {
180	      "identifier": "AAA-0565",
181	      "outcome": "found",
182	      "reason": null,
183	      "record": {
184	        "name": "TERRA NOVA SUPPLY SERVICES LLP", "status": "Active", "listing": null, "state": "Haryana",
185	        "year": 2010, "dateIsWrong": false, "companyClass": null
186	      }
187	    }
188	  ]
189	}
190	```
191	
192	| `outcome` | Meaning | `reason` | `record` |
193	|---|---|---|---|
194	| `found` | A matching record. A detail that is blank or impossible is `null` | `null` | The details above. `dateIsWrong` means that the register has a date, but it cannot be right |
195	| `not_found` | The register answered with no record | `null` | `null` |
196	| `unavailable` | The lookup failed, so we don't know. Or the record is too large, so we refuse it | `rate_limited`, `record_too_large` or `error` | `null` |
197	| `invalid` | Not a correctly formed CIN or LLPIN. Never sent to data.gov.in | `null` | `null` |
198	| `not_supported` | A foreign company number. Never sent to data.gov.in | `null` | `null` |
199	
200	**One bad entry does not stop the others.** The last two outcomes have two more details: `position`, the entry's place in the request, counting from 1, and `errors`, which say exactly what is wrong:
201	
202	```json
203	{
204	  "identifier": "AAA0565",
205	  "position": 2,
206	  "outcome": "invalid",
207	  "reason": null,
208	  "record": null,
209	  "errors": [{ "code": "LLPIN_HYPHEN", "message": "The hyphen is missing. Did you mean AAA-0565?" }]
210	}
211	```
212	
213	Our page never causes these two, because it sends only valid identifiers.
214	
215	The page explains two reasons to the visitor: `rate_limited`, because waiting helps, and `record_too_large`, because it does not. Any other reason, such as `timeout` or `http_403`, becomes `error`. The log has the exact reason as a count, without the identifier or the key.
216	
217	**Requests that are refused.** Our page never sends these, so they come from someone skipping it. No lookup happens:
218	
219	| Request | Reply |
220	|---|---|
221	| Not a POST request | 405 |
222	| Not sent as JSON | 415 |
223	| Larger than 2,000 bytes. One that states its size is refused without being read | 413 |
224	| More than 50 entries | 400 |
225	| Empty, unreadable, or more than 25 different valid identifiers | 400 |
226	
227	**An entry longer than 100 characters** is invalid, as on the page (IN-12). It gets its own answer and does not stop the others.
228	
229	Entries that `list.js` marks `limit_reached` are never sent. The page shows them as "Not checked".
230	
231	**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
232	
233	### How large a reply can be (SEC-9)
234	
235	Explaining a mistake takes far more text than the mistake itself. A CIN of 21 characters can have 7 mistakes, and explaining all of them takes about 900 bytes. So limits for the request alone do not keep the reply small:
236	
237	| Sent to the backend | Reply without the limits | Reply now |
238	|---|---|---|
239	| 900 tiny entries | 141,313 bytes | Refused, because there are more than 50 |
240	| 50 entries with as many mistakes as possible | About 62,000 bytes | About 18,500 bytes |
241	| 25 valid CINs, when a pretend register answers with texts of 10,000 characters | About 1,000,000 bytes | 2,638 bytes |
242	
243	The reply has three limits of its own:
244	
245	- **5,000 bytes for all explanations together.** That explains 25 ordinary mistakes in full. After that, a mistake has only its `code`, such as `CIN_STATE`, and no `message`.
246	- **100 characters of an entry that is not valid.** The rest becomes "…". Its `position` still says which entry it was.
247	- **600 bytes for one record.** Reliance's takes 153. A larger one is refused whole: it is never cut, and no part of it is shown.
248	
249	**With these, a reply never has more than 30,000 bytes.** The most that the limits allow is 25 valid CINs with the largest records, and 25 entries with all 7 mistakes:
250	
251	| Part of the reply | Bytes, at most |
252	|---|---|
253	| The beginning, the end and 49 commas between the 50 results | 63 |
254	| 25 results with a record: 600 for the record and 57 around it | 16,425 |
255	| 25 results that are not valid: 155 for all 7 codes and 89 around them | 6,100 |
256	| The text of all 50 entries, repeated once. The other 67 of the request's 2,000 bytes are its frame and commas | 1,933 |
257	| "…" after an entry that is cut: 2 more bytes each. A request has room for 18 such entries | 36 |
258	| All explanations: 5,000, minus the codes in them (at least 152 bytes), which the third row already counts | 4,848 |
259	| **Total** | **29,405** |
260	
261	This is a calculated limit, not a measurement. The largest reply that our search found had 28,855 bytes. An entry that is not text, such as the number `1e20`, can become longer in the reply, but it has one code instead of 7, so it stays below these values.
262	
263	## 6. What can go wrong
264	
265	| Problem | What happens | Where |
266	|---|---|---|
267	| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
268	| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
269	| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
270	| The API key is missing or wrong | "Unavailable" for visitors, and `key_missing` or `http_403` in the log, without the key | `register.js`, `api/lookup.js` |
271	| A record belongs to a different company | Not used. The number is "unavailable" | `register.js` |
272	| The details of a record take more than 600 bytes | The whole record is refused after one attempt. The number is "unavailable", and the page says that the details exceed the size limit, without suggesting to wait | `register.js`, `results.js` |
273	| data.gov.in redirects the request to another address | Never followed, because that could send the key to another site. It counts as a failed connection: data.gov.in itself is asked once more, and then the number is "unavailable" | `register.js` |
274	| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable". A late answer is still shown | `app.js`, `public/js/lookup.js` |
275	| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |
276	| Someone pastes code | Shown as plain text, never run | `app.js` |
277	
278	**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
279	
280	## 7. Hosting
281	
282	Checked in each provider's own documentation on 29 December 2026:
283	
284	| Host | Free backend code? | Runs in India? | Verdict |
285	|---|---|---|---|
286	| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
287	| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
288	| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
289	| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
290	| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |
291	
292	**Things to watch on Vercel:**
293	
294	- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
295	- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
296	- **Changing the API key needs a new deployment** to take effect [H10].
297	- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
298	
299	**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
300	
301	## 8. Build steps
302	
303	| Step | Result | Check before continuing | Status on 30 December 2026 |
304	|---|---|---|---|
305	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done |
306	| 2 | The page, on a laptop and a phone | It works with no backend | Done, and online. Not yet tried on a real phone |
307	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
308	| 4 | Full register integration | Tests T23–T38 pass | Built. Tested on the developer's computer only |
309	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | Not started |
310	
311	**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.
312	
313	## 9. Testing
314	
315	| Kind | How |
316	|---|---|
317	| Validation rules | Automated, using the examples in the requirements |
318	| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
319	| Redirects | Automated, with two small real servers on the same computer: one redirects, and the other must never be asked |
320	| Time limits | Automated, with a pretend clock. Also tried in Chrome, waiting for real |
321	| Real lookups | A few, run by hand |
322	| Speed | 500 identifiers timed locally, separately from lookups |
323	| Phone, first use and login-free access | By hand |
324	
325	## 10. Sources
326	
327	| Ref | Source | Updated |
328	|---|---|---|
329	| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
330	| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
331	| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
332	| H4 | [Cloudflare: placement](https://developers.cloudflare.com/workers/configuration/placement/) | 22 Dec 2026 |
333	| H5 | [Netlify: function configuration](https://docs.netlify.com/build/functions/optional-configuration/) | n/a |
334	| H6 | [Render: free plan](https://render.com/docs/free) | n/a |
335	| H7 | [Render: regions](https://render.com/docs/regions) | n/a |
336	| H8 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) | n/a |
337	| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
338	| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
339	| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
340	| H12 | [Vercel: function limits](https://vercel.com/docs/functions/limitations), "the longest time a function invocation can run before Vercel terminates it" | 11 Dec 2026 |
341	| H13 | [Vercel: functions API](https://vercel.com/docs/functions/functions-api-reference), "Request cancellation is opt-in" | 16 Dec 2026 |
342	| H14 | [Chromium source: `ShouldResendRequest()`](https://github.com/chromium/chromium/blob/fd974def10e5a1f9e535294afbd949de2be03316/net/http/http_network_transaction.cc#L2531), "we resend a request only if we reused a keep-alive connection" | 24 Dec 2026 |
343	
````

</details>

<details>
<summary>Tool call 809 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md · 18:04:40</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md`

</details>

<details>
<summary>Output of tool call 809 · 18:04:40</summary>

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
79	**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.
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

**Progress note · 18:05:35**

I've finished reading the code, tests, requirements, architecture and README. Next I'll check what the last commit removed in case approved content was lost, and look for debugging leftovers in CLAUDE.md.



<details>
<summary>Tool call 810 · Bash: List every line removed or replaced in the four documents · 18:05:36</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; for f in docs/requirements.md docs/architecture.md README.md CLAUDE.md; do echo "################ $f: lines that the last commit had and the new version changes or removes"; git diff -U0 HEAD -- "$f" 2>/dev/null | grep -E '^-[^-]' | tr -d '\r' | cut -c1-420; done
```

**description:** `List every line removed or replaced in the four documents`

</details>

<details>
<summary>Tool call 811 · Bash: Read the complete project instructions file as it is now · 18:05:36</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && sed -n '1,112p' CLAUDE.md
```

**description:** `Read the complete project instructions file as it is now`

</details>

<details>
<summary>Tool call 812 · Bash: Look for debugging code, switched-off tests, whitespace damage and files outside the proposed list · 18:05:45</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/pre/list.txt" <<'EOF'
CLAUDE.md
README.md
api/lookup.js
docs/architecture.md
docs/requirements.md
package.json
public/index.html
public/js/app.js
public/js/list.js
public/js/lookup.js
public/js/results.js
public/styles.css
scripts/dev-server.js
src/register.js
tests/app.test.js
tests/dev-server.test.js
tests/lookup-api.test.js
tests/lookup.test.js
tests/register.test.js
tests/results.test.js
vercel.json
EOF
echo "=== proposed files: $(wc -l < "$S/pre/list.txt"). Changed or new files that are not on the list:"; { git diff --name-only HEAD 2>/dev/null; git ls-files --others --exclude-standard; } | sort | comm -23 - <(sort "$S/pre/list.txt"); echo "=== on the list but not changed or new:"; { git diff --name-only HEAD 2>/dev/null; git ls-files --others --exclude-standard; } | sort | comm -13 - <(sort "$S/pre/list.txt"); echo "(end)"; echo "=== debugging leftovers, focused or switched-off tests, unfinished notes"; xargs -d '\n' grep -nE "\bdebugger\b|console\.(log|debug|info|table|trace|dir)|\bTODO\b|\bFIXME\b|\bXXX\b|\bHACK\b|\.only\(|\.skip\(|\bskip:|\bonly:|<<<<<<<|>>>>>>>" < "$S/pre/list.txt" || echo none; echo "=== every console.error"; xargs -d '\n' grep -nE "console\.error" < "$S/pre/list.txt" | grep -v "^tests/"; echo "=== whitespace mistakes, by Git's own check"; git diff --check HEAD 2>/dev/null | grep -v "^warning" || echo "none in changed files"; for f in $(git ls-files --others --exclude-standard | grep -vE '^ai-chats/|export_claude'); do grep -nE '[[:blank:]]+$' "$f" | sed "s#^#$f:#" ; done; echo "=== changes that are only whitespace"; for f in $(git diff --name-only HEAD 2>/dev/null); do a=$(git diff --numstat HEAD -- "$f" 2>/dev/null | cut -f1,2 | tr '\t' ' '); b=$(git diff --numstat -w HEAD -- "$f" 2>/dev/null | cut -f1,2 | tr '\t' ' '); [ "$a" = "$b" ] || echo "$f: $a, without whitespace changes $b"; done; echo "(end)"; echo "=== line endings and end of file"; while IFS= read -r f; do printf "%-28s CRLF %s of %s, ends with a new line: %s, BOM: %s\n" "$f" "$(grep -c $'\r$' "$f")" "$(wc -l < "$f")" "$([ -z "$(tail -c1 "$f")" ] && echo yes || echo NO)" "$(head -c3 "$f" | od -An -tx1 | grep -q 'ef bb bf' && echo YES || echo no)"; done < "$S/pre/list.txt"
```

**description:** `Look for debugging code, switched-off tests, whitespace damage and files outside the proposed list`

</details>

<details>
<summary>Output of tool call 810 · 18:05:55</summary>

```text
################ docs/requirements.md: lines that the last commit had and the new version changes or removes
-| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026 |
-| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer |
-| **Valid format, register unavailable** | The lookup failed, or was stopped by API-6 or API-7 | Decoded CIN details, plus the explanation in section 10 |
-| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN" | [R 11.14], [D] |
-| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published | [D] |
-| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". |
-**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
-| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
-| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |
-| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |
-1. Does the API work from a free host with servers in India? (REL-5)
################ docs/architecture.md: lines that the last commit had and the new version changes or removes
-| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
-│       ├── results.js      Combines decoded and register details
-│   └── lookup.js           The backend function: checks the request, returns results
-└── vercel.json             Hosting region and time limit
-8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
-The reply has one outcome for each identifier:
-| Outcome | Meaning |
-| `found` | A matching record, with name, status, listing, class, state and registration date |
-| `not_found` | The register answered with no record |
-| `rate_limited` | The register refused because of too many requests, or this lookup was skipped after that happened |
-| `unavailable` | The lookup failed for another reason, or ran out of time |
-| `not_checked` | Past the limit of 25 |
-Our page sends at most 25, so it never causes `not_checked`. That outcome is for requests that skip our page. Entries that `list.js` marks `limit_reached` are never sent, and the page shows both cases as "Register not checked".
-| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
-| The API key is missing or wrong | "Unavailable" for visitors, and a clear log message without the key | `register.js` |
-| A different company's record is returned | Discarded | `register.js` |
-| Our backend is down | The page keeps its decoded results and shows "unavailable" | `app.js` |
-| Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
-**Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.
-**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
-| Step | Result | Check before continuing |
-|---|---|---|
-| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
-| 2 | The page, on a laptop and a phone | It works with no backend |
-| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
-| 4 | Full register integration | Tests T23–T38 pass |
-| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
-**If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.
-**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
################ README.md: lines that the last commit had and the new version changes or removes
-Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you.
-No sign-in needed. Press **Try an example**, then **Check**.
-> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The app does not look anything up in a government register.
-Then open http://localhost:3000. There is nothing to install and no configuration to add.
-To run the automated tests:
-└── package.json            Project settings and commands
-The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
################ CLAUDE.md: lines that the last commit had and the new version changes or removes
```

</details>

<details>
<summary>Output of tool call 811 · 18:05:55</summary>

```text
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
  - `app.js` keeps one record for each number: waiting, or its answer. The page does not send a number with a record again, even if the text has changed since (UX-4). After a lost connection the browser itself may repeat a request, which the page cannot prevent. A failed one loses its record at the next check. See `docs/architecture.md`, section 4.
  - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).
  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
  - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid. The page explains two reasons for `unavailable`: `rate_limited` and `record_too_large` (ST-5).
  - The key is part of every data.gov.in address. Never log or return an address or an error's own message.
- **Run it:** `npm start`, then open http://localhost:3000. It reads `.env` if there is one. `scripts/dev-server.js` is for development only.
- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.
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
```

</details>

<details>
<summary>Output of tool call 812 · 18:06:26</summary>

```text
=== proposed files: 21. Changed or new files that are not on the list:
ai-chats/claude-code/cin-checker-full-chat.md
scripts/export_claude_chats.py
=== on the list but not changed or new:
(end)
=== debugging leftovers, focused or switched-off tests, unfinished notes
README.md:9:No sign-in needed. Press **Try an example**, then **Check**. The live site checks the format only:
docs/requirements.md:648:| T10 | `L17110MH1973PLC01978` | `CIN_LENGTH` only: 20 characters |
docs/requirements.md:649:| T11 | `L17110MH1973PLC0197866` | `CIN_LENGTH` only: 22 characters |
scripts/dev-server.js:99:  console.log(`CIN Checker is running at http://localhost:${server.address().port}`);
scripts/dev-server.js:100:  console.log("Press Ctrl+C to stop.");
tests/dev-server.test.js:174:        t.skip(`this computer does not allow ${name} links (${error.code})`);
=== every console.error
api/lookup.js:113:  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
public/js/app.js:66:      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
public/js/app.js:127:  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
scripts/dev-server.js:68:      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
scripts/dev-server.js:93:  console.error(inUse ? `Port ${PORT} is already in use. Is the server already running?` : error.message);
=== whitespace mistakes, by Git's own check
none in changed files
=== changes that are only whitespace
(end)
=== line endings and end of file
CLAUDE.md                    CRLF 112 of 112, ends with a new line: yes, BOM: no
README.md                    CRLF 178 of 178, ends with a new line: yes, BOM: no
api/lookup.js                CRLF 131 of 131, ends with a new line: yes, BOM: no
docs/architecture.md         CRLF 342 of 342, ends with a new line: yes, BOM: no
docs/requirements.md         CRLF 967 of 967, ends with a new line: yes, BOM: no
package.json                 CRLF 14 of 14, ends with a new line: yes, BOM: no
public/index.html            CRLF 87 of 87, ends with a new line: yes, BOM: no
public/js/app.js             CRLF 361 of 361, ends with a new line: yes, BOM: no
public/js/list.js            CRLF 71 of 71, ends with a new line: yes, BOM: no
public/js/lookup.js          CRLF 43 of 43, ends with a new line: yes, BOM: no
public/js/results.js         CRLF 243 of 243, ends with a new line: yes, BOM: no
public/styles.css            CRLF 298 of 298, ends with a new line: yes, BOM: no
scripts/dev-server.js        CRLF 101 of 101, ends with a new line: yes, BOM: no
src/register.js              CRLF 155 of 155, ends with a new line: yes, BOM: no
tests/app.test.js            CRLF 493 of 493, ends with a new line: yes, BOM: no
tests/dev-server.test.js     CRLF 180 of 180, ends with a new line: yes, BOM: no
tests/lookup-api.test.js     CRLF 418 of 418, ends with a new line: yes, BOM: no
tests/lookup.test.js         CRLF 94 of 94, ends with a new line: yes, BOM: no
tests/register.test.js       CRLF 312 of 312, ends with a new line: yes, BOM: no
tests/results.test.js        CRLF 540 of 540, ends with a new line: yes, BOM: no
vercel.json                  CRLF 8 of 8, ends with a new line: yes, BOM: no
```

</details>

*[30 December 2026, 18:06:30 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 18:06:18</summary>

````text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; current date **30 Dec 2026**, about 18:05 IST). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable changes, stop for approval at each phase.

**Assignment essentials:** web page where someone pastes CINs/LLPINs one per line → valid or not (and exactly what is wrong), Company or LLP, listed/unlisted, state, year, company type. Free host, no sign-in, clear on first use, phone and laptop, good on empty/wrong/very long input. Submit live link, public GitHub repo, every AI conversation unedited as `.md` in `ai-chats/`, video ~5 min/10 max, camera on, unscripted.

**CURRENT TASK: latest user message (72), verbatim (pasted text that is the user's request):**

"The final documentation corrections are approved. We are now moving to the pre-commit review for the `hosting-test` branch.

I want you to prepare the exact set of files that should be committed, but **do not stage or commit anything yet**.

### 1. Review the complete changes
- Inspect every modified and untracked file.
- Compare the changes against the approved requirements in `docs/requirements.md`.
- Check that implementation, tests, documentation and deployment configuration are consistent.
- Identify accidental changes, unrelated edits, missing files, generated files, secrets or debugging code.
- Do not silently modify anything during this review.

### 2. Explicit exclusions
These must never be included in the commit:
- `ai-chats/claude-code/`
- `scripts/export_claude_chats.py`
- `.env`
- Any API key, secret, credential or private chat export.

Do not delete or modify these files.

### 3. Git and branch safety
- Confirm the current branch is `hosting-test`.
- Confirm `main` remains at `be87d0a`.
- Confirm no files are currently staged.
- Do not switch branches.
- Do not stage, commit, push, merge or deploy.
- Do not modify Vercel settings or contact data.gov.in.

### 4. Final report
Provide:
1. Every file you recommend committing, with a brief reason.
2. Every file you recommend excluding, with a reason.
3. Any concerns, inconsistencies or unresolved issues.
4. The complete proposed commit diff, grouped by file.
5. Confirmation that no secrets or private files are included.
6. Complete `git status --short --branch`.
7. Confirmation that `main` and Production remain untouched.

**Important:** Do not stage anything. Do not commit anything. Do not push or deploy. Stop after presenting the review and wait for my explicit approval."

**Strict Git/deployment rules still in force (verbatim from user messages):** "Work ONLY on `hosting-test`." "Do not switch to `main`." "Do not merge into `main`." "Do not deploy to Production." "Do not modify production environment variables." "Do not overwrite or discard existing uncommitted work." "Do not commit unrelated files." "Keep the temporary hosting test endpoint until the full feature has been tested and reviewed. Do not remove it without reporting first." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass." "Do not remove or weaken tests to make the suite pass." "**Strict boundaries:** Do not stage, commit, push, merge, deploy or modify Vercel settings. Do not touch the chat export or export script. Leave everything unstaged and uncommitted." "Do not stage, commit, push, merge, deploy or contact data.gov.in."

**API-key rules (verbatim):** "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." Also: "Read the API key from `.env` locally. Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary." Also: "Never include .env, chat exports, export scripts or temporary files." "Keep human confirmation enabled for all Vercel mutations." "Pause for my approval whenever authentication or permissions are required." "Do not log submitted identifiers or secrets."

## 2. Key Technical Concepts

- Plain HTML/CSS/vanilla JS modules; Node.js 24 function on Vercel Hobby, Mumbai `bom1`; Node built-in test runner; no dependencies.
- data.gov.in: one request per identifier; the key is part of the URL (never log addresses/error text).
- Page-side duplicate protection in `app.js`: `registerResults` Map (identifier → WAITING or answer) plus `inOpenRequests` Set.
- Four time limits: 30 s backend < 35 s page wait < 40 s Vercel < 60 s browser request.
- Chrome repeats a request by itself after a lost connection (reused connection, no reply begun); the user may also check again; both can overlap with the backend's first run.
- Reply-size bound 29,405 bytes (cap 30,000); whole-record limit 600 bytes; both now **final** (user's decision in message 71). Request limits: 2,000 bytes, 50 entries, 25 different valid identifiers.
- Outcomes `found` / `not_found` / `unavailable`; visitor-visible reasons `rate_limited`, `record_too_large`, otherwise `error`.
- Pushing to `hosting-test` on GitHub automatically creates a Vercel **Preview** deployment (key is stored for Preview only), so push needs separate approval.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch **`hosting-test`** at `451cfd7` (= origin/hosting-test; local branch has no upstream configured, so a later push must be `git push origin hosting-test`); `main` = origin/main = `be87d0a` (production https://cin-checker-inky.vercel.app). Nothing staged, 0 stashes. The branch has one commit that `main` lacks: `451cfd7` (api/hosting-check.js 82 lines, vercel.json 7 lines).

`git status --short --branch` (unchanged for several rounds):
```
## hosting-test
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

**Proposed commit: 21 files (14 modified, 7 new)**, change sizes against HEAD (+added −removed):
- CLAUDE.md +15 −5; README.md +87 −10; docs/architecture.md +160 −31; docs/requirements.md +107 −13
- package.json +1 −1 (`npm start` → `node --env-file-if-exists=.env scripts/dev-server.js`)
- public/index.html +3 (privacy sentence, `#register-summary`, register source note with 29 Dec/5 Aug 2026 dates)
- public/js/app.js +112 −9 (register lookup, UX-4/UX-10 handling, Check button state); public/js/list.js +1 −1 (exports `MAX_LOOKUPS`); public/js/results.js +122 −8 (`getRegister`, `summarizeRegister`, register values in `getDetails`); public/styles.css +26 −1
- scripts/dev-server.js +26 (runs the real backend function at `/api/lookup`); vercel.json +2 −1 (`"api/lookup.js": { "maxDuration": 40 }`)
- tests/dev-server.test.js +40 −4 (the 4 are setup lines that were extended, no assertion removed); tests/results.test.js +264 −0
- New: api/lookup.js (131 lines, 6,085 bytes), public/js/lookup.js (43, 2,076), src/register.js (155, 6,820), tests/app.test.js (493, 21,097), tests/lookup-api.test.js (418, 21,847), tests/lookup.test.js (94, 4,673), tests/register.test.js (312, 15,396)

**Exclude:** `ai-chats/claude-code/cin-checker-full-chat.md` (3,538 lines, 180,593 bytes; partial trial export, chats are exported last after shipping), `scripts/export_claude_chats.py` (419 lines, 11,745 bytes; has known problems to fix first; its line 366 contains "PRIVATE KEY-----" only as a search pattern, not a key), `.env` (ignored by Git, holds the key; the only ignored file that exists).

**Already committed, not in this commit:** api/hosting-check.js (temporary, answers only on Preview, 404 elsewhere; must be removed before merging to `main`, report first), identifiers.js, codes.js, docs/research.md, tests/identifiers.test.js, tests/list.test.js, .gitignore, .gitkeep files. There is no .gitattributes, .vercelignore, .env.example, .nvmrc. `core.autocrlf=true` gives harmless "LF will be replaced by CRLF" warnings; README.md has CRLF in the working copy, others LF.

**Changes made since the previous summary (all approved now):**
- *Message 69 finish:* requirements.md UX-4 reworded further (page's promise; "What the page cannot prevent" with two sub-bullets: browser repeat, user's second try; "What it can cost"), SEC-9 mapping adds "So does a foreign company number, which is "Not supported" (ID-2).", "27 characters" instead of "27 letters", 60-second row "so it has normally ended by then. The exceptions are in architecture.md, section 4".
- *Message 70:* new message for `record_too_large`: "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue." in results.js:140, results.test.js:430, requirements.md:491 and 888; T95 (requirements.md:700) and architecture.md:272 now say "exceed the size limit".
- *Message 71:* requirements.md:888 first-wording cell "None. This message is new: it explains the size limit, and says that trying again will not resolve the issue"; "provisional" removed at requirements.md:548 and 554; 907 "Accepted as final"; 908 "Accepted as final, after the largest possible reply was verified"; CLAUDE.md:57 "The limits of 600 bytes for one register record and 30,000 for one reply are final."

**Scratchpad** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad`: `pre/` (this review's baseline: `files.txt`, `before.sha`, `private-before.sha`), `doc/agree3.mjs` (56 consistency checks), `section10b.mjs` (32 messages), `doc-links.mjs` (10 known false alarms: 9 LIST-10..13, 1 "section 12", verified to exist), `fix4/names.py`/`msg/names.py` (test names/assertions vs HEAD), `scan-now.py` (key scan, file names only), `audit/*.mjs` (size/record checks; `bound.mjs` needs ~200 s), `large.mjs`+`fake-large.mjs`, `six.mjs`+`fake-flight.mjs`, `late.mjs`+`fake-late.mjs` (Chrome checks), `review/correction-pass.diff`, `review/message-correction.diff`, `review/final-doc-correction.diff`.

## 4. Errors and fixes

- My UX-4 sentence, "27 letters", the 60-second reason and a missing foreign-number case were inaccurate; found on my own final read and fixed (message 69 round).
- My script `agree2.mjs` expected UX-4 facts on one line; made stricter instead.
- `audit/bound.mjs` was stopped by a 170 s limit (exit 124); rerun fully in 200 s: "No accepted request can get more than 29,405 bytes".
- Message 71's premise was partly mistaken (the "outdated" sentence was in the "First wording" history column); I corrected the cell truthfully (first version had no such message) and told the user.
- In this review: `ls` of missing optional files gave exit code 2 (harmless); output of requirements.md lines 565–967 was too long and was saved to `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tool-results\bofdsbx9r.txt` (only its first 2 KB read: sections 12 and start of 13).
- Earlier lessons: never overwrite approved wording in requirements.md without permission; use `timeout 110 npm test`; set `GIT_OPTIONAL_LOCKS=0`; never use `git add -N`/any staging to build a diff (use `git diff HEAD` for modified and `git diff --no-index /dev/null <file>` for new files).

## 5. Problem Solving / checks and results

**Last reported results (message 71 round; all files are byte-identical since then):** `npm test` 410 tests, 409 passed, 0 failed, 1 skipped (file link, Windows EPERM). Per file: app 34, dev-server 18 (1 skipped), identifiers 97, list 68, lookup-api 53, lookup 13, register 48, results 79. Consistency 56/56; 32 messages, 0 different; tables fine; every committed test name and assertion still exists; Chrome 30/30 (message), 27/27 and 28/28 (in-flight, timeouts); 190 old/new page-code combinations differ only in the new message; 91,382 raw random requests 0 above 29,405, largest real reply 28,855; name of 474 characters shown, 475 refused whole; key in no project file; live page files identical to `main`, `/js/lookup.js` and `/api/lookup` 404 there; GitHub main be87d0a, hosting-test 451cfd7.

**This review so far (read-only; nothing in the project modified):**
- Baseline 18:03 IST: all files, `.env`, Git index/refs/logs identical to the end of the last report; branch `hosting-test`, `main` be87d0a, 0 staged.
- Read in full: src/register.js, public/js/lookup.js, api/lookup.js (earlier today), app.js, results.js, index.html, dev-server.js, vercel.json, package.json, hosting-check.js, styles.css diff, list.js diff, all four new test files, diffs of dev-server.test.js and results.test.js, docs/requirements.md lines 1–565.
- Code matches the requirements read so far: API-2 to API-9 (exact `filters[CIN]`, 3 at once, 8 s, one retry after 1 s only for timeout/connection_failed/http_500/502/503/504, stop on 429, 30 s total, exact CIN match, no redirects), IN-11/12/14/17/18, SEC-3/5/6/7/8/9, OUT-2 to OUT-6, ST-1/2/3/5, UX-4, UX-10, DATA-1/5/7/8, CIN-17. Only made-up keys in tests; no debugging code seen (console.error lines are intentional error logs; dev-server's two console.log lines are its start message).

**Findings so far for "concerns":**
1. [public/js/lookup.js:10-12](public/js/lookup.js) comment says after 60 s "Vercel stops the backend after 40 (vercel.json), so nothing should still be running": outdated claim, contradicts corrected UX-4/architecture section 4 (comment only, no behaviour effect).
2. [tests/lookup.test.js:82](tests/lookup.test.js) comment "When the page may ask again, the backend has stopped, even if the request took a while to arrive": same over-claim (comment only).
3. docs/requirements.md:879 still says API-9, IN-18 and SEC-9 were approved "in principle"; the user was asked whether they are final and has not answered specifically.
4. Temporary `api/hosting-check.js` and its vercel.json entry are still on the branch: remove before merging to `main` (report first).
5. Lookup has never run on Vercel; needs Preview test, WAF rate-limit rule and Production key before production; push itself triggers a Preview deployment.
6. Chat export (required deliverable) still to be done last; export script has known problems; Safari, Firefox, real phones, screen readers untested.

## 6. All user messages

Condensed from earlier summaries: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, limits (25), architecture approved, final decisions. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, independent review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, Step A, security audit, Step B push of `main` only. 54–55. Vercel CLI/plugin setup. 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62. Implement the full register lookup (strict Git rules above). 63. Requirements compliance review (read-only). 64. Implement approved corrections. 65. Read-only review of working tree. 66. UX-4 in-flight deduplication, T44 wording, bound requests/responses. 67. Final corrections (request limits, reply size, Section 10/16.4, no redirects, 35-second timeout). 68. Decisions (60 s, 5,000 bytes, 100 characters, stronger UX-4 accepted; 600 and 30,000 provisional; IN-18, API-9, SEC-9 approved in principle) plus read-only review.
69. Narrowly scoped correction pass (UX-4 accuracy, SEC-9/T94, limits placement, no "damaged", non-retry message, stale wording, verification, exact diff): done and reported.
70. "Make one final, narrowly scoped wording correction based on the developer's decision": exact new `record_too_large` message, update tests/docs that expect the old one, "Do not make unrelated wording changes", full verification, Git boundaries, exact diff, stop for approval: done and reported.
71. "Make one final, narrowly scoped documentation correction. Do not change application behaviour.": fix the outdated description in 16.4, check for it elsewhere, "Confirmation that the 30,000-byte response limit and 600-byte record limit are now treated as final", run tests, report, no stage/commit/push/merge/deploy/data.gov.in: done and reported.
72. **Latest:** the pre-commit review, quoted in full in section 1.
(System reminders, background-task notices, MCP authentication notices and automatic image-size notes were not user messages.)

## 7. Pending Tasks

To finish message 72 (read-only):
1. Read the rest: docs/requirements.md lines 565–967 (sections 12–18), docs/architecture.md (full, including its file list against the real files), README.md (full; check claims, test counts, whether it describes the lookup as live although Production lacks it), CLAUDE.md (full). Inspect the two excluded files only enough to justify exclusion; never print chat contents or secrets.
2. Scan the 21 proposed files for: secrets (`scan-now.py`), personal data (email, Windows username, `C:\Users`), debugging code (`console.log`, `debugger`, TODO/FIXME), references to excluded files (e.g. `export_claude_chats`), generated files, whitespace errors.
3. Prove the set is complete: in the scratchpad, build a copy of HEAD plus only the 21 files (without `ai-chats/claude-code/`, the export script, `.env`), run `npm test` there, and rerun it in the project; repeat `doc/agree3.mjs`, `section10b.mjs`, `doc-links.mjs`.
4. Build the complete proposed diff grouped by file without touching the index, save it in the scratchpad (e.g. `review\proposed-commit.diff`, with an index of files). It is about 2,700 changed lines (new files alone 78 KB), so decide how much to show inline; say plainly if the full text is given as a file, with its full absolute path.
5. Confirm at the end: hashes equal `pre/before.sha` and `pre/private-before.sha`, 0 staged, branch and refs, GitHub refs (`git ls-remote`, read only), live page files identical to `main` (plain GETs only), no data.gov.in contact, no servers left on ports 3000/3001/3999.
6. Deliver the report in the user's seven-part structure, then stop and wait for explicit approval.

Later, only after approval: stage the 21 files by name (never `git add .`), commit (suggested `feat: add register lookup`, ending with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>` unless the user gives an exact message), push to `hosting-test` only, Preview test, WAF rule, Production key, removal of `api/hosting-check.js` (report first), merge to `main`, chat export (fix export script first; leave out the partial trial export), video.

## 8. Current Work

I was in the middle of the read-only pre-commit review for message 72. I had just finished reading all production code, configuration and tests, and requirements.md lines 1–565; the third part of requirements.md was too long to display and was saved to the tool-results file named in section 4. Next would have been the rest of requirements.md, architecture.md, README.md and CLAUDE.md, then the scans, the clean-copy test and the final report. No project file has been changed in this review.

## 9. Optional Next Step

Continue the review at item 1 of section 7 and deliver the report, in line with the user's words: "Inspect every modified and untracked file." "Do not silently modify anything during this review." "The complete proposed commit diff, grouped by file." "**Important:** Do not stage anything. Do not commit anything. Do not push or deploy. Stop after presenting the review and wait for my explicit approval."

**Style constraints in force:** plain language; short, clear sentences; lead with the outcome; markdown links for project file references (relative to project root), full absolute paths for scratchpad files; they/them for unstated pronouns; no spawning agents unless asked (the `web-fetch` agent for reading a page is allowed); never edit files in `ai-chats/`; never write out the chat or a video script; don't modify `.env`, `.gitignore` or `docs/research.md`; keep experiments in the scratchpad.

If specific details from before compaction are needed, the full transcript is at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
````

</details>

### Claude · 30 December 2026, 18:06:38 IST

The line-ending check says every file uses CRLF, but I expected that only for the README. I'll check whether the files or my check are wrong before going on.

<details>
<summary>Tool call 813 · Bash: Count line endings byte by byte and compare every file with the start of this review · 18:06:42</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; echo "=== counted by Node, byte by byte"; node -e '
const fs=require("fs");
for (const f of fs.readFileSync(process.argv[1],"utf8").split(/\r?\n/).filter(Boolean)) {
  const b=fs.readFileSync(f); let crlf=0, lf=0;
  for (let i=0;i<b.length;i++) if (b[i]===10) { if (i>0 && b[i-1]===13) crlf++; else lf++; }
  console.log(f.padEnd(28), "CRLF", String(crlf).padStart(4), " LF only", String(lf).padStart(4), " bytes", b.length);
}' "$S/pre/list.txt"; echo "=== what Git says (index / working copy)"; git ls-files --eol $(cat "$S/pre/list.txt") 2>/dev/null; echo "=== are the files the same as at the start of this review?"; ls -la "$S/pre/"; head -3 "$S/pre/before.sha"; sha256sum -c "$S/pre/before.sha" 2>&1 | grep -v ': OK$' ; echo "(files that differ are listed above; none = all the same)"; sha256sum -c "$S/pre/before.sha" 2>/dev/null | grep -c ': OK$'
```

**description:** `Count line endings byte by byte and compare every file with the start of this review`

</details>

<details>
<summary>Tool call 814 · Bash: Show the Git state and when each project file last changed · 18:06:44</summary>

**command:**

```bash
date '+%Y-%m-%d %H:%M:%S %z'; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; git status --short --branch 2>/dev/null; echo "=== staged:"; git diff --cached --name-only 2>/dev/null | wc -l; echo "=== refs"; git for-each-ref --format='%(refname) %(objectname:short)'; git stash list | wc -l; echo "=== newest changes in the project folder, without .git"; find . -path ./.git -prune -o -type f -printf '%TY-%Tm-%Td %TH:%TM  %s  %p\n' | sort -r | head -30
```

**description:** `Show the Git state and when each project file last changed`

</details>

<details>
<summary>Output of tool call 813 · 18:07:12</summary>

```text
=== counted by Node, byte by byte
CLAUDE.md                    CRLF    0  LF only  112  bytes 8455
README.md                    CRLF  178  LF only    0  bytes 9905
api/lookup.js                CRLF    0  LF only  131  bytes 6085
docs/architecture.md         CRLF    0  LF only  342  bytes 23881
docs/requirements.md         CRLF    0  LF only  967  bytes 70733
package.json                 CRLF    0  LF only   14  bytes 331
public/index.html            CRLF    0  LF only   87  bytes 5095
public/js/app.js             CRLF    0  LF only  361  bytes 14298
public/js/list.js            CRLF    0  LF only   71  bytes 2970
public/js/lookup.js          CRLF    0  LF only   43  bytes 2076
public/js/results.js         CRLF    0  LF only  243  bytes 11890
public/styles.css            CRLF    0  LF only  298  bytes 10174
scripts/dev-server.js        CRLF    0  LF only  101  bytes 3948
src/register.js              CRLF    0  LF only  155  bytes 6820
tests/app.test.js            CRLF    0  LF only  493  bytes 21097
tests/dev-server.test.js     CRLF    0  LF only  180  bytes 7967
tests/lookup-api.test.js     CRLF    0  LF only  418  bytes 21847
tests/lookup.test.js         CRLF    0  LF only   94  bytes 4673
tests/register.test.js       CRLF    0  LF only  312  bytes 15396
tests/results.test.js        CRLF    0  LF only  540  bytes 26539
vercel.json                  CRLF    0  LF only    8  bytes 196
=== what Git says (index / working copy)
i/lf    w/lf    attr/                 	CLAUDE.md
i/lf    w/crlf  attr/                 	README.md
i/lf    w/lf    attr/                 	docs/architecture.md
i/lf    w/lf    attr/                 	docs/requirements.md
i/lf    w/lf    attr/                 	package.json
i/lf    w/lf    attr/                 	public/index.html
i/lf    w/lf    attr/                 	public/js/app.js
i/lf    w/lf    attr/                 	public/js/list.js
i/lf    w/lf    attr/                 	public/js/results.js
i/lf    w/lf    attr/                 	public/styles.css
i/lf    w/lf    attr/                 	scripts/dev-server.js
i/lf    w/lf    attr/                 	tests/dev-server.test.js
i/lf    w/lf    attr/                 	tests/results.test.js
i/lf    w/lf    attr/                 	vercel.json
=== are the files the same as at the start of this review?
total 74
drwxr-xr-x 1 PRATHAM 197121    0 Dec 30 18:06 .
drwxr-xr-x 1 PRATHAM 197121    0 Dec 30 18:03 ..
-rw-r--r-- 1 PRATHAM 197121 2986 Dec 30 18:03 before.sha
-rw-r--r-- 1 PRATHAM 197121  676 Dec 30 18:03 files.txt
-rw-r--r-- 1 PRATHAM 197121  385 Dec 30 18:06 list.txt
-rw-r--r-- 1 PRATHAM 197121 1364 Dec 30 18:03 private-before.sha
8f1993ffe6ed678e6857a8584ab30bb94b77c934294b30101fbb5314dc522287 *.gitignore
af84f700a0c60c189d4824395d77ac466fc7ca5daa1b738075c7a2edc617bda2 *CLAUDE.md
c273e64bd31d3eb643e50e7d06ccd79087185648d6b2617c2d1ed3a269f30216 *README.md
(files that differ are listed above; none = all the same)
35
```

</details>

<details>
<summary>Output of tool call 814 · 18:07:14</summary>

```text
2026-12-30 18:07:14 +0530
## hosting-test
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
=== staged:
0
=== refs
refs/heads/hosting-test 451cfd7
refs/heads/main be87d0a
refs/remotes/origin/HEAD be87d0a
refs/remotes/origin/hosting-test 451cfd7
refs/remotes/origin/main be87d0a
0
=== newest changes in the project folder, without .git
2026-12-30 17:56  8455  ./CLAUDE.md
2026-12-30 17:56  70733  ./docs/requirements.md
2026-12-30 17:34  26539  ./tests/results.test.js
2026-12-30 17:34  23881  ./docs/architecture.md
2026-12-30 17:33  11890  ./public/js/results.js
2026-12-30 17:15  14298  ./public/js/app.js
2026-12-30 17:13  9905  ./README.md
2026-12-30 17:02  21847  ./tests/lookup-api.test.js
2026-12-30 17:02  21097  ./tests/app.test.js
2026-12-30 17:02  15396  ./tests/register.test.js
2026-12-30 17:01  6820  ./src/register.js
2026-12-30 17:01  6085  ./api/lookup.js
2026-12-30 15:13  4673  ./tests/lookup.test.js
2026-12-30 15:13  2076  ./public/js/lookup.js
2026-12-30 13:29  10174  ./public/styles.css
2026-12-30 13:17  5095  ./public/index.html
2026-12-30 12:16  7967  ./tests/dev-server.test.js
2026-12-30 12:12  3948  ./scripts/dev-server.js
2026-12-30 12:12  331  ./package.json
2026-12-30 12:12  2970  ./public/js/list.js
2026-12-30 12:12  196  ./vercel.json
2026-12-30 10:12  3418  ./api/hosting-check.js
2026-12-29 22:32  11745  ./scripts/export_claude_chats.py
2026-12-29 19:06  17338  ./tests/list.test.js
2026-12-29 18:31  180593  ./ai-chats/claude-code/cin-checker-full-chat.md
2026-12-29 18:02  22640  ./tests/identifiers.test.js
2026-12-29 18:02  12199  ./public/js/identifiers.js
2026-12-29 17:20  1989  ./public/js/codes.js
2026-12-29 15:23  40986  ./docs/research.md
2026-12-29 15:05  76  ./.env
```

</details>

**Progress note · 18:08:16**

The file checks came back clean: my earlier grep was misreading CRLF line endings, and only README.md uses CRLF, which git normalizes on commit, so all 35 files match the originals. Next I'm scanning for secrets, personal data, references to excluded files, and outdated comments.



<details>
<summary>Tool call 815 · Bash: Search the 21 proposed files for the key, personal data, tokens and private paths, without printing values · 18:08:28</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/pre/privacy.mjs" <<'EOF'
// Looks for private things in the 21 proposed files. Prints file names and counts, never the values.
import fs from "node:fs";
const files = fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/).filter(Boolean);
const env = fs.readFileSync(".env", "utf8");
const values = env.split(/\r?\n/).filter((l) => l && !l.startsWith("#")).map((l) => l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")).filter((v) => v.length > 5);
console.log(`.env: ${values.length} value(s) to look for`);
const forms = values.flatMap((v) => [v, encodeURIComponent(v), Buffer.from(v).toString("base64"), Buffer.from(v).toString("base64").replace(/=+$/, ""), Buffer.from(v).toString("hex"), v.slice(0, 12), v.slice(-12), [...v].reverse().join("")]);
const checks = {
  "the real API key, whole, in parts or encoded": (t) => forms.some((f) => t.toLowerCase().includes(f.toLowerCase())),
  "an e-mail address": (t) => /[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(t),
  "a Windows user folder or name": (t) => /C:[\\/]+Users|\/c\/Users|\bPRATHAM\b|OneDrive/.test(t),
  "a phone number": (t) => /(?<![\w.])(?:\+91[\s-]?)?[6-9]\d{9}(?![\w.])/.test(t),
  "a private address on Vercel (preview)": (t) => /[\w-]+-(?:git|[a-z0-9]{9})-[\w-]+\.vercel\.app/i.test(t),
  "a token of a known kind": (t) => /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|sk-[A-Za-z0-9-]{20,}|AKIA[0-9A-Z]{16}|AIza[\w-]{30,}|xox[abp]-[\w-]{10,}|vc[a-z]_[A-Za-z0-9]{20,}|eyJ[\w-]{10,}\.[\w-]{10,})/.test(t),
  "a private key block": (t) => /-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(t),
  "a session, chat or scratch path": (t) => /scratchpad|\.claude[\\/]|\.jsonl|AppData/i.test(t),
  "a mention of the excluded script or chat file": (t) => /export_claude_chats|cin-checker-full-chat|ai-chats\/claude-code/i.test(t),
};
for (const [name, test] of Object.entries(checks)) {
  const hits = files.filter((f) => test(fs.readFileSync(f, "utf8")));
  console.log(`${hits.length ? "FOUND" : "none "}  ${name}${hits.length ? ": " + hits.join(", ") : ""}`);
}
// Any long run of letters and digits could be a key that the list above does not know.
const long = new Map();
for (const f of files) for (const m of fs.readFileSync(f, "utf8").matchAll(/(?<![\w/-])(?=[\w-]*\d)(?=[\w-]*[a-z])[A-Za-z0-9_-]{28,}(?![\w/-])/gi)) {
  const v = m[0]; if (values.includes(v)) { console.log("THE KEY IS IN", f); continue; }
  long.set(v, [...(long.get(v) ?? []), f]);
}
console.log(`\nLong texts with letters and digits (${long.size}), none of them the key:`);
for (const [v, f] of long) console.log("  ", v.slice(0, 90), "|", [...new Set(f)].join(", "));
EOF
node "$S/pre/privacy.mjs" "$S/pre/list.txt"; echo; echo "=== every place that names the key's variable"; xargs -d '\n' grep -nE "DATA_GOV_IN_API_KEY|api-key|apiKey|API_KEY" < "$S/pre/list.txt" | cut -c1-190; echo; echo "=== is .env ignored, and was it ever committed?"; git check-ignore -v .env; git log --all --oneline -- .env '*.env' | wc -l; git ls-files | grep -ciE '(^|/)\.env' 
```

**description:** `Search the 21 proposed files for the key, personal data, tokens and private paths, without printing values`

</details>

<details>
<summary>Tool call 816 · Bash: Look for outdated claims about running lookups and for leftover provisional wording · 18:08:32</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && echo "=== comments and texts about when the backend stops"; grep -nEi "still (be )?running|has stopped|have stopped|nothing should|stops the backend|never runs? twice|at most once|only once|exactly once|cannot run twice|same lookup" api/*.js src/*.js public/js/*.js scripts/dev-server.js tests/app.test.js tests/lookup*.test.js tests/register.test.js tests/results.test.js tests/dev-server.test.js public/index.html docs/requirements.md docs/architecture.md README.md CLAUDE.md | cut -c1-330; echo; echo "=== public/js/lookup.js, complete"; cat -n public/js/lookup.js; echo; echo "=== tests/lookup.test.js 66-94"; sed -n '66,94p' tests/lookup.test.js | cat -n; echo; echo "=== words that should be gone"; grep -nEi "provisional|in principle|damaged|to be decided|TBD|undecided|not decided|for now|temporary|later version" $(cat "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/list.txt") | cut -c1-260
```

**description:** `Look for outdated claims about running lookups and for leftover provisional wording`

</details>

<details>
<summary>Tool call 817 · Bash: Read the deployment settings and compare test numbers in the requirements with the tests · 18:08:36</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && cat vercel.json package.json; echo; echo "=== requirements.md 560-577"; sed -n '560,577p' docs/requirements.md; echo; echo "=== T numbers named in the tests"; grep -ohE "\bT[0-9]{1,2}\b" tests/*.test.js | sort -V | uniq -c | awk '{printf "%s(%s) ", $2, $1}'; echo; echo "=== T numbers in the requirements that no test names"; comm -23 <(grep -oE "^\| T[0-9]+" docs/requirements.md | grep -oE "T[0-9]+" | sort -u) <(grep -ohE "\bT[0-9]{1,2}\b" tests/*.test.js | sort -u) | sort -V | tr '\n' ' '; echo; echo "=== requirement ids named in the tests that do not exist"; comm -13 <(grep -ohE "\b(API|IN|ST|OUT|UX|DATA|SEC|CIN|LLP|ID|VAL|REL|DES|MOB|DEL|LIST)-[0-9]+\b" docs/requirements.md | sort -u) <(grep -ohE "\b(API|IN|ST|OUT|UX|DATA|SEC|CIN|LLP|ID|VAL|REL|DES|MOB|DEL|LIST)-[0-9]+\b" tests/*.test.js api/*.js src/*.js public/js/*.js scripts/dev-server.js public/index.html public/styles.css | sort -u) | tr '\n' ' '; echo "(end)"
```

**description:** `Read the deployment settings and compare test numbers in the requirements with the tests`

</details>

<details>
<summary>Output of tool call 815 · 18:09:30</summary>

```text
.env: 1 value(s) to look for
none   the real API key, whole, in parts or encoded
none   an e-mail address
none   a Windows user folder or name
none   a phone number
none   a private address on Vercel (preview)
none   a token of a known kind
none   a private key block
none   a session, chat or scratch path
none   a mention of the excluded script or chat file

Long texts with letters and digits (0), none of them the key:

=== every place that names the key's variable
README.md:121:DATA_GOV_IN_API_KEY=your-key-here
README.md:171:| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the ke
api/lookup.js:52:  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
docs/requirements.md:540:| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
src/register.js:32:export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
src/register.js:34:  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
src/register.js:66:  if (!run.apiKey) return unavailable("key_missing");
src/register.js:73:    "api-key": run.apiKey,
tests/lookup-api.test.js:15:const realKey = process.env.DATA_GOV_IN_API_KEY;
tests/lookup-api.test.js:21:  process.env.DATA_GOV_IN_API_KEY = KEY;
tests/lookup-api.test.js:29:  if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
tests/lookup-api.test.js:30:  else process.env.DATA_GOV_IN_API_KEY = realKey;
tests/lookup-api.test.js:372:    response.writeHead(statusFor[identifier], { Location: otherSite + request.url }).end("moved, api-key=MADE-UP");
tests/lookup-api.test.js:385:  await realFetch(toRegister(`https://example.com/?api-key=${KEY}&filters[CIN]=${asked[0]}`), { redirect: "follow" });
tests/lookup-api.test.js:390:  await sendText(JSON.stringify({ identifiers: [CIN], url: "https://example.com", "api-key": "other", limit: 100 }));
tests/lookup-api.test.js:396:    delete process.env.DATA_GOV_IN_API_KEY;
tests/lookup.test.js:92:    assert.doesNotMatch(text, /DATA_GOV|api-key|api\.data\.gov\.in/, file.name);
tests/register.test.js:58:const lookUp = (identifiers, limits = FAST) => lookUpAll(identifiers, { apiKey: KEY, today: TODAY, limits });
tests/register.test.js:98:    assert.deepEqual(Object.fromEntries(address.searchParams), { "api-key": KEY, format: "json", "filters[CIN]": CIN, limit: "2" });
tests/register.test.js:240:    for (const apiKey of [undefined, ""]) {
tests/register.test.js:241:      const results = await lookUpAll([CIN, LLPIN], { apiKey, today: TODAY, limits: FAST });

=== is .env ignored, and was it ever committed?
.gitignore:10:.env	.env
0
0
```

</details>

<details>
<summary>Output of tool call 816 · 18:09:33</summary>

```text
=== comments and texts about when the backend stops
api/lookup.js:47:  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
public/js/app.js:48:// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
public/js/app.js:162:// Lookups that are still running carry on, and their answers are remembered.
public/js/lookup.js:11:// it is closed. Vercel stops the backend after 40 (vercel.json), so nothing should still be running.
tests/app.test.js:307:      assert.equal(requests[0].signal.aborted, false); // we do not assume that the backend has stopped
tests/app.test.js:459:  assert.equal(button.disabled, true); // the newer one is still running
tests/lookup.test.js:82:  // When the page may ask again, the backend has stopped, even if the request took a while to arrive.
docs/requirements.md:173:| LIST-9 | `identifiersToLookUp` contains **normalized text values**, each exactly once, in the order they first appeared, and never more than 25 |
docs/architecture.md:145:| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |
docs/architecture.md:154:- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
docs/architecture.md:162:  - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 
docs/architecture.md:163:- A request that needs more than 20 seconds just to reach the backend could still be running after 60.

=== public/js/lookup.js, complete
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

=== tests/lookup.test.js 66-94
     1	  t.mock.timers.enable({ apis: ["setTimeout"] });
     2	  const request = new AbortController();
     3	  const waiting = lookUp(hang, request);
     4	  t.mock.timers.tick(59_999);
     5	  assert.equal(request.signal.aborted, false);
     6	  t.mock.timers.tick(1);
     7	  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
     8	});
     9	
    10	test("UX-10: the time limits in different files fit together", async () => {
    11	  const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
    12	  const backendLimitMs = vercel.functions["api/lookup.js"].maxDuration * 1_000;
    13	
    14	  assert.equal(WAIT_LIMIT_MS, 35_000);
    15	  assert.ok(LIMITS.totalMs + 5_000 <= WAIT_LIMIT_MS); // normally, the reply arrives while the page is waiting
    16	  assert.ok(LIMITS.totalMs + 5_000 <= backendLimitMs); // and Vercel never cuts it off
    17	  // When the page may ask again, the backend has stopped, even if the request took a while to arrive.
    18	  assert.ok(backendLimitMs + 15_000 <= REQUEST_LIMIT_MS);
    19	});
    20	
    21	test("T39: no file sent to the browser mentions the key or data.gov.in's API", async () => {
    22	  const folder = new URL("../public/", import.meta.url);
    23	  const files = (await readdir(folder, { recursive: true, withFileTypes: true })).filter((file) => file.isFile());
    24	  assert.ok(files.length >= 7);
    25	  for (const file of files) {
    26	    const text = await readFile(`${file.parentPath}/${file.name}`, "utf8");
    27	    assert.doesNotMatch(text, /DATA_GOV|api-key|api\.data\.gov\.in/, file.name);
    28	  }
    29	});

=== words that should be gone
CLAUDE.md:54:- **Hosting test:** done on 30 December 2026. Vercel's Mumbai servers can reach data.gov.in. `api/hosting-check.js` is temporary: report before removing it.
CLAUDE.md:66:- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover the design. `tests/app.test.js` runs the real `app.js` on a small pretend page.
README.md:77:**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is rec
README.md:148:│   └── hosting-check.js    Temporary connection test, to be removed
docs/architecture.md:67:│   └── hosting-check.js    Temporary: the early hosting test. To be removed
docs/architecture.md:299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in a
docs/requirements.md:345:| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
docs/requirements.md:381:- **ST-1 (MUST) [D]** While a lookup is running, show "Checking the register…". This is temporary, not a final state.
docs/requirements.md:822:| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
docs/requirements.md:879:On 30 December 2026 the developer accepted the stronger UX-4, and approved API-9, IN-18 and SEC-9 in principle.
tests/dev-server.test.js:2:// These tests run a copy of the server in a temporary folder with made-up files,
tests/register.test.js:182:describe("temporary failures get one retry", () => {
```

</details>

<details>
<summary>Output of tool call 817 · 18:09:35</summary>

```text
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["bom1"],
  "functions": {
    "api/hosting-check.js": { "maxDuration": 15 },
    "api/lookup.js": { "maxDuration": 40 }
  }
}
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

=== requirements.md 560-577
- **An entry that is not valid** gets its own result, with its position in the request, even if the same entry was sent twice. So does a foreign company number, which is "Not supported" (ID-2).
- **A valid identifier** is matched by the identifier itself, and its result has no position. Repeats share one result.

## 12. Performance and reliability

| ID | Level | Requirement | Source |
|---|---|---|---|
| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
| REL-4 | MUST | One failed lookup does not affect other results | [D] |
| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |

**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.


=== T numbers named in the tests
T1(1) T2(1) T3(3) T4(2) T5(1) T6(2) T7(1) T8(4) T9(2) T10(2) T11(1) T12(1) T13(1) T14(2) T15(1) T16(2) T17(1) T18(1) T19(1) T20(3) T21(2) T22(1) T23(1) T24(2) T25(1) T26(2) T27(1) T28(1) T29(1) T30(1) T31(1) T32(1) T33(2) T34(2) T35(1) T36(1) T37(2) T38(2) T39(1) T40(1) T42(1) T44(1) T47(2) T54(1) T56(2) T57(1) T58(1) T59(2) T60(2) T61(2) T62(1) T63(3) T64(1) T65(2) T66(1) T67(2) T68(1) T69(1) T70(4) T71(5) T72(3) T73(3) T74(3) T75(3) T76(3) T77(3) T78(3) T79(4) T80(4) T81(2) T82(2) T83(1) T84(1) T85(1) T86(1) T87(4) T88(1) T89(1) T90(1) T94(1) T95(2) 
=== T numbers in the requirements that no test names
T41 T43 T45 T46 T48 T49 T50 T51 T52 T53 T55 T91 T92 T93 
=== requirement ids named in the tests that do not exist
(end)
```

</details>

### Claude · 30 December 2026, 18:09:42 IST

Nothing private is in the 21 files. T91, T92 and T93 aren't named in any test, so I'll check whether they're covered under other names, and compare the documents with the real files.

<details>
<summary>Tool call 818 · Bash: Find the tests for T91 to T94 and read the page's own text · 18:09:45</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && echo "=== tests for T91 (35 seconds, UX-10), T92 (redirects, API-9), T93 (limits, IN-18), T94 (SEC-9)"; grep -nE "(test|it|describe)\(.*(UX-10|API-9|IN-18|SEC-9|IN-14|redirect|35 seconds|2,000|2,001|50 entries|51)" tests/app.test.js tests/lookup.test.js tests/lookup-api.test.js tests/register.test.js tests/dev-server.test.js | cut -c1-230; echo; echo "=== where T58 is named"; grep -nE "\bT58\b" tests/*.test.js | cut -c1-200; echo; echo "=== T6: the words for the limit"; grep -nE "limit reached|Not checked" public/js/*.js public/index.html docs/requirements.md README.md docs/architecture.md | cut -c1-220; echo; echo "=== index.html, complete"; cat -n public/index.html
```

**description:** `Find the tests for T91 to T94 and read the page's own text`

</details>

<details>
<summary>Output of tool call 818 · 18:09:46</summary>

```text
=== tests for T91 (35 seconds, UX-10), T92 (redirects, API-9), T93 (limits, IN-18), T94 (SEC-9)
tests/app.test.js:297:  describe("UX-10: no reply within 35 seconds", () => {
tests/lookup.test.js:65:test("UX-10: a request without a reply is closed after 60 seconds, and not before", async (t) => {
tests/lookup.test.js:75:test("UX-10: the time limits in different files fit together", async () => {
tests/lookup-api.test.js:126:describe("IN-14: an entry that is not valid gets its own answer, and never stops the others", () => {
tests/lookup-api.test.js:177:describe("IN-18: limits on one request", () => {
tests/lookup-api.test.js:182:  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
tests/lookup-api.test.js:224:  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
tests/lookup-api.test.js:244:  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
tests/lookup-api.test.js:268:describe("SEC-9: the size of a reply", () => {
tests/lookup-api.test.js:281:  test("50 entries with every possible mistake: at most 20,000 bytes", async () => {
tests/lookup-api.test.js:354:test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
tests/register.test.js:102:  test("SEC-9: a record of more than 600 bytes is refused whole", async () => {
tests/register.test.js:118:  test("SEC-9: no detail is ever cut: it is given in full, or the whole record is refused", async () => {

=== where T58 is named
tests/list.test.js:3:// T58 is a speed benchmark, so it is deliberately not here.

=== T6: the words for the limit
public/js/results.js:88:  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
public/js/results.js:130:      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
docs/requirements.md:125:| IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
docs/requirements.md:182:`limit_reached` is shown to the user as "Register not checked — lookup limit reached" (IN-16).
docs/requirements.md:378:| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
docs/requirements.md:403:**When the register was not checked**, follow the "not found or unavailable" columns, but show "Not checked" in place of "Not available" [D].
docs/requirements.md:492:| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
docs/requirements.md:604:| T6 | 30 different valid identifiers | 30 results. The first 25 are looked up. The last 5 say "Register not checked — lookup limit reached" and still show decoded CIN details |
docs/requirements.md:897:| 25 different valid numbers (IN-11, IN-18) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
README.md:69:| Not checked | It came after the first 25, so nobody asked the register | "Not checked" |
docs/architecture.md:229:Entries that `list.js` marks `limit_reached` are never sent. The page shows them as "Not checked".

=== index.html, complete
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
```

</details>

<details>
<summary>Tool call 819 · Bash: Compare the documents' file lists, links and limits with the real project · 18:09:57</summary>

**command:**

````bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/docs-vs-files.mjs" <<'EOF'
// Compares the file lists in README.md and architecture.md with the real files, and checks links.
import fs from "node:fs"; import path from "node:path";
const tree = (file) => { const text = fs.readFileSync(file, "utf8").replace(/\r/g, ""); const block = text.split("```").find((b) => b.includes("├── public/")); const out = []; const stack = [];
  for (const line of block.split("\n")) { const m = /^((?:│   |    )*)(?:├── |└── )(\S+)/.exec(line); if (!m) continue; const depth = m[1].length / 4; stack.length = depth; stack.push(m[2].replace(/\/$/, "")); if (/\.\w+$/.test(m[2])) out.push(stack.join("/")); } return out; };
for (const doc of ["README.md", "docs/architecture.md"]) { const listed = tree(doc); console.log(`${doc}: ${listed.length} files listed; missing on disk: ${listed.filter((f) => !fs.existsSync(f)).join(", ") || "none"}`);
  const real = ["public", "public/js", "api", "src", "scripts", "docs"].flatMap((d) => fs.readdirSync(d).filter((f) => fs.statSync(path.join(d, f)).isFile() && f !== ".gitkeep").map((f) => `${d}/${f}`));
  console.log(`   real files that it does not list: ${real.filter((f) => !listed.includes(f)).join(", ") || "none"}`); }
// Links between documents, and links to headings.
const slug = (h) => h.toLowerCase().replace(/`/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");
for (const doc of ["README.md", "docs/architecture.md", "docs/requirements.md", "CLAUDE.md"]) { const text = fs.readFileSync(doc, "utf8"); let n = 0; const bad = [];
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) { if (/^https?:/.test(m[1])) continue; n++; const [p, a] = m[1].split("#"); const target = p ? path.join(path.dirname(doc), p) : doc; if (!fs.existsSync(target)) { bad.push(m[1]); continue; } if (a) { const heads = [...fs.readFileSync(target, "utf8").matchAll(/^#+ (.+?)\r?$/gm)].map((h) => slug(h[1])); if (!heads.includes(a)) bad.push(m[1]); } }
  console.log(`${doc}: ${n} links inside the project, broken: ${bad.join(", ") || "none"}`); }
// Numbers that must be the same everywhere.
const v = JSON.parse(fs.readFileSync("vercel.json")), p = JSON.parse(fs.readFileSync("package.json"));
const api = fs.readFileSync("api/lookup.js", "utf8"), reg = fs.readFileSync("src/register.js", "utf8"), page = fs.readFileSync("public/js/lookup.js", "utf8"), list = fs.readFileSync("public/js/list.js", "utf8");
console.log("vercel.json functions that do not exist:", Object.keys(v.functions).filter((f) => !fs.existsSync(f)).join(", ") || "none", "| region", v.regions, "| lookup limit", v.functions["api/lookup.js"].maxDuration, "s | Node", p.engines.node, "| dependencies", Object.keys(p.dependencies ?? {}).length + Object.keys(p.devDependencies ?? {}).length);
console.log("limits in api/lookup.js:", [...api.matchAll(/^(?:export )?const ([A-Z_]+) = ([\d_]+);/gm)].map((m) => `${m[1]}=${m[2]}`).join(", "));
console.log("limits in src/register.js:", reg.match(/LIMITS = [\s\S]*?\}/)?.[0].replace(/\s+/g, " "), [...reg.matchAll(/const ([A-Z_]+) = ([\d_]+);/g)].map((m) => `${m[1]}=${m[2]}`).join(", "));
console.log("limits in public/js/lookup.js:", [...page.matchAll(/const ([A-Z_]+) = ([\d_]+);/g)].map((m) => `${m[1]}=${m[2]}`).join(", "), "| list.js:", [...list.matchAll(/const ([A-Z_]+) = ([\d_]+);/g)].map((m) => `${m[1]}=${m[2]}`).join(", "));
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/docs-vs-files.mjs"
````

**description:** `Compare the documents' file lists, links and limits with the real project`

</details>

<details>
<summary>Output of tool call 819 · 18:10:12</summary>

```text
README.md: 18 files listed; missing on disk: none
   real files that it does not list: scripts/export_claude_chats.py
docs/architecture.md: 14 files listed; missing on disk: none
   real files that it does not list: scripts/export_claude_chats.py, docs/architecture.md, docs/requirements.md, docs/research.md
README.md: 2 links inside the project, broken: none
docs/architecture.md: 2 links inside the project, broken: none
docs/requirements.md: 4 links inside the project, broken: none
CLAUDE.md: 0 links inside the project, broken: none
vercel.json functions that do not exist: none | region [ 'bom1' ] | lookup limit 40 s | Node 24.x | dependencies 0
limits in api/lookup.js: MAX_REQUEST_BYTES=2_000, MAX_ERROR_BYTES=5_000, MAX_REPEATED_CHARACTERS=100
limits in src/register.js: LIMITS = { atOnce: 3, // API-3 attemptMs: 8_000, // API-4 retryDelayMs: 1_000, // API-5 totalMs: 30_000, // API-7 } MAX_RECORD_BYTES=600
limits in public/js/lookup.js: WAIT_LIMIT_MS=35_000, REQUEST_LIMIT_MS=60_000 | list.js: MAX_INPUT_LENGTH=50_000, MAX_LOOKUPS=25
```

</details>

**Progress note · 18:10:25**

The docs now match the real files and limits. I'm building the diff outside the staging area and testing it on a clean copy of the last commit that has no `.env`, chat, or export script.



<details>
<summary>Tool call 820 · Bash: Build the complete proposed diff in the scratchpad, grouped by file, without staging anything · 18:10:32</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; OUT="$S/review/proposed-commit.diff"; : > "$OUT"; : > "$S/pre/diff-index.txt"
order="api/lookup.js src/register.js public/index.html public/styles.css public/js/app.js public/js/list.js public/js/lookup.js public/js/results.js package.json vercel.json scripts/dev-server.js tests/app.test.js tests/dev-server.test.js tests/lookup-api.test.js tests/lookup.test.js tests/register.test.js tests/results.test.js README.md CLAUDE.md docs/architecture.md docs/requirements.md"
diff <(printf "%s\n" $order | sort) <(sort "$S/pre/list.txt") > /dev/null && echo "the order has the same 21 files as the list"
n=0
for f in $order; do n=$((n+1)); if git ls-files --error-unmatch "$f" >/dev/null 2>&1; then kind="changed"; body=$(git -c core.pager= diff --no-color --no-ext-diff HEAD -- "$f" 2>/dev/null; echo x); else kind="new"; body=$(git diff --no-color --no-ext-diff --no-index -- /dev/null "$f" 2>/dev/null; echo x); fi; body="${body%x}"
 add=$(printf "%s" "$body" | grep -cE '^\+([^+]|$|\+[^+]|\+\+[^ ])'); del=$(printf "%s" "$body" | grep -cE '^-([^-]|$|-[^-]|--[^ ])')
 start=$(( $(wc -l < "$OUT") + 1 ))
 printf "%s\n" "######## $n of 21: $f ($kind)" >> "$OUT"; printf "%s" "$body" >> "$OUT"
 printf "%s\t%s\t%s\t%s\t%s\n" "$start" "$f" "$kind" "$add" "$del" >> "$S/pre/diff-index.txt"; done
echo "=== start line, file, kind, lines added, lines removed (my own count)"; column -t -s $'\t' "$S/pre/diff-index.txt"; echo "=== Git's own count for changed files"; git diff --numstat HEAD 2>/dev/null; echo "=== new files, lines"; for f in $order; do git ls-files --error-unmatch "$f" >/dev/null 2>&1 || wc -l "$f"; done; echo "=== totals"; awk -F'\t' '{a+=$4; d+=$5} END {print a " added, " d " removed"}' "$S/pre/diff-index.txt"; wc -l -c "$OUT"; grep -c '^diff --git' "$OUT"; echo "=== staged after building it: $(git diff --cached --name-only 2>/dev/null | wc -l)"
```

**description:** `Build the complete proposed diff in the scratchpad, grouped by file, without staging anything`

</details>

<details>
<summary>Output of tool call 820 · 18:12:03</summary>

```text
the order has the same 21 files as the list
=== start line, file, kind, lines added, lines removed (my own count)
1     api/lookup.js             new      131  0
139   src/register.js           new      155  0
301   public/index.html         changed  3    0
330   public/styles.css         changed  26   1
404   public/js/app.js          changed  112  9
646   public/js/list.js         changed  1    1
660   public/js/lookup.js       new      43   0
710   public/js/results.js      changed  122  8
888   package.json              changed  1    1
902   vercel.json               changed  2    1
916   scripts/dev-server.js     changed  26   0
963   tests/app.test.js         new      493  0
1463  tests/dev-server.test.js  changed  40   4
1550  tests/lookup-api.test.js  new      418  0
1975  tests/lookup.test.js      new      94   0
2076  tests/register.test.js    new      312  0
2395  tests/results.test.js     changed  264  0
2688  README.md                 changed  87   10
2855  CLAUDE.md                 changed  15   5
2890  docs/architecture.md      changed  160  31
3165  docs/requirements.md      changed  107  13
=== Git's own count for changed files
15	5	CLAUDE.md
87	10	README.md
160	31	docs/architecture.md
107	13	docs/requirements.md
1	1	package.json
3	0	public/index.html
112	9	public/js/app.js
1	1	public/js/list.js
122	8	public/js/results.js
26	1	public/styles.css
26	0	scripts/dev-server.js
40	4	tests/dev-server.test.js
264	0	tests/results.test.js
2	1	vercel.json
=== new files, lines
131 api/lookup.js
155 src/register.js
43 public/js/lookup.js
493 tests/app.test.js
418 tests/lookup-api.test.js
94 tests/lookup.test.js
312 tests/register.test.js
=== totals
2612 added, 84 removed
  3414 192030 C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/review/proposed-commit.diff
21
=== staged after building it: 0
```

</details>

### Claude · 30 December 2026, 18:12:07 IST

My count matches Git's for every file: 2,612 lines added and 84 removed. Now I'll apply that diff to a clean copy of the last commit and test it.

<details>
<summary>Tool call 821 · Bash: Rebuild the future commit in the scratchpad from the last commit plus the saved diff, and compare it with the project · 18:12:12</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; LFC="$S/pre/copy-lf"; [ -e "$LFC" ] && echo "copy exists already" && exit 1; mkdir -p "$LFC"
git ls-tree -r --name-only HEAD | while IFS= read -r f; do mkdir -p "$LFC/$(dirname "$f")"; git show "HEAD:$f" > "$LFC/$f"; done
echo "files in the last commit: $(git ls-tree -r --name-only HEAD | wc -l), in the copy: $(find "$LFC" -type f | wc -l)"
echo "=== apply the saved diff to the copy (outside any Git repository)"; (cd "$LFC" && GIT_CEILING_DIRECTORIES="$S" git -c core.autocrlf=false apply --check "$S/review/proposed-commit.diff" && GIT_CEILING_DIRECTORIES="$S" git -c core.autocrlf=false apply --whitespace=error-all "$S/review/proposed-commit.diff"; echo "exit $?")
echo "=== is every proposed file now the same as in the project? (line endings aside)"; same=0; while IFS= read -r f; do if cmp -s <(tr -d '\r' < "$f") "$LFC/$f"; then same=$((same+1)); else echo "DIFFERENT: $f"; fi; done < "$S/pre/list.txt"; echo "$same of 21 the same"
echo "=== files in the copy"; (cd "$LFC" && find . -type f | sort)
echo "=== nothing excluded is there:"; find "$LFC" \( -name '.env*' -o -name '*export*' -o -path '*claude-code*' -o -name '*.jsonl' -o -name '*.log' -o -name '*.diff' \) | wc -l
```

**description:** `Rebuild the future commit in the scratchpad from the last commit plus the saved diff, and compare it with the project`

</details>

<details>
<summary>Output of tool call 821 · 18:12:21</summary>

```text
files in the last commit: 26, in the copy: 26
=== apply the saved diff to the copy (outside any Git repository)
exit 0
=== is every proposed file now the same as in the project? (line endings aside)
21 of 21 the same
=== files in the copy
./.gitignore
./CLAUDE.md
./README.md
./ai-chats/.gitkeep
./api/hosting-check.js
./api/lookup.js
./docs/.gitkeep
./docs/architecture.md
./docs/requirements.md
./docs/research.md
./package.json
./public/.gitkeep
./public/index.html
./public/js/app.js
./public/js/codes.js
./public/js/identifiers.js
./public/js/list.js
./public/js/lookup.js
./public/js/results.js
./public/styles.css
./scripts/dev-server.js
./src/.gitkeep
./src/register.js
./tests/.gitkeep
./tests/app.test.js
./tests/dev-server.test.js
./tests/identifiers.test.js
./tests/list.test.js
./tests/lookup-api.test.js
./tests/lookup.test.js
./tests/register.test.js
./tests/results.test.js
./vercel.json
=== nothing excluded is there:
0
```

</details>

**Progress note · 18:12:26**

The diff checks out against the last commit's 21 files, so I'm running the tests on that copy with Linux/Mac line endings, then with Windows ones.



<details>
<summary>Tool call 822 · Bash: Run all tests on the clean copy with LF line endings · 18:12:28</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/pre/copy-lf" && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pre/test-lf.txt" 2>&1; echo "copy with LF: exit $?"; grep -E "^ℹ (tests|pass|fail|cancelled|skipped|todo|duration)" "$S/pre/test-lf.txt"; grep -nE "^\s*(✖|﹣)" "$S/pre/test-lf.txt" | head
```

**description:** `Run all tests on the clean copy with LF line endings`

**timeout:** `125000`

</details>

<details>
<summary>Tool call 823 · Bash: Run all tests on a clean copy with Windows line endings · 18:12:31</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cp -r "$S/pre/copy-lf" "$S/pre/copy-crlf" && cd "$S/pre/copy-crlf" && node -e '
const fs=require("fs"),path=require("path"); let n=0;
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p=path.join(d,e.name); if (e.isDirectory()) walk(p); else { const t=fs.readFileSync(p,"utf8"); if (!t.includes("\n")) continue; fs.writeFileSync(p, t.replace(/\r?\n/g,"\r\n")); n++; } } })(".");
console.log("files changed to Windows line endings:", n);' && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pre/test-crlf.txt" 2>&1; echo "copy with CRLF: exit $?"; grep -E "^ℹ (tests|pass|fail|cancelled|skipped|todo|duration)" "$S/pre/test-crlf.txt"; grep -nE "^\s*(✖|﹣)" "$S/pre/test-crlf.txt" | head
```

**description:** `Run all tests on a clean copy with Windows line endings`

**timeout:** `125000`

</details>

<details>
<summary>Tool call 824 · Bash: Run all tests in the project itself · 18:12:33</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/pre/test-project.txt" 2>&1; echo "project: exit $?"; grep -E "^ℹ (tests|pass|fail|cancelled|skipped|todo|duration)" "$S/pre/test-project.txt"; grep -nE "^\s*(✖|﹣)" "$S/pre/test-project.txt" | head
```

**description:** `Run all tests in the project itself`

**timeout:** `125000`

</details>

<details>
<summary>Output of tool call 822 · 18:12:33</summary>

```text
copy with LF: exit 0
ℹ tests 410
ℹ pass 409
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 3095.6178
71:  ﹣ a file link to the outside (2.7782ms) # this computer does not allow file links (EPERM)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 823 · 18:12:39</summary>

```text
files changed to Windows line endings: 28
copy with CRLF: exit 0
ℹ tests 410
ℹ pass 409
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 2903.0744
71:  ﹣ a file link to the outside (2.2097ms) # this computer does not allow file links (EPERM)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 824 · 18:12:44</summary>

```text
project: exit 0
ℹ tests 410
ℹ pass 409
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 3138.4908
71:  ﹣ a file link to the outside (2.2401ms) # this computer does not allow file links (EPERM)
```

</details>

### Claude · 30 December 2026, 18:12:50 IST

All three runs give the same result: 409 passed, 0 failed, 1 skipped. Now I'll proofread the saved diff itself, starting with the production code.

<details>
<summary>Tool call 825 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\proposed-commit.diff · 18:12:52</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\proposed-commit.diff`

**offset:** `1`

**limit:** `405`

</details>

<details>
<summary>Output of tool call 825 · 18:12:52</summary>

```text
1	######## 1 of 21: api/lookup.js (new)
2	diff --git a/api/lookup.js b/api/lookup.js
3	new file mode 100644
4	index 0000000..569a604
5	--- /dev/null
6	+++ b/api/lookup.js
7	@@ -0,0 +1,131 @@
8	+// The backend function behind POST /api/lookup. Vercel runs it when the page sends a request.
9	+// Anyone can call this address without using our page, so it checks everything again (SEC-5).
10	+//
11	+// Request: { "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
12	+// Reply:   { "results": [{ identifier, outcome, reason, record }, ...] }
13	+//          outcome: "found", "not_found" or "unavailable"
14	+//          reason:  null, or for "unavailable": "rate_limited", "record_too_large" or "error"
15	+//          record:  null, or for "found": the details from src/register.js
16	+// Match these results to entries by "identifier", not by their order.
17	+//
18	+// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
19	+// has the outcome "invalid" or "not_supported", and two more details:
20	+//          position: its place in the request, counting from 1
21	+//          errors:   exactly what is wrong, as [{ code, message }, ...]
22	+
23	+import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
24	+import { MAX_LOOKUPS } from "../public/js/list.js";
25	+import { lookUpAll } from "../src/register.js";
26	+
27	+// Limits for one request (IN-18). Our page needs far less: 25 CINs are about 600 bytes.
28	+const MAX_REQUEST_BYTES = 2_000;
29	+const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
30	+
31	+// Limits for the reply (SEC-9), because explaining a mistake can take 30 times as much text as the
32	+// mistake itself. With them, a reply never has more than 30,000 bytes. The calculation is in
33	+// docs/architecture.md, section 5.
34	+const MAX_ERROR_BYTES = 5_000; // for all entries together. Enough to explain 25 ordinary mistakes in full
35	+const MAX_REPEATED_CHARACTERS = 100; // of an entry that is not valid
36	+
37	+export async function POST(request) {
38	+  // A form on another website cannot send JSON without permission, and we never give it.
39	+  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
40	+    return refuse(415, "Send the request as JSON.");
41	+  }
42	+  const text = await readText(request);
43	+  if (text === null) {
44	+    return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
45	+  }
46	+
47	+  const list = readList(text);
48	+  if (list.length > MAX_ENTRIES) return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`);
49	+
50	+  // An entry longer than 100 characters is not valid either (IN-12), and never stops the others.
51	+  const currentYear = currentYearInIndia();
52	+  const entries = list.map((entry) => checkIdentifier(entry, currentYear));
53	+  const valid = entries.filter((entry) => entry.valid);
54	+  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
55	+  if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
56	+    return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
57	+  }
58	+
59	+  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
60	+  logProblems(lookups);
61	+  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...describeRejected(entries)] });
62	+}
63	+
64	+// Returns the text of the request, or null if it is too large. Most requests say how large they
65	+// are, so those are refused without reading them.
66	+async function readText(request) {
67	+  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;
68	+  const text = await request.text();
69	+  return Buffer.byteLength(text) > MAX_REQUEST_BYTES ? null : text;
70	+}
71	+
72	+// Returns the list in the request, or an empty list if there is none.
73	+function readList(text) {
74	+  try {
75	+    const list = JSON.parse(text)?.identifiers;
76	+    return Array.isArray(list) ? list : [];
77	+  } catch {
78	+    return [];
79	+  }
80	+}
81	+
82	+// Gives a result for each entry that is not valid.
83	+function describeRejected(entries) {
84	+  let room = MAX_ERROR_BYTES;
85	+
86	+  // When there is no room left, an error has only its code, such as "CIN_STATE", and no message.
87	+  function describeError(error) {
88	+    room -= Buffer.byteLength(JSON.stringify(error));
89	+    return room >= 0 ? error : { code: error.code };
90	+  }
91	+
92	+  return entries
93	+    .map((entry, index) => ({ ...entry, position: index + 1 }))
94	+    .filter((entry) => !entry.valid)
95	+    .map(({ kind, original, position, errors }) => ({
96	+      identifier: shorten(original),
97	+      position,
98	+      outcome: kind === "FOREIGN" ? "not_supported" : "invalid", // a foreign number is not "invalid" (ID-2)
99	+      reason: null,
100	+      record: null,
101	+      errors: errors.map(describeError),
102	+    }));
103	+}
104	+
105	+// Repeats what was sent, so that the sender can recognise it, but never a very long text.
106	+// "position" says exactly which entry it was.
107	+function shorten(entry) {
108	+  const text = typeof entry === "string" ? entry : JSON.stringify(entry);
109	+  const characters = [...text]; // by character, so an emoji is never cut in half
110	+  if (characters.length <= MAX_REPEATED_CHARACTERS) return entry;
111	+  return `${characters.slice(0, MAX_REPEATED_CHARACTERS).join("")}…`;
112	+}
113	+
114	+// Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
115	+function logProblems(results) {
116	+  const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);
117	+  if (reasons.length === 0) return;
118	+
119	+  const counts = [...new Set(reasons)].map((reason) => `${reason}: ${reasons.filter((other) => other === reason).length}`);
120	+  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
121	+}
122	+
123	+// The page explains these two reasons: waiting helps with the first, but not with the second (ST-5).
124	+const REASONS_FOR_VISITORS = new Set(["rate_limited", "record_too_large"]);
125	+
126	+// Every other reason becomes "error". The log has the real one.
127	+function hideTechnicalReason(result) {
128	+  if (result.outcome !== "unavailable" || REASONS_FOR_VISITORS.has(result.reason)) return result;
129	+  return { ...result, reason: "error" };
130	+}
131	+
132	+function refuse(status, message) {
133	+  return reply(status, { error: message });
134	+}
135	+
136	+function reply(status, body) {
137	+  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
138	+}
139	######## 2 of 21: src/register.js (new)
140	diff --git a/src/register.js b/src/register.js
141	new file mode 100644
142	index 0000000..62f25ea
143	--- /dev/null
144	+++ b/src/register.js
145	@@ -0,0 +1,155 @@
146	+// Looks up companies and LLPs in the data.gov.in register. Backend only, because it uses the API key.
147	+// The key is part of every request address. So never log or return an address or an error's
148	+// own text: we use only our own short reasons, such as "timeout" (SEC-3).
149	+// IDs such as API-5 refer to docs/requirements.md.
150	+
151	+import { setTimeout as wait } from "node:timers/promises";
152	+
153	+const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
154	+
155	+export const LIMITS = {
156	+  atOnce: 3, // API-3
157	+  attemptMs: 8_000, // API-4
158	+  retryDelayMs: 1_000, // API-5
159	+  totalMs: 30_000, // API-7
160	+};
161	+
162	+// The most that the details of one company or LLP may take in our reply (SEC-9). Those of Reliance take
163	+// 153 bytes. A larger record is refused whole: it is never cut, and no part of it is shown.
164	+const MAX_RECORD_BYTES = 600;
165	+
166	+// Problems that may pass by themselves. Being rate limited is not one of them (API-5).
167	+const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
168	+
169	+// Old names and spellings found in the register (OUT-6).
170	+const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
171	+const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
172	+
173	+// Looks up a list of different, valid, normalized identifiers. Gives one result for each,
174	+// in the same order: { identifier, outcome, reason, record }.
175	+// outcome is "found", "not_found" or "unavailable". It never throws because a lookup failed.
176	+// today is a date such as "2026-12-30".
177	+export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
178	+  // Shared by every lookup in this submission.
179	+  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
180	+  const results = [];
181	+  let next = 0;
182	+
183	+  // Each worker takes the next identifier as soon as it has finished one.
184	+  // Three workers therefore mean never more than three requests at once.
185	+  async function work() {
186	+    while (next < identifiers.length) {
187	+      const position = next++;
188	+      const identifier = identifiers[position];
189	+      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
190	+    }
191	+  }
192	+  await Promise.all(Array.from({ length: limits.atOnce }, work));
193	+  return results;
194	+}
195	+
196	+// The date in India at a given moment. India is 5½ hours ahead of UTC all year (CIN-17).
197	+export function todayInIndia(now = new Date()) {
198	+  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
199	+}
200	+
201	+async function lookUpOne(identifier, run) {
202	+  const result = await tryOnce(identifier, run);
203	+  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
204	+  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
205	+
206	+  await wait(run.limits.retryDelayMs);
207	+  return tryOnce(identifier, run);
208	+}
209	+
210	+async function tryOnce(identifier, run) {
211	+  if (!run.apiKey) return unavailable("key_missing");
212	+  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
213	+  const timeLeft = run.endsAt - Date.now();
214	+  if (timeLeft <= 0) return unavailable("out_of_time");
215	+
216	+  const address = new URL(REGISTER_ADDRESS);
217	+  address.search = new URLSearchParams({
218	+    "api-key": run.apiKey,
219	+    format: "json",
220	+    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
221	+    limit: "2", // one is normal, and two would show that something is wrong
222	+  });
223	+
224	+  try {
225	+    const response = await fetch(address, {
226	+      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
227	+      redirect: "error", // following a redirect could send the key to another site
228	+    });
229	+    if (response.status === 429) {
230	+      run.rateLimited = true;
231	+      return unavailable("rate_limited");
232	+    }
233	+    if (!response.ok) return unavailable(`http_${response.status}`);
234	+    return readReply(await response.json(), identifier, run.today);
235	+  } catch (error) {
236	+    if (error?.name === "TimeoutError") return unavailable("timeout");
237	+    if (error instanceof SyntaxError) return unavailable("unreadable_reply");
238	+    return unavailable("connection_failed");
239	+  }
240	+}
241	+
242	+function readReply(reply, identifier, today) {
243	+  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
244	+  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };
245	+
246	+  const [found] = reply.records;
247	+  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
248	+
249	+  const record = readRecord(found, today);
250	+  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("record_too_large");
251	+  return { outcome: "found", reason: null, record };
252	+}
253	+
254	+// Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
255	+// A detail that is blank or cannot be right becomes null.
256	+function readRecord(found, today) {
257	+  const listing = readText(found.Listingstatus);
258	+  const givenDate = found.CompanyRegistrationdate_date;
259	+  const date = readText(givenDate);
260	+  const dateIsUsable = date !== null && isUsableDate(date, today);
261	+  return {
262	+    name: readText(found.CompanyName),
263	+    status: readText(found.CompanyStatus),
264	+    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
265	+    state: readState(found.CompanyStateCode),
266	+    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
267	+    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
268	+    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
269	+  };
270	+}
271	+
272	+function readText(value) {
273	+  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
274	+}
275	+
276	+function isBlank(value) {
277	+  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
278	+}
279	+
280	+// The register writes states in lowercase, such as "tamil nadu".
281	+function readState(value) {
282	+  const name = readText(value)?.toLowerCase();
283	+  if (!name) return null;
284	+  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
285	+  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
286	+}
287	+
288	+// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
289	+function isUsableDate(date, today) {
290	+  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
291	+
292	+  const parsed = new Date(`${date}T00:00:00Z`);
293	+  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
294	+  // Dates written like this can be compared as text, because the largest part comes first.
295	+  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
296	+}
297	+
298	+function unavailable(reason) {
299	+  return { outcome: "unavailable", reason, record: null };
300	+}
301	######## 3 of 21: public/index.html (changed)
302	diff --git a/public/index.html b/public/index.html
303	index 9ae09fb..6f11edc 100644
304	--- a/public/index.html
305	+++ b/public/index.html
306	@@ -36,6 +36,7 @@
307	         <button id="example-button" class="button button-quiet" type="button">Try an example</button>
308	         <button id="check-button" class="button button-main" type="button">Check</button>
309	       </div>
310	+      <p class="privacy">Up to 25 valid numbers are sent through our server to data.gov.in, to look up names and other details. Nothing else you paste leaves your browser.</p>
311	       <noscript><p class="input-error">This page needs JavaScript. Please turn it on in your browser and reload.</p></noscript>
312	     </section>
313	 
314	@@ -47,6 +48,7 @@
315	       <h2 id="results-heading" tabindex="-1" aria-describedby="summary">Results</h2>
316	       <p id="summary" class="summary"></p>
317	       <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>
318	+      <p id="register-summary" class="register-summary" role="status"></p>
319	 
320	       <fieldset class="filter">
321	         <legend>Show</legend>
322	@@ -60,6 +62,7 @@
323	         <p id="progress" role="status"></p>
324	         <button id="more-button" class="button button-quiet" type="button" hidden></button>
325	       </div>
326	+      <p class="register-source">Details marked “From register” come from a dated copy of the Ministry of Corporate Affairs register, published on <a href="https://www.data.gov.in/">data.gov.in</a>. When checked on 29 December 2026, it had registrations up to 5 August 2026. Newer registrations and some older ones are missing, and details may have changed since. So “not found” does not mean that a company or LLP does not exist.</p>
327	     </section>
328	 
329	     <section class="anatomy" aria-labelledby="anatomy-heading">
330	######## 4 of 21: public/styles.css (changed)
331	diff --git a/public/styles.css b/public/styles.css
332	index ea1a71f..47bdf57 100644
333	--- a/public/styles.css
334	+++ b/public/styles.css
335	@@ -122,6 +122,7 @@ textarea:focus-visible { outline-offset: -3px; }
336	 
337	 .checker-actions { display: grid; gap: 0.625rem; padding: 0.875rem 1rem 1rem; }
338	 .hint { color: var(--muted); font-size: 0.9375rem; }
339	+.privacy { padding: 0 1rem 1rem; color: var(--muted); font-size: 0.8125rem; }
340	 
341	 .button {
342	   min-height: 2.875rem; /* 46px, easy to tap (MOB-5) */
343	@@ -134,6 +135,7 @@ textarea:focus-visible { outline-offset: -3px; }
344	 }
345	 .button-main { background: var(--orchid); color: #fff; }
346	 .button-main:hover { background: var(--orchid-dark); }
347	+.button:disabled { opacity: 0.6; cursor: default; }
348	 .button-quiet { background: #fff; color: var(--orchid-dark); }
349	 .button-quiet:hover { background: var(--lilac); }
350	 
351	@@ -154,6 +156,10 @@ h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.015em; }
352	 
353	 .summary { margin-top: 0.375rem; font-size: 1.0625rem; font-weight: 600; }
354	 .format-note { margin-top: 0.25rem; color: var(--muted); }
355	+.register-summary { margin-top: 0.75rem; font-weight: 600; }
356	+.register-summary:empty { display: none; }
357	+.register-source { margin-top: 1.25rem; color: var(--muted); font-size: 0.875rem; }
358	+.register-source a { color: var(--orchid-dark); }
359	 
360	 .filter {
361	   display: flex;
362	@@ -220,12 +226,30 @@ h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.015em; }
363	   color: var(--warn);
364	 }
365	 
366	+/* What the register says. Room for three lines, so that little moves when the reply arrives. */
367	+.register {
368	+  min-height: 5.75rem;
369	+  margin-top: 0.625rem;
370	+  padding: 0.375rem 0 0.375rem 0.5rem;
371	+  border-left: 3px solid var(--line);
372	+  color: var(--muted);
373	+  font-size: 0.9375rem;
374	+  overflow-wrap: anywhere;
375	+}
376	+.register-found { border-color: var(--orchid); color: var(--ink); }
377	+
378	 .result-details { margin-top: 0.625rem; }
379	 /* The value sits beside its label, or below it when enlarged text leaves too little room. */
380	 .result-details > div { display: flex; flex-wrap: wrap; gap: 0 0.75rem; padding: 0.3rem 0; }
381	 .result-details dt { flex: 0 1 9rem; color: var(--muted); font-size: 0.875rem; }
382	 .result-details dd { flex: 1 1 6rem; min-width: 0; overflow-wrap: anywhere; }
383	 .result-source, .result-hidden-note { margin-top: 0.375rem; color: var(--muted); font-size: 0.8125rem; }
384	+/* The name and status, one above the other at every width. The name stands out. */
385	+.register .result-details { display: block; margin: 0; }
386	+.register .result-details > div { display: flex; padding: 0; align-items: baseline; }
387	+.register .result-details dt { flex: 0 1 3.5rem; } /* the value still moves below when there is little room */
388	+.register-found .result-details > div:first-child dd { font-size: 1.0625rem; font-weight: 700; }
389	+.register .result-source { margin: 0; }
390	 .result-details small { display: block; color: var(--muted); font-size: 0.8125rem; line-height: 1.35; }
391	 
392	 .more { display: grid; justify-items: center; gap: 0.625rem; padding-top: 1rem; color: var(--muted); }
393	@@ -264,8 +288,9 @@ h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.015em; }
394	   .result-status { order: 0; }
395	 
396	   /* Fixed columns, so that the same detail lines up from one result to the next. */
397	-  .result-details { display: grid; grid-template-columns: 1fr 1fr 1.1fr 1.2fr 1.7fr; gap: 1rem; }
398	+  .result-details { display: grid; grid-template-columns: 1fr 1fr 1.1fr 1.2fr 1.7fr; gap: 0.375rem 1rem; }
399	   .result-details > div { display: block; padding: 0; }
400	+  .result-details > div:nth-child(6) { grid-column: 5; } /* the register's class, under the company type */
401	   .result-details > div:only-child { grid-column: 1 / -1; display: flex; align-items: baseline; }
402	   .result-details dt { flex: none; }
403	 
404	######## 5 of 21: public/js/app.js (changed)
405	diff --git a/public/js/app.js b/public/js/app.js
```

</details>

<details>
<summary>Tool call 826 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\proposed-commit.diff · 18:12:52</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\proposed-commit.diff`

**offset:** `404`

**limit:** `560`

</details>

<details>
<summary>Output of tool call 826 · 18:12:52</summary>

```text
404	######## 5 of 21: public/js/app.js (changed)
405	diff --git a/public/js/app.js b/public/js/app.js
406	index 3c2b864..53bec89 100644
407	--- a/public/js/app.js
408	+++ b/public/js/app.js
409	@@ -1,23 +1,28 @@
410	 // Connects the page: reads the text box, checks it, and shows the results.
411	 // The rules are in identifiers.js and list.js. The wording is in results.js.
412	+// lookup.js asks our backend about the register, after the format results are on the page.
413	 // Everything is added with textContent, so pasted text can never run as HTML (SEC-6).
414	 
415	 import { currentYearInIndia } from "./identifiers.js";
416	 import { checkList } from "./list.js";
417	+import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
418	 import {
419	   filterEntries,
420	   getDetails,
421	   getNextEntries,
422	+  getRegister,
423	   getShownText,
424	   getStatus,
425	   needsAttention,
426	   splitInvisible,
427	   summarize,
428	+  summarizeRegister,
429	 } from "./results.js";
430	 
431	 const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
432	 const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
433	 const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
434	+const WAITING = { outcome: "waiting" }; // in place of an answer, while an identifier is being looked up
435	 
436	 const find = (id) => document.getElementById(id);
437	 const textBox = find("identifiers");
438	@@ -34,6 +39,15 @@ let allEntries = []; // everything from the last check
439	 let matchingEntries = []; // the entries that pass the filter
440	 let shownCount = 0; // how many of those are on the page
441	 let checkedText = null; // the exact text that gave the results on the page
442	+let isDrawing = false; // true from pressing Check until the results are on screen
443	+
444	+// identifier → WAITING, or the answer from the register. It covers everything asked about since the
445	+// page was opened, whatever is in the text box now. The page does not ask about these again (UX-4).
446	+const registerResults = new Map();
447	+
448	+// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
449	+// them, but our backend may still be working on them, so they are not sent again (UX-10).
450	+const inOpenRequests = new Set();
451	 
452	 textBox.addEventListener("input", safely(handleTextChange));
453	 checkButton.addEventListener("click", safely(checkOnce));
454	@@ -57,27 +71,47 @@ function safely(action) {
455	 
456	 // ---------- Checking ----------
457	 
458	-// The button stays off until the results are on screen, so a double click checks once (UX-4).
459	+// Pressing the button again does nothing until the first press has finished.
460	 async function checkOnce() {
461	-  checkButton.disabled = true;
462	+  if (isBusy()) return;
463	+  isDrawing = true;
464	+  updateCheckButton();
465	   try {
466	     check();
467	     await nextPaint();
468	   } finally {
469	-    checkButton.disabled = false;
470	+    isDrawing = false;
471	+    updateCheckButton();
472	   }
473	 }
474	 
475	+// Changed text can be checked straight away. Only text that still waits for the register cannot.
476	+function isBusy() {
477	+  const isWaiting = (entry) => registerResults.get(entry.normalized) === WAITING;
478	+  return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));
479	+}
480	+
481	+function updateCheckButton() {
482	+  const busy = isBusy();
483	+  checkButton.disabled = busy;
484	+  checkButton.textContent = busy ? "Checking…" : "Check";
485	+}
486	+
487	 function check() {
488	   // The year is worked out on every check, because a page can stay open past New Year.
489	   const text = textBox.value;
490	-  const { error, entries } = checkList(text, currentYearInIndia());
491	+  const { error, entries, identifiersToLookUp } = checkList(text, currentYearInIndia());
492	   if (error) {
493	     showInputError(error.message);
494	     return;
495	   }
496	 
497	   clearInputError();
498	+  // Answers are kept while the page is open, so correcting one line does not look up
499	+  // the others again. Failed lookups are forgotten, so they get another try.
500	+  registerResults.forEach(({ outcome }, identifier) => {
501	+    if (outcome === "unavailable") registerResults.delete(identifier);
502	+  });
503	   allEntries = entries;
504	   showSummary();
505	   find("filter-all").checked = true;
506	@@ -88,6 +122,9 @@ function check() {
507	   results.hidden = false;
508	   resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
509	   resultsHeading.focus({ preventScroll: true });
510	+
511	+  // Not awaited, so the format results never wait for the register (REL-2).
512	+  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
513	 }
514	 
515	 function nextPaint() {
516	@@ -114,6 +151,7 @@ function clearInputError() {
517	 function handleTextChange() {
518	   clearInputError();
519	   if (!results.hidden) setOutdated(textBox.value !== checkedText);
520	+  updateCheckButton();
521	 }
522	 
523	 function setOutdated(isOutdated) {
524	@@ -121,10 +159,13 @@ function setOutdated(isOutdated) {
525	   resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
526	 }
527	 
528	+// Lookups that are still running carry on, and their answers are remembered.
529	 function clearResults() {
530	+  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back
531	   setOutdated(false);
532	   results.hidden = true;
533	   resultList.replaceChildren();
534	+  updateCheckButton();
535	 }
536	 
537	 function fillExample() {
538	@@ -136,11 +177,56 @@ function fillExample() {
539	   textBox.focus();
540	 }
541	 
542	+// ---------- The register ----------
543	+
544	+// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
545	+// are in a request that is still open, and this check will share its answer. So the page never has two
546	+// open requests for the same identifier, and two replies can never disagree about it (UX-4).
547	+// After a lost connection the browser may still repeat a request by itself. We cannot prevent that.
548	+async function startLookup(identifiers) {
549	+  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
550	+  for (const identifier of unanswered) registerResults.set(identifier, WAITING);
551	+
552	+  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
553	+  if (needed.length === 0) return;
554	+  for (const identifier of needed) inOpenRequests.add(identifier);
555	+
556	+  // After the time limit the page stops waiting, so the user can go on. The request stays open.
557	+  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
558	+  const answers = await lookUpRegister(needed); // never throws, and always ends
559	+  clearTimeout(timer);
560	+  for (const identifier of needed) inOpenRequests.delete(identifier);
561	+  saveAnswers(answers);
562	+}
563	+
564	+function saveAnswers(answers) {
565	+  for (const answer of answers) registerResults.set(answer.identifier, answer);
566	+  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
567	+  showAnswers(answers.map((answer) => answer.identifier));
568	+}
569	+
570	+// Fills in the entries on the page that were waiting for these answers. There may be none, because
571	+// the user may have checked something else since. Entries drawn later will use registerResults.
572	+function showAnswers(identifiers) {
573	+  const isAnswered = (entry) => identifiers.includes(entry.normalized);
574	+  if (!allEntries.some(isAnswered)) return;
575	+
576	+  showRegisterSummary();
577	+  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
578	+    if (isAnswered(entry)) fillEntry(resultList.children[position], entry);
579	+  });
580	+}
581	+
582	+function showRegisterSummary() {
583	+  find("register-summary").textContent = summarizeRegister(allEntries, registerResults);
584	+}
585	+
586	 // ---------- Showing results ----------
587	 
588	 function showSummary() {
589	   const formatNumber = (number) => number.toLocaleString("en-US");
590	   find("summary").textContent = summarize(allEntries);
591	+  showRegisterSummary();
592	   find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
593	   find("filter-attention-text").textContent =
594	     `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
595	@@ -179,9 +265,17 @@ function showMore() {
596	 }
597	 
598	 function drawEntry(entry) {
599	-  const status = getStatus(entry);
600	-  const item = createElement("li", `result result-${status.name}`);
601	+  const item = createElement("li", `result result-${getStatus(entry).name}`);
602	   item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
603	+  fillEntry(item, entry);
604	+  return item;
605	+}
606	+
607	+// Also used to fill an entry again when the register replies. The <li> itself stays,
608	+// so the keyboard position is not lost.
609	+function fillEntry(item, entry) {
610	+  const result = registerResults.get(entry.normalized);
611	+  item.replaceChildren();
612	 
613	   const head = createElement("div", "result-head");
614	   head.append(createElement("span", "result-line", `Line ${entry.line}`));
615	@@ -190,7 +284,7 @@ function drawEntry(entry) {
616	   appendVisible(shownText, getShownText(entry));
617	   head.append(shownText);
618	   if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
619	-  head.append(drawStatus(status));
620	+  head.append(drawStatus(getStatus(entry)));
621	   item.append(head);
622	   if (shownText.querySelector(".invisible-character")) {
623	     item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
624	@@ -198,10 +292,19 @@ function drawEntry(entry) {
625	 
626	   if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));
627	 
628	-  const details = getDetails(entry);
629	+  const register = getRegister(entry, result);
630	+  if (register) item.append(drawRegister(register));
631	+
632	+  const details = getDetails(entry, result);
633	   item.append(drawDetails(details), ...drawSources(details));
634	   if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
635	-  return item;
636	+}
637	+
638	+function drawRegister({ state, details, messages }) {
639	+  const box = createElement("div", `register register-${state}`);
640	+  if (details.length > 0) box.append(drawDetails(details), ...drawSources(details));
641	+  for (const message of messages) box.append(createElement("p", "", message));
642	+  return box;
643	 }
644	 
645	 function drawStatus({ name, label }) {
646	######## 6 of 21: public/js/list.js (changed)
647	diff --git a/public/js/list.js b/public/js/list.js
648	index 2748693..e10b7e9 100644
649	--- a/public/js/list.js
650	+++ b/public/js/list.js
651	@@ -6,7 +6,7 @@
652	 import { checkIdentifier, normalize } from "./identifiers.js";
653	 
654	 const MAX_INPUT_LENGTH = 50_000; // the same number as 50000
655	-const MAX_LOOKUPS = 25; // different valid identifiers, not lines
656	+export const MAX_LOOKUPS = 25; // different valid identifiers, not lines. Shared with the backend
657	 
658	 // \r\n comes first, so that a Windows line ending counts once, not twice (LIST-1).
659	 const LINE_ENDING = /\r\n|\r|\n/;
660	######## 7 of 21: public/js/lookup.js (new)
661	diff --git a/public/js/lookup.js b/public/js/lookup.js
662	new file mode 100644
663	index 0000000..3c2434a
664	--- /dev/null
665	+++ b/public/js/lookup.js
666	@@ -0,0 +1,43 @@
667	+// Asks our backend to look up identifiers in the register. It never touches the page.
668	+// The backend adds the API key, so nothing secret is here.
669	+
670	+// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
671	+//
672	+// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
673	+// this leaves 5 seconds for a slow connection.
674	+export const WAIT_LIMIT_MS = 35_000;
675	+
676	+// The request itself stays open for longer, because a late answer is still useful. After 60 seconds
677	+// it is closed. Vercel stops the backend after 40 (vercel.json), so nothing should still be running.
678	+export const REQUEST_LIMIT_MS = 60_000;
679	+
680	+// Gives one result for each identifier: { identifier, outcome, reason, record }.
681	+// It never throws, and always ends. If anything goes wrong, the results say "unavailable".
682	+// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
683	+// because the backend would finish it anyway and its answers are still useful (UX-4).
684	+export async function lookUpRegister(identifiers, request = new AbortController()) {
685	+  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
686	+  try {
687	+    const response = await fetch("/api/lookup", {
688	+      method: "POST",
689	+      headers: { "Content-Type": "application/json" },
690	+      body: JSON.stringify({ identifiers }),
691	+      signal: request.signal,
692	+    });
693	+    if (!response.ok) return identifiers.map(unavailable);
694	+
695	+    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
696	+    const { results } = await response.json();
697	+    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
698	+    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
699	+  } catch {
700	+    return identifiers.map(unavailable);
701	+  } finally {
702	+    clearTimeout(timer);
703	+  }
704	+}
705	+
706	+// The result for an identifier when we have no answer.
707	+export function unavailable(identifier) {
708	+  return { identifier, outcome: "unavailable", reason: "error", record: null };
709	+}
710	######## 8 of 21: public/js/results.js (changed)
711	diff --git a/public/js/results.js b/public/js/results.js
712	index 3cd40b4..ea67077 100644
713	--- a/public/js/results.js
714	+++ b/public/js/results.js
715	@@ -4,11 +4,14 @@
716	 // IDs such as UX-6 refer to docs/requirements.md.
717	 
718	 import { normalize } from "./identifiers.js";
719	+import { MAX_LOOKUPS } from "./list.js";
720	 
721	 const RESULTS_PER_STEP = 100; // UX-6
722	 const MAX_SHOWN_CHARACTERS = 100; // IN-12
723	 
724	 const DECODED = "Decoded from CIN"; // DATA-1
725	+const FROM_REGISTER = "From register";
726	+const NOT_GIVEN = "The register does not give this.";
727	 
728	 // What an entry that is not valid appears to be (section 8).
729	 const APPEARS_TO_BE = {
730	@@ -27,38 +30,149 @@ export function getStatus(entry) {
731	 
732	 // The details to show for one entry, in order. Each has { label, value, source, note }.
733	 // source and note are null when there is nothing to say.
734	-export function getDetails({ kind, valid, decoded }) {
735	+// result is what the register lookup gave, if there is one. Its outcome is "waiting" until the reply.
736	+export function getDetails(entry, result) {
737	+  const { kind, valid, decoded } = entry;
738	   if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];
739	 
740	+  const record = result?.outcome === "found" ? result.record : null;
741	   if (kind === "LLPIN") {
742	-    const note = "An LLPIN does not contain this.";
743	+    const whyMissing = record ? NOT_GIVEN : "An LLPIN does not contain this.";
744	+    const whyNoYear = record?.dateIsWrong ? "The register's date is not usable." : whyMissing;
745	     return [
746	       detail("Company or LLP", decoded.entity),
747	       detail("Listing", "Not applicable to LLPs"),
748	-      detail("State", "Not available", null, note),
749	-      detail("Year of incorporation", "Not available", null, note),
750	+      registerDetail("State", record?.state, entry, result, whyMissing),
751	+      registerDetail("Year of incorporation", record?.year, entry, result, whyNoYear),
752	       detail("Company type", "LLP"),
753	     ];
754	   }
755	 
756	   const { entity, listing, state, year, type } = decoded;
757	-  return [
758	+  const details = [
759	     detail("Company or LLP", entity),
760	-    detail("Listing", listing, DECODED),
761	-    detail("State", state.name ?? notKnown(state.code), DECODED),
762	-    detail("Year of incorporation", year.code, DECODED),
763	+    companyDetail("Listing", record?.listing, listing, `The CIN indicates the listing as ${listing}.`),
764	+    companyDetail("State", record?.state, state.name ?? notKnown(state.code),
765	+      `The CIN indicates the state as ${state.name ?? `code ${state.code}`}.`),
766	+    companyDetail("Year of incorporation", record?.year, year.code, `The CIN indicates the year as ${year.code}.`),
767	     detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
768	   ];
769	+  if (record) {
770	+    if (record.dateIsWrong) details[3].note = "The register's date is not usable, so this year comes from the CIN."; // OUT-5
771	+    // Not the same thing as the type: a Section 8 company can be class "Private" (OUT-4).
772	+    details.push(registerDetail("Class in the register", record.companyClass, entry, result, NOT_GIVEN));
773	+  }
774	+  return details;
775	 }
776	 
777	 function detail(label, value, source = null, note = null) {
778	   return { label, value, source, note };
779	 }
780	 
781	+// A detail that both can give. The register's value comes first, and a note gives the CIN's
782	+// value if it is different (OUT-3). Without a register value, the CIN's is used (OUT-2).
783	+function companyDetail(label, inRegister, inCin, noteIfDifferent) {
784	+  if (!inRegister) return detail(label, inCin, DECODED);
785	+  return detail(label, String(inRegister), FROM_REGISTER, isSame(inRegister, inCin) ? null : noteIfDifferent);
786	+}
787	+
788	+// The register writes "and" where our state names have "&".
789	+function isSame(inRegister, inCin) {
790	+  const simplify = (value) => String(value).toLowerCase().replaceAll("&", "and");
791	+  return simplify(inRegister) === simplify(inCin);
792	+}
793	+
794	+// A detail that only the register can give.
795	+function registerDetail(label, value, entry, result, whyMissing = null) {
796	+  if (value) return detail(label, String(value), FROM_REGISTER);
797	+  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
798	+}
799	+
800	+// Never looked up, because of the limit of 25. That is not the same as looked up without success (ST-2).
801	+function isPastLimit(entry, result) {
802	+  return !result && entry.lookup === "limit_reached";
803	+}
804	+
805	+// An entry past the limit can be waiting too, if an earlier check has already asked about it.
806	+function isWaiting(entry, result) {
807	+  return result ? result.outcome === "waiting" : !isPastLimit(entry, result);
808	+}
809	+
810	 function notKnown(code) {
811	   return `Not known (code ${code})`;
812	 }
813	 
814	+// ---------- The register ----------
815	+// Kept apart from the format: a lookup never makes an entry valid or invalid (VAL-2).
816	+
817	+// What the register says about one entry: { state, details, messages }, or null if the entry is not valid.
818	+// state is "waiting", "found", "not_found", "unavailable" or "not_checked".
819	+// details are the name and status, which are never left out once the answer is known (section 8).
820	+export function getRegister(entry, result) {
821	+  if (!entry.valid) return null;
822	+  if (isWaiting(entry, result)) {
823	+    return { state: "waiting", details: [], messages: ["Checking the register…"] };
824	+  }
825	+
826	+  const record = result?.outcome === "found" ? result.record : null;
827	+  const details = [
828	+    registerDetail("Name", record?.name, entry, result),
829	+    registerDetail("Status", record?.status, entry, result),
830	+  ];
831	+  if (record) {
832	+    const messages = hasMissingDetails(entry.kind, record)
833	+      ? ["We found this record, but some details are missing from the register."]
834	+      : [];
835	+    return { state: "found", details, messages };
836	+  }
837	+  if (!result) {
838	+    return { state: "not_checked", details, messages: [
839	+      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
840	+    ] };
841	+  }
842	+  if (result.outcome === "not_found") {
843	+    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."];
844	+    if (entry.decoded.state?.code === "CT") messages.push("The copy appears to have no Chhattisgarh companies."); // DATA-8
845	+    return { state: "not_found", details, messages };
846	+  }
847	+  if (result.reason === "record_too_large") { // waiting does not make it smaller, so never suggest that (ST-5)
848	+    return { state: "unavailable", details, messages: [
849	+      "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue.",
850	+    ] };
851	+  }
852	+  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
853	+  return { state: "unavailable", details, messages: [
854	+    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
855	+  ] };
856	+}
857	+
858	+// Details that LLPs do not have never count as missing (ST-3).
859	+function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
860	+  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
861	+  return expected.some((value) => !value);
862	+}
863	+
864	+// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
865	+// results is a Map from identifier to lookup result.
866	+export function summarizeRegister(entries, results) {
867	+  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
868	+  const count = (state) => states.filter((other) => other === state).length;
869	+
870	+  const waiting = count("waiting");
871	+  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;
872	+
873	+  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
874	+  const parts = Object.entries(labels)
875	+    .filter(([state]) => count(state) > 0)
876	+    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
877	+  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up
878	+
879	+  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
880	+  return `Register: ${parts.join(", ")}.${reassurance}`;
881	+}
882	+
883	+// ---------- Showing entries ----------
884	+
885	 // The entry as the user typed it, without blank characters at the ends, and shortened
886	 // if it is very long (IN-12). entry.original itself is never changed.
887	 export function getShownText({ original, normalized }) {
888	######## 9 of 21: package.json (changed)
889	diff --git a/package.json b/package.json
890	index aec16a2..41da12d 100644
891	--- a/package.json
892	+++ b/package.json
893	@@ -8,7 +8,7 @@
894	     "node": "24.x"
895	   },
896	   "scripts": {
897	-    "start": "node scripts/dev-server.js",
898	+    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
899	     "test": "node --test"
900	   }
901	 }
902	######## 10 of 21: vercel.json (changed)
903	diff --git a/vercel.json b/vercel.json
904	index d219b94..49a9145 100644
905	--- a/vercel.json
906	+++ b/vercel.json
907	@@ -2,6 +2,7 @@
908	   "$schema": "https://openapi.vercel.sh/vercel.json",
909	   "regions": ["bom1"],
910	   "functions": {
911	-    "api/hosting-check.js": { "maxDuration": 15 }
912	+    "api/hosting-check.js": { "maxDuration": 15 },
913	+    "api/lookup.js": { "maxDuration": 40 }
914	   }
915	 }
916	######## 11 of 21: scripts/dev-server.js (changed)
917	diff --git a/scripts/dev-server.js b/scripts/dev-server.js
918	index a9deae2..92bcf3d 100644
919	--- a/scripts/dev-server.js
920	+++ b/scripts/dev-server.js
921	@@ -5,7 +5,9 @@
922	 import { createServer } from "node:http";
923	 import { readFile, realpath } from "node:fs/promises";
924	 import { extname, resolve, sep } from "node:path";
925	+import { text } from "node:stream/consumers";
926	 import { fileURLToPath } from "node:url";
927	+import { POST as lookUp } from "../api/lookup.js";
928	 
929	 const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
930	 // realpath() gives the true location: it follows links and uses the real upper and lower case.
931	@@ -44,7 +46,31 @@ function send(response, status, headers, body) {
932	   response.end(body);
933	 }
934	 
935	+// Runs the real backend function, in the way that Vercel would.
936	+async function sendLookup(request, response) {
937	+  if (request.method !== "POST") {
938	+    send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "POST" }, "Method not allowed");
939	+    return;
940	+  }
941	+  const reply = await lookUp(new Request("http://localhost/api/lookup", {
942	+    method: "POST",
943	+    headers: { "Content-Type": request.headers["content-type"] ?? "" },
944	+    body: await text(request),
945	+  }));
946	+  send(response, reply.status, Object.fromEntries(reply.headers), await reply.text());
947	+}
948	+
949	 const server = createServer(async (request, response) => {
950	+  if (request.url === "/api/lookup") {
951	+    try {
952	+      await sendLookup(request, response);
953	+    } catch (error) {
954	+      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
955	+      send(response, 500, { "Content-Type": PLAIN_TEXT }, "Something went wrong");
956	+    }
957	+    return;
958	+  }
959	+
960	   if (request.method !== "GET" && request.method !== "HEAD") {
961	     send(response, 405, { "Content-Type": PLAIN_TEXT, Allow: "GET, HEAD" }, "Method not allowed");
962	     return;
963	######## 12 of 21: tests/app.test.js (new)
```

</details>

**Progress note · 18:13:45**

The code matches the requirements, so I'm running the last safety checks: the full Git history, ignored files, and a clean start with no key and outside requests blocked.



<details>
<summary>Tool call 827 · Bash: Search every stored Git object and the saved diff for the key, and list ignored files, without printing the key · 18:13:51</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/pre/key-in-history.mjs" <<'EOF'
// Reads every object that Git has stored, even unused ones, and searches it for the key. Never prints the key.
import fs from "node:fs";
const key = /^\s*DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m.exec(fs.readFileSync(".env", "utf8"))[1].trim();
const parts = [key, key.slice(0, 16), key.slice(-16), Buffer.from(key).toString("base64").slice(0, 20)].map((t) => Buffer.from(t));
const chunks = []; for await (const c of process.stdin) chunks.push(c);
const all = Buffer.concat(chunks);
console.log(`${process.argv[2]}: ${all.length} bytes searched, key ${parts.some((p) => all.includes(p)) ? "FOUND" : "not found"}`);
EOF
git cat-file --batch-all-objects --batch --buffer | node "$S/pre/key-in-history.mjs" "every object in Git ($(git cat-file --batch-all-objects --batch-check | wc -l))"; node "$S/pre/key-in-history.mjs" "the saved diff" < "$S/review/proposed-commit.diff"; echo "=== ignored files that exist in the project folder"; git status --short --ignored 2>/dev/null | grep '^!!'; echo "=== folders that should not be here"; ls -d node_modules .vercel .claude dist build coverage .vscode 2>/dev/null || echo "none of node_modules, .vercel, .claude, dist, build, coverage, .vscode"; echo "=== private files, unchanged since the start of this review"; sha256sum -c "$S/pre/private-before.sha" 2>&1 | sed 's/^\(.\{0,90\}\).*: /\1: /' | grep -c ': OK$'; wc -l < "$S/pre/private-before.sha"
```

**description:** `Search every stored Git object and the saved diff for the key, and list ignored files, without printing the key`

</details>

<details>
<summary>Tool call 828 · Bash: Start the app from the clean copy without a key and with outside requests blocked, try it, then stop it · 18:13:58</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/pre/no-outside.mjs" <<'EOF'
// Loaded before the app: any request to the outside is refused and written down.
import fs from "node:fs";
const log = process.env.OUTSIDE_LOG;
globalThis.fetch = async (address) => { fs.appendFileSync(log, `asked: ${new URL(address).host}\n`); throw new TypeError("blocked by the test"); };
EOF
cd "$S/pre/copy-crlf" && rm -f "$S/pre/outside.log" && : > "$S/pre/outside.log"
export OUTSIDE_LOG="$S/pre/outside.log" PORT=3999 NODE_OPTIONS="--import=file:///$S/pre/no-outside.mjs"; env -u DATA_GOV_IN_API_KEY npm start > "$S/pre/start.txt" 2>&1 &
unset NODE_OPTIONS; for i in $(seq 1 40); do curl -s -o /dev/null --max-time 2 http://localhost:3999/ && break; sleep 0.25; done
U=http://localhost:3999; for p in / /styles.css /js/app.js /js/lookup.js /js/results.js /js/list.js /js/identifiers.js /js/codes.js /src/register.js /.env /package.json /api/lookup /api/hosting-check; do printf "%-24s %s\n" "GET $p" "$(curl -s -o /dev/null -w '%{http_code} %{content_type}' --max-time 5 "$U$p")"; done
echo "=== POST with one good number, one LLPIN and one mistake"; curl -s --max-time 10 -w '\nstatus %{http_code}\n' -H 'Content-Type: application/json' -d '{"identifiers":["L17110MH1973PLC019786","AAA-0565","AAA0565"]}' "$U/api/lookup"
echo "=== what the server wrote"; sed 's#C:[^ ]*#(path)#g' "$S/pre/start.txt"; echo "=== requests to the outside: $(wc -l < "$S/pre/outside.log")"
powershell.exe -NoProfile -Command "Get-NetTCPConnection -LocalPort 3999 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id \$_ -Force -Confirm:\$false }"; sleep 1; curl -s -o /dev/null --max-time 2 http://localhost:3999/ && echo "STILL RUNNING" || echo "server stopped"
```

**description:** `Start the app from the clean copy without a key and with outside requests blocked, try it, then stop it`

**timeout:** `60000`

</details>

<details>
<summary>Output of tool call 827 · 18:14:00</summary>

```text
every object in Git (85): 524489 bytes searched, key not found
the saved diff: 192030 bytes searched, key not found
=== ignored files that exist in the project folder
!! .env
=== folders that should not be here
none of node_modules, .vercel, .claude, dist, build, coverage, .vscode
=== private files, unchanged since the start of this review
15
15
```

</details>

<details>
<summary>Tool call 829 · Bash: Repeat the consistency checks and show what changed in tests that were already committed · 18:14:01</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; echo "=== 56 facts that must agree between code and documents"; node "$S/doc/agree3.mjs" 2>&1 | tail -4; echo "=== the messages of section 10 against the real code"; f=$(ls "$S"/section10b.mjs "$S"/*/section10b.mjs 2>/dev/null | head -1); node "$f" 2>&1 | tail -3; echo "=== committed tests: names and checks that must still exist"; f=$(ls "$S"/msg/names.py "$S"/fix4/names.py 2>/dev/null | head -1); GIT_OPTIONAL_LOCKS=0 python -I "$f" 2>&1 | tail -6; echo "=== lines removed from committed tests"; GIT_OPTIONAL_LOCKS=0 git diff -U0 HEAD -- tests/ 2>/dev/null | grep -E '^-[^-]' | tr -d '\r'; echo "=== and what replaced them"; GIT_OPTIONAL_LOCKS=0 git diff -U0 HEAD -- tests/dev-server.test.js 2>/dev/null | tr -d '\r' | sed -n '1,40p' | cut -c1-200
```

**description:** `Repeat the consistency checks and show what changed in tests that were already committed`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 828 · 18:14:12</summary>

```text
GET /                    200 text/html; charset=utf-8
GET /styles.css          200 text/css; charset=utf-8
GET /js/app.js           200 text/javascript; charset=utf-8
GET /js/lookup.js        200 text/javascript; charset=utf-8
GET /js/results.js       200 text/javascript; charset=utf-8
GET /js/list.js          200 text/javascript; charset=utf-8
GET /js/identifiers.js   200 text/javascript; charset=utf-8
GET /js/codes.js         200 text/javascript; charset=utf-8
GET /src/register.js     404 text/plain; charset=utf-8
GET /.env                404 text/plain; charset=utf-8
GET /package.json        404 text/plain; charset=utf-8
GET /api/lookup          405 text/plain; charset=utf-8
GET /api/hosting-check   404 text/plain; charset=utf-8
=== POST with one good number, one LLPIN and one mistake
{"results":[{"identifier":"L17110MH1973PLC019786","outcome":"unavailable","reason":"error","record":null},{"identifier":"AAA-0565","outcome":"unavailable","reason":"error","record":null},{"identifier":"AAA0565","position":3,"outcome":"invalid","reason":null,"record":null,"errors":[{"code":"LLPIN_HYPHEN","message":"The hyphen is missing. Did you mean AAA-0565?"}]}]}
status 200
=== what the server wrote

> cin-checker@0.1.0 start
> node --env-file-if-exists=.env scripts/dev-server.js

.env not found. Continuing without it.
CIN Checker is running at http://localhost:3999
Press Ctrl+C to stop.
Register lookup: 2 of 2 unavailable (key_missing: 2)
=== requests to the outside: 0
server stopped
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 829 · 18:14:16</summary>

```text
=== 56 facts that must agree between code and documents
ok    no document calls a limit provisional
ok    CLAUDE.md says that both limits are final

56 of 56 agree
=== the messages of section 10 against the real code
32 messages compared, 0 different. Shown by the page but not in section 10: none
UX-2 hint matches: Did you mean the number 0 instead of the letter O?
UX-2 hint matches: Did you mean the number 1 instead of the letter I?
=== committed tests: names and checks that must still exist
      names gone: ['SEC-9: a record of more than 600 bytes is not used, because real ones have about 150']
      names new:  ['SEC-9: a record of more than 600 bytes is refused whole', 'SEC-9: no detail is ever cut: it is given in full, or the whole record is refused']
   results.test.js: 74 -> 75
      names gone: []
      names new:  ['T95: a record that is too large keeps everything from the CIN, and nothing suggests waiting']
C. Assertions: app.test.js 102 -> 102, dev-server.test.js 27 -> 27, identifiers.test.js 109 -> 109, list.test.js 107 -> 107, lookup-api.test.js 101 -> 106, lookup.test.js 16 -> 16, register.test.js 46 -> 48, results.test.js 102 -> 107
=== lines removed from committed tests
-  for (const name of ["scripts", "public/js", "outside"]) await mkdir(join(folder, name), { recursive: true });
-  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "inherit"] });
-async function send(method, path) {
-  const outgoing = request({ host: "127.0.0.1", port, method, path, agent: false }).end();
=== and what replaced them
diff --git a/tests/dev-server.test.js b/tests/dev-server.test.js
index 223f212..0af438b 100644
--- a/tests/dev-server.test.js
+++ b/tests/dev-server.test.js
@@ -18,0 +19,6 @@ const SECRET = "MADE-UP SECRET";
+// Stands in for the real backend function, and sends back what it received.
+const FAKE_LOOKUP = `export async function POST(request) {
+  const body = await request.text();
+  if (body === "crash") throw new Error("${SECRET}");
+  return Response.json({ method: request.method, type: request.headers.get("content-type"), body }, { status: 202 });
+}`;
@@ -22,0 +29 @@ let port;
+let errors = ""; // what the server printed as errors
@@ -26 +33 @@ before(async () => {
-  for (const name of ["scripts", "public/js", "outside"]) await mkdir(join(folder, name), { recursive: true });
+  for (const name of ["scripts", "public/js", "api", "outside"]) await mkdir(join(folder, name), { recursive: true });
@@ -30,0 +38 @@ before(async () => {
+  await writeFile(join(folder, "api/lookup.js"), FAKE_LOOKUP);
@@ -36 +44 @@ before(async () => {
-  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "inherit"] });
+  server = spawn(process.execPath, [script], { env: { ...process.env, PORT: "0" }, stdio: ["ignore", "pipe", "pipe"] });
@@ -37,0 +46 @@ before(async () => {
+  server.stderr.on("data", (part) => { errors += part; });
@@ -50,2 +59,2 @@ after(async () => {
-async function send(method, path) {
-  const outgoing = request({ host: "127.0.0.1", port, method, path, agent: false }).end();
+async function send(method, path, content, extraHeaders = {}) {
+  const outgoing = request({ host: "127.0.0.1", port, method, path, headers: extraHeaders, agent: false }).end(content);
@@ -113,0 +123,27 @@ describe("other methods", () => {
+describe("/api/lookup", () => {
+  test("POST runs the backend function and returns its reply", async () => {
+    const { status, headers, body } = await send("POST", "/api/lookup", '{"identifiers":["₹"]}', { "Content-Type": "application/json" });
+    assert.equal(status, 202);
+    assert.equal(headers["content-type"], "application/json");
+    assert.deepEqual(JSON.parse(body), { method: "POST", type: "application/json", body: '{"identifiers":["₹"]}' });
+  });
+
+  test("other methods are refused", async () => {
+    for (const method of ["GET", "PUT", "DELETE"]) {
+      const { status, headers } = await send(method, "/api/lookup");
```

</details>

**Progress note · 18:14:20**

The clean copy checks out with no key and no outside requests, and the only committed-test changes are four setup lines. Next I'll read-only check GitHub and the live site to confirm nothing changed.



<details>
<summary>Tool call 830 · Bash: Compare GitHub's branches and the live site with main, reading only · 18:14:24</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; echo "=== GitHub now"; git ls-remote --heads origin 2>/dev/null | sed 's/^\(.\{7\}\)[0-9a-f]*/\1/'; echo "=== live site against the main branch"; L=https://cin-checker-inky.vercel.app; for f in index.html styles.css js/app.js js/list.js js/results.js js/identifiers.js js/codes.js; do u="$L/$f"; [ "$f" = index.html ] && u="$L/"; a=$(curl -s --max-time 15 "$u" | tr -d '\r' | sha256sum | cut -c1-16); b=$(git show "main:public/$f" | tr -d '\r' | sha256sum | cut -c1-16); [ "$a" = "$b" ] && echo "same       $f" || echo "DIFFERENT  $f"; done; for p in js/lookup.js api/lookup api/hosting-check; do echo "$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$L/$p")        /$p"; done; echo "=== the branches on this computer"; echo "current: $(git branch --show-current)"; git for-each-ref --format='%(refname:short) %(objectname:short)' refs/heads refs/remotes; echo "main is $(git rev-list --count main..hosting-test) commit behind hosting-test, which is $(git rev-list --count hosting-test..main) behind main"; git log --oneline main..hosting-test; git config --get-regexp '^branch\.hosting-test' || echo "hosting-test has no default push target"
```

**description:** `Compare GitHub's branches and the live site with main, reading only`

**timeout:** `150000`

</details>

<details>
<summary>Tool call 831 · Bash: Look up what I reported earlier about the export script and the diff files · 18:14:29</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; T="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; cat > "$S/pre/find-said.mjs" <<'EOF'
// Finds what I told the developer earlier about two subjects, so that this report agrees with it.
import fs from "node:fs"; import readline from "node:readline";
const rl = readline.createInterface({ input: fs.createReadStream(process.argv[2]) }); let n = 0;
for await (const line of rl) { n++; let o; try { o = JSON.parse(line); } catch { continue; }
  if (o.type !== "assistant") continue;
  for (const part of o.message?.content ?? []) { if (part.type !== "text") continue; const t = part.text;
    if (/correction-pass\.diff|final-doc-correction\.diff|message-correction\.diff/.test(t)) console.log(`--- line ${n}, ${o.timestamp}, about a diff file:\n${t.split("\n").filter((l) => /\.diff/.test(l)).join("\n").slice(0, 700)}`);
    if (/export_claude_chats/.test(t) && /(problem|issue|bug|wrong|fix)/i.test(t) && t.length > 1500) console.log(`--- line ${n}, ${o.timestamp}, about the export script (${t.length} characters):\n${t.slice(0, 2600)}`);
  } }
EOF
node "$S/pre/find-said.mjs" "$T" | cut -c1-900 | head -120
```

**description:** `Look up what I reported earlier about the export script and the diff files`

</details>

<details>
<summary>Output of tool call 830 · 18:14:30</summary>

```text
=== GitHub now
451cfd7	refs/heads/hosting-test
be87d0a	refs/heads/main
=== live site against the main branch
same       index.html
same       styles.css
same       js/app.js
same       js/list.js
same       js/results.js
same       js/identifiers.js
same       js/codes.js
404        /js/lookup.js
404        /api/lookup
404        /api/hosting-check
=== the branches on this computer
current: hosting-test
hosting-test 451cfd7
main be87d0a
origin be87d0a
origin/hosting-test 451cfd7
origin/main be87d0a
main is 1 commit behind hosting-test, which is 0 behind main
451cfd7 test: add temporary Mumbai hosting check
branch.hosting-test.vscode-merge-base origin/main
```

</details>

<details>
<summary>Output of tool call 831 · 18:14:32</summary>

````text
--- line 4300, 2026-12-30T08:13:15.984Z, about the export script (10888 characters):
**My recommendation: don't approve yet.** This review found one case where UX-4 isn't fully met (section 4) and a small gap in one test I rewrote (section 9). File fingerprints from before and after are identical, so nothing in the project changed.

## 1. `git status --short`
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

| Changed | + / − | New | + |
|---|---|---|---|
| `CLAUDE.md` | 14 / 5 | `api/lookup.js` | 79 |
| `README.md` | 87 / 10 | `public/js/lookup.js` | 33 |
| `docs/architecture.md` | 69 / 30 | `src/register.js` | 143 |
| `docs/requirements.md` | 41 / 2 | `tests/app.test.js` | 186 |
| `package.json` | 1 / 1 | `tests/lookup-api.test.js` | 204 |
| `public/index.html` | 3 / 0 | `tests/lookup.test.js` | 81 |
| `public/js/app.js` | 89 / 9 | `tests/register.test.js` | 281 |
| `public/js/list.js` | 1 / 1 | | |
| `public/js/results.js` | 112 / 8 | | |
| `public/styles.css` | 26 / 1 | | |
| `scripts/dev-server.js` | 26 / 0 | | |
| `tests/dev-server.test.js` | 40 / 4 | | |
| `tests/results.test.js` | 229 / 0 | | |
| `vercel.json` | 2 / 1 | | |

## 3. `requirements.md`: every changed line
| Line | Change | Why |
|---|---|---|
| 5 (status line) | Added: "Section 16.4 compares the finished register lookup with this document" | Points to the new section |
| 819 (answered question) | After "Does the API work from a free host with servers in India? (REL-5)", added: "**Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out" | Your hosting test answered it |
| 824–862 | New section 16.4 (39 lines) | Records differences from the approved text |

Section 16.4 contains:
- the DATA-6 deviation you accepted
- how the limit of 25 works, correcting my earlier mistake
--- line 6126, 2026-12-30T11:15:01.666Z, about the export script (10398 characters):
The 29,522-byte maximum holds, and I found no error in the code. The review did find a gap in my documented calculation, some inaccurate wording, and one behaviour I had not known about. I changed nothing: all 36 project files and Git's own records are identical to before the review.

## Problems found (none fixed)

1. **The calculation in [architecture.md](docs/architecture.md#L230) is incomplete.** It misses one case, but also counts some bytes twice, so its total is still a safe maximum.
2. **Chrome can send a request again by itself** after a lost connection. UX-4 says "never", which the page cannot guarantee then.
3. **SEC-9 and test T94 say "every entry" gets a result with a position.** Only entries that are not valid do. Valid numbers are matched by the number itself, and repeats share one result.
4. **The 5,000 and 600 byte limits are only in Section 16.4,** which claims that the sections above it include everything.
5. **"Larger ones must be damaged" is an assumption written as a fact.** It is in the code comment and both documents.
6. **A record over 600 bytes tells the user to try again in a few minutes,** which can never help.
7. **"Not confirmed yet" is out of date** after your decisions today.

## 1. Response-size proof

**29,522 is a genuine upper bound, not an estimate.** The complete calculation gives a slightly lower one:

| Part of the reply | Bytes |
|---|---|
| Start, end and 49 commas | 63 |
| 25 results with a record: 57 fixed + 600 | 16,425 |
| 25 entries that are not valid: 89 fixed + 155 for all 7 codes | 6,100 |
| All numbers and entries, repeated once: 2,000 − 18 wrapper − 49 commas | 1,933 |
| "…" on cut entries: 2 extra bytes each, at most 18 entries | 36 |
| Explanations: 5,000, minus at least 152 for codes already counted | 4,848 |
| **Total** | **29,405** |

- **My mistake:** an entry with many spaces around it is cut at 100 characters but can still have 7 codes. I had left out those 36 bytes, and counted the 152 twice.
- **Observed:** the largest real reply I could cause is 28,835 bytes, not the 28,729 I reported before. The true maximum is between 28,835 and 29,405.
- **Scope:** this is the reply's JSON text, without HTTP headers. It holds while the limits and error codes stay the same.

**Fields that vary in length:**

| Field | Limit |
|---|---|
| `results` | 50 items, at most 25 of them valid |
| `identifier`, valid | 8 or 21 characters |
| `identifier`, not valid | 100 characters plus "…" |
| `position` | 2 digits |
| `outcome`, `reason` | Fixed words |
| `record` | 600 bytes in total |
| `errors` | 7 items |
| `cod
--- line 7062, 2026-12-30T11:59:21.095Z, about a diff file:
These are all the changed lines, without the unchanged lines around them. The version with context is in `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\correction-pass.diff`.
--- line 7062, 2026-12-30T11:59:21.095Z, about the export script (37611 characters):
All seven corrections are done, and nothing is staged or committed. The complete suite has 410 tests: 409 passed, 0 failed and 1 was skipped, because Windows doesn't allow a file link here. Only correction 5 changes what the application does.

## Please decide
1. **Is this new message right?** I wrote it for records over 600 bytes: "The format is valid, but the register's details for this identifier are too long for this tool to show. Trying again is unlikely to help."
2. **Can the 30,000-byte limit become final?** You accepted it if the claimed maximum of 29,522 bytes was verified. That figure was wrong: it counted some mistake codes twice and left out the "…" after shortened entries. The correct maximum is **29,405 bytes**, so the limit still holds. I left both 30,000 and 600 marked as provisional.

## What changed

| # | Result |
|---|---|
````

</details>

### Claude · 30 December 2026, 18:14:36 IST

The live site still matches `main`, and GitHub is unchanged. One detail to verify before I write it down: why the export script isn't ready.

<details>
<summary>Tool call 832 · Bash: Find my earlier analysis of the export script and the dates of the two excluded files · 18:14:40</summary>

**command:**

```bash
T="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/find-export.mjs" <<'EOF'
import fs from "node:fs"; import readline from "node:readline";
const rl = readline.createInterface({ input: fs.createReadStream(process.argv[2]) }); let n = 0;
for await (const line of rl) { n++; let o; try { o = JSON.parse(line); } catch { continue; }
  if (o.type !== "assistant") continue;
  for (const part of o.message?.content ?? []) { if (part.type !== "text") continue; const t = part.text;
    if (/export_claude_chats|export script|exporter/i.test(t) && o.timestamp < "2026-12-30T03:00") console.log(`--- line ${n}, ${o.timestamp} (${t.length} characters)\n${t.slice(0, 3800)}\n`);
  } }
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/find-export.mjs" "$T" | cut -c1-700 | head -110; echo "=== the trial export: when, how long, and how many of the developer's messages it can hold"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && stat -c '%y %s bytes' ai-chats/claude-code/cin-checker-full-chat.md scripts/export_claude_chats.py; wc -l ai-chats/claude-code/cin-checker-full-chat.md scripts/export_claude_chats.py | head -2
```

**description:** `Find my earlier analysis of the export script and the dates of the two excluded files`

</details>

<details>
<summary>Output of tool call 832 · 18:14:42</summary>

```text
--- line 1679, 2026-12-29T13:03:50.397Z (2364 characters)
Written for: you, plus a short message at the end for your FileSure contact.

**The export is incomplete, so don't submit it on its own.** I compared it with the full log on your computer:

| Part of the chat | Your messages | In the export? |
|---|---|---|
| 11:06 AM to 4:08 PM: project kickoff, setup, research, API tests, original assignment, requirements decisions | 12, plus one `/autocompact` command | **All missing** |
| 4:25 PM onwards: architecture approval, then phases A to C | 13 | All present and complete |

My replies from the missing part are gone too. This matters because AI steering is worth 35 of the 100 points, and the missing part is where you corrected the scope, set the security rules and made the main decisions.

**Nothing is lost.** The full log still has every message.

## What I recommend

1. **Send FileSure the message below today,** so there's time for a reply before the deadline.
2. **I write a small script,** `scripts/export-chat.js`, that copies every message from the log into Markdown word for word. No AI rewrites anything, nothing is skipped, and FileSure can read the script. If it finds the API key, it stops and warns you instead of hiding it.
3. **Run it once, at the very end,** so it includes Phase D, the page and deployment.
4. **Submit both files:** the script's full version and a fresh `/export`. The two can then be compared where they overlap.

Keep today's export as a backup, but don't commit it yet.

If FileSure doesn't reply in time, I'd still submit both files and explain why in the README. A complete copy with a clear explanation is better than an official export with the first five hours missing.

## Message for FileSure

> Hello,
>
> I'm working on the CIN Checker assignment using Claude Code. Its built-in export leaves out the early part of my conversation, because the tool automatically summarised it when the chat became long. The complete original log is still on my computer.
>
> May I convert that log to Markdown with a small script that copies every message word for word? No AI would rewrite or edit anything. I would include the script in my repository, along with the built-in export.
>
> Thank you,
> Pratham

## What I need from you

1. **May I write the export script?** I suggest doing it after Phase D, so it doesn't delay the application.
2. **Shall I start Phase D now?**

--- line 2096, 2026-12-29T13:53:04.989Z (1559 characters)
Phase D is committed locally, which completes all four validation phases. Nothing was pushed or deployed.

| | |
|---|---|
| **Hash** | `a59c455` (`a59c45524386a3d2152976f0fd3174d5e18643e6`) |
| **Message** | `feat: add whole-list handling` |
| **Files** | [CLAUDE.md](CLAUDE.md), [public/js/list.js](public/js/list.js), [tests/list.test.js](tests/list.test.js) |
| **Tests just before the commit** | 165 passed, 0 failed |
| **API key in the commit** | No |

The only thing left in the working tree is your untracked chat export, which is unchanged.

## What comes next

The approved build order continues with **the core page**: the text box, the results and the design, using `checkList()` without any register lookups. After that comes the early hosting test with one real lookup.

I suggest starting with a short plan for you and your mentor to review. It would cover:

- the page layout on phones and laptops
- what each result shows
- how to display very long lists without freezing the page, which is still untested

## Decisions for you

1. **Shall I write the plan for the core page?** I won't create any files until you approve it.
2. **Shall I write the chat export script before the final submission?** `/export` left out the start of this conversation, and the assignment asks for every conversation unedited. The full log is still on your computer. The script would copy it word for word into Markdown, and stop if it finds your API key. It's also worth asking FileSure soon whether they accept that format, because the deadline is 31 December.

--- line 2938, 2026-12-29T17:18:33.721Z (4531 characters)
# Early hosting test: plan

Nothing has been created, pushed or deployed. I checked the Vercel points below in its official documentation today.

**The main idea:** `main` puts only the core page online. The lookup test lives on a temporary branch called `hosting-test`. Vercel gives other branches their own *preview* address, which needs a Vercel login by default, so strangers can't use up your API limit.

## 1. Files

| File | Change | Where |
|---|---|---|
| `api/hosting-test.js` | New, temporary. Looks up one fixed CIN | `hosting-test` branch only |
| `vercel.json` | New. Sets the region to Mumbai and a 15-second time limit | `hosting-test` branch only |

No existing file changes. The final `api/lookup.js` and `src/register.js` wait for the register integration phase.

## 2. Connecting GitHub to Vercel

1. **You** create an empty public GitHub repository called `cin-checker`, with no README or licence.
2. **I** scan for secrets again, then push `main`. This makes all nine commits public, including your Git email, which you've already accepted. Your chat export and export script stay on your computer.
3. **You** import the repository into Vercel and give it access to **only this repository**. Choose the "Other" preset and leave the build command empty.
4. Vercel puts `main` online. It serves only `public/` as web pages, so `docs/` is not on the website, though it is visible on GitHub.
5. **You** open the production address in a private window to confirm it needs no login.

After this, every push to `main` updates the live site, and every push to another branch creates a preview.

## 3. Protecting the API key

- **You type it into Vercel yourself**, as `DATA_GOV_IN_API_KEY`. Never paste it here.
- **Save it as a "Secret"**, which can't be read back after saving. Tick **Preview only**, so the public site doesn't have it yet.
- **The code never returns or logs the key**, the full request address or raw error text, because the address contains the key.
- **Keep "Git Fork Protection" on.** Without your approval, Vercel then won't deploy a stranger's pull request that could try to read the key.
- **Current check:** your exact key appears nowhere in the Git history, and `.env` is ignored.

## 4. Testing the real lookup

I would run the function on your computer first. Then you open `/api/hosting-test` on the preview address while logged in to Vercel, and paste the result here.

It ignores anything a visitor sends and always looks up `L17110MH1973PLC019786`. It makes one request, waits up to 8 seconds and doesn't retry. It returns only the region, format check, outcome, time taken, company name and status.

| Question | Pass |
=== the trial export: when, how long, and how many of the developer's messages it can hold
2026-12-29 18:31:46.223097000 +0530 180593 bytes
2026-12-29 22:32:03.850881300 +0530 11745 bytes
  3538 ai-chats/claude-code/cin-checker-full-chat.md
   419 scripts/export_claude_chats.py
```

</details>

<details>
<summary>Tool call 833 · Bash: Find the earlier list of problems in the export script · 18:14:50</summary>

**command:**

```bash
T="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/find-analysis.mjs" <<'EOF'
import fs from "node:fs"; import readline from "node:readline";
const rl = readline.createInterface({ input: fs.createReadStream(process.argv[2]) }); let n = 0;
for await (const line of rl) { n++; if (n < 2096 || n > 2960) continue; let o; try { o = JSON.parse(line); } catch { continue; }
  if (o.type !== "assistant") continue;
  for (const part of o.message?.content ?? []) { if (part.type !== "text") continue; const t = part.text;
    if (/\.py\b|python script|redact|\bthe script\b/i.test(t) && t.length > 1200) console.log(`--- line ${n}, ${o.timestamp} (${t.length} characters)\n${t.slice(0, 3600)}\n`);
  } }
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/find-analysis.mjs" "$T" | cut -c1-500 | head -70
```

**description:** `Find the earlier list of problems in the export script`

</details>

<details>
<summary>Tool call 834 · Bash: Confirm that nothing in the project or in Git changed during the review · 18:14:54</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; date '+%Y-%m-%d %H:%M:%S %z'; echo "=== project files, compared with the start of this review"; echo "$(sha256sum -c "$S/pre/before.sha" 2>/dev/null | grep -c ': OK$') of $(wc -l < "$S/pre/before.sha") unchanged"; echo "=== private files and Git's own records"; echo "$(sha256sum -c "$S/pre/private-before.sha" 2>/dev/null | grep -c ': OK$') of $(wc -l < "$S/pre/private-before.sha") unchanged"; echo "=== staged: $(git diff --cached --name-only 2>/dev/null | wc -l), stashes: $(git stash list | wc -l)"; echo "=== does the saved diff still match the project?"; n=0; while IFS= read -r f; do cmp -s <(tr -d '\r' < "$f") "$S/pre/copy-lf/$f" && n=$((n+1)); done < "$S/pre/list.txt"; echo "$n of 21"; sha256sum "$S/review/proposed-commit.diff" | cut -c1-16; echo "=== servers left running on 3000, 3001 or 3999"; powershell.exe -NoProfile -Command "(Get-NetTCPConnection -LocalPort 3000,3001,3999 -State Listen -ErrorAction SilentlyContinue | Measure-Object).Count"; echo "=== complete status"; git status --short --branch 2>/dev/null
```

**description:** `Confirm that nothing in the project or in Git changed during the review`

</details>

<details>
<summary>Output of tool call 833 · 18:15:17</summary>

````text
--- line 2096, 2026-12-29T13:53:04.989Z (1559 characters)
Phase D is committed locally, which completes all four validation phases. Nothing was pushed or deployed.

| | |
|---|---|
| **Hash** | `a59c455` (`a59c45524386a3d2152976f0fd3174d5e18643e6`) |
| **Message** | `feat: add whole-list handling` |
| **Files** | [CLAUDE.md](CLAUDE.md), [public/js/list.js](public/js/list.js), [tests/list.test.js](tests/list.test.js) |
| **Tests just before the commit** | 165 passed, 0 failed |
| **API key in the commit** | No |

The only thing left in the working tree is your untracked chat export, which is unchanged.

## What comes next

The approved build order continues with **the core page**: the text box, the results and the design, using `checkList()` without any register lookups. After that comes the early hosting test with one real lookup.

I suggest starting with a short plan for you and your mentor to review. It would cover:

- the page layout on phones and laptops
- what each result shows
- how to display very long lists without freezing the page, which is still untested

## Decisions for you

1. **Shall I write the plan for the core page?** I won't create any files until you approve it.
2. **Shall I write the chat export script before the final submission?** `/export` left out the start of this conversation, and the assignment asks for every conversation unedited. The full log is still on your computer. The script would copy it word for word into Markdown, and stop if it finds your API key. It's also worth asking FileSure soon whether they accept that format, because the deadline is 31 December.

--- line 2407, 2026-12-29T14:16:29.766Z (5577 characters)
Stage 2 is finished, and the page works in real Chrome. All 205 automated tests pass, along with 54 separate browser checks. Nothing is staged, committed, pushed or deployed.

**Try it now:** open http://localhost:3000. I left the server running. Once it's stopped, `npm start` brings it back.

## 1. Files

| File | Change |
|---|---|
| [scripts/dev-server.js](scripts/dev-server.js) | New, 58 lines. Serves only `public/` |
| [public/index.html](public/index.html) | New, 80 lines. Page structure |
| [public/styles.css](public/styles.css) | New, 260 lines. All design |
| [public/js/app.js](public/js/app.js) | New, 218 lines. Connects everything |
| [package.json](package.json) | One line: `npm start` |

`docs/requirements.md`, `results.js` and `results.test.js` are still uncommitted from Stage 1, and I didn't change them in this stage.

## 2. How it works

```
Check button ─► app.js ─► checkList()     what is right or wrong
                      ├─► results.js      which words, which 100 entries
                      └─► the page        added with textContent only
```

- **`safely()`** wraps every button and filter. An unexpected error becomes "Something went wrong on our side. Your text is still here." The console gets one line, without a stack trace.
- **Double clicks:** the button stays off until the results are on screen.
- **100 at a time:** each group is built in a *document fragment*, a container that is not on the page, then added in one step.
- **The local server** refused all 15 bad addresses I tried, including several aimed at `.env`.

**Colours:** orchid purple with a lilac and peach glow, inspired by your screenshot. The shades, tick mark and layout are ours. There is no FileSure logo, and the footer says the project is not official.

## 3. Tests

| | Passed | Failed |
|---|---|---|
| `identifiers.test.js` | 97 | 0 |
| `list.test.js` | 68 | 0 |
| `results.test.js` | 40 | 0 |
| **Total (`npm test`)** | **205** | **0** |

The browser checks covered:
````

</details>

<details>
<summary>Output of tool call 834 · 18:15:23</summary>

```text
2026-12-30 18:15:19 +0530
=== project files, compared with the start of this review
35 of 35 unchanged
=== private files and Git's own records
15 of 15 unchanged
=== staged: 0, stashes: 0
=== does the saved diff still match the project?
21 of 21
a8c31bf02f007ebe
=== servers left running on 3000, 3001 or 3999
0
=== complete status
## hosting-test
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

</details>

### Claude · 30 December 2026, 18:16:36 IST

**The commit is complete, but I recommend three small wording corrections first (section 3).** It should contain 21 files. I tested a clean copy of the last commit plus only those files: 409 of 410 tests passed, and 1 was skipped because Windows doesn't allow a file link. The copy also starts without `.env`.

I changed and staged nothing, and did not contact data.gov.in.

## 1. Files to commit

| File | Lines | Why | Starts at diff line |
|---|---|---|---|
| **Backend** | | | |
| [api/lookup.js](api/lookup.js) | new, +131 | Checks each request again, limits its size and returns the results | 1 |
| [src/register.js](src/register.js) | new, +155 | Asks data.gov.in, with time limits, one retry and no redirects | 139 |
| **Page** | | | |
| [public/index.html](public/index.html) | +3 | Privacy sentence, register summary and note about the data's date | 301 |
| [public/styles.css](public/styles.css) | +26 −1 | Design of the register details | 330 |
| [public/js/app.js](public/js/app.js) | +112 −9 | Starts lookups, shows answers and avoids sending a number twice | 404 |
| [public/js/list.js](public/js/list.js) | +1 −1 | Shares the limit of 25 with the backend | 646 |
| [public/js/lookup.js](public/js/lookup.js) | new, +43 | Sends the numbers to our backend | 660 |
| [public/js/results.js](public/js/results.js) | +122 −8 | Wording for register details and failures | 710 |
| **Settings** | | | |
| [package.json](package.json) | +1 −1 | `npm start` reads `.env` if it exists | 888 |
| [vercel.json](vercel.json) | +2 −1 | 40-second limit for the lookup | 902 |
| [scripts/dev-server.js](scripts/dev-server.js) | +26 | Runs the real backend function locally | 916 |
| **Tests** | | | |
| [tests/app.test.js](tests/app.test.js) | new, +493 | The page, late answers and checking again | 963 |
| [tests/dev-server.test.js](tests/dev-server.test.js) | +40 −4 | `/api/lookup` on the local server | 1463 |
| [tests/lookup-api.test.js](tests/lookup-api.test.js) | new, +418 | Backend limits, mistakes and key safety | 1550 |
| [tests/lookup.test.js](tests/lookup.test.js) | new, +94 | The page's request and time limits | 1975 |
| [tests/register.test.js](tests/register.test.js) | new, +312 | Retries, rate limits and reading records | 2076 |
| [tests/results.test.js](tests/results.test.js) | +264 | The new wording and details | 2395 |
| **Documents** | | | |
| [README.md](README.md) | +87 −10 | Explains the lookup, privacy, key and deployment | 2688 |
| [CLAUDE.md](CLAUDE.md) | +15 −5 | Current status | 2855 |
| [docs/architecture.md](docs/architecture.md) | +160 −31 | The design as built | 2890 |
| [docs/requirements.md](docs/requirements.md) | +107 −13 | Your approved requirements and decisions | 3165 |

In the tests that were already committed, no test or check was removed. The 4 removed lines are setup lines that were extended.

## 2. Files to exclude

| File | Why |
|---|---|
| `ai-chats/claude-code/` | A private trial export from 29 December. It is incomplete: your first 12 messages are missing |
| `scripts/export_claude_chats.py` | Belongs to the chat export, which is a separate step |
| `.env` | Holds your API key. Git ignores it |

## 3. Concerns

The code matches the approved requirements. I found no accidental changes, missing files, generated files or debugging code.

**Fix before committing.** None of these changes what the application does:

| Where | Now | Should say |
|---|---|---|
| [public/js/lookup.js:11](public/js/lookup.js#L11) | "…so nothing should still be running." | "…so it has normally ended by then. The exceptions are in docs/architecture.md, section 4." |
| [tests/lookup.test.js:82](tests/lookup.test.js#L82) | "…the backend has stopped, even if the request took a while to arrive." | "…the backend has normally stopped, even if the request took 15 seconds to arrive." |
| [CLAUDE.md:59](CLAUDE.md#L59) | "A failed one loses its record at the next check." | "A number whose lookup failed loses its record at the next check." |

The first two promise more than UX-4 does: a repeated or very slow request can still be running after 60 seconds. In the third, "one" could mean the request instead of the number.

**Unclear approval:** [requirements.md:879](docs/requirements.md#L879) still says you approved API-9, IN-18 and SEC-9 "in principle".

**For later steps:**
- **Pushing:** a push to `hosting-test` automatically starts a Preview deployment on Vercel, so it needs your separate approval.
- **Documents:** they correctly say the lookup hasn't run on Vercel. They need updating after the Preview test, and again when the lookup goes live.
- **Temporary endpoint:** `api/hosting-check.js` is already committed on this branch, so it isn't in this diff. It and its `vercel.json` entry must go before merging into `main`.
- **Before production:** the lookup needs a Vercel rate-limit rule and the API key in the Production settings. Safari, Firefox, real phones and screen readers are untested.
- **Chat export:** a complete one in `ai-chats/` is still required by the deadline.

## 4. Complete diff

It has 3,414 lines, too long for chat, so I saved it as one file, grouped by file in the order above:

`C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\proposed-commit.diff`

Applied to a clean copy of the last commit, it reproduces all 21 files. The folder is temporary, so copy the file if you want to keep it.

## 5. No secrets or private files

- **The 21 files and the diff** don't contain your API key. The files also have no other tokens, email address, Windows username or mention of the excluded files. The tests use made-up keys.
- **Git's stored history** doesn't contain the key either, and `.env` was never committed.

## 6. `git status --short --branch`

```
## hosting-test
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

The branch is `hosting-test`, and 0 files are staged.

## 7. `main` and Production

- **`main`** is at `be87d0a`, both on your computer and on GitHub.
- **Production** still serves the same page files as `main`, and `/api/lookup` doesn't exist there. I didn't open or change any Vercel settings.

## Your decisions

1. **Shall I make the three wording corrections, then commit?** I suggest the message `feat: add register lookup`. I would add the 21 files by name and not push.
2. **Are API-9, IN-18 and SEC-9 now fully approved?** If so, I'll remove "in principle" in the same commit.

I'm stopping here until you approve.
